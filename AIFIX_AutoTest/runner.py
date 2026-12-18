"""Single-worker automation against Server1. Never writes into a delivery project."""
from concurrent.futures import ThreadPoolExecutor
import hashlib
import time
from urllib.parse import quote
import requests
import storage as st

queue = ThreadPoolExecutor(max_workers=1)
LIVE = ("queued", "uploading", "planning", "assembling", "checking")
POLL = 3


class Rejected(RuntimeError):
    def __init__(self, code, msg):
        self.code = code
        super().__init__(f"{code} {msg}")


def event(rid, status, text, started, task=None):
    with st.db(True) as c:
        c.execute("""UPDATE runs SET status=?,step=?,elapsed=?,task=coalesce(?,task),
                     error=?,finished=? WHERE id=?""",
                  (status, text, round(time.monotonic()-started, 2), task,
                   text if status in ("failed", "timeout") else None,
                   None if status in LIVE else st.now(), rid))
        c.execute("INSERT INTO events(rid,created,message) VALUES(?,?,?)", (rid, st.now(), text))


def call(run, method, route, **kwargs):
    start = time.monotonic()
    code, ok, detail = 0, False, ""
    try:
        with requests.request(method, run["server"] + "/api/" + route, timeout=(8, 120),
                              stream=True, allow_redirects=False, **kwargs) as resp:
            code = resp.status_code
            if route.endswith("/complete-model"):
                if code != 200:
                    raise RuntimeError(f"工装不可获取，HTTP {code}")
                size, tail = 0, b""
                for chunk in resp.iter_content(65536):
                    if not size and b"ISO-10303-21;" not in chunk[:1024]:
                        raise ValueError("工装缺少 STEP 文件头")
                    size += len(chunk)
                    tail = (tail + chunk)[-4096:]
                if b"END-ISO-10303-21;" not in tail:
                    raise ValueError("工装为空或不完整")
                detail = f"STEP 首尾标记正常，{size} 字节"
                ok = True
                return
            msg = resp.json()
            if not 200 <= code < 300 or msg.get("success") is not True:
                raise Rejected(msg.get("error"), msg.get("message") or str(code))
            data = msg.get("data")
            if not isinstance(data, dict):
                raise ValueError("响应缺少 data 对象")
            if route == "upload/workpiece":
                tid = data.get("task_id")
                if (not isinstance(tid, str) or not tid.strip() or tid in (".", "..")
                        or any(ch in tid for ch in "/\\:") or not data.get("workpiece_step")):
                    raise ValueError("未返回有效的新任务 ID 或工件路径")
            elif data.get("task_id", run["task"]) != run["task"]:
                raise ValueError("接口返回了其他任务的 ID")
            if route.startswith("task_status/") and not any(k in data for k in
                    ("status", "planning_interaction", "assembly_subsystem", "assembly_complete", "can_start_assembly")):
                raise ValueError("任务状态缺失")
            detail = str(data.get("status") or msg.get("message") or "成功")
            ok = True
            return data
    except Exception as exc:
        detail = str(exc)
        raise
    finally:
        with st.db(True) as c:
            c.execute("INSERT INTO checks(rid,created,route,http,passed,ms,detail) VALUES(?,?,?,?,?,?,?)",
                      (run["id"], st.now(), method+" "+route, code, ok,
                       round((time.monotonic()-start)*1000), detail[:500]))


def execute(rid):
    started = time.monotonic()
    try:
        with st.db(True) as c:
            if not c.execute("UPDATE runs SET status='uploading' WHERE id=? AND status='queued'", (rid,)).rowcount:
                return
            run = st.one(c, "SELECT * FROM runs WHERE id=?", (rid,))
            body = st.version(c, run["cid"], run["rev"])
        event(rid, "uploading", "校验并上传原始工件", started)
        with (st.ROOT / "models" / (body["sha"] + ".stp")).open("rb") as model:
            if hashlib.file_digest(model, "sha256").hexdigest() != body["sha"]:
                raise ValueError("工件哈希不一致")
            model.seek(0)
            uploaded = call(run, "POST", "upload/workpiece",
                            files={"file": (body["filename"], model, "application/step")})
        tid = run["task"] = uploaded["task_id"]
        task = quote(tid, safe="")
        params = body.get("params") or {}
        payload = dict(body["faces"])
        for key in ("z_min_clamp_face", "ai_generate_support", "workpiece_tilted",
                    "need_vacuum", "input_vacuum", "enable_bottom_up_machining",
                    "clamp_type", "workpiece_top_z"):
            if key in params:
                payload[key] = params[key]
        payload.update(task_id=tid, workpiece_step=uploaded["workpiece_step"],
                       ai_solution_generate=True, plan_code=body["plan"],
                       clamping_fixture_type=body["drive"], machining_mode=body["machine"])
        event(rid, "planning", "提交规划，任务 "+tid, started, tid)
        call(run, "POST", "ai/solution/generate", json=payload)
        assembled = False
        last = ""
        retry = gated = 0
        deadline = time.monotonic()+7200
        while time.monotonic() < deadline:
            try:
                data = call(run, "GET", "task_status/"+task)
                retry = 0
            except (requests.ConnectionError, requests.Timeout):
                retry += 1
                if retry > 3:
                    raise
                time.sleep(POLL)
                continue
            plan = data.get("planning_interaction") or {}
            asm = (data.get("assembly_subsystem") or {}).get("assembly_subsystem_status")
            flags = (asm, data.get("status"), data.get("pipeline_status"), plan.get("replan_status"))
            if data.get("failed_stage") or any(v in ("failed", "error", "cancelled") for v in flags):
                stage = data.get("failed_stage")
                reason = data.get("error") or plan.get("replan_error") or stage or flags
                raise RuntimeError(f"{stage} · {reason}" if stage and stage != reason else str(reason))
            done = data.get("assembly_complete") is True or asm == "completed"
            if done and data.get("complete_model_available") is True:
                event(rid, "checking", "检查原项目的工装文件", started)
                call(run, "GET", f"task/{task}/complete-model")
                event(rid, "completed", "STEP 完整性检查通过，待工艺验收", started)
                return
            ready = (data.get("can_start_assembly") or plan.get("global_planning_complete")
                     or plan.get("waiting_ui") or data.get("status") == "waiting_ui")
            if not assembled:
                if asm == "running" or done:
                    assembled = True
                elif ready and plan.get("replan_status") != "running":
                    try:
                        call(run, "POST", f"task/{task}/assembly/start", json={})
                        assembled = True
                    except Rejected as exc:
                        gated += 1
                        if gated >= 5 or exc.code not in ("PLANNING_NOT_COMPLETE", "ASSEMBLY_NOT_READY"):
                            raise
                if assembled:
                    deadline = time.monotonic()+3600
                    event(rid, "assembling", "进入装配", started)
            detail = str(data.get("current_step") or data.get("status") or "")
            if detail and detail != last:
                event(rid, "assembling" if assembled else "planning", detail, started)
                last = detail
            time.sleep(POLL)
        raise TimeoutError("等待超时，远端可能仍在运行")
    except Exception as exc:
        event(rid, "timeout" if isinstance(exc, TimeoutError) else "failed", str(exc), started)

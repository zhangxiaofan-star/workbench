"""AIFIX AutoTest, local web application."""
import argparse
import hmac
import json
import os
import socket
import sys
import xml.etree.ElementTree as ET
from ipaddress import IPv4Address
from datetime import datetime
import re
from pathlib import Path
import secrets
from urllib.parse import urlsplit, quote
from uuid import uuid4

import requests
from flask import Flask, request, jsonify, Response
from werkzeug.exceptions import HTTPException
import runner
import storage as st

app = Flask(__name__, static_folder=None)
app.config.update(TRUSTED_HOSTS=["127.0.0.1", "localhost"], MAX_CONTENT_LENGTH=512*1024*1024)
TOKEN = secrets.token_hex(24)
ROOT = Path(__file__).resolve().parent
FAILED_RUN_STATUSES = ("failed", "timeout", "interrupted")


class CIError(Exception):
    def __init__(self, code, message, status=400):
        super().__init__(message)
        self.code = code
        self.message = message
        self.status = status


def ci_token():
    value = os.environ.get("AIFIX_AUTOTEST_CI_TOKEN", "").strip()
    if value:
        return value
    try:
        cfg = json.loads((ROOT / "config.json").read_text(encoding="utf-8-sig"))
        value = cfg.get("ci_token", "")
        return value.strip() if isinstance(value, str) else ""
    except (OSError, ValueError):
        return ""


def manual_suite_enabled():
    env = os.environ.get("AIFIX_AUTOTEST_MANUAL_SUITE_RUN", "").strip()
    if env:
        return env.lower() in ("1", "true", "yes", "on")
    try:
        cfg = json.loads((ROOT / "config.json").read_text(encoding="utf-8-sig"))
        return cfg.get("manual_suite_run") is True
    except (OSError, ValueError):
        return False


def ci_error(code, message, status=400):
    return jsonify(success=False, error=code, message=message), status


def ci_ok(data, status=200):
    return jsonify(success=True, data=data), status


@app.before_request
def protect():
    if request.path.startswith("/api/ci/"):
        configured = ci_token()
        if not configured:
            return ci_error("CI_DISABLED", "CI 接口未启用：请在 config.json 配置 ci_token", 503)
        supplied = request.headers.get("X-CI-Token", "")
        auth = request.headers.get("Authorization", "")
        if not supplied and auth[:7].lower() == "bearer ":
            supplied = auth[7:].strip()
        if not supplied or not hmac.compare_digest(supplied, configured):
            return ci_error("UNAUTHORIZED", "CI Token 无效", 401)
        return
    if request.method == "POST" and (request.headers.get("X-AutoTest") != TOKEN or
            request.headers.get("Origin", request.host_url.rstrip("/")) != request.host_url.rstrip("/")):
        return jsonify(error="请刷新页面再试"), 403


@app.after_request
def headers(resp):
    resp.headers.update({"X-Frame-Options":"DENY", "Cache-Control":"no-store", "X-Content-Type-Options":"nosniff"})
    return resp


@app.errorhandler(Exception)
def error(exc):
    if isinstance(exc, CIError):
        return ci_error(exc.code, exc.message, exc.status)
    if request.path.startswith("/api/ci/"):
        if isinstance(exc, HTTPException):
            return ci_error("HTTP_ERROR", exc.description, exc.code)
        if isinstance(exc, st.sqlite3.IntegrityError):
            return ci_error("CONFLICT", "名称重复或用例版本冲突", 409)
        if isinstance(exc, (ValueError, KeyError, TypeError, requests.RequestException, OSError)):
            return ci_error("BAD_REQUEST", str(exc), 400)
        app.logger.exception("请求失败")
        return ci_error("SERVER_ERROR", "服务异常，请查看后台日志", 500)
    if isinstance(exc, HTTPException):
        return jsonify(error=exc.description), exc.code
    if isinstance(exc, st.sqlite3.IntegrityError):
        return jsonify(error="名称重复或用例版本冲突"), 409
    if isinstance(exc, (ValueError, KeyError, TypeError, requests.RequestException, OSError)):
        return jsonify(error=str(exc)), 400
    app.logger.exception("请求失败")
    return jsonify(error="服务异常，请查看后台日志"), 500


@app.get("/")
def home():
    return Path(__file__).with_name("index.html").read_text(encoding="utf-8-sig").replace("__TOKEN__", TOKEN)


def project(c, pid):
    return st.one(c, "SELECT * FROM projects WHERE id=? AND deleted=0", (pid,))


def url(value):
    p = urlsplit(value)
    if (p.scheme not in ("http","https") or not p.hostname or p.username is not None
            or p.path.rstrip("/") or p.query or p.fragment or p.port == 0):
        raise ValueError("请填写服务根地址")
    return value.rstrip("/")


def required(d, key):
    v = d.get(key, "").strip()
    if not v or len(v)>500:
        raise ValueError(f"请填写 {key}，最多 500 字")
    return v


@app.get("/init")
def catalog():
    with st.db() as c:
        return jsonify(projects=st.rows(c,"SELECT * FROM projects WHERE deleted=0 ORDER BY id",()),
                       canDeleteRuns=True,manual_suite_run=manual_suite_enabled(),
                       fields=st.FIELDS,machines=st.MACHINES,drives=st.DRIVES,materials=st.MATERIALS)


@app.post("/projects")
def configure():
    d = request.json
    pid = d.get("id")
    with st.db(True) as c:
        if pid:
            cfg = project(c, pid)
            if c.execute("""SELECT 1 FROM runs r JOIN cases a ON r.cid=a.id WHERE a.project=?
                         AND r.status IN ('queued','uploading','planning','assembling','checking')""",(pid,)).fetchone():
                raise ValueError("请等待该项目任务结束")
            if d.get("delete"):
                if cfg["name"] != d.get("name"):
                    raise ValueError("项目已变更")
                c.execute("UPDATE projects SET deleted=1,name=? WHERE id=?", (uuid4().hex,pid))
                st.audit(c,pid,"移除项目 "+cfg["name"])
                return jsonify(ok=True)
        params = (required(d,"name"),url(required(d,"server")),url(d["nx"]) if d.get("nx") else "")
        if params[1] == params[2]:
            raise ValueError("NX 服务和主服务地址重复")
        if pid:
            c.execute("UPDATE projects SET name=?,server=?,nx=? WHERE id=?",params+(pid,))
        else:
            pid = c.execute("INSERT INTO projects(name,server,nx) VALUES(?,?,?)", params).lastrowid
        st.audit(c,pid,"保存项目配置 "+params[0])
    return jsonify(id=pid)


def service_health(address, nx=False):
    if not address:
        return "未配置"
    try:
        path = "/status" if nx else "/api/tasks"
        response = requests.get(address + path, timeout=(3, 8), allow_redirects=False)
        if response.status_code != 200:
            return f"HTTP {response.status_code}"
        body = response.json()
        if not isinstance(body, dict):
            return "响应异常"
        if nx:
            healthy = body.get("status") == "healthy"
        else:
            data = body.get("data")
            healthy = body.get("success") and isinstance(data, dict) and isinstance(data.get("tasks"), list)
        return "正常" if healthy else "响应异常"
    except requests.Timeout:
        return "超时"
    except (requests.RequestException, ValueError):
        return "连接或响应异常"


@app.post("/p/<int:pid>/check")
def check(pid):
    with st.db() as c:
        cfg = project(c, pid)
    main = service_health(cfg["server"])
    nx = service_health(cfg["nx"], nx=True)
    message = f"主服务{main}，NX 服务{nx}"
    if (request.get_json(silent=True) or {}).get("dashboard"):
        return jsonify(main=main, nx=nx, message=message)
    if main != "正常" or nx not in ("正常", "未配置"):
        raise ValueError(message)
    return jsonify(message=message)


def category_for(c, pid, key):
    return st.one(c, "SELECT id,name FROM categories WHERE project=? AND id=?", (pid, key))


@app.post("/p/<int:pid>/categories")
def manage_category(pid):
    d=request.json
    key=d.get("id")
    with st.db(True) as c:
        project(c,pid)
        if key is not None:
            existing=category_for(c,pid,key)
        if d.get("delete"):
            if key is None:
                raise ValueError("请选择分类")
            c.execute("UPDATE cases SET category=NULL WHERE project=? AND category=?", (pid,key))
            c.execute("DELETE FROM categories WHERE project=? AND id=?", (pid,key))
            st.audit(c,pid,"删除分类并将用例移入未分类 ·  "+existing["name"])
            return jsonify(ok=True)
        name=required(d,"name")
        if len(name)>64 or name in ("全部工件","未分类"):
            raise ValueError("请填写 1 至 64 字的非保留分类名称")
        if c.execute("SELECT 1 FROM categories WHERE project=? AND name=? AND id!=?",(pid,name,key or 0)).fetchone():
            raise ValueError("当前项目已存在同名分类")
        if key is not None:
            raise ValueError("分类不支持重命名")
        key=c.execute("INSERT INTO categories(project,name) VALUES(?,?)",(pid,name)).lastrowid
        st.audit(c,pid,"新增分类 "+name)
    return jsonify(id=key,name=name)


@app.post("/p/<int:pid>/cases/bulk")
def bulk_cases(pid):
    d=request.json
    ids=d.get("ids")
    if not isinstance(ids,list) or not ids or any(type(i) is not int for i in ids):
        raise ValueError("请选择用例")
    with st.db(True) as c:
        project(c,pid)
        deleting=d.get("action")=="delete"
        if not deleting:
            if d.get("action")!="move" or "category" not in d:
                raise ValueError("请选择目标分类")
            dest=d["category"]
            target=category_for(c,pid,dest) if dest is not None else dict(id=None,name="未分类")
        for cid in dict.fromkeys(ids):
            row=st.one(c,"SELECT name,rev FROM cases WHERE project=? AND id=? AND name IS NOT NULL",(pid,cid))
            if row["rev"]!=d["versions"].get(str(cid)):
                raise ValueError("用例已更新，请刷新后重试")
            if deleting:
                if c.execute("SELECT 1 FROM runs WHERE cid=? AND status IN ('queued','uploading','planning','assembling','checking')",(cid,)).fetchone():
                    raise ValueError(row["name"]+" 正在排队或运行，无法删除")
                if d.get("delete_runs") is True:
                    removed = c.execute(
                        "UPDATE runs SET deleted_at=? WHERE cid=? AND deleted_at IS NULL",
                        (st.now(), cid)
                    ).rowcount
                    st.audit(c, pid, f"同步删除 {row['name']} 的 {removed} 条运行记录")
                # NULL releases the unique name. Versions and runs keep their original identity.
                c.execute("UPDATE suites SET revision=revision+1 WHERE id IN (SELECT suite FROM suite_cases WHERE cid=?)",(cid,))
                c.execute("DELETE FROM suite_cases WHERE cid=?",(cid,))
                c.execute("UPDATE cases SET name=NULL,category=NULL WHERE id=?",(cid,))
                st.audit(c,pid,"删除用例 "+row["name"])
            else:
                c.execute("UPDATE cases SET category=? WHERE id=?",(target["id"],cid))
                st.audit(c,pid,"移动用例 "+row["name"]+" → "+target["name"])
    return jsonify(ok=True)


def suite_ids(c, pid, sid):
    if sid == 0:
        return [r[0] for r in c.execute(
            "SELECT id FROM cases WHERE project=? AND name IS NOT NULL ORDER BY id DESC",(pid,))]
    return [r[0] for r in c.execute(
        """SELECT a.id FROM suite_cases m JOIN cases a ON a.id=m.cid
           WHERE m.suite=? AND a.project=? AND a.name IS NOT NULL ORDER BY a.id DESC""",(sid,pid))]


def current_suite(c, pid, d):
    sid = d["id"]
    if type(sid) is not int or sid <= 0:
        raise ValueError("请选择自定义测试集")
    row = st.one(c,"SELECT * FROM suites WHERE project=? AND id=?",(pid,sid))
    if row["revision"] != d.get("revision"):
        raise ValueError("测试集已变更，请刷新后重试")
    return row


@app.post("/p/<int:pid>/suites")
def manage_suite(pid):
    d = request.json
    with st.db(True) as c:
        project(c,pid)
        row = current_suite(c,pid,d) if "id" in d else None
        if d.get("delete"):
            if not row:
                raise ValueError("请选择测试集")
            c.execute("DELETE FROM suites WHERE id=?",(row["id"],))
            st.audit(c,pid,"删除测试集 "+row["name"])
            return jsonify(ok=True)
        name = required(d,"name")
        if name == "全部用例" or len(name)>80:
            raise ValueError("请使用 80 字以内的自定义名称，不能使用“全部用例”")
        ids = d.get("ids")
        if not isinstance(ids,list) or not ids or any(type(i) is not int for i in ids):
            raise ValueError("请至少勾选一个用例")
        ids = set(ids)
        if not ids.issubset(suite_ids(c,pid,0)):
            raise ValueError("用例已删除或不属于当前项目，请刷新")
        if row:
            sid = row["id"]
            c.execute("UPDATE suites SET name=?,revision=revision+1 WHERE id=?",(name,sid))
            c.execute("DELETE FROM suite_cases WHERE suite=?",(sid,))
        else:
            sid = c.execute("INSERT INTO suites(project,name) VALUES(?,?)",(pid,name)).lastrowid
        c.executemany("INSERT INTO suite_cases(suite,cid) VALUES(?,?)",((sid,i) for i in ids))
        st.audit(c,pid,("更新" if row else "新建")+f"测试集 {name} · {len(ids)} 件")
    return jsonify(id=sid)


@app.get("/p/<int:pid>")
def state(pid):
    with st.db() as c:
        cfg=project(c,pid)
        suites=st.rows(c,"SELECT id,name,revision FROM suites WHERE project=? ORDER BY id DESC",(pid,))
        for suite in suites:
            suite["ids"]=suite_ids(c,pid,suite["id"])
        categories=st.rows(c,"SELECT id,name FROM categories WHERE project=? ORDER BY id",(pid,))
        cases=st.rows(c,"SELECT * FROM cases WHERE project=? AND name IS NOT NULL ORDER BY id DESC",(pid,))
        for item in cases:
            item.update(st.version(c,item["id"],item["rev"]))
        runs=st.rows(c,"""SELECT r.*,
                          (SELECT created FROM events WHERE rid=r.id ORDER BY id LIMIT 1) AS started,
                          CASE WHEN r.status='failed' THEN
                            (SELECT message FROM events WHERE rid=r.id ORDER BY id DESC LIMIT 1 OFFSET 1)
                          END AS previous_step,
                          coalesce(json_extract(v.body,'$.caseName'),a.name) AS name
                          FROM runs r JOIN cases a ON r.cid=a.id
                          JOIN versions v ON v.cid=r.cid AND v.rev=r.rev
                          WHERE a.project=? AND r.deleted_at IS NULL ORDER BY r.id DESC""",(pid,))
        audit=st.rows(c,"SELECT * FROM audit WHERE pid=? ORDER BY id DESC LIMIT 300",(pid,))
    return jsonify(project=cfg,suites=suites,categories=categories,cases=cases,runs=runs,audit=audit,server_time=st.now()[:10])


@app.post("/p/<int:pid>/cases")
def save_case(pid):
    d=request.form
    cid=int(d.get("id") or 0)
    file=request.files.get("faces")
    model=request.files.get("model")
    if not cid and not (file and model):
        raise ValueError("新用例需要 STP 与选面 JSON")
    if model and not file:
        raise ValueError("更换工件时请同时上传匹配的选面 JSON")
    with st.db() as c:
        project(c,pid)
    parsed=st.extract(file.stream) if file else None
    part=st.save_model(model) if model else {}
    with st.db(True) as c:
        project(c,pid)
        if cid:
            old=st.one(c,"SELECT * FROM cases WHERE id=? AND project=? AND name IS NOT NULL",(cid,pid))
            if int(d["rev"]) != old["rev"]:
                raise ValueError("此用例已更新，请刷新后再操作")
            v=st.version(c,cid,old["rev"])
            rev=old["rev"]+1
            name=old["name"]
            category=old["category"]
        else:
            v={}
            name=None
            category=None
            rev=1
        if model:
            name=Path(part["filename"]).stem
            if not name.strip():
                raise ValueError("工件文件名无效")
        if "category" in d:
            category=int(d["category"] or 0) or None
        if category:
            category=category_for(c,pid,category)["id"]
        if c.execute("SELECT 1 FROM cases WHERE project=? AND name=? AND id!=?", (pid,name,cid)).fetchone():
            raise ValueError("此项目已有同名工件，请编辑已有用例或更改工件文件名")
        v.update(part)
        if parsed is not None:
            v.update(faces=parsed["faces"],faceFile=Path(file.filename).name)
            params=dict(v.get("params") or {})
            params.update(parsed["params"])
            v["params"]=params
            if parsed["material"]:
                v["material"]=parsed["material"]
        params=dict(v.get("params") or {})
        for k,field,choices,title in (("drive","clamping_fixture_type",st.DRIVES,"驱动方式"),
                                      ("plan","plan_code",("A","B","C"),"夹具方案"),
                                      ("machine","machining_mode",st.MACHINES,"加工设备")):
            value=d.get(k) or params.get(field) or v.get(k)
            if value not in choices:
                raise ValueError("无效的"+title+"，请检查 task_input.json 中的字段")
            v[k]=value
            params[field]=value
        material=d.get("material") or v.get("material") or ""
        if not isinstance(material,str) or len(material.strip())>50:
            raise ValueError("工件材料格式无效")
        v["material"]=material.strip()
        v["params"]=params
        v["caseName"]=name
        if cid:
            c.execute("UPDATE cases SET name=?,rev=?,category=? WHERE id=?",(name,rev,category,cid))
        else:
            cid=c.execute("INSERT INTO cases(project,name,rev,category) VALUES(?,?,?,?)",(pid,name,rev,category)).lastrowid
        c.execute("INSERT INTO versions VALUES(?,?,?,?)",(cid,rev,st.now(),st.encode(v)))
        st.audit(c,pid,f"保存用例 {name} · V{rev}")
    return jsonify(id=cid,rev=rev)


@app.post("/p/<int:pid>/runs")
def submit(pid):
    d=request.json
    ids=list(dict.fromkeys(d["ids"]))
    if not ids:
        raise ValueError("请选择用例")
    batch=uuid4().hex[:10]
    created=st.now()
    runs=[]
    with st.db(True) as c:
        cfg=project(c,pid)
        if cfg["server"]!=d["server"]:
            raise ValueError("目标服务已改变，请刷新")
        if not manual_suite_enabled() and ("suite" in d or len(ids) > 1):
            raise ValueError("测试集与批量运行仅由 CI 触发（Gogs→Jenkins）；单件验证请使用快速运行")
        if c.execute("""SELECT 1 FROM runs r JOIN cases a ON a.id=r.cid
                        WHERE a.project=? AND r.deleted_at IS NULL AND r.trigger='ci'
                        AND r.status IN ('queued','uploading','planning','assembling','checking')""",(pid,)).fetchone():
            raise ValueError("CI 测试进行中，手动运行已暂停，请等待 CI 批次结束")
        suite_id = suite_name = suite_revision = None
        if "suite" in d:
            ref = d["suite"]
            sid = ref["id"]
            if type(sid) is int and sid == 0:
                suite_name = "全部用例"
            else:
                row = current_suite(c,pid,ref)
                suite_name = row["name"]
                suite_revision = row["revision"]
            suite_id = sid
            if ids != suite_ids(c,pid,sid):
                raise ValueError("测试集成员已变更，请刷新后重试")
            d["label"] = suite_name + " · " + (d.get("label") or created[:19])
        if d.get("category") is not None:
            cat=category_for(c,pid,d["category"])
            members={r[0] for r in c.execute("SELECT id FROM cases WHERE project=? AND category=?", (pid,cat["id"]))}
            if set(ids)!=members:
                raise ValueError("分类内用例已变更，请刷新后重试")
        for cid in ids:
            item=st.one(c,"SELECT * FROM cases WHERE id=? AND project=? AND name IS NOT NULL",(cid,pid))
            if item["rev"]!=d["versions"].get(str(cid)):
                raise ValueError("用例已更新，请刷新再运行")
            if c.execute("SELECT 1 FROM runs WHERE cid=? AND status IN ('queued','uploading','planning','assembling','checking')",(cid,)).fetchone():
                raise ValueError(item["name"]+" 已在队列中")
            runs.append(c.execute("""INSERT INTO runs(cid,rev,batch,label,build,server,created,status,trigger,suite,suite_name,suite_revision)
              VALUES(?,?,?,?,?,?,?,'queued','manual',?,?,?)""",(cid,item["rev"],batch,d.get("label") or created[:19],
              d.get("build",""),cfg["server"],created,suite_id,suite_name,suite_revision)).lastrowid)
        st.audit(c,pid,f"提交批次 {batch} · {len(ids)} 件")
    for rid in runs:
        runner.queue.submit(runner.execute,rid)
    return jsonify(batch=batch),202


def run(c,pid,rid):
    project(c,pid)
    return st.one(c,"SELECT r.* FROM runs r JOIN cases a ON a.id=r.cid WHERE r.id=? AND a.project=? AND r.deleted_at IS NULL", (rid,pid))


@app.post("/p/<int:pid>/runs/<int:rid>/delete")
def delete_run(pid, rid):
    with st.db(True) as c:
        record = run(c, pid, rid)
        if record["status"] in runner.LIVE:
            raise ValueError("请先取消排队或等待运行结束")
        c.execute("UPDATE runs SET deleted_at=? WHERE id=?", (st.now(), rid))
        name = st.version(c, record["cid"], record["rev"])["caseName"]
        st.audit(c, pid, f"删除运行记录 #{rid} · {name} · V{record['rev']}")
    return jsonify(ok=True)


@app.get("/p/<int:pid>/runs/<int:rid>")
def detail(pid,rid):
    with st.db() as c:
        r=run(c,pid,rid)
        if request.args.get("progress") == "1":
            events = st.rows(c, "SELECT created,message FROM events WHERE rid=? ORDER BY id", (rid,))
            return jsonify(run=r, events=events)
        return jsonify(run=r,body=st.version(c,r["cid"],r["rev"]),
                       checks=st.rows(c,"SELECT * FROM checks WHERE rid=? ORDER BY id DESC",(rid,)),
                       events=st.rows(c,"SELECT * FROM events WHERE rid=? ORDER BY id",(rid,)),
                       reviews=st.rows(c,"SELECT * FROM reviews WHERE rid=? ORDER BY id",(rid,)))


@app.post("/p/<int:pid>/runs/<int:rid>")
def review(pid,rid):
    d=request.json
    with st.db(True) as c:
        r=run(c,pid,rid)
        if d.get("cancel") and r["status"]=="queued":
            c.execute("UPDATE runs SET status='cancelled',finished=? WHERE id=?",(st.now(),rid))
            st.audit(c,pid,f"取消排队 #{rid}")
            return jsonify(ok=True)
        if r["status"]!="completed" or d.get("verdict") not in ("pass","reject"):
            raise ValueError("当前状态不支持此操作")
        note=required(d,"note") if d["verdict"]=="reject" else d.get("note","")
        values=(required(d,"reviewer"),d["verdict"],note)
        c.execute("INSERT INTO reviews(rid,created,reviewer,verdict,note) VALUES(?,?,?,?,?)",(rid,st.now(),*values))
        c.execute("UPDATE runs SET reviewer=?,verdict=?,note=? WHERE id=?",(*values,rid))
        st.audit(c,pid,f"工艺验收 #{rid} · "+values[0]+" · "+values[1])
    return jsonify(ok=True)


def download_header(filename, created, rid):
    stem = re.sub(r'[^\w.-]+', "_", Path(filename).stem).strip("._") or "workpiece"
    stem = stem.encode("utf-8")[:180].decode("utf-8", errors="ignore")
    stamp = datetime.fromisoformat(created).strftime("%Y%m%d_%H%M%S")
    suffix = f"_{stamp}_complete.stp"
    fallback = stem if stem.isascii() else f"workpiece_{rid}"
    return (f'attachment; filename="{fallback}{suffix}"; '
            f"filename*=UTF-8''{quote(stem + suffix, safe='')}")


@app.get("/p/<int:pid>/runs/<int:rid>/model")
def model(pid,rid):
    with st.db() as c:
        r=run(c,pid,rid)
        filename=st.version(c,r["cid"],r["rev"])["filename"]
    if r["status"]!="completed":
        raise ValueError("工装未就绪")
    resp=requests.get(r["server"]+"/api/task/"+quote(r["task"],safe="")+"/complete-model",
                      timeout=(8,120),stream=True,allow_redirects=False)
    if resp.status_code!=200:
        resp.close()
        raise ValueError("原项目工装不可用")
    response = Response(resp.iter_content(65536), mimetype="application/step",
                        headers={"Content-Disposition": download_header(filename, r["created"], rid)})
    response.call_on_close(resp.close)
    return response


@app.get("/api/ci/health")
def ci_health():
    with st.db() as c:
        queue = {row["status"]: row["n"] for row in c.execute(
            "SELECT status, COUNT(*) AS n FROM runs WHERE status IN "
            "('queued','uploading','planning','assembling','checking') GROUP BY status")}
        projects = c.execute("SELECT COUNT(*) FROM projects WHERE deleted=0").fetchone()[0]
    active = sum(queue.values())
    queued = queue.get("queued", 0)
    return ci_ok({
        "service": "AIFIX_AutoTest", "status": "ok", "time": st.now(),
        "queue": {"active": active, "queued": queued, "running": active - queued},
        "idle": active == 0, "projects": projects,
    })


@app.get("/api/ci/projects")
def ci_projects():
    with st.db() as c:
        projects = st.rows(c, """SELECT p.id, p.name, p.server, p.nx,
            (SELECT COUNT(*) FROM cases a WHERE a.project=p.id AND a.name IS NOT NULL) AS case_count,
            (SELECT COUNT(*) FROM suites s WHERE s.project=p.id) AS suite_count
            FROM projects p WHERE p.deleted=0 ORDER BY p.id""", ())
    return ci_ok({"projects": projects, "total": len(projects)})


def ci_project(c, pid):
    row = c.execute("SELECT * FROM projects WHERE id=? AND deleted=0", (pid,)).fetchone()
    if not row:
        raise CIError("PROJECT_NOT_FOUND", f"项目 {pid} 不存在或已删除", 404)
    return dict(row)


@app.get("/api/ci/projects/<int:pid>/suites")
def ci_suites(pid):
    with st.db() as c:
        cfg = ci_project(c, pid)
        cases = {}
        for case in st.rows(c, "SELECT * FROM cases WHERE project=? AND name IS NOT NULL ORDER BY id DESC", (pid,)):
            body = st.version(c, case["id"], case["rev"])
            cases[case["id"]] = {"id": case["id"], "name": case["name"], "rev": case["rev"],
                                 "filename": body.get("filename")}
        def members(sid):
            return [cases[i] for i in suite_ids(c, pid, sid) if i in cases]
        suites = []
        for suite in st.rows(c, "SELECT id,name,revision FROM suites WHERE project=? ORDER BY id", (pid,)):
            items = members(suite["id"])
            suites.append({"id": suite["id"], "name": suite["name"], "revision": suite["revision"],
                           "virtual": False, "case_count": len(items), "cases": items})
        items = members(0)
        suites.append({"id": 0, "name": "全部用例", "revision": None, "virtual": True,
                       "case_count": len(items), "cases": items})
    return ci_ok({"project": {"id": cfg["id"], "name": cfg["name"], "server": cfg["server"]},
                  "suites": suites, "total": len(suites)})


def ci_batch_rows(c, batch_id):
    if not isinstance(batch_id, str) or not re.fullmatch(r"[0-9A-Za-z_-]{1,64}", batch_id):
        raise CIError("BATCH_NOT_FOUND", "批次不存在", 404)
    rows = st.rows(c, """SELECT r.*, a.project AS project_id,
                          coalesce(json_extract(v.body,'$.caseName'), a.name) AS case_name
                          FROM runs r JOIN cases a ON a.id=r.cid
                          JOIN versions v ON v.cid=r.cid AND v.rev=r.rev
                          WHERE r.batch=? AND r.deleted_at IS NULL ORDER BY r.id""", (batch_id,))
    if not rows:
        raise CIError("BATCH_NOT_FOUND", "批次不存在", 404)
    return rows


def ci_batch_summary(rows):
    keys = ("queued", "uploading", "planning", "assembling", "checking",
            "completed", "failed", "timeout", "interrupted", "cancelled")
    counts = {key: 0 for key in keys}
    for row in rows:
        if row["status"] in counts:
            counts[row["status"]] += 1
    active = sum(counts[key] for key in runner.LIVE)
    failed = sum(counts[key] for key in FAILED_RUN_STATUSES)
    if active:
        status = "queued" if counts["queued"] == active else "running"
    elif failed:
        status = "failed"
    elif counts["cancelled"] and not counts["completed"]:
        status = "cancelled"
    else:
        status = "completed"
    return {
        "status": status, "complete": active == 0,
        "counts": {"total": len(rows), **counts},
        "summary": {"total": len(rows), "passed": counts["completed"], "failed": failed,
                    "skipped": counts["cancelled"]},
    }


def ci_batch_payload(rows, project_name=""):
    meta = rows[0]
    summary = ci_batch_summary(rows)
    runs = [{
        "run_id": row["id"], "case_id": row["cid"], "case_name": row["case_name"],
        "case_rev": row["rev"], "status": row["status"], "task_id": row["task"],
        "duration_sec": row["elapsed"] or 0, "error": row["error"],
        "verdict": row["verdict"], "reviewer": row["reviewer"], "note": row["note"],
        "created": row["created"], "finished": row["finished"], "trigger": row["trigger"],
    } for row in rows]
    return {
        "batch_id": meta["batch"], "project_id": meta["project_id"], "project_name": project_name,
        "suite_id": meta["suite"], "suite_name": meta["suite_name"],
        "suite_revision": meta["suite_revision"], "label": meta["label"], "build": meta["build"],
        "created": meta["created"], "trigger": meta["trigger"], "status": summary["status"],
        "complete": summary["complete"], "counts": summary["counts"], "summary": summary["summary"],
        "runs": runs,
    }


def ci_project_name(c, pid):
    row = c.execute("SELECT name FROM projects WHERE id=?", (pid,)).fetchone()
    return row["name"] if row else ""


@app.post("/api/ci/runs")
def ci_submit():
    d = request.get_json(silent=True) or {}
    pid = d.get("project_id")
    sid = d.get("suite_id")
    if type(pid) is not int:
        raise CIError("BAD_REQUEST", "project_id 必须是整数", 400)
    if type(sid) is not int:
        raise CIError("BAD_REQUEST", "suite_id 必须是整数", 400)
    label = d.get("label") or ""
    build = d.get("build") or ""
    if not isinstance(label, str) or not isinstance(build, str) or len(label) > 200 or len(build) > 200:
        raise CIError("BAD_REQUEST", "label / build 必须是 200 字以内的字符串", 400)
    label = label.strip()
    build = build.strip()
    batch = uuid4().hex[:10]
    created = st.now()
    runs = []
    with st.db(True) as c:
        cfg = ci_project(c, pid)
        if sid == 0:
            suite_name = "全部用例"
            suite_revision = None
        else:
            suite = c.execute("SELECT * FROM suites WHERE project=? AND id=?", (pid, sid)).fetchone()
            if not suite:
                raise CIError("SUITE_NOT_FOUND", f"测试集 {sid} 不存在", 404)
            suite_name = suite["name"]
            suite_revision = suite["revision"]
            requested = d.get("suite_revision")
            if requested is not None and (type(requested) is not int or requested != suite_revision):
                raise CIError("SUITE_CHANGED", "测试集已变更，请重新获取测试集列表", 409)
        ids = suite_ids(c, pid, sid)
        if not ids:
            raise CIError("SUITE_EMPTY", "测试集没有可用用例", 409)
        run_label = f"{suite_name} · {label or created[:19]}"
        entries = []
        for cid in ids:
            case = c.execute("SELECT * FROM cases WHERE id=? AND project=? AND name IS NOT NULL", (cid, pid)).fetchone()
            if not case:
                raise CIError("CASE_NOT_FOUND", f"用例 {cid} 已删除", 409)
            if c.execute("SELECT 1 FROM runs WHERE cid=? AND status IN "
                         "('queued','uploading','planning','assembling','checking')", (cid,)).fetchone():
                raise CIError("CASE_BUSY", f"用例“{case['name']}”已在队列中", 409)
            entries.append((cid, case["rev"]))
        for cid, rev in entries:
            runs.append(c.execute("""INSERT INTO runs(cid,rev,batch,label,build,server,created,status,trigger,suite,suite_name,suite_revision)
                VALUES(?,?,?,?,?,?,?,'queued','ci',?,?,?)""", (cid, rev, batch, run_label, build, cfg["server"],
                created, sid, suite_name, suite_revision)).lastrowid)
        st.audit(c, pid, f"CI 提交批次 {batch} · {len(entries)} 件 · 测试集 {suite_name}")
    for rid in runs:
        runner.queue.submit(runner.execute, rid)
    return ci_ok({
        "batch_id": batch, "project_id": pid, "suite_id": sid, "suite_name": suite_name,
        "suite_revision": suite_revision, "label": run_label, "build": build,
        "total": len(runs), "runs": runs, "created": created, "status": "queued",
    }, 202)


@app.get("/api/ci/runs/<batch_id>")
def ci_batch_status(batch_id):
    with st.db() as c:
        rows = ci_batch_rows(c, batch_id)
        name = ci_project_name(c, rows[0]["project_id"])
    return ci_ok(ci_batch_payload(rows, name))


@app.get("/api/ci/runs/<batch_id>/result")
def ci_batch_result(batch_id):
    with st.db() as c:
        rows = ci_batch_rows(c, batch_id)
        summary = ci_batch_summary(rows)
        if not summary["complete"]:
            raise CIError("BATCH_RUNNING", "批次尚未结束，请稍后再获取结果", 409)
        name = ci_project_name(c, rows[0]["project_id"])
        results = []
        for row in rows:
            failed_checks = st.rows(c, "SELECT route,http,ms,detail FROM checks WHERE rid=? AND passed=0 ORDER BY id", (row["id"],))
            results.append({
                "run_id": row["id"], "case_id": row["cid"], "case_name": row["case_name"],
                "case_rev": row["rev"], "passed": row["status"] == "completed",
                "status": row["status"], "task_id": row["task"], "duration_sec": row["elapsed"] or 0,
                "error": row["error"],
                "review": {"verdict": row["verdict"], "reviewer": row["reviewer"], "note": row["note"]},
                "failed_checks": failed_checks, "trigger": row["trigger"],
            })
    meta = rows[0]
    return ci_ok({
        "batch_id": batch_id, "project_id": meta["project_id"], "project_name": name,
        "suite_id": meta["suite"], "suite_name": meta["suite_name"],
        "suite_revision": meta["suite_revision"], "label": meta["label"], "build": meta["build"],
        "created": meta["created"], "trigger": meta["trigger"], "status": summary["status"],
        "complete": True, "counts": summary["counts"], "summary": summary["summary"], "results": results,
    })


@app.get("/api/ci/runs/<batch_id>/junit")
def ci_batch_junit(batch_id):
    with st.db() as c:
        rows = ci_batch_rows(c, batch_id)
        summary = ci_batch_summary(rows)
        if not summary["complete"]:
            raise CIError("BATCH_RUNNING", "批次尚未结束，无法生成报告", 409)
        name = ci_project_name(c, rows[0]["project_id"])
    meta = rows[0]
    suite_title = meta["suite_name"] or meta["label"] or "AIFIX AutoTest"
    failures = sum(1 for row in rows if row["status"] in FAILED_RUN_STATUSES)
    skipped = sum(1 for row in rows if row["status"] == "cancelled")
    total_time = sum(float(row["elapsed"] or 0) for row in rows)
    root = ET.Element("testsuites", name="AIFIX AutoTest", tests=str(len(rows)),
                      failures=str(failures), errors="0", skipped=str(skipped), time=f"{total_time:.3f}")
    suite = ET.SubElement(root, "testsuite", name=str(suite_title), tests=str(len(rows)),
                          failures=str(failures), errors="0", skipped=str(skipped),
                          time=f"{total_time:.3f}", timestamp=str(meta["created"]))
    props = ET.SubElement(suite, "properties")
    for key, value in (("batch_id", meta["batch"]), ("project", name), ("suite", meta["suite_name"] or ""),
                       ("suite_revision", meta["suite_revision"] if meta["suite_revision"] is not None else ""),
                       ("build", meta["build"] or ""), ("label", meta["label"] or ""),
                       ("trigger", meta["trigger"] or "")):
        ET.SubElement(props, "property", name=key, value=str(value))
    for row in rows:
        case = ET.SubElement(suite, "testcase", classname=name or "AIFIX",
                             name=f"{row['case_name']} · V{row['rev']}",
                             time=f"{float(row['elapsed'] or 0):.3f}")
        if row["status"] == "cancelled":
            ET.SubElement(case, "skipped", message="cancelled")
        elif row["status"] != "completed":
            message = str(row["error"] or row["status"])[:500]
            failure = ET.SubElement(case, "failure", message=message, type=str(row["status"]))
            failure.text = str(row["error"] or row["status"])
        out = ET.SubElement(case, "system-out")
        out.text = f"task_id={row['task'] or ''}"
    body = ET.tostring(root, encoding="utf-8", xml_declaration=True)
    return Response(body, mimetype="application/xml",
                    headers={"Content-Disposition": f'attachment; filename="junit-{batch_id}.xml"'})


@app.post("/api/ci/runs/<batch_id>/retry")
def ci_batch_retry(batch_id):
    d = request.get_json(silent=True) or {}
    with st.db(True) as c:
        rows = ci_batch_rows(c, batch_id)
        summary = ci_batch_summary(rows)
        if not summary["complete"]:
            raise CIError("BATCH_RUNNING", "批次尚未结束，无法重试", 409)
        failed = [row for row in rows if row["status"] in FAILED_RUN_STATUSES]
        if not failed:
            raise CIError("NO_FAILED_RUNS", "该批次没有失败用例可重试", 409)
        pid = failed[0]["project_id"]
        cfg = c.execute("SELECT * FROM projects WHERE id=? AND deleted=0", (pid,)).fetchone()
        if not cfg:
            raise CIError("PROJECT_DELETED", "项目已删除，无法重试", 409)
        cfg = dict(cfg)
        build = d.get("build")
        if build is None:
            build = failed[0]["build"] or ""
        if not isinstance(build, str) or len(build) > 200:
            raise CIError("BAD_REQUEST", "build 必须是 200 字以内的字符串", 400)
        batch = uuid4().hex[:10]
        created = st.now()
        label = (failed[0]["label"] or created[:19]) + " · 重试"
        if len(label) > 500:
            label = label[:500]
        runs = []
        for row in failed:
            case = c.execute("SELECT 1 FROM cases WHERE id=? AND project=? AND name IS NOT NULL",
                             (row["cid"], pid)).fetchone()
            if not case:
                raise CIError("CASE_NOT_FOUND", f"用例 {row['cid']} 已删除，无法重试", 409)
            if c.execute("SELECT 1 FROM runs WHERE cid=? AND status IN "
                         "('queued','uploading','planning','assembling','checking')", (row["cid"],)).fetchone():
                raise CIError("CASE_BUSY", f"用例“{row['case_name']}”已在队列中", 409)
            runs.append(c.execute("""INSERT INTO runs(cid,rev,batch,label,build,server,created,status,trigger,suite,suite_name,suite_revision)
                VALUES(?,?,?,?,?,?,?,'queued','ci',?,?,?)""", (row["cid"], row["rev"], batch, label, build,
                cfg["server"], created, row["suite"], row["suite_name"], row["suite_revision"])).lastrowid)
        st.audit(c, pid, f"CI 重试批次 {batch}（来自 {batch_id}）· {len(runs)} 件")
    for rid in runs:
        runner.queue.submit(runner.execute, rid)
    return ci_ok({
        "batch_id": batch, "project_id": pid, "suite_id": failed[0]["suite"],
        "suite_name": failed[0]["suite_name"], "suite_revision": failed[0]["suite_revision"],
        "label": label, "build": build, "total": len(runs), "runs": runs,
        "retry_of": batch_id, "created": created, "status": "queued",
    }, 202)


def settings(port_override=None):
    cfg = json.loads((ROOT / "config.json").read_text(encoding="utf-8-sig"))
    host = str(IPv4Address(cfg["host"]))
    port = cfg["port"] if port_override is None else port_override
    if type(port) is not int or not 1 <= port <= 65535:
        raise ValueError("port 必须是 1 到 65535 的整数")
    extra = cfg.get("trusted_hosts", [])
    if not isinstance(extra, list) or any(not isinstance(h,str) or not re.fullmatch(
            r"[A-Za-z0-9][A-Za-z0-9.-]*",h) for h in extra):
        raise ValueError("trusted_hosts 请填写主机名数组，不含协议和端口")
    addresses = {host}
    if host == "0.0.0.0":
        addresses = {"127.0.0.1"}
        try:
            for entry in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
                ip = IPv4Address(entry[4][0])
                if ip.is_private and not ip.is_link_local and not ip.is_unspecified:
                    addresses.add(str(ip))
        except OSError as error:
            print("无法获取网卡地址，请检查网络并重启", error)
    return host, port, sorted(addresses), list(dict.fromkeys(["localhost", *sorted(addresses), *extra]))


if __name__=="__main__":
    sys.path.insert(0, str(ROOT / ".vendor"))
    from waitress import create_server
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int)
    host, port, addresses, trusted = settings(parser.parse_args().port)
    app.config["TRUSTED_HOSTS"] = trusted
    http = create_server(app, host=host, port=port, threads=8,
                         max_request_body_size=app.config["MAX_CONTENT_LENGTH"])
    st.init()
    print("AIFIX AutoTest")
    for address in addresses:
        label = "本机" if IPv4Address(address).is_loopback else "局域网候选地址"
        print(f"{label}  http://{address}:{port}/", flush=True)
    http.run()

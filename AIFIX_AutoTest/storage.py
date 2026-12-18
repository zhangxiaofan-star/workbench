"""SQLite stores immutable input versions. STEP blobs are content-addressed."""
from contextlib import contextmanager
from pathlib import Path
from datetime import datetime
import hashlib
import json
import math
import sqlite3
import uuid

ROOT = Path(__file__).resolve().parent / "data"
FIELDS = {
    "ui_base_plane_faces": "基准面", "ui_base_cylinder_faces": "基准圆柱",
    "ui_candidate_faces": "候选面", "ui_specified_locating_faces": "指定定位面",
    "positioning_reference_faces": "参考面", "boss_support_faces": "凸台支撑面",
    "ui_candidate_points": "候选点", "ui_base_position_points": "基准点"
}
ALIASES = (("candidate_contact_faces", "ui_candidate_faces"),
           ("drive_mode", "clamping_fixture_type"),
           ("fixture_plan", "plan_code"))
MACHINES = {"TURNING_Z": "车床", "THREE_AXIS_Z": "三轴", "FOUR_AXIS_A_TABLE": "四轴 A 台",
            "FOUR_AXIS_B_TABLE": "四轴 B 台", "THREE_PLUS_TWO_CA_TABLE": "三轴+2 轴 A 台",
            "THREE_PLUS_TWO_CB_TABLE": "三轴+2 轴 B 台", "FIVE_AXIS_CA_TABLE": "五轴 A 台",
            "FIVE_AXIS_CB_TABLE": "五轴 B 台"}
DRIVES = {"manual": "手动", "hydraulic": "液压", "pneumatic": "气动"}
MATERIALS = ["钢", "铸铁", "铝", "铜"]


def now():
    return datetime.now().astimezone().isoformat(timespec="seconds")


def encode(obj):
    return json.dumps(obj, ensure_ascii=False, allow_nan=False)


@contextmanager
def db(write=False):
    con = sqlite3.connect(ROOT / "platform.db", timeout=15)
    con.row_factory = sqlite3.Row
    try:
        con.execute("PRAGMA foreign_keys=ON")
        if write:
            con.execute("BEGIN IMMEDIATE")
        yield con
        con.commit()
    finally:
        con.close()


def init():
    (ROOT / "models").mkdir(parents=True, exist_ok=True)
    with db(True) as c:
        c.executescript("""
        CREATE TABLE IF NOT EXISTS projects(id INTEGER PRIMARY KEY,name TEXT UNIQUE,server TEXT,nx TEXT,deleted INTEGER DEFAULT 0);
        CREATE TABLE IF NOT EXISTS categories(
            id INTEGER PRIMARY KEY AUTOINCREMENT, project INTEGER NOT NULL REFERENCES projects,
            name TEXT NOT NULL COLLATE NOCASE, UNIQUE(project,name));
        CREATE TABLE IF NOT EXISTS cases(id INTEGER PRIMARY KEY,project INTEGER REFERENCES projects,name TEXT,rev INTEGER,UNIQUE(project,name));
        CREATE TABLE IF NOT EXISTS suites(
            id INTEGER PRIMARY KEY AUTOINCREMENT, project INTEGER NOT NULL REFERENCES projects,
            name TEXT NOT NULL COLLATE NOCASE, revision INTEGER NOT NULL DEFAULT 1,
            UNIQUE(project,name));
        CREATE TABLE IF NOT EXISTS suite_cases(
            suite INTEGER NOT NULL REFERENCES suites ON DELETE CASCADE,
            cid INTEGER NOT NULL REFERENCES cases, PRIMARY KEY(suite,cid));
        CREATE INDEX IF NOT EXISTS suites_by_case ON suite_cases(cid);
        CREATE TABLE IF NOT EXISTS versions(cid INTEGER REFERENCES cases,rev INTEGER,created TEXT,body TEXT,PRIMARY KEY(cid,rev));
        CREATE TABLE IF NOT EXISTS runs(id INTEGER PRIMARY KEY,cid INTEGER,rev INTEGER,batch TEXT,label TEXT,build TEXT,
          server TEXT,created TEXT,status TEXT,task TEXT,step TEXT,error TEXT,elapsed REAL,
          verdict TEXT,reviewer TEXT,note TEXT,finished TEXT,trigger TEXT NOT NULL DEFAULT 'manual',
          FOREIGN KEY(cid,rev) REFERENCES versions);
        CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY,rid INTEGER REFERENCES runs,created TEXT,message TEXT);
        CREATE INDEX IF NOT EXISTS events_by_run ON events(rid,id);
        CREATE TABLE IF NOT EXISTS checks(id INTEGER PRIMARY KEY,rid INTEGER REFERENCES runs,created TEXT,route TEXT,http INTEGER,passed INTEGER,ms INTEGER,detail TEXT);
        CREATE TABLE IF NOT EXISTS reviews(id INTEGER PRIMARY KEY,rid INTEGER REFERENCES runs,created TEXT,reviewer TEXT,verdict TEXT,note TEXT);
        CREATE TABLE IF NOT EXISTS audit(id INTEGER PRIMARY KEY,pid INTEGER REFERENCES projects,created TEXT,message TEXT);
        """)
        run_columns = {r["name"] for r in c.execute("PRAGMA table_info(runs)")}
        if "deleted_at" not in run_columns:
            c.execute("ALTER TABLE runs ADD COLUMN deleted_at TEXT")
        for column, kind in (("suite", "INTEGER"), ("suite_name", "TEXT"), ("suite_revision", "INTEGER"),
                             ("trigger", "TEXT NOT NULL DEFAULT 'manual'")):
            if column not in run_columns:
                c.execute(f"ALTER TABLE runs ADD COLUMN {column} {kind}")
        if "category" not in {r["name"] for r in c.execute("PRAGMA table_info(cases)")}:
            c.execute("ALTER TABLE cases ADD COLUMN category INTEGER REFERENCES categories(id)")
        c.execute("CREATE INDEX IF NOT EXISTS cases_by_category ON cases(project,category)")
        c.execute("UPDATE runs SET status='interrupted',finished=?,error='服务重启，远端任务可能仍在运行，请核实后再重跑' WHERE status IN ('queued','uploading','planning','assembling','checking')", (now(),))


def one(c, sql, args):
    row = c.execute(sql, args).fetchone()
    if not row:
        raise ValueError("记录不存在或项目已删除")
    return dict(row)


def rows(c, sql, args):
    return [dict(r) for r in c.execute(sql, args)]


def audit(c, pid, message):
    c.execute("INSERT INTO audit(pid,created,message) VALUES(?,?,?)", (pid, now(), message))


def extract(stream):
    data = stream.read(4 * 1024 * 1024 + 1)
    if len(data) > 4 * 1024 * 1024:
        raise ValueError("选面 JSON 超过 4 MB")
    try:
        raw = json.loads(data)
    except UnicodeDecodeError as exc:
        raise ValueError("选面 JSON 无法解码，请上传 UTF-8、UTF-16 或 UTF-32 编码的明文 JSON。文件可能已加密或损坏，请使用原始软件导出的可读文件。") from exc
    except json.JSONDecodeError as exc:
        raise ValueError(f"选面文件不是有效的 JSON（第 {exc.lineno} 行，第 {exc.colno} 列），请检查文件内容。") from exc
    if not isinstance(raw, dict):
        raise ValueError("请上传 JSON 对象")
    for src, dst in ALIASES:
        if src in raw and (dst not in raw or raw.get(dst) in (None, "", [])):
            raw[dst] = raw[src]
    if not set(raw).intersection(FIELDS):
        raise ValueError("未找到支持的选面或选点字段")
    def vector(v):
        return isinstance(v, list) and len(v) == 3 and all(type(x) in (int, float) and math.isfinite(x) for x in v)

    output = {}
    for k, title in FIELDS.items():
        values = raw.get(k, [])
        if not isinstance(values, list):
            raise ValueError(title + "需要数组")
        for item in values:
            if k.endswith("_faces"):
                if type(item) is not int or item < 0:
                    raise ValueError(title + "需要非负整数编号")
                continue
            if not isinstance(item, dict):
                raise ValueError(title + "需要点对象")
            p, n, fid = item.get("point"), item.get("normal"), item.get("face_id")
            ids = fid if isinstance(fid, list) else [fid]
            valid_ids = bool(ids) and all(type(i) is int and i >= 0 for i in ids)
            single = vector(p) and vector(n)
            multi = (isinstance(p, list) and isinstance(n, list) and len(p) == len(n) > 0
                     and all(vector(v) for v in p+n))
            if k == "ui_base_position_points":
                valid = single and type(fid) is int and valid_ids
            else:
                valid = ((single and (fid is None or (type(fid) is int and valid_ids)))
                         or (multi and (fid is None or (valid_ids and len(ids) == len(p))))
                         or (not p and not n and valid_ids))
            if not valid:
                raise ValueError(title + "的 point、normal 或 face_id 不匹配")
        output[k] = values
    params = {}
    if "plan_code" in raw:
        v = raw["plan_code"]
        if v not in ("A", "B", "C"):
            raise ValueError("plan_code 仅支持 A/B/C")
        params["plan_code"] = v
    if "clamping_fixture_type" in raw:
        v = raw["clamping_fixture_type"]
        if v not in DRIVES:
            raise ValueError("clamping_fixture_type 仅支持 manual/hydraulic/pneumatic")
        params["clamping_fixture_type"] = v
    if "machining_mode" in raw:
        v = raw["machining_mode"]
        if isinstance(v, str):
            v = v.strip()
        if v not in MACHINES:
            raise ValueError("machining_mode 不在支持列表: " + str(v))
        params["machining_mode"] = v
    if "z_min_clamp_face" in raw:
        v = raw["z_min_clamp_face"]
        if type(v) is not int:
            raise ValueError("z_min_clamp_face 需要整数")
        params["z_min_clamp_face"] = v
    for k in ("ai_generate_support", "workpiece_tilted", "need_vacuum", "enable_bottom_up_machining"):
        if k in raw:
            if type(raw[k]) is not bool:
                raise ValueError(k + " 需要布尔值")
            params[k] = raw[k]
    if "input_vacuum" in raw:
        params["input_vacuum"] = raw["input_vacuum"]
    if "clamp_type" in raw:
        v = raw["clamp_type"]
        if v not in ("up", "side", "suction"):
            raise ValueError("clamp_type 仅支持 up/side/suction")
        params["clamp_type"] = v
    if "workpiece_top_z" in raw:
        v = raw["workpiece_top_z"]
        if type(v) not in (int, float) or not math.isfinite(v):
            raise ValueError("workpiece_top_z 需要数字")
        params["workpiece_top_z"] = v
    material = ""
    for k in ("material", "workpiece_material", "材料"):
        v = raw.get(k)
        if isinstance(v, str) and v.strip():
            material = v.strip()[:50]
            break
    encode(output)
    encode(params)
    return {"faces": output, "params": params, "material": material}


def save_model(file):
    name = Path(file.filename).name
    if Path(name).suffix.lower() not in (".stp", ".step"):
        raise ValueError("工件必须为 .stp 或 .step")
    tmp = ROOT / "models" / (uuid.uuid4().hex + ".part")
    h = hashlib.sha256()
    try:
        with tmp.open("xb") as out:
            while chunk := file.stream.read(1024 * 1024):
                out.write(chunk)
                h.update(chunk)
        with tmp.open("rb") as fp:
            head = fp.read(1024)
            fp.seek(max(0, tmp.stat().st_size - 4096))
            if b"ISO-10303-21;" not in head or b"END-ISO-10303-21;" not in fp.read():
                raise ValueError("工件缺少 STEP 文件头或结束标记")
        sha = h.hexdigest()
        tmp.replace(ROOT / "models" / (sha + ".stp"))
        return dict(filename=name, sha=sha)
    finally:
        tmp.unlink(missing_ok=True)


def version(c, cid, rev):
    return json.loads(one(c, "SELECT body FROM versions WHERE cid=? AND rev=?", (cid, rev))["body"])


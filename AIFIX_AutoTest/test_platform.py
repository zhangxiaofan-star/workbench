from contextlib import ExitStack
from http.server import HTTPServer, BaseHTTPRequestHandler
from io import BytesIO
from pathlib import Path
import tempfile
import json
import threading
import unittest
from unittest.mock import patch

import server
import storage as st
import runner

STEP=b"ISO-10303-21;\nHEADER;\nENDSEC;\nDATA;\nENDSEC;\nEND-ISO-10303-21;"


class Fake(BaseHTTPRequestHandler):
    def log_message(self,*args):
        pass

    def send(self,data):
        self.send_response(200)
        self.end_headers()
        self.wfile.write(data if isinstance(data,bytes) else json.dumps(dict(success=True,data=data)).encode())

    def do_GET(self):
        if self.path.endswith("/complete-model"):
            self.send(self.server.model)
        elif self.path.endswith("/tasks"):
            self.send({"tasks":[]})
        else:
            self.send(dict(assembly_complete=True,complete_model_available=True) if self.server.assembled
                      else dict(planning_interaction={"waiting_ui":True}))

    def do_POST(self):
        body=self.rfile.read(int(self.headers["Content-Length"]))
        if self.path.endswith("/workpiece"):
            self.server.assembled=False
            self.send({"task_id":"fresh","workpiece_step":"AI_Result/fresh/input.stp"})
        elif self.path.endswith("/generate"):
            self.server.input=json.loads(body)
            self.send({"task_id":"fresh"})
        elif self.path.endswith("/assembly/start"):
            self.server.assembled=True
            self.send({})
        else:
            self.send_error(404)


class Test(unittest.TestCase):
    def setUp(self):
        stack=ExitStack()
        self.addCleanup(stack.close)
        tmp=stack.enter_context(tempfile.TemporaryDirectory(ignore_cleanup_errors=True))
        stack.enter_context(patch.object(st,"ROOT",Path(tmp)))
        stack.enter_context(patch.object(runner,"POLL",0.01))
        stack.enter_context(patch.object(server,"ci_token",return_value="ci-test-token"))
        stack.enter_context(patch.object(server,"manual_suite_enabled",return_value=True))
        st.init()
        self.client=server.app.test_client()
        self.headers={"X-AutoTest":server.TOKEN}
        self.ci_headers={"X-CI-Token":"ci-test-token"}
        self.assertEqual(self.client.get("/init").json["projects"],[])
        self.srv=stack.enter_context(HTTPServer(("127.0.0.1",0),Fake))
        self.srv.model=STEP
        threading.Thread(target=self.srv.serve_forever,daemon=True).start()
        stack.callback(self.srv.shutdown)
        self.host=f"http://127.0.0.1:{self.srv.server_port}"
        self.post("/projects",dict(name="QA",server=self.host))
        self.post("/p/1/categories",dict(name="管道"))
        self.meta=dict(category="1",plan="A",material="钢",drive="manual",machine="THREE_AXIS_Z")
        self.save(dict(ui_base_plane_faces=[12],task_id="old",plan_code="B",material="铝"))
        self.run_args=dict(ids=[1],versions={"1":1},server=self.host)

    def save(self,d,rev=None,code=200):
        data=dict(id="1",rev=str(rev)) if rev else dict(**self.meta,model=(BytesIO(STEP),"input.stp"))
        data["faces"]=(BytesIO(json.dumps(d).encode()),"task_input.json")
        r=self.client.post("/p/1/cases",data=data,headers=self.headers)
        self.assertEqual(r.status_code,code,r.json)

    def post(self,path,data):
        r=self.client.post(path,json=data,headers=self.headers)
        self.assertLess(r.status_code,300,r.json)
        return r.json

    def test_version_pin_and_acceptance(self):
        self.post("/p/1/check",{})
        with patch.object(runner.queue,"submit"):
            self.post("/p/1/runs",self.run_args)
        self.save(dict(ui_candidate_faces=[7,8]),1)
        case=self.client.get("/p/1").json["cases"][0]
        self.assertEqual(case["rev"],2)
        self.assertEqual(case["faces"]["ui_base_plane_faces"],[])
        self.assertEqual(case["faces"]["ui_candidate_faces"],[7,8])
        runner.execute(1)
        detail=self.client.get("/p/1/runs/1").json
        self.assertEqual(detail["run"]["status"],"completed",detail)
        self.assertEqual(len(detail["checks"]),6)
        self.assertEqual(self.srv.input["ui_base_plane_faces"],[12])
        self.assertEqual(self.srv.input["plan_code"],"A")
        self.assertEqual(self.srv.input["task_id"],"fresh")
        self.assertNotIn("material",self.srv.input)
        self.assertFalse(list(st.ROOT.rglob("complete.stp")))
        self.post("/p/1/runs/1",dict(reviewer="工艺",verdict="reject",note="夹具干涉"))
        self.assertEqual(self.client.get("/p/1/runs/1").json["reviews"][0]["note"],"夹具干涉")
        self.post("/p/1/runs",self.run_args|dict(versions={"1":2}))
        runner.queue.submit(lambda:None).result(timeout=10)
        self.assertEqual(self.srv.input["ui_candidate_faces"],[7,8])

    def test_task_input_imports_all_fields(self):
        raw={
            "task_id":"old","workpiece_step":"old.stp","ui_base_plane_faces":[4],
            "plan_code":"B","clamping_fixture_type":"hydraulic",
            "machining_mode":"FIVE_AXIS_CA_TABLE","material":"铝",
            "z_min_clamp_face":3,"ai_generate_support":False,
            "workpiece_tilted":True,"need_vacuum":True,
            "input_vacuum":[[1,2,3]],"enable_bottom_up_machining":True,
            "clamp_type":"side","workpiece_top_z":12.5,
        }
        r=self.client.post("/p/1/cases",data=dict(
            model=(BytesIO(STEP),"auto.stp"),
            faces=(BytesIO(json.dumps(raw,ensure_ascii=False).encode("utf-8")),"task_input.json"),
        ),headers=self.headers)
        self.assertEqual(r.status_code,200,r.json)
        cid=r.json["id"]
        case=next(c for c in self.client.get("/p/1").json["cases"] if c["id"]==cid)
        self.assertEqual((case["plan"],case["drive"],case["machine"],case["material"]),
                         ("B","hydraulic","FIVE_AXIS_CA_TABLE","铝"))
        self.assertEqual(case["params"]["z_min_clamp_face"],3)
        self.assertEqual(case["params"]["clamp_type"],"side")
        self.assertNotIn("task_id",case["params"])
        with patch.object(runner.queue,"submit"):
            self.post("/p/1/runs",dict(ids=[cid],versions={str(cid):1},server=self.host))
        rid=self.client.get("/p/1").json["runs"][0]["id"]
        runner.execute(rid)
        body=self.srv.input
        self.assertEqual((body["task_id"],body["workpiece_step"]),("fresh","AI_Result/fresh/input.stp"))
        self.assertEqual((body["plan_code"],body["clamping_fixture_type"],body["machining_mode"]),
                         ("B","hydraulic","FIVE_AXIS_CA_TABLE"))
        self.assertEqual(body["z_min_clamp_face"],3)
        self.assertIs(body["ai_generate_support"],False)
        self.assertIs(body["workpiece_tilted"],True)
        self.assertEqual(body["clamp_type"],"side")
        self.assertEqual(body["workpiece_top_z"],12.5)
        self.assertNotIn("material",body)

    def test_download_without_local_path(self):
        self.post("/projects",dict(id=1,name="QA",server=self.host))
        self.post("/p/1/runs",self.run_args)
        runner.queue.submit(lambda:None).result(timeout=10)
        row=self.client.get("/p/1/runs/1").json["run"]
        from datetime import datetime
        from urllib.parse import unquote
        stamp=datetime.fromisoformat(row["created"]).strftime("%Y%m%d_%H%M%S")
        with self.client.get("/p/1/runs/1/model") as response:
            self.assertEqual(response.data,STEP)
            self.assertIn(f'filename="input_{stamp}_complete.stp"',response.headers["Content-Disposition"])
        header=server.download_header("弯管_OP10.step",row["created"],1)
        self.assertIn(f"filename*=UTF-8''弯管_OP10_{stamp}_complete.stp",unquote(header))
        self.assertFalse(list(st.ROOT.rglob("*complete.stp")))

    def test_invalid_json_keeps_current(self):
        for raw in ({"task_id":"abc"},{"ui_base_plane_faces":["x"]},{"ui_candidate_points":[{}]}):
            self.save(raw,1,400)
        self.assertEqual(self.client.get("/p/1").json["cases"][0]["rev"],1)
        self.assertEqual(self.client.post("/projects",json={}).status_code,403)

    def test_bad_artifact(self):
        self.srv.model=b"error"
        self.post("/p/1/runs",self.run_args)
        runner.queue.submit(lambda:None).result(timeout=10)
        detail=self.client.get("/p/1/runs/1").json
        self.assertEqual(detail["run"]["status"],"failed")
        self.assertFalse(detail["checks"][0]["passed"])

    def test_category_lifecycle(self):
        old=self.client.get("/p/1").json["cases"][0]
        self.assertEqual((old["name"],old["category"]),("input",1))
        self.post("/projects",dict(name="Other",server=self.host))
        second=self.post("/p/2/categories",dict(name="管道"))
        self.assertNotEqual(second["id"],1)
        def reject(path, **data):
            res=self.client.post(path,json=data,headers=self.headers)
            self.assertEqual(res.status_code,400,res.json)
        reject("/p/1/categories",name="管道")
        reject("/p/1/categories",id=1,name="其他")
        reject("/p/2/categories",id=1,name="阀体")
        url="/p/1/cases"
        res=self.client.post(url,data=dict(id=1,rev=1,category=second["id"]),headers=self.headers)
        self.assertEqual(res.status_code,400)
        cat=self.post("/p/1/categories",dict(name="电机壳"))
        self.post("/p/1/categories",dict(id=1,delete=True))
        self.assertIsNone(self.client.get("/p/1").json["cases"][0]["category"])
        res=self.client.post(url,data=dict(id=1,rev=1,category=cat["id"]),headers=self.headers)
        self.assertEqual(res.status_code,200)
        payload=self.meta|dict(category=cat["id"],name="ignored",model=(BytesIO(STEP),"大洋.49C97_OP10.STEP"),
                         faces=(BytesIO(b'{"ui_base_plane_faces":[3]}'),"faces.json"))
        self.assertEqual(self.client.post(url,data=payload,headers=self.headers).status_code,200)
        self.assertEqual(self.client.get("/p/1").json["cases"][0]["name"],"大洋.49C97_OP10")
        args=self.run_args|dict(category=cat["id"],versions={"1":2,"2":1})
        reject("/p/1/runs",**args)
        with patch.object(runner.queue,"submit") as enqueue:
            self.post("/p/1/runs",args|dict(ids=[1,2]))
            self.assertEqual(enqueue.call_count,2)
        self.assertEqual(len({r["batch"] for r in self.client.get("/p/1").json["runs"]}),1)

    def test_bulk_and_history(self):
        payload=self.meta|dict(category="0",model=(BytesIO(STEP),"second.step"),
                             faces=(BytesIO(b'{"ui_base_plane_faces":[3]}'),"faces.json"))
        self.assertEqual(self.client.post("/p/1/cases",data=payload,headers=self.headers).status_code,200)
        url="/p/1/cases/bulk"
        args=dict(ids=[2,1],versions={"1":1,"2":1})
        self.post(url,args|dict(action="move",category=1))
        self.assertEqual([x["category"] for x in self.client.get("/p/1").json["cases"]],[1,1])
        self.post("/projects",dict(name="Other",server=self.host))
        other=self.post("/p/2/categories",dict(name="管道"))
        self.assertEqual(self.client.post(url,json=args|dict(action="move",category=other["id"]),headers=self.headers).status_code,400)
        with patch.object(runner.queue,"submit"):
            self.post("/p/1/runs",self.run_args)
        delete=args|dict(action="delete")
        self.assertEqual(self.client.post(url,json=delete,headers=self.headers).status_code,400)
        self.assertEqual(len(self.client.get("/p/1").json["cases"]),2)
        runner.execute(1)
        self.post(url,delete)
        state=self.client.get("/p/1").json
        self.assertEqual(state["cases"],[])
        self.assertEqual(state["runs"][0]["name"],"input")
        self.assertEqual(self.client.get("/p/1/runs/1/model").data,STEP)
        self.assertEqual(self.client.post("/p/1/runs",json=self.run_args,headers=self.headers).status_code,400)
        self.save(dict(ui_base_plane_faces=[3]))
        self.assertGreater(self.client.get("/p/1").json["cases"][0]["id"],2)

    def test_suite_membership(self):
        url="/p/1/suites"
        state=lambda:self.client.get("/p/1").json
        self.post(url,dict(name="冒烟",ids=[1,1]))
        self.post(url,dict(name="回归",ids=[1]))
        self.assertEqual([s["ids"] for s in state()["suites"]],[[1],[1]])
        self.post("/projects",dict(name="other",server=self.host))
        self.assertEqual(self.client.get("/p/2").json["suites"],[])
        for path,payload in [("/p/2/suites",dict(name="越界",ids=[1])),
                             (url,dict(name="空",ids=[])),
                             (url,dict(id=1,revision=0,delete=True))]:
            self.assertEqual(self.client.post(path,json=payload,headers=self.headers).status_code,400)
        self.post(url,dict(id=1,revision=1,delete=True))
        self.assertEqual(len(state()["cases"]),1)
        self.post("/p/1/cases/bulk",dict(action="delete",ids=[1],versions={"1":1}))
        self.assertEqual(state()["suites"][0]["ids"],[])

    def test_suite_run(self):
        self.post("/p/1/suites",dict(name="回归",ids=[1]))
        self.save(dict(ui_base_plane_faces=[13]),1)
        args=dict(self.run_args,suite=dict(id=1,revision=1))
        self.assertEqual(self.client.post("/p/1/runs",json=args,headers=self.headers).status_code,400)
        args["versions"]={"1":2}
        self.post("/p/1/runs",args)
        runner.queue.submit(lambda:None).result(timeout=10)
        self.post("/p/1/suites",dict(id=1,revision=1,name="更新",ids=[1]))
        self.assertEqual(self.client.post("/p/1/runs",json=args,headers=self.headers).status_code,400)
        self.post("/p/1/suites",dict(id=1,revision=2,delete=True))
        r=self.client.get("/p/1").json["runs"][0]
        self.assertEqual((r["rev"],r["status"]),(2,"completed"))
        self.assertTrue(r["label"].startswith("回归 · "))

    def test_ci_auth_and_catalog(self):
        self.assertEqual(self.client.get("/api/ci/health").status_code,401)
        self.assertEqual(self.client.get("/api/ci/health",headers={"X-CI-Token":"bad"}).status_code,401)
        body=self.client.get("/api/ci/health",headers=self.ci_headers).json
        self.assertTrue(body["success"])
        self.assertTrue(body["data"]["idle"])
        self.assertEqual(self.client.get("/api/ci/health",headers={"Authorization":"Bearer ci-test-token"}).status_code,200)
        with patch.object(server,"ci_token",return_value=""):
            self.assertEqual(self.client.get("/api/ci/health",headers=self.ci_headers).status_code,503)
        self.post("/p/1/suites",dict(name="冒烟",ids=[1]))
        projects=self.client.get("/api/ci/projects",headers=self.ci_headers).json["data"]["projects"]
        self.assertEqual((projects[0]["id"],projects[0]["case_count"],projects[0]["suite_count"]),(1,1,1))
        suites=self.client.get("/api/ci/projects/1/suites",headers=self.ci_headers).json["data"]["suites"]
        self.assertEqual([(s["id"],s["name"],s["virtual"]) for s in suites],[(1,"冒烟",False),(0,"全部用例",True)])
        self.assertEqual(suites[0]["revision"],1)
        self.assertEqual(suites[0]["cases"][0]["name"],"input")
        self.assertEqual(self.client.get("/api/ci/projects/9/suites",headers=self.ci_headers).status_code,404)

    def test_ci_run_lifecycle(self):
        self.post("/p/1/suites",dict(name="回归",ids=[1]))
        with patch.object(runner.queue,"submit") as enqueue:
            res=self.client.post("/api/ci/runs",json=dict(project_id=1,suite_id=1,suite_revision=1,label=" nightly ",build="abc123"),headers=self.ci_headers)
        self.assertEqual(res.status_code,202,res.json)
        data=res.json["data"]
        batch=data["batch_id"]
        self.assertEqual((data["total"],data["label"],data["build"]),(1,"回归 · nightly","abc123"))
        self.assertEqual(enqueue.call_count,1)
        status=self.client.get(f"/api/ci/runs/{batch}",headers=self.ci_headers).json["data"]
        self.assertEqual((status["status"],status["complete"]),("queued",False))
        self.assertEqual(status["suite_name"],"回归")
        self.assertEqual(self.client.get(f"/api/ci/runs/{batch}/result",headers=self.ci_headers).status_code,409)
        self.assertEqual(self.client.get(f"/api/ci/runs/{batch}/junit",headers=self.ci_headers).status_code,409)
        runner.execute(status["runs"][0]["run_id"])
        status=self.client.get(f"/api/ci/runs/{batch}",headers=self.ci_headers).json["data"]
        self.assertEqual((status["status"],status["complete"]),("completed",True))
        self.assertEqual(status["summary"],{"total":1,"passed":1,"failed":0,"skipped":0})
        result=self.client.get(f"/api/ci/runs/{batch}/result",headers=self.ci_headers).json["data"]
        self.assertTrue(result["results"][0]["passed"])
        self.assertEqual(result["results"][0]["case_rev"],1)
        xml=self.client.get(f"/api/ci/runs/{batch}/junit",headers=self.ci_headers)
        self.assertEqual(xml.status_code,200)
        self.assertIn(b"<testcase",xml.data)
        self.assertIn("回归".encode(),xml.data)
        self.assertIn(b'failures="0"',xml.data)
        with patch.object(runner.queue,"submit"):
            bad=self.client.post("/api/ci/runs",json=dict(project_id=1,suite_id=1,suite_revision=0),headers=self.ci_headers)
        self.assertEqual(bad.status_code,409)
        with patch.object(runner.queue,"submit"):
            all_suite=self.client.post("/api/ci/runs",json=dict(project_id=1,suite_id=0),headers=self.ci_headers)
        self.assertEqual(all_suite.status_code,202,all_suite.json)
        self.assertEqual(self.client.post(f"/api/ci/runs/{batch}/retry",json={},headers=self.ci_headers).status_code,409)

    def test_ci_failed_retry_and_junit(self):
        self.post("/p/1/suites",dict(name="回归",ids=[1]))
        self.srv.model=b"error"
        with patch.object(runner.queue,"submit"):
            res=self.client.post("/api/ci/runs",json=dict(project_id=1,suite_id=1,label="nightly",build="b1"),headers=self.ci_headers)
        batch=res.json["data"]["batch_id"]
        run_id=self.client.get(f"/api/ci/runs/{batch}",headers=self.ci_headers).json["data"]["runs"][0]["run_id"]
        runner.execute(run_id)
        status=self.client.get(f"/api/ci/runs/{batch}",headers=self.ci_headers).json["data"]
        self.assertEqual((status["status"],status["runs"][0]["status"]),("failed","failed"))
        result=self.client.get(f"/api/ci/runs/{batch}/result",headers=self.ci_headers).json["data"]
        self.assertFalse(result["results"][0]["passed"])
        self.assertTrue(result["results"][0]["failed_checks"])
        xml=self.client.get(f"/api/ci/runs/{batch}/junit",headers=self.ci_headers)
        self.assertIn(b"<failure",xml.data)
        self.srv.model=STEP
        with patch.object(runner.queue,"submit"):
            retry=self.client.post(f"/api/ci/runs/{batch}/retry",json={"build":"b2"},headers=self.ci_headers)
        self.assertEqual(retry.status_code,202,retry.json)
        data=retry.json["data"]
        self.assertNotEqual(data["batch_id"],batch)
        self.assertEqual((data["total"],data["build"],data["suite_id"]),(1,"b2",1))
        self.assertIn("重试",data["label"])
        self.assertEqual(self.client.post(f"/api/ci/runs/{data['batch_id']}/retry",json={},headers=self.ci_headers).status_code,409)
        runner.execute(data["runs"][0])
        status2=self.client.get(f"/api/ci/runs/{data['batch_id']}",headers=self.ci_headers).json["data"]
        self.assertEqual(status2["trigger"],"ci")
        self.assertEqual((status2["runs"][0]["case_rev"],status2["runs"][0]["status"]),(1,"completed"))

    def test_ci_source_and_manual_lock(self):
        self.post("/p/1/suites",dict(name="回归",ids=[1]))
        with patch.object(runner.queue,"submit") as enqueue:
            res=self.client.post("/api/ci/runs",json=dict(project_id=1,suite_id=1),headers=self.ci_headers)
        self.assertEqual(res.status_code,202,res.json)
        batch=res.json["data"]["batch_id"]
        status=self.client.get(f"/api/ci/runs/{batch}",headers=self.ci_headers).json["data"]
        self.assertEqual((status["trigger"],status["runs"][0]["trigger"]),("ci","ci"))
        blocked=self.client.post("/p/1/runs",json=self.run_args,headers=self.headers)
        self.assertEqual(blocked.status_code,400,blocked.json)
        self.assertIn("CI",blocked.json["error"])
        runner.execute(status["runs"][0]["run_id"])
        result=self.client.get(f"/api/ci/runs/{batch}/result",headers=self.ci_headers).json["data"]
        self.assertEqual((result["trigger"],result["results"][0]["trigger"]),("ci","ci"))
        with patch.object(runner.queue,"submit") as enqueue:
            self.post("/p/1/runs",self.run_args)
        triggers={r["trigger"] for r in self.client.get("/p/1").json["runs"]}
        self.assertEqual(triggers,{"ci","manual"})

    def test_manual_suite_disabled(self):
        self.post("/p/1/suites",dict(name="回归",ids=[1]))
        second=self.meta|dict(model=(BytesIO(STEP),"second.stp"),
                              faces=(BytesIO(b'{"ui_base_plane_faces":[3]}'),"faces.json"))
        self.assertEqual(self.client.post("/p/1/cases",data=second,headers=self.headers).status_code,200)
        with patch.object(server,"manual_suite_enabled",return_value=False):
            self.assertIs(self.client.get("/init").json["manual_suite_run"],False)
            suite=self.client.post("/p/1/runs",json=self.run_args|dict(suite=dict(id=1,revision=1)),headers=self.headers)
            self.assertEqual(suite.status_code,400,suite.json)
            self.assertIn("CI",suite.json["error"])
            multi=self.client.post("/p/1/runs",json=dict(ids=[1,2],versions={"1":1,"2":1},server=self.host),headers=self.headers)
            self.assertEqual(multi.status_code,400,multi.json)
            with patch.object(runner.queue,"submit"):
                self.post("/p/1/runs",self.run_args)

    def test_serial_batch(self):
        payload=self.meta|dict(model=(BytesIO(STEP),"next.stp"),
                              faces=(BytesIO(b'{"ui_base_plane_faces":[3]}'),"faces.json"))
        self.assertEqual(self.client.post("/p/1/cases",data=payload,headers=self.headers).status_code,200)
        first=threading.Event()
        release=threading.Event()
        original=runner.execute
        def controlled(rid):
            if rid==1:
                first.set()
                release.wait(5)
            original(rid)
        with patch.object(runner,"execute",controlled):
            self.post("/p/1/runs",dict(ids=[1,2],versions={"1":1,"2":1},server=self.host))
            try:
                self.assertTrue(first.wait(3))
                self.assertEqual(self.client.get("/p/1/runs/2").json["run"]["status"],"queued")
            finally:
                release.set()
                runner.queue.submit(lambda:None).result(timeout=10)
        self.assertEqual([r["status"] for r in self.client.get("/p/1").json["runs"]],["completed"]*2)

    def test_delete_run_after_case_removal(self):
        self.post("/p/1/runs", self.run_args)
        runner.queue.submit(lambda: None).result(timeout=10)
        self.post("/p/1/cases/bulk", self.run_args | dict(action="delete"))
        self.post("/projects", dict(name="Other", server=self.host))
        self.assertEqual(self.client.post("/p/2/runs/1/delete", json={}, headers=self.headers).status_code, 400)
        self.post("/p/1/runs/1/delete", {})
        self.assertEqual(self.client.get("/p/1").json["runs"], [])
        for suffix in ("", "/model"):
            self.assertEqual(self.client.get("/p/1/runs/1"+suffix).status_code, 400)

    def test_delete_case_with_history(self):
        with patch.object(runner.queue, "submit"):
            self.post("/p/1/runs", self.run_args)
        self.assertEqual(self.client.post("/p/1/runs/1/delete", json={}, headers=self.headers).status_code, 400)
        self.post("/p/1/runs/1", dict(cancel=True))
        self.post("/p/1/cases/bulk", self.run_args | dict(action="delete", delete_runs=True))
        self.assertEqual(self.client.get("/p/1").json["runs"], [])

    def test_cancel_and_isolation(self):
        with patch.object(runner.queue,"submit"):
            self.post("/p/1/runs",self.run_args)
            self.post("/p/1/runs/1",dict(cancel=True))
        runner.execute(1)
        self.assertEqual(self.client.get("/p/1/runs/1").json["run"]["status"],"cancelled")
        self.post("/projects",dict(name="B",server=self.host))
        self.assertEqual(self.client.get("/p/2/runs/1").status_code,400)
        self.post("/projects",dict(name="QA",id=1,delete=True))
        self.assertEqual(self.client.get("/p/1").status_code,400)


if __name__=="__main__":
    unittest.main()

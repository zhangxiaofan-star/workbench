import contextlib
import io
import json
import sys
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import aifix_autotest_ci as client


class State:
    def __init__(self):
        self.fail = False
        self.batches = {}
        self.counter = 0
        self.retries = 0
        self.runs_payload = None


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def _send(self, data, code=200, raw=None):
        body = raw if raw is not None else json.dumps(data).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/xml" if raw is not None else "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _auth(self):
        if self.headers.get("X-CI-Token") != "t":
            self._send({"success": False, "error": "UNAUTHORIZED", "message": "bad token"}, 401)
            return False
        return True

    def do_GET(self):
        if not self._auth():
            return
        state = self.server.state
        if self.path == "/api/ci/health":
            self._send({"success": True, "data": {"idle": True, "queue": {"active": 0, "queued": 0, "running": 0}}})
        elif self.path == "/api/ci/projects":
            self._send({"success": True, "data": {"projects": [
                {"id": 1, "name": "QA", "server": "http://x", "case_count": 1, "suite_count": 1}], "total": 1}})
        elif self.path == "/api/ci/projects/1/suites":
            self._send({"success": True, "data": {"suites": [
                {"id": 1, "name": "回归", "revision": 4, "virtual": False, "case_count": 1, "cases": []}]}})
        elif self.path.startswith("/api/ci/runs/") and self.path.endswith("/result"):
            failed = state.batches.get(self.path.split("/")[4], {}).get("failed", False)
            self._send({"success": True, "data": {
                "summary": {"total": 1, "passed": 0 if failed else 1, "failed": 1 if failed else 0, "skipped": 0},
                "results": [{"case_name": "case1", "case_rev": 1, "passed": not failed,
                             "status": "failed" if failed else "completed", "error": "boom" if failed else None}]}})
        elif self.path.startswith("/api/ci/runs/") and self.path.endswith("/junit"):
            failed = state.batches.get(self.path.split("/")[4], {}).get("failed", False)
            xml = (b"<testsuites><testsuite><testcase>"
                   + (b"<failure>boom</failure>" if failed else b"")
                   + b"</testcase></testsuite></testsuites>")
            self._send(None, raw=xml)
        elif self.path.startswith("/api/ci/runs/"):
            batch = self.path.split("/")[4]
            failed = state.batches.get(batch, {}).get("failed", False)
            self._send({"success": True, "data": {
                "batch_id": batch, "complete": True, "status": "failed" if failed else "completed",
                "summary": {"total": 1, "passed": 0 if failed else 1, "failed": 1 if failed else 0, "skipped": 0}}})
        else:
            self._send({"success": False, "error": "HTTP_ERROR", "message": "not found"}, 404)

    def do_POST(self):
        if not self._auth():
            return
        length = int(self.headers.get("Content-Length", "0"))
        body = json.loads(self.rfile.read(length) or b"{}")
        state = self.server.state
        if self.path == "/api/ci/runs":
            state.runs_payload = body
            state.counter += 1
            batch = f"b{state.counter}"
            state.batches[batch] = {"failed": state.fail}
            self._send({"success": True, "data": {
                "batch_id": batch, "total": 1, "label": "回归 · x", "build": body.get("build")}}, 202)
        elif self.path.endswith("/retry"):
            state.retries += 1
            state.counter += 1
            batch = f"b{state.counter}"
            state.batches[batch] = {"failed": False}
            self._send({"success": True, "data": {
                "batch_id": batch, "total": 1, "label": "回归 · x · 重试", "build": "b"}}, 202)
        else:
            self._send({"success": False, "error": "HTTP_ERROR", "message": "not found"}, 404)


class TestClient(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = HTTPServer(("127.0.0.1", 0), Handler)
        cls.server.state = State()
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.url = f"http://127.0.0.1:{cls.server.server_port}"

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()

    def setUp(self):
        self.server.state = State()

    def call(self, argv):
        out = io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            code = client.main(argv)
        return code, out.getvalue()

    def run_argv(self, tmp, *extra):
        return ["run", "--url", self.url, "--token", "t", "--project", "QA", "--suite", "回归",
                "--label", "L", "--build", "abc", "--poll", "0.01", "--timeout", "5",
                "--result-out", str(Path(tmp) / "result.json"),
                "--junit-out", str(Path(tmp) / "junit.xml"), *extra]

    def test_list_and_wait_idle(self):
        code, out = self.call(["list", "--url", self.url, "--token", "t"])
        self.assertEqual(code, 0, out)
        self.assertIn("QA", out)
        code, out = self.call(["list", "--url", self.url, "--token", "t", "--project", "QA"])
        self.assertEqual(code, 0, out)
        self.assertIn("回归", out)
        code, out = self.call(["wait-idle", "--url", self.url, "--token", "t", "--timeout", "5"])
        self.assertEqual(code, 0, out)
        self.assertIn("[idle]", out)

    def test_bad_token(self):
        code, out = self.call(["wait-idle", "--url", self.url, "--token", "bad"])
        self.assertEqual(code, 2, out)
        self.assertIn("401", out)

    def test_run_success(self):
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
            code, out = self.call(self.run_argv(tmp))
            self.assertEqual(code, 0, out)
            self.assertIn("全部通过", out)
            result = json.loads((Path(tmp) / "result.json").read_text(encoding="utf-8"))
            self.assertEqual(result["summary"]["passed"], 1)
            self.assertIn("<testcase", (Path(tmp) / "junit.xml").read_text(encoding="utf-8"))
            self.assertEqual(self.server.state.runs_payload["suite_revision"], 4)
            self.assertEqual(self.server.state.runs_payload["build"], "abc")

    def test_run_failure_without_retry(self):
        self.server.state.fail = True
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
            code, out = self.call(self.run_argv(tmp))
        self.assertEqual(code, 1, out)
        self.assertIn("[failed]", out)
        self.assertEqual(self.server.state.retries, 0)

    def test_run_failure_retry_success(self):
        self.server.state.fail = True
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
            code, out = self.call(self.run_argv(tmp, "--retry", "1"))
            self.assertEqual(code, 0, out)
            self.assertIn("[retry]", out)
            self.assertEqual(self.server.state.retries, 1)
            result = json.loads((Path(tmp) / "result.json").read_text(encoding="utf-8"))
            self.assertEqual(result["summary"]["passed"], 1)


if __name__ == "__main__":
    unittest.main()

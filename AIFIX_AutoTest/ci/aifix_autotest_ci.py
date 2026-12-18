#!/usr/bin/env python3
"""AIFIX AutoTest CI 客户端（仅标准库，Python 3.8+）。

用法（--url / --token 也支持环境变量 AUTOTEST_URL / AUTOTEST_TOKEN）:
  python aifix_autotest_ci.py list --url http://<AutoTest主机>:5200
  python aifix_autotest_ci.py list --url http://<AutoTest主机>:5200 --project "<项目名或ID>"
  python aifix_autotest_ci.py wait-idle --url http://<AutoTest主机>:5200 --timeout 600
  python aifix_autotest_ci.py run --url http://<AutoTest主机>:5200 \
      --project "<项目名或ID>" --suite "<测试集名或ID>" --label "Jenkins #128" --build 671403c95

退出码：0 成功（全部用例 completed）；1 存在失败或跳过；2 参数/接口错误；3 等待超时。
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path


class ApiError(RuntimeError):
    pass


def _request(base, token, path, method="GET", payload=None, raw=False, timeout=30.0):
    url = base.rstrip("/") + path
    headers = {"X-CI-Token": token}
    data = None
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
        headers["Content-Type"] = "application/json"
    request = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            content = response.read()
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", "replace")
        try:
            body = json.loads(detail)
            if isinstance(body, dict):
                detail = f"{body.get('error', 'ERROR')}: {body.get('message', '')}".strip()
        except ValueError:
            pass
        raise ApiError(f"{method} {path} -> HTTP {exc.code}: {detail}") from None
    except (urllib.error.URLError, OSError) as exc:
        raise ApiError(f"{method} {path} -> 连接失败: {exc}") from None
    if raw:
        return content
    try:
        body = json.loads(content.decode("utf-8"))
    except ValueError:
        raise ApiError(f"{method} {path} -> 响应不是合法 JSON") from None
    if not isinstance(body, dict) or body.get("success") is not True:
        error = body.get("error") if isinstance(body, dict) else "ERROR"
        message = body.get("message") if isinstance(body, dict) else ""
        raise ApiError(f"{method} {path} -> {error}: {message}")
    return body.get("data")


def _base(args):
    base = (args.url or os.environ.get("AUTOTEST_URL") or "").strip()
    if not base:
        raise ApiError("缺少 AutoTest 地址：请使用 --url 或环境变量 AUTOTEST_URL")
    return base.rstrip("/")


def _token(args):
    token = (args.token or os.environ.get("AUTOTEST_TOKEN") or "").strip()
    if not token:
        raise ApiError("缺少 Token：请使用 --token 或环境变量 AUTOTEST_TOKEN")
    return token


def _project(base, token, value):
    projects = (_request(base, token, "/api/ci/projects") or {}).get("projects") or []
    text = str(value).strip()
    for project in projects:
        if str(project.get("id")) == text or project.get("name") == text:
            return project
    raise ApiError(f"未找到项目：{value}")


def _suite(base, token, project_id, value):
    suites = (_request(base, token, f"/api/ci/projects/{project_id}/suites") or {}).get("suites") or []
    text = str(value).strip()
    for suite in suites:
        if str(suite.get("id")) == text or suite.get("name") == text:
            return suite
    raise ApiError(f"项目 {project_id} 下未找到测试集：{value}")


def _wait_idle(base, token, timeout, interval):
    deadline = time.monotonic() + max(0.0, timeout)
    last = None
    while True:
        data = _request(base, token, "/api/ci/health") or {}
        queue = data.get("queue") or {}
        text = f"active={queue.get('active')} queued={queue.get('queued')} running={queue.get('running')}"
        if data.get("idle") is True:
            print(f"[idle] {text}", flush=True)
            return 0
        if text != last:
            print(f"[wait] {text}", flush=True)
            last = text
        if time.monotonic() >= deadline:
            print(f"[timeout] AutoTest 队列未在 {timeout:g} 秒内空闲（{text}）", file=sys.stderr)
            return 3
        time.sleep(interval)


def _poll_batch(base, token, batch, interval, timeout):
    deadline = time.monotonic() + max(0.0, timeout)
    last = None
    while True:
        data = _request(base, token, f"/api/ci/runs/{batch}") or {}
        summary = data.get("summary") or {}
        text = (f"status={data.get('status')} passed={summary.get('passed')} "
                f"failed={summary.get('failed')} skipped={summary.get('skipped')} total={summary.get('total')}")
        if text != last:
            print(f"[poll] batch={batch} {text}", flush=True)
            last = text
        if data.get("complete") is True:
            return data
        if time.monotonic() >= deadline:
            print(f"[timeout] 批次 {batch} 未在 {timeout:g} 秒内结束（{text}）", file=sys.stderr)
            return None
        time.sleep(interval)


def _outputs(base, token, batch, result_out, junit_out):
    result = _request(base, token, f"/api/ci/runs/{batch}/result") or {}
    if result_out:
        path = Path(result_out)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    if junit_out:
        raw = _request(base, token, f"/api/ci/runs/{batch}/junit", raw=True)
        path = Path(junit_out)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(raw)
    return result


def cmd_list(args):
    base, token = _base(args), _token(args)
    if not args.project:
        projects = (_request(base, token, "/api/ci/projects") or {}).get("projects") or []
        print("项目：")
        for project in projects:
            print(f"  id={project.get('id')} name={project.get('name')} server={project.get('server')} "
                  f"cases={project.get('case_count')} suites={project.get('suite_count')}")
        return 0
    project = _project(base, token, args.project)
    suites = (_request(base, token, f"/api/ci/projects/{project['id']}/suites") or {}).get("suites") or []
    print(f"项目 {project['id']} · {project['name']} 的测试集：")
    for suite in suites:
        detail = "虚拟" if suite.get("virtual") else f"revision={suite.get('revision')}"
        print(f"  id={suite.get('id')} name={suite.get('name')} {detail} cases={suite.get('case_count')}")
    return 0


def cmd_wait_idle(args):
    return _wait_idle(_base(args), _token(args), args.timeout, args.interval)


def cmd_run(args):
    base, token = _base(args), _token(args)
    if args.wait_idle and args.wait_idle > 0:
        rc = _wait_idle(base, token, args.wait_idle, args.poll)
        if rc:
            return rc
    project = _project(base, token, args.project)
    suite = _suite(base, token, project["id"], args.suite)
    label = (args.label or os.environ.get("BUILD_TAG") or
             (f"build #{os.environ['BUILD_NUMBER']}" if os.environ.get("BUILD_NUMBER") else "")).strip()
    build = (args.build or os.environ.get("GIT_COMMIT") or "").strip()
    payload = {"project_id": project["id"], "suite_id": suite["id"]}
    if label:
        payload["label"] = label
    if build:
        payload["build"] = build
    if suite.get("revision") is not None:
        payload["suite_revision"] = suite["revision"]
    submitted = _request(base, token, "/api/ci/runs", method="POST", payload=payload) or {}
    batch = submitted.get("batch_id")
    if not batch:
        raise ApiError("提交成功但响应缺少 batch_id")
    print(f"[submit] batch={batch} project={project['id']}({project.get('name')}) "
          f"suite={suite['id']}({suite.get('name')}) revision={suite.get('revision')} "
          f"total={submitted.get('total')} label={submitted.get('label')} build={submitted.get('build')}", flush=True)
    retries = max(0, args.retry)
    while True:
        status = _poll_batch(base, token, batch, args.poll, args.timeout)
        if status is None:
            return 3
        summary = status.get("summary") or {}
        print(f"[batch] batch={batch} status={status.get('status')} "
              f"passed={summary.get('passed')}/{summary.get('total')} "
              f"failed={summary.get('failed')} skipped={summary.get('skipped')}", flush=True)
        result = _outputs(base, token, batch, args.result_out, args.junit_out)
        for item in (result.get("results") or []):
            if not item.get("passed"):
                print(f"[failed] {item.get('case_name')} V{item.get('case_rev')}: "
                      f"{item.get('status')} {item.get('error') or ''}", flush=True)
        if summary.get("failed", 0) == 0 and summary.get("skipped", 0) == 0:
            print(f"[done] 全部通过；结果：{args.result_out}，报告：{args.junit_out}", flush=True)
            return 0
        if retries > 0:
            retries -= 1
            retry_payload = {}
            if build:
                retry_payload["build"] = build
            retried = _request(base, token, f"/api/ci/runs/{batch}/retry",
                               method="POST", payload=retry_payload) or {}
            batch = retried.get("batch_id")
            if not batch:
                raise ApiError("重试成功但响应缺少 batch_id")
            print(f"[retry] 重试批次 batch={batch} total={retried.get('total')} "
                  f"label={retried.get('label')}", flush=True)
            continue
        print(f"[done] 存在失败或跳过用例；结果：{args.result_out}，报告：{args.junit_out}", file=sys.stderr)
        return 1


def parse_args(argv):
    parser = argparse.ArgumentParser(description="AIFIX AutoTest CI 客户端")
    common = argparse.ArgumentParser(add_help=False)
    common.add_argument("--url", default=os.environ.get("AUTOTEST_URL", ""), help="AutoTest 地址")
    common.add_argument("--token", default=None, help="CI Token（缺省读环境变量 AUTOTEST_TOKEN）")
    sub = parser.add_subparsers(dest="command", required=True)

    p = sub.add_parser("list", parents=[common], help="列出项目 / 测试集")
    p.add_argument("--project", default="", help="按项目名称或 ID 列出测试集")
    p.set_defaults(func=cmd_list)

    p = sub.add_parser("wait-idle", parents=[common], help="等待 AutoTest 队列空闲")
    p.add_argument("--timeout", type=float, default=600)
    p.add_argument("--interval", type=float, default=10)
    p.set_defaults(func=cmd_wait_idle)

    p = sub.add_parser("run", parents=[common], help="提交测试集并等待结果")
    p.add_argument("--project", required=True, help="项目名称或 ID")
    p.add_argument("--suite", required=True, help="测试集名称或 ID")
    p.add_argument("--label", default="", help="批次说明（缺省 BUILD_TAG / build #N / 服务端时间）")
    p.add_argument("--build", default="", help="代码版本（缺省环境变量 GIT_COMMIT）")
    p.add_argument("--poll", type=float, default=15, help="轮询间隔秒数")
    p.add_argument("--timeout", type=float, default=14400, help="等待批次完成的秒数")
    p.add_argument("--retry", type=int, default=0, help="失败自动重试轮数")
    p.add_argument("--wait-idle", type=float, default=0, help="提交前等待平台空闲的秒数")
    p.add_argument("--result-out", default="autotest-result.json")
    p.add_argument("--junit-out", default="autotest-junit.xml")
    p.set_defaults(func=cmd_run)
    return parser.parse_args(argv)


def main(argv=None):
    args = parse_args(argv)
    try:
        return args.func(args)
    except ApiError as exc:
        print(f"[error] {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())

# AIFIX AutoTest · CI 对接方案

> 适用范围：Jenkins / Gogs 触发的自动化回归（多项目）
> 代码位置：AutoTest 仓库目录（本文档位于 `docs/CI对接方案.md`）
> 最近验证：18 个单元测试全部通过（含 4 个 CI 接口测试）
> **示例说明**：文中的 IP、项目名、测试集名、批次号仅用于演示；部署时按实际环境替换。Jenkins/AutoTest/AIFix 不在同一台机器时，不要使用 `127.0.0.1`。

---

## 1. 总体关系

```
开发人员 Push 代码
        │
        ▼
      Gogs ──────▶ Jenkins Pipeline
                       │
                       ├─ ① GET  /api/ci/health            （等待平台队列空闲；确认计算环境可用）
                       ├─ ② 部署目标版本、启动 Server1/Server2（Jenkins 侧完成）
                       ├─ ③ 健康检查 AIFix Server1/Server2
                       ├─ ④ GET  /api/ci/projects          （选择 project_id）
                       ├─ ⑤ GET  /api/ci/projects/{id}/suites （选 suite_id / revision）
                       ├─ ⑥ POST /api/ci/runs               （提交测试批次，得到 batch_id）
                       ├─ ⑦ 轮询 GET /api/ci/runs/{batch_id} 直到 complete=true
                       ├─ ⑧ GET  /api/ci/runs/{batch_id}/result
                       └─ ⑨ GET  /api/ci/runs/{batch_id}/junit  （归档 / 展示报告）
```

- AutoTest **不启动 AIFix 的 Server1/Server2，也不运行 FreeCAD**；它只通过 HTTP 调 AIFix 的既有接口（`/api/upload/workpiece`、`/api/ai/solution/generate`、`/api/task_status`、`/api/task/<id>/assembly/start`、`/api/task/<id>/complete-model`）。
- 一个项目 = 一套 AIFix 部署（Server1 地址）+ 独立用例/测试集/运行记录。AIFix 与 AutoTest 可同机也可跨机，在「项目列表」填 AIFix 的局域网 Server1 地址即可，无需共享目录。

## 2. 核心概念

| 概念 | 说明 |
|---|---|
| 用例 Case | 单个工件 STP + task_input.json 中解析出的选面和工艺输入（带不可变版本 rev） |
| 分类 Category | 按工件类别组织用例；一个用例只属于一个分类（不是测试范围） |
| 测试集 Suite | 项目内可复用的命名用例集合（多对多；同一用例可同时属于「冒烟」「全量回归」）；有 `revision` 乐观锁 |
| 批次 Batch | 一次执行：提交一个测试集 → 新建 batch → 每个用例一条 run；含 label/build |
| 运行 Run | 批次内的单个用例执行，状态：queued / uploading / planning / assembling / checking / completed / failed / timeout / interrupted / cancelled |

- 内置虚拟测试集「全部用例」：`id = 0`，`virtual = true`，`revision = null`，成员始终是项目当前全部用例（动态，无并发保护）。页面测试集列表已不显示该虚拟行；默认 `manual_suite_run=false` 时测试集页不显示手动运行按钮，仅调试模式（`manual_suite_run=true` 或环境变量 `AIFIX_AUTOTEST_MANUAL_SUITE_RUN=1`）显示「手动全量运行（N）」。CI 接口仍支持 `suite_id = 0`，但建议优先使用命名的自定义测试集。
- 默认 `manual_suite_run=false`：网页 `POST /p/<pid>/runs` 的测试集提交与多件批量提交会被拒绝（400：“测试集与批量运行仅由 CI 触发（Gogs→Jenkins）；单件验证请使用快速运行”）；单件快速运行（无 suite、1 个用例）仍允许。设为 true 可恢复调试/预检用的手动运行。
- 批次 label 约定：`<测试集名> · <label 或提交时间>`；CI 提交时 label 可传 `Jenkins #128` 等。
- 提交时固定每个用例的 `rev`；后续用例被编辑不影响已提交批次（历史运行详情使用提交时版本）。

## 3. 鉴权

在 AutoTest 机器上配置 CI Token，二选一（环境变量优先）：

1. `config.json` 增加 `"ci_token": "<随机串>"`（当前已生成一个，见 `config.json`，可自行更换）；
2. 设置环境变量 `AIFIX_AUTOTEST_CI_TOKEN=<随机串>`。

请求统一携带（二选一）：

```
X-CI-Token: <token>
Authorization: Bearer <token>
```

- 仅 `/api/ci/*` 需要该 Token；Web 页面仍用原有的页面 Token（`X-AutoTest` + 同源校验），两者互不影响。
- `config.json` 的 `ci_token` 每次请求读取，修改后无需重启（环境变量修改需重启进程）。
- **不要将本服务映射到公网**；无登录鉴权的 Web 界面仍只在可信内网使用，CI Token 只保护机器接口。
- 未配置 Token 时 `/api/ci/*` 返回 `503 CI_DISABLED`；Token 缺失/错误返回 `401 UNAUTHORIZED`。

响应格式：

```json
成功：{"success": true,  "data": {...}}        HTTP 200 / 202
失败：{"success": false, "error": "错误码", "message": "说明"}   HTTP 4xx/5xx
```

## 4. 接口一览

| 方法 | 路径 | 功能 |
|---|---|---|
| GET | `/api/ci/health` | 测试平台状态 + 队列占用（`idle` 可用于等待） |
| GET | `/api/ci/projects` | 项目列表（含用例数、测试集数） |
| GET | `/api/ci/projects/{id}/suites` | 项目测试集列表（含成员用例与当前版本） |
| POST | `/api/ci/runs` | 提交自动化测试批次 |
| GET | `/api/ci/runs/{batch_id}` | 查询批次进度与汇总 |
| GET | `/api/ci/runs/{batch_id}/result` | 获取批次结果（批次结束后） |
| GET | `/api/ci/runs/{batch_id}/junit` | 下载 JUnit XML 报告（批次结束后） |
| POST | `/api/ci/runs/{batch_id}/retry` | 重新执行批次中的失败用例（新建批次） |

### 4.1 `GET /api/ci/health`

```json
{
  "success": true,
  "data": {
    "service": "AIFIX_AutoTest",
    "status": "ok",
    "time": "2026-12-18T16:00:00+08:00",
    "queue": {"active": 0, "queued": 0, "running": 0},
    "idle": true,
    "projects": 1
  }
}
```

- `queue.active/queued/running` 为 AutoTest 所有项目的串行队列占用（`runner.LIVE` 状态）。
- `idle == true` 表示平台队列为空；Jenkins 可在部署/切版本前轮询等待空闲。
- 说明：`idle` 只反映 **AutoTest 提交的任务**；AIFix Server1 上由其它途径启动的任务不在此统计内，Jenkins 侧如需等待 AIFix 计算环境空闲，应另外确认 Server1 的运行状态。

### 4.2 `GET /api/ci/projects`

```json
{
  "success": true,
  "data": {
    "projects": [
      {"id": 1, "name": "示例项目", "server": "http://192.168.1.20:5000",
       "nx": "http://192.168.1.20:5001", "case_count": 12, "suite_count": 3}
    ],
    "total": 1
  }
}
```

### 4.3 `GET /api/ci/projects/{id}/suites`

```json
{
  "success": true,
  "data": {
    "project": {"id": 1, "name": "示例项目", "server": "http://192.168.1.20:5000"},
    "suites": [
      {"id": 1, "name": "核心回归", "revision": 4, "virtual": false, "case_count": 2,
       "cases": [
         {"id": 3, "name": "M49C97-13613_OP10", "rev": 2, "filename": "M49C97-13613_OP10.stp"}
       ]},
      {"id": 0, "name": "全部用例", "revision": null, "virtual": true, "case_count": 12,
       "cases": []}
    ],
    "total": 2
  }
}
```

- 自定义测试集 `virtual=false`，`revision` 用于乐观并发控制；虚拟「全部用例」`id=0`、`virtual=true`、`revision=null`（页面已不显示该行，仅接口返回；页面改用「全量运行」按钮）。
- 项目不存在返回 `404 PROJECT_NOT_FOUND`。

### 4.4 `POST /api/ci/runs`（提交批次）

请求体：

```json
{
  "project_id": 1,
  "suite_id": 1,
  "suite_revision": 4,
  "label": "Jenkins #128",
  "build": "671403c95"
}
```

| 字段 | 必填 | 说明 |
|---|---|---|
| `project_id` | 是 | 项目 ID（整数） |
| `suite_id` | 是 | 测试集 ID；`0` 表示虚拟「全部用例」 |
| `suite_revision` | 否 | 来自 `GET .../suites` 的 revision；提供时若不一致返回 `409 SUITE_CHANGED`，防止成员被并发修改 |
| `label` | 否 | 批次说明（≤200 字，如 Jenkins 构建号）；缺省用提交时间 |
| `build` | 否 | 代码版本/构建号（≤200 字，如 git commit） |

Response `202`：

```json
{
  "success": true,
  "data": {
    "batch_id": "a1b2c3d4e5",
    "project_id": 1,
    "suite_id": 1,
    "suite_name": "核心回归",
    "suite_revision": 4,
    "label": "核心回归 · Jenkins #128",
    "build": "671403c95",
    "total": 2,
    "runs": [101, 102],
    "created": "2026-12-18T16:00:00+08:00",
    "status": "queued"
  }
}
```

- 平台用测试集当前成员生成 run，并固定每个用例当前 `rev`；写入 `runs.suite / suite_name / suite_revision` 供追溯。
- 运行采用全局单 worker 串行队列；如果队列里有别的任务，本批次会排队（可用 health/批次状态观察）。
- 可能的错误：`400 BAD_REQUEST`（参数类型/label 长度）、`404 PROJECT_NOT_FOUND`、`404 SUITE_NOT_FOUND`、`409 SUITE_CHANGED`、`409 SUITE_EMPTY`、`409 CASE_BUSY`（成员用例已在队列）、`409 CASE_NOT_FOUND`（成员用例已删除）。

### 4.5 `GET /api/ci/runs/{batch_id}`（批次进度）

```json
{
  "success": true,
  "data": {
    "batch_id": "a1b2c3d4e5",
    "project_id": 1,
    "project_name": "示例项目",
    "suite_id": 1,
    "suite_name": "核心回归",
    "suite_revision": 4,
    "label": "核心回归 · Jenkins #128",
    "build": "671403c95",
    "created": "2026-12-18T16:00:00+08:00",
    "status": "running",
    "complete": false,
    "counts": {
      "total": 2, "queued": 0, "uploading": 0, "planning": 1, "assembling": 0,
      "checking": 0, "completed": 1, "failed": 0, "timeout": 0,
      "interrupted": 0, "cancelled": 0
    },
    "summary": {"total": 2, "passed": 1, "failed": 0, "skipped": 0},
    "runs": [
      {"run_id": 101, "case_id": 3, "case_name": "M49C97-13613_OP10", "case_rev": 2,
       "status": "completed", "task_id": "M49C97-13613_OP10_20261218160000",
       "duration_sec": 34.5, "error": null, "verdict": null, "reviewer": null,
       "note": null, "created": "2026-12-18T16:00:00+08:00",
       "finished": "2026-12-18T16:00:34+08:00"},
      {"run_id": 102, "case_id": 4, "case_name": "DM205_OP10", "case_rev": 1,
       "status": "planning", "task_id": "DM205_OP10_20261218160100",
       "duration_sec": 0, "error": null, "verdict": null, "reviewer": null,
       "note": null, "created": "2026-12-18T16:00:00+08:00", "finished": null}
    ]
  }
}
```

**批次状态聚合规则**：

| 条件 | `status` |
|---|---|
| 存在活动运行，且全部为 `queued` | `queued` |
| 存在活动运行（非全部 queued） | `running` |
| 无活动运行，且有 `failed/timeout/interrupted` | `failed` |
| 无活动运行，全部为 `cancelled` | `cancelled` |
| 其余（已结束且无失败） | `completed` |

- `complete` = 无活动运行（`queued/uploading/planning/assembling/checking` 之外）。
- `summary.passed = completed 数`；`summary.failed = failed + timeout + interrupted`；`summary.skipped = cancelled`。
- 已删除的运行记录（`deleted_at` 非空）不计入批次。
- `trigger`：`ci`（CI 接口提交/重试）或 `manual`（页面快速运行/运行测试集/全量运行）；历史数据迁移默认 `manual`。`/runs/{batch}` 与 `/result` 的顶层及每项运行/结果都返回该字段；页面运行记录/批次按此显示「CI」/「手动」并支持按来源筛选。
- 手动运行互斥（本项目范围）：默认 `manual_suite_run=false` 时，网页的测试集/多件批量提交一律被拒绝（见 §2）；单件快速运行在 CI 活动期间也会被拒（400，“CI 测试进行中，手动运行已暂停，请等待 CI 批次结束”），页面相应手动运行按钮同时禁用；CI 批次结束后恢复。CI 接口提交不受手动运行影响（Jenkins 在部署前已通过 `/api/ci/health` 等待 `idle`）。

### 4.6 `GET /api/ci/runs/{batch_id}/result`（结果）

- 批次未结束（`complete=false`）返回 `409 BATCH_RUNNING`。
- 每个 run：`passed = (status == "completed")`；`failed_checks` 列出 `checks.passed=0` 的接口检查（route/http/ms/detail）；`review` 为人工工艺验收信息（不影响 `passed`，由验收人另行判定）。
- 响应结构包含 4.5 的批次元数据 + `counts`/`summary`，并增加：

```json
{
  "results": [
    {"run_id": 101, "case_id": 3, "case_name": "M49C97-13613_OP10", "case_rev": 2,
     "passed": true, "status": "completed", "task_id": "...", "duration_sec": 34.5,
     "error": null,
     "review": {"verdict": null, "reviewer": null, "note": null},
     "failed_checks": []},
    {"run_id": 102, "case_id": 4, "case_name": "DM205_OP10", "case_rev": 1,
     "passed": false, "status": "failed", "task_id": "...", "duration_sec": 12.3,
     "error": "工装为空或不完整",
     "review": {"verdict": null, "reviewer": null, "note": null},
     "failed_checks": [
       {"route": "GET task/<id>/complete-model", "http": 200, "ms": 450,
        "detail": "工装为空或不完整"}
     ]}
  ]
}
```

### 4.7 `GET /api/ci/runs/{batch_id}/junit`（JUnit XML）

- 批次未结束返回 `409 BATCH_RUNNING`；成功返回 `application/xml`，文件名 `junit-<batch_id>.xml`。
- 映射：每个 run 一个 `<testcase>`；`classname` = 项目名；`name` = `<case_name> · V<rev>`；`time` = run 耗时（秒）。
  - `completed` → 通过；
  - `failed / timeout / interrupted` → `<failure message="..." type="...">`；
  - `cancelled` → `<skipped>`。
- `<testsuite name="<测试集名或label>">` 含 `tests/failures/errors/skipped/time/timestamp`；`<properties>` 含 `batch_id/project/suite/suite_revision/build/label`。
- 没有 `<error>`（errors=0）；失败一律用 `<failure>` 表达。

### 4.8 `POST /api/ci/runs/{batch_id}/retry`（重试失败用例）

请求体（可选）：

```json
{"build": "b2"}
```

- 要求该批次已结束；否则 `409 BATCH_RUNNING`。
- 只重试状态为 `failed / timeout / interrupted` 的运行；没有失败项返回 `409 NO_FAILED_RUNS`。
- **沿用原失败运行的用例版本 `rev`**（复现原失败输入），不是取用例最新版；如果要用最新输入，请重新从测试集提交新批次。
- 新建批次：`batch_id` 新生成；label = 原批次 label + ` · 重试`；build 默认沿用原运行（可用请求体覆盖）；项目 Server1 使用当前项目配置。
- 失败用例已删除 → `409 CASE_NOT_FOUND`；该用例正在排队/运行 → `409 CASE_BUSY`；项目已删除 → `409 PROJECT_DELETED`。
- Response `202`：

```json
{
  "success": true,
  "data": {
    "batch_id": "f6e5d4c3b2",
    "project_id": 1, "suite_id": 1, "suite_name": "核心回归",
    "suite_revision": 4, "label": "核心回归 · Jenkins #128 · 重试",
    "build": "b2", "total": 1, "runs": [105],
    "retry_of": "a1b2c3d4e5", "created": "2026-12-18T16:20:00+08:00",
    "status": "queued"
  }
}
```

## 5. Jenkins 接入示例

推荐使用 `ci/aifix_autotest_ci.py`（仅 Python 标准库）封装轮询/重试/JUnit 下载，配合 `ci/Jenkinsfile`；完整配置步骤见 `docs/Jenkins接入指南.md`。

脚本子命令：

```powershell
# 查看项目 / 测试集
python ci/aifix_autotest_ci.py list --url http://<AutoTest主机>:5200 --token "<ci_token>"

# 等待 AutoTest 队列空闲（退出码 3=超时）
python ci/aifix_autotest_ci.py wait-idle --url http://<AutoTest主机>:5200 --token "<ci_token>" --timeout 600

# 提交测试集并等待结果（--retry N 失败自动重试 N 轮；--label/--build 缺省取 BUILD_TAG/GIT_COMMIT）
python ci/aifix_autotest_ci.py run --url http://<AutoTest主机>:5200 --token "<ci_token>" `
  --project "<项目名或ID>" --suite "<测试集名或ID>" --label "Jenkins #128" --build 671403c95 `
  --poll 15 --timeout 14400 --retry 1 --result-out autotest-result.json --junit-out autotest-junit.xml
```

脚本退出码：`0` 全部用例 completed；`1` 有失败或跳过；`2` 参数/接口错误；`3` 等待超时。
成功判定：`summary.failed == 0` **且** `summary.skipped == 0`（即全部 `completed`）；如果允许「跳过」也算通过，可自行调整脚本。

环境变量：`AUTOTEST_URL=http://<AutoTest主机>:5200`，`AUTOTEST_TOKEN=<config.json 中的 ci_token>`。

```bash
# 1) 等待平台队列空闲
until [ "$(curl -s -H "X-CI-Token: $AUTOTEST_TOKEN" "$AUTOTEST_URL/api/ci/health" \
  | python -c 'import json,sys; print(json.load(sys.stdin)["data"]["idle"])')" = "True" ]; do sleep 10; done

# 2) 部署/启动 AIFix Server1/Server2（Jenkins 原有步骤，平台不负责）
# 3) 健康检查 AIFix（Jenkins 调用 Server1 /api/tasks、Server2 /status）

# 4) 选项目 / 测试集
curl -s -H "X-CI-Token: $AUTOTEST_TOKEN" "$AUTOTEST_URL/api/ci/projects"
curl -s -H "X-CI-Token: $AUTOTEST_TOKEN" "$AUTOTEST_URL/api/ci/projects/1/suites"

# 5) 提交批次
BATCH=$(curl -s -X POST -H "X-CI-Token: $AUTOTEST_TOKEN" -H "Content-Type: application/json" \
  -d '{"project_id":1,"suite_id":1,"suite_revision":4,"label":"Jenkins #128","build":"671403c95"}' \
  "$AUTOTEST_URL/api/ci/runs" | python -c 'import json,sys; print(json.load(sys.stdin)["data"]["batch_id"])')

# 6) 轮询到结束
until [ "$(curl -s -H "X-CI-Token: $AUTOTEST_TOKEN" "$AUTOTEST_URL/api/ci/runs/$BATCH" \
  | python -c 'import json,sys; print(json.load(sys.stdin)["data"]["complete"])')" = "True" ]; do sleep 15; done

# 7) 取结果、归档 JUnit
curl -s -H "X-CI-Token: $AUTOTEST_TOKEN" "$AUTOTEST_URL/api/ci/runs/$BATCH/result" -o result.json
curl -s -H "X-CI-Token: $AUTOTEST_TOKEN" "$AUTOTEST_URL/api/ci/runs/$BATCH/junit" -o junit.xml
```

Jenkins 侧判定构建结果：

- 推荐用 CI 客户端脚本的退出码（0=全部 completed；1=有失败/跳过）；等价于 `summary.failed == 0` 且 `summary.skipped == 0`。若只按 `summary.failed == 0` 判定，注意 `cancelled` 的运行会算作 skipped，可自行调整判定口径；
- 失败时可在同一 Jenkins 构建内调用 `/retry` 重试（`--retry 1` 会在脚本中自动重试一轮，新批次，沿用原失败用例版本），仍失败则判红；
- 归档 `autotest-junit.xml` 用 Jenkins `junit` 插件展示；`autotest-result.json` 可作为构建产物归档。

> PowerShell 下可用 `Invoke-RestMethod -Headers @{ "X-CI-Token" = $token }` 访问同一组接口。

## 6. 错误码

| HTTP | error | 场景 |
|---|---|---|
| 401 | `UNAUTHORIZED` | 缺少/错误 CI Token |
| 503 | `CI_DISABLED` | 未配置 `ci_token` |
| 400 | `BAD_REQUEST` | 参数类型错误、label/build 超长、未知批次格式等 |
| 404 | `PROJECT_NOT_FOUND` | 项目不存在或已删除 |
| 404 | `SUITE_NOT_FOUND` | 测试集不存在（不属于项目） |
| 404 | `BATCH_NOT_FOUND` | 批次不存在/已全部删除 |
| 409 | `SUITE_CHANGED` | `suite_revision` 与当前测试集不一致 |
| 409 | `SUITE_EMPTY` | 测试集没有可用用例 |
| 409 | `CASE_BUSY` | 成员/重试用例已在队列中 |
| 409 | `CASE_NOT_FOUND` | 成员用例已删除 |
| 409 | `BATCH_RUNNING` | 批次未结束就取 result/junit/retry |
| 409 | `NO_FAILED_RUNS` | retry 时没有失败用例 |
| 409 | `PROJECT_DELETED` | retry 时项目已删除 |
| 409 | `CONFLICT` | 数据一致性冲突 |

## 7. 数据落库（本次新增）

- `runs` 表新增列：`suite INTEGER`、`suite_name TEXT`、`suite_revision INTEGER`、`trigger TEXT NOT NULL DEFAULT 'manual'`（启动时自动 ALTER，旧库兼容；历史运行迁移为 manual）。
- 网页提交测试集（`suite`）与 CI 提交都会写入这三列；历史手工运行/分类运行保持 NULL。
- 每个 CI 批次均记录 `build`（代码版本可选，由调用方传）。
- 所有 CI 批次与人工运行共用 `runs/events/checks/audit`，页面上可直接查看运行记录、测试批次、接口检查和队列。

## 8. 已验证

在平台目录执行 `python -B -m unittest test_platform -v`：18 个测试通过，其中：
- `test_ci_auth_and_catalog`：Token 鉴权、未配置 503、health 空闲、projects/suites 查询；
- `test_ci_run_lifecycle`：提交批次、批次进度聚合、result/junit 需批次结束、JUnit 内容、revision 校验、虚拟「全部用例」、无失败项时 retry 返回 409；
- `test_ci_failed_retry_and_junit`：失败批次、result `failed_checks`、JUnit `<failure>`、retry 新批次（沿用原 rev）、重试批次进行中再次 retry 返回 409；
- `test_ci_source_and_manual_lock`：CI 批次 `trigger=ci`、CI 活动期间手动提交被拒、CI 结束后手动提交成功且 `trigger=manual`；
- `test_manual_suite_disabled`：`manual_suite_run=false` 时 `/init` 返回 false、测试集与多件批量提交被拒、单件快速运行仍允许。

## 9. 边界与后续

- 平台无登录鉴权、无 HTTPS；仅在可信局域网使用，不要把 5200 暴露公网。
- 平台本身不部署 AIFix、不切换 AIFix 版本；这些由 Jenkins 完成。
- 当前不做：账号/角色、按用户审计、批次取消（仅支持取消 queued 的单个 run）、测试集版本锁定（测试集运行时取用例最新版）、`/api/ci` 速率限制、测试用例参数化。
- 若后续需要测试集锁定版本、批量 retry 指定用例、或 Jenkins 插件，可在现有结构上扩展。

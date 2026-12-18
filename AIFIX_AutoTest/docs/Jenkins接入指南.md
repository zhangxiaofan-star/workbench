# AIFIX AutoTest · Jenkins 接入指南

> 配合 `docs/CI对接方案.md` 使用。目标：Gogs Push → Jenkins →（部署/启动 AIFix）→ 等 AutoTest 空闲 → 调用 AutoTest CI 接口跑测试集 → 归档 JUnit/结果 → 构建成功/失败。
> 本指南的 Jenkinsfile 示例面向 **Windows 代理**（AIFix Server 运行在 Windows/FreeCAD 环境）。Linux 代理只需把 `powershell`→`sh`、`bat`→`sh`、`PYTHON_EXE`→`python3`。
> **占位符说明**：文中 `<AutoTest主机>`、`<AIFix主机>`、`<项目名或ID>`、`<测试集名或ID>`、`<Python解释器>` 等都要按实际部署环境替换。Jenkins/AutoTest/AIFix 不在同一台机器时，不能使用 `127.0.0.1`。示例 IP、项目名、路径仅用于说明。

---

## 1. 交付文件（在 `AIFIX_AutoTest` 仓库）

| 文件 | 用途 |
|---|---|
| `ci/aifix_autotest_ci.py` | 仅用 Python 标准库的 CI 客户端：`list` / `wait-idle` / `run` |
| `ci/test_ci_client.py` | CI 客户端单元测试（5 个用例，模拟 CI 服务） |
| `ci/Jenkinsfile` | 示例 Declarative Pipeline |
| `config.example.json` | `config.json` 模板（`ci_token` 留空，部署方自行填写） |
| `docs/CI对接方案.md` | CI 接口契约与说明 |

> Jenkinsfile 中凭据 ID 固定为 `aifix-autotest-ci-token`（两处 `withCredentials`），如需改名请改这两处。
> Jenkinsfile 与 `ci/aifix_autotest_ci.py` 必须在 Jenkins 工作区中（最常见做法：把 `ci/` 下的 `Jenkinsfile` 与 `aifix_autotest_ci.py` 复制进 **AIFix 仓库** 的 `ci/` 目录，让 `checkout scm` 后有它们）。

---

## 2. 前置条件

1. AutoTest 服务已启动且可从 Jenkins 代理访问（如 `http://<AutoTest主机>:5200`）。
2. AutoTest 部署方已复制 `config.example.json` 为 `config.json`，并配置了自己的 `ci_token`（随机字符串；留空时 `/api/ci/*` 返回 503）。在 AutoTest 目录查看：
   ```powershell
   (Get-Content .\config.json | ConvertFrom-Json).ci_token
   ```
3. AutoTest 中已建好：项目（Server1 地址填实际的 AIFix 地址）、用例（导入 STP + task_input.json）、测试集（名称或 ID 均可）。
4. Jenkins 代理可运行 Python：`PYTHON_EXE` 参数默认 `python`，可改成该代理上的 Python 绝对路径（在 AIFix 机器上通常是 FreeCAD 1.0 的 Python）。
5. Jenkins 代理能访问 AIFix 的 Server1（`/api/tasks`）与 Server2（`/status`），用于健康检查。
6. Gogs 仓库已能触发 Jenkins（Gogs Webhook + Jenkins 的 Gogs 插件，或 Generic Webhook Trigger）。

> **部署前必改清单**（AutoTest 仓库里不含本机项目数据）：
> - `config.json`：从 `config.example.json` 复制后填写自己的 `ci_token`、按需改 `host`/`port`/`trusted_hosts`/`manual_suite_run`；
> - `data/` 与 `config.json` 已被 `.gitignore` 忽略，不要提交本机数据库和密钥；
> - AutoTest 的项目（AIFix Server1 地址）是在 **AutoTest 页面**添加的运行数据，不在源码里；
> - Jenkins 参数 `AUTOTEST_URL`、`AUTOTEST_PROJECT`、`AUTOTEST_SUITE`、`AIFIX_SERVER1_URL` 必须按实际环境填写。

---

## 3. Jenkins 配置步骤

### 3.1 添加凭据

Jenkins → Manage Jenkins → Credentials → Add Credentials：

- Kind：**Secret text**
- ID：`aifix-autotest-ci-token`
- Secret：AutoTest `config.json` 中的 `ci_token`
- Description：`AIFIX AutoTest CI Token`

流水线通过 `withCredentials([string(credentialsId: 'aifix-autotest-ci-token', variable: 'AUTOTEST_TOKEN')])` 注入环境变量；脚本只读环境变量，不打印 Token。

### 3.2 两种接入方式

**方式 A（推荐）：在现有 AIFix 构建/部署流水线末尾追加测试阶段**

如果你们已有 AIFix 的 Jenkins 任务（负责构建、部署、启动 Server1/2、健康检查），只需在健康检查之后追加：

```groovy
stage('Wait AutoTest idle') {
    steps {
        withCredentials([string(credentialsId: 'aifix-autotest-ci-token', variable: 'AUTOTEST_TOKEN')]) {
            powershell '''
                & "<Python解释器>" "ci\aifix_autotest_ci.py" wait-idle --url "http://<AutoTest主机>:5200" --timeout 600
                exit $LASTEXITCODE
            '''
        }
    }
}

stage('Run AutoTest suite') {
    steps {
        withCredentials([string(credentialsId: 'aifix-autotest-ci-token', variable: 'AUTOTEST_TOKEN')]) {
            powershell '''
                & "<Python解释器>" "ci\aifix_autotest_ci.py" run `
                    --url "http://<AutoTest主机>:5200" `
                    --project "<项目名或ID>" --suite "<测试集名或ID>" `
                    --label "Jenkins #$env:BUILD_NUMBER" --build "$env:GIT_COMMIT" `
                    --poll 15 --timeout 14400 --retry 1 `
                    --result-out autotest-result.json --junit-out autotest-junit.xml
                exit $LASTEXITCODE
            '''
        }
    }
}
```

并在 `post { always { ... } }` 里：

```groovy
archiveArtifacts artifacts: 'autotest-result.json,autotest-junit.xml', allowEmptyArchive: true
junit testResults: 'autotest-junit.xml', allowEmptyResults: true, skipPublishingChecks: true
```

**方式 B：使用 `ci/Jenkinsfile` 完整示例**

1. 把 `ci/Jenkinsfile` 放入 Jenkins 任务（`Pipeline script from SCM` 指向含此文件的仓库，并把 Script Path 设为 `ci/Jenkinsfile`；或直接粘贴到 `Pipeline script`）。
2. 把 `ci/aifix_autotest_ci.py` 放到该流水线工作区的 `ci/` 目录（若 `Pipeline script from SCM` 的仓库就是 AutoTest 仓库，需另行检出 AIFix 仓库并调整 `checkout scm` / `AUTOTEST_SCRIPT` 参数路径；推荐把两个文件放进 AIFix 仓库的 `ci/`）。
3. 首次运行可把参数 `DEPLOY_AIFIX=false`（假设 AIFix 已由别的流程启动），或者填写 `stage('Deploy AIFix')` 的实际部署命令。
4. 按部署环境填写参数：`AUTOTEST_URL`、`AUTOTEST_PROJECT`、`AUTOTEST_SUITE`、`AIFIX_SERVER1_URL` **为必填**（默认空值会在 Resolve metadata 阶段报错）；`AIFIX_SERVER2_URL` 可选（留空跳过检查）；`PYTHON_EXE` 默认 `python`，可改绝对路径；`AUTOTEST_SCRIPT` 默认 `ci/aifix_autotest_ci.py`。跨机时不要填 `127.0.0.1`。**如果由 Gogs 自动触发构建**，请把这些实际值写入 Jenkinsfile 的参数默认值（或任务参数配置），否则自动构建使用空默认值会直接报错。

### 3.3 Gogs Webhook → Jenkins

1. Jenkins 安装 **Gogs Plugin**（或使用 Generic Webhook Trigger）。
2. 新建/编辑 AIFix 的 Pipeline 任务：
   - SCM：AIFix 仓库（或包含 Jenkinsfile 的仓库）；
   - Build Triggers：勾选 **Build when a change is pushed to Gogs**（Gogs Plugin）；
   - 记录任务 URL 中的触发地址（Gogs Plugin 通常为 `http://<jenkins>/gogs-webhook/?job=<jobName>`，以插件实际提示为准）。
3. Gogs 仓库 → Settings → Webhooks → Add Webhook → Gogs：
   - Payload URL：上一步的触发地址；
   - Content Type：`application/json`；
   - Secret：可选（建议设置，Jenkins 侧同步配置）；
   - Trigger：Push（按需勾选分支）。
4. Push 一次测试提交，确认 Jenkins 自动开始构建。

> 如果不用 Gogs 插件：使用 Generic Webhook Trigger，配置 Token（`token` 参数）并在 Gogs Webhook URL 上加 `?token=...`；在 Pipeline 中按 `cause` / 参数取提交信息。

### 3.4 分支/提交信息

`ci/Jenkinsfile` 的 `Resolve metadata` 阶段通过 `git rev-parse --short HEAD` 取当前提交并存到 `BUILD_COMMIT`，作为 `--build` 传给 AutoTest（记录在批次/运行里）；`BUILD_LABEL = "Jenkins #<BUILD_NUMBER>"` 作为 `--label`。如果 SCM 不是 AIFix 仓库，请把这两行改为你们实际的提交/构建信息来源。

---

## 4. 执行流程（对应 CI 方案 §5）

```
Gogs Push
  └─ Jenkins
       ├─ Checkout（AIFix 仓库 / 含 Jenkinsfile 的仓库）
       ├─ Resolve metadata（BUILD_LABEL / BUILD_COMMIT）
       ├─ Wait AutoTest idle          ← CI 客户端 wait-idle（/api/ci/health）
       ├─ Deploy AIFix（可选）        ← 现有部署/启动 Server1、Server2 的步骤（DEPLOY_AIFIX=true 时）
       ├─ Wait AIFix healthy          ← Server1 GET /api/tasks + Server2 GET /status
       ├─ Run AutoTest suite          ← CI 客户端 run（/projects → /suites → /runs → 轮询 → /result → /junit）
       └─ post：归档 autotest-result.json / autotest-junit.xml，发布 JUnit
```

### CI 客户端脚本用法

```powershell
# 查看项目 / 测试集（首次配置时用；项目/测试集可用名称或 ID）
python ci/aifix_autotest_ci.py list --url http://<AutoTest主机>:5200
python ci/aifix_autotest_ci.py list --url http://<AutoTest主机>:5200 --project "<项目名或ID>"

# 等待平台队列空闲（超时退出码 3）
python ci/aifix_autotest_ci.py wait-idle --url http://<AutoTest主机>:5200 --timeout 600

# 运行测试集
$env:AUTOTEST_TOKEN = "<config.json 中的 ci_token>"
python ci/aifix_autotest_ci.py run --url http://<AutoTest主机>:5200 `
  --project "<项目名或ID>" --suite "<测试集名或ID>" `
  --label "Jenkins #128" --build "671403c95" `
  --poll 15 --timeout 14400 --retry 1 `
  --result-out autotest-result.json --junit-out autotest-junit.xml
```

`run` 的退出码：

| 退出码 | 含义 | Jenkins 处理 |
|---|---|---|
| 0 | 全部用例 `completed`（`summary.failed == 0` 且 `summary.skipped == 0`） | 构建成功 |
| 1 | 存在失败/超时/中断/跳过用例（重试用尽后） | 构建失败（仍归档 result/junit） |
| 2 | 参数/接口错误（如 Token 错误、项目或测试集不存在、网络失败） | 构建失败 |
| 3 | 等待平台空闲或等待批次结束超时 | 构建失败（检查 AutoTest/AIFix 服务与队列） |

> 说明：`summary.failed = failed + timeout + interrupted`；`summary.skipped = cancelled`。CI 客户端按「失败=0 且跳过=0」判成功（取消的用例不算通过）；如果你们希望「跳过也可接受」，可修改 `ci/aifix_autotest_ci.py` 中 `cmd_run` 的成功判断，或只用 JUnit 的 `failures==0`。

### 自动重试

`--retry 1`：失败时调用 `POST /api/ci/runs/{batch}/retry`，生成**新批次**（沿用原失败运行的用例版本，不会取用例最新版），轮询新批次；`--retry 0` 不重试。重试用尽仍有失败 → 退出码 1。

### 输出文件

- `autotest-result.json`：最终批次 `/result` 的 `data`（含 `summary/results/failed_checks`）；重试时是**最后一轮**批次的结果（前几轮只在 Jenkins 控制台日志里）。
- `autotest-junit.xml`：最终批次 JUnit 报告；Jenkins `junit` 插件按 `failures/skipped` 展示。

---

## 5. 部署/启动 AIFix 阶段

示例 Jenkinsfile 中 `stage('Deploy AIFix')` 是**占位符**（默认 `DEPLOY_AIFIX=false` 会跳过）。原因：部署方式因环境而异，平台不知道你们实际怎么构建/发布 Server1/Server2。

按实际环境填写，例如（仅示意，替换为真实命令）：

```powershell
# 1) 确认 AutoTest 队列空闲（前面 Wait AutoTest idle 已做）
# 2) 停止旧的 AIFix 进程（由你们的启动器/服务管理完成）
# 3) 部署目标版本（git checkout / 复制 dist\Server1、Server2 / 安装包）
# 4) 启动 Server1、Server2（例如你们的 Server1.exe / Server2.exe 或启动器）
```

健康检查（Jenkinsfile 已内置）：

```powershell
Invoke-RestMethod "http://<AIFix主机>:5000/api/tasks"   # success=true 且 data.tasks 为数组
Invoke-RestMethod "http://<AIFix主机>:5001/status"      # status=healthy
```

- 如果 Server1 在另一台机器，改 `AIFIX_SERVER1_URL` 参数；不需要检查 Server2 时把 `AIFIX_SERVER2_URL` 置空（示例 Jenkinsfile 会跳过 Server2 检查）。
- 如果当前环境不允许 Jenkins 停/启 AIFix 服务，请把该阶段留空（或删除），由另外的运维步骤完成，然后只保留 AutoTest 阶段。

---

## 6. 常见问题排查

| 现象 | 原因/处理 |
|---|---|
| `HTTP 401: UNAUTHORIZED: CI Token 无效` | Jenkins 凭据值不是 AutoTest 当前 `ci_token`；或 `withCredentials` 没生效。核对 config.json 与 Jenkins 凭据。 |
| `HTTP 503: CI_DISABLED` | AutoTest `config.json` 未配置 `ci_token`（或环境变量为空）。设置后无需重启（每次请求读取）。 |
| `HTTP 404: PROJECT_NOT_FOUND` / `SUITE_NOT_FOUND` | 项目/测试集名称或 ID 不对；先用 `list` 子命令确认存在。名称有中文请确认 Jenkins 编码为 UTF-8。 |
| `HTTP 409: SUITE_CHANGED` | 取得测试集到提交之间测试集被修改；重跑即可（脚本取当前 revision 提交）。 |
| `HTTP 409: BATCH_RUNNING` | 批次未结束就取 result/junit/retry：正常轮询脚本会等到结束；手工验证时注意。 |
| `HTTP 409: CASE_BUSY` | 成员用例已在 AutoTest 队列中（别的批次/人工运行）；等队列结束或换测试集。 |
| `Wait AutoTest idle` 超时（退出码 3） | 队列中有排队/运行任务；到 AutoTest 页面看队列，或稍后重跑。 |
| 连接失败 | Jenkins 代理访问不到 AutoTest（防火墙/地址/端口）；用 `Invoke-RestMethod http://<autotest>/api/ci/health` 手工验证。 |
| 找不到 `ci/aifix_autotest_ci.py` | 检查 Jenkins 工作区是否包含该文件（见 §1 文件放置说明）。 |
| 构建成功但没看到 JUnit 报告 | `post` 里 `junit` 步骤是否执行；JUnit XML 可能为空（批次在提交/审批阶段就失败）→ `allowEmptyResults: true`。 |

---

## 7. 并发与安全建议

- 示例 Jenkinsfile 已启用 `disableConcurrentBuilds()`：同一任务不并发，避免一个构建在部署 AIFix 时另一个构建还在跑测试。
- AutoTest 使用**全局单 worker 串行队列**；即使有多个项目/测试集同时提交，也会依次执行。`/api/ci/health` 的 `idle` 反映 AutoTest 队列；如果 AIFix Server1 上还有非 AutoTest 启动的任务，Jenkins 部署前应另行确认。
- CI Token 只保护 `/api/ci/*`，Web 界面仍无登录鉴权；整个服务仅部署在可信内网、不要开放公网。建议 Jenkins 凭据仅对相关任务可见，并在 `post`/日志中避免打印 Token（脚本不会打印）。
- Jenkins 权限：能运行本任务的用户才能触发部署/测试；建议限制 Job 权限。

---

## 8. 验证记录

本地验证（Python 3；CI 客户端仅使用标准库）：

```
python -m unittest test_platform -v          # 18 个（含 4 个 CI 接口测试）
python -m unittest discover -s ci -p "test_*.py" -v   # 5 个（CI 客户端脚本）
```

Jenkins 侧联调清单：

1. 手工执行 `list` 能看到项目与测试集；
2. `wait-idle` 返回 0；
3. `run` 能提交批次并输出 result/junit；
4. Jenkins 构建页出现批次日志、JUnit 报告、归档文件；
5. 人为让一个用例失败（或停掉 AIFix 某个依赖）时构建失败并保留 `autotest-result.json` 供排查。

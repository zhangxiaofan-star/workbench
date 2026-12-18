# AIFIX AutoTest

面向可信局域网的 Flask + Waitress 服务。多人共享项目、用例和串行运行队列。平台不启动 Server1 或 Server2。原项目及旧平台无需修改。

## 部署与启动

首次部署（Git 检出后）按以下步骤：

1. 复制配置模板并填写本机配置：`Copy-Item config.example.json config.json`。`ci_token` 填写部署方自己生成的随机字符串（未配置时 `/api/ci/*` 返回 503）；`host`/`port`/`trusted_hosts` 按环境修改；`manual_suite_run` 默认 `false`（测试集只能由 CI 触发）。`config.json`、`data/`、`.vendor/` 已被 `.gitignore` 忽略，**不要提交到 Git**；`data/platform.db` 里保存的是本机的项目地址、用例和运行记录。
2. 安装依赖：平台只需 Python 3 与 `requirements.txt` 中的依赖（Flask/requests/waitress），不依赖 FreeCAD。可使用本机任意 Python 3（AIFix 机器上若没有单独 Python，可使用 FreeCAD 1.0 的 Python；其他环境换成本机解释器）。**安装依赖与启动服务请使用同一个 Python 解释器**（例如都使用 `AIFIX_PYTHON` 指向的解释器，或都使用 PATH 中的 `python`）：

   ```powershell
   & "<Python解释器>" -m pip install --target .vendor -r requirements.txt
   ```

3. 启动：在本目录运行 `.\start.cmd`。脚本优先使用环境变量 `AIFIX_PYTHON`，否则使用 PATH 中的 `python`，再否则尝试 `py -3`；在 AIFix 机器上如果使用 FreeCAD Python，请把 `AIFIX_PYTHON` 设置为它的完整路径（例如 PowerShell：`$env:AIFIX_PYTHON = "<FreeCAD Python>"; .\start.cmd`）。Linux 等环境可直接执行 `<Python解释器> -B server.py`。打开 `http://127.0.0.1:5200/`。请勿同时启动两个实例共用同一个 `data` 目录。

配置说明：`config.json` 默认监听所有 IPv4 接口，`port` 默认 5200，命令行 `--port` 优先。启动时自动信任 localhost、回环和本机检测到的私网 IPv4。多网卡时对照 ipconfig 选择与客户端同网段的地址，换网或 DHCP 换地址后重启。自定义域名可加入 `trusted_hosts`（额外的服务主机名，不限制客户端）。仅本机使用时把 `host` 改为 `127.0.0.1`。`ci_token` 也可用环境变量 `AIFIX_AUTOTEST_CI_TOKEN` 覆盖（环境变量优先）。`manual_suite_run=false` 时页面不显示测试集手动运行按钮，服务端也拒绝网页的测试集/多件批量提交（单件「快速运行」仍可用）；本地调试时设为 `true` 或设环境变量 `AIFIX_AUTOTEST_MANUAL_SUITE_RUN=1` 可恢复手动运行。

平台没有登录鉴权，能访问的人员均可修改数据及服务配置。请仅在可信内网使用，不要映射公网。若 Windows 防火墙阻止访问，在部署机管理员 PowerShell 执行以下命令，端口按配置调整。

```powershell
New-NetFirewallRule -DisplayName "AIFIX AutoTest 5200" -Direction Inbound -Protocol TCP -LocalPort 5200 -Action Allow -RemoteAddress LocalSubnet -Profile Private,Domain
```


如果服务已在运行，直接打开网址即可。更换端口可运行 `.\start.cmd --port 5201`。部署到其他机器前，请确认 `config.json`、`data/`、`.vendor/` 没有被纳入 Git；新环境由部署方复制 `config.example.json` 生成自己的 `config.json`，再在页面重新添加项目和 AIFix 地址。Jenkins 侧参数见 `docs/Jenkins接入指南.md`（`AUTOTEST_URL`、`AUTOTEST_PROJECT`、`AUTOTEST_SUITE`、`AIFIX_SERVER1_URL` 默认均为空，必须按实际环境填写，跨机时不要用 `127.0.0.1`）。

## 首次操作

1. 在项目列表添加项目。主服务填写该部署环境可访问的 Server1 根地址，如 `http://<AIFix主机>:5000`（同机可用 `http://127.0.0.1:5000`）。可选 NX 地址仅作健康检查。跨机器运行时填写目标服务的局域网地址，无需共享目录。项目地址保存在本机 `data/platform.db`，不会随源码上传。
2. 在测试用例左侧新建或选择分类，点击右上角「导入工件」，上传原始 STP 或 STEP 和 UTF-8 编码的 task_input.json。导入时自动从 JSON 读取选面/选点、驱动方式（clamping_fixture_type 或 drive_mode）、夹具方案（plan_code 或 fixture_plan）、加工设备（machining_mode）、工件材料（material 或 workpiece_material，若提供），以及 z_min_clamp_face、ai_generate_support、workpiece_tilted、need_vacuum、input_vacuum、enable_bottom_up_machining、clamp_type、workpiece_top_z 等输入；界面只显示识别结果，不再提供驱动/材料/方案/设备下拉框。新建用例的 task_input.json 必须包含驱动方式、夹具方案、加工设备三项（材料可缺省）。工件材料供测试记录及工艺验收使用，当前 AIFix 方案接口未接收材料字段。
3. JSON 会忽略历史任务 ID、workpiece_step、interaction_overrides 等会话状态，平台每次运行都会新建任务并重写 task_id/workpiece_step。兼容字段别名 candidate_contact_faces→ui_candidate_faces。example_faces.json 仅演示选面字段格式，只含选面的对象只能用于编辑已有用例（沿用原工艺参数），不能作为新建用例的输入。示例 ID 请勿套用到其他工件，几何匹配由用例维护者负责。
4. 点击“编辑”只更新 task_input.json：弹窗显示当前 STP 文件名（只读，不可更改）和当前 JSON 文件名，点 JSON 的「更新」选择新 JSON 后保存校验并生成新版本；STP、用例名称和分类不受影响。未提供的面列表重置为空；其余输入字段按新 JSON 覆盖，未出现时保留旧值。格式错误保留旧版本。点击“详情”可查看选面编号、点信息和其余 task_input 输入。历史运行详情使用提交时版本，并按提交时的输入重放。
5. 用例页操作列的「快速运行」可临时运行单个用例（批次 label 记为“临时运行”，不入测试集）；测试集批量运行默认由 CI 触发（config.json 的 manual_suite_run=false，测试集管理不显示手动运行按钮；调试时设为 true 或设环境变量 AIFIX_AUTOTEST_MANUAL_SUITE_RUN=1 可恢复手动运行）。每件通过 Server1 新建任务，自动接受可装配的规划，装配结束后流式读取 complete-model 校验 STEP 首尾标记。系统不主动保存输出模型副本。原项目目录为 AI_Result/<新任务ID>/complete/complete.stp。在运行记录中点击「下载工装」，浏览器按原工件名_运行提交日期_时间_complete.stp 保存文件，例如 ACC00215_OP10_20261218_103000_complete.stp。需要原服务在线且产物仍存在。
6. 在「运行记录」按全部、待验收、通过、不通过、无需验收筛选。仅导出成功的任务可进行工艺验收。点击「详情与验收」下载工装，核对装配、打孔及定位后填写验收人和结论。不通过时必填问题描述。筛选依据为最新结论，详情保留历次验收。点击运行详情中的「接口检查」查看请求状态、耗时和错误信息。

## 工件分类

- 分类按项目独立维护。点「全部工件」左侧箭头收起或展开分类。分类内导入自动继承当前分类，在全部工件中导入可自行选择，默认未分类。
- 删除分类将其中用例移至未分类。勾选后可移动分类或批量删除，单条可在操作列直接删除（点删除后需确认）。删除用例保留历史版本、运行及验收，允许同名重新导入。排队和运行中禁止删除。
- 导入时自动去除 .stp 或 .step 扩展名，保留文件名中的工序和其他文字。更换模型时按新文件名更新用例名称。项目内重名不会覆盖已有用例。
- 用例页勾选用于移动分类、批量删除或「保存为测试集」（名称必填，保存后跳到测试集管理）；单个用例在操作列「快速运行」（仅非排队/运行中的用例）用于临时验证；批量/回归运行由测试集 + CI 触发（调试模式下可在测试集管理手动运行）。队列按列表顺序串行执行，运行记录展示已结束任务，测试批次可查看该批次全部任务。

## 测试集管理

- 测试集是项目内可复用的命名用例集合（多对多，同一用例可属于多个测试集）。页面「测试集管理」只列出自定义测试集，可新建、编辑、删除；默认不显示手动运行按钮，测试集仅供 CI 触发（Gogs→Jenkins 调用 /api/ci/runs）。如把 config.json 的 manual_suite_run 设为 true（或环境变量 AIFIX_AUTOTEST_MANUAL_SUITE_RUN=1），页面才显示「手动运行 / 手动全量运行」用于本地调试/预检。后端仍保留 suite_id=0 的虚拟「全部用例」供 CI/脚本使用，但不在测试集列表中显示。
- 开启手动运行时，测试集运行前会检查成员是否正在排队/运行（只有排队或运行中的成员会暂时阻止运行，已完成、失败、取消的运行不阻塞）；被阻塞时列表会显示具体成员及状态。
- 运行使用用例最新版本，提交时固定各用例版本（runs.rev）；测试集改名、改成员或成员用例被删除时递增 revision，运行/提交时校验 revision 与成员集合，避免并发变更。
- 每次运行记录带来源（runs.trigger）：页面上的快速运行 / 手动运行 / 手动全量运行为「手动」，`/api/ci/runs` 与 CI 重试提交为「CI」；运行记录可按来源筛选（全部来源 / CI / 手动）。
- 同一项目有 CI 批次排队或运行时，页面上的手动运行（快速运行 / 手动运行 / 手动全量运行）自动暂停，`POST /p/<pid>/runs` 也会拒绝（提示“CI 测试进行中，手动运行已暂停”）；CI 批次结束后恢复。跨项目互不影响。
- 批次（Batch）是一次执行：提交测试集会新建 batch，label 形如「测试集名 · 批次名」；删除测试集不影响已有运行和验收。
- CI 提交的批次同样出现在页面的运行记录、测试批次和队列中，与人工提交共用串行队列。

## CI 机器接口

供 Jenkins/Gogs 流水线调用，与 Web 页面共用同一份数据与串行队列。需要在 config.json 配置 ci_token（也可用环境变量 AIFIX_AUTOTEST_CI_TOKEN 覆盖，环境变量优先）。请求携带 `X-CI-Token: <token>` 或 `Authorization: Bearer <token>`；成功响应为 `{"success": true, "data": {...}}`，失败为 `{"success": false, "error": "...", "message": "..."}`。

- GET  /api/ci/health
- GET  /api/ci/projects
- GET  /api/ci/projects/<id>/suites
- POST /api/ci/runs                 提交自动化测试批次（suite_id + 可选 suite_revision/label/build）
- GET  /api/ci/runs/<batch_id>      查询批次进度与汇总
- GET  /api/ci/runs/<batch_id>/result  获取批次结果（需批次结束）
- GET  /api/ci/runs/<batch_id>/junit   JUnit XML 报告（需批次结束）
- POST /api/ci/runs/<batch_id>/retry   重试批次中的失败用例（新建批次，沿用原用例版本）

详细请求/响应、状态汇总、JUnit 映射、Jenkins 调用流程见 `docs/CI对接方案.md`；Jenkins 流水线与客户端脚本见 `ci/Jenkinsfile`、`ci/aifix_autotest_ci.py`，配置步骤见 `docs/Jenkins接入指南.md`。

## 运维与范围

- data/platform.db 保存用例各版选面、参数、批次、状态、接口检查及验收记录，data/models 保存按 SHA256 去重的原始工件。备份时停服务后整体备份 data。项目采用逻辑删除。
- 串行队列，支持取消未执行项。规划等待上限 120 分钟，装配 60 分钟。服务中断后标记为跟踪中断，远端任务可能仍在运行，请先查任务 ID。重启不会自动重复提交。
- 局域网版，无账号权限和外网部署配置。工艺验收由使用此平台的人员填写。非自动几何验收。接口检查跟随业务调用执行；未包括独立异常接口库、基准差异分析、UI 自动化，Jenkins/Gogs 流水线配置需在对应系统完成（CI 接口已提供）。
- 在本目录执行 `<Python解释器>` -B -m unittest test_platform -v（使用临时数据库及模拟 HTTP 服务验证，不提交真实工件）；CI 客户端测试：`<Python解释器>` -B -m unittest discover -s ci -p "test_*.py" -v。

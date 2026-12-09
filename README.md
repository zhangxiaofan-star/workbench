# 研发工作台 R&D Workbench

一个面向内网研发团队的轻量工作台：Gogs 账号登录、项目工单、项目日程、模板字段、多人指派、验收流程、图片与说明、共享文件柜、审计日志、Excel 全量导出和全系统自动备份。

## 界面效果

> 以下截图使用虚构的项目、人员、工单和文件数据，仅用于展示界面；不包含任何真实公司信息。

### 液态玻璃界面 · 双主题

![工单列表 · 暗色液态玻璃](docs/screenshots/tickets-dark.png)

![工单列表 · 浅色 iOS 风](docs/screenshots/tickets-light.png)

### 工单详情 · 三栏工序流（流程步骤轨 / 快速操作 / 评论与流程记录侧栏）

![工单详情](docs/screenshots/ticket-detail-three-column.png)

### 文件柜与文件夹上传进度

![文件柜](docs/screenshots/files.png)

## 一体化安装包

GitHub Releases 提供 Linux x86_64 一体化安装包，内含工作台、Node.js 运行时和 Gogs 0.14.4：

```bash
tar -xzf workbench-suite-*-linux-amd64.tar.gz
cd workbench-suite-*-linux-amd64
sudo ./install.sh
```

安装脚本会自动初始化 Gogs 管理员、生成 HTTPS 证书并注册 `workbench` / `gogs` 两个 systemd 服务。详细参数见 [release/README.md](release/README.md)。

## 技术栈

- Node.js 24+（开发环境 Node 26）、Express
- Node 内置 `node:sqlite`（`DatabaseSync`）
- Vue 3 全局构建，无前端构建步骤
- ExcelJS 生成 `.xlsx`
- LibreOffice Headless（可选，文件柜 Office 文档预览）
- Gogs 作为唯一的账号来源，工作台不保存密码
- 全系统备份使用系统 `rsync` 做硬链接增量快照

## 快速开始

```bash
npm install
export GOGS_URL=http://localhost:3000
export ADMIN_USER=admin
export DATA_DIR=./data
export PORT=8090
npm start
```

文件柜预览 Word / Excel / PPT / ODF / RTF / CSV 等格式需要服务器安装 LibreOffice Headless（Ubuntu 示例）：

```bash
sudo apt install -y --no-install-recommends libreoffice-writer libreoffice-calc libreoffice-impress libreoffice-draw
```

Office 文件首次预览时会转换为 PDF 并缓存到 `DATA_DIR/tmp/office-preview-cache/`，之后打开会更快；图片、视频、音频和 PDF 不依赖 LibreOffice。Excel 会按工作表单页导出，避免宽表被横向分页截断。

打开 `http://localhost:8090`，使用 Gogs 账号登录。`ADMIN_USER` 对应的 Gogs 用户会获得工作台管理员身份。

首次启动且数据库为空时，会生成一组演示项目、工单和示例文件，便于直接查看界面。生产使用前可以删除 `DATA_DIR` 后重新初始化，或按需清理演示数据。

## 环境变量

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `PORT` | `8090` | HTTP 端口 |
| `HTTPS_PORT` | `8443` | HTTPS 端口，证书存在时启用 |
| `GOGS_URL` | `http://localhost:3000` | Gogs 地址 |
| `ADMIN_USER` | `admin` | 工作台初始管理员（Gogs 用户名） |
| `DATA_DIR` | `./data` | SQLite、工单文件、文件柜、数据库备份根目录 |
| `CERT_DIR` | `./certs` | 可选 HTTPS 证书目录 |
| `SYSTEM_BACKUP_DIR` | `DATA_DIR` 的同级目录 `system-backups` | 全系统快照目录 |
| `UPLOAD_REQUEST_TIMEOUT_MS` | `0` | 上传请求超时毫秒数；`0` 表示不限制，适合超大文件 |
| `SOFFICE_BIN` | `soffice` | LibreOffice 可执行文件路径 |

HTTPS 证书文件名为 `server.key` 和 `server.crt`。也支持通过 `/workbench-ca.crt` 提供内网根证书下载，具体按部署环境配置。

## 数据与备份

- `data/workbench.sqlite`：主数据库
- `data/tickets/`：工单测试资料包文件
- `data/cabinet/shared/`：共享文件柜
- `data/backups/`：SQLite 一致性快照，每天 02:00 / 14:00 各一次，保留最近 7 天
- `system-backups/`：全系统快照，每天 02:00 / 14:00 各一次，启动时若最近快照超过 12 小时会补一次，保留最近 7 天

全系统快照包含：

- 工作台数据库（含从 Gogs 同步来的项目、成员和权限数据）
- 工单测试资料包
- 共享文件柜
- 应用代码（`server/`、`public/`、`scripts/`、`package.json`、`package-lock.json`）
- HTTPS 证书
- systemd 服务配置

Gogs 自身的数据目录、外部文件源目录、临时目录和备份目录本身不在快照内。后续快照使用硬链接复用未变化的文件，不会重复占用整份磁盘空间。

恢复整个系统（会停服务，恢复数据库、工单资料、文件柜、应用代码、证书/服务配置后重启）：

```bash
sudo WORKBENCH_DATA_DIR=/var/lib/workbench WORKBENCH_CERT_DIR=/etc/workbench/certs \
  bash scripts/restore-workbench.sh /var/lib/system-backups/system-YYYYMMDD-HHMMSS
```

只恢复数据库：

```bash
sudo WORKBENCH_DATA_DIR=/var/lib/workbench WORKBENCH_SERVICE=workbench \
  bash scripts/restore-workbench.sh /var/lib/workbench/backups/workbench-YYYYMMDDHHMMSS.sqlite
```

脚本会停止服务、保留当前数据库为 `.before-restore`、替换数据库，系统快照还会恢复工单文件、文件柜、应用代码和证书/服务配置，最后重新启动服务。代码恢复只覆盖 `server/`、`public/`、`scripts/` 和 package 文件，不会删除 `node_modules/`；新机器请先执行 `npm ci`。

> 上面的 `/var/lib/workbench` 和 `/var/lib/system-backups` 是部署示例。`SYSTEM_BACKUP_DIR` 默认是 `DATA_DIR` 的同级 `system-backups` 目录，请按实际部署路径替换。

## Excel 导出

管理员在「管理后台」可以导出全部项目的工单 Excel。导出包含：

- 工单与所有模板动态字段
- 最新说明、全部说明、图片（PNG/JPG/JPEG/GIF 以缩略图嵌入，其他格式保留 URL）
- 图片与说明、图片附件
- 测试记录、测试文件清单
- 流程记录、模板、项目成员、通知

Excel 用于查看和归档，不作为数据库恢复格式；恢复请使用 SQLite 备份。

## 配置说明

- 项目成员来自手工添加和 Gogs 仓库协作者同步；同步只补充人员，不覆盖工作台分配的角色和模板权限。
- 登录支持 Gogs 用户名或邮箱；会话和权限统一按 Gogs 用户名保存，避免邮箱登录后权限匹配不到。
- 项目日程支持周 / 月 / 清单视图，按人员、类别、状态筛选，并可新建、编辑、标记完成和删除任务。
- 工单支持多个指派人，其中一位是主负责人；只有主负责人可以提交测试。
- 文件柜支持上传单个文件或整个文件夹；文件夹上传会保留所选文件夹及子目录结构，并显示逐文件进度。
- 单文件上传不限制大小，上传时右上角显示文件名、已传/总大小、实时速度和百分比；请求超时默认关闭。
- 文件柜中每个文件夹的操作列都有「下载」，可打包成 ZIP 下载，保留子目录和空目录。
- 文件柜支持图片、视频、音频、PDF 预览；Word / Excel / PPT / ODF / RTF / CSV 等 Office 格式通过 LibreOffice 转为 PDF 预览，转换结果按文件版本缓存。
- 通知通过 SSE 实时推送，断线时保留轮询兜底。
- 文件柜权限独立于项目权限，由管理员单独分配。

## 仓库说明

本仓库是脱敏后的公开版本，不包含生产数据库、上传文件、截图、证书、测试脚本或任何账号密码。部署时请通过环境变量配置自己的 Gogs 地址和管理员账号。

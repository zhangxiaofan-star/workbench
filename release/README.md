# R&D Workbench + Gogs 一体化安装包

这是一个面向 Linux x86_64 的自包含安装包，包含：

- 研发工作台源码与生产依赖
- Node.js 运行时（无需系统安装 Node）
- Gogs 0.14.4 Linux amd64
- systemd 安装/卸载脚本
- 自动初始化 Gogs SQLite 数据库和管理员账号
- 自动生成工作台 HTTPS 本地 CA 和服务端证书

> 安装包只包含程序，不包含任何生产数据库、文件柜内容、截图或账号数据。

## 环境要求

- Ubuntu / Debian x86_64，systemd
- root 权限
- 可用端口：`3000`（Gogs）、`8090`（HTTP）、`8443`（HTTPS）
- 可选：LibreOffice Headless（Word / Excel / PPT 预览）

## 安装

```bash
tar -xzf workbench-suite-*-linux-amd64.tar.gz
cd workbench-suite-*-linux-amd64
sudo ./install.sh
```

安装完成后会输出：

- 工作台地址
- Gogs 地址
- Gogs 管理员用户名和随机密码
- 数据目录、备份目录和 systemd 服务名

首次使用 Gogs 管理员账号登录工作台。Gogs 管理员默认拥有工作台管理权限。

## 可选参数

安装脚本通过环境变量覆盖默认值：

```bash
sudo DOMAIN=workbench.example.com \
  WB_PORT=8090 WB_HTTPS_PORT=8443 GOGS_PORT=3000 \
  GOGS_ADMIN_USER=gogsadmin GOGS_ADMIN_PASSWORD='ChangeMe123' \
  ./install.sh
```

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `DOMAIN` | 主机首个 IPv4 | 访问域名或 IP，用于 Gogs URL 和证书 SAN |
| `WB_PORT` | `8090` | 工作台 HTTP |
| `WB_HTTPS_PORT` | `8443` | 工作台 HTTPS |
| `GOGS_PORT` | `3000` | Gogs HTTP |
| `GOGS_ADMIN_USER` | `gogsadmin` | Gogs 初始管理员 |
| `GOGS_ADMIN_PASSWORD` | 随机 18 位 | Gogs 初始密码 |
| `GOGS_ADMIN_EMAIL` | `gogsadmin@example.com` | Gogs 管理员邮箱 |
| `APP_DIR` | `/opt/workbench` | 工作台程序目录 |
| `GOGS_DIR` | `/opt/gogs` | Gogs 程序目录 |
| `WB_DATA` | `/var/lib/workbench` | 工作台数据 |
| `GOGS_DATA` | `/var/lib/gogs` | Gogs 数据 |
| `WB_BACKUP_DIR` | `/var/lib/workbench-system-backups` | 全系统快照目录 |

## HTTPS 证书

安装脚本会在 `APP_DIR/certs` 生成：

- `ca.crt` / `ca.key`
- `server.crt` / `server.key`

工作台页面可以下载 `ca.crt` 并安装到客户端受信任根证书，消除浏览器警告。不要把 `ca.key` 分发给客户端。

## Office 预览

安装包不内置 LibreOffice（体积较大）。如果需要 Word / Excel / PPT / ODF / RTF / CSV 预览，在服务器执行：

```bash
sudo apt install -y --no-install-recommends \
  libreoffice-writer libreoffice-calc libreoffice-impress libreoffice-draw
```

不安装 LibreOffice 时，图片、视频、音频和 PDF 仍可正常预览。

## 目录

- `/opt/workbench`：工作台代码和 Node 运行时
- `/opt/gogs`：Gogs 二进制
- `/var/lib/workbench`：工作台数据库、工单文件、文件柜
- `/var/lib/gogs`：Gogs 数据库和仓库
- `/var/lib/workbench-system-backups`：工作台全系统快照

## 卸载

```bash
cd workbench-suite-*-linux-amd64
sudo ./uninstall.sh
```

默认保留数据目录；要连数据一起删除：

```bash
sudo PURGE=1 ./uninstall.sh
```

## 说明

这是全新安装包。若目标机器已有 Gogs 或工作台，请先备份并使用不同的 `APP_DIR` / 数据目录 / 端口，避免覆盖现有数据。

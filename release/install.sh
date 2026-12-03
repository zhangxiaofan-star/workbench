#!/usr/bin/env bash
set -euo pipefail

# R&D Workbench + Gogs one-box installer
# Tested target: Ubuntu 24.04/25.04 x86_64, systemd.

PKG_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
APP_DIR="${APP_DIR:-/opt/workbench}"
GOGS_DIR="${GOGS_DIR:-/opt/gogs}"
WB_DATA="${WB_DATA:-/var/lib/workbench}"
GOGS_DATA="${GOGS_DATA:-/var/lib/gogs}"
WB_BACKUP_DIR="${WB_BACKUP_DIR:-/var/lib/workbench-system-backups}"
WB_SERVICE="${WB_SERVICE:-workbench}"
GOGS_SERVICE="${GOGS_SERVICE:-gogs}"
OS_USER="${OS_USER:-workbench}"
DOMAIN="${DOMAIN:-$(hostname -I 2>/dev/null | awk '{print $1}')}"
DOMAIN="${DOMAIN:-localhost}"
WB_PORT="${WB_PORT:-8090}"
WB_HTTPS_PORT="${WB_HTTPS_PORT:-8443}"
GOGS_PORT="${GOGS_PORT:-3000}"
GOGS_ADMIN_USER="${GOGS_ADMIN_USER:-gogsadmin}"
GOGS_ADMIN_EMAIL="${GOGS_ADMIN_EMAIL:-gogsadmin@example.com}"
GOGS_ADMIN_PASSWORD="${GOGS_ADMIN_PASSWORD:-}"
FORCE="${FORCE:-0}"

say() { printf '\033[1;36m[install]\033[0m %s\n' "$*"; }
die() { printf '\033[1;31m[install]\033[0m %s\n' "$*" >&2; exit 1; }
need() { command -v "$1" >/dev/null 2>&1 || die "缺少命令：$1"; }

[ "$(id -u)" -eq 0 ] || die "请用 root 运行：sudo ./install.sh"
need curl
need tar
need systemctl
need useradd
[ -x "$PKG_DIR/runtime/node" ] || die "发布包缺少 runtime/node"
[ -x "$PKG_DIR/gogs/gogs" ] || die "发布包缺少 gogs/gogs"
[ -f "$PKG_DIR/workbench/server/index.js" ] || die "发布包缺少 workbench 代码"

if [ -z "$GOGS_ADMIN_PASSWORD" ]; then
  if command -v openssl >/dev/null 2>&1; then
    GOGS_ADMIN_PASSWORD="$(openssl rand -base64 24 | tr -dc 'A-Za-z0-9' | head -c 18)"
  else
    GOGS_ADMIN_PASSWORD="$(tr -dc 'A-Za-z0-9' </dev/urandom | head -c 18)"
  fi
fi
[ ${#GOGS_ADMIN_PASSWORD} -ge 6 ] || die "GOGS_ADMIN_PASSWORD 至少 6 位"

if [ "$FORCE" != "1" ]; then
  for d in "$APP_DIR" "$GOGS_DIR" "$WB_DATA" "$GOGS_DATA"; do
    [ ! -e "$d" ] || die "目录已存在：$d（确认要覆盖请设置 FORCE=1）"
  done
fi

for port in "$WB_PORT" "$WB_HTTPS_PORT" "$GOGS_PORT"; do
  if command -v ss >/dev/null 2>&1 && ss -ltn "sport = :$port" 2>/dev/null | grep -q LISTEN; then
    die "端口 $port 已被占用；可用 WB_PORT/WB_HTTPS_PORT/GOGS_PORT 覆盖"
  fi
done

say "创建服务用户 $OS_USER"
if ! id -u "$OS_USER" >/dev/null 2>&1; then
  useradd --system --user-group --home "$WB_DATA" --shell /usr/sbin/nologin "$OS_USER"
fi

say "创建目录"
install -d -m 0755 "$APP_DIR" "$GOGS_DIR"
install -d -m 0750 -o "$OS_USER" -g "$OS_USER" "$WB_DATA" "$GOGS_DATA" "$WB_BACKUP_DIR"
install -d -m 0750 -o "$OS_USER" -g "$OS_USER" "$GOGS_DATA/custom/conf" "$GOGS_DATA/log" "$GOGS_DATA/repositories"

say "安装工作台代码和运行时"
cp -a "$PKG_DIR/workbench/." "$APP_DIR/"
install -d -m 0755 "$APP_DIR/runtime"
install -m 0755 "$PKG_DIR/runtime/node" "$APP_DIR/runtime/node"
chown -R root:root "$APP_DIR"
chmod -R a+rX "$APP_DIR"

say "安装 Gogs 0.14.4"
install -m 0755 "$PKG_DIR/gogs/gogs" "$GOGS_DIR/gogs"
chown root:root "$GOGS_DIR/gogs"
install -d -m 0750 -o "$OS_USER" -g "$OS_USER" "$GOGS_DIR/data"

# Bootstrap Gogs config; the installer below performs the normal Gogs install POST.
GOGS_CONF="$GOGS_DATA/custom/conf/app.ini"
cat > "$GOGS_CONF" <<EOF
APP_NAME = Workbench Git
RUN_USER = $OS_USER
RUN_MODE = prod

[database]
TYPE = sqlite3
PATH = $GOGS_DATA/gogs.db

[repository]
ROOT = $GOGS_DATA/repositories

[server]
DOMAIN = $DOMAIN
HTTP_PORT = $GOGS_PORT
EXTERNAL_URL = http://$DOMAIN:$GOGS_PORT/
DISABLE_SSH = true
START_SSH_SERVER = false
OFFLINE_MODE = true

[log]
MODE = console
ROOT_PATH = $GOGS_DATA/log

[security]
INSTALL_LOCK = false
EOF
chown -R "$OS_USER:$OS_USER" "$GOGS_DATA"

say "启动 Gogs 安装引导"
BOOT_LOG="$GOGS_DATA/install-bootstrap.log"
runuser -u "$OS_USER" -- env HOME="$GOGS_DATA" GOGS_WORK_DIR="$GOGS_DATA" \
  "$GOGS_DIR/gogs" web --port "$GOGS_PORT" >"$BOOT_LOG" 2>&1 &
BOOT_PID=$!
cleanup_boot() { kill "$BOOT_PID" 2>/dev/null || true; wait "$BOOT_PID" 2>/dev/null || true; }
trap cleanup_boot EXIT

INSTALL_OK=0
CSRF_JAR="/tmp/workbench-gogs-cookies.$$"
for _ in $(seq 1 40); do
  code="$(curl -s -c "$CSRF_JAR" -o /tmp/workbench-gogs-install.html -w '%{http_code}' "http://127.0.0.1:$GOGS_PORT/install" || true)"
  if [ "$code" = "200" ]; then INSTALL_OK=1; break; fi
  sleep 1
done
[ "$INSTALL_OK" = "1" ] || { rm -f "$CSRF_JAR"; cat "$BOOT_LOG" | tail -30; die "Gogs 安装页没有启动"; }

CSRF="$(grep -o 'name="_csrf" content="[^"]*"' /tmp/workbench-gogs-install.html | head -1 | sed 's/.*content="//;s/"$//')"
[ -n "$CSRF" ] || { rm -f "$CSRF_JAR"; die "没有解析到 Gogs CSRF"; }

say "初始化 Gogs 数据库和管理员"
HTTP_CODE="$(curl -s -b "$CSRF_JAR" -c "$CSRF_JAR" -o /tmp/workbench-gogs-install.out -w '%{http_code}' -X POST "http://127.0.0.1:$GOGS_PORT/install" \
  --data-urlencode "_csrf=$CSRF" \
  --data-urlencode "db_type=SQLite3" \
  --data-urlencode "db_path=$GOGS_DATA/gogs.db" \
  --data-urlencode "app_name=Workbench Git" \
  --data-urlencode "repo_root_path=$GOGS_DATA/repositories" \
  --data-urlencode "run_user=$OS_USER" \
  --data-urlencode "domain=$DOMAIN" \
  --data-urlencode "ssh_port=22" \
  --data-urlencode "http_port=$GOGS_PORT" \
  --data-urlencode "app_url=http://$DOMAIN:$GOGS_PORT/" \
  --data-urlencode "log_root_path=$GOGS_DATA/log" \
  --data-urlencode "default_branch=master" \
  --data-urlencode "admin_name=$GOGS_ADMIN_USER" \
  --data-urlencode "admin_passwd=$GOGS_ADMIN_PASSWORD" \
  --data-urlencode "admin_confirm_passwd=$GOGS_ADMIN_PASSWORD" \
  --data-urlencode "admin_email=$GOGS_ADMIN_EMAIL" \
  --data-urlencode "disable_registration=on" \
  --data-urlencode "offline_mode=on" \
  --data-urlencode "disable_gravatar=on" \
  --data-urlencode "enable_captcha=on")"
if [ "$HTTP_CODE" != "302" ] && [ "$HTTP_CODE" != "200" ]; then
  grep -A4 -B2 'ui negative message\|error' /tmp/workbench-gogs-install.out | head -30 || true
  rm -f "$CSRF_JAR"
  die "Gogs 初始化失败（HTTP $HTTP_CODE）"
fi
rm -f "$CSRF_JAR"
cleanup_boot
trap - EXIT

# Ensure private SSH is not exposed even if the install form defaults change.
sed -i '/^[[:space:]]*DISABLE_SSH[[:space:]]*=/d; /^[[:space:]]*START_SSH_SERVER[[:space:]]*=/d' "$GOGS_CONF"
sed -i '/^\[server\]/a DISABLE_SSH = true\nSTART_SSH_SERVER = false' "$GOGS_CONF"
chown -R "$OS_USER:$OS_USER" "$GOGS_DATA"

say "生成工作台 HTTPS 证书"
CERT_DIR="$APP_DIR/certs"
if command -v openssl >/dev/null 2>&1; then
  mkdir -p "$CERT_DIR"
  IP="$(hostname -I 2>/dev/null | awk '{print $1}')"
  SAN="DNS:localhost,DNS:$DOMAIN,IP:127.0.0.1"
  if [ -n "$IP" ] && [ "$IP" != "127.0.0.1" ]; then SAN="$SAN,IP:$IP"; fi
  openssl genrsa -out "$CERT_DIR/ca.key" 4096 >/dev/null 2>&1
  openssl req -x509 -new -key "$CERT_DIR/ca.key" -sha256 -days 3650 -subj "/CN=Workbench Local CA" -out "$CERT_DIR/ca.crt" >/dev/null 2>&1
  openssl genrsa -out "$CERT_DIR/server.key" 2048 >/dev/null 2>&1
  openssl req -new -key "$CERT_DIR/server.key" -subj "/CN=$DOMAIN" -out "$CERT_DIR/server.csr" >/dev/null 2>&1
  printf 'subjectAltName=%s\n' "$SAN" > "$CERT_DIR/server.ext"
  openssl x509 -req -in "$CERT_DIR/server.csr" -CA "$CERT_DIR/ca.crt" -CAkey "$CERT_DIR/ca.key" -CAcreateserial -out "$CERT_DIR/server.crt" -days 3650 -sha256 -extfile "$CERT_DIR/server.ext" >/dev/null 2>&1
  chown -R "$OS_USER:$OS_USER" "$CERT_DIR"
  chmod 700 "$CERT_DIR"
  chmod 600 "$CERT_DIR"/*.key
else
  say "未找到 openssl，跳过 HTTPS 证书；工作台将只启用 HTTP"
fi

say "写入 systemd 服务"
cat > "/etc/systemd/system/${GOGS_SERVICE}.service" <<EOF
[Unit]
Description=Gogs (Workbench bundled)
After=network.target
Wants=network.target

[Service]
Type=simple
User=$OS_USER
Group=$OS_USER
WorkingDirectory=$GOGS_DIR
Environment=HOME=$GOGS_DATA
Environment=GOGS_WORK_DIR=$GOGS_DATA
ExecStart=$GOGS_DIR/gogs web
Restart=on-failure
RestartSec=3
LimitNOFILE=65535

[Install]
WantedBy=multi-user.target
EOF

cat > "/etc/systemd/system/${WB_SERVICE}.service" <<EOF
[Unit]
Description=R&D Workbench
After=network.target ${GOGS_SERVICE}.service
Wants=${GOGS_SERVICE}.service

[Service]
Type=simple
User=$OS_USER
Group=$OS_USER
WorkingDirectory=$APP_DIR
Environment=PORT=$WB_PORT
Environment=HTTPS_PORT=$WB_HTTPS_PORT
Environment=GOGS_URL=http://127.0.0.1:$GOGS_PORT
Environment=ADMIN_USER=$GOGS_ADMIN_USER
Environment=DATA_DIR=$WB_DATA
Environment=CERT_DIR=$CERT_DIR
Environment=SYSTEM_BACKUP_DIR=$WB_BACKUP_DIR
ExecStart=$APP_DIR/runtime/node server/index.js
Restart=on-failure
RestartSec=3
LimitNOFILE=65535

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable --now "$GOGS_SERVICE"
for _ in $(seq 1 30); do
  curl -fsS "http://127.0.0.1:$GOGS_PORT/user/login" >/dev/null 2>&1 && break
  sleep 1
done
systemctl enable --now "$WB_SERVICE"
for _ in $(seq 1 30); do
  curl -fsS "http://127.0.0.1:$WB_PORT/" >/dev/null 2>&1 && break
  sleep 1
done

say "安装完成"
printf '\n  Workbench:  http://%s:%s\n' "$DOMAIN" "$WB_PORT"
printf '  Workbench:  https://%s:%s  （自签名/本地 CA，首次需信任）\n' "$DOMAIN" "$WB_HTTPS_PORT"
printf '  Gogs:       http://%s:%s\n' "$DOMAIN" "$GOGS_PORT"
printf '  Gogs 管理员: %s\n' "$GOGS_ADMIN_USER"
printf '  Gogs 密码:   %s\n' "$GOGS_ADMIN_PASSWORD"
printf '\n  数据目录: %s\n  Gogs 数据: %s\n  全系统备份: %s\n' "$WB_DATA" "$GOGS_DATA" "$WB_BACKUP_DIR"
printf '  服务: systemctl status %s %s\n' "$WB_SERVICE" "$GOGS_SERVICE"
printf '  卸载: sudo %s/uninstall.sh（默认保留数据，PURGE=1 连数据删除）\n\n' "$PKG_DIR"

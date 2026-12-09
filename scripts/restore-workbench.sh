#!/usr/bin/env bash
set -euo pipefail

SERVICE="${WORKBENCH_SERVICE:-workbench}"
DB_DIR="${WORKBENCH_DATA_DIR:-/srv/workbench/data}"
DB_USER="${WORKBENCH_USER:-server}"
CERT_DIR="${WORKBENCH_CERT_DIR:-/opt/workbench/certs}"
CODE_DIR="${WORKBENCH_CODE_DIR:-/opt/workbench}"
SOURCE="${1:-}"

if [ "$(id -u)" -ne 0 ]; then
  echo "请用 sudo 运行：sudo bash $0 <系统快照目录或数据库文件>"
  exit 1
fi

if [ -z "$SOURCE" ] || [ ! -e "$SOURCE" ]; then
  echo "用法："
  echo "  sudo bash $0 /srv/workbench/system-backups/system-YYYYMMDD-HHMMSS"
  echo "  sudo bash $0 /srv/workbench/data/backups/workbench-YYYYMMDDHHMMSS.sqlite"
  echo
  echo "可用系统快照："
  ls -1t /srv/workbench/system-backups 2>/dev/null | head -20 || true
  exit 1
fi

DB_SRC="$SOURCE"
TICKETS_SRC=""
CABINET_SRC=""
WORKLOGS_SRC=""
CERTS_SRC=""
SERVICE_SRC=""
CODE_SRC=""
if [ -d "$SOURCE" ]; then
  DB_SRC="$SOURCE/database/workbench.sqlite"
  TICKETS_SRC="$SOURCE/files/tickets"
  CABINET_SRC="$SOURCE/files/cabinet/shared"
  WORKLOGS_SRC="$SOURCE/files/worklogs"
  CERTS_SRC="$SOURCE/config/certs"
  SERVICE_SRC="$SOURCE/config/workbench.service"
  CODE_SRC="$SOURCE/code"
fi

if [ ! -f "$DB_SRC" ]; then
  echo "找不到数据库快照：$DB_SRC"
  exit 1
fi

echo "[restore] 停止 $SERVICE"
systemctl stop "$SERVICE" || true

echo "[restore] 准备数据目录 $DB_DIR"
mkdir -p "$DB_DIR"

echo "[restore] 保留当前数据库为 workbench.sqlite.before-restore"
if [ -f "$DB_DIR/workbench.sqlite" ]; then
  cp -a "$DB_DIR/workbench.sqlite" "$DB_DIR/workbench.sqlite.before-restore"
fi

echo "[restore] 恢复数据库"
cp -a "$DB_SRC" "$DB_DIR/workbench.sqlite"
rm -f "$DB_DIR/workbench.sqlite-wal" "$DB_DIR/workbench.sqlite-shm"
chown "$DB_USER:$DB_USER" "$DB_DIR/workbench.sqlite" 2>/dev/null || true
chmod 644 "$DB_DIR/workbench.sqlite"

if [ -d "$TICKETS_SRC" ]; then
  echo "[restore] 恢复工单资料"
  mkdir -p "$DB_DIR/tickets"
  rsync -a --delete "$TICKETS_SRC/" "$DB_DIR/tickets/"
  chown -R "$DB_USER:$DB_USER" "$DB_DIR/tickets" 2>/dev/null || true
fi

if [ -d "$CABINET_SRC" ]; then
  echo "[restore] 恢复文件柜"
  mkdir -p "$DB_DIR/cabinet/shared"
  rsync -a --delete "$CABINET_SRC/" "$DB_DIR/cabinet/shared/"
  chown -R "$DB_USER:$DB_USER" "$DB_DIR/cabinet/shared" 2>/dev/null || true
fi

if [ -d "$WORKLOGS_SRC" ]; then
  echo "[restore] 恢复项目日志图片"
  mkdir -p "$DB_DIR/worklogs"
  rsync -a --delete "$WORKLOGS_SRC/" "$DB_DIR/worklogs/"
  chown -R "$DB_USER:$DB_USER" "$DB_DIR/worklogs" 2>/dev/null || true
fi

if [ -d "$CERTS_SRC" ]; then
  echo "[restore] 恢复证书"
  mkdir -p "$CERT_DIR"
  rsync -a "$CERTS_SRC/" "$CERT_DIR/"
  chown -R "$DB_USER:$DB_USER" "$CERT_DIR" 2>/dev/null || true
  chmod 700 "$CERT_DIR" 2>/dev/null || true
fi

if [ -d "$CODE_SRC" ]; then
  echo "[restore] 恢复应用代码"
  mkdir -p "$CODE_DIR"
  for part in server public scripts; do
    if [ -d "$CODE_SRC/$part" ]; then
      mkdir -p "$CODE_DIR/$part"
      rsync -a --delete "$CODE_SRC/$part/" "$CODE_DIR/$part/"
    fi
  done
  for file in package.json package-lock.json; do
    if [ -f "$CODE_SRC/$file" ]; then cp -a "$CODE_SRC/$file" "$CODE_DIR/$file"; fi
  done
  chown -R "$DB_USER:$DB_USER" "$CODE_DIR/server" "$CODE_DIR/public" "$CODE_DIR/scripts" 2>/dev/null || true
  chown "$DB_USER:$DB_USER" "$CODE_DIR/package.json" "$CODE_DIR/package-lock.json" 2>/dev/null || true
fi

if [ -f "$SERVICE_SRC" ]; then
  echo "[restore] 恢复 systemd 服务配置"
  cp -a "$SERVICE_SRC" "/etc/systemd/system/$SERVICE.service"
  systemctl daemon-reload
fi

echo "[restore] 启动 $SERVICE"
systemctl start "$SERVICE"
sleep 1
systemctl is-active "$SERVICE"
echo "[restore] 完成。数据来源：$SOURCE"

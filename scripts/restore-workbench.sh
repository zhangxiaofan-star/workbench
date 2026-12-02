#!/usr/bin/env bash
set -euo pipefail

SERVICE="${WORKBENCH_SERVICE:-workbench}"
DB_DIR="${WORKBENCH_DATA_DIR:-/var/lib/workbench}"
DB_USER="${WORKBENCH_USER:-workbench}"
DB="$DB_DIR/workbench.sqlite"

if [ "$(id -u)" -ne 0 ]; then
  echo "请用 sudo 运行：sudo bash $0 $DB_DIR/backups/<备份文件>.sqlite"
  exit 1
fi

BACKUP="${1:-}"
if [ -z "$BACKUP" ] || [ ! -f "$BACKUP" ]; then
  echo "用法：sudo bash $0 $DB_DIR/backups/<备份文件>.sqlite"
  echo
  echo "可用备份："
  ls -1t "$DB_DIR/backups"/*.sqlite 2>/dev/null | head -20 || true
  exit 1
fi

echo "[restore] 停止 $SERVICE"
systemctl stop "$SERVICE" || true

echo "[restore] 先保存当前数据库为 .before-restore"
if [ -f "$DB" ]; then cp -a "$DB" "$DB.before-restore"; fi

echo "[restore] 替换数据库：$BACKUP"
cp -a "$BACKUP" "$DB"
rm -f "$DB-wal" "$DB-shm"
chown "$DB_USER:$DB_USER" "$DB" 2>/dev/null || true
chmod 644 "$DB"

echo "[restore] 启动 $SERVICE"
systemctl start "$SERVICE"
sleep 1
systemctl is-active "$SERVICE"
echo "[restore] 完成。当前数据库来自：$BACKUP"

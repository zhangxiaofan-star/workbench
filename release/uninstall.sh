#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/workbench}"
GOGS_DIR="${GOGS_DIR:-/opt/gogs}"
WB_DATA="${WB_DATA:-/var/lib/workbench}"
GOGS_DATA="${GOGS_DATA:-/var/lib/gogs}"
WB_BACKUP_DIR="${WB_BACKUP_DIR:-/var/lib/workbench-system-backups}"
WB_SERVICE="${WB_SERVICE:-workbench}"
GOGS_SERVICE="${GOGS_SERVICE:-gogs}"
PURGE="${PURGE:-0}"

say() { printf '\033[1;36m[uninstall]\033[0m %s\n' "$*"; }
[ "$(id -u)" -eq 0 ] || { echo "请用 root 运行：sudo ./uninstall.sh" >&2; exit 1; }

say "停止并禁用 $WB_SERVICE / $GOGS_SERVICE"
systemctl disable --now "$WB_SERVICE" 2>/dev/null || true
systemctl disable --now "$GOGS_SERVICE" 2>/dev/null || true
rm -f "/etc/systemd/system/${WB_SERVICE}.service" "/etc/systemd/system/${GOGS_SERVICE}.service"
systemctl daemon-reload

if [ "$PURGE" = "1" ]; then
  say "删除程序和数据目录"
  rm -rf "$APP_DIR" "$GOGS_DIR" "$WB_DATA" "$GOGS_DATA" "$WB_BACKUP_DIR"
else
  say "程序目录已保留：$APP_DIR $GOGS_DIR"
  say "数据目录已保留：$WB_DATA $GOGS_DATA $WB_BACKUP_DIR"
  say "需要连数据一起删除请执行：PURGE=1 sudo ./uninstall.sh"
fi
say "完成"

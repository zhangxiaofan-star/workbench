'use strict';

const express = require('express');
const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');
const crypto = require('crypto');
const { spawn, execFile } = require('child_process');
const { pathToFileURL } = require('url');
const https = require('https');
const { pipeline } = require('stream/promises');
const yauzl = require('yauzl');
const yazl = require('yazl');
const { DatabaseSync } = require('node:sqlite');
const { writeWorkbook } = require('./excel-export');

const PORT = Number(process.env.PORT || 8090);
const HTTPS_PORT = Number(process.env.HTTPS_PORT || 8443);
const CERT_DIR = path.resolve(process.env.CERT_DIR || path.join(__dirname, '..', 'certs'));
const GOGS_URL = (process.env.GOGS_URL || 'http://192.168.1.9:3000').replace(/\/$/, '');
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(__dirname, '..', 'data'));
const BACKUP_DIR = path.join(DATA_DIR, 'backups');
const SYSTEM_BACKUP_DIR = path.resolve(process.env.SYSTEM_BACKUP_DIR || path.join(path.dirname(DATA_DIR), 'system-backups'));
const SYSTEM_BACKUP_KEEP_DAYS = Math.max(1, Number(process.env.SYSTEM_BACKUP_KEEP_DAYS || 3));
const HEALTH_DISK_PCT = Math.max(50, Math.min(99, Number(process.env.HEALTH_DISK_PCT || 80)));
const PUBLIC_DIR = path.join(__dirname, '..', 'public');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(BACKUP_DIR, { recursive: true });
fs.mkdirSync(SYSTEM_BACKUP_DIR, { recursive: true });
for (const d of ['tickets', 'cabinet', 'tmp', 'journal', 'worklogs']) fs.mkdirSync(path.join(DATA_DIR, d), { recursive: true });

const db = new DatabaseSync(path.join(DATA_DIR, 'workbench.sqlite'));
db.exec(`
PRAGMA journal_mode = WAL;
CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  gogs_repo TEXT DEFAULT '',
  enabled INTEGER DEFAULT 1,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS label_defs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  color TEXT NOT NULL DEFAULT '#9fb2c2',
  is_default INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS ticket_templates (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  fields TEXT NOT NULL DEFAULT '[]',
  column_order TEXT DEFAULT '[]',
  default_assignee TEXT DEFAULT '',
  label_id INTEGER,
  created_by TEXT DEFAULT '',
  created_at TEXT NOT NULL,
  UNIQUE(project_id, name)
);
CREATE TABLE IF NOT EXISTS ticket_template_projects (
  template_id INTEGER NOT NULL,
  project_id INTEGER NOT NULL,
  PRIMARY KEY (template_id, project_id)
);
CREATE INDEX IF NOT EXISTS idx_template_projects_project ON ticket_template_projects(project_id);
CREATE TABLE IF NOT EXISTS tickets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id INTEGER NOT NULL,
  template_id INTEGER NOT NULL DEFAULT 0,
  workpiece_type TEXT NOT NULL,
  operation_id TEXT NOT NULL,
  extra_fields TEXT NOT NULL DEFAULT '{}',
  key_hash TEXT NOT NULL DEFAULT '',
  label_id INTEGER,
  label_note TEXT DEFAULT '',
  assignee TEXT DEFAULT '',
  assignees TEXT DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'rework_2',
  created_at TEXT NOT NULL,
  last_tested_at TEXT
);
CREATE TABLE IF NOT EXISTS runs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ticket_id INTEGER NOT NULL,
  task_name TEXT NOT NULL,
  tested_at TEXT NOT NULL,
  uploaded_by TEXT NOT NULL,
  dir TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS ticket_images (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ticket_id INTEGER NOT NULL,
  path TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS ticket_issues (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ticket_id INTEGER NOT NULL,
  title TEXT NOT NULL DEFAULT '',
  description TEXT DEFAULT '',
  created_by TEXT DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS ticket_comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ticket_id INTEGER NOT NULL,
  author TEXT NOT NULL,
  body TEXT NOT NULL,
  mentions TEXT DEFAULT '[]',
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ticket_comments_ticket ON ticket_comments(ticket_id);
CREATE TABLE IF NOT EXISTS ticket_issue_images (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  issue_id INTEGER NOT NULL,
  path TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  created_at TEXT NOT NULL,
  gogs_cookie TEXT DEFAULT '',
  gogs_admin INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS project_members (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id INTEGER NOT NULL,
  username TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'read',
  file_access INTEGER DEFAULT 1,
  file_download INTEGER DEFAULT 1,
  file_upload INTEGER DEFAULT 0,
  file_delete INTEGER DEFAULT 0,
  UNIQUE(project_id, username)
);
CREATE TABLE IF NOT EXISTS file_permissions (
  username TEXT PRIMARY KEY,
  file_access INTEGER DEFAULT 0,
  file_download INTEGER DEFAULT 0,
  file_upload INTEGER DEFAULT 0,
  file_delete INTEGER DEFAULT 0,
  updated_at TEXT
);
CREATE TABLE IF NOT EXISTS file_access_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL,
  path TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL,
  handled_at TEXT,
  handled_by TEXT DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_file_access_requests_status ON file_access_requests(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_file_access_requests_user ON file_access_requests(username, status, id DESC);
CREATE TABLE IF NOT EXISTS file_descriptions (
  path TEXT PRIMARY KEY,
  description TEXT NOT NULL,
  uploader TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS file_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  path TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  uploader TEXT NOT NULL DEFAULT '',
  is_dir INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS file_message_reads (
  message_id INTEGER NOT NULL,
  username TEXT NOT NULL,
  read_at TEXT NOT NULL,
  PRIMARY KEY(message_id, username)
);
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'system',
  actor TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  target_type TEXT NOT NULL DEFAULT '',
  target_id TEXT NOT NULL DEFAULT '',
  path TEXT NOT NULL DEFAULT '',
  project_id INTEGER,
  ticket_id INTEGER,
  is_dir INTEGER NOT NULL DEFAULT 0,
  type TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  read_at TEXT,
  source_key TEXT UNIQUE
);
CREATE INDEX IF NOT EXISTS idx_messages_user_created ON messages(username, created_at DESC, id DESC);
CREATE INDEX IF NOT EXISTS idx_messages_user_unread ON messages(username, read_at, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_user_category ON messages(username, category, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_ticket ON messages(ticket_id);
CREATE TABLE IF NOT EXISTS app_meta (key TEXT PRIMARY KEY, value TEXT);
-- 消息全文索引：trigram 分词（中文可按任意 3 字子串检索），external content 跟随 messages
CREATE VIRTUAL TABLE IF NOT EXISTS messages_fts USING fts5(
  title, body, path, content='messages', content_rowid='id', tokenize='trigram'
);
CREATE TRIGGER IF NOT EXISTS messages_fts_ai AFTER INSERT ON messages BEGIN
  INSERT INTO messages_fts(rowid, title, body, path) VALUES (new.id, new.title, new.body, new.path);
END;
CREATE TRIGGER IF NOT EXISTS messages_fts_ad AFTER DELETE ON messages BEGIN
  INSERT INTO messages_fts(messages_fts, rowid, title, body, path) VALUES('delete', old.id, old.title, old.body, old.path);
END;
CREATE TRIGGER IF NOT EXISTS messages_fts_au AFTER UPDATE OF title, body, path ON messages BEGIN
  INSERT INTO messages_fts(messages_fts, rowid, title, body, path) VALUES('delete', old.id, old.title, old.body, old.path);
  INSERT INTO messages_fts(rowid, title, body, path) VALUES (new.id, new.title, new.body, new.path);
END;
CREATE TABLE IF NOT EXISTS audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT NOT NULL,
  username TEXT NOT NULL,
  project_id INTEGER,
  action TEXT NOT NULL,
  path TEXT,
  size INTEGER,
  detail TEXT
);
`);
try { db.exec("ALTER TABLE messages ADD COLUMN type TEXT NOT NULL DEFAULT ''"); } catch {}
try { db.exec("ALTER TABLE sessions ADD COLUMN gogs_cookie TEXT DEFAULT ''"); } catch {}
try { db.exec('ALTER TABLE sessions ADD COLUMN gogs_admin INTEGER DEFAULT 0'); } catch {}
try { db.exec('ALTER TABLE projects ADD COLUMN enabled INTEGER DEFAULT 1'); } catch {}
db.exec('UPDATE projects SET enabled = 1 WHERE enabled IS NULL');
for (const col of ['file_access', 'file_download', 'file_upload', 'file_delete', 'can_manage_templates']) {
  try { db.exec('ALTER TABLE project_members ADD COLUMN ' + col + ' INTEGER'); } catch {}
}
try { db.exec("ALTER TABLE ticket_templates ADD COLUMN column_order TEXT DEFAULT '[]'"); } catch {}
try { db.exec("ALTER TABLE ticket_templates ADD COLUMN default_assignee TEXT DEFAULT ''"); } catch {}
try { db.exec("ALTER TABLE ticket_templates ADD COLUMN default_proposer TEXT DEFAULT ''"); } catch {}
try { db.exec("ALTER TABLE tickets ADD COLUMN assignee TEXT DEFAULT ''"); } catch {}
try { db.exec("ALTER TABLE tickets ADD COLUMN proposer TEXT DEFAULT ''"); } catch {}
try { db.exec("ALTER TABLE tickets ADD COLUMN assignees TEXT DEFAULT '[]'"); } catch {}
try { db.exec("ALTER TABLE tickets ADD COLUMN assignee_done TEXT DEFAULT '{}'"); } catch {}
try { db.exec("ALTER TABLE tickets ADD COLUMN updated_at TEXT DEFAULT ''"); } catch {}
// 历史数据用创建时间/最近测试时间回填编辑时间
try { db.exec("UPDATE tickets SET updated_at = COALESCE(NULLIF(updated_at,''), last_tested_at, created_at) WHERE updated_at IS NULL OR updated_at = ''"); } catch {}
db.exec(`CREATE TABLE IF NOT EXISTS ticket_status_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ticket_id INTEGER NOT NULL,
  from_status TEXT DEFAULT '',
  to_status TEXT NOT NULL,
  actor TEXT NOT NULL DEFAULT '',
  note TEXT DEFAULT '',
  created_at TEXT NOT NULL
)`);
db.exec('CREATE INDEX IF NOT EXISTS idx_ticket_status_events_ticket ON ticket_status_events(ticket_id)');
db.exec(`CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL,
  ticket_id INTEGER NOT NULL,
  project_id INTEGER NOT NULL,
  type TEXT NOT NULL DEFAULT 'assigned',
  actor TEXT DEFAULT '',
  body TEXT DEFAULT '',
  read_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE(username, ticket_id)
)`);
db.exec(`CREATE TABLE IF NOT EXISTS announcements (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  created_by TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
)`);
db.exec('CREATE INDEX IF NOT EXISTS idx_announcements_active ON announcements(active, id)');
try { db.exec("ALTER TABLE announcements ADD COLUMN images TEXT NOT NULL DEFAULT '[]'"); } catch {}

// 个人日志：默认私有，可手动分享给指定同事；软删回收站
db.exec(`CREATE TABLE IF NOT EXISTS journal_entries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL,
  title TEXT DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  shared_to TEXT NOT NULL DEFAULT '[]',
  pinned INTEGER DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT
)`);
db.exec(`CREATE INDEX IF NOT EXISTS idx_journal_user ON journal_entries(username, created_at DESC, id DESC)`);
db.exec(`CREATE TABLE IF NOT EXISTS journal_files (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  entry_id INTEGER NOT NULL,
  path TEXT NOT NULL,
  created_at TEXT NOT NULL
)`);
db.exec('CREATE INDEX IF NOT EXISTS idx_journal_files_entry ON journal_files(entry_id)');

// 日志全文索引（trigram，external content，照 messages_fts 模式）
db.exec(`CREATE VIRTUAL TABLE IF NOT EXISTS journal_fts USING fts5(
  title, content, content='journal_entries', content_rowid='id', tokenize='trigram'
)`);
db.exec(`CREATE TRIGGER IF NOT EXISTS journal_fts_ai AFTER INSERT ON journal_entries BEGIN
  INSERT INTO journal_fts(rowid, title, content) VALUES (new.id, new.title, new.content);
END`);
db.exec(`CREATE TRIGGER IF NOT EXISTS journal_fts_ad AFTER DELETE ON journal_entries BEGIN
  INSERT INTO journal_fts(journal_fts, rowid, title, content) VALUES('delete', old.id, old.title, old.content);
END`);
db.exec(`CREATE TRIGGER IF NOT EXISTS journal_fts_au AFTER UPDATE OF title, content ON journal_entries BEGIN
  INSERT INTO journal_fts(journal_fts, rowid, title, content) VALUES('delete', old.id, old.title, old.content);
  INSERT INTO journal_fts(rowid, title, content) VALUES (new.id, new.title, new.content);
END`);
db.exec(`CREATE TABLE IF NOT EXISTS user_names (
  username TEXT PRIMARY KEY,
  display_name TEXT NOT NULL DEFAULT '',
  updated_by TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL
)`);
db.exec(`CREATE TABLE IF NOT EXISTS user_roles (
  username TEXT PRIMARY KEY,
  role TEXT NOT NULL DEFAULT 'developer',
  updated_at TEXT NOT NULL
)`);
// 角色种子：工艺 / 测试者；其余默认 developer
try {
  const seed = db.prepare("INSERT OR IGNORE INTO user_roles (username, role, updated_at) VALUES (?, ?, ?)");
  const ts = new Date().toISOString();
  for (const u of ['luchuanjian', 'dingchengwei']) seed.run(u, 'craft', ts);
  for (const u of ['xz']) seed.run(u, 'tester', ts);
} catch (e) { console.error('[roles seed]', e.message); }
function userRoleOf(username) {
  const row = db.prepare('SELECT role FROM user_roles WHERE username = ?').get(username);
  return row ? row.role : 'developer';
}
// 项目日志：每人每天一条，按项目归属；content / images 都是 JSON 字符串数组
db.exec(`CREATE TABLE IF NOT EXISTS project_work_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id INTEGER NOT NULL,
  username TEXT NOT NULL,
  log_date TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '[]',
  images TEXT NOT NULL DEFAULT '[]',
  created_by TEXT NOT NULL DEFAULT '',
  updated_by TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
)`);
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_worklog_unique ON project_work_logs(project_id, username, log_date)');
db.exec('CREATE INDEX IF NOT EXISTS idx_worklog_project_date ON project_work_logs(project_id, log_date)');
// 旧版 tickets 的 UNIQUE(project_id, workpiece_type, operation_id) 会阻止不同模板使用相同主键，重建表
(function migrateTicketsForTemplates() {
  const info = db.prepare("SELECT sql FROM sqlite_master WHERE type='table' AND name='tickets'").get();
  if (!info || !String(info.sql).replaceAll(' ', '').replaceAll('\n', '').includes('UNIQUE(project_id,workpiece_type,operation_id)')) return;
  const cols = new Set(db.prepare('PRAGMA table_info(tickets)').all().map((c) => c.name));
  const tpl = cols.has('template_id') ? 'template_id' : '0';
  const extra = cols.has('extra_fields') ? 'extra_fields' : "'{}'";
  const hash = cols.has('key_hash') ? 'key_hash' : "''";
  const assignee = cols.has('assignee') ? 'assignee' : "''";
  const assignees = cols.has('assignees') ? 'assignees' : "'[]'";
  const proposer = cols.has('proposer') ? 'proposer' : "''";
  db.exec('BEGIN');
  try {
    db.exec(`CREATE TABLE tickets_new (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL,
      template_id INTEGER NOT NULL DEFAULT 0,
      workpiece_type TEXT NOT NULL,
      operation_id TEXT NOT NULL,
      extra_fields TEXT NOT NULL DEFAULT '{}',
      key_hash TEXT NOT NULL DEFAULT '',
      label_id INTEGER,
      label_note TEXT DEFAULT '',
      assignee TEXT DEFAULT '',
      assignees TEXT DEFAULT '[]',
      proposer TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'rework_2',
      created_at TEXT NOT NULL,
      last_tested_at TEXT
    )`);
    db.exec(`INSERT INTO tickets_new (id, project_id, template_id, workpiece_type, operation_id, extra_fields, key_hash, label_id, label_note, assignee, assignees, proposer, status, created_at, last_tested_at)
      SELECT id, project_id, ${tpl}, workpiece_type, operation_id, ${extra}, ${hash}, label_id, label_note, ${assignee}, ${assignees}, ${proposer}, status, created_at, last_tested_at FROM tickets`);
    db.exec('DROP TABLE tickets');
    db.exec('ALTER TABLE tickets_new RENAME TO tickets');
    db.exec('COMMIT');
    console.log('[migrate] tickets table rebuilt for template composite keys');
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
})();

const nowIso = () => new Date().toISOString();
const nowLocal = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
};

function listBackups() {
  const items = [];
  try {
    for (const name of fs.readdirSync(BACKUP_DIR)) {
      if (!/^workbench-\d{14}(-\d+)?\.sqlite$/.test(name)) continue;
      try {
        const st = fs.statSync(path.join(BACKUP_DIR, name));
        items.push({ name, size: st.size, mtime: st.mtimeMs, created_at: new Date(st.mtimeMs).toISOString() });
      } catch {}
    }
  } catch {}
  return items.sort((a, b) => b.mtime - a.mtime);
}
let backupRunning = false;
function createDbBackup(reason = 'manual') {
  if (backupRunning) return null;
  backupRunning = true;
  try {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
    const bd = new Date();
    const bpad = (n) => String(n).padStart(2, '0');
    const stamp = '' + bd.getFullYear() + bpad(bd.getMonth() + 1) + bpad(bd.getDate()) + bpad(bd.getHours()) + bpad(bd.getMinutes()) + bpad(bd.getSeconds());
    let name = 'workbench-' + stamp + '.sqlite';
    let n = 1;
    while (fs.existsSync(path.join(BACKUP_DIR, name))) name = 'workbench-' + stamp + '-' + (++n) + '.sqlite';
    const target = path.join(BACKUP_DIR, name);
    db.exec("VACUUM INTO '" + target.replace(/'/g, "''") + "'");
    const st = fs.statSync(target);
    const info = { name, size: st.size, created_at: new Date().toISOString(), reason, schedule: '02:00 / 14:00' };
    fs.writeFileSync(path.join(BACKUP_DIR, 'last-backup.json'), JSON.stringify(info, null, 2));
    const files = listBackups();
    const cutoff = Date.now() - 7 * 24 * 3600 * 1000;
    for (const old of files) {
      if (old.mtime >= cutoff) continue;
      try { fs.unlinkSync(path.join(BACKUP_DIR, old.name)); console.log('[backup] expired', old.name); } catch {}
    }
    console.log('[backup]', name, st.size, reason);
    return info;
  } finally {
    backupRunning = false;
  }
}
function systemStamp(d = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return '' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds());
}
function listSystemBackups() {
  const items = [];
  try {
    for (const name of fs.readdirSync(SYSTEM_BACKUP_DIR)) {
      if (!/^system-\d{8}-\d{6}$/.test(name)) continue;
      const dir = path.join(SYSTEM_BACKUP_DIR, name);
      let manifest = null;
      try { manifest = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8')); } catch { continue; }
      let dbSize = 0;
      try { dbSize = fs.statSync(path.join(dir, 'database', 'workbench.sqlite')).size; } catch {}
      let mtime = 0;
      try { mtime = fs.statSync(dir).mtimeMs; } catch {}
      items.push({ name, dir, created_at: manifest.created_at || new Date(mtime).toISOString(), reason: manifest.reason || '', db_size: dbSize, mtime, manifest });
    }
  } catch {}
  return items.sort((a, b) => b.mtime - a.mtime);
}
function readSystemBackupStatus() {
  try { return JSON.parse(fs.readFileSync(path.join(SYSTEM_BACKUP_DIR, 'last-status.json'), 'utf8')); }
  catch { return null; }
}
function pruneSystemBackups() {
  const cutoff = Date.now() - SYSTEM_BACKUP_KEEP_DAYS * 24 * 3600 * 1000;
  let removed = 0;
  for (const old of listSystemBackups()) {
    if (old.mtime >= cutoff) continue;
    try {
      fs.rmSync(old.dir, { recursive: true, force: true });
      removed += 1;
      console.log('[system-backup] expired', old.name);
    } catch (e) { console.error('[system-backup] prune', e.message); }
  }
  return removed;
}
function writeSystemBackupStatus(info) {
  try { fs.writeFileSync(path.join(SYSTEM_BACKUP_DIR, 'last-status.json'), JSON.stringify(info, null, 2)); } catch {}
}
function cleanupIncompleteSystemBackups() {
  try {
    for (const name of fs.readdirSync(SYSTEM_BACKUP_DIR)) {
      if (!/^system-\d{8}-\d{6}$/.test(name)) continue;
      const dir = path.join(SYSTEM_BACKUP_DIR, name);
      if (!fs.existsSync(path.join(dir, 'manifest.json'))) {
        try { fs.rmSync(dir, { recursive: true, force: true }); console.log('[system-backup] removed incomplete', name); } catch {}
      }
    }
  } catch {}
}
function runRsync(src, dest, linkDest) {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(src)) return resolve({ skipped: true });
    fs.mkdirSync(dest, { recursive: true });
    const args = ['-a', '--numeric-ids'];
    if (linkDest && fs.existsSync(linkDest)) args.push('--link-dest=' + linkDest);
    args.push(src.replace(/\/?$/, '/'), dest.replace(/\/?$/, '/'));
    const child = spawn('rsync', args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let err = '';
    child.stderr.on('data', (d) => { err += d.toString(); });
    child.on('error', reject);
    child.on('close', (code) => code === 0 ? resolve({ ok: true }) : reject(new Error('rsync ' + code + ': ' + err.slice(-400))));
  });
}
let systemBackupRunning = false;
async function createSystemBackup(reason = 'manual', nameOverride = '') {
  if (systemBackupRunning) return { busy: true };
  systemBackupRunning = true;
  const started = new Date();
  const name = nameOverride || ('system-' + systemStamp(started));
  const dir = path.join(SYSTEM_BACKUP_DIR, name);
  writeSystemBackupStatus({ status: 'running', name, reason, started_at: started.toISOString(), schedule: '02:00 / 14:00' });
  try {
    fs.mkdirSync(path.join(dir, 'database'), { recursive: true });
    fs.mkdirSync(path.join(dir, 'files'), { recursive: true });
    fs.mkdirSync(path.join(dir, 'config'), { recursive: true });
    try { fs.chmodSync(dir, 0o700); } catch {}
    const dbFile = path.join(dir, 'database', 'workbench.sqlite');
    db.exec("VACUUM INTO '" + dbFile.replace(/'/g, "''") + "'");
    try { fs.chmodSync(dbFile, 0o600); } catch {}
    const prev = listSystemBackups()[0] || null;
    await runRsync(path.join(DATA_DIR, 'tickets'), path.join(dir, 'files', 'tickets'), prev ? path.join(prev.dir, 'files', 'tickets') : '');
    await runRsync(path.join(DATA_DIR, 'cabinet', 'shared'), path.join(dir, 'files', 'cabinet', 'shared'), prev ? path.join(prev.dir, 'files', 'cabinet', 'shared') : '');
    await runRsync(path.join(DATA_DIR, 'journal'), path.join(dir, 'files', 'journal'), prev ? path.join(prev.dir, 'files', 'journal') : '');
    await runRsync(path.join(DATA_DIR, 'worklogs'), path.join(dir, 'files', 'worklogs'), prev ? path.join(prev.dir, 'files', 'worklogs') : '');
    try { if (fs.existsSync(CERT_DIR)) fs.cpSync(CERT_DIR, path.join(dir, 'config', 'certs'), { recursive: true }); } catch (e) { console.error('[backup] certs', e.message); }
    try { if (fs.existsSync('/etc/systemd/system/workbench.service')) fs.copyFileSync('/etc/systemd/system/workbench.service', path.join(dir, 'config', 'workbench.service')); } catch {}
    try { const pkg = path.join(__dirname, '..', 'package.json'); if (fs.existsSync(pkg)) fs.copyFileSync(pkg, path.join(dir, 'config', 'package.json')); } catch {}
    try {
      const codeRoot = path.join(__dirname, '..');
      fs.mkdirSync(path.join(dir, 'code'), { recursive: true });
      for (const part of ['server', 'public', 'scripts']) {
        const src = path.join(codeRoot, part);
        if (fs.existsSync(src)) fs.cpSync(src, path.join(dir, 'code', part), { recursive: true });
      }
      for (const file of ['package.json', 'package-lock.json']) {
        const src = path.join(codeRoot, file);
        if (fs.existsSync(src)) fs.copyFileSync(src, path.join(dir, 'code', file));
      }
    } catch (e) { console.error('[backup] code', e.message); }
    const manifest = {
      name, reason, created_at: started.toISOString(), finished_at: new Date().toISOString(),
      data_dir: DATA_DIR, database: 'database/workbench.sqlite',
      files: { tickets: 'files/tickets', cabinet: 'files/cabinet/shared', journal: 'files/journal', worklogs: 'files/worklogs' },
      config: { certs: 'config/certs', systemd: 'config/workbench.service', package: 'config/package.json' },
      code: { server: 'code/server', public: 'code/public', scripts: 'code/scripts', package: 'code/package.json', lock: 'code/package-lock.json' },
      excluded: ['Gogs 自身数据（/home/git/gogs）', '/srv/dufs 源目录', '临时目录', '备份目录自身', 'node_modules'],
      db_size: fs.statSync(dbFile).size,
    };
    fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify(manifest, null, 2));
    pruneSystemBackups();
    const info = { status: 'ok', name, reason, started_at: started.toISOString(), finished_at: new Date().toISOString(), db_size: manifest.db_size, schedule: '02:00 / 14:00' };
    writeSystemBackupStatus(info);
    console.log('[system-backup]', name, 'db', manifest.db_size, reason);
    return info;
  } catch (e) {
    const info = { status: 'error', name, reason, started_at: started.toISOString(), finished_at: new Date().toISOString(), error: e.message };
    writeSystemBackupStatus(info);
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
    console.error('[system-backup]', e);
    return info;
  } finally {
    systemBackupRunning = false;
  }
}
function startSystemBackup(reason = 'manual') {
  if (systemBackupRunning) return { started: false, busy: true };
  const name = 'system-' + systemStamp();
  createSystemBackup(reason, name);
  return { started: true, name, reason };
}
let lastScheduledBackupSlot = '';
function maybeScheduledBackup() {
  const d = new Date();
  const h = d.getHours();
  if (h !== 2 && h !== 14) return;
  const slot = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + '-' + h;
  if (slot === lastScheduledBackupSlot) return;
  lastScheduledBackupSlot = slot;
  try { createDbBackup('scheduled'); } catch (e) { console.error('[backup]', e.message); }
  startSystemBackup('scheduled');
}
setInterval(maybeScheduledBackup, 60000);
setTimeout(() => {
  if (systemBackupRunning) return;
  try {
    cleanupIncompleteSystemBackups();
    const stale = readSystemBackupStatus();
    if (stale && stale.status === 'running') writeSystemBackupStatus({ ...stale, status: 'error', error: '上次备份被服务重启中断', finished_at: new Date().toISOString() });
    const items = listBackups();
    if (!items.length || Date.now() - items[0].mtime > 12 * 3600 * 1000) createDbBackup('startup');
    const sys = listSystemBackups();
    if (!sys.length || Date.now() - sys[0].mtime > 12 * 3600 * 1000) startSystemBackup('startup');
  } catch (e) { console.error('[backup]', e.message); }
}, 8000);

const STANDARD_TEMPLATE_FIELDS = {
  workpiece_type: { key: 'workpiece_type', label: '工件名', system: true, primary: true, sortable: true, required: true },
  operation_id: { key: 'operation_id', label: '工序 ID', system: true, primary: true, sortable: true, required: true },
};
const BASE_TEMPLATE_FIELDS = [STANDARD_TEMPLATE_FIELDS.workpiece_type, STANDARD_TEMPLATE_FIELDS.operation_id];
function parseJsonObject(text) {
  try { const v = JSON.parse(text || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  catch { return {}; }
}
function parseStringArray(text) {
  try { const v = JSON.parse(text || '[]'); return Array.isArray(v) ? v.map(String).map((x) => x.trim()).filter(Boolean) : []; }
  catch { return []; }
}
function normalizeTemplateFields(input) {
  const seen = new Set();
  const fields = [];
  for (const raw of Array.isArray(input) ? input : []) {
    if (!raw || typeof raw !== 'object') continue;
    const key = String(raw.key || '');
    if (STANDARD_TEMPLATE_FIELDS[key]) {
      if (seen.has(key)) continue;
      seen.add(key);
      const std = STANDARD_TEMPLATE_FIELDS[key];
      fields.push({
        ...std,
        primary: raw.primary === undefined ? std.primary : !!raw.primary,
        sortable: raw.sortable === undefined ? std.sortable : !!raw.sortable,
        required: raw.required === undefined ? std.required : !!raw.required,
      });
      continue;
    }
    if (raw.system) continue;
    const label = String(raw.label || '').trim().slice(0, 40);
    if (!label) continue;
    let customKey = key;
    if (!/^f_[a-z0-9_]{1,24}$/.test(customKey) || seen.has(customKey)) customKey = 'f_' + crypto.randomBytes(4).toString('hex');
    seen.add(customKey);
    const primary = !!raw.primary;
    const options = [];
    if (Array.isArray(raw.options)) {
      for (const o of raw.options) {
        const value = String(o == null ? '' : o).trim().slice(0, 40);
        if (value && !options.includes(value)) options.push(value);
        if (options.length >= 50) break;
      }
    }
    fields.push({ key: customKey, label, primary, sortable: !!raw.sortable, required: primary || !!raw.required, options });
    if (fields.length >= 20) break;
  }
  return fields;
}
function parseTemplate(row) {
  if (!row) return null;
  let fields = [];
  let columnOrder = [];
  try { const v = JSON.parse(row.fields || '[]'); if (Array.isArray(v)) fields = v; } catch {}
  try { const v = JSON.parse(row.column_order || '[]'); if (Array.isArray(v)) columnOrder = v.map(String); } catch {}
  return { ...row, fields: normalizeTemplateFields(fields), column_order: columnOrder };
}
function templateById(id) {
  return parseTemplate(db.prepare('SELECT * FROM ticket_templates WHERE id = ?').get(Number(id)));
}
function templateProjectIds(templateId) {
  return db.prepare('SELECT project_id FROM ticket_template_projects WHERE template_id = ? ORDER BY project_id')
    .all(Number(templateId)).map((r) => r.project_id);
}
function templateAvailableFor(projectId, templateId) {
  return !!db.prepare('SELECT 1 FROM ticket_template_projects WHERE project_id = ? AND template_id = ?')
    .get(Number(projectId), Number(templateId));
}
function templatesForProject(projectId) {
  return db.prepare(`SELECT t.* FROM ticket_templates t
    JOIN ticket_template_projects tp ON tp.template_id = t.id
    WHERE tp.project_id = ? ORDER BY t.id`).all(Number(projectId));
}
function setTemplateProjects(templateId, projectIds) {
  db.exec('BEGIN');
  try {
    db.prepare('DELETE FROM ticket_template_projects WHERE template_id = ?').run(Number(templateId));
    const ins = db.prepare('INSERT OR IGNORE INTO ticket_template_projects (template_id, project_id) VALUES (?, ?)');
    for (const pid of projectIds) ins.run(Number(templateId), Number(pid));
    db.exec('COMMIT');
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
}
function normalizeTemplateProjectIds(raw, ownerProjectId) {
  const owner = Number(ownerProjectId);
  const ids = new Set([owner]);
  if (Array.isArray(raw)) {
    for (const x of raw) {
      const n = Number(x);
      if (Number.isInteger(n) && n > 0) ids.add(n);
    }
  }
  if (ids.size > 50) return null;
  const existing = new Set(db.prepare('SELECT id FROM projects').all().map((r) => r.id));
  if (!existing.has(owner)) return null;
  for (const id of ids) if (!existing.has(id)) return null;
  return Array.from(ids).sort((a, b) => a - b);
}
// 同一项目里不允许出现两个同名模板（共享进来的也算）
function templateNameConflictProject(name, projectIds, excludeId) {
  for (const pid of projectIds) {
    const row = db.prepare(`SELECT t.id FROM ticket_templates t
      JOIN ticket_template_projects tp ON tp.template_id = t.id
      WHERE tp.project_id = ? AND t.name = ? AND t.id <> ? LIMIT 1`).get(Number(pid), name, Number(excludeId) || 0);
    if (row) {
      const p = db.prepare('SELECT name FROM projects WHERE id = ?').get(Number(pid));
      return (p && p.name) || String(pid);
    }
  }
  return '';
}
function keyHashFor(template, values, fallback) {
  const fields = (template && template.fields ? template.fields : normalizeTemplateFields([])).filter((f) => f.primary);
  if (!fields.length) return fallback || ('u:' + crypto.randomUUID());
  const pairs = fields.map((f) => [f.key, String(values[f.key] == null ? '' : values[f.key]).trim()]);
  return crypto.createHash('sha1').update(JSON.stringify(pairs)).digest('hex');
}
function ensureDefaultTemplates() {
  const projects = db.prepare('SELECT id FROM projects ORDER BY id').all();
  for (const project of projects) {
    let row = db.prepare('SELECT * FROM ticket_templates WHERE project_id = ? ORDER BY id LIMIT 1').get(project.id);
    if (!row) {
      const r = db.prepare('INSERT INTO ticket_templates (project_id, name, description, fields, label_id, created_by, created_at) VALUES (?, ?, ?, ?, NULL, ?, ?)')
        .run(project.id, '默认模板', '工件名 + 工序 ID 作为主键', JSON.stringify(BASE_TEMPLATE_FIELDS), 'system', nowIso());
      row = db.prepare('SELECT * FROM ticket_templates WHERE id = ?').get(Number(r.lastInsertRowid));
      db.prepare('INSERT OR IGNORE INTO ticket_template_projects (template_id, project_id) VALUES (?, ?)').run(row.id, project.id);
    }
    const fallback = parseTemplate(row);
    const tickets = db.prepare('SELECT * FROM tickets WHERE project_id = ?').all(project.id);
    for (const t of tickets) {
      let tpl = templateById(t.template_id);
      if (!tpl || !templateAvailableFor(project.id, tpl.id)) tpl = fallback;
      const values = { workpiece_type: t.workpiece_type, operation_id: t.operation_id, ...parseJsonObject(t.extra_fields) };
      const hash = keyHashFor(tpl, values, t.key_hash);
      if (t.template_id !== tpl.id || !t.key_hash) {
        db.prepare("UPDATE tickets SET template_id = ?, key_hash = ?, extra_fields = COALESCE(NULLIF(extra_fields, ''), '{}') WHERE id = ?").run(tpl.id, hash, t.id);
      }
    }
  }
  try { db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_tickets_template_key ON tickets(project_id, template_id, key_hash)'); }
  catch (e) { console.error('[template-index]', e.message); }
}

function issueImages(issueId) {
  return db.prepare('SELECT id, path FROM ticket_issue_images WHERE issue_id = ? ORDER BY id').all(issueId)
    .map((i) => ({ id: i.id, url: '/media/' + i.path }));
}
function createTicketIssue(ticketId, title, username = 'system', createdAt = nowIso()) {
  const r = db.prepare('INSERT INTO ticket_issues (ticket_id, title, description, created_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(ticketId, String(title || '待判定').slice(0, 80), '', username, createdAt, createdAt);
  return db.prepare('SELECT * FROM ticket_issues WHERE id = ?').get(Number(r.lastInsertRowid));
}
function ensureTicketIssues() {
  const tickets = db.prepare('SELECT * FROM tickets').all();
  for (const t of tickets) {
    const count = db.prepare('SELECT COUNT(*) AS c FROM ticket_issues WHERE ticket_id = ?').get(t.id).c;
    if (count) continue;
    const label = t.label_id ? db.prepare('SELECT name FROM label_defs WHERE id = ?').get(t.label_id) : null;
    const issue = createTicketIssue(t.id, label ? label.name : '待判定', 'system', t.created_at || nowIso());
    if (t.label_note) db.prepare('UPDATE ticket_issues SET description = ? WHERE id = ?').run(t.label_note, issue.id);
    const imgs = db.prepare('SELECT path, created_at FROM ticket_images WHERE ticket_id = ? ORDER BY id').all(t.id);
    for (const im of imgs) db.prepare('INSERT INTO ticket_issue_images (issue_id, path, created_at) VALUES (?, ?, ?)').run(issue.id, im.path, im.created_at);
  }
}

function seed() {
  const labelCount = db.prepare('SELECT COUNT(*) AS c FROM label_defs').get().c;
  if (!labelCount) {
    const ins = db.prepare('INSERT INTO label_defs (name, color, is_default) VALUES (?, ?, ?)');
    ins.run('待判定', '#9fb2c2', 1);
    ins.run('表面划痕', '#fbbf24', 0);
    ins.run('毛刺', '#5eead4', 0);
    ins.run('尺寸超差', '#7dd3fc', 0);
    ins.run('其他', '#fb7185', 0);
  }
  const projectCount = db.prepare('SELECT COUNT(*) AS c FROM projects').get().c;
  if (!projectCount) {
    const ins = db.prepare('INSERT INTO projects (name, gogs_repo, created_at) VALUES (?, ?, ?)');
    ins.run('AIFix_3C', 'zxf/AIFix_3C', nowIso());
    ins.run('AIFix_beiqi', 'zxf/AIfix_beiqi', nowIso());
    ins.run('AIFix_Contouring', 'zxf/AIFix_Contouring', nowIso());
  }
  const memberCount = db.prepare('SELECT COUNT(*) AS c FROM project_members').get().c;
  if (!memberCount) {
    const ins = db.prepare('INSERT OR IGNORE INTO project_members (project_id, username, role, can_manage_templates) VALUES (?, ?, ?, ?)');
    const projects = db.prepare('SELECT id FROM projects ORDER BY id').all();
    for (const p of projects) ins.run(p.id, 'zxf', 'admin', 1);
  }

  ensureDefaultTemplates();
  const ticketCount = db.prepare('SELECT COUNT(*) AS c FROM tickets').get().c;
  if (!ticketCount) seedDemoTickets();

  const seedCabinetRoot = path.join(DATA_DIR, 'cabinet', 'shared');
  if (!fs.existsSync(seedCabinetRoot)) {
    fs.mkdirSync(path.join(seedCabinetRoot, '示例资料'), { recursive: true });
    fs.writeFileSync(path.join(seedCabinetRoot, '示例资料', '说明.txt'), '文件柜示例目录。\n上传的文件会保存在这里，权限由管理员在「文件柜权限」中独立分配。\n');
    fs.writeFileSync(path.join(seedCabinetRoot, '检测报告_OP30_20261201.txt'), '检测报告占位文件\n工件：49C97-20010\n工序：OP30\n');
    fs.writeFileSync(path.join(seedCabinetRoot, '工序卡_OP30.txt'), '工序卡占位文件\n');
  }
}

function svgDefect(kind, caption) {
  const grad = {
    scratch: ['#cfdae8', '#8fa3b8'],
    burr: ['#bfe6d8', '#6fa896'],
    dim: ['#c3d9ef', '#7e9fc4'],
    empty: ['#dfe6ee', '#b7c3d0'],
  }[kind] || ['#cfdae8', '#8fa3b8'];
  let art = '';
  if (kind === 'scratch') art = '<path d="M120 250 L520 200" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".95"/><path d="M150 262 L470 220" stroke="#ffffff" stroke-width="1.2" opacity=".6"/>';
  if (kind === 'burr') art = '<g fill="#ffffff" opacity=".9"><circle cx="210" cy="250" r="3"/><circle cx="235" cy="238" r="2.2"/><circle cx="262" cy="255" r="2.8"/><circle cx="290" cy="242" r="2"/><circle cx="320" cy="258" r="2.6"/><circle cx="350" cy="240" r="2.1"/><circle cx="380" cy="252" r="2.9"/><circle cx="410" cy="236" r="2.2"/><circle cx="440" cy="254" r="2.6"/></g>';
  if (kind === 'dim') art = '<g stroke="#ffffff" opacity=".9"><path d="M180 260 H460" stroke-width="2"/><path d="M180 250 V270" stroke-width="2"/><path d="M460 250 V270" stroke-width="2"/><path d="M300 210 V250" stroke-width="1.5" stroke-dasharray="5 5"/></g><text x="320" y="200" fill="#ffffff" font-size="18" text-anchor="middle" opacity=".95">8.02 mm</text>';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${grad[0]}"/><stop offset="1" stop-color="${grad[1]}"/></linearGradient>
  <radialGradient id="h" cx="30%" cy="30%" r="70%"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs>
  <rect width="640" height="420" fill="url(#g)"/><rect width="640" height="420" fill="url(#h)"/>
  ${art}
  <rect x="18" y="360" width="150" height="34" rx="8" fill="#041420" opacity=".72"/>
  <text x="34" y="383" fill="#dff6ff" font-size="16" font-family="Microsoft YaHei, sans-serif">${caption}</text>
</svg>`;
}

function seedDemoTickets() {
  const labels = Object.fromEntries(db.prepare('SELECT * FROM label_defs').all().map((l) => [l.name, l.id]));
  const projectId = db.prepare('SELECT id FROM projects ORDER BY id LIMIT 1').get().id;
  const demos = [
    ['49C97-20010', 'OP30', '表面划痕', 'scratch', '工件右侧 15mm 处有一条约 8mm 划痕，疑似夹具磕碰；已拍照留档，等待工艺确认。', '2026-12-01 12:39', 'rework_1'],
    ['49C97-20011', 'OP20', '待判定', null, '', '2026-12-01 10:12', 'rework_2'],
    ['M49C97-13613', 'OP40', '毛刺', 'burr', '倒角边缘有连续毛刺，长度约 5mm，需要二次去毛刺。', '2026-11-30 16:45', 'feedback'],
    ['49C97-20010', 'OP10', '尺寸超差', 'dim', '抽检尺寸 8.02mm，超出 8.00±0.01 的公差上限。', '2026-11-30 09:20', 'done'],
    ['49C97-20012', 'OP30', '表面划痕', 'scratch', '上表面有轻微划痕，长度约 4mm。', '2026-11-29 14:08', 'rework_3'],
    ['49C97-20013', 'OP50', '待判定', null, '', '2026-11-28 11:30', 'done'],
  ];
  const defaultTpl = templateById(db.prepare('SELECT id FROM ticket_templates WHERE project_id = ? ORDER BY id LIMIT 1').get(projectId).id);
  const insTicket = db.prepare(`INSERT INTO tickets (project_id, template_id, workpiece_type, operation_id, extra_fields, key_hash, label_id, label_note, status, created_at, last_tested_at) VALUES (?, ?, ?, ?, '{}', ?, ?, ?, ?, ?, ?)`);
  const insRun = db.prepare(`INSERT INTO runs (ticket_id, task_name, tested_at, uploaded_by, dir, created_at) VALUES (?, ?, ?, ?, ?, ?)`);
  const insImg = db.prepare(`INSERT INTO ticket_images (ticket_id, path, created_at) VALUES (?, ?, ?)`);
  for (const [wp, op, labelName, kind, note, ts, status] of demos) {
    const r = insTicket.run(projectId, defaultTpl.id, wp, op, keyHashFor(defaultTpl, { workpiece_type: wp, operation_id: op }), labels[labelName] || null, note, status, ts, ts);
    const ticketId = Number(r.lastInsertRowid);
    const runDir = `tickets/${ticketId}/runs/1`;
    fs.mkdirSync(path.join(DATA_DIR, runDir), { recursive: true });
    fs.writeFileSync(path.join(DATA_DIR, runDir, 'readme.txt'), `${wp}_${op} 示例资料\n`);
    insRun.run(ticketId, `${wp}_${op}_202612011239.zip`, ts, 'zxf', runDir, nowIso());
    if (kind) {
      const imgRel = `tickets/${ticketId}/images/${kind}.svg`;
      fs.mkdirSync(path.dirname(path.join(DATA_DIR, imgRel)), { recursive: true });
      fs.writeFileSync(path.join(DATA_DIR, imgRel), svgDefect(kind, `${op} · 加工面`));
      insImg.run(ticketId, imgRel, nowIso());
      if (kind === 'scratch') {
        const img2 = `tickets/${ticketId}/images/${kind}-2.svg`;
        fs.writeFileSync(path.join(DATA_DIR, img2), svgDefect('dim', `${op} · 局部放大`));
        insImg.run(ticketId, img2, nowIso());
      }
    }
  }
}
db.exec("UPDATE tickets SET status='rework_2' WHERE status='pending'");
db.exec("UPDATE tickets SET status='testing' WHERE status='doing'");
seed();
db.exec("INSERT OR IGNORE INTO ticket_template_projects (template_id, project_id) SELECT id, project_id FROM ticket_templates");
ensureTicketIssues();
db.exec("UPDATE tickets SET assignee = COALESCE(NULLIF(assignee,''), (SELECT pm.username FROM project_members pm WHERE pm.project_id = tickets.project_id AND pm.role = 'admin' ORDER BY pm.id LIMIT 1), '')");
db.exec("UPDATE tickets SET assignees = json_array(assignee) WHERE assignee <> '' AND (assignees IS NULL OR assignees = '' OR assignees = '[]')");
db.exec("UPDATE tickets SET assignees = '[]' WHERE assignees IS NULL OR assignees = ''");
db.exec(`UPDATE tickets SET proposer = COALESCE(NULLIF(proposer,''),
  (SELECT r.uploaded_by FROM runs r WHERE r.ticket_id = tickets.id ORDER BY r.id LIMIT 1),
  (SELECT i.created_by FROM ticket_issues i WHERE i.ticket_id = tickets.id ORDER BY i.id LIMIT 1),
  (SELECT pm.username FROM project_members pm WHERE pm.project_id = tickets.project_id AND pm.role = 'admin' ORDER BY pm.id LIMIT 1),
  assignee, '')
  WHERE proposer IS NULL OR proposer = ''`);
db.exec(`INSERT INTO ticket_status_events (ticket_id, from_status, to_status, actor, note, created_at)
  SELECT t.id, '', 'rework_2', COALESCE(NULLIF(t.proposer,''), 'system'), '历史工单', t.created_at
  FROM tickets t
  WHERE NOT EXISTS (SELECT 1 FROM ticket_status_events e WHERE e.ticket_id = t.id)`);
db.exec("UPDATE ticket_status_events SET to_status = 'rework_2' WHERE from_status = '' AND note = '历史工单'");
db.exec("UPDATE ticket_templates SET label_id = NULL");
db.exec("UPDATE ticket_templates SET description = '工件名 + 工序 ID 作为主键' WHERE name = '默认模板'");
db.exec("UPDATE project_members SET file_access=COALESCE(file_access,1), file_download=COALESCE(file_download,1), file_upload=COALESCE(file_upload, CASE WHEN role IN ('write','admin') THEN 1 ELSE 0 END), file_delete=COALESCE(file_delete, CASE WHEN role='admin' THEN 1 ELSE 0 END), can_manage_templates=COALESCE(can_manage_templates, CASE WHEN role='admin' THEN 1 ELSE 0 END)");
// 文件柜权限独立于项目：旧数据按用户合并一次，之后只由 file_permissions 控制
(function migrateCabinetPermissions() {
  const rows = db.prepare('SELECT username, MAX(file_access) AS a, MAX(file_download) AS d, MAX(file_upload) AS u, MAX(file_delete) AS x FROM project_members GROUP BY username').all();
  const ins = db.prepare('INSERT INTO file_permissions (username, file_access, file_download, file_upload, file_delete, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(username) DO NOTHING');
  for (const r of rows) ins.run(r.username, r.a ? 1 : 0, r.d ? 1 : 0, r.u ? 1 : 0, r.x ? 1 : 0, nowIso());
  const admin = process.env.ADMIN_USER || 'zxf';
  db.prepare('INSERT INTO file_permissions (username, file_access, file_download, file_upload, file_delete, updated_at) VALUES (?, 1, 1, 1, 1, ?) ON CONFLICT(username) DO UPDATE SET file_access=1, file_download=1, file_upload=1, file_delete=1, updated_at=excluded.updated_at').run(admin, nowIso());
  console.log('[file-perms] independent cabinet users:', db.prepare('SELECT COUNT(*) AS c FROM file_permissions').get().c);
})();

const app = express();
const jsonParser = express.json({ limit: '2mb' });
app.use((req, res, next) => {
  // PUT routes are raw file streams; never parse uploaded JSON files as request JSON.
  if (req.method === 'PUT') return next();
  jsonParser(req, res, next);
});

function parseCookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

function requireAuth(req, res, next) {
  const token = parseCookies(req).wb_session;
  const row = token ? db.prepare('SELECT username FROM sessions WHERE token = ?').get(token) : null;
  if (!row) return res.status(401).json({ error: '未登录' });
  req.user = row.username;
  next();
}

const defaultLabel = () => db.prepare('SELECT * FROM label_defs WHERE is_default = 1 LIMIT 1').get() || db.prepare('SELECT * FROM label_defs ORDER BY id LIMIT 1').get();

const ADMIN_USER = process.env.ADMIN_USER || 'zxf';
function isAdmin(user) { return user === ADMIN_USER; }
function sessionFor(req) {
  const token = parseCookies(req).wb_session;
  return token ? db.prepare('SELECT * FROM sessions WHERE token = ?').get(token) : null;
}
function isAdminReq(req) {
  const sess = sessionFor(req);
  return !!(sess && sess.gogs_admin) || isAdmin(req.user);
}
async function gogsAdminFetch(req, url, opts = {}) {
  const sess = sessionFor(req);
  if (!sess || !sess.gogs_cookie) {
    const e = new Error('Gogs 管理会话已失效，请重新登录');
    e.code = 'GOGS_RELOGIN';
    throw e;
  }
  const r = await fetch(url, { ...opts, headers: { ...(opts.headers || {}), Cookie: sess.gogs_cookie }, redirect: 'manual' });
  const loc = r.headers.get('location') || '';
  if (r.status === 401 || (r.status === 302 && /\/user\/login/.test(loc))) {
    const e = new Error('Gogs 管理会话已失效，请重新登录');
    e.code = 'GOGS_RELOGIN';
    throw e;
  }
  return r;
}
function sendGogsError(res, e, fallback) {
  if (e && e.code === 'GOGS_RELOGIN') return res.status(401).json({ error: e.message, code: 'gogs_relogin' });
  console.error('[gogs]', e);
  return res.status(502).json({ error: fallback });
}
function extractCsrf(html) {
  return (html.match(/name="_csrf" value="([^"]+)"/) || [])[1];
}

async function fetchGogsUsers(req) {
  const r = await gogsAdminFetch(req, GOGS_URL + '/admin/users?q=');
  if (r.status !== 200) throw new Error('无法读取 Gogs 用户列表');
  const html = await r.text();
  const body = html.slice(html.indexOf('<tbody>') + 7, html.indexOf('</tbody>'));
  const users = [];
  for (const m of body.matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
    const row = m[1];
    const id = (row.match(/<td>(\d+)<\/td>/) || [])[1];
    const username = (row.match(/<td><a href="\/[^"]*">([^<]+)<\/a><\/td>/) || [])[1];
    const email = (row.match(/class="text truncate email">([^<]+)</) || [])[1];
    const checks = (row.match(/fa-check-square-o/g) || []).length;
    const created = (row.match(/<span title="[^"]*">([^<]+)<\/span>/) || [])[1];
    if (id && username) users.push({ id: Number(id), username, email: email || '', activated: checks >= 1, admin: checks >= 2, created: created || '' });
  }
  return users;
}

async function editGogsUser(req, id, patch) {
  const page = await gogsAdminFetch(req, GOGS_URL + '/admin/users/' + id);
  if (page.status !== 200) return false;
  const html = await page.text();
  const csrf = extractCsrf(html);
  if (!csrf) return false;
  const val = (name) => { const m = html.match(new RegExp('name="' + name + '"[^>]*value="([^"]*)"')); return m ? m[1] : ''; };
  const checked = (name) => new RegExp('name="' + name + '"[^>]*checked').test(html);
  const body = new URLSearchParams({
    _csrf: csrf,
    login_type: val('login_type') || '0-0',
    login_name: val('login_name'),
    full_name: patch.full_name !== undefined ? patch.full_name : val('full_name'),
    email: patch.email !== undefined ? patch.email : val('email'),
    password: patch.password || '',
    website: val('website'),
    location: val('location'),
    max_repo_creation: val('max_repo_creation') || '-1',
  });
  const active = patch.active !== undefined ? patch.active : checked('active');
  const prohibit = patch.prohibit_login !== undefined ? patch.prohibit_login : checked('prohibit_login');
  const admin = patch.is_admin !== undefined ? patch.is_admin : checked('admin');
  const allowHook = patch.allow_git_hook !== undefined ? patch.allow_git_hook : checked('allow_git_hook');
  if (active) body.set('active', 'on');
  if (prohibit) body.set('prohibit_login', 'on');
  if (admin) body.set('admin', 'on');
  if (allowHook) body.set('allow_git_hook', 'on');
  const r = await gogsAdminFetch(req, GOGS_URL + '/admin/users/' + id, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
  return r.status === 302;
}

function parseGogsAdminRepos(html) {
  const start = html.indexOf('<tbody>');
  const end = html.indexOf('</tbody>');
  if (start < 0 || end < 0) return [];
  const body = html.slice(start + 7, end);
  const out = [];
  for (const m of body.matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
    const row = m[1];
    const owner = (row.match(/<td><a href="\/([^"\/]+)">[^<]+<\/a><\/td>/) || [])[1];
    const repo = (row.match(/<td><a href="\/[^"\/]+\/([^"\/]+)">([^<]+)<\/a><\/td>/) || []);
    if (owner && repo[1]) out.push({ owner, name: repo[2] || repo[1], full: owner + '/' + repo[1] });
  }
  return out;
}

async function syncGogsRepos(req) {
  const seen = new Set();
  const repos = [];
  for (let page = 1; page <= 10; page++) {
    const r = await gogsAdminFetch(req, GOGS_URL + '/admin/repos?page=' + page);
    if (r.status !== 200) break;
    const html = await r.text();
    const rows = parseGogsAdminRepos(html);
    if (!rows.length) break;
    let fresh = 0;
    for (const repo of rows) {
      const key = repo.full.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      repos.push(repo);
      fresh++;
    }
    if (!fresh) break;
  }
  let added = 0;
  const insProject = db.prepare('INSERT INTO projects (name, gogs_repo, created_at) VALUES (?, ?, ?)');
  const insMember = db.prepare('INSERT OR IGNORE INTO project_members (project_id, username, role, file_access, file_download, file_upload, file_delete, can_manage_templates) VALUES (?, ?, ?, 1, 1, 1, 1, 1)');
  for (const repo of repos) {
    const existing = db.prepare('SELECT id, gogs_repo FROM projects WHERE LOWER(gogs_repo) = LOWER(?)').get(repo.full);
    if (existing) {
      if (existing.gogs_repo !== repo.full) db.prepare('UPDATE projects SET gogs_repo = ? WHERE id = ?').run(repo.full, existing.id);
      continue;
    }
    const projectId = Number(insProject.run(repo.name, repo.full, nowIso()).lastInsertRowid);
    insMember.run(projectId, req.user, 'admin');
    createDefaultTemplate(projectId, req.user);
    added++;
  }
  return { added, total: db.prepare('SELECT COUNT(*) AS c FROM projects').get().c, repos: repos.length };
}

let lastRepoSyncAt = 0;
let repoSyncInflight = null;
function syncGogsReposThrottled(req) {
  if (Date.now() - lastRepoSyncAt < 60000) return Promise.resolve({ skipped: true });
  if (repoSyncInflight) return repoSyncInflight;
  repoSyncInflight = syncGogsRepos(req).finally(() => {
    lastRepoSyncAt = Date.now();
    repoSyncInflight = null;
  });
  return repoSyncInflight;
}

function parseGogsCollaborators(html) {
  const marker = 'ui attached segment collaborator list';
  const start = html.indexOf(marker);
  if (start < 0) return [];
  const end = html.indexOf('id="repo-collab-form"', start);
  const chunk = html.slice(start, end > start ? end : html.length);
  const out = [];
  const seen = new Set();
  for (const block of chunk.split('<div class="item ui grid">').slice(1)) {
    const um = block.match(/<div class="ui five wide column">[\s\S]*?<a href="\/([^"\/]+)"/);
    if (!um) continue;
    const username = decodeURIComponent(um[1]);
    if (!username || seen.has(username)) continue;
    seen.add(username);
    const mm = block.match(/<div class="text">\s*(Admin|Write|Read)\s*<\/div>/);
    const mode = mm ? mm[1] : 'Read';
    out.push({ username, role: mode === 'Admin' ? 'admin' : mode === 'Write' ? 'write' : 'read' });
  }
  return out;
}

async function fetchGogsCollaboratorHtml(req, repo) {
  const cookies = [];
  const own = req && sessionFor(req) ? sessionFor(req).gogs_cookie : '';
  if (own) cookies.push(own);
  const admin = db.prepare("SELECT gogs_cookie FROM sessions WHERE gogs_admin = 1 AND gogs_cookie <> '' ORDER BY created_at DESC LIMIT 1").get();
  if (admin && admin.gogs_cookie && !cookies.includes(admin.gogs_cookie)) cookies.push(admin.gogs_cookie);
  const path = String(repo || '').split('/').map(encodeURIComponent).join('/');
  if (!path) return null;
  for (const cookie of cookies) {
    try {
      const r = await fetch(`${GOGS_URL}/${path}/settings/collaboration`, { headers: { Cookie: cookie }, redirect: 'manual' });
      if (r.status === 200) return await r.text();
    } catch {}
  }
  return null;
}

const collabSyncAt = new Map();
const collabSyncInflight = new Map();
async function syncGogsCollaborators(projectId, req, force = false) {
  const project = db.prepare('SELECT id, gogs_repo FROM projects WHERE id = ?').get(projectId);
  if (!project || !project.gogs_repo) return { skipped: true };
  const last = collabSyncAt.get(projectId) || 0;
  if (!force && Date.now() - last < 60000) return { skipped: true };
  if (collabSyncInflight.has(projectId)) return collabSyncInflight.get(projectId);
  const task = (async () => {
    let added = 0;
    let updated = 0;
    const owner = String(project.gogs_repo).split('/')[0];
    if (owner) {
      const existingOwner = db.prepare('SELECT role FROM project_members WHERE project_id = ? AND username = ?').get(projectId, owner);
      if (!existingOwner) {
        db.prepare('INSERT INTO project_members (project_id, username, role, file_access, file_download, file_upload, file_delete, can_manage_templates) VALUES (?, ?, ?, 1, 1, 1, 1, 1)').run(projectId, owner, 'admin');
        added++;
      } else if (existingOwner.role !== 'admin') {
        db.prepare('UPDATE project_members SET role = ? WHERE project_id = ? AND username = ?').run('admin', projectId, owner);
        updated++;
      }
    }
    const html = await fetchGogsCollaboratorHtml(req, project.gogs_repo);
    if (!html) {
      collabSyncAt.set(projectId, Date.now());
      return { added, updated, skipped: true };
    }
    const collaborators = parseGogsCollaborators(html);
    for (const c of collaborators) {
      const existing = db.prepare('SELECT role FROM project_members WHERE project_id = ? AND username = ?').get(projectId, c.username);
      if (!existing) {
        // Gogs only supplies the people; workbench admin assigns roles/template permissions.
        db.prepare('INSERT INTO project_members (project_id, username, role, file_access, file_download, file_upload, file_delete, can_manage_templates) VALUES (?, ?, ?, 1, 1, 0, 0, 0)')
          .run(projectId, c.username, 'read');
        added++;
      }
    }
    collabSyncAt.set(projectId, Date.now());
    if (added || updated) console.log('[collab-sync] project', projectId, 'added', added, 'updated', updated);
    return { added, updated };
  })().catch((e) => {
    console.error('[collab-sync]', projectId, e.message);
    return { error: e.message };
  }).finally(() => {
    collabSyncInflight.delete(projectId);
  });
  collabSyncInflight.set(projectId, task);
  return task;
}

function roleFor(projectId, user) {
  if (isAdmin(user)) return 'admin';
  const row = db.prepare('SELECT role FROM project_members WHERE project_id = ? AND username = ?').get(projectId, user);
  return row ? row.role : null;
}
function projectActive(projectId) {
  const row = db.prepare('SELECT enabled FROM projects WHERE id = ?').get(projectId);
  return !!row && row.enabled !== 0;
}
function canRead(projectId, user) { return ['read', 'write', 'admin'].includes(roleFor(projectId, user)); }
function canWrite(projectId, user) { return ['write', 'admin'].includes(roleFor(projectId, user)); }
const STATUS_LABELS = { rework_1: '待修改 · 一级', rework_2: '待修改 · 二级', rework_3: '待修改 · 三级', testing: '待测试', feedback: '工艺已反馈', done: '已完成' };
function isProjectAdminUser(projectId, user) { return roleFor(projectId, user) === 'admin'; }
function projectMemberExists(projectId, username) {
  return !!db.prepare('SELECT username FROM project_members WHERE project_id = ? AND username = ?').get(projectId, username);
}
function projectMemberUsernames(projectId) {
  return db.prepare('SELECT username FROM project_members WHERE project_id = ?').all(projectId).map((r) => r.username);
}

// —— 个人日志权限：作者本人读写；被分享者只读；管理员不特权 ——
function journalParseShared(row) {
  try { const v = JSON.parse(row.shared_to || '[]'); return Array.isArray(v) ? v.filter(Boolean) : []; } catch { return []; }
}
function journalView(row, user) {
  return {
    id: row.id, username: row.username, title: row.title || '',
    content: row.content || '', shared_to: journalParseShared(row),
    pinned: !!row.pinned, created_at: row.created_at, updated_at: row.updated_at,
    deleted_at: row.deleted_at || null,
    mine: row.username === user,
    images: db.prepare('SELECT path FROM journal_files WHERE entry_id = ?').all(row.id).map((f) => '/media/' + f.path),
  };
}
function journalCanRead(row, user) {
  return row.username === user || journalParseShared(row).includes(user);
}
function journalCanWrite(row, user) {
  return row.username === user;
}
function journalLoad(id) {
  return db.prepare('SELECT * FROM journal_entries WHERE id = ?').get(Number(id));
}
function journalHardDelete(id) {
  const files = db.prepare('SELECT path FROM journal_files WHERE entry_id = ?').all(id);
  for (const f of files) { try { fs.rmSync(path.join(DATA_DIR, f.path), { force: true }); } catch {} }
  const dir = path.join(DATA_DIR, 'journal', String(id));
  try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
  db.prepare('DELETE FROM journal_files WHERE entry_id = ?').run(id);
  db.prepare('DELETE FROM journal_entries WHERE id = ?').run(id);
}
function journalValidShared(projectless, list) {
  // 分享目标必须是已知用户（knownUsernames），排除自己
  const known = new Set(knownUsernames());
  const out = [];
  for (const u of Array.isArray(list) ? list : []) {
    const v = String(u || '').trim();
    if (v && v !== projectless && known.has(v) && !out.includes(v)) out.push(v);
  }
  return out.slice(0, 30);
}
function resolveFlowUser(projectId, requested, templateDefault, fallback) {
  if (requested && projectMemberExists(projectId, requested)) return requested;
  if (templateDefault && projectMemberExists(projectId, templateDefault)) return templateDefault;
  return fallback;
}
function ticketAssigneeList(row) {
  const list = [];
  const push = (u) => { const v = String(u || '').trim(); if (v && !list.includes(v)) list.push(v); };
  push(row.assignee);
  for (const u of parseStringArray(row.assignees)) push(u);
  return list;
}
function statusTransitionError(row, user, target) {
  const from = String(row.status || '');
  if (from === target) return null;
  const fromKind = from.startsWith('rework') ? 'rework' : from;
  const toKind = target.startsWith('rework') ? 'rework' : target;
  const assignee = row.assignee || '';
  const proposer = row.proposer || '';
  if (fromKind === 'rework' && (toKind === 'testing' || toKind === 'feedback')) {
    const owners = ticketAssigneeList(row);
    if (!owners.length) return '工单还没有指派人，无法提交';
    if (!proposer) return '工单还没有提出人，无法提交';
    // 工艺 + 开发者混合指派：必须先工艺已反馈，再开发者提交待测试
    const mixed = owners.some((u) => userRoleOf(u) === 'craft') && owners.some((u) => userRoleOf(u) !== 'craft');
    const role = userRoleOf(user);
    const isPrimary = assignee === user;
    if (mixed) {
      if (toKind === 'testing') return '工艺尚未反馈：请等待工艺提交「工艺已反馈」后再提交待测试';
      if (role !== 'craft') return '混合指派工单需由工艺成员提交「工艺已反馈」';
      return null;
    }
    if (toKind === 'feedback' && role !== 'craft') return '只有工艺可以提交工艺已反馈';
    if (toKind === 'testing' && (role === 'craft' || (role !== 'tester' && !isPrimary))) return role === 'craft' ? '工艺角色请提交「工艺已反馈」' : '只有测试者或主负责人可以提交待测试';
    return null;
  }
  if (fromKind === 'feedback' && toKind === 'testing') {
    const owners = ticketAssigneeList(row);
    const mixed = owners.some((u) => userRoleOf(u) === 'craft') && owners.some((u) => userRoleOf(u) !== 'craft');
    if (!mixed) return '工艺已反馈后由提出人验收，无需提交待测试';
    if (!owners.includes(user)) return '只有指派成员可以提交待测试';
    if (userRoleOf(user) === 'craft') return '工艺无需提交待测试，请由开发者提交';
    return null;
  }
  if ((fromKind === 'testing' || fromKind === 'feedback') && toKind === 'done') {
    if (!proposer) return '工单还没有提出人，无法验收';
    if (proposer !== user) return '只有工单提出人可以验收通过';
    return null;
  }
  if ((fromKind === 'testing' || fromKind === 'feedback') && toKind === 'rework') {
    if (!proposer) return '工单还没有提出人，无法退回';
    if (proposer !== user) return '只有工单提出人可以退回修改';
    return null;
  }
  if (fromKind === 'done' && toKind === 'rework') {
    if (!proposer) return '工单还没有提出人，无法重新打开';
    if (proposer !== user) return '只有工单提出人可以重新打开已完成的工单';
    return null;
  }
  if (fromKind === 'rework' && toKind === 'rework') {
    if (!ticketAssigneeList(row).includes(user) && proposer !== user) return '只有提出人或负责人可以调整待修改等级';
    return null;
  }
  return '不允许从「' + (STATUS_LABELS[from] || from) + '」流转到「' + (STATUS_LABELS[target] || target) + '」';
}
function canManageTemplates(req, projectId) {
  if (isAdminReq(req)) return true;
  const row = db.prepare('SELECT role, can_manage_templates FROM project_members WHERE project_id = ? AND username = ?').get(projectId, req.user);
  return !!(row && (row.role === 'admin' || row.can_manage_templates));
}
function createDefaultTemplate(projectId, username = 'system') {
  const r = db.prepare('INSERT INTO ticket_templates (project_id, name, description, fields, label_id, created_by, created_at) VALUES (?, ?, ?, ?, NULL, ?, ?)')
    .run(projectId, '默认模板', '工件名 + 工序 ID 作为主键', JSON.stringify(BASE_TEMPLATE_FIELDS), username, nowIso());
  const tpl = templateById(Number(r.lastInsertRowid));
  db.prepare('INSERT OR IGNORE INTO ticket_template_projects (template_id, project_id) VALUES (?, ?)').run(tpl.id, projectId);
  return tpl;
}
function filePermsFor(req) {
  if (isAdminReq(req)) return { access: 1, download: 1, upload: 1, delete: 1 };
  const row = db.prepare('SELECT file_access, file_download, file_upload, file_delete FROM file_permissions WHERE username = ?').get(req.user);
  if (!row) return { access: 0, download: 0, upload: 0, delete: 0 };
  return {
    access: row.file_access ? 1 : 0,
    download: row.file_download ? 1 : 0,
    upload: row.file_upload ? 1 : 0,
    delete: row.file_delete ? 1 : 0,
  };
}
const eventClients = new Map();
function auditLog(req, action, { projectId = null, filePath = null, size = null, detail = null } = {}) {
  try {
    db.prepare('INSERT INTO audit_logs (ts, username, project_id, action, path, size, detail) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(nowIso(), req.user || 'unknown', projectId, action, filePath, size, detail);
  } catch (e) { console.error('[audit]', e.message); }
  if (/^(ticket|issue|permission|project)\./.test(action)) broadcastTodos();
}
function projectIdOfTicket(id) {
  const row = db.prepare('SELECT project_id FROM tickets WHERE id = ?').get(id);
  return row ? row.project_id : null;
}
function deny(res, msg = '没有权限') { return res.status(403).json({ error: msg }); }

function isDateStr(value) {
  const s = String(value || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(s + 'T00:00:00Z');
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}
function localToday() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
const WORKLOG_MAX_IMAGES = 9;
const WORKLOG_MAX_IMAGE_BYTES = 15 * 1024 * 1024;
const WORKLOG_IMAGE_RE = /^worklogs\/(\d+)\/[\w.\-\u4e00-\u9fa5]+$/;
// 日志内容：兼容旧版字符串数组；新版每项 { text, ticket_id }
function parseWorklogContent(raw) {
  let arr = [];
  try { arr = JSON.parse(raw || '[]'); } catch {}
  if (!Array.isArray(arr)) return [];
  const out = [];
  for (const item of arr) {
    if (typeof item === 'string') {
      const text = item.trim().slice(0, 300);
      if (text) out.push({ text, ticket_id: null });
      continue;
    }
    if (!item || typeof item !== 'object') continue;
    const text = String(item.text == null ? '' : item.text).trim().slice(0, 300);
    const ticketId = Number(item.ticket_id) || 0;
    if (!text && !ticketId) continue;
    out.push({ text, ticket_id: ticketId || null });
    if (out.length >= 50) break;
  }
  return out;
}
function ticketKeyLabel(row, tplArg) {
  const tpl = tplArg || templateById(row.template_id);
  const values = { workpiece_type: row.workpiece_type || '', operation_id: row.operation_id || '', ...parseJsonObject(row.extra_fields) };
  const parts = (tpl && tpl.fields ? tpl.fields : []).filter((f) => f.primary)
    .map((f) => String(values[f.key] == null ? '' : values[f.key]).trim()).filter(Boolean);
  if (!parts.length) {
    for (const v of [row.workpiece_type, row.operation_id]) if (v) parts.push(String(v));
  }
  return parts.join(' · ') || ('#T-' + String(row.id).padStart(3, '0'));
}
function worklogTicketBriefMap(projectId, ids) {
  const list = Array.from(new Set((ids || []).map(Number).filter((n) => Number.isInteger(n) && n > 0)));
  const map = new Map();
  if (!list.length) return map;
  const tplMap = new Map(db.prepare('SELECT * FROM ticket_templates').all().map((row) => [row.id, parseTemplate(row)]));
  const rows = [];
  // 分块查询，避免工单很多时 SQLite 变量数超限
  for (let i = 0; i < list.length; i += 400) {
    const chunk = list.slice(i, i + 400);
    const placeholders = chunk.map(() => '?').join(',');
    rows.push(...db.prepare(`SELECT id, project_id, template_id, workpiece_type, operation_id, extra_fields, status, assignee, assignees, last_tested_at
      FROM tickets WHERE project_id = ? AND id IN (${placeholders})`).all(Number(projectId), ...chunk));
  }
  for (const row of rows) {
    const tpl = tplMap.get(row.template_id) || null;
    map.set(row.id, {
      id: row.id,
      project_id: row.project_id,
      template_id: row.template_id,
      template_name: tpl ? tpl.name : '',
      label: ticketKeyLabel(row, tpl),
      status: row.status,
      status_label: STATUS_LABELS[row.status] || row.status,
      assignee: row.assignee || '',
      assignees: parseStringArray(row.assignees),
      last_tested_at: row.last_tested_at || '',
    });
  }
  return map;
}
function worklogView(row, ticketMap, parsedContent) {
  const items = parsedContent || parseWorklogContent(row.content);
  const content = items.map((item) => ({
    text: item.text || '',
    ticket_id: item.ticket_id || null,
    ticket: item.ticket_id && ticketMap ? (ticketMap.get(Number(item.ticket_id)) || null) : null,
  }));
  if (!ticketMap) {
    const map = worklogTicketBriefMap(row.project_id, content.map((x) => x.ticket_id).filter(Boolean));
    for (const item of content) item.ticket = item.ticket_id ? (map.get(Number(item.ticket_id)) || null) : null;
  }
  return {
    id: row.id,
    project_id: row.project_id,
    username: row.username,
    date: row.log_date,
    content,
    images: parseStringArray(row.images).map((p) => ({ path: p, url: '/media/' + p })),
    created_by: row.created_by || '',
    updated_by: row.updated_by || '',
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}
// 本人填写需项目可编辑；代填他人需项目管理员（系统管理员对所有项目都是 admin 角色）
function worklogCanWriteFor(projectId, targetUser, actor) {
  if (targetUser === actor) return canWrite(projectId, actor);
  return isProjectAdminUser(projectId, actor);
}
function normalizeWorklogInput(body, projectId) {
  const username = String((body && body.username) || '').trim();
  if (!username) return { error: '请选择日志归属人' };
  if (!projectMemberExists(projectId, username)) return { error: '该成员不在项目中' };
  const date = String((body && body.date) || '').trim();
  if (!isDateStr(date)) return { error: '日期格式应为 YYYY-MM-DD' };
  if (date > localToday()) return { error: '日志日期不能晚于今天' };
  const content = [];
  const pushLine = (text, ticketId) => {
    const t = String(text == null ? '' : text).trim().slice(0, 300);
    const tid = Number(ticketId) || 0;
    if (!t && !tid) return null;
    if (tid && !db.prepare('SELECT id FROM tickets WHERE id = ? AND project_id = ?').get(tid, projectId)) {
      return { error: '关联的工单不存在或不属于当前项目' };
    }
    content.push({ text: t, ticket_id: tid || null });
    return null;
  };
  const raw = body.content;
  if (Array.isArray(raw)) {
    for (const item of raw) {
      let err = null;
      if (item && typeof item === 'object') err = pushLine(item.text, item.ticket_id);
      else err = pushLine(item, 0);
      if (err) return err;
      if (content.length >= 50) break;
    }
  } else if (typeof raw === 'string') {
    for (const line of raw.split(/\r?\n/)) {
      const err = pushLine(line, 0);
      if (err) return err;
      if (content.length >= 50) break;
    }
  }
  const images = [];
  if (Array.isArray(body.images)) {
    for (const item of body.images) {
      const rel = String(item == null ? '' : item).trim();
      if (!rel || images.includes(rel)) continue;
      // 只接受本项目日志目录下、真实存在的文件，防止引用别的项目或目录穿越
      const m = WORKLOG_IMAGE_RE.exec(rel);
      let isFile = false;
      if (m && Number(m[1]) === projectId && !rel.includes('..')) {
        try { isFile = fs.statSync(path.join(DATA_DIR, rel)).isFile(); } catch {}
      }
      if (!isFile) return { error: '日志图片不存在或不属于当前项目' };
      images.push(rel);
      if (images.length >= WORKLOG_MAX_IMAGES) break;
    }
  }
  if (!content.length && !images.length) return { error: '请至少填写一条工作内容或一张图片' };
  return { username, date, content: JSON.stringify(content), images: JSON.stringify(images) };
}
function worklogRemoveImages(relPaths) {
  for (const rel of relPaths) {
    try { fs.unlinkSync(path.join(DATA_DIR, rel)); } catch {}
  }
}

// 记录工单最后一次编辑时间（字段/状态/指派/说明/图片/上传等）
function touchTicket(id, at) {
  try { db.prepare('UPDATE tickets SET updated_at = ? WHERE id = ?').run(at || nowIso(), Number(id)); } catch {}
}

// 每个工单只保留最新 N 份测试结果（默认 3），旧的连同解压目录一起删除，省磁盘。
const RUN_KEEP_LIMIT = Math.max(1, Number(process.env.RUN_KEEP_LIMIT || 3));
function pruneTicketRuns(ticketId) {
  try {
    const rows = db.prepare('SELECT id, dir, tested_at FROM runs WHERE ticket_id = ? ORDER BY tested_at DESC, id DESC').all(Number(ticketId));
    const extra = rows.slice(RUN_KEEP_LIMIT);
    if (!extra.length) return { deleted: 0 };
    for (const row of extra) {
      const rel = String(row.dir || '');
      if (rel.startsWith('tickets/' + ticketId + '/runs/')) {
        try { fs.rmSync(path.join(DATA_DIR, rel), { recursive: true, force: true }); }
        catch (e) { console.error('[runs prune] rm', e.message); }
      }
      db.prepare('DELETE FROM runs WHERE id = ?').run(row.id);
    }
    const latest = rows[0];
    db.prepare('UPDATE tickets SET last_tested_at = ? WHERE id = ?').run(latest ? latest.tested_at : null, Number(ticketId));
    return { deleted: extra.length };
  } catch (e) {
    console.error('[runs prune]', e.message);
    return { deleted: 0 };
  }
}

function ticketView(row) {
  const label = row.label_id ? db.prepare('SELECT * FROM label_defs WHERE id = ?').get(row.label_id) : null;
  const lbl = label || defaultLabel();
  const issues = db.prepare('SELECT * FROM ticket_issues WHERE ticket_id = ? ORDER BY id').all(row.id)
    .map((i) => ({ ...i, images: issueImages(i.id) }));
  let images = issues.flatMap((i) => i.images.map((img) => ({ ...img, issue_id: i.id, issue_title: i.title })));
  if (!images.length) images = db.prepare('SELECT id, path FROM ticket_images WHERE ticket_id = ? ORDER BY id').all(row.id).map((i) => ({ id: i.id, url: '/media/' + i.path }));
  const latestIssue = issues.length ? issues[issues.length - 1] : null;
  const runs = db.prepare('SELECT * FROM runs WHERE ticket_id = ? ORDER BY tested_at DESC, id DESC').all(row.id);
  const status_history = db.prepare('SELECT id, from_status, to_status, actor, note, created_at FROM ticket_status_events WHERE ticket_id = ? ORDER BY id DESC LIMIT 30').all(row.id);
  const extra_fields = parseJsonObject(row.extra_fields);
  const assignees = parseStringArray(row.assignees);
  if (row.assignee && !assignees.includes(row.assignee)) assignees.unshift(row.assignee);
  const template = templateById(row.template_id);
  // 编辑时间：任务包上传、文字说明、状态变更（含字段/指派等 touch）里的最新时间
  const lastRunAt = (db.prepare('SELECT MAX(created_at) AS c FROM runs WHERE ticket_id = ?').get(row.id) || {}).c || '';
  const lastIssueAt = (db.prepare('SELECT MAX(updated_at) AS c FROM ticket_issues WHERE ticket_id = ?').get(row.id) || {}).c || '';
  const lastEventAt = (db.prepare('SELECT MAX(created_at) AS c FROM ticket_status_events WHERE ticket_id = ?').get(row.id) || {}).c || '';
  const updatedCandidates = [row.updated_at, lastRunAt, lastIssueAt, lastEventAt, row.created_at]
    .filter(Boolean)
    .sort((x, y) => (new Date(y).getTime() || 0) - (new Date(x).getTime() || 0));
  const updatedAt = updatedCandidates[0] || row.created_at || '';
  const doneMap = parseJsonObject(row.assignee_done);
  const ownerList = ticketAssigneeList(row);
  const doneCount = ownerList.filter((u) => doneMap[u]).length;
  return {
    id: row.id, project_id: row.project_id,
    template_id: row.template_id,
    template_name: template ? template.name : '',
    template: template ? { id: template.id, name: template.name, fields: template.fields } : null,
    workpiece_type: row.workpiece_type, operation_id: row.operation_id,
    extra_fields,
    values: { workpiece_type: row.workpiece_type, operation_id: row.operation_id, ...extra_fields },
    status: row.status, created_at: row.created_at, last_tested_at: row.last_tested_at,
    updated_at: updatedAt,
    label: lbl ? { id: lbl.id, name: lbl.name, color: lbl.color } : null,
    label_note: row.label_note || '',
    assignee: row.assignee || '',
    assignees,
    assignee_roles: Object.fromEntries(assignees.map((u) => [u, userRoleOf(u)])),
    proposer: row.proposer || '',
    assignee_done: doneMap,
    assignee_total: ownerList.length,
    assignee_done_count: doneCount,
    status_history,
    issues,
    issue_count: issues.length,
    latest_issue: latestIssue,
    images,
    runs: runs.map((r) => ({ id: r.id, task_name: r.task_name, tested_at: r.tested_at, uploaded_by: r.uploaded_by })),
  };
}

function pushUserEvent(username, eventName = 'notification', data = {}) {
  const set = eventClients.get(username);
  if (!set) return;
  const payload = 'event: ' + eventName + '\ndata: ' + JSON.stringify(data || {}) + '\n\n';
  for (const res of [...set]) {
    try { res.write(payload); }
    catch { set.delete(res); }
  }
  if (!set.size) eventClients.delete(username);
}
function broadcastEvent(eventName = 'todos', data = {}) {
  const payload = 'event: ' + eventName + '\ndata: ' + JSON.stringify(data || {}) + '\n\n';
  for (const [username, set] of [...eventClients.entries()]) {
    for (const res of [...set]) {
      try { res.write(payload); }
      catch { set.delete(res); }
    }
    if (!set.size) eventClients.delete(username);
  }
}
function broadcastTodos() { broadcastEvent('todos'); }
function normalizeDisplayName(value) {
  return String(value || '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40);
}
function displayNamesMap() {
  const out = {};
  for (const row of db.prepare('SELECT username, display_name FROM user_names').all()) {
    if (row.display_name && !['__proto__', 'constructor', 'prototype'].includes(row.username)) out[row.username] = row.display_name;
  }
  return out;
}
function displayNameFor(username) {
  if (!username) return '';
  const row = db.prepare('SELECT display_name FROM user_names WHERE username = ?').get(username);
  return row && row.display_name ? row.display_name : username;
}
function saveDisplayName(username, value, actor) {
  const clean = normalizeDisplayName(value);
  if (clean) {
    db.prepare('INSERT INTO user_names (username, display_name, updated_by, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(username) DO UPDATE SET display_name = excluded.display_name, updated_by = excluded.updated_by, updated_at = excluded.updated_at')
      .run(username, clean, actor || '', nowIso());
  } else {
    db.prepare('DELETE FROM user_names WHERE username = ?').run(username);
  }
  return clean;
}
function notifyUser(username, ticketId, projectId, actor, type, body) {
  if (!username || username === actor) return;
  const now = nowIso();
  const ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(ticketId);
  const project = db.prepare('SELECT name FROM projects WHERE id = ?').get(projectId);
  const actorName = displayNameFor(actor);
  let shownBody = body || '';
  if (actor && actorName !== actor && shownBody.startsWith(actor + ' ')) shownBody = actorName + shownBody.slice(actor.length);
  const r = upsertTicketMessage({
    username, category: 'ticket', actor, type: type || '',
    title: (project ? project.name : '工单') + ' · #T-' + String(ticketId).padStart(3, '0'),
    body: shownBody, target_type: 'ticket', target_id: String(ticketId),
    path: ticket ? ticketPath(ticket) : '', project_id: projectId, ticket_id: ticketId,
    created_at: now, source_key: 'ticket:' + ticketId + ':' + (type || '') + ':' + username,
  });
  const message = r && r.lastInsertRowid ? messageById(Number(r.lastInsertRowid), username) : null;
  pushUserEvent(username, 'message', { category: 'ticket', message: message || null });
}
function ticketPath(ticket) {
  if (!ticket) return '';
  const tpl = templateById(ticket.template_id);
  const values = { workpiece_type: ticket.workpiece_type, operation_id: ticket.operation_id, ...parseJsonObject(ticket.extra_fields) };
  return (tpl ? tpl.fields : []).map((f) => values[f.key]).filter(Boolean).slice(0, 2).join(' · ');
}
function notificationView(row) {
  const ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(row.ticket_id);
  if (!ticket) return null;
  const project = db.prepare('SELECT name FROM projects WHERE id = ?').get(row.project_id);
  const tpl = templateById(ticket.template_id);
  return {
    id: row.id, ticket_id: row.ticket_id, project_id: row.project_id,
    project_name: project ? project.name : '',
    title: (project ? project.name : '工单') + ' · #T-' + String(ticket.id).padStart(3, '0'),
    path: ticketPath(ticket), template_name: tpl ? tpl.name : '',
    status: ticket.status, assignee: ticket.assignee || '', proposer: ticket.proposer || '',
    type: row.type, actor: row.actor || '', body: row.body || '',
    read_at: row.read_at, updated_at: row.updated_at,
  };
}

// 文件柜通知收件人：只有拥有文件柜访问权限的用户 + 管理员（避免把文件名/路径发给无权用户）
function fileNotifyRecipients() {
  const rows = db.prepare('SELECT username FROM file_permissions WHERE file_access = 1').all();
  const names = new Set(rows.map((r) => String(r.username || '').trim()).filter(Boolean));
  names.add(ADMIN_USER);
  return [...names];
}
function knownUsernames() {
  const rows = db.prepare(`
    SELECT username FROM file_permissions
    UNION SELECT username FROM project_members
    UNION SELECT username FROM sessions
  `).all();
  const names = new Set(rows.map((r) => String(r.username || '').trim()).filter(Boolean));
  names.add(ADMIN_USER);
  return [...names];
}
function insertMessage(m) {
  return db.prepare(`INSERT OR IGNORE INTO messages
    (username, category, actor, title, body, target_type, target_id, path, project_id, ticket_id, is_dir, type, created_at, read_at, source_key)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
    m.username, m.category || 'system', m.actor || '', m.title || '', m.body || '',
    m.target_type || '', m.target_id || '', m.path || '', m.project_id ?? null, m.ticket_id ?? null,
    m.is_dir ? 1 : 0, m.type || '', m.created_at || nowIso(), m.read_at || null, m.source_key || null
  );
}
function messageById(id, username) {
  return db.prepare(`SELECT id, category, actor, title, body, target_type, target_id, path, project_id, ticket_id, is_dir, type, created_at, read_at
    FROM messages WHERE id = ? AND username = ?`).get(id, username);
}
function ticketRecipients(row) {
  const list = [];
  const push = (u) => { const v = String(u || '').trim(); if (v && !list.includes(v)) list.push(v); };
  if (row) {
    push(row.assignee);
    for (const u of parseStringArray(row.assignees)) push(u);
    push(row.proposer);
  }
  return list;
}
// 同一工单 + 同一类型 + 同一用户只保留一条消息，重复事件更新内容并重新置为未读
function upsertTicketMessage(m) {
  const existing = m.source_key ? db.prepare('SELECT id FROM messages WHERE source_key = ?').get(m.source_key) : null;
  if (existing) {
    db.prepare(`UPDATE messages SET actor = ?, title = ?, body = ?, path = ?, project_id = ?, ticket_id = ?, type = ?, created_at = ?, read_at = NULL
      WHERE id = ?`).run(
      m.actor || '', m.title || '', m.body || '', m.path || '', m.project_id ?? null, m.ticket_id ?? null,
      m.type || '', m.created_at || nowIso(), existing.id
    );
    return { lastInsertRowid: existing.id, updated: true };
  }
  return insertMessage(m);
}
function deleteTicketMessages(username, ticketId, keepTypes) {
  const keep = (keepTypes || []).filter(Boolean);
  if (keep.length) {
    const marks = keep.map(() => '?').join(',');
    db.prepare(`DELETE FROM messages WHERE username = ? AND ticket_id = ? AND (type = '' OR type NOT IN (${marks}))`).run(username, ticketId, ...keep);
  } else {
    db.prepare('DELETE FROM messages WHERE username = ? AND ticket_id = ?').run(username, ticketId);
  }
}
// 状态收敛：旧「待查看」统一并入「工艺已反馈」（仅处理历史的 viewing 行）
(function migrateFeedbackStatus() {
  const legacy = db.prepare("SELECT id, project_id, proposer, status FROM tickets WHERE status = 'viewing'").all();
  if (!legacy.length) return;
  const upd = db.prepare("UPDATE tickets SET status = 'feedback' WHERE id = ?");
  const insEvent = db.prepare("INSERT INTO ticket_status_events (ticket_id, from_status, to_status, actor, note, created_at) VALUES (?, ?, 'feedback', 'system', ?, ?)");
  const now = nowIso();
  for (const t of legacy) {
    upd.run(t.id);
    insEvent.run(t.id, t.status, '状态同步：待查看 → 工艺已反馈', now);
    if (t.proposer) notifyUser(t.proposer, t.id, t.project_id, 'system', 'feedback', '工艺已反馈，请验收');
  }
  console.log('[status] synced legacy viewing -> feedback:', legacy.length);
})();
function announcementMessageRow(username, announcement) {
  if (!announcement) return null;
  const sourceKey = 'announcement:' + announcement.id + ':' + username;
  let row = db.prepare('SELECT id, read_at, created_at FROM messages WHERE username = ? AND source_key = ?').get(username, sourceKey);
  if (row) return row;
  insertMessage({
    username, category: 'announcement', actor: announcement.created_by || '',
    title: '系统公告 · ' + announcement.title, body: announcement.body || '',
    target_type: 'announcement', target_id: String(announcement.id),
    created_at: announcement.created_at || nowIso(), source_key: sourceKey,
  });
  return db.prepare('SELECT id, read_at, created_at FROM messages WHERE username = ? AND source_key = ?').get(username, sourceKey);
}
function announcementView(username, row) {
  if (!row) return null;
  const msg = announcementMessageRow(username, row);
  return { ...row, message_id: msg ? msg.id : null, read: !!(msg && msg.read_at) };
}
function migrateAnnouncementMessages() {
  const users = knownUsernames();
  for (const a of db.prepare('SELECT * FROM announcements').all()) {
    for (const username of users) {
      const sourceKey = 'announcement:' + a.id + ':' + username;
      if (db.prepare('SELECT 1 FROM messages WHERE source_key = ?').get(sourceKey)) continue;
      insertMessage({
        username, category: 'announcement', actor: a.created_by || '',
        title: '系统公告 · ' + a.title, body: a.body || '',
        target_type: 'announcement', target_id: String(a.id),
        created_at: a.created_at || nowIso(),
        // 升级前已有的公告视为已读过，避免部署后全员重新弹窗/冒未读
        read_at: nowIso(), source_key: sourceKey,
      });
    }
  }
}
function migrateLegacyMessages() {
  for (const row of db.prepare('SELECT * FROM notifications').all()) {
    const view = notificationView(row);
    if (!view) continue;
    insertMessage({
      username: row.username, category: 'ticket', actor: row.actor || '',
      title: view.title, body: row.body || '', target_type: 'ticket', target_id: String(row.ticket_id),
      path: view.path || '', project_id: row.project_id, ticket_id: row.ticket_id,
      created_at: row.created_at || row.updated_at, read_at: row.read_at,
      source_key: 'notification:' + row.id,
    });
  }
  const users = knownUsernames();
  for (const m of db.prepare('SELECT * FROM file_messages').all()) {
    const reads = new Map(db.prepare('SELECT username, read_at FROM file_message_reads WHERE message_id = ?').all(m.id).map((r) => [r.username, r.read_at]));
    for (const username of users) {
      insertMessage({
        username, category: 'file', actor: m.uploader || '',
        title: (m.uploader || '有用户') + ' 上传了' + (m.is_dir ? '文件夹' : '文件') + '「' + m.name + '」',
        body: m.description || '', target_type: m.is_dir ? 'folder' : 'file', target_id: m.path,
        path: m.path, is_dir: m.is_dir, created_at: m.created_at, read_at: reads.get(username) || null,
        source_key: 'file:' + m.id + ':' + username,
      });
    }
  }
}

function templateView(row) {
  const t = parseTemplate(row);
  if (!t) return null;
  const { label_id, ...rest } = t;
  const ticket_count = db.prepare('SELECT COUNT(*) AS c FROM tickets WHERE template_id = ?').get(t.id).c;
  const projectIds = templateProjectIds(t.id);
  const projectNames = new Map(db.prepare('SELECT id, name FROM projects').all().map((p) => [p.id, p.name]));
  return {
    ...rest,
    ticket_count,
    project_ids: projectIds,
    project_names: projectIds.map((id) => projectNames.get(id)).filter(Boolean),
  };
}

function parseTaskName(name) {
  const base = path.basename(String(name || '')).replace(/\.zip$/i, '');
  const m = base.match(/^(.+?)_(OP\d+)(?:_(\d{12,14}))?$/i);
  if (!m) return null;
  const ts = m[3] || '';
  const testedAt = ts
    ? `${ts.slice(0, 4)}-${ts.slice(4, 6)}-${ts.slice(6, 8)} ${ts.slice(8, 10)}:${ts.slice(10, 12)}${ts.length === 14 ? ':' + ts.slice(12, 14) : ''}`
    : nowLocal();
  return { taskName: base, workpieceType: m[1].trim(), operationId: m[2].toUpperCase(), testedAt, timeMissing: !ts };
}

function safeRel(rel) {
  const norm = String(rel || '').replace(/\\/g, '/');
  if (!norm || norm.startsWith('/') || norm.split('/').some((p) => p === '..' || p === '')) return null;
  return norm;
}

function extractZip(zipPath, destDir) {
  return new Promise((resolve, reject) => {
    yauzl.open(zipPath, { lazyEntries: true }, (err, zip) => {
      if (err) return reject(err);
      let failed = false;
      const fail = (e) => { if (failed) return; failed = true; try { zip.close(); } catch {} reject(e); };
      zip.on('error', fail);
      zip.on('end', () => { if (!failed) resolve(); });
      zip.on('entry', (entry) => {
        if (failed) return;
        const rel = safeRel(entry.fileName);
        if (!rel || /\/$/.test(entry.fileName)) { zip.readEntry(); return; }
        const out = path.join(destDir, rel);
        fs.mkdirSync(path.dirname(out), { recursive: true });
        zip.openReadStream(entry, (e2, stream) => {
          if (e2) return fail(e2);
          const ws = fs.createWriteStream(out);
          stream.on('error', fail);
          ws.on('error', fail);
          ws.on('close', () => { if (!failed) zip.readEntry(); });
          stream.pipe(ws);
        });
      });
      zip.readEntry();
    });
  });
}

async function saveRaw(req, dest) {
  await fsp.mkdir(path.dirname(dest), { recursive: true });
  await pipeline(req, fs.createWriteStream(dest));
}

function authCookie(token) {
  return `wb_session=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`;
}

function mergeSetCookie(...lists) {
  const m = new Map();
  for (const list of lists) {
    for (const c of list || []) {
      const kv = c.split(';')[0];
      const i = kv.indexOf('=');
      if (i > 0) m.set(kv.slice(0, i), kv);
    }
  }
  return [...m.values()].join('; ');
}

async function gogsLogin(username, password) {
  const loginUrl = `${GOGS_URL}/user/login`;
  const res1 = await fetch(loginUrl, { redirect: 'manual' });
  const html = await res1.text();
  const csrf = (html.match(/name="_csrf" value="([^"]+)"/) || [])[1];
  if (!csrf) throw new Error('无法从 Gogs 登录页获取 CSRF');
  const getCookies = typeof res1.headers.getSetCookie === 'function' ? res1.headers.getSetCookie() : [];
  const cookie = mergeSetCookie(getCookies);
  const body = new URLSearchParams({ _csrf: csrf, user_name: username, password });
  const res2 = await fetch(loginUrl, {
    method: 'POST', redirect: 'manual',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Cookie: cookie },
    body,
  });
  const loc = res2.headers.get('location') || '';
  if (res2.status !== 302 || loc.includes('/user/login')) return { ok: false };
  const postCookies = typeof res2.headers.getSetCookie === 'function' ? res2.headers.getSetCookie() : [];
  return { ok: true, cookie: mergeSetCookie(getCookies, postCookies) };
}

async function gogsCanonicalUsername(cookie) {
  if (!cookie) return '';
  try {
    const r = await fetch(GOGS_URL + '/user/settings', { headers: { Cookie: cookie }, redirect: 'manual' });
    if (r.status !== 200) return '';
    const html = await r.text();
    const m = /<input[^>]*id=["']username["'][^>]*value=["']([^"']*)["']/i.exec(html)
      || /<input[^>]*id=["']username["'][^>]*data-name=["']([^"']*)["']/i.exec(html);
    return m ? m[1].trim() : '';
  } catch {
    return '';
  }
}

async function normalizeSessionUsernames() {
  const rows = db.prepare("SELECT token, username, gogs_cookie FROM sessions WHERE username LIKE '%@%'").all();
  for (const row of rows) {
    const name = await gogsCanonicalUsername(row.gogs_cookie);
    if (name && name !== row.username) {
      db.prepare('UPDATE sessions SET username = ? WHERE token = ?').run(name, row.token);
      console.log('[auth] normalized session username for', name);
    }
  }
}

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: '请输入用户名和密码' });
  try {
    const result = await gogsLogin(String(username), String(password));
    if (!result.ok) return res.status(401).json({ error: 'Gogs 用户名或密码错误' });
    const canonicalName = (await gogsCanonicalUsername(result.cookie)) || String(username);
    const token = crypto.randomUUID() + crypto.randomUUID();
    let gogsAdmin = 0;
    try {
      const ar = await fetch(GOGS_URL + '/admin', { headers: { Cookie: result.cookie || '' }, redirect: 'manual' });
      gogsAdmin = ar.status === 200 ? 1 : 0;
    } catch {}
    db.prepare('INSERT INTO sessions (token, username, created_at, gogs_cookie, gogs_admin) VALUES (?, ?, ?, ?, ?)').run(token, canonicalName, nowIso(), result.cookie || '', gogsAdmin);
    res.setHeader('Set-Cookie', authCookie(token));
    res.json({ username: canonicalName });
  } catch (e) {
    console.error('[login]', e);
    res.status(502).json({ error: '无法连接 Gogs 登录服务' });
  }
});

app.post('/api/logout', (req, res) => {
  const token = parseCookies(req).wb_session;
  if (token) db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
  res.setHeader('Set-Cookie', 'wb_session=; Path=/; HttpOnly; Max-Age=0');
  res.json({ ok: true });
});

app.use('/api', (req, res, next) => {
  if (req.path === '/login' || req.path === '/logout' || req.path === '/health') return next();
  return requireAuth(req, res, next);
});

app.get('/api/health', (req, res) => {
  let dbOk = false;
  try { db.prepare('SELECT 1').get(); dbOk = true; } catch {}
  res.status(dbOk ? 200 : 503).json({ ok: dbOk, uptime: Math.round(process.uptime()), db: dbOk ? 'ok' : 'error', version: process.env.APP_VERSION || '' });
});

app.get('/api/me', (req, res) => res.json({ username: req.user, role: userRoleOf(req.user) }));

app.get('/api/me/profile', (req, res) => {
  const memberships = db.prepare('SELECT pm.project_id AS id, pm.role, p.name, p.gogs_repo, p.enabled FROM project_members pm JOIN projects p ON p.id = pm.project_id WHERE pm.username = ? ORDER BY p.id').all(req.user);
  const projects = isAdmin(req.user)
    ? db.prepare('SELECT id, name, gogs_repo, enabled FROM projects ORDER BY id').all().map((p) => ({ ...p, role: 'admin' }))
    : memberships;
  const names = displayNamesMap();
  const roleRows = db.prepare('SELECT username, role FROM user_roles').all();
  const roles = {};
  for (const r of roleRows) roles[r.username] = r.role;
  res.json({
    username: req.user, is_admin: isAdminReq(req), admin_user: ADMIN_USER, gogs_url: GOGS_URL, projects,
    file: filePermsFor(req), display_name: names[req.user] || '', display_names: names, roles,
  });
});

app.get('/api/display-names', (req, res) => {
  const names = displayNamesMap();
  res.setHeader('Cache-Control', 'no-store');
  res.json({ names, display_name: names[req.user] || '' });
});

app.post('/api/me/display-name', (req, res) => {
  const raw = String(req.body?.display_name || '').trim();
  if (raw.length > 40) return res.status(400).json({ error: '显示名不能超过 40 个字符' });
  const clean = saveDisplayName(req.user, raw, req.user);
  auditLog(req, 'display_name.self', { detail: clean || '清除显示名' });
  broadcastEvent('names', { username: req.user, display_name: clean });
  res.json({ ok: true, username: req.user, display_name: clean, names: displayNamesMap() });
});

app.get('/api/admin/display-names', async (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const names = displayNamesMap();
  let gogsUsers = [];
  let gogsOk = false;
  try { gogsUsers = await fetchGogsUsers(req); gogsOk = true; } catch (e) { console.error('[names] gogs users', e.message); }
  const map = new Map();
  for (const u of gogsUsers) {
    map.set(u.username, { username: u.username, email: u.email || '', admin: !!u.admin, activated: !!u.activated, source: 'gogs' });
  }
  if (!gogsOk) {
    for (const username of knownUsernames()) {
      if (!map.has(username)) map.set(username, { username, email: '', admin: username === ADMIN_USER, activated: true, source: 'local' });
    }
  }
  const items = [...map.values()].map((u) => ({ ...u, display_name: names[u.username] || '' }));
  items.sort((a, b) => (a.display_name || a.username).localeCompare(b.display_name || b.username, 'zh-CN'));
  res.setHeader('Cache-Control', 'no-store');
  res.json({ items, names });
});

app.post('/api/admin/display-names', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const list = Array.isArray(req.body?.names) ? req.body.names : [];
  if (!list.length) return res.status(400).json({ error: '没有需要保存的姓名映射' });
  if (list.length > 500) return res.status(400).json({ error: '一次最多保存 500 个用户' });
  let changed = 0;
  for (const item of list) {
    const username = String(item?.username || '').trim();
    if (!/^[A-Za-z0-9_.-]{1,39}$/.test(username)) continue;
    saveDisplayName(username, item?.display_name, req.user);
    changed++;
  }
  auditLog(req, 'display_name.update', { detail: changed + ' 个用户' });
  broadcastEvent('names');
  res.json({ ok: true, changed, names: displayNamesMap() });
});

app.post('/api/me/password', async (req, res) => {
  const { old_password, new_password } = req.body || {};
  if (!old_password || !new_password) return res.status(400).json({ error: '请填写旧密码和新密码' });
  const token = parseCookies(req).wb_session;
  const sess = db.prepare('SELECT gogs_cookie FROM sessions WHERE token = ?').get(token);
  if (!sess || !sess.gogs_cookie) return res.status(400).json({ error: '登录会话已失效，请退出后重新登录' });
  try {
    const page = await fetch(`${GOGS_URL}/user/settings/password`, { headers: { Cookie: sess.gogs_cookie }, redirect: 'manual' });
    const html = await page.text();
    const csrf = (html.match(/name="_csrf" value="([^"]+)"/) || [])[1];
    if (!csrf) return res.status(400).json({ error: '无法打开 Gogs 修改密码页面，请重新登录' });
    const body = new URLSearchParams({ _csrf: csrf, old_password, password: new_password, retype: new_password });
    const r = await fetch(`${GOGS_URL}/user/settings/password`, {
      method: 'POST', redirect: 'manual',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Cookie: sess.gogs_cookie },
      body,
    });
    if (r.status !== 302) return res.status(400).json({ error: '修改失败：旧密码不正确，或新密码不符合 Gogs 的规则' });
    // Gogs 对旧密码错误也可能返回 302（带错误提示），用新密码实际登录验证一次
    const verify = await gogsLogin(req.user, new_password);
    if (!verify.ok) return res.status(400).json({ error: '修改失败：旧密码不正确，或新密码不符合 Gogs 的规则' });
    return res.json({ ok: true });
  } catch (e) {
    console.error('[password]', e);
    res.status(502).json({ error: '无法连接 Gogs' });
  }
});

app.get('/api/labels', (req, res) => res.json(db.prepare('SELECT * FROM label_defs ORDER BY id').all()));

app.get('/api/projects/:id/templates', (req, res) => {
  const projectId = Number(req.params.id);
  if (!isAdminReq(req) && !projectActive(projectId)) return deny(res, '项目已停用');
  if (!canRead(projectId, req.user)) return deny(res);
  const rows = templatesForProject(projectId);
  const ownerManage = canManageTemplates(req, projectId);
  res.json({
    items: rows.map((row) => ({
      ...templateView(row),
      can_manage: (isAdminReq(req) || (row.project_id === projectId && ownerManage)) ? 1 : 0,
    })),
    can_manage: ownerManage ? 1 : 0,
  });
});

app.post('/api/projects/:id/templates', (req, res) => {
  const projectId = Number(req.params.id);
  if (!isAdminReq(req) && !projectActive(projectId)) return deny(res, '项目已停用');
  if (!canManageTemplates(req, projectId)) return deny(res, '没有模板管理权限');
  const name = String(req.body?.name || '').trim().slice(0, 40);
  const description = String(req.body?.description || '').trim().slice(0, 200);
  if (!name) return res.status(400).json({ error: '请填写模板名称' });
  const defaultAssignee = String(req.body?.default_assignee || '').trim();
  if (defaultAssignee && !projectMemberExists(projectId, defaultAssignee)) return res.status(400).json({ error: '默认指派人不是项目成员' });
  const defaultProposer = String(req.body?.default_proposer || '').trim();
  if (defaultProposer && !projectMemberExists(projectId, defaultProposer)) return res.status(400).json({ error: '默认提出人不是项目成员' });
  const fields = normalizeTemplateFields(req.body?.fields);
  const labels = fields.filter((f) => !f.system).map((f) => f.label);
  if (new Set(labels).size !== labels.length) return res.status(400).json({ error: '自定义字段名称不能重复' });
  const projectIds = normalizeTemplateProjectIds(req.body?.project_ids, projectId);
  if (!projectIds) return res.status(400).json({ error: '使用项目不合法' });
  if (!isAdminReq(req) && !projectIds.every((pid) => pid === projectId || canManageTemplates(req, pid))) {
    return res.status(400).json({ error: '需要目标项目的模板管理权限' });
  }
  const nameConflict = templateNameConflictProject(name, projectIds, 0);
  if (nameConflict) return res.status(409).json({ error: '项目「' + nameConflict + '」已有同名模板' });
  if (db.prepare('SELECT id FROM ticket_templates WHERE project_id = ? AND name = ?').get(projectId, name)) return res.status(409).json({ error: '该模板名称已存在' });
  const r = db.prepare('INSERT INTO ticket_templates (project_id, name, description, fields, label_id, created_by, created_at, default_assignee, default_proposer) VALUES (?, ?, ?, ?, NULL, ?, ?, ?, ?)')
    .run(projectId, name, description, JSON.stringify(fields), req.user, nowIso(), defaultAssignee, defaultProposer);
  const tplId = Number(r.lastInsertRowid);
  setTemplateProjects(tplId, projectIds);
  const tpl = templateView(db.prepare('SELECT * FROM ticket_templates WHERE id = ?').get(tplId));
  auditLog(req, 'template.create', { projectId, filePath: name, detail: '模板 #' + tpl.id + ' · 使用项目 ' + projectIds.join(',') });
  res.json(tpl);
});

app.patch('/api/templates/:id', (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare('SELECT * FROM ticket_templates WHERE id = ?').get(id);
  if (!row) return res.status(404).json({ error: '模板不存在' });
  if (!canManageTemplates(req, row.project_id)) return deny(res, '没有模板管理权限');
  const name = req.body?.name === undefined ? row.name : String(req.body.name || '').trim().slice(0, 40);
  if (!name) return res.status(400).json({ error: '请填写模板名称' });
  if (db.prepare('SELECT id FROM ticket_templates WHERE project_id = ? AND name = ? AND id <> ?').get(row.project_id, name, id)) return res.status(409).json({ error: '该模板名称已存在' });
  const description = req.body?.description === undefined ? row.description : String(req.body.description || '').trim().slice(0, 200);
  const defaultAssignee = req.body?.default_assignee === undefined ? (row.default_assignee || '') : String(req.body.default_assignee || '').trim();
  if (defaultAssignee && !projectMemberExists(row.project_id, defaultAssignee)) return res.status(400).json({ error: '默认指派人不是项目成员' });
  const defaultProposer = req.body?.default_proposer === undefined ? (row.default_proposer || '') : String(req.body.default_proposer || '').trim();
  if (defaultProposer && !projectMemberExists(row.project_id, defaultProposer)) return res.status(400).json({ error: '默认提出人不是项目成员' });
  const fields = req.body?.fields === undefined ? parseTemplate(row).fields : normalizeTemplateFields(req.body.fields);
  const labels = fields.filter((f) => !f.system).map((f) => f.label);
  if (new Set(labels).size !== labels.length) return res.status(400).json({ error: '自定义字段名称不能重复' });
  let projectIds = null;
  if (req.body?.project_ids !== undefined) {
    projectIds = normalizeTemplateProjectIds(req.body.project_ids, row.project_id);
    if (!projectIds) return res.status(400).json({ error: '使用项目不合法' });
    if (!isAdminReq(req)) {
      const current = new Set(templateProjectIds(id));
      const changed = projectIds.filter((pid) => !current.has(pid));
      const removed = Array.from(current).filter((pid) => !projectIds.includes(pid));
      for (const pid of changed.concat(removed)) {
        if (pid !== row.project_id && !canManageTemplates(req, pid)) {
          return res.status(400).json({ error: '需要目标项目的模板管理权限' });
        }
      }
    }
  }
  if (projectIds || req.body?.name !== undefined) {
    const conflict = templateNameConflictProject(name, projectIds || templateProjectIds(id), id);
    if (conflict) return res.status(409).json({ error: '项目「' + conflict + '」已有同名模板' });
  }
  const next = { ...row, name, description, fields, default_assignee: defaultAssignee, default_proposer: defaultProposer };
  const tickets = db.prepare('SELECT * FROM tickets WHERE template_id = ?').all(id);
  const updates = [];
  const hashes = new Set();
  for (const t of tickets) {
    const values = { workpiece_type: t.workpiece_type, operation_id: t.operation_id, ...parseJsonObject(t.extra_fields) };
    const hash = keyHashFor(next, values, t.key_hash);
    if (hashes.has(hash)) return res.status(409).json({ error: '模板主键字段修改后会产生重复工单，请先调整字段设置' });
    hashes.add(hash);
    updates.push([hash, t.id]);
  }
  db.exec('BEGIN');
  try {
    db.prepare('UPDATE ticket_templates SET name = ?, description = ?, fields = ?, default_assignee = ?, default_proposer = ? WHERE id = ?')
      .run(name, description, JSON.stringify(fields), defaultAssignee, defaultProposer, id);
    for (const [hash, ticketId] of updates) db.prepare('UPDATE tickets SET key_hash = ? WHERE id = ?').run(hash, ticketId);
    db.exec('COMMIT');
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
  if (projectIds) setTemplateProjects(id, projectIds);
  const tpl = templateView(db.prepare('SELECT * FROM ticket_templates WHERE id = ?').get(id));
  auditLog(req, 'template.update', {
    projectId: row.project_id, filePath: name,
    detail: '模板 #' + id + (projectIds ? ' · 使用项目 ' + projectIds.join(',') : ''),
  });
  res.json(tpl);
});

app.patch('/api/templates/:id/column-order', (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare('SELECT * FROM ticket_templates WHERE id = ?').get(id);
  if (!row) return res.status(404).json({ error: '模板不存在' });
  if (!isAdminReq(req) && !canRead(row.project_id, req.user)) return deny(res);
  const tpl = parseTemplate(row);
  const allowed = new Set(tpl.fields.map((f) => 'field:' + f.key).concat(['proposer', 'assignee', 'last_tested_at', 'runs', 'issues', 'status', 'actions']));
  const order = [];
  for (const raw of Array.isArray(req.body?.order) ? req.body.order : []) {
    const key = String(raw);
    if (allowed.has(key) && !order.includes(key)) order.push(key);
    if (order.length >= 30) break;
  }
  db.prepare('UPDATE ticket_templates SET column_order = ? WHERE id = ?').run(JSON.stringify(order), id);
  auditLog(req, 'columns.update', { projectId: row.project_id, filePath: tpl.name, detail: order.join(',') });
  res.json({ column_order: order });
});

app.delete('/api/templates/:id', (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare('SELECT * FROM ticket_templates WHERE id = ?').get(id);
  if (!row) return res.status(404).json({ error: '模板不存在' });
  if (!canManageTemplates(req, row.project_id)) return deny(res, '没有模板管理权限');
  const ticketCount = db.prepare('SELECT COUNT(*) AS c FROM tickets WHERE template_id = ?').get(id).c;
  if (ticketCount) return res.status(409).json({ error: '模板下还有 ' + ticketCount + ' 条工单，不能删除' });
  const total = db.prepare('SELECT COUNT(*) AS c FROM ticket_templates WHERE project_id = ?').get(row.project_id).c;
  if (total <= 1) return res.status(409).json({ error: '每个项目至少保留一个模板' });
  db.prepare('DELETE FROM ticket_template_projects WHERE template_id = ?').run(id);
  db.prepare('DELETE FROM ticket_templates WHERE id = ?').run(id);
  auditLog(req, 'template.delete', { projectId: row.project_id, filePath: row.name, detail: '模板 #' + id });
  res.json({ ok: true });
});

app.get('/api/projects', async (req, res) => {
  if (isAdminReq(req)) {
    try { await syncGogsReposThrottled(req); }
    catch (e) { console.error('[sync-repos]', e.message); }
  }
  const rows = db.prepare('SELECT * FROM projects ORDER BY id').all();
  const visible = rows
    .filter((p) => isAdminReq(req) || (p.enabled !== 0 && canRead(p.id, req.user)))
    .map((p) => ({ ...p, role: roleFor(p.id, req.user) || (isAdminReq(req) ? 'admin' : null), template_manage: canManageTemplates(req, p.id) ? 1 : 0 }));
  res.json(visible);
});

app.post('/api/projects', async (req, res) => {
  if (!isAdminReq(req)) return deny(res, '只有管理员可以添加仓库');
  const name = String(req.body?.name || '').trim();
  const repo = String(req.body?.gogs_repo || '').trim().replace(/\.git$/i, '');
  if (!name) return res.status(400).json({ error: '请填写项目名称' });
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) return res.status(400).json({ error: '仓库格式应为 owner/repo' });
  if (db.prepare('SELECT id FROM projects WHERE gogs_repo = ?').get(repo)) return res.status(409).json({ error: '该仓库已添加' });
  try {
    const r = await fetch(`${GOGS_URL}/${repo}`, { redirect: 'manual' });
    if (r.status !== 200) return res.status(400).json({ error: 'Gogs 中找不到该仓库（私有仓库暂不支持，请设为公开或后续接 API Token）' });
    const ins = db.prepare('INSERT INTO projects (name, gogs_repo, created_at) VALUES (?, ?, ?)').run(name, repo, nowIso());
    const projectId = Number(ins.lastInsertRowid);
    db.prepare('INSERT OR REPLACE INTO project_members (project_id, username, role, file_access, file_download, file_upload, file_delete, can_manage_templates) VALUES (?, ?, ?, 1, 1, 1, 1, 1)').run(projectId, req.user, 'admin');
    createDefaultTemplate(projectId, req.user);
    res.json(db.prepare('SELECT * FROM projects WHERE id = ?').get(projectId));
  } catch (e) {
    console.error('[add project]', e);
    res.status(502).json({ error: '无法连接 Gogs 校验仓库' });
  }
});

app.post('/api/projects/:id/enabled', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const projectId = Number(req.params.id);
  const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(projectId);
  if (!project) return res.status(404).json({ error: '项目不存在' });
  const enabled = req.body?.enabled ? 1 : 0;
  db.prepare('UPDATE projects SET enabled = ? WHERE id = ?').run(enabled, projectId);
  auditLog(req, enabled ? 'project.enable' : 'project.disable', { projectId, filePath: project.name, detail: enabled ? '启用项目' : '停用项目' });
  res.json({ ok: true, enabled });
});

app.get('/api/projects/:id/members', async (req, res) => {
  const projectId = Number(req.params.id);
  if (!isAdminReq(req) && !projectActive(projectId)) return deny(res, '项目已停用');
  if (!isAdminReq(req) && !canRead(projectId, req.user)) return deny(res);
  try { await syncGogsCollaborators(projectId, req, req.query.sync === '1'); } catch {}
  res.json(db.prepare('SELECT username, role, file_access, file_download, file_upload, file_delete, can_manage_templates FROM project_members WHERE project_id = ? ORDER BY username').all(projectId));
});

// ---------- 项目日志：每人每天一条；本人填写，项目管理员可代填 ----------
app.get('/api/projects/:id/worklogs', (req, res) => {
  const projectId = Number(req.params.id);
  if (!isAdminReq(req) && !projectActive(projectId)) return deny(res, '项目已停用');
  if (!canRead(projectId, req.user)) return deny(res);
  const today = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const defaultFrom = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 42);
  const defaultTo = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 14);
  let from = String(req.query.from || iso(defaultFrom));
  let to = String(req.query.to || iso(defaultTo));
  if (!isDateStr(from) || !isDateStr(to)) return res.status(400).json({ error: '日期格式应为 YYYY-MM-DD' });
  if (from > to) [from, to] = [to, from];
  if (Math.round((Date.parse(to + 'T00:00:00Z') - Date.parse(from + 'T00:00:00Z')) / 86400000) > 400) {
    return res.status(400).json({ error: '单次查询范围不能超过 400 天' });
  }
  const rows = db.prepare('SELECT * FROM project_work_logs WHERE project_id = ? AND log_date >= ? AND log_date <= ? ORDER BY log_date DESC, id ASC LIMIT 5000').all(projectId, from, to);
  const parsed = rows.map((row) => parseWorklogContent(row.content));
  const ticketMap = worklogTicketBriefMap(projectId, parsed.flatMap((items) => items.map((x) => x.ticket_id).filter(Boolean)));
  const members = db.prepare('SELECT username, role FROM project_members WHERE project_id = ? ORDER BY username').all(projectId);
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    items: rows.map((row, i) => worklogView(row, ticketMap, parsed[i])),
    members,
    range: { from, to },
    today: iso(today),
    can_write_self: canWrite(projectId, req.user) ? 1 : 0,
    can_write_others: isProjectAdminUser(projectId, req.user) ? 1 : 0,
  });
});

// 按（项目, 人员, 日期）新增或更新一条日志（POST：全局中间件跳过所有 PUT 的 JSON 解析，PUT 留给原始文件流）
app.post('/api/projects/:id/worklogs', (req, res) => {
  const projectId = Number(req.params.id);
  if (!isAdminReq(req) && !projectActive(projectId)) return deny(res, '项目已停用');
  if (!canRead(projectId, req.user)) return deny(res);
  const target = String((req.body || {}).username || '').trim();
  if (!worklogCanWriteFor(projectId, target, req.user)) {
    return deny(res, target === req.user ? '没有项目日志填写权限' : '只有项目管理员可以代填日志');
  }
  const input = normalizeWorklogInput(req.body || {}, projectId);
  if (input.error) return res.status(400).json({ error: input.error });
  const existing = db.prepare('SELECT * FROM project_work_logs WHERE project_id = ? AND username = ? AND log_date = ?').get(projectId, input.username, input.date);
  const now = nowIso();
  let id = 0;
  if (existing) {
    const kept = parseStringArray(input.images);
    db.prepare('UPDATE project_work_logs SET content = ?, images = ?, updated_by = ?, updated_at = ? WHERE id = ?')
      .run(input.content, input.images, req.user, now, existing.id);
    worklogRemoveImages(parseStringArray(existing.images).filter((p) => !kept.includes(p)));
    id = existing.id;
  } else {
    const r = db.prepare('INSERT INTO project_work_logs (project_id, username, log_date, content, images, created_by, updated_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .run(projectId, input.username, input.date, input.content, input.images, req.user, req.user, now, now);
    id = Number(r.lastInsertRowid);
  }
  const row = db.prepare('SELECT * FROM project_work_logs WHERE id = ?').get(id);
  auditLog(req, 'worklog.save', {
    projectId,
    filePath: displayNameFor(input.username) + ' · ' + input.date,
    detail: (existing ? '更新' : '新建') + ' · ' + parseWorklogContent(input.content).length + ' 条内容 · ' + parseStringArray(input.images).length + ' 张图片',
  });
  broadcastEvent('worklog', { project_id: projectId });
  res.json({ item: worklogView(row), created: !existing });
});

app.delete('/api/projects/:id/worklogs/:logId', (req, res) => {
  const projectId = Number(req.params.id);
  const row = db.prepare('SELECT * FROM project_work_logs WHERE id = ? AND project_id = ?').get(Number(req.params.logId), projectId);
  if (!row) return res.status(404).json({ error: '日志不存在' });
  if (!isAdminReq(req) && !projectActive(projectId)) return deny(res, '项目已停用');
  if (!worklogCanWriteFor(projectId, row.username, req.user)) return deny(res, '没有权限删除这条日志');
  db.prepare('DELETE FROM project_work_logs WHERE id = ?').run(row.id);
  worklogRemoveImages(parseStringArray(row.images));
  auditLog(req, 'worklog.delete', { projectId, filePath: displayNameFor(row.username) + ' · ' + row.log_date, detail: parseWorklogContent(row.content).length + ' 条内容' });
  broadcastEvent('worklog', { project_id: projectId });
  res.json({ ok: true });
});

// 日志图片上传：PUT 原始流，存 data/worklogs/<项目>/<时间>-<随机>-<文件名>
app.put('/api/projects/:id/worklogs/images', (req, res) => {
  const projectId = Number(req.params.id);
  if (!isAdminReq(req) && !projectActive(projectId)) return deny(res, '项目已停用');
  if (!canWrite(projectId, req.user)) return deny(res, '没有项目日志填写权限');
  const type = String(req.headers['content-type'] || '');
  if (!type.startsWith('image/') || type === 'image/svg+xml') return res.status(400).json({ error: '只支持图片文件' });
  if (Number(req.headers['content-length'] || 0) > WORKLOG_MAX_IMAGE_BYTES) return res.status(413).json({ error: '单张图片不能超过 15MB' });
  const name = path.basename(String(req.query.name || 'image.png')).replace(/[^\w.\-\u4e00-\u9fa5]/g, '_');
  const rel = 'worklogs/' + projectId + '/' + Date.now() + '-' + crypto.randomUUID().slice(0, 8) + '-' + name;
  saveRaw(req, path.join(DATA_DIR, rel)).then(() => {
    auditLog(req, 'worklog.image.upload', { projectId, filePath: name });
    res.json({ path: rel, url: '/media/' + rel });
  }).catch((e) => {
    console.error('[worklog-image]', e);
    res.status(500).json({ error: '图片保存失败' });
  });
});

app.get('/api/admin/export.xlsx', async (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  fs.mkdirSync(path.join(DATA_DIR, 'tmp'), { recursive: true });
  const tmp = path.join(DATA_DIR, 'tmp', 'export-' + crypto.randomUUID() + '.xlsx');
  try {
    const stats = await writeWorkbook({ db, dataDir: DATA_DIR, outFile: tmp, baseUrl: req.protocol + '://' + req.get('host') });
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const name = 'workbench-all-' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds()) + '.xlsx';
    auditLog(req, 'export.excel', { detail: JSON.stringify(stats) });
    res.download(tmp, name, (err) => { try { fs.unlinkSync(tmp); } catch {} if (err && !res.headersSent) res.status(500).end(); });
  } catch (e) {
    console.error('[export]', e);
    try { fs.unlinkSync(tmp); } catch {}
    if (!res.headersSent) res.status(500).json({ error: '导出 Excel 失败：' + e.message });
  }
});

app.get('/api/admin/system-backups', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    items: listSystemBackups().map((x) => ({ name: x.name, created_at: x.created_at, reason: x.reason, db_size: x.db_size, mtime: x.mtime })),
    status: readSystemBackupStatus(),
    schedule: `每天 02:00 / 14:00；启动时最近超过 12 小时补一次；只保留最近 ${SYSTEM_BACKUP_KEEP_DAYS} 天`,
    keep_days: SYSTEM_BACKUP_KEEP_DAYS,
    disk: (() => {
      try {
        const st = fs.statfsSync(DATA_DIR);
        const total = st.blocks * st.bsize;
        const free = st.bavail * st.bsize;
        const used = (st.blocks - st.bfree) * st.bsize;
        return { total, free, used_pct: total ? Math.round(used / total * 100) : 0 };
      } catch { return null; }
    })(),
    dir: SYSTEM_BACKUP_DIR,
  });
});

app.post('/api/admin/system-backups', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const r = startSystemBackup('manual');
  auditLog(req, 'system.backup', { detail: JSON.stringify(r) });
  res.status(202).json({ ok: true, ...r });
});

app.get('/api/admin/system-backups/:name/database', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const name = String(req.params.name || '');
  if (!/^system-\d{8}-\d{6}$/.test(name)) return res.status(400).json({ error: '备份名称不合法' });
  const file = path.join(SYSTEM_BACKUP_DIR, name, 'database', 'workbench.sqlite');
  if (!fs.existsSync(file)) return res.status(404).json({ error: '数据库快照不存在' });
  res.download(file, name + '-workbench.sqlite');
});

app.get('/api/admin/backups', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    items: listBackups(),
    schedule: '每天 02:00 和 14:00 自动备份；启动时若最近备份超过 12 小时补一次；只保留最近 7 天',
    dir: BACKUP_DIR,
    last: (() => { try { return JSON.parse(fs.readFileSync(path.join(BACKUP_DIR, 'last-backup.json'), 'utf8')); } catch { return null; } })(),
  });
});

app.post('/api/admin/backups', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  try {
    const info = createDbBackup('manual');
    auditLog(req, 'db.backup', { detail: info ? info.name + ' ' + info.size : 'skipped' });
    res.json({ ok: true, info, items: listBackups() });
  } catch (e) {
    console.error('[backup]', e);
    res.status(500).json({ error: '备份失败：' + e.message });
  }
});

app.get('/api/admin/backups/:name', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const name = String(req.params.name || '');
  if (!/^workbench-\d{14}(-\d+)?\.sqlite$/.test(name)) return res.status(400).json({ error: '备份文件名不合法' });
  const file = path.join(BACKUP_DIR, name);
  if (!fs.existsSync(file)) return res.status(404).json({ error: '备份不存在' });
  res.setHeader('Cache-Control', 'no-store');
  res.download(file, name);
});

app.get('/api/admin/logs', (req, res) => {
  const projectId = req.query.project_id ? Number(req.query.project_id) : null;
  if (!isAdminReq(req) && !(projectId && roleFor(projectId, req.user) === 'admin')) return deny(res, '只有管理员可以查看日志');
  const page = Math.max(1, Number(req.query.page) || 1);
  const pageSize = Math.min(200, Math.max(10, Number(req.query.page_size || req.query.limit) || 50));
  const where = [];
  const args = [];
  if (projectId) { where.push('a.project_id = ?'); args.push(projectId); }
  const action = String(req.query.action || '').trim();
  if (action) { where.push('a.action = ?'); args.push(action); }
  const username = String(req.query.username || '').trim();
  if (username) { where.push('a.username = ?'); args.push(username); }
  const whereSql = where.length ? 'WHERE ' + where.join(' AND ') : '';
  const total = db.prepare('SELECT COUNT(*) AS c FROM audit_logs a ' + whereSql).get(...args).c;
  const sql = 'SELECT a.*, p.name AS project_name FROM audit_logs a LEFT JOIN projects p ON p.id = a.project_id ' + whereSql + ' ORDER BY a.id DESC LIMIT ? OFFSET ?';
  res.json({ items: db.prepare(sql).all(...args, pageSize, (page - 1) * pageSize), total, page, page_size: pageSize });
});

app.post('/api/projects/:id/members', (req, res) => {
  const projectId = Number(req.params.id);
  if (!isAdminReq(req) && !projectActive(projectId)) return deny(res, '项目已停用');
  if (!isAdminReq(req) && roleFor(projectId, req.user) !== 'admin') return deny(res);
  const username = String(req.body?.username || '').trim();
  const role = String(req.body?.role || 'read');
  if (!username) return res.status(400).json({ error: '请填写用户名' });
  if (!['read', 'write', 'admin'].includes(role)) return res.status(400).json({ error: '角色必须是 read/write/admin' });
  const existing = db.prepare('SELECT can_manage_templates FROM project_members WHERE project_id = ? AND username = ?').get(projectId, username);
  const manageRaw = req.body?.can_manage_templates !== undefined ? req.body.can_manage_templates : req.body?.template_manage;
  const canManage = manageRaw === undefined
    ? (existing ? (existing.can_manage_templates ? 1 : 0) : (role === 'admin' ? 1 : 0))
    : (manageRaw ? 1 : 0);
  db.prepare('INSERT INTO project_members (project_id, username, role, can_manage_templates) VALUES (?, ?, ?, ?) ON CONFLICT(project_id, username) DO UPDATE SET role = excluded.role, can_manage_templates = excluded.can_manage_templates')
    .run(projectId, username, role, canManage);
  auditLog(req, existing ? 'permission.update' : 'permission.add', { projectId, filePath: username, detail: JSON.stringify({ role, can_manage_templates: canManage }) });
  res.json({ ok: true });
});

app.delete('/api/projects/:id/members/:username', (req, res) => {
  const projectId = Number(req.params.id);
  if (!isAdminReq(req) && !projectActive(projectId)) return deny(res, '项目已停用');
  if (!isAdminReq(req) && roleFor(projectId, req.user) !== 'admin') return deny(res);
  db.prepare('DELETE FROM project_members WHERE project_id = ? AND username = ?').run(projectId, req.params.username);
  auditLog(req, 'permission.remove', { projectId, filePath: req.params.username });
  res.json({ ok: true });
});

app.get('/api/admin/file-perms', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  res.json(db.prepare('SELECT username, file_access, file_download, file_upload, file_delete FROM file_permissions ORDER BY username').all());
});

app.post('/api/admin/file-perms/:username', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const username = String(req.params.username || '').trim();
  if (!username) return res.status(400).json({ error: '用户名不能为空' });
  const flags = {
    access: req.body?.file_access ? 1 : 0,
    download: req.body?.file_download ? 1 : 0,
    upload: req.body?.file_upload ? 1 : 0,
    delete: req.body?.file_delete ? 1 : 0,
  };
  db.prepare('INSERT INTO file_permissions (username, file_access, file_download, file_upload, file_delete, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(username) DO UPDATE SET file_access=excluded.file_access, file_download=excluded.file_download, file_upload=excluded.file_upload, file_delete=excluded.file_delete, updated_at=excluded.updated_at')
    .run(username, flags.access, flags.download, flags.upload, flags.delete, nowIso());
  auditLog(req, 'cabinet.permission.update', { filePath: username, detail: JSON.stringify(flags) });
  pushUserEvent(username, 'file-perms', { access: flags.access, download: flags.download, upload: flags.upload, delete: flags.delete });
  res.json({ ok: true, perms: flags });
});

// 项目汇总（所有可读成员）：周期、返修率、按负责人、近 6 月趋势
app.get('/api/projects/:id/stats', (req, res) => {
  const projectId = Number(req.params.id);
  if (!isAdminReq(req) && !projectActive(projectId)) return deny(res, '项目已停用');
  if (!canRead(projectId, req.user)) return deny(res);
  const days = Math.min(365, Math.max(7, Number(req.query.days) || 30));
  const since = new Date(Date.now() - days * 86400000).toISOString();
  const rows = db.prepare(`SELECT t.id, t.status, t.assignee, t.proposer, t.created_at, t.template_id, tf.name AS template_name,
      CASE WHEN EXISTS (SELECT 1 FROM ticket_status_events e WHERE e.ticket_id = t.id AND e.to_status = 'done')
         THEN (SELECT MAX(e.created_at) FROM ticket_status_events e WHERE e.ticket_id = t.id AND e.to_status = 'done')
         WHEN t.status = 'done' THEN t.last_tested_at END AS done_at,
      (SELECT COUNT(*) FROM ticket_status_events e WHERE e.ticket_id = t.id AND e.from_status IN ('testing','feedback','viewing') AND e.to_status LIKE 'rework%') AS rework_count,
      (SELECT MAX(e.created_at) FROM ticket_status_events e WHERE e.ticket_id = t.id AND e.to_status = 'testing') AS testing_at,
      (SELECT MAX(e.created_at) FROM ticket_status_events e WHERE e.ticket_id = t.id AND e.to_status = 'feedback') AS feedback_at
    FROM tickets t LEFT JOIN ticket_templates tf ON tf.id = t.template_id
    WHERE t.project_id = ?`).all(projectId);
  const statusCounts = { rework: 0, testing: 0, feedback: 0, done: 0 };
  for (const r of rows) {
    if (String(r.status).startsWith('rework')) statusCounts.rework += 1;
    else if (statusCounts[r.status] != null) statusCounts[r.status] += 1;
  }
  const doneRows = rows.filter((r) => r.status === 'done' && r.done_at && r.done_at >= since);
  const hours = doneRows
    .map((r) => (new Date(r.done_at).getTime() - new Date(r.created_at).getTime()) / 3600000)
    .filter((h) => isFinite(h) && h >= 0).sort((a, b) => a - b);
  const pct = (p) => (hours.length ? hours[Math.min(hours.length - 1, Math.floor(p * hours.length))] : 0);
  const avg = hours.length ? hours.reduce((a, b) => a + b, 0) / hours.length : 0;
  const reworkDone = doneRows.filter((r) => Number(r.rework_count) > 0).length;
  const byAssignee = {};
  for (const r of rows) {
    if (!r.assignee) continue;
    const a = byAssignee[r.assignee] || (byAssignee[r.assignee] = { username: r.assignee, open: 0, done: 0, hours: [] });
    if (r.status === 'done') a.done += 1; else a.open += 1;
    if (r.done_at && r.done_at >= since) {
      const h = (new Date(r.done_at).getTime() - new Date(r.created_at).getTime()) / 3600000;
      if (isFinite(h) && h >= 0) a.hours.push(h);
    }
  }
  const months = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({ key: d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'), created: 0, done: 0 });
  }
  const idx = new Map(months.map((m, i) => [m.key, i]));
  for (const r of rows) {
    const ck = String(r.created_at || '').slice(0, 7);
    if (idx.has(ck)) months[idx.get(ck)].created += 1;
    const dk = String(r.done_at || '').slice(0, 7);
    if (idx.has(dk)) months[idx.get(dk)].done += 1;
  }
  const nowMs = Date.now();
  const slaReworkDays = Math.max(1, Number(process.env.SLA_REWORK_DAYS || 3));
  const slaVerifyDays = Math.max(1, Number(process.env.SLA_VERIFY_DAYS || 2));
  const lastTouch = (r) => r.testing_at && r.feedback_at ? (r.testing_at > r.feedback_at ? r.testing_at : r.feedback_at) : (r.testing_at || r.feedback_at || r.created_at);
  const reworkTickets = rows.filter((r) => String(r.status).startsWith('rework'));
  const verifyTickets = rows.filter((r) => r.status === 'testing' || r.status === 'feedback');
  const agingDays = (r) => Math.floor((nowMs - new Date(lastTouch(r)).getTime()) / 86400000);
  const agingAll = [];
  let reworkOver = 0, verifyOver = 0;
  for (const r of reworkTickets) { const d = agingDays(r); agingAll.push({ id: r.id, name: r.workpiece_type || ('T-' + r.id), template: r.template_name || '', status: r.status, assignee: r.assignee, days: d, kind: 'rework' }); if (d >= slaReworkDays) reworkOver += 1; }
  for (const r of verifyTickets) { const d = agingDays(r); agingAll.push({ id: r.id, name: r.workpiece_type || ('T-' + r.id), template: r.template_name || '', status: r.status, assignee: r.assignee, days: d, kind: 'verify' }); if (d >= slaVerifyDays) verifyOver += 1; }
  const oldest = agingAll.sort((a, b) => b.days - a.days).slice(0, 8);

  // 阶段耗时：完成单 分「等待处理 / 等待验收」；进行中单按当前阶段停留计
  let waitFix = 0, waitFixN = 0, waitVerify = 0, waitVerifyN = 0;
  for (const r of doneRows) {
    const doneMs = new Date(r.done_at).getTime();
    const submit = r.testing_at || r.feedback_at;
    if (submit) {
      const h1 = (new Date(submit).getTime() - new Date(r.created_at).getTime()) / 3600000;
      const h2 = (doneMs - new Date(submit).getTime()) / 3600000;
      if (isFinite(h1) && h1 >= 0) { waitFix += h1; waitFixN += 1; }
      if (isFinite(h2) && h2 >= 0) { waitVerify += h2; waitVerifyN += 1; }
    }
  }
  for (const r of reworkTickets) { const h = (nowMs - new Date(lastTouch(r)).getTime()) / 3600000; if (isFinite(h) && h >= 0) { waitFix += h; waitFixN += 1; } }
  for (const r of verifyTickets) { const h = (nowMs - new Date(lastTouch(r)).getTime()) / 3600000; if (isFinite(h) && h >= 0) { waitVerify += h; waitVerifyN += 1; } }

  // 周期排行（窗口内完成单）
  const cycleRank = doneRows
    .map((r) => ({ id: r.id, name: r.workpiece_type || ('T-' + r.id), template: r.template_name || '', assignee: r.assignee, hours: (new Date(r.done_at).getTime() - new Date(r.created_at).getTime()) / 3600000 }))
    .filter((x) => isFinite(x.hours) && x.hours >= 0)
    .sort((a, b) => a.hours - b.hours);
  const fastest = cycleRank.slice(0, 5);
  const slowest = cycleRank.slice(-5).reverse();

  // 返修排行（含在办）
  const reworkRank = rows.filter((r) => Number(r.rework_count) > 0)
    .sort((a, b) => b.rework_count - a.rework_count)
    .slice(0, 5)
    .map((r) => ({ id: r.id, name: r.workpiece_type || ('T-' + r.id), template: r.template_name || '', assignee: r.assignee, count: Number(r.rework_count), status: r.status }));

  // 负载细分
  for (const a of Object.values(byAssignee)) { a.fixing = 0; a.verifying = 0; }
  for (const r of reworkTickets) if (r.assignee && byAssignee[r.assignee]) byAssignee[r.assignee].fixing += 1;
  for (const r of verifyTickets) if (r.assignee && byAssignee[r.assignee]) byAssignee[r.assignee].verifying += 1;

  res.json({
    days,
    total: rows.length,
    statusCounts,
    cycle: { count: hours.length, avgHours: Number(avg.toFixed(1)), p50: Number(pct(0.5).toFixed(1)), p90: Number(pct(0.9).toFixed(1)) },
    stages: {
      waitFixHours: waitFixN ? Number((waitFix / waitFixN).toFixed(1)) : 0,
      waitFixCount: waitFixN,
      waitVerifyHours: waitVerifyN ? Number((waitVerify / waitVerifyN).toFixed(1)) : 0,
      waitVerifyCount: waitVerifyN,
    },
    rework: { doneCount: doneRows.length, reworkDone, rate: doneRows.length ? Number(((reworkDone / doneRows.length) * 100).toFixed(1)) : 0 },
    aging: { reworkOver, verifyOver, oldest },
    fastest, slowest, reworkRank,
    byAssignee: Object.values(byAssignee).map((a) => ({
      username: a.username, open: a.open, done: a.done, fixing: a.fixing, verifying: a.verifying,
      avgHours: Number((a.hours.length ? a.hours.reduce((x, y) => x + y, 0) / a.hours.length : 0).toFixed(1)),
    })).sort((a, b) => (b.open + b.done) - (a.open + a.done)),
    trend: months,
  });
});

// 工单统计（管理后台）：周期、返修率、按项目/负责人、月度趋势
app.get('/api/admin/stats', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const days = Math.min(365, Math.max(7, Number(req.query.days) || 30));
  const since = new Date(Date.now() - days * 86400000).toISOString();
  const rows = db.prepare(`SELECT t.id, t.project_id, p.name AS project_name, t.status, t.assignee, t.proposer, t.created_at,
      CASE WHEN EXISTS (SELECT 1 FROM ticket_status_events e WHERE e.ticket_id = t.id AND e.to_status = 'done')
         THEN (SELECT MAX(e.created_at) FROM ticket_status_events e WHERE e.ticket_id = t.id AND e.to_status = 'done')
         WHEN t.status = 'done' THEN t.last_tested_at END AS done_at,
      (SELECT COUNT(*) FROM ticket_status_events e WHERE e.ticket_id = t.id AND e.from_status IN ('testing','feedback','viewing') AND e.to_status LIKE 'rework%') AS rework_count
    FROM tickets t JOIN projects p ON p.id = t.project_id`).all();
  const statusCounts = { rework: 0, testing: 0, feedback: 0, done: 0 };
  for (const r of rows) {
    if (String(r.status).startsWith('rework')) statusCounts.rework += 1;
    else if (statusCounts[r.status] != null) statusCounts[r.status] += 1;
  }
  const doneRows = rows.filter((r) => r.status === 'done' && r.done_at && r.done_at >= since);
  const hours = doneRows
    .map((r) => (new Date(r.done_at).getTime() - new Date(r.created_at).getTime()) / 3600000)
    .filter((h) => isFinite(h) && h >= 0)
    .sort((a, b) => a - b);
  const pct = (p) => (hours.length ? hours[Math.min(hours.length - 1, Math.floor(p * hours.length))] : 0);
  const avg = hours.length ? hours.reduce((a, b) => a + b, 0) / hours.length : 0;
  const reworkDone = doneRows.filter((r) => Number(r.rework_count) > 0).length;
  const byProject = {};
  const byAssignee = {};
  for (const r of rows) {
    const p = byProject[r.project_id] || (byProject[r.project_id] = { name: r.project_name, open: 0, done: 0, hours: [] });
    if (r.status === 'done') p.done += 1; else p.open += 1;
    if (r.done_at && r.done_at >= since) {
      const h = (new Date(r.done_at).getTime() - new Date(r.created_at).getTime()) / 3600000;
      if (isFinite(h) && h >= 0) p.hours.push(h);
    }
    if (r.assignee) {
      const a = byAssignee[r.assignee] || (byAssignee[r.assignee] = { username: r.assignee, open: 0, done: 0, hours: [] });
      if (r.status === 'done') a.done += 1; else a.open += 1;
      if (r.done_at && r.done_at >= since) {
        const h = (new Date(r.done_at).getTime() - new Date(r.created_at).getTime()) / 3600000;
        if (isFinite(h) && h >= 0) a.hours.push(h);
      }
    }
  }
  const avgOf = (arr) => (arr.length ? arr.reduce((x, y) => x + y, 0) / arr.length : 0);
  // 近 6 个月趋势（创建 / 完成）
  const months = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    months.push({ key, created: 0, done: 0 });
  }
  const monthIndex = new Map(months.map((m, i) => [m.key, i]));
  for (const r of rows) {
    const ck = String(r.created_at || '').slice(0, 7);
    if (monthIndex.has(ck)) months[monthIndex.get(ck)].created += 1;
    const dk = String(r.done_at || '').slice(0, 7);
    if (monthIndex.has(dk)) months[monthIndex.get(dk)].done += 1;
  }
  res.json({
    days,
    total: rows.length,
    statusCounts,
    cycle: {
      count: hours.length,
      avgHours: Number(avg.toFixed(1)),
      p50: Number(pct(0.5).toFixed(1)),
      p90: Number(pct(0.9).toFixed(1)),
    },
    rework: {
      doneCount: doneRows.length,
      reworkDone,
      rate: doneRows.length ? Number(((reworkDone / doneRows.length) * 100).toFixed(1)) : 0,
    },
    byProject: Object.values(byProject).map((p) => ({
      name: p.name, open: p.open, done: p.done, avgHours: Number(avgOf(p.hours).toFixed(1)),
    })).sort((a, b) => (b.open + b.done) - (a.open + a.done)),
    byAssignee: Object.values(byAssignee).map((a) => ({
      username: a.username, open: a.open, done: a.done, avgHours: Number(avgOf(a.hours).toFixed(1)),
    })).sort((a, b) => (b.open + b.done) - (a.open + a.done)),
    trend: months,
  });
});

// 在线会话（管理员）：列表与强制下线
app.get('/api/admin/user-roles', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const names = displayNamesMap();
  const roleMap = {};
  for (const row of db.prepare('SELECT username, role FROM user_roles').all()) roleMap[row.username] = row.role;
  const items = knownUsernames().map((u) => ({ username: u, display_name: names[u] || '', role: roleMap[u] || 'developer' }));
  items.sort((a, b) => a.username.localeCompare(b.username));
  res.json({ items });
});

app.post('/api/admin/user-roles', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const username = String(req.body?.username || '').trim();
  const role = String(req.body?.role || '').trim();
  if (!username) return res.status(400).json({ error: '缺少用户名' });
  if (!['craft', 'developer', 'tester'].includes(role)) return res.status(400).json({ error: '角色不合法' });
  db.prepare('INSERT INTO user_roles (username, role, updated_at) VALUES (?, ?, ?) ON CONFLICT(username) DO UPDATE SET role = excluded.role, updated_at = excluded.updated_at')
    .run(username, role, nowIso());
  auditLog(req, 'role.update', { detail: username + ' → ' + role });
  res.json({ ok: true, username, role });
});

app.get('/api/admin/sessions', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const cur = parseCookies(req).wb_session || '';
  const rows = db.prepare('SELECT token, username, created_at, gogs_admin FROM sessions ORDER BY created_at DESC LIMIT 200').all();
  res.json({
    items: rows.map((r) => ({
      token: r.token,
      masked: String(r.token).slice(0, 6) + '…' + String(r.token).slice(-4),
      username: r.username,
      created_at: r.created_at,
      gogs_admin: !!r.gogs_admin,
      current: r.token === cur,
    })),
  });
});

app.post('/api/admin/sessions/revoke', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const token = String(req.body?.token || '');
  if (!token) return res.status(400).json({ error: '缺少会话标识' });
  const row = db.prepare('SELECT username FROM sessions WHERE token = ?').get(token);
  if (!row) return res.status(404).json({ error: '会话不存在或已退出' });
  db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
  pushUserEvent(row.username, 'force-logout', {});
  auditLog(req, 'session.revoke', { filePath: row.username, detail: '强制下线 ' + row.username });
  res.json({ ok: true, username: row.username });
});

app.get('/api/admin/file-requests', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const items = db.prepare(`SELECT r.id, r.username, r.path, r.status, r.created_at,
      COALESCE(p.file_access, 0) AS has_access
    FROM file_access_requests r
    LEFT JOIN file_permissions p ON p.username = r.username
    WHERE r.status = 'pending'
    ORDER BY r.created_at DESC, r.id DESC`).all();
  res.json({ items });
});

app.post('/api/admin/file-requests/:id', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const id = Number(req.params.id);
  const action = String(req.body?.action || '');
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: '申请 ID 不合法' });
  if (action !== 'approve' && action !== 'ignore') return res.status(400).json({ error: '操作不合法' });
  const request = db.prepare('SELECT * FROM file_access_requests WHERE id = ?').get(id);
  if (!request) return res.status(404).json({ error: '申请不存在' });
  if (request.status !== 'pending') return res.json({ ok: true, status: request.status });
  const username = request.username;
  const now = nowIso();
  const status = action === 'approve' ? 'approved' : 'ignored';
  db.prepare('UPDATE file_access_requests SET status = ?, handled_at = ?, handled_by = ? WHERE id = ?')
    .run(status, now, req.user, id);
  if (action === 'approve') {
    const grantRaw = String(req.body?.grant || 'access');
    const grant = ['access', 'download', 'all'].includes(grantRaw) ? grantRaw : 'access';
    const existing = db.prepare('SELECT * FROM file_permissions WHERE username = ?').get(username);
    const flags = {
      access: 1,
      download: grant === 'download' || grant === 'all' ? 1 : (existing?.file_download || 0),
      upload: grant === 'all' ? 1 : (existing?.file_upload || 0),
      delete: grant === 'all' ? 1 : (existing?.file_delete || 0),
    };
    if (existing) {
      db.prepare('UPDATE file_permissions SET file_access = ?, file_download = ?, file_upload = ?, file_delete = ?, updated_at = ? WHERE username = ?')
        .run(flags.access, flags.download, flags.upload, flags.delete, now, username);
    } else {
      db.prepare('INSERT INTO file_permissions (username, file_access, file_download, file_upload, file_delete, updated_at) VALUES (?, ?, ?, ?, ?, ?)')
        .run(username, flags.access, flags.download, flags.upload, flags.delete, now);
    }
    const perms = db.prepare('SELECT file_access, file_download, file_upload, file_delete FROM file_permissions WHERE username = ?').get(username);
    pushUserEvent(username, 'file-perms', {
      access: perms.file_access, download: perms.file_download,
      upload: perms.file_upload, delete: perms.file_delete,
    });
    const title = '文件柜权限已开通';
    const body = grant === 'all'
      ? '管理员已为你开通文件柜访问、下载、上传和删除权限。'
      : grant === 'download'
        ? '管理员已为你开通文件柜访问和下载权限，现在可以打开文件柜查看并下载资料。'
        : '管理员已为你开通文件柜访问权限，现在可以打开文件柜查看资料。';
    const mr = insertMessage({
      username, category: 'file', actor: req.user, title, body,
      target_type: 'file', target_id: request.path || '', path: request.path || '', created_at: now,
    });
    const msg = mr && mr.lastInsertRowid ? messageById(Number(mr.lastInsertRowid), username) : null;
    if (msg) pushUserEvent(username, 'message', { category: 'file', message: msg });
    auditLog(req, 'file.access.approve', { filePath: request.path || '', detail: username + ' · ' + grant });
  } else {
    const title = '文件柜访问申请未通过';
    const body = '管理员未通过你的文件柜访问申请，你可以补充说明后重新申请。';
    const mr = insertMessage({
      username, category: 'system', actor: req.user, title, body,
      target_type: 'file-access-denied', target_id: username, path: request.path || '', created_at: now,
    });
    const msg = mr && mr.lastInsertRowid ? messageById(Number(mr.lastInsertRowid), username) : null;
    if (msg) pushUserEvent(username, 'message', { category: 'system', message: msg });
    auditLog(req, 'file.access.ignore', { filePath: request.path || '', detail: username });
  }
  pushUserEvent(username, 'file-request', { status, request_id: id });
  if (username !== ADMIN_USER) pushUserEvent(ADMIN_USER, 'file-request', { status, request_id: id });
  db.prepare("UPDATE messages SET read_at = COALESCE(read_at, ?) WHERE username = ? AND target_type = 'file-access' AND actor = ? AND read_at IS NULL")
    .run(now, ADMIN_USER, username);
  res.json({ ok: true, status });
});

app.post('/api/admin/sync-repos', async (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  try {
    const result = await syncGogsRepos(req);
    auditLog(req, 'repos.sync', { detail: '新增 ' + result.added + ' 个仓库，Gogs 共 ' + result.repos + ' 个' });
    res.json(result);
  } catch (e) {
    console.error('[sync-repos]', e);
    res.status(502).json({ error: '无法读取 Gogs 仓库列表：' + e.message });
  }
});

app.get('/api/admin/gogs-users', async (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  try {
    res.json(await fetchGogsUsers(req));
  } catch (e) {
    sendGogsError(res, e, '无法读取 Gogs 用户列表');
  }
});

app.post('/api/admin/gogs-users', async (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const username = String(req.body?.username || '').trim();
  const email = String(req.body?.email || '').trim();
  const password = String(req.body?.password || '');
  const is_admin = !!req.body?.is_admin;
  if (!/^[A-Za-z0-9_.-]{1,39}$/.test(username)) return res.status(400).json({ error: '用户名只能包含字母、数字、下划线、点或横线' });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ error: '邮箱格式不正确' });
  if (password.length < 6) return res.status(400).json({ error: '密码至少 6 位' });
  try {
    const page = await gogsAdminFetch(req, GOGS_URL + '/admin/users/new');
    const html = await page.text();
    const csrf = extractCsrf(html);
    if (!csrf) return res.status(502).json({ error: '无法打开 Gogs 创建用户页面' });
    const body = new URLSearchParams({ _csrf: csrf, login_type: '0-0', login_name: '', user_name: username, email, password });
    const r = await gogsAdminFetch(req, GOGS_URL + '/admin/users/new', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
    if (r.status !== 302) return res.status(400).json({ error: '创建失败：用户名或邮箱可能已存在' });
    if (is_admin) {
      const users = await fetchGogsUsers(req);
      const u = users.find((x) => x.username === username);
      if (u) await editGogsUser(req, u.id, { is_admin: true });
    }
    res.json({ ok: true });
  } catch (e) {
    sendGogsError(res, e, '无法连接 Gogs');
  }
});

app.patch('/api/admin/gogs-users/:id', async (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const id = Number(req.params.id);
  try {
    const ok = await editGogsUser(req, id, {
      email: req.body?.email,
      full_name: req.body?.full_name,
      password: req.body?.password,
      active: req.body?.active,
      prohibit_login: req.body?.prohibit_login,
      is_admin: req.body?.is_admin,
    });
    if (!ok) return res.status(400).json({ error: '更新失败' });
    res.json({ ok: true });
  } catch (e) {
    sendGogsError(res, e, '无法连接 Gogs');
  }
});

// 按主键搜索工单：空格分词，全部命中模板主键拼出的显示文本
app.get('/api/projects/:id/tickets/search', (req, res) => {
  const projectId = Number(req.params.id);
  if (!isAdminReq(req) && !projectActive(projectId)) return deny(res, '项目已停用');
  if (!canRead(projectId, req.user)) return deny(res);
  const q = String(req.query.q || '').trim().slice(0, 100);
  const compact = (s) => String(s || '').toLowerCase().replace(/[\s·\-_/]/g, '');
  const tokens = q.split(/\s+/).map(compact).filter(Boolean).slice(0, 6);
  const limit = Math.min(30, Math.max(1, Number(req.query.limit) || 20));
  const tplMap = new Map(db.prepare('SELECT * FROM ticket_templates').all().map((row) => [row.id, parseTemplate(row)]));
  const rows = db.prepare(`SELECT id, template_id, workpiece_type, operation_id, extra_fields, status, assignee, assignees, last_tested_at
    FROM tickets WHERE project_id = ? ORDER BY COALESCE(last_tested_at, '') DESC, id DESC LIMIT 1000`).all(projectId);
  const items = [];
  for (const row of rows) {
    const tpl = tplMap.get(row.template_id) || null;
    const label = ticketKeyLabel(row, tpl);
    const hay = compact(label + ' · #T-' + String(row.id).padStart(3, '0'));
    if (tokens.length && !tokens.every((t) => hay.includes(t))) continue;
    const assignees = parseStringArray(row.assignees);
    if (row.assignee && !assignees.includes(row.assignee)) assignees.unshift(row.assignee);
    items.push({
      id: row.id,
      label,
      status: row.status,
      status_label: STATUS_LABELS[row.status] || row.status,
      assignee: row.assignee || '',
      assignees,
      last_tested_at: row.last_tested_at || '',
      template_id: row.template_id,
      template_name: tpl ? tpl.name : '',
      mine: (row.assignee === req.user || assignees.includes(req.user)) ? 1 : 0,
    });
    if (tokens.length && items.length >= limit) break;
  }
  if (!tokens.length) {
    items.sort((a, b) => b.mine - a.mine || String(b.last_tested_at || '').localeCompare(String(a.last_tested_at || '')) || b.id - a.id);
    items.splice(limit);
  }
  res.setHeader('Cache-Control', 'no-store');
  res.json({ items, query: q });
});

app.get('/api/projects/:id/tickets', (req, res) => {
  const projectId = Number(req.params.id);
  if (!isAdminReq(req) && !projectActive(projectId)) return deny(res, '项目已停用');
  if (!canRead(projectId, req.user)) return deny(res);
  let template = templateById(Number(req.query.template_id) || 0);
  if (!template || !templateAvailableFor(projectId, template.id)) {
    template = parseTemplate(templatesForProject(projectId)[0]);
  }
  if (!template) return res.status(400).json({ error: '项目还没有工单模板' });
  const fields = template.fields;
  const page = Math.max(1, Number(req.query.page) || 1);
  const pageSize = Math.min(100, Math.max(5, Number(req.query.pageSize) || 8));
  const status = String(req.query.status || 'all');
  const search = String(req.query.search || '').trim();
  const jsonPath = (key) => "json_extract(extra_fields, '$.\"" + key + "\"')";
  const sortMap = {
    proposer: 'proposer',
    assignee: 'assignee',
    updated_at: 'updated_at',
    last_tested_at: 'last_tested_at',
    status: "CASE status WHEN 'rework_1' THEN 1 WHEN 'rework_2' THEN 2 WHEN 'rework_3' THEN 3 WHEN 'testing' THEN 4 WHEN 'feedback' THEN 5 WHEN 'done' THEN 6 ELSE 7 END",
  };
  for (const f of fields) {
    if (!f.sortable) continue;
    sortMap[f.key] = f.system ? f.key : jsonPath(f.key);
  }
  const order = [];
  for (const part of String(req.query.sort || 'last_tested_at:desc').split(',').slice(0, 4)) {
    const [f, d] = part.split(':');
    if (sortMap[f]) order.push(sortMap[f] + ' ' + (d === 'asc' ? 'ASC' : 'DESC'));
  }
  if (!order.length) order.push('last_tested_at DESC');
  const baseWhere = ['project_id = ?', 'template_id = ?'];
  const baseParams = [projectId, template.id];
  const primaryFields = fields.filter((f) => f.primary);
  const searchFields = primaryFields.length ? primaryFields : fields;
  const searchWords = search ? search.split(/\s+/).filter(Boolean).slice(0, 4) : [];
  if (searchWords.length) {
    for (const word of searchWords) {
      const terms = [];
      for (const f of searchFields) {
        terms.push((f.system ? f.key : jsonPath(f.key)) + ' LIKE ?');
        baseParams.push('%' + word + '%');
      }
      baseWhere.push('(' + terms.join(' OR ') + ')');
    }
  }
  const assigneeFilter = String(req.query.assignee || '').trim();
  if (assigneeFilter) {
    if (assigneeFilter === '__unassigned__') baseWhere.push("(COALESCE(assignee, '') = '' AND (assignees IS NULL OR assignees = '' OR assignees = '[]'))");
    else {
      baseWhere.push("(assignee = ? OR EXISTS (SELECT 1 FROM json_each(tickets.assignees) WHERE json_each.value = ?))");
      baseParams.push(assigneeFilter, assigneeFilter);
    }
  }
  const filterOptions = {};
  for (const f of fields.filter((x) => x.primary)) {
    const raw = req.query['filter_' + f.key];
    const value = raw == null ? '' : String(raw).trim();
    if (value) {
      baseWhere.push((f.system ? f.key : jsonPath(f.key)) + ' = ?');
      baseParams.push(value);
    }
    const expr = f.system ? f.key : jsonPath(f.key);
    const opts = db.prepare('SELECT DISTINCT ' + expr + ' AS v FROM tickets WHERE project_id = ? AND template_id = ? AND ' + expr + " IS NOT NULL AND " + expr + " <> '' ORDER BY v LIMIT 200")
      .all(projectId, template.id).map((r) => r.v);
    filterOptions[f.key] = opts;
  }
  const baseSql = baseWhere.join(' AND ');
  const where = [...baseWhere];
  const params = [...baseParams];
  let searchOrder = '';
  const searchOrderParams = [];
  if (search && searchFields.length) {
    const parts = [];
    for (const f of searchFields) {
      const expr = f.system ? f.key : jsonPath(f.key);
      parts.push('CASE WHEN ' + expr + ' = ? THEN 100 WHEN ' + expr + ' LIKE ? THEN 40 ELSE 0 END');
      searchOrderParams.push(search, search + '%');
    }
    searchOrder = '(' + parts.join(' + ') + ') DESC';
  }
  if (searchOrder) order.unshift(searchOrder);
  if (status === 'rework') where.push("status IN ('rework_1','rework_2','rework_3')");
  else if (status === 'testing' || status === 'feedback' || status === 'done') { where.push('status = ?'); params.push(status); }
  const whereSql = where.join(' AND ');
  const total = db.prepare('SELECT COUNT(*) c FROM tickets WHERE ' + whereSql).get(...params).c;
  const rows = db.prepare('SELECT * FROM tickets WHERE ' + whereSql + ' ORDER BY ' + order.join(', ') + ' LIMIT ? OFFSET ?').all(...params, ...searchOrderParams, pageSize, (page - 1) * pageSize);
  const countRows = db.prepare('SELECT status, COUNT(*) c FROM tickets WHERE ' + baseSql + ' GROUP BY status').all(...baseParams);
  const counts = { all: 0, rework: 0, testing: 0, feedback: 0, done: 0 };
  for (const r of countRows) {
    counts.all += r.c;
    if (String(r.status).startsWith('rework_')) counts.rework += r.c;
    else if (r.status === 'testing') counts.testing += r.c;
    else if (r.status === 'feedback') counts.feedback += r.c;
    else if (r.status === 'done') counts.done += r.c;
  }
  res.json({
    items: rows.map(ticketView), total, page, pageSize, counts,
    template: { id: template.id, name: template.name, description: template.description, fields, column_order: template.column_order || [], ticket_count: db.prepare('SELECT COUNT(*) AS c FROM tickets WHERE template_id = ?').get(template.id).c },
    filter_options: filterOptions,
  });
});
app.use('/api/tickets/:id', (req, res, next) => {
  const t = db.prepare('SELECT project_id FROM tickets WHERE id = ?').get(Number(req.params.id));
  if (t && !isAdminReq(req) && !projectActive(t.project_id)) return deny(res, '项目已停用');
  next();
});

function ticketCommentsOf(ticketId) {
  return db.prepare('SELECT id, ticket_id, author, body, mentions, created_at FROM ticket_comments WHERE ticket_id = ? ORDER BY id DESC LIMIT 100').all(ticketId)
    .map((c) => ({ ...c, mentions: parseStringArray(c.mentions) }));
}

app.get('/api/tickets/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM tickets WHERE id = ?').get(Number(req.params.id));
  if (!row) return res.status(404).json({ error: '工单不存在' });
  if (!canRead(row.project_id, req.user)) return deny(res);
  res.json(ticketView(row));
});

// 工单评论（项目可读成员可读；可读成员可发；@提及推通知）
app.get('/api/tickets/:id/comments', (req, res) => {
  const row = db.prepare('SELECT * FROM tickets WHERE id = ?').get(Number(req.params.id));
  if (!row) return res.status(404).json({ error: '工单不存在' });
  if (!canRead(row.project_id, req.user)) return deny(res);
  res.json({ items: ticketCommentsOf(row.id) });
});

app.post('/api/tickets/:id/comments', (req, res) => {
  const row = db.prepare('SELECT * FROM tickets WHERE id = ?').get(Number(req.params.id));
  if (!row) return res.status(404).json({ error: '工单不存在' });
  if (!canRead(row.project_id, req.user)) return deny(res);
  const body = String((req.body && req.body.body) || '').trim();
  if (!body) return res.status(400).json({ error: '请输入评论内容' });
  if (body.length > 2000) return res.status(400).json({ error: '评论过长（最多 2000 字）' });
  // @提及解析：@后跟用户名（Gogs 用户名规则：字母数字-_），只认项目成员
  const mentioned = [];
    const re = /@([\w][\w.-]*)/g;
  let m;
  while ((m = re.exec(body)) !== null) {
    const u = m[1];
    if (u !== req.user && !mentioned.includes(u) && projectMemberExists(row.project_id, u)) mentioned.push(u);
  }
  const now = nowIso();
  const r = db.prepare('INSERT INTO ticket_comments (ticket_id, author, body, mentions, created_at) VALUES (?, ?, ?, ?, ?)')
    .run(row.id, req.user, body, JSON.stringify(mentioned), now);
  touchTicket(row.id);
  auditLog(req, 'ticket.comment', { projectId: row.project_id, filePath: '#' + row.id, detail: '评论工单 #' + row.id });
  // 通知：@提及的人（type=mention，一条/人即时通知）+ 收件人（负责人/提出人，去重后统一一条）
  const ticket = ticketView(row);
  for (const u of mentioned) {
    notifyUser(u, row.id, row.project_id, req.user, 'mention', req.user + ' 在评论中提到了你：' + body.slice(0, 120));
  }
  for (const u of ticketRecipients(row)) {
    if (mentioned.includes(u)) continue;
    notifyUser(u, row.id, row.project_id, req.user, 'comment', req.user + ' 评论了工单：' + body.slice(0, 120));
  }
  broadcastTodos();
  const comment = { id: Number(r.lastInsertRowid), ticket_id: row.id, author: req.user, body, mentions: mentioned, created_at: now };
  for (const u of projectMemberUsernames(row.project_id)) pushUserEvent(u, 'ticket-comment', { ticket_id: row.id, comment });
  res.json({ item: comment });
});

app.delete('/api/tickets/:id/comments/:cid', (req, res) => {
  const row = db.prepare('SELECT * FROM tickets WHERE id = ?').get(Number(req.params.id));
  if (!row) return res.status(404).json({ error: '工单不存在' });
  if (!canRead(row.project_id, req.user)) return deny(res);
  const c = db.prepare('SELECT * FROM ticket_comments WHERE id = ? AND ticket_id = ?').get(Number(req.params.cid), row.id);
  if (!c) return res.status(404).json({ error: '评论不存在' });
  if (c.author !== req.user && !isAdminReq(req)) return deny(res, '只能删除自己的评论');
  db.prepare('DELETE FROM ticket_comments WHERE id = ?').run(c.id);
  touchTicket(row.id);
  auditLog(req, 'ticket.comment.delete', { projectId: row.project_id, filePath: '#' + row.id, detail: '删除评论 #' + c.id });
  for (const u of projectMemberUsernames(row.project_id)) pushUserEvent(u, 'ticket-comment-delete', { ticket_id: row.id, comment_id: c.id });
  res.json({ ok: true });
});

app.patch('/api/tickets/:id/key', (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  if (!row) return res.status(404).json({ error: '工单不存在' });
  if (!canWrite(row.project_id, req.user)) return deny(res);
  const template = templateById(row.template_id);
  if (!template) return res.status(400).json({ error: '工单模板不存在' });
  const oldExtra = parseJsonObject(row.extra_fields);
  const source = req.body && typeof req.body.fields === 'object' && req.body.fields ? req.body.fields : { ...req.body, ...(req.body?.extra_fields || {}) };
  const values = {};
  for (const f of template.fields) {
    let v = source[f.key];
    if (v === undefined) v = f.system ? row[f.key] : oldExtra[f.key];
    v = String(v == null ? '' : v).trim();
    if (f.required && !v) return res.status(400).json({ error: '请填写「' + f.label + '」' });
    values[f.key] = v;
  }
  const wp = values.workpiece_type === undefined ? (row.workpiece_type || '') : values.workpiece_type;
  const op = values.operation_id === undefined ? (row.operation_id || '') : values.operation_id;
  if (wp && !/^[\p{L}\p{N}_][\p{L}\p{N}_.-]*$/u.test(wp)) return res.status(400).json({ error: '工件名格式不正确' });
  if (op && !/^OP\d+$/i.test(op)) return res.status(400).json({ error: '工序 ID 格式不正确' });
  const hasPrimary = template.fields.some((f) => f.primary);
  const hash = keyHashFor(template, values, row.key_hash);
  if (hasPrimary) {
    const conflict = db.prepare('SELECT * FROM tickets WHERE project_id = ? AND template_id = ? AND key_hash = ? AND id <> ?').get(row.project_id, template.id, hash, id);
    if (conflict) return res.status(409).json({ error: '该模板下已存在相同主键的工单', conflict: ticketView(conflict) });
  }
  const extra = {};
  for (const f of template.fields.filter((x) => !x.system)) extra[f.key] = values[f.key];
  db.prepare('UPDATE tickets SET workpiece_type = ?, operation_id = ?, extra_fields = ?, key_hash = ? WHERE id = ?')
    .run(wp, op, JSON.stringify(extra), hash, id);
  touchTicket(id);
  res.json(ticketView(db.prepare('SELECT * FROM tickets WHERE id = ?').get(id)));
});
app.patch('/api/tickets/:id/label', (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  if (!row) return res.status(404).json({ error: '工单不存在' });
  if (!canWrite(row.project_id, req.user)) return deny(res);
  const labelId = req.body?.label_id == null ? null : Number(req.body.label_id);
  if (labelId != null && !db.prepare('SELECT id FROM label_defs WHERE id = ?').get(labelId)) return res.status(400).json({ error: '标签不存在' });
  const note = typeof req.body?.note === 'string' ? req.body.note : row.label_note;
  db.prepare('UPDATE tickets SET label_id = ?, label_note = ? WHERE id = ?').run(labelId, note, id);
  touchTicket(id);
  res.json(ticketView(db.prepare('SELECT * FROM tickets WHERE id = ?').get(id)));
});

app.patch('/api/tickets/:id/status', (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  if (!row) return res.status(404).json({ error: '工单不存在' });
  if (!canRead(row.project_id, req.user)) return deny(res);
  if (!isAdminReq(req) && !projectActive(row.project_id)) return deny(res, '项目已停用');
  const status = String(req.body?.status || '');
  if (!Object.prototype.hasOwnProperty.call(STATUS_LABELS, status)) return res.status(400).json({ error: '状态不合法' });
  if (status === row.status) return res.json(ticketView(row));
  const transitionError = statusTransitionError(row, req.user, status);
  if (transitionError) return res.status(403).json({ error: transitionError });
  const note = String(req.body?.note || '').trim().slice(0, 500);
  const old = row.status;
  const eventAction = status === 'testing' ? '提交测试'
    : status === 'feedback' ? '工艺反馈'
    : status === 'done' ? '验收通过'
    : (old === 'testing' || old === 'feedback') ? '验收退回'
    : old === 'done' ? '重新打开'
    : '调整待修改等级';
  db.exec('BEGIN');
  try {
    db.prepare('UPDATE tickets SET status = ? WHERE id = ?').run(status, id);
    // 离开待修改、或从别的状态重新进入待修改 = 新一轮：清空「我已处理完」标记
    if (!String(status).startsWith('rework') || !String(old).startsWith('rework')) {
      db.prepare("UPDATE tickets SET assignee_done = '{}' WHERE id = ?").run(id);
    }
    db.prepare('INSERT INTO ticket_status_events (ticket_id, from_status, to_status, actor, note, created_at) VALUES (?, ?, ?, ?, ?, ?)')
      .run(id, old, status, req.user, note || eventAction, nowIso());
    db.exec('COMMIT');
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
  const shortNote = note ? '：' + note.slice(0, 160) : '';
  const label = STATUS_LABELS[status] || status;
  const recipients = ticketRecipients(row);
  const notifyAll = (type, textFor) => {
    for (const u of recipients) {
      if (!u || u === req.user) continue;
      notifyUser(u, id, row.project_id, req.user, type, textFor(u));
    }
  };
  if (status === 'testing') {
    notifyAll('testing', (u) => (u === row.proposer ? req.user + ' 已提交测试，请验收' : req.user + ' 已提交测试，等待提出人验收') + shortNote);
  } else if (status === 'feedback') {
    notifyAll('feedback', (u) => (u === row.proposer ? req.user + ' 工艺已反馈，请验收' : req.user + ' 工艺已反馈，等待提出人验收') + shortNote);
  } else if (status === 'done') {
    notifyAll('done', (u) => (u === row.proposer ? req.user + ' 已确认并完成，工单闭环' : req.user + ' 已完成，工单闭环') + shortNote);
  } else if (status.startsWith('rework')) {
    if (old === 'testing' || old === 'feedback') {
      notifyAll('rework', (u) => (u === row.assignee ? req.user + ' 验收退回为「' + label + '」，请继续修改' : req.user + ' 验收退回为「' + label + '」，待修改') + shortNote);
    } else if (old === 'done') {
      notifyAll('reopened', (u) => (u === row.assignee ? req.user + ' 重新打开工单，请继续修改' : req.user + ' 重新打开工单，待修改') + shortNote);
    } else {
      notifyAll('status', () => req.user + ' 将待修改等级调整为「' + label + '」' + shortNote);
    }
  }
  auditLog(req, 'ticket.status', { projectId: row.project_id, filePath: STATUS_LABELS[status], detail: '工单 #' + id + '：' + (STATUS_LABELS[old] || old) + ' → ' + STATUS_LABELS[status] });
  touchTicket(id);
  res.json(ticketView(db.prepare('SELECT * FROM tickets WHERE id = ?').get(id)));
});

// 协办标记自己的部分已完成（主负责人据此汇总后提交待测试）
app.post('/api/tickets/:id/assignee-done', (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  if (!row) return res.status(404).json({ error: '工单不存在' });
  if (!canRead(row.project_id, req.user)) return deny(res);
  if (!isAdminReq(req) && !projectActive(row.project_id)) return deny(res, '项目已停用');
  const owners = ticketAssigneeList(row);
  if (!owners.includes(req.user)) return res.status(403).json({ error: '只有工单负责人可以标记' });
  if (row.assignee === req.user) return res.status(400).json({ error: '主负责人直接提交测试即可' });
  if (!String(row.status || '').startsWith('rework')) return res.status(400).json({ error: '当前状态不需要标记完成' });
  const done = req.body?.done !== false;
  const map = parseJsonObject(row.assignee_done);
  if (done) map[req.user] = nowIso(); else delete map[req.user];
  db.prepare('UPDATE tickets SET assignee_done = ? WHERE id = ?').run(JSON.stringify(map), id);
  const doneCount = owners.filter((u) => map[u]).length;
  if (done && row.assignee && row.assignee !== req.user) {
    notifyUser(row.assignee, id, row.project_id, req.user, 'progress',
      req.user + ' 已处理完（' + doneCount + '/' + owners.length + '），等待你汇总提交测试');
  }
  broadcastTodos();
  auditLog(req, 'ticket.assignee_done', { projectId: row.project_id, filePath: ticketPath(row), detail: '工单 #' + id + '：' + req.user + (done ? ' 标记完成' : ' 撤销完成') });
  touchTicket(id);
  res.json(ticketView(db.prepare('SELECT * FROM tickets WHERE id = ?').get(id)));
});

// 主负责人提醒协办人尽快完成（独立「提醒」消息分类，5 分钟内防重复）
app.post('/api/tickets/:id/remind', (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  if (!row) return res.status(404).json({ error: '工单不存在' });
  if (!canRead(row.project_id, req.user)) return deny(res);
  if (!isAdminReq(req) && !projectActive(row.project_id)) return deny(res, '项目已停用');
  const isPrimary = !!row.assignee && row.assignee === req.user;
  if (!isPrimary && !isAdminReq(req)) return res.status(403).json({ error: '只有主负责人可以提醒协办人' });
  // 已完成自己部分的协办人不再打扰
  const doneMap = parseJsonObject(row.assignee_done);
  const others = ticketAssigneeList(row).filter((u) => u && u !== row.assignee && !doneMap[u]);
  if (!others.length) return res.status(400).json({ error: '协办人都已完成，无需提醒' });
  const last = db.prepare("SELECT created_at FROM messages WHERE ticket_id = ? AND type = 'remind' AND actor = ? ORDER BY id DESC LIMIT 1").get(id, req.user);
  if (last && Date.now() - new Date(last.created_at).getTime() < 5 * 60 * 1000) {
    return res.status(429).json({ error: '刚刚提醒过，请 5 分钟后再试' });
  }
  const now = nowIso();
  const path = ticketPath(row);
  const title = '工单提醒 · #T-' + String(id).padStart(3, '0');
  const body = displayNameFor(req.user) + ' 提醒你尽快完成「' + (path || '这张工单') + '」';
  for (const u of others) {
    const r = insertMessage({
      username: u, category: 'notice', actor: req.user, type: 'remind',
      title, body, target_type: 'ticket', target_id: String(id),
      path, project_id: row.project_id, ticket_id: id, created_at: now,
    });
    const msg = messageById(Number(r.lastInsertRowid), u);
    pushUserEvent(u, 'message', { category: 'notice', message: msg || null });
  }
  auditLog(req, 'ticket.remind', { projectId: row.project_id, filePath: '#' + id, detail: '提醒协办：' + others.join('、') });
  res.json({ ok: true, reminded: others });
});

app.patch('/api/tickets/:id/assignee', (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  if (!row) return res.status(404).json({ error: '工单不存在' });
  if (!canWrite(row.project_id, req.user)) return deny(res);
  const username = String(req.body?.username || '').trim();
  if (username && !projectMemberExists(row.project_id, username)) return res.status(400).json({ error: '该用户不是项目成员' });
  const oldList = parseStringArray(row.assignees);
  if (row.assignee && !oldList.includes(row.assignee)) oldList.unshift(row.assignee);
  const nextList = username ? [username] : [];
  db.prepare('UPDATE tickets SET assignee = ?, assignees = ? WHERE id = ?').run(username, JSON.stringify(nextList), id);
  for (const old of oldList) {
    if (nextList.includes(old)) continue;
    deleteTicketMessages(old, id, old === row.proposer ? ['proposer', 'testing', 'feedback'] : []);
    pushUserEvent(old, 'message', { category: 'ticket', removed: true });
  }
  if (username && username !== req.user) notifyUser(username, id, row.project_id, req.user, 'assigned', req.user + ' 把工单指派给你');
  auditLog(req, 'ticket.assign', { projectId: row.project_id, filePath: username || '未指派', detail: '工单 #' + id });
  touchTicket(id);
  res.json(ticketView(db.prepare('SELECT * FROM tickets WHERE id = ?').get(id)));
});

app.patch('/api/tickets/:id/assignees', (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  if (!row) return res.status(404).json({ error: '工单不存在' });
  if (!canWrite(row.project_id, req.user)) return deny(res);
  const raw = Array.isArray(req.body?.assignees) ? req.body.assignees : [];
  const nextList = Array.from(new Set(raw.map((x) => String(x || '').trim()).filter(Boolean))).slice(0, 20);
  let primary = String(req.body?.primary || '').trim();
  if (nextList.length && !primary) primary = nextList[0];
  if (primary && !nextList.includes(primary)) return res.status(400).json({ error: '主负责人必须在指派人列表中' });
  for (const username of nextList) {
    if (!projectMemberExists(row.project_id, username)) return res.status(400).json({ error: username + ' 不是项目成员' });
  }
  const oldList = parseStringArray(row.assignees);
  if (row.assignee && !oldList.includes(row.assignee)) oldList.unshift(row.assignee);
  const oldPrimary = row.assignee || '';
  db.prepare('UPDATE tickets SET assignee = ?, assignees = ? WHERE id = ?').run(primary, JSON.stringify(nextList), id);
  for (const old of oldList) {
    if (nextList.includes(old)) continue;
    deleteTicketMessages(old, id, old === row.proposer ? ['proposer', 'testing', 'feedback'] : []);
    pushUserEvent(old, 'message', { category: 'ticket', removed: true });
  }
  for (const username of nextList) {
    if (oldList.includes(username)) continue;
    if (username === req.user) continue;
    notifyUser(username, id, row.project_id, req.user, 'assigned', req.user + ' 把你设为工单' + (username === primary ? '主负责人' : '协办人'));
  }
  if (primary && primary !== oldPrimary && primary !== req.user && oldList.includes(primary)) {
    notifyUser(primary, id, row.project_id, req.user, 'assigned', req.user + ' 把工单主负责人改为你');
  }
  auditLog(req, 'ticket.assign', { projectId: row.project_id, filePath: primary || '未指派', detail: JSON.stringify({ assignees: nextList, primary }) });
  touchTicket(id);
  res.json(ticketView(db.prepare('SELECT * FROM tickets WHERE id = ?').get(id)));
});

app.patch('/api/tickets/:id/proposer', (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  if (!row) return res.status(404).json({ error: '工单不存在' });
  if (!canRead(row.project_id, req.user)) return deny(res);
  if (!isAdminReq(req) && !projectActive(row.project_id)) return deny(res, '项目已停用');
  const canChange = isAdminReq(req) || isProjectAdminUser(row.project_id, req.user) || row.proposer === req.user || (!row.proposer && canWrite(row.project_id, req.user));
  if (!canChange) return deny(res, '只有当前提出人或项目管理员可以变更提出人');
  const username = String(req.body?.username || '').trim();
  if (!username) return res.status(400).json({ error: '请选择提出人' });
  if (!projectMemberExists(row.project_id, username)) return res.status(400).json({ error: '该用户不是项目成员' });
  const old = row.proposer || '';
  if (old === username) return res.json(ticketView(row));
  db.prepare('UPDATE tickets SET proposer = ? WHERE id = ?').run(username, id);
  if (old && old !== username) {
    deleteTicketMessages(old, id, old === row.assignee ? ['assigned', 'rework', 'done', 'reopened'] : []);
    pushUserEvent(old, 'message', { category: 'ticket', removed: true });
  }
  if (username !== req.user) notifyUser(username, id, row.project_id, req.user, 'proposer', req.user + ' 把你设为工单提出人，待测试 / 工艺已反馈时由你验收');
  auditLog(req, 'ticket.proposer', { projectId: row.project_id, filePath: username, detail: '工单 #' + id + '：' + (old || '未设置') + ' → ' + username });
  touchTicket(id);
  res.json(ticketView(db.prepare('SELECT * FROM tickets WHERE id = ?').get(id)));
});

app.get('/api/my/todos', (req, res) => {
  const admin = isAdminReq(req);
  const rows = db.prepare(`
    SELECT t.*, p.name AS project_name, p.enabled AS project_enabled, tpl.name AS template_name,
      (SELECT MAX(e.created_at) FROM ticket_status_events e WHERE e.ticket_id = t.id) AS status_at,
      COALESCE(
        (SELECT ii.path FROM ticket_issues i2
          JOIN ticket_issue_images ii ON ii.issue_id = i2.id
         WHERE i2.ticket_id = t.id
         ORDER BY i2.id DESC, ii.id ASC LIMIT 1),
        (SELECT ti.path FROM ticket_images ti WHERE ti.ticket_id = t.id ORDER BY ti.id DESC LIMIT 1)
      ) AS thumb_path
    FROM tickets t
    JOIN projects p ON p.id = t.project_id
    LEFT JOIN ticket_templates tpl ON tpl.id = t.template_id
    WHERE (t.assignee = ? OR EXISTS (SELECT 1 FROM json_each(t.assignees) WHERE json_each.value = ?))
      AND t.status IN ('rework_1', 'rework_2', 'rework_3', 'testing', 'feedback')
      AND (COALESCE(p.enabled, 1) <> 0 OR ?)
    ORDER BY CASE t.status WHEN 'rework_1' THEN 1 WHEN 'rework_2' THEN 2 WHEN 'rework_3' THEN 3 WHEN 'testing' THEN 4 WHEN 'feedback' THEN 5 ELSE 6 END,
      COALESCE((SELECT MAX(e.created_at) FROM ticket_status_events e WHERE e.ticket_id = t.id), t.last_tested_at, t.created_at) DESC
    LIMIT 200
  `).all(req.user, req.user, admin ? 1 : 0);
  const visible = rows.filter((r) => admin || canRead(r.project_id, req.user));
  const counts = { all: visible.length, rework: 0, testing: 0, feedback: 0 };
  for (const r of visible) {
    if (String(r.status).startsWith('rework_')) counts.rework++;
    else if (r.status === 'testing') counts.testing++;
    else if (r.status === 'feedback') counts.feedback++;
  }
  res.json({
    counts,
    items: visible.map((r) => ({
      id: r.id, project_id: r.project_id, project_name: r.project_name,
      template_id: r.template_id, template_name: r.template_name || '',
      path: ticketPath(r), status: r.status,
      proposer: r.proposer || '', assignee: r.assignee || '',
      assignees: (() => { const list = parseStringArray(r.assignees); if (r.assignee && !list.includes(r.assignee)) list.unshift(r.assignee); return list; })(),
      is_primary: r.assignee === req.user,
      assignee_total: ticketAssigneeList(r).length,
      assignee_done_count: (() => { const m = parseJsonObject(r.assignee_done); return ticketAssigneeList(r).filter((u) => m[u]).length; })(),
      thumb: r.thumb_path ? '/media/' + r.thumb_path : '',
      last_tested_at: r.last_tested_at || '', status_at: r.status_at || r.created_at || '',
      updated_at: r.updated_at || r.last_tested_at || r.created_at || '',
    })),
  });
});

app.get('/api/events', requireAuth, (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  if (typeof res.flushHeaders === 'function') res.flushHeaders();
  res.write(': connected\n\n');
  const username = req.user;
  if (!eventClients.has(username)) eventClients.set(username, new Set());
  eventClients.get(username).add(res);
  const heartbeat = setInterval(() => {
    try { res.write(': ping\n\n'); } catch {}
  }, 25000);
  const cleanup = () => {
    clearInterval(heartbeat);
    const set = eventClients.get(username);
    if (set) {
      set.delete(res);
      if (!set.size) eventClients.delete(username);
    }
  };
  req.on('close', cleanup);
  req.on('aborted', cleanup);
});

// ================= 个人日志 =================
const JOURNAL_RETENTION_DAYS = Math.max(7, Number(process.env.JOURNAL_RETENTION_DAYS || 30));

app.get('/api/journal', (req, res) => {
  const includeDeleted = req.query.include_deleted === '1';
  const page = Math.max(1, Number(req.query.page) || 1);
  const pageSize = Math.min(100, Math.max(5, Number(req.query.page_size) || 20));
  let where = includeDeleted ? 'username = ?' : "username = ? AND deleted_at IS NULL";
  const args = [req.user];
  const q = String(req.query.q || '').trim();
  if (q) {
    // ≥3 字走 FTS trigram（失败回退 LIKE）
    let ids = null;
    if (q.length >= 3) {
      try {
        db.prepare('SELECT rowid FROM journal_fts WHERE journal_fts MATCH ? LIMIT 1').get('"' + q.replace(/"/g, '""') + '"');
        ids = db.prepare('SELECT rowid FROM journal_fts WHERE journal_fts MATCH ?').all('"' + q.replace(/"/g, '""') + '"').map((r) => r.rowid);
      } catch { ids = null; }
    }
    if (ids) {
      if (!ids.length) return res.json({ items: [], total: 0, page, pageSize });
      where += ' AND id IN (' + ids.map(() => '?').join(',') + ')';
      args.push(...ids);
    } else {
      const like = '%' + q.replace(/[!%_]/g, '!$&') + '%';
      where += " AND (title LIKE ? ESCAPE '!' OR content LIKE ? ESCAPE '!')";
      args.push(like, like);
    }
  }
  const total = db.prepare('SELECT COUNT(*) c FROM journal_entries WHERE ' + where).get(...args).c;
  const rows = db.prepare('SELECT * FROM journal_entries WHERE ' + where + ' ORDER BY pinned DESC, created_at DESC, id DESC LIMIT ? OFFSET ?')
    .all(...args, pageSize, (page - 1) * pageSize);
  res.json({ items: rows.map((r) => journalView(r, req.user)), total, page, pageSize });
});

app.get('/api/journal/shared', (req, res) => {
  const rows = db.prepare("SELECT * FROM journal_entries WHERE deleted_at IS NULL AND shared_to LIKE ? ORDER BY created_at DESC, id DESC LIMIT 200")
    .all('%"' + req.user + '"%');
  const items = rows.filter((r) => journalParseShared(r).includes(req.user)).map((r) => journalView(r, req.user));
  res.json({ items });
});

app.post('/api/journal', (req, res) => {
  const title = String(req.body?.title || '').trim().slice(0, 200);
  const content = String(req.body?.content || '');
  if (!title && !content.trim()) return res.status(400).json({ error: '内容不能为空' });
  if (content.length > 500000) return res.status(400).json({ error: '内容过长' });
  const now = nowIso();
  const r = db.prepare('INSERT INTO journal_entries (username, title, content, shared_to, pinned, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .run(req.user, title, content, '[]', 0, now, now);
  auditLog(req, 'journal.create', { detail: title || '日志 #' + r.lastInsertRowid });
  res.json({ item: journalView(journalLoad(r.lastInsertRowid), req.user) });
});

app.patch('/api/journal/:id', (req, res) => {
  const row = journalLoad(req.params.id);
  if (!row || row.deleted_at) return res.status(404).json({ error: '日志不存在' });
  if (!journalCanWrite(row, req.user)) return deny(res, '只能编辑自己的日志');
  const b = req.body || {};
  const title = b.title === undefined ? row.title : String(b.title || '').trim().slice(0, 200);
  const content = b.content === undefined ? row.content : String(b.content || '');
  if (content.length > 500000) return res.status(400).json({ error: '内容过长' });
  const shared = b.shared_to === undefined ? row.shared_to : JSON.stringify(journalValidShared(row.username, b.shared_to));
  const pinned = b.pinned === undefined ? row.pinned : (b.pinned ? 1 : 0);
  const before = journalParseShared(row);
  const after = JSON.parse(shared);
  db.prepare('UPDATE journal_entries SET title = ?, content = ?, shared_to = ?, pinned = ?, updated_at = ? WHERE id = ?')
    .run(title, content, shared, pinned, nowIso(), row.id);
  auditLog(req, 'journal.update', { detail: title || '日志 #' + row.id });
  // 分享变更 → 通知新增/移除的人
  const added = after.filter((u) => !before.includes(u));
  const removed = before.filter((u) => !after.includes(u));
  for (const u of added) pushUserEvent(u, 'journal-shared', { id: row.id, action: 'add', by: req.user });
  for (const u of removed) pushUserEvent(u, 'journal-shared', { id: row.id, action: 'remove', by: req.user });
  // 已分享条目编辑 → 推给当前接收人（多标签实时同步）
  if (after.length) {
    for (const u of after) pushUserEvent(u, 'journal-change', { id: row.id });
  }
  pushUserEvent(row.username, 'journal-change', { id: row.id });
  res.json({ item: journalView(journalLoad(row.id), req.user) });
});

app.delete('/api/journal/:id', (req, res) => {
  const row = journalLoad(req.params.id);
  if (!row || row.deleted_at) return res.status(404).json({ error: '日志不存在' });
  if (!journalCanWrite(row, req.user)) return deny(res, '只能删除自己的日志');
  db.prepare('UPDATE journal_entries SET deleted_at = ?, updated_at = ? WHERE id = ?').run(nowIso(), nowIso(), row.id);
  auditLog(req, 'journal.delete', { detail: row.title || '日志 #' + row.id });
  for (const u of journalParseShared(row)) pushUserEvent(u, 'journal-shared', { id: row.id, action: 'remove', by: req.user });
  res.json({ ok: true });
});

app.post('/api/journal/:id/restore', (req, res) => {
  const row = journalLoad(req.params.id);
  if (!row || !row.deleted_at) return res.status(404).json({ error: '日志不在回收站' });
  if (!journalCanWrite(row, req.user)) return deny(res, '只能恢复自己的日志');
  db.prepare('UPDATE journal_entries SET deleted_at = NULL, updated_at = ? WHERE id = ?').run(nowIso(), row.id);
  auditLog(req, 'journal.restore', { detail: row.title || '日志 #' + row.id });
  res.json({ item: journalView(journalLoad(row.id), req.user) });
});

app.delete('/api/journal/:id/purge', (req, res) => {
  const row = journalLoad(req.params.id);
  if (!row) return res.status(404).json({ error: '日志不存在' });
  if (!journalCanWrite(row, req.user)) return deny(res, '只能彻底删除自己的日志');
  journalHardDelete(row.id);
  auditLog(req, 'journal.purge', { detail: row.title || '日志 #' + row.id });
  res.json({ ok: true });
});

app.put('/api/journal/:id/images', (req, res) => {
  const row = journalLoad(req.params.id);
  if (!row) return res.status(404).json({ error: '日志不存在' });
  if (!journalCanWrite(row, req.user)) return deny(res);
  const type = String(req.headers['content-type'] || '');
  if (!type.startsWith('image/')) return res.status(400).json({ error: '只支持图片文件' });
  const name = path.basename(String(req.query.name || 'image.png')).replace(/[^w.-一-龥]/g, '_');
  const rel = 'journal/' + row.id + '/' + crypto.randomUUID() + '-' + name;
  saveRaw(req, path.join(DATA_DIR, rel)).then(() => {
    db.prepare('INSERT INTO journal_files (entry_id, path, created_at) VALUES (?, ?, ?)').run(row.id, rel, nowIso());
    auditLog(req, 'journal.image.upload', { filePath: rel });
    res.json({ path: rel, url: '/media/' + rel });
  }).catch((e) => {
    console.error('[journal-image]', e);
    res.status(500).json({ error: '图片保存失败' });
  });
});

app.get('/api/announcement', (req, res) => {
  const rows = db.prepare('SELECT id, title, body, images, active, created_by, created_at FROM announcements WHERE active = 1 ORDER BY id ASC').all();
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    items: rows.map((row) => ({ ...announcementView(req.user, row), images: parseStringArray(row.images) })),
  });
});

// 公告图片上传（管理员，PUT 原始流）
app.put('/api/admin/announcements/images', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const name = path.basename(String(req.query.name || 'image.png')).replace(/[^\w.\-\u4e00-\u9fa5]/g, '_');
  const rel = 'announcements/' + crypto.randomUUID() + '-' + name;
  const type = String(req.headers['content-type'] || '');
  if (!type.startsWith('image/')) return res.status(400).json({ error: '只支持图片文件' });
  saveRaw(req, path.join(DATA_DIR, rel)).then(() => {
    res.json({ path: rel, url: '/media/' + rel });
  }).catch((e) => {
    console.error('[announcement-image]', e);
    res.status(500).json({ error: '图片保存失败' });
  });
});

app.post('/api/admin/announcements', (req, res) => {
  if (!isAdminReq(req)) return deny(res);
  const title = String(req.body?.title || '').trim().slice(0, 120);
  const body = String(req.body?.body || '').trim().slice(0, 4000);
  if (!title || !body) return res.status(400).json({ error: '请填写公告标题和内容' });
  const images = Array.isArray(req.body?.images) ? req.body.images.map((p) => String(p)).filter((p) => /^announcements\/[\w.-]+$/.test(p)).slice(0, 6) : [];
  const now = nowIso();
  db.exec('BEGIN');
  let announcement;
  try {
    // 多公告机制：新公告直接置 active=1，旧的保持 active——前端按未读顺序堆叠弹窗
    const r = db.prepare('INSERT INTO announcements (title, body, active, created_by, created_at, images) VALUES (?, ?, 1, ?, ?, ?)').run(title, body, req.user, now, JSON.stringify(images));
    const id = Number(r.lastInsertRowid);
    for (const username of knownUsernames()) {
      insertMessage({
        username, category: 'announcement', actor: req.user,
        title: '系统公告 · ' + title, body,
        target_type: 'announcement', target_id: String(id),
        created_at: now, source_key: 'announcement:' + id + ':' + username,
        read_at: username === req.user ? now : null,
      });
    }
    announcement = db.prepare('SELECT id, title, body, images, active, created_by, created_at FROM announcements WHERE id = ?').get(id);
    db.exec('COMMIT');
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
  auditLog(req, 'announcement.publish', { detail: title });
  broadcastEvent('announcement', { id: announcement.id });
  broadcastEvent('message', { category: 'announcement' });
  res.json(announcementView(req.user, announcement));
});

const MESSAGE_CATEGORIES = new Set(['ticket', 'file', 'announcement', 'system', 'notice']);
function messageCountsFor(username) {
  const counts = { ticket: { total: 0, unread: 0 }, file: { total: 0, unread: 0 }, announcement: { total: 0, unread: 0 }, system: { total: 0, unread: 0 } };
  const rows = db.prepare('SELECT category, COUNT(*) AS total, SUM(CASE WHEN read_at IS NULL THEN 1 ELSE 0 END) AS unread FROM messages WHERE username = ? GROUP BY category').all(username);
  for (const row of rows) {
    if (!counts[row.category]) counts[row.category] = { total: 0, unread: 0 };
    counts[row.category] = { total: row.total, unread: row.unread || 0 };
  }
  const all = Object.values(counts).reduce((a, c) => ({ total: a.total + c.total, unread: a.unread + c.unread }), { total: 0, unread: 0 });
  counts.all = all;
  return counts;
}

app.get('/api/messages/counts', (req, res) => {
  const counts = messageCountsFor(req.user);
  res.setHeader('Cache-Control', 'no-store');
  res.json({ counts, unread: counts.all.unread });
});

app.get('/api/messages', (req, res) => {
  const category = String(req.query.category || 'all');
  const unreadOnly = category === 'unread';
  const page = Math.max(1, Number(req.query.page) || 1);
  const pageSize = Math.min(100, Math.max(5, Number(req.query.page_size) || 20));
  const where = ['username = ?'];
  const args = [req.user];
  if (unreadOnly) where.push('read_at IS NULL');
  else if (MESSAGE_CATEGORIES.has(category)) { where.push('category = ?'); args.push(category); }
  const keyword = String(req.query.q || '').trim().slice(0, 100);
  if (keyword) {
    let ftsQuery = '';
    if (keyword.length >= 3) {
      try {
        const q = '"' + keyword.replace(/"/g, '""') + '"';
        db.prepare('SELECT rowid FROM messages_fts WHERE messages_fts MATCH ? LIMIT 1').get(q);
        ftsQuery = q;
      } catch { ftsQuery = ''; }
    }
    if (ftsQuery) {
      where.push('id IN (SELECT rowid FROM messages_fts WHERE messages_fts MATCH ?)');
      args.push(ftsQuery);
    } else {
      const like = '%' + keyword.replace(/[!%_]/g, '!$&') + '%';
      where.push("(title LIKE ? ESCAPE '!' OR body LIKE ? ESCAPE '!' OR path LIKE ? ESCAPE '!')");
      args.push(like, like, like);
    }
  }
  const whereSql = where.join(' AND ');
  const total = db.prepare('SELECT COUNT(*) AS c FROM messages WHERE ' + whereSql).get(...args).c;
  const items = db.prepare(`SELECT id, category, actor, title, body, target_type, target_id, path, project_id, ticket_id, is_dir, type, created_at, read_at
    FROM messages WHERE ${whereSql} ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`)
    .all(...args, pageSize, (page - 1) * pageSize);
  const counts = messageCountsFor(req.user);
  res.setHeader('Cache-Control', 'no-store');
  res.json({ items, total, page, page_size: pageSize, counts, unread: counts.all.unread, category });
});

app.post('/api/messages/:id/read', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: '消息 ID 不合法' });
  const row = db.prepare('SELECT id FROM messages WHERE id = ? AND username = ?').get(id, req.user);
  if (!row) return res.status(404).json({ error: '消息不存在' });
  db.prepare('UPDATE messages SET read_at = COALESCE(read_at, ?) WHERE id = ? AND username = ?').run(nowIso(), id, req.user);
  pushUserEvent(req.user, 'message-read', { id });
  res.json({ ok: true });
});

app.post('/api/messages/:id/unread', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: '消息 ID 不合法' });
  const row = db.prepare('SELECT id FROM messages WHERE id = ? AND username = ?').get(id, req.user);
  if (!row) return res.status(404).json({ error: '消息不存在' });
  db.prepare('UPDATE messages SET read_at = NULL WHERE id = ? AND username = ?').run(id, req.user);
  pushUserEvent(req.user, 'message-read', { id });
  res.json({ ok: true });
});

app.post('/api/messages/read-all', (req, res) => {
  const category = String(req.query.category || '');
  if (category && category !== 'all' && !MESSAGE_CATEGORIES.has(category)) return res.status(400).json({ error: '消息分类不合法' });
  if (category && category !== 'all') {
    db.prepare('UPDATE messages SET read_at = COALESCE(read_at, ?) WHERE username = ? AND category = ?').run(nowIso(), req.user, category);
  } else {
    db.prepare('UPDATE messages SET read_at = COALESCE(read_at, ?) WHERE username = ?').run(nowIso(), req.user);
  }
  pushUserEvent(req.user, 'message-read', { all: true, category: category || 'all' });
  res.json({ ok: true });
});

// 打开工单时一次性已读该工单的全部未读消息（横幅/铃铛/消息中心同步）
app.post('/api/tickets/:id/read-messages', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ error: '工单 ID 不合法' });
  const r = db.prepare('UPDATE messages SET read_at = COALESCE(read_at, ?) WHERE username = ? AND ticket_id = ? AND read_at IS NULL').run(nowIso(), req.user, id);
  if (r.changes > 0) pushUserEvent(req.user, 'message-read', { ticket: id });
  res.json({ ok: true, changed: r.changes });
});

function issueView(row) {
  if (!row) return null;
  return { id: row.id, ticket_id: row.ticket_id, title: row.title, description: row.description || '', created_by: row.created_by || '', created_at: row.created_at, updated_at: row.updated_at, images: issueImages(row.id) };
}

app.post('/api/tickets/:id/issues', (req, res) => {
  const ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(Number(req.params.id));
  if (!ticket) return res.status(404).json({ error: '工单不存在' });
  if (!canWrite(ticket.project_id, req.user)) return deny(res);
  const title = String(req.body?.title || '说明').trim().slice(0, 80) || '说明';
  const description = String(req.body?.description || '').trim().slice(0, 4000);
  const issue = createTicketIssue(ticket.id, title, req.user, nowIso());
  if (description) db.prepare('UPDATE ticket_issues SET description = ? WHERE id = ?').run(description, issue.id);
  auditLog(req, 'issue.create', { projectId: ticket.project_id, filePath: title, detail: '工单 #' + ticket.id });
  for (const u of ticketRecipients(ticket)) notifyUser(u, ticket.id, ticket.project_id, req.user, 'issue', req.user + ' 添加了说明');
  res.json(issueView(db.prepare('SELECT * FROM ticket_issues WHERE id = ?').get(issue.id)));
});

app.patch('/api/issues/:id', (req, res) => {
  const issue = db.prepare('SELECT * FROM ticket_issues WHERE id = ?').get(Number(req.params.id));
  if (!issue) return res.status(404).json({ error: '说明不存在' });
  const ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(issue.ticket_id);
  if (!ticket) return res.status(404).json({ error: '工单不存在' });
  if (!canWrite(ticket.project_id, req.user)) return deny(res);
  const title = req.body?.title === undefined ? issue.title : String(req.body.title || '').trim().slice(0, 80);
  const description = req.body?.description === undefined ? issue.description : String(req.body.description || '').trim().slice(0, 4000);
  db.prepare('UPDATE ticket_issues SET title = ?, description = ?, updated_at = ? WHERE id = ?').run(title, description, nowIso(), issue.id);
  auditLog(req, 'issue.update', { projectId: ticket.project_id, filePath: title, detail: '工单 #' + ticket.id });
  for (const u of ticketRecipients(ticket)) notifyUser(u, ticket.id, ticket.project_id, req.user, 'issue', req.user + ' 更新了说明');
  res.json(issueView(db.prepare('SELECT * FROM ticket_issues WHERE id = ?').get(issue.id)));
});

app.delete('/api/issues/:id', (req, res) => {
  const issue = db.prepare('SELECT * FROM ticket_issues WHERE id = ?').get(Number(req.params.id));
  if (!issue) return res.json({ ok: true });
  const ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(issue.ticket_id);
  if (!ticket) return res.status(404).json({ error: '工单不存在' });
  if (!canWrite(ticket.project_id, req.user)) return deny(res);
  const imgs = db.prepare('SELECT * FROM ticket_issue_images WHERE issue_id = ?').all(issue.id);
  for (const img of imgs) { try { fs.unlinkSync(path.join(DATA_DIR, img.path)); } catch {} }
  db.prepare('DELETE FROM ticket_issue_images WHERE issue_id = ?').run(issue.id);
  db.prepare('DELETE FROM ticket_issues WHERE id = ?').run(issue.id);
  auditLog(req, 'issue.delete', { projectId: ticket.project_id, filePath: issue.title, detail: '工单 #' + ticket.id });
  res.json({ ok: true });
});

app.put('/api/issues/:id/images', async (req, res) => {
  const issue = db.prepare('SELECT * FROM ticket_issues WHERE id = ?').get(Number(req.params.id));
  if (!issue) return res.status(404).json({ error: '说明不存在' });
  const ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(issue.ticket_id);
  if (!ticket) return res.status(404).json({ error: '工单不存在' });
  if (!canWrite(ticket.project_id, req.user)) return deny(res);
  const name = path.basename(String(req.query.name || 'image.png')).replace(/[^\w.\-\u4e00-\u9fa5]/g, '_');
  const rel = 'tickets/' + ticket.id + '/issues/' + issue.id + '/' + crypto.randomUUID() + '-' + name;
  try {
    await saveRaw(req, path.join(DATA_DIR, rel));
    db.prepare('INSERT INTO ticket_issue_images (issue_id, path, created_at) VALUES (?, ?, ?)').run(issue.id, rel, nowIso());
    auditLog(req, 'issue.image.upload', { projectId: ticket.project_id, filePath: rel });
    for (const u of ticketRecipients(ticket)) notifyUser(u, ticket.id, ticket.project_id, req.user, 'issue', req.user + ' 在说明里上传了图片');
    res.json(issueView(db.prepare('SELECT * FROM ticket_issues WHERE id = ?').get(issue.id)));
  } catch (e) {
    console.error('[issue-image]', e);
    res.status(500).json({ error: '图片保存失败' });
  }
});

app.delete('/api/issues/:id/images/:imageId', (req, res) => {
  const issue = db.prepare('SELECT * FROM ticket_issues WHERE id = ?').get(Number(req.params.id));
  if (!issue) return res.status(404).json({ error: '说明不存在' });
  const ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(issue.ticket_id);
  if (!ticket) return res.status(404).json({ error: '工单不存在' });
  if (!canWrite(ticket.project_id, req.user)) return deny(res);
  const img = db.prepare('SELECT * FROM ticket_issue_images WHERE id = ? AND issue_id = ?').get(Number(req.params.imageId), issue.id);
  if (!img) return res.status(404).json({ error: '图片不存在' });
  db.prepare('DELETE FROM ticket_issue_images WHERE id = ?').run(img.id);
  try { fs.unlinkSync(path.join(DATA_DIR, img.path)); } catch {}
  res.json(issueView(db.prepare('SELECT * FROM ticket_issues WHERE id = ?').get(issue.id)));
});

app.delete('/api/tickets/:id', (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  if (!row) return res.status(404).json({ error: '工单不存在' });
  if (!canWrite(row.project_id, req.user)) return deny(res);
  db.prepare('DELETE FROM runs WHERE ticket_id = ?').run(id);
  db.prepare('DELETE FROM ticket_images WHERE ticket_id = ?').run(id);
  const issueIds = db.prepare('SELECT id FROM ticket_issues WHERE ticket_id = ?').all(id).map((x) => x.id);
  for (const iid of issueIds) db.prepare('DELETE FROM ticket_issue_images WHERE issue_id = ?').run(iid);
  db.prepare('DELETE FROM ticket_issues WHERE ticket_id = ?').run(id);
  db.prepare('DELETE FROM notifications WHERE ticket_id = ?').run(id);
  db.prepare('DELETE FROM messages WHERE ticket_id = ?').run(id);
  db.prepare('DELETE FROM ticket_status_events WHERE ticket_id = ?').run(id);
  db.prepare('DELETE FROM tickets WHERE id = ?').run(id);
  for (const u of ticketRecipients(row)) pushUserEvent(u, 'message', { category: 'ticket', removed: true });
  try { fs.rmSync(path.join(DATA_DIR, 'tickets', String(id)), { recursive: true, force: true }); } catch {}
  auditLog(req, 'ticket.delete', { projectId: row.project_id, filePath: '#' + id, detail: row.workpiece_type + ' · ' + row.operation_id });
  res.json({ ok: true });
});

app.put('/api/tickets/:id/images', async (req, res) => {
  const id = Number(req.params.id);
  const row = db.prepare('SELECT * FROM tickets WHERE id = ?').get(id);
  if (!row) return res.status(404).json({ error: '工单不存在' });
  if (!canWrite(row.project_id, req.user)) return deny(res);
  const name = path.basename(String(req.query.name || 'image.bin')).replace(/[^\w.\-\u4e00-\u9fa5]/g, '_');
  const rel = `tickets/${id}/images/${Date.now()}-${name}`;
  try {
    await saveRaw(req, path.join(DATA_DIR, rel));
    db.prepare('INSERT INTO ticket_images (ticket_id, path, created_at) VALUES (?, ?, ?)').run(id, rel, nowIso());
    let imgSize = null;
    try { imgSize = fs.statSync(path.join(DATA_DIR, rel)).size; } catch {}
    auditLog(req, 'ticket.image.upload', { projectId: row.project_id, filePath: name, size: imgSize, detail: '工单 #' + id });
    touchTicket(id);
  res.json(ticketView(db.prepare('SELECT * FROM tickets WHERE id = ?').get(id)));
  } catch (e) {
    console.error('[image]', e);
    res.status(500).json({ error: '图片保存失败' });
  }
});

app.delete('/api/tickets/:id/images/:imageId', (req, res) => {
  const id = Number(req.params.id);
  if (!canWrite(projectIdOfTicket(id), req.user)) return deny(res);
  const img = db.prepare('SELECT * FROM ticket_images WHERE id = ? AND ticket_id = ?').get(Number(req.params.imageId), id);
  if (!img) return res.status(404).json({ error: '图片不存在' });
  db.prepare('DELETE FROM ticket_images WHERE id = ?').run(img.id);
  try { fs.unlinkSync(path.join(DATA_DIR, img.path)); } catch {}
  touchTicket(id);
  res.json(ticketView(db.prepare('SELECT * FROM tickets WHERE id = ?').get(id)));
});

async function createOrAppendRun(req, res, projectId, fixedTicketId) {
  const name = String(req.query.name || 'upload.zip');
  const base = path.basename(name).replace(/.zip$/i, '');
  const parsed = parseTaskName(name);
  let posted = {};
  if (req.query.fields) {
    try {
      const v = typeof req.query.fields === 'string' ? JSON.parse(req.query.fields) : req.query.fields;
      if (v && typeof v === 'object' && !Array.isArray(v)) posted = v;
    } catch { return res.status(400).json({ error: '模板字段格式不正确' }); }
  }
  const requestedAssignee = String(req.query.assignee || '').trim();
  const requestedProposer = String(req.query.proposer || '').trim();
  if (requestedAssignee && !projectMemberExists(projectId, requestedAssignee)) return res.status(400).json({ error: '指派人不是项目成员' });
  if (requestedProposer && !projectMemberExists(projectId, requestedProposer)) return res.status(400).json({ error: '提出人不是项目成员' });
  const tmp = path.join(DATA_DIR, 'tmp', crypto.randomUUID() + '.zip');
  try {
    await saveRaw(req, tmp);
    let zipSize = null;
    try { zipSize = fs.statSync(tmp).size; } catch {}
    let ticket;
    let template;
    if (fixedTicketId) {
      ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(fixedTicketId);
      if (!ticket) { fs.unlinkSync(tmp); return res.status(404).json({ error: '工单不存在' }); }
      template = templateById(ticket.template_id);
    } else {
      template = templateById(Number(req.query.template_id) || 0);
      if (!template || !templateAvailableFor(projectId, template.id)) {
        template = parseTemplate(templatesForProject(projectId)[0]);
      }
      if (!template) { fs.unlinkSync(tmp); return res.status(400).json({ error: '请先在「工单模板」中创建模板' }); }
      const values = {};
      for (const f of template.fields) {
        let v = posted[f.key];
        if (v === undefined && f.system) v = req.query[f.key];
        if (v === undefined && parsed && f.key === 'workpiece_type') v = parsed.workpieceType;
        if (v === undefined && parsed && f.key === 'operation_id') v = parsed.operationId;
        v = String(v == null ? '' : v).trim();
        if (f.required && !v) { fs.unlinkSync(tmp); return res.status(400).json({ error: '请填写「' + f.label + '」' }); }
        values[f.key] = v;
      }
      const wp = values.workpiece_type || '';
      const op = values.operation_id || '';
      if (wp && !/^[\p{L}\p{N}_][\p{L}\p{N}_.-]*$/u.test(wp)) { fs.unlinkSync(tmp); return res.status(400).json({ error: '工件名格式不正确（示例 49C97-20010 或 00_9150300003）' }); }
      if (op && !/^OP\d+$/i.test(op)) { fs.unlinkSync(tmp); return res.status(400).json({ error: '工序 ID 格式不正确（示例 OP30）' }); }
      const hasPrimary = template.fields.some((f) => f.primary);
      const hash = keyHashFor(template, values);
      ticket = hasPrimary ? db.prepare('SELECT * FROM tickets WHERE project_id = ? AND template_id = ? AND key_hash = ?').get(projectId, template.id, hash) : null;
      if (!ticket) {
        let labelId = req.query.label_id == null || req.query.label_id === '' ? null : Number(req.query.label_id);
        if (labelId != null && !db.prepare('SELECT id FROM label_defs WHERE id = ?').get(labelId)) { fs.unlinkSync(tmp); return res.status(400).json({ error: '结果标签不存在' }); }
        if (labelId == null) labelId = (defaultLabel() || {}).id || null;
        const extra = {};
        for (const f of template.fields.filter((x) => !x.system)) extra[f.key] = values[f.key];
        const ticketAssignee = resolveFlowUser(projectId, requestedAssignee, template.default_assignee, req.user);
        const ticketProposer = resolveFlowUser(projectId, requestedProposer, template.default_proposer, req.user);
        const r = db.prepare("INSERT INTO tickets (project_id, template_id, workpiece_type, operation_id, extra_fields, key_hash, label_id, label_note, assignee, assignees, proposer, status, created_at, last_tested_at) VALUES (?, ?, ?, ?, ?, ?, ?, '', ?, ?, ?, 'rework_2', ?, ?)")
          .run(projectId, template.id, wp, op, JSON.stringify(extra), hash, labelId, ticketAssignee, JSON.stringify([ticketAssignee]), ticketProposer, nowIso(), parsed ? parsed.testedAt : nowLocal());
        ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(Number(r.lastInsertRowid));
        createTicketIssue(ticket.id, '说明', req.user, nowIso());
        db.prepare('INSERT INTO ticket_status_events (ticket_id, from_status, to_status, actor, note, created_at) VALUES (?, ?, ?, ?, ?, ?)')
          .run(ticket.id, '', 'rework_2', req.user, '创建工单', nowIso());
        if (ticketAssignee !== req.user) notifyUser(ticketAssignee, ticket.id, projectId, req.user, 'assigned', req.user + ' 把工单指派给你，请修改后提交测试');
        if (ticketProposer !== req.user) notifyUser(ticketProposer, ticket.id, projectId, req.user, 'proposer', req.user + ' 把你设为工单提出人，待测试 / 工艺已反馈时由你验收');
      }
    }
    const testedAt = req.query.tested_at ? String(req.query.tested_at) : (parsed ? parsed.testedAt : nowLocal());
    const runId = crypto.randomUUID();
    const relDir = `tickets/${ticket.id}/runs/${runId}`;
    const extractDir = path.join(DATA_DIR, relDir);
    fs.mkdirSync(extractDir, { recursive: true });
    await extractZip(tmp, extractDir);
    fs.unlinkSync(tmp);
    db.prepare('INSERT INTO runs (ticket_id, task_name, tested_at, uploaded_by, dir, created_at) VALUES (?, ?, ?, ?, ?, ?)').run(ticket.id, parsed ? parsed.taskName : base, testedAt, req.user, relDir, nowIso());
    // 最近测试时间 = 最新一次上传的任务包时间
    db.prepare('UPDATE tickets SET last_tested_at = (SELECT tested_at FROM runs WHERE ticket_id = ? ORDER BY id DESC LIMIT 1) WHERE id = ?').run(ticket.id, ticket.id);
    const pruned = pruneTicketRuns(ticket.id);
    if (pruned.deleted) auditLog(req, 'ticket.run.prune', { projectId: ticket.project_id, detail: '工单 #' + ticket.id + ' 清理 ' + pruned.deleted + ' 份旧测试结果（保留最近 ' + RUN_KEEP_LIMIT + ' 份）' });
    touchTicket(ticket.id);
    auditLog(req, 'ticket.upload', { projectId: ticket.project_id, filePath: parsed ? parsed.taskName : base, size: zipSize, detail: '工单 #' + ticket.id });
    touchTicket(ticket.id);
    touchTicket(ticket.id);
  res.json(ticketView(db.prepare('SELECT * FROM tickets WHERE id = ?').get(ticket.id)));
  } catch (e) {
    console.error('[upload]', e);
    try { fs.unlinkSync(tmp); } catch {}
    res.status(500).json({ error: '上传或解压失败' });
  }
}
function folderSessionFile(runId) {
  return path.join(DATA_DIR, 'tmp', 'folder-' + runId + '.json');
}
function readFolderSession(runId) {
  try { return JSON.parse(fs.readFileSync(folderSessionFile(runId), 'utf8')); }
  catch { return null; }
}
function folderStats(dir) {
  let files = 0, size = 0;
  if (!fs.existsSync(dir)) return { files, size };
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, d.name);
    if (d.isDirectory()) { const sub = folderStats(full); files += sub.files; size += sub.size; }
    else if (d.isFile()) { files++; try { size += fs.statSync(full).size; } catch {} }
  }
  return { files, size };
}

app.post('/api/projects/:id/tickets/folder/init', (req, res) => {
  const projectId = Number(req.params.id);
  if (!isAdminReq(req) && !projectActive(projectId)) return deny(res, '项目已停用');
  if (!canWrite(projectId, req.user)) return deny(res);
  const rawName = String(req.body?.name || 'task').replace(/[\/\\]/g, '_');
  const base = rawName.replace(/\.zip$/i, '');
  const parsed = parseTaskName(rawName);
  let ticket = null;
  let taskName = parsed ? parsed.taskName : base;
  let testedAt = String(req.body?.tested_at || '').trim() || (parsed ? parsed.testedAt : nowLocal());
  let createdTicket = false;
  if (req.body?.ticket_id) {
    ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(Number(req.body.ticket_id));
    if (!ticket || ticket.project_id !== projectId) return res.status(404).json({ error: '工单不存在' });
  } else {
    const requestedAssignee = String(req.body?.assignee || '').trim();
    const requestedProposer = String(req.body?.proposer || '').trim();
    if (requestedAssignee && !projectMemberExists(projectId, requestedAssignee)) return res.status(400).json({ error: '指派人不是项目成员' });
    if (requestedProposer && !projectMemberExists(projectId, requestedProposer)) return res.status(400).json({ error: '提出人不是项目成员' });
    let template = templateById(Number(req.body?.template_id) || 0);
    if (!template || !templateAvailableFor(projectId, template.id)) {
      template = parseTemplate(templatesForProject(projectId)[0]);
    }
    if (!template) return res.status(400).json({ error: '请先创建工单模板' });
    const posted = req.body?.fields && typeof req.body.fields === 'object' ? req.body.fields : {};
    const values = {};
    for (const f of template.fields) {
      let v = posted[f.key];
      if (v === undefined && parsed && f.key === 'workpiece_type') v = parsed.workpieceType;
      if (v === undefined && parsed && f.key === 'operation_id') v = parsed.operationId;
      v = String(v == null ? '' : v).trim();
      if (f.required && !v) return res.status(400).json({ error: '请填写「' + f.label + '」' });
      values[f.key] = v;
    }
    const wp = values.workpiece_type || '';
    const op = values.operation_id || '';
    if (wp && !/^[\p{L}\p{N}_][\p{L}\p{N}_.-]*$/u.test(wp)) return res.status(400).json({ error: '工件名格式不正确' });
    if (op && !/^OP\d+$/i.test(op)) return res.status(400).json({ error: '工序 ID 格式不正确' });
    const hasPrimary = template.fields.some((f) => f.primary);
    const hash = keyHashFor(template, values);
    ticket = hasPrimary ? db.prepare('SELECT * FROM tickets WHERE project_id = ? AND template_id = ? AND key_hash = ?').get(projectId, template.id, hash) : null;
    if (!ticket) {
      let labelId = req.body?.label_id == null || req.body.label_id === '' ? null : Number(req.body.label_id);
      if (labelId != null && !db.prepare('SELECT id FROM label_defs WHERE id = ?').get(labelId)) return res.status(400).json({ error: '结果标签不存在' });
      if (labelId == null) labelId = (defaultLabel() || {}).id || null;
      const extra = {};
      for (const f of template.fields.filter((x) => !x.system)) extra[f.key] = values[f.key];
      const ticketAssignee = resolveFlowUser(projectId, requestedAssignee, template.default_assignee, req.user);
      const ticketProposer = resolveFlowUser(projectId, requestedProposer, template.default_proposer, req.user);
      const r = db.prepare("INSERT INTO tickets (project_id, template_id, workpiece_type, operation_id, extra_fields, key_hash, label_id, label_note, assignee, assignees, proposer, status, created_at, last_tested_at) VALUES (?, ?, ?, ?, ?, ?, ?, '', ?, ?, ?, 'rework_2', ?, ?)")
        .run(projectId, template.id, wp, op, JSON.stringify(extra), hash, labelId, ticketAssignee, JSON.stringify([ticketAssignee]), ticketProposer, nowIso(), testedAt);
      ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(Number(r.lastInsertRowid));
      createTicketIssue(ticket.id, '说明', req.user, nowIso());
      db.prepare('INSERT INTO ticket_status_events (ticket_id, from_status, to_status, actor, note, created_at) VALUES (?, ?, ?, ?, ?, ?)')
        .run(ticket.id, '', 'rework_2', req.user, '创建工单', nowIso());
      if (ticketAssignee !== req.user) notifyUser(ticketAssignee, ticket.id, projectId, req.user, 'assigned', req.user + ' 把工单指派给你，请修改后提交测试');
      if (ticketProposer !== req.user) notifyUser(ticketProposer, ticket.id, projectId, req.user, 'proposer', req.user + ' 把你设为工单提出人，待测试 / 工艺已反馈时由你验收');
      createdTicket = true;
    }
  }
  const runId = crypto.randomUUID();
  const relDir = 'tickets/' + ticket.id + '/runs/' + runId;
  fs.mkdirSync(path.join(DATA_DIR, relDir), { recursive: true });
  const session = {
    runId, ticketId: ticket.id, projectId: ticket.project_id, user: req.user,
    taskName, testedAt, relDir, createdTicket, createdAt: nowIso(),
  };
  fs.writeFileSync(folderSessionFile(runId), JSON.stringify(session));
  res.json({ run_id: runId, ticket: ticketView(ticket), task_name: taskName, tested_at: testedAt });
});

app.put('/api/runs/:runId/files', async (req, res) => {
  const runId = String(req.params.runId || '');
  const session = readFolderSession(runId);
  if (!session) return res.status(404).json({ error: '上传会话不存在或已结束' });
  if (session.user !== req.user) return deny(res);
  const rel = safeRel(String(req.query.path || ''));
  if (!rel) return res.status(400).json({ error: '路径非法' });
  const root = path.join(DATA_DIR, session.relDir);
  const target = safeJoin(root, rel);
  if (!target) return res.status(400).json({ error: '路径非法' });
  try {
    await saveRaw(req, target);
    res.json({ ok: true, path: rel });
  } catch (e) {
    console.error('[folder-file]', e);
    res.status(500).json({ error: '文件写入失败' });
  }
});

app.get('/api/runs/:id/download', (req, res) => {
  const run = db.prepare('SELECT * FROM runs WHERE id = ?').get(Number(req.params.id));
  if (!run) return res.status(404).json({ error: '测试记录不存在' });
  const ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(run.ticket_id);
  if (!ticket) return res.status(404).json({ error: '工单不存在' });
  if (!canRead(ticket.project_id, req.user)) return deny(res);
  const root = path.join(DATA_DIR, run.dir);
  if (!fs.existsSync(root)) return res.status(404).json({ error: '资料包目录不存在' });
  const zip = new yazl.ZipFile();
  let fileCount = 0;
  const addDir = (dir, rel) => {
    for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, d.name);
      const next = rel ? rel + '/' + d.name : d.name;
      if (d.isDirectory()) {
        if (!fs.readdirSync(full).length) { try { zip.addEmptyDirectory(next + '/'); } catch {} }
        addDir(full, next);
      } else if (d.isFile()) { zip.addFile(full, next); fileCount++; }
    }
  };
  try { addDir(root, ''); } catch (e) { return res.status(500).json({ error: '读取资料包失败' }); }
  if (!fileCount) return res.status(400).json({ error: '资料包为空，无法下载 ZIP' });
  const base = String(run.task_name || 'task').replace(/\.zip$/i, '').replace(/[\/\\:*?"<>|]/g, '_');
  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(base + '.zip')}`);
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  auditLog(req, 'run.download', { projectId: ticket.project_id, filePath: base + '.zip', detail: '工单 #' + ticket.id + ' · ' + fileCount + ' 个文件' });
  zip.outputStream.on('error', (e) => {
    console.error('[run-download]', e.message);
    try { res.destroy(); } catch {}
  });
  zip.end();
  zip.outputStream.pipe(res);
});

app.get('/api/runs/:id/manifest', (req, res) => {
  const run = db.prepare('SELECT * FROM runs WHERE id = ?').get(Number(req.params.id));
  if (!run) return res.status(404).json({ error: '测试记录不存在' });
  const ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(run.ticket_id);
  if (!ticket) return res.status(404).json({ error: '工单不存在' });
  if (!canRead(ticket.project_id, req.user)) return deny(res);
  const root = path.join(DATA_DIR, run.dir);
  if (!fs.existsSync(root)) return res.status(404).json({ error: '资料包目录不存在' });
  const files = [];
  const dirs = [];
  const walk = (dir, rel) => {
    for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, d.name);
      const next = rel ? rel + '/' + d.name : d.name;
      if (d.isDirectory()) { dirs.push(next); walk(full, next); }
      else if (d.isFile()) {
        let size = 0;
        try { size = fs.statSync(full).size; } catch {}
        files.push({ path: next, size });
      }
    }
  };
  try { walk(root, ''); } catch (e) { return res.status(500).json({ error: '读取资料包失败' }); }
  files.sort((a, b) => a.path.localeCompare(b.path));
  dirs.sort((a, b) => a.localeCompare(b));
  const base = String(run.task_name || 'task').replace(/\.zip$/i, '').replace(/[\/\\:*?"<>|]/g, '_');
  if (req.query.download === '1') {
    auditLog(req, 'run.download.folder', { projectId: ticket.project_id, filePath: base + '/', detail: '文件夹 · 工单 #' + ticket.id + ' · ' + files.length + ' 个文件' });
  }
  res.json({ name: base, files, dirs, total: files.length });
});

app.get('/api/runs/:id/file', (req, res) => {
  const run = db.prepare('SELECT * FROM runs WHERE id = ?').get(Number(req.params.id));
  if (!run) return res.status(404).json({ error: '测试记录不存在' });
  const ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(run.ticket_id);
  if (!ticket) return res.status(404).json({ error: '工单不存在' });
  if (!canRead(ticket.project_id, req.user)) return deny(res);
  const rel = safeRel(String(req.query.path || ''));
  if (!rel) return res.status(400).json({ error: '路径非法' });
  const root = path.join(DATA_DIR, run.dir);
  const target = safeJoin(root, rel);
  if (!target) return res.status(400).json({ error: '路径非法' });
  let st;
  try { st = fs.lstatSync(target); } catch { return res.status(404).json({ error: '文件不存在' }); }
  if (!st.isFile() || st.isSymbolicLink()) return res.status(400).json({ error: '不是普通文件' });
  res.setHeader('Content-Type', 'application/octet-stream');
  res.setHeader('Content-Length', st.size);
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(path.basename(target))}`);
  const stream = fs.createReadStream(target);
  stream.on('error', () => { if (res.headersSent) res.destroy(); else res.status(500).json({ error: '读取文件失败' }); });
  stream.pipe(res);
});

app.post('/api/runs/:runId/finalize', (req, res) => {
  const runId = String(req.params.runId || '');
  const session = readFolderSession(runId);
  if (!session) return res.status(404).json({ error: '上传会话不存在或已结束' });
  if (session.user !== req.user) return deny(res);
  const ticket = db.prepare('SELECT * FROM tickets WHERE id = ?').get(session.ticketId);
  if (!ticket) return res.status(404).json({ error: '工单不存在' });
  const dir = path.join(DATA_DIR, session.relDir);
  const stats = folderStats(dir);
  if (!stats.files) return res.status(400).json({ error: '任务文件夹为空' });
  const testedAt = String(req.body?.tested_at || session.testedAt || nowLocal());
  const taskName = String(req.body?.task_name || session.taskName || 'task');
  db.prepare('INSERT INTO runs (ticket_id, task_name, tested_at, uploaded_by, dir, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(ticket.id, taskName, testedAt, req.user, session.relDir, nowIso());
  db.prepare('UPDATE tickets SET last_tested_at = (SELECT tested_at FROM runs WHERE ticket_id = ? ORDER BY id DESC LIMIT 1) WHERE id = ?').run(ticket.id, ticket.id);
  const pruned = pruneTicketRuns(ticket.id);
  if (pruned.deleted) auditLog(req, 'ticket.run.prune', { projectId: ticket.project_id, detail: '工单 #' + ticket.id + ' 清理 ' + pruned.deleted + ' 份旧测试结果（保留最近 ' + RUN_KEEP_LIMIT + ' 份）' });
  touchTicket(ticket.id);
  auditLog(req, 'ticket.upload', { projectId: ticket.project_id, filePath: taskName, size: stats.size, detail: '工单 #' + ticket.id + ' · 任务文件夹' });
  try { fs.unlinkSync(folderSessionFile(runId)); } catch {}
  touchTicket(ticket.id);
  res.json(ticketView(db.prepare('SELECT * FROM tickets WHERE id = ?').get(ticket.id)));
});

app.delete('/api/runs/:runId', (req, res) => {
  const runId = String(req.params.runId || '');
  const session = readFolderSession(runId);
  if (!session) return res.json({ ok: true });
  if (session.user !== req.user) return deny(res);
  try { fs.rmSync(path.join(DATA_DIR, session.relDir), { recursive: true, force: true }); } catch {}
  try { fs.unlinkSync(folderSessionFile(runId)); } catch {}
  if (session.createdTicket) {
    const runs = db.prepare('SELECT COUNT(*) AS c FROM runs WHERE ticket_id = ?').get(session.ticketId).c;
    if (!runs) {
      db.prepare('DELETE FROM notifications WHERE ticket_id = ?').run(session.ticketId);
      db.prepare('DELETE FROM messages WHERE ticket_id = ?').run(session.ticketId);
      db.prepare('DELETE FROM ticket_status_events WHERE ticket_id = ?').run(session.ticketId);
      db.prepare('DELETE FROM tickets WHERE id = ?').run(session.ticketId);
    }
  }
  res.json({ ok: true });
});

app.post('/api/projects/:id/tickets/upload', (req, res) => {
  const projectId = Number(req.params.id);
  if (!isAdminReq(req) && !projectActive(projectId)) return deny(res, '项目已停用');
  if (!canWrite(projectId, req.user)) return deny(res);
  createOrAppendRun(req, res, projectId, null);
});
app.post('/api/tickets/:id/runs/upload', (req, res) => {
  const t = db.prepare('SELECT * FROM tickets WHERE id = ?').get(Number(req.params.id));
  if (!t) return res.status(404).json({ error: '工单不存在' });
  if (!canWrite(t.project_id, req.user)) return deny(res);
  createOrAppendRun(req, res, t.project_id, t.id);
});

function cabinetRoot() {
  const root = path.join(DATA_DIR, 'cabinet', 'shared');
  fs.mkdirSync(root, { recursive: true });
  return root;
}

function safeJoin(root, rel) {
  const target = path.resolve(root, '.' + path.sep + String(rel || ''));
  if (target !== root && !target.startsWith(root + path.sep)) return null;
  return target;
}

app.get('/api/files/perms', (req, res) => res.json(filePermsFor(req)));

app.get('/api/files/request-status', (req, res) => {
  if (!req.user) return res.status(401).json({ error: '未登录' });
  const request = db.prepare("SELECT id, username, path, status, created_at FROM file_access_requests WHERE username = ? AND status = 'pending' ORDER BY id DESC LIMIT 1").get(req.user);
  res.json({ pending: !!request, request: request || null });
});

app.post('/api/files/request-access', (req, res) => {
  if (!req.user) return res.status(401).json({ error: '未登录' });
  const fp = filePermsFor(req);
  if (fp.access) return res.json({ ok: true, granted: true });
  if (req.user === ADMIN_USER) return res.json({ ok: true, granted: true });
  const path = String(req.body?.path || '').trim().slice(0, 500);
  const now = nowIso();
  const body = req.user + ' 申请访问文件柜' + (path ? '（文件：' + path + '）' : '');
  const pending = db.prepare("SELECT id, path FROM file_access_requests WHERE username = ? AND status = 'pending' ORDER BY id DESC LIMIT 1").get(req.user);
  if (pending) {
    if (path && path !== pending.path) {
      db.prepare('UPDATE file_access_requests SET path = ? WHERE id = ?').run(path, pending.id);
      db.prepare("UPDATE messages SET path = ?, body = ? WHERE username = ? AND target_type = 'file-access' AND actor = ? AND read_at IS NULL")
        .run(path, body, ADMIN_USER, req.user);
    }
    return res.json({ ok: true, pending: true, request_id: pending.id });
  }
  const rr = db.prepare('INSERT INTO file_access_requests (username, path, status, created_at) VALUES (?, ?, ?, ?)')
    .run(req.user, path, 'pending', now);
  const requestId = Number(rr.lastInsertRowid);
  const title = '文件柜访问申请 · ' + req.user;
  const r = insertMessage({
    username: ADMIN_USER, category: 'system', actor: req.user,
    title, body, target_type: 'file-access', target_id: req.user,
    path, created_at: now,
  });
  const message = r && r.lastInsertRowid ? messageById(Number(r.lastInsertRowid), ADMIN_USER) : null;
  if (message) pushUserEvent(ADMIN_USER, 'message', { category: 'system', message });
  auditLog(req, 'file.access.request', { filePath: path, detail: '申请文件柜访问权限' });
  res.json({ ok: true, pending: false, request_id: requestId });
});

app.get('/api/files', (req, res) => {
  const fp = filePermsFor(req);
  if (!fp.access) return deny(res, '没有文件柜访问权限');
  const root = cabinetRoot();
  const rel = String(req.query.path || '');
  const target = safeJoin(root, rel);
  if (!target) return res.status(400).json({ error: '路径非法' });
  if (!fs.existsSync(target)) return res.json({ path: rel, entries: [] });
  const noteMap = new Map(db.prepare('SELECT path, description, uploader, updated_at FROM file_descriptions').all().map((r) => [r.path, r]));
  const entries = fs.readdirSync(target, { withFileTypes: true }).map((d) => {
    const st = fs.statSync(path.join(target, d.name));
    const relPath = rel ? rel + '/' + d.name : d.name;
    const note = noteMap.get(relPath);
    return {
      name: d.name, is_dir: d.isDirectory(), size: st.size, mtime: st.mtime.toISOString(),
      description: note ? note.description : '',
      description_uploader: note ? note.uploader : '',
      description_updated_at: note ? note.updated_at : '',
    };
  }).sort((a, b) => Number(b.is_dir) - Number(a.is_dir) || a.name.localeCompare(b.name));
  res.json({ path: rel, entries, perms: fp });
});

// 文件柜占用统计：异步遍历（约 4600 个文件），结果缓存 5 分钟
const CABINET_STORAGE_TTL = 5 * 60 * 1000;
let cabinetStorageCache = { at: 0, data: null, scanning: null };
function invalidateCabinetStorage() { cabinetStorageCache.at = 0; }

async function scanCabinetStorage(root) {
  const started = Date.now();
  const total = { bytes: 0, files: 0, dirs: 0 };
  const dirsTop = [];
  const files = [];
  async function walk(dir, rel) {
    let entries = [];
    try { entries = await fsp.readdir(dir, { withFileTypes: true }); } catch { return { bytes: 0, files: 0, dirs: 0 }; }
    const local = { bytes: 0, files: 0, dirs: 0 };
    for (const e of entries) {
      const full = path.join(dir, e.name);
      const childRel = rel ? rel + '/' + e.name : e.name;
      if (e.isDirectory()) {
        const sub = await walk(full, childRel);
        local.bytes += sub.bytes;
        local.files += sub.files;
        local.dirs += 1 + sub.dirs;
      } else if (e.isFile()) {
        let st = null;
        try { st = await fsp.stat(full); } catch { continue; }
        local.bytes += st.size;
        local.files += 1;
        files.push({ path: childRel, name: e.name, size: st.size, mtime: st.mtime.toISOString() });
      }
    }
    return local;
  }
  let top = [];
  try { top = await fsp.readdir(root, { withFileTypes: true }); } catch {}
  for (const e of top) {
    const full = path.join(root, e.name);
    if (e.isDirectory()) {
      const s = await walk(full, e.name);
      total.bytes += s.bytes;
      total.files += s.files;
      total.dirs += 1 + s.dirs;
      dirsTop.push({ name: e.name, bytes: s.bytes, files: s.files, dirs: s.dirs });
    } else if (e.isFile()) {
      let st = null;
      try { st = await fsp.stat(full); } catch { continue; }
      total.bytes += st.size;
      total.files += 1;
      files.push({ path: e.name, name: e.name, size: st.size, mtime: st.mtime.toISOString() });
    }
  }
  files.sort((a, b) => b.size - a.size);
  dirsTop.sort((a, b) => b.bytes - a.bytes);
  return { total, topDirs: dirsTop, topFiles: files.slice(0, 20), scanned_at: new Date().toISOString(), scan_ms: Date.now() - started };
}

app.get('/api/files/storage', async (req, res) => {
  const fp = filePermsFor(req);
  if (!fp.access) return deny(res, '没有文件柜访问权限');
  const now = Date.now();
  if (cabinetStorageCache.data && now - cabinetStorageCache.at < CABINET_STORAGE_TTL) {
    return res.json({ ...cabinetStorageCache.data, cached: true });
  }
  if (!cabinetStorageCache.scanning) {
    cabinetStorageCache.scanning = scanCabinetStorage(cabinetRoot())
      .then((data) => { cabinetStorageCache = { at: Date.now(), data, scanning: null }; return data; })
      .catch((e) => { cabinetStorageCache.scanning = null; throw e; });
  }
  try {
    res.json({ ...(await cabinetStorageCache.scanning), cached: false });
  } catch (e) {
    console.error('[files storage]', e);
    res.status(500).json({ error: '存储统计失败' });
  }
});

app.post('/api/files/note', (req, res) => {
  const fp = filePermsFor(req);
  if (!fp.access || !fp.upload) return deny(res, '没有上传权限');
  const root = cabinetRoot();
  const rel = safeRel(String(req.body?.path || ''));
  if (!rel) return res.status(400).json({ error: '路径非法' });
  const target = safeJoin(root, rel);
  if (!target || !fs.existsSync(target)) return res.status(404).json({ error: '文件或文件夹不存在' });
  const description = String(req.body?.description || '').trim().slice(0, 2000);
  if (!description) return res.status(400).json({ error: '请填写上传说明' });
  const st = fs.statSync(target);
  const now = nowIso();
  db.prepare('INSERT INTO file_descriptions (path, description, uploader, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(path) DO UPDATE SET description = excluded.description, uploader = excluded.uploader, updated_at = excluded.updated_at')
    .run(rel, description, req.user, now);
  const isDir = st.isDirectory();
  const batchCount = Math.max(0, Number(req.body?.batch_count) || 0);
  const title = batchCount > 1
    ? displayNameFor(req.user) + ' 上传了 ' + batchCount + ' 个文件'
    : displayNameFor(req.user) + ' 上传了' + (isDir ? '文件夹' : '文件') + '「' + path.basename(target) + '」';
  for (const username of fileNotifyRecipients()) {
    const r = insertMessage({
      username, category: 'file', actor: req.user, title, body: description,
      target_type: isDir ? 'folder' : 'file', target_id: rel, path: rel, is_dir: isDir,
      created_at: now, read_at: username === req.user ? now : null,
    });
    if (username === req.user || !r || !r.lastInsertRowid) continue;
    const message = messageById(Number(r.lastInsertRowid), username);
    if (message) pushUserEvent(username, 'message', { category: 'file', message });
  }
  const payload = {
    path: rel,
    name: path.basename(target),
    description,
    uploader: req.user,
    is_dir: isDir,
    created_at: now,
  };
  auditLog(req, 'file.note', { filePath: rel, size: isDir ? null : st.size, detail: description.slice(0, 300) });
  res.json({ ok: true, ...payload });
});

app.put('/api/files', async (req, res) => {
  const fp = filePermsFor(req);
  if (!fp.access || !fp.upload) return deny(res, '没有上传权限');
  const root = cabinetRoot();
  const rel = safeRel(String(req.query.path || ''));
  if (!rel) return res.status(400).json({ error: '路径非法' });
  const target = safeJoin(root, rel);
  if (!target) return res.status(400).json({ error: '路径非法' });
  try {
    await saveRaw(req, target);
    let size = null;
    try { size = fs.statSync(target).size; } catch {}
    invalidateCabinetStorage();
    auditLog(req, 'file.upload', { filePath: rel, size });
    res.json({ ok: true, path: rel });
  } catch (e) {
    console.error('[files upload]', e);
    res.status(500).json({ error: '上传失败' });
  }
});

app.post('/api/files/mkdir', (req, res) => {
  const fp = filePermsFor(req);
  if (!fp.access || !fp.upload) return deny(res, '没有上传权限');
  const root = cabinetRoot();
  const rel = safeRel(String(req.query.path || ''));
  if (!rel) return res.status(400).json({ error: '路径非法' });
  const target = safeJoin(root, rel);
  if (!target) return res.status(400).json({ error: '路径非法' });
  fs.mkdirSync(target, { recursive: true });
  invalidateCabinetStorage();
  auditLog(req, 'file.mkdir', { filePath: rel });
  res.json({ ok: true });
});

function cabinetMoveFs(src, dest) {
  try {
    fs.renameSync(src, dest);
  } catch (e) {
    if (e.code !== 'EXDEV') throw e;
    fs.cpSync(src, dest, { recursive: true });
    fs.rmSync(src, { recursive: true, force: true });
  }
}

function cabinetUpdateNotePaths(oldRel, newRel, isDir) {
  try {
    if (!isDir) {
      db.prepare('UPDATE file_descriptions SET path = ? WHERE path = ?').run(newRel, oldRel);
      return;
    }
    const rows = db.prepare('SELECT path FROM file_descriptions WHERE path = ? OR path LIKE ?').all(oldRel, oldRel + '/%');
    const upd = db.prepare('UPDATE file_descriptions SET path = ? WHERE path = ?');
    for (const row of rows) upd.run(newRel + row.path.slice(oldRel.length), row.path);
  } catch (e) { console.error('[files move] descriptions', e.message); }
}

function cabinetMoveCheck(root, fromRel, toDirRel) {
  if (!fromRel || toDirRel === null) return { status: 400, error: '路径非法' };
  const src = safeJoin(root, fromRel);
  const destDir = toDirRel ? safeJoin(root, toDirRel) : root;
  if (!src || !destDir) return { status: 400, error: '路径非法' };
  let srcStat = null;
  try { srcStat = fs.statSync(src); } catch {}
  if (!srcStat) return { status: 404, error: '文件或文件夹不存在' };
  let destStat = null;
  try { destStat = fs.statSync(destDir); } catch {}
  if (!destStat || !destStat.isDirectory()) return { status: 400, error: '目标文件夹不存在' };
  if (srcStat.isDirectory() && (toDirRel === fromRel || toDirRel.startsWith(fromRel + '/'))) {
    return { status: 400, error: '不能移动到文件夹自身或其子目录' };
  }
  const parentRel = path.posix.dirname(fromRel) === '.' ? '' : path.posix.dirname(fromRel);
  if (parentRel === toDirRel) return { status: 400, error: '目标位置与当前位置相同' };
  return { src, destDir, srcStat, destStat };
}

// 把 srcAbs 合并移动到 destDirAbs：
// - 目标无同名项 → 直接移动；
// - 双方都是文件夹 → 递归合并内容（同名文件夹继续合并）；
// - 同名文件或类型冲突 → 自动加 (2)/(3) 保留两份，绝不覆盖。
function cabinetMergeMove(srcAbs, destDirAbs, srcRel, destDirRel, out) {
  const name = path.posix.basename(srcRel);
  const destAbs = path.join(destDirAbs, name);
  const destRel = destDirRel ? destDirRel + '/' + name : name;
  const st = fs.statSync(srcAbs);
  if (!fs.existsSync(destAbs)) {
    cabinetMoveFs(srcAbs, destAbs);
    cabinetUpdateNotePaths(srcRel, destRel, st.isDirectory());
    out.moved += 1;
    return;
  }
  const dstStat = fs.statSync(destAbs);
  if (st.isDirectory() && dstStat.isDirectory()) {
    out.merged += 1;
    try {
      const srcNote = db.prepare('SELECT path FROM file_descriptions WHERE path = ?').get(srcRel);
      const dstNote = db.prepare('SELECT path FROM file_descriptions WHERE path = ?').get(destRel);
      if (srcNote) {
        if (!dstNote) db.prepare('UPDATE file_descriptions SET path = ? WHERE path = ?').run(destRel, srcRel);
        else db.prepare('DELETE FROM file_descriptions WHERE path = ?').run(srcRel);
      }
    } catch (e) { console.error('[files move] merge note', e.message); }
    for (const child of fs.readdirSync(srcAbs)) {
      try {
        cabinetMergeMove(path.join(srcAbs, child), destAbs, srcRel + '/' + child, destRel, out);
      } catch (e) {
        out.errors.push(srcRel + '/' + child + '：' + e.message);
      }
    }
    try { if (!fs.readdirSync(srcAbs).length) fs.rmdirSync(srcAbs); } catch {}
    return;
  }
  const ext = path.extname(name);
  const stem = ext ? name.slice(0, -ext.length) : name;
  let candidate = name;
  let n = 2;
  while (fs.existsSync(path.join(destDirAbs, candidate))) {
    candidate = stem + ' (' + n + ')' + ext;
    n += 1;
    if (n > 999) throw new Error('同名文件过多，无法自动改名');
  }
  const newAbs = path.join(destDirAbs, candidate);
  const newRel = destDirRel ? destDirRel + '/' + candidate : candidate;
  cabinetMoveFs(srcAbs, newAbs);
  cabinetUpdateNotePaths(srcRel, newRel, st.isDirectory());
  out.moved += 1;
  out.renamed.push(srcRel + ' → ' + newRel);
}

app.post('/api/files/move', (req, res) => {
  const fp = filePermsFor(req);
  if (!fp.access || !fp.upload) return deny(res, '没有上传权限');
  const root = cabinetRoot();
  const fromRel = safeRel(String(req.body?.from || ''));
  const toDirRaw = String(req.body?.to_dir || '').replace(/\\/g, '/');
  const toDirRel = toDirRaw ? safeRel(toDirRaw) : '';
  const chk = cabinetMoveCheck(root, fromRel, toDirRel);
  if (chk.error) return res.status(chk.status).json({ error: chk.error });
  const out = { moved: 0, merged: 0, renamed: [], errors: [] };
  try {
    cabinetMergeMove(chk.src, chk.destDir, fromRel, toDirRel, out);
  } catch (e) {
    console.error('[files move]', e);
    return res.status(500).json({ error: '移动失败：' + e.message });
  }
  const base = path.posix.basename(fromRel);
  const destRel = toDirRel ? toDirRel + '/' + base : base;
  invalidateCabinetStorage();
  auditLog(req, 'file.move', {
    filePath: fromRel,
    size: chk.srcStat.isDirectory() ? null : chk.srcStat.size,
    detail: '→ ' + destRel + (out.merged ? '（合并同名文件夹）' : '') + (out.renamed.length ? '（改名 ' + out.renamed.length + '）' : ''),
  });
  res.json({ ok: true, path: destRel, merged: out.merged, renamed: out.renamed, errors: out.errors });
});

app.post('/api/files/move-batch', (req, res) => {
  const fp = filePermsFor(req);
  if (!fp.access || !fp.upload) return deny(res, '没有上传权限');
  const root = cabinetRoot();
  const toDirRaw = String(req.body?.to_dir || '').replace(/\\/g, '/');
  const toDirRel = toDirRaw ? safeRel(toDirRaw) : '';
  if (toDirRel === null) return res.status(400).json({ error: '路径非法' });
  const rawFroms = Array.isArray(req.body?.froms) ? req.body.froms : [];
  if (!rawFroms.length) return res.status(400).json({ error: '请选择要移动的项目' });
  if (rawFroms.length > 200) return res.status(400).json({ error: '一次最多移动 200 项' });
  const seen = new Set();
  const results = [];
  for (const raw of rawFroms) {
    const fromRel = safeRel(String(raw || ''));
    if (!fromRel || seen.has(fromRel)) continue;
    seen.add(fromRel);
    const chk = cabinetMoveCheck(root, fromRel, toDirRel);
    if (chk.error) {
      results.push({ from: fromRel, ok: false, error: chk.error });
      continue;
    }
    const out = { moved: 0, merged: 0, renamed: [], errors: [] };
    try {
      cabinetMergeMove(chk.src, chk.destDir, fromRel, toDirRel, out);
    } catch (e) {
      results.push({ from: fromRel, ok: false, error: '移动失败：' + e.message });
      continue;
    }
    const base = path.posix.basename(fromRel);
    invalidateCabinetStorage();
    auditLog(req, 'file.move', {
      filePath: fromRel,
      size: chk.srcStat.isDirectory() ? null : chk.srcStat.size,
      detail: '→ ' + (toDirRel ? toDirRel + '/' + base : base) + (out.merged ? '（合并）' : ''),
    });
    results.push({
      from: fromRel, ok: true, path: toDirRel ? toDirRel + '/' + base : base,
      merged: out.merged, renamed: out.renamed, errors: out.errors,
    });
  }
  res.json({ ok: true, results });
});

app.get('/api/files/batch-download', (req, res) => {
  const fp = filePermsFor(req);
  if (!fp.access || !fp.download) return deny(res, '没有下载权限');
  const root = cabinetRoot();
  const raw = Array.isArray(req.query.path) ? req.query.path : [req.query.path].filter(Boolean);
  if (!raw.length) return res.status(400).json({ error: '请选择要下载的项目' });
  if (raw.length > 200) return res.status(400).json({ error: '一次最多下载 200 项' });
  const items = [];
  for (const p of raw) {
    const rel = safeRel(String(p || ''));
    if (!rel) continue;
    const abs = safeJoin(root, rel);
    if (abs && fs.existsSync(abs)) items.push({ rel, abs });
  }
  if (!items.length) return res.status(404).json({ error: '没有可下载的项目' });
  const usedNames = new Set();
  const uniqueName = (name) => {
    let candidate = name;
    let n = 2;
    while (usedNames.has(candidate)) {
      const ext = path.extname(name);
      const stem = ext ? name.slice(0, -ext.length) : name;
      candidate = stem + ' (' + n + ')' + ext;
      n += 1;
    }
    usedNames.add(candidate);
    return candidate;
  };
  const zip = new yazl.ZipFile();
  const addDir = (dir, entryName) => {
    const children = fs.readdirSync(dir, { withFileTypes: true });
    if (!children.length) {
      try { zip.addEmptyDirectory(entryName + '/'); } catch {}
      return;
    }
    for (const d of children) {
      const full = path.join(dir, d.name);
      const next = entryName + '/' + d.name;
      if (d.isDirectory()) addDir(full, next);
      else if (d.isFile()) zip.addFile(full, next, { compress: false });
    }
  };
  for (const item of items) {
    let st = null;
    try { st = fs.statSync(item.abs); } catch {}
    if (!st) continue;
    const base = path.basename(item.abs);
    if (st.isDirectory()) addDir(item.abs, uniqueName(base));
    else if (st.isFile()) zip.addFile(item.abs, uniqueName(base), { compress: false });
  }
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', "attachment; filename*=UTF-8''" + encodeURIComponent('文件柜导出-' + stamp + '.zip'));
  zip.outputStream.pipe(res);
  zip.end();
  auditLog(req, 'file.download.folder', { filePath: items.map((x) => x.rel).join(' | ').slice(0, 1000), detail: '批量下载 ' + items.length + ' 项' });
});

app.delete('/api/files', (req, res) => {
  const fp = filePermsFor(req);
  if (!fp.access || !fp.delete) return deny(res, '没有删除权限');
  const root = cabinetRoot();
  const rel = safeRel(String(req.query.path || ''));
  if (!rel) return res.status(400).json({ error: '路径非法' });
  const target = safeJoin(root, rel);
  if (!target) return res.status(400).json({ error: '路径非法' });
  let size = null, isDir = false;
  try { const st = fs.statSync(target); size = st.isDirectory() ? null : st.size; isDir = st.isDirectory(); } catch {}
  try {
    fs.rmSync(target, { recursive: true, force: true });
    db.prepare('DELETE FROM file_descriptions WHERE path = ? OR path LIKE ?').run(rel, rel + '/%');
    invalidateCabinetStorage();
    auditLog(req, 'file.delete', { filePath: rel, size, detail: isDir ? '目录' : null });
    res.json({ ok: true });
  } catch { res.status(500).json({ error: '删除失败' }); }
});

const PREVIEW_MIME = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp',
  bmp: 'image/bmp', avif: 'image/avif', ico: 'image/x-icon',
  mp4: 'video/mp4', webm: 'video/webm', ogv: 'video/ogg', ogg: 'audio/ogg', mov: 'video/quicktime', m4v: 'video/x-m4v',
  mp3: 'audio/mpeg', wav: 'audio/wav', m4a: 'audio/mp4', aac: 'audio/aac', flac: 'audio/flac', oga: 'audio/ogg',
  pdf: 'application/pdf',
  step: 'application/octet-stream', stp: 'application/octet-stream',
};
function previewMime(name) {
  const ext = path.extname(String(name || '')).slice(1).toLowerCase();
  return PREVIEW_MIME[ext] || '';
}

const OFFICE_PREVIEW_EXTS = new Set([
  'doc', 'docx', 'docm', 'dot', 'dotx', 'odt', 'ott', 'rtf', 'wps',
  'xls', 'xlsx', 'xlsm', 'xlsb', 'ods', 'ots', 'csv', 'tsv', 'et',
  'ppt', 'pptx', 'pptm', 'odp', 'otp', 'dps',
  'vsd', 'vsdx', 'odg',
]);
const OFFICE_PREVIEW_CACHE_DIR = path.join(DATA_DIR, 'tmp', 'office-preview-cache');
fs.mkdirSync(OFFICE_PREVIEW_CACHE_DIR, { recursive: true });
const officePreviewJobs = new Map();

function officePreviewExt(name) {
  const ext = path.extname(String(name || '')).slice(1).toLowerCase();
  return OFFICE_PREVIEW_EXTS.has(ext) ? ext : '';
}
function execFileAsync(file, args, options) {
  return new Promise((resolve, reject) => {
    execFile(file, args, options, (error, stdout, stderr) => {
      if (error) {
        error.stdout = stdout || '';
        error.stderr = stderr || '';
        reject(error);
      } else {
        resolve({ stdout, stderr });
      }
    });
  });
}
function cleanupOfficePreviewCache() {
  try {
    const cutoff = Date.now() - 7 * 24 * 3600 * 1000;
    for (const name of fs.readdirSync(OFFICE_PREVIEW_CACHE_DIR)) {
      if (!/\.pdf$/i.test(name)) continue;
      const file = path.join(OFFICE_PREVIEW_CACHE_DIR, name);
      try { if (fs.statSync(file).mtimeMs < cutoff) fs.unlinkSync(file); } catch {}
    }
  } catch {}
}
cleanupOfficePreviewCache();

const SPREADSHEET_PREVIEW_EXTS = new Set(['xls', 'xlsx', 'xlsm', 'xlsb', 'ods', 'ots', 'csv', 'tsv', 'et']);
const OFFICE_PREVIEW_CACHE_VERSION = 'v2';
function isSpreadsheetPreview(name) {
  return SPREADSHEET_PREVIEW_EXTS.has(path.extname(String(name || '')).slice(1).toLowerCase());
}

async function officePreviewPdf(target, rel) {
  const st = fs.statSync(target);
  const key = crypto.createHash('sha1')
    .update(OFFICE_PREVIEW_CACHE_VERSION + '\0' + rel + '\0' + st.size + '\0' + st.mtimeMs)
    .digest('hex');
  const cacheFile = path.join(OFFICE_PREVIEW_CACHE_DIR, key + '.pdf');
  if (fs.existsSync(cacheFile) && fs.statSync(cacheFile).size > 0) return cacheFile;
  if (officePreviewJobs.has(key)) return officePreviewJobs.get(key);
  const job = (async () => {
    const tempRoot = path.join(DATA_DIR, 'tmp', 'office-convert-' + crypto.randomUUID());
    const outDir = path.join(tempRoot, 'out');
    const profile = path.join(tempRoot, 'profile');
    fs.mkdirSync(outDir, { recursive: true });
    fs.mkdirSync(profile, { recursive: true });
    try {
      const pdfFilter = isSpreadsheetPreview(target)
        ? 'pdf:calc_pdf_Export:{"SinglePageSheets":{"type":"boolean","value":"true"}}'
        : 'pdf';
      const args = [
        '--headless', '--norestore', '--nolockcheck', '--nologo', '--nofirststartwizard',
        '-env:UserInstallation=' + pathToFileURL(profile).href,
        '--convert-to', pdfFilter, '--outdir', outDir, target,
      ];
      try {
        await execFileAsync(process.env.SOFFICE_BIN || 'soffice', args, {
          timeout: 180000,
          maxBuffer: 8 * 1024 * 1024,
          env: { ...process.env, HOME: tempRoot },
        });
      } catch (e) {
        const detail = String(e.stderr || e.message || '').trim().slice(-300);
        throw new Error(detail || 'LibreOffice 转换失败');
      }
      const pdfName = fs.readdirSync(outDir).find((name) => /\.pdf$/i.test(name));
      if (!pdfName) throw new Error('转换完成但没有生成 PDF');
      const tmp = cacheFile + '.' + crypto.randomUUID() + '.tmp';
      fs.copyFileSync(path.join(outDir, pdfName), tmp);
      fs.renameSync(tmp, cacheFile);
      return cacheFile;
    } finally {
      try { fs.rmSync(tempRoot, { recursive: true, force: true }); } catch {}
    }
  })();
  officePreviewJobs.set(key, job);
  try { return await job; } finally { officePreviewJobs.delete(key); }
}

app.get('/api/files/office-preview', async (req, res) => {
  const fp = filePermsFor(req);
  if (!fp.access) return deny(res, '没有文件柜访问权限');
  const root = cabinetRoot();
  const rel = safeRel(String(req.query.path || ''));
  if (!rel) return res.status(400).json({ error: '路径非法' });
  const target = safeJoin(root, rel);
  if (!target || !fs.existsSync(target) || !fs.statSync(target).isFile()) return res.status(404).json({ error: '文件不存在' });
  if (!officePreviewExt(target)) return res.status(415).json({ error: '该文件类型不支持 Office 预览' });
  const st = fs.statSync(target);
  auditLog(req, 'file.preview', { filePath: rel, size: st.size, detail: 'office' });
  try {
    const pdfFile = await officePreviewPdf(target, rel);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', "inline; filename*=UTF-8''" + encodeURIComponent(path.basename(target) + '.pdf'));
    res.setHeader('Cache-Control', 'private, max-age=3600');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.sendFile(pdfFile);
  } catch (e) {
    console.error('[office-preview]', rel, e.message);
    res.status(500).json({ error: 'Office 预览转换失败：' + e.message });
  }
});

app.get('/api/files/preview', (req, res) => {
  const fp = filePermsFor(req);
  if (!fp.access) return deny(res, '没有文件柜访问权限');
  const root = cabinetRoot();
  const rel = safeRel(String(req.query.path || ''));
  if (!rel) return res.status(400).json({ error: '路径非法' });
  const target = safeJoin(root, rel);
  if (!target || !fs.existsSync(target) || !fs.statSync(target).isFile()) return res.status(404).json({ error: '文件不存在' });
  const mime = previewMime(target);
  if (!mime) return res.status(415).json({ error: '该文件类型不支持预览' });
  const st = fs.statSync(target);
  const range = req.headers.range;
  if (!range || /^bytes=0-$/.test(String(range))) {
    auditLog(req, 'file.preview', { filePath: rel, size: st.size });
  }
  res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('Content-Type', mime);
  res.setHeader('Content-Disposition', "inline; filename*=UTF-8''" + encodeURIComponent(path.basename(target)));
  res.setHeader('Cache-Control', 'private, max-age=3600');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (!st.size) {
    res.setHeader('Content-Length', '0');
    return res.end();
  }
  if (range) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(String(range));
    if (!m) {
      res.status(416);
      res.setHeader('Content-Range', 'bytes */' + st.size);
      return res.end();
    }
    let start, end;
    if (!m[1] && m[2]) {
      const suffix = Number(m[2]);
      start = Math.max(0, st.size - suffix);
      end = st.size - 1;
    } else {
      start = m[1] ? Number(m[1]) : 0;
      end = m[2] ? Math.min(Number(m[2]), st.size - 1) : st.size - 1;
    }
    if (start > end || start >= st.size) {
      res.status(416);
      res.setHeader('Content-Range', 'bytes */' + st.size);
      return res.end();
    }
    res.status(206);
    res.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + st.size);
    res.setHeader('Content-Length', end - start + 1);
    return fs.createReadStream(target, { start, end }).pipe(res);
  }
  res.setHeader('Content-Length', st.size);
  fs.createReadStream(target).pipe(res);
});

// ── STEP 三角化兜底（服务器端 OCP）──
// occt-import-js（WASM）对个别 STEP 能读出实体却生成 0 个三角面，原生 OCCT
// 可以正常网格化。前端遇到 EMPTY_MESH 时请求这里，把 B-rep 离散成按实体
// 分组的二进制网格缓存起来，后续预览直接复用，无需再跑 WASM 解析。
const STEP_MESH_DIR = path.join(DATA_DIR, 'tmp', 'step-mesh');
fs.mkdirSync(STEP_MESH_DIR, { recursive: true });
const stepMeshJobs = new Map();
let stepMeshChain = Promise.resolve();

function stepMeshKey(target) {
  const st = fs.statSync(target);
  return crypto.createHash('sha1')
    .update(target + '|' + st.size + '|' + Math.round(st.mtimeMs))
    .digest('hex').slice(0, 20);
}

function readStepMeshMeta(key) {
  const metaPath = path.join(STEP_MESH_DIR, key + '.json');
  const binPath = path.join(STEP_MESH_DIR, key + '.bin');
  if (!fs.existsSync(metaPath) || !fs.existsSync(binPath)) return null;
  try {
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
    meta.key = key;
    meta.bytes = fs.statSync(binPath).size;
    return meta;
  } catch (e) {
    return null;
  }
}

function convertStepMesh(target, key) {
  const cached = readStepMeshMeta(key);
  if (cached) return Promise.resolve(cached);
  if (stepMeshJobs.has(key)) return stepMeshJobs.get(key);
  const metaPath = path.join(STEP_MESH_DIR, key + '.json');
  const binPath = path.join(STEP_MESH_DIR, key + '.bin');
  const run = () => new Promise((resolve, reject) => {
    const again = readStepMeshMeta(key);
    if (again) return resolve(again);
    const child = spawn('python3', [path.join(__dirname, 'step-mesh.py'), target, metaPath, binPath, '0.5'], {
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let errTail = '';
    child.stdout.on('data', () => {});
    child.stderr.on('data', (d) => { errTail = (errTail + String(d)).slice(-4000); });
    const killer = setTimeout(() => {
      try { child.kill('SIGKILL'); } catch {}
    }, 10 * 60 * 1000);
    child.on('error', (e) => {
      clearTimeout(killer);
      const err = new Error('转换组件启动失败：' + e.message);
      err.status = 503;
      reject(err);
    });
    child.on('close', (code) => {
      clearTimeout(killer);
      const meta = code === 0 ? readStepMeshMeta(key) : null;
      if (meta) return resolve(meta);
      const tail = errTail.split('\n').filter(Boolean).slice(-2).join(' ');
      const err = new Error(code === 3
        ? '服务器未安装 STEP 转换组件（cadquery-ocp）'
        : 'STEP 三角化失败' + (tail ? '：' + tail : ''));
      err.status = code === 3 ? 503 : 500;
      reject(err);
    });
  });
  // 串行执行：单个 64MB 零件的原生网格化会吃掉数 GB 内存，并发会拖垮服务
  const job = stepMeshChain.then(run);
  stepMeshChain = job.catch(() => {}).then(() => { stepMeshJobs.delete(key); });
  stepMeshJobs.set(key, job);
  return job;
}

app.post('/api/files/step-mesh', (req, res, next) => {
  const fp = filePermsFor(req);
  if (!fp.access) return deny(res, '没有文件柜访问权限');
  const root = cabinetRoot();
  const rel = safeRel(String(req.body?.path || ''));
  if (!rel || !/\.(stp|step)$/i.test(rel)) return res.status(400).json({ error: '路径非法' });
  const target = safeJoin(root, rel);
  if (!target || !fs.existsSync(target) || !fs.statSync(target).isFile()) return res.status(404).json({ error: '文件不存在' });
  const st = fs.statSync(target);
  if (st.size > 512 * 1024 * 1024) return res.status(413).json({ error: '文件超过 512MB，无法云端转换' });
  const key = stepMeshKey(target);
  const started = Date.now();
  convertStepMesh(target, key).then((meta) => {
    auditLog(req, 'file.preview.convert', { filePath: rel, size: st.size, detail: '服务器端 STEP 三角化 ' + meta.stats.triangles + ' 面' });
    res.json({ key: meta.key, meshes: meta.meshes, stats: meta.stats, bytes: meta.bytes, ms: meta.ms, waited: Date.now() - started });
  }).catch((e) => {
    if (e && e.status) return res.status(e.status).json({ error: e.message });
    next(e);
  });
});

app.get('/api/files/step-mesh/cache', (req, res) => {
  const fp = filePermsFor(req);
  if (!fp.access) return deny(res, '没有文件柜访问权限');
  const root = cabinetRoot();
  const rel = safeRel(String(req.query.path || ''));
  if (!rel || !/\.(stp|step)$/i.test(rel)) return res.status(400).json({ error: '路径非法' });
  const target = safeJoin(root, rel);
  if (!target || !fs.existsSync(target) || !fs.statSync(target).isFile()) return res.status(404).json({ error: '文件不存在' });
  const meta = readStepMeshMeta(stepMeshKey(target));
  if (!meta) return res.json({ available: false });
  res.json({ available: true, key: meta.key, meshes: meta.meshes, stats: meta.stats, bytes: meta.bytes });
});

app.get('/api/files/step-mesh/:key.bin', (req, res) => {
  const fp = filePermsFor(req);
  if (!fp.access) return deny(res, '没有文件柜访问权限');
  const key = String(req.params.key || '');
  if (!/^[a-f0-9]{20}$/.test(key)) return res.status(400).json({ error: '标识非法' });
  const binPath = path.join(STEP_MESH_DIR, key + '.bin');
  if (!fs.existsSync(binPath)) return res.status(404).json({ error: '转换结果不存在' });
  const st = fs.statSync(binPath);
  res.setHeader('Content-Type', 'application/octet-stream');
  res.setHeader('Content-Length', st.size);
  res.setHeader('Cache-Control', 'private, max-age=1800');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  fs.createReadStream(binPath).pipe(res);
});

app.get('/api/files/folder-download', (req, res) => {
  const fp = filePermsFor(req);
  if (!fp.access || !fp.download) return deny(res, '没有下载权限');
  const root = cabinetRoot();
  const rel = safeRel(String(req.query.path || ''));
  if (!rel) return res.status(400).json({ error: '路径非法' });
  const target = safeJoin(root, rel);
  if (!target || !fs.existsSync(target) || !fs.statSync(target).isDirectory()) return res.status(404).json({ error: '文件夹不存在' });
  const rootName = path.basename(target) || 'folder';
  const zip = new yazl.ZipFile();
  let fileCount = 0;
  let totalSize = 0;
  const addDir = (dir, entryName) => {
    const children = fs.readdirSync(dir, { withFileTypes: true });
    if (!children.length) {
      try { zip.addEmptyDirectory(entryName + '/'); } catch {}
      return;
    }
    for (const d of children) {
      const full = path.join(dir, d.name);
      const next = entryName + '/' + d.name;
      if (d.isDirectory()) {
        addDir(full, next);
      } else if (d.isFile()) {
        const st = fs.statSync(full);
        zip.addFile(full, next, { compress: false });
        fileCount += 1;
        totalSize += st.size;
      }
    }
  };
  try {
    addDir(target, rootName);
  } catch (e) {
    console.error('[folder-download]', rel, e.message);
    return res.status(500).json({ error: '读取文件夹失败' });
  }
  const filename = rootName.replace(/[\/\\:*?"<>|]/g, '_') + '.zip';
  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', "attachment; filename*=UTF-8''" + encodeURIComponent(filename));
  res.setHeader('Cache-Control', 'no-store');
  auditLog(req, 'file.download.folder', { filePath: rel, size: totalSize, detail: fileCount + ' 个文件' });
  zip.outputStream.on('error', () => { try { res.destroy(); } catch {} });
  zip.end();
  zip.outputStream.pipe(res);
});

app.get('/api/files/download', (req, res) => {
  const fp = filePermsFor(req);
  if (!fp.access || !fp.download) return deny(res, '没有下载权限');
  const root = cabinetRoot();
  const rel = safeRel(String(req.query.path || ''));
  if (!rel) return res.status(400).json({ error: '路径非法' });
  const target = safeJoin(root, rel);
  if (!target || !fs.existsSync(target) || !fs.statSync(target).isFile()) return res.status(404).json({ error: '文件不存在' });
  const st = fs.statSync(target);
  const range = req.headers.range;
  auditLog(req, 'file.download', { filePath: rel, size: st.size, detail: range ? 'Range ' + range : null });
  res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('Content-Type', 'application/octet-stream');
  res.setHeader('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(path.basename(target))}`);
  if (range) {
    const m = /bytes=(\d*)-(\d*)/.exec(range);
    if (m) {
      const start = m[1] ? Number(m[1]) : 0;
      const end = m[2] ? Math.min(Number(m[2]), st.size - 1) : st.size - 1;
      if (start > end || start >= st.size) { res.status(416).setHeader('Content-Range', `bytes */${st.size}`); return res.end(); }
      res.status(206);
      res.setHeader('Content-Range', `bytes ${start}-${end}/${st.size}`);
      res.setHeader('Content-Length', end - start + 1);
      return fs.createReadStream(target, { start, end }).pipe(res);
    }
  }
  res.setHeader('Content-Length', st.size);
  fs.createReadStream(target).pipe(res);
});

app.get('/workbench-ca.crt', (req, res) => {
  const file = path.join(CERT_DIR, 'ca.crt');
  if (!fs.existsSync(file)) return res.status(404).json({ error: '根证书未生成' });
  res.setHeader('Content-Type', 'application/x-x509-ca-cert');
  res.download(file, 'workbench-ca.crt');
});

app.use('/media/tickets', express.static(path.join(DATA_DIR, 'tickets'), { fallthrough: false }));
app.use('/media/announcements', express.static(path.join(DATA_DIR, 'announcements'), { fallthrough: false }));
app.use('/media/journal', express.static(path.join(DATA_DIR, 'journal'), { fallthrough: false }));
app.use('/media/worklogs', express.static(path.join(DATA_DIR, 'worklogs'), { fallthrough: false }));
app.use(express.static(PUBLIC_DIR));
app.get('*', (req, res) => res.sendFile(path.join(PUBLIC_DIR, 'index.html')));

app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  if (err && err.type === 'entity.too.large') return res.status(413).json({ error: '请求内容过大' });
  res.status(500).json({ error: '服务器错误' });
});

const uploadRequestTimeout = Number(process.env.UPLOAD_REQUEST_TIMEOUT_MS || 0);
// 旧「项目日程」已整体改为「项目日志」：首次启动清空旧日程数据（两张表一并删除，系统备份里仍有留存）
try {
  if (!db.prepare("SELECT value FROM app_meta WHERE key = 'worklog_v1'").get()) {
    let legacyTasks = 0;
    try { legacyTasks = db.prepare('SELECT COUNT(*) c FROM project_tasks').get().c; } catch {}
    db.exec('DROP TABLE IF EXISTS project_task_assignees; DROP TABLE IF EXISTS project_tasks;');
    db.prepare("INSERT OR REPLACE INTO app_meta (key, value) VALUES ('worklog_v1', ?)").run(nowIso());
    console.log('[worklog] legacy schedule removed, tasks deleted:', legacyTasks);
  }
} catch (e) { console.error('[worklog] migrate', e.message); }
try {
  if (!db.prepare("SELECT value FROM app_meta WHERE key = 'journal_fts_v1'").get()) {
    db.exec("INSERT INTO journal_fts(journal_fts) VALUES('rebuild')");
    db.prepare("INSERT OR REPLACE INTO app_meta (key, value) VALUES ('journal_fts_v1', ?)").run(nowIso());
    console.log('[journal] fts index rebuilt:', db.prepare('SELECT COUNT(*) c FROM journal_entries').get().c);
  }
} catch (e) { console.error('[journal] fts init', e.message); }
try {
  const built = db.prepare("SELECT value FROM app_meta WHERE key = 'messages_fts_v1'").get();
  if (!built) {
    db.exec("INSERT INTO messages_fts(messages_fts) VALUES('rebuild')");
    db.prepare("INSERT OR REPLACE INTO app_meta (key, value) VALUES ('messages_fts_v1', ?)").run(nowIso());
    console.log('[messages] fts index rebuilt:', db.prepare('SELECT COUNT(*) c FROM messages').get().c);
  }
} catch (e) { console.error('[messages] fts init', e.message); }
try { migrateLegacyMessages(); } catch (e) { console.error('[messages] migrate', e.message); }
try { migrateAnnouncementMessages(); } catch (e) { console.error('[messages] announcements', e.message); }

// ---------- 超时提醒（SLA）----------
// 待修改超 N 天未提交 → 提醒主负责人；待测试/待反馈超 N 天未验收 → 提醒提出人。
// 每个状态段只提醒一次（source_key 去重），扫描周期 6 小时。
const SLA_REWORK_DAYS = Math.max(1, Number(process.env.SLA_REWORK_DAYS || 3));
const SLA_VERIFY_DAYS = Math.max(1, Number(process.env.SLA_VERIFY_DAYS || 2));
function slaScan() {
  try {
    // 首次上线：把存量超时单先静默落库（已读、不推横幅），避免部署瞬间刷屏
    let silent = !db.prepare("SELECT value FROM app_meta WHERE key = 'sla_initialized'").get();
    const now = Date.now();
    const rows = db.prepare(`SELECT t.*,
      (SELECT MAX(e.created_at) FROM ticket_status_events e WHERE e.ticket_id = t.id) AS status_at
      FROM tickets t WHERE t.status IN ('rework_1','rework_2','rework_3','testing','feedback')`).all();
    let sent = 0;
    for (const t of rows) {
      const at = t.status_at || t.created_at;
      const age = (now - new Date(at).getTime()) / 86400000;
      if (!isFinite(age) || age <= 0) continue;
      const rework = String(t.status).startsWith('rework');
      const limit = rework ? SLA_REWORK_DAYS : SLA_VERIFY_DAYS;
      if (age < limit) continue;
      const target = rework ? (t.assignee || '') : (t.proposer || '');
      if (!target) continue;
      const srcKey = 'sla:' + t.id + ':' + t.status + ':' + target;
      const path = ticketPath(t);
      const title = '工单超时提醒 · #T-' + String(t.id).padStart(3, '0');
      const body = '「' + (path || '这张工单') + '」已 ' + Math.floor(age) + ' 天未' + (rework ? '提交修改' : '验收') + '，请尽快处理';
      const r = insertMessage({
        username: target, category: 'notice', actor: 'system', type: 'sla',
        title, body, target_type: 'ticket', target_id: String(t.id), path,
        project_id: t.project_id, ticket_id: t.id, created_at: nowIso(), source_key: srcKey,
        read_at: silent ? nowIso() : null,
      });
      if (!r || !r.changes) continue; // 已提醒过该状态段
      if (silent) continue;
      const msg = messageById(Number(r.lastInsertRowid), target);
      if (msg) pushUserEvent(target, 'message', { category: 'notice', message: msg });
      sent += 1;
    }
    if (silent) db.prepare("INSERT OR REPLACE INTO app_meta (key, value) VALUES ('sla_initialized', ?)").run(nowIso());
    if (sent) console.log('[sla] reminders sent:', sent);
  } catch (e) { console.error('[sla]', e.message); }
}

// ---------- 数据保留策略 ----------
const MESSAGE_RETENTION_DAYS = Math.max(30, Number(process.env.MESSAGE_RETENTION_DAYS || 180));
const AUDIT_RETENTION_DAYS = Math.max(90, Number(process.env.AUDIT_RETENTION_DAYS || 365));
const SESSION_RETENTION_DAYS = Math.max(14, Number(process.env.SESSION_RETENTION_DAYS || 90));
const UNREAD_RETENTION_DAYS = Math.max(60, Number(process.env.UNREAD_RETENTION_DAYS || 365));
function pruneOldData() {
  try {
    const now = Date.now();
    const cut = (days) => new Date(now - days * 86400000).toISOString();
    const r1 = db.prepare("DELETE FROM messages WHERE category != 'announcement' AND read_at IS NOT NULL AND read_at < ?").run(cut(MESSAGE_RETENTION_DAYS));
    const r2 = db.prepare("DELETE FROM messages WHERE category = 'announcement' AND read_at IS NOT NULL AND read_at < ?").run(cut(AUDIT_RETENTION_DAYS));
    const r2b = db.prepare('DELETE FROM messages WHERE read_at IS NULL AND created_at < ?').run(cut(UNREAD_RETENTION_DAYS));
    const r3 = db.prepare("DELETE FROM file_access_requests WHERE status != 'pending' AND COALESCE(handled_at, created_at) < ?").run(cut(MESSAGE_RETENTION_DAYS));
    const r4 = db.prepare('DELETE FROM audit_logs WHERE ts < ?').run(cut(AUDIT_RETENTION_DAYS));
    const r5 = db.prepare('DELETE FROM sessions WHERE created_at < ?').run(cut(SESSION_RETENTION_DAYS));
    let journalPurged = 0;
    try {
      const oldRows = db.prepare('SELECT id FROM journal_entries WHERE deleted_at IS NOT NULL AND deleted_at < ?').all(cut(JOURNAL_RETENTION_DAYS));
      for (const row of oldRows) { journalHardDelete(row.id); journalPurged += 1; }
    } catch (e2) { console.error('[retention] journal', e2.message); }
    // 日志图片：上传后没有保存进日志的孤儿文件，超过 3 天清掉
    let worklogOrphans = 0;
    try {
      const referenced = new Set();
      for (const row of db.prepare('SELECT images FROM project_work_logs').all()) for (const p of parseStringArray(row.images)) referenced.add(p);
      const root = path.join(DATA_DIR, 'worklogs');
      const orphanCut = now - 3 * 86400000;
      for (const projDir of fs.existsSync(root) ? fs.readdirSync(root) : []) {
        const dir = path.join(root, projDir);
        for (const file of fs.readdirSync(dir)) {
          const full = path.join(dir, file);
          try {
            if (!referenced.has('worklogs/' + projDir + '/' + file) && fs.statSync(full).isFile() && fs.statSync(full).mtimeMs < orphanCut) { fs.unlinkSync(full); worklogOrphans += 1; }
          } catch {}
        }
      }
    } catch (e2) { console.error('[retention] worklog images', e2.message); }
    // STEP 三角化缓存（data/tmp/step-mesh）：派生产物，14 天未访问即清掉
    let stepMeshPurged = 0;
    try {
      const meshDir = path.join(DATA_DIR, 'tmp', 'step-mesh');
      const meshCut = now - 14 * 86400000;
      for (const file of fs.existsSync(meshDir) ? fs.readdirSync(meshDir) : []) {
        const full = path.join(meshDir, file);
        try {
          if (fs.statSync(full).isFile() && fs.statSync(full).mtimeMs < meshCut) { fs.unlinkSync(full); stepMeshPurged += 1; }
        } catch {}
      }
    } catch (e2) { console.error('[retention] step mesh', e2.message); }
    // 系统备份按保留天数清理（默认 3 天，硬链接备份删除成本很低）
    let backupsPurged = 0;
    try { backupsPurged = pruneSystemBackups(); } catch (e2) { console.error('[retention] backups', e2.message); }
    // 测试结果按工单只留最近 RUN_KEEP_LIMIT 份（默认 3），旧目录一起删
    let runPurged = 0;
    try {
      const ticketIds = db.prepare('SELECT DISTINCT ticket_id FROM runs').all();
      for (const row of ticketIds) runPurged += pruneTicketRuns(row.ticket_id).deleted;
    } catch (e2) { console.error('[retention] runs', e2.message); }
    const total = r1.changes + r2.changes + r2b.changes + r3.changes + r4.changes + r5.changes;
    if (total || journalPurged || worklogOrphans || stepMeshPurged || runPurged || backupsPurged) console.log(`[retention] cleaned messages=${r1.changes + r2.changes + r2b.changes} (unread ${r2b.changes}) requests=${r3.changes} audits=${r4.changes} sessions=${r5.changes} journalPurged=${journalPurged} worklogOrphanImages=${worklogOrphans} stepMesh=${stepMeshPurged} runs=${runPurged} backups=${backupsPurged}`);
  } catch (e) {
    console.error('[retention]', e.message);
  }
}
// 历史编辑时间回填：取任务包上传 / 说明编辑 / 状态变更里最新的时间
(function backfillUpdatedAt() {
  try {
    const rows = db.prepare('SELECT id, created_at, updated_at FROM tickets').all();
    const upd = db.prepare('UPDATE tickets SET updated_at = ? WHERE id = ?');
    let n = 0;
    for (const r of rows) {
      const cands = [
        r.updated_at,
        (db.prepare('SELECT MAX(created_at) AS c FROM runs WHERE ticket_id = ?').get(r.id) || {}).c,
        (db.prepare('SELECT MAX(updated_at) AS c FROM ticket_issues WHERE ticket_id = ?').get(r.id) || {}).c,
        (db.prepare('SELECT MAX(created_at) AS c FROM ticket_status_events WHERE ticket_id = ?').get(r.id) || {}).c,
        r.created_at,
      ].filter(Boolean).sort((x, y) => (new Date(y).getTime() || 0) - (new Date(x).getTime() || 0));
      const best = cands[0] || r.created_at || '';
      if (best && best !== r.updated_at) { upd.run(best, r.id); n++; }
    }
    if (n) console.log('[updated_at] backfilled', n);
  } catch (e) { console.error('[updated_at]', e.message); }
})();

pruneOldData();
setInterval(pruneOldData, 24 * 3600 * 1000).unref?.();

function humanBytes(n) {
  if (!Number.isFinite(n) || n <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let v = n;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) { v /= 1024; i += 1; }
  return (i === 0 ? Math.round(v) : v.toFixed(v >= 10 ? 0 : 1)) + ' ' + units[i];
}

// 系统健康检查：磁盘占用、备份新鲜度/失败，问题通知管理员（同一天同类只提醒一次）
function sendSystemNotice(title, body, sourceKey) {
  try {
    const r = insertMessage({
      username: ADMIN_USER, category: 'system', actor: '系统', title, body,
      target_type: 'system', target_id: sourceKey, created_at: nowIso(), source_key: sourceKey,
    });
    if (r && r.lastInsertRowid) {
      const msg = messageById(Number(r.lastInsertRowid), ADMIN_USER);
      if (msg) pushUserEvent(ADMIN_USER, 'message', { category: 'system', message: msg });
    }
  } catch (e) { console.error('[health] notify', e.message); }
}
function checkSystemHealth() {
  const day = new Date().toISOString().slice(0, 10);
  try {
    const st = fs.statfsSync(DATA_DIR);
    const total = st.blocks * st.bsize;
    const free = st.bavail * st.bsize;
    const used = (st.blocks - st.bfree) * st.bsize;
    const usedPct = total ? Math.round(used / total * 100) : 0;
    if (usedPct >= HEALTH_DISK_PCT) {
      sendSystemNotice('磁盘空间告急', '数据盘已使用 ' + usedPct + '%（剩余 ' + humanBytes(free) + '），请清理文件柜或扩容。', 'health:disk:' + day);
    }
  } catch (e) { console.error('[health] disk', e.message); }
  try {
    const latest = listSystemBackups()[0] || null;
    const latestMs = latest ? Math.max(Number(latest.mtime) || 0, Date.parse(latest.created_at) || 0) : 0;
    const ageHours = latestMs ? (Date.now() - latestMs) / 3600000 : Infinity;
    const status = readSystemBackupStatus();
    if (!latest || ageHours > 26) {
      sendSystemNotice('系统备份可能失败',
        latest ? '最近一次成功备份是 ' + latest.name + '，距今约 ' + Math.round(ageHours) + ' 小时（应不超过 26 小时）。' : '还没有可用的系统备份，请到管理后台检查。',
        'health:backup:missing:' + day);
    } else if (status && status.status === 'error') {
      const at = Date.parse(status.finished_at || status.started_at || 0);
      if (!at || at > Date.now() - 26 * 3600000) {
        sendSystemNotice('系统备份失败', '最近一次备份报错：' + String(status.error || '未知错误').slice(0, 300), 'health:backup:error:' + day);
      }
    }
  } catch (e) { console.error('[health] backup', e.message); }
}
checkSystemHealth();
setInterval(checkSystemHealth, 30 * 60 * 1000).unref?.();
slaScan();
setInterval(slaScan, 6 * 3600 * 1000).unref?.();
const httpServer = app.listen(PORT, '0.0.0.0', () => {
  console.log(`workbench listening on http://0.0.0.0:${PORT}`);
});
httpServer.requestTimeout = uploadRequestTimeout;
try {
  const tlsKey = path.join(CERT_DIR, 'server.key');
  const tlsCert = path.join(CERT_DIR, 'server.crt');
  if (fs.existsSync(tlsKey) && fs.existsSync(tlsCert)) {
    const httpsServer = https.createServer({ key: fs.readFileSync(tlsKey), cert: fs.readFileSync(tlsCert) }, app);
    httpsServer.requestTimeout = uploadRequestTimeout;
    httpsServer.listen(HTTPS_PORT, '0.0.0.0', () => {
      console.log(`workbench listening on https://0.0.0.0:${HTTPS_PORT}`);
    });
  } else {
    console.log('[https] cert/key not found, HTTPS listener disabled');
  }
} catch (e) {
  console.error('[https]', e.message);
}

setTimeout(() => {
  normalizeSessionUsernames().catch((e) => console.error('[auth] session normalize', e.message));
}, 3000);

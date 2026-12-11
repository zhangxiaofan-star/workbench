'use strict';
const fs = require('fs');
const path = require('path');
const ExcelJS = require('exceljs');

const STATUS = { rework_1: '待修改 · 一级', rework_2: '待修改 · 二级', rework_3: '待修改 · 三级', testing: '待测试', feedback: '工艺已反馈', done: '已完成' };
const val = (v) => v == null ? '' : (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean' ? v : (() => { try { return JSON.stringify(v); } catch { return String(v); } })());
const jstr = (v) => { try { return JSON.stringify(v == null ? null : v); } catch { return ''; } };
const obj = (v) => { try { const x = JSON.parse(v || '{}'); return x && typeof x === 'object' && !Array.isArray(x) ? x : {}; } catch { return {}; } };
const arr = (v) => { try { const x = JSON.parse(v || '[]'); return Array.isArray(x) ? x : []; } catch { return []; } };
function walk(root, base = '') {
  const out = [];
  let entries = [];
  try { entries = fs.readdirSync(path.join(root, base), { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    const rel = base ? base + '/' + e.name : e.name;
    if (e.isDirectory()) out.push(...walk(root, rel));
    else if (e.isFile()) {
      let size = 0, mtime = '';
      try { const st = fs.statSync(path.join(root, rel)); size = st.size; mtime = st.mtime.toISOString(); } catch {}
      out.push({ path: rel, size, mtime });
    }
  }
  return out;
}
function sheet(wb, name, cols) {
  const ws = wb.addWorksheet(name);
  ws.columns = cols.map((c) => ({ header: c[0], key: c[1], width: c[2] || 18 }));
  ws.commit = () => {};
  return ws;
}
const row = (ws, v) => ws.addRow(v);
function imageExt(p) {
  const ext = path.extname(String(p || '')).toLowerCase().slice(1);
  return ['png', 'jpg', 'jpeg', 'gif'].includes(ext) ? (ext === 'jpg' ? 'jpeg' : ext) : '';
}
function imagePathFor(dataDir, rel) {
  try {
    const p = path.join(dataDir, String(rel || '').replace(/\\/g, '/'));
    return fs.existsSync(p) ? p : '';
  } catch { return ''; }
}

async function writeWorkbook({ db, dataDir, outFile, baseUrl = '' }) {
  const mediaRoot = String(baseUrl || '').replace(/\/$/, '');
  const mediaUrl = (p) => mediaRoot + '/media/' + p;
  const wb = new ExcelJS.Workbook();
  const projects = db.prepare('SELECT * FROM projects ORDER BY id').all();
  const pmap = new Map(projects.map((p) => [p.id, p]));
  const templates = db.prepare('SELECT * FROM ticket_templates ORDER BY project_id, id').all();
  const tmap = new Map(templates.map((t) => [t.id, t]));
  const tfields = new Map();
  for (const t of templates) { try { tfields.set(t.id, JSON.parse(t.fields || '[]')); } catch { tfields.set(t.id, []); } }
  const tickets = db.prepare('SELECT * FROM tickets ORDER BY project_id, id').all();
  const ticketById = new Map(tickets.map((t) => [t.id, t]));
  const ticketRef = (t) => {
    if (!t) return '工单已删除';
    const values = { workpiece_type: t.workpiece_type || '', operation_id: t.operation_id || '', ...obj(t.extra_fields) };
    let parts = (tfields.get(t.template_id) || []).filter((f) => f.primary)
      .map((f) => String(values[f.key] == null ? '' : values[f.key]).trim()).filter(Boolean);
    if (!parts.length) parts = [t.workpiece_type, t.operation_id].filter(Boolean);
    return (parts.join(' · ') || ('#T-' + String(t.id).padStart(3, '0'))) + '｜' + (STATUS[t.status] || t.status || '');
  };
  const issues = db.prepare('SELECT i.*, t.workpiece_type, t.operation_id, t.project_id, t.template_id FROM ticket_issues i JOIN tickets t ON t.id = i.ticket_id ORDER BY i.ticket_id, i.id').all();
  const runs = db.prepare('SELECT r.*, t.project_id, t.template_id FROM runs r JOIN tickets t ON t.id = r.ticket_id ORDER BY r.ticket_id, r.id').all();
  const issueCounts = new Map(db.prepare('SELECT ticket_id, COUNT(*) c FROM ticket_issues GROUP BY ticket_id').all().map((r) => [r.ticket_id, r.c]));
  const imageCounts = new Map(db.prepare('SELECT i.ticket_id, COUNT(*) c FROM ticket_issue_images ii JOIN ticket_issues i ON i.id = ii.issue_id GROUP BY i.ticket_id').all().map((r) => [r.ticket_id, r.c]));
  const runCounts = new Map(db.prepare('SELECT ticket_id, COUNT(*) c FROM runs GROUP BY ticket_id').all().map((r) => [r.ticket_id, r.c]));
  const imgsByIssue = new Map();
  for (const im of db.prepare('SELECT * FROM ticket_issue_images ORDER BY id').all()) {
    if (!imgsByIssue.has(im.issue_id)) imgsByIssue.set(im.issue_id, []);
    imgsByIssue.get(im.issue_id).push({ url: mediaUrl(im.path), path: im.path });
  }
  const issuesByTicket = new Map();
  for (const i of issues) {
    if (!issuesByTicket.has(i.ticket_id)) issuesByTicket.set(i.ticket_id, []);
    issuesByTicket.get(i.ticket_id).push(i);
  }

  const fieldCols = [];
  const seen = new Set();
  for (const t of templates) for (const f of tfields.get(t.id) || []) {
    if (!f || f.system || !f.key || seen.has(f.key)) continue;
    seen.add(f.key);
    const label = String(f.label || f.key);
    const safeLabel = label.includes('�') ? f.key : label;
    fieldCols.push({ key: 'field_' + f.key, label: safeLabel, header: safeLabel });
  }
  const labelCount = {};
  for (const f of fieldCols) labelCount[f.label] = (labelCount[f.label] || 0) + 1;
  for (const f of fieldCols) if (labelCount[f.label] > 1) f.header = f.label + ' (' + f.key.slice(6) + ')';

  let maxImages = 0;
  for (const t of tickets) maxImages = Math.max(maxImages, (issuesByTicket.get(t.id) || []).flatMap((i) => imgsByIssue.get(i.id) || []).length);
  const imageCols = Array.from({ length: maxImages }, (_, i) => ['图片 ' + (i + 1), 'img_' + i, 16]);
  const ws = sheet(wb, '工单', [
    ...imageCols,
    ['项目', 'project', 18], ['Gogs 仓库', 'repo', 26], ['项目启用', 'enabled', 10], ['工单模板', 'template', 22],
    ['工单ID', 'id', 9], ['工件名', 'workpiece', 18], ['工序ID', 'operation', 10], ['状态', 'status', 16], ['状态值', 'status_value', 12],
    ['最新说明标题', 'latest_issue_title', 18], ['最新说明描述', 'latest_issue_desc', 60], ['图片URL', 'image_urls', 80],
    ['主负责人', 'assignee', 14], ['全部指派人', 'assignees', 30], ['提出人', 'proposer', 14],
    ['说明数', 'issue_count', 8], ['图片数', 'image_count', 8], ['测试次数', 'run_count', 9],
    ['创建时间', 'created_at', 20], ['最近测试时间', 'last_tested_at', 20],
    ['全部说明', 'all_issue_desc', 70],
    ['标签', 'label', 16], ['标签备注', 'label_note', 26],
    ...fieldCols.map((f) => [f.header, f.key, 18]),
    ['全部字段JSON', 'values_json', 60], ['自定义字段JSON', 'extra_json', 50],
  ]);
  for (const t of tickets) {
    const extra = obj(t.extra_fields);
    const list = arr(t.assignees);
    if (t.assignee && !list.includes(t.assignee)) list.unshift(t.assignee);
    const values = { workpiece_type: t.workpiece_type, operation_id: t.operation_id, ...extra };
    const ticketIssues = issuesByTicket.get(t.id) || [];
    const latestIssue = ticketIssues.length ? ticketIssues[ticketIssues.length - 1] : null;
    const ticketImages = ticketIssues.flatMap((i) => imgsByIssue.get(i.id) || []);
    const allIssueDesc = ticketIssues.map((i, n) => '[' + (n + 1) + '] ' + (i.title || '说明') + ': ' + (i.description || '')).join('\n\n');
    const r = {
      project: pmap.get(t.project_id)?.name || '', repo: pmap.get(t.project_id)?.gogs_repo || '',
      enabled: pmap.get(t.project_id)?.enabled === 0 ? '停用' : '启用', template: tmap.get(t.template_id)?.name || '',
      id: t.id, workpiece: t.workpiece_type || '', operation: t.operation_id || '',
      status: STATUS[t.status] || t.status, status_value: t.status, assignee: t.assignee || '', assignees: list.join('、'),
      proposer: t.proposer || '', created_at: t.created_at || '', last_tested_at: t.last_tested_at || '',
      latest_issue_title: latestIssue ? (latestIssue.title || '') : '',
      latest_issue_desc: latestIssue ? (latestIssue.description || '') : '',
      all_issue_desc: allIssueDesc,
      image_urls: ticketImages.map((x) => x.url).join('\n'),
      label: t.label_id ? (db.prepare('SELECT name FROM label_defs WHERE id = ?').get(t.label_id)?.name || '') : '',
      label_note: t.label_note || '', issue_count: issueCounts.get(t.id) || 0, image_count: imageCounts.get(t.id) || 0, run_count: runCounts.get(t.id) || 0,
      values_json: jstr(values), extra_json: jstr(extra),
    };
    for (const f of fieldCols) r[f.key] = val(extra[f.key.slice(6)]);
    const excelRow = row(ws, r);
    if (maxImages) {
      excelRow.height = 84;
      for (let ii = 0; ii < ticketImages.length && ii < maxImages; ii++) {
        const im = ticketImages[ii];
        const ext = imageExt(im.path);
        if (!ext) continue;
        try {
          const abs = imagePathFor(dataDir, im.path);
          if (!abs) continue;
          const imageId = wb.addImage({ buffer: fs.readFileSync(abs), extension: ext });
          ws.addImage(imageId, { tl: { col: ii + 0.06, row: excelRow.number - 1 + 0.08 }, ext: { width: 96, height: 68 }, editAs: 'oneCell' });
        } catch (e) { console.error('[excel-image]', im.path, e.message); }
      }
    }
  }
  ws.commit();

  const wsIssue = sheet(wb, '图片与说明', [
    ['工单ID', 'ticket_id', 9], ['项目', 'project', 18], ['工单模板', 'template', 20], ['工件名', 'workpiece', 18], ['工序ID', 'operation', 10],
    ['序号', 'seq', 7], ['标题', 'title', 18], ['描述', 'description', 60], ['创建人', 'created_by', 12], ['创建时间', 'created_at', 20],
    ['更新时间', 'updated_at', 20], ['图片数', 'image_count', 8], ['图片URL', 'image_urls', 70],
  ]);
  const seq = new Map();
  for (const i of issues) {
    const n = (seq.get(i.ticket_id) || 0) + 1; seq.set(i.ticket_id, n);
    const urls = imgsByIssue.get(i.id) || [];
    row(wsIssue, {
      ticket_id: i.ticket_id, project: pmap.get(i.project_id)?.name || '', template: tmap.get(i.template_id)?.name || '',
      workpiece: i.workpiece_type || '', operation: i.operation_id || '', seq: n, title: i.title || '', description: i.description || '',
      created_by: i.created_by || '', created_at: i.created_at || '', updated_at: i.updated_at || '', image_count: urls.length, image_urls: urls.map((x) => x.url).join('\n'),
    });
  }
  wsIssue.commit();

  const wsRun = sheet(wb, '测试记录', [
    ['记录ID', 'id', 9], ['工单ID', 'ticket_id', 9], ['项目', 'project', 18], ['工单模板', 'template', 20], ['任务名', 'task_name', 36],
    ['测试时间', 'tested_at', 20], ['上传人', 'uploaded_by', 12], ['存储目录', 'dir', 45], ['文件数', 'file_count', 9], ['总大小', 'total_size', 14], ['创建时间', 'created_at', 20],
  ]);
  const wsFile = sheet(wb, '测试文件清单', [
    ['记录ID', 'run_id', 9], ['工单ID', 'ticket_id', 9], ['任务名', 'task_name', 36], ['文件相对路径', 'file_path', 70], ['大小', 'size', 14], ['修改时间', 'mtime', 20],
  ]);
  for (const r of runs) {
    const files = walk(path.join(dataDir, r.dir || ''));
    const total = files.reduce((n, f) => n + (f.size || 0), 0);
    row(wsRun, {
      id: r.id, ticket_id: r.ticket_id, project: pmap.get(r.project_id)?.name || '', template: tmap.get(r.template_id)?.name || '',
      task_name: r.task_name || '', tested_at: r.tested_at || '', uploaded_by: r.uploaded_by || '', dir: r.dir || '',
      file_count: files.length, total_size: total, created_at: r.created_at || '',
    });
    for (const f of files) row(wsFile, { run_id: r.id, ticket_id: r.ticket_id, task_name: r.task_name || '', file_path: f.path, size: f.size, mtime: f.mtime });
  }
  wsRun.commit(); wsFile.commit();

  const wsFlow = sheet(wb, '流程记录', [
    ['记录ID', 'id', 9], ['工单ID', 'ticket_id', 9], ['原状态', 'from_status', 18], ['新状态', 'to_status', 18], ['操作人', 'actor', 14], ['备注', 'note', 50], ['时间', 'created_at', 20],
  ]);
  for (const e of db.prepare('SELECT * FROM ticket_status_events ORDER BY ticket_id, id').all()) {
    row(wsFlow, { id: e.id, ticket_id: e.ticket_id, from_status: STATUS[e.from_status] || e.from_status || '', to_status: STATUS[e.to_status] || e.to_status, actor: e.actor || '', note: e.note || '', created_at: e.created_at || '' });
  }
  wsFlow.commit();

  const wsProject = sheet(wb, '项目', [
    ['项目ID', 'id', 8], ['项目', 'name', 20], ['Gogs 仓库', 'repo', 28], ['启用', 'enabled', 8], ['创建时间', 'created_at', 20], ['模板数', 'templates', 8], ['工单数', 'tickets', 8], ['成员数', 'members', 8],
  ]);
  for (const p of projects) row(wsProject, {
    id: p.id, name: p.name, repo: p.gogs_repo || '', enabled: p.enabled === 0 ? '停用' : '启用', created_at: p.created_at || '',
    templates: templates.filter((t) => t.project_id === p.id).length, tickets: tickets.filter((t) => t.project_id === p.id).length,
    members: db.prepare('SELECT COUNT(*) c FROM project_members WHERE project_id = ?').get(p.id).c,
  });
  wsProject.commit();

  const wsTpl = sheet(wb, '模板', [
    ['模板ID', 'id', 8], ['项目', 'project', 18], ['模板名称', 'name', 22], ['说明', 'description', 46], ['字段JSON', 'fields', 70], ['默认指派人', 'default_assignee', 14], ['默认提出人', 'default_proposer', 14], ['创建人', 'created_by', 12], ['创建时间', 'created_at', 20],
  ]);
  for (const t of templates) row(wsTpl, {
    id: t.id, project: pmap.get(t.project_id)?.name || '', name: t.name, description: t.description || '', fields: t.fields || '[]',
    default_assignee: t.default_assignee || '', default_proposer: t.default_proposer || '', created_by: t.created_by || '', created_at: t.created_at || '',
  });
  wsTpl.commit();

  const wsMem = sheet(wb, '项目成员', [
    ['项目ID', 'project_id', 8], ['项目', 'project', 18], ['用户', 'username', 16], ['工单角色', 'role', 10], ['工单模板权限', 'templates', 14], ['旧文件访问', 'file_access', 10], ['旧文件下载', 'file_download', 10], ['旧文件上传', 'file_upload', 10], ['旧文件删除', 'file_delete', 10],
  ]);
  for (const m of db.prepare('SELECT * FROM project_members ORDER BY project_id, username').all()) row(wsMem, {
    project_id: m.project_id, project: pmap.get(m.project_id)?.name || '', username: m.username, role: m.role, templates: m.can_manage_templates ? '可管理' : '',
    file_access: m.file_access, file_download: m.file_download, file_upload: m.file_upload, file_delete: m.file_delete,
  });
  wsMem.commit();

  // ---- 项目日志（全部日志，含图片清单）----
  const nameMap = new Map(db.prepare('SELECT username, display_name FROM user_names').all().map((r) => [r.username, r.display_name]));
  const dn = (u) => nameMap.get(u) || u || '';
  const WEEK_CN = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const weekdayOf = (d) => {
    const x = new Date(String(d || '') + 'T00:00:00');
    return Number.isNaN(x.getTime()) ? '' : WEEK_CN[x.getDay()];
  };
  const worklogs = db.prepare('SELECT * FROM project_work_logs ORDER BY project_id, log_date DESC, username').all();
  const wsLog = sheet(wb, '项目日志', [
    ['项目ID', 'project_id', 8], ['项目', 'project', 18], ['日期', 'date', 12], ['星期', 'weekday', 8],
    ['人员', 'username', 14], ['姓名', 'display_name', 12], ['工作内容', 'content', 80],
    ['关联工单', 'ticket_refs', 46],
    ['内容条数', 'lines', 8], ['图片数', 'images', 8], ['图片URL', 'image_urls', 70],
    ['填写人', 'created_by', 12], ['填写人姓名', 'created_by_name', 12], ['最后修改人', 'updated_by', 12], ['最后修改人姓名', 'updated_by_name', 12],
    ['更新时间', 'updated_at', 20], ['创建时间', 'created_at', 20],
  ]);
  const wsLogImg = sheet(wb, '日志图片', [
    ['项目ID', 'project_id', 8], ['项目', 'project', 18], ['人员', 'username', 14], ['姓名', 'display_name', 12],
    ['日期', 'date', 12], ['图片路径', 'path', 70], ['访问URL', 'url', 70],
  ]);
  let worklogImageCount = 0;
  for (const log of worklogs) {
    const rawItems = arr(log.content);
    const items = rawItems.map((x) => (typeof x === 'string' ? { text: x, ticket_id: null } : (x && typeof x === 'object' ? x : null))).filter(Boolean);
    const refs = [];
    items.forEach((x, i) => {
      const tid = Number(x.ticket_id) || 0;
      if (tid) refs.push((i + 1) + '. ' + ticketRef(ticketById.get(tid)));
    });
    const imgs = arr(log.images);
    worklogImageCount += imgs.length;
    row(wsLog, {
      project_id: log.project_id, project: pmap.get(log.project_id)?.name || '',
      date: log.log_date || '', weekday: weekdayOf(log.log_date),
      username: log.username, display_name: dn(log.username),
      content: items.map((x, i) => (i + 1) + '. ' + (x.text || (Number(x.ticket_id) ? '（关联工单）' : ''))).join('\n'),
      ticket_refs: refs.join('\n'),
      lines: items.length, images: imgs.length,
      image_urls: imgs.map((p) => mediaUrl(p)).join('\n'),
      created_by: log.created_by || '', created_by_name: dn(log.created_by),
      updated_by: log.updated_by || '', updated_by_name: dn(log.updated_by),
      updated_at: log.updated_at || '', created_at: log.created_at || '',
    });
    for (const p of imgs) row(wsLogImg, {
      project_id: log.project_id, project: pmap.get(log.project_id)?.name || '',
      username: log.username, display_name: dn(log.username), date: log.log_date || '',
      path: p, url: mediaUrl(p),
    });
  }
  wsLog.commit();
  wsLogImg.commit();

  const wsNotif = sheet(wb, '通知', [
    ['通知ID', 'id', 8], ['用户', 'username', 14], ['工单ID', 'ticket_id', 9], ['项目ID', 'project_id', 8], ['类型', 'type', 12], ['触发人', 'actor', 14], ['内容', 'body', 60], ['已读时间', 'read_at', 20], ['创建时间', 'created_at', 20], ['更新时间', 'updated_at', 20],
  ]);
  for (const n of db.prepare('SELECT * FROM notifications ORDER BY id').all()) row(wsNotif, {
    id: n.id, username: n.username, ticket_id: n.ticket_id, project_id: n.project_id, type: n.type, actor: n.actor || '', body: n.body || '', read_at: n.read_at || '', created_at: n.created_at || '', updated_at: n.updated_at || '',
  });
  wsNotif.commit();

  const wsImg = sheet(wb, '图片附件', [
    ['工单ID', 'ticket_id', 9], ['说明ID', 'issue_id', 9], ['图片路径', 'path', 70], ['访问URL', 'url', 70], ['创建时间', 'created_at', 20],
  ]);
  for (const im of db.prepare('SELECT ii.*, i.ticket_id FROM ticket_issue_images ii JOIN ticket_issues i ON i.id = ii.issue_id ORDER BY ii.id').all()) row(wsImg, { ticket_id: im.ticket_id, issue_id: im.issue_id, path: im.path, url: mediaUrl(im.path), created_at: im.created_at || '' });
  for (const im of db.prepare('SELECT * FROM ticket_images ORDER BY id').all()) row(wsImg, { ticket_id: im.ticket_id, issue_id: '', path: im.path, url: '/media/' + im.path, created_at: im.created_at || '' });
  wsImg.commit();

  const wsMeta = sheet(wb, '导出说明', [['项目', 'k', 24], ['值', 'v', 80]]);
  const meta = [
    ['导出时间', new Date().toISOString()], ['项目数', projects.length], ['模板数', templates.length], ['工单数', tickets.length], ['说明数', issues.length],
    ['测试记录数', runs.length], ['图片附件数', db.prepare('SELECT COUNT(*) c FROM ticket_issue_images').get().c + db.prepare('SELECT COUNT(*) c FROM ticket_images').get().c],
    ['通知数', db.prepare('SELECT COUNT(*) c FROM notifications').get().c],
    ['项目日志数', worklogs.length], ['日志图片数', worklogImageCount],
    ['日志范围', '全部项目、全部日期的项目日志（每人每天一条），含逐条工作内容、关联工单与图片 URL；图片本体在服务器 data/worklogs 目录'],
    ['说明', '包含所有项目的工单、全部字段 JSON、说明、图片 URL、测试记录、测试文件清单、流程记录、成员、模板、通知和项目日志；文件本体在服务器 data 目录；数据库自动备份见备份目录。'],
  ];
  for (const [k, v] of meta) row(wsMeta, { k, v });
  wsMeta.commit();

  await wb.xlsx.writeFile(outFile);
  return { projects: projects.length, templates: templates.length, tickets: tickets.length, issues: issues.length, runs: runs.length, worklogs: worklogs.length };
}
module.exports = { writeWorkbook };

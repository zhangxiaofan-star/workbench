'use strict';

const { createApp } = Vue;

/* Per-user directory handles live in IndexedDB (browser-scoped, keyed by Gogs user). */
let currentDownloadDir = null;
function openDownloadDirDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject(new Error('浏览器不支持目录记忆'));
    const req = indexedDB.open('wb-download-dirs', 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains('handles')) req.result.createObjectStore('handles');
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('无法打开目录存储'));
  });
}
async function idbGetDownloadDir(username) {
  const db = await openDownloadDirDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('handles', 'readonly');
    const req = tx.objectStore('handles').get(username);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}
async function idbSetDownloadDir(username, handle) {
  const db = await openDownloadDirDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('handles', 'readwrite');
    tx.objectStore('handles').put(handle, username);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
async function idbDelDownloadDir(username) {
  const db = await openDownloadDirDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('handles', 'readwrite');
    tx.objectStore('handles').delete(username);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

const app = createApp({
  mixins: [window.WorklogMixin],
  data() {
    return {
      user: null,
      theme: (typeof localStorage !== 'undefined' && localStorage.getItem('wb_theme')) || 'dark',
      loginForm: { username: '', password: '' },
      loginLoading: false,
      loginError: '',
      projects: [],
      projectId: null,
      tickets: [],
      templates: [],
      templateId: null,
      templateInfo: null,
      filterOptions: {},
      filters: {},
      assigneeFilter: '',
      labels: [],
      view: 'tickets',
      search: '',
      statusTab: 'all',
      sorts: [{ field: 'last_tested_at', dir: 'desc' }],
      page: 1,
      pageSize: 8,
      total: 0,
      counts: { all: 0, rework: 0, testing: 0, feedback: 0, done: 0 },
      searchTimer: null,
      statusOptions: [
        { value: 'rework_1', label: '待修改 · 一级' },
        { value: 'rework_2', label: '待修改 · 二级' },
        { value: 'rework_3', label: '待修改 · 三级' },
        { value: 'testing', label: '待测试' },
        { value: 'feedback', label: '工艺已反馈' },
        { value: 'done', label: '已完成' },
      ],
      expandedId: null,
      lastViewedId: null,   // 本会话刚刚查看过的工单（sessionStorage 持久化，随标签页关闭清除）
      detailFrom: 'tickets', // 详情来源：tickets = 工单列表；todos = 个人主页待办
      ticketDrawer: null,
      drawerImage: '',
      detail: null,
      detailNavActive: 'detail-overview',
      myRole: 'developer',
      roleMap: {},
      adminRoles: [],
      adminRolesLoading: false,
      detailNavItems: [
        { id: 'detail-overview', label: '概览' },
        { id: 'detail-fields', label: '字段' },
        { id: 'detail-issues', label: '图片与说明' },
        { id: 'detail-runs', label: '测试记录' },
      ],
      detailLabelId: null,
      detailNote: '',
      uploadOpen: false,
      uploadFile: null,
      uploadProgress: 0,
      uploadError: '',
      uploading: false,
      updateOpen: false,
      updateTarget: null,
      updateMode: 'zip',
      updateFolderFiles: [],
      updateFolderName: '',
      updateFile: null,
      updateProgress: 0,
      updateError: '',
      updating: false,
      editOpen: false,
      editId: null,
      editForm: {},
      editFieldDefs: [],
      editError: '',
      uploadMode: 'zip',
      taskDropActive: false,
      fileDropActive: false,
      uploadTemplateId: null,
      uploadFolderFiles: [],
      uploadFolderName: '',
      folderDragging: false,
      uploadFields: {},
      uploadParsed: null,
      uploadLabelId: null,
      uploadProposer: '',
      uploadAssignee: '',
      templateOpen: false,
      templateEditId: null,
      templateForm: { name: '', description: '', default_assignee: '', default_proposer: '', fields: [], project_ids: [], owner_project_id: null },
      templatePresetOpen: {},
      templatePresetDraft: {},
      templateError: '',
      templateSaving: false,
      filePath: '',
      fileEntries: [],
      fileSelected: [],
      storageOpen: false,
      storage: null,
      storageLoading: false,
      storageError: '',
      moveDialog: { open: false, entries: [], froms: [], path: '', dirs: [], loading: false, saving: false, error: '' },
      folderUpload: { active: false, total: 0, done: 0, failed: 0, name: '', current: '' },
      fileUpload: { active: false, name: '', total: 0, loaded: 0, speed: 0 },
      fileError: '',
      cabinetPerms: { access: 0, download: 0, upload: 0, delete: 0 },
      fileRequestPending: false,
      fileRequestInfo: null,
      fileRequests: [],
      fileRequestBusy: 0,
      fileRequestGrant: {},
      fileGrantOptions: [
        { value: 'access', label: '仅访问' },
        { value: 'download', label: '访问 + 下载' },
        { value: 'all', label: '全部权限' },
      ],
      focusPermUser: '',
      notifications: [],
      messageCategory: 'all',
      messagePage: 1,
      messagePageSize: 30,
      messageTotal: 0,
      messageUnread: 0,
      messageCounts: {},
      messageLoading: false,
      notifLoading: false,
      banners: [],
      bannerQueue: [],
      bannerPumping: false,
      bannerDropped: 0,
      bannerTabId: 'wb-' + Math.random().toString(36).slice(2) + Date.now().toString(36),
      displayNames: {},
      myDisplayName: '',
      nameForm: '',
      nameUsers: [],
      nameDraft: {},
      nameLoading: false,
      nameSaving: false,
      nameMsg: '',
      nameMsgOk: true,
      nameSearch: '',
      mcMessages: [],
      mcSelected: null,
      mcTicket: null,
      mcTicketLoading: false,
      mcSearch: '',
      mcSearchTimer: null,
      mcTicketSeq: 0,
      messageReturnView: 'tickets',
      todos: [],
      todosCounts: { all: 0, rework: 0, testing: 0, feedback: 0 },
      todosLoading: false,
      notifOpen: false,
      notifPulse: false,
      notifInitialized: false,
      notifPoll: null,
      notifSource: null,
      notifCats: [
        { key: 'ticket', label: '工单' },
        { key: 'notice', label: '提醒' },
        { key: 'file', label: '文件柜' },
        { key: 'system', label: '系统' },
      ],
      desktopNotifCats: (() => {
        try {
          const v = JSON.parse(localStorage.getItem('wb_desktop_ncats') || 'null');
          return Array.isArray(v) ? v : ['ticket', 'notice', 'file', 'system'];
        } catch { return ['ticket', 'notice', 'file', 'system']; }
      })(),
      desktopNotif: (() => {
        // 默认开启：未做过选择且浏览器已授权 → 直接启用；明确点过「关」才保持关闭
        try {
          const v = localStorage.getItem('wb_desktop_notif');
          if (v === '1') return true;
          if (v === '0') return false;
          return typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted';
        } catch { return false; }
      })(),
      assignMembers: [],
      assignMembersProjectId: null,
      assignOpen: false,
      assignEditorOpen: false,
      assignEditorTicketId: null,
      assignDraft: [],
      assignPrimary: '',
      assignSaving: false,
      proposerOpen: false,
      verifyLevel: 'rework_2',
      dragColId: '',
      dragOverColId: '',
      colDragJustEnded: false,
      toast: '',
      toastErr: false,
      toastSeq: 0,
      lightboxUrl: '',
      preview: null,
      previewSeq: 0,
      pmBodies: [],
      pmFilter: '',
      pmElapsed: 0,
      pmTimer: null,
      pmRecent: [],
      pmSelectedId: null,
      pmProgress: 0,
      pmNote: '',
      pmViewName: 'iso',
      pmViewer: null,
      stepviewerPromise: null,
      toastTimer: null,
      profile: null,
      profileTab: 'todo',
      downloadDirName: '',
      downloadDirReady: false,
      downloadRunBusy: null,
      downloadFolderBusy: null,
      downloadFolderProgress: '',
      dirUpgradePrompted: false,
      passwordForm: { old: '', new: '', confirm: '' },
      passwordBusy: false,
      passwordMsg: '',
      passwordOk: false,
      newProject: { name: '', gogs_repo: '' },
      addRepoMsg: '',
      members: [],
      cabinetPermMap: {},
      membersProjectId: null,
      memberForm: { username: '', role: 'read' },
      syncingMembers: false,
      backups: [],
      backupsLoading: false,
      backupBusy: false,
      backupStatus: null,
      backupKeepDays: 3,
      backupDisk: null,
      backupPoll: null,
      announcement: null,
      announcementQueue: [],
      announcementOpen: false,
      announcementSaving: false,
      announcementForm: { title: '', body: '' },
      announcementImages: [],
      announcementUploading: false,
      gogsUsers: [],
      gogsUserBusy: false,
      gogsUserMsg: '',
      highlightUser: '',
      newGogsUser: { username: '', email: '', password: '', is_admin: false },
      auditLogs: [],
      auditLoading: false,
      auditProjectId: null,
      auditAction: '',
      auditUsername: '',
      auditPage: 1,
      auditPageSize: 50,
      auditTotal: 0,
      adminTab: 'projects',
      summary: null,
      summaryLoading: false,
      slaRework: 3,
      slaVerify: 2,
      ticketComments: [],
      commentDraft: '',
      commentBusy: false,
      mentionOpen: false,
      mentionQuery: '',
      mentionIndex: 0,
      commentMembers: [],
      adminSessions: [],
      adminSessionsLoading: false,
      adminSessionsExpanded: false,
      adminStats: null,
      adminStatsDays: 30,
      adminStatsLoading: false,
      syncingRepos: false,
      columnSettingsOpen: false,
      columnDraft: [],
      collapsedOwners: (() => { try { const v = JSON.parse(localStorage.getItem('wb_collapsed_owners') || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } })(),
      dialog: { open: false, mode: 'confirm', title: '', message: '', value: '', okText: '确定', cancelText: '取消', danger: false, slidePct: 0, slideDone: false },
      permDialog: { open: false, username: '', projectId: null, role: 'read', can_manage_templates: false, saving: false, existing: false },
    };
  },
  computed: {
    pmParts() { return (this.pmBodies || []).filter((b) => b.type === 'part' && (b.meshIndices || []).length); },
    pmSelectedBody() { return this.pmBodies.find((b) => b.id === this.pmSelectedId) || null; },
    pmFilteredBodies() {
      const q = String(this.pmFilter || '').trim().toLowerCase();
      const list = this.pmBodies || [];
      return q ? list.filter((b) => String(b.label || '').toLowerCase().includes(q)) : list;
    },
    pmShownCount() { return this.pmParts.filter((b) => !b.hidden).length; },
    currentProject() {
      return this.projects.find((p) => p.id === this.projectId) || null;
    },
    currentViewLabel() {
      return { tickets: '工单', worklog: '项目日志', summary: '项目汇总', detail: '工单详情', templates: '工单模板', files: '文件柜', admin: '管理后台', profile: '个人主页', messages: '消息中心' }[this.view] || '研发工作台';
    },
    detailIssues() {
      return (this.detail?.issues || []).slice().sort((a, b) => {
        return this.issueTimestamp(b) - this.issueTimestamp(a) || Number(b.id || 0) - Number(a.id || 0);
      });
    },
    drawerIssue() {
      return this.latestIssue(this.ticketDrawer);
    },
    statusTabs() {
      return [
        { key: 'all', label: '全部' },
        { key: 'rework', label: '待修改' },
        { key: 'testing', label: '待测试' },
        { key: 'feedback', label: '工艺已反馈' },
        { key: 'done', label: '已完成' },
      ];
    },
    filteredTickets() {
      return this.tickets;
    },
    stats() {
      return {
        total: this.counts.all || this.total,
        rework: this.counts.rework || 0,
        testing: this.counts.testing || 0,
        feedback: this.counts.feedback || 0,
        done: this.counts.done || 0,
      };
    },
    c3FlowSteps() {
      // 工单生命周期步骤轨：创建 → 提交测试/工艺反馈 → 验收（当前） → 完成
      const d = this.detail;
      if (!d) return [];
      const hist = d.status_history || [];
      const isRework = String(d.status || '').startsWith('rework');
      const submitted = hist.some((e) => ['testing', 'feedback', 'viewing'].includes(e.to_status));
      const ver = hist.filter((e) => ['testing', 'feedback', 'viewing'].includes(e.from_status) && String(e.to_status).startsWith('rework'));
      const submitEv = hist.find((e) => ['testing', 'feedback', 'viewing'].includes(e.to_status));
      const doneEv = hist.find((e) => e.to_status === 'done');
      const fmt = (t) => (t || '').slice(5, 10).replace('-', '/');
      const steps = [
        { label: '创建工单', done: true, time: fmt(d.created_at), current: false },
        { label: '提交测试 / 工艺反馈', done: submitted, time: submitEv ? fmt(submitEv.created_at) : '', current: false },
        {
          label: isRework ? ('验收退回 · ' + (d.status || '').replace('rework_', 'L')) : '验收',
          done: !!doneEv, time: ver.length ? fmt(ver[0].created_at) : '', current: !doneEv,
        },
        { label: doneEv ? '验收完成' : '验收完成', done: !!doneEv, time: doneEv ? fmt(doneEv.created_at) : '', current: !!doneEv },
      ];
      return steps;
    },
    announcementUnreadCount() {
      return this._announcementUnread || 0;
    },
    mentionCandidates() {
      if (!this.mentionOpen) return [];
      const q = this.mentionQuery;
      return this.commentMembers.filter((u) => u !== this.user && (!q || u.toLowerCase().includes(q) || this.dn(u).toLowerCase().includes(q))).slice(0, 8);
    },
    summaryDonut() {
      if (!this.summary) return [];
      const c = this.summary.statusCounts;
      const total = Math.max(1, (c.rework || 0) + (c.testing || 0) + (c.feedback || 0) + (c.done || 0));
      const C = 2 * Math.PI * 44;
      const defs = [
        { key: 'rework', label: '待修改', value: c.rework || 0, color: '#ef4444' },
        { key: 'testing', label: '待测试', value: c.testing || 0, color: '#facc15' },
        { key: 'feedback', label: '工艺已反馈', value: c.feedback || 0, color: '#38bdf8' },
        { key: 'done', label: '已完成', value: c.done || 0, color: '#34d399' },
      ];
      let acc = 0;
      return defs.map((d) => {
        const len = (d.value / total) * C;
        const seg = { ...d, dash: len + ' ' + (C - len), offset: -acc };
        acc += len;
        return seg;
      });
    },
    pageCount() {
      return Math.max(1, Math.ceil(this.total / this.pageSize));
    },
    canWriteProject() {
      return !!this.profile?.is_admin || ['write', 'admin'].includes(this.currentProject?.role);
    },
    isSecurePage() {
      return typeof window !== 'undefined' && !!window.isSecureContext;
    },
    supportsDirectDownload() {
      return this.isSecurePage && typeof window.showDirectoryPicker === 'function';
    },
    secureWorkbenchUrl() {
      if (typeof window === 'undefined') return '#';
      return 'https://' + window.location.hostname + ':8443' + window.location.pathname;
    },
    ticketFields() {
      return this.templateInfo?.fields || this.detail?.template?.fields || [
        { key: 'workpiece_type', label: '工件名', system: true, primary: true, sortable: true, required: true },
        { key: 'operation_id', label: '工序 ID', system: true, primary: true, sortable: true, required: true },
      ];
    },
    primaryFilterFields() {
      return this.ticketFields.filter((f) => f.primary);
    },
    ticketColspan() {
      return this.ticketFields.length + 7;
    },
    defaultTableColumns() {
      const cols = this.ticketFields.map((f) => ({ id: 'field:' + f.key, kind: 'field', field: f, label: f.label, sortKey: f.key, sortable: !!f.sortable, style: { minWidth: '120px' } }));
      cols.push(
        { id: 'last_tested_at', kind: 'time', label: '最近测试时间', sortKey: 'last_tested_at', sortable: true, style: { width: '130px' } },
        { id: 'updated_at', kind: 'updated', label: '编辑时间', sortKey: 'updated_at', sortable: true, style: { width: '130px' } },
        { id: 'runs', kind: 'runs', label: '次数', style: { width: '70px' } },
        { id: 'issues', kind: 'issues', label: '图片', style: { width: '150px' } },
        { id: 'proposer', kind: 'proposer', label: '提出人', sortKey: 'proposer', sortable: true, style: { width: '112px' } },
        { id: 'assignee', kind: 'assignee', label: '指派人', sortKey: 'assignee', sortable: true, style: { width: '112px' } },
        { id: 'status', kind: 'status', label: '状态', sortKey: 'status', sortable: true, style: { width: '124px' } },
        { id: 'actions', kind: 'actions', label: '操作', style: { width: '220px' } },
      );
      return cols;
    },
    tableColumns() {
      const defs = this.defaultTableColumns;
      const order = this.templateInfo?.column_order || [];
      if (!order.length) return defs;
      const map = new Map(defs.map((d) => [d.id, d]));
      const out = [];
      for (const id of order) {
        if (map.has(id)) { out.push(map.get(id)); map.delete(id); }
      }
      for (const d of defs) {
        if (!map.has(d.id)) continue;
        if (d.id === 'actions') { out.push(d); continue; }
        const di = defs.findIndex((x) => x.id === d.id);
        let at = out.findIndex((c) => defs.findIndex((x) => x.id === c.id) > di);
        if (at < 0) at = out.findIndex((c) => c.id === 'actions');
        if (at < 0) out.push(d); else out.splice(at, 0, d);
      }
      return out;
    },
    messageTabs() {
      const c = this.messageCounts || {};
      return [
        { key: 'unread', label: '未读', count: this.messageUnread || 0 },
        { key: 'all', label: '全部', count: c.all?.total || 0 },
        { key: 'ticket', label: '工单', count: c.ticket?.total || 0 },
        { key: 'notice', label: '提醒', count: c.notice?.total || 0 },
        { key: 'file', label: '文件柜', count: c.file?.total || 0 },
        { key: 'announcement', label: '公告', count: c.announcement?.total || 0 },
        { key: 'system', label: '系统', count: c.system?.total || 0 },
      ];
    },
    messagePageCount() {
      return Math.max(1, Math.ceil(this.messageTotal / this.messagePageSize));
    },
    currentMessageTab() {
      return this.messageTabs.find((t) => t.key === this.messageCategory) || this.messageTabs[1];
    },
    filteredNameUsers() {
      const q = String(this.nameSearch || '').trim().toLowerCase();
      if (!q) return this.nameUsers;
      return this.nameUsers.filter((u) => {
        return String(u.username || '').toLowerCase().includes(q)
          || String(u.display_name || '').toLowerCase().includes(q)
          || String(u.email || '').toLowerCase().includes(q);
      });
    },
    messageGroups() {
      const groups = [];
      let current = null;
      for (const m of this.mcMessages) {
        const label = this.messageDayLabel(m.created_at);
        if (!current || current.label !== label) {
          current = { key: label + '-' + groups.length, label, items: [] };
          groups.push(current);
        }
        current.items.push(m);
      }
      return groups;
    },
    bannerTop() {
      if (this.folderUpload.active || this.fileUpload.active) return '204px';
      if (this.toast) return '168px';
      return '76px';
    },
    bannerPendingCount() {
      return (this.bannerQueue?.length || 0) + (this.bannerDropped || 0);
    },
    desktopNotifSupported() {
      return typeof window !== 'undefined' && 'Notification' in window;
    },
    desktopNotifTitle() {
      if (!this.desktopNotifSupported) return '当前浏览器不支持桌面通知';
      if (this.desktopNotif) return '桌面通知已开启：标签在后台时弹系统通知，点击前往对应消息';
      return '桌面通知默认开启（首次点击时自动申请权限），点此手动开启';
    },
    drawerAssigneeOptions() {
      const names = new Set([this.user, this.ticketDrawer?.assignee, ...this.assignMembers.map((m) => m.username)]);
      return [{ value: '', label: '未指派' }].concat(Array.from(names).filter(Boolean).map((n) => ({ value: n, label: this.dn(n), desc: this.dn(n) === n ? '' : n })));
    },
    hasFilters() {
      return !!this.assigneeFilter || Object.values(this.filters).some((v) => v !== '' && v != null);
    },
    assigneeFilterOptions() {
      const roleName = { admin: '管理', write: '读写', read: '只读' };
      const options = [{ value: '', label: '全部指派人' }];
      if (this.user) options.push({ value: this.user, label: '我的任务 · ' + this.dn(this.user), desc: this.user + ' · 只看指派给我' });
      options.push({ value: '__unassigned__', label: '未指派', desc: '还没有指派人' });
      const names = new Set([this.assigneeFilter, ...this.assignMembers.map((m) => m.username)].filter((n) => n && n !== this.user && n !== '__unassigned__'));
      for (const n of names) {
        const m = this.assignMembers.find((x) => x.username === n);
        options.push({ value: n, label: this.dn(n), desc: (this.dn(n) === n ? '' : n + ' · ') + (m ? (roleName[m.role] || m.role) : '') });
      }
      return options;
    },
    uploadFolderSize() {
      return this.uploadFolderFiles.reduce((n, f) => n + (f.size || 0), 0);
    },
    uploadTemplateInfo() {
      return this.templates.find((t) => t.id === this.uploadTemplateId) || this.templateInfo;
    },
    updateFolderSize() {
      return this.updateFolderFiles.reduce((n, f) => n + (f.size || 0), 0);
    },
    canManageTemplates() {
      return !!this.profile?.is_admin || !!this.currentProject?.template_manage || this.currentProject?.role === 'admin';
    },
    disabledProjectCount() {
      return this.projects.filter((p) => p.enabled === 0).length;
    },
    enabledProjects() {
      return this.projects.filter((p) => p.enabled !== 0);
    },
    projectOptions() {
      return this.projects.map((p) => ({ value: p.id, label: p.name + (p.enabled === 0 ? '（已停用）' : ''), desc: p.gogs_repo || '' }));
    },
    projectGroups() {
      return this.groupProjects(this.enabledProjects);
    },
    adminProjectGroups() {
      return this.groupProjects(this.projects);
    },
    profileProjectGroups() {
      return this.groupProjects((this.profile?.projects || []).filter((p) => p.enabled !== 0));
    },
    profileProjectCount() {
      return this.profileProjectGroups.reduce((n, g) => n + g.projects.length, 0);
    },
    allOwnersCollapsed() {
      return this.projectGroups.length > 0 && this.projectGroups.every((g) => this.collapsedOwners.includes(g.owner));
    },
    templateProjectChoices() {
      const list = (this.projects || []).slice().sort((a, b) => (Number(b.enabled !== 0) - Number(a.enabled !== 0)) || String(a.name).localeCompare(String(b.name)));
      if (this.profile?.is_admin) return list;
      const owner = this.templateForm?.owner_project_id;
      return list.filter((p) => p.id === owner || p.role === 'admin' || p.template_manage);
    },
    templateOptions() {
      return this.templates.map((t) => ({ value: t.id, label: t.name, desc: t.ticket_count + ' 条工单' }));
    },
    roleOptions() {
      return [
        { value: 'read', label: '只读', desc: 'read' },
        { value: 'write', label: '读写', desc: 'write' },
        { value: 'admin', label: '管理', desc: 'admin' },
      ];
    },
    templateAssigneeOptions() {
      const roleName = { admin: '管理', write: '读写', read: '只读' };
      return [{ value: '', label: '创建人（跟随上传者）', desc: '移除模板默认指派' }].concat(
        this.assignMembers.map((m) => ({ value: m.username, label: this.dn(m.username), desc: m.username + ' · ' + (roleName[m.role] || m.role) }))
      );
    },
    templateProposerOptions() {
      const roleName = { admin: '管理', write: '读写', read: '只读' };
      return [{ value: '', label: '创建人（跟随上传者）', desc: '移除模板默认提出人' }].concat(
        this.assignMembers.map((m) => ({ value: m.username, label: this.dn(m.username), desc: m.username + ' · ' + (roleName[m.role] || m.role) }))
      );
    },
    uploadProposerOptions() {
      const roleName = { admin: '管理', write: '读写', read: '只读' };
      const names = new Set([this.user, this.uploadProposer, ...this.assignMembers.map((m) => m.username)].filter(Boolean));
      return Array.from(names).map((n) => {
        const m = this.assignMembers.find((x) => x.username === n);
        return { value: n, label: this.dn(n), desc: (this.dn(n) === n ? '' : n + ' · ') + (m ? (roleName[m.role] || m.role) : '') };
      });
    },
    uploadAssigneeOptions() {
      const roleName = { admin: '管理', write: '读写', read: '只读' };
      const names = new Set([this.user, this.uploadAssignee, ...this.assignMembers.map((m) => m.username)].filter(Boolean));
      return [{ value: '', label: '模板默认 / 创建人', desc: '不额外指定' }].concat(Array.from(names).map((n) => {
        const m = this.assignMembers.find((x) => x.username === n);
        return { value: n, label: this.dn(n), desc: (this.dn(n) === n ? '' : n + ' · ') + (m ? (roleName[m.role] || m.role) : '') };
      }));
    },
    drawerProposerOptions() {
      const roleName = { admin: '管理', write: '读写', read: '只读' };
      const names = new Set([this.user, this.ticketDrawer?.proposer, this.detail?.proposer, ...this.assignMembers.map((m) => m.username)].filter(Boolean));
      return Array.from(names).map((n) => {
        const m = this.assignMembers.find((x) => x.username === n);
        return { value: n, label: this.dn(n), desc: (this.dn(n) === n ? '' : n + ' · ') + (m ? (roleName[m.role] || m.role) : '') };
      });
    },
    reworkLevelOptions() {
      return [
        { value: 'rework_2', label: '二级 · 常规', desc: '默认退回等级' },
        { value: 'rework_1', label: '一级 · 严重', desc: '需要优先处理' },
        { value: 'rework_3', label: '三级 · 轻微', desc: '轻微问题' },
      ];
    },
    userRoleOptions() {
      return [
        { value: 'craft', label: '工艺' },
        { value: 'developer', label: '开发者' },
        { value: 'tester', label: '测试者' },
      ];
    },
    statusUiOptions() {
      return this.statusOptions.map((o) => {
        const m = this.statusMeta(o.value);
        return { value: o.value, label: o.label, color: m.color, dotColor: m.dot || m.color };
      });
    },
    labelUiOptions() {
      return this.labels.map((l) => ({ value: l.id, label: l.name, desc: l.is_default ? '默认标签' : '', color: this.labelColor(l.color) }));
    },
    pageSizeOptions() {
      return [5, 8, 10, 20, 50].map((n) => ({ value: n, label: n + ' / 页' }));
    },
    auditPageSizeOptions() {
      return [20, 50, 100].map((n) => ({ value: n, label: n + ' / 页' }));
    },
    auditPageCount() {
      return Math.max(1, Math.ceil(this.auditTotal / this.auditPageSize));
    },
    auditProjectOptions() {
      const opts = this.projects.map((p) => ({ value: p.id, label: p.name }));
      if (this.profile?.is_admin) opts.unshift({ value: null, label: '全部项目' });
      return opts;
    },
    auditActionOptions() {
      return [
        { value: '', label: '全部动作' },
        { value: 'file.upload', label: '上传文件' },
        { value: 'file.note', label: '上传说明' },
        { value: 'file.access.request', label: '申请文件柜权限' },
        { value: 'file.access.approve', label: '批准文件柜权限' },
        { value: 'file.access.ignore', label: '忽略文件柜申请' },
        { value: 'file.download', label: '下载文件' },
        { value: 'file.download.folder', label: '下载文件夹' },
        { value: 'run.download', label: '下载资料包' },
        { value: 'file.preview', label: '预览文件' },
        { value: 'file.delete', label: '删除文件/目录' },
        { value: 'file.mkdir', label: '新建文件夹' },
        { value: 'file.move', label: '移动文件/文件夹' },
        { value: 'ticket.upload', label: '上传资料包' },
        { value: 'ticket.run.prune', label: '清理旧测试结果' },
        { value: 'ticket.image.upload', label: '上传工单图片' },
        { value: 'ticket.status', label: '流转状态' },
        { value: 'ticket.assign', label: '变更指派人' },
        { value: 'ticket.proposer', label: '变更提出人' },
        { value: 'ticket.delete', label: '删除工单' },
        { value: 'issue.create', label: '添加说明' },
        { value: 'issue.update', label: '编辑说明' },
        { value: 'issue.delete', label: '删除说明' },
        { value: 'issue.image.upload', label: '说明贴图' },
        { value: 'permission.update', label: '修改权限' },
        { value: 'permission.add', label: '添加权限' },
        { value: 'permission.remove', label: '移除权限' },
        { value: 'cabinet.permission.update', label: '文件柜权限' },
        { value: 'project.enable', label: '启用项目' },
        { value: 'project.disable', label: '停用项目' },
        { value: 'template.create', label: '新建模板' },
        { value: 'template.update', label: '修改模板' },
        { value: 'template.delete', label: '删除模板' },
        { value: 'worklog.save', label: '填写/修改日志' },
        { value: 'worklog.delete', label: '删除日志' },
        { value: 'worklog.image.upload', label: '日志上传图片' },
        { value: 'announcement.publish', label: '发布公告' },
        { value: 'display_name.self', label: '修改自己的显示名' },
        { value: 'display_name.update', label: '维护姓名映射' },
      ];
    },
    gogsUserOptions() {
      return this.availableGogsUsers.map((u) => ({ value: u.username, label: this.dn(u.username), desc: u.username + (u.email ? ' · ' + u.email : '') }));
    },
    filePerms() {
      return this.cabinetPerms;
    },
    filePermLabel() {
      const p = this.cabinetPerms || {};
      const labels = [];
      if (p.access) labels.push('访问');
      if (p.download) labels.push('下载');
      if (p.upload) labels.push('上传');
      if (p.delete) labels.push('删除');
      return labels.length ? labels.join(' · ') : '无';
    },
    canAccessFiles() { return !!this.filePerms.access; },
    canDownloadFiles() { return !!this.filePerms.download; },
    canUploadFiles() { return !!this.filePerms.upload; },
    canDeleteFiles() { return !!this.filePerms.delete; },
    folderUploadPct() {
      if (!this.folderUpload.total) return 0;
      return Math.min(100, Math.round(((this.folderUpload.done + this.folderUpload.failed) / this.folderUpload.total) * 100));
    },
    fileUploadPct() {
      if (!this.fileUpload.total) return 0;
      return Math.min(100, Math.round((this.fileUpload.loaded / this.fileUpload.total) * 100));
    },
    availableGogsUsers() {
      const taken = new Set(this.members.map((m) => m.username));
      return this.gogsUsers.filter((u) => !taken.has(u.username));
    },
    cabinetUsers() {
      const names = new Set(this.gogsUsers.map((u) => u.username));
      for (const n of Object.keys(this.cabinetPermMap)) names.add(n);
      return Array.from(names).sort((a, b) => a.localeCompare(b));
    },
    pathSegments() {
      return this.filePath.split('/').filter(Boolean);
    },
    fileSelectedEntries() {
      const set = new Set(this.fileSelected || []);
      return (this.fileEntries || []).filter((e) => set.has(e.name));
    },
    allFilesSelected() {
      return this.fileEntries.length > 0 && this.fileSelected.length === this.fileEntries.length;
    },
    visibleAdminSessions() {
      const list = this.adminSessions || [];
      return this.adminSessionsExpanded ? list : list.slice(0, 12);
    },
    movePathSegments() {
      return (this.moveDialog.path || '').split('/').filter(Boolean);
    },
    moveTitle() {
      const entries = this.moveDialog.entries || [];
      if (!entries.length) return '移动';
      if (entries.length === 1) return '移动「' + entries[0].name + '」';
      return '移动 ' + entries.length + ' 个项目';
    },
    moveInsideSelf() {
      const pathNow = this.moveDialog.path || '';
      return (this.moveDialog.froms || []).some((from) => from && (pathNow === from || pathNow.startsWith(from + '/')));
    },
    moveSamePlace() {
      const d = this.moveDialog;
      const froms = d.froms || [];
      return d.open && froms.length > 0 && froms.every((from) => {
        const i = from.lastIndexOf('/');
        const parent = i < 0 ? '' : from.slice(0, i);
        return parent === d.path;
      });
    },
    moveValid() {
      const d = this.moveDialog;
      return !!d.open && !d.loading && !d.saving && !d.error && !this.moveInsideSelf && !this.moveSamePlace;
    },
    moveHint() {
      if (this.moveInsideSelf) return '不能移动到文件夹自身或其子目录';
      if (this.moveSamePlace) return '所选项目已在当前位置';
      return '';
    },
  },
  methods: {
    fmtHours(h) {
      try {
        if (h == null) return '-';
        if (typeof h !== 'number') {
          if (typeof h === 'object') return '-';
          h = Number(h);
        }
        if (!isFinite(h)) return '-';
        if (h >= 48) return (h / 24).toFixed(1) + ' 天';
        return (Math.round(h * 10) / 10) + ' h';
      } catch (e) { return '-'; }
    },
    async openSummaryTicket(t) {
      if (!t || !t.id) return;
      await this.openDetail(t, { from: 'tickets' });
    },
    renderComment(c) {
      const esc = (x) => String(x == null ? '' : x).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
      let html = esc(c.body).replace(/\n/g, '<br>');
      for (const u of (c.mentions || [])) {
        const label = this.dn(u);
        html = html.split('@' + u).join('<span class="mention-tag">@' + esc(label) + '</span>');
      }
      return html;
    },
    async loadTicketComments(id) {
      try {
        const res = await this.api('/api/tickets/' + id + '/comments');
        this.ticketComments = res.items || [];
      } catch { this.ticketComments = []; }
    },
    async syncCommentMembers() {
      try {
        const list = await this.api('/api/projects/' + this.detail.project_id + '/members');
        this.commentMembers = (Array.isArray(list) ? list : []).map((m) => m.username).filter(Boolean);
      } catch { this.commentMembers = []; }
    },
    async submitTicketComment() {
      const body = this.commentDraft.trim();
      if (!body || !this.detail || this.commentBusy) return;
      this.commentBusy = true;
      try {
        const res = await this.api('/api/tickets/' + this.detail.id + '/comments', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ body }),
        });
        if (!this.ticketComments.some((x) => x.id === res.item.id)) this.ticketComments.unshift(res.item);
        this.commentDraft = '';
        this.mentionOpen = false;
        this.toastMsg('评论已发送');
      } catch (e) { this.toastMsg(e.message, true); }
      finally { this.commentBusy = false; }
    },
    async deleteTicketComment(c) {
      if (!c) return;
      if (!(await this.confirmDialog('删除评论', '删除这条评论？', { danger: true, okText: '删除' }))) return;
      try {
        await this.api('/api/tickets/' + this.detail.id + '/comments/' + c.id, { method: 'DELETE' });
        this.ticketComments = this.ticketComments.filter((x) => x.id !== c.id);
      } catch (e) { this.toastMsg(e.message, true); }
    },
    onCommentInput() {
      const el = this.$refs.commentInput;
      if (!el) return;
      const pos = el.selectionStart;
      const text = this.commentDraft.slice(0, pos);
      const m = /@([\w][\w.-]*)?$/.exec(text);
      if (!m) { this.mentionOpen = false; return; }
      this.mentionQuery = (m[1] || '').toLowerCase();
      this.mentionIndex = 0;
      this.mentionOpen = true;
      this._mentionStart = pos - 1 - this.mentionQuery.length; // '@' 的位置
    },
    pickMention(u) {
      const el = this.$refs.commentInput;
      if (!el) return;
      const start = this._mentionStart == null ? el.selectionStart - 1 : this._mentionStart;
      const after = this.commentDraft.slice(el.selectionStart);
      this.commentDraft = this.commentDraft.slice(0, start) + '@' + u + ' ' + after;
      this.mentionOpen = false;
      this.$nextTick(() => { el.focus(); const p = start + u.length + 2; el.setSelectionRange(p, p); });
    },
    isOwnerCollapsed(owner) {
      return this.collapsedOwners.includes(owner);
    },
    persistCollapsed() {
      try { localStorage.setItem('wb_collapsed_owners', JSON.stringify(this.collapsedOwners)); } catch {}
    },
    toggleOwner(owner) {
      const i = this.collapsedOwners.indexOf(owner);
      if (i >= 0) this.collapsedOwners.splice(i, 1);
      else this.collapsedOwners.push(owner);
      this.persistCollapsed();
    },
    expandOwner(owner) {
      const i = this.collapsedOwners.indexOf(owner);
      if (i >= 0) { this.collapsedOwners.splice(i, 1); this.persistCollapsed(); }
    },
    toggleAllOwners() {
      if (this.allOwnersCollapsed) this.collapsedOwners = [];
      else this.collapsedOwners = this.projectGroups.map((g) => g.owner);
      this.persistCollapsed();
    },
    ownerOfProject(p) {
      return String(p?.gogs_repo || '').split('/')[0] || '未分组';
    },
    groupProjects(list) {
      const map = new Map();
      for (const p of list || []) {
        const owner = String(p.gogs_repo || '').split('/')[0] || '未分组';
        if (!map.has(owner)) map.set(owner, []);
        map.get(owner).push(p);
      }
      return [...map.entries()]
        .map(([owner, projects]) => ({ owner, projects }))
        .sort((a, b) => {
          if (a.owner === this.user) return -1;
          if (b.owner === this.user) return 1;
          return a.owner.localeCompare(b.owner);
        });
    },
    timeText(ts) {
      const d = new Date(ts);
      if (Number.isNaN(d.getTime())) return String(ts || '').slice(0,16).replace('T',' ');
      const p = (n) => String(n).padStart(2, '0');
      return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    },
    todayStr() {
      const d = new Date();
      const p = (n) => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
    },
    async api(url, opts = {}) {
      const res = await fetch(url, { credentials: 'same-origin', ...opts });
      let body = null;
      try { body = await res.json(); } catch {}
      if (res.status === 401) {
        this.disconnectNotificationStream();
        const code = body && body.code;
        if (code === 'gogs_relogin') {
          this.loginForm.username = this.user || this.loginForm.username;
          this.loginError = (body && body.error) || 'Gogs 管理会话已失效，请重新登录';
        }
        this.user = null;
        throw new Error(code === 'gogs_relogin' ? this.loginError : '未登录');
      }
      if (!res.ok) {
        const err = new Error((body && body.error) || `HTTP ${res.status}`);
        err.payload = body;
        throw err;
      }
      return body;
    },
    toastMsg(msg, isErr = false, duration = 3000) {
      this.toast = msg;
      this.toastErr = isErr;
      this.toastSeq += 1;
      if (this.toastTimer) clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => { this.toast = ''; this.toastTimer = null; }, duration);
    },
    hideToast() {
      if (this.toastTimer) { clearTimeout(this.toastTimer); this.toastTimer = null; }
      this.toast = '';
    },
    async bootstrap() {
      try {
        const me = await this.api('/api/me');
        this.user = me.username;
        this.myRole = me.role || 'developer';
        await this.loadAll();
      } catch {
        this.user = null;
      }
    },
    async login() {
      this.loginError = '';
      this.loginLoading = true;
      try {
        const res = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(this.loginForm),
        });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(body.error || '登录失败');
        this.user = body.username;
        this.loginForm.password = '';
        await this.loadAll();
      } catch (e) {
        this.loginError = e.message || '登录失败';
      } finally {
        this.loginLoading = false;
      }
    },
    async logout() {
      this.disconnectNotificationStream();
      this.clearBanners();
      if (this._desktopNotifAsk) { document.removeEventListener('click', this._desktopNotifAsk, true); this._desktopNotifAsk = null; }
      if (this._esReconnectTimer) { clearTimeout(this._esReconnectTimer); this._esReconnectTimer = null; }
      this._lastSeenMsgId = 0;
      this._esOpenedOnce = false;
      this._esErrors = 0;
      try { await fetch('/api/logout', { method: 'POST' }); } catch {}
      this.lastViewedId = null;
      try { sessionStorage.removeItem('wb_lastviewed_' + (this.user || '')); } catch {}
      this.user = null;
      this.tickets = [];
      this.notifications = [];
      this.todos = [];
      this.todosCounts = { all: 0, rework: 0, testing: 0, feedback: 0 };
      this.assigneeFilter = '';
      this.notifOpen = false;
      this.notifInitialized = false;
      this.detail = null;
      this.downloadDirName = '';
      this.downloadDirReady = false;
      this.downloadRunBusy = null;
      this.downloadFolderBusy = null;
      this.downloadFolderProgress = '';
      currentDownloadDir = null;
      this.view = 'tickets';
    },
    async loadLabels() {
      try { this.labels = await this.api('/api/labels'); }
      catch { this.labels = []; }
    },
    async loadAll() {
      try { this.lastViewedId = Number(sessionStorage.getItem('wb_lastviewed_' + this.user)) || null; } catch (e) { this.lastViewedId = null; }
      this.projects = await this.api('/api/projects');
      await this.loadLabels();
      const enabled = this.projects.filter((p) => p.enabled !== 0);
      if (!this.projectId || !enabled.some((p) => p.id === this.projectId)) {
        this.projectId = enabled.length ? enabled[0].id : null;
      }
      this.profile = await this.api('/api/me/profile');
      this.roleMap = this.profile?.roles || {};
      this.applyDisplayNames(this.profile?.display_names || {}, true);
      this.loadAssignMembers();
      this.membersProjectId = this.projectId;
      await this.loadCabinetPerms();
      await this.loadFileRequestStatus();
      if (this.profile?.is_admin) await this.loadFileRequests();
      await this.loadTemplates();
      await this.loadTickets();
      await this.loadAssignMembers();
      await this.loadTodos();
      await this.loadDownloadDir();
      await this.loadAnnouncement();
      await this.loadNotifications();
      await this.initMessageBaseline();
      this.connectNotificationStream();
      this.armDesktopNotifAutoplay();
      this.notifInitialized = true;
    },
    async loadTemplates() {
      if (!this.projectId) {
        this.templates = [];
        this.templateInfo = null;
        return;
      }
      const res = await this.api('/api/projects/' + this.projectId + '/templates');
      this.templates = res.items || [];
      const saved = (() => { try { return Number(localStorage.getItem('wb_template_' + this.projectId)) || null; } catch { return null; } })();
      let id = this.templateId;
      if (!this.templates.some((t) => t.id === id)) id = saved;
      if (!this.templates.some((t) => t.id === id)) id = this.templates[0]?.id || null;
      this.templateId = id;
      this.templateInfo = this.templates.find((t) => t.id === id) || null;
      const nextFilters = {};
      for (const f of (this.templateInfo?.fields || [])) if (f.primary) nextFilters[f.key] = this.filters[f.key] || '';
      this.filters = nextFilters;
    },
    async loadTickets() {
      if (this.ticketDrawer) this.closeTicketDrawer();
      if (!this.projectId) {
        this.tickets = [];
        this.total = 0;
        this.counts = {};
        return;
      }
      if (!this.templateId && this.templates.length) this.templateId = this.templates[0].id;
      const params = new URLSearchParams({
        page: String(this.page),
        pageSize: String(this.pageSize),
        status: this.statusTab,
        sort: this.sorts.map((x) => x.field + ':' + x.dir).join(','),
      });
      if (this.templateId) params.set('template_id', String(this.templateId));
      if (this.search.trim()) params.set('search', this.search.trim());
      if (this.assigneeFilter) params.set('assignee', this.assigneeFilter);
      for (const [k, v] of Object.entries(this.filters)) if (v !== '' && v != null) params.set('filter_' + k, v);
      const res = await this.api('/api/projects/' + this.projectId + '/tickets?' + params);
      if (Array.isArray(res)) {
        this.tickets = res;
        this.total = res.length;
      } else {
        this.tickets = res.items || [];
        this.total = res.total || 0;
        this.counts = res.counts || this.counts;
        this.page = res.page || 1;
        if (res.template) {
          this.templateInfo = res.template;
          for (const f of (res.template.fields || [])) {
            if (f.primary && this.filters[f.key] === undefined) this.filters[f.key] = '';
          }
          const idx = this.templates.findIndex((t) => t.id === res.template.id);
          if (idx >= 0) this.templates.splice(idx, 1, { ...this.templates[idx], ...res.template });
        }
        this.filterOptions = res.filter_options || {};
      }
    },
    async reloadTickets() {
      await this.loadTemplates();
      await this.loadTickets();
      this.toastMsg('已刷新');
    },
    async selectProject(id) {
      const selected = this.projects.find((p) => p.id === id);
      if (!selected) return;
      if (selected.enabled === 0) { this.toastMsg('项目已停用', true); return; }
      this.expandOwner(this.ownerOfProject(selected));
      const stayWorklog = this.view === 'worklog';
      const staySummary = this.view === 'summary';
      if (this.worklogDrawerOpen) this.worklogCloseDrawer();
      this.projectId = id;
      this.assignMembers = [];
      this.assignMembersProjectId = null;
      this.assigneeFilter = '';
      this.view = stayWorklog ? 'worklog' : (staySummary ? 'summary' : 'tickets');
      this.expandedId = null;
      this.detail = null;
      this.templateId = null;
      this.templateInfo = null;
      this.filters = {};
      this.filterOptions = {};
      this.sorts = [{ field: 'last_tested_at', dir: 'desc' }];
      this.page = 1;
      await this.loadTemplates();
      if (stayWorklog) {
        this.tickets = [];
        this.total = 0;
        this.counts = { all: 0, rework: 0, testing: 0, feedback: 0, done: 0 };
        this.filterOptions = {};
        this.worklogItems = [];
        this.worklogPeopleFilter = [];
        this.worklogOnlyMine = false;
        this.worklogOnlyMissing = false;
        await this.refreshWorklogMembers(true);
        await this.loadWorklogs();
      } else if (staySummary) {
        await this.loadSummary();
      } else {
        await this.loadTickets();
      }
      await this.loadAssignMembers();
    },
    async switchTemplate() {
      const t = this.templates.find((x) => x.id === this.templateId);
      this.templateInfo = t || null;
      try { localStorage.setItem('wb_template_' + this.projectId, String(this.templateId)); } catch {}
      this.filters = {};
      for (const f of (t?.fields || [])) if (f.primary) this.filters[f.key] = '';
      this.filterOptions = {};
      this.sorts = [{ field: 'last_tested_at', dir: 'desc' }];
      this.page = 1;
      this.expandedId = null;
      await this.loadTickets();
    },
    async onFilterChange() {
      this.page = 1;
      await this.loadTickets();
    },
    async clearFilters() {
      for (const k of Object.keys(this.filters)) this.filters[k] = '';
      this.assigneeFilter = '';
      this.page = 1;
      await this.loadTickets();
    },
    async onAssigneeFilterChange() {
      this.page = 1;
      await this.loadTickets();
    },
    clearSearch() {
      this.search = '';
      this.page = 1;
      this.loadTickets();
    },
    filterSelectOptions(f) {
      const values = Array.from(new Set([...(this.filterOptions[f.key] || []), ...((f && f.options) || [])]));
      return [{ value: '', label: '全部' }].concat(values.map((v) => ({ value: v, label: v })));
    },
    async openTemplates() {
      this.view = 'templates';
      await this.loadTemplates();
    },
    openTicketDrawer(t) {
      this.ticketDrawer = t;
      this.expandedId = t.id;
      this.notifOpen = false;
      const issue = this.latestIssue(t);
      this.drawerImage = (issue?.images && issue.images[0] && issue.images[0].url) || (t.images && t.images[0] && t.images[0].url) || '';
      if (this.assignMembersProjectId !== this.projectId) {
        this.assignMembers = [];
        this.assignMembersProjectId = null;
        if (this.canWriteProject || this.canEditProposer(t)) this.loadAssignMembers();
      }
    },
    closeTicketDrawer() {
      this.ticketDrawer = null;
      this.expandedId = null;
      this.drawerImage = '';
    },
    backToList() {
      if (this._detailSpy) { this._detailSpy.disconnect(); this._detailSpy = null; }
      const from = this.detailFrom;
      this.detail = null;
      this.closeTicketDrawer();
      if (from === 'todos') {
        // 待办进入 → 回个人主页待办 Tab（保留各项目待办汇总视图）
        this.detailFrom = 'tickets';
        this.view = 'profile';
        this.profileTab = 'todo';
        this.loadTodos(true);
        return;
      }
      // 工单列表进入 → 回原列表页（page / 筛选 / 排序均保留）
      this.view = 'tickets';
      this.loadTickets();
    },
    notifTime(ts) {
      const t = new Date(ts).getTime();
      if (!t) return '';
      const diff = Date.now() - t;
      if (diff < 60000) return '刚刚';
      if (diff < 3600000) return Math.max(1, Math.floor(diff / 60000)) + ' 分钟前';
      if (diff < 86400000) return Math.floor(diff / 3600000) + ' 小时前';
      const d = new Date(t);
      const p = (n) => String(n).padStart(2, '0');
      const md = `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
      return d.getFullYear() === new Date().getFullYear() ? md : `${d.getFullYear()}-${md}`;
    },
    applyDisplayNames(names, resetForm = false) {
      this.displayNames = names || {};
      this.myDisplayName = this.displayNames[this.user] || '';
      if (resetForm || !this.nameForm) this.nameForm = this.myDisplayName;
    },
    dn(username) {
      if (!username) return '';
      return this.displayNames[username] || username;
    },
    dnInitial(username) {
      const name = this.dn(username);
      return name ? Array.from(name)[0].toUpperCase() : '?';
    },
    dnLabel(username) {
      const name = this.dn(username);
      return name === username ? username : name + ' · ' + username;
    },
    msgText(text, actor) {
      const value = String(text || '');
      if (!actor || !value.startsWith(actor + ' ')) return value;
      const name = this.dn(actor);
      return name === actor ? value : name + value.slice(actor.length);
    },
    async openNameTab() {
      this.profileTab = 'names';
      this.nameMsg = '';
      if (this.profile?.is_admin) await this.loadNameUsers();
    },
    async loadNameUsers() {
      this.nameLoading = true;
      try {
        const res = await this.api('/api/admin/display-names');
        this.nameUsers = res.items || [];
        this.applyDisplayNames(res.names || {}, false);
        const drafts = {};
        for (const u of this.nameUsers) drafts[u.username] = u.display_name || '';
        this.nameDraft = drafts;
      } catch (e) {
        this.nameMsg = e.message;
        this.nameMsgOk = false;
      } finally {
        this.nameLoading = false;
      }
    },
    async saveMyName() {
      this.nameSaving = true;
      this.nameMsg = '';
      try {
        const res = await this.api('/api/me/display-name', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ display_name: this.nameForm }),
        });
        this.applyDisplayNames(res.names || {}, false);
        this.nameForm = this.myDisplayName;
        if (this.profile) this.profile.display_name = this.myDisplayName;
        if (this.nameUsers.length) {
          const row = this.nameUsers.find((u) => u.username === this.user);
          if (row) row.display_name = this.myDisplayName;
          this.nameDraft[this.user] = this.myDisplayName;
        }
        this.nameMsg = this.myDisplayName ? '显示名已更新，全站优先显示这个名称' : '已清除显示名，恢复显示 Gogs 用户名';
        this.nameMsgOk = true;
        this.toastMsg('显示名已保存');
      } catch (e) {
        this.nameMsg = e.message;
        this.nameMsgOk = false;
      } finally {
        this.nameSaving = false;
      }
    },
    async saveNameMappings(list, successText) {
      this.nameSaving = true;
      this.nameMsg = '';
      try {
        const res = await this.api('/api/admin/display-names', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ names: list }),
        });
        this.applyDisplayNames(res.names || {}, false);
        for (const u of this.nameUsers) {
          if (Object.prototype.hasOwnProperty.call(this.nameDraft, u.username)) u.display_name = this.nameDraft[u.username] || '';
        }
        const mine = this.nameUsers.find((u) => u.username === this.user);
        if (mine) this.nameForm = mine.display_name || '';
        this.nameMsg = successText;
        this.nameMsgOk = true;
        this.toastMsg('姓名映射已保存');
      } catch (e) {
        this.nameMsg = e.message;
        this.nameMsgOk = false;
      } finally {
        this.nameSaving = false;
      }
    },
    async saveUserName(u) {
      if (!u) return;
      const name = String(this.nameDraft[u.username] || '').trim();
      await this.saveNameMappings([{ username: u.username, display_name: name }], `已保存 ${u.username} 的显示名`);
    },
    async saveAllNames() {
      if (!this.nameUsers.length) return;
      const list = this.nameUsers.map((u) => ({ username: u.username, display_name: String(this.nameDraft[u.username] || '').trim() }));
      await this.saveNameMappings(list, `已保存 ${list.length} 个用户的姓名映射`);
    },
    notifStatus(n) {
      return this.statusMeta(n.status);
    },
    notifActionLabel(n) {
      if (n && n.target_type === 'file-access-denied') return '重新申请';
      if (n && n.target_type === 'file-access') return '去授权';
      if (n && n.category === 'file') {
        if (this.cabinetPerms?.access) return '查看文件柜';
        if (!this.fileRequestPending) return '申请访问权限';
        const reqPath = this.fileRequestInfo?.path || '';
        if (n.path && n.path !== reqPath) return '已申请 · 更新文件';
        return '已申请，等待处理';
      }
      if (n && n.category === 'ticket') return '查看工单';
      if (n && n.category === 'announcement') return '查看公告';
      return '查看消息';
    },
    notifActionDisabled(n) {
      if (!n || n.category !== 'file' || this.cabinetPerms?.access || !this.fileRequestPending) return false;
      const reqPath = this.fileRequestInfo?.path || '';
      return !n.path || (!!reqPath && n.path === reqPath);
    },
    messageCategoryLabel(category) {
      return { ticket: '工单', file: '文件柜', announcement: '公告', system: '系统', notice: '提醒' }[category] || '消息';
    },
    connectNotificationStream() {
      if (this.notifSource || !this.user || typeof EventSource === 'undefined') return;
      try {
        const es = new EventSource('/api/events');
        // 连接建立/自动重连成功：补拉断线期间的新消息并补弹横幅（Last-Event-ID 服务端不支持，用基线 id 补偿）
        es.onopen = async () => {
          this._esErrors = 0;
          if (this._esReconnectTimer) { clearTimeout(this._esReconnectTimer); this._esReconnectTimer = null; }
          if (this._esOpenedOnce) await this.catchUpMissedMessages();
          this._esOpenedOnce = true;
        };
        es.addEventListener('message', (ev) => {
          let payload = {};
          try { payload = JSON.parse(ev.data || '{}'); } catch {}
          if (payload && payload.message && payload.message.id) {
            this._lastSeenMsgId = Math.max(this._lastSeenMsgId || 0, Number(payload.message.id));
          }
          if (payload && payload.message) {
            this.queueBanner(payload.message);
            if (payload.message.target_type === 'file-access' && this.profile?.is_admin) this.loadFileRequests();
          }
          this.scheduleNotifRefresh();
          this.notifPulse = true;
          setTimeout(() => { this.notifPulse = false; }, 1800);
        });
        es.addEventListener('message-read', (ev) => {
          let data = {};
          try { data = JSON.parse(ev.data || '{}'); } catch {}
          this.applyBannerRead(data);
          this.scheduleNotifRefresh();
        });
        es.addEventListener('force-logout', async () => {
          try { await this.logout(); } catch {}
          this.toastMsg('你已被管理员强制下线', true);
        });
        es.addEventListener('todos', () => { this.loadTodos(true); });
        es.addEventListener('file-perms', async () => {
          const prevAccess = !!this.cabinetPerms?.access;
          await this.loadCabinetPerms();
          if (!this.canAccessFiles()) {
            if (this.view === 'files') {
              this.view = 'tickets';
              this.fileEntries = [];
              this.filePath = '';
            }
            this.toastMsg('文件柜权限已被关闭', true);
          } else if (!prevAccess) {
            // 新获得权限：横幅/消息会告知，这里静默刷新即可
          } else {
            this.toastMsg('文件柜权限已更新');
          }
        });
        es.addEventListener('file-request', async () => {
          await this.loadFileRequestStatus();
          if (this.profile?.is_admin) await this.loadFileRequests();
        });
        es.addEventListener('ticket-comment', (ev) => {
          try {
            const d = JSON.parse(ev.data || '{}');
            if (d.comment && this.detail && this.detail.id === d.ticket_id) {
              if (!this.ticketComments.some((x) => x.id === d.comment.id || (x.author === d.comment.author && x.body === d.comment.body))) this.ticketComments.unshift(d.comment);
            }
          } catch {}
        });
        es.addEventListener('ticket-comment-delete', (ev) => {
          try {
            const d = JSON.parse(ev.data || '{}');
            if (d.comment_id && this.detail && this.detail.id === d.ticket_id) {
              this.ticketComments = this.ticketComments.filter((x) => x.id !== d.comment_id);
            }
          } catch {}
        });
        es.addEventListener('worklog', (ev) => { let pid = 0; try { pid = Number(JSON.parse(ev.data || '{}').project_id) || 0; } catch {} if (this.view === 'worklog' && (!pid || pid === this.projectId)) this.loadWorklogs(true); });
        es.addEventListener('announcement', () => { this.loadAnnouncement(); });
        es.addEventListener('names', async () => {
          try {
            const res = await this.api('/api/display-names');
            this.applyDisplayNames(res.names || {}, false);
          } catch {}
        });
        // 连续失败（网络断开/会话过期）时停止浏览器默认的无限重试，改用定时重连 + 30s 轮询兜底
        es.onerror = () => {
          this._esErrors = (this._esErrors || 0) + 1;
          if (this._esErrors >= 4 && es.readyState === EventSource.CLOSED) {
            es.close();
            this.notifSource = null;
            if (!this._esReconnectTimer) {
              this._esReconnectTimer = setTimeout(() => {
                this._esReconnectTimer = null;
                this.connectNotificationStream();
              }, 30000);
            }
          }
        };
        this.notifSource = es;
      } catch {}
    },
    // 断线重连后：拉取基线之后产生的未读消息补弹横幅（多标签仍由 localStorage 认领去重）
    async catchUpMissedMessages() {
      if (!this.user) return;
      try {
        const res = await this.api('/api/messages?category=unread&page=1&page_size=20');
        const items = res.items || [];
        const last = this._lastSeenMsgId || 0;
        for (const m of items.slice().reverse()) {
          if (Number(m.id) > last) {
            this._lastSeenMsgId = Math.max(this._lastSeenMsgId || 0, Number(m.id));
            this.queueBanner(m);
          }
        }
      } catch {}
    },
    disconnectNotificationStream() {
      if (this.notifSource) { try { this.notifSource.close(); } catch {} this.notifSource = null; }
    },
    async loadTodos(silent = false) {
      if (!this.user) { this.todos = []; this.todosCounts = { all: 0, rework: 0, testing: 0, feedback: 0 }; return; }
      this.todosLoading = true;
      try {
        const res = await this.api('/api/my/todos');
        this.todos = res.items || [];
        this.todosCounts = res.counts || { all: this.todos.length, rework: 0, testing: 0, feedback: 0 };
      } catch (e) {
        if (!silent) this.toastMsg(e.message, true);
      } finally { this.todosLoading = false; }
    },
    async openTodo(t) {
      if (!t) return;
      try {
        if (this.projectId !== t.project_id) {
          this.projectId = t.project_id;
          this.assignMembers = [];
          this.assignMembersProjectId = null;
          this.assigneeFilter = '';
          this.detail = null;
          await this.loadCabinetPerms();
          await this.loadTemplates();
          this.templateId = t.template_id || this.templateId;
          await this.loadTickets();
        }
        await this.openDetail({ id: t.id }, { from: 'todos' });
      } catch (e) { this.toastMsg(e.message, true); }
    },
    // 消息/已读事件可能成批到达：合并成一次请求
    scheduleNotifRefresh(delay = 220) {
      clearTimeout(this._notifRefreshTimer);
      this._notifRefreshTimer = setTimeout(async () => {
        this._notifRefreshTimer = null;
        await this.loadNotifications(true);
        if (this.view === 'messages') await this.loadMessages(this.messagePage, true);
      }, delay);
    },
    async loadNotifications(silent = false) {
      this.notifLoading = true;
      const beforeUnread = this.messageUnread;
      try {
        const res = await this.api('/api/messages?category=unread&page=1&page_size=5');
        this.notifications = res.items || [];
        this.messageUnread = res.unread || 0;
        this.messageCounts = res.counts || {};
        if (this.notifInitialized && this.messageUnread > beforeUnread) {
          this.notifPulse = true;
          setTimeout(() => { this.notifPulse = false; }, 1800);
        }
      } catch (e) {
        if (!silent) this.toastMsg(e.message, true);
      } finally {
        this.notifLoading = false;
      }
    },
    // SSE 断线补发基线：取当前最大消息 id，重连后只补弹比它新的消息
    async initMessageBaseline() {
      try {
        const res = await this.api('/api/messages?page=1&page_size=1');
        const first = (res.items || [])[0];
        this._lastSeenMsgId = first ? Number(first.id) || 0 : 0;
      } catch { this._lastSeenMsgId = 0; }
    },
    async refreshMessageCounts() {
      try {
        const res = await this.api('/api/messages/counts');
        this.messageUnread = res.unread || 0;
        this.messageCounts = res.counts || {};
      } catch {}
    },
    async requestFileAccess(path) {
      try {
        const res = await this.api('/api/files/request-access', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ path: path || '' }),
        });
        if (res.granted) {
          this.fileRequestPending = false;
          await this.loadCabinetPerms();
          this.toastMsg('你已有文件柜访问权限，请重新打开文件柜');
        } else {
          this.fileRequestPending = true;
          this.fileRequestInfo = { path: path || '', created_at: new Date().toISOString() };
          this.toastMsg(res.pending ? '已更新申请文件，等待管理员处理' : '已向管理员发送文件柜访问申请');
        }
        await this.loadFileRequestStatus();
      } catch (e) {
        this.toastMsg(e.message, true);
      }
    },
    async loadFileRequestStatus() {
      try {
        const res = await this.api('/api/files/request-status');
        this.fileRequestPending = !!res.pending;
        this.fileRequestInfo = res.request || null;
      } catch {}
    },
    async loadFileRequests() {
      if (!this.profile?.is_admin) { this.fileRequests = []; return; }
      try {
        const res = await this.api('/api/admin/file-requests');
        const items = res.items || [];
        const grants = { ...this.fileRequestGrant };
        for (const r of items) if (!grants[r.id]) grants[r.id] = 'access';
        this.fileRequestGrant = grants;
        this.fileRequests = items;
      } catch { this.fileRequests = []; }
    },
    async handleFileRequest(req, action) {
      if (!req || !req.id) return;
      if (action === 'ignore') {
        const ok = await this.confirmDialog(
          '忽略申请',
          '忽略后申请人会收到「未通过」通知，确定忽略 ' + req.username + ' 的申请？',
          { danger: true, okText: '忽略' }
        );
        if (!ok) return;
      }
      this.fileRequestBusy = req.id;
      try {
        await this.api('/api/admin/file-requests/' + req.id, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action, grant: this.fileRequestGrant[req.id] || 'access' }),
        });
        this.toastMsg(action === 'approve' ? '已批准并按所选范围开通权限' : '已忽略该申请');
        const grants = { ...this.fileRequestGrant };
        delete grants[req.id];
        this.fileRequestGrant = grants;
        await Promise.all([this.loadFileRequests(), this.loadCabinetPermAdmin()]);
      } catch (e) {
        this.toastMsg(e.message, true);
      } finally {
        this.fileRequestBusy = 0;
      }
    },
    clearBanners() {
      for (const b of this.banners) clearTimeout(b.timer);
      this.banners = [];
      this.bannerQueue = [];
      this.bannerPumping = false;
      this.bannerDropped = 0;
    },
    queueBanner(message) {
      if (!this.user) return;
      if (!message || !message.id) return;
      if (message.category === 'announcement') return;
      if (message.read_at) return;
      if (this.notifOpen || this.view === 'messages') return;
      if (this.upsertBannerMessage(message)) return;
      const enqueue = () => {
        if (this.notifOpen || this.view === 'messages') return;
        if (this.upsertBannerMessage(message)) return;
        if (!this.claimBanner(message.id)) return;
        this.enqueueBanner(message);
        this.showDesktopNotification(message);
      };
      // 多个标签页同时收到同一条 SSE：优先让当前聚焦的标签弹，其余标签延时后让位
      if (document.hasFocus()) enqueue();
      else setTimeout(() => {
        if (document.visibilityState !== 'visible') return;
        enqueue();
      }, 260);
    },
    // 同一条消息被服务端更新（工单通知合并）时，刷新内容并置顶，不重复弹
    upsertBannerMessage(message) {      const b = this.banners.find((x) => x.message.id === message.id);
      if (b) {
        b.message = message;
        b.paused = false;
        b.remaining = 8000;
        this.startBannerTimer(b);
        const i = this.banners.indexOf(b);
        if (i > 0) {
          this.banners.splice(i, 1);
          this.banners.unshift(b);
          this.banners.forEach((x, j) => { x.slot = j; });
        }
        return true;
      }
      const q = this.bannerQueue.find((m) => m.id === message.id);
      if (q) { Object.assign(q, message); return true; }
      return false;
    },
    // 桌面系统通知：仅在标签后台/失焦时弹，点击聚焦窗口并跳到对应消息（与横幅同一认领方，多标签不重复）
    showDesktopNotification(message) {
      try {
        if (!this.desktopNotif || !this.desktopNotifSupported) return;
        if (Array.isArray(this.desktopNotifCats) && !this.desktopNotifCats.includes(message.category)) return;
        if (Notification.permission !== 'granted') return;
        if (!document.hidden && document.hasFocus()) return;
        const n = new Notification(this.msgText(message.title || '研发工作台', message.actor || ''), {
          body: this.msgText(message.body || '', message.actor || ''),
          tag: 'wb-' + message.id,
          icon: '/favicon-256.png',
        });
        n.onclick = () => {
          try { window.focus(); n.close(); } catch {}
          this.openNotification(message);
        };
      } catch {}
    },
    notifCatOptions() {
      return [
        { key: 'ticket', label: '工单' },
        { key: 'notice', label: '提醒' },
        { key: 'file', label: '文件柜' },
        { key: 'system', label: '系统' },
      ];
    },
    toggleDesktopNotifCat(key) {
      if (!this.desktopNotif) { this.toastMsg('请先开启桌面通知', true); return; }
      const set = new Set(Array.isArray(this.desktopNotifCats) ? this.desktopNotifCats : []);
      if (set.has(key)) set.delete(key); else set.add(key);
      this.desktopNotifCats = [...set];
      try { localStorage.setItem('wb_desktop_ncats', JSON.stringify(this.desktopNotifCats)); } catch {}
    },
    async toggleDesktopNotif() {
      if (!this.desktopNotifSupported) { this.toastMsg('当前浏览器不支持桌面通知', true); return; }
      if (this.desktopNotif) {
        this.desktopNotif = false;
        try { localStorage.setItem('wb_desktop_notif', '0'); } catch {}
        this.toastMsg('桌面通知已关闭');
        return;
      }
      let permission = Notification.permission;
      if (permission === 'default') {
        try { permission = await Notification.requestPermission(); } catch { permission = 'denied'; }
      }
      if (permission !== 'granted') {
        this.toastMsg(permission === 'denied' ? '浏览器已禁止桌面通知，请在地址栏权限里手动允许' : '未授予桌面通知权限', true);
        return;
      }
      this.desktopNotif = true;
      try { localStorage.setItem('wb_desktop_notif', '1'); } catch {}
      this.toastMsg('桌面通知已开启：标签在后台时弹系统通知');
    },
    // 默认允许：登录后借用户的第一次点击（浏览器要求权限申请必须由手势触发）代为申请一次，
    // 授权后自动开启；明确点过「关」(localStorage '0') 的人不再打扰
    armDesktopNotifAutoplay() {
      if (!this.desktopNotifSupported) return;
      try {
        if (localStorage.getItem('wb_desktop_notif') === '0') return;
        if (Notification.permission !== 'default') return;
        if (this._desktopNotifAsk) document.removeEventListener('click', this._desktopNotifAsk, true);
        const ask = () => {
          document.removeEventListener('click', ask, true);
          this._desktopNotifAsk = null;
          Notification.requestPermission().then((p) => {
            if (p === 'granted' && localStorage.getItem('wb_desktop_notif') !== '0') {
              this.desktopNotif = true;
              try { localStorage.setItem('wb_desktop_notif', '1'); } catch {}
              this.toastMsg('桌面通知已默认开启，可点铃铛面板里的开关关闭');
            }
          }).catch(() => {});
        };
        this._desktopNotifAsk = ask;
        document.addEventListener('click', ask, true);
      } catch {}
    },
    claimBanner(id) {
      try {
        const key = 'wb_banner_claim_' + (this.user || '') + '_' + id;
        const now = Date.now();
        const prev = localStorage.getItem(key) || '';
        const [owner, ts] = prev.split('|');
        if (owner && owner !== this.bannerTabId && now - Number(ts || 0) < 60000) return false;
        localStorage.setItem(key, this.bannerTabId + '|' + now);
        if (!this._bannerClaimKeys) this._bannerClaimKeys = [];
        this._bannerClaimKeys.push(key);
        if (this._bannerClaimKeys.length > 60) this._bannerClaimKeys.splice(0, this._bannerClaimKeys.length - 60);
        if (Math.random() < 0.08) {
          for (let i = localStorage.length - 1; i >= 0; i--) {
            const k = localStorage.key(i);
            if (!k || !k.startsWith('wb_banner_claim_')) continue;
            const [, t] = String(localStorage.getItem(k) || '').split('|');
            if (now - Number(t || 0) > 120000) localStorage.removeItem(k);
          }
        }
        const check = localStorage.getItem(key) || '';
        return check.startsWith(this.bannerTabId + '|');
      } catch { return true; }
    },
    releaseBannerClaims() {
      try {
        for (const k of this._bannerClaimKeys || []) localStorage.removeItem(k);
      } catch {}
      this._bannerClaimKeys = [];
    },
    enqueueBanner(message) {
      if (this.bannerQueue.length >= 12) {
        this.bannerQueue.shift();
        this.bannerDropped++;
      }
      this.bannerQueue.push(message);
      this.pumpBanners();
    },
    removeBannerMessage(id) {
      this.bannerQueue = this.bannerQueue.filter((m) => m.id !== id);
      for (const b of [...this.banners]) if (b.message.id === id) this.removeBanner(b);
    },
    removeBannersCategory(category) {
      this.bannerQueue = this.bannerQueue.filter((m) => m.category !== category);
      for (const b of [...this.banners]) if (b.message.category === category) this.removeBanner(b);
    },
    removeBannersTicket(ticketId) {
      const id = Number(ticketId);
      if (!Number.isInteger(id)) return;
      this.bannerQueue = this.bannerQueue.filter((m) => Number(m.ticket_id) !== id);
      for (const b of [...this.banners]) if (Number(b.message.ticket_id) === id) this.removeBanner(b);
    },
    applyBannerRead(data) {
      if (!data) return;
      if (data.all && (!data.category || data.category === 'all')) this.clearBanners();
      else if (data.all) this.removeBannersCategory(data.category);
      else if (data.ticket) this.removeBannersTicket(data.ticket);
      else if (data.id) this.removeBannerMessage(Number(data.id));
    },
    pumpBanners() {
      if (document.hidden || this.bannerPumping || !this.bannerQueue.length) return;
      this.bannerPumping = true;
      this.showBanner(this.bannerQueue.shift());
      setTimeout(() => {
        this.bannerPumping = false;
        this.pumpBanners();
      }, 800);
    },
    showBanner(message) {
      if (!message) return;
      if (this.notifOpen || this.view === 'messages') return;
      if (this.banners.length >= 3) this.removeBanner(this.banners[this.banners.length - 1]);
      const b = {
        key: message.id + ':' + Date.now(),
        message,
        slot: 0,
        paused: false,
        remaining: 8000,
        deadline: 0,
        timer: null,
        leaving: false,
      };
      this.banners.unshift(b);
      this.banners.forEach((x, i) => { x.slot = i; });
      this.startBannerTimer(b);
    },
    startBannerTimer(b) {
      b.deadline = Date.now() + b.remaining;
      clearTimeout(b.timer);
      b.timer = setTimeout(() => this.removeBanner(b), b.remaining);
    },
    pauseBanner(b) {
      if (!b || b.paused) return;
      b.paused = true;
      b.remaining = Math.max(0, b.deadline - Date.now());
      clearTimeout(b.timer);
    },
    resumeBanner(b) {
      if (!b || !b.paused) return;
      b.paused = false;
      if (b.remaining <= 0) { this.removeBanner(b); return; }
      this.startBannerTimer(b);
    },
    removeBanner(b) {
      if (!b || b.leaving) return;
      clearTimeout(b.timer);
      const i = this.banners.indexOf(b);
      if (i < 0) return;
      // macOS 消失动作：向右滑出屏幕再移除；弱化动效偏好时直接移除
      const reduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        this.banners.splice(i, 1);
        this.banners.forEach((x, j) => { x.slot = j; });
        return;
      }
      b.leaving = true;
      setTimeout(() => {
        const j = this.banners.indexOf(b);
        if (j >= 0) this.banners.splice(j, 1);
        this.banners.forEach((x, k) => { x.slot = k; });
      }, 280);
    },
    async openBanner(b) {
      if (!b) return;
      const message = b.message;
      this.removeBanner(b);
      await this.openNotification(message);
    },
    messageDayLabel(ts) {
      const d = new Date(ts);
      if (Number.isNaN(d.getTime())) return '更早';
      const now = new Date();
      const start = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      const day = 86400000;
      if (start === today) return '今天';
      if (start === today - day) return '昨天';
      if (d.getFullYear() === now.getFullYear()) return `${d.getMonth() + 1} 月 ${d.getDate()} 日`;
      return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`;
    },
    async loadMessages(page = 1, silent = false) {
      this.messageLoading = true;
      try {
        const q = new URLSearchParams({
          category: this.messageCategory,
          page: String(page),
          page_size: String(this.messagePageSize),
        });
        const keyword = String(this.mcSearch || '').trim();
        if (keyword) q.set('q', keyword);
        const res = await this.api('/api/messages?' + q);
        this.mcMessages = res.items || [];
        this.messagePage = res.page || page;
        this.messageTotal = res.total || 0;
        this.messageUnread = res.unread || 0;
        this.messageCounts = res.counts || {};
        if (this.mcSelected) {
          const fresh = this.mcMessages.find((x) => x.id === this.mcSelected.id);
          if (fresh) this.mcSelected = fresh;
        }
      } catch (e) {
        if (!silent) this.toastMsg(e.message, true);
      } finally {
        this.messageLoading = false;
      }
    },
    async openMessages(category = 'all') {
      if (this.view !== 'messages') this.messageReturnView = this.view;
      this.clearBanners();
      this.view = 'messages';
      this.notifOpen = false;
      this.messageCategory = category;
      this.messagePage = 1;
      this.mcSearch = '';
      this.mcSelected = null;
      this.mcTicket = null;
      await this.loadMessages(1);
    },
    closeMessages() {
      const back = this.messageReturnView && this.messageReturnView !== 'messages' ? this.messageReturnView : 'tickets';
      this.view = back === 'detail' && !this.detail ? 'tickets' : back;
      this.mcSelected = null;
      this.mcTicket = null;
    },
    scheduleMessageSearch() {
      clearTimeout(this.mcSearchTimer);
      this.mcSearchTimer = setTimeout(() => {
        this.mcSelected = null;
        this.mcTicket = null;
        this.loadMessages(1, true);
      }, 280);
    },
    async selectMessage(m) {
      if (!m) return;
      this.mcSelected = m;
      this.mcTicket = null;
      if (!m.read_at) {
        m.read_at = new Date().toISOString();
        try { await this.api('/api/messages/' + m.id + '/read', { method: 'POST' }); }
        catch { m.read_at = null; }
        this.notifications = this.notifications.filter((x) => x.id !== m.id);
        await this.refreshMessageCounts();
      }
      if (m.category === 'ticket' && m.ticket_id) this.loadMessageTicket(m);
    },
    async loadMessageTicket(m) {
      const seq = ++this.mcTicketSeq;
      this.mcTicketLoading = true;
      this.mcTicket = null;
      try {
        const t = await this.api('/api/tickets/' + m.ticket_id);
        if (seq === this.mcTicketSeq) this.mcTicket = t;
      } catch {
        if (seq === this.mcTicketSeq) this.mcTicket = null;
      } finally {
        if (seq === this.mcTicketSeq) this.mcTicketLoading = false;
      }
    },
    async markMessageUnread(m) {
      if (!m) return;
      try { await this.api('/api/messages/' + m.id + '/unread', { method: 'POST' }); } catch {}
      m.read_at = null;
      if (this.mcSelected && this.mcSelected.id === m.id) this.mcSelected = { ...this.mcSelected, read_at: null };
      await this.loadNotifications(true);
      await this.loadMessages(this.messagePage, true);
    },
    async switchMessageCategory(category) {
      this.messageCategory = category;
      this.messagePage = 1;
      this.mcSelected = null;
      this.mcTicket = null;
      await this.loadMessages(1);
    },
    async loadAnnouncement() {
      try {
        const res = await this.api('/api/announcement');
        const items = (res && res.items) || [];
        // 多公告堆叠：全部 active 公告入队；把第一条（最早的未读）弹出来，确认后自动弹下一条
        const unread = items.filter((a) => a.message_id && !a.read);
        this._announcementUnread = unread.length;
        this.announcement = unread.length ? unread[0] : (items.length ? items[items.length - 1] : null);
        if (unread.length) this.announcementOpen = true;
      } catch {}
    },
    async dismissAnnouncement() {
      this.announcementOpen = false;
      const a = this.announcement;
      if (a && a.message_id && !a.read) {
        a.read = true;
        try { await this.api('/api/messages/' + a.message_id + '/read', { method: 'POST' }); } catch { a.read = false; }
        await this.refreshMessageCounts();
      }
      // 队列里还有未读 → 弹下一条
      const res = await this.api('/api/announcement').catch(() => null);
      const next = ((res && res.items) || []).find((x) => x.message_id && !x.read);
      if (next) {
        this.announcement = next;
        this.announcementOpen = true;
      }
    },
    async uploadAnnouncementImage(file) {
      if (!file) return;
      if (!file.type.startsWith('image/')) { this.toastMsg('只支持图片文件', true); return; }
      if (file.size > 8 * 1024 * 1024) { this.toastMsg('图片不能超过 8MB', true); return; }
      if (this.announcementImages.length >= 6) { this.toastMsg('最多 6 张图', true); return; }
      this.announcementUploading = true;
      try {
        const res = await fetch('/api/admin/announcements/images?name=' + encodeURIComponent(file.name), {
          method: 'PUT', headers: { 'Content-Type': file.type || 'application/octet-stream' }, body: file, credentials: 'same-origin',
        });
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || '上传失败');
        const j = await res.json();
        this.announcementImages.push(j);
        this.toastMsg('图片已添加');
      } catch (e) { this.toastMsg(e.message, true); }
      finally { this.announcementUploading = false; }
    },
    removeAnnouncementImage(i) { this.announcementImages.splice(i, 1); },
    async publishAnnouncement() {
      const title = String(this.announcementForm.title || '').trim();
      const body = String(this.announcementForm.body || '').trim();
      if (!title || !body) { this.toastMsg('请填写公告标题和内容', true); return; }
      this.announcementSaving = true;
      try {
        const a = await this.api('/api/admin/announcements', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title, body, images: this.announcementImages.map((x) => x.path) }),
        });
        this.announcement = a;
        this.announcementOpen = true;
        this.announcementForm = { title: '', body: '' };
        this.announcementImages = [];
        this.toastMsg('公告已发布，所有在线用户会立即收到');
        this.refreshAudit();
      } catch (e) {
        this.toastMsg(e.message, true);
      } finally {
        this.announcementSaving = false;
      }
    },
    async toggleNotifications() {
      this.notifOpen = !this.notifOpen;
      if (this.notifOpen) await this.loadNotifications(true);
    },
    async markNotificationRead(n) {
      const wasUnread = !n.read_at;
      if (wasUnread) {
        try { await this.api('/api/messages/' + n.id + '/read', { method: 'POST' }); } catch {}
        n.read_at = new Date().toISOString();
      }
      this.notifications = this.notifications.filter((x) => x.id !== n.id);
      const inList = this.mcMessages.find((x) => x.id === n.id);
      if (inList) inList.read_at = n.read_at;
      if (this.mcSelected && this.mcSelected.id === n.id) this.mcSelected = { ...this.mcSelected, read_at: n.read_at };
      await this.refreshMessageCounts();
    },
    async markNotificationUnread(n) {
      try { await this.api('/api/messages/' + n.id + '/unread', { method: 'POST' }); } catch {}
      n.read_at = null;
      await this.loadNotifications(true);
      if (this.view === 'messages') await this.loadMessages(this.messagePage, true);
    },
    async dismissNotification(n) {
      await this.markNotificationRead(n);
    },
    async readAllNotifications(category = 'all') {
      try { await this.api('/api/messages/read-all?category=' + encodeURIComponent(category), { method: 'POST' }); } catch {}
      this.notifOpen = false;
      await this.loadNotifications(true);
      if (this.view === 'messages') await this.loadMessages(1, true);
    },
    async markTicketNotificationRead(ticketId) {
      const matches = this.notifications.filter((n) => n.category === 'ticket' && n.ticket_id === ticketId && !n.read_at);
      if (!matches.length) return;
      // 一次请求把该工单的全部未读消息标记已读（服务端推 message-read {ticket}，横幅/其他标签同步）
      try { await this.api('/api/tickets/' + ticketId + '/read-messages', { method: 'POST' }); } catch {}
      const ids = new Set(matches.map((n) => n.id));
      this.notifications = this.notifications.filter((n) => !ids.has(n.id));
      for (const m of this.mcMessages) if (ids.has(m.id)) m.read_at = new Date().toISOString();
      await this.refreshMessageCounts();
    },
    async openNotification(n) {
      this.notifOpen = false;
      if (!n.read_at) await this.markNotificationRead(n);
      if (n.target_type === 'file-access-denied') {
        await this.requestFileAccess(n.path);
        return;
      }
      if (n.target_type === 'file-access') {
        this.focusPermUser = n.actor || n.target_id || '';
        await this.openPermFromFiles();
        return;
      }
      if (n.category === 'file') {
        if (!this.canAccessFiles()) {
          await this.loadCabinetPerms();
          if (!this.canAccessFiles()) {
            if (this.fileRequestPending) {
              const reqPath = this.fileRequestInfo?.path || '';
              if (n.path && n.path !== reqPath) { await this.requestFileAccess(n.path); return; }
              this.toastMsg('已提交过申请，请等待管理员处理');
              return;
            }
            await this.requestFileAccess(n.path);
            return;
          }
        }
        this.view = 'files';
        this.filePath = String(n.path || '').split('/').slice(0, -1).join('/');
        await this.loadFiles();
        return;
      }
      if (n.category === 'announcement') {
        this.announcement = {
          id: Number(n.target_id) || null,
          title: String(n.title || '').replace(/^系统公告 · /, ''),
          body: n.body || '', created_at: n.created_at,
          message_id: n.id, read: true,
        };
        this.announcementOpen = true;
        return;
      }
      if (n.category !== 'ticket' || !n.ticket_id) return;
      if (this.projectId !== n.project_id) {
        this.projectId = n.project_id;
        await this.loadCabinetPerms();
        await this.loadTemplates();
        await this.loadTickets();
      }
      await this.openDetail({ id: n.ticket_id }, { from: 'tickets' });
    },
    assigneeInitial(name) {
      return name ? this.dnInitial(name) : '?';
    },
    assigneeRole(name) {
      const m = this.assignMembers.find((x) => x.username === name);
      return m ? m.role : '';
    },
    async loadAssignMembers(force = false) {
      if (!this.projectId) return;
      if (!force && this.assignMembersProjectId === this.projectId) return;
      try {
        this.assignMembers = await this.api('/api/projects/' + this.projectId + '/members' + (force ? '?sync=1' : ''));
        this.assignMembersProjectId = this.projectId;
      } catch { this.assignMembers = []; }
    },
    assigneeList(t) {
      if (!t) return [];
      const list = Array.isArray(t.assignees) ? t.assignees.filter(Boolean) : [];
      if (t.assignee && !list.includes(t.assignee)) list.unshift(t.assignee);
      return list;
    },
    assigneeText(t) {
      return this.assigneeList(t).map((u) => this.dn(u)).join('、');
    },
    openAssignEditor(t) {
      if (!t || !this.canWriteProject) return;
      this.assignEditorTicketId = t.id;
      this.assignDraft = this.assigneeList(t).slice();
      this.assignPrimary = t.assignee || this.assignDraft[0] || '';
      this.assignEditorOpen = true;
      this.loadAssignMembers(true);
    },
    toggleAssignDraft(username) {
      if (!username) return;
      const i = this.assignDraft.indexOf(username);
      if (i >= 0) {
        this.assignDraft.splice(i, 1);
        if (this.assignPrimary === username) this.assignPrimary = this.assignDraft[0] || '';
      } else {
        this.assignDraft.push(username);
        if (!this.assignPrimary) this.assignPrimary = username;
      }
    },
    setAssignPrimary(username) {
      if (!username) return;
      if (!this.assignDraft.includes(username)) this.assignDraft.push(username);
      this.assignPrimary = username;
    },
    async saveAssignees() {
      if (!this.assignEditorTicketId || this.assignSaving) return;
      if (this.assignDraft.length && !this.assignPrimary) { this.toastMsg('请选择一位主负责人', true); return; }
      this.assignSaving = true;
      try {
        const updated = await this.api('/api/tickets/' + this.assignEditorTicketId + '/assignees', {
          method: 'PATCH', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ assignees: this.assignDraft, primary: this.assignDraft.length ? this.assignPrimary : '' }),
        });
        if (this.detail && this.detail.id === updated.id) this.detail = updated;
        if (this.ticketDrawer && this.ticketDrawer.id === updated.id) this.ticketDrawer = updated;
        const t = this.tickets.find((x) => x.id === updated.id);
        if (t) { t.assignee = updated.assignee; t.assignees = updated.assignees; }
        this.assignEditorOpen = false;
        this.toastMsg(updated.assignees.length ? '已更新指派人：主负责人 ' + updated.assignee : '已取消指派');
      } catch (e) { this.toastMsg(e.message, true); }
      finally { this.assignSaving = false; }
    },
    async toggleAssign() {
      if (!this.canWriteProject || !this.detail) return;
      this.assignOpen = !this.assignOpen;
      this.proposerOpen = false;
      if (this.assignOpen) await this.loadAssignMembers(true);
    },
    async assignDrawer(event) {
      const t = this.ticketDrawer;
      if (!t || !this.canWriteProject) return;
      const username = typeof event === 'string' ? event : (event && event.value !== undefined ? event.value : '');
      try {
        const updated = await this.api('/api/tickets/' + t.id + '/assignee', {
          method: 'PATCH', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username }),
        });
        t.assignee = updated.assignee;
        const listTicket = this.tickets.find((x) => x.id === t.id);
        if (listTicket) listTicket.assignee = updated.assignee;
        this.toastMsg(username ? '已指派给 ' + username : '已取消指派');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async assignTo(username) {
      if (!this.detail || !this.canWriteProject) return;
      try {
        const updated = await this.api('/api/tickets/' + this.detail.id + '/assignee', {
          method: 'PATCH', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: username || '' }),
        });
        this.detail = updated;
        const listTicket = this.tickets.find((x) => x.id === updated.id);
        if (listTicket) listTicket.assignee = updated.assignee;
        this.assignOpen = false;
        this.toastMsg(username ? '已指派给 ' + username : '已取消指派');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async toggleProposer() {
      if (!this.detail || !this.canEditProposer(this.detail)) return;
      this.proposerOpen = !this.proposerOpen;
      this.assignOpen = false;
      if (this.proposerOpen) await this.loadAssignMembers(true);
    },
    async setProposer(username) {
      if (!this.detail || !this.canEditProposer(this.detail) || !username) return;
      try {
        const updated = await this.api('/api/tickets/' + this.detail.id + '/proposer', {
          method: 'PATCH', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username }),
        });
        this.detail = updated;
        const listTicket = this.tickets.find((x) => x.id === updated.id);
        if (listTicket) listTicket.proposer = updated.proposer;
        if (this.ticketDrawer && this.ticketDrawer.id === updated.id) this.ticketDrawer = updated;
        this.proposerOpen = false;
        this.toastMsg('已把 ' + username + ' 设为提出人，工艺已反馈时由对方验收');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async changeProposerDrawer(event) {
      const t = this.ticketDrawer;
      if (!t || !this.canEditProposer(t)) return;
      const username = typeof event === 'string' ? event : (event && event.value !== undefined ? event.value : '');
      if (!username) return;
      try {
        const updated = await this.api('/api/tickets/' + t.id + '/proposer', {
          method: 'PATCH', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username }),
        });
        t.proposer = updated.proposer;
        if (this.detail && this.detail.id === t.id) this.detail = updated;
        const listTicket = this.tickets.find((x) => x.id === t.id);
        if (listTicket) listTicket.proposer = updated.proposer;
        this.toastMsg('已把 ' + username + ' 设为提出人');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    scrollToSection(id) {
      const el = document.getElementById(id);
      if (!el) return;
      const screen = el.closest('.screen') || document.querySelector('.screen.on');
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      if (screen && screen.scrollTo) {
        const max = Math.max(0, screen.scrollHeight - screen.clientHeight);
        const top = el.getBoundingClientRect().top - screen.getBoundingClientRect().top + screen.scrollTop - 62;
        const target = Math.max(0, Math.min(max, top));
        const before = screen.scrollTop;
        screen.scrollTo({ top: target, behavior });
        // 内嵌浏览器/后台标签页可能暂停平滑滚动，作为兜底直接定位
        setTimeout(() => {
          if (target !== before && Math.abs(screen.scrollTop - before) < 2) {
            const previous = screen.style.scrollBehavior;
            screen.style.scrollBehavior = 'auto';
            screen.scrollTop = target;
            screen.style.scrollBehavior = previous;
          }
        }, 560);
      } else {
        el.scrollIntoView({ behavior, block: 'start' });
      }
      this.detailNavActive = id;
    },
    markRecentlyViewed(id) {
      this.lastViewedId = id;
      try { sessionStorage.setItem('wb_lastviewed_' + (this.user || ''), String(id)); } catch {}
    },
    setupDetailSpy() {
      if (this._detailSpy) { this._detailSpy.disconnect(); this._detailSpy = null; }
      if (this.view !== 'detail') return;
      const screen = this.$el?.querySelector('.screen.on');
      if (!screen || typeof IntersectionObserver === 'undefined') return;
      const sections = this.detailNavItems.map((item) => document.getElementById(item.id)).filter(Boolean);
      if (!sections.length) return;
      this._detailSpy = new IntersectionObserver((entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) this.detailNavActive = visible[0].target.id;
      }, { root: screen, rootMargin: '-64px 0px -58% 0px', threshold: [0, 0.1, 0.4] });
      sections.forEach((section) => this._detailSpy.observe(section));
    },
    async openDetail(t, opts = {}) {
      this.detailFrom = opts.from || (this.view === 'profile' ? 'todos' : 'tickets');
      this.closeTicketDrawer();
      try {
        this.detail = await this.api(`/api/tickets/${t.id}`);
        this.markRecentlyViewed(t.id);
        const def = this.labels.find((l) => l.is_default);
        this.detailLabelId = this.detail.label ? this.detail.label.id : (def ? def.id : null);
        this.detailNote = this.detail.label_note || '';
        this.syncDetailIssues();
        this.assignOpen = false;
        this.proposerOpen = false;
        this.notifOpen = false;
        this.verifyLevel = 'rework_2';
        this.assignMembers = [];
        this.assignMembersProjectId = null;
        if (this.canWriteProject || this.canEditProposer(this.detail)) this.loadAssignMembers(true);
        this.loadTicketComments(this.detail.id);
        this.syncCommentMembers();
        this.markTicketNotificationRead(this.detail.id);
        this.view = 'detail';
        this.detailNavActive = 'detail-overview';
        this.$nextTick(() => this.setupDetailSpy());
      } catch (e) {
        this.toastMsg(e.message, true);
      }
    },
    parseTaskFilename(name) {
      const base = String(name || '').replace(/\.zip$/i, '');
      const m = base.match(/^(.+?)_(OP\d+)(?:_(\d{12,14}))?$/i);
      if (!m) return null;
      return { workpiece_type: m[1].trim(), operation_id: m[2].toUpperCase(), time: m[3] || '' };
    },
    initUploadFields() {
      const out = {};
      for (const f of (this.uploadTemplateInfo?.fields || [])) {
        out[f.key] = this.uploadParsed && f.key === 'workpiece_type' ? this.uploadParsed.workpiece_type
          : this.uploadParsed && f.key === 'operation_id' ? this.uploadParsed.operation_id : '';
      }
      this.uploadFields = out;
      this.uploadProposer = this.uploadTemplateInfo?.default_proposer || this.user || '';
      this.uploadAssignee = this.uploadTemplateInfo?.default_assignee || '';
    },
    openColumnSettings() {
      this.columnDraft = this.tableColumns.map((c) => ({ ...c }));
      this.columnSettingsOpen = true;
    },
    moveColumn(index, dir) {
      const j = index + dir;
      if (j < 0 || j >= this.columnDraft.length) return;
      const arr = this.columnDraft;
      [arr[index], arr[j]] = [arr[j], arr[index]];
    },
    resetColumnSettings() {
      this.columnDraft = this.defaultTableColumns.map((c) => ({ ...c }));
    },
    onHeaderClick(col) {
      if (this.colDragJustEnded) { this.colDragJustEnded = false; return; }
      if (col.sortable) this.toggleSort(col.sortKey);
    },
    startColumnDrag(col, e) {
      if (col.kind === 'actions') { e.preventDefault(); return; }
      this.dragColId = col.id;
      this.dragOverColId = '';
      this.colDragJustEnded = false;
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', col.id);
    },
    overColumn(col) {
      if (!this.dragColId || this.dragColId === col.id) return;
      this.dragOverColId = col.id;
    },
    leaveColumn(col) {
      if (this.dragOverColId === col.id) this.dragOverColId = '';
    },
    endColumnDrag() {
      this.dragColId = '';
      this.dragOverColId = '';
      this.colDragJustEnded = true;
      setTimeout(() => { this.colDragJustEnded = false; }, 180);
    },
    async dropColumn(col) {
      const dragged = this.dragColId;
      this.dragColId = '';
      this.dragOverColId = '';
      this.colDragJustEnded = true;
      setTimeout(() => { this.colDragJustEnded = false; }, 180);
      if (!dragged || dragged === col.id) return;
      const cols = this.tableColumns.slice();
      const from = cols.findIndex((c) => c.id === dragged);
      let to = cols.findIndex((c) => c.id === col.id);
      if (from < 0 || to < 0) return;
      const [moved] = cols.splice(from, 1);
      if (from < to) to -= 1;
      cols.splice(to, 0, moved);
      const actions = cols.filter((c) => c.kind === 'actions');
      const rest = cols.filter((c) => c.kind !== 'actions');
      await this.persistColumnOrder(rest.concat(actions).map((c) => c.id));
    },
    async persistColumnOrder(order) {
      if (!this.templateId) return false;
      const prev = (this.templateInfo?.column_order || []).slice();
      const idx = this.templates.findIndex((t) => t.id === this.templateId);
      const prevTpl = idx >= 0 ? (this.templates[idx].column_order || []).slice() : null;
      this.templateInfo = { ...(this.templateInfo || {}), column_order: order };
      if (idx >= 0) this.templates.splice(idx, 1, { ...this.templates[idx], column_order: order });
      try {
        const res = await this.api('/api/templates/' + this.templateId + '/column-order', {
          method: 'PATCH', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ order }),
        });
        const saved = res.column_order || order;
        this.templateInfo = { ...(this.templateInfo || {}), column_order: saved };
        if (idx >= 0) this.templates.splice(idx, 1, { ...this.templates[idx], column_order: saved });
        this.toastMsg('列顺序已保存，所有成员共享');
        return true;
      } catch (e) {
        this.templateInfo = { ...(this.templateInfo || {}), column_order: prev };
        if (idx >= 0 && prevTpl) this.templates.splice(idx, 1, { ...this.templates[idx], column_order: prevTpl });
        this.toastMsg(e.message, true);
        return false;
      }
    },
    async saveColumnSettings() {
      if (!this.templateId) return;
      const ok = await this.persistColumnOrder(this.columnDraft.map((c) => c.id));
      if (ok) this.columnSettingsOpen = false;
    },
    async switchUploadTemplate() {
      this.uploadProgress = 0;
      this.uploadError = '';
      this.initUploadFields();
    },
    openUpload() {
      this.uploadFile = null;
      this.uploadTemplateId = this.templateId || this.templates[0]?.id || null;
      this.uploadMode = 'zip';
      this.uploadFolderFiles = [];
      this.uploadFolderName = '';
      this.uploadProgress = 0;
      this.uploadError = '';
      this.uploading = false;
      this.uploadParsed = null;
      const def = this.labels.find((l) => l.is_default) || this.labels[0];
      this.uploadLabelId = this.uploadLabelId && this.labels.some((l) => l.id === this.uploadLabelId) ? this.uploadLabelId : (def ? def.id : null);
      this.assignMembers = [];
      this.assignMembersProjectId = null;
      this.loadAssignMembers(true);
      this.initUploadFields();
      this.uploadOpen = true;
    },
    pickUpload(e) {
      this.uploadMode = 'zip';
      this.uploadFolderFiles = [];
      this.uploadFolderName = '';
      this.uploadFile = (e.target.files && e.target.files[0]) || null;
      this.uploadProgress = 0;
      this.uploadError = '';
      this.uploadParsed = this.parseTaskFilename(this.uploadFile?.name || '');
      if (this.uploadParsed) {
        this.uploadFields.workpiece_type = this.uploadParsed.workpiece_type;
        this.uploadFields.operation_id = this.uploadParsed.operation_id;
      }
    },
    async readDroppedEntry(entry, prefix, out) {
      if (entry.isFile) {
        const file = await new Promise((res, rej) => entry.file(res, rej));
        try { Object.defineProperty(file, 'webkitRelativePath', { value: prefix + file.name }); } catch {}
        out.push(file);
        return;
      }
      if (entry.isDirectory) {
        const reader = entry.createReader();
        let batch;
        do {
          batch = await new Promise((res, rej) => reader.readEntries(res, rej));
          for (const child of batch) await this.readDroppedEntry(child, prefix + entry.name + '/', out);
        } while (batch.length);
      }
    },
    // 拖到素单列表：zip / 文件夹 → 预填上传弹窗
    onPanelDragLeave(e, which) {
      if (e.currentTarget && e.relatedTarget && e.currentTarget.contains(e.relatedTarget)) return;
      if (which === 'task') this.taskDropActive = false;
      else this.fileDropActive = false;
    },
    async dropTaskToUpload(e) {
      this.taskDropActive = false;
      if (!this.canWriteProject) { this.toastMsg('没有上传权限', true); return; }
      try {
        const items = Array.from(e.dataTransfer?.items || []);
        const entries = items.map((i) => (i.webkitGetAsEntry ? i.webkitGetAsEntry() : null)).filter(Boolean);
        const hasDir = entries.some((x) => x && x.isDirectory);
        this.openUpload();
        if (hasDir) {
          this.applyUploadFolder(await this.folderFromDrop(e));
          this.toastMsg('已载入文件夹，确认字段后点「开始上传」');
          return;
        }
        const files = Array.from(e.dataTransfer?.files || []);
        const zip = files.find((f) => /\.zip$/i.test(f.name));
        if (zip) {
          this.uploadMode = 'zip';
          this.uploadFile = zip;
          this.uploadFolderFiles = [];
          this.uploadProgress = 0;
          this.uploadError = '';
          const parsed = this.parseTaskFilename(zip.name);
          if (parsed) {
            this.uploadFields.workpiece_type = this.uploadFields.workpiece_type || parsed.workpiece_type;
            this.uploadFields.operation_id = this.uploadFields.operation_id || parsed.operation_id;
          }
          this.toastMsg('已载入压缩包，确认字段后点「开始上传」');
        } else if (files.length) {
          const wrapped = files.map((f) => { try { Object.defineProperty(f, 'webkitRelativePath', { value: f.name }); } catch {} return f; });
          this.applyUploadFolder({ name: '任务文件夹', files: wrapped });
          this.toastMsg('已载入文件，确认字段后点「开始上传」');
        } else {
          this.uploadOpen = false;
        }
      } catch (err) { this.toastMsg(err.message || '读取拖入内容失败', true); }
    },
    // 拖到文件柜：直接上传到当前目录（保留文件夹层级）
    async dropCabinetFiles(e) {
      this.fileDropActive = false;
      if (!this.canUploadFiles) { this.toastMsg('没有上传权限', true); return; }
      if (this.folderUpload.active || this.fileUpload.active) { this.toastMsg('已有上传任务进行中，请稍候', true); return; }
      try {
        const items = Array.from(e.dataTransfer?.items || []);
        const entries = items.map((i) => (i.webkitGetAsEntry ? i.webkitGetAsEntry() : null)).filter(Boolean);
        let files = [];
        if (entries.some((x) => x && x.isDirectory)) {
          for (const d of entries.filter((x) => x && x.isDirectory)) await this.readDroppedEntry(d, d.name + '/', files);
          for (const f of entries.filter((x) => x && x.isFile)) {
            const file = await new Promise((res) => f.file(res, () => res(null)));
            if (file) files.push(file);
          }
        } else {
          files = Array.from(e.dataTransfer?.files || []);
          for (const f of files) { try { Object.defineProperty(f, 'webkitRelativePath', { value: f.name }); } catch {} }
        }
        if (!files.length) { this.toastMsg('没有可上传的文件', true); return; }
        this.folderUpload = { active: true, total: files.length, done: 0, failed: 0, name: '拖入的文件', current: '' };
        const joinBase = (rel) => (this.filePath ? this.filePath + '/' + rel : rel);
        const dirs = new Set();
        for (const f of files) {
          const rel = String(f.webkitRelativePath || f.name).replace(/\\/g, '/');
          const parts = rel.split('/');
          for (let i = 1; i < parts.length; i++) dirs.add(parts.slice(0, i).join('/'));
        }
        for (const dir of Array.from(dirs).sort((x, y) => x.split('/').length - y.split('/').length)) {
          const res = await fetch('/api/files/mkdir?' + new URLSearchParams({ path: joinBase(dir) }), { method: 'POST' });
          if (!res.ok) throw new Error(await this.cabinetResponseError(res));
        }
        const failures = [];
        for (const f of files) {
          const rel = String(f.webkitRelativePath || f.name).replace(/\\/g, '/');
          this.folderUpload.current = rel;
          try {
            const res = await fetch('/api/files?' + new URLSearchParams({ path: joinBase(rel) }), { method: 'PUT', body: f });
            if (!res.ok) throw new Error(await this.cabinetResponseError(res));
            this.folderUpload.done += 1;
          } catch (err) { this.folderUpload.failed += 1; failures.push(rel + '：' + err.message); }
        }
        // 拖拽上传补齐「上传说明/消息」：与按钮上传一致，按顶层项目各生成一条通知
        if (this.folderUpload.done) {
          const tops = new Map();
          for (const f of files) {
            const rel = String(f.webkitRelativePath || f.name).split(String.fromCharCode(92)).join('/');
            const segs = rel.split('/');
            const top = segs.length > 1 ? segs[0] : rel;
            tops.set(top, segs.length > 1);
          }
          const topList = [...tops.keys()];
          try {
            if (topList.length === 1) {
              await this.saveFileNote(joinBase(topList[0]), topList[0]);
            } else {
              // 多个顶层项目 → 聚合成一条，避免一次拖拽刷出十几条消息
              const desc = '拖拽上传 ' + this.folderUpload.done + ' 个文件：' + topList.slice(0, 5).join('、') + (topList.length > 5 ? ' 等' : '');
              await this.saveFileNote(joinBase(topList[0]), desc, { count: this.folderUpload.done, names: topList.slice(0, 5) });
            }
          } catch {}
        }
        await this.loadFiles();
        if (failures.length) this.toastMsg('上传完成：成功 ' + this.folderUpload.done + ' 个，失败 ' + failures.length + ' 个；' + failures[0], true);
        else this.toastMsg('已上传 ' + this.folderUpload.done + ' 个文件');
      } catch (err) {
        this.toastMsg('上传失败：' + (err.message || err), true);
      } finally {
        this.folderUpload.active = false;
        this.folderUpload.current = '';
      }
    },
    async folderFromDrop(e) {
      const items = Array.from(e.dataTransfer?.items || []);
      const entries = items.map((i) => (i.webkitGetAsEntry ? i.webkitGetAsEntry() : null)).filter(Boolean);
      const dirs = entries.filter((x) => x.isDirectory);
      const files = [];
      if (dirs.length) {
        for (const d of dirs) await this.readDroppedEntry(d, d.name + '/', files);
      } else {
        for (const f of Array.from(e.dataTransfer?.files || [])) {
          try { Object.defineProperty(f, 'webkitRelativePath', { value: f.name }); } catch {}
          files.push(f);
        }
      }
      return { name: dirs[0]?.name || '任务文件夹', files };
    },
    applyUploadFolder(data) {
      if (!data.files.length) { this.toastMsg('文件夹里没有文件', true); return; }
      this.uploadMode = 'folder';
      this.uploadFile = null;
      this.uploadFolderFiles = data.files;
      this.uploadFolderName = data.name;
      this.uploadProgress = 0;
      this.uploadError = '';
      this.uploadParsed = this.parseTaskFilename(this.uploadFolderName);
      if (this.uploadParsed) {
        this.uploadFields.workpiece_type = this.uploadParsed.workpiece_type;
        this.uploadFields.operation_id = this.uploadParsed.operation_id;
      }
    },
    async dropFolder(e) {
      e.preventDefault();
      this.folderDragging = false;
      try { this.applyUploadFolder(await this.folderFromDrop(e)); }
      catch { this.toastMsg('读取文件夹失败，请重试', true); }
    },
    async dropUpdateFolder(e) {
      e.preventDefault();
      this.folderDragging = false;
      try {
        const data = await this.folderFromDrop(e);
        if (!data.files.length) { this.toastMsg('文件夹里没有文件', true); return; }
        this.updateMode = 'folder';
        this.updateFile = null;
        this.updateFolderFiles = data.files;
        this.updateFolderName = data.name;
        this.updateProgress = 0;
        this.updateError = '';
      } catch { this.toastMsg('读取文件夹失败，请重试', true); }
    },
    async folderHelp(which) {
      await this.confirmDialog('选择任务文件夹', '任务文件夹不再调用浏览器原生目录选择，因此不会弹出系统级上传确认。请把任务文件夹直接拖到「任务文件夹」卡片上。', { okText: '知道了', cancelText: '关闭' });
    },
    adoptUploadTemplate() {
      if (!this.uploadTemplateId || this.templateId === this.uploadTemplateId) return;
      this.templateId = this.uploadTemplateId;
      this.templateInfo = this.templates.find((t) => t.id === this.uploadTemplateId) || this.templateInfo;
      try { localStorage.setItem('wb_template_' + this.projectId, String(this.templateId)); } catch {}
      this.filters = {};
      this.filterOptions = {};
      this.sorts = [{ field: 'last_tested_at', dir: 'desc' }];
      this.page = 1;
    },
    clearUploadSource() {
      this.uploadFile = null;
      this.uploadFolderFiles = [];
      this.uploadFolderName = '';
      this.uploadProgress = 0;
      this.uploadError = '';
    },
    pickFolder(e) {
      const files = Array.from(e.target.files || []);
      e.target.value = '';
      if (!files.length) return;
      this.uploadMode = 'folder';
      this.uploadFile = null;
      this.uploadFolderFiles = files;
      this.uploadFolderName = (files[0].webkitRelativePath || '').split('/')[0] || '任务文件夹';
      this.uploadProgress = 0;
      this.uploadError = '';
      this.uploadParsed = this.parseTaskFilename(this.uploadFolderName);
      if (this.uploadParsed) {
        this.uploadFields.workpiece_type = this.uploadParsed.workpiece_type;
        this.uploadFields.operation_id = this.uploadParsed.operation_id;
      }
    },
    xhrUpload(url, file, onProgress) {
      return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', url);
        xhr.withCredentials = true;
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) onProgress(Math.min(99, Math.round((e.loaded / e.total) * 100)));
        };
        xhr.onload = () => {
          let body = {};
          try { body = JSON.parse(xhr.responseText); } catch {}
          if (xhr.status >= 200 && xhr.status < 300) resolve(body);
          else reject(new Error(body.error || `HTTP ${xhr.status}`));
        };
        xhr.onerror = () => reject(new Error('网络错误'));
        xhr.send(file);
      });
    },
    async startUpload() {
      if (this.uploading) return;
      if (this.uploadMode === 'folder') return this.startFolderUpload();
      if (!this.uploadFile) return;
      if (!this.uploadTemplateId) { this.uploadError = '请先选择工单模板'; return; }
      for (const f of (this.uploadTemplateInfo?.fields || [])) {
        if (f.required && !String(this.uploadFields[f.key] || '').trim()) {
          this.uploadError = '请填写「' + f.label + '」';
          return;
        }
      }
      this.uploading = true;
      this.uploadError = '';
      this.uploadProgress = 1;
      try {
        const q = new URLSearchParams({
          name: this.uploadFile.name,
          template_id: String(this.uploadTemplateId),
          fields: JSON.stringify(this.uploadFields),
        });
        if (this.uploadProposer) q.set('proposer', this.uploadProposer);
        if (this.uploadAssignee) q.set('assignee', this.uploadAssignee);
        if (this.uploadLabelId != null) q.set('label_id', String(this.uploadLabelId));
        const ticket = await this.xhrUpload('/api/projects/' + this.projectId + '/tickets/upload?' + q, this.uploadFile, (p) => { this.uploadProgress = p; });
        this.uploadProgress = 100;
        this.uploadOpen = false;
        this.adoptUploadTemplate();
        await this.loadTickets();
        this.openTicketDrawer(ticket);
        this.toastMsg('上传成功，已按模板生成/合并工单');
      } catch (e) {
        this.uploadError = e.message;
      } finally {
        this.uploading = false;
      }
    },
    async startFolderUpload() {
      if (!this.uploadFolderFiles.length) return;
      if (!this.uploadTemplateId) { this.uploadError = '请先选择工单模板'; return; }
      for (const f of (this.uploadTemplateInfo?.fields || [])) {
        if (f.required && !String(this.uploadFields[f.key] || '').trim()) {
          this.uploadError = '请填写「' + f.label + '」';
          return;
        }
      }
      this.uploading = true;
      this.uploadError = '';
      this.uploadProgress = 1;
      let runId = null;
      try {
        const init = await this.api('/api/projects/' + this.projectId + '/tickets/folder/init', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: this.uploadFolderName,
            template_id: this.uploadTemplateId,
            fields: this.uploadFields,
            proposer: this.uploadProposer,
            assignee: this.uploadAssignee,
            label_id: this.uploadLabelId,
          }),
        });
        runId = init.run_id;
        const total = Math.max(1, this.uploadFolderFiles.reduce((n, f) => n + (f.size || 0), 0));
        let done = 0;
        for (const file of this.uploadFolderFiles) {
          const parts = String(file.webkitRelativePath || file.name).split('/');
          const rel = parts.length > 1 ? parts.slice(1).join('/') : file.name;
          const baseDone = done;
          await this.xhrPut('/api/runs/' + runId + '/files?path=' + encodeURIComponent(rel), file, (loaded) => {
            this.uploadProgress = Math.min(99, Math.round(((baseDone + loaded) / total) * 100));
          });
          done += file.size || 0;
          this.uploadProgress = Math.min(99, Math.round((done / total) * 100));
        }
        const ticket = await this.api('/api/runs/' + runId + '/finalize', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ task_name: init.task_name, tested_at: init.tested_at }),
        });
        this.uploadProgress = 100;
        this.uploadOpen = false;
        this.adoptUploadTemplate();
        await this.loadTickets();
        this.openTicketDrawer(ticket);
        this.toastMsg('任务文件夹上传成功，已生成/合并工单');
      } catch (e) {
        this.uploadError = e.message;
        if (runId) { try { await this.api('/api/runs/' + runId, { method: 'DELETE' }); } catch {} }
      } finally {
        this.uploading = false;
      }
    },
    xhrPut(url, file, onProgress) {
      return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('PUT', url);
        xhr.withCredentials = true;
        xhr.upload.onprogress = (e) => { if (e.lengthComputable) onProgress(e.loaded); };
        xhr.onload = () => {
          let body = {};
          try { body = JSON.parse(xhr.responseText); } catch {}
          if (xhr.status >= 200 && xhr.status < 300) resolve(body);
          else reject(new Error(body.error || ('HTTP ' + xhr.status)));
        };
        xhr.onerror = () => reject(new Error('网络错误'));
        xhr.send(file);
      });
    },
    openUpdate(t) {
      this.updateTarget = t;
      this.updateMode = 'zip';
      this.updateFolderFiles = [];
      this.updateFolderName = '';
      this.updateFile = null;
      this.updateProgress = 0;
      this.updateError = '';
      this.updating = false;
      this.updateOpen = true;
    },
    pickUpdate(e) {
      this.updateMode = 'zip';
      this.updateFolderFiles = [];
      this.updateFolderName = '';
      this.updateFile = (e.target.files && e.target.files[0]) || null;
      this.updateProgress = 0;
      this.updateError = '';
    },
    pickUpdateFolder(e) {
      const files = Array.from(e.target.files || []);
      e.target.value = '';
      if (!files.length) return;
      this.updateMode = 'folder';
      this.updateFile = null;
      this.updateFolderFiles = files;
      this.updateFolderName = (files[0].webkitRelativePath || '').split('/')[0] || '任务文件夹';
      this.updateProgress = 0;
      this.updateError = '';
    },
    async startUpdate() {
      if (!this.updateTarget || this.updating) return;
      if (this.updateMode === 'folder') return this.startUpdateFolder();
      if (!this.updateFile) return;
      this.updating = true;
      this.updateError = '';
      this.updateProgress = 1;
      try {
        const url = `/api/tickets/${this.updateTarget.id}/runs/upload?name=${encodeURIComponent(this.updateFile.name)}`;
        await this.xhrUpload(url, this.updateFile, (p) => { this.updateProgress = p; });
        this.updateProgress = 100;
        this.updateOpen = false;
        await this.loadTickets();
        if (this.view === 'detail' && this.detail && this.detail.id === this.updateTarget.id) {
          this.detail = await this.api(`/api/tickets/${this.detail.id}`);
        }
        this.toastMsg('资料包已更新');
      } catch (e) {
        this.updateError = e.message;
      } finally {
        this.updating = false;
      }
    },
    async startUpdateFolder() {
      if (!this.updateTarget || !this.updateFolderFiles.length) return;
      this.updating = true;
      this.updateError = '';
      this.updateProgress = 1;
      let runId = null;
      try {
        const init = await this.api('/api/projects/' + this.updateTarget.project_id + '/tickets/folder/init', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ticket_id: this.updateTarget.id, name: this.updateFolderName }),
        });
        runId = init.run_id;
        const total = Math.max(1, this.updateFolderFiles.reduce((n, f) => n + (f.size || 0), 0));
        let done = 0;
        for (const file of this.updateFolderFiles) {
          const parts = String(file.webkitRelativePath || file.name).split('/');
          const rel = parts.length > 1 ? parts.slice(1).join('/') : file.name;
          const baseDone = done;
          await this.xhrPut('/api/runs/' + runId + '/files?path=' + encodeURIComponent(rel), file, (loaded) => {
            this.updateProgress = Math.min(99, Math.round(((baseDone + loaded) / total) * 100));
          });
          done += file.size || 0;
          this.updateProgress = Math.min(99, Math.round((done / total) * 100));
        }
        await this.api('/api/runs/' + runId + '/finalize', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ task_name: init.task_name, tested_at: init.tested_at }),
        });
        this.updateProgress = 100;
        this.updateOpen = false;
        await this.loadTickets();
        if (this.view === 'detail' && this.detail && this.detail.id === this.updateTarget.id) {
          this.detail = await this.api('/api/tickets/' + this.detail.id);
        }
        this.toastMsg('任务文件夹已追加为新的测试记录');
      } catch (e) {
        this.updateError = e.message;
        if (runId) { try { await this.api('/api/runs/' + runId, { method: 'DELETE' }); } catch {} }
      } finally {
        this.updating = false;
      }
    },
    openEdit(t) {
      this.editId = t.id;
      this.editFieldDefs = (t.template?.fields || this.ticketFields || []);
      const values = {};
      for (const f of this.editFieldDefs) values[f.key] = f.system ? (t[f.key] || '') : (t.extra_fields?.[f.key] || '');
      this.editForm = values;
      this.editError = '';
      this.editOpen = true;
    },
    async saveEdit() {
      this.editError = '';
      try {
        const updated = await this.api(`/api/tickets/${this.editId}/key`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields: this.editForm }),
        });
        this.editOpen = false;
        await this.loadTickets();
        if (this.detail && this.detail.id === updated.id) {
          this.detail = updated;
        }
        this.toastMsg('工单字段已更新');
      } catch (e) {
        if (e.payload && e.payload.conflict) {
          this.editError = `该模板下已存在相同主键的 #T-${String(e.payload.conflict.id).padStart(3, '0')}，请先合并或换一个值。`;
        } else {
          this.editError = e.message;
        }
      }
    },
    newTemplateField() {
      return { key: 'f_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), label: '', primary: false, sortable: true, required: false, options: [] };
    },
    standardTemplateField(key) {
      return key === 'workpiece_type'
        ? { key: 'workpiece_type', label: '工件名', system: true, primary: true, sortable: true, required: true }
        : { key: 'operation_id', label: '工序 ID', system: true, primary: true, sortable: true, required: true };
    },
    hasTemplateField(key) {
      return this.templateForm.fields.some((f) => f.key === key);
    },
    addStandardField(key) {
      if (this.hasTemplateField(key)) return;
      this.templateForm.fields.unshift(this.standardTemplateField(key));
    },
    openTemplateEditor(t) {
      this.templateEditId = t ? t.id : null;
      this.templateError = '';
      this.templateForm = t
        ? {
            name: t.name,
            description: t.description || '',
            default_assignee: t.default_assignee || '',
            default_proposer: t.default_proposer || '',
            fields: (t.fields || []).map((f) => ({ ...f, options: [...(f.options || [])] })),
            owner_project_id: t.project_id,
            project_ids: (t.project_ids && t.project_ids.length ? [...t.project_ids] : [t.project_id]),
          }
        : {
            name: '', description: '', default_assignee: '', default_proposer: '',
            fields: [this.standardTemplateField('workpiece_type'), this.standardTemplateField('operation_id'), this.newTemplateField()],
            owner_project_id: this.projectId,
            project_ids: this.projectId ? [this.projectId] : [],
          };
      this.templatePresetOpen = {};
      this.templatePresetDraft = {};
      this.loadAssignMembers(true);
      this.templateOpen = true;
    },
    toggleTemplateProject(id) {
      const owner = this.templateForm.owner_project_id;
      if (id === owner) return;
      const list = this.templateForm.project_ids;
      const i = list.indexOf(id);
      if (i >= 0) list.splice(i, 1);
      else list.push(id);
    },
    addTemplateField() {
      if (this.templateForm.fields.length >= 20) return;
      this.templateForm.fields.push(this.newTemplateField());
    },
    removeTemplateField(i) {
      this.templateForm.fields.splice(i, 1);
    },
    togglePresetEditor(f) {
      if (!f) return;
      if (!Array.isArray(f.options)) f.options = [];
      if (!(f.key in this.templatePresetDraft)) this.templatePresetDraft = { ...this.templatePresetDraft, [f.key]: '' };
      this.templatePresetOpen = { ...this.templatePresetOpen, [f.key]: !this.templatePresetOpen[f.key] };
    },
    addPresetOption(f) {
      if (!f || f.system) return;
      if (!Array.isArray(f.options)) f.options = [];
      const value = String(this.templatePresetDraft[f.key] || '').trim();
      if (!value) return;
      if (value.length > 40) { this.toastMsg('预设值最多 40 个字', true); return; }
      if (f.options.includes(value)) { this.toastMsg('这个预设值已经存在', true); return; }
      if (f.options.length >= 50) { this.toastMsg('每个字段最多 50 个预设值', true); return; }
      f.options.push(value);
      this.templatePresetDraft = { ...this.templatePresetDraft, [f.key]: '' };
    },
    removePresetOption(f, i) {
      if (!f || !Array.isArray(f.options)) return;
      f.options.splice(i, 1);
    },
    onTemplatePrimary(f) {
      if (f.primary) f.required = true;
    },
    async saveTemplate() {
      this.templateError = '';
      if (!this.templateForm.name.trim()) { this.templateError = '请填写模板名称'; return; }
      const allFields = this.templateForm.fields.filter((f) => f.system || String(f.label || '').trim());
      const customLabels = allFields.filter((f) => !f.system).map((f) => String(f.label).trim());
      if (new Set(customLabels).size !== customLabels.length) { this.templateError = '自定义字段名称不能重复'; return; }
      this.templateSaving = true;
      try {
        const payload = {
          name: this.templateForm.name.trim(),
          description: this.templateForm.description,
          default_assignee: this.templateForm.default_assignee || '',
          default_proposer: this.templateForm.default_proposer || '',
          fields: allFields.map((f) => ({ ...f, label: f.system ? f.label : String(f.label).trim() })),
          project_ids: this.templateForm.project_ids || [],
        };
        let saved;
        if (this.templateEditId) {
          saved = await this.api('/api/templates/' + this.templateEditId, {
            method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
          });
        } else {
          saved = await this.api('/api/projects/' + this.projectId + '/templates', {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
          });
          this.templateId = saved.id;
        }
        this.templateOpen = false;
        await this.loadTemplates();
        if (this.templateId === saved.id) {
          this.templateInfo = this.templates.find((x) => x.id === saved.id) || saved;
          this.sorts = [{ field: 'last_tested_at', dir: 'desc' }];
          this.filters = {};
          this.page = 1;
        }
        await this.loadTickets();
        this.toastMsg(this.templateEditId ? '模板已更新' : '模板已创建');
      } catch (e) {
        this.templateError = e.message;
      } finally {
        this.templateSaving = false;
      }
    },
    async deleteTemplate(t) {
      if (!(await this.confirmDialog('删除模板', '删除模板「' + t.name + '」？模板下有工单时不能删除。', { danger: true, okText: '删除' }))) return;
      try {
        await this.api('/api/templates/' + t.id, { method: 'DELETE' });
        if (this.templateId === t.id) { this.templateId = null; this.templateInfo = null; }
        await this.loadTemplates();
        await this.loadTickets();
        this.toastMsg('模板已删除');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async useTemplate(t) {
      this.templateId = t.id;
      this.templateInfo = t;
      try { localStorage.setItem('wb_template_' + this.projectId, String(t.id)); } catch {}
      this.view = 'tickets';
      this.filters = {};
      this.filterOptions = {};
      this.sorts = [{ field: 'last_tested_at', dir: 'desc' }];
      this.page = 1;
      await this.loadTickets();
    },
    issueTimestamp(issue) {
      const ts = Date.parse(issue?.updated_at || issue?.created_at || '');
      return Number.isFinite(ts) ? ts : 0;
    },
    latestIssue(t) {
      if (!t) return null;
      const issues = Array.isArray(t.issues) ? t.issues : [];
      if (issues.length) {
        return issues.slice().sort((a, b) => {
          return this.issueTimestamp(b) - this.issueTimestamp(a) || Number(b.id || 0) - Number(a.id || 0);
        })[0];
      }
      return { id: null, title: t.label?.name || '说明', description: t.label_note || '', images: t.images || [] };
    },
    syncDetailIssues() {
      if (!this.detail) return;
      const issues = this.detail.issues || [];
      this.detail.issue_count = issues.length;
      this.detail.images = issues.flatMap((i) => (i.images || []).map((img) => ({ ...img, issue_id: i.id, issue_title: i.title })));
    },
    async addIssue() {
      if (!this.detail) return;
      try {
        const issue = await this.api('/api/tickets/' + this.detail.id + '/issues', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: '说明', description: '' }),
        });
        this.detail.issues = [...(this.detail.issues || []), issue];
        this.syncDetailIssues();
        this.toastMsg('已添加说明，填写后记得保存');
        this.$nextTick(() => {
          const el = document.querySelector('.issue-card:last-of-type .issue-desc');
          if (el) { el.focus(); el.select && el.select(); }
        });
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async saveIssue(issue) {
      try {
        const updated = await this.api('/api/issues/' + issue.id, {
          method: 'PATCH', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: issue.title, description: issue.description }),
        });
        const idx = (this.detail.issues || []).findIndex((x) => x.id === updated.id);
        if (idx >= 0) this.detail.issues.splice(idx, 1, updated);
        this.syncDetailIssues();
        await this.loadTickets();
        this.toastMsg('说明已保存');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async deleteIssue(issue) {
      if (!(await this.confirmDialog('删除说明', '删除「' + (issue.title || '未命名') + '」及其图片？', { danger: true, okText: '删除' }))) return;
      try {
        await this.api('/api/issues/' + issue.id, { method: 'DELETE' });
        this.detail.issues = (this.detail.issues || []).filter((x) => x.id !== issue.id);
        this.syncDetailIssues();
        await this.loadTickets();
        this.toastMsg('说明已删除');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async uploadIssueImages(issue, e) {
      const files = Array.from(e.target.files || []);
      e.target.value = '';
      if (!files.length) return;
      try {
        let updated = issue;
        for (const f of files) {
          updated = await this.api('/api/issues/' + issue.id + '/images?name=' + encodeURIComponent(f.name), { method: 'PUT', body: f });
        }
        const idx = (this.detail.issues || []).findIndex((x) => x.id === updated.id);
        if (idx >= 0) this.detail.issues.splice(idx, 1, updated);
        this.syncDetailIssues();
        await this.loadTickets();
        this.toastMsg('图片已添加');
      } catch (err) { this.toastMsg(err.message, true); }
    },
    async pasteIssueImage(issue, e) {
      const items = Array.from(e.clipboardData?.items || []);
      const files = items.filter((i) => i.kind === 'file' && i.type.startsWith('image/')).map((i) => i.getAsFile()).filter(Boolean);
      if (!files.length) return;
      e.preventDefault();
      try {
        let updated = issue;
        for (let i = 0; i < files.length; i++) {
          const ext = (files[i].type.split('/')[1] || 'png').replace('jpeg', 'jpg');
          updated = await this.api('/api/issues/' + issue.id + '/images?name=' + encodeURIComponent('paste-' + Date.now() + '-' + i + '.' + ext), { method: 'PUT', body: files[i] });
        }
        const idx = (this.detail.issues || []).findIndex((x) => x.id === updated.id);
        if (idx >= 0) this.detail.issues.splice(idx, 1, updated);
        this.syncDetailIssues();
        await this.loadTickets();
        this.toastMsg('已粘贴图片');
      } catch (err) { this.toastMsg(err.message, true); }
    },
    async deleteIssueImage(issue, img) {
      if (!(await this.confirmDialog('删除图片', '从「' + (issue.title || '说明') + '」中删除这张图片？', { danger: true, okText: '删除' }))) return;
      try {
        const updated = await this.api('/api/issues/' + issue.id + '/images/' + img.id, { method: 'DELETE' });
        const idx = (this.detail.issues || []).findIndex((x) => x.id === updated.id);
        if (idx >= 0) this.detail.issues.splice(idx, 1, updated);
        this.syncDetailIssues();
        await this.loadTickets();
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async saveLabel() {
      if (!this.detail) return;
      try {
        this.detail = await this.api(`/api/tickets/${this.detail.id}/label`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ label_id: this.detailLabelId, note: this.detailNote }),
        });
        await this.loadTickets();
        this.toastMsg('说明已保存');
      } catch (e) {
        this.toastMsg(e.message, true);
      }
    },
    async uploadLabelImages(e) {
      const files = Array.from(e.target.files || []);
      e.target.value = '';
      if (!files.length || !this.detail) return;
      try {
        for (const f of files) {
          await fetch(`/api/tickets/${this.detail.id}/images?name=${encodeURIComponent(f.name)}`, {
            method: 'PUT',
            body: f,
          }).then(async (r) => { if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || '上传失败'); });
        }
        this.detail = await this.api(`/api/tickets/${this.detail.id}`);
        await this.loadTickets();
        this.toastMsg('图片已上传');
      } catch (err) {
        this.toastMsg(err.message, true);
      }
    },
    async deleteImage(im) {
      if (!this.detail || !(await this.confirmDialog('删除图片', '确定删除这张图片？', { danger: true, okText: '删除' }))) return;
      try {
        this.detail = await this.api(`/api/tickets/${this.detail.id}/images/${im.id}`, { method: 'DELETE' });
        await this.loadTickets();
      } catch (e) {
        this.toastMsg(e.message, true);
      }
    },
    openDialog(opts) {
      return new Promise((resolve) => {
        this._dialogResolve = resolve;
        this.dialog = { open: true, mode: 'confirm', title: '', message: '', value: '', okText: '确定', cancelText: '取消', danger: false, slidePct: 0, slideDone: false, ...opts };
        this.$nextTick(() => {
          const el = this.$refs.dialogInput;
          if (el) { el.focus(); if (el.select) el.select(); }
        });
      });
    },
    confirmDialog(title, message, opts = {}) {
      return this.openDialog({ ...opts, mode: 'confirm', title, message });
    },
    promptDialog(title, message, value = '') {
      return this.openDialog({ mode: 'prompt', title, message, value, okText: '确定' });
    },
    closeDialog(ok) {
      const resolve = this._dialogResolve;
      const mode = this.dialog.mode;
      const value = this.dialog.value;
      this._dialogResolve = null;
      this._slide = null;
      this.dialog = { ...this.dialog, open: false };
      if (resolve) resolve(ok ? (mode === 'prompt' ? value : true) : (mode === 'prompt' ? null : false));
    },
    slideConfirmStart(e) {
      const d = this.dialog;
      if (!d.danger || d.mode === 'prompt' || d.slideDone) return;
      const track = this.$refs.slideTrack;
      const knob = this.$refs.slideKnob;
      if (!track || !knob) return;
      const rect = track.getBoundingClientRect();
      this._slide = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startPct: d.slidePct,
        max: Math.max(1, rect.width - knob.offsetWidth - 8),
      };
      try { knob.setPointerCapture(e.pointerId); } catch {}
      e.preventDefault();
    },
    slideConfirmMove(e) {
      const s = this._slide;
      if (!s || e.pointerId !== s.pointerId) return;
      const pct = Math.max(0, Math.min(100, s.startPct + (e.clientX - s.startX) / s.max * 100));
      this.dialog.slidePct = pct;
      if (pct >= 99) {
        this.dialog.slideDone = true;
        this._slide = null;
        this.closeDialog(true);
      }
    },
    slideConfirmEnd(e) {
      if (!this._slide) return;
      this._slide = null;
      if (!this.dialog.slideDone) this.dialog.slidePct = 0;
    },
    slideConfirmKey(inc) {
      const d = this.dialog;
      if (!d.danger || d.mode === 'prompt' || d.slideDone) return;
      d.slidePct = Math.min(100, d.slidePct + inc);
      if (d.slidePct >= 99) { d.slideDone = true; this.closeDialog(true); }
    },
    ticketSummary(t) {
      if (!t) return '';
      const values = t.values || {};
      const fields = t.template?.fields || this.ticketFields || [];
      return fields.map((f) => values[f.key]).filter(Boolean).slice(0, 2).join(' · ');
    },
    sortLabel(f) {
      const def = this.ticketFields.find((x) => x.key === f);
      if (def) return def.label;
      return { workpiece_type: '工件名', operation_id: '工序 ID', proposer: '提出人', assignee: '指派人', last_tested_at: '最近测试', status: '状态' }[f] || f;
    },
    sortIndex(f) {
      return this.sorts.findIndex((x) => x.field === f);
    },
    toggleSort(f) {
      const i = this.sorts.findIndex((x) => x.field === f);
      if (i >= 0) this.sorts[i].dir = this.sorts[i].dir === 'asc' ? 'desc' : 'asc';
      else if (f !== 'last_tested_at' && this.sorts.length === 1 && this.sorts[0].field === 'last_tested_at' && this.sorts[0].dir === 'desc') {
        this.sorts = [{ field: f, dir: 'asc' }];
      } else {
        if (this.sorts.length >= 4) this.sorts.shift();
        this.sorts.push({ field: f, dir: 'asc' });
      }
      this.page = 1;
      this.loadTickets();
    },
    removeSort(i) {
      this.sorts.splice(i, 1);
      if (!this.sorts.length) this.sorts = [{ field: 'last_tested_at', dir: 'desc' }];
      this.page = 1;
      this.loadTickets();
    },
    clearSorts() {
      this.sorts = [{ field: 'last_tested_at', dir: 'desc' }];
      this.page = 1;
      this.loadTickets();
    },
    changePage(d) {
      const p = this.page + d;
      if (p < 1 || p > this.pageCount) return;
      this.page = p;
      this.loadTickets();
    },
    onPageSize() {
      this.page = 1;
      this.loadTickets();
    },
    onSearch() {
      if (this.searchTimer) clearTimeout(this.searchTimer);
      this.searchTimer = setTimeout(() => { this.page = 1; this.loadTickets(); }, 300);
    },
    async openSummary() {
      if (this.ticketDrawer) this.closeTicketDrawer();
      this.worklogCloseDrawer && this.worklogCloseDrawer();
      this.view = 'summary';
      this.notifOpen = false;
      await this.loadSummary();
    },
    async loadSummary() {
      if (!this.projectId) { this.summary = null; return; }
      this.summaryLoading = true;
      try {
        this.summary = await this.api('/api/projects/' + this.projectId + '/stats?days=30');
      } catch (e) { this.toastMsg(e.message, true); }
      finally { this.summaryLoading = false; }
    },
    trendY(v) {
      const max = Math.max(1, ...(this.summary ? this.summary.trend.map((m) => Math.max(m.created, m.done)) : [1]));
      return 100 - (v / max) * 85;
    },
    trendPoints(key) {
      if (!this.summary) return '';
      return this.summary.trend.map((m, i) => (8 + i * (304 / 5)) + ',' + this.trendY(m[key]).toFixed(1)).join(' ');
    },
    hbarWidth(a) {
      if (!this.summary) return '0%';
      const max = Math.max(1, ...this.summary.byAssignee.map((x) => x.open + x.done));
      return Math.round(((a.open + a.done) / max) * 100) + '%';
    },
    setStatusTab(k) {
      this.statusTab = k;
      this.page = 1;
      this.loadTickets();
    },
    statusMeta(s) {
      const dark = {
        rework_1: { label: '待修改 · 一级', color: '#ff5c5c', bg: 'rgba(239,68,68,.32)', bd: 'rgba(239,68,68,.70)', dot: 'rgba(239,68,68,1)' },
        rework_2: { label: '待修改 · 二级', color: '#ff9a9a', bg: 'rgba(239,68,68,.15)', bd: 'rgba(239,68,68,.36)', dot: 'rgba(239,68,68,.62)' },
        rework_3: { label: '待修改 · 三级', color: '#ffc4c4', bg: 'rgba(239,68,68,.065)', bd: 'rgba(239,68,68,.20)', dot: 'rgba(239,68,68,.32)' },
        feedback: { label: '工艺已反馈', color: '#fde047', bg: 'rgba(253,224,71,.16)', bd: 'rgba(253,224,71,.48)', dot: '#facc15' },
        testing: { label: '待测试', color: '#fde047', bg: 'rgba(253,224,71,.16)', bd: 'rgba(253,224,71,.48)', dot: '#facc15' },
        viewing: { label: '待查看', color: '#7dd3fc', bg: 'rgba(56,189,248,.14)', bd: 'rgba(56,189,248,.40)', dot: '#38bdf8' },
        done: { label: '已完成', color: '#34d399', bg: 'rgba(52,211,153,.12)', bd: 'rgba(52,211,153,.30)', dot: '#34d399' },
      };
      const light = {
        rework_1: { label: '待修改 · 一级', color: '#7f1d1d', bg: 'rgba(239,68,68,.18)', bd: 'rgba(153,27,27,.46)', dot: 'rgba(153,27,27,1)' },
        rework_2: { label: '待修改 · 二级', color: '#991b1b', bg: 'rgba(239,68,68,.10)', bd: 'rgba(185,28,28,.30)', dot: 'rgba(153,27,27,.62)' },
        rework_3: { label: '待修改 · 三级', color: '#b91c1c', bg: 'rgba(239,68,68,.05)', bd: 'rgba(220,38,38,.20)', dot: 'rgba(153,27,27,.32)' },
        feedback: { label: '工艺已反馈', color: '#854d0e', bg: 'rgba(250,204,21,.20)', bd: 'rgba(133,77,14,.46)', dot: '#ca8a04' },
        testing: { label: '待测试', color: '#854d0e', bg: 'rgba(250,204,21,.20)', bd: 'rgba(133,77,14,.46)', dot: '#ca8a04' },
        viewing: { label: '待查看', color: '#075985', bg: 'rgba(56,189,248,.14)', bd: 'rgba(2,132,199,.34)', dot: '#0284c7' },
        done: { label: '已完成', color: '#065f46', bg: 'rgba(5,150,105,.09)', bd: 'rgba(6,95,70,.28)', dot: '#047857' },
      };
      const m = this.theme === 'light' ? light : dark;
      return m[s] || m.rework_2;
    },
    statusStyle(s) {
      const m = this.statusMeta(s);
      return { color: m.color, background: m.bg, borderColor: m.bd };
    },
    isProjectAdminRole() {
      return !!this.profile?.is_admin || this.currentProject?.role === 'admin';
    },
    isTicketProposer(t) {
      return !!t && !!t.proposer && t.proposer === this.user;
    },
    isTicketAssignee(t) {
      return !!t && !!t.assignee && t.assignee === this.user;
    },
    // 主负责人或任一协办人：提交测试 / 工艺反馈都允许
    isTicketAnyAssignee(t) {
      if (!t) return false;
      if (t.assignee && t.assignee === this.user) return true;
      return Array.isArray(t.assignees) && t.assignees.includes(this.user);
    },
    otherAssignees(t) {
      if (!t) return [];
      const list = [...new Set([t.assignee, ...(t.assignees || [])].filter(Boolean))];
      return list.filter((u) => u !== this.user);
    },
    async confirmMultiAssigneeSubmit(t, status) {
      if (status !== 'testing' && status !== 'feedback') return true;
      // 只有主负责人强制提交时，才提醒协办人未完成（协办人自己提交不需要拦）
      if (!t || !t.assignee || t.assignee !== this.user) return true;
      // 已经自己标记「我已处理完」的协办人不算未完成
      const doneMap = (t.assignee_done && typeof t.assignee_done === 'object') ? t.assignee_done : {};
      const others = this.otherAssignees(t).filter((u) => !doneMap[u]);
      if (!others.length) return true;
      const names = others.map((u) => this.dn(u)).join('、');
      const label = status === 'testing' ? '待测试' : '工艺已反馈';
      return await this.confirmDialog('还有协办人未完成',
        '协办人 ' + names + ' 可能还未完成。强制改为「' + label + '」后会通知提出人验收，是否继续？',
        { okText: '强制提交', cancelText: '再等等' });
    },
    // 协办：标记自己这部分已完成（主负责人据此汇总后提交待测试）
    isPrimaryAssignee(t) {
      return !!t && !!t.assignee && t.assignee === this.user;
    },
    myDoneAt(t) {
      return t && t.assignee_done ? t.assignee_done[this.user] || '' : '';
    },
    canMarkMyPart(t) {
      return !!t && String(t.status || '').startsWith('rework')
        && this.isTicketAnyAssignee(t) && !this.isPrimaryAssignee(t);
    },
    async toggleMyDone() {
      const t = this.detail;
      if (!t || !this.canMarkMyPart(t)) return;
      const done = !this.myDoneAt(t);
      try {
        const updated = await this.api('/api/tickets/' + t.id + '/assignee-done', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ done }),
        });
        this.detail = updated;
        if (this.ticketDrawer && this.ticketDrawer.id === updated.id) this.ticketDrawer = updated;
        await this.loadTickets();
        await this.loadTodos(true);
        this.toastMsg(done ? '已标记「我已处理完」，已通知主负责人汇总' : '已撤销完成标记');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    canEditProposer(t) {
      if (!t) return false;
      if (!t.proposer) return this.isProjectAdminRole() || this.canWriteProject;
      return this.isProjectAdminRole() || t.proposer === this.user;
    },
    statusOptionsFor(t) {
      const all = this.statusUiOptions;
      if (!t) return all;
      const s = t.status || 'rework_2';
      const proposer = this.isTicketProposer(t);
      const anyOwner = this.isTicketAnyAssignee(t);
      const primary = !!t.assignee && t.assignee === this.user;
      const withCurrent = (list) => list.some((o) => o.value === s) ? list : all.filter((o) => o.value === s).concat(list);
      const mixed = this.isMixedAssign(t);
      const roleExtra = [];
      if (String(s).startsWith('rework')) {
        if (this.myRole !== 'craft' && !mixed && (this.myRole === 'tester' || primary)) roleExtra.push(...all.filter((o) => o.value === 'testing'));
        if (this.myRole === 'craft') roleExtra.push(...all.filter((o) => o.value === 'feedback'));
      }
      if (String(s).startsWith('rework')) {
        if (!proposer && !anyOwner && !roleExtra.length) return all.filter((o) => o.value === s);
        const base = all.filter((o) => String(o.value).startsWith('rework'));
        return withCurrent(base.concat(roleExtra));
      }
      if (s === 'feedback') {
        const extra = [];
        if (mixed && this.myRole !== 'craft' && this.ticketOwnerList(t).includes(this.user)) extra.push(...all.filter((o) => o.value === 'testing'));
        if (proposer) return withCurrent(all.filter((o) => o.value === 'done' || String(o.value).startsWith('rework')).concat(extra));
        return withCurrent(extra.length ? extra : all.filter((o) => o.value === s));
      }
      if (!proposer && !anyOwner) return all.filter((o) => o.value === s);
      if (s === 'testing') return withCurrent(proposer ? all.filter((o) => o.value === 'done' || String(o.value).startsWith('rework')) : all.filter((o) => o.value === s));
      if (s === 'done') return withCurrent(proposer ? all.filter((o) => String(o.value).startsWith('rework')) : all.filter((o) => o.value === s));
      return all.filter((o) => o.value === s);
    },
    statusEditable(t) {
      return this.statusOptionsFor(t).length > 1;
    },
    statusLockHint(t) {
      if (!t) return '';
      if (t.status === 'testing' || t.status === 'feedback') return '仅提出人可验收 / 退回修改';
      if (String(t.status).startsWith('rework')) {
        if (this.isMixedAssign(t)) return '工艺 + 开发者混合指派：先由工艺提交「工艺已反馈」，再由开发者提交「待测试」';
        return '待测试由测试者提交、工艺已反馈由工艺提交；协办可标记「我已处理完」';
      }
      if (t.status === 'done') return '仅提出人可重新打开';
      return '当前账号没有状态操作权限';
    },
    isMixedAssign(t) {
      if (!t) return false;
      const list = t.assignees && t.assignees.length ? t.assignees : (t.assignee ? [t.assignee] : []);
      const roles = list.map((u) => (t.assignee_roles && t.assignee_roles[u]) || this.roleMap[u] || 'developer');
      return roles.includes('craft') && roles.some((r) => r !== 'craft');
    },
    ticketOwnerList(t) {
      return t && t.assignees && t.assignees.length ? t.assignees : (t && t.assignee ? [t.assignee] : []);
    },
    canSubmitTesting(t) {
      if (!t || this.myRole === 'craft') return false; // 工艺只给工艺已反馈
      const s = String(t.status || '');
      const mixed = this.isMixedAssign(t);
      if (s.startsWith('rework')) {
        if (mixed) return false; // 等工艺已反馈后再由开发者提交
        return this.myRole === 'tester' || (!!t.assignee && t.assignee === this.user);
      }
      if (s === 'feedback' && mixed) {
        return this.ticketOwnerList(t).includes(this.user);
      }
      return false;
    },
    canSubmitFeedback(t) {
      if (!t || !String(t.status || '').startsWith('rework')) return false;
      return this.myRole === 'craft'; // 只有工艺角色能看到工艺已反馈
    },
    canVerify(t) {
      return !!t && (t.status === 'testing' || t.status === 'feedback') && this.isTicketProposer(t);
    },
    canReopen(t) {
      return !!t && t.status === 'done' && this.isTicketProposer(t);
    },
    flowStage(t) {
      if (!t) return { tone: 'rework', title: '', copy: '' };
      const proposer = this.isTicketProposer(t);
      const assignee = this.isTicketAssignee(t);
      if (t.status === 'feedback' && this.isMixedAssign(t)) {
        const dev = this.isTicketAnyAssignee(t) && this.myRole !== 'craft';
        return {
          tone: 'feedback',
          title: '工艺已反馈，等待开发者提交待测试',
          copy: dev ? '轮到你提交：工艺已反馈完成，请提交「待测试」' : '工艺已反馈完成，等待开发者提交「待测试」后由提出人验收',
        };
      }
      if (t.status === 'testing' || t.status === 'feedback') {
        return {
          tone: t.status,
          title: t.status === 'feedback' ? '工艺已反馈，等待提出人验收' : '待测试，等待提出人验收',
          copy: proposer ? '轮到你验收：可验收通过或退回修改' : ((t.proposer || '未设置提出人') + ' 验收后自动闭环'),
        };
      }
      if (t.status === 'done') {
        return {
          tone: 'done',
          title: '已验收闭环',
          copy: proposer ? (t.proposer + ' 已验收；如需返工可重新打开') : ('由 ' + (t.proposer || '-') + ' 验收通过'),
        };
      }
      if (this.isMixedAssign(t)) {
        const craftMe = this.myRole === 'craft';
        return {
          tone: 'rework',
          title: '等待修改：工艺 + 开发者混合指派',
          copy: craftMe ? '轮到你：改完后提交「工艺已反馈」，再由开发者提交「待测试」' : '等待工艺提交「工艺已反馈」，之后由开发者提交「待测试」，系统会通知提出人验收',
        };
      }
      return {
        tone: 'rework',
        title: '等待修改后提交测试 / 工艺反馈',
        copy: assignee ? '轮到你处理：改完后提交「待测试」或「工艺已反馈」，系统会通知提出人验收' : ((t.assignee || '未指派') + ' 修改完成后提交测试 / 工艺反馈'),
      };
    },
    flowEventLabel(e) {
      if (!e) return '状态变更';
      if (!e.from_status) return '创建工单';
      if (String(e.from_status).startsWith('rework') && e.to_status === 'feedback') return '工艺反馈';
      if ((e.from_status === 'testing' || e.from_status === 'viewing') && e.to_status === 'feedback') return '工艺反馈';
      if (e.from_status === 'feedback' && e.to_status === 'done') return '验收通过';
      if (e.from_status === 'feedback' && String(e.to_status).startsWith('rework')) return '验收退回';
      if (String(e.from_status).startsWith('rework') && e.to_status === 'testing') return '提交测试';
      if (e.from_status === 'testing' && e.to_status === 'viewing') return '标记待查看';
      if (e.from_status === 'viewing' && e.to_status === 'done') return '确认完成';
      if (e.from_status === 'viewing' && String(e.to_status).startsWith('rework')) return '分配下一步';
      if (e.from_status === 'testing' && e.to_status === 'done') return '验收通过';
      if (e.from_status === 'testing' && String(e.to_status).startsWith('rework')) return '验收退回';
      if (e.from_status === 'done' && String(e.to_status).startsWith('rework')) return '重新打开';
      if (String(e.from_status).startsWith('rework') && String(e.to_status).startsWith('rework')) return '调整待修改等级';
      return '状态变更';
    },
    statusToast(from, to) {
      if (to === 'testing') return '已提交测试，已通知提出人验收';
      if (to === 'feedback') return '已标记工艺已反馈，已通知提出人验收';
      if (to === 'done') return '验收通过，工单已闭环';
      if (String(to).startsWith('rework') && (from === 'testing' || from === 'feedback')) return '已退回修改，已通知指派人';
      if (String(to).startsWith('rework') && from === 'done') return '工单已重新打开';
      if (String(to).startsWith('rework')) return '待修改等级已更新';
      return '状态已更新';
    },
    tabCount(k) {
      return k === 'all' ? (this.counts.all || this.total) : (this.counts[k] || 0);
    },
    async deleteTicket(t) {
      const label = this.ticketSummary(t) || ('#' + (t?.id || ''));
      if (!(await this.confirmDialog('删除工单', '删除工单「' + label + '」及其全部测试记录、图片和文件？此操作不可恢复。', { danger: true, okText: '删除' }))) return;
      try {
        await this.api('/api/tickets/' + t.id, { method: 'DELETE' });
        if (this.detail && this.detail.id === t.id) { this.detail = null; this.view = 'tickets'; }
        this.expandedId = null;
        await this.loadTickets();
        this.toastMsg('工单已删除');
      } catch (e) {
        this.toastMsg(e.message, true);
      }
    },
    // 主负责人可提醒协办人（有待处理的协办人才显示）
    canRemind(t) {
      if (!t || !t.assignee || t.assignee !== this.user) return false;
      if (!String(t.status || '').startsWith('rework')) return false;
      return (Array.isArray(t.assignees) ? t.assignees : []).some((u) => u && u !== t.assignee);
    },
    async remindAssignees() {
      const t = this.detail || this.ticketDrawer;
      if (!t) return;
      try {
        const res = await this.api('/api/tickets/' + t.id + '/remind', { method: 'POST' });
        const names = (res.reminded || []).map((u) => this.dn(u)).join('、');
        this.toastMsg('已提醒 ' + (names || '协办人') + ' 尽快完成');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async changeStatus(t, status, note = '') {
      if (!t || status === t.status) return;
      if (!(await this.confirmMultiAssigneeSubmit(t, status))) return;
      const from = t.status;
      try {
        await this.api('/api/tickets/' + t.id + '/status', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status, note }) });
        await this.loadTickets();
        if (this.ticketDrawer && this.ticketDrawer.id === t.id) {
          const fresh = this.tickets.find((x) => x.id === t.id);
          if (fresh) this.ticketDrawer = fresh;
        }
        this.toastMsg(this.statusToast(from, status));
      } catch (err) {
        this.toastMsg(err.message, true);
        await this.loadTickets();
      }
    },
    async changeDrawerStatus(status) {
      const t = this.ticketDrawer;
      if (!t || status === t.status) return;
      if (!(await this.confirmMultiAssigneeSubmit(t, status))) return;
      const from = t.status;
      try {
        const updated = await this.api('/api/tickets/' + t.id + '/status', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status, note: '' }) });
        if (this.detail && this.detail.id === updated.id) this.detail = updated;
        const tab = this.statusTab;
        const inTab = tab === 'all' || (tab === 'rework' ? String(updated.status).startsWith('rework') : tab === updated.status);
        await this.loadTickets();
        if (inTab) {
          const fresh = this.tickets.find((x) => x.id === updated.id);
          if (fresh) this.openTicketDrawer(fresh);
        }
        this.toastMsg(this.statusToast(from, status));
      } catch (err) {
        this.toastMsg(err.message, true);
      }
    },
    async changeDetailStatus(status, note = '') {
      if (!this.detail || status === this.detail.status) return;
      if (!(await this.confirmMultiAssigneeSubmit(this.detail, status))) return;
      const from = this.detail.status;
      try {
        this.detail = await this.api('/api/tickets/' + this.detail.id + '/status', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status, note }) });
        if (this.ticketDrawer && this.ticketDrawer.id === this.detail.id) this.ticketDrawer = this.detail;
        await this.loadTickets();
        this.toastMsg(this.statusToast(from, status));
      } catch (err) {
        this.toastMsg(err.message, true);
      }
    },
    async submitTesting() {
      if (!this.canSubmitTesting(this.detail)) return;
      await this.changeDetailStatus('testing', '修改完成，提交测试');
    },
    async submitFeedback() {
      if (!this.canSubmitFeedback(this.detail)) return;
      await this.changeDetailStatus('feedback', '修改完成，工艺已反馈');
    },
    async verifyPass() {
      if (!this.canVerify(this.detail)) return;
      await this.changeDetailStatus('done', '验收通过');
    },
    async verifyReject() {
      if (!this.canVerify(this.detail)) return;
      const note = await this.promptDialog('退回修改', '填写需要继续修改的内容（可选）', '');
      if (note === null) return;
      await this.changeDetailStatus(this.verifyLevel, note);
    },
    async reopenTicket() {
      if (!this.canReopen(this.detail)) return;
      const note = await this.promptDialog('重新打开工单', '填写重新打开的原因（可选）', '');
      if (note === null) return;
      await this.changeDetailStatus(this.verifyLevel, note);
    },
    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('wb_theme', this.theme); } catch {}
      this.applyTheme();
    },
    applyTheme() {
      document.documentElement.classList.toggle('light', this.theme === 'light');
    },
    async loadGogsUsers() {
      if (!this.profile?.is_admin) return;
      try {
        this.gogsUsers = await this.api('/api/admin/gogs-users');
        this.gogsUserMsg = '';
      } catch (e) {
        this.gogsUsers = [];
        this.gogsUserMsg = e.message || '无法读取 Gogs 用户列表';
      }
    },
    async createGogsUser() {
      this.gogsUserMsg = '';
      const u = this.newGogsUser;
      if (!u.username || !u.email || !u.password) { this.gogsUserMsg = '请填写用户名、邮箱和初始密码'; return; }
      this.gogsUserBusy = true;
      try {
        await this.api('/api/admin/gogs-users', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(u) });
        this.gogsUserMsg = '用户已创建：' + u.username + '（Gogs 账号，可直接登录工作台）';
        this.newGogsUser = { username: '', email: '', password: '', is_admin: false };
        await this.loadGogsUsers();
      } catch (e) {
        this.gogsUserMsg = e.message;
      } finally {
        this.gogsUserBusy = false;
      }
    },
    async resetGogsPassword(u) {
      const pwd = await this.promptDialog('重置密码', '给 ' + u.username + ' 设置新的 Gogs 登录密码（至少 6 位）');
      if (!pwd) return;
      if (pwd.length < 6) { this.toastMsg('密码至少 6 位', true); return; }
      try {
        await this.api('/api/admin/gogs-users/' + u.id, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: pwd }) });
        this.toastMsg('密码已重置');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async toggleGogsAdmin(u) {
      const ok = await this.confirmDialog('修改管理员', '确定' + (u.admin ? '取消 ' : '把 ') + u.username + (u.admin ? ' 的管理员权限？' : ' 设为 Gogs 管理员？'), { okText: '确定' });
      if (!ok) return;
      try {
        await this.api('/api/admin/gogs-users/' + u.id, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ is_admin: !u.admin }) });
        await this.loadGogsUsers();
        this.toastMsg('已更新');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async toggleGogsActive(u) {
      const ok = await this.confirmDialog(u.activated ? '禁用用户' : '启用用户', '确定' + (u.activated ? '禁用 ' : '启用 ') + u.username + ' 的 Gogs 登录？', { danger: u.activated, okText: u.activated ? '禁用' : '启用' });
      if (!ok) return;
      try {
        await this.api('/api/admin/gogs-users/' + u.id, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ active: !u.activated }) });
        await this.loadGogsUsers();
        this.toastMsg('已更新');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async openProfile() {
      this.view = 'profile';
      this.passwordForm = { old: '', new: '', confirm: '' };
      this.passwordMsg = '';
      try {
        this.profile = await this.api('/api/me/profile');
        this.applyDisplayNames(this.profile?.display_names || {}, true);
      } catch {}
      await this.loadTodos();
    },
    async changePassword() {
      this.passwordMsg = '';
      this.passwordOk = false;
      if (!this.passwordForm.old || !this.passwordForm.new) { this.passwordMsg = '请填写旧密码和新密码'; return; }
      if (this.passwordForm.new !== this.passwordForm.confirm) { this.passwordMsg = '两次输入的新密码不一致'; return; }
      this.passwordBusy = true;
      try {
        await this.api('/api/me/password', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ old_password: this.passwordForm.old, new_password: this.passwordForm.new }),
        });
        this.passwordOk = true;
        this.passwordMsg = '密码已修改，下次登录请使用新密码';
        this.passwordForm = { old: '', new: '', confirm: '' };
      } catch (e) {
        this.passwordMsg = e.message;
      } finally {
        this.passwordBusy = false;
      }
    },
    async syncRepos() {
      if (this.syncingRepos) return;
      this.syncingRepos = true;
      try {
        const r = await this.api('/api/admin/sync-repos', { method: 'POST' });
        this.projects = await this.api('/api/projects');
        this.profile = await this.api('/api/me/profile');
        this.toastMsg('已同步 Gogs 仓库：新增 ' + r.added + ' 个，共 ' + r.total + ' 个');
      } catch (e) {
        this.toastMsg(e.message, true);
      } finally {
        this.syncingRepos = false;
      }
    },
    async openAdmin() {
      if (!this.profile?.is_admin) {
        if (this.profile) {
          await this.openDialog({ mode: 'alert', title: '没有访问权限', message: '当前账号不是管理员，无法访问管理后台。请联系管理员为账号开通管理员权限。', okText: '知道了' });
        } else {
          this.toastMsg('账号信息加载中，请稍后再试', true);
        }
        return;
      }
      this.view = 'admin';
      await this.loadLabels();
      if (!this.profile?.is_admin && !this.auditProjectId) this.auditProjectId = this.membersProjectId;
      await this.loadMembers(true);
      await this.loadBackups();
      await this.loadGogsUsers();
      await this.loadCabinetPermAdmin();
      await this.loadFileRequests();
      await this.loadAuditCount();
    },
    async toggleProject(p) {
      const enable = p.enabled === 0;
      const ok = await this.confirmDialog(
        enable ? '启用项目' : '停用项目',
        enable
          ? '启用「' + p.name + '」？成员将重新看到该项目。'
          : '停用「' + p.name + '」？停用后普通成员将看不到该项目，数据保留，可随时重新启用。',
        { danger: !enable, okText: enable ? '启用' : '停用' }
      );
      if (!ok) return;
      try {
        await this.api('/api/projects/' + p.id + '/enabled', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ enabled: enable }),
        });
        await this.loadAll();
        this.toastMsg(enable ? '项目已启用' : '项目已停用');
        this.refreshAudit();
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async addProject() {
      this.addRepoMsg = '';
      try {
        const p = await this.api('/api/projects', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(this.newProject),
        });
        this.newProject = { name: '', gogs_repo: '' };
        this.projects = await this.api('/api/projects');
        this.profile = await this.api('/api/me/profile');
        this.addRepoMsg = '已添加：' + p.name;
      } catch (e) {
        this.addRepoMsg = e.message;
      }
    },
    async loadMembers(sync = false) {
      if (!this.membersProjectId) return;
      try {
        const rows = await this.api('/api/projects/' + this.membersProjectId + '/members' + (sync ? '?sync=1' : ''));
        this.members = rows.map((m) => ({
          ...m,
          file_access: !!m.file_access,
          file_download: !!m.file_download,
          file_upload: !!m.file_upload,
          file_delete: !!m.file_delete,
          can_manage_templates: !!m.can_manage_templates,
        }));
      } catch (e) {
        this.members = [];
        if (sync) this.toastMsg(e.message, true);
      }
    },
    async syncMembers() {
      if (!this.membersProjectId || this.syncingMembers) return;
      this.syncingMembers = true;
      try {
        await this.loadMembers(true);
        this.toastMsg('已同步 Gogs 协作者：当前 ' + this.members.length + ' 人');
      } finally { this.syncingMembers = false; }
    },
    async loadBackups() {
      this.backupsLoading = true;
      try {
        const res = await this.api('/api/admin/system-backups');
        this.backups = res.items || [];
        this.backupStatus = res.status || null;
        this.backupKeepDays = res.keep_days || 3;
        this.backupDisk = res.disk || null;
        this.backupBusy = this.backupStatus?.status === 'running';
        if (this.backupBusy) {
          if (this.backupPoll) clearTimeout(this.backupPoll);
          this.backupPoll = setTimeout(() => { this.loadBackups(); }, 3000);
        }
      } catch (e) {
        this.backups = [];
        this.toastMsg(e.message, true);
      } finally { this.backupsLoading = false; }
    },
    async createBackup() {
      if (this.backupBusy) return;
      this.backupBusy = true;
      try {
        await this.api('/api/admin/system-backups', { method: 'POST' });
        this.toastMsg('系统备份已开始，正在复制数据库、工单资料、文件柜、应用代码和配置');
        setTimeout(() => { this.loadBackups(); }, 1200);
      } catch (e) { this.toastMsg(e.message, true); this.backupBusy = false; }
    },
    async loadCabinetPermAdmin() {
      try {
        const rows = await this.api('/api/admin/file-perms');
        const map = {};
        for (const r of rows) map[r.username] = {
          access: !!r.file_access, download: !!r.file_download,
          upload: !!r.file_upload, delete: !!r.file_delete,
        };
        this.cabinetPermMap = map;
      } catch (e) {
        this.cabinetPermMap = {};
        this.toastMsg(e.message, true);
      }
    },
    cabinetPerm(username, key) {
      if (this.isCabinetAdminUser(username)) return true;
      const p = this.cabinetPermMap[username];
      return !!(p && p[key]);
    },
    isCabinetAdminUser(username) {
      if (username === this.profile?.admin_user) return true;
      const u = this.gogsUsers.find((x) => x.username === username);
      return !!(u && u.admin);
    },
    async updateCabinetPerm(username, key, event) {
      const cur = this.cabinetPermMap[username] || { access: false, download: false, upload: false, delete: false };
      const next = { ...cur, [key]: !!event.target.checked };
      try {
        await this.api('/api/admin/file-perms/' + encodeURIComponent(username), {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            file_access: next.access, file_download: next.download,
            file_upload: next.upload, file_delete: next.delete,
          }),
        });
        this.cabinetPermMap = { ...this.cabinetPermMap, [username]: next };
        this.toastMsg('已保存 ' + username + ' 的文件柜权限');
        this.refreshAudit();
      } catch (e) {
        this.toastMsg(e.message, true);
        await this.loadCabinetPermAdmin();
      }
    },
    async addMember() {
      if (!this.memberForm.username || !this.membersProjectId) return;
      try {
        await this.api('/api/projects/' + this.membersProjectId + '/members', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(this.memberForm),
        });
        this.memberForm.username = '';
        await this.loadMembers();
        this.toastMsg('成员已添加');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async updateMember(m) {
      try {
        await this.api('/api/projects/' + this.membersProjectId + '/members', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: m.username,
            role: m.role,
            can_manage_templates: m.can_manage_templates,
          }),
        });
        this.refreshAudit();
        this.toastMsg('项目权限已保存');
      } catch (e) {
        this.toastMsg(e.message, true);
        await this.loadMembers();
      }
    },
    async removeMember(m) {
      if (!(await this.confirmDialog('移除成员', '确定移除 ' + m.username + '？', { danger: true, okText: '移除' }))) return;
      try {
        await this.api('/api/projects/' + this.membersProjectId + '/members/' + encodeURIComponent(m.username), { method: 'DELETE' });
        await this.loadMembers();
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async showFiles() {
      this.view = 'files';
      this.filePath = '';
      this.fileError = '';
      await this.loadCabinetPerms();
      this.loadFiles();
    },
    async openPermFromFiles() {
      await this.openAdmin();
      this.adminTab = 'cabinetPerms';
      this.$nextTick(() => {
        const focus = this.focusPermUser;
        const target = focus
          ? [...this.$el.querySelectorAll('[data-perm-user]')].find((x) => x.dataset.permUser === focus)
          : null;
        const el = target || this.$refs.cabinetPermPanel;
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (target) setTimeout(() => { this.focusPermUser = ''; }, 4000);
      });
    },
    async loadCabinetPerms() {
      try {
        this.cabinetPerms = await this.api('/api/files/perms');
      } catch {
        this.cabinetPerms = { access: 0, download: 0, upload: 0, delete: 0 };
      }
    },
    async loadFiles() {
      this.fileSelected = [];
      if (!this.canAccessFiles) {
        this.fileEntries = [];
        this.fileError = '当前账号没有文件柜访问权限，请联系管理员分配。';
        return;
      }
      try {
        const q = new URLSearchParams({ path: this.filePath });
        const body = await this.api(`/api/files?${q}`);
        this.fileEntries = body.entries || [];
        this.fileError = '';
      } catch (e) {
        this.fileEntries = [];
        this.fileError = e.message;
      }
    },
    pickUserForPerm(u) {
      this.openPermDialog(u);
    },
    async openPermDialog(u) {
      this.permDialog = {
        open: true, username: u.username,
        projectId: this.membersProjectId || (this.projects[0] && this.projects[0].id) || null,
        role: 'read', can_manage_templates: false, saving: false, existing: false,
      };
      await this.loadPermDialogMember();
    },
    async loadPermDialogMember() {
      const d = this.permDialog;
      if (!d.open || !d.projectId) return;
      try {
        const rows = await this.api('/api/projects/' + d.projectId + '/members');
        const m = rows.find((x) => x.username === d.username);
        if (m) {
          d.role = m.role;
          d.can_manage_templates = !!m.can_manage_templates;
          d.existing = true;
        } else {
          d.role = 'read';
          d.can_manage_templates = false;
          d.existing = false;
        }
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async savePermDialog() {
      const d = this.permDialog;
      if (!d.projectId || !d.username) return;
      d.saving = true;
      try {
        await this.api('/api/projects/' + d.projectId + '/members', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: d.username, role: d.role,
            can_manage_templates: d.can_manage_templates,
          }),
        });
        const pname = this.projectName(d.projectId);
        d.open = false;
        this.toastMsg('已保存 ' + d.username + ' 在「' + pname + '」的项目角色');
        if (d.projectId === this.membersProjectId) await this.loadMembers();
        this.refreshAudit();
      } catch (e) { this.toastMsg(e.message, true); }
      finally { d.saving = false; }
    },
    closePermDialog() {
      this.permDialog.open = false;
    },
    projectName(id) {
      const p = this.projects.find((x) => x.id === id);
      return p ? p.name : '';
    },
    enterFolder(name) {
      this.filePath = this.filePath ? `${this.filePath}/${name}` : name;
      this.loadFiles();
    },
    goPath(i) {
      const segs = this.pathSegments;
      this.filePath = i < 0 ? '' : segs.slice(0, i + 1).join('/');
      this.loadFiles();
    },
    toggleFileSelect(name) {
      const i = this.fileSelected.indexOf(name);
      if (i >= 0) this.fileSelected.splice(i, 1);
      else this.fileSelected.push(name);
    },
    fileIsSelected(name) {
      return this.fileSelected.includes(name);
    },
    toggleFileSelectAll() {
      this.fileSelected = this.allFilesSelected ? [] : this.fileEntries.map((e) => e.name);
    },
    clearFileSelection() {
      this.fileSelected = [];
    },
    async openStorage() {
      if (!this.canAccessFiles) { this.toastMsg('没有文件柜访问权限', true); return; }
      this.storageOpen = true;
      await this.loadStorage();
    },
    async loadStorage() {
      this.storageLoading = true;
      this.storageError = '';
      try {
        this.storage = await this.api('/api/files/storage');
      } catch (e) {
        this.storageError = e.message;
      } finally {
        this.storageLoading = false;
      }
    },
    closeStorage() {
      this.storageOpen = false;
    },
    storagePct(bytes) {
      const total = (this.storage && this.storage.total && this.storage.total.bytes) || 0;
      if (!total) return 0;
      return Math.max(1, Math.min(100, Math.round((Number(bytes) || 0) / total * 100)));
    },
    storageGoDir(d) {
      if (!d || !d.name) return;
      this.storageOpen = false;
      this.filePath = d.name;
      this.loadFiles();
    },
    storageGoFile(f) {
      if (!f || !f.path) return;
      const segs = String(f.path).split('/');
      segs.pop();
      this.storageOpen = false;
      this.filePath = segs.join('/');
      this.loadFiles();
    },
    openMoveDialog(e) {
      if (!e || !e.is_dir) return;
      this.openMoveEntries([e]);
    },
    openBatchMoveDialog() {
      const entries = this.fileSelectedEntries;
      if (!entries.length) return;
      this.openMoveEntries(entries);
    },
    openMoveEntries(entries) {
      if (!this.canUploadFiles) { this.toastMsg('没有上传权限', true); return; }
      const froms = entries.map((e) => (this.filePath ? `${this.filePath}/${e.name}` : e.name));
      this.moveDialog = { open: true, entries, froms, path: '', dirs: [], loading: true, saving: false, error: '' };
      this.loadMoveDirs();
    },
    async loadMoveDirs() {
      const d = this.moveDialog;
      if (!d.open) return;
      d.loading = true;
      d.error = '';
      try {
        const body = await this.api('/api/files?' + new URLSearchParams({ path: d.path }));
        if (!this.moveDialog.open) return;
        const blocked = new Set();
        for (const from of this.moveDialog.froms) {
          const i = from.lastIndexOf('/');
          const parent = i < 0 ? '' : from.slice(0, i);
          if (this.moveDialog.path === parent) blocked.add(from.slice(i + 1));
        }
        this.moveDialog.dirs = (body.entries || []).filter((x) => x.is_dir && !blocked.has(x.name));
      } catch (e) {
        if (!this.moveDialog.open) return;
        this.moveDialog.dirs = [];
        this.moveDialog.error = e.message;
      } finally {
        if (this.moveDialog.open) this.moveDialog.loading = false;
      }
    },
    moveEnter(name) {
      const d = this.moveDialog;
      if (!d.open || d.loading) return;
      d.path = d.path ? `${d.path}/${name}` : name;
      this.loadMoveDirs();
    },
    moveGo(i) {
      const segs = this.movePathSegments;
      this.moveDialog.path = i < 0 ? '' : segs.slice(0, i + 1).join('/');
      this.loadMoveDirs();
    },
    closeMoveDialog() {
      this.moveDialog.open = false;
    },
    async confirmMove() {
      const d = this.moveDialog;
      if (!this.moveValid) return;
      d.saving = true;
      try {
        const res = await this.api('/api/files/move-batch', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ froms: d.froms, to_dir: d.path }),
        });
        const results = (res && res.results) || [];
        const okList = results.filter((r) => r.ok);
        const failList = results.filter((r) => !r.ok);
        const merged = okList.reduce((n, r) => n + (r.merged || 0), 0);
        const renamed = okList.reduce((n, r) => n + ((r.renamed || []).length), 0);
        const childErrors = okList.reduce((n, r) => n + ((r.errors || []).length), 0);
        d.open = false;
        await this.loadFiles();
        let msg = '已移动 ' + okList.length + ' 项';
        if (merged) msg += '，合并同名文件夹 ' + merged + ' 个';
        if (renamed) msg += '，同名文件自动改名 ' + renamed + ' 个';
        if (childErrors) msg += '，' + childErrors + ' 个子项失败';
        if (failList.length) msg += '，' + failList.length + ' 项失败：' + failList[0].error;
        this.toastMsg(msg, failList.length > 0 || childErrors > 0);
        this.refreshAudit();
      } catch (e) {
        this.toastMsg(e.message, true);
      } finally {
        d.saving = false;
      }
    },
    batchDownload() {
      const entries = this.fileSelectedEntries;
      if (!entries.length) { this.toastMsg('请先选择要下载的项目', true); return; }
      if (!this.canDownloadFiles) { this.toastMsg('没有下载权限', true); return; }
      const params = new URLSearchParams();
      for (const e of entries) params.append('path', this.filePath ? `${this.filePath}/${e.name}` : e.name);
      const a = document.createElement('a');
      a.href = '/api/files/batch-download?' + params.toString();
      a.download = '';
      document.body.appendChild(a);
      a.click();
      a.remove();
    },
    async batchDelete() {
      if (!this.canDeleteFiles) { this.toastMsg('没有删除权限', true); return; }
      const entries = this.fileSelectedEntries;
      if (!entries.length) { this.toastMsg('请先选择要删除的项目', true); return; }
      const dirCount = entries.filter((e) => e.is_dir).length;
      const msg = '删除选中的 ' + entries.length + ' 项' + (dirCount ? '（含 ' + dirCount + ' 个文件夹及其全部内容）' : '') + '？此操作不可恢复。';
      if (!(await this.confirmDialog('批量删除', msg, { danger: true, okText: '删除' }))) return;
      let ok = 0;
      const errors = [];
      for (const e of entries) {
        const rel = this.filePath ? `${this.filePath}/${e.name}` : e.name;
        try {
          await this.api('/api/files?' + new URLSearchParams({ path: rel }), { method: 'DELETE' });
          ok += 1;
        } catch (err) {
          errors.push(e.name + '：' + err.message);
        }
      }
      await this.loadFiles();
      if (errors.length) this.toastMsg('已删除 ' + ok + ' 项，' + errors.length + ' 项失败：' + errors[0], true);
      else this.toastMsg('已删除 ' + ok + ' 项');
    },
    async askUploadNote(label, defaultText) {
      const value = await this.promptDialog('上传说明', '给' + label + '填写上传说明，默认使用名称，可直接修改。', defaultText);
      if (value === null) return null;
      return String(value).trim() || defaultText;
    },
    async saveFileNote(rel, description, batch = null) {
      const payload = { path: rel, description };
      if (batch && batch.count > 1) { payload.batch_count = batch.count; payload.batch_names = batch.names || []; }
      return this.api('/api/files/note', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    },
    async uploadCabinet(e) {
      const file = (e.target.files && e.target.files[0]) || null;
      e.target.value = '';
      if (!file) return;
      if (!this.canUploadFiles) { this.toastMsg('没有上传权限', true); return; }
      if (this.folderUpload.active || this.fileUpload.active) { this.toastMsg('已有上传任务进行中，请稍候', true); return; }
      const note = await this.askUploadNote('文件「' + file.name + '」', file.name);
      if (note === null) return;
      const rel = this.filePath ? `${this.filePath}/${file.name}` : file.name;
      const startedAt = Date.now();
      this.fileUpload = { active: true, name: file.name, total: file.size || 0, loaded: 0, speed: 0 };
      try {
        await this.xhrPut(`/api/files?${new URLSearchParams({ path: rel })}`, file, (loaded) => {
          this.fileUpload.loaded = loaded;
          const seconds = Math.max(0.001, (Date.now() - startedAt) / 1000);
          this.fileUpload.speed = loaded / seconds;
        });
        this.fileUpload.loaded = this.fileUpload.total;
        await this.saveFileNote(rel, note);
        await this.loadFiles();
        this.toastMsg('文件已上传');
      } catch (err) {
        this.toastMsg(err.message, true);
      } finally {
        this.fileUpload.active = false;
        this.fileUpload.speed = 0;
      }
    },
    async uploadCabinetFolder(e) {
      const picked = Array.from(e.target.files || []);
      e.target.value = '';
      if (!picked.length) return;
      if (!this.canUploadFiles) { this.toastMsg('没有上传权限', true); return; }
      if (this.folderUpload.active || this.fileUpload.active) { this.toastMsg('已有上传任务进行中，请稍候', true); return; }
      const base = this.filePath;
      const files = picked.map((file) => {
        const rel = String(file.webkitRelativePath || file.name || '').replace(/\\/g, '/');
        const parts = rel.split('/').filter((p) => p && p !== '.' && p !== '..');
        return { file, rel: parts.join('/') };
      }).filter((x) => x.rel);
      if (!files.length) { this.toastMsg('文件夹为空或没有可上传文件', true); return; }
      files.sort((a, b) => a.rel.localeCompare(b.rel));
      const rootName = files[0].rel.includes('/') ? files[0].rel.split('/')[0] : '';
      const defaultNote = rootName || '文件夹';
      const note = await this.askUploadNote('文件夹「' + defaultNote + '」', defaultNote);
      if (note === null) return;
      this.folderUpload = { active: true, total: files.length, done: 0, failed: 0, name: rootName, current: '' };
      const joinBase = (rel) => base ? base + '/' + rel : rel;
      const dirs = new Set();
      for (const { rel } of files) {
        const parts = rel.split('/');
        for (let i = 1; i < parts.length; i++) dirs.add(parts.slice(0, i).join('/'));
      }
      try {
        for (const dir of Array.from(dirs).sort((a, b) => a.split('/').length - b.split('/').length)) {
          const res = await fetch('/api/files/mkdir?' + new URLSearchParams({ path: joinBase(dir) }), { method: 'POST' });
          if (!res.ok) throw new Error(await this.cabinetResponseError(res));
        }
        const failures = [];
        for (const item of files) {
          this.folderUpload.current = item.rel;
          try {
            const res = await fetch('/api/files?' + new URLSearchParams({ path: joinBase(item.rel) }), { method: 'PUT', body: item.file });
            if (!res.ok) throw new Error(await this.cabinetResponseError(res));
            this.folderUpload.done += 1;
          } catch (err) {
            this.folderUpload.failed += 1;
            failures.push(item.rel + '：' + err.message);
          }
        }
        let noteError = '';
        if (this.folderUpload.done) {
          const folderRel = rootName ? joinBase(rootName) : base;
          try { if (folderRel) await this.saveFileNote(folderRel, note); } catch (err) { noteError = err.message; }
        }
        await this.loadFiles();
        if (noteError) {
          this.toastMsg('文件夹已上传，但说明保存失败：' + noteError, true);
        } else if (failures.length) {
          this.toastMsg(`文件夹上传完成：成功 ${this.folderUpload.done} 个，失败 ${failures.length} 个；${failures[0]}`, true);
        } else {
          this.toastMsg(`文件夹已上传：${this.folderUpload.name || '当前目录'} · ${files.length} 个文件`);
        }
      } catch (err) {
        this.toastMsg('文件夹上传失败：' + err.message, true);
        try { await this.loadFiles(); } catch {}
      } finally {
        this.folderUpload.active = false;
        this.folderUpload.current = '';
      }
    },
    async cabinetResponseError(res) {
      const body = await res.json().catch(() => ({}));
      return body.error || ('HTTP ' + res.status);
    },
    async newFolder() {
      if (!this.canUploadFiles) { this.toastMsg('没有上传权限', true); return; }
      const name = await this.promptDialog('新建文件夹', '输入文件夹名称');
      if (!name) return;
      const rel = this.filePath ? `${this.filePath}/${name}` : name;
      try {
        await this.api(`/api/files/mkdir?${new URLSearchParams({ path: rel })}`, { method: 'POST' });
        await this.loadFiles();
      } catch (e) {
        this.toastMsg(e.message, true);
      }
    },
    async deleteFile(e) {
      if (!this.canDeleteFiles) { this.toastMsg('没有删除权限', true); return; }
      const msg = e.is_dir ? '删除目录「' + e.name + '」及其中所有文件？此操作不可恢复。' : '删除「' + e.name + '」？此操作不可恢复。';
      if (!(await this.confirmDialog(e.is_dir ? '删除目录' : '删除文件', msg, { danger: true, okText: '删除' }))) return;
      const rel = this.filePath ? `${this.filePath}/${e.name}` : e.name;
      try {
        await this.api(`/api/files?${new URLSearchParams({ path: rel })}`, { method: 'DELETE' });
        await this.loadFiles();
      } catch (err) {
        this.toastMsg(err.message, true);
      }
    },
    async loadDownloadDir() {
      this.downloadDirName = '';
      this.downloadDirReady = false;
      currentDownloadDir = null;
      if (!this.supportsDirectDownload || !this.user) return;
      try {
        const handle = await idbGetDownloadDir(this.user);
        if (!handle) return;
        currentDownloadDir = handle;
        this.downloadDirName = handle.name || '';
        try {
          const perm = await handle.queryPermission({ mode: 'readwrite' });
          this.downloadDirReady = perm === 'granted';
        } catch { this.downloadDirReady = false; }
      } catch {}
    },
    async chooseDownloadDir() {
      if (!this.supportsDirectDownload) {
        this.toastMsg('当前地址不支持直接写目录，请使用 HTTPS 版本', true);
        return false;
      }
      try {
        const handle = await window.showDirectoryPicker({ id: 'workbench-default-download', mode: 'readwrite' });
        let perm = 'granted';
        try { perm = await handle.requestPermission({ mode: 'readwrite' }); } catch {}
        if (perm !== 'granted') { this.toastMsg('没有获得目录写入权限', true); return false; }
        await idbSetDownloadDir(this.user, handle);
        currentDownloadDir = handle;
        this.downloadDirName = handle.name || '';
        this.downloadDirReady = true;
        this.toastMsg('默认下载目录已设置：' + this.downloadDirName);
        return true;
      } catch (e) {
        if (e && e.name === 'AbortError') return false;
        this.toastMsg('选择目录失败：' + (e.message || e.name), true);
        return false;
      }
    },
    async clearDownloadDir() {
      if (!(await this.confirmDialog('清除默认下载目录', '清除后，任务包会回到浏览器默认下载目录。确定清除？', { okText: '清除' }))) return;
      try { await idbDelDownloadDir(this.user); } catch {}
      currentDownloadDir = null;
      this.downloadDirName = '';
      this.downloadDirReady = false;
      this.toastMsg('默认下载目录已清除');
    },
    async getDownloadDirHandle() {
      if (!this.supportsDirectDownload || !this.user) return null;
      let handle = currentDownloadDir;
      if (!handle) {
        try { handle = await idbGetDownloadDir(this.user); } catch {}
        if (!handle) return null;
        currentDownloadDir = handle;
        this.downloadDirName = handle.name || '';
      }
      try {
        let perm = await handle.queryPermission({ mode: 'readwrite' });
        if (perm !== 'granted') perm = await handle.requestPermission({ mode: 'readwrite' });
        if (perm !== 'granted') { this.downloadDirReady = false; return null; }
        this.downloadDirReady = true;
        return handle;
      } catch { return null; }
    },
    fallbackRunDownload(url) {
      const a = document.createElement('a');
      a.href = url;
      a.download = '';
      document.body.appendChild(a);
      a.click();
      a.remove();
    },
    async saveResponseToFile(res, fileHandle) {
      const writable = await fileHandle.createWritable();
      let bytes = 0;
      try {
        if (res.body) {
          const reader = res.body.getReader();
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value && value.byteLength) {
              await writable.write(value);
              bytes += value.byteLength;
            }
          }
        } else {
          const blob = await res.blob();
          await writable.write(blob);
          bytes = blob.size;
        }
        await writable.close();
        return bytes;
      } catch (e) {
        try { await writable.abort(); } catch {}
        throw e;
      }
    },
    async downloadRun(run, event) {
      if (event) { event.preventDefault(); event.stopPropagation(); }
      const url = this.runDownloadUrl(run);
      if (!this.supportsDirectDownload) {
        if (!this.isSecurePage && !this.dirUpgradePrompted) {
          this.dirUpgradePrompted = true;
          const go = await this.confirmDialog('默认下载目录', '当前 HTTP 页面不能直接写入本地工作目录。打开 HTTPS 版本设置一次，以后任务包会直接保存到你选择的工作目录。', { okText: '打开 HTTPS', cancelText: '先用浏览器下载' });
          if (go) { window.location.href = this.secureWorkbenchUrl; return; }
        }
        this.fallbackRunDownload(url);
        return;
      }
      let handle = await this.getDownloadDirHandle();
      if (!handle) {
        const ok = await this.chooseDownloadDir();
        if (!ok) { this.fallbackRunDownload(url); return; }
        handle = currentDownloadDir;
      }
      if (!handle) { this.fallbackRunDownload(url); return; }
      const name = this.runDownloadName(run).replace(/[\/\\:*?"<>|]/g, '_');
      this.downloadRunBusy = run.id;
      try {
        const res = await fetch(url, { credentials: 'same-origin' });
        if (!res.ok) throw new Error('下载失败（HTTP ' + res.status + '）');
        const fileHandle = await handle.getFileHandle(name, { create: true });
        const bytes = await this.saveResponseToFile(res, fileHandle);
        const saved = await fileHandle.getFile();
        if (!bytes || !saved.size) {
          try { await handle.removeEntry(name); } catch {}
          throw new Error('服务器返回空压缩包，已删除 0KB 文件');
        }
        this.toastMsg('任务包已保存到「' + handle.name + ' / ' + name + '」');
      } catch (e) {
        if (e && e.name !== 'AbortError') this.toastMsg('保存到默认目录失败：' + (e.message || e.name), true);
      } finally {
        this.downloadRunBusy = null;
      }
    },
    async downloadRunFolder(run, event) {
      if (event) { event.preventDefault(); event.stopPropagation(); }
      if (!this.supportsDirectDownload) {
        if (!this.isSecurePage && !this.dirUpgradePrompted) {
          this.dirUpgradePrompted = true;
          const go = await this.confirmDialog('下载为文件夹', '文件夹下载需要 HTTPS 安全上下文。打开 HTTPS 版本后可以选择本地目录并保留资料包的子目录结构；普通 HTTP 只能下载压缩包。', { okText: '打开 HTTPS', cancelText: '取消' });
          if (go) window.location.href = this.secureWorkbenchUrl;
        } else {
          this.toastMsg('当前浏览器不支持文件夹写入，请使用最新版 Edge / Chrome 打开 HTTPS 版本', true);
        }
        return;
      }
      let handle = await this.getDownloadDirHandle();
      if (!handle) {
        const ok = await this.chooseDownloadDir();
        if (!ok) return;
        handle = currentDownloadDir;
      }
      if (!handle) return;
      let manifest;
      try {
        manifest = await this.api('/api/runs/' + run.id + '/manifest?download=1');
      } catch (e) {
        this.toastMsg('读取资料包失败：' + (e.message || e.name), true);
        return;
      }
      let folderName = String(manifest.name || this.runDownloadName(run).replace(/\.zip$/i, '') || 'task');
      for (const ch of ['/', '\\', ':', '*', '?', '"', '<', '>', '|']) folderName = folderName.split(ch).join('_');
      folderName = folderName || 'task';
      const files = Array.isArray(manifest.files) ? manifest.files : [];
      this.downloadFolderBusy = run.id;
      this.downloadFolderProgress = '0/' + files.length;
      try {
        const root = await handle.getDirectoryHandle(folderName, { create: true });
        for (const dir of (Array.isArray(manifest.dirs) ? manifest.dirs : [])) {
          let cur = root;
          for (const part of String(dir).split('/').filter(Boolean)) cur = await cur.getDirectoryHandle(part, { create: true });
        }
        let done = 0;
        for (const file of files) {
          const parts = String(file.path || '').split('/').filter(Boolean);
          const name = parts.pop();
          if (!name) continue;
          let dir = root;
          for (const part of parts) dir = await dir.getDirectoryHandle(part, { create: true });
          const res = await fetch('/api/runs/' + run.id + '/file?path=' + encodeURIComponent(file.path), { credentials: 'same-origin' });
          if (!res.ok) throw new Error('读取 ' + file.path + ' 失败（HTTP ' + res.status + '）');
          const fh = await dir.getFileHandle(name, { create: true });
          await this.saveResponseToFile(res, fh);
          done += 1;
          this.downloadFolderProgress = done + '/' + files.length;
        }
        this.toastMsg('文件夹已保存到「' + handle.name + ' / ' + folderName + '」');
      } catch (e) {
        if (e && e.name !== 'AbortError') this.toastMsg('保存文件夹失败：' + (e.message || e.name), true);
      } finally {
        this.downloadFolderBusy = null;
        this.downloadFolderProgress = '';
      }
    },
    runDownloadUrl(r) {
      return '/api/runs/' + r.id + '/download';
    },
    runDownloadName(r) {
      return String(r.task_name || 'task').replace(/\.zip$/i, '') + '.zip';
    },
    downloadUrl(name) {
      const rel = this.filePath ? `${this.filePath}/${name}` : name;
      return `/api/files/download?${new URLSearchParams({ path: rel })}`;
    },
    folderDownloadUrl(name) {
      const rel = this.filePath ? `${this.filePath}/${name}` : name;
      return `/api/files/folder-download?${new URLSearchParams({ path: rel })}`;
    },
    auditQuery(resetPage = false) {
      if (resetPage) this.auditPage = 1;
      const q = new URLSearchParams({ page: String(this.auditPage), page_size: String(this.auditPageSize) });
      if (this.auditProjectId) q.set('project_id', this.auditProjectId);
      if (this.auditAction) q.set('action', this.auditAction);
      if (this.auditUsername.trim()) q.set('username', this.auditUsername.trim());
      return q;
    },
    async loadAuditCount() {
      try {
        const body = await this.api('/api/admin/logs?page=1&page_size=1');
        this.auditTotal = body.total || 0;
      } catch {}
    },
    statsDayOptions() {
      return [{ value: 7, label: '近 7 天' }, { value: 30, label: '近 30 天' }, { value: 90, label: '近 90 天' }, { value: 180, label: '近 180 天' }];
    },
    setAdminStatsDays(v) { this.adminStatsDays = Number(v) || 30; this.loadAdminStats(); },
    trendHeight(n) {
      if (!this.adminStats) return 2;
      const max = Math.max(1, ...this.adminStats.trend.map((m) => Math.max(m.created, m.done)));
      return Math.max(2, Math.round((n / max) * 64));
    },
    async loadAdminStats() {
      if (!this.profile?.is_admin) return;
      this.adminStatsLoading = true;
      try {
        this.adminStats = await this.api('/api/admin/stats?days=' + this.adminStatsDays);
      } catch (e) { this.toastMsg(e.message, true); }
      finally { this.adminStatsLoading = false; }
    },
    async loadAdminRoles() {
      if (!this.profile?.is_admin) return;
      this.adminRolesLoading = true;
      try {
        const res = await this.api('/api/admin/user-roles');
        this.adminRoles = res.items || [];
      } catch (e) { this.toastMsg(e.message, true); }
      finally { this.adminRolesLoading = false; }
    },
    async setUserRole(r, role) {
      if (!r || !role || r.role === role) return;
      try {
        await this.api('/api/admin/user-roles', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: r.username, role }),
        });
        r.role = role;
        if (r.username === this.user) this.myRole = role;
        const label = (this.userRoleOptions.find((o) => o.value === role) || {}).label || role;
        this.toastMsg('已设置 ' + (r.display_name || this.dn(r.username)) + ' 为「' + label + '」');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async loadSessions() {
      if (!this.profile?.is_admin) return;
      this.adminSessionsLoading = true;
      try {
        const res = await this.api('/api/admin/sessions');
        this.adminSessions = res.items || [];
      } catch (e) { this.toastMsg(e.message, true); }
      finally { this.adminSessionsLoading = false; }
    },
    async revokeSession(s) {
      if (!s || s.current) return;
      if (!(await this.confirmDialog('强制下线', '让「' + this.dn(s.username) + '」的这个登录会话立即失效？', { danger: true, okText: '强制下线' }))) return;
      try {
        await this.api('/api/admin/sessions/revoke', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: s.token }),
        });
        await this.loadSessions();
        this.toastMsg('已强制下线 ' + this.dn(s.username));
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async loadAuditLogs(resetPage = false) {
      if (resetPage) this.auditPage = 1;
      this.auditLoading = true;
      try {
        const body = await this.api('/api/admin/logs?' + this.auditQuery());
        this.auditLogs = body.items || [];
        this.auditTotal = body.total || 0;
        this.auditPage = body.page || this.auditPage;
      } catch (e) {
        this.auditLogs = [];
        this.toastMsg(e.message, true);
      } finally {
        this.auditLoading = false;
      }
    },
    onAuditFilterChange() {
      this.loadAuditLogs(true);
    },
    async auditGo(dir) {
      const next = this.auditPage + dir;
      if (next < 1 || next > this.auditPageCount) return;
      this.auditPage = next;
      await this.loadAuditLogs();
    },
    refreshAudit() {
      if (this.adminTab === 'logs') this.loadAuditLogs();
      else this.loadAuditCount();
    },
    auditScope(l) {
      if (l.project_name) return l.project_name;
      const a = String(l.action || '');
      if (a.startsWith('file.') || a.startsWith('cabinet.')) return '文件柜';
      return '—';
    },
    auditLabel(action) {
      return {
        'file.upload': '上传文件',
        'file.note': '上传说明',
        'file.access.request': '申请文件柜权限',
        'file.access.approve': '批准文件柜权限',
        'file.access.ignore': '忽略文件柜申请',
        'file.download': '下载文件',
        'file.download.folder': '下载文件夹',
        'run.download': '下载资料包',
        'file.preview': '预览文件',
        'file.delete': '删除',
        'file.mkdir': '新建文件夹',
        'file.move': '移动文件/文件夹',
        'permission.add': '添加权限',
        'permission.update': '修改权限',
        'permission.remove': '移除权限',
        'cabinet.permission.update': '文件柜权限',
        'project.enable': '启用项目',
        'project.disable': '停用项目',
        'ticket.upload': '上传资料包',
        'ticket.run.prune': '清理旧测试结果',
        'ticket.image.upload': '上传工单图片',
        'ticket.status': '流转状态',
        'ticket.assign': '变更指派人',
        'ticket.proposer': '变更提出人',
        'ticket.delete': '删除工单',
        'issue.create': '添加说明',
        'issue.update': '编辑说明',
        'issue.delete': '删除说明',
        'issue.image.upload': '说明贴图',
        'template.create': '新建模板',
        'template.update': '修改模板',
        'template.delete': '删除模板',
        'worklog.save': '填写/修改日志',
        'worklog.delete': '删除日志',
        'worklog.image.upload': '日志上传图片',
        'announcement.publish': '发布公告',
        'display_name.self': '修改显示名',
        'display_name.update': '维护姓名映射',
      }[action] || action;
    },
    auditTone(action) {
      if (action === 'file.delete' || action === 'permission.remove' || action === 'template.delete' || action === 'ticket.delete' || action === 'issue.delete' || action === 'worklog.delete' || action === 'project.disable') return 'rose';
      if (action === 'file.upload' || action === 'file.note' || action === 'permission.add' || action === 'ticket.upload' || action === 'ticket.image.upload' || action === 'template.create' || action === 'issue.create' || action === 'issue.image.upload' || action === 'worklog.save' || action === 'worklog.image.upload' || action === 'project.enable') return 'mint';
      if (action === 'file.download' || action === 'file.download.folder' || action === 'file.preview' || action === 'run.download') return 'cyan';
      if (action === 'announcement.publish') return 'amber';
      if (action === 'cabinet.permission.update') return 'amber';
      return 'amber';
    },
    auditTime(ts) {
      const d = new Date(ts);
      if (Number.isNaN(d.getTime())) return String(ts || '').slice(0, 16).replace('T', ' ');
      const p = (n) => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
    },
    labelColor(c) {
      if (this.theme !== 'light') return c;
      const map = { '#fbbf24': '#b45309', '#5eead4': '#047857', '#7dd3fc': '#0369a1', '#fb7185': '#be123c', '#9fb2c2': '#526b80', '#f59e0b': '#b45309', '#10b981': '#047857', '#3b82f6': '#1d4ed8' };
      return map[String(c).toLowerCase()] || c;
    },
    labelStyle(label) {
      const color = this.labelColor((label && label.color) || '#9fb2c2');
      return { color, background: this.hexA(color, 0.11) };
    },
    hexA(hex, alpha) {
      const h = String(hex).replace('#', '');
      if (h.length !== 6) return `rgba(159,178,194,${alpha})`;
      const r = parseInt(h.slice(0, 2), 16);
      const g = parseInt(h.slice(2, 4), 16);
      const b = parseInt(h.slice(4, 6), 16);
      return `rgba(${r},${g},${b},${alpha})`;
    },
    statusClass(s) {
      return s === 'done' ? 'st-done' : s === 'doing' ? 'st-doing' : 'st-pending';
    },
    statusText(s) {
      return s === 'done' ? '已完成' : s === 'doing' ? '处理中' : '待处理';
    },
    fmtSize(n) {
      if (n == null) return '-';
      if (n < 1024) return `${n} B`;
      if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
      if (n < 1024 * 1024 * 1024) return `${(n / 1024 / 1024).toFixed(1)} MB`;
      return `${(n / 1024 / 1024 / 1024).toFixed(2)} GB`;
    },
    fileExt(name) {
      if (/\.(step|stp)$/i.test(name)) return 'model';
      if (/\.(zip|rar|7z)$/i.test(name)) return 'zip';
      if (/\.pdf$/i.test(name)) return 'pdf';
      if (/\.(docx?|docm|dotx?|odt|ott|rtf|wps)$/i.test(name)) return 'doc';
      if (/\.(xlsx?|xlsm|xlsb|ods|ots|csv|tsv|et)$/i.test(name)) return 'xls';
      if (/\.(pptx?|pptm|odp|otp|dps)$/i.test(name)) return 'ppt';
      if (/\.(png|jpe?g|gif|webp|bmp|avif|ico)$/i.test(name)) return 'img';
      if (/\.(mp4|webm|ogv|mov|m4v)$/i.test(name)) return 'vid';
      if (/\.(mp3|wav|m4a|aac|flac|oga|ogg)$/i.test(name)) return 'aud';
      return '';
    },
    previewKind(name) {
      const ext = String(name || '').split('.').pop().toLowerCase();
      if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'avif', 'ico'].includes(ext)) return 'image';
      if (['mp4', 'webm', 'ogv', 'mov', 'm4v'].includes(ext)) return 'video';
      if (['mp3', 'wav', 'm4a', 'aac', 'flac', 'oga', 'ogg'].includes(ext)) return 'audio';
      if (['step', 'stp'].includes(ext)) return 'model';
      if (ext === 'pdf') return 'pdf';
      if (['doc', 'docx', 'docm', 'dot', 'dotx', 'odt', 'ott', 'rtf', 'wps'].includes(ext)) return 'word';
      if (['xls', 'xlsx', 'xlsm', 'xlsb', 'ods', 'ots', 'csv', 'tsv', 'et'].includes(ext)) return 'excel';
      if (['ppt', 'pptx', 'pptm', 'odp', 'otp', 'dps'].includes(ext)) return 'slides';
      if (['vsd', 'vsdx', 'odg'].includes(ext)) return 'drawing';
      return '';
    },
    previewUrl(name, office = false) {
      const rel = this.filePath ? this.filePath + '/' + name : name;
      return (office ? '/api/files/office-preview?' : '/api/files/preview?') + new URLSearchParams({ path: rel });
    },
    previewTypeLabel(type) {
      return { image: '图片', video: '视频', audio: '音频', pdf: 'PDF', word: 'Word', excel: 'Excel', slides: '演示文稿', drawing: '图纸', model: '3D 模型' }[type] || type;
    },
    isOfficePreview(type) {
      return ['word', 'excel', 'slides', 'drawing'].includes(type);
    },
    async openPreview(e) {
      const type = this.previewKind(e.name);
      if (!type) return;
      const seq = ++this.previewSeq;
      if (this.preview?.objectUrl) URL.revokeObjectURL(this.preview.objectUrl);
      this.disposePmViewer();
      if (type === 'model') {
        this.pmBodies = [];
        this.pmProgress = 0;
        this.pmNote = '';
        this.pmViewName = 'iso';
        this.preview = { name: e.name, type, url: '', size: e.size, error: '', loading: true, objectUrl: '', _seq: seq };
        this.$nextTick(() => this.mountModelPreview(seq, e));
        return;
      }
      if (!this.isOfficePreview(type)) {
        this.preview = { name: e.name, type, url: this.previewUrl(e.name), size: e.size, error: '', loading: false, _seq: seq };
        return;
      }
      this.preview = { name: e.name, type, url: '', size: e.size, error: '', loading: true, objectUrl: '', _seq: seq };
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 180000);
      try {
        const res = await fetch(this.previewUrl(e.name, true), { signal: controller.signal });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error || ('转换失败（HTTP ' + res.status + '）'));
        }
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        if (!this.preview || this.preview._seq !== seq) { URL.revokeObjectURL(url); return; }
        this.preview.url = url;
        this.preview.objectUrl = url;
        this.preview.loading = false;
      } catch (err) {
        if (this.preview && this.preview._seq === seq) {
          this.preview.loading = false;
          this.preview.error = err.name === 'AbortError' ? '预览转换超时，请下载后查看' : (err.message || '预览转换失败');
        }
      } finally {
        clearTimeout(timer);
      }
    },
    async ensureStepViewer() {
      if (window.StepViewer) return;
      if (!this.stepviewerPromise) {
        this.stepviewerPromise = new Promise((resolve, reject) => {
          const s = document.createElement('script');
          s.src = '/vendor/stepviewer/stepviewer.js?v=20261210s15';
          s.onload = () => resolve();
          s.onerror = () => reject(new Error('3D 查看器脚本加载失败'));
          document.head.appendChild(s);
        }).catch((err) => { this.stepviewerPromise = null; throw err; });
      }
      await this.stepviewerPromise;
      if (!window.StepViewer) throw new Error('3D 查看器初始化失败');
    },
    async mountModelPreview(seq, file) {
      try {
        await this.ensureStepViewer();
        if (!this.preview || this.preview._seq !== seq) return;
        const host = this.$refs.pmStage;
        if (!host) throw new Error('预览容器未就绪');
        this.pmElapsed = 0;
        if (this.pmTimer) clearInterval(this.pmTimer);
        this.pmTimer = setInterval(() => {
          if (this.preview && this.preview.loading) this.pmElapsed += 1;
        }, 1000);
        host.innerHTML = '';
        let viewer = window.StepViewer.createViewer(host);
        this.pmViewer = Vue.markRaw(viewer);
        this.pmNote = '';
        const rel = this.filePath ? this.filePath + '/' + file.name : file.name;
        const params = new URLSearchParams({ path: rel });
        if (file.mtime) params.set('v', file.mtime);
        const progress = (p) => {
          if (this.preview && this.preview._seq === seq && p && typeof p.percent === 'number') this.pmProgress = p.percent;
        };
        // 之前触发过服务器兜底的文件：直接取已缓存网格，不再白跑一遍必失败的 WASM 解析
        let cached = null;
        try {
          cached = await this.api('/api/files/step-mesh/cache?' + new URLSearchParams({ path: rel }).toString());
        } catch (e) { cached = null; }
        if (!this.preview || this.preview._seq !== seq) return;
        let out;
        if (cached && cached.available) {
          this.pmNote = '正在加载已转换网格…';
          const bin = await this.fetchStepMeshBin(cached.key);
          if (!this.preview || this.preview._seq !== seq) return;
          out = await viewer.loadConverted(cached, bin, { onProgress: progress });
        } else {
          const res = await fetch('/api/files/preview?' + params.toString(), { credentials: 'same-origin' });
          if (!res.ok) {
            const body = await res.json().catch(() => ({}));
            throw new Error(body.error || ('读取模型失败（HTTP ' + res.status + '）'));
          }
          const buf = await res.arrayBuffer();
          if (!this.preview || this.preview._seq !== seq) return;
          try {
            out = await viewer.load(buf, { onProgress: progress });
          } catch (err) {
            if (!err || err.code !== 'EMPTY_MESH') throw err;
            if (!this.preview || this.preview._seq !== seq) return;
            // 该文件 occt-import-js（WASM）读出实体树却生成 0 三角面，原生 OCCT
            // 可以正常网格化：交给服务器三角化，再按同样的 result 结构重建场景。
            this.disposePmViewer();
            const host2 = this.$refs.pmStage;
            if (!host2) throw err;
            viewer = window.StepViewer.createViewer(host2);
            this.pmViewer = Vue.markRaw(viewer);
            const conv = await this.convertStepMeshOnServer(rel, seq);
            if (!this.preview || this.preview._seq !== seq) return;
            out = await viewer.loadConverted(conv.meta, conv.buffer, { onProgress: progress });
          }
        }
        if (!this.preview || this.preview._seq !== seq) return;
        this.pmNote = '';
        this.pmBodies = (out.bodies || []).map((b) => ({ ...b, hidden: false, ghost: false, opacity: 1 }));
        this.pmSelectedId = null;
        viewer.onPick((hit) => {
          if (!this.preview || this.preview._seq !== seq) return;
          const m = hit && typeof hit.meshIndex !== 'undefined' ? hit.meshIndex : null;
          if (m == null) { this.pmSelectedId = null; return; }
          const body = this.pmBodies.find((b) => (b.meshIndices || []).includes(m));
          this.pmSelectedId = body ? body.id : null;
        });
        this.preview.loading = false;
        this.pmProgress = 100;
        if (this.pmTimer) { clearInterval(this.pmTimer); this.pmTimer = null; }
      } catch (err) {
        if (this.preview && this.preview._seq === seq) {
          this.preview.loading = false;
          this.preview.error = err && err.message ? err.message : '模型加载失败';
        }
        this.disposePmViewer();
        if (this.pmTimer) { clearInterval(this.pmTimer); this.pmTimer = null; }
      }
    },
    async fetchStepMeshBin(key) {
      const res = await fetch('/api/files/step-mesh/' + key + '.bin', { credentials: 'same-origin' });
      if (!res.ok) throw new Error('下载网格失败（HTTP ' + res.status + '）');
      return res.arrayBuffer();
    },
    async convertStepMeshOnServer(rel, seq) {
      this.pmNote = '服务器端重新三角化（首次约 40–60 秒）…';
      const meta = await this.api('/api/files/step-mesh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: rel }),
      });
      if (!meta || !meta.key) throw new Error('服务器端三角化失败');
      if (!this.preview || this.preview._seq !== seq) throw Object.assign(new Error('已取消'), { cancelled: true });
      this.pmNote = '正在下载网格…';
      return { meta, buffer: await this.fetchStepMeshBin(meta.key) };
    },
    disposePmViewer() {
      const v = this.pmViewer;
      this.pmViewer = null;
      if (v) { try { v.dispose(); } catch (e) { console.warn('[stepviewer]', e); } }
      const host = this.$refs && this.$refs.pmStage;
      if (host) host.innerHTML = '';
    },
    pmSelectBody(body) {
      if (!body || body.type !== 'part') return;
      this.pmSelectedId = body.id;
      if (this.pmViewer && (body.meshIndices || []).length) this.pmViewer.selectMesh(body.meshIndices[0]);
    },
    pmClearSel() {
      this.pmSelectedId = null;
      if (this.pmViewer) this.pmViewer.clearSelect();
    },
    pmSelGhost() {
      const body = this.pmSelectedBody;
      if (body) this.pmToggleGhost(body);
    },
    pmSelHide() {
      const body = this.pmSelectedBody;
      if (!body) return;
      if (!body.hidden) this.pmToggleHidden(body);
      this.pmClearSel();
    },
    pmShowAll() {
      for (const body of this.pmParts) {
        if (body.hidden) { body.hidden = false; if (this.pmViewer) for (const i of (body.meshIndices || [])) this.pmViewer.setVisible(i, true); }
        if (body.ghost || body.opacity < 1) {
          body.ghost = false; body.opacity = 1;
          if (this.pmViewer) for (const i of (body.meshIndices || [])) this.pmViewer.setOpacity(i, 1);
        }
      }
      this.pmClearSel();
      this.pmRecent = [];
    },
    pmSetView(name) {
      this.pmViewName = name;
      if (this.pmViewer) this.pmViewer.setStandardView(name);
    },
    pmFit() { if (this.pmViewer) this.pmViewer.fitView(); },
    pmReset() { this.pmViewName = 'iso'; if (this.pmViewer) this.pmViewer.resetView(); },
    pmToggleHidden(body) {
      body.hidden = !body.hidden;
      if (this.pmViewer) for (const i of (body.meshIndices || [])) this.pmViewer.setVisible(i, !body.hidden);
      this.pmSyncRecent(body);
    },
    pmToggleGhost(body) {
      body.ghost = !body.ghost;
      body.opacity = body.ghost ? 0.32 : 1;
      if (this.pmViewer) for (const i of (body.meshIndices || [])) this.pmViewer.setOpacity(i, body.opacity);
      this.pmSyncRecent(body);
    },
    pmSetOpacity(value) {
      const body = this.pmSelectedBody;
      if (!body) return;
      const v = Math.max(0.08, Math.min(1, Number(value) / 100));
      body.opacity = v;
      body.ghost = v < 0.995;
      if (this.pmViewer) for (const i of (body.meshIndices || [])) this.pmViewer.setOpacity(i, v);
      this.pmSyncRecent(body);
    },
    pmSyncRecent(body) {
      if (!body) return;
      const rest = (this.pmRecent || []).filter((r) => r.id !== body.id);
      let kind = '';
      if (body.hidden) kind = 'hidden';
      else if (body.ghost) kind = 'ghost';
      if (kind) rest.unshift({ id: body.id, label: body.label, kind });
      this.pmRecent = rest.slice(0, 10);
    },
    pmRestoreRecent(r) {
      const body = this.pmBodies.find((b) => b.id === r.id);
      if (!body) { this.pmRecent = this.pmRecent.filter((x) => x.id !== r.id); return; }
      if (body.hidden) this.pmToggleHidden(body);
      else if (body.ghost) this.pmToggleGhost(body);
      else this.pmSyncRecent(body);
    },
    pmSelectRecent(r) {
      const body = this.pmBodies.find((b) => b.id === r.id);
      if (!body) return;
      const q = String(this.pmFilter || '').trim().toLowerCase();
      if (q && !String(body.label || '').toLowerCase().includes(q)) this.pmFilter = '';
      this.pmSelectBody(body);
    },
    closePreview() {
      this.previewSeq++;
      if (this.preview?.objectUrl) URL.revokeObjectURL(this.preview.objectUrl);
      this.disposePmViewer();
      this.pmBodies = [];
      this.pmSelectedId = null;
      this.pmRecent = [];
      if (this.pmTimer) { clearInterval(this.pmTimer); this.pmTimer = null; }
      this.preview = null;
    },
    onGlobalKey(e) {
      if (e.key !== 'Escape') return;
      if (this.announcementOpen) { this.dismissAnnouncement(); return; }
      if (this.preview) { this.closePreview(); return; }
      if (this.onWorklogEscape && this.onWorklogEscape()) return;
      if (this.permDialog.open) { this.closePermDialog(); return; }
      if (this.storageOpen) { this.closeStorage(); return; }
      if (this.moveDialog.open) { this.closeMoveDialog(); return; }
      if (this.assignOpen) { this.assignOpen = false; return; }
      if (this.notifOpen) { this.notifOpen = false; return; }
      if (this.ticketDrawer) { this.closeTicketDrawer(); return; }
      if (this.lightboxUrl) this.lightboxUrl = '';
    },
  },
  watch: {
    adminTab() {
      // 切分栏时回到顶部，避免继承上一栏的滚动位置看起来像停在半截
      this.adminSessionsExpanded = false;
      if (this.focusPermUser) return;
      this.$nextTick(() => {
        const el = document.querySelector('.admin-content');
        if (el) el.scrollTop = 0;
      });
    },
  },
  mounted() {
    this.applyTheme();
    this.bootstrap();
    window.addEventListener('keydown', this.onGlobalKey);
    this.bannerVisibilityHandler = () => {
      if (document.hidden) {
        for (const b of this.banners) this.pauseBanner(b);
      } else {
        for (const b of this.banners) this.resumeBanner(b);
        this.pumpBanners();
      }
    };
    document.addEventListener('visibilitychange', this.bannerVisibilityHandler);
    this.bannerPagehideHandler = () => this.releaseBannerClaims();
    window.addEventListener('pagehide', this.bannerPagehideHandler);
    this.notifPoll = setInterval(() => { if (this.user) { this.loadNotifications(true); if (this.view === 'messages') this.loadMessages(this.messagePage, true); this.loadTodos(true); } }, 30000);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.onGlobalKey);
    document.removeEventListener('visibilitychange', this.bannerVisibilityHandler);
    window.removeEventListener('pagehide', this.bannerPagehideHandler);
    document.removeEventListener('visibilitychange', this.bannerVisibilityHandler);
    this.disconnectNotificationStream();
    if (this._desktopNotifAsk) { document.removeEventListener('click', this._desktopNotifAsk, true); this._desktopNotifAsk = null; }
    if (this._esReconnectTimer) { clearTimeout(this._esReconnectTimer); this._esReconnectTimer = null; }
    if (this.notifPoll) clearInterval(this.notifPoll);
  },
});
app.config.errorHandler = (err, instance, info) => { console.error('[vue-error]', err && (err.stack || err.message || err), info); };
app.config.warnHandler = (msg, instance, trace) => { console.warn('[vue-warn]', msg, trace); };
app.component('ui-select', window.UiSelect);
app.component('ui-combo', window.UiCombo);
app.mount('#app');

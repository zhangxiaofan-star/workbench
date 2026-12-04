'use strict';

/* 项目日程：周 / 月 / 清单。数据、视图计算和交互都收在这个 mixin 里，
   避免继续膨胀 app.js。 */
(function () {
  const WEEK_CN = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const MONTH_CN = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
  const PALETTE = ['#38bdf8', '#8b5cf6', '#f59e0b', '#10b981', '#fb7185', '#14b8a6', '#6366f1'];

  function pad2(n) { return String(n).padStart(2, '0'); }
  function isoDate(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function parseDate(value) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
    if (!m) return new Date();
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function addMonths(d, n) {
    const day = d.getDate();
    const target = new Date(d.getFullYear(), d.getMonth() + n, 1);
    const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    return new Date(target.getFullYear(), target.getMonth(), Math.min(day, last));
  }
  function mondayOf(d) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    return addDays(x, -((x.getDay() + 6) % 7));
  }
  function daysBetween(a, b) { return Math.round((b.getTime() - a.getTime()) / 86400000); }
  function shortDate(d) { return (d.getMonth() + 1) + '.' + pad2(d.getDate()); }
  function dotDate(value) {
    const d = parseDate(value);
    return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate());
  }
  function shortRange(a, b) { return shortDate(a) + ' – ' + shortDate(b); }
  function sameDay(a, b) { return isoDate(a) === isoDate(b); }
  function weekdayRange(a, b) {
    if (sameDay(a, b)) return WEEK_CN[a.getDay()];
    return WEEK_CN[a.getDay()] + '至' + WEEK_CN[b.getDay()];
  }
  function weekOfMonth(d) {
    const firstMonday = mondayOf(new Date(d.getFullYear(), d.getMonth(), 1));
    return Math.floor(daysBetween(firstMonday, mondayOf(d)) / 7) + 1;
  }
  function weekWord(n) {
    return ['一', '二', '三', '四', '五', '六'][n - 1] || String(n);
  }
  function nodeLabelFor(value) {
    const d = parseDate(value);
    return (d.getMonth() + 1) + '月第' + weekWord(weekOfMonth(d)) + '周';
  }
  function todayISO() { return isoDate(new Date()); }

  window.ScheduleMixin = {
    data() {
      return {
        scheduleView: 'week',
        scheduleListScope: 'month',
        scheduleAnchor: todayISO(),
        scheduleTasks: [],
        scheduleMembers: [],
        scheduleCategories: [],
        scheduleCounts: { total: 0, doing: 0, todo: 0, done: 0 },
        scheduleCanWrite: 0,
        scheduleProjectId: null,
        scheduleMemberProjectId: null,
        scheduleMemberSyncAt: 0,
        scheduleLoading: false,
        scheduleError: '',
        scheduleLoadSeq: 0,
        scheduleAssigneeFilter: [],
        scheduleOnlyMine: false,
        scheduleFilterUnassigned: false,
        scheduleCategoryFilter: '',
        scheduleStatusFilter: '',
        schedulePeopleOpen: false,
        schedulePersonPickerOpen: false,
        scheduleDrawerOpen: false,
        scheduleDrawerMode: 'detail',
        scheduleSelectedId: null,
        scheduleDetail: null,
        scheduleForm: {
          title: '', category: '', status: 'todo', start_date: todayISO(), end_date: todayISO(),
          time_label: '', content: [''], color: '#38bdf8', assignees: [],
        },
        scheduleFormError: '',
        scheduleSaving: false,
        scheduleColors: ['#38bdf8', '#8b5cf6', '#f59e0b', '#10b981', '#fb7185', '#14b8a6'],
      };
    },
    computed: {
      scheduleRangeMode() {
        return this.scheduleView === 'list' ? this.scheduleListScope : this.scheduleView;
      },
      scheduleRange() {
        const anchor = parseDate(this.scheduleAnchor);
        if (this.scheduleRangeMode === 'month') {
          const first = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
          const last = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0);
          const gridStart = mondayOf(first);
          const gridEnd = addDays(gridStart, 41);
          return {
            kind: 'month',
            from: isoDate(first), to: isoDate(last),
            queryFrom: isoDate(gridStart), queryTo: isoDate(gridEnd),
            title: anchor.getFullYear() + '年' + (anchor.getMonth() + 1) + '月',
            shortTitle: (anchor.getMonth() + 1) + '月',
            sub: shortRange(first, last),
          };
        }
        const monday = mondayOf(anchor);
        const sunday = addDays(monday, 6);
        return {
          kind: 'week',
          from: isoDate(monday), to: isoDate(sunday),
          queryFrom: isoDate(monday), queryTo: isoDate(sunday),
          title: (anchor.getMonth() + 1) + '月第' + weekOfMonth(anchor) + '周',
          shortTitle: (anchor.getMonth() + 1) + '月第' + weekOfMonth(anchor) + '周',
          sub: shortRange(monday, sunday),
        };
      },
      scheduleQueryFrom() { return this.scheduleRange.queryFrom; },
      scheduleQueryTo() { return this.scheduleRange.queryTo; },
      scheduleRangeTasks() {
        const from = this.scheduleRange.from, to = this.scheduleRange.to;
        return (this.scheduleTasks || []).filter((t) => t.start_date <= to && t.end_date >= from);
      },
      scheduleWeekDays() {
        const start = parseDate(this.scheduleRange.from);
        const today = todayISO();
        return Array.from({ length: 7 }, (_, i) => {
          const d = addDays(start, i);
          return {
            date: isoDate(d), day: d.getDate(), month: d.getMonth() + 1,
            label: WEEK_CN[d.getDay()], isToday: isoDate(d) === today,
            weekend: d.getDay() === 0 || d.getDay() === 6,
          };
        });
      },
      scheduleWeekBars() {
        const from = parseDate(this.scheduleRange.from);
        const list = this.scheduleRangeTasks.slice().sort((a, b) => {
          if (a.start_date !== b.start_date) return a.start_date < b.start_date ? -1 : 1;
          return a.end_date > b.end_date ? -1 : 1;
        });
        const lanes = [];
        return list.map((task) => {
          const visibleStart = task.start_date < this.scheduleRange.from ? this.scheduleRange.from : task.start_date;
          const visibleEnd = task.end_date > this.scheduleRange.to ? this.scheduleRange.to : task.end_date;
          const startCol = Math.max(0, daysBetween(from, parseDate(visibleStart)));
          const endCol = Math.min(6, daysBetween(from, parseDate(visibleEnd)));
          let lane = -1;
          for (let i = 0; i < lanes.length; i++) {
            if (startCol > lanes[i]) { lane = i; break; }
          }
          if (lane < 0) { lane = lanes.length; lanes.push(endCol); }
          else lanes[lane] = endCol;
          return { task, startCol, endCol, lane, clippedStart: task.start_date < this.scheduleRange.from, clippedEnd: task.end_date > this.scheduleRange.to };
        });
      },
      scheduleWeekLaneCount() {
        const max = this.scheduleWeekBars.reduce((n, b) => Math.max(n, b.lane + 1), 0);
        return Math.max(6, max);
      },
      scheduleWeekGridStyle() {
        return { gridTemplateRows: 'repeat(' + this.scheduleWeekLaneCount + ', minmax(38px, 1fr))', '--sched-lanes': this.scheduleWeekLaneCount };
      },
      scheduleWeekSummary() {
        const cats = new Set(), people = new Set();
        for (const t of this.scheduleRangeTasks) {
          if (t.category) cats.add(t.category);
          for (const p of (t.assignees || [])) people.add(p);
        }
        return { tasks: this.scheduleRangeTasks.length, categories: cats.size, people: people.size };
      },
      scheduleMonthCells() {
        const start = parseDate(this.scheduleRange.queryFrom);
        const anchor = parseDate(this.scheduleAnchor);
        const today = todayISO();
        return Array.from({ length: 42 }, (_, i) => {
          const d = addDays(start, i);
          const iso = isoDate(d);
          return {
            date: iso, day: d.getDate(), month: d.getMonth() + 1,
            inMonth: d.getMonth() === anchor.getMonth() && d.getFullYear() === anchor.getFullYear(),
            isToday: iso === today,
            weekend: d.getDay() === 0 || d.getDay() === 6,
            tasks: this.scheduleTasks.filter((t) => t.start_date <= iso && t.end_date >= iso),
          };
        });
      },
      scheduleListGroups() {
        const map = new Map();
        for (const task of this.scheduleRangeTasks.slice().sort((a, b) => {
          if (a.start_date !== b.start_date) return a.start_date < b.start_date ? -1 : 1;
          return a.id - b.id;
        })) {
          const key = task.category || '未分类';
          if (!map.has(key)) map.set(key, []);
          map.get(key).push(task);
        }
        return Array.from(map.entries()).map(([category, tasks]) => {
          let start = tasks[0].start_date, end = tasks[0].end_date;
          for (const t of tasks) {
            if (t.start_date < start) start = t.start_date;
            if (t.end_date > end) end = t.end_date;
          }
          return {
            category, tasks, start, end, color: this.scheduleCategoryColor(category),
            span: shortRange(parseDate(start), parseDate(end)),
          };
        });
      },
      scheduleRangeTaskCount() { return this.scheduleRangeTasks.length; },
      schedulePeopleTotal() {
        const set = new Set();
        for (const t of this.scheduleRangeTasks) for (const u of (t.assignees || [])) set.add(u);
        return set.size;
      },
      scheduleCrossTasks() {
        return this.scheduleRangeTasks.filter((t) => t.start_date < this.scheduleRange.from || t.end_date > this.scheduleRange.to);
      },
      schedulePeopleStats() {
        const counts = new Map();
        for (const t of this.scheduleRangeTasks) for (const u of (t.assignees || [])) counts.set(u, (counts.get(u) || 0) + 1);
        const list = (this.scheduleMembers || []).map((m) => ({ username: m.username, role: m.role || '', count: counts.get(m.username) || 0 }));
        for (const [username, count] of counts) if (!list.some((m) => m.username === username)) list.push({ username, role: '', count });
        list.sort((a, b) => b.count - a.count || a.username.localeCompare(b.username));
        const active = list.filter((x) => x.count > 0);
        const max = Math.max(1, ...active.map((x) => x.count));
        return active.slice(0, 6).map((x) => ({ ...x, pct: Math.max(12, Math.round((x.count / max) * 100)) }));
      },
      scheduleKeyNodes() {
        const map = new Map();
        for (const t of this.scheduleRangeTasks) {
          const label = t.time_label || nodeLabelFor(t.start_date);
          if (!map.has(label)) map.set(label, { label, start: t.start_date, end: t.end_date, tasks: 0, color: t.color });
          const node = map.get(label);
          node.tasks += 1;
          if (t.start_date < node.start) node.start = t.start_date;
          if (t.end_date > node.end) node.end = t.end_date;
        }
        return Array.from(map.values()).slice(0, 4).map((n) => ({
          ...n, span: shortRange(parseDate(n.start), parseDate(n.end)),
        }));
      },
      scheduleNotices() {
        const notices = [];
        if (this.scheduleCrossTasks.length) {
          const names = this.scheduleCrossTasks.slice(0, 2).map((t) => t.title).join('、');
          notices.push({ type: 'warn', title: this.scheduleCrossTasks.length + ' 项任务跨周', body: names + (this.scheduleCrossTasks.length > 2 ? ' 等需要继续跟进。' : ' 需要在下一段计划中继续跟进。') });
        }
        const today = new Date();
        const soon = addDays(today, 3);
        for (const t of this.scheduleRangeTasks) {
          if (t.status === 'done') continue;
          const end = parseDate(t.end_date);
          if (end >= today && end <= soon) {
            notices.push({ type: '', title: (t.end_date.slice(5).replace('-', '/')) + ' 节点', body: '「' + t.title + '」计划收尾，当前状态：' + this.scheduleStatusMeta(t.status).label + '。' });
            break;
          }
        }
        return notices.slice(0, 2);
      },
      scheduleStatCards() {
        const tasks = this.scheduleRangeTasks;
        const people = new Set(), nodes = new Set();
        for (const t of tasks) {
          for (const u of (t.assignees || [])) people.add(u);
          nodes.add(t.time_label || nodeLabelFor(t.start_date));
        }
        const doing = tasks.filter((t) => t.status === 'doing').length;
        const todo = tasks.filter((t) => t.status === 'todo').length;
        const done = tasks.filter((t) => t.status === 'done').length;
        if (this.scheduleRangeMode === 'week') {
          return [
            { label: '本周任务', value: tasks.length, desc: '当前周 · ' + this.scheduleCrossTasks.length + ' 项跨周' },
            { label: '进行中', value: doing, desc: '按人员汇总', tone: 'red' },
            { label: '待开始', value: todo, desc: '含下周接替', tone: 'amber' },
            { label: '关键节点', value: nodes.size, desc: '本周时间节点', tone: 'mint' },
          ];
        }
        if (this.scheduleRangeMode === 'month') {
          return [
            { label: '本月任务', value: tasks.length, desc: this.scheduleRange.sub + ' · 当前范围' },
            { label: '进行中', value: doing, desc: '按人员汇总', tone: 'red' },
            { label: '待开始', value: todo, desc: '含跨周任务', tone: 'amber' },
            { label: '已完成', value: done, desc: '当前月已完成', tone: 'mint' },
          ];
        }
        return [
          { label: '计划任务', value: tasks.length, desc: this.scheduleRange.sub },
          { label: '参与人员', value: people.size, desc: '当前筛选范围', tone: 'red' },
          { label: '关键节点', value: nodes.size, desc: '时间节点汇总', tone: 'amber' },
          { label: '已完成', value: done, desc: '当前范围已完成', tone: 'mint' },
        ];
      },
      scheduleStatTitle() {
        if (this.scheduleRangeMode === 'month') return '月计划概览';
        if (this.scheduleRangeMode === 'week') return '周计划概览';
        return '计划概览';
      },
      scheduleSelectedMembers() {
        const set = new Set(this.scheduleAssigneeFilter);
        return (this.scheduleMembers || []).filter((m) => set.has(m.username));
      },
      schedulePeopleLabel() {
        if (this.scheduleOnlyMine) return '我的任务';
        if (this.scheduleFilterUnassigned) return '未指派';
        if (this.scheduleAssigneeFilter.length) return '已选 ' + this.scheduleAssigneeFilter.length + ' 人';
        return '全部 ' + (this.scheduleMembers || []).length + ' 人';
      },
      scheduleCategoryOptions() {
        return [{ value: '', label: '全部类别' }].concat((this.scheduleCategories || []).map((c) => ({ value: c, label: c })));
      },
      scheduleStatusOptions() {
        return [
          { value: '', label: '全部状态' },
          { value: 'todo', label: '待开始' },
          { value: 'doing', label: '进行中' },
          { value: 'done', label: '已完成' },
        ];
      },
      scheduleHasFilters() {
        return !!(this.scheduleAssigneeFilter.length || this.scheduleOnlyMine || this.scheduleFilterUnassigned || this.scheduleCategoryFilter || this.scheduleStatusFilter);
      },
      scheduleWriteAllowed() {
        return !!(this.scheduleCanWrite || this.canWriteProject);
      },
      scheduleActiveTask() {
        if (this.scheduleSelectedId) {
          const found = this.scheduleTasks.find((t) => t.id === this.scheduleSelectedId);
          if (found) return found;
        }
        return this.scheduleDetail;
      },
      scheduleDetailPeople() {
        const task = this.scheduleActiveTask;
        if (!task) return [];
        const set = new Set(task.assignees || []);
        return (this.scheduleMembers || []).filter((m) => set.has(m.username));
      },
      scheduleDetailTitle() {
        return this.scheduleDrawerMode === 'new' ? '新建任务' : this.scheduleDrawerMode === 'edit' ? '编辑任务' : '任务详情';
      },
      scheduleSuggestedNode() {
        return this.scheduleForm.start_date ? nodeLabelFor(this.scheduleForm.start_date) : '';
      },
      scheduleFormDuration() {
        const s = this.scheduleForm.start_date, e = this.scheduleForm.end_date;
        if (!s || !e || s > e) return '';
        const days = daysBetween(parseDate(s), parseDate(e)) + 1;
        return dotDate(s) + ' → ' + dotDate(e) + ' · 共 ' + days + ' 天 · ' + weekdayRange(parseDate(s), parseDate(e));
      },
      scheduleFormSelected() {
        const set = new Set(this.scheduleForm.assignees || []);
        return (this.scheduleMembers || []).filter((m) => set.has(m.username));
      },
      scheduleFormAssignable() {
        const set = new Set(this.scheduleForm.assignees || []);
        return (this.scheduleMembers || []).filter((m) => !set.has(m.username));
      },
      scheduleCurrentWeek() {
        const today = todayISO();
        return today >= this.scheduleRange.from && today <= this.scheduleRange.to;
      },
      scheduleHeaderTitle() {
        if (this.scheduleRangeMode === 'month') return (parseDate(this.scheduleAnchor).getMonth() + 1) + '月计划';
        if (this.scheduleCurrentWeek) return '本周计划';
        return this.scheduleRange.title + '计划';
      },
      scheduleListScopeLabel() {
        return this.scheduleListScope === 'month' ? '按月' : '按周';
      },
      scheduleLegendCategories() {
        const map = new Map();
        for (const t of this.scheduleRangeTasks) {
          const key = t.category || '未分类';
          if (!map.has(key)) map.set(key, this.scheduleCategoryColor(key));
        }
        return Array.from(map.entries()).slice(0, 4).map(([name, color]) => ({ name, color }));
      },
    },
    methods: {
      scheduleDateText(value) { return dotDate(value); },
      scheduleShort(value) { return shortDate(parseDate(value)); },
      scheduleTaskStyle(task) {
        const color = task.color || '#38bdf8';
        return {
          color,
          borderColor: this.hexA(color, 0.55),
          background: 'linear-gradient(135deg,' + this.hexA(color, 0.34) + ',' + this.hexA(color, 0.15) + ')',
          '--task-color': color,
        };
      },
      scheduleChipStyle(task) {
        const color = task.color || '#38bdf8';
        return { color, background: this.hexA(color, 0.12), borderColor: this.hexA(color, 0.22) };
      },
      scheduleCategoryColor(category) {
        const colors = new Map();
        for (const t of (this.scheduleTasks || [])) {
          if ((t.category || '未分类') !== category) continue;
          const c = t.color || '#38bdf8';
          colors.set(c, (colors.get(c) || 0) + 1);
        }
        if (colors.size) {
          return Array.from(colors.entries()).sort((a, b) => b[1] - a[1])[0][0];
        }
        const text = String(category || '未分类');
        const hint = [['盖板', '#38bdf8'], ['管道', '#8b5cf6'], ['夹具', '#10b981'], ['电机', '#f59e0b'], ['检测', '#14b8a6']]
          .find(([word]) => text.includes(word));
        if (hint) return hint[1];
        let hash = 0;
        for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
        return PALETTE[hash % PALETTE.length];
      },
      scheduleStatusMeta(status) {
        return {
          todo: { label: '待开始', color: '#b45309', bg: 'rgba(245,158,11,.11)', border: 'rgba(245,158,11,.24)' },
          doing: { label: '进行中', color: '#0284c7', bg: 'rgba(56,189,248,.12)', border: 'rgba(56,189,248,.26)' },
          done: { label: '已完成', color: '#047857', bg: 'rgba(16,185,129,.11)', border: 'rgba(16,185,129,.24)' },
        }[status] || { label: '待开始', color: '#b45309', bg: 'rgba(245,158,11,.11)', border: 'rgba(245,158,11,.24)' };
      },
      scheduleStatusStyle(status) {
        const m = this.scheduleStatusMeta(status);
        return { color: m.color, background: m.bg, borderColor: m.border };
      },
      schedulePeopleText(task) {
        const list = task && task.assignees ? task.assignees : [];
        return list.length ? list.map((u) => this.dn(u)).join(' / ') : '未分配人员';
      },
      scheduleInitial(name) {
        return name ? this.dnInitial(name) : '?';
      },
      scheduleTaskDuration(task) {
        const days = daysBetween(parseDate(task.start_date), parseDate(task.end_date)) + 1;
        return days + ' 天';
      },
      scheduleTaskRange(task) {
        return dotDate(task.start_date) + ' – ' + dotDate(task.end_date);
      },
      scheduleNodeLabelFor(value) { return nodeLabelFor(value); },
      async switchProjectView(target) {
        if (target === 'schedule') {
          if (this.view !== 'schedule') {
            if (this.ticketDrawer) this.closeTicketDrawer();
            this.view = 'schedule';
            this.notifOpen = false;
            await this.refreshScheduleMembers();
            await this.loadSchedule();
          }
          return;
        }
        this.closeScheduleDrawer();
        this.view = 'tickets';
        if (!this.tickets.length) await this.loadTickets();
      },
      async refreshScheduleMembers(force = false) {
        if (!this.projectId) return;
        const stale = this.scheduleMemberProjectId !== this.projectId || Date.now() - this.scheduleMemberSyncAt > 60000;
        if (!force && !stale) return;
        try {
          const list = await this.api('/api/projects/' + this.projectId + '/members?sync=1');
          if (Array.isArray(list)) {
            this.scheduleMembers = list;
            this.scheduleMemberProjectId = this.projectId;
            this.scheduleMemberSyncAt = Date.now();
          }
        } catch {}
      },
      async loadSchedule(silent = false) {
        if (!this.projectId) {
          this.scheduleTasks = [];
          return;
        }
        const seq = ++this.scheduleLoadSeq;
        if (!silent) this.scheduleLoading = true;
        this.scheduleError = '';
        try {
          const params = new URLSearchParams({ from: this.scheduleQueryFrom, to: this.scheduleQueryTo });
          if (this.scheduleAssigneeFilter.length) params.set('assignees', this.scheduleAssigneeFilter.join(','));
          if (this.scheduleOnlyMine) params.set('mine', '1');
          if (this.scheduleFilterUnassigned) params.set('unassigned', '1');
          if (this.scheduleCategoryFilter) params.set('category', this.scheduleCategoryFilter);
          if (this.scheduleStatusFilter) params.set('status', this.scheduleStatusFilter);
          const res = await this.api('/api/projects/' + this.projectId + '/schedule?' + params.toString());
          if (seq !== this.scheduleLoadSeq) return;
          this.scheduleTasks = res.items || [];
          this.scheduleMembers = res.members || [];
          this.scheduleCategories = res.categories || [];
          this.scheduleCounts = res.counts || this.scheduleCounts;
          this.scheduleCanWrite = res.can_write || 0;
          this.scheduleProjectId = this.projectId;
          if (this.scheduleSelectedId) {
            const fresh = this.scheduleTasks.find((t) => t.id === this.scheduleSelectedId);
            if (fresh) this.scheduleDetail = fresh;
          }
        } catch (e) {
          if (seq !== this.scheduleLoadSeq) return;
          this.scheduleError = e.message || '加载日程失败';
          if (!silent) this.toastMsg(this.scheduleError, true);
        } finally {
          if (seq === this.scheduleLoadSeq) this.scheduleLoading = false;
        }
      },
      async reloadSchedule(notify = true) {
        await this.loadSchedule();
        if (notify) this.toastMsg('日程已刷新');
      },
      async scheduleSetView(view) {
        if (view === this.scheduleView) return;
        this.schedulePeopleOpen = false;
        if (view === 'list' && this.scheduleView !== 'list') {
          this.scheduleListScope = this.scheduleView === 'month' ? 'month' : 'week';
        }
        this.scheduleView = view;
        await this.loadSchedule();
      },
      async scheduleGo(dir) {
        this.schedulePeopleOpen = false;
        const anchor = parseDate(this.scheduleAnchor);
        if (this.scheduleRangeMode === 'month') this.scheduleAnchor = isoDate(addMonths(anchor, dir));
        else this.scheduleAnchor = isoDate(addDays(anchor, dir * 7));
        await this.loadSchedule();
      },
      async scheduleToday() {
        this.schedulePeopleOpen = false;
        this.scheduleAnchor = todayISO();
        await this.loadSchedule();
      },
      async scheduleTogglePerson(username) {
        const set = new Set(this.scheduleAssigneeFilter);
        if (set.has(username)) set.delete(username); else set.add(username);
        this.scheduleAssigneeFilter = Array.from(set).sort();
        this.scheduleOnlyMine = false;
        this.scheduleFilterUnassigned = false;
        await this.loadSchedule();
      },
      async scheduleToggleMine() {
        this.scheduleOnlyMine = !this.scheduleOnlyMine;
        if (this.scheduleOnlyMine) {
          this.scheduleAssigneeFilter = [];
          this.scheduleFilterUnassigned = false;
        }
        await this.loadSchedule();
      },
      async scheduleToggleUnassigned() {
        this.scheduleFilterUnassigned = !this.scheduleFilterUnassigned;
        if (this.scheduleFilterUnassigned) {
          this.scheduleAssigneeFilter = [];
          this.scheduleOnlyMine = false;
        }
        await this.loadSchedule();
      },
      async scheduleClearPeople() {
        this.scheduleAssigneeFilter = [];
        this.scheduleOnlyMine = false;
        this.scheduleFilterUnassigned = false;
        this.schedulePeopleOpen = false;
        await this.loadSchedule();
      },
      async scheduleFilterChanged() {
        await this.loadSchedule();
      },
      async scheduleClearFilters() {
        this.scheduleAssigneeFilter = [];
        this.scheduleOnlyMine = false;
        this.scheduleFilterUnassigned = false;
        this.scheduleCategoryFilter = '';
        this.scheduleStatusFilter = '';
        this.schedulePeopleOpen = false;
        await this.loadSchedule();
      },
      scheduleOpenCreate(date) {
        if (!this.scheduleWriteAllowed) { this.toastMsg('没有项目日程编辑权限', true); return; }
        this.schedulePeopleOpen = false;
        let start = date || '';
        if (!start) {
          const today = todayISO();
          start = today >= this.scheduleRange.from && today <= this.scheduleRange.to ? today : this.scheduleRange.from;
        }
        const category = this.scheduleCategoryFilter || this.scheduleCategories[0] || '';
        this.scheduleForm = {
          title: '',
          category,
          status: 'todo',
          start_date: start,
          end_date: start,
          time_label: nodeLabelFor(start),
          content: [''],
          color: this.scheduleCategoryColor(category) || '#38bdf8',
          assignees: (this.scheduleMembers || []).some((m) => m.username === this.user) ? [this.user] : [],
        };
        this.scheduleFormError = '';
        this.schedulePersonPickerOpen = false;
        this.scheduleSelectedId = null;
        this.scheduleDetail = null;
        this.scheduleDrawerMode = 'new';
        this.scheduleDrawerOpen = true;
        this.notifOpen = false;
      },
      scheduleOpenDetail(task) {
        if (!task) return;
        this.schedulePeopleOpen = false;
        this.scheduleSelectedId = task.id;
        this.scheduleDetail = task;
        this.scheduleDrawerMode = 'detail';
        this.scheduleDrawerOpen = true;
        this.schedulePersonPickerOpen = false;
        this.notifOpen = false;
      },
      scheduleOpenEdit(task) {
        const source = task || this.scheduleActiveTask;
        if (!source) return;
        this.schedulePeopleOpen = false;
        this.scheduleSelectedId = source.id;
        this.scheduleDetail = source;
        this.scheduleForm = {
          title: source.title || '',
          category: source.category || '',
          status: source.status || 'todo',
          start_date: source.start_date,
          end_date: source.end_date,
          time_label: source.time_label || '',
          content: Array.isArray(source.content) && source.content.length ? source.content.slice() : [''],
          color: source.color || '#38bdf8',
          assignees: (source.assignees || []).slice(),
        };
        this.scheduleFormError = '';
        this.schedulePersonPickerOpen = false;
        this.scheduleDrawerMode = 'edit';
        this.scheduleDrawerOpen = true;
      },
      closeScheduleDrawer() {
        this.scheduleDrawerOpen = false;
        this.schedulePersonPickerOpen = false;
        this.scheduleFormError = '';
      },
      scheduleApplySuggestedNode() {
        if (this.scheduleSuggestedNode) this.scheduleForm.time_label = this.scheduleSuggestedNode;
      },
      scheduleToggleFormPerson(username) {
        const set = new Set(this.scheduleForm.assignees || []);
        if (set.has(username)) set.delete(username); else set.add(username);
        this.scheduleForm.assignees = Array.from(set).sort();
      },
      scheduleAddWorkRow() {
        if (this.scheduleForm.content.length >= 12) return;
        this.scheduleForm.content.push('');
      },
      scheduleRemoveWorkRow(index) {
        if (this.scheduleForm.content.length <= 1) { this.scheduleForm.content = ['']; return; }
        this.scheduleForm.content.splice(index, 1);
      },
      schedulePickColor(color) {
        this.scheduleForm.color = color;
      },
      async saveSchedule() {
        if (this.scheduleSaving) return;
        const form = this.scheduleForm;
        const title = String(form.title || '').trim();
        if (!title) { this.scheduleFormError = '请填写任务标题'; return; }
        if (!form.start_date || !form.end_date) { this.scheduleFormError = '请选择开始和结束日期'; return; }
        if (form.start_date > form.end_date) { this.scheduleFormError = '结束日期不能早于开始日期'; return; }
        this.scheduleFormError = '';
        this.scheduleSaving = true;
        try {
          const body = {
            title,
            category: String(form.category || '').trim(),
            status: form.status,
            start_date: form.start_date,
            end_date: form.end_date,
            time_label: String(form.time_label || '').trim(),
            content: (form.content || []).map((x) => String(x || '').trim()).filter(Boolean),
            color: form.color,
            assignees: form.assignees || [],
          };
          const isNew = this.scheduleDrawerMode === 'new';
          const url = isNew ? '/api/projects/' + this.projectId + '/schedule' : '/api/schedule/' + this.scheduleSelectedId;
          await this.api(url, {
            method: isNew ? 'POST' : 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
          });
          this.closeScheduleDrawer();
          await this.loadSchedule();
          this.toastMsg(isNew ? '任务已创建' : '任务已保存');
        } catch (e) {
          this.scheduleFormError = e.message || '保存失败';
        } finally {
          this.scheduleSaving = false;
        }
      },
      async scheduleToggleDone() {
        const task = this.scheduleActiveTask;
        if (!task) return;
        if (!this.scheduleWriteAllowed) { this.toastMsg('没有项目日程编辑权限', true); return; }
        const next = task.status === 'done' ? 'todo' : 'done';
        try {
          const updated = await this.api('/api/schedule/' + task.id, {
            method: 'PATCH', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: next }),
          });
          this.scheduleDetail = updated;
          await this.loadSchedule(true);
          this.toastMsg(next === 'done' ? '已标记完成' : '已重新打开');
        } catch (e) { this.toastMsg(e.message, true); }
      },
      async deleteScheduleTask() {
        const task = this.scheduleActiveTask;
        if (!task) return;
        if (!this.scheduleWriteAllowed) { this.toastMsg('没有项目日程编辑权限', true); return; }
        const ok = await this.confirmDialog('删除日程任务', '确定删除「' + task.title + '」？此操作不可恢复。', { danger: true, okText: '删除' });
        if (!ok) return;
        try {
          await this.api('/api/schedule/' + task.id, { method: 'DELETE' });
          this.closeScheduleDrawer();
          await this.loadSchedule();
          this.toastMsg('任务已删除');
        } catch (e) { this.toastMsg(e.message, true); }
      },
      scheduleWeekProgress(task) {
        if (!task) return 0;
        const total = daysBetween(parseDate(task.start_date), parseDate(task.end_date)) + 1;
        if (total <= 1) return 100;
        const today = new Date();
        if (today < parseDate(task.start_date)) return 0;
        if (today > parseDate(task.end_date)) return 100;
        return Math.min(100, Math.max(8, Math.round(((daysBetween(parseDate(task.start_date), today) + 1) / total) * 100)));
      },
      onScheduleEscape() {
        if (this.schedulePeopleOpen) { this.schedulePeopleOpen = false; return true; }
        if (this.schedulePersonPickerOpen) { this.schedulePersonPickerOpen = false; return true; }
        if (this.scheduleDrawerOpen) { this.closeScheduleDrawer(); return true; }
        return false;
      },
    },
  };
})();

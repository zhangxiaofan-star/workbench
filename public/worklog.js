'use strict';

/* 项目日志：每人每天一条。周视图 = 人员 × 日期矩阵，月视图 = 每日填写进度，
   清单 = 按日期分组。数据、视图计算和交互都收在这个 mixin 里，避免继续膨胀 app.js。
   注意：必须在 app.js 之前加载（app.js 顶层 mixins 求值时它要已存在）。 */
(function () {
  const WEEK_CN = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const MAX_IMAGES = 9;
  const MAX_ROWS = 20;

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
  function shortRange(a, b) { return shortDate(a) + ' – ' + shortDate(b); }
  function isWeekend(d) { return d.getDay() === 0 || d.getDay() === 6; }
  function weekOfMonth(d) {
    const firstMonday = mondayOf(new Date(d.getFullYear(), d.getMonth(), 1));
    return Math.floor(daysBetween(firstMonday, mondayOf(d)) / 7) + 1;
  }
  function weekWord(n) { return ['一', '二', '三', '四', '五', '六'][n - 1] || String(n); }
  function todayISO() { return isoDate(new Date()); }
  function dateLabel(value) {
    const d = parseDate(value);
    return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + WEEK_CN[d.getDay()];
  }
  function blankWorklogRow() { return { text: '', ticket_id: null, ticket: null }; }
  function normalizeWorklogRow(item) {
    if (item == null) return blankWorklogRow();
    if (typeof item === 'string') return { text: item, ticket_id: null, ticket: null };
    return {
      text: String(item.text == null ? '' : item.text),
      ticket_id: Number(item.ticket_id) || null,
      ticket: item.ticket || null,
    };
  }
  // 应填日期：范围内的周一至周五，且不晚于今天
  function weekdayDates(fromIso, toIso) {
    const out = [];
    const today = todayISO();
    const end = toIso < today ? toIso : today;
    if (fromIso > end) return out;
    for (let d = parseDate(fromIso), e = parseDate(end); d <= e; d = addDays(d, 1)) {
      if (!isWeekend(d)) out.push(isoDate(d));
    }
    return out;
  }

  window.WorklogMixin = {
    data() {
      return {
        worklogView: 'week',
        worklogListScope: 'week',
        worklogAnchor: todayISO(),
        worklogItems: [],
        worklogMembers: [],
        worklogServerToday: '',
        worklogCanWriteSelf: 0,
        worklogCanWriteOthers: 0,
        worklogMemberProjectId: null,
        worklogMemberSyncAt: 0,
        worklogLoading: false,
        worklogError: '',
        worklogLoadSeq: 0,
        worklogPeopleFilter: [],
        worklogOnlyMine: false,
        worklogOnlyMissing: false,
        worklogPeopleOpen: false,
        worklogDrawerOpen: false,
        worklogDrawerMode: 'edit', // edit | day
        worklogDay: '',
        worklogForm: { username: '', date: todayISO(), content: [blankWorklogRow()], images: [] },
        worklogDateReel: { open: false, year: 0, month: 1, day: 1 },
        // 抽屉当前载入的是哪条日志（username|date），编辑中的表单以此为准，而不是跟着输入框实时变
        worklogLoadedKey: '',
        worklogFormError: '',
        worklogSaving: false,
        worklogUploading: 0,
        worklogPersonPickerOpen: false,
        worklogFileHover: false,
        worklogTicketPicker: { open: false, row: 0, query: '', items: [], loading: false, error: '', active: 0, left: 0, top: 0, width: 430 },
        worklogTicketSearchTimer: null,
        worklogTicketSearchSeq: 0,
      };
    },
    computed: {
      worklogRangeMode() {
        return this.worklogView === 'list' ? this.worklogListScope : this.worklogView;
      },
      worklogRange() {
        const anchor = parseDate(this.worklogAnchor);
        if (this.worklogRangeMode === 'month') {
          const first = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
          const last = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0);
          const gridStart = mondayOf(first);
          const gridEnd = addDays(gridStart, 41);
          return {
            kind: 'month',
            from: isoDate(first), to: isoDate(last),
            queryFrom: isoDate(gridStart), queryTo: isoDate(gridEnd),
            title: anchor.getFullYear() + '年' + (anchor.getMonth() + 1) + '月',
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
          sub: shortRange(monday, sunday),
        };
      },
      worklogToday() { return todayISO(); },
      worklogCurrentRange() {
        const today = this.worklogToday;
        return today >= this.worklogRange.from && today <= this.worklogRange.to;
      },
      worklogLogMap() {
        const map = Object.create(null);
        for (const item of (this.worklogItems || [])) map[item.username + '|' + item.date] = item;
        return map;
      },
      // 成员固定顺序：自己 → 项目管理员 → 可编辑 → 只读，同组按显示名
      worklogOrderedMembers() {
        const rank = { admin: 0, write: 1, read: 2 };
        return (this.worklogMembers || []).slice().sort((a, b) => {
          if (a.username === this.user) return -1;
          if (b.username === this.user) return 1;
          const ra = rank[a.role] === undefined ? 3 : rank[a.role];
          const rb = rank[b.role] === undefined ? 3 : rank[b.role];
          return ra - rb || this.dn(a.username).localeCompare(this.dn(b.username), 'zh');
        });
      },
      worklogVisibleMembers() {
        let list = this.worklogOrderedMembers;
        if (this.worklogOnlyMine) list = list.filter((m) => m.username === this.user);
        else if (this.worklogPeopleFilter.length) list = list.filter((m) => this.worklogPeopleFilter.includes(m.username));
        if (this.worklogOnlyMissing) {
          const dates = weekdayDates(this.worklogRange.from, this.worklogRange.to);
          list = list.filter((m) => dates.some((dt) => !this.worklogLogFor(m.username, dt)));
        }
        return list;
      },
      worklogVisibleItems() {
        const from = this.worklogRange.from, to = this.worklogRange.to;
        const list = (this.worklogItems || []).filter((x) => x.date >= from && x.date <= to);
        if (this.worklogOnlyMine) return list.filter((x) => x.username === this.user);
        if (this.worklogPeopleFilter.length) return list.filter((x) => this.worklogPeopleFilter.includes(x.username));
        return list;
      },
      worklogWeekDays() {
        const start = parseDate(this.worklogRange.from);
        const today = this.worklogToday;
        return Array.from({ length: 7 }, (_, i) => {
          const d = addDays(start, i);
          const date = isoDate(d);
          return {
            date, day: d.getDate(),
            label: WEEK_CN[d.getDay()],
            isToday: date === today,
            isFuture: date > today,
            weekend: isWeekend(d),
          };
        });
      },
      worklogWeekRows() {
        return this.worklogVisibleMembers.map((member) => {
          const cells = this.worklogWeekDays.map((d) => {
            const log = this.worklogLogFor(member.username, d.date);
            return { date: d.date, isToday: d.isToday, isFuture: d.isFuture, weekend: d.weekend, log, missing: !log && !d.isFuture && !d.weekend };
          });
          // 周末的日志照常显示，但不计入应填
          const expected = cells.filter((c) => !c.isFuture && !c.weekend).length;
          const filled = cells.filter((c) => c.log && !c.weekend).length;
          return { member, cells, expected, filled, missing: expected - filled, pct: expected ? Math.round((filled / expected) * 100) : 0 };
        });
      },
      worklogRangeStats() {
        return this.worklogStatsFor(this.worklogRange.from, this.worklogRange.to);
      },
      worklogRate() {
        const s = this.worklogRangeStats;
        return s.expected ? Math.round((s.filled / s.expected) * 100) : 0;
      },
      worklogTodayStats() {
        const weekday = !isWeekend(new Date());
        const total = this.worklogVisibleMembers.length;
        const filled = this.worklogVisibleMembers.filter((m) => this.worklogLogFor(m.username, this.worklogToday)).length;
        return { expected: weekday ? total : 0, filled };
      },
      worklogStatCards() {
        const month = this.worklogRangeMode === 'month';
        const scope = month ? '本月' : '本周';
        const s = this.worklogRangeStats;
        const t = this.worklogTodayStats;
        const rate = s.expected ? Math.round((s.filled / s.expected) * 100) : 0;
        const todayCard = {
          label: '今日已填', value: t.filled + '/' + t.expected,
          desc: t.expected ? (t.filled >= t.expected ? '今天的人都填完了' : '还有 ' + (t.expected - t.filled) + ' 人未填') : '今天不计入应填',
        };
        const rateCard = { label: scope + '填写率', value: rate + '%', desc: '已填 ' + s.filled + ' / 应填 ' + s.expected + ' 人次' };
        const missingCard = { label: scope + '未填', value: s.missing + ' 人次', desc: '点击只看未填', tone: 'amber', action: 'missing' };
        const recordCard = { label: scope + '记录', value: s.lines + ' 条', desc: s.logs + ' 条日志 · ' + s.images + ' 张图片', tone: 'mint' };
        return month ? [rateCard, todayCard, missingCard, recordCard] : [todayCard, rateCard, missingCard, recordCard];
      },
      worklogHeaderTitle() {
        if (this.worklogView === 'list') return '日志清单';
        if (this.worklogRangeMode === 'month') return (parseDate(this.worklogAnchor).getMonth() + 1) + '月日志';
        return this.worklogCurrentRange ? '本周日志' : this.worklogRange.title + '日志';
      },
      worklogWeekSummaryText() {
        const s = this.worklogRangeStats;
        return this.worklogVisibleMembers.length + ' 人 · 应填 ' + s.expected + ' 人次 · 已填 ' + s.filled;
      },
      worklogMonthCells() {
        const start = parseDate(this.worklogRange.queryFrom);
        const anchor = parseDate(this.worklogAnchor);
        const today = this.worklogToday;
        return Array.from({ length: 42 }, (_, i) => {
          const d = addDays(start, i);
          const date = isoDate(d);
          const weekend = isWeekend(d);
          const isFuture = date > today;
          const logs = this.worklogVisibleItems.filter((x) => x.date === date);
          const expected = !weekend && !isFuture ? this.worklogVisibleMembers.length : 0;
          return {
            date, day: d.getDate(), weekend, isFuture,
            inMonth: d.getMonth() === anchor.getMonth() && d.getFullYear() === anchor.getFullYear(),
            isToday: date === today,
            logs, previews: logs.slice(0, 3), expected, filled: logs.length,
            missing: Math.max(0, expected - logs.length),
            pct: expected ? Math.min(100, Math.round((logs.length / expected) * 100)) : 0,
          };
        });
      },
      worklogListGroups() {
        const map = new Map();
        for (const log of this.worklogVisibleItems) {
          if (!map.has(log.date)) map.set(log.date, []);
          map.get(log.date).push(log);
        }
        const order = new Map(this.worklogOrderedMembers.map((m, i) => [m.username, i]));
        const dates = weekdayDates(this.worklogRange.from, this.worklogRange.to);
        return Array.from(map.entries()).sort((a, b) => (a[0] < b[0] ? 1 : -1)).map(([date, logs]) => ({
          date,
          label: dateLabel(date),
          weekday: WEEK_CN[parseDate(date).getDay()],
          logs: logs.slice().sort((a, b) => (order.get(a.username) === undefined ? 99 : order.get(a.username)) - (order.get(b.username) === undefined ? 99 : order.get(b.username))),
          expected: dates.includes(date) ? this.worklogVisibleMembers.length : 0,
          filled: logs.length,
        }));
      },
      worklogSelectedMembers() {
        return (this.worklogMembers || []).filter((m) => this.worklogPeopleFilter.includes(m.username));
      },
      worklogPeopleLabel() {
        if (this.worklogOnlyMine) return '我的日志';
        if (this.worklogPeopleFilter.length) return '已选 ' + this.worklogPeopleFilter.length + ' 人';
        return '全部 ' + (this.worklogMembers || []).length + ' 人';
      },
      worklogHasFilters() {
        return !!(this.worklogPeopleFilter.length || this.worklogOnlyMine || this.worklogOnlyMissing);
      },
      worklogListScopeLabel() {
        return this.worklogListScope === 'month' ? '按月' : '按周';
      },
      worklogCanWriteAny() {
        return !!(this.worklogCanWriteSelf || this.worklogCanWriteOthers);
      },
      // 右侧栏
      worklogSideTitle() {
        if (this.worklogView === 'list') return '日志概览';
        return this.worklogRangeMode === 'month' ? '本月概览' : '本周概览';
      },
      worklogSidePeople() {
        const dates = weekdayDates(this.worklogRange.from, this.worklogRange.to);
        return this.worklogOrderedMembers.map((m) => {
          const filled = dates.filter((dt) => !!this.worklogLogFor(m.username, dt)).length;
          const expected = dates.length;
          return { username: m.username, filled, expected, pct: expected ? Math.round((filled / expected) * 100) : 0 };
        }).sort((a, b) => a.pct - b.pct || this.dn(a.username).localeCompare(this.dn(b.username), 'zh'));
      },
      worklogSideMissingToday() {
        if (!this.worklogTodayStats.expected) return [];
        return this.worklogOrderedMembers.filter((m) => !this.worklogLogFor(m.username, this.worklogToday)).map((m) => m.username);
      },
      worklogSideRecent() {
        return (this.worklogVisibleItems || []).slice().sort((a, b) => (a.updated_at < b.updated_at ? 1 : -1)).slice(0, 5);
      },
      // 抽屉
      worklogDrawerTitle() {
        if (this.worklogDrawerMode === 'day') return '当日日志';
        if (this.worklogFormReadOnly) return '查看日志';
        return this.worklogExisting ? '编辑日志' : '写日志';
      },
      worklogFormMember() {
        return (this.worklogMembers || []).find((m) => m.username === this.worklogForm.username) || null;
      },
      worklogFormReadOnly() {
        return !this.worklogCanWriteFor(this.worklogForm.username);
      },
      worklogExisting() {
        const key = this.worklogLoadedKey.split('|');
        return this.worklogLogFor(key[0], key[1]);
      },
      // 当前表单和已保存的日志是否有差异（用来在切换日期 / 成员前提醒）
      worklogFormDirty() {
        const ex = this.worklogExisting;
        const norm = (list) => (list || []).map(normalizeWorklogRow)
          .map((row) => ({ text: String(row.text || '').trim(), ticket_id: row.ticket_id || null }))
          .filter((row) => row.text || row.ticket_id);
        const content = norm(this.worklogForm.content);
        const images = (this.worklogForm.images || []).slice().sort();
        if (!ex) return !!(content.length || images.length);
        const exImages = (ex.images || []).map((x) => x.path).sort();
        return JSON.stringify(content) !== JSON.stringify(norm(ex.content || [])) || JSON.stringify(images) !== JSON.stringify(exImages);
      },
      worklogFormImages() {
        return (this.worklogForm.images || []).map((p) => ({ path: p, url: '/media/' + p }));
      },
      // 保存并下一位：当天还没填的下一位成员（仅可代填时）
      worklogNextMissing() {
        if (!this.worklogCanWriteOthers) return null;
        const list = this.worklogOrderedMembers;
        const idx = list.findIndex((m) => m.username === this.worklogForm.username);
        for (let k = idx < 0 ? 0 : 1; k < list.length; k++) {
          const m = list[(idx + k + list.length) % list.length];
          if (m && !this.worklogLogFor(m.username, this.worklogForm.date)) return m;
        }
        return null;
      },
      worklogDayLabel() { return dateLabel(this.worklogDay); },
      worklogFormDateLabel() { return dateLabel(this.worklogForm.date); },
      worklogReelYears() {
        const now = new Date().getFullYear();
        const out = [];
        for (let y = now - 5; y <= now; y++) out.push(y);
        return out;
      },
      worklogReelDays() {
        const y = Number(this.worklogDateReel.year) || new Date().getFullYear();
        const m = Number(this.worklogDateReel.month) || 1;
        const n = new Date(y, m, 0).getDate();
        const out = [];
        for (let d = 1; d <= n; d++) out.push(d);
        return out;
      },
      worklogDayRows() {
        const date = this.worklogDay;
        return this.worklogOrderedMembers.map((member) => ({ member, log: this.worklogLogFor(member.username, date) }));
      },
      worklogDayExpected() {
        if (!this.worklogDay || this.worklogDay > this.worklogToday || isWeekend(parseDate(this.worklogDay))) return 0;
        return (this.worklogMembers || []).length;
      },
      worklogDayFilled() {
        return this.worklogDayRows.filter((r) => r.log).length;
      },
      worklogMineOnDay() {
        return this.worklogLogFor(this.user, this.worklogDay);
      },
    },
    methods: {
      worklogLogFor(username, date) {
        if (!username || !date) return null;
        return this.worklogLogMap[username + '|' + date] || null;
      },
      worklogCanWriteFor(username) {
        return username === this.user ? !!this.worklogCanWriteSelf : !!this.worklogCanWriteOthers;
      },
      worklogStatsFor(from, to) {
        const dates = weekdayDates(from, to);
        const members = this.worklogVisibleMembers;
        let filled = 0;
        for (const m of members) for (const dt of dates) if (this.worklogLogFor(m.username, dt)) filled += 1;
        const items = this.worklogVisibleItems.filter((x) => members.some((m) => m.username === x.username));
        const lines = items.reduce((n, x) => n + (x.content || []).length, 0);
        const images = items.reduce((n, x) => n + (x.images || []).length, 0);
        const expected = dates.length * members.length;
        return { expected, filled, missing: Math.max(0, expected - filled), logs: items.length, lines, images };
      },
      worklogInitial(name) { return name ? this.dnInitial(name) : '?'; },
      worklogRoleLabel(role) {
        return role === 'admin' ? '项目管理员' : role === 'write' ? '可编辑' : '只读';
      },
      worklogShortDate(value) {
        if (!value) return '';
        const d = parseDate(value);
        return (d.getMonth() + 1) + '月' + d.getDate() + '日';
      },
      worklogTime(ts) { return this.timeText(ts).slice(5); },
      worklogFirstLine(log) {
        if (!log) return '';
        const first = (log.content || [])[0];
        if (!first) return (log.images || []).length ? '（仅图片）' : '';
        if (typeof first === 'string') return first;
        return String(first.text || '').trim() || (first.ticket && first.ticket.label) || (first.ticket_id ? '工单已删除' : '');
      },
      worklogLineText(line) {
        if (line == null) return '';
        if (typeof line === 'string') return line;
        return String(line.text || '').trim() || (line.ticket && line.ticket.label) || (line.ticket_id ? '工单已删除' : '');
      },
      worklogCellLineText(line) {
        if (line == null) return '';
        if (typeof line === 'string') return line;
        const text = String(line.text || '').trim();
        if (text) return text;
        return line.ticket_id ? '关联工单' : '';
      },
      worklogCellClass(cell, member) {
        return {
          filled: !!cell.log, missing: cell.missing, future: cell.isFuture, today: cell.isToday, weekend: cell.weekend,
          dim: !!cell.log && this.worklogOnlyMissing,
          readonly: cell.missing && !this.worklogCanWriteFor(member.username),
        };
      },
      async switchProjectView(target) {
        if (target === 'worklog') {
          if (this.view !== 'worklog') {
            if (this.ticketDrawer) this.closeTicketDrawer();
            this.view = 'worklog';
            this.notifOpen = false;
            await this.refreshWorklogMembers();
            await this.loadWorklogs();
          }
          return;
        }
        this.worklogCloseDrawer();
        this.view = 'tickets';
        if (!this.tickets.length) await this.loadTickets();
      },
      async refreshWorklogMembers(force = false) {
        if (!this.projectId) return;
        const stale = this.worklogMemberProjectId !== this.projectId || Date.now() - this.worklogMemberSyncAt > 60000;
        if (!force && !stale) return;
        try {
          const list = await this.api('/api/projects/' + this.projectId + '/members?sync=1');
          if (Array.isArray(list)) {
            this.worklogMembers = list;
            this.worklogMemberProjectId = this.projectId;
            this.worklogMemberSyncAt = Date.now();
          }
        } catch {}
      },
      async loadWorklogs(silent = false) {
        if (!this.projectId) {
          this.worklogItems = [];
          return;
        }
        const seq = ++this.worklogLoadSeq;
        if (!silent) this.worklogLoading = true;
        this.worklogError = '';
        try {
          const params = new URLSearchParams({ from: this.worklogRange.queryFrom, to: this.worklogRange.queryTo });
          const res = await this.api('/api/projects/' + this.projectId + '/worklogs?' + params.toString());
          if (seq !== this.worklogLoadSeq) return;
          this.worklogItems = res.items || [];
          this.worklogMembers = res.members || [];
          this.worklogServerToday = res.today || '';
          this.worklogCanWriteSelf = res.can_write_self || 0;
          this.worklogCanWriteOthers = res.can_write_others || 0;
        } catch (e) {
          if (seq !== this.worklogLoadSeq) return;
          this.worklogError = e.message || '加载日志失败';
          if (!silent) this.toastMsg(this.worklogError, true);
        } finally {
          if (seq === this.worklogLoadSeq) this.worklogLoading = false;
        }
      },
      async reloadWorklogs(notify = true) {
        await this.loadWorklogs();
        if (notify) this.toastMsg('日志已刷新');
      },
      async worklogSetView(view) {
        if (view === this.worklogView) return;
        this.worklogPeopleOpen = false;
        if (view === 'list' && this.worklogView !== 'list') {
          this.worklogListScope = this.worklogView === 'month' ? 'month' : 'week';
        }
        this.worklogView = view;
        await this.loadWorklogs();
      },
      async worklogGo(dir) {
        this.worklogPeopleOpen = false;
        const anchor = parseDate(this.worklogAnchor);
        if (this.worklogRangeMode === 'month') this.worklogAnchor = isoDate(addMonths(anchor, dir));
        else this.worklogAnchor = isoDate(addDays(anchor, dir * 7));
        await this.loadWorklogs();
      },
      async worklogTodayJump() {
        this.worklogPeopleOpen = false;
        this.worklogAnchor = todayISO();
        await this.loadWorklogs();
      },
      worklogTogglePerson(username) {
        const set = new Set(this.worklogPeopleFilter);
        if (set.has(username)) set.delete(username); else set.add(username);
        this.worklogPeopleFilter = Array.from(set);
        this.worklogOnlyMine = false;
      },
      worklogToggleMine() {
        this.worklogOnlyMine = !this.worklogOnlyMine;
        if (this.worklogOnlyMine) this.worklogPeopleFilter = [];
      },
      worklogToggleMissing() {
        this.worklogOnlyMissing = !this.worklogOnlyMissing;
      },
      worklogClearPeople() {
        this.worklogPeopleFilter = [];
        this.worklogOnlyMine = false;
        this.worklogPeopleOpen = false;
      },
      worklogClearFilters() {
        this.worklogPeopleFilter = [];
        this.worklogOnlyMine = false;
        this.worklogOnlyMissing = false;
        this.worklogPeopleOpen = false;
      },
      worklogFilterToPerson(username) {
        this.worklogPeopleFilter = [username];
        this.worklogOnlyMine = false;
      },
      worklogCellClick(cell, member) {
        if (cell.isFuture) return;
        if (!cell.log && !this.worklogCanWriteFor(member.username)) return;
        this.worklogOpenEditor(member.username, cell.date);
      },
      worklogMonthCellClick(cell) {
        if (cell.isFuture) return;
        this.worklogOpenDay(cell.date);
      },
      worklogOpenDay(date) {
        if (!date || date > todayISO()) return;
        this.worklogDay = date;
        this.worklogDrawerMode = 'day';
        this.worklogDrawerOpen = true;
        this.worklogPeopleOpen = false;
        this.notifOpen = false;
      },
      worklogOpenEditor(username, date) {
        const u = username || this.user;
        const today = todayISO();
        const d = date && date <= today ? date : today;
        const existing = this.worklogLogFor(u, d);
        this.worklogCloseTicketPicker();
        this.worklogForm = {
          username: u, date: d,
          content: existing && existing.content.length ? existing.content.map(normalizeWorklogRow) : [blankWorklogRow()],
          images: existing ? existing.images.map((x) => x.path) : [],
        };
        this.worklogLoadedKey = u + '|' + d;
        this.worklogFormError = '';
        this.worklogPersonPickerOpen = false;
        this.worklogPeopleOpen = false;
        this.worklogDrawerMode = 'edit';
        this.worklogDrawerOpen = true;
        this.notifOpen = false;
      },
      worklogCloseDrawer() {
        this.worklogCloseTicketPicker();
        this.worklogDrawerOpen = false;
        this.worklogPersonPickerOpen = false;
        this.worklogFormError = '';
      },
      // 用户主动关闭（× / 取消 / Esc）时，有未保存内容先确认
      async worklogTryCloseDrawer() {
        if (this.worklogDrawerMode === 'edit' && !this.worklogFormReadOnly && this.worklogFormDirty) {
          const ok = await this.confirmDialog('还有未保存的内容', '关闭后当前填写的内容不会保存，确定关闭？', { danger: true, okText: '放弃并关闭' });
          if (!ok) return;
        }
        this.worklogCloseDrawer();
      },
      // 切换日期 / 成员前，如果有没保存的内容先确认
      async worklogConfirmLeave() {
        if (!this.worklogFormDirty) return true;
        return await this.confirmDialog('还有未保存的内容', '切换日期或成员会丢失当前未保存的内容，确定切换？', { danger: true, okText: '确定切换' });
      },
      async worklogShiftDate(n) {
        if (this.worklogFormReadOnly) return;
        const next = isoDate(addDays(parseDate(this.worklogForm.date), n));
        if (next > todayISO()) return;
        if (!(await this.worklogConfirmLeave())) return;
        this.worklogOpenEditor(this.worklogForm.username, next);
      },
      worklogOpenDatePicker() {
        if (this.worklogFormReadOnly) return;
        const d = parseDate(this.worklogForm.date);
        this.worklogDateReel = { open: true, year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() };
        this.$nextTick(() => {
          this.worklogReelScroll();
          const panel = this.$refs.worklogReel;
          if (panel && panel.focus) panel.focus();
        });
      },
      worklogReelScroll() {
        const root = this.$refs.worklogReel;
        if (!root) return;
        root.querySelectorAll('.lg-reel-col').forEach((col) => {
          const on = col.querySelector('button.on');
          if (on) col.scrollTop = on.offsetTop - col.clientHeight / 2 + on.offsetHeight / 2;
        });
      },
      worklogSetReel(kind, value) {
        const r = this.worklogDateReel;
        const n = Number(value);
        if (kind === 'year') r.year = n;
        else if (kind === 'month') r.month = n;
        else r.day = n;
        const maxDay = new Date(r.year, r.month, 0).getDate();
        if (r.day > maxDay) r.day = maxDay;
        this.$nextTick(() => this.worklogReelScroll());
      },
      worklogCloseDateReel() {
        this.worklogDateReel = { ...this.worklogDateReel, open: false };
      },
      worklogConfirmDateReel() {
        const r = this.worklogDateReel;
        const iso = r.year + '-' + pad2(r.month) + '-' + pad2(r.day);
        if (iso > this.worklogToday) {
          this.toastMsg('请选择不晚于今天的日期', true);
          return;
        }
        this.worklogDateReel = { ...r, open: false };
        this.worklogForm.date = iso;
        this.worklogDateChanged();
      },
      async worklogDateChanged() {
        if (this.worklogFormReadOnly) return;
        const v = String(this.worklogForm.date || '');
        const loaded = this.worklogLoadedKey.split('|')[1] || todayISO();
        if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || v > todayISO()) {
          this.worklogForm.date = loaded;
          this.toastMsg('请选择不晚于今天的日期', true);
          return;
        }
        if (v === loaded) return;
        if (!(await this.worklogConfirmLeave())) { this.worklogForm.date = loaded; return; }
        this.worklogOpenEditor(this.worklogForm.username, v);
      },
      async worklogPickPerson(username) {
        if (!this.worklogCanWriteOthers || username === this.worklogForm.username) { this.worklogPersonPickerOpen = false; return; }
        if (!(await this.worklogConfirmLeave())) return;
        this.worklogOpenEditor(username, this.worklogForm.date);
      },
      worklogFocusRow(index) {
        // 注意：应用模板是多根节点，this.$el 只指向第一个根元素，必须用 document 查询
        this.$nextTick(() => {
          const el = document.querySelector('.worklog-drawer [data-wl-row="' + index + '"] input');
          if (el) el.focus();
        });
      },
      worklogAddWorkRow() {
        if (this.worklogForm.content.length >= MAX_ROWS) return;
        this.worklogCloseTicketPicker();
        this.worklogForm.content.push(blankWorklogRow());
        this.worklogFocusRow(this.worklogForm.content.length - 1);
      },
      worklogRemoveWorkRow(index) {
        this.worklogCloseTicketPicker();
        if (this.worklogForm.content.length <= 1) { this.worklogForm.content = [blankWorklogRow()]; return; }
        this.worklogForm.content.splice(index, 1);
      },
      worklogWorkEnter(index) {
        if (index === this.worklogForm.content.length - 1) this.worklogAddWorkRow();
        else this.worklogFocusRow(index + 1);
      },
      // 工单关联：浮层搜索（按当前项目模板主键拼接的显示文本）
      worklogOpenTicketPicker(index, event) {
        if (this.worklogFormReadOnly) return;
        const rect = event && event.currentTarget ? event.currentTarget.getBoundingClientRect() : null;
        const width = Math.min(440, Math.max(300, window.innerWidth - 24));
        const estimated = 400;
        let left = rect ? rect.right - width : 24;
        left = Math.max(12, Math.min(left, window.innerWidth - width - 12));
        let top = rect ? rect.bottom + 8 : 120;
        // 空间不足时往下贴边，不要翻到抽屉标题上方
        top = Math.max(12, Math.min(top, window.innerHeight - estimated - 12));
        this.worklogTicketSearchSeq += 1;
        this.worklogTicketPicker = {
          open: true, row: index, query: '', items: [], loading: true, error: '', active: 0,
          left: Math.round(left), top: Math.round(top), width: Math.round(width),
        };
        this.$nextTick(() => {
          const el = document.querySelector('.wl-ticket-search input');
          if (el) el.focus();
        });
        this.worklogSearchTickets('');
      },
      worklogCloseTicketPicker() {
        if (this.worklogTicketSearchTimer) {
          clearTimeout(this.worklogTicketSearchTimer);
          this.worklogTicketSearchTimer = null;
        }
        this.worklogTicketSearchSeq += 1;
        if (this.worklogTicketPicker.open) this.worklogTicketPicker.open = false;
      },
      worklogTicketQueryChanged() {
        if (this.worklogTicketSearchTimer) clearTimeout(this.worklogTicketSearchTimer);
        this.worklogTicketSearchTimer = setTimeout(() => {
          this.worklogTicketSearchTimer = null;
          this.worklogSearchTickets(this.worklogTicketPicker.query);
        }, 220);
      },
      async worklogSearchTickets(q) {
        const picker = this.worklogTicketPicker;
        if (!picker.open) return;
        const seq = ++this.worklogTicketSearchSeq;
        picker.loading = true;
        picker.error = '';
        try {
          const params = new URLSearchParams({ q: String(q || ''), limit: '20' });
          const res = await this.api('/api/projects/' + this.projectId + '/tickets/search?' + params.toString());
          if (!picker.open || seq !== this.worklogTicketSearchSeq) return;
          picker.items = res.items || [];
          picker.active = 0;
        } catch (e) {
          if (picker.open && seq === this.worklogTicketSearchSeq) {
            picker.items = [];
            picker.error = e.message || '工单搜索失败';
          }
        } finally {
          if (picker.open && seq === this.worklogTicketSearchSeq) picker.loading = false;
        }
      },
      worklogTicketMove(delta) {
        const picker = this.worklogTicketPicker;
        if (!picker.open || !picker.items.length) return;
        picker.active = (picker.active + delta + picker.items.length) % picker.items.length;
        this.$nextTick(() => {
          const el = document.querySelector('.wl-ticket-pop .wl-ticket-res.on');
          if (el) el.scrollIntoView({ block: 'nearest' });
        });
      },
      worklogTicketConfirm() {
        const picker = this.worklogTicketPicker;
        if (!picker.open) return;
        const item = picker.items[picker.active];
        if (item) this.worklogPickTicket(item);
      },
      worklogPickTicket(item) {
        const picker = this.worklogTicketPicker;
        const row = this.worklogForm.content[picker.row];
        if (!item || !row) return;
        row.ticket_id = item.id;
        row.ticket = item;
        this.worklogCloseTicketPicker();
        this.worklogFocusRow(picker.row);
      },
      worklogUnlinkTicket(index) {
        const row = this.worklogForm.content[index];
        if (!row || this.worklogFormReadOnly) return;
        row.ticket_id = null;
        row.ticket = null;
      },
      async worklogOpenTicket(ticketId) {
        if (!ticketId) return;
        if (this.worklogDrawerMode === 'edit' && !this.worklogFormReadOnly && this.worklogFormDirty) {
          const ok = await this.confirmDialog('还有未保存的内容', '查看工单会关闭当前编辑，未保存的内容将丢失，确定继续？', { danger: true, okText: '继续查看' });
          if (!ok) return;
        }
        try {
          const t = await this.api('/api/tickets/' + ticketId);
          this.worklogCloseDrawer();
          // 保持日志页作为背景，工单详情以抽屉覆盖打开，关闭后回到原日志
          this.openTicketDrawer(t);
        } catch (e) {
          this.toastMsg(e.message || '工单不可用', true);
        }
      },
      worklogLogHasTicket(log) {
        return !!(log && (log.content || []).some((line) => line && (line.ticket || line.ticket_id)));
      },
      async worklogUploadImages(files) {
        if (this.worklogFormReadOnly || this.worklogUploading) return;
        const room = MAX_IMAGES - (this.worklogForm.images || []).length;
        const list = Array.from(files || []).filter((f) => f && /^image\//.test(f.type)).slice(0, room);
        if (!list.length) return;
        this.worklogUploading += 1;
        try {
          for (let i = 0; i < list.length; i++) {
            const f = list[i];
            const ext = (f.type.split('/')[1] || 'png').replace('jpeg', 'jpg');
            const name = f.name && f.name !== 'image.png' ? f.name : 'paste-' + Date.now() + '-' + i + '.' + ext;
            const res = await this.api('/api/projects/' + this.projectId + '/worklogs/images?name=' + encodeURIComponent(name), { method: 'PUT', body: f });
            this.worklogForm.images.push(res.path);
          }
        } catch (e) {
          this.toastMsg(e.message || '图片上传失败', true);
        } finally {
          this.worklogUploading -= 1;
        }
      },
      worklogPickImages(e) {
        const files = Array.from(e.target.files || []);
        e.target.value = '';
        this.worklogUploadImages(files);
      },
      worklogPasteImages(e) {
        if (this.worklogDrawerMode !== 'edit' || this.worklogFormReadOnly) return;
        const items = Array.from((e.clipboardData && e.clipboardData.items) || []);
        const files = items.filter((i) => i.kind === 'file' && i.type.startsWith('image/')).map((i) => i.getAsFile()).filter(Boolean);
        if (!files.length) return;
        e.preventDefault();
        this.worklogUploadImages(files);
      },
      worklogDropImages(e) {
        this.worklogFileHover = false;
        if (this.worklogDrawerMode !== 'edit') return;
        this.worklogUploadImages(Array.from((e.dataTransfer && e.dataTransfer.files) || []));
      },
      worklogRemoveImage(index) {
        if (this.worklogFormReadOnly) return;
        this.worklogForm.images.splice(index, 1);
      },
      async worklogSave(next) {
        if (this.worklogSaving) return;
        const form = this.worklogForm;
        if (this.worklogFormReadOnly) { this.worklogFormError = '你没有这条日志的编辑权限'; return; }
        if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date || '')) { this.worklogFormError = '请选择日期'; return; }
        if (form.date > todayISO()) { this.worklogFormError = '日志日期不能晚于今天'; return; }
        const rows = (form.content || []).map(normalizeWorklogRow);
        const deletedLink = rows.find((row) => row.ticket_id && !row.ticket);
        if (deletedLink) { this.worklogFormError = '有工作项关联的工单已被删除，请先移除关联再保存'; return; }
        const content = rows.map((row) => ({
          text: String(row.text || '').trim().slice(0, 300),
          ticket_id: row.ticket_id || null,
        })).filter((row) => row.text || row.ticket_id);
        const images = (form.images || []).slice();
        if (!content.length && !images.length) { this.worklogFormError = '请至少填写一条工作内容或一张图片'; return; }
        this.worklogFormError = '';
        this.worklogSaving = true;
        try {
          await this.api('/api/projects/' + this.projectId + '/worklogs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: form.username, date: form.date, content, images }),
          });
          await this.loadWorklogs(true);
          this.toastMsg('已保存 ' + this.dn(form.username) + ' ' + this.worklogShortDate(form.date) + ' 的日志');
          if (next) {
            const target = this.worklogNextMissing;
            if (target) { this.worklogOpenEditor(target.username, form.date); return; }
          }
          this.worklogCloseDrawer();
        } catch (e) {
          this.worklogFormError = e.message || '保存失败';
        } finally {
          this.worklogSaving = false;
        }
      },
      async worklogDelete() {
        const existing = this.worklogExisting;
        if (!existing || this.worklogFormReadOnly) return;
        const ok = await this.confirmDialog('删除日志', '确定删除 ' + this.dn(existing.username) + ' ' + this.worklogShortDate(existing.date) + ' 的日志？图片会一并删除，此操作不可恢复。', { danger: true, okText: '删除' });
        if (!ok) return;
        try {
          await this.api('/api/projects/' + this.projectId + '/worklogs/' + existing.id, { method: 'DELETE' });
          this.worklogCloseDrawer();
          await this.loadWorklogs();
          this.toastMsg('日志已删除');
        } catch (e) { this.toastMsg(e.message, true); }
      },
      onWorklogEscape() {
        if (this.worklogTicketPicker.open) { this.worklogCloseTicketPicker(); return true; }
        if (this.worklogPeopleOpen) { this.worklogPeopleOpen = false; return true; }
        if (this.worklogPersonPickerOpen) { this.worklogPersonPickerOpen = false; return true; }
        if (this.worklogDrawerOpen) { this.worklogTryCloseDrawer(); return true; }
        return false;
      },
    },
  };
})();

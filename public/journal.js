/* 个人日志 mixin：时间轴 + Vditor WYSIWYG 编辑 */
window.JournalMixin = {
  data() {
    return {
      journalTab: 'mine',            // mine | shared | trash
      journalEntries: [],
      journalShared: [],
      journalTrash: [],
      journalLoading: false,
      journalSearch: '',
      journalSearchTimer: null,
      journalPage: 1,
      journalTotal: 0,
      journalEditorOpen: false,
      journalEditingId: null,        // null = 新建
      journalTitle: '',
      journalSharedDraft: [],
      journalSaving: false,
      journalPreviewing: null,       // 正在查看展开的条目 id
      journalEditor: null,           // Vditor 实例
      journalMembers: [],
      journalMembersProjectId: null,
      journalUploading: false,
    };
  },
  computed: {
    journalMemberCandidates() {
      return this.journalMembers.filter((u) => u !== this.user);
    },
  },
  methods: {
    async openJournal() {
      this.view = 'journal';
      this.notifOpen = false;
      if (this.ticketDrawer) this.closeTicketDrawer();
      this.closeScheduleDrawer && this.closeScheduleDrawer();
      if (!this.journalEntries.length && !this.journalLoading) await this.journalReload();
      this.journalEnsureMembers();
    },
    journalEnsureMembers() {
      if (!this.projectId || this.journalMembersProjectId === this.projectId) return;
      this.journalMembersProjectId = this.projectId;
      this.api('/api/projects/' + this.projectId + '/members').then((list) => {
        this.journalMembers = (Array.isArray(list) ? list : []).map((m) => m.username).filter(Boolean);
      }).catch(() => { this.journalMembers = []; });
    },
    async journalReload(keepTab = true) {
      if (!keepTab) this.journalTab = 'mine';
      this.journalLoading = true;
      try {
        if (this.journalTab === 'shared') {
          const res = await this.api('/api/journal/shared');
          this.journalShared = res.items || [];
        } else if (this.journalTab === 'trash') {
          const res = await this.api('/api/journal?include_deleted=1&page_size=100');
          this.journalTrash = (res.items || []).filter((e) => e.deleted_at);
        } else {
          const q = this.journalSearch.trim();
          const url = '/api/journal?page=' + this.journalPage + (q ? '&q=' + encodeURIComponent(q) : '');
          const res = await this.api(url);
          this.journalEntries = res.items || [];
          this.journalTotal = res.total || 0;
        }
      } catch (e) { this.toastMsg(e.message, true); }
      finally { this.journalLoading = false; }
    },
    journalSwitchTab(tab) {
      this.journalTab = tab;
      this.journalPage = 1;
      this.journalEditorOpen = false;
      this.journalDestroyEditor();
      this.journalReload();
    },
    journalDoSearch() {
      clearTimeout(this.journalSearchTimer);
      this.journalSearchTimer = setTimeout(() => { this.journalPage = 1; this.journalReload(); }, 300);
    },
    /* ---------- Vditor ---------- */
    journalMountEditor(initial) {
      this.$nextTick(() => {
        const el = document.getElementById('journal-editor');
        if (!el || typeof Vditor === 'undefined') return;
        if (this.journalEditor) { try { this.journalEditor.setValue(initial || ''); } catch {} return; }
        this.journalEditor = new Vditor(el, {
          cdn: '/vendor/vditor',
          mode: 'wysiwyg',
          lang: 'zh_CN',
          height: 260,
          placeholder: '记录点什么… 支持 / 唤起语法，Ctrl+V 粘贴截图',
          cache: { enable: false },
          value: initial || '',
          toolbar: ['headings', 'bold', 'italic', 'strike', '|', 'list', 'ordered-list', 'check', '|', 'table', 'code', 'quote', '|', 'undo', 'redo', '|', 'emoji', 'record', 'fullscreen'],
          after: () => { try { this.journalEditor.setValue(initial || ''); } catch {} },
          upload: {
            handler: (files) => {
              this.journalUploadFiles(files);
              return null; // 阻止默认上传
            },
          },
        });
      });
    },
    journalDestroyEditor() {
      if (this.journalEditor) { try { this.journalEditor.destroy(); } catch {} this.journalEditor = null; }
    },
    async journalUploadFiles(files) {
      if (!files || !files.length) return;
      if (!this.journalEditingId) {
        // 先落一条空记录才能传图
        try {
          const r = await this.api('/api/journal', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title: this.journalTitle, content: '' }) });
          this.journalEditingId = r.item.id;
          this.journalEntries.unshift(r.item);
        } catch (e) { this.toastMsg(e.message, true); return; }
      }
      for (const f of files) {
        if (!f.type.startsWith('image/')) { this.toastMsg('只支持图片：' + f.name, true); continue; }
        if (f.size > 15 * 1024 * 1024) { this.toastMsg('图片超过 15MB：' + f.name, true); continue; }
        this.journalUploading = true;
        try {
          const res = await fetch('/api/journal/' + this.journalEditingId + '/images?name=' + encodeURIComponent(f.name || 'paste.png'), {
            method: 'PUT', headers: { 'Content-Type': f.type || 'application/octet-stream' }, body: f, credentials: 'same-origin',
          });
          if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || '上传失败');
          const j = await res.json();
          try { this.journalEditor.insertValue('\n![](' + j.url + ')\n'); } catch {}
        } catch (e) { this.toastMsg(e.message, true); }
        finally { this.journalUploading = false; }
      }
    },
    journalPaste(e) {
      const items = Array.from(e.clipboardData?.items || []);
      const files = items.filter((i) => i.kind === 'file' && i.type.startsWith('image/')).map((i) => i.getAsFile()).filter(Boolean);
      if (!files.length || !this.journalEditorOpen) return;
      e.preventDefault();
      this.journalUploadFiles(files);
    },
    /* ---------- CRUD ---------- */
    async journalStartNew() {
      this.journalEditorOpen = true;
      this.journalEditingId = null;
      this.journalTitle = '';
      this.journalSharedDraft = [];
      this.journalMountEditor('');
    },
    async journalStartEdit(entry) {
      this.journalEditorOpen = true;
      this.journalEditingId = entry.id;
      this.journalTitle = entry.title;
      this.journalSharedDraft = [...(entry.shared_to || [])];
      this.journalMountEditor(entry.content);
      this.$nextTick(() => { document.getElementById('journal-editor')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
    },
    journalCancelEdit() {
      this.journalEditorOpen = false;
      this.journalEditingId = null;
      this.journalDestroyEditor();
    },
    async journalSave() {
      const content = this.journalEditor ? this.journalEditor.getValue() : '';
      if (!this.journalTitle.trim() && !content.trim()) { this.toastMsg('内容不能为空', true); return; }
      this.journalSaving = true;
      try {
        const body = { title: this.journalTitle, content, shared_to: this.journalSharedDraft };
        if (this.journalEditingId) {
          await this.api('/api/journal/' + this.journalEditingId, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
          this.toastMsg('已保存');
        } else {
          await this.api('/api/journal', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
          this.toastMsg('已记录');
        }
        this.journalEditorOpen = false;
        this.journalEditingId = null;
        this.journalDestroyEditor();
        await this.journalReload();
      } catch (e) { this.toastMsg(e.message, true); }
      finally { this.journalSaving = false; }
    },
    async journalTogglePin(entry) {
      try {
        await this.api('/api/journal/' + entry.id, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pinned: !entry.pinned }) });
        entry.pinned = !entry.pinned;
        this.journalEntries.sort((a, b) => (b.pinned - a.pinned) || (b.created_at > a.created_at ? 1 : -1));
      } catch (e) { this.toastMsg(e.message, true); }
    },
    toggleJournalShare(u) {
      const i = this.journalSharedDraft.indexOf(u);
      if (i >= 0) this.journalSharedDraft.splice(i, 1); else this.journalSharedDraft.push(u);
    },
    async journalTrashMove(entry) {
      try {
        await this.api('/api/journal/' + entry.id, { method: 'DELETE' });
        this.journalEntries = this.journalEntries.filter((x) => x.id !== entry.id);
        this.toastMsg('已移入回收站');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async journalRestore(entry) {
      try {
        await this.api('/api/journal/' + entry.id + '/restore', { method: 'POST' });
        this.journalTrash = this.journalTrash.filter((x) => x.id !== entry.id);
        this.toastMsg('已恢复');
      } catch (e) { this.toastMsg(e.message, true); }
    },
    async journalPurge(entry) {
      const ok = await this.confirmDialog('彻底删除', '彻底删除这条日志（含图片）？不可恢复。', { danger: true, okText: '彻底删除' });
      if (!ok) return;
      try {
        await this.api('/api/journal/' + entry.id + '/purge', { method: 'DELETE' });
        this.journalTrash = this.journalTrash.filter((x) => x.id !== entry.id);
      } catch (e) { this.toastMsg(e.message, true); }
    },
    /* ---------- 渲染 ---------- */
    async journalPreview(entry) {
      if (this.journalPreviewing === entry.id) { this.journalPreviewing = null; return; }
      this.journalPreviewing = entry.id;
      this.$nextTick(async () => {
        const el = document.getElementById('journal-preview-' + entry.id);
        if (el && typeof Vditor !== 'undefined') {
          try { Vditor.preview(el, entry.content || '（空）', { cdn: '/vendor/vditor', lang: 'zh_CN', mode: 'dark' }); } catch {}
        }
      });
    },
    journalDay(ts) { try { return new Date(ts).toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'short' }); } catch { return ts; } },
    journalTime(ts) { return this.timeText(ts); },
  },
};

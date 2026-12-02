window.UiCombo = {
  name: 'UiCombo',
  props: {
    modelValue: { type: String, default: '' },
    options: { type: Array, default: () => [] },
    placeholder: { type: String, default: '选择预设或直接输入' },
    disabled: { type: Boolean, default: false },
    size: { type: String, default: 'md' },
    maxHeight: { type: Number, default: 240 },
    menuMinWidth: { type: Number, default: 180 },
  },
  emits: ['update:modelValue', 'change'],
  data() {
    return { open: false, draft: this.modelValue == null ? '' : String(this.modelValue), menuStyle: {}, activeIndex: -1, typing: false };
  },
  computed: {
    items() {
      return (this.options || []).map((o) => {
        if (o && typeof o === 'object' && !Array.isArray(o)) {
          return { value: String(o.value == null ? '' : o.value), label: String(o.label == null ? o.value : o.label), desc: String(o.desc || '') };
        }
        return { value: String(o == null ? '' : o), label: String(o == null ? '' : o), desc: '' };
      }).filter((o) => o.value);
    },
    filtered() {
      if (!this.typing) return this.items;
      const q = this.draft.trim().toLowerCase();
      if (!q) return this.items;
      return this.items.filter((o) => o.label.toLowerCase().includes(q));
    },
    isFreeValue() {
      const v = this.draft.trim();
      return !!v && !this.items.some((o) => o.value === v);
    },
  },
  watch: {
    modelValue(v) { this.draft = v == null ? '' : String(v); },
  },
  methods: {
    toggle() {
      if (this.disabled) return;
      this.open ? this.close() : this.openMenu(true);
    },
    openMenu(focusInput = false) {
      if (this.disabled) return;
      this.open = true;
      this.typing = false;
      this.activeIndex = this.filtered.findIndex((o) => o.value === this.draft);
      this.$nextTick(() => {
        this.position();
        window.addEventListener('scroll', this.position, true);
        window.addEventListener('resize', this.position);
        document.addEventListener('mousedown', this.onDocDown, true);
        if (focusInput && this.$refs.input) this.$refs.input.focus();
      });
    },
    close() {
      if (!this.open) return;
      this.open = false;
      this.typing = false;
      window.removeEventListener('scroll', this.position, true);
      window.removeEventListener('resize', this.position);
      document.removeEventListener('mousedown', this.onDocDown, true);
    },
    position() {
      const box = this.$refs.box;
      if (!box) return;
      const r = box.getBoundingClientRect();
      const width = Math.max(r.width, this.menuMinWidth);
      const estimated = Math.min(this.maxHeight, (this.filtered.length + (this.isFreeValue ? 1 : 0) + 1) * 34 + 14);
      let top = r.bottom + 6;
      if (top + estimated > window.innerHeight - 8 && r.top - estimated - 6 > 8) top = r.top - estimated - 6;
      const left = Math.max(8, Math.min(r.left, window.innerWidth - width - 10));
      this.menuStyle = {
        position: 'fixed',
        top: Math.round(top) + 'px',
        left: Math.round(left) + 'px',
        width: Math.round(width) + 'px',
        maxHeight: Math.min(this.maxHeight, window.innerHeight - 16) + 'px',
      };
    },
    onFocus() {
      if (this.disabled) return;
      if (!this.open) this.openMenu(false);
    },
    onInput(e) {
      this.draft = e.target.value;
      this.typing = true;
      this.activeIndex = 0;
      this.$emit('update:modelValue', this.draft);
      this.$emit('change', this.draft);
      if (!this.open) this.openMenu(false); else this.$nextTick(this.position);
    },
    onKeydown(e) {
      if (e.key === 'Escape') {
        if (this.open) { e.preventDefault(); this.close(); }
        return;
      }
      if (!this.open) {
        if ((e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter') && !this.disabled) {
          e.preventDefault();
          this.openMenu(false);
        }
        return;
      }
      if (e.key === 'ArrowDown') { e.preventDefault(); this.moveActive(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); this.moveActive(-1); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        const item = this.filtered[this.activeIndex];
        if (item) this.pick(item);
        else this.commit();
      }
    },
    moveActive(dir) {
      if (!this.filtered.length) return;
      let i = this.activeIndex;
      for (let n = 0; n < this.filtered.length; n++) {
        i = (i + dir + this.filtered.length) % this.filtered.length;
        this.activeIndex = i;
        break;
      }
      this.$nextTick(() => {
        const menu = this.$refs.menu;
        const el = menu && menu.querySelectorAll('.uicombo-option')[this.activeIndex];
        if (el) el.scrollIntoView({ block: 'nearest' });
      });
    },
    pick(item) {
      if (!item) return;
      this.draft = item.value;
      this.$emit('update:modelValue', this.draft);
      this.$emit('change', this.draft);
      this.close();
      this.$nextTick(() => { if (this.$refs.input) this.$refs.input.focus(); });
    },
    commit() {
      this.$emit('update:modelValue', this.draft);
      this.$emit('change', this.draft);
      this.close();
    },
    onDocDown(e) {
      if (this.$el.contains(e.target)) return;
      if (this.$refs.menu && this.$refs.menu.contains(e.target)) return;
      this.close();
    },
  },
  beforeUnmount() { this.close(); },
  template: `
    <div class="uicombo" :class="[size, { open, disabled }]">
      <div ref="box" class="uicombo-box">
        <input ref="input" class="uicombo-input" :value="draft" :placeholder="placeholder" :disabled="disabled"
          autocomplete="off" @focus="onFocus" @input="onInput" @keydown="onKeydown">
        <button v-if="!disabled" type="button" class="uicombo-toggle" tabindex="-1" aria-label="展开预设值" @mousedown.prevent @click.stop="toggle">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 10l5 5 5-5"/></svg>
        </button>
      </div>
      <teleport to="body">
        <transition name="uiselect-pop">
          <div v-if="open" ref="menu" class="uicombo-menu" :style="menuStyle" @mousedown.stop>
            <button v-for="(item, i) in filtered" :key="item.value + '-' + i" type="button"
              class="uicombo-option" :class="{ active: i === activeIndex, selected: item.value === draft }"
              @mousedown.prevent="pick(item)" @mouseenter="activeIndex = i">
              <span class="uicombo-opt-text">
                <span class="uicombo-opt-label">{{ item.label }}</span>
                <span v-if="item.desc" class="uicombo-opt-desc">{{ item.desc }}</span>
              </span>
              <svg v-if="item.value === draft" class="uicombo-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12.5l4.2 4.2L19 7"/></svg>
            </button>
            <button v-if="isFreeValue" type="button" class="uicombo-free" @mousedown.prevent="commit">
              使用输入值「<b>{{ draft.trim() }}</b>」
            </button>
            <div v-if="!filtered.length && !isFreeValue" class="uicombo-empty">没有匹配的预设，直接输入即可</div>
          </div>
        </transition>
      </teleport>
    </div>
  `,
};

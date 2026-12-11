window.UiSelect = {
  name: 'UiSelect',
  props: {
    modelValue: { default: undefined },
    options: { type: Array, default: () => [] },
    placeholder: { type: String, default: '请选择' },
    disabled: { type: Boolean, default: false },
    size: { type: String, default: 'md' },
    maxHeight: { type: Number, default: 300 },
    menuMinWidth: { type: Number, default: 172 },
  },
  emits: ['update:modelValue', 'change', 'open'],
  data() {
    return { open: false, menuStyle: {}, activeIndex: -1 };
  },
  computed: {
    items() {
      return (this.options || []).map((o) => {
        if (o && typeof o === 'object' && !Array.isArray(o)) {
          return {
            value: o.value,
            label: o.label == null ? String(o.value) : String(o.label),
            desc: o.desc || '',
            color: o.color || '',
            dotColor: o.dotColor || o.color || '',
            disabled: !!o.disabled,
          };
        }
        return {
          value: o,
          label: o == null || o === '' ? this.placeholder : String(o),
          desc: '',
          color: '',
          dotColor: '',
          disabled: false,
        };
      });
    },
    selected() {
      return this.items.find((o) => Object.is(o.value, this.modelValue)) || null;
    },
    display() {
      return this.selected ? this.selected.label : this.placeholder;
    },
  },
  methods: {
    isSelected(item) {
      return Object.is(item.value, this.modelValue);
    },
    toggle() {
      if (this.disabled) return;
      this.open ? this.close() : this.openMenu();
    },
    openMenu() {
      if (this.disabled || !this.items.length) return;
      this.open = true;
      this.$emit('open');
      this.activeIndex = Math.max(0, this.items.findIndex((o) => Object.is(o.value, this.modelValue)));
      this.$nextTick(() => {
        this.position();
        window.addEventListener('scroll', this.position, true);
        window.addEventListener('resize', this.position);
        document.addEventListener('mousedown', this.onDocDown, true);
        document.addEventListener('keydown', this.onDocKey, true);
      });
    },
    close() {
      if (!this.open) return;
      this.open = false;
      this.$el.classList.remove('menu-above');
      window.removeEventListener('scroll', this.position, true);
      window.removeEventListener('resize', this.position);
      document.removeEventListener('mousedown', this.onDocDown, true);
      document.removeEventListener('keydown', this.onDocKey, true);
    },
    position() {
      const trigger = this.$refs.trigger;
      if (!trigger) return;
      const r = trigger.getBoundingClientRect();
      const width = Math.max(r.width, this.menuMinWidth);
      const estimated = Math.min(this.maxHeight, this.items.length * 34 + 14);
      let top = r.bottom + 6;
      if (top + estimated > window.innerHeight - 8 && r.top - estimated - 6 > 8) top = r.top - estimated - 6;
      const left = Math.max(8, Math.min(r.left, window.innerWidth - width - 10));
      const placedTop = Math.round(top);
      const placedLeft = Math.round(left);
      this.menuStyle = {
        position: 'fixed',
        top: placedTop + 'px',
        left: placedLeft + 'px',
        width: Math.round(width) + 'px',
        maxHeight: Math.min(this.maxHeight, window.innerHeight - 16) + 'px',
        '--lg-ox': Math.round(r.left + r.width / 2 - placedLeft) + 'px',
        '--lg-oy': Math.round(r.top + r.height / 2 - placedTop) + 'px',
      };
      this.$el.classList.toggle('menu-above', placedTop < r.top);
    },
    pick(item) {
      if (!item || item.disabled) return;
      this.$emit('update:modelValue', item.value);
      if (!Object.is(item.value, this.modelValue)) this.$emit('change', item.value);
      this.close();
      this.$nextTick(() => this.$refs.trigger && this.$refs.trigger.focus());
    },
    onDocDown(e) {
      if (this.$el.contains(e.target)) return;
      if (this.$refs.menu && this.$refs.menu.contains(e.target)) return;
      this.close();
    },
    moveActive(dir) {
      if (!this.items.length) return;
      let i = this.activeIndex;
      for (let n = 0; n < this.items.length; n++) {
        i = (i + dir + this.items.length) % this.items.length;
        if (!this.items[i].disabled) { this.activeIndex = i; break; }
      }
      this.$nextTick(() => {
        const menu = this.$refs.menu;
        const el = menu && menu.querySelectorAll('.uiselect-option')[this.activeIndex];
        if (el) el.scrollIntoView({ block: 'nearest' });
      });
    },
    onDocKey(e) {
      if (this.$refs.trigger && this.$refs.trigger.contains(e.target)) return;
      this.onKey(e);
    },
    onKey(e) {
      if (e.key === 'Escape') {
        if (this.open) {
          e.preventDefault();
          this.close();
          this.$nextTick(() => this.$refs.trigger && this.$refs.trigger.focus());
        }
        return;
      }
      if (!this.open) {
        if ((e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') && document.activeElement === this.$refs.trigger) {
          e.preventDefault();
          this.openMenu();
        }
        return;
      }
      if (e.key === 'ArrowDown') { e.preventDefault(); this.moveActive(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); this.moveActive(-1); }
      else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const item = this.items[this.activeIndex];
        if (item && !item.disabled) this.pick(item);
      }
    },
  },
  beforeUnmount() { this.close(); },
  template: `
    <div class="uiselect" :class="[size, { open, disabled }]">
      <button ref="trigger" type="button" class="uiselect-trigger" :class="{ placeholder: !selected }"
        :disabled="disabled" role="combobox" aria-haspopup="listbox" :aria-expanded="open"
        @click.stop="toggle" @keydown="onKey">
        <span v-if="selected && (selected.dotColor || selected.color)" class="uiselect-dot" :style="{ background: selected.dotColor || selected.color, boxShadow: '0 0 8px ' + (selected.dotColor || selected.color) }"></span>
        <span class="uiselect-label" :style="selected && selected.color ? { color: selected.color } : null">{{ display }}</span>
        <svg class="uiselect-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 10l5 5 5-5"/></svg>
      </button>
      <teleport to="body">
        <transition name="uiselect-pop">
          <div v-if="open" ref="menu" class="uiselect-menu lg-morph" :style="menuStyle" role="listbox" @mousedown.stop>
            <button v-for="(item, i) in items" :key="String(item.value) + '-' + i" type="button"
              class="uiselect-option" :class="{ active: i === activeIndex, selected: isSelected(item), disabled: item.disabled }"
              :style="{ '--glass-i': i }" :disabled="item.disabled" role="option" :aria-selected="isSelected(item)"
              @click.stop="pick(item)" @mouseenter="activeIndex = i">
              <span v-if="item.dotColor || item.color" class="uiselect-dot" :style="{ background: item.dotColor || item.color, boxShadow: '0 0 8px ' + (item.dotColor || item.color) }"></span>
              <span class="uiselect-opt-text">
                <span class="uiselect-opt-label">{{ item.label }}</span>
                <span v-if="item.desc" class="uiselect-opt-desc">{{ item.desc }}</span>
              </span>
              <svg v-if="isSelected(item)" class="uiselect-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12.5l4.2 4.2L19 7"/></svg>
            </button>
            <div v-if="!items.length" class="uiselect-empty">没有可选项</div>
          </div>
        </transition>
      </teleport>
    </div>
  `,
};

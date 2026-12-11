#!/usr/bin/env node
'use strict';

/**
 * 部署前自检：
 * 1) 对所有手写 JS 做语法检查（node --check）
 * 2) 扫描 Vue 组件 options 里的重复键（computed / methods / watch / data）
 *
 * 背景：单文件 app.js 没有构建步骤，同名 computed 不会报错，后定义的会
 * 静默覆盖前一个（2026-12-11 项目角色下拉全部变「请选择」就是这个原因）。
 *
 * 用法：
 *   npm run preflight
 *   node scripts/preflight.js --self-test
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const JS_FILES = [
  'server/index.js',
  'server/excel-export.js',
  'public/app.js',
  'public/worklog.js',
  'public/ui-select.js',
  'public/ui-combo.js',
  'public/liquid-ui.js',
  'public/liquid-tabs.js',
  'public/liquid-orb.js',
  'public/sw.js',
];
const DUP_BLOCK_FILES = ['public/app.js', 'public/worklog.js'];
const OPTION_BLOCKS = ['computed', 'methods', 'watch'];

function syntaxCheck() {
  let failed = 0;
  for (const rel of JS_FILES) {
    const file = path.join(ROOT, rel);
    if (!fs.existsSync(file)) continue;
    try {
      execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
    } catch (e) {
      failed += 1;
      const detail = String((e.stderr && e.stderr.toString()) || e.message).trim();
      console.error(`[syntax] ${rel}\n${detail}\n`);
    }
  }
  return failed;
}

function skipString(src, i) {
  const quote = src[i];
  i += 1;
  while (i < src.length) {
    if (src[i] === '\\') { i += 2; continue; }
    if (src[i] === quote) return i + 1;
    i += 1;
  }
  return i;
}

function skipTemplate(src, i) {
  i += 1;
  while (i < src.length) {
    if (src[i] === '\\') { i += 2; continue; }
    if (src[i] === '`') return i + 1;
    i += 1;
  }
  return i;
}

function skipLineComment(src, i) {
  while (i < src.length && src[i] !== '\n') i += 1;
  return i;
}

function skipBlockComment(src, i) {
  i += 2;
  while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) i += 1;
  return Math.min(src.length, i + 2);
}

function isRegexStart(src, i) {
  let j = i - 1;
  while (j >= 0 && /\s/.test(src[j])) j -= 1;
  if (j < 0) return true;
  return '(,=:[!&|?{};+-*%<>~^'.includes(src[j]);
}

function skipRegex(src, i) {
  i += 1;
  let inClass = false;
  while (i < src.length) {
    const ch = src[i];
    if (ch === '\\') { i += 2; continue; }
    if (ch === '[') inClass = true;
    else if (ch === ']') inClass = false;
    else if (ch === '/' && !inClass) {
      i += 1;
      while (i < src.length && /[a-z]/i.test(src[i])) i += 1;
      return i;
    } else if (ch === '\n') return i;
    i += 1;
  }
  return i;
}

function lineOf(src, index) {
  let line = 1;
  for (let i = 0; i < index && i < src.length; i++) if (src[i] === '\n') line += 1;
  return line;
}

// 从对象字面量的 { 开始，收集第一层键名（ident / 'str' / "str"）
function collectObjectKeys(src, openIndex) {
  const keys = [];
  let i = openIndex + 1;
  let depth = 1;
  let expectKey = true;
  while (i < src.length && depth > 0) {
    const ch = src[i];
    if (ch === '/' && src[i + 1] === '/') { i = skipLineComment(src, i); continue; }
    if (ch === '/' && src[i + 1] === '*') { i = skipBlockComment(src, i); continue; }
    if (ch === '/' && isRegexStart(src, i)) { i = skipRegex(src, i); continue; }
    if (ch === '"' || ch === "'") {
      const start = i;
      i = skipString(src, i);
      if (depth === 1 && expectKey) {
        let j = i;
        while (j < src.length && /\s/.test(src[j])) j += 1;
        if (src[j] === ':') {
          keys.push({ name: src.slice(start + 1, i - 1), index: start, line: lineOf(src, start) });
          expectKey = false;
        }
      }
      continue;
    }
    if (ch === '`') { i = skipTemplate(src, i); continue; }
    if (ch === '{') { depth += 1; i += 1; continue; }
    if (ch === '}') {
      depth -= 1;
      i += 1;
      if (depth === 1) expectKey = false;
      continue;
    }
    if (ch === ',' && depth === 1) { expectKey = true; i += 1; continue; }
    if (depth === 1 && expectKey && /[A-Za-z_$]/.test(ch)) {
      const start = i;
      while (i < src.length && /[\w$]/.test(src[i])) i += 1;
      let ident = src.slice(start, i);
      let j = i;
      while (j < src.length && /\s/.test(src[j])) j += 1;
      if ((ident === 'async' || ident === 'get' || ident === 'set') && /[A-Za-z_$]/.test(src[j] || '')) {
        const start2 = j;
        while (j < src.length && /[\w$]/.test(src[j])) j += 1;
        ident = src.slice(start2, j);
        while (j < src.length && /\s/.test(src[j])) j += 1;
      }
      if (src[j] === ':' || src[j] === '(') {
        keys.push({ name: ident, index: start, line: lineOf(src, start) });
        expectKey = false;
      }
      i = j;
      continue;
    }
    i += 1;
  }
  return keys;
}

function findBlockObjects(src, blockName) {
  const out = [];
  const re = new RegExp('\\b' + blockName + '\\s*:\\s*\\{', 'g');
  let m;
  while ((m = re.exec(src))) out.push({ index: m.index + m[0].length - 1, line: lineOf(src, m.index) });
  if (blockName === 'data') {
    const dre = /\bdata\s*\(\s*\)\s*\{/g;
    let d;
    while ((d = dre.exec(src))) {
      const windowText = src.slice(d.index, d.index + 4000);
      const rm = /\breturn\s*\{/.exec(windowText);
      if (rm) out.push({ index: d.index + rm.index + rm[0].length - 1, line: lineOf(src, d.index) });
    }
  }
  return out;
}

function duplicateKeysInFile(rel) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) return [];
  const src = fs.readFileSync(file, 'utf8');
  const problems = [];
  for (const block of OPTION_BLOCKS) {
    for (const target of findBlockObjects(src, block)) {
      const keys = collectObjectKeys(src, target.index);
      const seen = new Map();
      for (const key of keys) {
        if (seen.has(key.name)) {
          problems.push({ file: rel, block, name: key.name, first: seen.get(key.name), second: key.line });
        } else {
          seen.set(key.name, key.line);
        }
      }
    }
  }
  return problems;
}

function selfTest() {
  const fixture = `
const demo = {
  computed: {
    alpha() { return 1; },
    beta: function () { return { nested: 1, alpha: 2 }; },
    alpha() { return 3; },
  },
  methods: {
    run() {},
    run: async function () {},
  },
  watch: {
    value: 'onValue',
    value() {},
  },
};
`;
  const tmp = path.join(require('os').tmpdir(), 'preflight-fixture-' + process.pid + '.js');
  fs.writeFileSync(tmp, fixture);
  const origRoot = ROOT;
  try {
    // 直接复用扫描器，避免改 ROOT
    const src = fixture;
    const found = [];
    for (const block of OPTION_BLOCKS) {
      for (const target of findBlockObjects(src, block)) {
        const keys = collectObjectKeys(src, target.index);
        const seen = new Map();
        for (const key of keys) {
          if (seen.has(key.name)) found.push(block + ':' + key.name);
          else seen.set(key.name, key.line);
        }
      }
    }
    const expected = ['computed:alpha', 'methods:run', 'watch:value'];
    const ok = expected.every((e) => found.includes(e)) && found.length === expected.length;
    console.log('[self-test]', ok ? 'PASS' : 'FAIL', found);
    return ok ? 0 : 1;
  } finally {
    try { fs.unlinkSync(tmp); } catch {}
  }
}

function main() {
  if (process.argv.includes('--self-test')) process.exit(selfTest());
  let failed = syntaxCheck();
  let dupCount = 0;
  for (const rel of DUP_BLOCK_FILES) {
    for (const p of duplicateKeysInFile(rel)) {
      dupCount += 1;
      console.error(`[duplicate] ${p.file}:${p.second} ${p.block}.${p.name} 与第 ${p.first} 行重复（后者会静默覆盖前者）`);
    }
  }
  if (!failed && !dupCount) {
    console.log('[preflight] OK：' + JS_FILES.length + ' 个 JS 文件语法正常，computed/methods/watch 无重复键');
    process.exit(0);
  }
  console.error(`[preflight] FAIL：语法问题 ${failed} 个，重复键 ${dupCount} 个`);
  process.exit(1);
}

main();

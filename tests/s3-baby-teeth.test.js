'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const HERE = fs.existsSync(path.join(__dirname, 'widgets.js'))
  ? __dirname
  : path.join(__dirname, '..', 'lessons', 's3-baby-teeth');

function loadLessonAndWidget() {
  const lessons = {};
  const widgets = {};
  const KL = {
    registerLesson(obj) { lessons[obj.id] = obj; },
    registerWidget(id, fn) { widgets[id] = fn; },
    svg: {
      t(x, y, vi, en, opts) {
        const o = opts || {};
        const a = o.anchor ? ` text-anchor="${o.anchor}"` : ' text-anchor="middle"';
        const s = o.size ? ` font-size="${o.size}"` : '';
        const w = o.weight ? ` font-weight="${o.weight}"` : '';
        const f = o.fill ? ` fill="${o.fill}"` : '';
        return `<text class="vi" x="${x}" y="${y}"${a}${s}${w}${f}>${vi}</text><text class="en" x="${x}" y="${y}"${a}${s}${w}${f}>${en}</text>`;
      }
    }
  };
  const ctx = vm.createContext({ KL, window: undefined, globalThis: undefined });
  ctx.globalThis = ctx;
  vm.runInContext(fs.readFileSync(path.join(HERE, 'widgets.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(HERE, 'lesson.js'), 'utf8'), ctx);
  return { lesson: lessons['s3-baby-teeth'], widget: widgets['s3-baby-teeth/dental-arch'] };
}

function collectStrings(obj, out) {
  if (typeof obj === 'string') { out.push(obj); return; }
  if (Array.isArray(obj)) { obj.forEach((v) => collectStrings(v, out)); return; }
  if (obj && typeof obj === 'object') {
    Object.keys(obj).forEach((k) => {
      if (k === 'url') return;
      collectStrings(obj[k], out);
    });
  }
}

function assertMinFontSize(svg, minSize, label) {
  const re = /font-size="([0-9.]+)"/g;
  let m;
  while ((m = re.exec(svg)) !== null) {
    const fsVal = parseFloat(m[1]);
    assert.ok(fsVal >= minSize, `${label}: font-size ${fsVal} < ${minSize}`);
  }
}

function assertLabelsFitRects(svg, label) {
  const rects = [];
  const rectRe = /<rect\b([^>]*)\/?>/g;
  let m;
  while ((m = rectRe.exec(svg)) !== null) {
    const attrs = m[1];
    const get = (name) => {
      const mm = attrs.match(new RegExp(name + '="([^"]+)"'));
      return mm ? parseFloat(mm[1]) : NaN;
    };
    const x = get('x'), y = get('y'), w = get('width'), h = get('height');
    if (!Number.isNaN(x) && !Number.isNaN(y) && !Number.isNaN(w) && !Number.isNaN(h)) {
      rects.push({ x, y, w, h });
    }
  }
  const textRe = /<text\b([^>]*)>([^<]*)<\/text>/g;
  while ((m = textRe.exec(svg)) !== null) {
    const attrs = m[1];
    const content = m[2].trim();
    if (!content) continue;
    const get = (name) => {
      const mm = attrs.match(new RegExp(name + '="([^"]+)"'));
      return mm ? parseFloat(mm[1]) : NaN;
    };
    const x = get('x'), y = get('y');
    const size = get('font-size') || 18;
    const containing = rects
      .filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)
      .sort((a, b) => a.w * a.h - b.w * b.h);
    if (containing.length > 0) {
      const box = containing[0];
      const est = content.length * 0.55 * size;
      assert.ok(
        est <= box.w - 12,
        `${label}: text "${content}" (est ${est.toFixed(1)}px) too wide for box ${box.w}px`
      );
    }
  }
}

test('s3-baby-teeth: widget model constants and predict-replace task (Rule 74)', () => {
  const { widget } = loadLessonAndWidget();
  const M = widget.model;
  assert.equal(M.QUADRANTS, 4);
  assert.equal(M.BABY_PER_Q, 5);
  assert.equal(M.ADULT_PER_Q, 8);
  assert.equal(M.BABY_TOTAL, 20);
  assert.equal(M.ADULT_TOTAL, 32);
  assert.equal(M.REPLACED_TOTAL, 20);
  assert.equal(M.EXTRA_TOTAL, 12);
  assert.equal(M.check('predict-replace', 20), true);
  assert.equal(M.check('predict-replace', 32), false);

  const baby = M.countSlots(M.makeInitialSlots('baby'));
  assert.equal(baby.total, 20);
  assert.deepEqual(Array.from(baby.perQuadrant), [5, 5, 5, 5]);

  const adult = M.countSlots(M.makeInitialSlots('adult'));
  assert.equal(adult.total, 32);
  assert.equal(adult.replaced, 20);
  assert.equal(adult.extra, 12);
  assert.deepEqual(Array.from(adult.perQuadrant), [8, 8, 8, 8]);
});

test('s3-baby-teeth: recompute all numeric answers independently', () => {
  const { lesson } = loadLessonAndWidget();
  assert.equal(lesson.steps.hook.answer, 1);

  const prac = lesson.steps.practice.questions;
  // p2: 20 + 4 = 24
  assert.equal(prac[1].answer, 20 + 4);
  // p4: 3*5 + 3 = 18 -> option 0 correct
  assert.equal(3 * 5 + 3, 18);
  assert.equal(prac[3].options[0].correct, true);
  // p6: tooth in two rows -> see a dentist (option 1)
  assert.equal(prac[5].options.findIndex((o) => o.correct), 1);
});

test('s3-baby-teeth: Grade 3 Rule 43 (no %, decimals, >=, <=)', () => {
  const { lesson } = loadLessonAndWidget();
  const texts = [];
  collectStrings(lesson, texts);
  const wSrc = fs.readFileSync(path.join(HERE, 'widgets.js'), 'utf8');
  const all = texts.map((s) => s.replace(/<[^>]+>/g, ' ')).join('\n');

  assert.doesNotMatch(all, /%/, 'Grade 3 lesson must not contain %');
  assert.doesNotMatch(all, /[≥≤]/, 'Grade 3 lesson must not contain >= or <=');
  assert.doesNotMatch(all, /\d+[,.]\d+/, 'Grade 3 lesson must not contain decimals');
  assert.doesNotMatch(wSrc, /[≥≤%]/, 'Grade 3 widget must not contain %, >=, <=');
});

test('s3-baby-teeth: Rule 21/76 font-size >= 18, Rule 73 box fit, Rule 46 accessibility', () => {
  const { lesson } = loadLessonAndWidget();
  const figs = [
    ['hook', lesson.steps.hook.figure.svg],
    ['why-0', lesson.steps.why.blocks[0].items[0].svg],
    ['why-1', lesson.steps.why.blocks[0].items[1].svg],
    ['p4-connect', lesson.steps.practice.questions[3].figure.svg],
    ['summary', lesson.steps.summary.figure.svg],
    ...lesson.steps.summary.keyPoints.map((kp, i) => ['kp-' + i, kp.svg])
  ];
  for (const [name, svg] of figs) {
    assertMinFontSize(svg, 18, name);
    assertLabelsFitRects(svg, name);
  }
  assert.doesNotMatch(lesson.steps.why.blocks[0].items[1].svg, /thêm 12|12 extra/i, 'figCompareSets must not leak +12');

  const wSrc = fs.readFileSync(path.join(HERE, 'widgets.js'), 'utf8');
  assert.match(wSrc, /role:\s*'group'/, 'Widget outer SVG must use role="group"');
  assert.match(wSrc, /role:\s*'button'/, 'Clickable teeth must have role="button"');
  assert.match(wSrc, /tabindex:\s*'0'/, 'Clickable teeth must have tabindex="0"');
  assert.match(wSrc, /keydown/, 'Clickable teeth must handle Enter/Space via keydown');
});

function renderWidgetSvgRule77() {
  function mkEl(tag, attrs, children) {
    const node = { tag, attrs: Object.assign({}, attrs || {}), children: [], appendChild(c) { this.children.push(c); return c; }, addEventListener() {} };
    (children || []).forEach((c) => node.appendChild(c));
    return node;
  }
  const widgets = {};
  const KL = {
    registerLesson() {},
    registerWidget(id, fn) { widgets[id] = fn; },
    ui: { h: mkEl, bi: (o, t) => mkEl(t || "span", { text: o.vi }), clear: (el) => { el.children.length = 0; } },
    svg: { el: (tag, attrs) => mkEl(tag, attrs) }
  };
  const ctx = vm.createContext({ KL, window: undefined, globalThis: undefined });
  ctx.globalThis = ctx;
  vm.runInContext(fs.readFileSync(path.join(HERE, "widgets.js"), "utf8"), ctx);
  const host = mkEl("div");
  widgets["s3-baby-teeth/dental-arch"](host, {});
  function findSvg(n) {
    if (!n) return null;
    if (n.tag === "svg") return n;
    for (const c of n.children || []) { const r = findSvg(c); if (r) return r; }
    return null;
  }
  function toStr(n) {
    const a = Object.entries(n.attrs || {}).filter(([k]) => k !== "text").map(([k, v]) => ` ${k}="${v}"`).join("");
    const txt = n.attrs && n.attrs.text != null ? String(n.attrs.text) : "";
    const inner = (n.children || []).map(toStr).join("");
    return `<${n.tag}${a}>${txt}${inner}</${n.tag}>`;
  }
  return toStr(findSvg(host));
}

function assertPhoneFontScale(svg, label) {
  const vb = svg.match(/viewBox="0 0 ([0-9.]+) [0-9.]+"/);
  assert.ok(vb, `${label}: missing viewBox`);
  const vbW = parseFloat(vb[1]);
  const re = /font-size="([0-9.]+)"/g;
  let m, count = 0;
  while ((m = re.exec(svg)) !== null) {
    count++;
    const sz = parseFloat(m[1]);
    const eff = (sz * 340) / vbW;
    assert.ok(eff >= 17.5, `${label}: ${sz}*340/${vbW} = ${eff.toFixed(2)} < 17.5 (Rule 77)`);
  }
  assert.ok(count > 0, `${label}: expected text labels`);
}

test("s3-baby-teeth: Rule 77 phone font scale (size * 340 / viewBox >= 17.5) for Why figures and widget SVG", () => {
  const { lesson } = loadLessonAndWidget();
  lesson.steps.why.blocks[0].items.forEach((it, i) => assertPhoneFontScale(it.svg, "why-" + i));
  assertPhoneFontScale(renderWidgetSvgRule77(), "widget");
});

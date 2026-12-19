'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const HERE = fs.existsSync(path.join(__dirname, 'widgets.js'))
  ? __dirname
  : path.join(__dirname, '..', 'lessons', 'p8-bath-mix');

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
  return { lesson: lessons['p8-bath-mix'], widget: widgets['p8-bath-mix/bath-mixer'] };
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

test('p8-bath-mix: widget model constants, ladle step, and heat balance (Rule 74)', () => {
  const { widget } = loadLessonAndWidget();
  const M = widget.model;
  assert.equal(M.T_COLD, 25);
  assert.equal(M.T_HOT, 100);
  assert.equal(M.V_COLD_DEFAULT, 10);
  assert.equal(M.LADLE_STEP, 0.5);

  const mHook = M.requiredHot(10, 25, 100, 37);
  assert.ok(Math.abs(mHook - 120 / 63) < 1e-9);
  assert.equal(mHook.toFixed(1), '1.9');

  const tIdeal = M.mixTemp(10, 25, 1.9, 100, false);
  const tLoss = M.mixTemp(10, 25, 1.9, 100, true);
  assert.ok(Math.abs(tIdeal - 37.0) < 0.05);
  assert.ok(tLoss < tIdeal, 'Tub heat loss must make real bath cooler than ideal');
});

test('p8-bath-mix: recompute all numeric answers independently', () => {
  const { lesson, widget } = loadLessonAndWidget();
  const M = widget.model;
  assert.equal(lesson.steps.hook.answer, 2);

  const prac = lesson.steps.practice.questions;
  // p2: 2 L at 100 C + 8 L at 25 C = 40 C
  assert.equal(M.mixTemp(8, 25, 2, 100, false), 40);
  assert.equal(prac[1].answer, 40);

  // p4 (connect): 6 L at 20 C + 2 L at 60 C = 30 C -> option 0 correct
  assert.equal(M.mixTemp(6, 20, 2, 60, false), 30);
  assert.equal(prac[3].options[0].correct, true);

  // p5: 12 L at 22 C + m L at 97 C -> 37 C => m = 3 L
  assert.equal(M.requiredHot(12, 22, 97, 37), 3);
  assert.equal(prac[4].answer, 3);

  // p6: 2 L at 100 C + 10 L at 25 C = 37.5 C; measured 36.5 C, a 1 C loss
  assert.equal(M.mixTemp(10, 25, 2, 100, false), 37.5);
});

test('p8-bath-mix: Rule 21/76 font-size >= 18, Rule 73 box fit, Rule 52 no-leak in figConnect', () => {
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

  const svg = lesson.steps.practice.questions[3].figure.svg;
  assert.match(svg, /cx="60"/);
  assert.match(svg, /cx="480"/);
  assert.doesNotMatch(svg, /cx="165"/, 'figConnect must not leak the 30 C answer with a dot');
  assert.match(svg, /x="210"[^>]*>t = \?</, 't = ? sits away from the midpoint (not hinting the 40 °C average)');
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
  widgets["p8-bath-mix/bath-mixer"](host, {});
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

test("p8-bath-mix: Rule 77 phone font scale (size * 340 / viewBox >= 17.5) for Why figures and widget SVG", () => {
  const { lesson } = loadLessonAndWidget();
  lesson.steps.why.blocks[0].items.forEach((it, i) => assertPhoneFontScale(it.svg, "why-" + i));
  assertPhoneFontScale(renderWidgetSvgRule77(), "widget");
});

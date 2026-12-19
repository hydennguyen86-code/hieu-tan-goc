'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const HERE = fs.existsSync(path.join(__dirname, 'widgets.js'))
  ? __dirname
  : path.join(__dirname, '..', 'lessons', 'p9-pendulum-clock');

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
  return { lesson: lessons['p9-pendulum-clock'], widget: widgets['p9-pendulum-clock/pendulum-lab'] };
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

test('p9-pendulum-clock: widget model constants, tune-length task (Rule 74), and 1:1 true angle (Rule 75)', () => {
  const { widget } = loadLessonAndWidget();
  const M = widget.model;
  assert.equal(M.COEFF, 2);
  assert.equal(M.period(1.0, 50, 4), 2.0);
  assert.equal(M.period(1.0, 300, 10), 2.0, 'Changing mass or small angle must NOT alter period T');
  assert.equal(M.tenSwings(1.0, 100, 8), 20.0);
  assert.equal(M.check('tune-length', 0.64), true);
  assert.equal(M.check('tune-length', 1.0), false);

  // Rule 75: true 1:1 angle (10 deg must draw at 10 deg, NOT 25 deg)
  const p10 = M.bobPosition(140, 34, 100, 10);
  const drawnDeg = Math.atan2(p10.x - 140, p10.y - 34) * 180 / Math.PI;
  assert.ok(Math.abs(drawnDeg - 10) < 0.2, `Expected 10 deg, got ${drawnDeg.toFixed(2)} deg`);
});

test('p9-pendulum-clock: recompute all numeric answers independently', () => {
  const { lesson, widget } = loadLessonAndWidget();
  const M = widget.model;
  assert.equal(lesson.steps.hook.answer, 0);

  const prac = lesson.steps.practice.questions;
  // p2: T = 1 s -> L = 0.25 m
  assert.equal(M.lengthFromPeriod(1), 0.25);
  assert.equal(prac[1].answer, 0.25);

  // p3 (connect): L = 2.25 m -> T = 3.0 s -> option 0 correct
  assert.equal(M.period(2.25, 100, 6), 3.0);
  assert.equal(prac[2].options[0].correct, true);

  // p4: 9x length -> sqrt(9) = 3x period -> option 0 correct
  assert.equal(M.period(9, 100, 6) / M.period(1, 100, 6), 3);
  assert.equal(prac[3].options[0].correct, true);

  // p5: 10 swings = 24 s -> T = 2.4 s -> L = 1.44 m
  const T5 = 24 / 10;
  assert.ok(Math.abs(M.lengthFromPeriod(T5) - 1.44) < 1e-9);
  assert.equal(prac[4].answer, 1.44);

  // a3: 4.41 m vs 0.49 m -> 4.2 s vs 1.4 s (3x)
  assert.ok(Math.abs(M.period(4.41, 100, 6) / M.period(0.49, 100, 6) - 3) < 1e-9);
  assert.equal(lesson.steps.apply.questions.find((x) => x.id === 'p9pc-a3').options.findIndex((o) => o.correct), 1);
});

test('p9-pendulum-clock: Rule 21/76 font-size >= 18, Rule 73 box fit, and graph coordinates', () => {
  const { lesson } = loadLessonAndWidget();
  const figs = [
    ['hook', lesson.steps.hook.figure.svg],
    ['why-0', lesson.steps.why.blocks[0].items[0].svg],
    ['why-1', lesson.steps.why.blocks[0].items[1].svg],
    ['p3-connect', lesson.steps.practice.questions[2].figure.svg],
    ['summary', lesson.steps.summary.figure.svg],
    ...lesson.steps.summary.keyPoints.map((kp, i) => ['kp-' + i, kp.svg])
  ];
  for (const [name, svg] of figs) {
    assertMinFontSize(svg, 18, name);
    assertLabelsFitRects(svg, name);
  }

  const svg = lesson.steps.practice.questions[2].figure.svg;
  assert.match(svg, /cx="244" cy="110"/);
  assert.match(svg, /cx="444" cy="66"/);
  assert.equal((244 - 84) / 160, 1.0);
  assert.equal((444 - 84) / 160, 2.25);
  assert.equal((198 - 110) / 44, 2.0);
  assert.equal((198 - 66) / 44, 3.0);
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
  widgets["p9-pendulum-clock/pendulum-lab"](host, {});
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

test("p9-pendulum-clock: Rule 77 phone font scale (size * 340 / viewBox >= 17.5) for Why figures and widget SVG", () => {
  const { lesson } = loadLessonAndWidget();
  lesson.steps.why.blocks[0].items.forEach((it, i) => assertPhoneFontScale(it.svg, "why-" + i));
  assertPhoneFontScale(renderWidgetSvgRule77(), "widget");
});

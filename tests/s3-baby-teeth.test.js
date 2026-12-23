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

test('s3-baby-teeth: every picture draws exactly the teeth the text counts, and p4 prints no number', () => {
  const { lesson } = loadLessonAndWidget();
  const S = lesson.steps;
  const corners = (svg) => {   // teeth still there, per mouth and corner
    const out = [];
    [...svg.matchAll(/data-corner="(\d)" data-gone="(\d)"/g)].forEach((m, i, all) => {
      if (m[1] === '0' && (i === 0 || all[i - 1][1] === '3')) out.push([0, 0, 0, 0]);
      if (m[2] === '0') out[out.length - 1][Number(m[1])]++;
    });
    return out;
  };
  const side = (svg) => (svg.match(/data-tooth="/g) || []).length;
  assert.equal(side(S.hook.figure.svg), 5 + 1);
  assert.deepEqual(corners(S.why.blocks[0].items[0].svg), [[5, 5, 5, 5]]);
  assert.deepEqual(corners(S.why.blocks[0].items[1].svg), [[5, 5, 5, 5], [8, 8, 8, 8]]);
  assert.equal(side(S.summary.figure.svg), 5 + 8 + 5 + 1);
  assert.deepEqual(corners(S.summary.keyPoints[0].svg), [[5, 5, 5, 5]]);
  assert.deepEqual(corners(S.summary.keyPoints[1].svg), [[5, 5, 5, 5], [8, 8, 8, 8]]);
  const p4 = S.practice.questions[3];
  assert.deepEqual(corners(p4.figure.svg), [[5, 5, 3, 5]]);
  assert.equal((p4.figure.svg.match(/data-gone="1"/g) || []).length, 2);
  assert.equal((p4.figure.svg.match(/stroke-dasharray="4 3"/g) || []).length, 2, 'each gap is a dashed outline');
  assert.doesNotMatch(p4.figure.svg, /<text/, 'p4 is counted, not read');
  assert.match(p4.options[0].text.vi, new RegExp('^' + (5 + 5 + 3 + 5) + ' '));
  assert.doesNotMatch(p4.figure.alt.vi + p4.figure.alt.en + p4.prompt.vi + p4.prompt.en, /\b(18|15)\b/);
});

test('s3-baby-teeth: nothing before a question gives its answer; no child is told to pull or shake a tooth', () => {
  const { lesson } = loadLessonAndWidget();
  const wSrc = fs.readFileSync(path.join(HERE, 'widgets.js'), 'utf8');
  assert.doesNotMatch(wSrc, /mọc thêm|counts\.extra|Extra back|\b12\b/i, 'the widget never says how many teeth are extra (p1)');
  const all = [];
  collectStrings(lesson, all);
  assert.doesNotMatch(all.join('\n'), /giật|buộc chỉ|lay thật mạnh|yank|thread|wiggle/i);
  const p2 = lesson.steps.practice.questions[1];
  assert.doesNotMatch(p2.wrongFeedback.vi + p2.wrongFeedback.en + p2.prompt.vi, /24/);
  assert.doesNotMatch(lesson.steps.hook.prompt.vi + lesson.steps.hook.scenario.vi, /vĩnh viễn|răng hàm/);
});

function checkSvgTextBounds(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': &amp;amp; hiện thành chữ &amp;');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const m = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const numOf = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrixOf = (tag) => {   // translate / scale / rotate, theo thứ tự viết
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cx = v[1] || 0, cy = v[2] || 0;
        m = mul(mul(mul(m, [1, 0, 0, 1, cx, cy]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -cx, -cy]);
      } else assert.fail(where + ': transform ' + t[1] + ' chưa được đo');
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
  const rects = [], texts = [];
  const stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': thừa </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrixOf(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], m = mul(top.m, matrixOf(a));
      if (Math.abs(m[1]) > 1e-6 || Math.abs(m[2]) > 1e-6) continue;   // khung xoay không phải khung chữ
      const p = at(m, numOf(a, 'x', 0), numOf(a, 'y', 0)), r = at(m, numOf(a, 'x', 0) + numOf(a, 'width', 0), numOf(a, 'y', 0) + numOf(a, 'height', 0));
      rects.push({ x: Math.min(p[0], r[0]), y: Math.min(p[1], r[1]), w: Math.abs(r[0] - p[0]), h: Math.abs(r[1] - p[1]) });
    } else {
      const a = tok[3], m = mul(top.m, matrixOf(a));
      const k = Math.hypot(m[0], m[1]), fs = numOf(a, 'font-size', 18), isEn = /\bclass="[^"]*\ben\b/.test(a);
      const spans = [...tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => ({ a: s[1], t: s[2] }));
      let y = numOf(a, 'y', 0);
      (spans.length ? spans : [{ a: '', t: tok[4] }]).forEach((s) => {
        y += numOf(s.a, 'dy', 0);
        const txt = plain(s.t);
        if (!txt) return;
        const p = at(m, numOf(s.a, 'x', numOf(a, 'x', 0)), y);
        texts.push({ txt, x: p[0], y: p[1], fs: fs * k, isEn, bi: top.bi, anchor: attr(a, 'text-anchor') || 'start' });
      });
    }
  }
  assert.equal(stack.length, 1, where + ': thiếu </g>');
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);   // chỉ bỏ nền phủ hết khung
  for (let id = 1; id <= biId; id++) {
    const vis = texts.filter((t) => t.bi === id && !t.isEn), ens = texts.filter((t) => t.bi === id && t.isEn);
    if (!vis.length || !ens.length) continue;
    const v = vis[vis.length - 1], e = ens[0];
    if (Math.abs(v.x - e.x) < 40) assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ' VI/EN gap ' + (e.y - v.y) + ' < 1.1 x ' + v.fs + ' "' + e.txt + '"');
  }
  texts.forEach(({ txt, x, y, fs, anchor, isEn }) => {
    const min = isEn ? 18 : W < 400 ? 28 : 22;   // EN >= 18; VI >= 22 ở khung 400, >= 28 trong ô 200
    assert.ok(fs >= min - 1e-6, where + ' font-size ' + fs + ' < ' + min + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    assert.ok(y - 0.8 * fs >= 2 && y + 0.25 * fs <= +vb[2] - 2, where + ' canvas overflow (vertical) "' + txt + '" y=' + y.toFixed(1) + ' H=' + vb[2]);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 8 && right <= box.x + box.w - 8,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
      assert.ok(y + 0.25 * fs <= box.y + box.h - 2, where + ' box bottom "' + txt + '" y=' + y.toFixed(1) + ' in box to ' + (box.y + box.h));
    }
  });
}

test('s3-baby-teeth: version 2 and Grade 3 Rule 91 SVG (width, sizes, edges, boxes, VI/EN gap) + negative self-tests', () => {
  const { lesson } = loadLessonAndWidget();
  assert.equal(lesson.version, 2);
  const figs = [['widget', renderWidgetSvgRule77()]];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') { figs.push([trail, v.svg]); assert.ok(v.alt && v.alt.vi && v.alt.en, trail + ' alt'); }
    Object.keys(v).forEach((k) => { if (k !== 'svg') walk(v[k], trail + '.' + k); });
  })(lesson.steps, '');
  assert.equal(figs.length, 1 + 8);
  figs.forEach(([name, svg]) => checkSvgTextBounds(svg, name));
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="22">Rừng</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Forest</text></g>';
  // nhãn hợp lệ phải qua, để biết các ca dưới trượt đúng vì lỗi đã cài
  checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  const bad = (w, inner, re) => assert.throws(() => checkSvgTextBounds(svg(w, inner), 'neg'), re);
  bad(400, '<rect x="100" y="20" width="120" height="60" rx="8"/><text x="160" y="56" text-anchor="middle" font-size="22">Chuỗi chữ rất dài</text>', /box overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="190" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /box overflow/);
  bad(400, '<text x="30" y="56" text-anchor="middle" font-size="22">Tràn mép</text>', /canvas overflow/);
  bad(400, '<text x="370" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /canvas overflow/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="22">Rừng xanh</text></g></g>', /canvas overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="130" y="78" text-anchor="middle" font-size="22">Chạm đáy</text>', /box bottom/);
  bad(400, '<text x="200" y="117" text-anchor="middle" font-size="22">Chạm đáy</text>', /vertical/);
  bad(400, pair(17, 65), /font-size 17 < 18/);
  bad(400, pair(18, 63), /VI\/EN gap/);
  bad(400, '<g transform="scale(0.5)"><text x="200" y="56" font-size="22">Rừng</text></g>', /font-size 11 < 22/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="22">Rừng</text>', /font-size 22 < 28/);
  bad(480, '<text x="200" y="56" text-anchor="middle" font-size="22">Rừng</text>', /width 480/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="22">Cơm &amp;amp; rau</text>', /amp/);
});

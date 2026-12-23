/* Tests for b7-dog-bite: model, SVG geometry, Rule 91 inner-box text fit,
 * Rule 92 no raw lesson IDs, recalculated answers, DOM widget mount & ctx.done paths. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL, ctx: vmCtx } = load({ lessons: ['b7-dog-bite'] });
const lesson = KL.lessons['b7-dog-bite'];
const W = KL.widgets['b7-dog-bite/dog-signals'];
const M = W.model;
const steps = lesson.steps;
const checks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const allQs = checks.concat(practice, apply);

/* Minimal DOM mock with only real APIs */
function makeDoc() {
  function El(tag) {
    this.tagName = tag.toUpperCase();
    this.attrs = {};
    this.style = {};
    this.children = [];
    this._innerHTML = '';
    this.textContent = '';
    this.onclick = null;
  }
  El.prototype.setAttribute = function (k, v) { this.attrs[k] = String(v); };
  El.prototype.getAttribute = function (k) { return this.attrs[k] !== undefined ? this.attrs[k] : null; };
  El.prototype.appendChild = function (c) { this.children.push(c); return c; };
  Object.defineProperty(El.prototype, 'innerHTML', {
    get() { return this._innerHTML; },
    set(v) { this._innerHTML = String(v); if (v === '') this.children = []; }
  });
  return {
    createElement(tag) { return new El(tag); },
    createDocumentFragment() { return new El('fragment'); },
    createTextNode(t) { var e = new El('#text'); e.textContent = String(t); return e; }
  };
}

function findRole(node, role) {
  if (!node) return null;
  if (node.getAttribute && node.getAttribute('data-role') === role) return node;
  for (const c of (node.children || [])) {
    const f = findRole(c, role);
    if (f) return f;
  }
  return null;
}

/* Rule 91 SVG check. Text width is estimated as 0.55 × size per character. Checks: width ≤ 400; sizes; language classes;
 * the same numbers in both languages (37,5 / 37.5); VI–EN gap; four picture edges; box edges; labels over each other in
 * VI, EN and VI+EN. Transforms (translate, scale, rotate) and nested <g> are followed. */
function checkFigure(svg, label) {
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  assert.ok(vb, `${label}: missing viewBox`);
  const W = +vb[1], H = +vb[2];
  assert.ok(W <= 400, `${label}: viewBox width ${W} > 400`);
  assert.ok(!/&amp;/.test(svg), `${label}: contains &amp;`);
  assert.ok(!/NaN|undefined/.test(svg), `${label}: NaN or undefined`);
  const attr = (a, k) => { const m = new RegExp('(?:^|\\s)' + k + '="([^"]*)"').exec(a); return m ? m[1] : null; };
  const num = (a, k, d) => { const v = parseFloat(attr(a, k)); return Number.isNaN(v) ? d : v; };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrixOf = (a) => {
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(a, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        const r = v[0] * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
        m = mul(mul(mul(m, [1, 0, 0, 1, v[1] || 0, v[2] || 0]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -(v[1] || 0), -(v[2] || 0)]);
      } else assert.fail(`${label}: transform ${t[1]} is not measured`);
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const boxes = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([^<]*)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, `${label}: extra </g>`); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrixOf(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], m = mul(top.m, matrixOf(a));
      if (Math.abs(m[1]) > 1e-6 || Math.abs(m[2]) > 1e-6) continue;
      const p = at(m, num(a, 'x', 0), num(a, 'y', 0)), w = num(a, 'width', 0) * m[0], h = num(a, 'height', 0) * m[3];
      if (w > 24 && h >= 24 && w < W - 1) boxes.push({ x: p[0], y: p[1], w, h });
    } else {
      const a = tok[3], txt = tok[4].trim(), m = mul(top.m, matrixOf(a)), cls = (attr(a, 'class') || '').split(/\s+/);
      if (!txt) continue;
      const p = at(m, num(a, 'x', 0), num(a, 'y', 0)), fs = num(a, 'font-size', 16) * Math.hypot(m[0], m[1]), w = txt.length * 0.55 * fs;
      const anchor = attr(a, 'text-anchor') || 'start';
      const left = anchor === 'middle' ? p[0] - w / 2 : anchor === 'end' ? p[0] - w : p[0];
      texts.push({ txt, x: p[0], y: p[1], fs, left, right: left + w, bi: top.bi, vi: cls.includes('vi'), en: cls.includes('en'), swap: cls.includes('en-swap') });
    }
  }
  assert.equal(stack.length, 1, `${label}: missing </g>`);
  const nums = (s) => (s.match(/\d+(?:[.,]\d+)?/g) || []).map((n) => n.replace(',', '.'));
  texts.forEach((t) => {
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, `${label}: font ${t.fs} too small for "${t.txt}"`);
    if (!t.vi && !t.en) assert.match(t.txt, /^(\?|X|#?\d+|\d\dh)$/, `${label}: "${t.txt}" has no language class`);
    else {
      assert.ok(t.bi, `${label}: "${t.txt}" is outside g.bi-svg`);
      const mates = texts.filter((u) => u.bi === t.bi && u.vi !== t.vi);
      assert.equal(mates.length, 1, `${label}: "${t.txt}" has no single partner in the other language`);
      if (t.vi) {
        const e = mates[0];
        assert.deepEqual(nums(e.txt), nums(t.txt), `${label}: different numbers in "${t.txt}" and "${e.txt}"`);
        assert.ok(!/\d,\d/.test(e.txt), `${label}: decimal comma in English "${e.txt}"`);
        assert.ok(!/\d\.\d/.test(t.txt), `${label}: decimal point in Vietnamese "${t.txt}"`);
        if (e.swap) assert.ok(e.x === t.x && e.y === t.y, `${label}: en-swap must sit on its VI twin`);
        else assert.ok(e.y - t.y >= 1.1 * t.fs - 1e-6, `${label}: VI–EN gap ${e.y - t.y} < ${(1.1 * t.fs).toFixed(1)}`);
      }
    }
    assert.ok(t.left >= 2 && t.right <= W - 2, `${label}: "${t.txt}" [${t.left.toFixed(1)}, ${t.right.toFixed(1)}] outside the side edges`);
    assert.ok(t.y - 0.8 * t.fs >= 2 && t.y + 0.25 * t.fs <= H - 2, `${label}: "${t.txt}" at y ${t.y} outside the top or bottom edge`);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h + 4).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(t.left >= box.x + 6 && t.right <= box.x + box.w - 6, `${label}: "${t.txt}" [${t.left.toFixed(1)}, ${t.right.toFixed(1)}] leaves its box [${box.x}, ${box.x + box.w}]`);
      assert.ok(t.y + 0.25 * t.fs <= box.y + box.h - 2, `${label}: "${t.txt}" leaves the bottom of its box`);
    }
  });
  const twinY = (t) => texts.find((u) => u.bi === t.bi && u.vi).y;   // EN mode: the English line moves up to its VI line
  [['vi', (t) => !t.en, (t) => t.y], ['en', (t) => !t.vi, (t) => (t.en ? twinY(t) : t.y)], ['both', (t) => !t.swap, (t) => t.y]].forEach(([mode, shown, yOf]) => {
    const seen = texts.filter(shown).map((t) => ({ t, a: yOf(t) - 0.75 * t.fs, b: yOf(t) + 0.2 * t.fs }));
    seen.forEach((p, i) => seen.slice(i + 1).forEach((r) => assert.ok(
      p.t.right <= r.t.left || r.t.right <= p.t.left || p.b <= r.a || r.b <= p.a, `${label} (${mode}): "${p.t.txt}" lies over "${r.t.txt}"`)));
  });
}
/* Every figure of the lesson, found by walking the steps (no hand-made list) */
function allFigures(steps) {
  const figs = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') figs.push({ p, svg: o.svg, alt: o.alt });
    Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(steps, 'steps');
  return figs;
}

test('Rule 91 check: one good figure passes, one broken figure per kind of defect fails', () => {
  const svg = (inner, w) => `<svg viewBox="0 0 ${w || 400} 120">${inner}</svg>`;
  const pair = (vi, en, o) => { o = Object.assign({ x: 200, y: 40, gap: 25, vs: 21, es: 18 }, o); return `<g class="bi-svg"><text class="vi" x="${o.x}" y="${o.y}" text-anchor="middle" font-size="${o.vs}">${vi}</text><text class="en" x="${o.x}" y="${o.y + o.gap}" text-anchor="middle" font-size="${o.es}">${en}</text></g>`; };
  const bad = (inner, re, w) => assert.throws(() => checkFigure(svg(inner, w), 'neg'), re);
  checkFigure(svg('<rect x="100" y="10" width="200" height="90"/><g transform="translate(20 5)"><g>' + pair('Ấm 37,5 °C', 'Warm 37.5 °C', { x: 180 }) + '</g></g>'), 'good');
  bad(pair('Quá rộng', 'Too wide'), /viewBox width/, 480);
  bad(pair('Chữ căn giữa lệch trái', 'Off centre', { x: 60 }), /side edges/);
  bad('<g transform="translate(150 0)">' + pair('Chữ bị đẩy sang phải', 'Pushed right') + '</g>', /side edges/);
  bad(pair('Cao', 'High', { y: 12 }), /top or bottom/);
  bad(pair('Thấp', 'Low', { y: 92 }), /top or bottom/);
  bad('<rect x="150" y="10" width="100" height="90"/>' + pair('Tràn khỏi khung', 'Overflow'), /leaves its box/);
  bad('<rect x="100" y="10" width="200" height="58"/>' + pair('Sát đáy', 'Near bottom'), /bottom of its box/);
  bad(pair('Nhỏ', 'Small', { vs: 18, es: 18 }), /too small/);
  bad(pair('Nhỏ', 'Small', { es: 16 }), /too small/);
  bad(pair('Sát nhau', 'Too close', { gap: 15 }), /gap/);
  bad(pair('Trên', 'Upper') + pair('Dưới', 'Lower', { y: 60 }), /lies over/);
  bad('<text x="200" y="40" text-anchor="middle" font-size="21">Tối</text>', /language class/);
  bad('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">Tối</text></g>', /partner/);
  bad('<text class="vi" x="200" y="40" text-anchor="middle" font-size="21">Tối</text>', /outside g\.bi-svg/);
  bad(pair('37,5 °C', '37,5 °C'), /decimal comma/);
  bad(pair('6 phút', 'min'), /different numbers/);
  bad(pair('A &amp;amp; B', 'A and B'), /&amp;/);
});

test('structure, ids, manifest links and hook.answer = 2', () => {
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b7-dog-bite');
  assert.equal(lesson.version, 2);
  assert.equal(steps.hook.answer, 2);
  assert.equal(allQs.length, 10);
  allQs.forEach((q) => assert.ok(q.id.startsWith('b7db-'), q.id));
  const linked = steps.summary.links.map((l) => l.lesson);
  ['b7-responses', 'b6-viruses', 's3-pet-food'].forEach((id) => {
    assert.ok(linked.includes(id), 'summary links to ' + id);
  });
});

test('widget pure model: 5 scenes, stiff-wag unified with hook (detour), approaching (still), SVG posture', () => {
  assert.equal(M.SCENES.length, 5);
  assert.equal(M.checkChoice('eating', 'detour').ok, true);
  assert.equal(M.checkChoice('puppies', 'detour').ok, true);
  assert.equal(M.checkChoice('stiff-wag', 'detour').ok, true);
  assert.equal(M.checkChoice('approaching', 'still').ok, true);
  assert.equal(M.checkChoice('relaxed', 'ask').ok, true);
  assert.equal(M.checkChoice('stiff-wag', 'ask').ok, false);
  assert.equal(M.checkChoice('approaching', 'ask').ok, false);

  M.SCENES.forEach((sc) => {
    const svg = M.drawScene(sc.id);
    assert.ok(!/NaN|undefined/.test(svg), sc.id + ' no NaN');
    assert.equal(/data-role="guard-zone"/.test(svg), Boolean(sc.zone), sc.id + ' guard zone matches model');
    assert.ok(svg.includes('data-posture="' + sc.posture + '"'), sc.id + ' posture');
    checkFigure(svg, 'widget/' + sc.id);
    assert.equal((svg.match(/<rect[^>]*rx="5" fill="#(?:92400e|6b2f0a)"/g) || []).length, 4, sc.id + ' dog has four legs');
  });
});

test('widget DOM mount reaches both ctx.done tasks in <= 2 clicks each', () => {
  const prevDoc = vmCtx.document;
  const prevNode = KL.i18n.node;
  vmCtx.document = makeDoc();
  KL.i18n.node = (bi, tag) => {
    assert.equal(typeof bi, 'object');
    assert.equal(typeof bi.vi, 'string');
    assert.equal(typeof bi.en, 'string');
    if (tag !== undefined) assert.match(tag, /^[a-z][a-z0-9]*$/i);
    const s = vmCtx.document.createElement(tag || 'span');
    s.textContent = bi.vi + ' | ' + bi.en;
    return s;
  };
  try {
    const host = vmCtx.document.createElement('div');
    const done = [];
    W(host, { done: (id) => done.push(id) });

    findRole(host, 'scene-stiff-wag').onclick();
    findRole(host, 'scene-relaxed').onclick();
    assert.ok(done.includes('task-compare-signals'));

    findRole(host, 'scene-approaching').onclick();
    findRole(host, 'action-still').onclick();
    assert.ok(done.includes('task-approaching'));
  } finally {
    vmCtx.document = prevDoc;
    KL.i18n.node = prevNode;
  }
});

test('b7db-a1: washed 17:52–17:58 = 6 min, 15 − 6 = 9 more; bar parts 88 and 132 in the ratio 6 : 9', () => {
  const q1 = apply.find((q) => q.id === 'b7db-a1');
  const [from, to] = q1.prompt.vi.match(/\d\d:\d\d/g).map((s) => +s.slice(0, 2) * 60 + +s.slice(3));
  const done = to - from, right = q1.options.find((o) => o.correct);
  assert.equal(done, 6);
  assert.deepEqual([...q1.prompt.en.match(/\d\d:\d\d/g)], [...q1.prompt.vi.match(/\d\d:\d\d/g)]);
  assert.match(right.text.en, new RegExp('^' + (15 - done) + ' more minutes'));
  assert.match(right.text.vi, new RegExp('^Thêm ' + (15 - done) + ' phút'));
  const widths = [...q1.figure.svg.matchAll(/\swidth="(\d+)" height="24"/g)].map((m) => +m[1]);
  assert.deepEqual(widths, [88, 132]);
  assert.ok(Math.abs(widths[0] / (widths[0] + widths[1]) - done / 15) < 1e-9, 'bar ratio is 6 / 15');
  // neither the WHO minimum nor the answer is printed in the prompt, the picture or its alt text
  const shown = [q1.prompt.vi, q1.prompt.en, q1.figure.alt.vi, q1.figure.alt.en].concat([...q1.figure.svg.matchAll(/>([^<]+)<\/text>/g)].map((m) => m[1]));
  shown.forEach((s) => assert.ok(!/(?<![\d:])(?:15|9)(?![\d:])/.test(s), s));
});

test('b7db-a3: 15 months is past the yearly mark of 12 months; no document number is shown to the child', () => {
  const q3 = apply.find((q) => q.id === 'b7db-a3');
  assert.ok(+q3.prompt.en.match(/(\d+) months/)[1] > 12);
  assert.match(q3.options.find((o) => o.correct).text.en, /12 months/);
  assert.doesNotMatch(JSON.stringify(lesson), /BNNPTNT|Thông tư|Circular|Phụ lục|Appendix/);
});

test('the why step does not tell the answers of p4 and p5, and hints do not list the order', () => {
  const why = JSON.stringify(steps.why.blocks.filter((b) => b.type !== 'check'));
  assert.doesNotMatch(why, /liếm|lick|vết trầy|broken skin/, 'p5');
  assert.doesNotMatch(why, /chờ theo dõi/, 'p5');
  const p3 = practice.find((q) => q.id === 'b7db-p3'), p4 = practice.find((q) => q.id === 'b7db-p4');
  assert.doesNotMatch(JSON.stringify([p3.options, p3.explain]), /ngửi|sniff|nghiêng|sideways/, 'p3 does not give the steps of p4');
  assert.doesNotMatch(p4.wrongFeedback.vi, /xin phép|hỏi|vuốt/);
  assert.match(p4.items[0].text.vi, /từ xa/);
  assert.match(p4.items[1].text.vi, /xin phép người lớn/);
});

test('every lesson figure passes the Rule 91 check and shows no raw lesson id (Rule 92)', () => {
  const figs = allFigures(steps);
  assert.ok(figs.length >= 10);
  figs.forEach(({ p, svg, alt }) => {
    assert.match(svg, /^<svg viewBox="0 0 400 \d+"/, p);
    assert.ok(alt && alt.vi && alt.en, p + ' alt');
    assert.ok(!/b7-responses/.test(svg), p + ' Rule 92: no raw lesson ID in SVG');
    checkFigure(svg, p);
  });
  const q2 = apply.find((q) => q.id === 'b7db-a2');
  assert.ok(!/b7-responses/.test(q2.prompt.vi) && !/b7-responses/.test(q2.prompt.en), 'Rule 92: no raw lesson ID in a2 prompt');
});

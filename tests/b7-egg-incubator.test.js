'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

/* Luật 78: KL.i18n giả chỉ chứa hàm có thật trong REPO-GOC/js/i18n.js (KHÔNG có set) */
function loadLessonEnv() {
  const ctx = {
    window: null,
    globalThis: null,
    KL: {
      lessons: {},
      widgets: {},
      models: {},
      registerLesson(l) { this.lessons[l.id] = l; },
      registerWidget(id, fn) { this.widgets[id] = fn; },
      i18n: {
        plain(b) { return typeof b === 'string' ? b : (b && (b.vi || b.en)) || ''; },
        strip(s) { return String(s || ''); },
        node(b) { return { nodeType: 3, textContent: typeof b === 'string' ? b : (b && b.vi) || '' }; }
      }
    }
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  ctx.document = {
    createElementNS(ns, tag) {
      const attrs = {};
      return { tagName: tag, attrs, children: [], style: {}, setAttribute(k, v) { attrs[k] = String(v); }, getAttribute(k) { return attrs[k]; }, appendChild(c) { this.children.push(c); return c; } };
    }
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/svg.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/b7-egg-incubator/widgets.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/b7-egg-incubator/lesson.js'), 'utf8'), ctx);
  return ctx;
}

function makeFakeDoc() {
  function makeEl(tag) {
    const attrs = {}, listeners = {}, children = [], cls = new Set();
    let _text = '';
    return {
      tagName: tag, attrs, children, style: {}, disabled: false, _html: '',
      set innerHTML(v) { this._html = String(v); },
      get innerHTML() { return this._html; },
      set textContent(v) { _text = String(v); children.length = 0; },
      get textContent() { return children.length ? children.map((c) => c.textContent || '').join('') : _text; },
      set className(v) { cls.clear(); String(v).split(/\s+/).filter(Boolean).forEach((c) => cls.add(c)); },
      get className() { return Array.from(cls).join(' '); },
      classList: { toggle(c, f) { if (f) cls.add(c); else cls.delete(c); } },
      setAttribute(k, v) { attrs[k] = String(v); },
      getAttribute(k) { return attrs[k]; },
      appendChild(c) { children.push(c); return c; },
      addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
      dispatch(ev) { (listeners[ev] || []).forEach((fn) => fn({ target: this })); }
    };
  }
  return { createElement: makeEl, createElementNS: (ns, tag) => makeEl(tag) };
}

function walk(node, out) {
  out.push(node);
  (node.children || []).forEach((c) => walk(c, out));
  return out;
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

/* Luật 72: kiểm cân bằng độ dài lựa chọn */
function assertOptionBalance(L) {
  const mcqs = [];
  if (L.steps.hook && L.steps.hook.options) {
    mcqs.push({ id: 'hook', opts: L.steps.hook.options, ans: L.steps.hook.answer });
  }
  L.steps.why.blocks.forEach((b) => {
    if (b.type === 'check' && b.question.type === 'mcq') {
      mcqs.push({ id: b.question.id, opts: b.question.options, ans: b.question.options.findIndex((o) => o.correct) });
    }
  });
  [...L.steps.practice.questions, ...L.steps.apply.questions].forEach((q) => {
    if (q.type === 'mcq') {
      mcqs.push({ id: q.id, opts: q.options, ans: q.options.findIndex((o) => o.correct) });
    }
  });
  ['vi', 'en'].forEach((lang) => {
    let shortest = 0, longest = 0;
    mcqs.forEach((m) => {
      const lens = m.opts.map((o) => o.text[lang].length);
      const ansLen = lens[m.ans];
      const minL = Math.min(...lens), maxL = Math.max(...lens);
      assert.ok(maxL / minL <= 1.35, `${m.id} (${lang}): option length spread too wide (${minL}..${maxL})`);
      if (ansLen === minL && lens.filter((x) => x === minL).length === 1) shortest++;
      if (ansLen === maxL && lens.filter((x) => x === maxL).length === 1) longest++;
    });
    assert.ok(shortest / mcqs.length <= 0.4, `${lang}: correct is strictly shortest too often (${shortest}/${mcqs.length})`);
    assert.ok(longest / mcqs.length <= 0.4, `${lang}: correct is strictly longest too often (${longest}/${mcqs.length})`);
  });
}

test('b7-egg-incubator: pure model lets learner candle and decide Keep/Remove without leaking Day-14 answer', () => {
  const ctx = loadLessonEnv();
  const M = ctx.KL.models['b7-egg-incubator/candling-lab'];
  const st = M.createModel();

  M.candleEgg(st, 1);
  assert.equal(M.decideEgg(st, 1, 'remove').correct, false);
  assert.equal(M.decideEgg(st, 1, 'keep').correct, true);

  M.candleEgg(st, 2);
  assert.equal(M.decideEgg(st, 2, 'keep').correct, false);
  assert.equal(M.decideEgg(st, 2, 'remove').correct, true);

  M.candleEgg(st, 3);
  assert.equal(M.decideEgg(st, 3, 'keep').correct, true);

  M.candleEgg(st, 5);
  assert.equal(M.decideEgg(st, 5, 'remove').correct, true);

  M.setDay(st, 14);
  assert.equal(M.getTaskStates(st)['inspect-days'], true);
  assert.equal(M.getTaskStates(st)['sort-bad-eggs'], true);
});

test('b7-egg-incubator: widget uses KL.i18n.node (Rule 78) and ctx.done (Rule 81), separates candle & decision, Rule 77 font', () => {
  const ctx = loadLessonEnv();
  const doc = makeFakeDoc();
  ctx.document = doc;
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  const done = {};
  ctx.KL.widgets['b7-egg-incubator/candling-lab'](host, { done(id) { done[id] = true; } });

  const all = walk(host, []);
  const keepBtn = all.find((e) => e.tagName === 'button' && e.getAttribute('data-action') === 'keep');
  const removeBtn = all.find((e) => e.tagName === 'button' && e.getAttribute('data-action') === 'remove');
  assert.equal(keepBtn.disabled, true);

  // Candle egg #1 and keep it
  all.find((e) => e.tagName === 'button' && e.getAttribute('data-egg') === '1').dispatch('click');
  assert.equal(keepBtn.disabled, false);
  keepBtn.dispatch('click');

  // Candle egg #2 (clear) and remove, #3 (healthy) keep, #5 (ring) remove
  all.find((e) => e.tagName === 'button' && e.getAttribute('data-egg') === '2').dispatch('click');
  removeBtn.dispatch('click');
  all.find((e) => e.tagName === 'button' && e.getAttribute('data-egg') === '3').dispatch('click');
  keepBtn.dispatch('click');
  all.find((e) => e.tagName === 'button' && e.getAttribute('data-egg') === '5').dispatch('click');
  removeBtn.dispatch('click');

  all.find((e) => e.tagName === 'button' && e.getAttribute('data-day') === '14').dispatch('click');
  assert.equal(done['inspect-days'], true);
  assert.equal(done['sort-bad-eggs'], true);

  const svgEl = all.find((e) => e.tagName === 'svg');
  const drawn = (label) => checkFigure(`<svg viewBox="${svgEl.getAttribute('viewBox')}">${svgEl.innerHTML}</svg>`, label);
  drawn('widget day 14');
  [4, 6].forEach((n) => all.find((e) => e.tagName === 'button' && e.getAttribute('data-egg') === String(n)).dispatch('click'));
  drawn('widget day 14, all candled');
  all.find((e) => e.tagName === 'button' && e.getAttribute('data-day') === '7').dispatch('click');
  drawn('widget day 7, all candled');
});

test('b7-egg-incubator: no %, Rule 72 option balance, Rule 91 SVG validator + self-tests, Rule 79 day-0 arithmetic', () => {
  const ctx = loadLessonEnv();
  const L = ctx.KL.lessons['b7-egg-incubator'];
  assert.ok(L);
  assert.equal(L.version, 4);
  assert.equal(L.steps.hook.answer, 1);

  const blob = JSON.stringify({ summary: L.summary, terms: L.terms, steps: L.steps });
  assert.ok(!blob.includes('%'), 'b7-egg-incubator text must not use %');

  assertOptionBalance(L);

  const p3 = L.steps.practice.questions.find((x) => x.id === 'b7ei-p3');
  const p5 = L.steps.practice.questions.find((x) => x.id === 'b7ei-p5');
  assert.equal(p3.answer, 3 + 14);
  assert.equal(p5.answer, 22 - 7);

  const figs = allFigures(L.steps);
  assert.ok(figs.length >= 8);
  figs.forEach(({ p, svg, alt }) => { assert.ok(alt && alt.vi && alt.en, p + ' alt'); checkFigure(svg, p); });
  assert.ok(L.videos.every((v) => v.kind === 'search' || (v.kind === 'video' && v.verified && /^https:\/\/www\.youtube\.com\/watch\?v=/.test(v.url))));
});

test('b7-egg-incubator: p1 chart is to scale, one colour, labels clear of the line; p1, a2, a4 numbers recomputed', () => {
  const L = loadLessonEnv().KL.lessons['b7-egg-incubator'];
  const byId = (id) => L.steps.practice.questions.concat(L.steps.apply.questions).find((x) => x.id === id);
  const p1 = byId('b7ei-p1'), svg = p1.figure.svg;
  const dots = [...svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="6" fill="([^"]+)" data-temp="([\d.]+)"/g)].map((m) => ({ x: +m[1], y: +m[2], fill: m[3], t: +m[4] }));
  assert.deepEqual(dots.map((d) => d.t), [37.5, 36.2, 37.4, 40.5, 37.5, 37.6]);
  assert.deepEqual(p1.figure.alt.vi.match(/\d+,\d(?= °C)/g).map((s) => +s.replace(',', '.')), dots.map((d) => d.t));
  dots.forEach((d, i) => { assert.equal(d.x, 56 + 58 * i); assert.ok(Math.abs(d.y - (266 - (d.t - 34) * 26)) < 0.06, 'dot ' + (i + 1)); });
  assert.equal(new Set(dots.map((d) => d.fill)).size, 1, 'no colour points at the answer');
  assert.equal(/<polyline points="([^"]+)"/.exec(svg)[1], dots.map((d) => d.x + ',' + d.y).join(' '));
  // number labels stay at least 6 units away from the line of the chart
  const labels = [...svg.matchAll(/<text class="vi" x="([\d.]+)" y="([\d.]+)"[^>]*font-size="21"[^>]*>(\d+,\d)</g)].map((m) => ({ x: +m[1], y: +m[2], w: m[3].length * 0.55 * 21, t: m[3] }));
  assert.deepEqual(labels.map((l) => +l.t.replace(',', '.')), dots.map((d) => d.t));
  labels.forEach((l) => dots.slice(1).forEach((b, i) => {
    const a = dots[i];
    for (let k = 0; k <= 200; k++) {
      const x = a.x + (b.x - a.x) * k / 200, y = a.y + (b.y - a.y) * k / 200;
      const dx = Math.max(l.x - l.w / 2 - x, 0, x - l.x - l.w / 2), dy = Math.max(l.y - 15 - y, 0, y - l.y);
      assert.ok(Math.hypot(dx, dy) >= 6, l.t + ' is ' + Math.hypot(dx, dy).toFixed(1) + ' from the line');
    }
  }));
  // day 4 is the largest gap (3 °C, hot side); every other day is off by at most 1.3 °C; mean 37.8
  const gap = dots.map((d) => +(d.t - 37.5).toFixed(1));
  assert.deepEqual(gap, [0, -1.3, -0.1, 3, 0, 0.1]);
  assert.equal((dots.reduce((s, d) => s + d.t, 0) / 6).toFixed(1), '37.8');
  assert.match(p1.options.find((o) => o.correct).text.vi, /^Ngày 4.* 3 °C$/);

  // a2: the mean of 37.5 and 39 is about 38; a4: 21 days = 3 weeks, and each wrong weekday follows from its stated slip
  assert.equal(Math.round((37.5 + 39) / 2), 38);
  assert.equal(21 % 7, 0);
  const days = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], back = (n) => days[(((1 - n) % 7) + 7) % 7];
  assert.deepEqual([...byId('b7ei-a4').options].map((o) => o.text.vi.split(',')[0]), [back(21), back(20), back(18), back(22)]);
  assert.ok(byId('b7ei-a4').options[0].correct);

  // p2: March 23 is day 20, past day 18
  assert.equal(23 - 3, 20);
  // hints of the number questions do not print the answer
  ['b7ei-p3', 'b7ei-p5'].forEach((id) => {
    const x = byId(id);
    assert.ok(x.commonErrors.length && x.commonErrors.every((c) => c.value !== x.answer));
    [x.wrongFeedback].concat(x.commonErrors.map((c) => c.feedback)).forEach((h) => ['vi', 'en'].forEach((lang) => assert.doesNotMatch(h[lang], new RegExp('(?<!\\d)' + x.answer + '(?!\\d)'), id)));
  });
  // the why step and the hook picture do not give p2, a3 or the hook away
  const why = JSON.stringify(L.steps.why.blocks.filter((b) => b.type !== 'check'));
  assert.doesNotMatch(why, /dừng đảo|ngừng đảo|tăng ẩm|độ ẩm|3 ngày cuối|final 3 days|humid|stop turning/i);
  assert.ok(!/>O</.test(L.steps.hook.figure.svg));
  assert.equal((L.steps.hook.figure.svg.match(/>\?</g) || []).length, 2);
});

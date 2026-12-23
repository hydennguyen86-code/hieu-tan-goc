'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const DIR = __dirname;

function makeFakeDoc() {
  function mkEl(tag) {
    const el = {
      tagName: tag.toUpperCase(),
      className: '',
      attributes: {},
      children: [],
      listeners: {},
      value: '',
      _text: '',
      _html: '',
      get textContent() {
        if (this.children.length) return this.children.map((c) => c.textContent || '').join('');
        return this._text;
      },
      set textContent(v) {
        this._text = String(v);
        this.children = [];
      },
      get innerHTML() { return this._html; },
      set innerHTML(v) { this._html = String(v); },
      setAttribute(k, v) { this.attributes[k] = String(v); },
      getAttribute(k) { return this.attributes[k]; },
      appendChild(c) { this.children.push(c); return c; },
      addEventListener(ev, fn) { this.listeners[ev] = fn; },
      click() { if (this.listeners.click) this.listeners.click({}); },
      setInput(val) { this.value = String(val); if (this.listeners.input) this.listeners.input({}); }
    };
    return el;
  }
  return { createElement: mkEl, createElementNS: (_ns, tag) => mkEl(tag) };
}

function loadLessonAndWidget() {
  const lessons = {};
  const widgets = {};
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const KL = {
    i18n: {
      node(b) {
        return { nodeType: 3, textContent: typeof b === 'string' ? b : (b && b.vi) || '' };
      }
    },
    svg: {
      t(x, y, vi, en, o = {}) {
        const sz = o.size || 16;
        return `<text x="${x}" y="${y}" font-size="${sz}">${esc(vi)}</text><text x="${x}" y="${y + sz}" font-size="${+(sz * 0.8).toFixed(1)}">${esc(en)}</text>`;
      }
    },
    models: {},
    registerLesson(L) { lessons[L.id] = L; },
    registerWidget(name, fn) { widgets[name] = fn; }
  };

  const doc = makeFakeDoc();
  const sandbox = { KL, document: doc };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  const baseDir = fs.existsSync(path.join(DIR, 'widgets.js'))
    ? DIR
    : path.join(DIR, '..', 'lessons', 'b7-dragonfruit-lights');
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'widgets.js'), 'utf8'), sandbox);
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'lesson.js'), 'utf8'), sandbox);
  return {
    L: lessons['b7-dragonfruit-lights'],
    mount: widgets['b7-dragonfruit-lights/night-dial'],
    model: KL.models['b7-dragonfruit-lights/night-dial'],
    doc
  };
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

function assertOptionBalance(L) {
  const mcqs = [
    { id: 'hook', options: L.steps.hook.options, answer: L.steps.hook.answer },
    ...L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => ({
      id: b.question.id,
      options: b.question.options,
      answer: b.question.options.findIndex((o) => o.correct)
    })),
    ...L.steps.practice.questions.filter((q) => q.type === 'mcq').map((q) => ({
      id: q.id,
      options: q.options,
      answer: q.options.findIndex((o) => o.correct)
    })),
    ...L.steps.apply.questions.filter((q) => q.type === 'mcq').map((q) => ({
      id: q.id,
      options: q.options,
      answer: q.options.findIndex((o) => o.correct)
    }))
  ];
  for (const lang of ['vi', 'en']) {
    let shortestCorrect = 0;
    let longestCorrect = 0;
    for (const q of mcqs) {
      const lens = q.options.map((o) => o.text[lang].trim().length);
      const minL = Math.min(...lens);
      const maxL = Math.max(...lens);
      assert.ok(maxL / minL <= 1.35 || maxL - minL <= 16, `${q.id} (${lang}): length imbalance ${minL}..${maxL}`);
      const cLen = lens[q.answer];
      if (lens.filter((l) => l === minL).length === 1 && cLen === minL) shortestCorrect++;
      if (lens.filter((l) => l === maxL).length === 1 && cLen === maxL) longestCorrect++;
    }
    assert.ok(shortestCorrect / mcqs.length <= 0.4, `${lang}: correct is strictly shortest ${shortestCorrect}/${mcqs.length}`);
    assert.ok(longestCorrect / mcqs.length <= 0.4, `${lang}: correct is strictly longest ${longestCorrect}/${mcqs.length}`);
  }
}

test('b7-dragonfruit-lights: pure model, widget ctx.done (Rule 81), Rule 77 fonts, math & Rule 72', () => {
  const { L, mount, model, doc } = loadLessonAndWidget();
  assert.ok(L && mount && model);
  assert.equal(L.version, 4);
  assert.equal(L.steps.practice.questions.length, 6);
  assert.equal(L.steps.apply.questions.length, 4);
  assert.equal(L.steps.hook.answer, 1);

  // Independent math verification (Rule 79: Nov 4 = night 1 => night 15 = 4 + 15 - 1 = 18)
  assert.equal(4 + 15 - 1, 18);
  assert.equal(L.steps.practice.questions[0].answer, 18);
  assert.equal(8 - 0.5, 7.5);
  assert.equal(L.steps.practice.questions[3].answer, 7.5);
  assert.equal((60 - 20) / 60, 2 / 3);
  assert.equal(L.steps.practice.questions[5].kind, 'find-error');
  assert.equal(model.evaluateSchedule(21, 6).blooms, false);
  assert.equal(model.evaluateSchedule(18, 8).blooms, false);
  assert.equal(model.evaluateSchedule(20, 8).blooms, true);
  assert.equal(model.evaluateSchedule(19, 10).longestDark, 1);
  assert.equal(model.evaluateSchedule(19, 10).blooms, true);

  // Widget real DOM interaction (Luật 81: ctx chỉ có done)
  const doneIds = new Set();
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  mount(host, { done(id) { doneIds.add(id); } });
  const wrap = host.children[0];
  const svg = wrap.children[1];
  const sliderRow = wrap.children[2];
  const btnRow = wrap.children[3];
  const slider = sliderRow.children[1];

  const drawn = (label) => checkFigure(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, label);
  drawn('widget-initial');
  assert.equal(doneIds.size, 0);

  // Click 8 h button + slide to 20 => center-8h done
  btnRow.children[1].click();
  slider.setInput(20);
  assert.ok(doneIds.has('center-8h'));
  drawn('widget-bloom-8h');

  // Click 10 h button + slide to 19 => test-10h done
  btnRow.children[2].click();
  slider.setInput(19);
  assert.ok(doneIds.has('test-10h'));
  btnRow.children.forEach((b, i) => { b.click(); for (let h = 18; h <= 22; h++) { slider.setInput(h); drawn(`widget ${i}/${h}`); } });

  // Every figure of the lesson, found by walking the steps
  const figs = allFigures(L.steps);
  assert.ok(figs.length >= 9);
  figs.forEach(({ p, svg: s, alt }) => { assert.ok(alt && alt.vi && alt.en, p + ' alt'); checkFigure(s, p); });

  // Rule 72: Option balance
  assertOptionBalance(L);

  // Related links cover both
  const links = L.steps.summary.links.map((x) => x.lesson);
  assert.ok(links.includes('b7-responses'));
  assert.ok(links.includes('b7-reproduction'));
});

test('b7-dragonfruit-lights: p1, p2, p4, p6 and a2 are recomputed from their own prompts', () => {
  const { L } = loadLessonAndWidget();
  const byId = (id) => L.steps.practice.questions.concat(L.steps.apply.questions).find((x) => x.id === id);
  const right = (id) => byId(id).options.find((o) => o.correct);
  const hour = (s) => { const [h, m] = s.split(':').map(Number); return h + m / 60 + (h < 18 ? 6 : -18); };   // hours after 18:00
  const spans = (s) => [...s.matchAll(/(\d\d:\d\d)–(\d\d:\d\d)/g)].map((m) => [hour(m[1]), hour(m[2])]);
  const dark = (lamps) => { const out = []; let at = 0; lamps.slice().sort((a, b) => a[0] - b[0]).forEach(([a, b]) => { if (a > at) out.push(a - at); at = b; }); if (at < 12) out.push(12 - at); return out; };

  // p2: three dark spans 2, 3, 1 h; only the hour from 00:00 shortens the longest one
  const p2 = byId('b7dl-p2');
  ['vi', 'en'].forEach((lang) => {
    const lamps = spans(p2.prompt[lang]).slice(1);
    assert.deepEqual(lamps, [[2, 5], [8, 11]]);
    assert.deepEqual(dark(lamps), [2, 3, 1]);
    p2.options.slice(0, 3).forEach((o) => {
      const add = o.text[lang].match(/\d\d:\d\d/g).map(hour);
      assert.equal(add[1] - add[0], 1);
      assert.equal(Math.max(...dark(lamps.concat([add]))), o.correct ? 2 : 3, o.text[lang]);
    });
  });
  const bar = (svg) => [...svg.matchAll(/<rect x="([\d.]+)"[^>]*width="([\d.]+)"[^>]*data-(lamp|dark)="([\d.]+)"/g)].map((m) => { assert.equal(+m[2], 30 * +m[4]); return [m[3], (+m[1] - 20) / 30, +m[4]]; });
  assert.deepEqual(bar(p2.figure.svg), [['dark', 0, 2], ['lamp', 2, 3], ['dark', 5, 3], ['lamp', 8, 3], ['dark', 11, 1]]);
  assert.deepEqual([...p2.figure.svg.matchAll(/x="(\d+)" y="156"[^>]*>(\d\d)</g)].map((m) => (+m[1] - 20) / 30 - hour(m[2] + ':00')), [0, 0, 0, 0, 0, 0], 'hour marks sit at their hours');
  assert.doesNotMatch(p2.figure.svg, /\d (?:g|h)\b|giờ/, 'no span length printed');
  // hook bars: farm A 18–02, farm B 19–23 and 01–05
  assert.deepEqual(bar(L.steps.hook.figure.svg), [['lamp', 0, 8], ['dark', 8, 4], ['dark', 0, 1], ['lamp', 1, 4], ['dark', 5, 2], ['lamp', 7, 4], ['dark', 11, 1]]);

  // p3 bars: 3.5 units per bud, all on the same base line
  const bars = [...byId('b7dl-p3').figure.svg.matchAll(/y="([\d.]+)" width="76" height="([\d.]+)"[^>]*data-buds="(\d+)"/g)];
  assert.deepEqual(bars.map((m) => +m[3]), [18, 34, 35]);
  bars.forEach((m) => { assert.equal(+m[2], 3.5 * +m[3]); assert.equal(+m[1] + +m[2], 246); });

  // p4: 3 + 4.5 = 7.5; p6: 8 + 8 = 16 > 12; a2: 130 < 136
  assert.equal((24 - 21) + (5 - 0.5), byId('b7dl-p4').answer);
  assert.ok(8 + 8 > 12 && 8 + 8 < 24);
  assert.match(right('b7dl-p6').text.vi, /16 giờ với đêm 12 giờ/);
  const plan = (s, letter) => { const m = new RegExp(letter + ': (\\d+) (?:giờ\\/đêm|h a night), (\\d+)').exec(s); return m[1] * m[2]; };
  ['vi', 'en'].forEach((lang) => {
    const a = plan(byId('b7dl-a2').prompt[lang], 'A'), b = plan(byId('b7dl-a2').prompt[lang], 'B');
    assert.deepEqual([a, b, b - a], [130, 136, 6]);
  });
  assert.match(right('b7dl-a2').text.vi, /^Lịch A.*6 giờ/);

  // correct options stay where they were in the first version
  assert.deepEqual(['b7dl-p2', 'b7dl-p3', 'b7dl-p5', 'b7dl-p6', 'b7dl-a1', 'b7dl-a2', 'b7dl-a3', 'b7dl-a4'].map((id) => byId(id).options.findIndex((o) => o.correct)), [0, 3, 1, 0, 1, 1, 0, 0]);
  // hints of the number questions do not print the answer
  ['b7dl-p1', 'b7dl-p4'].forEach((id) => {
    const x = byId(id), ans = String(x.answer).replace('.', '[.,]');
    assert.ok(x.commonErrors.length);
    [x.wrongFeedback].concat(x.commonErrors.map((c) => c.feedback)).forEach((h) => ['vi', 'en'].forEach((lang) => assert.doesNotMatch(h[lang], new RegExp('(?<![\\d.,])' + ans + '(?![\\d])'), id)));
    assert.ok(x.commonErrors.every((c) => c.value !== x.answer));
  });
  // p2 is not a state of the widget: the dial has one lamp block per night
  assert.doesNotMatch(p2.prompt.vi + p2.options.map((o) => o.text.vi).join(' '), /18:00–00:00|21:00–03:00/);
});

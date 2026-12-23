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
      click() { if (this.listeners.click) this.listeners.click({}); }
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
    : path.join(DIR, '..', 'lessons', 'b7-sweat-refill');
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'widgets.js'), 'utf8'), sandbox);
  vm.runInContext(fs.readFileSync(path.join(baseDir, 'lesson.js'), 'utf8'), sandbox);
  return {
    L: lessons['b7-sweat-refill'],
    mount: widgets['b7-sweat-refill/hydration-pace'],
    model: KL.models['b7-sweat-refill/hydration-pace'],
    doc
  };
}

/* ================= Rule 91: EVERY figure of the lesson and every widget state. ViewBox <= 400 wide; VI >= 21, EN >= 18; estimated text
 * width 0.55 x size x characters; four edges of the canvas (2 px); inside a box the text is at most box width - 16 and stays 6 px off the
 * left and right sides; no two labels on top of each other in VI, EN or VI+EN mode; nested <g transform> measured (text inside a turned or
 * mirrored group fails); VI/EN lines >= 1.1 x size apart; words and decimals always as a vi/en pair ================= */
const VN = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const UNITS = /\b(kg|mL|mm|cm|L)\b/g;
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': contains &amp;amp;');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
  const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const shift = (top, tag) => {
    const r = { k: top.k, x: top.x, y: top.y, odd: top.odd };
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') { r.x += r.k * v[0]; r.y += r.k * (v[1] || 0); }
      else if (t[1] === 'scale' && (v.length === 1 || v[0] === v[1]) && v[0] > 0) r.k *= v[0];
      else r.odd = t[0];   // rotate, mirror, skew: allowed for drawings only
    }
    return r;
  };
  const rects = [], texts = [], stack = [{ k: 1, x: 0, y: 0, bi: 0, odd: '' }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push(Object.assign(shift(top, tok[1]), { bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi }));
    else if (tok[2] !== undefined) {
      const t = shift(top, tok[2]);
      if (!t.odd) rects.push({ x: t.x + t.k * num(tok[2], 'x', 0), y: t.y + t.k * num(tok[2], 'y', 0), w: t.k * num(tok[2], 'width', 0), h: t.k * num(tok[2], 'height', 0) });
    } else {
      const a = tok[3], t = shift(top, a), txt = tok[4].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      assert.doesNotMatch(tok[4], /<tspan/, where + ': tspan is not measured');
      if (!txt) continue;
      assert.ok(!t.odd, where + ' "' + txt + '": text inside ' + t.odd + ' is not measured');
      const cls = (attr(a, 'class') || '').split(' '), fs = t.k * num(a, 'font-size', 0), w = txt.length * 0.55 * fs, x = t.x + t.k * num(a, 'x', 0), y = t.y + t.k * num(a, 'y', 0);
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, x, y, fs, w, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (let id = 1; id <= biId; id++) {
    const v = texts.filter((t) => t.bi === id && t.vi).pop(), e = texts.find((t) => t.bi === id && t.en);
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"');
  }
  const boxes = rects.filter((r) => r.w > 40 && r.h > 25 && r.w < W - 1);
  texts.forEach((t) => {
    const name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    assert.ok(t.vi || t.en ? t.bi : true, name + ': vi/en class outside bi-svg');
    if (!t.en) assert.ok(t.vi || !(VN.test(t.txt) || /\d,\d/.test(t.txt) || /[a-zà-ỹ]{2}/i.test(t.txt.replace(UNITS, ''))), name + ': no vi/en class');
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d)/.test(t.txt), name + ': Vietnamese or decimal comma in EN');
    if (t.vi) assert.ok(!/\d\.\d(?!\d\d)/.test(t.txt), name + ': decimal point in VI');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow y=' + t.y);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(t.w <= box.w - 16, name + ': box overflow, ' + t.w.toFixed(1) + ' > ' + box.w + ' - 16');
      assert.ok(t.l >= box.x + 6 && t.r <= box.x + box.w - 6, name + ': box overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + '] in [' + box.x + ', ' + (box.x + box.w) + ']');
      assert.ok(t.t >= box.y + 2 && t.b <= box.y + box.h - 2, name + ': box top/bottom');
    }
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"')));
  }
  return texts;
}
function allSvgs(root) {   // every svg string below the lesson steps, whatever its key path
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) {
      if (typeof c === 'string' && c.startsWith('<svg')) figs.push([trail + '.' + k, c]); else walk(c, trail + '.' + ((c && c.id) || k));
    }
  })(root, 'steps');
  return figs;
}
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">Nước</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Water</text></g>';
  checkRule91Svg(svg('<rect x="100" y="12" width="200" height="90"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  checkRule91Svg(svg('<g transform="translate(9 9) rotate(20) scale(-1 1)"><rect width="90" height="90"/></g>' + text(200, 56, '1234')), 'pos-turned-drawing');
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  bad(svg(text(385, 56, '1234')), /canvas overflow/);
  bad(svg(text(15, 56, '1234')), /canvas overflow/);
  bad(svg(text(30, 56, '1234', 'text-anchor="end"')), /canvas overflow/);
  bad(svg(text(200, 14, '1234')), /vertical overflow/);
  bad(svg(text(200, 117, '1234')), /vertical overflow/);
  bad(svg('<rect x="20" y="20" width="60" height="60"/>' + text(50, 56, '1234')), /- 16/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(100, 56, '1234')), /box overflow \[/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(70, 78, '1234')), /box top\/bottom/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /not measured/);
  bad(svg('<g transform="scale(-1 1)">' + text(200, 56, '1234') + '</g>'), /not measured/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /label overlap/);
  bad(svg(pair(16, 65)), /font-size 16/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg(text(200, 56, 'Mưa nhiều')), /no vi\/en class/);
  bad(svg(text(200, 56, 'Tuoi cay')), /no vi\/en class/);
  bad(svg(text(200, 56, '2,5 kg')), /no vi\/en class/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">2,5 kg</text></g>'), /without both languages/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">2,5 kg</text><text class="en" x="200" y="65" text-anchor="middle" font-size="18">2,5 kg</text></g>'), /decimal comma in EN/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">2.5 kg</text><text class="en" x="200" y="65" text-anchor="middle" font-size="18">2.5 kg</text></g>'), /decimal point in VI/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
  bad(svg(text(200, 56, '1 &amp;amp; 2')), /amp/);
}
const viTexts = (svg) => checkRule91Svg(svg, 'vi').filter((t) => !t.en).map((t) => t.txt);
const enTexts = (svg) => checkRule91Svg(svg, 'en').filter((t) => !t.vi).map((t) => t.txt);
const wordsOf = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
/* Options within 21 % of each other (listed exceptions = questions this lot did not rewrite), prompts <= 35 words, correct place fixed. */
function checkQuestions(qs, correct, loose) {
  qs.forEach((q) => {
    assert.ok(wordsOf(q.prompt.vi) <= 35, q.id + ' prompt ' + wordsOf(q.prompt.vi) + ' words');
    if (q.type !== 'mcq') return;
    assert.deepEqual(Array.from(q.options, (o) => o.correct === true), Array.from(q.options, (_, i) => i === correct[q.id]), q.id + ' correct place');
    if (loose.includes(q.id)) return;
    for (const lg of ['vi', 'en']) { const n = Array.from(q.options, (o) => o.text[lg].length); assert.ok(Math.max(...n) <= 1.21 * Math.min(...n), q.id + ' ' + lg + ' ' + n); }
  });
}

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

test('b7-sweat-refill (v3): refill widget ctx.done (Rule 81), Rule 77 fonts, math & Rule 72', () => {
  const { L, mount, model, doc } = loadLessonAndWidget();
  assert.ok(L && mount && model);
  assert.equal(L.version, 4);
  assert.equal(L.steps.practice.questions.length, 6);
  assert.equal(L.steps.apply.questions.length, 4);
  assert.equal(L.steps.hook.answer, 1);

  // Independent math verification
  const p2 = L.steps.practice.questions.find((q) => q.id === 'b7sr-p2');
  const num = (s) => Number(s.replace(',', '.'));
  const [before, after, urine, claim] = [/cân (\d+,\d) kg/, /buổi tập, (\d+,\d) kg/, /khoảng (\d,\d) L/, /mất (\d,\d) L/].map((re) => num(re.exec(p2.prompt.vi)[1]));
  const r2 = (x) => Math.round(x * 100) / 100;
  assert.deepEqual([before, after, urine, claim], [65, 63.3, 0.3, 1.7]);
  assert.equal(r2(before - after), claim);
  assert.equal(r2(before - after - urine), 1.4);
  assert.equal(p2.options.findIndex((o) => o.correct), 2);
  assert.deepEqual(Array.from(p2.options, (o) => { const x = /(\d,\d+) L$/.exec(o.text.vi); return x && num(x[1]); }), [r2(claim + urine), null, r2(claim - urine), r2(claim * 1.5)]);
  Array.from(p2.options).forEach((o) => { const x = /([\d.]+) L$/.exec(o.text.en); if (x) assert.equal(Number(x[1]), num(/(\d,\d+) L$/.exec(o.text.vi)[1])); });
  assert.match(p2.prompt.en, /65\.0 kg.*63\.3 kg.*0\.3 L.*1\.7 L/);
  assert.equal(Math.round(((50.0 - 48.8) / 50.0) * 1000) / 10, 2.4);
  assert.equal(1000 / 200, 5);
  assert.equal(L.steps.practice.questions[4].answer, 5);
  assert.equal(Math.round(((1.1 + 0.5) * 1000) / 2), 800);
  assert.equal(L.steps.practice.questions[5].answer, 800);
  assert.equal(Math.round((0.8 * 1.5 * 1000) / 4), 300);

  // Widget model & real DOM interaction (Rule 81: ctx only provides done)
  assert.equal(model.CASES.short.targetMl, 900);
  assert.equal(model.CASES.long.targetMl, 1500);

  const tasks = {};
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  mount(host, { done(id) { tasks[id] = true; } });
  const wrap = host.children[0];
  const svg = wrap.children[1];
  const caseRow = wrap.children[2];
  const ctrlRow = wrap.children[3];
  const btnMinus100 = ctrlRow.children[0];
  const btnPlus100 = ctrlRow.children[1];
  const btnPlus500 = ctrlRow.children[2];
  const btnCheck = ctrlRow.children[3];

  checkRule91Svg(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-initial');
  assert.equal(tasks['refill-short'], undefined);

  // Wrong check at 500 mL should NOT complete task
  btnPlus500.click();
  btnCheck.click();
  assert.equal(tasks['refill-short'], undefined);

  // Dial to 900 mL (+500, +100x4) and check => refill-short done
  btnPlus100.click();
  btnPlus100.click();
  btnPlus100.click();
  btnPlus100.click();
  btnCheck.click();
  assert.equal(tasks['refill-short'], true);
  assert.equal(tasks['refill-long'], undefined);

  // Switch to long match (target 1500 mL): +500 x 3, test -100 +100, check => refill-long done
  caseRow.children[1].click();
  btnPlus500.click();
  btnPlus500.click();
  btnPlus500.click();
  btnMinus100.click();
  btnPlus100.click();
  btnCheck.click();
  assert.equal(tasks['refill-long'], true);
  checkRule91Svg(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-solved');

  // Rule 91 on every figure of the lesson
  const figs = allSvgs(L.steps);
  assert.equal(figs.length, 8);
  figs.forEach(([where, s]) => checkRule91Svg(s, where));

  // Rule 72: Option balance
  assertOptionBalance(L);

  // Related links cover both
  const links = L.steps.summary.links.map((x) => x.lesson);
  assert.ok(links.includes('b7-water-nutrients'));
  assert.ok(links.includes('m7-proportion'));
});

test('b7-sweat-refill: new p2 numbers are used nowhere else, hints of number questions give no answer and no full calculation', () => {
  const { L, model } = loadLessonAndWidget();
  const qs = [...L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...L.steps.practice.questions, ...L.steps.apply.questions];
  checkQuestions(qs, { 'b7sr-w1': 1, 'b7sr-p1': 2, 'b7sr-p2': 2, 'b7sr-p3': 0, 'b7sr-p4': 0, 'b7sr-a1': 0, 'b7sr-a2': 0, 'b7sr-a3': 2, 'b7sr-a4': 1 }, []);
  const rest = JSON.stringify(qs.filter((q) => q.id !== 'b7sr-p2')) + JSON.stringify(L.steps.hook) + JSON.stringify(L.steps.explore);
  ['65,0', '63,3', '1,7 ', '1,4 ', '2,0 L', '2,55'].forEach((s) => assert.ok(!rest.includes(s), s + ' also used elsewhere'));
  Object.values(model.CASES).forEach((c) => [1.7, 1.4, 2.0, 2.55].forEach((x) => { assert.notEqual(c.targetMl, x * 1000); assert.notEqual(c.dropKg, x); }));
  const p5 = qs.find((q) => q.id === 'b7sr-p5'), p6 = qs.find((q) => q.id === 'b7sr-p6');
  [[p5, /\d/], [p6, /\d/]].forEach(([q, re]) => ['vi', 'en'].forEach((lg) => assert.doesNotMatch(q.wrongFeedback[lg], re, q.id + ' hint must stay without numbers')));
  assert.match(p5.prompt.vi, /bù đúng bằng lượng đó/);
  assert.match(p5.prompt.en, /exactly that amount/);
});

test('b7-sweat-refill: safety and no leak: dizzy or faint = stop, cool place, adult; a4 answer is not printed before', () => {
  const { L } = loadLessonAndWidget();
  const note = L.steps.why.blocks.find((b) => b.type === 'callout').text;
  [/chóng mặt/, /ngất/, /dừng ngay/, /chỗ mát/, /gọi người lớn/].forEach((re) => assert.match(note.vi, re));
  [/dizzy/, /faint/, /stop/, /shade/, /call an adult/].forEach((re) => assert.match(note.en, re));
  const a4 = L.steps.apply.questions.find((q) => q.id === 'b7sr-a4');
  const right = a4.options[1].text;
  const earlier = JSON.stringify([L.steps.hook, L.steps.explore, L.steps.why, L.steps.summary, L.steps.practice]);
  assert.ok(!earlier.includes(right.vi) && !earlier.includes(right.en));
  assert.doesNotMatch(right.vi, /dừng|người lớn/, 'a4 no longer asks what the note already prints');
  assert.doesNotMatch(JSON.stringify(L.steps), /3 L nước một hơi|3 L of water in one go/);
});

test('b7-sweat-refill: pictures show the data in VI and in EN; the p1 picture gives neither the drop nor the percentage', () => {
  const { L } = loadLessonAndWidget();
  const hook = L.steps.hook.figure.svg, p1 = L.steps.practice.questions[0].figure.svg;
  ['Giảm 1,2 kg', 'Giảm 0,4 kg', 'Bạn A (50 kg)', 'Bạn B (50 kg)'].forEach((s) => assert.ok(viTexts(hook).includes(s), s));
  ['Lost 1.2 kg', 'Lost 0.4 kg', 'Player A (50 kg)', 'Player B (50 kg)'].forEach((s) => assert.ok(enTexts(hook).includes(s), s));
  assert.ok(viTexts(p1).includes('50,0 kg') && viTexts(p1).includes('48,8 kg') && enTexts(p1).includes('50.0 kg') && enTexts(p1).includes('48.8 kg'));
  assert.doesNotMatch(viTexts(p1).concat(enTexts(p1)).join(' '), /1[,.]2|2[,.]4|%/);
  allSvgs(L.steps).forEach(([where, s]) => assert.match(s, /data-role="(player|scale|glass|drop)"/, where + ' is a picture, not only text boxes'));
  assert.equal((hook.match(/data-role="drop"/g) || []).length, 0, 'the hook picture does not hint who lost more');
  assert.equal((hook.match(/data-role="player"/g) || []).length, 2);
  assert.equal((L.steps.why.blocks[0].items[1].svg.match(/data-role="glass"/g) || []).length, 5, '1 in play, 1 in hand, 3 in the row');
});

test('b7-sweat-refill: Rule 91 negative cases', rule91Negatives);

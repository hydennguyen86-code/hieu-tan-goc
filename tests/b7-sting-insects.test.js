/* Tests for b7-sting-insects: 2-tab model, beetle/wasp counts & nest in SVG, rainy-season laundry picture,
 * severe signs + 115 in both languages, Rule 91 on all figures in three language modes, Rule 92, DOM mount & ctx.done paths. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL, ctx: vmCtx } = load({ lessons: ['b7-sting-insects'] });
const lesson = KL.lessons['b7-sting-insects'];
const W = KL.widgets['b7-sting-insects/insect-guard'];
const M = W.model;
const steps = lesson.steps;
const checks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const allQs = checks.concat(practice, apply);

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

test('structure, ids, manifest links and hook.answer = 1', () => {
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b7-sting-insects');
  assert.equal(lesson.version, 2);
  assert.equal(steps.hook.answer, 1);
  assert.equal(allQs.length, 10);
  allQs.forEach((q) => assert.ok(q.id.startsWith('b7si-'), q.id));
  const linked = steps.summary.links.map((l) => l.lesson);
  ['b7-responses', 'b6-animals', 'b7-reproduction'].forEach((id) => {
    assert.ok(linked.includes(id), 'summary links to ' + id);
  });
});

test('widget model & SVG counts match exactly for room beetles and wasp near nest', () => {
  const cases = [
    { screen: false, curtain: false, lamp: true, exp: 6 },
    { screen: false, curtain: true, lamp: true, exp: 3 },
    { screen: false, curtain: false, lamp: false, exp: 2 },
    { screen: false, curtain: true, lamp: false, exp: 0 },
    { screen: true, curtain: false, lamp: true, exp: 0 }
  ];
  cases.forEach((c) => {
    assert.equal(M.beetlesInRoom(c), c.exp);
    const svg = M.drawRoom(c);
    const drawn = (svg.match(/data-role="beetle"/g) || []).length;
    assert.equal(drawn, c.exp, 'drawn beetles match model');
    checkRule91Svg(svg, 'room/' + JSON.stringify(c));
  });

  ['swat', 'still'].forEach((act) => {
    const res = M.waspResponse(act);
    const svg = M.drawWaspScene(act);
    const wasps = (svg.match(/data-role="wasp"/g) || []).length;
    const waves = (svg.match(/data-role="pheromone-wave"/g) || []).length;
    assert.equal(wasps, res.wasps);
    assert.equal(waves > 0, res.pheromone);
    assert.ok(/data-role="nest"/.test(svg), 'wasp scene depicts nest context');
    checkRule91Svg(svg, 'wasp/' + act);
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

    /* 1 click: close screen -> 0 beetles */
    findRole(host, 'toggle-screen').onclick();
    assert.ok(done.includes('task-room-zero'));

    /* 2 clicks: switch to wasp tab, pick stand still */
    findRole(host, 'tab-wasp').onclick();
    findRole(host, 'wasp-still').onclick();
    assert.ok(done.includes('task-wasp-calm'));
  } finally {
    vmCtx.document = prevDoc;
    KL.i18n.node = prevNode;
  }
});

const byId = Object.fromEntries(allQs.map((q) => [q.id, q]));
const CORRECT = { 'b7si-c1': 0, 'b7si-c2': 0, 'b7si-p1': 0, 'b7si-p2': 0, 'b7si-p5': 0, 'b7si-a1': 0, 'b7si-a2': 0, 'b7si-a3': 0 };
const strings = [];
(function walk(v) {
  if (!v || typeof v !== 'object') return;
  if (typeof v.vi === 'string' && typeof v.en === 'string') strings.push(v);
  Object.keys(v).forEach((k) => walk(v[k]));
})(steps);

test('safety: severe signs, tell an adult and 115 are in the warning box in VI and in EN; 112 and month claims are gone', () => {
  const box = steps.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(box.length, 1);
  const { vi, en } = box[0].text;
  [/khó thở/i, /sưng môi/i, /mặt/i, /chóng mặt/i, /ngất/i, /nhiều vết đốt/i, /báo người lớn/i, /\*\*115\*\*/].forEach((re) => assert.match(vi, re));
  [/trouble breathing/i, /swollen lips/i, /face/i, /dizziness/i, /fainting/i, /many stings/i, /tell an adult/i, /\*\*115\*\*/].forEach((re) => assert.match(en, re));
  assert.ok(wordsOf(vi) <= 45, 'callout ' + wordsOf(vi));
  assert.match(byId['b7si-p5'].options[0].text.vi, /người lớn.*115/);
  assert.match(steps.apply.mission.vi + steps.apply.mission.en, /115/);
  strings.forEach((s) => {
    assert.doesNotMatch(s.vi + ' ' + s.en, /\b112\b/);
    assert.doesNotMatch(s.vi, /Bệnh viện Da liễu|Hội Chữ thập đỏ|tháng (7|9|10)\b/i, s.vi);
    assert.doesNotMatch(s.en, /National Hospital|Red Cross|\b(July|September|October)\b/, s.en);
  });
});

test('questions: correct places kept, balanced options, short prompts, no answer copied from the chains', () => {
  checkQuestions(allQs, CORRECT, []);
  const before = steps.why.blocks.filter((b) => b.type !== 'check').map((b) => JSON.stringify(b)).join(' ') + JSON.stringify(steps.explore) + JSON.stringify(M.waspResponse('swat').note);
  ['b7si-c1', 'b7si-c2', 'b7si-p1', 'b7si-p2', 'b7si-a1', 'b7si-a2', 'b7si-a3'].forEach((id) => ['vi', 'en'].forEach((lg) =>
    assert.ok(!before.includes(byId[id].options[CORRECT[id]].text[lg]), id + ' answer already printed')));
  assert.match(byId['b7si-c2'].options[0].text.vi, /Nọc.*mùi báo động/);
  assert.doesNotMatch(JSON.stringify(byId['b7si-c2']), /[\s"]áo[\s",.]|shirt|sleeve|cloth/, 'no claim about scent on clothes');
  const cards = byId['b7si-p4'].items;
  assert.deepEqual(Array.from(cards, (c) => c.bucket), ['do', 'avoid', 'do', 'avoid', 'avoid', 'do']);
  assert.doesNotMatch(byId['b7si-p3'].wrongFeedback.vi, /xà phòng|thổi|gạt|bác sĩ/, 'the hint does not list the order');
});

test('a2 picture: three garments on one line at night in the rainy season, and no beetle that would give the answer', () => {
  const svg = byId['b7si-a2'].figure.svg;
  const line = /data-role="line" d="M(\d+) (\d+) H(\d+)"/.exec(svg).slice(1).map(Number);
  const cloth = [...svg.matchAll(/data-role="cloth" d="M(\d+) (\d+) H(\d+)/g)].map((m) => m.slice(1).map(Number));
  assert.equal(cloth.length, 3);
  cloth.forEach(([x0, y, x1], i) => {
    assert.equal(y, line[1], 'garment ' + i + ' hangs on the line');
    assert.ok(x0 >= line[0] && x1 <= line[2] && (!i || x0 > cloth[i - 1][2]), 'garment ' + i + ' apart from its neighbour');
  });
  assert.doesNotMatch(svg, /data-role="(beetle|crushed)"/);
  assert.ok(viTexts(svg).join(' ').includes('Mùa mưa') && enTexts(svg).join(' ').includes('Rainy season'));
});

test('drawings: insects have 6 legs; the crushed and the intact beetle differ; a1 picture shows no lamp on the porch', () => {
  const figs = allSvgs(steps);
  let insects = 0;
  figs.forEach(([where, svg]) => {
    const n = (svg.match(/data-role="(beetle|wasp)"/g) || []).length;
    assert.equal((svg.match(/data-legs="6"/g) || []).length, n, where);
    insects += n;
    [...svg.matchAll(/data-legs="6" d="([^"]+)"/g)].forEach((m) => assert.equal(m[1].split('M').length - 1, 6, where + ' leg strokes'));
  });
  assert.ok(insects >= 12);
  const [light, crush] = steps.why.blocks[1].items.map((i) => i.svg);
  assert.equal((light.match(/data-role="beetle"/g) || []).length, 3);
  assert.equal((crush.match(/data-role="beetle"/g) || []).length, 1);
  assert.equal((crush.match(/data-role="crushed"/g) || []).length, 1);
  assert.match(crush, /data-role="fluid"/);
  const nest = steps.why.blocks[3].items[0].svg;
  assert.equal((nest.match(/data-role="wasp"/g) || []).length, 4);
  assert.equal((nest.match(/data-role="wave"/g) || []).length, 2);
  assert.match(nest, /data-role="nest"/);
  const bulbs = [...byId['b7si-a1'].figure.svg.matchAll(/data-role="bulb" cx="(\d+)"/g)].map((m) => +m[1]);
  assert.ok(bulbs.length === 1 && bulbs[0] < 200, 'only the field trap has a lamp');
});

test('every lesson SVG passes Rule 91 in VI, EN and VI+EN, and Rule 92 no raw lesson IDs', () => {
  const figs = allSvgs(steps);
  assert.equal(figs.length, 15);
  figs.forEach(([p, svg]) => {
    assert.match(svg, /^<svg viewBox="0 0 400 \d+"/, p);
    assert.ok(!/b7-responses/.test(svg), p + ' Rule 92: no raw lesson ID in SVG');
    checkRule91Svg(svg, p);
  });
  const light = steps.why.blocks[1].items[0].svg;
  assert.match(light, /<rect x="12" y="12" width="376" height="58" rx="10" fill="#fef3c7"/, 'title panel is light: css paints EN grey');
  const q1 = byId['b7si-a1'];
  assert.ok(!/b7-responses/.test(q1.prompt.vi) && !/b7-responses/.test(q1.prompt.en), 'Rule 92: no raw lesson ID in a1 prompt');
});

test('Rule 91 SVG validator negative self-tests', rule91Negatives);

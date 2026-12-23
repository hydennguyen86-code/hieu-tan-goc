/* [Opus-C] Pure model of the atom workshop (lessons/c7-atom/widgets.js), incl. scientific correctness. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-atom'] });
const m = KL.widgets['c7-atom/builder'].model;

test('the proton number alone decides the element', () => {
  assert.equal(m.element(6).symbol, 'C');
  assert.equal(m.element(8).vi, 'oxygen');
  assert.equal(m.element(11).en, 'sodium');
  assert.equal(m.element(19).symbol, 'K');
  assert.equal(m.element(0), null);
  // adding neutrons or electrons never changes the element
  let a = { p: 6, n: 6, e: 6 };
  a = m.change(a, 'n', +1); assert.equal(m.element(a.p).symbol, 'C');
  a = m.change(a, 'e', +1); assert.equal(m.element(a.p).symbol, 'C');
  a = m.change(a, 'p', +1); assert.equal(m.element(a.p).symbol, 'N');
});

test('charge = protons - electrons; neutral when equal; neutrons do not matter', () => {
  assert.equal(m.charge({ p: 8, n: 8, e: 8 }), 0);
  assert.equal(m.neutral({ p: 8, n: 8, e: 8 }), true);
  assert.equal(m.charge({ p: 8, n: 8, e: 9 }), -1);
  assert.equal(m.charge({ p: 11, n: 12, e: 10 }), 1);
  assert.equal(m.charge({ p: 6, n: 0, e: 6 }), m.charge({ p: 6, n: 20, e: 6 }));
});

test('mass in amu is about protons + neutrons; electrons are negligible and the nucleus holds >99.9%', () => {
  assert.equal(m.massRounded({ p: 6, n: 6, e: 6 }), 12);
  assert.equal(m.massRounded({ p: 8, n: 8, e: 8 }), 16);
  assert.equal(m.massRounded({ p: 1, n: 0, e: 1 }), 1);
  assert.ok(m.E_MASS > 1 / 2000 && m.E_MASS < 1 / 1800);
  assert.ok(Math.abs(m.mass({ p: 8, n: 8, e: 8 }) - 16) < 0.01);
  assert.ok(m.nucleusShare({ p: 1, n: 0, e: 1 }) > 0.999);
});

test('shells fill 2, 8, 8, 2 for the first 20 electrons', () => {
  const expect = { 1: [1], 2: [2], 3: [2, 1], 6: [2, 4], 10: [2, 8], 11: [2, 8, 1], 13: [2, 8, 3], 17: [2, 8, 7], 18: [2, 8, 8], 19: [2, 8, 8, 1], 20: [2, 8, 8, 2] };
  Object.keys(expect).forEach((e) => assert.deepEqual(Array.from(m.shells(+e)), expect[e], 'e=' + e));
  assert.deepEqual(Array.from(m.shells(0)), []);
  for (let e = 0; e <= 20; e++) {
    const s = m.shells(e);
    assert.equal(s.reduce((a, b) => a + b, 0), e);
    s.forEach((k, i) => assert.ok(k <= m.SHELL_CAP[i]));
  }
});

test('common neutron numbers: hydrogen has none, neutrons often differ from protons', () => {
  assert.equal(m.element(1).commonN, 0);
  assert.equal(m.element(6).commonN, 6);
  assert.equal(m.element(11).commonN, 12);
  assert.equal(m.element(17).commonN, 18);
  // mass numbers of the most common atoms
  const A = [1, 4, 7, 9, 11, 12, 14, 16, 19, 20, 23, 24, 27, 28, 31, 32, 35, 40, 39, 40];
  for (let z = 1; z <= 20; z++) assert.equal(z + m.element(z).commonN, A[z - 1], 'Z=' + z);
});

test('changes are clamped to the workshop range', () => {
  assert.equal(JSON.stringify(m.change({ p: 0, n: 0, e: 0 }, 'p', -1)), JSON.stringify({ p: 0, n: 0, e: 0 }));
  assert.equal(m.change({ p: 20, n: 0, e: 0 }, 'p', +1).p, 20);
  assert.equal(m.change({ p: 0, n: 24, e: 0 }, 'n', +1).n, 24);
});

/* Ideas added 08/12/2026 (PhET Build an Atom, OpenSciEd 7.1, idea only; see docs/spec-lop7/c7-atom.md). */
const lesson = KL.lessons['c7-atom'];
const S = lesson.steps;
const VI_MARKS = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

test('open-source ideas (08/12/2026): placed right, counts within limits, old ids kept', () => {
  assert.equal(lesson.version, 6);
  assert.ok(S.why.blocks.length <= 14);
  const bi = S.why.blocks.findIndex((b) => b.type === 'figure' && /Nặng thêm/.test(b.svg));
  assert.ok(bi > 0 && S.why.blocks[bi - 1].type === 'chain');
  assert.equal(S.why.blocks[bi + 1].question.id, 'c-count');
  const p = S.practice.questions.map((q) => q.id);
  assert.deepEqual(Array.from(p), ['p-neutral', 'p-error', 'c7-at-err-neutron-element', 'p-neutron', 'c7-at-whatif-add-proton', 'p-aluminium', 'p-mass', 'p-sort']);
  assert.deepEqual(Array.from(S.apply.questions.map((q) => q.id)), ['a-balloon', 'a-microscope', 'a-carbon', 'a-atom-shell-sort', 'a-own']);
});

test('new questions: one right answer, bilingual, pictures marked and counted, no out-of-grade words', () => {
  ['c7-at-err-neutron-element', 'c7-at-whatif-add-proton'].forEach((id) => {
    const q = S.practice.questions.find((x) => x.id === id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, id);
    const txt = JSON.stringify(q);
    assert.ok(!/\bion\b|đồng vị|isotope/i.test(txt.replace(q.figure.svg, '')), id);
    assert.match(q.figure.svg, /Minh hoạ/);
    assert.ok([...q.figure.svg.matchAll(/<text class="vi"[^>]*font-size="(\d+)"/g)].every((m) => +m[1] >= 18));
    q.options.forEach((o) => { assert.ok(!VI_MARKS.test(o.text.en) && !VI_MARKS.test(o.feedback.en)); });
  });
  const err = S.practice.questions.find((x) => x.id === 'c7-at-err-neutron-element').figure.svg;
  assert.equal((err.match(/fill="#dc2626" stroke="#fff"/g) || []).length, 12, '6 + 6 protons drawn');
  assert.equal((err.match(/fill="#94a3b8" stroke="#fff"/g) || []).length, 13, '6 + 7 neutrons drawn');
  assert.ok(!/cùng carbon|same carbon/i.test(err), 'picSameElement must not spoil the answer');
  const add = S.practice.questions.find((x) => x.id === 'c7-at-whatif-add-proton').figure.svg;
  assert.match(add, />\+8</); assert.match(add, />\+7</);
  assert.equal((add.match(/r="6" fill="#2563eb"/g) || []).length, 16, '8 electrons on each side');
  assert.doesNotMatch(err.replace(/<[^>]+>/g, ' '), /cùng 6p|same 6p/i, 'the picture must not hand over the reason');
});

/* Nội dung sau đợt rà NC-NEON-24: mọi số được tính lại từ mô hình, không chép. */
const Q = (id) => S.practice.questions.concat(S.apply.questions).find((q) => q.id === id);
const right = (id) => { const o = Q(id).options; assert.equal(o.filter((x) => x.correct).length, 1, id); assert.equal(o[0].correct, true, id); return o[0]; };
const atomIn = (t) => { const [, p, n, e] = t.match(/(\d+) proton, (\d+) neutron, (\d+) electron/).map(Number); return { p, n, e }; };
const plain = (svg) => svg.replace(/<[^>]+>/g, ' ');

test('p-neutral: 17 electrons balance 17 protons; the prompt does not give the electron number', () => {
  const q = Q('p-neutral'), cl = m.element(17);
  assert.equal(cl.vi, 'chlorine');
  assert.match(q.prompt.vi, new RegExp('chlorine có ' + cl.z + ' proton .* ' + cl.commonN + ' neutron'));
  assert.match(right('p-neutral').text.vi, new RegExp('vỏ có ' + cl.z + ' electron'));
  assert.doesNotMatch(q.prompt.vi + q.prompt.en, /electron/i);
});

test('p-neutron: lithium +1 neutron −1 electron stays lithium, 1 amu heavier, charge +1', () => {
  const a = atomIn(Q('p-neutron').prompt.vi);
  assert.ok(m.neutral(a));
  const b = m.change(m.change(a, 'n', +1), 'e', -1);
  assert.equal(m.element(b.p).vi, 'lithium');
  assert.equal(m.massRounded(b) - m.massRounded(a), 1);
  assert.equal(m.charge(b), 1);
  assert.match(right('p-neutron').text.vi, /Vẫn là lithium, nặng thêm khoảng 1 amu và mang điện dương/);
  assert.equal(m.element(b.e).vi, 'helium');   // phương án sai: giống helium về số electron
});

test('c7-at-whatif-add-proton: oxygen −1 proton is nitrogen with charge −1', () => {
  const a = atomIn(Q('c7-at-whatif-add-proton').prompt.vi), b = m.change(a, 'p', -1);
  assert.equal(m.element(a.p).vi, 'oxygen'); assert.ok(m.neutral(a));
  assert.equal(m.element(b.p).vi, 'nitrogen'); assert.equal(m.charge(b), -1);
  assert.match(right('c7-at-whatif-add-proton').text.vi, /nitrogen\) và mang điện âm/);
  assert.match(Q('c7-at-whatif-add-proton').explain.vi, new RegExp(b.p + ' − ' + b.e + ' = −1'));
  assert.doesNotMatch(plain(Q('c7-at-whatif-add-proton').figure.svg), /nitrogen/i);
});

test('a-carbon: 1 000 neutral carbon atoms lose 5 electrons; the figure does not print the counts', () => {
  const q = Q('a-carbon'), z = [...Array(20).keys()].map((i) => i + 1).find((p) => m.element(p).vi === 'carbon');
  const num = (t) => [...t.replace(/(\d)[ ,](?=\d{3})/g, '$1').matchAll(/\d+/g)].map((x) => +x[0]);
  const [atoms, lost] = num(q.prompt.vi);
  assert.deepEqual(num(q.prompt.en), [atoms, lost]);
  const want = [z * atoms, z * atoms - lost];
  ['vi', 'en'].forEach((l) => assert.deepEqual(num(right('a-carbon').text[l]), want));
  q.options.slice(1).forEach((o) => assert.notDeepEqual(num(o.text.vi), want));
  assert.doesNotMatch(plain(q.figure.svg) + q.figure.alt.vi + q.figure.alt.en, /6[ ,]?0\d\d|5[ ,]?995|\+6/);
});

test('a-atom-shell-sort: tiles show the right number of electrons but no shell ring; buckets match the model', () => {
  const q = Q('a-atom-shell-sort');
  assert.equal(q.items.length, 6);
  q.items.forEach((it) => {
    const e = +it.text.vi.match(/(\d+) electron/)[1];
    assert.equal(it.bucket, 'b' + m.shells(e).length, it.text.vi);
    assert.equal(m.element(e).vi, it.text.vi.split(' ')[0].toLowerCase());
    assert.equal((it.svg.match(/<circle[^>]*fill="#2563eb"/g) || []).length, e, it.text.vi);
    assert.doesNotMatch(it.svg, /fill="none"/, 'no ring to count');
    assert.match(it.svg, new RegExp('font-size="28"[^>]*>\\+' + e + '<'));
    assert.doesNotMatch(it.alt.vi + it.alt.en, /\d (lớp|shell)/);
  });
});

test('a-own: gold is 79 + 118 = 197 amu, kept out of the prompt and the figure', () => {
  const q = Q('a-own');
  assert.equal(q.kind, 'find-error');
  const [p, n, mass] = q.points[1].vi.match(/\d+/g).map(Number);
  assert.equal(p, 79); assert.equal(p + n, mass);
  assert.match(q.model.vi, new RegExp('khoảng ' + mass + ' amu'));
  assert.doesNotMatch(q.prompt.vi + plain(q.figure.svg) + q.figure.alt.vi, /amu|hạt nhân|197|nặng/);
});

test('teaching text does not answer a-microscope; nuclei are labelled +n, carbon is drawn 2, 4', () => {
  const callouts = S.why.blocks.filter((b) => b.type === 'callout').map((b) => b.text.vi + b.text.en).join(' ');
  assert.doesNotMatch(callouts, /kính hiển vi|microscope/i);
  const all = [];
  (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.svg === 'string') all.push(o.svg); Object.values(o).forEach(walk); })(lesson);
  all.forEach((x) => assert.doesNotMatch(x, />\d+\+</));
  const mass = S.why.blocks.filter((b) => b.type === 'chain')[1].items[4].svg;
  const rings = [...mass.matchAll(/<circle cx="110" cy="110" r="(\d+)" fill="none"/g)].map((x) => +x[1]);
  const dots = [...mass.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="5" /g)].map((x) => Math.round(Math.hypot(x[1] - 110, x[2] - 110)));
  assert.deepEqual(rings.map((r) => dots.filter((d) => d === r).length), Array.from(m.shells(6)));
});

/* Luật 91: khung rộng <= 400, cỡ chữ, vừa khung theo text-anchor (cộng dồn <g transform>), giãn dòng VI/EN >= 1,1 */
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
  texts.forEach(({ txt, x, y, fs, anchor }) => {
    const min = W < 400 ? 28 : 18;   // lớp 7: VI và EN >= 18 ở khung 400, >= 28 trong ô 200
    assert.ok(fs >= min - 1e-6, where + ' font-size ' + fs + ' < ' + min + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 6 - 1e-6 && right <= box.x + box.w - 6 + 1e-6,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
    }
  });
}

test('luật 91: chữ SVG đủ cỡ, vừa khung theo text-anchor, giãn dòng VI/EN (+ các ca phủ định)', () => {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string' && !/<image\b/.test(v.svg)) figs.push([trail, v.svg]);
    for (const [k, c] of Object.entries(v)) walk(c, trail + '.' + k);
  })(lesson, 'lesson');
  assert.ok(figs.length >= 38, 'figures found: ' + figs.length);
  figs.forEach(([trail, svg]) => checkSvgTextBounds(svg, trail));
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="18">Vỏ</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Shell</text></g>';
  checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 60) + '</g>'), 'pos');
  const bad = (w, inner, re) => assert.throws(() => checkSvgTextBounds(svg(w, inner), 'neg'), re);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="200" y="56" text-anchor="middle" font-size="18">Lệch phải</text>', /box overflow/);
  bad(400, '<text x="30" y="56" text-anchor="middle" font-size="18">Tràn mép</text>', /canvas overflow/);
  bad(400, '<text x="370" y="56" text-anchor="middle" font-size="18">Lệch phải</text>', /canvas overflow/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="18">Electron</text></g></g>', /canvas overflow/);
  bad(400, pair(17, 62), /font-size 17 < 18/);
  bad(400, pair(18, 59), /VI\/EN gap/);
  bad(400, '<g transform="scale(0.5)"><text x="200" y="56" font-size="18">Vỏ</text></g>', /font-size 9 < 18/);
  bad(200, '<text x="100" y="76" text-anchor="middle" font-size="16">+11</text>', /font-size 16 < 28/);
  bad(680, '<text x="340" y="100" text-anchor="middle" font-size="18">test</text>', /width 680/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="18">p &amp;amp; n</text>', /amp/);
});

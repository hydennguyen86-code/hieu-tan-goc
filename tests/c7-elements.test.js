/* [Opus-C] Pure model + data of the periodic-table widget (lessons/c7-elements/widgets.js). Every cell is checked. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-atom', 'c7-elements'] });
const m = KL.widgets['c7-elements/table'].model;

// Independent reference: Z, symbol, IUPAC name, school-rounded mass, shells, period, A-group, kind
const REF = [
  [1, 'H', 'hydrogen', 1, [1], 1, 'IA', 'nonmetal'], [2, 'He', 'helium', 4, [2], 1, 'VIIIA', 'noble'],
  [3, 'Li', 'lithium', 7, [2, 1], 2, 'IA', 'metal'], [4, 'Be', 'beryllium', 9, [2, 2], 2, 'IIA', 'metal'],
  [5, 'B', 'boron', 11, [2, 3], 2, 'IIIA', 'nonmetal'], [6, 'C', 'carbon', 12, [2, 4], 2, 'IVA', 'nonmetal'],
  [7, 'N', 'nitrogen', 14, [2, 5], 2, 'VA', 'nonmetal'], [8, 'O', 'oxygen', 16, [2, 6], 2, 'VIA', 'nonmetal'],
  [9, 'F', 'fluorine', 19, [2, 7], 2, 'VIIA', 'nonmetal'], [10, 'Ne', 'neon', 20, [2, 8], 2, 'VIIIA', 'noble'],
  [11, 'Na', 'sodium', 23, [2, 8, 1], 3, 'IA', 'metal'], [12, 'Mg', 'magnesium', 24, [2, 8, 2], 3, 'IIA', 'metal'],
  [13, 'Al', 'aluminium', 27, [2, 8, 3], 3, 'IIIA', 'metal'], [14, 'Si', 'silicon', 28, [2, 8, 4], 3, 'IVA', 'nonmetal'],
  [15, 'P', 'phosphorus', 31, [2, 8, 5], 3, 'VA', 'nonmetal'], [16, 'S', 'sulfur', 32, [2, 8, 6], 3, 'VIA', 'nonmetal'],
  [17, 'Cl', 'chlorine', 35.5, [2, 8, 7], 3, 'VIIA', 'nonmetal'], [18, 'Ar', 'argon', 40, [2, 8, 8], 3, 'VIIIA', 'noble'],
  [19, 'K', 'potassium', 39, [2, 8, 8, 1], 4, 'IA', 'metal'], [20, 'Ca', 'calcium', 40, [2, 8, 8, 2], 4, 'IIA', 'metal']
];

test('every one of the 20 cells: Z, symbol, name, mass, shells, period, group, kind', () => {
  assert.equal(m.COUNT, 20);
  REF.forEach(([z, sym, name, mass, shells, period, group, kind]) => {
    const e = m.element(z);
    assert.equal(e.z, z); assert.equal(e.symbol, sym, 'Z=' + z); assert.equal(e.name, name, 'Z=' + z);
    assert.equal(e.mass, mass, 'mass Z=' + z); assert.deepEqual(Array.from(e.shells), shells, 'shells Z=' + z);
    assert.equal(e.period, period, 'period Z=' + z); assert.equal(m.groupName(z), group, 'group Z=' + z);
    assert.equal(e.kind, kind, 'kind Z=' + z);
  });
});

test('period = number of shells; A-group = outer electrons, except helium in VIIIA', () => {
  for (let z = 1; z <= 20; z++) {
    const e = m.element(z);
    assert.equal(e.period, e.shells.length);
    if (z !== 2) assert.equal(e.group, e.outer);
  }
  assert.equal(m.element(2).outer, 2); assert.equal(m.group(2), 8);
});

test('the table is ordered by proton number, not by mass (Ar before K)', () => {
  const inv = Array.from(m.massInversions(), (p) => p.join('>'));
  assert.deepEqual(inv, ['Ar>K']);
  assert.ok(m.element(18).mass > m.element(19).mass);
});

test('grid positions are unique and same-group elements share outer electrons', () => {
  const seen = {};
  for (let z = 1; z <= 20; z++) {
    const p = m.position(z), key = p.row + ',' + p.col;
    assert.ok(!seen[key], 'two elements in cell ' + key); seen[key] = true;
    assert.equal(m.atPosition(p.row, p.col), z);
  }
  assert.equal(m.element(11).outer, m.element(19).outer);     // Na and K
  assert.notEqual(m.element(11).outer, m.element(12).outer);  // Na and Mg
  assert.equal(m.element(9).group, m.element(17).group);       // F and Cl
});

test('mystery check reports row / column agreement', () => {
  assert.equal(m.check(16, 16).ok, true);
  const r = m.check(16, 8);   // S vs O: same group, different period
  assert.equal(r.ok, false); assert.equal(r.sameGroup, true); assert.equal(r.samePeriod, false);
  const q = m.check(16, 15);  // S vs P: same period, different group
  assert.equal(q.samePeriod, true); assert.equal(q.sameGroup, false);
});

test('data agrees with the atom workshop of the previous lesson', () => {
  const atom = KL.widgets['c7-atom/builder'].model;
  for (let z = 1; z <= 20; z++) {
    assert.equal(atom.element(z).symbol, m.element(z).symbol);
    assert.equal(atom.element(z).en, m.element(z).name);
    assert.deepEqual(Array.from(atom.shells(z)), Array.from(m.element(z).shells));
  }
  assert.equal(m.massText(35.5, 'vi'), '35,5'); assert.equal(m.massText(35.5, 'en'), '35.5');
});

/* Nguồn mở đợt 3 nhóm F (11/12/2026): PhET Build an Atom và OpenSciEd 7.1, chỉ lấy ý. */
test('nguồn mở đợt 3: Mg + 1 p + 1 e = Al (13) and N (7 p) vs O (8 p), pictures match', () => {
  const lesson = KL.lessons['c7-elements'], s = lesson.steps;
  assert.equal(lesson.version, 7);
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
  const P = s.practice.questions.map((q) => q.id), A = s.apply.questions.map((q) => q.id);
  assert.equal(P[P.indexOf('p-same-element') + 1], 'c7-el-whatif-add-proton-mg');
  assert.equal(A[A.indexOf('a-salt') + 1], 'c7-el-apply-n-vs-o');
  assert.ok(P.length <= 8 && s.apply.questions.filter((q) => q.type !== 'open').length <= 5);
  const q = (id) => s.practice.questions.concat(s.apply.questions).find((x) => x.id === id);
  const right = (id) => q(id).options.filter((o) => o.correct);
  const mg = q('c7-el-whatif-add-proton-mg'), no = q('c7-el-apply-n-vs-o');
  assert.equal(mg.kind, 'what-if'); assert.equal(no.kind, 'real-world');
  [mg, no].forEach((x) => assert.equal(right(x.id).length, 1));
  assert.equal(right('c7-el-whatif-add-proton-mg')[0].text.en, 'Aluminium (Al), with 13 protons');
  assert.equal(m.element(12).symbol, 'Mg'); assert.equal(m.element(12 + 1).symbol, 'Al');
  assert.equal(right('c7-el-apply-n-vs-o')[0].text.en, 'Their atoms have different numbers of protons in the nucleus');
  assert.equal(m.element(7).symbol, 'N'); assert.equal(m.element(7).mass, 14);
  assert.equal(m.element(8).symbol, 'O'); assert.equal(m.element(8).mass, 16);
  // picture: 12 -> 13 with "?" for the symbol (no "Al" shown), +1 p and +1 e; N 7 p 14 amu, O 8 p 16 amu
  assert.match(mg.figure.svg, />12</); assert.match(mg.figure.svg, />12 p</); assert.match(mg.figure.svg, />13 p</);
  assert.match(mg.figure.svg, />\+ 1 p</); assert.match(mg.figure.svg, />\+ 1 e</); assert.match(mg.figure.svg, />\?</);
  assert.doesNotMatch(mg.figure.svg, />Al</);
  ['>N<', '>7 p<', '>14 amu<', '>O<', '>8 p<', '>16 amu<'].forEach((t) => assert.ok(no.figure.svg.includes(t), t));
  [mg, no].forEach((x) => [...x.figure.svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((f) => assert.ok(+f[1] >= 18, x.id)));
});

/* Lô 21: câu đổi nội dung chấm, và hình / alt / phần dạy không nói trước đáp án */
test('lô 21: p-mass-order dùng cặp mới, p-count và p-kinds đúng dữ liệu, hình không giải hộ', () => {
  const lesson = KL.lessons['c7-elements'], s = lesson.steps;
  const q = (id) => s.practice.questions.concat(s.apply.questions).find((x) => x.id === id);
  // tellurium Z 52, 127.60 -> 128 amu; iodine Z 53, 126.90 -> 127 amu
  const mo = q('p-mass-order'), ok = mo.options.filter((o) => o.correct);
  assert.equal(ok.length, 1);
  assert.equal(ok[0].text.en, 'Tellurium (128 amu) sits before iodine (127 amu)');
  assert.equal(ok[0].text.vi, 'Tellurium (128 amu) đứng trước iodine (127 amu)');
  assert.match(ok[0].feedback.en, /52 protons and iodine 53/); assert.match(ok[0].feedback.vi, /52 proton còn iodine có 53/);
  assert.match(mo.prompt.vi, /không cần nhớ/); assert.match(mo.prompt.en, /do not need to memorise/);
  const before = JSON.stringify([s.hook, s.explore, s.why, s.summary]);
  assert.doesNotMatch(before, /tellurium|iodine/i);
  assert.doesNotMatch(mo.figure.svg + mo.figure.alt.vi + mo.figure.alt.en, />Ar<|>K<|\d\d amu|≈|>Te<|>I</);
  // period 4, group IIA -> Z = 20 in the widget model; the picture gives neither the shells nor the outer electrons
  const pc = q('p-count'), z = m.atPosition(3, 1);
  assert.equal(z, 20); assert.equal(pc.answer, m.element(z).shells.reduce((a, b) => a + b, 0));
  assert.doesNotMatch(pc.figure.svg + pc.figure.alt.vi + pc.figure.alt.en, /lớp|shell|2 e|outer|ngoài/);
  // every p-kinds card is a position: its bucket must be the kind of the element there
  const pk = q('p-kinds');
  assert.deepEqual([...pk.buckets].map((b) => b.id), ['metal', 'nonmetal', 'noble']);
  assert.equal(pk.items.length, 8);
  const seen = new Set();
  pk.items.forEach((it) => {
    const e = it.text.en.match(/^Period (\d), group ([IV]+)A$/), v = it.text.vi.match(/^Chu kì (\d), nhóm ([IV]+)A$/);
    assert.ok(e && v && e[1] === v[1] && e[2] === v[2], it.text.en);
    const at = m.atPosition(+e[1] - 1, m.ROMAN.indexOf(e[2]) - 1);
    assert.ok(at > 0 && !seen.has(at)); seen.add(at);
    assert.equal(it.bucket, m.element(at).kind, it.text.en);
  });
  assert.doesNotMatch(JSON.stringify(q('a-balloon').figure.alt), /khí hiếm|tia lửa|noble|spark/);
  // p-symbol and the Lead / Tin tiles: the Latin name is not told earlier
  assert.doesNotMatch(before + JSON.stringify(s.practice.questions.slice(0, 3)), /ferrum/i);
  assert.doesNotMatch(before + JSON.stringify(s.practice), /plumbum|stannum/i);
  const sort = q('a-symbol-name-sort');
  assert.deepEqual([...sort.items].map((it) => it.text.en + '>' + it.bucket),
    ['Carbon (C)>b1', 'Lead (Pb)>b2', 'Tin (Sn)>b2', 'Oxygen (O)>b1', 'Copper (Cu)>b2', 'Calcium (Ca)>b1']);
  sort.items.forEach((it) => [...it.svg.matchAll(/font-size="([\d.]+)"/g)].forEach((f) => assert.ok(+f[1] >= 28, it.text.en)));
  assert.doesNotMatch(JSON.stringify(lesson), /Latinh/);
});

/* ================= Luật 91: chữ VI và EN >= 18, rộng <= 400, mép trong 2..W-2, vừa khung, giãn dòng VI/EN ================= */
const ATTR = (tag, k) => { const r = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return r ? r[1] : null; };
const NUM = (tag, k, d) => { const v = ATTR(tag, k); return v === null ? d : parseFloat(v); };
/** Walk the markup once, adding up translate/scale of nested groups. Returns rects and text lines in viewBox units. */
function readSvg(svg, where) {
  const rects = [], lines = [], pairs = [];
  const stack = [{ dx: 0, dy: 0, k: 1 }];
  const compose = (attrs) => {
    let { dx, dy, k } = stack[stack.length - 1];
    const tr = ATTR(attrs, 'transform');
    if (tr) {
      const rest = tr.replace(/(translate|scale)\(\s*(-?[\d.]+)(?:[\s,]+(-?[\d.]+))?\s*\)/g, (_, f, a, b) => {
        if (f === 'translate') { dx += k * +a; dy += k * (b === undefined ? 0 : +b); }
        else { assert.ok(b === undefined || b === a, where + ': uneven scale'); k *= +a; }
        return '';
      });
      assert.equal(rest.trim(), '', where + ': transform not measured: ' + tr);
    }
    return { dx, dy, k };
  };
  const re = /<g\b([^>]*)>|<\/g>|<rect\b([^>]*?)\/?>|<text\b([^>]*)>([\s\S]*?)<\/text>/g;
  let t, pair = null;
  while ((t = re.exec(svg))) {
    if (t[0] === '</g>') { stack.pop(); if (pair && stack.length < pair.depth) { pairs.push(pair); pair = null; } continue; }
    if (t[1] !== undefined) {
      stack.push(compose(t[1]));
      if (/\bbi-svg\b/.test(ATTR(t[1], 'class') || '')) pair = { depth: stack.length, vi: [], en: [] };
      continue;
    }
    if (t[2] !== undefined) {
      const f = compose(t[2]);
      rects.push({ x: f.dx + f.k * NUM(t[2], 'x', 0), y: f.dy + f.k * NUM(t[2], 'y', 0), w: f.k * NUM(t[2], 'width', 0), h: f.k * NUM(t[2], 'height', 0) });
      continue;
    }
    const a = t[3], f = compose(a), cls = ATTR(a, 'class') || '', en = /\ben\b/.test(cls), size = NUM(a, 'font-size', 16);
    let y = NUM(a, 'y', 0);
    const parts = /<tspan[^>]*\sx="/.test(t[4]) ? [...t[4].matchAll(/<tspan([^>]*)>([\s\S]*?)<\/tspan>/g)].map((p) => {
      y += NUM(p[1], 'dy', 0); return { x: NUM(p[1], 'x', NUM(a, 'x', 0)), y, raw: p[2] };
    }) : [{ x: NUM(a, 'x', 0), y, raw: t[4] }];
    parts.forEach((p) => {
      const txt = p.raw.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!txt) return;
      const line = { txt, en, fs: size * f.k, x: f.dx + f.k * p.x, y: f.dy + f.k * p.y, anchor: ATTR(a, 'text-anchor') || 'start' };
      const w = txt.length * 0.55 * line.fs;
      line.left = line.anchor === 'middle' ? line.x - w / 2 : line.anchor === 'end' ? line.x - w : line.x;
      line.right = line.left + w;
      lines.push(line);
      if (pair && /\b(vi|en)\b/.test(cls)) pair[en ? 'en' : 'vi'].push(line);
    });
  }
  assert.equal(stack.length, 1, where + ': unbalanced <g>');
  return { rects, lines, pairs };
}
function checkSvgTextBounds(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1], H = +vb[2];
  assert.ok(W <= 400, where + ' width ' + W + ' > 400');
  const { rects, lines, pairs } = readSvg(svg, where);
  const boxes = rects.filter((r) => r.w > 24 && r.w < W * 0.96 && r.h >= 24);
  pairs.forEach((p) => {
    if (!p.vi.length || !p.en.length) return;
    const v = p.vi[p.vi.length - 1], e = p.en[0];
    if (Math.abs(v.x - e.x) >= 40) return;
    assert.ok(e.y - v.y >= 1.1 * v.fs - 0.01, where + ' VI/EN gap ' + (e.y - v.y) + ' for "' + e.txt + '"');
  });
  lines.forEach((l) => {
    const span = ' [' + l.left.toFixed(1) + ',' + l.right.toFixed(1) + ']';
    assert.ok(l.fs >= 18, where + ' font-size ' + l.fs + ' for "' + l.txt + '"');
    assert.ok(l.left >= 2 && l.right <= W - 2, where + ' canvas overflow "' + l.txt + '"' + span + ' W=' + W);
    assert.ok(l.y - 0.75 * l.fs >= 0 && l.y + 0.2 * l.fs <= H, where + ' canvas overflow (y) "' + l.txt + '" y=' + l.y + ' H=' + H);
    const box = boxes.filter((r) => l.x >= r.x && l.x <= r.x + r.w && l.y >= r.y && l.y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) assert.ok(l.left >= box.x + 2 && l.right <= box.x + box.w - 2,
      where + ' box overflow "' + l.txt + '"' + span + ' in [' + box.x + ',' + (box.x + box.w) + ']');
  });
}

test('luật 91: chữ SVG VI và EN >= 18, rộng <= 400, vừa khung và giãn dòng VI/EN (+ ca phủ định)', () => {
  const lesson = KL.lessons['c7-elements'];
  const allFigs = [];
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') allFigs.push({ where, svg: o.svg });
    Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
  })(lesson, 'lesson');
  assert.ok(allFigs.length > 20);
  allFigs.forEach((f) => checkSvgTextBounds(f.svg, f.where));
  const wrap = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const bad = (inner, why, w) => assert.throws(() => checkSvgTextBounds(wrap(inner, w), 'neg'), why);
  // the same shapes, drawn properly, pass: the failures below come from the fault named, nothing else
  checkSvgTextBounds(wrap('<g transform="translate(20 0)"><g transform="translate(20,10)"><rect x="0" y="10" width="180" height="60" rx="8"/><text x="90" y="46" text-anchor="middle" font-size="18">Vừa khung</text></g></g>'), 'pos');
  bad('<rect x="100" y="20" width="120" height="60" rx="8"/><text x="160" y="56" text-anchor="middle" font-size="18">Chuỗi chữ rất dài vượt khung</text>', /box overflow/);
  bad('<rect x="20" y="20" width="180" height="60" rx="8"/><text x="190" y="56" text-anchor="middle" font-size="18">Chữ lệch mép</text>', /box overflow/);
  bad('<text x="30" y="56" text-anchor="middle" font-size="18">Tràn mép</text>', /canvas overflow/);
  bad('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="18">Chữ</text><text class="en" x="200" y="60" text-anchor="middle" font-size="14">Text</text></g>', /font-size 14/);
  bad('<text x="200" y="56" text-anchor="middle" font-size="18">Hình rộng</text>', /width 640/, 640);
  bad('<g transform="translate(200,0)"><g transform="translate(120 0)"><text x="20" y="56" font-size="18">Tràn trong nhóm</text></g></g>', /canvas overflow/);
  bad('<g transform="scale(0.5)"><text x="200" y="56" font-size="18">Chữ</text></g>', /font-size 9/);
  bad('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="18">Chữ</text><text class="en" x="200" y="58" text-anchor="middle" font-size="18">Text</text></g>', /VI\/EN gap/);
});

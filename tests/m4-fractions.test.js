/* Pure model and picture counts for the m4-fractions lesson. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m4-fractions'] });
const m = KL.widgets['m4-fractions/fraction-lab'].model;
const lesson = KL.lessons['m4-fractions'];
const steps = lesson.steps;
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);

test('fraction names are correct in Vietnamese and English', () => {
  const examples = [
    [3, 4, 'ba phần tư', 'three quarters'],
    [1, 2, 'một phần hai', 'one half'],
    [5, 8, 'năm phần tám', 'five eighths'],
    [2, 5, 'hai phần năm', 'two fifths'],
    [4, 4, 'bốn phần tư', 'four quarters']
  ];
  for (const [a, b, vi, en] of examples) {
    assert.deepEqual({ ...m.read(a, b) }, { vi, en }, `${a}/${b}`);
  }
  for (const b of m.DENS) {
    for (let a = 0; a <= b; a++) {
      const { vi, en } = m.read(a, b);
      assert.doesNotMatch(vi, /undefined/, `Vietnamese name for ${a}/${b}`);
      assert.doesNotMatch(en, /undefined/, `English name for ${a}/${b}`);
    }
  }
});

test('fraction text and flags agree with the numerator and denominator', () => {
  const maxNumerator = Math.max(...m.DENS);
  for (const b of m.DENS) {
    for (let a = 0; a <= maxNumerator; a++) {
      const f = m.fraction(a, b);
      const text = `${a}/${b}`;
      assert.equal(f.text, text);
      assert.equal(f.whole, a === b, `${text} equals one`);
      assert.equal(f.lessThanOne, a < b, `${text} is less than one`);
    }
  }
});

test('toggling pieces is reversible and keeps the selection sorted and unique', () => {
  for (const n of m.DENS) {
    let on = [];
    // Add pieces in reverse order so each insertion must go before earlier selections.
    for (let i = n - 1; i >= 0; i--) {
      const before = [...on];
      on = m.toggle(on, i);
      assert.deepEqual([...on], [i, ...before], `add piece ${i} of ${n}`);
      assert.deepEqual([...m.toggle(on, i)], before, `toggle piece ${i} of ${n} twice`);
    }
    assert.equal(on.length, n, `all ${n} pieces selected`);
    for (let i = 0; i < n; i++) {
      const without = [...on].filter((piece) => piece !== i);
      assert.deepEqual([...m.toggle(on, i)], without, `remove piece ${i} of ${n}`);
    }
  }
});

test('sharing gives each friend one piece of every cake', () => {
  for (const cakes of m.CAKES) {
    for (const friends of m.FRIENDS) {
      const share = m.share(cakes, friends);
      const label = `${cakes} cakes for ${friends} friends`;
      assert.equal(share.piecesPerCake, friends, label);
      assert.equal(share.totalPieces, cakes * friends, label);
      assert.equal(share.piecesEach.length, friends, label);
      assert.ok(share.piecesEach.every((count) => count === cakes), label);
      assert.equal(share.owners.length, cakes, label);
      const friendIds = Array.from({ length: friends }, (_, i) => i);
      share.owners.forEach((owners, c) => {
        assert.deepEqual([...owners].sort((a, b) => a - b), friendIds, `${label}, cake ${c + 1}`);
      });
      assert.deepEqual({ ...share.each }, { ...m.fraction(cakes, friends) }, label);
      assert.equal(share.piecesEach.reduce((sum, count) => sum + count, 0), share.totalPieces, label);
    }
  }
});

test('the worked sharing examples of the lesson', () => {
  assert.equal(m.share(3, 4).each.text, '3/4');
  assert.equal(m.share(2, 5).each.text, '2/5');
  assert.equal(m.share(4, 5).each.text, '4/5');
  assert.equal(m.share(4, 4).each.whole, true);
});

test('fractions with the same denominator are compared by numerator', () => {
  for (let a = 0; a <= 8; a++) {
    for (let b = 0; b <= 8; b++) {
      assert.equal(m.sameDenBigger(a, b), a === b ? 'same' : a > b ? 'a' : 'b', `${a} vs ${b}`);
    }
  }
});

test('the p-order practice question lists fractions from smallest to largest', () => {
  const { items } = practiceOf('p-order');
  assert.ok(items.length >= 2, 'p-order has fractions to compare');
  const values = items.map(({ text: { vi } }) => {
    assert.match(vi, /^\d+\/[1-9]\d*$/, `p-order fraction ${vi}`);
    const [a, b] = vi.split('/').map(Number);
    return a / b;
  });
  for (let i = 1; i < values.length; i++) {
    assert.ok(values[i - 1] < values[i], `${items[i - 1].text.vi} should be smaller than ${items[i].text.vi}`);
  }
});

/* The SVG class markers distinguish cut pieces, whole cakes, and friends. */
test('pictures draw exactly the objects their words count', () => {
  const blocks = steps.why.blocks;
  const chainOf = (title) => blocks.find((b) => b.type === 'chain' && b.title.vi.startsWith(title)).items;
  const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question.figure;
  const markers = {
    pieces: /class="pc[ "]/g,
    coloured: /class="pc on"/g,
    cakes: /class="cake"/g,
    kids: /<circle class="kid"/g,
    'pieces for A': /class="pc f0"/g,
    'pieces for B': /class="pc f1"/g,
    'pieces for C': /class="pc f2"/g,
    'pieces for D': /class="pc f3"/g,
    'squares A holds': /class="got"/g
  };
  function assertCounts(figure, name, expected) {
    assert.equal(typeof figure?.svg, 'string', `${name} has an SVG`);
    for (const [object, count] of Object.entries(expected)) {
      assert.equal((figure.svg.match(markers[object]) || []).length, count, `${name} counts ${object}`);
    }
  }

  const [denominator, numerator, notation] = chainOf('Đọc phân số 3/4');
  assertCounts(denominator, 'Reading 3/4, denominator', { pieces: 4, coloured: 0 });
  assertCounts(numerator, 'Reading 3/4, numerator', { pieces: 4, coloured: 3 });
  assertCounts(notation, 'Reading 3/4, notation', { pieces: 0 });
  assertCounts(checkOf('c-five'), 'c-five', { pieces: 5, coloured: 2 });
  assertCounts(blocks.find((b) => b.type === 'figure'), 'Why figure for 2/5', { pieces: 5, coloured: 2 });

  const [almost, whole] = chainOf('Khi nào phân số bằng 1');
  assertCounts(almost, 'Less than one whole cake', { pieces: 4, coloured: 3 });
  assertCounts(whole, 'One whole cake', { pieces: 4, coloured: 4 });

  const [uncut, cut, shared, equation] = chainOf('Vì sao 3 : 4');
  assertCounts(uncut, 'Sharing 3 cakes, before cutting', { cakes: 3, kids: 4, pieces: 0 });
  assertCounts(cut, 'Sharing 3 cakes, after cutting', { pieces: 12, coloured: 0 });
  assertCounts(shared, 'Sharing 3 cakes, pieces handed out', {
    pieces: 12, 'pieces for A': 3, 'pieces for B': 3, 'pieces for C': 3, 'pieces for D': 3,
    kids: 1, 'squares A holds': 3
  });
  assertCounts(equation, 'Sharing 3 cakes, equation', { pieces: 0 });
  assertCounts(checkOf('c-share'), 'c-share', { cakes: 4, kids: 5 });
  assertCounts(steps.hook.figure, 'Hook', { cakes: 3, kids: 4 });

  assertCounts(steps.summary.figure, 'Summary map', { coloured: 3 + 2 + 4 + 3, pieces: 4 + 5 + 4 + 12, kids: 1 });
  assertCounts(practiceOf('p-read').figure, 'p-read', { pieces: 7, coloured: 4 });
  assertCounts(practiceOf('p-error').figure, 'p-error', { pieces: 5, coloured: 2 });
  assertCounts(practiceOf('p-connect').figure, 'p-connect', { pieces: 4, coloured: 1 });
  // In the chocolate bar, pc on marks an eaten square.
  assertCounts(steps.apply.figure, 'Apply chocolate bar', { pieces: 8, coloured: 3 });
});

test('the hook answer gives each friend 3/4 of a cake', () => {
  const { answer, options } = steps.hook;
  assert.match(options[answer].text.vi, /3\/4/);
});

test('the sharing lab stops at fractions up to 1: never more cakes than friends', () => {
  for (const cakes of m.CAKES) for (const friends of m.FRIENDS) {
    assert.equal(m.fits(cakes, friends), cakes <= friends, cakes + ' cakes, ' + friends + ' friends');
    if (m.fits(cakes, friends)) assert.ok(!m.share(cakes, friends).each.lessThanOne === (cakes === friends));
  }
});

/* Đợt nguồn mở 3 (Illustrative Mathematics K–5, Grade 4 Unit 2 "Fraction Equivalence and Comparison", CC BY 4.0, chỉ lấy ý):
 * m4-fr-whatif-den (bước 5) đổi mẫu số của c-five (2/5 → 2/8), so bằng hai thanh dài bằng nhau chưa tô. */
test('nguồn mở đợt 3: 2 of 8 equal parts is less than 2 of 5 equal parts', () => {
  assert.equal(KL.lessons['m4-fractions'].version, 6);
  const q = practiceOf('m4-fr-whatif-den');
  assert.equal(q.kind, 'what-if');
  const pr = steps.practice.questions;
  assert.equal(pr.indexOf(q), pr.findIndex((x) => x.id === 'p-connect') + 1, 'after p-connect');
  assert.ok(pr.length <= 8);
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.match(q.options[0].text.vi, /^Ít hơn/);
  assert.ok(2 / 8 < 2 / 5);
  const bars = [...q.figure.svg.matchAll(/<rect class="pc" x="([\d.]+)" y="(\d+)" width="([\d.]+)"/g)]
    .map((r) => ({ x: +r[1], y: +r[2], w: +r[3] }));
  const top = bars.filter((b) => b.y === 44), bottom = bars.filter((b) => b.y === 124);
  assert.equal(top.length, 5); assert.equal(bottom.length, 8);
  const total = (row) => row.reduce((s, b) => s + b.w, 0);
  assert.ok(Math.abs(total(top) - 240) < 0.5 && Math.abs(total(bottom) - 240) < 0.5, 'the two bars are the same length');
  assert.ok(Math.abs(top[0].w - 48) < 0.1 && Math.abs(bottom[0].w - 30) < 0.1);
  assert.ok(2 * bottom[0].w < 2 * top[0].w, 'two eighths are shorter than two fifths');
  assert.doesNotMatch(q.figure.svg, /class="pc on"/, 'nothing is coloured');
  [...q.figure.svg.matchAll(/<text([^>]*)>/g)].filter((t) => !/class="en"/.test(t[1]))
    .forEach((t) => assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 22, t[0]));
});

/* Đo chiều rộng các ô trong thanh bánh và góc cung trong bánh tròn để chắc mọi phần đều bằng nhau */
test('mọi thanh bánh và bánh tròn trong m4-fractions đều chia thành các phần bằng nhau', () => {
  let barRows = 0, pieCount = 0;
  const walk = (o, path) => {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') {
      /* 1. Thanh bánh: nhóm <rect class="pc..."> theo thuộc tính y */
      const rects = [...o.svg.matchAll(/<rect class="pc[^"]*" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)]
        .map((r) => ({ x: +r[1], y: +r[2], w: +r[3], h: +r[4] }));
      const byY = new Map();
      for (const r of rects) {
        if (!byY.has(r.y)) byY.set(r.y, []);
        byY.get(r.y).push(r);
      }
      for (const [y, row] of byY.entries()) {
        if (row.length < 2) continue;
        barRows++;
        const w0 = row[0].w, h0 = row[0].h;
        for (const r of row) {
          assert.ok(Math.abs(r.w - w0) <= 0.2, `${path} y=${y}: unequal rect width ${r.w} vs ${w0}`);
          assert.ok(Math.abs(r.h - h0) <= 0.2, `${path} y=${y}: unequal rect height ${r.h} vs ${h0}`);
        }
      }
      /* 2. Bánh tròn: nhóm <path class="pc..."> theo tâm M(cx,cy) và đo góc cung từng miếng */
      const slices = [...o.svg.matchAll(/<path class="pc[^"]*" d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) A[\d.]+,[\d.]+ 0 0 1 ([\d.]+),([\d.]+) Z"/g)]
        .map((r) => ({ cx: +r[1], cy: +r[2], ax: +r[3], ay: +r[4], bx: +r[5], by: +r[6] }));
      const byCenter = new Map();
      for (const s of slices) {
        const key = `${s.cx},${s.cy}`;
        if (!byCenter.has(key)) byCenter.set(key, []);
        byCenter.get(key).push(s);
      }
      for (const [key, group] of byCenter.entries()) {
        if (group.length < 2) continue;
        pieCount++;
        const expected = 360 / group.length;
        for (const s of group) {
          const a1 = Math.atan2(s.ay - s.cy, s.ax - s.cx) * 180 / Math.PI;
          const a2 = Math.atan2(s.by - s.cy, s.bx - s.cx) * 180 / Math.PI;
          let sweep = (a2 - a1 + 360) % 360;
          assert.ok(Math.abs(sweep - expected) <= 0.6, `${path} pie(${key}): slice angle ${sweep.toFixed(2)} vs ${expected.toFixed(2)}`);
        }
      }
    }
    for (const [k, v] of Object.entries(o)) walk(v, path + '.' + k);
  };
  walk(steps, 'm4-fractions');
  assert.ok(barRows >= 10, 'checked many bar rows: ' + barRows);
  assert.ok(pieCount >= 4, 'checked many pies: ' + pieCount);
});

/* ================= Rule 91 on every figure of the lesson and on the widget picture =================
 * One character = 0.55 × font size. Measured with the nested translate/scale of the groups: font size (VI and shared text >= 21, EN >= 18 at
 * width 400), 2 px from the four edges, no two labels on top of each other in VI, EN or VI+EN mode (in EN mode js/svg.js lifts the English
 * line to the place of the Vietnamese one), VI-EN lines >= 1.1 × size apart. Text that is the same in both languages carries no class,
 * otherwise css/app.css hides it in EN mode; a "vi" line always has a different "en" line; words outside a pair are errors. */
const SAME_WORDS = [];   // words written the same in both languages (units, names)
function rule91(svg, name, o) {
  o = o || {};
  const errs = [], bad = (m) => errs.push(name + ': ' + m);
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  if (!vb) return [name + ': missing viewBox'];
  const W = +vb[1], H = +vb[2], k0 = o.fit ? Math.min(1, 400 / W) : 1;   // fit: a widget picture wider than 400 is shown at width 400
  if (W > 400 && !o.fit) bad('viewBox width ' + W + ' > 400');
  if (/NaN|undefined/.test(svg)) bad('NaN or undefined');
  const at = (tag, key) => { const x = new RegExp('(?:^|\\s)' + key + '="([^"]*)"').exec(tag); return x ? x[1] : null; };
  const texts = [], stack = [{ k: 1, x: 0, y: 0, bi: 0 }], pairs = new Set();
  let ids = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); if (!stack.length) return errs.concat(name + ': extra </g>'); continue; }
    const tag = tok[1] !== undefined ? tok[1] : tok[2], t = { k: top.k, x: top.x, y: top.y, bi: top.bi };
    for (const f of (at(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = f[2].trim().split(/[\s,]+/).map(Number);
      if (f[1] === 'translate') { t.x += t.k * v[0]; t.y += t.k * (v[1] || 0); }
      else if (f[1] === 'scale' && v.length === 1 && v[0] > 0) t.k *= v[0];
      else bad('transform ' + f[0] + ' is not measured');
    }
    if (tok[1] !== undefined) {
      if (/(^| )bi-svg( |$)/.test(at(tag, 'class') || '')) { t.bi = ++ids; pairs.add(ids); }
      stack.push(t);
      continue;
    }
    const txt = tok[3].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) continue;
    const cls = (at(tag, 'class') || '').split(' '), fs = t.k * Number(at(tag, 'font-size')), x = t.x + t.k * Number(at(tag, 'x')), y = t.y + t.k * Number(at(tag, 'y'));
    if (![fs, x, y].every(Number.isFinite) || !fs) { bad('text without x, y or font-size (' + txt + ')'); continue; }
    const anchor = at(tag, 'text-anchor') || 'start', w = txt.length * fs * 0.55, x1 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    texts.push({ txt, x1, x2: x1 + w, y, fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: t.bi });
  }
  if (stack.length !== 1) bad('missing </g>');
  const box = (t, y) => ({ txt: t.txt, x1: t.x1, x2: t.x2, y1: y - t.fs * 0.85, y2: y + t.fs * 0.25 });
  const edges = (b) => {
    if (b.x1 < 2) bad('left clip ' + b.x1.toFixed(1) + ' (' + b.txt + ')');
    if (b.x2 > W - 2) bad('right clip ' + b.x2.toFixed(1) + ' > ' + (W - 2) + ' (' + b.txt + ')');
    if (b.y1 < 2) bad('top clip ' + b.y1.toFixed(1) + ' (' + b.txt + ')');
    if (b.y2 > H - 2) bad('bottom clip ' + b.y2.toFixed(1) + ' > ' + (H - 2) + ' (' + b.txt + ')');
  };
  const lifted = new Map();
  for (const id of pairs) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (!v || !e) { bad('bi-svg without both languages (' + mine.map((t) => t.txt).join(' / ') + ')'); continue; }
    if (v.txt.toLowerCase() === e.txt.toLowerCase()) bad('identical bi-svg "' + v.txt + '" is hidden in EN mode');
    if (e.y - v.y < 1.1 * v.fs - 1e-6) bad('bi-svg gap ' + (e.y - v.y).toFixed(1) + ' < ' + (1.1 * v.fs).toFixed(1) + ' (' + v.txt + ')');
    lifted.set(e, v.y);
  }
  for (const t of texts) {
    const min = t.en ? 18 : 21;
    if (t.fs * k0 < min - 1e-6) bad('font ' + (t.fs * k0).toFixed(1) + ' < ' + min + ' (' + t.txt + ')');
    if ((t.vi || t.en) && !t.bi) bad('vi/en class outside a pair (' + t.txt + ')');
    if (!t.vi && !t.en) {
      const word = (t.txt.match(/[A-Za-zÀ-ỹ]{2,}/g) || []).find((s) => !SAME_WORDS.includes(s));
      if (word || /[À-ỹđĐ]/.test(t.txt.replace(/[×÷]/g, ''))) bad('word without a vi/en pair (' + t.txt + ')');
    }
    if (t.en && /[À-ỹđĐ]/.test(t.txt.replace(/[×÷]/g, ''))) bad('Vietnamese in the English line (' + t.txt + ')');
    edges(box(t, t.y));
  }
  const modes = {
    vi: texts.filter((t) => !t.en).map((t) => box(t, t.y)),
    en: texts.filter((t) => !t.vi).map((t) => box(t, lifted.has(t) ? lifted.get(t) : t.y)),
    both: texts.map((t) => box(t, t.y))
  };
  for (const [mode, on] of Object.entries(modes)) on.forEach((a, i) => on.slice(i + 1).forEach((b) => {
    if (a.x1 < b.x2 && b.x1 < a.x2 && a.y1 < b.y2 && b.y1 < a.y2) bad('overlap in ' + mode + ' mode "' + a.txt + '" vs "' + b.txt + '"');
  }));
  return errs;
}
function allSvgs(o, trail, out) {
  if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) {
    if (typeof v === 'string' && v.startsWith('<svg')) out.push([trail + '.' + k, v]); else allSvgs(v, trail + '.' + ((v && v.id) || k), out);
  }
  return out;
}

test('Rule 91: every figure of the lesson', () => {
  const figs = allSvgs(lesson, 'lesson', []);
  assert.ok(figs.length >= 22, 'figures: ' + figs.length);
  assert.deepEqual(figs.flatMap(([where, svg]) => rule91(svg, where)), []);
});

test('Rule 91: the validator finds each kind of defect', () => {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, size, extra) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 22) + '"' + (extra || '') + '>' + s + '</text>';
  const pair = (vi, en, o) => { o = Object.assign({ y: 40, ey: 66, vs: 22, es: 18, x: 200 }, o); return '<g class="bi-svg">' + text(o.x, o.y, vi, o.vs, ' class="vi"') + text(o.x, o.ey, en, o.es, ' class="en"') + '</g>'; };
  assert.deepEqual(rule91(svg(pair('Nước', 'Water') + text(60, 50, '3 + 4') + '<g transform="translate(300 20) scale(1.1)">' + text(20, 40, '7') + '</g>'), 'good'), []);
  const finds = (inner, re, w, o) => assert.ok(rule91(svg(inner, w), 'neg', o).some((e) => re.test(e)), String(re) + ' is found, got: ' + rule91(svg(inner, w), 'neg', o).join('; '));
  finds(text(15, 60, '12345'), /left clip/);
  finds(text(385, 60, '12345'), /right clip/);
  finds(text(200, 14, '12345'), /top clip/);
  finds(text(200, 118, '12345'), /bottom clip/);
  finds('<g transform="translate(180 0)"><g transform="translate(190,0)">' + text(10, 60, '12345') + '</g></g>', /right clip/);
  finds('<g transform="translate(0 -30)">' + text(200, 40, '12345') + '</g>', /top clip/);
  finds('<g transform="scale(0.8)">' + text(200, 60, '12345') + '</g>', /font 17\.6 < 21/);
  finds('<g transform="rotate(20)">' + text(200, 60, '12345') + '</g>', /not measured/);
  finds(text(200, 60, '12345', 20), /font 20\.0 < 21/);
  finds(pair('Nước', 'Water', { es: 17 }), /font 17\.0 < 18/);
  finds(text(200, 60, '12345', 24), /font 20\.0 < 21/, 480, { fit: true });
  finds(text(200, 60, '12345'), /width 480 > 400/, 480);
  finds(text(200, 60, '1234') + text(220, 66, '5678'), /overlap in vi mode/);
  finds(pair('Nước', 'Water') + text(200, 76, '1234'), /overlap in both mode "Water"/);
  finds(pair('Đá', 'Very cold ice') + text(270, 40, '12'), /overlap in en mode/);
  finds(pair('Nước', 'Water', { ey: 60 }), /bi-svg gap/);
  finds(pair('90°', '90°'), /identical bi-svg/);
  finds('<g class="bi-svg">' + text(200, 60, '90°', 22, ' class="vi"') + '</g>', /without both languages/);
  finds(text(200, 60, '90°', 22, ' class="vi"'), /outside a pair/);
  finds(text(200, 60, 'đúng 90°'), /word without a vi\/en pair/);
  finds(pair('Nước', 'Nước đá'), /Vietnamese in the English line/);
});

/* A tiny DOM, just enough to run the real widget in Node: click its buttons and read its picture. */
function runWidget(name) {
  class El {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.kids = []; this.on = {}; this.style = {}; this.hidden = false; this.disabled = false; this.html = ''; this.own = ''; }
    get firstChild() { return this.kids[0] || null; }
    get textContent() { return this.own + this.kids.map((c) => c.textContent).join(''); }
    set textContent(v) { this.own = String(v); this.kids = []; }
    get innerHTML() { return this.html; }
    set innerHTML(v) { this.html = String(v); this.kids = []; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    appendChild(c) { this.kids.push(c); return c; }
    removeChild(c) { this.kids = this.kids.filter((x) => x !== c); return c; }
    addEventListener(k, fn) { this.on[k] = fn; }
    click() { assert.ok(!('disabled' in this.attrs) && !this.disabled, 'the button is enabled'); this.on.click({ preventDefault() {} }); }
    all(pred) { return (pred(this) ? [this] : []).concat(this.kids.flatMap((c) => c.all(pred))); }
    role(r) { return this.all((e) => e.attrs['data-role'] === r)[0]; }
    out() { return '<' + this.tag + Object.entries(this.attrs).map(([k, v]) => ' ' + k + '="' + v + '"').join('') + '>' + this.own + this.html + this.kids.map((c) => c.out()).join('') + '</' + this.tag + '>'; }
  }
  const make = (tag, attrs, kids) => {
    const n = new El(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'text') n.textContent = v; else if (k.startsWith('on')) n.on[k.slice(2)] = v; else n.setAttribute(k, v === true ? '' : v);
    }
    [kids].flat(3).forEach((c) => { if (c == null || c === false) return; n.appendChild(typeof c === 'object' ? c : Object.assign(new El('span'), { own: String(c) })); });
    return n;
  };
  const clear = (n) => { n.kids = []; n.html = ''; n.own = ''; return n; };
  const { KL: K } = load({ lessons: [lesson.id] });
  K.ui = { h: (spec, attrs, kids) => make(spec.split('.')[0], attrs, kids), bi: (t, tag) => make(tag || 'span', { text: typeof t === 'string' ? t : t.vi }), clear, addStyle() {} };
  Object.assign(K.svg, { el: make, clear, create: (w, h) => make('svg', { viewBox: '0 0 ' + w + ' ' + h }) });
  const host = new El('div'), done = [];
  K.widgets[name](host, { done: (id) => done.push(id) });
  return { host, done, svgs: () => host.all((e) => e.tag === 'svg').map((s) => s.out()) };
}

test('Rule 91 and the tasks: both views of the fraction lab; "share" is ticked only by 3 cakes for 4 friends', () => {
  const lab = runWidget('m4-fractions/fraction-lab');
  const press = (role, value) => lab.host.role(role).all((e) => e.attrs['data-value'] === String(value))[0].click();
  const errs = [];
  let states = 0;
  const look = (name) => lab.svgs().forEach((s) => { errs.push(...rule91(s, name, { fit: true })); states++; });
  for (const shape of ['bar', 'circle']) for (const den of m.DENS) {
    press('shape', shape); press('den', den); look('colour ' + shape + ' 0/' + den);
    for (let i = 0; i < den; i++) {
      lab.host.all((e) => e.attrs['data-role'] === 'piece')[i].on.click();
      look('colour ' + shape + ' ' + (i + 1) + '/' + den);
    }
  }
  assert.deepEqual([...lab.done].sort(), ['three-quarters', 'whole']);
  press('view', 'share');
  const share = (cakes, friends) => {
    press('friends', friends); press('cakes', cakes);
    for (let s = 0; s < 3; s++) { look('share ' + cakes + ' for ' + friends + ' step ' + s); if (s < 2) lab.host.role('share-step').click(); }
  };
  for (const friends of m.FRIENDS) for (const cakes of m.CAKES) if (m.fits(cakes, friends) && !(cakes === 3 && friends === 4)) share(cakes, friends);
  assert.ok(!lab.done.includes('share'), 'other cakes and friends do not finish the task');
  share(3, 4); share(3, 4);
  assert.deepEqual([...lab.done].sort(), ['share', 'three-quarters', 'whole'], 'each task is reported once');
  assert.ok(states > 80, 'states measured: ' + states);
  assert.deepEqual(errs, []);
});

const optionsOf = (q, lang) => [...q.options].map((o) => o.text[lang]);
const fr = (s) => { const x = /(\d+)\/(\d+)/.exec(s); return x && x[1] + '/' + x[2]; };
test('the fractions of the questions are worked out from the picture or the numbers of the question', () => {
  const marks = (f) => [(f.svg.match(/class="pc on"/g) || []).length, (f.svg.match(/class="pc[ "]/g) || []).length];
  const [on, all] = marks(practiceOf('p-read').figure);
  const share = steps.why.blocks.find((b) => b.type === 'check' && b.question.id === 'c-share').question;
  const cakes = (share.figure.svg.match(/class="cake"/g) || []).length, kids = (share.figure.svg.match(/<circle class="kid"/g) || []).length;
  const [eaten, squares] = marks(steps.apply.figure);
  for (const lang of ['vi', 'en']) {
    assert.deepEqual(optionsOf(practiceOf('p-read'), lang), [on + '/' + all, all + '/' + on, on + '/' + (all - on)], 'p-read');
    assert.deepEqual(optionsOf(share, lang).slice(0, 2).map(fr), [m.share(cakes, kids).each.text, kids + '/' + cakes], 'c-share');
    assert.deepEqual(optionsOf(applyOf('a-choco'), lang), [(squares - eaten) + '/' + squares, eaten + '/' + squares, (squares - eaten) + '/' + eaten], 'a-choco');
  }
  // p-error: 2 of 5 coloured, one more: 3/5, not the 3/6 Lan writes
  const e = practiceOf('p-error'), [c, n] = marks(e.figure);
  for (const lang of ['vi', 'en']) {
    assert.ok(e.prompt[lang].includes((c + 1) + '/' + (n + 1)) && !e.prompt[lang].includes((c + 1) + '/' + n), 'p-error prompt');
    assert.ok(e.explain[lang].includes((c + 1) + '/' + n), 'p-error explain');
  }
  assert.deepEqual([...e.options].map((o) => !!o.correct), [true, false, false]);
  // p-connect: one quarter is there, the rest of the whole is missing
  const q = practiceOf('p-connect'), [have, parts] = marks(q.figure);
  assert.equal(q.answer, parts - have); assert.equal(q.answer, 3); assert.equal(q.tolerance, 0);
  assert.deepEqual([...q.commonErrors].map((x) => x.value), [parts, have]);
  assert.doesNotMatch(q.figure.svg + JSON.stringify(q.figure.alt), />\s*3\s*<|3\/4|\b3 (phần|parts)/, 'the picture does not say the answer');
  // the correct fractions of the counting and sharing questions are all different
  const five = steps.why.blocks.find((b) => b.type === 'check' && b.question.id === 'c-five').question;
  const right = [five, share, practiceOf('p-read'), practiceOf('p-divide'), applyOf('a-choco')].map((x) => fr(x.options.find((o) => o.correct).text.vi));
  assert.equal(new Set(right).size, right.length, right.join(' '));
});

test('p-one: every fraction is in the bucket its numbers give', () => {
  const q = practiceOf('p-one');
  for (const it of q.items) { const [a, b] = it.text.vi.split('/').map(Number); assert.ok(a <= b); assert.equal(it.bucket, a === b ? 'one' : 'less', it.text.vi); }
  assert.equal(q.items.filter((it) => it.bucket === 'one').length, 3);
});

test('a-ribbon: 5 + 5 + 5 + 9 = 24 cm, a quarter is 6 cm, so no piece is 1/4 of the string', () => {
  const q = applyOf('a-ribbon');
  for (const lang of ['vi', 'en']) {
    const cm = [...q.prompt[lang].matchAll(/(\d+) cm/g)].map((x) => Number(x[1])), pieces = cm.slice(0, 4), taken = cm[4];
    assert.deepEqual(cm, [5, 5, 5, 9, 5]);
    const total = pieces.reduce((a, b) => a + b, 0);
    assert.equal(total % 4, 0);
    assert.ok(pieces.every((p) => p !== total / 4), 'no piece happens to be a quarter');
    assert.equal(fr(q.options[2].text[lang]), taken + '/' + Math.max(...pieces));
    assert.notEqual(taken / total, taken / Math.max(...pieces));
    [total, total / 4, taken].forEach((n) => assert.ok(new RegExp('\\b' + n + ' cm').test(q.explain[lang]), lang + ' explains ' + n + ' cm'));
  }
  assert.deepEqual([...q.options].map((o) => !!o.correct), [true, false, false]);
});

test('a-bread: only 3 cuts per loaf and 2 pieces each shares 2 loaves among 3 friends with nothing left', () => {
  const q = applyOf('a-bread');
  for (const lang of ['vi', 'en']) q.options.forEach((o) => {
    const [cuts, each] = o.text[lang].match(/\d+/g).map(Number);
    assert.equal(!!o.correct, 2 * cuts === 3 * each, o.text[lang]);
  });
});

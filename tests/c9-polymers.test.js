'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c9-polymers';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')),   // no-break spaces inside numbers
  Q = H.questions(lesson);
const KL = load({ lessons: [ID] }).KL, model = KL.widgets['c9-polymers/pe-chain'].model;
const blocks = lesson.steps.why.blocks, chain = blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const count = (svg, re) => (svg.match(re) || []).length;

const M = { H: 1, C: 12, O: 16, Cl: 35.5 }, SUB = '₀₁₂₃₄₅₆₇₈₉';
/** mass of a formula such as –CH₂–CH(CH₃)– */
function mass(formula) {
  const f = formula.replace(/[₀-₉]/g, (c) => SUB.indexOf(c)).replace(/[–=\s]/g, '').replace(/\(([A-Za-z\d]+)\)/g, '$1');
  assert.match(f, /^(?:[A-Z][a-z]?\d*)+$/, formula);
  return [...f.matchAll(/([A-Z][a-z]?)(\d*)/g)].reduce((s, m) => s + M[m[1]] * Number(m[2] || 1), 0);
}

test('version, schema, places of the right options, balance', () => {
  assert.equal(lesson.version, 2);
  assert.deepEqual([...KL.validate.lesson(KL.lessons[ID])], []);
  H.checkQuestions(lesson, Object.fromEntries(['chk1', 'chk2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2'].map((k) => ['c9po-' + k, 0])));
  H.checkBalance(lesson);
  assert.equal(lesson.steps.hook.options.length, 3);
  assert.equal(lesson.steps.hook.answer, 0);
  assert.equal(lesson.steps.review.cards.length, 6);
});

test('every mass and n recomputed from the formulas', () => {
  assert.equal(mass('–CH₂–CH₂–'), 28);
  assert.equal(mass('CH₂=CH₂'), 28);
  assert.equal(mass('–CH₂–CH(CH₃)–'), mass('CH₂=CH–CH₃'));
  assert.equal(mass('–CH₂–CHCl–'), 62.5);
  assert.deepEqual([mass('C₆H₁₂O₆'), mass('C₆H₁₀O₅'), mass('H₂O')], [180, 162, 18]);
  const [n, m] = chain[3].text.vi.match(/n = ([\d ]+) nặng ([\d ]+) amu/).slice(1).map((s) => Number(s.replace(/ /g, '')));
  assert.equal(n * mass('–CH₂–CH₂–'), m);
  const why = model.CHAIN.find((c) => c.id === 'c6').why.vi;
  assert.ok(why.includes('180 amu') && why.includes('162 amu'));
  /* p4 and where each wrong number comes from */
  const p = Q['c9po-p4'], total = Number(p.prompt.en.match(/([\d,]+) amu/)[1].replace(',', '')), unit = mass('–CH₂–CHCl–');
  assert.match(p.prompt.vi, /^Giả sử.*210 000 amu.*Cl = 35,5/);
  const want = [total / unit, total / 28, total / (2 * unit), 2 * total / unit];
  assert.deepEqual(want, [3360, 7500, 1680, 6720]);
  p.options.forEach((o, i) => { assert.equal(Number(o.text.en.replace(',', '')), want[i]); assert.equal(Number(o.text.vi.replace(' ', '')), want[i]); });
  assert.ok(p.explain.vi.includes('2 · 12 + 3 · 1 + 35,5 = 62,5 amu'));
});

test('widget model.chain still counts C and H from n', () => {
  for (const n of [2, 3, 5, 6]) {
    const r = model.chain(n);
    assert.deepEqual([r.n, r.carbons, r.hydrogens], [n, 2 * n, 4 * n]);
  }
});

test('learning part: limits, warnings, myths, facts', () => {
  const calls = blocks.filter((b) => b.type === 'callout'), all = JSON.stringify([lesson.steps, model.CHAIN, model.THINGS]);
  assert.equal(calls.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(calls.filter((b) => b.kind === 'warning').length, 1);
  calls.forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(lesson.steps.hook.reveal[l]) <= 60));
  assert.ok(!/SGK|textbook|Bài \d|Lesson \d/i.test(all));
  assert.match(calls.find((b) => b.kind === 'warning').text.vi, /Không đốt nhựa.*PVC cháy còn sinh khí HCl.*đừng đựng đồ nóng/);
  assert.match(calls.find((b) => b.kind === 'tip').text.vi, /ước tính/);
  assert.match(chain.find((c) => /Số 1 đến 7/.test(c.text.vi)).text.vi, /chỉ cho biết loại nhựa/);
  ['monomer', 'mắt xích', 'cellulose', 'tơ tằm', 'mủ cao su', 'nylon', 'Chất dẻo', 'Composite', 'Lưu hoá', 'Vi sinh vật'].forEach((w) => assert.ok(chain.some((c) => c.text.vi.includes(w)), w));
  ['Renew', 'Refuse', 'Reduce', 'Reuse', 'Recycle'].forEach((r) => ['vi', 'en'].forEach((l) => assert.ok(chain.some((c) => H.svgWords(c.svg, l).includes(r + ':')), r)));
  assert.match(lesson.steps.explore.intro.vi, /không ngâm dầu hay rót nước sôi/);
  assert.doesNotMatch(lesson.steps.apply.mission.vi, /đốt|đun|nướng/);
  assert.equal(new Set(chain.map((c) => c.svg)).size, chain.length);
});

/* ---------- structural formulas: count the bonds that touch each letter ---------- */
function valence(svg) {
  const at = [...svg.matchAll(/<text x="([\d.]+)"[^>]*? y="([\d.]+)" font-size="21">(C|H|Cl|CH₃)<\/text>/g)].map((m) => ({ s: m[3], x: +m[1] - (m[3] === 'CH₃' ? 10 : 0), y: +m[2] - 7, n: 0 }));
  let links = 0, open = 0;
  [...svg.matchAll(/<line class="(bond(?: link)?)" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)].forEach((m) => {
    if (m[1] !== 'bond') links++;
    [[+m[2], +m[3]], [+m[4], +m[5]]].forEach((e) => {
      const near = at.filter((a) => Math.hypot(a.x - e[0], a.y - e[1]) <= 17);
      assert.ok(near.length <= 1); if (near.length) near[0].n++; else open++;
    });
  });
  at.forEach((a) => assert.equal(a.n, a.s === 'C' ? 4 : 1, a.s + ' at ' + a.x + ',' + a.y + ' has ' + a.n));
  const c = (s) => at.filter((a) => a.s === s).length;
  return { C: c('C'), H: c('H'), Cl: c('Cl'), CH3: c('CH₃'), links, open };
}
test('figures: four bonds on every carbon, the same atoms before and after', () => {
  assert.deepEqual(valence(chain[0].svg), { C: 12, H: 24, Cl: 0, CH3: 0, links: 4, open: 2 });
  assert.deepEqual(valence(chain[1].svg), { C: 6, H: 12, Cl: 0, CH3: 0, links: 4, open: 2 });
  assert.deepEqual(valence(chain[2].svg), { C: 12, H: 18, Cl: 0, CH3: 6, links: 4, open: 2 });
  assert.deepEqual(valence(Q['c9po-chk1'].figure.svg), { C: 6, H: 9, Cl: 3, CH3: 0, links: 4, open: 2 });
  assert.throws(() => valence(chain[1].svg.replace(/<line class="bond" [^>]*>/, '')));   // negative
  /* network: two rows held by two bridges; branched: extra beads off the row */
  assert.equal(count(chain[4].svg, /class="bridge"/g), 2);
  assert.equal(count(chain[4].svg, /class="bead"/g), 7 + 7 + 4 + 14);
  H.rule91Negatives();
  const figs = H.allSvgs(lesson.steps);
  assert.ok(figs.length >= 25);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

/* ---------- widget ---------- */
const LIST = { chain: model.CHAIN, things: model.THINGS }, TASK = { chain: 'c9po-t1', things: 'c9po-t2' };
function start(kind) { const w = H.mount(); w.press({ value: kind }); return w; }
const btns = (w, role) => w.role(role).all((e) => e.tag === 'button');
function guess(w, kind, i, pick) { btns(w, kind + '-case')[i].dispatch('click'); btns(w, kind + '-pick')[pick].dispatch('click'); w.role(kind + '-go').dispatch('click'); }
const wrong = (c) => (c.answer + 1) % 3, mark = (w, kind, i) => btns(w, kind + '-case')[i].getAttribute('data-mark');

test('widget: right first guesses finish each task, nothing is done or told before', () => {
  Object.keys(LIST).forEach((kind) => {
    const w = start(kind);
    assert.deepEqual(w.calls, []);
    LIST[kind].forEach((c, i) => {
      ['vi', 'en'].forEach((g) => assert.equal(new Set(c.options.map((o) => o[g])).size, 3));
      btns(w, kind + '-case')[i].dispatch('click');
      const before = w.svg();
      assert.doesNotMatch(before, /class="after/);
      assert.ok(before.includes('>?<'));
      w.role(kind + '-go').dispatch('click');            // no guess yet: nothing happens
      ['vi', 'en'].forEach((l) => assert.ok(!w.says(l).includes(c.why[l]), 'told early'));
      guess(w, kind, i, c.answer);
      assert.ok(w.says('vi').includes(c.why.vi) && w.says('en').includes(c.why.en));
      assert.ok(!w.svg().includes('>?<') && /class="after/.test(w.svg()));
      assert.equal(w.calls.includes(TASK[kind]), i + 1 >= model.NEED[kind]);
    });
    assert.deepEqual([...new Set(w.calls)], [TASK[kind]]);
  });
});
test('widget: wrong, blind and repeated guesses do not finish and never block', () => {
  Object.keys(LIST).forEach((kind) => {
    const L = LIST[kind], w = start(kind);
    for (let r = 0; r < 3; r++) L.forEach((c, i) => guess(w, kind, i, wrong(c)));
    assert.deepEqual(w.calls, []);
    L.forEach((c, i) => guess(w, kind, i, c.answer));
    assert.ok(w.calls.includes(TASK[kind]), kind + ' not stuck');
    [0, 1, 2].forEach((k) => { const s = start(kind); for (let r = 0; r < 4; r++) L.forEach((_, i) => guess(s, kind, i, k)); assert.deepEqual(s.calls, [], kind + ' always ' + k); });
    const every = H.mount(); for (let r = 0; r < 2; r++) every.buttons().forEach((b) => b.dispatch('click')); assert.deepEqual(every.calls, []);
    const s = start(kind);
    guess(s, kind, 0, wrong(L[0])); guess(s, kind, 0, L[0].answer); assert.equal(mark(s, kind, 0), 'lock');
    guess(s, kind, 1, L[1].answer); assert.equal(mark(s, kind, 0), '');
    guess(s, kind, 0, L[0].answer); assert.equal(mark(s, kind, 0), 'ok');
    /* the rest all missed: they open again, the right ones stay right */
    const t = start(kind); guess(t, kind, 0, L[0].answer); L.slice(1).forEach((c, i) => guess(t, kind, i + 1, wrong(c)));
    assert.deepEqual(Array.from(L, (_, i) => mark(t, kind, i)), ['ok', '', '', '', '', '']);
  });
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 'chain', 0, wrong(model.CHAIN[0])); assert.notEqual(mark(x, 'chain', 0), 'lock');   // negative
});
test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const seqs = Object.keys(LIST).map((g) => Array.from(LIST[g], (c) => c.answer));
  assert.notDeepEqual(seqs[0], seqs[1]);
  Object.keys(LIST).forEach((g, i) => assert.ok(most(seqs[i], 3) < model.NEED[g], g + ' ' + seqs[i].join('')));
  assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

const states = [];
Object.keys(LIST).forEach((kind) => LIST[kind].forEach((c, i) => {
  const w = start(kind), snap = (n) => states.push([kind + ' ' + c.id + n, w.svg(), { vi: w.says('vi'), en: w.says('en') }]);
  btns(w, kind + '-case')[i].dispatch('click'); snap(' before');
  guess(w, kind, i, c.answer); snap(' after');
}));
test('widget pictures: rule 91, right atoms and bonds, each answer read back from the drawing', () => {
  states.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  const pic = (id, when) => states.find((s) => s[0].endsWith(' ' + id + ' ' + when))[1];
  model.CHAIN.filter((c) => /ylene/.test(c.pic)).forEach((c) => {
    const a = valence(pic(c.id, 'before')), z = valence(pic(c.id, 'after')), side = c.pic === 'propylene' ? 1 : 0;
    assert.deepEqual([a.C, a.H, a.CH3], [2 * c.n, (4 - side) * c.n, side * c.n]);
    assert.deepEqual([z.C, z.H, z.CH3], [2 * a.C, 2 * a.H, 2 * a.CH3]);       // the second row repeats every atom of the first
    if (c.id !== 'c1') assert.equal(Number(c.options[c.answer].vi), z.C - a.C);  // length of the main chain
  });
  assert.deepEqual(valence(pic('c4', 'before')), { C: 4, H: 12, Cl: 0, CH3: 0, links: 0, open: 0 });
  assert.equal(count(pic('c6', 'after'), /class="drop"/g), 3);
  /* t3: the cap sits at the water line (y = 96), the PET piece lies on the bottom */
  const y = (cls) => Number(pic('t3', 'after').match(new RegExp('class="after ' + cls + '" d="M[\\d.]+,([\\d.]+)'))[1]);
  assert.ok(y('float') < 96 && y('sink') > 140);
});
test('no answer is readable before its question', () => {
  H.checkSeenBefore(lesson, states.map((s) => s[2]), 'c9po-p2');
});

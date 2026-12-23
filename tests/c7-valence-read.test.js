/* c7-valence-read: questions added from nguồn mở đợt 3 nhóm F (11/12/2026), self-written "valence hooks" idea.
 * Answers are checked against the valence model of c7-valence (lessons/c7-valence/widgets.js). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-valence', 'c7-valence-read'] });
const m = KL.widgets['c7-valence/hands'].model;
const lesson = KL.lessons['c7-valence-read'], s = lesson.steps;
const all = s.practice.questions.concat(s.apply.questions);
const q = (id) => all.find((x) => x.id === id);
const right = (id) => q(id).options.filter((o) => o.correct);
const big = (svg) => [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].every((f) => +f[1] >= 18);

test('nguồn mở đợt 3: placed after their anchors, within the step limits', () => {
  assert.equal(lesson.version, 4);
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
  const P = s.practice.questions.map((x) => x.id), A = s.apply.questions.map((x) => x.id);
  assert.equal(P[P.indexOf('p-copper-change') + 1], 'c7-vr-whatif-mgcl2-to-alcl3');
  assert.equal(P[P.indexOf('p-sulfur') + 1], 'c7-vr-err-mgcl2-sub');
  assert.equal(A[A.indexOf('a-smoke') + 1], 'c7-vr-apply-k2o');
  assert.ok(P.length <= 8 && s.apply.questions.filter((x) => x.type !== 'open').length <= 5);
  assert.equal(A[A.length - 1], 'a-own', 'the own-words question stays last');
  assert.equal(q('c7-vr-whatif-mgcl2-to-alcl3').kind, 'what-if');
  assert.equal(q('c7-vr-err-mgcl2-sub').kind, 'find-error');
  assert.equal(q('c7-vr-apply-k2o').kind, 'real-world');
});

test('nguồn mở đợt 3: Al (III) in AlCl3, F is I in CaF2, K (I) in K2O; pictures do not give the answer', () => {
  ['c7-vr-whatif-mgcl2-to-alcl3', 'c7-vr-err-mgcl2-sub', 'c7-vr-apply-k2o'].forEach((id) => assert.equal(right(id).length, 1, id));
  assert.equal(right('c7-vr-whatif-mgcl2-to-alcl3')[0].text.en, 'III');
  assert.equal(m.valenceFrom(1, 2, 1), 2, 'Mg in MgCl2');
  assert.equal(m.valenceFrom(1, 3, 1), 3, 'Al in AlCl3');
  assert.equal(right('c7-vr-err-mgcl2-sub')[0].text.en, 'The 2 only counts F atoms; F has valency I');
  assert.equal(m.valenceFrom(2, 1, 2), 1, 'two F balance one Ca (II): each F is I');
  assert.equal(right('c7-vr-apply-k2o')[0].text.en, 'I');
  assert.equal(m.valenceFrom(2, 1, 2), 1, 'K in K2O');
  const a = q('c7-vr-whatif-mgcl2-to-alcl3').figure.svg, e = q('c7-vr-err-mgcl2-sub').figure.svg, k = q('c7-vr-apply-k2o').figure.svg;
  // MgCl2: 2 joined hooks to 2 Cl; AlCl3: 3 Cl cards with 1 free hook each, Al not drawn with hooks
  assert.equal((a.match(/class="join"/g) || []).length, 2);
  assert.equal((a.match(/>Cl \(I\)</g) || []).length, 2 + 3);
  assert.equal((a.match(/class="hook"/g) || []).length, 3);
  assert.match(a, />Al \(\?\)</); assert.doesNotMatch(a, /III/);
  assert.match(e, />CaF</); assert.match(e, /class="sub"[^>]*>2</); assert.equal((e.match(/>F \(\?\)</g) || []).length, 2);
  assert.equal((e.match(/class="hook"/g) || []).length, 2);
  assert.doesNotMatch(e, /class="join"/, 'a line to each F would show one hand per F'); assert.doesNotMatch(e, />F \(I\)</);
  assert.equal((k.match(/>K \(\?\)</g) || []).length, 2); assert.equal((k.match(/class="hook"/g) || []).length, 2);
  assert.match(k, />O \(II\)</); assert.doesNotMatch(k, />K \(I\)</);
  [a, e, k].forEach((svg) => assert.ok(big(svg)));
});

/* ---------- NC-NEON-24: every valency below is worked out from the formula, never copied ---------- */
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const KNOWN = { O: 2, Cl: 1, H: 1 };
/* 'Cr₂O₃' -> [['Cr', 2], ['O', 3]] */
const parse = (f) => [...f.matchAll(/([A-Z][a-z]?)([₀-₉]?)/g)].map((x) => [x[1], x[2] ? SUB.indexOf(x[2]) : 1]);
/* valency of `el` in a two-element formula, from the known valency of the other element */
function valency(formula, el) {
  const parts = parse(formula);
  assert.equal(parts.length, 2, formula);
  const me = parts.find((p) => p[0] === el), other = parts.find((p) => p[0] !== el);
  assert.ok(KNOWN[other[0]], formula + ': reference element');
  const v = m.valenceFrom(KNOWN[other[0]], other[1], me[1]);
  assert.equal(v * me[1], KNOWN[other[0]] * other[1], formula + ': equal products');
  return ROMAN[v];
}

test('NC-NEON-24: đáp án tính lại từ công thức, mỗi câu đúng một phương án ở vị trí 0', () => {
  assert.equal(valency('Fe₂O₃', 'Fe'), 'III'); assert.equal(valency('Cu₂O', 'Cu'), 'I');   // the solver itself, on the widget cases
  const check = s.why.blocks.find((b) => b.type === 'check').question;
  const mcq = [['c-mgo', 'MgO', 'Mg'], ['p-ferric', 'Cr₂O₃', 'Cr'], ['p-copper-change', 'PbO₂', 'Pb'], ['p-aluminium', 'CrO₃', 'Cr'], ['p-sulfur', 'H₂S', 'S'],
    ['a-smoke', 'CO₂', 'C'], ['c7-vr-apply-k2o', 'K₂O', 'K'], ['c7-vr-whatif-mgcl2-to-alcl3', 'AlCl₃', 'Al']];
  for (const [id, formula, el] of mcq) {
    const x = id === 'c-mgo' ? check : q(id);
    assert.ok(x.prompt.vi.includes(formula) && x.prompt.en.includes(formula), id);
    assert.deepEqual([...x.options].map((o) => !!o.correct), [true, false, false], id);
    const want = valency(formula, el);
    for (const lang of ['vi', 'en']) assert.equal([...x.options].filter((o) => o.text[lang] === want).length, 1, id);
    assert.equal(x.options[0].text.vi, want, id); assert.equal(x.options[0].text.en, want, id);
  }
  assert.equal(valency('PbO', 'Pb'), 'II');
  assert.match(q('p-copper-change').prompt.vi, /PbO, chì \(Pb\) có hoá trị II\./);
  const rust = q('a-rust'), fe3 = valency('Fe₂O₃', 'Fe'), fe2 = valency('FeO', 'Fe');
  assert.deepEqual([...rust.options].map((o) => !!o.correct), [true, false, false]);
  assert.equal(rust.options[0].text.vi, fe3 + ' trong Fe₂O₃, ' + fe2 + ' trong FeO');
  assert.equal(rust.options[0].text.en, fe3 + ' in Fe₂O₃, ' + fe2 + ' in FeO');
  assert.notEqual(fe3, fe2);
});

test('NC-NEON-24: câu tự trả lời N₂O và NO₂, thẻ ôn, câu xếp nhóm và câu xếp thứ tự đúng số', () => {
  const own = q('a-own'), n1 = valency('N₂O', 'N'), n2 = valency('NO₂', 'N');
  assert.deepEqual(['N₂O', 'NO₂'].map((f) => parse(f).reduce((t, x) => t + x[1], 0)), [3, 3], 'both have 3 atoms');
  assert.notEqual(n1, n2);
  assert.match(own.points[1].vi, new RegExp('^N₂O: a × 2 = II × 1 .*quy tắc hoá trị.* ' + n1 + '\\.$'));
  assert.match(own.points[2].vi, new RegExp('^NO₂: a × 1 = II × 2 .*quy tắc hoá trị.* ' + n2 + '\\.$'));
  assert.match(own.points[1].en, new RegExp('valency rule N has valency ' + n1 + '\\.$'));
  assert.match(own.points[2].en, new RegExp('valency rule N has valency ' + n2 + '\\.$'));
  const card = (id) => s.review.cards.find((c) => c.id === id);
  assert.match(card('myth').back.vi, new RegExp('Al hoá trị ' + valency('Al₂O₃', 'Al') + '\\.$'));
  assert.match(card('example').back.vi, new RegExp('S có hoá trị ' + valency('SO₃', 'S') + '\\.$'));
  assert.doesNotMatch(JSON.stringify(card('one')), /luôn|always/i, 'O and H have exceptions');
  const sort = q('p-read-valence-sort');
  assert.equal(sort.items.length, 6);
  for (const it of sort.items) {
    const f = it.text.vi.split(' ')[0], want = valency(f, parse(f)[0][0]), b = sort.buckets.find((x) => x.id === it.bucket);
    assert.equal(b.label.vi, 'Hoá trị ' + want, f); assert.equal(b.label.en, 'Valency ' + want, f);
  }
  const order = q('a-find-valence-order');
  assert.equal(valency('P₂O₅', 'P'), 'V');
  assert.match(order.prompt.vi, /biết O có hoá trị II/); assert.match(order.prompt.en, /given that O has valency II/);
  assert.match(order.items[0].svg, />a</); assert.match(order.items[0].svg, />II</);
  assert.match(order.items[3].text.vi, /hoá trị V$/);
});

test('NC-NEON-24: trước mỗi câu không có công thức và đáp án của câu đó; hình đề chỉ ghi dấu hỏi', () => {
  const before = (id) => {
    const P = s.practice.questions, A = s.apply.questions, i = P.findIndex((x) => x.id === id), j = A.findIndex((x) => x.id === id);
    return JSON.stringify([s.hook, s.explore, s.why, s.summary, i >= 0 ? P.slice(0, i) : [P, A.slice(0, j)]]);
  };
  for (const [id, f] of [['p-ferric', 'Cr₂O₃'], ['p-copper-change', 'PbO₂'], ['p-aluminium', 'CrO₃'], ['p-sulfur', 'H₂S'], ['c7-vr-whatif-mgcl2-to-alcl3', 'AlCl₃'],
    ['a-rust', 'FeO'], ['a-smoke', 'CO₂'], ['c7-vr-apply-k2o', 'K₂O'], ['a-find-valence-order', 'P₂O₅'], ['a-own', 'NO₂'], ['a-own', 'N₂O']]) assert.ok(!before(id).includes(f), id + ' ' + f);
  assert.equal(JSON.stringify(s.explore).includes('Cr'), false);
  // MgCl₂ with Cl (I) is shown earlier, so the subscript question uses CaF₂, and CaF₂ nowhere else
  const err = q('c7-vr-err-mgcl2-sub');
  assert.doesNotMatch(before(err.id), /CaF|\bF \(|[Ff]luorine/);
  const rest = { ...s, practice: { ...s.practice, questions: [...s.practice.questions].filter((x) => x !== err) } };
  assert.doesNotMatch(JSON.stringify(rest), /CaF/);
  const f = parse('CaF₂'), vF = ROMAN[m.valenceFrom(2, f[0][1], f[1][1])];   // Ca (II) is given in the prompt
  assert.match(err.prompt.vi, /Ca có hoá trị II\./); assert.match(err.prompt.en, /Ca has valency II\./);
  assert.deepEqual([...err.options].map((o) => o.text.vi.match(/hoá trị (\w+)$/)[1]), [vF, 'IV', 'II']);
  assert.deepEqual([...err.options].map((o) => o.text.en.match(/valency (\w+)$/)[1]), [vF, 'IV', 'II']);
  const labels = (id) => [...q(id).figure.svg.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map((x) => x[1].replace(/<[^>]+>/g, ''));
  assert.deepEqual(labels('p-aluminium'), ['Cr', 'O₃', '?', 'II']);
  assert.deepEqual(labels('p-sulfur'), ['H₂', 'S', 'I', '?']);
  assert.deepEqual(labels('p-copper-change'), ['PbO', 'Pb(II), O(II)', 'PbO₂', 'Pb(?), O(II)']);
  assert.deepEqual(labels('a-own'), ['N₂', 'O', '?', 'II', 'N', 'O₂', '?', 'II']);
  assert.ok(labels('p-ferric').includes('Cr(?)')); assert.doesNotMatch(q('p-ferric').figure.svg, /III|VI/);
  // "tay" is explained where it is first used
  assert.doesNotMatch(before('c7-vr-whatif-mgcl2-to-alcl3'), /\btay\b/);
  assert.match(q('c7-vr-whatif-mgcl2-to-alcl3').prompt.vi, /^Coi mỗi đơn vị hoá trị là một tay nối\./);
  const en = []; (function walk(v) { if (v && typeof v === 'object') { if (typeof v.en === 'string') en.push(v.en); Object.values(v).forEach(walk); } })(lesson);
  assert.equal(en.filter((t) => /valence/i.test(t)).join('\n'), '', 'EN says valency everywhere');
});

/* ================= Luật 91: khung <= 400, cỡ chữ, vừa khung và vừa hộp theo text-anchor (cộng dồn <g transform>), VI/EN >= 1,1, chữ không đè chữ ================= */
function auditSvg(svg, where, minOverride) {
  const errs = [], bad = (msg) => errs.push(where + ': ' + msg);
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!vb) return [where + ': missing viewBox'];
  const W = +vb[1], H = +vb[2], minFs = minOverride || (W <= 220 ? 28 : 18);
  if (W > 400) bad('viewBox width ' + W + ' > 400');
  if (/&amp;amp;/.test(svg)) bad('double-escaped &amp;amp;');
  const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
  const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const place = (m, tag) => {   // [scale, dx, dy]
    let [k, dx, dy] = m;
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') { dx += k * v[0]; dy += k * (v[1] || 0); }
      else if (t[1] === 'scale' && (v.length < 2 || v[1] === v[0])) k *= v[0];
      else bad('transform ' + t[0] + ' is not measured');
    }
    return [k, dx, dy];
  };
  const plain = (t) => t.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
  const rects = [], texts = [], stack = [{ m: [1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*?)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); continue; }
    if (tok[1] !== undefined) { stack.push({ m: place(top.m, tok[1]), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi }); continue; }
    const a = tok[2] !== undefined ? tok[2] : tok[3], [k, dx, dy] = place(top.m, a);
    if (tok[2] !== undefined) {
      rects.push({ l: dx + k * num(a, 'x', 0), t: dy + k * num(a, 'y', 0), r: dx + k * (num(a, 'x', 0) + num(a, 'width', 0)), b: dy + k * (num(a, 'y', 0) + num(a, 'height', 0)) });
      continue;
    }
    const txt = plain(tok[4]);
    if (!txt) continue;
    const fs = k * num(a, 'font-size', 16), x = dx + k * num(a, 'x', 0), y = dy + k * num(a, 'y', 0), w = txt.length * fs * 0.55;
    const anc = attr(a, 'text-anchor') || 'start', cls = attr(a, 'class') || '';
    const l = anc === 'middle' ? x - w / 2 : anc === 'end' ? x - w : x;
    texts.push({ txt, fs, x, y, l, r: l + w, cls, bi: top.bi });
    for (const sp of tok[4].matchAll(/<tspan\b[^>]*font-size="([\d.]+)"/g)) if (k * +sp[1] < minFs) bad('font-size ' + sp[1] + ' < ' + minFs + ' in tspan of "' + txt + '"');
  }
  texts.forEach((t, i) => {
    if (t.fs < minFs) bad('font-size ' + t.fs + ' < ' + minFs + ' for "' + t.txt + '"');
    if (t.l < 2 || t.r > W - 2 || t.y > H - 2 || t.y - 0.75 * t.fs < 2) bad('text clip "' + t.txt + '" [' + t.l.toFixed(1) + ',' + t.r.toFixed(1) + '] in 0..' + W);
    const mid = t.y - 0.35 * t.fs, cx = (t.l + t.r) / 2;
    const box = rects.filter((r) => r.r - r.l < W && cx >= r.l && cx <= r.r && mid >= r.t && mid <= r.b).sort((p, o) => (p.r - p.l) * (p.b - p.t) - (o.r - o.l) * (o.b - o.t))[0];
    if (box && (t.l < box.l + 6 || t.r > box.r - 6)) bad('box overflow "' + t.txt + '" [' + t.l.toFixed(1) + ',' + t.r.toFixed(1) + '] in [' + box.l + ',' + box.r + ']');
    if (t.cls === 'en') {
      const vi = texts.find((o) => o.bi === t.bi && o.cls === 'vi');
      if (!vi) bad('EN line without its VI line "' + t.txt + '"');
      else if (t.y - vi.y < 1.1 * Math.max(t.fs, vi.fs) - 1e-6) bad('vi/en gap ' + (t.y - vi.y) + ' for "' + t.txt + '"');
    }
    if (t.cls !== 'vi' && t.cls !== 'en' && /[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i.test(t.txt)) bad('Vietnamese-only SVG text "' + t.txt + '"');
    texts.slice(i + 1).forEach((o) => {
      if (Math.min(t.r, o.r) - Math.max(t.l, o.l) > 1 && Math.min(t.y + 0.1 * t.fs, o.y + 0.1 * o.fs) - Math.max(t.y - 0.72 * t.fs, o.y - 0.72 * o.fs) > 1) bad('text overlap "' + t.txt + '" / "' + o.txt + '"');
    });
  });
  return errs;
}

test('NC-NEON-24 luật 91: mọi hình SVG trong c7-valence-read đạt chuẩn cỡ chữ, lề, hộp và song ngữ', () => {
  const svgs = [];
  const walk = (node, p) => {
    if (!node || typeof node !== 'object') return;
    if (typeof node.svg === 'string' && !/<image\b/.test(node.svg)) svgs.push([p, node.svg]);
    for (const [k, v] of Object.entries(node)) walk(v, p + '.' + k);
  };
  walk(lesson, 'c7-valence-read');
  assert.ok(svgs.length >= 32, 'figures found: ' + svgs.length);
  assert.deepEqual(svgs.flatMap(([p, x]) => auditSvg(x, p)), []);
  // order tiles are only 84 px wide on a phone
  assert.deepEqual([...q('a-find-valence-order').items].flatMap((it, i) => auditSvg(it.svg, 'order tile ' + i, 34)), []);
});

test('NC-NEON-24 luật 91: ca phủ định', () => {
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 200">' + inner + '</svg>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="20">Hoá trị</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Valency</text></g>';
  assert.deepEqual(auditSvg(svg(400, '<rect x="100" y="20" width="200" height="90"/><g transform="translate(100 10)">' + pair(18, 62) + '</g>'), 'ok'), []);
  const bad = (w, inner, re, min) => assert.match(auditSvg(svg(w, inner), 'neg', min).join('\n'), re);
  bad(400, '<text x="200" y="100" text-anchor="middle" font-size="14">Small</text>', /font-size 14 < 18/);
  bad(400, '<text x="395" y="100" text-anchor="middle" font-size="20">Overflowing</text>', /text clip/);
  bad(400, '<text x="380" y="100" font-size="20">CuO</text>', /text clip/);
  bad(400, '<text x="30" y="100" text-anchor="end" font-size="20">MgCl₂</text>', /text clip/);
  bad(400, '<rect x="20" y="20" width="220" height="60"/><text x="200" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /box overflow/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="22">MgCl₂</text></g></g>', /text clip/);
  bad(400, '<g transform="scale(0.5)"><text x="200" y="56" font-size="22">MgO</text></g>', /font-size 11 < 18/);
  bad(400, pair(17, 62), /font-size 17 < 18/);
  bad(400, pair(18, 61), /vi\/en gap/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="22">Hoá trị</text>', /Vietnamese-only/);
  bad(400, '<text x="200" y="56" font-size="22">A &amp;amp; B</text>', /double-escaped/);
  bad(400, '<text x="100" y="56" font-size="22">MgO</text><text x="120" y="60" font-size="22">CuO</text>', /text overlap/);
  bad(480, '<text x="200" y="56" font-size="22">MgO</text>', /width 480/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="27">MgO</text>', /27 < 28/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="32">MgO</text>', /32 < 34/, 34);
});

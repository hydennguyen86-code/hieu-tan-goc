/* c7-formula-check: question added from nguồn mở đợt 3 nhóm F (11/12/2026), self-written "valence hooks" idea. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-valence', 'c7-formula-check'] });
const m = KL.widgets['c7-valence/hands'].model;
const lesson = KL.lessons['c7-formula-check'], s = lesson.steps;

test('nguồn mở đợt 3: SiO3 breaks the balance (Si 1 × 4 = 4, O 3 × 2 = 6); picture leaves both new products as ?', () => {
  assert.equal(lesson.version, 4);
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
  const P = s.practice.questions.map((x) => x.id);
  assert.equal(P[P.indexOf('p-prefix') + 1], 'c7-fc-whatif-change-sub-sio2');
  assert.ok(P.length <= 8);
  const q = s.practice.questions.find((x) => x.id === 'c7-fc-whatif-change-sub-sio2');
  assert.equal(q.kind, 'what-if');
  const right = q.options.filter((o) => o.correct);
  assert.equal(right.length, 1);
  assert.equal(right[0].text.en, 'Si stays 4 while O rises to 6, so the two products no longer match');
  assert.equal(1 * 4, 2 * 2); assert.notEqual(1 * 4, 3 * 2);
  assert.ok(m.hands(4, 1, 2, 2).balanced, 'SiO2'); assert.equal(m.hands(4, 1, 2, 3).balanced, false, 'SiO3');
  const svg = q.figure.svg;
  ['>SiO₂<', '>1 × IV = 4<', '>2 × II = 4<', '>SiO₃<', '>1 × IV = ?<', '>3 × II = ?<'].forEach((t) => assert.ok(svg.includes(t), t));
  assert.doesNotMatch(svg, /= 6/, 'the new product 6 is not drawn');
  assert.ok([...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].every((f) => +f[1] >= 18));
});

/* NC-NEON-20: tính lại mọi tích hoá trị × chỉ số của các công thức trong bài, từ chính chữ của công thức. */
const SUB = '₀₁₂₃₄₅₆₇₈₉';
function parse(f) {
  return [...f.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)].map((x) => [x[1], x[2] ? +[...x[2]].map((c) => SUB.indexOf(c)).join('') : 1]);
}
function check(f, v) {
  const p = parse(f), a = p[0][1] * v[p[0][0]], b = p[1][1] * v[p[1][0]];
  let x = p[0][1], y = p[1][1]; while (y) [x, y] = [y, x % y];
  return { a, b, ok: a === b && x === 1 };
}
const formulaIn = (t) => t.match(/(?:[A-Z][a-z]?[₀-₉]*){2,}/)[0];

test('NC-NEON-20: các công thức mới cân đúng hoá trị, chỉ một phương án đúng và ca K₂Br₂ của widget chạy được', () => {
  const all = [...s.practice.questions, ...s.apply.questions], q = (id) => all.find((x) => x.id === id);
  const V = { 'p-reduce': { Ca: 2, O: 2 }, 'p-swap': { Al: 3, Cl: 1 }, 'p-product': { K: 1, S: 2 }, 'a-label-salt': { Na: 1, Cl: 1 }, 'a-bridge': { P: 5, O: 2 } };
  for (const id of Object.keys(V)) q(id).options.forEach((o) => {
    ['vi', 'en'].forEach((l) => assert.equal(check(formulaIn(o.text[l]), V[id]).ok, !!o.correct, id + ' ' + o.text[l]));
  });
  assert.deepEqual([...q('p-product').options.map((o) => o.text.vi)], ['K₂S', 'KS', 'KS₂']);
  assert.deepEqual({ ...check('P₅O₂', V['a-bridge']) }, { a: 25, b: 4, ok: false });
  assert.deepEqual({ ...check('P₂O₅', V['a-bridge']) }, { a: 10, b: 10, ok: true });
  const sort = q('p-formula-valid-sort');
  assert.deepEqual([...sort.items.map((i) => i.text.vi)], ['Al₂O₃', 'Al₃O₂', 'Na₂O', 'NaCl₂', 'CaCl₂', 'Ca₂Cl₄']);
  sort.items.forEach((i) => {
    assert.equal(i.text.vi, i.text.en);
    assert.ok(i.svg.includes('>' + i.text.vi + '<'), i.text.vi);
    assert.equal(check(i.text.vi, { Na: 1, Ca: 2, Al: 3, O: 2, Cl: 1 }).ok, i.bucket === 'b1', i.text.vi);
  });
  assert.deepEqual({ ...check('C₄H', { C: 4, H: 1 }) }, { a: 16, b: 1, ok: false });
  assert.deepEqual({ ...check('CH₄', { C: 4, H: 1 }) }, { a: 4, b: 4, ok: true });
  assert.ok(check('CO', { C: 2, O: 2 }).ok); assert.ok(check('CO₂', { C: 4, O: 2 }).ok);
  assert.deepEqual([...s.explore.props.cases.map((c) => c.id)], ['mg', 'na']);
  const br = s.explore.props.cases[1], { balance } = KL.widgets['c7-formula-check/balance'].model;
  assert.equal(br.formula, 'K₂Br₂');
  assert.deepEqual([...br.options.map((o) => balance(br, o).ok)], [false, false, true]);
  assert.deepEqual([...br.options.map((o) => balance(br, o).equal)], [true, false, true]);
  // Hình của câu hỏi không in đáp án của chính câu đó.
  assert.doesNotMatch(q('p-product').figure.svg + q('p-product').figure.alt.vi, /K₂S|K2S/);
  assert.doesNotMatch(q('a-bridge').figure.svg + s.apply.figure.svg, />[^<]*(P₂O₅|10)/);
});

/* Luật 91 (NC-NEON-20): cỡ chữ, biên chữ theo text-anchor trong khung, khung rộng tối đa 400 và negative self-test.
 * Đọc từng thẻ và giữ chồng <g transform> (kể cả lồng nhau), nên khung và chữ luôn được so trong cùng hệ toạ độ. */
function matrixOf(str) {
  let m = [1, 0, 0, 1, 0, 0];
  const mul = (p, q) => [p[0] * q[0] + p[2] * q[1], p[1] * q[0] + p[3] * q[1], p[0] * q[2] + p[2] * q[3], p[1] * q[2] + p[3] * q[3], p[0] * q[4] + p[2] * q[5] + p[4], p[1] * q[4] + p[3] * q[5] + p[5]];
  for (const t of (str || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
    const v = t[2].trim().split(/[\s,]+/).map(Number);
    if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
    else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
    else if (t[1] === 'matrix') m = mul(m, v);
    else if (t[1] === 'rotate') {
      const c = Math.cos(v[0] * Math.PI / 180), n = Math.sin(v[0] * Math.PI / 180), x = v[1] || 0, y = v[2] || 0;
      m = mul(mul(mul(m, [1, 0, 0, 1, x, y]), [c, n, -n, c, 0, 0]), [1, 0, 0, 1, -x, -y]);
    } else throw new Error('transform chưa hỗ trợ: ' + t[1]);
  }
  return { m, mul };
}
function checkSvgTextBounds(svg) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), errs = [];
  if (!vb) return ['thiếu viewBox 0 0 W H'];
  const W = +vb[1], H = +vb[2], rects = [], texts = [], stack = [matrixOf('').m], { mul } = matrixOf('');
  if (W > 400) errs.push('viewBox rộng ' + W + ' > 400');
  const attrs = (str) => { const a = {}; for (const r of str.matchAll(/([\w:-]+)="([^"]*)"/g)) a[r[1]] = r[2]; return a; };
  const box = (m, x0, y0, x1, y1) => {
    const p = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]);
    return { l: Math.min(...p.map((q) => q[0])), r: Math.max(...p.map((q) => q[0])), t: Math.min(...p.map((q) => q[1])), b: Math.max(...p.map((q) => q[1])) };
  };
  for (const k of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*?)\/?>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (k[0] === '</g>') { stack.pop(); continue; }
    if (k[1] !== undefined) { if (!/\/$/.test(k[1])) stack.push(mul(top, matrixOf(attrs(k[1]).transform).m)); continue; }
    const a = attrs(k[2] !== undefined ? k[2] : k[3]), m = mul(top, matrixOf(a.transform).m), x = +(a.x || 0), y = +(a.y || 0);
    if (k[2] !== undefined) { rects.push(box(m, x, y, x + +(a.width || 0), y + +(a.height || 0))); continue; }
    const spans = [...k[4].matchAll(/<tspan\b[^>]*\bx="[^"]*"[^>]*>([\s\S]*?)<\/tspan>/g)].map((t) => t[1]);
    const lines = (spans.length ? spans : [k[4]]).map((t) => t.replace(/<[^>]+>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&').trim());
    const txt = lines.reduce((p, q) => (q.length > p.length ? q : p), '');
    if (!txt) continue;
    const size = +(a['font-size'] || 0), w = txt.length * size * 0.55, anchor = a['text-anchor'] || 'start';
    const left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    texts.push({ txt, en: a.class === 'en', fs: size * Math.hypot(m[2], m[3]), at: box(m, x, y, x, y), b: box(m, left, y - size * 0.35, left + w, y - size * 0.35) });
  }
  const inner = rects.filter((r) => r.r - r.l >= 40 && r.b > r.t && !(r.l <= 1 && r.t <= 1 && r.r >= W - 1 && r.b >= H - 1));
  for (const { txt, en, fs, at, b } of texts) {
    const min = W <= 200 ? (en ? 18 : 28) : (en ? 14 : 18);
    if (fs < min - 0.01) errs.push(`font-size ${fs} < ${min}: "${txt}"`);
    if (b.l < 2 || b.r > W - 2) errs.push(`canvas overflow [${b.l.toFixed(1)}, ${b.r.toFixed(1)}] vs [2, ${W - 2}]: "${txt}"`);
    const e = inner.filter((r) => at.l >= r.l && at.l <= r.r && at.t >= r.t && at.t <= r.b).sort((p, q) => (p.r - p.l) * (p.b - p.t) - (q.r - q.l) * (q.b - q.t))[0];
    if (e && (b.l < e.l + 8 || b.r > e.r - 8)) errs.push(`box overflow [${b.l.toFixed(1)}, ${b.r.toFixed(1)}] vs [${e.l + 8}, ${e.r - 8}]: "${txt}"`);
  }
  return errs;
}

test('Luật 91: mọi chữ SVG >= 18px, nằm gọn trong khung theo text-anchor và negative self-test bắt lỗi tràn/lệch', () => {
  const L = lesson;
  const svgs = [];
  (function walk(v, p) {
    if (!v || typeof v !== 'object') return;
    if (Array.isArray(v)) return v.forEach((x, i) => walk(x, p + '[' + i + ']'));
    if (typeof v.svg === 'string') svgs.push({ where: p, svg: v.svg });
    Object.keys(v).forEach((k) => { if (k !== 'svg') walk(v[k], p + '.' + k); });
  })(L.steps, 'steps');
  assert.ok(svgs.length > 0);
  const allErrs = [];
  for (const item of svgs) {
    for (const e of checkSvgTextBounds(item.svg)) allErrs.push(item.where + ': ' + e);
  }
  assert.deepEqual(allErrs, [], allErrs.join('\n'));
  // Negative self-test 1: overflowing box
  const badOverflow = '<svg viewBox="0 0 400 220"><rect x="100" y="40" width="80" height="50"/><text x="140" y="70" text-anchor="middle" font-size="18">Chuoi rat dai tran hop</text></svg>';
  assert.ok(checkSvgTextBounds(badOverflow).some((e) => e.includes('box overflow')), 'must catch box overflow');
  // Negative self-test 2: off-center text-anchor="middle" near box edge
  const badOffCenter = '<svg viewBox="0 0 400 220"><rect x="100" y="40" width="160" height="50"/><text x="112" y="70" text-anchor="middle" font-size="18">Lech trai</text></svg>';
  assert.ok(checkSvgTextBounds(badOffCenter).some((e) => e.includes('box overflow')), 'must catch off-center middle anchor');
  // Negative self-tests 3–7: khung > 400, chữ sát mép, <g transform> lồng nhau, chữ trong <g transform>, ô 200 chữ nhỏ
  assert.ok(checkSvgTextBounds('<svg viewBox="0 0 620 220"></svg>').some((e) => e.includes('> 400')), 'must catch a wide canvas');
  assert.ok(checkSvgTextBounds('<svg viewBox="0 0 400 220"><text x="1" y="70" font-size="18">Sat mep</text></svg>').some((e) => e.includes('canvas overflow')), 'must catch text at the edge');
  const nested = (x) => '<svg viewBox="0 0 400 220"><g transform="translate(200 0)"><g transform="translate(0 10)"><rect x="20" y="40" width="100" height="50"/></g><text x="' + x + '" y="80" text-anchor="middle" font-size="18">Trong</text></g><text x="70" y="80" text-anchor="middle" font-size="18">Ngoai khung</text></svg>';
  assert.deepEqual(checkSvgTextBounds(nested(70)), [], 'local boxes are not compared with outside text');
  assert.ok(checkSvgTextBounds(nested(40)).some((e) => e.includes('box overflow')), 'must catch text inside nested transforms');
  assert.ok(checkSvgTextBounds(nested(190)).some((e) => e.includes('canvas overflow')), 'must measure text inside a transform on the canvas');
  assert.ok(checkSvgTextBounds('<svg viewBox="0 0 200 140"><text x="100" y="70" text-anchor="middle" font-size="26">CaO</text></svg>').some((e) => e.includes('< 28')), 'must catch small tile text');
});

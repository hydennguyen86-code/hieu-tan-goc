'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-bonds'] });
const lesson = KL.lessons['c7-bonds'];
const model = KL.widgets['c7-bonds/bond-lab'].model;

test('closed shells of helium, neon and argon contain 2, 8 and 8 outer electrons', () => {
  assert.deepEqual(Array.from(model.shellCount('He')), [2]);
  assert.deepEqual(Array.from(model.shellCount('Ne')), [2, 8]);
  assert.deepEqual(Array.from(model.shellCount('Ar')), [2, 8, 8]);
  assert.equal(model.shellCount('Xe'), null);
});

test('Na and Cl transfer one electron and keep the combined charge zero', () => {
  const before = model.state('NaCl', false);
  assert.deepEqual(Array.from(before.atoms, (atom) => [atom.symbol, atom.outer, atom.charge]), [['Na', 1, 0], ['Cl', 7, 0]]);
  const after = model.state('NaCl', true);
  assert.equal(after.transferred, 1);
  assert.equal(after.sharedPairs, 0);
  assert.deepEqual(Array.from(after.atoms, (atom) => [atom.symbol, atom.outer, atom.charge]), [['Na', 8, 1], ['Cl', 8, -1]]);
  const ions = [11 - after.atoms[0].charge, 17 - after.atoms[1].charge];
  assert.equal(ions[0] + ions[1], 28);
  assert.equal(ions[0] - 2, after.atoms[0].outer);
  assert.equal(ions[1] - 10, after.atoms[1].outer);
});

test('H₂ and H₂O share electron pairs without creating or transferring electrons', () => {
  for (const [symbol, expectedPairs, expectedShells] of [['H2', 1, [2, 2]], ['H2O', 2, [2, 8, 2]]]) {
    const before = model.state(symbol, false);
    const after = model.state(symbol, true);
    assert.equal(before.sharedPairs, 0);
    assert.equal(after.sharedPairs, expectedPairs);
    assert.equal(after.transferred, 0);
    assert.deepEqual(Array.from(after.atoms, (atom) => atom.outer), expectedShells);
    assert.ok(after.atoms.every((atom) => atom.charge === 0));
    const sum = (sample) => sample.atoms.reduce((total, atom) => total + atom.outer, 0);
    assert.equal(sum(after) - 2 * expectedPairs, sum(before));
  }
});

test('pictures contain the right number of unshared and shared electron dots', () => {
  const [noble, transfer, ionic, hydrogen, water] = lesson.steps.why.blocks.filter((block) => block.type === 'chain')
    .flatMap((block) => Array.from(block.items, (item) => item.svg));
  const count = (svg, type) => [...svg.matchAll(new RegExp('class="' + type + '-electron"', 'g'))].length;
  assert.equal(count(noble, 'outer'), 2 + 8 + 8);
  assert.equal(count(transfer, 'outer'), 1 + 7);
  assert.equal(count(ionic, 'outer'), 8 + 8);
  assert.equal(count(hydrogen, 'shared'), 2);
  assert.equal(count(water, 'outer'), 4);
  assert.equal(count(water, 'shared'), 4);
});

test('the lesson is bilingual and every question marks the factual choice once', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.equal(lesson.steps.hook.options[lesson.steps.hook.answer].text.en, 'Gives one to Cl');
  const expected = {
    'check-ion': 'The S²⁻ ion', 'p-molecule': '8 electrons: 6 unshared, 2 shared',
    'p-error': 'The sign of the ion charge', 'p-separated': 'Both have no overall charge',
    'p-helium': '3 H atoms', 'a-salt': 'Every Cl⁻ ion that surrounds it',
    'a-water': 'H₂O molecules, with O and H still bonded',
    // nguồn mở đợt 3 (11/12/2026)
    'c7-bnd-whatif-na-to-k': 'K transfers 1 electron to Cl, forming K⁺ and Cl⁻ ions',
    'c7-bnd-err-h2o-count': 'Missing 4 electrons in the 2 pairs shared with the two H atoms'
  };
  const check = lesson.steps.why.blocks.find((block) => block.type === 'check').question;
  const questions = [check, ...lesson.steps.practice.questions, ...lesson.steps.apply.questions];
  const mcqs = questions.filter((question) => question.options);   // added drag games and the own-words question have no options
  // p-bond-type-sort is held back until its picture is fixed (tools/hinh-tro-choi-bo), so it may or may not be there
  assert.deepEqual(questions.filter((question) => !question.options).map((question) => question.id).filter((id) => id !== 'p-bond-type-sort'), ['a-nacl-steps-order', 'a-own']);
  assert.equal(mcqs.length, Object.keys(expected).length);
  for (const question of mcqs) {
    const choices = question.options.filter((option) => option.correct);
    assert.equal(choices.length, 1, question.id);
    assert.equal(choices[0].text.en, expected[question.id], question.id);
  }
});

/* Nguồn mở đợt 3 nhóm F (11/12/2026): OpenSciEd 7.1, chỉ lấy ý. */
test('nguồn mở đợt 3: K gives 1 electron like Na; O in H2O counts 4 + 4 = 8 electrons', () => {
  assert.equal(lesson.version, 6);
  const s = lesson.steps, P = s.practice.questions.map((q) => q.id);
  assert.equal(P[P.indexOf('p-separated') + 1], 'c7-bnd-whatif-na-to-k');
  assert.equal(P[P.indexOf('p-error') + 1], 'c7-bnd-err-h2o-count');
  assert.ok(P.length <= 8);
  const q = (id) => s.practice.questions.find((x) => x.id === id);
  assert.equal(q('c7-bnd-whatif-na-to-k').kind, 'what-if'); assert.equal(q('c7-bnd-err-h2o-count').kind, 'find-error');
  const count = (svg, type) => [...svg.matchAll(new RegExp('class="' + type + '-electron"', 'g'))].length;
  const k = q('c7-bnd-whatif-na-to-k').figure.svg, w = q('c7-bnd-err-h2o-count').figure.svg;
  assert.equal(count(k, 'outer'), 1 + 7, 'K has 1 outer electron, Cl has 7');
  assert.equal(count(k, 'shared'), 0, 'no transfer or shared pair drawn');
  assert.doesNotMatch(k, /K⁺|Cl⁻/);
  assert.deepEqual(Array.from(model.state('NaCl', false).atoms, (a) => a.outer), [1, 7]);
  assert.equal(count(w, 'outer'), 4); assert.equal(count(w, 'shared'), 2 * 2);
  assert.equal(4 + 2 * 2, 8); assert.match(w, />\? e</); assert.doesNotMatch(w, />8 e</);
  [k, w].forEach((svg) => [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18)));
});

/* NC-NEON-24: nội dung mới, mọi số tính lại từ số electron, không chép. */
const SHELLS = { H: [1], N: [2, 5], O: [2, 6], F: [2, 7], Mg: [2, 8, 2], S: [2, 8, 6], Na: [2, 8, 1], Cl: [2, 8, 7], K: [2, 8, 8, 1] };
const PROTONS = { H: 1, N: 7, O: 8, F: 9, Mg: 12, S: 16, Na: 11, Cl: 17, K: 19 };
const outerOf = (el) => SHELLS[el][SHELLS[el].length - 1];
const SUP = { 1: '', 2: '²' };
const ionOf = (el, gained) => el + SUP[Math.abs(gained)] + (gained > 0 ? '⁻' : '⁺');
const allQ = () => [lesson.steps.why.blocks.find((b) => b.type === 'check').question, ...lesson.steps.practice.questions, ...lesson.steps.apply.questions];
const byId = (id) => allQ().find((x) => x.id === id);
const right = (id) => byId(id).options.find((o) => o.correct).text;
const nOuter = (svg) => [...svg.matchAll(/class="outer-electron"/g)].length;

test('NC-NEON-24: ion charges, shared pairs and missing electrons are recomputed', () => {
  for (const el of Object.keys(SHELLS)) assert.equal(SHELLS[el].reduce((a, b) => a + b, 0), PROTONS[el], el);
  assert.equal(outerOf('S') + 2, 8);
  assert.equal(right('check-ion').vi, 'Ion ' + ionOf('S', 2));
  const own = outerOf('F') - 1, pair = 2;
  assert.equal(own + pair, 8);
  assert.equal(right('p-molecule').vi, (own + pair) + ' electron: ' + own + ' riêng và ' + pair + ' chung');
  assert.equal(nOuter(byId('p-molecule').figure.svg), 2 * outerOf('F'));
  const missing = 8 - outerOf('N');
  assert.equal(right('p-helium').vi, missing + ' nguyên tử H');
  assert.equal(nOuter(byId('p-helium').figure.svg), outerOf('N') + outerOf('H'));
  assert.ok(byId('p-helium').prompt.vi.includes('N có ' + outerOf('N') + ' electron'));
  assert.equal(nOuter(byId('a-own').figure.svg), outerOf('Na') + outerOf('H') + 2 * outerOf('Cl'));
});

test('NC-NEON-24: MgO steps keep id and order, and match the electron count', () => {
  const items = byId('a-nacl-steps-order').items, given = outerOf('Mg');
  assert.equal(outerOf('O') + given, 8);
  assert.deepEqual(Array.from(items, (i) => i.text.vi), [
    'Mg (' + SHELLS.Mg.join(', ') + ') gặp O (' + SHELLS.O.join(', ') + ')', 'Mg nhường ' + given + ' electron cho O',
    'Tạo ion ' + ionOf('Mg', -given) + ' và ' + ionOf('O', given), 'Hai ion trái dấu hút nhau']);
  assert.ok(items[1].svg.includes('>' + given + ' e<'));
});

test('NC-NEON-24: four new substances to sort; tiles show the formula only', () => {
  const s = byId('p-bond-type-sort');
  if (!s) return;   // có thể đang được giữ lại, xem trên
  const metal = new Set(['Na', 'Ca', 'Mg', 'K']), expectSort = { NaF: 'b1', 'CO₂': 'b2', 'O₂': 'b2', 'CaCl₂': 'b1' };
  assert.deepEqual(Array.from(s.items, (i) => (i.svg.match(/>([^<>]+)<\/text>/) || [])[1]), Object.keys(expectSort));
  s.items.forEach((i) => {
    const f = i.svg.match(/>([^<>]+)<\/text>/)[1];
    assert.ok(i.text.vi.includes(f) && i.text.en.includes(f), f);
    assert.equal(i.bucket, expectSort[f]);
    assert.equal(i.bucket === 'b1', f.match(/[A-Z][a-z]?/g).some((e) => metal.has(e)), f + ': metal + nonmetal is ionic');
  });
});

test('NC-NEON-24: question figures and alts do not print the answers', () => {
  const shown = (id) => byId(id).figure.svg.replace(/<text class="en"[^>]*>[^<]*<\/text>/g, '').match(/>([^<>]+)</g).join(' ') + ' ' + byId(id).figure.alt.vi;
  assert.doesNotMatch(shown('p-molecule'), /8|9|cặp|chung/);
  assert.doesNotMatch(shown('p-helium'), /3|NH/);
  assert.doesNotMatch(shown('a-salt'), /hút|mọi|xung quanh/i);
  assert.doesNotMatch(shown('a-water'), /H₂O|liên kết|O₂/);
  assert.doesNotMatch(shown('a-own'), /⁺|⁻|HCl|chung|nhường/);
  const salt = byId('a-salt').figure.svg;
  assert.equal([...salt.matchAll(/>Cl⁻</g)].length, 4); assert.equal([...salt.matchAll(/>Na⁺</g)].length, 5);
  const kettle = byId('a-water').figure.svg, n = [...kettle.matchAll(/class="kettle-o"/g)].length;
  assert.equal(n, 4); assert.equal([...kettle.matchAll(/class="kettle-h"/g)].length, 2 * n);
  // thuật ngữ của bài là "dùng chung", không phải "góp chung"
  assert.doesNotMatch(JSON.stringify(lesson), /góp chung|[Oo]pposite attract/);
});

/* ===== Luật 91: khung rộng <= 400, cỡ chữ, vừa khung theo text-anchor (cộng dồn <g transform>), giãn dòng VI/EN >= 1,1 ===== */
function checkSvgTextBounds(svg, where, tileMin) {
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
    const min = W < 400 ? tileMin || 28 : 18;   // lớp 7: VI và EN >= 18 ở khung 400; ô 200: >= 28 (xếp nhóm), >= 34 (sắp thứ tự)
    assert.ok(fs >= min - 1e-6, where + ' font-size ' + fs + ' < ' + min + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 6 && right <= box.x + box.w - 6,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
    }
  });
}

test('luật 91: mọi chữ SVG trong c7-bonds đủ cỡ, vừa khung, song ngữ (+ các ca phủ định)', () => {
  const VN = /[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i;
  const lone = (svg) => [...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].filter((m) => !/class="/.test(m[1]) && VN.test(m[2])).map((m) => m[2]);
  const figs = [];
  (function walk(v, trail, tileMin) {
    if (!v || typeof v !== 'object') return;
    const min = v.type === 'order' ? 34 : tileMin;   // ô sắp thứ tự chỉ rộng 84 px trên điện thoại
    if (typeof v.svg === 'string' && !/<image\b/.test(v.svg)) figs.push([trail, v.svg, min]);
    for (const [k, c] of Object.entries(v)) walk(c, trail + '.' + k, min);
  })(lesson, 'lesson', 28);
  assert.ok(figs.length >= 28, 'figures found: ' + figs.length);
  assert.equal(figs.filter((f) => f[2] === 34).length, 4);
  figs.forEach(([trail, svg, min]) => { checkSvgTextBounds(svg, trail, min); assert.deepEqual(lone(svg), [], trail + ': chữ chỉ có tiếng Việt'); });
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="20">Hút nhau</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Attract</text></g>';
  // nhãn hợp lệ phải qua, để biết các ca dưới trượt đúng vì lỗi đã cài
  checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 62) + '</g>'), 'pos');
  checkSvgTextBounds(svg(200, '<text x="100" y="60" text-anchor="middle" font-size="34">Mg²⁺</text>'), 'pos', 34);
  assert.deepEqual(lone(svg(400, '<text x="200" y="50">Hút nhau</text>')), ['Hút nhau']);
  const bad = (w, inner, re, min) => assert.throws(() => checkSvgTextBounds(svg(w, inner), 'neg', min), re);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="190" y="56" text-anchor="middle" font-size="20">Lệch phải quá</text>', /box overflow/);
  bad(400, '<text x="370" y="56" text-anchor="middle" font-size="20">Lệch phải</text>', /canvas overflow/);
  bad(400, '<text x="30" y="56" text-anchor="middle" font-size="20">Lệch trái</text>', /canvas overflow/);
  bad(400, '<text x="100" y="56" text-anchor="end" font-size="20">Tràn mép trái</text>', /canvas overflow/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="20">Hút nhau</text></g></g>', /canvas overflow/);
  bad(400, pair(17, 62), /font-size 17 < 18/);
  bad(400, pair(18, 61), /VI\/EN gap/);
  bad(400, '<g transform="scale(0.5)"><text x="200" y="56" font-size="20">Na</text></g>', /font-size 10 < 18/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="26">NaF</text>', /font-size 26 < 28/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="32">Mg</text>', /font-size 32 < 34/, 34);
  bad(480, '<text x="200" y="56" text-anchor="middle" font-size="20">Na</text>', /width 480/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="20">Na &amp;amp; Cl</text>', /amp/);
});

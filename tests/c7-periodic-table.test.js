'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-periodic-table'] });
const lesson = KL.lessons['c7-periodic-table'];
const model = KL.widgets['c7-periodic-table/table-lab'].model;

test('the first twenty elements follow atomic number and use their correct cell coordinates', () => {
  const order = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca'.split(' ');
  const expectedGroups = ['IA', 'VIIIA', 'IA', 'IIA', 'IIIA', 'IVA', 'VA', 'VIA', 'VIIA', 'VIIIA',
    'IA', 'IIA', 'IIIA', 'IVA', 'VA', 'VIA', 'VIIA', 'VIIIA', 'IA', 'IIA'];
  order.forEach((symbol, index) => {
    const entry = model.find(symbol);
    const number = index + 1;
    assert.equal(entry.number, number);
    assert.equal(entry.period, number <= 2 ? 1 : number <= 10 ? 2 : number <= 18 ? 3 : 4);
    assert.equal(entry.group, expectedGroups[index]);
  });
  assert.equal(model.find('Cu'), null);
});

test('a shared row and a shared column are distinct comparisons', () => {
  assert.deepEqual({ ...model.compare('Na', 'Mg') }, { samePeriod: true, sameGroup: false });
  assert.deepEqual({ ...model.compare('Li', 'Na') }, { samePeriod: false, sameGroup: true });
  assert.deepEqual({ ...model.compare('He', 'Ne') }, { samePeriod: false, sameGroup: true });
  assert.deepEqual({ ...model.compare('Ca', 'Cl') }, { samePeriod: false, sameGroup: false });
  assert.equal(model.compare('Fe', 'Cl'), null);
});

test('pictures show the actual sodium cell and the correct third period sequence', () => {
  const [cell, row, column, kinds] = lesson.steps.summary.keyPoints.map((item) => item.svg);
  assert.match(cell, />11<.*>Na<.*>sodium<.*>≈ 23</s);
  assert.match(row, />11<.*>Na<.*>12<.*>Mg<.*>13<.*>Al<.*>18<.*>Ar</s);
  assert.match(column, />3<.*>Li<.*>11<.*>Na<.*>19<.*>K</s);
  assert.match(kinds, />11<.*>Na<.*>17<.*>Cl<.*>18<.*>Ar</s);
});

test('the lesson is bilingual and every question marks the factual choice once', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.equal(lesson.steps.hook.options[lesson.steps.hook.answer].text.en, 'Li');
  const expected = {
    'check-row': '2 electrons', 'p-cell': 'Cell 26', 'p-error': 'Both are in the same top row',
    'p-right': 'Noble gas', 'p-shell': '4 shells, 7 outer electrons', 'a-label': 'No, Ca is calcium; the symbol for carbon is C',
    'a-balloon': 'Its only electron shell is already full',
    // nguồn mở đợt 3 (11/12/2026)
    'c7-pt-whatif-right-of-na': 'Gains 1 proton, making 16 protons',
    'c7-pt-err-period-group-o-f': 'A row is a period: O and F share period 2, not a group',
    'c7-pt-apply-cell-k': 'The atomic mass of K is about 39 amu',
    'c7-pt-apply-h-left': 'Because H is a gas without any metallic shine'
  };
  const check = lesson.steps.why.blocks.find((block) => block.type === 'check').question;
  const questions = [check, ...lesson.steps.practice.questions, ...lesson.steps.apply.questions];
  const mcqs = questions.filter((question) => question.options);   // added drag games and the own-words question have no options
  assert.deepEqual(questions.filter((question) => !question.options).map((question) => question.id), ['p-table-region-sort', 'a-find-element-order', 'a-own']);
  assert.equal(mcqs.length, Object.keys(expected).length);
  for (const question of mcqs) {
    const choices = question.options.filter((option) => option.correct);
    assert.equal(choices.length, 1, question.id);
    assert.equal(choices[0].text.en, expected[question.id], question.id);
  }
});

/* Nguồn mở đợt 3 nhóm F (11/12/2026): PhET Build an Atom, chỉ lấy ý. */
test('nguồn mở đợt 3: P -> S adds 1 proton, O and F share period 2, K cell 19 / 39, H on the left', () => {
  assert.equal(lesson.version, 6);
  const s = lesson.steps, P = s.practice.questions.map((q) => q.id), A = s.apply.questions.map((q) => q.id);
  assert.equal(P[P.indexOf('p-right') + 1], 'c7-pt-whatif-right-of-na');
  assert.equal(P[P.indexOf('p-error') + 1], 'c7-pt-err-period-group-o-f');
  assert.deepEqual(Array.from(A.slice(A.indexOf('a-balloon') + 1, A.indexOf('a-balloon') + 3)), ['c7-pt-apply-cell-k', 'c7-pt-apply-h-left']);
  assert.ok(P.length <= 8 && s.apply.questions.filter((q) => q.type !== 'open').length <= 5);
  const q = (id) => s.practice.questions.concat(s.apply.questions).find((x) => x.id === id);
  assert.equal(q('c7-pt-whatif-right-of-na').kind, 'what-if'); assert.equal(q('c7-pt-err-period-group-o-f').kind, 'find-error');
  assert.equal(q('c7-pt-apply-cell-k').kind, 'real-world'); assert.equal(q('c7-pt-apply-h-left').kind, 'real-world');
  const p = model.find('P'), sulfur = model.find('S'), o = model.find('O'), f = model.find('F'), k = model.find('K'), h = model.find('H');
  assert.equal(p.number, 15); assert.equal(sulfur.number, p.number + 1); assert.equal(sulfur.period, p.period);
  assert.equal(o.period, 2); assert.equal(f.period, 2); assert.equal(o.group, 'VIA'); assert.equal(f.group, 'VIIA');
  assert.equal(k.number, 19); assert.equal(k.period, 4); assert.equal(h.number, 1); assert.equal(h.group, 'IA');
  const svg = (id) => q(id).figure.svg;
  assert.match(svg('c7-pt-whatif-right-of-na'), />15 p</); assert.match(svg('c7-pt-whatif-right-of-na'), />\? p</);
  assert.doesNotMatch(svg('c7-pt-whatif-right-of-na'), />16|>S</, 'the answer 16 is not drawn');
  assert.match(svg('c7-pt-err-period-group-o-f'), />8<.*>O<.*>9<.*>F</s);
  assert.doesNotMatch(svg('c7-pt-err-period-group-o-f'), /Chu kì|Period|Nhóm|Group/, 'the picture does not name the answer');
  assert.match(svg('c7-pt-apply-cell-k'), />19<.*>K<.*>potassium<.*>≈ 39</s);
  assert.match(svg('c7-pt-apply-h-left'), />1 · H<.*>3 · Li<.*>11 · Na</s);
  assert.doesNotMatch(svg('c7-pt-apply-h-left'), /Phi kim|Nonmetal/);
  ['c7-pt-whatif-right-of-na', 'c7-pt-err-period-group-o-f', 'c7-pt-apply-cell-k', 'c7-pt-apply-h-left'].forEach((id) =>
    [...svg(id).matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18, id)));
});

/* Every answer number is recomputed here: electrons per shell for the first 20 elements, period and main group. */
const SHELL_CAP = [2, 8, 8, 2];
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
function shells(z) { const out = []; for (const cap of SHELL_CAP) { if (!z) break; out.push(Math.min(z, cap)); z -= out[out.length - 1]; } return out; }
const allQuestions = () => [lesson.steps.why.blocks.find((b) => b.type === 'check').question, ...lesson.steps.practice.questions, ...lesson.steps.apply.questions];
const byId = (id) => allQuestions().find((x) => x.id === id);
const right = (id, lang) => byId(id).options.find((o) => o.correct).text[lang || 'vi'];
const wrong = (id) => Array.from(byId(id).options.filter((o) => !o.correct), (o) => o.text.vi);

test('the taught rule holds for the first 20 elements: period = shells, main group = outer electrons, except He', () => {
  for (const sym of 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca'.split(' ')) {
    const e = model.find(sym), sh = shells(e.number);
    assert.equal(sh.length, e.period, sym);
    if (sym === 'He') { assert.deepEqual(sh, [2]); assert.equal(e.group, 'VIIIA'); } else assert.equal(ROMAN[sh[sh.length - 1]] + 'A', e.group, sym);
  }
  assert.match(lesson.steps.why.blocks[0].items[1].text.vi, /Số thứ tự chu kì bằng số lớp electron/);
  assert.match(JSON.stringify(lesson.steps.why.blocks), /bằng số thứ tự nhóm\. Riêng He ở nhóm VIIIA chỉ có 2 electron/);
});

test('answers are recomputed: Ca outer electrons, iron cell, H and He, Kr, Br, He, nitrogen', () => {
  const outer = (sym) => shells(model.find(sym).number).slice(-1)[0];
  assert.equal(right('check-row'), outer('Ca') + ' electron'); assert.equal(outer('Mg'), outer('Ca'));
  assert.deepEqual({ ...model.compare('Mg', 'Ca') }, { samePeriod: false, sameGroup: true });
  assert.ok(wrong('check-row').includes(model.find('Ca').period + ' electron'));

  const [p, n] = byId('p-cell').prompt.vi.match(/\d+/g).map(Number);
  assert.deepEqual([p, n], [26, 30]);
  assert.equal(right('p-cell'), 'Ô ' + p);
  assert.deepEqual(wrong('p-cell'), ['Ô ' + (p + n), 'Ô ' + (p + n + p)]);

  assert.deepEqual({ ...model.compare('H', 'He') }, { samePeriod: true, sameGroup: false });
  assert.equal(model.find('Ar').group, 'VIIIA');   // Kr sits below Ar
  assert.match(byId('p-right').prompt.vi, /ba loại kim loại, phi kim, khí hiếm/);

  const [, per, grp] = byId('p-shell').prompt.vi.match(/chu kì (\d), nhóm (V?I*)A/);
  assert.equal(right('p-shell'), per + ' lớp, ' + ROMAN.indexOf(grp) + ' electron lớp ngoài cùng');
  assert.deepEqual(shells(model.find('He').number), [SHELL_CAP[0]]);
  assert.match(byId('a-label').explain.vi, new RegExp('ô ' + model.find('Ca').number + '\\).*ô ' + model.find('C').number + '\\)'));

  const order = byId('a-find-element-order'), e = model.find('N'), sh = shells(e.number);
  assert.match(order.prompt.vi, new RegExp('các lớp electron ' + sh.join(', ') + '\\. Cô dặn: tìm hàng trước, tìm cột sau'));
  assert.deepEqual(Array.from(order.items, (i) => i.text.vi), ['Đếm số lớp electron: ' + sh.length, 'Tới hàng chu kì ' + e.period,
    'Đếm electron lớp ngoài cùng: ' + sh[sh.length - 1], 'Tới cột ' + e.group + ', gặp N']);
});

test('the region game asks for the place: no group, number or type on buckets, cards or tiles; positions follow the table', () => {
  const g = byId('p-table-region-sort');
  assert.deepEqual(Array.from(g.buckets, (b) => b.label.vi), ['Bên trái bảng', 'Góc trên bên phải', 'Cột ngoài cùng bên phải']);
  assert.doesNotMatch(JSON.stringify([g.prompt, g.buckets.map((b) => b.label)]), /kim loại|phi kim|khí hiếm|metal|noble/i);
  g.items.forEach((it) => {
    const sym = it.text.vi.match(/\((\w+)\)/)[1], e = model.find(sym), col = ROMAN.indexOf(e.group.slice(0, -1));
    assert.equal(it.bucket, col <= 2 ? 'b1' : col === 8 ? 'b3' : 'b2', sym);
    assert.doesNotMatch(it.text.vi + it.text.en + it.alt.vi + it.alt.en, /nhóm|group|\d|[IV]A\b/, sym);
    assert.deepEqual([...it.svg.matchAll(/<text[^>]*>([^<]*)</g)].map((t) => t[1]), [sym]);
  });
});

test('question figures and alts do not show their own answer', () => {
  const none = (id, re) => { const f = byId(id).figure; assert.doesNotMatch(f.svg.replace(/<[^>]*>/g, '|') + f.alt.vi + f.alt.en, re, id); };
  none('p-cell', /26|56|82/); none('p-error', /cùng hàng|same row|Chu kì 1|Period 1/i); none('p-right', /khí hiếm|noble|VIIIA/i);
  none('p-shell', /[47] (lớp|shells|e\b)/); none('a-label', /calcium/i); none('a-balloon', /đầy|full|khí hiếm|noble/i);
  // the milk label asks about Ca: nothing earlier in practice may name it
  assert.doesNotMatch(JSON.stringify([lesson.steps.hook, lesson.steps.why, lesson.steps.summary, lesson.steps.practice]), /calcium|carbon/i);
});

/* Rule 91: width <= 400, font size, text inside the frame and its box by text-anchor (nested <g transform> measured), VI/EN gap >= 1.1. */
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
    const min = W < 400 ? (tileMin || 28) : 18;   // khung 400: >= 18; ô xếp nhóm 200: >= 28; ô xếp thứ tự 200: >= 34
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

test('rule 91 SVG: every picture passes, order tiles need text >= 34, with negative cases', () => {
  const figs = [];
  (function walk(v, trail, tileMin) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') figs.push([trail, v.svg, tileMin]);
    for (const [k, c] of Object.entries(v)) walk(c, trail + '.' + k, v.type === 'order' ? 34 : tileMin);
  })(lesson, 'lesson');
  assert.ok(figs.length >= 35, 'figures found: ' + figs.length);
  assert.equal(figs.filter((x) => x[2] === 34).length, 4);
  figs.forEach(([trail, svg, tileMin]) => checkSvgTextBounds(svg, trail, tileMin));
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="18">Nhóm</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Group</text></g>';
  checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 60) + '</g>'), 'pos');
  checkSvgTextBounds(svg(200, '<text x="100" y="70" text-anchor="middle" font-size="34">5 e</text>'), 'pos', 34);
  const bad = (w, inner, re, tileMin) => assert.throws(() => checkSvgTextBounds(svg(w, inner), 'neg', tileMin), re);
  bad(400, '<rect x="100" y="20" width="120" height="60" rx="8"/><text x="160" y="56" text-anchor="middle" font-size="18">Nguyên tố hoá học</text>', /box overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="200" y="56" text-anchor="middle" font-size="18">Lệch phải</text>', /box overflow/);
  bad(400, '<text x="30" y="56" text-anchor="middle" font-size="18">Tràn mép</text>', /canvas overflow/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="18">Chu kì</text></g></g>', /canvas overflow/);
  bad(400, pair(17, 60), /font-size 17 < 18/);
  bad(400, pair(18, 59), /VI\/EN gap/);
  bad(400, '<g transform="scale(0.5)"><text x="200" y="56" font-size="18">Nhóm</text></g>', /font-size 9 < 18/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="26">Li</text>', /font-size 26 < 28/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="32">5 e</text>', /font-size 32 < 34/, 34);
  bad(480, '<text x="200" y="56" text-anchor="middle" font-size="18">Nhóm</text>', /width 480/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="18">Ô &amp;amp; hàng</text>', /amp/);
});

/* c7-formula-write: questions added from nguồn mở đợt 3 nhóm F (11/12/2026), self-written "valence hooks" idea.
 * Answers are checked against the valence model of c7-valence (lessons/c7-valence/widgets.js). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-valence', 'c7-formula-write'] });
const m = KL.widgets['c7-valence/hands'].model;
const lesson = KL.lessons['c7-formula-write'], s = lesson.steps;
const q = (id) => s.practice.questions.find((x) => x.id === id);
const right = (id) => q(id).options.filter((o) => o.correct);
const big = (svg) => [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].every((f) => +f[1] >= 18);

test('nguồn mở đợt 3: placed after their anchors, within the step limits', () => {
  assert.equal(lesson.version, 4);
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
  const P = s.practice.questions.map((x) => x.id);
  assert.equal(P[P.indexOf('p-iron') + 1], 'c7-fw-whatif-cu-valency');
  assert.equal(P[P.indexOf('p-magnesium') + 1], 'c7-fw-err-reverse-ph3');
  assert.ok(P.length <= 8);
  assert.equal(q('c7-fw-whatif-cu-valency').kind, 'what-if');
  assert.equal(q('c7-fw-err-reverse-ph3').kind, 'find-error');
});

test('nguồn mở đợt 3: Cu (I) + O (II) = Cu2O, P (III) + H (I) = PH3; hooks drawn match the valencies', () => {
  assert.equal(right('c7-fw-whatif-cu-valency').length, 1); assert.equal(right('c7-fw-err-reverse-ph3').length, 1);
  const cu = m.indices(1, 2), ph = m.indices(3, 1);
  assert.equal(right('c7-fw-whatif-cu-valency')[0].text.en, m.formula('Cu', cu.x, 'O', cu.y));
  assert.equal(m.formula('Cu', cu.x, 'O', cu.y), 'Cu₂O');
  assert.equal(m.formula('Cu', m.indices(2, 2).x, 'O', m.indices(2, 2).y), 'CuO');
  assert.equal(m.hands(1, 1, 2, 2).balanced, false, 'CuO2: 1 ≠ 4');
  assert.equal(right('c7-fw-err-reverse-ph3')[0].text.en, m.formula('P', ph.x, 'H', ph.y));
  assert.equal(m.formula('P', ph.x, 'H', ph.y), 'PH₃');
  assert.equal(3 * 3, 9); assert.equal(m.hands(3, 3, 1, 1).balanced, false, 'P3H: 9 ≠ 1');
  assert.equal(m.hands(3, 1, 1, 1).balanced, false, 'PH: 3 ≠ 1');
  const c = q('c7-fw-whatif-cu-valency').figure.svg, p = q('c7-fw-err-reverse-ph3').figure.svg;
  assert.equal((c.match(/class="join"/g) || []).length, 2, 'CuO: 2 hooks meet 2 hooks');
  assert.equal((c.match(/class="hook"/g) || []).length, 1 + 2, 'Cu (I) has 1 free hook, O (II) has 2');
  assert.match(c, />CuO</); assert.match(c, />\?</); assert.doesNotMatch(c, /Cu₂O/);
  assert.equal((c.match(/>Cu \(I\)</g) || []).length, 1, 'only one Cu card: the answer is not drawn');
  assert.equal((p.match(/class="hook"/g) || []).length, 3 + 1, 'P (III) 3 hooks, one sample H (I) 1 hook');
  assert.match(p, />P₃H \?</); assert.doesNotMatch(p, /PH₃/);
  [c, p].forEach((svg) => assert.ok(big(svg)));
});

/* ================= Luật 91: MỌI hình SVG của bài. Khung <= 400; chữ VI >= 21, EN >= 18, ô rộng 200 >= 28; hệ số rộng 0,55; chữ nằm trong 2..W-2,
 * trong 0..H, trong ô chứa nó ít nhất 6; không hai nhãn nào đè nhau ở chế độ VI, EN, VI + EN; đo cả <g transform> lồng nhau và tspan; chữ tiếng Việt và
 * số có dấu phẩy phải có lớp "vi" cùng bản "en" trong <g class="bi-svg">. ================= */
function readSvg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  assert.doesNotMatch(svg, /&amp;/, where + ': &amp;');
  const attr = (tag, k) => { const m = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const numOf = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrixOf = (tag) => {
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else assert.fail(where + ': transform ' + t[1] + ' chưa được đo');
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[4], m[3] * y + m[5]];
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const rects = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': thừa </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrixOf(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], m = mul(top.m, matrixOf(a)), p = at(m, numOf(a, 'x', 0), numOf(a, 'y', 0)), r = at(m, numOf(a, 'x', 0) + numOf(a, 'width', 0), numOf(a, 'y', 0) + numOf(a, 'height', 0));
      rects.push({ x: p[0], y: p[1], w: r[0] - p[0], h: r[1] - p[1] });
    } else {
      const a = tok[3], m = mul(top.m, matrixOf(a)), k = m[0], base = numOf(a, 'font-size', 0), cls = (attr(a, 'class') || '').split(/\s+/);
      const lang = cls.includes('en') ? 'en' : cls.includes('vi') ? 'vi' : '';
      // từng khúc chữ: chữ trần và tspan; tspan có x là dòng mới, không có x thì nối tiếp
      const lines = [];
      let dy = numOf(a, 'y', 0);
      for (const p of tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>|([^<]+)/g)) {
        const sa = p[1] || '', txt = p[3] !== undefined ? p[3] : p[2], fs = numOf(sa, 'font-size', base);
        dy += numOf(sa, 'dy', 0);
        const x = attr(sa, 'x');
        if (!lines.length || x !== null) lines.push({ x: x === null ? numOf(a, 'x', 0) : +x, parts: [] });
        lines[lines.length - 1].parts.push({ txt, fs, y: dy });
      }
      lines.forEach((l) => {
        const txt = plain(l.parts.map((q) => q.txt).join(''));
        if (!txt) return;
        const w = l.parts.reduce((s, q) => s + (l.parts.length > 1 ? q.txt : txt).length * 0.55 * q.fs, 0) * k, x = at(m, l.x, 0)[0], anchor = attr(a, 'text-anchor') || 'start';
        const left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
        const ys = l.parts.filter((q) => q.txt.trim());
        texts.push({ txt, x, y: at(m, 0, l.parts[0].y)[1], fs: base * k, small: Math.min(...ys.map((q) => q.fs)) * k, left, right: left + w,
          top: Math.min(...ys.map((q) => at(m, 0, q.y - 0.8 * q.fs)[1])), bottom: Math.max(...ys.map((q) => at(m, 0, q.y + 0.25 * q.fs)[1])), lang, bi: top.bi });
      });
    }
  }
  assert.equal(stack.length, 1, where + ': thiếu </g>');
  return { W: +vb[1], H: +vb[2], rects, texts };
}
const VI_MARK = /[ăâđêôơưàáạảãấầẩẫậắằẳẵặèéẹẻẽếềểễệìíịỉĩòóọỏõốồổỗộớờởỡợùúụủũứừửữựỳýỵỷỹ]/i;
const seen = (texts, mode) => texts.filter((t) => mode === 'both' || !t.lang || t.lang === mode);
function checkSvgText(svg, where) {
  const { W, H, rects, texts } = readSvg(svg, where);
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);
  const pairs = {};
  texts.forEach((t) => { if (t.bi) (pairs[t.bi] = pairs[t.bi] || []).push(t); });
  texts.forEach((t) => {
    const at = where + ' "' + t.txt + '" ', group = t.bi ? pairs[t.bi] : [];
    const min = W < 400 ? 28 : t.lang === 'en' ? 18 : 21;
    assert.ok(t.fs >= min && t.small >= Math.min(min, 21), at + 'font-size ' + t.fs + '/' + t.small + ' < ' + min);
    assert.ok(t.left >= 2 && t.right <= W - 2, at + 'canvas overflow [' + t.left.toFixed(1) + ',' + t.right.toFixed(1) + '] W=' + W);
    assert.ok(t.top >= 0 && t.bottom <= H, at + 'vertical overflow [' + t.top.toFixed(1) + ',' + t.bottom.toFixed(1) + '] H=' + H);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h + 4).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) assert.ok(t.left >= box.x + 6 && t.right <= box.x + box.w - 6 && t.top >= box.y && t.bottom <= box.y + box.h, at + 'box overflow');
    if (t.lang) assert.ok(group.some((o) => o.lang === (t.lang === 'vi' ? 'en' : 'vi')), at + 'missing language pair');
    if (t.lang !== 'vi') assert.ok(!VI_MARK.test(t.txt) && !/\d,\d/.test(t.txt), at + 'missing class vi');
    if (t.lang === 'vi') assert.ok(!/\d\.\d/.test(t.txt), at + 'decimal point in Vietnamese');
    if (t.lang === 'en') { const v = group.filter((o) => o.lang === 'vi').pop(); assert.ok(t.y - v.y >= 1.1 * v.fs - 1e-6, at + 'VI/EN gap ' + (t.y - v.y)); }
  });
  for (const mode of ['vi', 'en', 'both']) {
    const T = seen(texts, mode);
    T.forEach((a, i) => T.slice(i + 1).forEach((b) => assert.ok(a.right <= b.left + 1 || b.right <= a.left + 1 || a.bottom <= b.top + 1 || b.bottom <= a.top + 1, where + ' ' + mode + ' overlap "' + a.txt + '" x "' + b.txt + '"')));
  }
  return texts.length;
}
const labels = (svg, mode) => seen(readSvg(svg, 'labels').texts, mode).map((t) => t.txt);
function allSvgs(L) {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) if (k === 'svg' && typeof c === 'string') figs.push([trail, c]); else walk(c, trail + '.' + ((c && c.id) || k));
  })(L.steps, 'steps');
  return figs;
}
test('luật 91: các ca phủ định của phép đo', () => {
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">Rừng</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Forest</text></g>';
  checkSvgText(svg(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  const bad = (w, inner, re) => assert.throws(() => checkSvgText(svg(w, inner), 'neg'), re);
  bad(400, '<text x="370" y="56" text-anchor="middle" font-size="21">Too far</text>', /canvas overflow/);
  bad(400, '<text x="30" y="56" text-anchor="middle" font-size="21">Off left edge</text>', /canvas overflow/);
  bad(400, '<text x="60" y="56" text-anchor="end" font-size="21">End anchor</text>', /canvas overflow/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="21">Nested</text></g></g>', /canvas overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60"/><text x="200" y="56" text-anchor="middle" font-size="21">In the box</text>', /box overflow/);
  bad(400, '<text x="200" y="119" text-anchor="middle" font-size="21">Low</text>', /vertical overflow/);
  bad(400, '<text x="200" y="12" text-anchor="middle" font-size="21">High</text>', /vertical overflow/);
  bad(400, '<text x="200" y="50" text-anchor="middle" font-size="21">One</text><text x="210" y="60" text-anchor="middle" font-size="21">Two</text>', /overlap/);
  bad(400, '<text x="200" y="50" text-anchor="middle" font-size="21">Rừng</text>', /missing class vi/);
  bad(400, '<text x="200" y="50" text-anchor="middle" font-size="21">0,5v</text>', /missing class vi/);
  bad(400, '<g class="bi-svg"><text class="vi" x="200" y="50" text-anchor="middle" font-size="21">Rừng</text></g>', /missing language pair/);
  bad(400, pair(14, 65), /font-size 14/);
  bad(400, pair(18, 60), /VI\/EN gap/);
  bad(400, '<g transform="scale(0.8)"><text x="200" y="56" font-size="22">Low</text></g>', /font-size 17/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="22">AB</text>', /font-size 22/);
  bad(480, '<text x="240" y="56" text-anchor="middle" font-size="22">AB</text>', /width 480/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="21">A &amp;amp; B</text>', /amp/);
});
const words = (s) => s.split(/\s+/).filter(Boolean).length;
const balanced = (q) => ['vi', 'en'].forEach((lg) => { const n = q.options.map((o) => o.text[lg].length); assert.ok(Math.max(...n) <= 1.22 * Math.min(...n), q.id + ' ' + lg + ' ' + n); });

const fs = require('node:fs'), path = require('node:path');
const all = [...s.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...s.practice.questions, ...s.apply.questions];
const byId = (id) => all.find((x) => x.id === id);
const ROMAN = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6 };
const make = (A, a, B, b) => { const i = m.indices(a, b); return m.formula(A, i.x, B, i.y); };

test('c7-formula-write: luật 91 và chuyển ngôn ngữ ở mọi hình, kể cả hình trong khối trò chơi', () => {
  const figs = allSvgs(lesson);
  assert.ok(figs.length >= 32, 'figures found: ' + figs.length);
  figs.forEach(([where, svg]) => assert.ok(checkSvgText(svg, where) > 0, where));
  // hình nằm trong khối mà không được gắn vào bài (bị ẩn) cũng phải lộ ra
  const block = JSON.parse(fs.readFileSync(path.join(__dirname, '../lessons/c7-formula-write/lesson.js'), 'utf8').match(/extendLesson\("[^"]+", (\{[\s\S]*?\n\})\);/)[1]);
  const used = new Set(figs.map((f) => f[1])), hidden = [];
  (function walk(v) { if (v && typeof v === 'object') for (const k in v) if (k === 'svg') { if (!used.has(v[k])) hidden.push(v[k]); } else walk(v[k]); })(block);
  assert.equal(hidden.length, 0, 'hình ẩn');
  assert.doesNotMatch(JSON.stringify(lesson), /ᵧ|ₓ/, 'ᵧ hiện thành chữ gamma');
  byId('p-write-oxide-order').items.forEach((it) => assert.ok(readSvg(it.svg, 'tile').texts.every((t) => t.small >= 34), 'ô xếp thứ tự chỉ rộng 84 px'));
});

test('c7-formula-write: công thức đúng tính lại từ hoá trị; mỗi câu một đáp án, đúng ở vị trí 0', () => {
  all.filter((x) => x.type === 'mcq').forEach((x) => { assert.deepEqual(Array.from(x.options, (o) => o.correct === true), Array.from(x.options, (_, i) => i === 0), x.id); assert.equal(new Set(x.options.map((o) => o.text.vi)).size, x.options.length); });
  const r = (id) => byId(id).options[0].text.vi;
  assert.equal(r('p-aluminium'), make('Mg', 2, 'N', 3)); assert.equal(r('p-aluminium'), 'Mg₃N₂');
  assert.ok(r('p-potassium').startsWith(make('K', 1, 'S', 2) + ','));
  assert.equal(r('a-salt'), make('K', 1, 'Cl', 1));
  assert.equal(r('p-iron'), (4 * 3) / 2 + ' nguyên tử O, viết ' + make('Fe', 3, 'O', 2));
  assert.ok(r('a-bridge').startsWith(make('S', 6, 'O', 2) + ',')); assert.equal(make('S', 4, 'O', 2), 'SO₂');
  assert.equal(make('Mg', 2, 'O', 2), 'MgO'); assert.equal(make('Ca', 2, 'O', 2), 'CaO'); assert.equal(r('a-lime'), '600 nguyên tử O');
  assert.equal(m.hands(2, 2, 3, 3).balanced, false); assert.equal(m.hands(2, 1, 3, 3).balanced, false); assert.equal(m.hands(2, 3, 3, 1).balanced, false);
  // mọi phép "a × x" trong lời giải thích, phản hồi đều đúng: "2 × II = 4", "4 × III = 12 = 6 × II"
  const val = (e) => e.split(' × ').map((t) => ROMAN[t] || +t).reduce((p, n) => p * n, 1);
  const eqs = [...JSON.stringify(s).matchAll(/(?:\d+|[IV]+)(?: × (?:\d+|[IV]+))?(?: = (?:\d+|[IV]+)(?: × (?:\d+|[IV]+))?(?![\dIV₀-₉/]))+/g)].map((x) => x[0]).filter((x) => x.includes('×'));
  assert.ok(eqs.length > 30, 'equations ' + eqs.length);
  eqs.forEach((e) => { const v = e.split(' = ').map(val); assert.ok(v.every((n) => n === v[0]), e); });
});

test('c7-formula-write: xếp nhóm và câu tự viết tính lại bằng mô hình hoá trị', () => {
  const g = byId('a-ratio-group-sort');
  assert.equal(g.items.length, 6);
  const made = g.items.map((it) => {
    const p = it.text.en.match(/^(\w+)\((\w+)\) and (\w+)\((\w+)\)$/), i = m.indices(ROMAN[p[2]], ROMAN[p[4]]), lo = Math.min(i.x, i.y), hi = Math.max(i.x, i.y), f = m.formula(p[1], i.x, p[3], i.y);
    assert.equal(it.bucket, { '1:1': 'b1', '1:2': 'b2', '2:3': 'b3' }[lo + ':' + hi], it.text.en);
    assert.ok(it.feedback.vi.includes('(' + f + ')') && it.feedback.en.includes('(' + f + ')'), f);
    assert.deepEqual(labels(it.svg, 'vi'), [p[2], p[1], p[4], p[3]]);
    return f;
  });
  assert.deepEqual(Array.from(made), ['MgS', 'AlN', 'Na₂O', 'SiO₂', 'Al₂S₃', 'N₂O₃']);
  const own = byId('a-own'), f = [1, 2, 4].map((v) => make('N', v, 'O', 2));
  assert.deepEqual(f, ['N₂O', 'NO', 'NO₂']);
  f.forEach((x, i) => ['vi', 'en'].forEach((lg) => { assert.ok(own.points[i][lg].includes(' ' + x), x); assert.ok(own.model[lg].includes(x), x); assert.doesNotMatch(own.prompt[lg], /N₂O|NO/); }));
  assert.deepEqual(labels(own.figure.svg, 'vi'), ['N(I) + O(II) → ?', 'N(II) + O(II) → ?', 'N(IV) + O(II) → ?']);
});

test('c7-formula-write: hình đủ dữ kiện, không in đáp án; an toàn vôi sống; hợp chất ion', () => {
  const fig = (id) => labels(byId(id).figure.svg, 'vi').join(' | ');
  assert.equal(fig('p-aluminium'), 'II | III | MgxNy | x = ? , y = ?');
  assert.equal(fig('p-potassium'), 'I | K | II | S | K ? S ?');
  assert.equal(fig('p-magnesium'), 'Mg(II), O(II) | MgO₂ ?');
  assert.equal(fig('a-lime'), 'Calcium oxide | CaO | 600 Ca : ? O');
  assert.equal(fig('a-salt'), 'Potassium chloride | K(I) , Cl(I) | → ?');
  assert.deepEqual(labels(s.apply.figure.svg, 'vi'), ['S (VI) , O (II)', 'SO₂ / SO₃']);
  assert.match(byId('a-lime').prompt.vi, /từ xa, không chạm tay/i); assert.match(byId('a-lime').prompt.en, /never touch/);
  assert.match(byId('a-lime').explain.vi, /da và mắt: chỉ người lớn có đồ bảo hộ/);
  assert.match(byId('a-salt').prompt.vi, /hợp chất ion/i);
  assert.doesNotMatch(JSON.stringify(lesson), /phân tử (NaCl|KCl|CaO|MgO|K₂S)/i);
  assert.doesNotMatch(JSON.stringify(all), /[a-zà-ỹ,] (Calcium|Chlorine|Oxygen|Carbon|Sulfur|Potassium|Phosphorus|Nitrogen|Magnesium)\b/, 'tên nguyên tố viết thường giữa câu');
  all.forEach((x) => assert.ok(words(x.prompt.vi) <= 35, x.id + ' ' + words(x.prompt.vi)));
  ['p-magnesium', 'p-potassium', 'p-iron', 'a-bridge', 'a-lime'].forEach((id) => balanced(byId(id)));
});

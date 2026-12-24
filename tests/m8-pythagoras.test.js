'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m8-pythagoras'] });
const m = KL.widgets['m8-pythagoras/triangle-lab'].model;

test('right-triangle sides and the converse distinguish all three example families', () => {
  assert.equal(m.hypotenuse(36, 48), 60);
  assert.ok(Math.abs(m.hypotenuse(0.7, 2.4) - 2.5) < 1e-12);
  assert.equal(m.hypotenuse(8, 15), 17);
  assert.equal(m.hypotenuse(40, 9), 41);
  assert.equal(m.isRight(5, 3, 4), true);
  assert.equal(m.isRight(4, 5, 6), false);
  assert.equal(m.isRight(0, 4, 4), false);
});

/** ba hình vuông: hai cạnh góc vuông p, q và hình trên cạnh huyền là hình vuông thật, dựng đúng trên cạnh đó, u px mỗi đơn vị */
function checkSquares(svg, p, q, u) {
  const size = (c) => svg.match(new RegExp('class="' + c + '" x="([\\d.]+)" y="([\\d.]+)" width="([\\d.]+)" height="([\\d.]+)"')).slice(1).map(Number);
  const P = size('sq-p'), Q = size('sq-q'), near = (a, b) => assert.ok(Math.abs(a - b) < 0.05, a + ' vs ' + b);
  near(P[2], p * u); near(P[3], p * u); near(Q[2], q * u); near(Q[3], q * u);
  const c = svg.match(/class="sq-c" points="([^"]+)"/)[1].split(' ').map((t) => t.split(',').map(Number));
  near(c[0][0], P[0] + P[2]); near(c[0][1], P[1]); near(c[1][0], Q[0] + Q[2]); near(c[1][1], Q[1]);
  c.forEach((v, i) => {
    const w = c[(i + 1) % 4], z = c[(i + 2) % 4];
    near(Math.hypot(w[0] - v[0], w[1] - v[1]), Math.hypot(p, q) * u);
    assert.ok(Math.abs((w[0] - v[0]) * (z[0] - w[0]) + (w[1] - v[1]) * (z[1] - w[1])) < 3, 'góc vuông của hình vuông lớn');
  });
}
test('the diagram fits a 3-4-5 triangle and its three square areas', () => {
  const s = KL.lessons['m8-pythagoras'].steps;
  const square = s.why.blocks[0].items[1].svg;
  assert.match(square, /class="sq-p"[^>]*width="66" height="66"/);
  assert.match(square, /class="sq-q"[^>]*width="88" height="88"/);
  checkSquares(square, 3, 4, 22);
  for (const area of [3 ** 2, 4 ** 2, 5 ** 2]) assert.ok(square.includes('>' + area + '</text>'));
  const answers = [
    'AC² = AB² + BC²',
    'It must be shorter than 8 + 15 cm',
    'The hypotenuse also doubles',
    (20 + 25) + ' cm²',
    Math.hypot(40, 9) + ' cm',
    +Math.hypot(0.7, 2.4).toFixed(9) + ' m',
    Math.hypot(36, 48) + ' cm',
    'Yes, the right angle is opposite the 130 cm strip'
  ];
  [...s.practice.questions, ...s.apply.questions].forEach((q, i) => {
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    assert.equal(q.options.find(o => o.correct).text.en, answers[i], q.id);
  });
});

/* ================= nguồn mở đợt 3 (nhóm N) & nâng cấp NC-NEON-42 ================= */
const L8 = KL.lessons['m8-pythagoras'];
const bigFonts = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});

test('m8-py-whatif-screen-20 — 40 x 9 cm board: diagonal 41 cm; rectangle at 6 px/cm, diagonal left as "? cm" outside the board', () => {
  assert.equal(L8.version, 7);
  const pq = L8.steps.practice.questions;
  const q = pq.find((x) => x.id === 'm8-py-whatif-screen-20');
  assert.ok(q && q.kind === 'what-if');
  assert.equal(pq.indexOf(q), pq.findIndex((x) => x.id === 'converse') + 1);
  assert.equal(m.hypotenuse(40, 42), 58);
  assert.equal(40 * 40 + 9 * 9, 1681);
  // cả hai lựa chọn sai đều không thể là cạnh huyền: 49 = 40 + 9, 25 = 58 − (42 − 9) < 40
  assert.deepEqual(Array.from(q.options, (o) => o.text.vi), [Math.hypot(40, 9), 40 + 9, 58 - (42 - 9)].map((n) => n + ' cm'));
  // không tấm nào đồng dạng với màn hình 48 × 36 của câu screen (24 × 18 → 30 của bản trước làm lộ 60 cm sau câu double)
  [[40, 42], [40, 9]].forEach((b) => assert.notEqual(family(...b), family(48, 36)));
  const svg = q.figure.svg;
  const r = svg.match(/class="screen" data-w="40" data-h="9" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/).slice(1).map(Number);
  assert.equal(r[2] / 40, 6); assert.equal(r[3] / 9, 6, 'same scale both ways');
  const d = svg.match(/class="diag" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/).slice(1).map(Number);
  assert.deepEqual(d, [r[0], r[1] + r[3], r[0] + r[2], r[1]], 'corner to corner');
  assert.match(svg, />\? cm</);
  const label = scan91(svg).texts.find((t) => t.txt === '? cm');
  assert.ok(label.y - label.fs * 0.74 > r[1] + r[3], 'the "? cm" stands below the board');
  assert.doesNotMatch(svg, />41/, 'the answer is not written');
  bigFonts(svg);
});

test('sum, converse: every number of the options is a mistake the feedback names', () => {
  const Q = (id) => L8.steps.practice.questions.find((x) => x.id === id);
  assert.equal(8 + 15, 23); assert.equal(8 * 8 + 15 * 15, 17 * 17); assert.equal(15 - 8, 7);
  const facts = [(c) => c < 8 + 15, (c) => c < 15, (c) => c === 15 - 8];     // chỉ điều thứ nhất đúng với cạnh huyền thật 17 cm
  Q('sum').options.forEach((o, k) => assert.equal(facts[k](Math.hypot(8, 15)), !!o.correct));
  assert.equal(facts[0](23), false, 'và 23 cm vi phạm điều đó');
  assert.match(Q('converse').options[1].text.vi, new RegExp('^' + (20 ** 2 + 25 ** 2 + '').replace(/(\d)(\d{3})$/, '$1 $2') + ' cm²$'));
  assert.equal(m.isRight(Math.sqrt(20), 5, Math.sqrt(45)), true);
  const svg = Q('converse').figure.svg;
  checkSquares(svg, Math.sqrt(20), 5, 14);
  assert.deepEqual(scan91(svg).texts.map((t) => t.txt), ['20', '25', '?'], 'không ghi quy tắc hay đáp số');
  assert.doesNotMatch(svg, /class="right"|h16 v16/, 'không vẽ kí hiệu góc vuông');
});

test('mọi chiếc thang trong bài dựng nghiêng từ 70° đến 78°, có người lớn và nền phẳng, chắc', () => {
  const deg = (up, out) => Math.atan2(up, out) * 180 / Math.PI, safe = (a) => assert.ok(a >= 70 && a <= 78, a.toFixed(1) + '°');
  const q = L8.steps.apply.questions.find((x) => x.id === 'ladder');
  const n = q.prompt.vi.match(/\d+,\d+/g).map((t) => +t.replace(',', '.'));
  assert.deepEqual(n, [0.7, 2.4]); assert.deepEqual(q.prompt.en.match(/\d+\.\d+/g).map(Number), n);
  safe(deg(n[1], n[0]));
  assert.throws(() => safe(deg(2, 1.5)), 'thang cũ 1,5 m và 2 m quá thoải'); assert.throws(() => safe(deg(3, 4)));
  const [x1, y1, x2, y2] = L8.steps.hook.figure.svg.match(/class="ladder" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/).slice(1).map(Number);
  safe(deg(y1 - y2, x1 - x2));
  assert.equal((x1 - x2) / 60, 0.7); assert.equal((y1 - y2) / 60, 2.4);
  assert.doesNotMatch(L8.steps.hook.figure.svg, />[\d,.]+( m)?</, 'hình mở bài không ghi số đo');
  [q.prompt, L8.steps.hook.scenario].forEach((t) => { assert.match(t.vi, /người lớn/); assert.match(t.vi, /nền phẳng/); assert.match(t.vi, /chắc/); assert.match(t.en, /adult/); assert.match(t.en, /flat, firm ground/); });
  assert.deepEqual(Array.from(q.options, (o) => +o.text.en.replace(' m', '')), [2.5, 0.7 + 2.4, 6.25].map((v) => +v.toFixed(2)));
});

test('nguồn mở đợt 3: m8-py-apply-carpenter-frame — 50² + 120² = 130²; the frame is drawn to scale (1.6 px/cm) with no right-angle mark', () => {
  const aq = L8.steps.apply.questions;
  const q = aq.find((x) => x.id === 'm8-py-apply-carpenter-frame');
  assert.ok(q && q.kind === 'real-world');
  assert.equal(aq.indexOf(q), aq.findIndex((x) => x.id === 'screen') + 1);
  assert.ok(aq.length <= 5);
  assert.equal(m.isRight(130, 50, 120), true);
  assert.equal(50 * 50 + 120 * 120, 130 * 130);
  const svg = q.figure.svg;
  const seg = (c) => svg.match(new RegExp('class="' + c + '" x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)"')).slice(1).map(Number);
  const len = (s) => Math.hypot(s[2] - s[0], s[3] - s[1]);
  [['s50', 50], ['s120', 120], ['s130', 130]].forEach(([c, cm]) => assert.ok(Math.abs(len(seg(c)) - cm * 1.6) < 0.3, c + ': ' + len(seg(c))));
  const base = seg('s130');
  assert.equal(base[1], base[3], 'the 130 cm strip lies flat, so the legs are not along the edges of the card');
  assert.doesNotMatch(svg, /<path d="M[\d.,]+ h\d+ v\d+"|<rect[^>]*width="1[0-4]"/, 'no right-angle square');
  ['50 cm', '120 cm', '130 cm', '?'].forEach((t) => assert.ok(svg.includes('>' + t + '<'), t));
  bigFonts(svg);
});

test('m8-pythagoras: rotated MNP 90° geometry, 4-5-6 non-right triangle scale, and the first triangle at 28 px/unit', () => {
  /* Check rotated MNP has exact 90 deg at N */
  const chk = L8.steps.why.blocks.find((b) => b.type === 'check').question;
  const mnpPts = chk.figure.svg.match(/class="tri-mnp" points="([^"]+)"/)[1].trim().split(/\s+/).map((p) => p.split(',').map(Number));
  const [M, Np, P] = mnpPts;
  const dot = (M[0] - Np[0]) * (P[0] - Np[0]) + (M[1] - Np[1]) * (P[1] - Np[1]);
  assert.equal(dot, 0, 'MNP right angle at N must have dot product 0');

  /* Check 4-5-6 triangle side lengths drawn to scale (22 px/unit) and not right-angled */
  const svg456 = L8.steps.why.blocks[1].items[1].svg;
  const pts456 = svg456.match(/class="tri-456" points="([^"]+)"/)[1].trim().split(/\s+/).map((p) => p.split(',').map(Number));
  const dAB = Math.hypot(pts456[1][0] - pts456[0][0], pts456[1][1] - pts456[0][1]);
  const dAC = Math.hypot(pts456[2][0] - pts456[0][0], pts456[2][1] - pts456[0][1]);
  const dBC = Math.hypot(pts456[2][0] - pts456[1][0], pts456[2][1] - pts456[1][1]);
  assert.ok(Math.abs(dAB / 22 - 6) < 0.05);
  assert.ok(Math.abs(dAC / 22 - 4) < 0.05);
  assert.ok(Math.abs(dBC / 22 - 5) < 0.05);
  const tri = L8.steps.why.blocks[0].items[0].svg.match(/class="tri" d="M([\d.]+),([\d.]+) V([\d.]+) H([\d.]+) Z"/).slice(1).map(Number);
  assert.equal(tri[2] - tri[1], 3 * 28); assert.equal(tri[3] - tri[0], 4 * 28);
});

/* ================= Luật 91: đo MỌI hình của bài và các trạng thái chính của thí nghiệm =================
 * Bề rộng chữ = số kí tự × 0,55 × cỡ chữ. Đo riêng ba chế độ: chỉ Việt, chỉ Anh (js/svg.js kéo dòng Anh lên chỗ dòng Việt), cả hai.
 * Bắt: khung rộng quá 400; tràn bốn mép (cộng cả <g transform="translate">); chữ Việt < 21, chữ Anh và công thức < 18; hai dòng Việt, Anh
 * sát nhau; hai nhãn đè nhau; chữ đè nét vẽ hoặc đè khung; chữ sát mép ô; chữ trung lập có tiếng Việt hoặc số thập phân dấu phẩy.
 * Dòng Anh lớp en-swap nằm đúng chỗ dòng Việt và chỉ hiện ở chế độ chỉ tiếng Anh (css/app.css).
 * Đường kẻ ô nhạt của mặt phẳng toạ độ (GRID91) được phép đi sau số có viền trắng; trục và đồ thị thì không. */
const GRID91 = ['#dbe3ec', '#e2e8f0'];
const VN91 = /[ăâđêôơưàáảãạắằẳẵặấầẩẫậèéẻẽẹếềểễệìíỉĩịòóỏõọốồổỗộớờởỡợùúủũụứừửữựỳýỷỹỵ]/i;
const attr91 = (tag, k) => { const m = new RegExp('(?:^|\\s)' + k + '="([^"]*)"').exec(tag); return m ? m[1] : null; };
const num91 = (tag, k, d) => { const v = parseFloat(attr91(tag, k)); return Number.isNaN(v) ? d : v; };
function seg91(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
function path91(d) {   // điểm cách nhau khoảng 2 px dọc theo đường M L H V C Q T A Z (tuyệt đối và tương đối)
  const tk = d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+)/g) || [], out = [];
  let i = 0, at = [0, 0], start = at, q = null, cmd = '';
  const n = () => parseFloat(tk[i++]);
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) cmd = tk[i++];
    const up = cmd.toUpperCase(), o = cmd !== up ? at : [0, 0], pt = () => [o[0] + n(), o[1] + n()];
    let to, q2 = null;
    if (up === 'Z') { out.push(...seg91(at, start)); at = start; q = null; continue; }
    if (up === 'M') { at = start = pt(); q = null; cmd = cmd === 'm' ? 'l' : 'L'; continue; }
    if (up === 'L') { to = pt(); out.push(...seg91(at, to)); }
    else if (up === 'H') { to = [o[0] + n(), at[1]]; out.push(...seg91(at, to)); }
    else if (up === 'V') { to = [at[0], o[1] + n()]; out.push(...seg91(at, to)); }
    else if (up === 'Q' || up === 'T') {
      const c = up === 'Q' ? pt() : (q ? [2 * at[0] - q[0], 2 * at[1] - q[1]] : at); to = pt(); q2 = c;
      for (let k = 0; k <= 30; k++) { const t = k / 30, u = 1 - t; out.push([0, 1].map((j) => u * u * at[j] + 2 * u * t * c[j] + t * t * to[j])); }
    } else if (up === 'C') {
      const c = pt(), e = pt(); to = pt();
      for (let k = 0; k <= 40; k++) { const t = k / 40, u = 1 - t; out.push([0, 1].map((j) => u * u * u * at[j] + 3 * u * u * t * c[j] + 3 * u * t * t * e[j] + t * t * t * to[j])); }
    } else if (up === 'A') {                      // cung tròn (hai bán kính bằng nhau): tâm tính từ hai đầu cung và hai cờ
      const r = n(), r2 = n(); n(); const large = n(), sweep = n(); to = pt();
      if (Math.abs(r - r2) > 1e-9) throw new Error('path91: chỉ đo cung tròn');
      const dx = to[0] - at[0], dy = to[1] - at[1], c = Math.hypot(dx, dy), k = Math.sqrt(Math.max(0, r * r - c * c / 4)) * (large === sweep ? -1 : 1);
      const cx = (at[0] + to[0]) / 2 - k * dy / c, cy = (at[1] + to[1]) / 2 + k * dx / c, a0 = Math.atan2(at[1] - cy, at[0] - cx);
      let da = Math.atan2(to[1] - cy, to[0] - cx) - a0;
      if (sweep && da < 0) da += 2 * Math.PI; if (!sweep && da > 0) da -= 2 * Math.PI;
      const steps = Math.max(4, Math.ceil(Math.abs(da) * r / 2));
      for (let j = 0; j <= steps; j++) out.push([cx + r * Math.cos(a0 + da * j / steps), cy + r * Math.sin(a0 + da * j / steps)]);
    } else throw new Error('path91: chưa đo lệnh ' + cmd);
    at = to; q = q2;
  }
  return out;
}
function outline91(kind, a) {
  if (kind === 'line') return seg91([num91(a, 'x1', 0), num91(a, 'y1', 0)], [num91(a, 'x2', 0), num91(a, 'y2', 0)]);
  if (kind === 'rect') {
    const x = num91(a, 'x', 0), y = num91(a, 'y', 0), r = x + num91(a, 'width', 0), b = y + num91(a, 'height', 0);
    return [[[x, y], [r, y]], [[r, y], [r, b]], [[r, b], [x, b]], [[x, b], [x, y]]].flatMap((s) => seg91(s[0], s[1]));
  }
  if (kind === 'circle' || kind === 'ellipse') {
    const rx = num91(a, kind === 'circle' ? 'r' : 'rx', 0), ry = num91(a, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 72 }, (_, i) => [num91(a, 'cx', 0) + rx * Math.cos(i * Math.PI / 36), num91(a, 'cy', 0) + ry * Math.sin(i * Math.PI / 36)]);
  }
  if (kind === 'polygon') { const p = attr91(a, 'points').trim().split(/\s+/).map((s) => s.split(',').map(Number)); return p.flatMap((v, i) => seg91(v, p[(i + 1) % p.length])); }
  return path91(attr91(a, 'd'));
}
function scan91(svg) {
  const shapes = [], texts = [], groups = [], stack = [{ x: 0, y: 0, bi: null }];
  const re = /<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|path)\b([^>]*?)\/?>|<text\b([^>]*)>([\s\S]*?)<\/text>/g;
  let m, order = 0;
  const move = (top, tag) => {
    const tr = attr91(tag, 'transform');
    if (!tr) return { x: top.x, y: top.y };
    const v = /^translate\((-?[\d.]+)(?:[\s,]+(-?[\d.]+))?\)$/.exec(tr.trim());
    if (!v) throw new Error('scan91: chưa đo transform ' + tr);
    return { x: top.x + parseFloat(v[1]), y: top.y + parseFloat(v[2] || 0) };
  };
  while ((m = re.exec(svg))) {
    const top = stack[stack.length - 1];
    order++;
    if (m[0] === '</g>') { stack.pop(); continue; }
    if (m[1] !== undefined) {
      const cls = (attr91(m[1], 'class') || '').split(/\s+/);
      const bi = cls.includes('bi-svg') ? { same: cls.includes('bi-same'), texts: [] } : top.bi;
      if (bi && bi !== top.bi) groups.push(bi);
      stack.push(Object.assign(move(top, m[1]), { bi }));
    } else if (m[2]) {
      const o = move(top, m[3]), p = outline91(m[2], m[3]).map((v) => [v[0] + o.x, v[1] + o.y]);
      const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attr91(m[3], 'fill');
      shapes.push({ order, kind: m[2], a: m[3], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), paper: m[2] === 'rect' && fill === '#ffffff' && !attr91(m[3], 'stroke'), faint: m[2] === 'line' && GRID91.includes(attr91(m[3], 'stroke')),
        solid: (m[2] === 'rect' || m[2] === 'circle') && fill && fill !== 'none', half: attr91(m[3], 'stroke') && attr91(m[3], 'stroke') !== 'none' ? num91(m[3], 'stroke-width', 1) / 2 : 0 });
    } else {
      const o = move(top, m[4]), txt = m[5].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
      if (/<tspan[^>]*\s(?:x|y|dx|dy)=/.test(m[5])) throw new Error('scan91: chưa đo tspan nhiều dòng "' + txt + '"');
      if (!txt) continue;
      const cls = (attr91(m[4], 'class') || '').split(/\s+/);
      const t = { txt, x: o.x + num91(m[4], 'x', 0), y: o.y + num91(m[4], 'y', 0), fs: num91(m[4], 'font-size', 16), anchor: attr91(m[4], 'text-anchor') || 'start',
        lang: cls.includes('vi') ? 'vi' : cls.includes('en') ? 'en' : '', bi: top.bi, swap: cls.includes('en-swap') };
      texts.push(t);
      if (top.bi) top.bi.texts.push(t);
    }
  }
  return { shapes, texts, groups };
}
function checkSvgRule91(svg, name) {
  const errs = [], add = (s) => { if (!errs.includes(name + ': ' + s)) errs.push(name + ': ' + s); };
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  if (!vb) return [name + ': missing viewBox'];
  const W = +vb[1], H = +vb[2], { shapes, texts, groups } = scan91(svg);
  if (W > 400.01) add('viewBox width ' + W + ' > 400');
  if (/NaN|undefined|&amp;amp;/.test(svg)) add('NaN, undefined or double-escaped &');
  groups.forEach((g) => {
    const vi = g.texts.find((t) => t.lang === 'vi'), en = g.texts.find((t) => t.lang === 'en');
    if (!vi && !en) return;                       // cùng một chữ cho cả hai thứ tiếng: không mang lớp, hiện ở mọi chế độ
    if (!vi || !en) { add('bi-svg missing .vi or .en "' + g.texts.map((t) => t.txt).join('|') + '"'); return; }
    if (vi.txt === en.txt) add('same text twice "' + vi.txt + '"');
    if (en.swap ? en.y !== vi.y || en.x !== vi.x : en.y - vi.y < 1.15 * vi.fs - 0.01) add('bi-svg gap ' + (en.y - vi.y) + ' "' + vi.txt + '"');
    en.pair = vi;
  });
  texts.forEach((t) => {
    if (t.lang && !t.bi) add('vi/en class outside bi-svg "' + t.txt + '"');
    if (t.fs < (t.lang === 'vi' ? 21 : 18) - 1e-6) add((t.lang || 'neutral') + ' font ' + t.fs + ' too small "' + t.txt + '"');
    if (!t.lang && (VN91.test(t.txt) || /\d,\d/.test(t.txt) || /[a-z]{2}/i.test(t.txt.replace(/(?<![a-z])(?:km\/h|km|cm|AD|BC|AC|BD|xy|ax|đ)\b/gi, '')))) add('neutral text needs vi/en "' + t.txt + '"');
    if (t.lang === 'en' && (VN91.test(t.txt) || /\d,\d(?!\d\d)/.test(t.txt))) add('Vietnamese or decimal comma in EN "' + t.txt + '"');
    if (t.lang === 'vi' && /\d\.\d/.test(t.txt)) add('decimal point in VI "' + t.txt + '"');
  });
  const walls = shapes.filter((s) => s.kind === 'rect' && s.r - s.l > 24 && s.b - s.t > 20 && s.r - s.l < W - 1 && !s.paper);
  const drawn = shapes.filter((s) => !s.faint && !(s.kind === 'rect' && (s.r - s.l >= W - 1 || s.paper)));   // nền trắng không viền của lưới không phải là nét
  ['vi', 'en', 'both'].forEach((mode) => {
    const on = texts.filter((t) => mode === 'both' ? !t.swap : !t.lang || t.lang === mode).map((t) => {
      const up = mode === 'en' && t.pair, y = up ? t.pair.y : t.y, fs = up ? t.pair.fs : t.fs, w = t.txt.length * t.fs * 0.55;
      const l = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x;
      return { t, txt: t.txt, y, fs, l, r: l + w, top: y - fs * 0.85, bot: y + fs * 0.25, hi: y - fs * 0.74, lo: y + fs * 0.2 };
    });
    on.forEach((a, i) => {
      if (a.l < 2) add('clip left "' + a.txt + '" ' + a.l.toFixed(1));
      if (a.r > W - 2) add('clip right "' + a.txt + '" ' + a.r.toFixed(1));
      if (a.top < 2) add('clip top "' + a.txt + '" ' + a.top.toFixed(1));
      if (a.bot > H - 2) add('clip bottom "' + a.txt + '" ' + a.bot.toFixed(1));
      on.slice(i + 1).forEach((b) => {
        if (a.l < b.r - 0.5 && b.l < a.r - 0.5 && a.top < b.bot - 0.5 && b.top < a.bot - 0.5) add('overlap (' + mode + ') "' + a.txt + '" & "' + b.txt + '"');
      });
      const cx = (a.l + a.r) / 2, cy = (a.hi + a.lo) / 2;
      const box = walls.filter((s) => cx > s.l && cx < s.r && cy > s.t && cy < s.b).sort((p, q) => (p.r - p.l) * (p.b - p.t) - (q.r - q.l) * (q.b - q.t))[0];
      if (box && (a.l < box.l + 4 || a.r > box.r - 4)) add('too close to its box (' + mode + ') "' + a.txt + '"');
      const back = Math.max(0, ...shapes.filter((s) => s.solid && s.l <= a.l && s.r >= a.r && s.t <= a.hi && s.b >= a.lo).map((s) => s.order));
      const hit = drawn.find((s) => s.order > back && s.p.some((p) => p[0] > a.l + 1 - s.half && p[0] < a.r - 1 + s.half && p[1] > a.hi + 1 - s.half && p[1] < a.lo - 1 + s.half));
      if (hit) add('text over a drawn ' + hit.kind + ' (' + mode + ') "' + a.txt + '"');
    });
  });
  return errs;
}
function allSvgs91(root) {
  const out = [];
  (function walk(node, key) {
    if (!node || typeof node !== 'object') return;
    if (typeof node.svg === 'string') out.push([key, node.svg]);
    Object.keys(node).forEach((k) => { if (k !== 'svg') walk(node[k], key + '.' + ((node[k] && node[k].id) || k)); });
  })(root, 'L');
  return out;
}
function negatives91() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const tx = (x, y, s, fs, an) => '<text x="' + x + '" y="' + y + '" font-size="' + (fs || 21) + '" text-anchor="' + (an || 'middle') + '">' + (s || '1234') + '</text>';
  const bi = (viFs, enFs, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="200" y="40" font-size="' + viFs + '" text-anchor="middle">' + (vi || 'Nước') + '</text><text class="en" x="200" y="' + enY + '" font-size="' + enFs + '" text-anchor="middle">' + (en || 'Water') + '</text></g>';
  const box = (x, y, w, h) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="#000" stroke-width="2"/>';
  assert.deepEqual(checkSvgRule91(svg(box(100, 10, 200, 90) + '<g transform="translate(0,6)">' + bi(21, 18, 66) + '</g>'), 'pos'), [], 'a good figure passes');
  assert.deepEqual(checkSvgRule91(svg('<line x1="10" y1="50" x2="390" y2="50" stroke="#000"/><circle cx="200" cy="50" r="24" fill="#fff"/>' + tx(200, 57, '7')), 'pos2'), [], 'a filled plate hides the line under the text');
  const bad = (s, re, why) => { const e = checkSvgRule91(s, 'neg'); assert.ok(e.some((x) => re.test(x)), why + ' was not caught: ' + JSON.stringify(e)); };
  bad(svg(tx(200, 50), 420), /viewBox width/, 'wide viewBox');
  bad(svg(bi(16, 18, 66)), /vi font 16/, 'small VI');
  bad(svg(bi(21, 16, 66)), /en font 16/, 'small EN');
  bad(svg(tx(200, 50, '12', 17)), /neutral font 17/, 'small neutral text');
  bad(svg(bi(21, 18, 55)), /bi-svg gap/, 'tight VI-EN gap');
  bad(svg(tx(395, 50)), /clip right/, 'right edge');
  bad(svg(tx(10, 50)), /clip left/, 'left edge');
  bad(svg(tx(200, 14)), /clip top/, 'top edge');
  bad(svg(tx(200, 117)), /clip bottom/, 'bottom edge');
  bad(svg('<g transform="translate(180,0)"><g transform="translate(200,0)">' + tx(5, 50) + '</g></g>'), /clip right/, 'text inside translated groups');
  bad(svg(tx(200, 50) + tx(200, 55)), /overlap \(vi\)/, 'two labels on top of each other');
  bad(svg(bi(21, 18, 66, 'Nước', 'Water in the river') + tx(300, 40)), /overlap \(en\)/, 'overlap seen in EN-only mode');
  bad(svg(bi(21, 18, 66) + tx(200, 70)), /overlap \(both\)/, 'overlap seen only in VI+EN mode');
  bad(svg(tx(200, 50) + '<line x1="190" y1="10" x2="205" y2="90" stroke="#000"/>'), /over a drawn line/, 'text over a line');
  bad(svg(tx(200, 50) + '<path d="M150 46 Q200 40 250 46"/>'), /over a drawn path/, 'text over a curve');
  bad(svg('<path d="M180,46 A20,20 0 0 1 220,46" fill="none" stroke="#000"/>' + tx(200, 40, '7')), /over a drawn path/, 'text over an angle arc');
  assert.deepEqual(checkSvgRule91(svg('<line x1="10" y1="45" x2="390" y2="45" stroke="#dbe3ec"/>' + tx(200, 50)), 'pos3'), [], 'a pale grid line may pass behind a number');
  bad(svg(box(180, 20, 40, 60) + tx(200, 50, '123456')), /over a drawn rect/, 'text over its frame');
  bad(svg(box(170, 20, 50, 60) + tx(195, 50)), /too close to its box/, 'text too close to its frame');
  bad(svg(tx(200, 50, 'Nước lặng')), /neutral text/, 'Vietnamese without vi/en class');
  bad(svg(tx(200, 50, 'hai')), /neutral text/, 'Vietnamese word without marks');
  bad(svg(tx(200, 50, '2,5')), /neutral text/, 'decimal comma in neutral text');
  bad(svg(bi(21, 18, 66, '2,5 g', '2,5 grams')), /decimal comma in EN/, 'decimal comma in EN');
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="50" font-size="21" text-anchor="middle">Nước</text></g>'), /missing .vi or .en/, 'no English twin');
}

/* ================= Chạy thí nghiệm thật trong DOM giả ================= */
function fakeDocument() {
  const TextNode = function (t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; };
  Object.defineProperty(TextNode.prototype, 'textContent', { get() { return this.value; } });
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = { setProperty() {}, removeProperty() {} }; this.html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get childNodes() { return this.children; }
    get parentNode() { return this.parent; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const s = this, has = (c) => s.className.split(' ').includes(c), set = (c, on) => { s.className = s.className.split(' ').filter((x) => x && x !== c).concat(on ? [c] : []).join(' '); }; return { add: (c) => set(c, true), remove: (c) => set(c, false), contains: has, toggle: (c, on) => set(c, on === undefined ? !has(c) : on) }; }
    get innerHTML() { return this.html; }
    set innerHTML(v) { this.children = []; this.html = String(v); }
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'disabled') this.disabled = true; }
    removeAttribute(k) { delete this.attrs[k]; if (k === 'disabled') this.disabled = false; }
    hasAttribute(k) { return k in this.attrs; }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { this.appendChild(c); if (ref) this.children.splice(this.children.indexOf(ref), 0, this.children.pop()); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this.html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    querySelector() { return null; }
    focus() {}
  }
  return { createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t), createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'), getElementById: () => null, head: new Node('head') };
}
function findAll(node, pred, out) {
  out = out || [];
  if (node.tag !== '#text' && pred(node)) out.push(node);
  node.children.forEach((c) => findAll(c, pred, out));
  return out;
}
function markup(n) {   // cây DOM giả -> chuỗi SVG, để đo bằng cùng một phép kiểm
  if (n.tag === '#text') return String(n.value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return '<' + n.tag + Object.keys(n.attrs).map((k) => ' ' + k + '="' + n.attrs[k] + '"').join('') + '>' + n.html + n.children.map(markup).join('') + '</' + n.tag + '>';
}
function mount(name) {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + 'm8-pythagoras' + '/widgets.js'].forEach(env.run);
  const done = [], host = env.ctx.document.createElement('div');
  env.ctx.KL.widgets['m8-pythagoras' + '/' + name](host, { lessonId: 'm8-pythagoras', props: {}, done: (id) => done.push(id), grade: 8 });
  const by = (k, v) => { const r = findAll(host, (n) => n.getAttribute(k) === v); assert.equal(r.length, 1, k + '=' + v + ' x' + r.length); return r[0]; };
  const click = (n, target) => { assert.ok(!n.disabled, 'the button is disabled'); assert.ok(!n.hidden, 'the button is hidden'); (n.listeners.click || []).concat(n.onclick || []).forEach((fn) => fn({ target: target || n, currentTarget: n, preventDefault() {} })); };
  return { done, host, by, click, all: (pred) => findAll(host, pred),
    slide: (n, v) => { n.value = String(v); (n.listeners.input || []).forEach((fn) => fn({ target: { value: String(v) } })); },
    svg: () => { const s = findAll(host, (n) => n.tag === 'svg' || /^<svg/.test(n.html)); assert.equal(s.length, 1); return /^<svg/.test(s[0].html) ? s[0].html : markup(s[0]); },
    say: (role) => by('data-role', role).textContent };
}


test('luật 91: mọi hình của bài sạch ở ba chế độ', () => {
  const figs = allSvgs91(L8.steps);
  assert.ok(figs.length >= 13, 'quét được ' + figs.length + ' hình');
  assert.deepEqual(figs.flatMap((f) => checkSvgRule91(f[1], f[0])), []);
});
test('luật 91: ca hỏng mẫu cho từng loại lỗi, đủ bốn mép', negatives91);

const lab = () => { const w = mount('triangle-lab'); w.sliders = w.all((n) => n.tag === 'input'); w.buttons = w.all((n) => n.tag === 'button'); return w; };
test('luật 91: thí nghiệm ở mọi độ dài hai cạnh, nhãn cỡ 21', () => {
  const w = lab(), errs = checkSvgRule91(w.svg(), 'open');
  for (let a = 2; a <= 7; a++) for (let b = 2; b <= 7; b++) {
    w.slide(w.sliders[0], a); w.slide(w.sliders[1], b);
    errs.push(...checkSvgRule91(w.svg(), a + ' x ' + b));
    const t = scan91(w.svg()).texts;
    assert.deepEqual(t.map((x) => x.txt), [String(b), String(a), 'c']); t.forEach((x) => assert.equal(x.fs, 21));
    const d = w.svg().match(/M105 (\d+) V180 h(\d+) Z/).slice(1).map(Number);
    assert.deepEqual([180 - d[0], d[1]], [20 * b, 20 * a], 'đúng tỉ lệ 20 px mỗi đơn vị');
  }
  assert.deepEqual(errs, []);
});
test('thí nghiệm: làm đúng lời nhiệm vụ thì ctx.done gọi đúng một lần, làm sai thì không gọi', () => {
  assert.deepEqual(Array.from(L8.steps.explore.tasks, (t) => t.id), ['change', 'converse']);
  [0, 1].forEach((k) => {
    const start = [3, 4][k];
    let w = lab();
    assert.deepEqual(w.done, [], 'vừa mở thì chưa xong gì');
    w.slide(w.sliders[k], start); w.slide(w.sliders[k], start - 1); assert.deepEqual(w.done, [], 'giữ nguyên hoặc giảm thì chưa xong');
    w.slide(w.sliders[k], start); assert.deepEqual(w.done, ['change'], 'giảm rồi tăng lại cũng là tăng');
    w.slide(w.sliders[k], 7); assert.deepEqual(w.done, ['change'], 'chỉ một lần');
    w = lab(); w.slide(w.sliders[k], start + 1); assert.deepEqual(w.done, ['change']);
  });
  const w = lab();
  assert.deepEqual(w.buttons.map((b) => b.textContent), ['3 · 4 · 5', '4 · 5 · 6']);
  w.click(w.buttons[0]); assert.deepEqual(w.done, [], 'bộ 3, 4, 5 không phải là bộ được yêu cầu');
  w.click(w.buttons[1]); w.click(w.buttons[1]); assert.deepEqual(w.done, ['converse']);
  assert.ok(w.host.textContent.includes('4² + 5² ≠ 6². Tam giác không vuông.'));
});

/* ================= Không tam giác hay đáp số nào của câu hỏi đã giải ở phần trước ================= */
/** bộ ba cạnh rút gọn: 24-18-30 và 48-36-60 cùng là 3-4-5 */
const family = (a, b) => { const k = [a, b].sort((x, y) => x - y); return (k[0] / k[1]).toFixed(4); };
test('không tam giác hay đáp số nào của câu hỏi đã giải trước câu đó', () => {
  const texts = [], before = {}, seen = new Set(), at = {};
  const eat = (t) => {
    texts.push(t);
    [...String(t).matchAll(/([\d,]+)² \+ ([\d,]+)²/g)].forEach((x) => seen.add(family(+x[1].replace(',', '.'), +x[2].replace(',', '.'))));
  };
  const w = lab(); eat(w.host.textContent); w.buttons.forEach((b) => { w.click(b); eat(w.host.textContent); });
  (function walk(v, k) {
    if (v == null) return;
    if (typeof v === 'string') { if (k === 'svg') scan91(v).texts.forEach((t) => { if (t.lang !== 'en') eat(t.txt); }); return; }
    if (typeof v !== 'object') return;
    if (typeof v.vi === 'string') { eat(v.vi); return; }
    if (v.id && v.prompt) { before[v.id] = texts.join(' \n '); at[v.id] = new Set(seen); }
    Object.keys(v).forEach((x) => walk(v[x], x));
  })(L8.steps, '');
  const own = { sum: [8, 15], converse: [Math.sqrt(20), 5], 'm8-py-whatif-screen-20': [40, 9], ladder: [0.7, 2.4], 'm8-py-apply-carpenter-frame': [50, 120] };
  Object.keys(own).forEach((id) => assert.equal(at[id].has(family(...own[id])), false, id + ': tam giác này đã giải ở trước'));
  assert.equal(family(24, 18), family(48, 36)); assert.ok(at.screen.has(family(3, 4)), 'bộ đọc nhận ra 3-4-5');
  const answer = { 'check-hypotenuse': /MP/, hypotenuse: /AC²/, sum: /8 \+ 15/, double: /gấp đôi/, converse: /(?<!\d)45(?!\d)/, 'm8-py-whatif-screen-20': /(?<!\d)41(?!\d)/, ladder: /2,5(?!\d)/, screen: /(?<!\d)60(?!\d)/, 'm8-py-apply-carpenter-frame': /130/ };
  Object.keys(answer).forEach((id) => assert.equal(answer[id].test(before[id]), false, id + ' đã in trước: ' + (before[id].match(answer[id]) || [''])[0]));
});

test('nguồn trong mã giữ như bản gốc', () => {
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'lessons', 'm8-pythagoras', 'lesson.js'), 'utf8');
  assert.match(src, /Tự soạn theo SGK Toán 8 KNTT, Chương IX, Bài 35/);
});

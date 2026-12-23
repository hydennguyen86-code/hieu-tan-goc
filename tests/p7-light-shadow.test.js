'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'p7-light-shadow';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/shadow-lab'].model;

test('point source gives a sharp shadow edge in geometrical optics', () => {
  for (const screen of [420, 555]) {
    const edges = model.shadow(0, screen);
    assert.ok(edges.outer > 0);
    assert.equal(edges.outer, edges.inner);
    assert.equal(model.band(0, screen), 0);
  }
});

test('wider source produces an inner umbra and an outer partial shadow on each side', () => {
  const broad = model.shadow(40, 555);
  const sharp = model.shadow(0, 555);
  assert.ok(broad.inner > 0 && broad.inner < sharp.inner);
  assert.ok(broad.outer > sharp.outer);
  assert.equal(model.project(-40, 32, 555), broad.outer);
  assert.equal(model.project(40, 32, 555), broad.inner);
});

test('partial-shadow band widens as the screen moves away from the blocker', () => {
  const near = model.shadow(40, 420);
  const far = model.shadow(40, 555);
  assert.ok(far.outer - far.inner > near.outer - near.inner);
  assert.ok(far.inner < near.inner, 'the umbra shrinks for a source wider than the blocker');
});

test('a sufficiently wide source can leave no umbra at a distant screen', () => {
  const modelResult = model.shadow(90, 555);
  assert.equal(modelResult.inner, 0);
  assert.ok(modelResult.outer > 0);
});

test('rule: band = source width x d2 / d1 while an umbra exists (lesson numeric p-band)', () => {
  for (const half of [8, 16, 24]) {
    for (const d1 of [100, 140, 200]) {
      for (const d2 of [80, 160, 280]) {
        const blockX = 90 + d1, screen = blockX + d2;
        const e = model.shadow(half, screen, blockX);
        assert.ok(e.inner > 0);
        assert.ok(Math.abs((e.outer - e.inner) - 2 * half * d2 / d1) < 1e-9);
      }
    }
  }
  // lesson numbers: 20 cm lamp, 50 cm to card, 100 cm to wall -> 40 cm
  assert.equal(20 * 100 / 50, 40);
});

test('band doubles with double blocker-to-screen distance and shrinks when the lamp moves away', () => {
  const b1 = model.band(16, 90 + 100 + 80, 190);
  const b2 = model.band(16, 90 + 100 + 160, 190);
  assert.ok(Math.abs(b2 - 2 * b1) < 1e-9);
  const far = model.band(16, 90 + 200 + 80, 290);
  assert.ok(far < b1);
});

test('point-lamp shadow height scales like distances from the lamp (lesson numeric p-height)', () => {
  const h = 10, d1 = 20, d2 = 40;
  assert.equal(h * (d1 + d2) / d1, 30);
});

test('three cards: a narrow beam passes only when the holes are in a straight line', () => {
  assert.equal(model.passes(0), true);
  for (const off of [-40, -30, -20, -10, 10, 20, 30, 40]) assert.equal(model.passes(off), false);
});

test('beam widths: parallel constant, convergent shrinks to zero at the focus, divergent grows', () => {
  const w = (type, t) => model.beamWidth(type, t, 60);
  assert.equal(w('parallel', 0), w('parallel', 1));
  assert.ok(Math.abs(w('convergent', model.FOCUS)) < 1e-9);
  assert.ok(w('convergent', 0) > w('convergent', 0.5));
  assert.ok(w('divergent', 0.2) < w('divergent', 0.6) && w('divergent', 0.6) < w('divergent', 1));
  assert.equal(w('divergent', 0), 0);
});

test('illustrative light level: none when the lamp is off or shielded, more when near', () => {
  assert.equal(model.level(false, false, true), 0);
  assert.equal(model.level(true, true, true), 0);
  assert.ok(model.level(true, false, true) > model.level(true, false, false));
  assert.ok(model.level(true, false, false) > 0);
});

test('lesson content: required ids stay mcq and a numeric/classify/myth set exists', () => {
  const L = KL.lessons[id], all = L.steps.practice.questions.concat(L.steps.apply.questions);
  assert.equal(L.version, 5);
  ['p-energy', 'p-dark'].forEach((qid) => assert.equal(all.find((x) => x.id === qid).type, 'mcq'));
  assert.ok(all.some((x) => x.type === 'numeric') && all.some((x) => x.type === 'classify'));
  assert.ok(L.steps.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'myth').length >= 2);
  assert.ok(L.steps.why.blocks.length >= 12);
});

const S = KL.lessons[id].steps;
const same = (x, y, msg) => assert.deepEqual(JSON.parse(JSON.stringify(x)), y, msg);
const checks = S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const find = (qid) => checks.concat(S.practice.questions, S.apply.questions).find((x) => x.id === qid);
const right = (qid) => find(qid).options.filter((o) => o.correct);

test('correct options keep their places (c-band second, every other mcq first)', () => {
  const mcq = checks.concat(S.practice.questions, S.apply.questions).filter((x) => x.type === 'mcq');
  assert.equal(mcq.length, 13);
  mcq.forEach((x) => same(x.options.map((o) => o.correct === true), x.id === 'c-band' ? [false, true, false] : [true, false, false], x.id));
});

test('every prompt keeps the 35-word limit in both languages', () => {
  checks.concat(S.practice.questions, S.apply.questions).forEach((x) => ['vi', 'en'].forEach((l) =>
    assert.ok(x.prompt[l].trim().split(/\s+/).length <= 35, x.id + ' ' + l)));
});

/* share of a wide source (-half..half) that a screen point y can see past the blocker (-block..block) */
function visibleShare(y, half, block, d1, d2) {
  const N = 20000; let seen = 0;
  for (let i = 0; i < N; i++) {
    const s = -half + 2 * half * (i + 0.5) / N, atBlocker = y + (s - y) * d2 / (d1 + d2);
    if (Math.abs(atBlocker) > block) seen++;
  }
  return seen / N;
}

test('c-source: one quarter and three quarters of the source are both partial shadow, three quarters is brighter', () => {
  const half = 24, d1 = 120, d2 = 160, sx = 90, blockX = sx + d1, screen = blockX + d2, e = model.shadow(half, screen, blockX);
  assert.ok(e.inner > 0);
  const at = (f) => e.inner + f * (e.outer - e.inner);
  assert.ok(Math.abs(visibleShare(at(0.25), half, 32, d1, d2) - 0.25) < 0.002, 'P');
  assert.ok(Math.abs(visibleShare(at(0.75), half, 32, d1, d2) - 0.75) < 0.002, 'Q');
  assert.equal(visibleShare(e.inner - 1, half, 32, d1, d2), 0);
  assert.equal(visibleShare(e.outer + 1, half, 32, d1, d2), 1);
  assert.match(right('c-source')[0].text.vi, /^Q sáng hơn P, và cả hai đều ở vùng nửa tối$/);
});

test('c-band: with the lamp and screen fixed, a puppet nearer the screen has a narrower band, nearer the lamp a wider one', () => {
  const screen = 90 + 380, bands = [100, 160, 220, 280, 340].map((d1) => model.band(24, screen, 90 + d1));
  for (let i = 1; i < bands.length; i++) assert.ok(bands[i] < bands[i - 1]);
  assert.match(right('c-band')[0].text.vi, /sát màn/);
});

test('p-screen: raising a wide lamp narrows the band (blocker to notebook unchanged)', () => {
  const b = [100, 150, 200].map((d1) => model.band(24, 90 + d1 + 80, 90 + d1));
  assert.ok(b[0] > b[1] && b[1] > b[2]);
  assert.match(right('p-screen')[0].text.vi, /^Hẹp lại/);
});

test('p-band: 10 cm -> 20 cm lamp doubles the band and the 25 cm plate always keeps a full shadow', () => {
  const nums = (l) => find('p-band').prompt[l].match(/\d+/g).map(Number);
  same(nums('vi'), [10, 20, 25]); same(nums('en'), [10, 20, 25]);
  const [small, big, plate] = nums('vi');
  for (const h of [30, 60, 120]) for (const gap of [1, 10, 40]) {
    const band = (w) => w * gap / h, umbra = (w) => plate + (plate - w) * gap / h;   // cm, similar triangles
    assert.ok(Math.abs(band(big) - 2 * band(small)) < 1e-9);
    assert.ok(umbra(big) > plate && umbra(small) > umbra(big));
  }
  assert.match(right('p-band')[0].text.vi, /^Rộng hơn/);
});

test('p-height: the prompt keeps its data and the answer is recomputed from it', () => {
  const x = find('p-height');
  ['vi', 'en'].forEach((l) => same(x.prompt[l].match(/\d+/g).map(Number).sort((p, q) => p - q), [10, 20, 40]));
  assert.equal(x.answer, 10 * (20 + 40) / 20);
  same(x.commonErrors.map((e) => e.value), [10, 10 * 40 / 20, 10 + 40]);
});

test('a-noon: rays graze the treetops, shadow lengths follow the angles, no label tells the answer', () => {
  const svg = find('a-noon').figure.svg;
  const rays = [...svg.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"[^>]*stroke-dasharray/g)].map((m) => m.slice(1, 5).map(Number));
  const cones = [...svg.matchAll(/<polygon points="([\d.]+),([\d.]+) ([\d.]+),([\d.]+) ([\d.]+),([\d.]+)" fill="#4d7c0f"/g)].map((m) => m.slice(1, 7).map(Number));
  assert.equal(rays.length, 2); assert.equal(cones.length, 2);
  const len = rays.map(([x1, y1, x2, y2], i) => {
    const [tx, top, , , rx, ry] = cones[i], yAt = (x) => y1 + (x - x1) * (y2 - y1) / (x2 - x1);
    assert.ok(Math.abs(yAt(tx) - top) < 0.2, 'the ray touches the top');
    assert.ok(yAt(rx) < ry, 'the ray does not cut through the tree');
    assert.ok(Math.abs(Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI - [62, 30][i]) < 0.2);
    assert.ok(Math.abs((x2 - tx) - 60 / Math.tan([62, 30][i] * Math.PI / 180)) < 0.1);
    return x2 - tx;
  });
  assert.ok(len[1] > 3 * len[0]);
  same([...svg.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]), ['Trưa', 'Noon', 'Chiều', 'Afternoon']);
  assert.doesNotMatch(find('a-noon').figure.alt.vi, /thấp|cao|dài|ngắn/);
});

test('a-eclipse: the figure above it does not print the answer; safety names certified glasses and an adult', () => {
  const fig = S.apply.figure, texts = [...fig.svg.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]).join(' | ') + fig.alt.vi + fig.alt.en;
  assert.doesNotMatch(texts, /nhỏ|small|tiny|nhật thực|eclipse/i);
  assert.match(texts, /Không theo tỉ lệ/);
  const x = find('a-eclipse');
  assert.match(x.explain.vi, /đạt chuẩn.*người lớn/); assert.match(x.explain.en, /certified.*adult/);
});

test('p-beam figure: one drawing with three rays and one with ten', () => {
  const svg = find('p-beam').figure.svg, y = [...svg.matchAll(/<line x1="94" y1="([\d.]+)"/g)].map((m) => Number(m[1]));
  assert.equal(y.filter((v) => v < 110).length, 3); assert.equal(y.filter((v) => v > 110).length, 10);
});

test('p-point figure names no light source', () => {
  same([...find('p-point').figure.svg.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]), ['?']);
});

test('a-own: three points, four lamp groups in the figure, and no shadow or answer drawn', () => {
  const x = find('a-own'), svg = x.figure.svg;
  assert.equal(x.type, 'open'); assert.equal(x.points.length, 3);
  assert.match(x.points[0].vi, /truyền thẳng.*vật đục/); assert.match(x.points[1].vi, /phía đối diện.*bốn bóng/); assert.match(x.points[2].vi, /ba cụm kia.*nhạt/);
  assert.equal((svg.match(/fill="#fde047"/g) || []).length, 4 * 3, 'four groups of three lamps');
  assert.doesNotMatch(svg, /4 bóng|bốn bóng|4 shadows/i);
  same([...svg.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]), ['?']);
});

/* ---------- Luật 91 ---------- */
function svgTextErrors(svg) {
  const errs = [], attr = (tag, k) => { const m = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  if (!vb) return ['viewBox'];
  const W = +vb[1], H = +vb[2], minSize = W <= 200 ? 28 : 18 * Math.max(1, W / 400);
  if (/&amp;amp;/.test(svg)) errs.push('amp');
  if (W > 400) errs.push('width ' + W);
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrix = (tag) => {
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cx = v[1] || 0, cy = v[2] || 0;
        m = mul(mul(mul(m, [1, 0, 0, 1, cx, cy]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -cx, -cy]);
      } else errs.push('transform ' + t[1]);
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
  const stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }], rects = [], texts = [];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); if (!stack.length) return errs.concat('</g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrix(tok[1])), bi: /bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], m = mul(top.m, matrix(a));
      if (Math.abs(m[1]) > 1e-6) continue;
      const p = at(m, num(a, 'x', 0), num(a, 'y', 0)), w = num(a, 'width', 0) * m[0], h = num(a, 'height', 0) * m[3];
      if (w > 40 && h >= 24 && w < W - 1) rects.push({ x: p[0], y: p[1], w, h });
    } else {
      const a = tok[3], m = mul(top.m, matrix(a)), k = Math.hypot(m[0], m[1]), fs = num(a, 'font-size', 16) * k;
      let y = num(a, 'y', 0);
      const spans = [...tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => [s[1], s[2]]);
      (spans.length ? spans : [['', tok[4]]]).forEach((s) => {
        y += num(s[0], 'dy', 0);
        const txt = plain(s[1]); if (!txt) return;
        const p = at(m, num(s[0], 'x', num(a, 'x', 0)), y), w = txt.length * 0.55 * fs, an = attr(a, 'text-anchor') || 'start';
        const l = an === 'middle' ? p[0] - w / 2 : an === 'end' ? p[0] - w : p[0];
        texts.push({ txt, x: p[0], y: p[1], fs, l, r: l + w, en: /class="[^"]*\ben\b/.test(a), vi: /class="[^"]*\bvi\b/.test(a), bi: top.bi });
      });
    }
  }
  if (stack.length !== 1) errs.push('<g>');
  texts.forEach((t) => {
    if (t.fs < minSize - 1e-6) errs.push('font-size ' + t.fs.toFixed(1) + ' "' + t.txt + '"');
    if (t.l < 2 || t.r > W - 2 || t.y - 0.72 * t.fs < 0 || t.y + 0.22 * t.fs > H) errs.push('canvas "' + t.txt + '" ' + t.l.toFixed(0) + '..' + t.r.toFixed(0) + ' y' + t.y);
    const box = rects.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y - 0.4 * t.fs <= r.y + r.h).sort((p, q) => p.w * p.h - q.w * q.h)[0];
    if (box && (t.l < box.x + 6 || t.r > box.x + box.w - 6 || t.y + 0.22 * t.fs > box.y + box.h)) errs.push('box "' + t.txt + '" ' + t.l.toFixed(0) + '..' + t.r.toFixed(0) + ' y' + t.y + ' in ' + box.x + '..' + (box.x + box.w) + ' y..' + (box.y + box.h));
  });
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
    const p = texts[i], q = texts[j];
    if (p.bi && p.bi === q.bi && p.vi && q.en && Math.abs(p.x - q.x) < 40 && q.y - p.y < 1.1 * p.fs - 1e-6 ) errs.push('gap "' + p.txt + '" ' + (q.y - p.y));
    if (p.r > q.l + 1 && q.r > p.l + 1 && p.y + 0.18 * p.fs > q.y - 0.72 * q.fs && q.y + 0.18 * q.fs > p.y - 0.72 * p.fs) errs.push('overlap "' + p.txt + '" / "' + q.txt + '"');
  }
  return errs;
}
/** Mọi hình của bài: cả hình trong khối <hinh-tro-choi> đang bị ảnh che. */
function allFigures() {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string' && !/<image\b/.test(v.svg)) figs.push([trail, v.svg]);
    Object.keys(v).forEach((k) => walk(v[k], trail + '.' + k));
  })(S, id);
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'lessons', id, 'lesson.js'), 'utf8');
  assert.ok(!/&amp;amp;/.test(src), '&amp;amp; hiện thành chữ');
  const block = JSON.parse(src.match(/KL\.extendLesson\("[^"]+", (\{[\s\S]*?\n\})\); \}\)/)[1]);
  Object.keys(block.figures).forEach((k) => { if (!figs.some((f) => f[1] === block.figures[k].svg)) figs.push(['block.' + k, block.figures[k].svg]); });
  return figs;
}
test('luật 91: chữ của mọi hình đủ cỡ, nằm trong khung, không đè nhau (+ các ca phủ định)', () => {
  const figs = allFigures();
  assert.equal(figs.length, 41, 'every drawn figure of the lesson');
  figs.forEach(([where, svg]) => same(svgTextErrors(svg), [], where));
  const frame = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (en, y) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="20">Rừng</text><text class="en" x="100" y="' + y + '" text-anchor="middle" font-size="' + en + '">Forest</text></g>';
  same(svgTextErrors(frame(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 63) + '</g>')), [], 'a good label passes');
  const bad = (w, inner, re) => assert.match(svgTextErrors(frame(w, inner)).join(' | '), re);
  bad(400, '<text x="370" y="56" text-anchor="middle" font-size="20">Lệch phải</text>', /canvas/);
  bad(400, '<text x="390" y="56" text-anchor="start" font-size="20">Mép</text>', /canvas/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="20">Rừng xanh</text></g></g>', /canvas/);
  bad(400, '<text x="200" y="118" text-anchor="middle" font-size="20">Sát đáy</text>', /canvas/);
  bad(400, '<rect x="20" y="20" width="220" height="60"/><text x="200" y="56" text-anchor="middle" font-size="20">Lệch phải</text>', /box/);
  bad(400, pair(17, 63), /font-size 17/);
  bad(400, pair(18, 60), /gap/);
  bad(400, '<g transform="scale(0.5)"><text x="200" y="56" font-size="20">Rừng</text></g>', /font-size 10/);
  bad(400, '<text x="200" y="56" font-size="20">Rừng</text><text x="210" y="60" font-size="20">Cây</text>', /overlap/);
  bad(400, '<text x="100" y="40" font-size="20"><tspan x="380" dy="20">Rừng</tspan></text>', /canvas/);
  bad(640, '<text x="200" y="56" font-size="28">Rừng</text>', /width 640.*font-size 28/);
  bad(400, '<text x="200" y="56" font-size="20">Cơm &amp;amp; rau</text>', /amp/);
});

/* [Opus-B] Geometry model of the mirror lab (lessons/p7-reflection/widgets.js). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p7-reflection'] });
const m = KL.widgets['p7-reflection/mirror-lab'].model;
const near = (a, b, eps) => Math.abs(a - b) < (eps || 1e-6);

test('law of reflection: angle of reflection = angle of incidence, measured from the normal', () => {
  for (let i = 0; i <= 85; i += 5) {
    assert.equal(m.reflectionAngle(i), i);
    assert.equal(m.surfaceAngle(i), 90 - i);
    assert.equal(m.between(i), 2 * i);
  }
});

test('vector reflection on a flat mirror keeps the angle and flips the normal component', () => {
  const n = { x: 0, y: -1 };
  [10, 35, 60, 80].forEach((deg) => {
    const d = { x: Math.sin(deg * Math.PI / 180), y: Math.cos(deg * Math.PI / 180) };
    const r = m.reflect(d, n);
    assert.ok(near(r.x, d.x) && near(r.y, -d.y));
    assert.ok(near(m.angleFromNormal(d, n, true), deg));
    assert.ok(near(m.angleFromNormal(r, n, false), deg));
  });
  const back = m.reflect({ x: 0, y: 1 }, n);   // straight in, straight back
  assert.ok(near(back.x, 0) && near(back.y, -1));
});

test('smooth mirror: a parallel beam stays parallel (specular)', () => {
  const rays = m.beam(m.flat(60, 580, 320), 30, [230, 260, 290, 320, 350], 320);
  assert.equal(rays.length, 5);
  assert.ok(m.spread(rays) < 1e-6);
});

test('bumpy surface: every ray still obeys the law at its own facet, yet the beam scatters (diffuse)', () => {
  const pts = m.bumpy(60, 580, 22, 4, 320, 5);
  const rays = m.beam(pts, 30, [230, 260, 290, 320, 350, 380, 410], 320);
  assert.equal(rays.length, 7);
  rays.forEach((r) => {
    assert.ok(near(r.i, r.r, 1e-6), 'i = r at the local normal');
    assert.ok(r.out.y < 0, 'reflected ray leaves the surface (goes up)');
  });
  assert.ok(m.spread(rays) > 15);
});

test('plane mirror image: extensions of reflected rays meet at one point, as far behind as the object is in front', () => {
  const mx = 420;
  [{ x: 300, y: 240 }, { x: 150, y: 200 }, { x: 390, y: 300 }].forEach((s) => {
    const im = m.image(s, mx);
    assert.equal(mx - s.x, im.x - mx);
    assert.equal(im.y, s.y);
    // three rays to arbitrary points on the mirror, reflected by the law
    const rays = [60, 150, 280].map((y) => m.viaMirror(s, mx, y));
    for (let a = 0; a < rays.length; a++) for (let b = a + 1; b < rays.length; b++) {
      const p = m.cross(rays[a].m, rays[a].out, rays[b].m, rays[b].out);
      assert.ok(near(p.x, im.x, 1e-6) && near(p.y, im.y, 1e-6));
    }
  });
});

test('the ray aimed at the image really reflects into the eye', () => {
  const mx = 420, s = { x: 280, y: 240 }, e = { x: 84, y: 96 };
  const v = m.viaMirror(s, mx, m.aimFor(s, e, mx));
  const toEye = { x: e.x - v.m.x, y: e.y - v.m.y }, l = Math.hypot(toEye.x, toEye.y);
  assert.ok(near(v.out.x, toEye.x / l) && near(v.out.y, toEye.y / l));
});

test('image size equals object size (tip and base map to the same height difference)', () => {
  const mx = 420, base = { x: 300, y: 330 }, tip = { x: 300, y: 240 };
  assert.equal(m.image(base, mx).y - m.image(tip, mx).y, base.y - tip.y);
});

/* Idea added 08/12/2026 (OpenSciEd 6.1 Light & Matter, idea only; see docs/spec-lop7/p7-reflection.md). */
test('corner-mirror apply question: placed after a-ambulance, one right answer, picture drawn at 45°', () => {
  const lesson = KL.lessons['p7-reflection'];
  assert.equal(lesson.version, 7);
  const a = lesson.steps.apply.questions;
  const ids = a.map((q) => q.id);
  assert.equal(ids.length, 6);
  assert.deepEqual(Array.from(ids.slice(4)), ['a-reflect-type-sort', 'a-own'], 'added drag game and own-words question come last');
  assert.equal(ids[ids.indexOf('p7-ref-apply-corner-mirror') - 1], 'a-ambulance');
  ['a-full', 'a-ambulance', 'a-wet-road'].forEach((id) => assert.ok(ids.indexOf(id) >= 0, id));
  const q = a.find((x) => x.id === 'p7-ref-apply-corner-mirror');
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.ok(q.options[0].correct);
  const svg = q.figure.svg;
  assert.match(svg, /Minh hoạ/);
  assert.match(svg, /x1="240" y1="26" x2="310" y2="96"/, 'mirror from (240,26) to (310,96): dx = dy, exactly 45°');
  const sizes = [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].map((m) => +m[1]);
  assert.ok(sizes.length >= 3 && sizes.every((s) => s >= 18), 'label sizes ' + sizes);
  // reflect a ray going right off the 45° mirror: it must go straight down (turn 90°)
  const mdir = { x: Math.SQRT1_2, y: Math.SQRT1_2 }, d = { x: 1, y: 0 }, dot = d.x * mdir.x + d.y * mdir.y;
  const r = { x: 2 * dot * mdir.x - d.x, y: 2 * dot * mdir.y - d.y };
  assert.ok(Math.abs(r.x) < 1e-9 && Math.abs(r.y - 1) < 1e-9);
});

/* ================= Luật 91: MỌI hình SVG của bài (hook, vì sao, tóm tắt, điểm chính, câu hỏi, thẻ ôn, ô hình): khung <= 400, chữ VI và EN >= 18,
 * chữ nằm trong 2..W-2 (hệ số 0,55), trong ô chứa nó ít nhất 6, đo cả <g transform> lồng nhau và tspan, giãn dòng VI/EN >= 1,1 ================= */
function checkSvgText(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1], H = +vb[2], min = W < 400 ? 28 : 18;
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': &amp;amp;');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const m = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const numOf = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrixOf = (tag) => {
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
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
  const rects = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': thừa </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrixOf(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], m = mul(top.m, matrixOf(a));
      if (Math.abs(m[1]) > 1e-6 || Math.abs(m[2]) > 1e-6) continue;
      const p = at(m, numOf(a, 'x', 0), numOf(a, 'y', 0)), r = at(m, numOf(a, 'x', 0) + numOf(a, 'width', 0), numOf(a, 'y', 0) + numOf(a, 'height', 0));
      rects.push({ x: Math.min(p[0], r[0]), y: Math.min(p[1], r[1]), w: Math.abs(r[0] - p[0]), h: Math.abs(r[1] - p[1]) });
    } else {
      const a = tok[3], m = mul(top.m, matrixOf(a)), k = Math.hypot(m[0], m[1]), fs = numOf(a, 'font-size', 0);
      const spans = [...tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => ({ a: s[1], t: s[2] }));
      let y = numOf(a, 'y', 0);
      (spans.length ? spans : [{ a: '', t: tok[4] }]).forEach((s) => {
        y += numOf(s.a, 'dy', 0);
        const txt = plain(s.t);
        if (!txt) return;
        const p = at(m, numOf(s.a, 'x', numOf(a, 'x', 0)), y);
        texts.push({ txt, x: p[0], y: p[1], fs: fs * k, isEn: /\bclass="[^"]*\ben\b/.test(a), bi: top.bi, anchor: attr(a, 'text-anchor') || 'start' });
      });
    }
  }
  assert.equal(stack.length, 1, where + ': thiếu </g>');
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);
  for (let id = 1; id <= biId; id++) {
    const vis = texts.filter((t) => t.bi === id && !t.isEn), ens = texts.filter((t) => t.bi === id && t.isEn);
    if (!vis.length || !ens.length) continue;
    const v = vis[vis.length - 1], e = ens[0];
    assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ' VI/EN gap ' + (e.y - v.y) + ' "' + e.txt + '"');
  }
  texts.forEach(({ txt, x, y, fs, anchor }) => {
    assert.ok(fs >= min - 1e-6, where + ' font-size ' + fs + ' < ' + min + ' "' + txt + '"');
    const w = txt.length * 0.55 * fs, left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x, right = left + w;
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    assert.ok(y - 0.8 * fs >= 0 && y + 0.25 * fs <= H, where + ' vertical overflow "' + txt + '" y=' + y + ' H=' + H);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) assert.ok(left >= box.x + 6 && right <= box.x + box.w - 6, where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
  });
  return texts.length;
}
function allSvgs(lesson) {   // mọi svg vẽ (bỏ ảnh)
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) {
      if (k === 'svg' && typeof c === 'string') { if (!/<image\b/.test(c)) figs.push([trail, c]); } else walk(c, trail + '.' + (c && c.id || k));
    }
  })(lesson.steps, 'steps');
  return figs;
}
function rule91Negatives() {
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="18">Rừng</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Forest</text></g>';
  checkSvgText(svg(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 61) + '</g>'), 'pos');
  const bad = (w, inner, re) => assert.throws(() => checkSvgText(svg(w, inner), 'neg'), re);
  bad(400, '<text x="370" y="56" text-anchor="middle" font-size="18">Lệch phải</text>', /canvas overflow/);
  bad(400, '<text x="30" y="56" text-anchor="middle" font-size="18">Chữ tràn mép trái</text>', /canvas overflow/);
  bad(400, '<text x="60" y="56" text-anchor="end" font-size="18">Neo cuối</text>', /canvas overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60"/><text x="200" y="56" text-anchor="middle" font-size="18">Lệch phải</text>', /box overflow/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="18">Rừng xanh</text></g></g>', /canvas overflow/);
  bad(400, '<g transform="scale(0.8)"><text x="200" y="56" font-size="20">Rừng</text></g>', /font-size 16 < 18/);
  bad(400, '<text x="200" y="40" text-anchor="middle" font-size="18"><tspan x="200">Rừng</tspan><tspan x="390" dy="21">tre xanh</tspan></text>', /canvas overflow/);
  bad(400, pair(14, 61), /font-size 14 < 18/);
  bad(400, pair(18, 59), /VI\/EN gap/);
  bad(400, '<text x="200" y="119" text-anchor="middle" font-size="18">Đáy</text>', /vertical overflow/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="22">Rừng</text>', /font-size 22 < 28/);
  bad(640, '<text x="200" y="56" text-anchor="middle" font-size="40">Rừng</text>', /width 640/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="18">Cơm &amp;amp; rau</text>', /amp/);
}

const L7 = KL.lessons['p7-reflection'], allQs = [...L7.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...L7.steps.practice.questions, ...L7.steps.apply.questions];
const byId = (id) => allQs.find((x) => x.id === id);
const words = (s) => s.split(/\s+/).filter(Boolean).length;

test('luật 91: mọi hình p7-reflection đủ cỡ chữ, vừa khung (+ các ca phủ định)', () => {
  const figs = allSvgs(L7);
  assert.ok(figs.length >= 38, 'figures found: ' + figs.length);
  for (const part of ['steps.hook', 'steps.why', 'steps.summary', 'steps.practice', 'steps.apply', 'steps.review']) assert.ok(figs.some(([w]) => w.startsWith(part)), part);
  figs.forEach(([where, svg]) => checkSvgText(svg, where));
  rule91Negatives();
});

test('câu hỏi: đáp án đúng ở vị trí 0, mọi đề <= 35 từ, phương án câu mới cân độ dài', () => {
  allQs.forEach((x) => assert.ok(words(x.prompt.vi) <= 35, x.id + ' ' + words(x.prompt.vi)));
  const mcq = allQs.filter((x) => x.type === 'mcq');
  assert.equal(mcq.length, 10);
  mcq.forEach((x) => assert.deepEqual(Array.from(x.options, (o) => o.correct === true), [true, false, false], x.id));
  for (const id of ['c-screen', 'p-straight', 'p-diffuse-law', 'p7-ref-apply-corner-mirror']) for (const lg of ['vi', 'en']) {
    const n = byId(id).options.map((o) => o.text[lg].length); assert.ok(Math.max(...n) <= 1.25 * Math.min(...n), id + ' ' + lg + ' ' + n);
  }
});

test('p-step, p-mirror-point, p-surface, c-angle, p-turn: tính lại từ số trong đề', () => {
  const nums = (id) => byId(id).prompt.vi.match(/\d+(?:,\d+)?/g).map((s) => +s.replace(',', '.'));
  const st = byId('p-step'), [d, step] = nums('p-step');
  assert.deepEqual([d, step], [2.5, 0.6]);
  const mx = 10, me = { x: mx - (d - step), y: 0 };
  const gap = m.image(me, mx).x - me.x;
  assert.ok(near(gap, st.answer, 1e-9) && near(st.answer, 3.8, 1e-9));
  assert.equal(st.tolerance, 0.01);
  [d - step, 2 * d, 2 * d - step].forEach((v, k) => assert.ok(near(st.commonErrors[k].value, v, 1e-9), 'lỗi hay gặp ' + k));
  assert.equal(byId('p-mirror-point').answer, 2 * nums('p-mirror-point')[0]);
  assert.equal(byId('p-surface').answer, m.reflectionAngle(m.surfaceAngle(nums('p-surface')[0])));
  assert.equal(byId('c-angle').options[0].text.vi, nums('c-angle')[0] / 2 + '°');
  const [i0, up] = nums('p-turn');
  assert.ok(byId('p-turn').options[0].text.vi.includes(m.between(i0 + up) - m.between(i0) + '°, từ ' + m.between(i0) + '° lên thành ' + m.between(i0 + up) + '°'));
});

test('hình đề không lộ đáp án; góc vẽ đúng', () => {
  const vi = (id) => [...byId(id).figure.svg.matchAll(/<text(?![^>]*class="en")[^>]*>([^<]*)</g)].map((t) => t[1]);
  assert.deepEqual(vi('p7-ref-apply-corner-mirror'), ['?', '?', 'Gương 45°', 'Minh hoạ']);
  assert.doesNotMatch(JSON.stringify(byId('p7-ref-apply-corner-mirror').figure.alt), /90|45/);
  assert.deepEqual(vi('p-straight'), ['?', 'An', 'Gương', 'Bình đứng ở đâu?']);
  assert.deepEqual(vi('a-own'), ['?', 'Mèo con', 'Gương']);
  const r = byId('p-turn').figure.svg.match(/x1="200" y1="176" x2="([\d.]+)" y2="([\d.]+)" stroke="#16a34a"/);
  assert.ok(near(Math.atan2(r[1] - 200, 176 - r[2]) * 180 / Math.PI, 40, 0.1), 'tia phản xạ mới lệch 40°');
  // a-full: gương trong hình cao đúng nửa người, tia chạm gương ở điểm giữa
  const f = byId('a-full').figure.svg;
  assert.match(f, /x1="90" y1="30" x2="240" y2="37"/); assert.match(f, /x1="90" y1="280" x2="240" y2="162"/);
  assert.equal(162 - 37, (280 - 30) / 2);
});

test('an toàn laze ở nhiệm vụ đầu tiên; gương chiếu hậu không gọi là "rất phẳng"', () => {
  const t0 = L7.steps.explore.tasks[0].text;
  assert.match(t0.vi, /không bao giờ chiếu laze vào mắt ai, kể cả qua gương/);
  assert.match(t0.en, /never shine a laser into anyone's eyes, not even off a mirror/);
  assert.doesNotMatch(JSON.stringify(L7), /chiếu hậu rất phẳng/);
});

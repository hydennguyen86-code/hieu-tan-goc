/* [Sonnet-A] Pure model of the m7-parallel widget: eight angles from the directions of a, b, c. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m7-parallel'] });
const m = KL.widgets['m7-parallel/transversal'].model;
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const GAMMAS = range(m.GAMMA_MIN, m.GAMMA_MAX), TILTS = range(m.TILT_MIN, m.TILT_MAX);
const each = (fn) => GAMMAS.forEach((g) => TILTS.forEach((t) => fn(g, t)));
const RAD = Math.PI / 180;

test('each vertex: neighbours add to 180 and the four angles to 360', () => {
  each((g, t) => {
    const a = m.angles(g, t);
    [0, 4].forEach((o) => {
      assert.equal(a[o] + a[o + 1], 180); assert.equal(a[o + 1] + a[o + 2], 180);
      assert.equal(a[o + 2] + a[o + 3], 180); assert.equal(a[o + 3] + a[o], 180);
      assert.equal(a[o] + a[o + 1] + a[o + 2] + a[o + 3], 360);
      assert.equal(a[o], a[o + 2], 'vertical angles are equal');
      assert.equal(a[o + 1], a[o + 3]);
    });
    a.forEach((x) => assert.ok(x > 0 && x < 180));
  });
});

test('when a // b (tilt 0): all alternate and corresponding pairs are equal, co-interior pairs add to 180', () => {
  GAMMAS.forEach((g) => {
    assert.equal(m.isParallel(0), true);
    m.pairValues(g, 0, 'alt').forEach((p) => assert.equal(p.equal, true, 'alt ' + p.pair));
    m.pairValues(g, 0, 'corr').forEach((p) => assert.equal(p.equal, true, 'corr ' + p.pair));
    m.pairValues(g, 0, 'coint').forEach((p) => assert.equal(p.supplementary, true, 'coint ' + p.pair));
  });
});

test('when b is turned by t degrees, equal-pairs differ by exactly |t| and co-interior sums miss 180 by |t|', () => {
  each((g, t) => {
    if (t === 0) return;
    assert.equal(m.isParallel(t), false);
    m.pairValues(g, t, 'alt').forEach((p) => { assert.equal(Math.abs(p.delta), Math.abs(t)); assert.equal(p.equal, false); });
    m.pairValues(g, t, 'corr').forEach((p) => { assert.equal(Math.abs(p.delta), Math.abs(t)); assert.equal(p.equal, false); });
    m.pairValues(g, t, 'coint').forEach((p) => { assert.equal(Math.abs(p.sum - 180), Math.abs(t)); assert.equal(p.supplementary, false); });
    assert.equal(m.mismatch(t), Math.abs(t));
  });
});

test('alternate interior follows from corresponding + vertical angles (the 3-step argument)', () => {
  each((g, t) => {
    const a = m.angles(g, t);
    // alt pair (3,5): angle 3 is vertical to angle 1 at P; angle 1 corresponds to angle 5.
    assert.equal(a[2], a[0]);                                  // vertical at P
    assert.equal(a[0] === a[4], a[2] === a[4]);                // corresponding (1,5) equal  <=>  alternate (3,5) equal
    assert.equal(a[1] === a[5], a[3] === a[5]);                // same for (2,6) <=> (4,6)
    assert.equal(a[0] === a[4], t === 0);
  });
});

/* The numbering/definitions must match the geometry: build the real rays and classify each angle by position. */
test('geometry check: "inside" and "opposite sides of c" really pick the alternate / co-interior pairs', () => {
  const dirv = (deg) => [Math.cos(deg * RAD), -Math.sin(deg * RAD)];          // screen vector (y down)
  const cross = (u, v) => u[0] * v[1] - u[1] * v[0];
  [40, 60, 90, 120, 140].forEach((g) => [-25, -10, 0, 10, 25].forEach((t) => {
    const L = m.layout(g, t), cdir = dirv(g);
    const PQ = [L.Q.x - L.P.x, L.Q.y - L.P.y];
    // P and Q lie on c
    assert.ok(Math.abs(cross(cdir, PQ)) < 1e-6);
    // a is horizontal through P, b has direction t through Q: the lines meet where the model says
    const X = m.intersection(g, t);
    if (t === 0) assert.equal(X, null); else {
      assert.ok(Math.abs(X.y - L.P.y) < 1e-9);
      const d = dirv(t), s = (X.x - L.Q.x) / d[0];
      assert.ok(Math.abs(L.Q.y + s * d[1] - X.y) < 1e-6, 'meeting point lies on b');
    }
    const info = [];
    for (let k = 1; k <= 8; k++) {
      const atP = k <= 4, kk = ((k - 1) % 4) + 1, rg = m.region(kk, g, atP ? 0 : t);
      assert.equal(rg.size, m.angles(g, t)[k - 1], 'region size = angle ' + k);
      const mid = dirv(rg.start + rg.size / 2);
      const toOther = atP ? PQ : [-PQ[0], -PQ[1]];
      info[k] = { inside: mid[0] * toOther[0] + mid[1] * toOther[1] > 0, side: Math.sign(cross(cdir, mid)) };
    }
    m.PAIRS.alt.forEach(([i, j]) => { assert.ok(info[i].inside && info[j].inside, 'alt both inside'); assert.notEqual(info[i].side, info[j].side, 'alt opposite sides'); });
    m.PAIRS.coint.forEach(([i, j]) => { assert.ok(info[i].inside && info[j].inside, 'coint both inside'); assert.equal(info[i].side, info[j].side, 'coint same side'); });
    m.PAIRS.corr.forEach(([i, j]) => { assert.equal(info[i].side, info[j].side, 'corr same side of c'); assert.notEqual(info[i].inside, info[j].inside, 'corr: one angle outside, one inside'); });
  }));
});

test('the slide: the cluster starts at P, ends at Q, and fits at Q only when tilt is 0', () => {
  each((g, t) => {
    const L = m.layout(g, t), s0 = m.slidePoint(g, t, 0), s1 = m.slidePoint(g, t, 1), mid = m.slidePoint(g, t, 0.5);
    assert.equal(s0.x, L.P.x); assert.equal(s0.y, L.P.y); assert.equal(s1.x, L.Q.x); assert.equal(s1.y, L.Q.y);
    assert.ok(Math.abs(mid.x - (L.P.x + L.Q.x) / 2) < 1e-9);
    assert.equal(m.mismatch(t) === 0, t === 0);
  });
});

test('where a and b meet: far when the tilt is small, never when parallel', () => {
  assert.equal(m.farRatio(0), Infinity);
  assert.ok(m.farRatio(1) > m.farRatio(5) && m.farRatio(5) > m.farRatio(30));
  assert.ok(Math.abs(m.farRatio(45 > 30 ? 30 : 45) - 1 / Math.tan(30 * RAD)) < 1e-9);
  assert.equal(Math.sign(m.intersection(60, 10).x - m.layout(60, 10).Q.x), 1);
  assert.equal(Math.sign(m.intersection(60, -10).x - m.layout(60, -10).Q.x), -1);
});

test('dragging b: direction of the dragged ray gives back the tilt (either end), clamped to -30..30', () => {
  TILTS.forEach((t) => { assert.equal(m.tiltFromDir(t), t); assert.equal(m.tiltFromDir(t + 180), t); assert.equal(m.tiltFromDir(t - 180), t); });
  assert.equal(m.tiltFromDir(80), 30); assert.equal(m.tiltFromDir(-80), -30);
  assert.equal(m.clampGamma(10), 40); assert.equal(m.clampGamma(200), 140);
});

test('"looks parallel" picture: the tilt written in its caption and alt is the tilt actually drawn (2°)', () => {
  const S = KL.lessons['m7-parallel'].steps, uses = [];
  (function walk(v) { if (!v || typeof v !== 'object') return; if (Array.isArray(v)) return v.forEach(walk);
    if (typeof v.svg === 'string' && /x1="60" y1="96" x2="340"/.test(v.svg)) uses.push(v); Object.keys(v).forEach((k) => k !== 'svg' && walk(v[k])); })(S);
  assert.ok(uses.length >= 2, 'picLooks is used in why and in the key points');
  uses.forEach((u) => {
    const mm = u.svg.match(/<line x1="60" y1="96" x2="340" y2="([\d.]+)"/);
    const drawn = Math.atan((96 - Number(mm[1])) / 280) / RAD;
    [u.alt, u.caption, u.text].filter(Boolean).forEach((t) => ['vi', 'en'].forEach((l) => {
      (t[l].match(/(\d+)°/g) || []).forEach((d) => assert.ok(Math.abs(parseInt(d, 10) - drawn) < 0.05, l + ': "' + t[l] + '" says ' + d + ' but the drawing is ' + drawn.toFixed(2) + '°'));
      assert.ok(/\d+°/.test(t[l]), l + ' text names the tilt: ' + t[l]);
    }));
  });
});

/* Đợt nguồn mở 3 (IM 6–8 v3, chỉ lấy ý): câu cổng sắt góc trong cùng phía, version 5. Góc tính lại từ toạ độ hình. */
test('nguồn mở đợt 3: gate co-interior angle, picture matches 56° and the answer 124°', () => {
  const L = KL.lessons['m7-parallel'];
  assert.equal(L.version, 6);
  const q = L.steps.apply.questions.find((x) => x.id === 'm7-par-apply-gate-cointerior');
  assert.ok(q); assert.equal(q.kind, 'real-world');
  assert.equal(q.options.filter((o) => o.correct)[0].text.vi, '124°');
  assert.equal(180 - 56, 124);
  const c = q.figure.svg.match(/class="bar-c" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/).slice(1).map(Number);
  const a = q.figure.svg.match(/class="bar-a" x1="[\d.]+" y1="([\d.]+)" x2="[\d.]+" y2="([\d.]+)"/).slice(1).map(Number);
  const b = q.figure.svg.match(/class="bar-b" x1="[\d.]+" y1="([\d.]+)" x2="[\d.]+" y2="([\d.]+)"/).slice(1).map(Number);
  assert.equal(a[0], a[1]); assert.equal(b[0], b[1]);
  const deg = Math.atan2(c[3] - c[1], c[0] - c[2]) / RAD;   // angle between c and the horizontal bars
  assert.ok(Math.abs(deg - 56) < 0.1, 'c makes 56° with b: ' + deg);
  assert.ok(Math.abs((180 - deg) - 124) < 0.1);
  [...q.figure.svg.matchAll(/font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18));
  assert.match(q.prompt.vi, /minh hoạ/);
});

/* Luật 91 (NC-NEON-20): khung rộng ≤ 400, chữ VI và EN >= 18 (ô 200: VI >= 28), biên chữ theo text-anchor trong khung,
 * kể cả chữ và khung nằm trong <g transform="translate(…)"> (cộng dồn qua mọi tầng), và negative self-test. */
function checkSvgTextBounds(svg) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const W = vb ? +vb[1] : 400, H = vb ? +vb[2] : 220;
  const errs = [], rects = [], texts = [], stack = [{ x: 0, y: 0 }];
  if (W > 400) errs.push(`viewBox width ${W} > 400`);
  const attrs = (t) => { const a = {}; for (const r of t.matchAll(/([\w:-]+)="([^"]*)"/g)) a[r[1]] = r[2]; return a; };
  const body = svg.replace(/<(clipPath|defs)\b[^>]*>[\s\S]*?<\/\1>/g, '');
  for (const m of body.matchAll(/<g\b([^>]*)>|(<\/g>)|<rect\b([^>]*?)\/?>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const o = stack[stack.length - 1];
    if (m[2]) { stack.pop(); continue; }
    if (m[1] !== undefined) {
      const tr = attrs(m[1]).transform, t = tr && tr.match(/^translate\((-?[\d.]+)[ ,]+(-?[\d.]+)\)$/);
      if (tr && !t) errs.push('unsupported transform: ' + tr);
      stack.push(t ? { x: o.x + +t[1], y: o.y + +t[2] } : o);
      continue;
    }
    const a = attrs(m[3] !== undefined ? m[3] : m[4]);
    const x = o.x + +(a.x || 0), y = o.y + +(a.y || 0);
    if (m[3] !== undefined) { rects.push({ x, y, w: +(a.width || 0), h: +(a.height || 0) }); continue; }
    const txt = m[5].replace(/<[^>]+>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&').trim();
    if (txt) texts.push({ x, y, txt, fs: +(a['font-size'] || 0), anchor: a['text-anchor'] || 'start', en: a.class === 'en' });
  }
  if (stack.length !== 1) errs.push('unbalanced <g>');
  const boxes = rects.filter((r) => r.w > 0 && r.h > 0 && !(r.x === 0 && r.y === 0 && r.w >= W - 2 && r.h >= H - 2));
  texts.forEach(({ x, y, txt, fs, anchor, en }) => {
    const min = !en && W <= 200 ? 28 : 18;
    if (fs < min) errs.push(`font-size ${fs} < ${min}: "${txt}"`);
    const estW = txt.length * fs * 0.55;
    const left = anchor === 'middle' ? x - estW / 2 : anchor === 'end' ? x - estW : x, right = left + estW;
    if (left < 2 || right > W - 2) errs.push(`canvas overflow [${left.toFixed(1)}, ${right.toFixed(1)}] vs [2, ${W - 2}]: "${txt}"`);
    const enclosing = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)
      .sort((p, q) => p.w * p.h - q.w * q.h)[0];
    if (enclosing && enclosing.w >= 40 && (left < enclosing.x + 8 || right > enclosing.x + enclosing.w - 8)) {
      errs.push(`box overflow [${left.toFixed(1)}, ${right.toFixed(1)}] vs [${enclosing.x + 8}, ${enclosing.x + enclosing.w - 8}]: "${txt}"`);
    }
  });
  return errs;
}

test('Luật 91: mọi chữ SVG >= 18px, nằm gọn trong khung theo text-anchor và negative self-test bắt lỗi tràn/lệch', () => {
  const L = KL.lessons['m7-parallel'];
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
  // Negative self-test 3: frame wider than 400
  assert.ok(checkSvgTextBounds('<svg viewBox="0 0 620 300"></svg>').some((e) => e.includes('> 400')), 'must catch wide viewBox');
  // Negative self-test 4: text inside nested translated groups, still measured after an inner </g>
  const badNested = '<svg viewBox="0 0 400 220"><g transform="translate(200,0)"><g transform="translate(10,10)"><circle r="3"/></g><text x="150" y="70" text-anchor="middle" font-size="18">Chu bi tran le</text></g></svg>';
  assert.ok(checkSvgTextBounds(badNested).some((e) => e.includes('canvas overflow')), 'must catch overflow inside <g transform>');
  // Negative self-test 5: text touching the frame edge, small tile text
  assert.ok(checkSvgTextBounds('<svg viewBox="0 0 400 220"><text x="0" y="70" font-size="18">Sat mep</text></svg>').some((e) => e.includes('canvas overflow')), 'must catch text at the edge');
  assert.ok(checkSvgTextBounds('<svg viewBox="0 0 200 140"><text x="100" y="70" text-anchor="middle" font-size="18">M</text></svg>').some((e) => e.includes('< 28')), 'must catch small tile text');
});

/* NC-NEON-20: hình a-own vẽ đúng số ghi trên hình; câu kiểm c-corr không cho sẵn số của p-connect. */
test('a-own: ∠4 and ∠5 are really drawn at 100°, a and b meet; c-corr does not give away p-connect', () => {
  const S = KL.lessons['m7-parallel'].steps, q = S.apply.questions.concat(S.practice.questions).find((x) => x.id === 'a-own');
  const seg = [...q.figure.svg.matchAll(/<line x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g)].slice(0, 3).map((v) => v.slice(1).map(Number));
  const [a, b, c] = seg.map((v) => Math.atan2(v[1] - v[3], v[2] - v[0]) / RAD);
  assert.ok(Math.abs(180 - (c - a) - 100) < 0.1, '∠4 (lower right at P): ' + (180 - (c - a)));
  assert.ok(Math.abs((c - b) - 100) < 0.1, '∠5 (upper right at Q): ' + (c - b));
  assert.equal((q.figure.svg.match(/>100°</g) || []).length, 2);
  const corr = S.why.blocks.map((x) => x.question).find((x) => x && x.id === 'c-corr');
  assert.doesNotMatch(JSON.stringify(corr), /65°|115°|∠6/);
});

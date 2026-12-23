/* [Qoder] p7-electromagnet (Bai 20) — authored lesson, not yet in lessons/manifest.js.
 * The proposed manifest row is injected here so KL.registerLesson accepts the lesson
 * and KL.validate checks it against the real graph (prerequisite p7-magnet).
 * When Codex adds the row to lessons/manifest.js, the injection below becomes a no-op
 * duplicate guard and can be simplified to load({ lessons: ['p7-electromagnet'] }).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ROW = {
  id: 'p7-electromagnet', grade: 7, subject: 'physics', owner: 'Qoder',
  title: { vi: 'Chế tạo nam châm điện đơn giản', en: 'Build a simple electromagnet' },
  ref: { vi: 'KHTN 7 · Bài 20', en: 'Science 7 · Lesson 20' },
  prerequisites: ['p7-magnet'], related: []
};

const { KL, run } = load({ lessons: [] });
if (!KL.nodes[ROW.id]) KL.defineManifest({ version: 1, lessons: KL.manifest.lessons.concat([ROW]) });
run('lessons/p7-electromagnet/widgets.js');
run('lessons/p7-electromagnet/lesson.js');
const m = KL.widgets['p7-electromagnet/bench'].model;

// vm-realm objects have foreign prototypes, so compare structures via JSON
const json = (v) => JSON.stringify(v);

test('lesson and manifest (with the proposed row) validate cleanly', () => {
  assert.ok(KL.lessons['p7-electromagnet'], 'lesson registered');
  assert.equal(json(KL.validate.lesson(KL.lessons['p7-electromagnet'])), '[]');
  assert.equal(json(KL.validate.manifest()), '[]');
});

test('explore task ids match the ids the bench widget ticks', () => {
  const tasks = KL.lessons['p7-electromagnet'].steps.explore.tasks.map((t) => t.id).sort();
  assert.equal(json(tasks), json(['cells', 'core', 'current', 'oersted', 'turns']));
});

test('switch open: no strength, no clips, compass back to north', () => {
  [20, 50, 80].forEach((turns) => [1, 2, 3].forEach((cells) => ['iron', 'wood', 'air'].forEach((core) => {
    assert.equal(m.strength(turns, cells, core, false), 0);
    assert.equal(m.clips(turns, cells, core, false), 0);
    assert.equal(m.isMagnetic(false), false);
  })));
  assert.equal(m.wireStrength(3, false), 0);
  assert.equal(m.needle(0, false), 90);
  assert.equal(m.needle(0, true), 90);
});

test('strength grows with turns and with cells (same wire convention)', () => {
  assert.ok(m.strength(60, 1, 'iron', true) > m.strength(20, 1, 'iron', true));
  assert.ok(m.strength(20, 3, 'iron', true) > m.strength(20, 1, 'iron', true));
  assert.ok(m.clips(60, 1, 'iron', true) > m.clips(20, 1, 'iron', true));
  assert.ok(m.clips(20, 3, 'iron', true) > m.clips(20, 1, 'iron', true));
  assert.equal(m.strength(40, 2, 'iron', true), 2 * m.strength(40, 1, 'iron', true));
});

test('iron core beats non-iron; wood and air are equivalent', () => {
  [20, 40, 80].forEach((turns) => [1, 3].forEach((cells) => {
    assert.ok(m.clips(turns, cells, 'iron', true) > m.clips(turns, cells, 'wood', true));
    assert.equal(m.clips(turns, cells, 'wood', true), m.clips(turns, cells, 'air', true));
    assert.equal(m.strength(turns, cells, 'wood', true), m.strength(turns, cells, 'air', true));
  }));
});

test('clips stay within 1..12 for every slider-reachable on-state', () => {
  for (let t = m.TURNS_MIN; t <= m.TURNS_MAX; t += m.TURNS_STEP) {
    for (let c = m.CELLS_MIN; c <= m.CELLS_MAX; c++) {
      ['iron', 'wood', 'air'].forEach((core) => {
        const n = m.clips(t, c, core, true);
        assert.ok(Number.isInteger(n) && n >= 0 && n <= m.CLIP_MAX, t + '/' + c + '/' + core);
      });
    }
  }
  assert.equal(m.clips(20, 1, 'iron', true), 1);
  assert.equal(m.clips(80, 3, 'iron', true), m.CLIP_MAX);
});

test('reversing the battery swaps the poles and the side the needle turns to', () => {
  assert.equal(json(m.poles(false)), json({ left: 'S', right: 'N' }));
  assert.equal(json(m.poles(true)), json({ left: 'N', right: 'S' }));
  const s = m.strength(40, 2, 'iron', true);
  assert.ok(m.needle(s, false) < 90);
  assert.ok(m.needle(s, true) > 90);
  assert.ok(Math.abs((90 - m.needle(s, false)) - (m.needle(s, true) - 90)) < 1e-9);
});

test('needle deflection grows with strength but stays under 90 degrees (weak field: small turn, not a full turn)', () => {
  const weak = m.deflection(m.strength(20, 1, 'air', true));
  const mid = m.deflection(m.strength(20, 1, 'iron', true));
  const strong = m.deflection(m.strength(80, 3, 'iron', true));
  assert.ok(weak < 10, 'air core, 20 turns, 1 cell: needle barely moves, got ' + weak);
  assert.ok(weak < mid && mid < strong && strong < 90);
  assert.ok(strong > 75);
  assert.equal(m.deflection(0), 0);
});

test('a straight wire already turns the needle, more with more cells, and has no clips to show', () => {
  assert.ok(m.deflection(m.wireStrength(1, true), true) > 15);
  assert.ok(m.deflection(m.wireStrength(3, true), true) > m.deflection(m.wireStrength(1, true), true));
  assert.ok(m.needle(m.wireStrength(1, true), false, true) < 75);
});

test('any coil (even without a core) is stronger than a straight wire on the same cells; an iron core is much stronger', () => {
  for (let c = 1; c <= 3; c++) {
    for (let t = 20; t <= 80; t += 10) {
      assert.ok(m.strength(t, c, 'air', true) > m.wireStrength(c, true));
      assert.ok(m.strength(t, c, 'iron', true) >= 5 * m.strength(t, c, 'wood', true));
    }
  }
});

test('heat gauge rises while the switch is closed (faster with more cells) and falls when open, always within 0..1', () => {
  let a = 0, b = 0;
  for (let i = 0; i < 20; i++) { a = m.heatStep(a, true, 1, 0.1); b = m.heatStep(b, true, 3, 0.1); }
  assert.ok(b > a && a > 0 && b <= 1);
  let c = b;
  for (let i = 0; i < 100; i++) c = m.heatStep(c, false, 3, 0.1);
  assert.equal(c, 0);
  for (let i = 0; i < 200; i++) c = m.heatStep(c, true, 3, 0.1);
  assert.equal(c, 1);
});

test('lesson does not teach the right-hand grip rule and warns about short circuits', () => {
  const text = JSON.stringify(KL.lessons['p7-electromagnet']);
  assert.ok(!/nắm tay phải|right-hand/i.test(text));
  assert.ok(/nóng/.test(text) && /vài giây/.test(text));
});

test('sliders clamp to the allowed grid', () => {
  assert.equal(m.clampTurns(0), 20);
  assert.equal(m.clampTurns(999), 80);
  assert.equal(m.clampTurns(34), 30);
  assert.equal(m.clampCells(0), 1);
  assert.equal(m.clampCells(9), 3);
  assert.equal(m.clampCells(2.4), 2);
});
/* Đợt nguồn mở 3 (OpenSciEd MS v2.0 đơn vị 8.3, chỉ lấy ý): hình khoảng cách 3 cm / 9 cm và câu kiểm p7-em-chk-whatif-weak-cell. */
test('nguồn mở đợt 3: compass distance drawn at 19 px/cm, weak-cell check keeps its answer hidden', () => {
  const L = KL.lessons['p7-electromagnet'], blocks = L.steps.why.blocks;
  assert.equal(L.version, 6);
  const fig = blocks.find((b) => b.type === 'figure' && /em-compass/.test(b.svg));
  assert.ok(fig, 'distance figure in why');
  const comp = [...fig.svg.matchAll(/class="em-compass" data-cm="(\d+)" data-deg="(\d+)"><circle cx="([\d.]+)"[\s\S]*?rotate\((\d+) /g)].map((x) => x.slice(1).map(Number));
  assert.equal(comp.length, 2);
  comp.forEach(([cm, deg, cx, rot]) => { assert.equal(cx - 144, cm * 19); assert.equal(rot, deg); assert.ok(fig.svg.includes('>' + deg + '°<')); });
  assert.deepEqual(comp.map((c) => c[0]), [3, 9]);
  assert.ok(comp[0][1] > comp[1][1], 'nearer compass turns more');
  const q = blocks.filter((b) => b.type === 'check').map((b) => b.question).find((x) => x.id === 'p7-em-chk-whatif-weak-cell');
  assert.ok(q && q.figure);
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.equal(q.options.find((o) => o.correct).text.vi.length > 0, true);
  assert.equal((q.figure.svg.match(/>5 kẹp</g) || []).length, 1, 'only the fresh cell shows its clip count');
  assert.ok(/>\?</.test(q.figure.svg));
  [fig.svg, q.figure.svg].forEach((svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
  }));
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

const L7 = KL.lessons['p7-electromagnet'], allQs = [...L7.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...L7.steps.practice.questions, ...L7.steps.apply.questions];
const byId = (id) => allQs.find((x) => x.id === id);
const words = (s) => s.split(/\s+/).filter(Boolean).length;

test('luật 91: mọi hình p7-electromagnet đủ cỡ chữ, vừa khung (+ các ca phủ định)', () => {
  assert.equal(L7.version, 6);
  const figs = allSvgs(L7);
  assert.ok(figs.length >= 34, 'figures found: ' + figs.length);
  for (const part of ['steps.hook', 'steps.why', 'steps.summary', 'steps.practice', 'steps.apply', 'steps.review']) assert.ok(figs.some(([w]) => w.startsWith(part)), part);
  figs.forEach(([where, svg]) => checkSvgText(svg, where));
  rule91Negatives();
});

test('câu trắc nghiệm: đáp án đúng ở vị trí 0, đề <= 35 từ, phương án không quá lệch độ dài', () => {
  const mcq = allQs.filter((x) => x.type === 'mcq');
  assert.equal(mcq.length, 13);
  mcq.forEach((x) => assert.deepEqual(Array.from(x.options, (o) => o.correct), [true, false, false], x.id));
  for (const id of ['c-off', 'p-turns', 'p-cells', 'p-core', 'p-flip', 'p-error', 'a-crane', 'a-bell']) {
    const x = byId(id);
    assert.ok(words(x.prompt.vi) <= 35, id + ' ' + words(x.prompt.vi));
    for (const lg of ['vi', 'en']) { const n = x.options.map((o) => o.text[lg].length); assert.ok(Math.max(...n) <= 1.25 * Math.min(...n), id + ' ' + lg + ' ' + n); }
  }
});

test('p-turns: tính lại theo mô hình của bàn thử, số trong đề khớp đáp án', () => {
  const x = byId('p-turns'), n = x.prompt.vi.match(/A có (\d+) vòng, (\d+) pin nối tiếp\. B có (\d+) vòng, (\d+) pin/).slice(1).map(Number);
  assert.deepEqual(n, [30, 2, 50, 1]);
  assert.ok(m.strength(n[0], n[1], 'iron', true) > m.strength(n[2], n[3], 'iron', true));
  assert.equal(x.options[0].text.vi, `Nam châm A, vì ${n[0]} × ${n[1]} lớn hơn ${n[2]} × ${n[3]}`);
  assert.ok(x.options[0].feedback.vi.includes(`${n[0] * n[1]} lớn hơn ${n[2] * n[3]}`));
});

test('các câu thay mới giữ đúng ý và an toàn', () => {
  assert.match(byId('c-off').prompt.vi, /cửa ngăn cháy/);
  assert.doesNotMatch(JSON.stringify(byId('c-off')), /thoát hiểm|emergency exit/i);
  assert.match(byId('c-off').options[0].text.vi, /^Đóng lại.*nhả cánh cửa$/);
  assert.match(byId('c-off').options[0].feedback.vi, /vẫn đẩy cửa ra được/);
  assert.match(byId('p-cells').options[0].text.vi, /pin và dây nóng/);
  assert.match(byId('p-cells').options[0].feedback.vi, /đừng làm theo.*1–2 pin.*vài giây/);
  assert.match(byId('p-core').options[0].text.vi, /^Lõi đồng hút được rất ít kẹp/);
  assert.match(byId('p-flip').options[0].text.vi, /^Bị đẩy ra xa/);
  assert.equal(json(m.poles(true)), json({ left: 'N', right: 'S' }), 'đảo pin: đầu phải thành S, đẩy cực S');
  assert.match(byId('p-error').options[0].text.vi, /giữ lại chút từ tính$/);
  byId('p-error').options.forEach((o) => assert.doesNotMatch(o.text.vi, /thép/, 'không để lộ bằng từ trùng với đề'));
  assert.match(byId('a-crane').options[0].text.vi, /^Tăng dòng điện/);
  assert.match(byId('a-crane').options[0].feedback.vi, /mức máy cho phép/);
  assert.match(byId('a-bell').options[0].text.vi, /^Gõ một tiếng rồi im/);
});

test('hình đề không lộ đáp án; ảnh sai nội dung đã bỏ', () => {
  const labels = (id) => [...byId(id).figure.svg.matchAll(/<text(?![^>]*class="en")[^>]*>([^<]*)</g)].map((t) => t[1]);
  assert.deepEqual(labels('p-flip'), ['−', '+', 'S', 'N', '?', 'Đổi chiều pin', 'Nam châm treo'], 'N/S chỉ ở thanh nam châm treo, không ở ống dây');
  assert.deepEqual(labels('p-error'), ['+', '−', '?', 'Công tắc mở']);
  for (const id of ['p-cells', 'p-core', 'a-bell', 'a-safe', 'p-flip', 'p-error']) assert.doesNotMatch(byId(id).figure.svg, /<image/, id);
  for (const id of ['p-turns', 'a-crane']) assert.match(byId(id).figure.svg, /<image/, id);
  const all = JSON.stringify(L7);
  for (const img of ['electromagnet-three-batteries', 'iron-and-wooden-rods', 'classic-electric-school-bell', 'safe-homemade-electromagnet-switch']) assert.ok(!all.includes(img), img);
  assert.deepEqual([...L7.steps.hook.figure.svg.matchAll(/<text class="vi"[^>]*>([^<]*)</g)].map((t) => t[1]), ['Đĩa hút sắt', 'Nút bấm']);
});

/* ---------- W1: pin vẽ trong mô phỏng quay theo chiều dòng điện ---------- */
class FakeNode {
  constructor(tag, type) { this.nodeType = type || 1; this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this.parentNode = null; this.style = {}; this.className = ''; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) { this.children.splice(i, 1); c.parentNode = null; } return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  click() { (this.listeners.click || []).forEach((f) => f({ target: this })); }
  get textContent() { return this.nodeType === 3 ? this.data : this.children.map((c) => c.textContent).join(''); }
  set textContent(v) { this.children = []; if (v !== '' && v != null) this.appendChild(Object.assign(new FakeNode('#text', 3), { data: String(v) })); }
}
function makeDoc() {
  const doc = {
    createElement: (t) => new FakeNode(String(t).toUpperCase()),
    createElementNS: (ns, t) => new FakeNode(t),
    createTextNode: (s) => Object.assign(new FakeNode('#text', 3), { data: String(s) }),
    getElementById: () => null
  };
  doc.head = doc.createElement('head');
  return doc;
}
function makeUi(doc) {
  function add(el, ch) {
    if (ch == null) return el;
    (Array.isArray(ch) ? ch : [ch]).forEach((c) => { if (c == null || c === false) return; if (Array.isArray(c)) add(el, c); else el.appendChild(typeof c === 'string' ? doc.createTextNode(c) : c); });
    return el;
  }
  function h(spec, attrs, ch) {
    const parts = spec.split('.'), el = doc.createElement(parts[0] || 'div');
    if (parts.length > 1) el.className = parts.slice(1).join(' ');
    if (attrs) Object.keys(attrs).forEach((k) => {
      const v = attrs[k];
      if (v == null || v === false) return;
      if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'text') el.textContent = v;
      else el.setAttribute(k, v === true ? '' : v);
    });
    return add(el, ch);
  }
  function bi(text, tag, cls) {
    const el = doc.createElement(tag || 'span'); el.className = 'bi' + (cls ? ' ' + cls : '');
    if (typeof text === 'string') text = { vi: text, en: text };
    const vi = doc.createElement('span'), en = doc.createElement('span');
    vi.className = 'vi'; en.className = 'en'; vi.textContent = text.vi; en.textContent = text.en;
    el.appendChild(vi); el.appendChild(en); return el;
  }
  const clear = (el) => { while (el.firstChild) el.removeChild(el.firstChild); return el; };
  return { h, bi, clear, add, addStyle() {} };
}
function findAll(n, pred, out = []) {
  if (n.nodeType === 1 && pred(n)) out.push(n);
  (n.children || []).forEach((c) => findAll(c, pred, out));
  return out;
}

function mountBench() {
  const { KL: K, ctx, run: r2 } = load({ lessons: [] });
  const doc = makeDoc();
  ctx.document = doc; ctx.requestAnimationFrame = () => 0; ctx.matchMedia = () => ({ matches: true });
  r2('js/svg.js');
  K.ui = makeUi(doc);
  if (!K.nodes[ROW.id]) K.defineManifest({ version: 1, lessons: K.manifest.lessons.concat([ROW]) });
  delete K.widgets['p7-electromagnet/bench'];
  r2('lessons/p7-electromagnet/widgets.js');
  const host = doc.createElement('div');
  K.widgets['p7-electromagnet/bench'](host, { done() {}, onTask() {} });
  const role = (name) => findAll(host, (n) => n.attrs['data-role'] === name);
  const value = (name, v) => findAll(role(name)[0], (n) => n.attrs['data-value'] === v)[0];
  const input = (name, v) => { const e = role(name)[0]; e.value = String(v); (e.listeners.input || []).forEach((f) => f({ target: e })); };
  return { role, value, input };
}
const X = (n) => Number(n.attrs.x != null ? n.attrs.x : n.children[0].attrs.x);

test('W1: dòng điện luôn đi ra từ cực + của pin vẽ, dây thẳng và ống dây, cả hai chiều pin', () => {
  for (const shape of ['wire', 'coil']) for (const cells of [1, 3]) for (const reversed of [false, true]) {
    const w = mountBench(), name = [shape, cells, reversed].join('/');
    w.value('shape', shape).click(); w.input('cells', cells);
    if (reversed) w.role('flip')[0].click();
    w.role('switch')[0].click();
    const plus = X(w.role('sign-plus')[0]), minus = X(w.role('sign-minus')[0]);
    assert.equal(plus < minus, !reversed, name + ': dấu + đổi bên khi đảo pin');
    const left = w.role('current-left')[0], right = w.role('current-right')[0];
    const up = (n) => Number(n.attrs.y2) < Number(n.attrs.y1);
    assert.equal(up(left), plus < minus, name + ': dây trái đi lên (ra khỏi pin) đúng khi cực + ở bên trái');
    assert.equal(up(right), !up(left), name + ': dây phải ngược chiều');
    const long = w.role('plate-plus'), short = w.role('plate-minus');
    assert.equal(long.length, cells); assert.equal(short.length, cells);
    long.forEach((p, i) => {
      assert.ok(Math.abs(p.attrs.y2 - p.attrs.y1) > Math.abs(short[i].attrs.y2 - short[i].attrs.y1), name + ': vạch dài là cực +');
      assert.equal(Number(p.attrs.x1) < Number(short[i].attrs.x1), plus < minus, name + ': bản cực cùng phía với dấu');
    });
  }
});

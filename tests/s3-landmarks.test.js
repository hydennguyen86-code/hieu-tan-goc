const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadModule(filePath, sandbox) {
  const code = fs.readFileSync(filePath, 'utf8');
  vm.runInNewContext(code, sandbox, { filename: filePath });
}

const dir = fs.existsSync(path.join(__dirname, 'widgets.js')) ? __dirname : path.join(__dirname, '..', 'lessons', 's3-landmarks');
const widgets = {};
const lessons = {};

const sandbox = {
  KL: {
    registerWidget: (id, def) => { widgets[id] = def; },
    registerLesson: (def) => { lessons[def.id] = def; },
    svg: {
      card: (inner, h) => `<svg viewBox="0 0 400 ${h}">${inner}</svg>`,
      t: (x, y, vi, en) => `<text class="vi">${vi}</text><text class="en">${en}</text>`
    }
  }
};

loadModule(path.join(dir, 'widgets.js'), sandbox);
loadModule(path.join(dir, 'lesson.js'), sandbox);

const model = widgets['s3-landmarks/site-sort'].model;
const lesson = lessons['s3-landmarks'];

/* ================= Luật 91: khung rộng <= 400, cỡ chữ, vừa khung theo text-anchor (cộng dồn <g transform>), giãn dòng VI/EN >= 1,1 ================= */
function checkSvgTextBounds(svg, where) {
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
  texts.forEach(({ txt, x, y, fs, anchor, isEn }) => {
    const min = isEn ? 18 : W < 400 ? 28 : 22;   // EN >= 18; VI >= 22 ở khung 400, >= 28 trong ô 200
    assert.ok(fs >= min - 1e-6, where + ' font-size ' + fs + ' < ' + min + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 8 && right <= box.x + box.w - 8,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
    }
  });
}

test('s3-landmarks: version bumped to 2', () => {
  assert.equal(lesson.version, 2);
});

test('s3-landmarks: widget model has 4 heritage and 4 nature sites', () => {
  const places = model.places();
  assert.equal(places.length, 8);
  assert.equal(places.filter((p) => p.kind === 'heritage').length, 4);
  assert.equal(places.filter((p) => p.kind === 'nature').length, 4);
  assert.equal(model.kindOf('van-mieu'), 'heritage');
  assert.equal(model.kindOf('vinh-ha-long'), 'nature');
  assert.equal(model.kindOf('missing'), null);
});

test('s3-landmarks: check() and tasksDone() verify sorting and visitor actions', () => {
  const placement = {
    'van-mieu': 'heritage',
    'co-do-hue': 'heritage',
    'ben-nha-rong': 'heritage',
    'pho-co-hoi-an': 'heritage',
    'vinh-ha-long': 'nature',
    'phong-nha': 'nature',
    'fansipan': 'nature',
    'thac-ban-gioc': 'nature'
  };
  const r1 = model.check(placement, ['act-bin']);
  assert.equal(r1.correctPlaces, 8);
  assert.equal(r1.actionsOk, false);
  assert.deepEqual(Array.from(model.tasksDone(placement, ['act-bin'])), ['t-heritage', 't-nature']);

  const r2 = model.check(placement, ['act-bin', 'act-quiet']);
  assert.equal(r2.actionsOk, true);
  assert.deepEqual(
    Array.from(model.tasksDone(placement, ['act-bin', 'act-quiet'])),
    ['t-heritage', 't-nature', 't-behave']
  );

  const rBad = model.check(placement, ['act-bin', 'act-quiet', 'act-carve']);
  assert.equal(rBad.actionsOk, false);
});

test('s3-landmarks: lesson has summary.links and connect questions with SVG', () => {
  assert.ok(Array.isArray(lesson.steps.summary.links));
  assert.ok(lesson.steps.summary.links.length >= 2);
  const allQs = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const connects = allQs.filter((q) => q.kind === 'connect' && q.figure && q.figure.svg);
  assert.ok(connects.length >= 2);
});

for (const [qid, at, answer] of [
  [
    "s3lm-c1",
    1,
    "Hồ Ba Bể, có núi đá và rừng cây bao quanh."
  ],
  [
    "s3lm-p1",
    0,
    "Để tỏ lòng tôn kính, giữ nơi đó trang nghiêm."
  ],
  [
    "s3lm-p2",
    1,
    "Keo làm hỏng mặt đá cổ, gỡ ra cũng khó sạch."
  ],
  [
    "s3lm-p3",
    1,
    "Nước vịnh bị ô nhiễm, mất vẻ đẹp và gây hại cho cá, sinh vật biển."
  ],
  [
    "s3lm-p4",
    0,
    "Đứng đúng lối đi, ngắm nhìn và không chạm tay vào nhũ đá."
  ],
  [
    "s3lm-p5",
    1,
    "Ngọn núi, vì không ai xây ra ngọn núi."
  ],
  [
    "s3lm-a1",
    1,
    "Nhẹ nhàng nhắc em bỏ vỏ kẹo vào thùng rác và chỉ chỗ thùng rác."
  ],
  [
    "s3lm-a2",
    0,
    "Khách đến nhiều hơn và mua đồ thủ công."
  ]
]) {
  test(`s3-landmarks ${qid}: đáp án đúng duy nhất ở vị trí ${at}, mỗi phương án một phản hồi`, () => {
    const st = lesson.steps;
    const q = [...st.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...st.practice.questions, ...st.apply.questions].find((x) => x.id === qid);
    assert.equal(q.options.length, 3);
    assert.deepEqual(Array.from(q.options, (o) => !!o.correct), [0, 1, 2].map((i) => i === at));
    assert.equal(q.options[at].text.vi, answer);
    assert.equal(new Set(q.options.map((o) => o.feedback.vi)).size, 3);
  });
}

test('s3-landmarks: hình câu kết nối không in đáp án; hình mở bài không phân loại sẵn', () => {
  const labels = (svg) => [...svg.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]);
  const st = lesson.steps, p5 = st.practice.questions.find((q) => q.id === 's3lm-p5'), a2 = st.apply.questions.find((q) => q.id === 's3lm-a2');
  const c1 = st.why.blocks.find((b) => b.type === 'check').question;
  assert.deepEqual(labels(st.hook.figure.svg), ['Cổng Văn Miếu', 'Temple gate', 'Vịnh Hạ Long', 'Ha Long Bay']);
  assert.doesNotMatch(st.hook.figure.alt.vi + lesson.summary.vi, /thiên nhiên|di tích|xây/i);
  assert.deepEqual(labels(p5.figure.svg), ['?', '?']);
  c1.options.forEach((o) => assert.doesNotMatch(o.text.vi, /tự nhiên|thiên nhiên|cổ kính|di tích/i));
  assert.doesNotMatch(a2.figure.alt.vi + st.summary.links.map((l) => l.note.vi).join(), /khách|du lịch|bán được/i);
});

function collectSvgs(v, out = [], trail = 'lesson') {
  if (!v || typeof v !== 'object') return out;
  if (typeof v.svg === 'string') out.push([trail, v.svg]);
  for (const [k, c] of Object.entries(v)) if (k !== 'svg') collectSvgs(c, out, trail + '.' + k);
  return out;
}

test('s3-landmarks: luật 91: chữ SVG đủ cỡ, vừa khung theo text-anchor, giãn dòng VI/EN (+ các ca phủ định)', () => {
  const figs = collectSvgs(lesson);
  assert.equal(figs.length, 10);
  figs.forEach(([trail, svg]) => checkSvgTextBounds(svg, trail));
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="22">Nhà</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Home</text></g>';
  checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  const bad = (w, inner, re) => assert.throws(() => checkSvgTextBounds(svg(w, inner), 'neg'), re);
  bad(400, '<rect x="20" y="20" width="220" height="60"/><text x="190" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /box overflow/);
  bad(400, '<text x="30" y="56" text-anchor="middle" font-size="22">Tràn mép</text>', /canvas overflow/);
  bad(400, '<text x="370" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /canvas overflow/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="22">Họ hàng nội</text></g></g>', /canvas overflow/);
  bad(400, '<g transform="scale(0.5)"><text x="200" y="56" font-size="22">Nhà</text></g>', /font-size 11 < 22/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="21">Nhà</text>', /font-size 21 < 22/);
  bad(400, pair(17, 65), /font-size 17 < 18/);
  bad(400, pair(18, 63), /VI\/EN gap/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="22">Nhà</text>', /font-size 22 < 28/);
  bad(500, '<text x="200" y="56" text-anchor="middle" font-size="22">Nhà</text>', /width 500/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="22">Cô &amp;amp; chú</text>', /amp/);
});

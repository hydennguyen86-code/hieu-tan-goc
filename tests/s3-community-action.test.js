const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadModule(filePath, sandbox) {
  const code = fs.readFileSync(filePath, 'utf8');
  vm.runInNewContext(code, sandbox, { filename: filePath });
}

const dir = fs.existsSync(path.join(__dirname, 'widgets.js')) ? __dirname : path.join(__dirname, '..', 'lessons', 's3-community-action');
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

const model = widgets['s3-community-action/good-deeds'].model;
const lesson = lessons['s3-community-action'];

test('s3-community-action: widget model has 8 cards (4 good, 4 bad)', () => {
  const cards = model.cards();
  assert.equal(cards.length, 8);
  assert.equal(cards.filter((c) => c.good).length, 4);
  assert.equal(cards.filter((c) => !c.good).length, 4);
  assert.equal(model.isGood('plant-tree'), true);
  assert.equal(model.isGood('go-alone'), false);
  assert.equal(model.isGood('unknown-card'), null);
});

test('s3-community-action: check() and tasksDone() track partial and full sorting', () => {
  const empty = model.check({});
  assert.equal(empty.placed, 0);
  assert.equal(empty.correct, 0);
  assert.deepEqual(Array.from(model.tasksDone({})), []);

  const onlyGood = {
    'plant-tree': 'good',
    'sort-trash': 'good',
    'donate-books': 'good',
    'visit-elders': 'good'
  };
  const rGood = model.check(onlyGood);
  assert.equal(rGood.goodCorrect, 4);
  assert.equal(rGood.allPlaced, false);
  assert.deepEqual(Array.from(model.tasksDone(onlyGood)), ['t-good']);

  const allRight = Object.assign({}, onlyGood, {
    'litter-park': 'bad',
    'break-branch': 'bad',
    'go-alone': 'bad',
    'push-crowd': 'bad'
  });
  const rAll = model.check(allRight);
  assert.equal(rAll.allPlaced, true);
  assert.equal(rAll.allCorrect, true);
  assert.equal(rAll.wrong.length, 0);
  assert.deepEqual(Array.from(model.tasksDone(allRight)), ['t-good', 't-bad', 't-all']);
});

test('s3-community-action: wrong placement is reported in wrong[]', () => {
  const res = model.check({ 'go-alone': 'good', 'plant-tree': 'bad' });
  assert.equal(res.correct, 0);
  assert.deepEqual(Array.from(res.wrong), ['plant-tree', 'go-alone']);
});

test('s3-community-action: lesson has version 2, connect question with SVG and summary.links', () => {
  assert.equal(lesson.version, 2);
  assert.ok(Array.isArray(lesson.steps.summary.links));
  assert.ok(lesson.steps.summary.links.length >= 2);
  const allQs = lesson.steps.practice.questions.concat(lesson.steps.apply.questions);
  const connects = allQs.filter((q) => q.kind === 'connect' && q.figure && q.figure.svg);
  assert.ok(connects.length >= 2);
});

test('s3-community-action: questions stay clear of each other, of the widget and of the callouts', () => {
  const qs = lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(lesson.steps.practice.questions, lesson.steps.apply.questions);
  const by = (id) => qs.find((q) => q.id === id);
  const right = (id) => by(id).options.find((o) => o.correct).text.vi;
  assert.equal(qs.filter((q) => /người lạ/.test(JSON.stringify([q.prompt, q.options, q.explain, q.points, q.model]))).length, 1, 'exactly one question about strangers');
  assert.match(by('s3ca-a1').prompt.vi, /người lạ/);
  assert.match(right('s3ca-a1'), /^Không đi/);
  assert.match(right('s3ca-p3'), /^Đứng yên tại chỗ và gọi/, 'a lost child stays put and calls');
  assert.match(by('s3ca-p3').explain.vi, /bảo vệ|đồng phục/);
  assert.match(right('s3ca-p2'), /tưới/);
  assert.doesNotMatch(JSON.stringify(by('s3ca-p2')), /rác|chai/, 'p2 no longer repeats the litter card of the widget');
  assert.match(right('s3ca-p5'), /nhường/);
  assert.match(by('s3ca-a3').prompt.vi, /giúp ai/, 'the prompt asks for every point it is marked on');
  lesson.steps.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.doesNotMatch(b.text.vi, /người lạ|vừa sức/, 'the callout does not answer c1 or a1'));
  qs.filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => {
    const n = q.options.map((o) => o.text[l].length);
    assert.ok(Math.max(...n) <= 50 && Math.max(...n) <= Math.min(...n) * 1.2, q.id + ' ' + l + ' option lengths ' + n.join('/'));
  }));
});

/* ---------- Luật 91, lớp 3 (mẫu lô 25): biên chữ theo text-anchor, khung lồng, <g transform>, khoảng cách VI/EN ---------- */
function checkSvgTextBounds(svg, where, opts) {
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
    const min = isEn ? 18 : W < 400 ? (opts && opts.order ? 34 : 28) : 22;   // EN >= 18; VI >= 22 ở khung 400, >= 28 trong ô 200, >= 34 trong thẻ sắp thứ tự (chỉ rộng 84 px trên điện thoại)
    assert.ok(fs >= min - 1e-6, where + ' font-size ' + fs + ' < ' + min + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    assert.ok(y - 0.8 * fs >= 2 && y + 0.25 * fs <= +vb[2] - 2, where + ' canvas overflow (vertical) "' + txt + '" y=' + y.toFixed(1) + ' H=' + vb[2]);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 8 && right <= box.x + box.w - 8,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
      assert.ok(y + 0.25 * fs <= box.y + box.h - 2, where + ' box bottom "' + txt + '" y=' + y.toFixed(1) + ' in box to ' + (box.y + box.h));
    }
  });
}

test('Rule 91 (Grade 3): every s3-community-action figure is measured, with negative cases', () => {
  const figs = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    Object.keys(o).forEach((k) => { if (k === 'svg') figs.push([p, o.svg]); else walk(o[k], p + '.' + k); });
  })(lesson.steps, '');
  assert.equal(figs.length, 10, 'hook, 3 chain cards, summary, 3 key points, p5, a2');
  figs.forEach(([where, s]) => checkSvgTextBounds(s, where));
  /* a question picture only asks: no words that answer it */
  const asks = [lesson.steps.hook.figure].concat(lesson.steps.practice.questions.concat(lesson.steps.apply.questions).filter((q) => q.figure).map((q) => q.figure));
  assert.equal(asks.length, 3);
  asks.forEach((f) => assert.deepEqual([...f.svg.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]), ['?']));
  const people = (s) => (s.match(/class="kid"/g) || []).length;
  assert.equal(people(asks[1].svg), 3, 'p5: two children and one elder, as the alt says');
  assert.equal(people(asks[2].svg), 2, 'a2: two children, as the alt says');
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="22">Rừng</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Forest</text></g>';
  // nhãn hợp lệ phải qua, để biết các ca dưới trượt đúng vì lỗi đã cài
  checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  const bad = (w, inner, re) => assert.throws(() => checkSvgTextBounds(svg(w, inner), 'neg'), re);
  bad(400, '<rect x="100" y="20" width="120" height="60" rx="8"/><text x="160" y="56" text-anchor="middle" font-size="22">Chuỗi chữ rất dài</text>', /box overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="190" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /box overflow/);
  bad(400, '<text x="30" y="56" text-anchor="middle" font-size="22">Tràn mép</text>', /canvas overflow/);
  bad(400, '<text x="370" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /canvas overflow/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="22">Rừng xanh</text></g></g>', /canvas overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="130" y="78" text-anchor="middle" font-size="22">Chạm đáy</text>', /box bottom/);
  bad(400, '<text x="200" y="117" text-anchor="middle" font-size="22">Chạm đáy</text>', /vertical/);
  bad(400, pair(17, 65), /font-size 17 < 18/);
  bad(400, pair(18, 63), /VI\/EN gap/);
  bad(400, '<g transform="scale(0.5)"><text x="200" y="56" font-size="22">Rừng</text></g>', /font-size 11 < 22/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="22">Rừng</text>', /font-size 22 < 28/);
  bad(480, '<text x="200" y="56" text-anchor="middle" font-size="22">Rừng</text>', /width 480/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="22">Cơm &amp;amp; rau</text>', /amp/);
  assert.throws(() => checkSvgTextBounds(svg(200, '<text x="100" y="56" text-anchor="middle" font-size="28">Rừng</text>'), 'neg', { order: true }), /font-size 28 < 34/);
});

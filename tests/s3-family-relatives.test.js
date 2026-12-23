'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-family-relatives';
const WIDGET = 's3-family-relatives/family-tree';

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

test('s3-family-relatives: model cards, side, check, tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  const cards = M.cards();
  assert.equal(cards.length, 8);
  assert.equal(cards.filter((c) => c.side === 'paternal').length, 4);
  assert.equal(cards.filter((c) => c.side === 'maternal').length, 4);

  assert.equal(M.side('co'), 'paternal');
  assert.equal(M.side('chu'), 'paternal');
  assert.equal(M.side('di'), 'maternal');
  assert.equal(M.side('cau'), 'maternal');
  assert.equal(M.side('unknown'), null);

  const partial = { 'ong-noi': 'paternal', 'ba-noi': 'paternal', co: 'paternal', chu: 'paternal' };
  const cPart = M.check(partial);
  assert.equal(cPart.right, 4);
  assert.equal(cPart.wrong.length, 0);
  assert.equal(cPart.allCorrect, false);
  const tPart = M.tasksDone(partial);
  assert.equal(tPart['t-paternal'], true);
  assert.equal(tPart['t-maternal'], undefined);

  const wrong = { co: 'maternal', di: 'paternal' };
  const cWrong = M.check(wrong);
  assert.equal(cWrong.right, 0);
  assert.equal(cWrong.wrong.length, 2);

  const full = {};
  cards.forEach((c) => { full[c.id] = c.side; });
  const cFull = M.check(full);
  assert.equal(cFull.allCorrect, true);
  const tFull = M.tasksDone(full);
  assert.equal(tFull['t-paternal'], true);
  assert.equal(tFull['t-maternal'], true);
  assert.equal(tFull['t-all'], true);
});

test('s3-family-relatives: version, summary.links, connect SVG bridges, and count check', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  assert.equal(L.version, 2);
  assert.ok(L.steps.summary.links.length >= 2);
  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 2);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'), `connect ${q.id} needs SVG`);
  });

  const p4 = L.steps.practice.questions.find((q) => q.id === 's3fr-p4');
  const p4Right = p4.options.find((o) => o.correct);
  assert.equal(p4Right.text.vi, String(2 + 3) + ' người.');   // ông bà nội + ba cô
  assert.match(p4.prompt.vi, /ông bà nội, ba cô, ông bà ngoại và một cậu/);
  assert.deepEqual(Array.from(p4.options, (o) => parseInt(o.text.vi, 10)), [3, 5, 8]);   // họ ngoại, họ nội, cả hai bên
});

test('s3-family-relatives: widget báo từng nhiệm vụ qua ctx.done đúng lúc làm xong, không báo khi vừa mở', () => {
  const { KL } = load({ lessons: [ID] });
  const seen = [];
  let buttons = [];
  const box = {
    set innerHTML(html) {   // DOM giả: chỉ cần các nút xếp thẻ
      buttons = [...html.matchAll(/<button data-id="([^"]+)" data-side="([^"]+)"/g)].map((m) => ({ id: m[1], side: m[2], getAttribute: (k) => (k === 'data-id' ? m[1] : m[2]) }));
    },
    querySelectorAll: () => buttons
  };
  const tap = (id, side) => buttons.find((b) => b.id === id && b.side === side).onclick();
  const ids = () => [...new Set(seen)];
  KL.widgets[WIDGET](box, { done: (id) => seen.push(id) });
  assert.equal(buttons.length, 16);
  assert.deepEqual(seen, [], 'mở widget chưa được tích gì');
  ['ong-noi', 'ba-noi', 'co'].forEach((id) => tap(id, 'paternal'));
  tap('chu', 'maternal');
  assert.deepEqual(seen, [], 'còn thẻ sai thì chưa tích');
  tap('chu', 'paternal');
  assert.deepEqual(ids(), ['t-paternal']);
  ['ong-ngoai', 'ba-ngoai', 'di'].forEach((id) => tap(id, 'maternal'));
  assert.deepEqual(ids(), ['t-paternal']);
  tap('cau', 'maternal');
  assert.deepEqual(ids(), ['t-paternal', 't-maternal', 't-all']);
  assert.deepEqual(Array.from(KL.lessons[ID].steps.explore.tasks, (t) => t.id), ids());
  assert.ok(KL.lessons[ID].steps.explore.tasks.every((t) => t.auto));
});

for (const [qid, at, answer] of [
  [
    "s3fr-c1",
    0,
    "Là chị em ruột."
  ],
  [
    "s3fr-p1",
    0,
    "Cũng là ông nội của em Bi."
  ],
  [
    "s3fr-p2",
    0,
    "Cô, vì cô là em gái của bố."
  ],
  [
    "s3fr-p3",
    0,
    "Ngồi nghe và hỏi thêm chuyện về cụ."
  ],
  [
    "s3fr-p4",
    1,
    "5 người."
  ],
  [
    "s3fr-p5",
    0,
    "Xếp gọn đồ chơi rồi quét phòng khách."
  ],
  [
    "s3fr-a1",
    0,
    "Chào ông bà và cậu, mời vào nhà rồi phụ bày bánh."
  ],
  [
    "s3fr-a2",
    0,
    "Gọi em lùi ra, nhờ người lớn lấy giúp."
  ]
]) {
  test(`s3-family-relatives ${qid}: đáp án đúng duy nhất ở vị trí ${at}, mỗi phương án một phản hồi`, () => {
    const st = load({ lessons: [ID] }).KL.lessons[ID].steps;
    const q = [...st.why.blocks.filter((b) => b.type === 'check').map((b) => b.question), ...st.practice.questions, ...st.apply.questions].find((x) => x.id === qid);
    assert.equal(q.options.length, 3);
    assert.deepEqual(Array.from(q.options, (o) => !!o.correct), [0, 1, 2].map((i) => i === at));
    assert.equal(q.options[at].text.vi, answer);
    assert.equal(new Set(q.options.map((o) => o.feedback.vi)).size, 3);
  });
}

test('s3-family-relatives: hình câu kết nối không in đáp án; hình mở bài không phân loại sẵn', () => {
  const { steps } = load({ lessons: [ID] }).KL.lessons[ID];
  const labels = (svg) => [...svg.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]);
  const p5 = steps.practice.questions.find((q) => q.id === 's3fr-p5'), a2 = steps.apply.questions.find((q) => q.id === 's3fr-a2');
  assert.deepEqual(labels(p5.figure.svg), ['?']);
  assert.deepEqual(labels(a2.figure.svg), ['?']);
  assert.equal((p5.figure.svg.match(/class="toy"/g) || []).length, 4);
  assert.doesNotMatch(p5.figure.alt.vi, /quét|dọn|xếp/i);
  assert.doesNotMatch(a2.figure.alt.vi + steps.summary.links.map((l) => l.note.vi).join(), /người lớn/i);
  assert.doesNotMatch(labels(steps.hook.figure.svg).join(), /ngoại/i);
});

function collectSvgs(v, out = [], trail = 'lesson') {
  if (!v || typeof v !== 'object') return out;
  if (typeof v.svg === 'string') out.push([trail, v.svg]);
  for (const [k, c] of Object.entries(v)) if (k !== 'svg') collectSvgs(c, out, trail + '.' + k);
  return out;
}

test('s3-family-relatives: luật 91: chữ SVG đủ cỡ, vừa khung theo text-anchor, giãn dòng VI/EN (+ các ca phủ định)', () => {
  const figs = collectSvgs(load({ lessons: [ID] }).KL.lessons[ID]);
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

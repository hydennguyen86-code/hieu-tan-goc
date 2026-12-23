'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-school-tradition';
const WIDGET = 's3-school-tradition/school-calendar';

function collectSvgs(obj, out = [], where = 'lesson') {
  if (!obj || typeof obj !== 'object') return out;
  if (typeof obj.svg === 'string') out.push({ where, svg: obj.svg });
  for (const [k, v] of Object.entries(obj)) {
    if (v && typeof v === 'object') collectSvgs(v, out, `${where}.${k}`);
  }
  return out;
}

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

test('s3-school-tradition: model events, monthOf, check, tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  const evs = M.events();
  assert.equal(evs.length, 5);
  assert.equal(M.monthOf('khai-giang'), 9);
  assert.equal(M.monthOf('nha-giao'), 11);
  assert.equal(M.monthOf('hoi-khoe'), 3);
  assert.equal(M.monthOf('ngay-sach'), 4);
  assert.equal(M.monthOf('tong-ket'), 5);
  assert.equal(M.monthOf('missing'), null);

  const partial = { 'khai-giang': 9, 'nha-giao': 11 };
  const cPart = M.check(partial);
  assert.equal(cPart.right, 2);
  assert.equal(cPart.wrong.length, 0);
  assert.equal(cPart.allCorrect, false);
  const tPart = M.tasksDone(partial);
  assert.equal(tPart['t-sem1'], true);
  assert.equal(tPart['t-sem2'], undefined);

  const full = { 'khai-giang': 9, 'nha-giao': 11, 'hoi-khoe': 3, 'ngay-sach': 4, 'tong-ket': 5 };
  const cFull = M.check(full);
  assert.equal(cFull.allCorrect, true);
  const tFull = M.tasksDone(full);
  assert.equal(tFull['t-sem1'], true);
  assert.equal(tFull['t-sem2'], true);
  assert.equal(tFull['t-all'], true);
});

test('s3-school-tradition: version 2, numeric answer, summary.links, and connect SVG bridges', () => {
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

  const p4 = L.steps.practice.questions.find((q) => q.id === 's3st-p4');
  assert.equal(p4.answer, 2025 - 1995);
});

test('s3-school-tradition: widget báo từng nhiệm vụ qua ctx.done, chỉ sau khi trẻ xếp đúng; lúc mở không báo gì', () => {
  const { KL } = load({ lessons: [ID] });
  const seen = [];
  let buttons = [];
  const container = {
    innerHTML: '',
    querySelectorAll(sel) {
      assert.equal(sel, 'button[data-id]');
      buttons = [...this.innerHTML.matchAll(/<button data-id="([^"]+)" data-m="(\d+)"/g)].map((m) => ({ id: m[1], m: m[2], getAttribute(k) { return k === 'data-id' ? m[1] : m[2]; } }));
      return buttons;
    }
  };
  KL.widgets[WIDGET](container, { done: (tid) => { if (!seen.includes(tid)) seen.push(tid); } });
  const click = (id, m) => buttons.find((b) => b.id === id && Number(b.m) === m).onclick();
  assert.deepEqual(seen, [], 'nothing at mount');
  click('khai-giang', 9); click('nha-giao', 3);
  assert.deepEqual(seen, [], 'a wrong month does not tick');
  click('nha-giao', 11);
  assert.deepEqual(seen, ['t-sem1']);
  click('hoi-khoe', 3); click('ngay-sach', 4);
  assert.deepEqual(seen, ['t-sem1']);
  click('tong-ket', 5);
  assert.deepEqual([...seen].sort(), Array.from(KL.lessons[ID].steps.explore.tasks, (x) => x.id).sort());
});

test('s3-school-tradition: hình mở bài và hình hội khoẻ không in đáp án', () => {
  const { KL } = load({ lessons: [ID] });
  const st = KL.lessons[ID].steps;
  const hook = JSON.stringify(st.hook.figure);
  assert.doesNotMatch(hook, /tiếp nối|your turn|continu/i);
  const p5 = st.practice.questions.find((q) => q.id === 's3st-p5');
  assert.deepEqual([...p5.figure.svg.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1]), ['?']);
  assert.doesNotMatch(JSON.stringify(p5.figure), /khởi động|giày|warm|shoe/i);
});

test('s3-school-tradition: luật 91, chữ SVG đủ cỡ, vừa khung theo text-anchor, giãn dòng VI/EN (+ các ca phủ định)', () => {
  const { KL } = load({ lessons: [ID] });
  const svgs = collectSvgs(KL.lessons[ID]);
  assert.ok(svgs.length >= 7);
  svgs.forEach(({ where, svg }) => checkSvgTextBounds(svg, where));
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
});

/* [rewrite-r2] Pure model behind s3-plant-parts/plant-lab: build the plant, and the two-plant test of what a plant needs. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['s3-plant-parts'] });
const m = KL.widgets['s3-plant-parts/plant-lab'].model;
const lesson = KL.lessons['s3-plant-parts'];
const cfg = (o) => Object.assign({}, m.DEFAULT, o);

test('the lesson validates', () => {
  assert.deepEqual([...KL.validate.lesson(lesson)], []);
});

test('five parts, each with a bilingual name, job and clue; leaves make the food, roots take in water and minerals', () => {
  assert.deepEqual([...m.PARTS.map((p) => p.id)], ['root', 'stem', 'leaf', 'flower', 'fruit']);
  m.PARTS.forEach((p) => ['name', 'job', 'clue'].forEach((k) => assert.ok(p[k].vi && p[k].en, p.id + ' ' + k)));
  assert.match(m.part('leaf').job.vi, /thức ăn/);
  assert.match(m.part('root').job.vi, /nước và chất khoáng/);
  assert.doesNotMatch(m.part('root').job.vi, /thức ăn/);
  assert.equal(m.part('nope'), null);
});

test('build: a card fits only its own place, and a wrong place gives the clue of that place', () => {
  m.PARTS.forEach((c) => m.PARTS.forEach((s) => {
    const r = m.place(c.id, s.id);
    assert.equal(r.ok, c.id === s.id, c.id + ' on ' + s.id);
    if (!r.ok) assert.ok(r.msg.vi.includes(s.clue.vi), 'clue for ' + s.id);
  }));
  assert.equal(m.place(null, 'root').ok, false);
});

test('day 0: plant B looks exactly like plant A whatever is changed (the test starts fair)', () => {
  const a = m.grow(m.DEFAULT, 0);
  [cfg({ water: 'none' }), cfg({ light: 'off' }), cfg({ soil: 'sand' }), cfg({ water: 'flood' }), cfg({ soil: 'lots' })].forEach((c) => {
    const b = m.grow(c, 0);
    assert.equal(b.height, a.height); assert.equal(b.color, 0); assert.equal(b.droop, 0);
  });
});

test('everything good: grows every day, stays green and upright', () => {
  let prev = 0;
  for (let d = 0; d <= m.MAX_DAY; d++) {
    const g = m.grow(m.DEFAULT, d);
    assert.ok(g.height >= prev); prev = g.height;
    assert.equal(g.color, 0); assert.equal(g.droop, 0); assert.equal(g.key, 'ok');
  }
});

test('dark: TALLER than plant A after a week, but thin with yellow leaves, and flops later (matches the home test)', () => {
  const a = m.grow(m.DEFAULT, 7), b = m.grow(cfg({ light: 'off' }), 7);
  assert.ok(b.height > a.height, 'stretches taller');
  assert.equal(b.thin, true); assert.ok(b.color >= 2, 'yellow');
  assert.ok(m.grow(cfg({ light: 'off' }), 14).droop > 0.3, 'weak at the end');
});

test('no water: stops growing and wilts within a few days', () => {
  const b3 = m.grow(cfg({ water: 'none' }), 3);
  assert.ok(b3.droop >= 0.9); assert.ok(b3.height < m.grow(m.DEFAULT, 3).height);
  assert.equal(m.grow(cfg({ water: 'none' }), 6).color, 3);
});

test('poor sand: same as A for the first days (seed stores), then clearly smaller and yellowish, but not dead', () => {
  for (let d = 0; d <= 4; d++) {
    const b = m.grow(cfg({ soil: 'sand' }), d), a = m.grow(m.DEFAULT, d);
    assert.equal(b.height, a.height, 'height day ' + d); assert.equal(b.leaves, a.leaves, 'leaves day ' + d); assert.equal(b.color, 0);
  }
  const b = m.grow(cfg({ soil: 'sand' }), 10), a = m.grow(m.DEFAULT, 10);
  assert.ok(a.height - b.height >= 2); assert.ok(b.leaves < a.leaves); assert.ok(b.color >= 1); assert.equal(b.droop, 0);
  assert.ok(m.grow(cfg({ soil: 'sand' }), 14).height < m.grow(m.DEFAULT, 14).height - 3);
});

test('too much is also bad: flooding darkens the roots, too much fertiliser burns them', () => {
  const f = m.grow(cfg({ water: 'flood' }), 6), l = m.grow(cfg({ soil: 'lots' }), 5);
  assert.equal(f.rootsDark, true); assert.ok(f.color >= 1); assert.ok(f.height < m.grow(m.DEFAULT, 6).height);
  assert.equal(l.rootsDark, true); assert.ok(l.droop >= 0.9); assert.equal(l.color, 3);
});

test('only a fair test (one change, long enough) ticks a task; two changes at once tick nothing', () => {
  assert.equal(m.task(cfg({ water: 'none' }), 3), 'dry');
  assert.equal(m.task(cfg({ water: 'none' }), 2), null);
  assert.equal(m.task(cfg({ light: 'off' }), 7), 'dark');
  assert.equal(m.task(cfg({ soil: 'sand' }), 9), null);
  assert.equal(m.task(cfg({ soil: 'sand' }), 10), 'minerals');
  assert.equal(m.task(cfg({ water: 'flood' }), 5), 'too-much');
  assert.equal(m.task(cfg({ soil: 'lots' }), 5), 'too-much');
  assert.equal(m.task(cfg({ light: 'off', soil: 'sand' }), 14), null);
  assert.equal(m.task(m.DEFAULT, 14), null);
  assert.equal(m.grow(cfg({ light: 'off', water: 'none' }), 5).key, 'multi');
  assert.equal(m.message(cfg({ light: 'off', water: 'none' }), 5), m.MSG.multi);
});

test('every single change has an early and a late message in both languages', () => {
  ['water:none', 'water:flood', 'light:off', 'soil:sand', 'soil:lots'].forEach((k) => {
    assert.equal(m.MSG[k].length, 2);
    m.MSG[k].forEach((x) => assert.ok(x.vi && x.en && !/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(x.en), k));
  });
});

test('explore tasks are exactly the ones the widget can tick', () => {
  assert.deepEqual([...lesson.steps.explore.tasks.map((t) => t.id)], ['build', 'dry', 'dark', 'minerals', 'too-much']);
});

test('grade-3 wording: no long sentences in the main text, and minerals are never played down', () => {
  const texts = [];
  lesson.steps.why.blocks.forEach((b) => { if (b.text) texts.push(b.text.vi); if (b.items) b.items.forEach((i) => texts.push((i.text || i).vi)); });
  lesson.steps.summary.keyPoints.forEach((k) => texts.push((k.text || k).vi));
  texts.forEach((t) => t.replace(/\*\*/g, '').split(/(?<=[.!?])\s+/).forEach((s) => {
    assert.ok(s.split(/\s+/).filter(Boolean).length <= 18, 'sentence too long: ' + s);
  }));
  const all = JSON.stringify(lesson);
  assert.doesNotMatch(all, /ít thôi|chỉ cần ít|cần ít/);
  assert.doesNotMatch(all, /quang hợp|thụ phấn|carbon dioxide/);
  assert.doesNotMatch(all.replace(/"en":"[^"]*"/g, ''), /khí oxygen|nhả oxygen/);
});

/* Đợt nguồn mở 3 (tự soạn theo SGK TN&XH 3 Kết nối tri thức, chủ đề Thực vật và động vật): s3-pp-whatif-soon (bước 5),
 * đổi dữ kiện so với p-cup ("sau một ngày" thành "mới cắm được một lát"). Cánh hoa vẽ trắng, chỉ có dấu hỏi. */
test('nguồn mở đợt 3: just after cutting, the petals are not blue yet; the picture only asks', () => {
  assert.equal(lesson.version, 10);
  const P = lesson.steps.practice.questions;
  const qn = P.find((x) => x.id === 's3-pp-whatif-soon');
  assert.ok(qn && qn.kind === 'what-if');
  assert.equal(P.indexOf(qn), P.findIndex((x) => x.id === 'p-roots') + 1);
  assert.ok(P.length >= 4 && P.length <= 8);
  const right = qn.options.filter((o) => o.correct);
  assert.equal(right.length, 1); assert.match(right[0].text.vi, /^Chưa ngả xanh/);
  assert.doesNotMatch(JSON.stringify(qn), /cốc 2|cup 2/, 'only one cup in this question');
  const words = (t) => t.split(/\s+/).filter(Boolean).length;
  assert.ok(words(qn.prompt.vi) <= 22);
  qn.options.forEach((o) => { assert.ok(words(o.text.vi) <= 10); assert.ok(words(o.feedback.vi) <= 25, o.feedback.vi); });
  assert.doesNotMatch(qn.prompt.en + qn.explain.en + qn.options.map((o) => o.text.en + o.feedback.en).join(' ') + qn.figure.alt.en, /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i);
  const svg = qn.figure.svg;
  const petals = [...svg.matchAll(/class="petal"[^>]* fill="([^"]+)"/g)].map((x) => x[1]);
  assert.equal(petals.length, 6); petals.forEach((f) => assert.equal(f, '#ffffff', 'petals stay white: the answer is not drawn'));
  assert.equal((svg.match(/class="cup"/g) || []).length, 1, 'one cup');
  assert.match(svg, /class="blue-water"/);
  /* the minute hand is 2 minutes (12 degrees) past twelve */
  const h = /class="minute-hand" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/.exec(svg).slice(1).map(Number);
  const deg = Math.atan2(h[2] - h[0], h[1] - h[3]) * 180 / Math.PI;
  assert.ok(Math.abs(deg - 12) < 0.5, 'minute hand at ' + deg);
  assert.match(svg, />Mới một lát</); assert.match(svg, />\?</);
  [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 22, t[0]);
  });
});

/* ================= Luật 91: VI và EN >= 18, khung rộng <= 400, vừa khung theo text-anchor (cộng dồn <g transform>), giãn dòng VI/EN >= 1,1 ================= */
function checkSvgTextBounds(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1];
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
  texts.forEach(({ txt, x, y, fs, anchor }) => {
    assert.ok(fs >= 18 - 1e-6, where + ' font-size ' + fs + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 2 && right <= box.x + box.w - 2,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
    }
  });
}

test('luật 91: chữ SVG (VI, EN) >= 18, vừa khung theo text-anchor và giãn dòng VI/EN (+ 6 ca phủ định)', () => {
  const figures = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') figures.push({ where: p, svg: o.svg });
    Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(lesson.steps, 'steps');
  assert.ok(figures.length >= 35, 'figures found: ' + figures.length);
  figures.forEach(({ where, svg }) => checkSvgTextBounds(svg, where));
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  // một nhãn hợp lệ phải qua, để biết các ca dưới trượt đúng vì lỗi đã cài
  checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="200" height="70"/><g transform="translate(100 10)"><g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="18">Bầu nhuỵ</text><text class="en" x="100" y="61" text-anchor="middle" font-size="18">Ovary</text></g></g>'), 'pos');
  assert.throws(() => checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="120" height="60" rx="8"/><text x="160" y="56" text-anchor="middle" font-size="18">Chuỗi chữ rất dài vượt khung</text>'), 'neg-box-overflow'), /box overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<rect x="20" y="20" width="180" height="60" rx="8"/><text x="150" y="56" text-anchor="middle" font-size="18">Chữ lệch mép phải</text>'), 'neg-middle-offcenter'), /box overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<text x="30" y="56" text-anchor="middle" font-size="18">Tràn mép</text>'), 'neg-canvas'), /canvas overflow/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="18">Noãn</text><text class="en" x="200" y="61" text-anchor="middle" font-size="14">Ovule</text></g>'), 'neg-en-14'), /font-size 14/);
  assert.throws(() => checkSvgTextBounds(svg(640, '<text x="200" y="56" text-anchor="middle" font-size="18">Noãn</text>'), 'neg-w-640'), /width 640/);
  assert.throws(() => checkSvgTextBounds(svg(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="18">Bầu nhuỵ</text></g></g>'), 'neg-nested-g'), /canvas overflow/);
});

/* Rà lô NC-NEON-22: hình và callout đứng trước câu hỏi không nói đáp án; hình khớp đề. */
test('pictures and callouts before a question do not give its answer; p-error and p-whatif draw what the prompt says', () => {
  const P = lesson.steps.practice.questions, A = lesson.steps.apply.questions;
  const by = (l, id) => l.find((x) => x.id === id);
  assert.doesNotMatch(by(A, 'a-balcony').figure.svg, /Rễ|khí|[Rr]oots|\bair\b/);
  const myths = lesson.steps.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'myth').map((b) => b.text.vi + ' ' + b.text.en);
  const soil = myths.find((t) => /Cây ăn đất/.test(t)), water = myths.find((t) => /Tưới càng nhiều/.test(t));
  assert.doesNotMatch(soil, /vơi|Thức ăn do lá|made by the leaves/);
  assert.doesNotMatch(water, /không khí|thối|\bair\b|\brot/);
  // p-error: the two stems (the only <line> tags) - B is about twice as tall as A above the soil, and thinner
  const stems = [...by(P, 'p-error').figure.svg.matchAll(/<line [^>]*y1="([\d.]+)"[^>]*y2="([\d.]+)"[^>]*stroke-width="([\d.]+)"/g)].map((m) => ({ h: m[1] - m[2], w: +m[3] }));
  assert.equal(stems.length, 2);
  assert.ok(stems[1].h >= 1.7 * stems[0].h && stems[1].w < stems[0].w, JSON.stringify(stems));
  // p-whatif: no leaf left on the plant
  assert.doesNotMatch(by(P, 'p-whatif').figure.svg, /#4ade80|#22c55e|#16a34a/);
  assert.match(by(P, 'p-whatif').figure.svg, />Sâu ăn hết lá</);
  // a-own no longer repeats a-balcony
  assert.doesNotMatch(JSON.stringify(by(A, 'a-own')), /ngập|vàng lá|flood/i);
});

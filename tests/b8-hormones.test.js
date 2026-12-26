'use strict';
/* b8-hormones v6: right places and limits, times worked out again, anatomy read back from the SVG, four games played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'b8-hormones';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const nb = (s) => s.replace(/\u00a0/g, ' ');
const raw = H.readLesson(), lesson = JSON.parse(nb(JSON.stringify(raw))), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets['b8-hormones/endocrine-lab'].model, D = M.draw, G = M.GAMES;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), items = chains.flatMap((c) => c.items);
const words = (o, l) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, l) : k === (l === 'vi' ? 'en' : 'vi') ? undefined : v));
const count = (svg, re) => (svg.match(re) || []).length;

test('schema, version, ids, blocks', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 6); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 4);
  assert.deepEqual(S.practice.questions.map((q) => q.id), ['b8-hm-p1', 'b8-hm-p2', 'b8-hm-whatif-calm-reading', 'b8-hm-p3', 'b8-hm-p4', 'b8-hm-p5', 'b8-hm-p6']);
  assert.deepEqual(S.apply.questions.map((q) => q.id), ['b8-hm-a1', 'b8-hm-a2', 'b8-hm-a3', 'b8-hm-a4', 'b8-hm-apply-stage-adrenaline']);
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['predict', true], ['compare', true], ['glands', true], ['glucose', true]]);
  assert.deepEqual(S.why.blocks.map((b) => b.kind || b.type), ['chain', 'check', 'chain', 'myth', 'check', 'chain', 'tip']);
  assert.equal(lesson.videos.length, 4); assert.equal(S.review.cards.length, 6);
  assert.equal(Q['b8-hm-whatif-calm-reading'].kind, 'what-if'); assert.equal(Q['b8-hm-apply-stage-adrenaline'].kind, 'real-world');
});
test('hook: an everyday guess before any lesson word', () => {
  ['vi', 'en'].forEach((l) => {
    const before = words([S.hook.scenario, S.hook.prompt, S.hook.figure], l);
    assert.doesNotMatch(before, /hormone|nội tiết|endocrine|máu|blood|cơ quan đích|target/i); assert.match(before, /\?/);
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
  });
});
test('learning part: short lines, each its own picture, nothing of the curriculum lost', () => {
  assert.deepEqual(chains.map((c) => c.items.length), [4, 4, 3]); assert.equal(new Set(items.map((i) => i.svg)).size, 11);
  items.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24 && H.wordCount(i.text.en) <= 26, H.wordCount(i.text.vi) + '/' + H.wordCount(i.text.en) + ' ' + i.text.vi));
  const all = items.map((i) => i.text.vi).join(' ');
  ['**Tuyến yên**', '**tuyến sinh dục**', '**tuyến trên thận**', '**adrenaline**', '**Tuyến tuỵ**', 'tuyến pha', '**insulin**', '**glucagon**', '**Tuyến giáp**', '**iodine**', '**TH**', '**bướu cổ**', '**Đái tháo đường**', '**tế bào đích**', 'không có ống dẫn'].forEach((x) => assert.ok(all.includes(x), x));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('goalkeeper: both times follow from the numbers of the question', () => {
  ['vi', 'en'].forEach((l) => {
    const n = H.numbersIn(Q['b8-hm-p4'].prompt[l]); assert.deepEqual(n, [1, 50, 0.25]);
    assert.deepEqual(H.numbersIn(H.right(Q['b8-hm-p4'], l)), [n[0] / n[1], n[0] / n[2]]);
    assert.deepEqual(H.numbersIn(Q['b8-hm-p4'].options[2].text[l]), [n[1], n[2]], 'the wrong option mistakes speeds for times');
  });
});
test('health lines: no blame, no doses, doctors decide', () => {
  ['vi', 'en'].forEach((l) => {
    const all = words(lesson, l);
    assert.doesNotMatch(all, l === 'vi' ? /\d+ (?:đơn vị|viên|liều)|tiêm insulin|vóc dáng|béo|gầy|không bao giờ khỏi/i : /\d+ (?:units|pills|doses)|inject|body shape|overweight|skinny/i);
    assert.match(words(S.why.blocks[6], l), l === 'vi' ? /không do ăn đồ ngọt và không phải lỗi của ai/ : /not caused by sweets and is nobody/);
    assert.match(Q['b8-hm-p6'].explain[l], l === 'vi' ? /đi khám/ : /check-up/);
  });
  assert.match(items[8].text.vi, /bác sĩ/); assert.match(items[10].text.vi, /một nguyên nhân/, 'iodine is one cause, not the only one');
});

/* ===== Figures ===== */
const attrs = (svg, re) => [...svg.matchAll(re)].map((m) => m[1]);
function box(part) {
  const p = [...part.matchAll(/<(path|circle)\b([^>]*)\/>/g)].flatMap((m) => {
    if (m[1] === 'circle') { const x = H.num(m[2], 'cx'), y = H.num(m[2], 'cy'), r = H.num(m[2], 'r'); return [[x - r, y - r], [x + r, y + r]]; }
    const n = H.attr(m[2], 'd').match(/-?[\d.]+/g).map(Number); return n.flatMap((v, i) => (i % 2 ? [] : [[v, n[i + 1]]]));
  }), x = p.map((v) => v[0]), y = p.map((v) => v[1]);
  return { l: Math.min(...x), r: Math.max(...x), t: Math.min(...y), b: Math.max(...y) };
}
test('anatomy: glands where the body has them', () => {
  const svg = D.glandsSvg(), g = (id) => box(svg.match(new RegExp('<g class="gland" data-gland="' + id + '"[^>]*>(.*?)</g>'))[1]);
  const brain = svg.match(/<ellipse class="brain"([^>]*)\/>/)[1];
  assert.ok(Math.abs(g('pituitary').t - H.num(brain, 'cy') - H.num(brain, 'ry')) <= 3, 'pituitary hangs under the brain');
  assert.ok(g('thyroid').t > 114 && g('thyroid').b < 142, 'thyroid in the neck');
  assert.equal(count(svg, /class="kidney"/g), 2);
  const st = box(svg.match(/<path [^>]*class="stomach"[^>]*\/>/)[0]), pa = g('pancreas');
  assert.ok(st.l < pa.r && st.r > pa.l && st.t < pa.b && st.b > pa.t); assert.ok(svg.indexOf('class="stomach"') > svg.indexOf('data-gland="pancreas"'), 'the stomach lies in front of the pancreas');
});
test('blood sugar: hormone stays in the vessel, the liver arrow points the right way, glucose counts follow', () => {
  ['high', 'low'].forEach((k) => {
    const g = D.glucoseSvg(k), v = g.match(/<rect class="vessel"([^>]*)\/>/)[1], top = H.num(v, 'y'), bot = top + H.num(v, 'height');
    const dots = attrs(g, /class="hormone-dot" cx="[\d.]+" cy="([\d.]+)"/g).map(Number); assert.ok(dots.length >= 4 && dots.every((y) => y > top && y < bot));
    const a = g.match(new RegExp('class="liver-' + (k === 'high' ? 'in' : 'out') + '"><path d="M[\\d.]+,([\\d.]+) L[\\d.]+,([\\d.]+)')); assert.ok(k === 'high' ? +a[2] < +a[1] : +a[2] > +a[1], k);
  });
  const n = (k) => count(D.glucoseSvg(k), /class="glucose"/g); assert.ok(n('low') < n('back') && n('back') < n('high'));
  assert.ok(count(D.glucoseSvg('back'), /hormone-dot/g) < 4, 'less hormone once glucose is back');
  assert.match(items[4].svg, />Insulin</); assert.match(items[4].svg, /liver-in/); assert.match(items[5].svg, />Glucagon</); assert.match(items[5].svg, /liver-out/);
  const scale = attrs(items[10].svg, /class="thyroid" transform="[^"]*scale\(([\d.]+)\)/g).map(Number); assert.ok(scale[1] > scale[0], 'the thyroid is bigger after a long lack of iodine');
});
test('question figures only ask; the heart-rate graph has no numbers and falls slowly', () => {
  const calm = Q['b8-hm-whatif-calm-reading'].figure.svg; assert.match(calm, />Adrenaline\? Nhịp tim\?</); assert.doesNotMatch(calm, /thấp|chậm|cao|nhanh|low|slow|high|fast/i);
  const a2 = Q['b8-hm-a2'].figure; ['vi', 'en'].forEach((l) => assert.doesNotMatch(H.svgWords(a2.svg, l) + a2.alt[l], /hormone|đưa|khắp|carr|everywhere/i));
  const svg = Q['b8-hm-apply-stage-adrenaline'].figure.svg; assert.doesNotMatch(svg.replace(/<[^>]*>/g, ' '), /\d/); assert.doesNotMatch(svg, /adrenaline|hormone|thần kinh|nerve/i);
  const n = svg.match(/class="hr-curve" d="([^"]+)"/)[1].match(/-?\d+(\.\d+)?/g).map(Number), ys = n.filter((_, i) => i % 2);
  assert.equal(ys[ys.length - 1], ys[0]); assert.ok(Math.min(...ys) < ys[0]); assert.ok(n[n.length - 2] - 228 >= 120);
});

/* ===== Widget ===== */
const OK = { compare: [2, 0, 3, 1], jobs: [0, 2, 2, 1, 1, 0], glands: [1, 0, 0, 2, 2, 1], glucose: [1, 1, 0, 0, 2, 2] }, KEYS = Object.keys(OK);
const TASK = { compare: 'predict', jobs: 'compare', glands: 'glands', glucose: 'glucose' };
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'view', g); return w; }
const done = (w) => Array.from(new Set(w.calls));
function states() {
  const out = [];
  KEYS.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = (after) => out.push({ g, after, svg: w.svg(), vi: nb(w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi')), en: nb(w.says('en') + ' | ' + H.svgWords(w.svg(), 'en')) });
    press(w, g + '-case', i); snap(false); press(w, g + '-pick', p); snap(true);
  }));
  return out;
}
const ST = states();
test('widget: right places, options differ, targets', () => {
  assert.deepEqual(Object.keys(G), KEYS);
  KEYS.forEach((g) => { assert.equal(G[g].task, TASK[g]); assert.deepEqual(Array.from(G[g].list, (c) => c.order.indexOf(c.result)), OK[g]); G[g].list.forEach((c) => { assert.equal(new Set(c.order).size, c.order.length); c.order.forEach((o) => assert.ok(G[g].labels[o], o)); }); });
  /* the sugar cases worked out again from the state of the blood */
  const WANT = { high: ['store', 'down'], low: ['release', 'up'], back: ['less'] }; G.glucose.list.forEach((c) => assert.ok(WANT[c.state].includes(c.result), c.id));
});
test('widget: nothing done and no result before the guess', () => {
  KEYS.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => {
      press(w, g + '-case', i); const svg = w.svg();
      assert.doesNotMatch(svg, /hormone-dot|liver-in|liver-out|data-on="(true|false)"|>[✓✗]</); assert.doesNotMatch(w.says('vi'), /Đúng\. /);
      if (g === 'glands') assert.equal(count(svg, /class="gland"[^>]*fill="#f59e0b"/g), 5, 'no gland highlighted'); else assert.match(svg, />\?</);
    });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task texts say completes them', () => {
  S.explore.tasks.forEach((t, i) => {
    const g = KEYS[i], need = G[g].need;
    assert.ok(t.text.vi.includes('đúng ngay lần đầu ' + need + ' câu')); assert.ok(t.text.en.includes(need + ' questions right on the first guess'));
    ['vi', 'en'].forEach((l) => assert.ok(t.text[l].includes('**' + find(H.mount(), 'view', g).text(l) + '**'), t.text[l]));
    const w = open(g); for (let k = 0; k < need - 1; k++) play(w, g, k, OK[g][k]);
    play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, need - 1, OK[g][need - 1]); assert.deepEqual(done(w), [TASK[g]]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  KEYS.forEach((g) => {
    const w = open(g), ok = OK[g], n = G[g].list[0].order.length, bad = (i) => (ok[i] + 1) % n;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
    assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), [TASK[g]]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  KEYS.forEach((g) => {
    const n = G[g].list[0].order.length, up = [...Array(n).keys()], down = up.slice().reverse();
    up.map((p) => [p]).concat([up, down]).forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [up, down].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    Object.keys(G[g].labels).forEach((k) => assert.ok(G[g].list.filter((c) => c.result === k).length < G[g].need, 'always ' + k));
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  KEYS.forEach((g) => assert.ok(most(OK[g], G[g].list[0].order.length) < G[g].need, g)); assert.equal(new Set(KEYS.map((g) => OK[g].join(''))).size, 4); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('compare'); const before = w.buttons();
  KEYS.forEach((g) => { press(w, 'view', g); G[g].list.forEach((c, i) => {
    play(w, g, i, OK[g][i]); const svg = w.svg();
    if (g === 'jobs') assert.deepEqual(attrs(svg, /data-on="(\w+)"/g), ['nerve', 'hormone'].map((r) => String(c.result === r || c.result === 'both')));
    if (g === 'glands') assert.deepEqual(attrs(svg, /data-gland="(\w+)" fill="#6d28d9"/g), [c.result]);
    if (g === 'glucose') { assert.equal(/liver-in/.test(svg), c.state === 'high'); assert.equal(/liver-out/.test(svg), c.state === 'low'); }
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  w = open('jobs', (s) => s.replace('lock[id] = true;', '')); OK.jobs.forEach((_, i) => { press(w, 'jobs-case', i); [0, 1, 2].forEach((p) => press(w, 'jobs-pick', p)); }); assert.ok(w.calls.length);
});
test('widget: the answers of later questions never show', () => {
  ST.forEach((s) => assert.doesNotMatch(s.vi + s.en, /insulin|glucagon|tiêu hoá|digestive|chiều cao|taller|chỗ nhận|thụ thể|receptor|vài phút|minutes/i));
  ST.filter((s) => s.g !== 'glucose').forEach((s) => assert.doesNotMatch(s.vi + s.en, /cơ có sẵn glucose|fuel/i));
});

/* These names are the same word in both languages; capitals keep their length and tell the shared rule so. */
const same = (svg) => svg.replace(/>(glucose|Hormone|Insulin|Glucagon|Adrenaline)</g, (m) => m.toUpperCase());
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); H.allSvgs(S).forEach((f) => H.checkRule91Svg(same(f[1]), f[0])); ST.forEach((s, i) => H.checkRule91Svg(same(s.svg), 'widget state ' + s.g + i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'b8-hm-c1': 1, 'b8-hm-c2': 1, 'b8-hm-p1': 1, 'b8-hm-p2': 1, 'b8-hm-whatif-calm-reading': 0, 'b8-hm-p3': 1, 'b8-hm-p4': 1, 'b8-hm-p5': 1, 'b8-hm-p6': 0,
    'b8-hm-a1': 1, 'b8-hm-a2': 1, 'b8-hm-a3': 0, 'b8-hm-a4': 0, 'b8-hm-apply-stage-adrenaline': 0 });
  H.checkBalance(lesson);
  /* p3: "Insulin" is a word of the lesson; the pupil has to choose it from data */
  H.checkSeenBefore(lesson, ST, 'b8-hm-p4', null, /b8-hm-p3: "insulin" already in/);
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id);
  })));
  const wrong = (id) => Q[id].options.filter((o) => !o.correct).map((o) => o.feedback.vi + o.feedback.en).join();
  assert.doesNotMatch(wrong('b8-hm-c2'), /nhận ra|recognis/i); assert.doesNotMatch(wrong('b8-hm-p2'), /năng lượng|energy/i); assert.doesNotMatch(wrong('b8-hm-apply-stage-adrenaline'), /adrenaline/i);
});
test('a no-break space between a number and its unit in Vietnamese', () => {
  const src = JSON.stringify(raw, (k, v) => (k === 'svg' || k === 'videos' || k === 'en' ? undefined : v)), hit = src.match(/.{0,20}\d (m|giây)(?![a-zà-ỹ])/u); assert.equal(hit && hit[0], null);
});

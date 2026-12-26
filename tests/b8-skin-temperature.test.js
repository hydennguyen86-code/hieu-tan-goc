'use strict';
/* b8-skin-temperature v6: facts and safety lines, drawings, the answers of the four games typed again here, the lab played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'b8-skin-temperature';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps, blocks = S.why.blocks;
const M = KL.widgets['b8-skin-temperature/thermo-lab'].model;
const chains = blocks.filter((b) => b.type === 'chain'), items = chains.flatMap((c) => c.items);
const compare = blocks.find((b) => b.id === 'b8-st-hot-cold-compare');
const flat = (s) => s.replace(/\u00a0/g, ' ');
const right = H.right, svgWords = H.svgWords;
function count(svg, re) { return (svg.match(re) || []).length; }
function labels(svg) { return Array.from(svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)).map(function (m) { return m[1]; }); }

test('schema, version, ids, links, block order', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 6); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 4);
  assert.deepEqual(blocks.map((b) => (b.question ? b.question.id : b.id || b.kind || b.type)),
    ['chain', 'b8-st-c1', 'chain', 'b8-st-hot-cold-compare', 'myth', 'b8-st-c2', 'b8-st-c3-model', 'chain', 'tip', 'tip']);
  assert.deepEqual(S.practice.questions.map((q) => q.id), ['b8-st-p1', 'b8-st-p2', 'b8-st-p3', 'b8-st-p7-humid', 'b8-st-p4', 'b8-st-p5', 'b8-st-p6']);
  assert.deepEqual(S.apply.questions.map((q) => q.id), ['b8-st-a1', 'b8-st-a2', 'b8-st-a3', 'b8-st-a5-fan', 'b8-st-a4']);
  assert.equal(Q['b8-st-p7-humid'].kind, 'what-if'); assert.equal(S.explore.widget, 'b8-skin-temperature/thermo-lab');
  assert.deepEqual(Q['b8-st-p1'].items.map((i) => i.text.en), ['Epidermis', 'Dermis', 'Subcutaneous fat']);
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['predict', true], ['thermo', true], ['layers', true], ['care', true]]);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['skin-layers', 'normal-temp', 'hot-response', 'cold-response', 'clean-skin']); assert.equal(lesson.videos.length, 4);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['b8-nerves-senses']);
});
test('hook: an everyday guess; neither words nor picture say how skin does it or what the inside reads', () => {
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    const seen = [S.hook.scenario[l], S.hook.prompt[l], S.hook.figure.alt[l], svgWords(S.hook.figure.svg, l)].join(' ');
    assert.doesNotMatch(seen, /\bda\b|skin|mạch|vessel|mồ hôi|sweat|37/i);
    assert.doesNotMatch(S.hook.reveal[l], /mạch|vessel|mồ hôi|sweat|thần kinh|nerv|não|brain/i, 'left for the games and for a2');
  });
});
test('learning part: one idea and one own picture a line; what the curriculum needs is there', () => {
  assert.deepEqual(chains.map((c) => c.items.length), [4, 4, 3]); assert.equal(new Set(items.map((i) => i.svg)).size, 11);
  items.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24 && H.wordCount(i.text.en) <= 26, H.wordCount(i.text.vi) + '/' + H.wordCount(i.text.en) + ' ' + i.text.vi));
  const all = items.map((i) => i.text.vi).join(' ');
  ['**bảo vệ**', '**điều hoà thân nhiệt**', '**nhận biết kích thích**', '**bài tiết**', '**Biểu bì**', '**Lớp bì**', '**Lớp mỡ dưới da**', '**thụ quan**', '**dãn ra**', '**đổ mồ hôi**', '**co lại**', '**nổi da gà**', '**run**', '**Không tự nặn mụn**', 'ô tô đóng kín', 'Không đốt than trong phòng kín', 'khí CO'].forEach((x) => assert.ok(all.includes(x), x));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('heatstroke and burns: right action in the question, the boxes, the key point and the cards', () => {
  ['vi', 'en'].forEach((l) => {
    const vi = l === 'vi', a1 = Q['b8-st-a1'], tips = blocks.filter((b) => b.kind === 'tip').map((b) => b.text[l]), card = (id) => S.review.cards.find((c) => c.id === id).back[l];
    assert.match(a1.prompt[l], vi ? /nóng ran, nói lẫn, đi loạng choạng/ : /burning hot, talks nonsense and staggers/);
    assert.match(right(a1, l), vi ? /Gọi ngay người lớn.*115.*làm mát/ : /Get an adult.*115.*cooling/); assert.match(a1.options[0].feedback[l], vi ? /sặc/ : /choke/);
    [a1.explain[l], tips[0], card('normal-temp')].forEach((t) => {
      [vi ? /rất nóng kèm/ : /[Vv]ery hot plus/, vi ? /lẫn/ : /confusion/, vi ? /co giật/ : /\bfit\b/, vi ? /ngất/ : /faint/, /115/, vi ? /[Kk]hông cho người lơ mơ/ : /[Nn]o drinks|Never give drinks/].forEach((re) => assert.match(t, re));
    });
    [tips[1], Q['b8-st-p6'].explain[l], card('clean-skin')].forEach((t) => {
      [/\b20\b/, vi ? /người lớn/ : /adult/, vi ? /[Kk]hông (?:chườm )?đá/ : /[Nn]o ice/, vi ? /không (?:bôi )?kem đánh răng/ : /no toothpaste/].forEach((re) => assert.match(t, re));
    });
    assert.match(S.summary.keyPoints[3].text[l], /115/);
  });
  const c = (id) => M.CARE.find((x) => x.id === id).why;
  assert.match(c('bite').vi, /khám ngay hôm đó/); assert.match(c('bite').en, /that same day/); assert.match(c('grit').vi, /Người lớn.*đi khám sớm/); assert.match(M.HEATS.find((x) => x.id === 'fire').why.vi, /người lớn trông lửa/);
});
test('bacteria picture: 20 germs, more killed on clean skin, no percentages anywhere', () => {
  const n = (s, c) => count(M.draw.careSvg(s), new RegExp('class="germ-' + c + '"', 'g')) - 1;   // minus the one in the key
  assert.ok(n('clean', 'killed') > n('dirty', 'killed')); assert.equal(n('clean', 'killed') + n('clean', 'alive'), 20);
  assert.doesNotMatch(JSON.stringify(S, (k, v) => (k === 'svg' ? svgWords(v, 'vi') : v)), /85|(?<!\d)5 ?%|phần trăm|percent/);
});

/* ===== Drawings ===== */
/** The hair muscle runs from the hair root to the top of the dermis on the side the hair leans to. */
function hairOk(svg) {
  var h = svg.match(/<path d="M([\d.]+),([\d.]+)[^"]*?([\d.]+),([\d.]+)"[^>]*class="hair"/).slice(1).map(Number);
  var m = svg.match(/<path d="M([\d.]+),([\d.]+)[^"]*?([\d.]+),([\d.]+)"[^>]*class="hair-muscle"/).slice(1).map(Number);
  assert.ok(Math.abs(m[0] - h[0]) < 10 && m[1] < h[1] && m[3] < m[1] && m[2] > m[0], 'muscle ' + m + ' hair ' + h);
}
test('hot | cold picture: same parts at the same height in both columns, drawn the right way round', function () {
  var svg = compare.svg, cols = svg.split('<g class="col" data-env=').slice(1);
  assert.equal(cols.length, 2);
  var hot = cols[0], cold = cols[1];
  assert.match(hot, /^"hot"/); assert.match(cold, /^"cold"/);
  function capW(c) { return +/stroke-width="([\d.]+)"[^>]*class="capillary"/.exec(c)[1]; }
  assert.ok(capW(hot) > capW(cold) * 2, 'hot capillary drawn much wider');
  assert.match(hot, /class="capillary" data-state="dilated"/); assert.match(cold, /class="capillary" data-state="constricted"/);
  assert.match(hot, /class="hair" data-state="relaxed"/); assert.match(cold, /class="hair" data-state="upright"/);
  assert.equal(count(cold, /class="goosebump"/g), 1); assert.equal(count(hot, /class="goosebump"/g), 0);
  assert.equal(count(hot, /class="sweat-drop"/g), 3); assert.equal(count(cold, /class="sweat-drop"/g), 0);
  assert.equal(count(hot, /class="heat-out"/g), 3); assert.equal(count(cold, /class="heat-out"/g), 1);
  function ys(c) { return [/d="M[\d.]+,(\d+)[^"]*"[^>]*class="capillary"/.exec(c)[1], /<circle class="gland" cx="[\d.]+" cy="([\d.]+)"/.exec(c)[1], /<ellipse cx="[\d.]+" cy="([\d.]+)"/.exec(c)[1]]; }
  assert.deepEqual(ys(hot), ys(cold));
  [hot, cold, M.draw.thermoSvg('hot'), M.draw.thermoSvg('cold'), M.draw.thermoSvg(null)].forEach(hairOk);
  assert.throws(function () { hairOk(hot.replace(/(<path d="M)([\d.]+)(,[\d.]+[^"]*"[^>]*class="hair-muscle")/, function (_, a, x, z) { return a + (Number(x) - 60) + z; })); }, 'negative: a floating muscle');
  var t = labels(svg);
  ['Nóng 38 °C', 'Hot, 38 °C', 'Lạnh 10 °C', 'Cold, 10 °C', 'Mạch dãn,', 'đổ mồ hôi', 'Wide vessels,', 'sweating', 'Mạch co,', 'nổi da gà', 'Narrow vessels,', 'goosebumps',
    'Toả nhiệt', 'More heat out', 'Giữ nhiệt', 'Save heat'].forEach(function (l) { assert.ok(t.includes(l), 'label ' + l); });
});

test('dry | damp picture: both 33 °C, the same sweat, only the vapour in the air differs', function () {
  var d = Q['b8-st-p7-humid'].figure.svg.split('<g class="day" data-air=').slice(1), dry = d[0], damp = d[1];
  assert.match(dry, /^"dry"/); assert.match(damp, /^"damp"/);
  assert.ok(/>33 °C</.test(dry) && />33 °C</.test(damp));
  assert.equal(count(dry, /class="vapour"/g), 3); assert.ok(count(damp, /class="vapour"/g) >= 20);
  assert.equal(count(dry, /class="sweat-drop"/g), 4); assert.equal(count(damp, /class="sweat-drop"/g), 4);
  assert.equal(count(dry + damp, /class="evap"/g), 0);
});

test('fan, two hands and sweat-gland pictures show the set-up and the question mark only', function () {
  var fan = Q['b8-st-a5-fan'].figure.svg;
  assert.equal(count(fan, /class="wind"/g), 3); assert.equal(count(fan, /class="blade"/g), 3);
  assert.equal(count(fan, /class="(?:sweat-drop|vapour-cloud|heat-out)"/g), 0);
  ['Phòng trống, quạt đang chạy', 'Empty room, fan running', '?'].forEach(function (l) { assert.ok(labels(fan).includes(l), l); });
  var h = Q['b8-st-c3-model'].figure.svg.split('<g class="hand" data-hand=').slice(1), open = h[0], wrapped = h[1];
  assert.match(open, /^"open"/); assert.match(wrapped, /^"wrapped"/);
  assert.match(open, /Tay 1/); assert.match(wrapped, /Tay 2/);
  [open, wrapped].forEach(function (x) { assert.match(x, />37 °C</); assert.equal(count(x, /class="sweat-drop"/g), 5, 'same water on both hands'); });
  assert.equal(count(open, /class="wrap"/g), 0); assert.equal(count(wrapped, /class="wrap"/g), 1);
  var glands = Q['b8-st-a2'].figure.svg;
  assert.equal(count(glands, /class="gland"/g), 3); assert.ok(labels(glands).includes('?'));
});


/* ===== Widget ===== */
const OK = { vein: [0, 1, 1, 2, 2, 0], heat: [2, 0, 0, 1, 1, 2], layer: [1, 2, 2, 0, 0, 1], care: [1, 0, 0, 2, 2, 1] }, GAMES = Object.keys(OK);
const LIST = { vein: M.VEIN, heat: M.HEATS, layer: M.LAYER_G, care: M.CARE }, TASK = { vein: 'predict', heat: 'thermo', layer: 'layers', care: 'care' };
const ANSWER = {
  vein: { foot: 'wide', ice: 'narrow', read: 'same', stove: 'wide', nose: 'narrow', quilt: 'wide' },
  heat: { wind: 'fast', fire: 'gain', bag: 'slow', rain: 'fast', curl: 'slow', wall: 'gain' },
  layer: { guitar: 'epidermis', needle: 'fat', hair: 'dermis', shower: 'epidermis', coin: 'dermis', store: 'fat' },
  care: { toes: 'do', blister: 'dont', grit: 'adult', crack: 'do', socks: 'dont', bite: 'adult' }
};
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));
function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = (seen) => out.push({ g, i, seen, svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, g + '-case', i); snap(false); press(w, g + '-pick', p); snap(true);
  }));
  return out;
}
test('model: old pure functions stay', () => {
  assert.deepEqual([...M.layerOrder()], ['epidermis', 'dermis', 'fat']); assert.equal(M.thermoState('hot').capillaries, 'dilated'); assert.equal(M.thermoState('cold').shiver, true);
  assert.ok(M.cleanliness('clean').bacteriaKilledPct > M.cleanliness('dirty').bacteriaKilledPct);
});
test('widget: right answers and their places', () => {
  GAMES.forEach((g) => {
    LIST[g].forEach((c) => { assert.equal(c.result, ANSWER[g][c.id], c.id); assert.equal(new Set(c.order).size, 3); });
    assert.deepEqual(Array.from(LIST[g], (c) => c.order.indexOf(c.result)), OK[g]);
  });
});
test('widget: the drawing agrees with the answer and shows nothing before the guess', () => {
  const width = (s) => +/stroke-width="([\d.]+)"[^>]*class="flow"/.exec(s)[1], usual = width(states()[0].svg);
  states().forEach((s) => {
    const c = LIST[s.g][s.i], arrows = [...s.svg.matchAll(/<g class="heat"><path d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)/g)].map((m) => m.slice(1).map(Number));
    assert.equal(/>\?</.test(s.svg), !s.seen, c.id);
    if (!s.seen) { assert.equal(arrows.length, 0, c.id); assert.equal(count(s.svg, /class="germ"/g), 0); }
    if (s.g === 'vein') {
      if (!s.seen) { assert.equal(width(s.svg), usual); return; }
      assert.equal(Math.sign(width(s.svg) - usual), { wide: 1, narrow: -1, same: 0 }[c.result], c.id); assert.equal(arrows.length, { wide: 5, same: 2, narrow: 1 }[c.result]);
      arrows.forEach((a) => assert.ok(a[3] < a[1] && a[1] < 116, 'up and out of the skin'));
    }
    if (s.g === 'heat' && s.seen) {
      assert.equal(arrows.length, { fast: 4, slow: 1, gain: 3 }[c.result], c.id);
      arrows.forEach((a) => (c.result === 'gain' ? assert.ok(a[0] > 200 && a[2] < a[0] && a[2] > 168, 'from the hot thing to the person') : assert.ok(a[2] < a[0] && a[0] < 104, 'away from the person')));
    }
    if (s.g === 'layer') { const on = [...s.svg.matchAll(/data-layer="(\w+)"[^>]*stroke="#0284c7"/g)].map((m) => m[1]); assert.deepEqual(on, s.seen ? [c.result] : []); }
    if (s.g === 'care' && s.seen) {
      const inside = [...s.svg.matchAll(/class="germ" cx="[\d.]+" cy="([\d.]+)"/g)].filter((m) => +m[1] > 118).length;
      assert.equal(inside > 0, c.result !== 'do', c.id);
    }
  });
});
test('widget: nothing done before the guess; doing what the task texts say completes them', () => {
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /đúng ngay lần đầu 4 câu/); assert.match(t.text.en, /4 cases right on the first guess/); ['vi', 'en'].forEach((l) => assert.ok(t.text[l].includes('**' + find(H.mount(), 'mode', GAMES[i]).text(l) + '**'))); });
  GAMES.forEach((g) => {
    const w = open(g);
    LIST[g].forEach((_, i) => press(w, g + '-case', i)); assert.deepEqual(w.calls, []);
    [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, 3, OK[g][3]); assert.deepEqual(done(w), [TASK[g]]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
    assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), [TASK[g]]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((order) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); order.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    Array.from(new Set(LIST[g].flatMap((c) => Array.from(c.order)))).forEach((k) => { const w = open(g); LIST[g].forEach((c, i) => { if (c.order.includes(k)) play(w, g, i, c.order.indexOf(k)); }); assert.deepEqual(w.calls, [], g + ' always ' + k); });
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < M.NEED, g)); assert.equal(new Set(GAMES.map((g) => OK[g].join(''))).size, 4); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: buttons are made once and named in both languages; negative: a file that never locks', () => {
  let w = open('vein'); const before = w.buttons();
  GAMES.forEach((g) => { press(w, 'mode', g); OK[g].forEach((p, i) => play(w, g, i, p)); });
  w.buttons().forEach((b, i) => { assert.equal(b, before[i]); assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); assert.match(b.parentNode.getAttribute('aria-label'), /.+ \/ .+/); });
  assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  w = open('vein', (s) => s.replace('lock[id] = true;', '')); OK.vein.forEach((_, i) => { press(w, 'vein-case', i); [0, 1, 2].forEach((p) => press(w, 'vein-pick', p)); }); assert.ok(w.calls.length);
});


test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); H.allSvgs(S).filter((f) => !/<image/.test(f[1])).forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s) => H.checkRule91Svg(s.svg, 'widget ' + s.g + ' ' + s.i));
});

/* ===== Words ===== */
test('right places, balance, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'b8-st-c1': 1, 'b8-st-c2': 1, 'b8-st-c3-model': 0, 'b8-st-p2': 0, 'b8-st-p3': 1, 'b8-st-p7-humid': 0, 'b8-st-p4': 0, 'b8-st-p5': 0, 'b8-st-p6': 0,
    'b8-st-a1': 1, 'b8-st-a2': 0, 'b8-st-a3': 1, 'b8-st-a5-fan': 0, 'b8-st-a4': 0 });
  H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'b8-st-p4', undefined, /^vi b8-st-p3 prints its own answer$/);   // p3 names all three reactions and asks which one makes heat
});
test('facts that later questions ask for are not said before them', () => {
  const st = states(), text = (l, upTo) => {
    const out = [st.map((s) => s[l]).join(' | '), ...lesson.terms.map((t) => t[l] + ' ' + t.note[l]).filter(() => /-(p|a)\d/.test(upTo))];   // the word list stands in the summary, before practice
    for (const p of [S.hook, S.explore.intro, ...blocks.map((b) => b.question || b), S.summary, ...S.practice.questions, ...S.apply.questions]) { if (p.id === upTo) break; out.push(JSON.stringify(p, (k, v) => (k === 'svg' ? svgWords(v, l) : k === (l === 'vi' ? 'en' : 'vi') ? undefined : v))); }
    return out.join(' | ');
  };
  const NO = {
    'b8-st-c1': { vi: /lớp bì[^.;|"]*mạch máu|biểu bì[^.;|"]*không có mạch/i, en: /dermis[^.;|"]*vessel|epidermis[^.;|"]*no (blood )?vessel/i },
    'b8-st-p1': { vi: /biểu bì, (?:lớp )?bì|từ ngoài vào trong/i, en: /epidermis, dermis|from outside in/i },
    'b8-st-p2': { vi: /ửng đỏ|hồng lên/i, en: /flush|rosy/i },
    'b8-st-p3': { vi: /run[^.;|"]*(sinh|tạo)[^.;|"]*nhiệt/i, en: /shiver[^.;|"]*(make|generat|produc)[^.;|"]*heat/i },
    'b8-st-p7-humid': { vi: /nồm|oi bức|nhiều hơi nước/i, en: /humid|stuffy|damp air/i },
    'b8-st-p4': { vi: /gót chân[^.;|"]*(dày|đệm)|đệm (lực|va)/i, en: /heel[^.;|"]*(thick|cushion)/i },
    'b8-st-a2': { vi: /lệnh từ não|não gửi|do hệ thần kinh/i, en: /from the brain|the brain sends|led by nerves/i },
    'b8-st-a5-fan': { vi: /quạt[^.;|"]*không khí/i, en: /\bfan\b[^.;|"]*\bair\b/i }
  };
  Object.keys(NO).forEach((id) => ['vi', 'en'].forEach((l) => { const seen = text(l, id); assert.doesNotMatch(seen, NO[id][l], id + ' ' + l + ' ' + (seen.match(NO[id][l]) || [''])[0]); }));
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id);
    else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(right(Q[id], l))), id);
  })));
  const wrong = (id) => Q[id].options.filter((o) => !o.correct).map((o) => o.feedback.vi + ' ' + o.feedback.en).join(' ');
  assert.doesNotMatch(wrong('b8-st-p7-humid') + wrong('b8-st-c2'), /bay hơi|evaporat/i); assert.doesNotMatch(wrong('b8-st-a2'), /lệnh|não|order|brain/i); assert.doesNotMatch(wrong('b8-st-a5-fan'), /không giảm|does not drop|32/);
  assert.doesNotMatch(Q['b8-st-p1'].wrongFeedback.vi + Q['b8-st-p1'].wrongFeedback.en, /biểu bì|lớp bì|epidermis|dermis/i);
});

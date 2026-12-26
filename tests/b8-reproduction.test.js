'use strict';
/* b8-reproduction v4: right places and limits, calm textbook-level wording, body safety complete, the pictures read back from the SVG,
 * four guess-first games played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'b8-reproduction';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const nb = (s) => s.replace(/\u00a0/g, ' ');
const raw = H.readLesson(), lesson = JSON.parse(nb(JSON.stringify(raw))), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets['b8-reproduction/life-cycle-lab'].model, D = M.draw, G = M.GAMES;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), items = chains.flatMap((c) => c.items), boxes = S.why.blocks.filter((b) => b.type === 'callout');
const words = (o, l) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, l) : k === (l === 'vi' ? 'en' : 'vi') ? undefined : v));
const both = (f) => ['vi', 'en'].forEach(f);

test('schema, version, ids, blocks', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 4); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 4);
  assert.deepEqual(S.practice.questions.map((q) => q.id), ['b8-rp-p1', 'b8-rp-p2', 'b8-rp-p3', 'b8-rp-p4', 'b8-rp-p5', 'b8-rp-p6']);
  assert.deepEqual(S.apply.questions.map((q) => q.id), ['b8-rp-a1', 'b8-rp-a2', 'b8-rp-a3', 'b8-rp-a4']);
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['organs', true], ['fert', true], ['implant', true], ['cycle', true]]);
  assert.deepEqual(S.why.blocks.map((b) => b.kind || b.type), ['text', 'chain', 'check', 'chain', 'chain', 'warning', 'warning', 'check']);
  assert.equal(lesson.videos.length, 4); assert.equal(S.review.cards.length, 5);
  assert.equal(Q['b8-rp-p3'].kind, 'find-error'); assert.equal(Q['b8-rp-p5'].kind, 'what-if'); assert.equal(Q['b8-rp-a2'].kind, 'connect');
  assert.deepEqual(Q['b8-rp-a3'].options.map((o) => !!o.correct), [true, true, true, false]);
  assert.deepEqual(Q['b8-rp-p1'].items.map((i) => i.bucket), ['male', 'female', 'male', 'female', 'female', 'male']);
});
test('model: organs, stages, places and cycle outcomes of the first versions', () => {
  const ids = (sex) => M.organRoles(sex).map((o) => o.id);
  assert.ok(ids('male').includes('testes') && ids('female').includes('ovaries') && ids('female').includes('uterus'));
  assert.deepEqual(Array.from(M.stages()), ['ovulation', 'fertilization', 'cleavage', 'implantation']);
  ['ovary', 'oviduct', 'oviduct', 'uterus'].forEach((w, i) => { assert.equal(M.stageInfo(M.stages()[i]).where, w); assert.equal(G.fert.list[i].result, w, 'the game agrees with the model'); });
  assert.equal(M.cycleOutcome(false).menstruation, true); assert.equal(M.cycleOutcome(true).menstruation, false);
});
test('hook: an everyday guess before any lesson word', () => both((l) => {
  const before = words([S.hook.scenario, S.hook.prompt, S.hook.figure, S.hook.options], l);
  assert.doesNotMatch(before, /thụ tinh|thụ thai|hợp tử|tinh trùng|trứng|fertili|implant|zygote|sperm|egg/i); assert.match(H.svgWords(S.hook.figure.svg, l), /\?/);
  assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); assert.doesNotMatch(S.hook.reveal[l], /ống dẫn trứng|tử cung|oviduct|uterus/i, 'the places stay open for the games');
}));
test('learning part: short lines, each its own picture, nothing of the curriculum lost', () => {
  assert.deepEqual(chains.map((c) => c.items.length), [4, 4, 5]); assert.equal(new Set(items.map((i) => i.svg)).size, 13);
  items.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24 && H.wordCount(i.text.en) <= 26, i.text.vi));
  const all = items.map((i) => i.text.vi).join(' ');
  ['**tinh hoàn**', 'trong bìu', '**mào tinh**', '**ống dẫn tinh**', '**buồng trứng**', '**rụng trứng**', '**Ống dẫn trứng**', '**tử cung**', '**hợp tử**', '**thụ tinh**', '**phôi**', '**thụ thai**', '**nhau thai**', '**progesterone**', '**kinh nguyệt**',
    'chuyện bình thường', 'bác sĩ', 'tránh mang thai sớm', 'bệnh lây qua đường sinh dục', 'Giữ vệ sinh'].forEach((x) => assert.ok(all.includes(x), x));
  assert.match(S.why.blocks[0].text.vi, /thời điểm khác nhau, điều đó bình thường/);
  boxes.forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  both((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('body safety complete: own body, no secrets, not your fault, say no, leave, trusted adult, 111', () => {
  const card = S.review.cards.find((c) => c.id === 'rp-teen-care').back, box = { vi: boxes.map((b) => b.text.vi).join(' '), en: boxes.map((b) => b.text.en).join(' ') };
  [/Cơ thể của con là của con/, /nói không/, /rời đi/, /kể ngay/, /tin cậy/].forEach((re) => assert.match(box.vi, re));
  [/Your body belongs to you/, /say no/i, /leave/, /at once/, /you trust/].forEach((re) => assert.match(box.en, re));
  [box, card].forEach((t) => {
    [/vùng kín/, /bí mật/, /không phải lỗi của con/, /người lớn/, /111/].forEach((re) => assert.match(t.vi, re));
    [/private parts/, /secret/, /not your fault/, /adult/, /111/].forEach((re) => assert.match(t.en, re));
  });
  assert.match(card.vi, /bác sĩ khám thì có người lớn con tin cậy ở bên/);
});
test('tone and level: the lesson says "con", no blame, no scare, nothing about sexual activity', () => {
  const all = words([S, G], 'vi') + words([S, G], 'en');
  assert.doesNotMatch(all, /(?<![\p{L}])[Ee]m (?!bé)/u, '"em" only in "em bé"');
  assert.doesNotMatch(all, /quan hệ tình dục|dương vật|âm đạo|phóng tinh|intercourse|penis|vagina|ejacul|SGK|sách giáo khoa/i);
  assert.match(Q['b8-rp-p5'].explain.vi, /không phải lỗi của ai/); assert.match(Q['b8-rp-a1'].explain.vi, /không bị chê trách/);
});

/* Progesterone rises after ovulation; only about two weeks later, without a pregnancy, does it fall. */
const hormoneErrors = (list) => list.filter((t) => /(progesterone|hormone)[^.]*(giảm|tụt)|(progesterone|hormone)[^.]*\b(falls?|falling|drops?|dropped|low)\b|(falling|dropping) (progesterone|hormone)/i.test(t) && !/hai tuần|two weeks/i.test(t));
test('progesterone: rises after ovulation, falls about two weeks later without a pregnancy; the picture agrees', () => {
  const out = [], each = (v, pre) => (function walk(o) { if (!o || typeof o !== 'object') return; both((l) => { if (typeof o[l] === 'string') out.push((pre ? pre[l] + ' ' : '') + o[l]); }); Object.keys(o).forEach((k) => k !== 'svg' && walk(o[k])); })(v);
  Object.keys(Q).forEach((id) => each(Q[id], Q[id].prompt)); each([lesson.terms, S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary, S.review, G.cycle.list]);
  assert.deepEqual(hormoneErrors(out), []); assert.equal(hormoneErrors(['Khi trứng không thụ tinh, progesterone giảm khiến niêm mạc bong ra.', 'After ovulation progesterone falls.']).length, 2, 'negative');
  assert.match(items[9].text.vi, /Rụng trứng xong.*progesterone.* tăng/); assert.match(items[9].text.en, /After ovulation.*progesterone.* rises/);
  const nums = (svg) => svg.match(/<path d="([^"]+)"[^>]*class="lining"/)[1].match(/-?[\d.]+|[A-Z]/g);
  const last = (svg) => { const n = nums(svg), i = n.lastIndexOf('V'); return +n[i - 1]; };   // height at the right end, just before the line goes down to the base
  const shed = items[10].svg, keep = items[9].svg;
assert.ok(last(shed) >= 150 && last(keep) < 96, 'thin at the end without a pregnancy, still thicker than at ovulation (96) with one'); assert.match(shed, /310,84 330,88/, 'thick for a while after ovulation');
});

/* ===== Figures ===== */
test('pictures: organs in their places, thickness of the lining, dividing cells, cycle bars', () => {
  const part = (svg, id) => svg.match(new RegExp('<g class="organ" data-organ="' + id + '"[^>]*>(.*?)</g>', 's'))[1], f = D.femaleSvg(null), m = D.maleSvg(null);
  assert.deepEqual([...f.matchAll(/data-organ="(\w+)"/g)].map((x) => x[1]).sort(), ['ovary', 'oviduct', 'uterus']);
  assert.ok(H.num(part(f, 'ovary'), 'cy') < 196 && H.num(part(f, 'ovary'), 'cx') < 146, 'the ovary lies beside the uterus');
  assert.ok(H.num(part(m, 'prostate'), 'cy') < H.num(part(m, 'testes'), 'cy'), 'the prostate lies above the testis');
  const lining = (svg) => [...svg.matchAll(/<rect class="lining"([^>]*)\/>/g)].map((x) => H.num(x[1], 'height'));
  G.cycle.list.forEach((c) => {
    assert.equal(lining(G.cycle.draw(c, false)).length, 1, 'only today before the guess');
    const [now, later] = lining(G.cycle.draw(c, true)); assert.equal(now < 20, c.now === 'thin', c.id);
    assert.ok({ grow: later > now, stay: later === now && now > 20, shed: later < now }[c.result], c.id);
  });
  const bars = [...items[11].svg.matchAll(/class="cycle-bar"[^>]* width="(\d+)"/g)].map((x) => +x[1]); assert.equal(new Set(bars).size, 3);
  assert.doesNotMatch(items[11].svg.replace(/<[^>]*>/g, ' '), /\d/);
  const a2 = Q['b8-rp-a2'].figure; both((l) => assert.match(H.svgWords(a2.svg, l), /\?/)); assert.equal(H.attr(a2.svg.match(/<circle[^>]*class="o2"[^>]*>/)[0], 'class'), 'o2');
  [...a2.svg.matchAll(/<circle([^>]*)class="o2"/g)].forEach((x) => assert.ok(H.num(x[1], 'cx') < 194, 'oxygen drawn only on the mother’s side'));
});

/* ===== Widget ===== */
const OK = { organs: [0, 2, 2, 1, 1, 0], fert: [2, 0, 3, 1], implant: [1, 0, 0, 2, 2, 1], cycle: [1, 1, 0, 0, 2, 2] }, KEYS = Object.keys(OK);
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'view', g); return w; }
const done = (w) => Array.from(new Set(w.calls));
const ST = KEYS.flatMap((g) => OK[g].flatMap((p, i) => {
  const w = open(g), snap = () => ({ g, i, svg: w.svg(), vi: nb(w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi')), en: nb(w.says('en') + ' | ' + H.svgWords(w.svg(), 'en')) });
  press(w, g + '-case', i); const a = snap(); press(w, g + '-pick', p); return [a, snap()];
}));
test('widget: right places, options differ, one task for each game', () => {
  assert.deepEqual(Object.keys(G), KEYS);
  KEYS.forEach((g) => { assert.equal(G[g].task, g); assert.deepEqual(Array.from(G[g].list, (c) => c.order.indexOf(c.result)), OK[g]); G[g].list.forEach((c) => { assert.equal(new Set(c.order).size, c.order.length); c.order.forEach((o) => assert.ok(G[g].labels[o], o)); }); });
});
test('widget: nothing done and no result before the guess', () => KEYS.forEach((g) => {
  const w = open(g);
  OK[g].forEach((_, i) => {
    press(w, g + '-case', i); const svg = w.svg(); assert.doesNotMatch(svg, /data-on=|to-place/); assert.doesNotMatch(w.says('vi'), /Đúng\. /);
    if (g !== 'organs') assert.match(svg, />\?</, g + i);
    assert.equal((svg.match(/<svg/g) || []).length, 1, 'no frame inside the frame');
  });
  assert.deepEqual(w.calls, []);
}));
test('widget: doing what the task texts say completes them', () => S.explore.tasks.forEach((t, i) => {
  const g = KEYS[i], need = G[g].need;
  assert.ok(t.text.vi.includes('đúng ngay lần đầu ' + need + ' câu')); assert.ok(t.text.en.includes(need + ' questions right on the first guess'));
  both((l) => assert.ok(t.text[l].includes('**' + find(H.mount(), 'view', g).text(l) + '**'), t.text[l]));
  const w = open(g); for (let k = 0; k < need - 1; k++) play(w, g, k, OK[g][k]);
  play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
  play(w, g, need - 1, OK[g][need - 1]); assert.deepEqual(done(w), [g]);
}));
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => KEYS.forEach((g) => {
  const w = open(g), ok = OK[g], n = G[g].list[0].order.length, bad = (i) => (ok[i] + 1) % n;
  play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
  play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
  const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
  assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
  ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), [g]);
}));
test('widget: pressing without thinking finishes nothing', () => KEYS.forEach((g) => {
  const n = G[g].list[0].order.length, up = [...Array(n).keys()], down = up.slice().reverse();
  up.map((p) => [p]).concat([up, down]).forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
  [up, down].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
  Object.keys(G[g].labels).forEach((k) => assert.ok(G[g].list.filter((c) => c.result === k).length < G[g].need, 'always ' + k));
}));
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  KEYS.forEach((g) => assert.ok(most(OK[g], G[g].list[0].order.length) < G[g].need, g)); assert.equal(new Set(KEYS.map((g) => OK[g].join(''))).size, 4); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('organs'); const before = w.buttons();
  KEYS.forEach((g) => { press(w, 'view', g); G[g].list.forEach((c, i) => {
    play(w, g, i, OK[g][i]); const on = [...w.svg().matchAll(/data-organ="(\w+)" data-on="true"/g)].map((x) => x[1]);
    if (g === 'organs' || g === 'fert') assert.deepEqual(on, [c.result]);
    if (g === 'implant') assert.ok(w.svg().includes('>' + G[g].labels[c.result].vi + '<'));
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.deepEqual(done(w).sort(), KEYS.slice().sort());
  w = open('cycle', (s) => s.replace('lock[id] = true;', '')); OK.cycle.forEach((_, i) => { press(w, 'cycle-case', i); [0, 1, 2].forEach((p) => press(w, 'cycle-pick', p)); }); assert.ok(w.calls.length);
});

/* "Oxygen" is the same word in both languages; capitals keep its length and tell the shared rule so. */
test('rule 91: every drawn figure and widget picture', () => {
  const same = (svg) => svg.replace(/>Oxygen</g, '>OXYGEN<');
  H.rule91Negatives(); H.allSvgs(S).forEach((f) => H.checkRule91Svg(same(f[1]), f[0])); ST.forEach((s) => H.checkRule91Svg(s.svg, 'widget ' + s.g + s.i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'b8-rp-c1': 0, 'b8-rp-c2': 0, 'b8-rp-p2': 0, 'b8-rp-p3': 0, 'b8-rp-p5': 0, 'b8-rp-p6': 0, 'b8-rp-a1': 0, 'b8-rp-a2': 0, 'b8-rp-a4': 0 });
  H.checkBalance(lesson);
  /* p2: "Tử cung" is a word of the lesson; the pupil has to find it from what it can do (checked below) */
  H.checkSeenBefore(lesson, ST, 'b8-rp-c2', null, /b8-rp-p2: "(tử cung|uterus)" already in/);
});
test('the deciding idea of a later question is not said earlier', () => both((l) => {
  const list = [['learn', [S.hook, S.explore, G, ST.map((s) => s[l])]]].concat(S.why.blocks.map((b) => [b.question ? b.question.id : '', b]), [['', S.summary]], S.practice.questions.concat(S.apply.questions).map((q) => [q.id, q]));
  const before = (id) => words(list.slice(0, list.findIndex((x) => x[0] === id)).map((x) => x[1]), l);
  const no = (id, vi, en) => assert.doesNotMatch(before(id), l === 'vi' ? vi : en, id);
  no('b8-rp-c1', /°C|mát hơn/, /°C|cooler/);
  no('b8-rp-c2', /(hormone|progesterone)[^.]*giảm/i, /(hormone|progesterone)[^.]*(falls|drops)/i);
  no('b8-rp-p2', /tử cung[^.;"|·]*(dãn|to lên|to ra|co lại|chứa thai|nuôi thai)/i, /uterus[^.;"|·]*(stretch|grows|shrink|holds a)/i);
  no('b8-rp-p3', /chặn(?!g)|chỉ một tinh trùng/i, /blocks|only one (sperm|fuses)/i);
  no('b8-rp-p5', /chất nuôi|không làm tổ được|không bám được/i, /nourishment|cannot embed/i);
  no('b8-rp-a2', /thấm qua/i, /passes through/i); no('b8-rp-a4', /bao cao su/i, /condom/i);
}));
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].type === 'mcq').forEach((id) => Q[id].options.forEach((o) => both((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact)/, id);
  })));
  const wrong = (id) => Q[id].options.filter((o) => !o.correct).map((o) => o.feedback.vi + o.feedback.en).join();
  assert.doesNotMatch(wrong('b8-rp-c1'), /mát|cooler/); assert.doesNotMatch(wrong('b8-rp-p3'), /một tinh trùng|one sperm|chặn|block/); assert.doesNotMatch(wrong('b8-rp-a1'), /còn (tiếp tục|đang) lớn|still growing|keeps growing/);
});
test('a no-break space between a number and its unit in Vietnamese', () => {
  const src = JSON.stringify(raw, (k, v) => (k === 'svg' || k === 'videos' || k === 'en' ? undefined : v)), hit = src.match(/.{0,20}\d °C/u); assert.equal(hit && hit[0], null);
});

'use strict';
/* b8-excretion v6: drawings checked against the anatomy, the answers of the games typed again here, the lab played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'b8-excretion';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets['b8-excretion/kidney-lab'].model;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), items = chains.flatMap((c) => c.items);
const flat = (s) => s.replace(/\u00a0/g, ' ');
const ORGANS = ['kidney', 'ureter', 'bladder', 'urethra'];

test('schema, version, ids, links', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 6); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 4);
  assert.deepEqual(S.practice.questions.map((q) => q.id), ['p-path', 'p-sort-organs', 'p-filter', 'b8-exc-err-no-reabsorb', 'p-error', 'p-whatif', 'b8-exc-whatif-one-kidney-path', 'p-stones']);
  assert.deepEqual(S.apply.questions.map((q) => q.id), ['a-circulation', 'a-dialysis', 'a-water', 'a-hold-urine']);
  assert.deepEqual(Q['p-path'].items.map((i) => i.text.en), ['Kidneys', 'Ureters', 'Bladder', 'Urethra']);
  assert.deepEqual(Q['p-sort-organs'].items.map((i) => i.bucket), ['kidney', 'lung', 'skin', 'kidney']);
  assert.equal(Q['b8-exc-err-no-reabsorb'].kind, 'find-error'); assert.equal(Q['b8-exc-whatif-one-kidney-path'].kind, 'what-if');
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['predict', true], ['filter', true], ['pathway', true], ['water', true]]);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['role', 'organs', 'pathway', 'kidney-vs-bladder', 'filter', 'protect']); assert.equal(lesson.videos.length, 4);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['b8-circulation']);
  assert.doesNotMatch(JSON.stringify(lesson), /30[–-]40\s*Å/i);
});
test('hook: an everyday guess without any lesson term; both cups hold the same amount', () => {
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    const before = [S.hook.scenario[l], S.hook.prompt[l], S.hook.figure.alt[l], ...S.hook.options.map((o) => o.text[l]), H.svgWords(S.hook.figure.svg, l)].join(' ');
    assert.doesNotMatch(before, /thận|bóng đái|urea|trao đổi chất|bài tiết|kidney|bladder|metabol|excret/i);
    assert.doesNotMatch(S.hook.figure.alt[l] + H.svgWords(S.hook.figure.svg, l), /giữ nước|đặc|save|concentrat/i);
  });
  const h = [...S.hook.figure.svg.matchAll(/data-h="(\d+)"/g)].map((m) => m[1]); assert.equal(h.length, 2); assert.equal(h[0], h[1]);
});
test('learning part: one idea and one own picture a line; what the curriculum needs is still there', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.kind || b.type), ['chain', 'check', 'chain', 'check', 'myth', 'chain', 'tip']);
  assert.deepEqual(chains.map((c) => c.items.length), [2, 3, 3]); assert.equal(new Set(items.map((i) => i.svg)).size, 8);
  items.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24 && H.wordCount(i.text.en) <= 26, H.wordCount(i.text.vi) + '/' + H.wordCount(i.text.en) + ' ' + i.text.vi));
  const all = items.map((i) => i.text.vi).join(' ');
  ['CO₂', 'urea', '**Phổi**', '**da**', '**thận**', '**cầu thận**', '**dịch lọc cầu thận**', '**Ống thận**', '**Bóng đái**', '**ống dẫn nước tiểu**', '**ống đái**', '**sỏi thận**', 'calcium oxalate', '**Viêm cầu thận**', '**suy thận**', '**chạy thận nhân tạo**', '**ghép thận**'].forEach((x) => assert.ok(all.includes(x), x));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140));
});
test('safety: warning signs lead to an adult, no amount of water is prescribed', () => {
  const tip = S.why.blocks[6].text;
  assert.match(tip.vi, /buốt.*hồng, đỏ hoặc nâu.*báo ngay người lớn/); assert.match(tip.en, /pink, red or brown.*tell an adult at once and see a doctor/);
  assert.match(Q['p-filter'].explain.vi, /báo ngay người lớn/); assert.match(Q['p-whatif'].explain.vi, /báo ngay người lớn/); assert.match(Q['a-water'].explain.en, /tell an adult at once.*as their doctor advises/);
  assert.match(S.apply.mission.vi, /bệnh thận thì uống theo lời bác sĩ/);
  M.URINE.filter((c) => ['fever', 'runs', 'beet'].includes(c.id)).forEach((c) => { assert.match(c.why.vi, /báo ngay người lớn|báo người lớn/); assert.match(c.why.en, /tell an adult/); });
  assert.doesNotMatch(flat(JSON.stringify(S)), /1[.,]5\s*[–-]\s*2 (?:lít|litres)|\d+\s*[–-]\s*\d+ (?:cốc|glasses)/);
});
test('p-stones computed again; its jars are to scale and in one colour', () => {
  const q = Q['p-stones'], n = H.numbersIn(flat(q.prompt.vi)), an = n[0] / n[1], binh = n[0] / n[2];
  assert.deepEqual(n, [10, 2, 0.8]); assert.ok(Math.abs(binh - 12.5) < 1e-9 && an === 5);
  ['vi', 'en'].forEach((l) => { assert.ok(H.numbersIn(flat(H.right(q, l))).includes(12.5)); assert.ok(H.numbersIn(flat(q.options[0].feedback[l])).includes(an)); });
  const j = [...q.figure.svg.matchAll(/<rect class="urine"[^>]*>/g)].map((m) => m[0]); assert.equal(j.length, 2);
  assert.ok(Math.abs(H.num(j[0], 'height') / H.num(j[1], 'height') - 2.5) < 0.01); assert.equal(H.attr(j[0], 'fill'), H.attr(j[1], 'fill'));
  assert.doesNotMatch(H.svgWords(q.figure.svg, 'vi') + q.figure.alt.vi, /12,5|sỏi|đặc|loãng/);
});
test('question pictures only ask', () => {
  const f = Q['a-circulation'].figure, words = H.svgWords(f.svg, 'vi') + H.svgWords(f.svg, 'en') + f.alt.vi + f.alt.en;
  assert.doesNotMatch(words, /urea|chất thải|waste|đã lọc|clean|sạch|tế bào|cell/i); assert.match(words, /Máu đi ra: \?/);
  const p = Q['b8-exc-err-no-reabsorb'].figure.svg, ps = [...p.matchAll(/class="particle p-(\w+)"/g)].map((m) => m[1]);
  assert.equal(ps.length, 8); ps.forEach((id) => assert.equal(M.passesFilter(id), true, id)); assert.doesNotMatch(p, /về máu|to blood/i); assert.match(p, />\?</);
  const k = Q['b8-exc-whatif-one-kidney-path'].figure.svg;
  assert.equal((k.match(/k-on"/g) || []).length, 1); assert.equal((k.match(/k-off"/g) || []).length, 1); assert.doesNotMatch(k, /ureter|ống dẫn|marker/); assert.match(k, />\?</);
});

/* ===== Drawings ===== */
const ends = (d) => { const n = [...d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map((m) => [+m[1], +m[2]]); return [n[0], n[n.length - 1]]; };
const all = (svg, cls) => [...svg.matchAll(/<path class="([\w-]+)"([^>]*)>/g)].filter((m) => m[1] === cls).map((m) => ({ d: H.attr(m[2], 'd'), e: ends(H.attr(m[2], 'd')), stroke: H.attr(m[2], 'stroke') }));
function checkSystem(svg) {
  const cava = all(svg, 'vena-cava'), aorta = all(svg, 'aorta'), K = all(svg, 'kidney'), U = all(svg, 'ureter'), art = all(svg, 'artery'), vein = all(svg, 'vein');
  assert.deepEqual([cava, aorta, K, U, art, vein].map((x) => x.length), [1, 1, 2, 2, 2, 2]);
  assert.ok(cava[0].e[0][0] < aorta[0].e[0][0], 'seen from the front, the vena cava is on the left of the picture');
  assert.equal(aorta[0].stroke, '#dc2626'); assert.equal(cava[0].stroke, '#2563eb');
  [[art, aorta], [vein, cava]].forEach(([v, big]) => { assert.ok(v[0].e[1][0] < 110 && v[1].e[1][0] > 190, 'one for each kidney'); v.forEach((p) => { assert.equal(p.stroke, big[0].stroke); assert.ok(Math.abs(p.e[0][0] - big[0].e[0][0]) <= 6, 'joins the big vessel'); }); });
  assert.ok(U[0].e[0][0] < 110 && U[1].e[0][0] > 190); U.forEach((u) => assert.ok(u.e[1][1] > 209, 'reaches the bladder'));
}
test('urinary system: vena cava left, aorta right, each kidney with its own artery, vein and ureter', () => {
  checkSystem(items[4].svg); checkSystem(S.apply.figure.svg); states().filter((s) => s.g === 'part').forEach((s) => checkSystem(s.svg));
  assert.throws(() => checkSystem(items[4].svg.replace('M160,14 L160,190', 'M120,14 L120,190')), /left of the picture/);
});
test('lesson figures: the filter by size, arrows from tubule to blood, dialysis does not show what crosses', () => {
  const p = [...items[2].svg.matchAll(/class="particle p-(\w+)"[^>]*data-side="(\w+)"/g)].filter((m) => m[2] === 'filtrate').map((m) => m[1]).sort();
  assert.deepEqual(p, ['glucose', 'salt', 'urea', 'water']);
  const r = [...items[3].svg.matchAll(/<path class="return" d="M([\d.]+)[ ,]([\d.]+)[^\d]+([\d.]+)[ ,]([\d.]+)/g)]; assert.equal(r.length, 3); r.forEach((m) => assert.ok(+m[2] > +m[4], 'upwards, to the vessel'));
  ['vi', 'en'].forEach((l) => assert.doesNotMatch(items[7].alt[l] + items[7].text[l] + H.svgWords(items[7].svg, l), /urea|tế bào máu|chất thải|cells|waste|\blets\b/i));
});

/* ===== Widget ===== */
const OK = { sift: [0, 2, 2, 1, 1, 0], tube: [1, 0, 0, 2, 2, 1], part: [1, 1, 0, 0, 2, 2], urine: [2, 0, 0, 1, 1, 2] }, GAMES = Object.keys(OK);
const LIST = { sift: M.SIFT, tube: M.TUBE, part: M.PART, urine: M.URINE }, TASK = { sift: 'predict', tube: 'filter', part: 'pathway', urine: 'water' };
const ANSWER = {
  sift: { rbc: 'stay', water: 'part', albumin: 'stay', urea: 'part', salt: 'part', wbc: 'stay' },
  tube: { water: 'back', creatinine: 'out', platelet: 'never', sodium: 'back', vitc: 'out', antibody: 'never' },
  part: { market: 'kidney', wave: 'ureter', ring: 'urethra', stretch: 'bladder', germ: 'urethra', layers: 'kidney' },
  urine: { soup: 'more', fever: 'less', b2: 'tint', cold: 'more', runs: 'less', beet: 'tint' }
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
  ['water', 'glucose', 'salt', 'urea'].forEach((id) => assert.equal(M.passesFilter(id), true, id)); assert.equal(M.passesFilter('rbc'), false); assert.equal(M.passesFilter('protein'), false);
  assert.deepEqual(Array.from(M.pathOrder()), ORGANS); assert.ok(M.hydration('low').crystals > M.hydration('enough').crystals);
});
test('widget: right answers and their places', () => {
  GAMES.forEach((g) => {
    LIST[g].forEach((c) => { assert.equal(c.result, ANSWER[g][c.id], c.id); assert.equal(new Set(c.order).size, 3); });
    assert.deepEqual(Array.from(LIST[g], (c) => c.order.indexOf(c.result)), OK[g]);
  });
});
test('widget: the drawing agrees with the answer and shows nothing before the guess', () => {
  states().forEach((s) => {
    const c = LIST[s.g][s.i], g = [...s.svg.matchAll(/class="grain"[^>]*/g)].map((m) => +(H.attr(m[0], 'cy') || H.attr(m[0], 'y') || m[0].match(/d="M[\d.]+,([\d.]+)/)[1]));
    assert.equal(/>\?</.test(s.svg), !s.seen, c.id);
    if (s.g === 'sift') { const down = g.filter((y) => y > 146).length; assert.equal(down, s.seen && c.result === 'part' ? 2 : 0, c.id); assert.equal(g.length, c.result === 'part' ? 10 : 5); }
    if (s.g === 'tube') {
      const vessel = g.filter((y) => y < 90).length, cup = g.filter((y) => y > 210).length;
      assert.equal(/class="return"/.test(s.svg), s.seen && c.result === 'back', c.id);
      if (!s.seen) assert.equal(g.length, 0); else assert.deepEqual([vessel > 0, cup > 0], { back: [true, true], out: [true, true], never: [true, false] }[c.result], c.id);
      if (s.seen && c.result === 'back') assert.ok(vessel >= 8 && cup === 1); if (s.seen && c.result === 'out') assert.ok(cup > 1); if (s.seen && c.result === 'never') assert.equal(vessel, g.length);
    }
    if (s.g === 'part') { const on = [...s.svg.matchAll(/data-organ="(\w+)">(.*?)<\/g>/g)].filter((m) => /stroke="#0284c7"/.test(m[2])).map((m) => m[1]); assert.deepEqual(on, s.seen ? [c.result] : []); if (!s.seen) assert.equal(H.svgWords(s.svg, 'vi'), '?'); }
    if (s.g === 'urine') { const h = [...s.svg.matchAll(/data-h="(\d+)"/g)].map((m) => +m[1]); if (!s.seen) assert.equal(h.length, 1); else assert.equal(Math.sign(h[1] - h[0]), { more: 1, less: -1, tint: 0 }[c.result], c.id); }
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
  let w = open('sift'); const before = w.buttons();
  GAMES.forEach((g) => { press(w, 'mode', g); OK[g].forEach((p, i) => play(w, g, i, p)); });
  w.buttons().forEach((b, i) => { assert.equal(b, before[i]); assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); assert.match(b.parentNode.getAttribute('aria-label'), /.+ \/ .+/); });
  assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  w = open('sift', (s) => s.replace('lock[id] = true;', '')); OK.sift.forEach((_, i) => { press(w, 'sift-case', i); [0, 1, 2].forEach((p) => press(w, 'sift-pick', p)); }); assert.ok(w.calls.length);
});

test('rule 91: every drawn figure and widget picture', () => {
  /* these names are the same word in both languages; capitals keep their length and tell the shared rule so */
  const same = (svg) => svg.replace(/>(urea|Urea|Protein|Glucose)</g, (m) => m.toUpperCase());
  H.rule91Negatives(); H.allSvgs(S).filter((f) => !/<image/.test(f[1])).forEach((f) => H.checkRule91Svg(same(f[1]), f[0]));
  states().forEach((s) => H.checkRule91Svg(same(s.svg), 'widget ' + s.g + ' ' + s.i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  const mcq = Object.keys(Q).filter((id) => Q[id].type === 'mcq'); assert.equal(mcq.length, 12);
  H.checkQuestions(lesson, Object.fromEntries(mcq.map((id) => [id, 0]))); H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'a-dialysis');
});
test('facts that later questions ask for are not said before them', () => {
  const st = states(), text = (l, upTo) => {
    const parts = [S.hook, S.explore.intro, ...S.why.blocks.map((b) => b.question || b), S.summary, ...S.practice.questions], out = [st.map((s) => s[l]).join(' | ')];
    for (const p of parts) { if (p.id === upTo) break; out.push(JSON.stringify(p, (k, v) => (k === 'svg' ? H.svgWords(v, l) : k === (l === 'vi' ? 'en' : 'vi') ? undefined : v))); }
    return out.join(' | ');
  };
  const NO = {
    'c-kidney-bladder': { vi: /bóng đái[^.;|"]*(chứa|giữ|tích trữ)/i, en: /bladder[^.;|"]*(hold|stor)/i },
    'p-path': { vi: /thận[^.|"]*ống dẫn[^.|"]*bóng đái[^.|"]*ống đái/i, en: /kidneys?[^.|"]*ureter[^.|"]*bladder[^.|"]*urethra/i },
    'b8-exc-err-no-reabsorb': { vi: /glucose[^.;|"]*(về máu|trả lại|lấy lại)/i, en: /glucose[^.;|"]*(return|back|reabsorb)/i },
    'b8-exc-whatif-one-kidney-path': { vi: /ống dẫn nước tiểu riêng|mỗi quả thận có/i, en: /its own (ureter|path)/i }
  };
  Object.keys(NO).forEach((id) => ['vi', 'en'].forEach((l) => {
    /* the anatomy figure of the learning part labels the four parts from top to bottom, as it must: labels are left out for p-path */
    const seen = id === 'p-path' ? text(l, id).split(H.svgWords(items[4].svg, l)).join('') : text(l, id);
    assert.doesNotMatch(seen, NO[id][l], id + ' ' + l + ' ' + (seen.match(NO[id][l]) || [''])[0].slice(0, 300));
  }));
  assert.match('Thận → ống dẫn → bóng đái → ống đái', NO['p-path'].vi, 'negative'); assert.match(H.right(Q['b8-exc-err-no-reabsorb'], 'vi'), NO['b8-exc-err-no-reabsorb'].vi, 'negative');
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) { assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id); return; }
    assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
  })));
  const wrong = (id) => Q[id].options.filter((o) => !o.correct).map((o) => o.feedback.vi + ' ' + o.feedback.en).join(' ');
  assert.doesNotMatch(wrong('c-kidney-bladder'), /chứa|giữ|holds|stores/i); assert.doesNotMatch(wrong('b8-exc-err-no-reabsorb'), /ống thận|tubule/i);
  assert.doesNotMatch(wrong('p-stones'), /12[.,]5|(^|\D)5 g/); assert.doesNotMatch(wrong('a-water'), /nước lọc|plain water/i);
  assert.doesNotMatch(Q['p-path'].wrongFeedback.vi + Q['p-path'].wrongFeedback.en, /thận|bóng đái|kidney|bladder/i);
});

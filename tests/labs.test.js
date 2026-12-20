/* Phòng thử (js/labs.js + js/labs/*.js), Hiểu Tận Gốc 2.0 PR B: numbers drawn to scale, stable new question ids,
 * hints on every wrong answer, evidence recorded once (solo / hint) with a re-check booked on another question. */
'use strict';
const test = require('node:test');
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { load, pathScripts, ROOT } = require('./helpers');

function env() {
  const lessons = ['m3-perimeter-area', 'm7-proportional', 'm7-proportion'];
  // Each lab names its lesson in `lesson: '…'`; the file name is the activity id (a lesson can have several activities).
  fs.readdirSync(path.join(ROOT, 'js/labs')).forEach((f) => {
    const m = /\blesson:\s*'([a-z0-9-]+)'/.exec(fs.readFileSync(path.join(ROOT, 'js/labs', f), 'utf8'));
    assert.ok(m, f + ': the lab names its lesson');
    if (!lessons.includes(m[1])) lessons.push(m[1]);
  });
  const e = load({ lessons, now: '2026-12-17T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  fs.readdirSync(path.join(ROOT, 'js/labs')).forEach((f) => e.run('js/labs/' + f));
  return e;
}
const count = (svg, re) => (svg.match(re) || []).length;
function pairs(o, out) {
  if (!o || typeof o !== 'object') return out;
  if (typeof o.vi === 'string' && typeof o.en === 'string') out.push(o);
  Object.keys(o).forEach((k) => pairs(o[k], out));
  return out;
}

const LAB_FILES = fs.readdirSync(path.join(ROOT, 'js/labs')).filter((f) => f.endsWith('.js')).sort();

test('index.html loads the engine, then every lab file in js/labs (directly or via js/labs-index.js)', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const a = html.indexOf('js/labs.js');
  assert.ok(a > 0, 'engine');
  const idxPos = html.indexOf('js/labs-index.js');
  if (idxPos > a) {
    const idxSrc = fs.readFileSync(path.join(ROOT, 'js/labs-index.js'), 'utf8');
    LAB_FILES.forEach((f) => assert.ok(idxSrc.includes('"file":"' + f.replace(/\.js$/, '') + '"'), f + ' listed in js/labs-index.js'));
  } else {
    LAB_FILES.forEach((f) => assert.ok(html.indexOf('js/labs/' + f) > a, f + ' loaded after the engine'));
  }
});

test('each lab: real lesson and skill, ≥ 3 options, a hint on every wrong one, bilingual without Vietnamese in en', () => {
  const { KL } = env();
  const labs = KL.labs.all();
  assert.deepEqual(labs.map((l) => l.id + '.js').sort(), LAB_FILES, 'one lab per file, named after its id (the lesson, or tc-<lesson>)');
  assert.ok(labs.length >= 2);
  labs.forEach((lab) => {
    assert.ok(KL.lessons[lab.lesson], lab.lesson);
    const sk = KL.today.skill(lab.skill);
    assert.ok(sk && sk.lesson === lab.lesson, lab.skill + ' belongs to ' + lab.lesson);
    assert.ok(lab.predict.options.length >= 2 && lab.predict.answer < lab.predict.options.length);
    lab.transfer.forEach((q) => {
      assert.ok(q.options.length >= 3, q.id + ': not a two-choice question');
      q.options.forEach((o, i) => { if (i !== q.correct) assert.ok(o.hint && o.hint.vi && o.hint.en, q.id + ' option ' + i + ' has a hint'); });
      assert.ok(!q.options[q.correct].hint, q.id + ': the right answer gives no hint');
    });
    pairs(lab, []).forEach((p) => assert.ok(!/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(p.en), 'Vietnamese in en: ' + p.en));
  });
});

test('new question ids are stable, unique and appear in no lesson', () => {
  const { KL } = env();
  const all = KL.nodeOrder.filter((id) => KL.lessons[id]);
  const ids = KL.labs.all().flatMap((l) => l.transfer.map((q) => q.id));
  ['xp-pa-tiles', 'xp-pa-why', 'xp-pq-rest', 'xp-pq-condition'].forEach((id) => assert.ok(ids.includes(id), 'kept: ' + id));
  ids.forEach((id) => assert.match(id, /^xp-[a-z0-9]+(-[a-z0-9]+)+$/, 'id shape ' + id));
  assert.equal(new Set(ids).size, ids.length);
  ids.forEach((id) => all.forEach((lid) => assert.ok(!KL.guard.findQuestion(lid, id), id + ' already used in ' + lid)));
  // and in no lesson file at all (the full bank, not only the lessons loaded here)
  fs.readdirSync(path.join(ROOT, 'lessons')).forEach((d) => {
    const f = path.join(ROOT, 'lessons', d, 'lesson.js');
    if (fs.existsSync(f)) ids.forEach((id) => assert.ok(!fs.readFileSync(f, 'utf8').includes("'" + id + "'"), id + ' in ' + d));
  });
});

test('Toán 3 garden: 16 m of fence, widths 1–4 give 7, 12, 15, 16 m², squares drawn = area', () => {
  const { KL } = env();
  const lab = KL.labs.get('m3-perimeter-area'), m = lab.model;
  assert.deepEqual(m.controls[0].values, [1, 2, 3, 4]);
  const areas = [1, 2, 3, 4].map((w) => {
    const svg = m.draw({ w }), lines = m.readout({ w }).map((l) => l.vi).join(' | ');
    assert.equal(count(svg, /width="40" height="40"/g), (8 - w) * w, 'squares for width ' + w);
    assert.ok(lines.includes('= 16 m'), 'fence always 16 m: ' + lines);
    assert.ok(lines.includes('(' + (8 - w) + ' + ' + w + ') × 2'), lines);
    return (8 - w) * w;
  });
  assert.deepEqual(areas, [7, 12, 15, 16]);
  const base = lab.base.draw();
  assert.equal(count(base, /width="24" height="24"/g), 12 + 15, 'A 6 × 2 and B 5 × 3 at the same scale');
  ['6 m', '2 m', '5 m', '3 m'].forEach((s) => assert.ok(base.includes('>' + s + '<'), s + ' written outside'));
  assert.equal(count(lab.transfer[0].draw(), /width="34" height="34"/g), 16 + 15, 'tiles 4 × 4 and 5 × 3');
  assert.equal(lab.predict.options[lab.predict.answer].vi, 'Vườn B rộng hơn');
});

test('Toán × Lý 7 ride: same origin and scale; 2 h gives 24 km at 12 km/h and 12 km at 6 km/h', () => {
  const { KL } = env();
  const lab = KL.labs.get('m7-proportional'), m = lab.model;
  assert.deepEqual(m.controls.map((c) => c.values), [[1, 2, 3, 4], [6, 12]]);
  [[2, 12, 24], [2, 6, 12], [1, 12, 12], [4, 12, 48], [3, 6, 18]].forEach(([t, v, km]) => {
    const svg = m.draw({ t, v });
    const widths = [...svg.matchAll(/<rect x="30" y="\d+" width="(\d+)"/g)].map((x) => +x[1]);
    assert.deepEqual(widths, [12 * 7, km * 7], t + ' h at ' + v + ' km/h');
    assert.ok(m.readout({ t, v })[0].vi.includes('= ' + km + ' km'));
  });
  assert.ok(lab.base.draw().includes('= 12 km'));
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '10 km');
});

test('evidence once: solo when both new questions are right first time; reload and "start again" never add more', () => {
  const { KL } = env();
  const p = KL.store.createProfile('Bé Thử', 3);
  const lab = KL.labs.get('m3-perimeter-area');
  const s = KL.labs.state(p, lab.id);
  assert.equal(KL.labs.progress(p, lab.id), 0);
  s.predict = 0; assert.equal(KL.labs.progress(p, lab.id), 1);
  s.tried = true; assert.equal(KL.labs.progress(p, lab.id), 2);
  s.answers['xp-pa-tiles'] = { first: true, tries: 1, done: true };
  assert.equal(KL.labs.record(p, lab, s), null, 'not before every question is done');
  s.answers['xp-pa-why'] = { first: true, tries: 1, done: true };
  const e = KL.labs.record(p, lab, s);
  assert.equal(e.r, 'solo'); assert.equal(e.src, 'explore');
  assert.equal(KL.labs.record(p, lab, s), null, 'twice -> nothing');
  assert.equal(KL.today.evidence(p)['pa-area'].length, 1);
  assert.equal(KL.labs.progress(p, lab.id), 3);
  const f = p.today.followups.find((x) => x.skill === 'pa-area');
  assert.ok(f && f.q !== 'xp-pa-tiles' && f.q !== 'xp-pa-why', 're-check booked with another question');
  assert.notEqual(KL.today.skillStatus(p, 'pa-area').status, 'solid', 'one lab alone is not "solid"');
  KL.store.save(); KL.store.load();
  const again = KL.store.profile(p.id);
  assert.equal(KL.labs.progress(again, lab.id), 3, 'kept after a reload');
  assert.equal(KL.labs.record(again, lab, KL.labs.state(again, lab.id)), null);
});

test('wrong then fixed counts as "hint"; another learner and the other lab stay separate', () => {
  const { KL } = env();
  const a = KL.store.createProfile('Bé A', 7), b = KL.store.createProfile('Bé B', 7);
  const lab = KL.labs.get('m7-proportional'), s = KL.labs.state(a, lab.id);
  s.answers['xp-pq-rest'] = { first: false, tries: 2, done: true };
  s.answers['xp-pq-condition'] = { first: true, tries: 1, done: true };
  assert.equal(KL.labs.record(a, lab, s).r, 'hint');
  assert.equal(KL.labs.progress(b, lab.id), 0);
  assert.ok(!(KL.today.evidence(b)['pq-direct']));
  assert.equal(KL.labs.progress(a, 'm3-perimeter-area'), 0);
});

/* ---------- anti-guessing (every lab, now and later) ---------- */
function rngs() {
  let x = 7;
  const lcg = () => { x = (x * 48271) % 2147483647; return x / 2147483647; };
  return [Math.random, lcg, () => 0, () => 0.999999, () => 0.5];
}

test('deal: every new question gets a real order, and the right answer never sits at the same place in two questions', () => {
  const { KL } = env();
  KL.labs.all().forEach((lab) => {
    assert.ok(lab.transfer.length >= 2, lab.lesson + ': at least 2 new questions, so one place cannot fit all');
    assert.ok(lab.transfer.every((q) => q.options.length >= lab.transfer.length), lab.lesson + ': enough options to spread the answers');
    rngs().forEach((rnd) => {
      for (let t = 0; t < 300; t++) {
        const o = KL.labs.deal(lab, rnd), spots = new Set();
        lab.transfer.forEach((q) => {
          assert.deepEqual([...o[q.id]].sort(), q.options.map((_, i) => i), q.id + ': a permutation');
          spots.add(o[q.id].indexOf(q.correct));
        });
        assert.equal(spots.size, lab.transfer.length, lab.lesson + ': right answers at different places ' + JSON.stringify(o));
      }
    });
  });
});

test('pressing the same place again and again never solves every new question, and never counts as solo (both grades)', () => {
  const { KL } = env();
  KL.labs.all().forEach((lab) => {
    const width = Math.min(...lab.transfer.map((q) => q.options.length));
    for (let pos = 0; pos < width; pos++) {
      for (let n = 0; n < 60; n++) {
        const p = KL.store.createProfile('Bấm ' + pos + '-' + n, KL.nodes[lab.lesson].grade);
        const s = KL.labs.state(p, lab.id); s.predict = 0; s.tried = true;
        const order = KL.labs.order(p, lab.id);
        lab.transfer.forEach((q) => { for (let k = 0; k < 10; k++) KL.labs.answer(p, lab.id, q.id, order[q.id][pos]); });
        assert.ok(KL.labs.progress(p, lab.id) < 3, lab.lesson + ': position ' + pos + ' solved everything');
        assert.ok(!KL.today.evidence(p)[lab.skill], lab.lesson + ': position ' + pos + ' left evidence');
      }
    }
  });
});

test('answers, hints and proofs stay with their own option after the shuffle; a fixed run gives "hint", a careful one "solo"', () => {
  const { KL } = env();
  KL.labs.all().forEach((lab) => {
    const p = KL.store.createProfile('Đọc kỹ', KL.nodes[lab.lesson].grade), order = KL.labs.order(p, lab.id);
    lab.transfer.forEach((q) => {
      // the shown option at each place is the content option with that index: its text, its hint and the right one move together
      order[q.id].forEach((i) => assert.ok(q.options[i] && (i === q.correct || q.options[i].hint), q.id + ': option ' + i + ' has its hint'));
      const r = KL.labs.answer(p, lab.id, q.id, q.correct);
      assert.ok(r.done && r.first);
    });
    assert.equal(KL.today.evidence(p)[lab.skill].slice(-1)[0].r, 'solo');
    const b = KL.store.createProfile('Sửa', KL.nodes[lab.lesson].grade);
    lab.transfer.forEach((q, k) => {
      if (k === 0) { const wrong = q.options.findIndex((_, i) => i !== q.correct); assert.equal(KL.labs.answer(b, lab.id, q.id, wrong).done, false); }
      assert.ok(KL.labs.answer(b, lab.id, q.id, q.correct).done);
    });
    assert.equal(KL.today.evidence(b)[lab.skill].slice(-1)[0].r, 'hint');
    // a later question cannot be answered before the earlier one is done
    const c = KL.store.createProfile('Nhảy', KL.nodes[lab.lesson].grade), last = lab.transfer[lab.transfer.length - 1];
    assert.equal(KL.labs.answer(c, lab.id, last.id, last.correct), null);
  });
});

test('the order is kept after a reload (same round), dealt again after "start again", and old saved progress still works', () => {
  const { KL } = env();
  const lab = KL.labs.get('m7-proportional'), p = KL.store.createProfile('Tải lại', 7);
  const first = JSON.stringify(KL.labs.order(p, lab.id));
  KL.store.save(); KL.store.load();
  const again = KL.store.profile(p.id);
  assert.equal(JSON.stringify(KL.labs.order(again, lab.id)), first, 'same order after a reload');
  // progress saved before orders existed: answers keyed by the content index, no order
  const old = KL.store.createProfile('Cũ', 7);
  old.today = { labs: { 'm7-proportional': { predict: 1, tried: true, shown: false, values: {}, answers: { 'xp-pq-rest': { first: true, tries: 1, done: true, last: 0 } }, recorded: null } } };
  assert.equal(KL.labs.progress(old, lab.id), 2);
  assert.ok(KL.labs.order(old, lab.id)['xp-pq-condition'].length === 3);
  assert.equal(KL.labs.progress(old, lab.id), 2, 'dealing never changes progress');
  assert.ok(KL.labs.answer(old, lab.id, 'xp-pq-condition', lab.transfer[1].correct).done);
  assert.equal(KL.labs.progress(old, lab.id), 3);
  // a broken saved order (content changed) is dealt again instead of breaking the page
  const s = KL.labs.state(old, lab.id); s.order = { 'xp-pq-rest': [0, 0, 1] };
  const fixed = KL.labs.order(old, lab.id);
  assert.deepEqual([...fixed['xp-pq-rest']].sort(), [0, 1, 2]);
});

test('xp-pq-condition asks for a sufficient way, not a necessary condition (both languages)', () => {
  const { KL } = env();
  const q = KL.labs.get('m7-proportional').transfer.find((x) => x.id === 'xp-pq-condition');
  assert.match(q.question.vi, /chắc chắn/); assert.doesNotMatch(q.question.vi, /^Cần điều kiện/);
  assert.match(q.question.en, /surely/); assert.doesNotMatch(q.question.en, /needed/);
  assert.match(q.proof.vi, /không phải cách duy nhất/); assert.match(q.proof.en, /not the only one/);
});

/* ---------- every control says what it changes (HTG 2.0, 18/12/2026) ---------- */
test('every control states what changes, its unit, its limits, what stays the same and the rule', () => {
  const { KL } = env();
  KL.labs.all().forEach((lab) => lab.model.controls.forEach((c) => {
    assert.ok(c.spec, lab.lesson + '/' + c.id + ': spec');
    ['change', 'unit', 'range', 'keep', 'rule'].forEach((k) => assert.ok(c.spec[k] && c.spec[k].vi && c.spec[k].en, lab.lesson + '/' + c.id + ': spec.' + k));
    assert.ok(c.values.length >= 2 && c.values.includes(c.start), lab.lesson + '/' + c.id + ': start is one of the values');
    c.values.forEach((x) => { const t = c.text(x); assert.ok(t && t.vi && t.en, lab.lesson + '/' + c.id + ' text ' + x); });
    const line = KL.labs.specLine(c.spec);
    assert.ok(line.vi.includes('Giữ nguyên') && line.en.includes('Kept'));
  }));
});

/* ---------- the look of the options never gives the answer away ---------- */
test('options: the right one is not always the longest, not the only one with a number, and no hint quotes it', () => {
  const { KL } = env();
  const len = (o) => o.text.vi.length;
  KL.labs.all().forEach((lab) => {
    const longest = lab.transfer.filter((q) => q.options.every((o, i) => i === q.correct || len(o) < len(q.options[q.correct])));
    assert.ok(longest.length < lab.transfer.length, lab.lesson + ': the right answer is the longest in every question');
    lab.transfer.forEach((q) => {
      const right = q.options[q.correct].text;
      if (/\d/.test(right.vi)) assert.ok(q.options.some((o, i) => i !== q.correct && /\d/.test(o.text.vi)), q.id + ': only the right answer has a number');
      q.options.forEach((o, i) => {
        if (i === q.correct) return;
        const quotes = (hint, t) => new RegExp('(^|[^\\p{L}\\d])' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}\\d/])', 'u').test(hint);
        assert.ok(!quotes(o.hint.vi, right.vi) && !quotes(o.hint.en, right.en), q.id + ' option ' + i + ': the hint quotes the answer');
      });
      assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id + ': two options read the same');
    });
    // the model and every drawing must render for every allowed value
    const combos = lab.model.controls.reduce((acc, c) => acc.flatMap((v) => c.values.map((x) => Object.assign({}, v, { [c.id]: x }))), [{}]);
    combos.forEach((v) => {
      const svg = lab.model.draw(v);
      assert.match(svg, /^<svg viewBox="0 0 \d+ \d+"/, lab.lesson + ' draw ' + JSON.stringify(v));
      assert.ok(!/NaN|undefined/.test(svg), lab.lesson + ': NaN/undefined in the drawing ' + JSON.stringify(v));
      const alt = lab.model.alt(v); assert.ok(alt.vi && alt.en);
      lab.model.readout(v).forEach((l) => assert.ok(!/NaN|undefined/.test(JSON.stringify(l)), lab.lesson + ' readout ' + JSON.stringify(v)));
    });
    assert.ok(!/NaN|undefined/.test(lab.base.draw()));
  });
});

/* ---------- "Con thử làm thầy cô" (kind: 'teacher'): the same engine, so every rule above also runs on these ---------- */
const teachers = (KL) => KL.labs.all().filter((l) => KL.labs.teacher(l));
function combos(lab) {
  return lab.model.controls.reduce((acc, c) => acc.flatMap((v) => c.values.map((x) => Object.assign({}, v, { [c.id]: x }))), [{}]);
}
test('teacher activities: a claim, a real counterexample on the model, the special case where the claim holds, and "show me"', () => {
  const { KL } = env();
  const list = teachers(KL);
  assert.ok(list.length >= 1, 'at least the template');
  list.forEach((lab) => {
    assert.equal(lab.id, 'tc-' + lab.lesson, lab.id + ': id is tc-<lesson>');
    assert.ok(lab.character && lab.character.name.vi && lab.character.name.en && lab.character.says.vi && lab.character.says.en, lab.id + ': who says what');
    assert.equal(lab.predict.options.length, 3, lab.id + ': judge the claim with 3 choices');
    assert.equal(typeof lab.model.counter, 'function', lab.id + ': counter(v)');
    const all = combos(lab);
    assert.ok(all.length <= 40, lab.id + ': at most 40 combinations');
    const hits = all.filter((v) => lab.model.counter(v));
    assert.ok(hits.length >= 1, lab.id + ': the model holds a counterexample');
    assert.ok(hits.length < all.length, lab.id + ': not every setting is a counterexample, so the child has to look');
    assert.ok(!lab.model.counter(Object.fromEntries(lab.model.controls.map((c) => [c.id, c.start]))), lab.id + ': the start is not already a counterexample');
    assert.ok(lab.model.example && lab.model.counter(lab.model.example), lab.id + ': "show me" lands on a counterexample');
    lab.model.controls.forEach((c) => assert.ok(c.values.includes(lab.model.example[c.id]), lab.id + ': example uses real values'));
    if (lab.model.special) {
      const same = all.filter((v) => lab.model.special(v));
      assert.ok(same.length >= 1, lab.id + ': the special case is on the model');
      assert.ok(same.every((v) => !lab.model.counter(v)), lab.id + ': a special case is never also a counterexample');
    }
  });
});
test('teacher activities: the explanation opens only after a counterexample was on the model (or "show me")', () => {
  const { KL } = env();
  teachers(KL).forEach((lab) => {
    const p = KL.store.createProfile('Thầy cô', KL.nodes[lab.lesson].grade), s = KL.labs.state(p, lab.id);
    s.predict = 1;
    assert.equal(KL.labs.progress(p, lab.id), 1);
    s.tried = true;
    assert.equal(KL.labs.progress(p, lab.id), 1, lab.id + ': trying alone is not enough');
    s.found = true;
    assert.equal(KL.labs.progress(p, lab.id), 2, lab.id + ': a counterexample opens the explanation');
    const q = KL.store.createProfile('Xem mẫu', KL.nodes[lab.lesson].grade), t = KL.labs.state(q, lab.id);
    t.shown = true;
    assert.equal(KL.labs.progress(q, lab.id), 2, lab.id + ': "show me" opens it too');
    // the lesson's own lab (if any) keeps its own state
    if (KL.labs.get(lab.lesson)) assert.equal(KL.labs.progress(p, lab.lesson), 0, lab.id + ': the lab of the same lesson is untouched');
    assert.deepEqual(KL.labs.forLesson(lab.lesson).map((l) => l.id).slice(-1), [lab.id], lab.id + ': listed after the lab of its lesson');
  });
});
test('teacher activities: the judgement choices are dealt per learner, so "Wrong" is not always in one place', () => {
  const { KL } = env();
  teachers(KL).forEach((lab) => {
    const at = new Set();
    for (let n = 0; n < 30; n++) {
      const p = KL.store.createProfile('Xếp ' + n, KL.nodes[lab.lesson].grade), o = KL.labs.order(p, lab.id);
      assert.deepEqual([...o._predict].sort(), lab.predict.options.map((_, i) => i), lab.id + ': every choice once');
      at.add(o._predict.indexOf(lab.predict.answer));
    }
    assert.ok(at.size >= 2, lab.id + ': the right judgement moves between learners');
  });
});

/* LUAT-PHONG-THU 18: the form of the options never points at the answer (vi and en, predict and every new question).
 *  - an explaining bracket "(lấy 1010 trừ 940)" sits on every option or on none (a formula like Ca(SO₄)₂ has no space inside);
 *  - the right option is never the odd one out: not the only one with a calculation or a reason ("vì", "because", "since"),
 *    nor the only one without, when all the others have it;
 *  - its length stays between half the shortest and twice the longest of the others.
 * The reason a wrong option is wrong goes in its hint. */
test('no answer leak through the form of the options: brackets, calculations, reasons, length', () => {
  const { KL } = env();
  const PAR = /\([^()]*\s[^()]*\)/, CALC = /\d\s*[−+×:=<>]\s*\d|\d\s+-\s+\d|\d\s*!=\s*\d/;
  const WHY = { vi: /(^|[\s,])vì\s/i, en: /\b(because|since)\b/i };
  KL.labs.all().forEach((lab) => {
    const sets = [[lab.id + '/predict', lab.predict.options, lab.predict.answer]]
      .concat(lab.transfer.map((q) => [q.id, q.options.map((o) => o.text), q.correct]));
    sets.forEach(([where, texts, right]) => ['vi', 'en'].forEach((l) => {
      const n = texts.filter((t) => PAR.test(t[l])).length;
      assert.ok(n === 0 || n === texts.length, where + ' (' + l + '): ' + n + ' of ' + texts.length + ' options have an explaining "(…)"');
      [['a calculation', CALC], ['a reason', WHY[l]]].forEach(([what, re]) => {
        const has = texts.map((t) => re.test(t[l])), m = has.filter(Boolean).length;
        assert.ok(!(has[right] && m === 1), where + ' (' + l + '): only the right option has ' + what);
        assert.ok(!(!has[right] && texts.length > 2 && m === texts.length - 1), where + ' (' + l + '): every wrong option has ' + what + ', the right one not');
      });
      const len = texts.map((t) => t[l].length), others = len.filter((_, i) => i !== right);
      assert.ok(len[right] <= 2 * Math.max(...others) && len[right] >= 0.5 * Math.min(...others), where + ' (' + l + '): the right option stands out by length ' + len.join(','));
    }));
  });
});

/* LUAT-PHONG-THU 20: every line of text in a picture (the English line too) sits inside the picture, nothing cut at an edge. */
test('every picture: no text line cut at the top or bottom edge', () => {
  const { KL } = env();
  KL.labs.all().forEach((lab) => {
    const pics = [['base', lab.base.draw()]];
    lab.model.controls.reduce((acc, c) => acc.flatMap((v) => c.values.map((x) => Object.assign({}, v, { [c.id]: x }))), [{}])
      .forEach((v) => pics.push([JSON.stringify(v), lab.model.draw(v)]));
    lab.transfer.forEach((q) => { if (q.draw) pics.push([q.id, q.draw()]); });
    pics.forEach(([where, svg]) => {
      const H = +svg.match(/viewBox="0 0 [\d.]+ ([\d.]+)"/)[1];
      [...svg.matchAll(/<text\b([^>]*)>([^<]*)</g)].forEach((m) => {
        const y = +((m[1].match(/\by="(-?[\d.]+)"/) || [])[1]), fs = +((m[1].match(/font-size="([\d.]+)"/) || [])[1] || 16);
        if (!isNaN(y)) assert.ok(y + 0.2 * fs <= H && y - 0.8 * fs >= 0, lab.lesson + ' ' + where + ': "' + m[2] + '" at y ' + y + ' is cut (height ' + H + ')');
      });
    });
  });
});

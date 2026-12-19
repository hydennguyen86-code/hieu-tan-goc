/* Phòng thử (js/labs.js + js/labs/*.js), Hiểu Tận Gốc 2.0 PR B: numbers drawn to scale, stable new question ids,
 * hints on every wrong answer, evidence recorded once (solo / hint) with a re-check booked on another question. */
'use strict';
const test = require('node:test');
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { load, pathScripts, ROOT } = require('./helpers');

function env() {
  const e = load({ lessons: ['m3-perimeter-area', 'm7-proportional', 'm7-proportion'], now: '2026-12-17T08:00:00Z' });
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

test('index.html loads the engine before the two labs', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const a = html.indexOf('js/labs.js'), b = html.indexOf('js/labs/m3-perimeter-area.js'), c = html.indexOf('js/labs/m7-proportional.js');
  assert.ok(a > 0 && b > a && c > a, 'script order');
});

test('each lab: real lesson and skill, ≥ 3 options, a hint on every wrong one, bilingual without Vietnamese in en', () => {
  const { KL } = env();
  const labs = KL.labs.all();
  assert.deepEqual(labs.map((l) => l.lesson).sort(), ['m3-perimeter-area', 'm7-proportional']);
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
  assert.deepEqual(ids, ['xp-pa-tiles', 'xp-pa-why', 'xp-pq-rest', 'xp-pq-condition']);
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
  const s = KL.labs.state(p, lab.lesson);
  assert.equal(KL.labs.progress(p, lab.lesson), 0);
  s.predict = 0; assert.equal(KL.labs.progress(p, lab.lesson), 1);
  s.tried = true; assert.equal(KL.labs.progress(p, lab.lesson), 2);
  s.answers['xp-pa-tiles'] = { first: true, tries: 1, done: true };
  assert.equal(KL.labs.record(p, lab, s), null, 'not before every question is done');
  s.answers['xp-pa-why'] = { first: true, tries: 1, done: true };
  const e = KL.labs.record(p, lab, s);
  assert.equal(e.r, 'solo'); assert.equal(e.src, 'explore');
  assert.equal(KL.labs.record(p, lab, s), null, 'twice -> nothing');
  assert.equal(KL.today.evidence(p)['pa-area'].length, 1);
  assert.equal(KL.labs.progress(p, lab.lesson), 3);
  const f = p.today.followups.find((x) => x.skill === 'pa-area');
  assert.ok(f && f.q !== 'xp-pa-tiles' && f.q !== 'xp-pa-why', 're-check booked with another question');
  assert.notEqual(KL.today.skillStatus(p, 'pa-area').status, 'solid', 'one lab alone is not "solid"');
  KL.store.save(); KL.store.load();
  const again = KL.store.profile(p.id);
  assert.equal(KL.labs.progress(again, lab.lesson), 3, 'kept after a reload');
  assert.equal(KL.labs.record(again, lab, KL.labs.state(again, lab.lesson)), null);
});

test('wrong then fixed counts as "hint"; another learner and the other lab stay separate', () => {
  const { KL } = env();
  const a = KL.store.createProfile('Bé A', 7), b = KL.store.createProfile('Bé B', 7);
  const lab = KL.labs.get('m7-proportional'), s = KL.labs.state(a, lab.lesson);
  s.answers['xp-pq-rest'] = { first: false, tries: 2, done: true };
  s.answers['xp-pq-condition'] = { first: true, tries: 1, done: true };
  assert.equal(KL.labs.record(a, lab, s).r, 'hint');
  assert.equal(KL.labs.progress(b, lab.lesson), 0);
  assert.ok(!(KL.today.evidence(b)['pq-direct']));
  assert.equal(KL.labs.progress(a, 'm3-perimeter-area'), 0);
});

test('cross-subject branch of a lab: the other skill exists in another subject, and its rule is written in that lesson too', () => {
  const { KL } = env();
  KL.labs.all().forEach((lab) => {
    assert.ok(!lab.use || (lab.use.vi && lab.use.en && !/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(lab.use.en)), lab.lesson + ': use');
    (lab.cross || []).forEach((c) => {
      const s = KL.today.skill(c.skill);
      assert.ok(s, lab.lesson + ': unknown skill ' + c.skill);
      assert.notEqual(KL.nodes[s.lesson].subject, KL.nodes[lab.lesson].subject, c.skill + ' is in the same subject');
      assert.ok(c.why.vi.includes(c.proof) && c.why.en.includes(c.proof), c.skill + ': the reason states the rule ' + c.proof);
      const text = fs.readFileSync(path.join(ROOT, 'lessons', s.lesson, 'lesson.js'), 'utf8');
      assert.ok(text.includes(c.proof), s.lesson + ' does not state ' + c.proof);
    });
  });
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
        const s = KL.labs.state(p, lab.lesson); s.predict = 0; s.tried = true;
        const order = KL.labs.order(p, lab.lesson);
        lab.transfer.forEach((q) => { for (let k = 0; k < 10; k++) KL.labs.answer(p, lab.lesson, q.id, order[q.id][pos]); });
        assert.ok(KL.labs.progress(p, lab.lesson) < 3, lab.lesson + ': position ' + pos + ' solved everything');
        assert.ok(!KL.today.evidence(p)[lab.skill], lab.lesson + ': position ' + pos + ' left evidence');
      }
    }
  });
});

test('answers, hints and proofs stay with their own option after the shuffle; a fixed run gives "hint", a careful one "solo"', () => {
  const { KL } = env();
  KL.labs.all().forEach((lab) => {
    const p = KL.store.createProfile('Đọc kỹ', KL.nodes[lab.lesson].grade), order = KL.labs.order(p, lab.lesson);
    lab.transfer.forEach((q) => {
      // the shown option at each place is the content option with that index: its text, its hint and the right one move together
      order[q.id].forEach((i) => assert.ok(q.options[i] && (i === q.correct || q.options[i].hint), q.id + ': option ' + i + ' has its hint'));
      const r = KL.labs.answer(p, lab.lesson, q.id, q.correct);
      assert.ok(r.done && r.first);
    });
    assert.equal(KL.today.evidence(p)[lab.skill].slice(-1)[0].r, 'solo');
    const b = KL.store.createProfile('Sửa', KL.nodes[lab.lesson].grade);
    lab.transfer.forEach((q, k) => {
      if (k === 0) { const wrong = q.options.findIndex((_, i) => i !== q.correct); assert.equal(KL.labs.answer(b, lab.lesson, q.id, wrong).done, false); }
      assert.ok(KL.labs.answer(b, lab.lesson, q.id, q.correct).done);
    });
    assert.equal(KL.today.evidence(b)[lab.skill].slice(-1)[0].r, 'hint');
    // a later question cannot be answered before the earlier one is done
    const c = KL.store.createProfile('Nhảy', KL.nodes[lab.lesson].grade), last = lab.transfer[lab.transfer.length - 1];
    assert.equal(KL.labs.answer(c, lab.lesson, last.id, last.correct), null);
  });
});

test('the order is kept after a reload (same round), dealt again after "start again", and old saved progress still works', () => {
  const { KL } = env();
  const lab = KL.labs.get('m7-proportional'), p = KL.store.createProfile('Tải lại', 7);
  const first = JSON.stringify(KL.labs.order(p, lab.lesson));
  KL.store.save(); KL.store.load();
  const again = KL.store.profile(p.id);
  assert.equal(JSON.stringify(KL.labs.order(again, lab.lesson)), first, 'same order after a reload');
  // progress saved before orders existed: answers keyed by the content index, no order
  const old = KL.store.createProfile('Cũ', 7);
  old.today = { labs: { 'm7-proportional': { predict: 1, tried: true, shown: false, values: {}, answers: { 'xp-pq-rest': { first: true, tries: 1, done: true, last: 0 } }, recorded: null } } };
  assert.equal(KL.labs.progress(old, lab.lesson), 2);
  assert.ok(KL.labs.order(old, lab.lesson)['xp-pq-condition'].length === 3);
  assert.equal(KL.labs.progress(old, lab.lesson), 2, 'dealing never changes progress');
  assert.ok(KL.labs.answer(old, lab.lesson, 'xp-pq-condition', lab.transfer[1].correct).done);
  assert.equal(KL.labs.progress(old, lab.lesson), 3);
  // a broken saved order (content changed) is dealt again instead of breaking the page
  const s = KL.labs.state(old, lab.lesson); s.order = { 'xp-pq-rest': [0, 0, 1] };
  const fixed = KL.labs.order(old, lab.lesson);
  assert.deepEqual([...fixed['xp-pq-rest']].sort(), [0, 1, 2]);
});

test('xp-pq-condition asks for a sufficient way, not a necessary condition (both languages)', () => {
  const { KL } = env();
  const q = KL.labs.get('m7-proportional').transfer.find((x) => x.id === 'xp-pq-condition');
  assert.match(q.question.vi, /chắc chắn/); assert.doesNotMatch(q.question.vi, /^Cần điều kiện/);
  assert.match(q.question.en, /surely/); assert.doesNotMatch(q.question.en, /needed/);
  assert.match(q.proof.vi, /không phải cách duy nhất/); assert.match(q.proof.en, /not the only one/);
});

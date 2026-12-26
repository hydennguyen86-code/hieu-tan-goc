'use strict';
// [AD · B7b] Manifest-driven 331-lesson parity test: verifies that with 0 lessons loaded
// in KL.lessons (using lessons/meta.js), mastery.state(), srs.due(), mastery.openAnswers(),
// and quick-gold.possible() produce 100% identical results to eager mode across ALL 331 lessons.
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

test('B7b: 331-lesson parity between eager (KL.lessons loaded) and lazy (KL.lessons empty + lessons/meta.js)', () => {
  const eager = load({ lessons: true });
  eager.run('lessons/meta.js');
  const lazy = load({ lessons: false });
  lazy.run('lessons/meta.js');

  assert.equal(eager.KL.nodeOrder.length, 448);
  assert.equal(Object.keys(lazy.KL.lessons).length, 0, 'lazy env starts with 0 lessons loaded');

  const pEager = eager.KL.store.createProfile('Parity Eager', 7);
  const pLazy = lazy.KL.store.createProfile('Parity Lazy', 7);
  const now = new Date('2026-12-20T10:00:00Z');
  const duePast = new Date('2026-12-15T10:00:00Z').toISOString();

  // Seed diverse progress across all 331 lessons in both profiles:
  // every 5th lesson started, every 7th passed, every 11th passed+long-term mastered, plus due cards & open answers
  eager.KL.nodeOrder.forEach((id, idx) => {
    const L = eager.KL.lessons[id];
    const meta = lazy.KL.lessonMeta[id];
    assert.ok(meta, 'missing lessonMeta for ' + id);

    // Compare question IDs & card IDs 1-to-1
    const eagerQIds = eager.KL.mastery.scoredQuestions(L).map(q => q.id);
    const eagerCardIds = ((L.steps.review && L.steps.review.cards) || []).map(c => c.id);
    assert.deepEqual(Array.from(meta.qIds), Array.from(eagerQIds), id + ': qIds mismatch');
    assert.deepEqual(Array.from(meta.cardIds), Array.from(eagerCardIds), id + ': cardIds mismatch');

    if (idx % 5 === 0) {
      for (const p of [pEager, pLazy]) {
        p.lessons[id] = { status: 'started', stepsDone: ['hook', 'explore'], checks: {}, answers: {}, tasks: {} };
      }
    } else if (idx % 7 === 0) {
      for (const p of [pEager, pLazy]) {
        p.lessons[id] = { status: 'done', passed: true, best: 0.9, stepsDone: eager.KL.STEPS.slice(), checks: {}, answers: {}, tasks: {} };
      }
    } else if (idx % 11 === 0) {
      for (const p of [pEager, pLazy]) {
        p.lessons[id] = { status: 'done', passed: true, best: 1, stepsDone: eager.KL.STEPS.slice(), checks: {}, answers: {}, tasks: {} };
        eagerCardIds.forEach(cid => {
          const gid = id + ':' + cid;
          p.cards[gid] = { lessonId: id, cardId: cid, seen: 2, wrongStreak: 0, fsrs: { state: 2, stability: 14, due: duePast } };
        });
      }
    }

    // Seed an open answer on the first lesson that has one
    if (meta.openIds && meta.openIds.length && idx < 20) {
      const qid = meta.openIds[0];
      for (const p of [pEager, pLazy]) {
        if (!p.lessons[id]) p.lessons[id] = { status: 'started', stepsDone: [], checks: {}, answers: {}, tasks: {} };
        p.lessons[id].answers[qid] = { first: true, tries: 1, done: true, open: { text: 'Con hiểu rồi', said: false, got: 2, n: 2, at: now.toISOString() } };
      }
    }
  });

  // Verify mastery.state() matches 100% across ALL 331 lessons (never returns 'soon'!)
  for (const id of eager.KL.nodeOrder) {
    const stE = eager.KL.mastery.state(pEager, id);
    const stL = lazy.KL.mastery.state(pLazy, id);
    assert.notEqual(stL, 'soon', id + ': lazy mastery.state must never falsely return soon');
    assert.equal(stL, stE, id + ': mastery.state mismatch (lazy=' + stL + ', eager=' + stE + ')');
  }

  // Verify srs.due() matches 100%
  assert.deepEqual(Array.from(lazy.KL.srs.due(pLazy, now)), Array.from(eager.KL.srs.due(pEager, now)), 'srs.due must match 100% with 0 lessons loaded');

  // Verify mastery.openAnswers() matches 100%
  const oaE = Array.from(eager.KL.mastery.openAnswers(pEager, 5)).map(x => ({ lesson: x.lesson, qid: x.q.id, text: x.open.text }));
  const oaL = Array.from(lazy.KL.mastery.openAnswers(pLazy, 5)).map(x => ({ lesson: x.lesson, qid: x.q.id, text: x.open.text }));
  assert.deepEqual(oaL, oaE, 'mastery.openAnswers must match 100% with 0 lessons loaded');
});

test('D1: guard.radar(), skillGraph.edges(), mastery.isUnlocked(), and rewards badges match 100% between eager and lazy (0 lessons loaded)', () => {
  const { pathScripts } = require('./helpers');
  const eager = load({ lessons: true });
  eager.run('lessons/meta.js');
  pathScripts().forEach(eager.run);
  eager.run('js/skill-graph.js');
  eager.run('js/rewards.js');

  const lazy = load({ lessons: false });
  lazy.run('lessons/meta.js');
  pathScripts().forEach(lazy.run);
  lazy.run('js/skill-graph.js');
  lazy.run('js/rewards.js');

  const pE = eager.KL.store.createProfile('Radar E', 7);
  const pL = lazy.KL.store.createProfile('Radar L', 7);
  const now = new Date('2026-12-20T10:00:00Z');

  // Seed answers across 10 lessons to populate guard.radar() and badges
  eager.KL.nodeOrder.slice(0, 10).forEach((id) => {
    const L = eager.KL.lessons[id];
    const qs = eager.KL.mastery.scoredQuestions(L);
    for (const p of [pE, pL]) {
      p.lessons[id] = { status: 'done', passed: true, best: 1, stepsDone: eager.KL.STEPS.slice(), checks: {}, answers: {}, history: {}, tasks: {} };
      qs.forEach((q, qi) => {
        const rec = { first: qi % 3 !== 0, tries: 1, done: true, at: now.toISOString() };
        p.lessons[id].answers[q.id] = rec;
        p.lessons[id].history[q.id] = { first: rec.first, at: rec.at };
      });
    }
  });

  // 1. guard.radar() parity
  const rE = JSON.parse(JSON.stringify(eager.KL.guard.radar(pE, now)));
  const rL = JSON.parse(JSON.stringify(lazy.KL.guard.radar(pL, now)));
  assert.deepEqual(rL, rE, 'guard.radar() must match 100% with 0 lessons loaded');

  // 2. skillGraph.edges() parity (including bilingual why explanations!)
  const eE = JSON.parse(JSON.stringify(eager.KL.skillGraph.edges()));
  const eL = JSON.parse(JSON.stringify(lazy.KL.skillGraph.edges()));
  assert.equal(eL.length, eE.length);
  assert.deepEqual(eL, eE, 'skillGraph.edges() must match 100% with 0 lessons loaded');

  // 3. mastery.isUnlocked() across all 331 lessons
  for (const id of eager.KL.nodeOrder) {
    assert.equal(lazy.KL.mastery.isUnlocked(pL, id), eager.KL.mastery.isUnlocked(pE, id), id + ': isUnlocked mismatch');
  }

  // 4. rewards.week() parity
  const wE = JSON.parse(JSON.stringify(eager.KL.rewards.week(pE, now)));
  const wL = JSON.parse(JSON.stringify(lazy.KL.rewards.week(pL, now)));
  assert.deepEqual(wL, wE, 'rewards.week() must match 100% with 0 lessons loaded');
});

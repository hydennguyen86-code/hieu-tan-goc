/* Hình trước, chữ sau (SPEC §21). A lesson counts as converted as soon as one reasoning-chain item has a picture;
 * from then on all the picture-first limits apply to it. PENDING lists lessons not converted yet (empty = all done). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const PENDING = [];   // every lesson is picture-first since 2026-12-03

const { KL } = load({ lessons: true });
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const YOUNG = { chain: 14, text: 20, callout: 32, check: 22, keyPoint: 8 };    // grade 3 limits, also grades 4–5
const OLDER = { chain: 24, text: 40, callout: 45, check: 35, keyPoint: 14 };   // grade 7 limits, also grades 6, 8, 9, 10, 11, 12
// grades 1–2 (docs/LOP1-LOP2.md §2.1): the child listens more than reads, so the screen carries very few words
const G1 = { chain: 8, text: 12, callout: 20, check: 12, keyPoint: 5, prompt: 12, option: 4, feedback: 20, blocks: 10 };
const G2 = { chain: 10, text: 15, callout: 24, check: 15, keyPoint: 6, prompt: 15, option: 6, feedback: 25, blocks: 12 };
const LIMITS = { 1: G1, 2: G2, 3: YOUNG, 4: YOUNG, 5: YOUNG, 6: OLDER, 7: OLDER, 8: OLDER, 9: OLDER, 10: OLDER, 11: OLDER, 12: OLDER };
const chains = (id) => KL.lessons[id].steps.why.blocks.filter((b) => b.type === 'chain');
const converted = (id) => chains(id).some((b) => b.items.some((it) => it && it.svg));

KL.nodeOrder.filter((id) => KL.lessons[id] && converted(id)).forEach((id) => {
  const s = KL.lessons[id].steps, L = LIMITS[KL.nodes[id].grade];
  test(id + ': every reasoning-chain step is a picture with a short line under it', () => {
    chains(id).forEach((b) => b.items.forEach((it, i) => {
      assert.ok(it.svg && it.alt && it.text, id + ' chain item ' + i + ' needs { svg, alt, text }');
      assert.ok(words(it.text.vi) <= L.chain, id + ' chain item too long (' + words(it.text.vi) + ' > ' + L.chain + ' words): ' + it.text.vi);
    }));
  });
  test(id + ': little text in the why step', () => {
    s.why.blocks.forEach((b) => {
      if (b.type === 'text') assert.ok(words(b.text.vi) <= L.text, id + ' text block too long: ' + b.text.vi);
      if (b.type === 'callout') assert.ok(words(b.text.vi) <= L.callout, id + ' callout too long: ' + b.text.vi);
      if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= L.check, id + ' check prompt too long: ' + b.question.prompt.vi);
    });
  });
  test(id + ': key points are picture cards', () => {
    assert.ok(s.summary.keyPoints.length >= 3 && s.summary.keyPoints.length <= 6);
    s.summary.keyPoints.forEach((k) => {
      assert.ok(k.svg && k.alt && k.text, id + ' key point needs { svg, alt, text }');
      assert.ok(words(k.text.vi) <= L.keyPoint, id + ' key point too long: ' + k.text.vi);
    });
  });
});

KL.nodeOrder.filter((id) => KL.lessons[id] && KL.isEarly(KL.nodes[id].grade)).forEach((id) => {
  const s = KL.lessons[id].steps, L = LIMITS[KL.nodes[id].grade];
  const qs = s.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(s.practice.questions, s.apply.questions);
  test(id + ': grade ' + KL.nodes[id].grade + ' screens carry very few words (questions, answers, feedback)', () => {
    assert.ok(s.why.blocks.length <= L.blocks, id + ' why step has ' + s.why.blocks.length + ' blocks (> ' + L.blocks + ')');
    assert.ok(words(s.hook.prompt.vi) <= L.prompt, id + ' hook prompt too long: ' + s.hook.prompt.vi);
    // the first screen is read out as scenario + prompt: keep the scenario as short as a question (review of PR #42)
    assert.ok(words(s.hook.scenario.vi) <= L.prompt, id + ' hook scenario too long: ' + s.hook.scenario.vi);
    assert.ok(words(s.hook.reveal.vi) <= L.feedback, id + ' hook reveal too long: ' + s.hook.reveal.vi);
    s.hook.options.forEach((o) => assert.ok(words(o.text.vi) <= L.option, id + ' hook option too long: ' + o.text.vi));
    qs.forEach((q) => {
      assert.ok(words(q.prompt.vi) <= L.prompt, id + ' ' + q.id + ' prompt too long: ' + q.prompt.vi);
      assert.ok(words(q.explain.vi) <= L.feedback, id + ' ' + q.id + ' explain too long: ' + q.explain.vi);
      (q.options || []).forEach((o) => {
        assert.ok(words(o.text.vi) <= L.option, id + ' ' + q.id + ' option too long: ' + o.text.vi);
        assert.ok(words(o.feedback.vi) <= L.feedback, id + ' ' + q.id + ' feedback too long: ' + o.feedback.vi);
      });
    });
  });
  test(id + ': grade-1/2 answers are big picture buttons, every spoken text reads cleanly', () => {
    qs.concat([s.hook]).forEach((q) => (q.options || []).forEach((o) => assert.ok(o.svg && o.alt, id + ' ' + (q.id || 'hook') + ' answer "' + o.text.vi + '" needs a picture { svg, alt }')));
    const spoken = [];
    (function walk(v) {
      if (!v || typeof v !== 'object') return;
      if (typeof v.vi === 'string' && typeof v.en === 'string') { spoken.push(KL.speak.textFor(v, 'vi')); return; }
      Object.keys(v).forEach((k) => { if (k !== 'svg') walk(v[k]); });
    })(s);
    spoken.forEach((x) => assert.ok(!/[=<>+×÷*_#\[\]{}|]/.test(x), id + ': symbol left in spoken text: ' + x));
  });
});

test('every lesson is picture-first except the ones still pending', () => {
  const missing = KL.nodeOrder.filter((id) => KL.lessons[id] && !converted(id) && PENDING.indexOf(id) < 0);
  assert.equal(missing.join(', '), '');
});

test('bilingual stays the default from grade 4; each learner keeps their own language choice', () => {
  const { KL: K } = load();
  const kid3 = K.store.createProfile('Bé', 3), kid7 = K.store.createProfile('Anh', 7), kid1 = K.store.createProfile('Bin', 1), kid2 = K.store.createProfile('Na', 2);
  assert.equal(K.store.langFor(kid3), 'vi', 'grade 3 without a choice starts in Vietnamese (HTG 2.0), English one tap away');
  assert.equal(K.store.langFor(kid7), 'both');
  assert.equal(K.store.langFor(kid1), 'vi', 'grade 1 starts in Vietnamese only (cannot read yet)');
  assert.equal(K.store.langFor(kid2), 'vi', 'grade 2 starts in Vietnamese only');
  K.store.setActive(kid1.id); K.store.setLang('both');
  assert.equal(K.store.langFor(kid1), 'both', 'a grade-1 learner can still switch to bilingual');
  K.store.setActive(kid3.id); K.store.setLang('vi');
  K.store.setActive(kid7.id); K.store.setLang('en');
  assert.equal(K.store.langFor(kid3), 'vi');
  assert.equal(K.store.langFor(kid7), 'en');
  K.store.load();
  assert.equal(K.store.langFor(K.store.profile(kid3.id)), 'vi', 'choice survives reload');
});

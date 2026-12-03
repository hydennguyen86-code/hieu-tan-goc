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
const OLDER = { chain: 24, text: 40, callout: 45, check: 35, keyPoint: 14 };   // grade 7 limits, also grades 6, 8, 9
const LIMITS = { 3: YOUNG, 4: YOUNG, 5: YOUNG, 6: OLDER, 7: OLDER, 8: OLDER, 9: OLDER };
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

test('every lesson is picture-first except the ones still pending', () => {
  const missing = KL.nodeOrder.filter((id) => KL.lessons[id] && !converted(id) && PENDING.indexOf(id) < 0);
  assert.equal(missing.join(', '), '');
});

test('bilingual stays the default; each learner keeps their own language choice', () => {
  const { KL: K } = load();
  const kid3 = K.store.createProfile('Bé', 3), kid7 = K.store.createProfile('Anh', 7);
  assert.equal(K.store.langFor(kid3), 'both');
  assert.equal(K.store.langFor(kid7), 'both');
  K.store.setActive(kid3.id); K.store.setLang('vi');
  K.store.setActive(kid7.id); K.store.setLang('en');
  assert.equal(K.store.langFor(kid3), 'vi');
  assert.equal(K.store.langFor(kid7), 'en');
  K.store.load();
  assert.equal(K.store.langFor(K.store.profile(kid3.id)), 'vi', 'choice survives reload');
});

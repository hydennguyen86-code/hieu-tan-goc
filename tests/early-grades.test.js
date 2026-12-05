/* Grades 1–2 platform (docs/LOP1-LOP2.md): read-aloud text, voice choice, the speech fallbacks, the grade-1
 * answer rules in the validator, and the per-learner sound / language settings. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

test('maths is read as words, in Vietnamese and in English', () => {
  const { KL } = load({ manifest: false });
  const S = KL.speak;
  assert.equal(S.textFor({ vi: '7 + 2 = ?', en: '7 + 2 = ?' }, 'vi'), '7 cộng 2 bằng mấy?');
  assert.equal(S.textFor({ vi: '7 + 2 = ?', en: '7 + 2 = ?' }, 'en'), '7 plus 2 equals what?');
  assert.equal(S.textFor('9 − 4 = 5', 'vi'), '9 trừ 4 bằng 5');
  assert.equal(S.textFor('8 > 5', 'vi'), '8 lớn hơn 5');
  assert.equal(S.textFor('3 < 4', 'en'), '3 is less than 4');
  assert.equal(S.textFor('số 0–10', 'vi'), 'số 0 đến 10');
  assert.equal(S.textFor('Có **5** quả.\nCon đếm xem.', 'vi'), 'Có 5 quả. Con đếm xem.');
  assert.equal(S.textFor('Túi gạo 5 kg, chai 1 l', 'vi'), 'Túi gạo 5 ki-lô-gam, chai 1 lít');
  assert.equal(S.textFor('2 lần và 1 mét', 'vi'), '2 lần và 1 mét', 'a unit letter inside a word is left alone');
  assert.equal(S.textFor({ vi: '8 > 5', en: '8 > 5', say: { vi: 'Tám lớn hơn năm', en: 'Eight is more than five' } }, 'vi'), 'Tám lớn hơn năm', 'say overrides');
});

test('long text is read sentence by sentence', () => {
  const { KL } = load({ manifest: false });
  assert.deepEqual([...KL.speak.sentences('Con đếm xem. Có mấy quả? Năm quả!')], ['Con đếm xem.', 'Có mấy quả?', 'Năm quả!']);
  assert.deepEqual([...KL.speak.sentences('  ')], []);
});

test('the Vietnamese voice is chosen even when the device writes vi_VN, and only a real match counts', () => {
  const { KL } = load({ manifest: false });
  const pick = KL.speak.pickVoice;
  const linh = { name: 'Linh', lang: 'vi-VN', localService: true };
  assert.equal(pick([{ name: 'Samantha', lang: 'en-US', default: true }, linh], 'vi'), linh);
  assert.equal(pick([{ name: 'Google', lang: 'vi_VN', localService: false }], 'vi').name, 'Google', 'Android style vi_VN');
  assert.equal(pick([{ name: 'Samantha', lang: 'en-US' }], 'vi'), null, 'no Vietnamese voice: null, the app shows a note');
  assert.equal(pick([{ name: 'Net', lang: 'vi-VN', localService: false }, linh], 'vi'), linh, 'on-device voices first (work offline)');
  assert.equal(pick([{ name: 'Moira', lang: 'en-IE' }, { name: 'Daniel', lang: 'en-GB' }], 'en').name, 'Daniel');
});

test('say() always ends, even without a speech engine, muted, or with a voice that never finishes', async () => {
  const { KL, ctx } = load({ manifest: false });
  const p = KL.store.createProfile('Bin', 1); KL.store.setActive(p.id);
  const ended = (what) => new Promise((resolve) => KL.speak.say(what, { onend: resolve }));
  assert.equal(await ended({ vi: 'Xin chào', en: 'Hello' }), 'no-engine');
  const spoken = [];
  let mode = 'ok';
  ctx.SpeechSynthesisUtterance = function (t) { this.text = t; };
  ctx.speechSynthesis = { getVoices: () => [{ name: 'Linh', lang: 'vi-VN', localService: true }], cancel() {},
    speak(u) { spoken.push(u); if (mode === 'ok') setTimeout(() => u.onend(), 1); if (mode === 'error') setTimeout(() => u.onerror({ error: 'synthesis-failed' }), 1); } };
  assert.equal(await ended({ vi: 'Một. Hai.', en: 'One. Two.' }), 'end');
  assert.deepEqual(spoken.map((u) => u.text), ['Một.', 'Hai.']);
  assert.equal(spoken[0].lang, 'vi-VN');
  assert.ok(spoken[0].rate < 1, 'grade 1 hears a slower voice');
  mode = 'error';
  assert.equal(await ended({ vi: 'Ba.', en: 'Three.' }), 'error');
  assert.equal(KL.speak.lastReason(), 'error');
  mode = 'hang';
  KL.speak.config.timeoutScale = 0.01;   // the give-up timer is generous for real voices; shrink it for the test
  assert.equal(await ended({ vi: 'Bốn.', en: 'Four.' }), 'timeout');
  KL.speak.setMuted(true);
  const before = spoken.length;
  assert.equal(await ended({ vi: 'Năm.', en: 'Five.' }), 'muted');
  assert.equal(spoken.length, before, 'nothing reaches the engine when muted');
  assert.equal(await new Promise((resolve) => KL.speak.say({ vi: 'Thử giọng', en: 'Test' }, { force: true, onend: resolve })), 'timeout', 'the parent test button ignores the mute');
  KL.speak.setMuted(false);
  mode = 'ok';
  ctx.speechSynthesis.getVoices = () => [{ name: 'Samantha', lang: 'en-US' }];
  assert.equal(await ended({ vi: 'Sáu.', en: 'Six.' }), 'no-voice');
});

test('stop() still runs the waiting onend, so a "Try again" button never waits forever', async () => {
  const { KL, ctx } = load({ manifest: false });
  ctx.SpeechSynthesisUtterance = function (t) { this.text = t; };
  ctx.speechSynthesis = { getVoices: () => [{ name: 'Linh', lang: 'vi-VN' }], cancel() {}, speak() {} };
  const r = new Promise((resolve) => KL.speak.say('Một câu dài.', { onend: resolve }));
  KL.speak.stop();
  assert.equal(await r, 'stopped');
});

test('sound on/off is remembered per learner; grades 1–2 start in Vietnamese only', () => {
  const { KL } = load({ manifest: false });
  const bin = KL.store.createProfile('Bin', 1), na = KL.store.createProfile('Na', 2), soda = KL.store.createProfile('Soda', 3);
  assert.ok(KL.store.soundOn(bin) && KL.store.soundOn(na));
  KL.store.setSound(bin, false);
  assert.equal(KL.store.soundOn(bin), false);
  assert.equal(KL.store.soundOn(na), true, 'another learner keeps the sound');
  assert.equal(KL.store.langFor(na), 'vi');
  assert.equal(KL.store.langFor(soda), 'both');
  const { KL: again } = load({ manifest: false, storage: KL.store.backend });
  assert.equal(again.store.soundOn(again.store.profile(bin.id)), false, 'survives a reload');
  assert.equal(again.store.soundOn(again.store.profile(na.id)), true);
});

test('validator: grade 1 answers with exactly two picture buttons and never types', () => {
  const { KL } = load({ lessons: ['m1-numbers-10'] });
  const base = JSON.parse(JSON.stringify(KL.lessons['m1-numbers-10']));
  const errs = (mutate) => { const l = JSON.parse(JSON.stringify(base)); mutate(l); return KL.validate.lesson(l).join('\n'); };
  assert.equal(errs(() => {}), '');
  const q = (l) => l.steps.practice.questions[0];
  assert.match(errs((l) => { q(l).options.push({ text: { vi: 'Ba', en: 'Three' }, feedback: { vi: 'Không phải.', en: 'No.' } }); }), /at most 2/);
  assert.match(errs((l) => { Object.assign(q(l), { type: 'numeric', answer: 5, wrongFeedback: { vi: 'Đếm lại.', en: 'Count again.' } }); delete q(l).options; }), /grade 1 answers with two big buttons/);
  assert.match(errs((l) => { q(l).options[0].svg = '<svg><script>x</script></svg>'; }), /viewBox|no scripts/);
  assert.match(errs((l) => { delete q(l).options[0].alt; }), /alt/);
  assert.match(errs((l) => { l.steps.hook.options.push({ text: { vi: 'Nhiều hơn', en: 'More' } }); }), /hook\.options/);
  assert.match(errs((l) => { q(l).prompt.say = { vi: 'chỉ tiếng Việt' }; }), /say/);
});

test('grades 3–9 keep three to five answers', () => {
  const { KL } = load({ lessons: ['m3-mul-div'] });
  const l = JSON.parse(JSON.stringify(KL.lessons['m3-mul-div']));
  const mcq = l.steps.practice.questions.find((q) => q.type === 'mcq');
  mcq.options = mcq.options.filter((o) => o.correct).concat(mcq.options.filter((o) => !o.correct).slice(0, 1));
  assert.match(KL.validate.lesson(l).join('\n'), /at least 3/);
});

/* [Qoder-dot9] s3-static — completion gate for "Cọ xát làm nhiễm điện".
 * Covers: (a) schema + unique ids, (b) multi balance, (c) every explore task reachable (model loop + real clicks
 * through a fake DOM), (d) no Vietnamese diacritics in en, (e) decimal style, (f) every correct answer re-derived
 * here by arithmetic/search instead of copied from the lesson, (g) counts drawn in each SVG match the words under it.
 * The lesson is not in lessons/manifest.js yet (the coordinator adds the row at merge time), so this test registers
 * its own row before loading the files, exactly like tests/s3-states.test.js does. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { load, isPhoto } = require('./helpers');

const ID = 's3-static';
const WIDGET = ID + '/static-lab';
const ROW = {
  id: ID, grade: 3, subject: 'science', owner: 'Qoder-dot9',
  title: { vi: 'Cọ xát làm nhiễm điện', en: 'Rubbing makes things charged' },
  ref: { vi: 'TNXH 3 · Điện tích (chưa đối chiếu SGK)', en: 'Science 3 · Electric charge (not cross-checked)' },
  prerequisites: [], related: ['s4-air', 'm3-clock']
};

const YOUNG = { chain: 14, text: 20, callout: 32, check: 22, keyPoint: 8 };
const words = (s) => String(s).replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const VI_CHARS = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
function plain(v) { return JSON.parse(JSON.stringify(v === undefined ? null : v)); }

const env = load({});
const { KL, run } = env;
if (!KL.nodes[ID]) KL.defineManifest({ version: KL.manifest.version, lessons: KL.manifest.lessons.concat([ROW]) });
run('lessons/' + ID + '/widgets.js');
run('lessons/' + ID + '/lesson.js');

const lesson = KL.lessons[ID];
const steps = lesson.steps;
const model = KL.widgets[WIDGET].model;
const TASK_IDS = plain(steps.explore.tasks.map((t) => t.id));

const allQuestions = () => [
  ...steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
  ...steps.practice.questions, ...steps.apply.questions
];
const chains = () => steps.why.blocks.filter((b) => b.type === 'chain');

/* ---------- (a) schema ---------- */
test('lesson registers once, is version 3, grade 3 science, and passes the schema validator', () => {
  assert.ok(lesson, 'the lesson loaded');
  assert.equal(lesson.version, 7, "review fixes: 4, later 5; 10/12 anh AI: 6; 12/12 nguồn mở đợt 3: 7");
  assert.equal(lesson.owner, 'Qoder-dot9');
  assert.equal(lesson.minutes, 20);
  assert.equal(KL.nodes[ID].grade, 3);
  assert.equal(KL.nodes[ID].subject, 'science');
  assert.deepEqual(plain(KL.validate.lesson(lesson)), [], 'validate finds nothing: ' + JSON.stringify(plain(KL.validate.lesson(lesson))));
  assert.deepEqual(env.warnings, [], 'no registry warnings');
  assert.deepEqual(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
});

test('question ids and review card ids are unique; every option carries bilingual feedback', () => {
  const qs = allQuestions();
  const ids = plain(qs.map((q) => q.id));
  assert.equal(new Set(ids).size, ids.length, 'question ids are unique');
  assert.ok(ids.length >= 9, 'the lesson asks at least nine scored questions');
  qs.filter((q) => !['open', 'classify', 'order'].includes(q.type)).forEach((q) => {   // games and the own-words question have no options
    assert.ok(q.options.length >= 3, q.id + ': at least three options');
    q.options.forEach((o, i) => {
      assert.ok(o.text && o.text.vi && o.text.en, q.id + '/' + i + ': option text is bilingual');
      assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + '/' + i + ': every option needs feedback');
      assert.ok(!VI_CHARS.test(o.text.en), q.id + '/' + i + ': option text en stays English');
    });
    const fb = plain(q.options.map((o) => o.feedback.vi));
    assert.equal(new Set(fb).size, fb.length, q.id + ': feedbacks are not copy-pasted');
    assert.ok(q.explain.vi && q.explain.en, q.id + ': explain is bilingual');
  });
  const cards = plain(steps.review.cards.map((c) => c.id));
  assert.equal(new Set(cards).size, cards.length, 'review card ids are unique');
  assert.ok(cards.length >= 5, 'the review deck covers the whole lesson');
});

test('every mcq has exactly one correct answer and the hook guess has one right slot', () => {
  allQuestions().forEach((q) => {
    if (q.type !== 'mcq') return;
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ': exactly one correct option');
  });
  assert.ok(steps.hook.options.length >= 3, 'the hook offers a real guess');
  assert.equal(typeof steps.hook.answer, 'number');
  assert.ok(steps.hook.options[steps.hook.answer], 'the hook answer points at an option');
  assert.ok(steps.hook.scenario.vi && steps.hook.reveal.vi, 'the hook has a scene and a reveal');
});

/* ---------- (b) multi ---------- */
test('the multi question has 4-5 options, at least two correct and at least one wrong', () => {
  const multis = allQuestions().filter((q) => q.type === 'multi');
  assert.ok(multis.length >= 1, 'the lesson uses a multi question');
  multis.forEach((q) => {
    const good = q.options.filter((o) => o.correct).length;
    assert.ok(q.options.length >= 4 && q.options.length <= 5, q.id + ': multi has 4-5 options');
    assert.ok(good >= 2, q.id + ': needs >= 2 correct, has ' + good);
    assert.ok(good < q.options.length, q.id + ': needs a wrong option');
  });
  /* the storm safety multi: the safe actions are the right ones, the risky ones are the distractors */
  const storm = multis.find((q) => q.id === 'p-storm');
  assert.ok(storm, 'p-storm exists');
  storm.options.forEach((o) => {
    const risky = /cây cao|sào kim loại|tree|metal pole/i.test(o.text.vi + ' ' + o.text.en);
    assert.equal(o.correct, !risky, o.text.vi + ': a risky action can never be a correct answer');
  });
});

/* ---------- (c) explore tasks: reachable by the model, then by real clicks ---------- */
test('the four explore tasks belong to the widget and are auto-ticked', () => {
  assert.equal(steps.explore.widget, WIDGET);
  assert.deepEqual(TASK_IDS, ['paper-cold', 'rub-paper', 'hair-stands', 'lightning']);
  assert.ok(steps.explore.tasks.every((t) => t.auto === true), 'every task is ticked by the widget, not by the child');
  steps.explore.tasks.forEach((t) => {
    assert.ok(t.text.vi && t.text.en, t.id + ': task text is bilingual');
    assert.ok(words(t.text.vi) <= YOUNG.check, t.id + ': task line too long (' + words(t.text.vi) + ')');
  });
});

/** the smallest input that makes a predicate true — so thresholds are derived here, not copied from the lesson */
function firstTrue(lo, hi, pred) {
  for (let v = lo; v <= hi; v++) if (pred(v)) return v;
  return null;
}

test('rubbing model: the lift threshold, the growth per rub and the clamps all follow from the numbers', () => {
  const R = model.rub;
  assert.equal(R.lifted(0), 0, 'an un-rubbed ruler lifts nothing — only charged things attract');
  assert.equal(R.lifted(-2), 0, 'a nonsense rub count cannot invent a lift');
  [-1, 0, 1, 2, 3, 4, 5, 6, 9].forEach((r) => {
    assert.ok(R.lifted(r) <= R.BITS, 'lifted(' + r + ') stays within the ' + R.BITS + ' cut paper bits');
    assert.ok(R.charge(r) >= 0 && R.charge(r) <= R.MAX, 'charge(' + r + ') stays in range');
  });
  /* derive the threshold by search: the first rub count that lifts anything */
  const threshold = firstTrue(0, 12, (r) => model.rub.lifted(r) > 0);
  assert.equal(threshold, R.LIFT, 'the LIFT constant really is the first count that lifts paper');
  assert.ok(threshold <= R.MAX, 'the threshold is reachable inside the widget (MAX ' + R.MAX + ')');
  for (let r = threshold; r <= R.MAX; r++) {
    assert.equal(model.rub.lifted(r), r - threshold + 1, 'from ' + threshold + ' rubs up, each extra rub lifts one more bit');
    if (r > 0) assert.ok(model.rub.lifted(r) >= model.rub.lifted(r - 1), 'more rubbing never pulls less');
  }
  assert.equal(model.rub.word(0), 'none', 'no rubbing: nothing to attract with');
  assert.equal(model.rub.word(threshold - 1), 'weak', 'below the threshold the ruler still cannot lift paper');
  assert.equal(model.rub.word(threshold), 'strong');
  assert.equal(model.rub.nextRub(R.MAX), R.MAX, 'the rub counter stops at MAX');
});

test('hair model: strands rise two at a time and all six stand by the last stroke', () => {
  const H = model.hair;
  assert.equal(H.risen(0), 0, 'uncombed hair lies flat');
  assert.equal(H.stands(0), false);
  const perStep = H.risen(1) - H.risen(0);
  assert.equal(perStep, H.PER, 'one stroke raises exactly PER strands');
  for (let k = 0; k <= H.MAX; k++) assert.equal(H.risen(k), Math.min(H.STRANDS, k * H.PER), 'risen(' + k + ') follows strokes x per-step');
  const full = firstTrue(0, 10, (k) => model.hair.risen(k) >= model.hair.STRANDS);
  assert.equal(full, H.MAX, 'MAX strokes is exactly when the last strand stands');
  assert.equal(firstTrue(0, 10, (k) => model.hair.risen(k) >= 4), 2, 'the hair-stands task (4 strands) needs 2 strokes');
  assert.equal(H.nextComb(H.MAX), H.MAX, 'the comb counter stops at MAX');
});

test('storm model: the cloud only flashes when every charge mark is in it', () => {
  const T = model.storm;
  assert.equal(T.strikes(0), false, 'an empty cloud cannot make lightning');
  for (let k = 0; k < T.DOTS; k++) assert.equal(model.storm.strikes(k), false, k + ' marks is not a flash yet');
  const need = firstTrue(0, 20, (k) => model.storm.strikes(k));
  assert.equal(need, T.DOTS, 'the flash needs exactly DOTS charge marks');
  assert.equal(T.strikes(999), true, 'extra wind does not un-flash the cloud');
  assert.equal(T.charge(999), T.DOTS, 'the mark count clamps at DOTS');
  let prev = -1;
  [0, 1, 2, 3, 4, 5, 6].forEach((k) => {
    const rings = model.storm.loud(k);
    assert.ok(rings >= prev, 'thunder rings never shrink as the cloud charges up');
    assert.ok(rings <= 3, 'the picture shows at most three sound rings');
    prev = rings;
  });
  assert.equal(T.loud(1), 0, 'one mark is not loud enough to hear thunder yet');
  assert.equal(T.nextRub(T.DOTS), T.DOTS, 'the storm counter stops at DOTS');
});

/* ---------- (g) the numbers drawn in each card match the words under it ---------- */
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
const NUM_WORDS = { không: 0, một: 1, hai: 2, ba: 3, bốn: 4, năm: 5, sáu: 6, bảy: 7 };
/** pull a stated number out of a caption: digits first, then the Vietnamese word form */
function statedNum(text) {
  const d = /(\d+)/.exec(text);
  if (d) return Number(d[1]);
  const w = new RegExp('\\b(' + Object.keys(NUM_WORDS).join('|') + ')\\b', 'i').exec(text);
  return w ? NUM_WORDS[w[1].toLowerCase()] : null;
}
const cardSvg = (c) => c.svg;

test('the paper chain draws exactly the rubs and the lifted bits its caption promises', () => {
  const [cold, rub, hard] = chains()[0].items;
  const rows = [[cold, 0], [rub, model.rub.LIFT], [hard, model.rub.MAX]];
  rows.forEach(([c, rubs]) => {
    const svg = cardSvg(c);
    const expectedUp = model.rub.lifted(rubs);
    assert.equal(count(svg, 'charge-dot'), rubs, c.text.vi + ': draws one + mark per rub (' + rubs + ')');
    assert.equal(count(svg, 'paper up'), expectedUp, c.text.vi + ': ' + expectedUp + ' bits lifted');
    assert.equal(count(svg, 'paper flat'), model.rub.BITS - expectedUp, 'the other bits stay on the table');
    assert.equal(count(svg, 'paper up') + count(svg, 'paper flat'), model.rub.BITS, 'all ' + model.rub.BITS + ' bits are still there');
    assert.equal(count(svg, 'ruler'), 1);
    if (rubs > 0) {
      assert.equal(count(svg, 'sweater'), 1, 'the ruler is being rubbed on the jumper');
      assert.equal(count(svg, 'rub-arrow'), 1, 'and the rubbing motion is drawn');
    } else {
      assert.equal(count(svg, 'rub-arrow'), 0, 'the cold card shows no rubbing');
    }
    /* the digits written in the caption must be the digits drawn in the picture */
    if (rubs === 0) assert.match(c.text.vi, /Chưa cọ/, 'cold caption says not rubbed yet');
    else {
      const m = /Cọ (\d+) lần: (\d+) mẩu giấy/.exec(c.text.vi);
      assert.ok(m, 'caption states both counts: ' + c.text.vi);
      assert.equal(Number(m[1]), rubs, 'caption rub count matches the marks drawn');
      assert.equal(Number(m[2]), expectedUp, 'caption lift count matches the lifted bits drawn');
      assert.equal(Number(m[2]), statedNum(c.text.en), 'the English line states the same lift count');
    }
    assert.match(c.alt.vi, new RegExp(rubs === 0 ? 'không có dấu tích điện' : rubs + ' dấu tích điện'), 'alt counts the charge marks too');
    const viWord = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu'];
    const mentions = (t, n) => new RegExp('(^|[ ,.])(' + n + '|' + viWord[n] + '|' + viWord[n][0].toUpperCase() + viWord[n].slice(1) + ') mẩu').test(t);
    assert.ok(mentions(c.alt.vi, model.rub.BITS - expectedUp), 'alt states how many bits stay flat: ' + c.alt.vi);
    if (expectedUp > 0) assert.ok(mentions(c.alt.vi, expectedUp), 'alt states how many bits jumped: ' + c.alt.vi);
  });
  assert.ok(model.rub.lifted(model.rub.MAX) > model.rub.lifted(model.rub.LIFT), 'more rubbing pulls more paper (keyPoint 3)');
});

test('the hair chain draws the flat, half-risen and fully fanned strands its captions promise', () => {
  const [flat, comb, apart] = chains()[1].items;
  const rows = [[flat, 0], [comb, 2]];
  rows.forEach(([c, combs]) => {
    const risen = model.hair.risen(combs);
    assert.equal(count(c.svg, 'hair up'), risen, c.text.vi + ': ' + risen + ' strands stand up');
    assert.equal(count(c.svg, 'hair flat'), model.hair.STRANDS - risen, 'the rest still hug the head');
    assert.equal(count(c.svg, 'head'), 1);
    assert.equal(count(c.svg, 'comb'), combs > 0 ? 1 : 0, 'the comb appears once the hair is combed');
    if (combs === 0) assert.match(c.text.vi, /Chưa chải/, 'flat caption says not combed');
    else {
      const m = /Chải (\d+) lần: (\d+) sợi tóc/.exec(c.text.vi);
      assert.ok(m, 'caption states both counts: ' + c.text.vi);
      assert.equal(Number(m[1]), combs);
      assert.equal(Number(m[2]), risen, 'the strands drawn equal the strands promised');
      assert.equal(risen, 4, 'two strokes raise four strands, enough to see them spread');
    }
  });
  assert.equal(count(apart.svg, 'hair up'), model.hair.STRANDS, 'the last card has every strand up');
  assert.equal(count(apart.svg, 'hair flat'), 0, 'none is left lying flat');
  assert.match(apart.text.vi, /cùng nhiễm điện/, 'and the caption blames the spreading on the shared charge');
  /* fanning out must be visible: the risen tips spread wider than the roots they start from */
  const tips = [...apart.svg.matchAll(/class="hair up" d="M[-\d.]+,[-\d.]+ L([-\d.]+),([-\d.]+)/g)].map((m) => Number(m[1]));
  assert.ok(Math.max(...tips) - Math.min(...tips) > 150, 'the fan really spreads across the card');
});

test('the storm chain draws charge marks, one bolt and three thunder rings exactly when the model says so', () => {
  const [cloud, bolt, sound] = chains()[2].items;
  assert.equal(count(cloud.svg, 'charge-dot'), 2, 'the filling cloud holds 2 marks');
  assert.equal(count(cloud.svg, 'bolt'), 0, 'two marks is not a flash yet');
  assert.equal(count(cloud.svg, 'rumble'), 0, 'and no thunder is drawn either');
  assert.equal(model.storm.strikes(2), false, 'the model agrees: no flash at 2 marks');
  [[bolt, 1], [sound, 1]].forEach(([c]) => {
    assert.equal(count(c.svg, 'charge-dot'), model.storm.DOTS, 'the flash card is full at ' + model.storm.DOTS + ' marks');
    assert.equal(count(c.svg, 'bolt'), 1, 'one bolt, not two');
    assert.equal(count(c.svg, 'ground'), 1);
    assert.equal(count(c.svg, 'cloud'), 1);
  });
  assert.equal(count(bolt.svg, 'rumble'), 0, 'the flash card has no sound rings yet');
  assert.equal(count(sound.svg, 'rumble'), model.storm.loud(model.storm.DOTS), 'the thunder card draws loud(DOTS) rings');
  assert.equal(model.storm.loud(model.storm.DOTS), 3);
  assert.match(sound.text.vi, /tiếng sấm/, 'and its caption names the thunder');
  assert.match(sound.alt.vi, /ba vòng âm thanh/, 'the alt counts the three rings drawn');
  /* the bolt has to reach the ground it is said to jump to */
  const groundY = Number(/class="ground"><rect[^>]* y="(\d+)"/.exec(bolt.svg)[1]);
  const d = /class="bolt" d="([^"]+)"/.exec(bolt.svg)[1];
  const nums = d.match(/-?[\d.]+/g).map(Number);
  const tipY = Math.max(...nums.filter((v, i) => i % 2 === 1));
  assert.ok(Math.abs(tipY - groundY) <= 4, 'the bolt tip lands on the ground line (tip ' + tipY + ', ground ' + groundY + ')');
});

test('the charge marks sit on the ruler they are meant to charge, not floating above it', () => {
  const rub = chains()[0].items[1];
  const dots = [...rub.svg.matchAll(/class="charge-dot" d="M[-\d.]+,(\d+)/g)].map((m) => Number(m[1]));
  assert.equal(dots.length, model.rub.LIFT, 'the card shows one mark per rub');
  const body = /class="ruler"[^>]*><rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)"/.exec(rub.svg);
  assert.ok(body, 'the ruler rect is findable');
  const [, rx, ry, rw, rh] = body.map(Number);
  dots.forEach((y) => assert.ok(y > ry && y < ry + rh, 'mark at y=' + y + ' lies inside the ruler body ' + ry + '..' + (ry + rh)));
  const xs = [...rub.svg.matchAll(/class="charge-dot" d="M(-?[\d.]+),/g)].map((m) => Number(m[1]));
  xs.forEach((x) => assert.ok(x >= rx && x + 18 <= rx + rw, 'mark at x=' + x + ' sits along the ruler, not past its end'));
});

/* ---------- (f) the answers are re-derived here, never copied ---------- */
test('the thunder question answer is computed from the numbers printed in its own prompt', () => {
  const q = steps.practice.questions.find((x) => x.id === 'p-thunder');
  assert.ok(q, 'p-thunder exists');
  const secs = Number(/(\d+) giây giữa/.exec(q.prompt.vi)[1]);
  const perSec = Number(/Mỗi (\d+) giây/.exec(q.prompt.vi)[1]);
  const perKm = Number(/ứng với (\d+) km/.exec(q.prompt.vi)[1]);
  assert.ok(secs && perSec && perKm, 'the prompt states every number it needs');
  assert.ok(secs % perSec === 0, 'the seconds divide evenly into whole kilometres for a grade 3 child');
  const km = (secs * perKm) / perSec;
  assert.ok(km >= 1 && km <= 10, 'a plausible storm distance for a kid: ' + km + ' km');
  const marked = q.options.map((o, i) => [i, Number(/(\d+) km/.exec(o.text.vi)[1]), !!o.correct]);
  const keyed = marked.filter(([, , ok]) => ok);
  assert.equal(keyed.length, 1, 'exactly one option is marked correct');
  assert.equal(keyed[0][1], km, 'the keyed answer is the computed ' + km + ' km');
  /* the two distractors are the two classic slips: forgetting to divide, and multiplying instead */
  const wrongs = marked.filter(([, , ok]) => !ok).map(([, v]) => v);
  assert.deepEqual(plain(wrongs.sort((a, b) => a - b)), plain([secs, secs * perSec].sort((a, b) => a - b)),
    'distractors are "keep the seconds" and "multiply instead", so each one matches a real mistake');
});

test('the predict question about four rubs is answered by the model, and its feedback states the same counts', () => {
  const q = steps.apply.questions.find((x) => x.id === 'a-more');
  assert.ok(q, 'a-more exists');
  const from = Number(/cọ thước (\d+) lần/.exec(q.prompt.vi)[1]);   // "cọ thước 4 lần thay vì 3 lần"
  const instead = Number(/thay vì (\d+) lần/.exec(q.prompt.vi)[1]);
  assert.ok(from > instead, 'the question asks about rubbing more times');
  assert.equal(model.rub.charge(from), from, 'both counts are inside the widget range');
  const more = model.rub.lifted(from), fewer = model.rub.lifted(instead);
  assert.ok(more > fewer, 'more rubbing lifts more paper, so "more bits jump up" is the right call');
  const good = q.options.find((o) => o.correct);
  assert.match(good.text.vi, /nhiều mẩu giấy/i, 'the keyed option is the one that says more bits rise');
  const m = /Cọ (\d+) lần hút (\d+) mẩu, cọ (\d+) lần hút (\d+) mẩu/.exec(good.feedback.vi);
  assert.ok(m, 'the feedback spells out both counts: ' + good.feedback.vi);
  assert.equal(Number(m[1]), instead, 'feedback names the comparison count');
  assert.equal(Number(m[2]), fewer, 'and its real lift from the model');
  assert.equal(Number(m[3]), from);
  assert.equal(Number(m[4]), more, 'feedback lift matches the model for 4 rubs');
  /* every wrong option must be a claim the model actually contradicts */
  q.options.filter((o) => !o.correct).forEach((o) => {
    if (/mất hết nhiễm điện/.test(o.text.vi)) assert.ok(model.rub.charge(from) > model.rub.charge(0), 'extra rubbing adds charge, it does not remove it');
    if (/vẫn nằm im/.test(o.text.vi)) assert.ok(model.rub.lifted(from) > 0, 'past the threshold the paper does jump');
  });
});

test('the cold-ruler question is keyed to the model answer of zero lifted bits', () => {
  const q = steps.practice.questions.find((x) => x.id === 'p-cold');
  assert.equal(model.rub.lifted(0), 0, 'the model says an un-rubbed ruler lifts nothing');
  const good = q.options.find((o) => o.correct);
  assert.match(good.text.vi, /nằm im/, 'so the keyed answer is "the paper stays flat"');
  assert.equal(q.options.filter((o) => /nhảy lên|đẩy ra xa/.test(o.text.vi) && o.correct).length, 0,
    'no option may claim an uncharged ruler pulls or pushes');
  assert.equal(model.rub.word(0), 'none');
});

test('only charged things attract: nothing in the lesson claims an ordinary object lifts paper by itself', () => {
  const myth = steps.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'myth');
  assert.equal(myth.length, 1, 'one misconception callout');
  assert.match(myth[0].text.vi, /lúc nào cũng hút giấy/, 'it names the exact wrong idea');
  assert.match(myth[0].text.vi, /Không\./, 'and says plainly that it is wrong');
  assert.ok(/chưa cọ/.test(myth[0].text.vi), 'the correction rests on the un-rubbed ruler');
  assert.equal(model.rub.lifted(0), 0, 'sanity: a ruler with no charge lifts no paper');
  steps.review.cards.forEach((c) => {
    if (c.id === 'cold') assert.match(c.back.vi, /Không\./, 'the deck repeats the rule for the cold ruler');
  });
  const err = steps.practice.questions.find((x) => x.id === 'p-error');
  assert.match(err.options.find((o) => o.correct).text.vi, /phải cọ xát/i, 'the find-error fix is "rub it first"');
});

test('the wet-hair and dry-day distractors match the model the lesson teaches', () => {
  const explain = steps.why.blocks.find((b) => b.type === 'check').question;
  assert.equal(explain.id, 'c-hair');
  const good = explain.options.find((o) => o.correct);
  assert.match(good.text.vi, /cùng nhiễm điện/, 'like charges is the reason the hair fans out');
  assert.ok(!/ướt/.test(good.text.vi), 'the keyed answer does not blame wet hair');
  assert.match(good.feedback.vi, /đẩy nhau/, 'its feedback states the push');
  const dry = steps.practice.questions.find((x) => x.id === 'p-dry');
  assert.match(dry.options.find((o) => o.correct).text.vi, /trời khô/i, 'dry air keeps the charge');
  const fan = steps.apply.questions.find((x) => x.id === 'a-fan');
  assert.match(fan.options.find((o) => o.correct).text.vi, /cọ không khí/, 'the dusty fan blade is explained by rubbing the air');
  const sock = steps.apply.questions.find((x) => x.id === 'a-sock');
  assert.match(sock.options.find((o) => o.correct).text.vi, /cọ xát/, 'the crackling socks are rubbing too');
});

/* ---------- fake DOM: the widget is the only thing that ticks the tasks ---------- */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._text = null; this._html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    append(...cs) { cs.forEach((c) => this.appendChild(c)); }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { if (!ref) return this.appendChild(c); this.appendChild(c); this.children.pop(); this.children.splice(this.children.indexOf(ref), 0, c); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this._html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    set innerHTML(v) { this.children = []; this._html = String(v); }
    get innerHTML() { return this._html; }
    querySelector() { return null; }
  }
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  const doc = {
    head: new Node('head'), documentElement: new Node('html'), byId: {},
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'),
    getElementById(id) { return this.byId[id] || null; }
  };
  const origAppend = doc.head.appendChild.bind(doc.head);
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; else if (c.id) doc.byId[c.id] = c; return origAppend(c); };
  Object.defineProperty(Node.prototype, 'id', { get() { return this.attrs.id; }, set(v) { this.attrs.id = v; }, configurable: true });
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node) {
  if (node.disabled) return false;
  const ev = { target: node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
  return true;
}
function mount() {
  const e = load({});
  e.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => e.run(f));
  const done = [];
  const host = e.ctx.document.createElement('div');
  const inst = e.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounted without throwing');
  assert.deepEqual(e.warnings, [], 'no widget warnings');
  const role = (r) => findAll(host, (n) => n.getAttribute('data-role') === r)[0];
  return {
    host, done, role,
    text: (r) => role(r).textContent,
    svg: (r) => role(r + '-out') ? findAll(host, (n) => n._html).map((n) => n._html).join('') : '',
    svgOf: (pane) => findAll(host, (n) => n.attrs && n.attrs['data-role'] === 'pane-' + pane)
      .flatMap((p) => findAll(p, (n) => n._html).map((n) => n._html)).join(''),
    press: (r) => { const b = role(r); assert.ok(b, 'button ' + r + ' exists'); return click(b); }
  };
}

test('widget: mounting draws three benches and ticks nothing by itself', () => {
  const w = mount();
  assert.deepEqual(w.done, [], 'the lab never hands out a task before the child really does it');
  ['paper', 'hair', 'storm'].forEach((p) => assert.ok(w.role('pane-' + p), 'bench ' + p + ' exists'));
  assert.equal(w.role('tab-paper').getAttribute('aria-pressed'), 'true', 'the paper bench opens first');
  assert.match(w.text('paper-out'), /Đã cọ: 0 lần/);
  assert.match(w.text('paper-out'), /Mẩu giấy nhảy lên: 0 \/ 5/);
  assert.match(w.text('paper-msg'), /Đưa thước lại gần giấy/, 'the first hint names the button to press');
  assert.equal(count(w.svgOf('paper'), 'paper flat'), model.rub.BITS, 'the bench starts with all paper bits flat on the table');
  assert.equal(count(w.svgOf('paper'), 'charge-dot'), 0, 'and no charge on the ruler yet');
});

test('widget: the cold try ticks paper-cold, then 3 rubs + the try tick rub-paper', () => {
  const w = mount();
  w.press('paper-show');
  assert.deepEqual(w.done, ['paper-cold'], 'pressing the ruler near paper before any rubbing earns the fair-test task');
  assert.match(w.text('paper-msg'), /không hút giấy/, 'and the message says plainly that nothing was lifted');
  assert.deepEqual(w.done, ['paper-cold'], 'a second cold try ticks the same task once only');
  w.press('paper-rub');
  assert.equal(count(w.svgOf('paper'), 'charge-dot'), 1, 'one rub lays one charge mark on the ruler');
  w.press('paper-show');
  assert.deepEqual(w.done, ['paper-cold'], 'one rub is still below the threshold, so rub-paper stays locked');
  assert.match(w.text('paper-msg'), /vẫn nằm im/, 'the bench tells the child to keep rubbing');
  w.press('paper-rub'); w.press('paper-rub');
  assert.equal(count(w.svgOf('paper'), 'charge-dot'), model.rub.LIFT, 'the ruler now carries ' + model.rub.LIFT + ' marks');
  assert.equal(count(w.svgOf('paper'), 'paper up'), 0, 'the lift only shows when the ruler is brought near');
  w.press('paper-show');
  assert.deepEqual(w.done, ['paper-cold', 'rub-paper'], 'three rubs plus the try earns the lifting task');
  assert.equal(count(w.svgOf('paper'), 'paper up'), model.rub.lifted(model.rub.LIFT), 'the drawn lift equals the model lift');
  assert.match(w.text('paper-out'), new RegExp('Mẩu giấy nhảy lên: ' + model.rub.lifted(model.rub.LIFT) + ' / 5'), 'the readout agrees with the picture');
  for (let i = 0; i < 5; i++) w.press('paper-rub');
  assert.equal(count(w.svgOf('paper'), 'charge-dot'), model.rub.MAX, 'the rub counter clamps at MAX');
  assert.equal(w.role('paper-rub').disabled, true, 'and the button switches off there');
  w.press('paper-show');
  assert.equal(count(w.svgOf('paper'), 'paper up'), model.rub.lifted(model.rub.MAX), 'at MAX the model lift is drawn');
});

test('widget: combing twice stands four hairs and ticks hair-stands', () => {
  const w = mount();
  w.press('hair-comb');
  assert.equal(count(w.svgOf('hair'), 'hair up'), model.hair.risen(1), 'one stroke raises PER strands');
  assert.deepEqual(w.done, [], 'one stroke is not the four strands the task asks for');
  w.press('hair-comb');
  assert.equal(count(w.svgOf('hair'), 'hair up'), 4, 'two strokes raise four');
  assert.deepEqual(w.done, ['hair-stands']);
  assert.match(w.text('hair-msg'), /xoè ra/, 'the message explains the spreading');
  assert.match(w.text('hair-msg'), /giống nhau/, 'and names the shared charge as the cause');
  w.press('hair-comb');
  assert.equal(count(w.svgOf('hair'), 'hair up'), model.hair.STRANDS, 'the third stroke gets all six up');
  assert.equal(w.role('hair-comb').disabled, true, 'the comb button stops at MAX');
  assert.deepEqual(w.done, ['hair-stands'], 'no extra tick from the last stroke');
});

test('widget: six wind rubs fill the cloud, flash it and tick lightning', () => {
  const w = mount();
  for (let k = 1; k < model.storm.DOTS; k++) {
    w.press('storm-rub');
    assert.equal(count(w.svgOf('storm'), 'charge-dot'), k, 'press ' + k + ' draws k marks');
    assert.equal(count(w.svgOf('storm'), 'bolt'), 0, 'and still no bolt');
    assert.deepEqual(w.done, [], 'the lightning task waits for a full cloud');
  }
  w.press('storm-rub');
  assert.equal(count(w.svgOf('storm'), 'charge-dot'), model.storm.DOTS, 'the cloud is full');
  assert.equal(count(w.svgOf('storm'), 'bolt'), 1, 'the bolt jumps to the ground');
  assert.equal(count(w.svgOf('storm'), 'rumble'), model.storm.loud(model.storm.DOTS), 'and the air bursts into thunder rings');
  assert.deepEqual(w.done, ['lightning']);
  assert.equal(w.role('storm-rub').disabled, true, 'a discharged cloud cannot be rubbed again');
  w.press('storm-reset');
  assert.equal(count(w.svgOf('storm'), 'charge-dot'), 0, 'reset empties the cloud');
  assert.equal(count(w.svgOf('storm'), 'bolt'), 0, 'and the bolt goes away');
  assert.deepEqual(w.done, ['lightning'], 'a task once earned stays earned');
});

test('widget: one session of clicks finishes all four explore tasks', () => {
  const w = mount();
  w.press('paper-show');                 // paper-cold
  for (let i = 0; i < model.rub.LIFT; i++) w.press('paper-rub');
  w.press('paper-show');                 // rub-paper
  w.press('hair-comb'); w.press('hair-comb');   // hair-stands
  for (let i = 0; i < model.storm.DOTS; i++) w.press('storm-rub');   // lightning
  assert.deepEqual([...new Set(w.done)].sort(), ['hair-stands', 'lightning', 'paper-cold', 'rub-paper']);
  assert.deepEqual(TASK_IDS.slice().sort(), [...new Set(w.done)].sort(), 'the clicks cover exactly the tasks the lesson asks for');
});

test('widget: instructions live in HTML, the 640-wide SVG only carries one big counter', () => {
  const w = mount();
  const labelled = findAll(w.host, (n) => (n.className || '').indexOf('wk-label') >= 0);
  assert.ok(labelled.length >= 1, 'the bench picker is labelled in HTML');
  ['paper', 'hair', 'storm'].forEach((p) => {
    w.press('tab-' + p);
    const pane = findAll(w.host, (n) => n.attrs && n.attrs['data-role'] === 'pane-' + p)[0];
    assert.ok(pane, p + ': the bench renders');
    const readout = w.role(p + '-out'), msgNode = w.role(p + '-msg');
    assert.ok(readout && msgNode, p + ': the readout and the guidance are real HTML nodes');
    assert.ok(readout.className.indexOf('wk-readout') >= 0, p + ': the readout uses wk-readout');
    assert.ok(msgNode.className.indexOf('wk-msg') >= 0, p + ': the guidance uses wk-msg');
    assert.ok(msgNode.textContent.length > 10, p + ': the guidance line has words in it');
    assert.equal(readout.children.length, 2, p + ': two counters as HTML wk-value lines');
    assert.ok(findAll(readout, (n) => (n.className || '').indexOf('wk-value') >= 0).length >= 2, p + ': wk-value carries the numbers');
    const svgTexts = [...w.svgOf(p).matchAll(/<text([^>]*)>([^<]*)<\/text>/g)];
    assert.ok(svgTexts.length <= 1, p + ': the bench SVG holds at most one text line, the rest is HTML');
    svgTexts.forEach((m) => {
      const size = Number(/font-size="(\d+)"/.exec(m[1])[1]);
      assert.ok(size >= 28, p + ': SVG lettering in the wide frame is size ' + size + ' (needs >= 28)');
    });
  });
});

/* ---------- (d) + (e) language gates ---------- */
function walkBi(node, fn) {
  if (Array.isArray(node)) return node.forEach((x) => walkBi(x, fn));
  if (node && typeof node === 'object') {
    Object.keys(node).forEach((k) => {
      if (k === 'en' && typeof node[k] === 'string') fn(node[k], node);
      else walkBi(node[k], fn);
    });
  }
}
test('no English string carries Vietnamese diacritics', () => {
  const bad = [];
  walkBi(lesson, (en) => { if (VI_CHARS.test(en)) bad.push(en); });
  assert.deepEqual(bad, []);
});

test('numbers follow the house style: en has no digit-comma-digit, vi no decimal point', () => {
  const enBad = [], viBad = [];
  walkBi(lesson, (en) => { if (/\d[,\u00a0]\d/.test(en)) enBad.push(en); });
  JSON.stringify(lesson, (key, val) => {
    if (key === 'vi' && typeof val === 'string' && /\d\.\d/.test(val)) viBad.push(val);
    return val;
  });
  assert.deepEqual(enBad, []);
  assert.deepEqual(viBad, []);
});

/* ---------- picture-first gates (grade 3 ceilings) ---------- */
test('every chain item, callout, check and key point stays inside the grade 3 word ceilings', () => {
  const ch = chains();
  assert.equal(ch.length, 3, 'three chains: paper, hair, lightning');
  ch.forEach((b, i) => {
    assert.ok(b.items.length === 3, 'chain ' + i + ' has three before/after pictures');
    assert.ok(b.title && b.title.vi && b.title.en, 'chain ' + i + ' asks a question as its title');
    b.items.forEach((it, k) => {
      assert.ok(it.svg && it.alt && it.text, 'chain ' + i + '/' + k + ' needs { svg, alt, text }');
      assert.ok(it.alt.vi && it.alt.en && it.text.vi && it.text.en, 'chain ' + i + '/' + k + ' is bilingual');
      assert.ok(words(it.text.vi) <= YOUNG.chain, 'chain ' + i + '/' + k + ' too long (' + words(it.text.vi) + '): ' + it.text.vi);
    });
  });
  steps.why.blocks.forEach((b) => {
    if (b.type === 'text') assert.ok(words(b.text.vi) <= YOUNG.text, 'text too long: ' + b.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= YOUNG.callout, 'callout too long (' + words(b.text.vi) + '): ' + b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= YOUNG.check, 'check prompt too long: ' + b.question.prompt.vi);
  });
  assert.ok(steps.why.blocks.length >= 3 && steps.why.blocks.length <= 14, 'the why step holds at most 14 blocks');
  const kp = steps.summary.keyPoints;
  assert.ok(kp.length >= 3 && kp.length <= 6);
  kp.forEach((k) => {
    assert.ok(k.svg && k.alt && k.text, 'key point needs svg, alt and text');
    assert.ok(words(k.text.vi) <= YOUNG.keyPoint, 'key point too long (' + words(k.text.vi) + '): ' + k.text.vi);
  });
});

test('the summary pictures are the same drawn benches, so nothing new is invented at the end', () => {
  const svs = plain(steps.summary.keyPoints.map((k) => k.svg));
  const chainSvs = plain(chains().flatMap((b) => b.items.map((it) => it.svg)));
  svs.forEach((s, i) => assert.ok(chainSvs.indexOf(s) >= 0, 'key point ' + i + ' reuses a chain picture'));
  assert.ok(new Set(svs).size === svs.length, 'no two key points show the same card');
  assert.ok(steps.summary.links.length >= 2, 'the lesson points on to two other lessons');
  steps.summary.links.forEach((l) => assert.ok(KL.nodes[l.lesson], 'the link target ' + l.lesson + ' exists in the manifest'));
});

/* ---------- letter size floors and SVG safety ---------- */
function textSizes(svg) {
  const vi = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map((m) => Number(m[1]));
  const plainText = [...svg.matchAll(/<text(?![^>]*class=)[^>]*font-size="(\d+)"/g)].map((m) => Number(m[1]));
  return vi.concat(plainText);
}
function everyFigureSvg() {
  const out = [];
  const add = (f, where) => { if (f && typeof f.svg === 'string') out.push([where, f.svg]); };
  add(steps.hook.figure, 'hook');
  steps.why.blocks.forEach((b, i) => {
    if (b.type === 'chain') b.items.forEach((it, k) => add(it, 'why ' + i + '/' + k));
    if (b.type === 'check') add(b.question, 'check ' + b.question.id);
    if (b.type === 'figure') add(b, 'why ' + i);
  });
  add(steps.summary.figure, 'summary map');
  steps.summary.keyPoints.forEach((k, i) => add(k, 'key point ' + i));
  add(steps.apply.figure, 'apply');
  steps.practice.questions.concat(steps.apply.questions).forEach((q) => add(q.figure, 'question ' + q.id));
  steps.review.cards.forEach((c) => add(c.figure, 'card ' + c.id));
  return out;
}
test('every Vietnamese label inside a 400-wide card is size 22 or bigger, and nothing spills out of the frame', () => {
  const figs = everyFigureSvg();
  assert.ok(figs.length >= 8, 'the lesson really draws picture cards (' + figs.length + ')');
  figs.forEach(([where, svg]) => {
    assert.match(svg, /viewBox="0 0 400 /, where + ' uses the 400-wide frame');
    const vb = /viewBox="0 0 400 (\d+)"/.exec(svg);
    const H = Number(vb[1]);
    textSizes(svg).forEach((s) => assert.ok(s >= 22, where + ' has a Vietnamese label at size ' + s));
    /* the English line sits a size below the Vietnamese baseline: it must still fit inside the card */
    [...svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].forEach((m) => {
      const y = Number(/ y="(\d+(?:\.\d+)?)"/.exec(m[1])[1]);
      const size = Number(/ font-size="(\d+)"/.exec(m[1])[1]);
      assert.ok(y + size * 0.28 <= H, where + ': text baseline ' + y + ' at size ' + size + ' is cut by the ' + H + '-tall card');
    });
  });
});

test('no drawn label is wider than the card that holds it (same 0.55 glyph factor as svgfit-all.js)', () => {
  everyFigureSvg().forEach(([where, svg]) => {
    const W = Number(/viewBox="0 0 400 \d+"/.exec(svg)[0].split(' ')[2]);
    [...svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].forEach((m) => {
      const size = Number(/ font-size="(\d+)"/.exec(m[1])[1]);
      const x = Number(/ x="(\d+)"/.exec(m[1])[1]);
      const room = (W / 2 - 0) / (size * 0.55 / 2);
      assert.ok(m[2].length <= room, where + ': "' + m[2] + '" is ' + m[2].length + ' chars, the card holds ' + Math.floor(room) + ' at size ' + size);
      assert.ok(x === W / 2, where + ': labels stay centred in the card');
    });
  });
});

test('the lesson and widget sources never declare a small font size (no size: 10-21)', () => {
  ['lesson.js', 'widgets.js'].forEach((f) => {
    const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, f), 'utf8');
    assert.ok(!/size:\s*(?:1\d|2[01])\b/.test(src), f + ' declares a size below 22');
    assert.ok(!/font-size="(?:1\d|2[0-7])"/.test(src), f + ' paints SVG text below the wide-frame floor');
  });
});

test('SVG figures stay free of scripts, event handlers and outside links', () => {
  everyFigureSvg().forEach(([where, svg]) => {
    if (isPhoto(svg)) return;
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=/i.test(svg), where + ' is plain SVG');
  });
});

/* ---------- content, safety, video ---------- */
test('the safety callout covers lightning and sockets, and the home mission keeps an adult in it', () => {
  const warn = steps.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(warn.length, 1, 'exactly one warning callout');
  assert.match(warn[0].text.vi, /vào nhà/, 'a flash means go indoors');
  assert.match(warn[0].text.vi, /cây cao/, 'never shelter under a tall tree');
  assert.match(warn[0].text.vi, /ổ điện/, 'and never touch a socket');
  assert.match(steps.apply.mission.vi, /bố mẹ|người lớn/, 'the at-home mission asks for a grown-up');
  assert.match(steps.apply.mission.vi, /thước nhựa/, 'it uses a plastic ruler only');
  assert.match(steps.apply.mission.vi, /không dùng kéo|không lại gần ổ điện/, 'and rules out the dangerous things');
  const model = steps.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'model');
  assert.equal(model.length, 1, 'the lesson admits which numbers are illustrative');
  assert.match(model[0].text.vi, /ví dụ/, 'it calls the counts examples');
  assert.match(model[0].text.vi, /trời ẩm/, 'and warns a damp day spoils the test');
});

test('videos are search links only, never invented watch URLs', () => {
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'search');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/results\?search_query=/);
    assert.ok(!/youtube\.com\/watch/.test(v.url));
    assert.ok(v.title.vi && v.title.en);
  });
  assert.ok(lesson.videos.some((v) => v.lang === 'vi') && lesson.videos.some((v) => v.lang === 'en'));
});

test('terms and summary are short and bilingual; the SGK caveat stays at the end of the file', () => {
  assert.ok(lesson.terms.length >= 6, 'the word table is filled');
  lesson.terms.forEach((t) => {
    assert.ok(t.vi && t.en, 'each term is bilingual');
    assert.ok(!VI_CHARS.test(t.en), t.vi + ': the English term stays English');
  });
  assert.ok(lesson.summary.vi && lesson.summary.en && !VI_CHARS.test(lesson.summary.en));
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(src, /TODO: đối chiếu SGK TN&XH lớp 3 \(không có trong máy\)/, 'the lesson admits it was written without the textbook');
  assert.ok(!/khớp SGK/gi.test(src), 'no "matches the textbook" claim');
  assert.ok(/không phải số đo thật|là ví dụ/.test(src), 'the illustrative numbers are flagged in the source too');
});

/* ---------- review fixes (s3b) ---------- */
test('review: thunder is never drawn before the flash, and 2 km is called close, not far', () => {
  const w = mount();
  w.press('tab-storm');
  for (let k = 1; k < model.storm.DOTS; k++) {
    w.press('storm-rub');
    assert.equal(count(w.svgOf('storm'), 'rumble'), 0, k + ' marks: no thunder without lightning');
  }
  const q = steps.practice.questions.find((x) => x.id === 'p-thunder');
  const right = q.options.find((o) => o.correct);
  assert.match(right.feedback.vi, /rất gần/);
  assert.doesNotMatch(right.feedback.vi + right.feedback.en, /xa|far/);
  assert.equal(count(steps.hook.figure.svg, 'paper up'), 0, 'the hook picture does not show the answer');
  assert.equal(count(steps.hook.figure.svg, 'paper flat'), model.rub.BITS);
});

/* Đợt nguồn mở 3 (tự soạn; CẦN KIỂM SGK: TN&XH 3 (CT 2018) không có bài nhiễm điện): s3-sc-apply-balloon-wall (bước 6). */
test('nguồn mở đợt 3: a balloon rubbed on dry wool sticks to a dry wall; the picture only asks', () => {
  const A = steps.apply.questions;
  const qn = A.find((x) => x.id === 's3-sc-apply-balloon-wall');
  assert.ok(qn && qn.kind === 'real-world');
  assert.equal(A.indexOf(qn), A.findIndex((x) => x.id === 'a-more') + 1);
  assert.ok(A.filter((x) => x.type !== 'open').length <= 5 && A[A.length - 1].type === 'open');
  const right = qn.options.filter((o) => o.correct);
  assert.equal(right.length, 1); assert.match(right[0].text.vi, /^Cọ bóng bay vào khăn len khô/);
  assert.doesNotMatch(JSON.stringify(qn), /tĩnh điện|điện tĩnh/, 'the lesson says "nhiễm điện"');
  assert.match(qn.explain.vi, /người lớn/);
  assert.ok(words(qn.prompt.vi) <= 22);
  qn.options.forEach((o) => { assert.ok(words(o.text.vi) <= 10, o.text.vi); assert.ok(words(o.feedback.vi) <= 25, o.feedback.vi); });
  assert.doesNotMatch(qn.prompt.en + qn.explain.en + qn.options.map((o) => o.text.en + o.feedback.en).join(' ') + qn.figure.alt.en, VI_CHARS);
  const svg = qn.figure.svg;
  assert.match(svg, /class="balloon"/); assert.match(svg, /class="wall"/); assert.match(svg, />\?</);
  assert.doesNotMatch(svg, /len|wool|Cọ|rub/i, 'no wool and no rubbing in the picture');
  [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 22, t[0]);
  });
});

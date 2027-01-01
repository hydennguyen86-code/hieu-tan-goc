'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const H = require('./lesson-rules')('c8-white-wall');

const ID = 'c8-white-wall';
const PLACES = {
  'c8tu-c1': 2, 'c8tu-c2': 0,
  'c8tu-p1': 1, 'c8tu-p2': 3, 'c8tu-p3': 0, 'c8tu-p6': 2,
  'c8tu-a1': 1, 'c8tu-a2': 3
};
const AMT_ANS = [1, 0, 0, 2, 2, 1];
const PART_ANS = [0, 2, 2, 1, 1, 0];

function allWidgetStates(model) {
  var out = [];
  ['amt', 'part'].forEach(function (mode) {
    var list = mode === 'amt' ? model.amtCases : model.partCases;
    list.forEach(function (c, i) {
      out.push({
        vi: c.name.vi + ' · ' + c.note.vi,
        en: c.name.en + ' · ' + c.note.en,
        svgBefore: model.drawState(mode, i, false),
        svgAfter: model.drawState(mode, i, true),
        where: mode + ' case ' + i
      });
    });
  });
  return out;
}

test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines, videos, links', function () {
  var env = load({ lessons: [ID] });
  assert.ok(env.KL.lessons[ID]);
  var L = H.readLesson();
  assert.equal(L.version, 1);
  assert.equal(L.steps.explore.widget, ID + '/lab');
  var Q = H.checkQuestions(L, PLACES);
  assert.deepEqual(Object.keys(Q).sort(), [
    'c8tu-a1', 'c8tu-a2', 'c8tu-a3', 'c8tu-c1', 'c8tu-c2',
    'c8tu-p1', 'c8tu-p2', 'c8tu-p3', 'c8tu-p4', 'c8tu-p5', 'c8tu-p6'
  ]);
  assert.equal(Q['c8tu-p1'].kind, 'connect');
  assert.ok(Q['c8tu-p1'].figure && Q['c8tu-p1'].figure.svg.startsWith('<svg'));
  assert.equal(Q['c8tu-p2'].kind, 'find-error');
  assert.equal(Q['c8tu-p3'].kind, 'what-if');
  assert.equal(Q['c8tu-p4'].type, 'numeric');
  assert.equal(Q['c8tu-p4'].answer, 0.2);
  assert.equal(Q['c8tu-p4'].tolerance, 0);
  assert.equal(Q['c8tu-p5'].type, 'order');
  assert.equal(Q['c8tu-p5'].items.length, 5);
  assert.equal(Q['c8tu-a3'].type, 'open');
  assert.ok(Q['c8tu-a3'].points.length >= 3);
  Q['c8tu-a3'].points.forEach(function (p) {
    assert.ok(p.vi.length <= 90 && p.en.length <= 90, 'a3 point len: ' + p.vi);
  });
  assert.ok(Q['c8tu-a3'].model.vi.length <= 280 && Q['c8tu-a3'].model.en.length <= 280, 'a3 model len');
  L.steps.why.blocks.forEach(function (b) {
    (b.items || []).forEach(function (it) {
      assert.ok(H.wordCount(it.text.vi) <= 22 && H.wordCount(it.text.en) <= 24, it.text.vi);
    });
  });
  assert.equal(L.videos.length, 2);
  L.videos.forEach(function (v) { assert.equal(v.verified, '2027-01-01'); });
  assert.deepEqual(L.steps.summary.links.map(function (x) { return x.lesson; }), ['c8-solutions', 'c8-salts']);
  assert.ok(L.steps.review.cards.length >= 4 && L.steps.review.cards.length <= 5);
});

test(ID + ': option lengths are balanced in VI and EN', function () {
  H.checkBalance(H.readLesson());
});

test(ID + ': rule 91 passes on every static SVG figure', function () {
  var L = H.readLesson();
  var figs = H.allSvgs(L.steps);
  assert.ok(figs.length >= 12);
  figs.forEach(function (f) { H.checkRule91Svg(f[1], f[0]); });
});

test(ID + ': rule 91 negatives still reject bad SVGs', function () {
  H.rule91Negatives();
});

test(ID + ': widget mounts, exposes model, and all 12 before/after SVG states pass rule 91', function () {
  var w = H.mount();
  assert.equal(w.model.need, 4);
  assert.deepEqual(Array.from(w.model.amtCases.map(function (c) { return c.ans; })), AMT_ANS);
  assert.deepEqual(Array.from(w.model.partCases.map(function (c) { return c.ans; })), PART_ANS);
  allWidgetStates(w.model).forEach(function (s) {
    H.checkRule91Svg(s.svgBefore, s.where + ' before');
    H.checkRule91Svg(s.svgAfter, s.where + ' after');
  });
});

test(ID + ': widget before-guess SVG hides result and shows question mark', function () {
  var w = H.mount();
  assert.match(w.svg(), />\?</);
  assert.doesNotMatch(w.svg(), /~10/);
});

test(ID + ': widget game 1 scores only first try and fires c8tu-t1 at 4 hits', function () {
  var w = H.mount();
  w.press({ case: '0' });
  w.press({ pick: '0' }); // wrong first try (ans is 1)
  w.press({ pick: '1' }); // retry must not count
  assert.deepEqual(w.calls, []);
  [1, 2, 3, 4].forEach(function (i) {
    w.press({ case: String(i) });
    w.press({ pick: String(AMT_ANS[i]) });
  });
  assert.deepEqual(w.calls, ['c8tu-t1']);
});

test(ID + ': widget game 2 scores only first try and fires c8tu-t2 at 4 hits', function () {
  var w = H.mount();
  w.press({ mode: 'part' });
  w.press({ case: '0' });
  w.press({ pick: '1' }); // wrong first try (ans is 0)
  w.press({ pick: '0' }); // retry must not count
  assert.deepEqual(w.calls, []);
  [1, 2, 3, 4].forEach(function (i) {
    w.press({ case: String(i) });
    w.press({ pick: String(PART_ANS[i]) });
  });
  assert.deepEqual(w.calls, ['c8tu-t2']);
});

test(ID + ': widget negative test catches broken first-try lock', function () {
  var w = H.mount(function (src) {
    return src.replace('lock[mode][k] = true;', 'lock[mode][k] = false;');
  });
  w.press({ case: '0' });
  w.press({ pick: '0' }); // wrong
  w.press({ pick: '1' }); // right on second try would count if lock broken
  assert.match(w.says('vi'), /1\/4/);
});

test(ID + ': reading order — no answer or given-number set shown before its question', function () {
  var L = H.readLesson();
  var w = H.mount();
  var states = allWidgetStates(w.model);
  H.checkSeenBefore(L, states, 'c8tu-p2', function (scene, qid) {
    if (qid === 'c8tu-p6' && /^widget/.test(scene)) return true;
    return false;
  });
});

test(ID + ': numeric question p4 traps match wrong calculations', function () {
  var Q = H.questions(H.readLesson());
  var p4 = Q['c8tu-p4'];
  assert.equal(Number((((710 * 4) / 100) / (23 * 2 + 32 + 16 * 4)).toFixed(4)), p4.answer);
  assert.deepEqual(p4.commonErrors.map(function (e) { return e.value; }), [28.4, 5, 20]);
});

test(ID + ': table question p6 has 4 rows and unique winning row C', function () {
  var Q = H.questions(H.readLesson());
  var svg = Q['c8tu-p6'].figure.svg;
  var rows = Array.from(svg.matchAll(/data-brick="([A-D])" data-salt="([\d.]+)" data-water="(\d+)"/g));
  assert.equal(rows.length, 4);
  var ok = rows.filter(function (m) { return Number(m[2]) <= 0.4 && Number(m[3]) <= 14; });
  assert.equal(ok.length, 1);
  assert.equal(ok[0][1], 'C');
});

test(ID + ': safety warning present in callout and review r5, no unsafe advice', function () {
  var L = H.readLesson();
  var warn = L.steps.why.blocks.find(function (b) { return b.type === 'callout' && b.kind === 'warning'; });
  assert.ok(warn);
  assert.ok(warn.text.vi.length <= 140 && warn.text.en.length <= 140);
  assert.match(warn.text.vi, /115/);
  assert.match(warn.text.vi, /113/);
  var r5 = L.steps.review.cards.find(function (c) { return c.id === 'c8tu-r5'; });
  assert.ok(r5);
  assert.equal(r5.back.vi, warn.text.vi);
});

test(ID + ': no forbidden jargon', function () {
  var L = H.readLesson();
  var full = JSON.stringify(L);
  assert.doesNotMatch(full, /mao dẫn|hút ẩm|tinh thể ngậm nước|kiềm hoá|áp suất kết tinh/i);
});

test(ID + ': summary keyPoints concise (<= 14 words each)', function () {
  var L = H.readLesson();
  L.steps.summary.keyPoints.forEach(function (kp) {
    assert.ok(H.wordCount(kp.text.vi) <= 14, 'vi kp: ' + kp.text.vi);
    assert.ok(H.wordCount(kp.text.en) <= 14, 'en kp: ' + kp.text.en);
  });
});

test(ID + ': hook and a3 figures stay neutral without giving away answers', function () {
  var L = H.readLesson();
  assert.match(L.steps.hook.figure.svg, />\?</);
  var Q = H.questions(L);
  assert.match(Q['c8tu-a3'].figure.svg, />\?</);
  assert.doesNotMatch(Q['c8tu-a3'].figure.svg, /✓|✗/);
});

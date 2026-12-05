/* Authored "Vì sao sai?" gates (option.gate = { prompt, options }).
 * js/components.js only opens a gate after a WRONG pick, and prints that option's feedback right above it.
 * So an authored gate (1) must sit on a wrong option, or it is dead code; (2) must ask something the child
 * has to work out about THIS error, not repeat the feedback line (that is a reading check); (3) keeps EN free of
 * Vietnamese. (1) is checked for every lesson; (2) and (3) for the Toán 8 wave-1 lessons (docs/spec-lop8/toan8-wave1.md).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: true });
const WAVE1 = ['m8-factoring', 'm8-fractions-alg', 'm8-fractions-alg-ops', 'm8-linear-eq', 'm8-word-problems',
  'm8-functions-graphs', 'm8-linear-function', 'm8-slope'];
const VI_MARKS = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;

/** every mcq-like question of a lesson, variants included: { lesson, where, options } */
function optionSets(id) {
  const L = KL.lessons[id], out = [];
  const add = (q, where) => {
    if (!q || !Array.isArray(q.options)) return;
    out.push({ lesson: id, where: where, options: q.options });
    (q.variants || []).forEach((v, i) => add(v, where + '/variant' + i));
  };
  const S = L.steps || {};
  ((S.why && S.why.blocks) || []).forEach((b) => { if (b.type === 'check' && b.question) add(b.question, b.question.id); });
  ['practice', 'apply'].forEach((k) => ((S[k] && S[k].questions) || []).forEach((q) => add(q, q.id)));
  return out;
}
function gatesOf(id) {
  const out = [];
  optionSets(id).forEach((set) => set.options.forEach((o, i) => { if (o.gate) out.push({ where: set.lesson + '/' + set.where + '#' + i, o: o }); }));
  return out;
}
const norm = (s) => String(s || '').replace(/\*\*/g, '').toLowerCase().replace(/[.,;:!?"'()]/g, ' ').replace(/\s+/g, ' ').trim();
const LESSONS = KL.nodeOrder.filter((id) => KL.lessons[id]);

test('wave-1 lessons are loaded and still use authored gates', () => {
  WAVE1.forEach((id) => assert.ok(KL.lessons[id], id + ' is loaded'));
  const n = WAVE1.reduce((k, id) => k + gatesOf(id).length, 0);
  assert.ok(n >= 40, 'authored gates in wave 1: ' + n);
});

test('every authored gate (all lessons) sits on a wrong option: a gate on a correct option never opens', () => {
  const dead = [];
  LESSONS.forEach((id) => gatesOf(id).forEach((g) => { if (g.o.correct) dead.push(g.where); }));
  assert.deepEqual(dead, [], 'dead gates on correct options: ' + dead.join(', '));
});

test('wave 1: exactly one correct gate option, 2-3 options, pairwise distinct in VI and in EN', () => {
  WAVE1.forEach((id) => gatesOf(id).forEach((g) => {
    const opts = g.o.gate.options;
    assert.ok(opts.length >= 2 && opts.length <= 3, g.where + ': ' + opts.length + ' options');
    assert.equal(opts.filter((x) => x.correct).length, 1, g.where + ': one correct option');
    ['vi', 'en'].forEach((lang) => {
      const t = opts.map((x) => norm(x.text[lang]));
      assert.equal(new Set(t).size, t.length, g.where + ': ' + lang + ' options must differ');
    });
  }));
});

test('wave 1: the correct gate option does not just repeat the feedback printed above it', () => {
  const bad = [];
  WAVE1.forEach((id) => gatesOf(id).forEach((g) => {
    const right = g.o.gate.options.find((x) => x.correct);
    ['vi', 'en'].forEach((lang) => {
      const fb = norm(g.o.feedback && g.o.feedback[lang]), ans = norm(right.text[lang]);
      if (!fb || !ans) return;
      if (ans === fb || ans.includes(fb)) bad.push(g.where + ' [' + lang + '] ' + right.text[lang]);
      /* a long answer (5+ words) copied word for word out of the feedback is a reading check too */
      else if (ans.split(' ').length >= 5 && fb.includes(ans)) bad.push(g.where + ' [' + lang + '] ' + right.text[lang]);
    });
    assert.notEqual(norm(g.o.gate.prompt.vi), norm(g.o.feedback.vi), g.where + ': the prompt is the feedback');
  }));
  assert.deepEqual(bad, [], 'gates that only repeat the feedback:\n' + bad.join('\n'));
});

test('wave 1: no Vietnamese diacritics in any EN string of an authored gate', () => {
  const bad = [];
  WAVE1.forEach((id) => gatesOf(id).forEach((g) => {
    const en = [g.o.gate.prompt.en].concat(g.o.gate.options.map((x) => x.text.en), g.o.gate.options.map((x) => x.feedback && x.feedback.en));
    en.filter(Boolean).forEach((s) => { if (VI_MARKS.test(s)) bad.push(g.where + ': ' + s); });
    assert.ok(g.o.gate.prompt.vi && g.o.gate.prompt.en, g.where + ': bilingual prompt');
  }));
  assert.deepEqual(bad, [], bad.join('\n'));
});

test('wave 1: EN strings never open with the Vietnamese address "Con"', () => {
  const bad = [];
  const walk = (v, p) => {
    if (Array.isArray(v)) v.forEach((x, i) => walk(x, p + '[' + i + ']'));
    else if (v && typeof v === 'object') {
      if (typeof v.vi === 'string' && typeof v.en === 'string') { if (/(^|[.!?]\s+)Con\b|\bcon\b/.test(v.en)) bad.push(p + ': ' + v.en); }
      else Object.keys(v).forEach((k) => walk(v[k], p + '.' + k));
    }
  };
  WAVE1.forEach((id) => walk(KL.lessons[id], id));
  assert.deepEqual(bad, [], bad.join('\n'));
});

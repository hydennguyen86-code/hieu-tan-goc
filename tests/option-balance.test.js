/* Answer-length bias (audit 30/11/2026): in 62% of questions the correct option was the longest, so a child could
 * pick it without understanding. Rule: in each lesson, among single-answer mcq with 3+ options, the correct option may be
 * the unique longest (Vietnamese text) in at most 40% of questions (chance level with 3-4 options is 25-33%).
 * Fix by making wrong options specific, plausible misconceptions of similar length, and trimming the correct one;
 * never by padding with filler words. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load } = require('./helpers');

const LIMIT = 0.4;

function questionsOf(lesson) {
  const qs = [];
  const s = lesson.steps;
  (s.why.blocks || []).forEach((b) => { if (b.type === 'check') qs.push(b.question); });
  (s.practice.questions || []).forEach((q) => qs.push(q));
  (s.apply.questions || []).forEach((q) => qs.push(q));
  return qs;
}

function longestShare(lesson) {
  let n = 0, longest = 0;
  const hits = [];
  questionsOf(lesson).forEach((q) => {
    if (q.type !== 'mcq' || !q.options || q.options.length < 3 || q.options.filter((o) => o.correct).length !== 1) return;
    n++;
    const len = q.options.map((o) => o.text.vi.length);
    const c = q.options.findIndex((o) => o.correct);
    const max = Math.max(...len);
    if (len[c] === max && len.filter((l) => l === max).length === 1) { longest++; hits.push(q.id); }
  });
  return { n, longest, hits };
}

const { KL } = load({ lessons: true });
for (const id of KL.nodeOrder) {
  if (!KL.lessons[id]) continue;
  test(id + ': the correct option is not usually the longest', () => {
    const r = longestShare(KL.lessons[id]);
    assert.ok(r.n === 0 || r.longest / r.n <= LIMIT,
      `${id}: correct option is the longest in ${r.longest}/${r.n} questions (limit ${Math.round(LIMIT * 100)}%): ${r.hits.join(', ')}`);
  });
}

module.exports = { longestShare, LIMIT };

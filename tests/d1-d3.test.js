/* [AD · D1–D3] Unit tests for multi-hop root-cause chains (Toán 3, Toán 7, Science 7),
 * edge roles (needs / support / cross), and strict evidence rules (no conclusion from 1 miss or blank).
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function setup() {
  const env = load({ lessons: true });
  pathScripts().forEach(env.run);
  env.run('js/skill-graph.js');
  return env;
}

test('D1: edges distinguish needs (prerequisite), support (same-subject), and cross (cross-subject) without breaking kind', () => {
  const { KL } = setup();
  const edges = KL.skillGraph.edges();
  assert.ok(edges.length >= 118);
  const roles = new Set(edges.map((e) => e.role));
  assert.ok(roles.has('needs') && roles.has('support') && roles.has('cross'), 'all 3 roles represented');
  edges.forEach((e) => {
    assert.ok(e.kind === 'needs' || e.kind === 'link');
    if (e.kind === 'needs') assert.equal(e.role, 'needs');
    else assert.equal(e.role, e.crossSubject ? 'cross' : 'support');
  });
});

test('D1: multi-hop root-cause traverses Toán 3, Toán 7, and Science 7 chains only after 2 distinct misses', () => {
  const { KL } = setup();
  const G = KL.skillGraph, T = KL.today;
  const p3 = KL.store.profile('p3');

  // 1 miss or blank MUST NOT trigger root-cause
  T.addEvidence(p3, 'ex-order', { r: 'blank', q: 'q0', lesson: 'm3-expressions', at: '2026-12-10T08:00:00Z' });
  assert.equal(G.rootCause(p3, 'ex-order').active, false, 'blank exam answer never triggers root-cause');
  T.addEvidence(p3, 'ex-order', { r: 'miss', q: 'q1', lesson: 'm3-expressions', at: '2026-12-10T08:01:00Z' });
  assert.equal(G.rootCause(p3, 'ex-order').active, false, 'single miss never triggers root-cause');

  // 2 distinct misses on Toán 3 ex-order -> traverses into m5-mul (needs check) -> when m5-mul also has 2 misses, descends to o4-muldiv!
  T.addEvidence(p3, 'ex-order', { r: 'miss', q: 'q2', lesson: 'm3-expressions', at: '2026-12-10T08:02:00Z' });
  const rc3a = G.rootCause(p3, 'ex-order');
  assert.equal(rc3a.active, true);
  assert.equal(rc3a.state, 'check');
  assert.equal(rc3a.next.action, 'check');
  const hop1 = rc3a.next.skill.id;
  T.addEvidence(p3, hop1, { r: 'miss', q: 'h1', lesson: rc3a.next.skill.lesson, at: '2026-12-10T08:03:00Z' });
  T.addEvidence(p3, hop1, { r: 'miss', q: 'h2', lesson: rc3a.next.skill.lesson, at: '2026-12-10T08:04:00Z' });
  const rc3b = G.rootCause(p3, 'ex-order');
  assert.ok(rc3b.path.length >= 2, 'Toán 3 descends to layer 2 when layer 1 is also weak');

  // Toán 7: pq-direct -> prop-cross -> r-frac
  const p7 = KL.store.profile('p7');
  T.addEvidence(p7, 'pq-direct', { r: 'miss', q: 'a1', lesson: 'm7-proportional', at: '2026-12-10T08:00:00Z' });
  T.addEvidence(p7, 'pq-direct', { r: 'miss', q: 'a2', lesson: 'm7-proportional', at: '2026-12-10T08:01:00Z' });
  T.addEvidence(p7, 'prop-cross', { r: 'miss', q: 'b1', lesson: 'm7-proportion', at: '2026-12-10T08:02:00Z' });
  T.addEvidence(p7, 'prop-cross', { r: 'miss', q: 'b2', lesson: 'm7-proportion', at: '2026-12-10T08:03:00Z' });
  const rc7 = G.rootCause(p7, 'pq-direct');
  assert.equal(rc7.active, true);
  assert.ok(rc7.path.length >= 2, 'Toán 7 descends from pq-direct -> prop-cross -> deeper base');

  // Science 7 (Sinh 7): b7-resp-process -> b7-ps-equation
  T.addEvidence(p7, 'b7-resp-process', { r: 'miss', q: 's1', lesson: 'b7-respiration', at: '2026-12-10T08:05:00Z' });
  T.addEvidence(p7, 'b7-resp-process', { r: 'miss', q: 's2', lesson: 'b7-respiration', at: '2026-12-10T08:06:00Z' });
  const rcSci = G.rootCause(p7, 'b7-resp-process');
  assert.equal(rcSci.active, true);
  assert.ok(rcSci.tree.some((n) => n.skill.id === 'b7-ps-equation'), 'Sinh 7 links respiration to photosynthesis');
});

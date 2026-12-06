/* Câu hỏi sinh theo tham số (KL.gen). Pure logic, no views.
 * A template makes one question from a seeded random generator, so the same id always gives the same numbers
 * (a reload, the mistake log and the parent page all see the same question) and a new seed gives "another question of the
 * same skill" for practice and for the re-check a few days later.
 *   id of a generated question: 'gen.<template id>.<seed>'   (seed: a whole number 1..99 991)
 *   KL.gen.define(t)            t = { id, lesson, skill, yccd, level, num?, make(rng) -> { prompt, answer, errors, wrongFeedback, explain, tolerance?, unit? } | null }
 *                               num: 'whole' (default: answer and errors whole numbers ≥ 0) | 'real' (Toán 7: negatives, decimals, tolerance)
 *                               errors: [{ code, value, feedback }]; values equal to the answer or to each other are dropped.
 *   KL.gen.question(lesson, id) -> a normal numeric question ({ id, type:'numeric', kind:'compute', gen:true, ... }) or null
 *   KL.gen.forSkill(skill, n, used, salt) -> n fresh ids, round robin over the skill's templates, none of them in `used`
 * The numbers are always worked out here, never by an AI. tests/gen.test.js runs every template over many seeds.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var T = {}, BY_SKILL = {}, CACHE = {}, MAX_SEED = 99991;
  var PREFIX = 'gen.';

  function rng(seed) {   // mulberry32: small, fast, the same in every browser
    var a = seed >>> 0;
    var next = function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    return {
      next: next,
      int: function (lo, hi) { return lo + Math.floor(next() * (hi - lo + 1)); },
      pick: function (list) { return list[Math.floor(next() * list.length)]; }
    };
  }
  function hash(s) { var x = 2166136261; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return x >>> 0; }

  /** 25000 -> '25 000' (the way the Toán 3 lessons write numbers), with a no-break space so a number never splits over two lines. */
  var NBSP = '\u00a0';
  function fmt(n) { var s = String(Math.abs(n)), out = ''; while (s.length > 3) { out = NBSP + s.slice(-3) + out; s = s.slice(0, -3); } return (n < 0 ? '−' : '') + s + out; }
  /** A number as Toán 7 writes it: −1,25 (vi) / −1.25 (en); at most 4 decimals, trailing zeros dropped, thousands grouped,
   *  a real minus sign. dec(-1.25) -> { vi: '−1,25', en: '−1.25' }; dec(x, 'vi') -> '−1,25'. */
  function dec(x, lang) {
    var r = Math.round(Math.abs(x) * 10000) / 10000, parts = String(r).split('.');
    var whole = fmt(Number(parts[0])), frac = parts[1] ? parts[1] : '';
    var sign = x < 0 && r !== 0 ? '−' : '';
    var vi = sign + whole + (frac ? ',' + frac : ''), en = sign + whole + (frac ? '.' + frac : '');
    return lang === 'vi' ? vi : lang === 'en' ? en : { vi: vi, en: en };
  }
  function same(a, b) { return Math.abs(a - b) < 1e-9; }

  function isId(qid) { return typeof qid === 'string' && qid.indexOf(PREFIX) === 0; }
  function parse(qid) {
    if (!isId(qid)) return null;
    var rest = qid.slice(PREFIX.length), dot = rest.lastIndexOf('.');
    if (dot < 0) return null;
    var seed = Number(rest.slice(dot + 1)), t = T[rest.slice(0, dot)];
    if (!t || !(seed >= 1 && seed <= MAX_SEED && Math.floor(seed) === seed)) return null;
    return { t: t, seed: seed };
  }
  function idOf(tplId, seed) { return PREFIX + tplId + '.' + seed; }

  function build(t, seed) {
    var raw = t.make(rng(seed));
    if (!raw || typeof raw.answer !== 'number' || !isFinite(raw.answer)) return null;
    // num: 'whole' (default, Toán 3: whole numbers ≥ 0) or 'real' (Toán 7: negative numbers and decimals allowed)
    var real = t.num === 'real', seen = [raw.answer], errors = [];
    (raw.errors || []).forEach(function (e) {
      if (typeof e.value !== 'number' || !isFinite(e.value)) return;
      if (!real && (e.value < 0 || Math.floor(e.value) !== e.value)) return;
      if (seen.some(function (v) { return same(v, e.value); })) return;
      seen.push(e.value);
      errors.push({ value: e.value, code: e.code, feedback: e.feedback });
    });
    // A mistake like 1/3 = 0.333333… is typed rounded (0,33): match it within 0.006 when nothing else is that close.
    if (real) errors.forEach(function (e) {
      if (Math.abs(e.value * 1000 - Math.round(e.value * 1000)) < 1e-6) return;
      var tol = 0.006 + (raw.tolerance || 0);
      if (seen.every(function (v) { return v === e.value || Math.abs(v - e.value) > 2 * tol; })) e.tolerance = 0.006;
    });
    return {
      id: idOf(t.id, seed), type: 'numeric', kind: 'compute', gen: true, template: t.id, skill: t.skill, yccd: t.yccd || null, level: t.level || 1,
      prompt: raw.prompt, answer: raw.answer, tolerance: real ? (raw.tolerance || 0) : 0, unit: raw.unit || undefined, num: real ? 'real' : 'whole',
      commonErrors: errors.map(function (e) { var c = { value: e.value, code: e.code, feedback: e.feedback }; if (e.tolerance) c.tolerance = e.tolerance; return c; }),
      wrongFeedback: raw.wrongFeedback, explain: raw.explain
    };
  }
  function question(lessonId, qid) {
    var p = parse(qid);
    if (!p || (lessonId && p.t.lesson !== lessonId)) return null;
    if (!CACHE[qid]) CACHE[qid] = build(p.t, p.seed);
    return CACHE[qid];
  }

  /** n fresh question ids for a skill: round robin over its templates; seeds depend on `salt` (a profile id) so two children
   *  get different numbers; ids in `used` ({id: true} or [ids]) are skipped. */
  function forSkill(skillId, n, used, salt) {
    var list = BY_SKILL[skillId] || [], out = [];
    if (!list.length || !(n > 0)) return out;
    var skip = {};
    if (Array.isArray(used)) used.forEach(function (q) { skip[q] = true; }); else if (used) Object.keys(used).forEach(function (q) { skip[q] = true; });
    var k = list.map(function () { return 0; }), guard = 0;
    while (out.length < n && guard++ < n * 50) {
      var i = out.length % list.length, t = list[i];
      var seed = 1 + ((hash(String(salt || '') + '|' + t.id) + k[i] * 7919) % MAX_SEED);
      k[i]++;
      var id = idOf(t.id, seed);
      if (skip[id] || out.indexOf(id) >= 0 || !question(t.lesson, id)) continue;
      out.push(id);
    }
    return out;
  }

  function define(t) {
    if (!t || !t.id || !t.lesson || !t.skill || typeof t.make !== 'function' || T[t.id]) throw new Error('gen: bad or duplicate template ' + (t && t.id));
    T[t.id] = t;
    (BY_SKILL[t.skill] = BY_SKILL[t.skill] || []).push(t);
    return t;
  }

  KL.gen = {
    define: define, question: question, forSkill: forSkill, isId: isId, idOf: idOf, rng: rng, fmt: fmt, dec: dec, MAX_SEED: MAX_SEED,
    template: function (id) { return T[id] || null; },
    templates: function (skillId) { return skillId ? (BY_SKILL[skillId] || []).slice() : Object.keys(T).map(function (k) { return T[k]; }); },
    skillOf: function (qid) { var p = parse(qid); return p ? p.t.skill : null; }
  };
})(typeof window !== 'undefined' ? window : globalThis);

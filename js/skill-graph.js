/* Skill prerequisites for "tìm bước còn vướng" (KL.today.rootCause), the live skill map and the parents' report.
 * Toán 3 and Toán 7 first, with a few cross-grade and cross-subject links that the lessons themselves state.
 *
 * Every edge is "to ← from": skill `to` is built on skill `from`. Nothing here is guessed:
 *   - The explanation is the note the lesson already shows in its summary links (`to` lesson → `from` lesson, or the reverse
 *     note), read at run time. `via` names another lesson of that summary when the note sits there.
 *   - Only when no note links the two lessons, an edge carries `proof`: the same rule written in both lessons. The test
 *     (tests/skill-graph.test.js) checks that both texts really contain it, and `why` then explains the link.
 *   - kind is computed, never written: 'needs' when the lesson of `from` is a manifest prerequisite (directly or through other
 *     prerequisites) of the lesson of `to`, or the same lesson; otherwise 'link' (a shared idea that helps, not a lock).
 * The diagnosis never decides that a base skill is weak because the later skill went wrong: each skill is judged only on its
 * own answers (js/today.js). */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function E(to, from, extra) { var e = { to: to, from: from }; if (extra) Object.keys(extra).forEach(function (k) { e[k] = extra[k]; }); return e; }
  var EDGES = [
    /* ---- Toán 3: numbers and operations to 100 000 ---- */
    E('o4-addsub', 'n4-read'),
    E('o4-muldiv', 'md-rem'),
    E('n5-read', 'n4-read'),
    E('n5-compare', 'n4-compare'),
    E('n5-round', 'n4-round'),
    E('o5-add', 'o4-addsub'),
    E('o5-add', 'n5-read'),
    E('o5-sub', 'o4-addsub'),
    E('m5-mul', 'o4-muldiv'),
    E('m5-mul', 'o5-add'),
    E('m5-div', 'o4-muldiv'),
    E('m5-div', 'md-rem'),
    E('m5-story', 'o5-story'),
    E('ex-order', 'm5-mul'),
    E('ex-order', 'm5-div'),
    E('ex-left', 'o5-add'),
    E('ex-left', 'o5-sub'),
    E('mm-add-sub', 'o4-addsub'),
    E('mm-add-sub', 'o5-add'),
    E('mm-mul-div', 'o4-muldiv'),
    /* ---- Toán 3: other topics built on multiplication and division ---- */
    E('fr-of', 'md-meaning'),
    E('pa-area', 'md-meaning'),
    E('mo-count', 'md-meaning'),
    E('ck-cal', 'md-rem'),
    E('ms-convert', 'md-meaning'),
    E('dt-calc', 'md-meaning'),
    E('dc-conclude', 'dt-read'),
    E('km-convert', 'ms-convert'),
    E('ro-clock', 'ck-read'),
    E('sm-tools', 'ms-unit'),
    E('sm-compose', 'pa-area'),
    /* ---- Toán 7 ---- */
    E('pq-direct', 'prop-cross'),
    E('pq-direct', 'prop-share'),
    E('pq-inverse', 'prop-cross'),
    E('prop-cross', 'r-frac'),
    /* No summary note joins m7-proportion and m6-fractions, but both lessons state the same rule. */
    E('prop-cross', 'm6-fr-cmp', {
      proof: [['m7-proportion', 'a · d = b · c'], ['m6-fractions', 'a · d = b · c']],
      why: { vi: 'Toán 6: hai phân số a/b và c/d bằng nhau khi a · d = b · c. Tỉ lệ thức a/b = c/d dùng đúng quy tắc tích chéo này.',
        en: 'Grade 6: the fractions a/b and c/d are equal when a · d = b · c. The proportion a/b = c/d uses exactly this cross-product rule.' } }),
    E('r-frac', 'm4-fr-def'),
    E('r-order', 'm4-fr-def'),
    E('pow-sign', 'r-sign'),
    E('pow-value', 'r-frac'),
    E('ot-order', 'pow-value'),
    E('ot-move', 'r-sign'),
    E('real-sqrt', 'pow-value'),
    E('real-line', 'r-order'),
    E('poly-value', 'r-sign'),
    E('pop-addsub', 'poly-collect'),
    E('pop-addsub', 'r-sign'),
    E('pdiv-long', 'pop-mul'),
    E('pdiv-long', 'pop-addsub'),
    E('par-pairs', 'ang-pair'),
    E('cong-sum', 'ang-pair'),
    E('cong-case', 'tri-ineq'),
    E('rt-case', 'cong-case'),
    E('rt-angle', 'cong-sum'),
    E('iso-angle', 'cong-sum', { via: 'm7-angles' }),
    E('iso-axis', 'cong-case'),
    E('tm-bisector', 'ang-bisect'),
    E('alt-circum', 'cong-case'),
    E('alt-foot', 'tri-angle'),
    E('gr-measure', 'cong-case'),
    E('gr-measure', 'iso-angle'),
    E('gr-shortest', 'tri-ineq'),
    E('dp-check', 'data-pie'),
    /* ---- across grades (the grade-7 lesson names the grade-3 or grade-4 lesson) ---- */
    E('data-kind', 'dt-read'),
    E('prob-kind', 'ch-kind'),
    E('prob-value', 'm4-fr-def'),
    E('prism-lateral', 'pa-peri'),
    E('box-cube', 'pa-area'),
    E('prism-faces', 'sy-solid'),
    /* ---- across subjects (the science lesson names the maths lesson) ---- */
    E('p7-reflect-law', 'ang-pair'),
    E('s3-ht-flow', 'ms-unit'),
    /* ---- HTG 2.0 (18/12/2026): science chains, every reason is a summary-link note of one of the two lessons ---- */
    /* Hoá 7: atom → element → electrons in the outer shell → bonds → valence → formula */
    E('c7-element-id', 'c7-atom-parts'),
    E('c7-table-layout', 'c7-element-id'),
    E('c7-bond-model', 'c7-element-table'),
    E('c7-bond-share', 'c7-bond-model'),
    E('c7-valence-read', 'c7-bond-model'),
    E('c7-formula-write-ratio', 'c7-valence-from-formula'),
    E('c7-formula-check-error', 'c7-formula-write-ratio'),
    /* Vật lý 7: straight rays → reflection; speed → sound, echo, braking; magnets → electromagnets, compass */
    E('p7-reflect-law', 'p7-light-beam'),
    E('p7-sound-travel', 'p7-speed-calc'),
    E('p7-echo', 'p7-sound-travel'),
    E('p7-echo', 'p7-speed-calc'),
    E('p7-road-safety', 'p7-speed-calc'),
    E('p7-road-safety', 'p7-force-friction'),
    E('p7-em-poles', 'p7-magnet-poles'),
    E('p7-cw-compass', 'p7-magnet-field'),
    E('p7-cw-triangle', 'tri-ineq'),
    E('p7-et-ratio', 'pq-direct'),
    /* Sinh 7: photosynthesis → respiration, transport, growth; and the maths they use */
    E('b7-resp-process', 'b7-ps-equation'),
    E('b7-pt-vessels', 'b7-ps-equation'),
    E('b7-gr-factors', 'b7-ps-factors'),
    E('b7-resp-process', 'b7-mt-energy'),
    E('b7-lw-transpire', 'b7-pt-stomata'),
    E('b7-lw-ratio', 'prop-cross'),
    E('b7-ft-volume', 'box-cube'),
    E('b7-sg-conditions', 'b7-gr-factors'),
    E('b7-sg-chance', 'prob-kind'),
    E('b7-me-expr', 'aexpr-words'),
    /* TN&XH 3 with Toán 3 */
    E('s3-bb-money', 'mo-change'),
    E('s3-ct-read', 'ms-unit'),
    E('s3-dr-four', 's3-dn-spin'),
    /* ---- Phòng thử PT-1…PT-3 (18/12/2026): base → the lab's skill, the lab's skill → where it is used. Each reason is a summary
     * note of one of the two lessons. Left out on purpose (no note says it): fr-compare ← md-meaning, ck-dur ← md-rem,
     * tri-ineq ← ang-pair, m4-fr-def ← fr-compare, s3-cz-* ← s3-dn-spin, ch-make ← dt-calc, p7-reflect-law ← p7-shadow
     * (p7-reflect-law ← p7-light-beam already says it). ---- */
    E('tm-scale', 'md-meaning'),
    E('ts-plan', 'tm-scale'),
    E('mo-change', 'md-meaning'),
    E('s3-ss-shadow', 's3-dr-four'),
    E('s3-ss-clock', 'ck-read'),
    E('s3-sh-hours', 'ck-dur'),
    E('prob-value', 'ch-make'),
    E('par-test', 'ang-pair'),
    E('thm-proof', 'par-test'),
    E('m8-pa-props', 'par-test'),
    E('p7-speed-graph', 'm5-sp-calc'),
    E('p7-echo', 'p7-reflect-law'),
    E('b7-ps-factors', 'p7-shadow'),
    E('c7-formula-build', 'c7-bond-model'),
    E('c7-formula-build', 'c7-element-table'),
    E('p8-ch-transfer', 'c7-atom-parts'),
    E('p8-cr-dir', 'c7-atom-parts'),
    /* ---- Phòng thử PT-4 (18/12/2026): each reason is a summary note of one of the two lessons. b7-lw-transpire ← b7-pt-stomata
     * is already above. Left out: as-shape ← mp-mid (m3-angles-shapes comes before m3-midpoint), m7-prisms and m7-proportion
     * notes (already linked through b7-ft-volume and the leaf-water proportion skill). ---- */
    E('mp-mid', 'ms-unit'),
    E('s3-fs-hazard', 's3-ht-flow'),
    E('p7-et-ratio', 'p7-em-design'),
    E('p8-cr-loop', 'p7-em-design'),
    E('b7-ft-gas', 'b7-ae-gas')
  ];

  function skill(id) { return KL.today && KL.today.skill ? KL.today.skill(id) : null; }
  function linksOf(lesson) {
    var L = KL.lessons && KL.lessons[lesson], s = L && L.steps && L.steps.summary;
    return (s && s.links) || [];
  }
  function noteBetween(a, b) {
    var x = linksOf(a).filter(function (l) { return l.lesson === b && l.note; })[0] || linksOf(b).filter(function (l) { return l.lesson === a && l.note; })[0];
    return x ? x.note : null;
  }
  /** Every manifest prerequisite of a lesson, through other prerequisites too. */
  function ancestors(lesson) {
    var out = {}, stack = [lesson];
    while (stack.length) {
      var n = KL.nodes && KL.nodes[stack.pop()];
      (n ? n.prerequisites : []).forEach(function (p) { if (!out[p]) { out[p] = 1; stack.push(p); } });
    }
    return out;
  }
  /** The edge with what the app shows: { to, from, kind, why, source, toSkill, fromSkill } or null when a part is missing. */
  function resolve(e) {
    var a = skill(e.to), b = skill(e.from);
    if (!a || !b || a.id === b.id) return null;
    var kind = a.lesson === b.lesson || ancestors(a.lesson)[b.lesson] ? 'needs' : 'link';
    var why = null, source = null;
    if (e.via) { why = noteBetween(a.lesson, e.via); source = { lesson: a.lesson, link: e.via }; }
    if (!why) { why = noteBetween(a.lesson, b.lesson); source = why ? { lesson: a.lesson, link: b.lesson } : null; }
    if (!why && e.proof) { why = e.why; source = { proof: e.proof }; }
    if (!why) return null;
    return { to: a.id, from: b.id, kind: kind, why: why, source: source, toSkill: a, fromSkill: b,
      crossGrade: (KL.nodes[a.lesson] || {}).grade !== (KL.nodes[b.lesson] || {}).grade,
      crossSubject: (KL.nodes[a.lesson] || {}).subject !== (KL.nodes[b.lesson] || {}).subject };
  }
  var cache = null;
  function all() {
    if (!cache) cache = EDGES.map(resolve).filter(Boolean);
    return cache;
  }

  KL.skillGraph = {
    EDGES: EDGES, resolve: resolve, ancestors: ancestors,
    /** Resolved edges (cached after the first call; lessons must be registered). */
    edges: function () { return all(); },
    /** Skills `id` is built on: [edge]. */
    into: function (id) { return all().filter(function (e) { return e.to === id; }); },
    /** Skills built on `id`: [edge]. */
    outOf: function (id) { return all().filter(function (e) { return e.from === id; }); },
    reset: function () { cache = null; }
  };

  /* ---------------- what one child's own answers say about one skill ----------------
   * kind (from that skill's own evidence only, never from another skill):
   *   none      no answer yet                                     → "Cần kiểm tra thêm"
   *   blank     only exam questions left empty                    → "Cần kiểm tra thêm"
   *   once      the last answer wrong, a single wrong answer      → "Cần kiểm tra thêm"
   *   same      wrong again on the SAME question                  → not enough to say why
   *   two       wrong on two DIFFERENT questions in a row         → the only case that starts a search for an earlier step
   *   hint      right after a hint or a wrong first try
   *   solo-once right on the first try, on its own, only once     → "Cần kiểm tra thêm" before calling it solid
   *   solo      right on its own (the status rule of js/today.js says "solid")
   *   retained  right on its own at a LATER re-check with another question (remembered, not just redone) */
  var RIGHT = { solo: 1, hint: 1, 're-ok': 1 };
  var VERDICT = { none: 'check', blank: 'check', once: 'check', same: 'check', 'solo-once': 'check', two: 'weak', hint: 'hint', solo: 'ok', retained: 'ok' };
  function key(e) { return (e.lesson || '') + '|' + e.q; }
  function trace(p, id) {
    var T = KL.today, all = (T.evidence(p)[id] || []), st = T.skillStatus(p, id);
    var real = all.filter(function (e) { return e.r !== 'blank'; });
    var out = { skill: id, status: st.status, n: real.length, blanks: all.length - real.length, lastAt: st.lastAt, solo: st.solo, hint: st.hint, miss: st.miss,
      recheck: st.recheck, missQs: [], kind: 'none', firstAt: real.length ? real[0].at : null };
    if (!real.length) {
      if (st.legacy && st.status === 'needs') { out.kind = 'once'; out.n = st.n; out.legacy = true; }
      else out.kind = out.blanks ? 'blank' : 'none';
      if (out.blanks) out.lastAt = all[all.length - 1].at;
      return out;
    }
    var last = real[real.length - 1], tail = [];
    for (var i = real.length - 1; i >= 0 && !RIGHT[real[i].r]; i--) tail.push(real[i]);
    var qs = {};
    tail.forEach(function (e) { if (e.q) qs[key(e)] = 1; });
    out.missQs = Object.keys(qs);
    if (last.r === 're-ok') out.kind = 'retained';
    else if (last.r === 'solo') out.kind = st.status === 'solid' ? 'solo' : 'solo-once';
    else if (last.r === 'hint') out.kind = 'hint';
    else if (out.missQs.length >= 2) out.kind = 'two';
    else if (tail.length >= 2) out.kind = 'same';   // the same question again (or answers with no question id): not two mistakes
    else out.kind = 'once';
    return out;
  }
  /** Label, icon and colour of a kind. Colour is never the only signal: every chip also has its icon and words. */
  var LOOK = {
    none: { icon: '⚪', tone: 'unknown', vi: 'Cần kiểm tra thêm', en: 'Needs more checking' },
    blank: { icon: '⚪', tone: 'unknown', vi: 'Bỏ trống: cần kiểm tra thêm', en: 'Left blank: needs more checking' },
    once: { icon: '🟠', tone: 'once', vi: 'Sai 1 câu: cần kiểm tra thêm', en: 'One wrong answer: needs more checking' },
    same: { icon: '🟠', tone: 'once', vi: 'Sai lại đúng câu cũ', en: 'Wrong again on the same question' },
    two: { icon: '🔴', tone: 'weak', vi: 'Sai ở hai câu khác nhau', en: 'Wrong on two different questions' },
    hint: { icon: '🟡', tone: 'hint', vi: 'Đúng sau gợi ý', en: 'Right after a hint' },
    'solo-once': { icon: '🟢', tone: 'solo-once', vi: 'Tự đúng 1 lần: cần kiểm tra thêm', en: 'Right on their own once: needs more checking' },
    solo: { icon: '🟢', tone: 'solid', vi: 'Tự làm được', en: 'Can do it on their own' },
    retained: { icon: '🔵', tone: 'retained', vi: 'Vẫn đúng ở lần ôn sau', en: 'Still right at a later re-check' }
  };
  var KIND = {
    needs: { vi: 'Cần học trước', en: 'Needed first' },
    link: { vi: 'Liên hệ, không bắt buộc', en: 'Related, not required' }
  };

  /** Can this child open a practice set of `id` now? Courses of the child, plus any skill the graph reaches from them (an earlier
   *  step, maybe of another grade). A locked lesson stays locked: then the lesson page explains how to open it. */
  function reachable(p, id) {
    var T = KL.today, mine = T.coursesOf(p), s = T.skill(id);
    if (!s) return false;
    if (mine.indexOf(s.course) >= 0) return true;
    var seen = {}, stack = [id];
    while (stack.length) {
      var x = stack.pop();
      if (seen[x]) continue;
      seen[x] = 1;
      var up = KL.skillGraph.outOf(x);
      for (var i = 0; i < up.length; i++) {
        if (mine.indexOf(up[i].toSkill.course) >= 0) return true;
        stack.push(up[i].to);
      }
    }
    return false;
  }
  function locked(p, id) {
    var s = KL.today.skill(id);
    return !!(s && KL.mastery && KL.lessons[s.lesson] && KL.mastery.state(p, s.lesson) === 'locked');
  }
  /** Where a tap on a skill goes: { href, mode: 'practise' | 'lesson' | 'unlock' }. A locked lesson the child never answered
   *  stays locked (the lesson page says how to open it); a skill already answered, in a test for instance, can be practised. */
  function target(p, id) {
    var s = KL.today.skill(id);
    if (!s) return null;
    if (locked(p, id) && !trace(p, id).n) return { href: '#/lesson/' + s.lesson, mode: 'unlock' };   // met in a test already: practise it like the test result offers
    if (reachable(p, id) && KL.today.poolOf(s, p).length) return { href: '#/today/skill/' + id, mode: 'practise' };
    return { href: '#/lesson/' + s.lesson, mode: 'lesson' };
  }

  var MAX_DEPTH = 4;
  /** Find the earlier step to look at when `id` keeps going wrong.
   *  Starts only when this skill was wrong on two different questions in a row (kind 'two'). Each earlier skill is judged on its
   *  own answers: 'weak' (two different wrong answers of its own) is followed further down, 'check' (no data, blank, one wrong
   *  answer, the same question twice, or right only once) asks for a short check with another question, 'hint' asks for practice,
   *  'ok' closes the branch. A skill already seen is not visited again (no loops; a skill shared by two branches appears once).
   *  Returns { active, target, self, state, tree: [node], next: { skill, action, href, mode }, path: [node], back } where
   *  node = { skill, edge, trace, verdict, depth, children }, state 'check' | 'review' | 'ready' | 'nobase', or { active: false }. */
  function rootCause(p, id) {
    var T = KL.today, s = T.skill(id);
    if (!s) return { active: false };
    var self = trace(p, id);
    if (self.kind !== 'two') return { active: false, target: s, self: self };
    var seen = {}; seen[id] = 1;
    function grow(edge, depth) {
      var t = trace(p, edge.from), n = { skill: edge.fromSkill, edge: edge, trace: t, verdict: VERDICT[t.kind], depth: depth, children: [] };
      if (n.verdict === 'weak' && depth < MAX_DEPTH) KL.skillGraph.into(edge.from).forEach(function (e) {
        if (seen[e.from]) return;
        seen[e.from] = 1;
        n.children.push(grow(e, depth + 1));
      });
      return n;
    }
    var first = KL.skillGraph.into(id).filter(function (e) { if (seen[e.from]) return false; seen[e.from] = 1; return true; });
    var tree = first.map(function (e) { return grow(e, 1); });
    function pickIn(list) {
      var i, r;
      for (i = 0; i < list.length; i++) if (list[i].verdict === 'weak') { r = pickIn(list[i].children); return r || { node: list[i], action: 'practise' }; }
      for (i = 0; i < list.length; i++) if (list[i].verdict === 'check') return { node: list[i], action: 'check' };
      for (i = 0; i < list.length; i++) if (list[i].verdict === 'hint') return { node: list[i], action: 'practise' };
      return null;
    }
    var pick = pickIn(tree), state, next;
    if (!tree.length) { state = 'nobase'; next = { skill: s, action: 'retry' }; }
    else if (!pick) { state = 'ready'; next = { skill: s, action: 'retry' }; }
    else { state = pick.action === 'check' ? 'check' : 'review'; next = { skill: pick.node.skill, action: pick.action }; }
    var go = target(p, next.skill.id);
    next.href = go.href; next.mode = go.mode;
    var path = [];
    (function find(list, trail) {
      for (var i = 0; i < list.length; i++) {
        var t2 = trail.concat([list[i]]);
        if (pick && list[i] === pick.node) { path = t2; return true; }
        if (find(list[i].children, t2)) return true;
      }
      return false;
    })(tree, []);
    return { active: true, target: s, self: self, state: state, tree: tree, next: next, path: path, back: target(p, id) };
  }
  /** After a practice set of `id`: the later skill this child was sent here from (its root-cause path passes through `id`). */
  function returnTo(p, id) {
    var seen = {}, queue = [id];
    seen[id] = 1;
    while (queue.length) {
      var x = queue.shift();
      var up = KL.skillGraph.outOf(x);
      for (var i = 0; i < up.length; i++) {
        var u = up[i].to;
        if (seen[u]) continue;
        seen[u] = 1;
        var rc = rootCause(p, u);
        if (rc.active && contains(rc.tree, id)) return { skill: rc.target, href: rc.back.href, mode: rc.back.mode, cause: rc };
        queue.push(u);
      }
    }
    return null;
  }
  function contains(list, id) { return list.some(function (n) { return n.skill.id === id || contains(n.children, id); }); }

  /** How sure the app can be about one skill: 'high' (a later re-check, or 3+ answers with 2 on its own), 'mid' (2+ answers),
   *  'low' (fewer: "Cần kiểm tra thêm"). */
  function certainty(t) {
    if (t.kind === 'retained' || (t.n >= 3 && t.solo >= 2)) return 'high';
    if (t.n >= 2) return 'mid';
    return 'low';
  }

  /** Coverage of the graph per course: skills, skills with an earlier step, skills that lead somewhere, skills with no edge. */
  function coverage(courses) {
    var T = KL.today, edges = all(), out = {};
    courses.forEach(function (c) {
      var list = T.SKILLS.filter(function (s) { return s.course === c; });
      var into = {}, from = {};
      edges.forEach(function (e) { into[e.to] = 1; from[e.from] = 1; });
      out[c] = { skills: list.length, withBase: list.filter(function (s) { return into[s.id]; }).length,
        leadsOn: list.filter(function (s) { return from[s.id]; }).length,
        alone: list.filter(function (s) { return !into[s.id] && !from[s.id]; }).map(function (s) { return s.id; }),
        edges: edges.filter(function (e) { return e.toSkill.course === c || e.fromSkill.course === c; }).length,
        needs: edges.filter(function (e) { return e.toSkill.course === c && e.kind === 'needs'; }).length,
        link: edges.filter(function (e) { return e.toSkill.course === c && e.kind === 'link'; }).length,
        crossGrade: edges.filter(function (e) { return (e.toSkill.course === c || e.fromSkill.course === c) && e.crossGrade; }).length,
        crossSubject: edges.filter(function (e) { return (e.toSkill.course === c || e.fromSkill.course === c) && e.crossSubject; }).length };
    });
    return out;
  }
  /** The longest chain of earlier steps above `id` (each step 'needs' or 'link'), for docs and tests. */
  function longestChain(id, seen) {
    seen = seen || {};
    if (seen[id]) return [id];
    seen[id] = 1;
    var best = [id];
    KL.skillGraph.into(id).forEach(function (e) {
      var c = longestChain(e.from, Object.assign({}, seen));
      if (c.length + 1 > best.length) best = [id].concat(c);
    });
    return best;
  }

  /** The parents' report for one child and one course, as five answers (js/today-path.js draws it):
   *   understood  skills the child did right on their own (solo, retained), with dates and how sure the app is;
   *   stuck       skills still wrong or only right after a hint (two, same, once, hint), plus blank-only skills apart;
   *   causes      for each skill wrong on two different questions, the earlier step to look at (rootCause), never a guess;
   *   retention   re-checks with another question some days later (remembered) kept apart from a redo right after a hint;
   *   action      ONE thing to do today, with a question the parent can ask and the button that opens it: the earlier step of a
   *               root cause when there is one, otherwise the same suggestion as the child's "Hôm nay học gì?" card. */
  function parentInsight(p, course, at) {
    var T = KL.today, now = at ? new Date(at) : KL.now();
    var rows = T.SKILLS.filter(function (s) { return s.course === course; }).map(function (s) { return { skill: s, trace: trace(p, s.id) }; });
    var seen = rows.filter(function (r) { return r.trace.n || r.trace.blanks; });
    function only(kinds) { return seen.filter(function (r) { return kinds.indexOf(r.trace.kind) >= 0; }); }
    var order = { two: 0, same: 1, hint: 2, once: 3, retained: 0, solo: 1 };
    function byKind(a, b) { return order[a.trace.kind] - order[b.trace.kind] || (b.trace.lastAt || '').localeCompare(a.trace.lastAt || ''); }
    var understood = only(['retained', 'solo']).sort(byKind).map(function (r) { r.certainty = certainty(r.trace); return r; });
    var stuck = only(['two', 'same', 'hint', 'once']).sort(byKind).map(function (r) { r.certainty = certainty(r.trace); return r; });
    var unsure = only(['solo-once']);
    var blanks = only(['blank']);
    var causes = stuck.filter(function (r) { return r.trace.kind === 'two'; }).map(function (r) { return rootCause(p, r.skill.id); }).filter(function (c) { return c.active; });
    var ev = T.evidence(p), rechecks = [], redo = 0, ids = {};
    rows.forEach(function (r) { ids[r.skill.id] = 1; });
    Object.keys(ev).forEach(function (sid) {
      if (!ids[sid]) return;
      ev[sid].forEach(function (e) {
        if (e.r === 're-ok' || e.r === 're-miss') rechecks.push({ skill: T.skill(sid), ok: e.r === 're-ok', at: e.at, src: e.src });
        else if (e.r === 'hint') redo++;
      });
    });
    rechecks.sort(function (a, b) { return b.at.localeCompare(a.at); });
    var pending = ((p.today && p.today.followups) || []).filter(function (f) { return ids[f.skill] && !f.result; })
      .map(function (f) { return { skill: T.skill(f.skill), dueAt: f.dueAt, due: Date.parse(f.dueAt) <= now.getTime() }; });
    var action = null;
    function named(s) { return { vi: s.name.vi, en: s.name.en }; }
    if (causes.length) {
      var c = causes[0], x = named(c.next.skill), y = named(c.target);
      action = { kind: c.next.action, skill: c.next.skill, href: c.next.href, mode: c.next.mode, from: c.target,
        what: c.next.action === 'check' ? { vi: 'Kiểm tra nhanh bước nền “' + x.vi + '” bằng câu khác.', en: 'A quick check of the earlier step "' + x.en + '" with other questions.' }
          : c.next.action === 'practise' ? { vi: 'Luyện bước nền “' + x.vi + '”, rồi quay lại “' + y.vi + '”.', en: 'Practise the earlier step "' + x.en + '", then go back to "' + y.en + '".' }
          : { vi: 'Bước nền đã ổn. Cho con thử lại “' + y.vi + '” với câu mới.', en: 'The earlier steps look fine. Let them retry "' + y.en + '" with new questions.' },
        ask: c.next.action === 'retry' ? { vi: 'Lần trước con sai ở bước nào? Lần này con sẽ làm khác chỗ nào?', en: 'Which step went wrong last time? What will you do differently now?' }
          : { vi: 'Khi làm “' + y.vi + '”, con dùng “' + x.vi + '” ở bước nào? Con lấy một ví dụ nhé.', en: 'When you do "' + y.en + '", at which step do you use "' + x.en + '"? Show me an example.' } };
    } else {
      var tip = T.pick(p, now, course), what = tip.reason, ts = tip.skill ? T.skill(tip.skill) : null;
      if (tip.kind === 'drill' && ts && VERDICT[trace(p, ts.id).kind] === 'ok')   // old wrong answers still in "Lỗi hay sai", the skill itself is fine now
        what = { vi: 'Con đã tự làm đúng “' + ts.name.vi + '” với câu khác. Còn ' + tip.count + ' câu sai cũ chưa làm lại, khoảng ' + tip.minutes + ' phút.',
          en: 'They already did "' + ts.name.en + '" right on their own with other questions. ' + tip.count + ' old wrong answers are left to redo, about ' + tip.minutes + ' min.' };
      action = { kind: tip.kind, skill: ts, href: tip.href, mode: 'practise', what: what,
        ask: { vi: 'Học xong, con kể lại một ý con vừa hiểu bằng lời của mình nhé?', en: 'Afterwards, tell me one idea you understood, in your own words.' } };
    }
    return { course: course, label: T.label(course), understood: understood, stuck: stuck, unsure: unsure, blanks: blanks, causes: causes,
      retention: { rechecks: rechecks.slice(0, 5), pending: pending, redo: redo }, action: action, seen: seen.length, total: rows.length };
  }

  var G = KL.skillGraph;
  G.trace = trace; G.LOOK = LOOK; G.KIND = KIND; G.VERDICT = VERDICT; G.rootCause = rootCause; G.returnTo = returnTo;
  G.target = target; G.reachable = reachable; G.locked = locked; G.certainty = certainty; G.coverage = coverage; G.longestChain = longestChain;
  G.MAX_DEPTH = MAX_DEPTH; G.parentInsight = parentInsight;
})(typeof window !== 'undefined' ? window : globalThis);

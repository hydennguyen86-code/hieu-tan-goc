/* Hiểu Tận Gốc 2.0 · playable explorations ("phòng thử"), Mau-HTG-2/GIAO-CLAUDE.md PR B.
 * A lab sits next to a lesson (never replaces a step) and follows: original problem always visible → predict (never graded)
 * → try on a model (every drag has buttons too) → explanation (opens after a try, or with "Xem minh họa") → new questions
 * the child solves alone (a wrong answer gets a hint about that answer, never the answer; try again as often as needed).
 *
 * Content: js/labs/<lessonId>.js calls KL.labs.define({ lesson, skill, hero, base, predict, model, explain, transfer }).
 * State: profile.today.labs[lessonId] (saved with the profile: reload, offline, backup, family sync all keep it; one per learner).
 *   { predict: index | null, tried: bool, shown: bool, values: {...}, answers: { qid: { first: bool, tries, done } }, recorded: ISO | null }
 * Evidence (js/today.js): once, when every new question is done. 'solo' if each was right on the first try, else 'hint'.
 *   A re-check with ANOTHER question of the skill is booked (KL.today.afterSession), so "solid" never rests on this lab alone.
 *   Reloading, re-opening or "Thử lại từ đầu" never records it twice.
 * Anti-guessing (every lab, now and later): the new questions show their options in an order dealt per learner and per round
 *   (deal()): the right answer sits at a DIFFERENT position in each question (while there are no more questions than options),
 *   so pressing the same place again and again never solves them all, and never counts as "solo". Answers, hints and proofs stay
 *   keyed by the option's own index in the content, so they always match; the order is saved in the state (same after a reload,
 *   a new one after "Thử lại từ đầu"); progress saved before the order existed keeps working.
 *   State also holds order: { qid: [option index shown 1st, 2nd, …] }.
 * Lesson gates, steps and scores are not touched.
 *
 * "Con thử làm thầy cô" (kind: 'teacher', same engine, Mau-HTG-2 TC-1): a character makes a claim that sounds right; the child
 *   judges it (predict, never graded), looks for a counterexample on the model, then picks how to re-explain it and solves a
 *   new question (transfer: anti-guessing as above). Extra fields:
 *     id: 'tc-<lesson>' (a lesson may have a lab AND a teacher activity; state is kept under the id),
 *     character: { name: {vi,en}, says: {vi,en} },
 *     model.counter(v) → true when the model now shows the claim is wrong (a counterexample the child can see),
 *     model.example: control values that show one (used by "Xem minh họa"), model.special(v) (optional): the case where the
 *     claim happens to hold, so "chỉ đúng khi" can be checked on the model too.
 *   The explanation opens once a counterexample has been on the model (state.found) or after "Xem minh họa".
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL) return;
  var ui = KL.ui, h = ui && ui.h, bi = ui && ui.bi;   // only render() needs the DOM; the rest also runs in the Node tests
  function B(vi, en) { return { vi: vi, en: en }; }
  var LABS = {};
  var META = {};
  var ORDER = [];

  function trackOrder(id) { if (ORDER.indexOf(id) < 0) ORDER.push(id); }
  function define(lab) {
    if (!lab.id) lab.id = lab.lesson;
    LABS[lab.id] = lab;
    trackOrder(lab.id);
    return lab;
  }
  function registerMeta(items) {
    (items || []).forEach(function (m) {
      if (!m || !m.id) return;
      var stub = {
        id: m.id,
        lesson: m.lesson,
        skill: m.skill || null,
        kind: m.kind || undefined,
        file: m.file || m.id,
        hero: m.hero || null,
        minutes: m.minutes || undefined,
        transfer: (m.transferIds || []).map(function (tid) { return { id: tid }; }),
        _meta: true
      };
      META[m.id] = stub;
      trackOrder(m.id);
    });
  }
  if (Array.isArray(KL.labIndexData)) registerMeta(KL.labIndexData);

  function isLoaded(id) { return !!LABS[id]; }
  function get(id) { return LABS[id] || META[id] || null; }
  function all() { return ORDER.map(function (k) { return LABS[k] || META[k]; }).filter(Boolean); }
  function metaList() { return ORDER.map(function (k) { return META[k] || LABS[k]; }).filter(Boolean); }
  /** Every activity of one lesson: its lab first, then a "Con thử làm thầy cô" activity if there is one. */
  function forLesson(lesson) { return all().filter(function (l) { return l.lesson === lesson; }).sort(function (a, b) { return (a.kind === 'teacher') - (b.kind === 'teacher'); }); }
  function teacher(lab) { return !!lab && lab.kind === 'teacher'; }
  function blank() { return { predict: null, tried: false, shown: false, found: false, values: {}, answers: {}, recorded: null, order: null }; }
  function state(p, id) {
    if (!p) return blank();
    if (!p.today || typeof p.today !== 'object') p.today = {};
    var labs = p.today.labs || (p.today.labs = {});
    var s = labs[id];
    if (!s || typeof s !== 'object') s = labs[id] = blank();
    if (!s.values || typeof s.values !== 'object') s.values = {};
    if (!s.answers || typeof s.answers !== 'object') s.answers = {};
    return s;
  }
  function peek(p, id) { return p && p.today && p.today.labs && p.today.labs[id] || null; }
  /** 0 predict, 1 try the model, 2 new questions, 3 done. */
  function progress(p, id) {
    var lab = get(id), s = peek(p, id);
    if (!lab || !s) return 0;
    if (lab.transfer.every(function (q) { return s.answers[q.id] && s.answers[q.id].done; })) return 3;
    if (opened(lab, s)) return 2;
    return s.predict == null ? 0 : 1;
  }
  /** The explanation and new questions are open: after a try (lab), after a counterexample was on the model (teacher), or "show me". */
  function opened(lab, s) { return !!(s.shown || (teacher(lab) ? s.found : s.tried)); }
  function valuesOf(lab, s) {
    var v = {};
    lab.model.controls.forEach(function (c) {
      var x = s.values[c.id];
      v[c.id] = c.values.indexOf(x) >= 0 ? x : c.start;
    });
    return v;
  }
  /* ---------- anti-guessing: the order the options of the new questions are shown in ---------- */
  function shuffled(list, rnd) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /** { qid: [option index shown at position 0, 1, …] }. The right answer's position differs from one question to the next
   *  (the positions of a random permutation, cycled only if there are more questions than options). */
  function deal(lab, rnd) {
    rnd = rnd || KL.labs.random || Math.random;
    var width = Math.min.apply(null, lab.transfer.map(function (q) { return q.options.length; }));
    var spots = shuffled(Array.from({ length: width }, function (_, i) { return i; }), rnd), out = {};
    lab.transfer.forEach(function (q, k) {
      var n = q.options.length, at = spots[k % width];
      var rest = shuffled(Array.from({ length: n }, function (_, i) { return i; }).filter(function (i) { return i !== q.correct; }), rnd);
      rest.splice(at, 0, q.correct);
      out[q.id] = rest;
    });
    // "Con thử làm thầy cô": the claims are mostly wrong, so "Wrong" must not sit in the same place every time
    if (teacher(lab)) out._predict = shuffled(lab.predict.options.map(function (_, i) { return i; }), rnd);
    return out;
  }
  function validOrder(o, n) {
    if (!Array.isArray(o) || o.length !== n) return false;
    var seen = {};
    return o.every(function (x) { var ok = x === (x | 0) && x >= 0 && x < n && !seen[x]; seen[x] = 1; return ok; });
  }
  /** The saved order for this learner and round; dealt (and kept in the state) when missing or no longer matching the content. */
  function order(p, id) {
    var lab = get(id), s = state(p, id);
    if (!lab) return null;
    var o = s.order;
    if (!o || typeof o !== 'object' || lab.transfer.some(function (q) { return !validOrder(o[q.id], q.options.length); }) ||
      (teacher(lab) && !validOrder(o._predict, lab.predict.options.length))) o = s.order = deal(lab);
    return o;
  }
  /** One press on a new question, by the option's own index in the content (never its shown position). Questions open one
   *  after another: a press on a later one before the earlier ones are done does nothing. Returns the answer record or null. */
  function answer(p, id, qid, i, at) {
    var lab = get(id), s = state(p, id), k = lab ? lab.transfer.map(function (q) { return q.id; }).indexOf(qid) : -1;
    if (k < 0) return null;
    var q = lab.transfer[k];
    if (!(i >= 0 && i < q.options.length)) return null;
    if (lab.transfer.slice(0, k).some(function (x) { return !(s.answers[x.id] && s.answers[x.id].done); })) return null;
    var r = s.answers[qid] || (s.answers[qid] = { first: null, tries: 0, done: false });
    if (r.done) return r;
    r.tries++; r.last = i;
    if (r.first === null) r.first = i === q.correct;
    if (i === q.correct) r.done = true;
    record(p, lab, s, at);
    return r;
  }

  /** Evidence, once. Returns the entry or null. */
  function record(p, lab, s, at) {
    if (s.recorded || !KL.today || !p) return null;
    var done = lab.transfer.every(function (q) { return s.answers[q.id] && s.answers[q.id].done; });
    if (!done) return null;
    var solo = lab.transfer.every(function (q) { return s.answers[q.id].first; });
    var e = KL.today.addEvidence(p, lab.skill, { r: solo ? 'solo' : 'hint', q: lab.transfer[0].id, lesson: lab.lesson, src: 'explore', at: at });
    s.recorded = (e && e.at) || new Date().toISOString();
    if (KL.today.afterSession) KL.today.afterSession(p, lab.skill, lab.transfer.map(function (q) { return q.id; }), at);
    return e;
  }

  /** What a control changes, in one short line: "Đổi: … (giới hạn), đơn vị … · Giữ nguyên: … · Quan hệ: …". */
  function specLine(sp) {
    function part(k) { return sp[k] || B('', ''); }
    var c = part('change'), u = part('unit'), r = part('range'), k = part('keep'), q = part('rule');
    return B('Đổi: ' + c.vi + (r.vi ? ' (' + r.vi + ')' : '') + (u.vi ? ', đơn vị ' + u.vi : '') + (k.vi ? ' · Giữ nguyên: ' + k.vi : '') + (q.vi ? ' · Quan hệ: ' + q.vi : ''),
      'Change: ' + c.en + (r.en ? ' (' + r.en + ')' : '') + (u.en ? ', unit ' + u.en : '') + (k.en ? ' · Kept: ' + k.en : '') + (q.en ? ' · Rule: ' + q.en : ''));
  }

  function svgBox(markup, alt, cls) {
    var box = h('div.lab-pic' + (cls ? '.' + cls : ''));
    box.innerHTML = markup;
    var svg = box.querySelector('svg');
    if (svg) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', KL.i18n.plain(alt)); svg.setAttribute('focusable', 'false'); }
    box.setAttribute('data-alt', KL.i18n.plain(alt));   // the words of the picture (also its aria-label), for tests and reviewers
    return box;
  }

  /** The page body. opts: { profile, onDone } */
  function render(id, opts) {
    var lab = LABS[id] || null;
    if (!lab) {
      var meta = META[id];
      if (!meta) return null;
      var box = h('div.lab-loading', { 'data-lab-loading': id, role: 'status' }, [
        bi(B('Đang mở phòng thử…', 'Loading try-it lab…'), 'p', 'muted')
      ]);
      if (KL.loader && KL.loader.ensureLab) {
        var token = KL.loader.beginNav();
        KL.loader.ensureLab(meta.file || id).then(function (ok) {
          if (!box.isConnected || !KL.loader.isCurrent(token)) return;
          if (ok && LABS[id]) box.replaceWith(render(id, opts));
          else KL.loader.errorCard(box, function () { box.replaceWith(render(id, opts)); });
        });
      }
      return box;
    }
    opts = opts || {};
    var p = opts.profile || (KL.store && KL.store.active()), s = state(p, id);
    function save() { if (KL.store) KL.store.save(); }
    var tc = teacher(lab), root0 = h('div.lab' + (tc ? '.lab-tc' : ''), { 'data-lab': id });

    function draw() {
      ui.clear(root0);
      var v = valuesOf(lab, s), stage = progress(p, id);
      root0.setAttribute('data-stage', String(stage));
      /* 1 · the original problem, always visible */
      root0.appendChild(h('section.lab-card.lab-base', { 'aria-labelledby': 'lab-base-h' }, [
        bi(B('Bài toán gốc', 'The original problem'), 'h2', 'lab-h'),
        bi(lab.base.text, 'p'), lab.base.keep ? bi(lab.base.keep, 'p', 'lab-keep') : null,
        svgBox(lab.base.draw(), lab.base.alt)
      ]));
      root0.lastChild.querySelector('h2').id = 'lab-base-h';
      if (tc) root0.appendChild(h('section.lab-card.lab-teacher', { 'data-teacher': lab.id }, [
        bi(B(lab.character.name.vi + ' nói:', lab.character.name.en + ' says:'), 'p', 'lab-step'),
        h('blockquote.lab-says', null, bi(lab.character.says, 'p')),
        bi(B('Con làm thầy cô: bạn ấy nói đúng không? Thử trên mô hình rồi giải thích lại cho bạn.', 'You are the teacher: is that right? Check it on the model, then explain it back.'), 'p', 'lab-muted')
      ]));
      /* 2 · predict (never graded, kept to compare) */
      var pred = h('section.lab-card.lab-predict', null, [h('p.lab-step', null, bi(tc ? B('1 · Bạn ấy nói đúng không?', '1 · Is it right?') : B('1 · Dự đoán', '1 · Predict'))), bi(lab.predict.question, 'h2', 'lab-h')]);
      var group = h('div.lab-choices', { role: 'group', 'aria-label': KL.i18n.plain(lab.predict.question) });
      (tc ? order(p, id)._predict : lab.predict.options.map(function (_, i) { return i; })).forEach(function (i) {
        var o = lab.predict.options[i];
        group.appendChild(h('button.lab-choice', { type: 'button', 'aria-pressed': String(s.predict === i), 'data-predict': i, onclick: function () {
          s.predict = i; save(); draw(); focus('[data-predict="' + i + '"]');
        } }, bi(o)));
      });
      pred.appendChild(group);
      pred.appendChild(bi(s.predict == null ? B('Đoán thử thôi, không tính đúng sai.', 'Just a guess: it is never marked right or wrong.')
        : B('Con đoán: “' + lab.predict.options[s.predict].vi + '”. Giờ thử trên mô hình để kiểm tra.', 'Your guess: “' + lab.predict.options[s.predict].en + '”. Now check it on the model.'), 'p', 'lab-note'));
      root0.appendChild(pred);
      if (s.predict == null && !s.shown) return;
      /* 3 · the model */
      var m = lab.model, model = h('section.lab-card.lab-model', null, [h('p.lab-step', null, bi(tc ? B('2 · Tìm phản ví dụ trên mô hình', '2 · Find a counterexample on the model') : B('2 · Thử trên mô hình', '2 · Try the model'))), bi(m.title, 'h2', 'lab-h'), m.keep ? bi(m.keep, 'p', 'lab-keep') : null]);
      m.controls.forEach(function (c) {
        var idx = c.values.indexOf(v[c.id]), wrap = h('div.lab-control', { 'data-control': c.id });
        var name = KL.i18n.plain(c.label);
        function set(x) { s.values[c.id] = x; s.tried = true; if (tc && m.counter(valuesOf(lab, s))) s.found = true; save(); draw(); }
        wrap.appendChild(bi(c.label, 'label', 'lab-label'));
        wrap.lastChild.setAttribute('for', 'lab-' + c.id);
        if (c.spec) wrap.appendChild(bi(specLine(c.spec), 'p', 'lab-spec'));
        var row = h('div.lab-row');
        if (c.kind === 'range') {
          row.appendChild(h('button.lab-step-btn', { type: 'button', 'aria-label': name + ' −', 'data-dec': c.id, disabled: idx <= 0 ? true : null, onclick: function () { set(c.values[idx - 1]); focus('[data-dec="' + c.id + '"]'); } }, '−'));
          row.appendChild(h('input.lab-range', { id: 'lab-' + c.id, type: 'range', min: 0, max: c.values.length - 1, step: 1, value: idx,
            'aria-valuetext': c.text(v[c.id]).vi + ' / ' + c.text(v[c.id]).en,
            onchange: function (e) { set(c.values[+e.target.value]); focus('#lab-' + c.id); } }));
          row.appendChild(h('button.lab-step-btn', { type: 'button', 'aria-label': name + ' +', 'data-inc': c.id, disabled: idx >= c.values.length - 1 ? true : null, onclick: function () { set(c.values[idx + 1]); focus('[data-inc="' + c.id + '"]'); } }, '+'));
          row.appendChild(bi(c.text(v[c.id]), 'output', 'lab-value'));
        } else {
          row.setAttribute('role', 'group'); row.setAttribute('aria-label', name); row.id = 'lab-' + c.id;
          c.values.forEach(function (x) {
            row.appendChild(h('button.lab-choice.lab-small', { type: 'button', 'aria-pressed': String(v[c.id] === x), 'data-pick': c.id + ':' + x, onclick: function () { set(x); focus('[data-pick="' + c.id + ':' + x + '"]'); } }, bi(c.text(x))));
          });
        }
        wrap.appendChild(row);
        model.appendChild(wrap);
      });
      model.appendChild(svgBox(m.draw(v), m.alt(v), 'lab-trial'));
      var out = h('div.lab-readout', { 'aria-live': 'polite' });
      m.readout(v).forEach(function (line) { out.appendChild(bi(typeof line === 'string' ? B(line, line) : line, 'p')); });
      model.appendChild(out);
      if (tc) {
        var hit = !!m.counter(v), same = !hit && m.special && m.special(v);
        model.appendChild(h('p.lab-counter', { 'data-counter': hit ? 'yes' : (same ? 'special' : 'no'), role: 'status' }, bi(hit
          ? B('Đây là phản ví dụ: mô hình cho thấy câu của bạn ấy chưa đúng.', 'This is a counterexample: the model shows the claim is not right.')
          : same ? B('Ở đây câu của bạn ấy đúng. Nhưng đúng ở vài trường hợp chưa đủ để nói “luôn đúng”. Đổi tiếp để tìm phản ví dụ.', 'Here the claim holds. But holding in some cases is not enough for “always”. Keep changing to find a counterexample.')
            : B('Chưa thấy phản ví dụ. Đổi tiếp để tìm trường hợp câu của bạn ấy sai.', 'No counterexample yet. Keep changing to find a case where the claim fails.'))));
      }
      if (!opened(lab, s)) {
        model.appendChild(h('button.lab-ghost', { type: 'button', 'data-act': 'lab-show', onclick: function () {
          if (tc) { Object.keys(m.example).forEach(function (k) { s.values[k] = m.example[k]; }); }
          s.shown = true; save(); draw(); focus('[data-act="lab-explain"]');
        } }, bi(tc ? B('Chỉ cho con một phản ví dụ', 'Show me a counterexample') : B('Xem minh họa thay vì tự thử', 'Show me instead of trying'))));
      }
      root0.appendChild(model);
      if (!opened(lab, s)) return;
      /* 4 · explanation, compared with the guess */
      var ex = h('section.lab-card.lab-explain', { 'data-act': 'lab-explain', tabindex: '-1' }, [h('p.lab-step', null, bi(B('Vì sao?', 'Why?'))), bi(lab.explain.title, 'h2', 'lab-h')]);
      if (s.predict != null) {
        var right = s.predict === lab.predict.answer;
        ex.appendChild(bi(right ? B('Con đã đoán đúng: “' + lab.predict.options[s.predict].vi + '”.', 'Your guess was right: “' + lab.predict.options[s.predict].en + '”.')
          : B('Con đoán “' + lab.predict.options[s.predict].vi + '”. Kết quả: “' + lab.predict.options[lab.predict.answer].vi + '”. Đoán khác kết quả là bình thường, mình học từ đó.',
            'You guessed “' + lab.predict.options[s.predict].en + '”. Result: “' + lab.predict.options[lab.predict.answer].en + '”. A guess that differs is normal: that is how we learn.'), 'p', 'lab-note'));
      }
      if (lab.explain.draw) ex.appendChild(svgBox(lab.explain.draw(), lab.explain.alt));
      lab.explain.lines.forEach(function (l) { ex.appendChild(bi(l, 'p')); });
      if (lab.explain.limit) ex.appendChild(h('p.lab-limit', null, [bi(B('Khi nào đúng: ', 'When it holds: '), 'strong'), bi(lab.explain.limit, 'span')]));
      root0.appendChild(ex);
      /* 5 · new questions, solved alone */
      var tr = h('section.lab-card.lab-transfer', null, [h('p.lab-step', null, bi(tc ? B('3 · Giải thích lại cho bạn', '3 · Explain it back') : B('3 · Tự giải câu mới', '3 · Solve a new one'))), bi(B('Con tự làm nhé', 'Your turn'), 'h2', 'lab-h')]);
      var open = true, had = s.order, shown = order(p, id);
      if (had !== s.order) save();   // a new order is kept at once: the same after a reload
      lab.transfer.forEach(function (q) {
        if (!open) return;
        var a = s.answers[q.id] || null, box = h('div.lab-q', { 'data-q': q.id });
        box.appendChild(bi(q.question, 'p', 'lab-qtext'));
        if (q.draw) box.appendChild(svgBox(q.draw(), q.alt));
        var g = h('div.lab-choices', { role: 'group', 'aria-label': KL.i18n.plain(q.question) });
        shown[q.id].forEach(function (i, pos) {
          var o = q.options[i], picked = a && a.last === i;
          g.appendChild(h('button.lab-choice', { type: 'button', 'aria-pressed': String(!!picked), 'data-answer': q.id + ':' + i, 'data-pos': pos, disabled: a && a.done ? true : null, onclick: function () {
            var r = answer(p, id, q.id, i);
            save(); draw();
            if (r) focus(r.done ? '[data-q="' + q.id + '"] .lab-ok' : '[data-q="' + q.id + '"] .lab-hint');
          } }, bi(o.text)));
        });
        box.appendChild(g);
        if (a && a.done) box.appendChild(h('div.lab-ok', { role: 'status', tabindex: '-1' }, [bi(a.first ? B('Đúng rồi!', 'Right!') : B('Đúng rồi! Con đã tự sửa.', 'Right! You fixed it yourself.'), 'strong'), bi(q.proof, 'p')]));
        else if (a && a.last != null) box.appendChild(h('div.lab-hint', { role: 'status', tabindex: '-1' }, [bi(q.options[a.last].hint || B('Chưa đúng. Đọc lại đề rồi thử lại nhé.', 'Not yet. Read it again and try once more.'), 'p'),
          bi(B('Chọn lại nhé.', 'Pick again.'), 'p', 'lab-muted')]));
        tr.appendChild(box);
        open = !!(a && a.done);
      });
      root0.appendChild(tr);
      if (progress(p, id) === 3) {
        var ok = lab.transfer.every(function (q) { return s.answers[q.id].first; });
        root0.appendChild(h('section.lab-card.lab-done', { 'data-lab-done': ok ? 'solo' : 'hint' }, [
          bi(B('Con tìm ra rồi!', 'You worked it out!'), 'h2', 'lab-h'),
          bi(lab.done, 'p'),
          bi(ok ? B('Mấy hôm nữa app hỏi lại con một câu khác để chắc là con còn nhớ.', 'In a few days the app asks you another question to check it stuck.')
            : B('Con đã tự sửa được. Mấy hôm nữa app hỏi lại một câu khác để luyện cho chắc.', 'You fixed it yourself. In a few days the app asks another question to make it stick.'), 'p', 'lab-muted'),
          h('div.lab-row', null, [
            h('a.lab-go', { href: '#/home', 'data-act': 'lab-home' }, bi(B('Về trang Hôm nay', 'Back to Today'))),
            h('button.lab-ghost', { type: 'button', 'data-act': 'lab-again', onclick: function () {
              var keep = s.recorded; p.today.labs[id] = blank(); p.today.labs[id].recorded = keep; s = p.today.labs[id]; save(); draw(); focus('[data-predict="0"]');
            } }, bi(B('Thử lại từ đầu', 'Start again')))
          ])
        ]));
      }
    }
    function focus(sel) { var el = root0.querySelector(sel); if (el) el.focus({ preventScroll: false }); }
    draw();
    return root0;
  }

  KL.labs = { define: define, registerMeta: registerMeta, isLoaded: isLoaded, metaList: metaList, get: get, all: all, forLesson: forLesson, teacher: teacher, state: state, progress: progress, render: render, record: record,
    deal: deal, order: order, answer: answer, specLine: specLine, random: Math.random };
})(typeof window !== 'undefined' ? window : globalThis);

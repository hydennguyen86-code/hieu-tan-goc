/* The learning path pages behind "Hôm nay học gì?" (Toán 3 and Toán 7). Logic lives in js/today.js (KL.today, unit-tested);
 * this file only draws pages and records what happens on them.
 *   #/today/where        "Con đang ở đâu?": a short start check, one question at a time, can be skipped; then up to 3 skills to practise.
 *   #/today/skill/<id>   practise one skill: SESSION questions of that skill; afterwards a re-check with another question is booked.
 *   #/today/mix          mixed re-check: one new question for each of a few skills done right some days ago.
 *   #/today/variant      the re-check question itself (js/today.js).
 * Every lesson question answered anywhere in the app also becomes evidence of its skill (KL.ui.question is wrapped below).
 * Drafts (profile.today.whereDraft, .session, .mixDraft) keep a page where it was after a reload or a lost connection.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.today || !KL.views || !KL.ui) return;
  var T = KL.today, V = KL.views, ui = KL.ui, h = ui.h, bi = ui.bi, G = KL.skillGraph || null;
  function B(vi, en) { return { vi: vi, en: en }; }
  function st(p) { if (!p.today || typeof p.today !== 'object') p.today = {}; return p.today; }
  /** "đọc, viết số…" -> "Đọc, viết số…" for a heading. */
  function cap(t) { var up = function (x) { return x ? x.charAt(0).toUpperCase() + x.slice(1) : x; }; return { vi: up(t.vi), en: up(t.en) }; }
  function fmt(iso) { var d = new Date(iso); return d.getDate() + '/' + (d.getMonth() + 1); }
  function save() { KL.store.save(); }
  function go(hash) { if ((root.location.hash || '') === hash) KL.app.route(); else root.location.hash = hash; }
  function questionOf(lesson, q) {
    var hit = KL.guard.findQuestion(lesson, q);
    if (hit && hit.q) return { q: hit.q, step: hit.step };
    var ex = KL.semesterExams && KL.semesterExams[lesson], found = null;
    if (ex) ex.groups.forEach(function (g) { g.items.forEach(function (it) { if (it.question.id === q) found = it.question; }); });
    return found ? { q: found, step: 'drill-set' } : null;
  }
  function titlebar(kicker, title, back) {
    return h('div.lesson-titlebar', null, [h('a.icon-btn', { href: back || '#/home', 'aria-label': KL.i18n.plain(B('Về trang chủ', 'Back home')) }, ui.icon('prev', 20)),
      h('div', null, [bi(kicker, 'span', 'muted'), bi(title, 'h1', 'lesson-h1')])]);
  }
  /** Evidence for a question shown on one of these pages. kinds: 'practice' (solo / hint / miss) or 'recheck' (re-ok / re-miss). */
  function recorder(p, skillId, item, src, kind) {
    var entry = null;
    return function (r) {
      if (r.tries === 1 && !entry) {
        var right = kind === 'recheck' ? 're-ok' : 'solo', wrong = kind === 'recheck' ? 're-miss' : 'miss';
        entry = T.addEvidence(p, skillId, { r: r.first ? right : wrong, q: item.q, lesson: item.lesson, src: src });
      } else if (entry && kind !== 'recheck' && entry.r === 'miss' && r.done) entry.r = 'hint';
      save();
    };
  }
  /** One question, tracked when it belongs to a lesson (wrong answers then go to "Lỗi hay sai" as usual). */
  function askOne(p, item, mode, onResult) {
    var hit = questionOf(item.lesson, item.q), L = KL.lessons[item.lesson];
    var tracked = !!KL.guard.findQuestion(item.lesson, item.q);
    return ui.question(hit.q, { videos: L ? L.videos : [], ctx: { lessonId: L ? item.lesson : null, grade: p.grade },
      track: tracked && mode ? { profile: p, lessonId: item.lesson, step: hit.step, mode: mode } : null, onResult: onResult });
  }

  /* ---------- evidence from every tracked lesson question (lessons, drills) ---------- */
  var question = ui.question;
  if (!question.klPath) {
    ui.question = function (q, opts) {
      var tr = opts && opts.track;
      if (tr && tr.profile && (tr.mode === undefined || tr.mode === 'D') && q && q.id) {
        var inner = opts.onResult;
        opts.onResult = function (r) {
          try { T.noteAnswer(tr.profile, tr.lessonId, q.id, r, tr.mode); } catch (e) { KL.warn('evidence: ' + (e && e.message)); }
          if (inner) inner(r);
        };
      }
      return question(q, opts);
    };
    ui.question.klPath = true;
  }

  /* ---------- #/today/where ---------- */
  function wherePage(main, course) {
    var p = KL.store.active();
    var draftKey = course === T.courseOf(p) ? 'whereDraft' : 'whereDraft-' + course;
    var page = h('div.lesson.today-path', { 'data-view': 'today-where' }, [titlebar(B('Hôm nay học gì?', 'What to do today?'), B('Con đang ở đâu?', 'Where are you now?'))]);
    main.appendChild(page);
    var plan = course ? T.placementPlan(course) : [];
    var s = st(p), draft = s[draftKey] && s[draftKey].course === course ? s[draftKey] : null;
    var body = h('div');
    page.appendChild(body);
    if (!plan.length) { body.appendChild(bi(B('Lớp này chưa có bài kiểm tra đầu vào.', 'There is no start check for this grade yet.'), 'p')); return; }
    function skip() { delete s[draftKey]; T.skipWhere(p, course); save(); go('#/home'); }
    function finish() {
      var answers = draft ? draft.answers : [];
      delete s[draftKey];
      if (!answers.length) { skip(); return; }
      var recs = T.saveWhere(p, course, answers);
      save();
      result(recs, answers);
    }
    function result(recs, answers) {
      ui.clear(body);
      var right = answers.filter(function (a) { return a.ok; }).length;
      body.appendChild(h('section.card', { 'data-where-done': '1' }, [
        bi(B('Con làm đúng ' + right + '/' + answers.length + ' câu.', right + ' of ' + answers.length + ' right.'), 'p', 'big-number-line'),
        recs.length ? bi(B('Nên luyện tiếp:', 'Practise next:'), 'h2') : bi(B('Con nắm được các phần này. Học bài tiếp theo nhé.', 'You know these parts. Go on with the next lesson.'), 'p'),
        recs.length ? h('ol.today-recs', null, recs.map(function (r) {
          return h('li.today-rec', { 'data-rec': r.skill, 'data-rec-kind': r.kind }, [bi(cap(r.name), 'strong'), bi(r.reason, 'p', 'muted'),
            h('a.btn.btn-primary', { href: '#/today/skill/' + r.skill, 'data-act': 'where-practise' }, [ui.icon('play', 18), bi(B('Luyện ngay', 'Practise now'))])]);
        })) : h('a.btn.btn-primary', { href: '#/home', 'data-act': 'where-home' }, bi(B('Về trang chủ', 'Back home')))
      ]));
    }
    function intro() {
      ui.clear(body);
      body.appendChild(h('section.card', { 'data-where-intro': '1' }, [
        bi(B('Con làm ' + plan.length + ' câu ngắn. Mỗi câu chỉ tính lần chọn đầu tiên. Xong, app gợi ý tối đa 3 phần nên luyện.',
          'Answer ' + plan.length + ' short questions. Only your first choice counts. Then the app suggests up to 3 parts to practise.'), 'p'),
        bi(B('Đây không phải bài thi, không có điểm. Không muốn làm thì bỏ qua.', 'This is not a test and has no score. You can skip it.'), 'p', 'muted'),
        h('div.row', null, [
          h('button.btn.btn-primary', { type: 'button', 'data-act': 'where-start', onclick: function () { draft = s[draftKey] = { course: course, i: 0, answers: [] }; save(); ask(); } }, [ui.icon('play', 18), bi(B('Bắt đầu', 'Start'))]),
          h('button.btn', { type: 'button', 'data-act': 'where-skip', onclick: skip }, bi(B('Bỏ qua', 'Skip')))])
      ]));
    }
    function ask() {
      ui.clear(body);
      var i = draft.i, item = plan[i];
      if (!item) { finish(); return; }
      var answered = draft.answers.some(function (a) { return a.q === item.q && a.skill === item.skill; });
      var next = h('button.btn.btn-primary', { type: 'button', 'data-act': 'where-next', hidden: !answered, onclick: function () { draft.i++; save(); ask(); } },
        bi(i + 1 < plan.length ? B('Câu tiếp', 'Next question') : B('Xem gợi ý', 'See suggestions')));
      body.appendChild(h('p.muted', { 'data-where-step': String(i + 1) }, bi(B('Câu ' + (i + 1) + '/' + plan.length, 'Question ' + (i + 1) + ' of ' + plan.length), 'span')));
      body.appendChild(h('div.q-wrap', null, [ui.question(item.question, { ctx: { lessonId: item.lesson, grade: p.grade }, onResult: function (r) {
        if (r.tries !== 1 || answered) return;
        answered = true;
        draft.answers.push({ skill: item.skill, cluster: item.cluster, q: item.q, ok: !!r.first });
        save();
        next.hidden = false;
      } })]));
      body.appendChild(h('div.row', null, [next, h('button.btn', { type: 'button', 'data-act': 'where-stop', onclick: finish }, bi(B('Dừng ở đây', 'Stop here')))]));
    }
    var done = T.placement(p, course);
    if (draft) ask();
    else if (done && !done.skipped && done.course === course) {
      result(T.recommend(course, done.answers), done.answers);
      body.appendChild(h('button.btn', { type: 'button', 'data-act': 'where-again', onclick: function () { draft = s[draftKey] = { course: course, i: 0, answers: [] }; save(); ask(); } }, bi(B('Làm lại kiểm tra', 'Do the check again'))));
    } else intro();
  }

  /* ---------- #/today/skill/<id> ---------- */
  function skillPage(main, skillId) {
    var p = KL.store.active(), skill = T.skill(skillId), s = st(p);
    if (!skill || !(T.coursesOf(p).indexOf(skill.course) >= 0 || (G && G.reachable(p, skill.id)))) { go('#/home'); return; }
    var page = h('div.lesson.today-path', { 'data-view': 'today-skill', 'data-skill': skill.id }, [titlebar(B('Luyện kỹ năng', 'Practise a skill'), cap(skill.name))]);
    main.appendChild(page);
    var sessionKey = skill.course === T.courseOf(p) ? 'session' : 'session-' + skill.course;
    var sess = s[sessionKey] && s[sessionKey].skill === skill.id ? s[sessionKey] : null;
    if (!sess) {
      sess = s[sessionKey] = { skill: skill.id, at: KL.now().toISOString(), items: T.chooseQuestions(p, skill, T.practiceCount(skill)).map(function (x) { return { lesson: x.lesson, q: x.q }; }), res: {} };
      save();
    }
    var status = T.skillStatus(p, skill.id);
    page.appendChild(h('p.muted', { 'data-skill-status': status.status }, bi(statusText(status), 'span')));
    var cause = V.rootCause ? V.rootCause(p, skill.id, false) : null;
    if (cause) page.appendChild(cause);
    var doneBox = h('div');
    function check() {
      var all = sess.items.every(function (it) { return sess.res[it.lesson + '|' + it.q] && sess.res[it.lesson + '|' + it.q].done; });
      if (!all) return;
      var solo = sess.items.filter(function (it) { return sess.res[it.lesson + '|' + it.q].first; }).length;
      var f = T.afterSession(p, skill.id, sess.items.map(function (it) { return it.q; }));
      delete s[sessionKey]; save();
      var back = G ? G.returnTo(p, skill.id) : null;   // sent here from a later skill: offer the way back to it
      ui.clear(doneBox).appendChild(h('section.card.center-col', { 'data-skill-done': '1' }, [ui.icon('star', 40),
        bi(B('Con tự làm đúng ngay ' + solo + '/' + sess.items.length + ' câu.', solo + ' of ' + sess.items.length + ' right on the first try.'), 'p', 'big-number-line'),
        f ? bi(B('Ngày ' + fmt(f.dueAt) + ' app sẽ hỏi lại 1 câu khác của phần này.', 'On ' + fmt(f.dueAt) + ' the app will ask 1 other question on this.'), 'p') : null,
        back ? h('a.btn.btn-primary', { href: back.href, 'data-act': 'skill-back', 'data-skill': back.skill.id },
          bi(B('Quay lại bài gốc: ' + back.skill.name.vi, 'Back to the first skill: ' + back.skill.name.en))) : null,
        h('a.btn' + (back ? '' : '.btn-primary'), { href: '#/home', 'data-act': 'skill-home' }, bi(B('Về trang chủ', 'Back home')))]));
    }
    sess.items.forEach(function (it, i) {
      if (!questionOf(it.lesson, it.q)) return;
      var rec = recorder(p, skill.id, it, 'skill', 'practice');
      var saved = sess.res[it.lesson + '|' + it.q] || null;
      page.appendChild(h('div.q-wrap', null, [h('span.q-num', { text: String(i + 1) }), saved && saved.done ? doneNote(it) : askOne(p, it, 'S', function (r) {
        sess.res[it.lesson + '|' + it.q] = { first: sess.res[it.lesson + '|' + it.q] ? sess.res[it.lesson + '|' + it.q].first : r.first, done: r.done };
        if (r.done && r.first && KL.guard.findQuestion(it.lesson, it.q)) KL.guard.markFixed(p, it.lesson, it.q);   // an older mistake of this question, now right on the first try
        rec(r); check();
      })]));
    });
    page.appendChild(doneBox);
    check();
  }
  function doneNote(it) { return h('p.muted', { 'data-q-done': it.q }, bi(B('Câu này con đã làm xong.', 'You already finished this one.'), 'span')); }
  function statusText(x) {
    return {
      unknown: B('Chưa đủ dữ liệu về phần này: cần kiểm tra thêm.', 'Not enough answers on this yet: needs more checking.'),
      needs: B('Lần gần nhất con chưa làm đúng phần này: còn cần luyện.', 'Last time this was not right yet: needs practice.'),
      hint: B('Con làm đúng sau khi xem gợi ý. Luyện thêm để tự làm được.', 'Right after a hint. Practise to do it on your own.'),
      solid: B('Con đã tự làm được phần này.', 'You can do this on your own.')
    }[x.status];
  }

  /* ---------- #/today/mix ---------- */
  function mixPage(main, course) {
    var p = KL.store.active(), s = st(p);
    var draftKey = course === T.courseOf(p) ? 'mixDraft' : 'mixDraft-' + course;
    var page = h('div.lesson.today-path', { 'data-view': 'today-mix' }, [titlebar(B('Hôm nay học gì?', 'What to do today?'), B('Ôn trộn', 'Mixed re-check'))]);
    main.appendChild(page);
    var draft = s[draftKey] && s[draftKey].course === course ? s[draftKey] : null;
    if (!draft) {
      var used = {};   // one question id per page (ids like "p-error" repeat across lessons)
      var items = T.mixCandidates(p, course).map(function (sk) {
        var x = T.chooseQuestions(p, sk, 6).filter(function (y) { return !used[y.q]; })[0];
        if (!x) return null;
        used[x.q] = 1;
        return { skill: sk.id, lesson: x.lesson, q: x.q };
      }).filter(Boolean);
      if (!items.length) { page.appendChild(bi(B('Chưa có phần nào cần ôn trộn. Quay lại sau vài ngày nhé.', 'Nothing to mix yet. Come back in a few days.'), 'p')); return; }
      draft = s[draftKey] = { course: course, items: items, res: {} };
      save();
    }
    page.appendChild(bi(B('Mỗi câu thuộc một phần khác nhau con đã làm đúng trước đây. Chỉ tính lần chọn đầu tiên.', 'Each question is from a different part you got right before. Only your first choice counts.'), 'p', 'muted'));
    var doneBox = h('div');
    function check() {
      if (!draft.items.every(function (it) { return draft.res[it.lesson + '|' + it.q] && draft.res[it.lesson + '|' + it.q].tried; })) return;
      var ok = draft.items.filter(function (it) { return draft.res[it.lesson + '|' + it.q].first; });
      delete s[draftKey]; save();
      ui.clear(doneBox).appendChild(h('section.card.center-col', { 'data-mix-done': '1' }, [ui.icon('star', 40),
        bi(B('Con vẫn nhớ ' + ok.length + '/' + draft.items.length + ' phần.', 'You still remember ' + ok.length + ' of ' + draft.items.length + ' parts.'), 'p', 'big-number-line'),
        ok.length < draft.items.length ? bi(B('Phần chưa đúng đã vào mục Lỗi hay sai để luyện lại.', 'The parts that slipped are in My mistakes to practise again.'), 'p') : null,
        h('a.btn.btn-primary', { href: '#/home', 'data-act': 'mix-home' }, bi(B('Về trang chủ', 'Back home')))]));
    }
    draft.items.forEach(function (it, i) {
      if (!questionOf(it.lesson, it.q)) return;
      var rec = recorder(p, it.skill, it, 'mix', 'recheck'), saved = draft.res[it.lesson + '|' + it.q];
      page.appendChild(h('div.q-wrap', { 'data-mix-skill': it.skill }, [h('span.q-num', { text: String(i + 1) }), h('div.today-mix-item', null, [bi(cap(T.skill(it.skill).name), 'p', 'muted small'),
        saved && saved.tried ? doneNote(it) : askOne(p, it, 'X', function (r) {
          if (!draft.res[it.lesson + '|' + it.q]) draft.res[it.lesson + '|' + it.q] = { first: !!r.first, tried: true };
          rec(r); check();
        })])]));
    });
    page.appendChild(doneBox);
    check();
  }

  /* ---------- parent page: the learning-path report of each child ---------- */
  /** Make `p` the active learner and open `href` (a practice set from the parents' report). */
  function openFor(p, href) {
    return function (e) {
      if (e) e.preventDefault();
      KL.store.state.settings.activeProfile = p.id; save();
      go(href);
    };
  }
  /* ---------- shared skill pieces: status chip, root-cause card, parents' five answers ---------- */
  /** Status of one skill for one child: icon + words (+ colour), never colour alone. */
  V.skillChip = function (p, id) {
    var t = G.trace(p, id), look = G.LOOK[t.kind];
    return h('span.skill-chip', { 'data-tone': look.tone, 'data-kind': t.kind, 'data-chip': id }, [h('span', { 'aria-hidden': 'true', text: look.icon + ' ' }), bi(B(look.vi, look.en), 'span')]);
  };
  function gradeTag(s, from) {
    var a = KL.nodes[s.lesson], b = from && KL.nodes[from.lesson];
    if (!a) return null;
    var c = KL.courses && KL.courses.ofLesson ? KL.courses.ofLesson(s.lesson) : null;
    var other = b && (a.grade !== b.grade || a.subject !== b.subject);
    return other && c ? h('span.skill-tag', null, bi(B(c.title.vi + (a.grade !== b.grade && c.title.vi.indexOf(String(a.grade)) < 0 ? ' · lớp ' + a.grade : ''), c.title.en))) : null;
  }
  function goLabel(next, name) {
    if (next.mode === 'unlock') return B('Cách mở bài “' + name.vi + '”', 'How to unlock "' + name.en + '"');
    if (next.mode === 'lesson') return B('Mở bài có “' + name.vi + '”', 'Open the lesson with "' + name.en + '"');
    if (next.action === 'check') return B('Kiểm tra nhanh: ' + name.vi, 'Quick check: ' + name.en);
    if (next.action === 'retry') return B('Thử lại: ' + name.vi, 'Retry: ' + name.en);
    return B('Luyện bước nền: ' + name.vi, 'Practise the earlier step: ' + name.en);
  }
  function edgeWhy(e) {
    return h('div.root-why', { 'data-edge-kind': e.kind }, [h('span.root-arrow', { 'aria-hidden': 'true', text: '↑' }),
      bi(G.KIND[e.kind], 'strong'), bi(e.why, 'div', 'root-why-text')]);
  }
  /** "Tìm bước còn vướng" for one skill of one child, or null when that skill is not wrong on two different questions. */
  V.rootCause = function (p, id, parent) {
    if (!G) return null;
    var rc = G.rootCause(p, id);
    if (!rc.active) return null;
    var steps = [h('li', { 'data-step': rc.target.id, 'data-verdict': 'target' }, [bi(cap(rc.target.name), 'strong'), ' ', V.skillChip(p, rc.target.id)])];
    rc.path.forEach(function (n) {
      steps.push(h('li', { 'data-step': n.skill.id, 'data-verdict': n.verdict }, [edgeWhy(n.edge),
        h('div', null, [bi(cap(n.skill.name), 'strong'), ' ', gradeTag(n.skill, rc.target), ' ', V.skillChip(p, n.skill.id)])]));
    });
    var others = [];
    (function walk(list) { list.forEach(function (n) { if (rc.path.indexOf(n) < 0) others.push(n); walk(n.children); }); })(rc.tree);
    var title = parent ? B('Cùng con tìm bước còn vướng', 'Find the tricky step together') : B('Bước nào đang làm con vướng?', 'Which step is tripping you up?');
    var lead = rc.state === 'nobase' ? B('Chưa có bước nền nào được kiểm chứng cho phần này. Luyện tiếp với câu mới.', 'No checked earlier step for this yet. Keep practising with new questions.')
      : rc.state === 'ready' ? B('Các bước nền con đã tự làm được. Giờ thử lại phần đang học.', 'The earlier steps are done on your own. Now retry the current skill.')
      : rc.state === 'check' ? B('Chưa đủ dữ liệu ở bước nền: cần kiểm tra thêm bằng câu khác.', 'Not enough data on the earlier step: check it with other questions.')
      : B('Bước nền cũng còn sai ở chính câu của nó. Luyện bước đó trước.', 'The earlier step is also wrong on its own questions. Practise it first.');
    var href = rc.next.href, name = rc.next.skill.name;
    return h('section.today-next.root-cause', { 'data-root-cause': rc.state, 'data-target': rc.target.id, 'data-next': rc.next.skill.id }, [
      bi(title, 'h4'), bi(lead, 'p'),
      h('ol.root-chain', null, steps),
      others.length ? h('details.root-others', null, [h('summary', null, bi(B('Các nhánh khác (' + others.length + ')', 'Other branches (' + others.length + ')'))),
        h('ul', null, others.map(function (n) { return h('li', { 'data-step': n.skill.id, 'data-verdict': n.verdict }, [bi(cap(n.skill.name), 'span'), ' ', V.skillChip(p, n.skill.id),
          h('div.muted.small', null, [bi(G.KIND[n.edge.kind], 'strong'), bi(n.edge.why, 'div')])]); }))]) : null,
      bi(B('Mỗi bước chỉ kết luận từ câu con tự làm ở chính bước đó.', 'Each step is judged only on its own questions.'), 'p', 'muted small'),
      h('a.btn.btn-primary', { href: href, 'data-act': 'root-go', 'data-mode': rc.next.mode, onclick: parent ? openFor(p, href) : null }, bi(goLabel(rc.next, name)))
    ]);
  };
  function when(iso) { return iso ? fmt(iso) : '?'; }
  var SURE = { high: B('chắc chắn cao', 'high certainty'), mid: B('chắc chắn vừa', 'medium certainty'), low: B('cần kiểm tra thêm', 'needs more checking') };
  function skillLine(p, r, extra) {
    var t = r.trace, bits = [];
    bits.push(B(t.n + ' câu', t.n + ' answers'));
    if (t.missQs.length) bits.push(B('sai ' + t.missQs.length + ' câu khác nhau', 'wrong on ' + t.missQs.length + ' different questions'));
    if (t.blanks) bits.push(B('bỏ trống ' + t.blanks, t.blanks + ' left blank'));
    bits.push(B('gần nhất ' + when(t.lastAt), 'last on ' + when(t.lastAt)));
    if (t.kind === 'retained' && t.recheck) bits.push(B('ôn lại ngày ' + when(t.recheck.at) + ': đúng', 're-checked on ' + when(t.recheck.at) + ': right'));
    var go = G.target(p, r.skill.id);
    return h('li', { 'data-skill': r.skill.id, 'data-kind': t.kind, 'data-certainty': r.certainty || G.certainty(t) }, [bi(cap(r.skill.name), 'strong'), ' ', V.skillChip(p, r.skill.id),
      h('div.muted.small', null, [bi(B(bits.map(function (x) { return x.vi; }).join(' · ') + ' · ' + SURE[r.certainty || G.certainty(t)].vi,
        bits.map(function (x) { return x.en; }).join(' · ') + ' · ' + SURE[r.certainty || G.certainty(t)].en), 'span')]),
      extra && go ? h('a', { href: go.href, 'data-act': 'insight-practise', 'data-skill': r.skill.id, onclick: openFor(p, go.href) }, bi(go.mode === 'practise' ? B('Luyện đúng phần này', 'Practise exactly this') : go.mode === 'unlock' ? B('Cách mở bài', 'How to unlock') : B('Mở bài', 'Open the lesson'), 'span')) : null]);
  }
  /** The five questions parents asked for, answered from this child's own evidence. */
  V.parentInsight = function (p, course) {
    if (!G) return null;
    var r = G.parentInsight(p, course);
    var none = function (vi, en) { return bi(B(vi, en), 'p', 'muted'); };
    function q(n, vi, en, body, attr) {
      return h('section.insight-q', { 'data-insight': attr }, [bi(B(n + '. ' + vi, n + '. ' + en), 'h4'), body]);
    }
    var a = r.action;
    var rec = r.retention;
    var act = q(5, 'Hôm nay bố mẹ nên giúp con thế nào?', 'How can parents help today?', h('div.today-next', { 'data-insight-action': a.kind }, [bi(a.what, 'p'),
      h('p', null, [bi(B('Câu bố mẹ có thể hỏi:', 'A question to ask:'), 'strong'), ' ', bi(a.ask, 'span')]),
      h('a.btn.btn-primary', { href: a.href, 'data-act': 'insight-go', onclick: openFor(p, a.href) }, [ui.icon('play', 16), bi(a.mode === 'unlock' ? B('Xem cách mở bài', 'See how to unlock') : B('Mở cho ' + p.name, 'Open for ' + p.name), 'span')])]), 'action');
    if (!r.seen) return h('div.parent-insight', { 'data-parent-insight': p.id, 'data-course': course, 'data-empty': '1' }, [
      bi(B('Chưa có câu trả lời nào về ' + r.label.vi + ': cần kiểm tra thêm trước khi trả lời bốn câu đầu.', 'No answers on ' + r.label.en + ' yet: needs more checking before the first four questions can be answered.'), 'p', 'insight-warn'), act]);
    return h('div.parent-insight', { 'data-parent-insight': p.id, 'data-course': course }, [
      r.seen < 2 ? bi(B('Còn ít dữ liệu về ' + r.label.vi + ': mọi kết luận dưới đây cần kiểm tra thêm.', 'Little data on ' + r.label.en + ' yet: everything below needs more checking.'), 'p', 'insight-warn') : null,
      q(1, 'Con đã hiểu gì?', 'What does the child understand?', r.understood.length ? h('ul.today-skills', null, r.understood.slice(0, 5).map(function (x) { return skillLine(p, x); }))
        : none('Chưa có phần nào con tự làm đúng đủ 2 lần: cần kiểm tra thêm.', 'Nothing done right on their own twice yet: needs more checking.'), 'understood'),
      q(2, 'Con đang vướng ở đâu?', 'Where is the child stuck?', h('div', null, [
        r.stuck.length ? h('ul.today-skills', null, r.stuck.slice(0, 5).map(function (x) { return skillLine(p, x, true); })) : none('Không có phần nào đang sai.', 'Nothing is going wrong now.'),
        r.blanks.length ? bi(B('Bỏ trống trong đề (chưa kết luận): ' + r.blanks.map(function (x) { return x.skill.name.vi; }).join('; '), 'Left blank in a test (no conclusion): ' + r.blanks.map(function (x) { return x.skill.name.en; }).join('; ')), 'p', 'muted small') : null]), 'stuck'),
      q(3, 'Nguyên nhân có thể là gì?', 'What might be the cause?', r.causes.length ? h('div', null, r.causes.slice(0, 2).map(function (c) { return V.rootCause(p, c.target.id, true); }))
        : none(r.stuck.length ? 'Chưa phần nào sai ở hai câu khác nhau, nên chưa tìm nguyên nhân: cần kiểm tra thêm.' : 'Chưa có lỗi lặp để tìm nguyên nhân.',
          r.stuck.length ? 'No skill is wrong on two different questions yet, so no cause is searched: needs more checking.' : 'No repeated mistake to explain.'), 'causes'),
      q(4, 'Con có còn nhớ sau khi ôn không?', 'Does the child remember after a re-check?', h('div', null, [
        rec.rechecks.length ? h('ul.today-skills', null, rec.rechecks.map(function (x) {
          return h('li', { 'data-recheck': x.ok ? 'right' : 'wrong', 'data-skill': x.skill.id }, bi(B(when(x.at) + ' · ' + x.skill.name.vi + ': ' + (x.ok ? 'vẫn đúng với câu khác' : 'còn sai với câu khác'),
            when(x.at) + ' · ' + x.skill.name.en + ': ' + (x.ok ? 'still right with another question' : 'still wrong with another question')), 'span'));
        })) : none('Chưa có lần ôn nào sau vài ngày: chưa biết con có nhớ lâu không.', 'No re-check some days later yet: no way to know if it lasts.'),
        rec.redo ? bi(B(rec.redo + ' câu con làm lại đúng ngay sau gợi ý. Như vậy là làm lại được, chưa phải nhớ lâu.', rec.redo + ' answers right straight after a hint. That is a redo, not yet long-term memory.'), 'p', 'muted small') : null,
        rec.pending.length ? bi(B('Hẹn hỏi lại: ' + rec.pending.map(function (f) { return f.skill.name.vi + ' (' + when(f.dueAt) + ')'; }).join('; '), 'Re-checks booked: ' + rec.pending.map(function (f) { return f.skill.name.en + ' (' + when(f.dueAt) + ')'; }).join('; ')), 'p', 'muted small') : null]), 'retention'),
      act
    ]);
  };
  V.pathReport = function (p, course) {
    var r = T.report(p, null, course);
    if (!r) return null;
    var names = function (list) { return list.map(function (x) { return cap(x.name).vi; }).join('; '); };
    var namesEn = function (list) { return list.map(function (x) { return cap(x.name).en; }).join('; '); };
    var rows = [];
    rows.push(h('li', { 'data-report': 'solid' }, [bi(B('Tự làm được', 'Can do on their own'), 'strong'), h('span', { text: ': ' }),
      r.solid.length ? bi(B(names(r.solid), namesEn(r.solid)), 'span') : bi(B('chưa có kỹ năng nào đủ bằng chứng', 'no skill with enough evidence yet'), 'span', 'muted')]));
    if (r.hinted.length) rows.push(h('li', { 'data-report': 'hint' }, [bi(B('Đúng sau gợi ý', 'Right after a hint'), 'strong'), h('span', { text: ': ' }), bi(B(names(r.hinted), namesEn(r.hinted)), 'span')]));
    rows.push(h('li', { 'data-report': 'repeating' }, [bi(B('Lỗi còn lặp', 'Mistakes that repeat'), 'strong'), h('span', { text: ': ' }),
      r.repeating.length ? h('ul.today-skills', null, r.repeating.map(function (x) {
        return h('li', { 'data-skill': x.skill }, [bi(cap(x.name), 'span'), h('span', { text: ' · ' }), bi(B('sai ' + x.wrong + ' lần', 'wrong ' + x.wrong + ' times'), 'span'), h('span', { text: ' · ' }),
          h('a', { href: '#/today/skill/' + x.skill, 'data-act': 'report-practise', 'data-skill': x.skill, onclick: openFor(p, '#/today/skill/' + x.skill) }, bi(B('Mở lượt luyện', 'Open a practice set'), 'span'))]);
      })) : bi(B('không có', 'none'), 'span', 'muted')]));
    var lr = r.lastReview;
    rows.push(h('li', { 'data-report': 'last-review' }, [bi(B('Lần ôn gần nhất', 'Last re-check'), 'strong'), h('span', { text: ': ' }),
      lr ? bi(B(fmt(lr.at) + ' · ' + cap(lr.name).vi + ' · ' + (lr.ok ? 'đúng' : 'còn sai'), fmt(lr.at) + ' · ' + cap(lr.name).en + ' · ' + (lr.ok ? 'right' : 'still wrong')), 'span')
        : bi(B('chưa ôn lần nào', 'no re-check yet'), 'span', 'muted')]));
    if (r.unknown || r.seen < 2) rows.push(h('li', { 'data-report': 'unknown' }, bi(r.seen < 2 ? B('Còn ít dữ liệu: cần kiểm tra thêm trước khi kết luận.', 'Little data yet: needs more checking before drawing conclusions.')
      : B(r.unknown + ' kỹ năng mới có 1 câu: cần kiểm tra thêm.', r.unknown + ' skills have only 1 answer: need more checking.'), 'span', 'muted')));
    return h('div.today-report', { 'data-path-report': p.id, 'data-course': r.course }, [
      bi(B('Lộ trình ' + r.label.vi, r.label.en + ' learning path'), 'h3'),
      V.parentInsight(p, r.course),
      h('details.today-report-more', { open: true }, [h('summary', null, bi(B('Tóm tắt theo kỹ năng', 'Summary by skill'))), h('ul.today-report-rows', null, rows)]),
      h('div.today-next', { 'data-report': 'next', 'data-kind': r.next.kind }, [bi(B('Việc nên làm tiếp', 'What to do next'), 'strong'), bi(r.next.reason, 'p'),
        h('a.btn.btn-primary', { href: r.next.href, 'data-act': 'report-go', onclick: openFor(p, r.next.href) }, [ui.icon('play', 16), bi(B('Mở cho ' + p.name, 'Open for ' + p.name), 'span')])])
    ]);
  };
  var showParent = V.parent;
  V.parent = function (main) {
    showParent.apply(V, arguments);
    Array.prototype.slice.call(main.querySelectorAll('.parent-profile[data-profile]')).forEach(function (box) {
      var p = KL.store.profile ? KL.store.profile(box.getAttribute('data-profile')) : null;
      if (!p) return;
      var old = box.querySelector('[data-today-parent]');
      T.coursesOf(p).forEach(function (course) { box.insertBefore(V.pathReport(p, course), old); });
    });
  };

  /* ---------- routes and the home card link ---------- */
  V.todayRoute = function (main, a, b) {
    if (a === 'skill' && b) return skillPage(main, b);
    var p = KL.store.active(), course = b || T.courseOf(p);
    if (T.coursesOf(p).indexOf(course) < 0) return go('#/home');
    if (a === 'variant') return V.todayVariant(main, course);
    if (a === 'where') return wherePage(main, course);
    if (a === 'mix') return mixPage(main, course);
    go('#/home');
  };
  var card = V.todayCard;
  V.todayCard = function (p, course) {
    var home = !course;
    course = course || T.courseOf(p);
    var el = card(p, course), w = T.placement(p, course);
    if (home && el.getAttribute('data-kind') !== 'where' && (!w || w.skipped)) {
      var n = T.placementPlan(course).length;
      if (n) el.appendChild(h('a.today-where-link', { href: T.pathHref('where', course), 'data-act': 'today-where' }, bi(B('Con đang ở đâu? Làm ' + n + ' câu ngắn', 'Where are you now? ' + n + ' short questions'))));
    }
    return el;
  };
  var showSubject = V.subject;
  V.subject = function (main, params) {
    showSubject.apply(V, arguments);
    var p = KL.store.active(), course = params && params.id;
    if (!T.isScience(course) || T.coursesOf(p).indexOf(course) < 0) return;
    var page = main.querySelector('[data-view="subject"]');
    if (!page) return;
    var suggestion = V.todayCard(p, course);
    var topics = page.querySelector('[data-role="science-skills"]');
    if (topics) {
      var duplicate = suggestion.querySelector('.today-where-link');
      if (duplicate) duplicate.remove();
      if (suggestion.getAttribute('data-kind') === 'where') {
        var link = topics.querySelector('.practice-heading a');
        if (link) link.remove();
        topics.insertBefore(suggestion, topics.firstChild);
        page.insertBefore(topics, page.children[1]);
        return;
      }
    }
    page.insertBefore(suggestion, page.children[1] || null);
  };
})(typeof window !== 'undefined' ? window : globalThis);

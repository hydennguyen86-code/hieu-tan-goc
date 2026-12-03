/* [Fable] The 7-step lesson runner. Reads a lesson's data (SPEC.md section 3) and renders one step at a time.
 * Route: #/lesson/<id>[/<step>|/done]. A step can be opened only when all earlier steps are done.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var ui = KL.ui, h = ui.h, bi = ui.bi, t = KL.t, I = KL.i18n, M = KL.mastery;
  var views = KL.views = KL.views || {};

  function go(hash) { root.location.hash = hash; }
  function save() { KL.store.save(); }

  views.lesson = function (main, params) {
    var p = KL.store.active(), id = params.id, node = KL.nodes[id], lesson = KL.lessons[id];
    if (!node) { main.appendChild(bi(t('notFound'), 'p')); return; }
    var subj = KL.SUBJECTS[node.subject];

    function shell(children) {
      var el = h('div.lesson', { 'data-lesson': id }, children);
      el.style.setProperty('--subj', subj.color); el.style.setProperty('--subj-soft', subj.soft);
      main.appendChild(el);
      return el;
    }
    function titleBar() {
      return h('div.lesson-titlebar', null, [h('a.icon-btn', { href: '#/home', 'aria-label': I.plain(t('backHome')) }, ui.icon('home', 20)),
        h('div', null, [h('span.lesson-meta', null, [views.subjectChip(node.subject), node.foundation ? bi(t('foundation'), 'span', 'chip chip-found') : null, node.ref ? bi(node.ref, 'span', 'chip chip-plain') : null]), bi(node.title, 'h1', 'lesson-h1')])]);
    }

    if (!lesson) { shell([titleBar(), h('section.card.center-col', { 'data-view': 'lesson-soon' }, [ui.icon('clock', 40), bi(t('soonBody'), 'p'), h('a.btn.btn-primary', { href: '#/home' }, bi(t('backHome')))])]); return; }
    if (!M.isUnlocked(p, id)) {
      shell([titleBar(), h('section.card.center-col', { 'data-view': 'lesson-locked' }, [
        ui.icon('lock', 40), bi(t('lockedBecause'), 'p'),
        h('div.lesson-list', null, M.missingPrereqs(p, id).map(function (pre) {
          return h('a.btn.btn-ghost', { href: '#/lesson/' + pre }, [bi(KL.nodes[pre].title), ui.icon('next', 18)]);
        })),
        bi(t('askParentUnlock'), 'p', 'muted small')
      ])]);
      return;
    }

    var firstOpen = M.firstOpenStep(p, id);
    if (params.step === 'done') { if (firstOpen < KL.STEPS.length) { go('#/lesson/' + id); return; } renderDone(); return; }
    var stepIdx = KL.STEPS.indexOf(params.step);
    if (stepIdx < 0) stepIdx = Math.min(firstOpen, KL.STEPS.length - 1) * (firstOpen >= KL.STEPS.length ? 0 : 1);
    if (stepIdx > firstOpen) { go('#/lesson/' + id + '/' + KL.STEPS[firstOpen]); return; }
    var stepName = KL.STEPS[stepIdx];
    var rec = M.start(p, id); save();
    var ctxBase = { lessonId: id, grade: p.grade };
    var gate = function () { return null; };  // returns a Bi message when the step is not finished yet
    var body = h('div.step-body', { 'data-step': stepName });

    var stepper = h('ol.stepper', null, KL.STEPS.map(function (s, i) {
      var reachable = i <= firstOpen, doneStep = M.isStepDone(p, id, s);
      var inner = [h('span.step-dot', null, doneStep && i !== stepIdx ? ui.icon('check', 14) : String(i + 1)), bi(t('step_' + s), 'span', 'step-name')];
      return h('li.step' + (i === stepIdx ? '.step-current' : '') + (doneStep ? '.step-done' : ''), null,
        reachable ? h('a', { href: '#/lesson/' + id + '/' + s, 'aria-current': i === stepIdx ? 'step' : null }, inner) : h('span.step-off', null, inner));
    }));

    var steps = {
      hook: function () {
        var hk = lesson.steps.hook, note = h('div', { 'aria-live': 'polite' });
        var locked = M.isStepDone(p, id, 'hook');
        var btns = hk.options.map(function (o, i) {
          var b = h('button.opt', { type: 'button', 'data-opt': i, disabled: locked }, [h('span.opt-mark'), bi(o.text)]);
          b.addEventListener('click', function () { rec.hook = { choice: i }; save(); mark(); });
          return b;
        });
        function mark() {
          btns.forEach(function (b, i) { b.classList.toggle('opt-picked', !!rec.hook && rec.hook.choice === i); });
          ui.clear(note);
          if (rec.hook) note.appendChild(h('div.fb.fb-info', null, [ui.icon('bulb', 20), bi(t('predictionNote'))]));
        }
        ui.add(body, [bi(hk.scenario, 'p', 'lead'), hk.figure ? ui.figure(hk.figure, ctxBase) : null,
          h('div.question', null, [h('div.q-head', null, [bi(t('kind_predict'), 'span', 'chip chip-kind'), bi(hk.prompt, 'p', 'q-prompt')]), h('div.q-body', null, btns), note])]);
        mark();
        gate = function () { return rec.hook ? null : t('needPrediction'); };
      },

      explore: function () {
        var ex = lesson.steps.explore, boxes = {};
        function setTask(tid, on) {
          rec.tasks[tid] = !!on; save();
          if (boxes[tid]) { boxes[tid].input.checked = !!on; boxes[tid].row.classList.toggle('task-done', !!on); }
        }
        var list = h('ul.tasks', null, ex.tasks.map(function (task) {
          var input = h('input', { type: 'checkbox', checked: rec.tasks[task.id] ? true : null, 'data-task': task.id });
          input.addEventListener('change', function () { setTask(task.id, input.checked); });
          var row = h('li.task' + (rec.tasks[task.id] ? '.task-done' : ''), null, h('label', null, [input, h('span', null, [bi(task.text), task.auto ? bi(t('taskAuto'), 'span', 'muted small task-auto') : null])]));
          boxes[task.id] = { input: input, row: row };
          return row;
        }));
        var host = h('div.explore-widget');
        var ctx = { lessonId: id, grade: p.grade, props: ex.props || {}, done: function (tid) { if (boxes[tid] && !rec.tasks[tid]) setTask(tid, true); } };
        ui.add(body, [bi(ex.intro, 'p', 'lead'),
          h('div.explore-grid', null, [host, h('section.task-panel', null, [bi(t('tasks'), 'h3'), list])]),
          ex.phet ? ui.phet(ex.phet) : null]);
        ui.mountWidget(ex.widget, host, ctx);
        gate = function () { return ex.tasks.every(function (task) { return rec.tasks[task.id]; }) ? null : t('needTasks'); };
      },

      why: function () {
        var wy = lesson.steps.why, pending = 0, already = M.isStepDone(p, id, 'why');
        lesson.steps.why.blocks.forEach(function (b) {
          if (b.type === 'text') body.appendChild(bi(b.text, 'p'));
          else if (b.type === 'figure') body.appendChild(ui.figure(b, ctxBase));
          else if (b.type === 'callout') body.appendChild(ui.callout(b.kind, b.text));
          else if (b.type === 'widget') { var w = h('div'); body.appendChild(w); ui.mountWidget(b.widget, w, { lessonId: id, grade: p.grade, props: b.props || {} }); }
          else if (b.type === 'chain') {
            var shown = already ? b.items.length : 1;
            var ol = h('ol.chain'), more = ui.button(t('why_next'), { kind: 'ghost', icon: 'down', act: 'chain-next', onClick: function () { shown++; draw(); } });
            if (!already) pending++;
            var counted = already;
            var draw = function () {
              ui.clear(ol);
              b.items.slice(0, shown).forEach(function (it, i) { ol.appendChild(h('li.chain-item' + (it.svg ? '.chain-pic' : ''), null, [h('span.chain-num', { text: String(i + 1) }), picBody(it)])); });
              more.hidden = shown >= b.items.length;
              if (shown >= b.items.length && !counted) { counted = true; pending--; }
            };
            draw();
            body.appendChild(h('section.chain-box', null, [b.title ? bi(b.title, 'h3') : null, ol, more]));
          } else if (b.type === 'check') {
            var q = b.question, saved = rec.checks[q.id];
            if (!(saved && saved.done)) pending++;
            body.appendChild(ui.question(q, { saved: saved, videos: lesson.videos, ctx: ctxBase, track: { profile: p, lessonId: id, step: 'why' }, onResult: function (r) {
              var before = rec.checks[q.id] && rec.checks[q.id].done;
              M.recordAnswer(p, id, 'checks', q.id, r); save();
              if (r.done && !before) pending--;
            } }));
          }
        });
        var hk = lesson.steps.hook;
        if (rec.hook) {
          var match = hk.answer === undefined ? null : hk.answer === rec.hook.choice;
          body.appendChild(h('section.card.hook-back', null, [bi(t('backToHook'), 'h3'), bi(hk.prompt, 'p', 'muted'),
            h('p', null, [bi(t('yourPrediction'), 'strong'), root.document.createTextNode(' '), bi(hk.options[rec.hook.choice].text)]),
            bi(hk.reveal, 'p'), match === null ? null : bi(t(match ? 'predictedRight' : 'predictedOther'), 'p', 'muted')]));
        }
        body.appendChild(h('details.video-details', null, [h('summary', null, bi(t('videos'))), ui.videoList(lesson.videos, { title: false })]));
        gate = function () { return pending <= 0 ? null : t('needAnswers'); };
        void wy;
      },

      summary: function () {
        var sm = lesson.steps.summary;
        var linkNote = {};
        (sm.links || []).forEach(function (l) { linkNote[l.lesson] = l.note; });
        function linkCol(titleKey, ids, cls) {
          if (!ids.length) return null;
          return h('div.link-col.' + cls, null, [bi(t(titleKey), 'div', 'link-col-title')].concat(ids.map(function (x) {
            return h('a.link-node', { href: '#/lesson/' + x }, [views.subjectChip(KL.nodes[x].subject), bi(KL.nodes[x].title, 'span', 'link-node-title'), linkNote[x] ? bi(linkNote[x], 'span', 'link-note') : null]);
          })));
        }
        var extraLinked = Object.keys(linkNote).filter(function (x) { return node.prerequisites.indexOf(x) < 0 && KL.graph.leadsTo(id).indexOf(x) < 0; });
        var related = KL.graph.relatedOf(id).concat(extraLinked.filter(function (x) { return KL.graph.relatedOf(id).indexOf(x) < 0; }));
        var cards = sm.keyPoints.every(function (k) { return k.svg; });
        ui.add(body, [ui.figure(sm.figure, ctxBase),
          h('section.keypoints', null, [bi(t('keyPoints'), 'h3'), cards
            ? h('ul.kp-cards', null, sm.keyPoints.map(function (k) { return h('li.kp-card', null, picBody(k)); }))
            : h('ul', null, sm.keyPoints.map(function (k) { return bi(k.text || k, 'li'); }))]),
          h('section.links', null, [bi(t('links'), 'h3'), h('div.link-row', null, [
            linkCol('linkBefore', node.prerequisites, 'link-before'),
            h('div.link-col.link-this', null, [bi(t('thisLesson'), 'div', 'link-col-title'), h('div.link-node.link-node-this', null, bi(node.title, 'span', 'link-node-title'))]),
            linkCol('linkAfter', KL.graph.leadsTo(id), 'link-after'),
            linkCol('linkRelated', related, 'link-related')
          ])]),
          KL.isPrimary(p.grade) ? h('details.terms-fold', null, [h('summary', null, bi(t('newWords'))), ui.termTable(lesson.terms)]) : ui.termTable(lesson.terms)]);
      },

      practice: function () { questionStep(lesson.steps.practice.questions, null); },

      apply: function () {
        var ap = lesson.steps.apply;
        ui.add(body, [bi(ap.intro, 'p', 'lead'), ap.figure ? ui.figure(ap.figure, ctxBase) : null]);
        questionStep(ap.questions, ap.mission ? h('section.callout.callout-real.mission', null, [bi(t('mission'), 'div', 'callout-title'), bi(ap.mission, 'div', 'callout-body'),
          h('label.switch', null, [h('input', { type: 'checkbox', checked: rec.mission ? true : null, onchange: function (e) { rec.mission = e.target.checked; save(); } }), bi(t('missionDone'))])]) : null);
      },

      review: function () {
        var cards = lesson.steps.review.cards, stage = h('div.review-stage');
        ui.add(body, [bi(t('cardsIntro'), 'p', 'lead'), stage]);
        function pendingCards() { return cards.filter(function (c) { var r = p.cards[KL.srs.gid(id, c.id)]; return !r || r.seen === 0; }); }
        function show() {
          ui.clear(stage);
          var left = pendingCards();
          if (!left.length) {
            stage.appendChild(h('div.fb.fb-ok', { 'data-cards-done': '1' }, [h('span.fb-icon', null, ui.icon('check', 20)), bi(t('cardsAdded', { n: cards.length }))]));
            return;
          }
          var card = left[0], gid = KL.srs.gid(id, card.id), crec = KL.srs.ensure(p, id, card.id), rateHost = h('div');
          stage.appendChild(h('div', { 'data-card': gid }, [
            bi(t('cardOf', { i: cards.length - left.length + 1, n: cards.length }), 'span', 'chip'),
            ui.flipCard(card, { ctx: ctxBase, onFlip: function () {
              rateHost.appendChild(ui.ratingBar(KL.srs.preview(crec), function (rating) { KL.srs.rate(p, gid, rating); save(); show(); }));
            } }), rateHost]));
        }
        show();
        gate = function () { return pendingCards().length ? t('needCards') : null; };
      }
    };

    /** A chain item or key point: plain Bi, or a picture card { text, svg, alt } (picture first, words under it). */
    function picBody(it) {
      if (!it.svg) return bi(it.text || it, 'div');
      return h('div.pic-card', null, [ui.figure({ svg: it.svg, alt: it.alt }, ctxBase), bi(it.text, 'div', 'pic-text')]);
    }

    function questionStep(questions, tail) {
      var pending = 0;
      questions.forEach(function (q, i) {
        var saved = rec.answers[q.id];
        if (!(saved && saved.done)) pending++;
        body.appendChild(h('div.q-wrap', null, [h('span.q-num', { text: String(i + 1) }), ui.question(q, { saved: saved, videos: lesson.videos, ctx: ctxBase, track: { profile: p, lessonId: id, step: stepName }, onResult: function (r) {
          var before = rec.answers[q.id] && rec.answers[q.id].done;
          M.recordAnswer(p, id, 'answers', q.id, r); save();
          if (r.done && !before) pending--;
        } })]));
      });
      if (tail) body.appendChild(tail);
      gate = function () { return pending <= 0 ? null : t('needAnswers'); };
    }

    steps[stepName]();

    var isLast = stepIdx === KL.STEPS.length - 1;
    var nextBtn = ui.button(t(isLast ? 'finish' : 'next'), { kind: 'primary', icon: isLast ? 'check' : 'next', act: 'step-next', onClick: function () {
      var msg = gate();
      if (msg) { ui.toast(msg, 'bad'); return; }
      M.stepDone(p, id, stepName);
      if (M.firstOpenStep(p, id) >= KL.STEPS.length) { lastResult = M.finish(p, id); save(); go('#/lesson/' + id + '/done'); return; }
      save();
      go('#/lesson/' + id + '/' + KL.STEPS[Math.min(stepIdx + 1, KL.STEPS.length - 1)]);
    } });
    var backBtn = stepIdx > 0 ? h('a.btn.btn-ghost', { href: '#/lesson/' + id + '/' + KL.STEPS[stepIdx - 1], 'data-act': 'step-back' }, [ui.icon('prev', 18), bi(t('back'))]) : h('span');
    shell([titleBar(), h('nav', { 'aria-label': 'steps' }, stepper),
      h('h2.step-title', null, [h('span.step-count', { text: (stepIdx + 1) + '/7' }), bi(t('step_' + stepName))]),
      body, h('div.step-nav', null, [backBtn, nextBtn])]);

    function renderDone() {
      var res = lastResult && lastResult.id === id ? lastResult : null;
      var r = p.lessons[id], score = M.computeScore(lesson, r);
      var newly = res ? res.newlyUnlocked : [];
      var nextId = KL.mastery.recommended(p);
      shell([titleBar(), h('section.card.center-col.done-card', { 'data-view': 'lesson-done', 'data-passed': r.passed ? '1' : '0' }, [
        h('span.big-badge' + (r.passed ? '' : '.big-badge-soft'), null, ui.icon(r.passed ? 'star' : 'bulb', 44)),
        bi(t('lessonDone'), 'h1'),
        bi(t('scoreLine', { c: score.correct, n: score.total }), 'p', 'big-number-line'),
        r.passed ? bi(t('passedLine'), 'p') : bi(t('notPassedLine', { p: Math.round(M.PASS * 100) }), 'p'),
        newly.length ? h('div', null, [bi(t('unlockedNow'), 'p', 'muted'), h('div.lesson-list', null, newly.map(function (x) { return h('a.btn.btn-ghost', { href: '#/lesson/' + x }, [bi(KL.nodes[x].title), ui.icon('next', 18)]); }))]) : null,
        bi(t('cardsAdded', { n: lesson.steps.review.cards.length }), 'p', 'muted'),
        h('div.row.center', null, [
          ui.button(t('redoPractice'), { kind: r.passed ? 'ghost' : 'primary', act: 'redo', onClick: function () { M.redoQuestions(p, id); save(); go('#/lesson/' + id + '/practice'); } }),
          nextId && r.passed && nextId !== id ? h('a.btn.btn-primary', { href: '#/lesson/' + nextId, 'data-act': 'next-lesson' }, [bi(KL.nodes[nextId].title), ui.icon('next', 18)]) : null,
          h('a.btn.btn-ghost', { href: '#/home' }, bi(t('backHome')))
        ])
      ])]);
    }
  };

  var lastResult = null;
  var origFinish = M.finish;
  M.finish = function (profile, lessonId) { var r = origFinish(profile, lessonId); r.id = lessonId; return r; };
})(typeof window !== 'undefined' ? window : globalThis);

/* [Fable] The 7-step lesson runner. Reads a lesson's data (SPEC.md section 3) and renders one step at a time.
 * Route: #/lesson/<id>[/<step>|/done]. A step can be opened only when all earlier steps are done.
 */
(function (root) {
  'use strict';
  /** The labs of a lesson (js/labs.js): the try-it lab first, then a "Con thử làm thầy cô" activity if there is one. */
  function labsOf(id) {
    var L = root.KL && root.KL.labs;
    if (!L) return [];
    var list = L.forLesson ? L.forLesson(id) : L.all().filter(function (x) { return x.lesson === id; });
    return list.slice().sort(function (a, b) { return (a.kind === 'teacher') - (b.kind === 'teacher'); });
  }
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
    // Grades 1–2 (docs/LOP1-LOP2.md): the screen is read aloud after a tap, one main task is visible at a time.
    var early = KL.isEarly(p.grade);
    // Focus mode (touch screens, js/focus.js): one question per screen and the why-chain opens step by step, as in grades 1–2.
    var paged = early || !!(KL.focus && KL.focus.paged());
    var navSync = function () {};   // focus mode: shows the step's own "Next" only once the last question is on screen
    var script = function () { return []; };  // what "Listen again" reads on this screen
    var scriptTag = function () { return null; };   // 'q:<id>' when that is a question (anti-guessing clock, KL.speak)
    /** One reading at a time (a new one cuts the old): whatever appears together is read in ONE call. */
    function sayNow(what, tag) { if (early && KL.speak && what && (!Array.isArray(what) || what.length)) KL.speak.say(what, { tag: tag || null }); }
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
          var b = h('button.opt' + (early ? '.opt-big' : '') + (o.svg ? '.opt-has-pic' : ''), { type: 'button', 'data-opt': i, disabled: locked }, ui.optBody(o));
          b.addEventListener('click', function () { rec.hook = { choice: i }; save(); mark(); if (early) sayNow(t('predictionNote')); });
          return b;
        });
        script = function () { return [hk.scenario, hk.prompt].concat(hk.options.map(function (o) { return o.text; })); };
        function mark() {
          btns.forEach(function (b, i) { b.classList.toggle('opt-picked', !!rec.hook && rec.hook.choice === i); });
          ui.clear(note);
          if (rec.hook) note.appendChild(h('div.fb.fb-info', null, [ui.icon('bulb', 20), bi(t('predictionNote'))]));
        }
        ui.add(body, [bi(hk.scenario, 'p', 'lead'), hk.figure ? ui.figure(hk.figure, ctxBase) : null,
          h('div.question' + (early ? '.q-early' : ''), null, [h('div.q-head', null, [early ? null : bi(t('kind_predict'), 'span', 'chip chip-kind'), bi(hk.prompt, 'p', 'q-prompt')]),
            h('div.q-body', null, early ? h('div.opt-grid' + (btns.length === 2 ? '.opt-grid-2' : ''), null, btns.map(function (b, i) { return h('div.opt-cell', null, [b, ui.speakBtn(hk.options[i].text, { act: 'speak-opt' })]); })) : btns), note])]);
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
          var row = h('li.task' + (rec.tasks[task.id] ? '.task-done' : ''), null, [h('label', null, [input, h('span', null, [bi(task.text), task.auto && !early ? bi(t('taskAuto'), 'span', 'muted small task-auto') : null])]),
            early ? ui.speakBtn(task.text) : null]);
          boxes[task.id] = { input: input, row: row };
          return row;
        }));
        var host = h('div.explore-widget');
        var ctx = { lessonId: id, grade: p.grade, props: ex.props || {}, done: function (tid) { if (boxes[tid] && !rec.tasks[tid]) setTask(tid, true); } };
        ui.add(body, [bi(ex.intro, 'p', 'lead'),
          h('div.explore-grid', null, [host, h('section.task-panel', null, [bi(t('tasks'), 'h3'), list])]),
          ex.phet ? ui.phet(ex.phet) : null]);
        ui.mountWidget(ex.widget, host, ctx);
        script = function () {
          var open = ex.tasks.filter(function (task) { return !rec.tasks[task.id]; })[0];
          return [ex.intro].concat(open ? [open.text] : []);
        };
        gate = function () { return ex.tasks.every(function (task) { return rec.tasks[task.id]; }) ? null : t('needTasks'); };
      },

      why: function () {
        var wy = lesson.steps.why, pending = 0, already = M.isStepDone(p, id, 'why');
        // units: one per block, in order. Early grades see them one at a time: everything up to the first unfinished one.
        var units = [];
        /** opts.task: a chain or a check (something to do); other units (text, picture, callout) are just shown. */
        function unit(el, isDone, say, opts) {
          units.push({ el: el, isDone: isDone || function () { return true; }, say: say || function () { return []; }, task: !!(opts && opts.task), tag: opts && opts.tag || null });
          body.appendChild(el); return el;
        }
        /** Shows everything up to the first unfinished task. Returns what just appeared ({ say: [...], tag }) so the
         *  caller reads it together with what the child just opened, in one reading. */
        function refresh() {
          var fresh = { say: [], tag: null };
          if (!paged) return fresh;
          var open = true;
          units.forEach(function (u) {
            var was = !u.el.hidden;
            u.el.hidden = !open;
            if (open && !was) { fresh.say = fresh.say.concat(u.say()); if (u.tag) fresh.tag = u.tag; if (!fresh.el) fresh.el = u.el; }
            if (open && !u.isDone()) open = false;
          });
          return fresh;
        }
        /** "Listen again": what is on screen since the last finished task (callouts included), ending with the current task. */
        function whyScript() {
          var shown = units.filter(function (u) { return !u.el.hidden; }), from = 0;
          shown.forEach(function (u, i) { if (u.task && u.isDone() && shown.slice(i + 1).some(function (v) { return !v.isDone() || !v.task; })) from = i + 1; });
          var cur = shown.slice(from);
          if (!cur.length && shown.length) cur = shown.slice(-1);
          var current = cur.filter(function (u) { return u.task && !u.isDone(); })[0];
          return { say: cur.reduce(function (a, u) { return a.concat(u.say()); }, []), tag: current ? current.tag : null };
        }
        lesson.steps.why.blocks.forEach(function (b) {
          if (b.type === 'text') unit(early ? h('div.speak-row', null, [bi(b.text, 'p'), ui.speakBtn(b.text)]) : bi(b.text, 'p'), null, function () { return [b.text]; });
          else if (b.type === 'figure') unit(ui.figure(b, ctxBase), null, function () { return b.caption ? [b.caption] : []; });
          else if (b.type === 'callout') unit(early ? h('div.speak-row', null, [ui.callout(b.kind, b.text), ui.speakBtn(b.text)]) : ui.callout(b.kind, b.text), null, function () { return [b.text]; });
          else if (b.type === 'widget') { var w = unit(h('div')); ui.mountWidget(b.widget, w, { lessonId: id, grade: p.grade, props: b.props || {} }); }
          else if (b.type === 'chain') {
            var shown = already ? b.items.length : 1;
            var ol = h('ol.chain'), more = ui.button(t('why_next'), { kind: early ? 'primary' : 'ghost', icon: 'down', act: 'chain-next', onClick: function () {
              shown++; draw();
              var fresh = refresh();   // the item just opened + whatever appears with it (a callout, the next question), read as one
              sayNow([textOf(b.items[shown - 1])].concat(fresh.say), fresh.tag);
              bringIntoView(ol.lastElementChild);
            } });
            if (!already) pending++;
            var counted = already;
            var draw = function () {
              ui.clear(ol);
              b.items.slice(0, shown).forEach(function (it, i) { ol.appendChild(h('li.chain-item' + (it.svg ? '.chain-pic' : ''), null, [h('span.chain-num', { text: String(i + 1) }), picBody(it), early ? ui.speakBtn(textOf(it)) : null])); });
              more.hidden = shown >= b.items.length;
              if (shown >= b.items.length && !counted) { counted = true; pending--; }
            };
            draw();
            unit(h('section.chain-box', null, [b.title ? bi(b.title, 'h3') : null, ol, more]), function () { return shown >= b.items.length; },
              function () { return (b.title && shown === 1 ? [b.title] : []).concat([textOf(b.items[shown - 1])]); }, { task: true });
          } else if (b.type === 'check') {
            var q = b.question, saved = rec.checks[q.id], qel;
            if (!(saved && saved.done)) pending++;
            qel = ui.question(q, { saved: saved, videos: lesson.videos, ctx: ctxBase, track: { profile: p, lessonId: id, step: 'why' }, onResult: function (r) {
              var before = rec.checks[q.id] && rec.checks[q.id].done;
              M.recordAnswer(p, id, 'checks', q.id, r);
              if (r.done && !before && r.first) KL.guard.markFixed(p, id, q.id);   // right on the first try: older mistakes of this question are repaired (a miss in this run stays red: it goes to the drill)
              save();
              if (r.done && !before) {
                pending--;
                var fresh = refresh();   // "Right!" + feedback, then whatever the answer unlocks, as one reading
                if (fresh.say.length && qel.klLastSaid) { qel.klSpoken = true; sayNow(qel.klLastSaid.concat(fresh.say), fresh.tag); }
                if (fresh.el) root.setTimeout(function () { bringIntoView(fresh.el); }, 900);   // after the child has seen the feedback
              }
            } });
            unit(qel, function () { return !!(rec.checks[q.id] && rec.checks[q.id].done); }, function () { return qel.klScript(); }, { task: true, tag: qel.klTag });
          }
        });
        var hk = lesson.steps.hook;
        if (rec.hook) {
          var match = hk.answer === undefined ? null : hk.answer === rec.hook.choice;
          unit(h('section.card.hook-back', null, [bi(t('backToHook'), 'h3'), bi(hk.prompt, 'p', 'muted'),
            h('p', null, [bi(t('yourPrediction'), 'strong'), root.document.createTextNode(' '), bi(hk.options[rec.hook.choice].text)]),
            bi(hk.reveal, 'p'), match === null ? null : bi(t(match ? 'predictedRight' : 'predictedOther'), 'p', 'muted'), early ? ui.speakBtn(hk.reveal) : null]), null, function () { return [hk.reveal]; });
        }
        if (!early) body.appendChild(h('details.video-details', null, [h('summary', null, bi(t('videos'))), ui.videoList(lesson.videos, { title: false })]));
        else unit(h('details.video-details', null, [h('summary', null, bi(t('videos'))), ui.videoList(lesson.videos, { title: false })]));
        refresh();
        script = function () { return whyScript().say; };
        scriptTag = function () { return whyScript().tag; };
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
        script = function () { return [t('keyPoints')].concat(sm.keyPoints.map(textOf)); };
        var diagram = sm.conceptMap && KL.conceptMap && KL.conceptMap.render(sm.conceptMap);
        ui.add(body, [diagram || ui.figure(sm.figure, ctxBase),
          h('section.keypoints', null, [bi(t('keyPoints'), 'h3'), cards
            ? h('ul.kp-cards', null, sm.keyPoints.map(function (k) { return h('li.kp-card', null, [picBody(k), early ? ui.speakBtn(k.text) : null]); }))
            : h('ul', null, sm.keyPoints.map(function (k) { return bi(k.text || k, 'li'); }))]),
          h('section.links', null, [bi(t('links'), 'h3'), h('div.link-row', null, [
            linkCol('linkBefore', node.prerequisites, 'link-before'),
            h('div.link-col.link-this', null, [bi(t('thisLesson'), 'div', 'link-col-title'), h('div.link-node.link-node-this', null, bi(node.title, 'span', 'link-node-title'))]),
            linkCol('linkAfter', KL.graph.leadsTo(id), 'link-after'),
            linkCol('linkRelated', related, 'link-related')
          ])]),
          p.grade === 1 ? null : KL.isPrimary(p.grade) ? h('details.terms-fold', null, [h('summary', null, bi(t('newWords'))), ui.termTable(lesson.terms)]) : ui.termTable(lesson.terms)]);
      },

      practice: function () { questionStep(lesson.steps.practice.questions, null); },

      apply: function () {
        var ap = lesson.steps.apply;
        // a checked video of the real use, before the questions (Vietnamese first)
        var real = (lesson.videos || []).filter(function (v) { return v.kind === 'video' && v.verified; })
          .sort(function (x, y) { return (x.lang === 'vi' ? 0 : 1) - (y.lang === 'vi' ? 0 : 1); })[0];
        ui.add(body, [early ? h('div.speak-row', null, [bi(ap.intro, 'p', 'lead'), ui.speakBtn(ap.intro)]) : bi(ap.intro, 'p', 'lead'), ap.figure ? ui.figure(ap.figure, ctxBase) : null,
          real ? h('section.apply-video', null, [bi({ vi: 'Xem ngoài đời thật', en: 'See it in real life' }, 'h3'), ui.videoList([real], { title: false, compact: true })]) : null]);
        var mission = ap.mission ? h('section.callout.callout-real.mission', null, [bi(t('mission'), 'div', 'callout-title'), bi(ap.mission, 'div', 'callout-body'),
          h('label.switch', null, [h('input', { type: 'checkbox', checked: rec.mission ? true : null, onchange: function (e) { rec.mission = e.target.checked; save(); } }), bi(t('missionDone'))])]) : null;
        // cross-subject maps come after the basic exercises, with the last apply question
        var links = KL.synthesisInLesson ? KL.synthesisInLesson(id) : null;
        questionStep(ap.questions, mission || links ? h('div.apply-tail', null, [mission, links]) : null);
      },

      review: function () {
        var cards = lesson.steps.review.cards, stage = h('div.review-stage');
        ui.add(body, [early ? null : bi(t('cardsIntro'), 'p', 'lead'), stage]);
        function pendingCards() { return cards.filter(function (c) { var r = p.cards[KL.srs.gid(id, c.id)]; return !r || r.seen === 0; }); }
        function show() {
          ui.clear(stage);
          var left = pendingCards();
          if (!left.length) {
            stage.appendChild(h('div.fb.fb-ok', { 'data-cards-done': '1' }, [h('span.fb-icon', null, ui.icon('check', 20)), bi(t('cardsAdded', { n: cards.length }))]));
            script = function () { return [t('cardsAdded', { n: cards.length })]; };
            return;
          }
          var card = left[0], gid = KL.srs.gid(id, card.id), crec = KL.srs.ensure(p, id, card.id), rateHost = h('div');
          var fc = ui.flipCard(card, { ctx: ctxBase, onFlip: function () {
            rateHost.appendChild(ui.ratingBar(KL.srs.preview(crec), function (rating) { KL.srs.rate(p, gid, rating); save(); show(); if (early) sayNow(script()); }, { early: early }));
          } });
          script = function () { return fc.klScript(); };
          stage.appendChild(h('div', { 'data-card': gid }, [
            bi(t('cardOf', { i: cards.length - left.length + 1, n: cards.length }), 'span', 'chip'), fc, rateHost]));
        }
        show();
        gate = function () { return pendingCards().length ? t('needCards') : null; };
      }
    };

    var stepNext = null;
    /** Focus mode: the piece that just appeared slides into view, so the child does not have to scroll to find it. */
    function bringIntoView(el) {
      if (early || !paged || !el || !el.isConnected || !el.scrollIntoView) return;
      var r = el.getBoundingClientRect(), vh = root.innerHeight || 0;
      if (r.top >= 0 && r.bottom <= vh) return;
      el.scrollIntoView({ behavior: 'smooth', block: r.height > vh * .8 ? 'start' : 'center' });
    }
    function toTop() { var bar = main.querySelector('.step-title'); if (bar && bar.scrollIntoView) bar.scrollIntoView({ block: 'start' }); }
    /** A chain item or key point: plain Bi, or a picture card { text, svg, alt } (picture first, words under it). */
    function textOf(it) { return it && it.text ? it.text : it; }
    function picBody(it) {
      if (!it.svg) return bi(it.text || it, 'div');
      return h('div.pic-card', null, [ui.figure({ svg: it.svg, alt: it.alt }, ctxBase), bi(it.text, 'div', 'pic-text')]);
    }

    function questionStep(questions, tail) {
      var pending = 0, wraps = [], qels = [], cur = 0;
      function isDone(q) { return !!(rec.answers[q.id] && rec.answers[q.id].done); }
      questions.forEach(function (q, i) {
        var saved = rec.answers[q.id], nextBtn = null;
        if (!(saved && saved.done)) pending++;
        var qel = ui.question(q, { saved: saved, videos: lesson.videos, ctx: ctxBase, track: { profile: p, lessonId: id, step: stepName }, onResult: function (r) {
          var before = rec.answers[q.id] && rec.answers[q.id].done;
          M.recordAnswer(p, id, 'answers', q.id, r);
          if (r.done && !before && r.first) KL.guard.markFixed(p, id, q.id);   // right on the first try: older mistakes of this question are repaired (a miss in this run stays red: it goes to the drill)
          save();
          if (r.done && !before) { pending--; if (nextBtn) nextBtn.hidden = false; }
        } });
        // grades 1–2: one question per screen, "Next question" moves on (and reads the new one: the child just tapped)
        if (paged && i < questions.length - 1) nextBtn = ui.button(t('earlyNextQ'), { kind: 'primary', icon: 'next', act: 'q-next', onClick: function () { show(i + 1); sayNow(qels[i + 1].klScript(), qels[i + 1].klTag); if (!early) toTop(); } });
        if (nextBtn) nextBtn.hidden = !isDone(q);
        // focus mode: the child can look back at an earlier question (grades 1–2 keep one big button)
        var prevBtn = paged && !early && i > 0 ? ui.button({ vi: 'Câu trước', en: 'Previous question' }, { kind: 'ghost', icon: 'prev', act: 'q-prev', onClick: function () { show(i - 1); toTop(); } }) : null;
        var wrap = h('div.q-wrap', { 'data-q-index': String(i) }, [h('span.q-num', { text: paged ? (i + 1) + '/' + questions.length : String(i + 1) }), qel, nextBtn || prevBtn ? h('div.row.center.q-next-row', null, [prevBtn, nextBtn]) : null]);
        wrap.addEventListener('focusin', function () { activeIdx = i; });
        wrap.addEventListener('click', function () { activeIdx = i; });
        wraps.push(wrap); qels.push(qel);
        body.appendChild(wrap);
      });
      var activeIdx = null;
      function currentQIndex() {
        if (paged) return cur;
        if (activeIdx !== null && qels[activeIdx]) return activeIdx;
        var open = questions.map(isDone).indexOf(false);
        return open >= 0 ? open : 0;
      }
      function show(k) {
        cur = k;
        wraps.forEach(function (w, i) { w.hidden = i !== k; });
        if (tail) tail.hidden = k !== questions.length - 1;
        navSync();
      }
      if (tail) body.appendChild(tail);
      if (paged) {
        if (!early) navSync = function () { if (stepNext) stepNext.hidden = cur < questions.length - 1; };
        var firstOpen = questions.map(isDone).indexOf(false);
        show(firstOpen < 0 ? questions.length - 1 : firstOpen);
      }
      script = function () {
        var idx = currentQIndex();
        return qels[idx] ? qels[idx].klScript() : [];
      };
      scriptTag = function () {
        var idx = currentQIndex();
        return qels[idx] ? qels[idx].klTag : null;
      };
      gate = function () { return pending <= 0 ? null : t('needAnswers'); };
    }

    steps[stepName]();
    if (stepName === 'apply') {   // apply: include intro with the question on screen
      var applyQ = script;
      script = function () {
        var qItems = applyQ();
        return [lesson.steps.apply.intro].concat(qItems);
      };
    }

    var isLast = stepIdx === KL.STEPS.length - 1;
    var isSummary = stepName === 'summary';
    var nextLabel = isLast ? t('finish') : isSummary ? { vi: 'Tiếp tục luyện tập', en: 'Continue to practice' } : t('next');
    var nextBtn = stepNext = ui.button(nextLabel, { kind: 'primary', icon: isLast ? 'check' : 'next', act: 'step-next', onClick: function () {
      var msg = gate();
      if (msg) { ui.toast(msg, 'bad'); return; }
      M.stepDone(p, id, stepName);
      if (M.firstOpenStep(p, id) >= KL.STEPS.length) { lastResult = M.finish(p, id); save(); go('#/lesson/' + id + '/done'); return; }
      save();
      go('#/lesson/' + id + '/' + KL.STEPS[Math.min(stepIdx + 1, KL.STEPS.length - 1)]);
    } });
    navSync();
    var backBtn = stepIdx > 0 ? h('a.btn.btn-ghost', { href: '#/lesson/' + id + '/' + KL.STEPS[stepIdx - 1], 'data-act': 'step-back' }, [ui.icon('prev', 18), bi(t('back'))]) : h('span');
    // C1: Optional micro-checkpoint after step 4 (summary). Never adds an 8th step or claims mastery;
    // pausing saves summary as done so returning later resumes directly at step 5 (practice).
    var checkpoint = null;
    if (isSummary) {
      var pauseBtn = ui.button({ vi: 'Nghỉ một chút', en: 'Take a short break' }, { kind: 'ghost', icon: 'home', act: 'step-pause', onClick: function () {
        M.stepDone(p, id, 'summary');
        save();
        if (KL.focus && KL.focus.leave) KL.focus.leave('#/home'); else go('#/home');
      } });
      checkpoint = h('section.card.lesson-checkpoint', { 'data-view': 'lesson-checkpoint' }, [
        bi({ vi: 'Điểm nghỉ giữa bài (4/7 bước)', en: 'Mid-lesson pause (4/7 steps)' }, 'h3'),
        bi({ vi: 'Con đã xem xong sơ đồ ý chính. Con có thể nghỉ một chút — lần sau mở lại bài sẽ vào thẳng phần Luyện tập.',
          en: 'You finished the summary map. You can take a short break — next time you open this lesson, you will start straight at Practice.' }, 'p', 'muted small'),
        h('div.row', null, [pauseBtn])
      ]);
    }
    // Keep the current step mounted so opening an optional experiment never resets a task.
    var extra = null;
    if (KL.explorations && ['hook', 'explore', 'summary'].indexOf(stepName) >= 0) {
      var panel = KL.explorations.render(id);
      if (panel) {
        var toggle = h('summary', null, [ui.icon('bulb', 21),
          bi({ vi: 'Khám phá thêm', en: 'Try an experiment' })]);
        var close = h('button.btn.btn-ghost', { type: 'button', onclick: function () {
          extra.open = false;
          toggle.focus();
        } }, [ui.icon('prev', 18), bi({ vi: 'Quay lại bài', en: 'Back to the lesson' })]);
        extra = h('details.lesson-extra', null, [toggle, panel, close]);
      }
      // Hiểu Tận Gốc 2.0: every lab of the lesson opens on its own page (js/labs.js), also when an older exploration is
      // offered above (Codex 18/12: m3-perimeter-area, m7-proportion, p7-sound had no way into their new lab)
      var labLinks = labsOf(id).map(function (x) {
        var tc = x.kind === 'teacher';
        return h('a.btn.btn-ghost', { href: '#/explore/' + (x.id || x.lesson), 'data-act': tc ? 'open-teacher' : 'open-lab', 'data-lab-link': x.id || x.lesson },
          [ui.icon('bulb', 21), bi(tc ? { vi: 'Con thử làm thầy cô', en: 'You be the teacher' } : { vi: 'Phòng thử: tự đoán, tự thử', en: 'Try-it lab: predict, then test' })]);
      });
      if (labLinks.length) { var links = h('p.lesson-extra.lesson-labs', null, labLinks); extra = extra ? h('div', null, [extra, links]) : links; }
    }
    shell([titleBar(), h('nav', { 'aria-label': 'steps' }, stepper),
      h('h2.step-title', null, [h('span.step-count', { text: (stepIdx + 1) + '/7' }), bi(t('step_' + stepName))]),
      early ? speakBar(function () { return script(); }, function () { return scriptTag(); }) : bilingualSpeakBar(function () { return script(); }),
      extra, body, checkpoint, h('div.step-nav', null, [backBtn, nextBtn])]);
    // a new screen reads itself only right after the child's tap (Next, a step dot, a lesson card...)
    if (early && KL.speak && KL.speak.tappedRecently()) sayNow([t('step_' + stepName)].concat(script()), scriptTag());

    /** C3 (grades 3–9): opt-in bilingual read-aloud bar (VI / EN / Stop / Mute). Never auto-plays on open. */
    function bilingualSpeakBar(read) {
      if (!KL.speak) return null;
      var viBtn = ui.button({ vi: 'Đọc tiếng Việt', en: 'Read VI' }, { kind: 'small', icon: 'sound', act: 'speak-vi', onClick: function () { KL.speak.say(read(), { lang: 'vi' }); } });
      var enBtn = ui.button({ vi: 'Đọc tiếng Anh', en: 'Read EN' }, { kind: 'small', icon: 'sound', act: 'speak-en', onClick: function () { KL.speak.say(read(), { lang: 'en' }); } });
      var stopBtn = ui.button({ vi: 'Dừng', en: 'Stop' }, { kind: 'small', icon: 'mute', act: 'speak-stop', onClick: function () { KL.speak.stop(); } });
      var toggle = h('button.btn.btn-ghost.btn-small.sound-toggle', { type: 'button', 'data-act': 'sound-toggle' });
      function paint() {
        var off = !KL.store.soundOn(p), stVi = KL.speak.status('vi'), stEn = KL.speak.status('en');
        ui.clear(toggle);
        toggle.setAttribute('aria-pressed', off ? 'true' : 'false');
        ui.add(toggle, [ui.icon(off ? 'sound' : 'mute', 16), bi(t(off ? 'soundOn' : 'soundOff'))]);
        viBtn.disabled = off || stVi === 'no-engine' || stVi === 'no-voice';
        enBtn.disabled = off || stEn === 'no-engine' || stEn === 'no-voice';
        stopBtn.hidden = !KL.speak.speaking();
      }
      toggle.addEventListener('click', function () { KL.speak.setMuted(KL.store.soundOn(p)); paint(); });
      paint();
      var offSub = KL.speak.onChange(function () { if (viBtn.isConnected) paint(); else offSub(); });
      if (ui.onUnmount) ui.onUnmount(offSub);
      return h('div.row.speak-bar-opt', { 'data-role': 'bilingual-speak-bar' }, [viBtn, enBtn, stopBtn, toggle]);
    }

    /** Grades 1–2: big "Listen again", sound on/off for this learner, and a plain note when the device cannot speak. */
    function speakBar(read, tag) {
      var note = h('div.speak-note', { 'aria-live': 'polite', 'data-role': 'speak-note' });
      var again = ui.speakBtn(read, { big: true, act: 'speak-again', tag: tag });
      var toggle = h('button.btn.btn-ghost.sound-toggle', { type: 'button', 'data-act': 'sound-toggle' });
      function draw() {
        var off = !KL.store.soundOn(p), st = KL.speak ? KL.speak.status() : 'no-engine';
        ui.clear(toggle);
        toggle.setAttribute('aria-pressed', off ? 'true' : 'false');
        ui.add(toggle, [ui.icon(off ? 'sound' : 'mute', 22), bi(t(off ? 'soundOn' : 'soundOff'))]);
        again.disabled = off || st === 'no-engine' || st === 'no-voice';
        ui.clear(note);
        var bad = !off && st === 'ok' && KL.speak && /^(error|timeout)$/.test(KL.speak.lastReason() || '');
        var key = off ? 'speakMuted' : st === 'no-engine' ? 'speakNoEngine' : st === 'no-voice' ? 'speakNoVoice' : bad ? 'speakError' : null;
        if (key) note.appendChild(bi(t(key), 'p', 'muted small'));
        note.setAttribute('data-state', off ? 'muted' : bad ? 'error' : st);
        root.document.documentElement.setAttribute('data-speech', off ? 'muted' : st);   // dims the small loudspeakers too
      }
      toggle.addEventListener('click', function () { KL.speak.setMuted(KL.store.soundOn(p)); draw(); });
      draw();
      if (KL.speak) {
        var off1 = KL.speak.onChange(function () { if (note.isConnected) draw(); else off1(); });
        if (ui.onUnmount) ui.onUnmount(off1);
      }
      return h('div.speak-bar', { 'data-role': 'speak-bar' }, [again, toggle, note]);
    }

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

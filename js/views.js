/* [Fable] Views other than the lesson runner: profile picker, home, knowledge map, review queue, parent page.
 * Each view is KL.views.<name>(main, params) and fills the <main> element.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var doc = root.document;
  var ui = KL.ui, h = ui.h, bi = ui.bi, t = KL.t, I = KL.i18n;
  var views = KL.views = KL.views || {};

  function go(hash) { root.location.hash = hash; }
  function fmtDate(d) {
    var dd = new Date(d);
    return (dd.getDate() < 10 ? '0' : '') + dd.getDate() + '/' + (dd.getMonth() < 9 ? '0' : '') + (dd.getMonth() + 1) + '/' + dd.getFullYear();
  }
  function subjectChip(subject) {
    var s = KL.SUBJECTS[subject];
    var c = bi(s, 'span', 'chip chip-subject');
    c.style.background = s.soft; c.style.color = s.color;
    c.insertBefore(ui.icon(subject, 16), c.firstChild);
    return c;
  }
  function avatar(profile, size) {
    var color = KL.isPrimary(profile.grade) ? '#ea580c' : '#2563eb';
    var el = h('span.avatar', { 'aria-hidden': 'true' }, ui.icon(profile.avatar === 'rocket' ? 'rocket' : 'star', size || 28));
    el.style.background = color;
    return el;
  }
  views.avatar = avatar;
  views.subjectChip = subjectChip;

  /* ---------- profile picker ---------- */
  views.pickProfile = function (p) { KL.store.setActive(p.id); go('#/home'); };
  function profileCreate(main) {
    var name = h('input.text-input', { id: 'learner-name', type: 'text', maxlength: 24, required: true, autocomplete: 'off' });
    var grade = h('select.text-input', { id: 'learner-grade', required: true }, [
      h('option', { value: '', text: I.plain(t('learnerChooseGrade')) }),
    ].concat(KL.GRADES.map(function (g) {   // grades without lessons yet can be chosen, marked "coming soon"
      var soon = KL.graph.forGrade(g).length ? '' : ' (' + I.plain(t('gradeSoonTag')) + ')';
      return h('option', { value: String(g), text: I.plain(t('grade', { n: g })) + soon });
    })));
    var error = h('p.small', { role: 'alert', hidden: true }, bi(t('learnerInvalid')));
    var form = h('form.card.profile-create', { 'data-view': 'profile-create', onsubmit: function (event) {
      event.preventDefault();
      var profile = KL.store.createProfile(name.value, Number(grade.value));
      if (profile) views.pickProfile(profile, main);
      else { error.hidden = false; name.focus(); }
    } }, [
      bi(t('learnerCreate'), 'h1'),
      bi(t('learnerLocal'), 'p', 'muted small'),
      h('label', { for: name.id }, bi(t('learnerName'))), name,
      h('label', { for: grade.id }, bi(t('learnerGrade'))), grade,
      error,
      h('div.row', null, [
        h('button.btn.btn-primary', { type: 'submit' }, bi(t('learnerCreate'))),
        ui.button(t('learnerCancel'), { onClick: function () { KL.app.route(); } })
      ])
    ]);
    ui.clear(main);
    main.appendChild(form);
    name.focus();
  }

  views.profiles = function (main) {
    main.appendChild(h('section.center-col.profile-picker', null, [
      bi(t('whoLearns'), 'h1', 'hero-title'),
      h('div.profile-grid', null, KL.store.profiles().map(function (p) {
        return h('button.profile-card', { type: 'button', 'data-profile': p.id, onclick: function () { views.pickProfile(p, main); } }, [
          avatar(p, 44), h('span.profile-name', { text: p.name }), bi(t('grade', { n: p.grade }), 'span', 'chip')
        ]);
      })),
      !KL.store.roster ? ui.button(t('learnerCreate'), { kind: 'primary', act: 'new-learner', onClick: function () { profileCreate(main); } }) : null
    ]));
  };

  /* ---------- home ---------- */
  function lessonCard(profile, id) {
    var node = KL.nodes[id], lesson = KL.lessons[id], state = KL.mastery.state(profile, id);
    var subj = KL.SUBJECTS[node.subject];
    var label = state === 'started' ? 'resumeLesson' : (state === 'passed' || state === 'mastered') ? 'redoLesson' : state === 'needs-work' ? 'resumeLesson' : 'startLesson';
    var card = h('a.lesson-card.st-card-' + state, { href: '#/lesson/' + id, 'data-lesson': id }, [
      h('span.lesson-icon', null, ui.icon(state === 'locked' ? 'lock' : (state === 'passed' || state === 'mastered') ? 'check' : node.subject, 26)),
      h('span.lesson-main', null, [
        bi(node.title, 'span', 'lesson-title'),
        lesson ? bi(lesson.summary, 'span', 'lesson-sum') : null,
        h('span.lesson-meta', null, [ui.statusChip(state), node.foundation ? bi(t('foundation'), 'span', 'chip chip-found') : null, node.ref ? bi(node.ref, 'span', 'chip chip-plain') : null, lesson && lesson.minutes ? bi(t('minutes', { n: lesson.minutes }), 'span', 'chip chip-plain') : null])
      ]),
      state === 'locked' || state === 'soon' ? null : h('span.lesson-go', null, [bi(t(label)), ui.icon('next', 18)])
    ]);
    card.style.setProperty('--subj', subj.color);
    card.style.setProperty('--subj-soft', subj.soft);
    return card;
  }

  views.lessonCard = lessonCard;
  views.home = function (main) {
    var p = KL.store.active();
    var due = KL.srs.due(p), rec = KL.mastery.recommended(p), next = KL.srs.nextDue(p);
    var reviewCard = h('section.card.card-review', null, [
      h('div.card-head', null, [ui.icon('cards', 26), bi(t('reviewToday'), 'h2')]),
      due.length ? bi(t('cardsDue', { n: due.length }), 'p', 'big-number-line') : bi(t('noCardsDue'), 'p'),
      !due.length && next ? bi(t('nextDue', { d: fmtDate(next) }), 'p', 'muted small') : null,
      due.length ? h('a.btn.btn-primary', { href: '#/review', 'data-act': 'start-review' }, [ui.icon('play', 18), bi(t('startReview'))]) : null
    ]);
    var learnCard = h('section.card.card-learn', null, [
      h('div.card-head', null, [ui.icon('bulb', 26), bi(t('continueLearn'), 'h2')]),
      rec ? lessonCard(p, rec) : bi(t(KL.graph.forGrade(p.grade).length ? 'allDone' : 'gradeSoon'), 'p', null)
    ]);
    var ids = KL.graph.forGrade(p.grade), bySubject = {};
    ids.forEach(function (id) { (bySubject[KL.nodes[id].subject] = bySubject[KL.nodes[id].subject] || []).push(id); });
    main.appendChild(h('div.home', null, [
      h('div.home-hello', null, [avatar(p, 34), bi(t('hello', { name: p.name }), 'h1')]),
      KL.buddy ? KL.buddy.card(p) : null,
      h('div.home-top', null, [reviewCard, learnCard]),
      KL.views.skillsCard ? KL.views.skillsCard(p) : null,
      h('div.section-head', null, [bi(t('lessonsBySubject'), 'h2'), h('a.btn.btn-ghost', { href: '#/map' }, [ui.icon('map', 18), bi(t('openMap'))])]),
      Object.keys(KL.SUBJECTS).filter(function (s) { return bySubject[s]; }).map(function (s) {
        return h('section.subject-block', null, [subjectChip(s), h('div.lesson-list', null, bySubject[s].map(function (id) { return lessonCard(p, id); }))]);
      })
    ]));
  };

  /* ---------- knowledge map ---------- */
  /** Pure layout: returns { lanes:[subject], pos:{id:{lane,row}}, rows }. Exposed for tests. */
  views.mapLayout = function (ids) {
    var lanes = Object.keys(KL.SUBJECTS).filter(function (s) { return ids.some(function (id) { return KL.nodes[id].subject === s; }); });
    var pos = {}, rows = 0;
    lanes.forEach(function (s, li) {
      var mine = ids.filter(function (id) { return KL.nodes[id].subject === s; });
      mine.forEach(function (id, row) { pos[id] = { lane: li, row: row }; rows = Math.max(rows, row + 1); });
    });
    return { lanes: lanes, pos: pos, rows: rows };
  };

  views.map = function (main, params) {
    var p = KL.store.active();
    var all = params && params.all;
    var ids = KL.graph.forGrade(all ? null : p.grade);
    var layout = views.mapLayout(ids);
    var wrap = h('div.map-wrap');
    var toggle = h('label.switch', null, [h('input', { type: 'checkbox', checked: all ? true : null, onchange: function () { go(all ? '#/map' : '#/map/all'); } }), bi(t('mapAllGrades'))]);
    main.appendChild(h('div.map-page', null, [
      ui.pageBanner(t('map'), 'map', t('mapLegend'), toggle), wrap
    ]));

    var nextId = KL.mastery.recommended(p);
    function draw() {
      ui.clear(wrap);
      var W = Math.max(300, wrap.clientWidth || 900);
      var n = layout.lanes.length;
      var colW = W / n, gutter = W < 600 ? 12 : 26, nodeW = Math.min(240, colW - gutter - 8), nodeH = nodeW < 195 ? 194 : 164, rowH = nodeH + 46, top = 46;
      var H = top + layout.rows * rowH;
      wrap.style.height = H + 'px';
      var svg = KL.svg.el('svg', { class: 'map-edges', width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': 'true' });
      var arrow = KL.svg.arrowMarker(svg, '#64748b');
      wrap.appendChild(svg);
      function center(id) { var q = layout.pos[id]; return { x: q.lane * colW + colW / 2 + gutter / 2, y: top + q.row * rowH + nodeH / 2 }; }
      layout.lanes.forEach(function (s, i) {
        var head = subjectChip(s); head.classList.add('map-lane-head');
        head.style.left = (i * colW + colW / 2 + gutter / 2) + 'px';
        wrap.appendChild(head);
      });
      ids.forEach(function (id) {
        var node = KL.nodes[id], c = center(id), me = layout.pos[id];
        node.prerequisites.forEach(function (pre) {
          var q = layout.pos[pre];
          if (!q) return;
          var a = center(pre), d, cls = 'edge edge-pre' + (KL.mastery.isPassed(p, pre) ? ' edge-done' : '');
          if (q.lane === me.lane && me.row === q.row + 1) {            // neighbour: straight down
            d = 'M' + a.x + ',' + (a.y + nodeH / 2) + ' L' + c.x + ',' + (c.y - nodeH / 2 - 4);
          } else if (q.lane === me.lane) {                             // skips rows: go round in the left gutter
            var xs = a.x - nodeW / 2, bend = xs - gutter + 4;
            d = 'M' + xs + ',' + a.y + ' C' + bend + ',' + a.y + ' ' + bend + ',' + c.y + ' ' + (xs - 4) + ',' + c.y;
          } else {                                                      // other subject: side to side
            var dir = a.x < c.x ? 1 : -1, x0 = a.x + dir * nodeW / 2, x1 = c.x - dir * (nodeW / 2 + 4);
            d = 'M' + x0 + ',' + a.y + ' C' + (x0 + dir * 30) + ',' + a.y + ' ' + (x1 - dir * 30) + ',' + c.y + ' ' + x1 + ',' + c.y;
          }
          svg.appendChild(KL.svg.el('path', { d: d, class: cls, 'marker-end': arrow }));
        });
      });
      ids.forEach(function (id) {
        var node = KL.nodes[id], c = center(id), state = KL.mastery.state(p, id), subj = KL.SUBJECTS[node.subject];
        var el = h('a.map-node.st-node-' + state + (id === nextId ? '.map-next' : ''), { href: '#/lesson/' + id, 'data-lesson': id, 'data-state': state }, [
          h('span.map-node-top', null, [ui.icon(state === 'locked' ? 'lock' : (state === 'passed' || state === 'mastered') ? 'check' : node.subject, 18),
            all ? h('span.chip.chip-plain', { text: String(node.grade) }) : null, ui.statusChip(state)]),
          bi(node.title, 'span', 'map-node-title'),
          node.foundation ? bi(t('foundation'), 'span', 'chip chip-found') : null,
          KL.graph.relatedOf(id).map(function (rel) { return h('span.map-rel', { title: I.plain(t('linkRelated')) }, [h('span', { text: '\u2194 ' }), bi(KL.nodes[rel].title)]); })
        ]);
        el.style.left = (c.x - nodeW / 2) + 'px'; el.style.top = (c.y - nodeH / 2) + 'px';
        el.style.width = nodeW + 'px'; el.style.height = nodeH + 'px';
        el.style.setProperty('--subj', subj.color); el.style.setProperty('--subj-soft', subj.soft);
        wrap.appendChild(el);
      });
    }
    draw();
    var onResize = function () { if (wrap.isConnected) draw(); else root.removeEventListener('resize', onResize); };
    root.addEventListener('resize', onResize);
  };

  /* ---------- review queue ---------- */
  views.review = function (main) {
    var p = KL.store.active();
    var queue = KL.srs.due(p).map(function (gid) { return { gid: gid, repeat: 0 }; });
    var total = queue.length, seen = 0, goodFirst = 0;
    var box = h('div.review-page');
    main.appendChild(ui.pageBanner(t('review'), 'cards'));
    main.appendChild(box);

    function finish() {
      ui.clear(box);
      var next = KL.srs.nextDue(p);
      box.appendChild(h('section.card.center-col', { 'data-view': 'review-done' }, [
        h('span.big-badge', null, ui.icon('star', 44)),
        bi(t(total ? 'reviewDone' : 'noCardsDue'), 'h2'),
        total ? bi(t('reviewStats', { n: total, g: goodFirst }), 'p') : null,
        next ? bi(t('nextDue', { d: fmtDate(next) }), 'p', 'muted') : null,
        h('a.btn.btn-primary', { href: '#/home' }, bi(t('backHome')))
      ]));
    }

    function show() {
      if (!queue.length) { finish(); return; }
      var item = queue[0], found = KL.srs.find(item.gid), rec = p.cards[item.gid];
      if (!found) { queue.shift(); show(); return; }
      ui.clear(box);
      var node = KL.nodes[found.lessonId];
      var rateHost = h('div');
      var extra = h('div');
      var card = ui.flipCard(found.card, { ctx: { lessonId: found.lessonId, grade: p.grade }, onFlip: function () {
        rateHost.appendChild(ui.ratingBar(KL.srs.preview(rec), function (rating) {
          KL.srs.rate(p, item.gid, rating);
          KL.store.save();
          if (item.repeat === 0) { seen++; if (rating !== 'again') goodFirst++; }
          queue.shift();
          if (rating === 'again' && item.repeat < 2) {
            queue.push({ gid: item.gid, repeat: item.repeat + 1 });
            if (KL.srs.needsVideo(rec)) { stuck(); return; }
            ui.toast(t('reviewAgainSoon'));
          }
          show();
        }));
      } });
      function stuck() {
        ui.clear(rateHost);
        var lesson = KL.lessons[found.lessonId];
        extra.appendChild(h('div.stuck', { 'data-view': 'review-stuck' }, [
          bi(t('forgotTwice'), 'p'),
          ui.videoList(lesson.videos.slice(0, 2), { compact: true, title: false }),
          h('div.row', null, [
            h('a.btn.btn-ghost', { href: '#/lesson/' + found.lessonId + '/why' }, bi(t('reopenLesson'))),
            ui.button(t('next'), { kind: 'primary', icon: 'next', act: 'review-continue', onClick: show })
          ])
        ]));
      }
      box.appendChild(h('section.review-card', { 'data-card': item.gid }, [
        h('div.review-top', null, [
          bi(t('cardOf', { i: Math.min(seen + 1, total), n: total }), 'span', 'chip'),
          h('span.review-from', null, [bi(t('fromLesson'), 'span', 'muted'), views.subjectChip(node.subject), bi(node.title, 'span')])
        ]),
        h('div.progress', null, h('div.progress-bar', { style: 'width:' + Math.round(100 * seen / Math.max(1, total)) + '%' })),
        card, rateHost, extra
      ]));
    }
    show();
  };

  /* ---------- parent page ---------- */
  var parentOpen = false;
  views.parentLock = function () { parentOpen = false; };
  views.parentUnlock = function () { parentOpen = true; };   // hosted family mode: the server checked the parent PIN
  views.parentIsOpen = function () { return parentOpen; };

  views.parent = function (main) {
    if (!parentOpen) { gate(main); return; }
    var state = KL.store.state;
    var page = h('div.parent-page', { 'data-view': 'parent' });
    main.appendChild(page);
    page.appendChild(ui.pageBanner(t('parent'), 'parent'));
    if (!KL.store.persistent) page.appendChild(h('div.fb.fb-no', null, bi(t('storageWarn'))));
    if (KL.store.recovered) page.appendChild(h('div.fb.fb-no', { 'data-recovered': '1' }, [bi(t('recoveredWarn')), ui.button(t('save'), { kind: 'small', onClick: function () { KL.store.ackRecovered(); rerender(); } })]));
    function rerender() { ui.clear(main); views.parent(main); if (KL.app) KL.app.refreshHeader(); }

    // Read-aloud check (grades 1–2): which Vietnamese voice this device has, a test button, how to add one.
    if (KL.speak && KL.store.profiles().some(function (p) { return KL.isEarly(p.grade); })) page.appendChild(voiceCard());
    function voiceCard() {
      var line = h('p', { 'data-role': 'voice-status' }), result = h('p.muted.small', { 'data-role': 'voice-result', 'aria-live': 'polite' });
      function draw() {
        ui.clear(line);
        var name = KL.speak.voiceName('vi');
        line.appendChild(bi(!KL.speak.supported() ? t('voiceNoEngine') : name ? t('voiceOk', { name: name }) : t('voiceNone')));
        line.setAttribute('data-voice', name || '');
      }
      draw();
      var off = KL.speak.onChange(function () { if (line.isConnected) draw(); else off(); });
      return h('section.card', { 'data-view': 'parent-voice' }, [h('div.card-head', null, bi(t('voiceTitle'), 'h2')), line,
        h('div.row', null, ui.button(t('voiceTest'), { kind: 'primary', icon: 'sound', act: 'voice-test', onClick: function () {
          ui.clear(result);
          KL.speak.say(t('voiceSample'), { lang: 'vi', force: true, onend: function (r) {
            var key = 'voiceR_' + String(r).replace('-', ''), plain = KL.i18n.strings[key] ? t(key) : { vi: '', en: '' };
            ui.clear(result).appendChild(bi({ vi: I.fmt(t('voiceTestDone'), { r: r, plain: plain.vi }).vi, en: I.fmt(t('voiceTestDone'), { r: r, plain: plain.en }).en }));
          } });
        } })), result, bi(t('voiceHelp'), 'p', 'muted small')]);
    }

    KL.store.profiles().forEach(function (p) {
      var ids = KL.graph.forGrade(p.grade);
      var passed = ids.filter(function (id) { return KL.mastery.isPassed(p, id); }).length;
      var cardIds = Object.keys(p.cards).filter(function (g) { return p.cards[g].seen > 0; });
      var nameInput = h('input.text-input', { type: 'text', value: p.name, maxlength: 24, 'aria-label': I.plain(t('learnerName')), 'data-name-input': p.id });
      var days = [];
      for (var i = 13; i >= 0; i--) {
        var d = KL.now(); d.setDate(d.getDate() - i);
        var rec = p.days[KL.util.dayKey(d)] || { reviews: 0, lessons: 0, steps: 0 };
        days.push({ d: d, n: rec.reviews + rec.steps });
      }
      var maxN = Math.max(1, Math.max.apply(null, days.map(function (x) { return x.n; })));
      var chart = h('div.activity', { role: 'img', 'aria-label': I.plain(t('activity')) }, days.map(function (x) {
        var bar = h('span.act-bar', { title: fmtDate(x.d) + ': ' + x.n });
        bar.style.height = Math.round(6 + 44 * x.n / maxN) + 'px';
        if (!x.n) bar.classList.add('act-empty');
        return h('span.act-col', null, [bar, h('span.act-day', { text: String(x.d.getDate()) })]);
      }));

      var table = h('table.ptable', null, [
        h('thead', null, h('tr', null, [h('th', null, bi(t('lesson'))), h('th', null, bi(t('status'))), h('th', null, bi(t('score'))), h('th', null, bi(t('cards'))), h('th')])),
        h('tbody', null, ids.map(function (id) {
          var st = KL.mastery.state(p, id), rec = p.lessons[id], cs = KL.mastery.cardStats(p, id);
          var unlockBtn = null;
          if (!KL.mastery.isUnlocked(p, id)) unlockBtn = ui.button(t('unlock'), { kind: 'small', act: 'unlock', onClick: function () { KL.store.lessonRec(p, id).parentUnlocked = true; KL.store.save(); rerender(); } });
          else if (rec && rec.parentUnlocked && !rec.passed) unlockBtn = ui.button(t('relock'), { kind: 'small', onClick: function () { rec.parentUnlocked = false; KL.store.save(); rerender(); } });
          var resetBtn = rec ? ui.button(t('resetLesson'), { kind: 'small', onClick: function () { if (root.confirm(I.plain(t('confirmReset')))) { KL.store.resetLesson(p, id); rerender(); } } }) : null;
          return h('tr', { 'data-lesson': id }, [
            h('td', null, [views.subjectChip(KL.nodes[id].subject), bi(KL.nodes[id].title, 'div')]),
            h('td', null, ui.statusChip(st)),
            h('td', { text: rec && rec.best != null ? Math.round(rec.best * 100) + '%' : '-' }),
            h('td', { text: cs.total ? cs.longTerm + '/' + cs.total : '-' }),
            h('td.ptable-actions', null, [unlockBtn, resetBtn])
          ]);
        }))
      ]);

      page.appendChild(h('section.card.parent-profile', { 'data-profile': p.id }, [
        h('div.card-head', null, [views.avatar(p, 26), h('h2', { text: p.name }), bi(t('grade', { n: p.grade }), 'span', 'chip')]),
        h('div.row', null, [bi(t('learnerName'), 'label'), nameInput, ui.button(t('save'), { kind: 'small', act: 'save-name', onClick: function () {
          var v = nameInput.value.trim(); if (v) { p.name = v.slice(0, 24); KL.store.save(); rerender(); } } })]),
        h('div.stat-row', null, [
          stat(passed + '/' + ids.length, t('lessonsPassed')), stat(String(cardIds.length), t('totalCards')), stat(String(KL.srs.due(p).length), t('dueNow'))
        ]),
        bi(t('activity'), 'h3'), chart,
        h('div.table-scroll', null, table),
        h('label.switch', null, [h('input', { type: 'checkbox', checked: p.unlockAll ? true : null, 'data-act': 'unlock-all', onchange: function (e) { p.unlockAll = e.target.checked; KL.store.save(); rerender(); } }), bi(t('unlockAll'))]),
        h('div.row', null, ui.button(t('resetProfile'), { kind: 'danger', onClick: function () { if (root.confirm(I.plain(t('confirmReset')))) { KL.store.resetProfile(p.id); rerender(); } } }))
      ]));
    });

    var file = h('input', { type: 'file', accept: 'application/json,.json', hidden: true, 'data-act': 'import-file' });
    file.addEventListener('change', function () {
      var f = file.files && file.files[0];
      if (!f) return;
      var reader = new root.FileReader();
      reader.onload = function () {
        try {
          var pv = KL.store.previewImport(String(reader.result)), cur = KL.store.countProgress(KL.store.state);
          // Importing REPLACES everything, so always show both sides and ask (an empty backup would wipe progress).
          if (!root.confirm(I.plain(t('importConfirm', { a: cur.lessons, b: cur.cards, c: pv.lessons, d: pv.cards })))) return;
          KL.store.importJSON(String(reader.result)); I.setMode(KL.store.state.settings.lang); ui.toast(t('importOk'), 'ok'); rerender();
        }
        catch (e) { ui.toast(t('importBad', { e: e.message }), 'bad'); }
      };
      reader.readAsText(f);
      file.value = '';
    });
    page.appendChild(h('section.card', null, [
      h('div.card-head', null, bi(t('backup'), 'h2')),
      h('div.row', null, [
        ui.button(t('exportJson'), { kind: 'primary', act: 'export', onClick: function () {
          var blob = new root.Blob([KL.store.exportJSON()], { type: 'application/json' });
          var a = h('a', { href: root.URL.createObjectURL(blob), download: 'kid-learning-backup-' + KL.util.dayKey(KL.now()) + '.json' });
          doc.body.appendChild(a); a.click(); doc.body.removeChild(a);
          root.setTimeout(function () { root.URL.revokeObjectURL(a.href); }, 2000);
        } }),
        ui.button(t('importJson'), { act: 'import', onClick: function () { file.click(); } }), file
      ])
    ]));

    if (KL.views.parentInsights) page.insertBefore(KL.views.parentInsights(), page.children[1] || null);
    if (KL.views.parentAI) page.appendChild(KL.views.parentAI(rerender));
    var issues = KL.errors.slice();
    KL.nodeOrder.forEach(function (id) { if (KL.lessons[id]) issues = issues.concat(KL.validate.lesson(KL.lessons[id])); });
    page.appendChild(h('section.card', null, [
      h('div.card-head', null, bi(t('howItWorks'), 'h2')), bi(t('howBody'), 'p'),
      h('p.muted.small', { text: 'v' + KL.version + ' · schema ' + state.schema + ' · FSRS (ts-fsrs, MIT) · PhET sims CC BY-NC 4.0' }),
      issues.length ? h('details.issues', null, [h('summary', null, bi(t('contentIssues'))), h('ul', null, issues.map(function (e) { return h('li', { text: e }); }))]) : null
    ]));

    function stat(value, label) { return h('div.stat', null, [h('span.stat-value', { text: value }), bi(label, 'span', 'stat-label')]); }
  };

  /* Parent gate: a PIN the parents choose (KL.pin). First visit = setup; later = PIN, with "forgot" via their own question. */
  function gate(main) {
    var P = KL.pin, msg = h('div', { 'aria-live': 'polite' });
    function redraw() { ui.clear(main); gate(main); }
    function open() { parentOpen = true; ui.clear(main); views.parent(main); }
    function say(key) { ui.clear(msg).appendChild(h('div.fb.fb-no', { 'data-pin-error': key }, bi(t(key)))); }
    function field(labelKey, attrs) { var input = h('input.text-input', attrs); return { input: input, row: h('label', null, [bi(t(labelKey)), input]) }; }
    var pinAttrs = function (role) { return { type: 'password', inputmode: 'numeric', autocomplete: 'off', maxlength: 8, 'data-role': role }; };
    if (!P.isSet()) {
      var p1 = field('pinNew', pinAttrs('pin-new')), p2 = field('pinAgain', pinAttrs('pin-again')), q = field('pinQuestion', { type: 'text', maxlength: 120, 'data-role': 'pin-question' }), a = field('pinAnswer', { type: 'text', maxlength: 60, autocomplete: 'off', 'data-role': 'pin-answer' });
      main.appendChild(h('section.card.center-col.gate', { 'data-view': 'parent-setup' }, [ui.icon('lock', 40), bi(t('parentGate'), 'h1'), bi(t('pinSetupIntro'), 'p'),
        h('div.pin-form', null, [p1.row, p2.row, q.row, a.row, msg, ui.button(t('save'), { kind: 'primary', act: 'pin-save', onClick: function () {
          if (p1.input.value !== p2.input.value) { say('pinErr_match'); return; }
          try { P.setup(p1.input.value, q.input.value, a.input.value); open(); } catch (e) { say('pinErr_' + (['pin', 'question', 'answer'].indexOf(e.message) >= 0 ? e.message : 'pin')); }
        } })]), bi(t('pinNote'), 'p', 'muted small')]));
      return;
    }
    var entry = field('pinEnter', pinAttrs('pin')), forgot = h('div');
    function tryOpen() {
      if (P.lockedFor() > 0) { say('pinErr_locked'); return; }
      if (P.verify(entry.input.value)) open(); else { entry.input.value = ''; say(P.lockedFor() > 0 ? 'pinErr_locked' : 'pinErr_wrong'); entry.input.focus(); }
    }
    entry.input.addEventListener('keydown', function (e) { if (e.key === 'Enter') tryOpen(); });
    main.appendChild(h('section.card.center-col.gate', { 'data-view': 'parent-gate' }, [ui.icon('lock', 40), bi(t('parentGate'), 'h1'),
      h('div.pin-form', null, [entry.row, msg, ui.button(t('enter'), { kind: 'primary', act: 'gate-enter', onClick: tryOpen }),
        ui.button(t('pinForgot'), { kind: 'ghost', act: 'pin-forgot', onClick: function () {
          var ans = field('pinAnswer', { type: 'text', autocomplete: 'off', 'data-role': 'pin-answer' }), n1 = field('pinNew', pinAttrs('pin-new'));
          ui.clear(forgot); ui.add(forgot, h('div.pin-form', { 'data-view': 'pin-recover' }, [h('p', null, [bi(t('pinQuestionIs'), 'strong'), root.document.createTextNode(' ' + P.question())]), ans.row, n1.row,
            ui.button(t('pinReset'), { kind: 'primary', act: 'pin-reset', onClick: function () {
              if (!P.validPin(n1.input.value)) { say('pinErr_pin'); return; }
              if (P.lockedFor() > 0) { say('pinErr_locked'); return; }
              if (P.verifyAnswer(ans.input.value)) { P.changePin(n1.input.value); open(); } else say(P.lockedFor() > 0 ? 'pinErr_locked' : 'pinErr_answerWrong');
            } })]));
        } }), forgot]), bi(t('pinNote'), 'p', 'muted small')]));
    void redraw;
  }
})(typeof window !== 'undefined' ? window : globalThis);

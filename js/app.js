/* [Fable] Boot, lesson loader, hash router and the app header.
 * Lessons are loaded with plain <script> tags (works from file://, no fetch, no ES modules):
 *   for every node in lessons/manifest.js ->  lessons/<id>/widgets.js  then  lessons/<id>/lesson.js
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var doc = root.document;
  var ui = KL.ui, h = ui.h, bi = ui.bi, t = KL.t, I = KL.i18n;
  var app = KL.app = {};

  function loadScript(src) {
    return new Promise(function (resolve) {
      var s = doc.createElement('script');
      s.src = src; s.async = false;
      s.onload = function () { resolve(true); };
      s.onerror = function () { KL.warn('Could not load ' + src); resolve(false); };
      doc.head.appendChild(s);
    });
  }
  app.loadLessons = function () {
    if (KL.loader && KL.loader.loadAll) return KL.loader.loadAll();
    var jobs = [];
    KL.nodeOrder.forEach(function (id) {
      jobs.push(loadScript('lessons/' + id + '/widgets.js'));
      jobs.push(loadScript('lessons/' + id + '/lesson.js'));
    });
    if (KL.mockExams) KL.mockExams.FILES.forEach(function (f) { jobs.push(loadScript('exams/' + f + '.js')); });
    return Promise.all(jobs);
  };

  function parseHash() {
    var parts = (root.location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    return { name: parts[0] || '', a: parts[1], b: parts[2], topic: parts[3] };
  }

  app.refreshHeader = function () {
    var host = doc.getElementById('header'), p = KL.store.active(), r = parseHash();
    ui.clear(host);
    doc.documentElement.setAttribute('data-grade', p ? String(p.grade) : '');
    doc.documentElement.setAttribute('data-tone', p ? KL.gradeTone(p.grade) : '');
    var due = p ? KL.srs.due(p).length : 0;
    function nav(route, key, iconName, badge, shortKey) {   // shortKey: a shorter label for the tab bar on small screens
      return h('a.nav-link' + (r.name === route ? '.nav-active' : ''), { href: '#/' + route, 'data-nav': route }, [ui.icon(iconName, 20), bi(t(key), 'span', 'nav-text' + (shortKey ? ' nav-long' : '')),
        shortKey ? bi(t(shortKey), 'span', 'nav-text nav-short') : null, badge ? h('span.badge', { text: String(badge) }) : null]);
    }
    var mode = I.getMode();
    var lang = h('div.lang', { role: 'group', 'aria-label': 'Language' }, [['vi', 'VI'], ['both', 'VI+EN'], ['en', 'EN']].map(function (m) {
      return h('button.lang-btn' + (mode === m[0] ? '.lang-on' : ''), { type: 'button', 'data-lang-btn': m[0], 'aria-pressed': mode === m[0] ? 'true' : 'false', title: I.plain(t(m[0] === 'vi' ? 'langVi' : m[0] === 'en' ? 'langEn' : 'langBoth')), text: m[1],
        onclick: function () { I.setMode(m[0]); KL.store.setLang(m[0]); app.refreshHeader(); } });
    }));
    ui.add(host, [
      h('a.brand', { href: p ? '#/home' : '#/' }, [h('span.brand-mark', null, ui.icon('bulb', 22)), bi(t('appName'), 'span', 'brand-name')]),
      p ? h('nav.nav', { 'aria-label': 'Main' }, [nav('home', 'home', 'home'), nav('map', 'map', 'map', 0, 'mapShort'), nav('review', 'review', 'cards', due), nav('mistakes', 'mistakes', 'bulb', p ? KL.guard.groups(p).filter(KL.guard.isTodo).length : 0, 'mistakesShort'), nav('arena', 'arena', 'star', 0, 'arenaShort'), nav('parent', 'parent', 'parent')]) : h('span.nav'),
      h('div.header-right', null, [lang,
        p ? h('a.profile-chip', { href: '#/', title: I.plain(t('switchProfile')), 'aria-label': I.plain(t('switchProfile')), 'data-act': 'switch-profile' }, [KL.views.avatar(p, 18), h('span.profile-chip-name', { text: p.name }), h('span.profile-switch-label', { text: I.plain(t('switchShort')) })]) : null])
    ]);
    if (KL.courses && KL.courses.drawBar) KL.courses.drawBar();
  };

  app.route = function () {
    if (KL.focus && KL.focus.blockRoute()) return;   // focus mode: leaving an open lesson asks first (js/focus.js)
    var main = doc.getElementById('view'), r = parseHash(), p = KL.store.active();
    ui.destroyWidgets();
    if (KL.speak) KL.speak.stop();   // leaving a screen silences it
    doc.documentElement.removeAttribute('data-speech');
    var wantLang = p ? KL.store.langFor(p) : KL.store.state.settings.lang;
    if (I.getMode() !== wantLang) I.setMode(wantLang);
    ui.clear(main);
    if (r.name !== 'parent') KL.views.parentLock();
    if (r.name === '' ) { KL.store.state.settings.activeProfile = null; KL.store.save(); p = null; }
    else if (!p && r.name === 'parent' && KL.family && KL.family.hosted) { KL.store.state.settings.activeProfile = KL.store.profiles()[0].id; KL.store.save(); p = KL.store.active(); }
    else if (!p) { root.location.hash = '#/'; return; }
    else if (r.name !== 'parent' && KL.family && KL.family.needsPin(p.id)) { root.location.hash = '#/'; return; }
    if (p && r.name !== 'parent') KL.views.celebrate(p);
    doc.documentElement.setAttribute('data-route', r.name || 'profiles');
    app.refreshHeader();
    function awaitRouteLoad(mainEl, kind, promise, profileId) {
      var token = KL.loader.beginNav();
      var box = h('section.card.center-col', { 'data-route-loading': kind, role: 'status' }, [
        bi({ vi: 'Đang mở nội dung…', en: 'Loading content…' }, 'p', 'muted')
      ]);
      mainEl.appendChild(box);
      promise.then(function (ok) {
        var curP = KL.store.active();
        if (!KL.loader.isCurrent(token)) return;
        if (profileId && (!curP || curP.id !== profileId)) return;
        if (ok) app.route();
        else KL.loader.errorCard(mainEl, function () { app.route(); });
      });
    }
    function neededCoursesForToday(rObj, prof) {
      if (!KL.today) return [];
      if (rObj.a === 'skill' && rObj.b) {
        var sk = KL.today.skill && KL.today.skill(rObj.b);
        return sk && sk.course ? [sk.course] : [];
      }
      if (rObj.a === 'where' || rObj.a === 'mix') {
        var c = rObj.b || (prof && KL.today.courseOf ? KL.today.courseOf(prof) : null);
        return c ? [c] : [];
      }
      return [];
    }
    function neededLessonsForToday(rObj, prof) {
      if (!KL.today) return [];
      var ids = [], add = function (id) { if (id && KL.nodes && KL.nodes[id] && !KL.lessons[id] && ids.indexOf(id) < 0) ids.push(id); };
      if (rObj.a === 'skill' && rObj.b) {
        var sk = KL.today.skill && KL.today.skill(rObj.b);
        if (sk) add(sk.lesson);
      } else if (rObj.a === 'where') {
        var wc = rObj.b || (prof && KL.today.courseOf ? KL.today.courseOf(prof) : null);
        (wc && KL.today.placementPlan ? KL.today.placementPlan(wc) : []).forEach(function (x) {
          add(x.lesson);
        });
      } else if (rObj.a === 'variant') {
        var vc = rObj.b || (prof && KL.today.courseOf ? KL.today.courseOf(prof) : null);
        var vf = prof && vc ? KL.today.dueFollowup(prof, null, vc) : null;
        if (vf) add(vf.lesson);
      } else if (rObj.a === 'mix') {
        var mc = rObj.b || (prof && KL.today.courseOf ? KL.today.courseOf(prof) : null);
        (KL.today.SKILLS || []).forEach(function (s) { if (s.course === mc) add(s.lesson); });
      }
      return ids;
    }
    function missingLessonIdsFromExam(exam) {
      if (!exam || !exam.groups) return [];
      var ids = [];
      if (typeof exam.groups === 'function') {   // built from lesson questions on demand: the exam lists its lessons
        (exam.lessons || []).forEach(function (id) { if (KL.nodes && KL.nodes[id] && !KL.lessons[id] && ids.indexOf(id) < 0) ids.push(id); });
        return ids;
      }
      exam.groups.forEach(function (g) {
        (g.items || []).forEach(function (it) {
          if (it && it.lesson && KL.nodes && KL.nodes[it.lesson] && !KL.lessons[it.lesson] && ids.indexOf(it.lesson) < 0) {
            ids.push(it.lesson);
          }
        });
      });
      return ids;
    }
    function missingMistakeJobs(prof, extraId) {
      if (!prof || !KL.loader) return [];
      var jobs = [], seen = {};
      var addTarget = function (lid) {
        if (!lid || seen[lid]) return;
        if (lid.indexOf('exam:') === 0) {
          var eid = lid.slice(5);
          if (KL.mockExams && KL.mockExams.isLoaded && !KL.mockExams.isLoaded(eid) && KL.mockExams.get(eid)) {
            seen[lid] = true;
            jobs.push(KL.loader.ensureExam(eid));
          }
        } else if (lid.indexOf('luyen-') === 0) {
          if (KL.drills && KL.drills.isLoaded && !KL.drills.isLoaded(lid)) {
            seen[lid] = true;
            jobs.push(KL.loader.ensureDrillSet(lid));
          }
        } else if (KL.nodes && KL.nodes[lid] && !KL.lessons[lid]) {
          seen[lid] = true;
          jobs.push(KL.loader.ensureLesson(lid));
        }
      };
      (prof.mistakes || []).forEach(function (m) { if (m && m.lesson) addTarget(m.lesson); });
      if (extraId) addTarget(extraId);
      return jobs;
    }
    function parentJobs() {
      if (!KL.loader) return [];
      var ids = [];
      KL.store.profiles().forEach(function (prof) {
        (prof.mistakes || []).forEach(function (m) { if (m && m.lesson && !m.fast) ids.push(m.lesson); });
        Object.keys(prof.lessons || {}).forEach(function (lid) {
          var ans = (prof.lessons[lid] && prof.lessons[lid].answers) || {};
          if (Object.keys(ans).some(function (q) { return ans[q] && ans[q].open; })) ids.push(lid);
        });
      });
      return ids.filter(function (id, i) { return KL.nodes && KL.nodes[id] && !KL.lessons[id] && ids.indexOf(id) === i; }).map(KL.loader.ensureLesson);
    }
    var activeId = p ? p.id : null;

    try {
      if (r.name === '') KL.views.profiles(main);
      else if (r.name === 'home') KL.views.home(main);
      else if (r.name === 'semester-review') {
        if (r.a && r.a.indexOf('luyen-') === 0 && KL.drills && KL.drills.isLoaded && !KL.drills.isLoaded(r.a) && KL.semesterExams && KL.semesterExams[r.a] && KL.loader) {
          awaitRouteLoad(main, 'drill', KL.loader.ensureDrillSet(r.a), activeId);
          return;
        }
        var srEx = KL.semesterReview && KL.semesterReview.examFor ? KL.semesterReview.examFor(r.a) : null;
        var srMiss = missingLessonIdsFromExam(srEx);
        if (srMiss.length && KL.loader) {
          awaitRouteLoad(main, 'semester-review', KL.loader.ensureLessons(srMiss).then(function (rs) { return rs.failed.length === 0; }), activeId);
          return;
        }
        KL.views.semesterReview(main, r.a);
      }
      else if (r.name === 'mock' && r.a) {
        if (KL.mockExams && KL.mockExams.isLoaded && !KL.mockExams.isLoaded(r.a) && KL.mockExams.get(r.a) && KL.loader) {
          awaitRouteLoad(main, 'mock', KL.loader.ensureExam(r.a).then(function (ok) {
            if (!ok) return false;
            var miss = missingLessonIdsFromExam(KL.mockExams.get(r.a));
            return miss.length ? KL.loader.ensureLessons(miss).then(function (rs) { return rs.failed.length === 0; }) : true;
          }), activeId);
          return;
        }
        var mkMiss = missingLessonIdsFromExam(KL.mockExams && KL.mockExams.get(r.a));
        if (mkMiss.length && KL.loader) {
          awaitRouteLoad(main, 'mock', KL.loader.ensureLessons(mkMiss).then(function (rs) { return rs.failed.length === 0; }), activeId);
          return;
        }
        KL.views.mockExam(main, { id: r.a, review: r.b });
      }
      else if (r.name === 'map') KL.views.map(main, { all: r.a === 'all', focus: r.b, mode: r.a, topic:r.topic });
      else if (r.name === 'review') {
        var dueIds = [];
        if (p && KL.srs && KL.loader) {
          KL.srs.due(p).forEach(function (gid) {
            var lid = gid.split(':')[0];
            if (lid && KL.nodes && KL.nodes[lid] && !KL.lessons[lid] && dueIds.indexOf(lid) < 0) dueIds.push(lid);
          });
        }
        if (dueIds.length) {
          awaitRouteLoad(main, 'review', KL.loader.ensureLessons(dueIds).then(function (rs) { return rs.failed.length === 0; }), activeId);
          return;
        }
        KL.views.review(main, { course: r.a });
      }
      else if (r.name === 'subject' && r.a) KL.views.subject(main, { id: r.a });
      else if (r.name === 'parent') {
        // The report quotes the questions each child missed and their own-words answers. Offline it still opens, without those texts.
        var pJobs = app._parentTried ? [] : parentJobs();
        app._parentTried = false;
        if (pJobs.length) {
          awaitRouteLoad(main, 'parent', Promise.all(pJobs).then(function () { app._parentTried = true; return true; }), activeId);
          return;
        }
        KL.views.parent(main);
      }
      else if (r.name === 'mistakes') {
        var mJobs = missingMistakeJobs(p);
        if (mJobs.length) {
          awaitRouteLoad(main, 'mistakes', Promise.all(mJobs).then(function (rs) { return rs.every(Boolean); }), activeId);
          return;
        }
        KL.views.mistakes(main, { course: r.a });
      }
      else if (r.name === 'arena' || r.name === 'badges') KL.views.arena(main);
      else if (r.name === 'drill' && r.a) {
        var dJobs = missingMistakeJobs(p, r.a);
        if (dJobs.length) {
          awaitRouteLoad(main, 'drill', Promise.all(dJobs).then(function (rs) { return rs.every(Boolean); }), activeId);
          return;
        }
        KL.views.drill(main, { id: r.a });
      }
      else if (r.name === 'today' && KL.views.todayRoute) {
        var needC = neededCoursesForToday(r, p).filter(function (c) { return KL.drills && KL.drills.isCourseLoaded && !KL.drills.isCourseLoaded(c); });
        var needL = neededLessonsForToday(r, p);
        if ((needC.length || needL.length) && KL.loader) {
          var tJobs = needC.map(KL.loader.ensureCourseDrills);
          if (needL.length) tJobs.push(KL.loader.ensureLessons(needL).then(function (rs) { return rs.failed.length === 0; }));
          awaitRouteLoad(main, 'today', Promise.all(tJobs).then(function (rs) { return rs.every(Boolean); }), activeId);
          return;
        }
        KL.views.todayRoute(main, r.a, r.b);
      }
      else if (r.name === 'today' && r.a === 'variant' && KL.views.todayVariant) KL.views.todayVariant(main);
      else if (r.name === 'lesson' && r.a) {
        if (KL.nodes && KL.nodes[r.a] && !KL.lessons[r.a] && KL.loader) {
          awaitRouteLoad(main, 'lesson', KL.loader.ensureLesson(r.a), activeId);
          return;
        }
        KL.views.lesson(main, { id: r.a, step: r.b });
      }
      else if (r.name === 'explore' && r.a && KL.views.explore) {
        if (!(KL.labs && KL.labs.get(r.a)) && KL.nodes && KL.nodes[r.a] && !KL.lessons[r.a] && KL.loader) {
          awaitRouteLoad(main, 'explore', KL.loader.ensureLesson(r.a), activeId);
          return;
        }
        KL.views.explore(main, r.a);
      }
      else main.appendChild(bi(t('notFound'), 'p'));
    } catch (e) {
      KL.warn('View error: ' + (e && e.message));
      if (root.console) root.console.error(e);
      main.appendChild(h('div.fb.fb-no', null, h('p', { text: 'Lỗi hiển thị / Display error: ' + (e && e.message) })));
    }
    if (KL.focus) KL.focus.afterRoute(main, r);   // touch screens: an open lesson, today page or test shows only that work
    root.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  };

  app.boot = function () {
    return KL.family.init().then(app.start);
  };
  app.start = function () {
    KL.family.hook();
    if (KL.htg2) KL.htg2.wrapHeader();   // Hiểu Tận Gốc 2.0: "Thử lại" tab label (js/htg2-home.js)
    KL.store.load();
    I.setMode(KL.store.state.settings.lang);
    return app.loadLessons().then(function () {
      return KL.goldSync.onOpen();
    }).then(function () {
      root.addEventListener('hashchange', app.route);
      if (!KL.store.active() && parseHash().name !== '') root.location.hash = '#/';
      app.route();
      doc.documentElement.setAttribute('data-ready', '1');
    });
  };

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', app.boot); else app.boot();
})(window);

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
    var jobs = [];
    KL.nodeOrder.forEach(function (id) {
      jobs.push(loadScript('lessons/' + id + '/widgets.js'));
      jobs.push(loadScript('lessons/' + id + '/lesson.js'));
    });
    // Monthly mock exams load after the lessons they may borrow questions from (js/mock-exams.js).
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
    try {
      if (r.name === '') KL.views.profiles(main);
      else if (r.name === 'home') KL.views.home(main);
      else if (r.name === 'semester-review') KL.views.semesterReview(main, r.a);
      else if (r.name === 'mock' && r.a) KL.views.mockExam(main, { id: r.a, review: r.b });
      else if (r.name === 'map') KL.views.map(main, { all: r.a === 'all', focus: r.b, mode: r.a, topic:r.topic });
      else if (r.name === 'review') KL.views.review(main, { course: r.a });
      else if (r.name === 'subject' && r.a) KL.views.subject(main, { id: r.a });
      else if (r.name === 'parent') KL.views.parent(main);
      else if (r.name === 'mistakes') KL.views.mistakes(main, { course: r.a });
      else if (r.name === 'arena' || r.name === 'badges') KL.views.arena(main);
      else if (r.name === 'drill' && r.a) KL.views.drill(main, { id: r.a });
      else if (r.name === 'today' && KL.views.todayRoute) KL.views.todayRoute(main, r.a, r.b);
      else if (r.name === 'today' && r.a === 'variant' && KL.views.todayVariant) KL.views.todayVariant(main);
      else if (r.name === 'lesson' && r.a) KL.views.lesson(main, { id: r.a, step: r.b });
      else if (r.name === 'explore' && r.a && KL.views.explore) KL.views.explore(main, r.a);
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

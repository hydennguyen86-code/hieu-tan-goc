/* How a lesson works on touch screens (iPad, iPhone), by default, with no switch: once a child opens a lesson, the screen shows that lesson only.
 *  - The app header, subject bar and step dots are hidden or inert; the home button becomes "Exit", which asks first.
 *  - Questions in Practice and Apply come one per screen with "Next question" (lesson-view.js asks KL.focus.paged()).
 *  - Leaving the lesson any other way (swipe back, a link to another lesson, a video that opens a new tab) asks first.
 *  - CSS (css/focus.css) stops pull-to-refresh, double-tap zoom and long-press menus while the lesson is open.
 * Always on where the main pointer is a finger; desktops with a mouse keep the page as it was. There is no setting for children
 * or parents. localStorage 'kl-focus' = 'on' | 'off' exists only so tests and screenshots can force one layout.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var doc = root.document, ui = KL.ui, h = ui.h, bi = ui.bi, I = KL.i18n;
  var KEY = 'kl-focus';
  var state = { lessonId: null, hash: null, pass: false, dialog: null };

  var B = function (vi, en) { return { vi: vi, en: en }; };
  var TXT = {
    exit: B('Thoát', 'Exit'),
    askTitle: B('Con muốn dừng bài này?', 'Stop this lesson?'),
    askBody: B('Những gì con đã làm được lưu lại. Lần sau con học tiếp từ đây.', 'Your work is saved. Next time you carry on from here.'),
    stay: B('Học tiếp', 'Keep learning'),
    leave: B('Thoát bài', 'Leave the lesson'),
    outTitle: B('Mở một trang bên ngoài?', 'Open a page outside the app?'),
    outBody: B('Trang này mở ở thẻ mới. Xem xong con quay lại đây học tiếp nhé.', 'It opens in a new tab. Come back here when you are done.'),
    open: B('Mở trang', 'Open it')
  };

  function pref() { try { return root.localStorage.getItem(KEY) || 'auto'; } catch (e) { return 'auto'; } }
  function touchDevice() {
    var mm = root.matchMedia;
    return !!(mm && (mm('(hover: none) and (pointer: coarse)').matches || mm('(any-pointer: coarse) and (max-width: 1100px)').matches));
  }
  function enabled() { var v = pref(); return v === 'on' || (v !== 'off' && touchDevice()); }

  function lessonHash(hash) {
    var m = /^#\/lesson\/([^/]+)/.exec(hash || '');
    return m ? decodeURIComponent(m[1]) : null;
  }

  function setOn(id) {
    state.lessonId = id; state.hash = root.location.hash;
    doc.documentElement.setAttribute('data-focus', 'lesson');
  }
  function setOff() {
    state.lessonId = null; state.hash = null;
    doc.documentElement.removeAttribute('data-focus');
    closeDialog();
  }

  /** A small modal with two answers. The safe answer (stay) is the big one and has the focus. */
  function ask(txt, onYes) {
    closeDialog();
    var back = doc.activeElement;
    var stay = ui.button(TXT.stay, { kind: 'primary', act: 'focus-stay', onClick: function () { closeDialog(); if (back && back.focus) back.focus({ preventScroll: true }); } });
    var go = ui.button(txt.yes, { kind: 'ghost', act: 'focus-leave', onClick: function () { closeDialog(); onYes(); } });
    var box = h('div.focus-dialog', { role: 'alertdialog', 'aria-modal': 'true', 'aria-labelledby': 'focus-ask-title', 'data-view': 'focus-ask' }, [
      h('div.focus-dialog-card', null, [h('div#focus-ask-title', null, bi(txt.title, 'h2')), bi(txt.body, 'p'), h('div.focus-dialog-actions', null, [stay, go])])
    ]);
    box.addEventListener('click', function (e) { if (e.target === box) stay.click(); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); stay.click(); }
      if (e.key === 'Tab') { e.preventDefault(); (doc.activeElement === stay ? go : stay).focus(); }
    });
    doc.body.appendChild(box);
    state.dialog = box;
    stay.focus();
  }
  function closeDialog() { if (state.dialog) { state.dialog.remove(); state.dialog = null; } }

  function leave(to) {
    state.pass = true;
    if (root.location.hash === to) { state.pass = false; KL.app.route(); } else root.location.hash = to;
  }
  function askExit(to) { ask({ title: TXT.askTitle, body: TXT.askBody, yes: TXT.leave }, function () { leave(to || '#/home'); }); }

  /** Called first by app.route(). True = the move left the open lesson without asking: put the lesson back and ask. */
  function blockRoute() {
    var to = root.location.hash;
    if (state.pass || !state.lessonId || lessonHash(to) === state.lessonId) {   // asked already, not in a lesson, or another step of it
      state.pass = false; setOff(); return false;                   // the lesson view turns focus back on for a step screen
    }
    var target = to || '#/home';
    if (root.history && root.history.pushState) root.history.pushState(null, '', state.hash);   // the screen did not change: the address follows it again
    askExit(target);
    return true;
  }

  // Links that leave the app (videos, PhET in a new tab) ask first; a tap on an in-app link is caught by blockRoute.
  doc.addEventListener('click', function (e) {
    if (!state.lessonId || e.defaultPrevented) return;
    var a = e.target && e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) === '#') return;
    e.preventDefault();
    ask({ title: TXT.outTitle, body: TXT.outBody, yes: TXT.open }, function () { root.open(a.href, '_blank', 'noopener,noreferrer'); });
  }, true);

  /** The lesson's title bar: "Exit" instead of the home link, so one stray tap never leaves the lesson. */
  function decorate(main, id) {
    var bar = main.querySelector('.lesson-titlebar');
    var home = bar && bar.querySelector(':scope > a.icon-btn');
    if (home) {
      var exit = h('button.btn.focus-exit', { type: 'button', 'data-act': 'focus-exit', 'aria-label': I.plain(TXT.exit) }, [ui.icon('cross', 20), bi(TXT.exit, 'span', 'focus-exit-text')]);
      exit.addEventListener('click', function () { askExit('#/home'); });
      home.replaceWith(exit);
    }
    main.querySelectorAll('.stepper a').forEach(function (a) { a.setAttribute('tabindex', '-1'); a.setAttribute('aria-disabled', 'true'); });
    void id;
  }

  var showLesson = KL.views.lesson;
  KL.views.lesson = function (main, params) {
    showLesson.apply(KL.views, arguments);
    // Only a step screen is a focus screen: "locked", "coming soon" and the "done" page keep the normal app.
    if (!enabled() || !main.querySelector('.step-body') || lessonHash(root.location.hash) !== params.id) return;
    setOn(params.id);
    decorate(main, params.id);
  };

  KL.focus = {
    enabled: enabled,
    /** Lesson steps show one question per screen when focus mode is on (grades 1–2 always do). */
    paged: function () { return enabled(); },
    active: function () { return !!state.lessonId; },
    setPref: function (v) { try { if (v === 'auto') root.localStorage.removeItem(KEY); else root.localStorage.setItem(KEY, v); } catch (e) { /* private mode */ } },
    pref: pref,
    blockRoute: blockRoute,
    reset: setOff,
    askExit: askExit
  };
})(window);

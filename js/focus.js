/* How learning screens work on touch screens (iPad, iPhone), by default, with no switch. Once a child opens a lesson,
 * a "What to do today?" question page, a mock test, a mistakes drill or a semester practice test, the screen shows that work only:
 *  - The app header and subject bar are hidden; the back/home link becomes "Exit", which asks first.
 *  - One question per screen. Lessons do it themselves (lesson-view.js asks KL.focus.paged()); the today pages, the
 *    tests and the mistakes drill get a pager here: "Next question" / "Previous question" under the question on screen.
 *  - Leaving any other way (swipe back, a link to another page, a video that opens a new tab) asks first.
 *  - CSS (css/focus.css) stops pull-to-refresh, double-tap zoom and long-press menus there.
 * Once the work is finished (the lesson's last page, the skill/mix/variant result, a test's score, the drill's "done" card), the normal app is back.
 * Always on where the main pointer is a finger; desktops with a mouse keep the pages as they were. There is no setting for children
 * or parents. localStorage 'kl-focus' = 'on' | 'off' exists only so tests and screenshots can force one layout.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var doc = root.document, ui = KL.ui, h = ui.h, bi = ui.bi, I = KL.i18n;
  var KEY = 'kl-focus';
  // stay(hash): true when moving there keeps the child inside the open work. watch: the observer of the open screen.
  var state = { on: false, stay: null, hash: null, pass: false, dialog: null, watch: null, pager: null };

  var B = function (vi, en) { return { vi: vi, en: en }; };
  var TXT = {
    exit: B('Thoát', 'Exit'),
    askTitle: B('Con muốn dừng ở đây?', 'Stop here?'),
    askBody: B('Những gì con đã làm được lưu lại. Lần sau con làm tiếp từ đây.', 'Your work is saved. Next time you carry on from here.'),
    stay: B('Học tiếp', 'Keep going'),
    leave: B('Thoát', 'Leave'),
    outTitle: B('Mở một trang bên ngoài?', 'Open a page outside the app?'),
    outBody: B('Trang này mở ở thẻ mới. Xem xong con quay lại đây học tiếp nhé.', 'It opens in a new tab. Come back here when you are done.'),
    open: B('Mở trang', 'Open it'),
    next: B('Câu tiếp', 'Next question'),
    prev: B('Câu trước', 'Previous question')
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

  function setOn(stay) {
    state.on = true; state.stay = stay; state.hash = root.location.hash;
    doc.documentElement.setAttribute('data-focus', 'lesson');
  }
  function setOff() {
    state.on = false; state.stay = null; state.hash = null;
    doc.documentElement.removeAttribute('data-focus');
    closeDialog();
  }
  function reset() {
    setOff();
    if (state.watch) { state.watch.disconnect(); state.watch = null; }
    if (state.pager) { state.pager.stop(); state.pager = null; }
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

  /** Called first by app.route(). True = the move left the open work without asking: put the screen back and ask. */
  function blockRoute() {
    var to = root.location.hash;
    if (state.pass || !state.on || state.stay(to)) { state.pass = false; reset(); return false; }   // the new screen turns itself on again
    if (root.history && root.history.pushState) root.history.pushState(null, '', state.hash);   // the screen did not change: the address follows it again
    askExit(to || '#/home');
    return true;
  }

  // Links that leave the app (videos, PhET in a new tab) ask first; a tap on an in-app link is caught by blockRoute.
  doc.addEventListener('click', function (e) {
    if (!state.on || e.defaultPrevented) return;
    var a = e.target && e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) === '#') return;
    e.preventDefault();
    ask({ title: TXT.outTitle, body: TXT.outBody, yes: TXT.open }, function () { root.open(a.href, '_blank', 'noopener,noreferrer'); });
  }, true);

  /** "Exit" instead of the back/home link, so one stray tap never leaves the work. */
  function exitButton(to) {
    var exit = h('button.btn.focus-exit', { type: 'button', 'data-act': 'focus-exit', 'aria-label': I.plain(TXT.exit) }, [ui.icon('cross', 20), bi(TXT.exit, 'span', 'focus-exit-text')]);
    exit.addEventListener('click', function () { askExit(to); });
    return exit;
  }
  function swapBack(link) {
    if (!link || link.getAttribute('data-focus-swapped')) return;
    var to = link.getAttribute('href') || '#/home';
    var holder = h('span.focus-back-holder', { hidden: true });   // the link stays in the page (hidden) and comes back when the work is done
    link.setAttribute('data-focus-swapped', '1');
    link.replaceWith(holder);
    holder.appendChild(link);
    holder.parentNode.insertBefore(exitButton(to), holder);
  }
  function restoreBack(main) {
    main.querySelectorAll('.focus-exit').forEach(function (b) { b.remove(); });
    main.querySelectorAll('.focus-back-holder').forEach(function (holder) {
      var link = holder.firstChild;
      if (link) { link.removeAttribute('data-focus-swapped'); holder.replaceWith(link); } else holder.remove();
    });
  }

  /** One question per screen for pages built as a list (today pages, mock test).
   *  opts.items(): the question blocks in order; opts.ready(el): "Next" may be pressed; opts.start(items): first index;
   *  opts.groups: hide a group (a test part) that has no question on screen; opts.tail: shown only on the last question (Submit). */
  function pager(host, opts) {
    var items = opts.items(), k = 0, stopped = false;
    if (items.length < 2) return { stop: function () {}, show: function () {} };
    var count = h('span.focus-pager-count', { 'aria-live': 'polite' });
    var prev = ui.button(TXT.prev, { kind: 'ghost', icon: 'prev', act: 'q-prev', onClick: function () { show(k - 1, true); } });
    var next = ui.button(TXT.next, { kind: 'primary', icon: 'next', act: 'q-next', onClick: function () { show(k + 1, true); } });
    var bar = h('div.focus-pager', { 'data-role': 'focus-pager' }, [prev, count, next]);
    function paint() {
      if (stopped) return;
      prev.hidden = k === 0;
      next.hidden = k >= items.length - 1 || !(opts.ready ? opts.ready(items[k]) : true);
      count.textContent = opts.count ? opts.count(k, items.length) : (k + 1) + '/' + items.length;
      var tail = k >= items.length - 1 || (opts.tailAlways && opts.tailAlways());
      if (opts.tail) opts.tail().forEach(function (el) { el.hidden = !tail; });
    }
    function show(i, scroll) {
      k = Math.max(0, Math.min(items.length - 1, i));
      items.forEach(function (el, j) { el.hidden = j !== k; });
      if (opts.groups) opts.groups().forEach(function (g) { g.hidden = !g.contains(items[k]); });
      items[k].after(bar);
      paint();
      if (scroll) root.scrollTo(0, 0);
    }
    var mo = new root.MutationObserver(paint);
    items.forEach(function (el) { mo.observe(el, { subtree: true, attributes: true, childList: true, attributeFilter: ['data-done', 'class', 'checked', 'hidden'] }); });
    host.addEventListener('change', paint);
    show(opts.start ? opts.start(items) : 0, false);
    return {
      show: show,
      stop: function () {
        if (stopped) return;
        stopped = true; mo.disconnect(); host.removeEventListener('change', paint);
        items.forEach(function (el) { el.hidden = false; });
        if (opts.groups) opts.groups().forEach(function (g) { g.hidden = false; });
        if (opts.tail) opts.tail().forEach(function (el) { el.hidden = false; });
        bar.remove();
      }
    };
  }

  /* ---------- which screens ---------- */
  var qDone = function (el) { var q = el.querySelector('.question'); return !q || q.getAttribute('data-done') === '1'; };
  var qTried = function (el) { var q = el.querySelector('.question'); if (!q || q.getAttribute('data-done') === '1') return true; var f = q.querySelector('.q-feedback'); return !!(f && f.firstChild); };
  var cardDone = function (el) { return !el.matches('[data-card]') || (!!el.querySelector('.flashcard.fc-open') && !el.querySelector('.rating')); };
  var firstOpen = function (ready) { return function (items) { for (var i = 0; i < items.length; i++) if (!ready(items[i])) return i; return items.length - 1; }; };

  /** r: the route ({ name, a, b }). Returns { stay(hash), active(main), setup(main) -> pager|null } for a screen that works this way, or null. */
  function screenFor(r) {
    if (r.name === 'lesson' && r.a) {
      var id = r.a;
      return {
        stay: function (hash) { return lessonHash(hash) === id; },
        active: function (main) { return !!main.querySelector('.step-body'); },   // not "locked", "coming soon" or the "done" page
        setup: function (main) {
          swapBack(main.querySelector('.lesson-titlebar > a.icon-btn'));
          main.querySelectorAll('.stepper a').forEach(function (a) { a.setAttribute('tabindex', '-1'); a.setAttribute('aria-disabled', 'true'); });
          return null;
        }
      };
    }
    if (r.name === 'today' && /^(skill|mix|where|variant)$/.test(r.a || '')) {
      var here = root.location.hash, kind = r.a;
      var done = { skill: '[data-skill-done]', mix: '[data-mix-done]', where: '[data-where-done]', variant: '[data-variant-done]' }[kind];
      return {
        stay: function (hash) { return hash === here; },
        active: function (main) { return !!main.querySelector('.today-path .question, [data-view="today-variant"] .question') && !main.querySelector(done); },
        setup: function (main) {
          swapBack(main.querySelector('.lesson-titlebar > a.icon-btn'));
          if (kind !== 'skill' && kind !== 'mix') return null;   // "where" asks one question at a time already; "variant" is one question
          var page = main.querySelector('.today-path'), ready = kind === 'skill' ? qDone : qTried;
          return pager(page, { items: function () { return Array.prototype.filter.call(page.children, function (el) { return el.classList.contains('q-wrap'); }); }, ready: ready, start: firstOpen(ready) });
        }
      };
    }
    if (r.name === 'mock' && r.a && !r.b) {
      var mockHash = root.location.hash;
      return {
        stay: function (hash) { return hash === mockHash; },
        active: function (main) { return !!main.querySelector('[data-view="mock-exam"] [data-act="mock-submit"]'); },   // the test in progress (not the intro, not the score)
        setup: function (main) {
          var page = main.querySelector('[data-view="mock-exam"]'), form = page.querySelector('form');
          swapBack(page.querySelector('.page-banner-actions a'));
          var items = function () { return Array.prototype.slice.call(form.querySelectorAll('.semester-question')); };
          var answered = function (el) { return !el.matches('fieldset') || el.classList.contains('mock-answered'); };
          var pg = pager(form, {
            items: items,
            groups: function () { return Array.prototype.slice.call(form.querySelectorAll('.semester-part')); },
            tail: function () { return Array.prototype.slice.call(form.querySelectorAll('[data-act="mock-submit"]')); },
            tailAlways: function () { return !!form.querySelector('.mock-warn'); },   // warned once: "Submit" again is one tap away
            start: function (list) { for (var i = 0; i < list.length; i++) if (!answered(list[i])) return i; return 0; }
          });
          // "N questions are unanswered": the first of them comes on screen (its radio button gets the focus)
          var seen = null;
          var mo = new root.MutationObserver(function () {
            var warn = form.querySelector('.mock-warn');
            if (!warn || warn === seen) return;
            seen = warn;
            var list = items();
            for (var i = 0; i < list.length; i++) if (!answered(list[i])) { pg.show(i, true); break; }
          });
          mo.observe(form, { subtree: true, childList: true });
          return { stop: function () { mo.disconnect(); pg.stop(); } };
        }
      };
    }
    if (r.name === 'drill' && r.a) {   // "Lỗi hay sai": the questions and cards of one lesson that went wrong (js/insight-views.js)
      var drillHash = root.location.hash;
      var drillReady = function (el) { return el.matches('[data-card]') ? cardDone(el) : qDone(el); };
      return {
        stay: function (hash) { return hash === drillHash; },
        active: function (main) { return !!main.querySelector('[data-view="drill"] .q-wrap, [data-view="drill"] [data-card]') && !main.querySelector('[data-drill-done]'); },
        setup: function (main) {
          var page = main.querySelector('[data-view="drill"]');
          swapBack(page.querySelector('.lesson-titlebar > a.icon-btn'));
          return pager(page, { items: function () { return Array.prototype.filter.call(page.children, function (el) { return el.matches('.q-wrap, [data-card]'); }); }, ready: drillReady, start: firstOpen(drillReady) });
        }
      };
    }
    if (r.name === 'semester-review') {   // semester practice and skill drill sets (js/semester-review.js): no start screen, optional parts
      var semHash = root.location.hash;
      return {
        stay: function (hash) { return hash === semHash; },
        active: function (main) { var b = main.querySelector('[data-view="semester-review"] [data-act="semester-submit"]'); return !!b && !b.disabled; },
        setup: function (main) {
          var page = main.querySelector('[data-view="semester-review"]'), form = page.querySelector('form');
          var intro = page.querySelector('.semester-intro'), status = form.querySelector('[role="status"]');
          swapBack(page.querySelector('.page-banner-actions a'));
          var toggles = function () { return Array.prototype.slice.call(page.querySelectorAll('[data-act="semester-optional"]')); };
          var parts = function () { return Array.prototype.slice.call(form.querySelectorAll('.semester-part')); };
          var off = function (part) {   // an optional part the child did not pick stays hidden
            var i = parts().indexOf(part), t = toggles().filter(function (x) { return x.getAttribute('data-part') === String(i); })[0];
            return !!t && !t.checked;
          };
          var items = function () {   // the intro (with the optional parts to tick) is a page of its own before question 1
            return (intro ? [intro] : []).concat(Array.prototype.slice.call(form.querySelectorAll('.semester-question, .semester-game')).filter(function (el) {
              var part = el.closest('.semester-part'); return !part || !off(part);
            }));
          };
          var answered = function (el) { return !el.matches('fieldset') || !!el.querySelector('input:checked'); };
          var pg = null;
          function start(at) {
            pg = pager(form, {
              items: items,
              groups: function () { var w = form.querySelector('[data-written]'); return parts().concat(w ? [w.parentNode] : []); },   // the written part has its own heading
              tail: function () { return Array.prototype.slice.call(form.querySelectorAll('[data-act="semester-submit"]')); },
              tailAlways: function () { return !!(status && status.firstChild); },   // "N unanswered" said once: Submit stays one tap away
              start: function (list) { return at == null ? 0 : Math.min(at, list.length - 1); },
              count: intro ? function (k, n) { return k ? k + '/' + (n - 1) : ''; } : null
            });
          }
          function stopPager() {
            if (!pg) return;
            pg.stop(); pg = null;
            parts().forEach(function (part) { part.hidden = off(part); });
            var w = form.querySelector('[data-written]'); if (w) w.parentNode.hidden = false;
          }
          start(null);
          // picking an optional part adds its questions: page again, from the intro where the box is
          function onToggle() { stopPager(); start(0); }
          toggles().forEach(function (t) { t.addEventListener('change', onToggle); });
          // "N questions are unanswered": the first of them comes on screen
          var seen = null;
          var mo = new root.MutationObserver(function () {
            var said = status && status.firstChild;
            if (!said || said === seen || !pg) return;
            seen = said;
            var list = items();
            for (var i = 0; i < list.length; i++) if (!answered(list[i])) { pg.show(i, true); var inp = list[i].querySelector('input'); if (inp) inp.focus({ preventScroll: true }); break; }
          });
          if (status) mo.observe(status, { childList: true });
          return { stop: function () { mo.disconnect(); toggles().forEach(function (t) { t.removeEventListener('change', onToggle); }); stopPager(); } };
        }
      };
    }
    return null;
  }

  /** Called by app.route() after a screen is drawn: while the work is open, the screen shows that work only. */
  function afterRoute(main, r) {
    reset();
    if (!enabled()) return;
    var s = screenFor(r);
    if (!s) return;
    function check() {
      var want = s.active(main);
      if (want && !state.on) {
        setOn(s.stay);
        state.pager = s.setup(main);
      } else if (!want && state.on) {   // finished: the result page has links and buttons of its own
        setOff();
        if (state.pager) { state.pager.stop(); state.pager = null; }
        restoreBack(main);
      }
    }
    check();
    if (r.name !== 'lesson') {   // today pages and the test change in place (start, next, finish)
      var queued = false;
      state.watch = new root.MutationObserver(function () { if (!queued) { queued = true; root.setTimeout(function () { queued = false; check(); }, 0); } });
      state.watch.observe(main, { childList: true, subtree: true });
    }
  }

  KL.focus = {
    enabled: enabled,
    /** Lesson steps show one question per screen on touch screens (grades 1–2 always do). */
    paged: function () { return enabled(); },
    active: function () { return state.on; },
    pref: pref,
    blockRoute: blockRoute,
    afterRoute: afterRoute,
    reset: reset,
    leave: leave,
    askExit: askExit
  };
})(window);

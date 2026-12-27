/* [AD · B3] Shared classic-script content loader (KL.loader).
 * - Works from file:// and HTTP using relative <script> paths (no fetch, no ES modules).
 * - Deduplicates concurrent loads, preserves dependency order (widgets.js before lesson.js),
 *   cleans up failed tags so retries work, guards rapid route changes with navigation tokens,
 *   and loads each lesson when a page needs it. ?load=eager or localStorage 'kl-load' = 'eager' loads everything at boot (way back).
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var doc = root.document;

  var loaded = {};      // src -> true once script executed
  var inFlight = {};    // src -> Promise<boolean>
  var navToken = 0;     // incremented on each navigation to prevent stale route renders
  var MODE_KEY = 'kl-load';

  /** 'lazy' (default since 2026-12-22) or 'eager'; the address wins over the saved choice. */
  function mode() {
    try {
      var search = (root.location && root.location.search) || '';
      var m = /[?&]load=(eager|lazy)\b/.exec(search);
      if (m) return m[1];
      var saved = root.localStorage && root.localStorage.getItem(MODE_KEY);
      if (saved === 'eager' || saved === 'lazy') return saved;
    } catch (e) { /* private mode or VM without location/storage */ }
    return loader.defaultMode;
  }

  /** Low-level script injector. Injectable via loader._inject for unit tests. */
  function defaultInject(src) {
    return new Promise(function (resolve) {
      if (!doc || !doc.head) { resolve(false); return; }
      var s = doc.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = function () { resolve(true); };
      s.onerror = function () {
        if (s.parentNode) s.parentNode.removeChild(s);
        if (KL.warn) KL.warn('Could not load ' + src);
        resolve(false);
      };
      doc.head.appendChild(s);
    });
  }

  function loadScript(src) {
    if (!src || typeof src !== 'string') return Promise.resolve(false);
    if (loaded[src]) return Promise.resolve(true);
    if (inFlight[src]) return inFlight[src];
    var p = Promise.resolve().then(function () {
      return (loader._inject || defaultInject)(src);
    }).then(function (ok) {
      delete inFlight[src];
      if (ok) loaded[src] = true;
      return !!ok;
    }, function () {
      delete inFlight[src];
      return false;
    });
    inFlight[src] = p;
    return p;
  }

  function cleanId(id) {
    return typeof id === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) ? id : null;
  }

  /** Ensure one lesson (widgets.js strictly before lesson.js). */
  function ensureLesson(id) {
    var safe = cleanId(id);
    if (!safe) return Promise.resolve(false);
    if (KL.lessons && KL.lessons[safe]) return Promise.resolve(true);
    var wSrc = 'lessons/' + safe + '/widgets.js';
    var lSrc = 'lessons/' + safe + '/lesson.js';
    return loadScript(wSrc).then(function (okW) {
      if (!okW) return false;
      return loadScript(lSrc);
    }).then(function (okL) {
      if (okL && (!KL.lessons || KL.lessons[safe])) return true;
      if (okL) { delete loaded[wSrc]; delete loaded[lSrc]; }   // the file came but is not the lesson (e.g. a sign-in page): "Thử lại" must fetch it again
      if (KL.offlinePack && KL.offlinePack.enabled && KL.offlinePack.enabled()) {
        return KL.offlinePack.loadCachedLesson(safe, { skipWidgets: !!loaded[wSrc] });
      }
      return false;
    });
  }

  /** Ensure a list of lessons in parallel (each lesson keeps its own widgets -> lesson order). */
  function ensureLessons(ids) {
    var unique = [];
    (ids || []).forEach(function (id) {
      var safe = cleanId(id);
      if (safe && unique.indexOf(safe) < 0) unique.push(safe);
    });
    return Promise.all(unique.map(function (id) {
      return ensureLesson(id).then(function (ok) { return { id: id, ok: ok }; });
    })).then(function (rows) {
      var okList = [], failList = [];
      rows.forEach(function (r) { (r.ok ? okList : failList).push(r.id); });
      return { ok: failList.length === 0, loaded: okList, failed: failList };
    });
  }

  function ensureExam(id) {
    var safe = cleanId(id);
    if (!safe) return Promise.resolve(false);
    if (KL.mockExams && KL.mockExams.isLoaded) {
      if (KL.mockExams.isLoaded(safe)) return Promise.resolve(true);
      return loadScript('exams/' + safe + '.js').then(function (ok) { return !!(ok && KL.mockExams.isLoaded(safe)); });
    }
    if (KL.mockExams && KL.mockExams.get && KL.mockExams.get(safe)) return Promise.resolve(true);
    return loadScript('exams/' + safe + '.js');
  }

  function ensureDrill(name) {
    var safe = cleanId(name);
    if (!safe) return Promise.resolve(false);
    return loadScript('drills/' + safe + '.js').then(function (ok) {
      if (ok && KL.drills && typeof KL.drills.syncGlobals === 'function') KL.drills.syncGlobals();
      return ok;
    });
  }

  function ensureCourseDrills(course) {
    var safe = cleanId(course);
    if (!safe || !KL.drills || typeof KL.drills.courseFiles !== 'function') return Promise.resolve(true);
    if (KL.drills.isCourseLoaded && KL.drills.isCourseLoaded(safe)) return Promise.resolve(true);
    var files = KL.drills.courseFiles(safe);
    if (!files || !files.length) return Promise.resolve(true);
    // Load sequentially so art files (tnxh3-hinh-1..4) and base drills run before dependents
    var p = Promise.resolve(true);
    files.forEach(function (f) {
      p = p.then(function (prevOk) {
        return loadScript('drills/' + f + '.js').then(function (ok) { return prevOk && ok; });
      });
    });
    return p.then(function (ok) {
      if (KL.drills && typeof KL.drills.syncGlobals === 'function') KL.drills.syncGlobals();
      return ok;
    });
  }

  function ensureDrillSet(id) {
    var ex = KL.semesterExams && KL.semesterExams[id];
    if (!ex) return Promise.resolve(false);
    if (KL.drills && KL.drills.isLoaded && KL.drills.isLoaded(id)) return Promise.resolve(true);
    return ex.course ? ensureCourseDrills(ex.course) : Promise.resolve(true);
  }

  function ensureLab(id) {
    var safe = cleanId(id);
    if (!safe) return Promise.resolve(false);
    if (KL.labs && KL.labs.isLoaded) {
      if (KL.labs.isLoaded(safe)) return Promise.resolve(true);
      var meta = KL.labs.get && KL.labs.get(safe);
      var file = (meta && meta.file) ? cleanId(meta.file) : safe;
      return loadScript('js/labs/' + file + '.js').then(function (ok) { return !!(ok && KL.labs.isLoaded(safe)); });
    }
    if (KL.labs && KL.labs.get && KL.labs.get(safe)) return Promise.resolve(true);
    return loadScript('js/labs/' + safe + '.js');
  }

  function synthesisGradeFor(idOrGrade) {
    if (idOrGrade == null || idOrGrade === '' || idOrGrade === 'all') return null;
    if (/^([1-9]|1[0-2])$/.test(String(idOrGrade))) return String(idOrGrade);
    var idx = KL.synthesisIndexData || [];
    for (var i = 0; i < idx.length; i++) {
      if (idx[i] && idx[i].id === idOrGrade) return String(idx[i].grade);
    }
    return null;
  }

  function registerLoadedSynthesis() {
    if (typeof KL.registerSynthesis === 'function' && Array.isArray(KL.synthesisContent) && KL.synthesisContent.length) {
      KL.registerSynthesis(KL.synthesisContent);
    }
  }

  function ensureSynthesis(idOrGrade) {
    if (Array.isArray(KL.synthesisContent) && KL.synthesisContent.length) {
      registerLoadedSynthesis();
      if (!idOrGrade || idOrGrade === 'all') {
        var idx = KL.synthesisIndexData || [];
        if (!idx.length || KL.synthesisContent.length >= idx.length) return Promise.resolve(true);
      } else {
        var hit = KL.synthesisContent.some(function (x) { return x && (x.id === idOrGrade || String(x.grade) === String(idOrGrade)); });
        if (hit) return Promise.resolve(true);
      }
    }
    var grade = synthesisGradeFor(idOrGrade);
    var src = grade ? 'js/synthesis/g' + grade + '.js' : 'js/synthesis-content.js';
    return loadScript(src).then(function (ok) {
      if (ok) registerLoadedSynthesis();
      return ok;
    });
  }

  function eagerRequested() {
    try {
      var search = (root.location && root.location.search) || '';
      if (/[?&]load=eager\b/.test(search)) return true;
      if (root.localStorage && root.localStorage.getItem(MODE_KEY) === 'eager') return true;
    } catch (e) {}
    return false;
  }

  function isLazyLessons() {
    return mode() === 'lazy';
  }

  function offlineRequested() {
    try {
      var search = (root.location && root.location.search) || '';
      if (/[?&]offline=0\b/.test(search)) return false;
      if (/[?&]offline=1\b/.test(search)) return true;
      if (root.localStorage && root.localStorage.getItem('kl-offline') === '1') return true;
    } catch (e) {}
    return false;
  }

  /** Boot loader:
   *  - ?load=eager / kl-load=eager: preloads everything (synthesis, labs, exams, drills, all lessons). The way back if lazy loading misbehaves.
   *  - Default ('lazy'): no lesson is loaded at boot; js/app.js loads what each page needs. Counts and filters read lessons/meta.js.
   *  - ?offline=1 / kl-offline=1 (D6.3 opt-in prototype): dynamically loads offline-versions.js + offline-pack.js ONLY when enabled (0 default requests).
   */
  function loadAll() {
    var jobs = [];
    if (offlineRequested()) {
      jobs.push(loadScript('lessons/offline-versions.js').then(function () {
        return loadScript('js/offline-pack.js');
      }));
    }
    if (eagerRequested()) {
      if (!(Array.isArray(KL.synthesisContent) && KL.synthesisContent.length)) {
        jobs.push(loadScript('js/synthesis-content.js').then(function (ok) {
          if (ok) registerLoadedSynthesis();
          return ok;
        }));
      }
      if (KL.labs && typeof KL.labs.metaList === 'function') {
        KL.labs.metaList().forEach(function (m) {
          if (m && m.id && !KL.labs.isLoaded(m.id)) jobs.push(ensureLab(m.id));
        });
      }
      if (KL.mockExams && Array.isArray(KL.mockExams.FILES)) {
        KL.mockExams.FILES.forEach(function (f) { jobs.push(ensureExam(f)); });
      }
      if (KL.drills && typeof KL.drills.courseFiles === 'function') {
        Object.keys(KL.drills.courseFiles()).forEach(function (c) { jobs.push(ensureCourseDrills(c)); });
      }
    }
    if (!isLazyLessons()) {
      (KL.nodeOrder || []).forEach(function (id) {
        jobs.push(loadScript('lessons/' + id + '/widgets.js'));
        jobs.push(loadScript('lessons/' + id + '/lesson.js'));
      });
    }
    return Promise.all(jobs);
  }

  function beginNav() { return ++navToken; }
  function isCurrent(token) { return token === navToken; }

  /** Child-friendly bilingual error card with a retry button. */
  function errorCard(main, onRetry) {
    if (!main || !KL.ui) return null;
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    var card = h('section.card.center-col', { 'data-view': 'load-error', role: 'alert' }, [
      ui.icon ? ui.icon('wifi', 36) : null,
      bi({ vi: 'Chưa mở được bài này.', en: 'Could not open this content yet.' }, 'h2'),
      bi({ vi: 'Con kiểm tra mạng hoặc thử tải lại nhé. Tiến độ cũ vẫn an toàn.', en: 'Check your connection and try again. Your saved progress is safe.' }, 'p', 'muted'),
      h('div.row.center', null, [
        ui.button({ vi: 'Thử lại', en: 'Try again' }, { kind: 'primary', icon: 'retry', act: 'loader-retry', onClick: function () { if (onRetry) onRetry(); } }),
        h('a.btn.btn-ghost', { href: '#/home' }, bi({ vi: 'Về trang chủ', en: 'Back home' }))
      ])
    ]);
    ui.clear(main);
    main.appendChild(card);
    return card;
  }

  function reset() { loaded = {}; inFlight = {}; navToken = 0; }

  var loader = KL.loader = {
    defaultMode: 'lazy',
    mode: mode,
    isLazyLessons: isLazyLessons,
    loadScript: loadScript,
    ensureLesson: ensureLesson,
    ensureLessons: ensureLessons,
    ensureExam: ensureExam,
    ensureDrill: ensureDrill,
    ensureCourseDrills: ensureCourseDrills,
    ensureDrillSet: ensureDrillSet,
    ensureLab: ensureLab,
    ensureSynthesis: ensureSynthesis,
    loadAll: loadAll,
    beginNav: beginNav,
    isCurrent: isCurrent,
    errorCard: errorCard,
    isLoaded: function (src) { return !!loaded[src]; },
    _inject: null,
    _reset: reset
  };
})(typeof window !== 'undefined' ? window : globalThis);

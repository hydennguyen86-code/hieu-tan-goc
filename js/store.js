/* [Fable] Persistence. One JSON document in localStorage under KL.store.KEY.
 * Every storage call is wrapped in try/catch; if storage is blocked we keep working in memory
 * and KL.store.persistent becomes false (the UI then asks the parent to export a backup).
 * Schema is documented in SPEC.md section 4.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var SCHEMA = 2;   // 2 adds profile.guard + profile.mistakes (v1 data is migrated in normalize, nothing is lost)
  var KEY = 'kl.v1';
  var LOG_MAX = 400;

  function nowIso() { return KL.now().toISOString(); }

  function newProfile(id, name, grade, avatar) {
    return { id: id, name: name, grade: grade, avatar: avatar, createdAt: nowIso(),
      unlockAll: false, lessons: {}, cards: {}, days: {}, log: [], guard: {}, mistakes: [], badges: {}, pending: {}, drill: {}, mock: {}, today: {} };
  }

  var DEFAULT_ROSTER = [{ id: 'p7', name: 'Kali', grade: 7, avatar: 'rocket' }, { id: 'p3', name: 'Soda', grade: 3, avatar: 'star' }];
  var LOCAL_ID = /^learner[0-9a-z]{12,32}$/;

  var OLD_NAMES = { 'Anh Hai': 1, 'Em Út': 1 };   // earlier default names: replaced by the current defaults

  function defaultState() {
    var profiles = {};
    (store.roster || DEFAULT_ROSTER).forEach(function (r) { profiles[r.id] = newProfile(r.id, r.name, r.grade, r.avatar || KL.gradeAvatar(r.grade)); });
    return {
      app: 'kid-learning', schema: SCHEMA, createdAt: nowIso(), updatedAt: nowIso(),
      settings: { lang: 'both', activeProfile: null, langBy: {}, soundBy: {} }, rivals: {},
      profiles: profiles
    };
  }

  function newLessonRec() {
    return { status: 'new', stepsDone: [], hook: null, tasks: {}, checks: {}, answers: {}, history: {},
      mission: false, runs: 0, score: null, best: null, passed: false, parentUnlocked: false,
      startedAt: null, completedAt: null, updatedAt: null };
  }

  /** Validate + repair an imported/loaded document. Throws Error with a readable message when unusable. */
  function normalize(data) {
    if (!data || typeof data !== 'object') throw new Error('not an object');
    if (data.app !== 'kid-learning') throw new Error('not a kid-learning backup');
    if (typeof data.schema !== 'number' || data.schema > SCHEMA) throw new Error('unsupported schema ' + data.schema);
    var base = defaultState();
    var out = { app: 'kid-learning', schema: SCHEMA,
      createdAt: data.createdAt || base.createdAt, updatedAt: data.updatedAt || base.updatedAt,
      settings: { lang: 'both', activeProfile: null, langBy: {}, soundBy: {} }, profiles: {} };
    var s = data.settings || {};
    if (['vi', 'both', 'en'].indexOf(s.lang) >= 0) out.settings.lang = s.lang;
    if (!data.profiles || typeof data.profiles !== 'object') throw new Error('missing profiles');
    if (!store.roster) Object.keys(data.profiles).forEach(function (pid) {
      var saved = data.profiles[pid];
      if (LOCAL_ID.test(pid) && saved && KL.isGrade(saved.grade) &&
          typeof saved.name === 'string' && saved.name.trim()) {
        base.profiles[pid] = newProfile(pid, saved.name.trim().slice(0, 24), saved.grade, KL.gradeAvatar(saved.grade));
      }
    });
    Object.keys(base.profiles).forEach(function (pid) {
      var src = data.profiles[pid], dst = base.profiles[pid];
      if (src && typeof src === 'object') {
        // Hosted family mode: names come from the server's PIN file. Offline: the stored name, unless it is an old default.
        if (!store.rosterNames && typeof src.name === 'string' && src.name.trim() && !OLD_NAMES[src.name.trim()]) dst.name = src.name.trim().slice(0, 24);
        if (typeof src.avatar === 'string') dst.avatar = src.avatar;
        dst.createdAt = src.createdAt || dst.createdAt;
        dst.unlockAll = !!src.unlockAll;
        ['lessons', 'cards', 'days'].forEach(function (k) {
          if (src[k] && typeof src[k] === 'object' && !Array.isArray(src[k])) dst[k] = src[k];
        });
        if (Array.isArray(src.log)) dst.log = src.log.slice(-LOG_MAX);
        ['pending', 'drill', 'mock', 'today'].forEach(function (k) { if (src[k] && typeof src[k] === 'object' && !Array.isArray(src[k])) dst[k] = src[k]; });
        if (src.badges && typeof src.badges === 'object' && !Array.isArray(src.badges)) dst.badges = src.badges;
        if (src.guard && typeof src.guard === 'object' && !Array.isArray(src.guard)) dst.guard = src.guard;
        if (Array.isArray(src.mistakes)) dst.mistakes = src.mistakes.filter(function (m) { return m && typeof m.lesson === 'string' && typeof m.q === 'string' && typeof m.t === 'string'; }).slice(-800);
        Object.keys(dst.lessons).forEach(function (lid) {
          var rec = dst.lessons[lid], fresh = newLessonRec();
          if (!rec || typeof rec !== 'object') { delete dst.lessons[lid]; return; }
          Object.keys(fresh).forEach(function (k) { if (rec[k] === undefined) rec[k] = fresh[k]; });
          if (!Array.isArray(rec.stepsDone)) rec.stepsDone = [];
        });
        Object.keys(dst.cards).forEach(function (cid) {
          var c = dst.cards[cid];
          if (!c || typeof c !== 'object' || !c.fsrs || !c.fsrs.due || isNaN(new Date(c.fsrs.due).getTime())) delete dst.cards[cid];
        });
      }
      out.profiles[pid] = dst;
    });
    if (s.activeProfile && out.profiles[s.activeProfile]) out.settings.activeProfile = s.activeProfile;
    // Each learner keeps their own language mode (grade 3 starts with Vietnamese only: less to read).
    if (s.langBy && typeof s.langBy === 'object') Object.keys(out.profiles).forEach(function (pid) {
      if (['vi', 'both', 'en'].indexOf(s.langBy[pid]) >= 0) out.settings.langBy[pid] = s.langBy[pid];
    });
    // Read-aloud on/off per learner (js/speak.js); only "off" is stored, sound is on by default.
    if (s.soundBy && typeof s.soundBy === 'object') Object.keys(out.profiles).forEach(function (pid) {
      if (s.soundBy[pid] === false) out.settings.soundBy[pid] = false;
    });
    out.rivals = {};   // sibling contest codes imported from the other computer (never touches progress)
    if (data.rivals && typeof data.rivals === 'object') Object.keys(out.profiles).forEach(function (pid) { var r = data.rivals[pid]; if (r && typeof r.week === 'string' && typeof r.total === 'number' && r.raw) out.rivals[pid] = r; });
    return out;
  }

  var store = {
    KEY: KEY, SCHEMA: SCHEMA,
    state: null,
    roster: null,        // [{id,name,grade,avatar}] set by KL.family in hosted mode; null = the two default learners
    rosterNames: false,
    persistent: true,
    recovered: false,   // true when unreadable data was set aside and defaults were loaded (parent page warns)
    ackRecovered: function () { store.recovered = false; try { store._backend().removeItem(KEY + '.recovered'); } catch (e) { /* ignore */ } },
    /** Injectable for tests: anything with getItem/setItem. Defaults to window.localStorage. */
    backend: null,
    _listeners: [],

    _backend: function () {
      if (store.backend) return store.backend;
      try { return root.localStorage || null; } catch (e) { return null; }
    },

    load: function () {
      var raw = null, be = store._backend();
      store.persistent = !!be;
      if (be) {
        try { raw = be.getItem(KEY); } catch (e) { store.persistent = false; }
      }
      try { if (be && be.getItem(KEY + '.recovered')) store.recovered = true; } catch (e3) { /* ignore */ }
      if (raw) {
        try { store.state = normalize(JSON.parse(raw)); }
        catch (e) {
          // Keep the unreadable document aside instead of silently destroying it.
          try { be.setItem(KEY + '.corrupt.' + KL.now().toISOString().replace(/[:.]/g, '-'), raw); be.setItem(KEY + '.recovered', KL.now().toISOString()); } catch (e2) { /* ignore */ }
          store.recovered = true;
          store.state = defaultState();
        }
      } else {
        store.state = defaultState();
      }
      return store.state;
    },

    save: function () {
      if (!store.state) return false;
      store.state.updatedAt = nowIso();
      var be = store._backend(), ok = false;
      if (be) {
        try { be.setItem(KEY, JSON.stringify(store.state)); ok = true; } catch (e) { ok = false; }
      }
      store.persistent = ok;
      store._listeners.slice().forEach(function (fn) { try { fn(store.state); } catch (e) { /* ignore */ } });
      return ok;
    },

    onChange: function (fn) { store._listeners.push(fn); },

    profiles: function () {
      return Object.keys(store.state.profiles).map(function (k) { return store.state.profiles[k]; });
    },
    profile: function (id) { return store.state.profiles[id] || null; },
    active: function () {
      var id = store.state.settings.activeProfile;
      return id ? store.state.profiles[id] || null : null;
    },
    createProfile: function (name, grade) {
      name = typeof name === 'string' ? name.trim() : '';
      if (store.roster || !name || name.length > 24 || !KL.isGrade(grade)) return null;
      var id;
      do {
        var random = Math.random().toString(36).slice(2, 10).padEnd(8, '0');
        id = 'learner' + Date.now().toString(36) + random;
      } while (store.profile(id));
      var profile = newProfile(id, name, grade, KL.gradeAvatar(grade));
      store.state.profiles[id] = profile;
      store.save();
      return profile;
    },
    setActive: function (id) {
      store.state.settings.activeProfile = store.state.profiles[id] ? id : null;
      store.save();
    },
    setLang: function (lang) {
      var settings = store.state.settings, p = store.active();
      settings.lang = lang;
      if (p) { settings.langBy = settings.langBy || {}; settings.langBy[p.id] = lang; }
      store.save();
    },
    /** Language mode for a learner: their own last choice, else the device setting (bilingual by default).
     *  Grades 1–3 start in Vietnamese only (grades 1–2 cannot read yet; for grade 3 two lines of text are just noise), still switchable
     *  with the VI / VI+EN / EN buttons, and that choice is kept per learner. */
    langFor: function (profile) {
      var settings = store.state.settings, own = settings.langBy && profile && settings.langBy[profile.id];
      if (own) return own;
      if (profile && typeof profile.grade === 'number' && profile.grade <= 3) return 'vi';
      return settings.lang;
    },
    /** Read-aloud switch of a learner (on unless turned off). */
    soundOn: function (profile) {
      var by = store.state.settings.soundBy;
      return !(profile && by && by[profile.id] === false);
    },
    setSound: function (profile, on) {
      if (!profile) return;
      var settings = store.state.settings;
      settings.soundBy = settings.soundBy || {};
      if (on) delete settings.soundBy[profile.id]; else settings.soundBy[profile.id] = false;
      store.save();
    },

    /** Lesson progress record for a profile (created on demand). */
    lessonRec: function (profile, lessonId) {
      if (!profile.lessons[lessonId]) profile.lessons[lessonId] = newLessonRec();
      return profile.lessons[lessonId];
    },
    peekLessonRec: function (profile, lessonId) { return profile.lessons[lessonId] || null; },
    newLessonRec: newLessonRec,

    /** Append to the capped activity log and bump today's counters. type: 'review' | 'lesson' | 'step'. */
    logEvent: function (profile, type, data) {
      var ev = { t: nowIso(), type: type };
      if (data) Object.keys(data).forEach(function (k) { ev[k] = data[k]; });
      profile.log.push(ev);
      if (profile.log.length > LOG_MAX) profile.log.splice(0, profile.log.length - LOG_MAX);
      var key = KL.util.dayKey(KL.now());
      var d = profile.days[key] || (profile.days[key] = { reviews: 0, lessons: 0, steps: 0 });
      if (type === 'review') d.reviews++;
      else if (type === 'lesson') d.lessons++;
      else if (type === 'step') d.steps++;
    },

    resetProfile: function (id) {
      var p = store.state.profiles[id];
      if (!p) return;
      var fresh = newProfile(id, p.name, p.grade, p.avatar);
      store.state.profiles[id] = fresh;
      store.save();
    },
    resetLesson: function (profile, lessonId) {
      delete profile.lessons[lessonId];
      Object.keys(profile.cards).forEach(function (cid) {
        if (profile.cards[cid].lessonId === lessonId) delete profile.cards[cid];
      });
      store.save();
    },

    exportJSON: function () { return JSON.stringify(store.state, null, 2); },
    /** Parse + validate a backup WITHOUT applying it. Returns { state, lessons, cards } (counts of started lessons / seen cards). Throws on invalid input. */
    previewImport: function (text) {
      var parsed;
      try { parsed = JSON.parse(text); } catch (e) { throw new Error('not valid JSON'); }
      var next = normalize(parsed);
      return { state: next, lessons: store.countProgress(next).lessons, cards: store.countProgress(next).cards };
    },
    countProgress: function (state) {
      var lessons = 0, cards = 0;
      Object.keys(state.profiles).forEach(function (pid) {
        var p = state.profiles[pid];
        lessons += Object.keys(p.lessons).filter(function (k) { return p.lessons[k].status !== 'new'; }).length;
        cards += Object.keys(p.cards).filter(function (k) { return p.cards[k].seen > 0; }).length;
      });
      return { lessons: lessons, cards: cards };
    },
    /** Replaces the whole state. Throws on invalid input (state untouched). */
    importJSON: function (text) {
      var parsed;
      try { parsed = JSON.parse(text); } catch (e) { throw new Error('not valid JSON'); }
      var next = normalize(parsed);
      store.state = next;
      store.save();
      return next;
    },

    normalize: normalize,
    defaultState: defaultState
  };

  KL.store = store;
})(typeof window !== 'undefined' ? window : globalThis);

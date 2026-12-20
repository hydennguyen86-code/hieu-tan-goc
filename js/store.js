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

  /* ---------- Cross-tab 3-way merge & synchronization (D6.1) ---------- */
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function choose3(b, l, r) {
    if (same(l, r) || same(b, r)) return l;
    if (same(b, l)) return r;
    return l;
  }
  function mergeMap3(b, l, r, nested) {
    b = b || {}; l = l || {}; r = r || {};
    var out = {}, keys = {};
    Object.keys(b).concat(Object.keys(l), Object.keys(r)).forEach(function (k) { keys[k] = 1; });
    Object.keys(keys).forEach(function (k) {
      var bv = b[k], lv = l[k], rv = r[k], v;
      if (same(lv, rv) || same(bv, rv)) v = lv;
      else if (same(bv, lv)) v = rv;
      else if (nested && lv && rv && typeof lv === 'object' && typeof rv === 'object' && !Array.isArray(lv) && !Array.isArray(rv)) {
        v = nested(bv || {}, lv, rv, k);
      } else v = lv;
      if (v !== undefined) out[k] = v;
    });
    return out;
  }
  var STATUS_RANK = { 'new': 0, started: 1, in_progress: 1, done: 2 };
  function mergeLessonRec(b, l, r) {
    b = b || newLessonRec();
    var ls = STATUS_RANK[l.status] || 0, rs = STATUS_RANK[r.status] || 0;
    // When one side is 'done' and the other isn't, start from the 'done' record to preserve completion fields (score, completedAt, etc.)
    var out = clone(rs > ls ? r : l);
    // stepsDone: union when both progressed, preserving canonical order
    var stepSet = {}, mergedSteps = [];
    (l.stepsDone || []).concat(r.stepsDone || []).forEach(function (s) {
      if (!stepSet[s]) { stepSet[s] = 1; mergedSteps.push(s); }
    });
    if (Array.isArray(KL.STEPS)) {
      mergedSteps.sort(function (a, c) {
        var ia = KL.STEPS.indexOf(a), ic = KL.STEPS.indexOf(c);
        return (ia < 0 ? 99 : ia) - (ic < 0 ? 99 : ic);
      });
    }
    out.stepsDone = mergedSteps;
    ['answers', 'history', 'checks', 'tasks'].forEach(function (k) {
      out[k] = mergeMap3(b[k], l[k], r[k]);
    });
    out.hook = choose3(b.hook, l.hook, r.hook);
    out.status = rs > ls ? r.status : l.status;
    out.passed = !!(l.passed || r.passed);
    out.best = Math.max(Number(l.best) || 0, Number(r.best) || 0);
    if ('runs' in l || 'runs' in r) out.runs = Math.max(Number(l.runs) || 0, Number(r.runs) || 0);
    if (l.completedAt || r.completedAt) {
      if (l.completedAt && r.completedAt) out.completedAt = String(l.completedAt) >= String(r.completedAt) ? l.completedAt : r.completedAt;
      else out.completedAt = l.completedAt || r.completedAt;
    }
    return out;
  }
  function logDayMatches(ev, dayKey) {
    if (!ev || !ev.t) return false;
    try { return KL.util.dayKey(new Date(String(ev.t))) === dayKey; } catch (e) { return false; }
  }
  function newLogEvents(bLog, xLog, dayKey, type) {
    var bSet = {};
    (Array.isArray(bLog) ? bLog : []).forEach(function (e) { bSet[JSON.stringify(e)] = 1; });
    var out = [];
    (Array.isArray(xLog) ? xLog : []).forEach(function (e) {
      if (e && e.type === type && logDayMatches(e, dayKey) && !bSet[JSON.stringify(e)]) out.push(e);
    });
    return out;
  }
  function addedCategoryItems(b, x, field) {
    var out = {};
    if (field === 'steps') {
      var bl = b.lessons || {}, xl = x.lessons || {};
      Object.keys(xl).forEach(function (lid) {
        var bs = (bl[lid] && bl[lid].stepsDone) || [];
        var xs = (xl[lid] && xl[lid].stepsDone) || [];
        xs.forEach(function (st) { if (bs.indexOf(st) < 0) out[lid + ':' + st] = 1; });
      });
    } else if (field === 'lessons') {
      var bl2 = b.lessons || {}, xl2 = x.lessons || {};
      Object.keys(xl2).forEach(function (lid) {
        if (xl2[lid] && xl2[lid].status === 'done' && !(bl2[lid] && bl2[lid].status === 'done')) out[lid] = 1;
      });
    } else if (field === 'reviews') {
      var bc = b.cards || {}, xc = x.cards || {};
      Object.keys(xc).forEach(function (cid) {
        var bs2 = (bc[cid] && bc[cid].seen) || 0, xs2 = (xc[cid] && xc[cid].seen) || 0;
        if (xs2 > bs2) out[cid] = xs2 - bs2;
      });
    }
    return out;
  }
  function mergeDays3(bProf, lProf, rProf) {
    var b = bProf.days || {}, l = lProf.days || {}, r = rProf.days || {};
    var out = {}, keys = {};
    Object.keys(b).concat(Object.keys(l), Object.keys(r)).forEach(function (k) { keys[k] = 1; });
    var fields = [['steps', 'step'], ['lessons', 'lesson'], ['reviews', 'review']];
    Object.keys(keys).forEach(function (dayKey) {
      var bd = b[dayKey], ld = l[dayKey], rd = r[dayKey];
      if (same(bd, rd)) { if (ld !== undefined) out[dayKey] = clone(ld); return; }
      if (same(bd, ld)) { if (rd !== undefined) out[dayKey] = clone(rd); return; }
      var merged = {};
      fields.forEach(function (pair) {
        var field = pair[0], logType = pair[1];
        var bv = (bd && Number(bd[field])) || 0;
        var lv = (ld && Number(ld[field])) || 0;
        var rv = (rd && Number(rd[field])) || 0;
        var lNew = newLogEvents(bProf.log, lProf.log, dayKey, logType);
        var rNew = newLogEvents(bProf.log, rProf.log, dayKey, logType);
        if (lNew.length || rNew.length) {
          var seen = {}, unionCount = 0;
          lNew.concat(rNew).forEach(function (e) {
            var s = JSON.stringify(e);
            if (!seen[s]) { seen[s] = 1; unionCount++; }
          });
          var lExtra = Math.max(0, (lv - bv) - lNew.length);
          var rExtra = Math.max(0, (rv - bv) - rNew.length);
          merged[field] = Math.max(0, bv + unionCount + Math.max(lExtra, rExtra));
        } else {
          var dl = Math.max(0, lv - bv), dr = Math.max(0, rv - bv);
          if (dl > 0 && dr > 0) {
            var lAdd = addedCategoryItems(bProf, lProf, field);
            var rAdd = addedCategoryItems(bProf, rProf, field);
            var lKeys = Object.keys(lAdd), rKeys = Object.keys(rAdd);
            var distinctCat = (lKeys.length && rKeys.length && !same(lAdd, rAdd));
            if (distinctCat || (!lKeys.length && !rKeys.length && lv !== rv)) {
              merged[field] = bv + dl + dr;
            } else {
              merged[field] = Math.max(lv, rv);
            }
          } else {
            merged[field] = bv + dl + dr;
          }
        }
      });
      out[dayKey] = merged;
    });
    return out;
  }
  function mergeAppendList(b, l, r, cap) {
    b = Array.isArray(b) ? b : [];
    l = Array.isArray(l) ? l : [];
    r = Array.isArray(r) ? r : [];
    if (same(l, r) || same(b, r)) return l.slice(-cap);
    if (same(b, l)) return r.slice(-cap);
    var out = l.slice(), seen = {};
    out.forEach(function (x) { seen[JSON.stringify(x)] = 1; });
    r.forEach(function (x) {
      var s = JSON.stringify(x);
      if (!seen[s]) { seen[s] = 1; out.push(x); }
    });
    out.sort(function (a, c) { return String((a && a.t) || '').localeCompare(String((c && c.t) || '')); });
    return out.slice(-cap);
  }
  function mergeMistakes(b, l, r, cap) {
    b = Array.isArray(b) ? b : [];
    l = Array.isArray(l) ? l : [];
    r = Array.isArray(r) ? r : [];
    if (same(l, r) || same(b, r)) return clone(l).slice(-cap);
    if (same(b, l)) return clone(r).slice(-cap);
    var byKey = {}, order = [];
    function mKey(m) { return String((m && m.t) || '') + '|' + String((m && m.lesson) || '') + '|' + String((m && m.q) || ''); }
    function add(m) {
      if (!m || typeof m !== 'object') return;
      var k = mKey(m);
      if (!(k in byKey)) { byKey[k] = clone(m); order.push(k); return; }
      var prev = byKey[k];
      // Prefer in-place fixed version over unfixed duplicate (guard.markFixed mutates fixed/fixedAt in place)
      if (!prev.fixed && m.fixed) byKey[k] = clone(m);
      else if (prev.fixed && m.fixed && m.fixedAt && (!prev.fixedAt || String(m.fixedAt) > String(prev.fixedAt))) byKey[k] = clone(m);
    }
    l.forEach(add);
    r.forEach(add);
    var out = order.map(function (k) { return byKey[k]; });
    out.sort(function (a, c) { return String((a && a.t) || '').localeCompare(String((c && c.t) || '')); });
    return out.slice(-cap);
  }
  function mergeProfile(b, l, r) {
    if (same(l, r) || same(b, r)) return clone(l);
    if (same(b, l)) return clone(r);
    var out = clone(l);
    out.name = choose3(b.name, l.name, r.name);
    out.avatar = choose3(b.avatar, l.avatar, r.avatar);
    out.unlockAll = choose3(b.unlockAll, l.unlockAll, r.unlockAll);
    out.lessons = mergeMap3(b.lessons, l.lessons, r.lessons, function (bl, ll, rl) { return mergeLessonRec(bl, ll, rl); });
    out.cards = mergeMap3(b.cards, l.cards, r.cards);
    out.days = mergeDays3(b, l, r);
    out.log = mergeAppendList(b.log, l.log, r.log, LOG_MAX);
    out.mistakes = mergeMistakes(b.mistakes, l.mistakes, r.mistakes, 800);
    ['badges', 'guard', 'pending', 'drill', 'mock'].forEach(function (k) {
      out[k] = mergeMap3(b[k], l[k], r[k]);
    });
    out.today = mergeMap3(b.today, l.today, r.today, function (bt, lt, rt, k) {
      return k === 'labs' ? mergeMap3(bt, lt, rt) : lt;
    });
    return out;
  }
  /** 3-way merge of two kl.v1 states; always keeps this tab's own activeProfile. */
  function mergeStates(base, local, remote, tabActive) {
    if (!base) return clone(local);
    var out = clone(local);
    out.createdAt = local.createdAt || remote.createdAt;
    var localDirty = !same(base.profiles, local.profiles) || !same(base.rivals, local.rivals) ||
      !same(base.settings && base.settings.langBy, local.settings && local.settings.langBy) ||
      !same(base.settings && base.settings.soundBy, local.settings && local.settings.soundBy);
    out.updatedAt = localDirty ? nowIso() : (remote.updatedAt || local.updatedAt);
    var pKeys = {};
    Object.keys(base.profiles || {}).concat(Object.keys(local.profiles || {}), Object.keys(remote.profiles || {})).forEach(function (k) { pKeys[k] = 1; });
    out.profiles = {};
    Object.keys(pKeys).forEach(function (pid) {
      var bp = base.profiles && base.profiles[pid];
      var lp = local.profiles && local.profiles[pid];
      var rp = remote.profiles && remote.profiles[pid];
      var merged;
      if (same(lp, rp) || same(bp, rp)) merged = lp ? clone(lp) : undefined;
      else if (same(bp, lp)) merged = rp ? clone(rp) : undefined;
      else if (lp && rp) merged = mergeProfile(bp || newProfile(pid, lp.name, lp.grade, lp.avatar), lp, rp);
      else merged = lp ? clone(lp) : (rp ? clone(rp) : undefined);
      if (merged) out.profiles[pid] = merged;
    });
    var bs = base.settings || {}, ls = local.settings || {}, rs = remote.settings || {};
    out.settings = {
      lang: choose3(bs.lang, ls.lang, rs.lang),
      activeProfile: (tabActive && out.profiles[tabActive]) ? tabActive : (ls.activeProfile && out.profiles[ls.activeProfile] ? ls.activeProfile : null),
      langBy: mergeMap3(bs.langBy, ls.langBy, rs.langBy),
      soundBy: mergeMap3(bs.soundBy, ls.soundBy, rs.soundBy)
    };
    out.rivals = mergeMap3(base.rivals, local.rivals, remote.rivals);
    return out;
  }

  var TAB_ID = 't-' + Math.random().toString(36).slice(2, 10);
  var bc = null;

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
    _baseline: null,
    _lastRaw: null,
    _lastDiskAt: null,
    _tabActive: null,
    _skipNextMerge: false,

    _backend: function () {
      if (store.backend) return store.backend;
      try { return root.localStorage || null; } catch (e) { return null; }
    },

    _applyInPlace: function (merged) {
      if (!store.state) { store.state = merged; return; }
      store.state.createdAt = merged.createdAt;
      store.state.updatedAt = merged.updatedAt;
      store.state.settings = merged.settings;
      store.state.rivals = merged.rivals;
      var curP = store.state.profiles || {};
      Object.keys(curP).forEach(function (pid) { if (!merged.profiles[pid]) delete curP[pid]; });
      Object.keys(merged.profiles).forEach(function (pid) {
        if (curP[pid]) {
          if (same(curP[pid], merged.profiles[pid])) return;
          var dst = curP[pid], src = merged.profiles[pid];
          Object.keys(dst).forEach(function (k) { if (!(k in src)) delete dst[k]; });
          Object.keys(src).forEach(function (k) {
            if ((k === 'lessons' || k === 'cards') && dst[k] && src[k] && typeof dst[k] === 'object' && typeof src[k] === 'object') {
              Object.keys(dst[k]).forEach(function (id) { if (!(id in src[k])) delete dst[k][id]; });
              Object.keys(src[k]).forEach(function (id) {
                if (!same(dst[k][id], src[k][id])) dst[k][id] = src[k][id];
              });
            } else if (!same(dst[k], src[k])) {
              dst[k] = src[k];
            }
          });
        } else {
          curP[pid] = merged.profiles[pid];
        }
      });
    },

    /** Adopt a raw JSON snapshot written directly to localStorage (e.g., by gold-sync.js or importJSON) so baseline stays exact. */
    adopt: function (raw, nextState) {
      if (nextState) store.state = nextState;
      else if (raw) { try { store.state = normalize(JSON.parse(raw)); } catch (e) { return false; } }
      store._lastRaw = raw || (store.state ? JSON.stringify(store.state) : null);
      store._lastDiskAt = (store.state && store.state.updatedAt) || null;
      store._baseline = store.state ? clone(store.state) : null;
      if (store.state && store.state.settings) store._tabActive = store.state.settings.activeProfile;
      return true;
    },

    /** Merge incoming disk snapshot from another tab without writing back (no loop) and without switching this tab's profile.
     *  Trusts the actual current disk value over stale delayed storage events (works even when device clock moves backward). */
    _syncFromRaw: function (raw) {
      if (!raw || !store.state) return false;
      var be = store._backend();
      var diskRaw = null;
      if (be) { try { diskRaw = be.getItem(KEY); } catch (e) { diskRaw = null; } }
      var effective = raw;
      if (diskRaw) {
        if (raw !== diskRaw) {
          if (diskRaw === store._lastRaw) return false;
          effective = diskRaw;
        }
      }
      if (effective === store._lastRaw) return false;
      var remote;
      try { remote = normalize(JSON.parse(effective)); } catch (e) { return false; }
      var merged = mergeStates(store._baseline, store.state, remote, store._tabActive);
      store._applyInPlace(merged);
      store._lastRaw = effective;
      store._lastDiskAt = remote.updatedAt || store._lastDiskAt;
      store._baseline = clone(remote);
      store._listeners.slice().forEach(function (fn) { try { fn(store.state, { remoteTab: true }); } catch (e) { /* ignore */ } });
      return true;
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
      store._tabActive = store.state.settings.activeProfile;
      store._lastRaw = raw;
      store._lastDiskAt = store.state.updatedAt || null;
      store._baseline = clone(store.state);
      return store.state;
    },

    /** Called by external sync (gold-sync.js) after writing a normalized state directly to storage. */
    _syncBaseline: function (raw, nextState) {
      store._lastRaw = raw;
      if (nextState) store._baseline = clone(nextState);
    },

    save: function () {
      if (!store.state) return false;
      store._tabActive = store.state.settings.activeProfile;
      var be = store._backend(), ok = false;
      // Pre-save merge against latest disk: protects against stale overwrite even on file:// where storage events may not fire!
      if (be && !store._skipNextMerge && store._baseline) {
        try {
          var diskRaw = be.getItem(KEY);
          if (diskRaw && diskRaw !== store._lastRaw) {
            var disk = normalize(JSON.parse(diskRaw));
            var merged = mergeStates(store._baseline, store.state, disk, store._tabActive);
            store._applyInPlace(merged);
          }
        } catch (e) { /* ignore unreadable disk; proceed with local save */ }
      }
      store._skipNextMerge = false;
      store.state.updatedAt = nowIso();
      var serialized = JSON.stringify(store.state);
      if (be) {
        try { be.setItem(KEY, serialized); ok = true; } catch (e) { ok = false; }
      }
      if (ok) {
        store._lastRaw = serialized;
        store._lastDiskAt = store.state.updatedAt;
        store._baseline = clone(store.state);
        if (bc) { try { bc.postMessage({ tabId: TAB_ID, at: store.state.updatedAt }); } catch (e) { /* ignore */ } }
      }
      store.persistent = ok;
      store._listeners.slice().forEach(function (fn) { try { fn(store.state, { remoteTab: false }); } catch (e) { /* ignore */ } });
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
      store._tabActive = next.settings.activeProfile;
      store._skipNextMerge = true;
      store.save();
      return next;
    },

    normalize: normalize,
    defaultState: defaultState,
    _mergeStates: mergeStates
  };

  if (root.addEventListener && root.location && root.location.protocol !== 'about:') {
    root.addEventListener('storage', function (ev) {
      if (ev && ev.key === KEY && ev.newValue) store._syncFromRaw(ev.newValue);
    });
    if (typeof root.BroadcastChannel === 'function' && root.location.protocol !== 'file:') {
      try {
        bc = new root.BroadcastChannel('kl.v1.sync');
        bc.onmessage = function (ev) {
          if (!ev || !ev.data || ev.data.tabId === TAB_ID) return;
          var be = store._backend();
          if (be) { try { store._syncFromRaw(be.getItem(KEY)); } catch (e) { /* ignore */ } }
        };
      } catch (e) { bc = null; }
    }
  }

  KL.store = store;
})(typeof window !== 'undefined' ? window : globalThis);

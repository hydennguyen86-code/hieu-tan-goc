/* [Fable] Spaced repetition on top of vendored ts-fsrs (vendor/ts-fsrs.umd.js, global FSRS, MIT).
 * Cards live in profile.cards["<lessonId>:<cardId>"] = { lessonId, fsrs:{...}, seen, wrongStreak, again, last }.
 * We run FSRS without short-term learning steps: a child does one sitting per day, so every rating
 * schedules the card at least one day ahead; "Forgot" cards are re-shown inside the session by the UI.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var RATINGS = { again: 1, hard: 2, good: 3, easy: 4 };
  var engine = null;

  function lib() {
    if (!root.FSRS) throw new Error('vendor/ts-fsrs.umd.js is not loaded');
    return root.FSRS;
  }
  function fsrs() {
    if (!engine) {
      var F = lib();
      engine = F.fsrs(F.generatorParameters({
        request_retention: 0.9, maximum_interval: 180, enable_fuzz: false, enable_short_term: false
      }));
    }
    return engine;
  }
  function toDate(v) { return v instanceof Date ? v : new Date(v); }

  /** Stored card (ISO strings) -> ts-fsrs card (Dates). */
  function revive(stored) {
    var c = {};
    Object.keys(stored).forEach(function (k) { c[k] = stored[k]; });
    c.due = toDate(stored.due);
    if (stored.last_review) c.last_review = toDate(stored.last_review);
    return c;
  }
  function freeze(card) {
    var o = {};
    Object.keys(card).forEach(function (k) { o[k] = card[k] instanceof Date ? card[k].toISOString() : card[k]; });
    return o;
  }

  var srs = {
    RATINGS: RATINGS,
    VIDEO_AFTER: 2,       // "forgot" this many times in a row -> suggest a video
    MASTER_STABILITY: 7,  // days of FSRS stability for a card to count as long-term

    gid: function (lessonId, cardId) { return lessonId + ':' + cardId; },

    /** Get or create the card record (new cards are due immediately). */
    ensure: function (profile, lessonId, cardId, now) {
      var id = srs.gid(lessonId, cardId);
      if (!profile.cards[id]) {
        profile.cards[id] = { lessonId: lessonId, fsrs: freeze(lib().createEmptyCard(toDate(now || KL.now()))),
          seen: 0, wrongStreak: 0, again: 0, last: null };
      }
      return profile.cards[id];
    },

    /** Apply a rating ('again'|'hard'|'good'|'easy'). Returns the updated record. Caller saves the store. */
    rate: function (profile, gid, rating, now) {
      var rec = profile.cards[gid];
      if (!rec) throw new Error('unknown card ' + gid);
      var g = RATINGS[rating];
      if (!g) throw new Error('unknown rating ' + rating);
      now = toDate(now || KL.now());
      var res = fsrs().next(revive(rec.fsrs), now, g);
      rec.fsrs = freeze(res.card);
      rec.seen++;
      if (rating === 'again') { rec.wrongStreak++; rec.again++; }
      else if (rating === 'good' || rating === 'easy') rec.wrongStreak = 0;
      rec.last = { rating: rating, at: now.toISOString() };
      KL.store.logEvent(profile, 'review', { card: gid, rating: rating });
      if (KL.guard) { // review misses feed the mistake log; remembering a card repairs its earlier misses
        var cut = gid.indexOf(':'), les = gid.slice(0, cut), cid = gid.slice(cut + 1);
        if (rating === 'again') KL.guard.logMistake(profile, { lesson: les, step: 'review', q: cid, opt: null, type: 'card' });
        else if (rating === 'good' || rating === 'easy') KL.guard.markFixed(profile, les, cid);
      }
      return rec;
    },

    /** Days until the card would come back for each rating: { again, hard, good, easy }. */
    preview: function (rec, now) {
      now = toDate(now || KL.now());
      var out = {}, card = revive(rec.fsrs);
      Object.keys(RATINGS).forEach(function (name) {
        out[name] = Math.max(1, fsrs().next(card, now, RATINGS[name]).card.scheduled_days);
      });
      return out;
    },

    isDue: function (rec, now) {
      return toDate(rec.fsrs.due).getTime() <= KL.util.endOfDay(toDate(now || KL.now())).getTime();
    },
    needsVideo: function (rec) { return !!rec && rec.wrongStreak >= srs.VIDEO_AFTER; },
    isLongTerm: function (rec) { return !!rec && rec.fsrs.state === 2 && rec.fsrs.stability >= srs.MASTER_STABILITY; },

    /** Card content lookup: returns { lessonId, card } or null if the lesson/card no longer exists. */
    find: function (gid) {
      var i = gid.indexOf(':'), lessonId = gid.slice(0, i), cardId = gid.slice(i + 1);
      var lesson = KL.lessons[lessonId];
      if (!lesson || !lesson.steps || !lesson.steps.review) return null;
      var cards = lesson.steps.review.cards || [];
      for (var k = 0; k < cards.length; k++) if (cards[k].id === cardId) return { lessonId: lessonId, card: cards[k] };
      return null;
    },

    /** Metadata-safe existence check so due() stays identical when lessons are lazy-loaded (B7b). */
    hasCard: function (gid) {
      if (srs.find(gid)) return true;
      var i = gid.indexOf(':'), lessonId = gid.slice(0, i), cardId = gid.slice(i + 1);
      var meta = KL.lessonMeta && KL.lessonMeta[lessonId];
      return !!(meta && Array.isArray(meta.cardIds) && meta.cardIds.indexOf(cardId) >= 0);
    },

    /** Global ids due today (or overdue), most overdue first, then interleaved across lessons. */
    due: function (profile, now) {
      now = toDate(now || KL.now());
      var ids = Object.keys(profile.cards).filter(function (gid) {
        var rec = profile.cards[gid];
        return rec.seen > 0 && srs.isDue(rec, now) && srs.hasCard(gid);
      });
      ids.sort(function (a, b) {
        return toDate(profile.cards[a].fsrs.due) - toDate(profile.cards[b].fsrs.due) || (a < b ? -1 : 1);
      });
      return srs.interleave(ids, function (gid) { return profile.cards[gid].lessonId; });
    },

    /** Round-robin across groups so neighbours come from different lessons whenever possible. */
    interleave: function (items, groupOf) {
      var groups = {}, order = [];
      items.forEach(function (it) {
        var g = groupOf(it);
        if (!groups[g]) { groups[g] = []; order.push(g); }
        groups[g].push(it);
      });
      var out = [], last = null;
      while (out.length < items.length) {
        // take from the largest remaining group that differs from the previous one
        var pick = null;
        order.forEach(function (g) {
          if (!groups[g].length || g === last) return;
          if (pick === null || groups[g].length > groups[pick].length) pick = g;
        });
        if (pick === null) pick = last; // only one group left
        out.push(groups[pick].shift());
        last = pick;
      }
      return out;
    },

    /** Earliest future due date among seen cards, or null. */
    nextDue: function (profile) {
      var best = null;
      Object.keys(profile.cards).forEach(function (gid) {
        var rec = profile.cards[gid];
        if (!rec.seen || !srs.find(gid)) return;
        var d = toDate(rec.fsrs.due);
        if (!best || d < best) best = d;
      });
      return best;
    },

    lessonCards: function (profile, lessonId) {
      return Object.keys(profile.cards).filter(function (gid) { return profile.cards[gid].lessonId === lessonId; })
        .map(function (gid) { return profile.cards[gid]; });
    }
  };

  KL.srs = srs;
})(typeof window !== 'undefined' ? window : globalThis);

/* [Fable] KL core namespace: registries + small utilities.
 * Loaded first. Works in the browser (window.KL) and in Node tests (globalThis.KL).
 * Lessons and widgets NEVER edit this file - they call KL.registerLesson / KL.registerWidget.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  KL.version = '1.0.0';
  KL.STEPS = ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review'];

  /* Grades the app serves (lớp 1 đến lớp 12). Primary grades (≤ 5) share the warm "p3" look, the young-reader
   * limits and the folded word table; grades 6–12 share the "p7" look. Early grades (1–2, docs/LOP1-LOP2.md) also get
   * read-aloud (js/speak.js), big answer buttons and one task per screen. */
  KL.GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  KL.isGrade = function (g) { return typeof g === 'number' && KL.GRADES.indexOf(g) >= 0; };
  KL.isPrimary = function (g) { return g <= 5; };
  KL.isEarly = function (g) { return typeof g === 'number' && g <= 2; };
  KL.gradeTone = function (g) { return g <= 5 ? 'p3' : 'p7'; };
  KL.gradeAvatar = function (g) { return g <= 5 ? 'star' : 'rocket'; };

  KL.SUBJECTS = {
    physics:   { vi: 'Vật lý',              en: 'Physics',          color: '#2563eb', soft: '#dbeafe' },
    chemistry: { vi: 'Hoá học',             en: 'Chemistry',        color: '#0d9488', soft: '#ccfbf1' },
    math:      { vi: 'Toán',                en: 'Mathematics',      color: '#7c3aed', soft: '#ede9fe' },
    science:   { vi: 'Tự nhiên và Xã hội',  en: 'Nature & Society', color: '#3f8f29', soft: '#dcfce7' },
    natsci:    { vi: 'Khoa học',            en: 'Science',          color: '#3f8f29', soft: '#dcfce7' },  // Khoa học 4–5 (s4-, s5-)
    biology:   { vi: 'Sinh học',            en: 'Biology',          color: '#15803d', soft: '#dcfce7' }   // phần Sinh của KHTN 6–9 (b7-, b8-)
  };

  KL.manifest = null;   // set by lessons/manifest.js through KL.defineManifest
  KL.nodes = {};        // id -> graph node from the manifest (always present)
  KL.nodeOrder = [];    // ids in manifest order
  KL.examNodes = {};    // 'exam:<id>' -> { id, title, grade, subject, course } for mock exams (js/mock-exams.js); never in the graph
  /** Node of a lesson, or of a mock exam when the id is 'exam:<id>' (mistakes can come from either). */
  KL.sourceNode = function (id) { return KL.nodes[id] || KL.examNodes[id] || null; };
  KL.lessons = {};      // id -> lesson content (present only once its file registered)
  KL.widgets = {};      // name -> factory(host, ctx)
  KL.errors = [];       // registration problems, shown on the parent page

  function warn(msg) {
    KL.errors.push(msg);
    if (root.console && root.console.warn) root.console.warn('[KL] ' + msg);
  }
  KL.warn = warn;

  /** Called once by lessons/manifest.js. */
  KL.defineManifest = function (manifest) {
    KL.manifest = manifest;
    KL.nodes = {};
    KL.nodeOrder = [];
    (manifest.lessons || []).forEach(function (n) {
      if (KL.nodes[n.id]) { warn('Manifest: duplicate lesson id ' + n.id); return; }
      n.prerequisites = n.prerequisites || [];
      n.related = n.related || [];
      KL.nodes[n.id] = n;
      KL.nodeOrder.push(n.id);
    });
    KL.nodeOrder.forEach(function (id) {
      var n = KL.nodes[id];
      n.prerequisites.concat(n.related).forEach(function (p) {
        if (!KL.nodes[p]) warn('Manifest: ' + id + ' refers to unknown lesson ' + p);
      });
    });
  };

  /** Lessons call this from lessons/<id>/lesson.js. Content only; graph data lives in the manifest. */
  KL.registerLesson = function (lesson) {
    if (!lesson || typeof lesson.id !== 'string') { warn('registerLesson: missing id'); return; }
    if (!KL.nodes[lesson.id]) { warn('registerLesson: "' + lesson.id + '" is not in lessons/manifest.js'); return; }
    if (KL.lessons[lesson.id]) { warn('registerLesson: "' + lesson.id + '" registered twice'); return; }
    KL.lessons[lesson.id] = lesson;
  };

  /** Picture-first add-on for a lesson already registered (block at the end of its lesson.js, written by
   *  tools/hinh-tro-choi.js from reviewed design files). Only adds what is missing; never changes answers.
   *  x = { hook, figures: {qid: fig}, prompts: {qid: viText}, optionPics: {qid: [fig]}, cards: {cid: fig},
   *        games: [{ step: 'practice'|'apply', replace: qid|null, q }], open: q } */
  KL.extendLesson = function (id, x) {
    var L = KL.lessons[id];
    if (!L || !L.steps) { warn('extendLesson: "' + id + '" is not registered'); return; }
    var s = L.steps, P = s.practice && s.practice.questions, A = s.apply && s.apply.questions;
    function find(qid) {
      var all = (P || []).concat(A || []);
      for (var i = 0; i < all.length; i++) if (all[i] && all[i].id === qid) return all[i];
      return null;
    }
    if (x.hook && s.hook && !s.hook.figure) s.hook.figure = x.hook;
    Object.keys(x.figures || {}).forEach(function (qid) { var q = find(qid); if (q && !q.figure) q.figure = x.figures[qid]; });
    Object.keys(x.prompts || {}).forEach(function (qid) { var q = find(qid); if (q && q.prompt) q.prompt = { vi: x.prompts[qid], en: q.prompt.en }; });
    Object.keys(x.optionPics || {}).forEach(function (qid) {
      var q = find(qid), pics = x.optionPics[qid];
      if (q && q.options && q.options.length === pics.length && !q.options.some(function (o) { return o.svg; })) {
        q.options.forEach(function (o, i) { o.svg = pics[i].svg; o.alt = pics[i].alt; });
      }
    });
    var cards = (s.review && s.review.cards) || [];
    cards.forEach(function (c) { if (x.cards && x.cards[c.id] && !c.figure) c.figure = x.cards[c.id]; });
    (x.games || []).forEach(function (g) {
      var list = g.step === 'apply' ? A : P;
      if (!list || find(g.q.id)) return;
      var at = -1;
      if (g.replace) list.forEach(function (q, i) { if (q && q.id === g.replace) at = i; });
      if (at >= 0) list[at] = g.q;
      else if (g.step === 'apply') {
        var open = -1;
        list.forEach(function (q, i) { if (q && q.type === 'open') open = i; });
        if (open >= 0) list.splice(open, 0, g.q); else list.push(g.q);
      } else list.push(g.q);
    });
    if (x.open && A && !A.some(function (q) { return q && q.type === 'open'; })) A.push(x.open);
  };

  /** AI pictures for a lesson already registered (block <anh-ai> at the end of its lesson.js, written by
   *  tools/anh-ai.js from reviewed Z-Image pictures in img/ai/<id>/). Runs after <hinh-tro-choi> and wins over it.
   *  list = [{ q: qid } | { at: 'steps.why.blocks.5.items.1' }, plus img, h (225 | 400), alt: {vi,en}]
   *  q: the question with that id (anywhere in steps) gets figure = picture.
   *  at: path from the lesson; each part is a key or the id of a child; the object there gets svg + alt. */
  KL.photoLesson = function (id, list) {
    var L = KL.lessons[id];
    if (!L || !L.steps) { warn('photoLesson: "' + id + '" is not registered'); return; }
    function child(o, part) {
      if (!o || typeof o !== 'object') return null;
      if (Object.prototype.hasOwnProperty.call(o, part)) return o[part];
      var keys = Object.keys(o);
      for (var i = 0; i < keys.length; i++) { var v = o[keys[i]]; if (v && typeof v === 'object' && v.id === part) return v; }
      return null;
    }
    function findQ(o, qid) {
      if (!o || typeof o !== 'object') return null;
      if (o.id === qid && o.type && o.prompt) return o;
      var keys = Object.keys(o);
      for (var i = 0; i < keys.length; i++) { var r = findQ(o[keys[i]], qid); if (r) return r; }
      return null;
    }
    (list || []).forEach(function (p) {
      var h = p.h || 225;
      var svg = '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><image href="img/ai/' + id + '/' + p.img +
        '.jpg" x="0" y="0" width="400" height="' + h + '" preserveAspectRatio="xMidYMid meet"/></svg>';
      if (p.q) {
        var q = findQ(L.steps, p.q);
        if (q) q.figure = { svg: svg, alt: p.alt }; else warn('photoLesson: ' + id + ' has no question ' + p.q);
        return;
      }
      var o = L;
      String(p.at || '').split('.').forEach(function (part) { o = child(o, part); });
      if (o && typeof o.svg === 'string') { o.svg = svg; o.alt = p.alt; } else warn('photoLesson: ' + id + ' has no picture at ' + p.at);
    });
  };

  /** Widgets call this from lessons/<id>/widgets.js. Name must be "<lessonId>/<name>" (or "shared/<name>" for core). */
  KL.registerWidget = function (name, factory) {
    if (typeof name !== 'string' || typeof factory !== 'function') { warn('registerWidget: bad arguments'); return; }
    if (KL.widgets[name]) { warn('registerWidget: "' + name + '" registered twice'); return; }
    KL.widgets[name] = factory;
  };

  /* ---------- graph helpers ---------- */
  KL.graph = {
    node: function (id) { return KL.nodes[id] || null; },
    title: function (id) { var n = KL.nodes[id]; return n ? n.title : { vi: id, en: id }; },
    forGrade: function (grade) {
      return KL.nodeOrder.filter(function (id) { return grade == null || KL.nodes[id].grade === grade; });
    },
    leadsTo: function (id) {
      return KL.nodeOrder.filter(function (x) { return KL.nodes[x].prerequisites.indexOf(id) >= 0; });
    },
    relatedOf: function (id) {
      var out = (KL.nodes[id] ? KL.nodes[id].related.slice() : []);
      KL.nodeOrder.forEach(function (x) {
        if (KL.nodes[x].related.indexOf(id) >= 0 && out.indexOf(x) < 0) out.push(x);
      });
      return out;
    },
    /** depth = longest prerequisite chain above the node (0 for roots). Throws on cycles. */
    depth: function (id, seen) {
      seen = seen || {};
      if (seen[id]) throw new Error('Cycle in prerequisites at ' + id);
      seen[id] = true;
      var n = KL.nodes[id], d = 0;
      if (n) n.prerequisites.forEach(function (p) {
        if (KL.nodes[p]) d = Math.max(d, 1 + KL.graph.depth(p, seen));
      });
      seen[id] = false;
      return d;
    }
  };

  /* ---------- utilities ---------- */
  KL.util = {
    clone: function (o) { return JSON.parse(JSON.stringify(o)); },
    clamp: function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); },
    round: function (v, digits) { var p = Math.pow(10, digits || 0); return Math.round(v * p) / p; },
    isBi: function (o) {
      return !!o && typeof o === 'object' && typeof o.vi === 'string' && typeof o.en === 'string' &&
        o.vi.trim() !== '' && o.en.trim() !== '';
    },
    /** Reads a number typed by a child, Vietnamese or English style. Returns an array of candidate values:
     *  [] = not a number, [v] = clear, [a, b] = ambiguous ("1.020" / "1,020": 1020 or 1.02?) - the caller accepts either
     *  if one is right, otherwise asks which one was meant. Spaces group thousands; several groups are unambiguous. */
    parseNumber: function (str) {
      var s = String(str == null ? '' : str).trim().replace(/[\s\u00a0\u202f]/g, '').replace(/\u2212/g, '-');
      if (!/^-?[\d.,]+$/.test(s) || !/\d/.test(s)) return [];
      var neg = s[0] === '-' ? -1 : 1; if (neg < 0) s = s.slice(1);
      var dots = (s.match(/\./g) || []).length, commas = (s.match(/,/g) || []).length;
      function num(x) { var v = parseFloat(x); return isFinite(v) ? [neg * v] : []; }
      if (!dots && !commas) return num(s);
      if (dots && commas) {                       // 1.020,5 (vi) or 1,020.5 (en): the LAST separator is the decimal mark
        var dec = s.lastIndexOf('.') > s.lastIndexOf(',') ? '.' : ',', grp = dec === '.' ? ',' : '.';
        var parts = s.split(dec);
        if (parts.length !== 2 || !new RegExp('^\\d{1,3}(\\' + grp + '\\d{3})+$').test(parts[0]) || !/^\d+$/.test(parts[1])) return [];
        return num(parts[0].split(grp).join('') + '.' + parts[1]);
      }
      var sep = dots ? '.' : ',', n = dots || commas, pieces = s.split(sep);
      if (pieces.some(function (x) { return x === ''; })) return [];
      var grouped = pieces[0].length <= 3 && pieces.slice(1).every(function (x) { return x.length === 3; });
      if (n > 1) return grouped ? num(pieces.join('')) : [];          // 1.020.000
      if (grouped && pieces[0] !== '0') {                              // 1.020 or 1,020: thousands or decimal?
        var a = num(pieces.join('')), b = num(pieces[0] + '.' + pieces[1]);
        return a.concat(b);
      }
      return num(pieces[0] + '.' + pieces[1]);                         // 1,5  0,25  3.6
    },
    /** Local calendar day key, e.g. "2026-11-28". */
    dayKey: function (date) {
      var d = date ? new Date(date) : new Date();
      var m = d.getMonth() + 1, day = d.getDate();
      return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
    },
    endOfDay: function (date) {
      var d = date ? new Date(date) : new Date();
      d.setHours(23, 59, 59, 999);
      return d;
    },
    /** Fisher-Yates; pass rng() for deterministic tests. Returns a new array. */
    shuffle: function (arr, rng) {
      var a = arr.slice(), r = rng || Math.random;
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(r() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    },
    /** Small seeded RNG (mulberry32) for reproducible shuffles in tests. */
    rng: function (seed) {
      var s = seed >>> 0;
      return function () {
        s += 0x6D2B79F5; var t = s;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
  };

  /** Clock indirection so tests (and the e2e "time travel") can move time: KL.now = function(){...}. */
  KL.now = function () { return new Date(); };
})(typeof window !== 'undefined' ? window : globalThis);

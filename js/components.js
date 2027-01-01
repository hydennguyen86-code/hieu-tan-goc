/* [Fable] Shared UI components (KL.ui). Browser only. Lessons never build these by hand:
 * they describe questions / figures / videos as data and the lesson runner calls these.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var doc = root.document;
  var t = KL.t, I = KL.i18n;
  var mounted = [];

  /** h('div.card.big', {id:'x', onclick: fn}, [child, 'text', null])
   *  Event names are lower-cased: the browser fires "click", so onClick must not listen for "Click". */
  function h(spec, attrs, children) {
    var parts = spec.split('.'), el = doc.createElement(parts[0] || 'div');
    if (parts.length > 1) el.className = parts.slice(1).join(' ');
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === 'text') el.textContent = v;
      else if (k === 'className') el.setAttribute('class', v);   // widgets write both names; an attribute called "className" paints nothing
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, v);
    });
    add(el, children);
    return el;
  }
  function add(el, children) {
    if (children == null) return el;
    if (!Array.isArray(children)) children = [children];
    children.forEach(function (c) {
      if (c == null || c === false) return;
      if (Array.isArray(c)) add(el, c);
      else el.appendChild(typeof c === 'string' ? doc.createTextNode(c) : c);
    });
    return el;
  }
  function bi(text, tag, cls) { return I.node(text, tag, cls); }
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }

  var ICONS = {
    home: 'M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    map: 'M6 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm12 12a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM6 9v3a4 4 0 0 0 4 4h5M18 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 6v6',
    cards: 'M4 7h12a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zm4-3h12a1 1 0 0 1 1 1v11',
    parent: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm-7 9a7 7 0 0 1 14 0zm15-10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zm1 3a5 5 0 0 1 4 5v2h-4',
    lock: 'M7 10V7a5 5 0 0 1 10 0v3m-11 0h12a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z',
    check: 'M4 12.5 9.5 18 20 6.5',
    cross: 'M6 6l12 12M18 6 6 18',
    star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.200 9.500l6.100-.900z',
    play: 'M8 5v14l11-7z',
    next: 'M5 12h14m-6-6 6 6-6 6',
    prev: 'M19 12H5m6-6-6 6 6 6',
    up: 'M12 19V5m-6 6 6-6 6 6',
    down: 'M12 5v14m-6-6 6 6 6-6',
    bulb: 'M9 18h6m-5 3h4M12 3a6 6 0 0 0-3.500 10.900V16h7v-2.100A6 6 0 0 0 12 3z',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-14v5l3 2',
    wifi: 'M2 8.500a15 15 0 0 1 20 0M5.500 12a10 10 0 0 1 13 0M9 15.500a5 5 0 0 1 6 0M12 19h.010',
    physics: 'M13 2 4 14h7l-1 8 9-12h-7z',
    chemistry: 'M9 3h6m-5 0v6L4.500 18.500A1.700 1.700 0 0 0 6 21h12a1.700 1.700 0 0 0 1.500-2.500L14 9V3M7.500 15h9',
    math: 'M4 7h6M7 4v6m7-3h6M5 15l4 4m0-4-4 4m9-3.500h6m-6 3h6',
    science: 'M12 21v-9m0 0C12 8 9 5 4 5c0 5 3 8 8 7zm0 3c0-3 2.500-6 8-6 0 4.500-3 7-8 6z',
    natsci: 'M12 21v-9m0 0C12 8 9 5 4 5c0 5 3 8 8 7zm0 3c0-3 2.500-6 8-6 0 4.500-3 7-8 6z',
    biology: 'M5 19C5 10 11 5 20 4c0 9-5 15-14 15zm0 0 8-8m-4 1v4m3-7v4',
    rocket: 'M12 3c3 2 5 5.500 5 9l-2 3H9l-2-3c0-3.500 2-7 5-9zm0 6a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zM9 15l-2 5 5-2 5 2-2-5',
    out: 'M14 4h6v6m0-6-9 9M10 6H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5',
    sound: 'M3 9.5h4l5-4.500v14l-5-4.500H3zm13 -.500a4 4 0 0 1 0 6m2.500-8.500a7.500 7.500 0 0 1 0 11',
    mute: 'M3 9.5h4l5-4.500v14l-5-4.500H3zm13.500 0 5 5m0-5-5 5',
    retry: 'M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500'
  };
  function icon(name, size) {
    var s = KL.svg.el('svg', { viewBox: '0 0 24 24', width: size || 22, height: size || 22, class: 'icon icon-' + name, 'aria-hidden': 'true', fill: name === 'play' || name === 'star' ? 'currentColor' : 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    s.appendChild(KL.svg.el('path', { d: ICONS[name] || ICONS.star }));
    return s;
  }

  function button(label, opts) {
    opts = opts || {};
    var b = h('button.btn' + (opts.kind ? '.btn-' + opts.kind : ''), { type: 'button', onclick: opts.onClick, disabled: opts.disabled, 'data-act': opts.act },
      [opts.icon ? icon(opts.icon, 20) : null, bi(label)]);
    return b;
  }

  /* ---------- read-aloud (grades 1–2, js/speak.js) ---------- */
  /** Small loudspeaker button that reads `what` (a Bi, an array of Bi, or a function returning one). Never answers anything. */
  function speakBtn(what, opts) {
    opts = opts || {};
    var b = h('button.speak-btn' + (opts.big ? '.speak-big' : ''), { type: 'button', 'data-act': opts.act || 'speak', 'aria-label': I.plain(t('speakListen')), title: I.plain(t('speakListen')) },
      [icon('sound', opts.big ? 26 : 20), opts.big ? bi(t(opts.label || 'speakAgain'), 'span') : null]);
    b.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (!KL.speak) return;
      b.classList.add('speak-on');
      KL.speak.say(typeof what === 'function' ? what() : what, { tag: typeof opts.tag === 'function' ? opts.tag() : opts.tag, onend: function () { b.classList.remove('speak-on'); } });
    });
    return b;
  }
  /** Inside a picture option: the picture, then the words. */
  function optBody(o) {
    if (!o.svg) return [h('span.opt-mark'), bi(o.text)];
    var pic = h('span.opt-pic');
    pic.innerHTML = o.svg;   // authored by us, validated like every lesson SVG
    var svg = pic.querySelector('svg');
    if (svg) { svg.setAttribute('aria-hidden', 'true'); svg.classList.add('kl-svg'); }
    return [pic, bi(o.text, 'span', 'opt-text')];
  }

  function callout(kind, text) {
    var titles = { model: 'modelNote', tip: 'tipNote', warning: 'warnNote', myth: 'mythNote', real: 'realNote' };
    return h('aside.callout.callout-' + kind, null, [bi(t(titles[kind] || 'tipNote'), 'div', 'callout-title'), bi(text, 'div', 'callout-body')]);
  }

  /* ---------- widgets ---------- */
  /** Mount a registered widget into host. ctx is passed to the factory (see SPEC 5.2). Never throws. */
  function mountWidget(name, host, ctx) {
    var factory = KL.widgets[name];
    host.classList.add('widget');
    host.setAttribute('data-widget', name);
    if (!factory) { host.appendChild(bi(t('widgetMissing'), 'p', 'muted')); KL.warn('Widget not registered: ' + name); return null; }
    var full = { lessonId: null, props: {}, done: function () {}, grade: null };
    Object.keys(ctx || {}).forEach(function (k) { full[k] = ctx[k]; });
    full.lang = I.getMode;
    var unsubs = [];
    full.onLang = function (fn) { unsubs.push(I.onChange(fn)); };
    var inst = null;
    try { inst = factory(host, full) || {}; }
    catch (e) {
      clear(host).appendChild(bi(t('widgetMissing'), 'p', 'muted'));
      KL.warn('Widget "' + name + '" failed: ' + (e && e.message));
      if (root.console) root.console.error(e);
      return null;
    }
    var entry = { destroy: function () {
      unsubs.forEach(function (u) { u(); });
      try { if (inst.destroy) inst.destroy(); } catch (e) { /* ignore */ }
    } };
    mounted.push(entry);
    return inst;
  }
  /** Register a cleanup function (listener, ResizeObserver, etc.) to run before the next view change. */
  function onUnmount(fn) {
    if (typeof fn === 'function') mounted.push({ destroy: fn });
  }
  /** Called by the router before every view change. */
  function destroyWidgets() {
    mounted.splice(0).forEach(function (m) { try { m.destroy(); } catch (e) { /* ignore */ } });
    if (KL.speak && KL.speak.stop) { try { KL.speak.stop(); } catch (e) { /* ignore */ } }
  }

  /** Figure = { svg | widget, props?, alt, caption? } */
  function figure(fig, ctx) {
    var box = h('div.figure-box');
    if (fig.svg) {
      box.innerHTML = fig.svg; // authored by us, validated: no scripts / events / external refs
      var svg = box.querySelector('svg');
      if (svg) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', I.plain(fig.alt)); svg.classList.add('kl-svg'); }
    } else if (fig.widget) {
      var c = {}; Object.keys(ctx || {}).forEach(function (k) { c[k] = ctx[k]; });
      c.props = fig.props || {};
      mountWidget(fig.widget, box, c);
    }
    return h('figure.figure', null, [box, fig.svg ? bi(t('figScroll'), 'div', 'fig-scroll-hint muted small') : null, fig.caption ? bi(fig.caption, 'figcaption') : null]);
  }

  /* ---------- videos ---------- */
  function videoCard(v) {
    var isSearch = v.kind === 'search';
    return h('a.video-card', { href: v.url, target: '_blank', rel: 'noopener noreferrer' }, [
      h('span.video-play', null, icon(isSearch ? 'out' : 'play', 22)),
      h('span.video-body', null, [
        bi(v.title, 'span', 'video-title'),
        h('span.video-meta', null, [
          h('span.chip', { text: v.lang === 'vi' ? 'Tiếng Việt' : 'English' }),
          h('span.chip.chip-plain', { text: v.source }),
          bi(t(isSearch ? 'videoSearch' : 'videoVerified'), 'span', 'chip ' + (isSearch ? 'chip-warn' : 'chip-ok'))
        ])
      ])
    ]);
  }
  function videoList(videos, opts) {
    opts = opts || {};
    if (!videos || !videos.length) return null;
    return h('section.videos' + (opts.compact ? '.videos-compact' : ''), null, [
      opts.title === false ? null : bi(opts.title || t('videos'), 'h3'),
      h('div.video-grid', null, videos.map(videoCard)),
      bi(t('videoNeedsNet'), 'p', 'muted small')
    ]);
  }

  /* ---------- PhET ---------- */
  function phetUrl(spec) { return 'https://phet.colorado.edu/sims/html/' + spec.sim + '/latest/' + spec.sim + '_' + spec.locale + '.html'; }
  function phet(spec) {
    var url = phetUrl(spec);
    var stage = h('div.phet-stage');
    var note = h('div.phet-note', { 'aria-live': 'polite' });
    var timer = null;
    function offline() { return root.navigator && root.navigator.onLine === false; }
    function showOffline() {
      clear(stage); clear(note);
      note.appendChild(h('div.fb.fb-info', null, [icon('wifi', 20), bi(t('phetOffline'))]));
    }
    function open() {
      clear(note);
      if (offline()) { showOffline(); return; }
      clear(stage);
      var frame = h('iframe.phet-frame', { src: url, title: I.plain(spec.title), allowfullscreen: true, loading: 'lazy', referrerpolicy: 'no-referrer' });
      var loaded = false;
      frame.addEventListener('load', function () { loaded = true; root.clearTimeout(timer); });
      stage.appendChild(frame);
      timer = root.setTimeout(function () {
        if (!loaded && stage.isConnected) note.appendChild(h('div.fb.fb-info', null, [icon('clock', 20), bi(t('phetSlow'))]));
      }, 12000);
    }
    var openBtn = button(t('phetOpen'), { kind: 'primary', icon: 'play', act: 'phet-open', onClick: open });
    var onOff = function () { if (stage.isConnected && stage.firstChild) showOffline(); };
    root.addEventListener('offline', onOff);
    onUnmount(function () { root.removeEventListener('offline', onOff); if (timer) root.clearTimeout(timer); });
    return h('section.phet', null, [
      h('div.phet-head', null, [bi(t('phetTitle'), 'h3'), bi(spec.title, 'p', 'phet-name')]),
      bi(spec.task, 'p'),
      h('div.row', null, [openBtn, h('a.btn.btn-ghost', { href: url, target: '_blank', rel: 'noopener noreferrer' }, [icon('out', 18), bi(t('phetNewTab'))])]),
      note, stage,
      bi(t('phetCredit'), 'p', 'muted small phet-credit')
    ]);
  }

  /* ---------- feedback ---------- */
  function fb(ok, parts) {
    return h('div.fb.' + (ok ? 'fb-ok' : 'fb-no'), null, [
      h('span.fb-icon', null, icon(ok ? 'check' : 'cross', 20)),
      h('div.fb-body', null, [bi(t(ok ? 'correct' : 'notYet'), 'strong', 'fb-title')].concat(parts))
    ]);
  }

  /* ---------- questions ----------
   * question(q, { saved, onResult({first, tries, done}), videos, shuffle, ctx, track: { profile, lessonId, step } })
   * `first` is true only if the very first evaluated attempt was right.
   * Anti-guessing (KL.guard, SPEC 12): a wrong answer LOCKS the question; the child must read the analysis of the
   * choice they made (timed), pass a short "why was it wrong?" gate, and only then may retry on reshuffled options
   * (or the next variant). Blind fast clicks are not evaluated at all. e2e hooks: el.klGate, [data-gate], [data-conf]. */
  function question(q, opts) {
    opts = opts || {};
    var G = KL.guard, track = opts.track || null, prof = track ? track.profile : {};
    var early = !!(opts.ctx && KL.isEarly && KL.isEarly(opts.ctx.grade));   // grades 1–2: read aloud, big buttons
    var noGate = early && opts.ctx.grade === 1;   // grade 1 cannot read: no written "why was it wrong?" gate (grade 2 keeps it, read aloud)
    var tag = 'q:' + (q.id || '');               // names the reading of this question (KL.speak), for the anti-guessing clock
    var saved = opts.saved || null;
    var tries = saved ? saved.tries : 0;
    var first = saved ? saved.first : null;
    var done = !!(saved && saved.done);
    var locked = false, variant = 0, shownAt = Date.now(), timers = [];
    var pkey = track ? G.pendingKey(track.mode, track.lessonId, q.id) : null;   // lock survives reloads / leaving the page
    var pending = track && !done ? G.getPending(prof, pkey) : null;
    function lastEntry() { var ms = prof.mistakes || []; for (var i = ms.length - 1; i >= 0; i--) if (ms[i].lesson === track.lessonId && ms[i].q === q.id && !ms[i].fast) return ms[i]; return null; }
    var variants = [q].concat((q.variants || []).map(function (v) { var o = {}; Object.keys(q).forEach(function (k) { o[k] = q[k]; }); Object.keys(v).forEach(function (k) { o[k] = v[k]; }); return o; }));
    var cur = q;
    var body = h('div.q-body');
    var out = h('div.q-feedback', { 'aria-live': 'polite' });
    var extra = h('div.q-extra');
    var promptHost = h('div.q-prompt-host', null, bi(q.prompt, 'p', 'q-prompt'));
    function script() { return [cur.prompt].concat(cur.options ? cur.options.map(function (o) { return o.text; }) : []); }
    var root_ = h('div.question.q-' + q.type + (early ? '.q-early' : ''), { 'data-qid': q.id || '', 'data-done': done ? '1' : '0', 'data-locked': '0' }, [
      h('div.q-head', null, [q.kind && !early ? bi(t('kind_' + q.kind), 'span', 'chip chip-kind') : null, promptHost, early ? speakBtn(script, { act: 'speak-q', tag: tag }) : null]),
      q.figure ? figure(q.figure, opts.ctx) : null,
      body, out, extra
    ]);
    try { // start the reading clock when the question actually scrolls into view
      var io = new root.IntersectionObserver(function (es) { if (es[0].isIntersecting) { shownAt = Date.now(); io.disconnect(); } }, { threshold: 0.4 });
      io.observe(root_);
      onUnmount(function () { io.disconnect(); });
    } catch (e) { /* older browsers: clock starts at render */ }
    onUnmount(function () { timers.splice(0).forEach(function (id) { root.clearTimeout(id); }); });

    function persist() { if (track) KL.store.save(); }
    function setLocked(v) { locked = v; root_.setAttribute('data-locked', v ? '1' : '0'); }
    function later(fn, ms) { var id = root.setTimeout(function () { if (root_.isConnected) fn(); }, ms); timers.push(id); return id; }
    var openRes = null;   // type 'open': { text, said, got, n } (what the child wrote, how many key points they ticked)
    function report() { if (opts.onResult) opts.onResult(openRes ? { first: first, tries: tries, done: done, open: openRes } : { first: first, tries: tries, done: done }); }
    function attempt(ok, optIdx) {
      tries++;
      if (first === null) first = ok;
      if (ok) done = true;
      root_.setAttribute('data-done', done ? '1' : '0');
      if (ok && track && G.getPending(prof, pkey)) G.clearPending(prof, pkey);   // e.g. items kept from an earlier wrong try
      var entry = null;
      if (track) {
        G.noteAnswer(prof, ok);
        if (!ok) entry = G.logMistake(prof, { lesson: track.lessonId, step: track.step, q: q.id, opt: optIdx, type: q.type, variant: variant });   // variant: which wording was on screen
      }
      report();
      if (!ok) showStuck();
      return entry;
    }
    function showStuck() {
      clear(extra);
      var need = KL.smartHelp && KL.smartHelp.missingLesson && KL.smartHelp.missingLesson(q, opts), at = tries;
      if (need && KL.loader) KL.loader.ensureLesson(need).then(function (ok) {   // a drill question: its help comes from a lesson not loaded yet
        if (ok && at === tries && root_.isConnected && root_.getAttribute('data-done') !== '1') showStuck();
      });
      var smart = KL.smartHelp && KL.smartHelp.render ? KL.smartHelp.render(q, opts) : null;
      if (smart) extra.appendChild(smart);
      else if (q.hint && tries >= 1) extra.appendChild(h('div.fb.fb-info', null, [icon('bulb', 20), h('div', null, [bi(t('hint'), 'strong'), bi(q.hint, 'div')])]));
      if (tries >= 2 && opts.videos && opts.videos.length) {
        var vids = KL.smartHelp && KL.smartHelp.sortVideos ? KL.smartHelp.sortVideos(opts.videos) : opts.videos;
        extra.appendChild(h('div.stuck', null, [bi(t('stuckVideo'), 'p'), videoList(vids.slice(0, 2), { compact: true, title: false })]));
      }
    }
    function explainNode() { return h('div.q-explain', null, [bi(t('explainWhy'), 'strong'), bi(cur.explain, 'span')]); }
    function finish(parts, spoken) {
      clear(out).appendChild(fb(true, (parts || []).concat([explainNode(), first === false ? bi(t('firstOnly'), 'div', 'muted small') : null,
        early ? speakBtn((spoken || []).concat([cur.explain])) : null])));
      clear(extra);
    }
    root_.klScript = script;   // the lesson runner reads this aloud ("Nghe lại", auto-read after a tap)
    root_.klTag = tag;
    /** Grades 1–2 hear the question: a tap while it is still being read, or right after, is a blind click. */
    function tooFastEarly() {
      if (!KL.speak) return Date.now() - shownAt < G.fastThresholdEarly();
      return KL.speak.readingTag() === tag || Date.now() - Math.max(shownAt, KL.speak.endedAt(tag)) < G.fastThresholdEarly();
    }
    /** Timed reading bar; calls next() when the minimum reading time has passed. */
    function readBar(text, next) {
      var ms = G.readTime(text), fill = h('span'), bar = h('div.readbar', { 'data-readbar': '1', role: 'progressbar', 'aria-label': I.plain(t('readFirst')) }, fill);
      fill.style.transitionDuration = ms + 'ms';
      later(function () { fill.style.width = '100%'; }, 30);
      later(next, ms + 40);
      return h('div.read-wrap', null, [bi(t('readFirst'), 'span', 'muted small'), bar]);
    }
    /** Non-mcq types: lock, timed read of the feedback, then an explicit "I read it" before retrying.
     *  keep (classify / order): what the child already got right, kept for the retry. It rides on the pending entry, so it
     *  survives a reload both while locked ({ type: 'ack', keep }) and after the acknowledgement ({ type: 'keep', keep }). */
    function lockRead(parts, text, unlock, keep) {
      setLocked(true);
      if (track) { G.setPending(prof, pkey, keep ? { type: 'ack', keep: keep } : { type: 'ack' }); persist(); }
      var slot = h('div');
      clear(out).appendChild(fb(false, parts.concat([bi(t('firstOnly'), 'div', 'muted small'), slot])));
      slot.appendChild(readBar(text, function () {
        clear(slot).appendChild(button(t('readAck'), { kind: 'primary', act: 'read-ack', onClick: function () {
          if (track) { G.noteAck(prof); if (keep) G.setPending(prof, pkey, { type: 'keep', keep: keep }); else G.clearPending(prof, pkey); persist(); }
          setLocked(false); clear(out); unlock();
        } }));
      }));
    }

    /** classify / order: a short id of the items on screen. Kept items are restored only when the very same items are shown. */
    function itemsSig() {
      var s = (q.items || []).map(function (it) { return (it.text ? it.text.vi + '|' + it.text.en : '') + '|' + (it.bucket || ''); }).join('#'), x = 5381;
      for (var i = 0; i < s.length; i++) x = ((x * 33) ^ s.charCodeAt(i)) >>> 0;
      return q.type + ':' + (q.items || []).length + ':' + x.toString(36);
    }
    function keptFrom(p) { return p && p.keep && p.keep.sig === itemsSig() ? p.keep : null; }
    /** One short line on the retry: the right items stay, fix only the rest. */
    function keptNote() {
      clear(out).appendChild(h('div.fb.fb-info', { 'data-kept-note': '1' }, [icon('check', 20), bi(t('keptRight')), early ? speakBtn(t('keptRight')) : null]));
    }
    var resumeUnlock = null;   // set by classify / order: what to redraw when a reloaded lock is acknowledged

    var render = {
      mcq: function () {
        var btns = [], conf = null;
        function draw() {
          clear(body); btns = []; conf = null;
          clear(promptHost).appendChild(bi(cur.prompt, 'p', 'q-prompt'));
          var order = cur.options.map(function (o, i) { return i; });
          if (q.shuffle !== false && opts.shuffle !== false) order = KL.util.shuffle(order);
          var needConf = !done && track && !early && G.needConfidence(prof);
          if (needConf) {
            body.appendChild(h('div.conf', { 'data-conf-row': '1' }, [bi(t('confAsk'), 'p', 'conf-title'),
              h('div.wk-seg', null, ['sure', 'maybe', 'guess'].map(function (c) {
                return h('button', { type: 'button', 'data-conf': c, 'aria-pressed': 'false', onclick: function (e) {
                  conf = c; body.querySelectorAll('[data-conf]').forEach(function (x) { x.setAttribute('aria-pressed', x === e.currentTarget ? 'true' : 'false'); });
                  btns.forEach(function (b) { b.disabled = false; });
                } }, bi(t('conf_' + c)));
              }))]));
          }
          var grid = early ? h('div.opt-grid' + (cur.options.length === 2 ? '.opt-grid-2' : '')) : body;
          if (early) body.appendChild(grid);
          order.forEach(function (idx) {
            var o = cur.options[idx];
            var b = h('button.opt' + (early ? '.opt-big' : '') + (o.svg ? '.opt-has-pic' : ''), { type: 'button', 'data-opt': idx, disabled: needConf ? true : null }, optBody(o));
            b.addEventListener('click', function () { choose(idx, b); });
            btns.push(b);
            grid.appendChild(early ? h('div.opt-cell', null, [b, speakBtn(o.text, { act: 'speak-opt' })]) : b);
          });
          shownAt = Date.now();
        }
        function choose(idx, b) {
          if (done || locked || b.disabled) return;
          var o = cur.options[idx];
          if (track && tries === 0 && (early ? tooFastEarly() : Date.now() - shownAt < G.fastThreshold(cur))) {   // blind click: not evaluated at all
            G.noteFast(prof);
            G.logMistake(prof, { lesson: track.lessonId, step: track.step, q: q.id, opt: null, type: 'mcq', fast: true });
            persist();
            var fastMsg = early ? t('earlyListenFirst') : t(G.needConfidence(prof) ? 'fastAgain' : 'fastNote');
            clear(out).appendChild(h('div.fb.fb-info', { 'data-fast': '1' }, [icon('clock', 20), bi(fastMsg)]));
            if (early && KL.speak) KL.speak.say([fastMsg].concat(script()), { tag: tag });   // "listen first", then the question again
            draw();
            return;
          }
          if (o.correct) {
            b.classList.add('opt-right');
            // only ONE reading: the lesson runner may read "right!" together with what the answer unlocks
            root_.klLastSaid = [t('earlyRight'), o.feedback];
            root_.klSpoken = false;              // the runner sets it when it reads "right!" together with what comes next
            attempt(true, idx);
            if (early && KL.speak && !root_.klSpoken) KL.speak.say(root_.klLastSaid);
            btns.forEach(function (x) { x.disabled = true; });
            finish([bi(o.feedback, 'div')], [t('earlyRight'), o.feedback]);
            return;
          }
          b.classList.add('opt-wrong');
          btns.forEach(function (x) { x.disabled = true; });
          setLocked(true);
          var entry = attempt(false, idx);
          if (track) { G.setPending(prof, pkey, { type: 'mcq', opt: idx, variant: variant }); persist(); }
          if (noGate) earlyAnalysis(idx, true); else analysis(idx, entry, early);
        }
        /** Grades 1–2: no written gate. The analysis is read aloud; "Try again" wakes up when BOTH the minimum
         *  pause has passed and the voice has finished (muted / no voice / error: the pause alone). */
        function earlyAnalysis(idx, speakNow) {
          var o = cur.options[idx], slot = h('div.early-retry'), timeUp = false, voiceDone = !speakNow || !KL.speak;
          clear(out).appendChild(h('div', { 'data-analysis': '1' }, fb(false, [bi(t('yourChoice'), 'div', 'muted small'), bi(o.text, 'div', 'chosen-text'),
            bi(o.feedback, 'div', 'analysis-text'), speakBtn([t('earlyNotYet'), o.feedback]), bi(t('firstOnly'), 'div', 'muted small'), slot])));
          function ready() {
            if (!timeUp || !voiceDone || slot.firstChild) return;
            slot.appendChild(button(t('earlyRetry'), { kind: 'primary', icon: 'retry', act: 'retry', onClick: function () {
              if (track) { G.noteAck(prof); G.clearPending(prof, pkey); persist(); }
              setLocked(false);
              variant = (variant + 1) % variants.length; cur = variants[variant];
              clear(out);
              draw();
              if (KL.speak) KL.speak.say(script(), { tag: tag });
            } }));
          }
          slot.appendChild(readBar(o.feedback, function () { clear(slot); timeUp = true; ready(); }));
          if (speakNow && KL.speak) KL.speak.say([t('earlyNotYet'), o.feedback], { onend: function () { voiceDone = true; if (root_.isConnected) ready(); } });
        }
        function analysis(idx, entry, speakNow) {
          var o = cur.options[idx], slot = h('div');
          clear(out).appendChild(h('div', { 'data-analysis': '1' }, fb(false, [bi(t('yourChoice'), 'div', 'muted small'), bi(o.text, 'div', 'chosen-text'),
            bi(o.feedback, 'div', 'analysis-text'), early ? speakBtn([t('earlyNotYet'), o.feedback]) : null, bi(t('firstOnly'), 'div', 'muted small'), slot])));
          slot.appendChild(readBar(o.feedback, function () { gate(idx, entry); }));
          if (early && speakNow && KL.speak) KL.speak.say([t('earlyNotYet'), o.feedback]);   // grade 2: the analysis is also read aloud
        }
        function gate(idx, entry) {
          var g = G.buildGate(cur, idx), correctIndex = -1;
          var box = h('div.gate', { 'data-gate': '1' }, [bi(t('gateTitle'), 'strong'), bi(g.prompt, 'p', 'gate-prompt'),
            early ? speakBtn([g.prompt].concat(g.options.map(function (x) { return x.text; })), { act: 'speak-gate' }) : null]);
          g.options.forEach(function (go, gi) {
            if (go.correct) correctIndex = gi;
            box.appendChild(h('button.opt.gate-opt', { type: 'button', 'data-g': gi, onclick: function () {
              if (go.correct) {
                if (track) { G.noteGate(prof, true); if (entry) entry.gate = 'pass'; G.clearPending(prof, pkey); persist(); }
                root_.klGate = null;
                setLocked(false);
                variant = (variant + 1) % variants.length; cur = variants[variant];
                clear(out).appendChild(h('div.fb.fb-info', { 'data-retry': '1' }, [icon('bulb', 20), bi(t('gatePassed'))]));
                draw();
              } else {
                if (track) { G.noteGate(prof, false); if (entry) entry.gate = 'fail'; persist(); }
                root_.klGate = null;
                analysis(idx, entry, early);
                out.insertBefore(h('div.fb.fb-info', { 'data-gate-fail': '1' }, [icon('bulb', 20), bi(t('gateFailed'))]), out.firstChild);
              }
            } }, [h('span.opt-mark'), bi(go.text)]));
            if (early) box.appendChild(speakBtn(go.text, { act: 'speak-gate-opt' }));   // grade 2: each reason can be heard
          });
          if (KL.ai && KL.ai.configured() && KL.ai.settings().gradeExplain) {   // optional: explain in your own words, AI comments (never replaces the gate)
            var ta = h('textarea.text-input.explain-own', { rows: 2, maxlength: 400, 'data-role': 'explain-own', 'aria-label': I.plain(t('explainOwn')) }), aiOut = h('div', { 'aria-live': 'polite' });
            box.appendChild(h('div.explain-box', null, [bi(t('explainOwn'), 'span', 'muted small'), ta, button(t('explainSend'), { kind: 'small', act: 'explain-send', onClick: function (e) {
              if (ta.value.trim().length < 8) { ta.focus(); return; }
              e.currentTarget.disabled = true;
              KL.ai.gradeExplanation({ grade: opts.ctx && opts.ctx.grade || '', question: cur.prompt.vi, chosen: cur.options[idx].text.vi, analysis: cur.options[idx].feedback.vi, text: ta.value })
                .then(function (txt) { clear(aiOut).appendChild(h('div.fb.fb-info', { 'data-ai-feedback': '1' }, [h('span', { text: txt }), bi(t('aiMade'), 'span', 'chip chip-warn')])); },
                  function (err) { clear(aiOut).appendChild(h('div.muted.small', { 'data-ai-feedback': 'err' }, bi(err.bi || t('gateReread')))); });
            } }), aiOut]));
          }
          root_.klGate = { correctIndex: correctIndex };
          clear(out).appendChild(box);   // the analysis is hidden now: the child answers from what they read
          box.appendChild(h('button.btn.btn-ghost.btn-small', { type: 'button', 'data-act': 'gate-reread', onclick: function () { root_.klGate = null; analysis(idx, entry, early); } }, bi(t('gateReread'))));
        }
        if (pending && pending.type === 'mcq' && variants[pending.variant || 0] && variants[pending.variant || 0].options[pending.opt]) {
          variant = pending.variant || 0; cur = variants[variant];
        } else if (pending && pending.type === 'mcq') pending = null;
        draw();
        if (done) {
          btns.forEach(function (b) { b.disabled = true; if (cur.options[+b.getAttribute('data-opt')].correct) b.classList.add('opt-right'); });
          finish([]);
        } else if (pending && pending.type === 'mcq') {   // came back (reload, Home then Back...) while still owing the gate: stay locked
          btns.forEach(function (b) { b.disabled = true; if (+b.getAttribute('data-opt') === pending.opt) b.classList.add('opt-wrong'); });
          setLocked(true); root_.setAttribute('data-resumed', '1');
          if (noGate) earlyAnalysis(pending.opt, false); else analysis(pending.opt, lastEntry(), false);
        }
      },

      multi: function () {
        var order = q.options.map(function (o, i) { return i; });
        if (q.shuffle !== false && opts.shuffle !== false) order = KL.util.shuffle(order);
        var btns = [];
        body.appendChild(bi(t('pickAll'), 'p', 'muted small'));
        order.forEach(function (idx) {
          var o = q.options[idx];
          var b = h('button.opt.opt-multi', { type: 'button', 'data-opt': idx, 'aria-pressed': 'false' }, [h('span.opt-mark'), bi(o.text)]);
          b.addEventListener('click', function () {
            if (done || locked) return;
            var on = b.getAttribute('aria-pressed') !== 'true';
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
            b.classList.remove('opt-wrong');
          });
          btns.push(b); body.appendChild(b);
        });
        var check = button(t('check'), { kind: 'primary', act: 'check', onClick: function () {
          if (done || locked) return;
          var wrongPicked = [], missed = 0;
          btns.forEach(function (b) {
            var o = q.options[+b.getAttribute('data-opt')], on = b.getAttribute('aria-pressed') === 'true';
            if (on && !o.correct) { wrongPicked.push(o); b.classList.add('opt-wrong'); }
            if (!on && o.correct) missed++;
          });
          if (!wrongPicked.length && !missed) { attempt(true); lock(); return; }
          var parts = wrongPicked.map(function (o) { return bi(o.feedback, 'div'); });
          if (missed) parts.push(bi(I.fmt({ vi: 'Con còn thiếu {n} ý đúng.', en: '{n} correct choice(s) still missing.' }, { n: missed }), 'div'));
          attempt(false);
          lockRead(parts, wrongPicked[0] ? wrongPicked[0].feedback : q.prompt, function () {});
        } });
        body.appendChild(h('div.row', null, check));
        function lock() {
          var parts = [];
          btns.forEach(function (b) {
            var o = q.options[+b.getAttribute('data-opt')];
            b.disabled = true;
            b.setAttribute('aria-pressed', o.correct ? 'true' : 'false');
            if (o.correct) { b.classList.add('opt-right'); parts.push(bi(o.feedback, 'div')); }
          });
          check.disabled = true;
          finish(parts);
        }
        if (done) lock();
      },

      /** Retry after a wrong try: every item that was already in its right place stays FIXED there (green, check mark, no
       *  arrows). The arrows of the other items jump over fixed places, so only the wrong items swap among the free places. */
      order: function () {
        var idxs = q.items.map(function (o, i) { return i; });
        var fixed = {};   // position -> true: right item in the right place on an earlier try, locked
        if (!done) { // shuffle, but never start in the solved order
          var guard = 0;
          do { idxs = KL.util.shuffle(idxs); guard++; } while (guard < 20 && idxs.every(function (v, i) { return v === i; }));
          var k = keptFrom(pending);
          if (k && Array.isArray(k.idxs) && k.idxs.length === idxs.length && k.idxs.slice().sort(function (x, y) { return x - y; }).every(function (v, i) { return v === i; })) {
            idxs = k.idxs.slice();
            (k.fixed || []).forEach(function (p) { if (idxs[p] === p) fixed[p] = true; });
          }
        }
        var list = h('ol.order-list');
        body.appendChild(bi(t('orderHelp'), 'p', 'muted small'));
        body.appendChild(list);
        function free(pos, dir) { for (var p = pos + dir; p >= 0 && p < idxs.length; p += dir) if (!fixed[p]) return p; return -1; }
        function draw(focus) {
          clear(list);
          idxs.forEach(function (idx, pos) {
            var kept = !done && !!fixed[pos];
            var up = h('button.icon-btn', { type: 'button', 'aria-label': 'up', 'data-move': 'up', disabled: done || kept || free(pos, -1) < 0 }, icon('up', 18));
            var down = h('button.icon-btn', { type: 'button', 'aria-label': 'down', 'data-move': 'down', disabled: done || kept || free(pos, 1) < 0 }, icon('down', 18));
            up.addEventListener('click', function () { if (!locked && !fixed[pos]) move(pos, -1, 'up'); });
            down.addEventListener('click', function () { if (!locked && !fixed[pos]) move(pos, 1, 'down'); });
            list.appendChild(h('li.order-item' + (q.items[idx].svg ? '.order-has-pic' : '') + (kept ? '.order-kept' : ''), kept ? { 'data-item': idx, 'data-kept': '1', title: I.plain(t('keptItem')) } : { 'data-item': idx },
              [h('span.order-moves', null, [up, down]), q.items[idx].svg ? h('span.order-pic', null, optBody(q.items[idx])) : bi(q.items[idx].text),
                kept ? h('span.kept-mark', { role: 'img', 'aria-label': I.plain(t('keptItem')) }, icon('check', 18)) : null]));
          });
          if (focus) {   // keyboard: stay on the card that just moved
            var li = list.children[focus.pos], btn = li && (li.querySelector('[data-move="' + focus.dir + '"]:not([disabled])') || li.querySelector('[data-move]:not([disabled])'));
            if (btn) btn.focus();
          }
        }
        function move(pos, dir, name) {
          var to = free(pos, dir);
          if (to < 0) return;
          var hadFocus = list.contains(doc.activeElement);
          var x = idxs[pos]; idxs[pos] = idxs[to]; idxs[to] = x;
          draw(hadFocus ? { pos: to, dir: name } : null);
        }
        var check = button(t('check'), { kind: 'primary', act: 'check', onClick: function () {
          if (done || locked) return;
          if (idxs.every(function (v, i) { return v === i; })) { attempt(true); check.disabled = true; draw(); finish([]); }
          else {
            idxs.forEach(function (v, i) { if (v === i) fixed[i] = true; });
            attempt(false); draw();
            var keep = Object.keys(fixed).length ? { sig: itemsSig(), idxs: idxs.slice(), fixed: Object.keys(fixed).map(Number) } : null;
            lockRead([bi(q.wrongFeedback, 'div')], q.wrongFeedback, function () { if (keep) keptNote(); }, keep);
          }
        } });
        draw();
        body.appendChild(h('div.row', null, check));
        if (done) { check.disabled = true; finish([]); }
        else if (Object.keys(fixed).length) {
          resumeUnlock = keptNote;
          if (pending && pending.type === 'keep') keptNote();
        }
      },

      numeric: function () {
        var input = h('input.num-input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': I.plain(t('yourAnswer')) });
        var tol = q.tolerance || 0;
        function evaluate(v) {
          var near = function (x, target, extra) { return Math.abs(x - target) <= Math.max(tol, extra || 0) + 1e-9; };
          if (near(v, q.answer)) { attempt(true); input.disabled = true; check.disabled = true; finish([]); return; }
          var hit = (q.commonErrors || []).filter(function (c) { return near(v, c.value, Math.max(Math.abs(c.value) * 0.005, c.tolerance || 0)); })[0];
          var text = hit ? hit.feedback : q.wrongFeedback;
          attempt(false);
          input.disabled = true;
          lockRead([bi(text, 'div')], text, function () { input.disabled = false; input.value = ''; input.focus(); });
        }
        function show(v) { return String(v).replace('.', ','); }
        function go() {
          if (done || locked) return;
          var cand = KL.util.parseNumber(input.value);
          if (!cand.length) { clear(out).appendChild(h('div.fb.fb-info', { 'data-num-bad': '1' }, bi(t('numBad')))); input.focus(); return; }
          var right = cand.filter(function (v) { return Math.abs(v - q.answer) <= tol + 1e-9; });
          if (right.length) { evaluate(right[0]); return; }
          if (cand.length > 1) {   // "1.020": 1020 or 1,02? Ask instead of guessing and locking the question on a notation slip
            clear(out).appendChild(h('div.fb.fb-info', { 'data-num-ask': '1' }, [h('div', null, [bi(t('numAsk'), 'div'), h('div.wk-seg', null, cand.map(function (v, i) {
              return h('button', { type: 'button', 'data-num-pick': i, onclick: function () { clear(out); evaluate(v); } }, h('span', { text: show(v) + (I.getMode() === 'vi' ? '' : '  (' + String(v) + ')') }));
            }))])]));
            return;
          }
          evaluate(cand[0]);
        }
        var check = button(t('check'), { kind: 'primary', act: 'check', onClick: go });
        input.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
        // iPhone's decimal keypad has no minus key: from grade 6 (negative numbers) and on Toán 7 generated questions a ± button
        // flips the sign. It is shown on EVERY such question, so it never hints that the answer is negative.
        var signed = q.num === 'real' || !!(opts.ctx && opts.ctx.grade >= 6);
        var flip = signed ? h('button.btn.btn-ghost.num-sign', { type: 'button', 'data-act': 'num-sign', 'aria-label': I.plain(t('numSign')), onclick: function () {
          if (input.disabled) return;
          var v = input.value.replace(/^\s+/, '');
          input.value = /^[-\u2212]/.test(v) ? v.replace(/^[-\u2212]\s*/, '') : '\u2212' + v;
          input.focus();
        } }, h('span', { text: '±' })) : null;
        body.appendChild(h('div.row.num-row', null, [bi(t('yourAnswer'), 'label'), flip, input, q.unit ? bi(q.unit, 'span', 'num-unit') : null, check]));
        if (done && flip) flip.disabled = true;
        if (done) { input.value = String(q.answer).replace('.', ','); input.disabled = true; check.disabled = true; finish([]); }
      },

      /** Free answer in the child's own words (SPEC §3 'open'). Never locks: write (or say it aloud to a parent), then see the
       *  key points and tick the ones they said, then read the model answer. first = every key point ticked. */
      open: function () {
        var pointsDone = KL.ui.openPoints;
        var ta = h('textarea.text-input.open-input', { rows: 3, maxlength: 600, 'data-role': 'open-input', 'aria-label': I.plain(t('openMine')) });
        var tip = h('div'), checkHost = h('div.open-check', { 'data-open-check': '1' });
        var showBtn = button(t('openShow'), { kind: 'primary', act: 'open-show', onClick: function () {
          if (ta.value.trim().length < 8) { clear(tip).appendChild(h('div.fb.fb-info', { 'data-open-short': '1' }, bi(t('openShort')))); ta.focus(); return; }
          reveal(false);
        } });
        var saidBtn = button(t('openSaid'), { kind: 'ghost', act: 'open-said', onClick: function () { reveal(true); } });
        var row = h('div.row', null, [showBtn, saidBtn]);
        body.appendChild(bi(t('openHelp'), 'p', 'muted small'));
        body.appendChild(ta); body.appendChild(tip); body.appendChild(row); body.appendChild(checkHost);
        function modelBox() { return h('div.open-model', { 'data-open-model': '1' }, [bi(t('openModel'), 'strong'), bi(q.model, 'div')]); }
        function mine(text, said) { return said ? bi(t('openWasSaid'), 'div', 'muted small') : h('div.open-mine', null, [bi(t('openMine'), 'span', 'muted small'), h('div', { text: text })]); }
        function reveal(said) {
          clear(tip);
          ta.disabled = true; showBtn.disabled = true; saidBtn.disabled = true; row.hidden = true;
          var boxes = q.points.map(function (pt, i) {
            var cb = h('input', { type: 'checkbox', 'data-point': i });
            return { cb: cb, el: h('label.open-point', null, [cb, bi(pt, 'span')]) };
          });
          var aiOut = h('div', { 'aria-live': 'polite' });
          var aiBtn = (!said && KL.ai && KL.ai.configured() && KL.ai.gradeOpen) ? button(t('openAsk'), { kind: 'small', act: 'open-ai', onClick: function (e) {
            e.currentTarget.disabled = true;
            KL.ai.gradeOpen({ grade: opts.ctx && opts.ctx.grade || '', question: q.prompt.vi, points: q.points.map(function (p) { return p.vi; }), model: q.model.vi, text: ta.value })
              .then(function (txt) { clear(aiOut).appendChild(h('div.fb.fb-info', { 'data-ai-feedback': '1' }, [h('span', { text: txt }), bi(t('aiMade'), 'span', 'chip chip-warn')])); },
                function (err) { clear(aiOut).appendChild(h('div.muted.small', { 'data-ai-feedback': 'err' }, bi(err.bi || t('openAiFail')))); });
          } }) : null;
          clear(checkHost).appendChild(h('div', null, [bi(t(said ? 'openTickSaid' : 'openTick'), 'strong'),
            h('div.open-points', null, boxes.map(function (b) { return b.el; })), aiBtn, aiOut,
            h('div.row', null, button(t('openDone'), { kind: 'primary', act: 'open-done', onClick: function () {
              var ticks = boxes.map(function (b) { return b.cb.checked; }), got = ticks.filter(Boolean).length;
              boxes.forEach(function (b) { b.cb.disabled = true; });
              tries++; if (first === null) first = got === q.points.length;
              done = true; root_.setAttribute('data-done', '1');
              openRes = { text: said ? '' : ta.value.trim().slice(0, 600), said: said, got: got, n: q.points.length, ticks: ticks };
              if (track) G.noteAnswer(prof, first);
              report();
              clear(checkHost);
              end(openRes);
            } }))]));
        }
        function end(r) {
          var score = bi(t('openScore', { got: r.got, n: r.n }), 'div', 'open-score');
          clear(out).appendChild(h('div.fb.fb-ok', { 'data-open-done': '1' }, [h('span.fb-icon', null, icon('check', 20)),
            h('div.fb-body', null, [bi(t('openThanks'), 'strong', 'fb-title'), mine(r.text, r.said), score,
              pointsDone(q.points, r.ticks), modelBox(), explainNode()])]));
        }
        if (done) {
          var s = (saved && saved.open) || { text: '', said: true, got: q.points.length, n: q.points.length };
          if (s.text) ta.value = s.text;
          ta.disabled = true; row.hidden = true; end(s);
        }
      },

      /** Retry after a wrong try: cards already in the right group stay there, locked (green, check mark, not clickable);
       *  only the misplaced cards go back to the pool. */
      classify: function () {
        var place = {}; // item index -> bucket id
        var kept = {};  // item index -> true: right group on an earlier try, locked
        var selected = null;
        var pool = h('div.cl-pool'), zones = h('div.cl-zones');
        body.appendChild(bi(t('classifyHelp'), 'p', 'muted small'));
        body.appendChild(pool); body.appendChild(zones);
        var order = KL.util.shuffle(q.items.map(function (o, i) { return i; }));
        if (done) q.items.forEach(function (it, i) { place[i] = it.bucket; });
        else {
          var k = keptFrom(pending);
          if (k) (k.items || []).forEach(function (i) { if (q.items[i]) { kept[i] = true; place[i] = q.items[i].bucket; } });
        }
        function chip(i) {
          var isKept = !done && !!kept[i], kids = q.items[i].svg ? optBody(q.items[i]) : [bi(q.items[i].text)];
          if (isKept) kids = [h('span.kept-mark', { role: 'img', 'aria-label': I.plain(t('keptItem')) }, icon('check', 16))].concat(kids);
          var c = h('button.cl-item' + (selected === i ? '.cl-sel' : '') + (q.items[i].svg ? '.cl-has-pic' : '') + (isKept ? '.cl-kept' : ''),
            isKept ? { type: 'button', 'data-item': i, 'data-kept': '1', disabled: true, title: I.plain(t('keptItem')) } : { type: 'button', 'data-item': i, disabled: done }, kids);
          c.addEventListener('click', function () {
            if (done || locked || kept[i]) return;
            if (place[i]) { delete place[i]; selected = i; } else selected = selected === i ? null : i;
            draw();
          });
          return c;
        }
        function draw() {
          clear(pool); clear(zones);
          order.forEach(function (i) { if (!place[i]) pool.appendChild(chip(i)); });
          q.buckets.forEach(function (b) {
            var z = h('div.cl-zone', { 'data-bucket': b.id, role: 'button', tabindex: '0' }, [bi(b.label, 'div', 'cl-zone-title'),
              h('div.cl-zone-items', null, order.filter(function (i) { return place[i] === b.id; }).map(chip))]);
            function drop(e) {
              if (done || locked || selected === null) return;
              if (e.target.closest && e.target.closest('.cl-item:not(.cl-kept)')) return;   // a tap on a kept card still drops into its group
              place[selected] = b.id; selected = null; draw();
            }
            z.addEventListener('click', drop);
            z.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); drop(e); } });
            zones.appendChild(z);
          });
          check.disabled = done || Object.keys(place).length < q.items.length;
        }
        var check = button(t('check'), { kind: 'primary', act: 'check', onClick: function () {
          if (done || locked) return;
          var wrong = [];
          q.items.forEach(function (it, i) { if (place[i] !== it.bucket) wrong.push(i); else kept[i] = true; });
          if (!wrong.length) { attempt(true); draw(); finish([]); return; }
          var parts = wrong.map(function (i) { return h('div', null, [bi(q.items[i].text, 'strong'), doc.createTextNode(': '), bi(q.items[i].feedback)]); });
          attempt(false);
          draw();
          var keep = Object.keys(kept).length ? { sig: itemsSig(), items: Object.keys(kept).map(Number) } : null;
          lockRead(parts, q.items[wrong[0]].feedback, function () { wrong.forEach(function (i) { delete place[i]; }); draw(); if (keep) keptNote(); }, keep);
        } });
        body.appendChild(h('div.row', null, check));
        draw();
        if (done) finish([]);
        else if (Object.keys(kept).length) {
          resumeUnlock = function () { draw(); keptNote(); };
          if (pending && pending.type === 'keep') keptNote();
        }
      }
    };
    (render[q.type] || function () { body.appendChild(h('p', { text: 'Unknown question type: ' + q.type })); })();
    if (pending && pending.type === 'ack' && !done && q.type !== 'mcq') { root_.setAttribute('data-resumed', '1'); lockRead([bi(t('resumeLocked'), 'div')], q.wrongFeedback || q.prompt, resumeUnlock || function () {}, keptFrom(pending)); }
    if (done && track && G.getPending(prof, pkey)) { G.clearPending(prof, pkey); }
    return root_;
  }

  /* ---------- memory card ---------- */
  /** flipCard(card, { onFlip }) -> element. card = { front, back, figure? } */
  function flipCard(card, opts) {
    opts = opts || {};
    var early = !!(opts.ctx && KL.isEarly && KL.isEarly(opts.ctx.grade));
    var back = h('div.fc-back', { hidden: true }, [bi(card.back, 'div', 'fc-text'), early ? speakBtn(card.back) : null, card.figure ? figure(card.figure, opts.ctx) : null]);
    var flipBtn = button(t('flip'), { kind: 'primary', act: 'flip', onClick: function () {
      back.hidden = false; flipBtn.hidden = true; el.classList.add('fc-open');
      if (early && KL.speak) KL.speak.say(card.back);
      if (opts.onFlip) opts.onFlip();
    } });
    var el = h('div.flashcard', null, [h('div.fc-front', null, [bi(card.front, 'div', 'fc-text'), early ? speakBtn(card.front) : null]), h('div.row.center', null, flipBtn), back]);
    el.klScript = function () { return back.hidden ? [card.front] : [card.back]; };
    // think first: the flip button wakes up only after a moment proportional to the question's length
    var think = Math.round(Math.max(1500, Math.min(4000, String(card.front.vi).length * 30)) * KL.guard.config.timeScale);
    flipBtn.disabled = true;
    root.setTimeout(function () { flipBtn.disabled = false; }, think);
    return el;
  }

  /** Four rating buttons with the FSRS interval preview. onRate('again'|'hard'|'good'|'easy') */
  function ratingBar(preview, onRate, opts) {
    if (opts && opts.early) {   // grades 1–2: two big buttons, "not yet" (FSRS again) and "I remember" (FSRS good)
      return h('div.rating.rating-early', null, h('div.rating-row', null, ['again', 'good'].map(function (r) {
        return h('button.rate.rate-big.rate-' + r, { type: 'button', 'data-rate': r, onclick: function () { onRate(r); } },
          [icon(r === 'good' ? 'check' : 'retry', 28), bi(t('rate2_' + r), 'span', 'rate-label')]);
      })));
    }
    return h('div.rating', null, [
      bi(t('rateHow'), 'p', 'rating-title'),
      h('div.rating-row', null, ['again', 'hard', 'good', 'easy'].map(function (r) {
        return h('button.rate.rate-' + r, { type: 'button', 'data-rate': r, onclick: function () { onRate(r); } },
          [bi(t('rate_' + r), 'span', 'rate-label'), preview ? bi(t('inDays', { n: preview[r] }), 'span', 'rate-days') : null]);
      }))
    ]);
  }

  function termTable(terms) {
    return h('section.terms', null, [bi(t('terms'), 'h3'),
      h('div.term-grid', null, terms.map(function (tm) {
        return h('div.term', null, [h('span.term-vi', { lang: 'vi', text: tm.vi }), h('span.term-en', { lang: 'en', text: tm.en }),
          tm.note ? bi(tm.note, 'span', 'term-note') : null]);
      }))]);
  }

  /** Lesson-specific CSS: widgets call KL.ui.addStyle('<lessonId>', '.xx-foo{...}') once. Prefix class names with a short lesson tag. */
  function addStyle(id, css) {
    var sid = 'kl-style-' + id;
    if (doc.getElementById(sid)) return;
    var st = doc.createElement('style'); st.id = sid; st.textContent = css;
    doc.head.appendChild(st);
  }

  function statusChip(state) { return bi(t('st_' + state), 'span', 'chip st st-' + state); }

  function toast(text, kind) {
    var host = doc.getElementById('toasts');
    if (!host) return;
    var el = h('div.toast' + (kind ? '.toast-' + kind : ''), { role: 'status' }, bi(text));
    host.appendChild(el);
    root.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 4200);
  }

  /** Shared title panel for the learning dashboard routes. */
  function pageBanner(title, symbol, description, actions) {
    return h('header.page-banner', null, [
      h('span.page-emblem', { 'aria-hidden': 'true' }, icon(symbol, 30)),
      h('div.page-banner-title', null, [
        bi(title, 'h1'),
        description ? bi(description, 'p') : null
      ]),
      actions ? h('div.page-banner-actions', null, actions) : null
    ]);
  }

  /** Key points of an own-words answer: ticked ones with a check, missing ones marked "not yet" (ticks unknown: plain list). */
  function openPoints(points, ticks) {
    return h('div.open-points-done', null, points.map(function (pt, i) {
      var st = !ticks ? '' : ticks[i] ? '.op-yes' : '.op-no';
      return h('div.op-row' + st, { 'data-point-done': ticks ? (ticks[i] ? '1' : '0') : '' }, [ticks ? icon(ticks[i] ? 'check' : 'retry', 18) : null, bi(pt, 'div')]);
    }));
  }

  KL.ui = { openPoints: openPoints, addStyle: addStyle, h: h, add: add, bi: bi, clear: clear, icon: icon, pageBanner: pageBanner, button: button, callout: callout, figure: figure,
    mountWidget: mountWidget, onUnmount: onUnmount, destroyWidgets: destroyWidgets, videoCard: videoCard, videoList: videoList,
    phet: phet, phetUrl: phetUrl, question: question, flipCard: flipCard, ratingBar: ratingBar, speakBtn: speakBtn, optBody: optBody,
    termTable: termTable, statusChip: statusChip, toast: toast, feedback: fb };
})(typeof window !== 'undefined' ? window : globalThis);

/* [rewrite-r1] p7-sound-reflection widgets (SPEC.md section 5.2).
 *
 * "p7-sound-reflection/echo-lab": the child stands next to the sound source (a clap) and drags a wall
 * (or a slider) anywhere from 1 m to 60 m away and picks the wall surface. The lab shows
 *   - the out-and-back path of the reflected sound: 2 x d
 *   - the delay of the reflection behind the direct sound: t = 2d / v (v about 340 m/s in air)
 *   - an illustrative strength of the reflection (surface reflection fraction and spreading with distance)
 *   - whether the model says the two arrive "blended", "borderline" or "separate" (an echo).
 * Bands: below 1/15 s (the mark the Vietnamese textbook uses) blended; 1/15 s to 0.1 s borderline (sources and
 * listeners differ); 0.1 s and more separate. The lesson's model callout says these are rough marks, not laws.
 * Optional real sound (Web Audio, only after a click): a short clap, then the reflection after the real delay.
 *
 * "p7-sound-reflection/sonar": a ship pings a hidden sea floor; the child reads the round-trip time and
 * works out the depth h = v x t / 2 with v about 1,500 m/s in sea water.
 * Pure models: KL.widgets['p7-sound-reflection/echo-lab'].model and ['.../sonar'].model (tests/p7-sound-reflection.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var V_AIR = 340;          // m/s, rounded (about 343 m/s at 20 degrees C)
  var V_SEA = 1500;         // m/s, rounded value for sea water
  var BLEND_S = 1 / 15;     // below this the model treats the reflection as blended into the direct sound
  var CLEAR_S = 0.1;        // from here the model calls it a clear, separate echo
  var D_MIN = 1, D_MAX = 60;
  var FAINT_DB = -42;       // illustrative: quieter than this the echo is "very faint"
  // Illustrative fraction of the sound ENERGY sent back by each surface (real values depend on pitch and material).
  var SURFACES = [
    { id: 'tile', R: 0.95, name: { vi: 'Tường gạch men', en: 'Tiled wall' } },
    { id: 'glass', R: 0.9, name: { vi: 'Cửa kính', en: 'Glass panes' } },
    { id: 'curtain', R: 0.45, name: { vi: 'Rèm nhung dày', en: 'Thick velvet curtain' } },
    { id: 'foam', R: 0.15, name: { vi: 'Mút xốp tiêu âm', en: 'Acoustic foam' } }
  ];

  function surface(id) { return SURFACES.filter(function (s) { return s.id === id; })[0] || SURFACES[0]; }

  var model = {
    V_AIR: V_AIR, V_SEA: V_SEA, BLEND_S: BLEND_S, CLEAR_S: CLEAR_S, D_MIN: D_MIN, D_MAX: D_MAX, SURFACES: SURFACES, surface: surface,
    /** Length of the reflected path when the source is beside the listener: to the wall and back. */
    path: function (d) { return 2 * d; },
    /** How much later the reflection arrives than the direct sound (s). */
    delay: function (d, v) { return 2 * d / (v || V_AIR); },
    /** Distance to the reflecting surface from the round-trip time: d = v x t / 2. */
    distance: function (t, v) { return (v || V_AIR) * t / 2; },
    /** Echo level compared with the direct sound 1 m from the source (dB): surface loss + spreading over 2d. Illustrative. */
    levelDb: function (d, sid) { return 10 * Math.log10(surface(sid).R) - 20 * Math.log10(Math.max(1, 2 * d)); },
    /** Illustrative 0-1 strength used for bar heights and the optional sound. */
    strength: function (d, sid) { return Math.max(0.03, Math.min(1, (model.levelDb(d, sid) + 50) / 50)); },
    /** 'blend' | 'edge' | 'echo' from the delay only. */
    band: function (d, v) {
      var t = model.delay(d, v);
      return t < BLEND_S - 1e-12 ? 'blend' : t < CLEAR_S - 1e-12 ? 'edge' : 'echo';
    },
    faint: function (d, sid) { return model.levelDb(d, sid) < FAINT_DB; },
    /** Smallest wall distance for a given delay mark (m). */
    minDistance: function (tMark, v) { return model.distance(tMark, v); }
  };

  function num(n, d) {
    var s = (Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
    return { vi: s.replace('.', ','), en: s };
  }

  /* ---------- shared optional audio: a short noise burst ("clap") ---------- */
  function makeAudio() {
    var AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) throw new Error('no Web Audio');
    var ac = new AC(), len = Math.round(ac.sampleRate * 0.03), buf = ac.createBuffer(1, len, ac.sampleRate), data = buf.getChannelData(0);
    var seed = 11;
    for (var i = 0; i < len; i++) { seed = (seed * 16807) % 2147483647; data[i] = (seed / 2147483647 * 2 - 1) * Math.exp(-i / (len / 5)); }
    return {
      ac: ac,
      clap: function (when, gain) {
        var src = ac.createBufferSource(), g = ac.createGain();
        src.buffer = buf; g.gain.value = gain; src.connect(g); g.connect(ac.destination); src.start(when);
      },
      close: function () { try { ac.close(); } catch (e) { /* ignore */ } }
    };
  }

  /* ======================= echo lab ======================= */
  function echoLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 640, H = 418, PX = 70, WX0 = 96, WX1 = 600, SCENE_Y = 52, GROUND = 160;
    var TL_X0 = 70, TL_X1 = 610, TL_Y = 350, TL_H = 70, TL_MAX = 0.3;    // timeline: 0 to 300 ms
    var OUT = '#2563eb', BACK = '#ea580c';
    var st = { d: 3, sid: 'tile' };
    var seen = { bands: {}, at: {}, near: false, claps: 0 }, audio = null, soundOn = false;
    var anim = null;   // { t } slow-motion wavefront

    KL.ui.addStyle('p7-sound-reflection', '.sr-row{display:flex;gap:.6rem;align-items:center;flex-wrap:wrap;margin-top:.5rem}' +
      '.sr-row .wk-range{flex:1;min-width:180px}.sr-on{border-color:var(--subj,#2563eb)!important;background:var(--subj-soft,#dbeafe)!important}' +
      '.sr-in{width:7.5rem;min-height:40px;border:2px solid var(--line);border-radius:12px;padding:.3rem .6rem;font-size:1rem;font-weight:800}');

    function wx(d) { return WX0 + (WX1 - WX0) * (d - D_MIN) / (D_MAX - D_MIN); }
    function tx(t) { return TL_X0 + (TL_X1 - TL_X0) * Math.min(t, TL_MAX) / TL_MAX; }

    var svg = S.create(W, H, { alt: { vi: 'Con đứng cạnh chỗ vỗ tay, phía trước là một bức vách kéo được. Mũi tên xanh là âm đi tới vách, mũi tên cam là âm dội về. Bên dưới là thước thời gian: vạch đầu là âm trực tiếp, vạch sau là âm phản xạ.', en: 'You stand next to the clap, with a wall in front that you can drag. The blue arrow is sound going to the wall, the orange arrow is sound coming back. Below is a time ruler: the first spike is the direct sound, the second is the reflected sound.' } });
    var mkOut = S.arrowMarker(svg, OUT), mkBack = S.arrowMarker(svg, BACK);
    svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc' }));
    svg.appendChild(el('rect', { x: 0, y: GROUND, width: W, height: 8, fill: '#d6d3d1' }));
    // the listener (also the clapper)
    svg.appendChild(el('circle', { cx: PX, cy: 70, r: 14, fill: '#fde68a', stroke: C.ink, 'stroke-width': 2.5 }));
    svg.appendChild(el('path', { d: 'M' + PX + ',84 L' + PX + ',126 M' + PX + ',126 L' + (PX - 12) + ',' + GROUND + ' M' + PX + ',126 L' + (PX + 12) + ',' + GROUND +
      ' M' + PX + ',96 L' + (PX + 20) + ',90 M' + PX + ',96 L' + (PX + 22) + ',100', stroke: C.ink, 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }));
    svg.appendChild(S.biText(PX, 26, { vi: 'Con vỗ tay', en: 'You clap' }, { size: 14, weight: 800, fill: C.ink }));
    var gRays = el('g'), gWall = el('g', { 'data-role': 'wall', 'aria-label': KL.i18n.plain({ vi: 'Bức vách, kéo sang trái phải hoặc dùng phím mũi tên', en: 'The wall: drag left or right, or use the arrow keys' }) });
    var gDist = el('g'), gTL = el('g'), gFront = el('g');
    [gRays, gDist, gWall, gFront, gTL].forEach(function (n) { svg.appendChild(n); });

    // static timeline frame and bands
    var stat = el('g'); svg.insertBefore(stat, gTL);
    function band(t0, t1, fill, label, en, row) {
      stat.appendChild(el('rect', { x: tx(t0), y: TL_Y - TL_H - 8, width: tx(t1) - tx(t0), height: TL_H + 8, fill: fill }));
      stat.appendChild(S.biText((tx(t0) + tx(t1)) / 2, TL_Y - TL_H - 14 - (row || 0) * 26, { vi: label, en: en }, { size: 13, weight: 700, fill: C.ink }));
    }
    band(0, BLEND_S, '#e2e8f0', 'hoà vào', 'blended');
    band(BLEND_S, CLEAR_S, '#fef3c7', 'ranh giới', 'borderline', 1);
    band(CLEAR_S, TL_MAX, '#dcfce7', 'tách thành tiếng vang', 'heard as an echo');
    stat.appendChild(el('line', { x1: TL_X0, y1: TL_Y, x2: TL_X1, y2: TL_Y, stroke: C.muted, 'stroke-width': 2.5 }));
    for (var k = 0; k <= 6; k++) {
      var xx = tx(k * 0.05);
      stat.appendChild(el('line', { x1: xx, y1: TL_Y, x2: xx, y2: TL_Y + 7, stroke: C.muted, 'stroke-width': 2.5 }));
      stat.appendChild(el('text', { x: xx, y: TL_Y + 24, 'text-anchor': 'middle', 'font-size': 13, fill: C.muted, text: (k * 50) + ' ms' }));
    }
    stat.appendChild(S.biText(TL_X1, TL_Y + 44, { vi: 'thời gian kể từ lúc vỗ tay (1 ms = 0,001 s)', en: 'time after the clap (1 ms = 0.001 s)' }, { size: 13, fill: C.muted, anchor: 'end' }));

    var readout = h('div.wk-readout');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var slider = h('input.wk-range', { type: 'range', min: D_MIN, max: D_MAX, step: 0.5, value: st.d, 'data-role': 'distance',
      'aria-label': KL.i18n.plain({ vi: 'Khoảng cách từ con tới vách (m)', en: 'Distance from you to the wall (m)' }) });
    slider.addEventListener('input', function () { setD(parseFloat(slider.value)); });
    var clapBtn = h('button.wk-btn', { type: 'button', 'data-role': 'clap', onclick: clap }, bi({ vi: 'Vỗ tay (xem chậm)', en: 'Clap (slow motion)' }));
    var soundBtn = h('button.wk-btn', { type: 'button', 'data-role': 'sound', onclick: toggleSound });
    function drawSoundBtn() {
      KL.ui.clear(soundBtn).appendChild(bi(soundOn ? { vi: 'Âm thật: đang bật', en: 'Real sound: on' } : { vi: 'Âm thật: đang tắt (bấm để bật)', en: 'Real sound: off (press to turn on)' }));
      soundBtn.classList.toggle('sr-on', soundOn);
    }
    function seg() {
      var boxEl = h('div.wk-seg', { role: 'group', 'data-role': 'surface' });
      function paint() {
        KL.ui.clear(boxEl);
        SURFACES.forEach(function (s) {
          boxEl.appendChild(h('button', { type: 'button', 'aria-pressed': st.sid === s.id ? 'true' : 'false', 'data-value': s.id,
            onclick: function () { st.sid = s.id; paint(); draw(); } }, bi(s.name)));
        });
      }
      paint();
      return h('div.wk-group', null, [bi({ vi: 'Bề mặt của vách', en: 'Wall surface' }, 'span', 'wk-label'), boxEl]);
    }
    host.appendChild(svg);
    host.appendChild(h('div.wk-group', null, [bi({ vi: 'Khoảng cách tới vách (kéo vách trên hình hoặc kéo thanh này)', en: 'Distance to the wall: drag the wall or this slider' }, 'span', 'wk-label'),
      h('div.sr-row', null, [slider])]));
    host.appendChild(h('div.wk-controls', null, [seg()]));
    host.appendChild(h('div.sr-row', null, [clapBtn, soundBtn]));
    host.appendChild(readout); host.appendChild(msg);
    drawSoundBtn();

    S.drag(svg, gWall, {
      move: function (p) { setD(D_MIN + (p.x - WX0) / (WX1 - WX0) * (D_MAX - D_MIN)); },
      key: function (dx) { setD(st.d + dx * 0.5); }
    });

    function setD(d) {
      d = Math.max(D_MIN, Math.min(D_MAX, Math.round(d * 2) / 2));
      if (d === st.d) return;
      st.d = d; slider.value = String(d); draw();
    }

    function wallPattern(x, s) {
      var g = el('g'), top = SCENE_Y, hgt = GROUND - SCENE_Y;
      var fills = { tile: '#e2e8f0', glass: '#dbeafe', curtain: '#9f1239', foam: '#78716c' };
      g.appendChild(el('rect', { x: x, y: top, width: 22, height: hgt, fill: fills[s.id], stroke: C.ink, 'stroke-width': 2.5 }));
      var i;
      if (s.id === 'tile') for (i = 1; i < 6; i++) g.appendChild(el('line', { x1: x, y1: top + i * hgt / 6, x2: x + 22, y2: top + i * hgt / 6, stroke: '#64748b', 'stroke-width': 2 }));
      if (s.id === 'glass') g.appendChild(el('line', { x1: x + 6, y1: top + 14, x2: x + 16, y2: top + 40, stroke: '#ffffff', 'stroke-width': 3 }));
      if (s.id === 'curtain') for (i = 0; i < 3; i++) g.appendChild(el('path', { d: 'M' + (x + 4 + i * 7) + ',' + top + ' q4,' + (hgt / 4) + ' 0,' + (hgt / 2) + ' q-4,' + (hgt / 4) + ' 0,' + (hgt / 2), stroke: '#fecdd3', 'stroke-width': 2, fill: 'none' }));
      if (s.id === 'foam') { var d = 'M' + x + ',' + top; for (i = 0; i <= 10; i++) d += ' L' + (x - 7) + ',' + (top + i * hgt / 10 + hgt / 20) + ' L' + x + ',' + (top + (i + 1) * hgt / 10); g.appendChild(el('path', { d: d, fill: '#a8a29e', stroke: C.ink, 'stroke-width': 2 })); }
      // grab handle
      g.appendChild(el('rect', { x: x - 10, y: top - 6, width: 42, height: hgt + 12, fill: 'transparent' }));
      return g;
    }

    function draw() {
      var d = st.d, s = surface(st.sid), x = wx(d), t = model.delay(d), str = model.strength(d, st.sid), bnd = model.band(d), faint = model.faint(d, st.sid);
      S.clear(gWall); gWall.appendChild(wallPattern(x, s));
      gWall.appendChild(x < 250 ? S.biText(x + 32, SCENE_Y + 14, s.name, { size: 13, weight: 800, fill: C.ink, anchor: 'start' }) : S.biText(x + 11, SCENE_Y - 22, s.name, { size: 13, weight: 800, fill: C.ink }));
      S.clear(gRays);
      var tip = Math.max(PX + 30, x - 4);
      gRays.appendChild(el('line', { x1: PX + 26, y1: 88, x2: tip, y2: 88, stroke: OUT, 'stroke-width': 4, 'marker-end': mkOut }));
      gRays.appendChild(el('line', { x1: tip, y1: 112, x2: PX + 26, y2: 112, stroke: BACK, 'stroke-width': Math.max(1.5, 1.5 + 6 * str), 'stroke-dasharray': '9 6', opacity: 0.35 + 0.65 * str, 'marker-end': mkBack }));
      S.clear(gDist);
      gDist.appendChild(el('line', { x1: PX, y1: GROUND + 22, x2: x, y2: GROUND + 22, stroke: C.ink, 'stroke-width': 2.5 }));
      gDist.appendChild(el('line', { x1: PX, y1: GROUND + 14, x2: PX, y2: GROUND + 30, stroke: C.ink, 'stroke-width': 2.5 }));
      gDist.appendChild(el('line', { x1: x, y1: GROUND + 14, x2: x, y2: GROUND + 30, stroke: C.ink, 'stroke-width': 2.5 }));
      var lx = Math.max(PX + 70, Math.min(W - 80, (PX + x) / 2));
      gDist.appendChild(S.biText(lx, GROUND + 50, { vi: 'd = ' + num(d, 1).vi + ' m', en: 'd = ' + num(d, 1).en + ' m' }, { size: 15, weight: 800, fill: C.ink }));
      // timeline spikes
      S.clear(gTL);
      gTL.appendChild(el('rect', { x: tx(0), y: TL_Y - TL_H, width: 7, height: TL_H, fill: OUT }));
      gTL.appendChild(S.biText(tx(0) + 10, TL_Y - TL_H + 26, { vi: 'âm trực tiếp', en: 'direct' }, { size: 13, weight: 800, fill: OUT, anchor: 'start' }));
      var ex = tx(t), eh = Math.max(4, TL_H * str);
      if (t <= TL_MAX) {
        gTL.appendChild(el('rect', { x: ex, y: TL_Y - eh, width: 7, height: eh, fill: BACK }));
        var labRight = ex < TL_X1 - 120;
        gTL.appendChild(S.biText(labRight ? ex + 10 : ex - 4, TL_Y - eh - 6 < TL_Y - TL_H + 26 ? TL_Y - 10 : TL_Y - eh - 6, { vi: 'âm phản xạ', en: 'reflected' }, { size: 13, weight: 800, fill: BACK, anchor: labRight ? 'start' : 'end' }));
      }

      KL.ui.clear(readout);
      [
        { vi: 'Đường âm dội: 2 × ' + num(d, 1).vi + ' = ' + num(2 * d, 1).vi + ' m', en: 'Reflected path: 2 × ' + num(d, 1).en + ' = ' + num(2 * d, 1).en + ' m' },
        { vi: 'Trễ sau âm trực tiếp: ' + num(t * 1000, 0).vi + ' ms (' + num(t, 3).vi + ' s)', en: 'Delay after the direct sound: ' + num(t * 1000, 0).en + ' ms (' + num(t, 3).en + ' s)' },
        { vi: 'Bề mặt dội lại khoảng ' + Math.round(s.R * 100) + '% năng lượng âm (minh hoạ)', en: 'The surface sends back about ' + Math.round(s.R * 100) + '% of the sound energy (illustrative)' }
      ].forEach(function (r) { readout.appendChild(bi(r, 'span', 'wk-value')); });

      var text = bnd === 'blend'
        ? { vi: 'Âm phản xạ về chỉ sau ' + num(t * 1000, 0).vi + ' ms, chưa tới 1/15 s nên hoà vào âm trực tiếp. Tai chỉ nghe một tiếng, có thể to hơn và "đầy" hơn.', en: 'The reflection arrives only ' + num(t * 1000, 0).en + ' ms later, under 1/15 s: it blends into the direct sound. You hear one sound, perhaps louder and fuller.' }
        : bnd === 'edge'
          ? { vi: 'Vùng ranh giới (từ 1/15 s đến 0,1 s). Có người tách được hai tiếng, có người không. Tiếng vỗ ngắn dễ tách hơn tiếng nói kéo dài.', en: 'Borderline (1/15 s to 0.1 s): some people can split the two sounds, some cannot. A short clap is easier to split than drawn-out speech.' }
          : { vi: 'Âm phản xạ về sau ' + num(t * 1000, 0).vi + ' ms, đủ muộn để nghe thành một tiếng riêng. Đó là tiếng vang.', en: 'The reflection arrives ' + num(t * 1000, 0).en + ' ms later: late enough to be heard as a separate sound, an echo.' };
      if (faint) text = { vi: text.vi + ' Nhưng âm dội rất yếu nên giữa tiếng ồn xung quanh, con có thể không nghe ra.', en: text.en + ' But the reflection is very weak: with other noise around you may not notice it.' };
      if (t > TL_MAX) text = { vi: text.vi + ' (Vạch cam đã ra ngoài thước 300 ms.)', en: text.en + ' (The orange spike is beyond the 300 ms ruler.)' };
      KL.ui.clear(msg).appendChild(bi(text));
      msg.setAttribute('data-key', bnd + (faint ? '-faint' : ''));

      // explore tasks (ids match lesson.js steps.explore.tasks)
      seen.bands[bnd] = 1;
      var key = String(d);
      seen.at[key] = seen.at[key] || {}; seen.at[key][st.sid] = 1;
      if (seen.bands.blend && seen.bands.edge && seen.bands.echo) ctx.done('threshold');
      var ds = Object.keys(seen.at).map(Number).filter(function (v) { return v >= 5; });
      if (ds.some(function (a) { return ds.some(function (b) { return Math.abs(b - 2 * a) < 1e-9; }); })) ctx.done('double');
      Object.keys(seen.at).forEach(function (k2) {
        if (Number(k2) < 17) return;
        var rs = Object.keys(seen.at[k2]).map(function (id) { return surface(id).R; });
        if (Math.max.apply(null, rs) >= 0.9 && Math.min.apply(null, rs) <= 0.45) ctx.done('surface');
      });
    }

    function clap() {
      anim = { t: 0 };
      seen.claps++;
      if (st.d < 5) ctx.done('near');
      if (soundOn && audio) {
        try {
          if (audio.ac.state === 'suspended' && audio.ac.resume) audio.ac.resume();
          var now = audio.ac.currentTime + 0.05;
          audio.clap(now, 0.35);
          audio.clap(now + model.delay(st.d), 0.35 * model.strength(st.d, st.sid));
          seen.heard = seen.heard || {}; seen.heard[model.band(st.d)] = 1;
          if (seen.heard.blend && seen.heard.echo) ctx.done('listen');
        } catch (e) { /* ignore */ }
      }
    }
    function toggleSound() {
      try {
        if (!audio) audio = makeAudio();
        soundOn = !soundOn;
        if (soundOn && audio.ac.state === 'suspended' && audio.ac.resume) audio.ac.resume();
      } catch (e) {
        audio = null; soundOn = false;
        KL.ui.clear(msg).appendChild(bi({ vi: 'Máy này không phát được âm thanh. Không sao, thước thời gian vẫn cho con thấy đủ.', en: 'This device cannot play sound. No problem: the time ruler still shows everything.' }));
      }
      drawSoundBtn();
    }

    // slow-motion wavefront: 1 real second shows SLOW x less; sound needs 2d/340 s, shown at least 1.6 s long
    function frame(dt) {
      if (!anim) return;
      var total = model.delay(st.d), showFor = Math.max(1.6, total * 12);
      anim.t += dt / showFor;
      S.clear(gFront);
      if (anim.t >= 1) { anim = null; return; }
      var x = wx(st.d), u = anim.t, fx = u < 0.5 ? PX + 26 + (x - PX - 26) * u * 2 : x - (x - PX - 26) * (u - 0.5) * 2, fy = u < 0.5 ? 88 : 112;
      gFront.appendChild(el('circle', { cx: fx, cy: fy, r: 8, fill: u < 0.5 ? OUT : BACK, stroke: '#fff', 'stroke-width': 2.5 }));
      gFront.appendChild(el('line', { x1: tx(total * u), y1: TL_Y - TL_H - 8, x2: tx(total * u), y2: TL_Y + 4, stroke: C.ink, 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }));
    }

    draw();
    var stop = S.animate(host, frame);
    return { destroy: function () { stop(); if (audio) audio.close(); audio = null; } };
  }
  echoLab.model = model;

  /* ======================= sonar ======================= */
  var DEPTHS = [300, 450, 600, 750, 900, 1200, 1500];
  var sonarModel = {
    V_SEA: V_SEA, DEPTHS: DEPTHS,
    /** Round-trip time of a ping to a floor `h` metres down (s). */
    roundTrip: function (hm) { return 2 * hm / V_SEA; },
    /** Depth from the round-trip time (m). */
    depth: function (t) { return V_SEA * t / 2; },
    /** Feedback key for a typed depth `g` when the floor is `hm` down: 'ok' | 'double' | 'air' | 'off'. */
    judge: function (g, hm) {
      var t = sonarModel.roundTrip(hm), near = function (a, b) { return Math.abs(a - b) <= Math.max(2, 0.02 * b); };
      if (near(g, hm)) return 'ok';
      if (near(g, V_SEA * t)) return 'double';
      if (near(g, V_AIR * t / 2) || near(g, V_AIR * t)) return 'air';
      return 'off';
    }
  };

  function sonar(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 640, H = 270, SEA = 60, SHIP_X = 200;
    var idx = 2, pinged = false, solved = false, anim = null;
    var svg = S.create(W, H, { alt: { vi: 'Một con tàu trên mặt biển phát sóng âm xuống đáy biển. Độ sâu bị che, con phải tự tính từ thời gian sóng đi và về.', en: 'A ship on the sea sends a sound pulse down to the sea floor. The depth is hidden; you work it out from the round-trip time.' } });
    svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: SEA, fill: '#e0f2fe' }));
    svg.appendChild(el('rect', { x: 0, y: SEA, width: W, height: H - SEA, fill: '#1e3a8a' }));
    svg.appendChild(el('path', { d: 'M' + (SHIP_X - 60) + ',' + (SEA - 18) + ' L' + (SHIP_X + 60) + ',' + (SEA - 18) + ' L' + (SHIP_X + 44) + ',' + (SEA + 6) + ' L' + (SHIP_X - 44) + ',' + (SEA + 6) + ' Z', fill: '#f8fafc', stroke: C.ink, 'stroke-width': 2.5 }));
    svg.appendChild(el('rect', { x: SHIP_X - 20, y: SEA - 36, width: 36, height: 18, fill: '#fca5a5', stroke: C.ink, 'stroke-width': 2.5 }));
    svg.appendChild(S.biText(SHIP_X + 150, 28, { vi: 'Máy phát và thu sóng ở đáy tàu', en: 'Transmitter and receiver under the hull' }, { size: 13, weight: 700, fill: C.ink }));
    var gFloor = el('g'), gPulse = el('g');
    svg.appendChild(gFloor); svg.appendChild(gPulse);
    var info = h('div.wk-readout');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'sonar-msg' });
    var input = h('input.sr-in', { type: 'text', inputmode: 'decimal', 'data-role': 'sonar-depth', 'aria-label': KL.i18n.plain({ vi: 'Độ sâu con tính được (m)', en: 'The depth you worked out (m)' }) });
    var pingBtn = h('button.wk-btn', { type: 'button', 'data-role': 'ping', onclick: ping }, bi({ vi: 'Phát sóng', en: 'Send a ping' }));
    var checkBtn = h('button.wk-btn', { type: 'button', 'data-role': 'sonar-check', onclick: check }, bi({ vi: 'Kiểm tra', en: 'Check' }));
    var nextBtn = h('button.wk-btn', { type: 'button', 'data-role': 'sonar-next', onclick: function () { idx = (idx + 3) % DEPTHS.length; pinged = false; solved = false; input.value = ''; draw(); say(null); } }, bi({ vi: 'Đổi chỗ biển khác', en: 'Try another spot' }));
    host.appendChild(svg);
    host.appendChild(h('div.sr-row', null, [pingBtn, bi({ vi: 'Độ sâu (m):', en: 'Depth (m):' }, 'span', 'wk-label'), input, checkBtn, nextBtn]));
    host.appendChild(info); host.appendChild(msg);

    function floorY() { return SEA + 40 + (H - SEA - 60) * DEPTHS[idx] / 1500; }
    function draw() {
      S.clear(gFloor);
      var y = floorY(), d = 'M0,' + (y + 6);
      for (var x = 0; x <= W; x += 40) d += ' L' + x + ',' + (y + ((x / 40) % 2 ? -6 : 6));
      gFloor.appendChild(el('path', { d: d + ' L' + W + ',' + H + ' L0,' + H + ' Z', fill: '#a16207', stroke: '#713f12', 'stroke-width': 2.5 }));
      gFloor.appendChild(S.biText(SHIP_X + 150, (SEA + y) / 2 + 6, solved ? { vi: 'sâu ' + DEPTHS[idx] + ' m', en: DEPTHS[idx] + ' m deep' } : { vi: 'sâu ? m', en: '? m deep' }, { size: 16, weight: 800, fill: '#ffffff' }));
      KL.ui.clear(info);
      info.appendChild(bi(pinged ? { vi: 'Thời gian sóng đi xuống rồi dội về: t = ' + num(sonarModel.roundTrip(DEPTHS[idx]), 1).vi + ' s', en: 'Time for the pulse to go down and come back: t = ' + num(sonarModel.roundTrip(DEPTHS[idx]), 1).en + ' s' }
        : { vi: 'Bấm "Phát sóng" để đo thời gian đi và về', en: 'Press "Send a ping" to measure the round-trip time' }, 'span', 'wk-value'));
      info.appendChild(bi({ vi: 'Âm đi trong nước biển khoảng 1 500 m/s', en: 'Sound in sea water: about 1,500 m/s' }, 'span', 'wk-value'));
    }
    function say(key) {
      var T = {
        ok: { vi: 'Đúng! Sóng đi quãng đường 2h trong thời gian t, nên h = 1 500 × t : 2.', en: 'Right! The pulse covers 2h in time t, so h = 1,500 × t / 2.' },
        double: { vi: 'Con vừa tính quãng đường cả đi lẫn về. Đáy biển chỉ cách tàu một nửa quãng đó.', en: 'That is the whole down-and-back distance. The floor is only half of that away.' },
        air: { vi: 'Con đang dùng tốc độ âm trong không khí. Sóng này đi trong nước biển, nhanh hơn nhiều.', en: 'You are using the speed of sound in air. This pulse travels in sea water, which is much faster.' },
        off: { vi: 'Chưa khớp. Sóng đi 1 500 m mỗi giây, trong t giây đi bao xa? Đáy biển cách tàu bao nhiêu phần của quãng đó?', en: 'Not yet. The pulse covers 1,500 m each second; how far in t seconds? What part of that is the depth?' },
        first: { vi: 'Hãy bấm "Phát sóng" trước để có thời gian t.', en: 'Press "Send a ping" first to get the time t.' },
        nan: { vi: 'Con hãy nhập một con số (mét).', en: 'Please type a number (metres).' }
      };
      KL.ui.clear(msg);
      if (key) { msg.appendChild(bi(T[key])); msg.setAttribute('data-key', key); } else msg.removeAttribute('data-key');
    }
    function ping() { anim = { u: 0 }; }
    function check() {
      if (!pinged) return say('first');
      var c = KL.util && KL.util.parseNumber ? KL.util.parseNumber(input.value) : [parseFloat(input.value)];
      c = c.filter(function (v) { return isFinite(v); });
      if (!c.length) return say('nan');
      var keys = c.map(function (v) { return sonarModel.judge(v, DEPTHS[idx]); });
      var key = keys.indexOf('ok') >= 0 ? 'ok' : keys[0];
      if (key === 'ok') { solved = true; draw(); if (ctx && ctx.done) ctx.done('sonar'); }
      say(key);
    }
    function frame(dt) {
      if (!anim) return;
      anim.u += dt / 1.8;
      S.clear(gPulse);
      if (anim.u >= 1) { anim = null; pinged = true; draw(); return; }
      var y0 = SEA + 8, y1 = floorY() - 6, u = anim.u, y = u < 0.5 ? y0 + (y1 - y0) * u * 2 : y1 - (y1 - y0) * (u - 0.5) * 2;
      gPulse.appendChild(el('path', { d: 'M' + (SHIP_X - 30) + ',' + y + ' Q' + SHIP_X + ',' + (y + (u < 0.5 ? 14 : -14)) + ' ' + (SHIP_X + 30) + ',' + y, stroke: u < 0.5 ? '#7dd3fc' : '#fdba74', 'stroke-width': 4, fill: 'none' }));
    }
    draw();
    var stop = S.animate(host, frame);
    return { destroy: function () { stop(); } };
  }
  sonar.model = sonarModel;

  KL.registerWidget('p7-sound-reflection/echo-lab', echoLab);
  KL.registerWidget('p7-sound-reflection/sonar', sonar);
})(typeof window !== 'undefined' ? window : globalThis);

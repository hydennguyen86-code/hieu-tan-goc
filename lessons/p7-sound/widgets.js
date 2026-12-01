/* [Opus-B] p7-sound widgets (SPEC.md section 5.2).
 *
 * "p7-sound/air-row": a loudspeaker membrane in front of rows of "air particles".
 *   The membrane vibrates; each particle copies the membrane's motion LATER, delayed by distance / wave speed.
 *   So compressions and rarefactions travel to the ear while every particle only shakes about its own place.
 *   Changing amplitude or frequency only reaches the ear after the travel time (the change itself travels).
 *   "Pump out the air" thins the particles to none: the membrane still vibrates but nothing carries it.
 * Everything on screen is slowed down hundreds of times and exaggerated (illustrative, stated in the lesson).
 * The pure model is KL.widgets['p7-sound/air-row'].model (unit-tested in tests/p7-sound.test.js).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var AMPS = [
    { id: 'small',  px: 2, gain: 0.02, name: { vi: 'Nhỏ', en: 'Small' } },
    { id: 'medium', px: 4, gain: 0.04, name: { vi: 'Vừa', en: 'Medium' } },
    { id: 'large',  px: 8, gain: 0.08, name: { vi: 'Lớn', en: 'Large' } }
  ];
  // Display frequencies are slowed-down stand-ins; "real" is the tone the lesson talks about (and plays, if asked).
  var FREQS = [
    { id: 'low',  disp: 0.3, real: 220, name: { vi: 'Thấp (trầm)', en: 'Low' } },
    { id: 'mid',  disp: 0.6, real: 440, name: { vi: 'Vừa', en: 'Medium' } },
    { id: 'high', disp: 1.2, real: 880, name: { vi: 'Cao (bổng)', en: 'High' } }
  ];
  var V_DISP = 110;        // on-screen wave speed, px per second (slow motion)
  var V_AIR = 340;         // real speed of sound in air at room temperature, about, m/s
  var DB_BASE = 50;        // illustrative level for the small amplitude
  var RATE = 120;          // history samples per second
  var HISTORY_S = 8;       // seconds of membrane history kept

  /** Membrane history: the source of every particle's motion. Pure (no DOM), testable. */
  function Source() {
    var n = RATE * HISTORY_S, buf = [], head = 0, phase = 0, acc = 0, time = 0;
    for (var i = 0; i < n; i++) buf.push({ s: 0, a: -1, f: -1 });
    var cur = { s: 0, a: -1, f: -1 };
    return {
      /** Advance by dt seconds. cfg = { on, amp (index), freq (index) }. */
      step: function (dt, cfg) {
        acc += dt; time += dt;
        while (acc >= 1 / RATE) {
          acc -= 1 / RATE;
          if (cfg.on) {
            phase += 2 * Math.PI * FREQS[cfg.freq].disp / RATE;
            cur = { s: AMPS[cfg.amp].px * Math.sin(phase), a: cfg.amp, f: cfg.freq };
          } else {
            phase = 0;
            cur = { s: 0, a: -1, f: -1 };
          }
          buf[head] = cur; head = (head + 1) % n;
        }
        return cur;
      },
      /** What the membrane was doing `delay` seconds ago: { s (px), a, f } (a = f = -1 when it was silent). */
      at: function (delay) {
        var k = Math.round(delay * RATE);
        if (k < 0) k = 0;
        if (k >= n) return { s: 0, a: -1, f: -1 };
        return buf[(head - 1 - k + n * 2) % n];
      },
      now: function () { return cur; },
      time: function () { return time; }
    };
  }

  var model = {
    AMPS: AMPS, FREQS: FREQS, V_DISP: V_DISP, V_AIR: V_AIR, Source: Source,
    /** Travel time from the membrane to a point `dist` away (seconds, display units). Same for every amplitude and frequency. */
    delay: function (dist, speed) { return dist / (speed || V_DISP); },
    /** Displacement of a particle `dist` from the membrane: it repeats the membrane's motion, later. */
    displacement: function (src, dist, air) { return air > 0 ? src.at(model.delay(dist)).s : 0; },
    /** Wavelength = speed / frequency (display or real units, as long as they match). */
    wavelength: function (speed, freq) { return speed / freq; },
    /** Illustrative loudness: doubling the amplitude adds about 6 dB (20 x log10 2). */
    decibels: function (ampIndex) { return Math.round(DB_BASE + 20 * Math.log10(AMPS[ampIndex].px / AMPS[0].px)); },
    /** Real tone for the chosen frequency (Hz) and whether a person hears it (about 20 Hz to 20 000 Hz). */
    realHz: function (freqIndex) { return FREQS[freqIndex].real; },
    audible: function (hz) { return hz >= 20 && hz <= 20000; },
    /** Real travel time of sound in air over `metres` (s). */
    airTime: function (metres) { return metres / V_AIR; },
    /** Largest squeeze between neighbours, as a fraction of the wavelength: must stay below 1 or particles would cross. */
    strain: function (ampPx, speed, freq) { return 2 * Math.PI * ampPx / model.wavelength(speed, freq); }
  };

  function airRow(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi, C = S.colors;
    var W = 640, H = 384, XS = 74, X_END = 556, ROW0 = 58, ROWS = 6, ROW_GAP = 28, COL_GAP = 10;
    var EAR_X = 596, EAR_Y = ROW0 + (ROWS - 1) * ROW_GAP / 2;
    var GX0 = 70, GX1 = 610, GY = 326, GH = 26;            // oscillation graph of the red particle
    var RED_COL = 22, RED_ROW = 2;
    var cfg = { on: false, amp: 1, freq: 1 };
    var air = 1, airTarget = 1;                             // fraction of air left in the box
    var src = Source();
    var heardA = {}, heardF = {}, redCycles = 0, redPrevSign = 0;
    var trace = [], lastSig = '', audio = null;

    KL.ui.addStyle('p7-sound', '.snd-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}.snd-row .wk-btn{flex:0 1 auto}' +
      '.snd-btn-on{border-color:var(--subj,#2563eb)!important;background:var(--subj-soft,#dbeafe)!important}');

    var svg = S.create(W, H, { alt: { vi: 'Màng loa rung trước các hàng hạt không khí; một hạt màu đỏ; tai ở bên phải; đồ thị dao động của hạt đỏ ở dưới.', en: 'A loudspeaker membrane vibrating in front of rows of air particles; one red particle; an ear on the right; the red particle\'s vibration graph below.' } });
    svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#f8fafc' }));
    var box = el('rect', { x: XS + 6, y: ROW0 - 20, width: X_END - XS + 6, height: (ROWS - 1) * ROW_GAP + 40, rx: 12, fill: '#eef6ff', stroke: '#bfdbfe', 'stroke-width': 2.5 });
    svg.appendChild(box);
    svg.appendChild(S.biText(W / 2, 22, { vi: 'Chỗ các hạt dồn sát là vùng nén, chỗ thưa là vùng dãn.', en: 'Where particles crowd together: compression. Where they spread out: rarefaction.' }, { size: 14, weight: 700, fill: C.ink }));

    // speaker
    svg.appendChild(el('rect', { x: 8, y: EAR_Y - 34, width: 30, height: 68, rx: 6, fill: '#334155' }));
    svg.appendChild(el('path', { d: 'M38,' + (EAR_Y - 22) + ' L62,' + (EAR_Y - 50) + ' L62,' + (EAR_Y + 50) + ' L38,' + (EAR_Y + 22) + ' Z', fill: '#64748b' }));
    var membrane = el('line', { y1: EAR_Y - 52, y2: EAR_Y + 52, stroke: '#0f172a', 'stroke-width': 6, 'stroke-linecap': 'round' });
    svg.appendChild(membrane);
    svg.appendChild(S.biText(36, EAR_Y + 78, { vi: 'Màng loa', en: 'Membrane' }, { size: 13, weight: 700, fill: C.ink }));

    // particles
    var parts = [], redRest = null;
    var seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; XS + 12 + c * COL_GAP <= X_END; c++) {
        var x0 = XS + 12 + c * COL_GAP + (r % 2 ? COL_GAP / 2 : 0), y0 = ROW0 + r * ROW_GAP + (rnd() - 0.5) * 6;
        if (x0 > X_END) continue;
        var isRed = c === RED_COL && r === RED_ROW;
        var dot = el('circle', { cx: x0, cy: y0, r: isRed ? 6.5 : 4, fill: isRed ? C.red : '#3b82f6', stroke: isRed ? '#7f1d1d' : 'none', 'stroke-width': isRed ? 2 : 0 });
        parts.push({ x0: x0, y0: y0, dist: x0 - XS, node: dot, keep: rnd(), red: isRed });
        if (isRed) redRest = { x: x0, y: y0, dist: x0 - XS };
      }
    }
    // the red particle's rest position marker sits under the particles
    svg.appendChild(el('line', { x1: redRest.x, y1: redRest.y - 13, x2: redRest.x, y2: redRest.y + 13, stroke: C.red, 'stroke-width': 2.5, 'stroke-dasharray': '3 3' }));
    parts.forEach(function (p) { if (!p.red) svg.appendChild(p.node); });
    parts.forEach(function (p) { if (p.red) svg.appendChild(p.node); });
    svg.appendChild(S.biText(redRest.x, ROW0 + (ROWS - 1) * ROW_GAP + 36, { vi: 'vạch đứt = chỗ cũ của hạt đỏ', en: 'dashed mark = red particle\'s home' }, { size: 13, weight: 700, fill: C.red }));

    // ear + level meter
    svg.appendChild(el('path', { d: 'M' + (EAR_X + 26) + ',' + (EAR_Y - 30) + ' C' + (EAR_X - 6) + ',' + (EAR_Y - 40) + ' ' + (EAR_X - 14) + ',' + (EAR_Y + 6) + ' ' + (EAR_X + 6) + ',' + (EAR_Y + 14) +
      ' C' + (EAR_X + 14) + ',' + (EAR_Y + 18) + ' ' + (EAR_X + 8) + ',' + (EAR_Y + 34) + ' ' + (EAR_X + 24) + ',' + (EAR_Y + 34), fill: 'none', stroke: '#9a3412', 'stroke-width': 4, 'stroke-linecap': 'round' }));
    svg.appendChild(el('path', { d: 'M' + (EAR_X + 14) + ',' + (EAR_Y - 14) + ' C' + (EAR_X + 4) + ',' + (EAR_Y - 12) + ' ' + (EAR_X + 4) + ',' + (EAR_Y + 2) + ' ' + (EAR_X + 14) + ',' + EAR_Y, fill: 'none', stroke: '#9a3412', 'stroke-width': 3, 'stroke-linecap': 'round' }));
    svg.appendChild(el('rect', { x: EAR_X - 6, y: EAR_Y + 48, width: 40, height: 10, rx: 5, fill: '#e2e8f0' }));
    var meter = el('rect', { x: EAR_X - 6, y: EAR_Y + 48, width: 0, height: 10, rx: 5, fill: C.green });
    svg.appendChild(meter);
    svg.appendChild(S.biText(EAR_X + 14, EAR_Y - 48, { vi: 'Tai', en: 'Ear' }, { size: 14, weight: 800, fill: '#9a3412' }));

    // vacuum label
    var vacLabel = el('g', { visibility: 'hidden' });
    vacLabel.appendChild(el('rect', { x: 210, y: EAR_Y - 22, width: 250, height: 44, rx: 10, fill: '#ffffff', stroke: C.muted, 'stroke-width': 2 }));
    vacLabel.appendChild(S.biText(335, EAR_Y - 2, { vi: 'Chân không, không có hạt nào', en: 'Vacuum: no particles at all' }, { size: 15, weight: 800, fill: C.ink }));
    svg.appendChild(vacLabel);

    // graph of the red particle
    svg.appendChild(el('line', { x1: GX0, y1: GY, x2: GX1, y2: GY, stroke: C.line, 'stroke-width': 2 }));
    svg.appendChild(el('line', { x1: GX0, y1: GY - GH - 4, x2: GX0, y2: GY + GH + 4, stroke: C.line, 'stroke-width': 2 }));
    svg.appendChild(S.biText(GX0 + 4, GY - GH - 14, { vi: 'Đồ thị dao động của hạt đỏ (lệch khỏi chỗ cũ theo thời gian), không phải hình dạng sóng', en: 'Vibration graph of the red particle (shift from home over time), NOT the shape of the wave' }, { size: 13, weight: 700, fill: C.ink, anchor: 'start' }));
    var tracePath = el('path', { fill: 'none', stroke: C.red, 'stroke-width': 3, 'stroke-linejoin': 'round' });
    svg.appendChild(tracePath);
    svg.appendChild(S.biText(GX1, GY + GH + 14, { vi: 'thời gian', en: 'time' }, { size: 13, fill: C.muted, anchor: 'end' }));

    var readout = h('div.wk-readout');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function seg(label, list, get, set, role) {
      var boxEl = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(boxEl);
        list.forEach(function (o, i) {
          boxEl.appendChild(h('button', { type: 'button', 'aria-pressed': get() === i ? 'true' : 'false', 'data-value': o.id,
            onclick: function () { set(i); draw(); lastSig = ''; } }, bi(o.name)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), boxEl]);
    }
    var playBtn = h('button.wk-btn', { type: 'button', 'data-role': 'play', onclick: function () { cfg.on = !cfg.on; lastSig = ''; drawButtons(); } });
    var airBtn = h('button.wk-btn', { type: 'button', 'data-role': 'air', onclick: function () { airTarget = airTarget > 0 ? 0 : 1; lastSig = ''; drawButtons(); } });
    var soundBtn = h('button.wk-btn', { type: 'button', 'data-role': 'sound', onclick: toggleAudio });
    function drawButtons() {
      KL.ui.clear(playBtn).appendChild(bi(cfg.on ? { vi: 'Dừng loa', en: 'Stop the speaker' } : { vi: 'Cho loa rung', en: 'Start the speaker' }));
      playBtn.classList.toggle('snd-btn-on', cfg.on);
      KL.ui.clear(airBtn).appendChild(bi(airTarget > 0 ? { vi: 'Hút hết không khí', en: 'Pump out all the air' } : { vi: 'Cho không khí vào lại', en: 'Let the air back in' }));
      airBtn.classList.toggle('snd-btn-on', airTarget === 0);
      KL.ui.clear(soundBtn).appendChild(bi(audio && audio.on ? { vi: 'Tắt âm thật', en: 'Turn real sound off' } : { vi: 'Nghe âm thật (nhỏ, tại loa)', en: 'Hear the real tone (quiet, at the speaker)' }));
      soundBtn.classList.toggle('snd-btn-on', !!(audio && audio.on));
    }

    /* Optional real tone: only after a click, quiet, can be switched off; the lesson works without it. */
    function toggleAudio() {
      try {
        if (audio && audio.on) { audio.gain.gain.setTargetAtTime(0, audio.ac.currentTime, 0.03); audio.on = false; drawButtons(); return; }
        if (!audio) {
          var AC = root.AudioContext || root.webkitAudioContext;
          if (!AC) throw new Error('no Web Audio');
          var ac = new AC(), osc = ac.createOscillator(), gain = ac.createGain();
          osc.type = 'sine'; gain.gain.value = 0; osc.connect(gain); gain.connect(ac.destination); osc.start();
          audio = { ac: ac, osc: osc, gain: gain, on: false };
        }
        if (audio.ac.state === 'suspended' && audio.ac.resume) audio.ac.resume();
        audio.on = true;
        drawButtons();
      } catch (e) {
        audio = null;
        KL.ui.clear(msg).appendChild(bi({ vi: 'Máy này không phát được âm thanh. Không sao, con vẫn học đủ bài bằng hình.', en: 'This computer cannot play the tone. No problem: the pictures are enough for the lesson.' }));
        msg.setAttribute('data-key', 'noaudio');
      }
    }
    function updateAudio() {
      if (!audio) return;
      try {
        var target = audio.on && cfg.on ? AMPS[cfg.amp].gain * air : 0;
        audio.osc.frequency.setTargetAtTime(FREQS[cfg.freq].real, audio.ac.currentTime, 0.02);
        audio.gain.gain.setTargetAtTime(target, audio.ac.currentTime, 0.05);
      } catch (e) { /* ignore */ }
    }

    var controls = h('div.wk-controls', null, [
      seg({ vi: 'Biên độ (màng rung mạnh hay nhẹ)', en: 'Amplitude (how far the membrane swings)' }, AMPS, function () { return cfg.amp; }, function (i) { cfg.amp = i; }, 'amp'),
      seg({ vi: 'Tần số (rung nhanh hay chậm)', en: 'Frequency (how fast it vibrates)' }, FREQS, function () { return cfg.freq; }, function (i) { cfg.freq = i; }, 'freq')
    ]);
    host.appendChild(svg);
    host.appendChild(h('div.snd-row', null, [playBtn, airBtn, soundBtn]));
    host.appendChild(readout); host.appendChild(msg); host.appendChild(controls);
    drawButtons();

    function fmtDec(n) { return String(n).replace('.', ','); }
    function setMsg(key, extra) {
      var T = {
        idle:    { vi: 'Loa đang im. Bấm "Cho loa rung" rồi nhìn kĩ hạt đỏ: nó có bay tới tai không?', en: 'The speaker is silent. Press "Start the speaker" and watch the red particle: does it fly to the ear?' },
        going:   { vi: 'Màng loa đang rung. Dao động đang lan dần sang phải, chưa tới tai.', en: 'The membrane is vibrating. The vibration is spreading to the right, not at the ear yet.' },
        heard:   { vi: 'Tai nghe thấy rồi! Hạt đỏ chỉ lắc qua lắc lại quanh vạch đứt, không đi theo sóng.', en: 'The ear hears it! The red particle only shakes back and forth around its dashed mark; it does not travel with the wave.' },
        thin:    { vi: 'Đang hút không khí, càng ít hạt thì âm tới tai càng nhỏ.', en: 'Pumping the air out: fewer particles, so less sound reaches the ear.' },
        vacuum:  { vi: 'Đây là chân không. Màng loa vẫn rung, nhưng không còn hạt nào để rung theo, nên tai không nghe gì.', en: 'Vacuum: the membrane still vibrates, but there are no particles to pass it on, so the ear hears nothing.' },
        fading:  { vi: 'Loa đã dừng, nhưng đoạn sóng cuối vẫn đang trên đường tới tai.', en: 'The speaker has stopped, but the last stretch of wave is still on its way to the ear.' }
      }[key];
      if (msg.getAttribute('data-key') === key && !extra) return;
      msg.setAttribute('data-key', key);
      KL.ui.clear(msg).appendChild(bi(T));
    }
    function setReadout(earLevel) {
      KL.ui.clear(readout);
      var hz = FREQS[cfg.freq].real;
      [
        { vi: 'Tần số: ' + hz + ' Hz (' + hz + ' dao động mỗi giây)', en: 'Frequency: ' + hz + ' Hz (' + hz + ' vibrations per second)' },
        { vi: 'Mức âm ở gần loa: khoảng ' + model.decibels(cfg.amp) + ' dB (minh hoạ)', en: 'Sound level near the speaker: about ' + model.decibels(cfg.amp) + ' dB (illustrative)' },
        { vi: 'Không khí còn lại: ' + Math.round(air * 100) + '%', en: 'Air left: ' + Math.round(air * 100) + '%' },
        { vi: 'Tai: ' + (earLevel ? 'đang nghe thấy' : 'im lặng'), en: 'Ear: ' + (earLevel ? 'hearing sound' : 'silent') }
      ].forEach(function (x) { readout.appendChild(bi(x, 'span', 'wk-value')); });
      readout.appendChild(bi({ vi: 'Trên màn hình đã làm chậm hàng trăm lần và phóng to dao động. Âm thật đi khoảng ' + fmtDec(V_AIR) + ' m/s trong không khí.', en: 'On screen everything is slowed hundreds of times and the swings are enlarged. Real sound travels about ' + V_AIR + ' m/s in air.' }, 'span', 'wk-value'));
    }

    function frame(dt) {
      // air pump: about 2 seconds to empty or refill
      if (air !== airTarget) { air += (airTarget > air ? 1 : -1) * dt / 2; air = Math.max(0, Math.min(1, air)); if (Math.abs(air - airTarget) < 0.01) air = airTarget; }
      src.step(dt, cfg);
      membrane.setAttribute('x1', 64 + src.now().s * 1.5); membrane.setAttribute('x2', 64 + src.now().s * 1.5);
      parts.forEach(function (p) {
        var visible = p.red ? air > 0.02 : p.keep < air;
        p.node.setAttribute('visibility', visible ? 'visible' : 'hidden');
        if (visible) p.node.setAttribute('cx', (p.x0 + src.at(model.delay(p.dist)).s).toFixed(2));
      });
      vacLabel.setAttribute('visibility', air === 0 ? 'visible' : 'hidden');

      // red particle: count completed oscillations (upward zero crossings)
      var redS = air > 0.02 ? src.at(model.delay(redRest.dist)).s : 0;
      var sign = redS > 0.3 ? 1 : redS < -0.3 ? -1 : 0;
      if (sign === 1 && redPrevSign === -1) { redCycles++; if (redCycles >= 3) ctx.done('stay'); }
      if (sign) redPrevSign = sign;
      trace.push(redS); if (trace.length > 360) trace.shift();
      var d = '';
      for (var i = 0; i < trace.length; i++) d += (i ? ' L' : 'M') + (GX1 - (trace.length - 1 - i) * (GX1 - GX0) / 360).toFixed(1) + ',' + (GY - trace[i] * GH / 8).toFixed(1);
      tracePath.setAttribute('d', d);

      // what arrives at the ear now left the membrane (EAR distance / speed) seconds ago
      var earSample = src.at(model.delay(EAR_X - 10 - XS));
      var earLevel = earSample.a >= 0 && air > 0 ? air * AMPS[earSample.a].px : 0;
      meter.setAttribute('width', (earLevel / 8 * 40).toFixed(1));
      if (earLevel > 0) {
        if (air >= 0.99) { ctx.done('reach'); heardA[earSample.a] = 1; heardF[earSample.f] = 1; }
        if (Object.keys(heardA).length >= 2) ctx.done('loud');
        if (Object.keys(heardF).length >= 2) ctx.done('pitch');
      }
      if (air === 0 && cfg.on) ctx.done('vacuum');
      updateAudio();

      var key = air === 0 ? (cfg.on ? 'vacuum' : 'idle') : air < 1 && airTarget === 0 ? 'thin' : !cfg.on ? (earLevel > 0 ? 'fading' : 'idle') : earLevel > 0 ? 'heard' : 'going';
      var sig = key + '|' + (earLevel > 0) + '|' + cfg.amp + cfg.freq + '|' + Math.round(air * 20);
      if (sig !== lastSig) { lastSig = sig; setMsg(key); setReadout(earLevel > 0); }
    }
    frame(0);
    var stop = S.animate(host, frame);
    return { destroy: function () {
      stop();
      if (audio) { try { audio.osc.stop(); audio.ac.close(); } catch (e) { /* ignore */ } audio = null; }
    } };
  }
  airRow.model = model;

  KL.registerWidget('p7-sound/air-row', airRow);
})(typeof window !== 'undefined' ? window : globalThis);

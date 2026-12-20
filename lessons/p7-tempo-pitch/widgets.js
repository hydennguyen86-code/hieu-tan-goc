/* Widget: p7-tempo-pitch/tempo-pitch-lab
 * Interactive 4-stage tempo (BPM) vs pitch (Hz) lab (predict -> try -> explain -> solve)
 * Keeps fixed baseline reference (90 BPM, 300 Hz) visible alongside current test settings.
 * Two distinct time scales with explicit units: Beat strip (0..2 s) and Sound wave strip (0..10 ms).
 * Control-of-variables enforcement: requires testing BPM-only and Hz-only changes separately (Rule 38).
 * Optional Web Audio plays ONLY on user tap, has Stop button, and works 100% silently.
 * Progressive DOM stage hiding + strict callback gating + KL.i18n.node + ctx.done only (Rules 78, 81).
 */
(function () {
  'use strict';
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const BASELINE = { bpm: 90, hz: 300 };

  function computeMetrics(bpm, hz) {
    const b = Math.max(1, Number(bpm) || 60);
    const f = Math.max(1, Number(hz) || 200);
    const beatsPerSec = b / 60;
    const beatsIn2s = (b / 60) * 2;
    const beatPeriodSec = 60 / b;
    const cyclesIn10ms = f * 0.01;
    const wavePeriodMs = 1000 / f;
    return {
      bpm: b,
      hz: f,
      beatsPerSec,
      beatsIn2s,
      beatPeriodSec,
      cyclesIn10ms,
      wavePeriodMs
    };
  }

  function buildSinePath(x0, yMid, width, amp, cycles) {
    const steps = 64;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const frac = i / steps;
      const x = +(x0 + frac * width).toFixed(1);
      const y = +(yMid - Math.sin(frac * cycles * Math.PI * 2) * amp).toFixed(1);
      pts.push(`${x},${y}`);
    }
    return pts.join(' ');
  }

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  function mk(doc, tag, cls, bi) {
    const el = doc.createElement(tag);
    if (cls) el.className = cls;
    if (bi) setBi(el, bi);
    return el;
  }

  function setStageVisible(el, visible) {
    el.hidden = !visible;
    el.setAttribute('aria-hidden', visible ? 'false' : 'true');
    if (el.style) el.style.display = visible ? '' : 'none';
  }

  function fmtVi(n) {
    const s = Number.isInteger(n) ? String(n) : Number(n.toFixed(1)).toString();
    return s.replace('.', ',');
  }

  function fmtEn(n) {
    return Number.isInteger(n) ? String(n) : Number(n.toFixed(1)).toString();
  }

  function renderSvg(state) {
    const cur = computeMetrics(state.bpm, state.hz);
    const base = computeMetrics(BASELINE.bpm, BASELINE.hz);

    /* Strip 1: Beat tempo timeline 0..2 s */
    const sx0 = 30, sw = 290, syTop = 108;
    const baseBeatTicks = [];
    for (let k = 0; k < base.beatsIn2s; k++) {
      const x = Math.round(sx0 + (k / base.beatsIn2s) * sw);
      baseBeatTicks.push(`<line x1="${x}" y1="${syTop - 16}" x2="${x}" y2="${syTop - 4}" stroke="#94a3b8" stroke-width="3" stroke-dasharray="3 2"/>`);
    }
    const curBeatDots = [];
    for (let k = 0; k < cur.beatsIn2s; k++) {
      const x = Math.round(sx0 + (k / cur.beatsIn2s) * sw);
      const active = state.playing && state.playBeatIdx === k;
      curBeatDots.push(`<circle cx="${x}" cy="${syTop + 10}" r="${active ? 8 : 6.5}" fill="${active ? '#d97706' : '#0284c7'}" stroke="#0c4a6e" stroke-width="1.5"/>`);
    }

    /* Strip 2: Sound wave timeline 0..10 ms */
    const wyMid = 224, wAmp = 20;
    const baseWave = buildSinePath(sx0, wyMid, sw, wAmp - 3, base.cyclesIn10ms);
    const curWave = buildSinePath(sx0, wyMid, sw, wAmp, cur.cyclesIn10ms);

    return [
      '<rect x="4" y="4" width="392" height="296" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      KL.svg.t(200, 26, `Thử: ${cur.bpm} BPM · ${cur.hz} Hz`, `Test: ${cur.bpm} BPM · ${cur.hz} Hz`, {
        size: 21, anchor: 'middle', fill: '#0f172a', weight: '700'
      }),
      KL.svg.t(200, 50, 'Mẫu gốc: 90 BPM · 300 Hz', 'Baseline: 90 BPM · 300 Hz', {
        size: 21, anchor: 'middle', fill: '#64748b', weight: '600'
      }),
      /* Top strip: 0..2 s */
      KL.svg.t(200, 78, `Thang phách (0–2 s): ${fmtVi(cur.beatsIn2s)} phách`, `Beat scale (0–2 s): ${fmtEn(cur.beatsIn2s)} beats`, {
        size: 21, anchor: 'middle', fill: '#0369a1', weight: '700'
      }),
      `<line x1="${sx0}" y1="${syTop + 10}" x2="${sx0 + sw + 10}" y2="${syTop + 10}" stroke="#334155" stroke-width="2"/>`,
      baseBeatTicks.join(''),
      curBeatDots.join(''),
      KL.svg.t(364, syTop + 16, 't (s)', 't (s)', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      KL.svg.t(sx0, syTop + 38, '0 s', '0 s', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      KL.svg.t(sx0 + sw / 2, syTop + 38, '1 s', '1 s', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      KL.svg.t(sx0 + sw, syTop + 38, '2 s', '2 s', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      /* Bottom strip: 0..10 ms */
      KL.svg.t(200, 186, `Thang sóng (0–10 ms): ${fmtVi(cur.cyclesIn10ms)} chu kì`, `Wave scale (0–10 ms): ${fmtEn(cur.cyclesIn10ms)} cycles`, {
        size: 21, anchor: 'middle', fill: '#15803d', weight: '700'
      }),
      `<line x1="${sx0}" y1="${wyMid}" x2="${sx0 + sw + 10}" y2="${wyMid}" stroke="#cbd5e1" stroke-width="1.5"/>`,
      `<polyline points="${baseWave}" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/>`,
      `<polyline points="${curWave}" fill="none" stroke="#15803d" stroke-width="3"/>`,
      KL.svg.t(360, wyMid + 6, 't (ms)', 't (ms)', { size: 21, anchor: 'middle', fill: '#0f172a', weight: '700' }),
      KL.svg.t(sx0, 272, '0', '0', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      KL.svg.t(sx0 + sw / 2, 272, '5 ms', '5 ms', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      KL.svg.t(sx0 + sw, 272, '10 ms', '10 ms', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' })
    ].join('');
  }

  /* Stage 4 graph: Lan's wave (600 Hz = 6 cycles) vs dashed baseline (300 Hz = 3 cycles) on 0..10 ms */
  function renderLanSvg() {
    const x0 = 30, w = 290, yMid = 82;
    return [
      '<rect x="4" y="4" width="392" height="142" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      KL.svg.t(200, 28, 'Sóng của Lan · 0–10 ms', 'Lan’s wave · 0–10 ms', { size: 21, anchor: 'middle', fill: '#15803d', weight: '700' }),
      `<line x1="${x0}" y1="${yMid}" x2="${x0 + w + 10}" y2="${yMid}" stroke="#cbd5e1" stroke-width="1.5"/>`,
      `<polyline points="${buildSinePath(x0, yMid, w, 15, 3)}" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/>`,
      `<polyline points="${buildSinePath(x0, yMid, w, 18, 6)}" fill="none" stroke="#15803d" stroke-width="3"/>`,
      KL.svg.t(x0, 130, '0', '0', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      KL.svg.t(x0 + w / 2, 130, '5 ms', '5 ms', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' }),
      KL.svg.t(x0 + w, 130, '10 ms', '10 ms', { size: 21, anchor: 'middle', fill: '#475569', weight: '600' })
    ].join('');
  }

  function mount(host, ctx) {
    const doc = host.ownerDocument || document;
    const done = (id) => { if (ctx && typeof ctx.done === 'function') ctx.done(id); };

    const state = {
      bpm: BASELINE.bpm,
      hz: BASELINE.hz,
      prediction: null,
      predicted: false,
      testedBpmOnly: false,
      testedHzOnly: false,
      testedBothSingle: false,
      explained: false,
      solved: false,
      playing: false,
      playBeatIdx: -1
    };

    let playTimer = null;
    let audioCtx = null;

    function playTone(hz) {
      try {
        const AC = (typeof window !== 'undefined') && (window.AudioContext || window.webkitAudioContext);
        if (!AC) return;
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = hz;
        gain.gain.value = 0.1;
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        const now = audioCtx.currentTime;
        osc.start(now);
        osc.stop(now + 0.12);
      } catch (_) {
        /* Silent fallback when audio is unavailable */
      }
    }

    function stopSound() {
      if (playTimer) {
        clearInterval(playTimer);
        playTimer = null;
      }
      state.playing = false;
      state.playBeatIdx = -1;
      redraw();
    }

    function startSound(bpm, hz) {
      stopSound();
      const m = computeMetrics(bpm, hz);
      const count = Math.round(m.beatsIn2s);
      const intervalMs = Math.round(m.beatPeriodSec * 1000);
      state.playing = true;
      state.playBeatIdx = 0;
      playTone(hz);
      redraw();
      playTimer = setInterval(() => {
        state.playBeatIdx += 1;
        if (state.playBeatIdx >= count) {
          stopSound();
          return;
        }
        playTone(hz);
        redraw();
      }, intervalMs);
    }

    const wrap = mk(doc, 'div', 'kl-widget kl-tempo-pitch-lab');

    /* Stage 1: Predict */
    const s1 = mk(doc, 'div', 'kl-stage kl-stage-predict');
    s1.appendChild(mk(doc, 'p', 'kl-stage-title', {
      vi: 'Bước 1 · Dự đoán: Mẫu gốc đang là 90 BPM và âm đơn 300 Hz. Nếu giữ nguyên 300 Hz và chỉ tăng tốc độ phách lên 120 BPM, em dự đoán thang nào trên đồ thị thay đổi?',
      en: 'Step 1 · Predict: Baseline is 90 BPM with a 300 Hz pure tone. If we keep 300 Hz fixed and raise tempo to 120 BPM only, which scale on the display will change?'
    }));
    const predRow = mk(doc, 'div', 'kl-btn-row');
    const predMsg = mk(doc, 'p', 'kl-msg');

    /* Stage 2: Try controlling one variable at a time (hidden until Stage 1 done) */
    const s2 = mk(doc, 'div', 'kl-stage kl-stage-try');
    s2.appendChild(mk(doc, 'p', 'kl-stage-title', {
      vi: 'Bước 2 · Thử đổi từng biến độc lập so với mẫu gốc (90 BPM · 300 Hz): (1) Chỉ đổi BPM (giữ 300 Hz), rồi (2) Về mẫu gốc và chỉ đổi Hz (giữ 90 BPM). Âm thanh chỉ phát khi chạm, có nút Dừng và học trọn vẹn khi im lặng.',
      en: 'Step 2 · Vary one variable at a time vs baseline (90 BPM · 300 Hz): (1) Change BPM only (keep 300 Hz), then (2) Reset and change Hz only (keep 90 BPM). Audio plays only on tap, stops anytime, and works silently.'
    }));

    const svg = doc.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 304');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Two-scale comparison: beat tempo in seconds and sound wave frequency in milliseconds');
    s2.appendChild(svg);

    const bpmRow = mk(doc, 'div', 'kl-btn-row');
    const hzRow = mk(doc, 'div', 'kl-btn-row');
    const utilRow = mk(doc, 'div', 'kl-btn-row');
    const statusMsg = mk(doc, 'p', 'kl-msg');

    /* Stage 3: Explain (hidden until both single-variable trials done) */
    const s3 = mk(doc, 'div', 'kl-stage kl-stage-explain');
    s3.appendChild(mk(doc, 'p', 'kl-stage-title', {
      vi: 'Bước 3 · Giải thích: Sau hai phép thử độc lập so với mẫu gốc (90 BPM · 300 Hz), vì sao tăng nhịp lên 120 BPM làm phách gõ dày hơn nhưng nốt nhạc không bổng lên?',
      en: 'Step 3 · Explain: After both single-variable trials vs baseline (90 BPM · 300 Hz), why does raising tempo to 120 BPM pack more beats into 2 s without raising pitch?'
    }));
    const expRow = mk(doc, 'div', 'kl-btn-row');
    const expMsg = mk(doc, 'p', 'kl-msg');

    /* Stage 4: Solve new problem (hidden until Stage 3 done) */
    const s4 = mk(doc, 'div', 'kl-stage kl-stage-solve');
    s4.appendChild(mk(doc, 'p', 'kl-stage-title', {
      vi: 'Bước 4 · Đọc đồ thị: Lan bắt đầu từ mẫu gốc 90 BPM · 300 Hz rồi đổi một đại lượng. Trên thang sóng (0–10 ms), sóng của Lan có số chu kì gấp đôi đường nét đứt mẫu gốc. Lan đã đổi gì?',
      en: 'Step 4 · Read the graph: Lan starts from the 90 BPM · 300 Hz baseline and changes one quantity. On the 0–10 ms wave scale, her wave shows twice as many cycles as the dashed baseline. What did Lan change?'
    }));
    const lanSvg = doc.createElementNS(SVG_NS, 'svg');
    lanSvg.setAttribute('viewBox', '0 0 400 150');
    lanSvg.setAttribute('role', 'img');
    lanSvg.setAttribute('aria-label', 'Lan wave on the 0-10 ms scale: 6 cycles versus the 3-cycle dashed baseline');
    lanSvg.innerHTML = renderLanSvg();
    s4.appendChild(lanSvg);
    const solveRow = mk(doc, 'div', 'kl-btn-row');
    const solveMsg = mk(doc, 'p', 'kl-msg');

    function syncStages() {
      setStageVisible(s1, true);
      setStageVisible(s2, state.predicted);
      setStageVisible(s3, state.testedBothSingle);
      setStageVisible(s4, state.explained);
    }

    function recordTrial() {
      if (!state.predicted) return;
      const bpmChanged = state.bpm !== BASELINE.bpm;
      const hzChanged = state.hz !== BASELINE.hz;
      if (bpmChanged && !hzChanged) state.testedBpmOnly = true;
      if (!bpmChanged && hzChanged) state.testedHzOnly = true;
      if (state.testedBpmOnly && state.testedHzOnly && !state.testedBothSingle) {
        state.testedBothSingle = true;
        done('try');
        syncStages();
      }
    }

    function redraw() {
      svg.innerHTML = renderSvg(state);
      if (!state.predicted) return;
      const bpmChanged = state.bpm !== BASELINE.bpm;
      const hzChanged = state.hz !== BASELINE.hz;
      const cur = computeMetrics(state.bpm, state.hz);
      if (bpmChanged && hzChanged) {
        setBi(statusMsg, {
          vi: `Lưu ý kiểm soát biến: đang đổi cùng lúc cả BPM (${cur.bpm}) và Hz (${cur.hz}). Hãy bấm "Về mẫu gốc" rồi đổi từng biến một để so sánh công bằng!`,
          en: `Control-of-variables note: both BPM (${cur.bpm}) and Hz (${cur.hz}) changed at once. Tap "Reset baseline" and vary one variable at a time for a fair comparison!`
        });
        return;
      }
      if (state.testedBothSingle) {
        const matchVi = state.prediction === 'beat-only'
          ? 'Khớp dự đoán: đổi BPM chỉ đổi thang phách (s), không đổi thang sóng âm (ms)!'
          : 'Đối chiếu dự đoán: đổi BPM chỉ đổi thang phách (0–2 s), còn thang sóng âm (0–10 ms) giữ nguyên 3 chu kì!';
        const matchEn = state.prediction === 'beat-only'
          ? 'Matches your prediction: changing BPM shifts only the beat scale (s), not the wave scale (ms)!'
          : 'Compare with your prediction: changing BPM shifts only the 0–2 s beat scale, while the 0–10 ms wave stays at 3 cycles!';
        setBi(statusMsg, {
          vi: `Đã hoàn tất cả 2 phép thử độc lập (đổi riêng BPM và đổi riêng Hz). ${matchVi} Bước 3 đã mở!`,
          en: `Both independent trials completed (BPM-only and Hz-only). ${matchEn} Step 3 is open!`
        });
      } else if (!state.testedBpmOnly) {
        setBi(statusMsg, {
          vi: `Đang ở ${cur.bpm} BPM (${fmtVi(cur.beatsPerSec)} phách/s) · ${cur.hz} Hz (${fmtVi(cur.cyclesIn10ms)} chu kì/10 ms). Hãy giữ 300 Hz và đổi BPM sang 60 hoặc 120.`,
          en: `Now at ${cur.bpm} BPM (${fmtEn(cur.beatsPerSec)} beats/s) · ${cur.hz} Hz (${fmtEn(cur.cyclesIn10ms)} cycles/10 ms). Keep 300 Hz and change BPM to 60 or 120.`
        });
      } else {
        setBi(statusMsg, {
          vi: `Đã thử đổi riêng BPM! Nay hãy giữ 90 BPM và đổi tần số sang 200 Hz hoặc 500 Hz để xem thang sóng (0–10 ms).`,
          en: `BPM-only trial done! Now keep 90 BPM and change frequency to 200 Hz or 500 Hz to inspect the 0–10 ms wave scale.`
        });
      }
    }

    /* Stage 1: record any prediction without grading prematurely */
    const predOpts = [
      { id: 'both', vi: 'Cả thang phách (s) lẫn thang sóng âm (ms) đều dày hơn', en: 'Both the beat scale (s) and the sound wave scale (ms) get denser' },
      { id: 'beat-only', vi: 'Chỉ thang phách (0–2 s) dày hơn; thang sóng âm (0–10 ms) giữ nguyên', en: 'Only the beat scale (0–2 s) gets denser; the 0–10 ms wave stays the same' },
      { id: 'wave-only', vi: 'Chỉ thang sóng âm (0–10 ms) dày hơn; thang phách giữ nguyên', en: 'Only the 0–10 ms wave gets denser; the beat scale stays the same' }
    ];
    predOpts.forEach((opt) => {
      const b = mk(doc, 'button', 'kl-btn', { vi: opt.vi, en: opt.en });
      b.setAttribute('type', 'button');
      b.addEventListener('click', () => {
        state.prediction = opt.id;
        state.predicted = true;
        done('predict');
        syncStages();
        redraw();
        setBi(predMsg, {
          vi: 'Đã ghi nhận dự đoán! Bước 2 đã mở — hãy thử đổi từng biến BPM và Hz riêng biệt so với mẫu gốc.',
          en: 'Prediction recorded! Step 2 is open — test BPM and Hz separately against the baseline.'
        });
      });
      predRow.appendChild(b);
    });
    s1.appendChild(predRow);
    s1.appendChild(predMsg);

    /* Stage 2 controls */
    [60, 90, 120].forEach((val) => {
      const b = mk(doc, 'button', 'kl-btn', {
        vi: val === 90 ? '90 BPM (gốc)' : `${val} BPM`,
        en: val === 90 ? '90 BPM (base)' : `${val} BPM`
      });
      b.setAttribute('type', 'button');
      b.addEventListener('click', () => {
        if (!state.predicted) return;
        stopSound();
        state.bpm = val;
        recordTrial();
        redraw();
      });
      bpmRow.appendChild(b);
    });

    [200, 300, 500].forEach((val) => {
      const b = mk(doc, 'button', 'kl-btn', {
        vi: val === 300 ? '300 Hz (gốc)' : `${val} Hz`,
        en: val === 300 ? '300 Hz (base)' : `${val} Hz`
      });
      b.setAttribute('type', 'button');
      b.addEventListener('click', () => {
        if (!state.predicted) return;
        stopSound();
        state.hz = val;
        recordTrial();
        redraw();
      });
      hzRow.appendChild(b);
    });

    const bReset = mk(doc, 'button', 'kl-btn', { vi: 'Về mẫu gốc (90 BPM · 300 Hz)', en: 'Reset baseline (90 BPM · 300 Hz)' });
    bReset.setAttribute('type', 'button');
    bReset.addEventListener('click', () => {
      if (!state.predicted) return;
      stopSound();
      state.bpm = BASELINE.bpm;
      state.hz = BASELINE.hz;
      redraw();
    });

    const bPlayBase = mk(doc, 'button', 'kl-btn', { vi: 'Nghe mẫu gốc', en: 'Play baseline' });
    bPlayBase.setAttribute('type', 'button');
    bPlayBase.addEventListener('click', () => {
      if (!state.predicted) return;
      startSound(BASELINE.bpm, BASELINE.hz);
    });

    const bPlayTest = mk(doc, 'button', 'kl-btn kl-btn-primary', { vi: 'Nghe mẫu đang thử', en: 'Play test sample' });
    bPlayTest.setAttribute('type', 'button');
    bPlayTest.addEventListener('click', () => {
      if (!state.predicted) return;
      startSound(state.bpm, state.hz);
    });

    const bStop = mk(doc, 'button', 'kl-btn', { vi: 'Dừng tiếng', en: 'Stop sound' });
    bStop.setAttribute('type', 'button');
    bStop.addEventListener('click', () => {
      if (!state.predicted) return;
      stopSound();
    });

    utilRow.appendChild(bReset);
    utilRow.appendChild(bPlayBase);
    utilRow.appendChild(bPlayTest);
    utilRow.appendChild(bStop);

    s2.appendChild(bpmRow);
    s2.appendChild(hzRow);
    s2.appendChild(utilRow);
    s2.appendChild(statusMsg);

    /* Stage 3: Explain */
    const expOpts = [
      { ok: false, vi: 'Vì 120 BPM lớn hơn 90 BPM nên tần số dao động cũng tăng theo tỉ lệ', en: 'Because 120 BPM exceeds 90 BPM so sound frequency rises proportionally' },
      { ok: true, vi: 'Vì BPM là số phách mỗi phút (thang giây), còn độ cao phụ thuộc tần số dao động nguồn âm (300 Hz trên thang ms) không đổi', en: 'Because BPM counts beats per minute (seconds scale), while pitch depends on source frequency (300 Hz on the ms scale), which stayed fixed' },
      { ok: false, vi: 'Vì thang mili-giây không vẽ được sóng của âm có nhịp 120 BPM', en: 'Because the millisecond scale cannot display waves at 120 BPM' }
    ];
    expOpts.forEach((opt) => {
      const b = mk(doc, 'button', 'kl-btn', { vi: opt.vi, en: opt.en });
      b.setAttribute('type', 'button');
      b.addEventListener('click', () => {
        if (!state.testedBothSingle) return;
        if (opt.ok) {
          state.explained = true;
          done('explain');
          syncStages();
          setBi(expMsg, {
            vi: 'Chính xác! BPM và Hz là hai đại lượng độc lập ở hai thang thời gian khác nhau: đổi BPM chỉ đổi nhịp gõ (s), còn đổi Hz mới đổi độ cao âm (ms). Bước 4 đã mở!',
            en: 'Exact! BPM and Hz are independent quantities on different timescales: BPM changes beat pace (s), while Hz changes pitch (ms). Step 4 is open!'
          });
        } else {
          setBi(expMsg, {
            vi: 'Chưa đúng. Hãy nhìn lại hai dải đồ thị ở Bước 2: khi tăng BPM, đường sóng xanh 300 Hz vẫn trùng khít 3 chu kì của đường nét đứt mẫu gốc.',
            en: 'Not quite. Check both strips in Step 2: raising BPM leaves the green 300 Hz wave matching the 3-cycle dashed baseline.'
          });
        }
      });
      expRow.appendChild(b);
    });
    s3.appendChild(expRow);
    s3.appendChild(expMsg);

    /* Stage 4: Read Lan's graph: 6 cycles in 10 ms (baseline 3) -> Hz raised 300 -> 600 Hz */
    const solveOpts = [
      { ok: false, vi: 'Đổi nhịp lên 180 BPM', en: 'Raised tempo to 180 BPM' },
      { ok: true, vi: 'Đổi Hz lên 600 Hz', en: 'Raised Hz to 600 Hz' },
      { ok: false, vi: 'Đổi Hz xuống 150 Hz', en: 'Lowered Hz to 150 Hz' }
    ];
    solveOpts.forEach((opt) => {
      const b = mk(doc, 'button', 'kl-btn', { vi: opt.vi, en: opt.en });
      b.setAttribute('type', 'button');
      b.addEventListener('click', () => {
        if (!state.explained) return;
        if (opt.ok) {
          state.solved = true;
          done('solve');
          setBi(solveMsg, {
            vi: 'Tuyệt vời! Trong 10 ms có 6 chu kì thay vì 3, nên tần số gấp đôi: 300 Hz → 600 Hz. Thang sóng (ms) đổi do Hz, không do BPM.',
            en: 'Great! 6 cycles in 10 ms instead of 3 means the frequency doubled: 300 Hz → 600 Hz. The ms wave scale changes with Hz, not BPM.'
          });
        } else {
          setBi(solveMsg, {
            vi: 'Thử lại nhé: đổi BPM chỉ làm thay đổi thang phách (s). Sóng của Lan dày gấp đôi trên thang ms, tức số dao động mỗi giây tăng gấp đôi.',
            en: 'Try again: changing BPM only alters the beat scale (s). Lan’s wave is twice as dense on the ms scale, so vibrations per second doubled.'
          });
        }
      });
      solveRow.appendChild(b);
    });
    s4.appendChild(solveRow);
    s4.appendChild(solveMsg);

    wrap.appendChild(s1);
    wrap.appendChild(s2);
    wrap.appendChild(s3);
    wrap.appendChild(s4);
    host.appendChild(wrap);
    syncStages();
    redraw();
  }

  KL.models = KL.models || {};
  KL.models['p7-tempo-pitch/tempo-pitch-lab'] = { BASELINE, computeMetrics, buildSinePath };
  KL.registerWidget('p7-tempo-pitch/tempo-pitch-lab', mount);
})();

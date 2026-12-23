/* Widget: p7-tempo-pitch/tempo-pitch-lab
 * Interactive 4-stage tempo (BPM) vs pitch (Hz) lab (predict -> try -> explain -> solve)
 * Keeps fixed baseline reference (90 BPM, 300 Hz) visible alongside current test settings.
 * Two distinct time scales with explicit units: Beat strip (0..2 s) and Sound wave strip (0..10 ms).
 * Control-of-variables enforcement: requires testing BPM-only and Hz-only changes separately (Rule 38).
 * Optional Web Audio plays ONLY on user tap, has Stop button, and works 100% silently.
 * Rule 91 SVG: viewBox width <= 400, VI >= 21, EN >= 18, bi-svg gap >= 24, zero overlap.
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
    const steps = 96;
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const frac = i / steps;
      const x = +(x0 + frac * width).toFixed(1);
      const y = +(yMid - Math.sin(frac * cycles * Math.PI * 2) * amp).toFixed(1);
      pts.push(`${x},${y}`);
    }
    return pts.join(' ');
  }

  function biSvg(x, y, vi, en, opts) {
    const fs = (opts && opts.size) || 21;
    const enFs = Math.max(18, fs - 3);
    const gap = Math.max(24, Math.ceil(fs * 1.15));
    const anchor = (opts && opts.anchor) || 'middle';
    const weight = (opts && opts.weight) || '700';
    const fill = (opts && opts.fill) || '#0f172a';
    return `<g class="bi-svg"><text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${fs}" font-weight="${weight}" fill="${fill}" class="vi">${vi}</text><text x="${x}" y="${y + gap}" text-anchor="${anchor}" font-size="${enFs}" font-weight="${weight}" fill="${fill}" class="en">${en}</text></g>`;
  }

  function plainSvg(x, y, text, opts) {
    const fs = (opts && opts.size) || 21;
    const anchor = (opts && opts.anchor) || 'middle';
    const weight = (opts && opts.weight) || '600';
    const fill = (opts && opts.fill) || '#475569';
    return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${fs}" font-weight="${weight}" fill="${fill}">${text}</text>`;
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

    const sx0 = 28, sw = 282, syTop = 174;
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

    const wyMid = 318, wAmp = 20;
    const baseWave = buildSinePath(sx0, wyMid, sw, wAmp - 3, base.cyclesIn10ms);
    const curWave = buildSinePath(sx0, wyMid, sw, wAmp, cur.cyclesIn10ms);

    return [
      '<rect x="4" y="4" width="392" height="374" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      biSvg(200, 28, `Thử: ${cur.bpm} BPM · ${cur.hz} Hz`, `Test: ${cur.bpm} BPM · ${cur.hz} Hz`, { fill: '#0f172a', weight: '700' }),
      biSvg(200, 76, 'Gốc: 90 BPM · 300 Hz', 'Base: 90 BPM · 300 Hz', { fill: '#64748b', weight: '600' }),
      biSvg(200, 124, `Phách 0–2 s: ${fmtVi(cur.beatsIn2s)}`, `Beats 0–2 s: ${fmtEn(cur.beatsIn2s)}`, { fill: '#0369a1', weight: '700' }),
      `<line x1="${sx0}" y1="${syTop + 10}" x2="${sx0 + sw + 10}" y2="${syTop + 10}" stroke="#334155" stroke-width="2"/>`,
      baseBeatTicks.join(''),
      curBeatDots.join(''),
      plainSvg(360, syTop + 16, 't (s)', { fill: '#0f172a', weight: '700' }),
      plainSvg(sx0, syTop + 38, '0 s', { fill: '#475569' }),
      plainSvg(sx0 + sw / 2, syTop + 38, '1 s', { fill: '#475569' }),
      plainSvg(sx0 + sw, syTop + 38, '2 s', { fill: '#475569' }),
      biSvg(200, 250, `Sóng 0–10 ms: ${fmtVi(cur.cyclesIn10ms)}`, `Wave 0–10 ms: ${fmtEn(cur.cyclesIn10ms)}`, { fill: '#15803d', weight: '700' }),
      `<line x1="${sx0}" y1="${wyMid}" x2="${sx0 + sw + 10}" y2="${wyMid}" stroke="#cbd5e1" stroke-width="1.5"/>`,
      `<polyline data-wave="base" points="${baseWave}" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/>`,
      `<polyline data-wave="cur" points="${curWave}" fill="none" stroke="#15803d" stroke-width="3"/>`,
      plainSvg(355, wyMid + 6, 't (ms)', { fill: '#0f172a', weight: '700' }),
      plainSvg(sx0, 364, '0', { fill: '#475569' }),
      plainSvg(sx0 + sw / 2, 364, '5 ms', { fill: '#475569' }),
      plainSvg(sx0 + sw, 364, '10 ms', { fill: '#475569' })
    ].join('');
  }

  /* Stage 4 graph: Lan's wave (600 Hz = 6 cycles) vs dashed baseline (300 Hz = 3 cycles) on 0..10 ms */
  function renderLanSvg() {
    const x0 = 28, w = 282, yMid = 104;
    return [
      '<rect x="4" y="4" width="392" height="162" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>',
      biSvg(200, 30, 'Sóng của Lan · 0–10 ms', 'Lan’s wave · 0–10 ms', { fill: '#15803d', weight: '700' }),
      `<line x1="${x0}" y1="${yMid}" x2="${x0 + w + 10}" y2="${yMid}" stroke="#cbd5e1" stroke-width="1.5"/>`,
      `<polyline data-wave="lan-base" points="${buildSinePath(x0, yMid, w, 15, 3)}" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/>`,
      `<polyline data-wave="lan-cur" points="${buildSinePath(x0, yMid, w, 18, 6)}" fill="none" stroke="#15803d" stroke-width="3"/>`,
      plainSvg(x0, 152, '0', { fill: '#475569' }),
      plainSvg(x0 + w / 2, 152, '5 ms', { fill: '#475569' }),
      plainSvg(x0 + w, 152, '10 ms', { fill: '#475569' })
    ].join('');
  }

  function mount(host, ctx) {
    const doc = host.ownerDocument || document;
    const reported = {};
    const done = (id) => {
      if (reported[id]) return;
      reported[id] = true;
      if (ctx && typeof ctx.done === 'function') ctx.done(id);
    };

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

    /* Stage 2: Try controlling one variable at a time */
    const s2 = mk(doc, 'div', 'kl-stage kl-stage-try');
    s2.appendChild(mk(doc, 'p', 'kl-stage-title', {
      vi: 'Bước 2 · Thử đổi từng biến độc lập so với mẫu gốc (90 BPM · 300 Hz): (1) Chỉ đổi BPM (giữ 300 Hz), rồi (2) Về mẫu gốc và chỉ đổi Hz (giữ 90 BPM). Âm thanh chỉ phát khi chạm, có nút Dừng và học trọn vẹn khi im lặng.',
      en: 'Step 2 · Vary one variable at a time vs baseline (90 BPM · 300 Hz): (1) Change BPM only (keep 300 Hz), then (2) Reset and change Hz only (keep 90 BPM). Audio plays only on tap, stops anytime, and works silently.'
    }));

    const svg = doc.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 400 382');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Two-scale comparison: beat tempo in seconds and sound wave frequency in milliseconds');
    s2.appendChild(svg);

    const bpmRow = mk(doc, 'div', 'kl-btn-row');
    const hzRow = mk(doc, 'div', 'kl-btn-row');
    const utilRow = mk(doc, 'div', 'kl-btn-row');
    const statusMsg = mk(doc, 'p', 'kl-msg');

    /* Stage 3: Explain control-of-variables */
    const s3 = mk(doc, 'div', 'kl-stage kl-stage-explain');
    s3.appendChild(mk(doc, 'p', 'kl-stage-title', {
      vi: 'Bước 3 · Giải thích phép thử: Ở Bước 2, vì sao phải bấm "Về mẫu gốc" rồi mới đổi Hz sang 500 Hz thay vì đổi cả BPM lẫn Hz cùng lúc?',
      en: 'Step 3 · Explain the fair test: In Step 2, why did you reset to baseline before changing Hz to 500 Hz instead of changing both BPM and Hz at once?'
    }));
    const expRow = mk(doc, 'div', 'kl-btn-row');
    const expMsg = mk(doc, 'p', 'kl-msg');

    /* Stage 4: Read Lan's graph */
    const s4 = mk(doc, 'div', 'kl-stage kl-stage-solve');
    s4.appendChild(mk(doc, 'p', 'kl-stage-title', {
      vi: 'Bước 4 · Đọc đồ thị: Lan bắt đầu từ mẫu gốc 90 BPM · 300 Hz rồi đổi một đại lượng. Đếm số chu kì của sóng Lan (nét liền) và mẫu gốc (nét đứt) trong 0–10 ms. Lan đã đổi gì?',
      en: 'Step 4 · Read the graph: Lan starts from the 90 BPM · 300 Hz baseline and changes one quantity. Count the cycles of Lan’s wave (solid) and the baseline (dashed) over 0–10 ms. What did Lan change?'
    }));
    const lanSvg = doc.createElementNS(SVG_NS, 'svg');
    lanSvg.setAttribute('viewBox', '0 0 400 170');
    lanSvg.setAttribute('role', 'img');
    lanSvg.setAttribute('aria-label', 'Lan wave (solid) and the dashed baseline on the 0-10 ms scale');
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
        syncStages();
      }
    }

    function showTrial() {
      recordTrial();
      redraw();
      if (state.testedBothSingle) done('try');   // after the second trial is drawn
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
        setBi(statusMsg, {
          vi: 'Đã hoàn tất cả 2 phép thử độc lập (đổi riêng BPM và đổi riêng Hz). Bước 3 đã mở!',
          en: 'Both independent trials completed (BPM-only and Hz-only). Step 3 is open!'
        });
      } else if (!state.testedBpmOnly) {
        setBi(statusMsg, {
          vi: `Đang ở ${cur.bpm} BPM (${fmtVi(cur.beatsPerSec)} phách/s) · ${cur.hz} Hz (${fmtVi(cur.cyclesIn10ms)} chu kì/10 ms). Hãy giữ 300 Hz và đổi BPM sang 60 hoặc 120.`,
          en: `Now at ${cur.bpm} BPM (${fmtEn(cur.beatsPerSec)} beats/s) · ${cur.hz} Hz (${fmtEn(cur.cyclesIn10ms)} cycles/10 ms). Keep 300 Hz and change BPM to 60 or 120.`
        });
      } else {
        setBi(statusMsg, {
          vi: `Đã thử đổi riêng BPM: số phách đổi, còn sóng vẫn ${fmtVi(computeMetrics(BASELINE.bpm, BASELINE.hz).cyclesIn10ms)} chu kì trong 10 ms. Nay hãy giữ 90 BPM và đổi tần số sang 200 Hz hoặc 500 Hz.`,
          en: `BPM-only trial done: the beats changed, but the wave still has ${fmtEn(computeMetrics(BASELINE.bpm, BASELINE.hz).cyclesIn10ms)} cycles in 10 ms. Now keep 90 BPM and change frequency to 200 Hz or 500 Hz.`
        });
      }
    }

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
        syncStages();
        redraw();
        setBi(predMsg, {
          vi: 'Đã ghi nhận dự đoán! Bước 2 đã mở — hãy thử đổi từng biến BPM và Hz riêng biệt so với mẫu gốc.',
          en: 'Prediction recorded! Step 2 is open — test BPM and Hz separately against the baseline.'
        });
        done('predict');
      });
      predRow.appendChild(b);
    });
    s1.appendChild(predRow);
    s1.appendChild(predMsg);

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
        showTrial();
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
        showTrial();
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

    /* Stage 3: Explain why single-variable control matters */
    const expOpts = [
      { ok: false, vi: 'Vì nốt 500 Hz không thể chơi cùng nhịp 120 BPM', en: 'Because a 500 Hz note cannot be played at 120 BPM' },
      { ok: true, vi: 'Vì giữ nguyên BPM thì mới rõ sóng đổi là do Hz', en: 'Because with BPM fixed, a new wave must come from Hz' },
      { ok: false, vi: 'Vì đồ thị chỉ vẽ được 3 chu kì nếu chưa về mẫu gốc', en: 'Because the graph can only draw 3 cycles until reset' }
    ];
    expOpts.forEach((opt) => {
      const b = mk(doc, 'button', 'kl-btn', { vi: opt.vi, en: opt.en });
      b.setAttribute('type', 'button');
      b.addEventListener('click', () => {
        if (!state.testedBothSingle) return;
        if (opt.ok) {
          state.explained = true;
          syncStages();
          setBi(expMsg, {
            vi: 'Đúng! Chỉ đổi từng biến một giúp ta quy kết công bằng: BPM chi phối thang giây (s), còn Hz chi phối thang sóng (ms). Bước 4 đã mở!',
            en: 'Right! Varying one variable at a time shows fairly that BPM governs the seconds scale (s) and Hz governs the wave scale (ms). Step 4 is open!'
          });
          done('explain');
        } else {
          setBi(expMsg, {
            vi: 'Chưa đúng. Nếu đổi cả BPM lẫn Hz cùng lúc thì cả hai dải đều đổi nên không biết biến nào gây ra sự thay đổi của thang sóng.',
            en: 'Not quite. Changing both BPM and Hz at once shifts both strips, hiding which variable changed the wave scale.'
          });
        }
      });
      expRow.appendChild(b);
    });
    s3.appendChild(expRow);
    s3.appendChild(expMsg);

    /* Stage 4: Read Lan's graph */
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
          setBi(solveMsg, {
            vi: 'Tuyệt vời! Trong 10 ms có 6 chu kì thay vì 3, nên tần số gấp đôi: 300 Hz → 600 Hz. Thang sóng (ms) đổi do Hz, không do BPM.',
            en: 'Great! 6 cycles in 10 ms instead of 3 means the frequency doubled: 300 Hz → 600 Hz. The ms wave scale changes with Hz, not BPM.'
          });
          done('solve');
        } else {
          setBi(solveMsg, {
            vi: 'Thử lại nhé: BPM chỉ làm đổi thang phách (s). Trong cùng 10 ms, sóng của Lan có nhiều hay ít chu kì hơn mẫu gốc?',
            en: 'Try again: BPM only alters the beat scale (s). In the same 10 ms, does Lan’s wave have more or fewer cycles than the baseline?'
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

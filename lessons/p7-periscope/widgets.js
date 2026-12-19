(function (root) {
  'use strict';
  const KL = root.KL;
  const ID = 'p7-periscope';
  const WNAME = ID + '/periscope-lab';

  const MIN_DEG = 25;
  const MAX_DEG = 65;
  const STEP_DEG = 5;

  function clampDeg(deg) {
    const n = Math.round(Number(deg));
    return Math.max(MIN_DEG, Math.min(MAX_DEG, n));
  }

  // Angle of incidence (with normal) for a horizontal incoming ray hitting a mirror sloped at mirrorDeg below horizontal
  function incidenceFromHorizontal(mirrorDeg) {
    return 90 - Number(mirrorDeg);
  }

  // Reflected ray angle (degrees below +x horizontal) for incoming ray at angleIn hitting mirror sloped at mirrorDeg
  function reflect(angleIn, mirrorDeg) {
    return 2 * Number(mirrorDeg) - Number(angleIn);
  }

  // Signed deviation of exit ray from horizontal (+x) after two mirrors M1, M2
  function exitDeviation(m1, m2) {
    return 2 * Number(m2) - 2 * Number(m1);
  }

  function exitsParallel(m1, m2) {
    return Math.abs(exitDeviation(m1, m2)) < 1e-6;
  }

  function hitsCenterM2(m1) {
    return Math.abs(Number(m1) - 45) < 1e-6;
  }

  function check(task, answer) {
    if (!task) return false;
    if (task.kind === 'incidence') {
      const num = Number(String(answer).replace(',', '.'));
      return Math.abs(num - incidenceFromHorizontal(task.m1)) < 1e-6;
    }
    if (task.kind === 'parallel') {
      return String(answer) === 'both45';
    }
    if (task.kind === 'deviation') {
      const num = Number(String(answer).replace(',', '.'));
      return Math.abs(num - Math.abs(exitDeviation(task.m1, task.m2))) < 1e-6;
    }
    return false;
  }

  const model = {
    minDeg: MIN_DEG,
    maxDeg: MAX_DEG,
    stepDeg: STEP_DEG,
    clampDeg,
    incidenceFromHorizontal,
    reflect,
    exitDeviation,
    exitsParallel,
    hitsCenterM2,
    check
  };

  KL.models = KL.models || {};
  KL.models[ID] = model;

  function widget(host, opts) {
    const ui = KL.ui;
    const S = KL.svg;
    const done = (opts && opts.done) || function () {};

    ui.addStyle(
      'p7ps-style',
      '.p7ps-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}' +
      '.p7ps-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.p7ps-btn{padding:8px 12px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;cursor:pointer;font-weight:700;font-size:15px}' +
      '.p7ps-btn.on{border-color:#0284c7;background:#e0f2fe;color:#0369a1}' +
      '.p7ps-btn.ok{border-color:#16a34a;background:#dcfce7;color:#166534}' +
      '.p7ps-card{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.5}' +
      '.p7ps-q{background:#fff;border:1.5px solid #e2e8f0;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}' +
      '.p7ps-stage svg{width:100%;max-width:420px;height:auto;display:block;margin:0 auto}'
    );

    // Initial state: M1 = 35°, M2 = 45° (does not leak 45° alignment or 55° incidence)
    let m1 = 35;
    let m2 = 45;
    let incSolved = false;
    let parSolved = false;
    let q1Msg = null;
    let q2Msg = null;

    const wrap = ui.h('div.p7ps-wrap');
    const m1Bar = ui.h('div.p7ps-bar');
    const m2Bar = ui.h('div.p7ps-bar');
    const stage = ui.h('div.p7ps-stage');
    const readout = ui.h('div.p7ps-card');
    const q1Box = ui.h('div.p7ps-q');
    const q2Box = ui.h('div.p7ps-q');

    wrap.appendChild(m1Bar);
    wrap.appendChild(m2Bar);
    wrap.appendChild(stage);
    wrap.appendChild(readout);
    wrap.appendChild(q1Box);
    wrap.appendChild(q2Box);
    host.appendChild(wrap);

    function stepM1(delta) {
      let next = m1 + delta;
      if (next > MAX_DEG) next = MIN_DEG;
      if (next < MIN_DEG) next = MAX_DEG;
      m1 = clampDeg(next);
      done('try-m1');
      if (m1 === 45 && m2 === 45) done('try-align');
      render();
    }

    function stepM2(delta) {
      let next = m2 + delta;
      if (next > MAX_DEG) next = MIN_DEG;
      if (next < MIN_DEG) next = MAX_DEG;
      m2 = clampDeg(next);
      if (m1 === 45 && m2 === 45) done('try-align');
      render();
    }

    function drawPeriscope() {
      ui.clear(stage);
      const svg = S.el('svg', {
        viewBox: '0 0 400 296',
        role: 'group',
        'aria-label': 'Mô phỏng đường truyền tia sáng trong kính tiềm vọng / Periscope light-ray simulator'
      });

      svg.appendChild(S.el('rect', { x: 6, y: 6, width: 388, height: 284, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      svg.appendChild(S.biText(200, 30, { vi: 'Thí nghiệm kính tiềm vọng', en: 'Periscope mirror lab' }, { size: 22, weight: 700, fill: '#0f172a' }));

      // Periscope L-Z tube outline (walls)
      svg.appendChild(S.el('path', {
        d: 'M 56 66 L 236 66 L 236 200 L 344 200 M 56 114 L 172 114 L 172 248 L 344 248',
        fill: 'none',
        stroke: '#64748b',
        'stroke-width': 3.5,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      }));

      // Incoming horizontal ray from left to M1 center (204, 90)
      const cx1 = 204, cy1 = 90;
      const cx2 = 204, cy2 = 224;
      svg.appendChild(S.el('line', {
        x1: 56, y1: cy1, x2: cx1, y2: cy1,
        stroke: '#eab308', 'stroke-width': 3.5, 'data-ray': 'in'
      }));

      // Reflected ray from M1
      const refDeg = reflect(0, m1);
      const refRad = (refDeg * Math.PI) / 180;
      const dx1 = Math.cos(refRad);
      const dy1 = Math.sin(refRad);

      if (hitsCenterM2(m1)) {
        // Straight down to M2 center (204, 224)
        svg.appendChild(S.el('line', {
          x1: cx1, y1: cy1, x2: cx2, y2: cy2,
          stroke: '#f59e0b', 'stroke-width': 3.5, 'data-ray': 'mid'
        }));
        // Outgoing ray from M2 at exitDeviation(m1, m2)
        const outDeg = exitDeviation(m1, m2);
        const outRad = (outDeg * Math.PI) / 180;
        const lenOut = 132;
        const ox = Math.round((cx2 + lenOut * Math.cos(outRad)) * 10) / 10;
        const oy = Math.round((cy2 + lenOut * Math.sin(outRad)) * 10) / 10;
        svg.appendChild(S.el('line', {
          x1: cx2, y1: cy2, x2: ox, y2: oy,
          stroke: exitsParallel(m1, m2) ? '#16a34a' : '#ef4444',
          'stroke-width': 3.5,
          'data-ray': 'out'
        }));
      } else {
        // Ray hits left or right wall of vertical shaft (x = 236 or x = 172) or y = 248
        let tMax = 134;
        if (dx1 > 1e-4) tMax = Math.min(tMax, (236 - cx1) / dx1);
        if (dx1 < -1e-4) tMax = Math.min(tMax, (172 - cx1) / dx1);
        if (dy1 > 1e-4) tMax = Math.min(tMax, (248 - cy1) / dy1);
        const hx = Math.round((cx1 + tMax * dx1) * 10) / 10;
        const hy = Math.round((cy1 + tMax * dy1) * 10) / 10;
        svg.appendChild(S.el('line', {
          x1: cx1, y1: cy1, x2: hx, y2: hy,
          stroke: '#ef4444', 'stroke-width': 3.5, 'stroke-dasharray': '6 4', 'data-ray': 'mid-miss'
        }));
        svg.appendChild(S.el('circle', { cx: hx, cy: hy, r: 5, fill: '#ef4444' }));
      }

      // Clickable Mirror M1
      const m1Rad = (m1 * Math.PI) / 180;
      const halfL = 28;
      const m1x1 = Math.round((cx1 - halfL * Math.cos(m1Rad)) * 10) / 10;
      const m1y1 = Math.round((cy1 - halfL * Math.sin(m1Rad)) * 10) / 10;
      const m1x2 = Math.round((cx1 + halfL * Math.cos(m1Rad)) * 10) / 10;
      const m1y2 = Math.round((cy1 + halfL * Math.sin(m1Rad)) * 10) / 10;

      const elM1 = S.el('line', {
        x1: m1x1, y1: m1y1, x2: m1x2, y2: m1y2,
        stroke: '#0284c7', 'stroke-width': 7, 'stroke-linecap': 'round',
        role: 'button', tabindex: '0', 'data-mirror': 'm1',
        'aria-label': `Gương trên M1 đang nghiêng ${m1} độ, bấm để xoay thêm 5 độ / Top mirror M1 at ${m1} degrees, press to rotate by 5 degrees`,
        style: 'cursor:pointer'
      });
      elM1.addEventListener('click', () => stepM1(STEP_DEG));
      elM1.addEventListener('keydown', (e) => {
        if (e && (e.key === 'Enter' || e.key === ' ')) {
          if (e.preventDefault) e.preventDefault();
          stepM1(STEP_DEG);
        }
      });
      svg.appendChild(elM1);

      // Clickable Mirror M2
      const m2Rad = (m2 * Math.PI) / 180;
      const m2x1 = Math.round((cx2 - halfL * Math.cos(m2Rad)) * 10) / 10;
      const m2y1 = Math.round((cy2 - halfL * Math.sin(m2Rad)) * 10) / 10;
      const m2x2 = Math.round((cx2 + halfL * Math.cos(m2Rad)) * 10) / 10;
      const m2y2 = Math.round((cy2 + halfL * Math.sin(m2Rad)) * 10) / 10;

      const elM2 = S.el('line', {
        x1: m2x1, y1: m2y1, x2: m2x2, y2: m2y2,
        stroke: '#0f766e', 'stroke-width': 7, 'stroke-linecap': 'round',
        role: 'button', tabindex: '0', 'data-mirror': 'm2',
        'aria-label': `Gương dưới M2 đang nghiêng ${m2} độ, bấm để xoay thêm 5 độ / Bottom mirror M2 at ${m2} degrees, press to rotate by 5 degrees`,
        style: 'cursor:pointer'
      });
      elM2.addEventListener('click', () => stepM2(STEP_DEG));
      elM2.addEventListener('keydown', (e) => {
        if (e && (e.key === 'Enter' || e.key === ' ')) {
          if (e.preventDefault) e.preventDefault();
          stepM2(STEP_DEG);
        }
      });
      svg.appendChild(elM2);

      // Labels (size 22 per Rule 44, placed cleanly away from tube)
      svg.appendChild(S.biText(310, 96, { vi: `M1: ${m1}°`, en: `M1: ${m1}°` }, { size: 22, weight: 800, fill: '#0369a1' }));
      svg.appendChild(S.biText(92, 228, { vi: `M2: ${m2}°`, en: `M2: ${m2}°` }, { size: 22, weight: 800, fill: '#0f766e' }));

      stage.appendChild(svg);
    }

    function render() {
      ui.clear(m1Bar);
      m1Bar.appendChild(ui.bi({ vi: `Gương trên M1 (${m1}°):`, en: `Top mirror M1 (${m1}°):` }));
      m1Bar.appendChild(ui.h('button.p7ps-btn', { 'data-m1-minus': '1', onclick: () => stepM1(-STEP_DEG) }, ui.bi({ vi: '−5°', en: '−5°' })));
      m1Bar.appendChild(ui.h('button.p7ps-btn', { 'data-m1-plus': '1', onclick: () => stepM1(STEP_DEG) }, ui.bi({ vi: '+5°', en: '+5°' })));

      ui.clear(m2Bar);
      m2Bar.appendChild(ui.bi({ vi: `Gương dưới M2 (${m2}°):`, en: `Bottom mirror M2 (${m2}°):` }));
      m2Bar.appendChild(ui.h('button.p7ps-btn', { 'data-m2-minus': '1', onclick: () => stepM2(-STEP_DEG) }, ui.bi({ vi: '−5°', en: '−5°' })));
      m2Bar.appendChild(ui.h('button.p7ps-btn', { 'data-m2-plus': '1', onclick: () => stepM2(STEP_DEG) }, ui.bi({ vi: '+5°', en: '+5°' })));

      drawPeriscope();

      ui.clear(readout);
      const statusVi = hitsCenterM2(m1)
        ? (exitsParallel(m1, m2)
          ? 'Tia sáng đi thẳng xuống gương M2 rồi ló ra nằm ngang.'
          : 'Tia sáng tới gương M2 nhưng tia ló bị lệch khỏi phương ngang.')
        : 'Tia phản xạ từ M1 đập vào thành ống, chưa xuống thẳng gương M2.';
      const statusEn = hitsCenterM2(m1)
        ? (exitsParallel(m1, m2)
          ? 'The ray goes straight down to M2 and exits horizontally.'
          : 'The ray reaches M2, but the exit ray tilts away from horizontal.')
        : 'The ray from M1 hits the tube wall instead of going straight down to M2.';

      readout.appendChild(ui.bi({
        vi: `M1 = ${m1}°, M2 = ${m2}° — ${statusVi} (Bấm vào gương hoặc nút ±5° để xoay.)`,
        en: `M1 = ${m1}°, M2 = ${m2}° — ${statusEn} (Click mirrors or ±5° buttons to rotate.)`
      }));

      // Task 1: M1 = 45°, M2 = 55° (off by 10°) -> exit ray tilts by 2 × 10° = 20°
      ui.clear(q1Box);
      q1Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 1: Khi M1 = 45° và xoay gương M2 thêm 10° (lên 55°), tia ló lệch khỏi phương ngang bao nhiêu độ?',
        en: 'Task 1: With M1 = 45° and mirror M2 rotated 10° (to 55°), how many degrees does the exit ray tilt from horizontal?'
      }));
      const q1Row = ui.h('div.p7ps-bar');
      ['10', '20', '30'].forEach((v) => {
        const cls = incSolved && v === '20' ? '.ok' : '';
        q1Row.appendChild(ui.h('button.p7ps-btn' + cls, {
          'data-q1': v,
          onclick: () => {
            if (check({ kind: 'deviation', m1: 45, m2: 55 }, v)) {
              incSolved = true;
              q1Msg = { vi: 'Đúng! Gương M2 lệch 10° nên tia ló lệch gấp đôi: 2 × 10° = 20°.', en: 'Right! Mirror M2 is off by 10°, so the exit ray tilts twice as much: 2 × 10° = 20°.' };
              done('check-inc');
            } else {
              q1Msg = { vi: 'Thử đặt M1 = 45°, M2 = 55°; khi gương lệch x°, tia ló lệch gấp đôi góc lệch gương nhé.', en: 'Try M1 = 45°, M2 = 55°; a mirror tilt of x° shifts the exit ray by 2x°.' };
            }
            render();
          }
        }, ui.bi({ vi: v + '°', en: v + '°' })));
      });
      q1Box.appendChild(q1Row);
      if (q1Msg) q1Box.appendChild(ui.bi(q1Msg));

      // Task 2: What condition makes ray go straight down and exit horizontally?
      ui.clear(q2Box);
      q2Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 2: Để tia sáng đi thẳng dọc ống rồi ló ra nằm ngang song song tia vào, hai gương cần đặt thế nào?',
        en: 'Task 2: For the ray to go straight down the tube and exit horizontally parallel to the incoming ray, how should the two mirrors be placed?'
      }));
      const q2Row = ui.h('div.p7ps-bar');
      [
        { id: 'both45', vi: 'Đều nghiêng 45°, song song', en: 'Both at 45° and parallel' },
        { id: 'perp', vi: 'Đặt vuông góc 90° với nhau', en: 'Placed at 90° to each other' },
        { id: 'flat', vi: 'Đặt nằm ngang 0° song song', en: 'Both flat at 0° and parallel' }
      ].forEach((opt) => {
        const cls = parSolved && opt.id === 'both45' ? '.ok' : '';
        q2Row.appendChild(ui.h('button.p7ps-btn' + cls, {
          'data-q2': opt.id,
          onclick: () => {
            if (check({ kind: 'parallel' }, opt.id)) {
              parSolved = true;
              q2Msg = { vi: 'Chuẩn! Gương 45° bẻ tia vuông góc 90°, và hai gương song song giữ tia ló song song tia vào.', en: 'Spot on! A 45° mirror turns the ray 90°, and parallel mirrors keep the exit ray parallel to the incoming ray.' };
              done('check-par');
            } else {
              q2Msg = { vi: 'Thử xoay M1 và M2 trên mô phỏng để thấy tia sáng đi thẳng dọc ống và ra ngang nhé.', en: 'Try rotating M1 and M2 in the simulator to send the ray straight down and out horizontally.' };
            }
            render();
          }
        }, ui.bi({ vi: opt.vi, en: opt.en })));
      });
      q2Box.appendChild(q2Row);
      if (q2Msg) q2Box.appendChild(ui.bi(q2Msg));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget(WNAME, widget);
})(typeof window !== 'undefined' ? window : globalThis);

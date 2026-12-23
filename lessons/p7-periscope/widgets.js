/* p7-periscope/widgets.js - Interactive periscope mirror-angle simulator (Luat 31 & 91).
 * Original widget; rays obey angle of incidence = angle of reflection.
 */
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

  /* Tube seen from the side: M1 at (204, 110), M2 at (204, 244); frame edge on the right at x = 394, where the level ray leaves. */
  const M1_AT = { x: 204, y: 110 };
  const M2_AT = { x: 204, y: 244 };
  const HALF = 18;
  const FRAME_X = 394;
  const WALLS = [
    { x1: 48, y1: 86, x2: 236, y2: 86 }, { x1: 236, y1: 86, x2: 236, y2: 220 }, { x1: 236, y1: 220, x2: 352, y2: 220 },
    { x1: 48, y1: 134, x2: 172, y2: 134 }, { x1: 172, y1: 134, x2: 172, y2: 268 }, { x1: 172, y1: 268, x2: 352, y2: 268, floor: true }
  ];
  function mirrorEnds(at, deg) {
    const r = (deg * Math.PI) / 180, c = HALF * Math.cos(r), s = HALF * Math.sin(r);
    return { x1: at.x - c, y1: at.y - s, x2: at.x + c, y2: at.y + s };
  }
  // First thing a ray from (x, y) in direction deg meets: a wall, mirror M2 or the frame. A ray never stops in mid-air.
  function firstHit(x, y, deg, m2) {
    const dx = Math.cos((deg * Math.PI) / 180), dy = Math.sin((deg * Math.PI) / 180);
    const things = WALLS.map((w) => Object.assign({ kind: w.floor ? 'floor' : 'wall' }, w));
    if (m2 != null) things.push(Object.assign({ kind: 'm2' }, mirrorEnds(M2_AT, m2)));
    things.push({ kind: 'frame', x1: FRAME_X, y1: 6, x2: FRAME_X, y2: 310 });
    let best = null;
    things.forEach((w) => {
      const ex = w.x2 - w.x1, ey = w.y2 - w.y1, det = ex * dy - ey * dx;
      if (Math.abs(det) < 1e-9) return;
      const t = (ex * (w.y1 - y) - ey * (w.x1 - x)) / det;
      const u = (dx * (w.y1 - y) - dy * (w.x1 - x)) / det;
      if (t > 1e-6 && u >= -1e-9 && u <= 1 + 1e-9 && (!best || t < best.t)) best = { t, kind: w.kind, x: x + t * dx, y: y + t * dy };
    });
    return best;
  }
  // Path after M1: one leg, or two legs when the ray meets M2
  function trace(m1, m2) {
    const d1 = reflect(0, m1), a = firstHit(M1_AT.x, M1_AT.y, d1, m2);
    const legs = [{ x1: M1_AT.x, y1: M1_AT.y, x2: a.x, y2: a.y, deg: d1 }];
    if (a.kind !== 'm2') return { legs, end: a.kind };
    const d2 = reflect(d1, m2), b = firstHit(a.x, a.y, d2, null);
    legs.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, deg: d2 });
    return { legs, end: b.kind };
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
    WALLS,
    M2_AT,
    mirrorEnds,
    trace,
    check
  };

  KL.models = KL.models || {};
  KL.models[ID] = model;

  function addBiText(S, svg, x, y, vi, en, opts) {
    const g = S.el('g', { class: 'bi-svg' });
    const fs = (opts && opts.size) || 21;
    const enFs = Math.max(18, fs - 3);
    const gap = Math.max(24, Math.ceil(fs * 1.15));
    const anchor = (opts && opts.anchor) || 'middle';
    const weight = (opts && opts.weight) || 800;
    const fill = (opts && opts.fill) || '#0f172a';
    g.appendChild(S.el('text', { x, y, 'text-anchor': anchor, 'font-size': fs, 'font-weight': weight, fill, class: 'vi', text: vi }));
    g.appendChild(S.el('text', { x, y: y + gap, 'text-anchor': anchor, 'font-size': enFs, 'font-weight': weight, fill, class: 'en', text: en }));
    svg.appendChild(g);
  }

  function widget(host, opts) {
    const ui = KL.ui;
    const S = KL.svg;
    const rawDone = (opts && opts.done) || function () {};
    const reported = {};
    function done(id) {
      if (reported[id]) return;
      reported[id] = true;
      rawDone(id);
    }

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

    // Initial state: M1 = 35°, M2 = 45° (does not leak the 45° alignment or the answer to task 1)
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
      render();
      done('try-m1');
      if (m1 === 45 && m2 === 45) done('try-align');
    }

    function stepM2(delta) {
      let next = m2 + delta;
      if (next > MAX_DEG) next = MIN_DEG;
      if (next < MIN_DEG) next = MAX_DEG;
      m2 = clampDeg(next);
      render();
      if (m1 === 45 && m2 === 45) done('try-align');
    }

    function drawPeriscope() {
      ui.clear(stage);
      const svg = S.el('svg', {
        viewBox: '0 0 400 316',
        role: 'group',
        'aria-label': 'Mô phỏng đường truyền tia sáng trong kính tiềm vọng / Periscope light-ray simulator'
      });

      svg.appendChild(S.el('rect', { x: 6, y: 6, width: 388, height: 304, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      addBiText(S, svg, 200, 32, 'Thí nghiệm kính tiềm vọng', 'Periscope mirror lab', { size: 21, weight: 800, fill: '#0f172a' });

      // Periscope Z-tube outline (walls)
      svg.appendChild(S.el('path', {
        d: 'M 48 86 L 236 86 L 236 220 L 352 220 M 48 134 L 172 134 L 172 268 L 352 268',
        fill: 'none',
        stroke: '#64748b',
        'stroke-width': 3.5,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      }));

      const r1 = (v) => Math.round(v * 10) / 10;
      const drawRay = (leg, stroke, name, dashed) => svg.appendChild(S.el('line', {
        x1: r1(leg.x1), y1: r1(leg.y1), x2: r1(leg.x2), y2: r1(leg.y2),
        stroke, 'stroke-width': 3.5, 'stroke-dasharray': dashed ? '6 4' : null, 'data-ray': name
      }));

      // Incoming horizontal ray from the frame to M1 center, then the traced path
      drawRay({ x1: 6, y1: M1_AT.y, x2: M1_AT.x, y2: M1_AT.y }, '#eab308', 'in');
      const path = trace(m1, m2);
      const last = path.legs[path.legs.length - 1];
      if (path.legs.length === 2) {
        drawRay(path.legs[0], '#f59e0b', 'mid');
        drawRay(last, path.end === 'frame' ? '#16a34a' : '#ef4444', 'out');
      } else {
        drawRay(last, '#ef4444', 'mid-miss', true);
      }
      if (path.end !== 'frame') svg.appendChild(S.el('circle', { cx: r1(last.x2), cy: r1(last.y2), r: 5, fill: '#ef4444' }));

      // A wide see-through line under each mirror makes it easier to tap
      const tapLine = (e, step) => {
        const t = S.el('line', { x1: r1(e.x1), y1: r1(e.y1), x2: r1(e.x2), y2: r1(e.y2), stroke: 'rgba(255,255,255,0.01)', 'stroke-width': 30, 'stroke-linecap': 'round', 'aria-hidden': 'true', style: 'cursor:pointer' });
        t.addEventListener('click', step);
        svg.appendChild(t);
      };

      // Clickable Mirror M1
      const e1 = mirrorEnds(M1_AT, m1);
      tapLine(e1, () => stepM1(STEP_DEG));
      const elM1 = S.el('line', {
        x1: r1(e1.x1), y1: r1(e1.y1), x2: r1(e1.x2), y2: r1(e1.y2),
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
      const e2 = mirrorEnds(M2_AT, m2);
      tapLine(e2, () => stepM2(STEP_DEG));
      const elM2 = S.el('line', {
        x1: r1(e2.x1), y1: r1(e2.y1), x2: r1(e2.x2), y2: r1(e2.y2),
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

      svg.appendChild(S.el('text', { x: 314, y: 118, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 800, fill: '#0369a1', text: `M1: ${m1}°` }));
      svg.appendChild(S.el('text', { x: 94, y: 252, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 800, fill: '#0f766e', text: `M2: ${m2}°` }));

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
      const path = trace(m1, m2);
      const status = path.end === 'frame'
        ? { vi: 'Tia sáng đi thẳng xuống gương M2 rồi ló ra nằm ngang.', en: 'The ray goes straight down to M2 and exits horizontally.' }
        : path.legs.length === 2
          ? { vi: 'Tia tới giữa gương M2, nhưng tia ló bị chếch nên đập vào thành ống.', en: 'The ray reaches the middle of M2, but it leaves at a slant and hits the tube wall.' }
          : path.end === 'floor'
            ? { vi: 'Tia từ M1 chạm đáy ống ngay cạnh M2, chưa tới gương M2.', en: 'The ray from M1 hits the bottom of the tube beside M2 and misses the mirror.' }
            : { vi: 'Tia từ M1 đập vào thành ống, chưa tới gương M2.', en: 'The ray from M1 hits the tube wall and never reaches M2.' };

      readout.appendChild(ui.bi({
        vi: `M1 = ${m1}°, M2 = ${m2}° — ${status.vi} (Bấm vào gương hoặc nút ±5° để xoay.)`,
        en: `M1 = ${m1}°, M2 = ${m2}° — ${status.en} (Click mirrors or ±5° buttons to rotate.)`
      }));

      // Task 1: Angle of incidence when a horizontal ray hits M1 at 60° -> 90° - 60° = 30° (M1 = 35° belongs to question a1)
      ui.clear(q1Box);
      q1Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 1: Khi tia tới nằm ngang gặp gương trên M1 nghiêng 60° so với phương ngang, góc tới i (giữa tia tới và pháp tuyến) bằng bao nhiêu?',
        en: 'Task 1: When a horizontal ray hits top mirror M1 tilted 60° below horizontal, what is the angle of incidence i (to the normal)?'
      }));
      const q1Row = ui.h('div.p7ps-bar');
      ['60', '30', '45'].forEach((v) => {
        const cls = incSolved && v === '30' ? '.ok' : '';
        q1Row.appendChild(ui.h('button.p7ps-btn' + cls, {
          'data-q1': v,
          onclick: () => {
            let finished = false;
            if (check({ kind: 'incidence', m1: 60 }, v)) {
              incSolved = true;
              q1Msg = { vi: 'Đúng! Pháp tuyến vuông góc với mặt gương nên góc tới i = 90° − 60° = 30°.', en: 'Right! The normal is perpendicular to the mirror, so incidence angle i = 90° − 60° = 30°.' };
              finished = true;
            } else {
              q1Msg = { vi: 'Pháp tuyến vuông góc với mặt gương. Tia tới hợp với pháp tuyến góc nào?', en: 'The normal is perpendicular to the mirror. What angle does the ray make with it?' };
            }
            render();
            if (finished) done('check-inc');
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
            let finished = false;
            if (check({ kind: 'parallel' }, opt.id)) {
              parSolved = true;
              q2Msg = { vi: 'Chuẩn! Gương 45° bẻ tia vuông góc 90°, và hai gương song song giữ tia ló song song tia vào.', en: 'Right! A 45° mirror turns the ray 90°, and parallel mirrors keep the exit ray parallel to the incoming ray.' };
              finished = true;
            } else {
              q2Msg = { vi: 'Thử xoay M1 và M2 trên mô phỏng để thấy tia sáng đi thẳng dọc ống và ra ngang nhé.', en: 'Try rotating M1 and M2 in the simulator to send the ray straight down and out horizontally.' };
            }
            render();
            if (finished) done('check-par');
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

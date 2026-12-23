(function (root) {
  'use strict';
  const KL = root.KL;
  const ID = 's3-rain-gauge';
  const WNAME = ID + '/rain-gauge';

  // Assumed 7-day rainfall in millimetres (natural numbers only, Grade 3)
  const DAYS = [
    { id: 'T2', vi: 'Thứ Hai', shortVi: 'T2', en: 'Mon', mm: 6 },
    { id: 'T3', vi: 'Thứ Ba', shortVi: 'T3', en: 'Tue', mm: 0 },
    { id: 'T4', vi: 'Thứ Tư', shortVi: 'T4', en: 'Wed', mm: 18 },
    { id: 'T5', vi: 'Thứ Năm', shortVi: 'T5', en: 'Thu', mm: 12 },
    { id: 'T6', vi: 'Thứ Sáu', shortVi: 'T6', en: 'Fri', mm: 25 },
    { id: 'T7', vi: 'Thứ Bảy', shortVi: 'T7', en: 'Sat', mm: 9 },
    { id: 'CN', vi: 'Chủ Nhật', shortVi: 'CN', en: 'Sun', mm: 0 }
  ];

  function weekTotal(rows) {
    return (rows || DAYS).reduce((s, r) => s + Number(r.mm || 0), 0);
  }
  function wettest(rows) {
    const list = rows || DAYS;
    if (!list.length) return null;
    return list.reduce((best, r) => (Number(r.mm) > Number(best.mm) ? r : best), list[0]);
  }
  function diff(a, b) {
    return Math.abs(Number(a) - Number(b));
  }
  function check(task, answer) {
    if (!task) return false;
    if (task.kind === 'wettest') {
      const w = wettest(DAYS);
      return !!w && String(answer) === w.id;
    }
    if (task.kind === 'sum3') {
      const sum = (task.days || []).reduce((s, id) => {
        const d = DAYS.find((x) => x.id === id);
        return s + (d ? d.mm : 0);
      }, 0);
      return Number(answer) === sum;
    }
    return false;
  }

  const model = { days: DAYS, weekTotal, wettest, diff, check };
  KL.models = KL.models || {};
  KL.models[ID] = model;

  function widget(host, opts) {
    const ui = KL.ui;
    const S = KL.svg;
    const done = (opts && opts.done) || function () {};

    ui.addStyle(
      's3rg-style',
      '.s3rg-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}' +
      '.s3rg-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.s3rg-btn{padding:8px 12px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;cursor:pointer;font-weight:700;font-size:15px}' +
      '.s3rg-btn.on{border-color:#0284c7;background:#e0f2fe;color:#0369a1}' +
      '.s3rg-btn.ok{border-color:#16a34a;background:#dcfce7;color:#166534}' +
      '.s3rg-card{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.5}' +
      '.s3rg-q{background:#fff;border:1.5px solid #e2e8f0;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}' +
      '.s3rg-stage svg{width:100%;max-width:420px;height:auto;display:block;margin:0 auto}'
    );

    // Initial state: T2 (6 mm) — hides wettest day (T6) and 3-day total (55 mm)
    let activeId = 'T2';
    let wetSolved = false;
    let sumSolved = false;
    let q1Msg = null;
    let q2Msg = null;

    const wrap = ui.h('div.s3rg-wrap');
    const bar = ui.h('div.s3rg-bar');
    const stage = ui.h('div.s3rg-stage');
    const readout = ui.h('div.s3rg-card');
    const q1Box = ui.h('div.s3rg-q');
    const q2Box = ui.h('div.s3rg-q');

    wrap.appendChild(bar);
    wrap.appendChild(stage);
    wrap.appendChild(readout);
    wrap.appendChild(q1Box);
    wrap.appendChild(q2Box);
    host.appendChild(wrap);

    function pickDay(id) {
      activeId = id;
      const d = DAYS.find((x) => x.id === id);
      if (d && d.mm === 0) done('try-dry');
      if (d && d.id === 'T5') done('try-wet');
      render();
    }

    function drawGauge() {
      ui.clear(stage);
      const cur = DAYS.find((x) => x.id === activeId) || DAYS[0];
      const svg = S.el('svg', {
        viewBox: '0 0 400 318',
        role: 'group',
        'aria-label': 'Ống đo mưa bằng chai nhựa 7 ngày / 7-day plastic bottle rain gauge'
      });
      svg.appendChild(S.el('rect', { x: 6, y: 6, width: 388, height: 306, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      svg.appendChild(S.biText(200, 30, { vi: 'Ống đo mưa Tuần 1 (giả sử)', en: 'Week 1 rain gauge (assumed)' }, { size: 22, gap: 25, weight: 700, fill: '#0f172a' }));

      // Left side: Straight-walled plastic bottle gauge (0..30 mm, 5 px per mm)
      const botY = 248;
      const pxPerMm = 5;
      const waterH = cur.mm * pxPerMm;
      const waterY = botY - waterH;

      // Bottle outline
      svg.appendChild(S.el('rect', { x: 42, y: 88, width: 76, height: 160, rx: 4, fill: '#fff', stroke: '#0284c7', 'stroke-width': 2.5 }));
      // Water column (exact scale)
      if (waterH > 0) {
        svg.appendChild(S.el('rect', { x: 44, y: waterY, width: 72, height: waterH, fill: '#38bdf8', opacity: '0.75' }));
      }
      // Ruler ticks (0, 10, 20, 30 mm)
      [0, 10, 20, 30].forEach((mm) => {
        const y = botY - mm * pxPerMm;
        svg.appendChild(S.el('line', { x1: 118, y1: y, x2: 128, y2: y, stroke: '#334155', 'stroke-width': 2 }));
        svg.appendChild(S.biText(146, y + 6, { vi: String(mm), en: String(mm) }, { size: 22, weight: 700, fill: '#334155' }));
      });
      svg.appendChild(S.biText(80, 274, { vi: cur.shortVi + ': ' + cur.mm + ' mm', en: cur.en + ': ' + cur.mm + ' mm' }, { size: 22, gap: 25, weight: 800, fill: '#0369a1' }));

      // Right side: 7 clickable day bars (Rule 46 keyboard accessible)
      svg.appendChild(S.biText(286, 86, { vi: 'Bấm ngày để xem', en: 'Tap a day' }, { size: 22, gap: 25, weight: 700, fill: '#475569' }));
      DAYS.forEach((d, idx) => {
        const bx = 188 + idx * 28;
        const on = d.id === activeId;
        if (d.mm > 0) {
          const bh = d.mm * 4;
          const by = 244 - bh;
          svg.appendChild(S.el('rect', {
            x: bx, y: by, width: 22, height: bh, rx: 4,
            fill: on ? '#0284c7' : '#93c5fd',
            stroke: on ? '#0f172a' : 'none', 'stroke-width': on ? 2 : 0
          }));
        } else {
          svg.appendChild(S.el('rect', {
            x: bx, y: 241, width: 22, height: 3, rx: 1,
            fill: 'none',
            stroke: on ? '#0f172a' : '#94a3b8', 'stroke-width': on ? 2 : 1.5
          }));
        }
        const hitEl = S.el('rect', {
          x: bx, y: 124, width: 22, height: 120, rx: 4,
          fill: 'rgba(255,255,255,0.01)',
          stroke: 'none',
          role: 'button', tabindex: '0',
          'aria-label': `${d.vi}: ${d.mm} mm / ${d.en}: ${d.mm} mm`,
          'data-bar-day': d.id,
          style: 'cursor:pointer'
        });
        hitEl.addEventListener('click', () => pickDay(d.id));
        hitEl.addEventListener('keydown', (e) => {
          if (e && (e.key === 'Enter' || e.key === ' ')) {
            if (e.preventDefault) e.preventDefault();
            pickDay(d.id);
          }
        });
        svg.appendChild(hitEl);
      });
      svg.appendChild(S.el('line', { x1: 184, y1: 244, x2: 384, y2: 244, stroke: '#64748b', 'stroke-width': 2 }));
      svg.appendChild(S.biText(284, 274, { vi: 'T2 → CN (mm)', en: 'Mon → Sun (mm)' }, { size: 22, gap: 25, weight: 700, fill: '#475569' }));

      stage.appendChild(svg);
    }

    function render() {
      ui.clear(bar);
      bar.appendChild(ui.bi({ vi: 'Chọn ngày:', en: 'Pick a day:' }));
      DAYS.forEach((d) => {
        bar.appendChild(ui.h('button.s3rg-btn' + (activeId === d.id ? '.on' : ''), {
          'data-day': d.id,
          onclick: () => pickDay(d.id)
        }, ui.bi({ vi: d.shortVi, en: d.en })));
      });

      drawGauge();

      const cur = DAYS.find((x) => x.id === activeId) || DAYS[0];
      ui.clear(readout);
      const extraVi = wetSolved && sumSolved ? ' · Tổng T4 + T5 + T6 = 55 mm.' : '.';
      const extraEn = wetSolved && sumSolved ? ' · Wed + Thu + Fri = 55 mm.' : '.';
      readout.appendChild(ui.bi({
        vi: `${cur.vi}: mực nước mưa trong ống là ${cur.mm} mm` + (cur.mm === 0 ? ' (trời không mưa)' : '') + extraVi,
        en: `${cur.en}: rain gauge reading is ${cur.mm} mm` + (cur.mm === 0 ? ' (no rain)' : '') + extraEn
      }));

      // Task 1: Wettest day (T6 = 25 mm)
      ui.clear(q1Box);
      q1Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 1: Xem cả 7 ngày, hôm nào mưa nhiều nhất?',
        en: 'Task 1: Check all 7 days — which day had the most rain?'
      }));
      const q1Row = ui.h('div.s3rg-bar');
      [
        { id: 'T4', vi: 'Thứ Tư', en: 'Wednesday' },
        { id: 'T6', vi: 'Thứ Sáu', en: 'Friday' },
        { id: 'T7', vi: 'Thứ Bảy', en: 'Saturday' }
      ].forEach((opt) => {
        const cls = wetSolved && opt.id === 'T6' ? '.ok' : '';
        q1Row.appendChild(ui.h('button.s3rg-btn' + cls, {
          'data-q1': opt.id,
          onclick: () => {
            if (check({ kind: 'wettest' }, opt.id)) {
              wetSolved = true;
              q1Msg = { vi: 'Đúng! Thứ Sáu mưa 25 mm, cao nhất cả tuần.', en: 'Right! Friday had 25 mm, the highest all week.' };
              done('check-wettest');
            } else {
              q1Msg = { vi: 'Chưa phải! Bấm xem cột cao nhất trong 7 ngày nhé.', en: 'Not quite! Tap the tallest bar across all 7 days.' };
            }
            render();
          }
        }, ui.bi({ vi: opt.vi, en: opt.en })));
      });
      q1Box.appendChild(q1Row);
      if (q1Msg) q1Box.appendChild(ui.bi(q1Msg));

      // Task 2: Sum of T4 (18) + T5 (12) + T6 (25) = 55 mm
      ui.clear(q2Box);
      q2Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 2: Cộng lượng mưa ba ngày Thứ Tư, Thứ Năm và Thứ Sáu được bao nhiêu mm?',
        en: 'Task 2: Add the rain on Wednesday, Thursday, and Friday. How many mm in total?'
      }));
      const q2Row = ui.h('div.s3rg-bar');
      ['45', '55', '65'].forEach((v) => {
        const cls = sumSolved && v === '55' ? '.ok' : '';
        q2Row.appendChild(ui.h('button.s3rg-btn' + cls, {
          'data-q2': v,
          onclick: () => {
            if (check({ kind: 'sum3', days: ['T4', 'T5', 'T6'] }, v)) {
              sumSolved = true;
              q2Msg = { vi: 'Chuẩn! 18 + 12 + 25 = 55 mm.', en: 'Spot on! 18 + 12 + 25 = 55 mm.' };
              done('check-total');
            } else {
              q2Msg = { vi: 'Bấm xem T4 (18 mm), T5 (12 mm), T6 (25 mm) rồi cộng lại nhé.', en: 'Check Wed (18 mm), Thu (12 mm), Fri (25 mm) and add them.' };
            }
            render();
          }
        }, ui.bi({ vi: v + ' mm', en: v + ' mm' })));
      });
      q2Box.appendChild(q2Row);
      if (q2Msg) q2Box.appendChild(ui.bi(q2Msg));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget(WNAME, widget);
})(typeof window !== 'undefined' ? window : globalThis);

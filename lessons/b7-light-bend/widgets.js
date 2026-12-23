(function (root) {
  'use strict';
  const KL = root.KL;
  const ID = 'b7-light-bend';
  const WNAME = ID + '/phototropism-angle';

  // Unified assumed tilt from vertical (degrees) after 0, 2, 4, 5, 6 days toward window light
  const ANGLES = { 0: 0, 2: 12, 4: 24, 5: 30, 6: 35 };

  function angleAt(day, side) {
    const a = ANGLES[Number(day)] != null ? ANGLES[Number(day)] : 0;
    return { deg: a, side: side === 'left' ? 'left' : 'right' };
  }
  function complement(a) {
    return 90 - Number(a);
  }
  function supplement(a) {
    return 180 - Number(a);
  }
  function check(task, answer) {
    if (!task) return false;
    const num = Number(String(answer).replace(',', '.'));
    if (task.kind === 'comp') {
      return num === complement(angleAt(task.day, 'right').deg);
    }
    if (task.kind === 'supp') {
      const ground = complement(angleAt(task.day, 'right').deg);
      return num === supplement(ground);
    }
    return false;
  }

  const model = { angles: ANGLES, angleAt, complement, supplement, check };
  KL.models = KL.models || {};
  KL.models[ID] = model;

  function widget(host, opts) {
    const ui = KL.ui;
    const S = KL.svg;
    const done = (opts && opts.done) || function () {};

    ui.addStyle(
      'b7lb-style',
      '.b7lb-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}' +
      '.b7lb-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.b7lb-btn{padding:8px 14px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;cursor:pointer;font-weight:700;font-size:15px}' +
      '.b7lb-btn.on{border-color:#0284c7;background:#e0f2fe;color:#0369a1}' +
      '.b7lb-btn.ok{border-color:#16a34a;background:#dcfce7;color:#166534}' +
      '.b7lb-card{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.5}' +
      '.b7lb-q{background:#fff;border:1.5px solid #e2e8f0;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}' +
      '.b7lb-stage svg{width:100%;max-width:420px;height:auto;display:block;margin:0 auto}'
    );

    // Initial state: day 0, right window (0 deg) — hides 60 deg and 125 deg
    let day = 0;
    let side = 'right';
    let compSolved = false;
    let suppSolved = false;
    let q1Msg = null;
    let q2Msg = null;

    const wrap = ui.h('div.b7lb-wrap');
    const sideBar = ui.h('div.b7lb-bar');
    const dayBar = ui.h('div.b7lb-bar');
    const stage = ui.h('div.b7lb-stage');
    const readout = ui.h('div.b7lb-card');
    const q1Box = ui.h('div.b7lb-q');
    const q2Box = ui.h('div.b7lb-q');

    wrap.appendChild(sideBar);
    wrap.appendChild(dayBar);
    wrap.appendChild(stage);
    wrap.appendChild(readout);
    wrap.appendChild(q1Box);
    wrap.appendChild(q2Box);
    host.appendChild(wrap);

    function biSvgText(x, y, vi, en, o) {
      const cfg = o || {};
      const fs = cfg.size || 21;
      const enFs = cfg.enSize || 18;
      const gap = Math.max(25, Math.ceil(fs * 1.15));
      const g = S.el('g', { class: 'bi-svg' });
      g.appendChild(S.el('text', {
        class: 'vi', x, y, 'text-anchor': cfg.anchor || 'middle',
        'font-size': fs, 'font-weight': cfg.weight || 800, fill: cfg.fill || '#0f172a', text: vi
      }));
      g.appendChild(S.el('text', {
        class: 'en', x, y: y + gap, 'text-anchor': cfg.anchor || 'middle',
        'font-size': enFs, 'font-weight': 700, fill: cfg.fill || '#0f172a', opacity: 0.85, text: en
      }));
      return g;
    }

    function drawPlant() {
      ui.clear(stage);
      const st = angleAt(day, side);
      const deg = st.deg;
      const sign = side === 'right' ? 1 : -1;
      const rad = (deg * Math.PI) / 180;

      const svg = S.el('svg', {
        viewBox: '0 0 400 310',
        role: 'img',
        'aria-label': 'Thước đo góc độ nghiêng thân cây / Phototropism stem tilt protractor'
      });
      svg.appendChild(S.el('rect', { x: 6, y: 6, width: 388, height: 298, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      svg.appendChild(biSvgText(200, 32, 'Thước đo góc thân cây (giả sử)', 'Stem tilt protractor (assumed)', { size: 21, enSize: 18, weight: 800, fill: '#0f172a' }));

      const cx = 200, cy = 248, len = 104;

      // Window light box on chosen side
      const wx = side === 'right' ? 304 : 14;
      svg.appendChild(S.el('rect', { x: wx, y: 122, width: 82, height: 84, rx: 10, fill: '#fef3c7', stroke: '#f59e0b', 'stroke-width': 2.5 }));
      svg.appendChild(biSvgText(wx + 41, 156, 'Cửa sổ', 'Window', { size: 21, enSize: 18, weight: 800, fill: '#b45309' }));

      // Ground line & vertical dashed reference
      svg.appendChild(S.el('line', { x1: 100, y1: cy, x2: 300, y2: cy, stroke: '#475569', 'stroke-width': 3 }));
      svg.appendChild(S.el('line', { x1: cx, y1: cy, x2: cx, y2: 128, stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': '6,5' }));

      // Protractor arc
      svg.appendChild(S.el('path', { d: 'M104,248 A96,96 0 0,1 296,248', fill: 'none', stroke: '#cbd5e1', 'stroke-width': 2 }));

      // Pot
      svg.appendChild(S.el('rect', { x: cx - 30, y: cy, width: 60, height: 38, rx: 6, fill: '#fed7aa', stroke: '#c2410c', 'stroke-width': 2 }));

      // Bent stem drawn to exact angle (0.1 px precision)
      const tx = Math.round((cx + sign * len * Math.sin(rad)) * 10) / 10;
      const ty = Math.round((cy - len * Math.cos(rad)) * 10) / 10;
      svg.appendChild(S.el('line', { x1: cx, y1: cy, x2: tx, y2: ty, stroke: '#15803d', 'stroke-width': 6, 'stroke-linecap': 'round' }));
      svg.appendChild(S.el('circle', { cx: tx, cy: ty, r: 9, fill: '#22c55e', stroke: '#15803d', 'stroke-width': 2 }));

      // Show tilt from vertical (deg) — does NOT leak complement (60) or supplement (125)
      svg.appendChild(biSvgText(200, 88, `Ngày ${day}: nghiêng ${deg}°`, `Day ${day}: tilt ${deg}°`, { size: 21, enSize: 18, weight: 800, fill: '#1d4ed8' }));

      stage.appendChild(svg);
    }

    function render() {
      ui.clear(sideBar);
      sideBar.appendChild(ui.bi({ vi: 'Vị trí cửa sổ:', en: 'Window side:' }));
      [
        { id: 'right', vi: 'Bên phải', en: 'Right side' },
        { id: 'left', vi: 'Bên trái', en: 'Left side' }
      ].forEach((s) => {
        sideBar.appendChild(ui.h('button.b7lb-btn' + (side === s.id ? '.on' : ''), {
          'data-side': s.id,
          onclick: () => {
            side = s.id;
            if (s.id === 'left') done('try-side');
            render();
          }
        }, ui.bi({ vi: s.vi, en: s.en })));
      });

      ui.clear(dayBar);
      dayBar.appendChild(ui.bi({ vi: 'Số ngày đặt cạnh cửa sổ:', en: 'Days by window:' }));
      [0, 2, 4, 5, 6].forEach((d) => {
        dayBar.appendChild(ui.h('button.b7lb-btn' + (day === d ? '.on' : ''), {
          'data-day': String(d),
          onclick: () => {
            day = d;
            if (d === 6) done('try-days');
            render();
          }
        }, ui.bi({ vi: d + ' ngày', en: 'Day ' + d })));
      });

      drawPlant();

      ui.clear(readout);
      const deg = angleAt(day, side).deg;
      const comp = complement(deg);
      const supp = supplement(comp);
      const hideComp = !compSolved && day === 5;
      const hideSupp = !suppSolved && day === 6;

      if (hideComp) {
        readout.appendChild(ui.bi({
          vi: 'Ngày thứ 5: thân cây nghiêng 30° so với phương thẳng đứng. Hãy tính góc với mặt đất nằm ngang (hai góc có tổng 90°) ở Nhiệm vụ 1 nhé.',
          en: 'Day 5: stem tilts 30° from vertical. Work out the angle with the level ground (the two sum to 90°) in Task 1.'
        }));
      } else if (hideSupp) {
        readout.appendChild(ui.bi({
          vi: 'Ngày thứ 6: thân cây nghiêng 35° so với phương thẳng đứng (tạo góc 55° với mặt đất phía cửa sổ). Hãy tính góc kề bù ở Nhiệm vụ 2 nhé.',
          en: 'Day 6: stem tilts 35° from vertical (55° with the window-side ground). Compute its supplementary angle in Task 2.'
        }));
      } else {
        let extraVi = '.';
        let extraEn = '.';
        if (day === 5 && compSolved) {
          extraVi = ` · Góc với mặt đất: ${comp}°.`;
          extraEn = ` · Ground angle: ${comp}°.`;
        } else if (day === 6 && suppSolved) {
          extraVi = ` · Góc với mặt đất: ${comp}° · Góc kề bù: ${supp}°.`;
          extraEn = ` · Ground angle: ${comp}° · Supplementary: ${supp}°.`;
        }
        readout.appendChild(ui.bi({
          vi: `Ngày ${day} (cửa sổ bên ${side === 'right' ? 'phải' : 'trái'}): góc với phương thẳng đứng là ${deg}°${extraVi}`,
          en: `Day ${day} (window on ${side}): angle from vertical is ${deg}°${extraEn}`
        }));
      }

      // Task 1: Day 5 (30 deg from vertical) -> complement = 60 deg (distinct from Day 4 in apply)
      ui.clear(q1Box);
      q1Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 1: Ở ngày thứ 5, góc giữa thân cây và phương thẳng đứng là 30°. Góc giữa thân cây và mặt đất phía cửa sổ là bao nhiêu độ?',
        en: 'Task 1: On Day 5, the stem tilts 30° from vertical. What is the angle between the stem and the ground on the window side?'
      }));
      const q1Row = ui.h('div.b7lb-bar');
      ['30', '60', '150'].forEach((v) => {
        const cls = compSolved && v === '60' ? '.ok' : '';
        q1Row.appendChild(ui.h('button.b7lb-btn' + cls, {
          'data-q1': v,
          onclick: () => {
            if (check({ kind: 'comp', day: 5 }, v)) {
              compSolved = true;
              q1Msg = { vi: 'Đúng! Hai góc này có tổng 90° nên 90° − 30° = 60°.', en: 'Right! The two angles sum to 90°, so 90° − 30° = 60°.' };
              done('check-comp');
            } else {
              q1Msg = { vi: 'Mặt đất nằm ngang nên phương thẳng đứng vuông góc với nó (90°); lấy 90° trừ 30° nhé.', en: 'The ground is level, so the vertical is perpendicular to it (90°); subtract 30° from 90°.' };
            }
            render();
          }
        }, ui.bi({ vi: v + '°', en: v + '°' })));
      });
      q1Box.appendChild(q1Row);
      if (q1Msg) q1Box.appendChild(ui.bi(q1Msg));

      // Task 2: Day 6 (35 deg from vertical -> 55 deg ground) -> supplement = 125 deg
      ui.clear(q2Box);
      q2Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 2: Ở ngày thứ 6, thân cây hợp với mặt đất phía cửa sổ góc 55°. Góc kề bù phía đối diện trên mặt đất là bao nhiêu độ?',
        en: 'Task 2: On Day 6, the stem makes a 55° angle with the ground toward the window. What is the supplementary angle on the opposite side?'
      }));
      const q2Row = ui.h('div.b7lb-bar');
      ['35', '125', '145'].forEach((v) => {
        const cls = suppSolved && v === '125' ? '.ok' : '';
        q2Row.appendChild(ui.h('button.b7lb-btn' + cls, {
          'data-q2': v,
          onclick: () => {
            if (check({ kind: 'supp', day: 6 }, v)) {
              suppSolved = true;
              q2Msg = { vi: 'Chuẩn! Hai góc kề bù cộng bằng 180° nên 180° − 55° = 125°.', en: 'Spot on! Supplementary angles sum to 180°, so 180° − 55° = 125°.' };
              done('check-supp');
            } else {
              q2Msg = { vi: 'Mặt đất là góc bẹt 180°; lấy 180° trừ 55° nhé.', en: 'The flat ground forms 180°; subtract 55° from 180°.' };
            }
            render();
          }
        }, ui.bi({ vi: v + '°', en: v + '°' })));
      });
      q2Box.appendChild(q2Row);
      if (q2Msg) q2Box.appendChild(ui.bi(q2Msg));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget(WNAME, widget);
})(typeof window !== 'undefined' ? window : globalThis);

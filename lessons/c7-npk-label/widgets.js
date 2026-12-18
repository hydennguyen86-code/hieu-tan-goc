(function (root) {
  'use strict';
  const KL = root.KL;
  const ID = 'c7-npk-label';
  const WNAME = ID + '/npk-bag';

  const LABELS = {
    '16-16-8': { id: '16-16-8', N: 16, P: 16, K: 8 },
    '20-20-15': { id: '20-20-15', N: 20, P: 20, K: 15 },
    '15-5-20': { id: '15-5-20', N: 15, P: 5, K: 20 }
  };

  const ROLES = {
    N: { vi: 'N (Nitrogen — Đạm): giúp cây phát triển thân và lá xanh tốt.', en: 'N (Nitrogen): supports healthy green stems and leaves.' },
    P: { vi: 'P (Phosphorus — Lân, ghi theo P₂O₅): hỗ trợ phát triển rễ và ra hoa.', en: 'P (Phosphorus, labelled as P₂O₅): supports roots and flowering.' },
    K: { vi: 'K (Potassium — Kali, ghi theo K₂O): giúp nuôi quả, củ và tăng độ cứng cây.', en: 'K (Potassium, labelled as K₂O): supports fruit, tubers, and stem strength.' }
  };

  function kgOf(pct, bagKg) {
    return Math.round((Number(pct) * Number(bagKg)) / 10) / 10;
  }
  function compare(labelA, labelB, part) {
    const a = typeof labelA === 'string' ? LABELS[labelA] : labelA;
    const b = typeof labelB === 'string' ? LABELS[labelB] : labelB;
    if (!a || !b || !(part in a)) return 0;
    return Number(a[part]) - Number(b[part]);
  }
  function check(task, answer) {
    if (!task) return false;
    const num = Number(String(answer).replace(',', '.'));
    const lbl = LABELS[task.label];
    if (!lbl) return false;
    return Math.abs(num - kgOf(lbl[task.part], task.bagKg)) < 1e-6;
  }

  const model = { labels: LABELS, roles: ROLES, kgOf, compare, check };
  KL.models = KL.models || {};
  KL.models[ID] = model;

  function widget(host, opts) {
    const ui = KL.ui;
    const S = KL.svg;
    const done = (opts && opts.done) || function () {};

    ui.addStyle(
      'c7npk-style',
      '.c7npk-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}' +
      '.c7npk-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.c7npk-btn{padding:8px 12px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;cursor:pointer;font-weight:700;font-size:15px}' +
      '.c7npk-btn.on{border-color:#0284c7;background:#e0f2fe;color:#0369a1}' +
      '.c7npk-btn.ok{border-color:#16a34a;background:#dcfce7;color:#166534}' +
      '.c7npk-card{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.5}' +
      '.c7npk-q{background:#fff;border:1.5px solid #e2e8f0;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}' +
      '.c7npk-stage svg{width:100%;max-width:420px;height:auto;display:block;margin:0 auto}'
    );

    // Initial state: 16-16-8, 50 kg -> hides 8 kg (N) and 5 kg (K2O) until tasks solved
    let labelId = '16-16-8';
    let bagKg = 50;
    let activePart = null;
    let nSolved = false;
    let kSolved = false;
    let q1Msg = null;
    let q2Msg = null;

    const wrap = ui.h('div.c7npk-wrap');
    const lblBar = ui.h('div.c7npk-bar');
    const kgBar = ui.h('div.c7npk-bar');
    const stage = ui.h('div.c7npk-stage');
    const readout = ui.h('div.c7npk-card');
    const q1Box = ui.h('div.c7npk-q');
    const q2Box = ui.h('div.c7npk-q');

    wrap.appendChild(lblBar);
    wrap.appendChild(kgBar);
    wrap.appendChild(stage);
    wrap.appendChild(readout);
    wrap.appendChild(q1Box);
    wrap.appendChild(q2Box);
    host.appendChild(wrap);

    function pickPart(part) {
      activePart = part;
      render();
    }

    function addBarSeg(svg, x, w, fill, part, aria) {
      const el = S.el('rect', {
        x: Math.round(x * 10) / 10,
        y: 176,
        width: Math.round(w * 10) / 10,
        height: 44,
        fill,
        stroke: activePart === part ? '#0f172a' : '#fff',
        'stroke-width': activePart === part ? 3 : 1.5,
        role: 'button',
        tabindex: '0',
        'aria-label': aria,
        'data-part': part,
        style: 'cursor:pointer'
      });
      el.addEventListener('click', () => pickPart(part));
      el.addEventListener('keydown', (e) => {
        if (e && (e.key === 'Enter' || e.key === ' ')) {
          if (e.preventDefault) e.preventDefault();
          pickPart(part);
        }
      });
      svg.appendChild(el);
    }

    function drawBag() {
      ui.clear(stage);
      const lbl = LABELS[labelId];
      const otherPct = 100 - (lbl.N + lbl.P + lbl.K);
      const svg = S.el('svg', {
        viewBox: '0 0 400 296',
        role: 'group',
        'aria-label': 'Bao phân bón NPK và thanh phần trăm khối lượng / NPK fertiliser bag and mass percentage bar'
      });
      svg.appendChild(S.el('rect', { x: 6, y: 6, width: 388, height: 284, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      svg.appendChild(S.biText(200, 30, { vi: 'Bao phân NPK (giả sử)', en: 'NPK fertiliser bag (assumed)' }, { size: 22, weight: 700, fill: '#0f172a' }));

      // Bag icon centered
      svg.appendChild(S.el('rect', { x: 96, y: 58, width: 208, height: 92, rx: 14, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 2.5 }));
      svg.appendChild(S.biText(200, 88, { vi: `NPK ${lbl.id}`, en: `NPK ${lbl.id}` }, { size: 22, weight: 800, fill: '#92400e' }));
      svg.appendChild(S.biText(200, 128, { vi: `Bao ${bagKg} kg`, en: `${bagKg} kg bag` }, { size: 22, weight: 700, fill: '#1e293b' }));

      // Exact proportional 100% stacked bar (total width 320 px -> 3.2 px per 1%)
      const x0 = 40;
      const wN = lbl.N * 3.2;
      const wP = lbl.P * 3.2;
      const wK = lbl.K * 3.2;
      const wO = otherPct * 3.2;

      addBarSeg(svg, x0, wN, '#22c55e', 'N', `Đạm N ${lbl.N}% / Nitrogen N ${lbl.N}%`);
      addBarSeg(svg, x0 + wN, wP, '#f97316', 'P', `Lân P2O5 ${lbl.P}% / Phosphorus P2O5 ${lbl.P}%`);
      addBarSeg(svg, x0 + wN + wP, wK, '#3b82f6', 'K', `Kali K2O ${lbl.K}% / Potassium K2O ${lbl.K}%`);
      svg.appendChild(S.el('rect', {
        x: Math.round((x0 + wN + wP + wK) * 10) / 10,
        y: 176,
        width: Math.round(wO * 10) / 10,
        height: 44,
        fill: '#cbd5e1',
        stroke: '#fff',
        'stroke-width': 1.5
      }));

      // Compact legend below bar (does not leak kg answers!)
      svg.appendChild(S.biText(92, 248, { vi: `N:${lbl.N}%`, en: `N:${lbl.N}%` }, { size: 22, weight: 800, fill: '#15803d' }));
      svg.appendChild(S.biText(200, 248, { vi: `P₂O₅:${lbl.P}%`, en: `P₂O₅:${lbl.P}%` }, { size: 22, weight: 800, fill: '#c2410c' }));
      svg.appendChild(S.biText(314, 248, { vi: `K₂O:${lbl.K}%`, en: `K₂O:${lbl.K}%` }, { size: 22, weight: 800, fill: '#1d4ed8' }));

      stage.appendChild(svg);
    }

    function render() {
      ui.clear(lblBar);
      lblBar.appendChild(ui.bi({ vi: 'Chọn nhãn NPK:', en: 'Pick NPK label:' }));
      Object.keys(LABELS).forEach((id) => {
        lblBar.appendChild(ui.h('button.c7npk-btn' + (labelId === id ? '.on' : ''), {
          'data-label': id,
          onclick: () => {
            labelId = id;
            if (id === '20-20-15') done('try-label');
            render();
          }
        }, ui.bi({ vi: id, en: id })));
      });

      ui.clear(kgBar);
      kgBar.appendChild(ui.bi({ vi: 'Khối lượng bao:', en: 'Bag mass:' }));
      [25, 50].forEach((kg) => {
        kgBar.appendChild(ui.h('button.c7npk-btn' + (bagKg === kg ? '.on' : ''), {
          'data-kg': String(kg),
          onclick: () => {
            bagKg = kg;
            if (kg === 25) done('try-bag');
            render();
          }
        }, ui.bi({ vi: kg + ' kg', en: kg + ' kg' })));
      });

      drawBag();

      const lbl = LABELS[labelId];
      ui.clear(readout);
      if (activePart && ROLES[activePart]) {
        readout.appendChild(ui.bi(ROLES[activePart]));
      } else {
        readout.appendChild(ui.bi({
          vi: `Nhãn NPK ${lbl.id} (bao ${bagKg} kg): ${lbl.N}% N, ${lbl.P}% P₂O₅, ${lbl.K}% K₂O (bấm từng ô màu trên thanh để xem vai trò).`,
          en: `NPK ${lbl.id} (${bagKg} kg bag): ${lbl.N}% N, ${lbl.P}% P₂O₅, ${lbl.K}% K₂O (tap each bar segment to see its role).`
        }));
      }

      // Task 1: kg of N in 50 kg bag of 16-16-8 (16% * 50 = 8 kg)
      ui.clear(q1Box);
      q1Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 1: Trong bao NPK 16-16-8 nặng 50 kg (giả sử), khối lượng đạm (N) là bao nhiêu kg?',
        en: 'Task 1: In a 50 kg bag of NPK 16-16-8 (assumed), how many kg of nitrogen (N) are there?'
      }));
      const q1Row = ui.h('div.c7npk-bar');
      ['8', '16', '32'].forEach((v) => {
        const cls = nSolved && v === '8' ? '.ok' : '';
        q1Row.appendChild(ui.h('button.c7npk-btn' + cls, {
          'data-q1': v,
          onclick: () => {
            if (check({ label: '16-16-8', part: 'N', bagKg: 50 }, v)) {
              nSolved = true;
              q1Msg = { vi: 'Đúng! 16% của 50 kg là 50 × 16 / 100 = 8 kg.', en: 'Right! 16% of 50 kg is 50 × 16 / 100 = 8 kg.' };
              done('check-n');
            } else {
              q1Msg = { vi: '16 là 16% khối lượng bao (không phải 16 kg). Tính 16% × 50 kg nhé.', en: '16 means 16% of bag mass (not 16 kg). Compute 16% × 50 kg.' };
            }
            render();
          }
        }, ui.bi({ vi: v + ' kg', en: v + ' kg' })));
      });
      q1Box.appendChild(q1Row);
      if (q1Msg) q1Box.appendChild(ui.bi(q1Msg));

      // Task 2: kg of K2O in 25 kg bag of 15-5-20 (20% * 25 = 5 kg)
      ui.clear(q2Box);
      q2Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 2: Trong bao NPK 15-5-20 nặng 25 kg (giả sử), khối lượng kali (quy đổi K₂O) là bao nhiêu kg?',
        en: 'Task 2: In a 25 kg bag of NPK 15-5-20 (assumed), how many kg of potassium (as K₂O) are there?'
      }));
      const q2Row = ui.h('div.c7npk-bar');
      ['5', '10', '20'].forEach((v) => {
        const cls = kSolved && v === '5' ? '.ok' : '';
        q2Row.appendChild(ui.h('button.c7npk-btn' + cls, {
          'data-q2': v,
          onclick: () => {
            if (check({ label: '15-5-20', part: 'K', bagKg: 25 }, v)) {
              kSolved = true;
              q2Msg = { vi: 'Chuẩn! 20% của 25 kg là 25 × 20 / 100 = 5 kg.', en: 'Spot on! 20% of 25 kg is 25 × 20 / 100 = 5 kg.' };
              done('check-k');
            } else {
              q2Msg = { vi: 'Số thứ ba là 20% K₂O; tính 20% × 25 kg nhé.', en: 'The third number is 20% K₂O; compute 20% × 25 kg.' };
            }
            render();
          }
        }, ui.bi({ vi: v + ' kg', en: v + ' kg' })));
      });
      q2Box.appendChild(q2Row);
      if (q2Msg) q2Box.appendChild(ui.bi(q2Msg));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget(WNAME, widget);
})(typeof window !== 'undefined' ? window : globalThis);

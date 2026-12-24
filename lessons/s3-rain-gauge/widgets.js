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

  /* Four boxes, equally deep from front to back, so a width stands for an area. The mouth catches the rain, the body holds it. */
  const BOXES = [{ id: '1', mouth: 1, body: 1 }, { id: '2', mouth: 2, body: 2 }, { id: '3', mouth: 2, body: 1 }, { id: '4', mouth: 1, body: 2 }];
  function boxLevel(b, rain) { return rain * b.mouth / b.body; }

  /** The four boxes on one mm scale (3.2 px per mm, 0 at y = 180). rain 0 = before the rain. */
  function boxesSvg(rain) {
    const U = 38, y0 = 180, px = 3.2, top = 34, neck = 46;
    const num = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="22" font-weight="800" fill="#334155">${t}</text>`;
    let out = '<rect x="2" y="2" width="396" height="216" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    [0, 10, 20, 30, 40].forEach((mm) => {
      const y = y0 - mm * px;
      out += `<line x1="42" y1="${y}" x2="388" y2="${y}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,5"/>` + num(24, y + 8, mm);
    });
    let x = 52;
    BOXES.forEach((b) => {
      const w = Math.max(b.mouth, b.body) * U, cx = x + w / 2, m = b.mouth * U / 2, d = b.body * U / 2, h = boxLevel(b, rain) * px;
      if (h) out += `<rect class="box-water" data-box="${b.id}" x="${cx - d}" y="${y0 - h}" width="${2 * d}" height="${h}" fill="#38bdf8" opacity="0.75"/>`;
      out += `<path d="M${cx - m},${top} L${cx - d},${neck} V${y0} H${cx + d} V${neck} L${cx + m},${top}" fill="none" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/>` + num(cx, 208, b.id);
      x += w + 18;
    });
    return '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg">' + out + '</svg>';
  }

  const model = { days: DAYS, weekTotal, wettest, diff, check, boxes: BOXES, boxLevel, boxesSvg };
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

    const weekPane = ui.h('div.s3rg-wrap'), boxPane = ui.h('div.s3rg-wrap'), tabs = ui.h('div.s3rg-bar');
    [bar, stage, readout, q1Box, q2Box].forEach((n) => weekPane.appendChild(n));
    wrap.appendChild(tabs);
    wrap.appendChild(weekPane);
    wrap.appendChild(boxPane);
    host.appendChild(wrap);

    let game = 'week';
    function showGame(g) {
      game = g;
      weekPane.style.display = g === 'week' ? '' : 'none';
      boxPane.style.display = g === 'boxes' ? '' : 'none';
      ui.clear(tabs);
      [['week', { vi: 'Trò 1: Mưa cả tuần', en: 'Game 1: A week of rain' }], ['boxes', { vi: 'Trò 2: Hộp nào đo đúng?', en: 'Game 2: Which box is right?' }]].forEach((t) => {
        tabs.appendChild(ui.h('button.s3rg-btn' + (game === t[0] ? '.on' : ''), { type: 'button', 'data-game': t[0], 'aria-pressed': game === t[0] ? 'true' : 'false', onclick: () => showGame(t[0]) }, ui.bi(t[1])));
      });
    }

    /* Game 2: the same known rain into four boxes; find one that proves Nam wrong, then say which shape works. */
    const RULES = [
      { id: 'big', vi: 'Hộp có miệng càng rộng càng tốt', en: 'The wider the mouth, the better',
        msg: { vi: 'Hộp 2 và hộp 3 có miệng rộng như nhau. Mực nước hai hộp có bằng nhau không?', en: 'Boxes 2 and 3 have equally wide mouths. Are their water levels the same?' } },
      { id: 'same', ok: true, vi: 'Hộp có miệng rộng bằng thân', en: 'A box whose mouth is as wide as its body',
        msg: { vi: 'Đúng! Hộp 1 và hộp 2 đều vậy, nên chỉ đúng số mm mưa.', en: 'Right! Boxes 1 and 2 are like that, so they show the true rain in mm.' } },
      { id: 'thin', vi: 'Hộp có thân càng hẹp càng tốt', en: 'The narrower the body, the better',
        msg: { vi: 'Hộp 1 và hộp 3 có thân hẹp như nhau. Hộp nào chỉ sai số mm mưa?', en: 'Boxes 1 and 3 have equally narrow bodies. Which one shows the wrong rain?' } }
    ];
    let rain = 0, pickedBox = null, foundBox = false, ruleId = null;
    function pickBox(id) {
      const b = BOXES.find((x) => x.id === id);
      pickedBox = b;
      if (boxLevel(b, rain) !== rain) { foundBox = true; done('box-odd'); }
      renderBoxes();
    }
    function renderBoxes() {
      ui.clear(boxPane);
      boxPane.appendChild(ui.bi({ vi: 'Nam nói: “Cùng một trận mưa thì hộp nào cũng có mực nước như nhau.” Con cho mưa rồi kiểm tra nhé.', en: 'Nam says: “In the same rain, every box has the same water level.” Make it rain and check.' }));
      const pour = ui.h('div.s3rg-bar');
      [10, 20].forEach((mm) => pour.appendChild(ui.h('button.s3rg-btn' + (rain === mm ? '.on' : ''), { type: 'button', 'data-rain': String(mm), onclick: () => { rain = mm; pickedBox = null; renderBoxes(); } }, ui.bi({ vi: `Cho mưa ${mm} mm`, en: `Rain ${mm} mm` }))));
      boxPane.appendChild(pour);
      const fig = ui.h('div.s3rg-stage', { role: 'img', 'aria-label': KL.i18n && KL.i18n.plain ? KL.i18n.plain(boxAlt()) : boxAlt().vi });
      fig.innerHTML = boxesSvg(rain);
      boxPane.appendChild(fig);
      boxPane.appendChild(ui.bi({ vi: 'Bốn hộp nhìn từ phía trước, sâu vào trong như nhau. Số bên trái là mm.', en: 'Four boxes seen from the front, equally deep front to back. The numbers on the left are mm.' }, 'span', 'muted small'));
      if (!rain) return;
      const ask = ui.h('div.s3rg-q'), row = ui.h('div.s3rg-bar');
      ask.appendChild(ui.bi({ vi: `Trời mưa đúng ${rain} mm. Hộp nào chỉ sai, nên cho thấy Nam nói sai?`, en: `It rained exactly ${rain} mm. Which box reads wrong and so proves Nam wrong?` }));
      BOXES.forEach((b) => {
        const on = pickedBox === b, odd = boxLevel(b, rain) !== rain;
        row.appendChild(ui.h('button.s3rg-btn' + (on ? (odd ? '.ok' : '.on') : ''), { type: 'button', 'data-box': b.id, onclick: () => pickBox(b.id) }, ui.bi({ vi: 'Hộp ' + b.id, en: 'Box ' + b.id })));
      });
      ask.appendChild(row);
      if (pickedBox) {
        const lv = boxLevel(pickedBox, rain), id = pickedBox.id;
        ask.appendChild(ui.bi(lv === rain ? { vi: `Hộp ${id} chỉ ${lv} mm, đúng bằng mưa thật. Con tìm hộp chỉ khác đi.`, en: `Box ${id} reads ${lv} mm, the same as the real rain. Find a box that reads something else.` }
          : lv > rain ? { vi: `Đúng! Hộp ${id} chỉ ${lv} mm. Miệng rộng hứng nhiều nước, dồn vào thân hẹp nên nước dâng cao.`, en: `Right! Box ${id} reads ${lv} mm. Its wide mouth catches a lot of water, which rises high in the narrow body.` }
            : { vi: `Đúng! Hộp ${id} chỉ ${lv} mm. Miệng hẹp hứng ít nước, trải ra thân rộng nên nước thấp.`, en: `Right! Box ${id} reads ${lv} mm. Its narrow mouth catches little water, which spreads low in the wide body.` }));
      }
      boxPane.appendChild(ask);
      if (!foundBox) return;
      const rule = ui.h('div.s3rg-q');
      rule.appendChild(ui.bi({ vi: 'Vậy con chọn hộp thế nào để đo mưa cho đúng?', en: 'So what kind of box measures rain correctly?' }));
      RULES.forEach((r) => {
        rule.appendChild(ui.h('button.s3rg-btn' + (ruleId === r.id ? (r.ok ? '.ok' : '.on') : ''), { type: 'button', 'data-rule': r.id, onclick: () => { ruleId = r.id; if (r.ok) done('box-rule'); renderBoxes(); } }, ui.bi({ vi: r.vi, en: r.en })));
        if (ruleId === r.id) rule.appendChild(ui.bi(r.msg));
      });
      boxPane.appendChild(rule);
    }
    function boxAlt() {
      return rain ? { vi: 'Mực nước sau mưa: ' + BOXES.map((b) => `hộp ${b.id} ${boxLevel(b, rain)} mm`).join(', ') + '.', en: 'Water levels after the rain: ' + BOXES.map((b) => `box ${b.id} ${boxLevel(b, rain)} mm`).join(', ') + '.' }
        : { vi: 'Bốn hộp trống: 1 hẹp thẳng, 2 rộng thẳng, 3 miệng rộng thân hẹp, 4 miệng hẹp thân rộng.', en: 'Four empty boxes: 1 narrow and straight, 2 wide and straight, 3 wide mouth and narrow body, 4 narrow mouth and wide body.' };
    }

    function pickDay(id) {
      activeId = id;
      const d = DAYS.find((x) => x.id === id);
      if (d && d.mm === 0) done('try-dry');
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
    renderBoxes();
    showGame('week');
  }

  widget.model = model;
  KL.registerWidget(WNAME, widget);
})(typeof window !== 'undefined' ? window : globalThis);

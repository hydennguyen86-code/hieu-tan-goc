(function (root) {
  'use strict';
  const KL = root.KL;
  const ID = 's3-ruler-catch';
  const WNAME = ID + '/ruler-drop';

  const TRIALS = [
    { id: 1, cm: 16, mm: 4 },
    { id: 2, cm: 14, mm: 2 },
    { id: 3, cm: 13, mm: 5 },
    { id: 4, cm: 15, mm: 0 },
    { id: 5, cm: 17, mm: 8 }
  ];
  const TIRED = { id: 6, cm: 22, mm: 5 };

  function readMm(cm, mm) {
    return cm * 10 + mm;
  }
  function best(list) {
    return list.reduce((min, item) => {
      const val = typeof item === 'number' ? item : readMm(item.cm, item.mm);
      return val < min ? val : min;
    }, Infinity);
  }
  function diffMm(a, b) {
    return Math.abs(a - b);
  }
  function check(task, answer) {
    if (!task) return false;
    if (task.kind === 'read') return Number(answer) === readMm(task.cm, task.mm);
    if (task.kind === 'best') return Number(answer) === best(task.list);
    if (task.kind === 'diff') return Number(answer) === diffMm(task.a, task.b);
    if (task.kind === 'faster') return String(answer) === String(task.expected);
    return false;
  }

  const model = { trials: TRIALS, tired: TIRED, readMm, best, diffMm, check };
  KL.models = KL.models || {};
  KL.models[ID] = model;

  function widget(host, opts) {
    const ui = KL.ui;
    const S = KL.svg;
    const done = (opts && opts.done) || function () {};

    ui.addStyle(
      's3rc-style',
      '.s3rc-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}' +
      '.s3rc-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.s3rc-btn{padding:8px 14px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;cursor:pointer;font-weight:700;font-size:15px}' +
      '.s3rc-btn.on{border-color:#0284c7;background:#e0f2fe;color:#0369a1}' +
      '.s3rc-btn.ok{border-color:#16a34a;background:#dcfce7;color:#166534}' +
      '.s3rc-btn.bad{border-color:#dc2626;background:#fee2e2;color:#991b1b}' +
      '.s3rc-card{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.5}' +
      '.s3rc-q{background:#fff;border:1.5px solid #e2e8f0;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}' +
      '.s3rc-stage svg{width:100%;max-width:560px;height:auto;display:block;margin:0 auto}'
    );

    let mode = 'alert';
    let idx = 0;
    let seenAlert = new Set([0]);
    let readSolved = false;
    let fasterSolved = false;
    let q1Msg = null;
    let q2Msg = null;

    const wrap = ui.h('div.s3rc-wrap');
    const modeBar = ui.h('div.s3rc-bar');
    const trialBar = ui.h('div.s3rc-bar');
    const stage = ui.h('div.s3rc-stage');
    const readout = ui.h('div.s3rc-card');
    const q1Box = ui.h('div.s3rc-q');
    const q2Box = ui.h('div.s3rc-q');

    wrap.appendChild(modeBar);
    wrap.appendChild(trialBar);
    wrap.appendChild(stage);
    wrap.appendChild(readout);
    wrap.appendChild(q1Box);
    wrap.appendChild(q2Box);
    host.appendChild(wrap);

    function currentTrial() {
      return mode === 'tired' ? TIRED : TRIALS[idx];
    }

    function drawRuler(t) {
      ui.clear(stage);
      const svg = S.el('svg', { viewBox: '0 0 560 220', role: 'img', 'aria-label': 'Ruler catch mark' });
      svg.appendChild(S.el('rect', { x: 8, y: 8, width: 544, height: 204, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));

      // Horizontal 0..25 cm zoomed ruler bar for clear readability
      const x0 = 40;
      const pxPerCm = 20;
      const yTop = 82;
      svg.appendChild(S.el('rect', { x: x0, y: yTop, width: 25 * pxPerCm, height: 48, rx: 6, fill: '#fef3c7', stroke: '#d97706', 'stroke-width': 2 }));
      for (let cm = 0; cm <= 25; cm++) {
        const x = x0 + cm * pxPerCm;
        const tall = cm % 5 === 0 ? 22 : 13;
        svg.appendChild(S.el('line', { x1: x, y1: yTop, x2: x, y2: yTop + tall, stroke: '#92400e', 'stroke-width': cm % 5 === 0 ? 2.2 : 1.3 }));
        if (cm % 5 === 0) {
          const lb = S.el('text', { x: x, y: yTop + 42, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: '#78350f' });
          lb.textContent = String(cm);
          svg.appendChild(lb);
        }
      }
      // Catch pointer
      const cx = x0 + (t.cm + t.mm / 10) * pxPerCm;
      const col = mode === 'tired' ? '#dc2626' : '#0284c7';
      svg.appendChild(S.el('line', { x1: cx, y1: 42, x2: cx, y2: yTop + 56, stroke: col, 'stroke-width': 3.5 }));
      svg.appendChild(S.el('polygon', { points: `${cx},78 ${cx - 8},62 ${cx + 8},62`, fill: col }));

      const titleVi = mode === 'tired'
        ? `Buồn ngủ (giả sử): vạch ${t.cm} cm ${t.mm} mm`
        : `Tỉnh táo · Lượt ${t.id} (giả sử): vạch ${t.cm} cm ${t.mm} mm`;
      const titleEn = mode === 'tired'
        ? `Sleepy (assumed): mark ${t.cm} cm ${t.mm} mm`
        : `Alert · Trial ${t.id} (assumed): mark ${t.cm} cm ${t.mm} mm`;
      svg.appendChild(S.biText(280, 32, { vi: titleVi, en: titleEn }, { size: 22, weight: 700, fill: col }));

      const noteVi = mode === 'tired'
        ? 'Số đo vạch nằm xa 0 cm hơn → thước rơi dài hơn.'
        : 'Đầu 0 cm ở bên trái · Mũi tên chỉ đúng chỗ ngón tay bắt.';
      const noteEn = mode === 'tired'
        ? 'Mark is farther from 0 cm -> ruler fell farther.'
        : '0 cm starts on the left · Arrow shows where fingers caught.';
      svg.appendChild(S.biText(280, 168, { vi: noteVi, en: noteEn }, { size: 22, weight: 600, fill: '#334155' }));

      stage.appendChild(svg);
    }

    function render() {
      const t = currentTrial();

      ui.clear(modeBar);
      modeBar.appendChild(ui.h('button.s3rc-btn' + (mode === 'alert' ? '.on' : ''), {
        'data-mode': 'alert',
        onclick: () => { mode = 'alert'; render(); }
      }, ui.bi({ vi: 'Tỉnh táo (5 lượt)', en: 'Alert (5 trials)' })));
      modeBar.appendChild(ui.h('button.s3rc-btn' + (mode === 'tired' ? '.on' : ''), {
        'data-mode': 'tired',
        onclick: () => { mode = 'tired'; done('try-tired'); render(); }
      }, ui.bi({ vi: 'Buồn ngủ (1 lượt)', en: 'Sleepy (1 trial)' })));

      ui.clear(trialBar);
      if (mode === 'alert') {
        TRIALS.forEach((tr, i) => {
          trialBar.appendChild(ui.h('button.s3rc-btn' + (idx === i ? '.on' : ''), {
            'data-trial': String(tr.id),
            onclick: () => {
              idx = i;
              seenAlert.add(i);
              if (seenAlert.size >= 2) done('try-alert');
              render();
            }
          }, ui.bi({ vi: 'Lượt ' + tr.id, en: 'Trial ' + tr.id })));
        });
      }

      drawRuler(t);

      ui.clear(readout);
      const showMm = readSolved && mode === 'alert' && t.id === 3;
      const viLine = showMm
        ? `Vạch bắt hiện tại: ${t.cm} cm ${t.mm} mm (= ${readMm(t.cm, t.mm)} mm).`
        : `Vạch bắt hiện tại: ${t.cm} cm ${t.mm} mm (nhớ 1 cm = 10 mm).`;
      const enLine = showMm
        ? `Current catch mark: ${t.cm} cm ${t.mm} mm (= ${readMm(t.cm, t.mm)} mm).`
        : `Current catch mark: ${t.cm} cm ${t.mm} mm (recall 1 cm = 10 mm).`;
      readout.appendChild(ui.bi({ vi: viLine, en: enLine }));

      // Task 3: convert Trial 3 (13 cm 5 mm) to mm
      ui.clear(q1Box);
      q1Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 1: Bấm Lượt 3 (13 cm 5 mm). Đổi sang mi-li-mét là bao nhiêu?',
        en: 'Task 1: Tap Trial 3 (13 cm 5 mm). How many millimetres is that?'
      }));
      const q1Row = ui.h('div.s3rc-bar');
      [
        { val: '18', vi: '18 mm', en: '18 mm' },
        { val: '135', vi: '135 mm', en: '135 mm' },
        { val: '130', vi: '130 mm', en: '130 mm' }
      ].forEach((o) => {
        const cls = readSolved && o.val === '135' ? '.ok' : '';
        q1Row.appendChild(ui.h('button.s3rc-btn' + cls, {
          'data-q1': o.val,
          onclick: () => {
            if (check({ kind: 'read', cm: 13, mm: 5 }, o.val)) {
              readSolved = true;
              q1Msg = { vi: 'Đúng! 13 cm = 130 mm, thêm 5 mm là 135 mm.', en: 'Right! 13 cm = 130 mm, plus 5 mm is 135 mm.' };
              done('check-read');
            } else {
              q1Msg = { vi: 'Chưa đúng. Đổi 13 cm thành 130 mm rồi cộng thêm 5 mm nhé.', en: 'Not yet. Convert 13 cm to 130 mm, then add 5 mm.' };
            }
            render();
          }
        }, ui.bi({ vi: o.vi, en: o.en })));
      });
      q1Box.appendChild(q1Row);
      if (q1Msg) q1Box.appendChild(ui.bi(q1Msg));

      // Task 4: compare alert vs sleepy
      ui.clear(q2Box);
      q2Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 2: So Lượt 3 (13 cm 5 mm) với lúc Buồn ngủ (22 cm 5 mm). Lần nào phản ứng nhanh hơn?',
        en: 'Task 2: Compare Trial 3 (13 cm 5 mm) with Sleepy (22 cm 5 mm). Which catch was faster?'
      }));
      const q2Row = ui.h('div.s3rc-bar');
      [
        { val: 'alert', vi: '13 cm 5 mm', en: '13 cm 5 mm' },
        { val: 'tired', vi: '22 cm 5 mm', en: '22 cm 5 mm' }
      ].forEach((o) => {
        const cls = fasterSolved && o.val === 'alert' ? '.ok' : '';
        q2Row.appendChild(ui.h('button.s3rc-btn' + cls, {
          'data-q2': o.val,
          onclick: () => {
            if (check({ kind: 'faster', expected: 'alert' }, o.val)) {
              fasterSolved = true;
              q2Msg = { vi: 'Chuẩn! Số đo nhỏ hơn nghĩa là thước rơi ít hơn, tay bắt sớm hơn (chênh 90 mm).', en: 'Spot on! A smaller mark means the ruler fell less, so your hand caught it sooner (90 mm less).' };
              done('check-faster');
            } else {
              q2Msg = { vi: 'Ngược rồi! 22 cm 5 mm là thước rơi dài hơn, nghĩa là bắt chậm hơn.', en: 'Reversed! 22 cm 5 mm means the ruler fell farther, so the catch was slower.' };
            }
            render();
          }
        }, ui.bi({ vi: o.vi, en: o.en })));
      });
      q2Box.appendChild(q2Row);
      if (q2Msg) q2Box.appendChild(ui.bi(q2Msg));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget(WNAME, widget);
})(typeof window !== 'undefined' ? window : globalThis);

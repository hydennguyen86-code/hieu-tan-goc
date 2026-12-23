(function (root) {
  'use strict';
  const KL = root.KL;
  const ID = 's3-tap-water';
  const WNAME = ID + '/water-bucket';

  // Assumed flow rate: 6 L/min for 2 min = 12 L (12000 ml) per brush; cup = 250 ml per brush
  const TAP_ML = 12000;
  const CUP_ML = 250;
  const BRUSHES_PER_DAY = 2;
  const BUCKET_L = 100;

  function perBrush(way) {
    return way === 'tap' ? TAP_ML : CUP_ML;
  }
  function family(way, people, days) {
    const ml = perBrush(way) * BRUSHES_PER_DAY * people * days;
    return { ml, litres: Math.round((ml / 1000) * 100) / 100 };
  }
  function saved(people, days) {
    const tap = family('tap', people, days);
    const cup = family('cup', people, days);
    const ml = tap.ml - cup.ml;
    return { ml, litres: Math.round((ml / 1000) * 100) / 100 };
  }
  // Rule 43 (Grade 3 no decimals): < 1000 ml -> ml only; >= 1000 ml -> "X lít" or "X lít Y ml"
  function fmtVol(ml, lang) {
    if (ml < 1000) return ml + ' ml';
    const l = Math.floor(ml / 1000);
    const r = ml % 1000;
    const unit = lang === 'en' ? ' L' : ' lít';
    return r === 0 ? (l + unit) : (l + unit + ' ' + r + ' ml');
  }
  // 24000 -> 24 000, as in the lesson
  function fmtMl(n) {
    return String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
  }
  // Water height in the drawn bucket: one scale for both ways, a full bucket is BUCKET_L litres
  function fillHeight(ml, full) {
    return Math.round(Math.min(1, ml / (BUCKET_L * 1000)) * full * 10) / 10;
  }
  function check(task, answer) {
    if (!task) return false;
    const num = Number(String(answer).replace(',', '.'));
    if (task.kind === 'day-cup') {
      return Math.abs(num - family('cup', task.people, task.days).litres) < 1e-6;
    }
    if (task.kind === 'saved') {
      return Math.abs(num - saved(task.people, task.days).litres) < 1e-6;
    }
    return false;
  }

  const model = { tapMl: TAP_ML, cupMl: CUP_ML, brushesPerDay: BRUSHES_PER_DAY, perBrush, family, saved, fmtVol, fmtMl, fillHeight, bucketL: BUCKET_L, check };
  KL.models = KL.models || {};
  KL.models[ID] = model;

  function widget(host, opts) {
    const ui = KL.ui;
    const S = KL.svg;
    const done = (opts && opts.done) || function () {};

    ui.addStyle(
      's3tw-style',
      '.s3tw-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}' +
      '.s3tw-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.s3tw-btn{padding:8px 14px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;cursor:pointer;font-weight:700;font-size:15px}' +
      '.s3tw-btn.on{border-color:#0284c7;background:#e0f2fe;color:#0369a1}' +
      '.s3tw-btn.ok{border-color:#16a34a;background:#dcfce7;color:#166534}' +
      '.s3tw-card{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.5}' +
      '.s3tw-q{background:#fff;border:1.5px solid #e2e8f0;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}' +
      '.s3tw-stage svg{width:100%;max-width:440px;height:auto;display:block;margin:0 auto}'
    );

    // Initial state: cup, 1 person, 1 day (500 ml) — hides task answers (2 L and 94 L)
    let way = 'cup';
    let people = 1;
    let days = 1;
    const seenWays = { cup: true };
    let daySolved = false;
    let savedSolved = false;
    let q1Msg = null;
    let q2Msg = null;

    const wrap = ui.h('div.s3tw-wrap');
    const wayBar = ui.h('div.s3tw-bar');
    const peopleBar = ui.h('div.s3tw-bar');
    const dayBar = ui.h('div.s3tw-bar');
    const stage = ui.h('div.s3tw-stage');
    const readout = ui.h('div.s3tw-card');
    const q1Box = ui.h('div.s3tw-q');
    const q2Box = ui.h('div.s3tw-q');

    wrap.appendChild(wayBar);
    wrap.appendChild(peopleBar);
    wrap.appendChild(dayBar);
    wrap.appendChild(stage);
    wrap.appendChild(readout);
    wrap.appendChild(q1Box);
    wrap.appendChild(q2Box);
    host.appendChild(wrap);

    function drawBucket() {
      ui.clear(stage);
      const res = family(way, people, days);
      const hideTotals = (people === 4 && days === 1 && ((!daySolved && way === 'cup') || !savedSolved));

      // Rule 44 & 91: viewBox 400 -> VI=22, EN=18, gap=25 (>= 1.1 * 22 = 24.2)
      const svg = S.el('svg', { viewBox: '0 0 400 296', role: 'img', 'aria-label': 'Xô nước đánh răng / Brushing water bucket' });
      svg.appendChild(S.el('rect', { x: 8, y: 8, width: 384, height: 280, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      svg.appendChild(S.biText(200, 34, {
        vi: 'Xô nước (giả sử vòi 6 l/phút)',
        en: 'Water bucket (6 L/min tap)'
      }, { size: 22, gap: 25, weight: 700, fill: '#0f172a' }));

      // Bucket outline on left
      const bx = 18, by = 92, bw = 162, bh = 172;
      const fillH = fillHeight(res.ml, bh - 12);
      const over = res.litres > BUCKET_L;
      svg.appendChild(S.el('rect', { x: bx, y: by, width: bw, height: bh, rx: 12, fill: '#fff', stroke: '#64748b', 'stroke-width': 3 }));
      svg.appendChild(S.el('rect', {
        x: bx + 4, y: by + bh - fillH - 4, width: bw - 8, height: fillH, rx: Math.min(8, fillH / 2),
        fill: '#7dd3fc'
      }));
      svg.appendChild(S.biText(bx + bw / 2, by + 76, {
        vi: hideTotals ? '? lít' : fmtVol(res.ml, 'vi'),
        en: hideTotals ? '? L' : fmtVol(res.ml, 'en')
      }, { size: 22, gap: 25, weight: 800, fill: '#0c4a6e' }));

      // Summary info on right
      svg.appendChild(S.biText(286, 108, {
        vi: people + ' người · ' + days + ' ngày',
        en: people + (people === 1 ? ' person · ' : ' people · ') + days + (days === 1 ? ' day' : ' days')
      }, { size: 22, gap: 25, weight: 700, fill: '#1e293b' }));

      svg.appendChild(S.biText(286, 172, {
        vi: way === 'tap' ? 'Mở vòi 2 phút' : 'Cốc 250 ml',
        en: way === 'tap' ? 'Tap on 2 min' : '250 ml cup'
      }, { size: 22, gap: 25, weight: 700, fill: '#0369a1' }));

      svg.appendChild(S.biText(286, 236, {
        vi: over ? 'Tràn xô 100 lít' : 'Xô đầy: 100 lít',
        en: over ? 'Over a 100 L bucket' : 'Full bucket: 100 L'
      }, { size: 22, gap: 25, weight: 700, fill: '#475569' }));

      stage.appendChild(svg);
    }

    function render() {
      ui.clear(wayBar);
      wayBar.appendChild(ui.bi({ vi: 'Cách đánh răng:', en: 'Brushing method:' }));
      [
        { id: 'cup', vi: 'Dùng cốc 250 ml', en: 'Use 250 ml cup' },
        { id: 'tap', vi: 'Mở vòi 2 phút (6 l/ph)', en: 'Open tap 2 min (6 L/min)' }
      ].forEach((w) => {
        wayBar.appendChild(ui.h('button.s3tw-btn' + (way === w.id ? '.on' : ''), {
          'data-way': w.id,
          onclick: () => {
            way = w.id;
            seenWays[w.id] = true;
            if (seenWays.cup && seenWays.tap) done('try-way');
            render();
          }
        }, ui.bi({ vi: w.vi, en: w.en })));
      });

      ui.clear(peopleBar);
      peopleBar.appendChild(ui.bi({ vi: 'Số người:', en: 'People:' }));
      [1, 2, 4].forEach((p) => {
        peopleBar.appendChild(ui.h('button.s3tw-btn' + (people === p ? '.on' : ''), {
          'data-people': String(p),
          onclick: () => {
            people = p;
            if (p === 4) done('try-family');
            render();
          }
        }, ui.bi({ vi: p + ' người', en: p + (p === 1 ? ' person' : ' people') })));
      });

      ui.clear(dayBar);
      dayBar.appendChild(ui.bi({ vi: 'Số ngày:', en: 'Days:' }));
      [1, 3, 7].forEach((d) => {
        dayBar.appendChild(ui.h('button.s3tw-btn' + (days === d ? '.on' : ''), {
          'data-days': String(d),
          onclick: () => {
            days = d;
            render();
          }
        }, ui.bi({ vi: d + ' ngày', en: d + (d === 1 ? ' day' : ' days') })));
      });

      drawBucket();

      ui.clear(readout);
      const res = family(way, people, days);
      const hideTotals = (people === 4 && days === 1 && ((!daySolved && way === 'cup') || !savedSolved));
      if (hideTotals) {
        readout.appendChild(ui.bi({
          vi: 'Đang chọn cả nhà 4 người trong 1 ngày (mỗi người 2 lần). Hãy tự tính ở Nhiệm vụ 1 và 2 nhé!',
          en: 'Selected 4 people for 1 day (2 brushes each). Solve Tasks 1 and 2 below!'
        }));
      } else {
        const sv = saved(people, days);
        const saveVi = savedSolved ? ' · Tiết kiệm so với mở vòi: ' + fmtVol(sv.ml, 'vi') + '.' : '';
        const saveEn = savedSolved ? ' · Saved vs open tap: ' + fmtVol(sv.ml, 'en') + '.' : '';
        const volVi = res.ml < 1000 ? res.ml + ' ml' : (fmtMl(res.ml) + ' ml = ' + fmtVol(res.ml, 'vi'));
        const volEn = res.ml < 1000 ? res.ml + ' ml' : (fmtMl(res.ml) + ' ml = ' + fmtVol(res.ml, 'en'));
        readout.appendChild(ui.bi({
          vi: 'Lượng nước dùng (' + people + ' người × ' + days + ' ngày): ' + volVi + saveVi,
          en: 'Water used (' + people + (people === 1 ? ' person × ' : ' people × ') + days + (days === 1 ? ' day): ' : ' days): ') + volEn + saveEn
        }));
      }

      // Task 1: 4 people, 1 day, cup 250 ml -> 2000 ml = 2 L
      ui.clear(q1Box);
      q1Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 1: Cả nhà 4 người, mỗi người đánh răng 2 lần/ngày bằng cốc 250 ml. Một ngày cả nhà dùng hết mấy lít nước?',
        en: 'Task 1: A family of 4 brushes twice a day with a 250 ml cup. How many litres do they use in 1 day?'
      }));
      const q1Row = ui.h('div.s3tw-bar');
      ['1', '2', '4'].forEach((v) => {
        const cls = daySolved && v === '2' ? '.ok' : '';
        q1Row.appendChild(ui.h('button.s3tw-btn' + cls, {
          'data-q1': v,
          onclick: () => {
            if (check({ kind: 'day-cup', people: 4, days: 1 }, v)) {
              daySolved = true;
              q1Msg = { vi: 'Đúng! 4 × 2 = 8 cốc; 8 × 250 ml = 2 000 ml = 2 lít.', en: 'Right! 4 × 2 = 8 cups; 8 × 250 ml = 2 000 ml = 2 L.' };
              done('check-day');
            } else {
              q1Msg = { vi: 'Chưa đúng. Tính tổng số cốc: 4 người × 2 lần = 8 cốc, rồi nhân 250 ml và đổi ra lít nhé.', en: 'Not yet. Count cups: 4 × 2 = 8 cups, multiply by 250 ml, then convert to litres.' };
            }
            render();
          }
        }, ui.bi({ vi: v + ' lít', en: v + ' L' })));
      });
      q1Box.appendChild(q1Row);
      if (q1Msg) q1Box.appendChild(ui.bi(q1Msg));

      // Task 2: 4 people, 1 day saved (96 - 2 = 94 L)
      ui.clear(q2Box);
      q2Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 2: Nếu mở vòi 2 phút (12 l/lần), 4 người (2 lần/ngày) tốn 96 lít/ngày. Dùng cốc tiết kiệm được bao nhiêu lít mỗi ngày?',
        en: 'Task 2: Open tap (12 L/brush) uses 96 L/day for 4 people (2×/day). How many litres does using a cup save per day?'
      }));
      const q2Row = ui.h('div.s3tw-bar');
      ['84', '94', '98'].forEach((v) => {
        const cls = savedSolved && v === '94' ? '.ok' : '';
        q2Row.appendChild(ui.h('button.s3tw-btn' + cls, {
          'data-q2': v,
          onclick: () => {
            if (check({ kind: 'saved', people: 4, days: 1 }, v)) {
              savedSolved = true;
              q2Msg = { vi: 'Chuẩn! 96 − 2 = 94 lít tiết kiệm chỉ trong 1 ngày cho cả nhà.', en: 'Spot on! 96 − 2 = 94 L saved in just one day for the family.' };
              done('check-saved');
            } else {
              q2Msg = { vi: 'Lấy lượng nước mở vòi (96 lít) trừ đi lượng nước dùng cốc trong 1 ngày nhé.', en: 'Subtract the cup daily total from the open-tap total (96 L).' };
            }
            render();
          }
        }, ui.bi({ vi: v + ' lít', en: v + ' L' })));
      });
      q2Box.appendChild(q2Row);
      if (q2Msg) q2Box.appendChild(ui.bi(q2Msg));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget(WNAME, widget);
})(typeof window !== 'undefined' ? window : globalThis);

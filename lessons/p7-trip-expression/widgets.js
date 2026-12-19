(function (root) {
  'use strict';
  const KL = root.KL;
  const ID = 'p7-trip-expression';
  const WNAME = ID + '/trip-stages';

  const WALK = { v: 5, t: 0.2 };

  function round3(x) {
    return Math.round(x * 1000) / 1000;
  }
  function fmtVi(x) {
    return String(round3(x)).replace('.', ',');
  }
  function fmtEn(x) {
    return String(round3(x));
  }
  function dist(v, t) {
    return round3(v * t);
  }
  function total(legs) {
    let s = 0;
    let t = 0;
    (legs || []).forEach((leg) => {
      s += dist(leg.v, leg.t);
      t += leg.t;
    });
    return { s: round3(s), t: round3(t) };
  }
  function avgSpeed(legs) {
    const tot = total(legs);
    return tot.t > 0 ? Math.round((tot.s / tot.t) * 100) / 100 : 0;
  }
  function check(task, answer) {
    if (!task) return false;
    const num = Number(String(answer).replace(',', '.'));
    if (task.kind === 'eval') {
      const tot = total([{ v: task.v, t: task.t }, WALK]);
      return Math.abs(num - tot.s) < 1e-6;
    }
    if (task.kind === 'avg') {
      const avg = avgSpeed([{ v: task.v, t: task.t }, WALK]);
      return Math.abs(num - avg) < 1e-6;
    }
    return false;
  }

  const model = { walk: WALK, dist, total, avgSpeed, check };
  KL.models = KL.models || {};
  KL.models[ID] = model;

  function widget(host, opts) {
    const ui = KL.ui;
    const S = KL.svg;
    const done = (opts && opts.done) || function () {};

    ui.addStyle(
      'p7te-style',
      '.p7te-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}' +
      '.p7te-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.p7te-btn{padding:8px 14px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;cursor:pointer;font-weight:700;font-size:15px}' +
      '.p7te-btn.on{border-color:#0284c7;background:#e0f2fe;color:#0369a1}' +
      '.p7te-btn.ok{border-color:#16a34a;background:#dcfce7;color:#166534}' +
      '.p7te-card{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.5}' +
      '.p7te-q{background:#fff;border:1.5px solid #e2e8f0;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}' +
      '.p7te-stage svg{width:100%;max-width:560px;height:auto;display:block;margin:0 auto}'
    );

    // Initial state v=10, t=0.2 (total 3 km) — does NOT leak task answers (10 km or 10.6 km/h)
    let v = 10;
    let t = 0.2;
    let evalSolved = false;
    let avgSolved = false;
    let q1Msg = null;
    let q2Msg = null;

    const wrap = ui.h('div.p7te-wrap');
    const vBar = ui.h('div.p7te-bar');
    const tBar = ui.h('div.p7te-bar');
    const stage = ui.h('div.p7te-stage');
    const readout = ui.h('div.p7te-card');
    const q1Box = ui.h('div.p7te-q');
    const q2Box = ui.h('div.p7te-q');

    wrap.appendChild(vBar);
    wrap.appendChild(tBar);
    wrap.appendChild(stage);
    wrap.appendChild(readout);
    wrap.appendChild(q1Box);
    wrap.appendChild(q2Box);
    host.appendChild(wrap);

    function drawBar() {
      ui.clear(stage);
      const sBike = dist(v, t);
      const sWalk = dist(WALK.v, WALK.t);
      const tot = total([{ v, t }, WALK]);
      const hideTask1 = !evalSolved && v === 18 && t === 0.5;
      const hideTask2 = !avgSolved && v === 12 && t === 0.8;
      const hideTotals = hideTask1 || hideTask2;

      const svg = S.el('svg', { viewBox: '0 0 600 240', role: 'img', 'aria-label': 'Two-stage trip bar' });
      svg.appendChild(S.el('rect', { x: 8, y: 8, width: 584, height: 224, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      svg.appendChild(S.biText(300, 34, {
        vi: 'Quãng đường: s = v · t + 1 (km)',
        en: 'Distance: s = v · t + 1 (km)'
      }, { size: 26, weight: 700, fill: '#0f172a' }));

      const maxW = 490;
      const scale = maxW / 16;
      const wBike = Math.max(96, Math.min(404, Math.round(sBike * scale)));
      const wWalk = Math.max(76, Math.round(sWalk * scale));
      const x0 = 40;
      const yBar = 92;

      svg.appendChild(S.el('rect', { x: x0, y: yBar, width: wBike, height: 60, rx: 8, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 2 }));
      svg.appendChild(S.biText(x0 + wBike / 2, yBar + 25, {
        vi: hideTotals ? '? km' : fmtVi(sBike) + ' km',
        en: hideTotals ? '? km' : fmtEn(sBike) + ' km'
      }, { size: 26, weight: 700, fill: '#1d4ed8' }));

      svg.appendChild(S.el('rect', { x: x0 + wBike + 6, y: yBar, width: wWalk, height: 60, rx: 8, fill: '#dcfce7', stroke: '#16a34a', 'stroke-width': 2 }));
      svg.appendChild(S.biText(x0 + wBike + 6 + wWalk / 2, yBar + 25, {
        vi: '1 km',
        en: '1 km'
      }, { size: 26, weight: 700, fill: '#166534' }));

      const viInfo = hideTotals
        ? `Chặng 1: ${v} km/h · ${fmtVi(t)} h`
        : `s = ${fmtVi(tot.s)} km · t = ${fmtVi(tot.t)} h`;
      const enInfo = hideTotals
        ? `Stage 1: ${v} km/h · ${fmtEn(t)} h`
        : `s = ${fmtEn(tot.s)} km · t = ${fmtEn(tot.t)} h`;
      svg.appendChild(S.biText(300, 186, { vi: viInfo, en: enInfo }, { size: 26, weight: 600, fill: '#334155' }));

      stage.appendChild(svg);
    }

    function render() {
      ui.clear(vBar);
      vBar.appendChild(ui.bi({ vi: 'Tốc độ xe đạp v:', en: 'Bike speed v:' }));
      [10, 12, 15, 18].forEach((val) => {
        vBar.appendChild(ui.h('button.p7te-btn' + (v === val ? '.on' : ''), {
          'data-v': String(val),
          onclick: () => {
            v = val;
            if (v !== 10) done('try-v');
            render();
          }
        }, ui.bi({ vi: val + ' km/h', en: val + ' km/h' })));
      });

      ui.clear(tBar);
      tBar.appendChild(ui.bi({ vi: 'Thời gian đạp xe t:', en: 'Bike time t:' }));
      [0.2, 0.5, 0.8].forEach((val) => {
        tBar.appendChild(ui.h('button.p7te-btn' + (t === val ? '.on' : ''), {
          'data-t': String(val),
          onclick: () => {
            t = val;
            if (t !== 0.2) done('try-t');
            render();
          }
        }, ui.bi({ vi: fmtVi(val) + ' h', en: fmtEn(val) + ' h' })));
      });

      drawBar();

      ui.clear(readout);
      const tot = total([{ v, t }, WALK]);
      const hideTask1 = !evalSolved && v === 18 && t === 0.5;
      const hideTask2 = !avgSolved && v === 12 && t === 0.8;
      if (hideTask1) {
        readout.appendChild(ui.bi({
          vi: 'Đang chọn v = 18 km/h và t = 0,5 h. Hãy tự tính s = 18 · 0,5 + 1 ở Nhiệm vụ 1 nhé.',
          en: 'Selected v = 18 km/h and t = 0.5 h. Compute s = 18 · 0.5 + 1 in Task 1.'
        }));
      } else if (hideTask2) {
        readout.appendChild(ui.bi({
          vi: 'Đang chọn v = 12 km/h và t = 0,8 h (cộng đi bộ 5 km/h trong 0,2 h). Hãy tự tính tốc độ trung bình ở Nhiệm vụ 2 nhé.',
          en: 'Selected v = 12 km/h and t = 0.8 h (plus walking 5 km/h for 0.2 h). Compute average speed in Task 2.'
        }));
      } else {
        const avgPartVi = avgSolved ? ` · Tốc độ trung bình = ${fmtVi(avgSpeed([{ v, t }, WALK]))} km/h` : '';
        const avgPartEn = avgSolved ? ` · Average speed = ${fmtEn(avgSpeed([{ v, t }, WALK]))} km/h` : '';
        readout.appendChild(ui.bi({
          vi: `Chặng 1: ${v} · ${fmtVi(t)} = ${fmtVi(dist(v, t))} km · Chặng 2: 5 · 0,2 = 1 km → Tổng: ${fmtVi(tot.s)} km${avgPartVi}.`,
          en: `Stage 1: ${v} · ${fmtEn(t)} = ${fmtEn(dist(v, t))} km · Stage 2: 5 · 0.2 = 1 km -> Total: ${fmtEn(tot.s)} km${avgPartEn}.`
        }));
      }

      // Task 1: evaluate vt + 1 at v = 18, t = 0.5 -> 10 km
      ui.clear(q1Box);
      q1Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 1: Với v = 18 km/h và t = 0,5 h, giá trị của biểu thức s = vt + 1 là bao nhiêu km?',
        en: 'Task 1: For v = 18 km/h and t = 0.5 h, what is the value of s = vt + 1 in km?'
      }));
      const q1Row = ui.h('div.p7te-bar');
      ['9', '10', '19'].forEach((ans) => {
        const cls = evalSolved && ans === '10' ? '.ok' : '';
        q1Row.appendChild(ui.h('button.p7te-btn' + cls, {
          'data-q1': ans,
          onclick: () => {
            if (check({ kind: 'eval', v: 18, t: 0.5 }, ans)) {
              evalSolved = true;
              q1Msg = { vi: 'Đúng! 18 · 0,5 + 1 = 9 + 1 = 10 km.', en: 'Right! 18 · 0.5 + 1 = 9 + 1 = 10 km.' };
              done('check-eval');
            } else {
              q1Msg = { vi: 'Chưa đúng. Tính 18 · 0,5 = 9 km rồi cộng thêm 1 km chặng đi bộ nhé.', en: 'Not yet. Compute 18 · 0.5 = 9 km, then add 1 km for the walking stage.' };
            }
            render();
          }
        }, ui.bi({ vi: ans + ' km', en: ans + ' km' })));
      });
      q1Box.appendChild(q1Row);
      if (q1Msg) q1Box.appendChild(ui.bi(q1Msg));

      // Task 2: average speed at v = 12, t = 0.8 + walk 5 km/h for 0.2 h -> 10.6 km / 1 h = 10.6 km/h
      ui.clear(q2Box);
      q2Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 2: Chọn v = 12 km/h, t = 0,8 h (cộng chặng đi bộ 5 km/h trong 0,2 h), không nghỉ giữa hai chặng. Tốc độ trung bình cả chuyến là bao nhiêu km/h?',
        en: 'Task 2: Set v = 12 km/h, t = 0.8 h (plus walking 5 km/h for 0.2 h), with no break between legs. What is the average speed for the whole trip?'
      }));
      const q2Row = ui.h('div.p7te-bar');
      [
        { val: '8.5', vi: '8,5 km/h', en: '8.5 km/h' },
        { val: '10.6', vi: '10,6 km/h', en: '10.6 km/h' },
        { val: '17', vi: '17 km/h', en: '17 km/h' }
      ].forEach((opt) => {
        const cls = avgSolved && opt.val === '10.6' ? '.ok' : '';
        q2Row.appendChild(ui.h('button.p7te-btn' + cls, {
          'data-q2': opt.val,
          onclick: () => {
            if (check({ kind: 'avg', v: 12, t: 0.8 }, opt.val)) {
              avgSolved = true;
              q2Msg = { vi: 'Chuẩn! Tổng quãng đường 9,6 + 1 = 10,6 km, tổng thời gian 0,8 + 0,2 = 1 h → tốc độ trung bình là 10,6 km/h.', en: 'Spot on! Total distance 9.6 + 1 = 10.6 km in 0.8 + 0.2 = 1 h -> average speed is 10.6 km/h.' };
              done('check-avg');
            } else {
              q2Msg = { vi: 'Cẩn thận bẫy trung bình cộng (12 + 5) : 2 = 8,5! Hãy lấy tổng quãng đường chia tổng thời gian.', en: 'Watch out for the simple mean (12 + 5) / 2 = 8.5! Divide total distance by total time.' };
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

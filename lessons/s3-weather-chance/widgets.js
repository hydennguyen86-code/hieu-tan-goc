(function (root) {
  'use strict';
  const KL = root.KL;
  const ID = 's3-weather-chance';
  const WNAME = ID + '/weather-tally';

  // 30 assumed July days in Southern Vietnam rainy season: 16 rain, 9 cloud, 5 sun
  const DAYS = [
    'rain', 'rain', 'cloud', 'sun', 'rain', 'rain',
    'cloud', 'rain', 'rain', 'cloud', 'sun', 'rain',
    'rain', 'cloud', 'rain', 'rain', 'cloud', 'sun',
    'rain', 'cloud', 'rain', 'rain', 'cloud', 'rain',
    'sun', 'rain', 'cloud', 'rain', 'cloud', 'sun'
  ];

  // 'snow-card' and 'any-card': one draw from a closed box holding only Sun, Rain and Cloud cards.
  const BOX = ['sun', 'rain', 'cloud'];
  const EVENTS = {
    'rain-tomorrow': 'possible',
    'snow-card': 'impossible',
    'any-card': 'certain',
    'sun-east': 'certain'
  };

  function tally(days, kind) {
    return (days || []).filter((d) => d === kind).length;
  }
  function classify(eventId) {
    return EVENTS[eventId] || null;
  }
  function check(task, answer) {
    if (!task) return false;
    if (task.kind === 'tally') return Number(answer) === tally(task.days || DAYS, task.weather);
    if (task.kind === 'classify') return String(answer) === classify(task.eventId);
    return false;
  }

  const model = { days: DAYS, box: BOX, events: EVENTS, tally, classify, check };
  KL.models = KL.models || {};
  KL.models[ID] = model;

  function widget(host, opts) {
    const ui = KL.ui;
    const S = KL.svg;
    const done = (opts && opts.done) || function () {};

    ui.addStyle(
      's3wc-style',
      '.s3wc-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}' +
      '.s3wc-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.s3wc-btn{padding:8px 14px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;cursor:pointer;font-weight:700;font-size:15px}' +
      '.s3wc-btn.on{border-color:#0284c7;background:#e0f2fe;color:#0369a1}' +
      '.s3wc-btn.ok{border-color:#16a34a;background:#dcfce7;color:#166534}' +
      '.s3wc-card{background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.5}' +
      '.s3wc-q{background:#fff;border:1.5px solid #e2e8f0;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px}' +
      '.s3wc-stage svg{width:100%;max-width:560px;height:auto;display:block;margin:0 auto}'
    );

    let filter = 'all';
    let rainSolved = false;
    let snowSolved = false;
    let tomSolved = false;
    let q1Msg = null;
    let q2Msg = null;
    let q3Msg = null;

    const wrap = ui.h('div.s3wc-wrap');
    const filterBar = ui.h('div.s3wc-bar');
    const stage = ui.h('div.s3wc-stage');
    const readout = ui.h('div.s3wc-card');
    const q1Box = ui.h('div.s3wc-q');
    const q2Box = ui.h('div.s3wc-q');
    const q3Box = ui.h('div.s3wc-q');

    wrap.appendChild(filterBar);
    wrap.appendChild(stage);
    wrap.appendChild(readout);
    wrap.appendChild(q1Box);
    wrap.appendChild(q2Box);
    wrap.appendChild(q3Box);
    host.appendChild(wrap);

    const COLORS = {
      rain: { bg: '#dbeafe', bd: '#2563eb', tx: '#1d4ed8', vi: 'Mưa', en: 'Rain' },
      cloud: { bg: '#e2e8f0', bd: '#64748b', tx: '#334155', vi: 'Mây', en: 'Cloud' },
      sun: { bg: '#fef3c7', bd: '#d97706', tx: '#92400e', vi: 'Nắng', en: 'Sun' }
    };

    function drawCalendar() {
      ui.clear(stage);
      const svg = S.el('svg', { viewBox: '0 0 600 400', role: 'img', 'aria-label': '30-day July weather calendar' });
      svg.appendChild(S.el('rect', { x: 6, y: 6, width: 588, height: 388, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      svg.appendChild(S.biText(300, 32, { vi: 'Lịch 30 ngày tháng 7', en: 'July: 30 days' }, { size: 27, weight: 700, fill: '#0f172a' }));

      const cols = 5;
      const cellW = 108;
      const cellH = 46;
      const x0 = 16;
      const y0 = 72;
      DAYS.forEach((kind, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const x = x0 + c * (cellW + 4);
        const y = y0 + r * (cellH + 4);
        const active = filter === 'all' || filter === kind;
        const st = COLORS[kind];
        svg.appendChild(S.el('rect', {
          x, y, width: cellW, height: cellH, rx: 8,
          fill: active ? st.bg : '#f1f5f9',
          stroke: active ? st.bd : '#cbd5e1',
          'stroke-width': active ? 2 : 1,
          opacity: active ? 1 : 0.35
        }));
        ['vi', 'en'].forEach((lang) => {
          const t = S.el('text', { x: x + cellW / 2, y: y + 32, 'text-anchor': 'middle', 'font-size': 27, 'font-weight': 700,
            fill: active ? st.tx : '#94a3b8', class: lang === 'vi' ? 'vi' : 'en en-swap' });
          t.textContent = st[lang];
          svg.appendChild(t);
        });
      });
      stage.appendChild(svg);
    }

    function render() {
      ui.clear(filterBar);
      [
        { id: 'all', vi: 'Tất cả 30 ngày', en: 'All 30 days' },
        { id: 'rain', vi: 'Lọc ngày mưa', en: 'Filter rain' },
        { id: 'cloud', vi: 'Lọc ngày mây', en: 'Filter cloud' },
        { id: 'sun', vi: 'Lọc ngày nắng', en: 'Filter sun' }
      ].forEach((f) => {
        filterBar.appendChild(ui.h('button.s3wc-btn' + (filter === f.id ? '.on' : ''), {
          'data-filter': f.id,
          onclick: () => {
            filter = f.id;
            if (f.id === 'rain') done('filter-rain');
            render();
          }
        }, ui.bi({ vi: f.vi, en: f.en })));
      });

      drawCalendar();

      ui.clear(readout);
      if (rainSolved) {
        readout.appendChild(ui.bi({
          vi: `Kết quả kiểm đếm 30 ngày tháng 7: ${tally(DAYS, 'rain')} ngày mưa · ${tally(DAYS, 'cloud')} ngày nhiều mây · ${tally(DAYS, 'sun')} ngày nắng (tổng = 30 ngày).`,
          en: `30-day July tally: ${tally(DAYS, 'rain')} rainy · ${tally(DAYS, 'cloud')} cloudy · ${tally(DAYS, 'sun')} sunny (total = 30 days).`
        }));
      } else {
        readout.appendChild(ui.bi({
          vi: 'Bấm "Lọc ngày mưa" để làm nổi bật các ô màu xanh rồi tự đếm số ngày mưa nhé.',
          en: 'Tap "Filter rain" to highlight the blue tiles, then count the rainy days yourself.'
        }));
      }

      // Q1: count rainy days
      ui.clear(q1Box);
      q1Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 1: Trên lịch 30 ngày tháng 7 (giả sử), có bao nhiêu ngày mưa?',
        en: 'Task 1: On the 30-day July log (assumed), how many rainy days are there?'
      }));
      const q1Row = ui.h('div.s3wc-bar');
      ['14', '16', '30'].forEach((v) => {
        const cls = rainSolved && v === '16' ? '.ok' : '';
        q1Row.appendChild(ui.h('button.s3wc-btn' + cls, {
          'data-q1': v,
          onclick: () => {
            if (check({ kind: 'tally', weather: 'rain' }, v)) {
              rainSolved = true;
              q1Msg = { vi: 'Chính xác! Có 16 ngày mưa (3 bó 5 gạch và 1 gạch lẻ).', en: 'Spot on! There are 16 rainy days (3 groups of 5 plus 1).' };
              done('check-rain');
            } else {
              q1Msg = { vi: 'Chưa khớp. Hãy bấm "Lọc ngày mưa" và đếm từng hàng nhé.', en: 'Not quite. Tap "Filter rain" and count row by row.' };
            }
            render();
          }
        }, ui.bi({ vi: v + ' ngày', en: v + ' days' })));
      });
      q1Box.appendChild(q1Row);
      if (q1Msg) q1Box.appendChild(ui.bi(q1Msg));

      // Q2: classify drawing a Snow card from the Sun/Rain/Cloud box
      ui.clear(q2Box);
      q2Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 2: Hộp chỉ có 3 thẻ Nắng, Mưa, Mây. Rút 1 thẻ. Xếp câu "Rút được thẻ Tuyết" vào đúng nhóm:',
        en: 'Task 2: A box has only 3 cards: Sun, Rain, Cloud. Draw 1. Sort "I draw a Snow card" into the right group:'
      }));
      const q2Row = ui.h('div.s3wc-bar');
      [
        { id: 'certain', vi: 'Chắc chắn', en: 'Certain' },
        { id: 'possible', vi: 'Có thể', en: 'Possible' },
        { id: 'impossible', vi: 'Không thể', en: 'Impossible' }
      ].forEach((b) => {
        const cls = snowSolved && b.id === 'impossible' ? '.ok' : '';
        q2Row.appendChild(ui.h('button.s3wc-btn' + cls, {
          'data-q2': b.id,
          onclick: () => {
            if (check({ kind: 'classify', eventId: 'snow-card' }, b.id)) {
              snowSolved = true;
              q2Msg = { vi: 'Đúng! Hộp không có thẻ Tuyết nên không thể rút được. Rút ra Nắng, Mưa hoặc Mây mới là chắc chắn.', en: 'Right! There is no Snow card in the box, so drawing one is impossible. Getting Sun, Rain or Cloud is certain.' };
              done('check-snow');
            } else {
              q2Msg = { vi: 'Nghĩ lại nhé: trong hộp có thẻ Tuyết nào không? Không có thì rút được không?', en: 'Think again: is there any Snow card in the box? If not, can you draw one?' };
            }
            render();
          }
        }, ui.bi({ vi: b.vi, en: b.en })));
      });
      q2Box.appendChild(q2Row);
      if (q2Msg) q2Box.appendChild(ui.bi(q2Msg));

      // Q3: classify rain tomorrow
      ui.clear(q3Box);
      q3Box.appendChild(ui.bi({
        vi: 'Nhiệm vụ 3: Xếp câu "Ngày mai trong tháng 7 có mưa" vào đúng hộp:',
        en: 'Task 3: Sort "It will rain tomorrow in July" into the right box:'
      }));
      const q3Row = ui.h('div.s3wc-bar');
      [
        { id: 'certain', vi: 'Chắc chắn', en: 'Certain' },
        { id: 'possible', vi: 'Có thể', en: 'Possible' },
        { id: 'impossible', vi: 'Không thể', en: 'Impossible' }
      ].forEach((b) => {
        const cls = tomSolved && b.id === 'possible' ? '.ok' : '';
        q3Row.appendChild(ui.h('button.s3wc-btn' + cls, {
          'data-q3': b.id,
          onclick: () => {
            if (check({ kind: 'classify', eventId: 'rain-tomorrow' }, b.id)) {
              tomSolved = true;
              q3Msg = { vi: 'Chuẩn! Mùa mưa có nhiều ngày mưa nhưng vẫn có ngày nắng và ngày mây, nên chỉ là "có thể".', en: 'Spot on! Rainy season still has sunny and cloudy days, so rain tomorrow is "possible".' };
              done('check-tomorrow');
            } else {
              q3Msg = { vi: 'Chưa đúng. Tháng 7 vẫn có ngày nắng và ngày mây nên không chắc chắn mưa mọi ngày.', en: 'Not quite. July still has sunny and cloudy days, so rain is not certain every day.' };
            }
            render();
          }
        }, ui.bi({ vi: b.vi, en: b.en })));
      });
      q3Box.appendChild(q3Row);
      if (q3Msg) q3Box.appendChild(ui.bi(q3Msg));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget(WNAME, widget);
})(typeof window !== 'undefined' ? window : globalThis);

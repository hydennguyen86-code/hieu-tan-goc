/* b8-uv-index/widgets.js - Interactive hourly UV(t) graph + symmetric shadow length lab.
 * Pure model + accessible SVG (Rules 31, 41, 44, 46, 52, 53, 57, 60, 61).
 * Differentiated from b8-air-quality (Rule 61): Task 1 finds the hour with the SHORTEST ground shadow (12:00)
 * without leaking the Shadow Rule threshold before c2 (Rule 52); WHO UV bands stay hidden until Task 1 is solved.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* Person height = 1.6 m (48 px, scale 30 px/m). Symmetric shadows around solar noon 12:00 (Rule 45 & 57). */
  var DATA = [
    { hour: 8, uv: 2, shadowM: 2.4, x: 52 },
    { hour: 10, uv: 6, shadowM: 1.0, x: 116 },
    { hour: 12, uv: 10, shadowM: 0.4, x: 180 },
    { hour: 14, uv: 6, shadowM: 1.0, x: 244 },
    { hour: 16, uv: 2, shadowM: 2.4, x: 308 }
  ];

  var PERSON_M = 1.6;
  var PX_PER_M = 30;

  var model = {
    DATA: DATA,
    PERSON_M: PERSON_M,
    PX_PER_M: PX_PER_M,
    personPx: function () { return Math.round(PERSON_M * PX_PER_M); },
    shadowPx: function (shadowM) { return Math.round(shadowM * PX_PER_M); },
    yOf: function (uv) { return Math.round(138 - uv * 9); },
    bandOf: function (uv) {
      if (uv <= 2) return { id: 'low', vi: 'Thấp', en: 'Low', color: '#15803d' };
      if (uv <= 5) return { id: 'mod', vi: 'Trung bình', en: 'Moderate', color: '#ca8a04' };
      if (uv <= 7) return { id: 'high', vi: 'Cao', en: 'High', color: '#ea580c' };
      if (uv <= 10) return { id: 'vhigh', vi: 'Rất cao', en: 'Very High', color: '#dc2626' };
      return { id: 'ext', vi: 'Cực cao', en: 'Extreme', color: '#7e22ce' };
    },
    shortestShadowHour: function () {
      var best = DATA[0];
      for (var i = 1; i < DATA.length; i++) {
        if (DATA[i].shadowM < best.shadowM) best = DATA[i];
      }
      return best.hour;
    },
    check: function (task, answer) {
      if (task === 'pick-shadow-warn') return Number(answer) === model.shortestShadowHour();
      if (task === 'pick-cover') return answer === 'shade-full';
      return false;
    }
  };

  function uvShadowWidget(host, ctx) {
    var ui = KL.ui, S = KL.svg;
    var state = { selectedHour: 8, solvedShadow: false, solvedCover: false };

    var readout = ui.h('div', { class: 'kl-readout' });
    var svgWrap = ui.h('div', { class: 'kl-svg-wrap' });
    var controls = ui.h('div', { class: 'kl-controls' });
    var status = ui.h('div', { class: 'kl-status' });

    function bindKey(el, fn) {
      el.addEventListener('click', fn);
      el.addEventListener('keydown', function (ev) {
        if (ev && (ev.key === 'Enter' || ev.key === ' ')) {
          if (ev.preventDefault) ev.preventDefault();
          fn();
        }
      });
    }

    function pickHour(hour) {
      state.selectedHour = hour;
      if (model.check('pick-shadow-warn', hour)) {
        state.solvedShadow = true;
        if (ctx && ctx.done) ctx.done('pick-shadow-warn');
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Chính xác! Lúc 12 giờ trưa bóng ngắn nhất (0,4 m) khi Mặt Trời lên cao nhất và dải màu UV đã hiện ra.',
          en: 'Correct! At 12:00 the ground shadow is shortest (0.4 m) at peak sun height and the UV color bands are now revealed.'
        }, 'span'));
      } else {
        /* Rule 41 & 60: wrong guess does NOT reveal WHO color bands */
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Chưa phải giờ bóng ngắn nhất trong ngày. Hãy bấm các mốc giờ khác để so độ dài bóng trên sân.',
          en: 'Not the shortest shadow of the day yet. Click other hours to compare ground shadow lengths.'
        }, 'span'));
      }
      render();
    }

    function pickCover(choice) {
      if (model.check('pick-cover', choice)) {
        state.solvedCover = true;
        if (ctx && ctx.done) ctx.done('pick-cover');
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Chuẩn! Lúc 12 giờ UV đạt 10 (Rất cao), cần tránh nắng gắt, che kín áo mũ kính và bôi lại kem chống nắng.',
          en: 'Spot on! At 12:00 UV hits 10 (Very High)—seek shade, cover up with sleeves, hat, UV glasses, and sunscreen.'
        }, 'span'));
      } else {
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Chưa đủ an toàn cho mức UV = 10 giữa trưa. Hãy chọn phương án bảo vệ đầy đủ hơn.',
          en: 'Not enough protection for midday UV 10. Pick the fuller protection option.'
        }, 'span'));
      }
      render();
    }

    function currentPoint() {
      for (var i = 0; i < DATA.length; i++) {
        if (DATA[i].hour === state.selectedHour) return DATA[i];
      }
      return DATA[0];
    }

    function render() {
      var cur = currentPoint();
      ui.clear(readout);
      var hVi = state.solvedShadow ? 'Giờ bóng ngắn nhất: 12h' : 'Giờ bóng ngắn nhất: ?';
      var hEn = state.solvedShadow ? 'Shortest-shadow hour: 12:00' : 'Shortest-shadow hour: ?';
      var cVi = state.solvedCover ? 'Che chắn 12h: Đã chọn đúng' : 'Che chắn 12h: ?';
      var cEn = state.solvedCover ? '12:00 cover: Solved' : '12:00 cover: ?';
      readout.appendChild(ui.bi({ vi: hVi + ' · ' + cVi, en: hEn + ' · ' + cEn }, 'span'));

      ui.clear(svgWrap);
      var svg = S.el('svg', {
        viewBox: '0 0 360 248',
        role: 'group',
        'aria-label': 'Đồ thị UV theo giờ đối xứng quanh 12 giờ và hình bóng người cao 1,6 m / Symmetric hourly UV graph and 1.6 m shadow visual'
      });
      svg.appendChild(S.el('rect', { x: 4, y: 4, width: 352, height: 240, rx: 12, fill: '#f8fafc', stroke: '#6d28d9', 'stroke-width': 2 }));

      /* WHO UV color bands ONLY revealed after solving Task 1 (Rule 41) */
      if (state.solvedShadow) {
        svg.appendChild(S.el('rect', { x: 20, y: model.yOf(11), width: 320, height: model.yOf(8) - model.yOf(11), fill: '#fee2e2', 'data-band': 'vhigh' }));
        svg.appendChild(S.el('rect', { x: 20, y: model.yOf(8), width: 320, height: model.yOf(6) - model.yOf(8), fill: '#ffedd5', 'data-band': 'high' }));
        svg.appendChild(S.el('rect', { x: 20, y: model.yOf(6), width: 320, height: model.yOf(3) - model.yOf(6), fill: '#fef9c3', 'data-band': 'mod' }));
        svg.appendChild(S.el('rect', { x: 20, y: model.yOf(3), width: 320, height: model.yOf(0) - model.yOf(3), fill: '#dcfce7', 'data-band': 'low' }));
      }

      svg.appendChild(S.el('text', { x: 180, y: 26, 'text-anchor': 'middle', class: 'vi', 'font-size': 18, 'font-weight': 800, fill: '#1e293b', text: 'Đồ thị UV(t) giả sử (bấm giờ)' }));
      svg.appendChild(S.el('text', { x: 180, y: 26, 'text-anchor': 'middle', class: 'en', 'font-size': 18, 'font-weight': 800, fill: '#1e293b', text: 'Assumed UV(t) (click hour)' }));

      var poly = DATA.map(function (d) { return d.x + ',' + model.yOf(d.uv); }).join(' ');
      svg.appendChild(S.el('polyline', { fill: 'none', stroke: '#334155', 'stroke-width': 3, points: poly }));

      DATA.forEach(function (d) {
        var y = model.yOf(d.uv);
        var col = state.solvedShadow ? model.bandOf(d.uv).color : '#475569';
        var g = S.el('g', {
          role: 'button',
          tabindex: '0',
          'data-hour': String(d.hour),
          'aria-label': d.hour + ' giờ, UV ' + d.uv + ', bóng ' + d.shadowM + ' m / ' + d.hour + ':00, UV ' + d.uv + ', shadow ' + d.shadowM + ' m'
        });
        g.appendChild(S.el('rect', { x: d.x - 24, y: 34, width: 48, height: 128, fill: 'rgba(255,255,255,0.01)' }));
        g.appendChild(S.el('circle', { cx: d.x, cy: y, r: state.selectedHour === d.hour ? 9 : 6, fill: col, stroke: '#ffffff', 'stroke-width': 2 }));
        svg.appendChild(g);
        g.appendChild(S.el('text', { x: d.x, y: y - 10, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: col, text: String(d.uv) }));
        g.appendChild(S.el('text', { x: d.x, y: 158, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: '#1e293b', text: d.hour + 'h' }));
        bindKey(g, function () { pickHour(d.hour); });
      });

      /* Proportional person (1.6 m = 48 px) + symmetric shadow (Rule 57) */
      var groundY = 226;
      var pPx = model.personPx();
      var sPx = model.shadowPx(cur.shadowM);
      svg.appendChild(S.el('line', { x1: 24, y1: groundY, x2: 336, y2: groundY, stroke: '#94a3b8', 'stroke-width': 2 }));
      svg.appendChild(S.el('line', { x1: 72, y1: groundY - pPx, x2: 72, y2: groundY, stroke: '#1d4ed8', 'stroke-width': 6, 'stroke-linecap': 'round', 'data-person-px': String(pPx) }));
      svg.appendChild(S.el('circle', { cx: 72, cy: groundY - pPx - 8, r: 7, fill: '#1d4ed8' }));
      svg.appendChild(S.el('line', { x1: 72, y1: groundY, x2: 72 + sPx, y2: groundY, stroke: '#334155', 'stroke-width': 7, 'stroke-linecap': 'round', 'data-shadow-px': String(sPx) }));
      svg.appendChild(S.el('text', { x: 248, y: 204, 'text-anchor': 'middle', class: 'vi', 'font-size': 18, 'font-weight': 700, fill: '#1e293b', text: cur.hour + 'h: bóng ' + String(cur.shadowM).replace('.', ',') + ' m' }));
      svg.appendChild(S.el('text', { x: 248, y: 204, 'text-anchor': 'middle', class: 'en', 'font-size': 18, 'font-weight': 700, fill: '#1e293b', text: cur.hour + ':00 shadow ' + cur.shadowM + ' m' }));

      svgWrap.appendChild(svg);
    }

    var rowCover = ui.h('div', { class: 'kl-row' }, [
      ui.bi({ vi: 'Bảo vệ lúc 12h (UV = 10): ', en: '12:00 cover (UV = 10): ' }, 'span')
    ]);
    [
      { id: 'none', vi: 'Không cần che', en: 'No cover' },
      { id: 'cap-only', vi: 'Chỉ đội mũ', en: 'Cap only' },
      { id: 'shade-full', vi: 'Bóng râm + che kín', en: 'Shade + full cover' }
    ].forEach(function (opt) {
      rowCover.appendChild(ui.h('button', {
        type: 'button',
        'data-cover': opt.id,
        onclick: function () { pickCover(opt.id); }
      }, [ui.bi({ vi: opt.vi, en: opt.en }, 'span')]));
    });

    controls.appendChild(rowCover);
    host.appendChild(readout);
    host.appendChild(svgWrap);
    host.appendChild(controls);
    host.appendChild(status);
    render();
  }

  uvShadowWidget.model = model;
  KL.registerWidget('b8-uv-index/uv-shadow-lab', uvShadowWidget);
})(typeof window !== 'undefined' ? window : globalThis);

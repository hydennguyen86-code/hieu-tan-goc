/* s3-eye-care/widgets.js - Interactive eye-distance cm ruler & desk lamp widget.
 * Pure model + accessible SVG (Rules 31, 43, 44, 46, 53, 57).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var DIST_OPTS = [
    { cm: 15, x: 130, vi: '15 cm', en: '15 cm' },
    { cm: 28, x: 208, vi: '28 cm', en: '28 cm' },
    { cm: 42, x: 292, vi: '42 cm', en: '42 cm' }
  ];

  var LAMP_OPTS = [
    { id: 'off', vi: 'Tắt đèn', en: 'Lamp off', ok: false },
    { id: 'glare', vi: 'Chiếu thẳng mặt', en: 'Direct glare', ok: false },
    { id: 'left', vi: 'Đèn bên trái', en: 'Left-side lamp', ok: true }
  ];

  var model = {
    DIST_OPTS: DIST_OPTS,
    LAMP_OPTS: LAMP_OPTS,
    distanceOk: function (cm) { return cm >= 25; },
    breaksNeeded: function (minutes, every) {
      var step = every || 20;
      if (minutes <= step || step <= 0) return 0;
      return Math.ceil(minutes / step) - 1;
    },
    check: function (task, answer) {
      if (task === 'check-dist') return model.distanceOk(Number(answer));
      if (task === 'check-lamp') return answer === 'left';
      return false;
    }
  };

  function eyeDeskWidget(host, ctx) {
    var ui = KL.ui, S = KL.svg;
    var state = { dist: 15, lamp: 'off', solvedDist: false, solvedLamp: false };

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

    function selectDist(cm) {
      state.dist = cm;
      if (model.check('check-dist', cm)) {
        state.solvedDist = true;
        if (ctx && ctx.done) ctx.done('check-dist');
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: cm <= 30 ? 'Đúng rồi! 28 cm nằm gọn trong khoảng chuẩn 25–30 cm, an toàn cho mắt.' : 'An toàn cho mắt! Đọc xa hơn 30 cm không gây hại mắt, chỉ tránh cúi quá gần dưới 25 cm.',
          en: cm <= 30 ? 'Correct! 28 cm sits right inside the 25–30 cm safe range.' : 'Safe for eyes! Reading farther than 30 cm is not harmful; only avoid leaning closer than 25 cm.'
        }, 'span'));
      } else {
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: '15 cm quá gần (dưới 25 cm), cơ mắt phải gồng mạnh. Hãy chọn mốc từ 25 cm trở lên.',
          en: '15 cm is too close (under 25 cm) and strains eyes. Pick 25 cm or farther.'
        }, 'span'));
      }
      render();
    }

    function selectLamp(id) {
      state.lamp = id;
      if (model.check('check-lamp', id)) {
        state.solvedLamp = true;
        if (ctx && ctx.done) ctx.done('check-lamp');
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: 'Chuẩn! Đèn bên trái đủ sáng và không bị tay phải che bóng.',
          en: 'Great! A left-side lamp lights the page without a right-hand shadow.'
        }, 'span'));
      } else {
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: id === 'off' ? 'Thiếu sáng khiến mắt phải nheo nhìn rất mỏi.' : 'Đèn chiếu thẳng mặt gây chói lóa. Hãy đặt đèn bên hông.',
          en: id === 'off' ? 'Dim light forces eyes to squint and tire quickly.' : 'Direct glare hurts eyes. Place the lamp to the side.'
        }, 'span'));
      }
      render();
    }

    function render() {
      ui.clear(readout);
      var dVi = state.solvedDist ? 'Cự li đã chọn: Đạt' : 'Cự li đã chọn: ?';
      var dEn = state.solvedDist ? 'Distance setup: Safe' : 'Distance setup: ?';
      var lVi = state.solvedLamp ? 'Đèn bàn đã chọn: Đạt' : 'Đèn bàn đã chọn: ?';
      var lEn = state.solvedLamp ? 'Lamp setup: Safe' : 'Lamp setup: ?';
      readout.appendChild(ui.bi({ vi: dVi + ' · ' + lVi, en: dEn + ' · ' + lEn }, 'span'));

      ui.clear(svgWrap);
      var svg = S.el('svg', {
        viewBox: '0 0 360 220',
        role: 'group',
        'aria-label': 'Thước đo khoảng cách mắt và đèn bàn / Eye distance ruler and desk lamp'
      });
      svg.appendChild(S.el('rect', { x: 4, y: 4, width: 352, height: 212, rx: 12, fill: '#f8fafc', stroke: '#1d4ed8', 'stroke-width': 2 }));
      svg.appendChild(S.el('rect', { x: 20, y: 122, width: 320, height: 12, rx: 4, fill: '#94a3b8' }));
      svg.appendChild(S.el('rect', { x: 40, y: 110, width: 52, height: 12, rx: 3, fill: '#dbeafe', stroke: '#1d4ed8', 'stroke-width': 1.5 }));

      var lampCol = state.lamp === 'left' ? '#15803d' : (state.lamp === 'glare' ? '#dc2626' : '#64748b');
      svg.appendChild(S.el('circle', { cx: 48, cy: 46, r: 16, fill: lampCol, 'fill-opacity': '0.25', stroke: lampCol, 'stroke-width': 2 }));
      svg.appendChild(S.el('text', { x: 80, y: 52, class: 'vi', 'font-size': 18, 'font-weight': 700, fill: lampCol, text: state.lamp === 'left' ? 'Đèn trái: dịu' : (state.lamp === 'glare' ? 'Chói mắt!' : 'Đèn tắt') }));
      svg.appendChild(S.el('text', { x: 80, y: 52, class: 'en', 'font-size': 18, 'font-weight': 700, fill: lampCol, text: state.lamp === 'left' ? 'Left: gentle' : (state.lamp === 'glare' ? 'Glare!' : 'Lamp off') }));

      var active = DIST_OPTS.find(function (d) { return d.cm === state.dist; }) || DIST_OPTS[0];
      var barCol = state.dist >= 25 ? '#15803d' : '#dc2626';
      svg.appendChild(S.el('line', { x1: 40, y1: 96, x2: active.x, y2: 96, stroke: barCol, 'stroke-width': 4, 'stroke-linecap': 'round' }));
      svg.appendChild(S.el('circle', { cx: active.x, cy: 96, r: 9, fill: barCol }));
      svg.appendChild(S.el('line', { x1: 40, y1: 150, x2: 324, y2: 150, stroke: '#64748b', 'stroke-width': 2 }));

      DIST_OPTS.forEach(function (opt) {
        var isSel = state.dist === opt.cm;
        var g = S.el('g', {
          role: 'button',
          tabindex: '0',
          'data-dist': String(opt.cm),
          'aria-label': 'Khoảng cách ' + opt.cm + ' cm / Distance ' + opt.cm + ' cm'
        });
        g.appendChild(S.el('rect', {
          x: opt.x - 36, y: 156, width: 72, height: 46, rx: 8,
          fill: isSel ? '#dbeafe' : 'rgba(255,255,255,0.01)',
          stroke: isSel ? '#1d4ed8' : '#94a3b8',
          'stroke-width': isSel ? 2.5 : 1.5
        }));
        g.appendChild(S.el('text', { x: opt.x, y: 186, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': isSel ? 800 : 600, fill: '#1e293b', text: opt.vi }));
        bindKey(g, function () { selectDist(opt.cm); });
        svg.appendChild(g);
      });
      svgWrap.appendChild(svg);
    }

    LAMP_OPTS.forEach(function (opt) {
      controls.appendChild(ui.h('button', {
        type: 'button',
        'data-lamp': opt.id,
        onclick: function () { selectLamp(opt.id); }
      }, [ui.bi({ vi: opt.vi, en: opt.en }, 'span')]));
    });

    host.appendChild(readout);
    host.appendChild(svgWrap);
    host.appendChild(controls);
    host.appendChild(status);
    render();
  }

  eyeDeskWidget.model = model;
  KL.registerWidget('s3-eye-care/eye-desk', eyeDeskWidget);
})(typeof window !== 'undefined' ? window : globalThis);

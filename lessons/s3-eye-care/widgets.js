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

  // MARK: this lesson's 25 cm practice mark for measuring and subtracting (not a universal safe line).
  var MARK = 25;
  var model = {
    MARK: MARK,
    DIST_OPTS: DIST_OPTS,
    LAMP_OPTS: LAMP_OPTS,
    distanceOk: function (cm) { return cm >= MARK; },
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
          vi: 'Đúng rồi! ' + cm + ' cm xa hơn mốc 25 cm trong bài (' + cm + ' − 25 = ' + (cm - MARK) + ' cm).',
          en: 'Correct! ' + cm + ' cm is past the lesson\u2019s 25 cm mark (' + cm + ' − 25 = ' + (cm - MARK) + ' cm).'
        }, 'span'));
      } else {
        ui.clear(status);
        status.appendChild(ui.bi({
          vi: cm + ' cm gần hơn mốc 25 cm trong bài, còn thiếu ' + (MARK - cm) + ' cm. Hãy chọn khoảng cách từ 25 cm trở lên.',
          en: cm + ' cm is nearer than the lesson\u2019s 25 cm mark, ' + (MARK - cm) + ' cm short. Pick 25 cm or farther.'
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
      var dEn = state.solvedDist ? 'Distance: reached the mark' : 'Distance: ?';
      var lVi = state.solvedLamp ? 'Đèn bàn đã chọn: Đạt' : 'Đèn bàn đã chọn: ?';
      var lEn = state.solvedLamp ? 'Lamp setup: OK' : 'Lamp setup: ?';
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
      // the lesson's 25 cm mark on the same 6 px/cm scale as DIST_OPTS (x = 40 + cm * 6)
      var markX = 40 + MARK * 6;
      svg.appendChild(S.el('line', { x1: markX, y1: 82, x2: markX, y2: 150, stroke: '#6d28d9', 'stroke-width': 2.5, 'stroke-dasharray': '6 5', 'data-mark': String(MARK) }));
      svg.appendChild(S.el('text', { x: markX + 6, y: 80, class: 'vi', 'font-size': 18, 'font-weight': 700, fill: '#6d28d9', text: 'Mốc 25 cm' }));
      svg.appendChild(S.el('text', { x: markX + 6, y: 80, class: 'en', 'font-size': 18, 'font-weight': 700, fill: '#6d28d9', text: '25 cm mark' }));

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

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
        viewBox: '0 0 400 420',
        role: 'group',
        'aria-label': 'Bạn nhỏ, quyển vở, thước đo khoảng cách mắt và đèn bàn / A child, a notebook, an eye distance ruler and a desk lamp'
      });
      function add(tag, attrs, parent) { var n = S.el(tag, attrs); (parent || svg).appendChild(n); return n; }
      function path(d, color, w, more) {
        return add('path', Object.assign({ d: d, fill: 'none', stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, more || {}));
      }
      // one label, two languages: "vi" line and "en" line below it, so the language switch hides the other one
      function label(x, y, vi, en, color, anchor) {
        var g = add('g', { class: 'bi-svg' });
        add('text', { x: x, y: y, class: 'vi', 'text-anchor': anchor || 'middle', 'font-size': 22, 'font-weight': 800, fill: color, text: vi }, g);
        add('text', { x: x, y: y + 25, class: 'en', 'text-anchor': anchor || 'middle', 'font-size': 18, 'font-weight': 800, fill: color, text: en }, g);
      }
      var SKIN = '#fcd9b6', EDGE = '#b97a45', HAIR = '#3f2a1d', BLUE = '#1d4ed8', WOOD = '#d6a06b', PURPLE = '#6d28d9';

      /* ----- Side view: child, notebook and the 25 cm mark, 6 px for 1 cm ----- */
      add('rect', { x: 4, y: 4, width: 392, height: 238, rx: 12, fill: '#f8fafc', stroke: BLUE, 'stroke-width': 2 });
      var OFF = 24, EYE = { x: 40 + OFF, y: 96 };                      // the eye is where the scale starts
      var active = DIST_OPTS.find(function (d) { return d.cm === state.dist; }) || DIST_OPTS[0];
      var bookX = active.x + OFF, markX = EYE.x + MARK * 6;
      var barCol = state.dist >= MARK ? '#15803d' : '#dc2626';
      path('M40,155 L43,142', '#60a5fa', 34);
      add('rect', { x: 14, y: 172, width: 372, height: 10, rx: 4, fill: WOOD });
      add('circle', { cx: EYE.x - 11, cy: EYE.y + 2, r: 25, fill: SKIN, stroke: EDGE, 'stroke-width': 1.6 });
      add('path', { d: 'M' + (EYE.x + 12) + ',' + (EYE.y - 3) + ' q8,8 0,11', fill: SKIN, stroke: EDGE, 'stroke-width': 1.6 });
      add('path', { d: 'M' + (EYE.x + 8) + ',' + (EYE.y - 18) + ' A27,27 0 1 0 ' + (EYE.x - 25) + ',' + (EYE.y + 23) + ' Q' + (EYE.x - 20) + ',' + (EYE.y + 10) + ' ' + (EYE.x - 18) + ',' + (EYE.y - 3) + ' Q' + EYE.x + ',' + (EYE.y - 5) + ' ' + (EYE.x + 8) + ',' + (EYE.y - 18) + ' Z', fill: HAIR });
      path('M' + (EYE.x + 1) + ',' + (EYE.y + 14) + ' q5,4 9,0', '#9a3412', 2);
      path('M' + (EYE.x + 6) + ',' + EYE.y + ' H' + (bookX - 6), barCol, 4, { 'data-sight': String(active.cm) });
      add('circle', { cx: EYE.x, cy: EYE.y, r: 3.4, fill: '#1e293b' });
      add('path', { d: 'M' + (bookX - 8) + ',' + (EYE.y - 34) + ' h14 L' + (bookX + 24) + ',172 h-14 Z', fill: '#fff', stroke: BLUE, 'stroke-width': 2.4, 'stroke-linejoin': 'round' });
      add('line', { x1: markX, y1: 62, x2: markX, y2: 170, stroke: PURPLE, 'stroke-width': 2.5, 'stroke-dasharray': '6 5', 'data-mark': String(MARK) });
      label(markX, 30, 'Mốc 25 cm', '25 cm mark', PURPLE);

      DIST_OPTS.forEach(function (opt, i) {
        var isSel = state.dist === opt.cm, x = 112 + i * 88;
        var g = S.el('g', {
          role: 'button',
          tabindex: '0',
          'data-dist': String(opt.cm),
          'aria-label': 'Khoảng cách ' + opt.cm + ' cm / Distance ' + opt.cm + ' cm'
        });
        g.appendChild(S.el('rect', {
          x: x - 40, y: 188, width: 80, height: 46, rx: 8,
          fill: isSel ? '#dbeafe' : '#ffffff',
          stroke: isSel ? BLUE : '#94a3b8',
          'stroke-width': isSel ? 2.5 : 1.5
        }));
        // fixed width: "15 cm" is the same in both languages
        g.appendChild(S.el('text', { x: x, y: 218, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': isSel ? 800 : 600, fill: '#1e293b', text: opt.cm + ' cm' }));
        bindKey(g, function () { selectDist(opt.cm); });
        svg.appendChild(g);
      });

      /* ----- Top view: desk lamp, page and the right hand ----- */
      var lit = state.lamp === 'left', glare = state.lamp === 'glare';
      var lampCol = lit ? '#15803d' : (glare ? '#b91c1c' : '#475569');
      add('rect', { x: 4, y: 250, width: 392, height: 166, rx: 12, fill: lit || glare ? '#f8fafc' : '#cbd5e1', stroke: BLUE, 'stroke-width': 2 });
      add('path', { d: 'M16,262 H212 V380 H16 Z', fill: lit || glare ? WOOD : '#8f7355' });
      add('path', { d: 'M86,280 L160,280 L160,366 L86,366 Z', fill: lit ? '#ffffff' : (glare ? '#f1f5f9' : '#94a3b8'), stroke: BLUE, 'stroke-width': 2 });
      path('M96,298 H148 M96,314 H138 M96,330 H128', '#64748b', 2.4);
      if (lit) add('path', { d: 'M48,308 L158,272 L158,374 L48,334 Z', fill: '#fde047', 'fill-opacity': '0.4', 'data-beam': 'page' });
      if (glare) add('path', { d: 'M112,280 L134,280 L162,392 L84,392 Z', fill: '#fde047', 'fill-opacity': '0.75', 'data-beam': 'face' });
      var lampAt = glare ? { x: 123, y: 274 } : { x: 42, y: 321 };
      add('circle', { cx: lampAt.x, cy: lampAt.y, r: 15, fill: '#c2410c', stroke: '#7c2d12', 'stroke-width': 2 });
      add('circle', { cx: lampAt.x, cy: lampAt.y, r: 8, fill: state.lamp === 'off' ? '#64748b' : '#fde047' });
      // the child from above: hair, shoulders and the right hand holding a pen
      path('M84,408 H162', '#60a5fa', 14);
      add('circle', { cx: 123, cy: 396, r: 17, fill: HAIR });
      path('M164,404 Q190,384 164,348', '#60a5fa', 11);
      path('M160,346 L142,332', '#1e293b', 4);
      add('circle', { cx: 162, cy: 348, r: 8, fill: SKIN, stroke: EDGE, 'stroke-width': 1.6 });
      label(302, 326, lit ? 'Đèn bên trái' : (glare ? 'Chói mắt!' : 'Đèn tắt'), lit ? 'Lamp on left' : (glare ? 'Glare!' : 'Lamp off'), lampCol);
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

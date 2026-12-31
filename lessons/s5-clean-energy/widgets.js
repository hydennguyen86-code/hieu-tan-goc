/* CHỜ ĐỐI CHIẾU SGK
 * s5-clean-energy/widgets.js — Interactive village clean-energy simulator & predict-first lab (Khoa học 5).
 * Pure model exported on KL.widgets['s5-clean-energy/village'].model.
 * No fetch, no import, no eval, no network, no file I/O.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var TIMES = [
    { id: 'noon', vi: 'Trưa nắng', en: 'Sunny noon' },
    { id: 'cloudy', vi: 'Chiều nhiều mây', en: 'Cloudy afternoon' },
    { id: 'night', vi: 'Tối', en: 'Night' }
  ];
  var WINDS = [
    { id: 'calm', vi: 'Lặng gió', en: 'Calm' },
    { id: 'moderate', vi: 'Gió vừa', en: 'Breezy' },
    { id: 'strong', vi: 'Gió mạnh', en: 'Windy' }
  ];

  /** Pure integer output (0..4) for illustration only (not real measurements). */
  function power(source, time, wind) {
    if (source === 'solar') {
      if (time === 'noon') return 4;
      if (time === 'cloudy') return 1;
      return 0;
    }
    if (source === 'wind') {
      if (wind === 'strong') return 4;
      if (wind === 'moderate') return 2;
      return 0;
    }
    if (source === 'water') {
      return 2;
    }
    return 0;
  }

  function lampsLit(time, wind) {
    var total = power('solar', time, wind) + power('wind', time, wind) + power('water', time, wind);
    return Math.min(8, total);
  }

  var PREDICT = {
    question: {
      vi: 'Tối lặng gió, thiết bị nào của làng vẫn còn cho điện?',
      en: 'On a calm night, which device in the village still gives electricity?'
    },
    answer: 1,
    options: [
      { vi: 'Tấm pin trên mái nhà', en: 'The solar panel on the roof' },
      { vi: 'Guồng nước bên suối', en: 'The waterwheel by the stream' },
      { vi: 'Tua-bin gió trên đồi', en: 'The wind turbine on the hill' }
    ]
  };

  function makeBiText(x, y, vi, en, opts) {
    var o = opts || {};
    var viSize = o.viSize || 22;
    var enSize = o.enSize || 18;
    var gap = o.gap || Math.ceil(viSize * 1.05);
    return KL.svg.el('g', { 'class': 'bi-svg' }, [
      KL.svg.el('text', { 'class': 'vi', x: x, y: y, 'text-anchor': o.anchor || 'middle', 'font-size': viSize, 'font-weight': '700', fill: o.fill || '#1e293b', text: vi }),
      KL.svg.el('text', { 'class': 'en', x: x, y: y + gap, 'text-anchor': o.anchor || 'middle', 'font-size': enSize, 'font-weight': '600', fill: '#475569', text: en })
    ]);
  }

  function drawVillageSvg(time, wind) {
    var W = 400, H = 322;
    var rootSvg = KL.svg.create(W, H);
    rootSvg.setAttribute('data-role', 'picture');

    var sky = time === 'noon' ? '#bae6fd' : (time === 'cloudy' ? '#cbd5e1' : '#1e293b');
    rootSvg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: W, height: 112, rx: 12, fill: sky }));
    rootSvg.appendChild(KL.svg.el('rect', { x: 0, y: 100, width: W, height: 222, rx: 0, fill: '#f8fafc' }));
    // Sky icon
    if (time === 'noon') {
      rootSvg.appendChild(KL.svg.el('circle', { 'class': 'obj-sky', cx: 64, cy: 42, r: 22, fill: '#facc15', stroke: '#ca8a04', 'stroke-width': 3 }));
    } else if (time === 'cloudy') {
      rootSvg.appendChild(KL.svg.el('circle', { cx: 52, cy: 36, r: 14, fill: '#fde047' }));
      rootSvg.appendChild(KL.svg.el('rect', { 'class': 'obj-sky', x: 40, y: 36, width: 64, height: 26, rx: 13, fill: '#94a3b8' }));
    } else {
      rootSvg.appendChild(KL.svg.el('circle', { 'class': 'obj-sky', cx: 64, cy: 42, r: 16, fill: '#fef08a' }));
      rootSvg.appendChild(KL.svg.el('circle', { cx: 72, cy: 38, r: 13, fill: '#1e293b' }));
    }

    // Wind lines if moderate or strong
    var wLines = wind === 'strong' ? 3 : (wind === 'moderate' ? 2 : 0);
    for (var w = 0; w < wLines; w++) {
      rootSvg.appendChild(KL.svg.el('line', {
        'class': 'wind-gust', x1: 148, y1: 28 + w * 14, x2: 198 + (wind === 'strong' ? 18 : 0), y2: 28 + w * 14,
        stroke: time === 'night' ? '#93c5fd' : '#0284c7', 'stroke-width': 3, 'stroke-linecap': 'round'
      }));
    }

    // 3 device cards: Solar, Wind, Water
    var pSolar = power('solar', time, wind);
    var pWind = power('wind', time, wind);
    var pWater = power('water', time, wind);
    var lit = lampsLit(time, wind);

    // 1. Solar panel (left)
    var gSolar = KL.svg.el('g', { 'class': 'obj-solar' }, [
      KL.svg.el('rect', { x: 14, y: 108, width: 116, height: 130, rx: 10, fill: '#ffffff', stroke: pSolar > 0 ? '#d97706' : '#94a3b8', 'stroke-width': 2.5 }),
      KL.svg.el('rect', { x: 40, y: 118, width: 64, height: 34, rx: 4, fill: '#1d4ed8', stroke: '#1e3a8a', 'stroke-width': 2 }),
      KL.svg.el('line', { x1: 72, y1: 118, x2: 72, y2: 152, stroke: '#93c5fd', 'stroke-width': 1.5 }),
      KL.svg.el('line', { x1: 40, y1: 135, x2: 104, y2: 135, stroke: '#93c5fd', 'stroke-width': 1.5 }),
      KL.svg.el('text', { 'class': 'pwr-solar', x: 72, y: 226, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': '800', fill: pSolar > 0 ? '#b45309' : '#64748b', text: String(pSolar) + '/4' })
    ]);
    rootSvg.appendChild(gSolar);

    // 2. Wind turbine (middle)
    var gWind = KL.svg.el('g', { 'class': 'obj-wind' }, [
      KL.svg.el('rect', { x: 142, y: 108, width: 116, height: 130, rx: 10, fill: '#ffffff', stroke: pWind > 0 ? '#0284c7' : '#94a3b8', 'stroke-width': 2.5 }),
      KL.svg.el('line', { x1: 200, y1: 134, x2: 200, y2: 158, stroke: '#475569', 'stroke-width': 4 }),
      KL.svg.el('line', { x1: 200, y1: 134, x2: 200, y2: 116, stroke: '#0284c7', 'stroke-width': 3.5 }),
      KL.svg.el('line', { x1: 200, y1: 134, x2: 216, y2: 144, stroke: '#0284c7', 'stroke-width': 3.5 }),
      KL.svg.el('line', { x1: 200, y1: 134, x2: 184, y2: 144, stroke: '#0284c7', 'stroke-width': 3.5 }),
      KL.svg.el('circle', { cx: 200, cy: 134, r: 4, fill: '#1e293b' }),
      KL.svg.el('text', { 'class': 'pwr-wind', x: 200, y: 226, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': '800', fill: pWind > 0 ? '#0369a1' : '#64748b', text: String(pWind) + '/4' })
    ]);
    rootSvg.appendChild(gWind);

    // 3. Waterwheel (right)
    var gWater = KL.svg.el('g', { 'class': 'obj-water' }, [
      KL.svg.el('rect', { x: 270, y: 108, width: 116, height: 130, rx: 10, fill: '#ffffff', stroke: '#15803d', 'stroke-width': 2.5 }),
      KL.svg.el('circle', { cx: 328, cy: 135, r: 16, fill: 'none', stroke: '#92400e', 'stroke-width': 3.5 }),
      KL.svg.el('line', { x1: 312, y1: 135, x2: 344, y2: 135, stroke: '#92400e', 'stroke-width': 2.5 }),
      KL.svg.el('line', { x1: 328, y1: 119, x2: 328, y2: 151, stroke: '#92400e', 'stroke-width': 2.5 }),
      KL.svg.el('rect', { x: 286, y: 149, width: 84, height: 8, rx: 4, fill: '#38bdf8' }),
      KL.svg.el('text', { 'class': 'pwr-water', x: 328, y: 226, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': '800', fill: '#15803d', text: String(pWater) + '/4' })
    ]);
    rootSvg.appendChild(gWater);

    [[72, 'Pin', 'Solar'], [200, 'Gió', 'Wind'], [328, 'Nước', 'Water']].forEach(function (d) {
      rootSvg.appendChild(makeBiText(d[0], 178, d[1], d[2], { viSize: 21, enSize: 18, gap: 19 }));
    });

    // Village lamps row (8 lamps)
    for (var i = 0; i < 8; i++) {
      var on = i < lit;
      var lx = 34 + i * 47;
      rootSvg.appendChild(KL.svg.el('g', { 'class': on ? 'obj-lamp-on' : 'obj-lamp-off' }, [
        KL.svg.el('circle', { cx: lx, cy: 264, r: 12, fill: on ? '#facc15' : '#e2e8f0', stroke: on ? '#ca8a04' : '#94a3b8', 'stroke-width': 2.5 })
      ]));
    }
    rootSvg.appendChild(makeBiText(200, 298, 'Đèn sáng: ' + lit + '/8', 'Lamps lit: ' + lit + '/8', { viSize: 22, enSize: 18, gap: 20, fill: '#1e293b' }));

    return rootSvg;
  }

  function biSpan(doc, vi, en) {
    var wrap = doc.createElement('span'); wrap.className = 'bi';
    var sVi = doc.createElement('span'); sVi.className = 'vi'; sVi.textContent = vi;
    var sEn = doc.createElement('span'); sEn.className = 'en'; sEn.textContent = en;
    wrap.appendChild(sVi); wrap.appendChild(sEn);
    return wrap;
  }

  function makeBtn(doc, role, vi, en, onClick, style) {
    var b = doc.createElement('button');
    b.setAttribute('type', 'button');
    b.setAttribute('data-role', role);
    b.style.minHeight = '44px';
    b.style.padding = '8px 12px';
    b.style.borderRadius = '10px';
    b.style.cursor = 'pointer';
    b.style.fontWeight = '700';
    if (style) Object.keys(style).forEach(function (k) { b.style[k] = style[k]; });
    var sp = biSpan(doc, vi, en);
    if (style && style.color) {
      sp.children[0].style.color = style.color;
      sp.children[1].style.color = style.color;
    }
    b.appendChild(sp);
    b.addEventListener('click', onClick);
    return b;
  }

  function widget(rootEl, api) {
    var doc = rootEl.ownerDocument || root.document;
    var mode = 'predict'; // đoán trước rồi mới thử làng
    var time = 'cloudy';
    var wind = 'calm';
    var predGuessed = false;
    var predPick = -1;
    var doneSet = {};
    var predMsg = { vi: 'Con chọn một thiết bị rồi xem hình.', en: 'Pick one device, then see the picture.' };
    function simMsg() {
      var s = power('solar', time, wind), w = power('wind', time, wind), wa = power('water', time, wind);
      return {
        vi: 'Pin mặt trời ' + s + ' phần, gió ' + w + ' phần, nước ' + wa + ' phần. Đây là hình minh hoạ, không phải số đo thật.',
        en: 'Solar ' + s + ', wind ' + w + ', water ' + wa + '. Illustration only, not real measurements.'
      };
    }

    function markDone(id) {
      if (!doneSet[id]) {
        doneSet[id] = true;
        if (api && api.done) api.done(id);
      }
    }

    function checkSimTasks() {
      var lit = lampsLit(time, wind);
      if (time === 'night' && lit === 6) markDone('t-night-wind');
      if (lit === 8) markDone('t-all-lamps');
    }

    function render() {
      rootEl.innerHTML = '';
      var wrap = doc.createElement('div');
      wrap.className = 'wk-box';

      // Mode switch
      var tabs = doc.createElement('div');
      tabs.className = 'wk-seg';
      tabs.setAttribute('data-role', 'tabs');
      tabs.style.display = 'flex';
      tabs.style.gap = '8px';
      tabs.style.marginBottom = '10px';

      tabs.appendChild(makeBtn(doc, 'tab-predict', 'Đoán trước', 'Predict', function () {
        mode = 'predict';
        render();
      }, {
        background: mode === 'predict' ? '#b45309' : '#fef3c7',
        color: mode === 'predict' ? '#ffffff' : '#78350f',
        border: '1px solid #f59e0b'
      }));
      tabs.appendChild(makeBtn(doc, 'tab-sim', 'Thử nghiệm làng', 'Village lab', function () {
        mode = 'sim';
        render();
      }, {
        background: mode === 'sim' ? '#0369a1' : '#e2e8f0',
        color: mode === 'sim' ? '#ffffff' : '#0f172a',
        border: 'none'
      }));

      wrap.appendChild(tabs);

      if (mode === 'sim') {
        wrap.appendChild(drawVillageSvg(time, wind));

        // Time buttons
        var tRow = doc.createElement('div');
        tRow.setAttribute('data-role', 'time-btns');
        tRow.style.display = 'flex'; tRow.style.flexWrap = 'wrap'; tRow.style.gap = '8px'; tRow.style.marginTop = '10px';
        TIMES.forEach(function (t) {
          var active = time === t.id;
          tRow.appendChild(makeBtn(doc, 'time-' + t.id, t.vi, t.en, function () {
            time = t.id;
            checkSimTasks();
            render();
          }, {
            background: active ? '#15803d' : '#e2e8f0',
            color: active ? '#ffffff' : '#0f172a',
            border: 'none'
          }));
        });
        wrap.appendChild(tRow);

        // Wind buttons
        var wRow = doc.createElement('div');
        wRow.setAttribute('data-role', 'wind-btns');
        wRow.style.display = 'flex'; wRow.style.flexWrap = 'wrap'; wRow.style.gap = '8px'; wRow.style.marginTop = '8px';
        WINDS.forEach(function (w) {
          var active = wind === w.id;
          wRow.appendChild(makeBtn(doc, 'wind-' + w.id, w.vi, w.en, function () {
            wind = w.id;
            checkSimTasks();
            render();
          }, {
            background: active ? '#0284c7' : '#e2e8f0',
            color: active ? '#ffffff' : '#0f172a',
            border: 'none'
          }));
        });
        wrap.appendChild(wRow);
      } else {
        // Predict mode
        var pBox = doc.createElement('div');
        pBox.style.padding = '8px 10px'; pBox.style.background = '#fffbeb'; pBox.style.borderRadius = '8px'; pBox.style.marginBottom = '8px'; pBox.style.fontWeight = '700';
        pBox.appendChild(biSpan(doc, PREDICT.question.vi, PREDICT.question.en));
        wrap.appendChild(pBox);

        if (predGuessed) {
          wrap.appendChild(drawVillageSvg('night', 'calm'));
        }

        var pBtns = doc.createElement('div');
        pBtns.setAttribute('data-role', 'pred-choices');
        pBtns.style.display = 'flex'; pBtns.style.flexDirection = 'column'; pBtns.style.gap = '8px'; pBtns.style.marginTop = '8px';
        PREDICT.options.forEach(function (opt, idx) {
          var picked = predPick === idx;
          var b = makeBtn(doc, 'pred-' + idx, opt.vi, opt.en, function () {
            if (predGuessed) return;
            predGuessed = true;
            predPick = idx;
            if (idx === PREDICT.answer) {
              predMsg = {
                vi: 'Đúng rồi! Trời tối thì tấm pin nghỉ, lặng gió thì tua-bin đứng yên. Suối vẫn chảy nên guồng nước vẫn quay.',
                en: 'Right! The panel rests in the dark and the turbine stops in calm air. The stream still flows, so the waterwheel turns.'
              };
            } else {
              predMsg = {
                vi: 'Khác với con đoán rồi. Tấm pin cần ánh sáng, tua-bin cần gió. Suối thì đêm vẫn chảy nên guồng nước vẫn quay.',
                en: 'Not what you guessed. A panel needs light and a turbine needs wind. The stream flows at night too, so the waterwheel turns.'
              };
            }
            markDone('t-predict');
            render();
          }, {
            background: picked ? (idx === PREDICT.answer ? '#15803d' : '#dc2626') : '#e2e8f0',
            color: picked ? '#ffffff' : '#0f172a',
            border: 'none',
            textAlign: 'left'
          });
          if (predGuessed) b.setAttribute('aria-disabled', 'true');
          pBtns.appendChild(b);
        });
        wrap.appendChild(pBtns);
      }

      var msgEl = doc.createElement('div');
      msgEl.setAttribute('data-role', 'msg');
      msgEl.style.marginTop = '10px'; msgEl.style.padding = '8px 10px';
      msgEl.style.background = '#f8fafc'; msgEl.style.borderRadius = '8px'; msgEl.style.border = '1px solid #cbd5e1';
      var msg = mode === 'predict' ? predMsg : simMsg();
      msgEl.appendChild(biSpan(doc, msg.vi, msg.en));
      wrap.appendChild(msgEl);

      rootEl.appendChild(wrap);
    }

    render();
  }

  widget.model = {
    TIMES: TIMES,
    WINDS: WINDS,
    PREDICT: PREDICT,
    power: power,
    lampsLit: lampsLit,
    drawVillageSvg: drawVillageSvg
  };

  KL.registerWidget('s5-clean-energy/village', widget);
})(typeof window !== 'undefined' ? window : globalThis);

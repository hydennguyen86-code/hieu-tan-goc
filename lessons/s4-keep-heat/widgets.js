/* Interactive widget for s4-keep-heat: wrap two cups (hot 80 °C or cold 5 °C) in a 25 °C room + snowman prediction. */
(function (root) {
  'use strict';
  var KL = root.KL;

  var RATE = { none: 0.36, foil: 0.28, wool: 0.14, foam: 0.08 };
  var WRAPS = [
    { id: 'none', vi: 'Không bọc', en: 'No wrap', fill: '#e2e8f0', stroke: '#64748b' },
    { id: 'foil', vi: 'Giấy nhôm', en: 'Foil', fill: '#cbd5e1', stroke: '#475569' },
    { id: 'wool', vi: 'Khăn len', en: 'Wool', fill: '#fde68a', stroke: '#b45309' },
    { id: 'foam', vi: 'Hộp xốp', en: 'Foam box', fill: '#ffffff', stroke: '#1d4ed8' }
  ];

  function wrapInfo(id) {
    for (var i = 0; i < WRAPS.length; i++) if (WRAPS[i].id === id) return WRAPS[i];
    return WRAPS[0];
  }

  /* Pure model: temperature moves gradually toward room temperature, never crossing or reversing. */
  function step(temp, room, wrap, minutes) {
    var t = Math.round(temp), r = Math.round(room), m = Math.max(0, Number(minutes) || 0);
    if (m === 0 || t === r) return t;
    var rate = RATE[wrap] != null ? RATE[wrap] : RATE.none;
    var factor = Math.pow(1 - rate, m / 10);
    var next = Math.round(r + (t - r) * factor);
    if (t > r) return Math.max(r, Math.min(t, next));
    return Math.min(r, Math.max(t, next));
  }

  function bestColdWrap() { return 'foam'; }

  function checkSnowman(choice) {
    return choice === 'slower';
  }

  var model = { step: step, bestColdWrap: bestColdWrap, checkSnowman: checkSnowman, RATE: RATE, WRAPS: WRAPS };

  function styleOnce() {
    KL.ui.addStyle('s4-keep-heat-css',
      '.kh-w{display:flex;flex-direction:column;gap:12px}' +
      '.kh-tabs{display:flex;gap:8px;flex-wrap:wrap}' +
      '.kh-tab{min-height:56px;padding:10px 16px;border-radius:12px;border:2px solid #cbd5e1;background:#f8fafc;font-weight:800;cursor:pointer;flex:1;min-width:140px}' +
      '.kh-tab.on{background:#1d4ed8;color:#fff;border-color:#1d4ed8}' +
      '.kh-tab.on .bi>.en{color:#fff !important}' +
      '.kh-row{display:flex;flex-direction:column;gap:8px}' +
      '.kh-btns{display:flex;gap:8px;flex-wrap:wrap}' +
      '.kh-btn{min-height:56px;padding:8px 12px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer;flex:1;min-width:120px}' +
      '.kh-btn.on{background:#0f766e;color:#fff;border-color:#0f766e}' +
      '.kh-btn.on .bi>.en{color:#fff !important}' +
      '.kh-act{min-height:56px;padding:10px 16px;border-radius:12px;border:2px solid #b45309;background:#f59e0b;color:#1e293b;font-weight:800;cursor:pointer;flex:1;min-width:140px}' +
      '.kh-msg{padding:12px 14px;border-radius:12px;background:#f1f5f9;border-left:4px solid #1d4ed8;font-weight:600}' +
      '.kh-note{font-size:0.9rem;color:#475569;text-align:center}'
    );
  }

  function widget(host, ctx) {
    styleOnce();
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    var ROOM = 25;
    var state = {
      tab: 'lab',
      mode: 'hot',
      minutes: 0,
      wrapA: 'none',
      wrapB: 'wool',
      tempA: 80,
      tempB: 80,
      testedCold: false,
      coldChoice: null,
      predChoice: null,
      predShown: false,
      msg: { vi: 'Chọn vật bọc cho hai cốc rồi bấm Thêm 10 phút để xem nhiệt độ đổi ra sao.', en: 'Pick a wrap for each cup, then press Add 10 min to watch the temperature.' }
    };

    function speak(m) {
      state.msg = m;
      if (KL.speak && KL.speak.say) KL.speak.say(m);
    }

    function resetMode(newMode) {
      state.mode = newMode;
      state.minutes = 0;
      var startT = newMode === 'hot' ? 80 : 5;   // cold water without ice: melting ice would stay at 0 °C
      state.tempA = startT;
      state.tempB = startT;
    }

    function drawLabSvg() {
      var svg = S.create(400, 224);
      svg.setAttribute('data-role', 'cups-scene');
      svg.setAttribute('data-mode', state.mode);
      svg.setAttribute('data-minutes', String(state.minutes));
      svg.setAttribute('data-tempa', String(state.tempA));
      svg.setAttribute('data-tempb', String(state.tempB));
      svg.setAttribute('data-wrapa', state.wrapA);
      svg.setAttribute('data-wrapb', state.wrapB);

      svg.appendChild(S.el('rect', { width: 400, height: 224, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      svg.appendChild(S.biText(200, 26,
        { vi: 'Phòng 25 °C · Sau ' + state.minutes + ' phút', en: 'Room 25 °C · After ' + state.minutes + ' min' },
        { size: 20, weight: 800, fill: '#1e293b', gap: 22 }));

      var liqFill = state.mode === 'hot' ? '#fb923c' : '#38bdf8';
      var cups = [
        { cx: 112, labelVi: 'Cốc A', labelEn: 'Cup A', wrap: state.wrapA, temp: state.tempA },
        { cx: 288, labelVi: 'Cốc B', labelEn: 'Cup B', wrap: state.wrapB, temp: state.tempB }
      ];
      cups.forEach(function (c) {
        var wi = wrapInfo(c.wrap);
        if (c.wrap !== 'none') {
          var pad = c.wrap === 'foam' ? 14 : (c.wrap === 'wool' ? 10 : 5);
          svg.appendChild(S.el('rect', { x: c.cx - 38 - pad, y: 74, width: 76 + pad * 2, height: 92, rx: 10, fill: wi.fill, stroke: wi.stroke, 'stroke-width': 3 }));
        }
        svg.appendChild(S.el('rect', { x: c.cx - 36, y: 78, width: 72, height: 84, rx: 8, fill: '#ffffff', stroke: '#334155', 'stroke-width': 3 }));
        svg.appendChild(S.el('rect', { x: c.cx - 32, y: 98, width: 64, height: 60, rx: 5, fill: liqFill }));
        svg.appendChild(S.el('text', { x: c.cx, y: 136, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 800, fill: '#0f172a', text: c.temp + ' °C' }));
        svg.appendChild(S.biText(c.cx, 190,
          { vi: c.labelVi + ': ' + wi.vi, en: c.labelEn + ': ' + wi.en },
          { size: 20, weight: 700, fill: '#1e293b', gap: 20 }));
      });
      return svg;
    }

    function drawSnowSvg() {
      var svg = S.create(400, 196);
      function face(x, y) {
        svg.appendChild(S.el('circle', { cx: x - 5, cy: y - 3, r: 2, fill: '#1e293b' }));
        svg.appendChild(S.el('circle', { cx: x + 5, cy: y - 3, r: 2, fill: '#1e293b' }));
        svg.appendChild(S.el('path', { d: 'M' + x + ',' + (y + 1) + ' l12,3 l-12,3 Z', fill: '#ea580c' }));
      }
      svg.setAttribute('data-role', 'snowman-scene');
      svg.setAttribute('data-shown', state.predShown ? '1' : '0');
      svg.appendChild(S.el('rect', { width: 400, height: 196, rx: 14, fill: '#eff6ff', stroke: '#93c5fd', 'stroke-width': 2 }));
      [112, 288].forEach(function (x) {   // melted water under each snowman
        svg.appendChild(S.el('ellipse', { cx: x, cy: 141, rx: 46, ry: 5, fill: '#bfdbfe' }));
      });
      /* Snowman 1: bare */
      svg.appendChild(S.el('circle', { cx: 112, cy: state.predShown ? 123 : 112, r: state.predShown ? 17 : 28, fill: '#ffffff', stroke: '#64748b', 'stroke-width': 3 }));
      svg.appendChild(S.el('circle', { cx: 112, cy: state.predShown ? 97 : 74, r: state.predShown ? 11 : 18, fill: '#ffffff', stroke: '#64748b', 'stroke-width': 3 }));
      face(112, state.predShown ? 97 : 74);
      svg.appendChild(S.biText(112, 164, { vi: 'Không mặc áo', en: 'No coat' }, { size: 20, weight: 700, fill: '#1e293b', gap: 20 }));
      /* Snowman 2: wool coat */
      svg.appendChild(S.el('circle', { cx: 288, cy: state.predShown ? 114 : 112, r: state.predShown ? 26 : 28, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 4 }));
      [102, 114, 126].forEach(function (y) { svg.appendChild(S.el('circle', { cx: 288, cy: y, r: 2.5, fill: '#b45309' })); });
      svg.appendChild(S.el('circle', { cx: 288, cy: state.predShown ? 78 : 74, r: state.predShown ? 16 : 18, fill: '#ffffff', stroke: '#64748b', 'stroke-width': 3 }));
      face(288, state.predShown ? 78 : 74);
      svg.appendChild(S.biText(288, 164, { vi: 'Mặc áo len', en: 'Wool coat' }, { size: 20, weight: 700, fill: '#b45309', gap: 20 }));
      return svg;
    }

    function draw() {
      KL.ui.clear(host);
      var tabBar = h('div', { 'class': 'kh-tabs' }, [
        h('button', { type: 'button', 'class': 'kh-tab' + (state.tab === 'lab' ? ' on' : ''), 'data-role': 'tab-lab',
          onclick: function () {
            state.tab = 'lab';
            speak({ vi: 'Chọn vật bọc cho hai cốc rồi bấm Thêm 10 phút.', en: 'Pick a wrap for each cup, then press Add 10 min.' });
            draw();
          } }, [bi({ vi: 'Thử bọc cốc', en: 'Wrap cups' })]),
        h('button', { type: 'button', 'class': 'kh-tab' + (state.tab === 'predict' ? ' on' : ''), 'data-role': 'tab-predict',
          onclick: function () {
            state.tab = 'predict';
            speak({ vi: 'Đoán xem: khoác áo len cho người tuyết thì tuyết tan nhanh hơn, như cũ hay chậm hơn?', en: 'Predict: if a snowman wears a wool coat, does it melt faster, the same, or slower?' });
            draw();
          } }, [bi({ vi: 'Đoán trước', en: 'Predict first' })])
      ]);

      if (state.tab === 'lab') {
        var modeRow = h('div', { 'class': 'kh-row' }, [
          h('div', {}, [bi({ vi: 'Chọn loại nước trong hai cốc:', en: 'Choose water in both cups:' })]),
          h('div', { 'class': 'kh-btns' }, [
            h('button', { type: 'button', 'class': 'kh-btn' + (state.mode === 'hot' ? ' on' : ''), 'data-role': 'mode-hot',
              onclick: function () {
                resetMode('hot');
                speak({ vi: 'Hai cốc nước nóng 80 °C. Bấm Thêm 10 phút để xem cốc nào nguội chậm hơn.', en: 'Two cups of 80 °C hot water. Press Add 10 min to see which cools slower.' });
                draw();
              } }, [bi({ vi: 'Nước nóng 80\u00a0°C', en: 'Hot water 80\u00a0°C' })]),
            h('button', { type: 'button', 'class': 'kh-btn' + (state.mode === 'cold' ? ' on' : ''), 'data-role': 'mode-cold',
              onclick: function () {
                resetMode('cold');
                speak({ vi: 'Hai cốc nước lạnh 5 °C. Bấm Thêm 10 phút để xem cách bọc nào giữ lạnh lâu hơn.', en: 'Two cups of 5 °C cold water. Press Add 10 min to see which stays cold longer.' });
                draw();
              } }, [bi({ vi: 'Nước lạnh 5\u00a0°C', en: 'Cold water 5\u00a0°C' })])
          ])
        ]);

        var wrapARow = h('div', { 'class': 'kh-row' }, [
          h('div', {}, [bi({ vi: 'Vật bọc cốc A:', en: 'Cup A wrap:' })]),
          h('div', { 'class': 'kh-btns' }, WRAPS.map(function (w) {
            return h('button', { type: 'button', 'class': 'kh-btn' + (state.wrapA === w.id ? ' on' : ''), 'data-role': 'wrapA-' + w.id,
              onclick: function () {
                state.wrapA = w.id;
                speak({ vi: 'Cốc A: ' + w.vi.toLowerCase() + '. Bấm Làm lại nếu muốn so hai cốc từ đầu.', en: 'Cup A: ' + w.en.toLowerCase() + '. Press Reset to compare both cups from the start.' });
                draw();
              } }, [bi({ vi: w.vi, en: w.en })]);
          }))
        ]);

        var wrapBRow = h('div', { 'class': 'kh-row' }, [
          h('div', {}, [bi({ vi: 'Vật bọc cốc B:', en: 'Cup B wrap:' })]),
          h('div', { 'class': 'kh-btns' }, WRAPS.map(function (w) {
            return h('button', { type: 'button', 'class': 'kh-btn' + (state.wrapB === w.id ? ' on' : ''), 'data-role': 'wrapB-' + w.id,
              onclick: function () {
                state.wrapB = w.id;
                speak({ vi: 'Cốc B: ' + w.vi.toLowerCase() + '. Bấm Làm lại nếu muốn so hai cốc từ đầu.', en: 'Cup B: ' + w.en.toLowerCase() + '. Press Reset to compare both cups from the start.' });
                draw();
              } }, [bi({ vi: w.vi, en: w.en })]);
          }))
        ]);

        var actRow = h('div', { 'class': 'kh-btns' }, [
          h('button', { type: 'button', 'class': 'kh-act', 'data-role': 'step-10',
            onclick: function () {
              state.minutes += 10;
              state.tempA = step(state.tempA, ROOM, state.wrapA, 10);
              state.tempB = step(state.tempB, ROOM, state.wrapB, 10);
              if (state.mode === 'cold') state.testedCold = true;
              speak({
                vi: 'Sau ' + state.minutes + ' phút: cốc A là ' + state.tempA + ' °C, cốc B là ' + state.tempB + ' °C.',
                en: 'After ' + state.minutes + ' min: Cup A is ' + state.tempA + ' °C, Cup B is ' + state.tempB + ' °C.'
              });
              draw();
            } }, [bi({ vi: 'Thêm 10 phút', en: 'Add 10 min' })]),
          h('button', { type: 'button', 'class': 'kh-btn', 'data-role': 'reset',
            onclick: function () {
              resetMode(state.mode);
              speak({ vi: 'Đã đưa hai cốc về lúc đầu.', en: 'Reset both cups to the start.' });
              draw();
            } }, [bi({ vi: 'Làm lại', en: 'Reset' })])
        ]);

        var pickColdRow = h('div', { 'class': 'kh-row' }, [
          h('div', {}, [bi({ vi: 'Vật bọc nào giữ nước lạnh lâu nhất?', en: 'Which wrap keeps the water cold longest?' })]),
          h('div', { 'class': 'kh-btns' }, WRAPS.map(function (w) {
            return h('button', { type: 'button', 'class': 'kh-btn' + (state.coldChoice === w.id ? ' on' : ''), 'data-role': 'pick-cold-' + w.id,
              onclick: function () {
                if (!state.testedCold) {
                  speak({ vi: 'Con hãy chuyển sang Nước lạnh 5 °C và bấm Thêm 10 phút để thử trước đã nhé.', en: 'Switch to Cold water 5 °C and press Add 10 min to test first.' });
                  draw();
                  return;
                }
                state.coldChoice = w.id;
                if (w.id === bestColdWrap()) {
                  if (ctx && ctx.done) ctx.done('keep-cold');
                  speak({ vi: 'Chuẩn rồi! Hộp xốp dẫn nhiệt kém nhất nên nhiệt từ phòng vào chậm nhất.', en: 'Right! Foam conducts heat least, so room heat enters slowest.' });
                } else {
                  speak({ vi: 'Có cách giữ lạnh lâu hơn. Con bọc hai cốc bằng hai thứ khác nhau, bấm Làm lại rồi thử xem cốc nào ấm lên chậm hơn.', en: 'Something works better. Wrap the cups in two different things, press Reset and see which warms up more slowly.' });
                }
                draw();
              } }, [bi({ vi: w.vi, en: w.en })]);
          }))
        ]);

        host.appendChild(h('div', { 'class': 'kh-w' }, [
          tabBar,
          drawLabSvg(),
          h('div', { 'class': 'kh-note' }, [bi({ vi: 'Hình minh hoạ, không phải số đo thật.', en: 'Illustration only, not real measurements.' })]),
          h('div', { 'class': 'kh-msg', 'data-role': 'msg' }, [bi(state.msg)]),
          actRow,
          modeRow,
          wrapARow,
          wrapBRow,
          pickColdRow
        ]));
      } else {
        var choices = [
          { id: 'faster', vi: 'Tan nhanh hơn', en: 'Melts faster' },
          { id: 'same', vi: 'Tan như cũ', en: 'Melts the same' },
          { id: 'slower', vi: 'Tan chậm hơn', en: 'Melts slower' }
        ];
        var predBtns = h('div', { 'class': 'kh-btns' }, choices.map(function (c) {
          return h('button', { type: 'button', 'class': 'kh-btn' + (state.predChoice === c.id ? ' on' : ''), 'data-role': 'pred-' + c.id,
            onclick: function () {
              state.predChoice = c.id;
              state.predShown = false;
              speak({ vi: 'Dự đoán của con: ' + c.vi + '. Bấm Xem kết quả để kiểm chứng nhé.', en: 'You picked: ' + c.en + '. Press View result to check.' });
              draw();
            } }, [bi({ vi: c.vi, en: c.en })]);
        }));
        var revealBtn = h('button', { type: 'button', 'class': 'kh-act', 'data-role': 'pred-reveal',
          onclick: function () {
            if (!state.predChoice) {
              speak({ vi: 'Con chọn một dự đoán trước khi xem kết quả nhé.', en: 'Pick a prediction before viewing the result.' });
              draw();
              return;
            }
            state.predShown = true;
            if (ctx && ctx.done) ctx.done('predict-snowman');
            if (checkSnowman(state.predChoice)) {
              speak({ vi: 'Đúng như con đoán! Áo len không tự sinh nhiệt mà ngăn nhiệt ấm bên ngoài vào, nên người tuyết tan chậm hơn.', en: 'Just as you predicted! Wool does not make heat; it slows warm outside air from reaching the snow.' });
            } else {
              speak({ vi: 'Kết quả: người tuyết mặc áo len tan chậm hơn, vì áo len cản nhiệt ấm bên ngoài truyền vào tuyết.', en: 'Result: the snowman in a wool coat melts slower, because wool slows outside warmth from reaching the snow.' });
            }
            draw();
          } }, [bi({ vi: 'Xem kết quả', en: 'View result' })]);

        host.appendChild(h('div', { 'class': 'kh-w' }, [
          tabBar,
          drawSnowSvg(),
          h('div', { 'class': 'kh-msg', 'data-role': 'msg' }, [bi(state.msg)]),
          h('div', {}, [bi({ vi: 'Khoác áo len dày cho người tuyết ngoài sân trời nắng nhẹ thì tuyết tan ra sao?', en: 'If a snowman wears a thick wool coat outside, how does it melt?' })]),
          predBtns,
          revealBtn
        ]));
      }
    }

    draw();
  }

  widget.model = model;
  KL.registerWidget('s4-keep-heat/wrap', widget);
})(typeof window !== 'undefined' ? window : globalThis);

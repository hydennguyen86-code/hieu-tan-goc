/* CHỜ ĐỐI CHIẾU SGK
 * s5-circuit — Bàn thí nghiệm mạch điện đơn giản & vật dẫn điện / cách điện (Khoa học lớp 5)
 * Nguồn tham khảo phạm vi: Chương trình GDPT 2018 môn Khoa học lớp 5 (TT 32/2018/TT-BGDĐT).
 * Widget biên soạn mới 100%, dùng pin 1,5 V an toàn, không dùng nguồn ngoài.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var ITEMS = [
    { id: 'nail',  vi: 'Đinh sắt',        en: 'Iron nail',        conducts: true,  color: '#64748b', stroke: '#334155' },
    { id: 'spoon', vi: 'Thìa nhôm',       en: 'Aluminium spoon',  conducts: true,  color: '#94a3b8', stroke: '#475569' },
    { id: 'ruler', vi: 'Thước nhựa',      en: 'Plastic ruler',    conducts: false, color: '#38bdf8', stroke: '#0284c7' },
    { id: 'band',  vi: 'Dây thun cao su', en: 'Rubber band',      conducts: false, color: '#f59e0b', stroke: '#b45309' },
    { id: 'stick', vi: 'Que gỗ khô',      en: 'Dry wooden stick', conducts: false, color: '#d97706', stroke: '#92400e' },
    { id: 'coin',  vi: 'Đồng xu',         en: 'Metal coin',       conducts: true,  color: '#eab308', stroke: '#a16207' }
  ];

  function findItem(id) {
    for (var i = 0; i < ITEMS.length; i++) {
      if (ITEMS[i].id === id) return ITEMS[i];
    }
    return null;
  }

  function closed(switchOn, itemId) {
    var it = findItem(itemId);
    return !!(switchOn && it && it.conducts);
  }

  function lit(switchOn, itemId) {
    return closed(switchOn, itemId);
  }

  function openReason(switchOn, itemId) {
    var it = findItem(itemId);
    var swOpen = !switchOn;
    var ins = !it || !it.conducts;
    if (!swOpen && !ins) return 'closed';
    if (swOpen && ins) return 'switch-and-insulator';
    return swOpen ? 'switch' : 'insulator';
  }

  function bi(vi, en) { return { vi: vi, en: en }; }
  function say(vi, en) {
    if (KL && KL.speak && typeof KL.speak.say === 'function') {
      KL.speak.say(bi(vi, en));
    }
  }

  var cssInjected = false;
  function ensureCss() {
    if (cssInjected || typeof document === 'undefined' || !document.head) return;
    cssInjected = true;
    var st = document.createElement('style');
    st.textContent =
      '.s5c-wrap{background:#f8fafc;border:2px solid #cbd5e1;border-radius:16px;padding:14px;font-family:inherit}' +
      '.s5c-tabs{display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap}' +
      '.s5c-tab{min-height:56px;padding:8px 16px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;color:#0f172a;font-weight:700;cursor:pointer;flex:1}' +
      '.s5c-tab.on{background:#0369a1;border-color:#0369a1;color:#fff}' +
      '.s5c-tab.on .bi > .en{color:#fff !important}' +
      '.s5c-stage{background:#fff;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px;margin-bottom:10px;text-align:center}' +
      '.s5c-stage svg{max-width:100%;height:auto;display:block;margin:0 auto}' +
      '.s5c-status{background:#eff6ff;border:1.5px solid #93c5fd;border-radius:10px;padding:10px 12px;margin-bottom:10px;font-weight:700;color:#0f172a}' +
      '.s5c-status.ok{background:#dcfce7;border-color:#16a34a;color:#14532d}' +
      '.s5c-status.warn{background:#ffedd5;border-color:#ea580c;color:#7c2d12}' +
      '.s5c-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;margin-bottom:10px}' +
      '.s5c-btn{min-height:56px;padding:8px 10px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;color:#0f172a;font-weight:700;cursor:pointer}' +
      '.s5c-btn.on{background:#0284c7;border-color:#0284c7;color:#fff}' +
      '.s5c-btn.on .bi > .en{color:#fff !important}' +
      '.s5c-btn.primary{background:#15803d;border-color:#15803d;color:#fff}' +
      '.s5c-btn.primary .bi > .en{color:#fff !important}' +
      '.s5c-btn.dark{background:#1e293b;border-color:#1e293b;color:#fff}' +
      '.s5c-btn.dark .bi > .en{color:#fff !important}' +
      '.s5c-row{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}' +
      '.s5c-row > button{flex:1}' +
      '.s5c-bins{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}' +
      '.s5c-bin{background:#fff;border:2px dashed #94a3b8;border-radius:12px;padding:8px;min-height:66px}' +
      '.s5c-bin-title{font-weight:700;margin-bottom:6px;color:#0f172a}' +
      '.s5c-chip{display:inline-block;background:#e0f2fe;color:#0369a1;border-radius:12px;padding:3px 9px;margin:2px;font-size:13px;font-weight:700}' +
      '.s5c-chip.ins{background:#fef3c7;color:#92400e}';
    document.head.appendChild(st);
  }

  /**
   * Build the circuit SVG with exact continuous wire coordinates:
   * - Battery (+): (64, 68), Battery (-): (64, 152)
   * - Switch left: (126, 40), Switch right: (178, 40)
   * - Bulb side threaded contact: (294, 86), Bulb bottom metal tip: (316, 108)
   * - Test gap left clip: (146, 152), Test gap right clip: (234, 152)
   */
  function buildCircuitSvg(switchOn, itemId, tested) {
    var svg = KL.svg.create(400, 206, { role: 'img' });
    var isLit = !!(tested && lit(switchOn, itemId));
    var reason = openReason(switchOn, itemId);
    var item = findItem(itemId);
    svg.setAttribute('data-bulb-lit', isLit ? 'true' : 'false');
    svg.setAttribute('data-switch-on', switchOn ? 'true' : 'false');
    svg.setAttribute('data-item', itemId || '');

    var wireColor = isLit ? '#ea580c' : '#334155';

    // Background
    svg.appendChild(KL.svg.el('rect', { x: 0, y: 0, width: 400, height: 206, rx: 12, fill: '#f8fafc' }));

    // Helper for wire polyline with data-wire attribute
    function addWire(pts, name) {
      svg.appendChild(KL.svg.el('polyline', {
        points: pts,
        fill: 'none',
        stroke: wireColor,
        'stroke-width': 4,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'data-wire': name
      }));
    }

    // Wire 1: Battery + (64,68) -> (64,40) -> Switch left (126,40)
    addWire('64,68 64,40 126,40', 'bat-to-sw');
    // Wire 2: Switch right (178,40) -> (268,40) -> (268,86) -> Bulb side contact (294,86)
    addWire('178,40 268,40 268,86 294,86', 'sw-to-bulb-side');
    // Wire 3: Bulb bottom tip (316,108) -> (316,152) -> Gap right clip (234,152)
    addWire('316,108 316,152 234,152', 'bulb-tip-to-gap');
    // Wire 4: Gap left clip (146,152) -> Battery - (64,152)
    addWire('146,152 64,152', 'gap-to-bat');

    // Battery (1.5 V cell) centered at x=64, y=68..152
    svg.appendChild(KL.svg.el('rect', { x: 54, y: 68, width: 20, height: 8, rx: 2, fill: '#94a3b8', stroke: '#334155', 'stroke-width': 1.5 }));
    svg.appendChild(KL.svg.el('rect', { x: 40, y: 76, width: 48, height: 76, rx: 6, fill: '#0284c7', stroke: '#0f172a', 'stroke-width': 2 }));
    svg.appendChild(KL.svg.el('rect', { x: 40, y: 76, width: 48, height: 22, rx: 4, fill: '#f59e0b', stroke: '#0f172a', 'stroke-width': 1.5 }));
    var plusT = KL.svg.el('text', { x: 64, y: 92, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: '#0f172a' });
    plusT.textContent = '+';
    svg.appendChild(plusT);
    function label(x, y, dy, vi, en, size, fill, swap) {
      var a = { x: x, 'text-anchor': 'middle', 'font-weight': 700, fill: fill };
      var v = KL.svg.el('text', Object.assign({ 'class': 'vi', y: y, 'font-size': size }, a)); v.textContent = vi;
      var e = KL.svg.el('text', Object.assign({ 'class': 'en' + (swap ? ' en-swap' : ''), y: y + dy, 'font-size': swap ? size : size - 2 }, a)); e.textContent = en;
      svg.appendChild(KL.svg.el('g', { 'class': 'bi-svg' }, [v, e]));
    }
    label(64, 120, 0, '1,5 V', '1.5 V', 15, '#ffffff', true);
    var minusT = KL.svg.el('text', { x: 64, y: 145, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700, fill: '#ffffff' });
    minusT.textContent = '−';
    svg.appendChild(minusT);

    // Switch at (126,40) .. (178,40)
    svg.appendChild(KL.svg.el('circle', { cx: 126, cy: 40, r: 5, fill: '#0f172a' }));
    svg.appendChild(KL.svg.el('circle', { cx: 178, cy: 40, r: 5, fill: '#0f172a' }));
    svg.appendChild(KL.svg.el('line', {
      x1: 126,
      y1: 40,
      x2: switchOn ? 178 : 172,
      y2: switchOn ? 40 : 18,
      stroke: switchOn ? wireColor : '#dc2626',
      'stroke-width': 4,
      'stroke-linecap': 'round',
      'data-switch-blade': 'true'
    }));
    if (tested && !switchOn) {
      svg.appendChild(KL.svg.el('circle', { cx: 154, cy: 32, r: 22, fill: 'none', stroke: '#dc2626', 'stroke-width': 2.2, 'stroke-dasharray': '4 3', 'data-open-mark': 'switch' }));
    }

    // Bulb centered at x=316
    if (isLit) {
      svg.appendChild(KL.svg.el('circle', { cx: 316, cy: 62, r: 34, fill: '#fef08a', opacity: '0.75', 'data-bulb-glow': 'true' }));
      var rays = [
        [316, 16, 316, 26], [352, 34, 344, 41], [360, 62, 350, 62],
        [280, 34, 288, 41], [274, 62, 284, 62]
      ];
      for (var r = 0; r < rays.length; r++) {
        svg.appendChild(KL.svg.el('line', {
          x1: rays[r][0], y1: rays[r][1], x2: rays[r][2], y2: rays[r][3],
          stroke: '#f59e0b', 'stroke-width': 3, 'stroke-linecap': 'round'
        }));
      }
    }
    svg.appendChild(KL.svg.el('circle', {
      cx: 316, cy: 62, r: 22,
      fill: isLit ? '#fde047' : '#e2e8f0',
      stroke: '#334155', 'stroke-width': 2
    }));
    // Filament inside bulb
    svg.appendChild(KL.svg.el('polyline', {
      points: '308,80 308,60 316,52 324,60 324,80',
      fill: 'none',
      stroke: isLit ? '#b45309' : '#64748b',
      'stroke-width': 2
    }));
    // Threaded metal side (x=302..330, y=80..100) + side contact terminal at (294, 86)
    svg.appendChild(KL.svg.el('rect', { x: 302, y: 80, width: 28, height: 20, rx: 3, fill: '#94a3b8', stroke: '#334155', 'stroke-width': 1.8 }));
    svg.appendChild(KL.svg.el('line', { x1: 294, y1: 86, x2: 302, y2: 86, stroke: wireColor, 'stroke-width': 4 }));
    svg.appendChild(KL.svg.el('circle', { cx: 294, cy: 86, r: 4, fill: '#0f172a', 'data-bulb-contact': 'side' }));
    // Bottom metal tip at (316, 108)
    svg.appendChild(KL.svg.el('rect', { x: 310, y: 100, width: 12, height: 8, rx: 2, fill: '#475569', stroke: '#0f172a', 'stroke-width': 1.5 }));
    svg.appendChild(KL.svg.el('circle', { cx: 316, cy: 108, r: 4, fill: '#0f172a', 'data-bulb-contact': 'tip' }));

    // Test gap clips at (146,152) and (234,152)
    svg.appendChild(KL.svg.el('circle', { cx: 146, cy: 152, r: 5, fill: '#0f172a' }));
    svg.appendChild(KL.svg.el('circle', { cx: 234, cy: 152, r: 5, fill: '#0f172a' }));
    if (item) {
      svg.appendChild(KL.svg.el('rect', {
        x: 150, y: 142, width: 80, height: 20, rx: 8,
        fill: item.color, stroke: item.stroke, 'stroke-width': 2,
        'data-gap-item': item.id
      }));
      label(190, 184, 17, item.vi, item.en, 17, '#0f172a');
    }
    if (tested && reason === 'insulator') {
      svg.appendChild(KL.svg.el('rect', { x: 140, y: 134, width: 100, height: 36, rx: 10, fill: 'none', stroke: '#dc2626', 'stroke-width': 2.2, 'stroke-dasharray': '4 3', 'data-open-mark': 'insulator' }));
    }

    return svg;
  }

  function mount(el, ctx) {
    ensureCss();
    var h = KL.ui.h;
    var state = {
      tab: 'lab', // 'lab' | 'predict'
      switchOn: false,
      itemId: 'nail',
      tested: false,
      litDone: false,
      sorted: {}, // itemId -> 'conductor' | 'insulator'
      status: bi(
        'Chọn 1 vật đặt vào khoảng thử, đóng hoặc ngắt công tắc rồi bấm Thử mạch.',
        'Pick an item for the test gap, open or close the switch, then press Test.'
      ),
      statusKind: '',
      // Predict tab: iron nail + open switch
      predictGuess: null, // 'lit' | 'off'
      predictTested: false
    };

    function sortedCount() {
      var n = 0;
      for (var k in state.sorted) {
        if (Object.prototype.hasOwnProperty.call(state.sorted, k)) n++;
      }
      return n;
    }

    function hasBothBins() {
      var c = false, ins = false;
      for (var k in state.sorted) {
        if (state.sorted[k] === 'conductor') c = true;
        if (state.sorted[k] === 'insulator') ins = true;
      }
      return c && ins;
    }

    function checkTasks() {
      if (!ctx || typeof ctx.done !== 'function') return;
      if (state.litDone) ctx.done('light-bulb');
      if (sortedCount() >= 4 && hasBothBins()) ctx.done('sort-items');
    }

    function renderLab() {
      var item = findItem(state.itemId);
      var stage = h('div', { 'class': 's5c-stage' }, [buildCircuitSvg(state.switchOn, state.itemId, state.tested)]);
      var statusEl = h('div', { 'class': 's5c-status' + (state.statusKind ? ' ' + state.statusKind : '') }, [KL.ui.bi(state.status)]);

      var itemButtons = ITEMS.map(function (it) {
        var isSel = state.itemId === it.id;
        return h('button', {
          type: 'button',
          'class': 's5c-btn' + (isSel ? ' on' : ''),
          'data-pick': it.id,
          onclick: function () {
            state.itemId = it.id;
            state.tested = false;
            state.statusKind = '';
            state.status = bi(
              'Đã đặt ' + it.vi.toLowerCase() + ' vào khoảng thử. Bấm Thử mạch để xem đèn có sáng không.',
              'Placed ' + it.en.toLowerCase() + ' in the gap. Press Test to check the bulb.'
            );
            say('Đã đặt ' + it.vi + '. Bấm thử mạch.', 'Placed ' + it.en + '. Press Test.');
            render();
          }
        }, [KL.ui.bi(bi(it.vi, it.en))]);
      });

      var swBtn = h('button', {
        type: 'button',
        'class': 's5c-btn' + (state.switchOn ? ' on' : ' dark'),
        'data-action': 'toggle-switch',
        onclick: function () {
          state.switchOn = !state.switchOn;
          state.tested = false;
          state.statusKind = '';
          state.status = state.switchOn
            ? bi('Công tắc đang ĐÓNG. Bấm Thử mạch để kiểm tra bóng đèn.', 'Switch is CLOSED. Press Test to check the bulb.')
            : bi('Công tắc đang NGẮT (hở). Bấm Thử mạch để xem chuyện gì xảy ra.', 'Switch is OPEN. Press Test to see what happens.');
          say(state.switchOn ? 'Công tắc đang đóng.' : 'Công tắc đang ngắt.', state.switchOn ? 'Switch closed.' : 'Switch open.');
          render();
        }
      }, [KL.ui.bi(state.switchOn ? bi('Công tắc: ĐANG ĐÓNG', 'Switch: CLOSED') : bi('Công tắc: ĐANG NGẮT', 'Switch: OPEN'))]);

      var testBtn = h('button', {
        type: 'button',
        'class': 's5c-btn primary',
        'data-action': 'test',
        onclick: function () {
          state.tested = true;
          var isLit = lit(state.switchOn, state.itemId);
          var reason = openReason(state.switchOn, state.itemId);
          if (isLit) {
            state.litDone = true;
            state.statusKind = 'ok';
            state.status = bi(
              'Bóng đèn SÁNG! Công tắc đóng và ' + item.vi.toLowerCase() + ' cho dòng điện chạy qua — mạch kín!',
              'Bulb LIT! Switch is closed and ' + item.en.toLowerCase() + ' lets current flow — closed circuit!'
            );
            say('Đèn sáng! ' + item.vi + ' dẫn điện.', 'Bulb lit! ' + item.en + ' conducts electricity.');
          } else if (reason === 'insulator') {
            state.statusKind = 'warn';
            state.status = bi(
              'Bóng đèn KHÔNG SÁNG! Công tắc đã đóng nhưng ' + item.vi.toLowerCase() + ' không cho dòng điện chạy qua.',
              'Bulb OFF! The switch is closed, yet ' + item.en.toLowerCase() + ' blocks current.'
            );
            say('Đèn không sáng. ' + item.vi + ' không dẫn điện.', 'Bulb off. ' + item.en + ' does not conduct.');
          } else {
            state.statusKind = 'warn';
            state.status = bi(
              'Bóng đèn KHÔNG SÁNG vì công tắc đang NGẮT (mạch hở ở công tắc). Hãy đóng công tắc để thử vật này!',
              'Bulb OFF because the switch is OPEN. Close the switch to test this item!'
            );
            say('Đèn không sáng vì công tắc đang ngắt.', 'Bulb off because the switch is open.');
          }
          checkTasks();
          render();
        }
      }, [KL.ui.bi(bi('Thử mạch', 'Test circuit'))]);

      var children = [
        stage,
        statusEl,
        h('div', { 'class': 's5c-row' }, [swBtn, testBtn]),
        h('div', { 'class': 's5c-grid' }, itemButtons)
      ];

      // Classification buttons after testing with switch closed
      if (state.tested && state.switchOn && item) {
        var sortRow = h('div', { 'class': 's5c-row' }, [
          h('button', {
            type: 'button',
            'class': 's5c-btn',
            'data-sort': 'conductor',
            onclick: function () {
              if (item.conducts) {
                state.sorted[item.id] = 'conductor';
                state.statusKind = 'ok';
                state.status = bi('Đúng rồi! Đã xếp ' + item.vi.toLowerCase() + ' vào nhóm Vật dẫn điện.', 'Right! Sorted ' + item.en.toLowerCase() + ' as a Conductor.');
                say('Đúng rồi, vật dẫn điện.', 'Correct, conductor.');
                checkTasks();
              } else {
                state.statusKind = 'warn';
                state.status = bi('Nhìn lại bóng đèn khi thử ' + item.vi.toLowerCase() + ': đèn có sáng không?', 'Look at the bulb with ' + item.en.toLowerCase() + ': did it light up?');
                say('Thử xem lại bóng đèn có sáng không nhé.', 'Check whether the bulb lit up.');
              }
              render();
            }
          }, [KL.ui.bi(bi('Xếp: Vật dẫn điện', 'Sort: Conductor'))]),
          h('button', {
            type: 'button',
            'class': 's5c-btn',
            'data-sort': 'insulator',
            onclick: function () {
              if (!item.conducts) {
                state.sorted[item.id] = 'insulator';
                state.statusKind = 'ok';
                state.status = bi('Đúng rồi! Đã xếp ' + item.vi.toLowerCase() + ' vào nhóm Vật cách điện.', 'Right! Sorted ' + item.en.toLowerCase() + ' as an Insulator.');
                say('Đúng rồi, vật cách điện.', 'Correct, insulator.');
                checkTasks();
              } else {
                state.statusKind = 'warn';
                state.status = bi('Nhìn lại bóng đèn khi thử ' + item.vi.toLowerCase() + ': đèn có sáng không?', 'Look at the bulb with ' + item.en.toLowerCase() + ': did it light up?');
                say('Thử xem lại bóng đèn có sáng không nhé.', 'Check whether the bulb lit up.');
              }
              render();
            }
          }, [KL.ui.bi(bi('Xếp: Vật cách điện', 'Sort: Insulator'))])
        ]);
        children.push(sortRow);
      }

      // Bins showing classified items
      var condChips = [];
      var insChips = [];
      for (var i = 0; i < ITEMS.length; i++) {
        var it = ITEMS[i];
        if (state.sorted[it.id] === 'conductor') {
          condChips.push(h('span', { 'class': 's5c-chip' }, [KL.ui.bi(bi(it.vi, it.en))]));
        } else if (state.sorted[it.id] === 'insulator') {
          insChips.push(h('span', { 'class': 's5c-chip ins' }, [KL.ui.bi(bi(it.vi, it.en))]));
        }
      }
      children.push(h('div', { 'class': 's5c-bins' }, [
        h('div', { 'class': 's5c-bin' }, [
          h('div', { 'class': 's5c-bin-title' }, [KL.ui.bi(bi('Vật dẫn điện', 'Conductors'))]),
          h('div', {}, condChips)
        ]),
        h('div', { 'class': 's5c-bin' }, [
          h('div', { 'class': 's5c-bin-title' }, [KL.ui.bi(bi('Vật cách điện', 'Insulators'))]),
          h('div', {}, insChips)
        ])
      ]));

      return h('div', {}, children);
    }

    function renderPredict() {
      var stage = h('div', { 'class': 's5c-stage' }, [buildCircuitSvg(false, 'nail', state.predictTested)]);
      var promptBox = h('div', { 'class': 's5c-status' }, [KL.ui.bi(bi(
        'Trong khoảng thử đang đặt đinh sắt, nhưng công tắc ĐANG NGẮT. Con đoán bóng đèn có sáng không?',
        'An iron nail bridges the gap, yet the switch is OPEN. Will the bulb light up?'
      ))]);

      var guessBtns = h('div', { 'class': 's5c-row' }, [
        h('button', {
          type: 'button',
          'class': 's5c-btn' + (state.predictGuess === 'lit' ? ' on' : ''),
          'data-guess': 'lit',
          onclick: function () {
            state.predictGuess = 'lit';
            state.predictTested = false; // re-guessing hides previous result
            say('Con đoán bóng đèn sáng.', 'You guessed bulb lights up.');
            render();
          }
        }, [KL.ui.bi(bi('Đèn sáng', 'Bulb lights up'))]),
        h('button', {
          type: 'button',
          'class': 's5c-btn' + (state.predictGuess === 'off' ? ' on' : ''),
          'data-guess': 'off',
          onclick: function () {
            state.predictGuess = 'off';
            state.predictTested = false; // re-guessing hides previous result
            say('Con đoán đèn không sáng.', 'You guessed bulb stays off.');
            render();
          }
        }, [KL.ui.bi(bi('Đèn không sáng', 'Bulb stays off'))])
      ]);

      var runBtn = h('button', {
        type: 'button',
        'class': 's5c-btn primary',
        'data-action': 'predict-test',
        disabled: !state.predictGuess,
        onclick: function () {
          if (!state.predictGuess) return;
          state.predictTested = true;
          if (ctx && typeof ctx.done === 'function') ctx.done('predict-switch');
          var right = state.predictGuess === 'off';
          say(
            right ? 'Đúng rồi! Đinh sắt dẫn điện nhưng công tắc đang ngắt nên mạch hở, đèn không sáng.'
                  : 'Đèn không sáng! Dù đinh sắt dẫn điện, công tắc đang ngắt làm mạch bị hở.',
            right ? 'Correct! The iron nail conducts, yet the open switch breaks the circuit.'
                  : 'Bulb stays off! Even though iron conducts, the open switch breaks the circuit.'
          );
          render();
        }
      }, [KL.ui.bi(bi('Thử xem kết quả', 'Test to check'))]);

      var out = [stage, promptBox, guessBtns, h('div', { 'class': 's5c-row' }, [runBtn])];
      if (state.predictTested) {
        var right = state.predictGuess === 'off';
        out.push(h('div', { 'class': 's5c-status ' + (right ? 'ok' : 'warn'), 'data-predict-result': 'true' }, [KL.ui.bi(
          right
            ? bi('Chính xác! Dù đinh sắt dẫn điện, công tắc đang ngắt làm mạch bị hở nên đèn không sáng.', 'Spot on! Even though the iron nail conducts, the open switch breaks the circuit so the bulb stays off.')
            : bi('Bóng đèn KHÔNG SÁNG! Đinh sắt dẫn điện, nhưng công tắc đang ngắt làm mạch bị hở ở phía trên.', 'The bulb stays OFF! The iron nail conducts, yet the open switch breaks the circuit at the top.')
        )]));
      }
      return h('div', {}, out);
    }

    function render() {
      KL.ui.clear(el);
      var tabs = h('div', { 'class': 's5c-tabs' }, [
        h('button', {
          type: 'button',
          'class': 's5c-tab' + (state.tab === 'lab' ? ' on' : ''),
          'data-tab': 'lab',
          onclick: function () { state.tab = 'lab'; render(); }
        }, [KL.ui.bi(bi('Bàn thí nghiệm', 'Lab bench'))]),
        h('button', {
          type: 'button',
          'class': 's5c-tab' + (state.tab === 'predict' ? ' on' : ''),
          'data-tab': 'predict',
          onclick: function () { state.tab = 'predict'; render(); }
        }, [KL.ui.bi(bi('Đoán trước', 'Predict'))])
      ]);
      var wrap = h('div', { 'class': 's5c-wrap' }, [tabs, state.tab === 'lab' ? renderLab() : renderPredict()]);
      el.appendChild(wrap);
    }

    render();
  }

  mount.model = {
    ITEMS: ITEMS,
    closed: closed,
    lit: lit,
    openReason: openReason,
    buildCircuitSvg: buildCircuitSvg
  };

  KL.registerWidget('s5-circuit/bench', mount);
})(typeof window !== 'undefined' ? window : globalThis);

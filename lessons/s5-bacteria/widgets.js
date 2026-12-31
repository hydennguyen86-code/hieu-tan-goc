// Interactive widget: s5-bacteria/box
// Compare bacteria dot growth across warm table vs fridge, order 3 boxes fewest->most,
// and predict what happens when a chilled box returns to a warm table.
(function (root) {
  'use strict';
  var KL = root.KL;
  var NS_STYLE_ID = 's5-bacteria-style';

  function injectStyle() {
    if (typeof document === 'undefined') return;
    if (document.getElementById(NS_STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = NS_STYLE_ID;
    s.textContent =
      '.s5ba-wrap{font-family:inherit;max-width:440px;margin:0 auto}' +
      '.s5ba-tabs{display:flex;gap:6px;margin-bottom:10px}' +
      '.s5ba-tab{flex:1;min-height:56px;padding:6px 8px;border:2px solid #cbd5e1;border-radius:12px;background:#fff;cursor:pointer;font-weight:700;font-size:14px}' +
      '.s5ba-tab.is-active{background:#0f766e;border-color:#115e59;color:#fff}' +
      '.s5ba-tab.is-active .bi > .en{color:#fff !important}' +
      '.s5ba-card{background:#f8fafc;border:2px solid #e2e8f0;border-radius:14px;padding:12px}' +
      '.s5ba-svg-box{display:flex;justify-content:center;background:#fff;border-radius:12px;border:1px solid #e2e8f0;padding:4px}' +
      '.s5ba-note{font-size:13px;color:#475569;text-align:center;margin:6px 0}' +
      '.s5ba-status{min-height:52px;padding:10px 12px;border-radius:10px;background:#eff6ff;border:1px solid #bfdbfe;margin:8px 0;font-size:15px;line-height:1.4}' +
      '.s5ba-status.is-ok{background:#ecfdf5;border-color:#6ee7b7}' +
      '.s5ba-status.is-warn{background:#fff7ed;border-color:#fdba74}' +
      '.s5ba-grid{display:flex;gap:8px;margin-top:8px}' +
      '.s5ba-col{flex:1;display:flex;flex-direction:column}' +
      '.s5ba-place{min-height:56px;border-radius:10px;border:2px solid #94a3b8;background:#fff;font-weight:700;font-size:14px;cursor:pointer;padding:6px}' +
      '.s5ba-place.is-warm{background:#ea580c;border-color:#c2410c;color:#fff}' +
      '.s5ba-place.is-warm .bi > .en{color:#fff !important}' +
      '.s5ba-place.is-fridge{background:#0284c7;border-color:#0369a1;color:#fff}' +
      '.s5ba-place.is-fridge .bi > .en{color:#fff !important}' +
      '.s5ba-actions{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}' +
      '.s5ba-btn{flex:1;min-height:56px;min-width:120px;padding:8px 12px;border-radius:12px;border:2px solid #115e59;background:#0f766e;color:#fff;font-weight:700;font-size:15px;cursor:pointer}' +
      '.s5ba-btn .bi > .en{color:#fff !important}' +
      '.s5ba-btn-sec{background:#fff;color:#0f172a;border-color:#94a3b8}' +
      '.s5ba-btn-sec .bi > .en{color:#475569 !important}' +
      '.s5ba-order-row{display:flex;gap:8px;margin:10px 0}' +
      '.s5ba-order-btn{flex:1;min-height:56px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;font-weight:700;font-size:15px;cursor:pointer;padding:6px}' +
      '.s5ba-order-btn.is-picked{background:#1d4ed8;border-color:#1e40af;color:#fff}' +
      '.s5ba-order-btn.is-picked .bi > .en{color:#fff !important}' +
      '.s5ba-guesses{display:flex;flex-direction:column;gap:8px;margin:10px 0}' +
      '.s5ba-guess{min-height:56px;padding:8px 12px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;text-align:left;font-weight:600;font-size:15px;cursor:pointer}' +
      '.s5ba-guess.is-picked{background:#0f766e;border-color:#115e59;color:#fff}' +
      '.s5ba-guess.is-picked .bi > .en{color:#fff !important}';
    document.head.appendChild(s);
  }

  // Deterministic integer growth model:
  // fridge: grows slowly (+1 per hour, never decreases)
  // warm: doubles every hour (count * 2^hours)
  function grow(count, place, hours) {
    var c = Math.max(1, Math.round(count));
    var h = Math.max(0, Math.round(hours));
    if (place === 'fridge') {
      return c + h;
    }
    var val = c;
    for (var i = 0; i < h; i++) val = val * 2;
    return val;
  }

  // Fixed scenarios for the ordering task (buttons shown A, B, C; correct fewest->most is C, A, B)
  var ORDER_BOXES = [
    { id: 'A', label: { vi: 'Hộp A', en: 'Box A' }, desc: { vi: 'Bàn nóng, 2 giờ', en: 'Warm, 2 h' }, place: 'warm', hours: 2, start: 2 },
    { id: 'B', label: { vi: 'Hộp B', en: 'Box B' }, desc: { vi: 'Bàn nóng, 3 giờ', en: 'Warm, 3 h' }, place: 'warm', hours: 3, start: 2 },
    { id: 'C', label: { vi: 'Hộp C', en: 'Box C' }, desc: { vi: 'Tủ lạnh, 3 giờ', en: 'Fridge, 3 h' }, place: 'fridge', hours: 3, start: 2 }
  ];

  /** Khung vẽ có gắn dữ liệu để kiểm; KL.svg.create không nhận data-*. */
  function board(w, hgt, data) {
    var s = KL.svg.create(w, hgt);
    Object.keys(data).forEach(function (k) { s.setAttribute(k, data[k]); });
    return s;
  }

  function svgBiText(x, y, vi, en, opts) {
    var o = opts || {};
    var anchor = o.anchor || 'middle';
    var fill = o.fill || '#0f172a';
    var enFill = o.enFill || '#475569';
    var viSize = o.viSize || 18;
    var enSize = o.enSize || 13;
    var gap = typeof o.gap === 'number' ? o.gap : 18;
    return KL.svg.el('g', { 'class': 'bi-svg' }, [
      KL.svg.el('text', {
        'class': 'vi', x: x, y: y, 'text-anchor': anchor,
        'font-size': viSize, 'font-weight': '700', fill: fill
      }, [vi]),
      KL.svg.el('text', {
        'class': 'en', x: x, y: y + gap, 'text-anchor': anchor,
        'font-size': enSize, 'font-weight': '600', fill: enFill
      }, [en])
    ]);
  }

  // Place `n` bacteria dots cleanly in a grid inside a lunchbox rect (bx, by, bw, bh)
  function dotNodes(bx, by, bw, bh, n, boxId) {
    var cols = n <= 4 ? 2 : n <= 9 ? 3 : n <= 16 ? 4 : 5;
    var rows = Math.ceil(n / cols);
    var padX = 14;
    var padY = 14;
    var stepX = cols > 1 ? (bw - padX * 2) / (cols - 1) : 0;
    var stepY = rows > 1 ? (bh - padY * 2) / (rows - 1) : 0;
    var rad = n <= 8 ? 5.5 : n <= 16 ? 4.5 : 3.8;
    var out = [];
    for (var i = 0; i < n; i++) {
      var c = i % cols;
      var r = Math.floor(i / cols);
      var cx = Math.round((cols === 1 ? bx + bw / 2 : bx + padX + c * stepX) * 10) / 10;
      var cy = Math.round((rows === 1 ? by + bh / 2 : by + padY + r * stepY) * 10) / 10;
      out.push(KL.svg.el('circle', {
        cx: cx, cy: cy, r: rad,
        fill: '#15803d', stroke: '#14532d', 'stroke-width': 1,
        'data-role': 'dot-' + boxId
      }, []));
    }
    return out;
  }

  function mount(host, ctx) {
    injectStyle();
    var h = KL.ui.h;
    var bi = KL.ui.bi;

    var state = {
      tab: 'sim',
      hours: 0,
      counts: [2, 2, 2],
      places: ['warm', 'fridge', 'warm'],
      simStatus: {
        kind: 'info',
        vi: 'Chọn nơi để (Bàn nóng hoặc Tủ lạnh) cho 3 hộp cơm, rồi bấm Thêm 1 giờ để so sánh.',
        en: 'Choose Warm table or Fridge for the 3 lunchboxes, then press Add 1 hour to compare.'
      },
      orderPick: [],
      orderSolved: false,
      orderStatus: {
        kind: 'info',
        vi: 'Ba hộp lúc đầu đều có 2 chấm và đang đậy nắp. Con xếp từ hộp ít vi khuẩn nhất tới nhiều nhất, rồi bấm Kiểm tra.',
        en: 'All 3 boxes began with 2 dots, and the lids are on. Tap them from fewest bacteria to most, then press Check.'
      },
      predChoice: null,
      predRan: false,
      predStatus: {
        kind: 'info',
        vi: 'Lấy hộp cơm từ tủ lạnh đặt lại lên bàn nóng 2 giờ. Con đoán vi khuẩn sẽ ra sao rồi bấm Thử nghiệm.',
        en: 'Move a chilled lunchbox back onto a warm table for 2 hours. Predict what happens, then press Run test.'
      }
    };

    function say(pair) {
      if (KL.speak && typeof KL.speak.say === 'function') KL.speak.say(pair);
    }

    function drawSimSvg() {
      var counts = state.counts;
      var svg = board(400, 244, {
        'data-role': 'sim-board',
        'data-hours': String(state.hours),
        'data-counts': counts.join(',')
      });

      svg.appendChild(svgBiText(
        200, 24,
        'Sau ' + state.hours + ' giờ (bắt đầu 2 chấm)',
        'After ' + state.hours + ' h (start: 2 dots)',
        { viSize: 19, enSize: 13, gap: 18 }
      ));

      var names = ['A', 'B', 'C'];
      for (var i = 0; i < 3; i++) {
        var bx = 14 + i * 128;
        var by = 60;
        var bw = 116;
        var bh = 96;
        var isWarm = state.places[i] === 'warm';
        svg.appendChild(KL.svg.el('rect', {
          x: bx, y: by, width: bw, height: bh, rx: 10,
          fill: isWarm ? '#fff7ed' : '#e0f2fe',
          stroke: isWarm ? '#ea580c' : '#0284c7',
          'stroke-width': 2
        }, []));
        var dots = dotNodes(bx, by, bw, bh, counts[i], names[i]);
        for (var d = 0; d < dots.length; d++) svg.appendChild(dots[d]);
        svg.appendChild(svgBiText(
          bx + bw / 2, 180,
          'Hộp ' + names[i] + ': ' + counts[i] + ' chấm',
          'Box ' + names[i] + ': ' + counts[i] + ' dots',
          { viSize: 16, enSize: 12, gap: 16, fill: isWarm ? '#9a3412' : '#0369a1' }
        ));
      }

      svg.appendChild(svgBiText(
        200, 218,
        'Hình minh hoạ, không phải số thật',
        'A simple picture, not real numbers',
        { viSize: 17, enSize: 14, gap: 16, fill: '#475569' }
      ));

      return svg;
    }

    function drawOrderSvg() {
      var svg = board(400, 238, {
        'data-role': 'order-board',
        'data-pick': state.orderPick.join(','),
        'data-solved': state.orderSolved ? '1' : '0'
      });

      svg.appendChild(svgBiText(200, 24, 'Xếp 3 hộp từ ít tới nhiều', 'Order 3 boxes: fewest to most', { viSize: 19, enSize: 13, gap: 18 }));

      for (var i = 0; i < ORDER_BOXES.length; i++) {
        var box = ORDER_BOXES[i];
        var cnt = grow(box.start, box.place, box.hours);
        var bx = 14 + i * 128;
        var by = 58;
        var bw = 116;
        var bh = 90;
        var isWarm = box.place === 'warm';
        svg.appendChild(KL.svg.el('rect', {
          x: bx, y: by, width: bw, height: bh, rx: 10,
          fill: isWarm ? '#fff7ed' : '#e0f2fe',
          stroke: isWarm ? '#ea580c' : '#0284c7',
          'stroke-width': 2
        }, []));
        if (state.orderSolved) {
          var dots = dotNodes(bx, by, bw, bh, cnt, 'ord-' + box.id);
          for (var d = 0; d < dots.length; d++) svg.appendChild(dots[d]);
        } else {
          svg.appendChild(KL.svg.el('text', { x: bx + bw / 2, y: by + 60, 'text-anchor': 'middle', 'font-size': 40, 'font-weight': '700', fill: isWarm ? '#c2410c' : '#0369a1', 'data-role': 'lid-' + box.id }, [box.id]));
        }
        svg.appendChild(svgBiText(
          bx + bw / 2, 170,
          box.desc.vi, box.desc.en,
          { viSize: 15, enSize: 13, gap: 17, fill: '#0f172a' }
        ));
      }

      svg.appendChild(svgBiText(
        200, 212,
        'Hình minh hoạ, không phải số thật',
        'A simple picture, not real numbers',
        { viSize: 17, enSize: 14, gap: 16, fill: '#475569' }
      ));

      return svg;
    }

    function drawPredictSvg() {
      var startDots = grow(2, 'fridge', 3); // 5 dots after 3h in fridge
      var afterDots = state.predRan ? grow(startDots, 'warm', 2) : startDots; // 20 dots after 2h warm
      var svg = board(400, 236, {
        'data-role': 'predict-board',
        'data-choice': state.predChoice || '',
        'data-ran': state.predRan ? '1' : '0',
        'data-dots': String(afterDots)
      });

      svg.appendChild(svgBiText(
        200, 24,
        'Từ tủ lạnh đem ra bàn nóng (2 giờ)',
        'From fridge to warm table (2 hours)',
        { viSize: 18, enSize: 13, gap: 18 }
      ));

      // Left box: just out of fridge (5 dots)
      svg.appendChild(KL.svg.el('rect', { x: 24, y: 58, width: 132, height: 92, rx: 10, fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 2 }, []));
      var d1 = dotNodes(24, 58, 132, 92, startDots, 'p-before');
      for (var i = 0; i < d1.length; i++) svg.appendChild(d1[i]);
      svg.appendChild(svgBiText(90, 172, 'Vừa lấy ra: 5 chấm', 'Just out: 5 dots', { viSize: 15, enSize: 12, gap: 16, fill: '#0369a1' }));

      // Arrow
      svg.appendChild(KL.svg.el('text', { x: 200, y: 112, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': '700', fill: '#475569' }, ['→']));

      // Right box: after 2h on warm table
      svg.appendChild(KL.svg.el('rect', { x: 244, y: 58, width: 132, height: 92, rx: 10, fill: '#fff7ed', stroke: '#ea580c', 'stroke-width': 2 }, []));
      if (state.predRan) {
        var d2 = dotNodes(244, 58, 132, 92, afterDots, 'p-after');
        for (var j = 0; j < d2.length; j++) svg.appendChild(d2[j]);
        svg.appendChild(svgBiText(310, 172, 'Sau 2 giờ: ' + afterDots + ' chấm', 'After 2 h: ' + afterDots + ' dots', { viSize: 15, enSize: 12, gap: 16, fill: '#9a3412' }));
      } else {
        svg.appendChild(KL.svg.el('text', { x: 310, y: 116, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': '700', fill: '#ea580c' }, ['?']));
        svg.appendChild(svgBiText(310, 172, 'Sau 2 giờ: ?', 'After 2 h: ?', { viSize: 15, enSize: 12, gap: 16, fill: '#9a3412' }));
      }

      svg.appendChild(svgBiText(200, 214, 'Hình minh hoạ, không phải số thật', 'A simple picture, not real numbers', { viSize: 17, enSize: 14, gap: 16, fill: '#475569' }));
      return svg;
    }

    function togglePlace(idx) {
      state.places[idx] = state.places[idx] === 'warm' ? 'fridge' : 'warm';
      var names = ['A', 'B', 'C'];
      var isWarm = state.places[idx] === 'warm';
      var msg = {
        kind: 'info',
        vi: 'Đã đặt Hộp ' + names[idx] + (isWarm ? ' lên bàn nóng.' : ' vào tủ lạnh.') + (state.hours ? ' Số chấm đang có vẫn còn nguyên.' : ''),
        en: 'Moved Box ' + names[idx] + (isWarm ? ' to the warm table.' : ' into the fridge.') + (state.hours ? ' The dots already there stay.' : '')
      };
      state.simStatus = msg;
      say(msg);
      render();
    }

    function addHour() {
      if (state.hours >= 3) {
        var capMsg = {
          kind: 'info',
          vi: 'Đã hết 3 giờ quan sát. Con bấm Đặt lại nếu muốn thử cách xếp khác.',
          en: '3 hours reached. Press Reset if you want to test another setup.'
        };
        state.simStatus = capMsg;
        say(capMsg);
        render();
        return;
      }
      state.hours += 1;
      state.counts = state.counts.map(function (c, i) { return grow(c, state.places[i], 1); });
      var hasWarm = state.places.indexOf('warm') !== -1;
      var hasFridge = state.places.indexOf('fridge') !== -1;
      if (hasWarm && hasFridge && state.hours >= 2 && ctx && typeof ctx.done === 'function') {
        ctx.done('compare-places');
      }
      var msg = (hasWarm && hasFridge)
        ? {
            kind: 'ok',
            vi: 'Sau ' + state.hours + ' giờ: hộp trên bàn nóng tăng rất nhanh, hộp trong tủ lạnh tăng chậm hơn hẳn.',
            en: 'After ' + state.hours + ' h: warm-table boxes grow fast, while fridge boxes grow much more slowly.'
          }
        : {
            kind: 'info',
            vi: 'Sau ' + state.hours + ' giờ. Con thử đặt ít nhất 1 hộp ở bàn nóng và 1 hộp trong tủ lạnh để so sánh nhé.',
            en: 'After ' + state.hours + ' h. Try placing at least one box warm and one in the fridge to compare.'
          };
      state.simStatus = msg;
      say(msg);
      render();
    }

    function resetSim() {
      state.hours = 0;
      state.counts = [2, 2, 2];
      var msg = {
        kind: 'info',
        vi: 'Đã đặt lại về 0 giờ. Con chọn nơi để rồi bấm Thêm 1 giờ.',
        en: 'Reset to 0 hours. Choose each place, then press Add 1 hour.'
      };
      state.simStatus = msg;
      say(msg);
      render();
    }

    function pickOrder(id) {
      if (state.orderPick.indexOf(id) !== -1) return;
      state.orderPick.push(id);
      state.orderSolved = false;
      var msg = {
        kind: 'info',
        vi: 'Thứ tự con chọn: ' + state.orderPick.join(' → ') + '.',
        en: 'Your order: ' + state.orderPick.join(' → ') + '.'
      };
      state.orderStatus = msg;
      say(msg);
      render();
    }

    function clearOrder() {
      state.orderPick = [];
      state.orderSolved = false;
      var msg = {
        kind: 'info',
        vi: 'Đã xoá thứ tự. Con chọn lại từ hộp ít vi khuẩn nhất tới nhiều nhất.',
        en: 'Order cleared. Pick again from fewest bacteria to most.'
      };
      state.orderStatus = msg;
      say(msg);
      render();
    }

    function checkOrder() {
      if (state.orderPick.length < 3) {
        var shortMsg = {
          kind: 'warn',
          vi: 'Con hãy chọn đủ cả 3 hộp rồi mới bấm Kiểm tra nhé.',
          en: 'Pick all 3 boxes before pressing Check.'
        };
        state.orderStatus = shortMsg;
        say(shortMsg);
        render();
        return;
      }
      if (state.orderPick.join(',') === 'C,A,B') {
        state.orderSolved = true;
        if (ctx && typeof ctx.done === 'function') ctx.done('order-boxes');
        var okMsg = {
          kind: 'ok',
          vi: 'Đúng rồi! Hộp C trong tủ lạnh ít nhất, tiếp đến Hộp A và nhiều nhất là Hộp B.',
          en: 'Correct! Box C in the fridge has the fewest, then Box A, and Box B has the most.'
        };
        state.orderStatus = okMsg;
        say(okMsg);
      } else {
        state.orderSolved = false;
        var badMsg = {
          kind: 'warn',
          vi: 'Chưa đúng thứ tự. Con so chỗ để trước, rồi so số giờ, sau đó bấm Xếp lại nhé.',
          en: 'Not in order yet. Compare the places first, then the hours, and press Clear to retry.'
        };
        state.orderStatus = badMsg;
        say(badMsg);
      }
      render();
    }

    function pickGuess(choice) {
      state.predChoice = choice;
      state.predRan = false;
      var map = {
        stop: { vi: 'Ngừng sinh sôi hẳn', en: 'Stop growing completely' },
        slow: { vi: 'Vẫn tăng chậm như trong tủ lạnh', en: 'Stay slow like in the fridge' },
        fast: { vi: 'Tăng nhanh trở lại', en: 'Grow fast again' }
      };
      var msg = {
        kind: 'info',
        vi: 'Con đoán: ' + map[choice].vi + '. Giờ bấm Thử nghiệm để xem kết quả.',
        en: 'Your guess: ' + map[choice].en + '. Now press Run test to see.'
      };
      state.predStatus = msg;
      say(msg);
      render();
    }

    function runPredict() {
      if (!state.predChoice) {
        var askMsg = {
          kind: 'warn',
          vi: 'Con chọn một dự đoán trước khi bấm Thử nghiệm nhé.',
          en: 'Choose a prediction before pressing Run test.'
        };
        state.predStatus = askMsg;
        say(askMsg);
        render();
        return;
      }
      state.predRan = true;
      if (ctx && typeof ctx.done === 'function') ctx.done('predict-warmup');
      var resMsg = state.predChoice === 'fast'
        ? {
            kind: 'ok',
            vi: 'Đúng như con đoán! Hơi mát không làm chúng biến mất; gặp lại chỗ nóng, số chấm tăng vọt trở lại.',
            en: 'Spot on! Cool air did not erase them; back in the warmth, the dots surge again.'
          }
        : {
            kind: 'info',
            vi: 'Nhìn hộp cơm nhé: hơi mát chỉ kìm tốc độ lại. Khi gặp bàn nóng, số chấm tăng vọt trở lại.',
            en: 'Look at the box: cool air only held the pace down. Back on a warm table, dots surge again.'
          };
      state.predStatus = resMsg;
      say(resMsg);
      render();
    }

    function render() {
      KL.ui.clear(host);

      var tabBar = h('div', { 'class': 's5ba-tabs' }, [
        h('button', {
          type: 'button',
          'class': 's5ba-tab' + (state.tab === 'sim' ? ' is-active' : ''),
          'data-role': 'tab-sim',
          onclick: function () { state.tab = 'sim'; say(state.simStatus); render(); }
        }, [bi({ vi: 'Thử 3 hộp', en: 'Test 3 boxes' })]),
        h('button', {
          type: 'button',
          'class': 's5ba-tab' + (state.tab === 'order' ? ' is-active' : ''),
          'data-role': 'tab-order',
          onclick: function () { state.tab = 'order'; say(state.orderStatus); render(); }
        }, [bi({ vi: 'Xếp thứ tự', en: 'Order boxes' })]),
        h('button', {
          type: 'button',
          'class': 's5ba-tab' + (state.tab === 'predict' ? ' is-active' : ''),
          'data-role': 'tab-predict',
          onclick: function () { state.tab = 'predict'; say(state.predStatus); render(); }
        }, [bi({ vi: 'Đoán trước', en: 'Predict' })])
      ]);

      var body;
      if (state.tab === 'sim') {
        var names = ['A', 'B', 'C'];
        var cols = [];
        for (var i = 0; i < 3; i++) {
          (function (idx) {
            var isWarm = state.places[idx] === 'warm';
            cols.push(h('div', { 'class': 's5ba-col' }, [
              h('button', {
                type: 'button',
                'class': 's5ba-place ' + (isWarm ? 'is-warm' : 'is-fridge'),
                'data-role': 'place-' + idx,
                onclick: function () { togglePlace(idx); }
              }, [bi({
                vi: 'Hộp ' + names[idx] + ': ' + (isWarm ? 'Bàn nóng' : 'Tủ lạnh'),
                en: 'Box ' + names[idx] + ': ' + (isWarm ? 'Warm' : 'Fridge')
              })])
            ]));
          })(i);
        }

        var sCls = 's5ba-status' + (state.simStatus.kind === 'ok' ? ' is-ok' : state.simStatus.kind === 'warn' ? ' is-warn' : '');
        body = h('div', { 'class': 's5ba-card' }, [
          h('div', { 'class': 's5ba-svg-box' }, [drawSimSvg()]),
          h('div', { 'class': sCls, 'data-role': 'status' }, [bi({ vi: state.simStatus.vi, en: state.simStatus.en })]),
          h('div', { 'class': 's5ba-grid' }, cols),
          h('div', { 'class': 's5ba-actions' }, [
            h('button', {
              type: 'button', 'class': 's5ba-btn', 'data-role': 'add-hour',
              onclick: addHour
            }, [bi({ vi: 'Thêm 1 giờ', en: 'Add 1 hour' })]),
            h('button', {
              type: 'button', 'class': 's5ba-btn s5ba-btn-sec', 'data-role': 'reset-sim',
              onclick: resetSim
            }, [bi({ vi: 'Đặt lại', en: 'Reset' })])
          ])
        ]);
      } else if (state.tab === 'order') {
        var oCls = 's5ba-status' + (state.orderStatus.kind === 'ok' ? ' is-ok' : state.orderStatus.kind === 'warn' ? ' is-warn' : '');
        var oBtns = [];
        for (var k = 0; k < ORDER_BOXES.length; k++) {
          (function (box) {
            var pos = state.orderPick.indexOf(box.id);
            oBtns.push(h('button', {
              type: 'button',
              'class': 's5ba-order-btn' + (pos !== -1 ? ' is-picked' : ''),
              'data-role': 'order-' + box.id,
              onclick: function () { pickOrder(box.id); }
            }, [bi({
              vi: box.label.vi + (pos !== -1 ? ' (#' + (pos + 1) + ')' : ''),
              en: box.label.en + (pos !== -1 ? ' (#' + (pos + 1) + ')' : '')
            })]));
          })(ORDER_BOXES[k]);
        }

        body = h('div', { 'class': 's5ba-card' }, [
          h('div', { 'class': 's5ba-svg-box' }, [drawOrderSvg()]),
          h('div', { 'class': oCls, 'data-role': 'order-status' }, [bi({ vi: state.orderStatus.vi, en: state.orderStatus.en })]),
          h('div', { 'class': 's5ba-order-row' }, oBtns),
          h('div', { 'class': 's5ba-actions' }, [
            h('button', {
              type: 'button', 'class': 's5ba-btn', 'data-role': 'check-order',
              onclick: checkOrder
            }, [bi({ vi: 'Kiểm tra', en: 'Check' })]),
            h('button', {
              type: 'button', 'class': 's5ba-btn s5ba-btn-sec', 'data-role': 'clear-order',
              onclick: clearOrder
            }, [bi({ vi: 'Xếp lại', en: 'Clear' })])
          ])
        ]);
      } else {
        var pCls = 's5ba-status' + (state.predStatus.kind === 'ok' ? ' is-ok' : state.predStatus.kind === 'warn' ? ' is-warn' : '');
        body = h('div', { 'class': 's5ba-card' }, [
          h('div', { 'class': 's5ba-svg-box' }, [drawPredictSvg()]),
          h('div', { 'class': pCls, 'data-role': 'pred-status' }, [bi({ vi: state.predStatus.vi, en: state.predStatus.en })]),
          h('div', { 'class': 's5ba-guesses' }, [
            h('button', {
              type: 'button',
              'class': 's5ba-guess' + (state.predChoice === 'stop' ? ' is-picked' : ''),
              'data-role': 'pred-stop',
              onclick: function () { pickGuess('stop'); }
            }, [bi({ vi: 'Vi khuẩn ngừng sinh sôi hẳn', en: 'Bacteria stop growing completely' })]),
            h('button', {
              type: 'button',
              'class': 's5ba-guess' + (state.predChoice === 'slow' ? ' is-picked' : ''),
              'data-role': 'pred-slow',
              onclick: function () { pickGuess('slow'); }
            }, [bi({ vi: 'Vẫn tăng chậm như trong tủ lạnh', en: 'Stay slow like in the fridge' })]),
            h('button', {
              type: 'button',
              'class': 's5ba-guess' + (state.predChoice === 'fast' ? ' is-picked' : ''),
              'data-role': 'pred-fast',
              onclick: function () { pickGuess('fast'); }
            }, [bi({ vi: 'Tăng nhanh trở lại ở chỗ ấm', en: 'Grow fast again in the warmth' })])
          ]),
          h('div', { 'class': 's5ba-actions' }, [
            h('button', {
              type: 'button', 'class': 's5ba-btn', 'data-role': 'pred-run',
              onclick: runPredict
            }, [bi({ vi: 'Thử nghiệm', en: 'Run test' })])
          ])
        ]);
      }

      host.appendChild(h('div', { 'class': 's5ba-wrap' }, [tabBar, body]));
    }

    render();
  }

  mount.model = {
    grow: grow,
    ORDER_BOXES: ORDER_BOXES
  };

  KL.registerWidget('s5-bacteria/box', mount);
})(typeof window !== 'undefined' ? window : globalThis);

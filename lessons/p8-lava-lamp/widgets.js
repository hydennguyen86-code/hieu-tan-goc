/* Widget: p8-lava-lamp/lab — Hai trò đoán trước về thời gian sáp chạy và vị trí trong đèn dung nham.
 * Trò 1: Sáp chạy sớm hay trễ? (mẫu giả sử: 90 phút; dãy [1, 0, 0, 2, 2, 1]).
 * Trò 2: Chuyện này xảy ra ở đâu? (A = sát đáy chai, B = gần nắp chai, C = cả hai chỗ; dãy [0, 2, 2, 1, 1, 0]).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', WATER = '#bae6fd', WEDGE = '#38bdf8',
    WAX = '#ea580c', WAXHI = '#fb923c', METAL = '#94a3b8', METALDK = '#475569',
    BULB = '#fde047', HEAT = '#f97316', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|giờ|ngày|lần|câu|°C)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (min|hours?|days?|times?|cases?|°C)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function path(d, stroke, w, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function rect(x, y, w, hh, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, sw, extra) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }

  /* Đèn dung nham: chai thuỷ tinh trên thuôn dưới phình, đế xám, nắp xám, nước xanh nhạt, sáp cam đỏ, bóng vàng trong đế */
  function lavaLamp(cx, by, sc, opts) {
    opts = opts || {};
    var k = sc || 1;
    var capCol = opts.cap || METAL;
    var h = 112 * k, wBot = 28 * k, wTop = 14 * k;
    var baseH = 24 * k, capH = 14 * k;
    var gBot = by - baseH, gTop = gBot - h;
    var s = '';
    /* Đế xám hình thang */
    s += path('M' + (cx - wBot * 0.95) + ',' + by + ' L' + (cx - wBot * 0.65) + ',' + gBot +
      ' H' + (cx + wBot * 0.65) + ' L' + (cx + wBot * 0.95) + ',' + by + ' Z', METALDK, 1.8, METAL);
    /* Bóng đèn tròn vàng giấu trong đế */
    s += dot(cx, by - baseH * 0.48, 6 * k, opts.bulbOff ? '#cbd5e1' : BULB, AMBER, 1.2);
    /* Thân chai thuỷ tinh trên thuôn dưới phình chứa nước xanh dương nhạt */
    s += path('M' + (cx - wBot * 0.65) + ',' + gBot + ' L' + (cx - wBot) + ',' + (gBot - h * 0.25) +
      ' L' + (cx - wTop) + ',' + gTop + ' H' + (cx + wTop) +
      ' L' + (cx + wBot) + ',' + (gBot - h * 0.25) + ' L' + (cx + wBot * 0.65) + ',' + gBot + ' Z', LINE, 1.8, WATER);
    /* Nắp xám */
    s += path('M' + (cx - wTop) + ',' + gTop + ' L' + (cx - wTop * 0.8) + ',' + (gTop - capH) +
      ' H' + (cx + wTop * 0.8) + ' L' + (cx + wTop) + ',' + gTop + ' Z', METALDK, 1.8, capCol);
    /* Các cục sáp cam đỏ */
    var mode = opts.wax || 'flow';
    if (mode === 'bottom') {
      s += oval(cx, gBot - 8 * k, wBot * 0.62, 8 * k, WAX, '#9a3412', 1.4);
    } else if (mode === 'top') {
      s += oval(cx, gTop + 14 * k, wTop * 0.78, 8 * k, WAX, '#9a3412', 1.4);
    } else if (mode === 'big') {
      s += oval(cx, gBot - 11 * k, wBot * 0.75, 11 * k, WAX, '#9a3412', 1.4) +
        dot(cx - 5 * k, gBot - 36 * k, 8 * k, WAXHI, '#9a3412', 1.2);
    } else {
      s += oval(cx, gBot - 8 * k, wBot * 0.56, 7 * k, WAX, '#9a3412', 1.3) +
        dot(cx - 6 * k, gBot - h * 0.44, 8 * k, WAX, '#9a3412', 1.3) +
        dot(cx + 5 * k, gBot - h * 0.74, 6.5 * k, WAXHI, '#9a3412', 1.2);
    }
    /* Mũi tên nhiệt màu cam đi lên từ đế */
    if (opts.heat) {
      s += S.arrow(cx, gBot - 2 * k, cx, gBot - 24 * k, HEAT, 2.8);
    }
    return s;
  }

  var NEED = 4;
  var GAMES = [
    {
      name: q('Sáp chạy sớm hay trễ?', 'Does the wax start sooner or later?'),
      picks: [
        q('Ít hơn 90 phút', 'Under 90 min'),
        q('Gần như vẫn thế', 'About the same'),
        q('Nhiều hơn 90 phút', 'Over 90 min')
      ],
      cases: [
        {
          id: 'g1-0',
          btn: q('Sơn màu nắp', 'Painted cap'),
          prompt: q('Sơn lại cái nắp chai sang màu khác nhưng giữ nguyên bóng đèn và sáp.', 'Paint the metal cap a different colour while keeping the same bulb and wax.'),
          answer: 1,
          mins: 90,
          why: q('Giả sử ~90 phút: màu sơn trên nắp không đổi nhiệt từ bóng đèn truyền lên sáp.', 'Supposed ~90 min: cap paint colour does not change heat from the bulb.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) + lavaLamp(114, 152, 0.84, { cap: '#3b82f6', wax: 'bottom', heat: true });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') +
              same(300, 78, '~90', GREEN, 30) + lab(300, 106, 'như cũ', 'same', GREEN);
          }
        },
        {
          id: 'g1-1',
          btn: q('Đèn còn ấm', 'Still warm'),
          prompt: q('Bật đèn lại ngay khi nó vừa tắt chưa lâu nên chai và sáp vẫn còn ấm.', 'Switch the lamp back on shortly after turning it off while wax is still warm.'),
          answer: 0,
          mins: 45,
          why: q('Giả sử ~45 phút: sáp đã ấm sẵn nên chỉ cần thêm ít nhiệt là đủ nở để nổi.', 'Supposed ~45 min: already-warm wax needs less extra heat to expand and rise.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#fff7ed', AMBER, 2, 10) + lavaLamp(114, 152, 0.84, { wax: 'bottom', heat: true }) +
              path('M64,66 Q70,54 64,44 M164,66 Q170,54 164,44', HEAT, 2.4);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') +
              same(300, 78, '~45', BLUE, 30) + lab(300, 106, 'sớm hơn', 'sooner', BLUE);
          }
        },
        {
          id: 'g1-2',
          btn: q('Phòng ấm hơn', 'Warmer room'),
          prompt: q('Bật cây đèn mẫu trong căn phòng có nhiệt độ ấm hơn hẳn bình thường.', 'Switch on the sample lamp inside a noticeably warmer room.'),
          answer: 0,
          mins: 65,
          why: q('Giả sử ~65 phút: phòng ấm làm chai truyền ít nhiệt ra ngoài nên sáp nóng mau.', 'Supposed ~65 min: a warmer room slows heat loss so the wax warms faster.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#fef3c7', AMBER, 2, 10) + lavaLamp(114, 152, 0.84, { wax: 'bottom', heat: true }) +
              dot(56, 48, 10, '#fde047', AMBER, 2);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') +
              same(300, 78, '~65', BLUE, 30) + lab(300, 106, 'sớm hơn', 'sooner', BLUE);
          }
        },
        {
          id: 'g1-3',
          btn: q('Nhiều sáp hơn', 'More wax'),
          prompt: q('Chai chứa lượng sáp nhiều hơn mẫu trong khi bóng đèn dưới đế vẫn như cũ.', 'The bottle holds noticeably more wax while the bulb underneath stays the same.'),
          answer: 2,
          mins: 130,
          why: q('Giả sử ~130 phút: khối sáp nhiều hơn cần nhận nhiệt lâu hơn mới nở đủ để nổi.', 'Supposed ~130 min: more wax takes longer to warm up and expand enough to rise.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) + lavaLamp(114, 152, 0.84, { wax: 'big', heat: true });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') +
              same(300, 78, '~130', RED, 30) + lab(300, 106, 'trễ hơn', 'later', RED);
          }
        },
        {
          id: 'g1-4',
          btn: q('Chai to hơn', 'Bigger bottle'),
          prompt: q('Dùng chai to hơn với nhiều nước và sáp hơn nhưng giữ nguyên bóng đèn nhỏ.', 'Use a larger bottle holding more liquid and wax with the same bulb below.'),
          answer: 2,
          mins: 140,
          why: q('Giả sử ~140 phút: chai to và nhiều chất lỏng hơn cần thời gian lâu hơn để nóng.', 'Supposed ~140 min: a larger bottle with more liquid takes longer to heat up.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) + lavaLamp(114, 154, 0.94, { wax: 'bottom', heat: true });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') +
              same(300, 78, '~140', RED, 30) + lab(300, 106, 'trễ hơn', 'later', RED);
          }
        },
        {
          id: 'g1-5',
          btn: q('Đổi cái bàn', 'Swap table'),
          prompt: q('Dời cây đèn sang một cái bàn khác cao bằng nhau trong cùng căn phòng.', 'Move the lamp onto another table of the same height in the same room.'),
          answer: 1,
          mins: 90,
          why: q('Giả sử ~90 phút: đổi sang cái bàn cùng độ cao trong cùng phòng không đổi nhiệt.', 'Supposed ~90 min: another same-height table in the same room keeps heating equal.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              rect(44, 144, 140, 10, '#b45309', LINE, 1.5, 3) + lavaLamp(114, 144, 0.78, { wax: 'bottom', heat: true });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') +
              same(300, 78, '~90', GREEN, 30) + lab(300, 106, 'như cũ', 'same', GREEN);
          }
        }
      ]
    },
    {
      name: q('Chuyện này xảy ra ở đâu?', 'Where does this happen?'),
      picks: [
        q('A: sát đáy chai', 'A: near base'),
        q('B: gần nắp chai', 'B: near cap'),
        q('C: cả hai chỗ', 'C: both places')
      ],
      cases: [
        {
          id: 'g2-0',
          btn: q('Nhận nhiệt nhiều', 'Most heat'),
          prompt: q('Sáp nhận nhiệt từ bóng đèn nhiều nhất.', 'Wax receives the most heat from the bulb.'),
          answer: 0,
          why: q('Sát đáy chai gần bóng đèn nóng nhất nên sáp nhận nhiệt nhiều nhất ở đây.', 'Near the base is closest to the hot bulb, so wax receives the most heat there.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) + lavaLamp(114, 152, 0.84, { wax: 'flow', heat: true });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fff7ed', HEAT, 2.4, 12, ' class="found"') + same(300, 78, 'A', HEAT, 32) + lab(300, 106, 'sát đáy', 'base', HEAT);
          }
        },
        {
          id: 'g2-1',
          btn: q('Khối lượng giữ', 'Mass stays'),
          prompt: q('Khối lượng của cục sáp giữ nguyên không đổi.', 'The mass of the wax blob stays unchanged.'),
          answer: 2,
          why: q('Dù ở sát đáy hay gần nắp, lượng chất sáp không thêm bớt nên khối lượng giữ nguyên.', 'Both near the base and near the cap, no wax is added or lost so its mass stays equal.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) + lavaLamp(114, 152, 0.84, { wax: 'flow' });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') + same(300, 78, 'C', GREEN, 32) + lab(300, 106, 'cả hai', 'both', GREEN);
          }
        },
        {
          id: 'g2-2',
          btn: q('Không tan nhau', 'Do not mix'),
          prompt: q('Sáp và nước trong chai không tan vô nhau.', 'Wax and liquid inside the bottle do not dissolve into each other.'),
          answer: 2,
          why: q('Ở mọi vị trí trong chai, sáp và nước vẫn là hai chất không tan vô nhau.', 'Everywhere in the bottle, wax and liquid stay separate without dissolving.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) + lavaLamp(114, 152, 0.84, { wax: 'flow' });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') + same(300, 78, 'C', GREEN, 32) + lab(300, 106, 'cả hai', 'both', GREEN);
          }
        },
        {
          id: 'g2-3',
          btn: q('Nguội và co', 'Cools & shrinks'),
          prompt: q('Cục sáp nguội dần đi rồi co thể tích lại.', 'The wax blob cools down and shrinks in volume.'),
          answer: 1,
          why: q('Gần nắp chai ở xa bóng đèn nên sáp truyền bớt nhiệt ra ngoài, nguội dần và co lại.', 'Near the cap, far from the bulb, wax loses heat, cools down, and shrinks.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) + lavaLamp(114, 152, 0.84, { wax: 'top' });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') + same(300, 78, 'B', BLUE, 32) + lab(300, 106, 'gần nắp', 'near cap', BLUE);
          }
        },
        {
          id: 'g2-4',
          btn: q('Sắp chìm xuống', 'About to sink'),
          prompt: q('Cục sáp có khối lượng riêng tăng lên và sắp bắt đầu chìm.', 'The wax blob becomes denser and is about to sink back down.'),
          answer: 1,
          why: q('Gần nắp chai sáp nguội co lại làm khối lượng riêng lớn hơn nước nên sắp chìm.', 'Near the cap, cooled wax shrinks, grows denser than the liquid, and starts to sink.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) + lavaLamp(114, 152, 0.84, { wax: 'top' }) +
              S.arrow(156, 54, 156, 90, BLUE, 3);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') + same(300, 78, 'B', BLUE, 32) + lab(300, 106, 'gần nắp', 'near cap', BLUE);
          }
        },
        {
          id: 'g2-5',
          btn: q('Nở sắp nổi', 'About to rise'),
          prompt: q('Cục sáp nở ra rồi sắp bắt đầu nổi lên trên.', 'The wax blob expands and is about to rise upward.'),
          answer: 0,
          why: q('Ở sát đáy chai sáp nóng nở ra làm khối lượng riêng nhỏ hơn nước nên sắp nổi lên.', 'Near the base, heated wax expands until it is less dense than liquid and starts rising.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) + lavaLamp(114, 152, 0.84, { wax: 'bottom', heat: true }) +
              S.arrow(156, 112, 156, 76, HEAT, 3);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fff7ed', HEAT, 2.4, 12, ' class="found"') + same(300, 78, 'A', HEAT, 32) + lab(300, 106, 'sát đáy', 'base', HEAT);
          }
        }
      ]
    }
  ];

  var MODEL = {
    NEED: NEED,
    GAMES: GAMES,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, lavaLamp: lavaLamp
    }
  };

  function mount(host, ctx) {
    var h = KL.ui.h;
    var mode = 0, cur = [0, 0];
    var done = [{}, {}], lock = [{}, {}], rev = [{}, {}];
    var msg = q('Chọn một câu rồi đoán trước khi xem kết quả.', 'Pick a case, then guess before seeing the result.');
    var taskIds = ['p8dn-t1', 'p8dn-t2'];

    var modeRow = h('div.wk-seg', { 'data-role': 'mode' }, GAMES.map(function (g, i) {
      return h('button.wk-btn', { type: 'button', 'data-value': String(i), onclick: function () { setMode(i); } }, KL.ui.bi(g.name));
    }));
    var caseRow = h('div.wk-seg', { 'data-role': 'case' }, [0, 1, 2, 3, 4, 5].map(function (i) {
      return h('button.wk-btn', { type: 'button', 'data-value': String(i), onclick: function () { openCase(i); } }, KL.ui.bi(GAMES[0].cases[i].btn));
    }));
    var pickRow = h('div.wk-seg', { 'data-role': 'pick' }, [0, 1, 2].map(function (i) {
      return h('button.wk-btn', { type: 'button', 'data-value': String(i), onclick: function () { onPick(i); } }, KL.ui.bi(GAMES[0].picks[i]));
    }));
    var pic = h('div.wk-pic', { 'data-role': 'picture' });
    var msgEl = h('div.wk-msg', { 'data-role': 'msg' });

    host.appendChild(h('div.wk-box', {}, [modeRow, caseRow, pic, pickRow, msgEl]));

    function countDone(gi) {
      return Object.keys(done[gi]).length;
    }

    function unlockOld(gi, exceptId) {
      var any = false;
      GAMES[gi].cases.forEach(function (c) {
        if (c.id !== exceptId && lock[gi][c.id]) {
          delete lock[gi][c.id];
          delete rev[gi][c.id];
          any = true;
        }
      });
      return any;
    }

    function setMode(gi) {
      mode = gi;
      var G = GAMES[gi];
      Array.prototype.forEach.call(caseRow.children, function (b, i) {
        b.innerHTML = '';
        b.appendChild(KL.ui.bi(G.cases[i].btn));
      });
      Array.prototype.forEach.call(pickRow.children, function (b, i) {
        b.innerHTML = '';
        b.appendChild(KL.ui.bi(G.picks[i]));
      });
      msg = G.cases[cur[gi]].prompt;
      render();
    }

    function openCase(ci) {
      cur[mode] = ci;
      var C = GAMES[mode].cases[ci];
      msg = rev[mode][C.id] ? C.why : C.prompt;
      render();
    }

    function onPick(p) {
      var gi = mode, ci = cur[gi], C = GAMES[gi].cases[ci], id = C.id;
      if (rev[gi][id]) {
        msg = q('Câu này đã hiện kết quả rồi. Con chọn câu khác nhé.', 'This case is already revealed. Pick another case.');
        render();
        return;
      }
      rev[gi][id] = true;
      if (p === C.answer) {
        var unlocked = unlockOld(gi, id);
        done[gi][id] = true;
        var n = countDone(gi);
        if (n >= NEED && ctx && ctx.done) ctx.done(taskIds[gi]);
        msg = unlocked
          ? q(C.why.vi + ' Câu nhầm trước đó đã mở lại rồi.', C.why.en + ' Earlier missed cases are open again.')
          : q(C.why.vi + ' (Đúng lần đầu: ' + n + '/' + NEED + '.)', C.why.en + ' (First-try hits: ' + n + '/' + NEED + '.)');
      } else {
        lock[gi][id] = true;
        var allLocked = GAMES[gi].cases.every(function (c) { return done[gi][c.id] || lock[gi][c.id]; });
        if (allLocked) {
          GAMES[gi].cases.forEach(function (c) {
            if (lock[gi][c.id]) {
              delete lock[gi][c.id];
              delete rev[gi][c.id];
            }
          });
          msg = q(C.why.vi + ' Các câu nhầm đã mở lại, con bấm thử lại nhé.', C.why.en + ' Missed cases are open again—try them now.');
        } else {
          msg = q(C.why.vi + ' Con sang câu khác để mở lại câu này nhé.', C.why.en + ' Try another case to unlock this one.');
        }
      }
      render();
    }

    function render() {
      var gi = mode, ci = cur[gi], G = GAMES[gi], C = G.cases[ci];
      Array.prototype.forEach.call(modeRow.children, function (b, i) {
        b.setAttribute('aria-pressed', i === gi ? 'true' : 'false');
      });
      Array.prototype.forEach.call(caseRow.children, function (b, i) {
        var cid = G.cases[i].id;
        b.setAttribute('aria-pressed', i === ci ? 'true' : 'false');
        b.setAttribute('data-mark', done[gi][cid] ? 'ok' : (lock[gi][cid] ? 'lock' : ''));
      });
      Array.prototype.forEach.call(pickRow.children, function (b) {
        b.setAttribute('aria-pressed', 'false');
      });
      var inner = C.draw(!!rev[gi][C.id]) + lab(200, 186, C.btn.vi, C.btn.en, INK);
      pic.innerHTML = S.card(inner, 224);
      msgEl.innerHTML = '';
      msgEl.appendChild(KL.ui.bi(msg));
    }

    setMode(0);
    return { model: MODEL };
  }

  mount.model = MODEL;
  KL.registerWidget('p8-lava-lamp/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

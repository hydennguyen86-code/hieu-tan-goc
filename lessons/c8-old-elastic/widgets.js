/* Widget: c8-old-elastic/lab — Hai trò đoán trước về độ bền dây thun và các yếu tố gây hư.
 * Trò 1: Dây thun xài được lâu hay mau? (mô hình giả sử: 24 tháng trong ngăn tủ; dãy [1, 0, 0, 2, 2, 1]).
 * Trò 2: Ai làm việc này? (A = oxygen, B = ánh nắng, C = mạch cao su; dãy [0, 2, 2, 1, 1, 0]).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', NEWBAND = '#f59e0b', OLDBAND = '#92400e',
    CHAIN = '#64748b', SUN = '#eab308', DRAWER = '#b45309', DFILL = '#fef3c7',
    SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (tháng|năm|giờ|ngày|câu|°C)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (months?|years?|hours?|days?|cases?|°C)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* Vòng dây thun mới: vàng cam trơn */
  function bandNew(cx, cy, r) {
    var s = r || 28;
    return oval(cx, cy, s, s * 0.65, 'none', NEWBAND, 6) +
      oval(cx, cy, s, s * 0.65, 'none', '#fbbf24', 2);
  }

  /* Vòng dây thun cũ: nâu có vài vạch nứt ngắn đen vuông góc với sợi thun */
  function bandOld(cx, cy, r) {
    var s = r || 28;
    return oval(cx, cy, s, s * 0.65, 'none', OLDBAND, 6) +
      path('M' + (cx - s * 0.55) + ',' + (cy - s * 0.68) + ' L' + (cx - s * 0.45) + ',' + (cy - s * 0.42), INK, 2) +
      path('M' + (cx + s * 0.15) + ',' + (cy - s * 0.78) + ' L' + (cx + s * 0.18) + ',' + (cy - s * 0.5), INK, 2) +
      path('M' + (cx + s * 0.62) + ',' + (cy + s * 0.42) + ' L' + (cx + s * 0.48) + ',' + (cy + s * 0.62), INK, 2) +
      path('M' + (cx - s * 0.25) + ',' + (cy + s * 0.52) + ' L' + (cx - s * 0.22) + ',' + (cy + s * 0.78), INK, 2);
  }

  /* Mạch cao su: sợi dài xám cuộn lộn xộn */
  function rubberChain(cx, cy, broken) {
    if (broken) {
      return path('M' + (cx - 42) + ',' + (cy - 10) + ' Q' + (cx - 28) + ',' + (cy - 24) + ' ' + (cx - 18) + ',' + (cy - 6), CHAIN, 3) +
        path('M' + (cx - 6) + ',' + (cy + 8) + ' Q' + (cx + 4) + ',' + (cy - 12) + ' ' + (cx + 16) + ',' + (cy + 4), CHAIN, 3) +
        path('M' + (cx + 26) + ',' + (cy - 8) + ' Q' + (cx + 36) + ',' + (cy + 14) + ' ' + (cx + 44) + ',' + (cy - 4), CHAIN, 3);
    }
    return path('M' + (cx - 46) + ',' + (cy + 4) + ' C' + (cx - 34) + ',' + (cy - 26) + ' ' + (cx - 18) + ',' + (cy + 26) + ' ' + (cx - 4) + ',' + (cy - 12) +
      ' C' + (cx + 8) + ',' + (cy - 28) + ' ' + (cx + 22) + ',' + (cy + 26) + ' ' + (cx + 34) + ',' + (cy - 8) +
      ' C' + (cx + 40) + ',' + (cy - 16) + ' ' + (cx + 46) + ',' + (cy + 6) + ' ' + (cx + 48) + ',' + (cy + 2), CHAIN, 3.2);
  }

  /* Cặp chấm đỏ oxygen */
  function o2(cx, cy) {
    return dot(cx - 5, cy, 4.8, RED, '#991b1b', 1.2) + dot(cx + 5, cy, 4.8, RED, '#991b1b', 1.2);
  }

  /* Tia nắng vàng */
  function sunRays(cx, cy) {
    return dot(cx, cy, 12, '#fde047', SUN, 2) +
      path('M' + (cx - 22) + ',' + cy + ' H' + (cx - 15) + ' M' + (cx + 15) + ',' + cy + ' H' + (cx + 22) +
        ' M' + cx + ',' + (cy - 22) + ' V' + (cy - 15) + ' M' + cx + ',' + (cy + 15) + ' V' + (cy + 22) +
        ' M' + (cx - 16) + ',' + (cy - 16) + ' L' + (cx - 11) + ',' + (cy - 11) +
        ' M' + (cx + 11) + ',' + (cy + 11) + ' L' + (cx + 16) + ',' + (cy + 16) +
        ' M' + (cx + 16) + ',' + (cy - 16) + ' L' + (cx + 11) + ',' + (cy - 11) +
        ' M' + (cx - 11) + ',' + (cy + 11) + ' L' + (cx - 16) + ',' + (cy + 16), SUN, 2.4);
  }

  /* Hộp ngăn tủ nâu */
  function drawerBox(x, y, w, hh) {
    return rect(x, y, w, hh, DFILL, DRAWER, 2.4, 8) +
      rect(x + w * 0.38, y + hh * 0.72, w * 0.24, 7, DRAWER, INK, 1, 3);
  }

  var NEED = 4;
  var GAMES = [
    {
      name: q('Dây thun xài được lâu hay mau?', 'Do rubber bands last longer or less?'),
      picks: [
        q('Ít hơn 24 tháng', 'Under 24 months'),
        q('Gần như vẫn thế', 'About the same'),
        q('Nhiều hơn 24 tháng', 'Over 24 months')
      ],
      cases: [
        {
          id: 'g1-0',
          btn: q('Dán nhãn giấy', 'Paper label'),
          prompt: q('Dán thêm một nhãn giấy mới lên ngoài bịch dây thun trong ngăn tủ.', 'Stick a new paper label onto the outside of the bag in the drawer.'),
          answer: 1,
          months: 24,
          why: q('Giả sử ~24 tháng: nhãn giấy bên ngoài không đổi độ nóng hay lượng oxygen.', 'Supposed ~24 months: a paper label changes neither warmth nor oxygen.'),
          draw: function (rev) {
            var s = drawerBox(30, 30, 174, 126) + bandNew(98, 92, 26) + rect(138, 66, 46, 28, '#ffffff', BLUE, 2, 4) +
              path('M146,76 H176 M146,84 H170', SLATE, 2);
            if (!rev) return s + rect(224, 42, 152, 102, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 104, '?', RED, 36);
            return s + rect(224, 42, 152, 102, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') +
              same(300, 86, '~24', GREEN, 30) + lab(300, 118, 'như cũ', 'same', GREEN);
          }
        },
        {
          id: 'g1-1',
          btn: q('Nóc tủ lạnh', 'Warm fridge top'),
          prompt: q('Đem bịch dây thun đặt lên nóc tủ lạnh ấm nóng hơn ngăn tủ.', 'Place the rubber-band bag on top of a warm refrigerator.'),
          answer: 0,
          months: 12,
          why: q('Giả sử ~12 tháng: hơi nóng làm cao su phản ứng với oxygen nhanh hơn.', 'Supposed ~12 months: warmth speeds up the reaction with oxygen.'),
          draw: function (rev) {
            var s = rect(30, 30, 174, 126, '#fff7ed', AMBER, 2, 10) +
              rect(48, 104, 138, 38, '#e2e8f0', LINE, 2, 4) + bandNew(117, 82, 24) +
              path('M76,56 Q82,44 76,36 M117,50 Q123,38 117,32 M158,56 Q164,44 158,36', RED, 2.4);
            if (!rev) return s + rect(224, 42, 152, 102, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 104, '?', RED, 36);
            return s + rect(224, 42, 152, 102, '#fef2f2', RED, 2.4, 12, ' class="found"') +
              same(300, 86, '~12', RED, 30) + lab(300, 118, 'mau hư', 'shorter', RED);
          }
        },
        {
          id: 'g1-2',
          btn: q('Bệ cửa có nắng', 'Sunny sill'),
          prompt: q('Để bịch dây thun ngoài bệ cửa sổ có nắng chiếu cả ngày.', 'Leave the bag on a sunlit windowsill all day long.'),
          answer: 0,
          months: 8,
          why: q('Giả sử ~8 tháng: ánh nắng chiếu liên tục làm cao su giòn và nứt rất nhanh.', 'Supposed ~8 months: steady sunlight makes rubber brittle much faster.'),
          draw: function (rev) {
            var s = rect(30, 30, 174, 126, '#fefce8', SUN, 2, 10) +
              sunRays(72, 62) + path('M94,76 L124,96 M86,88 L112,108', SUN, 2.4) + bandNew(144, 112, 24);
            if (!rev) return s + rect(224, 42, 152, 102, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 104, '?', RED, 36);
            return s + rect(224, 42, 152, 102, '#fef2f2', RED, 2.4, 12, ' class="found"') +
              same(300, 86, '~8', RED, 30) + lab(300, 118, 'mau hư', 'shorter', RED);
          }
        },
        {
          id: 'g1-3',
          btn: q('Phòng mát hơn', 'Cooler room'),
          prompt: q('Cất bịch dây thun trong ngăn tủ ở một căn phòng mát hơn hẳn.', 'Store the bag in a drawer inside a noticeably cooler room.'),
          answer: 2,
          months: 36,
          why: q('Giả sử ~36 tháng: nhiệt độ thấp hơn làm phản ứng oxi hoá đi chậm lại.', 'Supposed ~36 months: cooler air slows down the oxidation reaction.'),
          draw: function (rev) {
            var s = rect(30, 30, 174, 126, '#eff6ff', BLUE, 2, 10) +
              drawerBox(48, 56, 138, 84) + bandNew(117, 94, 24) +
              path('M64,44 V54 M59,49 H69 M170,44 V54 M165,49 H175', BLUE, 2);
            if (!rev) return s + rect(224, 42, 152, 102, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 104, '?', RED, 36);
            return s + rect(224, 42, 152, 102, '#eff6ff', BLUE, 2.4, 12, ' class="found"') +
              same(300, 86, '~36', BLUE, 30) + lab(300, 118, 'bền hơn', 'longer', BLUE);
          }
        },
        {
          id: 'g1-4',
          btn: q('Cao su bền hơn', 'Tougher rubber'),
          prompt: q('Đổi sang loại cao su khó phản ứng với oxygen hơn rồi để trong ngăn tủ.', 'Switch to a rubber that reacts less readily with oxygen in the drawer.'),
          answer: 2,
          months: 48,
          why: q('Giả sử ~48 tháng: cao su ít phản ứng với oxygen hơn nên giữ dẻo lâu hơn.', 'Supposed ~48 months: reacting less with oxygen keeps it stretchy longer.'),
          draw: function (rev) {
            var s = drawerBox(30, 30, 174, 126) + bandNew(98, 92, 26) + o2(160, 74) +
              path('M144,74 L132,66 M144,74 L132,82', BLUE, 2.2);
            if (!rev) return s + rect(224, 42, 152, 102, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 104, '?', RED, 36);
            return s + rect(224, 42, 152, 102, '#eff6ff', BLUE, 2.4, 12, ' class="found"') +
              same(300, 86, '~48', BLUE, 30) + lab(300, 118, 'bền hơn', 'longer', BLUE);
          }
        },
        {
          id: 'g1-5',
          btn: q('Đổi ngăn tủ', 'Lower drawer'),
          prompt: q('Dời bịch dây thun từ ngăn trên xuống ngăn dưới trong cùng cái tủ.', 'Move the bag from the top drawer to the bottom drawer of the same cabinet.'),
          answer: 1,
          months: 24,
          why: q('Giả sử ~24 tháng: hai ngăn cùng tối và cùng độ mát nên độ bền hầu như không đổi.', 'Supposed ~24 months: both drawers stay equally dark and cool.'),
          draw: function (rev) {
            var s = drawerBox(44, 28, 146, 56) + drawerBox(44, 96, 146, 56) +
              bandNew(117, 122, 18) + S.arrow(117, 62, 117, 94, BLUE, 3);
            if (!rev) return s + rect(224, 42, 152, 102, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 104, '?', RED, 36);
            return s + rect(224, 42, 152, 102, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') +
              same(300, 86, '~24', GREEN, 30) + lab(300, 118, 'như cũ', 'same', GREEN);
          }
        }
      ]
    },
    {
      name: q('Ai làm việc này?', 'Which one does this?'),
      picks: [
        q('A: oxygen', 'A: oxygen'),
        q('B: ánh nắng', 'B: sunlight'),
        q('C: mạch cao su', 'C: rubber chains')
      ],
      cases: [
        {
          id: 'g2-0',
          btn: q('Khí kết hợp', 'Air gas joins'),
          prompt: q('Khí trong không khí kết hợp với cao su tạo chất mới.', 'The gas in air that combines with rubber to form a new substance.'),
          answer: 0,
          why: q('Oxygen trong không khí kết hợp chậm với cao su tạo ra chất mới.', 'Oxygen from the air slowly combines with rubber to make a new substance.'),
          draw: function (rev) {
            var s = rect(30, 30, 174, 126, '#f8fafc', LINE, 2, 10) + bandNew(94, 96, 26) + o2(158, 72) + o2(166, 112);
            if (!rev) return s + rect(224, 42, 152, 102, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 104, '?', RED, 36);
            return s + rect(224, 42, 152, 102, '#fef2f2', RED, 2.4, 12, ' class="found"') + same(300, 84, 'A', RED, 32) + lab(300, 118, 'khí O₂', 'O₂ gas', RED);
          }
        },
        {
          id: 'g2-1',
          btn: q('Duỗi rồi cuộn', 'Stretch & coil'),
          prompt: q('Duỗi ra khi kéo và tự cuộn lại khi buông tay.', 'Straightens when pulled and coils back when let go.'),
          answer: 2,
          why: q('Các mạch cao su dài cuộn lộn xộn duỗi ra lúc kéo rồi cuộn lại khi buông.', 'Long tangled rubber chains straighten when stretched and coil back when released.'),
          draw: function (rev) {
            var s = rect(30, 30, 174, 126, '#f8fafc', LINE, 2, 10) + rubberChain(117, 74, false) +
              S.arrow(78, 120, 52, 120, BLUE, 3) + S.arrow(156, 120, 182, 120, BLUE, 3);
            if (!rev) return s + rect(224, 42, 152, 102, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 104, '?', RED, 36);
            return s + rect(224, 42, 152, 102, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') + same(300, 84, 'C', GREEN, 32) + lab(300, 118, 'cao su', 'chains', GREEN);
          }
        },
        {
          id: 'g2-2',
          btn: q('Bị cắt ngắn', 'Cut shorter'),
          prompt: q('Bị cắt ngắn dần hoặc dính cứng vô nhau khi dây hư.', 'Gets cut shorter or stuck stiffly together as the band ages.'),
          answer: 2,
          why: q('Chính các mạch cao su dài bị cắt ngắn dần làm dây hết co giãn và dễ đứt.', 'The long rubber chains get cut shorter, leaving the band brittle and weak.'),
          draw: function (rev) {
            var s = rect(30, 30, 174, 126, '#f8fafc', LINE, 2, 10) + rubberChain(117, 94, true);
            if (!rev) return s + rect(224, 42, 152, 102, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 104, '?', RED, 36);
            return s + rect(224, 42, 152, 102, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') + same(300, 84, 'C', GREEN, 32) + lab(300, 118, 'cao su', 'chains', GREEN);
          }
        },
        {
          id: 'g2-3',
          btn: q('Tới bệ cửa', 'Hits window'),
          prompt: q('Tới được bệ cửa sổ nhưng không vô được ngăn tủ đóng kín.', 'Reaches a windowsill yet cannot enter a closed wooden drawer.'),
          answer: 1,
          why: q('Ánh nắng chiếu thẳng tới bệ cửa sổ nhưng bị thành ngăn tủ chắn lại.', 'Sunlight shines onto the windowsill but is blocked by a closed drawer.'),
          draw: function (rev) {
            var s = rect(30, 30, 174, 126, '#fefce8', SUN, 2, 10) + sunRays(74, 62) + drawerBox(112, 90, 76, 52);
            if (!rev) return s + rect(224, 42, 152, 102, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 104, '?', RED, 36);
            return s + rect(224, 42, 152, 102, '#fefce8', AMBER, 2.4, 12, ' class="found"') + same(300, 84, 'B', AMBER, 32) + lab(300, 118, 'ánh nắng', 'sunlight', AMBER);
          }
        },
        {
          id: 'g2-4',
          btn: q('Đem năng lượng', 'Adds energy'),
          prompt: q('Đem thêm năng lượng làm phản ứng giữa cao su và không khí nhanh hơn.', 'Brings extra energy that speeds up the reaction between rubber and air.'),
          answer: 1,
          why: q('Ánh nắng đem thêm năng lượng khiến tốc độ phản ứng oxi hoá tăng lên.', 'Sunlight adds energy that speeds up the oxidation reaction.'),
          draw: function (rev) {
            var s = rect(30, 30, 174, 126, '#fefce8', SUN, 2, 10) + sunRays(117, 64) + bandOld(117, 120, 22);
            if (!rev) return s + rect(224, 42, 152, 102, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 104, '?', RED, 36);
            return s + rect(224, 42, 152, 102, '#fefce8', AMBER, 2.4, 12, ' class="found"') + same(300, 84, 'B', AMBER, 32) + lab(300, 118, 'ánh nắng', 'sunlight', AMBER);
          }
        },
        {
          id: 'g2-5',
          btn: q('Không thấy mắt', 'Invisible gas'),
          prompt: q('Chất tham gia phản ứng mà mắt không thấy, có sẵn quanh mình.', 'An invisible reactant already present all around us in everyday air.'),
          answer: 0,
          why: q('Oxygen là khí không màu có sẵn trong không khí quanh ta và tham gia phản ứng.', 'Oxygen is an invisible gas all around us in air that reacts with rubber.'),
          draw: function (rev) {
            var s = rect(30, 30, 174, 126, '#f8fafc', LINE, 2, 10) + o2(80, 68) + o2(150, 74) + o2(114, 118);
            if (!rev) return s + rect(224, 42, 152, 102, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 104, '?', RED, 36);
            return s + rect(224, 42, 152, 102, '#fef2f2', RED, 2.4, 12, ' class="found"') + same(300, 84, 'A', RED, 32) + lab(300, 118, 'khí O₂', 'O₂ gas', RED);
          }
        }
      ]
    }
  ];

  var MODEL = {
    NEED: NEED,
    GAMES: GAMES,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval,
      bandNew: bandNew, bandOld: bandOld, rubberChain: rubberChain,
      o2: o2, sunRays: sunRays, drawerBox: drawerBox
    }
  };

  function mount(host, ctx) {
    var h = KL.ui.h;
    var mode = 0, cur = [0, 0];
    var done = [{}, {}], lock = [{}, {}], rev = [{}, {}];
    var msg = q('Chọn một câu rồi đoán trước khi xem kết quả.', 'Pick a case, then guess before seeing the result.');
    var taskIds = ['c8dt-t1', 'c8dt-t2'];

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
  KL.registerWidget('c8-old-elastic/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

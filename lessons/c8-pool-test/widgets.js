/* Widget: c8-pool-test/lab — Phòng thử hai trò đoán trước:
 * 1. "Tới trưa chlorine còn bao nhiêu?" (6 ca × 3 lựa chọn, đúng 4/6 ngay lần đầu).
 * 2. "Chất nào làm việc này?" (6 ca × 3 lựa chọn, đúng 4/6 ngay lần đầu).
 * Số liệu hồ mẫu (sáng 2 mg/L, trưa 1,5 mg/L) là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg, NEED = 4;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg|L|giọt|lần|giờ|cm|câu|hồ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mg|L|drops?|times?|h|hours?|cm|cases?|pools?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  var INK = '#0f172a', BLUE = '#1d4ed8', POOL = '#bae6fd', POOLBD = '#0284c7',
    GREEN = '#15803d', CL = '#16a34a', BROWN = '#92400e', RED = '#dc2626',
    AMBER = '#d97706', PINK = '#f472b6', PURPLE = '#a855f7', SLATE = '#64748b',
    LINE = '#334155', CARD = '#f8fafc';

  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) +
      '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function rect(x, y, w, ht, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + ht + '" rx="' + (rx || 0) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') +
      (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }

  function poolBox(x, y, w, ht, opts) {
    opts = opts || {};
    var s = rect(x, y, w, ht, opts.fill || POOL, opts.stroke || POOLBD, 2, 10);
    var wy1 = y + Math.round(ht * 0.36), wy2 = y + Math.round(ht * 0.68);
    s += path('M' + (x + 14) + ',' + wy1 + ' Q' + (x + 32) + ',' + (wy1 - 5) + ' ' + (x + 50) + ',' + wy1 +
      ' Q' + (x + 68) + ',' + (wy1 + 5) + ' ' + (x + 86) + ',' + wy1, '#0284c7', 1.6);
    s += path('M' + (x + w - 88) + ',' + wy2 + ' Q' + (x + w - 70) + ',' + (wy2 - 5) + ' ' + (x + w - 52) + ',' + wy2 +
      ' Q' + (x + w - 34) + ',' + (wy2 + 5) + ' ' + (x + w - 16) + ',' + wy2, '#0284c7', 1.6);
    return s;
  }

  function clDots(pts) {
    return pts.map(function (p) { return dot(p[0], p[1], 4.2, CL, '#14532d', 1); }).join('');
  }
  function dirtDots(pts) {
    return pts.map(function (p) { return dot(p[0], p[1], 4.2, BROWN, '#451a03', 1); }).join('');
  }

  function testTube(x, y, w, ht, liquidFill) {
    var topH = Math.round(ht * 0.32);
    return rect(x, y, w, ht, '#ffffff', LINE, 1.8, 6) +
      rect(x + 2, y + topH, w - 4, ht - topH - 2, liquidFill || '#fbcfe8', null, 0, 4) +
      path('M' + (x - 3) + ',' + y + ' H' + (x + w + 3), LINE, 2.2);
  }

  function colorChart(x, y, cw, ch) {
    var cols = ['#fde047', '#fb923c', PINK, PURPLE];
    return cols.map(function (c, i) {
      return rect(x + i * (cw + 4), y, cw, ch, c, LINE, 1.3, 4);
    }).join('');
  }

  function redDrop(cx, cy) {
    return path('M' + cx + ',' + (cy - 10) + ' Q' + (cx + 8) + ',' + (cy + 1) + ' ' + cx + ',' + (cy + 8) +
      ' Q' + (cx - 8) + ',' + (cy + 1) + ' ' + cx + ',' + (cy - 10) + ' Z', '#991b1b', 1.4, RED);
  }

  function beforeInner(scene, capVi, capEn) {
    return '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 218, 152, CARD, LINE, 2, 10) + scene +
      rect(246, 30, 138, 120, CARD, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
      same(315, 104, '?', RED, 40) +
      lab(200, 196, capVi, capEn, BLUE);
  }

  function afterGame1Inner(scene, numVi, numEn, resColor, capVi, capEn) {
    return '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 218, 152, CARD, LINE, 2, 10) + scene +
      '<g class="found">' +
      rect(246, 30, 138, 120, '#ffffff', resColor, 2.4, 12) +
      lab(315, 76, numVi, numEn, resColor, 24) +
      lab(200, 196, capVi, capEn, resColor) +
      '</g>';
  }

  function afterGame2Inner(scene, letter, resColor, capVi, capEn) {
    return '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 218, 152, CARD, LINE, 2, 10) + scene +
      '<g class="found">' +
      rect(246, 30, 138, 120, '#ffffff', resColor, 2.4, 12) +
      same(315, 104, letter, resColor, 40) +
      lab(200, 196, capVi, capEn, resColor) +
      '</g>';
  }

  var g1Scenes = [
    poolBox(24, 34, 198, 112) +
      path('M30,90 H216', '#f97316', 3.5) +
      dot(62, 90, 6, '#facc15', AMBER, 1.4) + dot(112, 90, 6, '#ef4444', '#991b1b', 1.4) +
      dot(162, 90, 6, '#facc15', AMBER, 1.4) + clDots([[50, 58], [136, 60], [186, 122], [84, 122]]),
    poolBox(24, 34, 198, 112) +
      dirtDots([[56, 62], [82, 74], [110, 60], [138, 76], [166, 62], [188, 86], [70, 112], [122, 118], [168, 114]]) +
      clDots([[46, 126], [194, 54]]),
    poolBox(24, 62, 198, 92) +
      path('M28,32 H96 M86,26 L96,32 L86,38', SLATE, 2.2) +
      path('M118,36 Q132,26 144,36 Q132,46 118,36 Z', '#65a30d', 1.4, '#84cc16') +
      path('M164,44 Q176,34 188,44 Q176,54 164,44 Z', '#65a30d', 1.4, '#84cc16') +
      dirtDots([[58, 92], [94, 108], [134, 96], [170, 116], [194, 94]]) +
      clDots([[44, 130], [154, 132]]),
    poolBox(24, 34, 198, 112) +
      rect(88, 70, 70, 36, '#ffffff', RED, 2, 6) +
      path('M102,88 H144', RED, 3) +
      clDots([[44, 56], [72, 124], [174, 56], [194, 122], [122, 128], [122, 50]]),
    poolBox(24, 34, 198, 112) +
      clDots([[44, 54], [74, 64], [104, 52], [136, 66], [168, 54], [196, 66], [56, 118], [96, 124], [142, 118], [184, 124]]),
    poolBox(24, 30, 198, 78) +
      clDots([[54, 58], [124, 66], [186, 56], [92, 86]]) +
      rect(34, 122, 44, 24, '#e2e8f0', LINE, 1.6, 4) +
      path('M88,134 H134 M126,128 L134,134 L126,140', BLUE, 2.4) +
      rect(144, 122, 44, 24, '#e2e8f0', LINE, 1.6, 4)
  ];

  var g2Scenes = [
    testTube(38, 38, 34, 104, PINK) + colorChart(92, 74, 24, 36),
    rect(24, 34, 198, 112, POOL, POOLBD, 2, 10) +
      rect(36, 56, 62, 64, '#ffffff', PURPLE, 1.8, 6) + lab(67, 82, '8,2', '8.2', PURPLE, 22) +
      path('M104,88 H138 M130,82 L138,88 L130,94', BLUE, 2.6) +
      rect(144, 56, 62, 64, '#ffffff', GREEN, 1.8, 6) + lab(175, 82, '7,4', '7.4', GREEN, 22),
    rect(24, 34, 198, 112, POOL, POOLBD, 2, 10) +
      rect(36, 56, 62, 64, '#ffffff', AMBER, 1.8, 6) + lab(67, 82, '6,8', '6.8', AMBER, 22) +
      path('M104,88 H138 M130,82 L138,88 L130,94', BLUE, 2.6) +
      rect(144, 56, 62, 64, '#ffffff', GREEN, 1.8, 6) + lab(175, 82, '7,4', '7.4', GREEN, 22),
    poolBox(24, 34, 198, 112) +
      clDots([[58, 64], [108, 116], [166, 68], [186, 114]]) +
      dot(88, 78, 7, '#fef08a', BROWN, 1.6) + path('M82,72 L94,84 M94,72 L82,84', RED, 2) +
      dot(148, 102, 7, '#fef08a', BROWN, 1.6) + path('M142,96 L154,108 M154,96 L142,108', RED, 2),
    poolBox(24, 34, 198, 112) +
      clDots([[52, 66], [84, 112], [116, 72]]) +
      dirtDots([[144, 68], [172, 106], [192, 76], [156, 122]]) +
      path('M118,88 H140', LINE, 2),
    testTube(46, 58, 34, 92, '#fde047') + redDrop(63, 38) +
      poolBox(108, 58, 108, 92) +
      path('M146,84 L178,116 M178,84 L146,116', RED, 2.6)
  ];

  var OPTS_G1 = [
    q('Ít hơn 1,5 mg', 'Less than 1.5 mg'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 1,5 mg', 'More than 1.5 mg')
  ];
  var OPTS_G2 = [
    q('A · Thuốc thử màu', 'A · Colour indicator'),
    q('B · Chlorine', 'B · Chlorine'),
    q('C · Chất chỉnh pH', 'C · pH adjuster')
  ];

  var GAMES = [
    {
      id: 'noon',
      name: q('Tới trưa chlorine còn bao nhiêu?', 'How much chlorine stays by noon?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với hồ mẫu sáng 2 mg/L, trưa 1,5 mg/L. Con đoán lượng chlorine tới trưa.',
        'All cases are supposed, changing one thing from a model starting at 2 mg/L and reaching 1.5 mg/L by noon. Predict noon chlorine.'),
      task: 'c8hb-t1',
      opts: OPTS_G1,
      cases: [
        {
          id: 'n1', answer: 1,
          ask: q('Hồ mẫu sáng có 2 mg/L, trưa còn 1,5 mg/L. Đổi màu dây phao chia làn: trưa còn bao nhiêu?',
            'Sample pool starts at 2 mg/L and has 1.5 mg/L by noon. Change lane-rope colour: how much stays by noon?'),
          before: beforeInner(g1Scenes[0], 'đổi màu dây phao', 'new lane-rope colour'),
          after: afterGame1Inner(g1Scenes[0], '~1,5 mg', '~1.5 mg', BLUE, 'gần như vẫn thế', 'about the same'),
          why: q('Giả sử còn khoảng 1,5 mg/L: đổi màu dây phao không làm chlorine phản ứng thêm.',
            'Supposed ~1.5 mg/L: changing lane-rope colour does not use up chlorine.')
        },
        {
          id: 'n2', answer: 0,
          ask: q('Hồ mẫu sáng có 2 mg/L, trưa còn 1,5 mg/L. Hôm nay khách đông gấp 3: trưa còn bao nhiêu?',
            'Sample pool starts at 2 mg/L and has 1.5 mg/L by noon. Today 3x more swimmers come: how much stays?'),
          before: beforeInner(g1Scenes[1], 'khách đông gấp 3', '3x more swimmers'),
          after: afterGame1Inner(g1Scenes[1], '~0,9 mg', '~0.9 mg', RED, 'hao nhanh hơn nhiều', 'used up much faster'),
          why: q('Giả sử còn khoảng 0,9 mg/L: đông khách mang thêm mồ hôi và bụi làm chlorine hao nhanh.',
            'Supposed ~0.9 mg/L: more swimmers bring more sweat and dirt that use up chlorine.')
        },
        {
          id: 'n3', answer: 0,
          ask: q('Hồ mẫu sáng có 2 mg/L, trưa còn 1,5 mg/L. Gió thổi nhiều bụi và lá cây xuống hồ: trưa còn bao nhiêu?',
            'Sample pool starts at 2 mg/L and has 1.5 mg/L by noon. Wind blows dust and leaves in: how much stays?'),
          before: beforeInner(g1Scenes[2], 'nhiều bụi và lá rơi', 'dust and leaves fall'),
          after: afterGame1Inner(g1Scenes[2], '~1,1 mg', '~1.1 mg', RED, 'hao nhanh hơn mẫu', 'drops faster than model'),
          why: q('Giả sử còn khoảng 1,1 mg/L: chlorine phản ứng với bụi và lá nên giảm nhanh hơn.',
            'Supposed ~1.1 mg/L: chlorine reacts with dust and leaves and drops faster.')
        },
        {
          id: 'n4', answer: 2,
          ask: q('Hồ mẫu sáng có 2 mg/L, trưa còn 1,5 mg/L. Hôm nay hồ đóng cửa, không ai xuống: trưa còn bao nhiêu?',
            'Sample pool starts at 2 mg/L and has 1.5 mg/L by noon. Pool is closed with nobody in: how much stays?'),
          before: beforeInner(g1Scenes[3], 'không ai xuống hồ', 'nobody enters pool'),
          after: afterGame1Inner(g1Scenes[3], '~1,9 mg', '~1.9 mg', GREEN, 'hao ít hơn mẫu', 'less used than model'),
          why: q('Giả sử còn khoảng 1,9 mg/L: không có người xuống nên ít mồ hôi và bụi làm hao chlorine.',
            'Supposed ~1.9 mg/L: with nobody swimming, less sweat and dirt use up chlorine.')
        },
        {
          id: 'n5', answer: 2,
          ask: q('Hồ mẫu sáng có 2 mg/L, trưa còn 1,5 mg/L. Sáng đó nhân viên châm 2,5 mg/L: trưa còn bao nhiêu?',
            'Sample pool starts at 2 mg/L and has 1.5 mg/L by noon. Staff start at 2.5 mg/L: how much stays?'),
          before: beforeInner(g1Scenes[4], 'mức đầu 2,5 mg/L', 'starts at 2.5 mg/L'),
          after: afterGame1Inner(g1Scenes[4], '~2,0 mg', '~2.0 mg', GREEN, 'còn nhiều hơn mẫu', 'more left than model'),
          why: q('Giả sử còn khoảng 2,0 mg/L: lượng ban đầu cao hơn nên tới trưa vẫn còn nhiều hơn.',
            'Supposed ~2.0 mg/L: starting higher leaves more chlorine at noon.')
        },
        {
          id: 'n6', answer: 1,
          ask: q('Hồ mẫu sáng có 2 mg/L, trưa còn 1,5 mg/L. Dời hàng ghế nghỉ sang phía khác: trưa còn bao nhiêu?',
            'Sample pool starts at 2 mg/L and has 1.5 mg/L by noon. Move lounge chairs to another side: how much stays?'),
          before: beforeInner(g1Scenes[5], 'dời hàng ghế trên bờ', 'chairs moved on deck'),
          after: afterGame1Inner(g1Scenes[5], '~1,5 mg', '~1.5 mg', BLUE, 'gần như vẫn thế', 'about the same'),
          why: q('Giả sử còn khoảng 1,5 mg/L: dời ghế trên bờ không tác động tới nước trong hồ.',
            'Supposed ~1.5 mg/L: moving deck chairs does not change pool water.')
        }
      ]
    },
    {
      id: 'role',
      name: q('Chất nào làm việc này?', 'Which substance does this?'),
      rule: q('Đọc từng việc ở hồ bơi rồi chọn đúng chất A, B hoặc C đảm nhiệm việc đó.',
        'Read each pool-water job and choose substance A, B, or C.'),
      task: 'c8hb-t2',
      opts: OPTS_G2,
      cases: [
        {
          id: 'r1', answer: 0,
          ask: q('Chất nào đổi màu theo nước mẫu để chú quản lí so với bảng màu in sẵn?',
            'Which substance changes colour in the sample tube to match the printed chart?'),
          before: beforeInner(g2Scenes[0], 'đổi màu để so bảng', 'changes colour to match'),
          after: afterGame2Inner(g2Scenes[0], 'A', RED, 'A · Thuốc thử màu', 'A · Colour indicator'),
          why: q('Thuốc thử màu là chất chỉ thị, đổi màu theo nước mẫu để so với bảng.',
            'The colour indicator changes shade with the sample so staff can read the chart.')
        },
        {
          id: 'r2', answer: 2,
          ask: q('Chất nào được người có tay nghề châm đúng liều để kéo pH từ 8,2 về 7,4?',
            'Which substance do trained staff dose to lower pH from 8.2 down to 7.4?'),
          before: beforeInner(g2Scenes[1], 'kéo pH 8,2 về 7,4', 'lower pH 8.2 to 7.4'),
          after: afterGame2Inner(g2Scenes[1], 'C', BLUE, 'C · Chất chỉnh pH', 'C · pH adjuster'),
          why: q('Chất chỉnh pH có tính acid giúp kéo pH đang cao về mức thích hợp.',
            'An acidic pH adjuster brings high pH back down to the target range.')
        },
        {
          id: 'r3', answer: 2,
          ask: q('Chất nào được người có tay nghề châm đúng liều để nâng pH từ 6,8 lên 7,4?',
            'Which substance do trained staff dose to raise pH from 6.8 up to 7.4?'),
          before: beforeInner(g2Scenes[2], 'nâng pH 6,8 lên 7,4', 'raise pH 6.8 to 7.4'),
          after: afterGame2Inner(g2Scenes[2], 'C', BLUE, 'C · Chất chỉnh pH', 'C · pH adjuster'),
          why: q('Chất chỉnh pH có tính base giúp nâng pH đang thấp lên mức thích hợp.',
            'A basic pH adjuster raises low pH back into the target range.')
        },
        {
          id: 'r4', answer: 1,
          ask: q('Chất nào được pha lượng rất nhỏ trong nước hồ để diệt vi khuẩn?',
            'Which substance is mixed in tiny amounts into pool water to kill germs?'),
          before: beforeInner(g2Scenes[3], 'diệt vi khuẩn trong hồ', 'kills germs in water'),
          after: afterGame2Inner(g2Scenes[3], 'B', GREEN, 'B · Chất chlorine', 'B · Chlorine'),
          why: q('Chlorine là chất diệt khuẩn giúp giữ nước hồ bơi sạch vi khuẩn.',
            'Chlorine is the sanitizer that kills germs in swimming pool water.')
        },
        {
          id: 'r5', answer: 1,
          ask: q('Chất nào trong nước hồ hao dần trong ngày khi phản ứng với bụi và mồ hôi?',
            'Which substance in pool water gets used up during the day reacting with dust and sweat?'),
          before: beforeInner(g2Scenes[4], 'hao khi gặp bụi mồ hôi', 'used by dust and sweat'),
          after: afterGame2Inner(g2Scenes[4], 'B', GREEN, 'B · Chất chlorine', 'B · Chlorine'),
          why: q('Chlorine phản ứng với vi khuẩn, bụi và mồ hôi nên hao dần trong ngày.',
            'Chlorine reacts with germs, dust, and sweat so its level drops over the day.')
        },
        {
          id: 'r6', answer: 0,
          ask: q('Chất nào chỉ nhỏ vài giọt vô ống nước mẫu để đọc số đo, không đổ xuống hồ?',
            'Which substance is dripped only into the small sample tube, never poured into the pool?'),
          before: beforeInner(g2Scenes[5], 'chỉ nhỏ vô ống mẫu', 'drops in tube only'),
          after: afterGame2Inner(g2Scenes[5], 'A', RED, 'A · Thuốc thử màu', 'A · Colour indicator'),
          why: q('Thuốc thử màu chỉ nhỏ vô ống thử để so màu, không đổ xuống hồ bơi.',
            'Colour indicator goes only into the test tube for reading, never into the pool.')
        }
      ]
    }
  ];

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-pool-test-w', '.c8hb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8hb .wk-seg{flex-wrap:wrap}.c8hb .wk-seg button{min-height:46px;min-width:48px}.c8hb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8hb'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 236, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5],
      function (i) {
        var b = book[st.game], id = GAMES[st.game].cases[i].id;
        var m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
        var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
      },
      function (i) {
        var g = st.game, id = GAMES[g].cases[i].id;
        st.at[g] = i;
        st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
      }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2],
      function (i) {
        var s = st.shown[st.game];
        return { pressed: !!s && s.pick === i, label: GAMES[st.game].opts[i] };
      },
      function (i) {
        var g = st.game, c = now();
        if (st.shown[g]) { st.shown[g].late = true; return; }
        var right = i === c.answer;
        st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
        if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
      }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Khớp rồi. ', 'Match. ') : q('Chưa khớp. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      var c = now();
      pic.setAttribute('viewBox', '0 0 400 236');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = st.shown[st.game] ? c.after : c.before;
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot,
      poolBox: poolBox, clDots: clDots, dirtDots: dirtDots,
      testTube: testTube, colorChart: colorChart, redDrop: redDrop
    }
  };
  KL.registerWidget('c8-pool-test/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

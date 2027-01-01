/* Widget: b8-sun-skink/lab — Hai trò đoán trước về con rắn mối phơi nắng:
 * 1) "Gặp rắn mối nhiều hay ít?" (6 ca giả sử đổi một yếu tố so với khu vườn ~6 con/sáng)
 * 2) "Dấu này nói gì?" (6 dấu hiệu đời thực về tập tính nhiệt và sinh thái của rắn mối)
 * Tất cả hình đều dùng KL.svg (SVG tự vẽ, cỡ chữ >= 22). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    SUN = '#f59e0b', BRICK = '#fed7aa', BRICK_ST = '#c2410c',
    LEAF = '#86efac', LEAF_ST = '#15803d', SKIN = '#a16207', SKIN_LT = '#ca8a04',
    SHADE = '#cbd5e1', SOIL = '#d6d3d1';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|°C|con|câu|lần|giờ|chỗ|sáng|ngày|phút)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m|cm|°C|skinks?|cases?|times?|hours?|spots?|mornings?|days?|min)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  function path(d, stroke, w, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) +
      '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, ht, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + ht +
      '" rx="' + (rx || 0) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
  }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }

  /* Simple stylized sun skink: smooth bronze body, 4 short legs, long tapering tail, eye */
  function skink(cx, cy, scale, facingLeft) {
    var k = scale || 1, dir = facingLeft ? -1 : 1;
    var s = '';
    /* Tail */
    s += path('M' + (cx - dir * 18 * k) + ',' + cy +
      ' Q' + (cx - dir * 42 * k) + ',' + (cy - 6 * k) + ' ' + (cx - dir * 60 * k) + ',' + (cy + 3 * k),
      SKIN, 4.5 * k);
    /* 4 legs */
    s += path('M' + (cx + dir * 10 * k) + ',' + (cy + 4 * k) + ' L' + (cx + dir * 15 * k) + ',' + (cy + 13 * k), SKIN, 2.6 * k) +
      path('M' + (cx + dir * 6 * k) + ',' + (cy + 5 * k) + ' L' + (cx + dir * 2 * k) + ',' + (cy + 13 * k), SKIN, 2.6 * k) +
      path('M' + (cx - dir * 12 * k) + ',' + (cy + 4 * k) + ' L' + (cx - dir * 8 * k) + ',' + (cy + 13 * k), SKIN, 2.6 * k) +
      path('M' + (cx - dir * 16 * k) + ',' + (cy + 4 * k) + ' L' + (cx - dir * 22 * k) + ',' + (cy + 12 * k), SKIN, 2.6 * k);
    /* Body + bronze stripe */
    s += oval(cx, cy, 22 * k, 7.5 * k, SKIN_LT, SKIN, 1.8) +
      path('M' + (cx - dir * 16 * k) + ',' + (cy - 2 * k) + ' H' + (cx + dir * 16 * k), '#fef08a', 2 * k);
    /* Head + eye */
    s += oval(cx + dir * 23 * k, cy - 1 * k, 9 * k, 5.5 * k, SKIN_LT, SKIN, 1.6) +
      dot(cx + dir * 26 * k, cy - 2.5 * k, 1.8 * k, INK);
    return s;
  }

  /* Sun with rays */
  function sun(cx, cy, r) {
    var s = dot(cx, cy, r, '#fde047', SUN);
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += path('M' + (cx + Math.cos(a) * (r + 4)).toFixed(1) + ',' + (cy + Math.sin(a) * (r + 4)).toFixed(1) +
        ' L' + (cx + Math.cos(a) * (r + 11)).toFixed(1) + ',' + (cy + Math.sin(a) * (r + 11)).toFixed(1), SUN, 2.2);
    }
    return s;
  }

  /* Brick pile */
  function brickPile(x, y) {
    return rect(x, y + 18, 44, 18, BRICK, BRICK_ST, 1.6, 2) +
      rect(x + 48, y + 18, 44, 18, BRICK, BRICK_ST, 1.6, 2) +
      rect(x + 22, y, 44, 18, BRICK, BRICK_ST, 1.6, 2);
  }

  /* Garden ground strip */
  function gardenBg() {
    return rect(14, 16, 372, 174, '#f8fafc', LINE, 2, 10) +
      rect(16, 134, 368, 54, '#ecfdf5', null, 0, 0) +
      path('M16,134 H384', LEAF_ST, 2);
  }

  /* Game 1 pictures: BEFORE guess shows only the change; AFTER guess shows skink count */
  function g1Pic(ci, revealed) {
    var s = gardenBg() + sun(56, 48, 14);
    if (!revealed) {
      if (ci === 0) {
        /* More crickets & grasshoppers */
        s += brickPile(40, 114) +
          oval(210, 136, 9, 4, GREEN, INK, 1.4) + path('M216,132 L224,124 M206,136 L198,144', GREEN, 1.6) +
          oval(270, 144, 9, 4, GREEN, INK, 1.4) + path('M276,140 L284,132 M266,144 L258,152', GREEN, 1.6) +
          oval(324, 132, 9, 4, GREEN, INK, 1.4) + path('M330,128 L338,120 M320,132 L312,140', GREEN, 1.6) +
          lab(200, 226, 'thêm nhiều dế và cào cào', 'more crickets & hoppers', GREEN);
      } else if (ci === 1) {
        /* More roaming cats */
        s += brickPile(40, 114) +
          oval(236, 136, 22, 12, '#94a3b8', INK, 1.6) + dot(260, 124, 10, '#94a3b8', INK) +
          path('M254,116 L252,106 L260,114 M262,114 L268,106 L268,116', INK, 1.6, '#94a3b8') +
          oval(322, 142, 20, 11, '#cbd5e1', INK, 1.6) + dot(344, 130, 9, '#cbd5e1', INK) +
          lab(200, 226, 'thêm mèo hoang rình vườn', 'more roaming cats', RED);
      } else if (ci === 2) {
        /* Brick piles & leaves cleared away */
        s += rect(70, 126, 260, 16, SOIL, SLATE, 1.4, 3) +
          path('M186,62 L214,90 M214,62 L186,90', RED, 4) +
          lab(200, 226, 'dọn sạch gạch và lá khô', 'bricks & leaves cleared', RED);
      } else if (ci === 3) {
        /* Garden gate repainted */
        s += brickPile(44, 114) +
          rect(256, 62, 82, 74, '#dbeafe', BLUE, 2.2, 4) +
          path('M276,62 V136 M298,62 V136 M320,62 V136', BLUE, 2) +
          lab(200, 226, 'sơn lại cổng màu mới', 'garden gate repainted', BLUE);
      } else if (ci === 4) {
        /* Notebook switched */
        s += brickPile(44, 114) +
          rect(258, 66, 68, 56, '#fef3c7', AMBER, 2, 5) +
          path('M272,82 H314 M272,96 H314 M272,110 H302', AMBER, 2) +
          lab(200, 226, 'đổi sổ ghi chép màu khác', 'switched notebook colour', AMBER);
      } else {
        /* More stone piles with crevices */
        s += brickPile(46, 114) + brickPile(164, 114) + brickPile(278, 114) +
          lab(200, 226, 'xếp thêm đá gạch có kẽ', 'more stone piles added', GREEN);
      }
      return S.card(s, 260);
    }
    /* Revealed results (class="found") */
    var out = '<g class="found">';
    if (ci === 0) {
      out += brickPile(34, 114) + skink(184, 112, 0.72) + skink(266, 126, 0.72) + skink(330, 112, 0.72) +
        lab(200, 226, 'nhiều hơn 6 con (~9 con)', 'more than 6 (~9 skinks)', GREEN);
    } else if (ci === 1) {
      out += brickPile(40, 114) + skink(220, 124, 0.72) +
        lab(200, 226, 'ít hơn 6 con (~2 con)', 'fewer than 6 (~2 skinks)', RED);
    } else if (ci === 2) {
      out += rect(70, 126, 260, 16, SOIL, SLATE, 1.4, 3) + skink(210, 120, 0.68) +
        lab(200, 226, 'ít hơn 6 con (~1 con)', 'fewer than 6 (~1 skink)', RED);
    } else if (ci === 3) {
      out += brickPile(44, 114) + skink(194, 118, 0.72) + skink(296, 118, 0.72) +
        lab(200, 226, 'vẫn quanh 6 con mỗi sáng', 'still ~6 each morning', BLUE);
    } else if (ci === 4) {
      out += brickPile(44, 114) + skink(194, 118, 0.72) + skink(296, 118, 0.72) +
        lab(200, 226, 'vẫn quanh 6 con mỗi sáng', 'still ~6 each morning', BLUE);
    } else {
      out += brickPile(46, 114) + brickPile(262, 114) + skink(108, 108, 0.72) + skink(210, 124, 0.72) + skink(318, 108, 0.72) +
        lab(200, 226, 'nhiều hơn 6 con (~9 con)', 'more than 6 (~9 skinks)', GREEN);
    }
    out += '</g>';
    return S.card(s + out, 260);
  }

  /* Game 2 pictures: field clues */
  function g2Pic(ci, revealed) {
    var s = rect(14, 16, 372, 174, '#f8fafc', LINE, 2, 10);
    if (ci === 0) {
      /* Flattens on sunny brick in early morning */
      s += sun(76, 54, 16) +
        S.arrow(102, 72, 168, 116, SUN, 3.5) +
        rect(112, 132, 176, 36, BRICK, BRICK_ST, 2, 4) +
        skink(204, 124, 1.0);
    } else if (ci === 1) {
      /* Hides under leaves at hot noon */
      s += sun(200, 42, 16) +
        rect(110, 96, 180, 74, SHADE, SLATE, 1.5, 8) +
        oval(162, 92, 54, 20, LEAF, LEAF_ST, 1.8) +
        oval(240, 92, 54, 20, LEAF, LEAF_ST, 1.8) +
        skink(206, 146, 0.9);
    } else if (ci === 2) {
      /* Night body temp matches brick */
      s += rect(16, 18, 368, 170, '#1e293b', null, 0, 8) +
        dot(334, 48, 14, '#fef08a') +
        rect(110, 128, 180, 36, '#475569', '#94a3b8', 1.8, 4) +
        skink(204, 120, 0.95);
    } else if (ci === 3) {
      /* Has 4 legs and blinks eyelids */
      s += rect(16, 130, 368, 58, '#ecfdf5', null, 0, 0) +
        skink(202, 112, 1.35) +
        dot(237, 108, 6, '#ffffff', BLUE);
    } else if (ci === 4) {
      /* Diet: crickets, spiders, larvae */
      s += rect(16, 132, 368, 56, '#ecfdf5', null, 0, 0) +
        skink(134, 124, 0.95) +
        oval(252, 124, 11, 5, GREEN, INK, 1.5) +
        dot(304, 124, 7, '#475569', INK) +
        path('M294,118 L314,130 M294,130 L314,118', INK, 1.5) +
        oval(346, 124, 10, 4, AMBER, INK, 1.5);
    } else {
      /* Mountain above 500 m, no skinks */
      s += path('M40,174 L170,46 L300,174 Z', SLATE, 2.2, '#e2e8f0') +
        path('M138,78 L170,46 L202,78 Z', '#93c5fd', 1.6, '#dbeafe') +
        path('M44,120 H356', BLUE, 2, 'none', ' stroke-dasharray="6 4"') +
        lab(314, 112, '500 m', '500 m', BLUE, 22);
    }
    var cap = revealed
      ? '<g class="found">' + lab(200, 226,
        ['làm ấm thân thể', 'tránh bị quá nóng', 'thân nhiệt theo môi trường', 'là thằn lằn, không phải rắn', 'ăn động vật nhỏ', 'trên cao mùa đông lạnh'][ci],
        ['warming its body up', 'avoiding overheating', 'body tracks surroundings', 'lizard, not a snake', 'eats small animals', 'too cold up high'][ci],
        GREEN) + '</g>'
      : lab(200, 226, 'dấu này cho biết gì?', 'what does this clue say?', BLUE);
    return S.card(s + cap, 260);
  }

  var GAMES = [
    {
      name: q('Gặp rắn mối nhiều hay ít?', 'More or fewer sun skinks?'),
      picks: [
        q('Ít hơn 6 con', 'Fewer than 6'),
        q('Gần như vẫn thế', 'Almost the same'),
        q('Nhiều hơn 6 con', 'More than 6')
      ],
      cases: [
        { id: 'c0', answer: 2,
          ask: q('Giả sử vườn thường gặp 6 con mỗi sáng. Bụi cỏ có thêm nhiều dế và cào cào thì số con gặp ra sao?', 'Suppose a garden averages 6 skinks a morning. More crickets and hoppers appear: what happens?'),
          why: q('Giả sử số con tăng lên quanh 9 con: thêm thức ăn giúp quần thể rắn mối sống đông hơn.', 'Suppose it rises to ~9: more prey supports more sun skinks in the garden.') },
        { id: 'c1', answer: 0,
          ask: q('Giả sử vườn thường gặp 6 con mỗi sáng. Khu vườn xuất hiện thêm nhiều mèo hoang rình mồi thì sao?', 'Suppose a garden averages 6 skinks a morning. More roaming cats hunt there: what happens?'),
          why: q('Giả sử số con giảm còn quanh 2 con: mèo là nhân tố hữu sinh săn bắt làm giảm rắn mối.', 'Suppose it drops to ~2: cats are predators that reduce sun skink numbers.') },
        { id: 'c2', answer: 0,
          ask: q('Giả sử vườn thường gặp 6 con mỗi sáng. Người ta dọn sạch hết đống gạch và lá khô thì sao?', 'Suppose a garden averages 6 skinks a morning. All brick piles and dry leaves are cleared: what happens?'),
          why: q('Giả sử chỉ còn quanh 1 con: mất kẽ gạch và lá khô, rắn mối không còn chỗ trú ẩn và tránh nóng.', 'Suppose only ~1 stays: without brick crevices or leaves, skinks lose shelter and shade.') },
        { id: 'c3', answer: 1,
          ask: q('Giả sử vườn thường gặp 6 con mỗi sáng. Nhà chủ sơn lại cổng vườn sang màu xanh mới thì sao?', 'Suppose a garden averages 6 skinks a morning. The owner repaints the garden gate blue: what happens?'),
          why: q('Giả sử vẫn quanh 6 con: màu sơn cổng không đổi nắng, thức ăn hay chỗ trú của rắn mối.', 'Suppose it stays ~6: gate paint does not change sun, prey, or shelter for skinks.') },
        { id: 'c4', answer: 1,
          ask: q('Giả sử vườn thường gặp 6 con mỗi sáng. Người đếm đổi sang cuốn sổ ghi chép bìa màu vàng thì sao?', 'Suppose a garden averages 6 skinks a morning. The observer switches to a yellow notebook: what happens?'),
          why: q('Giả sử vẫn quanh 6 con: màu bìa sổ ghi chép không tác động gì tới môi trường sống của rắn mối.', 'Suppose it stays ~6: notebook cover colour does not affect the skinks or their habitat.') },
        { id: 'c5', answer: 2,
          ask: q('Giả sử vườn thường gặp 6 con mỗi sáng. Chủ vườn xếp thêm nhiều đống đá có kẽ thoáng mát thì sao?', 'Suppose a garden averages 6 skinks a morning. More stone piles with cool crevices are added: what happens?'),
          why: q('Giả sử tăng lên quanh 9 con: thêm chỗ trú và mặt đá đón nắng giúp nhiều rắn mối tụ lại.', 'Suppose it rises to ~9: extra crevices and sunny stones give skinks more shelter and basking spots.') }
      ],
      pic: g1Pic
    },
    {
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      picks: [q('A', 'A'), q('B', 'B'), q('C', 'C')],
      cases: [
        { id: 'd0', answer: 0,
          ask: q('Sáng sớm, rắn mối nằm dẹt sát trên mặt gạch có nắng chiếu.', 'Early in the morning, a sun skink flattens out on a sunny brick.'),
          choices: [
            q('Nó đang nhận nhiệt từ nắng và gạch ấm để làm nóng thân', 'It absorbs heat from sun and warm brick to warm up'),
            q('Nó đang ngủ say nên không nghe thấy tiếng động', 'It is fast asleep and cannot hear any sounds'),
            q('Nó đang chờ mặt gạch nứt ra để đào hang', 'It is waiting for the brick to crack open')
          ],
          why: q('Nằm dẹt trên mặt gạch nắng giúp thân nhận nhiệt nhanh sau một đêm lạnh.', 'Flattening on sunny brick lets the body absorb heat quickly after a cool night.') },
        { id: 'd1', answer: 2,
          ask: q('Trưa nắng gắt, rắn mối chui sâu dưới lớp lá rụng mát.', 'At hot midday, the sun skink slips under cool fallen leaves.'),
          choices: [
            q('Nó chui xuống lá vì sợ ánh sáng làm đổi màu vảy', 'It hides because sunlight changes its scale colour'),
            q('Nó đang đi tìm nước mưa đọng dưới lớp lá khô', 'It is searching for rainwater trapped under dry leaves'),
            q('Nó tránh nắng gắt để thân nhiệt không vượt giới hạn chịu đựng', 'It avoids midday heat so its body stays within safe limits')
          ],
          why: q('Nhiệt độ quá cao vượt giới hạn sinh thái gây hại nên rắn mối phải tìm bóng râm.', 'Excess heat passes its safe thermal limit, so the skink retreats into shade.') },
        { id: 'd2', answer: 2,
          ask: q('Đo vào ban đêm thấy thân nhiệt rắn mối gần bằng nhiệt độ viên gạch xung quanh.', 'At night, a sun skink body temperature nearly matches the surrounding brick.'),
          choices: [
            q('Rắn mối chỉ giữ ấm được khi chạy thật nhanh', 'Sun skinks can only stay warm while sprinting fast'),
            q('Viên gạch tự truyền nhiệt ấm suốt cả đêm', 'Bricks keep generating warmth all night long'),
            q('Thân nhiệt rắn mối thay đổi theo nhiệt độ môi trường', 'Its body temperature changes with the surroundings')
          ],
          why: q('Rắn mối là động vật biến nhiệt nên không tự giữ thân nhiệt ổn định như chim hay thú.', 'Sun skinks are ectotherms, so they cannot hold a steady body temperature like birds or mammals.') },
        { id: 'd3', answer: 1,
          ask: q('Nhìn gần thấy rắn mối có bốn chân nhỏ và mí mắt chớp được.', 'Up close, a sun skink has four small legs and blinking eyelids.'),
          choices: [
            q('Nó là rắn non chưa kịp rụng chân', 'It is a young snake that has not lost its legs'),
            q('Nó thuộc nhóm thằn lằn, không phải rắn', 'It belongs to the lizard group, not snakes'),
            q('Nó là loài ếch sống trên cạn quanh đống gạch', 'It is a land frog living around brick piles')
          ],
          why: q('Bốn chân và mí mắt chớp được là dấu hiệu rõ ràng cho thấy rắn mối là thằn lằn, không phải rắn.', 'Four legs and movable eyelids clearly show the sun skink is a lizard, not a snake.') },
        { id: 'd4', answer: 1,
          ask: q('Kiểm tra thức ăn của rắn mối thấy có dế, nhện và sâu nhỏ.', 'Checking sun skink diet shows crickets, spiders, and small larvae.'),
          choices: [
            q('Nó chỉ ăn lá non và hạt cỏ trong vườn', 'It eats only young leaves and grass seeds'),
            q('Nó là động vật ăn thịt nhỏ trong chuỗi thức ăn vườn', 'It is a small predator in the garden food chain'),
            q('Nó chỉ sống nhờ nước sương đọng trên lá', 'It lives on morning dew drops alone')
          ],
          why: q('Rắn mối săn côn trùng và nhện nhỏ nên góp phần giữ cân bằng chuỗi thức ăn trong vườn.', 'By hunting insects and small spiders, sun skinks play a predator role in the garden food chain.') },
        { id: 'd5', answer: 0,
          ask: q('Khảo sát ở Đài Loan không gặp rắn mối ở vùng núi cao trên 500 m.', 'A survey in Taiwan never found sun skinks above 500 m elevation.'),
          choices: [
            q('Vùng cao có mùa đông quá lạnh vượt giới hạn chịu đựng của nó', 'High elevations have winters too cold for its thermal limit'),
            q('Trên 500 m không còn viên gạch hay hòn đá nào', 'There are no bricks or stones above 500 m'),
            q('Trên 500 m không có mặt trời chiếu vào buổi sáng', 'Morning sunlight never reaches above 500 m')
          ],
          why: q('Ở độ cao trên 500 m, nhiệt độ mùa đông xuống quá thấp khiến rắn mối không duy trì được quần thể.', 'Above 500 m, cold winters drop below its tolerance limit so populations cannot persist.') }
      ],
      pic: g2Pic
    }
  ];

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

  var NEED = 4, TASKS = ['b8rm-t1', 'b8rm-t2'];
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-sun-skink-w', '.b8rm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8rm .wk-seg{flex-wrap:wrap}.b8rm .wk-seg button{min-height:46px;min-width:48px}.b8rm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8rm'), redraw = [];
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

    var pic = KL.svg.create(400, 260, {
      alt: q('Hình minh hoạ khu vườn giả sử hoặc dấu hiệu tập tính của rắn mối. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed garden or sun skink behaviour clue picture for the chosen case. Result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game], c = now(), g = GAMES[st.game];
      return { pressed: !!s && s.pick === i, label: c.choices ? c.choices[i] : g.picks[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(TASKS[g]);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(now().ask));
      var raw = GAMES[st.game].pic(st.at[st.game], !!st.shown[st.game]);
      var inner = raw.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
      pic.innerHTML = inner;
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, oval: oval, skink: skink, sun: sun, brickPile: brickPile }
  };
  KL.registerWidget('b8-sun-skink/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

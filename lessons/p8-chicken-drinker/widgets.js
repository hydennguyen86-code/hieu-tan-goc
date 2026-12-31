/* Interactive lab widget for p8-chicken-drinker (Bình nước gà úp ngược) */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', DARK_PAN = '#475569',
    WATER = '#93c5fd', WATER_STROKE = '#2563eb', AMBER = '#d97706', CHICK = '#c27803',
    CHICK_DARK = '#92400e', GREEN = '#15803d', SOFT_BG = '#f8fafc', WHITE = '#ffffff';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|lít|con|cm|m|phút|ngày)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|L|hens?|cm|m|min|days?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  var D = {
    rect: function (x, y, w, h, fill, stroke, sw, r) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
        (r ? ' rx="' + r + '"' : '') + ' fill="' + fill + '"' +
        (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
    },
    dot: function (cx, cy, r, fill, stroke, sw) {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
        (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
    },
    path: function (d, stroke, sw, extra) {
      return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
    },
    /* Upturned transparent-style jug (bottom at top) sitting in a shallow dark-gray pan */
    drinker: function (cx, panY, opts) {
      opts = opts || {};
      var jugW = opts.jugW || 56, jugH = opts.jugH || 78;
      var fillFrac = opts.fillFrac != null ? opts.fillFrac : 0.72;
      var panW = opts.panW || 110, panH = 20;
      var waterPanH = opts.panEmpty ? 0 : (opts.panHigh ? 17 : 12);
      var jugFill = opts.jugFill || WHITE;
      var jugStroke = opts.jugStroke || SLATE;
      var x0 = cx - jugW / 2, yTop = panY - jugH + 8;
      var waterH = Math.round((jugH - 12) * fillFrac);
      var waterY = panY + 4 - waterH;
      var s = '';
      /* Optional tilt group */
      if (opts.tilt) s += '<g transform="rotate(' + opts.tilt + ' ' + cx + ' ' + panY + ')">';
      /* Jug body (inverted: flat bottom on top, narrow neck at bottom) */
      s += D.rect(x0, yTop, jugW, jugH - 10, jugFill, jugStroke, 2, 8);
      /* Water inside jug */
      if (waterH > 2) {
        s += D.rect(x0 + 2, waterY, jugW - 4, waterH - 2, WATER, 'none', 0, 3);
      }
      /* Neck submerged in pan */
      s += D.rect(cx - 12, panY - 6, 24, 16, waterH > 2 ? WATER : jugFill, jugStroke, 1.8, 3);
      /* Small black hole near mouth */
      var holeY = opts.holeY != null ? opts.holeY : (panY + 4);
      s += D.dot(cx + 12, holeY, 3.5, INK, WHITE, 1);
      /* Bubbles rising inside jug */
      if (opts.bubbles) {
        s += D.dot(cx + 4, panY - 16, 4.5, WHITE, SLATE, 1.4) +
          D.dot(cx - 3, panY - 32, 5.5, WHITE, SLATE, 1.4) +
          D.dot(cx + 2, panY - 50, 4, WHITE, SLATE, 1.4);
      }
      /* Shallow dark-gray pan */
      s += D.rect(cx - panW / 2, panY, panW, panH, DARK_PAN, INK, 1.6, 5);
      /* Water in pan */
      if (waterPanH > 0) {
        s += D.rect(cx - panW / 2 + 4, panY + panH - waterPanH - 2, panW - 8, waterPanH, WATER, WATER_STROKE, 1.2, 3);
      }
      /* Optional green algae rim */
      if (opts.algae) {
        s += D.rect(cx - panW / 2 + 4, panY + 3, panW - 8, 5, '#4ade80', GREEN, 1, 2);
      }
      /* Optional air-pressure orange arrows pushing down on pan water */
      if (opts.airArrows) {
        s += KL.svg.arrow(cx - panW / 2 + 16, panY - 26, cx - panW / 2 + 16, panY - 2, AMBER, 2.8) +
          KL.svg.arrow(cx + panW / 2 - 16, panY - 26, cx + panW / 2 - 16, panY - 2, AMBER, 2.8);
      }
      if (opts.tilt) s += '</g>';
      return s;
    },
    /* Simple golden-brown chicken silhouette */
    hen: function (cx, cy, scale, tiltHead) {
      var sc = scale || 1;
      var s = '<g transform="translate(' + cx + ',' + cy + ') scale(' + sc + ')">' +
        '<ellipse cx="0" cy="0" rx="14" ry="10" fill="' + CHICK + '" stroke="' + CHICK_DARK + '" stroke-width="1.4"/>' +
        '<circle cx="12" cy="' + (tiltHead ? '-12' : '-7') + '" r="6" fill="' + CHICK + '" stroke="' + CHICK_DARK + '" stroke-width="1.4"/>' +
        '<polygon points="' + (tiltHead ? '17,-15 23,-17 17,-11' : '17,-8 23,-6 17,-4') + '" fill="#f59e0b" stroke="' + CHICK_DARK + '" stroke-width="1"/>' +
        '<path d="M-4,10 L-6,17 M4,10 L6,17" stroke="' + CHICK_DARK + '" stroke-width="1.6"/>' +
        '</g>';
      return s;
    }
  };

  var OPTS_G1 = [
    q('Vơi nhiều hơn', 'Drops more'),
    q('Gần như vẫn thế', 'About the same'),
    q('Vơi ít hơn', 'Drops less')
  ];

  var GAMES = [
    {
      id: 'drop',
      name: q('Một ngày bình vơi nhiều hơn hay ít hơn?', 'Does the jug drop more or less in a day?'),
      rule: q('Sân mẫu giả sử: 10 con gà, trời 28 °C, bình 18 lít kín, một ngày vơi 5 lít. Đoán xem mỗi thay đổi làm bình vơi thế nào.',
        'Supposed yard: 10 hens, 28 °C weather, sealed 18 L jug, drops 5 L per day. Predict how each change affects daily drop.'),
      cases: [
        {
          id: 'paint',
          label: q('Sơn vỏ bình xanh', 'Paint jug blue'),
          prompt: q('Sơn vỏ bình từ trắng sang xanh rồi để nguyên trong bóng mát. Một ngày bình vơi ra sao?',
            'Paint the jug blue instead of white and keep it in the shade. How does the daily drop change?'),
          opts: OPTS_G1,
          answer: 1,
          why: q('Giả sử vẫn vơi khoảng 5 lít: màu sơn trong bóng mát không đổi lượng nước gà cần uống.',
            'Supposed ~5 L drop: jug color in the shade does not change how much hens drink.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.drinker(118, 126, { jugH: 60, fillFrac: 0.72, jugFill: WHITE }) +
              KL.svg.arrow(182, 100, 218, 100, SLATE, 2.8) +
              D.drinker(282, 126, { jugH: 60, fillFrac: 0.72, jugFill: '#dbeafe', jugStroke: '#1d4ed8' }) +
              KL.svg.t(118, 26, 'Vỏ trắng', 'White jug', { size: 22, weight: 700, fill: INK }) +
              KL.svg.t(282, 26, 'Vỏ xanh', 'Blue jug', { size: 22, weight: 700, fill: '#1d4ed8' });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="1">' +
                D.rect(128, 150, 144, 54, '#e2e8f0', SLATE, 1.5, 8) +
                KL.svg.t(200, 174, '~5 lít', '~5 L', { size: 22, weight: 800, fill: INK }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'fewer',
          label: q('Còn 6 con gà', 'Only 6 hens'),
          prompt: q('Bán bớt gà, trong sân chỉ còn 6 con thay vì 10 con. Một ngày bình vơi ra sao?',
            'Some hens are sold, leaving 6 instead of 10 in the yard. How does the daily drop change?'),
          opts: OPTS_G1,
          answer: 2,
          why: q('Giả sử vơi còn khoảng 3 lít: ít gà uống hơn nên lượng nước rút trong ngày giảm.',
            'Supposed ~3 L drop: fewer hens drink less water over the day.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.drinker(116, 122, { fillFrac: revealed ? 0.84 : 0.72 }) +
              D.hen(230, 82, 0.9) + D.hen(286, 82, 0.9) + D.hen(342, 82, 0.9) +
              D.hen(230, 126, 0.9) + D.hen(286, 126, 0.9) + D.hen(342, 126, 0.9) +
              KL.svg.t(286, 36, 'Còn 6 con', '6 hens left', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="2">' +
                D.rect(128, 150, 144, 54, '#dcfce7', GREEN, 1.5, 8) +
                KL.svg.t(200, 174, '~3 lít', '~3 L', { size: 22, weight: 800, fill: GREEN }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'cool',
          label: q('Trời mát 20 °C', 'Cool 20 °C'),
          prompt: q('Trời chuyển mát, nhiệt độ hạ xuống 20 °C thay vì 28 °C. Một ngày bình vơi ra sao?',
            'Weather cools down to 20 °C instead of 28 °C. How does the daily drop change?'),
          opts: OPTS_G1,
          answer: 2,
          why: q('Giả sử vơi còn khoảng 4 lít: trời mát gà đỡ khát nên uống ít nước hơn.',
            'Supposed ~4 L drop: hens drink less water in cooler weather.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.drinker(126, 122, { fillFrac: revealed ? 0.8 : 0.72 }) +
              D.rect(234, 72, 108, 48, '#e0f2fe', '#0284c7', 2, 12) +
              KL.svg.t(288, 104, '20 °C', '20 °C', { size: 22, weight: 800, fill: '#0369a1' }) +
              KL.svg.t(288, 24, 'Trời mát', 'Cool day', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="2">' +
                D.rect(128, 150, 144, 54, '#dcfce7', GREEN, 1.5, 8) +
                KL.svg.t(200, 174, '~4 lít', '~4 L', { size: 22, weight: 800, fill: GREEN }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'hot',
          label: q('Trời nóng 36 °C', 'Hot 36 °C'),
          prompt: q('Trời nắng gắt lên tới 36 °C thay vì 28 °C. Một ngày bình vơi ra sao?',
            'A hot 36 °C day replaces 28 °C. How does the daily drop change?'),
          opts: OPTS_G1,
          answer: 0,
          why: q('Giả sử vơi tới khoảng 9 lít: trời nóng gà khát và uống nhiều hơn rõ rệt.',
            'Supposed ~9 L drop: hens drink far more water on hot days.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.drinker(126, 122, { fillFrac: revealed ? 0.45 : 0.72 }) +
              D.rect(234, 72, 108, 48, '#fef3c7', AMBER, 2, 12) +
              KL.svg.t(288, 104, '36 °C', '36 °C', { size: 22, weight: 800, fill: '#b45309' }) +
              KL.svg.t(288, 24, 'Trời nóng', 'Hot day', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="0">' +
                D.rect(128, 150, 144, 54, '#ffedd5', AMBER, 1.5, 8) +
                KL.svg.t(200, 174, '~9 lít', '~9 L', { size: 22, weight: 800, fill: '#b45309' }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'more',
          label: q('Thêm 5 con gà', 'Add 5 hens'),
          prompt: q('Chú Tư mua thêm 5 con gà cùng cỡ, cả sân thành 15 con. Một ngày bình vơi ra sao?',
            'Uncle Tu adds 5 more hens of the same size, making 15 total. How does the daily drop change?'),
          opts: OPTS_G1,
          answer: 0,
          why: q('Giả sử vơi khoảng 7,5 lít: thêm 5 con cùng cỡ thì tổng nước uống mỗi ngày tăng lên.',
            'Supposed ~7.5 L drop: 5 extra hens raise total daily drinking.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.drinker(112, 122, { fillFrac: revealed ? 0.56 : 0.72 }) +
              D.hen(222, 86, 0.85) + D.hen(272, 86, 0.85) + D.hen(322, 86, 0.85) +
              D.hen(246, 124, 0.85) + D.hen(302, 124, 0.85) +
              KL.svg.t(286, 36, '+5 con (15)', '+5 hens (15)', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="0">' +
                D.rect(118, 150, 164, 54, '#ffedd5', AMBER, 1.5, 8) +
                KL.svg.t(200, 174, '~7,5 lít', '~7.5 L', { size: 22, weight: 800, fill: '#b45309' }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'brick',
          label: q('Kê lên viên gạch', 'Set on a brick'),
          prompt: q('Kê cả bình lẫn máng lên một viên gạch cho sạch, gà vẫn với tới uống bình thường. Một ngày bình vơi ra sao?',
            'Place both jug and pan on a brick to keep dirt out while hens still reach easily. How does the daily drop change?'),
          opts: OPTS_G1,
          answer: 1,
          why: q('Giả sử vẫn vơi khoảng 5 lít: kê cao lên viên gạch không đổi lượng nước đàn gà uống.',
            'Supposed ~5 L drop: raising jug and pan on a brick does not change how much hens drink.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.rect(134, 126, 132, 20, '#b45309', '#78350f', 1.8, 4) +
              D.drinker(200, 106, { fillFrac: 0.72 }) +
              KL.svg.t(330, 82, 'Gạch', 'Brick', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="1">' +
                D.rect(128, 150, 144, 54, '#e2e8f0', SLATE, 1.5, 8) +
                KL.svg.t(200, 174, '~5 lít', '~5 L', { size: 22, weight: 800, fill: INK }) +
                '</g></g>';
            }
            return b;
          }
        }
      ]
    },
    {
      id: 'clues',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc từng dấu hiệu quanh bình nước gà rồi chọn lời giải thích đúng nhất (A, B hay C).',
        'Read each clue around the chicken drinker and pick the best explanation (A, B or C).'),
      cases: [
        {
          id: 'glug',
          label: q('Nghe ục, có bọt', 'Glug and bubbles'),
          prompt: q('Nghe tiếng "ục" một cái và thấy bọt chạy lên trong bình. Dấu này nói gì?',
            'You hear a "glug" and see bubbles rising inside the jug. What does this mean?'),
          opts: [
            q('A. Không khí chui vô thế chỗ phần nước vừa ra', 'A. Air enters to replace water flowing out'),
            q('B. Nước trong bình đang tự sôi vì trời nóng', 'B. Water in the jug is boiling from heat'),
            q('C. Bọt do gà thổi hơi ngược vô lỗ bình', 'C. Hens blew air backward into the hole')
          ],
          answer: 0,
          why: q('Khi mực nước hạ hở lỗ, không khí ngoài chui vô tạo bọt nổi lên thế chỗ phần nước chảy ra máng.',
            'When the hole uncovers, outside air slips in as bubbles to replace water flowing into the pan.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 176, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.drinker(200, 126, { fillFrac: 0.72, bubbles: true }) +
              KL.svg.t(94, 78, 'Ục!', 'Glug!', { size: 22, weight: 800, fill: WATER_STROKE });
            if (revealed) {
              b += '<g class="found">' + D.dot(328, 72, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(328, 80, 'A', 'A', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'still',
          label: q('Máng đứng yên', 'Still pan water'),
          prompt: q('Không con gà nào lại uống, nước trong máng đứng yên suốt giờ. Vì sao?',
            'No hens come to drink, and water in the pan stays completely still. Why?'),
          opts: [
            q('A. Nước trong bình đã đông đặc lại thành khối', 'A. Water inside the jug has frozen solid'),
            q('B. Lỗ đang ngập, không khí không chui vô được', 'B. The hole is submerged, blocking outside air'),
            q('C. Thành bình dính chặt giữ hết nước bên trong', 'C. Sticky jug walls glue all water inside')
          ],
          answer: 1,
          why: q('Lỗ đang ngập kín dưới mặt nước máng nên không khí ngoài không chui vô bình, nước ngừng chảy.',
            'The hole stays sealed beneath pan water, so air cannot enter and outflow stops.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 176, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.drinker(200, 126, { fillFrac: 0.75, airArrows: revealed }) +
              KL.svg.t(90, 82, 'Đứng yên', 'Still', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found">' + D.dot(328, 72, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(328, 80, 'B', 'B', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'squeeze',
          label: q('Bóp thành bình', 'Squeeze jug wall'),
          prompt: q('Bóp nhẹ thành bình nhựa mềm thì thấy nước trào thêm ra máng. Dấu này nói gì?',
            'Gently squeezing the soft plastic jug pushes extra water into the pan. Why?'),
          opts: [
            q('A. Tay làm nước trong bình nóng lên tức thì', 'A. Your hand instantly heats the jug water'),
            q('B. Khí trong bình bị ép mạnh lên, đẩy nước xuống', 'B. Air inside is compressed, pushing water down'),
            q('C. Lỗ ở miệng bình tự động giãn to gấp đôi', 'C. The mouth hole stretches twice as wide')
          ],
          answer: 1,
          why: q('Bóp bình làm khoảng khí phía trên nhỏ lại và ép mạnh lên, đẩy thêm nước qua lỗ xuống máng.',
            'Squeezing shrinks the air space inside, raising its pressure and pushing water out.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 176, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.drinker(200, 126, { fillFrac: 0.7, panHigh: revealed }) +
              KL.svg.arrow(120, 82, 162, 82, WATER_STROKE, 3) +
              KL.svg.arrow(280, 82, 238, 82, WATER_STROKE, 3);
            if (revealed) {
              b += '<g class="found">' + D.dot(342, 72, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(342, 80, 'B', 'B', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'algae',
          label: q('Thành máng nhớt xanh', 'Green slime in pan'),
          prompt: q('Vài ngày không rửa, thành máng xuất hiện lớp nhớt màu xanh. Dấu này nói gì?',
            'After days unwashed, a slimy green layer coats the pan rim. What does it mean?'),
          opts: [
            q('A. Nhựa bình bị rỉ sét đổi sang màu xanh lá', 'A. Plastic walls rusted into bright green'),
            q('B. Sơn ở chuồng gà tự bay vào bám quanh máng', 'B. Coop paint drifted in and stuck around'),
            q('C. Tảo mọc vì có nước và ánh sáng, cần cọ rửa', 'C. Algae grew from water and light; scrub it')
          ],
          answer: 2,
          why: q('Nước đọng gặp ánh nắng làm tảo xanh phát triển trên thành máng; cần cọ rửa sạch cho gà.',
            'Standing water in sunlight lets green algae grow on the pan; time to scrub it clean.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 176, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.drinker(200, 126, { fillFrac: 0.65, algae: true }) +
              KL.svg.t(86, 86, 'Nhớt xanh', 'Green film', { size: 22, weight: 700, fill: GREEN });
            if (revealed) {
              b += '<g class="found">' + D.dot(328, 72, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(328, 80, 'C', 'C', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'slope',
          label: q('Bình nghiêng trên dốc', 'Tilted on slope'),
          prompt: q('Đặt bình nước đầy trên nền đất dốc thì bình nghiêng ngả dễ đổ. Vì sao?',
            'Placed on sloped ground, the full drinker tilts and tips easily. Why?'),
          opts: [
            q('A. Khí trong bình đẩy ngược bình sang bên cao', 'A. Air inside pushes the jug uphill'),
            q('B. Mặt nước trong máng hút bình trượt xuống dốc', 'B. Pan water pulls the jug downhill'),
            q('C. Trọng lượng dồn lệch về một phía của đế', 'C. Weight shifts toward one edge of the base')
          ],
          answer: 2,
          why: q('Trên nền dốc, trọng lượng cột nước nặng dồn lệch sang mép thấp khiến bình dễ đổ.',
            'On a slope, the heavy water weight shifts toward the lower edge so the jug tips easily.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 176, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.path('M44,126 L356,162', SLATE, 3) +
              D.drinker(196, 124, { fillFrac: 0.8, tilt: 12 });
            if (revealed) {
              b += '<g class="found">' + D.dot(328, 72, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(328, 80, 'C', 'C', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'tilt',
          label: q('Gà ngửa cổ uống', 'Hen tilts head up'),
          prompt: q('Mỗi khi múc được một ngụm nước ở máng, con gà lại ngửa cổ lên cao. Vì sao?',
            'After each sip from the pan, a hen tilts its head upward. Why?'),
          opts: [
            q('A. Nhờ trọng lực kéo nước chảy xuống họng', 'A. Gravity lets water run down its throat'),
            q('B. Gà nhìn lên trời kiểm tra bình còn nước không', 'B. It checks the sky to see if water remains'),
            q('C. Gà ngửa cổ để nước tự bay ngược vô mũi', 'C. It tilts up so water flows into its nose')
          ],
          answer: 0,
          why: q('Gà không mút mạnh như người nên ngửa cổ để trọng lực kéo nước chảy xuống họng.',
            'Hens do not gulp by suction like people; tilting lets gravity carry water down.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 176, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.drinker(136, 126, { fillFrac: 0.72 }) +
              D.hen(248, 118, 1.4, true);
            if (revealed) {
              b += '<g class="found">' + D.dot(334, 72, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(334, 80, 'A', 'A', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        }
      ]
    }
  ];

  var NEED = 4;
  var TASKS = ['p8mg-t1', 'p8mg-t2'];

  function mount(el, opts) {
    var h = KL.ui.h;
    var bi = KL.ui.bi;
    var done = opts && opts.done ? opts.done : (opts && opts.onTask ? opts.onTask : function () {});
    var mode = 0, idx = 0, picks = {}, solved = {}, lock = {};

    var modeRow = h('div.wk-seg', { 'data-role': 'mode' });
    var ruleBox = h('div.wk-msg', { 'data-role': 'rule' });
    var caseRow = h('div.wk-seg', { 'data-role': 'case' });
    var pic = h('div', { 'data-role': 'picture' });
    var promptEl = h('div.wk-msg', { 'data-role': 'prompt' });
    var pickRow = h('div.wk-seg', { 'data-role': 'pick' });
    var msg = h('div.wk-msg', { 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, gi) {
      var b = h('button', { type: 'button', 'data-value': String(gi) }, bi(g.name));
      b.addEventListener('click', function () { mode = gi; idx = 0; render(); });
      modeRow.appendChild(b);
      return b;
    });

    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (ci) {
      var b = h('button', { type: 'button', 'data-value': String(ci) });
      b.addEventListener('click', function () { idx = ci; render(); });
      caseRow.appendChild(b);
      return b;
    });

    var pickBtns = [0, 1, 2].map(function (pi) {
      var b = h('button', { type: 'button', 'data-value': String(pi) });
      b.addEventListener('click', function () { choose(pi); });
      pickRow.appendChild(b);
      return b;
    });

    function key(gi, ci) { return gi + ':' + ci; }

    function countFirst(gi) {
      var n = 0;
      for (var i = 0; i < 6; i++) if (solved[key(gi, i)]) n++;
      return n;
    }

    function unlockOthers(gi, exceptCi) {
      var opened = false;
      for (var i = 0; i < 6; i++) {
        if (i !== exceptCi && lock[key(gi, i)]) {
          delete lock[key(gi, i)];
          delete picks[key(gi, i)];
          opened = true;
        }
      }
      return opened;
    }

    function choose(pi) {
      var g = GAMES[mode], c = g.cases[idx], id = key(mode, idx);
      if (picks[id] != null) {
        setMsg(q('Câu này đã hiện kết quả rồi; con chuyển sang câu khác nhé.',
          'This case already shows its result; switch to another case.'));
        return;
      }
      picks[id] = pi;
      if (pi === c.answer) {
        var opened = unlockOthers(mode, idx);
        solved[id] = true;
        var count = countFirst(mode);
        if (count >= NEED) done(TASKS[mode]);
        setMsg(q(c.why.vi + (opened ? ' Câu khoá trước đó đã mở lại.' : '') + ' (' + count + '/' + NEED + ')',
          c.why.en + (opened ? ' Previously locked cases reopened.' : '') + ' (' + count + '/' + NEED + ')'));
      } else {
        lock[id] = true;
        var allLocked = true;
        for (var i = 0; i < 6; i++) {
          var k = key(mode, i);
          if (!solved[k] && !lock[k]) allLocked = false;
        }
        if (allLocked) {
          for (var j = 0; j < 6; j++) {
            var kj = key(mode, j);
            if (lock[kj]) { delete lock[kj]; delete picks[kj]; }
          }
          setMsg(q('Chưa khớp! ' + c.why.vi + ' Các câu sai đã mở lại, con bấm thử lại nhé.',
            'Not quite! ' + c.why.en + ' Missed cases reopened; try again.'));
        } else {
          setMsg(q('Chưa khớp! ' + c.why.vi + ' Con sang câu khác để mở lại câu này nhé.',
            'Not quite! ' + c.why.en + ' Try another case to reopen this one.'));
        }
      }
      render(true);
    }

    function setMsg(t) {
      msg.innerHTML = '';
      msg.appendChild(bi(t));
    }

    function render(keepMsg) {
      var g = GAMES[mode], c = g.cases[idx], id = key(mode, idx);
      modeBtns.forEach(function (b, gi) { b.setAttribute('aria-pressed', String(gi === mode)); });
      ruleBox.innerHTML = '';
      ruleBox.appendChild(bi(g.rule));

      caseBtns.forEach(function (b, ci) {
        var cid = key(mode, ci);
        b.innerHTML = '';
        b.appendChild(bi(g.cases[ci].label));
        b.setAttribute('aria-pressed', String(ci === idx));
        b.setAttribute('data-mark', solved[cid] ? 'ok' : (lock[cid] ? 'lock' : ''));
      });

      var revealed = picks[id] != null;
      pic.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 210" class="kl-svg">' +
        c.draw(revealed) + '</svg>';

      promptEl.innerHTML = '';
      promptEl.appendChild(bi(c.prompt));

      pickBtns.forEach(function (b, pi) {
        b.innerHTML = '';
        b.appendChild(bi(c.opts[pi]));
        b.setAttribute('aria-pressed', String(picks[id] === pi));
      });

      if (!keepMsg) {
        if (revealed) {
          setMsg(q('Câu này đã hiện kết quả: ' + c.why.vi, 'Result shown: ' + c.why.en));
        } else {
          setMsg(q('Đoán trước rồi bấm chọn một trong ba nút trên nhé.', 'Predict first, then pick one of the three buttons above.'));
        }
      }
    }

    el.appendChild(modeRow);
    el.appendChild(ruleBox);
    el.appendChild(caseRow);
    el.appendChild(pic);
    el.appendChild(promptEl);
    el.appendChild(pickRow);
    el.appendChild(msg);
    render();
  }

  mount.model = { GAMES: GAMES, NEED: NEED, draw: D };
  KL.registerWidget('p8-chicken-drinker/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

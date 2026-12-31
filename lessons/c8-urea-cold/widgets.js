/* Interactive lab widget for c8-urea-cold (Pha phân urea: sao xô nước lạnh ngắt?) */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', SLATE = '#64748b', BUCKET = '#94a3b8', BUCKET_DARK = '#475569',
    WATER = '#93c5fd', WATER_STROKE = '#2563eb', RED = '#dc2626', AMBER = '#d97706',
    GREEN = '#15803d', SOFT_BG = '#f8fafc', WHITE = '#ffffff';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kg|g|lít|giây|phút|lần|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|kg|g|L|s|min|times?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    poly: function (pts, fill, stroke, sw) {
      return '<polygon points="' + pts + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="' + (sw || 1.8) + '"/>';
    },
    path: function (d, stroke, sw, extra) {
      return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
    },
    /* Trapezoid bucket (gray by default, customizable color) with light-blue water and white urea prills */
    bucket: function (cx, bottomY, opts) {
      opts = opts || {};
      var topW = opts.topW || 92, botW = opts.botW || 68, h = opts.h || 72;
      var yTop = bottomY - h;
      var fill = opts.fill || BUCKET, stroke = opts.stroke || BUCKET_DARK;
      var waterFrac = opts.waterFrac != null ? opts.waterFrac : 0.65;
      var waterH = Math.round((h - 10) * waterFrac);
      var wy = bottomY - 4 - waterH;
      var wTopW = botW + (topW - botW) * (waterH / h) - 8;
      var wBotW = botW - 8;
      var s = D.poly(
        (cx - topW / 2) + ',' + yTop + ' ' + (cx + topW / 2) + ',' + yTop + ' ' +
        (cx + botW / 2) + ',' + bottomY + ' ' + (cx - botW / 2) + ',' + bottomY,
        fill, stroke, 2
      );
      if (waterH > 4) {
        s += D.poly(
          (cx - wTopW / 2) + ',' + wy + ' ' + (cx + wTopW / 2) + ',' + wy + ' ' +
          (cx + wBotW / 2) + ',' + (bottomY - 4) + ' ' + (cx - wBotW / 2) + ',' + (bottomY - 4),
          WATER, WATER_STROKE, 1.2
        );
      }
      if (opts.prills) {
        var n = opts.prills;
        for (var i = 0; i < n; i++) {
          var px = cx - 18 + (i % 4) * 12;
          var py = wy + 12 + Math.floor(i / 4) * 12;
          s += D.dot(px, py, 3.5, WHITE, SLATE, 1.2);
        }
      }
      if (opts.drops) {
        s += D.dot(cx - topW / 2 - 4, yTop + 22, 3, WATER, WATER_STROKE, 1) +
          D.dot(cx - topW / 2 - 2, yTop + 40, 3.5, WATER, WATER_STROKE, 1) +
          D.dot(cx + topW / 2 + 4, yTop + 26, 3, WATER, WATER_STROKE, 1) +
          D.dot(cx + topW / 2 + 2, yTop + 44, 3.5, WATER, WATER_STROKE, 1);
      }
      return s;
    },
    /* Simple thermometer with red mercury column */
    thermo: function (x, y, h, level) {
      var colH = Math.max(8, Math.round((h - 22) * (level != null ? level : 0.55)));
      return D.rect(x - 6, y, 12, h - 10, WHITE, SLATE, 1.6, 6) +
        D.dot(x, y + h - 8, 10, RED, SLATE, 1.6) +
        D.rect(x - 3, y + h - 14 - colH, 6, colH + 4, RED, 'none', 0, 2);
    },
    /* White fertilizer bag with UREA label */
    bag: function (cx, y, w, h) {
      return D.rect(cx - w / 2, y, w, h, WHITE, SLATE, 2, 8) +
        D.path('M' + (cx - w / 2 + 8) + ',' + (y + 10) + ' H' + (cx + w / 2 - 8), SLATE, 1.4);
    }
  };

  var OPTS_G1 = [
    q('Ấm hơn 22 °C', 'Warmer than 22 °C'),
    q('Gần như vẫn thế', 'About the same'),
    q('Lạnh hơn 22 °C', 'Colder than 22 °C')
  ];

  var GAMES = [
    {
      id: 'temp',
      name: q('Nước lạnh hơn hay ấm hơn?', 'Is the water colder or warmer?'),
      rule: q('Xô mẫu giả sử: 100 g urea hoà vô 1 lít nước 28 °C, nước hạ còn 22 °C. Đoán xem mỗi thay đổi làm nước ra sao.',
        'Supposed bucket: 100 g urea in 1 L water at 28 °C drops to 22 °C. Predict each change.'),
      cases: [
        {
          id: 'double',
          label: q('Hoà 200 g urea', 'Add 200 g urea'),
          prompt: q('Hoà tới 200 g urea thay vì 100 g vào cùng 1 lít nước 28 °C. Nhiệt độ nước sau khuấy ra sao?',
            'Dissolve 200 g urea instead of 100 g in the same 1 L of 28 °C water. How is the water temperature?'),
          opts: OPTS_G1,
          answer: 2,
          why: q('Giả sử hạ còn khoảng 16 °C: nhiều urea tan hơn nên lấy thêm nhiệt của nước.',
            'Supposed ~16 °C: more urea dissolves and takes more heat from the water.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.bucket(150, 140, { prills: 8 }) +
              D.thermo(242, 62, 76, revealed ? 0.25 : 0.6) +
              KL.svg.t(150, 26, '200 g phân', '200 g urea', { size: 22, weight: 700, fill: INK }) +
              KL.svg.t(322, 92, '1 lít', '1 L', { size: 22, weight: 700, fill: WATER_STROKE });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="2">' +
                D.rect(128, 152, 144, 48, '#dbeafe', WATER_STROKE, 1.5, 8) +
                KL.svg.t(200, 184, '~16 °C', '~16 °C', { size: 22, weight: 800, fill: WATER_STROKE }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'half',
          label: q('Hoà 50 g urea', 'Add 50 g urea'),
          prompt: q('Chỉ hoà 50 g urea thay vì 100 g vào cùng 1 lít nước 28 °C. Nhiệt độ nước sau khuấy ra sao?',
            'Dissolve only 50 g urea instead of 100 g in 1 L of 28 °C water. How is the water temperature?'),
          opts: OPTS_G1,
          answer: 0,
          why: q('Giả sử còn khoảng 25 °C: ít urea tan hơn nên lấy ít nhiệt hơn.',
            'Supposed ~25 °C: less urea dissolves and takes less heat from the water.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.bucket(150, 140, { prills: 3 }) +
              D.thermo(242, 62, 76, revealed ? 0.68 : 0.6) +
              KL.svg.t(150, 26, '50 g phân', '50 g urea', { size: 22, weight: 700, fill: INK }) +
              KL.svg.t(322, 92, '1 lít', '1 L', { size: 22, weight: 700, fill: WATER_STROKE });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="0">' +
                D.rect(128, 152, 144, 48, '#ffedd5', AMBER, 1.5, 8) +
                KL.svg.t(200, 184, '~25 °C', '~25 °C', { size: 22, weight: 800, fill: '#b45309' }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'morewater',
          label: q('Dùng 2 lít nước', 'Use 2 L water'),
          prompt: q('Vẫn hoà 100 g urea nhưng dùng 2 lít nước 28 °C thay vì 1 lít. Nhiệt độ nước sau khuấy ra sao?',
            'Keep 100 g urea but use 2 L of 28 °C water instead of 1 L. How is the water temperature?'),
          opts: OPTS_G1,
          answer: 0,
          why: q('Giả sử còn khoảng 25 °C: lượng nước gấp đôi chia nhau mất nhiệt nên hạ độ ít hơn.',
            'Supposed ~25 °C: twice as much water shares the heat loss, so temperature drops less.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.bucket(150, 140, { topW: 108, botW: 84, waterFrac: 0.85, prills: 4 }) +
              D.thermo(252, 62, 76, revealed ? 0.68 : 0.6) +
              KL.svg.t(150, 26, '100 g phân', '100 g urea', { size: 22, weight: 700, fill: INK }) +
              KL.svg.t(330, 92, '2 lít', '2 L', { size: 22, weight: 700, fill: WATER_STROKE });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="0">' +
                D.rect(128, 152, 144, 48, '#ffedd5', AMBER, 1.5, 8) +
                KL.svg.t(200, 184, '~25 °C', '~25 °C', { size: 22, weight: 800, fill: '#b45309' }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'color',
          label: q('Đổi màu xô nhựa', 'Swap bucket color'),
          prompt: q('Đổi từ xô nhựa đỏ sang xô nhựa xanh cùng loại, cùng 100 g urea và 1 lít nước 28 °C. Nhiệt độ ra sao?',
            'Switch from a red to a blue plastic bucket of the same type with 100 g urea and 1 L at 28 °C. How is the temperature?'),
          opts: OPTS_G1,
          answer: 1,
          why: q('Giả sử vẫn khoảng 22 °C: màu vỏ xô cùng loại không đổi lượng nhiệt thu vào.',
            'Supposed ~22 °C: bucket color does not change how much heat dissolving takes.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.bucket(114, 140, { h: 60, fill: '#fca5a5', stroke: RED }) +
              KL.svg.arrow(176, 108, 224, 108, SLATE, 2.8) +
              D.bucket(286, 140, { h: 60, fill: '#93c5fd', stroke: WATER_STROKE }) +
              KL.svg.t(114, 28, 'Xô đỏ', 'Red pail', { size: 22, weight: 700, fill: RED }) +
              KL.svg.t(286, 28, 'Xô xanh', 'Blue pail', { size: 22, weight: 700, fill: WATER_STROKE });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="1">' +
                D.rect(128, 152, 144, 48, '#e2e8f0', SLATE, 1.5, 8) +
                KL.svg.t(200, 184, '~22 °C', '~22 °C', { size: 22, weight: 800, fill: INK }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'stirrer',
          label: q('Đổi người khuấy', 'Swap who stirs'),
          prompt: q('Đổi người khuấy cùng cách, vẫn 100 g urea trong 1 lít nước 28 °C. Nhiệt độ nước sau tan ra sao?',
            'Another adult stirs the same way with 100 g urea in 1 L of 28 °C water. How is the water temperature?'),
          opts: OPTS_G1,
          answer: 1,
          why: q('Giả sử vẫn khoảng 22 °C: cùng lượng phân và nước thì nhiệt thu vào như cũ.',
            'Supposed ~22 °C: with equal urea and water, the heat absorbed stays the same.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.bucket(236, 140, { prills: 4 }) +
              D.path('M236,56 L252,120', '#78350f', 4, ' stroke-linecap="round"') +
              KL.svg.t(86, 84, 'Cùng cách', 'Same stir', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="1">' +
                D.rect(128, 152, 144, 48, '#e2e8f0', SLATE, 1.5, 8) +
                KL.svg.t(200, 184, '~22 °C', '~22 °C', { size: 22, weight: 800, fill: INK }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'startcool',
          label: q('Nước đầu 20 °C', 'Start at 20 °C'),
          prompt: q('Dùng 1 lít nước ban đầu chỉ 20 °C thay vì 28 °C, rồi hoà 100 g urea. Nhiệt độ sau khuấy ra sao?',
            'Start with 1 L of 20 °C water instead of 28 °C, then dissolve 100 g urea. How is the final temperature?'),
          opts: OPTS_G1,
          answer: 2,
          why: q('Giả sử hạ còn khoảng 14 °C: bắt đầu lạnh hơn nên sau khi thu nhiệt vẫn lạnh hơn 22 °C.',
            'Supposed ~14 °C: starting cooler leaves the water colder than 22 °C after heat loss.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.bucket(136, 140, { prills: 4 }) +
              D.thermo(222, 62, 76, revealed ? 0.2 : 0.42) +
              D.rect(256, 72, 114, 48, '#e0f2fe', '#0284c7', 2, 10) +
              KL.svg.t(313, 104, '20 °C', '20 °C', { size: 22, weight: 800, fill: '#0369a1' }) +
              KL.svg.t(136, 26, '100 g phân', '100 g urea', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="2">' +
                D.rect(128, 152, 144, 48, '#dbeafe', WATER_STROKE, 1.5, 8) +
                KL.svg.t(200, 184, '~14 °C', '~14 °C', { size: 22, weight: 800, fill: WATER_STROKE }) +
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
      rule: q('Đọc từng dấu hiệu quanh xô và bao phân urea rồi chọn lời giải thích đúng nhất (A, B hay C).',
        'Read each clue around the urea bucket and bag, then pick the best explanation (A, B or C).'),
      cases: [
        {
          id: 'dew',
          label: q('Thành xô đọng giọt', 'Drops on outside'),
          prompt: q('Ngoài thành xô pha phân lấm tấm những giọt nước mát. Dấu này nói gì?',
            'Tiny water droplets form on the outside wall of the bucket. What does this mean?'),
          opts: [
            q('A. Nước phân thấm xuyên qua nhựa ra ngoài thành xô', 'A. Solution seeped straight through the plastic wall'),
            q('B. Hơi nước trong không khí gặp thành lạnh đọng lại', 'B. Water vapor in air condensed on the cold wall'),
            q('C. Hạt urea bay qua miệng xô bám ngoài thành nhựa', 'C. Urea grains jumped over the rim onto the wall')
          ],
          answer: 1,
          why: q('Thành xô lạnh làm hơi nước trong không khí xung quanh ngưng tụ thành giọt nước bên ngoài.',
            'The chilled bucket wall cools surrounding air so water vapor condenses into droplets.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.bucket(190, 154, { drops: true }) +
              KL.svg.t(74, 88, 'Giọt nước', 'Droplets', { size: 22, weight: 700, fill: WATER_STROKE });
            if (revealed) {
              b += '<g class="found">' + D.dot(328, 86, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(328, 94, 'B', 'B', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'n46',
          label: q('Bao ghi 46% N', 'Bag says 46% N'),
          prompt: q('Trên bao phân urea có in dòng chữ "46% N". Dấu này nói gì?',
            'The urea bag prints "46% N". What does this label tell you?'),
          opts: [
            q('A. Cứ 100 kg phân có 46 kg nguyên tố nitrogen', 'A. Every 100 kg of fertilizer holds 46 kg nitrogen'),
            q('B. Bao phân chứa 46 lít nước lạnh pha sẵn bên trong', 'B. The bag holds 46 L of chilled water pre-mixed'),
            q('C. Chỉ có 46% số hạt trong bao tan được trong nước', 'C. Only 46% of the grains in the bag can dissolve')
          ],
          answer: 0,
          why: q('Độ dinh dưỡng phân đạm tính theo phần trăm khối lượng nguyên tố nitrogen: 46 kg N trong 100 kg phân.',
            'Nitrogen grade gives the mass share of nitrogen: 46 kg N in every 100 kg of urea.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.bag(184, 46, 136, 120) +
              KL.svg.t(184, 102, 'UREA', 'UREA', { size: 22, weight: 800, fill: INK }) +
              KL.svg.t(184, 140, '46% N', '46% N', { size: 22, weight: 800, fill: WATER_STROKE });
            if (revealed) {
              b += '<g class="found">' + D.dot(328, 86, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(328, 94, 'A', 'A', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'clump',
          label: q('Bao mở bị ướt vón', 'Open bag clumps'),
          prompt: q('Bao phân urea mở miệng để lâu ngày trong kho bị ướt mặt và vón cục. Vì sao?',
            'A urea bag left open in storage turns damp and clumpy. Why?'),
          opts: [
            q('A. Urea hút hơi nước trong không khí nên ẩm và vón', 'A. Urea absorbs moisture from the air and clumps'),
            q('B. Hạt phân tự chảy lỏng thành dầu khi ở chỗ tối', 'B. Grains melt into oil whenever kept in the dark'),
            q('C. Vỏ bao nhựa tự tiết nước thấm vào các hạt phân', 'C. The plastic bag leaks water into the grains')
          ],
          answer: 0,
          why: q('Urea dễ hút ẩm từ không khí nên bao mở miệng lâu ngày sẽ bị ướt và kết vón cục.',
            'Urea readily absorbs air moisture, making open bags turn damp and form clumps.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.bag(184, 54, 126, 114) +
              D.dot(164, 116, 10, '#e2e8f0', SLATE, 1.4) +
              D.dot(186, 124, 12, '#e2e8f0', SLATE, 1.4) +
              D.dot(208, 118, 10, '#e2e8f0', SLATE, 1.4) +
              KL.svg.t(184, 88, 'UREA', 'UREA', { size: 22, weight: 800, fill: INK });
            if (revealed) {
              b += '<g class="found">' + D.dot(328, 86, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(328, 94, 'A', 'A', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'mass',
          label: q('Nặng thêm 100 g', 'Heavier by 100 g'),
          prompt: q('Khuấy xong không còn thấy hạt nào, nhưng đặt lên cân cả xô nặng thêm đúng 100 g. Dấu này nói gì?',
            'All grains vanish after stirring, yet the bucket weighs exactly 100 g more. What does this show?'),
          opts: [
            q('A. Cái cân bị sai vì nước lạnh luôn nặng hơn nước ấm', 'A. The scale is wrong because cold water weighs more'),
            q('B. Nước tự sinh thêm 100 g còn phân đã bay hơi hết', 'B. Water created 100 g while all urea evaporated'),
            q('C. Chất tan vẫn còn nguyên đủ trong dung dịch', 'C. The solute is still completely inside the solution')
          ],
          answer: 2,
          why: q('Các phân tử urea chỉ tách nhỏ phân bố đều trong nước chứ không mất đi, nên tổng khối lượng tăng đúng 100 g.',
            'Urea molecules simply spread through the water without vanishing, adding their full 100 g mass.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.bucket(184, 134, { prills: 0 }) +
              D.rect(120, 140, 128, 44, '#e2e8f0', SLATE, 1.8, 8) +
              KL.svg.t(184, 170, '+100 g', '+100 g', { size: 22, weight: 800, fill: INK });
            if (revealed) {
              b += '<g class="found">' + D.dot(328, 86, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(328, 94, 'C', 'C', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'clear',
          label: q('Nước trong suốt đều', 'Clear uniform mix'),
          prompt: q('Khuấy kỹ xong, nước trong suốt từ mặt tới đáy, múc chỗ nào cũng giống nhau. Dấu này nói gì?',
            'After thorough stirring, the liquid is clear top to bottom and identical everywhere. What does it mean?'),
          opts: [
            q('A. Urea chưa hề tan và đang nằm ẩn dưới đáy xô', 'A. Urea has not dissolved and hides at the bottom'),
            q('B. Nước đã lọc sạch hết phân nên chỉ còn nước lã', 'B. Water filtered out all urea leaving plain water'),
            q('C. Đã tạo thành dung dịch đồng nhất', 'C. It has formed a uniform solution')
          ],
          answer: 2,
          why: q('Khi chất tan phân bố đều khắp dung môi và trong suốt, đó là một dung dịch đồng nhất.',
            'When the solute spreads evenly through the solvent and stays clear, it is a uniform solution.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.bucket(184, 152, { prills: 0 }) +
              KL.svg.t(184, 34, 'Trong suốt', 'Clear', { size: 22, weight: 700, fill: WATER_STROKE });
            if (revealed) {
              b += '<g class="found">' + D.dot(328, 86, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(328, 94, 'C', 'C', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'burn',
          label: q('Mép lá khô cháy', 'Scorched leaf tips'),
          prompt: q('Tưới nước phân pha quá đậm lên cây thì hôm sau mép lá bị khô cháy. Vì sao?',
            'Pouring overly concentrated urea water onto plants leaves scorched leaf edges the next day. Why?'),
          opts: [
            q('A. Nước phân quá lạnh làm lá bị đóng băng ngay', 'A. Cold fertilizer water froze the leaves solid'),
            q('B. Dung dịch quá đặc rút nước khỏi lá, cần pha loãng', 'B. Concentrated solution draws water out; dilute it'),
            q('C. Hạt urea bám kín làm lá không nhận được gió', 'C. Solid grains blocked wind from reaching leaves')
          ],
          answer: 1,
          why: q('Dung dịch phân quá đậm hút nước ra khỏi tế bào cây làm cháy lá; luôn phải pha loãng đúng liều.',
            'Overly concentrated solution pulls water out of plant cells, scorching leaves; always dilute properly.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              '<ellipse cx="180" cy="112" rx="54" ry="26" fill="#86efac" stroke="' + GREEN + '" stroke-width="2"/>' +
              '<path d="M214,96 Q236,112 214,128" fill="#fed7aa" stroke="#b45309" stroke-width="2"/>' +
              KL.svg.t(180, 34, 'Mép lá cháy', 'Leaf scorch', { size: 22, weight: 700, fill: '#b45309' });
            if (revealed) {
              b += '<g class="found">' + D.dot(328, 86, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(328, 94, 'B', 'B', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        }
      ]
    }
  ];

  var NEED = 4;
  var TASKS = ['c8ul-t1', 'c8ul-t2'];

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
  KL.registerWidget('c8-urea-cold/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* Interactive lab widget for p8-touch-screen (Đeo găng len: sao bấm điện thoại không ăn?) */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', SLATE = '#64748b', PHONE = '#334155', GLASS = '#dbeafe',
    GRID = '#2563eb', FOIL = '#cbd5e1', WOOD = '#b45309', AMBER = '#d97706',
    GREEN = '#15803d', SOFT_BG = '#f8fafc', WHITE = '#ffffff';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|lần|câu|giây)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mm|taps?|times?|sentences?|s)(?![a-z²³])/g, '$1\u00a0$2');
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
        (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
    },
    path: function (d, stroke, sw, extra) {
      return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
    },
    phone: function (x, y, w, h, opts) {
      opts = opts || {};
      var s = D.rect(x, y, w, h, PHONE, INK, 1.8, 10) +
        D.rect(x + 6, y + 10, w - 12, h - 20, opts.screen || GLASS, GRID, 1.2, 4);
      if (opts.grid) {
        var gx1 = x + 6, gx2 = x + w - 6, gy1 = y + 10, gy2 = y + h - 10;
        for (var i = 1; i <= 3; i++) {
          var gx = gx1 + Math.round(((gx2 - gx1) * i) / 4);
          s += D.path('M' + gx + ',' + gy1 + ' V' + gy2, GRID, 0.9, ' opacity="0.55"');
        }
        for (var j = 1; j <= 4; j++) {
          var gy = gy1 + Math.round(((gy2 - gy1) * j) / 5);
          s += D.path('M' + gx1 + ',' + gy + ' H' + gx2, GRID, 0.9, ' opacity="0.55"');
        }
      }
      return s;
    },
    stylus: function (x, y, opts) {
      opts = opts || {};
      var tipR = opts.tipR || 8;
      var shaftColor = opts.bamboo ? '#ca8a04' : WOOD;
      var s = D.rect(x - 5, y - 54, 10, 44, shaftColor, INK, 1.2, 3) +
        D.rect(x - 6, y - 28, 12, 22, FOIL, SLATE, 1.3, 2);
      if (opts.flat) {
        s += D.rect(x - tipR, y - 8, tipR * 2, 8, FOIL, SLATE, 1.4, 2);
      } else if (opts.crumpled) {
        s += '<polygon points="' + (x - 9) + ',' + (y - 10) + ' ' + (x + 9) + ',' + (y - 10) + ' ' +
          (x + 6) + ',' + (y - 2) + ' ' + (x + 2) + ',' + (y - 6) + ' ' + (x - 1) + ',' + y + ' ' +
          (x - 5) + ',' + (y - 5) + '" fill="' + FOIL + '" stroke="' + SLATE + '" stroke-width="1.3"/>';
      } else {
        s += D.dot(x, y - tipR / 2, tipR, FOIL, SLATE, 1.4);
      }
      return s;
    }
  };

  var OPTS_G1 = [
    q('Nhiều hơn', 'More taps'),
    q('Gần như vẫn thế', 'About the same'),
    q('Ít hơn', 'Fewer taps')
  ];

  var GAMES = [
    {
      id: 'taps',
      name: q('Bấm ăn nhiều hơn hay ít hơn?', 'Does it register more or fewer taps?'),
      rule: q('Mẫu giả sử: que gỗ quấn giấy bạc, tay cầm vô giấy bạc, đầu tròn 8 mm, bấm 20 lần ăn 14 lần. Đoán mỗi thay đổi làm số lần ăn ra sao.',
        'Supposed stick: foil-wrapped wood stick held on foil, 8 mm tip, 14 of 20 taps work. Predict each change.'),
      cases: [
        {
          id: 'tiny',
          label: q('Đầu giấy bạc 2 mm', 'Tiny 2 mm tip'),
          prompt: q('Thu đầu giấy bạc xuống nhỏ chỉ 2 mm thay vì 8 mm rồi bấm 20 lần. Số lần ăn ra sao?',
            'Shrink the foil tip to just 2 mm instead of 8 mm and tap 20 times. How many taps register?'),
          opts: OPTS_G1,
          answer: 2,
          why: q('Giả sử chỉ ăn khoảng 5/20 lần: phần chạm kính quá nhỏ.',
            'Supposed ~5/20 taps: the contact patch on the glass is too small.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.phone(132, 112, 136, 30, {}) +
              D.stylus(200, 116, { tipR: 3.5 }) +
              KL.svg.t(94, 34, 'Đầu 2 mm', '2 mm tip', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="2">' +
                D.rect(128, 152, 144, 48, '#dbeafe', GRID, 1.5, 8) +
                KL.svg.t(200, 184, '~5/20', '~5/20', { size: 22, weight: 800, fill: GRID }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'wide',
          label: q('Đầu giấy bạc 12 mm', 'Wide 12 mm tip'),
          prompt: q('Làm đầu giấy bạc to 12 mm thay vì 8 mm rồi bấm 20 lần. Số lần ăn ra sao?',
            'Make the foil tip wider at 12 mm instead of 8 mm and tap 20 times. How many taps register?'),
          opts: OPTS_G1,
          answer: 0,
          why: q('Giả sử ăn khoảng 19/20 lần: phần chạm kính rộng hơn hẳn.',
            'Supposed ~19/20 taps: a wider patch touches the glass.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.phone(132, 112, 136, 30, {}) +
              D.stylus(200, 118, { tipR: 13 }) +
              KL.svg.t(96, 34, 'Đầu 12 mm', '12 mm tip', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="0">' +
                D.rect(128, 152, 144, 48, '#ffedd5', AMBER, 1.5, 8) +
                KL.svg.t(200, 184, '~19/20', '~19/20', { size: 22, weight: 800, fill: '#b45309' }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'flat',
          label: q('Vuốt đầu phẳng áp sát', 'Flatten tip to glass'),
          prompt: q('Vuốt đầu giấy bạc 8 mm cho phẳng để áp sát mặt kính hơn rồi bấm 20 lần. Số lần ăn ra sao?',
            'Flatten the 8 mm foil tip so it sits flush against the glass and tap 20 times. How many register?'),
          opts: OPTS_G1,
          answer: 0,
          why: q('Giả sử ăn khoảng 18/20 lần: đầu phẳng tăng phần áp sát mặt kính.',
            'Supposed ~18/20 taps: a flat tip puts more area flush on the glass.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.phone(132, 112, 136, 30, {}) +
              D.stylus(200, 114, { tipR: 11, flat: true }) +
              KL.svg.t(96, 34, 'Đầu phẳng', 'Flat tip', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="0">' +
                D.rect(128, 152, 144, 48, '#ffedd5', AMBER, 1.5, 8) +
                KL.svg.t(200, 184, '~18/20', '~18/20', { size: 22, weight: 800, fill: '#b45309' }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'bamboo',
          label: q('Đổi sang que tre', 'Swap to bamboo stick'),
          prompt: q('Đổi lõi que gỗ sang que tre cùng cỡ, giữ nguyên giấy bạc và đầu 8 mm. Số lần ăn ra sao?',
            'Swap the wood stick for a bamboo stick of the same size with the same 8 mm foil tip. How many register?'),
          opts: OPTS_G1,
          answer: 1,
          why: q('Giả sử vẫn khoảng 14/20 lần: phần giấy bạc chạm kính không hề thay đổi.',
            'Supposed ~14/20 taps: the foil part touching the glass did not change.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.phone(132, 112, 136, 30, {}) +
              D.stylus(200, 116, { tipR: 8, bamboo: true }) +
              KL.svg.t(94, 34, 'Que tre', 'Bamboo', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="1">' +
                D.rect(128, 152, 144, 48, '#e2e8f0', SLATE, 1.5, 8) +
                KL.svg.t(200, 184, '~14/20', '~14/20', { size: 22, weight: 800, fill: INK }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'wallpaper',
          label: q('Đổi hình nền máy', 'Change wallpaper'),
          prompt: q('Đổi hình nền điện thoại sang ảnh màu khác, vẫn que mẫu đầu 8 mm. Số lần bấm ăn ra sao?',
            'Switch the phone wallpaper to a different color while using the same 8 mm stick. How many taps register?'),
          opts: OPTS_G1,
          answer: 1,
          why: q('Giả sử vẫn khoảng 14/20 lần: hình nền không đổi phần chạm trên kính.',
            'Supposed ~14/20 taps: wallpaper color does not change contact on the glass.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.phone(132, 112, 136, 30, { screen: '#fde68a' }) +
              D.stylus(200, 116, { tipR: 8 }) +
              KL.svg.t(96, 34, 'Hình nền', 'Wallpaper', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="1">' +
                D.rect(128, 152, 144, 48, '#e2e8f0', SLATE, 1.5, 8) +
                KL.svg.t(200, 184, '~14/20', '~14/20', { size: 22, weight: 800, fill: INK }) +
                '</g></g>';
            }
            return b;
          }
        },
        {
          id: 'crumpled',
          label: q('Đầu giấy bạc nhăn', 'Crumpled foil tip'),
          prompt: q('Đầu giấy bạc bị vo nhăn nhúm, chỉ còn vài mũi nhọn chạm mặt kính. Số lần ăn ra sao?',
            'The foil tip is crumpled so only a few sharp points touch the glass. How many taps register?'),
          opts: OPTS_G1,
          answer: 2,
          why: q('Giả sử chỉ ăn khoảng 6/20 lần: phần chạm kính còn lại rất nhỏ.',
            'Supposed ~6/20 taps: only tiny points actually touch the glass.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.phone(132, 112, 136, 30, {}) +
              D.stylus(200, 114, { crumpled: true }) +
              KL.svg.t(96, 34, 'Đầu nhăn', 'Crumpled', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found"><g class="badge" data-ans="2">' +
                D.rect(128, 152, 144, 48, '#dbeafe', GRID, 1.5, 8) +
                KL.svg.t(200, 184, '~6/20', '~6/20', { size: 22, weight: 800, fill: GRID }) +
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
      rule: q('Đọc từng hiện tượng trên màn hình điện thoại rồi chọn lời giải thích đúng nhất (A, B hay C).',
        'Read each touchscreen clue and pick the best explanation (A, B or C).'),
      cases: [
        {
          id: 'invisible',
          label: q('Lưới dây không thấy', 'Invisible wire grid'),
          prompt: q('Dưới mặt kính có cả tấm lưới dây dẫn điện mà mắt nhìn xuyên qua vẫn trong veo. Vì sao?',
            'A grid of conducting wires sits under the glass, yet you look straight through it clearly. Why?'),
          opts: [
            q('A. Dây làm bằng chất vừa dẫn điện vừa trong suốt', 'A. The wires use a material both conducting and clear'),
            q('B. Lưới dây chỉ nằm quanh viền nhựa, không ở giữa', 'B. The wires sit only in the plastic rim, not the middle'),
            q('C. Dây tự biến thành thuỷ tinh khi màn hình bật sáng', 'C. The wires turn into plain glass when lit up')
          ],
          answer: 0,
          why: q('Lưới dưới kính làm bằng lớp chất đặc biệt vừa dẫn điện vừa cho ánh sáng đi qua trong suốt.',
            'The grid is made of a special material that conducts electricity while letting light pass clearly.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.phone(140, 62, 100, 126, { grid: true }) +
              KL.svg.t(190, 28, 'Lưới trong suốt', 'Clear grid', { size: 22, weight: 700, fill: GRID });
            if (revealed) {
              b += '<g class="found">' + D.dot(330, 118, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(330, 126, 'A', 'A', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'pinch',
          label: q('Hai ngón phóng ảnh', 'Two-finger zoom'),
          prompt: q('Chụm hai ngón tay rồi tách ra trên màn hình thì tấm ảnh phóng to theo. Dấu này nói gì?',
            'Pinching two fingers apart on the screen zooms a photo smoothly. What does this show?'),
          opts: [
            q('A. Màn hình chỉ nhận được một điểm rồi tự đoán ngón hai', 'A. The screen reads one spot and guesses the second'),
            q('B. Máy đo riêng từng chỗ giao nên biết có cả hai ngón', 'B. The phone scans each crossing so it tracks both fingers'),
            q('C. Hai ngón tay tạo sức gió thổi tấm ảnh giãn rộng ra', 'C. Two fingers push air that stretches the photo')
          ],
          answer: 1,
          why: q('Mạch đo kiểm tra riêng từng chỗ giao trên lưới nên nhận cùng lúc hai hay nhiều ngón tay.',
            'Scanning every crossing independently lets the phone track two or more fingers at once.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.phone(134, 64, 104, 124, { grid: true }) +
              D.dot(166, 144, 8, '#fde047', AMBER, 1.8) +
              D.dot(208, 102, 8, '#fde047', AMBER, 1.8) +
              KL.svg.t(186, 28, 'Chạm 2 ngón', 'Two fingers', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found">' + D.dot(330, 118, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(330, 126, 'B', 'B', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'crack',
          label: q('Nứt liệt một dải', 'Cracked dead strip'),
          prompt: q('Màn hình bị rơi nứt; nguyên một dải dọc bấm hoài không ăn dù chỗ khác vẫn nhận. Vì sao?',
            'After a drop cracks the glass, one whole strip stops responding while other parts still work. Why?'),
          opts: [
            q('A. Chỗ nứt làm pin ở dải màn hình đó bị hết điện trước', 'A. The crack drained the battery only in that strip'),
            q('B. Dây dẫn trong suốt ở dải đó bị đứt nên mất mạch đo', 'B. Conducting wires in that strip broke so scans fail'),
            q('C. Dải đó tự khoá lại để tiết kiệm điện cho màn hình', 'C. That strip locked itself to save screen power')
          ],
          answer: 1,
          why: q('Vết nứt làm đứt đường dây dẫn mảnh ở dải đó khiến mạch không còn đo được chỗ giao dọc theo dải.',
            'The crack broke the fine conducting traces along that strip, cutting off measurements there.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.phone(134, 64, 104, 124, { grid: true }) +
              D.path('M146,84 L182,118 L168,142 L222,166', '#dc2626', 2.4) +
              KL.svg.t(186, 28, 'Màn hình nứt', 'Cracked glass', { size: 22, weight: 700, fill: '#dc2626' });
            if (revealed) {
              b += '<g class="found">' + D.dot(330, 118, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(330, 126, 'B', 'B', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'ear',
          label: q('Áp tai máy tự tối', 'Darkens at ear'),
          prompt: q('Đang nghe gọi, vừa áp điện thoại lên tai thì màn hình tự tắt tối thui. Dấu này nói gì?',
            'During a call, holding the phone to your ear turns the screen dark automatically. Why?'),
          opts: [
            q('A. Vành tai làm mặt kính bị mất sạch điện tích nên tắt', 'A. Your ear drains all screen charge so it shuts off'),
            q('B. Điện thoại bị nóng lên đột ngột nên buộc phải tắt', 'B. The phone overheated suddenly and shut itself off'),
            q('C. Một cảm biến khác tắt màn hình để má không bấm nhầm', 'C. A separate sensor turns it off to stop cheek taps')
          ],
          answer: 2,
          why: q('Cảm biến tiệm cận gần loa phát hiện máy đang áp sát tai và tạm tắt màn hình để tránh chạm nhầm.',
            'A proximity sensor near the earpiece detects your ear and turns the screen off to prevent accidental taps.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.phone(134, 64, 104, 124, { screen: '#1e293b' }) +
              KL.svg.t(186, 28, 'Áp lên tai', 'Held to ear', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found">' + D.dot(330, 118, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(330, 126, 'C', 'C', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'oldkiosk',
          label: q('Máy vé hai lớp mềm', 'Old soft-layer kiosk'),
          prompt: q('Màn hình máy bán vé đời cũ có hai lớp màng mềm, phải ấn lún xuống mới nhận. Dấu này nói gì?',
            'An older ticket kiosk has two soft layers you must press down until they meet. What does this show?'),
          opts: [
            q('A. Máy đó hỏng nặng nên phải ấn mạnh cho điện chạy', 'A. That kiosk is broken and needs hard pushing'),
            q('B. Màn hình đó dùng pin yếu hơn điện thoại ngày nay', 'B. That screen uses a weaker battery than phones'),
            q('C. Đó là loại màn hình khác, cần hai lớp chạm vào nhau', 'C. It is a different type where two layers must touch')
          ],
          answer: 2,
          why: q('Màn hình cảm ứng điện trở đời cũ hoạt động bằng lực ấn ép hai lớp màng dẫn chạm nhau, nên đeo găng vẫn ấn được.',
            'Older resistive screens work by pressing two flexible layers together, so even a gloved finger works.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.rect(108, 96, 156, 14, GLASS, GRID, 1.5, 4) +
              D.rect(108, 124, 156, 14, '#e2e8f0', SLATE, 1.5, 4) +
              KL.svg.arrow(186, 62, 186, 92, AMBER, 2.6) +
              KL.svg.t(186, 28, 'Hai lớp mềm', 'Two soft layers', { size: 22, weight: 700, fill: INK });
            if (revealed) {
              b += '<g class="found">' + D.dot(330, 118, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(330, 126, 'C', 'C', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        },
        {
          id: 'drawline',
          label: q('Rê tay nét vẽ liền', 'Smooth drawn stroke'),
          prompt: q('Rê nhanh ngón tay trên màn hình thì nét vẽ nối liền mượt mà theo đúng đường đi. Vì sao?',
            'Dragging your finger fast across the screen draws a smooth unbroken line right behind it. Why?'),
          opts: [
            q('A. Máy đo đi đo lại cả lưới rất nhiều lượt mỗi giây', 'A. The phone scans the whole grid many times each second'),
            q('B. Ngón tay để lại vệt mực trong suốt trên mặt kính', 'B. Your finger leaves an invisible ink trail on the glass'),
            q('C. Máy chỉ đo một lần rồi tự vẽ đoạn thẳng nối lại', 'C. The phone scans once and guesses the rest of the path')
          ],
          answer: 0,
          why: q('Mạch đo quét lại cả lưới hàng chục đến hàng trăm lượt mỗi giây nên bắt kịp từng vị trí ngón tay.',
            'Scanning the grid dozens to hundreds of times every second captures each finger position smoothly.'),
          draw: function (revealed) {
            var b = D.rect(0, 0, 400, 210, SOFT_BG, '#cbd5e1', 1.4, 12) +
              D.phone(134, 64, 104, 124, { grid: true }) +
              D.path('M152,160 Q180,104 218,92', AMBER, 3.2) +
              KL.svg.t(186, 28, 'Nét vẽ liền', 'Smooth line', { size: 22, weight: 700, fill: AMBER });
            if (revealed) {
              b += '<g class="found">' + D.dot(330, 118, 28, '#dcfce7', GREEN, 2) +
                KL.svg.t(330, 126, 'A', 'A', { size: 24, weight: 800, fill: GREEN }) + '</g>';
            }
            return b;
          }
        }
      ]
    }
  ];

  var NEED = 4;
  var TASKS = ['p8mh-t1', 'p8mh-t2'];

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
  KL.registerWidget('p8-touch-screen/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

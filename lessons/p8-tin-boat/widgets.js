/* Widget: p8-tin-boat/lab — Tàu thuỷ sắt tây / The tin toy boat
 * Hai trò đoán trước: 6 ca mỗi trò, cần đúng ngay lần đầu 4 ca.
 * Đáp án: Trò 1 [1, 0, 0, 2, 2, 1]; Trò 2 [1, 0, 2, 2, 1, 0].
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', WATER = '#bae6fd', GREEN = '#15803d',
    RED = '#dc2626', YELLOW = '#facc15', ORANGE = '#f97316', AMBER = '#d97706',
    SLATE = '#64748b', BOILER = '#94a3b8', LINE = '#334155';

  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) +
      '" fill="' + (fill || 'none') + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, r, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
      '" rx="' + (r || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') +
      '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw, extra) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill +
      '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function flame(cx, cy, sc) {
    var k = sc || 1;
    var d = 'M' + cx + ',' + (cy - 14 * k) +
      ' Q' + (cx + 9 * k) + ',' + (cy - 2 * k) + ' ' + cx + ',' + (cy + 8 * k) +
      ' Q' + (cx - 9 * k) + ',' + (cy - 2 * k) + ' ' + cx + ',' + (cy - 14 * k) + ' Z';
    return path(d, AMBER, 1.5, ORANGE);
  }
  function steam(cx, cy) {
    return dot(cx - 8, cy - 3, 5, '#ffffff', SLATE, 1.4) +
      dot(cx + 4, cy - 7, 6, '#ffffff', SLATE, 1.4) +
      dot(cx + 12, cy + 1, 5, '#ffffff', SLATE, 1.4);
  }
  function boat(x, y, sc, hullColor, withJet) {
    var k = sc || 1;
    var hc = hullColor || RED;
    var s = rect(x - 16 * k, y + 20 * k, 136 * k, 28 * k, WATER, 'none', 0, 4);
    var hull = 'M' + (x + 12 * k) + ',' + (y + 24 * k) +
      ' L' + (x + 98 * k) + ',' + (y + 24 * k) +
      ' L' + (x + 114 * k) + ',' + (y + 6 * k) +
      ' L' + (x + 6 * k) + ',' + (y + 6 * k) + ' Z';
    s += path(hull, LINE, 1.8, hc);
    s += path('M' + (x + 10 * k) + ',' + (y + 15 * k) + ' H' + (x + 104 * k), YELLOW, 3.2 * k);
    s += rect(x + 36 * k, y - 6 * k, 40 * k, 12 * k, BOILER, LINE, 1.6, 3);
    s += flame(x + 56 * k, y + 11 * k, 0.72 * k);
    s += path('M' + (x + 38 * k) + ',' + (y + 2 * k) + ' L' + (x + 16 * k) + ',' + (y + 28 * k) + ' H' + (x - 4 * k), SLATE, 2.8 * k);
    s += path('M' + (x + 38 * k) + ',' + (y + 6 * k) + ' L' + (x + 19 * k) + ',' + (y + 32 * k) + ' H' + (x - 4 * k), SLATE, 2.8 * k);
    if (withJet) s += S.arrow(x - 8 * k, y + 30 * k, x - 34 * k, y + 30 * k, BLUE, 3.2 * k);
    return s;
  }
  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|s|giây|phút|mL|lần|câu|viên)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|s|sec|min|mL|times?|cases?|balls?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function bi(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }

  var NEED = 4;
  var GAMES = [
    {
      id: 'g1',
      task: 'p8tl-t1',
      name: bi('Tàu chạy nhanh hay chậm?', 'Faster or slower boat?'),
      picks: [
        bi('Ít hơn 20 cm', 'Less than 20 cm'),
        bi('Gần như vẫn thế', 'About the same'),
        bi('Nhiều hơn 20 cm', 'More than 20 cm')
      ],
      cases: [
        {
          id: 'g1-0', answer: 1, tag: bi('Đổi màu sơn', 'New paint'),
          ask: bi('Giả sử chỉ sơn lại thân tàu mẫu từ đỏ sang xanh lá, giữ nguyên nặng và đèn. Mỗi giây tàu đi được bao nhiêu?', 'Suppose you only repaint the sample boat from red to green, keeping mass and lamp equal. How far per second?'),
          why: bi('Giả sử vẫn khoảng 20 cm mỗi giây: màu sơn thân tàu không đổi nhiệt ngọn đèn hay lực đẩy nước.', 'Still near 20 cm/s: hull paint colour changes neither lamp heat nor water push.'),
          pic: function (done) {
            var s = rect(24, 34, 156, 102, '#f8fafc', LINE, 2, 10) + boat(46, 72, 0.9, GREEN, false);
            if (!done) {
              s += rect(216, 34, 160, 102, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(296, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 34, 160, 102, '#eff6ff', BLUE, 2, 10, ' class="found"') +
                boat(248, 72, 0.85, GREEN, true);
            }
            return S.card(s + lab(200, 178, done ? 'vẫn khoảng 20 cm' : 'sơn tàu màu khác', done ? 'still ~20 cm' : 'repainted hull', done ? BLUE : INK), 210);
          }
        },
        {
          id: 'g1-1', answer: 0, tag: bi('Thêm bi sắt', 'Add steel balls'),
          ask: bi('Giả sử đặt thêm mấy viên bi sắt lên mũi tàu mẫu, đèn vẫn cháy như cũ. Mỗi giây tàu đi được bao nhiêu?', 'Suppose you load several steel balls onto the sample boat while the lamp stays equal. How far per second?'),
          why: bi('Giả sử ít hơn 20 cm mỗi giây: tàu nặng hơn và chìm sâu hơn nên lực đẩy cũ đẩy tàu chậm lại.', 'Less than 20 cm/s: a heavier boat sitting deeper moves slower under the same push.'),
          pic: function (done) {
            var s = rect(24, 34, 156, 102, '#f8fafc', LINE, 2, 10) + boat(46, 72, 0.9, RED, false) +
              dot(114, 70, 5, SLATE, INK, 1.2) + dot(124, 70, 5, SLATE, INK, 1.2) + dot(119, 62, 5, SLATE, INK, 1.2);
            if (!done) {
              s += rect(216, 34, 160, 102, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(296, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 34, 160, 102, '#eff6ff', BLUE, 2, 10, ' class="found"') +
                S.arrow(266, 86, 316, 86, AMBER, 4);
            }
            return S.card(s + lab(200, 178, done ? 'ít hơn 20 cm' : 'chở thêm bi sắt', done ? 'less than 20 cm' : 'added steel balls', done ? AMBER : INK), 210);
          }
        },
        {
          id: 'g1-2', answer: 0, tag: bi('Đèn cháy yếu', 'Dimmer lamp'),
          ask: bi('Giả sử hạ bấc để ngọn đèn tàu mẫu cháy yếu đi hẳn. Mỗi giây tàu đi được bao nhiêu?', 'Suppose the wick is lowered so the lamp burns much weaker. How far does the boat move per second?'),
          why: bi('Giả sử ít hơn 20 cm mỗi giây: nhiệt truyền vô nồi ít hơn nên hơi đẩy nước ra yếu hơn.', 'Less than 20 cm/s: less heat enters the boiler, so water jets push out weaker.'),
          pic: function (done) {
            var s = rect(24, 34, 156, 102, '#f8fafc', LINE, 2, 10) +
              rect(68, 66, 68, 22, BOILER, LINE, 1.8, 4) + flame(102, 104, 0.55);
            if (!done) {
              s += rect(216, 34, 160, 102, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(296, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 34, 160, 102, '#eff6ff', BLUE, 2, 10, ' class="found"') +
                S.arrow(266, 86, 316, 86, AMBER, 4);
            }
            return S.card(s + lab(200, 178, done ? 'ít hơn 20 cm' : 'đèn cháy yếu đi', done ? 'less than 20 cm' : 'weaker flame', done ? AMBER : INK), 210);
          }
        },
        {
          id: 'g1-3', answer: 2, tag: bi('Bỏ đồ nặng', 'Drop load'),
          ask: bi('Giả sử bỏ bớt món đồ trang trí nặng trên mũi tàu mẫu, giữ nguyên đèn. Mỗi giây tàu đi được bao nhiêu?', 'Suppose you remove a heavy ornament from the sample boat, keeping the lamp equal. How far per second?'),
          why: bi('Giả sử nhiều hơn 20 cm mỗi giây: tàu nhẹ hơn và ít cản nước hơn nên lực đẩy cũ đẩy nhanh hơn.', 'More than 20 cm/s: a lighter boat meets less water drag so the same push speeds it up.'),
          pic: function (done) {
            var s = rect(24, 34, 156, 102, '#f8fafc', LINE, 2, 10) + boat(46, 72, 0.9, RED, false) +
              S.arrow(118, 66, 118, 42, GREEN, 3);
            if (!done) {
              s += rect(216, 34, 160, 102, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(296, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 34, 160, 102, '#f0fdf4', GREEN, 2, 10, ' class="found"') +
                S.arrow(238, 86, 354, 86, GREEN, 4.5);
            }
            return S.card(s + lab(200, 178, done ? 'nhiều hơn 20 cm' : 'bỏ bớt đồ nặng', done ? 'more than 20 cm' : 'removed heavy load', done ? GREEN : INK), 210);
          }
        },
        {
          id: 'g1-4', answer: 2, tag: bi('Thân thon trơn', 'Sleek hull'),
          ask: bi('Giả sử vẫn cùng nặng và đèn nhưng gò thân tàu thon nhọn và đánh nhẵn trơn hơn. Mỗi giây tàu đi được bao nhiêu?', 'Suppose the hull has the same mass and lamp, yet is shaped sleeker and smoother. How far per second?'),
          why: bi('Giả sử nhiều hơn 20 cm mỗi giây: thân thon trơn giảm lực cản của nước nên tàu lướt nhanh hơn.', 'More than 20 cm/s: a sleek smooth hull reduces water drag so the boat glides faster.'),
          pic: function (done) {
            var s = rect(24, 34, 156, 102, '#f8fafc', LINE, 2, 10) +
              rect(34, 92, 136, 30, WATER, 'none', 0, 4) +
              path('M48,96 L146,96 L166,78 L42,78 Z', LINE, 1.8, RED) +
              path('M46,87 H156', YELLOW, 2.8);
            if (!done) {
              s += rect(216, 34, 160, 102, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(296, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 34, 160, 102, '#f0fdf4', GREEN, 2, 10, ' class="found"') +
                S.arrow(238, 86, 354, 86, GREEN, 4.5);
            }
            return S.card(s + lab(200, 178, done ? 'nhiều hơn 20 cm' : 'thân thon và trơn', done ? 'more than 20 cm' : 'sleeker smooth hull', done ? GREEN : INK), 210);
          }
        },
        {
          id: 'g1-5', answer: 1, tag: bi('Đổi lá cờ', 'Swap flag'),
          ask: bi('Giả sử chỉ đổi lá cờ giấy nhỏ trên tàu mẫu sang lá cờ giấy khác cùng cỡ, cùng nặng. Mỗi giây tàu đi được bao nhiêu?', 'Suppose you swap the small paper flag for another paper flag of identical size and mass. How far per second?'),
          why: bi('Giả sử vẫn khoảng 20 cm mỗi giây: lá cờ cùng cỡ không làm đổi lực đẩy hay lực cản nước.', 'Still near 20 cm/s: a same-sized paper flag changes neither thrust nor water drag.'),
          pic: function (done) {
            var s = rect(24, 34, 156, 102, '#f8fafc', LINE, 2, 10) + boat(46, 74, 0.85, RED, false) +
              path('M118,74 V46', LINE, 2) + path('M118,46 L140,53 L118,60 Z', BLUE, 1.4, BLUE);
            if (!done) {
              s += rect(216, 34, 160, 102, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(296, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 34, 160, 102, '#eff6ff', BLUE, 2, 10, ' class="found"') +
                boat(248, 74, 0.85, RED, true);
            }
            return S.card(s + lab(200, 178, done ? 'vẫn khoảng 20 cm' : 'đổi cờ cùng cỡ', done ? 'still ~20 cm' : 'swap same-size flag', done ? BLUE : INK), 210);
          }
        }
      ]
    },
    {
      id: 'g2',
      task: 'p8tl-t2',
      name: bi('Ai làm việc này?', 'Who does this job?'),
      picks: [
        bi('A · Ngọn đèn', 'A · Tiny lamp'),
        bi('B · Hơi nước', 'B · Steam'),
        bi('C · Hai cái ống', 'C · Two pipes')
      ],
      cases: [
        {
          id: 'g2-0', answer: 0, tag: bi('Cấp nhiệt nồi', 'Heats boiler'),
          ask: bi('Thứ nào cung cấp nhiệt năng cho cái nồi hơi kim loại nằm trong lòng tàu?', 'Which one supplies thermal energy to the flat metal boiler inside the boat?'),
          why: bi('Ngọn đèn: dầu cháy tạo nhiệt năng truyền thẳng lên đáy nồi hơi kim loại.', 'Tiny lamp: burning oil transfers thermal energy straight into the metal boiler.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, '#f8fafc', LINE, 2, 10) +
              rect(146, 48, 108, 30, BOILER, LINE, 2, 6);
            if (done) s += flame(200, 114, 1.1) + rect(170, 92, 60, 40, 'none', ORANGE, 2.5, 6, ' class="found"');
            else s += S.t(200, 122, '?', '?', { size: 30, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'A · ngọn đèn cấp nhiệt' : 'ai truyền nhiệt cho nồi?', done ? 'A · lamp heats boiler' : 'what heats the boiler?', done ? ORANGE : INK), 210);
          }
        },
        {
          id: 'g2-1', answer: 2, tag: bi('Dẫn tia nước', 'Guides jet'),
          ask: bi('Bộ phận nào dẫn tia nước bị đẩy đi thẳng về phía đuôi tàu dưới mặt nước?', 'Which part guides the pushed water jet straight toward the stern underwater?'),
          why: bi('Hai cái ống: nối từ nồi hơi ra đuôi tàu dưới mặt nước, hướng tia nước phun thẳng ra sau.', 'Two pipes: they run from the boiler to the underwater stern, aiming the jet backward.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, '#f8fafc', LINE, 2, 10) +
              rect(34, 102, 332, 34, WATER, 'none', 0, 4) +
              rect(236, 48, 74, 30, BOILER, LINE, 2, 5) + S.arrow(102, 118, 52, 118, BLUE, 4);
            if (done) s += path('M236,64 L170,114 H114', SLATE, 4.5) + path('M236,72 L176,122 H114', SLATE, 4.5) + rect(112, 60, 126, 66, 'none', GREEN, 2.5, 6, ' class="found"');
            else s += S.t(156, 82, '?', '?', { size: 30, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'C · hai ống dẫn tia nước' : 'ai dẫn tia nước ra đuôi?', done ? 'C · pipes guide the jet' : 'what guides the rear jet?', done ? GREEN : INK), 210);
          }
        },
        {
          id: 'g2-2', answer: 2, tag: bi('Đưa nước vô', 'Draws water'),
          ask: bi('Bộ phận nào cho nước ngoài chậu đi trở vô khi hơi ngưng tụ và áp suất nồi giảm?', 'Which part lets water from the basin flow back in when steam condenses?'),
          why: bi('Hai cái ống: miệng ống ngập dưới nước nên khi áp suất trong nồi giảm, nước theo ống vào lại.', 'Two pipes: their openings stay underwater, letting basin water flow back in as pressure drops.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, '#f8fafc', LINE, 2, 10) +
              rect(34, 102, 332, 34, WATER, 'none', 0, 4) +
              rect(236, 48, 74, 30, BOILER, LINE, 2, 5) + S.arrow(56, 118, 106, 118, BLUE, 4);
            if (done) s += path('M236,64 L170,114 H114', SLATE, 4.5) + path('M236,72 L176,122 H114', SLATE, 4.5) + rect(112, 60, 126, 66, 'none', GREEN, 2.5, 6, ' class="found"');
            else s += S.t(156, 82, '?', '?', { size: 30, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'C · hai ống đưa nước vô' : 'nước chậu vô theo đâu?', done ? 'C · pipes draw water in' : 'where does water enter?', done ? GREEN : INK), 210);
          }
        },
        {
          id: 'g2-3', answer: 1, tag: bi('Đẩy nước ra', 'Pushes water'),
          ask: bi('Thứ nào nở mạnh trong nồi hơi rồi đẩy cột nước trong ống phun ra phía sau?', 'Which one expands sharply inside the boiler and pushes water out the rear pipes?'),
          why: bi('Hơi nước: nước hoá hơi nở lớn hơn rất nhiều nên đẩy nước trong ống phun mạnh ra sau.', 'Steam: vaporising water expands greatly, pushing the water in the pipes straight out.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, '#f8fafc', LINE, 2, 10) +
              rect(136, 56, 86, 44, BOILER, LINE, 2, 6) + S.arrow(126, 78, 66, 78, BLUE, 4);
            if (done) s += steam(176, 78) + rect(136, 56, 86, 44, 'none', BLUE, 2.5, 6, ' class="found"');
            else s += S.t(290, 90, '?', '?', { size: 34, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'B · hơi nước đẩy nước ra' : 'ai đẩy nước ra khỏi ống?', done ? 'B · steam pushes water' : 'what pushes water out?', done ? BLUE : INK), 210);
          }
        },
        {
          id: 'g2-4', answer: 1, tag: bi('Nở chiếm chỗ', 'Expands big'),
          ask: bi('Thứ nào nở ra chiếm nhiều chỗ hơn nước lỏng rất nhiều khi nồi hơi nóng lên?', 'Which one expands to take up far more space than liquid water when heated?'),
          why: bi('Hơi nước: cùng lượng nước nhưng khi hoá hơi thì nở rộng chiếm nhiều chỗ gấp nhiều lần.', 'Steam: liquid water turning into steam expands to fill far more space.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, '#f8fafc', LINE, 2, 10) +
              dot(102, 88, 10, BLUE, INK, 1.5) + S.arrow(128, 88, 198, 88, LINE, 3.5);
            if (done) s += steam(268, 88) + rect(232, 58, 76, 58, 'none', BLUE, 2.5, 6, ' class="found"');
            else s += S.t(268, 98, '?', '?', { size: 34, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'B · hơi nước nở chiếm chỗ' : 'ai nở chiếm nhiều chỗ?', done ? 'B · steam expands wide' : 'what expands far more?', done ? BLUE : INK), 210);
          }
        },
        {
          id: 'g2-5', answer: 0, tag: bi('Giữ nồi nóng', 'Keeps hot'),
          ask: bi('Thứ nào giữ cho nồi hơi nóng liên tục để nhịp phun và hút cứ lặp lại mãi?', 'Which one keeps the boiler hot continuously so push-pull pulses repeat?'),
          why: bi('Ngọn đèn: cháy đều dưới đáy nồi nên mỗi khi nước mới vào, nồi lại nóng lên ngay.', 'Tiny lamp: steady burning under the boiler reheats incoming water over and over.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, '#f8fafc', LINE, 2, 10) +
              rect(146, 48, 108, 30, BOILER, LINE, 2, 6);
            if (done) s += flame(200, 114, 1.1) + S.arrow(200, 96, 200, 84, ORANGE, 3) + rect(170, 92, 60, 40, 'none', ORANGE, 2.5, 6, ' class="found"');
            else s += S.t(200, 122, '?', '?', { size: 30, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'A · ngọn đèn giữ nồi nóng' : 'ai giữ nồi nóng liên tục?', done ? 'A · lamp keeps it hot' : 'what keeps it hot?', done ? ORANGE : INK), 210);
          }
        }
      ]
    }
  ];

  function mount(host, ctx) {
    var h = KL.ui.h, t = KL.ui.bi, clear = KL.ui.clear;
    var gi = 0, ci = 0;
    var right = [{}, {}], lock = [{}, {}], shown = [{}, {}], lastLock = [null, null], doneSent = [false, false];

    var modeRow = h('div', { class: 'wk-seg', 'data-role': 'mode' });
    var caseRow = h('div', { class: 'wk-seg', 'data-role': 'case' });
    var picBox = h('div', { 'data-role': 'picture' });
    var askBox = h('p', { class: 'wk-msg', 'data-role': 'ask' });
    var pickRow = h('div', { class: 'wk-seg', 'data-role': 'pick' });
    var msgBox = h('p', { class: 'wk-msg', 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = h('button', { type: 'button', 'data-value': String(i) }, t(g.name));
      b.addEventListener('click', function () { gi = i; ci = 0; render(null); });
      modeRow.appendChild(b);
      return b;
    });
    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', function () { ci = i; render(null); });
      caseRow.appendChild(b);
      return b;
    });
    var pickBtns = [0, 1, 2].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', function () { onPick(i); });
      pickRow.appendChild(b);
      return b;
    });

    clear(host);
    host.appendChild(modeRow);
    host.appendChild(caseRow);
    host.appendChild(picBox);
    host.appendChild(askBox);
    host.appendChild(pickRow);
    host.appendChild(msgBox);

    function countRight(g) { return Object.keys(right[g]).length; }

    function unlockOld(g, currentId) {
      var unlocked = false;
      Object.keys(lock[g]).forEach(function (id) {
        if (id !== currentId && lock[g][id]) {
          delete lock[g][id];
          delete shown[g][id];
          unlocked = true;
        }
      });
      return unlocked;
    }

    function onPick(p) {
      var G = GAMES[gi], C = G.cases[ci], id = C.id;
      if (shown[gi][id]) {
        render(bi('Câu này đã hiện kết quả rồi. Con chọn câu khác để đoán nhé.', 'This case already showed its result. Pick another case to guess.'));
        return;
      }
      shown[gi][id] = true;
      if (p === C.answer) {
        var unlocked = unlockOld(gi, id);
        right[gi][id] = true;
        var n = countRight(gi);
        var note = bi('Chuẩn rồi! ' + C.why.vi + ' (' + n + '/' + NEED + ' câu đúng lần đầu).',
          'Spot on! ' + C.why.en + ' (' + n + '/' + NEED + ' right on first guess).');
        if (unlocked) {
          note = bi('Chuẩn rồi! ' + C.why.vi + ' Câu khoá trước đã mở lại rồi (' + n + '/' + NEED + ').',
            'Spot on! ' + C.why.en + ' The earlier locked case is unlocked again (' + n + '/' + NEED + ').');
        }
        if (n >= NEED && !doneSent[gi]) {
          doneSent[gi] = true;
          ctx.done(G.task);
        }
        render(note);
      } else {
        lock[gi][id] = true;
        lastLock[gi] = id;
        var allLocked = G.cases.every(function (x) { return lock[gi][x.id] || right[gi][x.id]; });
        if (allLocked) {
          G.cases.forEach(function (x) {
            if (lock[gi][x.id]) { delete lock[gi][x.id]; delete shown[gi][x.id]; }
          });
          render(bi('Chưa khớp. ' + C.why.vi + ' Các câu sai đã mở lại, con bấm thử lại nhé.',
            'Not quite. ' + C.why.en + ' Missed cases are unlocked again—tap one to retry.'));
        } else {
          render(bi('Chưa khớp. ' + C.why.vi + ' Câu này tạm khoá; đoán một câu khác sẽ mở lại.',
            'Not quite. ' + C.why.en + ' This case is locked for now; guess another case to unlock it.'));
        }
      }
    }

    function render(note) {
      var G = GAMES[gi], C = G.cases[ci], id = C.id;
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === gi ? 'true' : 'false'); });
      caseBtns.forEach(function (b, i) {
        var x = G.cases[i];
        clear(b);
        b.appendChild(t(x.tag));
        b.setAttribute('aria-pressed', i === ci ? 'true' : 'false');
        b.setAttribute('data-mark', right[gi][x.id] ? 'ok' : (lock[gi][x.id] ? 'lock' : ''));
      });
      pickBtns.forEach(function (b, i) {
        clear(b);
        b.appendChild(t(G.picks[i]));
      });
      picBox.innerHTML = C.pic(!!shown[gi][id]);
      clear(askBox);
      askBox.appendChild(t(C.ask));
      clear(msgBox);
      if (note) {
        msgBox.appendChild(t(note));
      } else if (shown[gi][id]) {
        msgBox.appendChild(t(bi('Câu này đã hiện kết quả: ' + C.why.vi, 'Result already shown: ' + C.why.en)));
      } else {
        msgBox.appendChild(t(bi('Con đoán một lựa chọn bên trên rồi mới thấy kết quả.', 'Guess one option above to reveal the result.')));
      }
    }

    render(null);
  }

  mount.model = {
    marks: ['ok', 'lock'],
    GAMES: GAMES,
    NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, flame: flame, steam: steam, boat: boat }
  };
  KL.registerWidget('p8-tin-boat/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

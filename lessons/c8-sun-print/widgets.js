/* Widget: c8-sun-print/lab — Tranh in bằng nắng / Sun prints
 * Hai trò đoán trước: 6 ca mỗi trò, cần đúng ngay lần đầu 4 ca.
 * Đáp án: Trò 1 [1, 0, 0, 2, 2, 1]; Trò 2 [0, 2, 2, 1, 1, 0].
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', DARKBLUE = '#1e3a8a', GREEN = '#16a34a',
    RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    PAPER = '#ecfccb', TRAY = '#bae6fd', SUN = '#facc15', SALT = '#eab308';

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
  function oval(cx, cy, rx, ry, fill, stroke, sw, extra) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry +
      '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function sun(cx, cy, r) {
    var s = dot(cx, cy, r, SUN, AMBER, 1.8);
    var rays = [
      [cx, cy - r - 3, cx, cy - r - 11],
      [cx, cy + r + 3, cx, cy + r + 11],
      [cx - r - 3, cy, cx - r - 11, cy],
      [cx + r + 3, cy, cx + r + 11, cy],
      [cx - r - 2, cy - r - 2, cx - r - 8, cy - r - 8],
      [cx + r + 2, cy - r - 2, cx + r + 8, cy - r - 8],
      [cx - r - 2, cy + r + 2, cx - r - 8, cy + r + 8],
      [cx + r + 2, cy + r + 2, cx + r + 8, cy + r + 8]
    ];
    rays.forEach(function (v) { s += path('M' + v[0] + ',' + v[1] + ' L' + v[2] + ',' + v[3], AMBER, 2.2); });
    return s;
  }
  function leafShape(cx, cy, fill, stroke, sc) {
    var k = sc || 1;
    var d = 'M' + cx + ',' + (cy - 22 * k) +
      ' Q' + (cx + 18 * k) + ',' + (cy - 6 * k) + ' ' + cx + ',' + (cy + 20 * k) +
      ' Q' + (cx - 18 * k) + ',' + (cy - 6 * k) + ' ' + cx + ',' + (cy - 22 * k) + ' Z';
    var vein = path('M' + cx + ',' + (cy - 14 * k) + ' V' + (cy + 24 * k), stroke || '#14532d', 1.6);
    return path(d, stroke || '#14532d', 1.8, fill) + vein;
  }
  function paper(x, y, w, h, exposed, withLeaf, extra) {
    var fill = exposed ? DARKBLUE : PAPER;
    var s = rect(x, y, w, h, fill, LINE, 2, 6, extra);
    if (withLeaf) {
      var cx = x + w / 2, cy = y + h / 2;
      s += leafShape(cx, cy, exposed ? '#ffffff' : GREEN, exposed ? DARKBLUE : '#14532d', 0.85);
    }
    return s;
  }
  function tray(x, y, w, h, rimColor) {
    return rect(x, y, w, h, TRAY, rimColor || BLUE, 2.5, 8) +
      path('M' + (x + 12) + ',' + (y + h * 0.45) + ' Q' + (x + w * 0.3) + ',' + (y + h * 0.35) + ' ' + (x + w * 0.5) + ',' + (y + h * 0.45) +
        ' Q' + (x + w * 0.7) + ',' + (y + h * 0.55) + ' ' + (x + w - 12) + ',' + (y + h * 0.45), BLUE, 1.8);
  }
  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|mức|câu|lớp|tờ|lần|g|ngày)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (min|level|cases?|coats?|sheets?|times?|g|days?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function bi(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }

  var NEED = 4;
  var GAMES = [
    {
      id: 'g1',
      task: 'c8vd-t1',
      name: bi('Xanh đậm hay nhạt?', 'Darker or lighter blue?'),
      picks: [
        bi('Nhạt hơn mức 5', 'Lighter than 5'),
        bi('Gần như vẫn thế', 'About the same'),
        bi('Đậm hơn mức 5', 'Darker than 5')
      ],
      cases: [
        {
          id: 'g1-0', answer: 1, tag: bi('Khay inox', 'Steel tray'),
          ask: bi('Giả sử vẫn phơi 15 phút như mẫu, chỉ đổi khay nước rửa từ nhựa sang inox. Màu xanh ra sao?', 'Suppose you still expose 15 min like the sample, changing only the rinse tray from plastic to steel. How is the blue?'),
          why: bi('Giả sử vẫn khoảng mức 5: khay nhựa hay inox đều chứa nước sạch, không đổi phản ứng của ánh nắng.', 'Still near level 5: plastic or steel trays both hold clean water and do not alter the sun reaction.'),
          pic: function (done) {
            var s = tray(28, 36, 150, 100, SLATE) + paper(66, 56, 74, 58, false, true);
            if (!done) {
              s += rect(216, 36, 156, 100, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(294, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 36, 156, 100, '#eff6ff', BLUE, 2, 10, ' class="found"') +
                paper(256, 54, 76, 62, true, true);
            }
            return S.card(s + lab(200, 178, done ? 'vẫn mức 5' : 'đổi sang khay inox', done ? 'still level 5' : 'switch to steel tray', done ? BLUE : INK), 210);
          }
        },
        {
          id: 'g1-1', answer: 0, tag: bi('Phơi 3 phút', '3 min sun'),
          ask: bi('Giả sử đem phơi dưới cùng nắng mẫu nhưng chỉ phơi 3 phút thay vì 15 phút. Màu xanh ra sao?', 'Suppose you expose under the same sun for only 3 min instead of 15 min. How is the blue?'),
          why: bi('Giả sử nhạt hơn mức 5: thời gian ngắn nên ít ánh nắng tới giấy, chất xanh sinh ra ít hơn.', 'Lighter than level 5: less time means less sunlight reaches the paper, forming less blue product.'),
          pic: function (done) {
            var s = rect(28, 36, 150, 100, '#fffbeb', AMBER, 2, 10) + sun(70, 74, 14) + paper(102, 58, 62, 56, false, true);
            if (!done) {
              s += rect(216, 36, 156, 100, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(294, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 36, 156, 100, '#eff6ff', BLUE, 2, 10, ' class="found"') +
                rect(256, 54, 76, 62, '#93c5fd', LINE, 2, 6) + leafShape(294, 85, '#ffffff', BLUE, 0.85);
            }
            return S.card(s + lab(200, 178, done ? 'nhạt hơn mức 5' : 'chỉ phơi 3 phút', done ? 'lighter than 5' : 'only 3 min in sun', done ? BLUE : INK), 210);
          }
        },
        {
          id: 'g1-2', answer: 0, tag: bi('Bóng râm', 'In shade'),
          ask: bi('Giả sử vẫn để 15 phút nhưng đặt tờ giấy trong bóng râm thay vì ngoài nắng. Màu xanh ra sao?', 'Suppose you still wait 15 min, but place the sheet in the shade instead of sunlight. How is the blue?'),
          why: bi('Giả sử nhạt hơn mức 5: trong bóng râm ánh nắng yếu hơn nhiều nên phản ứng tạo chất xanh rất ít.', 'Lighter than level 5: shade blocks strong sunlight so very little blue product forms.'),
          pic: function (done) {
            var s = rect(28, 36, 150, 100, '#e2e8f0', SLATE, 2, 10) +
              oval(80, 62, 34, 16, '#94a3b8', SLATE, 1.6) + paper(74, 74, 64, 52, false, true);
            if (!done) {
              s += rect(216, 36, 156, 100, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(294, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 36, 156, 100, '#eff6ff', BLUE, 2, 10, ' class="found"') +
                rect(256, 54, 76, 62, '#bfdbfe', LINE, 2, 6) + leafShape(294, 85, '#ffffff', BLUE, 0.85);
            }
            return S.card(s + lab(200, 178, done ? 'nhạt hơn mức 5' : 'để trong bóng râm', done ? 'lighter than 5' : 'placed in shade', done ? BLUE : INK), 210);
          }
        },
        {
          id: 'g1-3', answer: 2, tag: bi('Quét thêm lớp', 'Extra coat'),
          ask: bi('Giả sử giấy được quét thêm một lớp dung dịch muối sắt rồi phơi 15 phút như mẫu. Màu xanh ra sao?', 'Suppose the paper gets an extra coat of iron salt solution, then 15 min in sun. How is the blue?'),
          why: bi('Giả sử đậm hơn mức 5: có thêm chất phản ứng trên mặt giấy nên sinh ra nhiều chất xanh hơn.', 'Darker than level 5: extra iron salt reactant on the paper forms more dark-blue product.'),
          pic: function (done) {
            var s = rect(28, 36, 150, 100, '#f0fdf4', GREEN, 2, 10) +
              paper(62, 54, 82, 64, false, false) +
              dot(82, 74, 5, SALT, AMBER, 1) + dot(103, 74, 5, SALT, AMBER, 1) + dot(124, 74, 5, SALT, AMBER, 1) +
              dot(82, 98, 5, SALT, AMBER, 1) + dot(103, 98, 5, SALT, AMBER, 1) + dot(124, 98, 5, SALT, AMBER, 1);
            if (!done) {
              s += rect(216, 36, 156, 100, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(294, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 36, 156, 100, '#eff6ff', BLUE, 2, 10, ' class="found"') +
                rect(256, 54, 76, 62, '#172554', LINE, 2, 6) + leafShape(294, 85, '#ffffff', DARKBLUE, 0.85);
            }
            return S.card(s + lab(200, 178, done ? 'đậm hơn mức 5' : 'quét thêm một lớp', done ? 'darker than 5' : 'add extra coat', done ? DARKBLUE : INK), 210);
          }
        },
        {
          id: 'g1-4', answer: 2, tag: bi('Nắng gắt hơn', 'Stronger sun'),
          ask: bi('Giả sử vẫn phơi 15 phút nhưng đem phơi lúc nắng gắt hơn hẳn so với mẫu. Màu xanh ra sao?', 'Suppose you still expose 15 min, but under much stronger sunlight than the sample. How is the blue?'),
          why: bi('Giả sử đậm hơn mức 5: nắng gắt mang nhiều năng lượng ánh sáng hơn nên tạo nhiều chất xanh hơn.', 'Darker than level 5: stronger sunlight delivers more light energy, forming more blue product.'),
          pic: function (done) {
            var s = rect(28, 36, 150, 100, '#fef3c7', AMBER, 2, 10) + sun(70, 74, 18) + paper(108, 58, 58, 56, false, true);
            if (!done) {
              s += rect(216, 36, 156, 100, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(294, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 36, 156, 100, '#eff6ff', BLUE, 2, 10, ' class="found"') +
                rect(256, 54, 76, 62, '#172554', LINE, 2, 6) + leafShape(294, 85, '#ffffff', DARKBLUE, 0.85);
            }
            return S.card(s + lab(200, 178, done ? 'đậm hơn mức 5' : 'phơi lúc nắng gắt', done ? 'darker than 5' : 'under stronger sun', done ? DARKBLUE : INK), 210);
          }
        },
        {
          id: 'g1-5', answer: 1, tag: bi('Đổi kẹp phơi', 'Swap clips'),
          ask: bi('Giả sử vẫn phơi 15 phút như mẫu, chỉ đổi kẹp phơi giấy từ kẹp gỗ sang kẹp nhựa ở mép. Màu xanh ra sao?', 'Suppose you still expose 15 min, swapping only the edge drying clip from wood to plastic. How is the blue?'),
          why: bi('Giả sử vẫn khoảng mức 5: loại kẹp giữ mép giấy không làm đổi lượng ánh nắng hay hai muối sắt.', 'Still near level 5: the clip holding the edge changes neither sunlight nor the iron salts.'),
          pic: function (done) {
            var s = rect(28, 36, 150, 100, '#f8fafc', LINE, 2, 10) +
              paper(66, 58, 74, 58, false, true) +
              rect(68, 44, 16, 20, AMBER, LINE, 1.4, 3) + rect(122, 44, 16, 20, RED, LINE, 1.4, 3);
            if (!done) {
              s += rect(216, 36, 156, 100, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(294, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 36, 156, 100, '#eff6ff', BLUE, 2, 10, ' class="found"') +
                paper(256, 54, 76, 62, true, true);
            }
            return S.card(s + lab(200, 178, done ? 'vẫn mức 5' : 'đổi loại kẹp phơi', done ? 'still level 5' : 'swap drying clip', done ? BLUE : INK), 210);
          }
        }
      ]
    },
    {
      id: 'g2',
      task: 'c8vd-t2',
      name: bi('Ai làm việc này?', 'Who does this job?'),
      picks: [
        bi('A · Ánh nắng', 'A · Sunlight'),
        bi('B · Nước rửa', 'B · Rinse water'),
        bi('C · Chiếc lá', 'C · The leaf')
      ],
      cases: [
        {
          id: 'g2-0', answer: 0, tag: bi('Cấp năng lượng', 'Gives energy'),
          ask: bi('Thứ nào cung cấp năng lượng cho phản ứng hoá học giữa hai muối sắt trên giấy?', 'Which one supplies energy for the chemical reaction between the two iron salts?'),
          why: bi('Ánh nắng: tia sáng mặt trời, nhất là tia tử ngoại, cung cấp năng lượng cho phản ứng xảy ra.', 'Sunlight: solar rays, especially ultraviolet light, supply the energy driving the reaction.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, '#f8fafc', LINE, 2, 10) +
              dot(110, 88, 12, SALT, AMBER, 1.8) +
              S.arrow(140, 88, 250, 88, BLUE, 4) +
              rect(272, 74, 28, 28, BLUE, DARKBLUE, 1.8, 4);
            if (done) s += sun(195, 58, 13) + rect(166, 38, 58, 40, 'none', AMBER, 2, 6, ' class="found"');
            return S.card(s + lab(200, 178, done ? 'A · ánh nắng cấp năng lượng' : 'ai cấp năng lượng phản ứng?', done ? 'A · sunlight gives energy' : 'what powers the reaction?', done ? AMBER : INK), 210);
          }
        },
        {
          id: 'g2-1', answer: 2, tag: bi('Che mặt giấy', 'Blocks paper'),
          ask: bi('Thứ nào che bớt một phần mặt giấy để ánh sáng không chiếu tới hai muối sắt bên dưới?', 'Which one covers part of the paper so sunlight cannot reach the salts underneath?'),
          why: bi('Chiếc lá: đặt trên mặt giấy nên chặn ánh sáng, giữ nguyên hai muối sắt ở chỗ bị che.', 'The leaf: resting on the paper, it blocks sunlight and leaves the salts underneath unchanged.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, '#f8fafc', LINE, 2, 10) +
              paper(146, 54, 108, 68, false, false);
            if (done) s += leafShape(200, 88, GREEN, '#14532d', 1) + rect(146, 54, 108, 68, 'none', GREEN, 2.5, 6, ' class="found"');
            else s += S.t(200, 98, '?', '?', { size: 34, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'C · chiếc lá che mặt giấy' : 'ai che phần mặt giấy?', done ? 'C · leaf blocks sunlight' : 'what covers the paper?', done ? GREEN : INK), 210);
          }
        },
        {
          id: 'g2-2', answer: 2, tag: bi('Hình vùng trắng', 'White shape'),
          ask: bi('Thứ nào quyết định hình dạng vùng trắng hiện ra giữa nền xanh đậm của bức tranh?', 'Which one decides the shape of the white area on the dark-blue print?'),
          why: bi('Chiếc lá: đường viền chiếc lá che tới đâu thì vùng trắng còn lại có đúng hình dáng tới đó.', 'The leaf: wherever its outline blocks light, the white shape matches it exactly.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, '#f8fafc', LINE, 2, 10) +
              rect(146, 54, 108, 68, DARKBLUE, LINE, 2, 6);
            if (done) s += leafShape(200, 88, '#ffffff', DARKBLUE, 1) + rect(146, 54, 108, 68, 'none', GREEN, 2.5, 6, ' class="found"');
            else s += S.t(200, 98, '?', '?', { size: 34, weight: 800, fill: '#ffffff' });
            return S.card(s + lab(200, 178, done ? 'C · chiếc lá tạo hình trắng' : 'ai quyết định hình trắng?', done ? 'C · leaf sets white shape' : 'what sets the white shape?', done ? GREEN : INK), 210);
          }
        },
        {
          id: 'g2-3', answer: 1, tag: bi('Hoà tan muối', 'Dissolves salt'),
          ask: bi('Thứ nào hoà tan phần hai muối sắt chưa phản ứng còn nằm lại trên tờ giấy?', 'Which one dissolves the leftover unreacted iron salts still on the paper?'),
          why: bi('Nước rửa: hai muối sắt ban đầu tan được trong nước, còn chất xanh mới sinh ra thì không tan.', 'Rinse water: the starting iron salts dissolve in water, while the new blue product does not.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, '#f8fafc', LINE, 2, 10) +
              dot(132, 88, 9, SALT, AMBER, 1.6) + dot(268, 88, 9, SALT, AMBER, 1.6);
            if (done) s += tray(116, 48, 168, 80, BLUE) + dot(156, 88, 6, SALT, AMBER, 1.2) + dot(244, 88, 6, SALT, AMBER, 1.2) + rect(116, 48, 168, 80, 'none', BLUE, 2.5, 8, ' class="found"');
            else s += S.t(200, 98, '?', '?', { size: 34, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'B · nước rửa hoà tan muối' : 'ai hoà tan muối còn thừa?', done ? 'B · water dissolves salt' : 'what dissolves extra salt?', done ? BLUE : INK), 210);
          }
        },
        {
          id: 'g2-4', answer: 1, tag: bi('Cuốn muối đi', 'Washes away'),
          ask: bi('Thứ nào cuốn phần muối thừa ra khỏi giấy, để lại phần xanh đậm bám chặt?', 'Which one washes the extra salts off the paper, leaving dark blue firmly behind?'),
          why: bi('Nước rửa: dòng nước sạch cuốn muối tan trôi đi, chỉ giữ chất xanh không tan trên mặt giấy.', 'Rinse water: clean water carries dissolved salts away, leaving insoluble blue on the paper.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, '#f8fafc', LINE, 2, 10) +
              rect(112, 54, 90, 68, DARKBLUE, LINE, 2, 6) + S.arrow(212, 88, 286, 88, BLUE, 4);
            if (done) s += dot(310, 88, 9, SALT, AMBER, 1.6) + rect(112, 54, 90, 68, 'none', BLUE, 2.5, 6, ' class="found"');
            else s += S.t(310, 98, '?', '?', { size: 34, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'B · nước rửa cuốn muối đi' : 'ai cuốn muối thừa đi?', done ? 'B · water washes it off' : 'what rinses salts away?', done ? BLUE : INK), 210);
          }
        },
        {
          id: 'g2-5', answer: 0, tag: bi('Tạo chất xanh', 'Makes blue'),
          ask: bi('Thứ nào làm chỗ hở trên tờ giấy sinh ra chất mới màu xanh đậm không tan?', 'Which one makes the exposed part of the sheet form an insoluble dark-blue product?'),
          why: bi('Ánh nắng: chỗ hở nhận ánh sáng mặt trời nên hai muối sắt phản ứng thành chất xanh không tan.', 'Sunlight: exposed paper receives sunlight, turning the two iron salts into insoluble blue.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, '#f8fafc', LINE, 2, 10) +
              rect(146, 54, 108, 68, done ? DARKBLUE : PAPER, LINE, 2, 6);
            if (done) s += sun(86, 78, 15) + rect(146, 54, 108, 68, 'none', AMBER, 2.5, 6, ' class="found"');
            else s += S.t(200, 98, '?', '?', { size: 34, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'A · ánh nắng tạo chất xanh' : 'ai làm chỗ hở hoá xanh?', done ? 'A · sunlight makes blue' : 'what turns it dark blue?', done ? AMBER : INK), 210);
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
    draw: { path: path, rect: rect, dot: dot, oval: oval, sun: sun, leafShape: leafShape, paper: paper, tray: tray }
  };
  KL.registerWidget('c8-sun-print/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

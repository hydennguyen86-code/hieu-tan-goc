/* Bộ luyện Vật lí 8 (KHTN 8, Kết nối tri thức): 28 kĩ năng, mỗi kĩ năng 2 câu (de1 thông hiểu, de2 vận dụng), 56 câu, chia thành 6 bộ.
 * Phủ mọi kĩ năng p8-… của js/skill-map.js; chỉ dùng điều đã dạy trong lessons/p8-*. Số liệu tự đặt đều ghi "giả sử".
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/vatly7-on-tap.js: mỗi bộ là một trang luyện, mỗi kĩ năng một nhóm.
 * Hình: khung rộng 400, chữ cỡ 20, số đo vẽ đúng tỉ lệ, nhãn có cả vi và en, hình không ghi đáp án.
 * Chi tiết cần đo lại mang thuộc tính data-m. Kiểm: tests/drills-vatly8-on-tap.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, level, review, pVi, pEn, options, eVi, eEn) {
    var x = { id: id, type: 'mcq', kind: kind, level: level, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (FIG[id]) x.figure = FIG[id];
    return x;
  }

  /* ---------- Bộ vẽ ---------- */
  var INK = '#1e293b', SOFT = '#64748b', BLUE = '#2563eb', RED = '#dc2626', ORANGE = '#ea580c', WATER = '#bae6fd', GREY = '#cbd5e1', YELLOW = '#fde68a';
  var FIG = {};
  function f(n) { return String(Math.round(n * 100) / 100); }
  function m(name) { return name ? ' data-m="' + name + '"' : ''; }
  function line(x1, y1, x2, y2, color, w, name, dash) {
    return '<line' + m(name) + ' x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '"' +
      (dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  function rect(x, y, w, h, fill, name, stroke, rx) {
    return '<rect' + m(name) + ' x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>';
  }
  function circle(x, y, r, fill, name, stroke) {
    return '<circle' + m(name) + ' cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>';
  }
  function poly(points, fill) { return '<polygon points="' + points.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + fill + '"/>'; }
  function path(points, color, w, name) {
    return '<polyline' + m(name) + ' points="' + points.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round"/>';
  }
  function tag(x, y, s, cls, color, anchor) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="20" font-weight="700" fill="' + (color || INK) + '">' + s + '</text>';
  }
  /** Nhãn: chữ giống nhau thì một dòng; khác nhau thì tiếng Anh ở dòng dưới. */
  function t(x, y, vi, en, color, anchor) {
    if (en == null || en === vi) return tag(x, y, vi, '', color, anchor);
    return '<g class="bi-svg">' + tag(x, y, vi, 'vi', color, anchor) + tag(x, y + 23, en, 'en', color, anchor) + '</g>';
  }
  /** Nhãn ở chỗ hẹp: tiếng Anh nằm cùng chỗ, chỉ hiện ở chế độ EN. */
  function sw(x, y, vi, en, color, anchor) {
    if (en == null || en === vi) return tag(x, y, vi, '', color, anchor);
    return '<g class="bi-svg">' + tag(x, y, vi, 'vi', color, anchor) + tag(x, y, en, 'en en-swap', color, anchor) + '</g>';
  }
  /** Mũi tên từ (x1; y1) tới đúng (x2; y2); đoạn thẳng dài bằng cả mũi tên. */
  function arrow(x1, y1, x2, y2, color, name, w) {
    var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, k = Math.min(13, L * 0.55);
    return '<g' + m(name) + ' data-v="' + [x1, y1, x2, y2].map(f).join(' ') + '">' + line(x1, y1, x2 - ux * k * 0.7, y2 - uy * k * 0.7, color, w || 3.5) +
      poly([[x2, y2], [x2 - ux * k - uy * k * 0.5, y2 - uy * k + ux * k * 0.5], [x2 - ux * k + uy * k * 0.5, y2 - uy * k - ux * k * 0.5]], color) + '</g>';
  }
  function fig(id, h, body, vi, en) {
    FIG[id] = { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + rect(1, 1, 398, h - 2, '#f8fafc', '', GREY, 12) + body + '</svg>', alt: { vi: vi, en: en } };
  }
  /** Bảng: xs là mép trái các cột (thêm mép phải cuối cùng); ô là chuỗi hoặc [vi, en]. */
  function table(xs, rows) {
    var s = '', H = 38, y0 = 12, R = xs[xs.length - 1];
    rows.forEach(function (r, i) {
      if (i === 0) s += rect(xs[0], y0, R - xs[0], H, '#dbeafe');
      s += line(xs[0], y0 + (i + 1) * H, R, y0 + (i + 1) * H, GREY, 1.5);
      r.forEach(function (c, k) {
        var x = (xs[k] + xs[k + 1]) / 2, y = y0 + i * H + 26;
        s += Array.isArray(c) ? sw(x, y, c[0], c[1]) : tag(x, y, c);
      });
    });
    return s;
  }
  function tableH(rows) { return rows.length * 38 + 24; }
  /** Kí hiệu mạch điện trên dây nằm ngang. Pin: vạch dài mảnh (cực dương) ở bên trái, vạch ngắn dày (cực âm) ở bên phải. */
  function cell(x, y) { return rect(x - 6, y - 3, 12, 6, '#f8fafc') + line(x - 6, y - 17, x - 6, y + 17, INK, 2.5, 'plus') + line(x + 6, y - 8, x + 6, y + 8, INK, 6, 'minus'); }
  function bulb(x, y) { var d = 13 * Math.SQRT1_2; return circle(x, y, 13, '#fff', 'bulb', INK) + line(x - d, y - d, x + d, y + d, INK, 2.5) + line(x - d, y + d, x + d, y - d, INK, 2.5); }
  function gap(x1, x2, y) { return rect(x1, y - 3, x2 - x1, 6, '#f8fafc'); }
  function loop(x, y, w, h) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>'; }

  /* ---------- Hình từng câu ---------- */
  // Cân: đĩa trái thấp hơn đĩa phải; hai khối là hai hình vuông bằng nhau.
  fig('p8-dn-concept-de1', 212,
    poly([[200, 122], [182, 192], [218, 192]], GREY) + rect(140, 190, 120, 8, SOFT) + line(80, 142, 320, 102, INK, 5, 'beam') + circle(200, 122, 6, INK) +
    line(48, 134, 112, 134, SOFT, 5) + line(80, 134, 80, 142, SOFT, 4) + line(288, 94, 352, 94, SOFT, 5) + line(320, 94, 320, 102, SOFT, 4) +
    rect(55, 81, 50, 50, '#fdba74', 'P', INK) + rect(295, 41, 50, 50, '#a7f3d0', 'Q', INK) + t(80, 113, 'P') + t(320, 73, 'Q'),
    'Cân đĩa có hai khối vuông to bằng nhau: khối P ở đĩa trái, khối Q ở đĩa phải. Cân nghiêng xuống bên trái.',
    'A balance with two equal-sized square blocks: P on the left pan and Q on the right pan. The balance tips down on the left.');

  (function () {
    var rows = [[['Chai', 'Bottle'], 'V (cm³)', 'm (g)'], ['1', '400', '400'], ['2', '125', '110'], ['3', '330', '300'], ['4', '250', '275']];
    fig('p8-dn-units-calc-de1', tableH(rows), table([20, 130, 255, 380], rows),
      'Bảng thể tích và khối lượng. Chai 1: 400 cm³, 400 g. Chai 2: 125 cm³, 110 g. Chai 3: 330 cm³, 300 g. Chai 4: 250 cm³, 275 g.',
      'Table of volume and mass. Bottle 1: 400 cm³, 400 g. Bottle 2: 125 cm³, 110 g. Bottle 3: 330 cm³, 300 g. Bottle 4: 250 cm³, 275 g.');
  })();

  // Bình chia độ: 1 mL = 2 px, đáy y = 200, mỗi vạch 5 mL.
  (function () {
    var s = '', B = 200;
    function cyl(x, v, block) {
      var c = rect(x, B - 2 * v, 70, 2 * v, WATER, 'water' + v);
      if (block) c += rect(x + 25, B - 50, 42, 50, '#fbbf24', 'block', INK);
      c += path([[x, 26], [x, B], [x + 70, B], [x + 70, 26]], INK, 3);
      for (var k = 5; k <= 80; k += 5) c += line(x, B - 2 * k, x + (k % 20 ? 11 : 22), B - 2 * k, INK, 1.8, 'tick' + k);
      for (k = 20; k <= 80; k += 20) c += t(x - 8, B - 2 * k + 7, String(k), null, INK, 'end');
      return c;
    }
    s += cyl(80, 40) + cyl(270, 55, true) + t(170, 40, 'mL') + t(360, 40, 'mL');
    s += t(115, 226, 'Trước khi thả', 'Before') + t(305, 226, 'Sau khi thả', 'After');
    fig('p8-dn-measure-de1', 262, s,
      'Hai bình chia độ, mỗi vạch 5 mL, số ghi 20, 40, 60, 80. Trước khi thả, mực nước ở vạch 40. Sau khi thả khối kim loại, mực nước ở vạch thứ ba phía trên 40.',
      'Two measuring cylinders with a mark every 5 mL, numbered 20, 40, 60, 80. Before, the water is at 40. After the metal block goes in, it is at the third mark above 40.');
  })();

  (function () {
    var s = rect(250, 14, 46, 226, '#fecaca') + line(250, 14, 250, 240, INK, 4, 'wall');
    for (var y = 28; y < 236; y += 26) s += line(256, y + 10, 290, y - 8, SOFT, 1.8);
    s += arrow(140, 50, 248, 50, BLUE, 'f1') + arrow(160, 84, 248, 140, ORANGE, 'f2') + arrow(238, 160, 238, 236, RED, 'f3');
    s += t(122, 57, '1', null, BLUE) + t(144, 88, '2', null, ORANGE) + t(218, 206, '3', null, RED) + t(345, 122, 'Tường', 'Wall');
    fig('p8-pr-concept-de1', 254, s,
      'Mặt tường thẳng đứng ở bên phải. Lực 1 nằm ngang hướng vào tường, lực 2 xiên xuống và chạm tường, lực 3 chạy dọc theo mặt tường xuống dưới.',
      'An upright wall on the right. Force 1 points level into the wall, force 2 slants down and touches the wall, and force 3 runs down along the face of the wall.');
  })();

  (function () {
    function candle(x, h) {
      return rect(x - 28, 180 - h, 56, h, YELLOW, 'candle', INK) + line(x, 180 - h, x, 170 - h, INK, 2.5) +
        '<path d="M' + x + ' ' + (144 - h) + ' q12 16 0 26 q-12 -10 0 -26 Z" fill="' + ORANGE + '"/>' + line(x - 58, 182, x + 58, 182, SOFT, 6);
    }
    fig('p8-pr-concept-de2', 246, candle(110, 120) + candle(290, 60) + arrow(176, 120, 224, 120, SOFT, '') + t(110, 210, 'Lúc đầu', 'At first') + t(290, 210, 'Lúc sau', 'Later'),
      'Hai hình cây nến trên đĩa: lúc sau, nến cao bằng một nửa lúc đầu, bề ngang đáy vẫn như cũ.',
      'Two pictures of a candle on a plate: later it is half as tall as at first, and its base is just as wide.');
  })();

  (function () {
    var rows = [[['Xe', 'Vehicle'], ['Trọng lượng (N)', 'Weight (N)'], ['Chạm đất (m²)', 'Contact (m²)']], ['1', '9000', ['0,2', '0.2']], ['2', '12 000', ['0,5', '0.5']], ['3', '30 000', ['0,8', '0.8']], ['4', '16 000', ['0,4', '0.4']]];
    fig('p8-pr-apply-de2', tableH(rows), table([12, 84, 242, 388], rows),
      'Bảng trọng lượng và diện tích chạm đất. Xe 1: 9000 N, 0,2 m². Xe 2: 12 000 N, 0,5 m². Xe 3: 30 000 N, 0,8 m². Xe 4: 16 000 N, 0,4 m².',
      'Table of weight and contact area. Vehicle 1: 9000 N, 0.2 m². Vehicle 2: 12 000 N, 0.5 m². Vehicle 3: 30 000 N, 0.8 m². Vehicle 4: 16 000 N, 0.4 m².');
  })();

  (function () {
    var s = rect(90, 90, 44, 120, WATER) + rect(240, 90, 120, 120, WATER) + rect(90, 170, 270, 40, WATER);
    s += path([[90, 66], [90, 210], [360, 210], [360, 66]], INK, 3) + path([[134, 66], [134, 170], [240, 170], [240, 66]], INK, 3);
    s += rect(91, 78, 42, 14, SOFT, 'small', INK) + rect(241, 78, 118, 14, SOFT, 'large', INK) + arrow(112, 26, 112, 76, RED, 'push') + t(128, 38, 'Tay ấn', 'Push', RED, 'start');
    s += circle(104, 126, 5, INK, 'A') + t(120, 133, 'A') + circle(180, 190, 5, INK, 'B') + t(197, 197, 'B') + circle(292, 126, 5, INK, 'C') + t(309, 133, 'C');
    fig('p8-fp-liquid-de1', 224, s,
      'Bình nước kín có hai nhánh nối nhau. Pit-tông nhỏ ở nhánh trái bị tay ấn xuống, pit-tông lớn ở nhánh phải. Điểm A dưới pit-tông nhỏ, B ở ống nối dưới đáy, C dưới pit-tông lớn.',
      'A closed water container with two joined arms. A hand pushes down the small piston on the left; the large piston is on the right. Point A is under the small piston, B is in the joining tube, and C is under the large piston.');
  })();

  (function () {
    var s = rect(112, 124, 136, 86, WATER, 'water') + path([[112, 92], [112, 210], [248, 210], [248, 92]], INK, 3);
    s += rect(173, 24, 14, 174, '#fff') + rect(173, 124, 14, 74, WATER) + line(173, 24, 173, 198, RED, 3) + line(187, 24, 187, 198, RED, 3);
    s += circle(187, 72, 7, INK, 'hole') + line(200, 72, 262, 72, SOFT, 2) + t(268, 68, 'Lỗ thủng', 'Hole', INK, 'start') + t(262, 160, 'Nước', 'Water', INK, 'start');
    fig('p8-fp-air-de2', 224, s,
      'Ống hút cắm thẳng trong cốc nước. Trên thân ống, phía trên mặt nước, có một lỗ thủng.',
      'A straw stands in a glass of water. There is a hole in the side of the straw, above the water surface.');
  })();

  // Hai khối cùng khối lượng: thể tích tỉ lệ nghịch với D (nhôm 2700, đồng 8900), vẽ cạnh theo căn bậc ba.
  (function () {
    var a = 60, c = 60 * Math.cbrt(2700 / 8900), s = '';
    [[110, a, '#e2e8f0', 'al', 'Nhôm', 'Aluminium'], [290, c, '#fb923c', 'cu', 'Đồng', 'Copper']].forEach(function (b) {
      var x = b[0];
      s += rect(x - 62, 118, 124, 92, WATER) + path([[x - 62, 100], [x - 62, 210], [x + 62, 210], [x + 62, 100]], INK, 3);
      s += line(x, 72, x, 130, INK, 2.5) + rect(x - 18, 14, 36, 60, '#fff', 'scale', INK, 6) + t(x, 52, '?') + rect(x - b[1] / 2, 130, b[1], b[1], b[2], b[3], INK);
      s += t(x, 236, b[4], b[5]);
    });
    fig('p8-bu-force-de1', 272, s,
      'Hai lực kế, mỗi lực kế treo một khối chìm hẳn trong nước, không chạm đáy. Khối nhôm to hơn khối đồng. Số chỉ của hai lực kế để dấu hỏi.',
      'Two spring scales, each holding a block fully under water and off the bottom. The aluminium block is bigger than the copper block. Both readings are question marks.');
  })();

  // Cột: 1000 kg/m³ = 120 px.
  (function () {
    var s = t(200, 30, 'Khối lượng riêng (kg/m³)', 'Density (kg/m³)') + line(30, 240, 370, 240, INK, 3);
    [[85, 900, YELLOW, 'Dầu ăn', 'Oil'], [200, 1000, WATER, 'Nước', 'Water'], [315, 1200, '#7dd3fc', 'Nước muối', 'Salt water']].forEach(function (b) {
      var h = b[1] * 0.12;
      s += rect(b[0] - 34, 240 - h, 68, h, b[2], 'bar' + b[1], INK) + t(b[0], 240 - h - 8, String(b[1])) + t(b[0], 264, b[3], b[4]);
    });
    fig('p8-bu-float-de1', 298, s,
      'Biểu đồ cột khối lượng riêng: dầu ăn 900 kg/m³, nước 1000 kg/m³, nước muối 1200 kg/m³.',
      'Bar chart of density: oil 900 kg/m³, water 1000 kg/m³, salt water 1200 kg/m³.');
  })();

  fig('p8-lv-moment-de1', 200,
    rect(62, 86, 240, 20, GREY, '', INK, 8) + circle(62, 96, 28, GREY, '', INK) + circle(62, 96, 5, INK, 'O') + t(62, 150, 'O') +
    arrow(182, 96, 182, 168, BLUE, 'F1') + arrow(296, 96, 296, 168, RED, 'F2') + arrow(296, 96, 368, 96, ORANGE, 'F3') +
    t(208, 166, 'F₁', null, BLUE) + t(322, 166, 'F₂', null, RED) + t(350, 78, 'F₃', null, ORANGE),
    'Cờ-lê nằm ngang, tâm quay O ở đầu trái. Lực F₁ đặt ở giữa cán, hướng xuống vuông góc với cán. F₂ đặt ở đầu cán, cũng hướng xuống vuông góc. F₃ đặt ở đầu cán, hướng dọc theo cán ra xa O.',
    'A level spanner with its turning point O on the left. F₁ acts at the middle of the handle, straight down at right angles. F₂ acts at the end, also straight down. F₃ acts at the end and points along the handle, away from O.');

  // 1 cm = 10 px. Thanh OA = 25 cm; giá của lực hợp với thanh góc có sin = 0,8 nên khoảng cách vuông góc OH = 20 cm.
  (function () {
    var O = [66, 62], A = [316, 62], H = [226, 182], s = '';
    s += line(A[0], A[1], 211, 202, SOFT, 2, 'action', true) + line(O[0], O[1], H[0], H[1], BLUE, 3, 'arm', true);
    s += path([[210, 170], [219.6, 157.2], [235.6, 169.2]], BLUE, 2);
    s += line(O[0], O[1], A[0], A[1], INK, 7, 'rod') + arrow(A[0], A[1], 262, 134, RED, 'F') + circle(O[0], O[1], 7, INK, 'O');
    s += t(42, 69, 'O') + t(191, 44, '25 cm') + t(108, 146, '20 cm', null, BLUE) + t(312, 118, 'F', null, RED);
    fig('p8-lv-moment-de2', 218, s,
      'Thanh nằm ngang dài 25 cm, trục quay O ở đầu trái. Lực F kéo xiên xuống ở đầu phải. Đoạn nét đứt dài 20 cm đi từ O tới giá của lực và vuông góc với giá đó.',
      'A level bar 25 cm long turns about O at its left end. Force F pulls at a slant down from the right end. A dashed line 20 cm long goes from O to the line of the force and meets it at right angles.');
  })();

  // Vạch cách đều 27 px, O ở x = 200.
  (function () {
    var s = line(32, 70, 368, 70, INK, 7) + poly([[200, 74], [182, 110], [218, 110]], SOFT) + t(200, 134, 'O');
    for (var k = 1; k <= 6; k++) [-1, 1].forEach(function (d) { s += line(200 + d * k * 27, 58, 200 + d * k * 27, 70, INK, 2.5, (d < 0 ? 'L' : 'R') + k) + t(200 + d * k * 27, 48, String(k)); });
    s += line(92, 72, 92, 88, INK, 2.5, 'hang');
    for (k = 0; k < 3; k++) s += rect(77, 88 + k * 26, 30, 24, '#fdba74', 'left', INK, 4);
    for (k = 0; k < 2; k++) s += rect(255 + k * 36, 118, 30, 24, '#a7f3d0', 'right', INK, 4);
    s += t(288, 172, 'Treo ở vạch nào?', 'Which mark?');
    fig('p8-lv-balance-de1', 210, s,
      'Thanh có điểm tựa O ở giữa, mỗi bên có 6 vạch cách đều. Bên trái treo 3 quả nặng ở vạch 4. Hai quả nặng giống hệt chờ treo ở bên phải.',
      'A bar with pivot O in the middle and 6 evenly spaced marks on each side. On the left, 3 weights hang from mark 4. Two identical weights wait to be hung on the right.');
  })();

  (function () {
    function signs(x, y, n, ch, color, name) {
      var s = '';
      for (var i = 0; i < n; i++) {
        var cx = x + (i % 6) * 26, cy = y + Math.floor(i / 6) * 26;
        s += '<g' + m(name) + '>' + circle(cx, cy, 10, color) + line(cx - 5, cy, cx + 5, cy, '#fff', 2.5) + (ch === '+' ? line(cx, cy - 5, cx, cy + 5, '#fff', 2.5) : '') + '</g>';
      }
      return s;
    }
    var s = t(102, 34, 'Trước khi cọ', 'Before') + t(298, 34, 'Sau khi cọ', 'After');
    s += rect(18, 72, 168, 110, '#fff', '', INK, 10) + rect(214, 72, 168, 110, '#fff', '', INK, 10);
    s += signs(37, 94, 6, '+', RED, 'plus0') + signs(37, 128, 6, '−', BLUE, 'minus0') + signs(233, 94, 6, '+', RED, 'plus1') + signs(233, 128, 9, '−', BLUE, 'minus1');
    s += t(200, 208, 'Thước nhựa', 'Plastic ruler');
    fig('p8-ch-transfer-de1', 242, s,
      'Thước nhựa trước khi cọ có 6 dấu cộng và 6 dấu trừ. Sau khi cọ, thước có 6 dấu cộng và 9 dấu trừ.',
      'Before rubbing, the plastic ruler has 6 plus signs and 6 minus signs. After rubbing, it has 6 plus signs and 9 minus signs.');
  })();

  (function () {
    var s = line(24, 22, 176, 22, SOFT, 6) + line(224, 22, 376, 22, SOFT, 6);
    [[80, 46, 'a1'], [120, 154, 'a2'], [262, 284, 'b1'], [338, 316, 'b2']].forEach(function (b) {
      var dy = Math.sqrt(112 * 112 - (b[1] - b[0]) * (b[1] - b[0]));
      s += line(b[0], 24, b[1], 24 + dy, INK, 2.5, b[2]) + circle(b[1], 24 + dy, 13, YELLOW, '', INK);
    });
    s += t(100, 180, 'Hình 1', 'Picture 1') + t(300, 180, 'Hình 2', 'Picture 2');
    fig('p8-ch-force-de1', 214, s,
      'Hình 1: hai quả cầu treo trên dây lệch ra xa nhau. Hình 2: hai quả cầu treo trên dây lệch lại gần nhau.',
      'Picture 1: two hanging balls swing away from each other. Picture 2: two hanging balls swing toward each other.');
  })();

  (function () {
    function mini(x, y, name, opt) {
      var s = loop(x, y, 150, 74), B = y + 74;
      if (!opt.noCell) s += cell(x + 45, y);
      s += gap(x + 92, x + 122, y) + circle(x + 92, y, 4, INK) + circle(x + 122, y, 4, INK) + (opt.open ? line(x + 92, y, x + 116, y - 17, INK, 3, 'open') : line(x + 92, y, x + 122, y, INK, 3, 'closed'));
      if (opt.cut) s += '<g data-m="cut">' + gap(x + 22, x + 42, B) + '</g>';
      return '<g data-m="circuit' + name + '">' + s + bulb(x + 75, B) + '</g>' + t(x + 75, y + 44, name);
    }
    fig('p8-cr-loop-de1', 256, mini(26, 34, 'A', { open: true }) + mini(224, 34, 'B', { cut: true }) + mini(26, 158, 'C', {}) + mini(224, 158, 'D', { noCell: true }),
      'Bốn sơ đồ mạch điện. A: có pin, công tắc mở. B: có pin, công tắc đóng, dây ở cạnh dưới bị đứt một đoạn. C: có pin, công tắc đóng, dây liền. D: công tắc đóng, dây liền, không có kí hiệu pin.',
      'Four circuit diagrams. A: battery, switch open. B: battery, switch closed, a break in the bottom wire. C: battery, switch closed, unbroken wire. D: switch closed, unbroken wire, no battery symbol.');
  })();

  fig('p8-cr-dir-de1', 210,
    loop(110, 46, 200, 124) + cell(210, 46) + bulb(210, 170) + arrow(82, 138, 82, 78, BLUE, 'arrow1') + arrow(138, 78, 138, 138, ORANGE, 'arrow2') +
    t(58, 115, '1', null, BLUE) + t(160, 115, '2', null, ORANGE),
    'Mạch kín có pin ở cạnh trên và bóng đèn ở cạnh dưới. Vạch dài của pin ở bên trái, vạch ngắn ở bên phải. Bên cạnh trái, mũi tên 1 hướng lên, mũi tên 2 hướng xuống.',
    'A closed circuit with a battery on the top side and a bulb on the bottom side. The long line of the battery is on the left and the short line on the right. Beside the left side, arrow 1 points up and arrow 2 points down.');

  (function () {
    var s = rect(20, 52, 360, 76, '#fdba74', 'wire', '#9a3412', 12);
    [90, 180, 270, 352].forEach(function (x, i) { var y = i % 2 ? 106 : 74; s += arrow(x - 10, y, x - 52, y, BLUE, 'e') + circle(x, y, 11, BLUE) + line(x - 5, y, x + 5, y, '#fff', 2.5); });
    s += sw(200, 34, 'Electron', 'Electrons', BLUE);
    s += t(24, 156, 'Đầu trái', 'Left end', INK, 'start') + t(376, 156, 'Đầu phải', 'Right end', INK, 'end');
    fig('p8-cr-dir-de2', 192, s,
      'Đoạn dây đồng nằm ngang. Các electron mang dấu trừ, mỗi electron có mũi tên hướng sang trái.',
      'A level piece of copper wire. The electrons have minus signs, and each one has an arrow pointing left.');
  })();

  (function () {
    var rows = [['', ['Hiện tượng', 'What happens'], ['Tác dụng', 'Effect']], ['1', ['Bàn là nóng lên', 'Iron gets hot'], ['Nhiệt', 'Heating']], ['2', ['Đèn LED sáng', 'LED lights up'], ['Phát sáng', 'Lighting']],
      ['3', ['Đồng bám vào thìa', 'Copper coats spoon'], ['Nhiệt', 'Heating']], ['4', ['Cơ co giật', 'Muscles twitch'], ['Sinh lí', 'Physiological']]];
    fig('p8-ce-effects-de1', tableH(rows), table([12, 46, 246, 388], rows),
      'Bảng của Hà. Dòng 1: bàn là nóng lên, tác dụng nhiệt. Dòng 2: đèn LED sáng, tác dụng phát sáng. Dòng 3: đồng bám vào thìa, tác dụng nhiệt. Dòng 4: cơ co giật, tác dụng sinh lí.',
      'Ha’s table. Row 1: iron gets hot, heating effect. Row 2: LED lights up, lighting effect. Row 3: copper coats a spoon, heating effect. Row 4: muscles twitch, physiological effect.');
  })();

  // 100 J = 300 px.
  (function () {
    var s = '';
    [[56, 15, 'Đèn X', 'Lamp X'], [136, 45, 'Đèn Y', 'Lamp Y']].forEach(function (b) {
      s += sw(50, b[0] - 10, b[2], b[3], INK, 'start') + rect(50, b[0], b[1] * 3, 40, YELLOW, 'light' + b[1], INK) + rect(50 + b[1] * 3, b[0], (100 - b[1]) * 3, 40, '#fca5a5', 'heat' + (100 - b[1]), INK);
      s += t(50 + b[1] * 1.5, b[0] + 27, b[1] + ' J') + t(50 + b[1] * 3 + (100 - b[1]) * 1.5, b[0] + 27, (100 - b[1]) + ' J');
    });
    s += rect(60, 200, 22, 42, YELLOW, '', INK) + t(92, 216, 'Ánh sáng', 'Light', INK, 'start') + rect(236, 200, 22, 42, '#fca5a5', '', INK) + t(268, 216, 'Nhiệt', 'Heat', INK, 'start');
    fig('p8-ce-use-de2', 252, s,
      'Hai thanh dài bằng nhau. Đèn X: ánh sáng 15 J, nhiệt 85 J. Đèn Y: ánh sáng 45 J, nhiệt 55 J.',
      'Two bars of equal length. Lamp X: light 15 J, heat 85 J. Lamp Y: light 45 J, heat 55 J.');
  })();

  (function () {
    var s = loop(60, 36, 280, 98) + cell(200, 36) + path([[130, 134], [130, 194], [270, 194], [270, 134]], INK, 3) + circle(130, 134, 5, INK, 'node') + circle(270, 134, 5, INK, 'node') + bulb(200, 134);
    s += circle(340, 85, 20, '#fff', 'X', BLUE) + t(340, 92, 'X', null, BLUE) + circle(200, 194, 20, '#fff', 'Y', RED) + t(200, 201, 'Y', null, RED);
    fig('p8-me-connect-de1', 228, s,
      'Vòng dây có pin ở cạnh trên, bóng đèn ở cạnh dưới. Đồng hồ X nằm ngay trên vòng dây ở cạnh phải. Đồng hồ Y nằm trên một nhánh dây riêng, nối vào hai đầu bóng đèn.',
      'A loop with a battery on the top side and a bulb on the bottom side. Meter X sits on the loop itself, on the right side. Meter Y is on a separate branch joined to the two ends of the bulb.');
  })();

  // Mặt ampe kế: 0–300 mA ứng với góc 150° → 30°, 15 khoảng, mỗi khoảng 8°; kim ở khoảng thứ 12.
  (function () {
    var C = [200, 196], s = '';
    function pt(r, deg) { var a = deg * Math.PI / 180; return [C[0] + r * Math.cos(a), C[1] - r * Math.sin(a)]; }
    for (var i = 0; i <= 15; i++) { var a = 150 - 8 * i, p = pt(140, a), n = pt(i % 5 ? 126 : 116, a); s += line(p[0], p[1], n[0], n[1], INK, i % 5 ? 2 : 3.5, 'tick'); }
    ['0', '100', '200', '300'].forEach(function (v, k) { var p = pt(163, 150 - 40 * k); s += t(p[0], p[1] + 7, v); });
    var e = pt(122, 150 - 8 * 12);
    s += t(140, 176, 'mA') + line(C[0], C[1], e[0], e[1], RED, 3.5, 'needle') + circle(C[0], C[1], 8, INK);
    fig('p8-me-values-de1', 216, s,
      'Mặt ampe kế ghi mA, có các số 0, 100, 200, 300. Giữa hai số liền nhau có 5 khoảng nhỏ. Kim chỉ vào vạch thứ hai sau số 200.',
      'An ammeter dial marked in mA with the numbers 0, 100, 200, 300. There are 5 small spaces between neighbouring numbers. The needle is on the second mark after 200.');
  })();

  // 9 phân tử mỗi bình; mũi tên bình 1 dài 14, bình 2 dài 28 (cùng hướng từng cặp).
  (function () {
    var D = [40, 200, 310, 120, 20, 250, 70, 170, 330], s = '';
    [[24, 14, 'slow', 'Bình 1', 'Beaker 1'], [216, 28, 'fast', 'Bình 2', 'Beaker 2']].forEach(function (b) {
      s += rect(b[0], 34, 160, 146, WATER) + path([[b[0], 16], [b[0], 180], [b[0] + 160, 180], [b[0] + 160, 16]], INK, 3) + t(b[0] + 80, 206, b[3], b[4]);
      D.forEach(function (d, i) {
        var x = b[0] + 34 + (i % 3) * 46, y = 62 + Math.floor(i / 3) * 46, a = d * Math.PI / 180;
        s += arrow(x, y, x + (7 + b[1]) * Math.cos(a), y - (7 + b[1]) * Math.sin(a), RED, b[2], 2.5) + circle(x, y, 7, BLUE, 'mol');
      });
    });
    fig('p8-te-internal-de1', 242, s,
      'Hai bình nước, mỗi bình vẽ 9 phân tử to như nhau. Mũi tên ở bình 1 ngắn, mũi tên ở bình 2 dài hơn.',
      'Two beakers of water, each drawn with 9 molecules of the same size. The arrows in beaker 1 are short and those in beaker 2 are longer.');
  })();

  // Trục ngang: 3000 J = 70 px từ x = 72; trục đứng: 5 °C = 36 px từ y = 220.
  (function () {
    var X = 72, Y = 220, s = t(20, 32, 'Độ tăng nhiệt độ (°C)', 'Temperature rise (°C)', INK, 'start');
    for (var k = 0; k <= 4; k++) {
      s += line(X, Y - 36 * k, X + 280, Y - 36 * k, GREY, 1.5) + line(X + 70 * k, Y, X + 70 * k, Y - 144, GREY, 1.5);
      s += t(X - 10, Y - 36 * k + 7, String(5 * k), null, INK, 'end');
      if (k) s += t(X + 70 * k, Y + 26, [0, '3000', '6000', '9000', '12 000'][k]);
    }
    s += line(X, Y, X + 280, Y, INK, 3) + line(X, Y, X, Y - 144, INK, 3) + line(X, Y, X + 280, Y - 144, RED, 4, 'line1') + line(X, Y, X + 280, Y - 72, BLUE, 4, 'line2');
    s += sw(222, 114, 'Bình 1', 'Beaker 1', RED, 'end') + sw(272, 202, 'Bình 2', 'Beaker 2', BLUE, 'start') + t(212, 274, 'Năng lượng nhận được (J)', 'Energy received (J)');
    fig('p8-te-measure-de1', 308, s,
      'Đồ thị độ tăng nhiệt độ theo năng lượng nhận được, hai đường thẳng cùng đi từ gốc. Ở 12 000 J, đường bình 1 tới 20 °C, đường bình 2 tới 10 °C.',
      'Graph of temperature rise against energy received, with two straight lines from the origin. At 12 000 J, the line for beaker 1 is at 20 °C and the line for beaker 2 is at 10 °C.');
  })();

  (function () {
    function num(x, y, n) { return circle(x, y, 15, INK, 'pos' + n) + tag(x, y + 7, n, '', '#fff'); }
    var s = poly([[130, 160], [270, 160], [250, 206], [150, 206]], SOFT);
    [146, 170, 194, 218, 242].forEach(function (x) { s += circle(x + 6, 158, 12, RED); });
    s += line(96, 126, 366, 126, INK, 5) + [156, 186, 216].map(function (x) { return rect(x, 112, 26, 28, '#b45309', '', INK, 6); }).join('');
    [176, 206].forEach(function (x) { s += '<path d="M' + x + ' 100 q-12 -14 0 -28 q12 -14 0 -28" fill="none" stroke="' + SOFT + '" stroke-width="3"/>'; });
    s += circle(48, 128, 26, '#fed7aa', '', INK) + circle(57, 122, 3.5, INK) + path([[52, 140], [58, 142], [64, 138]], INK, 2.5) + line(48, 154, 48, 206, INK, 5);
    s += num(340, 100, '1') + num(238, 62, '2') + num(48, 80, '3') + t(280, 184, 'Bếp than', 'Charcoal', INK, 'start');
    fig('p8-ht-ways-de1', 222, s,
      'Bếp than có xiên thịt nằm ngang phía trên. Số 1 ở cán xiên sắt bên phải, số 2 cạnh luồng khí nóng bay lên, số 3 ở mặt người ngồi bên trái bếp.',
      'A charcoal grill with a meat skewer lying across it. Number 1 is at the iron handle on the right, 2 is beside the rising hot gas, and 3 is at the face of a person sitting to the left.');
  })();

  (function () {
    var rows = [[['Bình', 'Flask'], ['Thành bình', 'Walls'], ['Sau 2 giờ', 'After 2 h']], ['1', ['2 lớp, khe có khí', '2 walls, air gap'], '58 °C'], ['2', ['2 lớp, chân không', '2 walls, vacuum'], '71 °C'], ['3', ['1 lớp', '1 wall'], '44 °C']];
    fig('p8-ht-use-de2', tableH(rows), table([14, 86, 274, 386], rows),
      'Bảng nhiệt độ nước sau 2 giờ. Bình 1: hai lớp, khe có khí, 58 °C. Bình 2: hai lớp, khe chân không, 71 °C. Bình 3: một lớp, 44 °C.',
      'Table of water temperature after 2 hours. Flask 1: two walls with an air gap, 58 °C. Flask 2: two walls with a vacuum gap, 71 °C. Flask 3: one wall, 44 °C.');
  })();

  (function () {
    var s = '';
    [[70, 10, WATER, 'Nước', 'Water'], [200, 35, YELLOW, 'Dầu', 'Oil'], [330, 55, '#fbcfe8', 'Rượu', 'Alcohol']].forEach(function (b, i) {
      var x = b[0];
      s += circle(x, 176, 34, b[2], '', INK) + rect(x - 8, 24, 16, 124, '#fff') + rect(x - 8, 116 - b[1], 16, 34 + b[1], b[2], 'col' + i) + line(x - 8, 22, x - 8, 145, INK, 2.5) + line(x + 8, 22, x + 8, 145, INK, 2.5);
      s += t(x, 236, b[3], b[4]);
    });
    s += line(24, 116, 376, 116, RED, 2.5, 'start', true);
    fig('p8-tx-rule-de1', 272, s,
      'Ba bình cầu có ống nhỏ, vạch đứt là mực lúc đầu. Lúc đã ấm, mực nước hơi cao hơn vạch, mực dầu cao hơn nữa, mực rượu cao nhất.',
      'Three round flasks with thin tubes; the dashed line is the starting level. Once warm, the water is a little above the line, the oil is higher and the alcohol is highest.');
  })();

  // Thể tích 1 kg nước (cm³) ở 0…8 °C; trục đứng 1000,0 → 1000,2 dài 140 px, trục ngang 1 °C = 34 px.
  (function () {
    var V = [1000.16, 1000.10, 1000.06, 1000.04, 1000.03, 1000.04, 1000.06, 1000.10, 1000.15], X = 92, Y = 210, s = t(20, 32, 'Thể tích (cm³)', 'Volume (cm³)', INK, 'start');
    [['1000,0', '1000.0'], ['1000,1', '1000.1'], ['1000,2', '1000.2']].forEach(function (b, k) { s += line(X, Y - 70 * k, X + 272, Y - 70 * k, GREY, 1.5) + sw(X - 8, Y - 70 * k + 7, b[0], b[1], INK, 'end'); });
    for (var k = 0; k <= 8; k += 2) s += line(X + 34 * k, Y, X + 34 * k, Y - 140, GREY, 1.5) + t(X + 34 * k, Y + 26, String(k));
    s += line(X, Y, X + 272, Y, INK, 3) + line(X, Y, X, Y - 140, INK, 3) + path(V.map(function (v, i) { return [X + 34 * i, Y - (v - 1000) * 700]; }), BLUE, 4, 'curve');
    s += t(228, 264, 'Nhiệt độ (°C)', 'Temperature (°C)');
    fig('p8-tx-rule-de2', 298, s,
      'Đồ thị thể tích của 1 kg nước từ 0 °C tới 8 °C. Đường cong đi xuống từ 0 °C, thấp nhất ở 4 °C, rồi đi lên tới 8 °C.',
      'Graph of the volume of 1 kg of water from 0 °C to 8 °C. The curve goes down from 0 °C, is lowest at 4 °C, then goes up to 8 °C.');
  })();

  // Băng kép cong: tâm vòng cung ở phía dưới; X bán kính 506 (ngoài), Y bán kính 494 (trong).
  (function () {
    function arc(R) { var p = []; for (var i = 0; i <= 12; i++) { var a = 0.48 * i / 12; p.push([56 + R * Math.sin(a), 576 - R * Math.cos(a)]); } return p; }
    var s = line(56, 76, 296, 76, SOFT, 2.5, 'cool', true) + path(arc(506), RED, 11, 'X') + path(arc(494), BLUE, 11, 'Y') + rect(24, 46, 34, 62, SOFT, '', INK, 4);
    s += t(170, 68, 'X', null, RED) + t(150, 122, 'Y', null, BLUE) + rect(262, 140, 32, 16, YELLOW, 'contact', INK) + t(278, 184, 'Tiếp điểm', 'Contact');
    s += line(294, 151, 346, 151, INK, 2.5) + line(346, 151, 346, 112, INK, 2.5) + '<path d="M324 112 q0 -40 22 -40 q22 0 22 40 Z" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="2.5"/>' + circle(346, 116, 5, INK) + t(346, 40, 'Chuông', 'Bell');
    fig('p8-tx-use-de1', 220, s,
      'Băng kép gắn chặt ở đầu trái, thanh X ở trên, thanh Y ở dưới. Lúc mát, băng kép thẳng theo nét đứt. Lúc nóng, đầu phải cong xuống chạm tiếp điểm nối với chuông.',
      'A bimetallic strip fixed at its left end, with X on top and Y below. When cool it is straight, along the dashed line. When hot, its right end bends down onto a contact wired to a bell.');
  })();

  // Thang: 1 °C = 5 px, 15 °C ở x = 52.
  (function () {
    var s = line(36, 100, 368, 100, INK, 4);
    [[52, 15, BLUE], [152, 35, ORANGE], [352, 75, RED]].forEach(function (b) { s += circle(b[0], 100, 9, b[2], 'T' + b[1]); });
    for (var k = 15; k <= 75; k += 10) s += line(52 + (k - 15) * 5, 90, 52 + (k - 15) * 5, 110, INK, 2.5, 'tick');
    s += t(52, 134, '15 °C', null, BLUE) + t(152, 134, '35 °C', null, ORANGE) + t(352, 134, '75 °C', null, RED);
    s += t(16, 164, 'Nước lạnh', 'Cold water', INK, 'start') + t(152, 40, 'Sau khi pha', 'Mixture') + t(384, 164, 'Nước nóng', 'Hot water', INK, 'end');
    fig('p8-bm-balance-de1', 202, s,
      'Thang nhiệt độ có vạch chia cách nhau 10 °C: nước lạnh 15 °C, nước sau khi pha 35 °C, nước nóng 75 °C.',
      'A temperature scale with marks every 10 °C: cold water at 15 °C, the mixture at 35 °C and hot water at 75 °C.');
  })();

  (function () {
    var rows = [[['Chậu', 'Tub'], ['Số tính (°C)', 'Calculated'], ['Số đo (°C)', 'Measured']], ['A', '40', ['38,8', '38.8']], ['B', '39', ['37,2', '37.2']], ['C', '42', ['40,9', '40.9']]];
    fig('p8-bm-real-de1', tableH(rows), table([12, 90, 238, 388], rows),
      'Bảng nhiệt độ. Chậu A: tính 40 °C, đo 38,8 °C. Chậu B: tính 39 °C, đo 37,2 °C. Chậu C: tính 42 °C, đo 40,9 °C.',
      'Table of temperatures. Tub A: calculated 40 °C, measured 38.8 °C. Tub B: calculated 39 °C, measured 37.2 °C. Tub C: calculated 42 °C, measured 40.9 °C.');
  })();

  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: một câu hiểu bài, một câu vận dụng.', en: 'Two questions per skill: one to check understanding, one to apply it.' };

  KL.vatly8Drills = [
    {
      id: 'vatly8-khoi-luong-rieng-ap-suat', title: { vi: 'Vật lí 8 · Khối lượng riêng và áp suất', en: 'Physics 8 · Density and pressure' }, goal: GOAL,
      reviews: ['p8-density', 'p8-pressure'],
      levels: [
        { key: 'p8-dn-concept', title: { vi: 'Hiểu khối lượng riêng', en: 'Understanding density' }, count: 2 },
        { key: 'p8-dn-units-calc', title: { vi: 'Tính với D = m/V', en: 'Calculating with D = m/V' }, count: 2 },
        { key: 'p8-dn-measure', title: { vi: 'Đo khối lượng riêng', en: 'Measuring density' }, count: 2 },
        { key: 'p8-pr-concept', title: { vi: 'Hiểu áp lực và áp suất', en: 'Understanding pressing force and pressure' }, count: 2 },
        { key: 'p8-pr-calc', title: { vi: 'Tính với p = F/S', en: 'Calculating with p = F/S' }, count: 2 },
        { key: 'p8-pr-apply', title: { vi: 'Vận dụng áp suất', en: 'Using pressure in daily life' }, count: 2 }
      ],
      questions: [
        q('p8-dn-concept-de1', 'explain', 'p8-dn-concept', 'p8-density',
          'Hai khối đặc P và Q to bằng nhau, đặt lên hai đĩa cân như hình. Con kết luận được gì?',
          'Solid blocks P and Q are the same size. They sit on the two pans of a balance, as shown. What can you conclude?',
          [
            o('P có thể tích lớn hơn Q', 'P has a larger volume than Q', 'Đề cho hai khối to bằng nhau. Con xem cân cho biết thêm điều gì.', 'The question says the blocks are the same size. See what else the balance tells you.'),
            o('P và Q có khối lượng riêng bằng nhau', 'P and Q have the same density', 'To bằng nhau mới là cùng thể tích. Con so thêm khối lượng của hai khối.', 'Same size only means same volume. Compare the masses as well.'),
            o('P có khối lượng riêng lớn hơn Q', 'P has a higher density than Q', 'Cùng thể tích, bên nặng hơn có m/V lớn hơn.', 'With equal volumes, the heavier block has the larger m/V.', true),
            o('Chưa so được, vì chưa biết số gam', 'Not known, as the grams are missing', 'Không cần số gam. Cân đã cho biết khối nào nặng hơn, còn thể tích thì bằng nhau.', 'You do not need the grams. The balance shows which block is heavier, and the volumes are equal.')
          ],
          'Khối lượng riêng là khối lượng của một đơn vị thể tích. Hai khối cùng thể tích mà P nặng hơn, nên mỗi cm³ của P nặng hơn mỗi cm³ của Q.',
          'Density is the mass of one unit of volume. The volumes are equal and P is heavier, so each cm³ of P has more mass than each cm³ of Q.'),
        q('p8-dn-concept-de2', 'what-if', 'p8-dn-concept', 'p8-density',
          'Con nén một miếng mút khô cho thể tích chỉ còn một nửa. Giả sử khối lượng không đổi. Khối lượng riêng của cả miếng mút thay đổi thế nào?',
          'You squeeze a dry piece of foam to half its volume. Suppose its mass stays the same. How does the density of the whole piece change?',
          [
            o('Tăng gấp đôi', 'It doubles', 'Cùng m chia cho V nhỏ đi một nửa thì thương gấp đôi.', 'The same m divided by half the V gives twice as much.', true),
            o('Giảm một nửa', 'It halves', 'Cách này cho D giảm theo V. Con nhớ V nằm dưới dấu chia.', 'This makes D shrink along with V. Remember that V is what you divide by.'),
            o('Không thay đổi', 'It stays the same', 'D chỉ giữ nguyên khi m và V thay đổi cùng số lần. Ở đây chỉ có V thay đổi.', 'D stays the same only if m and V change by the same factor. Here only V changes.'),
            o('Tăng gấp bốn lần', 'It becomes 4 times as large', 'V chỉ thay đổi hai lần và m không đổi. Con viết lại D = m/V rồi thay V mới vào.', 'V changes by a factor of only two, and m does not change. Write D = m/V with the new V.')
          ],
          'D = m/V. Khối lượng m giữ nguyên, thể tích V còn một nửa nên D gấp đôi. Miếng mút bị nén chặt hơn nên mỗi cm³ nặng hơn trước.',
          'D = m/V. The mass m stays the same and V is halved, so D doubles. The squeezed foam is packed tighter, so each cm³ has more mass.'),
        q('p8-dn-units-calc-de1', 'compute', 'p8-dn-units-calc', 'p8-density',
          'Bảng cho biết bốn chai đựng bốn chất lỏng khác nhau (số giả sử). Chất lỏng nào có khối lượng riêng 1100 kg/m³?',
          'The table shows four bottles with four different liquids (made-up values). Which liquid has a density of 1100 kg/m³?',
          [
            o('Chai 1', 'Bottle 1', 'Chất lỏng này nặng nhất vì có nhiều nhất. Con chia m cho V rồi mới so.', 'This liquid has the most mass because there is most of it. Divide m by V before comparing.'),
            o('Chai 2', 'Bottle 2', 'Số 110 trong bảng là khối lượng, chưa phải khối lượng riêng. Con chia tiếp cho thể tích.', 'The 110 in the table is a mass, not a density. Divide it by the volume.'),
            o('Chai 3', 'Bottle 3', 'Cách này lấy V chia cho m. Khối lượng riêng là m chia cho V.', 'This divides V by m. Density is m divided by V.'),
            o('Chai 4', 'Bottle 4', '275 : 250 = 1,1 g/cm³, rồi nhân 1000 để đổi ra kg/m³.', '275 ÷ 250 = 1.1 g/cm³. Multiply by 1000 to get kg/m³.', true)
          ],
          '1100 kg/m³ = 1,1 g/cm³. Tính m/V: chai 1 là 1; chai 2 là 0,88; chai 3 khoảng 0,91; chai 4 là 1,1 (g/cm³).',
          '1100 kg/m³ = 1.1 g/cm³. Work out m/V: bottle 1 gives 1, bottle 2 gives 0.88, bottle 3 about 0.91, and bottle 4 gives 1.1 (g/cm³).'),
        q('p8-dn-units-calc-de2', 'real-world', 'p8-dn-units-calc', 'p8-density',
          'Lọ thuỷ tinh rỗng nặng 150 g, chứa đầy được 250 mL mật ong. Giả sử mật ong có khối lượng riêng 1,4 g/cm³. Lọ đầy mật ong nặng bao nhiêu?',
          'An empty glass jar has a mass of 150 g and holds 250 mL of honey. Suppose honey has a density of 1.4 g/cm³. What is the mass of the jar when full of honey?',
          [
            o('350 g', '350 g', 'Số này mới là phần mật ong. Con đọc lại xem đề hỏi cân những gì.', 'This is only the honey. Read again what is being weighed.'),
            o('500 g', '500 g', 'Tính khối lượng mật ong rồi cộng thêm vỏ lọ.', 'Find the mass of the honey, then add the jar.', true),
            o('400 g', '400 g', 'Số này coi mỗi mL mật ong nặng 1 g như nước. Con dùng khối lượng riêng của mật ong.', 'This treats each mL of honey as 1 g, like water. Use the density of honey.'),
            o('560 g', '560 g', 'Số này nhân 1,4 với cả vỏ lọ. Khối lượng riêng của mật ong chỉ dùng cho phần mật ong.', 'This multiplies the jar by 1.4 too. The density of honey applies only to the honey.')
          ],
          '250 mL = 250 cm³. Mật ong nặng 1,4 × 250 = 350 g. Cả lọ nặng 350 + 150 = 500 g.',
          '250 mL = 250 cm³. The honey has a mass of 1.4 × 250 = 350 g. Jar and honey together: 350 + 150 = 500 g.'),
        q('p8-dn-measure-de1', 'compute', 'p8-dn-measure', 'p8-density',
          'Khối kim loại đặc nặng 126 g được thả chìm hẳn vào bình chia độ như hình (số giả sử). Khối lượng riêng của kim loại là bao nhiêu?',
          'A solid metal block of mass 126 g is fully sunk in a measuring cylinder, as shown (made-up values). What is the density of the metal?',
          [
            o('khoảng 2,3 g/cm³', 'about 2.3 g/cm³', 'Số này chia cho mực nước lúc sau, tính cả nước có sẵn. Con chỉ lấy phần dâng thêm.', 'This divides by the final level, which includes the water already there. Use only the rise.'),
            o('khoảng 3,2 g/cm³', 'about 3.2 g/cm³', 'Số này chia cho lượng nước lúc đầu. Đó là thể tích nước, chưa phải thể tích khối kim loại.', 'This divides by the starting amount of water. That is the volume of the water, not of the block.'),
            o('8,4 g/cm³', '8.4 g/cm³', 'Lấy phần nước dâng làm V rồi chia m cho V.', 'Use the rise of the water as V, then divide m by V.', true),
            o('khoảng 0,12 g/cm³', 'about 0.12 g/cm³', 'Số này lấy V chia cho m. Con đổi lại, lấy khối lượng chia cho thể tích.', 'This divides V by m. Turn it round: divide mass by volume.')
          ],
          'Mực nước dâng từ 40 mL lên 55 mL nên V = 15 mL = 15 cm³. D = 126 : 15 = 8,4 g/cm³.',
          'The water rises from 40 mL to 55 mL, so V = 15 mL = 15 cm³. D = 126 ÷ 15 = 8.4 g/cm³.'),
        q('p8-dn-measure-de2', 'find-error', 'p8-dn-measure', 'p8-density',
          'Lan cân một nút bần khô rồi thả vào bình chia độ. Nút nổi trên mặt nước, Lan lấy phần nước dâng làm thể tích của nút. Khối lượng riêng Lan tính ra sai thế nào?',
          'Lan weighs a dry cork and drops it into a measuring cylinder. The cork floats, and Lan takes the rise of the water as its volume. How is her density wrong?',
          [
            o('Nhỏ hơn thật, vì V mới tính phần chìm', 'Too small, as V covers only the sunken part', 'Lí do thì đúng, nhưng V nằm dưới dấu chia. Con xem V nhỏ đi thì thương thay đổi thế nào.', 'The reason is right, but V is what you divide by. What happens to the result when V gets smaller?'),
            o('Vẫn đúng, vì nước đã dâng lên', 'Not wrong, as the water did rise', 'Nước dâng chỉ bằng thể tích phần nằm dưới mặt nước. Con xem nút bần có chìm hẳn không.', 'The rise equals only the volume under the water. Check whether the whole cork is under.'),
            o('Lớn hơn thật, vì V mới tính phần chìm', 'Too large, as V covers only the sunken part', 'Phần nhô lên chưa được tính nên V quá nhỏ, m/V thành quá lớn.', 'The part above the water is left out, so V is too small and m/V is too large.', true),
            o('Lớn hơn thật, vì nút ngấm nước nặng thêm', 'Too large, as the wet cork weighs more', 'Lan cân lúc nút còn khô nên m vẫn đúng. Con xem lại cách đo V.', 'Lan weighed the cork while it was dry, so m is right. Look at how V was measured.')
          ],
          'Đo thể tích bằng nước dâng chỉ đúng khi vật chìm hẳn. Nút bần nổi nên V đo được nhỏ hơn thật, D = m/V tính ra lớn hơn thật.',
          'The water-rise method works only when the object is fully under. The cork floats, so the measured V is too small and D = m/V comes out too large.'),
        q('p8-pr-concept-de1', 'explain', 'p8-pr-concept', 'p8-pressure',
          'Hình vẽ ba lực tác dụng lên mặt một bức tường. Lực nào là áp lực lên tường?',
          'The picture shows three forces acting on the face of a wall. Which one is a pressing force on the wall?',
          [
            o('Chỉ lực 3', 'Force 3 only', 'Lực 3 chạy dọc theo tường nên không ép vào tường. Áp lực không nhất thiết phải hướng xuống.', 'Force 3 runs along the wall, so it does not press into it. A pressing force need not point down.'),
            o('Lực 1 và lực 2', 'Forces 1 and 2', 'Lực 2 có chạm vào tường nhưng bị xiên. Con so phương của từng lực với mặt tường.', 'Force 2 does touch the wall, but it is slanted. Compare the direction of each force with the wall.'),
            o('Cả ba lực', 'All three forces', 'Chạm vào tường thôi thì chưa đủ. Con nhớ lại áp lực phải có phương thế nào với mặt bị ép.', 'Touching the wall is not enough. Recall the direction a pressing force must have.'),
            o('Chỉ lực 1', 'Force 1 only', 'Lực 1 có phương vuông góc với mặt tường.', 'Force 1 is at right angles to the face of the wall.', true)
          ],
          'Áp lực là lực ép có phương vuông góc với mặt bị ép. Mặt tường thẳng đứng nên áp lực lên tường có phương nằm ngang.',
          'A pressing force acts at right angles to the surface. The wall is upright, so a pressing force on it is horizontal.'),
        q('p8-pr-concept-de2', 'what-if', 'p8-pr-concept', 'p8-pressure',
          'Cây nến hình trụ đứng yên trên đĩa, cháy tới khi chỉ còn một nửa chiều cao như hình. Đáy nến vẫn rộng như cũ, sáp không chảy ra đĩa. Áp suất nến ép lên đĩa thay đổi thế nào?',
          'A cylindrical candle stands on a plate and burns down to half its height, as shown. Its base stays the same size and no wax runs onto the plate. How does its pressure on the plate change?',
          [
            o('Không đổi', 'It stays the same', 'Cách này mới xét diện tích đáy. Con xem trọng lượng của nến có còn như cũ không.', 'This looks only at the base area. Check whether the candle still weighs the same.'),
            o('Giảm một nửa', 'It halves', 'Nến nhẹ đi một nửa, còn diện tích bị ép giữ nguyên.', 'The candle weighs half as much, while the area pressed stays the same.', true),
            o('Tăng gấp đôi', 'It doubles', 'Nến thấp đi không làm đáy nhỏ lại. Con xét riêng F rồi xét riêng S.', 'A shorter candle does not have a smaller base. Look at F, then at S.'),
            o('Còn một phần tư', 'It drops to a quarter', 'Cách này cho cả F và S cùng thay đổi. Con đọc lại xem đáy nến có đổi không.', 'This changes both F and S. Read again whether the base changes.')
          ],
          'Nến còn một nửa nên áp lực F còn một nửa. Diện tích S không đổi, vậy p = F/S giảm một nửa.',
          'Half the candle is left, so the force F is halved. The area S is unchanged, so p = F/S is halved.'),
        q('p8-pr-calc-de1', 'compute', 'p8-pr-calc', 'p8-pressure',
          'Tủ lạnh nặng 720 N đứng trên bốn chân. Giả sử mỗi chân chạm sàn 15 cm². Áp suất tủ gây lên sàn là bao nhiêu?',
          'A fridge weighing 720 N stands on four feet. Suppose each foot touches the floor over 15 cm². What pressure does the fridge put on the floor?',
          [
            o('480 000 Pa', '480 000 Pa', 'Số này mới dùng diện tích một chân. Tủ đứng trên bốn chân.', 'This uses the area of one foot. The fridge stands on four.'),
            o('12 Pa', '12 Pa', 'Số này chia cho diện tích tính bằng cm². Con đổi ra m² trước rồi mới có pascal.', 'This divides by an area in cm². Change to m² first to get pascals.'),
            o('1200 Pa', '1200 Pa', 'Số này đổi cm² ra m² bằng cách chia 100. Con nhớ 1 m² = 100 cm × 100 cm.', 'This changes cm² to m² by dividing by 100. Remember 1 m² = 100 cm × 100 cm.'),
            o('120 000 Pa', '120 000 Pa', 'Tính diện tích cả bốn chân, đổi ra m² rồi mới chia.', 'Find the area of all four feet, change it to m², then divide.', true)
          ],
          'S = 4 × 15 = 60 cm² = 0,006 m². p = 720 : 0,006 = 120 000 Pa.',
          'S = 4 × 15 = 60 cm² = 0.006 m². p = 720 ÷ 0.006 = 120 000 Pa.'),
        q('p8-pr-calc-de2', 'real-world', 'p8-pr-calc', 'p8-pressure',
          'Giả sử mặt kệ kính chỉ chịu được áp suất tới 2500 Pa. Bể cá có đáy phẳng rộng 400 cm² đặt trên kệ. Bể cá đầy nước được nặng nhiều nhất bao nhiêu?',
          'Suppose a glass shelf can take a pressure of at most 2500 Pa. A fish tank with a flat base of 400 cm² stands on it. What is the most the full tank may weigh?',
          [
            o('100 N', '100 N', 'Đổi S ra m² rồi lấy p nhân S.', 'Change S to m², then multiply p by S.', true),
            o('62 500 N', '62 500 N', 'Số này lấy p chia cho S. Từ p = F/S, con tìm cách tính F.', 'This divides p by S. Start from p = F/S and work out how to get F.'),
            o('1 000 000 N', '1 000 000 N', 'Số này nhân với 400 mà chưa đổi đơn vị. Pascal đi với mét vuông.', 'This multiplies by 400 without changing the unit. Pascals go with square metres.'),
            o('10 000 N', '10 000 N', 'Số này coi 400 cm² là 4 m². Con thử nghĩ xem 1 m² có bao nhiêu cm².', 'This takes 400 cm² as 4 m². Think how many cm² there are in 1 m².')
          ],
          'S = 400 cm² = 0,04 m². F = p × S = 2500 × 0,04 = 100 N. Nặng hơn mức này thì kệ có thể vỡ, nên con để người lớn chọn chỗ đặt bể.',
          'S = 400 cm² = 0.04 m². F = p × S = 2500 × 0.04 = 100 N. A heavier tank could break the shelf, so let an adult choose where to put it.'),
        q('p8-pr-apply-de1', 'explain', 'p8-pr-apply', 'p8-pressure',
          'Cắt bánh chưng bằng sợi lạt mảnh dễ hơn ấn bánh bằng cạnh chiếc đũa to, dù dùng lực như nhau. Vì sao?',
          'Cutting a banh chung (sticky rice cake) with a thin bamboo string is easier than pressing it with the side of a thick chopstick, even with the same force. Why?',
          [
            o('Lạt có diện tích ép nhỏ nên áp suất lớn', 'The string presses a small area, so p is large', 'Cùng lực, diện tích ép nhỏ hơn thì áp suất lớn hơn.', 'With the same force, a smaller area gives a larger pressure.', true),
            o('Lạt có diện tích ép nhỏ nên áp suất nhỏ', 'The string presses a small area, so p is small', 'Diện tích thì nhận đúng, nhưng S nằm dưới dấu chia. Con xem S nhỏ thì p thế nào.', 'The area is right, but S is what you divide by. What happens to p when S is small?'),
            o('Lạt mảnh làm lực của tay lớn lên', 'The thin string makes your force larger', 'Đề cho lực như nhau. Sợi lạt không làm lực tăng thêm, con so diện tích ép.', 'The question says the forces are equal. The string adds no force, so compare the areas.'),
            o('Lạt mảnh nên bánh bị ép ở chỗ rộng hơn', 'The thin string presses a wider area', 'Sợi mảnh chạm bánh ở một vệt hẹp. Con so vệt này với cạnh chiếc đũa.', 'A thin string touches the cake along a narrow line. Compare it with the side of the chopstick.')
          ],
          'p = F/S. Sợi lạt mảnh làm S rất nhỏ nên cùng một lực đã tạo áp suất đủ lớn để cắt bánh.',
          'p = F/S. The thin string makes S very small, so the same force gives enough pressure to cut the cake.'),
        q('p8-pr-apply-de2', 'real-world', 'p8-pr-apply', 'p8-pressure',
          'Giả sử đất ruộng ướt chỉ chịu được áp suất tới 30 000 Pa, lớn hơn thì xe bị lún. Dựa vào bảng, xe nào đi qua ruộng mà không lún?',
          'Suppose wet field soil can take at most 30 000 Pa before a vehicle sinks. Use the table. Which vehicle can cross without sinking?',
          [
            o('Xe 1', 'Vehicle 1', 'Xe này nhẹ nhất, nhưng diện tích chạm đất cũng nhỏ. Con tính F : S rồi so với 30 000.', 'This one is the lightest, but its contact area is small too. Work out F ÷ S and compare with 30 000.'),
            o('Xe 2', 'Vehicle 2', '12 000 : 0,5 cho áp suất dưới 30 000 Pa.', '12 000 ÷ 0.5 gives a pressure below 30 000 Pa.', true),
            o('Xe 3', 'Vehicle 3', 'Xe này chạm đất rộng nhất, nhưng cũng nặng nhất. Con số 30 000 trong bảng là niutơn, chưa phải pascal.', 'This one has the largest area but is also the heaviest. The 30 000 in the table is in newtons, not pascals.'),
            o('Xe 4', 'Vehicle 4', 'Trọng lượng 16 000 N nhỏ hơn 30 000, nhưng đó chưa phải áp suất. Con chia tiếp cho diện tích.', '16 000 N is less than 30 000, but it is not a pressure. Divide it by the area.')
          ],
          'Áp suất lần lượt là 45 000; 24 000; 37 500; 40 000 Pa. Chỉ xe 2 không vượt 30 000 Pa. Xe nhẹ nhất hay xe có bánh rộng nhất chưa chắc đã an toàn.',
          'The pressures are 45 000, 24 000, 37 500 and 40 000 Pa. Only vehicle 2 stays within 30 000 Pa. The lightest one or the one with the widest contact is not always safe.')
      ]
    },
    {
      id: 'vatly8-chat-long-don-bay', title: { vi: 'Vật lí 8 · Áp suất chất lỏng, lực đẩy và đòn bẩy', en: 'Physics 8 · Liquid pressure, buoyancy and levers' }, goal: GOAL,
      reviews: ['p8-fluid-pressure', 'p8-buoyancy', 'p8-lever'],
      levels: [
        { key: 'p8-fp-liquid', title: { vi: 'Áp suất trong chất lỏng', en: 'Pressure in liquids' }, count: 2 },
        { key: 'p8-fp-air', title: { vi: 'Áp suất khí quyển', en: 'Atmospheric pressure' }, count: 2 },
        { key: 'p8-bu-force', title: { vi: 'Tính và so sánh lực đẩy Archimedes', en: 'Finding and comparing buoyant forces' }, count: 2 },
        { key: 'p8-bu-float', title: { vi: 'Vật nổi và vật chìm', en: 'Floating and sinking' }, count: 2 },
        { key: 'p8-lv-moment', title: { vi: 'Moment lực', en: 'Moment of a force' }, count: 2 },
        { key: 'p8-lv-balance', title: { vi: 'Đòn bẩy cân bằng', en: 'Balanced levers' }, count: 2 }
      ],
      questions: [
        q('p8-fp-liquid-de1', 'explain', 'p8-fp-liquid', 'p8-fluid-pressure',
          'Bình kín chứa đầy nước có hai pit-tông như hình. Tay ấn thêm vào pit-tông nhỏ. Phần áp suất tăng thêm ở ba điểm A, B, C so với nhau thế nào?',
          'A closed container full of water has two pistons, as shown. A hand pushes harder on the small piston. How do the extra pressures at A, B and C compare?',
          [
            o('Ở A lớn nhất', 'A gets the most', 'Cách này cho áp suất yếu dần khi truyền đi. Con nhớ lại nguyên lí Pascal.', 'This makes the pressure fade on the way. Recall Pascal’s principle.'),
            o('Ở C lớn nhất', 'C gets the most', 'Pit-tông rộng hơn cho lực lớn hơn, chưa phải áp suất lớn hơn. Con phân biệt lực với áp suất.', 'A wider piston gives a larger force, not a larger pressure. Keep force and pressure apart.'),
            o('Ở C không tăng thêm', 'C gets nothing extra', 'Tay không chạm vào C, nhưng nước nối liền từ A tới C. Con nghĩ xem nước truyền gì đi.', 'The hand does not touch C, but the water joins A to C. Think what the water passes on.'),
            o('Ở ba điểm bằng nhau', 'They are equal', 'Chất lỏng truyền áp suất đi nguyên vẹn theo mọi hướng.', 'A liquid passes pressure on unchanged in every direction.', true)
          ],
          'Theo nguyên lí Pascal, áp suất tác dụng vào chất lỏng được truyền đi nguyên vẹn theo mọi hướng. Nhờ vậy pit-tông rộng nhận được lực lớn hơn.',
          'By Pascal’s principle, pressure put on a liquid is passed on unchanged in every direction. That is why the wide piston gets a larger force.'),
        q('p8-fp-liquid-de2', 'compute', 'p8-fp-liquid', 'p8-fluid-pressure',
          'Máy ép thuỷ lực có pit-tông nhỏ rộng 4 cm². Ấn lực 45 N lên pit-tông nhỏ thì pit-tông lớn cần rộng bao nhiêu để tạo lực 1800 N? Bỏ qua ma sát.',
          'A hydraulic press has a small piston of 4 cm². You push it with 45 N. How large must the big piston be to give 1800 N? Ignore friction.',
          [
            o('160 cm²', '160 cm²', 'Lực gấp bao nhiêu lần thì diện tích gấp bấy nhiêu lần.', 'The area grows by the same factor as the force.', true),
            o('40 cm²', '40 cm²', 'Số này là số lần lực tăng lên. Con nhân tiếp với diện tích pit-tông nhỏ.', 'This is how many times the force grows. Now multiply by the area of the small piston.'),
            o('450 cm²', '450 cm²', 'Số này lấy 1800 chia cho 4. Con so hai lực trước để biết gấp bao nhiêu lần.', 'This divides 1800 by 4. First compare the two forces to find the factor.'),
            o('0,1 cm²', '0.1 cm²', 'Cách này đảo ngược tỉ số. Lực lớn hơn ở bên pit-tông rộng hay hẹp?', 'This turns the ratio upside down. Is the larger force on the wide or the narrow piston?')
          ],
          'F₂ : F₁ = 1800 : 45 = 40. Áp suất hai bên bằng nhau nên S₂ = 40 × 4 = 160 cm².',
          'F₂ ÷ F₁ = 1800 ÷ 45 = 40. The pressure is the same on both sides, so S₂ = 40 × 4 = 160 cm².'),
        q('p8-fp-air-de1', 'real-world', 'p8-fp-air', 'p8-fluid-pressure',
          'Gói bim bim mang từ biển lên Đà Lạt thì phồng căng lên, dù chưa bóc. Giả sử nhiệt độ hai nơi như nhau. Vì sao?',
          'A sealed bag of crisps is taken from the seaside up to Da Lat, a mountain city. It puffs up, though nobody opened it. Suppose the temperature is the same in both places. Why?',
          [
            o('Khí quyển trên cao ép vào gói mạnh hơn', 'Up high, the air outside presses more', 'Ép mạnh hơn thì gói phải xẹp lại. Con nhớ lại áp suất khí quyển thay đổi thế nào khi lên cao.', 'A stronger push would flatten the bag. Recall how air pressure changes as you go up.'),
            o('Không khí trên núi chui thêm vào gói', 'Mountain air gets into the bag', 'Gói còn kín nên không khí không vào được. Con so áp suất trong và ngoài gói.', 'The bag is still sealed, so no air can get in. Compare the pressures inside and outside.'),
            o('Miếng bim bim sinh thêm khí trong gói', 'The crisps make extra gas in the bag', 'Bim bim khô không sinh ra khí khi đi đường. Con tìm xem thứ gì bên ngoài gói đã thay đổi.', 'Dry crisps do not make gas on the way. Look for what changed outside the bag.'),
            o('Khí quyển trên cao ép vào gói yếu hơn', 'Up high, the air outside presses less', 'Áp suất bên ngoài nhỏ đi nên khí trong gói đẩy vỏ phồng ra.', 'The outside pressure is lower, so the air inside pushes the bag outwards.', true)
          ],
          'Càng lên cao, áp suất khí quyển càng nhỏ. Khí trong gói lúc này có áp suất lớn hơn bên ngoài nên đẩy vỏ gói phồng ra.',
          'The higher you go, the lower the atmospheric pressure. The air in the bag now has a higher pressure than outside, so it pushes the bag out.'),
        q('p8-fp-air-de2', 'explain', 'p8-fp-air', 'p8-fluid-pressure',
          'Ống hút bị thủng một lỗ ở phần nằm trên mặt nước như hình. Con hút mãi mà nước hầu như không lên. Vì sao?',
          'A straw has a hole in the part above the water, as shown. You keep sucking but hardly any water comes up. Why?',
          [
            o('Lỗ thủng làm khí quyển ngừng ép lên mặt nước trong cốc', 'The hole stops the atmosphere pressing on the water in the glass', 'Khí quyển vẫn ép lên mặt nước như cũ. Con xem áp suất ở bên trong ống.', 'The atmosphere still presses on the water as before. Look at the pressure inside the straw.'),
            o('Lực hút của chân không thoát ra ngoài qua lỗ thủng', 'The pull of the vacuum leaks out through the hole', 'Chân không không hút được nước. Con tìm xem thứ gì đẩy nước lên khi ống còn lành.', 'A vacuum does not pull water. Think what pushes the water up in a good straw.'),
            o('Không khí lọt vào nên áp suất trong ống không giảm mấy', 'Air gets in, so the pressure in the straw hardly drops', 'Trong và ngoài gần bằng nhau nên khí quyển không đẩy được nước lên.', 'Inside and outside are nearly equal, so the atmosphere cannot push the water up.', true),
            o('Nước lên tới lỗ thì chảy hết ra ngoài', 'The water rises to the hole and all flows out', 'Đề cho biết nước hầu như không lên, nên chưa tới được lỗ. Con xem thứ gì đi vào qua lỗ.', 'The question says the water hardly rises, so it never gets to the hole. See what comes in through it.')
          ],
          'Nước lên được trong ống nhờ áp suất trong ống nhỏ hơn áp suất khí quyển. Không khí lọt qua lỗ làm hai áp suất gần bằng nhau, nên nước không được đẩy lên.',
          'Water rises in a straw because the pressure inside is lower than atmospheric pressure. Air coming in through the hole makes the two pressures nearly equal, so nothing pushes the water up.'),
        q('p8-bu-force-de1', 'explain', 'p8-bu-force', 'p8-buoyancy',
          'Khối nhôm và khối đồng đều đặc và cùng nặng 5 N, treo vào hai lực kế rồi nhúng chìm hẳn trong nước như hình. Đồng có khối lượng riêng lớn hơn nhôm. Lực kế nào chỉ số lớn hơn?',
          'A solid aluminium block and a solid copper block each weigh 5 N. They hang from two spring scales, fully under water, as shown. Copper is denser than aluminium. Which scale reads more?',
          [
            o('Bên đồng, vì đồng được đẩy lên ít hơn', 'The copper one, as copper is pushed up less', 'Khối đồng có thể tích nhỏ hơn nên lực đẩy nhỏ hơn.', 'The copper block has a smaller volume, so its buoyant force is smaller.', true),
            o('Bên nhôm, vì nhôm được đẩy lên nhiều hơn', 'The aluminium one, as it is pushed up more', 'Lực đẩy lên khối nhôm đúng là lớn hơn. Nhưng nước đẩy lên thì số chỉ lực kế tăng hay giảm?', 'The push on the aluminium is larger, that is true. But does an upward push raise or lower the reading?'),
            o('Bên đồng, vì khối đồng nặng hơn khối nhôm', 'The copper one, as that block weighs more', 'Đề cho hai khối cùng nặng 5 N. Con so thể tích của hai khối.', 'The question says both weigh 5 N. Compare their volumes instead.'),
            o('Hai bên bằng nhau, vì cùng nặng 5 N', 'Both the same, as each weighs 5 N', 'Trọng lượng bằng nhau, nhưng lực đẩy thì chưa chắc. Con xem F_A phụ thuộc vào gì.', 'The weights are equal, but the buoyant forces may not be. See what F_A depends on.')
          ],
          'Cùng khối lượng, đồng có D lớn hơn nên V nhỏ hơn. F_A = d · V nên khối đồng được đẩy lên ít hơn. Lực kế chỉ P − F_A, vì vậy bên đồng chỉ số lớn hơn.',
          'With equal mass, copper has the larger D and so the smaller V. F_A = d · V, so copper is pushed up less. The scale shows P − F_A, so the copper side reads more.'),
        q('p8-bu-force-de2', 'compute', 'p8-bu-force', 'p8-buoyancy',
          'Mỏ neo nặng 500 N, thể tích 0,02 m³ (số giả sử). Người lớn kéo thẳng mỏ neo lên từ từ, lúc nó còn chìm hẳn và đã rời đáy. Cần lực kéo khoảng bao nhiêu? Nước có d = 10 000 N/m³.',
          'An anchor weighs 500 N and has a volume of 0.02 m³ (made-up values). An adult slowly pulls it straight up while it is fully under water and off the bottom. About how large is the pull? For water, d = 10 000 N/m³.',
          [
            o('200 N', '200 N', 'Số này là lực đẩy của nước. Tay phải lo phần trọng lượng còn lại.', 'This is the buoyant force. The person has to hold the rest of the weight.'),
            o('500 N', '500 N', 'Lực này đúng khi kéo trong không khí. Ở đây con xét thêm lực đẩy của nước.', 'This is right in air. Here, include the buoyant force of the water.'),
            o('300 N', '300 N', 'Nước đã đỡ bớt một phần trọng lượng.', 'The water already holds up part of the weight.', true),
            o('700 N', '700 N', 'Số này cộng lực đẩy vào trọng lượng. Con xem lực đẩy hướng lên hay hướng xuống.', 'This adds the buoyant force to the weight. Does the buoyant force point up or down?')
          ],
          'F_A = 10 000 × 0,02 = 200 N, hướng lên. Lực kéo khoảng 500 − 200 = 300 N. Việc kéo neo chỉ để người lớn làm.',
          'F_A = 10 000 × 0.02 = 200 N, pointing up. The pull is about 500 − 200 = 300 N. Leave pulling up an anchor to adults.'),
        q('p8-bu-float-de1', 'explain', 'p8-bu-float', 'p8-buoyancy',
          'Biểu đồ cho khối lượng riêng của ba chất lỏng (số giả sử). Một viên nhựa đặc có khối lượng riêng 1100 kg/m³. Viên nhựa nổi trong chất lỏng nào?',
          'The chart shows the density of three liquids (made-up values). A solid plastic bead has a density of 1100 kg/m³. In which liquids does it float?',
          [
            o('Trong dầu ăn và nước', 'In cooking oil and water', 'Hai chất lỏng này nhẹ hơn viên nhựa khi cùng thể tích. Con xem vật nổi trong chất lỏng nặng hơn hay nhẹ hơn mình.', 'For the same volume, these two are lighter than the bead. Does an object float in a denser or a less dense liquid?'),
            o('Trong cả ba chất lỏng', 'In all three liquids', 'Nhựa không phải lúc nào cũng nổi. Con so 1100 với từng cột.', 'Plastic does not always float. Compare 1100 with each bar.'),
            o('Chỉ trong nước muối', 'Only in salt water', 'Chỉ nước muối có khối lượng riêng lớn hơn viên nhựa.', 'Only the salt water is denser than the bead.', true),
            o('Không nổi trong chất nào', 'In none of them', 'Viên nhựa nặng hơn nước, nhưng con còn phải so với cột cuối.', 'The bead is denser than water, but you still need to compare it with the last bar.')
          ],
          'Vật đặc nổi khi khối lượng riêng nhỏ hơn chất lỏng. 1100 lớn hơn 900 và 1000 nên viên nhựa chìm trong dầu ăn và nước. 1100 nhỏ hơn 1200 nên viên nhựa nổi trong nước muối.',
          'A solid object floats when it is less dense than the liquid. 1100 is more than 900 and 1000, so the bead sinks in oil and water. 1100 is less than 1200, so it floats in salt water.'),
        q('p8-bu-float-de2', 'real-world', 'p8-bu-float', 'p8-buoyancy',
          'Chiếc bè có thể tích 0,3 m³ và nặng 1800 N, thả trên hồ nước ngọt lặng gió (d = 10 000 N/m³). Bè chở thêm được hàng nặng nhiều nhất bao nhiêu mà mặt bè chưa chìm hẳn xuống nước?',
          'A raft has a volume of 0.3 m³ and weighs 1800 N. It floats on a calm freshwater lake (d = 10 000 N/m³). What is the most cargo it can carry before the whole raft goes under water?',
          [
            o('3000 N', '3000 N', 'Số này là lực đẩy lớn nhất. Nước còn phải đỡ cả chiếc bè nữa.', 'This is the largest buoyant force. The water has to hold up the raft as well.'),
            o('1200 N', '1200 N', 'Lấy lực đẩy lớn nhất trừ đi trọng lượng của bè.', 'Take the largest buoyant force and subtract the weight of the raft.', true),
            o('4800 N', '4800 N', 'Số này cộng trọng lượng bè vào lực đẩy. Con nghĩ xem nước phải đỡ những gì.', 'This adds the weight of the raft to the buoyant force. Think what the water must hold up.'),
            o('1800 N', '1800 N', 'Số này là trọng lượng của bè. Con tính lực đẩy khi cả bè vừa chìm hẳn trước.', 'This is the weight of the raft. First find the buoyant force when the raft is just fully under.')
          ],
          'Khi cả bè vừa chìm, F_A = 10 000 × 0,3 = 3000 N. Trừ 1800 N của bè còn 1200 N cho hàng. Đi bè phải có người lớn và mặc áo phao.',
          'When the raft is just under, F_A = 10 000 × 0.3 = 3000 N. Take away the raft’s 1800 N and 1200 N is left for cargo. Only go on a raft with an adult and a life jacket.'),
        q('p8-lv-moment-de1', 'explain', 'p8-lv-moment', 'p8-lever',
          'Ba lực F₁, F₂, F₃ có độ lớn bằng nhau, mỗi lần chỉ một lực tác dụng lên cán cờ-lê như hình. Lực nào gây moment lớn nhất đối với O?',
          'Forces F₁, F₂ and F₃ are equal in size. One at a time, they act on the spanner handle as shown. Which one gives the largest moment about O?',
          [
            o('Lực F₁', 'Force F₁', 'F₁ vuông góc với cán nhưng đặt gần O. Con so khoảng cách của F₁ và F₂ tới O.', 'F₁ is at right angles to the handle but close to O. Compare the distances of F₁ and F₂ from O.'),
            o('Lực F₂', 'Force F₂', 'F₂ vuông góc với cán và ở xa O nhất nên cánh tay đòn dài nhất.', 'F₂ is at right angles to the handle and farthest from O, so it has the longest arm.', true),
            o('Lực F₃', 'Force F₃', 'F₃ ở đầu cán, nhưng con kéo dài mũi tên ra xem giá của lực có đi qua O không.', 'F₃ is at the end of the handle, but extend its arrow and see whether the line passes through O.'),
            o('Cả ba như nhau', 'All three are the same', 'Lực bằng nhau thì chưa đủ. Con so thêm cánh tay đòn của từng lực.', 'Equal forces are not enough. Compare the arm of each force too.')
          ],
          'M = F · d. Ba lực bằng nhau nên lực nào có cánh tay đòn dài nhất thì moment lớn nhất. Giá của F₃ đi qua O nên moment của F₃ bằng 0.',
          'M = F · d. The forces are equal, so the one with the longest arm gives the largest moment. The line of F₃ passes through O, so its moment is 0.'),
        q('p8-lv-moment-de2', 'find-error', 'p8-lv-moment', 'p8-lever',
          'Lực F = 40 N kéo xiên đầu một thanh có trục quay O như hình. Bảo tính M = 40 · 0,25 = 10 N·m. Bảo sai ở đâu?',
          'A force F = 40 N pulls at a slant on the end of a bar that turns about O, as shown. Bao works out M = 40 × 0.25 = 10 N·m. Where is the mistake?',
          [
            o('Đổi sai 25 cm ra mét', 'He changed 25 cm to metres wrongly', '25 cm đúng là 0,25 m. Con xem đoạn 25 cm có vuông góc với giá của lực không.', '25 cm really is 0.25 m. Check whether the 25 cm line is at right angles to the line of the force.'),
            o('Lấy nhầm cánh tay đòn', 'He used the wrong arm', 'Cánh tay đòn phải vuông góc với giá của lực.', 'The arm must be at right angles to the line of the force.', true),
            o('Phải chia lực cho khoảng cách', 'He should divide force by distance', 'Moment là tích F · d nên phép nhân đúng rồi. Con xem lại d là đoạn nào.', 'A moment is the product F · d, so multiplying is right. Check which length is d.'),
            o('Phải cộng cả hai khoảng cách', 'He should add both distances', 'Mỗi lực chỉ có một cánh tay đòn. Con chọn đoạn vuông góc với giá của lực.', 'Each force has only one arm. Choose the length at right angles to the line of the force.')
          ],
          'Cánh tay đòn là khoảng cách vuông góc từ O tới giá của lực, ở đây là 20 cm = 0,2 m. Vậy M = 40 · 0,2 = 8 N·m.',
          'The arm is the perpendicular distance from O to the line of the force, here 20 cm = 0.2 m. So M = 40 × 0.2 = 8 N·m.'),
        q('p8-lv-balance-de1', 'compute', 'p8-lv-balance', 'p8-lever',
          'Thanh rất nhẹ có các vạch cách đều nhau như hình. Bên trái treo 3 quả nặng ở vạch 4. Bên phải có 2 quả giống hệt. Treo cả 2 quả vào vạch nào thì thanh cân bằng?',
          'A very light bar has evenly spaced marks, as shown. On the left, 3 weights hang from mark 4. You have 2 identical weights for the right. At which mark do both go to balance the bar?',
          [
            o('Vạch 3', 'Mark 3', 'Số 3 là số quả nặng bên trái, chưa phải khoảng cách cần tìm. Con tính tích số quả với số vạch.', 'The 3 is the number of weights on the left, not the distance you need. Multiply weights by marks.'),
            o('Vạch 4', 'Mark 4', 'Cùng khoảng cách thì bên 3 quả có moment lớn hơn. Bên ít quả hơn phải ở xa O hơn.', 'At the same distance, the side with 3 weights has the larger moment. Fewer weights must hang farther out.'),
            o('Vạch 5', 'Mark 5', 'Cách này bớt 1 quả thì thêm 1 vạch. Moment là phép nhân, con so hai tích.', 'This adds 1 mark for 1 weight fewer. A moment is a product, so compare the two products.'),
            o('Vạch 6', 'Mark 6', 'Hai bên có tích số quả với số vạch bằng nhau.', 'Weights times marks is the same on both sides.', true)
          ],
          'Bên trái: 3 × 4 = 12. Bên phải: 2 × 6 = 12. Hai moment ngược chiều bằng nhau nên thanh cân bằng.',
          'Left: 3 × 4 = 12. Right: 2 × 6 = 12. The two opposite moments are equal, so the bar balances.'),
        q('p8-lv-balance-de2', 'real-world', 'p8-lv-balance', 'p8-lever',
          'Người lớn dùng xà beng bẩy một hòn đá. Hòn đá ép 600 N lên xà beng ở chỗ cách điểm tựa 0,2 m. Phía bên kia điểm tựa, người đó ấn vuông góc một lực 80 N. Hòn đá có bị nhấc lên không?',
          'An adult uses a crowbar to lift a rock. The rock presses on the bar with 600 N, 0.2 m from the pivot. On the other side of the pivot, the adult pushes with 80 N at right angles to the bar. Will the rock lift?',
          [
            o('Chưa biết, còn thiếu cánh tay đòn của tay', 'Not known, as the arm of the hand is missing', 'Phải biết tay ấn cách điểm tựa bao xa mới so được hai moment.', 'You need the distance from the hand to the pivot to compare the moments.', true),
            o('Chưa biết, còn thiếu thể tích của hòn đá', 'Not known, as the volume of the rock is missing', 'Lực đá ép lên xà beng đã cho sẵn. Con viết moment hai bên xem còn thiếu số nào.', 'The force of the rock on the bar is given. Write both moments and see which number is missing.'),
            o('Không, vì 80 N nhỏ hơn 600 N nhiều', 'No, as 80 N is much less than 600 N', 'Lực nhỏ vẫn có thể thắng lực lớn nếu cánh tay đòn đủ dài. Con so moment thay vì so lực.', 'A small force can beat a large one if its arm is long enough. Compare moments, not forces.'),
            o('Có, vì xà beng luôn làm lực lớn lên', 'Yes, as a crowbar always makes a force larger', 'Ấn quá gần điểm tựa thì vẫn không đủ. Con xem moment của tay phụ thuộc vào gì.', 'Pushing too close to the pivot is not enough. See what the moment of the hand depends on.')
          ],
          'Moment của đá là 600 · 0,2 = 120 N·m. Moment của tay là 80 · d mà đề chưa cho d. Tay phải ấn cách điểm tựa hơn 120 : 80 = 1,5 m thì đá mới nhấc lên.',
          'The moment of the rock is 600 × 0.2 = 120 N·m. The moment of the hand is 80 × d, but d is not given. The hand must be more than 120 ÷ 80 = 1.5 m from the pivot to lift the rock.')
      ]
    },
    {
      id: 'vatly8-dien-tich-mach-dien', title: { vi: 'Vật lí 8 · Điện tích và mạch điện', en: 'Physics 8 · Electric charge and circuits' }, goal: GOAL,
      reviews: ['p8-charges', 'p8-circuits'],
      levels: [
        { key: 'p8-ch-transfer', title: { vi: 'Nhiễm điện do cọ xát', en: 'Charging by rubbing' }, count: 2 },
        { key: 'p8-ch-force', title: { vi: 'Hút nhau và đẩy nhau', en: 'Attraction and repulsion' }, count: 2 },
        { key: 'p8-cr-loop', title: { vi: 'Mạch điện kín', en: 'Closed circuits' }, count: 2 },
        { key: 'p8-cr-dir', title: { vi: 'Chiều dòng điện', en: 'Direction of current' }, count: 2 }
      ],
      questions: [
        q('p8-ch-transfer-de1', 'explain', 'p8-ch-transfer', 'p8-charges',
          'Hình vẽ các điện tích trên thước nhựa trước và sau khi cọ với một mảnh vải. Lúc đầu mảnh vải trung hoà điện. Sau khi cọ, tổng điện tích của mảnh vải là bao nhiêu?',
          'The picture shows the charges on a plastic ruler before and after it is rubbed with a cloth. The cloth was neutral at first. What is the total charge of the cloth after rubbing?',
          [
            o('−3', '−3', 'Số này là tổng điện tích của thước. Con xem electron đã rời khỏi vật nào.', 'This is the total charge of the ruler. See which object the electrons left.'),
            o('0', '0', 'Vải trung hoà lúc đầu, nhưng electron đã chuyển đi. Con đếm số dấu − của thước trước và sau.', 'The cloth was neutral at first, but electrons have moved. Count the − signs on the ruler before and after.'),
            o('+9', '+9', 'Số này đếm mọi dấu − trên thước. Con chỉ tính những electron vừa chuyển sang.', 'This counts every − sign on the ruler. Count only the electrons that have just moved.'),
            o('+3', '+3', 'Thước nhận bao nhiêu electron thì vải mất bấy nhiêu.', 'The cloth loses as many electrons as the ruler gains.', true)
          ],
          'Thước có thêm 9 − 6 = 3 electron, lấy từ vải. Vải mất 3 electron nên thừa 3 điện tích dương, tổng là +3. Cọ xát không tạo ra điện tích mới.',
          'The ruler gained 9 − 6 = 3 electrons from the cloth. The cloth lost 3 electrons, so its total is +3. Rubbing does not make new charge.'),
        q('p8-ch-transfer-de2', 'real-world', 'p8-ch-transfer', 'p8-charges',
          'Hôm hanh khô, Mai cọ thước nhựa vào len thì thước hút được vụn giấy. Hôm trời nồm ẩm, Mai làm y như vậy mà thước hầu như không hút. Vì sao?',
          'On a dry day, Mai rubs a plastic ruler on wool and it picks up bits of paper. On a very humid day she does the same, but the ruler hardly picks up any. Why?',
          [
            o('Hơi ẩm làm electron của thước biến mất', 'Damp air destroys the electrons on the ruler', 'Electron không tự mất đi, chỉ chuyển sang chỗ khác. Con nghĩ xem hơi ẩm giúp chúng đi đâu.', 'Electrons do not vanish, they only move. Think where damp air helps them go.'),
            o('Trời ẩm thì cọ xát sinh ra ít điện tích hơn', 'In damp air, rubbing creates less charge', 'Cọ xát chưa bao giờ sinh ra điện tích, chỉ làm electron dịch chuyển. Con xem điện tích trên thước có ở lại lâu không.', 'Rubbing never creates charge, it only moves electrons. Does the charge stay on the ruler for long?'),
            o('Hơi ẩm giúp điện tích trên thước thoát bớt', 'Damp air helps charge leave the ruler', 'Điện tích thoát đi gần hết nên thước hút yếu hẳn.', 'Most of the charge has gone, so the pull is much weaker.', true),
            o('Trời ẩm thì thước và giấy luôn đẩy nhau', 'In damp air, ruler and paper always repel', 'Nếu đẩy nhau thì vụn giấy phải bay ra xa. Đề chỉ nói thước hầu như không hút.', 'If they repelled, the paper would fly away. The question only says that the ruler hardly attracts it.')
          ],
          'Thước hút được vụn giấy nhờ đang nhiễm điện. Hơi ẩm giúp điện tích trên thước thoát bớt, nên thí nghiệm này làm hôm hanh khô thì rõ hơn.',
          'The ruler attracts paper because it is charged. Damp air helps that charge leave the ruler, so this experiment works better on a dry day.'),
        q('p8-ch-force-de1', 'explain', 'p8-ch-force', 'p8-charges',
          'Hai cặp quả cầu nhẹ treo trên dây và đứng yên như hình. Hình nào cho con biết chắc chắn cả hai quả cầu đều đã nhiễm điện?',
          'Two pairs of light balls hang still on threads, as shown. Which picture tells you for sure that both balls are charged?',
          [
            o('Chỉ hình 2', 'Picture 2 only', 'Hút nhau thì có thể một quả vẫn trung hoà, giống vụn giấy bị thước hút. Con xem hình còn lại.', 'When balls attract, one may still be neutral, like paper pulled by a ruler. Look at the other picture.'),
            o('Chỉ hình 1', 'Picture 1 only', 'Muốn đẩy nhau thì cả hai quả phải nhiễm điện cùng dấu.', 'To repel, both balls must have the same kind of charge.', true),
            o('Cả hai hình', 'Both pictures', 'Một hình đúng là chắc chắn. Với hình còn lại, con thử nghĩ tới vật nhẹ chưa nhiễm điện.', 'One picture does make it certain. For the other, think of a light object that is not charged.'),
            o('Không hình nào', 'Neither picture', 'Hai quả cầu chưa nhiễm điện thì không tự đẩy nhau ra. Con xem hình nào cho thấy điều đó.', 'Two uncharged balls do not push each other apart. Find the picture that shows this.')
          ],
          'Hình 1 hai quả đẩy nhau, chỉ xảy ra khi cả hai nhiễm điện cùng dấu. Hình 2 hai quả hút nhau, có thể do khác dấu, cũng có thể một quả nhiễm điện còn quả kia trung hoà.',
          'In picture 1 the balls repel, which happens only when both have the same kind of charge. In picture 2 they attract: the charges may be unlike, or one ball may be charged and the other neutral.'),
        q('p8-ch-force-de2', 'real-world', 'p8-ch-force', 'p8-charges',
          'Ở xưởng sơn xe đạp, súng phun làm mọi hạt bột sơn nhiễm điện dương. Khung xe nên nhiễm điện gì để hút sơn, và vì sao các hạt sơn bay toả đều?',
          'In a bicycle paint shop, the spray gun gives every grain of paint powder a positive charge. Which charge should the frame have to attract the paint, and why do the grains spread out evenly?',
          [
            o('Khung âm, các hạt sơn đẩy nhau', 'Frame negative, grains repel each other', 'Khác dấu thì hút nhau, cùng dấu thì đẩy nhau.', 'Unlike charges attract and like charges repel.', true),
            o('Khung dương, các hạt sơn đẩy nhau', 'Frame positive, grains repel each other', 'Các hạt sơn đẩy nhau là đúng. Nhưng khung cùng dấu với sơn thì hút hay đẩy sơn?', 'The grains do repel. But would a frame with the same charge attract or repel them?'),
            o('Khung âm, các hạt sơn hút nhau', 'Frame negative, grains attract each other', 'Dấu của khung thì đúng. Các hạt sơn cùng dấu mà hút nhau thì sẽ vón cục, con xem lại.', 'The frame is right. If the grains attracted each other they would clump. Check their charges.'),
            o('Khung dương, các hạt sơn hút nhau', 'Frame positive, grains attract each other', 'Cách này đổi ngược cả hai quy tắc. Con nhớ lại vật cùng dấu và vật khác dấu tác dụng lên nhau thế nào.', 'This swaps both rules. Recall what like charges do and what unlike charges do.')
          ],
          'Sơn mang điện dương nên khung mang điện âm sẽ hút sơn bám chắc. Mọi hạt sơn cùng dấu nên đẩy nhau, bay toả đều. Việc này chỉ thợ được đào tạo làm.',
          'The paint is positive, so a negative frame attracts it. All the grains have the same charge, so they repel and spread out. Only trained workers do this job.'),
        q('p8-cr-loop-de1', 'explain', 'p8-cr-loop', 'p8-circuits',
          'Bóng đèn và pin trong bốn sơ đồ đều còn tốt. Đèn ở sơ đồ nào sáng?',
          'The bulbs and batteries in all four diagrams are in good order. In which diagram does the bulb light up?',
          [
            o('Sơ đồ A', 'Diagram A', 'Con nhìn công tắc trong sơ đồ này xem hai tiếp điểm có nối với nhau không.', 'Look at the switch in this diagram. Are its two contacts joined?'),
            o('Sơ đồ B', 'Diagram B', 'Công tắc đã đóng, nhưng con lần theo dây ở cạnh dưới xem có liền hết không.', 'The switch is closed, but follow the bottom wire. Is it unbroken all the way?'),
            o('Sơ đồ C', 'Diagram C', 'Mạch này kín và có pin.', 'This circuit is closed and has a battery.', true),
            o('Sơ đồ D', 'Diagram D', 'Vòng dây này kín, nhưng con tìm xem nguồn điện nằm ở đâu.', 'This loop is closed, but look for the source of electricity.')
          ],
          'Đèn sáng khi mạch kín và có nguồn điện. A hở ở công tắc, B hở ở dây, D không có pin. Con chỉ lắp mạch pin cùng bố mẹ hoặc thầy cô.',
          'A bulb lights when the circuit is closed and has a source. A is open at the switch, B has a broken wire, and D has no battery. Only build battery circuits with a parent or teacher.'),
        q('p8-cr-loop-de2', 'real-world', 'p8-cr-loop', 'p8-circuits',
          'Trò chơi luồn vòng chạy bằng pin: con đưa một vòng kim loại dọc theo sợi dây đồng uốn cong. Vòng chạm vào dây thì đèn sáng. Vì sao?',
          'In a battery-powered steady-hand game, you move a metal loop along a bent copper wire. When the loop touches the wire, the bulb lights up. Why?',
          [
            o('Chỗ chạm làm cho mạch điện kín', 'The touch closes the circuit', 'Vòng và dây hoạt động như hai tiếp điểm của công tắc.', 'The loop and the wire act like the two contacts of a switch.', true),
            o('Chỗ chạm làm cho mạch điện hở', 'The touch opens the circuit', 'Mạch hở thì đèn tắt. Con xem lúc vòng chưa chạm dây, mạch bị ngắt ở đâu.', 'A bulb is off when the circuit is open. Where is the gap before the loop touches the wire?'),
            o('Chỗ chạm tự sinh ra dòng điện', 'The touch itself makes a current', 'Hai mẩu kim loại chạm nhau không thay được nguồn điện. Con tìm bộ phận cung cấp năng lượng.', 'Two pieces of metal touching cannot replace a source. Find the part that supplies the energy.'),
            o('Chỗ chạm làm đảo hai cực pin', 'The touch swaps the battery poles', 'Pin nằm yên nên hai cực không đổi chỗ. Con lần theo đường đi của dòng điện.', 'The battery does not move, so its poles stay put. Trace the path of the current.')
          ],
          'Lúc chưa chạm, giữa vòng và dây có khe hở nên mạch hở. Khi chạm, khe hở được nối lại, mạch kín và có pin nên đèn sáng.',
          'Before the touch there is a gap between loop and wire, so the circuit is open. The touch closes the gap. With a battery in a closed circuit, the bulb lights up.'),
        q('p8-cr-dir-de1', 'explain', 'p8-cr-dir', 'p8-circuits',
          'Mạch kín trong hình có pin và một bóng đèn. Ở cạnh trái, dòng điện quy ước đi theo mũi tên nào, và vì sao?',
          'The closed circuit in the picture has a battery and a bulb. On the left side, which arrow shows the conventional current, and why?',
          [
            o('Mũi tên 1, đi ra từ vạch dài', 'Arrow 1, leaving from the long line', 'Lí do thì đúng. Con đặt ngón tay lên vạch dài rồi lần theo dây, tới cạnh trái thì đi lên hay đi xuống?', 'The reason is right. Put a finger on the long line and follow the wire. Do you go up or down the left side?'),
            o('Mũi tên 1, đi ra từ vạch ngắn', 'Arrow 1, leaving from the short line', 'Vạch ngắn là cực âm. Con nhớ lại dòng điện quy ước đi ra từ cực nào.', 'The short line is the negative pole. Recall which pole conventional current leaves from.'),
            o('Mũi tên 2, đi ra từ vạch ngắn', 'Arrow 2, leaving from the short line', 'Trong hình, vạch ngắn nối về phía cạnh phải. Con xem lại vạch nào nối với cạnh trái.', 'In the picture, the short line leads to the right side. Check which line leads to the left side.'),
            o('Mũi tên 2, đi ra từ vạch dài', 'Arrow 2, leaving from the long line', 'Vạch dài là cực dương, dòng điện quy ước từ đó đi ra mạch ngoài.', 'The long line is the positive pole, and conventional current leaves it for the outer circuit.', true)
          ],
          'Kí hiệu pin có vạch dài là cực dương, vạch ngắn là cực âm. Dòng điện quy ước ra khỏi vạch dài, sang trái, đi xuống cạnh trái, qua đèn rồi về vạch ngắn.',
          'In the battery symbol, the long line is positive and the short line is negative. Conventional current leaves the long line, goes left, down the left side, through the bulb and back to the short line.'),
        q('p8-cr-dir-de2', 'what-if', 'p8-cr-dir', 'p8-circuits',
          'Trong đoạn dây đồng ở hình, các electron đang dịch chuyển sang trái. Con suy ra được điều gì?',
          'In the copper wire shown, the electrons are moving to the left. What can you work out?',
          [
            o('Dòng điện sang trái, đầu trái nối cực âm', 'Current goes left, left end joins the − pole', 'Đây là chiều của electron. Dòng điện quy ước trong dây kim loại đi ngược với electron.', 'This is the way the electrons go. In a metal wire, conventional current is opposite to them.'),
            o('Dòng điện sang phải, đầu trái nối cực dương', 'Current goes right, left end joins the + pole', 'Electron mang điện âm nên đi về phía cực dương, ngược chiều dòng điện.', 'Electrons are negative, so they move toward the positive pole, opposite to the current.', true),
            o('Dòng điện sang phải, đầu trái nối cực âm', 'Current goes right, left end joins the − pole', 'Chiều dòng điện thì đúng. Nhưng electron mang điện âm thì chạy về phía cực nào?', 'The current is right. But electrons are negative, so which pole do they move toward?'),
            o('Dòng điện sang trái, đầu trái nối cực dương', 'Current goes left, left end joins the + pole', 'Tìm cực thì đúng. Ở mạch ngoài, dòng điện quy ước đi từ cực dương sang cực âm, con xem lại chiều.', 'The pole is right. In the outer circuit, conventional current goes from + to −, so check the direction.')
          ],
          'Electron mang điện âm nên bị hút về cực dương, vậy đầu trái nối về phía cực dương. Dòng điện quy ước đi từ cực dương sang cực âm, tức là sang phải.',
          'Electrons are negative, so the positive pole attracts them, and the left end leads to it. Conventional current goes from + to −, which is to the right.')
      ]
    },
    {
      id: 'vatly8-tac-dung-do-dien', title: { vi: 'Vật lí 8 · Tác dụng của dòng điện và cách đo', en: 'Physics 8 · Effects of current and measuring it' }, goal: GOAL,
      reviews: ['p8-current-effects', 'p8-meters'],
      levels: [
        { key: 'p8-ce-effects', title: { vi: 'Nhận ra các tác dụng của dòng điện', en: 'Spotting the effects of current' }, count: 2 },
        { key: 'p8-ce-use', title: { vi: 'Dùng điện có ích và an toàn', en: 'Using electricity well and safely' }, count: 2 },
        { key: 'p8-me-connect', title: { vi: 'Mắc ampe kế và vôn kế', en: 'Connecting ammeters and voltmeters' }, count: 2 },
        { key: 'p8-me-values', title: { vi: 'Đọc số đo và đổi đơn vị', en: 'Reading values and changing units' }, count: 2 }
      ],
      questions: [
        q('p8-ce-effects-de1', 'find-error', 'p8-ce-effects', 'p8-current-effects',
          'Hà lập bảng nối hiện tượng với tác dụng của dòng điện. Dòng nào trong bảng ghi sai?',
          'Ha makes a table that matches what happens with an effect of current. Which row is wrong?',
          [
            o('Dòng 1', 'Row 1', 'Dòng điện làm dây trong bàn là nóng lên, nên dòng này đúng. Con xem các dòng còn lại.', 'The current heats the wire in the iron, so this row is right. Check the others.'),
            o('Dòng 2', 'Row 2', 'Đèn LED phát ra ánh sáng khi có dòng điện, nên dòng này đúng. Con xem các dòng còn lại.', 'An LED gives out light when a current flows, so this row is right. Check the others.'),
            o('Dòng 3', 'Row 3', 'Đồng tách ra khỏi dung dịch rồi bám vào thìa, không phải do nóng lên.', 'Copper comes out of the solution and coats the spoon. Heating is not the cause.', true),
            o('Dòng 4', 'Row 4', 'Dòng điện tác động lên cơ của cơ thể, nên dòng này đúng. Con xem các dòng còn lại.', 'The current acts on the muscles of the body, so this row is right. Check the others.')
          ],
          'Đồng bám vào thìa là do dòng điện làm đồng tách ra khỏi dung dịch. Đó là tác dụng hoá học, không phải tác dụng nhiệt.',
          'Copper coats the spoon because the current makes it come out of the solution. That is the chemical effect, not the heating effect.'),
        q('p8-ce-effects-de2', 'what-if', 'p8-ce-effects', 'p8-current-effects',
          'Thợ ở xưởng muốn mạ bạc cho một chiếc vòng bằng dòng điện. Phải nối vòng vào cực nào của nguồn và nhúng vào dung dịch muối gì?',
          'A workshop wants to silver-plate a bracelet using a current. Which pole should the bracelet be joined to, and which salt solution should it go in?',
          [
            o('Cực âm, dung dịch muối bạc', 'Negative pole, silver salt solution', 'Kim loại trong dung dịch tách ra rồi bám lên vật ở cực âm.', 'The metal in the solution comes out and coats the object at the negative pole.', true),
            o('Cực dương, dung dịch muối bạc', 'Positive pole, silver salt solution', 'Dung dịch thì đúng. Con nhớ lại đồng trong dung dịch copper(II) sulfate bám lên cực nào.', 'The solution is right. Recall which pole copper coats in copper(II) sulfate solution.'),
            o('Cực âm, dung dịch muối đồng', 'Negative pole, copper salt solution', 'Cực thì đúng. Nhưng dung dịch này sẽ cho lớp phủ bằng kim loại gì?', 'The pole is right. But which metal would this solution leave on the bracelet?'),
            o('Cực dương, dung dịch muối đồng', 'Positive pole, copper salt solution', 'Con xem lại cả hai. Lớp mạ lấy từ kim loại trong dung dịch, và vật cần mạ có cực riêng của nó.', 'Check both parts. The coating comes from the metal in the solution, and the object needs its own pole.')
          ],
          'Vật cần mạ nối với cực âm, dung dịch phải chứa kim loại muốn mạ. Mạ điện dùng hoá chất nên chỉ thợ và thầy cô được làm.',
          'The object to be plated goes to the negative pole, and the solution must contain the plating metal. Plating uses chemicals, so only trained workers and teachers do it.'),
        q('p8-ce-use-de1', 'real-world', 'p8-ce-use', 'p8-current-effects',
          'Con thấy dây sạc đang cắm ở ổ điện bị rách vỏ, hở cả lõi đồng. Con nên làm gì?',
          'You see a charger cable plugged into a wall socket. Its cover is torn and the copper inside is bare. What should you do?',
          [
            o('Quấn băng dính quanh chỗ hở', 'Wrap tape around the bare part', 'Dây vẫn đang cắm điện nên chạm tới là nguy hiểm. Con nghĩ xem ai mới được xử lí điện lưới.', 'The cable is still plugged in, so touching it is dangerous. Who is allowed to handle mains power?'),
            o('Rút phích cắm thật nhanh', 'Pull the plug out very quickly', 'Làm nhanh vẫn có thể chạm vào lõi đồng hở. Việc với ổ cắm 220 V không phải của trẻ em.', 'Even if you are quick, you may touch the bare copper. A 220 V socket is not a job for children.'),
            o('Lót khăn khô rồi cầm dây', 'Hold the cable with a dry cloth', 'Khăn khô không bảo đảm an toàn, tay vẫn có thể trượt vào lõi đồng. Con đừng lại gần dây.', 'A dry cloth is not safe protection, and your hand may slip onto the copper. Do not go near the cable.'),
            o('Tránh xa và gọi ngay người lớn', 'Stay away and call an adult at once', 'Người lớn sẽ ngắt điện rồi mới xử lí dây hở.', 'An adult will switch off the power before dealing with the bare wire.', true)
          ],
          'Chạm vào dây hở đang có điện lưới 220 V có thể nguy hiểm tính mạng vì tác dụng sinh lí của dòng điện. Con đứng xa, báo người lớn ngắt điện và thay dây.',
          'Touching a bare 220 V wire can kill, because of the physiological effect of current. Stay away and tell an adult to switch off the power and replace the cable.'),
        q('p8-ce-use-de2', 'real-world', 'p8-ce-use', 'p8-current-effects',
          'Biểu đồ cho biết mỗi đèn đổi 100 J điện năng thành ánh sáng và nhiệt thế nào (số giả sử). Trại gà cần một đèn để sưởi ấm gà con. Nên chọn đèn nào?',
          'The chart shows how each lamp turns 100 J of electrical energy into light and heat (made-up values). A farm needs a lamp to keep its chicks warm. Which one should it choose?',
          [
            o('Đèn X, vì toả nhiều nhiệt hơn', 'Lamp X, as it gives out more heat', 'Ở đây nhiệt mới là phần có ích.', 'Here the heat is the useful part.', true),
            o('Đèn Y, vì hao phí nhiệt ít hơn', 'Lamp Y, as it wastes less heat', 'Cách này đúng khi cần thắp sáng. Con xem trại gà cần đèn để làm gì.', 'This is right for lighting a room. See what the farm needs the lamp for.'),
            o('Đèn Y, vì sáng hơn thì ấm hơn', 'Lamp Y, as brighter means warmer', 'Con so phần nhiệt của hai đèn trong biểu đồ, đừng đoán theo độ sáng.', 'Compare the heat parts in the chart. Do not judge by brightness.'),
            o('Đèn nào cũng được, vì cùng 100 J', 'Either lamp, as both use 100 J', 'Hai đèn nhận năng lượng như nhau, nhưng chia ra ánh sáng và nhiệt khác nhau. Con đọc từng phần.', 'Both take in the same energy but split it into light and heat differently. Read each part.')
          ],
          'Tác dụng nhiệt có ích hay hao phí là tuỳ việc cần làm. Để sưởi thì chọn đèn toả nhiều nhiệt, để thắp sáng thì chọn đèn Y. Người lớn lắp đèn và đặt đèn xa rơm rác.',
          'Whether the heating effect is useful depends on the job. For warmth, choose the lamp with more heat. For lighting, choose Y. An adult should fit the lamp and keep it away from straw.'),
        q('p8-me-connect-de1', 'explain', 'p8-me-connect', 'p8-meters',
          'Trong sơ đồ, X và Y là hai đồng hồ đã mắc đúng cách: một ampe kế và một vôn kế. Đồng hồ nào là ampe kế?',
          'In the diagram, X and Y are two meters connected correctly: one ammeter and one voltmeter. Which one is the ammeter?',
          [
            o('Y, vì mắc nối tiếp với đèn', 'Y, as it is in series with the bulb', 'Cách mắc của ampe kế thì nhớ đúng. Con lần theo dây xem đồng hồ nào nằm cùng một vòng với đèn.', 'You need series, that is right. Trace the wires and see which meter is in one loop with the bulb.'),
            o('X, vì mắc nối tiếp với đèn', 'X, as it is in series with the bulb', 'Dòng điện qua đèn cũng đi hết qua X.', 'All the current through the bulb also goes through X.', true),
            o('Y, vì mắc song song với đèn', 'Y, as it is in parallel with the bulb', 'Y đúng là mắc song song. Con nhớ lại đồng hồ nào mắc vào hai đầu đèn.', 'Y is in parallel, that is true. Recall which meter is joined to the two ends of a bulb.'),
            o('X, vì mắc song song với đèn', 'X, as it is in parallel with the bulb', 'Con xem lại lí do. Đồng hồ mắc song song phải nối vào đúng hai đầu đèn.', 'Check the reason. A meter in parallel must be joined to the two ends of the bulb.')
          ],
          'Ampe kế mắc nối tiếp để dòng điện cần đo đi qua nó. Vôn kế mắc song song, nối vào hai đầu đèn. Vậy X là ampe kế, Y là vôn kế.',
          'An ammeter goes in series so that the current flows through it. A voltmeter goes in parallel, across the two ends of the bulb. So X is the ammeter and Y is the voltmeter.'),
        q('p8-me-connect-de2', 'find-error', 'p8-me-connect', 'p8-meters',
          'Nhóm Hoa muốn đo hiệu điện thế giữa hai đầu bóng đèn pin nên mắc vôn kế nối tiếp với đèn. Đóng công tắc, đèn không sáng dù pin và đèn đều tốt. Nhóm cần sửa thế nào?',
          'Hoa’s group wants the voltage across a small battery bulb, so they put a voltmeter in series with it. They close the switch and the bulb stays off, though the battery and bulb are fine. What should they change?',
          [
            o('Giữ nguyên chỗ mắc, đổi hai chốt vôn kế', 'Leave it in place, swap the voltmeter terminals', 'Đổi chốt chỉ đổi chiều quay của kim. Con xem lại chỗ mắc vôn kế trong mạch.', 'Swapping the terminals only changes which way the needle turns. Look at where the voltmeter sits.'),
            o('Giữ nguyên chỗ mắc, chọn vôn kế lớn hơn', 'Leave it in place, take a voltmeter with a higher limit', 'Giới hạn đo không phải nguyên nhân. Vôn kế nào mắc nối tiếp cũng không đo được hai đầu đèn.', 'The limit is not the cause. No voltmeter in series can measure across the bulb.'),
            o('Nối lại vòng dây, mắc vôn kế vào hai đầu đèn', 'Rejoin the loop, put the voltmeter across the bulb', 'Vôn kế phải mắc song song với vật cần đo.', 'A voltmeter must be in parallel with the part you measure.', true),
            o('Nối lại vòng dây, mắc ampe kế vào hai đầu đèn', 'Rejoin the loop, put an ammeter across the bulb', 'Ampe kế đo cường độ dòng điện và phải mắc nối tiếp. Nhóm Hoa đang cần đo hiệu điện thế.', 'An ammeter measures current and goes in series. The group needs the voltage.')
          ],
          'Vôn kế mắc song song: hai chốt nối vào hai đầu đèn, chốt (+) ở phía cực dương của pin. Vòng dây gồm pin, công tắc và đèn phải kín. Con làm cùng thầy cô, chỉ dùng pin.',
          'A voltmeter goes in parallel: its terminals join the two ends of the bulb, with (+) on the side of the positive pole. The loop of battery, switch and bulb must be closed. Work with a teacher and use batteries only.'),
        q('p8-me-values-de1', 'compute', 'p8-me-values', 'p8-meters',
          'Kim ampe kế đang chỉ như trong hình. Cường độ dòng điện bằng bao nhiêu ampe?',
          'The needle of an ammeter is as shown. What is the current in amperes?',
          [
            o('0,22 A', '0.22 A', 'Số này coi mỗi khoảng nhỏ là 10 mA. Con đếm xem từ 200 tới 300 có mấy khoảng.', 'This takes each small space as 10 mA. Count the spaces between 200 and 300.'),
            o('0,24 A', '0.24 A', 'Đọc số miliampe rồi chia 1000.', 'Read the milliamps, then divide by 1000.', true),
            o('2,4 A', '2.4 A', 'Số này do chia cho 100. Con nhớ lại 1 A bằng bao nhiêu miliampe.', 'This comes from dividing by 100. Recall how many milliamps make 1 A.'),
            o('240 A', '240 A', 'Mặt đồng hồ ghi mA, còn đề hỏi A. Con đổi đơn vị nữa nhé.', 'The dial is marked in mA, but the question asks for A. Change the unit.')
          ],
          'Từ 200 tới 300 có 5 khoảng, mỗi khoảng 20 mA. Kim ở vạch thứ hai sau 200 nên chỉ 240 mA = 0,24 A.',
          'There are 5 spaces from 200 to 300, so each space is 20 mA. The needle is on the second mark after 200, which is 240 mA = 0.24 A.'),
        q('p8-me-values-de2', 'compute', 'p8-me-values', 'p8-meters',
          'Một ampe kế có giới hạn đo 250 mA. Nếu mắc nối tiếp ampe kế này với từng đèn đang sáng bình thường, đèn nào làm kim vượt giới hạn đo?',
          'An ammeter can measure up to 250 mA. It is put in series with each bulb in turn, glowing normally. Which bulb takes the needle past the limit?',
          [
            o('Đèn có dòng điện 240 mA', 'The bulb with a current of 240 mA', 'Số 240 trông lớn nhất, nhưng các đèn ghi đơn vị khác nhau. Con đổi hết ra mA rồi so.', '240 looks the largest, but the units differ. Change them all to mA, then compare.'),
            o('Đèn có dòng điện 0,15 A', 'The bulb with a current of 0.15 A', 'Con nhân 0,15 với 1000 để đổi ra mA, rồi so với giới hạn đo.', 'Multiply 0.15 by 1000 to get mA, then compare with the limit.'),
            o('Đèn có dòng điện 90 mA', 'The bulb with a current of 90 mA', 'Số này đã tính bằng mA và nhỏ hơn 250 nhiều. Con xem các đèn còn lại.', 'This is already in mA and is much less than 250. Check the other bulbs.'),
            o('Đèn có dòng điện 0,4 A', 'The bulb with a current of 0.4 A', '0,4 A đổi ra miliampe thì lớn hơn 250.', 'Changed to milliamps, 0.4 A is more than 250.', true)
          ],
          '0,4 A = 400 mA, vượt 250 mA. Các đèn kia là 240 mA, 0,15 A = 150 mA và 90 mA. Trước khi so, con đổi về cùng một đơn vị.',
          '0.4 A = 400 mA, which is over 250 mA. The others are 240 mA, 0.15 A = 150 mA and 90 mA. Change to the same unit before you compare.')
      ]
    },
    {
      id: 'vatly8-noi-nang-truyen-nhiet', title: { vi: 'Vật lí 8 · Nội năng và truyền nhiệt', en: 'Physics 8 · Internal energy and heat transfer' }, goal: GOAL,
      reviews: ['p8-thermal-energy', 'p8-heat-transfer'],
      levels: [
        { key: 'p8-te-internal', title: { vi: 'Nội năng và chuyển động phân tử', en: 'Internal energy and moving molecules' }, count: 2 },
        { key: 'p8-te-measure', title: { vi: 'Đo năng lượng nhiệt', en: 'Measuring thermal energy' }, count: 2 },
        { key: 'p8-ht-ways', title: { vi: 'Ba cách truyền nhiệt', en: 'Three ways heat travels' }, count: 2 },
        { key: 'p8-ht-use', title: { vi: 'Vận dụng truyền nhiệt', en: 'Using heat transfer' }, count: 2 }
      ],
      questions: [
        q('p8-te-internal-de1', 'explain', 'p8-te-internal', 'p8-thermal-energy',
          'Hai bình chứa lượng nước bằng nhau. Mũi tên càng dài thì phân tử chuyển động càng nhanh. Nước ở bình nào nóng hơn, vì sao?',
          'Two beakers hold equal amounts of water. A longer arrow means a faster molecule. Which water is hotter, and why?',
          [
            o('Bình 1, vì phân tử chuyển động chậm hơn', 'Beaker 1, as its molecules move more slowly', 'So tốc độ thì đúng. Con nhớ lại đun nóng làm phân tử nhanh lên hay chậm đi.', 'The speeds are compared correctly. Recall whether heating makes molecules faster or slower.'),
            o('Bằng nhau, vì số phân tử như nhau', 'Equal, as the numbers of molecules match', 'Số phân tử cho biết lượng nước, chưa cho biết nhiệt độ. Con so độ dài mũi tên.', 'The number of molecules shows how much water there is, not how hot it is. Compare the arrows.'),
            o('Bình 2, vì phân tử chuyển động nhanh hơn', 'Beaker 2, as its molecules move faster', 'Nhiệt độ càng cao thì phân tử chuyển động càng nhanh.', 'The higher the temperature, the faster the molecules move.', true),
            o('Bình 2, vì phân tử ở đó to hơn', 'Beaker 2, as its molecules are bigger', 'Phân tử nước ở hai bình to như nhau, nóng lên cũng không to ra. Con xem điều gì khác nhau trong hình.', 'Water molecules are the same size in both, and heating does not make them bigger. See what differs in the picture.')
          ],
          'Nhiệt độ gắn với tốc độ chuyển động của phân tử. Cùng lượng nước, bình 2 có phân tử nhanh hơn nên nóng hơn và nội năng lớn hơn.',
          'Temperature goes with how fast the molecules move. For equal amounts of water, the molecules in beaker 2 are faster, so it is hotter and has more internal energy.'),
        q('p8-te-internal-de2', 'real-world', 'p8-te-internal', 'p8-thermal-energy',
          'Chú thợ mộc cưa gỗ một lúc thì lưỡi cưa nóng lên, dù gỗ và cưa lúc đầu đều mát. Nội năng của lưỡi cưa tăng nhờ đâu?',
          'A carpenter saws wood for a while and the blade gets hot, though wood and blade were both cool at first. What raised the internal energy of the blade?',
          [
            o('Nhờ nhiệt có sẵn trong gỗ truyền sang', 'Heat already in the wood flowing over', 'Gỗ lúc đầu cũng mát như cưa nên không tự truyền nhiệt sang. Con xem tay thợ đang làm gì.', 'The wood was as cool as the saw at first, so it could not pass heat over. See what the carpenter is doing.'),
            o('Nhờ lưỡi cưa sinh thêm phân tử', 'The blade making extra molecules', 'Nóng lên không làm số phân tử tăng thêm. Con nghĩ xem các phân tử có sẵn thay đổi thế nào.', 'Getting hot does not add molecules. Think how the molecules already there change.'),
            o('Nhờ nhiệt độ tự đổi ra jun', 'Temperature turning into joules', 'Nhiệt độ và năng lượng là hai đại lượng khác nhau. Con tìm xem năng lượng từ đâu tới lưỡi cưa.', 'Temperature and energy are two different quantities. Find where the energy of the blade comes from.'),
            o('Nhờ cưa cọ xát với gỗ', 'The saw rubbing on the wood', 'Cọ xát là thực hiện công, làm phân tử chuyển động nhanh hơn.', 'Rubbing does work and makes the molecules move faster.', true)
          ],
          'Có hai cách làm nội năng tăng: truyền nhiệt và thực hiện công. Ở đây tay thợ thực hiện công, cưa cọ xát với gỗ nên nóng lên. Con đừng chạm vào lưỡi cưa vừa dùng.',
          'Internal energy can rise in two ways: by heat transfer or by doing work. Here the carpenter does work, and rubbing heats the saw. Do not touch a blade that has just been used.'),
        q('p8-te-measure-de1', 'explain', 'p8-te-measure', 'p8-thermal-energy',
          'Đun hai bình nước bằng dây đốt, bỏ qua hao phí. Đồ thị cho biết nước nóng thêm bao nhiêu độ theo năng lượng đã nhận. Bình nào chứa nhiều nước hơn?',
          'Two beakers of water are heated by electric heaters, with no heat lost. The graph shows how much the temperature rises for the energy received. Which beaker holds more water?',
          [
            o('Bình 1, vì nóng lên nhiều hơn', 'Beaker 1, as it warms up more', 'Đọc đồ thị thì đúng. Con nghĩ xem nồi đầy hay ca nhỏ nóng nhanh hơn trên cùng một bếp.', 'The graph is read correctly. On the same stove, which heats faster: a full pot or a small mug?'),
            o('Bằng nhau, vì cùng nhận 12 000 J', 'Equal, as both receive 12 000 J', 'Cùng năng lượng mà hai đường khác nhau. Con so độ tăng nhiệt độ ở mức 12 000 J.', 'The energy is the same but the lines differ. Compare the temperature rises at 12 000 J.'),
            o('Chưa biết, vì thiếu nhiệt độ lúc đầu', 'Not known, as the start temperatures are missing', 'Trục đứng đã cho độ tăng nhiệt độ, nên không cần nhiệt độ lúc đầu. Con so hai đường.', 'The upright axis already gives the rise, so you do not need the start temperature. Compare the two lines.'),
            o('Bình 2, vì nóng lên ít hơn', 'Beaker 2, as it warms up less', 'Cùng năng lượng, nhiều nước hơn thì nóng lên ít hơn.', 'For the same energy, more water warms up less.', true)
          ],
          'Nhận 12 000 J, bình 1 nóng thêm 20 °C, bình 2 chỉ nóng thêm 10 °C. Bình 2 phải chia năng lượng cho nhiều nước hơn nên nóng lên ít hơn.',
          'With 12 000 J, beaker 1 warms by 20 °C and beaker 2 by only 10 °C. Beaker 2 shares the energy among more water, so it warms up less.'),
        q('p8-te-measure-de2', 'compute', 'p8-te-measure', 'p8-thermal-energy',
          'Trước khi đun, joulemeter chỉ 800 J. Đun xong, joulemeter chỉ 8300 J và nước nóng thêm 5 °C. Bỏ qua hao phí, muốn nước này nóng thêm 1 °C thì cần bao nhiêu năng lượng?',
          'Before heating, a joulemeter reads 800 J. After heating it reads 8300 J, and the water is 5 °C warmer. With no heat lost, how much energy does this water need to warm by 1 °C?',
          [
            o('1660 J', '1660 J', 'Số này chia cả số chỉ cuối. Lúc bắt đầu, joulemeter đã có sẵn một số rồi.', 'This divides the whole final reading. The meter already showed a number at the start.'),
            o('1820 J', '1820 J', 'Số này cộng hai số chỉ. Năng lượng nước nhận là phần joulemeter tăng thêm.', 'This adds the two readings. The energy received is the increase on the meter.'),
            o('1500 J', '1500 J', 'Lấy hiệu hai số chỉ rồi chia cho số độ tăng.', 'Take the difference of the readings, then divide by the rise in degrees.', true),
            o('7500 J', '7500 J', 'Số này là năng lượng cho cả 5 °C. Đề hỏi cho mỗi 1 °C.', 'This is the energy for all 5 °C. The question asks for each 1 °C.')
          ],
          'Nước nhận 8300 − 800 = 7500 J và nóng thêm 5 °C. Mỗi 1 °C cần 7500 : 5 = 1500 J.',
          'The water receives 8300 − 800 = 7500 J and warms by 5 °C. Each 1 °C needs 7500 ÷ 5 = 1500 J.'),
        q('p8-ht-ways-de1', 'explain', 'p8-ht-ways', 'p8-heat-transfer',
          'Người lớn đang nướng thịt trên bếp than. Ở vị trí 1, cán xiên sắt nóng dần. Ở vị trí 2, khí nóng bay lên. Ở vị trí 3, mặt người ngồi bên cạnh thấy ấm. Theo thứ tự 1, 2, 3, nhiệt truyền chủ yếu bằng cách nào?',
          'An adult is grilling meat over charcoal. At 1, the handle of the iron skewer slowly gets hot. At 2, hot gas rises. At 3, the face of a person sitting beside feels warm. In the order 1, 2, 3, how does the heat mainly travel?',
          [
            o('Dẫn nhiệt, bức xạ nhiệt, đối lưu', 'Conduction, radiation, convection', 'Vị trí 1 thì đúng. Khí nóng bay lên là một dòng chất khí, còn người ngồi bên cạnh thì không nằm trong dòng đó.', 'Position 1 is right. Rising hot gas is a current of gas, and the person beside the grill is not in that current.'),
            o('Dẫn nhiệt, đối lưu, bức xạ nhiệt', 'Conduction, convection, radiation', 'Sắt dẫn nhiệt, dòng khí mang nhiệt đi, còn tia nhiệt từ than tới thẳng mặt.', 'Iron conducts, the gas current carries heat, and thermal rays go straight to the face.', true),
            o('Đối lưu, dẫn nhiệt, bức xạ nhiệt', 'Convection, conduction, radiation', 'Vị trí 3 thì đúng. Trong cán sắt có chất nào chảy thành dòng không?', 'Position 3 is right. Does anything flow as a current inside the iron handle?'),
            o('Bức xạ nhiệt, đối lưu, dẫn nhiệt', 'Radiation, convection, conduction', 'Vị trí 2 thì đúng. Không khí dẫn nhiệt rất kém nên con xem lại cách nhiệt tới mặt người.', 'Position 2 is right. Air conducts heat very poorly, so rethink how heat gets to the face.')
          ],
          'Dẫn nhiệt truyền dọc cán sắt. Đối lưu truyền nhờ dòng khí bay lên. Bức xạ nhiệt truyền bằng tia nhiệt đi thẳng. Con không chạm vào bếp và xiên đang nóng.',
          'Conduction carries heat along the iron. Convection carries it with the rising gas. Radiation travels straight as thermal rays. Do not touch the hot grill or skewers.'),
        q('p8-ht-ways-de2', 'what-if', 'p8-ht-ways', 'p8-heat-transfer',
          'Có một khay đá phẳng và một hộp nước kín còn ấm. Muốn cả hộp nước mát đi nhanh hơn, nên đặt khay đá ở đâu?',
          'You have a flat ice tray and a closed box of warm water. To cool all the water faster, where should the ice tray go?',
          [
            o('Dưới đáy hộp, vì nước lạnh sẽ đi lên', 'Underneath, as cooled water moves up', 'Con xem lại nước lạnh nặng hơn hay nhẹ hơn nước ấm khi cùng thể tích.', 'For the same volume, is cooled water heavier or lighter than warm water?'),
            o('Trên nắp hộp, vì nước lạnh sẽ đi xuống', 'On top, as cooled water moves down', 'Nước ấm hơn đi lên thay chỗ, tạo thành dòng đối lưu.', 'Warmer water rises to take its place and a convection current forms.', true),
            o('Dưới đáy hộp, vì ở đó đá lâu tan', 'Underneath, as the ice melts slowly there', 'Đá tan chậm nghĩa là nhận ít nhiệt của nước. Con nghĩ xem ở đâu tạo được dòng đối lưu.', 'Ice that melts slowly takes in little heat. Think where a convection current can form.'),
            o('Đặt đâu cũng thế, vì đá lạnh như nhau', 'Anywhere, as the ice is equally cold', 'Cùng một khay đá, nhưng dòng nước trong hộp thì khác. Con vẽ thử đường đi của phần nước vừa lạnh.', 'The ice is the same, but the water moves differently. Sketch the path of the water that has just cooled.')
          ],
          'Nước ở trên lạnh đi, khối lượng riêng lớn hơn nên chìm xuống, nước ấm đi lên gặp khay đá. Đặt đá dưới đáy thì nước lạnh nằm lại ở đáy, còn nước lại dẫn nhiệt kém.',
          'Water at the top cools, gets denser and sinks, while warm water rises to the ice. With ice underneath, the cold water stays at the bottom, and water conducts heat poorly.'),
        q('p8-ht-use-de1', 'real-world', 'p8-ht-use', 'p8-heat-transfer',
          'Mùa rét, chim sẻ đậu trên cành thường xù lông lên. Việc này giúp chim giữ ấm thế nào?',
          'In cold weather, sparrows on a branch often fluff up their feathers. How does this keep them warm?',
          [
            o('Giữ thêm không khí, thứ dẫn nhiệt kém', 'It traps more air, which conducts poorly', 'Lớp không khí giữa các lông làm nhiệt thoát ra chậm.', 'The layer of air between the feathers slows the loss of heat.', true),
            o('Giữ thêm không khí, thứ dẫn nhiệt tốt', 'It traps more air, which conducts well', 'Có thêm không khí là đúng. Nếu lớp này dẫn nhiệt tốt thì nhiệt của chim sẽ thoát nhanh hay chậm?', 'More air is right. If that layer conducted well, would the bird lose heat quickly or slowly?'),
            o('Làm cho bộ lông tự sinh ra nhiệt', 'It makes the feathers produce heat', 'Lông không tự sinh nhiệt, giống như khăn len. Nhiệt từ cơ thể chim, con xem lông giữ nhiệt lại thế nào.', 'Feathers make no heat, just like a wool scarf. The heat comes from the body, so ask how feathers keep it in.'),
            o('Chặn cái lạnh truyền vào người chim', 'It stops the cold flowing into the bird', 'Không có “cái lạnh” truyền đi. Nhiệt truyền từ chỗ nóng sang chỗ lạnh, con xét lại chiều này.', 'There is no “cold” that flows. Heat goes from warm to cold, so rethink the direction.')
          ],
          'Không khí dẫn nhiệt kém. Lông xù giữ được lớp không khí dày hơn, nên nhiệt từ cơ thể chim truyền ra ngoài chậm hơn.',
          'Air conducts heat poorly. Fluffed feathers hold a thicker layer of air, so heat leaves the bird’s body more slowly.'),
        q('p8-ht-use-de2', 'explain', 'p8-ht-use', 'p8-heat-transfer',
          'Bảng cho nhiệt độ của nước sau 2 giờ trong ba bình inox. Ba bình cùng cỡ, cùng loại nắp, lúc đầu đều đựng nước 80 °C (số giả sử). Muốn biết khe chân không giữ nóng tốt hơn khe có khí không, phải so hai bình nào?',
          'The table gives the water temperature after 2 hours in three steel flasks. They have the same size and lids, and all started at 80 °C (made-up values). To find out whether a vacuum gap keeps heat better than an air gap, which two should you compare?',
          [
            o('Bình 1 và bình 2', 'Flasks 1 and 2', 'Hai bình này chỉ khác nhau ở thứ nằm trong khe.', 'These two differ only in what is in the gap.', true),
            o('Bình 2 và bình 3', 'Flasks 2 and 3', 'Hai bình này khác cả số lớp thành. Con tìm cặp chỉ khác nhau đúng một điều.', 'These two also differ in the number of walls. Find a pair with just one difference.'),
            o('Bình 1 và bình 3', 'Flasks 1 and 3', 'Cặp này không có bình nào dùng chân không. Con đọc lại điều cần kiểm tra.', 'Neither of these has a vacuum. Read again what you need to test.'),
            o('Chỉ cần xem bình 2', 'Just look at flask 2', 'Một bình thì chưa biết nóng hơn là nhờ đâu. Con cần một bình khác để so.', 'One flask alone does not show what causes the difference. You need another one to compare.')
          ],
          'So sánh công bằng thì chỉ đổi một điều. Bình 1 và 2 đều có hai lớp, chỉ khác khe có khí hay chân không. Bình 2 còn nóng hơn, vì chân không không dẫn nhiệt và không có đối lưu.',
          'A fair comparison changes only one thing. Flasks 1 and 2 both have two walls and differ only in air or vacuum. Flask 2 stays hotter, because a vacuum has no conduction or convection.')
      ]
    },
    {
      id: 'vatly8-no-vi-nhiet-pha-nuoc', title: { vi: 'Vật lí 8 · Nở vì nhiệt và pha nước ấm', en: 'Physics 8 · Thermal expansion and mixing warm water' }, goal: GOAL,
      reviews: ['p8-thermal-expansion', 'p8-bath-mix'],
      levels: [
        { key: 'p8-tx-rule', title: { vi: 'Quy luật nở vì nhiệt', en: 'How things expand when heated' }, count: 2 },
        { key: 'p8-tx-use', title: { vi: 'Vận dụng sự nở vì nhiệt', en: 'Using thermal expansion' }, count: 2 },
        { key: 'p8-bm-balance', title: { vi: 'Phương trình cân bằng nhiệt', en: 'The heat balance equation' }, count: 2 },
        { key: 'p8-bm-real', title: { vi: 'Hao phí nhiệt và pha nước an toàn', en: 'Heat losses and safe mixing' }, count: 2 }
      ],
      questions: [
        q('p8-tx-rule-de1', 'explain', 'p8-tx-rule', 'p8-thermal-expansion',
          'Ba bình giống nhau đựng nước, dầu và rượu, lúc đầu mực chất lỏng cùng ở vạch đứt. Đặt cả ba vào một chậu nước ấm. Hình vẽ lúc ba bình đã ấm như nhau (số đo minh hoạ). Con kết luận gì?',
          'Three identical flasks hold water, oil and alcohol. At first all levels were at the dashed line. All three are put in one tub of warm water. The picture shows them once they are equally warm (for illustration). What do you conclude?',
          [
            o('Rượu nặng thêm nhiều nhất', 'Alcohol gains the most mass', 'Bình không được rót thêm nên khối lượng không đổi. Con xem đại lượng nào làm mực chất lỏng dâng lên.', 'Nothing was poured in, so the mass is the same. Which quantity makes the level rise?'),
            o('Rượu nở nhiều nhất, nước nở ít nhất', 'Alcohol expands most, water least', 'Mực rượu dâng cao nhất, mực nước dâng ít nhất.', 'The alcohol level rises most and the water level least.', true),
            o('Ba chất nở như nhau vì cùng ấm', 'All expand alike, as they are equally warm', 'Cùng nhiệt độ nhưng ba mực dâng khác nhau. Con đo từ vạch đứt lên từng mực.', 'They are at the same temperature, but the levels differ. Measure up from the dashed line.'),
            o('Nước nở nhiều nhất, rượu nở ít nhất', 'Water expands most, alcohol least', 'Cách này đọc ngược. Mực dâng càng cao thì chất lỏng nở càng nhiều.', 'This reads the picture the wrong way round. A higher rise means more expansion.')
          ],
          'Ba bình có cùng thể tích ban đầu và nóng lên như nhau, vậy mà mực dâng khác nhau. Các chất lỏng khác nhau nở vì nhiệt khác nhau.',
          'The flasks start with equal volumes and warm up equally, yet the levels rise by different amounts. Different liquids expand by different amounts.'),
        q('p8-tx-rule-de2', 'explain', 'p8-tx-rule', 'p8-thermal-expansion',
          'Đồ thị cho thể tích của 1 kg nước ở nhiệt độ từ 0 °C tới 8 °C. Khi nước nguội từ 8 °C xuống 0 °C, khối lượng riêng của nước thay đổi thế nào?',
          'The graph shows the volume of 1 kg of water from 0 °C to 8 °C. As the water cools from 8 °C to 0 °C, how does its density change?',
          [
            o('Tăng tới 4 °C rồi giảm', 'It rises until 4 °C, then falls', 'V nhỏ nhất ở 4 °C nên m/V lớn nhất ở đó.', 'V is smallest at 4 °C, so m/V is largest there.', true),
            o('Giảm tới 4 °C rồi tăng', 'It falls until 4 °C, then rises', 'Đây là cách thể tích thay đổi. Khối lượng riêng là m chia cho V, con đổi lại.', 'This is how the volume changes. Density is m divided by V, so think again.'),
            o('Tăng đều tới 0 °C', 'It keeps rising down to 0 °C', 'Cách này coi nước cứ lạnh là co lại. Con nhìn đoạn đồ thị từ 4 °C về 0 °C.', 'This assumes water always contracts on cooling. Look at the graph from 4 °C to 0 °C.'),
            o('Không đổi, vì vẫn là 1 kg', 'It stays the same, as it is still 1 kg', 'Khối lượng không đổi, nhưng thể tích có đổi. Con xem V trong công thức D = m/V.', 'The mass is constant, but the volume is not. Look at V in D = m/V.')
          ],
          'Từ 8 °C xuống 4 °C nước co lại nên D tăng. Từ 4 °C xuống 0 °C nước lại nở ra nên D giảm. Nước đặc nhất ở 4 °C.',
          'From 8 °C to 4 °C water contracts, so D rises. From 4 °C to 0 °C it expands, so D falls. Water is densest at 4 °C.'),
        q('p8-tx-use-de1', 'explain', 'p8-tx-use', 'p8-thermal-expansion',
          'Trong chuông báo cháy, băng kép nằm thẳng lúc phòng còn mát (nét đứt). Khi phòng nóng lên, băng kép cong xuống chạm tiếp điểm làm chuông kêu. Kim loại nào nở nhiều hơn?',
          'In a fire alarm, the bimetallic strip is straight while the room is cool (dashed line). When the room gets hot, it bends down onto a contact and the bell rings. Which metal expands more?',
          [
            o('Y, vì thanh Y nằm phía trong vòng cung', 'Y, as it is on the inside of the curve', 'Vị trí của Y thì đúng. Con xem đường phía trong vòng cung dài hơn hay ngắn hơn đường phía ngoài.', 'The position of Y is right. Is the inside of a curve longer or shorter than the outside?'),
            o('Y, vì băng kép cong xuống phía Y', 'Y, as the strip bends down toward Y', 'Băng kép đúng là cong về phía Y. Nhưng khi nóng lên, nó cong về phía kim loại nở nhiều hay nở ít?', 'It does bend toward Y. But when heated, does a strip bend toward the metal that expands more or less?'),
            o('X, vì thanh X nằm phía ngoài vòng cung', 'X, as it is on the outside of the curve', 'Thanh ở phía ngoài dài hơn nên nở nhiều hơn.', 'The strip on the outside is longer, so it expanded more.', true),
            o('Như nhau, vì hai thanh ghép chặt', 'Neither, as they are joined tightly', 'Nếu nở như nhau thì băng kép vẫn thẳng. Con nhìn hình lúc phòng đã nóng.', 'If they expanded equally, the strip would stay straight. Look at it in the hot room.')
          ],
          'Hai thanh ghép chặt mà nở khác nhau thì băng kép phải cong, thanh dài hơn nằm phía ngoài. Vậy X nở nhiều hơn, băng kép cong về phía Y.',
          'When two joined metals expand by different amounts, the strip must bend with the longer one outside. So X expands more and the strip bends toward Y.'),
        q('p8-tx-use-de2', 'real-world', 'p8-tx-use', 'p8-thermal-expansion',
          'Mắc dây điện giữa hai cột vào mùa hè, thợ điện để dây hơi võng xuống chứ không kéo thật căng. Vì sao?',
          'When electricians hang a power line between two poles in summer, they let it sag a little instead of pulling it tight. Why?',
          [
            o('Mùa đông dây co ngắn lại, căng quá có thể đứt', 'In winter the wire contracts and could snap', 'Dây võng chừa sẵn phần cho dây co lại.', 'The sag leaves room for the wire to contract.', true),
            o('Mùa đông dây nở dài ra nên cần thêm chỗ', 'In winter the wire expands and needs more room', 'Chừa chỗ là đúng, nhưng con xem lại dây kim loại nở ra khi nóng hay khi lạnh.', 'Leaving room is right, but does a metal wire expand when it is hot or when it is cold?'),
            o('Dây võng xuống thì không bị nóng lên nữa', 'A sagging wire no longer gets warm', 'Dây có dòng điện chạy qua vẫn nóng lên ít nhiều. Con nghĩ xem dây thay đổi độ dài thế nào theo mùa.', 'A wire carrying current still warms up a little. Think how its length changes with the seasons.'),
            o('Dây võng xuống thì ngắn hơn, đỡ tốn dây', 'A sagging wire is shorter and saves metal', 'Dây võng dài hơn dây kéo thẳng giữa hai cột. Con tìm lí do liên quan tới nhiệt độ.', 'A sagging wire is longer than a straight one. Look for a reason linked to temperature.')
          ],
          'Kim loại co lại khi lạnh. Nếu mùa hè đã kéo căng thì mùa đông dây ngắn lại, lực kéo rất lớn có thể làm đứt dây. Việc này chỉ thợ điện được làm.',
          'Metal contracts when it cools. If the wire were tight in summer, it would shorten in winter and the strong pull could snap it. Only electricians do this work.'),
        q('p8-bm-balance-de1', 'compute', 'p8-bm-balance', 'p8-bath-mix',
          'Pha nước 15 °C với nước 75 °C để rửa bát thì được nước 35 °C như trên thang nhiệt độ. Bỏ qua hao phí, lượng nước lạnh gấp mấy lần lượng nước nóng?',
          'Water at 15 °C is mixed with water at 75 °C to wash dishes. The mixture is at 35 °C, as on the scale. With no heat lost, how many times as much cold water as hot water was used?',
          [
            o('Chỉ bằng một nửa', 'Only half as much', 'Cách này đảo ngược tỉ số. Nhiệt độ chung gần bên nào hơn thì bên đó nhiều nước hơn.', 'This turns the ratio round. The side nearer to the final temperature has more water.'),
            o('Gấp 5 lần', '5 times as much', 'Số này lấy 75 chia 15. Con dùng độ tăng và độ giảm nhiệt độ, không dùng nhiệt độ ban đầu.', 'This divides 75 by 15. Use the rise and the drop in temperature, not the starting temperatures.'),
            o('Bằng nhau', 'The same amount', 'Hai lượng bằng nhau thì nhiệt độ chung nằm chính giữa. Con nhìn lại thang nhiệt độ.', 'Equal amounts would give a temperature right in the middle. Look at the scale again.'),
            o('Gấp 2 lần', '2 times as much', 'Nước nóng giảm 40 °C, nước lạnh tăng 20 °C.', 'The hot water cools by 40 °C and the cold water warms by 20 °C.', true)
          ],
          'm nóng × (75 − 35) = m lạnh × (35 − 15), tức là 40 × m nóng = 20 × m lạnh. Vậy m lạnh gấp 2 lần m nóng.',
          'm hot × (75 − 35) = m cold × (35 − 15), so 40 × m hot = 20 × m cold. The cold water is 2 times the hot water.'),
        q('p8-bm-balance-de2', 'find-error', 'p8-bm-balance', 'p8-bath-mix',
          'Trộn 3 L nước 90 °C với 6 L nước 18 °C, bỏ qua hao phí. Mai lập phương trình 3(90 − t) = 6(18 − t). Mai cần sửa chỗ nào?',
          '3 L of water at 90 °C is mixed with 6 L at 18 °C, with no heat lost. Mai writes 3(90 − t) = 6(18 − t). What must she change?',
          [
            o('Đổi chỗ số 3 và số 6', 'Swap the 3 and the 6', 'Mỗi lượng nước phải đi với độ thay đổi nhiệt độ của chính nó. Con xem 3 L ứng với nước nào.', 'Each amount goes with its own change in temperature. Which water do the 3 L belong to?'),
            o('Viết 90 + t thay cho 90 − t', 'Write 90 + t instead of 90 − t', 'Nước nóng nguội từ 90 °C xuống t, nên phải lấy hiệu. Con kiểm tra vế bên kia.', 'The hot water cools from 90 °C to t, so you need a difference. Check the other side.'),
            o('Viết t − 18 thay cho 18 − t', 'Write t − 18 instead of 18 − t', 'Nước lạnh ấm lên nên độ tăng là nhiệt độ sau trừ nhiệt độ đầu.', 'The cold water warms up, so its rise is the final minus the starting temperature.', true),
            o('Nhân thêm c vào vế bên phải', 'Multiply the right side by c', 'Cả hai phần đều là nước nên c triệt tiêu. Nhân vào một vế thì hai vế lệch nhau.', 'Both parts are water, so c cancels. Multiplying only one side would unbalance the equation.')
          ],
          'Nhiệt độ chung t nằm giữa 18 và 90 nên t − 18 mới dương. 3(90 − t) = 6(t − 18) cho 9t = 378, t = 42 °C. Người lớn mới là người rót nước nóng.',
          'The final t lies between 18 and 90, so t − 18 is the positive one. 3(90 − t) = 6(t − 18) gives 9t = 378 and t = 42 °C. Leave pouring hot water to an adult.'),
        q('p8-bm-real-de1', 'explain', 'p8-bm-real', 'p8-bath-mix',
          'Người lớn pha lượng nước như nhau trong ba chậu khác nhau rồi đo ngay. Bảng ghi nhiệt độ tính theo công thức và nhiệt độ đo được (số giả sử). Chậu nào lấy nhiều nhiệt của nước nhất?',
          'An adult mixes equal amounts of water in three different tubs and measures at once. The table gives the calculated and the measured temperatures (made-up values). Which tub takes the most heat from the water?',
          [
            o('Chậu A', 'Tub A', 'Chậu này lệch hơn 1 °C một chút. Con tính độ lệch của hai chậu còn lại rồi so.', 'This tub is off by a little over 1 °C. Find the gaps for the other two and compare.'),
            o('Chậu B', 'Tub B', 'Số đo thấp hơn số tính nhiều nhất.', 'Its measured value is the farthest below the calculated one.', true),
            o('Chậu C', 'Tub C', 'Nước ở chậu này nóng nhất, nhưng con phải so số tính với số đo trong từng chậu.', 'This water is the hottest, but you must compare calculated with measured in each tub.'),
            o('Ba chậu như nhau', 'All three the same', 'Cùng lượng nước nhưng ba độ lệch khác nhau. Con lấy số tính trừ số đo ở từng dòng.', 'The amounts of water are equal, but the gaps differ. Subtract measured from calculated in each row.')
          ],
          'Độ lệch là 1,2 °C ở A; 1,8 °C ở B; 1,1 °C ở C. Cùng lượng nước, lệch nhiều hơn là mất nhiều nhiệt hơn, nên chậu B lấy nhiều nhất.',
          'The gaps are 1.2 °C for A, 1.8 °C for B and 1.1 °C for C. With equal amounts of water, a bigger gap means more heat lost, so tub B takes the most.'),
        q('p8-bm-real-de2', 'real-world', 'p8-bm-real', 'p8-bath-mix',
          'Mẹ pha nước tắm cho em bé, khuấy đều rồi đo được 43 °C. Bước tiếp theo nào an toàn nhất?',
          'Mum mixes a bath for the baby, stirs well and measures 43 °C. What is the safest next step?',
          [
            o('Đặt bé vào luôn, nước sẽ nguội dần', 'Put the baby in, the water will cool down', 'Nước đang nóng hơn mức cho bé nên có thể làm bé bỏng. Nước phải đúng mức trước khi bé vào.', 'The water is too hot for a baby and could burn. It must be right before the baby gets in.'),
            o('Thêm nước lạnh rồi đặt bé vào ngay', 'Add cold water, then put the baby in at once', 'Thêm nước lạnh là đúng. Nhưng chưa khuấy, chưa đo thì có thể còn chỗ nước rất nóng.', 'Adding cold water is right. But without stirring and measuring, there may still be very hot spots.'),
            o('Thêm nước nóng để bù phần nhiệt hao phí', 'Add hot water to make up for heat losses', 'Số 43 °C là số đo thật, đã tính cả hao phí. Con so số này với mức cần cho bé.', '43 °C is a real measurement, so losses are already included. Compare it with what a baby needs.'),
            o('Thêm nước lạnh, khuấy đều rồi đo lại', 'Add cold water, stir well, measure again', 'Nước tắm cho bé cần khoảng 37–38 °C và phải đo lại sau mỗi lần thêm.', 'A baby’s bath should be about 37–38 °C, checked again after every change.', true)
          ],
          'Nước 43 °C quá nóng với em bé. Mẹ thêm nước lạnh từng chút, khuấy đều, đo lại tới khi được khoảng 37–38 °C rồi mới đặt bé vào, và luôn ở cạnh bé.',
          '43 °C is too hot for a baby. Mum adds cold water bit by bit, stirs and measures until it is about 37–38 °C. Only then does the baby go in, and Mum never leaves the baby.')
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { vatly8: KL.vatly8Drills };
})(typeof window === 'undefined' ? globalThis : window);

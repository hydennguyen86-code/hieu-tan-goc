/* Bộ luyện Vật lí 6 (KHTN 6, Kết nối tri thức): 29 kĩ năng, mỗi kĩ năng 2 câu (de1 thông hiểu, de2 vận dụng), 58 câu, chia thành 6 bộ.
 * Phủ mọi kĩ năng p6-… của js/skill-map.js; chỉ dùng điều đã dạy trong lessons/p6-*. Số liệu tự đặt đều ghi "giả sử".
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/vatly8-on-tap.js: mỗi bộ là một trang luyện, mỗi kĩ năng một nhóm.
 * Hình: khung rộng 400, chữ cỡ 20, số đo vẽ đúng tỉ lệ, nhãn có cả vi và en, hình không ghi đáp án.
 * Chi tiết cần đo lại mang thuộc tính data-m. Kiểm: tests/drills-vatly6-on-tap.test.js.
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
  var INK = '#1e293b', SOFT = '#64748b', BLUE = '#2563eb', RED = '#dc2626', ORANGE = '#ea580c', GREY = '#cbd5e1', YELLOW = '#fde047', GLASS = '#bae6fd', NIGHT = '#1e3a5f', DARK = '#475569';
  var FIG = {};
  function f(n) { return String(Math.round(n * 100) / 100); }
  function m(name) { return name ? ' data-m="' + name + '"' : ''; }
  function pts(p) { return p.map(function (a) { return f(a[0]) + ',' + f(a[1]); }).join(' '); }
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
  function poly(p, fill, name, stroke) { return '<polygon' + m(name) + ' points="' + pts(p) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5" stroke-linejoin="round"' : '') + '/>'; }
  function path(p, color, w, name, dash) {
    return '<polyline' + m(name) + ' points="' + pts(p) + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round" stroke-linecap="round"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>';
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
  /** Mũi tên từ (x1; y1) tới đúng (x2; y2). */
  function arrow(x1, y1, x2, y2, color, name, w) {
    var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, k = Math.min(13, L * 0.55);
    return '<g' + m(name) + ' data-v="' + [x1, y1, x2, y2].map(f).join(' ') + '">' + line(x1, y1, x2 - ux * k * 0.7, y2 - uy * k * 0.7, color, w || 3.5) +
      poly([[x2, y2], [x2 - ux * k - uy * k * 0.5, y2 - uy * k + ux * k * 0.5], [x2 - ux * k + uy * k * 0.5, y2 - uy * k - ux * k * 0.5]], color) + '</g>';
  }
  /** Điểm trên vòng tròn; góc tính theo độ từ đỉnh, đi theo chiều kim đồng hồ. */
  function at(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.sin(a), cy - r * Math.cos(a)]; }
  /** Nửa hình tròn; side = 1 là nửa phải, -1 là nửa trái. */
  function half(x, y, r, side, fill, name) {
    return '<path' + m(name) + ' data-side="' + side + '" d="M' + f(x) + ' ' + f(y - r) + ' A' + f(r) + ' ' + f(r) + ' 0 0 ' + (side > 0 ? 1 : 0) + ' ' + f(x) + ' ' + f(y + r) + ' Z" fill="' + fill + '"/>';
  }
  function fig(id, h, body, vi, en) {
    FIG[id] = { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + rect(1, 1, 398, h - 2, '#f8fafc', '', GREY, 12) + body + '</svg>', alt: { vi: vi, en: en } };
  }
  /** Bảng: xs là mép trái các cột (thêm mép phải cuối cùng); ô là chuỗi hoặc [vi, en]. */
  function table(id, xs, rows, vi, en) {
    var s = '', H = 38, y0 = 12, R = xs[xs.length - 1];
    rows.forEach(function (r, i) {
      if (i === 0) s += rect(xs[0], y0, R - xs[0], H, '#dbeafe');
      s += line(xs[0], y0 + (i + 1) * H, R, y0 + (i + 1) * H, GREY, 1.5);
      r.forEach(function (c, k) {
        var x = (xs[k] + xs[k + 1]) / 2, y = y0 + i * H + 26;
        if (c) s += Array.isArray(c) ? sw(x, y, c[0], c[1]) : tag(x, y, c);
      });
    });
    fig(id, rows.length * 38 + 24, s, vi, en);
  }

  /* ---------- Hình từng câu ---------- */
  table('p6-is-science-de2', [12, 46, 206, 388], [['', ['Việc tìm hiểu', 'Topic'], ['Lĩnh vực', 'Field']],
    ['1', ['Cá chép đẻ trứng', 'Carp laying eggs'], ['Sinh học', 'Biology']],
    ['2', ['Động đất', 'Earthquakes'], ['Khoa học Trái Đất', 'Earth science']],
    ['3', ['Đường sao chổi', 'Comet paths'], ['Khoa học Trái Đất', 'Earth science']],
    ['4', ['Chất trong gỉ sắt', 'What is in rust'], ['Hoá học', 'Chemistry']]],
    'Bảng của Khánh. Dòng 1: cá chép đẻ trứng, Sinh học. Dòng 2: động đất, Khoa học Trái Đất. Dòng 3: đường đi của sao chổi, Khoa học Trái Đất. Dòng 4: chất trong gỉ sắt, Hoá học.',
    'Khanh’s table. Row 1: carp laying eggs, Biology. Row 2: earthquakes, Earth science. Row 3: comet paths, Earth science. Row 4: what is in rust, Chemistry.');

  fig('p6-is-safety-de1', 196,
    rect(90, 12, 220, 172, '#e2e8f0', '', SOFT, 8) + circle(292, 98, 6, SOFT) +
    '<polygon points="200,30 270,158 130,158" fill="' + YELLOW + '" stroke="' + INK + '" stroke-width="7" stroke-linejoin="round"/>' +
    poly([[208, 62], [180, 108], [199, 108], [190, 146], [222, 96], [202, 96], [214, 62]], INK, 'bolt'),
    'Cánh tủ có dán biển tam giác vàng viền đen, bên trong là hình tia sét.',
    'A cupboard door with a yellow triangle sign, a black border and a lightning bolt inside.');

  table('p6-is-safety-de2', [10, 80, 175, 280, 390], [[['Nhóm', 'Group'], ['Kính', 'Goggles'], ['Trang phục', 'Clothes'], ['Lọ cồn', 'Alcohol']],
    ['1', ['Đã đeo', 'On'], ['Gọn', 'Tidy'], ['Cạnh đèn', 'By lamp']],
    ['2', ['Đã đeo', 'On'], ['Gọn', 'Tidy'], ['Đã cất xa', 'Far away']],
    ['3', ['Chưa đeo', 'Off'], ['Gọn', 'Tidy'], ['Đã cất xa', 'Far away']],
    ['4', ['Đã đeo', 'On'], ['Khăn dài', 'Scarf'], ['Đã cất xa', 'Far away']]],
    'Bảng chuẩn bị. Nhóm 1: đã đeo kính, trang phục gọn, lọ cồn cạnh đèn. Nhóm 2: đã đeo kính, trang phục gọn, lọ cồn đã cất xa. Nhóm 3: chưa đeo kính, trang phục gọn, lọ cồn đã cất xa. Nhóm 4: đã đeo kính, khăn quàng buông dài, lọ cồn đã cất xa.',
    'Table of preparation. Group 1: goggles on, tidy clothes, alcohol bottle by the lamp. Group 2: goggles on, tidy clothes, bottle far away. Group 3: goggles off, tidy clothes, bottle far away. Group 4: goggles on, a long hanging scarf, bottle far away.');

  // Bốn tấm kính nhìn ngang: bề dày ở đầu trên, ở giữa, ở đầu dưới.
  (function () {
    var s = '';
    [[62, 14, 14, 14], [154, 36, 8, 36], [246, 6, 21, 36], [338, 4, 36, 4]].forEach(function (b, i) {
      var L = [], R = [];
      for (var k = 0; k <= 20; k++) {
        var u = k / 20, w = b[1] * 2 * (u - 0.5) * (u - 1) + b[2] * 4 * u * (1 - u) + b[3] * 2 * u * (u - 0.5);
        L.push([b[0] - w / 2, 24 + 120 * u]); R.unshift([b[0] + w / 2, 24 + 120 * u]);
      }
      s += poly(L.concat(R), GLASS, 'lens' + (i + 1), BLUE) + t(b[0], 176, String(i + 1));
    });
    fig('p6-mm-magnifier-de1', 192, s,
      'Bốn tấm kính nhìn ngang. Tấm 1 dày đều. Tấm 2 giữa mỏng, hai đầu dày. Tấm 3 đầu trên mỏng, đầu dưới dày. Tấm 4 giữa dày, hai đầu mỏng.',
      'Four pieces of glass seen from the side. 1 is equally thick all over. 2 is thin in the middle and thick at both ends. 3 is thin at the top and thick at the bottom. 4 is thick in the middle and thin at both ends.');
  })();

  (function () {
    var L = [[-12, -24], [-12, 20], [15, 20]], s = rect(170, 14, 60, 66, '#fff', '', SOFT, 4);
    function put(x, y, a, b, name) { return path(L.map(function (p) { return [x + a * p[0], y + b * p[1]]; }), INK, 6, name); }
    s += put(200, 48, 1, 1, 'slide') + t(160, 54, 'Tiêu bản', 'Slide', INK, 'end');
    [[56, -1, -1], [152, 1, 1], [248, -1, 1], [344, 1, -1]].forEach(function (b, i) { s += circle(b[0], 142, 42, '#fff', '', BLUE) + put(b[0], 142, b[1], b[2], 'view' + (i + 1)) + t(b[0], 210, String(i + 1)); });
    fig('p6-mm-microscope-de1', 226, s,
      'Trên tiêu bản là chữ L viết xuôi. Bên dưới có bốn hình tròn. Hình 1: nét ngang ở trên, chỉ sang trái. Hình 2: chữ L viết xuôi. Hình 3: nét ngang ở dưới, chỉ sang trái. Hình 4: nét ngang ở trên, chỉ sang phải.',
      'The slide has an upright letter L. Below are four circles. 1: the short bar is at the top and points left. 2: an upright L. 3: the short bar is at the bottom and points left. 4: the short bar is at the top and points right.');
  })();

  // Mặt cân: 0 đến 3 kg trên nửa vòng, 15 khoảng, mỗi khoảng 12°.
  (function () {
    var s = '', cx = 200, cy = 176, r = 150;
    s += '<path d="M' + (cx - r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + cy + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
    for (var k = 0; k <= 15; k++) {
      var a = -90 + 12 * k, p = at(cx, cy, r - 3, a), i = at(cx, cy, r - (k % 5 ? 15 : 26), a), n = at(cx, cy - (k === 0 || k === 15 ? 14 : 0), r - 42, a);
      s += line(p[0], p[1], i[0], i[1], INK, k % 5 ? 2 : 4, k % 5 ? 'minor' : 'major');
      if (k % 5 === 0) s += t(n[0], n[1] + 7, String(k / 5));
    }
    s += line(cx, cy, cx - 88, cy, RED, 4) + circle(cx, cy, 8, RED) + t(cx, cy - 34, 'kg');
    fig('p6-ms-tool-de1', 196, s,
      'Mặt cân đồng hồ ghi các số 0, 1, 2, 3 (kg). Giữa hai số liền nhau có 5 khoảng nhỏ bằng nhau. Kim đang ở số 0.',
      'A dial scale numbered 0, 1, 2, 3 (kg). Between neighbouring numbers there are 5 equal small spaces. The needle is at 0.');
  })();

  table('p6-ms-tool-de2', [20, 130, 255, 380], [[['Thước', 'Ruler'], ['GHĐ', 'Range'], ['ĐCNN', 'Division']], ['1', '2 m', '1 mm'], ['2', '3 m', '1 cm'], ['3', '3 m', '1 mm'], ['4', '30 cm', '1 mm']],
    'Bảng bốn thước. Thước 1: GHĐ 2 m, ĐCNN 1 mm. Thước 2: GHĐ 3 m, ĐCNN 1 cm. Thước 3: GHĐ 3 m, ĐCNN 1 mm. Thước 4: GHĐ 30 cm, ĐCNN 1 mm.',
    'Table of four rulers. Ruler 1: range 2 m, smallest division 1 mm. Ruler 2: 3 m, 1 cm. Ruler 3: 3 m, 1 mm. Ruler 4: 30 cm, 1 mm.');

  // Thước: 1 cm = 35 px, vạch 0 ở x = 25.
  (function () {
    var s = rect(12, 104, 376, 66, '#fef3c7', '', '#b45309', 4), X = function (c) { return 25 + 35 * c; };
    for (var k = 0; k <= 20; k++) { s += line(X(k / 2), 104, X(k / 2), k % 2 ? 117 : 126, INK, k % 2 ? 2 : 3, 'cm' + k / 2); if (k % 2 === 0) s += t(X(k / 2), 148, String(k / 2)); }
    s += t(200, 192, 'cm') + rect(X(3), 48, X(8.5) - X(3), 14, '#94a3b8', 'key') + circle(X(3) + 22, 55, 22, '#94a3b8') + circle(X(3) + 22, 55, 10, '#f8fafc') +
      rect(X(8.5) - 14, 60, 14, 18, '#94a3b8') + rect(X(8.5) - 36, 60, 12, 13, '#94a3b8');
    s += line(X(3), 40, X(3), 102, RED, 2, '', true) + line(X(8.5), 40, X(8.5), 102, RED, 2, '', true);
    fig('p6-ms-read-de1', 206, s,
      'Chìa khoá đặt dọc theo thước ghi số từ 0 đến 10 cm, giữa hai số có một vạch nhỏ. Đầu trái chìa khoá ngang vạch 3, đầu phải ngang vạch nhỏ giữa số 8 và số 9.',
      'A key lies along a ruler numbered 0 to 10 cm, with one small mark between numbers. Its left end is at 3 and its right end is at the small mark between 8 and 9.');
  })();

  // Nhiệt kế: vạch 40 ở y = 40, mỗi khoảng 28 px.
  (function () {
    var s = rect(160, 14, 40, 196, '#fff', '', INK, 0) + rect(172, 96, 16, 114, '#ef4444', 'liquid');
    for (var k = 0; k <= 5; k++) s += line(200, 40 + 28 * k, k % 5 ? 216 : 228, 40 + 28 * k, INK, k % 5 ? 2.5 : 4, 'mark' + k);
    s += t(236, 47, '40 °C', null, INK, 'start') + t(236, 187, '30 °C', null, INK, 'start');
    fig('p6-ms-read-de2', 224, s,
      'Một đoạn nhiệt kế từ 30 °C đến 40 °C, giữa hai số có 5 khoảng bằng nhau. Mức chất lỏng ở vạch thứ ba phía trên số 30.',
      'Part of a thermometer from 30 °C to 40 °C with 5 equal spaces between the numbers. The liquid is at the third mark above 30.');
  })();

  table('p6-tm-convert-de2', [60, 180, 340], [[['Bạn', 'Child'], ['Thời gian', 'Time']], ['An', ['1 phút 35 giây', '1 min 35 s']], ['Bo', ['100 giây', '100 s']], ['Chi', ['1,6 phút', '1.6 min']], ['Du', ['1,5 phút', '1.5 min']]],
    'Bảng thời gian xếp hình. An: 1 phút 35 giây. Bo: 100 giây. Chi: 1,6 phút. Du: 1,5 phút.',
    'Table of puzzle times. An: 1 min 35 s. Bo: 100 s. Chi: 1.6 min. Du: 1.5 min.');

  // Hai vòng số: vòng phút 15 khoảng (24°), vòng giây 60 khoảng (6°).
  (function () {
    var s = '';
    [[104, 15, 5, 2 + 44 / 60, 'min', 'Vòng phút', 'Minutes'], [296, 60, 10, 44, 'sec', 'Vòng giây', 'Seconds']].forEach(function (b) {
      s += circle(b[0], 98, 86, '#fff', '', INK);
      for (var k = 1; k <= b[1]; k++) {
        var a = 360 * k / b[1], big = k % b[2] === 0, p = at(b[0], 98, 83, a), i = at(b[0], 98, big ? 70 : 76, a), n = at(b[0], 98, 54, a);
        s += line(p[0], p[1], i[0], i[1], INK, big ? 3.5 : 1.5, b[4] + 'Tick');
        if (big) s += t(n[0], n[1] + 7, String(k));
      }
      var h = at(b[0], 98, 72, 360 * b[3] / b[1]);
      s += line(b[0], 98, h[0], h[1], RED, 4, b[4]) + circle(b[0], 98, 6, RED) + t(b[0], 212, b[5], b[6]);
    });
    fig('p6-tm-measure-de1', 246, s,
      'Hai vòng số của đồng hồ bấm giây cơ. Vòng phút chia 15 khoảng, kim đã qua vạch thứ hai và chưa tới vạch thứ ba. Vòng giây chia 60 khoảng, kim ở vạch thứ tư sau số 40.',
      'The two dials of a mechanical stopwatch. The minute dial has 15 spaces; its hand is past the second mark but not at the third. The seconds dial has 60 spaces; its hand is at the fourth mark after 40.');
  })();

  (function () {
    var s = line(20, 92, 380, 92, SOFT, 4);
    [40, 132, 206, 262, 300].forEach(function (x) { s += circle(x, 79, 11, ORANGE, 'ball', INK); });
    s += arrow(90, 32, 180, 32, BLUE, 'dir') + sw(192, 39, 'Chiều lăn', 'Rolling this way', BLUE, 'start') + t(40, 120, 'Đầu', 'Start') + t(300, 120, 'Cuối', 'End');
    fig('p6-sp-force-de2', 158, s,
      'Năm chỗ của viên bi lăn thẳng từ trái sang phải, cứ mỗi giây ghi một chỗ. Các chỗ ghi càng về cuối càng sát nhau.',
      'Five positions of a marble rolling straight from left to right, one for each second. The positions get closer together toward the end.');
  })();

  // Lưới ô vuông 24 px, góc trên trái (8; 10).
  (function () {
    var s = '', X = function (c) { return 8 + 24 * c; }, Y = function (r) { return 10 + 24 * r; };
    for (var c = 0; c <= 16; c++) s += line(X(c), Y(0), X(c), Y(8), GREY, 1, 'v');
    for (var r = 0; r <= 8; r++) s += line(X(0), Y(r), X(16), Y(r), GREY, 1, 'h');
    [[2, 2, 5, 2, BLUE], [13, 2, 10, 2, RED], [8, 6, 3, 6, ORANGE], [13, 4, 13, 7, '#7c3aed']].forEach(function (a, i) {
      s += arrow(X(a[0]), Y(a[1]), X(a[2]), Y(a[3]), a[4], 'F' + (i + 1), 4) + circle(X(a[0]), Y(a[1]), 5, INK);
      s += i === 3 ? t(X(13) + 20, Y(5.5) + 7, '4', null, a[4]) : t(X((a[0] + a[2]) / 2), Y(a[1]) - 12, String(i + 1), null, a[4]);
    });
    s += line(X(5), 226, X(6), 226, INK, 4, 'unit') + line(X(5), 219, X(5), 233, INK, 2.5) + line(X(6), 219, X(6), 233, INK, 2.5) + sw(X(6) + 14, 233, '1 ô ứng với 5 N', '1 square is 5 N', INK, 'start');
    fig('p6-sp-scale-de1', 248, s,
      'Bốn mũi tên lực trên lưới ô vuông, 1 ô ứng với 5 N. Mũi tên 1: nằm ngang, sang phải, 3 ô. Mũi tên 2: nằm ngang, sang trái, 3 ô. Mũi tên 3: nằm ngang, sang trái, 5 ô. Mũi tên 4: thẳng đứng, xuống dưới, 3 ô.',
      'Four force arrows on a square grid; 1 square is 5 N. Arrow 1: level, to the right, 3 squares. Arrow 2: level, to the left, 3 squares. Arrow 3: level, to the left, 5 squares. Arrow 4: upright, pointing down, 3 squares.');
  })();

  // 1 cm = 8 px.
  (function () {
    var s = rect(40, 12, 320, 10, SOFT, 'bar');
    [[120, 15, 1], [280, 18, 2]].forEach(function (b) {
      var L = b[1] * 8, p = [[b[0], 22], [b[0], 30]], n = 14;
      for (var k = 0; k < n; k++) p.push([b[0] + (k % 2 ? -14 : 14), 30 + (L - 16) * (k + 0.5) / n]);
      p.push([b[0], 22 + L - 8], [b[0], 22 + L]);
      s += path(p, BLUE, 3, 'spring' + b[1]);
      for (k = 0; k < b[2]; k++) s += rect(b[0] - 34, 22 + L + k * 30, 68, 28, '#fdba74', 'load' + b[1], INK, 4) + t(b[0], 22 + L + k * 30 + 21, '100 g');
      s += arrow(b[0] - 44, 22 + L / 2, b[0] - 44, 22, SOFT, '', 2) + arrow(b[0] - 44, 22 + L / 2, b[0] - 44, 22 + L, SOFT, '', 2) + t(b[0] - 52, 22 + L / 2 + 7, b[1] + ' cm', null, INK, 'end');
    });
    fig('p6-sp-scale-de2', 240, s,
      'Cùng một lò xo ở hai lần treo. Treo 100 g thì lò xo dài 15 cm. Treo 200 g thì lò xo dài 18 cm.',
      'The same spring used twice. With 100 g it is 15 cm long. With 200 g it is 18 cm long.');
  })();

  // Đường bay hình cung; bóng ở x = 110, đang đi lên.
  (function () {
    var y = function (x) { return 200 - 150 * (1 - Math.pow((x - 200) / 160, 2)); }, p = [], x0 = 110, y0 = y(x0), k = 300 * (x0 - 200) / 25600, n = Math.hypot(1, k);
    for (var x = 40; x <= 360; x += 10) p.push([x, y(x)]);
    var s = line(16, 212, 384, 212, '#16a34a', 5, 'ground') + path(p, SOFT, 2.5, 'track', true);
    s += arrow(x0, y0, x0 + 62 / n, y0 + 62 * k / n, BLUE, 'a1') + arrow(x0, y0, x0, y0 - 62, ORANGE, 'a2') + arrow(x0, y0, x0, y0 + 62, RED, 'a3') + arrow(x0, y0, x0 - 62, y0, '#7c3aed', 'a4');
    s += circle(x0, y0, 12, YELLOW, 'ball', INK) + t(x0 + 60 / n + 18, y0 + 62 * k / n + 4, '1', null, BLUE) + t(x0 - 16, y0 - 48, '2', null, ORANGE) + t(x0 + 18, y0 + 58, '3', null, RED) + t(x0 - 52, y0 - 12, '4', null, '#7c3aed');
    fig('p6-wg-concepts-de2', 226, s,
      'Quả bóng vừa được ném đi, đang bay chếch lên về bên phải theo đường cong nét đứt. Từ quả bóng có bốn mũi tên: 1 theo hướng bay, 2 thẳng lên trên, 3 thẳng xuống dưới, 4 nằm ngang sang trái.',
      'A ball has just been thrown and is flying up to the right along a dashed curve. Four arrows start at the ball: 1 along its flight, 2 straight up, 3 straight down, 4 level to the left.');
  })();

  table('p6-fd-friction-de1', [30, 110, 230, 370], [[['Lần', 'Try'], ['Lực kéo', 'Pull'], ['Hộp gỗ', 'Wooden box']], ['1', '2 N', ['Đứng yên', 'Stays still']], ['2', '4 N', ['Đứng yên', 'Stays still']], ['3', '6 N', ['Trượt đi', 'Slides']]],
    'Bảng ba lần kéo. Lần 1: 2 N, hộp đứng yên. Lần 2: 4 N, hộp đứng yên. Lần 3: 6 N, hộp trượt đi.',
    'Table of three tries. Try 1: 2 N, the box stays still. Try 2: 4 N, the box stays still. Try 3: 6 N, the box slides.');

  (function () {
    var s = '';
    [[115, 72, 'big', 'Gói 1', 'Pack 1'], [300, 36, 'small', 'Gói 2', 'Pack 2']].forEach(function (b) {
      var x = b[0], r = b[1];
      s += line(x - r, 90, x, 158, INK, 2) + line(x + r, 90, x, 158, INK, 2) + line(x, 90, x, 158, INK, 2);
      s += '<path' + m(b[2]) + ' data-r="' + r + '" d="M' + (x - r) + ' 90 A' + r + ' ' + r + ' 0 0 1 ' + (x + r) + ' 90 Z" fill="#fca5a5" stroke="' + INK + '" stroke-width="2.5"/>';
      s += rect(x - 17, 158, 34, 30, '#d6a86c', 'pack', INK, 3) + t(x, 212, b[3], b[4]);
    });
    fig('p6-fd-drag-de1', 246, s,
      'Hai gói hàng giống hệt nhau ở cùng độ cao. Gói 1 treo dưới chiếc dù rộng, gói 2 treo dưới chiếc dù hẹp.',
      'Two identical packs at the same height. Pack 1 hangs under a wide parachute and pack 2 under a narrow one.');
  })();

  table('p6-fd-drag-de2', [12, 82, 180, 290, 388], [[['Lần', 'Try'], ['Mũi', 'Front'], ['Bề rộng', 'Width'], ['Tốc độ', 'Speed']],
    ['1', ['Nhọn', 'Pointed'], '10 cm', ['Chậm', 'Slow']], ['2', ['Phẳng', 'Flat'], '10 cm', ['Chậm', 'Slow']], ['3', ['Phẳng', 'Flat'], '20 cm', ['Chậm', 'Slow']], ['4', ['Nhọn', 'Pointed'], '20 cm', ['Nhanh', 'Fast']]],
    'Bảng bốn lần kéo. Lần 1: mũi nhọn, rộng 10 cm, chậm. Lần 2: mũi phẳng, rộng 10 cm, chậm. Lần 3: mũi phẳng, rộng 20 cm, chậm. Lần 4: mũi nhọn, rộng 20 cm, nhanh.',
    'Table of four tries. Try 1: pointed front, 10 cm wide, slow. Try 2: flat front, 10 cm wide, slow. Try 3: flat front, 20 cm wide, slow. Try 4: pointed front, 20 cm wide, fast.');

  // 250 J = 350 px.
  (function () {
    var s = sw(200, 34, 'Điện năng vào máy: 250 J', 'Electricity in: 250 J'), x = 20;
    [[160, '#86efac', '160 J', 'Dao quay', 'Blade'], [65, '#fca5a5', '65 J', 'Nhiệt', 'Heat'], [25, '#c4b5fd', '?', 'Âm', 'Sound']].forEach(function (b, i) {
      var w = b[0] * 1.4;
      s += rect(x, 50, w, 50, b[1], 'part' + (i + 1), INK) + t(x + w / 2, 82, b[2]) + t(x + w / 2, 126, b[3], b[4]);
      x += w;
    });
    fig('p6-es-convert-de2', 162, s,
      'Thanh năng lượng của máy xay. Điện năng vào máy 250 J, chia thành ba phần: dao quay 160 J, nhiệt 65 J, âm có dấu hỏi.',
      'Energy bar for a blender. Electricity in is 250 J, split into three parts: blade 160 J, heat 65 J, and sound with a question mark.');
  })();

  table('p6-es-renew-de2', [12, 150, 270, 388], [[['Đồ dùng', 'Device'], ['Bật (giờ)', 'On (h)'], ['Cần (giờ)', 'Needed (h)']], [['Quạt phòng', 'Room fan'], '12', '10'], [['Đèn sân', 'Yard lamp'], '10', '3'], [['Ti vi', 'TV'], '6', '3'], [['Loa', 'Speaker'], '4', '0']],
    'Bảng số giờ trong một ngày. Quạt phòng: bật 12 giờ, cần 10 giờ. Đèn sân: bật 10 giờ, cần 3 giờ. Ti vi: bật 6 giờ, cần 3 giờ. Loa: bật 4 giờ, cần 0 giờ.',
    'Table of hours in a day. Room fan: on 12 h, needed 10 h. Yard lamp: on 10 h, needed 3 h. TV: on 6 h, needed 3 h. Speaker: on 4 h, needed 0 h.');

  // Nắng từ bên phải; Mặt Trăng số 4 tô nửa trái.
  (function () {
    var E = [160, 132], s = '<circle cx="160" cy="132" r="86" fill="none" stroke="' + SOFT + '" stroke-width="2" stroke-dasharray="7 6"/>';
    s += circle(E[0], E[1], 24, NIGHT, 'earth') + half(E[0], E[1], 24, 1, '#7dd3fc') + sw(E[0], E[1] - 32, 'Trái Đất', 'Earth');
    [[160, 46, 1, 194, 38], [74, 132, 1, 40, 139], [160, 218, 1, 194, 238], [246, 132, -1, 280, 139]].forEach(function (b, i) {
      s += circle(b[0], b[1], 18, DARK, 'moon' + (i + 1)) + half(b[0], b[1], 18, b[2], YELLOW, 'lit' + (i + 1)) + circle(b[0], b[1], 18, 'none', '', INK) + t(b[3], b[4], String(i + 1));
    });
    [40, 80, 186, 226].forEach(function (y) { s += arrow(388, y, 316, y, ORANGE, 'ray'); });
    s += t(350, 124, 'Nắng', 'Sunlight', ORANGE);
    fig('p6-mn-light-de2', 262, s,
      'Hình nhìn từ trên cao, nắng chiếu từ bên phải. Quanh Trái Đất có bốn Mặt Trăng. Số 1 ở trên, số 2 ở bên trái, số 3 ở dưới, cả ba tô sáng nửa bên phải. Số 4 ở bên phải, tô sáng nửa bên trái.',
      'Seen from above, with sunlight from the right. Four Moons are around the Earth. Moon 1 at the top, 2 on the left and 3 at the bottom have the right half bright. Moon 4 on the right has the left half bright.');
  })();

  (function () {
    var x = 200, y = 88, r = 56, s = rect(90, 14, 220, 148, NIGHT, '', '', 10) + circle(x, y, r, '#334e73', 'disc');
    s += '<path' + m('lit') + ' data-r="' + r + '" data-rx="36" d="M' + x + ' ' + (y - r) + ' A' + r + ' ' + r + ' 0 0 1 ' + x + ' ' + (y + r) + ' A36 ' + r + ' 0 0 0 ' + x + ' ' + (y - r) + ' Z" fill="' + YELLOW + '"/>';
    s += t(200, 186, 'Nhìn về hướng nam', 'Facing south');
    fig('p6-mn-phases-de1', 222, s,
      'Trời đêm khi nhìn về hướng nam: Trăng khuyết mảnh, phần sáng ở bên phải.',
      'The night sky facing south: a thin crescent Moon with its bright part on the right.');
  })();

  (function () {
    var s = sw(200, 34, 'Nhìn từ trên xuống', 'Seen from above', SOFT);
    s += circle(70, 98, 24, '#fed7aa', 'you', INK) + poly([[92, 90], [92, 106], [102, 98]], '#fdba74', '', INK) + circle(180, 98, 18, '#e2e8f0', 'ball', INK) + circle(336, 98, 22, YELLOW, 'lamp', ORANGE);
    [78, 98, 118].forEach(function (y) { s += arrow(304, y, 232, y, ORANGE, 'ray'); });
    s += t(70, 152, 'Con', 'You') + t(180, 152, 'Quả bóng', 'Ball') + t(336, 152, 'Đèn', 'Lamp');
    fig('p6-mn-apply-de1', 188, s,
      'Hình nhìn từ trên xuống. Từ trái sang phải trên một đường thẳng là con, quả bóng và chiếc đèn. Con quay mặt về phía quả bóng. Đèn chiếu sang trái.',
      'Seen from above. From left to right in a straight line are you, the ball and the lamp. You are facing the ball. The lamp shines to the left.');
  })();

  // Bán kính Trái Đất 40 px ở cả bốn cặp.
  (function () {
    var s = '';
    [[0, 0, 0.5], [1, 0, 0.8], [0, 1, 0.27], [1, 1, 0.1]].forEach(function (b, i) {
      var x = 16 + b[0] * 192, y = 58 + b[1] * 104;
      s += t(x + 8, y - 20, String(i + 1)) + circle(x + 60, y, 40, '#38bdf8', 'earth' + (i + 1), INK) + circle(x + 142, y, 40 * b[2], GREY, 'moon' + (i + 1), INK);
    });
    s += line(200, 12, 200, 210, GREY, 1.5) + line(12, 110, 388, 110, GREY, 1.5);
    fig('p6-em-ratio-de1', 220, s,
      'Bốn cặp hình tròn, hình xanh là Trái Đất và to như nhau, hình xám là Mặt Trăng. Cặp 1: hình xám rộng bằng nửa hình xanh. Cặp 2: hình xám nhỏ hơn hình xanh một chút. Cặp 3: hình xám rộng hơn một phần tư hình xanh một chút. Cặp 4: hình xám chỉ là một chấm nhỏ.',
      'Four pairs of circles. The blue one is the Earth, always the same size; the grey one is the Moon. Pair 1: grey is half as wide as blue. Pair 2: grey is a little smaller than blue. Pair 3: grey is a little over a quarter as wide as blue. Pair 4: grey is just a small dot.');
  })();

  // 1 cm trong sách = 30 px.
  (function () {
    var s = circle(80, 78, 60, '#38bdf8', 'earth', INK) + circle(320, 78, 15, GREY, 'moon', INK);
    s += arrow(80, 78, 20, 78, INK, '', 2) + arrow(80, 78, 140, 78, INK, '', 2) + t(80, 66, '4 cm') + t(320, 52, '1 cm');
    s += line(80, 142, 80, 166, SOFT, 2) + line(320, 100, 320, 166, SOFT, 2) + arrow(200, 156, 80, 156, SOFT, '', 2) + arrow(200, 156, 320, 156, SOFT, 'gap', 2) + t(200, 146, '8 cm') + t(80, 190, 'Trái Đất', 'Earth') + t(320, 190, 'Mặt Trăng', 'Moon');
    fig('p6-em-model-de1', 224, s,
      'Hình trong sách: Trái Đất rộng 4 cm, Mặt Trăng rộng 1 cm, từ tâm tới tâm là 8 cm.',
      'A book picture: the Earth is 4 cm wide, the Moon is 1 cm wide, and it is 8 cm from centre to centre.');
  })();

  fig('p6-ss-sun-de1', 224,
    line(16, 166, 384, 166, '#16a34a', 5) + circle(62, 122, 24, YELLOW, 'sun', ORANGE) + rect(228, 106, 16, 60, '#92400e', 'trunk') + circle(236, 80, 40, '#22c55e', 'crown') +
    arrow(100, 112, 176, 112, ORANGE, 'ray') + arrow(100, 134, 176, 134, ORANGE, 'ray') + t(62, 190, 'Phía đông', 'East') + t(236, 190, 'Cây', 'Tree'),
    'Buổi sáng sớm, Mặt Trời còn thấp ở phía đông, bên trái hình. Nắng chiếu tới một cái cây. Bóng cây chưa được vẽ.',
    'Early morning: the Sun is low in the east, on the left. Its light reaches a tree. The tree’s shadow is not drawn.');

  table('p6-ss-system-de2', [40, 170, 360], [[['Hành tinh', 'Planet'], ['Cách Mặt Trời', 'From the Sun']], ['P', '4 AU'], ['Q', ['2,5 AU', '2.5 AU']], ['R', ['0,6 AU', '0.6 AU']], ['S', '12 AU']],
    'Bảng khoảng cách tới Mặt Trời. Hành tinh P: 4 AU. Hành tinh Q: 2,5 AU. Hành tinh R: 0,6 AU. Hành tinh S: 12 AU.',
    'Table of distances from the Sun. Planet P: 4 AU. Planet Q: 2.5 AU. Planet R: 0.6 AU. Planet S: 12 AU.');

  (function () {
    var B = [[224, 92], [232, 140], [304, 128], [308, 72]], s = rect(12, 12, 376, 176, NIGHT, '', '', 10);
    s += line(170, 84, 224, 92, '#93c5fd', 2) + path(B.concat([B[0]]), '#93c5fd', 2);
    B.forEach(function (p) { s += circle(p[0], p[1], 6, '#fef9c3', 'star'); });
    [[62, 100, 34], [104, 78, 40], [146, 96, 34], [102, 112, 38]].forEach(function (c) { s += circle(c[0], c[1], c[2], '#e2e8f0', 'cloud'); });
    s += t(104, 92, 'Mây', 'Cloud');
    fig('p6-sn-find-de2', 200, s,
      'Trời đêm có hình cái gáo. Bốn ngôi sao ở thân gáo hiện rõ bên phải. Đám mây bên trái che hết phần cán gáo.',
      'A night sky with the dipper shape. The four stars of the bowl show clearly on the right. A cloud on the left hides the whole handle.');
  })();

  // Góc vẽ đúng số đo.
  (function () {
    var s = '';
    [[22, 18, 'Tối đầu', 'First night'], [212, 12, 'Ba tối sau', '3 nights later']].forEach(function (b, i) {
      var x = b[0], y = 116, e = at(x, y, 150, 90 - b[1]), arc = [];
      for (var k = 0; k <= 6; k++) arc.push(at(x, y, 62, 90 - b[1] * k / 6));
      s += line(x, y, x + 160, y, '#16a34a', 4, 'horizon' + (i + 1)) + line(x, y, e[0], e[1], SOFT, 2.5, 'sight' + (i + 1), true) + path(arc, RED, 3) + circle(e[0], e[1], 7, '#f59e0b', 'star' + (i + 1), INK);
      s += t(x + 62, y - 34, b[1] + '°', null, RED) + t(x + 80, 146, b[2], b[3]);
    });
    fig('p6-sn-height-de2', 182, s,
      'Hai hình đo độ cao của sao Bắc Cực so với chân trời. Tối đầu: góc 18°. Ba tối sau: góc 12°.',
      'Two pictures of Polaris measured up from the horizon. First night: an angle of 18°. Three nights later: an angle of 12°.');
  })();

  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: một câu hiểu bài, một câu vận dụng.', en: 'Two questions per skill: one to check understanding, one to apply it.' };
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }

  /* ---------- Các bộ câu hỏi ---------- */
  KL.vatly6OnTapDrills = [
    {
      id: 'vatly6-an-toan-kinh',
      title: { vi: 'Vật lí 6 · An toàn, kính lúp và kính hiển vi', en: 'Physics 6 · Lab safety, magnifiers and microscopes' },
      goal: GOAL,
      reviews: ['p6-intro-safety', 'p6-magnifier-microscope'],
      levels: [
        lv('p6-is-science', 'Khoa học tự nhiên và vật sống', 'Natural science and living things'),
        lv('p6-is-safety', 'An toàn trong phòng thực hành', 'Safety in the lab'),
        lv('p6-mm-magnifier', 'Dùng kính lúp', 'Using a magnifier'),
        lv('p6-mm-microscope', 'Dùng kính hiển vi', 'Using a microscope')
      ],
      questions: [
        q('p6-is-science-de1', 'find-error', 'p6-is-science', 'p6-intro-safety',
          'Trong hang có cột đá dài thêm từng chút, vì nước nhỏ giọt để lại chất đá. Bình nói: “Cột đá lớn lên nên là vật sống.” Điều nào cho thấy Bình nhầm?',
          'In a cave, a stone column gets a little longer because dripping water leaves stone behind. Binh says, “It grows, so it is alive.” What shows that Binh is wrong?',
          [
            o('Cột đá dài thêm rất chậm', 'The column gets longer very slowly', 'Có những cây cổ thụ cũng lớn rất chậm. Con tìm một dấu hiệu khác của vật sống.', 'Some old trees grow very slowly too. Look for another sign of living things.'),
            o('Cột đá không tự đi lại được', 'The column cannot move around', 'Cây xanh cũng không đi lại được mà vẫn là vật sống. Con nhớ lại ba dấu hiệu của vật sống.', 'Green plants cannot walk around either, yet they are alive. Recall the three signs of living things.'),
            o('Cột đá không sinh sản được', 'The column cannot reproduce', 'Vật sống trao đổi chất, lớn lên và sinh sản.', 'Living things exchange substances, grow and reproduce.', true),
            o('Cột đá nằm trong hang rất tối', 'The column is in a very dark cave', 'Dơi cũng ở trong hang tối. Chỗ ở không cho biết vật có sống hay không.', 'Bats live in dark caves too. The place does not tell you whether something is alive.')
          ],
          'Cột đá dài ra vì có thêm đá bám vào từ bên ngoài. Nó không trao đổi chất để sống và không sinh ra cột đá con, nên là vật không sống.',
          'The column gets longer because stone is added from outside. It does not exchange substances to live or produce young columns, so it is non-living.'),
        q('p6-is-science-de2', 'find-error', 'p6-is-science', 'p6-intro-safety',
          'Khánh xếp bốn việc tìm hiểu vào các lĩnh vực của khoa học tự nhiên như trong bảng. Dòng nào xếp sai?',
          'Khanh sorts four topics into the fields of natural science, as in the table. Which row is wrong?',
          [
            o('Dòng 1', 'Row 1', 'Cá là vật sống. Con nhớ xem lĩnh vực nào tìm hiểu vật sống.', 'Fish are living things. Which field studies living things?'),
            o('Dòng 2', 'Row 2', 'Động đất làm rung mặt đất nơi ta ở. Con so xem lĩnh vực ghi ở đó có hợp không.', 'Earthquakes shake the ground we live on. Check whether the field in that row fits.'),
            o('Dòng 3', 'Row 3', 'Sao chổi là một thiên thể, nên việc này thuộc Thiên văn học.', 'A comet is a celestial body, so this belongs to Astronomy.', true),
            o('Dòng 4', 'Row 4', 'Dòng này hỏi gỉ sắt gồm chất gì. Con nhớ xem lĩnh vực nào tìm hiểu các chất.', 'This row asks what rust is made of. Which field studies substances?')
          ],
          'Sinh học tìm hiểu vật sống, Hoá học tìm hiểu các chất, Khoa học Trái Đất tìm hiểu Trái Đất. Sao chổi ở ngoài vũ trụ nên thuộc Thiên văn học.',
          'Biology studies living things, Chemistry studies substances and Earth science studies the Earth. Comets are out in space, so they belong to Astronomy.'),
        q('p6-is-safety-de1', 'real-world', 'p6-is-safety', 'p6-intro-safety',
          'Cánh tủ ở góc phòng thực hành có dán biển như hình. Vì sao con không được tự mở tủ?',
          'A cupboard in the lab has the sign in the picture. Why must you not open it yourself?',
          [
            o('Trong tủ có chất ăn mòn da tay', 'Something in it can burn your skin', 'Biển chất ăn mòn vẽ chất lỏng nhỏ giọt xuống bàn tay. Con nhìn kĩ hình bên trong tam giác.', 'The sign for corrosive substances shows drops falling on a hand. Look closely at the picture inside the triangle.'),
            o('Trong tủ có chất rất độc', 'Something in it is very poisonous', 'Biển chất độc vẽ đầu lâu. Con so hình ấy với hình trên cánh tủ.', 'The sign for poison shows a skull. Compare it with the picture on the door.'),
            o('Trong tủ có chất rất dễ cháy', 'Something in it catches fire easily', 'Biển chất dễ cháy vẽ ngọn lửa. Hình trên cánh tủ có góc nhọn gấp khúc, con nghĩ tới thứ gì?', 'The sign for flammable substances shows a flame. The shape on the door is a sharp zigzag. What does it remind you of?'),
            o('Trong tủ có điện nguy hiểm', 'There is dangerous electricity in it', 'Hình tia sét báo nguy hiểm về điện.', 'The lightning bolt warns of danger from electricity.', true)
          ],
          'Biển tam giác vàng viền đen báo trước một mối nguy, hình bên trong cho biết đó là mối nguy gì. Tia sét báo về điện. Con đứng xa và hỏi thầy cô.',
          'A yellow triangle with a black border warns of a danger, and the picture inside tells you which one. A lightning bolt means electricity. Keep away and ask your teacher.'),
        q('p6-is-safety-de2', 'real-world', 'p6-is-safety', 'p6-intro-safety',
          'Bảng ghi việc chuẩn bị của bốn nhóm trước khi thầy cô châm đèn cồn. Nhóm nào đã chuẩn bị an toàn?',
          'The table shows how four groups prepared before the teacher lights the alcohol lamp. Which group is ready and safe?',
          [
            o('Nhóm 1', 'Group 1', 'Cồn rất dễ cháy. Con xem lọ cồn của nhóm này đang để ở đâu.', 'Alcohol catches fire easily. Check where this group left its bottle.'),
            o('Nhóm 2', 'Group 2', 'Kính, trang phục và chỗ để lọ cồn đều ổn.', 'The goggles, the clothes and the place of the bottle are all fine.', true),
            o('Nhóm 3', 'Group 3', 'Trang phục và lọ cồn thì ổn. Con xem lại cột ghi về kính.', 'The clothes and the bottle are fine. Check the goggles column again.'),
            o('Nhóm 4', 'Group 4', 'Con nghĩ xem chiếc khăn buông dài dễ chạm vào thứ gì khi đèn cháy.', 'Think what a long hanging scarf could touch once the lamp is burning.')
          ],
          'An toàn khi có lửa cần đủ cả ba việc: đeo kính, trang phục gọn, chất dễ cháy cất xa. Thiếu một việc là phải báo thầy cô trước khi châm đèn.',
          'Working near a flame needs all three: goggles on, tidy clothes, flammable things far away. If one is missing, tell the teacher before the lamp is lit.'),
        q('p6-mm-magnifier-de1', 'explain', 'p6-mm-magnifier', 'p6-magnifier-microscope',
          'Hình vẽ bốn tấm kính nhìn ngang. Tấm nào có hình dạng của kính lúp?',
          'The picture shows four pieces of glass from the side. Which one has the shape of a magnifier?',
          [
            o('Tấm 1', 'Glass 1', 'Tấm này dày đều như kính cửa sổ, không làm vật trông to hơn. Con so bề dày ở rìa và ở giữa.', 'This one is equally thick all over, like window glass, and does not magnify. Compare the rim with the middle.'),
            o('Tấm 2', 'Glass 2', 'Tấm này lõm ở giữa. Con nhớ xem khi sờ kính lúp, phần giữa phình ra hay lõm vào.', 'This one is hollow in the middle. Does the middle of a magnifier bulge out or curve in?'),
            o('Tấm 3', 'Glass 3', 'Tấm này chỉ mỏng ở một đầu. Rìa kính lúp thì chỗ nào cũng như nhau.', 'This one is thin at one end only. The rim of a magnifier is the same all the way round.'),
            o('Tấm 4', 'Glass 4', 'Rìa mỏng hơn phần giữa.', 'The rim is thinner than the middle.', true)
          ],
          'Kính lúp phình ra ở giữa và mỏng dần về rìa. Nhờ hình dạng ấy, vật đặt gần kính trông to hơn.',
          'A magnifier bulges in the middle and gets thinner toward the rim. That shape makes nearby objects look bigger.'),
        q('p6-mm-magnifier-de2', 'compute', 'p6-mm-magnifier', 'p6-magnifier-microscope',
          'Linh muốn con rệp dài 2 mm trông dài ít nhất 15 mm (giả sử). Trong hộp có bốn kính lúp ghi 3x, 5x, 7x và 8x. Linh nên lấy kính nào?',
          'Linh wants a 2 mm aphid to look at least 15 mm long (made-up numbers). The box has four magnifiers marked 3x, 5x, 7x and 8x. Which one should Linh take?',
          [
            o('Kính 8x', 'The 8x one', '2 × 8 = 16 (mm), vượt mức 15 mm.', '2 × 8 = 16 (mm), which is over 15 mm.', true),
            o('Kính 7x', 'The 7x one', 'Con lấy 2 mm nhân với 7 rồi so với 15 mm. Kết quả còn thiếu một chút.', 'Multiply 2 mm by 7 and compare with 15 mm. It falls just short.'),
            o('Kính 5x', 'The 5x one', 'Kính này làm con rệp trông dài thêm nhiều, nhưng 2 × 5 đã tới 15 chưa?', 'This makes the aphid look much longer, but does 2 × 5 reach 15?'),
            o('Kính 3x', 'The 3x one', 'Kính này phóng to ít nhất trong hộp. Con nhân 2 mm với từng số ghi trên kính.', 'This is the weakest of the four. Multiply 2 mm by the number on each magnifier.')
          ],
          'Số ghi trên kính cho biết vật trông to hơn mấy lần. 2 × 3 = 6; 2 × 5 = 10; 2 × 7 = 14; 2 × 8 = 16 (mm). Chỉ kính 8x đạt ít nhất 15 mm.',
          'The number on a magnifier tells how many times bigger things look. 2 × 3 = 6; 2 × 5 = 10; 2 × 7 = 14; 2 × 8 = 16 (mm). Only the 8x one reaches 15 mm.'),
        q('p6-mm-microscope-de1', 'predict', 'p6-mm-microscope', 'p6-magnifier-microscope',
          'Trên tiêu bản có chữ L viết xuôi như hình. Nhìn qua kính hiển vi, con sẽ thấy hình nào?',
          'The slide has an upright letter L, as shown. Which picture will you see through the microscope?',
          [
            o('Hình 1', 'Picture 1', 'Trên thành dưới, trái thành phải.', 'Top becomes bottom and left becomes right.', true),
            o('Hình 2', 'Picture 2', 'Hình này giống hệt chữ trên tiêu bản. Con nhớ lại ảnh trong kính hiển vi thay đổi ra sao.', 'This is exactly the letter on the slide. Recall how a microscope changes the picture.'),
            o('Hình 3', 'Picture 3', 'Hình này mới đổi trái với phải. Con xét thêm chiều trên và dưới.', 'Only left and right are swapped here. Check top and bottom too.'),
            o('Hình 4', 'Picture 4', 'Hình này mới đổi trên với dưới. Con xét thêm chiều trái và phải.', 'Only top and bottom are swapped here. Check left and right too.')
          ],
          'Ảnh trong kính hiển vi bị lộn ngược cả hai chiều. Chữ L có nét ngang ở dưới, chỉ sang phải, nên trong kính nét ngang ở trên và chỉ sang trái.',
          'A microscope turns the picture round both ways. The short bar of L is at the bottom and points right, so in the microscope it is at the top and points left.'),
        q('p6-mm-microscope-de2', 'compute', 'p6-mm-microscope', 'p6-magnifier-microscope',
          'Thị kính của một kính hiển vi ghi 15x. Muốn phóng to mẫu 600 lần, con chọn vật kính nào?',
          'The eyepiece of a microscope is marked 15x. To magnify a sample 600 times, which objective do you choose?',
          [
            o('Vật kính 4x', 'The 4x objective', 'Con nhân thử 15 với 4. Kết quả còn xa 600.', 'Try multiplying 15 by 4. It is far from 600.'),
            o('Vật kính 40x', 'The 40x objective', '15 × 40 = 600.', '15 × 40 = 600.', true),
            o('Vật kính 60x', 'The 60x objective', 'Kính này hợp khi thị kính ghi 10x. Con đọc lại số ghi trên thị kính trong đề.', 'This would fit a 10x eyepiece. Read the number on the eyepiece again.'),
            o('Vật kính 100x', 'The 100x objective', 'Số lớn nhất chưa chắc là số cần dùng. Con nhân 15 với 100 rồi so với 600.', 'The biggest number is not always the one you need. Multiply 15 by 100 and compare with 600.')
          ],
          'Độ phóng to bằng số trên thị kính nhân với số trên vật kính. 600 : 15 = 40 nên cần vật kính 40x.',
          'Magnification is the eyepiece number times the objective number. 600 : 15 = 40, so you need the 40x objective.')
      ]
    },
    {
      id: 'vatly6-cac-phep-do',
      title: { vi: 'Vật lí 6 · Các phép đo', en: 'Physics 6 · Measuring' },
      goal: GOAL,
      reviews: ['p6-measuring', 'p6-time'],
      levels: [
        lv('p6-ms-tool', 'Chọn dụng cụ đo', 'Choosing measuring tools'),
        lv('p6-ms-read', 'Đọc đúng số đo', 'Reading scales correctly'),
        lv('p6-ms-apply', 'Đo trong đời sống', 'Measuring in daily life'),
        lv('p6-tm-convert', 'Đổi đơn vị thời gian', 'Converting time units'),
        lv('p6-tm-measure', 'Dùng đồng hồ bấm giây', 'Using a stopwatch')
      ],
      questions: [
        q('p6-ms-tool-de1', 'explain', 'p6-ms-tool', 'p6-measuring',
          'Mặt cân trong hình có giới hạn đo (GHĐ) và độ chia nhỏ nhất (ĐCNN) là bao nhiêu? Biết 1 kg = 1 000 g.',
          'What are the range and the smallest division of the scale in the picture? (1 kg = 1 000 g)',
          [
            o('GHĐ 3 kg, ĐCNN 200 g', 'Range 3 kg, smallest division 200 g', '1 000 g chia cho 5 khoảng, mỗi khoảng 200 g.', '1 000 g shared between 5 spaces is 200 g each.', true),
            o('GHĐ 3 kg, ĐCNN 1 kg', 'Range 3 kg, smallest division 1 kg', '1 kg là khoảng giữa hai số ghi. Con đếm xem bên trong còn mấy khoảng nhỏ.', '1 kg is the gap between two numbers. Count the small spaces inside it.'),
            o('GHĐ 3 kg, ĐCNN 500 g', 'Range 3 kg, smallest division 500 g', 'Số khoảng nhỏ là 5, nhưng mỗi khoảng không phải 500 g. Con lấy 1 000 g chia cho số khoảng.', 'There are 5 small spaces, but each is not 500 g. Divide 1 000 g by the number of spaces.'),
            o('GHĐ 1 kg, ĐCNN 200 g', 'Range 1 kg, smallest division 200 g', 'ĐCNN thì hợp lí. Con tìm lại số lớn nhất ghi trên mặt cân.', 'The smallest division is right. Look again for the largest number on the dial.')
          ],
          'GHĐ là số lớn nhất ghi trên cân: 3 kg. Giữa hai số liền nhau là 1 kg = 1 000 g, chia 5 khoảng, nên ĐCNN = 1 000 : 5 = 200 (g).',
          'The range is the largest number on the scale: 3 kg. Between two numbers there is 1 kg = 1 000 g in 5 spaces, so the smallest division is 1 000 : 5 = 200 (g).'),
        q('p6-ms-tool-de2', 'real-world', 'p6-ms-tool', 'p6-measuring',
          'Cần đo một thanh treo rèm dài khoảng 2,6 m, chỉ đo một lần và đọc được tới từng mi-li-mét. Nên chọn thước nào trong bảng?',
          'A curtain rail is about 2.6 m long. You want to measure it in one go and read to the millimetre. Which ruler in the table should you choose?',
          [
            o('Thước 1', 'Ruler 1', 'ĐCNN thì đủ nhỏ. Con so GHĐ của thước này với chiều dài thanh rèm.', 'Its smallest division is fine. Compare its range with the length of the rail.'),
            o('Thước 2', 'Ruler 2', 'Thước này đủ dài. Nhưng hai vạch liền nhau cách nhau bao nhiêu mi-li-mét?', 'It is long enough. But how many millimetres apart are its marks?'),
            o('Thước 3', 'Ruler 3', 'Thước này đủ dài và có vạch chia tới 1 mm.', 'It is long enough and has marks every 1 mm.', true),
            o('Thước 4', 'Ruler 4', 'Thước này phải đặt nối nhiều lần, mỗi lần nối lại lệch thêm một chút. Con xem lại cột GHĐ.', 'You would have to move it many times, and each move adds a small error. Check the range column.')
          ],
          'Đo một lần thì GHĐ phải lớn hơn 2,6 m. Đọc tới mi-li-mét thì ĐCNN phải là 1 mm. Chỉ thước 3 có đủ cả hai.',
          'To measure in one go, the range must be more than 2.6 m. To read to the millimetre, the smallest division must be 1 mm. Only ruler 3 has both.'),
        q('p6-ms-read-de1', 'compute', 'p6-ms-read', 'p6-measuring',
          'Chìa khoá được đặt trên thước như hình. Chìa khoá dài bao nhiêu?',
          'The key lies on the ruler as shown. How long is the key?',
          [
            o('8,5 cm', '8.5 cm', 'Đây là số ở đầu phải. Con xem đầu trái chìa khoá có nằm ở vạch 0 không.', 'This is the number at the right end. Is the left end at 0?'),
            o('11,5 cm', '11.5 cm', 'Cách này cộng hai số lại. Chìa khoá chỉ nằm trong khoảng giữa hai vạch ấy.', 'This adds the two numbers. The key only covers the space between the two marks.'),
            o('6 cm', '6 cm', 'Cách này đếm các vạch có số từ 3 đến 8. Con đếm khoảng cách giữa các vạch chứ không đếm vạch.', 'This counts the numbered marks from 3 to 8. Count the spaces, not the marks.'),
            o('5,5 cm', '5.5 cm', '8,5 − 3 = 5,5 (cm).', '8.5 − 3 = 5.5 (cm).', true)
          ],
          'Chìa khoá nằm từ vạch 3 đến vạch 8,5 nên dài 8,5 − 3 = 5,5 (cm). Khi không đặt từ vạch 0, con lấy số ở đầu kia trừ số ở vạch bắt đầu.',
          'The key goes from 3 to 8.5, so it is 8.5 − 3 = 5.5 (cm) long. If you do not start at 0, subtract the starting number.'),
        q('p6-ms-read-de2', 'find-error', 'p6-ms-read', 'p6-measuring',
          'Vân nhìn thẳng vào nhiệt kế trong hình và đọc 33 °C. Số này chưa đúng. Vân nhầm ở đâu?',
          'Van looks straight at the thermometer in the picture and reads 33 °C. This is not right. What was the mistake?',
          [
            o('Đếm thiếu một khoảng nhỏ', 'Counted one space too few', 'Từ số 30 tới mức chất lỏng có đúng 3 khoảng, Vân đếm đủ. Con xem mỗi khoảng ứng với mấy độ.', 'There are exactly 3 spaces from 30 to the liquid, and Van counted them all. How many degrees is each space?'),
            o('Tính mỗi khoảng là 1 °C', 'Took each space as 1 °C', 'Từ 30 đến 40 chỉ có 5 khoảng.', 'There are only 5 spaces from 30 to 40.', true),
            o('Đếm từ số 40 đi xuống', 'Counted down from 40', 'Nếu đếm từ 40 xuống thì số đọc phải gần 40 hơn. Con thử xem Vân đã cộng 3 vào số nào.', 'Counting down from 40 would give a number nearer 40. Which number did Van add 3 to?'),
            o('Nhìn xiên vào mặt nhiệt kế', 'Looked at the scale at a slant', 'Đề nói Vân nhìn thẳng. Con kiểm tra cách Vân tính các khoảng nhỏ.', 'Van looked straight at it. Check how Van used the small spaces.')
          ],
          'Từ 30 °C đến 40 °C có 5 khoảng, nên mỗi khoảng là 10 : 5 = 2 (°C). Mức chất lỏng qua số 30 thêm 3 khoảng: 30 + 3 × 2 = 36 (°C).',
          'From 30 °C to 40 °C there are 5 spaces, so each is 10 : 5 = 2 (°C). The liquid is 3 spaces above 30: 30 + 3 × 2 = 36 (°C).'),
        q('p6-ms-apply-de1', 'find-error', 'p6-ms-apply', 'p6-measuring',
          'Trước khi đo, tổ của Phú ước lượng bốn độ dài trong lớp. Ước lượng nào không hợp lí?',
          'Before measuring, Phu’s group estimates four lengths in the classroom. Which estimate makes no sense?',
          [
            o('Bàn học cao khoảng 75 cm', 'The desk is about 75 cm high', 'Mặt bàn cao tới khoảng bụng con khi đứng, số này hợp lí. Con xét các vật khác.', 'A desk comes up to about your tummy when you stand, so this fits. Check the others.'),
            o('Quyển vở dày khoảng 5 mm', 'The notebook is about 5 mm thick', '5 mm là nửa xăng-ti-mét, hợp với một quyển vở mỏng. Con xét các vật khác.', '5 mm is half a centimetre, which fits a thin notebook. Check the others.'),
            o('Cửa lớp rộng khoảng 9 cm', 'The door is about 9 cm wide', '9 cm chỉ bằng bề rộng bàn tay, không ai đi qua được.', '9 cm is only as wide as a hand; nobody could walk through.', true),
            o('Lớp học dài khoảng 8 m', 'The classroom is about 8 m long', 'Kê vài dãy bàn thì cần chừng ấy chỗ, số này hợp lí. Con thử so từng số với cơ thể mình.', 'Rows of desks need about that much room, so this fits. Compare each number with your own body.')
          ],
          'Ước lượng là so với thứ quen thuộc. Người đi qua được cửa, nên cửa phải rộng khoảng 90 cm chứ không phải 9 cm.',
          'To estimate, compare with something you know. People walk through the door, so it must be about 90 cm wide, not 9 cm.'),
        q('p6-ms-apply-de2', 'real-world', 'p6-ms-apply', 'p6-measuring',
          'Mẹ đặt cả giỏ cam lên cân, kim chỉ 2,4 kg. Con muốn biết riêng số cam có khối lượng bao nhiêu. Con cần biết thêm điều gì?',
          'A basket of oranges is put on a scale and the needle shows 2.4 kg. You want the mass of the oranges alone. What else do you need to know?',
          [
            o('Khối lượng của giỏ không', 'The mass of the empty basket', 'Lấy số của cả giỏ cam trừ đi phần này.', 'Subtract it from the mass of the full basket.', true),
            o('Số quả cam ở trong giỏ', 'The number of oranges', 'Số quả giúp tìm khối lượng một quả, nhưng phải có khối lượng cam trước đã. Con nghĩ xem 2,4 kg gồm những gì.', 'That helps you find the mass of one orange, but you need the total for the oranges first. What does 2.4 kg include?'),
            o('Giới hạn đo của cái cân', 'The range of the scale', 'Kim chỉ được 2,4 kg nghĩa là cân đã đủ lớn. Con nghĩ xem trên cân đang có những gì.', 'The needle shows 2.4 kg, so the scale is big enough. What is sitting on the scale?'),
            o('Chiều cao của cái giỏ', 'The height of the basket', 'Chiều cao đo bằng thước, không cho biết khối lượng. Con tìm một số đo bằng cân.', 'Height is measured with a ruler and does not tell you mass. Look for something measured with a scale.')
          ],
          '2,4 kg là khối lượng của cam và giỏ. Phải cân thêm giỏ không rồi trừ đi thì mới biết khối lượng cam.',
          '2.4 kg is the oranges and the basket together. Weigh the empty basket too and subtract it to find the mass of the oranges.'),
        q('p6-tm-convert-de1', 'compute', 'p6-tm-convert', 'p6-time',
          'Một bộ phim dài 2,4 giờ. Bộ phim dài bao nhiêu giờ và bao nhiêu phút?',
          'A film is 2.4 hours long. How many hours and minutes is that?',
          [
            o('2 giờ 40 phút', '2 hours 40 minutes', 'Cách này coi một giờ có 100 phút. Con lấy phần sau dấu phẩy nhân với số phút của một giờ.', 'This treats an hour as 100 minutes. Multiply the decimal part by the minutes in an hour.'),
            o('2 giờ 24 phút', '2 hours 24 minutes', '0,4 × 60 = 24 (phút).', '0.4 × 60 = 24 (minutes).', true),
            o('2 giờ 4 phút', '2 hours 4 minutes', 'Số 4 sau dấu phẩy là 4 phần mười của một giờ, chưa phải số phút. Con đổi phần ấy ra phút.', 'The 4 means four tenths of an hour, not minutes. Change that part into minutes.'),
            o('2 giờ 15 phút', '2 hours 15 minutes', 'Số này lấy 60 chia cho 4. Con cần lấy 4 phần mười của 60 phút.', 'This divides 60 by 4. You need four tenths of 60 minutes.')
          ],
          '1 giờ = 60 phút nên 0,4 giờ = 0,4 × 60 = 24 (phút). Vậy 2,4 giờ = 2 giờ 24 phút.',
          '1 hour = 60 minutes, so 0.4 hour = 0.4 × 60 = 24 (minutes). So 2.4 hours = 2 hours 24 minutes.'),
        q('p6-tm-convert-de2', 'compute', 'p6-tm-convert', 'p6-time',
          'Bốn bạn thi xếp hình. Bảng ghi thời gian của từng bạn (giả sử). Bạn nào xếp xong nhanh nhất?',
          'Four children race to finish a puzzle. The table shows their times (made-up numbers). Who was the fastest?',
          [
            o('An', 'An', 'Con đổi thời gian của An ra giây, rồi đổi cả ba bạn kia trước khi so.', 'Change An’s time into seconds, then do the same for the other three before comparing.'),
            o('Bo', 'Bo', '100 giây lâu hơn 1 phút khá nhiều. Con đổi cả bốn số ra cùng một đơn vị.', '100 seconds is well over a minute. Change all four times to the same unit.'),
            o('Chi', 'Chi', '1,6 phút không phải là 1 phút 6 giây. Con nhân 1,6 với 60 rồi so lại.', '1.6 minutes is not 1 minute 6 seconds. Multiply 1.6 by 60 and compare again.'),
            o('Du', 'Du', '1,5 × 60 = 90 (giây), ít nhất trong bốn số.', '1.5 × 60 = 90 (seconds), the smallest of the four.', true)
          ],
          'Đổi hết ra giây: An 60 + 35 = 95; Bo 100; Chi 1,6 × 60 = 96; Du 1,5 × 60 = 90. Thời gian ngắn nhất là nhanh nhất.',
          'In seconds: An 60 + 35 = 95; Bo 100; Chi 1.6 × 60 = 96; Du 1.5 × 60 = 90. The shortest time is the fastest.'),
        q('p6-tm-measure-de1', 'compute', 'p6-tm-measure', 'p6-time',
          'Đồng hồ bấm giây cơ dừng lại như hình. Thời gian đo được là bao nhiêu giây?',
          'The mechanical stopwatch stops as shown. How many seconds does it show?',
          [
            o('244 giây', '244 seconds', 'Cách này tính mỗi phút là 100 giây. Con nhớ xem một phút có bao nhiêu giây.', 'This counts a minute as 100 seconds. How many seconds are in a minute?'),
            o('224 giây', '224 seconds', 'Cách này đọc kim phút thành 3. Con xem kim đã tới vạch thứ ba chưa.', 'This reads the minute hand as 3. Has it reached the third mark yet?'),
            o('164 giây', '164 seconds', '2 × 60 + 44 = 164 (giây).', '2 × 60 + 44 = 164 (seconds).', true),
            o('46 giây', '46 seconds', 'Cách này cộng luôn số phút với số giây. Con đổi phần phút ra giây trước.', 'This adds minutes to seconds. Change the minutes into seconds first.')
          ],
          'Kim phút đã qua vạch thứ hai, chưa tới vạch thứ ba, nên được 2 phút. Kim giây qua số 40 thêm 4 vạch là 44. Tổng là 2 × 60 + 44 = 164 (giây).',
          'The minute hand is past the second mark but not at the third, so it shows 2 minutes. The seconds hand is 4 marks past 40, so it shows 44. In all, 2 × 60 + 44 = 164 (seconds).'),
        q('p6-tm-measure-de2', 'what-if', 'p6-tm-measure', 'p6-time',
          'Bạn chạy đã xuất phát được 0,6 giây thì Kiên mới bấm Start. Lúc bạn về đích, Kiên bấm Stop đúng lúc, đồng hồ hiện 11,3 giây. Bạn ấy chạy thật sự hết bao lâu?',
          'The runner had been going for 0.6 seconds when Kien pressed Start. Kien pressed Stop at the right moment, and the watch showed 11.3 seconds. How long did the run really take?',
          [
            o('11,9 giây', '11.9 seconds', 'Đồng hồ bỏ sót 0,6 giây lúc đầu.', 'The watch missed the first 0.6 seconds.', true),
            o('10,7 giây', '10.7 seconds', 'Cách này trừ bớt 0,6 giây. Con nghĩ xem lúc Kiên chưa bấm thì bạn ấy đang chạy hay đứng.', 'This takes away 0.6 seconds. Before Kien pressed Start, was the runner running or standing?'),
            o('11,3 giây', '11.3 seconds', 'Đồng hồ chỉ tính từ lúc bấm Start. Con xem quãng chạy trước đó đã được tính chưa.', 'The watch only counts from Start. Was the running before that counted?'),
            o('Không tính được', 'Cannot be found', 'Đề đã cho biết bấm chậm bao nhiêu, nên vẫn sửa được số đo. Con nghĩ xem phải thêm hay bớt.', 'You know how late the start was, so the reading can be corrected. Should you add or take away?')
          ],
          'Bấm Start chậm thì đồng hồ chạy thiếu 0,6 giây. Thời gian thật là 11,3 + 0,6 = 11,9 (giây).',
          'Pressing Start late makes the watch miss 0.6 seconds. The real time is 11.3 + 0.6 = 11.9 (seconds).')
      ]
    },
    {
      id: 'vatly6-luc-lo-xo-ma-sat',
      title: { vi: 'Vật lí 6 · Lực, lò xo, trọng lượng và ma sát', en: 'Physics 6 · Forces, springs, weight and friction' },
      goal: GOAL,
      reviews: ['p6-spring', 'p6-weight-gravity', 'p6-friction-drag'],
      levels: [
        lv('p6-sp-force', 'Tác dụng của lực', 'What forces do'),
        lv('p6-sp-scale', 'Mũi tên lực và độ dãn lò xo', 'Force arrows and spring stretch'),
        lv('p6-sp-apply', 'Dùng lò xo làm cân', 'Using a spring as a scale'),
        lv('p6-wg-concepts', 'Khối lượng, trọng lượng, lực hấp dẫn', 'Mass, weight and gravity'),
        lv('p6-wg-compute', 'Tính trọng lượng', 'Working out weight'),
        lv('p6-fd-friction', 'Lực ma sát', 'Friction'),
        lv('p6-fd-drag', 'Lực cản của nước và không khí', 'Water and air resistance')
      ],
      questions: [
        q('p6-sp-force-de1', 'find-error', 'p6-sp-force', 'p6-spring',
          'Nam châm nằm trong hộp giấy kín. Đưa hộp lại gần, chiếc kẹp sắt nhảy tới rồi dính vào hộp. Lan nói: “Kẹp chạm vào hộp nên lực kéo kẹp tới là lực tiếp xúc.” Điều nào cho thấy Lan nhầm?',
          'A magnet is inside a closed paper box. When the box comes near, a steel paper clip jumps to it and sticks. Lan says, “The clip touches the box, so the force that pulled it was a contact force.” What shows that Lan is wrong?',
          [
            o('Hộp giấy tự hút được kẹp sắt', 'Paper boxes attract steel clips', 'Hộp giấy rỗng không hút được kẹp. Con tìm xem vật nào bên trong gây ra lực.', 'An empty paper box does not attract a clip. Which thing inside makes the force?'),
            o('Kẹp nhảy tới khi còn cách hộp', 'The clip jumped before touching it', 'Chưa chạm mà đã bị kéo là lực không tiếp xúc.', 'Being pulled before touching means a non-contact force.', true),
            o('Kẹp nằm yên khi đã dính hộp', 'The clip stayed still on the box', 'Điều này đúng nhưng nói về lúc sau. Con xét lúc kẹp mới bắt đầu nhảy.', 'True, but that is what happened later. Think about the moment the clip started to jump.'),
            o('Kẹp sắt nhẹ hơn hộp nam châm', 'The clip is lighter than the box', 'Nặng hay nhẹ không cho biết lực có cần chạm hay không. Con xem khoảng cách lúc đầu.', 'Being light or heavy does not tell you whether a force needs contact. Look at the gap at the start.')
          ],
          'Muốn biết loại lực, con xem lúc lực bắt đầu tác dụng hai vật đã chạm nhau chưa. Nam châm hút kẹp từ xa nên đó là lực không tiếp xúc.',
          'To tell the type of force, check whether the objects were touching when the force began. The magnet pulled the clip from a distance, so it is a non-contact force.'),
        q('p6-sp-force-de2', 'explain', 'p6-sp-force', 'p6-spring',
          'Một viên bi lăn từ trái sang phải. Cứ mỗi giây, hình ghi lại một chỗ của viên bi. Lực tác dụng lên viên bi đã làm gì?',
          'A marble rolls from left to right. The picture marks its position once every second. What did the force on the marble do?',
          [
            o('Làm viên bi đổi hướng', 'It turned the marble', 'Năm chỗ của viên bi nằm trên một đường thẳng. Con so khoảng cách giữa các chỗ liền nhau.', 'The five positions are on one straight line. Compare the gaps between them.'),
            o('Làm viên bi nhanh lên', 'It sped the marble up', 'Nếu nhanh lên thì mỗi giây viên bi đi được đoạn dài hơn. Con nhìn các đoạn về cuối.', 'If it sped up, it would go farther each second. Look at the gaps near the end.'),
            o('Làm viên bi méo đi', 'It squashed the marble', 'Viên bi ở cả năm chỗ vẫn tròn như nhau. Con xem điều gì thay đổi từ đầu tới cuối.', 'The marble is equally round in all five places. What changes from start to end?'),
            o('Làm viên bi chậm lại', 'It slowed the marble', 'Mỗi giây viên bi đi được đoạn ngắn hơn trước.', 'Each second the marble covers a shorter gap than before.', true)
          ],
          'Các chỗ ghi cách nhau cùng một giây mà càng lúc càng sát, nên viên bi đi chậm dần. Lực đã làm thay đổi tốc độ, không đổi hướng.',
          'The marks are one second apart but get closer, so the marble is slowing down. The force changed its speed, not its direction.'),
        q('p6-sp-scale-de1', 'connect', 'p6-sp-scale', 'p6-spring',
          'Tay kéo ngăn tủ một lực 15 N theo phương nằm ngang, chiều từ phải sang trái. Theo tỉ xích trong hình, mũi tên nào vẽ đúng lực ấy?',
          'A hand pulls a drawer with a level force of 15 N, from right to left. Using the scale in the picture, which arrow shows this force correctly?',
          [
            o('Mũi tên 1', 'Arrow 1', 'Độ dài và phương đều đúng. Con xem đầu nhọn chỉ về phía nào.', 'The length and the line are right. Check which way the tip points.'),
            o('Mũi tên 2', 'Arrow 2', 'Nằm ngang, chỉ sang trái, dài 3 ô.', 'It is level, points left and is 3 squares long.', true),
            o('Mũi tên 3', 'Arrow 3', 'Phương và chiều đều đúng. Con lấy số ô nhân với 5 N rồi so với 15 N.', 'The line and the direction are right. Multiply the squares by 5 N and compare with 15 N.'),
            o('Mũi tên 4', 'Arrow 4', 'Độ dài đúng, nhưng mũi tên này thẳng đứng. Con đọc lại phương của lực trong đề.', 'The length is right, but this arrow is upright. Read again how the force lies.')
          ],
          '1 ô ứng với 5 N nên lực 15 N dài 15 : 5 = 3 (ô). Mũi tên phải nằm ngang và đầu nhọn chỉ sang trái.',
          '1 square is 5 N, so 15 N is 15 : 5 = 3 (squares) long. The arrow must be level with its tip pointing left.'),
        q('p6-sp-scale-de2', 'compute', 'p6-sp-scale', 'p6-spring',
          'Hình vẽ cùng một lò xo ở hai lần treo, vẫn trong giới hạn đàn hồi (số giả sử). Lúc chưa treo gì, lò xo dài bao nhiêu?',
          'The picture shows the same spring used twice, still within its elastic limit (made-up numbers). How long is the spring with nothing on it?',
          [
            o('12 cm', '12 cm', 'Mỗi 100 g làm lò xo dãn 3 cm, bớt đi một lần dãn là ra.', 'Each 100 g stretches it 3 cm, so take away one stretch.', true),
            o('3 cm', '3 cm', 'Đây là phần dài thêm khi treo thêm 100 g. Con dùng số này để tìm chiều dài ban đầu.', 'This is the extra length for one more 100 g. Use it to find the starting length.'),
            o('7,5 cm', '7.5 cm', 'Cách này chia đôi chiều dài 15 cm. Chỉ độ dãn mới tỉ lệ với khối lượng, chiều dài thì không.', 'This halves the 15 cm length. Only the stretch goes with the mass, not the whole length.'),
            o('9 cm', '9 cm', 'Cách này chia đôi 18 cm. Con so hai lần treo để tìm mỗi 100 g làm lò xo dãn bao nhiêu.', 'This halves 18 cm. Compare the two pictures to see how much each 100 g stretches the spring.')
          ],
          'Thêm 100 g thì lò xo dài thêm 18 − 15 = 3 (cm). Vậy lần treo 100 g đã dãn 3 cm, chiều dài ban đầu là 15 − 3 = 12 (cm).',
          'Another 100 g adds 18 − 15 = 3 (cm). So the first 100 g also stretched it 3 cm, and the starting length is 15 − 3 = 12 (cm).'),
        q('p6-sp-apply-de1', 'connect', 'p6-sp-apply', 'p6-spring',
          'Treo vật 100 g, lò xo X dãn 1 cm, lò xo Y dãn 4 cm (giả sử). Con muốn làm chiếc cân để phân biệt hai viên phấn có khối lượng gần bằng nhau. Nên dùng lò xo nào?',
          'With 100 g, spring X stretches 1 cm and spring Y stretches 4 cm (made-up numbers). You want a scale that can tell apart two pieces of chalk of nearly equal mass. Which spring should you use?',
          [
            o('Lò xo X, vì dãn ít nên khó hỏng', 'X, because it stretches little and lasts', 'Dãn ít thì hai viên phấn làm kim xê dịch gần như nhau. Con nghĩ xem lò xo nào cho thấy rõ sự khác nhau.', 'With little stretch, both pieces move the pointer almost the same. Which spring shows the difference clearly?'),
            o('Lò xo X, vì ngắn thì đo kĩ hơn', 'X, because a short one is more precise', 'Đề không nói lò xo nào ngắn. Con so độ dãn của hai lò xo khi treo cùng một vật.', 'Nothing says which spring is short. Compare how much each stretches with the same load.'),
            o('Lò xo Y, vì dãn nhiều nên dễ đọc', 'Y, because it stretches more', 'Vật nhẹ cũng làm lò xo này dãn đủ để thấy.', 'Even a light object stretches this spring enough to see.', true),
            o('Cả hai như nhau, vì cùng treo 100 g', 'Either one, as both held 100 g', 'Cùng treo 100 g mà hai độ dãn khác nhau. Con xem điều đó có giúp đọc dễ hơn không.', 'With the same 100 g, the stretches differ. Would that difference make reading easier?')
          ],
          'Với cùng một vật, lò xo Y dãn gấp 4 lần lò xo X. Hai viên phấn chỉ hơn nhau chút ít nên cần lò xo dãn nhiều mới thấy rõ.',
          'With the same load, Y stretches 4 times as much as X. The two pieces of chalk differ only a little, so you need the spring that stretches more.'),
        q('p6-sp-apply-de2', 'what-if', 'p6-sp-apply', 'p6-spring',
          'Chiếc cân lò xo tự làm lúc trống dài 14 cm. Sau lần treo túi cát quá nặng, cân trống lại dài 15,5 cm (giả sử). Nếu cứ đọc theo các vạch đã kẻ từ trước thì số đọc thế nào?',
          'A home-made spring scale was 14 cm long when empty. After a very heavy sandbag, the empty scale is 15.5 cm long (made-up numbers). If you keep using the old marks, what happens to the readings?',
          [
            o('Vẫn đúng, vì các vạch không hề đổi chỗ', 'Still right, as the marks have not moved', 'Vạch thì đứng yên, nhưng đầu lò xo lúc trống đã ở chỗ khác. Con xem kim chỉ vào đâu khi chưa treo gì.', 'The marks stayed, but the end of the empty spring has moved. Where does it point with nothing on it?'),
            o('Vẫn đúng, vì lò xo luôn dãn đều', 'Still right, as springs stretch evenly', 'Lò xo chỉ dãn đều khi chưa quá giới hạn đàn hồi. Con xem lại chiều dài lúc trống trước và sau.', 'A spring stretches evenly only within its elastic limit. Compare its empty length before and after.'),
            o('Nhỏ hơn thật, vì lò xo đã hỏng', 'Too small, as the spring is damaged', 'Lò xo hỏng thì đúng. Con xem đầu lò xo lúc trống đã xuống thấp hơn hay lên cao hơn vạch 0.', 'It is damaged, yes. But is the empty spring now below or above the zero mark?'),
            o('Lớn hơn thật, vì lò xo đã dài sẵn', 'Too big, as it is already longer', 'Lúc trống, đầu lò xo đã xuống quá vạch 0.', 'Even when empty, its end is already past the zero mark.', true)
          ],
          'Treo quá nặng làm lò xo không co về như cũ. Lúc trống nó đã dài thêm 1,5 cm nên mọi số đọc đều dư ra. Phải thay lò xo và kẻ lại vạch.',
          'Too heavy a load kept the spring from going back. Empty, it is already 1.5 cm longer, so every reading is too big. Change the spring and draw new marks.'),
        q('p6-wg-concepts-de1', 'what-if', 'p6-wg-concepts', 'p6-weight-gravity',
          'Nhà du hành mang một hòn đá từ Mặt Trăng về Trái Đất, không làm sứt mẻ chút nào. Khối lượng và trọng lượng của hòn đá thay đổi thế nào?',
          'An astronaut brings a rock from the Moon to the Earth without chipping it. What happens to its mass and its weight?',
          [
            o('Cả hai đều tăng', 'Both of them go up', 'Hòn đá không có thêm chất nào. Con nhớ xem khối lượng là số đo của cái gì.', 'Nothing was added to the rock. What does mass measure?'),
            o('Chỉ trọng lượng tăng', 'Only its weight goes up', 'Trái Đất hút mạnh hơn, còn lượng chất vẫn vậy.', 'The Earth pulls harder, but the amount of matter is the same.', true),
            o('Chỉ khối lượng tăng', 'Only its mass goes up', 'Cách này đổi chỗ hai từ. Con tìm xem từ nào nói về lực hút, từ nào nói về lượng chất.', 'This swaps the two words. Which one is about the pull, and which is about the amount of matter?'),
            o('Cả hai giữ nguyên', 'Both stay the same', 'Hòn đá không đổi, nhưng nơi hút nó đã đổi. Con so lực hút của Mặt Trăng và Trái Đất.', 'The rock is the same, but the place pulling it is not. Compare the pull of the Moon and the Earth.')
          ],
          'Khối lượng là lượng chất nên mang đi đâu cũng vậy. Trọng lượng là độ lớn lực hút, mà Trái Đất hút mạnh hơn Mặt Trăng nên trọng lượng tăng.',
          'Mass is the amount of matter, so it stays the same everywhere. Weight is the size of the pull, and the Earth pulls harder than the Moon, so the weight goes up.'),
        q('p6-wg-concepts-de2', 'explain', 'p6-wg-concepts', 'p6-weight-gravity',
          'Quả bóng vừa rời tay và đang bay lên theo đường nét đứt. Mũi tên nào chỉ đúng hướng lực hút của Trái Đất lên quả bóng?',
          'A ball has just left the hand and is flying up along the dashed line. Which arrow shows the direction of the Earth’s pull on the ball?',
          [
            o('Mũi tên 1', 'Arrow 1', 'Mũi tên này chỉ hướng bóng đang bay. Con nghĩ xem Trái Đất kéo mọi vật về phía nào.', 'This arrow shows where the ball is flying. Which way does the Earth pull everything?'),
            o('Mũi tên 2', 'Arrow 2', 'Bóng đang đi lên, nhưng lực hút không đẩy bóng lên. Con nghĩ xem vì sao bóng bay chậm dần.', 'The ball is going up, but gravity does not push it up. Why does the ball slow down?'),
            o('Mũi tên 3', 'Arrow 3', 'Lực hút của Trái Đất luôn thẳng đứng, từ trên xuống.', 'The Earth’s pull is always straight down.', true),
            o('Mũi tên 4', 'Arrow 4', 'Mũi tên này nằm ngang. Con nhớ lại phương của sợi dây treo đèn trên trần nhà.', 'This arrow is level. Remember how the cord of a ceiling lamp hangs.')
          ],
          'Dù vật đang bay lên, bay ngang hay rơi, Trái Đất vẫn hút vật theo phương thẳng đứng, chiều từ trên xuống.',
          'Whether an object is going up, flying level or falling, the Earth pulls it straight down.'),
        q('p6-wg-compute-de1', 'compute', 'p6-wg-compute', 'p6-weight-gravity',
          'Lấy trọng lượng bằng 10 lần số kilôgam. Lực kế đang chỉ 6 N. Món nào có thể đang treo ở móc lực kế?',
          'Take the weight as 10 times the number of kilograms. A spring scale shows 6 N. Which item could be hanging on it?',
          [
            o('Túi đường 600 g', 'A 600 g bag of sugar', '600 g = 0,6 kg, mà 0,6 × 10 = 6 (N).', '600 g = 0.6 kg, and 0.6 × 10 = 6 (N).', true),
            o('Túi gạo 6 kg', 'A 6 kg bag of rice', 'Cách này lấy số niutơn làm số kilôgam. Con nhân 6 kg với 10 xem được bao nhiêu niutơn.', 'This uses the newtons as kilograms. Multiply 6 kg by 10 and see how many newtons you get.'),
            o('Hộp kẹo 60 g', 'A 60 g box of sweets', 'Con đổi 60 g ra kilôgam rồi nhân với 10. Kết quả chưa tới 1 N.', 'Change 60 g to kilograms and multiply by 10. You get less than 1 N.'),
            o('Bút chì 6 g', 'A 6 g pencil', 'Cách này lấy số niutơn làm số gam. Con đổi từ niutơn ra kilôgam trước.', 'This uses the newtons as grams. Change newtons into kilograms first.')
          ],
          'Số kilôgam = 6 : 10 = 0,6 (kg), tức là 600 g.',
          'The number of kilograms is 6 : 10 = 0.6 (kg), which is 600 g.'),
        q('p6-wg-compute-de2', 'compute', 'p6-wg-compute', 'p6-weight-gravity',
          'Trên Mặt Trăng, mỗi kilôgam bị hút một lực khoảng 1,6 N. Nhà du hành mang theo lực kế có GHĐ 5 N. Trong bốn vật dưới đây, vật nặng nhất treo được mà không quá GHĐ là vật nào?',
          'On the Moon, each kilogram is pulled with about 1.6 N. An astronaut has a spring scale with a range of 5 N. Which is the heaviest of these objects that can hang on it without going over the range?',
          [
            o('Vật 0,5 kg', 'The 0.5 kg object', 'Số này hợp khi đo trên Trái Đất. Con dùng lực hút lên mỗi kilôgam ở Mặt Trăng.', 'That would be the answer on the Earth. Use the pull on each kilogram on the Moon.'),
            o('Vật 2 kg', 'The 2 kg object', 'Vật này treo được. Con thử vật nặng hơn một chút xem có còn dưới 5 N không.', 'This one is fine. Try a slightly heavier one and see if it is still under 5 N.'),
            o('Vật 3 kg', 'The 3 kg object', '3 × 1,6 = 4,8 (N), còn dưới 5 N.', '3 × 1.6 = 4.8 (N), still under 5 N.', true),
            o('Vật 4 kg', 'The 4 kg object', 'Con nhân 4 với 1,6 rồi so với 5 N. Quá GHĐ thì lò xo có thể hỏng.', 'Multiply 4 by 1.6 and compare with 5 N. Over the range, the spring may be damaged.')
          ],
          'Nhân số kilôgam với 1,6: 0,5 kg là 0,8 N; 2 kg là 3,2 N; 3 kg là 4,8 N; 4 kg là 6,4 N. Vật 3 kg là vật nặng nhất còn dưới 5 N.',
          'Multiply the kilograms by 1.6: 0.5 kg gives 0.8 N; 2 kg gives 3.2 N; 3 kg gives 4.8 N; 4 kg gives 6.4 N. The 3 kg object is the heaviest one under 5 N.'),
        q('p6-fd-friction-de1', 'explain', 'p6-fd-friction', 'p6-friction-drag',
          'Hoàng kéo hộp gỗ trên bàn ba lần, mỗi lần mạnh hơn (số giả sử). Lần nào giữa hộp và bàn có lực ma sát trượt?',
          'Hoang pulls a wooden box on a table three times, harder each time (made-up numbers). In which try is there sliding friction between the box and the table?',
          [
            o('Cả ba lần', 'All three tries', 'Lần nào cũng có ma sát, nhưng không phải lần nào hộp cũng trượt. Con xem cột cuối của bảng.', 'There is friction every time, but the box does not slide every time. Look at the last column.'),
            o('Lần 1 và lần 2', 'Tries 1 and 2', 'Hai lần này hộp còn đứng yên. Con nhớ tên loại ma sát giữ cho vật chưa trượt.', 'The box stays still in these two. What is the friction called when an object has not slid yet?'),
            o('Không lần nào', 'None of the tries', 'Hộp vẫn chạm mặt bàn khi chuyển động. Con tìm lần nào hộp đang trượt.', 'The box still touches the table as it moves. In which try is it sliding?'),
            o('Chỉ lần 3', 'Only try 3', 'Chỉ lần này hộp mới trượt trên mặt bàn.', 'Only here does the box slide on the table.', true)
          ],
          'Hộp đứng yên dù bị kéo là nhờ lực ma sát nghỉ. Khi hộp trượt thì có lực ma sát trượt kéo ngược lại.',
          'When the box stays still while pulled, static friction holds it. When it slides, sliding friction pulls back on it.'),
        q('p6-fd-friction-de2', 'real-world', 'p6-fd-friction', 'p6-friction-drag',
          'Tay ướt, con vặn mãi mà nắp lọ mứt cứ trơn tuột. Cách nào giúp con vặn được nắp?',
          'Your hands are wet and the lid of the jam jar keeps slipping. What will help you turn the lid?',
          [
            o('Thoa xà phòng lên nắp lọ', 'Rub some soap on the lid', 'Xà phòng làm chỗ tay chạm nắp trơn thêm. Con tìm cách làm chỗ ấy bám hơn.', 'Soap makes the lid even more slippery. Find a way to get a better grip.'),
            o('Lau khô rồi lót khăn nhám', 'Dry it and use a rough cloth', 'Mặt khô và nhám làm tăng ma sát giữa tay và nắp.', 'A dry, rough surface gives more friction between hand and lid.', true),
            o('Bôi dầu ăn quanh nắp lọ', 'Put cooking oil round the lid', 'Dầu dùng khi cần giảm ma sát, như ở bản lề cửa. Ở đây con cần nhiều hay ít ma sát?', 'Oil is for less friction, as on door hinges. Do you need more or less friction here?'),
            o('Nhúng nắp lọ vào nước lạnh', 'Dip the lid in cold water', 'Nước làm tay và nắp dễ trượt lên nhau hơn. Con nhớ lại nền gạch khô và nền gạch ướt.', 'Water makes hand and lid slide more easily. Remember dry tiles and wet tiles.')
          ],
          'Vặn nắp cần ma sát giữa tay và nắp. Nước, dầu, xà phòng đều làm giảm ma sát, còn mặt khô và nhám làm tăng ma sát.',
          'Turning a lid needs friction between hand and lid. Water, oil and soap all lower it, while a dry, rough surface raises it.'),
        q('p6-fd-drag-de1', 'predict', 'p6-fd-drag', 'p6-friction-drag',
          'Thả cùng lúc hai gói hàng trong hình từ cùng một độ cao, trời lặng gió. Hai chiếc dù nặng như nhau. Gói nào chạm đất sau?',
          'The two packs in the picture are dropped together from the same height on a calm day. The parachutes have the same mass. Which pack lands later?',
          [
            o('Gói 1, vì dù rộng bị cản mạnh hơn', 'Pack 1: a wide parachute has more drag', 'Mặt cản lớn hơn thì lực cản của không khí mạnh hơn.', 'A larger surface meets more air resistance.', true),
            o('Gói 2, vì dù hẹp nên rơi chậm hơn', 'Pack 2: a narrow parachute falls slower', 'Dù hẹp đón ít không khí hơn. Con nghĩ xem như vậy bị cản nhiều hơn hay ít hơn.', 'A narrow parachute meets less air. Does that mean more drag or less?'),
            o('Hai gói cùng lúc, vì nặng như nhau', 'Both together: they have the same mass', 'Khối lượng thì như nhau, nhưng không khí còn cản chúng lại. Con so hai chiếc dù.', 'Their masses are equal, but the air also holds them back. Compare the two parachutes.'),
            o('Hai gói cùng lúc, vì trời lặng gió', 'Both together: there is no wind', 'Không có gió thì không khí vẫn ở đó và vẫn cản. Con so bề rộng hai chiếc dù.', 'Even with no wind, the air is there and still resists. Compare the widths of the parachutes.')
          ],
          'Hai gói chỉ khác nhau ở bề rộng của dù. Dù rộng hơn thì lực cản mạnh hơn nên gói 1 rơi chậm hơn và chạm đất sau.',
          'The packs differ only in the width of the parachute. The wider one has more drag, so pack 1 falls more slowly and lands later.'),
        q('p6-fd-drag-de2', 'connect', 'p6-fd-drag', 'p6-friction-drag',
          'Tổ của Trí kéo các khối gỗ trong nước và ghi lại như bảng. Muốn biết riêng hình dạng mũi có làm lực cản khác đi không, nên so hai lần kéo nào?',
          'Tri’s group pulls wooden blocks through water and fills in the table. To see whether the shape of the front alone changes the drag, which two tries should they compare?',
          [
            o('Lần 2 và lần 3', 'Tries 2 and 3', 'Hai lần này có mũi giống nhau. Con tìm hai lần có mũi khác nhau.', 'These two have the same front. Find two with different fronts.'),
            o('Lần 3 và lần 4', 'Tries 3 and 4', 'Mũi khác nhau thật, nhưng tốc độ cũng khác. Con tìm hai lần chỉ khác nhau một điều.', 'The fronts differ, but so does the speed. Find two that differ in only one thing.'),
            o('Lần 1 và lần 4', 'Tries 1 and 4', 'Hai lần này mũi đều nhọn, còn bề rộng và tốc độ lại khác. Con đọc lại cột ghi hình mũi.', 'Both fronts are pointed, while width and speed differ. Read the front column again.'),
            o('Lần 1 và lần 2', 'Tries 1 and 2', 'Chỉ hình mũi khác nhau, bề rộng và tốc độ như nhau.', 'Only the front differs; width and speed are the same.', true)
          ],
          'Lực cản tuỳ vào hình dạng, bề rộng và tốc độ. Muốn biết riêng một điều thì chỉ để điều ấy khác nhau, còn lại giữ như nhau.',
          'Drag depends on shape, width and speed. To test one of them, change only that one and keep the rest the same.')
      ]
    },
    {
      id: 'vatly6-nang-luong',
      title: { vi: 'Vật lí 6 · Năng lượng', en: 'Physics 6 · Energy' },
      goal: GOAL,
      reviews: ['p6-energy-forms', 'p6-energy-saving'],
      levels: [
        lv('p6-ef-transfer', 'Sự truyền năng lượng', 'Energy transfer'),
        lv('p6-ef-forms', 'Các dạng năng lượng', 'Forms of energy'),
        lv('p6-es-convert', 'Chuyển hoá và hao phí', 'Conversion and waste'),
        lv('p6-es-renew', 'Nguồn tái tạo và tiết kiệm', 'Renewable sources and saving')
      ],
      questions: [
        q('p6-ef-transfer-de1', 'explain', 'p6-ef-transfer', 'p6-energy-forms',
          'Con thả viên đá lạnh vào cốc nước. Đá tan dần, nước lạnh đi. Năng lượng đã truyền thế nào?',
          'You drop an ice cube into a glass of water. The ice melts and the water gets colder. How was the energy transferred?',
          [
            o('Từ đá sang nước, nhờ truyền nhiệt', 'From ice to water, by heat transfer', 'Nước lạnh đi không phải vì nhận “cái lạnh”. Con xem vật nào nóng hơn lúc đầu.', 'The water did not cool by receiving “coldness”. Which one was warmer at first?'),
            o('Từ nước sang đá, nhờ truyền nhiệt', 'From water to ice, by heat transfer', 'Vật nóng hơn truyền năng lượng cho vật lạnh hơn.', 'The warmer object gives energy to the colder one.', true),
            o('Từ nước sang đá, nhờ tác dụng lực', 'From water to ice, by a force', 'Chiều truyền thì hợp lí. Nhưng đá tan ra có phải vì bị đẩy hay kéo không?', 'The direction makes sense. But does ice melt because it is pushed or pulled?'),
            o('Không truyền gì, vì đá rất lạnh', 'None moved, as the ice is very cold', 'Nếu không nhận năng lượng thì viên đá đâu có tan. Con xem lại vật nào lạnh đi.', 'Without receiving energy, the ice would not melt. Which one cooled down?')
          ],
          'Nước nóng hơn đá nên truyền năng lượng sang đá khi chạm nhau. Nước mất bớt năng lượng thì lạnh đi, đá nhận năng lượng thì tan ra.',
          'Water is warmer than ice, so it gives energy to the ice when they touch. The water loses energy and cools; the ice gains energy and melts.'),
        q('p6-ef-transfer-de2', 'compute', 'p6-ef-transfer', 'p6-energy-forms',
          'Một viên pin còn 1,2 kJ năng lượng. Chiếc đèn nhỏ lấy từ pin 2 J mỗi giây (giả sử). Đèn sáng được bao nhiêu giây thì pin hết?',
          'A battery has 1.2 kJ of energy left. A small lamp takes 2 J from it each second (made-up numbers). How many seconds can the lamp shine before the battery is empty?',
          [
            o('2 400 giây', '2 400 seconds', 'Cách này nhân với 2. Con nghĩ xem mỗi giây lấy bớt 2 J thì phải nhân hay chia.', 'This multiplies by 2. If 2 J are taken each second, should you multiply or divide?'),
            o('60 giây', '60 seconds', 'Cách này coi 1 kJ bằng 100 J. Con nhớ lại 1 kJ bằng bao nhiêu jun.', 'This takes 1 kJ as 100 J. How many joules are in 1 kJ?'),
            o('600 giây', '600 seconds', '1 200 : 2 = 600 (giây).', '1 200 : 2 = 600 (seconds).', true),
            o('0,6 giây', '0.6 seconds', 'Cách này chia kilôjun cho jun. Con đổi hai số ra cùng một đơn vị trước.', 'This divides kilojoules by joules. Change both to the same unit first.')
          ],
          '1,2 kJ = 1 200 J. Mỗi giây đèn lấy 2 J nên pin dùng được 1 200 : 2 = 600 (giây), tức là 10 phút.',
          '1.2 kJ = 1 200 J. The lamp takes 2 J each second, so the battery lasts 1 200 : 2 = 600 (seconds), which is 10 minutes.'),
        q('p6-ef-forms-de1', 'connect', 'p6-ef-forms', 'p6-energy-forms',
          'Con đang tìm ví dụ về thế năng hấp dẫn, tức là năng lượng vật có nhờ ở trên cao. Ví dụ nào hợp nhất?',
          'You need an example of gravitational potential energy, the energy an object has because it is high up. Which example fits best?',
          [
            o('Chiếc xe đạp chạy trên đường phẳng', 'A bicycle moving on a flat road', 'Vật đang chuyển động thì có động năng. Con tìm ví dụ nhờ ở trên cao.', 'A moving object has kinetic energy. Look for the one that depends on being high up.'),
            o('Thanh sô-cô-la để trên bàn ăn', 'A chocolate bar on a dinner table', 'Người ta nhớ tới sô-cô-la vì nó có hoá năng. Con tìm vật ở rất cao so với bên dưới.', 'Chocolate is best known for its chemical energy. Look for something very high above what is below it.'),
            o('Dây chun đang bị kéo căng hai đầu', 'A rubber band stretched at both ends', 'Dây chun bị kéo căng thì có thế năng đàn hồi. Con tìm ví dụ nhờ độ cao.', 'A stretched band has elastic potential energy. Look for the one that depends on height.'),
            o('Nước nằm yên trong hồ trên núi', 'Still water in a lake up a mountain', 'Nước ở cao hơn chân núi nhiều nên có thế năng hấp dẫn lớn.', 'The water is far above the foot of the mountain, so it has a lot of this energy.', true)
          ],
          'Vật ở trên cao thì có thế năng hấp dẫn, kể cả khi nằm yên. Nước trên núi chảy xuống có thể làm quay tua-bin.',
          'An object high up has gravitational potential energy, even when still. Water flowing down from a mountain can turn a turbine.'),
        q('p6-ef-forms-de2', 'real-world', 'p6-ef-forms', 'p6-energy-forms',
          'Chú vịt đồ chơi chạy bằng dây cót, tức là một lò xo cuộn chặt. Dây cót lên chặt rồi, nhưng con còn giữ cho vịt đứng yên trên sàn. Năng lượng để vịt chạy đang dự trữ ở dạng nào?',
          'A toy duck runs on clockwork, which is a tightly wound spring. You have wound it up but are still holding the duck on the floor. In what form is the energy for running stored?',
          [
            o('Thế năng đàn hồi', 'Elastic potential energy', 'Lò xo bị cuộn chặt dự trữ năng lượng cho chú vịt.', 'The tightly wound spring stores the energy for the duck.', true),
            o('Thế năng hấp dẫn', 'Gravitational potential energy', 'Chú vịt đang ở ngay trên sàn, không ở trên cao. Con xem bộ phận nào đang bị cuộn chặt.', 'The duck is on the floor, not high up. Which part is tightly wound?'),
            o('Động năng', 'Kinetic energy', 'Chú vịt còn đứng yên nên chưa có dạng này. Con nghĩ xem lúc thả tay, thứ gì sẽ đẩy bánh xe.', 'The duck is still, so it does not have this yet. When you let go, what will push the wheels?'),
            o('Hoá năng', 'Chemical energy', 'Dạng này có ở pin, xăng, thức ăn. Chú vịt không dùng pin, con xem nó chạy nhờ gì.', 'Batteries, petrol and food have this. The duck has no battery. What makes it go?')
          ],
          'Lò xo bị nén, bị kéo hay bị cuộn chặt đều dự trữ thế năng đàn hồi. Thả tay ra, năng lượng ấy chuyển thành động năng của chú vịt.',
          'A squeezed, stretched or tightly wound spring stores elastic potential energy. When you let go, it changes into the kinetic energy of the duck.'),
        q('p6-es-convert-de1', 'explain', 'p6-es-convert', 'p6-energy-saving',
          'Mẹ sấy tóc bằng máy sấy. Máy thổi ra luồng gió nóng và kêu ù ù. Phần năng lượng nào là hao phí?',
          'Mum dries her hair with a hair dryer. It blows hot air and hums loudly. Which part of the energy is wasted?',
          [
            o('Phần làm nóng luồng gió', 'The part that heats the air', 'Ở nhiều máy, nhiệt là hao phí. Nhưng ở đây hơi nóng giúp tóc mau khô, con xét phần khác.', 'In many machines heat is waste. But here the heat helps dry the hair, so check the other parts.'),
            o('Phần làm quay cánh quạt', 'The part that turns the fan', 'Cánh quạt quay mới có gió thổi vào tóc. Con tìm phần không giúp tóc khô.', 'The fan must turn to blow air at the hair. Look for the part that does not help drying.'),
            o('Phần tạo ra tiếng ù ù', 'The part that makes the hum', 'Tiếng ồn không giúp tóc khô.', 'The noise does not help to dry the hair.', true),
            o('Không phần nào cả', 'No part of it at all', 'Lần chuyển hoá năng lượng nào cũng có hao phí. Con hỏi từng phần xem có giúp tóc khô không.', 'Every energy change wastes some. Ask of each part: does it help dry the hair?')
          ],
          'Phần có ích là phần giúp vào việc mình cần. Sấy tóc cần gió và hơi nóng, nên tiếng ồn là phần hao phí.',
          'The useful part is the part that does the job you want. Drying hair needs moving air and heat, so the noise is wasted.'),
        q('p6-es-convert-de2', 'compute', 'p6-es-convert', 'p6-energy-saving',
          'Trong một giây, máy xay nhận 250 J điện năng và chia thành ba phần như hình (số giả sử). Phần năng lượng âm là bao nhiêu?',
          'In one second a blender takes in 250 J of electrical energy, which splits into three parts as shown (made-up numbers). How much is the sound energy?',
          [
            o('90 J', '90 J', 'Cách này mới bớt đi phần làm dao quay. Con xem còn phần nào nữa.', 'This only takes away the blade’s part. What other part is there?'),
            o('25 J', '25 J', '250 − 160 − 65 = 25 (J).', '250 − 160 − 65 = 25 (J).', true),
            o('225 J', '225 J', 'Đây là tổng của hai phần đã biết. Con so với số jun đi vào máy.', 'This is the sum of the two known parts. Compare it with the energy going in.'),
            o('0 J', '0 J', 'Máy đang kêu thì phải có năng lượng âm. Con cộng hai phần đã biết xem đã đủ 250 J chưa.', 'The blender is noisy, so there is sound energy. Do the two known parts add up to 250 J?')
          ],
          'Năng lượng không tự mất đi nên ba phần cộng lại phải đủ 250 J. Phần âm là 250 − 160 − 65 = 25 (J).',
          'Energy does not disappear, so the three parts must add up to 250 J. The sound part is 250 − 160 − 65 = 25 (J).'),
        q('p6-es-renew-de1', 'find-error', 'p6-es-renew', 'p6-energy-saving',
          'Huy nói: “Than đá có sẵn trong thiên nhiên nên là nguồn năng lượng tái tạo.” Điều nào cho thấy Huy nhầm?',
          'Huy says, “Coal is found in nature, so it is a renewable energy source.” What shows that Huy is wrong?',
          [
            o('Than cần hàng triệu năm mới có', 'Coal takes millions of years to form', 'Dùng hết thì thiên nhiên không kịp bù lại.', 'Once it is used up, nature cannot replace it in time.', true),
            o('Than không có trong thiên nhiên', 'Coal is not found in nature', 'Than đá có sẵn trong lòng đất, ý này của Huy đúng. Con xem thiên nhiên bù lại than nhanh hay chậm.', 'Coal does lie underground, so Huy is right about that. Does nature replace it quickly or slowly?'),
            o('Than cháy sinh ra nhiều khói bụi', 'Burning coal makes smoke and dust', 'Củi cháy cũng có khói mà củi vẫn là nguồn tái tạo. Con tìm lí do khác.', 'Burning wood makes smoke too, yet wood is renewable. Look for another reason.'),
            o('Than phải đào từ lòng đất lên', 'Coal must be dug out of the ground', 'Sức nóng trong lòng đất cũng ở sâu mà vẫn là nguồn tái tạo. Con tìm lí do khác.', 'Heat inside the Earth is deep down too, yet it is renewable. Look for another reason.')
          ],
          'Nguồn tái tạo là nguồn được thiên nhiên bổ sung liên tục, như nắng, gió, nước chảy. Than hình thành quá lâu nên dùng mãi sẽ cạn.',
          'A renewable source is one that nature keeps topping up, such as sunshine, wind and flowing water. Coal forms far too slowly, so it will run out.'),
        q('p6-es-renew-de2', 'real-world', 'p6-es-renew', 'p6-energy-saving',
          'Bảng ghi mỗi ngày bốn đồ dùng bật bao nhiêu giờ và cả nhà thật sự cần bao nhiêu giờ. Giả sử mỗi giờ bốn đồ dùng tốn điện như nhau. Tắt đúng lúc đồ nào thì tiết kiệm được nhiều nhất?',
          'The table shows how many hours a day four devices are on and how many hours the family really needs them. Suppose they all use the same electricity per hour. Which one saves the most if it is switched off on time?',
          [
            o('Quạt phòng', 'The room fan', 'Quạt bật lâu nhất, nhưng phần lớn thời gian ấy có người cần. Con lấy số giờ bật trừ số giờ cần.', 'The fan is on the longest, but mostly when it is needed. Subtract the hours needed from the hours on.'),
            o('Đèn sân', 'The yard lamp', '10 − 3 = 7 (giờ) bật thừa, nhiều nhất trong bốn đồ.', '10 − 3 = 7 (hours) are wasted, the most of the four.', true),
            o('Ti vi', 'The TV', 'Ti vi có bật thừa, nhưng con tính số giờ thừa của cả bốn đồ rồi so.', 'The TV is on longer than needed, but work out the wasted hours for all four and compare.'),
            o('Loa', 'The speaker', 'Loa bật mà không ai cần thật. Nhưng con so số giờ thừa của nó với các đồ khác.', 'Nobody needs the speaker, true. But compare its wasted hours with the others.')
          ],
          'Giờ bật thừa: quạt 12 − 10 = 2; đèn sân 10 − 3 = 7; ti vi 6 − 3 = 3; loa 4 − 0 = 4. Đèn sân thừa nhiều giờ nhất.',
          'Wasted hours: fan 12 − 10 = 2; yard lamp 10 − 3 = 7; TV 6 − 3 = 3; speaker 4 − 0 = 4. The yard lamp wastes the most.')
      ]
    },
    {
      id: 'vatly6-mat-trang-trai-dat',
      title: { vi: 'Vật lí 6 · Mặt Trăng và mô hình đúng tỉ lệ', en: 'Physics 6 · The Moon and true-scale models' },
      goal: GOAL,
      reviews: ['p6-moon', 'p6-earth-moon-scale'],
      levels: [
        lv('p6-mn-light', 'Ánh sáng của Mặt Trăng', 'The light of the Moon'),
        lv('p6-mn-phases', 'Các pha của Mặt Trăng', 'Phases of the Moon'),
        lv('p6-mn-apply', 'Mặt Trăng trong đời sống', 'The Moon in daily life'),
        lv('p6-em-ratio', 'Tỉ số kích thước và khoảng cách', 'Size and distance ratios'),
        lv('p6-em-model', 'Kiểm tra mô hình', 'Checking a model')
      ],
      questions: [
        q('p6-mn-light-de1', 'what-if', 'p6-mn-light', 'p6-moon',
          'Tưởng tượng Mặt Trời bỗng ngừng phát sáng. Sau đó, từ Trái Đất ta có còn thấy Mặt Trăng sáng trên trời không?',
          'Imagine the Sun suddenly stopped shining. After that, would we still see a bright Moon from the Earth?',
          [
            o('Có, vì Mặt Trăng sáng về ban đêm', 'Yes, because the Moon shines at night', 'Ban đêm ta thấy Trăng là nhờ ánh sáng từ nơi khác chiếu tới nó. Con nghĩ xem ánh sáng ấy của ai.', 'We see the Moon at night thanks to light that reaches it from elsewhere. Whose light is it?'),
            o('Có, nhưng chỉ còn thấy vào đêm rằm', 'Yes, but only on full Moon nights', 'Đêm rằm Trăng sáng cả mặt cũng nhờ được chiếu sáng. Con tìm nguồn sáng ấy.', 'Even a full Moon is bright because light falls on it. Find the source of that light.'),
            o('Không, vì bóng Trái Đất che kín nó', 'No, because the Earth’s shadow hides it', 'Có ánh sáng Mặt Trời thì mới có bóng. Con nghĩ xem Mặt Trăng sáng nhờ đâu.', 'A shadow needs sunlight in the first place. What makes the Moon bright?'),
            o('Không, vì nó chỉ phản chiếu ánh nắng', 'No, because it only reflects sunlight', 'Mặt Trăng không tự phát sáng.', 'The Moon does not make its own light.', true)
          ],
          'Ta thấy Mặt Trăng nhờ ánh sáng Mặt Trời phản chiếu từ nó tới mắt ta. Mặt Trời ngừng sáng thì Mặt Trăng cũng tối.',
          'We see the Moon because sunlight bounces off it to our eyes. If the Sun went dark, the Moon would go dark too.'),
        q('p6-mn-light-de2', 'find-error', 'p6-mn-light', 'p6-moon',
          'Hình nhìn từ trên cao. Thư vẽ Mặt Trăng ở bốn chỗ quanh Trái Đất và tô vàng nửa sáng. Mặt Trăng số mấy tô sai?',
          'The picture is seen from above. Thu draws the Moon at four places around the Earth and colours the bright half yellow. Which Moon is coloured wrongly?',
          [
            o('Số 1', 'Moon 1', 'Con tìm hướng nắng chiếu tới, rồi xem nửa vàng của số 1 có quay về phía đó không.', 'Find where the sunlight comes from. Does the yellow half of Moon 1 face that way?'),
            o('Số 2', 'Moon 2', 'Nửa vàng của số 2 vừa quay về phía Trái Đất, vừa quay về phía nắng. Con xét các hình còn lại.', 'The yellow half of Moon 2 faces the Earth and also the sunlight. Check the others.'),
            o('Số 3', 'Moon 3', 'Con so nửa vàng của số 3 với chiều mũi tên nắng. Ở dưới hay ở trên không quan trọng.', 'Compare the yellow half of Moon 3 with the sunlight arrows. Being at the bottom or top does not matter.'),
            o('Số 4', 'Moon 4', 'Nắng tới từ bên phải mà nửa bên trái lại tô vàng.', 'Sunlight comes from the right, but the left half is yellow.', true)
          ],
          'Mặt Trăng ở đâu thì nửa hướng về Mặt Trời cũng sáng. Nắng chiếu từ bên phải nên cả bốn hình phải tô vàng nửa bên phải.',
          'Wherever the Moon is, the half facing the Sun is bright. Sunlight comes from the right, so all four should be yellow on the right.'),
        q('p6-mn-phases-de1', 'predict', 'p6-mn-phases', 'p6-moon',
          'Tối nay nhìn về hướng nam, con thấy Trăng như hình. Ba, bốn tối nữa Trăng trông thế nào?',
          'Tonight, facing south, you see the Moon in the picture. How will it look three or four evenings from now?',
          [
            o('Dày hơn, vẫn sáng bên phải', 'Thicker, still bright on the right', 'Trăng đang tròn dần nên phần sáng lớn lên.', 'The Moon is growing, so the bright part gets bigger.', true),
            o('Mảnh hơn, vẫn sáng bên phải', 'Thinner, still bright on the right', 'Sáng bên phải là Trăng đầu tháng. Con nhớ xem đầu tháng phần sáng lớn lên hay nhỏ đi.', 'Bright on the right means early in the lunar month. Does the bright part grow or shrink then?'),
            o('Dày hơn, chuyển sang sáng bên trái', 'Thicker, now bright on the left', 'Phần sáng ở bên trái là lúc Trăng đã qua rằm. Con đếm xem từ nay tới rằm còn xa không.', 'The left side is bright only after the full Moon. How far away is the full Moon?'),
            o('Tròn đầy, sáng cả mặt', 'Full, with the whole face bright', 'Từ khuyết mảnh tới Trăng tròn mất hơn một tuần. Con xét khoảng thời gian trong đề.', 'From a thin crescent to a full Moon takes over a week. Check the time in the question.')
          ],
          'Khi nhìn về hướng nam, sáng bên phải là nửa đầu tháng âm lịch, phần sáng lớn dần tới rằm. Ba, bốn tối nữa Trăng dày hơn nhưng chưa tròn.',
          'Facing south, bright on the right means the first half of the lunar month, when the bright part grows until the full Moon. In three or four evenings it is thicker but not full.'),
        q('p6-mn-phases-de2', 'compute', 'p6-mn-phases', 'p6-moon',
          'Hôm nay là ngày Không Trăng. Lấy một Tuần Trăng dài 29,5 ngày. Khoảng bao nhiêu ngày nữa thì có bán nguyệt sáng bên trái (khi nhìn về hướng nam)? Làm tròn đến ngày.',
          'Today there is no Moon (new Moon). Take one lunar cycle as 29.5 days. In about how many days will there be a half Moon that is bright on the left (facing south)? Round to the nearest day.',
          [
            o('Khoảng 7 ngày', 'About 7 days', 'Lúc ấy là bán nguyệt đầu tiên. Con xem bán nguyệt đó sáng ở bên nào.', 'That is the first half Moon. Which side of it is bright?'),
            o('Khoảng 15 ngày', 'About 15 days', 'Đi được nửa vòng thì Trăng tròn. Con đi tiếp tới bán nguyệt sau rằm.', 'Half a cycle gives the full Moon. Go on to the half Moon after that.'),
            o('Khoảng 22 ngày', 'About 22 days', 'Ba phần tư của 29,5 là khoảng 22.', 'Three quarters of 29.5 is about 22.', true),
            o('Khoảng 30 ngày', 'About 30 days', 'Sau trọn một Tuần Trăng thì lại tới Không Trăng. Con tìm chỗ sớm hơn trong vòng ấy.', 'After a whole cycle the Moon is new again. Look for an earlier point in the cycle.')
          ],
          'Bán nguyệt sáng bên trái đến khi đi được ba phần tư Tuần Trăng: 29,5 × 3 : 4 = 22,125, làm tròn là 22 ngày.',
          'The half Moon bright on the left comes after three quarters of the cycle: 29.5 × 3 : 4 = 22.125, which rounds to 22 days.'),
        q('p6-mn-apply-de1', 'connect', 'p6-mn-apply', 'p6-moon',
          'Trong phòng tối, đèn làm Mặt Trời, quả bóng làm Mặt Trăng, con làm Trái Đất. Khi đứng như hình, con nhìn quả bóng thì giống pha nào của Mặt Trăng?',
          'In a dark room, the lamp is the Sun, the ball is the Moon and you are the Earth. Standing as in the picture, which phase of the Moon does the ball show you?',
          [
            o('Trăng tròn', 'Full Moon', 'Lúc Trăng tròn, cả nửa sáng quay về phía con. Con xem đèn đang chiếu vào mặt nào của quả bóng.', 'At full Moon the whole bright half faces you. Which side of the ball does the lamp light up?'),
            o('Không Trăng', 'New Moon', 'Nửa sáng quay về phía đèn, con chỉ thấy nửa tối.', 'The bright half faces the lamp, so you see only the dark half.', true),
            o('Bán nguyệt sáng bên phải', 'Half Moon, bright on the right', 'Muốn thấy bán nguyệt, quả bóng phải ở bên cạnh con, không nằm trên đường tới đèn. Con xem lại vị trí ba vật.', 'For a half Moon the ball must be to your side, not on the line to the lamp. Look at the three positions again.'),
            o('Bán nguyệt sáng bên trái', 'Half Moon, bright on the left', 'Ba vật đang nằm thẳng hàng. Con nghĩ xem đứng ở chỗ ấy có thấy được phần sáng không.', 'The three are in a straight line. From there, can you see any of the bright part?')
          ],
          'Quả bóng ở giữa con và đèn, giống lúc Mặt Trăng ở giữa Trái Đất và Mặt Trời. Khi làm thử, con không nhìn thẳng vào bóng đèn.',
          'The ball is between you and the lamp, just as the Moon is between the Earth and the Sun. When you try it, do not look straight at the bulb.'),
        q('p6-mn-apply-de2', 'real-world', 'p6-mn-apply', 'p6-moon',
          'Câu lạc bộ thiên văn muốn ngắm các ngôi sao mờ, nên cần một đêm ít ánh Trăng nhất. Theo lịch âm, nên chọn khoảng ngày nào?',
          'An astronomy club wants to watch faint stars, so it needs a night with the least moonlight. Which day of the lunar month is best?',
          [
            o('Mùng 1', 'Day 1', 'Khoảng ngày này là Không Trăng nên trời tối nhất.', 'There is no Moon around this day, so the sky is darkest.', true),
            o('Mùng 8', 'Day 8', 'Khoảng ngày này đã có bán nguyệt từ chập tối. Con tìm ngày Trăng sáng ít hơn nữa.', 'Around this day there is a half Moon from early evening. Find a day with even less.'),
            o('Ngày 15', 'Day 15', 'Đây là đêm rằm. Con nhớ xem đêm rằm Trăng sáng nhiều hay ít.', 'This is the full Moon night. Is there a lot of moonlight or a little?'),
            o('Ngày 22', 'Day 22', 'Khoảng ngày này có bán nguyệt vào nửa sau của đêm. Con tìm ngày Trăng sáng ít hơn nữa.', 'Around this day a half Moon lights the second half of the night. Find a day with even less.')
          ],
          'Tháng âm lịch đi theo Tuần Trăng: mùng 1 Không Trăng, rằm Trăng tròn. Ngắm sao mờ thì chọn quanh mùng 1 và đi cùng người lớn.',
          'Lunar months follow the Moon: no Moon on day 1, a full Moon around day 15. For faint stars choose a night around day 1, and go with an adult.'),
        q('p6-em-ratio-de1', 'connect', 'p6-em-ratio', 'p6-earth-moon-scale',
          'Bốn cặp hình đều vẽ Trái Đất màu xanh và Mặt Trăng màu xám. Cặp nào vẽ đúng tỉ lệ kích thước nhất?',
          'Each of the four pairs shows the Earth in blue and the Moon in grey. Which pair is closest to the true size ratio?',
          [
            o('Cặp 1', 'Pair 1', 'Ở cặp này, hình xám rộng bằng nửa hình xanh. Con nhớ lại Mặt Trăng rộng khoảng mấy phần Trái Đất.', 'Here the grey circle is half as wide as the blue one. What fraction of the Earth’s width is the Moon?'),
            o('Cặp 2', 'Pair 2', 'Ở cặp này hai hình gần bằng nhau. Con so bề rộng thật của hai thiên thể.', 'Here the two are nearly equal. Compare the real widths of the two bodies.'),
            o('Cặp 3', 'Pair 3', 'Hình xám rộng khoảng 0,27 lần hình xanh.', 'The grey circle is about 0.27 times as wide as the blue one.', true),
            o('Cặp 4', 'Pair 4', 'Ở cặp này Mặt Trăng quá nhỏ. Con thử xếp hình xám ngang hình xanh xem được mấy hình.', 'Here the Moon is too small. How many grey circles would fit across the blue one?')
          ],
          'Mặt Trăng rộng khoảng 0,27 lần Trái Đất, gần một phần tư. Xếp gần bốn Mặt Trăng thành hàng thì dài bằng bề rộng Trái Đất.',
          'The Moon is about 0.27 times as wide as the Earth, close to a quarter. Nearly four Moons in a row would span the Earth.'),
        q('p6-em-ratio-de2', 'compute', 'p6-em-ratio', 'p6-earth-moon-scale',
          'Hành lang có chỗ để đặt hai quả cầu cách nhau 9 m theo đúng tỉ lệ. Lấy khoảng cách bằng 30 lần bề rộng Trái Đất, Mặt Trăng rộng bằng 0,27 lần Trái Đất. Quả cầu Mặt Trăng rộng bao nhiêu?',
          'A corridor has room for two balls 9 m apart in a true-scale model. Take the distance as 30 times the Earth’s width and the Moon as 0.27 times as wide as the Earth. How wide is the Moon ball?',
          [
            o('30 cm', '30 cm', 'Đây là bề rộng quả cầu Trái Đất. Con dùng tiếp tỉ số kích thước.', 'This is the width of the Earth ball. Now use the size ratio.'),
            o('243 cm', '243 cm', 'Cách này nhân thẳng khoảng cách với 0,27. Con tìm bề rộng Trái Đất trước.', 'This multiplies the distance by 0.27. Find the Earth’s width first.'),
            o('111 cm', '111 cm', 'Cách này chia cho 0,27 nên Mặt Trăng lại to hơn Trái Đất. Con xem lại nên nhân hay chia.', 'This divides by 0.27, so the Moon comes out bigger than the Earth. Should you multiply or divide?'),
            o('8,1 cm', '8.1 cm', '900 : 30 = 30 (cm), rồi 30 × 0,27 = 8,1 (cm).', '900 : 30 = 30 (cm), then 30 × 0.27 = 8.1 (cm).', true)
          ],
          '9 m = 900 cm. Trái Đất rộng 900 : 30 = 30 (cm). Mặt Trăng rộng 30 × 0,27 = 8,1 (cm).',
          '9 m = 900 cm. The Earth is 900 : 30 = 30 (cm) wide. The Moon is 30 × 0.27 = 8.1 (cm) wide.'),
        q('p6-em-model-de1', 'find-error', 'p6-em-model', 'p6-earth-moon-scale',
          'Hình trong một quyển sách ghi các số đo như dưới đây. So với tỉ lệ thật (0,27 lần và 30 lần), nhận xét nào đúng?',
          'A picture in a book has the measurements shown. Compared with the true ratios (0.27 times and 30 times), which comment is right?',
          [
            o('Kích thước và khoảng cách đều gần đúng', 'Both size and distance are about right', 'Con lấy 8 cm chia cho bề rộng Trái Đất trong hình rồi so với 30.', 'Divide 8 cm by the width of the Earth in the picture and compare with 30.'),
            o('Kích thước gần đúng, khoảng cách quá gần', 'Size is about right, distance is too short', '1 : 4 = 0,25 gần bằng 0,27, còn 8 : 4 chỉ là 2 lần.', '1 : 4 = 0.25 is close to 0.27, but 8 : 4 is only 2 times.', true),
            o('Khoảng cách gần đúng, Mặt Trăng quá nhỏ', 'Distance is about right, Moon is too small', 'Con kiểm từng tỉ số một: lấy 1 cm chia 4 cm, rồi lấy 8 cm chia 4 cm.', 'Check one ratio at a time: 1 cm divided by 4 cm, then 8 cm divided by 4 cm.'),
            o('Khoảng cách gần đúng, Mặt Trăng quá to', 'Distance is about right, Moon is too big', 'Mặt Trăng trong hình rộng bằng một phần tư Trái Đất. Con so phần đó với 0,27.', 'The Moon in the picture is a quarter as wide as the Earth. Compare that with 0.27.')
          ],
          'Muốn đúng tỉ lệ, Mặt Trăng phải cách 4 × 30 = 120 (cm), không vừa trang sách. Vì thế sách thường vẽ hai thiên thể gần lại.',
          'To be true to scale, the Moon would be 4 × 30 = 120 (cm) away, too far for a page. That is why books often draw the two closer together.'),
        q('p6-em-model-de2', 'compute', 'p6-em-model', 'p6-earth-moon-scale',
          'Khoảng cách từ Trái Đất tới Mặt Trăng thay đổi trong mỗi tháng. Giả sử bốn lần đo được 366, 385, 405 và 380 nghìn ki-lô-mét. Trung bình của bốn lần đo là bao nhiêu?',
          'The distance from the Earth to the Moon changes during each month. Suppose four measurements give 366, 385, 405 and 380 thousand kilometres. What is the mean of the four?',
          [
            o('384 nghìn km', '384 thousand km', '(366 + 385 + 405 + 380) : 4 = 384.', '(366 + 385 + 405 + 380) : 4 = 384.', true),
            o('385,5 nghìn km', '385.5 thousand km', 'Cách này chỉ lấy số nhỏ nhất và số lớn nhất. Con dùng đủ cả bốn lần đo.', 'This uses only the smallest and the largest. Use all four measurements.'),
            o('405 nghìn km', '405 thousand km', 'Đây là lần Mặt Trăng ở xa nhất. Trung bình phải nằm giữa số nhỏ nhất và số lớn nhất.', 'This is when the Moon was farthest. A mean lies between the smallest and the largest.'),
            o('1 536 nghìn km', '1 536 thousand km', 'Đây mới là tổng của bốn lần đo. Con còn một phép tính nữa.', 'This is only the sum of the four. There is one more step.')
          ],
          'Cộng bốn số được 1 536, rồi chia cho 4 được 384 (nghìn ki-lô-mét). Đường đi của Mặt Trăng hơi dẹt nên có lúc gần, có lúc xa.',
          'The four add up to 1 536, and 1 536 : 4 = 384 (thousand kilometres). The Moon’s path is slightly flattened, so it is sometimes nearer and sometimes farther.')
      ]
    },
    {
      id: 'vatly6-bau-troi',
      title: { vi: 'Vật lí 6 · Mặt Trời, Hệ Mặt Trời và sao Bắc Cực', en: 'Physics 6 · The Sun, the Solar System and Polaris' },
      goal: GOAL,
      reviews: ['p6-sun-solar-system', 'p6-star-north'],
      levels: [
        lv('p6-ss-sun', 'Mặt Trời mọc và lặn', 'Sunrise and sunset'),
        lv('p6-ss-system', 'Hệ Mặt Trời', 'The Solar System'),
        lv('p6-sn-find', 'Tìm sao Bắc Cực và hướng bắc', 'Finding Polaris and north'),
        lv('p6-sn-height', 'Đo độ cao của sao', 'Measuring how high a star is')
      ],
      questions: [
        q('p6-ss-sun-de1', 'predict', 'p6-ss-sun', 'p6-sun-solar-system',
          'Sáng sớm, Mặt Trời vừa lên như hình. Lúc ấy bóng cây ngả về phía nào?',
          'Early in the morning, the Sun has just come up, as in the picture. Which way does the tree’s shadow fall?',
          [
            o('Phía đông', 'East', 'Phía đông là phía Mặt Trời đang chiếu tới. Bóng nằm ở phía ngược lại với nắng.', 'That is where the sunlight comes from. A shadow lies on the side away from the light.'),
            o('Phía bắc', 'North', 'Con kẻ một đường từ Mặt Trời qua cây rồi kéo dài ra phía sau cây.', 'Draw a line from the Sun through the tree and carry on behind the tree.'),
            o('Phía tây', 'West', 'Nắng tới từ phía đông nên bóng ngả về phía đối diện.', 'Sunlight comes from the east, so the shadow falls on the opposite side.', true),
            o('Phía nam', 'South', 'Mặt Trời đang ở phía đông. Con tìm hướng đối diện với phía ấy.', 'The Sun is in the east. Find the direction opposite to it.')
          ],
          'Mặt Trời mọc ở phía đông. Cây chắn nắng nên bóng ở phía sau cây, tức là phía tây. Con chỉ nhìn bóng, không nhìn Mặt Trời.',
          'The Sun rises in the east. The tree blocks the light, so its shadow is behind it, to the west. Look only at the shadow, never at the Sun.'),
        q('p6-ss-sun-de2', 'what-if', 'p6-ss-sun', 'p6-sun-solar-system',
          'Tưởng tượng Trái Đất tự quay theo chiều ngược lại, từ đông sang tây, vẫn mỗi vòng khoảng 24 giờ. Con sẽ thấy Mặt Trời thế nào?',
          'Imagine the Earth spins the other way, from east to west, still once in about 24 hours. What would you see the Sun do?',
          [
            o('Vẫn mọc phía đông, lặn phía tây', 'Still rise in the east and set in the west', 'Mặt Trời mọc hay lặn ở đâu là do Trái Đất tự quay. Đổi chiều quay thì điều ấy có giữ nguyên không?', 'Where the Sun rises depends on the Earth’s spin. If the spin is reversed, can that stay the same?'),
            o('Không mọc và cũng không lặn nữa', 'Never rise and never set any more', 'Trái Đất vẫn quay nên nơi con ở vẫn lúc sáng lúc tối. Con nghĩ xem điều gì sẽ đổi khác.', 'The Earth still spins, so your place is still light and then dark. What is it that changes?'),
            o('Mọc phía đông rồi lặn luôn ở đó', 'Rise in the east and set there too', 'Trong một vòng quay, Mặt Trời phải đi ngang bầu trời từ phía này sang phía kia. Con thử đổi chiều đường đi ấy.', 'In one spin the Sun must cross the sky from one side to the other. Try reversing that path.'),
            o('Mọc phía tây, lặn phía đông', 'Rise in the west and set in the east', 'Chiều quay đảo ngược thì đường đi ta thấy cũng đảo ngược.', 'Reverse the spin and the path we see is reversed too.', true)
          ],
          'Ta thấy Mặt Trời mọc rồi lặn vì Trái Đất tự quay. Trái Đất quay từ tây sang đông nên Mặt Trời mọc phía đông. Quay ngược thì ta thấy ngược lại.',
          'We see the Sun rise and set because the Earth spins. It spins from west to east, so the Sun rises in the east. With the opposite spin we would see the opposite.'),
        q('p6-ss-system-de1', 'explain', 'p6-ss-system', 'p6-sun-solar-system',
          'Kim tinh trông rất sáng nên người xưa gọi là sao Hôm, sao Mai. Vì sao Kim tinh không phải là một ngôi sao?',
          'Venus looks so bright that people call it the evening star or the morning star. Why is Venus not a star?',
          [
            o('Vì nhỏ hơn Mặt Trời', 'It is smaller than the Sun', 'Có những ngôi sao cũng nhỏ hơn Mặt Trời. Con nhớ xem ngôi sao có đặc điểm gì về ánh sáng.', 'Some stars are smaller than the Sun too. What is special about the light of a star?'),
            o('Vì không tự phát sáng', 'It does not make its own light', 'Kim tinh sáng nhờ được Mặt Trời chiếu vào.', 'Venus is bright because the Sun shines on it.', true),
            o('Vì không ở yên một chỗ', 'It does not stay in one place', 'Hành tinh dịch chỗ giữa các ngôi sao thật, nhờ đó ta nhận ra nó. Nhưng điều làm nên một ngôi sao là gì?', 'Planets do shift among the stars, and that helps us spot them. But what makes something a star?'),
            o('Vì chỉ thấy lúc trời tối', 'It is seen only when it is dark', 'Nhiều ngôi sao cũng chỉ thấy khi trời tối. Con tìm điểm khác nhau về ánh sáng.', 'Many stars are seen only in the dark too. Look for a difference in their light.')
          ],
          'Ngôi sao tự phát sáng. Kim tinh là hành tinh, nó quay quanh Mặt Trời và chỉ sáng nhờ ánh sáng Mặt Trời.',
          'A star makes its own light. Venus is a planet: it goes round the Sun and shines only because of sunlight.'),
        q('p6-ss-system-de2', 'predict', 'p6-ss-system', 'p6-sun-solar-system',
          'Giả sử có thêm bốn hành tinh P, Q, R, S quay quanh Mặt Trời ở các khoảng cách như bảng. Hành tinh nào đi hết một vòng nhanh hơn Trái Đất?',
          'Suppose four more planets P, Q, R and S went round the Sun at the distances in the table. Which one would finish an orbit in less time than the Earth?',
          [
            o('Hành tinh P', 'Planet P', 'Con nhớ lại Trái Đất cách Mặt Trời 1 AU, rồi so với số của P.', 'Remember that the Earth is 1 AU from the Sun, then compare with P.'),
            o('Hành tinh Q', 'Planet Q', 'Q gần Mặt Trời hơn P và S, nhưng con phải so với Trái Đất.', 'Q is nearer than P and S, but you must compare it with the Earth.'),
            o('Hành tinh R', 'Planet R', '0,6 AU nhỏ hơn 1 AU nên R gần Mặt Trời hơn Trái Đất.', '0.6 AU is less than 1 AU, so R is nearer to the Sun than the Earth.', true),
            o('Hành tinh S', 'Planet S', 'S ở xa nhất. Con nhớ xem càng xa thì đi hết một vòng càng lâu hay càng nhanh.', 'S is the farthest. Does a farther planet take more time or less for one orbit?')
          ],
          'Càng ở xa Mặt Trời, hành tinh đi hết một vòng càng lâu. Trái Đất cách 1 AU, chỉ R (0,6 AU) ở gần hơn nên đi hết một vòng nhanh hơn.',
          'The farther a planet is from the Sun, the longer its orbit takes. The Earth is at 1 AU; only R (0.6 AU) is nearer, so only R is quicker.'),
        q('p6-sn-find-de1', 'real-world', 'p6-sn-find', 'p6-star-north',
          'Con đang quay mặt về sao Bắc Cực. Người lớn nói lều nằm ở phía tây chỗ con đứng. Lều ở phía nào của con?',
          'You are facing Polaris. An adult says the tent is to the west of you. Where is the tent?',
          [
            o('Bên tay trái', 'On your left', 'Trước mặt là bắc thì bên trái là tây.', 'With north in front, west is on the left.', true),
            o('Bên tay phải', 'On your right', 'Bên tay phải là hướng Mặt Trời mọc. Con tìm hướng ngược lại.', 'Your right-hand side is where the Sun rises. Look the opposite way.'),
            o('Trước mặt', 'In front of you', 'Trước mặt là phía có sao Bắc Cực. Con nhớ xem đó là hướng nào.', 'In front of you is Polaris. Which direction is that?'),
            o('Sau lưng', 'Behind you', 'Sau lưng là hướng ngược với sao Bắc Cực. Con vẽ thử bốn hướng ra giấy.', 'Behind you is the opposite of Polaris. Try drawing the four directions.')
          ],
          'Quay mặt về sao Bắc Cực là quay về hướng bắc. Khi ấy sau lưng là nam, bên phải là đông, bên trái là tây.',
          'Facing Polaris means facing north. Then south is behind you, east is on the right and west is on the left.'),
        q('p6-sn-find-de2', 'real-world', 'p6-sn-find', 'p6-star-north',
          'Mây che mất cán gáo, chỉ còn thấy bốn ngôi sao ở thân gáo như hình. Con có tìm được sao Bắc Cực nữa không?',
          'A cloud hides the handle of the dipper. Only the four stars of the bowl can be seen, as in the picture. Can you still find Polaris?',
          [
            o('Không, vì cán gáo mới chỉ hướng', 'No, because the handle shows the way', 'Cán gáo không dẫn tới sao Bắc Cực. Con nhớ lại hai sao chỉ đường nằm ở phần nào.', 'The handle does not lead to Polaris. Which part of the dipper has the two pointer stars?'),
            o('Không, vì phải thấy đủ bảy ngôi sao', 'No, because all seven stars are needed', 'Bảy sao giúp nhận ra hình cái gáo, nhưng chỉ đường thì cần ít sao hơn. Con nhớ xem đó là những sao nào.', 'Seven stars help you spot the dipper, but fewer are needed to point the way. Which ones are they?'),
            o('Được, cứ chọn ngôi sao sáng nhất', 'Yes, just pick the brightest star', 'Sao Bắc Cực không phải là sao sáng nhất trên trời. Con dùng thân gáo để tìm.', 'Polaris is not the brightest star in the sky. Use the bowl to find it.'),
            o('Được, nhờ hai sao ở mép ngoài thân gáo', 'Yes, with the two stars at the bowl’s outer edge', 'Hai sao chỉ đường vẫn thấy rõ.', 'The two pointer stars can still be seen.', true)
          ],
          'Hai sao chỉ đường ở mép ngoài thân gáo, phía xa cán. Con đi từ sao ở đáy qua sao ở miệng gáo, kéo dài thêm khoảng 5 lần thì tới sao Bắc Cực.',
          'The two pointer stars are at the outer edge of the bowl, away from the handle. Go from the bottom star through the top one and about 5 times farther to reach Polaris.'),
        q('p6-sn-height-de1', 'compute', 'p6-sn-height', 'p6-star-north',
          'Nam duỗi thẳng tay và đo từ chân trời lên sao Bắc Cực được hai nắm tay rưỡi. Nam đang đứng ở khoảng vĩ độ bắc nào?',
          'With a straight arm, Nam measures two and a half fists from the horizon up to Polaris. About what north latitude is Nam at?',
          [
            o('Khoảng 2,5°', 'About 2.5°', 'Đây mới là số nắm tay. Con nhớ xem mỗi nắm tay che khoảng mấy độ.', 'This is only the number of fists. About how many degrees does one fist cover?'),
            o('Khoảng 25°', 'About 25°', '2,5 × 10° = 25°, và vĩ độ bằng khoảng độ cao của sao.', '2.5 × 10° = 25°, and the latitude is about the same as the height of the star.', true),
            o('Khoảng 65°', 'About 65°', 'Cách này đo từ đỉnh đầu xuống tới sao. Độ cao của sao tính từ chân trời lên.', 'This measures from straight overhead down to the star. Its height is measured up from the horizon.'),
            o('Khoảng 12,5°', 'About 12.5°', 'Cách này tính mỗi nắm tay là 5°. Con xem lại một nắm tay khi duỗi thẳng tay.', 'This counts each fist as 5°. Check how much one fist covers with a straight arm.')
          ],
          'Mỗi nắm tay khoảng 10° nên sao cao khoảng 2,5 × 10° = 25°. Sao Bắc Cực cao bao nhiêu độ thì vĩ độ bắc khoảng bấy nhiêu.',
          'Each fist is about 10°, so the star is about 2.5 × 10° = 25° high. The height of Polaris is about equal to your north latitude.'),
        q('p6-sn-height-de2', 'connect', 'p6-sn-height', 'p6-star-north',
          'Một con tàu đi trên biển ở phía bắc xích đạo. Hình ghi độ cao của sao Bắc Cực đo từ tàu trong hai tối. Trong ba ngày ấy, tàu đã đi về phía nào?',
          'A ship is sailing north of the equator. The picture shows the height of Polaris measured from the ship on two nights. Which way did the ship move in those three days?',
          [
            o('Về phía bắc, ra xa xích đạo', 'North, away from the equator', 'Đi về phía ấy thì vĩ độ bắc tăng, sao phải cao lên. Con so hai góc trong hình.', 'Going that way, the latitude and the star’s height would increase. Compare the two angles.'),
            o('Không đi đâu, sao tự hạ xuống', 'Nowhere: the star sank by itself', 'Ở yên một chỗ thì sao Bắc Cực gần như không đổi độ cao. Con nghĩ xem điều gì làm độ cao thay đổi.', 'From one place, the height of Polaris hardly changes. What makes the height change?'),
            o('Về phía nam, lại gần xích đạo', 'South, toward the equator', 'Sao thấp đi nên vĩ độ bắc của tàu đã nhỏ hơn.', 'The star is lower, so the ship’s north latitude is smaller.', true),
            o('Về phía đông, giữ nguyên vĩ độ', 'East, at the same latitude', 'Vĩ độ giữ nguyên thì sao vẫn cao như cũ. Con so hai góc trong hình.', 'At the same latitude the star would stay at the same height. Compare the two angles.')
          ],
          'Sao Bắc Cực cao khoảng bằng vĩ độ bắc. Từ 18° xuống 12° nghĩa là vĩ độ bắc nhỏ đi, tàu đã tới gần xích đạo hơn.',
          'Polaris is about as high as your north latitude. Going from 18° to 12° means a smaller latitude, so the ship is nearer the equator.')
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { vatly6: KL.vatly6OnTapDrills };
})(typeof window === 'undefined' ? globalThis : window);

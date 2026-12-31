/* Ôn cuối năm · Toán 3: 12 kỹ năng chưa có câu trong đề thi thử, mỗi kỹ năng 3 câu (nhận biết, thông hiểu, vận dụng), 36 câu.
 * Câu do Gemini soạn, Claude rà (bản chốt: "Gemini sua tieng Viet/bai-thieu-cau-de/cau-de-toan3.md", ngoài repo).
 * Theo lịch (PROMPT-2) các kỹ năng này thuộc "ôn cuối năm" (pa-which thuộc tháng 2, ch-make tháng 5), nhưng luật đề lớp 3 tối đa 20 câu
 * (js/mock-exams.js, LIMITS.young) và exams/toan3-hk2.js, exams/toan3-t5.js đã đủ 20 câu, exams/toan3-t2.js có 18 câu. Nên các câu thành
 * một bộ luyện riêng, cùng khuôn drills/toan-ky-nang-them.js (mỗi kỹ năng một nhóm).
 * Dòng "lỗi" của từng lựa chọn sai để ở chú thích. Hình md-rem-de1, fr-of-de1 vẽ khác bản soạn để không lộ đáp án.
 * Gắn kỹ năng: js/skill-map.js, tag 'luyen-on-cuoi-nam-toan3'. Kiểm: tests/drills-on-cuoi-nam-toan3.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var T = KL.svg.t, card = KL.svg.card;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#2563eb', LBL = { size: 22, weight: 800, fill: INK };

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  function q(id, kind, level, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, level: level, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }
  function r1(n) { return Math.round(n * 10) / 10; }
  function circle(cx, cy, r, fill, extra) { return '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function line(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '"' + (dash ? ' stroke-dasharray="8 6"' : '') + ' stroke-linecap="round"/>';
  }
  function label(x, y, s) { return T(x, y, s, '', LBL); }

  var FIG = {};

  /* 5 khay, mỗi khay 6 bánh (2 hàng × 3 cột), dưới khay ghi 6. */
  FIG['md-meaning-de1'] = (function () {
    var s = '';
    for (var k = 0; k < 5; k++) {
      var x = 14 + k * 76;
      s += '<rect class="tray" x="' + x + '" y="60" width="68" height="64" rx="8" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/>';
      for (var i = 0; i < 6; i++) s += circle(x + 14 + (i % 3) * 20, 80 + Math.floor(i / 3) * 24, 9, '#d97706', ' class="cake" stroke="#92400e" stroke-width="2"');
      s += label(x + 34, 160, '6');
    }
    return fig(card(s, 190), 'Năm khay bánh, mỗi khay có 6 chiếc bánh, dưới mỗi khay ghi số 6.', 'Five trays, each with 6 cakes; the number 6 is written under each tray.');
  })();

  /* 23 chấm xếp 3 hàng (8, 8, 7), không khoanh nhóm để không lộ thương và số dư. */
  FIG['md-rem-de1'] = (function () {
    var s = '';
    for (var i = 0; i < 23; i++) s += circle(60 + (i % 8) * 40, 46 + Math.floor(i / 8) * 40, 12, BLUE, ' class="dot"');
    s += T(200, 188, '23 chấm, chia mỗi nhóm 5 chấm', '23 dots, 5 dots in each group', LBL);
    return fig(card(s, 236), 'Hai mươi ba chấm xanh xếp thành ba hàng, chưa chia nhóm.', 'Twenty-three blue dots in three rows, not yet grouped.');
  })();

  /* Bốn hình tròn chia 4 phần, tô 1 phần; chỉ hình B chia đều. Phần tô vẽ bằng clipPath theo hình tròn. */
  FIG['fr-equal-de1'] = (function () {
    var R = 40, Y = 82, s = '', names = ['A', 'B', 'C', 'D'];
    function piece(cx, k, shade, cuts) {
      var id = 'fe1-' + k;
      var out = '<clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + Y + '" r="' + R + '"/></clipPath>';
      out += circle(cx, Y, R, '#fff');
      out += '<g clip-path="url(#' + id + ')"><path class="shade" d="' + shade + '" fill="#f59e0b"/>' + cuts + '</g>';
      out += '<circle cx="' + cx + '" cy="' + Y + '" r="' + R + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
      return out;
    }
    var cx = [56, 152, 248, 344];
    // A: 3 đường ngang không đều, tô mảnh nhỏ trên cùng
    var a = cx[0], top = Y - R;
    s += piece(a, 0, 'M' + (a - R) + ',' + top + ' h' + 2 * R + ' v14 h-' + 2 * R + ' Z',
      line(a - R, top + 14, a + R, top + 14, INK, 2.5) + line(a - R, Y - 6, a + R, Y - 6, INK, 2.5) + line(a - R, Y + 22, a + R, Y + 22, INK, 2.5));
    // B: hai đường kính vuông góc, tô góc trên phải
    var b = cx[1];
    s += piece(b, 1, 'M' + b + ',' + Y + ' V' + (Y - R) + ' H' + (b + R) + ' V' + Y + ' Z', line(b - R, Y, b + R, Y, INK, 2.5) + line(b, Y - R, b, Y + R, INK, 2.5));
    // C: đường dọc giữa, nửa trái cắt ngang ở Y − 18, nửa phải cắt ngang ở Y + 20; tô mảnh trên trái (nhỏ)
    var c = cx[2];
    s += piece(c, 2, 'M' + (c - R) + ',' + (Y - R) + ' H' + c + ' V' + (Y - 18) + ' H' + (c - R) + ' Z',
      line(c, Y - R, c, Y + R, INK, 2.5) + line(c - R, Y - 18, c, Y - 18, INK, 2.5) + line(c, Y + 20, c + R, Y + 20, INK, 2.5));
    // D: 3 đường dọc lệch, tô dải giữa
    var d = cx[3];
    s += piece(d, 3, 'M' + (d - 22) + ',' + (Y - R) + ' H' + (d + 4) + ' V' + (Y + R) + ' H' + (d - 22) + ' Z',
      line(d - 22, Y - R, d - 22, Y + R, INK, 2.5) + line(d + 4, Y - R, d + 4, Y + R, INK, 2.5) + line(d + 26, Y - R, d + 26, Y + R, INK, 2.5));
    cx.forEach(function (x, i) { s += label(x, Y + R + 36, names[i]); });
    return fig(card(s, 176), 'Bốn hình tròn A, B, C, D, mỗi hình chia thành 4 phần và tô màu 1 phần; các phần của mỗi hình to nhỏ khác nhau tùy hình.',
      'Four circles A, B, C, D, each cut into 4 parts with 1 part shaded; the parts differ in size from shape to shape.');
  })();

  /* Hai dải giấy dài bằng nhau: dải trên chia 2, dải dưới chia 4, mỗi dải tô 1 phần. */
  FIG['fr-compare-de1'] = (function () {
    var x = 80, w = 300, h = 44, s = '';
    [[2, 40, BLUE, '#bfdbfe', '1/2'], [4, 120, '#ea580c', '#fed7aa', '1/4']].forEach(function (b) {
      var n = b[0], y = b[1], pw = w / n;
      s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
      s += '<rect class="shade" x="' + x + '" y="' + y + '" width="' + pw + '" height="' + h + '" fill="' + b[3] + '" stroke="' + b[2] + '" stroke-width="3"/>';
      for (var i = 1; i < n; i++) s += line(x + pw * i, y, x + pw * i, y + h, INK, 2.5);
      s += label(40, y + 30, b[4]);
    });
    return fig(card(s, 196), 'Hai dải giấy dài bằng nhau. Dải trên chia 2 phần bằng nhau, tô 1 phần (1/2). Dải dưới chia 4 phần bằng nhau, tô 1 phần (1/4).',
      'Two strips of equal length. The top one is cut into 2 equal parts with 1 shaded (1/2); the bottom one into 4 equal parts with 1 shaded (1/4).');
  })();

  /* 20 bông hoa xếp 2 hàng, mỗi hàng 10 bông (không chia sẵn thành 4 nhóm). */
  FIG['fr-of-de1'] = (function () {
    var s = '';
    for (var i = 0; i < 20; i++) {
      var x = 30 + (i % 10) * 38, y = 52 + Math.floor(i / 10) * 60, p = '<g class="flower">';
      for (var k = 0; k < 5; k++) { var a = k * 2 * Math.PI / 5 - Math.PI / 2; p += circle(x + 9 * Math.cos(a), y + 9 * Math.sin(a), 7, '#f472b6'); }
      s += p + circle(x, y, 6, '#facc15') + '</g>';
    }
    s += T(200, 180, '20 bông hoa', '20 flowers', LBL);
    return fig(card(s, 226), 'Hai mươi bông hoa xếp thành hai hàng, mỗi hàng 10 bông.', 'Twenty flowers in two rows of 10.');
  })();

  /* Đường đi có 4 cột mốc 0 km, 1 km, 2 km, 3 km; dưới đoạn đầu ghi 1 000 m. */
  FIG['km-convert-de1'] = (function () {
    var s = line(40, 90, 360, 90, '#64748b', 8);
    for (var i = 0; i <= 3; i++) {
      var x = 40 + i * 320 / 3;
      s += '<rect x="' + r1(x - 8) + '" y="56" width="16" height="34" rx="4" fill="#fef3c7" stroke="' + INK + '" stroke-width="2.5"/>' + label(x, 44, i + ' km');
    }
    s += line(44, 112, 142, 112, BLUE, 2.5) + label(93, 140, '1 000 m');
    return fig(card(s, 170), 'Con đường có bốn cột mốc ghi 0 km, 1 km, 2 km, 3 km cách đều nhau; dưới đoạn từ 0 km đến 1 km ghi 1 000 m.',
      'A road with four evenly spaced posts marked 0 km, 1 km, 2 km, 3 km; under the part from 0 km to 1 km is written 1,000 m.');
  })();

  /* Đồng xu nhìn từ cạnh, phóng to, bên cạnh thước chia vạch nhỏ; bề dày bằng 2 vạch, ghi "2 ?". */
  FIG['km-unit-de1'] = (function () {
    var s = '', g = 22, y0 = 50, x0 = 236;
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="54" height="' + g * 6 + '" fill="#fde68a" stroke="' + INK + '" stroke-width="2.5"/>';
    for (var i = 0; i <= 6; i++) s += line(x0, y0 + g * i, x0 + (i % 5 === 0 ? 30 : 18), y0 + g * i, INK, 2);
    var ct = y0 + g * 2, cb = y0 + g * 4;
    s += '<ellipse cx="140" cy="' + cb + '" rx="90" ry="16" fill="#a8a29e" stroke="' + INK + '" stroke-width="2.5"/>';
    s += '<rect x="50" y="' + ct + '" width="180" height="' + (cb - ct) + '" fill="#a8a29e"/>';
    s += line(50, ct, 50, cb, INK, 2.5) + line(230, ct, 230, cb, INK, 2.5);
    s += '<ellipse cx="140" cy="' + ct + '" rx="90" ry="16" fill="#d6d3d1" stroke="' + INK + '" stroke-width="2.5"/>';
    s += line(226, ct, 236, ct, RED, 2, true) + line(226, cb, 236, cb, RED, 2, true);
    s += line(320, ct, 320, cb, RED, 3) + line(312, ct, 328, ct, RED, 3) + line(312, cb, 328, cb, RED, 3) + label(360, (ct + cb) / 2 + 8, '2 ?');
    return fig(card(s, 220), 'Đồng xu phóng to nhìn từ cạnh, đặt sát thước có vạch chia nhỏ; bề dày đồng xu bằng 2 vạch nhỏ, ghi "2 ?".',
      'A coin, enlarged and seen from the side, next to a ruler with small marks; its thickness covers 2 small marks, labelled "2 ?".');
  })();

  /* Biểu thức 18 − 6 + 4 = ?, mũi tên từ trái sang phải phía trên. */
  FIG['ex-left-de1'] = (function () {
    var s = KL.svg.arrow(80, 50, 320, 50, BLUE, 3);
    s += T(200, 112, '18 − 6 + 4 = ?', '', { size: 32, weight: 900, fill: INK });
    return fig(card(s, 150), 'Biểu thức 18 − 6 + 4 = ?, phía trên có mũi tên chỉ từ trái sang phải.', 'The expression 18 − 6 + 4 = ? with an arrow above pointing from left to right.');
  })();

  /* Khung ảnh hình chữ nhật, viền đỏ nét đứt chạy quanh mép ngoài, giữa có bông hoa mờ. */
  FIG['pa-which-de1'] = (function () {
    var s = '<rect x="90" y="30" width="220" height="150" fill="#fde68a" stroke="#92400e" stroke-width="3"/>';
    s += '<rect x="114" y="54" width="172" height="102" fill="#fff" stroke="#92400e" stroke-width="2"/>';
    for (var k = 0; k < 5; k++) { var a = k * 2 * Math.PI / 5 - Math.PI / 2; s += circle(200 + 18 * Math.cos(a), 105 + 18 * Math.sin(a), 13, '#fbcfe8'); }
    s += circle(200, 105, 10, '#fef08a');
    s += '<rect x="82" y="22" width="236" height="166" fill="none" stroke="' + RED + '" stroke-width="4" stroke-dasharray="10 7"/>';
    return fig(card(s, 210), 'Khung ảnh hình chữ nhật có ảnh bông hoa; một đường nét đứt màu đỏ chạy quanh mép ngoài của khung.',
      'A rectangular photo frame with a flower picture; a dashed red line runs around the outer edge of the frame.');
  })();

  /* Bốn hình có đường nét đứt đỏ: A hình chữ nhật với đường chéo, B trái tim với đường dọc giữa, C tam giác đều với đường ngang lệch, D chữ F với đường dọc giữa. */
  FIG['sy-axis-de1'] = (function () {
    var s = '', Y = 40;
    s += '<rect x="14" y="' + (Y + 16) + '" width="80" height="48" fill="#bfdbfe" stroke="' + INK + '" stroke-width="3"/>' + line(14, Y + 64, 94, Y + 16, RED, 3, true);
    var hx = 152;
    s += '<path d="M' + hx + ',' + (Y + 84) + ' C' + (hx - 52) + ',' + (Y + 44) + ' ' + (hx - 40) + ',' + (Y - 4) + ' ' + hx + ',' + (Y + 22) + ' C' + (hx + 40) + ',' + (Y - 4) + ' ' + (hx + 52) + ',' + (Y + 44) + ' ' + hx + ',' + (Y + 84) + ' Z" fill="#fecaca" stroke="' + INK + '" stroke-width="3"/>';
    s += line(hx, Y - 4, hx, Y + 94, RED, 3, true);
    var tx = 248, side = 84, th = side * Math.sqrt(3) / 2, tb = Y + 88;
    s += '<polygon points="' + tx + ',' + r1(tb - th) + ' ' + (tx - side / 2) + ',' + tb + ' ' + (tx + side / 2) + ',' + tb + '" fill="#bbf7d0" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    s += line(tx - 52, tb - 16, tx + 52, tb - 16, RED, 3, true);
    var fx = 344;
    s += '<path d="M' + (fx - 22) + ',' + (Y + 90) + ' V' + (Y + 2) + ' H' + (fx + 26) + ' V' + (Y + 18) + ' H' + (fx - 6) + ' V' + (Y + 38) + ' H' + (fx + 18) + ' V' + (Y + 54) + ' H' + (fx - 6) + ' V' + (Y + 90) + ' Z" fill="#ddd6fe" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    s += line(fx, Y - 6, fx, Y + 98, RED, 3, true);
    [54, 152, 248, 344].forEach(function (x, i) { s += label(x, Y + 136, ['A', 'B', 'C', 'D'][i]); });
    return fig(card(s, 196), 'Bốn hình có một đường nét đứt màu đỏ: A là hình chữ nhật với đường chéo; B là trái tim với đường dọc chính giữa; C là tam giác đều với đường ngang gần đáy; D là chữ F với đường dọc.',
      'Four shapes, each with a dashed red line: A is a rectangle with its diagonal; B is a heart with a vertical line down the middle; C is an equilateral triangle with a horizontal line near its base; D is the letter F with a vertical line.');
  })();

  /* Bốn khối: A khối cầu, B khối trụ, C khối hộp chữ nhật dài, D khối lập phương. */
  FIG['sy-solid-de1'] = (function () {
    var s = '', base = 130, st = ' stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"';
    s += '<circle cx="52" cy="' + (base - 38) + '" r="38" fill="#fca5a5"' + st + '/><ellipse cx="52" cy="' + (base - 38) + '" rx="38" ry="11" fill="none" stroke="' + INK + '" stroke-width="1.5" stroke-dasharray="5 4"/>';
    s += '<path d="M124,' + (base - 78) + ' V' + base + ' A28,10 0 0 0 180,' + base + ' V' + (base - 78) + '" fill="#93c5fd"' + st + '/><ellipse cx="152" cy="' + (base - 78) + '" rx="28" ry="10" fill="#bfdbfe"' + st + '/>';
    function box(x, w, h, d, fill) {
      var y = base, dx = d * 0.6, dy = d * 0.45;
      return '<polygon points="' + x + ',' + y + ' ' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y - h) + ' ' + x + ',' + (y - h) + '" fill="' + fill + '"' + st + '/>' +
        '<polygon points="' + x + ',' + (y - h) + ' ' + (x + w) + ',' + (y - h) + ' ' + r1(x + w + dx) + ',' + r1(y - h - dy) + ' ' + r1(x + dx) + ',' + r1(y - h - dy) + '" fill="#fff7ed"' + st + '/>' +
        '<polygon points="' + (x + w) + ',' + y + ' ' + r1(x + w + dx) + ',' + r1(y - dy) + ' ' + r1(x + w + dx) + ',' + r1(y - h - dy) + ' ' + (x + w) + ',' + (y - h) + '" fill="#fdba74"' + st + '/>';
    }
    s += box(196, 76, 30, 26, "#fed7aa") + box(300, 52, 52, 52, '#a7f3d0');
    [52, 152, 242, 334].forEach(function (x, i) { s += label(x, base + 40, ['A', 'B', 'C', 'D'][i]); });
    return fig(card(s, 196), 'Bốn khối xếp hàng ngang: A khối cầu, B khối trụ, C khối hộp chữ nhật dài, D khối lập phương.',
      'Four solids in a row: A a sphere, B a cylinder, C a long rectangular box, D a cube.');
  })();

  /* Hộp 4 bi xanh, 2 bi đỏ (ch-make-de1). */
  FIG['ch-make-de1'] = (function () {
    var s = '<path d="M70,40 V170 H330 V40" fill="#fef3c7" stroke="#92400e" stroke-width="5" stroke-linejoin="round"/>';
    ['blue', 'blue', 'red', 'blue', 'red', 'blue'].forEach(function (c, i) {
      var x = 104 + i * 38, y = 146;
      s += '<circle class="marble" data-color="' + c + '" cx="' + x + '" cy="' + y + '" r="17" fill="' + (c === 'red' ? '#ef4444' : '#3b82f6') + '" stroke="' + INK + '" stroke-width="2.5"/>';
    });
    s += T(200, 206, '4 xanh, 2 đỏ', '4 blue, 2 red', LBL);
    return fig(card(s, 248), 'Hộp mở nắp có 4 viên bi xanh và 2 viên bi đỏ; dưới hộp ghi 4 xanh, 2 đỏ.', 'An open box with 4 blue and 2 red marbles; below it: 4 blue, 2 red.');
  })();

  /* ---------- Thêm 10/12/2026, nguồn mở đợt 3 (ý từ Illustrative Mathematics, CC BY 4.0; chữ và hình tự viết) ---------- */
  var MCOL = { red: ['#ef4444', '#991b1b'], blue: ['#3b82f6', '#1e3a8a'], yellow: ['#facc15', '#a16207'] };
  function marble(x, y, c, cls) { return circle(x, y, 11, MCOL[c][0], ' class="' + (cls || 'marble') + '" data-color="' + c + '" stroke="' + MCOL[c][1] + '" stroke-width="2.5"'); }
  /** Hộp mở nắp rộng 152 ở (x, 70), bi xếp một hàng ở đáy. */
  function smallBox(x, list) {
    var s = '<path d="M' + x + ',70 V170 H' + (x + 152) + ' V70" fill="#fef3c7" stroke="#92400e" stroke-width="4" stroke-linejoin="round"/>';
    list.forEach(function (c, i) { s += marble(x + 16 + i * 24, 154, c); });
    return s;
  }
  /* ch-make-de4: hộp của c-kind (2 đỏ, 3 xanh), thêm 1 bi vàng. */
  FIG['m3-ch-drill-whatif-add-yellow'] = fig(card(T(100, 38, 'Trước', 'Before', LBL) + T(300, 38, 'Sau', 'After', LBL) +
    smallBox(24, ['red', 'red', 'blue', 'blue', 'blue']) + smallBox(224, ['red', 'red', 'blue', 'blue', 'blue', 'yellow']) +
    line(184, 120, 212, 120, '#64748b', 4) + '<path d="M204,112 L214,120 L204,128" fill="none" stroke="#64748b" stroke-width="4"/>' + label(198, 104, '+1'), 196),
    'Hộp trái có 2 bi đỏ và 3 bi xanh; mũi tên +1 chỉ sang hộp phải có 2 bi đỏ, 3 bi xanh và 1 bi vàng.',
    'Left box: 2 red and 3 blue marbles; a +1 arrow points to the right box with 2 red, 3 blue and 1 yellow.');

  /* md-rem-de4: a-share của bài (20 bi, 6 bạn, mỗi bạn 3, dư 2), thêm 1 bi để ngoài khung, không gộp sẵn. */
  FIG['m3-md-drill-whatif-marbles'] = (function () {
    var s = '';
    for (var k = 0; k < 6; k++) {
      var cx = 44 + (k % 3) * 74, cy = 50 + Math.floor(k / 3) * 70;
      s += '<ellipse class="plate" cx="' + cx + '" cy="' + cy + '" rx="32" ry="26" fill="#fff7ed" stroke="#c2410c" stroke-width="2.5"/>';
      for (var i = 0; i < 3; i++) s += circle(cx - 14 + i * 14, cy, 7, BLUE, ' class="dot" stroke="#1e3a8a" stroke-width="2"');
    }
    s += T(118, 178, '6 bạn', '6 kids', LBL) +
      '<rect x="252" y="30" width="84" height="56" rx="12" fill="#fff" stroke="' + RED + '" stroke-width="3" stroke-dasharray="8 6"/>' +
      circle(280, 58, 7, BLUE, ' class="dot" stroke="#1e3a8a" stroke-width="2"') + circle(308, 58, 7, BLUE, ' class="dot" stroke="#1e3a8a" stroke-width="2"') +
      circle(294, 136, 7, BLUE, ' class="dot" stroke="#1e3a8a" stroke-width="2"') + line(294, 124, 294, 96, '#64748b', 4) +
      '<path d="M286,104 L294,92 L302,104" fill="none" stroke="#64748b" stroke-width="4"/>' + label(340, 130, '+ 1') +
      T(300, 178, 'Dư ?', 'Rem ?', { size: 22, weight: 800, fill: RED });
    return fig(card(s, 220), 'Sáu đĩa mỗi đĩa 3 viên bi, khung nét đứt có 2 viên dư và 1 viên bi mới bên ngoài có mũi tên cộng 1, hỏi số dư mới.',
      'Six plates of 3 marbles each, a dashed box with 2 leftovers, and 1 new marble outside with a plus 1 arrow asking for the new remainder.');
  })();

  KL.toan3FinalDrills = [
    { id: 'on-cuoi-nam-toan3', title: { vi: 'Ôn cuối năm · Nhân chia, phân số, đo độ dài, biểu thức, hình', en: 'End-of-year review · Multiply and divide, fractions, length, expressions, shapes, chance' },
      goal: { vi: 'Mỗi kỹ năng 3 câu: nhận biết, thông hiểu (có câu tìm lỗi sai) và vận dụng vào đời sống.', en: 'Three questions per skill: recognise, understand (with find-the-error questions) and use in real life.' },
      reviews: ['m3-mul-div', 'm3-fractions', 'm3-km', 'm3-expressions', 'm3-perimeter-area', 'm3-symmetry', 'm3-chance'],
      levels: [
        { key: 'md-meaning', title: { vi: 'Ý nghĩa của phép nhân, phép chia', en: 'What multiplying and dividing mean' }, count: 3 },
        { key: 'md-rem', title: { vi: 'Phép chia có dư', en: 'Division with a remainder' }, count: 4 },
        { key: 'fr-equal', title: { vi: 'Một phần mấy: các phần phải bằng nhau', en: 'Unit fractions need equal parts' }, count: 3 },
        { key: 'fr-compare', title: { vi: 'So sánh 1/2, 1/3, 1/4', en: 'Comparing 1/2, 1/3, 1/4' }, count: 3 },
        { key: 'fr-of', title: { vi: 'Tìm một phần mấy của một số', en: 'Finding a fraction of a number' }, count: 3 },
        { key: 'km-convert', title: { vi: 'Đổi ki-lô-mét, mét, mi-li-mét', en: 'Converting km, m, mm' }, count: 3 },
        { key: 'km-unit', title: { vi: 'Chọn đơn vị đo độ dài', en: 'Choosing a length unit' }, count: 3 },
        { key: 'ex-left', title: { vi: 'Thứ tự tính trong biểu thức', en: 'Order of operations in expressions' }, count: 3 },
        { key: 'pa-which', title: { vi: 'Chu vi hay diện tích', en: 'Perimeter or area' }, count: 3 },
        { key: 'sy-axis', title: { vi: 'Đường đối xứng của một hình', en: 'Lines of symmetry' }, count: 3 },
        { key: 'sy-solid', title: { vi: 'Khối lập phương, khối hộp, khối trụ, khối cầu', en: 'Cubes, boxes, cylinders, spheres' }, count: 3 },
        { key: 'ch-make', title: { vi: 'Đổi đồ vật để được chắc chắn, có thể, không thể', en: 'Changing what is inside to make it certain, possible or impossible' }, count: 4 }],
      questions: [
      /* md-meaning-de1 · nhận biết */
      q("md-meaning-de1", "compute", "md-meaning", "m3-mul-div", "Có 5 khay bánh, mỗi khay có 6 chiếc bánh. Phép tính tìm tổng số bánh là gì?", "There are 5 trays with 6 cakes on each tray. Which calculation finds the total number of cakes?",
        [
          o("6 × 5 = 30", "6 × 5 = 30", "Có 5 nhóm bằng nhau, mỗi nhóm 6 chiếc nên lấy 6 nhân 5 bằng 30.", "There are 5 equal groups of 6, so 6 × 5 = 30.", true),
          o("6 + 5 = 11", "6 + 5 = 11", "Cộng 6 + 5 chỉ gộp hai số, không phải 5 khay bánh đều có 6 chiếc.", "Adding 6 + 5 joins only two numbers, not 5 trays of 6 cakes."), // lỗi: cộng thay vì nhân
          o("6 × 6 = 36", "6 × 6 = 36", "Chỉ có 5 khay bánh chứ không phải 6 khay.", "There are only 5 trays, not 6 trays."), // lỗi: nhân số bánh với chính nó
          o("5 + 5 = 10", "5 + 5 = 10", "Mỗi khay có 6 chiếc bánh, nên phải lặp lại số 6 năm lần.", "Each tray has 6 cakes, so repeat 6 five times.") // lỗi: nhầm số bánh mỗi khay là 2
        ], "5 khay, mỗi khay 6 chiếc là 6 được lấy 5 lần, viết 6 × 5 = 30.",
        "5 trays of 6 cakes means 6 taken 5 times: 6 × 5 = 30.", FIG["md-meaning-de1"]),
      /* md-meaning-de2 · thông hiểu */
      q("md-meaning-de2", "find-error", "md-meaning", "m3-mul-div", "Hùng trồng 3 hàng, mỗi hàng 7 cây rồi viết 7 + 3 = 10 cây. Hùng sai đâu?", "Hung plants 3 rows of 7 trees and writes 7 + 3 = 10 trees. What is his mistake?",
        [
          o("Phải lấy 7 − 3 = 4", "Must subtract 7 − 3 = 4", "Số cây phải tăng lên khi gộp 3 hàng, không thể bớt đi.", "The total grows when joining 3 rows, so subtracting is wrong."), // lỗi: chọn phép trừ
          o("Hùng cộng nhầm 7 + 3", "Hung added 7 + 3 wrong", "7 + 3 đúng bằng 10, nhưng Hùng chọn nhầm phép cộng thay vì phép nhân.", "7 + 3 is 10, but Hung chose adding instead of multiplying."), // lỗi: tưởng sai phép cộng
          o("Hùng cộng thay vì nhân", "Hung added instead of multiplying", "Có 3 nhóm bằng nhau, mỗi nhóm 7 cây, nên phải tính 7 × 3 = 21.", "There are 3 equal groups of 7 trees, so multiply 7 × 3 = 21.", true),
          o("Hùng không sai chỗ nào", "Hung made no mistake", "3 hàng mỗi hàng 7 cây là 7 + 7 + 7 = 21 cây, không phải 10.", "3 rows of 7 trees is 7 + 7 + 7 = 21 trees, not 10.") // lỗi: không nhận ra lỗi
        ], "Gộp các nhóm bằng nhau phải dùng phép nhân: 7 × 3 = 21 cây.",
        "Joining equal groups requires multiplication: 7 × 3 = 21 trees."),
      /* md-meaning-de3 · vận dụng */
      q("md-meaning-de3", "real-world", "md-meaning", "m3-mul-div", "Cô bán hoa bó 28 bông hồng thành các bó, mỗi bó 4 bông. Cô bó được mấy bó?", "A florist puts 28 roses into bunches of 4 roses each. How many bunches does she make?",
        [
          o("24 bó", "24 bunches", "24 là 28 trừ 4. Chia theo nhóm 4 bông phải dùng phép chia.", "24 is 28 minus 4. Making groups of 4 needs division."), // lỗi: lấy 28 − 4
          o("7 bó", "7 bunches", "Ta chia theo nhóm 4 bông: 28 : 4 = 7 bó hoa.", "Divide into groups of 4 roses: 28 ÷ 4 = 7 bunches.", true),
          o("6 bó", "6 bunches", "4 × 6 = 24, vẫn còn dư 4 bông đủ bó thêm 1 bó nữa.", "4 × 6 = 24, leaving 4 roses for one more bunch."), // lỗi: nhầm bảng chia 4
          o("8 bó", "8 bunches", "8 bó cần 4 × 8 = 32 bông, nhiều hơn 28 bông đang có.", "8 bunches need 4 × 8 = 32 roses, more than 28.") // lỗi: nhầm bảng chia 4
        ], "Chia 28 bông thành từng nhóm 4 bông: 28 : 4 = 7 bó.",
        "Divide 28 roses into groups of 4: 28 ÷ 4 = 7 bunches."),
      /* md-rem-de1 · nhận biết */
      q("md-rem-de1", "compute", "md-rem", "m3-mul-div", "Phép chia 23 : 5 có thương và số dư là bao nhiêu?", "What are the quotient and remainder of 23 ÷ 5?",
        [
          o("Thương 3, dư 8", "Quotient 3, remainder 8", "Số dư 8 lớn hơn 5 nên vẫn chia thêm được một nhóm 5 nữa.", "Remainder 8 is larger than 5, so one more group of 5 fits."), // lỗi: số dư lớn hơn số chia
          o("Thương 5, dư 2", "Quotient 5, remainder 2", "5 × 5 = 25, lớn hơn 23 nên thương không thể là 5.", "5 × 5 = 25 exceeds 23, so the quotient cannot be 5."), // lỗi: nhẩm quá số bị chia
          o("Thương 4, dư 2", "Quotient 4, remainder 2", "5 × 4 = 20 thì đúng. Con tính lại 23 − 20 để tìm số dư.", "5 × 4 = 20 is right. Work out 23 − 20 again to find the remainder."), // lỗi: trừ nhầm số dư
          o("Thương 4, dư 3", "Quotient 4, remainder 3", "5 × 4 = 20, còn thừa 23 − 20 = 3, bé hơn 5.", "5 × 4 = 20, leaving 23 − 20 = 3, less than 5.", true)
        ], "23 : 5 = 4 (dư 3) vì 5 × 4 + 3 = 23 và 3 < 5.",
        "23 ÷ 5 = 4 remainder 3 because 5 × 4 + 3 = 23 and 3 < 5.", FIG["md-rem-de1"]),
      /* md-rem-de2 · thông hiểu */
      q("md-rem-de2", "find-error", "md-rem", "m3-mul-div", "Bình viết 29 : 6 = 3 (dư 11) vì 6 × 3 + 11 = 29. Bình sai đâu?", "Binh writes 29 ÷ 6 = 3 remainder 11 since 6 × 3 + 11 = 29. What is wrong?",
        [
          o("Số dư 11 lớn hơn 6", "Remainder 11 exceeds 6", "Số dư phải bé hơn số chia 6; còn 11 thì chia thêm được 1 nhóm 6 nữa.", "Remainder must be less than 6; 11 makes another group of 6.", true),
          o("Tính sai 6 × 3 + 11", "Computed 6 × 3 + 11 wrong", "6 × 3 + 11 đúng bằng 29, nhưng số dư 11 chưa hợp lệ.", "6 × 3 + 11 equals 29, but remainder 11 is too big."), // lỗi: tưởng sai phép tính kiểm
          o("Phép này phải chia hết", "This must divide evenly", "6 × 4 = 24 và 6 × 5 = 30, nên 29 không chia hết cho 6.", "6 × 4 = 24 and 6 × 5 = 30, so 29 leaves a remainder."), // lỗi: nghĩ 29 chia hết cho 6
          o("Bình làm hoàn toàn đúng", "Binh is completely right", "Số dư luôn phải bé hơn số chia, nên 11 không thể là số dư khi chia 6.", "Remainders must be smaller than the divisor, so 11 cannot stay.") // lỗi: quên điều kiện số dư
        ], "Khi chia cho 6, số dư phải bé hơn 6. Đúng là 29 : 6 = 4 (dư 5).",
        "When dividing by 6, the remainder must be under 6: 29 ÷ 6 = 4 r 5."),
      /* md-rem-de3 · vận dụng */
      q("md-rem-de3", "real-world", "md-rem", "m3-mul-div", "Có 26 quyển vở xếp vào túi, mỗi túi 4 quyển. Xếp được nhiều nhất mấy túi đầy?", "26 notebooks are packed into bags of 4. What is the most full bags possible?",
        [
          o("7 túi", "7 bags", "2 quyển dư chưa đủ làm thành một túi đầy 4 quyển.", "The 2 extra notebooks cannot fill a 4-notebook bag."), // lỗi: tự động cộng 1 khi có dư
          o("5 túi", "5 bags", "5 túi mới dùng 20 quyển, còn 6 quyển đủ xếp thêm 1 túi nữa.", "5 bags use 20 notebooks, leaving 6 for one more full bag."), // lỗi: tìm thương quá nhỏ
          o("6 túi", "6 bags", "26 : 4 = 6 (dư 2). Chỉ có 6 túi đầy, bỏ qua 2 quyển lẻ.", "26 ÷ 4 = 6 r 2. There are 6 full bags; 2 stay out.", true),
          o("22 túi", "22 bags", "22 là 26 trừ 4, không phải phép chia thành túi 4 quyển.", "22 is 26 minus 4, not dividing into bags of 4.") // lỗi: lấy 26 − 4
        ], "26 : 4 = 6 (dư 2). Hỏi túi đầy nên chỉ tính 6 túi.",
        "26 ÷ 4 = 6 r 2. Asking for full bags gives 6 bags."),
      /* thêm 10/12/2026 (nguồn mở đợt 3) · đổi đúng một dữ kiện so với câu a-share của bài */
      q("m3-md-drill-whatif-marbles", "what-if", "md-rem", "m3-mul-div", "20 viên bi chia đều 6 bạn, mỗi bạn 3 viên, dư 2. Nếu thêm 1 viên bi nữa thì sao?", "20 marbles shared among 6 friends give 3 each, 2 left. What if there is 1 more marble?",
        [
          o("Mỗi bạn được 4 viên, hết dư", "Each friend gets 4, none left", "Chưa đúng. Muốn mỗi bạn thêm 1 viên phải có đủ 6 viên dư; ở đây mới có 3 viên dư.", "Not yet. For each friend to get 1 more marble you need 6 leftovers; here there are only 3."),
          o("Mỗi bạn vẫn 3 viên, dư 3", "Still 3 each, with 3 left", "Đúng rồi. 21 : 6 = 3 (dư 3). Số dư tăng từ 2 lên 3 vì 3 vẫn bé hơn 6.", "Right. 21 ÷ 6 = 3 r 3. The remainder grows from 2 to 3 because 3 is still less than 6.", true),
          o("Mỗi bạn 3 viên, vẫn dư 2", "3 each, still 2 left", "Chưa đúng. Viên bi mới không đủ chia cho 6 bạn, vậy nó nằm lại ở đâu?", "Not yet. One extra marble is not enough to share among 6 friends, so where does it stay?"),
          o("Mỗi bạn 4 viên, dư 3", "4 each, 3 left", "Chưa đúng. 4 × 6 = 24, nhiều hơn 21 viên bi đang có.", "Not yet. 4 × 6 = 24, more than the 21 marbles we have.")
        ], "21 : 6 = 3 (dư 3). Vì 3 viên dư vẫn chưa đủ chia đều cho 6 bạn nên mỗi bạn vẫn 3 viên.",
        "21 ÷ 6 = 3 r 3. Because 3 leftovers are not enough for 6 friends, each still gets 3 marbles.", FIG["m3-md-drill-whatif-marbles"]),
      /* fr-equal-de1 · nhận biết */
      q("fr-equal-de1", "explain", "fr-equal", "m3-fractions", "Bốn hình tròn đều chia thành 4 phần, tô 1 phần. Hình nào tô đúng 1/4?", "Four circles are split into 4 parts with 1 shaded. Which shows 1/4?",
        [
          o("Hình A", "Shape A", "Hình A có 4 phần nhưng phần tô màu bé hơn các phần kia.", "Shape A has 4 parts, but the shaded part is smaller."), // lỗi: chỉ đếm đủ 4 phần
          o("Hình B", "Shape B", "Hình B chia thành 4 phần bằng nhau và tô màu 1 phần.", "Shape B is split into 4 equal parts with 1 shaded.", true),
          o("Hình C", "Shape C", "Các phần ở hình C to nhỏ khác nhau nên không gọi là 1/4.", "The parts in Shape C are unequal, so it is not 1/4."), // lỗi: bỏ qua điều kiện bằng nhau
          o("Hình D", "Shape D", "Hình D chia 4 phần không bằng nhau nên phần tô không là 1/4.", "Shape D has unequal parts, so the shaded piece is not 1/4.") // lỗi: chỉ đếm 1 trên 4
        ], "Muốn là 1/4 thì cả hình phải chia thành 4 phần bằng nhau rồi lấy 1 phần.",
        "For 1/4, the whole must be split into 4 equal parts with 1 taken.", FIG["fr-equal-de1"]),
      /* fr-equal-de2 · thông hiểu */
      q("fr-equal-de2", "find-error", "fr-equal", "m3-fractions", "Tờ giấy cắt thành 2 mảnh, một to một nhỏ. Vy gọi mảnh nhỏ là 1/2. Vy sai đâu?", "A paper rectangle is cut into 1 big and 1 small piece. Vy calls the small piece 1/2. Why is that wrong?",
        [
          o("Phải lấy mảnh to hơn", "Must take the bigger piece", "Mảnh to cũng không bằng mảnh nhỏ nên cả hai mảnh đều không phải 1/2.", "Neither piece is 1/2 because the two pieces are not equal."), // lỗi: tưởng mảnh to là 1/2
          o("Phải cắt thành 4 mảnh", "Must cut into 4 pieces", "1/2 chỉ cần 2 phần, nhưng 2 phần đó phải bằng nhau.", "1/2 needs only 2 parts, as long as they are equal."), // lỗi: nhầm số phần của 1/2
          o("Vy nói đúng rồi", "Vy is right", "Cắt thành 2 phần bất kì chưa đủ, hai phần phải bằng nhau mới là 1/2.", "Any 2 pieces are not enough; both halves must be equal."), // lỗi: quên điều kiện bằng nhau
          o("Hai mảnh không bằng nhau", "The pieces are unequal", "Chỉ gọi là 1/2 khi tờ giấy được chia thành 2 phần bằng nhau.", "A piece is 1/2 only when the whole is split into 2 equal parts.", true)
        ], "Một phần hai chỉ dùng khi vật được chia thành 2 phần bằng nhau.",
        "One half only applies when the whole is split into 2 equal parts."),
      /* fr-equal-de3 · vận dụng */
      q("fr-equal-de3", "real-world", "fr-equal", "m3-fractions", "Mẹ cắt bánh chưng thành 5 miếng đều nhau. Con ăn 1 miếng là ăn mấy phần bánh?", "Mum cuts a square banh chung into 5 equal pieces. You eat 1 piece. What fraction did you eat?",
        [
          o("1/5 chiếc bánh", "1/5 of the cake", "Bánh chia thành 5 phần bằng nhau và con ăn 1 phần, tức là 1/5.", "The cake has 5 equal pieces and you ate 1, which is 1/5.", true),
          o("1/4 chiếc bánh", "1/4 of the cake", "4 là số miếng còn lại. Phải đếm tổng cả 5 miếng bằng nhau.", "4 is what stays left. Count all 5 equal pieces in the whole."), // lỗi: đếm số miếng còn lại
          o("1/6 chiếc bánh", "1/6 of the cake", "Mẹ chỉ cắt thành 5 miếng đều nhau chứ không phải 6 miếng.", "Mum cut only 5 equal pieces, not 6."), // lỗi: đếm thừa 1 phần
          o("Không gọi được tên phần", "Cannot name the fraction", "5 miếng đều nhau nên gọi được tên. Con đếm xem có mấy phần bằng nhau, con ăn mấy phần.", "The 5 pieces are equal, so each one has a name. Count the equal parts, then the parts eaten.") // lỗi: nghĩ 5 miếng không gọi được
        ], "Chia thành 5 phần bằng nhau, lấy 1 phần thì được 1/5 chiếc bánh.",
        "Splitting into 5 equal parts and taking 1 gives 1/5 of the cake."),
      /* fr-compare-de1 · nhận biết */
      q("fr-compare-de1", "explain", "fr-compare", "m3-fractions", "Hai dải giấy dài bằng nhau. Dải trên tô 1/2, dải dưới tô 1/4. Phần tô nào dài hơn?", "Two paper strips have equal length. Top strip shades 1/2, bottom shades 1/4. Which shaded part is longer?",
        [
          o("1/4 dài hơn", "1/4 is longer", "Chia thành 4 phần thì mỗi phần bé hơn khi chỉ chia 2 phần.", "Splitting into 4 parts makes each piece smaller than splitting into 2."), // lỗi: thấy 4 lớn hơn 2
          o("Hai phần dài bằng nhau", "Both parts are equal", "Tuy cùng là 1 phần nhưng kích thước mỗi phần khác nhau.", "Both take 1 part, but the size of each part is different."), // lỗi: thấy cùng là 1 phần
          o("1/2 dài hơn", "1/2 is longer", "Cùng một dải giấy, chia 2 phần nên mỗi phần lớn hơn chia 4 phần.", "On the same strip, 2 parts make larger pieces than 4 parts.", true),
          o("Không so sánh được", "Cannot compare them", "Hai dải giấy dài bằng nhau nên ta so sánh được trực tiếp.", "The two strips have equal length, so we can compare them directly.") // lỗi: quên hai dải bằng nhau
        ], "Cùng một cái nguyên, chia càng ít phần thì mỗi phần càng lớn: 1/2 > 1/4.",
        "For the same whole, fewer parts mean larger pieces: 1/2 > 1/4.", FIG["fr-compare-de1"]),
      /* fr-compare-de2 · thông hiểu */
      q("fr-compare-de2", "what-if", "fr-compare", "m3-fractions", "Cái bánh chia đều cho 3 bạn. Nếu thêm 1 bạn cùng chia thì mỗi phần thế nào?", "A cake is shared equally by 3 kids. If 1 more kid joins to share equally, what happens to each piece?",
        [
          o("Mỗi phần to hơn", "Each piece gets bigger", "Nhiều bạn cùng ăn một cái bánh thì phần của mỗi bạn phải nhỏ đi.", "More kids sharing one cake means each piece gets smaller."), // lỗi: nhầm số 4 > 3 nên phần to hơn
          o("Mỗi phần nhỏ lại", "Each piece gets smaller", "Từ 1/3 đổi thành 1/4 chiếc bánh; chia nhiều phần hơn thì mỗi phần nhỏ hơn.", "It changes from 1/3 to 1/4; more equal parts make smaller pieces.", true),
          o("Mỗi phần giữ nguyên", "Each piece stays the same", "Bánh không to thêm mà thêm người chia, nên không thể giữ nguyên phần.", "The cake size stays fixed while more kids share it, so pieces shrink."), // lỗi: không nghĩ số phần đổi
          o("Mỗi bạn được 1/2", "Each gets 1/2", "3 thêm 1 là 4 bạn, nên mỗi bạn nhận 1/4 chiếc bánh.", "3 plus 1 is 4 kids, so each gets 1/4 of the cake.") // lỗi: nhầm 3 + 1 thành 2
        ], "Thêm 1 bạn là 4 bạn cùng chia. Vì 1/4 < 1/3 nên mỗi phần nhỏ lại.",
        "One more kid makes 4 sharers. Since 1/4 < 1/3, each piece gets smaller."),
      /* fr-compare-de3 · vận dụng */
      q("fr-compare-de3", "real-world", "fr-compare", "m3-fractions", "Hai chai nước cam giống hệt nhau. Minh uống 1/3 chai, Hà uống 1/4 chai. Ai uống nhiều hơn?", "Two orange juice bottles are identical. Minh drinks 1/3 bottle, Ha drinks 1/4 bottle. Who drinks more?",
        [
          o("Hà uống nhiều hơn", "Ha drinks more", "4 lớn hơn 3 nhưng 1/4 chai lại ít hơn 1/3 chai.", "4 is greater than 3, yet 1/4 bottle is less than 1/3 bottle."), // lỗi: so 4 > 3
          o("Hai bạn uống bằng nhau", "Both drink the same", "Cùng một chai, chia 3 phần sẽ to hơn chia 4 phần.", "On identical bottles, 1 of 3 parts beats 1 of 4 parts."), // lỗi: thấy cùng là 1 phần
          o("Không biết ai nhiều hơn", "Cannot tell who drank more", "Đề cho hai chai giống hệt nhau nên so sánh được ngay.", "The two bottles are identical, so we can compare right away."), // lỗi: quên hai chai giống nhau
          o("Minh uống nhiều hơn", "Minh drinks more", "Hai chai giống nhau và 1/3 > 1/4, nên Minh uống nhiều hơn Hà.", "With identical bottles and 1/3 > 1/4, Minh drinks more than Ha.", true)
        ], "Hai chai như nhau, 1/3 lớn hơn 1/4 nên Minh uống nhiều hơn.",
        "With identical bottles, 1/3 > 1/4, so Minh drinks more."),
      /* fr-of-de1 · nhận biết */
      q("fr-of-de1", "compute", "fr-of", "m3-fractions", "1/4 của 20 bông hoa là bao nhiêu bông hoa?", "What is 1/4 of 20 flowers?",
        [
          o("5 bông hoa", "5 flowers", "Muốn tìm 1/4 của 20, ta chia 20 cho 4: 20 : 4 = 5 bông.", "To find 1/4 of 20, divide by 4: 20 ÷ 4 = 5 flowers.", true),
          o("16 bông hoa", "16 flowers", "Tìm 1/4 không phải trừ đi 4 mà là chia đều thành 4 phần.", "Finding 1/4 means dividing by 4, not subtracting 4."), // lỗi: lấy 20 − 4
          o("4 bông hoa", "4 flowers", "4 là số phần cần chia, không phải số bông của một phần. Con tính 20 : 4.", "4 is the number of parts, not the flowers in one part. Work out 20 ÷ 4."), // lỗi: chép mẫu số 4
          o("24 bông hoa", "24 flowers", "1/4 của 20 phải bé hơn 20, không thể cộng thêm 4.", "1/4 of 20 must be less than 20, not 20 plus 4.") // lỗi: lấy 20 + 4
        ], "Muốn tìm 1/4 của 20, ta lấy 20 : 4 = 5 bông hoa.",
        "To find 1/4 of 20, calculate 20 ÷ 4 = 5 flowers.", FIG["fr-of-de1"]),
      /* fr-of-de2 · thông hiểu */
      q("fr-of-de2", "find-error", "fr-of", "m3-fractions", "Để tìm 1/3 của 18 quả táo, Tuấn lấy 18 − 3 = 15 quả. Tuấn sai ở đâu?", "To find 1/3 of 18 apples, Tuan calculates 18 − 3 = 15 apples. What is wrong?",
        [
          o("Phải lấy 18 + 3 = 21", "Must add 18 + 3 = 21", "Một phần của 18 quả phải ít hơn 18, không thể cộng thêm.", "A part of 18 apples must be fewer than 18, not more."), // lỗi: chọn phép cộng
          o("Phải lấy 18 × 3 = 54", "Must multiply 18 × 3 = 54", "Nhân 3 là gấp lên 3 lần, còn tìm 1/3 phải chia cho 3.", "Multiplying by 3 triples the amount; 1/3 means dividing by 3."), // lỗi: nhân thay vì chia
          o("Phải chia cho 3, không trừ 3", "Must divide by 3, not subtract 3", "Tìm 1/3 là chia đều thành 3 phần: 18 : 3 = 6 quả táo.", "Finding 1/3 means sharing into 3 equal parts: 18 ÷ 3 = 6 apples.", true),
          o("Tuấn trừ sai 18 − 3", "Tuan subtracted 18 − 3 wrong", "18 − 3 đúng bằng 15, nhưng Tuấn dùng nhầm phép trừ thay vì chia.", "18 − 3 is 15, but Tuan used subtraction instead of division.") // lỗi: tưởng sai phép trừ
        ], "Tìm 1/3 của một số thì chia số đó cho 3: 18 : 3 = 6 quả táo.",
        "To find 1/3 of a number, divide by 3: 18 ÷ 3 = 6 apples."),
      /* fr-of-de3 · vận dụng */
      q("fr-of-de3", "real-world", "fr-of", "m3-fractions", "Rổ có 24 quả quýt. Mẹ biếu bà 1/6 số quýt đó. Mẹ đã biếu bà mấy quả?", "A basket holds 24 tangerines. Mum gives Grandma 1/6 of them. How many tangerines does Grandma get?",
        [
          o("6 quả", "6 tangerines", "6 là số phần chia đều, không phải số quả của một phần. Con tính 24 : 6.", "6 is the number of parts, not the tangerines in one part. Work out 24 ÷ 6."), // lỗi: lấy luôn số 6
          o("18 quả", "18 tangerines", "18 là 24 trừ 6. Tìm 1/6 phải lấy 24 chia cho 6.", "18 is 24 minus 6. Finding 1/6 needs 24 divided by 6."), // lỗi: lấy 24 − 6
          o("3 quả", "3 tangerines", "6 × 3 = 18 chưa bằng 24. Con đọc tiếp bảng nhân 6 cho tới 24.", "6 × 3 = 18 is less than 24. Keep going in the 6 times table until you reach 24."), // lỗi: nhầm bảng chia 6
          o("4 quả", "4 tangerines", "1/6 của 24 là 24 : 6 = 4 quả quýt.", "1/6 of 24 is 24 ÷ 6 = 4 tangerines.", true)
        ], "Mẹ biếu bà số quả quýt là 24 : 6 = 4 quả.",
        "Grandma gets 24 ÷ 6 = 4 tangerines."),
      /* km-convert-de1 · nhận biết */
      q("km-convert-de1", "compute", "km-convert", "m3-km", "3 km bằng bao nhiêu mét?", "How many metres are in 3 km?",
        [
          o("300 m", "300 m", "1 km bằng 1 000 m, không phải 100 m.", "1 km equals 1,000 m, not 100 m."), // lỗi: nhầm 1 km = 100 m
          o("3 000 m", "3,000 m", "1 km = 1 000 m nên 3 km = 3 000 m.", "1 km = 1,000 m, so 3 km = 3,000 m.", true),
          o("30 m", "30 m", "1 km dài 1 000 m nên 3 km phải có ba chữ số 0.", "1 km is 1,000 m, so 3 km has three zeros."), // lỗi: nhầm 1 km = 10 m
          o("30 000 m", "30,000 m", "30 000 m là 30 km, thừa một chữ số 0 so với 3 km.", "30,000 m is 30 km, one zero too many.") // lỗi: thêm thừa một số 0
        ], "Vì 1 km = 1 000 m nên 3 km = 3 000 m.",
        "Since 1 km = 1,000 m, 3 km = 3,000 m.", FIG["km-convert-de1"]),
      /* km-convert-de2 · thông hiểu */
      q("km-convert-de2", "find-error", "km-convert", "m3-km", "Khanh đổi 4 cm = 400 mm vì nghĩ 1 cm = 100 mm. Khanh sai ở đâu?", "Khanh writes 4 cm = 400 mm thinking 1 cm = 100 mm. What is wrong?",
        [
          o("1 cm chỉ bằng 10 mm", "1 cm is only 10 mm", "1 cm = 10 mm nên 4 cm chỉ bằng 40 mm, không phải 400 mm.", "1 cm = 10 mm, so 4 cm = 40 mm, not 400 mm.", true),
          o("1 cm bằng 1 000 mm", "1 cm equals 1,000 mm", "1 m mới bằng 1 000 mm, còn 1 cm chỉ bằng 10 mm.", "1 m equals 1,000 mm, while 1 cm equals 10 mm."), // lỗi: nhầm với 1 m = 1 000 mm
          o("Phải đổi 4 cm = 4 mm", "Must write 4 cm = 4 mm", "1 cm dài gấp 10 lần 1 mm, nên 4 cm = 40 mm.", "1 cm is 10 times 1 mm, so 4 cm = 40 mm."), // lỗi: nhầm cm bằng mm
          o("Khanh đổi đúng rồi", "Khanh converted right", "Trên thước kẻ, giữa hai vạch cm liền nhau chỉ có 10 vạch mm.", "On a ruler, there are only 10 mm marks inside 1 cm.") // lỗi: nhầm 1 cm = 100 mm
        ], "1 cm = 10 mm nên 4 cm = 40 mm. Khanh đã nhầm 1 cm = 100 mm.",
        "1 cm = 10 mm, so 4 cm = 40 mm. Khanh confused 10 with 100."),
      /* km-convert-de3 · vận dụng */
      q("km-convert-de3", "real-world", "km-convert", "m3-km", "Nhà An cách trường 1 km. An đã đi 600 m. An còn phải đi mấy mét nữa?", "An's school is 1 km from home. An has walked 600 m. How many metres are left?",
        [
          o("40 m", "40 m", "1 km = 1 000 m. Con lấy 1 000 − 600 rồi kiểm tra lại số chữ số 0.", "1 km = 1,000 m. Work out 1,000 − 600 and check the number of zeros."), // lỗi: nhầm 1 km = 100 m hoặc trừ thiếu số 0
          o("1 600 m", "1,600 m", "Hỏi quãng đường còn lại nên phải trừ, không cộng thêm 600 m.", "Subtract the distance walked instead of adding 600 m."), // lỗi: cộng thay vì trừ
          o("400 m", "400 m", "Đổi 1 km = 1 000 m, rồi lấy 1 000 − 600 = 400 m.", "Convert 1 km = 1,000 m, then 1,000 − 600 = 400 m.", true),
          o("599 m", "599 m", "Phải đổi 1 km ra 1 000 m trước khi trừ, không lấy 600 − 1.", "Convert 1 km to 1,000 m first; do not do 600 − 1.") // lỗi: lấy 600 − 1 chưa đổi đơn vị
        ], "Đổi 1 km = 1 000 m. Quãng đường còn lại là 1 000 − 600 = 400 m.",
        "1 km = 1,000 m. The remaining distance is 1,000 − 600 = 400 m."),
      /* km-unit-de1 · nhận biết */
      q("km-unit-de1", "explain", "km-unit", "m3-km", "Bề dày một đồng xu hoặc một hạt gạo nên đo bằng đơn vị nào?", "Which unit fits the thickness of a coin or a grain of rice?",
        [
          o("km", "km", "Ki-lô-mét dùng đo quãng đường giữa các nơi, quá lớn so với hạt gạo.", "Kilometres measure long roads, far too big for a grain of rice."), // lỗi: chọn đơn vị đo quãng đường dài
          o("m", "m", "Mét dùng đo chiều cao phòng học hay sân, quá lớn với bề dày đồng xu.", "Metres measure rooms or yards, too big for a coin thickness."), // lỗi: chọn đơn vị đo vật cao
          o("dm", "dm", "Đề-xi-mét dài bằng một gang tay ngắn, lớn hơn nhiều so với hạt gạo.", "A decimetre is about a hand width, much bigger than a grain of rice."), // lỗi: chọn đơn vị lớn hơn cm
          o("mm", "mm", "Mi-li-mét dùng đo các vật rất nhỏ như bề dày đồng xu hay hạt gạo.", "Millimetres measure tiny lengths like a coin thickness or rice grain.", true)
        ], "Vật rất nhỏ như bề dày đồng xu hoặc hạt gạo đo bằng mi-li-mét (mm).",
        "Very small lengths like coin thickness or rice grains use millimetres (mm).", FIG["km-unit-de1"]),
      /* km-unit-de2 · thông hiểu */
      q("km-unit-de2", "find-error", "km-unit", "m3-km", "Long ghi: \"Quãng đường từ Hà Nội đến Hải Phòng dài khoảng 100 m.\" Long sai ở đâu?", "Long writes: \"The road from Hanoi to Hai Phong is about 100 m.\" What is wrong?",
        [
          o("Phải ghi là 100 mm", "Should write 100 mm", "100 mm chỉ dài 10 cm bằng chiếc bút, càng không thể nối hai thành phố.", "100 mm is only 10 cm, far too short between two cities."), // lỗi: chọn đơn vị còn nhỏ hơn
          o("Nhầm đơn vị, phải là km", "Wrong unit, should be km", "Khoảng cách giữa hai thành phố phải đo bằng ki-lô-mét: khoảng 100 km.", "Distance between two cities uses kilometres: about 100 km.", true),
          o("Phải ghi là 100 cm", "Should write 100 cm", "100 cm chỉ bằng 1 m, dài cỡ một sải tay chứ không phải hai thành phố.", "100 cm is just 1 m, far shorter than a city-to-city road."), // lỗi: chọn đơn vị đo vật ngắn
          o("Long ghi đúng rồi", "Long wrote it right", "100 m chỉ cỡ chiều dài một sân bóng, không thể đi từ Hà Nội tới Hải Phòng.", "100 m is only about a football pitch, not between two cities.") // lỗi: không ước lượng được 100 m
        ], "Khoảng cách giữa hai thành phố rất xa nên dùng ki-lô-mét (km), không dùng mét.",
        "Distances between cities are long, so we use kilometres (km), not metres."),
      /* km-unit-de3 · vận dụng */
      q("km-unit-de3", "real-world", "km-unit", "m3-km", "Con muốn đo chiều cao cánh cửa lớp học. Con chọn số đo nào hợp lí nhất?", "You want to measure a classroom door height. Which measurement makes the most sense?",
        [
          o("2 m", "2 m", "Cánh cửa lớp cao khoảng 2 m, cao hơn người lớn một chút là hợp lí.", "A classroom door is about 2 m tall, slightly taller than an adult.", true),
          o("2 km", "2 km", "2 km là quãng đường đi bộ hàng chục phút, quá cao với cánh cửa.", "2 km is a long walk, far too tall for a door."), // lỗi: nhầm m sang km
          o("2 cm", "2 cm", "2 cm chỉ bằng bề ngang hai đốt ngón tay, quá bé với cánh cửa.", "2 cm is just two finger widths, tiny for a door."), // lỗi: nhầm m sang cm
          o("2 mm", "2 mm", "2 mm chỉ bằng bề dày đồng xu, không thể là chiều cao cánh cửa.", "2 mm is a coin thickness, impossible for a door height.") // lỗi: nhầm m sang mm
        ], "Cánh cửa lớp học cao khoảng 2 m là hợp lí nhất trong các số đo.",
        "About 2 m is the only sensible height for a classroom door."),
      /* ex-left-de1 · nhận biết */
      q("ex-left-de1", "compute", "ex-left", "m3-expressions", "Giá trị của biểu thức 18 − 6 + 4 là bao nhiêu?", "What is the value of the expression 18 − 6 + 4?",
        [
          o("8", "8", "Chỉ có cộng và trừ thì tính từ trái sang phải, không cộng 6 + 4 trước.", "With only + and −, calculate left to right; do not add 6 + 4 first."), // lỗi: tính 6 + 4 trước rồi lấy 18 − 10
          o("12", "12", "18 − 6 = 12 mới là bước đầu, con cần cộng thêm 4 nữa.", "18 − 6 = 12 is only step one; remember to add 4."), // lỗi: quên cộng 4
          o("16", "16", "Tính từ trái sang phải: 18 − 6 = 12, rồi 12 + 4 = 16.", "Work left to right: 18 − 6 = 12, then 12 + 4 = 16.", true),
          o("28", "28", "Có dấu trừ ở 18 − 6 nên phải bớt 6 trước, không cộng 18 + 6.", "There is a minus sign in 18 − 6, so subtract 6 first.") // lỗi: đổi dấu trừ thành dấu cộng
        ], "Biểu thức chỉ có cộng và trừ nên tính từ trái sang phải: 18 − 6 + 4 = 12 + 4 = 16.",
        "With only addition and subtraction, go left to right: 18 − 6 + 4 = 12 + 4 = 16.", FIG["ex-left-de1"]),
      /* ex-left-de2 · thông hiểu */
      q("ex-left-de2", "find-error", "ex-left", "m3-expressions", "Huy tính 24 : 3 × 2 = 24 : 6 = 4. Huy sai ở đâu?", "Huy calculates 24 ÷ 3 × 2 = 24 ÷ 6 = 4. What is Huy's mistake?",
        [
          o("Tính sai 3 × 2", "Multiplied 3 × 2 wrong", "3 × 2 đúng bằng 6, nhưng ở đây không được nhân 3 × 2 trước.", "3 × 2 is 6, but multiplying 3 × 2 first breaks the order rule."), // lỗi: tưởng sai bảng nhân
          o("Tính sai 24 : 6", "Divided 24 ÷ 6 wrong", "24 : 6 đúng bằng 4, nhưng Huy đã làm sai thứ tự phép tính ngay bước đầu.", "24 ÷ 6 is 4, yet Huy used the wrong order at the first step."), // lỗi: tưởng sai phép chia
          o("Huy làm đúng rồi", "Huy did it right", "Chỉ có nhân và chia phải tính từ trái sang phải, không làm nhân trước.", "With only × and ÷, calculate left to right instead of × first."), // lỗi: nghĩ luôn nhân trước chia
          o("Không tính từ trái sang phải", "Did not go left to right", "Phải tính từ trái sang phải: 24 : 3 = 8, rồi 8 × 2 = 16.", "Work left to right: 24 ÷ 3 = 8, then 8 × 2 = 16.", true)
        ], "Biểu thức chỉ có nhân và chia thì tính từ trái sang phải: 24 : 3 × 2 = 8 × 2 = 16.",
        "With only multiplication and division, go left to right: 24 ÷ 3 × 2 = 8 × 2 = 16."),
      /* ex-left-de3 · vận dụng */
      q("ex-left-de3", "real-world", "ex-left", "m3-expressions", "Mẹ có 50 000 đ, tiêu 20 000 đ rồi chia đều phần còn lại cho 3 con. Biểu thức nào đúng?", "Mum has 50,000 VND, spends 20,000 VND, then shares the rest equally among 3 kids. Which expression fits?",
        [
          o("50 000 − 20 000 : 3", "50,000 − 20,000 ÷ 3", "Không có ngoặc thì phải chia 20 000 : 3 trước, sai với ý trừ trước rồi mới chia.", "Without brackets, 20,000 ÷ 3 happens first instead of subtracting first."), // lỗi: quên dấu ngoặc
          o("(50 000 − 20 000) : 3", "(50,000 − 20,000) ÷ 3", "Dấu ngoặc giúp tính tiền còn lại 50 000 − 20 000 trước, rồi chia đều cho 3.", "Brackets find the remaining money first, then divide equally by 3.", true),
          o("(50 000 + 20 000) : 3", "(50,000 + 20,000) ÷ 3", "Tiêu 20 000 đồng thì tiền giảm đi, phải dùng dấu trừ.", "Spending 20,000 VND reduces the money, so use subtraction."), // lỗi: cộng thay vì trừ tiền đã tiêu
          o("(50 000 − 20 000) × 3", "(50,000 − 20,000) × 3", "Chia đều cho 3 con phải dùng phép chia cho 3, không nhân 3.", "Sharing equally among 3 kids needs division by 3, not multiplication.") // lỗi: nhân thay vì chia
        ], "Cần tìm số tiền còn lại trước nên đặt phép trừ trong ngoặc: (50 000 − 20 000) : 3 = 10 000 đồng.",
        "Put subtraction in brackets first: (50,000 − 20,000) ÷ 3 = 10,000 VND."),
      /* pa-which-de1 · nhận biết */
      q("pa-which-de1", "explain", "pa-which", "m3-perimeter-area", "Con muốn mua dây ruy băng dán kín quanh mép khung ảnh hình chữ nhật. Con cần tính gì?", "You want ribbon to go all around the edge of a rectangular photo frame. What do you calculate?",
        [
          o("Chu vi khung ảnh", "Perimeter of the frame", "Dây ruy băng chạy quanh đường viền ngoài nên cần tính chu vi.", "Ribbon runs around the outer border, so calculate the perimeter.", true),
          o("Diện tích khung ảnh", "Area of the frame", "Diện tích đo phần mặt bên trong, còn dây ruy băng chỉ dán quanh mép.", "Area measures the inside surface, while ribbon goes around the edge."), // lỗi: nhầm viền với phần bề mặt
          o("Chiều dài khung ảnh", "Length of the frame", "Một cạnh dài không đủ dán hết cả bốn cạnh xung quanh khung ảnh.", "One length is not enough to go around all four sides."), // lỗi: chỉ đo một cạnh
          o("Chiều rộng khung ảnh", "Width of the frame", "Cần độ dài cả bốn cạnh quanh mép chứ không chỉ một chiều rộng.", "You need all four outer edges, not just one width.") // lỗi: chỉ đo một cạnh
        ], "Đo độ dài đường viền bao quanh hình là tính chu vi.",
        "Measuring the length around the outer edge is finding the perimeter.", FIG["pa-which-de1"]),
      /* pa-which-de2 · thông hiểu */
      q("pa-which-de2", "find-error", "pa-which", "m3-perimeter-area", "Muốn biết cần mấy viên gạch 1 cm² lát kín mặt bàn, Sơn tính chu vi. Sai đâu?", "To count 1 cm² tiles needed to cover a small tabletop, Son finds its perimeter. What is wrong?",
        [
          o("Phải cộng thêm 4 cạnh", "Must add 4 sides", "Cộng 4 cạnh chính là chu vi, chỉ đo mép bàn chứ không đo mặt bàn.", "Adding 4 sides is perimeter, which measures only the border."), // lỗi: nhắc lại cách tính chu vi
          o("Sơn làm đúng rồi", "Son is right", "Lát gạch phủ kín bề mặt bên trong nên phải tính diện tích.", "Tiling covers the inside surface, so Son needs area instead."), // lỗi: nhầm chu vi với diện tích
          o("Chỉ cần đo chiều dài", "Just measure the length", "Phải biết cả dài và rộng để tính diện tích mặt bàn.", "You need both length and width to find the surface area."), // lỗi: bỏ qua chiều rộng
          o("Lát kín mặt phải tính diện tích", "Covering a surface needs area", "Chu vi chỉ đo mép quanh bàn; lát kín bề mặt cần tính diện tích.", "Perimeter measures the edge; covering the whole surface needs area.", true)
        ], "Phủ kín bề mặt bằng các ô vuông là bài toán tính diện tích, không phải chu vi.",
        "Covering a surface with unit squares is an area problem, not perimeter."),
      /* pa-which-de3 · vận dụng */
      q("pa-which-de3", "real-world", "pa-which", "m3-perimeter-area", "Cô giáo lắp kính mặt cửa sổ và đóng nẹp quanh mép. Mua nẹp gỗ cần tính gì?", "A teacher buys glass to cover a window and wood trim around its edge. What does the wood trim need?",
        [
          o("Diện tích cửa sổ", "Area of the window", "Kính lắp kín mặt mới cần diện tích, còn nẹp gỗ chạy quanh mép cần chu vi.", "Glass needs area, while wood trim around the edge needs perimeter."), // lỗi: nhầm phần kính với phần nẹp
          o("Cả diện tích và chu vi", "Both area and perimeter", "Câu hỏi chỉ hỏi riêng phần nẹp gỗ quanh mép, nên chỉ cần tính chu vi.", "The question asks only about the outer trim, so only perimeter is needed."), // lỗi: gộp hai yêu cầu
          o("Chu vi cửa sổ", "Perimeter of the window", "Nẹp gỗ chạy dọc bốn cạnh quanh mép cửa sổ nên cần tính chu vi.", "Wood trim runs along the four outer edges, so calculate perimeter.", true),
          o("Không cần tính cả hai", "Neither is needed", "Muốn mua đủ độ dài nẹp gỗ quanh mép thì phải tính chu vi cửa sổ.", "To buy enough trim for the border, you must find the perimeter.") // lỗi: bỏ qua đo đạc
        ], "Kính lắp kín bề mặt cần diện tích, còn nẹp gỗ viền quanh mép cần chu vi.",
        "Glass covering the surface needs area; trim around the edge needs perimeter."),
      /* sy-axis-de1 · nhận biết */
      q("sy-axis-de1", "explain", "sy-axis", "m3-symmetry", "Hình nào dưới đây có đường nét đứt là đường đối xứng (gấp theo đường đó hai nửa khớp khít)?", "In which shape is the dashed line a line of symmetry (both halves match when folded)?",
        [
          o("Hình A", "Shape A", "Gấp hình chữ nhật theo đường chéo thì hai góc không trùng nhau, không khớp khít.", "Folding a rectangle along a diagonal makes the corners miss each other."), // lỗi: tưởng đường chéo hình chữ nhật là đường đối xứng
          o("Hình B", "Shape B", "Gấp hình trái tim theo đường dọc chính giữa, hai nửa đè khít lên nhau.", "Folding the heart along its centre vertical line matches both halves exactly.", true),
          o("Hình C", "Shape C", "Đường ngang lệch gần đáy chia hình thành hai phần to nhỏ khác nhau.", "The off-centre line splits the triangle into two unequal parts."), // lỗi: thấy đường thẳng đi qua hình
          o("Hình D", "Shape D", "Chữ F có hai nét ngang quay sang phải, gấp đôi sẽ không khớp.", "The letter F sticks out only to the right, so halves do not match.") // lỗi: nhầm chữ cái có đối xứng
        ], "Đường đối xứng chia hình thành hai nửa gấp lại khớp khít lên nhau, chỉ có hình B đúng.",
        "A line of symmetry folds a shape into two matching halves; only Shape B works.", FIG["sy-axis-de1"]),
      /* sy-axis-de2 · thông hiểu */
      q("sy-axis-de2", "find-error", "sy-axis", "m3-symmetry", "Trang gấp hình chữ nhật 8 × 4 cm theo đường chéo rồi gọi là đường đối xứng. Sai đâu?", "Trang folds an 8 cm by 4 cm rectangle along its diagonal and calls it a line of symmetry. Why is that wrong?",
        [
          o("Hình chữ nhật không có đường đối xứng", "A rectangle has no symmetry line", "Hình chữ nhật vẫn có 2 đường đối xứng đi qua trung điểm các cạnh đối.", "A rectangle has 2 lines of symmetry through the midpoints of opposite sides."), // lỗi: phủ nhận mọi đường đối xứng
          o("Hai nửa có diện tích khác nhau", "The two halves differ in area", "Hai tam giác vẫn bằng nhau, nhưng khi gấp theo đường chéo chúng không đè khít nhau.", "The two triangles have equal area, yet they do not overlap when folded."), // lỗi: tưởng hai tam giác không bằng nhau
          o("Gấp theo đường chéo hai nửa bị lệch", "Folding along the diagonal misaligns halves", "Vì dài 8 cm khác rộng 4 cm nên khi gấp theo đường chéo hai góc không trùng nhau.", "Since 8 cm differs from 4 cm, folding along the diagonal leaves corners mismatched.", true),
          o("Trang nói hoàn toàn đúng", "Trang is completely right", "Chỉ hình vuông mới gấp khớp theo đường chéo, còn hình chữ nhật dài hơn rộng thì không.", "Only a square folds evenly along its diagonal, not a longer rectangle.") // lỗi: nhầm hình chữ nhật với hình vuông
        ], "Hình chữ nhật không phải hình vuông thì gấp theo đường chéo hai nửa sẽ bị lệch nhau.",
        "For a non-square rectangle, folding along a diagonal does not line up the halves."),
      /* sy-axis-de3 · vận dụng */
      q("sy-axis-de3", "real-world", "sy-axis", "m3-symmetry", "Gấp đôi giấy, vẽ nửa con bướm sát nếp gấp rồi cắt. Khi mở ra, nếp gấp là gì?", "You fold coloured paper in half, draw half a butterfly on the fold, and cut it out. What is the fold?",
        [
          o("Chu vi con bướm", "Perimeter of the butterfly", "Chu vi là đường viền ngoài cùng, còn nếp gấp chạy dọc chính giữa con bướm.", "Perimeter is the outer edge, while the fold runs down the middle."), // lỗi: nhầm đường giữa với đường viền
          o("Diện tích con bướm", "Area of the butterfly", "Diện tích là phần bề mặt tờ giấy, không phải đường thẳng nếp gấp.", "Area is the flat surface, not the straight crease line."), // lỗi: nhầm đường với bề mặt
          o("Tâm hình tròn", "Centre of a circle", "Tâm là một điểm, còn nếp gấp là một đường thẳng chia đôi con bướm.", "A centre is a single point, whereas the fold is a straight line."), // lỗi: nhầm đường thẳng với một điểm
          o("Đường đối xứng của con bướm", "Line of symmetry of the butterfly", "Hai cánh bướm hai bên nếp gấp giống hệt nhau và gấp lại đè khít lên nhau.", "Both wings match across the crease and overlap exactly when folded.", true)
        ], "Cắt hình từ giấy gấp đôi luôn tạo ra hình đối xứng nhận nếp gấp làm đường đối xứng.",
        "Cutting folded paper always makes a symmetric shape with the fold as its symmetry line."),
      /* sy-solid-de1 · nhận biết */
      q("sy-solid-de1", "explain", "sy-solid", "m3-symmetry", "Khối nào có 6 mặt đều là hình vuông bằng nhau?", "Which solid has 6 faces that are all equal squares?",
        [
          o("Khối cầu", "Sphere", "Khối cầu tròn đều, không có mặt phẳng hình vuông nào.", "A sphere is completely round and has no flat square faces."), // lỗi: nhầm mặt cong với mặt vuông
          o("Khối trụ", "Cylinder", "Khối trụ có 2 đáy hình tròn và mặt xung quanh cong, không có mặt vuông.", "A cylinder has 2 round bases and a curved side, no squares."), // lỗi: nhầm đáy tròn với hình vuông
          o("Khối hộp chữ nhật dài", "Long rectangular prism", "Khối hộp chữ nhật dài có các mặt là hình chữ nhật, không phải 6 hình vuông bằng nhau.", "A long rectangular prism has rectangular faces, not 6 equal squares."), // lỗi: nhầm mặt chữ nhật với hình vuông
          o("Khối lập phương", "Cube", "Khối lập phương có 6 mặt đều là hình vuông bằng nhau, giống con xúc xắc.", "A cube has 6 equal square faces, just like a die.", true)
        ], "Khối lập phương có 6 mặt đều là hình vuông bằng nhau.",
        "A cube is the solid whose 6 faces are all equal squares.", FIG["sy-solid-de1"]),
      /* sy-solid-de2 · thông hiểu */
      q("sy-solid-de2", "what-if", "sy-solid", "m3-symmetry", "Con đặt một lon sữa hình khối trụ nằm ngang trên bàn rồi đẩy nhẹ. Lon sữa sẽ thế nào?", "You lay a cylinder-shaped milk can on its side on a table and push gently. What happens?",
        [
          o("Lon sữa lăn được", "The milk can rolls", "Khối trụ có mặt xung quanh cong nên đặt nằm ngang sẽ lăn được.", "A cylinder has a curved side, so laying it sideways lets it roll.", true),
          o("Lon sữa chỉ trượt, không lăn", "It only slides, never rolls", "Chỉ khi đặt đứng trên đáy phẳng lon mới trượt; đặt nằm ngang mặt cong sẽ lăn.", "Standing on its flat base it slides, but sideways its curved surface rolls."), // lỗi: nhầm với khối hộp
          o("Lon sữa đứng yên không nhúc nhích", "It stays completely still", "Mặt cong của khối trụ lăn rất dễ khi đẩy nhẹ trên mặt bàn phẳng.", "The curved side of a cylinder rolls easily when gently pushed."), // lỗi: bỏ qua lực đẩy
          o("Lon sữa lăn theo mọi hướng như bóng", "It rolls in all directions like a ball", "Chỉ khối cầu mới lăn theo mọi hướng; khối trụ chỉ lăn thẳng theo mặt cong.", "Only a sphere rolls in every direction; a cylinder rolls straight.") // lỗi: nhầm khối trụ với khối cầu
        ], "Khối trụ có mặt xung quanh cong nên khi đặt nằm ngang sẽ lăn thẳng được.",
        "A cylinder has a curved side, so it rolls straight when laid sideways."),
      /* sy-solid-de3 · vận dụng */
      q("sy-solid-de3", "real-world", "sy-solid", "m3-symmetry", "Trên bàn có hộp sữa, quả bóng đá, lon nước ngọt và xúc xắc. Vật nào dạng khối cầu?", "On a table are a milk carton, football, soda can, and die. Which one is a sphere?",
        [
          o("Hộp sữa giấy", "Milk carton", "Hộp sữa giấy có các mặt phẳng và cạnh góc, là dạng khối hộp chữ nhật.", "A milk carton has flat faces and edges; it is a rectangular prism."), // lỗi: nhầm khối hộp chữ nhật với khối cầu
          o("Quả bóng đá", "Football", "Quả bóng đá tròn đều và lăn được theo mọi hướng, có dạng khối cầu.", "A football is completely round and rolls any way, like a sphere.", true),
          o("Lon nước ngọt", "Soda can", "Lon nước ngọt có hai đáy phẳng hình tròn, là dạng khối trụ.", "A soda can has two flat circular ends; it is a cylinder."), // lỗi: nhầm khối trụ với khối cầu
          o("Con xúc xắc", "Die", "Con xúc xắc có 6 mặt hình vuông phẳng, là dạng khối lập phương.", "A die has 6 flat square faces; it is a cube.") // lỗi: nhầm khối lập phương với khối cầu
        ], "Quả bóng đá tròn đều ở mọi phía nên có dạng khối cầu.",
        "A football is round in every direction, so it has the shape of a sphere."),
      /* ch-make-de1 · nhận biết */
      q("ch-make-de1", "explain", "ch-make", "m3-chance", "Hộp có 4 bi xanh và 2 bi đỏ. Cần bỏ viên nào để chắc chắn lấy được bi xanh?", "A box has 4 blue and 2 red marbles. Which marbles must you remove so picking blue is certain?",
        [
          o("Bỏ ra 1 viên bi đỏ", "Remove 1 red marble", "Còn 1 viên bi đỏ trong hộp thì vẫn có thể lấy trúng bi đỏ.", "With 1 red marble left, you could still pick red."), // lỗi: vẫn để sót 1 bi đỏ
          o("Bỏ ra 2 viên bi xanh", "Remove 2 blue marbles", "Bỏ bi xanh đi thì bi đỏ vẫn còn trong hộp, chưa thể chắc chắn lấy bi xanh.", "Removing blue still leaves red inside, so blue is not certain."), // lỗi: bỏ nhầm màu cần giữ
          o("Bỏ ra cả 2 viên bi đỏ", "Remove both red marbles", "Khi trong hộp chỉ còn toàn bi xanh thì lấy 1 viên chắc chắn là bi xanh.", "When only blue marbles remain, picking one is certain to be blue.", true),
          o("Thêm 2 viên bi xanh nữa", "Add 2 more blue marbles", "Dù có nhiều bi xanh hơn, miễn còn bi đỏ thì vẫn chưa chắc chắn.", "Even with more blue marbles, red is still inside, so it is not certain.") // lỗi: tưởng nhiều hơn là chắc chắn
        ], "Muốn chắc chắn lấy được bi xanh thì hộp chỉ được chứa bi xanh, nên bỏ hết 2 bi đỏ.",
        "To be certain of picking blue, only blue may stay, so remove both red marbles.", FIG["ch-make-de1"]),
      /* ch-make-de2 · thông hiểu */
      q("ch-make-de2", "what-if", "ch-make", "m3-chance", "Túi có 5 thẻ số 2. Thêm 1 thẻ số 5 thì khả năng rút số 2 đổi thế nào?", "A bag has 5 cards with number 2. If you add one card with 5, how does drawing a 2 change?",
        [
          o("Vẫn chắc chắn rút trúng số 2", "Still certain to draw a 2", "Có thêm thẻ số 5 nên con có thể rút trúng số 5, không còn chắc chắn.", "With a 5 card inside, you might draw 5, so 2 is no longer certain."), // lỗi: tưởng nhiều hơn vẫn chắc chắn
          o("Đổi từ chắc chắn sang có thể", "Changes from certain to possible", "Trước kia chỉ có số 2 nên chắc chắn; nay có cả số 5 nên chỉ là có thể.", "Before, only 2s existed so it was certain; now 5 is there, so it is possible.", true),
          o("Đổi sang không thể rút số 2", "Changes to impossible to draw 2", "Trong túi vẫn còn 5 thẻ số 2 nên vẫn có thể rút trúng số 2.", "Five 2-cards are still in the bag, so drawing a 2 is still possible."), // lỗi: nhầm có thể với không thể
          o("Chắc chắn rút trúng số 5", "Certain to draw a 5", "Chỉ có 1 thẻ số 5 cùng 5 thẻ số 2 nên rút số 5 chỉ là có thể.", "There is only one 5 among five 2s, so drawing 5 is only possible.") // lỗi: nhầm thêm vào là chắc chắn
        ], "Thêm 1 thẻ khác loại làm việc rút số 2 đổi từ chắc chắn sang có thể.",
        "Adding a different card changes drawing 2 from certain to possible."),
      /* ch-make-de3 · vận dụng */
      q("ch-make-de3", "real-world", "ch-make", "m3-chance", "Hộp có 3 bút chì và 4 cục tẩy. Cần làm gì để bốc trúng bút chì là không thể?", "A teacher wants drawing a pencil to be impossible. The box has 3 pencils and 4 erasers. What should she do?",
        [
          o("Lấy hết 3 bút chì ra", "Take out all 3 pencils", "Không còn bút chì nào trong hộp thì việc bốc trúng bút chì là không thể.", "With no pencils left in the box, drawing a pencil is impossible.", true),
          o("Lấy ra 2 bút chì", "Take out 2 pencils", "Còn lại 1 bút chì trong hộp thì vẫn có thể bốc trúng bút chì.", "With 1 pencil still inside, drawing a pencil remains possible."), // lỗi: để sót 1 bút chì
          o("Thêm 4 cục tẩy nữa", "Add 4 more erasers", "Dù cục tẩy rất nhiều, còn bút chì trong hộp thì vẫn có thể bốc trúng.", "Even with many erasers, any pencil left inside can still be drawn."), // lỗi: tưởng ít đi thành không thể
          o("Lấy hết 4 cục tẩy ra", "Take out all 4 erasers", "Lấy hết tẩy thì hộp chỉ còn bút chì, khi đó bốc trúng bút chì lại thành chắc chắn.", "Removing all erasers leaves only pencils, making drawing a pencil certain.") // lỗi: nhầm chắc chắn với không thể
        ], "Muốn một việc không thể xảy ra thì không còn đồ vật đó trong hộp, nên lấy hết 3 bút chì ra.",
        "For an event to be impossible, none of that item can remain, so remove all 3 pencils."),
      /* thêm 10/12/2026 (nguồn mở đợt 3) · đổi đúng một dữ kiện so với câu c-kind của bài */
      q("m3-ch-drill-whatif-add-yellow", "what-if", "ch-make", "m3-chance", "Hộp có 2 bi đỏ và 3 bi xanh. Nếu thêm 1 bi vàng, lấy được bi vàng đổi thế nào?", "A box has 2 red and 3 blue marbles. Add 1 yellow. Getting yellow changes how?",
        [
          o("Vẫn không thể", "Still impossible", "Chưa đúng. Hộp đã có 1 bi vàng nên con hoàn toàn có thể bốc trúng bi vàng.", "Not yet. The box now has 1 yellow marble, so you can pick yellow."),
          o("Từ không thể thành có thể", "Impossible to possible", "Đúng rồi. Trước không có bi vàng nên không thể; thêm 1 bi vàng thì đã có thể bốc trúng.", "Right. Before, there was no yellow so it was impossible; with 1 yellow added, it is possible.", true),
          o("Thành chắc chắn", "Becomes certain", "Chưa đúng. Hộp vẫn còn 2 bi đỏ và 3 bi xanh nên con vẫn có thể bốc trúng màu khác.", "Not yet. There are still 2 red and 3 blue marbles, so you could pick another colour."),
          o("Từ có thể thành chắc chắn", "Possible to certain", "Chưa đúng. Lúc đầu hộp không có bi vàng nên là không thể, chưa phải có thể.", "Not yet. At first there was no yellow at all, so it was impossible, not possible.") // lỗi: quên rằng lúc đầu không có bi vàng
        ], "Lúc đầu không có bi vàng nên không thể. Thêm 1 bi vàng vào hộp cùng các màu khác thì thành có thể.",
        "With no yellow at first, it is impossible. Adding 1 yellow alongside other colours makes it possible.", FIG["m3-ch-drill-whatif-add-yellow"])
      ] }
  ];

  if (KL.drills) KL.drills.register('toan3', KL.toan3FinalDrills);
  if (typeof module !== 'undefined' && module.exports) module.exports = KL.toan3FinalDrills;
})(typeof window === 'undefined' ? globalThis : window);

/* Bộ luyện Vật lí 9 (KHTN 9, Kết nối tri thức): 31 kĩ năng, mỗi kĩ năng 2 câu (de1 thông hiểu, de2 vận dụng), 62 câu, chia thành 6 bộ.
 * Phủ mọi kĩ năng p9-… của js/skill-map.js; chỉ dùng điều đã dạy trong lessons/p9-*. Số liệu tự đặt đều ghi "giả sử" hoặc là số của bài toán.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/vatly6-on-tap.js: mỗi bộ là một trang luyện, mỗi kĩ năng một nhóm.
 * Hình: khung rộng 400, chữ cỡ 20, số đo vẽ đúng tỉ lệ, nhãn có cả vi và en, hình không ghi đáp án.
 * Chi tiết cần đo lại mang thuộc tính data-m. Kiểm: tests/drills-vatly9-on-tap.test.js.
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
  function fig(id, h, body, vi, en) {
    FIG[id] = { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + rect(1, 1, 398, h - 2, '#f8fafc', '', GREY, 12) + body + '</svg>', alt: { vi: vi, en: en } };
  }
  /** Bảng: xs là mép trái các cột (thêm mép phải cuối cùng); ô là chuỗi hoặc [vi, en]; số thập phân tự đổi dấu. */
  function table(id, xs, rows, vi, en) {
    var s = '', H = 38, y0 = 12, R = xs[xs.length - 1];
    rows.forEach(function (r, i) {
      if (i === 0) s += rect(xs[0], y0, R - xs[0], H, '#dbeafe');
      s += line(xs[0], y0 + (i + 1) * H, R, y0 + (i + 1) * H, GREY, 1.5);
      r.forEach(function (c, k) {
        if (c) s += cell((xs[k] + xs[k + 1]) / 2, y0 + i * H + 26, c);
      });
    });
    fig(id, rows.length * 38 + 24, s, vi, en);
  }
  /** Nhãn một dòng; "1,6 m" tự thành "1.6 m" ở tiếng Anh. */
  function cell(x, y, c, color, anchor) {
    return Array.isArray(c) ? sw(x, y, c[0], c[1], color, anchor) : sw(x, y, c, c.replace(/(\d),(\d)/g, '$1.$2'), color, anchor);
  }
  /** Trục đồ thị: X(v), Y(v) đổi số ra toạ độ; vạch chia ở xt, yt. */
  function chart(x0, y0, kx, ky, xt, yt, xl, yl) {
    var X = function (v) { return x0 + kx * v; }, Y = function (v) { return y0 - ky * v; }, xm = X(xt[xt.length - 1]), ym = Y(yt[yt.length - 1]), s = '';
    xt.forEach(function (v) { if (v) s += line(X(v), y0, X(v), ym, GREY, 1.5); s += cell(X(v), y0 + 24, String(v).replace('.', ',')); });
    yt.forEach(function (v) { if (v) { s += line(x0, Y(v), xm, Y(v), GREY, 1.5) + tag(x0 - 8, Y(v) + 7, String(v).replace(/(\d)(\d{3})$/, '$1 $2'), '', INK, 'end'); } });
    s += line(x0, y0, xm + 8, y0, INK, 3, 'axisX') + line(x0, y0, x0, ym - 8, INK, 3, 'axisY') + sw((x0 + xm) / 2, y0 + 50, xl[0], xl[1]) + sw(14, 28, yl[0], yl[1], INK, 'start');
    return { s: s, X: X, Y: Y };
  }
  /** Điện trở nằm ngang (chữ ở trên) hay nằm dọc, tâm (x; y). */
  function resistor(x, y, label) { return rect(x - 32, y - 11, 64, 22, '#fef3c7', 'resistor', INK) + tag(x, y - 20, label); }
  /** Nguồn điện nằm ngang, tâm (x; y). */
  function battery(x, y, label) { return rect(x - 7, y - 4, 14, 8, '#f8fafc') + line(x - 7, y - 20, x - 7, y + 20, INK, 3) + line(x + 7, y - 10, x + 7, y + 10, INK, 6) + (label ? tag(x, y + 44, label) : ''); }
  var DEG = Math.PI / 180;

  /* ---------- Hình từng câu ---------- */
  table('p9-me-forms-de1', [40, 120, 250, 360], [[['Xe', 'Cart'], ['Khối lượng', 'Mass'], ['Tốc độ', 'Speed']], ['1', '120 kg', '4 m/s'], ['2', '80 kg', '5 m/s'], ['3', '60 kg', '6 m/s'], ['4', '40 kg', '7 m/s']],
    'Bảng bốn xe. Xe 1: 120 kg, 4 m/s. Xe 2: 80 kg, 5 m/s. Xe 3: 60 kg, 6 m/s. Xe 4: 40 kg, 7 m/s.',
    'Table of four carts. Cart 1: 120 kg, 4 m/s. Cart 2: 80 kg, 5 m/s. Cart 3: 60 kg, 6 m/s. Cart 4: 40 kg, 7 m/s.');

  // Nhà có tầng hầm: 1 m = 30 px.
  (function () {
    var s = rect(20, 160, 210, 64, '#e2e8f0') + line(20, 40, 230, 40, SOFT, 5, 'floor') + line(20, 160, 390, 160, '#15803d', 5, 'yard') + line(20, 220, 230, 220, SOFT, 5, 'base') +
      line(20, 40, 20, 220, SOFT, 4) + rect(50, 14, 40, 24, '#d97706', 'box', INK) +
      arrow(160, 100, 160, 43, INK) + arrow(160, 100, 160, 157, INK) + tag(170, 107, '4 m', '', INK, 'start') + arrow(160, 190, 160, 163, INK) + arrow(160, 190, 160, 217, INK) + tag(170, 197, '2 m', '', INK, 'start') +
      sw(242, 47, 'Sàn tầng trên', 'Upper floor', INK, 'start') + sw(280, 150, 'Mặt sân', 'Yard', INK, 'start') + sw(242, 227, 'Sàn hầm', 'Basement', INK, 'start');
    fig('p9-me-forms-de2', 242, s,
      'Ngôi nhà cắt dọc. Thùng sách nằm trên sàn tầng trên. Sàn tầng trên cao hơn mặt sân 4 m. Sàn hầm thấp hơn mặt sân 2 m.',
      'A house cut open. A box of books is on the upper floor. The upper floor is 4 m above the yard. The basement floor is 2 m below the yard.');
  })();

  table('p9-me-transfer-de1', [40, 140, 250, 360], [[['Điểm', 'Point'], ['Wt (J)', 'PE (J)'], ['Wđ (J)', 'KE (J)']], ['P', '50', '0'], ['Q', '20', '30'], ['R', '35', '15'], ['S', '10', '32']],
    'Bảng thế năng Wt và động năng Wđ. P: 50 J và 0 J. Q: 20 J và 30 J. R: 35 J và 15 J. S: 10 J và 32 J.',
    'Table of potential energy PE and kinetic energy KE. P: 50 J and 0 J. Q: 20 J and 30 J. R: 35 J and 15 J. S: 10 J and 32 J.');

  (function () {
    var s = poly([[10, 170], [170, 170], [380, 65], [380, 190], [10, 190]], '#d6d3d1') + line(10, 170, 170, 170, DARK, 4) + line(170, 170, 380, 65, DARK, 4, 'ramp') +
      rect(24, 122, 62, 36, '#f59e0b', 'truck', INK) + rect(86, 134, 24, 24, '#60a5fa', '', INK) + circle(42, 160, 9, INK) + circle(94, 160, 9, INK) + arrow(24, 100, 104, 100, RED) + tag(64, 86, '20 m/s', '', RED) +
      line(170, 170, 372, 170, SOFT, 2, '', true) + arrow(330, 130, 330, 93, INK) + arrow(330, 130, 330, 167, INK) + tag(318, 142, 'h = ?', '', INK, 'end');
    fig('p9-me-apply-de2', 206, s,
      'Xe tải chạy 20 m/s trên đường bằng, phía trước là đoạn đường dốc lên. Độ cao h đo thẳng đứng, chưa biết.',
      'A truck moving at 20 m/s on a level road, with an uphill ramp ahead. The vertical height h is unknown.');
  })();

  (function () {
    var c = chart(76, 200, 30, 0.12, [0, 2, 4, 6, 8, 10], [0, 400, 800, 1200], ['Thời gian (s)', 'Time (s)'], ['Công (J)', 'Work (J)']);
    fig('p9-wp-power-de1', 262, c.s + line(c.X(0), c.Y(0), c.X(4), c.Y(1200), BLUE, 4, 'X') + line(c.X(0), c.Y(0), c.X(8), c.Y(1200), RED, 4, 'Y') + tag(c.X(4), c.Y(1200) - 8, 'X', '', BLUE) + tag(c.X(8), c.Y(1200) - 8, 'Y', '', RED),
      'Đồ thị công theo thời gian, hai đường thẳng từ gốc. Máy X đạt 1 200 J ở giây thứ 4. Máy Y đạt 1 200 J ở giây thứ 8.',
      'Work against time, two straight lines from the origin. Machine X reaches 1 200 J at 4 s. Machine Y reaches 1 200 J at 8 s.');
  })();

  table('p9-pc-period-de1', [20, 120, 220, 310, 385], [[['Con lắc', 'No.'], 'L', ['Quả nặng', 'Bob'], ['Góc', 'Angle']], ['1', '0,5 m', '100 g', '5°'], ['2', '1 m', '100 g', '5°'], ['3', '0,5 m', '200 g', '8°'], ['4', '0,8 m', '200 g', '5°']],
    'Bảng bốn con lắc. 1: dài 0,5 m, quả 100 g, lệch 5°. 2: dài 1 m, quả 100 g, lệch 5°. 3: dài 0,5 m, quả 200 g, lệch 8°. 4: dài 0,8 m, quả 200 g, lệch 5°.',
    'Table of four pendulums. 1: 0.5 m long, 100 g bob, 5°. 2: 1 m, 100 g, 5°. 3: 0.5 m, 200 g, 8°. 4: 0.8 m, 200 g, 5°.');

  // Bốn xích đu: 1 m = 22 px.
  (function () {
    var s = line(20, 20, 380, 20, DARK, 6);
    [['1,6 m', 1.6], ['2,56 m', 2.56], ['3,2 m', 3.2], ['6,4 m', 6.4]].forEach(function (b, i) {
      var x = 60 + 93 * i, y = 20 + 22 * b[1];
      s += line(x, 20, x, y, SOFT, 3, 'rope' + (i + 1)) + circle(x, y, 11, ORANGE, 'rider' + (i + 1)) + line(x - 16, y + 13, x + 16, y + 13, INK, 5) + cell(x, 206, b[0]) + tag(x, 232, String(i + 1), '', BLUE);
    });
    fig('p9-pc-use-de2', 246, s,
      'Bốn xích đu đánh số 1 đến 4, chiều dài L lần lượt là 1,6 m, 2,56 m, 3,2 m và 6,4 m.',
      'Four swings numbered 1 to 4 with lengths L of 1.6 m, 2.56 m, 3.2 m and 6.4 m.');
  })();

  // Bốn hình tia sáng vào nước, góc tới 50°.
  (function () {
    var s = '';
    [50, 68, 35, -35].forEach(function (r, i) {
      var x = 105 + 190 * (i % 2), y = 78 + 134 * (i > 1 ? 1 : 0), a = at(x, y, 62, -50), b = at(x, y, 58, 180 - r);
      s += rect(x - 85, y, 170, 58, GLASS) + line(x - 85, y, x + 85, y, BLUE, 3) + line(x, y - 58, x, y + 56, SOFT, 2, '', true) + arrow(a[0], a[1], x, y, RED, 'in' + (i + 1)) + arrow(x, y, b[0], b[1], RED, 'out' + (i + 1)) + tag(x + 68, y - 38, String(i + 1), '', BLUE);
    });
    fig('p9-rf-law-de1', 280, s,
      'Bốn hình, phần dưới là nước, nét đứt là pháp tuyến, tia tới từ phía trên bên trái. Hình 1: tia đi thẳng tiếp. Hình 2: tia ngả ra xa pháp tuyến, sang phải. Hình 3: tia ngả vào gần pháp tuyến, sang phải. Hình 4: tia đi xuống phía bên trái.',
      'Four pictures with water below and a dashed normal; the ray comes from the upper left. 1: it goes straight on. 2: it bends away from the normal, to the right. 3: it bends toward the normal, to the right. 4: it goes down to the left.');
  })();

  // Tia tới hợp mặt nước 35°, tia trong nước hợp mặt nước 52°.
  (function () {
    var x = 200, y = 118, a = at(x, y, 130, -55), b = at(x, y, 105, 180 - 38);
    function arc(r, d1, d2, name) { var p = at(x, y, r, d1), q1 = at(x, y, r, d2); return '<path data-m="' + name + '" d="M' + f(p[0]) + ' ' + f(p[1]) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(q1[0]) + ' ' + f(q1[1]) + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>'; }
    fig('p9-rf-law-de2', 236, rect(12, y, 376, 106, GLASS) + line(12, y, 388, y, BLUE, 3) + arrow(a[0], a[1], x, y, RED, 'in') + arrow(x, y, b[0], b[1], RED, 'out') +
      arc(44, -90, -55, 'arcIn') + arc(36, 90, 142, 'arcOut') + tag(130, 104, '35°') + tag(262, 150, '52°') + sw(376, 40, 'Không khí', 'Air', SOFT, 'end') + sw(28, 206, 'Nước', 'Water', '#1d4ed8', 'start'),
      'Tia sáng đi từ không khí vào nước. Góc giữa tia trong không khí và mặt nước là 35°. Góc giữa tia trong nước và mặt nước là 52°.',
      'A light ray goes from air into water. The angle between the ray in air and the water surface is 35°. The angle between the ray in water and the surface is 52°.');
  })();

  table('p9-rf-index-de1', [40, 150, 360], [[['Chất', 'Material'], ['Tốc độ ánh sáng', 'Speed of light']], ['P', '240 000 km/s'], ['Q', '150 000 km/s'], ['R', '200 000 km/s']],
    'Bảng tốc độ ánh sáng trong ba chất. P: 240 000 km/s. Q: 150 000 km/s. R: 200 000 km/s.',
    'Speed of light in three materials. P: 240 000 km/s. Q: 150 000 km/s. R: 200 000 km/s.');

  // Tia từ chim tới mắt người lặn; điểm tới tìm theo định luật khúc xạ (n = 1,33).
  (function () {
    var B = [310, 36], E = [90, 206], y = 124, lo = E[0], hi = B[0];
    for (var k = 0; k < 60; k++) { var x = (lo + hi) / 2, si = (B[0] - x) / Math.hypot(B[0] - x, y - B[1]), sr = (x - E[0]) / Math.hypot(x - E[0], E[1] - y); if (si > 1.33 * sr) lo = x; else hi = x; }
    fig('p9-rf-apply-de2', 246, rect(12, y, 376, 110, GLASS) + line(12, y, 388, y, BLUE, 3) + arrow(B[0], B[1], x, y, RED, 'in') + arrow(x, y, E[0], E[1], RED, 'out') +
      line(330, 48, 386, 48, '#92400e', 6) + '<ellipse cx="322" cy="34" rx="17" ry="11" fill="' + DARK + '"/>' + circle(308, 26, 8, DARK) + poly([[301, 24], [292, 28], [301, 30]], ORANGE) + poly([[336, 30], [356, 24], [338, 40]], DARK) +
      '<ellipse cx="82" cy="208" rx="13" ry="8" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + circle(84, 208, 5, INK) + sw(330, 78, 'Chim', 'Bird', INK, 'start') + sw(60, 215, 'Mắt', 'Eye', INK, 'end'),
      'Con chim đậu trên cành phía trên mặt nước. Tia sáng từ con chim tới mặt nước thì gãy, rồi đi tới mắt người lặn ở dưới nước.',
      'A bird sits on a branch above the water. A light ray from the bird bends at the water surface and reaches the eye of a diver under the water.');
  })();

  table('p9-tr-total-de1', [14, 60, 320, 386], [['', ['Đường đi của tia', 'Path of the ray'], ['i', 'i']], ['1', ['Không khí → thuỷ tinh', 'Air → glass'], '60°'], ['2', ['Thuỷ tinh → không khí', 'Glass → air'], '30°'], ['3', ['Nước → không khí', 'Water → air'], '40°'], ['4', ['Thuỷ tinh → không khí', 'Glass → air'], '50°']],
    'Bảng bốn tia. Tia 1: không khí sang thuỷ tinh, góc tới 60°. Tia 2: thuỷ tinh sang không khí, 30°. Tia 3: nước sang không khí, 40°. Tia 4: thuỷ tinh sang không khí, 50°.',
    'Table of four rays. Ray 1: air to glass, angle 60°. Ray 2: glass to air, 30°. Ray 3: water to air, 40°. Ray 4: glass to air, 50°.');

  // Lăng kính góc đỉnh 40°, đáy ở dưới; ba chiết suất cách xa nhau để ba tia tách rõ.
  (function () {
    var A = [130, 26], h = 140, w = h * Math.tan(20 * DEG), P = [A, [A[0] + w, A[1] + h], [A[0] - w, A[1] + h]], c = Math.cos(20 * DEG), sn = Math.sin(20 * DEG), s = '';
    function bend(d, n, k) { var ci = d[0] * n[0] + d[1] * n[1], ct = Math.sqrt(1 - k * k * (1 - ci * ci)); return [k * d[0] + (ct - k * ci) * n[0], k * d[1] + (ct - k * ci) * n[1]]; }
    var a = [A[0] - 62 * Math.tan(20 * DEG), A[1] + 62], d0 = [Math.cos(-20 * DEG), Math.sin(-20 * DEG)];
    [1.5, 1.65, 1.8].forEach(function (n, i) {
      var d = bend(d0, [c, sn], 1 / n), u = 0; // mặt vào có pháp tuyến (cos 20°; sin 20°) hướng vào trong
      u = ((a[1] - A[1]) * Math.tan(20 * DEG) - (a[0] - A[0])) / (d[0] - d[1] * Math.tan(20 * DEG));
      var b = [a[0] + d[0] * u, a[1] + d[1] * u], e = bend(d, [c, -sn], n), v = (330 - b[0]) / e[0], g = [330, b[1] + e[1] * v];
      s += line(a[0], a[1], b[0], b[1], SOFT, 2) + line(b[0], b[1], g[0], g[1], SOFT, 3, 'ray' + (i + 1)) + tag(350, g[1] + 7, String(i + 1), '', BLUE);
    });
    fig('p9-tr-prism-de1', 210, poly(P, GLASS, 'prism', BLUE) + arrow(a[0] - 80 * d0[0], a[1] - 80 * d0[1], a[0], a[1], DARK, 'in') + s + line(330, 20, 330, 192, INK, 5) + sw(130, 192, 'Đáy', 'Base') + sw(318, 36, 'Màn', 'Screen', INK, 'end'),
      'Chùm sáng hẹp đi vào lăng kính có đáy ở dưới, tách thành ba tia tới màn. Ba vệt đánh số từ trên xuống là 1, 2, 3.',
      'A narrow beam enters a prism with its base at the bottom and splits into three rays that reach a screen. The spots are numbered 1, 2, 3 from top to bottom.');
  })();

  table('p9-lr-tools-de1', [14, 48, 196, 388], [['', ['Dụng cụ', 'Tool'], ['Dùng để', 'Used to']], ['1', ['Phễu chiết', 'Sep. funnel'], ['Tách dầu, nước', 'Split oil, water']], ['2', ['Điện kế', 'Galvanometer'], ['Đo điện trở', 'Find resistance']], ['3', ['Bát sứ', 'China dish'], ['Cô cạn nước muối', 'Dry salty water']], ['4', ['Lọ tối màu', 'Dark bottle'], ['Đựng AgNO₃', 'Store AgNO₃']]],
    'Bảng của Quân. Dòng 1: phễu chiết, tách dầu và nước. Dòng 2: điện kế, đo điện trở. Dòng 3: bát sứ, cô cạn nước muối. Dòng 4: lọ tối màu, đựng AgNO₃.',
    'Quan’s table. Row 1: separating funnel, split oil and water. Row 2: galvanometer, find resistance. Row 3: china dish, dry salty water. Row 4: dark bottle, store AgNO₃.');

  (function () {
    var s = circle(200, 118, 52, '#e2e8f0', '', INK) + arrow(200, 118, 200, 164, RED, 'knob', 5) + sw(200, 206, 'Tắt', 'Off');
    [[-115, '2 V', 'end'], [-45, '20 V', 'end'], [45, '200 V', 'start'], [115, '200 mA', 'start']].forEach(function (b) { var p = at(200, 118, 56, b[0]), q1 = at(200, 118, 68, b[0]), r = at(200, 118, 76, b[0]); s += line(p[0], p[1], q1[0], q1[1], INK, 4) + tag(r[0], r[1] + 7, b[1], '', INK, b[2]); });
    fig('p9-lr-tools-de2', 222, s, 'Núm xoay của đồng hồ đa năng có bốn thang 2 V, 20 V, 200 V, 200 mA. Núm đang ở chữ Tắt.', 'The dial of a multimeter with four ranges: 2 V, 20 V, 200 V and 200 mA. The knob points to Off.');
  })();

  (function () {
    var c = chart(62, 180, 5, 1.5, [0, 10, 20, 30, 40, 50, 60], [0, 30, 60, 90], ['Nhiệt độ nước (°C)', 'Water temperature (°C)'], ['Thời gian tan (s)', 'Time to dissolve (s)']), s = c.s;
    [[20, 90], [30, 60], [40, 45], [50, 35]].forEach(function (p) { s += circle(c.X(p[0]), c.Y(p[1]), 7, RED, 'dot'); });
    fig('p9-lr-report-de2', 244, s, 'Đồ thị thời gian đường tan theo nhiệt độ nước, có bốn điểm đo: 20 °C là 90 s, 30 °C là 60 s, 40 °C là 45 s, 50 °C là 35 s.',
      'Time for sugar to dissolve against water temperature, with four points: 90 s at 20 °C, 60 s at 30 °C, 45 s at 40 °C, 35 s at 50 °C.');
  })();

  // Thấu kính chưa rõ loại: d = 160, ảnh ảo d′ = 61,5 (ứng với tiêu cự 100 px).
  (function () {
    var y = 140, L = 270, d = 160, k = 100 / 260;
    fig('p9-ln-rays-de1', 176, line(16, y, 384, y, SOFT, 2) + rect(L - 18, 24, 36, 136, '#e0f2fe', 'lens', BLUE, 6) + tag(L, 88, '?', '', BLUE) + arrow(L - d, y, L - d, y - 90, INK, 'object', 5) + arrow(L - d * k, y, L - d * k, y - 90 * k, RED, 'image', 5) +
      sw(L - d, y - 98, 'Vật', 'Object') + sw(L - d * k, y - 44, 'Ảnh', 'Image', RED),
      'Vật là mũi tên đen hướng lên. Ảnh là mũi tên đỏ hướng lên, thấp hơn vật, nằm giữa vật và thấu kính. Loại thấu kính để dấu hỏi.',
      'The object is a black upward arrow. The image is a red upward arrow, shorter, between the object and the lens. The type of lens is a question mark.');
  })();

  // Bốn chỗ đặt vật: 1 cm = 5 px, tiêu cự 20 cm.
  (function () {
    var y = 100, L = 350, s = line(16, y, 384, y, SOFT, 2) + '<ellipse data-m="lens" cx="350" cy="100" rx="11" ry="66" fill="' + GLASS + '" stroke="' + BLUE + '" stroke-width="2.5"/>' + circle(L - 100, y, 5, RED, 'F') + tag(L - 100, y - 12, 'F', '', RED);
    [60, 40, 30, 15].forEach(function (d, i) { s += arrow(L - 5 * d, y, L - 5 * d, y - 48, INK, 'at' + (i + 1), 4) + tag(L - 5 * d, y - 56, String(i + 1), '', BLUE) + tag(L - 5 * d, y + 26, String(d)); });
    fig('p9-ln-rays-de2', 190, s + sw(180, 172, 'Khoảng cách tới thấu kính (cm)', 'Distance to the lens (cm)'),
      'Thấu kính hội tụ và bốn chỗ đặt vật ở cùng một bên. Chỗ 1 cách thấu kính 60 cm, chỗ 2 cách 40 cm, chỗ 3 cách 30 cm, chỗ 4 cách 15 cm. Tiêu điểm F nằm giữa chỗ 3 và chỗ 4.',
      'A converging lens and four places for the object on one side. Place 1 is 60 cm away, place 2 is 40 cm, place 3 is 30 cm, place 4 is 15 cm. The focal point F is between places 3 and 4.');
  })();

  table('p9-ln-magnifier-de2', [30, 130, 250, 370], [[['Bạn', 'Name'], ['Kính', 'Glass'], ['Cách tem', 'To stamp']], ['An', '10x', '4 cm'], [['Bình', 'Binh'], '5x', '7 cm'], ['Chi', '2,5x', '8 cm'], [['Dũng', 'Dung'], '12,5x', '3 cm']],
    'Bảng kính lúp và khoảng cách từ kính tới con tem. An: kính 10x, 4 cm. Bình: kính 5x, 7 cm. Chi: kính 2,5x, 8 cm. Dũng: kính 12,5x, 3 cm.',
    'Magnifiers and their distances to the stamp. An: 10x, 4 cm. Binh: 5x, 7 cm. Chi: 2.5x, 8 cm. Dung: 12.5x, 3 cm.');

  // Thấu kính tụt 26 px so với trục của chữ F và màn; d = d′ = 150 px.
  (function () {
    var y = 108, k = 26, s = line(20, y, 384, y, SOFT, 2, 'axis', true) + '<ellipse data-m="lens" cx="200" cy="' + (y + k) + '" rx="11" ry="46" fill="' + GLASS + '" stroke="' + BLUE + '" stroke-width="2.5"/>' + circle(200, y + k, 4, INK, 'center');
    [-34, 0, 34].forEach(function (o1) { s += line(50, y, 200, y + k + o1, ORANGE, 2.5) + line(200, y + k + o1, 350, y + 2 * k, ORANGE, 2.5); });
    s += path([[50, y + 20], [50, y - 18], [68, y - 18]], RED, 5, 'letter') + line(50, y - 2, 63, y - 2, RED, 5) + line(350, y - 40, 350, y + 40, INK, 7, 'screen') + circle(350, y + 2 * k, 6, RED, 'image') +
      t(54, 30, 'Chữ F', 'Letter F') + t(200, 30, 'Thấu kính', 'Lens') + t(350, 30, 'Màn', 'Screen');
    fig('p9-lf-method-de2', 200, s,
      'Chữ F và màn nằm trên một trục nét đứt. Tâm thấu kính nằm thấp hơn trục ấy. Các tia sáng từ chữ F qua thấu kính gặp nhau ở phía dưới mép màn.',
      'The letter F and the screen are on one dashed axis. The centre of the lens is below that axis. Rays from the letter meet below the edge of the screen.');
  })();

  table('p9-lf-compute-de1', [40, 150, 255, 360], [[['Lần', 'Trial'], 'd (mm)', 'd′ (mm)'], ['1', '123', '118'], ['2', '121', '117'], ['3', '122', '119']],
    'Bảng ba lần đo. Lần 1: d = 123 mm, d′ = 118 mm. Lần 2: d = 121 mm, d′ = 117 mm. Lần 3: d = 122 mm, d′ = 119 mm.',
    'Table of three trials. Trial 1: d = 123 mm, d′ = 118 mm. Trial 2: d = 121 mm, d′ = 117 mm. Trial 3: d = 122 mm, d′ = 119 mm.');

  // Thước của giá: 1 mm = 0,68 px.
  (function () {
    var X = function (v) { return 26 + 0.68 * v; }, s = rect(12, 106, 376, 40, '#fef3c7', '', '#b45309', 4);
    for (var k = 0; k <= 25; k++) s += line(X(20 * k), 106, X(20 * k), k % 5 ? 114 : 121, INK, k % 5 ? 1.5 : 3, k % 5 ? '' : 'mm' + 20 * k) + (k % 5 ? '' : tag(X(20 * k), 140, String(20 * k)));
    s += rect(X(40) - 3, 50, 6, 56, DARK, 'object') + path([[X(40) - 8, 46], [X(40) - 8, 18], [X(40) + 8, 18]], RED, 5) + line(X(40) - 8, 31, X(40) + 4, 31, RED, 5) + sw(X(40) + 20, 38, 'Vật ở vạch 40', 'Object at 40', INK, 'start') + sw(200, 172, 'mm', 'mm');
    fig('p9-lf-compute-de2', 188, s, 'Thước của giá quang học ghi từ 0 đến 500 mm. Vật là chữ F đặt ở vạch 40. Chưa đặt thấu kính và màn.', 'The ruler of an optical bench from 0 to 500 mm. The object, a letter F, is at 40. The lens and screen are not placed yet.');
  })();

  table('p9-oh-law-de1', [20, 120, 208, 296, 384], [[['Vật', 'Item'], '2 V', '4 V', '6 V'], ['P', '0,3 A', '0,3 A', '0,3 A'], ['Q', '0,2 A', '0,3 A', '0,35 A'], ['R', '0,1 A', '0,2 A', '0,3 A'], ['S', '0,2 A', '0,3 A', '0,4 A']],
    'Bảng cường độ dòng điện ở 2 V, 4 V, 6 V. P: 0,3 A, 0,3 A, 0,3 A. Q: 0,2 A, 0,3 A, 0,35 A. R: 0,1 A, 0,2 A, 0,3 A. S: 0,2 A, 0,3 A, 0,4 A.',
    'Currents at 2 V, 4 V, 6 V. P: 0.3 A, 0.3 A, 0.3 A. Q: 0.2 A, 0.3 A, 0.35 A. R: 0.1 A, 0.2 A, 0.3 A. S: 0.2 A, 0.3 A, 0.4 A.');

  function loop() { return path([[60, 60], [340, 60], [340, 160], [60, 160], [60, 60]], INK, 3); }
  fig('p9-oh-circuits-de1', 220, loop() + resistor(140, 60, 'R₁ = 7 Ω') + resistor(260, 60, 'R₂ = 13 Ω') + circle(340, 110, 20, '#fff', 'ammeter', INK) + tag(340, 117, 'A') + cell(312, 117, '0,3 A', RED, 'end') + battery(200, 160, 'U = ?'),
    'Mạch điện có nguồn, điện trở R₁ = 7 Ω, điện trở R₂ = 13 Ω và ampe kế nối thành một vòng. Ampe kế chỉ 0,3 A. Hiệu điện thế nguồn chưa biết.',
    'A circuit with a source, R₁ = 7 Ω, R₂ = 13 Ω and an ammeter in one loop. The ammeter reads 0.3 A. The source voltage is unknown.');

  fig('p9-oh-circuits-de2', 246, path([[60, 50], [340, 50], [340, 190], [60, 190], [60, 50]], INK, 3) + line(60, 120, 340, 120, INK, 3) + resistor(170, 50, '10 Ω') + resistor(170, 120, '15 Ω') + rect(262, 114, 22, 12, '#f8fafc', 'gap') + line(264, 110, 270, 130, RED, 4) + line(276, 110, 282, 130, RED, 4) + sw(273, 100, 'Đứt', 'Broken', RED) + battery(200, 190, '6 V'),
    'Nguồn 6 V nuôi hai nhánh song song: nhánh trên có điện trở 10 Ω, nhánh dưới có điện trở 15 Ω. Nhánh 15 Ω bị đứt một chỗ.',
    'A 6 V source feeds two parallel branches: 10 Ω on top and 15 Ω below. The 15 Ω branch is broken at one point.');

  fig('p9-ep-power-de2', 220, loop() + resistor(140, 60, '10 Ω') + resistor(260, 60, '20 Ω') + battery(200, 160, '15 V'),
    'Mạch điện có nguồn 15 V, dây nung 10 Ω và dây nung 20 Ω nối thành một vòng.', 'A circuit with a 15 V source, a 10 Ω heating wire and a 20 Ω heating wire in one loop.');

  table('p9-ep-energy-de1', [16, 160, 270, 386], [[['Máy', 'Device'], ['Công suất', 'Power'], ['Mỗi ngày', 'Each day']], [['Bếp từ', 'Cooktop'], '1 500 W', ['40 phút', '40 min']], [['Máy giặt', 'Washer'], '500 W', ['1 giờ', '1 h']], [['Tivi', 'TV'], '90 W', ['6 giờ', '6 h']], [['Tủ lạnh', 'Fridge'], '60 W', ['24 giờ', '24 h']]],
    'Bảng dùng điện mỗi ngày. Bếp từ: 1 500 W, 40 phút. Máy giặt: 500 W, 1 giờ. Tivi: 90 W, 6 giờ. Tủ lạnh: 60 W, 24 giờ.',
    'Daily use of electricity. Cooktop: 1 500 W, 40 minutes. Washer: 500 W, 1 hour. TV: 90 W, 6 hours. Fridge: 60 W, 24 hours.');

  table('p9-pb-wh-de1', [40, 130, 230, 360], [[['Bộ pin', 'Pack'], 'V', 'mAh'], ['1', '3,7', '10 000'], ['2', '7,4', '4 000'], ['3', '11,1', '3 500'], ['4', '14,8', '2 400']],
    'Bảng bốn bộ pin. 1: 3,7 V, 10 000 mAh. 2: 7,4 V, 4 000 mAh. 3: 11,1 V, 3 500 mAh. 4: 14,8 V, 2 400 mAh.',
    'Table of four battery packs. 1: 3.7 V, 10 000 mAh. 2: 7.4 V, 4 000 mAh. 3: 11.1 V, 3 500 mAh. 4: 14.8 V, 2 400 mAh.');

  table('p9-pb-safety-de1', [14, 90, 170, 280, 388], [[['Khách', 'Person'], ['Số cục', 'Count'], ['Mỗi cục', 'Each'], ['Để ở', 'Kept in']], ['1', '3', '37 Wh', ['Xách tay', 'Cabin']], ['2', '2', '74 Wh', ['Xách tay', 'Cabin']], ['3', '1', '37 Wh', ['Ký gửi', 'Hold']], ['4', '1', '170 Wh', ['Xách tay', 'Cabin']]],
    'Bảng sạc dự phòng của bốn khách. Khách 1: 3 cục 37 Wh, xách tay. Khách 2: 2 cục 74 Wh, xách tay. Khách 3: 1 cục 37 Wh, ký gửi. Khách 4: 1 cục 170 Wh, xách tay.',
    'Power banks of four passengers. 1: three of 37 Wh, in the cabin. 2: two of 74 Wh, in the cabin. 3: one of 37 Wh, in the hold. 4: one of 170 Wh, in the cabin.');

  (function () {
    var c = chart(40, 170, 46, 14, [0, 1, 2, 3, 4, 5, 6, 7], [0], ['Thời gian (s)', 'Time (s)'], ['Số đường sức từ qua cuộn dây', 'Field lines through the coil']);
    fig('p9-ia-induction-de1', 236, c.s.replace(/<line data-m="axisY"[^>]*>/, '') + line(40, 170, 40, 42, INK, 3, 'axisY') + path([[0, 2], [2, 8], [5, 8], [7, 2]].map(function (p) { return [c.X(p[0]), c.Y(p[1])]; }), BLUE, 4, 'flux'),
      'Đồ thị số đường sức từ qua cuộn dây theo thời gian. Từ giây 0 đến 2 đường đi lên, từ giây 2 đến 5 nằm ngang, từ giây 5 đến 7 đi xuống.',
      'Number of field lines through the coil against time. The line goes up from 0 to 2 s, is level from 2 to 5 s and goes down from 5 to 7 s.');
  })();

  (function () {
    var p = [], s = '', X = function (v) { return 40 + 800 * v; };
    for (var k = 0; k <= 80; k++) p.push([X(0.4 * k / 80), 104 - 56 * Math.sin(4 * Math.PI * k / 80)]);
    [0.1, 0.2, 0.3, 0.4].forEach(function (v) { s += line(X(v), 42, X(v), 166, GREY, 1.5, 'tick') + cell(X(v), 190, String(v).replace('.', ',')); });
    fig('p9-ia-induction-de2', 230, s + line(40, 104, 380, 104, INK, 3) + line(40, 170, 40, 40, INK, 3) + tag(40, 190, '0') + path(p, BLUE, 4, 'wave') + sw(14, 28, 'Cường độ dòng điện', 'Current', INK, 'start') + sw(200, 216, 'Thời gian (s)', 'Time (s)'),
      'Đồ thị cường độ dòng điện theo thời gian, dạng sóng đều, vẽ từ 0 đến 0,4 s. Mỗi chu kì gồm một phần trên trục và một phần dưới trục.',
      'Current against time, an even wave drawn from 0 to 0.4 s. Each cycle has one part above the axis and one part below it.');
  })();

  table('p9-es-renew-de2', [30, 120, 250, 370], [[['Cách', 'Way'], ['Khoai', 'Potatoes'], ['Gas dùng', 'Gas used']], ['1', ['Chín', 'Cooked'], '60 g'], ['2', ['Còn sống', 'Raw'], '25 g'], ['3', ['Chín', 'Cooked'], '50 g'], ['4', ['Chín', 'Cooked'], '40 g']],
    'Bảng bốn cách luộc khoai. Cách 1: chín, 60 g gas. Cách 2: còn sống, 25 g gas. Cách 3: chín, 50 g gas. Cách 4: chín, 40 g gas.',
    'Four ways to boil potatoes. Way 1: cooked, 60 g of gas. Way 2: still raw, 25 g. Way 3: cooked, 50 g. Way 4: cooked, 40 g.');

  table('p9-rs-conditions-de1', [30, 110, 240, 370], [[['Lúc', 'Moment'], ['Nắng (W/m²)', 'Sun (W/m²)'], ['Mặt pin', 'Panel']], ['1', '1 000', '35 °C'], ['2', '1 000', '60 °C'], ['3', '600', '30 °C'], ['4', '400', '25 °C']],
    'Bảng bốn lúc. Lúc 1: nắng 1 000 W/m², mặt pin 35 °C. Lúc 2: 1 000 W/m², 60 °C. Lúc 3: 600 W/m², 30 °C. Lúc 4: 400 W/m², 25 °C.',
    'Four moments. 1: sunlight 1 000 W/m², panel 35 °C. 2: 1 000 W/m², 60 °C. 3: 600 W/m², 30 °C. 4: 400 W/m², 25 °C.');

  // Hai tấm pin, mỗi tấm 3 nhóm, mỗi nhóm 8 ô; lá che kín ô.
  (function () {
    var s = '';
    [['X', 16, [[1, 0, 1], [1, 1, 2]]], ['Y', 210, [[0, 0, 1], [2, 1, 2]]]].forEach(function (b) {
      for (var g = 0; g < 3; g++) {
        var x = b[1] + g * 60;
        s += rect(x, 16, 54, 104, '#fff', 'group' + b[0], ORANGE, 3);
        for (var k = 0; k < 8; k++) s += rect(x + 4 + 24 * (k % 2), 20 + 24 * Math.floor(k / 2), 22, 22, '#1e40af');
      }
      b[2].forEach(function (l) { s += '<ellipse data-m="leaf' + b[0] + '" cx="' + (b[1] + l[0] * 60 + 15 + 24 * l[1]) + '" cy="' + (31 + 24 * l[2]) + '" rx="14" ry="13" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>'; });
      s += sw(b[1] + 87, 150, 'Tấm ' + b[0], 'Panel ' + b[0]);
    });
    fig('p9-rs-conditions-de2', 166, s,
      'Hai tấm pin, mỗi tấm có 3 nhóm tế bào viền cam. Tấm X có hai chiếc lá ở nhóm giữa. Tấm Y có một chiếc lá ở nhóm trái và một chiếc lá ở nhóm phải.',
      'Two panels, each with 3 cell groups outlined in orange. Panel X has two leaves on the middle group. Panel Y has one leaf on the left group and one on the right group.');
  })();

  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: một câu hiểu bài, một câu vận dụng.', en: 'Two questions per skill: one to check understanding, one to apply it.' };
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }

  /* ---------- Các bộ câu hỏi ---------- */
  KL.vatly9OnTapDrills = [
    {
      id: 'vatly9-co-nang-cong-con-lac',
      title: { vi: 'Vật lí 9 · Cơ năng, công, công suất và con lắc', en: 'Physics 9 · Mechanical energy, work, power and pendulums' },
      goal: GOAL,
      reviews: ['p9-mechanical-energy', 'p9-work-power', 'p9-pendulum-clock'],
      levels: [
        lv('p9-me-forms', 'Động năng và thế năng', 'Kinetic and potential energy'),
        lv('p9-me-transfer', 'Chuyển hoá và bảo toàn cơ năng', 'Energy changes and conservation'),
        lv('p9-me-apply', 'Vận dụng cơ năng', 'Using mechanical energy'),
        lv('p9-wp-work', 'Công cơ học', 'Mechanical work'),
        lv('p9-wp-power', 'Công suất', 'Power'),
        lv('p9-pc-period', 'Chu kì con lắc', 'Pendulum period'),
        lv('p9-pc-use', 'Chỉnh đồng hồ, đẩy xích đu', 'Adjusting clocks, pushing swings')
      ],
      questions: [
        q('p9-me-forms-de1', 'compute', 'p9-me-forms', 'p9-mechanical-energy',
          'Bốn xe điện nhỏ chạy trên sân phẳng như trong bảng (số giả sử). Xe nào có động năng lớn nhất?',
          'Four small electric carts move on flat ground as in the table (made-up numbers). Which cart has the most kinetic energy?',
          [
            o('Xe 1', 'Cart 1', 'Xe này nặng nhất. Nhưng động năng còn tuỳ tốc độ, và tốc độ được bình phương.', 'This cart is the heaviest. But kinetic energy also depends on speed, and the speed is squared.'),
            o('Xe 2', 'Cart 2', 'Xe này đứng thứ hai. Con tính ½·m·v² cho cả bốn xe rồi so lại.', 'This cart comes second. Work out ½·m·v² for all four and compare again.'),
            o('Xe 3', 'Cart 3', '½ · 60 · 6² = 1 080 J, lớn nhất bảng.', '½ · 60 · 6² = 1 080 J, the largest in the table.', true),
            o('Xe 4', 'Cart 4', 'Xe này nhanh nhất nhưng cũng nhẹ nhất. Con đừng bỏ qua khối lượng.', 'This cart is the fastest but also the lightest. Do not forget the mass.')
          ],
          'Wđ = ½·m·v². Xe 1: 960 J, xe 2: 1 000 J, xe 3: 1 080 J, xe 4: 980 J.',
          'KE = ½·m·v². Cart 1: 960 J, cart 2: 1 000 J, cart 3: 1 080 J, cart 4: 980 J.'),
        q('p9-me-forms-de2', 'compute', 'p9-me-forms', 'p9-mechanical-energy',
          'Thùng sách 3 kg nằm trên sàn tầng trên như hình. Chọn mốc thế năng ở sàn hầm, lấy P = 10·m. Thế năng của thùng sách là bao nhiêu?',
          'A 3 kg box of books is on the upper floor, as in the picture. Take the basement floor as the zero level and use P = 10·m. What is the potential energy of the box?',
          [
            o('180 J', '180 J', 'h tính từ sàn hầm lên là 6 m.', 'Measured from the basement floor, h is 6 m.', true),
            o('120 J', '120 J', 'Cách này lấy h = 4 m, tức là đặt mốc ở mặt sân. Con xem lại đề chọn mốc ở đâu.', 'This uses h = 4 m, with the zero level at the yard. Check where the question puts the zero level.'),
            o('60 J', '60 J', 'Cách này chỉ tính đoạn từ sàn hầm lên mặt sân. Thùng sách còn ở cao hơn nữa.', 'This only counts the part from the basement to the yard. The box is higher than that.'),
            o('18 J', '18 J', 'Cách này nhân khối lượng với độ cao. Con đổi khối lượng ra trọng lượng trước.', 'This multiplies mass by height. Change the mass into weight first.')
          ],
          'Độ cao so với mốc là h = 4 + 2 = 6 (m). Wt = 10 · 3 · 6 = 180 (J).',
          'The height above the zero level is h = 4 + 2 = 6 (m). PE = 10 · 3 · 6 = 180 (J).'),
        q('p9-me-transfer-de1', 'explain', 'p9-me-transfer', 'p9-mechanical-energy',
          'Viên bi lăn lần lượt qua P, Q, R, S. Bảng ghi thế năng và động năng ở từng điểm, cùng một mốc (số giả sử). Chỉ một đoạn đường có ma sát. Đó là đoạn nào?',
          'A ball rolls through P, Q, R and S in that order. The table gives its potential energy (PE) and kinetic energy (KE), using one zero level (made-up numbers). Only one part of the track has friction. Which part?',
          [
            o('Đoạn từ P đến Q', 'From P to Q', 'Thế năng giảm, nhưng động năng tăng đúng bằng ấy. Con cộng hai số ở mỗi điểm.', 'The potential energy drops, but the kinetic energy rises by the same amount. Add the two numbers at each point.'),
            o('Đoạn từ Q đến R', 'From Q to R', 'Động năng giảm vì bi đi lên cao hơn. Con xem tổng hai số có đổi không.', 'The kinetic energy drops because the ball goes higher. Check whether the total changes.'),
            o('Đoạn từ R đến S', 'From R to S', 'Cơ năng từ 50 J chỉ còn 42 J.', 'The mechanical energy falls from 50 J to 42 J.', true),
            o('Không tìm được', 'Cannot be found', 'Có đủ hai phần thì tính được cơ năng ở từng điểm. Con cộng lại rồi so.', 'With both parts you can find the mechanical energy at each point. Add them and compare.')
          ],
          'Cơ năng W = Wđ + Wt. Ở P, Q, R đều là 50 J, tới S chỉ còn 42 J. Phần 8 J hụt đi biến thành nhiệt do ma sát.',
          'Mechanical energy = KE + PE. It is 50 J at P, Q and R but only 42 J at S. Friction turned the missing 8 J into heat.'),
        q('p9-me-transfer-de2', 'compute', 'p9-me-transfer', 'p9-mechanical-energy',
          'Thả nhẹ quả bóng 0,4 kg từ độ cao 2,5 m. Bóng chạm sàn rồi nảy lên cao nhất 1,5 m. Lấy P = 10·m. Bao nhiêu cơ năng đã biến thành nhiệt và âm thanh?',
          'A 0.4 kg ball is released from rest at 2.5 m. It hits the floor and bounces up to 1.5 m at most. Use P = 10·m. How much mechanical energy became heat and sound?',
          [
            o('10 J', '10 J', 'Đây là cơ năng lúc thả. Bóng vẫn nảy lên được nên chưa mất hết.', 'This is the energy at the start. The ball still bounced, so not all of it was lost.'),
            o('4 J', '4 J', 'Lấy cơ năng lúc đầu trừ cơ năng còn lại.', 'Take the energy left from the energy at the start.', true),
            o('6 J', '6 J', 'Đây là phần cơ năng bóng còn giữ. Câu hỏi cần phần đã hụt đi.', 'This is the energy the ball kept. The question asks for the part that was lost.'),
            o('16 J', '16 J', 'Cách này cộng cơ năng lúc đầu với lúc sau. Con nghĩ xem phần hụt phải cộng hay trừ.', 'This adds the energy before and after. Should you add or subtract to find the loss?')
          ],
          'Lúc thả và lúc lên cao nhất, bóng đều dừng nên chỉ có thế năng: 10 · 0,4 · 2,5 = 10 (J) và 10 · 0,4 · 1,5 = 6 (J). Phần hụt là 10 − 6 = 4 (J).',
          'At release and at the top of the bounce the ball is at rest, so it only has potential energy: 10 · 0.4 · 2.5 = 10 (J) and 10 · 0.4 · 1.5 = 6 (J). The loss is 10 − 6 = 4 (J).'),
        q('p9-me-apply-de1', 'real-world', 'p9-me-apply', 'p9-mechanical-energy',
          'Ở một số tuyến tàu điện, đường ray dốc lên khi vào ga và dốc xuống khi rời ga. Nhờ vậy tàu đỡ tốn năng lượng hơn. Vì sao đoạn dốc lên giúp được?',
          'On some metro lines the track goes uphill into a station and downhill out of it. This saves energy. How does the uphill part help?',
          [
            o('Một phần động năng đổi thành thế năng, đỡ phải phanh', 'Some kinetic energy becomes potential energy', 'Phần thế năng ấy lại giúp tàu chạy nhanh lên khi rời ga.', 'That potential energy then helps the train speed up when it leaves.', true),
            o('Ma sát ở đoạn dốc lên biến mất nên phanh nhẹ hơn', 'There is no friction uphill, so braking is lighter', 'Đường dốc vẫn có ma sát. Con xem tốc độ và độ cao của tàu cùng đổi thế nào.', 'A slope still has friction. Look at how the speed and the height of the train change together.'),
            o('Lên dốc thì tàu có thêm cơ năng mà không cần động cơ', 'Going uphill gives free mechanical energy', 'Cơ năng không tự sinh ra. Con xem phần thế năng tăng thêm lấy từ đâu.', 'Mechanical energy does not appear from nothing. Where does the extra potential energy come from?'),
            o('Lên dốc thì khối lượng của tàu giảm nên dễ dừng', 'The train’s mass drops uphill, so it stops easily', 'Khối lượng của tàu không đổi. Con xét động năng và thế năng.', 'The mass of the train does not change. Think about kinetic and potential energy.')
          ],
          'Tàu lên dốc thì chậm lại, động năng đổi thành thế năng, nên bớt phần phải phanh thành nhiệt. Lúc rời ga, tàu xuống dốc, thế năng lại đổi thành động năng.',
          'Going uphill the train slows down as kinetic energy turns into potential energy, so less is wasted as heat in the brakes. Leaving downhill, the potential energy turns back into kinetic energy.'),
        q('p9-me-apply-de2', 'real-world', 'p9-me-apply', 'p9-mechanical-energy',
          'Trên đèo có đoạn đường dốc lên để cứu xe bị mất phanh. Giả sử xe tắt máy, vào dốc với tốc độ 20 m/s, bỏ qua ma sát. Xe lên tới độ cao h bao nhiêu thì dừng?',
          'Mountain roads have an uphill escape ramp for trucks whose brakes fail. Suppose a truck with its engine off enters the ramp at 20 m/s, with no friction. At what height h does it stop?',
          [
            o('h = 40 m', 'h = 40 m', 'Cách này quên số ½ trong công thức động năng. Con viết lại hai vế.', 'This forgets the ½ in the kinetic energy formula. Write both sides again.'),
            o('h = 20 m', 'h = 20 m', '½ · 20² = 10 · h.', '½ · 20² = 10 · h.', true),
            o('h = 2 m', 'h = 2 m', 'Cách này lấy 20 : 10, chưa bình phương tốc độ. Con xem lại công thức động năng.', 'This is 20 : 10, without squaring the speed. Check the kinetic energy formula.'),
            o('Thiếu khối lượng nên không tính được', 'Cannot be found without the mass', 'Khối lượng có ở cả hai vế. Con viết ½·m·v² = 10·m·h rồi rút gọn thử.', 'The mass is on both sides. Write ½·m·v² = 10·m·h and simplify.')
          ],
          'Động năng đổi hết thành thế năng: ½·m·v² = 10·m·h, nên h = ½ · 20² : 10 = 20 (m). Đường thật thường rải cát sỏi để xe dừng sớm hơn nhiều.',
          'All the kinetic energy becomes potential energy: ½·m·v² = 10·m·h, so h = ½ · 20² : 10 = 20 (m). Real ramps are often covered with sand or gravel, so trucks stop much sooner.'),
        q('p9-wp-work-de1', 'explain', 'p9-wp-work', 'p9-work-power',
          'Lan đeo ba lô nặng 50 N. Lúc nào lực đỡ hướng thẳng lên của vai Lan sinh công lên ba lô?',
          'Lan wears a 50 N backpack. When does the upward push of her shoulders do work on the backpack?',
          [
            o('Lúc đứng chờ xe buýt suốt 10 phút', 'Standing at a bus stop for 10 minutes', 'Đứng lâu thì mỏi, nhưng ba lô không dịch chuyển. Con xem lại s trong A = F · s.', 'Standing is tiring, but the backpack does not move. Look at s in A = F · s.'),
            o('Lúc đi đều trên sân trường bằng phẳng', 'Walking steadily on a flat school yard', 'Ba lô đi ngang, còn lực đỡ hướng lên. Con so hai hướng ấy.', 'The backpack moves sideways but the push is upward. Compare the two directions.'),
            o('Lúc ngồi ô tô chạy đều trên đường phẳng', 'Sitting in a car on a flat, straight road', 'Ô tô đi xa nhưng ba lô không lên cao hơn. Con xem đoạn đi theo hướng của lực.', 'The car goes far but the backpack gets no higher. Find the distance along the force.'),
            o('Lúc đứng trong thang máy đang đi lên', 'Standing in a lift that is going up', 'Ba lô đi lên, cùng hướng với lực đỡ.', 'The backpack goes up, the same way as the push.', true)
          ],
          'Lực chỉ sinh công khi vật có đi theo hướng của lực. Trong thang máy đi lên, ba lô lên cao hơn nên lực đỡ sinh công.',
          'A force does work only if the object moves along the force. In a rising lift the backpack gets higher, so the upward push does work.'),
        q('p9-wp-work-de2', 'compute', 'p9-wp-work', 'p9-work-power',
          'Máy cày kéo lưỡi cày bằng lực không đổi 1 500 N, cùng hướng máy chạy. Khi lực kéo sinh công 90 kJ thì máy đã đi được bao nhiêu mét?',
          'A tractor pulls a plough with a constant force of 1 500 N along its path. How far has it gone when the pull has done 90 kJ of work?',
          [
            o('0,06 m', '0.06 m', 'Cách này để nguyên 90 kJ mà chia. Con đổi ra jun trước.', 'This divides 90 kJ without changing the unit. Change it to joules first.'),
            o('60 m', '60 m', '90 000 : 1 500 = 60.', '90 000 : 1 500 = 60.', true),
            o('16,7 m', '16.7 m', 'Cách này lấy lực chia cho công. Con viết A = F · s rồi tìm s.', 'This divides the force by the work. Write A = F · s and solve for s.'),
            o('135 m', '135 m', 'Cách này lấy 1 500 nhân 90 rồi chia 1 000. Biết tích và một thừa số thì phải làm phép gì?', 'This multiplies 1 500 by 90 and divides by 1 000. If you know a product and one factor, what should you do?')
          ],
          '90 kJ = 90 000 J. Từ A = F · s suy ra s = A : F = 90 000 : 1 500 = 60 (m).',
          '90 kJ = 90 000 J. From A = F · s we get s = A : F = 90 000 : 1 500 = 60 (m).'),
        q('p9-wp-power-de1', 'compute', 'p9-wp-power', 'p9-work-power',
          'Đồ thị cho công của hai máy X và Y theo thời gian (số giả sử). Công suất của hai máy so với nhau thế nào?',
          'The graph shows the work done by machines X and Y over time (made-up numbers). How do their powers compare?',
          [
            o('Máy Y lớn gấp đôi máy X', 'Y has twice the power of X', 'Máy Y chạy lâu hơn mới đủ 1 200 J. Con tính công trong mỗi giây của từng máy.', 'Y needs longer to reach 1 200 J. Find the work done each second by each machine.'),
            o('Bằng nhau, vì đều đạt 1 200 J', 'Equal, as both reach 1 200 J', 'Công bằng nhau nhưng thời gian khác nhau. Con chia công cho thời gian.', 'The work is equal but the times are not. Divide the work by the time.'),
            o('Máy X lớn gấp đôi máy Y', 'X has twice the power of Y', 'Mỗi giây máy X làm 300 J, máy Y làm 150 J.', 'Each second X does 300 J and Y does 150 J.', true),
            o('Máy X hơn máy Y đúng 4 W', 'X has just 4 W more than Y', 'Số 4 là hiệu hai thời gian, tính bằng giây. Con tìm công suất của từng máy đã.', 'The 4 is the difference between two times, in seconds. Find each power first.')
          ],
          'P = A : t. Máy X: 1 200 : 4 = 300 (W). Máy Y: 1 200 : 8 = 150 (W). Trên đồ thị này, đường dốc hơn là máy có công suất lớn hơn.',
          'P = A : t. X: 1 200 : 4 = 300 (W). Y: 1 200 : 8 = 150 (W). On this graph the steeper line is the more powerful machine.'),
        q('p9-wp-power-de2', 'what-if', 'p9-wp-power', 'p9-work-power',
          'Xe nâng P đưa đều thùng 2 000 N lên kệ trong 5 giây. Xe nâng Q đưa đều thùng 3 000 N lên một kệ khác trong 6 giây. Xe nào có công suất nâng lớn hơn?',
          'Forklift P lifts a 2 000 N crate steadily onto a shelf in 5 seconds. Forklift Q lifts a 3 000 N crate steadily onto another shelf in 6 seconds. Which one has the greater lifting power?',
          [
            o('Chưa biết được, vì thiếu độ cao hai kệ', 'Not known: the shelf heights are missing', 'Có độ cao mới tính được công.', 'You need the heights to find the work.', true),
            o('Xe P, vì nâng xong nhanh hơn', 'P, because it finishes sooner', 'Nhanh hơn 1 giây chưa đủ để kết luận. Công suất còn tuỳ công đã làm.', 'Being 1 second quicker is not enough. Power also depends on the work done.'),
            o('Xe Q, vì thùng của xe Q nặng hơn', 'Q, because its crate is heavier', 'Thùng nặng hơn chưa chắc tốn nhiều công hơn. Con xem công còn cần số đo nào.', 'A heavier crate does not always need more work. What else does work depend on?'),
            o('Xe Q, vì 3 000 : 6 lớn hơn 2 000 : 5', 'Q, because 3 000 : 6 is more than 2 000 : 5', 'Cách này lấy lực chia cho thời gian. Công suất là công chia cho thời gian.', 'This divides force by time. Power is work divided by time.')
          ],
          'P = A : t mà A = F · s. Đề không cho độ cao của hai kệ nên chưa tính được công, cũng chưa so được công suất.',
          'P = A : t and A = F · s. The heights of the two shelves are not given, so the work and the power cannot be compared.'),
        q('p9-pc-period-de1', 'compute', 'p9-pc-period', 'p9-pendulum-clock',
          'Bảng ghi bốn con lắc, đều lắc ở góc nhỏ. L là chiều dài. Hai con lắc nào có chu kì gần như bằng nhau?',
          'The table shows four pendulums, all swinging at small angles. L is the length. Which two have almost the same period?',
          [
            o('Con lắc 1 và 2', 'Pendulums 1 and 2', 'Hai con lắc này giống nhau ở quả nặng và góc. Con xem chu kì phụ thuộc vào cột nào.', 'These two share the same bob and angle. Which column does the period depend on?'),
            o('Con lắc 1 và 3', 'Pendulums 1 and 3', 'Hai con lắc này dài bằng nhau.', 'These two have the same length.', true),
            o('Con lắc 3 và 4', 'Pendulums 3 and 4', 'Hai quả nặng bằng nhau, nhưng khối lượng không quyết định chu kì. Con so cột khác.', 'The bobs are equal, but mass does not set the period. Compare another column.'),
            o('Con lắc 2 và 4', 'Pendulums 2 and 4', 'Hai con lắc này cùng góc lệch, nhưng góc nhỏ hầu như không làm chu kì đổi. Con so cột khác.', 'These share the same angle, but small angles hardly change the period. Compare another column.')
          ],
          'Ở góc nhỏ, T ≈ 2√L: chu kì chỉ theo chiều dài. Con lắc 1 và 3 cùng dài 0,5 m nên cùng chu kì, dù khối lượng và góc khác nhau.',
          'At small angles T ≈ 2√L, so the period depends only on length. Pendulums 1 and 3 are both 0.5 m long, so their periods match even though mass and angle differ.'),
        q('p9-pc-period-de2', 'compute', 'p9-pc-period', 'p9-pendulum-clock',
          'Con lắc dài L = 0,36 m lắc ở góc nhỏ. Theo T ≈ 2√L, 20 dao động hết khoảng bao lâu?',
          'A pendulum of length L = 0.36 m swings at a small angle. Using T ≈ 2√L, about how long do 20 swings take?',
          [
            o('14,4 s', '14.4 s', 'Cách này lấy 2 · 0,36 mà chưa khai căn. Con tìm √0,36 trước.', 'This uses 2 · 0.36 without the square root. Find √0.36 first.'),
            o('12 s', '12 s', 'Cách này lấy √L làm chu kì. Con xem trong công thức còn số nào đứng trước dấu căn.', 'This takes √L as the period. Which number stands before the root in the formula?'),
            o('1,2 s', '1.2 s', 'Đây mới là thời gian của một dao động. Đề hỏi 20 dao động.', 'This is the time of one swing. The question asks about 20 swings.'),
            o('24 s', '24 s', 'T ≈ 2 · 0,6 = 1,2 s, rồi nhân 20.', 'T ≈ 2 · 0.6 = 1.2 s, then times 20.', true)
          ],
          '√0,36 = 0,6 nên T ≈ 2 · 0,6 = 1,2 (s). 20 dao động hết 20 · 1,2 = 24 (s).',
          '√0.36 = 0.6, so T ≈ 2 · 0.6 = 1.2 (s). 20 swings take 20 · 1.2 = 24 (s).'),
        q('p9-pc-use-de1', 'find-error', 'p9-pc-use', 'p9-pendulum-clock',
          'Đồng hồ quả lắc chạy nhanh 2 phút mỗi ngày. Hoa định thay đĩa đồng bằng một đĩa nhẹ hơn, trọng tâm vẫn ở đúng chỗ cũ, để đồng hồ chậm lại. Cách của Hoa có được không?',
          'A pendulum clock gains 2 minutes a day. To slow it down, Hoa plans to fit a lighter disc with its centre of gravity in exactly the same place. Will this work?',
          [
            o('Không, vì chu kì không theo khối lượng', 'No, the period does not depend on mass', 'L không đổi thì T cũng không đổi.', 'If L stays the same, so does T.', true),
            o('Được, vì đĩa nhẹ thì lắc chậm hơn', 'Yes, a lighter disc swings more slowly', 'Đĩa nhẹ bị kéo yếu hơn nhưng cũng dễ tăng tốc hơn. Hai điều bù nhau.', 'A lighter disc is pulled less but is also easier to speed up. The two cancel out.'),
            o('Không, đĩa nhẹ càng làm đồng hồ nhanh thêm', 'No, a lighter disc makes it run even faster', 'Đổi khối lượng không làm con lắc nhanh thêm. Con xem trong T ≈ 2√L có những gì.', 'Changing the mass does not speed up the pendulum. Look at what is in T ≈ 2√L.'),
            o('Được, vì đĩa nhẹ làm con lắc dài ra', 'Yes, a lighter disc makes the pendulum longer', 'Đề nói trọng tâm vẫn ở chỗ cũ. Vậy L có đổi không?', 'The centre of gravity stays in the same place. So does L change?')
          ],
          'Chu kì phụ thuộc chiều dài L, không phụ thuộc khối lượng. Muốn đồng hồ chạy chậm lại, Hoa phải hạ đĩa xuống một chút cho L dài ra.',
          'The period depends on the length L, not on mass. To slow the clock, Hoa must lower the disc a little so that L gets longer.'),
        q('p9-pc-use-de2', 'real-world', 'p9-pc-use', 'p9-pendulum-clock',
          'Bố đứng phía sau, cứ 3,2 giây lại đẩy nhẹ một lần. L tính từ điểm treo tới trọng tâm người ngồi, xích đu đung đưa ở góc nhỏ. Xích đu nào hợp nhịp đẩy ấy, mỗi chu kì được đẩy một lần?',
          'Dad stands behind and gives one gentle push every 3.2 seconds. L goes from the hanging point to the rider’s centre of gravity, and the swings move at small angles. Which swing fits this rhythm, with one push per period?',
          [
            o('Xích đu 1', 'Swing 1', 'Số 1,6 mới là √L cần có. Con bình phương để ra chiều dài.', '1.6 is the value √L should have. Square it to get the length.'),
            o('Xích đu 2', 'Swing 2', 'T ≈ 2√2,56 = 3,2 s.', 'T ≈ 2√2.56 = 3.2 s.', true),
            o('Xích đu 3', 'Swing 3', 'Chiều dài 3,2 m không có nghĩa là chu kì 3,2 s. Con thay L vào công thức.', 'A length of 3.2 m does not mean a period of 3.2 s. Put L into the formula.'),
            o('Xích đu 4', 'Swing 4', 'Cách này nhân đôi 3,2. Con tìm √L từ T trước đã.', 'This doubles 3.2. Find √L from T first.')
          ],
          'Muốn đẩy đúng nhịp thì T = 3,2 s. Từ 3,2 = 2√L suy ra √L = 1,6 và L = 1,6² = 2,56 (m).',
          'To push in time, T must be 3.2 s. From 3.2 = 2√L we get √L = 1.6 and L = 1.6² = 2.56 (m).')
      ]
    },
    {
      id: 'vatly9-khuc-xa-lang-kinh',
      title: { vi: 'Vật lí 9 · Khúc xạ, phản xạ toàn phần và lăng kính', en: 'Physics 9 · Refraction, total reflection and prisms' },
      goal: GOAL,
      reviews: ['p9-refraction', 'p9-total-reflection-prism'],
      levels: [
        lv('p9-rf-law', 'Góc tới và góc khúc xạ', 'Angles of incidence and refraction'),
        lv('p9-rf-index', 'Chiết suất', 'Refractive index'),
        lv('p9-rf-apply', 'Nhìn vật qua mặt nước', 'Seeing through a water surface'),
        lv('p9-tr-total', 'Phản xạ toàn phần', 'Total internal reflection'),
        lv('p9-tr-prism', 'Lăng kính và màu sắc', 'Prisms and colour')
      ],
      questions: [
        q('p9-rf-law-de1', 'predict', 'p9-rf-law', 'p9-refraction',
          'Tia sáng đi xiên từ không khí vào nước (phần tô xanh). Nét đứt là pháp tuyến. Hình nào vẽ đúng?',
          'A light ray goes at a slant from air into water (the blue part). The dashed line is the normal. Which picture is correct?',
          [
            o('Hình 1', 'Picture 1', 'Hình này để tia đi thẳng. Chiếu xiên sang chất khác thì tia đổi hướng ở mặt nước.', 'Here the ray goes straight on. A slanted ray changes direction at the water surface.'),
            o('Hình 2', 'Picture 2', 'Hình này vẽ tia lệch xa pháp tuyến. Đó là chiều từ nước ra không khí.', 'Here the ray bends away from the normal. That happens from water to air.'),
            o('Hình 3', 'Picture 3', 'Tia sang bên kia pháp tuyến và r nhỏ hơn i.', 'The ray crosses the normal and r is smaller than i.', true),
            o('Hình 4', 'Picture 4', 'Hình này vẽ tia khúc xạ cùng phía với tia tới. Con xem lại tia khúc xạ nằm ở bên nào của pháp tuyến.', 'Here both rays are on the same side. Which side of the normal should the refracted ray be on?')
          ],
          'Từ không khí vào nước, tia khúc xạ nằm ở bên kia pháp tuyến và lệch gần pháp tuyến hơn, tức là r < i.',
          'From air into water, the refracted ray is on the other side of the normal and bends toward it, so r < i.'),
        q('p9-rf-law-de2', 'compute', 'p9-rf-law', 'p9-refraction',
          'Hình ghi góc giữa mỗi tia sáng và mặt nước. Góc tới i và góc khúc xạ r bằng bao nhiêu?',
          'The picture gives the angle between each ray and the water surface. What are the angle of incidence i and the angle of refraction r?',
          [
            o('i = 55° và r = 38°', 'i = 55° and r = 38°', 'Cả hai góc đều đo từ pháp tuyến.', 'Both angles are measured from the normal.', true),
            o('i = 35° và r = 52°', 'i = 35° and r = 52°', 'Đây là hai góc với mặt nước. Con kẻ pháp tuyến rồi đo từ đó.', 'These are the angles with the surface. Draw the normal and measure from it.'),
            o('i = 55° và r = 52°', 'i = 55° and r = 52°', 'Góc tới đã tính từ pháp tuyến, còn góc kia vẫn tính từ mặt nước. Con đổi nốt.', 'One angle is from the normal, but the other is still from the surface. Change that one too.'),
            o('i = 35° và r = 38°', 'i = 35° and r = 38°', 'Góc trong nước đã tính từ pháp tuyến, còn góc trong không khí thì chưa. Con đổi nốt.', 'The angle in water is from the normal, but the one in air is not. Change that one too.')
          ],
          'Pháp tuyến vuông góc với mặt nước nên i = 90° − 35° = 55° và r = 90° − 52° = 38°.',
          'The normal is perpendicular to the surface, so i = 90° − 35° = 55° and r = 90° − 52° = 38°.'),
        q('p9-rf-index-de1', 'explain', 'p9-rf-index', 'p9-refraction',
          'Bảng ghi tốc độ ánh sáng trong ba chất (số giả sử). Chiếu tia sáng từ không khí vào từng chất, cùng góc tới 40°. Ở chất nào tia khúc xạ gần pháp tuyến nhất?',
          'The table gives the speed of light in three materials (made-up numbers). A ray goes from air into each one at the same angle of incidence, 40°. In which one is the refracted ray closest to the normal?',
          [
            o('Chất P', 'Material P', 'Ánh sáng đi trong P nhanh nhất nên chiết suất của P nhỏ nhất. Con xem lại n = c / v.', 'Light is fastest in P, so P has the smallest index. Look at n = c / v again.'),
            o('Chất Q', 'Material Q', 'Ánh sáng đi trong Q chậm nhất nên n lớn nhất.', 'Light is slowest in Q, so n is the largest.', true),
            o('Chất R', 'Material R', 'Chất R ở mức giữa. Con tính n = c / v cho từng chất.', 'R is in the middle. Work out n = c / v for each material.'),
            o('Như nhau', 'All the same', 'Góc tới bằng nhau nhưng tốc độ ánh sáng khác nhau, nên tia gãy khác nhau.', 'The angles of incidence are equal but the speeds differ, so the rays bend differently.')
          ],
          'Với c = 300 000 km/s: n của P là 1,25; của Q là 2; của R là 1,5. Chiết suất càng lớn thì tia càng lệch gần pháp tuyến.',
          'With c = 300 000 km/s: n is 1.25 for P, 2 for Q and 1.5 for R. The larger the index, the closer the ray bends to the normal.'),
        q('p9-rf-index-de2', 'compute', 'p9-rf-index', 'p9-refraction',
          'Chiếu tia sáng từ không khí vào một chất lỏng. Lần đầu sin i = 0,6 thì sin r = 0,4. Lần sau sin i = 0,9 thì sin r bằng bao nhiêu?',
          'A light ray goes from air into a liquid. The first time sin i = 0.6 and sin r = 0.4. The second time sin i = 0.9. What is sin r now?',
          [
            o('0,7', '0.7', 'Cách này giữ nguyên hiệu của hai sin. Con nhớ lại định luật nói gì về tỉ số.', 'This keeps the difference of the sines. What does the law say about their ratio?'),
            o('0,4', '0.4', 'Góc tới tăng thì góc khúc xạ cũng tăng. Con tìm chiết suất từ lần đầu.', 'When i grows, r grows too. Find the index from the first case.'),
            o('0,6', '0.6', 'n = 0,6 : 0,4 = 1,5 nên sin r = 0,9 : 1,5.', 'n = 0.6 : 0.4 = 1.5, so sin r = 0.9 : 1.5.', true),
            o('1,35', '1.35', 'Sin của một góc không thể lớn hơn 1. Con xem lại phải nhân hay chia cho n.', 'A sine cannot be more than 1. Should you multiply or divide by n?')
          ],
          'Tỉ số sin i / sin r không đổi: 0,6 : 0,4 = 1,5. Lần sau sin r = 0,9 : 1,5 = 0,6.',
          'The ratio sin i / sin r is constant: 0.6 : 0.4 = 1.5. The second time sin r = 0.9 : 1.5 = 0.6.'),
        q('p9-rf-apply-de1', 'real-world', 'p9-rf-apply', 'p9-refraction',
          'Nhìn thẳng từ trên xuống, đáy một bể nước trông chỉ sâu 1,2 m. Chiết suất của nước là 1,33. Bể sâu thật khoảng bao nhiêu? Làm tròn tới một chữ số thập phân.',
          'Seen from straight above, the bottom of a pool looks only 1.2 m deep. The index of water is 1.33. About how deep is it really? Round to one decimal place.',
          [
            o('0,9 m', '0.9 m', 'Cách này chia tiếp cho 1,33. Con nghĩ xem đáy bể thật nông hơn hay sâu hơn chỗ con thấy.', 'This divides by 1.33 again. Is the real bottom shallower or deeper than it looks?'),
            o('1,2 m', '1.2 m', 'Đây là độ sâu trông thấy. Ánh sáng đã gãy ở mặt nước nên con phải tính lại.', 'This is the depth it seems to have. The light bent at the surface, so you must work it out.'),
            o('2,5 m', '2.5 m', 'Cách này cộng chiết suất vào độ sâu. Chiết suất là số lần, không phải số mét.', 'This adds the index to the depth. The index is a ratio, not a number of metres.'),
            o('1,6 m', '1.6 m', '1,2 · 1,33 ≈ 1,6.', '1.2 · 1.33 ≈ 1.6.', true)
          ],
          'Độ sâu trông thấy = độ sâu thật : n, nên độ sâu thật = 1,2 · 1,33 = 1,596 ≈ 1,6 (m). Nước luôn sâu hơn con thấy, đừng nhìn đáy mà đoán rồi nhảy xuống.',
          'Apparent depth = real depth : n, so the real depth = 1.2 · 1.33 = 1.596 ≈ 1.6 (m). Water is always deeper than it looks, so never judge by eye and jump in.'),
        q('p9-rf-apply-de2', 'predict', 'p9-rf-apply', 'p9-refraction',
          'Người lặn ở dưới nước nhìn lên một con chim đậu trên cành. Hình vẽ tia sáng từ con chim tới mắt. Người lặn thấy con chim ở đâu?',
          'A diver under the water looks up at a bird on a branch. The picture shows a light ray from the bird to the eye. Where does the diver see the bird?',
          [
            o('Thấp hơn chỗ chim đậu thật', 'Lower than its real place', 'Con kéo dài ngược tia vào mắt ra khỏi mặt nước, rồi xem đường ấy đi qua phía trên hay phía dưới con chim.', 'Extend the ray that enters the eye back out of the water. Does that line pass above or below the bird?'),
            o('Cao hơn chỗ chim đậu thật', 'Higher than its real place', 'Kéo dài ngược tia vào mắt thì tới một chỗ cao hơn con chim.', 'The ray into the eye, traced back, passes above the bird.', true),
            o('Đúng ngay chỗ chim đậu thật', 'Exactly at its real place', 'Mắt lần ngược theo đường thẳng, còn tia sáng đã gãy ở mặt nước.', 'The eye traces back along a straight line, but the ray bent at the surface.'),
            o('Ngay trên mặt nước, chỗ tia gãy', 'On the surface, where the ray bends', 'Tia gãy ở đó nhưng không bắt đầu từ đó. Con kéo dài tia ra khỏi mặt nước.', 'The ray bends there but does not start there. Extend the line beyond the surface.')
          ],
          'Vào nước, tia sáng lệch gần pháp tuyến nên dốc hơn. Mắt lần ngược theo tia dốc ấy, nên thấy con chim ở cao hơn chỗ thật.',
          'Entering the water, the ray bends toward the normal and becomes steeper. The eye traces back along this steeper line, so the bird seems higher than it is.'),
        q('p9-tr-total-de1', 'explain', 'p9-tr-total', 'p9-total-reflection-prism',
          'Khi ra không khí, góc tới hạn của thuỷ tinh trong bảng là 42°, của nước là 49°. Tia nào bị phản xạ toàn phần?',
          'Going into air, the critical angle is 42° for the glass in the table and 49° for water. Which ray is totally reflected?',
          [
            o('Tia 1', 'Ray 1', 'Góc tới lớn thật, nhưng tia này đi từ n nhỏ sang n lớn. Con xem lại điều kiện về chiết suất.', 'The angle is large, but this ray goes from small n to large n. Check the condition on the index.'),
            o('Tia 2', 'Ray 2', 'Chiều đi đúng rồi. Con so 30° với góc tới hạn của thuỷ tinh.', 'The direction is right. Compare 30° with the critical angle of glass.'),
            o('Tia 3', 'Ray 3', 'Chiều đi đúng rồi. Con so 40° với góc tới hạn của nước.', 'The direction is right. Compare 40° with the critical angle of water.'),
            o('Tia 4', 'Ray 4', 'Tia đi từ n lớn sang n nhỏ và 50° lớn hơn 42°.', 'It goes from large n to small n, and 50° is more than 42°.', true)
          ],
          'Phải đủ hai điều kiện: tia đi từ n lớn sang n nhỏ, và góc tới không nhỏ hơn góc tới hạn. Chỉ tia 4 có đủ cả hai.',
          'Two conditions are needed: the ray goes from large n to small n, and the angle of incidence is at least the critical angle. Only ray 4 meets both.'),
        q('p9-tr-total-de2', 'what-if', 'p9-tr-total', 'p9-total-reflection-prism',
          'Giả sử một cảm biến mưa chiếu tia sáng trong kính ô tô (n = 1,52), gặp mặt ngoài với góc tới 45°. Kính khô thì tia phản xạ hết. Khi nước mưa (n = 1,33) phủ mặt ngoài, tia còn phản xạ hết không? Cho sin 45° ≈ 0,71.',
          'Suppose a rain sensor sends light inside a car windscreen (n = 1.52) so that it meets the outer face at 45°. When the glass is dry, the light is all reflected. When rainwater (n = 1.33) covers the outside, is it still all reflected? Use sin 45° ≈ 0.71.',
          [
            o('Không, vì sin của góc tới hạn tăng lên khoảng 0,88', 'No, the sine of the critical angle rises to about 0.88', '1,33 : 1,52 ≈ 0,88, lớn hơn 0,71.', '1.33 : 1.52 ≈ 0.88, which is more than 0.71.', true),
            o('Còn, vì 45° vẫn lớn hơn 41° như khi kính còn khô', 'Yes, 45° is still more than 41°, as with dry glass', 'Số 41° chỉ đúng khi bên ngoài là không khí. Con tính lại với n2 của nước.', 'The 41° is only right with air outside. Work it out again with n2 of water.'),
            o('Còn, vì kính ô tô làm bằng thuỷ tinh trong suốt', 'Yes, because the windscreen is made of clear glass', 'Trong suốt chưa đủ để phản xạ hết. Con so góc tới với góc tới hạn mới.', 'Being clear is not enough. Compare the angle of incidence with the new critical angle.'),
            o('Không, vì chiết suất của nước lớn hơn thuỷ tinh', 'No, water has a larger index than glass', 'Con so lại 1,33 với 1,52. Ở đây vẫn có góc tới hạn, con tính thử xem.', 'Compare 1.33 with 1.52 again. There is still a critical angle here, so work it out.')
          ],
          'sin i_th = n2 : n1 = 1,33 : 1,52 ≈ 0,88. Mà sin 45° ≈ 0,71 nhỏ hơn 0,88, tức là góc tới chưa đạt góc tới hạn. Một phần ánh sáng lọt ra nước nên tia phản xạ yếu đi, nhờ vậy cảm biến biết trời mưa.',
          'sin i_th = n2 : n1 = 1.33 : 1.52 ≈ 0.88. Since sin 45° ≈ 0.71 is less than 0.88, the angle is below the critical angle. Some light escapes into the water, so the reflected ray gets weaker and the sensor knows it is raining.'),
        q('p9-tr-prism-de1', 'predict', 'p9-tr-prism', 'p9-total-reflection-prism',
          'Chùm sáng hẹp gồm ba màu đỏ, vàng, lam đi qua lăng kính có đáy ở dưới (hình vẽ phóng to góc lệch). Kể từ vệt 1 tới vệt 3, thứ tự màu là gì?',
          'A narrow beam of red, yellow and blue light passes through a prism with its base at the bottom (the bending is exaggerated). What are the colours from spot 1 to spot 3?',
          [
            o('Lam, vàng, đỏ', 'Blue, yellow, red', 'Thứ tự này hợp với lăng kính có đáy ở trên. Con xem màu nào lệch về phía đáy nhiều nhất.', 'This fits a prism with its base at the top. Which colour bends most toward the base?'),
            o('Vàng, đỏ, lam', 'Yellow, red, blue', 'Trong dải bảy màu, màu vàng nằm giữa đỏ và lam. Con xếp lại theo dải đó.', 'In the seven-colour band, yellow lies between red and blue. Use that order.'),
            o('Đỏ, vàng, lam', 'Red, yellow, blue', 'Tia đỏ lệch ít nhất nên nằm xa phía đáy nhất.', 'Red bends least, so it stays farthest from the base side.', true),
            o('Đỏ, lam, vàng', 'Red, blue, yellow', 'Vệt đầu hợp lí. Con so tiếp chiết suất của thuỷ tinh với màu vàng và màu lam.', 'The first spot is fine. Now compare the index of glass for yellow and for blue.')
          ],
          'Tia nào cũng lệch về phía đáy. Chiết suất tăng dần từ đỏ, vàng tới lam, nên tia đỏ lệch ít nhất và ở trên cùng, tia lam lệch nhiều nhất và ở dưới cùng.',
          'Every ray bends toward the base. The index grows from red to yellow to blue, so red bends least and is at the top, while blue bends most and is at the bottom.'),
        q('p9-tr-prism-de2', 'real-world', 'p9-tr-prism', 'p9-total-reflection-prism',
          'Tấm biển có nền trắng phản xạ mọi màu và chữ màu lục. Trong phòng tối chỉ bật một đèn phát ánh sáng đỏ. Tấm biển trông thế nào?',
          'A sign has green letters on a white background that reflects every colour. In a dark room, only a lamp giving red light is on. What does the sign look like?',
          [
            o('Nền trắng, chữ màu lục', 'White background, green letters', 'Đây là lúc xem dưới ánh sáng trắng. Con xem đèn này phát ra những màu nào.', 'That is how it looks in white light. Which colours does this lamp give?'),
            o('Nền đỏ, chữ màu lục', 'Red background, green letters', 'Muốn thấy chữ màu lục thì phải có ánh sáng lục chiếu tới. Con xét lại phần chữ.', 'To look green, the letters need green light. Think about the letters again.'),
            o('Nền đen, chữ màu đỏ', 'Black background, red letters', 'Nền trắng phản xạ được ánh sáng đỏ, còn chữ lục thì hấp thụ. Con xét lại từng phần.', 'The white part can reflect red light, but green letters absorb it. Check each part again.'),
            o('Nền đỏ, chữ gần như đen', 'Red background, almost black letters', 'Nền phản xạ ánh sáng đỏ, chữ lục hấp thụ gần hết.', 'The background reflects red light; the green letters absorb almost all of it.', true)
          ],
          'Chỉ có ánh sáng đỏ chiếu tới. Nền trắng phản xạ nó nên trông đỏ. Chữ lục hấp thụ gần hết ánh sáng đỏ nên trông gần như đen.',
          'Only red light reaches the sign. The white background reflects it and looks red. The green letters absorb almost all of it and look nearly black.')
      ]
    },
    {
      id: 'vatly9-thuc-hanh-thau-kinh',
      title: { vi: 'Vật lí 9 · Thực hành, báo cáo và thấu kính', en: 'Physics 9 · Lab work, reports and lenses' },
      goal: GOAL,
      reviews: ['p9-lab-report', 'p9-lenses', 'p9-lab-focal-length'],
      levels: [
        lv('p9-lr-tools', 'Dụng cụ và an toàn', 'Equipment and safety'),
        lv('p9-lr-report', 'Viết báo cáo khoa học', 'Writing science reports'),
        lv('p9-ln-rays', 'Thấu kính và ảnh', 'Lenses and images'),
        lv('p9-ln-magnifier', 'Kính lúp', 'Magnifiers'),
        lv('p9-lf-method', 'Cách đo tiêu cự', 'Measuring focal length'),
        lv('p9-lf-compute', 'Tính tiêu cự', 'Working out focal length')
      ],
      questions: [
        q('p9-lr-tools-de1', 'find-error', 'p9-lr-tools', 'p9-lab-report',
          'Quân lập bảng ghép dụng cụ với việc cần làm. Dòng nào ghép sai?',
          'Quan made a table that matches tools with jobs. Which row is wrong?',
          [
            o('Dòng 1', 'Row 1', 'Dầu và nước không tan vào nhau, phễu có khoá ở dưới để tháo từng lớp. Con xem các dòng khác.', 'Oil and water do not mix, and the tap lets out one layer at a time. Check the other rows.'),
            o('Dòng 2', 'Row 2', 'Điện kế để phát hiện dòng điện rất nhỏ. Muốn đo điện trở thì dùng đồng hồ đa năng.', 'A galvanometer detects tiny currents. Use a multimeter to measure resistance.', true),
            o('Dòng 3', 'Row 3', 'Bát sứ chịu được lửa nên đun được cho nước bay hơi. Con xem các dòng khác.', 'A china dish can be heated, so water can boil away in it. Check the other rows.'),
            o('Dòng 4', 'Row 4', 'AgNO₃ bị ánh sáng phân huỷ dần nên cần lọ chặn ánh sáng. Con xem các dòng khác.', 'Light slowly breaks down AgNO₃, so it needs a bottle that blocks light. Check the other rows.')
          ],
          'Điện kế có vạch 0 ở giữa, cho biết có dòng điện nhỏ hay không và dòng đi chiều nào. Đo điện trở là việc của đồng hồ đa năng, để ở vùng Ω.',
          'A galvanometer has 0 in the middle and shows whether a small current flows and which way. Resistance is measured with a multimeter set to Ω.'),
        q('p9-lr-tools-de2', 'real-world', 'p9-lr-tools', 'p9-lab-report',
          'Con muốn đo hiệu điện thế của viên pin 9 V. Trong các thang mà pin không vượt quá, con chọn thang nhỏ nhất để đọc cho rõ. Phải xoay núm tới thang nào?',
          'You want to measure the voltage of a 9 V battery. Among the ranges that the battery does not exceed, you pick the smallest so it is easy to read. Which range is it?',
          [
            o('Thang 2 V', 'The 2 V range', 'Thang này chỉ đo được tới 2 V. Con so với số vôn của pin.', 'This range only goes up to 2 V. Compare it with the voltage of the battery.'),
            o('Thang 20 V', 'The 20 V range', 'Thang này lớn hơn 9 V và gần 9 V nhất.', 'This range is above 9 V and the nearest to it.', true),
            o('Thang 200 V', 'The 200 V range', 'Thang này đo được nhưng còn thang khác vừa đủ và đọc rõ hơn.', 'This range works, but another one is big enough and easier to read.'),
            o('Thang 200 mA', 'The 200 mA range', 'mA đo cường độ dòng điện. Để thang này mà chạm hai cực pin thì đồng hồ dễ hỏng.', 'mA is for current. Touching the battery with this range on can damage the meter.')
          ],
          'Hiệu điện thế đo ở vùng V. Thang 2 V nhỏ hơn 9 V nên không dùng được. Trong hai thang còn lại, 20 V nhỏ hơn nên đọc rõ hơn.',
          'Voltage is measured in the V zone. The 2 V range is below 9 V, so it cannot be used. Of the other two, 20 V is smaller and easier to read.'),
        q('p9-lr-report-de1', 'explain', 'p9-lr-report', 'p9-lab-report',
          'Một nhóm thả bốn loại bóng để so độ nảy. Câu nào thuộc mục Phương pháp của báo cáo?',
          'A group drops four kinds of balls to compare how well they bounce. Which sentence belongs in the Methods section?',
          [
            o('“Mỗi quả được thả 5 lần từ độ cao 1 m.”', '“Each ball was dropped 5 times from 1 m.”', 'Câu này kể cách làm để người khác làm lại được.', 'This tells how it was done, so others can repeat it.', true),
            o('“Bóng tennis nảy lên trung bình 55 cm.”', '“The tennis ball bounced 55 cm on average.”', 'Đây là số đo được nên thuộc mục Kết quả. Con tìm câu kể cách làm.', 'This is a measured number, so it goes in Results. Look for the sentence that tells how it was done.'),
            o('“Bóng mềm có lẽ mất nhiều cơ năng hơn.”', '“Soft balls probably lose more energy.”', 'Câu này giải thích nguyên nhân nên thuộc mục Thảo luận. Con tìm câu kể cách làm.', 'This gives a reason, so it goes in Discussion. Look for the sentence that tells how it was done.'),
            o('“Nhóm muốn biết bóng nào nảy cao nhất.”', '“We wanted to know which ball bounces highest.”', 'Câu này nêu điều muốn tìm hiểu nên thuộc mục Giới thiệu. Con tìm câu kể cách làm.', 'This states the question, so it goes in the Introduction. Look for the sentence that tells how it was done.')
          ],
          'Mục Phương pháp kể nhóm đã làm thế nào: thả từ đâu, thả mấy lần, đo bằng gì. Số đo được thì để ở Kết quả, lời giải thích để ở Thảo luận.',
          'Methods tells what the group did: from where, how many times and with what tools. Measured numbers go in Results and reasons go in Discussion.'),
        q('p9-lr-report-de2', 'explain', 'p9-lr-report', 'p9-lab-report',
          'Nhóm Chi đo thời gian tan hết của cùng một lượng đường ở bốn nhiệt độ (số giả sử). Kết luận nào chỉ nói đúng điều đã đo?',
          'Chi’s group timed how long the same amount of sugar took to dissolve at four temperatures (made-up numbers). Which conclusion says only what was measured?',
          [
            o('Ở 90 °C, đường chỉ cần đúng 10 giây là tan hết trong nước', 'At 90 °C, sugar needs exactly 10 seconds to dissolve', 'Nhóm chưa đo ở 90 °C. Con xem trục ngang có điểm đo tới đâu.', 'The group did not test 90 °C. See where the points end on the horizontal axis.'),
            o('Từ 20 °C đến 50 °C, nước càng nóng thì đường tan càng nhanh', 'From 20 °C to 50 °C, sugar dissolved faster in hotter water', 'Bốn điểm đều nằm trong khoảng này và thời gian giảm dần.', 'All four points are in this range and the time keeps falling.', true),
            o('Nước càng nóng thì chất rắn nào cũng tan nhanh hơn', 'Every solid dissolves faster in hotter water', 'Nhóm mới thử với đường. Con xem đề nói về mấy chất.', 'The group only tested sugar. How many substances are in the question?'),
            o('Cứ nóng thêm 10 °C thì thời gian luôn bớt 30 giây', 'Every extra 10 °C always saves 30 seconds', 'Điều này chỉ đúng ở đoạn đầu. Con đọc tiếp hai đoạn sau của đồ thị.', 'That is only true for the first step. Read the next two steps on the graph.')
          ],
          'Kết luận chỉ nói trong khoảng đã đo và về thứ đã đo. Thời gian giảm từ 90 s xuống 60 s, 45 s rồi 35 s, nên mỗi 10 °C không bớt đều nhau.',
          'A conclusion stays within what was tested. The time fell from 90 s to 60 s, 45 s and 35 s, so each 10 °C did not save the same time.'),
        q('p9-ln-rays-de1', 'explain', 'p9-ln-rays', 'p9-lenses',
          'Nhìn qua một thấu kính, con thấy ảnh như mũi tên đỏ trong hình. Đó là thấu kính loại nào?',
          'Looking through a lens, you see the image shown by the red arrow. What kind of lens is it?',
          [
            o('Hội tụ, vì ảnh cùng phía với vật', 'Converging: the image is on the same side', 'Ảnh ảo của cả hai loại thấu kính đều ở cùng phía với vật. Con so thêm chiều cao.', 'Both kinds of lens give virtual images on the same side. Compare the heights too.'),
            o('Hội tụ, vì ảnh cùng chiều với vật', 'Converging: the image is upright', 'Thấu kính hội tụ cũng cho ảnh cùng chiều, nhưng khi đó ảnh lớn hơn vật. Con so hai mũi tên.', 'A converging lens can give an upright image, but then it is larger. Compare the two arrows.'),
            o('Phân kì, vì ảnh cùng chiều, nhỏ hơn vật', 'Diverging: the image is upright and smaller', 'Chỉ thấu kính phân kì mới cho ảnh như vậy.', 'Only a diverging lens gives such an image.', true),
            o('Loại nào cũng được, tuỳ chỗ đặt vật', 'Either kind, depending on the object’s place', 'Con xét ảnh cùng chiều của thấu kính hội tụ, xem có lúc nào ảnh ấy nhỏ hơn vật không.', 'Think about upright images from a converging lens. Are they ever smaller than the object?')
          ],
          'Ảnh cùng chiều với vật là ảnh ảo. Thấu kính hội tụ cho ảnh ảo lớn hơn vật, thấu kính phân kì cho ảnh ảo nhỏ hơn vật. Ở đây ảnh thấp hơn vật.',
          'An upright image is virtual. A converging lens makes it larger than the object, a diverging lens makes it smaller. Here the image is shorter.'),
        q('p9-ln-rays-de2', 'predict', 'p9-ln-rays', 'p9-lenses',
          'Thấu kính hội tụ có tiêu cự 20 cm. Đặt vật ở chỗ nào thì hứng được trên màn một ảnh lớn hơn vật?',
          'A converging lens has a focal length of 20 cm. At which place does the object give an image on a screen that is larger than the object?',
          [
            o('Chỗ 1', 'Place 1', 'Vật xa hơn 2f thì ảnh hứng được trên màn, nhưng nhỏ hơn vật. Con thử dời vật lại gần.', 'Beyond 2f the image can be caught on a screen, but it is smaller. Try moving the object closer.'),
            o('Chỗ 2', 'Place 2', 'Chỗ này đúng bằng 2f nên ảnh cao bằng vật. Con so các chỗ khác với f và 2f.', 'This is exactly 2f, so the image is as tall as the object. Compare the other places with f and 2f.'),
            o('Chỗ 3', 'Place 3', '30 cm nằm giữa f và 2f.', '30 cm is between f and 2f.', true),
            o('Chỗ 4', 'Place 4', 'Vật gần hơn F thì ảnh lớn hơn vật, nhưng là ảnh ảo. Con xem có hứng được trên màn không.', 'Closer than F the image is larger, but it is virtual. Can a screen catch it?')
          ],
          'Muốn hứng được ảnh thì vật phải xa hơn f = 20 cm. Ở 2f = 40 cm ảnh cao bằng vật. Vật ở trong khoảng từ 20 cm đến 40 cm thì ảnh thật lớn hơn vật.',
          'To catch an image, the object must be farther than f = 20 cm. At 2f = 40 cm the image is as tall as the object. Between 20 cm and 40 cm the real image is larger.'),
        q('p9-ln-magnifier-de1', 'compute', 'p9-ln-magnifier', 'p9-lenses',
          'Trên khung một kính lúp có ghi 2x. Tiêu cự của kính là bao nhiêu?',
          'A magnifier is marked 2x. What is its focal length?',
          [
            o('12,5 cm', '12.5 cm', 'f = 25 : 2 = 12,5.', 'f = 25 : 2 = 12.5.', true),
            o('50 cm', '50 cm', 'Cách này lấy 25 nhân 2. Số bội giác càng lớn thì tiêu cự phải càng ngắn.', 'This multiplies 25 by 2. A larger magnification means a shorter focal length.'),
            o('0,08 cm', '0.08 cm', 'Cách này lấy 2 chia 25. Con viết G = 25/f rồi tìm f.', 'This divides 2 by 25. Write G = 25/f and solve for f.'),
            o('23 cm', '23 cm', 'Cách này lấy 25 trừ 2. Trong công thức G = 25/f không có phép trừ.', 'This is 25 minus 2. There is no subtraction in G = 25/f.')
          ],
          'Từ G = 25/f, với f tính bằng cm, suy ra f = 25/G = 25 : 2 = 12,5 (cm).',
          'From G = 25/f, with f in cm, we get f = 25/G = 25 : 2 = 12.5 (cm).'),
        q('p9-ln-magnifier-de2', 'real-world', 'p9-ln-magnifier', 'p9-lenses',
          'Bốn bạn soi con tem, mỗi bạn giữ kính lúp cách tem như trong bảng. Bạn nào thấy hình trên tem to lên và cùng chiều?',
          'Four friends look at a stamp, each holding a magnifier at the distance in the table. Who sees the picture larger and the right way up?',
          [
            o('An', 'An', 'Kính 10x có tiêu cự rất ngắn. Con tính f = 25/G rồi so với 4 cm.', 'A 10x glass has a very short focal length. Find f = 25/G and compare it with 4 cm.'),
            o('Bình', 'Binh', 'Con tính tiêu cự của kính 5x rồi so với 7 cm. Vật phải ở gần hơn tiêu cự.', 'Find the focal length of the 5x glass and compare it with 7 cm. The object must be closer than that.'),
            o('Chi', 'Chi', 'f = 25 : 2,5 = 10 cm, còn tem chỉ cách 8 cm.', 'f = 25 : 2.5 = 10 cm, and the stamp is only 8 cm away.', true),
            o('Dũng', 'Dung', 'Số bội giác lớn nhất nhưng tiêu cự ngắn nhất. Con tính f = 25/G rồi so với 3 cm.', 'It has the largest number but the shortest focal length. Find f = 25/G and compare it with 3 cm.')
          ],
          'Muốn ảnh to và cùng chiều thì vật phải gần hơn tiêu cự f = 25/G. Tiêu cự lần lượt là 2,5 cm, 5 cm, 10 cm, 2 cm. Chỉ Chi giữ kính cách tem 8 cm, nhỏ hơn 10 cm.',
          'For a large, upright image the object must be closer than f = 25/G. The focal lengths are 2.5 cm, 5 cm, 10 cm and 2 cm. Only Chi’s distance, 8 cm, is less than f = 10 cm.'),
        q('p9-lf-method-de1', 'find-error', 'p9-lf-method', 'p9-lab-focal-length',
          'Ảnh đã nét và cao bằng vật. Thấu kính khá dày, Sơn chỉ đo từ vật tới mặt kính gần vật nhất rồi chia cho 2. Tiêu cự Sơn tìm được so với tiêu cự thật thế nào?',
          'The image is sharp and as tall as the object. The lens is quite thick. Son only measures from the object to the nearest face of the lens and divides by 2. How does this compare with the real focal length?',
          [
            o('Nhỏ hơn, vì thiếu đoạn tới quang tâm', 'Smaller: the part up to the optical centre is missing', 'Quang tâm nằm trong lòng kính nên đoạn đo bị ngắn.', 'The optical centre is inside the glass, so the measured length is too short.', true),
            o('Đúng bằng, vì lúc này d = 2f', 'Exactly right, because now d = 2f', 'Đúng là d = 2f, nhưng d phải tính tới quang tâm. Con xem Sơn đo tới đâu.', 'It is true that d = 2f, but d goes to the optical centre. Where did Son measure to?'),
            o('Lớn hơn, vì đo cả bề dày của kính', 'Larger, because the lens thickness is included', 'Sơn dừng ở mặt kính gần vật, chưa đi vào trong kính. Con vẽ thử đoạn Sơn đo.', 'Son stopped at the near face and did not go into the glass. Draw the length Son measured.'),
            o('Chỉ bằng một nửa, vì phải chia cho 4', 'Only half, because you must divide by 4', 'Chia 4 là khi lấy cả đoạn từ vật tới màn. Sơn chỉ đo một bên.', 'You divide by 4 when you use the whole distance from object to screen. Son measured one side only.')
          ],
          'd tính từ vật tới quang tâm O nằm trong lòng kính. Đo tới mặt kính thì thiếu một đoạn, nên f ra nhỏ hơn. Đo từ vật tới màn rồi chia 4 thì không cần chạm tới O.',
          'd goes from the object to the optical centre O inside the glass. Measuring to the face misses a part, so f comes out too small. Measuring from object to screen and dividing by 4 avoids the need to reach O.'),
        q('p9-lf-method-de2', 'real-world', 'p9-lf-method', 'p9-lab-focal-length',
          'Các tia sáng gặp nhau ở chấm đỏ nên trên màn không có ảnh, dù khoảng cách đã đúng. Phải sửa thế nào?',
          'The rays meet at the red dot, so there is no image on the screen even though the distances are right. What should be done?',
          [
            o('Nâng thấu kính cho tâm nằm trên trục', 'Raise the lens so its centre is on the axis', 'Tâm của đèn, vật, thấu kính và màn phải thẳng hàng.', 'The centres of lamp, object, lens and screen must be in line.', true),
            o('Dịch màn ra xa thấu kính hơn', 'Move the screen farther from the lens', 'Dịch màn dọc theo trục thì chấm đỏ vẫn nằm dưới mép màn. Con xem bộ phận nào lệch trục.', 'Moving the screen along the axis still leaves the dot below it. Which part is off the axis?'),
            o('Thay bằng thấu kính có tiêu cự dài hơn', 'Use a lens with a longer focal length', 'Thay kính thì khoảng cách lại sai. Con so độ cao của tâm thấu kính với trục.', 'A new lens would make the distances wrong. Compare the height of the lens centre with the axis.'),
            o('Dùng một chiếc đèn sáng hơn nhiều', 'Use a much brighter lamp', 'Đèn sáng hơn không đổi chỗ các tia gặp nhau. Con xem bộ phận nào lệch trục.', 'A brighter lamp does not move the point where the rays meet. Which part is off the axis?')
          ],
          'Tâm thấu kính đang thấp hơn trục nên ảnh chạy xuống dưới mép màn. Nâng thấu kính lên cho mọi thứ thẳng hàng thì ảnh trở lại giữa màn.',
          'The centre of the lens is below the axis, so the image drops under the screen. Raise the lens until everything is in line and the image comes back to the middle.'),
        q('p9-lf-compute-de1', 'compute', 'p9-lf-compute', 'p9-lab-focal-length',
          'Bảng ghi ba lần đo, lần nào ảnh cũng nét và cao bằng vật (số giả sử). Tiêu cự trung bình của thấu kính là bao nhiêu?',
          'The table shows three trials. Each time the image was sharp and as tall as the object (made-up numbers). What is the mean focal length?',
          [
            o('120 mm', '120 mm', 'Cách này lấy (d + d′) chia 2. Con đếm lại từ vật tới màn dài mấy lần f.', 'This divides (d + d′) by 2. How many times f is it from object to screen?'),
            o('240 mm', '240 mm', 'Đây là cả đoạn từ vật tới màn. Con còn một phép chia nữa.', 'This is the whole distance from object to screen. There is one more division.'),
            o('180 mm', '180 mm', 'Cách này cộng cả sáu số rồi chia 4. Con tính trung bình từng cột trước.', 'This adds all six numbers and divides by 4. Find the mean of each column first.'),
            o('60 mm', '60 mm', '(122 + 118) : 4 = 60.', '(122 + 118) : 4 = 60.', true)
          ],
          'Trung bình của d là 366 : 3 = 122 (mm), của d′ là 354 : 3 = 118 (mm). f = (122 + 118) : 4 = 60 (mm).',
          'The mean of d is 366 : 3 = 122 (mm) and the mean of d′ is 354 : 3 = 118 (mm). f = (122 + 118) : 4 = 60 (mm).'),
        q('p9-lf-compute-de2', 'compute', 'p9-lf-compute', 'p9-lab-focal-length',
          'Thấu kính có tiêu cự 95 mm. Vật đặt ở vạch 40 mm trên thước của giá. Muốn có ảnh nét, cao bằng vật thì đặt màn ở vạch nào?',
          'A lens has a focal length of 95 mm. The object is at the 40 mm mark on the bench. Where should the screen go to get a sharp image as tall as the object?',
          [
            o('Vạch 135 mm', 'The 135 mm mark', 'Cách này chỉ đi thêm một lần f. Con nhớ lại từ vật tới màn dài mấy lần f.', 'This adds only one f. How many times f is it from object to screen?'),
            o('Vạch 230 mm', 'The 230 mm mark', 'Đây là chỗ của thấu kính, cách vật 2f. Màn còn ở xa hơn.', 'This is where the lens goes, 2f from the object. The screen is farther.'),
            o('Vạch 380 mm', 'The 380 mm mark', 'Số 380 là khoảng cách từ vật tới màn. Con nhớ vật không nằm ở vạch 0.', '380 is the distance from object to screen. Remember that the object is not at 0.'),
            o('Vạch 420 mm', 'The 420 mm mark', '40 + 4 · 95 = 420.', '40 + 4 · 95 = 420.', true)
          ],
          'Ở vị trí đối xứng, từ vật tới màn dài 4f = 4 · 95 = 380 (mm). Vật ở vạch 40 nên màn ở vạch 40 + 380 = 420 (mm).',
          'In the symmetric position the distance from object to screen is 4f = 4 · 95 = 380 (mm). The object is at 40, so the screen goes at 40 + 380 = 420 (mm).')
      ]
    },
    {
      id: 'vatly9-ohm-dien-nang',
      title: { vi: 'Vật lí 9 · Định luật Ohm, công suất điện và điện năng', en: 'Physics 9 · Ohm’s law, electric power and energy' },
      goal: GOAL,
      reviews: ['p9-ohm', 'p9-electric-power'],
      levels: [
        lv('p9-oh-law', 'Điện trở và định luật Ohm', 'Resistance and Ohm’s law'),
        lv('p9-oh-circuits', 'Mắc nối tiếp, mắc song song', 'Series and parallel'),
        lv('p9-ep-power', 'Công suất điện', 'Electric power'),
        lv('p9-ep-energy', 'Điện năng và tiết kiệm điện', 'Electrical energy and saving')
      ],
      questions: [
        q('p9-oh-law-de1', 'explain', 'p9-oh-law', 'p9-ohm',
          'Bảng ghi cường độ dòng điện qua bốn vật khi đặt vào 2 V, 4 V rồi 6 V (số giả sử). Vật nào có điện trở không đổi?',
          'The table shows the current through four items at 2 V, 4 V and 6 V (made-up numbers). Which item has a constant resistance?',
          [
            o('Vật P', 'Item P', 'Ở vật này, dòng điện đứng yên chứ không phải điện trở. Con tính R = U / I ở từng cột.', 'Here the current stays the same, not the resistance. Find R = U / I in each column.'),
            o('Vật Q', 'Item Q', 'U gấp đôi nhưng I chưa gấp đôi. Con tính R = U / I ở từng cột.', 'U doubles but I does not. Find R = U / I in each column.'),
            o('Vật R', 'Item R', 'U : I ở cả ba cột đều bằng 20 Ω.', 'U : I is 20 Ω in all three columns.', true),
            o('Vật S', 'Item S', 'Dòng điện tăng đều 0,1 A nhưng không tỉ lệ với U. Con tính R = U / I ở từng cột.', 'The current rises by 0.1 A each time but is not proportional to U. Find R = U / I in each column.')
          ],
          'Điện trở không đổi thì U gấp mấy lần, I gấp bấy nhiêu. Với vật R: 2 : 0,1 = 4 : 0,2 = 6 : 0,3 = 20 (Ω).',
          'With a constant resistance, I grows as many times as U. For item R: 2 : 0.1 = 4 : 0.2 = 6 : 0.3 = 20 (Ω).'),
        q('p9-oh-law-de2', 'what-if', 'p9-oh-law', 'p9-ohm',
          'Một sợi dây dài 30 m có điện trở 6 Ω. Cắt đôi rồi chập hai nửa sát nhau thành một dây dài 15 m, tiết diện gấp đôi. Điện trở của dây mới là bao nhiêu?',
          'A wire 30 m long has a resistance of 6 Ω. It is cut in half and the halves are laid together to make one wire 15 m long with twice the cross-section. What is the new resistance?',
          [
            o('3 Ω', '3 Ω', 'Cách này mới tính một thay đổi. Con xem cả chiều dài lẫn tiết diện.', 'This counts only one change. Look at both the length and the cross-section.'),
            o('1,5 Ω', '1.5 Ω', 'Ngắn đi một nửa và to gấp đôi, nên điện trở giảm 4 lần.', 'Half as long and twice as thick, so the resistance is 4 times smaller.', true),
            o('6 Ω', '6 Ω', 'Hai thay đổi này không bù nhau. Con xét riêng từng cái trong R = ρ · l / S.', 'The two changes do not cancel. Take them one at a time in R = ρ · l / S.'),
            o('24 Ω', '24 Ω', 'Cách này làm điện trở tăng. Dây ngắn hơn và to hơn thì cản nhiều hơn hay ít hơn?', 'This makes the resistance grow. Does a shorter, thicker wire resist more or less?')
          ],
          'R = ρ · l / S. Chiều dài còn một nửa làm R giảm 2 lần, tiết diện gấp đôi làm R giảm 2 lần nữa: 6 : 4 = 1,5 (Ω).',
          'R = ρ · l / S. Half the length halves R, and twice the cross-section halves it again: 6 : 4 = 1.5 (Ω).'),
        q('p9-oh-circuits-de1', 'compute', 'p9-oh-circuits', 'p9-ohm',
          'Trong mạch điện ở hình, ampe kế chỉ 0,3 A. Hiệu điện thế U của nguồn là bao nhiêu? Bỏ qua điện trở của dây nối và ampe kế.',
          'In the circuit shown, the ammeter reads 0.3 A. What is the source voltage U? Ignore the resistance of the wires and the ammeter.',
          [
            o('2,1 V', '2.1 V', 'Đây mới là hiệu điện thế ở R₁. Nguồn còn phải lo cả R₂.', 'This is only the voltage across R₁. The source must also supply R₂.'),
            o('6 V', '6 V', 'Rtđ = 20 Ω nên U = 0,3 · 20.', 'The total resistance is 20 Ω, so U = 0.3 · 20.', true),
            o('3,9 V', '3.9 V', 'Đây mới là hiệu điện thế ở R₂. Nguồn còn phải lo cả R₁.', 'This is only the voltage across R₂. The source must also supply R₁.'),
            o('67 V', '67 V', 'Cách này lấy điện trở chia cho dòng điện. Con viết I = U / R rồi tìm U.', 'This divides resistance by current. Write I = U / R and solve for U.')
          ],
          'Hai điện trở mắc nối tiếp nên Rtđ = 7 + 13 = 20 (Ω). U = I · Rtđ = 0,3 · 20 = 6 (V).',
          'The resistors are in series, so the total resistance is 7 + 13 = 20 (Ω). U = 0.3 · 20 = 6 (V).'),
        q('p9-oh-circuits-de2', 'what-if', 'p9-oh-circuits', 'p9-ohm',
          'Lúc đầu cả hai nhánh đều chạy tốt, dòng điện ở mạch chính là 1 A. Sau đó nhánh 15 Ω bị đứt như hình. Dòng điện ở mạch chính bây giờ là bao nhiêu? Nguồn vẫn giữ 6 V.',
          'At first both branches worked and the main current was 1 A. Then the 15 Ω branch broke, as in the picture. What is the main current now? The source stays at 6 V.',
          [
            o('Vẫn là 1 A', 'Still 1 A', 'Dòng của nhánh đứt không dồn sang nhánh kia. Con tính dòng của nhánh còn lại bằng U / R.', 'The current of the broken branch does not move to the other one. Find the remaining current with U / R.'),
            o('Chỉ còn 0,4 A', 'Only 0.4 A', 'Đây là dòng điện của nhánh đã đứt lúc trước. Con tính cho nhánh còn chạy.', 'This was the current in the broken branch. Work it out for the branch that still works.'),
            o('Bằng 0 A', 'It is 0 A', 'Nhánh 10 Ω vẫn nối kín với nguồn. Con lần theo đường đi của dòng điện.', 'The 10 Ω branch is still a closed loop with the source. Trace the path of the current.'),
            o('Còn 0,6 A', 'It is 0.6 A', '6 : 10 = 0,6.', '6 : 10 = 0.6.', true)
          ],
          'Nhánh 10 Ω vẫn nhận 6 V nên dòng qua nhánh này vẫn là 6 : 10 = 0,6 (A). Nhánh 15 Ω hết dòng, nên mạch chính chỉ còn dòng của nhánh 10 Ω.',
          'The 10 Ω branch still gets 6 V, so its current is still 6 : 10 = 0.6 (A). The 15 Ω branch carries nothing, so the main current is just that of the 10 Ω branch.'),
        q('p9-ep-power-de1', 'compute', 'p9-ep-power', 'p9-electric-power',
          'Đèn xe máy ghi 12 V – 18 W. Khi đèn sáng bình thường, cường độ dòng điện qua đèn là bao nhiêu?',
          'A motorbike lamp is marked 12 V – 18 W. What is the current through it when it works normally?',
          [
            o('216 A', '216 A', 'Cách này nhân hai số trên nhãn. Con viết P = U · I rồi tìm I.', 'This multiplies the two numbers. Write P = U · I and solve for I.'),
            o('0,67 A', '0.67 A', 'Cách này lấy số vôn chia cho số oát. Con xem lại số nào chia cho số nào.', 'This divides volts by watts. Check which number goes on top.'),
            o('1,5 A', '1.5 A', 'I = P : U = 18 : 12.', 'I = P : U = 18 : 12.', true),
            o('6 A', '6 A', 'Cách này lấy 18 trừ 12. Oát và vôn là hai đơn vị khác nhau, không trừ được.', 'This is 18 minus 12. Watts and volts are different units and cannot be subtracted.')
          ],
          'Đèn sáng bình thường thì U = 12 V, P = 18 W. Từ P = U · I suy ra I = 18 : 12 = 1,5 (A).',
          'Working normally, U = 12 V and P = 18 W. From P = U · I we get I = 18 : 12 = 1.5 (A).'),
        q('p9-ep-power-de2', 'compute', 'p9-ep-power', 'p9-electric-power',
          'Hai dây nung mắc nối tiếp vào nguồn 15 V như hình. Dây nào có công suất lớn hơn?',
          'Two heating wires are in series with a 15 V source, as shown. Which wire has the greater power?',
          [
            o('Dây 20 Ω, gấp đôi dây 10 Ω', 'The 20 Ω wire, twice the 10 Ω wire', 'Cùng dòng 0,5 A, dây 20 Ω nhận 10 V, dây kia chỉ 5 V.', 'With the same 0.5 A, the 20 Ω wire gets 10 V and the other only 5 V.', true),
            o('Dây 10 Ω, gấp đôi dây 20 Ω', 'The 10 Ω wire, twice the 20 Ω wire', 'Điều này đúng khi hai dây mắc song song. Ở đây chúng chung một dòng điện, con tính U của từng dây.', 'That is true in parallel. Here they share one current, so find the voltage across each wire.'),
            o('Bằng nhau, vì chung một dòng điện', 'Equal, as they share one current', 'Chung dòng điện nhưng hiệu điện thế ở hai dây khác nhau. Con dùng P = U · I cho từng dây.', 'The current is shared but the voltages differ. Use P = U · I for each wire.'),
            o('Dây 20 Ω, gấp bốn dây 10 Ω', 'The 20 Ω wire, four times the 10 Ω wire', 'Dây này đúng là mạnh hơn. Con tính lại U của từng dây rồi nhân với cùng một I.', 'This wire is the stronger one. Find U for each wire again and multiply by the same I.')
          ],
          'I = 15 : (10 + 20) = 0,5 (A). Dây 10 Ω: 5 V · 0,5 A = 2,5 W. Dây 20 Ω: 10 V · 0,5 A = 5 W.',
          'I = 15 : (10 + 20) = 0.5 (A). The 10 Ω wire: 5 V · 0.5 A = 2.5 W. The 20 Ω wire: 10 V · 0.5 A = 5 W.'),
        q('p9-ep-energy-de1', 'compute', 'p9-ep-energy', 'p9-electric-power',
          'Bảng ghi công suất trung bình và thời gian chạy mỗi ngày của bốn máy (số giả sử). Máy nào dùng nhiều điện năng nhất trong một ngày?',
          'The table shows the average power and the daily running time of four devices (made-up numbers). Which one uses the most energy in a day?',
          [
            o('Bếp từ', 'The cooktop', 'Máy này có công suất lớn nhất nhưng chạy chưa tới một giờ. Con nhân thêm thời gian.', 'It has the highest power but runs for less than an hour. Multiply by the time.'),
            o('Máy giặt', 'The washer', 'Con đổi mọi thời gian ra giờ, rồi tính P · t cho cả bốn máy.', 'Change all times to hours, then find P · t for all four.'),
            o('Tivi', 'The TV', 'Tivi chạy khá lâu, nhưng còn máy chạy lâu hơn. Con tính P · t cho cả bốn máy.', 'The TV runs for a long time, but another device runs longer. Find P · t for all four.'),
            o('Tủ lạnh', 'The fridge', '60 · 24 = 1 440 Wh, nhiều nhất bảng.', '60 · 24 = 1 440 Wh, the most in the table.', true)
          ],
          'Điện năng = P · t. Bếp từ: 1 500 · 40/60 = 1 000 Wh. Máy giặt: 500 Wh. Tivi: 540 Wh. Tủ lạnh: 1 440 Wh. Công suất nhỏ mà chạy cả ngày vẫn tốn nhiều.',
          'Energy = P · t. Cooktop: 1 500 · 40/60 = 1 000 Wh. Washer: 500 Wh. TV: 540 Wh. Fridge: 1 440 Wh. A low power running all day still adds up.'),
        q('p9-ep-energy-de2', 'real-world', 'p9-ep-energy', 'p9-electric-power',
          'Giả sử bộ thu truyền hình ở chế độ chờ vẫn dùng 5 W, mỗi ngày chờ 20 giờ. Tắt hẳn bộ thu trong những giờ ấy thì 30 ngày bớt được bao nhiêu điện?',
          'Suppose a TV box on standby still uses 5 W, for 20 hours a day. How much energy is saved in 30 days by switching it off completely during those hours?',
          [
            o('3 000 kWh', '3 000 kWh', 'Số 3 000 này tính bằng Wh. Con đổi sang kWh.', 'This 3 000 is in Wh. Change it to kWh.'),
            o('3 kWh', '3 kWh', '0,005 · 20 · 30 = 3.', '0.005 · 20 · 30 = 3.', true),
            o('0,1 kWh', '0.1 kWh', 'Đây mới là phần bớt được trong một ngày. Con tính cho cả 30 ngày.', 'This is the saving for one day. Work it out for 30 days.'),
            o('0,15 kWh', '0.15 kWh', 'Cách này nhân 5 W với 30 mà quên số giờ mỗi ngày.', 'This multiplies 5 W by 30 but forgets the hours each day.')
          ],
          'Mỗi ngày bớt 5 · 20 = 100 (Wh). 30 ngày bớt 100 · 30 = 3 000 (Wh) = 3 (kWh).',
          'Each day saves 5 · 20 = 100 (Wh). 30 days save 100 · 30 = 3 000 (Wh) = 3 (kWh).')
      ]
    },
    {
      id: 'vatly9-sac-du-phong-cam-ung',
      title: { vi: 'Vật lí 9 · Sạc dự phòng, cảm ứng điện từ và an toàn điện', en: 'Physics 9 · Power banks, induction and electrical safety' },
      goal: GOAL,
      reviews: ['p9-power-bank', 'p9-induction-ac'],
      levels: [
        lv('p9-pb-wh', 'Đổi mAh sang Wh', 'Changing mAh to Wh'),
        lv('p9-pb-limit', 'Giới hạn Wh khi đi máy bay', 'Wh limits on flights'),
        lv('p9-pb-safety', 'Mang sạc dự phòng an toàn', 'Carrying power banks safely'),
        lv('p9-ia-induction', 'Cảm ứng điện từ, dòng xoay chiều', 'Induction and alternating current'),
        lv('p9-ia-effects', 'Tác dụng của dòng điện, an toàn điện', 'Effects of current, electrical safety')
      ],
      questions: [
        q('p9-pb-wh-de1', 'compute', 'p9-pb-wh', 'p9-power-bank',
          'Bảng ghi số V và số mAh của bốn bộ pin. Bộ pin nào chứa nhiều năng lượng nhất?',
          'The table gives the V and mAh of four battery packs. Which pack stores the most energy?',
          [
            o('Bộ pin 1', 'Pack 1', 'Bộ này có số mAh lớn nhất, nhưng số V nhỏ nhất. Con tính số Wh.', 'It has the most mAh but the lowest voltage. Work out the Wh.'),
            o('Bộ pin 2', 'Pack 2', 'Con nhân số V với số mAh rồi chia 1 000 cho từng bộ, sau đó so lại.', 'For each pack, multiply V by mAh and divide by 1 000, then compare again.'),
            o('Bộ pin 3', 'Pack 3', '11,1 · 3,5 = 38,85 Wh, lớn nhất bảng.', '11.1 · 3.5 = 38.85 Wh, the largest in the table.', true),
            o('Bộ pin 4', 'Pack 4', 'Bộ này có số V lớn nhất, nhưng số mAh nhỏ nhất. Con tính số Wh.', 'It has the highest voltage but the fewest mAh. Work out the Wh.')
          ],
          'Số Wh = số V · số mAh : 1 000. Bộ 1: 37 Wh, bộ 2: 29,6 Wh, bộ 3: 38,85 Wh, bộ 4: 35,52 Wh.',
          'Wh = V · mAh : 1 000. Pack 1: 37 Wh, pack 2: 29.6 Wh, pack 3: 38.85 Wh, pack 4: 35.52 Wh.'),
        q('p9-pb-wh-de2', 'find-error', 'p9-pb-wh', 'p9-power-bank',
          'Vỏ cục sạc ghi: lõi pin 3,7 V, 6 000 mAh; cổng ra 5 V. Hà tính năng lượng của lõi pin là 5 · 6 = 30 Wh. Hà sai ở đâu?',
          'A power bank is marked: cell 3.7 V, 6 000 mAh; output 5 V. Ha works out the energy in the cell as 5 · 6 = 30 Wh. What is wrong?',
          [
            o('Hà đổi sai, 6 000 mAh phải là 60 Ah', 'The change is wrong: 6 000 mAh is 60 Ah', '1 Ah bằng 1 000 mAh nên phần đổi này của Hà đúng. Con xem số còn lại.', '1 Ah is 1 000 mAh, so that change is right. Look at the other number.'),
            o('Hà phải chia 5 cho 6, không được nhân', 'It should be 5 divided by 6, not times', 'Năng lượng bằng số V nhân số Ah, nên phép nhân là hợp. Con xem lại số V.', 'Energy is V times Ah, so multiplying is right. Check the voltage.'),
            o('Hà quên nhân kết quả thêm với 1 000', 'Ha forgot to multiply the result by 1 000', 'Đổi mAh sang Ah thì đã chia 1 000, không phải nhân lại. Con xem lại số V.', 'Changing mAh to Ah already divided by 1 000. Check the voltage instead.'),
            o('Hà lấy số V của cổng ra thay cho lõi pin', 'Ha used the output voltage, not the cell’s', 'Số 6 000 mAh đi cùng với 3,7 V của lõi.', 'The 6 000 mAh goes with the cell’s 3.7 V.', true)
          ],
          'Số mAh của lõi phải đi cùng số V của lõi: 3,7 · 6 = 22,2 (Wh). Số 5 V là hiệu điện thế ở cổng ra.',
          'The cell’s mAh must go with the cell’s voltage: 3.7 · 6 = 22.2 (Wh). The 5 V is the voltage at the output.'),
        q('p9-pb-limit-de1', 'compute', 'p9-pb-limit', 'p9-power-bank',
          'Nhà máy ghép các lõi pin giống nhau thành một cục sạc, mỗi lõi chứa 12 Wh. Muốn cục sạc không quá 100 Wh thì ghép được nhiều nhất bao nhiêu lõi?',
          'A factory builds a power bank from identical cells of 12 Wh each. What is the largest number of cells if the power bank must not exceed 100 Wh?',
          [
            o('9 lõi', '9 cells', 'Cách này làm tròn lên. Con nhân lại 9 · 12 rồi so với 100.', 'This rounds up. Multiply 9 · 12 and compare with 100.'),
            o('13 lõi', '13 cells', 'Số này ứng với mức 160 Wh phải hỏi hãng. Đề cho giới hạn khác.', 'This fits the 160 Wh level that needs airline approval. The question gives another limit.'),
            o('8 lõi', '8 cells', '8 · 12 = 96, còn thêm một lõi nữa thì vượt 100.', '8 · 12 = 96, and one more cell would go over 100.', true),
            o('88 lõi', '88 cells', 'Cách này lấy 100 trừ 12. Con viết số Wh của n lõi rồi cho không quá 100.', 'This is 100 minus 12. Write the Wh of n cells and keep it at 100 or less.')
          ],
          '12 · n ≤ 100 nên n ≤ 100 : 12 ≈ 8,3. Số lõi là số nguyên nên nhiều nhất là 8.',
          '12 · n ≤ 100, so n ≤ 100 : 12 ≈ 8.3. The number of cells is whole, so the most is 8.'),
        q('p9-pb-limit-de2', 'compute', 'p9-pb-limit', 'p9-power-bank',
          'Pin rời cho máy bay chụp ảnh có hiệu điện thế 22,2 V. Cửa hàng có bốn cỡ. Cỡ lớn nhất mà vẫn không quá 100 Wh là cỡ nào?',
          'Spare batteries for a camera drone are 22.2 V. The shop has four sizes. Which is the largest one that does not exceed 100 Wh?',
          [
            o('4 000 mAh', '4 000 mAh', 'Cỡ này được mang, nhưng chưa phải lớn nhất. Con giải 22,2 · Q / 1 000 ≤ 100.', 'This one is allowed but is not the largest. Solve 22.2 · Q / 1 000 ≤ 100.'),
            o('4 500 mAh', '4 500 mAh', '22,2 · 4,5 = 99,9 Wh.', '22.2 · 4.5 = 99.9 Wh.', true),
            o('5 000 mAh', '5 000 mAh', 'Con nhân 22,2 với 5 xem có quá 100 không.', 'Multiply 22.2 by 5 and see whether it goes over 100.'),
            o('27 000 mAh', '27 000 mAh', 'Mức này dành cho lõi 3,7 V. Pin ở đây có số V lớn gấp 6.', 'This level is for a 3.7 V cell. The voltage here is 6 times larger.')
          ],
          '22,2 · Q / 1 000 ≤ 100 nên Q ≤ 100 000 : 22,2 ≈ 4 505. Trong bốn cỡ, 4 500 mAh là cỡ lớn nhất còn thoả.',
          '22.2 · Q / 1 000 ≤ 100, so Q ≤ 100 000 : 22.2 ≈ 4 505. Of the four sizes, 4 500 mAh is the largest that fits.'),
        q('p9-pb-safety-de1', 'real-world', 'p9-pb-safety', 'p9-power-bank',
          'Bảng ghi sạc dự phòng của bốn hành khách, cục nào cũng còn lành và được bọc riêng. Khách nào mang đúng quy định?',
          'The table shows the power banks of four passengers. Every power bank is undamaged and wrapped separately. Who follows the rules?',
          [
            o('Khách 1', 'Passenger 1', 'Mỗi cục đều nhỏ, nhưng con đếm lại số cục một người được mang.', 'Each one is small, but count how many one person may carry.'),
            o('Khách 2', 'Passenger 2', 'Đủ hai cục, mỗi cục không quá 100 Wh, để trong hành lý xách tay.', 'Two power banks, each under 100 Wh, in cabin baggage.', true),
            o('Khách 3', 'Passenger 3', 'Chỉ một cục nhỏ, nhưng con xem lại chỗ để.', 'Only one small power bank, but check where it is kept.'),
            o('Khách 4', 'Passenger 4', 'Chỗ để đúng rồi. Con so số Wh với mức 160 Wh.', 'The place is right. Compare the Wh with the 160 Wh level.')
          ],
          'Khách 1 mang quá 2 cục. Khách 3 để trong hành lý ký gửi. Khách 4 có cục trên 160 Wh. Quy định có thể thay đổi, nên xem trang của hãng trước ngày bay.',
          'Passenger 1 has more than 2. Passenger 3 put one in hold baggage. Passenger 4 has one above 160 Wh. Rules can change, so check the airline’s page before flying.'),
        q('p9-pb-safety-de2', 'real-world', 'p9-pb-safety', 'p9-power-bank',
          'Tối trước ngày bay, cục sạc 37 Wh rơi xuống đất, vỏ móp hẳn một góc. Cắm thử thì vẫn sạc được điện thoại. Con nên làm gì?',
          'The night before a flight, a 37 Wh power bank falls and one corner is badly dented. It still charges a phone. What should you do?',
          [
            o('Ngừng dùng, để ở nhà và báo người lớn', 'Stop using it, leave it home and tell an adult', 'Lõi pin bị móp có thể tự nóng rồi cháy, dù lúc này vẫn sạc được.', 'A dented cell can heat up and catch fire even if it still works now.', true),
            o('Vẫn mang theo, vì chưa tới 100 Wh', 'Take it, because it is under 100 Wh', 'Số Wh đạt chưa đủ. Lõi pin bị móp có thể tự nóng lên rồi cháy.', 'The Wh is fine, but that is not enough. A dented cell can heat up by itself and catch fire.'),
            o('Bỏ vào vali ký gửi cho xa mọi người', 'Put it in hold baggage, away from people', 'Dưới khoang hàng không ai thấy khói để xử lí sớm. Con nghĩ xem cục sạc này còn an toàn không.', 'Nobody in the hold would see smoke early. Is this power bank still safe at all?'),
            o('Nắn lại góc móp cho phẳng rồi mang đi', 'Press the corner flat again and take it', 'Ép hay nắn có thể làm lõi pin bị chập. Con đừng tác động thêm vào cục sạc.', 'Pressing it can cause a short circuit inside. Do not do anything more to it.')
          ],
          'Cục sạc phồng, móp hay nóng lạ thì ngừng dùng và báo người lớn. Vẫn sạc được chưa có nghĩa là an toàn.',
          'If a power bank is swollen, dented or strangely hot, stop using it and tell an adult. Still charging does not mean it is safe.'),
        q('p9-ia-induction-de1', 'explain', 'p9-ia-induction', 'p9-induction-ac',
          'Đồ thị cho biết số đường sức từ qua một cuộn dây kín thay đổi theo thời gian. Khoảng nào trong cuộn dây không có dòng điện cảm ứng?',
          'The graph shows how the number of field lines through a closed coil changes with time. When is there no induced current in the coil?',
          [
            o('Từ giây 2 đến giây 5', 'From 2 s to 5 s', 'Số đường sức từ lớn nhất nhưng không thay đổi.', 'The number of field lines is largest but does not change.', true),
            o('Từ giây 0 đến giây 2', 'From 0 s to 2 s', 'Lúc này số đường sức từ đang tăng. Con nhớ lại khi nào kim điện kế về 0.', 'The number of field lines is growing here. When does the galvanometer needle go back to 0?'),
            o('Từ giây 5 đến giây 7', 'From 5 s to 7 s', 'Số đường sức từ giảm cũng là biến thiên. Con tìm đoạn nó đứng yên.', 'A falling number is also a change. Look for the part where it stays the same.'),
            o('Không có khoảng nào', 'There is no such time', 'Có đường sức từ đi qua chưa đủ để có dòng điện. Con xem số đó có đổi không.', 'Field lines alone are not enough for a current. Check whether their number changes.')
          ],
          'Dòng điện cảm ứng chỉ có khi số đường sức từ qua cuộn dây kín biến thiên. Từ giây 2 đến giây 5 đường nằm ngang, tức là số đó không đổi.',
          'An induced current flows only while the number of field lines through the closed coil changes. From 2 s to 5 s the line is level, so the number stays the same.'),
        q('p9-ia-induction-de2', 'compute', 'p9-ia-induction', 'p9-induction-ac',
          'Đồ thị vẽ dòng điện của một máy phát quay tay (số giả sử). Trong 1 giây, dòng điện này đổi chiều bao nhiêu lần?',
          'The graph shows the current from a hand-turned generator (made-up numbers). How many times does this current change direction in 1 second?',
          [
            o('5 lần', '5 times', 'Đây là số chu kì trong 1 giây. Con nhớ lại mỗi chu kì dòng điện đổi chiều mấy lần.', 'This is the number of cycles in 1 second. How many times does the current change direction in each cycle?'),
            o('4 lần', '4 times', 'Đây là số lần đổi chiều trong 0,4 giây mà hình vẽ. Con tính cho đủ 1 giây.', 'This is for the 0.4 seconds shown. Work it out for a full second.'),
            o('2 lần', '2 times', 'Số 2 là số lần đổi chiều trong một chu kì. Con tìm xem 1 giây có mấy chu kì.', 'Two is for one cycle. Find how many cycles there are in 1 second.'),
            o('10 lần', '10 times', 'Mỗi chu kì 0,2 s, nên 1 giây có 5 chu kì, mỗi chu kì đổi chiều 2 lần.', 'Each cycle lasts 0.2 s, so there are 5 cycles in 1 second, with 2 changes each.', true)
          ],
          'Trong 0,4 s có 2 chu kì nên mỗi chu kì dài 0,2 s, tần số là 1 : 0,2 = 5 (Hz). Dòng điện đổi chiều 5 · 2 = 10 lần mỗi giây.',
          'There are 2 cycles in 0.4 s, so each lasts 0.2 s and the frequency is 1 : 0.2 = 5 (Hz). The current changes direction 5 · 2 = 10 times a second.'),
        q('p9-ia-effects-de1', 'connect', 'p9-ia-effects', 'p9-induction-ac',
          'Thiết bị nào làm được việc chính của nó nhờ tác dụng từ của dòng điện?',
          'Which device does its main job with the magnetic effect of electric current?',
          [
            o('Bàn là đang là quần áo', 'An iron pressing clothes', 'Bàn là cần nóng lên để làm phẳng vải. Con xem đó là tác dụng nào.', 'An iron must get hot to flatten cloth. Which effect is that?'),
            o('Đèn LED chiếu sáng sân trường', 'An LED lamp lighting a school yard', 'Việc chính của đèn là cho ánh sáng. Con tìm thiết bị cần hút hay đẩy.', 'The main job of a lamp is to give light. Look for a device that must pull or push.'),
            o('Máy sưởi dùng dây đốt nóng', 'A heater with a hot wire', 'Dây đốt có điện trở nên nóng lên. Con tìm thiết bị cần hút hay đẩy.', 'The wire has resistance and gets hot. Look for a device that must pull or push.'),
            o('Cần cẩu điện nhấc sắt vụn', 'An electric crane that lifts scrap iron', 'Dòng điện biến cuộn dây ở đầu cẩu thành nam châm điện.', 'The current turns the coil on the crane into an electromagnet.', true)
          ],
          'Dòng điện chạy qua cuộn dây làm nó thành nam châm điện, hút được sắt. Bàn là và máy sưởi dùng tác dụng nhiệt, đèn LED dùng tác dụng phát sáng.',
          'Current in a coil makes an electromagnet that attracts iron. Irons and heaters use the heating effect, and LED lamps use the light effect.'),
        q('p9-ia-effects-de2', 'real-world', 'p9-ia-effects', 'p9-induction-ac',
          'Mưa lớn, nước tràn vào phòng và đã ngập một ổ điện sát sàn. Con đang đứng trên cầu thang khô. Con làm gì trước tiên?',
          'After heavy rain, water has flooded a room and covered a low wall socket. You are standing on dry stairs. What do you do first?',
          [
            o('Đứng yên chỗ khô, gọi người lớn ngắt cầu dao', 'Stay where it is dry and call an adult to cut the power', 'Tránh xa nước rồi mới ngắt điện từ chỗ khô ráo.', 'Keep away from the water, and let the power be cut from a dry place.', true),
            o('Lội nhanh vào rút phích cắm ra', 'Wade in quickly and pull out the plug', 'Nước dẫn điện, con có thể bị giật trước khi tới ổ. Con nghĩ cách không chạm vào nước.', 'Water conducts, so you could get a shock before reaching the socket. Think of a way to stay out of the water.'),
            o('Lấy cây lau nhà gạt nước ra xa ổ điện', 'Push the water away with a mop', 'Cây lau ướt cũng dẫn điện, và con vẫn phải tới gần chỗ ngập. Con nghĩ cách khác.', 'A wet mop conducts too, and you would still be near the water. Think of another way.'),
            o('Đi ủng cao su rồi lội vào dọn đồ', 'Put on rubber boots and go in to save things', 'Ủng ở nhà không chắc cách điện được, nước còn có thể tràn vào. Đồ đạc không đáng để liều.', 'Ordinary boots may not protect you, and water can get in. Things are not worth the risk.')
          ],
          'Nước ngập ổ điện có thể mang điện, dòng điện qua người làm cơ co cứng và có thể gây chết người. Không ai được lội vào khi chưa ngắt điện.',
          'Water over a socket can be live. Current through the body makes muscles lock and can kill. Nobody should step in before the power is cut.')
      ]
    },
    {
      id: 'vatly9-nguon-nang-luong',
      title: { vi: 'Vật lí 9 · Nguồn năng lượng và điện mặt trời mái nhà', en: 'Physics 9 · Energy sources and rooftop solar' },
      goal: GOAL,
      reviews: ['p9-energy-sources', 'p9-rooftop-solar'],
      levels: [
        lv('p9-es-fossil', 'Vòng năng lượng, năng lượng hoá thạch', 'The energy cycle and fossil energy'),
        lv('p9-es-renew', 'Năng lượng tái tạo, dùng hiệu quả', 'Renewable energy and efficient use'),
        lv('p9-rs-count', 'Tính điện và số tấm pin', 'Working out energy and panels'),
        lv('p9-rs-conditions', 'Điều gì làm pin phát mạnh, yếu', 'What makes panels strong or weak')
      ],
      questions: [
        q('p9-es-fossil-de1', 'connect', 'p9-es-fossil', 'p9-energy-sources',
          'Xe máy của bố chạy bằng xăng lấy từ dầu mỏ. Năng lượng trong xăng đã đi theo con đường nào?',
          'Dad’s motorbike runs on petrol made from crude oil. Which path did the energy in the petrol take?',
          [
            o('Nắng → hơi nước → mưa → dầu mỏ → xăng', 'Sunlight → water vapour → rain → oil → petrol', 'Đường này hợp với thuỷ điện. Con nhớ lại dầu mỏ do xác của cái gì để lại.', 'That path fits hydropower. What were the remains that turned into oil?'),
            o('Lòng đất nóng → đá chảy → dầu mỏ → xăng', 'Hot Earth → melted rock → oil → petrol', 'Lòng đất nóng cho địa nhiệt. Con nhớ lại dầu mỏ do xác của cái gì để lại.', 'The hot inside of the Earth gives geothermal energy. What were the remains that turned into oil?'),
            o('Nắng → sinh vật biển → dầu mỏ → xăng', 'Sunlight → sea organisms → oil → petrol', 'Xác sinh vật biển bé li ti bị vùi sâu hàng triệu năm thành dầu mỏ.', 'Tiny sea organisms were buried deep for millions of years and became oil.', true),
            o('Nắng → khủng long → dầu mỏ → xăng', 'Sunlight → dinosaurs → oil → petrol', 'Nhiều người nghĩ vậy, nhưng dầu mỏ chủ yếu do những sinh vật nhỏ hơn rất nhiều.', 'Many people think so, but oil came mostly from much smaller living things.')
          ],
          'Sinh vật biển bé li ti sống nhờ năng lượng của nắng. Xác của chúng bị vùi sâu, nóng và nén chặt hàng triệu năm thành dầu mỏ, rồi người ta làm ra xăng.',
          'Tiny sea organisms lived on energy from sunlight. Buried, heated and squeezed for millions of years, their remains became oil, which is made into petrol.'),
        q('p9-es-fossil-de2', 'compute', 'p9-es-fossil', 'p9-energy-sources',
          'Giả sử một mỏ than còn 120 triệu tấn, mỗi năm lấy 8 triệu tấn. Nếu mỗi năm chỉ lấy 6 triệu tấn thì mỏ dùng được lâu thêm bao nhiêu năm?',
          'Suppose a coal mine has 120 million tonnes left and 8 million tonnes are taken each year. If only 6 million tonnes were taken each year, how many extra years would it last?',
          [
            o('20 năm', '20 years', 'Đây là cả thời gian dùng khi lấy ít đi. Câu hỏi cần phần lâu thêm.', 'This is the whole time at the lower rate. The question asks for the extra years.'),
            o('15 năm', '15 years', 'Đây là thời gian dùng với mức lấy cũ. Con tính tiếp với mức mới rồi so.', 'This is the time at the old rate. Now work it out for the new rate and compare.'),
            o('60 năm', '60 years', 'Cách này lấy 120 chia cho 2 triệu tấn bớt đi. Con tính riêng thời gian của từng mức.', 'This divides 120 by the 2 million tonnes saved. Find the time for each rate separately.'),
            o('5 năm', '5 years', '20 − 15 = 5.', '20 − 15 = 5.', true)
          ],
          'Mức cũ: 120 : 8 = 15 (năm). Mức mới: 120 : 6 = 20 (năm). Lâu thêm 20 − 15 = 5 (năm). Dùng ít đi chỉ kéo dài thêm, than vẫn sẽ cạn.',
          'Old rate: 120 : 8 = 15 (years). New rate: 120 : 6 = 20 (years). That is 20 − 15 = 5 extra years. Using less only makes it last longer; the coal still runs out.'),
        q('p9-es-renew-de1', 'find-error', 'p9-es-renew', 'p9-energy-sources',
          'Huy nói: “Cánh quạt gió quay không có khói, nên tính từ đầu tới cuối, điện gió không thải chút CO₂ nào.” Huy quên điều gì?',
          'Huy says, “Wind turbines turn without smoke, so from start to finish wind power gives off no CO₂ at all.” What did Huy forget?',
          [
            o('Khí thải do cánh quạt cọ vào gió', 'The gas from blades rubbing the wind', 'Cánh quạt quay thì không đốt gì nên không sinh ra CO₂. Con nghĩ tới lúc chưa có tua-bin.', 'Turning blades burn nothing, so they make no CO₂. Think about the time before the turbine existed.'),
            o('Gió là khí CO₂ thổi từ biển vào', 'Wind is CO₂ blowing in from the sea', 'Gió là không khí chuyển động. Con nghĩ tới lúc người ta làm ra tua-bin.', 'Wind is moving air. Think about how the turbine was made.'),
            o('Khí thải khi làm máy và dựng trạm', 'The gas from making and building them', 'Tính cả phần này thì điện gió vẫn thải một ít.', 'Counting this, wind power does give off a little.', true),
            o('Điện gió thải nhiều hơn điện than', 'Wind power gives off more than coal', 'Điện gió thải ít hơn điện than rất nhiều. Con tìm xem phần ít ỏi ấy có từ đâu.', 'Wind power gives off far less than coal. Where does that small part come from?')
          ],
          'Lúc quay, tua-bin không đốt nhiên liệu. Nhưng làm thép, chở máy và dựng trạm thì có thải CO₂. Tính cả phần đó, điện gió vẫn thải ít hơn điện than hơn chục lần.',
          'A turning turbine burns no fuel. But making steel, moving parts and building the site give off CO₂. Even counting that, wind power gives off more than ten times less than coal power.'),
        q('p9-es-renew-de2', 'compute', 'p9-es-renew', 'p9-energy-sources',
          'Bốn cách luộc cùng một lượng khoai cho kết quả như trong bảng (số giả sử). Cách nào dùng năng lượng hiệu quả nhất?',
          'Four ways of boiling the same amount of potatoes gave the results in the table (made-up numbers). Which way uses energy most efficiently?',
          [
            o('Cách 1', 'Way 1', 'Khoai chín nhưng tốn gas nhất. Con so với các cách cũng làm khoai chín.', 'The potatoes are cooked but it uses the most gas. Compare it with the other ways that cooked them.'),
            o('Cách 2', 'Way 2', 'Ít gas nhất, nhưng con xem khoai đã ăn được chưa.', 'It uses the least gas, but are the potatoes ready to eat?'),
            o('Cách 3', 'Way 3', 'Khoai chín và gas ở mức giữa. Con xem còn cách nào ít gas hơn mà khoai vẫn chín không.', 'Cooked, with a middle amount of gas. Is there a way that cooks them with less?'),
            o('Cách 4', 'Way 4', 'Khoai chín mà tốn ít gas nhất trong ba cách làm chín.', 'The potatoes are cooked with the least gas of the three ways that worked.', true)
          ],
          'Dùng hiệu quả là được cùng kết quả mà tốn ít năng lượng hơn. Cách 2 ít gas nhưng khoai còn sống. Trong ba cách làm khoai chín, cách 4 tốn ít nhất.',
          'Efficient use means the same result with less energy. Way 2 uses little gas but the potatoes are raw. Of the three ways that cooked them, way 4 uses the least.'),
        q('p9-rs-count-de1', 'compute', 'p9-rs-count', 'p9-rooftop-solar',
          'Dàn pin 3 kWp lắp ở nơi có sản lượng riêng trung bình 3,2 kWh/kWp/ngày (giả sử). Trong 30 ngày, dàn pin cho khoảng bao nhiêu điện?',
          'A 3 kWp solar array is in a place with an average specific yield of 3.2 kWh/kWp/day (made-up number). About how much energy does it give in 30 days?',
          [
            o('96 kWh', '96 kWh', 'Đây là điện của 1 kWp trong 30 ngày. Dàn pin này lớn hơn.', 'This is what 1 kWp gives in 30 days. This array is bigger.'),
            o('9,6 kWh', '9.6 kWh', 'Đây mới là điện của một ngày. Con tính cho cả 30 ngày.', 'This is for one day only. Work it out for 30 days.'),
            o('1 080 kWh', '1 080 kWh', 'Cách này coi pin phát hết mức suốt 12 giờ mỗi ngày. Con dùng sản lượng riêng.', 'This treats the array as running at full power for 12 hours a day. Use the specific yield.'),
            o('288 kWh', '288 kWh', '3 · 3,2 · 30 = 288.', '3 · 3.2 · 30 = 288.', true)
          ],
          'Mỗi ngày được 3 · 3,2 = 9,6 (kWh). 30 ngày được 9,6 · 30 = 288 (kWh).',
          'Each day gives 3 · 3.2 = 9.6 (kWh). 30 days give 9.6 · 30 = 288 (kWh).'),
        q('p9-rs-count-de2', 'compute', 'p9-rs-count', 'p9-rooftop-solar',
          'Một lớp học vùng xa cần ít nhất 11 kWh mỗi ngày. Mỗi tấm pin 0,6 kWp, sản lượng riêng ở đó là 3 kWh/kWp/ngày (giả sử). Cần lắp ít nhất bao nhiêu tấm?',
          'A remote classroom needs at least 11 kWh a day. Each panel is 0.6 kWp and the specific yield there is 3 kWh/kWp/day (made-up number). What is the smallest number of panels needed?',
          [
            o('7 tấm', '7 panels', '7 · 1,8 = 12,6 kWh, còn bớt một tấm thì thiếu.', '7 · 1.8 = 12.6 kWh, and one panel fewer is not enough.', true),
            o('4 tấm', '4 panels', 'Cách này lấy 11 chia 3, tức là coi mỗi tấm là 1 kWp. Con tính điện của một tấm trước.', 'This is 11 divided by 3, as if each panel were 1 kWp. Find the energy of one panel first.'),
            o('6 tấm', '6 panels', 'Con nhân lại 6 với điện của mỗi tấm xem đã tới 11 kWh chưa.', 'Multiply 6 by the energy of one panel. Does it reach 11 kWh?'),
            o('19 tấm', '19 panels', 'Cách này lấy 11 chia 0,6 mà quên sản lượng riêng.', 'This divides 11 by 0.6 but forgets the specific yield.')
          ],
          'Mỗi tấm cho 0,6 · 3 = 1,8 (kWh) mỗi ngày. n · 1,8 ≥ 11 nên n ≥ 6,11…, phải lấy n = 7.',
          'Each panel gives 0.6 · 3 = 1.8 (kWh) a day. n · 1.8 ≥ 11, so n ≥ 6.11…, and n must be 7.'),
        q('p9-rs-conditions-de1', 'explain', 'p9-rs-conditions', 'p9-rooftop-solar',
          'Bảng ghi cường độ nắng và nhiệt độ mặt pin của cùng một tấm pin ở bốn lúc (số giả sử), không có bóng che. Lúc nào tấm pin phát mạnh nhất?',
          'The table shows the sunlight on one solar panel and its temperature at four moments (made-up numbers), with no shade. When does it give the most power?',
          [
            o('Lúc 1', 'Moment 1', 'Nắng mạnh nhất mà mặt pin lại mát hơn lúc 2.', 'The sunlight is strongest and the panel is cooler than at moment 2.', true),
            o('Lúc 2', 'Moment 2', 'Nắng mạnh thật, nhưng con xem mặt pin nóng thì công suất tăng hay giảm.', 'The sunlight is strong, but does a hot panel give more or less power?'),
            o('Lúc 3', 'Moment 3', 'Mặt pin khá mát nhưng nắng yếu hơn hẳn. Con xem pin làm ra điện từ đâu.', 'The panel is quite cool but the sunlight is much weaker. What does a panel make electricity from?'),
            o('Lúc 4', 'Moment 4', 'Mặt pin mát nhất nhưng nắng yếu nhất. Mát chỉ giúp thêm vài phần trăm.', 'The panel is coolest but the sunlight is weakest. Being cool only helps by a few per cent.')
          ],
          'Pin làm ra điện từ ánh sáng nên cần nắng mạnh trước hết. Cùng 1 000 W/m², mặt pin 35 °C phát mạnh hơn mặt pin 60 °C.',
          'Panels make electricity from light, so strong sunlight comes first. At the same 1 000 W/m², a panel at 35 °C gives more power than one at 60 °C.'),
        q('p9-rs-conditions-de2', 'predict', 'p9-rs-conditions', 'p9-rooftop-solar',
          'Hai tấm pin giống nhau, cùng nắng. Các ô mắc nối tiếp, mỗi nhóm viền cam có một diode bắc cầu. Mỗi chiếc lá che kín một ô. Tấm nào phát mạnh hơn?',
          'Two identical panels get the same sunlight. The cells are in series, and each group outlined in orange has a bypass diode. Each leaf fully covers one cell. Which panel gives more power?',
          [
            o('Tấm Y, vì bóng che được chia đều ra', 'Panel Y, as the shade is spread out', 'Chia ra thì nhiều nhóm có ô bị che hơn. Con đếm số nhóm phải nghỉ ở mỗi tấm.', 'Spreading it out affects more groups. Count the groups that must rest on each panel.'),
            o('Tấm X, vì chỉ một nhóm phải nghỉ', 'Panel X, as only one group rests', 'Tấm X còn hai nhóm phát, tấm Y chỉ còn một nhóm.', 'X still has two working groups, but Y has only one.', true),
            o('Như nhau, vì đều bị che đúng hai ô', 'The same, as two cells are covered on each', 'Một ô bị che làm cả nhóm phải nghỉ. Con đếm nhóm, đừng đếm ô.', 'One covered cell makes its whole group rest. Count groups, not cells.'),
            o('Cả hai đều ngừng phát hẳn', 'Both stop working completely', 'Diode cho dòng điện đi vòng qua nhóm bị che. Con xem mỗi tấm còn mấy nhóm phát.', 'The diode lets the current go round a shaded group. How many groups still work on each panel?')
          ],
          'Ở tấm X, hai chiếc lá nằm chung một nhóm nên còn 2 trong 3 nhóm phát điện. Ở tấm Y, hai nhóm bị che nên chỉ còn 1 trong 3 nhóm.',
          'On panel X both leaves are on one group, so 2 of the 3 groups still work. On panel Y two groups are shaded, so only 1 of the 3 works.')
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { vatly9: KL.vatly9OnTapDrills };
})(typeof window === 'undefined' ? globalThis : window);

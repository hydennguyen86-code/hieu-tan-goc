/* Thi thử tháng 4 · Toán 6 (Kết nối tri thức, tập hai): Chương VIII · Góc (Bài 36–37) và Chương IX · Dữ liệu, biểu đồ (Bài 38–41).
 * 22 câu trắc nghiệm (7 điểm) + 2 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 45 phút.
 * Phạm vi và thuật ngữ theo bài m6-angles, m6-data; số Bài đối chiếu mục lục SGK. Câu chữ, số liệu và hình đều tự soạn.
 * Dòng "lỗi" cạnh mỗi phương án sai ghi lỗi ứng với phương án đó; phản hồi chỉ ra chỗ nhầm và việc nên làm tiếp, không đọc đáp số.
 * 17 hình (khung rộng 400, chữ cỡ 20 trở lên, góc và cột vẽ đúng tỉ lệ): q01–q04, q07, q08, q10, q11, q14, q15, q17–q20, q22, tl1, tl2.
 * tests/exams-toan6-t4.test.js tính lại mọi đáp số, mọi phương án sai và đo lại các hình.
 */
(function (root) {
  'use strict';
  var KL = root.KL, card = KL.svg.card;
  var INK = '#1e293b', SOFT = '#475569', BLUE = '#1d4ed8', RED = '#dc2626', FILL = '#dbeafe', MID = '#60a5fa', AMBER = '#b45309', CREAM = '#fef3c7';

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  /** review: bài học mở bằng link "Xem lại bài". */
  function q(id, kind, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }

  /* ---------- bộ vẽ ---------- */
  function f(n) { return String(Math.round(n * 100) / 100); }
  function fig(h, body, altVi, altEn) { return { svg: card(body, h), alt: { vi: altVi, en: altEn } }; }
  function line(A, B, opt) {
    opt = opt || {};
    return '<line' + (opt.cls ? ' class="' + opt.cls + '"' : '') + ' x1="' + f(A[0]) + '" y1="' + f(A[1]) + '" x2="' + f(B[0]) + '" y2="' + f(B[1]) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '"' +
      (opt.dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  function rect(x, y, w, h, fill, cls) {
    return '<rect' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + fill + '" stroke="' + SOFT + '" stroke-width="2"/>';
  }
  /** Chữ có tâm (theo chiều dọc) tại P; en khác vi thì hai chữ nằm cùng một chỗ, chế độ nào hiện chữ ấy. */
  function label(P, vi, opt, en) {
    opt = opt || {};
    function one(s, cls) {
      return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + f(P[0]) + '" y="' + f(P[1] + 7) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 20) + '" font-weight="' + (opt.weight || 700) +
        '" fill="' + (opt.color || INK) + '">' + s + '</text>';
    }
    return en ? '<g class="bi-svg">' + one(vi, 'vi') + one(en, 'en en-swap') + '</g>' : one(vi);
  }
  function dot(P, color, name) { return '<circle' + (name ? ' class="pt" data-name="' + name + '"' : '') + ' cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" r="5" fill="' + (color || INK) + '"/>'; }
  /** Đường ghi kích thước nằm ngang từ x1 đến x2. */
  function span(x1, x2, y) {
    return line([x1, y], [x2, y], { color: SOFT, w: 2, cls: 'span' }) + line([x1, y - 7], [x1, y + 7], { color: SOFT, w: 2 }) + line([x2, y - 7], [x2, y + 7], { color: SOFT, w: 2 });
  }
  /** Bảng: x, y là các vạch kẻ; mỗi ô là [vi, en] hoặc [chung]; hàng đầu và cột đầu tô nền. */
  function table(x, y, cells) {
    return cells.map(function (row, r) {
      return row.map(function (v, c) {
        return rect(x[c], y[r], x[c + 1] - x[c], y[r + 1] - y[r], r && c ? '#fff' : FILL, 'cell') + label([(x[c] + x[c + 1]) / 2, (y[r] + y[r + 1]) / 2], v[0], { size: r && c ? 22 : 20 }, v[1]);
      }).join('');
    }).join('');
  }
  /** Điểm trên đường tròn tâm O, bán kính r, góc a độ (ngược chiều kim đồng hồ, 0° chỉ sang phải). */
  function pol(O, r, a) { a = a * Math.PI / 180; return [O[0] + r * Math.cos(a), O[1] - r * Math.sin(a)]; }
  function path(d, fill, color, w) { return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (color || SOFT) + '" stroke-width="' + (w || 2) + '"/>'; }
  /** Cung nhỏ đánh dấu góc từ a1 đến a2 độ (dưới 180°). */
  function arc(O, r, a1, a2, color) {
    var A = pol(O, r, a1), B = pol(O, r, a2);
    return path('M' + f(A[0]) + ' ' + f(A[1]) + ' A' + r + ' ' + r + ' 0 0 0 ' + f(B[0]) + ' ' + f(B[1]), 'none', color || RED, 3);
  }
  /** Khung biểu đồ cột: x0 là trục đứng, y0 là đáy; vạch từ min đến max cách nhau step, mỗi vạch cao u đơn vị. */
  function frame(x0, y0, x1, min, max, step, u) {
    var s = '';
    for (var v = min, i = 0; v <= max; v += step, i++) s += line([x0, y0 - i * u], [x1, y0 - i * u], { color: i ? '#cbd5e1' : INK, w: i ? 1.5 : 3, cls: 'mark' }) + label([x0 - 8, y0 - i * u], String(v), { anchor: 'end' });
    return s + line([x0, y0], [x0, y0 - (max - min) / step * u - 10], { cls: 'axis' });
  }
  function ray(O, a, r, name, dx, dy, opt) { var E = pol(O, r, a); opt = opt || {}; return line(O, E, { color: opt.color || BLUE, cls: 'ray ' + name }) + label([E[0] + dx, E[1] + dy], name, { size: 24 }); }

  /* ---------- q01: bốn hình nhỏ, chỉ hình 3 có hai tia chung gốc ---------- */
  var figWhich = (function () {
    var s = '';
    [['1', 14, 14], ['2', 206, 14], ['3', 14, 154], ['4', 206, 154]].forEach(function (b) {
      s += '<rect x="' + b[1] + '" y="' + b[2] + '" width="180" height="130" rx="10" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>' + label([b[1] + 90, b[2] + 114], 'Hình ' + b[0], {}, 'Picture ' + b[0]);
    });
    function two(A, a, B, b, r, c) { return line(A, pol(A, r, a), { color: BLUE, cls: c }) + line(B, pol(B, r, b), { color: BLUE, cls: c }) + dot(A) + dot(B); }
    s += two([44, 44], 0, [44, 84], 0, 120, 'h1');
    s += line([236, 88], [366, 88], { color: BLUE, cls: 'h2' }) + path('M236 88 Q250 34 340 30', 'none', BLUE, 3) + dot([236, 88]);
    s += two([98, 224], 20, [98, 224], 140, 66, 'h3');
    s += two([250, 206], 20, [250, 230], -6, 90, 'h4');
    return fig(298, s, 'Bốn hình. Hình 1: hai tia song song, hai gốc khác nhau. Hình 2: một tia và một đường cong đi từ cùng một điểm. Hình 3: hai tia đi từ cùng một điểm. Hình 4: hai tia toả ra từ hai điểm khác nhau.',
      'Four pictures. Picture 1: two parallel rays with different starting points. Picture 2: a ray and a curve from the same point. Picture 3: two rays from the same point. Picture 4: two rays spreading from two different points.');
  })();

  /* ---------- q02: góc mOn, tia Om hướng 0°, tia On hướng 100°, hai cạnh vẽ ngắn ---------- */
  var figInside = (function () {
    var O = [130, 188], s = ray(O, 0, 120, 'm', 18, 0) + ray(O, 100, 100, 'n', 0, -18) + dot(O) + label([O[0] - 16, O[1] + 18], 'O');
    [['A', pol(O, 70, 0), 0, 24], ['B', pol(O, 62, 45), 18, -8], ['C', pol(O, 238, 32), 20, -4], ['D', [64, 120], -18, -6]].forEach(function (p) { s += dot(p[1], RED, p[0]) + label([p[1][0] + p[2], p[1][1] + p[3]], p[0]); });
    return fig(230, s, 'Góc mOn có hai cạnh vẽ ngắn. Điểm A nằm trên tia Om. Điểm B ở gần đỉnh, giữa hai cạnh. Điểm C ở xa phía trên bên phải. Điểm D ở phía trái tia On.',
      'Angle mOn with short sides drawn. Point A is on ray Om. Point B is near the vertex, between the sides. Point C is far away, up and right. Point D is to the left of ray On.');
  })();

  /* ---------- q03: hai đường thẳng xy và zt cắt nhau tại O ---------- */
  var figCross = (function () {
    var O = [200, 104], s = '';
    [['y', 8, 150, 18, 0], ['x', 188, 150, -18, 0], ['t', 62, 90, 16, -4], ['z', 242, 90, -16, 2]].forEach(function (r) { s += ray(O, r[1], r[2], r[0], r[3], r[4]); });
    return fig(208, s + dot(O) + label([O[0] + 26, O[1] + 18], 'O'), 'Hai đường thẳng xy và zt cắt nhau tại điểm O.', 'Lines xy and zt cross at point O.');
  })();

  /* ---------- q04: tờ giấy hình chữ nhật cắt bỏ hai góc ---------- */
  var figPaper = (function () {
    var P = [[70, 30], [270, 30], [330, 78], [330, 170], [140, 170], [70, 122]], s = '<polygon class="paper" points="' + P.map(function (p) { return p.join(','); }).join(' ') + '" fill="' + CREAM + '" stroke="' + AMBER + '" stroke-width="3"/>';
    s += line([270, 30], [330, 30], { color: SOFT, w: 2, dash: 1 }) + line([330, 30], [330, 78], { color: SOFT, w: 2, dash: 1 }) + line([70, 122], [70, 170], { color: SOFT, w: 2, dash: 1 }) + line([70, 170], [140, 170], { color: SOFT, w: 2, dash: 1 });
    return fig(200, s, 'Tờ giấy hình chữ nhật bị cắt chéo ở góc trên bên phải và góc dưới bên trái. Phần đã cắt vẽ nét đứt.', 'A rectangular sheet with the top right and bottom left corners cut off along straight lines. The cut parts are dashed.');
  })();

  /** Thước đo góc tâm C, bán kính R: vạch mỗi 10°, số mỗi 30° (một vòng số, số 0 ở bên phải). */
  function protractor(C, R) {
    var s = path('M' + (C[0] - R) + ' ' + C[1] + ' A' + R + ' ' + R + ' 0 0 1 ' + (C[0] + R) + ' ' + C[1] + ' Z', '#f0f9ff', SOFT, 2);
    for (var a = 0; a <= 180; a += 10) s += line(pol(C, R, a), pol(C, R - (a % 30 ? 8 : 14), a), { color: SOFT, w: 2, cls: 'deg' });
    return s;
  }
  /* ---------- q07: ba tia Oa, Ob, Oc đi qua vạch 0, 50, 120 ---------- */
  var figRead = (function () {
    var O = [200, 196], R = 140, s = protractor(O, R);
    for (var a = 0; a <= 180; a += 30) { var P = pol(O, R + (a === 90 ? 16 : a % 180 ? 24 : 24), a); if (a !== 120) s += label(a % 180 ? P : [P[0], O[1] + 20], String(a)); }
    s += label([pol(O, R + 20, 120)[0] - 24, pol(O, R + 20, 120)[1] + 4], '120');
    s += line(O, [388, 196], { color: BLUE, cls: 'ray a' }) + line(O, pol(O, 180, 50), { color: BLUE, cls: 'ray b' }) + line(O, pol(O, 180, 120), { color: BLUE, cls: 'ray c' }) + dot(O) + label([200, 218], 'O');
    s += label([380, 176], 'a', { size: 24 }) + label([pol(O, 180, 50)[0] + 16, pol(O, 180, 50)[1] + 2], 'b', { size: 24 }) + label([pol(O, 180, 120)[0] + 18, pol(O, 180, 120)[1] + 2], 'c', { size: 24 });
    return fig(236, s, 'Thước đo góc có tâm ở O, các vạch cách nhau 10°, ghi số 0, 30, 60, 90, 120, 150, 180 từ phải sang trái. Tia Oa đi qua vạch 0. Tia Ob đi qua vạch thứ hai sau số 30. Tia Oc đi qua vạch 120.',
      'A protractor centred at O, marks 10° apart, numbered 0, 30, 60, 90, 120, 150, 180 from right to left. Ray Oa passes through 0. Ray Ob passes through the second mark after 30. Ray Oc passes through 120.');
  })();

  /* ---------- q08: tâm thước M nằm trên cạnh Ox, không trùng đỉnh O ---------- */
  var figPlaced = (function () {
    var O = [70, 170], M = [220, 170], s = protractor(M, 110);
    s += line(O, [386, 170], { color: BLUE, cls: 'ray x' }) + line(O, pol(O, 150, 65), { color: BLUE, cls: 'ray y' });
    s += dot(O, INK, 'O') + dot(M, RED, 'M') + label([70, 194], 'O') + label([220, 194], 'Tâm thước', { color: RED }, 'Centre') + label([378, 194], 'x', { size: 24 }) + label([156, 32], 'y', { size: 24 });
    return fig(214, s, 'Góc xOy và một thước đo góc. Mép thẳng của thước nằm dọc theo cạnh Ox, tâm thước ở một điểm trên cạnh Ox, cách đỉnh O một đoạn.',
      'Angle xOy and a protractor. The straight edge of the protractor lies along side Ox; its centre is at a point on side Ox, some way from vertex O.');
  })();

  /* ---------- q10: Oy hướng 0°, Oz hướng 36°, Ox hướng 180° ---------- */
  var figRatio = (function () {
    var O = [200, 130], s = ray(O, 0, 160, 'y', 14, -14) + ray(O, 36, 140, 'z', 14, -8) + ray(O, 180, 160, 'x', -12, -14) + dot(O) + label([200, 152], 'O');
    return fig(170, s, 'Hai tia Ox và Oy đối nhau. Tia Oz đi lên phía trên, nghiêng về phía tia Oy.', 'Rays Ox and Oy are opposite. Ray Oz goes up, leaning towards ray Oy.');
  })();

  /* ---------- q11: ghế ngả lưng, góc giữa lưng ghế và mặt ghế 95° ---------- */
  var figChair = (function () {
    var O = [170, 160], s = '';
    s += line(O, [310, 160], { color: AMBER, w: 9, cls: 'seat' }) + line(O, pol(O, 126, 95), { color: AMBER, w: 9, cls: 'back' });
    s += line([185, 165], [185, 214], { color: SOFT, w: 5 }) + line([298, 165], [298, 214], { color: SOFT, w: 5 });
    s += arc(O, 36, 0, 95) + label([234, 122], '95°', { color: RED });
    s += path('M130 40 Q98 56 80 88', 'none', SOFT, 3) + path('M80 88 L80 72 M80 88 L95 80', 'none', SOFT, 3) + label([64, 36], 'Ngả ra', { color: SOFT }, 'Lean back');
    return fig(228, s, 'Chiếc ghế nhìn từ bên cạnh. Góc giữa lưng ghế và mặt ghế ghi 95°. Mũi tên chỉ lưng ghế ngả ra phía sau.', 'A chair seen from the side. The angle between the back and the seat is marked 95°. An arrow shows the back leaning backwards.');
  })();

  /* ---------- q14: bảng vạch đếm ---------- */
  var figTally = (function () {
    var x = [14, 140, 306, 386], rows = [[['Loài chim', 'Bird'], ['Vạch đếm', 'Tally'], ['Số', 'Count']], [['Chim sẻ', 'Sparrow'], 13, ['13']], [['Chim sâu', 'Tailorbird'], 9, ['9']], [['Bồ câu', 'Pigeon'], 16, ['15']], [['Chào mào', 'Bulbul'], 7, ['7']]], s = '';
    rows.forEach(function (r, i) {
      var y = 14 + i * 44;
      r.forEach(function (v, c) {
        var n = typeof v === 'number';
        s += rect(x[c], y, x[c + 1] - x[c], 44, i && c ? '#fff' : FILL, n ? 'tally' : 'cell');
        if (!n) { s += label([(x[c] + x[c + 1]) / 2, y + 22], v[0], { size: i && c ? 22 : 20 }, v[1]); return; }
        for (var k = 0, X = x[1] + 12; k < v; k++) {
          if (k % 5 === 4) { s += line([X - 36, y + 34], [X - 4, y + 10], { w: 2.5, cls: 'stroke r' + i }); X += 6; } else { s += line([X, y + 9], [X, y + 35], { w: 2.5, cls: 'stroke r' + i }); X += 8; }
        }
      });
    });
    return fig(248, s, 'Bảng đếm chim. Chim sẻ: hai bó và 3 vạch lẻ, ghi số 13. Chim sâu: một bó và 4 vạch lẻ, ghi số 9. Bồ câu: ba bó và 1 vạch lẻ, ghi số 15. Chào mào: một bó và 2 vạch lẻ, ghi số 7. Mỗi bó 5 vạch.',
      'A bird count. Sparrow: two bundles and 3 strokes, count 13. Tailorbird: one bundle and 4 strokes, count 9. Pigeon: three bundles and 1 stroke, count 15. Bulbul: one bundle and 2 strokes, count 7. Each bundle is 5 strokes.');
  })();

  /* ---------- q15 ---------- */
  var figAbsent = fig(120, table([12, 152, 210, 268, 326, 384], [16, 60, 104], [[['Lớp', 'Class'], ['6A'], ['6B'], ['6C'], ['6D']], [['Số bạn vắng', 'Absent'], ['0'], ['1,5', '1.5'], ['3'], ['2']]]),
    'Bảng số bạn vắng: lớp 6A là 0, lớp 6B là 1,5, lớp 6C là 3, lớp 6D là 2.', 'Table of absent pupils: class 6A 0, class 6B 1.5, class 6C 3, class 6D 2.');

  /* ---------- q17: biểu đồ tranh, một hình là 10 chai ---------- */
  function bottle(x, y, half) {
    var d = half ? 'M' + x + ' ' + y + ' V' + (y - 34) + ' H' + (x - 4) + ' V' + (y - 26) + ' L' + (x - 9) + ' ' + (y - 18) + ' V' + y + ' Z' : 'M' + (x - 9) + ' ' + y + ' V' + (y - 18) + ' L' + (x - 4) + ' ' + (y - 26) + ' V' + (y - 34) + ' H' + (x + 4) + ' V' + (y - 26) + ' L' + (x + 9) + ' ' + (y - 18) + ' V' + y + ' Z';
    return path(d, MID, BLUE, 2).replace('<path', '<path class="' + (half ? 'half' : 'full') + '"');
  }
  var figPicture = (function () {
    var s = '';
    [['6A', 3], ['6B', 2.5], ['6C', 0]].forEach(function (r, i) {
      var y = 14 + i * 48;
      s += rect(30, y, 70, 48, FILL, 'cell') + label([65, y + 24], r[0]) + rect(100, y, 270, 48, '#fff', 'row');
      for (var k = 0; k < r[1]; k++) s += bottle(126 + k * 34, y + 41, r[1] - k < 1);
      if (!r[1]) s += label([235, y + 24], '?', { size: 24, color: RED });
    });
    s += bottle(140, 204) + label([160, 188], '= 10 chai', { anchor: 'start' }, '= 10 bottles');
    return fig(220, s, 'Biểu đồ tranh số chai nhựa, mỗi hình là 10 chai. Lớp 6A có 3 hình. Lớp 6B có 2 hình và một nửa hình. Hàng của lớp 6C chưa vẽ.', 'A picture chart of plastic bottles; each picture is 10 bottles. Class 6A has 3 pictures. Class 6B has 2 and a half. The row for class 6C is not drawn yet.');
  })();

  /** Biểu đồ cột đơn: items = [[vi, en], giá trị]. */
  function bars(items, min, max, step, u, title, w) {
    var x0 = 62, y0 = 46 + (max - min) / step * u + 6, gap = (384 - x0) / items.length, s = frame(x0, y0, 384, min, max, step, u);
    items.forEach(function (it, i) { var X = x0 + gap * (i + 0.5), h = (it[1] - min) / step * u; s += rect(X - w / 2, y0 - h, w, h, MID, 'bar') + label([X, y0 + 20], it[0][0], {}, it[0][1]); });
    return { h: y0 + 40, s: s + label([12, 20], title[0], { anchor: 'start', color: SOFT }, title[1]) };
  }
  /* ---------- q18 ---------- */
  var figTickets = (function () {
    var b = bars([[['Tư', 'Wed'], 30], [['Năm', 'Thu'], 50], [['Sáu', 'Fri'], 40], [['Bảy', 'Sat'], 80]], 0, 80, 20, 36, ['Số vé bán từng thứ', 'Tickets sold each day'], 40);
    return fig(b.h, b.s, 'Biểu đồ cột số vé bán, các vạch 0, 20, 40, 60, 80. Thứ Tư ở chính giữa vạch 20 và 40, thứ Năm ở chính giữa vạch 40 và 60, thứ Sáu ở vạch 40, thứ Bảy ở vạch 80.',
      'Bar chart of tickets sold, marks at 0, 20, 40, 60, 80. Wednesday is halfway between 20 and 40, Thursday halfway between 40 and 60, Friday at 40, Saturday at 80.');
  })();
  /** Biểu đồ cột kép: items = [[vi, en], giá trị 1, giá trị 2]. */
  function pairs(items, max, step, u, names, w) {
    var x0 = 58, y0 = 52 + max / step * u, gap = (386 - x0) / items.length, s = frame(x0, y0, 386, 0, max, step, u);
    items.forEach(function (it, i) { var X = x0 + gap * (i + 0.5); [1, 2].forEach(function (k) { var h = it[k] / step * u; s += rect(k === 1 ? X - w : X, y0 - h, w, h, k === 1 ? BLUE : '#fcd34d', 'bar b' + k); }); s += label([X, y0 + 20], it[0][0], {}, it[0][1]); });
    s += rect(names[2], 11, 18, 18, BLUE) + label([names[2] + 26, 20], names[0][0], { anchor: 'start' }, names[0][1]) + rect(names[3], 11, 18, 18, '#fcd34d') + label([names[3] + 26, 20], names[1][0], { anchor: 'start' }, names[1][1]);
    return { h: y0 + 40, s: s };
  }
  /* ---------- q19 ---------- */
  var figTemp = (function () {
    var b = pairs([[['Hai', 'Mon'], 33, 22], [['Ba', 'Tue'], 28, 17], [['Tư', 'Wed'], 34, 18], [['Năm', 'Thu'], 32, 16], [['Sáu', 'Fri'], 36, 24]], 40, 10, 38, [['Cao nhất (°C)', 'Highest (°C)'], ['Thấp nhất (°C)', 'Lowest (°C)'], 14, 204], 22);
    return fig(b.h, b.s, 'Biểu đồ cột kép nhiệt độ cao nhất và thấp nhất, tính bằng độ C, các vạch 0, 10, 20, 30, 40. Thứ Hai: khoảng 33 và 22. Thứ Ba: khoảng 28 và 17. Thứ Tư: khoảng 34 và 18. Thứ Năm: khoảng 32 và 16. Thứ Sáu: khoảng 36 và 24.',
      'Double bar chart of highest and lowest temperature in degrees Celsius, marks at 0, 10, 20, 30, 40. Monday: about 33 and 22. Tuesday: about 28 and 17. Wednesday: about 34 and 18. Thursday: about 32 and 16. Friday: about 36 and 24.');
  })();
  /* ---------- q20: trục bắt đầu từ 40 ---------- */
  var figLamp = (function () {
    var b = bars([[['Đèn A', 'Lamp A'], 44], [['Đèn B', 'Lamp B'], 52]], 40, 52, 4, 44, ['Số giờ sáng', 'Hours of light'], 60);
    return fig(b.h, b.s, 'Biểu đồ cột số giờ sáng của đèn A và đèn B. Trục đứng ghi 40, 44, 48, 52. Cột A tới vạch 44, cột B tới vạch 52.', 'Bar chart of hours of light for lamps A and B. The vertical axis shows 40, 44, 48, 52. Bar A reaches 44 and bar B reaches 52.');
  })();
  /* ---------- q22 ---------- */
  var figToys = (function () {
    var b = bars([[['Tổ 1', 'Group 1'], 25], [['Tổ 2', 'Group 2'], 40], [['Tổ 3', 'Group 3'], 15], [['Tổ 4', 'Group 4'], 30]], 0, 40, 10, 36, ['Số đồ chơi', 'Toys'], 40);
    return fig(b.h, b.s, 'Biểu đồ cột số đồ chơi góp được, các vạch 0, 10, 20, 30, 40. Tổ 1 ở chính giữa vạch 20 và 30, tổ 2 ở vạch 40, tổ 3 ở chính giữa vạch 10 và 20, tổ 4 ở vạch 30.',
      'Bar chart of toys collected, marks at 0, 10, 20, 30, 40. Group 1 is halfway between 20 and 30, group 2 at 40, group 3 halfway between 10 and 20, group 4 at 30.');
  })();

  /* ---------- tl1: Ox 0°, Oz 54°, Oy 126°, Ot 180° ---------- */
  var figWritten1 = (function () {
    var O = [200, 170], s = ray(O, 0, 160, 'x', 14, -14) + ray(O, 54, 146, 'z', 16, 0) + ray(O, 126, 146, 'y', -16, 0) + ray(O, 180, 160, 't', -12, -16);
    s += arc(O, 58, 0, 54, AMBER) + label([276, 138], '54°', { color: AMBER }) + arc(O, 32, 0, 126, RED) + label([200, 116], '126°', { color: RED }) + dot(O) + label([200, 192], 'O');
    return fig(212, s, 'Hai tia Ox và Ot đối nhau. Tia Oz và tia Oy ở phía trên. Góc xOz ghi 54°, góc xOy ghi 126°.', 'Rays Ox and Ot are opposite. Rays Oz and Oy are above. Angle xOz is marked 54°, angle xOy 126°.');
  })();
  /* ---------- tl2 ---------- */
  var figWritten2 = (function () {
    var b = pairs([[['Kéo co', 'Tug of war'], 14, 10], [['Nhảy dây', 'Skipping'], 8, 12], [['Ô ăn quan', 'O an quan'], 6, 10]], 16, 4, 40, [['Lớp 6A', 'Class 6A'], ['Lớp 6B', 'Class 6B'], 74, 224], 34);
    return fig(b.h, b.s, 'Biểu đồ cột kép số bạn chọn ba trò chơi, các vạch 0, 4, 8, 12, 16. Kéo co: lớp 6A ở chính giữa vạch 12 và 16, lớp 6B ở chính giữa vạch 8 và 12. Nhảy dây: lớp 6A ở vạch 8, lớp 6B ở vạch 12. Ô ăn quan: lớp 6A ở chính giữa vạch 4 và 8, lớp 6B ở chính giữa vạch 8 và 12.',
      'Double bar chart of pupils choosing three games, marks at 0, 4, 8, 12, 16. Tug of war: class 6A halfway between 12 and 16, class 6B halfway between 8 and 12. Skipping: class 6A at 8, class 6B at 12. O an quan: class 6A halfway between 4 and 8, class 6B halfway between 8 and 12.');
  })();

  var AN = 'm6-angles', DA = 'm6-data';
  var groups = [
    { title: { vi: 'Góc và các loại góc', en: 'Angles and kinds of angles' }, items: [
      // q01 · nhận biết, đọc hình · góc gồm hai tia chung gốc.
      q('q01', 'explain', AN, 'Hình nào là một góc?', 'Which picture shows an angle?', [
        o('Hình 1', 'Picture 1', 'Hai tia này có hai gốc khác nhau. Con tìm hình mà hai tia cùng đi ra từ một điểm.', 'These two rays start at different points. Look for two rays from the same point.'),   // lỗi: chỉ cần hai tia, không cần chung gốc
        o('Hình 2', 'Picture 2', 'Có một nét cong. Hai cạnh của góc phải là hai tia, tức là hai nét thẳng.', 'One line is curved. The sides of an angle are rays, so both must be straight.'),   // lỗi: coi đường cong là cạnh của góc
        o('Hình 3', 'Picture 3', 'Hai tia chung một gốc, gốc ấy là đỉnh của góc.', 'The two rays share one starting point, the vertex.', true),
        o('Hình 4', 'Picture 4', 'Hai tia toả ra trông giống góc nhưng không chung gốc. Con nhìn lại hai chấm đen.', 'The rays spread out like an angle but do not share a starting point. Look at the black dots.')   // lỗi: thấy hai tia toả ra là góc
      ], 'Góc gồm hai tia chung gốc. Chỉ hình 3 có hai tia cùng đi ra từ một điểm.', 'An angle is two rays with the same starting point. Only picture 3 has two rays from one point.', figWhich),
      // q02 · thông hiểu, đọc hình · B và C nằm giữa hai cạnh khi kéo dài; A trên cạnh; D ở ngoài.
      q('q02', 'connect', AN, 'Hình chỉ vẽ một phần hai cạnh của góc mOn. Những điểm nào là điểm trong của góc mOn?', 'The picture shows only part of the two sides of angle mOn. Which points are inside angle mOn?', [
        o('Chỉ điểm B', 'Only point B', 'Hai cạnh là hai tia nên còn kéo dài mãi. Con kéo dài chúng rồi xét lại các điểm ở xa.', 'The sides are rays, so they go on forever. Extend them and check the far points again.'),   // lỗi: chỉ tính phần cạnh đã vẽ
        o('Điểm B và C', 'Points B and C', 'Kéo dài hai cạnh thì hai điểm này đều nằm giữa hai cạnh.', 'When the sides are extended, both points are between them.', true),
        o('Điểm A, B và C', 'Points A, B and C', 'Điểm A nằm ngay trên tia Om. Điểm trên cạnh có phải điểm trong không?', 'Point A is right on ray Om. Is a point on a side an inside point?'),   // lỗi: tính cả điểm trên cạnh
        o('Điểm B, C và D', 'Points B, C and D', 'Con tô phần nằm giữa hai cạnh rồi xem điểm D có ở trong phần đó không.', 'Shade the part between the two sides, then see if D is in it.')   // lỗi: tính cả điểm bên ngoài
      ], 'Kéo dài hai cạnh: B và C nằm giữa hai cạnh nên là điểm trong. A nằm trên cạnh Om, D nằm ngoài góc.', 'Extend the sides: B and C lie between them, so they are inside. A is on side Om and D is outside.', figInside),
      // q03 · thông hiểu · góc bẹt xOy và zOt.
      q('q03', 'connect', AN, 'Hai đường thẳng xy và zt cắt nhau tại O. Có mấy góc bẹt đỉnh O?', 'Lines xy and zt cross at O. How many straight angles have vertex O?', [
        o('1 góc', '1 angle', 'Còn một đường thẳng nữa cũng đi qua O. Con tìm hai tia đối nhau trên đường ấy.', 'Another line also passes through O. Find the two opposite rays on it.'),   // lỗi: chỉ thấy đường thẳng xy
        o('4 góc', '4 angles', 'Đây là số góc nhọn và góc tù nhìn thấy quanh O. Góc bẹt có hai cạnh là hai tia đối nhau.', 'This counts the acute and obtuse angles around O. A straight angle has two opposite rays as sides.'),   // lỗi: đếm bốn góc quanh O
        o('0 góc', '0 angles', 'Góc bẹt trông như một đường thẳng nên dễ bị bỏ qua. Con thử nhìn hai tia Ox và Oy.', 'A straight angle looks like a line, so it is easy to miss. Look at rays Ox and Oy.'),   // lỗi: không coi đường thẳng là góc
        o('2 góc', '2 angles', 'Mỗi đường thẳng qua O cho một cặp tia đối nhau, tức là một góc bẹt.', 'Each line through O gives one pair of opposite rays, so one straight angle.', true)
      ], 'Ox và Oy đối nhau nên góc xOy là góc bẹt. Oz và Ot đối nhau nên góc zOt là góc bẹt. Có 2 góc bẹt.', 'Ox and Oy are opposite, so angle xOy is straight. Oz and Ot are opposite, so angle zOt is straight. That makes 2.', figCross),
      // q04 · thông hiểu, đọc hình · mỗi vết cắt cho hai góc tù: 2 · 2 = 4.
      q('q04', 'explain', AN, 'Một tờ giấy hình chữ nhật bị cắt chéo hai góc như hình. Phần giấy màu vàng có mấy góc tù?', 'Two corners of a rectangular sheet are cut off as shown. How many obtuse angles does the yellow part have?', [
        o('4 góc tù', '4 obtuse angles', 'Ở hai đầu mỗi vết cắt đều có một góc lớn hơn góc vuông.', 'There is an angle bigger than a right angle at both ends of each cut.', true),
        o('2 góc tù', '2 obtuse angles', 'Mỗi vết cắt có hai đầu. Con đặt góc ê ke vào cả hai đầu của từng vết cắt.', 'Each cut has two ends. Place a set square at both ends of each cut.'),   // lỗi: mỗi vết cắt đếm một góc
        o('6 góc tù', '6 obtuse angles', 'Đây là tất cả các góc của phần giấy. Trong đó còn có góc của tờ giấy chưa bị cắt.', 'This is every corner of the yellow part. Some of them are corners that were not cut.'),   // lỗi: đếm cả góc vuông
        o('0 góc tù', '0 obtuse angles', 'Con so góc ở đầu vết cắt với góc ê ke: góc nào mở rộng hơn?', 'Compare the angle at the end of a cut with a set square. Which one is wider?')   // lỗi: cho rằng cắt góc vuông chỉ ra góc nhọn
      ], 'Phần giấy có 6 góc: 2 góc vuông còn nguyên và 4 góc ở hai đầu của hai vết cắt. Bốn góc này lớn hơn 90° và nhỏ hơn 180°.', 'The yellow part has 6 angles: 2 right angles left whole and 4 at the ends of the two cuts. Those four are bigger than 90° and smaller than 180°.', figPaper),
      // q05 · tìm chỗ sai · cần hai góc nhọn có tổng không nhỏ hơn 90°: 52 + 57 = 109.
      q('q05', 'find-error', AN, 'Mai nói: “Ghép hai góc nhọn cạnh nhau thì luôn được một góc nhọn.” Hai góc nào cho thấy Mai nói sai?', 'Mai says: “Two acute angles placed side by side always make an acute angle.” Which two angles show that this is wrong?', [
        o('35° và 48°', '35° and 48°', 'Con cộng hai góc này rồi so với 90°. Góc ghép được vẫn là góc nhọn.', 'Add these two and compare with 90°. The joined angle is still acute.'),   // lỗi: 35 + 48 = 83, vẫn nhọn
        o('52° và 57°', '52° and 57°', 'Hai góc đều nhọn mà ghép lại được 109°, là góc tù.', 'Both are acute, yet together they make 109°, an obtuse angle.', true),
        o('12° và 77°', '12° and 77°', 'Góc 77° khá lớn, nhưng tổng vẫn chưa tới 90°. Con cộng lại.', 'The 77° angle is quite big, but the total is still under 90°. Add again.'),   // lỗi: 12 + 77 = 89
        o('96° và 15°', '96° and 15°', 'Mai chỉ nói về góc nhọn. Con xem cả hai góc này có nhọn không.', 'Mai speaks only about acute angles. Check whether both of these are acute.')   // lỗi: 96° không phải góc nhọn
      ], '52° và 57° đều nhỏ hơn 90° nên là góc nhọn. 52° + 57° = 109° > 90°, vậy ghép lại được góc tù.', '52° and 57° are both under 90°, so they are acute. 52° + 57° = 109° > 90°, so together they make an obtuse angle.'),
      // q06 · nếu… thì… · 0 < A < 90 nên 0 < 2A < 180.
      q('q06', 'what-if', AN, 'Góc A là góc nhọn, góc B lớn gấp đôi góc A. Góc B **không thể** là góc nào?', 'Angle A is acute and angle B is twice as big. What kind of angle can B **not** be?', [
        o('Góc nhọn', 'Acute', 'Con thử góc A bằng 20° rồi tính góc B.', 'Try angle A = 20° and work out angle B.'),   // lỗi: gấp đôi thì hết nhọn
        o('Góc vuông', 'Right', 'Con thử góc A bằng một nửa góc vuông.', 'Try angle A equal to half a right angle.'),   // lỗi: không thử 45°
        o('Góc tù', 'Obtuse', 'Con thử góc A bằng 70° rồi tính góc B.', 'Try angle A = 70° and work out angle B.'),   // lỗi: nghĩ góc nhọn gấp đôi không thành tù
        o('Góc bẹt', 'Straight', 'Muốn B bằng 180° thì A phải bằng 90°, mà A là góc nhọn.', 'For B to be 180°, A would be 90°, but A is acute.', true)
      ], 'Góc A nhỏ hơn 90° nên góc B nhỏ hơn 2 · 90° = 180°. Vậy B có thể nhọn, vuông hoặc tù nhưng không thể là góc bẹt.', 'Angle A is under 90°, so angle B is under 2 · 90° = 180°. B can be acute, right or obtuse, but never straight.')
    ] },
    { title: { vi: 'Số đo góc', en: 'Measuring angles' }, items: [
      // q07 · đọc thước · 120 − 50 = 70.
      q('q07', 'compute', AN, 'Hai vạch liền nhau trên thước cách nhau 10°. Góc bOc bằng bao nhiêu độ?', 'Neighbouring marks on the protractor are 10° apart. How many degrees is angle bOc?', [
        o('70°', '70°', 'Lấy số ở tia Oc trừ số ở tia Ob: 120 − 50.', 'Take the reading at Ob from the reading at Oc: 120 − 50.', true),
        o('120°', '120°', 'Đây là góc aOc, đo từ vạch 0. Góc bOc bắt đầu từ tia nào?', 'This is angle aOc, measured from 0. Which ray does angle bOc start from?'),   // lỗi: đọc luôn số ở Oc
        o('50°', '50°', 'Đây là góc aOb. Con chỉ vào hai cạnh Ob, Oc rồi tìm lại.', 'This is angle aOb. Point to sides Ob and Oc, then look again.'),   // lỗi: đọc số ở Ob
        o('170°', '170°', 'Cách này cộng hai số đọc được. Con xem góc bOc là phần chung hay phần còn lại.', 'This adds the two readings. Is angle bOc both parts together, or what is left?')   // lỗi: 120 + 50
      ], 'Ob ở vạch 50, Oc ở vạch 120, cùng đo từ tia Oa. Góc bOc = 120° − 50° = 70°.', 'Ob is at 50 and Oc is at 120, both measured from ray Oa. Angle bOc = 120° − 50° = 70°.', figRead),
      // q08 · tìm chỗ sai, đọc hình · tâm thước không ở đỉnh.
      q('q08', 'find-error', AN, 'Huy đặt thước như hình để đo góc xOy. Huy cần sửa điều gì?', 'Huy places the protractor as shown to measure angle xOy. What needs to change?', [
        o('Vẽ cạnh Oy dài thêm cho cắt thước', 'Draw side Oy longer to meet the protractor', 'Kéo dài cạnh thì góc không đổi, nhưng thước vẫn đặt chưa đúng chỗ. Con tìm đỉnh của góc.', 'A longer side keeps the same angle, but the protractor is still in the wrong place. Find the vertex.'),   // lỗi: chỉ lo cạnh có cắt thước hay không
        o('Đọc số trên vòng còn lại của thước', 'Read the numbers on the other scale', 'Đổi vòng số chưa giúp được gì khi thước đặt chưa đúng. Con xem tâm thước ở đâu.', 'Changing the scale does not help while the protractor is misplaced. Where is its centre?'),   // lỗi: tưởng sai ở bước đọc số
        o('Dời tâm thước đến trùng đỉnh O', 'Move the centre of the protractor to O', 'Tâm thước phải ở đỉnh thì số đọc mới là số đo của góc.', 'The centre must be at the vertex for the reading to be the angle.', true),
        o('Xoay thước cho vạch 90 nằm trên Ox', 'Turn it so the 90 mark lies on Ox', 'Trên cạnh thứ nhất phải là vạch 0. Con xem lại bước đầu tiên khi đo góc.', 'The first side needs the 0 mark. Go back to the very first step of measuring.')   // lỗi: đặt nhầm vạch 90 lên cạnh
      ], 'Bước đầu tiên khi đo góc là đặt tâm thước trùng đỉnh. Trong hình, tâm thước nằm trên cạnh Ox nhưng cách O một đoạn.', 'The first step is to put the centre at the vertex. Here the centre is on side Ox but away from O.', figPlaced),
      // q09 · liên hệ · phóng to không đổi số đo góc.
      q('q09', 'what-if', AN, 'Nhìn một góc 25° qua kính lúp, mọi độ dài lớn gấp 3 lần mà hình không bị méo. Góc nhìn thấy trong kính bằng bao nhiêu độ?', 'A 25° angle is seen through a magnifying glass. Every length looks 3 times as long and the shape is not distorted. How many degrees is the angle in the glass?', [
        o('75°', '75°', 'Độ dài gấp 3 thì hai cạnh dài ra. Độ mở giữa hai cạnh có đổi không?', 'Lengths 3 times as long make the sides longer. Does the opening between them change?'),   // lỗi: nhân góc với 3
        o('25°', '25°', 'Số đo góc cho biết hai cạnh mở đến đâu, không tuỳ vào độ dài cạnh.', 'An angle tells how far the sides open, not how long they are.', true),
        o('28°', '28°', 'Cách này cộng 3 vào số đo. Kính làm thay đổi độ dài hay độ mở?', 'This adds 3 to the angle. Does the glass change the lengths or the opening?'),   // lỗi: 25 + 3
        o('50°', '50°', 'Cách này làm góc lớn lên. Con vẽ một góc rồi kéo dài hai cạnh, đo lại xem.', 'This makes the angle grow. Draw an angle, extend its sides and measure again.')   // lỗi: thêm 2 lần 25
      ], 'Kính chỉ làm hai cạnh trông dài ra. Hai cạnh vẫn mở như cũ nên góc vẫn bằng 25°.', 'The glass only makes the sides look longer. They open just as far, so the angle is still 25°.'),
      // q10 · vận dụng · 180 : (4 + 1) = 36.
      q('q10', 'compute', AN, 'Hai tia Ox và Oy đối nhau, góc xOz lớn gấp 4 lần góc zOy. Góc zOy bằng bao nhiêu độ?', 'Rays Ox and Oy are opposite, and angle xOz is 4 times angle zOy. How many degrees is angle zOy?', [
        o('45°', '45°', 'Cách này chia góc bẹt làm 4 phần. Góc xOz là 4 phần, còn góc zOy thì sao?', 'This splits the straight angle into 4 parts. Angle xOz is 4 parts. What about angle zOy?'),   // lỗi: 180 : 4
        o('144°', '144°', 'Đây là góc xOz. Con nhìn hình: góc zOy là góc lớn hay góc nhỏ?', 'This is angle xOz. Look at the picture: is angle zOy the big one or the small one?'),   // lỗi: lấy góc kia
        o('18°', '18°', 'Cách này chia góc vuông. Hai tia đối nhau tạo thành góc gì?', 'This splits a right angle. What angle do two opposite rays make?'),   // lỗi: 90 : 5
        o('36°', '36°', 'Góc bẹt gồm 4 phần và 1 phần, tức là 5 phần bằng nhau.', 'The straight angle is 4 parts and 1 part, so 5 equal parts.', true)
      ], 'Góc xOy là góc bẹt, bằng 180°, gồm 4 + 1 = 5 phần bằng nhau. Góc zOy là một phần: 180° : 5 = 36°.', 'Angle xOy is straight, 180°, made of 4 + 1 = 5 equal parts. Angle zOy is one part: 180° : 5 = 36°.', figRatio),
      // q11 · đời sống · 95 + 3 · 12 = 131.
      q('q11', 'real-world', AN, 'Giả sử góc giữa lưng ghế và mặt ghế đang là 95°. Mỗi nấc ngả lưng ghế ra sau thêm 12°. Ngả 3 nấc thì góc đó bằng bao nhiêu độ?', 'Suppose the angle between the back of a chair and its seat is 95°. Each notch leans the back 12° further. What is the angle after 3 notches?', [
        o('131°', '131°', 'Ngả ra sau thì góc lớn lên: 95 + 3 · 12.', 'Leaning back makes the angle bigger: 95 + 3 · 12.', true),
        o('107°', '107°', 'Đây là khi mới ngả một nấc. Con đọc lại số nấc.', 'This is after only one notch. Read the number of notches again.'),   // lỗi: 95 + 12
        o('59°', '59°', 'Ngả ra sau thì lưng ghế xa hay gần mặt ghế hơn? Con nhìn mũi tên trong hình.', 'Does leaning back move the back away from the seat or towards it? Look at the arrow.'),   // lỗi: 95 − 36
        o('36°', '36°', 'Đây mới là phần ngả thêm. Lúc đầu góc đã bằng bao nhiêu?', 'This is only the extra lean. How big was the angle at the start?')   // lỗi: 3 · 12
      ], 'Ba nấc ngả thêm 3 · 12° = 36°. Góc mới là 95° + 36° = 131°, là góc tù.', 'Three notches add 3 · 12° = 36°. The new angle is 95° + 36° = 131°, an obtuse angle.', figChair)
    ] },
    { title: { vi: 'Thu thập và kiểm tra dữ liệu', en: 'Collecting and checking data' }, items: [
      // q12 · nhận biết · số liệu là dữ liệu ghi bằng số.
      q('q12', 'explain', DA, 'Thẻ thư viện của một quyển sách ghi: tên sách, tác giả, thể loại, số trang, số lần được mượn. Những mục nào là số liệu?', 'A library card for a book lists its title, author, type, number of pages and number of times borrowed. Which items are numerical data?', [
        o('Tên sách và tác giả', 'Title and author', 'Hai mục này ghi bằng chữ. Số liệu là dữ liệu ghi bằng gì?', 'These are written in words. What is numerical data written with?'),   // lỗi: lẫn dữ liệu với số liệu
        o('Chỉ có số trang', 'Only number of pages', 'Còn một mục nữa cũng đếm được. Con đọc hết danh sách.', 'One more item is also a count. Read to the end of the list.'),   // lỗi: bỏ sót một mục
        o('Số trang và số lần mượn', 'Pages and times borrowed', 'Cả hai mục đều ghi bằng số.', 'Both items are recorded as numbers.', true),
        o('Tất cả năm mục trên thẻ', 'All five items on the card', 'Cả năm mục là dữ liệu, nhưng không phải mục nào cũng ghi bằng số.', 'All five are data, but not all of them are numbers.')   // lỗi: coi mọi dữ liệu là số liệu
      ], 'Dữ liệu ghi bằng số gọi là số liệu. Tên sách, tác giả và thể loại ghi bằng chữ nên không phải số liệu.', 'Data recorded as numbers is numerical data. The title, author and type are words, so they are not.'),
      // q13 · thông hiểu · làm thí nghiệm, so hai viên như nhau.
      q('q13', 'real-world', DA, 'An muốn biết đá viên bọc khăn hay để trần thì tan chậm hơn. Cách thu thập dữ liệu nào phù hợp nhất?', 'An wants to know whether an ice cube melts more slowly wrapped in a towel or left bare. Which way of collecting data fits best?', [
        o('Hỏi 30 bạn xem các bạn đoán viên nào tan chậm hơn', 'Ask 30 friends which cube they think melts more slowly', 'Các bạn chỉ đoán. Đá tan nhanh hay chậm thì đo được, con chọn cách đo.', 'Friends can only guess. Melting time can be measured, so choose a way to measure it.'),   // lỗi: hỏi ý kiến về điều đo được
        o('Để một viên đá trần ra đĩa và ghi giờ đến khi tan hết', 'Leave one bare cube on a plate and time it until it melts', 'Chỉ có một viên thì so với viên nào? Con cần số đo của cả hai cách.', 'With one cube, what do you compare it to? You need a time for both ways.'),   // lỗi: thiếu nhóm để so
        o('Tra trên mạng xem một viên đá nặng bao nhiêu gam', 'Look up online how many grams an ice cube weighs', 'Số gam không trả lời câu hỏi. An cần biết điều gì về hai viên đá?', 'The mass does not answer the question. What does An need to know about the cubes?'),   // lỗi: thu thập số liệu không liên quan
        o('Bọc một viên, để trần một viên giống thế, rồi ghi giờ tan', 'Wrap one cube, leave an equal one bare, and time them both', 'Đây là làm thí nghiệm: hai viên như nhau, chỉ khác chiếc khăn.', 'This is an experiment: equal cubes, and only the towel differs.', true)
      ], 'Muốn so hai cách thì phải thử cả hai rồi đo thời gian. Hai viên đá phải bằng nhau và để cùng một chỗ.', 'To compare two ways, try both and measure the time. The cubes should be the same size and in the same place.'),
      // q14 · tìm chỗ sai, đọc hình · 3 bó và 1 vạch là 16, ghi 15.
      q('q14', 'find-error', DA, 'Tổ của Thảo đếm chim ở sân trường bằng vạch, mỗi bó 5 vạch, rồi ghi số vào cột bên phải (giả sử). Hàng nào ghi sai số?', 'Thao’s group counts birds in the school yard with tally marks, 5 to a bundle, then writes the count on the right (made-up data). Which row has a wrong count?', [
        o('Hàng chim sẻ', 'The sparrow row', 'Hàng này có hai bó và ba vạch lẻ. Con cộng lại rồi so với số đã ghi.', 'This row has two bundles and three strokes. Add them and compare with the count.'),   // lỗi: đếm nhầm vạch lẻ
        o('Hàng chim sâu', 'The tailorbird row', 'Bốn vạch lẻ chưa đủ một bó nhưng vẫn phải đếm. Con cộng với bó bên cạnh.', 'Four strokes are not a full bundle, but they still count. Add them to the bundle.'),   // lỗi: coi bốn vạch là một bó
        o('Hàng bồ câu', 'The pigeon row', 'Ba bó và một vạch lẻ là 16, nhưng cột số ghi 15.', 'Three bundles and one stroke make 16, but the count says 15.', true),
        o('Hàng chào mào', 'The bulbul row', 'Vạch chéo cũng là một vạch của bó. Con đếm lại cả vạch ấy.', 'The slanted stroke is part of the bundle. Count that one too.')   // lỗi: quên vạch chéo của bó
      ], 'Chim sẻ: 5 + 5 + 3 = 13. Chim sâu: 5 + 4 = 9. Bồ câu: 5 + 5 + 5 + 1 = 16, không phải 15. Chào mào: 5 + 2 = 7.', 'Sparrow: 5 + 5 + 3 = 13. Tailorbird: 5 + 4 = 9. Pigeon: 5 + 5 + 5 + 1 = 16, not 15. Bulbul: 5 + 2 = 7.', figTally),
      // q15 · số người phải là số tự nhiên.
      q('q15', 'connect', DA, 'Bảng ghi số bạn vắng mặt trong một ngày của bốn lớp (giả sử). Số của lớp nào chắc chắn bị ghi sai?', 'The table shows how many pupils were absent from four classes one day (made-up data). Which class’s number must be wrong?', [
        o('Lớp 6A', 'Class 6A', 'Có ngày cả lớp đi học đủ, lúc ấy ghi số nào? Con xét các lớp khác.', 'Some days everyone comes to school. What number is written then? Check the other classes.'),   // lỗi: cho rằng 0 là vô lí
        o('Lớp 6B', 'Class 6B', 'Số bạn phải là số tự nhiên, không thể có nửa bạn.', 'A number of pupils must be a whole number; half a pupil is impossible.', true),
        o('Lớp 6C', 'Class 6C', 'Số này lớn nhất bảng nhưng vẫn có thể xảy ra. Con tìm số không thể là số người.', 'This is the largest number, but it can happen. Look for one that cannot count people.'),   // lỗi: số lớn nhất là vô lí
        o('Lớp 6D', 'Class 6D', 'Lớp vắng chừng ấy bạn là chuyện bình thường. Con so kiểu số ở các ô.', 'That many absent is quite normal. Compare the kind of number in each box.')   // lỗi: chọn đại một số
      ], 'Đếm người thì được số tự nhiên: 0, 1, 2, 3… Số 1,5 không thể là số bạn, vậy phải hỏi lại lớp 6B.', 'Counting people gives whole numbers: 0, 1, 2, 3… 1.5 cannot be a number of pupils, so ask class 6B again.', figAbsent),
      // q16 · giải thích · tổng lượt chọn nhiều hơn số phiếu.
      q('q16', 'explain', DA, 'Lớp có 28 bạn, mỗi bạn nộp một phiếu hỏi về loại nước thích nhất. Đếm đúng mọi phiếu mà cộng lại được 41 lượt chọn. Vì sao có thể như vậy?', 'All 28 pupils in a class hand in one form each about their favourite drink. Every form is counted correctly, yet there are 41 choices in total. How can that be?', [
        o('Có bạn chọn nhiều loại trên một phiếu', 'Some chose several drinks on one form', 'Mỗi loại được chọn tính một lượt nên số lượt nhiều hơn số phiếu.', 'Each drink chosen counts once, so there are more choices than forms.', true),
        o('Có bạn để trống, không chọn loại nào', 'Some left the form blank', 'Phiếu trống làm số lượt chọn tăng hay giảm? Con thử với một lớp 3 bạn.', 'Do blank forms make the total go up or down? Try it with a class of 3.'),   // lỗi: lẫn chiều tăng và giảm
        o('Có hai loại nước được chọn bằng nhau', 'Two drinks got the same number of choices', 'Hai loại bằng nhau thì tổng vẫn không đổi. Con so số lượt với số phiếu.', 'A tie does not change the total. Compare the choices with the forms.'),   // lỗi: tìm điều lạ trong bảng, không xét tổng
        o('Có loại nước không bạn nào chọn', 'One drink was chosen by nobody', 'Loại ấy thêm 0 lượt vào tổng. Con tìm lí do làm tổng lớn hơn số bạn.', 'That drink adds 0 to the total. Look for a reason the total is above the number of pupils.')   // lỗi: tưởng số 0 làm tổng thay đổi
      ], 'Nếu mỗi phiếu chỉ chọn một loại thì có nhiều nhất 28 lượt. Được 41 lượt nghĩa là có phiếu chọn từ hai loại trở lên.', 'If each form had one choice, there would be at most 28. A total of 41 means some forms have two or more choices.')
    ] },
    { title: { vi: 'Biểu đồ tranh, biểu đồ cột, biểu đồ cột kép', en: 'Picture charts, bar charts, double bar charts' }, items: [
      // q17 · đọc và vẽ biểu đồ tranh · 45 = 4 · 10 + 5.
      q('q17', 'connect', DA, 'Lớp 6C gom được 45 chai nhựa (giả sử). Hàng của lớp 6C trong biểu đồ phải vẽ thế nào?', 'Class 6C collects 45 plastic bottles (made-up data). What should be drawn in the row for class 6C?', [
        o('5 hình', '5 pictures', 'Từng ấy hình là 50 chai. Con vẽ cho đúng số chai, không làm tròn.', 'That many pictures is 50 bottles. Draw the exact number, not a rounded one.'),   // lỗi: làm tròn lên
        o('4 hình và nửa hình', '4 and a half pictures', '4 hình là 40 chai, nửa hình là 5 chai.', '4 pictures are 40 bottles and half a picture is 5.', true),
        o('4 hình và 5 hình nhỏ', '4 pictures and 5 small ones', 'Trong chú thích không có hình nhỏ. 5 chai là mấy phần của một hình?', 'The key has no small pictures. What part of one picture is 5 bottles?'),   // lỗi: vẽ hàng đơn vị bằng hình riêng
        o('45 hình', '45 pictures', 'Cách này coi mỗi hình là một chai. Con xem chú thích dưới biểu đồ.', 'This takes one picture as one bottle. Check the key under the chart.')   // lỗi: bỏ qua chú thích
      ], 'Mỗi hình là 10 chai: 45 = 4 · 10 + 5, mà 5 là một nửa của 10. Vậy vẽ 4 hình và nửa hình.', 'Each picture is 10 bottles: 45 = 4 · 10 + 5, and 5 is half of 10. So draw 4 and a half pictures.', figPicture),
      // q18 · đọc biểu đồ cột · 30 + 50 = 80.
      q('q18', 'compute', DA, 'Biểu đồ ghi số vé xem múa rối nước bán được (giả sử). Số vé thứ Bảy bằng tổng số vé của hai ngày nào?', 'The chart shows water puppet tickets sold (made-up data). Saturday’s number equals the total of which two days?', [
        o('Thứ Tư và thứ Năm', 'Wednesday and Thursday', 'Hai cột này ở chính giữa hai vạch: 30 và 50.', 'Both bars end halfway between marks: 30 and 50.', true),
        o('Thứ Tư và thứ Sáu', 'Wednesday and Friday', 'Cột thứ Tư ở giữa vạch 20 và 40. Cách này đọc nó lên vạch 40.', 'Wednesday’s bar ends between 20 and 40. This reads it as 40.'),   // lỗi: đọc 30 thành 40
        o('Thứ Năm và thứ Sáu', 'Thursday and Friday', 'Cột thứ Năm ở giữa vạch 40 và 60. Cách này đọc nó xuống vạch 40.', 'Thursday’s bar ends between 40 and 60. This reads it as 40.'),   // lỗi: đọc 50 thành 40
        o('Không có hai ngày nào', 'No two days', 'Con đọc số cho cả ba cột đầu, rồi thử cộng từng cặp.', 'Read a number for each of the first three bars, then try adding pairs.')   // lỗi: không đọc được cột nằm giữa hai vạch
      ], 'Thứ Tư 30, thứ Năm 50, thứ Sáu 40, thứ Bảy 80. Chỉ có 30 + 50 = 80.', 'Wednesday 30, Thursday 50, Friday 40, Saturday 80. Only 30 + 50 = 80.', figTickets),
      // q19 · đọc biểu đồ cột kép với hai điều kiện · thứ Tư, thứ Năm.
      q('q19', 'compute', DA, 'Biểu đồ ghi nhiệt độ năm ngày (giả sử). Có mấy ngày mà nhiệt độ cao nhất trên 30 °C và nhiệt độ thấp nhất dưới 20 °C?', 'The chart shows temperatures on five days (made-up data). On how many days was the highest above 30 °C and the lowest below 20 °C?', [
        o('4 ngày', '4 days', 'Đây mới xét cột nhiệt độ cao nhất. Con xét tiếp cột bên cạnh với vạch 20.', 'This checks only the highest temperature. Now check the other bar against 20.'),   // lỗi: chỉ xét điều kiện thứ nhất
        o('3 ngày', '3 days', 'Đây mới xét cột nhiệt độ thấp nhất. Những ngày ấy có ngày nào chưa tới 30 °C không?', 'This checks only the lowest temperature. Was the highest over 30 °C on all those days?'),   // lỗi: chỉ xét điều kiện thứ hai
        o('5 ngày', '5 days', 'Cách này đếm ngày thoả một trong hai điều. Đề cần cả hai điều cùng lúc.', 'This counts days that meet either condition. The question needs both at once.'),   // lỗi: hiểu “và” thành “hoặc”
        o('2 ngày', '2 days', 'Đó là thứ Tư và thứ Năm, cả hai cột đều thoả.', 'They are Wednesday and Thursday; both bars fit.', true)
      ], 'Cột cao nhất vượt vạch 30: thứ Hai, Tư, Năm, Sáu. Trong đó cột thấp nhất ở dưới vạch 20: thứ Tư, thứ Năm. Có 2 ngày.', 'The highest is over 30 on Monday, Wednesday, Thursday and Friday. Of these, the lowest is under 20 on Wednesday and Thursday. That is 2 days.', figTemp),
      // q20 · tìm chỗ sai · trục bắt đầu từ 40: 52 so với 44.
      q('q20', 'find-error', DA, 'Tờ quảng cáo in biểu đồ này (giả sử) và viết: “Đèn B sáng lâu gấp 3 lần đèn A.” Vì sao câu ấy sai?', 'An advert prints this chart (made-up data) and says: “Lamp B lasts 3 times as long as lamp A.” Why is that wrong?', [
        o('Hai cột phải có cùng một chiều cao', 'The two bars should have the same height', 'Hai số khác nhau thì hai cột cao khác nhau. Con đọc số ở trục đứng.', 'Different numbers need different heights. Read the numbers on the vertical axis.'),   // lỗi: hiểu sai cách vẽ cột
        o('Biểu đồ cột không dùng được cho số giờ', 'Bar charts cannot be used for hours', 'Số giờ vẽ biểu đồ cột vẫn được. Con xem vạch thấp nhất của trục ghi số nào.', 'Hours can be shown with bars. What number is at the bottom of the axis?'),   // lỗi: nghĩ sai loại biểu đồ
        o('Trục đứng bắt đầu từ 40, không từ 0', 'The vertical axis starts at 40, not at 0', 'Phần dưới 40 không được vẽ nên hai cột trông chênh nhau quá nhiều.', 'The part below 40 is not drawn, so the bars look far more different than they are.', true),
        o('Đèn B sáng gấp 4 lần đèn A mới đúng', 'Lamp B in fact lasts 4 times as long', 'Con đọc số giờ của từng đèn rồi so hai số, đừng so chiều cao hai cột.', 'Read the hours for each lamp and compare the numbers, not the heights.')   // lỗi: đếm cả vạch đáy khi so chiều cao
      ], 'Đèn A sáng 44 giờ, đèn B sáng 52 giờ, chỉ hơn 8 giờ. Cột B cao gấp 3 lần vì trục đứng bắt đầu từ 40.', 'Lamp A lasts 44 hours and lamp B 52 hours, only 8 hours more. Bar B is 3 times as tall because the axis starts at 40.', figLamp),
      // q21 · chọn loại biểu đồ · hai nhóm ở từng mục.
      q('q21', 'connect', DA, 'Dữ liệu nào nên trình bày bằng biểu đồ cột kép?', 'Which data suits a double bar chart?', [
        o('Số cây lớp 6A trồng trong từng tháng', 'Trees class 6A planted each month', 'Mỗi tháng chỉ có một số, vẽ một cột là đủ. Khi nào cần hai cột cạnh nhau?', 'Each month has one number, so one bar is enough. When are two bars side by side needed?'),   // lỗi: chỉ có một nhóm
        o('Số cây lớp 6A và lớp 6B trồng trong từng tháng', 'Trees classes 6A and 6B planted each month', 'Mỗi tháng có hai số của hai lớp, đặt cạnh nhau để so.', 'Each month has two numbers, one per class, set side by side to compare.', true),
        o('Tên các loại cây mà cả hai lớp cùng trồng trong năm', 'Names of the trees both classes planted this year', 'Tên cây ghi bằng chữ, không có số để vẽ chiều cao cột.', 'Names are words, so there is no number to give a bar its height.'),   // lỗi: dữ liệu không phải số liệu
        o('Tổng số cây cả trường trồng trong năm', 'Total trees the whole school planted this year', 'Chỉ có một con số thì không có gì để so. Con tìm dữ liệu có hai nhóm.', 'With a single number there is nothing to compare. Look for two groups.')   // lỗi: thấy số lớn là vẽ biểu đồ
      ], 'Biểu đồ cột kép dùng để so hai nhóm ở từng mục. Ở đây hai nhóm là hai lớp, mỗi mục là một tháng.', 'A double bar chart compares two groups item by item. Here the groups are two classes and each item is a month.'),
      // q22 · vận dụng · 25 + 40 + 15 + 30 = 110; 128 − 110 = 18.
      q('q22', 'what-if', DA, 'Bốn tổ góp đồ chơi cũ tặng trẻ em (giả sử). Lớp muốn có tất cả 128 món. Còn thiếu bao nhiêu món?', 'Four groups collect used toys for children (made-up data). The class wants 128 toys in total. How many are still missing?', [
        o('18 món', '18 toys', 'Bốn tổ góp được 25 + 40 + 15 + 30 = 110 món.', 'The four groups have 25 + 40 + 15 + 30 = 110 toys.', true),
        o('28 món', '28 toys', 'Có hai cột nằm giữa hai vạch, cách này đọc cả hai xuống vạch dưới.', 'Two bars end between marks, and this reads both down to the lower mark.'),   // lỗi: 128 − (20 + 40 + 10 + 30)
        o('8 món', '8 toys', 'Có hai cột nằm giữa hai vạch, cách này đọc cả hai lên vạch trên.', 'Two bars end between marks, and this reads both up to the higher mark.'),   // lỗi: 128 − (30 + 40 + 20 + 30)
        o('110 món', '110 toys', 'Đây là số đồ chơi đã góp được. Đề hỏi còn thiếu bao nhiêu.', 'This is how many they already have. The question asks how many are missing.')   // lỗi: dừng ở tổng
      ], 'Đọc biểu đồ: 25, 40, 15, 30. Tổng 110 món. Còn thiếu 128 − 110 = 18 (món).', 'Read the chart: 25, 40, 15, 30. The total is 110. Still missing: 128 − 110 = 18 toys.', figToys)
    ] }
  ];

  /* ---------- tự luận: lời giải từng bước kèm điểm từng ý ---------- */
  var written = [
    // tl1 · zOy = 126 − 54 = 72; tOy = 180 − 126 = 54; zOt = 180 − 54 = 126
    { id: 'tl1', points: 1.5, review: AN,
      prompt: { vi: '**Bài 1** (1,5 điểm). Trong hình, hai tia Ox và Ot đối nhau, tia Oz nằm giữa hai tia Ox và Oy. Biết góc xOz = 54°, góc xOy = 126°.\na) Viết tên góc bẹt trong hình.\nb) Tính góc zOy.\nc) Tính góc tOy rồi so sánh với góc xOz.\nd) Kể tên mọi góc tù trong hình. Giải thích.',
        en: '**Problem 1** (1.5 points). In the picture, rays Ox and Ot are opposite, and ray Oz is between rays Ox and Oy. Angle xOz = 54° and angle xOy = 126°.\na) Name the straight angle.\nb) Find angle zOy.\nc) Find angle tOy and compare it with angle xOz.\nd) Name every obtuse angle in the picture. Explain.' },
      solution: { vi: '• a) Góc bẹt là góc xOt, vì Ox và Ot là hai tia đối nhau (0,25 điểm)\n• b) Tia Oz nằm giữa hai tia Ox và Oy nên góc zOy = 126° − 54° = 72° (0,25 điểm)\n• c) Góc xOt = 180° nên góc tOy = 180° − 126° = 54° (0,25 điểm)\n• Vậy góc tOy bằng góc xOz (0,25 điểm)\n• d) Góc zOt = 180° − 54° = 126° (0,25 điểm)\n• Góc xOy và góc zOt cùng bằng 126°, lớn hơn 90° và nhỏ hơn 180° nên là hai góc tù; các góc còn lại là 54°, 54°, 72° và 180° (0,25 điểm)\n• Tự chấm: đúng cả bốn câu là **Đúng hết**; tính đúng góc zOy nhưng thiếu một góc tù, hoặc sai một số đo là **Đúng một phần**; chưa tính được góc nào là **Chưa đúng**.',
        en: '• a) The straight angle is xOt, because Ox and Ot are opposite rays (0.25 pts)\n• b) Ray Oz is between Ox and Oy, so angle zOy = 126° − 54° = 72° (0.25 pts)\n• c) Angle xOt = 180°, so angle tOy = 180° − 126° = 54° (0.25 pts)\n• So angle tOy equals angle xOz (0.25 pts)\n• d) Angle zOt = 180° − 54° = 126° (0.25 pts)\n• Angles xOy and zOt are both 126°, more than 90° and less than 180°, so they are the two obtuse angles; the others are 54°, 54°, 72° and 180° (0.25 pts)\n• Mark yourself: all four parts right is **All right**; angle zOy right but one obtuse angle missing, or one wrong size, is **Partly right**; no angle found is **Not yet right**.' },
      figure: figWritten1 },
    // tl2 · 6A: 14 + 8 + 6 = 28; 6B: 10 + 12 + 10 = 32; trò chơi: 24, 20, 16
    { id: 'tl2', points: 1.5, review: DA,
      prompt: { vi: '**Bài 2** (1,5 điểm). Hai lớp 6A và 6B, mỗi lớp 34 bạn, chọn trò chơi cho ngày hội. Mỗi bạn chọn nhiều nhất một trò. Biểu đồ ghi số bạn đã chọn (giả sử).\na) Lập bảng thống kê số bạn mỗi lớp chọn từng trò.\nb) Tính cả hai lớp, trò nào được chọn nhiều nhất, có bao nhiêu bạn?\nc) Mỗi lớp còn bao nhiêu bạn chưa chọn?',
        en: '**Problem 2** (1.5 points). Classes 6A and 6B have 34 pupils each and choose games for a school fair. Each pupil chooses at most one game. The chart shows how many have chosen (made-up data).\na) Make a table of how many in each class chose each game.\nb) Counting both classes, which game was chosen most, and by how many pupils?\nc) How many pupils in each class have not chosen yet?' },
      solution: { vi: '• a) Lớp 6A: kéo co 14, nhảy dây 8, ô ăn quan 6 (0,25 điểm)\n• Lớp 6B: kéo co 10, nhảy dây 12, ô ăn quan 10 (0,25 điểm)\n• b) Cả hai lớp: kéo co 14 + 10 = 24, nhảy dây 8 + 12 = 20, ô ăn quan 6 + 10 = 16 (0,25 điểm)\n• Kéo co được chọn nhiều nhất, có 24 bạn (0,25 điểm)\n• c) Lớp 6A: 14 + 8 + 6 = 28, còn 34 − 28 = 6 (bạn) (0,25 điểm)\n• Lớp 6B: 10 + 12 + 10 = 32, còn 34 − 32 = 2 (bạn) (0,25 điểm)\n• Tự chấm: đúng cả ba câu là **Đúng hết**; đọc sai một cột nhưng làm đúng cách là **Đúng một phần**; nhầm cột của hai lớp là **Chưa đúng**, con xem lại chú thích.',
        en: '• a) Class 6A: tug of war 14, skipping 8, o an quan 6 (0.25 pts)\n• Class 6B: tug of war 10, skipping 12, o an quan 10 (0.25 pts)\n• b) Both classes: tug of war 14 + 10 = 24, skipping 8 + 12 = 20, o an quan 6 + 10 = 16 (0.25 pts)\n• Tug of war was chosen most, by 24 pupils (0.25 pts)\n• c) Class 6A: 14 + 8 + 6 = 28, so 34 − 28 = 6 pupils (0.25 pts)\n• Class 6B: 10 + 12 + 10 = 32, so 34 − 32 = 2 pupils (0.25 pts)\n• Mark yourself: all three parts right is **All right**; one bar misread but the right method is **Partly right**; the two classes mixed up is **Not yet right**, so check the key again.' },
      figure: figWritten2 }
  ];

  KL.mockExams.register({
    id: 'toan6-t4', course: 'toan6', grade: 6, month: 4, minutes: 45,
    title: { vi: 'Thi thử tháng 4 · Toán 6', en: 'April practice test · Grade 6 maths' },
    scope: { vi: 'Chương VIII · Góc, số đo góc (Bài 36–37); Chương IX · Dữ liệu và biểu đồ (Bài 38–41)', en: 'Chapter VIII · Angles and their measure (Lessons 36–37); Chapter IX · Data and charts (Lessons 38–41)' },
    intro: [{ vi: 'Trắc nghiệm 7 điểm, tự luận 3 điểm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'Multiple choice: 7 points. Written problems: 3 points. Do the written ones on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

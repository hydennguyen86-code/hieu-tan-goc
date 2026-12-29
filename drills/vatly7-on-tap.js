/* Ôn tập kỹ năng Vật lý 7 (KHTN 7): 18 kỹ năng, mỗi kỹ năng 2 câu kiểu đề thi (de1 thông hiểu, de2 vận dụng), 36 câu.
 * Câu do Gemini soạn, Claude rà: "Gemini sua tieng Viet/cau-de-khtn7/cau-de-ly7.md" (ngoài repo). Chữ chép y nguyên;
 * dòng "lỗi" của từng lựa chọn sai để ở chú thích cạnh lựa chọn đó.
 * Vì sao là bộ luyện, không chèn vào đề: đề ôn KHTN 7 học kỳ 1 (js/semester-review.js) chỉ mượn câu có sẵn trong bài học
 * (cặp [bài, mã câu], báo lỗi nếu không tìm thấy) và hứa "20 câu"; đề tháng khtn7-t1..t5 có lịch chương riêng (docs/THI-THU-HK2.md).
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/toan7-on-tap.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kỹ năng một nhóm.
 * Hình: khung rộng 400, chữ cỡ 18 trở lên; số đo vẽ đúng tỉ lệ; hình không ghi đáp án.
 * Gắn kỹ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-on-tap-vatly7.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};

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

  var INK = '#1e293b', SOFT = '#64748b', BLUE = '#2563eb', RED = '#dc2626', ORANGE = '#ea580c', GREY = '#94a3b8', BG = '#f8fafc', YELLOW = '#facc15', LIGHT = '#e2e8f0';

  /* ---------- vẽ hình (chuỗi SVG, khung rộng 400) ---------- */
  function f(n) { return (Math.round(n * 10) / 10).toString(); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function line(A, B, opt) {
    opt = opt || {};
    return '<line x1="' + f(A[0]) + '" y1="' + f(A[1]) + '" x2="' + f(B[0]) + '" y2="' + f(B[1]) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 3) + '"' +
      (opt.dash ? ' stroke-dasharray="7 6"' : '') + ' stroke-linecap="round"/>';
  }
  function text(P, s, opt) {
    opt = opt || {};
    return '<text x="' + f(P[0]) + '" y="' + f(P[1]) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 18) + '" font-weight="' + (opt.weight || 700) +
      '" fill="' + (opt.color || INK) + '"' + (opt.italic ? ' font-style="italic"' : '') + '>' + esc(s) + '</text>';
  }
  function rect(x, y, w, h, fill, opt) {
    opt = opt || {};
    return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (opt.rx || 0) + '" fill="' + fill + '"' +
      (opt.stroke ? ' stroke="' + opt.stroke + '" stroke-width="' + (opt.w || 2) + '"' : '') + (opt.dash ? ' stroke-dasharray="7 6"' : '') + '/>';
  }
  function circle(C, r, fill, opt) {
    opt = opt || {};
    return '<circle cx="' + f(C[0]) + '" cy="' + f(C[1]) + '" r="' + f(r) + '" fill="' + fill + '"' + (opt.stroke ? ' stroke="' + opt.stroke + '" stroke-width="' + (opt.w || 2) + '"' : '') + '/>';
  }
  function dot(P, r, color) { return circle(P, r || 5, color || INK); }
  /** Đầu mũi tên tại B, hướng A → B. */
  function head(A, B, color, size) {
    size = size || 12;
    var L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L;
    var p = [B, [B[0] - ux * size - uy * size * 0.5, B[1] - uy * size + ux * size * 0.5], [B[0] - ux * size + uy * size * 0.5, B[1] - uy * size - ux * size * 0.5]];
    return '<polygon points="' + p.map(function (q) { return f(q[0]) + ',' + f(q[1]); }).join(' ') + '" fill="' + (color || INK) + '"/>';
  }
  function arrow(A, B, opt) { opt = opt || {}; return line(A, B, opt) + head(A, B, opt.color, opt.head); }
  /** Mũi tên ở giữa đoạn AB (chỉ chiều truyền của tia sáng). */
  function midArrow(A, B, color, k) {
    k = k == null ? 0.55 : k;
    var M = [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k];
    return head(A, M, color, 13);
  }
  function svg(h, body, altVi, altEn) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + rect(0, 0, 400, h, BG) + body + '</svg>', alt: { vi: altVi, en: altEn } };
  }
  /** Điểm cách C một khoảng r theo góc deg (độ, ngược chiều kim đồng hồ, 0° là bên phải). */
  function pt(C, r, deg) { var a = deg * Math.PI / 180; return [C[0] + r * Math.cos(a), C[1] - r * Math.sin(a)]; }
  function arc(C, r, a0, a1, opt) {
    opt = opt || {};
    var p0 = pt(C, r, a0), p1 = pt(C, r, a1), s = '';
    s += '<path d="M' + f(p0[0]) + ' ' + f(p0[1]) + ' A' + f(r) + ' ' + f(r) + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 0 ' + f(p1[0]) + ' ' + f(p1[1]) + '" fill="none" stroke="' + (opt.color || BLUE) +
      '" stroke-width="2.5"/>';
    if (opt.label) { var L = pt(C, opt.lr || r + 22, opt.la == null ? (a0 + a1) / 2 : opt.la); s += text([L[0], L[1] + 6], opt.label, { color: opt.color || BLUE }); }
    return s;
  }
  /** Đồ thị quãng đường – thời gian: trục t từ 0 đến tMax (giờ), trục s từ 0 đến sMax (km), vạch s cách đều sStep. */
  function graph(tMax, sMax, sStep) {
    var g = { x0: 60, x1: 340, y0: 190, y1: 40 };
    g.X = function (t) { return g.x0 + (g.x1 - g.x0) * t / tMax; };
    g.Y = function (s) { return g.y0 - (g.y0 - g.y1) * s / sMax; };
    var s = '';
    for (var t = 0; t <= tMax; t++) s += line([g.X(t), g.y1], [g.X(t), g.y0], { color: LIGHT, w: 1.5 }) + text([g.X(t), g.y0 + 24], String(t));
    for (var v = 0; v <= sMax; v += sStep) s += line([g.x0, g.Y(v)], [g.x1, g.Y(v)], { color: LIGHT, w: 1.5 }) + text([g.x0 - 10, g.Y(v) + 6], String(v), { anchor: 'end' });
    s += arrow([g.x0, g.y0], [g.x1 + 30, g.y0], { w: 2.5 }) + arrow([g.x0, g.y0], [g.x0, g.y1 - 22], { w: 2.5 });
    s += text([g.x1 + 12, g.y0 - 10], 't (h)', { anchor: 'start' }) + text([g.x0 + 12, 24], 's (km)', { anchor: 'start' });
    g.s = s;
    return g;
  }
  /** Gương phẳng nằm ngang ở độ cao y, gạch chéo mặt sau. */
  function mirrorH(x0, x1, y) {
    var s = line([x0, y], [x1, y], { color: INK, w: 4 });
    for (var x = x0 + 8; x <= x1; x += 16) s += line([x, y + 2], [x - 10, y + 12], { color: SOFT, w: 1.5 });
    return s;
  }
  /** Gương phẳng đứng ở x, gạch chéo bên phải. */
  function mirrorV(x, y0, y1) {
    var s = line([x, y0], [x, y1], { color: INK, w: 4 });
    for (var y = y0 + 6; y <= y1; y += 16) s += line([x + 2, y], [x + 11, y + 9], { color: SOFT, w: 1.5 });
    return s;
  }
  /** Thanh nam châm ngang: nửa trái màu cL ghi chữ tL, nửa phải màu cR ghi chữ tR. */
  function bar(x, y, w, h, cL, cR, tL, tR, tc) {
    return rect(x, y, w / 2, h, cL) + rect(x + w / 2, y, w / 2, h, cR) + rect(x, y, w, h, 'none', { stroke: INK, w: 2 }) +
      (tL ? text([x + 20, y + h / 2 + 7], tL, { color: tc || '#fff', size: 20 }) : '') + (tR ? text([x + w - 20, y + h / 2 + 7], tR, { color: tc || '#fff', size: 20 }) : '');
  }
  /** Điểm trên đường cong bậc ba P0, C1, C2, P3 tại t. */
  function bez(P, t) {
    var u = 1 - t;
    return [0, 1].map(function (i) { return u * u * u * P[0][i] + 3 * u * u * t * P[1][i] + 3 * u * t * t * P[2][i] + t * t * t * P[3][i]; });
  }
  function curve(P, color, w) {
    return '<path d="M' + f(P[0][0]) + ' ' + f(P[0][1]) + ' C' + P.slice(1).map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(', ') +
      '" fill="none" stroke="' + (color || BLUE) + '" stroke-width="' + (w || 2.5) + '"/>';
  }
  /** Mũi tên trên đường cong tại t (theo chiều P0 → P3). */
  function curveHead(P, t, color) { return head(bez(P, t - 0.03), bez(P, t), color || BLUE, 12); }
  /** Kẹp giấy nhỏ. */
  function clip(x, y, tilt) {
    return '<rect x="' + f(x - 5) + '" y="' + f(y) + '" width="10" height="24" rx="5" fill="none" stroke="' + SOFT + '" stroke-width="2.5" transform="rotate(' + tilt + ' ' + f(x) + ' ' + f(y) + ')"/>';
  }
  /** Pin: bản dài (cực +) ở x, bản ngắn (cực −) ở x + 12, tâm cao y; ghi "+" và "−". */
  function cell(x, y) {
    return line([x, y - 18], [x, y + 18], { w: 3 }) + line([x + 12, y - 9], [x + 12, y + 9], { w: 6 }) +
      text([x - 10, y - 16], '+', { size: 20 }) + text([x + 24, y - 16], '−', { size: 20 });
  }
  /** Nam châm điện nằm ngang (lõi sắt, cuộn dây), nối với một pin ở trên; mũi tên chỉ chiều dòng điện (từ cực + ra mạch ngoài). */
  function emCoil() {
    var s = '';
    s += rect(130, 98, 160, 28, '#cbd5e1', { stroke: INK, w: 2 });
    for (var x = 148; x <= 272; x += 14) s += line([x, 90], [x + 8, 134], { color: ORANGE, w: 3.5 });
    s += line([148, 90], [148, 40], { color: ORANGE }) + line([148, 40], [200, 40], { color: ORANGE }) + line([212, 40], [280, 40], { color: ORANGE }) + line([280, 40], [280, 134], { color: ORANGE });
    s += cell(200, 40);
    s += head([190, 40], [168, 40], RED, 14) + head([148, 52], [148, 74], RED, 14) + head([280, 70], [280, 52], RED, 14);
    return s;
  }
  /** Kim nam châm (la bàn) tâm C: một đầu chỉ sang phải (màu cR), một đầu sang trái (màu cL). */
  function needle(C, cL, cR) {
    return circle(C, 34, '#fff', { stroke: SOFT, w: 2 }) +
      '<polygon points="' + [[C[0] - 28, C[1]], [C[0], C[1] - 7], [C[0], C[1] + 7]].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + cL + '"/>' +
      '<polygon points="' + [[C[0] + 28, C[1]], [C[0], C[1] - 7], [C[0], C[1] + 7]].map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' ') + '" fill="' + cR + '"/>' + dot(C, 3, INK);
  }

  var FIG = {};

  /* ============ Hình của từng câu ============ */
  (function () {
    var g = graph(4, 10, 2), A = [g.X(0), g.Y(0)], B = [g.X(2), g.Y(8)], C = [g.X(3), g.Y(8)];
    FIG['p7-speed-graph-de1'] = svg(225, g.s + line(A, B, { color: BLUE, w: 4 }) + line(B, C, { color: BLUE, w: 4 }) + dot(A, 6, BLUE) + dot(B, 6, BLUE) + dot(C, 6, BLUE),
      'Đồ thị quãng đường – thời gian của người đi bộ: đoạn thẳng từ (0 h; 0 km) lên (2 h; 8 km), rồi đoạn nằm ngang tới (3 h; 8 km).',
      'Distance–time graph of a walker: a straight line from (0 h, 0 km) up to (2 h, 8 km), then a flat line to (3 h, 8 km).');
  })();
  (function () {
    var g = graph(4, 120, 30), O = [g.X(0), g.Y(0)];
    FIG['p7-speed-graph-de2'] = svg(225, g.s + line(O, [g.X(2), g.Y(120)], { color: BLUE, w: 4 }) + line(O, [g.X(4), g.Y(120)], { color: ORANGE, w: 4 }) +
      text([g.X(1) - 14, g.Y(60) - 12], 'Xe A', { anchor: 'end', color: BLUE }) + text([g.X(2) + 14, g.Y(60) + 26], 'Xe B', { anchor: 'start', color: ORANGE }),
      'Đồ thị quãng đường – thời gian của hai xe xuất phát cùng lúc: xe A đi 120 km trong 2 h, xe B đi 120 km trong 4 h.',
      'Distance–time graph of two cars starting together: car A covers 120 km in 2 h, car B covers 120 km in 4 h.');
  })();
  (function () {
    // Nguồn sáng rộng (mép trên y = 80, mép dưới y = 140), quả bóng cùng cỡ, màn ở x = 310.
    var Sx = 45, top = 80, bot = 140, Bx = 175, W = 310, s = '';
    function at(y0, y1) { return y0 + (y1 - y0) * (W - Sx) / (Bx - Sx); }
    var cross1 = at(top, bot), cross2 = at(bot, top);         // tia chéo: mép ngoài vùng 2
    s += rect(W - 12, 10, 12, 205, '#fef9c3') + rect(W - 12, cross2, 12, top - cross2, GREY) + rect(W - 12, bot, 12, cross1 - bot, GREY) + rect(W - 12, top, 12, bot - top, INK);
    [[top, bot], [bot, top], [top, top], [bot, bot]].forEach(function (p) { s += line([Sx, p[0]], [W - 12, at(p[0], p[1])], { color: ORANGE, w: 2 }); });
    s += circle([Sx, 110], 30, YELLOW, { stroke: ORANGE, w: 2 }) + circle([Bx, 110], 30, INK) + line([W, 10], [W, 215], { w: 3 });
    s += text([W + 8, 116], 'Vùng 1', { anchor: 'start' }) + text([W + 8, 62], 'Vùng 2', { anchor: 'start' }) + text([W + 8, 176], 'Vùng 2', { anchor: 'start' }) +
      text([W + 8, 24], 'Vùng 3', { anchor: 'start' }) + text([W + 8, 214], 'Vùng 3', { anchor: 'start' });
    FIG['p7-shadow-de1'] = svg(225, s,
      'Nguồn sáng rộng chiếu qua quả bóng lên màn. Trên màn: Vùng 1 đen ở giữa, Vùng 2 xám ở trên và dưới, Vùng 3 sáng ở ngoài cùng.',
      'A wide light source shines past a ball onto a screen. On the screen: dark Region 1 in the middle, grey Region 2 above and below it, bright Region 3 outside.');
  })();
  (function () {
    var L = [40, 110], Cx = 170, c0 = 80, c1 = 140, W = 360, s = '';
    function at(y) { return L[1] + (y - L[1]) * (W - L[0]) / (Cx - L[0]); }
    s += rect(W, 12, 10, 196, LIGHT) + rect(W, at(c0), 10, at(c1) - at(c0), INK) + line([W, 12], [W, 208], { w: 3 });
    s += line(L, [W, at(c0)], { color: ORANGE, w: 2 }) + line(L, [W, at(c1)], { color: ORANGE, w: 2 });
    s += line([Cx, c0], [Cx, c1], { w: 7 }) + circle(L, 9, YELLOW, { stroke: ORANGE, w: 2 });
    s += arrow([Cx - 6, 56], [Cx - 64, 56], { dash: true, color: BLUE, w: 2.5 });
    s += text([L[0], 148], 'Đèn') + text([Cx + 4, 178], 'Tấm bìa') + text([W + 5, 226], 'Tường', { anchor: 'end' });
    FIG['p7-shadow-de2'] = svg(232, s,
      'Đèn nhỏ chiếu qua tấm bìa lên tường, hai tia sáng qua mép bìa giới hạn bóng tối trên tường; mũi tên nét đứt chỉ tấm bìa dịch về phía đèn.',
      'A small lamp shines past a card onto a wall; two rays past the card edges bound the shadow on the wall; a dashed arrow shows the card moving toward the lamp.');
  })();
  /** Gương nằm ngang, điểm tới I, pháp tuyến IN; tia tới hợp với pháp tuyến góc i. */
  function reflect(i) {
    var I = [200, 178], S = pt(I, 160, 90 + i), R = pt(I, 160, 90 - i), s = '';
    s += mirrorH(30, 370, I[1]) + line(I, [200, 28], { dash: true, color: SOFT, w: 2 }) + '<path d="M200 164 L214 164 L214 178" fill="none" stroke="' + SOFT + '" stroke-width="2"/>';
    s += line(S, I, { color: ORANGE }) + midArrow(S, I, ORANGE) + line(I, R, { color: ORANGE }) + midArrow(I, R, ORANGE);
    s += text([S[0] - 12, S[1] + 2], 'S', { size: 20 }) + text([R[0] + 12, R[1] + 2], 'R', { size: 20 }) + text([200, 22], 'N', { size: 20 }) + text([186, 210], 'I', { size: 20 });
    return { s: s, I: I };
  }
  (function () {
    var r = reflect(55);
    FIG['p7-reflect-law-de1'] = svg(220, r.s + arc(r.I, 52, 145, 180, { label: '35°', lr: 78, la: 160 }),
      'Gương phẳng nằm ngang, pháp tuyến IN vuông góc với gương tại I. Tia tới SI hợp với mặt gương góc 35°, tia phản xạ IR đối xứng với SI qua IN.',
      'A horizontal plane mirror with normal IN perpendicular at I. Incident ray SI makes 35 degrees with the mirror surface; reflected ray IR is symmetric to SI about IN.');
  })();
  (function () {
    var r = reflect(40);
    FIG['p7-reflect-law-de2'] = svg(220, r.s + arc(r.I, 62, 50, 130, { label: '80°', lr: 88, la: 104 }),
      'Gương phẳng nằm ngang, pháp tuyến IN nét đứt. Tia tới SI và tia phản xạ IR đối xứng qua IN, góc SIR bằng 80°.',
      'A horizontal plane mirror with dashed normal IN. Incident ray SI and reflected ray IR are symmetric about IN; angle SIR is 80 degrees.');
  })();
  (function () {
    // 1,5 m = 120 px, nên 0,5 m = 40 px.
    var M = 230, P = 110, s = mirrorV(M, 20, 182) + line([20, 182], [M, 182], { color: SOFT, w: 2 });
    s += circle([P, 70], 13, 'none', { stroke: INK, w: 3 }) + line([P, 83], [P, 135]) + line([P, 98], [P - 20, 118]) + line([P, 98], [P + 20, 118]) + line([P, 135], [P - 16, 180]) + line([P, 135], [P + 16, 180]);
    s += arrow([P, 196], [M - 2, 196], { w: 2, color: BLUE, head: 10 }) + head([M, 196], [P + 2, 196], BLUE, 10) + text([(P + M) / 2, 222], '1,5 m', { color: BLUE });
    s += arrow([P - 4, 36], [P - 40, 36], { w: 2.5, color: RED, head: 10 }) + text([P - 22, 24], '+0,5 m', { color: RED });
    s += text([M, 14], 'Gương');
    FIG['p7-mirror-de1'] = svg(230, s,
      'Lan đứng trước gương phẳng, cách gương 1,5 m; mũi tên chỉ Lan lùi ra xa gương thêm 0,5 m. Phía sau gương để trống.',
      'Lan stands 1.5 m in front of a plane mirror; an arrow shows her stepping 0.5 m further back. The space behind the mirror is left empty.');
  })();
  (function () {
    var M = 200, s = mirrorV(M, 30, 200) + text([M, 22], 'Gương');
    function candle(x, dash) {
      return rect(x - 11, 90, 22, 110, dash ? 'none' : '#fde68a', { stroke: dash ? SOFT : INK, w: 2, dash: dash }) + line([x, 90], [x, 80], { color: dash ? SOFT : INK, w: 2 }) +
        '<path d="M' + x + ' 56 C ' + (x + 10) + ' 68, ' + (x + 8) + ' 80, ' + x + ' 80 C ' + (x - 8) + ' 80, ' + (x - 10) + ' 68, ' + x + ' 56 Z" fill="' + (dash ? 'none' : ORANGE) + '" stroke="' + (dash ? SOFT : ORANGE) + '" stroke-width="2"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>';
    }
    s += candle(110) + candle(290, true);
    s += arrow([72, 128], [72, 58], { w: 2, color: BLUE, head: 10 }) + arrow([72, 128], [72, 198], { w: 2, color: BLUE, head: 10 }) + text([62, 134], '10 cm', { anchor: 'end', color: BLUE });
    s += rect(350, 60, 12, 140, '#fff', { stroke: SOFT, w: 2 }) + text([356, 222], 'Giấy');
    FIG['p7-mirror-de2'] = svg(230, s,
      'Cây nến cao 10 cm đặt trước gương phẳng đứng; sau gương là ảnh của nến vẽ nét đứt, cao bằng nến, và một tờ giấy đặt sau ảnh.',
      'A 10 cm candle in front of an upright plane mirror; behind the mirror its image is drawn dashed, as tall as the candle, with a sheet of paper behind the image.');
  })();
  (function () {
    var s = bar(20, 90, 150, 40, BLUE, RED, 'S', 'N') + bar(230, 90, 150, 40, '#cbd5e1', '#cbd5e1', 'X', 'Y', INK);
    s += arrow([152, 60], [104, 60], { color: SOFT, w: 3 }) + arrow([248, 60], [296, 60], { color: SOFT, w: 3 }) + text([200, 66], 'Đẩy nhau');
    s += text([95, 160], 'Thanh 1') + text([305, 160], 'Thanh 2');
    FIG['p7-magnet-poles-de1'] = svg(180, s,
      'Hai thanh nam châm thẳng hàng: thanh 1 có S bên trái, N bên phải; thanh 2 chưa ghi cực, đầu trái X, đầu phải Y. Hai thanh đẩy nhau.',
      'Two bar magnets in a line: bar 1 has S on the left and N on the right; bar 2 is unmarked, with end X on the left and end Y on the right. They push each other away.');
  })();
  (function () {
    var s = '';
    [['Thanh 1', 'Hút', -1], ['Thanh 2', 'Không hút', 0], ['Thanh 3', 'Đẩy', 1]].forEach(function (r, k) {
      var y = 22 + k * 68;
      s += bar(14, y, 110, 34, BLUE, RED, 'S', 'N') + rect(176, y, 110, 34, '#cbd5e1', { stroke: INK, w: 2 }) + text([231, y + 24], r[0]);
      if (r[2] < 0) s += arrow([168, y + 17], [134, y + 17], { color: SOFT, w: 3 });
      if (r[2] > 0) s += arrow([296, y + 17], [330, y + 17], { color: SOFT, w: 3 });
      s += text([r[2] > 0 ? 338 : 298, y + 24], r[1], { anchor: 'start' });
    });
    FIG['p7-magnet-poles-de2'] = svg(214, s,
      'Ba thí nghiệm: đưa cực N của nam châm lại gần thanh 1 thì hút, thanh 2 thì không hút, thanh 3 thì đẩy.',
      'Three tests: the N pole of a magnet attracts bar 1, does not attract bar 2, and pushes bar 3 away.');
  })();
  (function () {
    var s = '', N = [140, 145], S = [260, 145];
    [[33, -10, 30], [85, -4, 95], [223, 10, 30], [192, 4, 95]].forEach(function (c) {
      var y0 = N[1] + c[1], P = [[N[0], y0], [N[0] - 140 + c[2], c[0]], [S[0] + 140 - c[2], c[0]], [S[0], y0]];
      s += curve(P) + curveHead(P, 0.14) + curveHead(P, 0.9);
    });
    s += bar(140, 130, 120, 30, RED, BLUE, 'N', 'S');
    s += dot([200, 65], 6, INK) + text([200, 52], 'M', { size: 20 });
    FIG['p7-magnet-field-de1'] = svg(230, s,
      'Thanh nam châm nằm ngang, cực N bên trái, cực S bên phải; các đường sức từ đi ra từ N, vòng phía trên và phía dưới, đi vào S. Điểm M ở đỉnh đường sức phía trên, giữa thanh.',
      'A horizontal bar magnet, N on the left and S on the right; field lines leave N, loop above and below, and enter S. Point M sits at the top of the upper line, above the middle of the magnet.');
  })();
  (function () {
    var s = '', N = [120, 115], S = [280, 115];
    for (var a = 125; a <= 235; a += 13.75) s += line(pt(N, 6, a), pt(N, 52, a), { color: GREY, w: 2 });
    for (var b = -55; b <= 55; b += 13.75) s += line(pt(S, 6, b), pt(S, 52, b), { color: GREY, w: 2 });
    s += curve([[N[0], 102], [130, 30], [270, 30], [S[0], 102]], GREY, 2) + curve([[N[0], 128], [130, 200], [270, 200], [S[0], 128]], GREY, 2);
    s += bar(120, 100, 160, 30, RED, BLUE, 'N', 'S');
    s += text([200, 26], 'Giữa thanh') + arrow([200, 34], [200, 84], { color: SOFT, w: 2, head: 10 });
    s += text([200, 216], 'Hai đầu cực') + line([140, 196], [92, 168], { color: SOFT, w: 2 }) + line([260, 196], [308, 168], { color: SOFT, w: 2 });
    FIG['p7-magnet-field-de2'] = svg(225, s,
      'Từ phổ của thanh nam châm thẳng: đường sức (mạt sắt) rất dày ở hai đầu cực N và S, thưa ở vùng giữa thanh. Có ghi "Giữa thanh" và "Hai đầu cực".',
      'Field pattern of a bar magnet: lines (iron filings) are very dense at the N and S ends and sparse around the middle. Labels mark "middle of the bar" and "both poles".');
  })();
  (function () {
    var s = '';
    s += line([30, 50], [70, 50], { color: ORANGE }) + line([82, 50], [130, 50], { color: ORANGE }) + line([170, 50], [214, 50], { color: ORANGE }) + line([214, 50], [214, 76], { color: ORANGE }) +
      line([214, 76], [228, 76], { color: ORANGE }) + line([228, 156], [30, 156], { color: ORANGE }) + line([30, 156], [30, 50], { color: ORANGE });
    s += cell(70, 50) + dot([130, 50], 5) + dot([170, 50], 5) + line([130, 50], [170, 50], { w: 3 });
    s += rect(228, 58, 22, 112, '#cbd5e1', { stroke: INK, w: 2 });
    for (var y = 76; y <= 156; y += 11) s += line([222, y], [256, y - 6], { color: ORANGE, w: 3.5 });
    s += text([70, 92], 'Pin') + text([150, 82], 'Công tắc') + text([266, 90], 'Cuộn dây', { anchor: 'start' }) + text([266, 150], 'Lõi sắt non', { anchor: 'start' });
    [[219, -14], [229, -6], [239, 0], [249, 6], [259, 14]].forEach(function (c) { s += clip(c[0], 174, c[1]); });
    s += text([300, 200], '5 kẹp giấy', { anchor: 'start', color: SOFT });
    FIG['p7-em-design-de1'] = svg(214, s,
      'Mạch nam châm điện: 1 pin, công tắc đóng, dây nối với cuộn dây quấn quanh lõi sắt non; đầu dưới lõi sắt hút 5 kẹp giấy.',
      'Electromagnet circuit: 1 cell, a closed switch, wires to a coil wound on a soft iron core; the lower end of the core holds 5 paperclips.');
  })();
  (function () {
    var s = emCoil() + needle([348, 112], BLUE, RED) + text([370, 92], 'N', { color: RED, size: 20 });
    FIG['p7-em-poles-de1'] = svg(170, s,
      'Nam châm điện nằm ngang nối với một pin, mũi tên đỏ chỉ chiều dòng điện. Bên phải đầu cuộn dây là kim nam châm, đầu đỏ (N) quay ra xa cuộn dây.',
      'A horizontal electromagnet connected to a cell; red arrows show the current. To the right of the coil, a compass needle points its red N tip away from the coil.');
  })();
  (function () {
    var s = emCoil() + needle([348, 112], BLUE, RED) + text([326, 92], 'S', { color: BLUE, size: 20 });
    FIG['p7-em-poles-de2'] = svg(170, s,
      'Nam châm điện nằm ngang nối với một pin, mũi tên đỏ chỉ chiều dòng điện. Bên phải là kim nam châm có đầu S quay về phía đầu cuộn dây.',
      'A horizontal electromagnet connected to a cell; red arrows show the current. On the right, a compass needle turns its S tip toward the end of the coil.');
  })();

  var GOAL = { vi: 'Mỗi kỹ năng 2 câu kiểu đề thi: một câu thông hiểu, một câu vận dụng.', en: 'Two exam-style questions per skill: one to check understanding, one to apply it.' };

  KL.vatly7ReviewDrills = [
    { id: "on-ly7-phuong-phap-chuyen-dong", title: { vi: "Ôn tập · Phương pháp, tốc độ, an toàn giao thông, ma sát", en: "Review · Methods, speed, road safety, friction" }, goal: GOAL,
      reviews: ["p7-methods","p7-speed","p7-braking","p7-friction"],
      levels: [
        { key: "p7-method-plan", title: { vi: "Lập kế hoạch thí nghiệm công bằng", en: "Planning a fair test" }, count: 2 },
        { key: "p7-method-data", title: { vi: "Đo và ghi số liệu", en: "Measuring and recording data" }, count: 2 },
        { key: "p7-speed-calc", title: { vi: "Tính tốc độ và đổi đơn vị", en: "Calculating speed and converting units" }, count: 2 },
        { key: "p7-speed-graph", title: { vi: "Đọc đồ thị quãng đường – thời gian", en: "Reading distance–time graphs" }, count: 2 },
        { key: "p7-road-safety", title: { vi: "Tốc độ và khoảng cách an toàn", en: "Speed and safe following distance" }, count: 2 },
        { key: "p7-force-friction", title: { vi: "Lực ma sát có lợi và có hại", en: "Helpful and harmful friction" }, count: 2 },
        { key: "p7-te-expr", title: { vi: "Viết quãng đường nhiều chặng bằng biểu thức", en: "Writing a multi-stage distance as an expression" }, count: 2 },
        { key: "p7-te-value", title: { vi: "Tính quãng đường từ biểu thức", en: "Working out distance from an expression" }, count: 2 }],
      questions: [
    q("p7-method-plan-de1", "find-error", "p7-method-plan", "p7-methods", "Muốn thử nước nóng có làm đường tan nhanh hơn không, An bỏ 10 g đường mịn vào nước nóng và 10 g đường phèn viên vào nước lạnh. An sai ở đâu?", "To test if hot water dissolves sugar faster than cold water, An puts 10 g fine sugar in hot water and 10 g rock sugar in cold water. What is wrong?",
      [
        o("Khối lượng đường hai cốc quá ít", "Sugar mass in both cups is too small", "Cả hai cốc đều dùng 10 g là hợp lí; lỗi là An đổi cùng lúc cả nhiệt độ nước và kích thước hạt đường.", "Using 10 g in both cups is fine; the flaw is changing both water temperature and sugar grain size at once."), // lỗi: tập trung vào lượng đường thay vì biến kiểm soát
        o("Đổi cùng lúc hai yếu tố khác nhau", "Changed two variables at once", "Thí nghiệm công bằng chỉ thay đổi đúng một yếu tố (nhiệt độ nước), còn loại đường, lượng nước và cách khuấy phải giống nhau.", "A fair test changes only one variable (water temperature) while keeping sugar type, water volume, and stirring identical.", true),
        o("Không nên dùng nước lạnh để thử", "Should not use cold water", "Phải có cả nước nóng và nước lạnh để so sánh thời gian tan của đường.", "Both hot and cold water are needed to compare dissolving times."), // lỗi: bỏ mẫu đối chứng
        o("An thiết kế thí nghiệm đúng rồi", "An designed the experiment right", "Đường hạt nhỏ vốn tan nhanh hơn viên to, nên không biết tan nhanh do nước nóng hay do hạt nhỏ.", "Fine sugar dissolves faster than rock sugar, so you cannot tell whether heat or grain size caused the difference.")], // lỗi: không nhận ra biến gây nhiễu
      "Muốn kiểm chứng ảnh hưởng của nhiệt độ, phải giữ nguyên loại đường, lượng đường, lượng nước và chỉ thay đổi nhiệt độ nước.",
      "To test temperature's effect, keep sugar type, mass, and water volume identical and vary only water temperature."),
    q("p7-method-plan-de2", "real-world", "p7-method-plan", "p7-methods", "Bình muốn kiểm chứng giả thuyết: \"Bóng cao su thả từ chỗ càng cao thì nảy lên càng cao\". Em nên chọn cách thử nào?", "Binh wants to test the hypothesis: \"A rubber ball dropped from a greater height bounces higher.\" Which test should you choose?",
      [
        o("Thả bóng cao su từ 1 m, bóng bàn từ 2 m", "Drop rubber ball from 1 m, ping-pong ball from 2 m", "Dùng hai loại bóng khác nhau làm kết quả không còn so sánh riêng được độ cao thả bóng.", "Using two different balls prevents isolating the effect of drop height."), // lỗi: thay đổi thêm loại bóng
        o("Thả cùng bóng ở 1 m trên nền gạch và 2 m trên cỏ", "Drop same ball at 1 m on tile and 2 m on grass", "Mặt cỏ và nền gạch có độ cứng khác nhau, làm sai lệch phép thử độ cao.", "Grass and tile differ in hardness, ruining the fair test of drop height."), // lỗi: thay đổi thêm mặt nền
        o("Ném mạnh bóng từ 1 m rồi thả nhẹ từ 2 m", "Throw ball hard from 1 m, drop gently from 2 m", "Ném mạnh tạo thêm vận tốc ban đầu; cả hai lần đều phải thả nhẹ không vận tốc đầu.", "Throwing adds initial speed; both trials must be gentle drops from rest."), // lỗi: đổi cách thả bóng
        o("Thả nhẹ cùng bóng ở 1 m và 2 m trên nền gạch", "Drop same ball gently from 1 m and 2 m on tile", "Giữ nguyên quả bóng, cách thả nhẹ và mặt nền gạch; chỉ thay đổi độ cao thả để kết luận chính xác.", "Keeping ball, gentle release, and tile surface constant while varying only drop height ensures a fair test.", true)],
      "Thí nghiệm kiểm chứng cần giữ không đổi loại bóng, cách thả và mặt nền, chỉ thay đổi độ cao thả.",
      "A fair test keeps the ball, release method, and surface constant while changing only drop height."),
    q("p7-method-data-de1", "compute", "p7-method-data", "p7-methods", "Đo thời gian xe đồ chơi chạy hết đường thẳng dài 2 m trong 3 lần được: 4,1 s; 3,9 s; 4,0 s. Giá trị trung bình thời gian chạy là bao nhiêu?", "A toy car runs 2 m three times with recorded times: 4.1 s, 3.9 s, and 4.0 s. What is the average time?",
      [
        o("4,0 s", "4.0 s", "Giá trị trung bình là (4,1 + 3,9 + 4,0) : 3 = 12,0 : 3 = 4,0 s.", "The average is (4.1 + 3.9 + 4.0) ÷ 3 = 12.0 ÷ 3 = 4.0 s.", true),
        o("12,0 s", "12.0 s", "12,0 s là tổng thời gian của cả 3 lần chạy; phải chia cho 3 để ra trung bình 4,0 s.", "12.0 s is the sum of all 3 trials; divide by 3 to get the average 4.0 s."), // lỗi: cộng ba lần đo nhưng quên chia cho 3
        o("4,1 s", "4.1 s", "Đo nhiều lần để giảm sai số ngẫu nhiên bằng cách lấy trung bình cộng: 4,0 s.", "Multiple trials reduce random error by taking the mean: 4.0 s."), // lỗi: chọn số đo lớn nhất thay vì trung bình
        o("2,0 s", "2.0 s", "2 m là chiều dài đường chạy; thời gian trung bình là (4,1 + 3,9 + 4,0) : 3 = 4,0 s.", "2 m is the track length; the average time is (4.1 + 3.9 + 4.0) ÷ 3 = 4.0 s.")], // lỗi: lấy quãng đường 2 m làm thời gian
      "Thời gian trung bình của 3 lần đo: (4,1 + 3,9 + 4,0) : 3 = 4,0 s.",
      "Average time over 3 trials: (4.1 + 3.9 + 4.0) ÷ 3 = 4.0 s."),
    q("p7-method-data-de2", "find-error", "p7-method-data", "p7-methods", "Đo chiều dài bút chì bằng thước có ĐCNN 1 mm, Hà chỉ ghi số \"15\" vào bảng mà không ghi đơn vị. Hà sai ở đâu?", "Measuring a pencil with a 1 mm ruler, Ha glances once and writes \"15\" in the data table with no unit. What is wrong?",
      [
        o("Bút chì phải đo bằng đồng hồ bấm giây", "Pencils must be measured with a stopwatch", "Đo chiều dài dùng thước là đúng; lỗi của Hà là bỏ quên đơn vị đo và nên đo lặp lại để chính xác.", "A ruler is the right tool for length; Ha's error is omitting the measurement unit."), // lỗi: chọn sai dụng cụ đo
        o("Chỉ được ghi số thập phân mới đúng", "Only decimals are valid", "Nếu dài đúng 15,0 cm vẫn phải kèm đơn vị cm; thiếu đơn vị làm người đọc không biết là cm hay mm.", "Even 15.0 needs its unit (cm); without a unit, readers cannot tell cm from mm."), // lỗi: hiểu nhầm quy tắc ghi số liệu
        o("Thiếu đơn vị đo khiến số liệu vô nghĩa", "Missing unit makes the number meaningless", "Mọi bảng số liệu khoa học phải ghi rõ đơn vị (như cm hoặc mm) để biết giá trị thật của phép đo.", "Every scientific data table must include units (such as cm or mm) so values are clear.", true),
        o("Hà ghi đúng vì ai cũng hiểu là cm", "Ha is right since everyone assumes cm", "Trong khoa học không tự đoán đơn vị; số 15 có thể là 15 mm, 15 cm hay 15 m.", "Science never guesses units; 15 could mean 15 mm, 15 cm, or 15 m.")], // lỗi: xem nhẹ việc ghi đơn vị
      "Khi ghi bảng số liệu đo đạc, luôn phải ghi kèm đơn vị đo rõ ràng (ví dụ 15,0 cm).",
      "Always record clear measurement units (e.g., 15.0 cm) alongside numbers in a data table."),
    q("p7-speed-calc-de1", "compute", "p7-speed-calc", "p7-speed", "Một vận động viên chạy đều hết 400 m trong 50 s. Tốc độ của vận động viên đó tính theo km/h là bao nhiêu?", "A runner covers 400 m steadily in 50 s. What is the runner's speed in km/h?",
      [
        o("8 km/h", "8 km/h", "400 : 50 = 8 m/s; đổi sang km/h phải nhân với 3,6 được 28,8 km/h.", "400 ÷ 50 = 8 m/s; multiply by 3.6 to get 28.8 km/h."), // lỗi: quên đổi từ m/s sang km/h
        o("2,2 km/h", "2.2 km/h", "Đổi từ m/s sang km/h phải nhân 3,6 (8 × 3,6 = 28,8 km/h), không chia cho 3,6.", "To convert m/s to km/h, multiply by 3.6 (8 × 3.6 = 28.8 km/h), not divide."), // lỗi: chia 8 cho 3,6 thay vì nhân
        o("28,8 km/h", "28.8 km/h", "Tốc độ là v = 400 : 50 = 8 m/s; đổi sang km/h: 8 × 3,6 = 28,8 km/h.", "Speed v = 400 ÷ 50 = 8 m/s; in km/h: 8 × 3.6 = 28.8 km/h.", true),
        o("45 km/h", "45 km/h", "Với v = 8 m/s thì 8 × 3,6 = 28,8 km/h, không phải 45 km/h.", "With v = 8 m/s, 8 × 3.6 = 28.8 km/h, not 45 km/h.")], // lỗi: nhẩm sai phép đổi đơn vị
      "Tốc độ v = s : t = 400 : 50 = 8 m/s = 8 × 3,6 = 28,8 km/h.",
      "Speed v = s ÷ t = 400 ÷ 50 = 8 m/s = 8 × 3.6 = 28.8 km/h."),
    q("p7-speed-calc-de2", "real-world", "p7-speed-calc", "p7-speed", "Minh đạp xe từ nhà đến trường cách 3 km hết 15 phút. Tốc độ trung bình của Minh là bao nhiêu km/h?", "Minh cycles 3 km from home to school in 15 minutes. What is Minh's average speed in km/h?",
      [
        o("12 km/h", "12 km/h", "Đổi 15 phút = 0,25 h; tốc độ là v = 3 : 0,25 = 12 km/h.", "Convert 15 min = 0.25 h; speed v = 3 ÷ 0.25 = 12 km/h.", true),
        o("0,2 km/h", "0.2 km/h", "3 : 15 = 0,2 là km/phút, không phải km/h; đổi 15 phút = 0,25 h để ra 12 km/h.", "3 ÷ 15 = 0.2 is km/min, not km/h; convert 15 min to 0.25 h to get 12 km/h."), // lỗi: chia thẳng 3 : 15 mà không đổi phút sang giờ
        o("5 km/h", "5 km/h", "Công thức tốc độ là v = s : t (quãng đường chia thời gian), không lấy thời gian chia quãng đường.", "Speed is v = s ÷ t (distance divided by time), not time divided by distance."), // lỗi: chia ngược 15 : 3
        o("45 km/h", "45 km/h", "Phải chia quãng đường cho thời gian (đổi ra giờ): 3 : 0,25 = 12 km/h.", "Divide distance by time in hours: 3 ÷ 0.25 = 12 km/h.")], // lỗi: nhân 3 × 15
      "Đổi 15 phút = 15 : 60 = 0,25 h. Tốc độ v = s : t = 3 : 0,25 = 12 km/h.",
      "15 min = 0.25 h, so v = s ÷ t = 3 ÷ 0.25 = 12 km/h."),
    q("p7-speed-graph-de1", "compute", "p7-speed-graph", "p7-speed", "Nhìn đồ thị s–t của người đi bộ. Tốc độ trong 2 giờ đầu và trạng thái ở giờ thứ 3 là gì?", "Look at the walker's s–t graph: 8 km in 0–2 h, then a flat line from 2 h to 3 h. Find the speed in the first 2 h and the motion in hour 3.",
      [
        o("8 km/h rồi chạy đều tiếp", "8 km/h then steady motion", "Trong 2 giờ đi 8 km nên tốc độ là 8 : 2 = 4 km/h; đoạn nằm ngang nghĩa là đứng yên.", "8 km in 2 h is 4 km/h, and a horizontal segment means the walker is at rest."), // lỗi: nhầm quãng đường 8 km thành tốc độ và hiểu sai đoạn nằm ngang
        o("4 km/h rồi đi đều 8 km/h", "4 km/h then steady at 8 km/h", "Trên đồ thị s–t, quãng đường giữ nguyên ở 8 km suốt từ 2 h đến 3 h nên người đó đang nghỉ (đứng yên).", "On an s–t graph, distance stays at 8 km from 2 h to 3 h, meaning the person stopped."), // lỗi: tưởng đường nằm ngang trên đồ thị s–t là đi đều
        o("16 km/h rồi đứng yên", "16 km/h then at rest", "Tốc độ tính bằng v = s : t = 8 : 2 = 4 km/h, không nhân 8 × 2.", "Speed is v = s ÷ t = 8 ÷ 2 = 4 km/h, not 8 × 2."), // lỗi: nhân 8 × 2 thay vì chia
        o("4 km/h rồi đứng yên", "4 km/h then at rest", "2 giờ đầu v = 8 : 2 = 4 km/h; từ 2 h đến 3 h quãng đường không tăng nên người đó đứng yên.", "First 2 h: v = 8 ÷ 2 = 4 km/h; from 2 h to 3 h distance stays constant, so at rest.", true)],
      "Đoạn (0; 0) đến (2; 8) có v = 8 : 2 = 4 km/h; đoạn ngang (2; 8) đến (3; 8) biểu diễn đứng yên.",
      "Segment (0, 0) to (2, 8) gives v = 4 km/h; horizontal segment (2, 8) to (3, 8) means rest.",
      FIG["p7-speed-graph-de1"]),
    q("p7-speed-graph-de2", "find-error", "p7-speed-graph", "p7-speed", "Nhìn đồ thị s–t của xe A và xe B. Lan bảo xe B nhanh hơn vì đường B kéo dài hơn sang phải. Lan sai ở đâu?", "Look at the s–t graph of cars A and B starting at (0, 0). Lan says car B is faster because line B extends further right. What is wrong?",
      [
        o("Hai xe chạy cùng tốc độ vì đều tới 120 km", "Both have equal speed since both reach 120 km", "Cùng đi 120 km nhưng xe A chỉ mất 2 h (60 km/h) còn xe B mất 4 h (30 km/h).", "Both cover 120 km, but A takes 2 h (60 km/h) while B takes 4 h (30 km/h)."), // lỗi: bỏ qua sự khác nhau về thời gian
        o("Đường A dốc hơn nên xe A nhanh hơn", "Line A is steeper, so car A is faster", "Trên đồ thị s–t, đường càng dốc tốc độ càng lớn: xe A đạt 120 : 2 = 60 km/h, nhanh gấp đôi xe B (30 km/h).", "On an s–t graph, steeper slope means higher speed: car A is 60 km/h vs car B at 30 km/h.", true),
        o("Không so được tốc độ từ đồ thị s–t", "Cannot compare speeds from an s–t graph", "Chỉ cần đọc tọa độ trên đồ thị rồi tính v = s : t hoặc so độ dốc là biết ngay xe A nhanh hơn.", "Reading coordinates for v = s ÷ t or comparing slopes immediately shows car A is faster."), // lỗi: không biết cách đọc tốc độ từ đồ thị
        o("Lan nói đúng vì xe B đi được thời gian lâu hơn", "Lan is right since car B travels longer", "Đi cùng quãng đường 120 km mà mất thời gian lâu hơn (4 h > 2 h) nghĩa là xe B chạy chậm hơn.", "Taking more time (4 h vs 2 h) for the same 120 km means car B is slower.")], // lỗi: nhầm đi lâu hơn với chạy nhanh hơn
      "Xe A có v = 120 : 2 = 60 km/h (đường dốc hơn), nhanh gấp đôi xe B có v = 120 : 4 = 30 km/h.",
      "Car A moves at 60 km/h (steeper slope), twice as fast as car B at 30 km/h.",
      FIG["p7-speed-graph-de2"]),
    q("p7-road-safety-de1", "real-world", "p7-road-safety", "p7-braking", "Xe máy chạy 36 km/h (10 m/s). Từ lúc thấy vật cản đến khi đạp phanh mất 1,2 s. Xe đã đi thêm bao nhiêu mét?", "A motorbike travels at 36 km/h (10 m/s). The rider takes 1.2 s to react before braking. How far does the bike travel during reaction time?",
      [
        o("43,2 m", "43.2 m", "Không nhân km/h với giây; phải dùng 10 m/s × 1,2 s = 12 m.", "Never multiply km/h by seconds; use 10 m/s × 1.2 s = 12 m."), // lỗi: lấy 36 km/h nhân trực tiếp với 1,2 s
        o("12 m", "12 m", "Trong thời gian phản ứng 1,2 s xe vẫn đi đều 10 m/s nên quãng đường là s = 10 × 1,2 = 12 m.", "During 1.2 s reaction time at 10 m/s, the bike travels s = 10 × 1.2 = 12 m.", true),
        o("8,3 m", "8.3 m", "Quãng đường bằng tốc độ nhân thời gian (s = v × t = 10 × 1,2 = 12 m), không chia.", "Distance equals speed times time (s = v × t = 10 × 1.2 = 12 m), not division."), // lỗi: chia 10 : 1,2 thay vì nhân
        o("0 m vì người lái đã thấy vật cản", "0 m since the rider saw the obstacle", "Não và tay chân cần thời gian phản ứng 1,2 s trước khi phanh ăn, lúc đó xe đã đi thêm 12 m.", "Reaction takes 1.2 s before brakes engage, during which the bike moves 12 m.")], // lỗi: quên xe vẫn chạy trong thời gian phản ứng
      "Quãng đường đi trong thời gian phản ứng: s = v × t = 10 × 1,2 = 12 m.",
      "Reaction distance: s = v × t = 10 × 1.2 = 12 m."),
    q("p7-road-safety-de2", "find-error", "p7-road-safety", "p7-braking", "Khi trời mưa đường trơn, tài xế vẫn giữ nguyên tốc độ và khoảng cách với xe trước như lúc trời nắng khô. Cách lái xe này sai ở đâu?", "On a wet, slippery road in rain, a driver keeps the same speed and following distance as on a dry sunny day. What is wrong?",
      [
        o("Đường trơn làm xe chạy chậm lại ngay khi đạp phanh", "Wet roads stop the car instantly", "Đường trơn làm giảm lực ma sát giữa lốp và mặt đường nên xe trượt dài hơn, khó dừng hơn.", "Wet roads reduce tire friction, making the car slide further and take longer to stop."), // lỗi: hiểu ngược tác dụng của đường trơn
        o("Trời mưa chỉ cần bật đèn là giữ nguyên khoảng cách được", "Turning on headlights allows keeping the same gap", "Bật đèn giúp dễ thấy hơn nhưng không giảm quãng đường trượt trên mặt đường trơn.", "Headlights aid visibility but do not shorten braking distance on slippery pavement."), // lỗi: chỉ chú ý tầm nhìn, bỏ qua quãng đường phanh
        o("Tài xế lái đúng vì luật chỉ tính theo tốc độ", "Driver is right; rules depend only on speed", "Luật giao thông yêu cầu giảm tốc độ và tăng khoảng cách an toàn khi trời mưa, sương mù, đường trơn.", "Safety rules require slowing down and increasing following distance in rain or slippery conditions."), // lỗi: quên điều kiện mặt đường và thời tiết
        o("Đường trơn tăng quãng đường phanh, cần tăng khoảng cách", "Wet roads lengthen braking distance, needing a wider gap", "Mặt đường ướt giảm ma sát nên quãng đường phanh dài hơn nhiều; cần giảm tốc và giữ khoảng cách xa hơn.", "Wet pavement lowers friction and lengthens braking distance, so drivers must slow down and leave more space.", true)],
      "Trời mưa đường trơn làm giảm ma sát, tăng quãng đường phanh, nên phải giảm tốc độ và tăng khoảng cách an toàn.",
      "Wet roads reduce friction and increase braking distance, requiring lower speed and greater following distance."),
    q("p7-force-friction-de1", "real-world", "p7-force-friction", "p7-friction", "Khi di chuyển tủ lạnh nặng trên sàn nhà, người thợ đặt thêm đế có bánh xe bên dưới thay vì đẩy trượt trực tiếp. Cách này giúp đẩy nhẹ hơn vì sao?", "When moving a heavy fridge across the floor, workers put wheeled rollers underneath instead of sliding it directly. Why is it easier to push?",
      [
        o("Đổi ma sát trượt thành ma sát lăn nhỏ hơn nhiều", "Replaces sliding friction with much smaller rolling friction", "Cùng một trọng lượng tủ, lực ma sát lăn nhỏ hơn rất nhiều so với lực ma sát trượt nên đẩy nhẹ hơn hẳn.", "For the same weight, rolling friction is much smaller than sliding friction, making pushing far easier.", true),
        o("Bánh xe làm giảm khối lượng của tủ lạnh", "Wheels reduce the fridge's mass", "Khối lượng tủ lạnh không đổi (thậm chí thêm khối lượng bánh xe); đẩy nhẹ hơn là do giảm lực ma sát.", "The fridge's mass does not decrease; pushing is easier because rolling friction is smaller."), // lỗi: tưởng dùng bánh xe làm vật nhẹ đi
        o("Bánh xe loại bỏ hoàn toàn mọi lực ma sát", "Wheels remove all friction completely", "Vẫn còn lực ma sát lăn giữa bánh xe và sàn nhà, chỉ là nhỏ hơn rất nhiều so với ma sát trượt.", "Rolling friction still exists between wheels and floor; it is simply much smaller than sliding friction."), // lỗi: tưởng ma sát lăn bằng 0
        o("Bánh xe tăng lực ma sát nghỉ để tủ tự chạy", "Wheels increase static friction so it moves itself", "Lực ma sát nghỉ cản trở vật bắt đầu chuyển động; bánh xe giúp thay ma sát trượt bằng ma sát lăn nhỏ hơn.", "Static friction resists starting motion; wheels help by substituting low rolling friction for sliding friction.")], // lỗi: hiểu ngược vai trò ma sát nghỉ
      "Lắp bánh xe giúp thay lực ma sát trượt lớn bằng lực ma sát lăn nhỏ hơn nhiều nên di chuyển tủ nhẹ hơn.",
      "Wheels replace large sliding friction with much smaller rolling friction, making the fridge easier to move."),
    q("p7-force-friction-de2", "find-error", "p7-force-friction", "p7-friction", "Thấy lốp xe có rãnh tăng ma sát, Bình nói mọi lực ma sát đều có hại và nên làm đường thật trơn. Bình sai ở đâu?", "Seeing deep treads on tires and sneakers that increase friction, Binh says all friction is harmful and roads should be perfectly smooth. What is wrong?",
      [
        o("Đường càng trơn xe càng dễ thắng gấp an toàn", "Smoother roads help vehicles brake safely", "Đường trơn làm giảm ma sát nên xe bị trượt dài, rất nguy hiểm khi phanh hoặc vào cua.", "Smooth roads cut friction, causing vehicles to skid dangerously when braking or turning."), // lỗi: hiểu ngược vai trò ma sát khi phanh
        o("Rãnh trên giày chỉ để trang trí cho đẹp", "Shoe treads are only for decoration", "Rãnh sâu dưới đế giày làm tăng độ nhám và tăng lực ma sát giúp chân bám chắc mặt đường, không bị trượt ngã.", "Deep sole treads increase roughness and friction so shoes grip the ground instead of slipping."), // lỗi: bỏ qua công dụng tăng ma sát của rãnh giày
        o("Ma sát có cả mặt có ích giúp đi lại và phanh xe", "Friction is also useful for walking and braking", "Không có ma sát nghỉ và ma sát bám đường, người không thể bước đi, xe không thể tiến tới hay dừng lại an toàn.", "Without useful friction, people could not walk and vehicles could neither accelerate nor brake safely.", true),
        o("Bình nói đúng vì ma sát luôn làm mòn lốp và tốn sức", "Binh is right; friction always wears tires and wastes effort", "Ma sát có mặt có hại (làm mòn trục, cản chuyển động) nhưng cũng rất có ích (giúp bước đi, cầm nắm, phanh xe).", "Friction causes wear, yet it is essential for walking, gripping objects, and braking safely.")], // lỗi: chỉ nhìn mặt có hại của ma sát
      "Lực ma sát có thể có hại (gây mài mòn, cản trở) nhưng cũng rất có ích (giúp đi bộ, bám đường, phanh xe an toàn).",
      "Friction can be harmful (wear) but is also vital (walking, road grip, and safe braking)."),
    q("p7-te-expr-de1", "explain", "p7-te-expr", "p7-trip-expression", "Bạn Hoà đạp xe x km/h trong 20 phút rồi chạy bộ 8 km/h trong 15 phút (giả sử). Biểu thức nào là tổng quãng đường (km)?", "Hoa cycles at x km/h for 20 minutes, then jogs at 8 km/h for 15 minutes (assumed). Which expression is the total distance in km?",
      [
        o("x · 1/3 + 2", "x · 1/3 + 2", "Đúng: 20 phút = 1/3 giờ nên chặng 1 là x · 1/3 km; chặng 2 là 8 · 1/4 = 2 km.", "Right: 20 minutes = 1/3 hour, so leg 1 is x · 1/3 km; leg 2 is 8 · 1/4 = 2 km.", true),
        o("20x + 120", "20x + 120", "Nhân thẳng với số phút: phải đổi phút ra giờ trước vì tốc độ tính theo km/h.", "This multiplies by minutes; convert minutes to hours first because speed is in km/h.", false),
        o("(x + 8) · 35", "(x + 8) · 35", "Cộng hai tốc độ rồi nhân tổng thời gian chỉ đúng khi hai chặng có cùng tốc độ, và vẫn chưa đổi phút ra giờ.", "Adding the speeds and multiplying by total time is wrong for different speeds, and minutes are still not converted.", false),
        o("x + 8", "x + 8", "Đây là tổng hai tốc độ, không phải quãng đường.", "This is the sum of two speeds, not a distance.", false)],
      "Quãng đường mỗi chặng = tốc độ × thời gian tính bằng giờ; đổi 20 phút = 1/3 h và 15 phút = 1/4 h rồi cộng hai chặng.",
      "Each leg's distance = speed × time in hours; convert 20 min = 1/3 h and 15 min = 1/4 h, then add the legs."),
    q("p7-te-expr-de2", "find-error", "p7-te-expr", "p7-trip-expression", "Hai chặng đi xe máy với cùng tốc độ y km/h, chặng đầu 0,4 h, chặng sau 0,6 h. Nga thu gọn tổng quãng đường thành 0,24y. Nga sai ở đâu?", "Two motorbike legs at the same speed y km/h take 0.4 h and 0.6 h. Nga simplifies the total distance to 0.24y. What is wrong?",
      [
        o("Phải viết riêng từng chặng, không thu gọn được", "Each leg must stay separate; it cannot be simplified", "Hai hạng tử 0,4y và 0,6y đồng dạng nên thu gọn được.", "0.4y and 0.6y are like terms, so they can be combined.", false),
        o("Nhân hai hệ số thay vì cộng: 0,4y + 0,6y = y", "She multiplied the coefficients instead of adding: 0.4y + 0.6y = y", "Đúng: cộng hạng tử đồng dạng thì cộng hệ số, 0,4 + 0,6 = 1, nên tổng là y km.", "Right: adding like terms adds the coefficients, 0.4 + 0.6 = 1, so the total is y km.", true),
        o("Phải đổi 0,4 h và 0,6 h ra phút trước", "0.4 h and 0.6 h must first be turned into minutes", "Tốc độ tính theo km/h nên để thời gian theo giờ là đúng.", "Speed is in km/h, so time in hours is already right.", false),
        o("Tổng quãng đường phải là y + 1", "The total must be y + 1", "Cộng thêm 1 là cộng thời gian vào quãng đường, sai đơn vị.", "Adding 1 mixes time into distance, which mixes units.", false)],
      "Hai chặng cùng tốc độ y cho hai hạng tử đồng dạng 0,4y và 0,6y; cộng hệ số được 1 · y = y km.",
      "Two legs at the same speed y give like terms 0.4y and 0.6y; adding coefficients gives 1 · y = y km."),
    q("p7-te-value-de1", "compute", "p7-te-value", "p7-trip-expression", "Quãng đường một chuyến đi là s = 0,5v + 3 (km), v là tốc độ xe đạp (km/h). Tính s khi v = 14 (giả sử).", "A trip's distance is s = 0.5v + 3 (km), where v is the cycling speed (km/h). Find s when v = 14 (assumed).",
      [
        o("17 km", "17 km", "Đây là 14 + 3: quên nhân 0,5 với v.", "This is 14 + 3: the 0.5 multiplying v was forgotten.", false),
        o("8,5 km", "8.5 km", "Đây là 0,5 · (14 + 3): nhân 0,5 cả số 3, sai thứ tự phép tính.", "This is 0.5 · (14 + 3): the 3 was halved too, which is the wrong order.", false),
        o("10 km", "10 km", "Đúng: 0,5 · 14 + 3 = 7 + 3 = 10 km.", "Right: 0.5 · 14 + 3 = 7 + 3 = 10 km.", true),
        o("7 km", "7 km", "Đây mới là chặng đạp xe; còn phải cộng 3 km chặng sau.", "That is only the cycling leg; the other 3 km still has to be added.", false)],
      "Thay v = 14 vào biểu thức, nhân trước cộng sau: 0,5 · 14 = 7, rồi 7 + 3 = 10 km.",
      "Put v = 14 into the expression, multiply before adding: 0.5 · 14 = 7, then 7 + 3 = 10 km."),
    q("p7-te-value-de2", "real-world", "p7-te-value", "p7-trip-expression", "Từ nhà tới chỗ cắm trại, xe buýt chạy 30 km/h trong t giờ, rồi đi bộ thêm 2 km. Nếu t = 1,2 (giả sử), cả chuyến dài bao nhiêu km?", "From home to the campsite, a bus goes 30 km/h for t hours, then you walk another 2 km. If t = 1.2 (assumed), how long is the whole trip?",
      [
        o("32 km", "32 km", "Đây là 30 + 2: quên nhân 30 với t.", "This is 30 + 2: the 30 was not multiplied by t.", false),
        o("36 km", "36 km", "Đây mới là chặng xe buýt 30 · 1,2; còn 2 km đi bộ.", "That is only the bus leg 30 · 1.2; the 2 km walk is missing.", false),
        o("38,4 km", "38.4 km", "Đây là 30 · 1,2 + 2 · 1,2: nhân cả chặng đi bộ với t, nhưng chặng đi bộ đã cho sẵn 2 km.", "This is 30 · 1.2 + 2 · 1.2: the walk was multiplied by t, but it is already 2 km.", false),
        o("38 km", "38 km", "Đúng: s = 30t + 2 = 30 · 1,2 + 2 = 36 + 2 = 38 km.", "Right: s = 30t + 2 = 30 · 1.2 + 2 = 36 + 2 = 38 km.", true)],
      "Viết s = 30t + 2 rồi thay t = 1,2: 30 · 1,2 = 36, cộng 2 được 38 km.",
      "Write s = 30t + 2, then put t = 1.2: 30 · 1.2 = 36, plus 2 gives 38 km.")] },
    { id: "on-ly7-am", title: { vi: "Ôn tập · Âm thanh", en: "Review · Sound" }, goal: GOAL,
      reviews: ["p7-sound","p7-sound-reflection"],
      levels: [
        { key: "p7-sound-travel", title: { vi: "Sự truyền âm", en: "How sound travels" }, count: 2 },
        { key: "p7-sound-pitch", title: { vi: "Độ cao và độ to của âm", en: "Pitch and loudness" }, count: 2 },
        { key: "p7-echo", title: { vi: "Tiếng vang", en: "Echoes" }, count: 2 },
        { key: "p7-noise", title: { vi: "Chống ô nhiễm tiếng ồn", en: "Reducing noise" }, count: 2 },
        { key: "p7-nm-threshold", title: { vi: "So mức ồn với mốc so sánh 70 dB", en: "Comparing noise with a 70 dB comparison mark" }, count: 2 },
        { key: "p7-nm-graph", title: { vi: "Đọc biểu đồ tiếng ồn theo giờ", en: "Reading a noise-by-hour line graph" }, count: 2 },
        { key: "p7-tp-scale", title: { vi: "Đổi BPM ra phách mỗi giây, thang s và thang ms", en: "BPM to beats per second, the s and ms scales" }, count: 2 },
        { key: "p7-tp-independent", title: { vi: "Nhịp BPM và tần số Hz độc lập nhau", en: "Tempo (BPM) and frequency (Hz) are independent" }, count: 2 }],
      questions: [
    q("p7-sound-travel-de1", "real-world", "p7-sound-travel", "p7-sound", "Khi một bạn gõ nhẹ vào đầu bàn gỗ dài, bạn áp tai sát đầu bàn bên kia nghe tiếng gõ trước khi nghe tiếng truyền trong không khí. Vì sao?", "When a student taps one end of a long wooden table, a friend with an ear pressed to the other end hears it before the sound through air. Why?",
      [
        o("Âm truyền trong gỗ nhanh hơn trong không khí", "Sound travels faster in wood than in air", "Tốc độ truyền âm trong chất rắn (gỗ) lớn hơn rất nhiều so với trong chất khí (không khí).", "Sound travels much faster in solids (wood) than in gases (air).", true),
        o("Không khí không truyền được âm thanh", "Air cannot transmit sound", "Không khí vẫn truyền âm (khoảng 340 m/s), chỉ là chậm hơn so với chất rắn như gỗ.", "Air does transmit sound (about 340 m/s), just slower than solids like wood."), // lỗi: tưởng không khí không truyền âm
        o("Gỗ tự phát ra âm thanh to hơn không khí", "Wood makes a louder sound than air", "Nguyên nhân nghe sớm hơn là do tốc độ truyền âm trong chất rắn lớn hơn trong chất khí.", "Hearing it sooner is due to faster sound speed in solids than in gases."), // lỗi: nhầm độ to với tốc độ truyền âm
        o("Do tai đặt gần bàn nên quãng đường bằng 0", "Putting the ear on the table makes distance zero", "Âm vẫn đi suốt chiều dài mặt bàn gỗ giống khoảng cách trong không khí, chỉ khác tốc độ truyền.", "Sound covers the same table length in both media; only the travel speed differs.")], // lỗi: hiểu sai quãng đường truyền
      "Tốc độ truyền âm giảm dần theo thứ tự: chất rắn > chất lỏng > chất khí, nên âm truyền trong gỗ nhanh hơn không khí.",
      "Sound speed decreases from solids to liquids to gases, so sound travels faster in wood than in air."),
    q("p7-sound-travel-de2", "find-error", "p7-sound-travel", "p7-sound", "Trong phim khoa học viễn tưởng, hai phi hành gia ngoài không gian vũ trụ (chân không) bỏ bộ đàm và hét to để nói chuyện trực tiếp. Cảnh này sai ở đâu?", "In a sci-fi movie, two astronauts in outer space (vacuum) turn off radios and shout directly to talk. What is wrong?",
      [
        o("Âm truyền trong chân không nhanh quá nên không nghe kịp", "Sound travels too fast in vacuum to hear", "Chân không không có hạt vật chất dao động nên hoàn toàn không truyền được âm thanh.", "A vacuum has no vibrating particles, so sound cannot travel through it at all."), // lỗi: tưởng chân không truyền âm nhanh nhất
        o("Ngoài vũ trụ quá lạnh nên giọng nói bị đóng băng", "Space is too cold so voices freeze", "Lí do thật là sóng âm cần môi trường vật chất (rắn, lỏng, khí) để truyền đi, còn chân không thì không.", "Sound waves require a material medium (solid, liquid, or gas) and cannot propagate in vacuum."), // lỗi: giải thích cảm tính sai vật lí
        o("Âm thanh không truyền được trong chân không", "Sound cannot travel through a vacuum", "Sóng âm là dao động lan truyền trong môi trường vật chất; ngoài vũ trụ là chân không nên họ phải dùng bộ đàm sóng vô tuyến.", "Sound needs matter to vibrate; in the vacuum of space, astronauts must use radio waves.", true),
        o("Cảnh phim đúng vì hét đủ to vẫn nghe được", "Scene is right if they shout loud enough", "Dù phát ra âm to đến đâu cũng không thể truyền qua môi trường chân không.", "No matter how loud a sound is, it cannot travel through a vacuum.")], // lỗi: tưởng âm lớn vượt qua được chân không
      "Âm thanh chỉ truyền trong chất rắn, lỏng, khí và không truyền được trong chân không.",
      "Sound travels through solids, liquids, and gases, but cannot travel through a vacuum."),
    q("p7-sound-pitch-de1", "compute", "p7-sound-pitch", "p7-sound", "Dây đàn A dao động 600 lần trong 2 giây; dây đàn B dao động 500 lần trong 2 giây. Dây nào phát ra âm cao hơn và có tần số bao nhiêu?", "String A vibrates 600 times in 2 s; string B vibrates 500 times in 2 s. Which string sounds higher and what is its frequency?",
      [
        o("Dây A, tần số 600 Hz", "String A, frequency 600 Hz", "Tần số là số dao động trong 1 giây: f = 600 : 2 = 300 Hz, không phải 600 Hz.", "Frequency is vibrations per second: f = 600 ÷ 2 = 300 Hz, not 600 Hz."), // lỗi: quên chia số dao động cho thời gian 2 s
        o("Dây B, tần số 250 Hz", "String B, frequency 250 Hz", "Dây B có tần số 250 Hz nhỏ hơn dây A (300 Hz) nên dây B phát ra âm trầm hơn.", "String B's 250 Hz is lower than A's 300 Hz, so B produces a lower pitch."), // lỗi: chọn dây có tần số nhỏ hơn
        o("Dây A, tần số 1 200 Hz", "String A, frequency 1,200 Hz", "Tần số bằng số dao động chia thời gian (600 : 2 = 300 Hz), không nhân.", "Divide vibrations by time (600 ÷ 2 = 300 Hz), do not multiply."), // lỗi: nhân 600 × 2 thay vì chia
        o("Dây A, tần số 300 Hz", "String A, frequency 300 Hz", "Dây A có f = 600 : 2 = 300 Hz lớn hơn dây B (250 Hz), nên dây A phát âm cao (bổng) hơn.", "String A has f = 600 ÷ 2 = 300 Hz > 250 Hz for B, so string A has a higher pitch.", true)],
      "fA = 600 : 2 = 300 Hz; fB = 500 : 2 = 250 Hz. Tần số càng lớn âm càng cao nên dây A cao hơn.",
      "fA = 300 Hz and fB = 250 Hz; higher frequency gives higher pitch, so string A is higher."),
    q("p7-sound-pitch-de2", "find-error", "p7-sound-pitch", "p7-sound", "Khi gảy cùng một dây đàn guitar mạnh hơn trước, tiếng đàn nghe to hơn. Khoa nói gảy mạnh đã làm tần số dao động của dây tăng lên. Khoa sai ở đâu?", "Plucking the same guitar string harder makes the sound louder. Khoa says plucking harder increased the string's frequency. What is wrong?",
      [
        o("Gảy mạnh làm tần số giảm xuống", "Plucking harder lowers frequency", "Độ căng và chiều dài dây không đổi nên tần số (độ cao) giữ nguyên; chỉ biên độ dao động tăng lên.", "String tension and length stay constant, so frequency stays the same while amplitude increases."), // lỗi: tưởng gảy mạnh đổi tần số
        o("Gảy mạnh tăng biên độ, không đổi tần số", "Plucking harder raises amplitude, not frequency", "Độ to phụ thuộc biên độ dao động; gảy mạnh làm dây lệch xa hơn (biên độ lớn hơn) nên âm to hơn, còn độ cao giữ nguyên.", "Loudness depends on amplitude; plucking harder increases amplitude while pitch (frequency) remains unchanged.", true),
        o("Gảy mạnh làm tốc độ truyền âm trong không khí tăng", "Plucking harder increases sound speed in air", "Tốc độ truyền âm phụ thuộc môi trường (không khí khoảng 340 m/s), không phụ thuộc lực gảy đàn.", "Sound speed depends on the medium (~340 m/s in air), not how hard you pluck."), // lỗi: nhầm độ to với tốc độ truyền âm
        o("Khoa nói đúng vì âm to luôn có tần số cao hơn", "Khoa is right; louder sounds always have higher frequency", "Độ to do biên độ quyết định, còn độ cao (bổng – trầm) mới do tần số quyết định.", "Loudness is set by amplitude, whereas pitch is set by frequency.")], // lỗi: đồng nhất độ to và độ cao
      "Gảy mạnh làm tăng biên độ dao động nên âm to hơn; tần số (độ cao) của dây đàn không đổi.",
      "Plucking harder increases amplitude (louder sound), while the string's frequency stays constant."),
    q("p7-echo-de1", "real-world", "p7-echo", "p7-sound-reflection", "Tàu phát siêu âm xuống đáy biển và nhận tiếng vang sau 0,4 s. Biết tốc độ âm trong nước là 1 500 m/s. Đáy biển sâu bao nhiêu?", "A survey ship sends ultrasound straight down to the seabed and receives the echo after 0.4 s. Sound speed in water is 1,500 m/s. How deep is the seabed?",
      [
        o("600 m", "600 m", "1 500 × 0,4 = 600 m là tổng quãng đường âm đi xuống và dội ngược lên; độ sâu chỉ bằng một nửa là 300 m.", "1,500 × 0.4 = 600 m is the round-trip distance; the depth is half that: 300 m."), // lỗi: quên chia đôi quãng đường đi và về
        o("1 200 m", "1,200 m", "Phải chia 2 cho quãng đường đi – về, không nhân 2: độ sâu là 600 : 2 = 300 m.", "Divide the round-trip distance by 2 rather than multiplying: 600 ÷ 2 = 300 m."), // lỗi: nhân đôi thay vì chia đôi
        o("300 m", "300 m", "Tổng quãng đường đi và về là 1 500 × 0,4 = 600 m, nên độ sâu đáy biển là 600 : 2 = 300 m.", "Round-trip distance is 1,500 × 0.4 = 600 m, so seabed depth is 600 ÷ 2 = 300 m.", true),
        o("68 m", "68 m", "Âm truyền trong nước biển có tốc độ 1 500 m/s, không dùng tốc độ 340 m/s của không khí.", "Sound travels in seawater at 1,500 m/s, not the 340 m/s speed in air.")], // lỗi: dùng nhầm tốc độ âm trong không khí 340 m/s
      "Độ sâu đáy biển là h = (v × t) : 2 = (1 500 × 0,4) : 2 = 300 m.",
      "Seabed depth h = (v × t) ÷ 2 = (1,500 × 0.4) ÷ 2 = 300 m."),
    q("p7-echo-de2", "find-error", "p7-echo", "p7-sound-reflection", "Đứng cách vách đá 10 m trong không khí (v = 340 m/s), Nam hét to và tin mình sẽ nghe tiếng vang tách biệt. Nam sai ở đâu?", "Standing 10 m from a cliff in air (v = 340 m/s), Nam shouts and expects a distinct echo. What is wrong?",
      [
        o("Âm phản xạ về quá sớm, dưới 1/15 s", "Echo returns too soon, under 1/15 s", "Thời gian đi – về là 20 : 340 ≈ 0,059 s < 1/15 s (≈ 0,067 s); cần đứng cách vách ít nhất khoảng 11,3 m mới nghe tiếng vang.", "Round-trip time is 20 ÷ 340 ≈ 0.059 s < 1/15 s (≈ 0.067 s); a distinct echo needs at least ~11.3 m.", true),
        o("Vách đá hấp thụ hoàn toàn âm thanh", "The cliff absorbs all sound", "Vách đá cứng, phẳng phản xạ âm rất tốt; không nghe tiếng vang chỉ vì âm dội lại quá nhanh.", "A hard cliff reflects sound well; no echo is heard only because it returns too quickly."), // lỗi: nhầm vật phản xạ âm tốt với vật hấp thụ âm
        o("Phải đứng gần vách đá hơn nữa mới có tiếng vang", "Must stand even closer to hear an echo", "Đứng càng gần âm dội lại càng sớm; phải đứng xa hơn (từ 11,3 m trở lên) để âm phản xạ chậm ít nhất 1/15 s.", "Standing closer shortens return time; stand at least 11.3 m away for a 1/15 s delay."), // lỗi: hiểu ngược điều kiện khoảng cách
        o("Nam nói đúng vì có vách đá là có tiếng vang", "Nam is right since any cliff makes an echo", "Chỉ nghe thấy tiếng vang khi âm phản xạ đến tai chậm hơn âm trực tiếp ít nhất 1/15 giây.", "A distinct echo requires the reflected sound to arrive at least 1/15 s after the direct sound.")], // lỗi: quên điều kiện thời gian tách biệt ≥ 1/15 s
      "Muốn nghe tiếng vang, khoảng cách tối thiểu trong không khí là (340 × 1/15) : 2 ≈ 11,3 m; 10 m quá gần.",
      "A distinct echo in air requires at least (340 × 1/15) ÷ 2 ≈ 11.3 m; 10 m is too close."),
    q("p7-noise-de1", "real-world", "p7-noise", "p7-sound-reflection", "Trường học nằm sát quốc lộ ồn ào. Biện pháp nào giúp giảm tiếng ồn truyền vào lớp học hiệu quả nhất?", "A school sits right beside a noisy highway. Which measure best reduces noise entering the classrooms?",
      [
        o("Ốp toàn bộ tường lớp bằng gạch men bóng", "Cover classroom walls with glossy ceramic tiles", "Gạch men nhẵn, cứng phản xạ âm rất mạnh nên làm phòng học càng vang và ồn hơn.", "Smooth, hard ceramic tiles reflect sound strongly, making the room even noisier and more echoey."), // lỗi: chọn vật liệu phản xạ âm mạnh
        o("Trồng hàng cây xanh và lắp cửa kính hai lớp", "Plant trees and install double-glazed windows", "Hàng cây xanh tán lá dày làm phân tán, hấp thụ âm; cửa kính hai lớp ngăn âm truyền thẳng vào phòng.", "Dense trees scatter and absorb sound, and double-glazed windows block sound from entering.", true),
        o("Mở toang hết cửa sổ cho âm bay ra ngoài", "Open all windows wide so sound escapes", "Mở cửa sổ đối diện quốc lộ khiến tiếng xe cộ truyền trực tiếp vào lớp lớn hơn.", "Opening windows facing the highway lets traffic noise enter directly."), // lỗi: để tiếng ồn ngoài đường lọt thẳng vào lớp
        o("Treo thêm nhiều tấm kim loại phẳng trên tường", "Hang flat metal sheets on the walls", "Kim loại phẳng, cứng phản xạ âm tốt, không giúp hấp thụ tiếng ồn.", "Flat, hard metal reflects sound well and does not absorb noise.")], // lỗi: dùng vật liệu cứng, phẳng phản xạ âm
      "Trồng cây xanh kết hợp cửa kính cách âm giúp hấp thụ và ngăn tiếng ồn từ đường phố truyền vào lớp.",
      "Planting trees and installing double-glazed windows absorb and block street noise."),
    q("p7-noise-de2", "what-if", "p7-noise", "p7-sound-reflection", "Trong phòng thu âm hoặc rạp chiếu phim, tường thường được phủ mút xốp sần sùi và rèm vải dày thay vì để tường bê tông nhẵn. Vì sao?", "Recording studios and cinemas line walls with rough foam and heavy curtains instead of bare smooth concrete. Why?",
      [
        o("Để âm thanh dội lại mạnh hơn gấp đôi", "To make sound bounce back twice as hard", "Mút xốp và vải dày hấp thụ âm tốt để giảm phản xạ, giúp âm thanh trong trẻo không bị vang dội.", "Foam and heavy curtains absorb sound to cut reflections and prevent annoying echoes."), // lỗi: nhầm vật liệu hấp thụ với vật liệu phản xạ
        o("Để tăng tốc độ truyền âm trong phòng", "To speed up sound inside the room", "Tốc độ truyền âm trong không khí phòng vẫn khoảng 340 m/s, không phụ thuộc lớp phủ tường.", "Sound speed in room air stays around 340 m/s regardless of wall coverings."), // lỗi: nhầm vật liệu tường với tốc độ truyền âm
        o("Để âm thanh biến thành ánh sáng", "To turn sound into light", "Vật liệu mềm, xốp, gồ ghề chỉ hấp thụ năng lượng âm thanh (giảm phản xạ), không biến thành ánh sáng.", "Soft, porous, rough surfaces absorb sound energy to reduce echoes; they do not make light."), // lỗi: hiểu sai cơ chế hấp thụ âm
        o("Vật mềm, xốp hấp thụ âm tốt, giảm vang", "Soft, porous materials absorb sound, cutting echo", "Bề mặt mềm, xốp, sần sùi phản xạ âm kém và hấp thụ âm tốt nên hạn chế tiếng vang lẫn vào âm gốc.", "Soft, porous, rough surfaces reflect little and absorb sound well, preventing echoes from muddying audio.", true)],
      "Mút xốp và rèm vải dày là vật liệu mềm, xốp, hấp thụ âm tốt giúp giảm tiếng vang trong phòng.",
      "Foam and thick curtains are soft, porous sound absorbers that reduce room echo."),
    q("p7-nm-threshold-de1", "real-world", "p7-nm-threshold", "p7-noise-map", "Nhóm đo ở bãi gửi xe lúc 6h30: 58 dB, 7h00: 74 dB, 7h30: 71 dB, 8h00: 55 dB (giả sử). Lấy 70 dB làm mốc để so sánh. Có mấy lần đo cao hơn mốc 70 dB?", "At the bike park the group measures 6:30: 58 dB, 7:00: 74 dB, 7:30: 71 dB, 8:00: 55 dB (assumed). Using 70 dB as a comparison mark, how many readings are above it?",
      [
        o("2 mốc", "2 readings", "Đúng: chỉ 74 dB và 71 dB lớn hơn 70 dB.", "Right: only 74 dB and 71 dB are above 70 dB.", true),
        o("1 mốc", "1 reading", "71 dB cũng lớn hơn 70 dB, dù chỉ hơn 1 dB.", "71 dB is also above 70 dB, even if only by 1 dB.", false),
        o("4 mốc", "4 readings", "58 dB và 55 dB nhỏ hơn 70 dB, không cao hơn mốc.", "58 dB and 55 dB are below 70 dB, so they do not count.", false),
        o("3 mốc", "3 readings", "Chỉ hai mốc lớn hơn 70; đếm thêm một mốc thấp hơn 70 là sai.", "Only two readings are above 70; adding a lower one is wrong.", false)],
      "So từng số đo với 70 dB: 74 và 71 lớn hơn, 58 và 55 nhỏ hơn, nên có 2 lần đo cao hơn mốc 70 dB.",
      "Compare each reading with 70 dB: 74 and 71 are above, 58 and 55 are below, so 2 readings are above the 70 dB mark."),
    q("p7-nm-threshold-de2", "find-error", "p7-nm-threshold", "p7-noise-map", "Phòng nhạc đo 66 dB, phòng tin học đo 42 dB (giả sử). Hà nói: \"66 dB chưa tới 70 dB nên đặt góc đọc sách ở phòng nhạc cũng tốt như phòng tin học.\" Hà sai ở đâu?", "The music room measures 66 dB and the computer room 42 dB (assumed). Ha says: \"66 dB is under 70 dB, so a reading corner is just as good in the music room as in the computer room.\" What is wrong?",
      [
        o("Phải đo bằng thước mới biết phòng nào yên tĩnh", "Quietness must be measured with a ruler", "Độ to của âm đo bằng dB, không đo bằng thước.", "Loudness is measured in dB, not with a ruler.", false),
        o("70 dB chỉ là mốc so sánh; chọn chỗ đọc phải so các phòng", "70 dB is only a comparison mark; compare the rooms to choose", "Đúng: 70 dB không phải ranh giới an toàn, vì tác hại với tai phụ thuộc cả mức âm và thời gian nghe. Góc đọc sách cần chỗ yên nhất: 42 dB yên hơn 66 dB nhiều.", "Right: 70 dB is not a safety line, because harm depends on both sound level and listening time. A reading corner needs the quietest spot: 42 dB is much quieter than 66 dB.", true),
        o("66 dB thực ra lớn hơn 70 dB", "66 dB is actually above 70 dB", "66 nhỏ hơn 70, phần so sánh này Hà đúng.", "66 is below 70; that part Ha got right.", false),
        o("Phòng tin học có máy tính nên luôn ồn hơn", "A computer room is always louder", "Số đo cho thấy phòng tin học chỉ 42 dB; phải tin số đo.", "The reading shows only 42 dB there; trust the measurement.", false)],
      "Mốc 70 dB chỉ để so sánh; tác hại với tai phụ thuộc cả mức âm và thời gian nghe. Chọn chỗ đọc sách thì so các chỗ với nhau (cùng giờ đo) và chọn chỗ có dB thấp nhất.",
      "The 70 dB mark is only for comparison; harm depends on both sound level and listening time. To pick a reading spot, compare places (at the same hours) and choose the lowest dB."),
    q("p7-nm-graph-de1", "compute", "p7-nm-graph", "p7-noise-map", "Biểu đồ đoạn thẳng ở cổng trường: 6h: 52 dB, 7h: 78 dB, 8h: 60 dB (giả sử). Từ 7h đến 8h, mức ồn giảm bao nhiêu dB?", "A line graph at the school gate: 6:00: 52 dB, 7:00: 78 dB, 8:00: 60 dB (assumed). From 7:00 to 8:00, by how many dB does the noise fall?",
      [
        o("26 dB", "26 dB", "26 = 78 − 52 là mức tăng từ 6h đến 7h, không phải mức giảm sau đó.", "26 = 78 − 52 is the rise from 6:00 to 7:00, not the fall after it.", false),
        o("8 dB", "8 dB", "8 = 60 − 52 so 8h với 6h, không phải với 7h.", "8 = 60 − 52 compares 8:00 with 6:00, not with 7:00.", false),
        o("18 dB", "18 dB", "Đúng: 78 − 60 = 18 dB.", "Right: 78 − 60 = 18 dB.", true),
        o("138 dB", "138 dB", "138 = 78 + 60: cộng hai số đo thay vì lấy hiệu.", "138 = 78 + 60 adds the readings instead of subtracting.", false)],
      "Mức giảm giữa hai mốc là hiệu hai số đo: 78 − 60 = 18 dB.",
      "The fall between two readings is their difference: 78 − 60 = 18 dB."),
    q("p7-nm-graph-de2", "explain", "p7-nm-graph", "p7-noise-map", "Hai đường trên một biểu đồ đoạn thẳng: đường Sân trường luôn nằm trên đường Thư viện ở mọi mốc giờ. Điều đó cho biết gì?", "Two lines on one line graph: the Schoolyard line is above the Library line at every hour. What does that tell you?",
      [
        o("Thư viện có nhiều người hơn sân trường", "The library has more people than the yard", "Biểu đồ chỉ cho mức dB, không cho số người.", "The graph shows dB, not how many people.", false),
        o("Hai nơi ồn như nhau vì đường nào cũng đi lên đi xuống", "Both are equally loud because both lines go up and down", "Hình dạng giống nhau không có nghĩa mức ồn bằng nhau; phải xem đường nào cao hơn.", "Similar shapes do not mean equal loudness; look at which line is higher.", false),
        o("Sân trường mỗi lúc đều cách thư viện đúng 70 dB", "The yard is always exactly 70 dB above the library", "Khoảng cách giữa hai đường thay đổi theo giờ, không cố định 70 dB.", "The gap between the lines changes by hour; it is not a fixed 70 dB.", false),
        o("Ở mọi mốc đo, sân trường ồn hơn thư viện", "At every reading, the yard is louder than the library", "Đúng: đường cao hơn ở cùng mốc giờ nghĩa là số dB lớn hơn lúc đó.", "Right: a higher line at the same hour means a larger dB reading then.", true)],
      "Trên biểu đồ đoạn thẳng, so hai nơi ở cùng một mốc: điểm nào cao hơn thì số đo lớn hơn.",
      "On a line graph, compare two places at the same hour: the higher point has the larger reading."),
    q("p7-tp-scale-de1", "compute", "p7-tp-scale", "p7-tempo-pitch", "Tay trống giữ nhịp đều 150 BPM (giả sử). Trung bình mỗi giây có bao nhiêu phách?", "The drummer keeps a steady 150 BPM (assumed). On average, how many beats are there each second?",
      [
        o("2,5 phách", "2.5 beats", "Đúng: 150 : 60 = 2,5 phách mỗi giây.", "Right: 150 ÷ 60 = 2.5 beats per second.", true),
        o("150 phách", "150 beats", "150 là số phách trong 1 phút, chưa chia cho 60.", "150 is the beats in one minute; it was not divided by 60.", false),
        o("25 phách", "25 beats", "Chia nhầm cho 6; 1 phút có 60 giây.", "Divided by 6 by mistake; a minute has 60 seconds.", false),
        o("0,4 phách", "0.4 beats", "0,4 = 60 : 150 là số giây giữa hai phách, không phải số phách mỗi giây.", "0.4 = 60 ÷ 150 is the seconds between two beats, not beats per second.", false)],
      "BPM là số phách mỗi phút; chia cho 60 được số phách mỗi giây: 150 : 60 = 2,5 phách.",
      "BPM counts beats per minute; divide by 60 for beats per second: 150 ÷ 60 = 2.5 beats."),
    q("p7-tp-scale-de2", "explain", "p7-tp-scale", "p7-tempo-pitch", "Vì sao sóng của nốt 400 Hz phải vẽ trên thang mili-giây (ms), còn nhịp trống 120 BPM vẽ trên thang giây (s)?", "Why must the wave of a 400 Hz note be drawn on a millisecond (ms) scale, while a 120 BPM drum beat is drawn on a seconds (s) scale?",
      [
        o("Vì sóng âm truyền nhanh hơn tiếng trống", "Because the sound wave travels faster than the drum", "Tốc độ truyền âm không quyết định thang thời gian của đồ thị.", "How fast sound travels does not set the time scale of the graph.", false),
        o("Vì 400 lớn hơn 120 nên phải dùng đơn vị nhỏ hơn", "Because 400 is bigger than 120, so a smaller unit is needed", "Không so được 400 với 120: một số là dao động mỗi giây, một số là phách mỗi phút.", "400 and 120 cannot be compared: one is vibrations per second, the other beats per minute.", false),
        o("Vì sóng lặp 400 lần mỗi giây, còn nhịp chỉ 2 phách mỗi giây", "The wave repeats 400 times a second; the beat only twice", "Đúng: mỗi dao động chỉ dài 1 000 : 400 = 2,5 ms, phải phóng to sang thang ms mới thấy từng chu kì.", "Right: each vibration lasts only 1,000 ÷ 400 = 2.5 ms, so you must zoom in to a ms scale to see each cycle.", true),
        o("Vì thang giây không ghi được đơn vị Hz", "Because a seconds scale cannot show the unit Hz", "Hz chính là số dao động mỗi giây; vấn đề là sóng quá dày trên thang giây.", "Hz is exactly vibrations per second; the problem is the wave is too dense on a seconds scale.", false)],
      "Sóng âm nghe được lặp hàng trăm lần mỗi giây nên cần thang ms; nhịp chỉ vài phách mỗi giây nên thang giây là đủ.",
      "Audible waves repeat hundreds of times a second, so they need a ms scale; beats come only a few times a second, so a seconds scale is enough."),
    q("p7-tp-independent-de1", "what-if", "p7-tp-independent", "p7-tempo-pitch", "Em giữ nguyên phím đàn 262 Hz nhưng tăng máy đếm nhịp từ 60 BPM lên 90 BPM. Điều gì thay đổi?", "You keep the same 262 Hz key but raise the metronome from 60 BPM to 90 BPM. What changes?",
      [
        o("Nốt nghe bổng hơn vì nhịp nhanh hơn", "The note sounds higher because the tempo is faster", "Độ cao do tần số quyết định; phím vẫn là 262 Hz.", "Pitch is set by frequency; the key is still 262 Hz.", false),
        o("Tiếng gõ dày hơn, độ cao của nốt giữ nguyên", "The taps come closer together; the pitch stays the same", "Đúng: 90 BPM là 1,5 phách mỗi giây thay vì 1 phách; tần số vẫn 262 Hz nên độ cao không đổi.", "Right: 90 BPM is 1.5 beats per second instead of 1; the frequency is still 262 Hz, so the pitch does not change.", true),
        o("Nốt nghe trầm hơn vì mỗi phách ngắn lại", "The note sounds lower because each beat is shorter", "Phách ngắn lại chỉ đổi nhịp, không làm giảm 262 Hz.", "Shorter beats only change the tempo; they do not lower the 262 Hz.", false),
        o("Không có gì thay đổi cả", "Nothing changes at all", "Nhịp đã đổi: từ 1 phách mỗi giây thành 1,5 phách mỗi giây.", "The tempo did change: from 1 beat per second to 1.5 beats per second.", false)],
      "Đổi BPM chỉ đổi số phách mỗi giây; độ cao phụ thuộc tần số Hz của phím, mà phím vẫn 262 Hz.",
      "Changing BPM only changes the beats per second; pitch depends on the key's frequency in Hz, which is still 262 Hz."),
    q("p7-tp-independent-de2", "find-error", "p7-tp-independent", "p7-tempo-pitch", "Nam so bản nhạc 1 (70 BPM, nốt 330 Hz) với bản nhạc 2 (140 BPM, nốt 660 Hz) rồi nói: \"Nhịp nhanh gấp đôi nên nốt cao gấp đôi.\" Nam sai ở đâu?", "Nam compares piece 1 (70 BPM, a 330 Hz note) with piece 2 (140 BPM, a 660 Hz note) and says: \"The tempo doubled, so the note is twice as high.\" What is wrong?",
      [
        o("Nam tính sai vì 140 không gấp đôi 70", "Nam got the sum wrong: 140 is not twice 70", "140 = 2 × 70; phép tính của Nam đúng.", "140 = 2 × 70; Nam's sum is right.", false),
        o("Nốt 660 Hz quá cao nên tai người không nghe được", "A 660 Hz note is too high for people to hear", "Tai người nghe khoảng 20 Hz đến 20 000 Hz; 660 Hz nghe rõ.", "People hear about 20 Hz to 20,000 Hz; 660 Hz is easy to hear.", false),
        o("Nốt 660 Hz phải trầm hơn nốt 330 Hz", "A 660 Hz note must be lower than a 330 Hz note", "Tần số lớn hơn thì âm cao hơn; 660 Hz cao hơn 330 Hz.", "A higher frequency gives a higher note; 660 Hz is higher than 330 Hz.", false),
        o("Nam đổi cùng lúc nhịp và tần số nên không biết do cái nào", "Nam changed tempo and frequency together, so no cause is clear", "Đúng: muốn biết nhịp có làm đổi độ cao không, phải giữ 330 Hz và chỉ đổi BPM.", "Right: to test whether tempo changes pitch, keep 330 Hz and change only the BPM.", true)],
      "Hai bản nhạc khác nhau cả BPM lẫn Hz. Nốt cao hơn vì 660 Hz lớn hơn 330 Hz, không phải vì nhịp nhanh hơn; phép thử công bằng chỉ đổi một biến.",
      "The two pieces differ in both BPM and Hz. The note is higher because 660 Hz is more than 330 Hz, not because the tempo is faster; a fair test changes one thing at a time.")] },
    { id: "on-ly7-anh-sang", title: { vi: "Ôn tập · Ánh sáng", en: "Review · Light" }, goal: GOAL,
      reviews: ["p7-light-shadow","p7-reflection","p7-periscope"],
      levels: [
        { key: "p7-light-beam", title: { vi: "Tia sáng và chùm sáng", en: "Light rays and beams" }, count: 2 },
        { key: "p7-shadow", title: { vi: "Vùng tối và vùng nửa tối", en: "Umbra and penumbra" }, count: 2 },
        { key: "p7-reflect-law", title: { vi: "Định luật phản xạ ánh sáng", en: "The law of reflection" }, count: 2 },
        { key: "p7-mirror", title: { vi: "Ảnh qua gương phẳng", en: "Images in a plane mirror" }, count: 2 },
        { key: "p7-ps-tilt", title: { vi: "Gương lệch x° thì tia lệch 2x°", en: "A mirror off by x° tilts the ray 2x°" }, count: 2 },
        { key: "p7-ps-path", title: { vi: "Đường tia qua kính tiềm vọng", en: "The ray path through a periscope" }, count: 2 },
        { key: "p7-tb-cone", title: { vi: "Vùng nhìn thấy qua gương chiếu hậu", en: "A side mirror's field of view" }, count: 2 },
        { key: "p7-tb-safe", title: { vi: "Vùng mù và chỗ chờ an toàn", en: "Blind zones and safe waiting spots" }, count: 2 },
        { key: "p7-ma-count", title: { vi: "Số ảnh qua hai gương ghép góc", en: "Images in two angled mirrors" }, count: 2 },
        { key: "p7-ma-flip", title: { vi: "Ảnh đảo hay không sau nhiều lần phản xạ", en: "Flipped or not after several reflections" }, count: 2 },
        { key: "p7-er-angle", title: { vi: "Tia nắng song song và góc ở tâm", en: "Parallel sunlight and the centre angle" }, count: 2 },
        { key: "p7-er-compute", title: { vi: "Tính chu vi Trái Đất từ góc bóng", en: "Earth's circumference from a shadow angle" }, count: 2 }],
      questions: [
    q("p7-light-beam-de1", "explain", "p7-light-beam", "p7-light-shadow", "Ánh sáng phát ra từ một bóng đèn tròn nhỏ toả ra mọi phía, các tia sáng ngày càng loe rộng ra. Đây là loại chùm sáng nào?", "Light from a small round bulb spreads outward in all directions, with rays growing farther apart. Which type of light beam is this?",
      [
        o("Chùm sáng phân kì", "Divergent light beam", "Chùm sáng có các tia sáng loe rộng ra trên đường truyền gọi là chùm sáng phân kì.", "A beam whose rays spread apart as they travel is called a divergent beam.", true),
        o("Chùm sáng song song", "Parallel light beam", "Chùm sáng song song có các tia không giao nhau và giữ khoảng cách không đổi, không loe rộng ra.", "A parallel beam keeps its rays at constant spacing rather than spreading apart."), // lỗi: nhầm chùm loe rộng với song song
        o("Chùm sáng hội tụ", "Convergent light beam", "Chùm sáng hội tụ có các tia tiến lại gần và giao nhau tại một điểm (như qua kính lúp).", "A convergent beam brings rays together to meet at a point, like through a magnifying glass."), // lỗi: đảo ngược phân kì và hội tụ
        o("Chùm sáng phản xạ toàn phần", "Total reflection beam", "Ba loại chùm sáng cơ bản là song song, hội tụ và phân kì; tia loe rộng là chùm phân kì.", "The three basic beam types are parallel, convergent, and divergent; spreading rays are divergent.")], // lỗi: dùng sai tên gọi
      "Các tia sáng loe rộng ra trên đường truyền tạo thành chùm sáng phân kì.",
      "Rays that spread apart as they travel form a divergent light beam."),
    q("p7-light-beam-de2", "find-error", "p7-light-beam", "p7-light-shadow", "Vẽ tia sáng từ đèn pin tới sách, Quang vẽ đường hơi cong vòng qua cạnh bàn và không có mũi tên. Quang sai ở đâu?", "To represent a light ray from a torch to a book, Quang draws a slightly curved line with no arrow. What is wrong?",
      [
        o("Chỉ sai ở chỗ thiếu mũi tên", "Only wrong for missing an arrow", "Ngoài việc thiếu mũi tên chỉ chiều truyền, ánh sáng trong không khí còn truyền thẳng, không uốn cong.", "Besides missing the arrow, light travels in straight lines in air, not curves."), // lỗi: bỏ sót lỗi vẽ đường cong
        o("Chỉ sai ở chỗ không tô màu vàng cho tia sáng", "Only wrong for not colouring the ray yellow", "Màu vẽ không bắt buộc; quy ước vật lí yêu cầu đường thẳng có mũi tên chỉ chiều truyền ánh sáng.", "Colour is optional; physics requires a straight line with an arrow showing direction."), // lỗi: chú ý màu sắc thay vì quy ước vật lí
        o("Phải là đường thẳng có mũi tên chỉ chiều", "Must be a straight line with a direction arrow", "Trong môi trường trong suốt đồng tính, tia sáng được biểu diễn bằng đường thẳng có mũi tên chỉ chiều truyền.", "In a uniform transparent medium, a light ray is drawn as a straight line with a directional arrow.", true),
        o("Quang vẽ đúng vì ánh sáng vòng qua vật cản", "Quang is right since light bends around tables", "Ánh sáng truyền theo đường thẳng nên bị vật cản chặn lại, không tự uốn cong vòng qua cạnh bàn.", "Light travels straight and is blocked by opaque obstacles instead of curving around them.")], // lỗi: quên định luật truyền thẳng ánh sáng
      "Tia sáng biểu diễn bằng một đường thẳng có mũi tên chỉ chiều truyền ánh sáng.",
      "A light ray is represented by a straight line with an arrow showing its direction."),
    q("p7-shadow-de1", "explain", "p7-shadow", "p7-light-shadow", "Nhìn hình nguồn sáng rộng chiếu qua quả bóng chắn sáng lên màn. Trên màn, vùng tối hoàn toàn nằm ở đâu?", "Look at the wide light source shining past an opaque ball onto a screen. Where is the full shadow (umbra) on the screen?",
      [
        o("Ở Vùng 2 bao quanh bên ngoài", "In Region 2 around the edge", "Vùng 2 vẫn nhận được một phần ánh sáng từ nguồn sáng rộng nên là vùng nửa tối, không phải vùng tối hoàn toàn.", "Region 2 still receives partial light from the wide source, so it is the penumbra, not full shadow."), // lỗi: nhầm vùng nửa tối với vùng tối
        o("Ở cả Vùng 1 và Vùng 2", "In both Region 1 and Region 2", "Chỉ Vùng 1 không nhận được ánh sáng nào (vùng tối), còn Vùng 2 nhận một phần ánh sáng (vùng nửa tối).", "Only Region 1 receives no light (umbra), while Region 2 receives partial light (penumbra)."), // lỗi: không phân biệt vùng tối và vùng nửa tối
        o("Ở Vùng 3 ngoài cùng", "In outer Region 3", "Vùng 3 nhận toàn bộ ánh sáng từ nguồn sáng nên là vùng sáng trên màn.", "Region 3 receives full light from the source, so it is the lit region."), // lỗi: nhầm vùng sáng với vùng tối
        o("Ở Vùng 1 chính giữa", "In central Region 1", "Vùng 1 bị quả bóng chắn toàn bộ tia sáng từ mọi điểm của nguồn nên là vùng tối hoàn toàn.", "Region 1 is blocked from every point on the light source, forming the full shadow (umbra).", true)],
      "Vùng 1 ở giữa không nhận được ánh sáng từ nguồn là vùng tối; Vùng 2 nhận một phần ánh sáng là vùng nửa tối.",
      "Central Region 1 receives no light (umbra); Region 2 receives partial light (penumbra).",
      FIG["p7-shadow-de1"]),
    q("p7-shadow-de2", "what-if", "p7-shadow", "p7-light-shadow", "Nhìn hình đèn pin nhỏ chiếu qua tấm bìa vuông lên tường. Nếu dịch tấm bìa lại gần đèn pin hơn (đèn và tường giữ nguyên), bóng tối trên tường đổi thế nào?", "Look at the small lamp shining past a square card onto a wall. If the card moves closer to the lamp (lamp and wall fixed), how does the shadow change?",
      [
        o("Bóng tối nhỏ lại", "The shadow shrinks", "Khi tấm bìa lại gần nguồn sáng, hai tia sáng biên đi qua mép bìa mở rộng góc hơn nên bóng trên tường to ra.", "Moving the card closer widens the angle of the edge rays, making the shadow larger."), // lỗi: hiểu ngược sự loe rộng của chùm tia
        o("Bóng tối to ra", "The shadow gets larger", "Tấm bìa gần nguồn sáng chặn góc sáng lớn hơn, các tia biên loe rộng tới tường nên vùng tối to hơn trước.", "Closer to the source, the card blocks a wider cone of light, casting a larger shadow on the wall.", true),
        o("Bóng tối giữ nguyên kích thước", "The shadow keeps the same size", "Nguồn sáng điểm phát chùm phân kì loe rộng nên vị trí vật cản càng gần đèn, bóng càng to.", "A point source emits a divergent beam, so moving the card closer enlarges the shadow."), // lỗi: tưởng chùm sáng song song
        o("Bóng tối biến mất hoàn toàn", "The shadow disappears completely", "Tấm bìa vẫn chắn ánh sáng nên vẫn tạo bóng tối, thậm chí bóng tối còn phủ rộng hơn trên tường.", "The opaque card still blocks light and casts an even wider shadow on the wall.")], // lỗi: suy luận sai
      "Dịch vật cản lại gần nguồn sáng nhỏ làm góc mở của hai tia biên tăng lên, nên bóng tối trên tường to ra.",
      "Moving the card closer to the small source widens the shadow cone, enlarging the shadow on the wall.",
      FIG["p7-shadow-de2"]),
    q("p7-reflect-law-de1", "find-error", "p7-reflect-law", "p7-reflection", "Nhìn hình: tia tới SI hợp với mặt gương góc 35°. Chi ghi góc tới i = 35° và góc phản xạ i' = 35°. Chi sai ở đâu?", "Look at the figure: incident ray SI makes a 35° angle with the flat mirror surface. Chi concludes incidence angle i = 35° and reflection angle i' = 35°. What is wrong?",
      [
        o("Góc phản xạ phải lớn gấp đôi góc tới", "Reflection angle must be double incidence angle", "Góc phản xạ luôn bằng góc tới (i' = i), nhưng cả hai góc phải đo từ pháp tuyến, không đo từ mặt gương.", "Angle of reflection always equals angle of incidence, but both are measured from the normal, not the mirror."), // lỗi: quên định luật i' = i
        o("Góc tới bằng 180° − 35° = 145°", "Incidence angle is 180° − 35° = 145°", "Pháp tuyến vuông góc mặt gương (90°), nên góc tới là 90° − 35° = 55°, không trừ từ 180°.", "The normal is 90° to the mirror, so i = 90° − 35° = 55°, not 180° − 35°."), // lỗi: lấy 180° thay vì 90°
        o("Đo nhầm từ mặt gương; đúng là 55°", "Measured from mirror; true angle is 55°", "Góc tới là góc giữa tia tới và pháp tuyến IN: i = 90° − 35° = 55°, nên i' = 55°.", "Angle of incidence is measured from normal IN: i = 90° − 35° = 55°, so i' = 55°.", true),
        o("Chi tính đúng vì tia tới tạo góc 35°", "Chi is right since the ray makes 35°", "35° là góc giữa tia tới và mặt gương; góc tới phải đo giữa tia tới và pháp tuyến IN (55°).", "35° is between the ray and the mirror; incidence angle is between the ray and normal IN (55°).")], // lỗi: nhầm góc với mặt gương là góc tới
      "Pháp tuyến IN vuông góc mặt gương nên góc tới i = 90° − 35° = 55°, suy ra góc phản xạ i' = 55°.",
      "Normal IN is perpendicular to the mirror, so i = 90° − 35° = 55° and i' = 55°.",
      FIG["p7-reflect-law-de1"]),
    q("p7-reflect-law-de2", "compute", "p7-reflect-law", "p7-reflection", "Nhìn hình: góc hợp bởi tia tới SI và tia phản xạ IR trên gương phẳng bằng 80°. Tính góc tới i và góc phản xạ i'.", "Look at the figure: the angle between incident ray SI and reflected ray IR on a flat mirror is 80°. Find i and i'.",
      [
        o("i = 40° và i' = 40°", "i = 40° and i' = 40°", "Pháp tuyến chia đôi góc ∠SIR và i = i', nên i = i' = 80° : 2 = 40°.", "The normal bisects ∠SIR with i = i', giving i = i' = 80° ÷ 2 = 40°.", true),
        o("i = 80° và i' = 80°", "i = 80° and i' = 80°", "80° là tổng i + i'; vì i = i' nên mỗi góc chỉ bằng 80° : 2 = 40°.", "80° is the sum i + i'; since i = i', each angle is 80° ÷ 2 = 40°."), // lỗi: quên chia đôi góc giữa hai tia
        o("i = 50° và i' = 50°", "i = 50° and i' = 50°", "50° là góc giữa tia sáng và mặt gương; góc tới và góc phản xạ đo từ pháp tuyến là 40°.", "50° is the angle with the mirror surface; incidence and reflection angles from the normal are 40°."), // lỗi: tính góc với mặt gương 90° − 40°
        o("i = 10° và i' = 10°", "i = 10° and i' = 10°", "80° là góc giữa tia tới và tia phản xạ, không phải góc với mặt gương, nên chia đôi ra 40°.", "80° is between the two rays, not with the mirror, so divide by 2 to get 40°.")], // lỗi: lấy 90° − 80°
      "Vì i = i' và i + i' = 80° nên góc tới i = góc phản xạ i' = 80° : 2 = 40°.",
      "Since i = i' and i + i' = 80°, both i and i' equal 80° ÷ 2 = 40°.",
      FIG["p7-reflect-law-de2"]),
    q("p7-mirror-de1", "real-world", "p7-mirror", "p7-reflection", "Nhìn hình: Lan đứng trước gương phẳng cách gương 1,5 m, sau đó lùi thẳng ra xa thêm 0,5 m. Lúc này Lan cách ảnh của mình bao nhiêu mét?", "Look at the figure: Lan stands 1.5 m in front of a flat mirror, then steps straight back 0.5 m. How far is Lan from her image now?",
      [
        o("2,0 m", "2.0 m", "2,0 m là khoảng cách từ Lan đến gương; ảnh cũng cách gương 2,0 m nên Lan cách ảnh 2,0 × 2 = 4,0 m.", "2.0 m is Lan's distance to the mirror; her image is 2.0 m behind it, totaling 4.0 m apart."), // lỗi: mới tính khoảng cách từ Lan đến gương
        o("4,0 m", "4.0 m", "Khoảng cách từ Lan đến gương là 1,5 + 0,5 = 2,0 m; ảnh đối xứng cách gương 2,0 m nên Lan cách ảnh 4,0 m.", "Lan is 1.5 + 0.5 = 2.0 m from the mirror; her image is 2.0 m behind it, so 4.0 m apart.", true),
        o("3,0 m", "3.0 m", "3,0 m là khoảng cách trước khi lùi; sau khi lùi thêm 0,5 m, cả người và ảnh đều lùi thêm 0,5 m thành 4,0 m.", "3.0 m was before stepping back; stepping back 0.5 m moves both person and image, making 4.0 m."), // lỗi: quên cộng thêm 0,5 m lùi lại
        o("3,5 m", "3.5 m", "Khi Lan lùi 0,5 m thì ảnh cũng lùi ra sau gương 0,5 m, nên tổng khoảng cách tăng thêm 1,0 m thành 4,0 m.", "When Lan steps back 0.5 m, her image also moves 0.5 m farther back, adding 1.0 m to reach 4.0 m.")], // lỗi: chỉ cộng 0,5 m một lần, quên ảnh cũng lùi 0,5 m
      "Lan cách gương 1,5 + 0,5 = 2,0 m; ảnh cách gương 2,0 m, nên Lan cách ảnh 2,0 + 2,0 = 4,0 m.",
      "Lan is 2.0 m in front and her image is 2.0 m behind the mirror, so they are 4.0 m apart.",
      FIG["p7-mirror-de1"]),
    q("p7-mirror-de2", "find-error", "p7-mirror", "p7-reflection", "Nhìn hình cây nến 10 cm trước gương phẳng. Tuấn bảo đưa nến ra xa thì ảnh nhỏ đi và hứng được trên giấy sau gương. Tuấn sai ở đâu?", "Look at the 10 cm candle in front of a flat mirror. Tuan says moving it farther shrinks the image and lets it appear on paper behind the mirror. What is wrong?",
      [
        o("Ảnh lớn lên khi ra xa, nhưng vẫn hứng được trên giấy", "Image grows when farther, still caught on paper", "Ảnh qua gương phẳng luôn có độ lớn bằng vật (10 cm) và là ảnh ảo không hứng được trên màn chắn.", "A flat-mirror image always equals the object's size (10 cm) and is virtual, so no screen can catch it."), // lỗi: sai cả kích thước lẫn tính chất ảnh ảo
        o("Chỉ sai ở chỗ hứng được trên giấy, còn ảnh đúng là nhỏ đi", "Only wrong about the paper; image does shrink", "Ảnh chỉ trông có vẻ nhỏ hơn do ở xa mắt hơn, chứ kích thước thật của ảnh luôn bằng đúng vật (10 cm).", "The image only looks smaller because it is farther away; its actual height stays 10 cm."), // lỗi: nhầm cảm giác nhìn xa với kích thước thật của ảnh
        o("Tuấn nói đúng cả hai ý", "Tuan is right on both points", "Ảnh tạo bởi gương phẳng là ảnh ảo (không hứng được trên màn) và có độ lớn luôn bằng vật.", "A flat mirror forms a virtual image (cannot project on a screen) that always matches the object's size."), // lỗi: nhầm tính chất ảnh gương phẳng
        o("Ảnh ảo không hứng trên màn, độ lớn luôn bằng vật", "Virtual image cannot hit screen and equals object size", "Ảnh của gương phẳng luôn là ảnh ảo (không hứng được trên màn) và luôn cao bằng đúng cây nến 10 cm dù đặt xa hay gần.", "A flat-mirror image is always virtual (never caught on paper) and always equals the 10 cm candle height.", true)],
      "Ảnh tạo bởi gương phẳng luôn là ảnh ảo không hứng được trên màn chắn và có độ lớn luôn bằng vật.",
      "A flat mirror always forms a virtual image (not projectable) equal in size to the object.",
      FIG["p7-mirror-de2"]),
    q("p7-ps-tilt-de1", "compute", "p7-ps-tilt", "p7-periscope", "Trong kính tiềm vọng (giả sử), gương trên đúng 45° nhưng gương dưới lệch 6°. Tia ló lệch khỏi phương ngang bao nhiêu độ?", "In a periscope (assumed) the top mirror is at 45° but the bottom mirror is off by 6°. By how many degrees does the exit ray tilt from horizontal?",
      [
        o("12°", "12°", "Đúng: gương lệch x° thì tia phản xạ lệch 2x° = 12°.", "Right: a mirror off by x° turns the reflected ray by 2x° = 12°.", true),
        o("6°", "6°", "Tia lệch gấp đôi góc lệch của gương, không bằng nó.", "The ray tilts twice the mirror's error, not the same amount.", false),
        o("3°", "3°", "Tia lệch nhiều hơn gương, không phải một nửa.", "The ray tilts more than the mirror, not half as much.", false),
        o("39°", "39°", "39° = 45° − 6° là góc đặt gương, không phải độ lệch tia.", "39° = 45° − 6° is the mirror setting, not the ray's tilt.", false)],
      "Góc tới đổi 6° thì góc phản xạ cũng đổi 6°, nên tia phản xạ quay 6° + 6° = 12°.",
      "Incidence changes by 6° and so does reflection, so the reflected ray turns 6° + 6° = 12°."),
    q("p7-ps-tilt-de2", "find-error", "p7-ps-tilt", "p7-periscope", "Lan nói: \"Hai gương đều nghiêng 40° và song song nên tia ló vẫn nằm ngang, kính tiềm vọng vẫn nhìn được.\" Lan sai ở đâu?", "Lan says: \"Both mirrors are at 40° and parallel, so the exit ray is level and the periscope still works.\" What is wrong?",
      [
        o("Hai gương song song thì tia ló không bao giờ nằm ngang", "Parallel mirrors never give a level exit ray", "Song song làm tia ló song song tia tới, nên tia ló vẫn ngang.", "Parallel mirrors keep the exit ray parallel to the incoming ray, so it is level.", false),
        o("Tia ló ngang, nhưng tia giữa hai gương không thẳng đứng nên dễ đập vào thành ống", "The exit ray is level, but the middle ray is not vertical and can hit the tube wall", "Đúng: 40° làm tia giữa nghiêng 10° khỏi phương đứng.", "Right: 40° tilts the middle ray 10° from vertical.", true),
        o("Gương phải đặt 90° mới phản xạ", "Mirrors must be at 90° to reflect", "Gương phản xạ ở mọi góc; 90° chỉ trả tia ngược lại.", "Mirrors reflect at any angle; 90° just sends the ray back.", false),
        o("Lan đúng hoàn toàn", "Lan is completely right", "Ý tia ló ngang thì đúng, nhưng còn tia giữa hai gương.", "The level exit ray is right, but the middle ray matters too.", false)],
      "Song song giữ tia ló ngang, nhưng chỉ ở 45° tia giữa hai gương mới thẳng đứng dọc thân ống.",
      "Parallel mirrors keep the exit level, but only at 45° does the middle ray run straight down the tube."),
    q("p7-ps-path-de1", "explain", "p7-ps-path", "p7-periscope", "Trong kính tiềm vọng hai gương 45° song song, tia ló ra khỏi gương dưới so với tia tới gương trên thế nào?", "In a periscope with two parallel 45° mirrors, how does the ray leaving the bottom mirror compare with the ray entering the top one?",
      [
        o("Vuông góc với tia tới", "Perpendicular to the incoming ray", "Tia chỉ vuông góc ở đoạn giữa hai gương.", "The ray is perpendicular only between the two mirrors.", false),
        o("Ngược chiều tia tới", "Opposite to the incoming ray", "Tia ló đi tiếp cùng chiều, không quay ngược.", "The exit ray goes on the same way, not back.", false),
        o("Song song và cùng chiều tia tới", "Parallel and in the same direction", "Đúng: mỗi gương quay tia 90°, hai lần quay ngược nhau nên tia ló song song tia tới.", "Right: each mirror turns the ray 90°, the turns cancel, so the exit ray is parallel to the incoming one.", true),
        o("Lệch 45° so với tia tới", "Tilted 45° from the incoming ray", "Hai gương 45° song song cho tia ló không lệch.", "Two parallel 45° mirrors give an exit ray with no tilt.", false)],
      "Gương trên quay tia xuống 90°, gương dưới quay lại 90°: tia ló song song, cùng chiều tia tới.",
      "The top mirror turns the ray down 90°, the bottom one turns it back 90°: the exit ray is parallel to the incoming ray."),
    q("p7-ps-path-de2", "real-world", "p7-ps-path", "p7-periscope", "Muốn nhìn qua bức tường cao hơn, bạn Minh làm thân kính tiềm vọng dài gấp đôi, hai gương vẫn 45° song song. Điều gì thay đổi?", "To see over a taller wall, Minh makes the periscope tube twice as long, mirrors still parallel at 45°. What changes?",
      [
        o("Tia ló lệch gấp đôi", "The exit ray tilts twice as much", "Góc gương không đổi nên tia ló không lệch.", "The mirror angles are unchanged, so the exit ray does not tilt.", false),
        o("Ảnh bị lộn ngược", "The image turns upside down", "Hai gương phẳng song song không làm lộn ảnh trên dưới.", "Two parallel plane mirrors do not flip the image upside down.", false),
        o("Không nhìn được nữa vì ống quá dài", "It no longer works because the tube is too long", "Tia vẫn đi thẳng dọc ống tới gương dưới.", "The ray still runs straight down the tube to the bottom mirror.", false),
        o("Chỉ độ cao nhìn được tăng, hướng tia ló giữ nguyên", "Only the viewing height grows; the exit direction stays", "Đúng: đoạn tia thẳng đứng dài hơn, góc không đổi.", "Right: the vertical stretch is longer, the angles stay the same.", true)],
      "Hướng tia phụ thuộc góc gương, không phụ thuộc độ dài ống; ống dài chỉ nâng tầm nhìn.",
      "The ray's direction depends on the mirror angles, not the tube length; a longer tube only raises the view."),
    q("p7-tb-cone-de1", "compute", "p7-tb-cone", "p7-truck-blindspot", "Nhìn từ trên xuống (giả sử): ảnh E' của mắt tài xế cách gương 50 cm, gương rộng 25 cm. Vùng nhìn loe đều từ E'. Ở chỗ cách E' 300 cm, vùng nhìn rộng bao nhiêu?", "Top view (assumed): the image E' of the driver's eye is 50 cm from a 25 cm mirror. The view fans out evenly from E'. How wide is it 300 cm from E'?",
      [
        o("150 cm", "150 cm", "Đúng: 25 : 50 = x : 300 nên x = 150 cm.", "Right: 25 : 50 = x : 300, so x = 150 cm.", true),
        o("25 cm", "25 cm", "Vùng nhìn loe ra theo hai tia, không giữ bằng bề rộng gương.", "The view fans out along the two rays; it does not stay mirror-wide.", false),
        o("125 cm", "125 cm", "Đây là đo 250 cm từ gương; phải đo 300 cm từ E'.", "That measures 250 cm from the mirror; measure 300 cm from E'.", false),
        o("600 cm", "600 cm", "Con nhân 2 lần 300; tỉ số đúng là 25 : 50, tức một nửa.", "You doubled 300; the ratio is 25 : 50, which is one half.", false)],
      "Hai tia đi từ E' qua hai mép gương nên bề rộng tỉ lệ với khoảng cách tới E': 25 × 300 : 50 = 150 cm.",
      "Both rays run from E' past the mirror edges, so width is proportional to distance from E': 25 × 300 ÷ 50 = 150 cm."),
    q("p7-tb-cone-de2", "explain", "p7-tb-cone", "p7-truck-blindspot", "Khi vẽ vùng tài xế thấy được qua gương phẳng, vì sao người ta kẻ tia từ ảnh E' của mắt qua hai mép gương?", "When drawing what a driver sees in a flat mirror, why draw rays from the eye's image E' past the mirror edges?",
      [
        o("Vì gương làm mắt nhìn được 360° quanh xe", "Because the mirror lets the eye see 360° around", "Gương phẳng chỉ cho một góc hữu hạn giữa hai mép.", "A flat mirror gives only a finite wedge between its edges.", false),
        o("Vì tia phản xạ đi vào mắt như thể xuất phát từ E', nên vùng nhìn là phần nằm giữa hai tia đó", "Because reflected rays reach the eye as if from E', so the view lies between those two rays", "Đúng: E' đối xứng với mắt qua gương, nên kẻ từ E' là cách nhanh để áp định luật phản xạ.", "Right: E' mirrors the eye across the glass, so drawing from E' applies the law of reflection quickly.", true),
        o("Vì E' là chỗ tài xế ngồi thật", "Because E' is where the driver really sits", "Tài xế ngồi ở E; E' là ảnh ảo sau gương.", "The driver sits at E; E' is a virtual image behind the glass.", false),
        o("Vì mép gương phát ra ánh sáng", "Because the mirror edges give off light", "Gương không phát sáng, nó chỉ phản xạ.", "A mirror gives off no light; it only reflects.", false)],
      "Mắt thấy vật qua gương khi tia phản xạ vào mắt; kéo dài ngược các tia đó gặp nhau ở E', nên vùng nhìn nằm giữa hai tia từ E' qua hai mép.",
      "The eye sees by reflected rays; traced back they meet at E', so the view lies between the two rays from E' past the edges."),
    q("p7-tb-safe-de1", "find-error", "p7-tb-safe", "p7-truck-blindspot", "Nam nói: \"Mình nhìn thấy rõ cái xe tải nên tài xế chắc chắn thấy mình.\" Nam sai ở đâu?", "Nam says: \"I can clearly see the truck, so the driver surely sees me.\" What is wrong?",
      [
        o("Nam đúng, thấy xe là đủ", "Nam is right; seeing the truck is enough", "Thấy thân xe chưa nói gì về mắt tài xế.", "Seeing the truck body says nothing about the driver's eyes.", false),
        o("Chỉ ban đêm tài xế mới không thấy", "The driver only misses you at night", "Vùng mù có cả ban ngày, do cabin và gương.", "Blind zones exist by day too, from the cab and mirrors.", false),
        o("Phải thấy mắt tài xế trong gương thì tài xế mới thấy mình", "You must see the driver's eyes in the mirror for the driver to see you", "Đúng: đường tia thuận nghịch, nên cần thấy mắt tài xế qua gương.", "Right: light paths are reversible, so you need to see the driver's eyes in the mirror.", true),
        o("Xe tải to thì không có vùng mù", "Big trucks have no blind zones", "Xe càng cao, cabin càng che nhiều chỗ sát xe.", "The taller the cab, the more it hides close to the truck.", false)],
      "Tia sáng qua gương đi được hai chiều: con thấy mắt tài xế trong gương thì tài xế cũng thấy con.",
      "Light through a mirror runs both ways: if you see the driver's eyes in the mirror, the driver sees you too."),
    q("p7-tb-safe-de2", "real-world", "p7-tb-safe", "p7-truck-blindspot", "Đi xe đạp chờ đèn đỏ cạnh một xe tải sắp rẽ phải, con nên dừng ở đâu?", "Cycling at a red light beside a truck about to turn right, where should you stop?",
      [
        o("Sát bánh trước bên phải cho tài xế dễ thấy", "Right by the front right wheel so the driver notices", "Sát đầu và hông phải là vùng mù, bánh sau còn ép vào khi rẽ.", "Close to the front and right side is blind, and rear wheels cut in on the turn.", false),
        o("Ngay trước đầu xe", "Right in front of the cab", "Cabin cao che phần sát đầu xe.", "The tall cab hides the area right in front.", false),
        o("Sát hông phải, giữa thùng xe", "Beside the right side, mid-trailer", "Đây là chỗ bánh sau ép vào khi xe rẽ phải.", "This is where the rear wheels cut in on a right turn.", false),
        o("Dắt xe lên vỉa hè, lùi xa ngoài tầm xe rẽ", "Walk the bike onto the pavement, back outside the turn sweep", "Đúng: ra khỏi vùng mù và khỏi đường bánh sau. Chờ xe rẽ xong hẳn rồi mới đi.", "Right: out of the blind zone and the rear wheels' path. Go only once the truck has fully turned.", true)],
      "Vùng mù nằm sát đầu, sát hông và ngay sau đuôi xe; đứng sau đuôi còn nguy hiểm nếu xe lùi. Chờ trên vỉa hè, ngoài tầm xe rẽ là an toàn nhất.",
      "Blind zones hug the front, the sides and the area right behind; behind is also unsafe if the truck reverses. Waiting on the pavement, outside the turn sweep, is safest."),
    q("p7-ma-count-de1", "compute", "p7-ma-count", "p7-mirror-angles", "Hai gương phẳng ghép thành góc 45° (360° : 45° = 8, số chẵn). Đặt một hạt cườm giữa hai gương thì nhìn thấy bao nhiêu ảnh?", "Two plane mirrors meet at 45° (360° ÷ 45° = 8, an even number). With one bead between them, how many images do you see?",
      [
        o("7 ảnh", "7 images", "Đúng: số ảnh bằng 360° : 45° − 1 = 7.", "Right: the number of images is 360° ÷ 45° − 1 = 7.", true),
        o("8 ảnh", "8 images", "8 là số phần cả vòng, gồm cả hạt cườm thật; bớt 1.", "8 counts every slice including the real bead; take 1 away.", false),
        o("2 ảnh", "2 images", "Mỗi gương cho 1 ảnh, nhưng ảnh còn phản xạ tiếp qua gương kia.", "Each mirror gives 1 image, but images reflect again in the other mirror.", false),
        o("16 ảnh", "16 images", "Con nhân đôi 8; công thức là chia vòng tròn rồi bớt 1.", "You doubled 8; the rule is divide the circle, then take 1 away.", false)],
      "Khi 360° chia cho góc ra số chẵn n, ta thấy n − 1 ảnh: 8 − 1 = 7.",
      "When 360° divided by the angle gives an even n, you see n − 1 images: 8 − 1 = 7."),
    q("p7-ma-count-de2", "what-if", "p7-ma-count", "p7-mirror-angles", "Đang ghép hai gương ở góc 90°, con khép dần góc lại còn 60°. Số ảnh thay đổi thế nào?", "Two mirrors stand at 90°, and you slowly close them to 60°. How does the number of images change?",
      [
        o("Giảm từ 3 xuống 2 vì gương gần nhau hơn", "Falls from 3 to 2 because the mirrors are closer", "Khép góc làm ánh sáng phản xạ qua lại nhiều lần hơn, ảnh tăng.", "A smaller angle lets light bounce more times, so images increase.", false),
        o("Tăng từ 3 lên 5 vì góc nhỏ thì phản xạ nhiều lần hơn", "Rises from 3 to 5 because a smaller angle allows more bounces", "Đúng: 360 : 90 − 1 = 3 và 360 : 60 − 1 = 5.", "Right: 360 ÷ 90 − 1 = 3 and 360 ÷ 60 − 1 = 5.", true),
        o("Giữ nguyên 3 vì vẫn chỉ có hai gương", "Stays at 3 because there are still two mirrors", "Số ảnh phụ thuộc góc, không chỉ số gương.", "The count depends on the angle, not just the number of mirrors.", false),
        o("Tăng gấp đôi lên 6 vì góc giảm một phần ba", "Doubles to 6 because the angle drops by a third", "Số ảnh không tỉ lệ thẳng với góc; tính 360 : 60 − 1.", "Images are not in direct proportion to the angle; work out 360 ÷ 60 − 1.", false)],
      "Góc càng nhỏ, tia sáng phản xạ qua lại càng nhiều lần nên càng nhiều ảnh: 3 ảnh ở 90°, 5 ảnh ở 60°.",
      "The smaller the angle, the more bounces and images: 3 at 90°, 5 at 60°."),
    q("p7-ma-flip-de1", "explain", "p7-ma-flip", "p7-mirror-angles", "Soi một gương phẳng, chữ \"A B\" trên áo hiện thành \"B A\" ngược. Soi qua hai gương vuông góc, ảnh ở chính giữa đường ghép lại đọc đúng \"A B\". Vì sao?", "In one plane mirror, the letters \"A B\" on a shirt appear reversed. In two mirrors at a right angle, the image right at the joint reads \"A B\" correctly. Why?",
      [
        o("Vì gương vuông góc phóng to chữ nên dễ đọc hơn", "Because right-angled mirrors enlarge the letters", "Gương phẳng không phóng to ảnh.", "Plane mirrors do not enlarge images.", false),
        o("Vì ánh sáng đi vòng qua sau lưng người soi", "Because light goes around behind the viewer", "Ánh sáng chỉ phản xạ trên hai mặt gương, không đi vòng.", "Light only reflects off the two mirrors; it does not go around.", false),
        o("Vì ảnh đó phản xạ 2 lần, lần sau đảo lại lần trước", "Because that image reflects twice, and the second flip undoes the first", "Đúng: phản xạ chẵn lần thì ảnh không còn bị đảo.", "Right: after an even number of reflections the image is no longer reversed.", true),
        o("Vì đứng ở góc phòng thì mắt nhìn ngược lại", "Because standing in a corner turns your eyes around", "Mắt không đổi; điều đổi là số lần phản xạ.", "Your eyes do not change; the number of reflections does.", false)],
      "Mỗi lần phản xạ đảo ảnh một lần. Ảnh giữa phản xạ qua cả hai gương nên bị đảo hai lần và đọc đúng như thật.",
      "Each reflection flips the image once. The middle image reflects in both mirrors, so it is flipped twice and reads correctly."),
    q("p7-ma-flip-de2", "real-world", "p7-ma-flip", "p7-mirror-angles", "Thợ cắt tóc muốn cho khách xem phía sau gáy. Khách nhìn vào gương lớn trước mặt. Cách nào giúp khách thấy được gáy mình?", "A barber wants a customer to see the back of their head. The customer faces a big wall mirror. What lets them see it?",
      [
        o("Bật đèn sáng hơn chiếu vào gương lớn", "Shine a brighter light at the wall mirror", "Đèn sáng hơn không làm tia từ gáy tới được gương trước mặt.", "More light does not send rays from the back of the head to the front mirror.", false),
        o("Bảo khách quay nghiêng đầu thật nhanh", "Ask the customer to turn their head quickly", "Quay đầu thì mắt cũng quay theo, vẫn không thấy gáy.", "Turning the head turns the eyes too; the back stays hidden.", false),
        o("Dùng một gương lớn hơn treo trước mặt", "Use a bigger wall mirror in front", "Một gương trước mặt chỉ cho thấy phía trước, to đến đâu cũng vậy.", "One front mirror only shows the front, however big it is.", false),
        o("Cầm thêm một gương nhỏ phía sau gáy để ảnh phản xạ 2 lần", "Hold a small mirror behind the head so the image reflects twice", "Đúng: gương sau đưa ảnh gáy tới gương trước, khách thấy qua 2 lần phản xạ.", "Right: the back mirror sends the image to the front mirror, so the customer sees it after 2 reflections.", true)],
      "Gáy không nằm trước gương lớn, nên cần gương thứ hai sau gáy. Tia sáng phản xạ 2 lần rồi vào mắt khách.",
      "The back of the head does not face the wall mirror, so a second mirror behind it is needed. Light reflects twice, then reaches the eye."),
    q("p7-er-compute-de1", "compute", "p7-er-compute", "p7-eratosthenes", "Hai nơi trên cùng kinh tuyến cách nhau 500 km. Lúc chính ngọ, góc bóng ở hai nơi chênh nhau 4,5°. Theo cách của Eratosthenes, chu vi Trái Đất khoảng bao nhiêu?", "Two places on the same meridian are 500 km apart. At solar noon their shadow angles differ by 4.5°. Using Eratosthenes' method, about how long is Earth's circumference?",
      [
        o("40 000 km", "40,000 km", "Đúng: 360 : 4,5 = 80 phần, 80 × 500 = 40 000 km.", "Right: 360 ÷ 4.5 = 80 parts, 80 × 500 = 40,000 km.", true),
        o("2 250 km", "2,250 km", "Con nhân 500 với 4,5; phải xem 4,5° là mấy phần của 360°.", "You multiplied 500 by 4.5; find what part of 360° the 4.5° is.", false),
        o("18 000 km", "18,000 km", "Con lấy 360 × 500 rồi chia 10; hãy chia 360 cho 4,5 trước.", "You took 360 × 500 then divided by 10; divide 360 by 4.5 first.", false),
        o("80 000 km", "80,000 km", "Con nhân đôi kết quả; mỗi phần ứng với 500 km, không phải 1 000 km.", "You doubled the answer; each part matches 500 km, not 1,000 km.", false)],
      "Góc : 360° = quãng đường : chu vi, nên chu vi = 500 × 360 : 4,5 = 40 000 km.",
      "Angle : 360° = distance : circumference, so circumference = 500 × 360 ÷ 4.5 = 40,000 km."),
    q("p7-er-compute-de2", "what-if", "p7-er-compute", "p7-eratosthenes", "Hai bạn đo cùng một cặp thành phố, nhưng bạn thứ hai đọc góc chênh lớn hơn thật một chút. Chu vi tính ra sẽ thế nào?", "Two students measure the same pair of cities, but the second reads the angle difference a little too large. What happens to the circumference they get?",
      [
        o("Lớn hơn thật, vì góc lớn hơn cho nhiều phần hơn", "Larger, because a bigger angle gives more parts", "Góc lớn hơn thì 360° chia ra ít phần hơn, không phải nhiều hơn.", "A bigger angle splits 360° into fewer parts, not more.", false),
        o("Nhỏ hơn thật, vì 360° chia cho góc lớn hơn ra ít phần hơn", "Smaller, because 360° split by a bigger angle gives fewer parts", "Đúng: ít phần hơn nhân cùng quãng đường thì chu vi nhỏ hơn.", "Right: fewer parts times the same distance gives a smaller circumference.", true),
        o("Không đổi, vì quãng đường giữa hai thành phố vẫn vậy", "Unchanged, because the distance between the cities is the same", "Chu vi phụ thuộc cả quãng đường lẫn góc.", "The circumference depends on both the distance and the angle.", false),
        o("Lớn gấp đôi, vì sai số luôn nhân đôi qua phép tính", "Doubled, because errors always double in the working", "Sai số không tự nhân đôi; nó làm số phần thay đổi theo góc.", "Errors do not simply double; they change the number of parts.", false)],
      "Chu vi = quãng đường × 360 : góc. Góc đo lớn hơn thật thì chu vi tính ra nhỏ hơn thật.",
      "Circumference = distance × 360 ÷ angle. An angle read too large gives a circumference that is too small."),
    q("p7-er-angle-de1", "explain", "p7-er-angle", "p7-eratosthenes", "Vì sao cách đo của Eratosthenes coi các tia nắng tới hai thành phố là song song với nhau?", "Why does Eratosthenes' method treat the sun rays reaching the two cities as parallel?",
      [
        o("Vì tia nắng bị bầu khí quyển uốn cho thẳng hàng", "Because the air bends the rays into line", "Khí quyển chỉ làm lệch rất ít; lý do chính là khoảng cách.", "The air bends light very little; the main reason is distance.", false),
        o("Vì Mặt Trời nhỏ hơn Trái Đất nên tia đi song song", "Because the Sun is smaller than Earth, so rays run parallel", "Mặt Trời lớn hơn Trái Đất rất nhiều.", "The Sun is far larger than Earth.", false),
        o("Vì Mặt Trời ở rất xa nên các tia tới Trái Đất gần như song song", "Because the Sun is very far away, so rays reaching Earth are almost parallel", "Đúng: nguồn sáng càng xa, các tia tới một vùng nhỏ càng gần song song.", "Right: the farther the source, the more nearly parallel the rays over a small region.", true),
        o("Vì chỉ đo vào buổi sáng khi tia nắng còn thẳng", "Because it is only measured in the morning when rays are straight", "Tia sáng luôn đi thẳng; phép đo làm lúc chính ngọ.", "Light always travels straight; the measurement is at solar noon.", false)],
      "Mặt Trời cách Trái Đất khoảng 150 triệu km, nên trên một vùng nhỏ cỡ vài trăm km, các tia nắng gần như song song.",
      "The Sun is about 150 million km away, so over a region a few hundred km wide its rays are almost parallel."),
    q("p7-er-angle-de2", "find-error", "p7-er-angle", "p7-eratosthenes", "Lan nói: \"Góc bóng ở thành phố B chẳng liên quan gì tới góc ở tâm Trái Đất.\" Lan sai ở đâu?", "Lan says: \"The shadow angle at city B has nothing to do with the angle at Earth's centre.\" What is wrong?",
      [
        o("Lan đúng, vì cây cọc không chỉ vào tâm Trái Đất", "Lan is right, because the stick does not point to Earth's centre", "Cọc thẳng đứng nằm trên đường kéo dài tới tâm Trái Đất.", "A vertical stick lies along a line that runs to Earth's centre.", false),
        o("Góc bóng chỉ bằng góc ở tâm vào mùa đông", "The shadow angle matches the centre angle only in winter", "Mùa nào cũng vậy, miễn hai nơi cùng kinh tuyến, đo lúc chính ngọ.", "Any season works, as long as both are on one meridian at solar noon.", false),
        o("Góc bóng luôn gấp đôi góc ở tâm", "The shadow angle is always twice the centre angle", "Hai góc bằng nhau, không phải gấp đôi.", "The two angles are equal, not double.", false),
        o("Tia nắng song song cắt hai đường cọc–tâm, tạo hai góc so le trong bằng nhau", "Parallel rays cross the two stick–centre lines, making equal alternate angles", "Đúng: đó là cặp góc so le trong nên bằng nhau.", "Right: they are alternate angles, so they are equal.", true)],
      "Cọc ở B kéo dài qua tâm Trái Đất; tia nắng song song với tia tới A nên góc bóng ở B bằng góc ở tâm (so le trong).",
      "The stick at B extends through Earth's centre; the ray is parallel to the one at A, so the shadow angle equals the centre angle (alternate angles).")] },
    { id: "on-ly7-tu", title: { vi: "Ôn tập · Nam châm và nam châm điện", en: "Review · Magnets and electromagnets" }, goal: GOAL,
      reviews: ["p7-magnet","p7-electromagnet"],
      levels: [
        { key: "p7-magnet-poles", title: { vi: "Hai cực của nam châm", en: "The two poles of a magnet" }, count: 2 },
        { key: "p7-magnet-field", title: { vi: "Từ trường và đường sức từ", en: "Magnetic fields and field lines" }, count: 2 },
        { key: "p7-em-design", title: { vi: "Làm nam châm điện mạnh hơn", en: "Making an electromagnet stronger" }, count: 2 },
        { key: "p7-em-poles", title: { vi: "Cực của nam châm điện", en: "The poles of an electromagnet" }, count: 2 },
        { key: "p7-et-ratio", title: { vi: "Số vòng dây và số ghim hút được", en: "Coil turns and clips held" }, count: 2 },
        { key: "p7-et-limits", title: { vi: "Khi nào tỉ lệ thuận dừng lại", en: "Where the proportion stops" }, count: 2 },
        { key: "p7-cw-compass", title: { vi: "Đọc la bàn cho đúng", en: "Reading a compass correctly" }, count: 2 },
        { key: "p7-cw-triangle", title: { vi: "Ba chặng đường và tam giác", en: "Three legs of a route and triangles" }, count: 2 }],
      questions: [
    q("p7-magnet-poles-de1", "explain", "p7-magnet-poles", "p7-magnet", "Nhìn hình hai thanh nam châm: đầu N của thanh 1 đẩy đầu X của thanh 2. Đầu X và Y của thanh 2 là cực nào?", "Look at two aligned bar magnets: pole N of magnet 1 repels end X of magnet 2. Which poles are ends X and Y of magnet 2?",
      [
        o("X là cực Bắc (N), Y là cực Nam (S)", "X is North (N), Y is South (S)", "Hai cực cùng tên thì đẩy nhau; vì đầu N đẩy đầu X nên X là cực Bắc (N), đầu còn lại Y là cực Nam (S).", "Like poles repel; since N repels X, X must be North (N) and the other end Y is South (S).", true),
        o("X là cực Nam (S), Y là cực Bắc (N)", "X is South (S), Y is North (N)", "Nếu X là cực Nam (S) thì hai cực N và S khác tên sẽ hút nhau, không đẩy nhau.", "If X were South (S), unlike poles N and S would attract rather than repel."), // lỗi: nhầm hai cực khác tên đẩy nhau
        o("Cả X và Y đều là cực Bắc (N)", "Both X and Y are North (N)", "Mọi nam châm luôn có hai cực Bắc (N) và Nam (S); khi X là N thì Y phải là S.", "Every magnet has both a North and South pole; if X is N, then Y must be S."), // lỗi: quên mỗi nam châm luôn có hai cực khác tên
        o("Thanh 2 là thanh sắt thường không có cực", "Bar 2 is plain iron with no poles", "Nam châm luôn hút sắt thường, chỉ đẩy cực cùng tên của một nam châm khác.", "A magnet always attracts plain iron; repulsion proves bar 2 is a magnet with matching pole N at X.")], // lỗi: quên sắt thường bị nam châm hút, không bị đẩy
      "Hai cực từ cùng tên đẩy nhau nên đầu X là cực Bắc (N) và đầu Y là cực Nam (S).",
      "Like poles repel, so end X is North (N) and end Y is South (S).",
      FIG["p7-magnet-poles-de1"]),
    q("p7-magnet-poles-de2", "find-error", "p7-magnet-poles", "p7-magnet", "Nhìn hình: cực N nam châm hút thanh 1, không hút thanh 2, đẩy thanh 3. Dũng nói thanh 1 chắc chắn là nam châm. Dũng sai ở đâu?", "Look at the figure: pole N attracts bar 1, ignores bar 2, and repels bar 3. Dung says bar 1 must be a magnet. What is wrong?",
      [
        o("Thanh 2 mới chắc chắn là nam châm", "Bar 2 must be the magnet", "Thanh 2 không tương tác với nam châm nên là vật liệu không có từ tính (như đồng, nhôm), không phải nam châm.", "Bar 2 does not interact, so it is non-magnetic (like copper or aluminium), not a magnet."), // lỗi: hiểu ngược tương tác từ
        o("Không có thanh nào là nam châm", "None of the bars is a magnet", "Hiện tượng đẩy ở thanh 3 chứng tỏ chắc chắn thanh 3 là một nam châm.", "Repulsion of bar 3 proves for sure that bar 3 is a magnet."), // lỗi: bỏ qua hiện tượng đẩy ở thanh 3
        o("Thanh 1 có thể là sắt thường; thanh 3 chắc là nam châm", "Bar 1 may be plain iron; bar 3 is definitely a magnet", "Cả thanh sắt thường lẫn cực S của nam châm đều bị cực N hút; chỉ hiện tượng đẩy (thanh 3) mới khẳng định là nam châm.", "Both plain iron and a South pole are attracted by N; only repulsion (bar 3) proves a magnet.", true),
        o("Dũng nói đúng vì nam châm chỉ hút nam châm khác", "Dung is right; magnets only attract other magnets", "Nam châm hút được cả các vật bằng sắt, thép, nickel chưa nhiễm từ, không chỉ hút nam châm khác.", "Magnets attract unmagnetized iron, steel, and nickel, not just other magnets.")], // lỗi: quên nam châm hút vật liệu từ như sắt, thép
      "Lực hút có thể xảy ra với sắt thường hoặc cực S của nam châm; chỉ lực đẩy (thanh 3) mới khẳng định chắc chắn là nam châm.",
      "Attraction happens with plain iron or a South pole; only repulsion (bar 3) guarantees a magnet.",
      FIG["p7-magnet-poles-de2"]),
    q("p7-magnet-field-de1", "explain", "p7-magnet-field", "p7-magnet", "Nhìn hình đường sức từ quanh thanh nam châm. Đặt kim nam châm nhỏ tại điểm M, cực Bắc (đỏ) của kim chỉ hướng nào?", "Look at the magnetic field lines around a bar magnet with N on the left and S on the right. A small compass sits at point M above the centre. Which way does its North (red) tip point?",
      [
        o("Chỉ sang trái (về phía cực N)", "Points left (toward pole N)", "Bên ngoài nam châm, đường sức từ đi từ cực N sang cực S, nên cực Bắc của kim chỉ sang phải.", "Outside the magnet, field lines run from N to S, so the compass North tip points right."), // lỗi: ngược chiều đường sức từ bên ngoài nam châm
        o("Chỉ thẳng lên trên", "Points straight up", "Tại M, đường sức từ nằm ngang hướng từ trái sang phải, nên kim nam châm nằm ngang chỉ sang phải.", "At M, the field line is horizontal going left to right, so the compass aligns rightward."), // lỗi: không đặt kim tiếp tuyến đường sức từ
        o("Chỉ thẳng xuống dưới", "Points straight down", "Kim nam châm luôn nằm dọc theo tiếp tuyến và cùng chiều mũi tên đường sức từ (sang phải).", "A compass needle aligns tangent to and along the field line arrow (to the right)."), // lỗi: tưởng kim hướng vào tâm thanh nam châm
        o("Chỉ sang phải (về phía cực S)", "Points right (toward pole S)", "Bên ngoài thanh nam châm, đường sức từ đi ra từ cực N và đi vào cực S; cực Bắc kim nam châm chỉ theo chiều đó (sang phải).", "Outside the magnet, field lines exit N and enter S, so the compass North tip points right.", true)],
      "Đường sức từ bên ngoài đi từ N sang S; tại M có phương ngang sang phải nên cực Bắc của kim chỉ sang phải.",
      "External field lines run from N to S; at M this is horizontally right, so the North tip points right.",
      FIG["p7-magnet-field-de1"]),
    q("p7-magnet-field-de2", "find-error", "p7-magnet-field", "p7-magnet", "Nhìn hình từ phổ thanh nam châm thẳng. Mai nói từ trường mạnh nhất nằm ở chính giữa thanh nam châm. Mai sai ở đâu?", "Look at the iron-filing pattern around a bar magnet: filings cluster densely at both ends and sparsely at the middle. Mai says the magnetic field is strongest at the centre. What is wrong?",
      [
        o("Từ trường mạnh đều nhau ở mọi điểm quanh thanh", "Magnetic field is equally strong everywhere", "Nơi đường sức từ càng dày thì từ trường càng mạnh, nên hai đầu cực mạnh hơn hẳn vùng giữa.", "Denser field lines mean a stronger magnetic field, so both poles are much stronger than the middle."), // lỗi: không đọc mật độ đường sức từ
        o("Nơi đường sức dày (hai đầu cực) từ trường mạnh nhất", "Field is strongest where lines are densest (both poles)", "Quy ước từ phổ cho thấy chỗ nào đường sức từ (mạt sắt) dày đặc hơn thì từ trường mạnh hơn — đó là hai đầu cực.", "Denser filings and field lines show a stronger field, which occurs at the two poles, not the centre.", true),
        o("Từ trường chỉ tồn tại ở cực Bắc (N)", "Magnetic field exists only at the North pole", "Cả hai đầu cực Bắc và cực Nam đều có đường sức từ rất dày và lực từ mạnh ngang nhau.", "Both North and South poles have equally dense field lines and strong magnetic pull."), // lỗi: bỏ qua cực Nam
        o("Mai nói đúng vì giữa thanh nam châm nặng nhất", "Mai is right since the centre is heaviest", "Độ mạnh từ trường nhìn qua mật độ đường sức từ; ở giữa thanh các đường sức thưa nên từ trường yếu hơn hai cực.", "Field strength is shown by line density; sparse lines at the centre mean a weaker field than at the poles.")], // lỗi: nhầm khối lượng với độ mạnh từ trường
      "Nơi đường sức từ càng dày thì từ trường càng mạnh, nên từ trường mạnh nhất ở hai đầu cực của thanh nam châm.",
      "Magnetic field is strongest where field lines are densest, which is at the two poles.",
      FIG["p7-magnet-field-de2"]),
    q("p7-em-design-de1", "real-world", "p7-em-design", "p7-electromagnet", "Nhìn hình nam châm điện đang hút 5 kẹp giấy. Không đổi số vòng dây, làm cách nào để hút được nhiều kẹp giấy hơn?", "Look at the electromagnet with 1 battery, closed switch, and coil on a soft iron core lifting 5 paperclips. Without changing turns, how can it lift more clips?",
      [
        o("Rút lõi sắt non ra khỏi cuộn dây", "Pull the soft iron core out of the coil", "Rút lõi sắt non ra làm lực từ của nam châm điện yếu đi rõ rệt, hút được ít kẹp giấy hơn.", "Removing the soft iron core sharply weakens the electromagnet so it lifts fewer clips."), // lỗi: làm giảm mạnh từ trường
        o("Thay lõi sắt non bằng thanh nhựa", "Replace the iron core with a plastic rod", "Nhựa không có từ tính nên không tăng cường từ trường được như lõi sắt non.", "Plastic is non-magnetic and cannot strengthen the magnetic field like soft iron does."), // lỗi: dùng vật liệu không có từ tính
        o("Mắc thêm pin để tăng cường độ dòng điện", "Add another battery to increase electric current", "Tăng cường độ dòng điện chạy qua cuộn dây làm từ trường mạnh lên nên nam châm điện hút được nhiều kẹp giấy hơn.", "Increasing the electric current through the coil strengthens the magnetic field to lift more clips.", true),
        o("Mở công tắc ngắt mạch điện", "Open the switch to break the circuit", "Mở công tắc làm mất dòng điện nên nam châm điện mất từ tính, kẹp giấy rơi hết.", "Opening the switch cuts the current, demagnetizing the electromagnet so all clips drop.")], // lỗi: làm mất dòng điện
      "Khi giữ nguyên số vòng dây và lõi sắt non, tăng cường độ dòng điện (thêm pin) giúp nam châm điện mạnh hơn.",
      "With turns and soft iron core fixed, adding a battery increases current and strengthens the electromagnet.",
      FIG["p7-em-design-de1"]),
    q("p7-em-design-de2", "find-error", "p7-em-design", "p7-electromagnet", "Cần cẩu nam châm điện cần ngắt điện là thả rơi sắt vụn ngay, nhưng thợ lại lắp lõi thép cứng thay vì sắt non. Sai ở đâu?", "A scrapyard electromagnet crane must lift scrap iron and drop it immediately when switched off. A technician uses a hard steel core instead of soft iron. What is wrong?",
      [
        o("Thép giữ từ tính lâu nên ngắt điện sắt không rơi", "Steel stays magnetized, so scrap fails to drop", "Lõi sắt non mất từ tính ngay khi ngắt điện, còn thép giữ từ tính lâu (thành nam châm vĩnh cửu) nên sắt vụn vẫn dính chặt.", "Soft iron loses magnetism instantly when power cuts, whereas hard steel stays magnetized and keeps holding scrap.", true),
        o("Thép không bị nhiễm từ khi có dòng điện", "Steel cannot be magnetized by current", "Thép vẫn bị nhiễm từ mạnh khi có dòng điện, nhưng nhược điểm là khi ngắt điện nó không nhả từ ngay.", "Steel does magnetize with current, but the problem is it keeps magnetism after power is cut."), // lỗi: tưởng thép không có từ tính
        o("Thép quá nhẹ nên không nâng được sắt vụn", "Steel is too light to lift scrap", "Vấn đề không nằm ở khối lượng mà ở chỗ thép giữ từ tính lâu, không tắt từ được khi ngắt điện.", "The issue is magnetic retention, not weight: steel cannot turn off its magnetism when power stops."), // lỗi: nhầm khối lượng với tính chất từ
        o("Chọn lõi thép cứng là đúng và bền hơn", "Hard steel is right and more durable", "Cần cẩu nam châm điện cần bật – tắt từ tính tức thì nên bắt buộc phải dùng lõi sắt non.", "Electromagnet cranes require instant on–off magnetism, so a soft iron core is mandatory.")], // lỗi: quên yêu cầu ngắt từ ngay của cần cẩu điện
      "Lõi sắt non mất từ tính ngay khi ngắt dòng điện, còn thép cứng giữ từ lâu nên không thả được sắt vụn.",
      "Soft iron demagnetizes immediately when switched off, while hard steel stays magnetized and holds the scrap."),
    q("p7-em-poles-de1", "what-if", "p7-em-poles", "p7-electromagnet", "Nhìn hình nam châm điện đang đẩy đầu đỏ (N) của kim nam châm bên phải. Nếu đảo ngược hai cực pin, kim nam châm đổi thế nào?", "Look at the electromagnet with current flowing as shown; the red North tip of the compass on the right is repelled. If the battery terminals are reversed, what happens to the compass?",
      [
        o("Kim nam châm vẫn giữ nguyên hướng cũ", "The compass keeps the same direction", "Đảo hai cực của pin làm đổi chiều dòng điện qua cuộn dây, nên hai cực từ của nam châm điện đảo ngược nhau.", "Reversing the battery reverses current direction, flipping the electromagnet's magnetic poles."), // lỗi: quên đổi chiều dòng điện làm đổi cực từ
        o("Kim nam châm quay ngược 180°, đầu đỏ hút vào", "Compass flips 180°, red North tip attracted", "Đổi chiều dòng điện làm đổi cực từ ở đầu phải cuộn dây (từ N thành S), nên nó hút cực Bắc (đỏ) của kim quay lại.", "Reversing current flips the right end from N to S, which now attracts the red North tip (180° turn).", true),
        o("Kim nam châm đứng yên vì nam châm điện mất từ", "Compass stops because electromagnet loses magnetism", "Đảo hai cực pin vẫn có dòng điện chạy qua cuộn dây, chỉ là ngược chiều nên đổi cực từ.", "Reversing the battery still drives current in the opposite direction, flipping the poles rather than removing magnetism."), // lỗi: tưởng đảo pin làm mất dòng điện
        o("Kim nam châm quay vuông góc với cuộn dây", "Compass turns perpendicular to the coil", "Trục từ trường vẫn dọc theo trục cuộn dây nhưng ngược chiều, nên kim quay ngược 180°.", "The field axis stays along the coil but flips direction, rotating the compass by 180°.")], // lỗi: hiểu sai phương từ trường ở đầu cuộn dây
      "Đảo hai cực pin làm đổi chiều dòng điện, đổi ngược hai cực từ của nam châm điện nên kim nam châm quay 180°.",
      "Reversing the battery reverses the current and flips the electromagnet's poles, turning the compass 180°.",
      FIG["p7-em-poles-de1"]),
    q("p7-em-poles-de2", "find-error", "p7-em-poles", "p7-electromagnet", "Nhìn hình nam châm điện đang hút đầu S của kim nam châm. Hùng mắc thêm 1 pin cùng chiều và bảo cực từ sẽ đảo ngược. Hùng sai ở đâu?", "Look at the electromagnet attracting the S tip of a compass on the right. Hung adds another battery in the same direction and says the electromagnet's poles will flip. What is wrong?",
      [
        o("Mắc thêm pin làm nam châm điện yếu đi", "Adding a battery weakens the electromagnet", "Mắc thêm pin cùng chiều làm dòng điện mạnh hơn nên nam châm điện hút mạnh hơn, không yếu đi.", "Adding a battery in the same direction increases current and strengthens the electromagnet."), // lỗi: hiểu ngược tác dụng của dòng điện lớn hơn
        o("Muốn đổi cực phải quấn thêm nhiều vòng dây", "To flip poles, wind more wire turns", "Quấn thêm vòng dây chỉ làm tăng độ mạnh từ trường; muốn đổi cực phải đổi chiều dòng điện.", "Adding turns only strengthens the field; flipping poles requires reversing the current direction."), // lỗi: nhầm cách làm mạnh với cách đổi cực
        o("Hùng nói đúng vì tăng pin luôn làm đổi cực", "Hung is right; adding batteries flips poles", "Cực từ chỉ đổi khi chiều dòng điện đảo ngược; mắc thêm pin cùng chiều giữ nguyên chiều dòng điện.", "Poles flip only when current reverses; adding a battery in the same direction keeps the same polarity."), // lỗi: nhầm tăng độ lớn dòng điện với đổi chiều dòng điện
        o("Thêm pin cùng chiều chỉ làm mạnh hơn, không đổi cực", "Adding a battery same way only strengthens it, not flips poles", "Chiều dòng điện không đổi nên hai cực từ giữ nguyên; chỉ khi đảo cực nguồn điện mới đổi cực nam châm điện.", "Current direction stays unchanged so poles stay the same; only reversing the battery flips polarity.", true)],
      "Mắc thêm pin cùng chiều làm tăng cường độ dòng điện (từ trường mạnh hơn), không đổi chiều dòng điện nên cực từ giữ nguyên.",
      "Adding a battery in the same direction increases current strength without reversing direction, so poles do not flip.",
      FIG["p7-em-poles-de2"]),
    q("p7-et-ratio-de1", "compute", "p7-et-ratio", "p7-electromagnet-turns", "Thí nghiệm giả sử: cùng một pin, 20 vòng dây hút 4 ghim, 40 vòng hút 8 ghim. Coi số ghim tỉ lệ thuận với số vòng dây trong khoảng này, quấn 30 vòng thì hút khoảng mấy ghim?", "Assumed experiment: with the same cell, 20 turns hold 4 clips and 40 turns hold 8 clips. Treating clips as proportional to turns in this range, about how many clips do 30 turns hold?",
      [
        o("Khoảng 6 ghim", "About 6 clips", "Hệ số tỉ lệ là 4 : 20 = 0,2 ghim mỗi vòng, nên 30 vòng cho 0,2 × 30 = 6 ghim.", "The ratio is 4 : 20 = 0.2 clips per turn, so 30 turns give 0.2 × 30 = 6 clips.", true),
        o("Khoảng 10 ghim", "About 10 clips", "Lấy 30 : 3 là nhầm; phải nhân số vòng với hệ số 0,2.", "Dividing 30 by 3 is a slip; multiply the turns by the ratio 0.2.", false),
        o("Khoảng 5 ghim", "About 5 clips", "Không phải cộng thêm 1 ghim; mỗi 10 vòng thêm 2 ghim.", "It is not one more clip; every 10 turns add 2 clips.", false),
        o("Khoảng 12 ghim", "About 12 clips", "12 ghim là của 60 vòng, không phải 30 vòng.", "12 clips belong to 60 turns, not 30.", false)],
      "Số ghim y tỉ lệ thuận với số vòng x theo hệ số k = 4 : 20 = 0,2, nên y = 0,2 × 30 = 6.",
      "Clips y are proportional to turns x with k = 4 : 20 = 0.2, so y = 0.2 × 30 = 6."),
    q("p7-et-ratio-de2", "find-error", "p7-et-ratio", "p7-electromagnet-turns", "Bảng giả sử: 20 vòng hút 4 ghim, 40 vòng hút 8 ghim, 60 vòng hút 12 ghim. Lan nói: “Số vòng tăng thì số ghim tăng, vậy hai đại lượng tỉ lệ nghịch.” Lan sai ở đâu?", "Assumed table: 20 turns hold 4 clips, 40 hold 8, 60 hold 12. Lan says: “More turns give more clips, so the two are inversely proportional.” What is Lan's mistake?",
      [
        o("Số ghim tăng nhanh hơn số vòng nên không tỉ lệ", "Clips grow faster than turns, so no proportion", "Số vòng gấp 2, gấp 3 thì số ghim cũng gấp 2, gấp 3, nên hai bên tăng đều như nhau.", "When the turns double or triple, the clips double or triple too, so both grow at the same rate.", false),
        o("Tỉ số y : x luôn bằng 0,2 nên tỉ lệ thuận", "y : x stays 0.2, so it is direct", "Đúng: 4 : 20 = 8 : 40 = 12 : 60 = 0,2, tỉ số không đổi là dấu hiệu tỉ lệ thuận.", "Right: 4 : 20 = 8 : 40 = 12 : 60 = 0.2, a constant ratio means direct proportion.", true),
        o("Hai đại lượng không liên quan gì nhau", "The two quantities are unrelated", "Bảng cho thấy số ghim tăng đều theo số vòng, nên chúng có liên hệ.", "The table shows clips rising steadily with turns, so they are related.", false),
        o("Phải đổi số vòng sang mét dây trước", "Turns must be turned into metres first", "Đổi đơn vị không cần; chỉ cần so tỉ số y : x.", "No unit change is needed; just compare the ratio y : x.", false)],
      "Tỉ số y : x không đổi (0,2) nên số ghim tỉ lệ thuận với số vòng dây trong khoảng thí nghiệm.",
      "The ratio y : x stays 0.2, so clips are directly proportional to turns in the tested range."),
    q("p7-et-limits-de1", "what-if", "p7-et-limits", "p7-electromagnet-turns", "Với cùng đinh sắt nhỏ và pin, 40 vòng hút 8 ghim. Bạn Nam quấn tới 200 vòng và đoán sẽ hút 40 ghim, nhưng chỉ hút khoảng 14 ghim. Lí do hợp lí nhất là gì?", "With the same small iron nail and cell, 40 turns hold 8 clips. Nam winds 200 turns and expects 40 clips, but it holds only about 14. What is the most sensible reason?",
      [
        o("Nam đếm sai, phải đúng 40 ghim", "Nam miscounted; it must be 40", "Thí nghiệm thật không theo tỉ lệ mãi; số đo nhỏ hơn dự đoán là chuyện thường gặp.", "Real experiments do not stay proportional forever; a smaller result is common.", false),
        o("Nhiều vòng dây làm nam châm yếu đi", "More turns make the magnet weaker", "Nam châm vẫn mạnh hơn lúc 40 vòng (14 > 8), chỉ là tăng chậm lại.", "It is still stronger than at 40 turns (14 > 8); it just grows more slowly.", false),
        o("Lõi sắt nhỏ gần bão hoà, dây dài cản dòng điện", "The small core nears saturation; long wire resists current", "Đúng: tỉ lệ thuận chỉ gần đúng trong khoảng nhỏ; lõi sắt có giới hạn và dây dài làm dòng điện yếu hơn.", "Right: the proportion holds only in a small range; the core has a limit and a long wire weakens the current.", true),
        o("Ghim giấy bị nhiễm điện nên đẩy nhau", "The clips are charged and repel", "Ghim bị nhiễm từ chứ không nhiễm điện, và điều này không làm mất tỉ lệ ở đây.", "The clips are magnetised, not charged, and that is not why the pattern breaks here.", false)],
      "Quy luật tỉ lệ thuận chỉ đúng gần đúng trong khoảng đã đo; quá xa thì lõi sắt và dây dẫn làm số ghim tăng chậm lại.",
      "The direct proportion is only approximate inside the measured range; far beyond it the core and the wire slow the increase."),
    q("p7-et-limits-de2", "real-world", "p7-et-limits", "p7-electromagnet-turns", "Tổ của con muốn làm nam châm điện hút được nhiều ghim hơn trong giờ thực hành. Việc nào an toàn và đúng?", "Your group wants an electromagnet that holds more clips in a practical lesson. Which step is safe and correct?",
      [
        o("Cắm cuộn dây thẳng vào ổ điện", "Plug the coil straight into a socket", "Điện ổ cắm rất nguy hiểm; chỉ dùng pin nhỏ khi làm thí nghiệm.", "Mains power is very dangerous; use only small cells in experiments.", false),
        o("Để pin nối mạch suốt giờ học", "Leave the cell connected all lesson", "Nối lâu làm pin và cuộn dây nóng lên; chỉ đóng mạch khi đo.", "Long connection heats the cell and coil; close the circuit only to measure.", false),
        o("Quấn dây trần không có vỏ cách điện", "Wind bare wire with no insulation", "Dây trần làm các vòng chạm nhau, dòng điện đi tắt và nóng.", "Bare wire lets turns touch, short the current and heat up.", false),
        o("Quấn thêm vòng dây có vỏ, dùng pin nhỏ", "Add insulated turns, use a small cell", "Đúng: thêm vòng dây có vỏ cách điện làm nam châm mạnh hơn mà vẫn an toàn với pin nhỏ.", "Right: extra insulated turns make it stronger and stay safe with a small cell.", true)],
      "Thêm vòng dây có vỏ cách điện và chỉ dùng pin nhỏ, đóng mạch ngắn khi đo.",
      "Add insulated turns, use only a small cell, and close the circuit briefly to measure."),
    q("p7-cw-compass-de1", "explain", "p7-cw-compass", "p7-compass-walk", "Đang đi dã ngoại, Hà đặt la bàn lên nắp hộp bút bằng sắt và thấy kim chỉ lệch hẳn so với la bàn của bạn đứng cách xa. Vì sao?", "On a field trip, Ha puts her compass on an iron pencil box lid and its needle points well away from a friend's compass held far off. Why?",
      [
        o("Sắt gần la bàn làm lệch kim", "Iron near the compass pulls the needle", "Đúng: vật bằng sắt ở sát la bàn tác dụng lực từ lên kim, làm kim không còn chỉ theo từ trường Trái Đất.", "Right: iron close by pulls on the needle, so it no longer follows the Earth's field.", true),
        o("La bàn của Hà bị hết pin", "Ha's compass has a flat battery", "La bàn kim không dùng pin; kim quay nhờ từ trường.", "A needle compass uses no battery; magnetism turns the needle.", false),
        o("Từ trường Trái Đất đổi hướng chỗ Hà đứng", "The Earth's field turns where Ha stands", "Hai bạn đứng gần nhau nên từ trường Trái Đất ở hai chỗ gần như giống nhau.", "The friends are close, so the Earth's field is almost the same at both spots.", false),
        o("Kim la bàn chỉ hướng Mặt Trời", "The needle points to the Sun", "Kim la bàn chỉ theo từ trường, không theo Mặt Trời.", "The needle follows the magnetic field, not the Sun.", false)],
      "Kim la bàn là một nam châm nhỏ; sắt hay nam châm đặt sát sẽ kéo lệch kim, nên phải đọc la bàn xa các vật đó.",
      "The needle is a small magnet; iron or magnets close by pull it aside, so read the compass away from them."),
    q("p7-cw-compass-de2", "real-world", "p7-cw-compass", "p7-compass-walk", "Lớp con cần tìm hướng Bắc bằng la bàn ở sân trường. Cách làm nào cho kết quả đúng nhất?", "Your class must find North with a compass in the schoolyard. Which way gives the most accurate result?",
      [
        o("Đặt la bàn lên khung xe đạp cho vững", "Rest it on a bicycle frame to keep it steady", "Khung xe bằng thép làm lệch kim, kết quả sai.", "A steel frame pulls the needle, so the reading is wrong.", false),
        o("Cầm phẳng, xa sắt, chờ kim đứng yên", "Hold it flat, away from iron, wait for it to settle", "Đúng: la bàn phẳng, xa vật sắt và nam châm, chờ kim dừng thì đầu kim đỏ chỉ Bắc.", "Right: flat, away from iron and magnets, and once the needle settles its red tip points North.", true),
        o("Lắc la bàn liên tục cho kim chạy nhanh", "Keep shaking it so the needle moves faster", "Lắc làm kim dao động mãi, không đọc được hướng.", "Shaking keeps the needle swinging, so no direction can be read.", false),
        o("Để cạnh điện thoại có loa nam châm", "Put it next to a phone with a magnet speaker", "Nam châm trong loa làm kim lệch.", "The speaker magnet pulls the needle aside.", false)],
      "Đặt la bàn nằm ngang, tránh xa sắt và nam châm, chờ kim đứng yên rồi mới đọc hướng.",
      "Keep the compass level, away from iron and magnets, and read it once the needle settles."),
    q("p7-cw-triangle-de1", "compute", "p7-cw-triangle", "p7-compass-walk", "Đi từ lều A tới suối B là 500 m, từ suối B tới cây C là 300 m (giả sử, A, B, C không thẳng hàng). Đoạn thẳng AC có thể dài bao nhiêu mét?", "From tent A to stream B is 500 m, from B to tree C is 300 m (assumed; A, B, C are not in a line). How long can the straight path AC be?",
      [
        o("150 m", "150 m", "150 m nhỏ hơn 500 − 300 = 200 m, ba đoạn không tạo thành tam giác.", "150 m is less than 500 − 300 = 200 m, so no triangle forms.", false),
        o("800 m", "800 m", "800 m bằng 500 + 300, khi đó A, B, C thẳng hàng; đề cho không thẳng hàng.", "800 m equals 500 + 300, which puts A, B, C in a line; the task says they are not.", false),
        o("650 m", "650 m", "Đúng: 200 < 650 < 800 nên ba đoạn tạo thành tam giác.", "Right: 200 < 650 < 800, so the three lengths make a triangle.", true),
        o("900 m", "900 m", "900 m lớn hơn 500 + 300 = 800 m, đi thẳng không thể dài hơn đi vòng.", "900 m is more than 500 + 300 = 800 m; a straight path cannot beat the detour in length.", false)],
      "Cạnh AC phải lớn hơn 500 − 300 = 200 m và nhỏ hơn 500 + 300 = 800 m; chỉ 650 m thoả mãn.",
      "AC must be more than 500 − 300 = 200 m and less than 500 + 300 = 800 m; only 650 m fits."),
    q("p7-cw-triangle-de2", "find-error", "p7-cw-triangle", "p7-compass-walk", "Tổ 3 vẽ bản đồ dã ngoại với ba chặng AB = 250 m, BC = 300 m, CA = 600 m và nói ba điểm tạo thành tam giác. Tổ 3 sai ở đâu?", "Group 3 draws a trip map with legs AB = 250 m, BC = 300 m, CA = 600 m and says the three points form a triangle. What is wrong?",
      [
        o("Ba đoạn phải dài bằng nhau mới là tam giác", "All three must be equal to make a triangle", "Tam giác không cần ba cạnh bằng nhau.", "A triangle does not need three equal sides.", false),
        o("Phải đo bằng ki-lô-mét mới so được", "They must be in kilometres to compare", "Cùng đơn vị mét thì so được ngay.", "All in metres, so they compare directly.", false),
        o("Cạnh dài nhất phải là AB", "AB must be the longest side", "Cạnh nào dài nhất cũng được, miễn đúng bất đẳng thức tam giác.", "Any side can be longest as long as the triangle rule holds.", false),
        o("250 + 300 = 550 nhỏ hơn 600", "250 + 300 = 550 is less than 600", "Đúng: tổng hai cạnh ngắn nhỏ hơn cạnh dài nhất nên không thể khép thành tam giác.", "Right: the two shorter sides add to less than the longest, so they cannot close into a triangle.", true)],
      "Ba độ dài tạo thành tam giác chỉ khi tổng hai cạnh bất kì lớn hơn cạnh còn lại; ở đây 250 + 300 < 600.",
      "Three lengths make a triangle only if any two add to more than the third; here 250 + 300 < 600.")] }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { vatly7: KL.vatly7ReviewDrills };
})(typeof window === 'undefined' ? globalThis : window);

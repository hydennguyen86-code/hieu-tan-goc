/* Ôn cuối năm · Toán 7 (Kết nối tri thức, tập hai): ôn cả học kỳ 2, Chương VI–X (Bài 20–37).
 * 24 câu trắc nghiệm (7 điểm) + 3 bài tự luận (3 điểm, con tự chấm theo lời giải từng bước có điểm từng ý), 60 phút.
 * Đề "Ôn cuối năm" (final: true) hiện sau Tháng 5 trên trang môn, mở cùng ngày với đề tháng 5.
 * Chữ chép y nguyên từ tệp Gemini đã kiểm (Gemini sua tieng Viet/de-on-hk2/gemini-de-hk2-v2.md), chỉ bỏ "Đúng rồi!",
 * "Chính xác!", "Correct!" ở đầu phản hồi của lựa chọn đúng (app đã có tiêu đề "Đúng rồi!"). Tệp này sinh bằng script, sửa chữ thì sửa ở nguồn.
 * Hình (8) theo mô tả "hình:" của nguồn: vòng quay 8 ô, ba tam giác vẽ đúng số đo góc, đường vuông góc và đường xiên,
 * hình lập phương, hình hộp, lăng trụ đứng tam giác (cạnh khuất nét đứt; số đo ghi trên hình là số đo thật, chiều sâu vẽ xiên).
 * tests/exams-hk2.test.js đo lại các góc, trọng tâm, HB : HC, các ô vòng quay.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, card = KL.svg.card, arrow = KL.svg.arrow, onCircle = KL.svg.onCircle;
  var INK = '#1e293b', RED = '#dc2626', BLUE = '#1d4ed8';
  var LBL = { size: 20, weight: 800, fill: INK };
  function r2(v) { return Math.round(v * 100) / 100; }
  function pt(p) { return p[0] + ',' + p[1]; }

  function o(vi, en, fbVi, fbEn, correct) {
    var x = { text: { vi: vi, en: en }, feedback: { vi: fbVi, en: fbEn } };
    if (correct) x.correct = true;
    return x;
  }
  /** review: bài học mở bằng link "Xem lại bài" (dòng "xem lại" của nguồn). */
  function q(id, kind, review, pVi, pEn, options, eVi, eEn, figure) {
    var x = { id: id, type: 'mcq', kind: kind, review: review, prompt: { vi: pVi, en: pEn }, options: options, explain: { vi: eVi, en: eEn } };
    if (figure) x.figure = figure;
    return x;
  }
  function fig(svg, altVi, altEn) { return { svg: svg, alt: { vi: altVi, en: altEn } }; }
  /** Nhãn số đo có nền sáng để không lẫn vào lưới hay nét vẽ. */
  function tag(x, y, label, w) {
    return '<rect x="' + (x - w / 2) + '" y="' + (y - 22) + '" width="' + w + '" height="30" rx="6" fill="#f8fafc" opacity="0.92"/>' + T(x, y, label, '', LBL);
  }

  function line(a, b, dashed, color) {
    return '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + (color || BLUE) + '" stroke-width="' + (dashed ? 2 : 3) + '"' + (dashed ? ' stroke-dasharray="7 6"' : '') + '/>';
  }
  function poly(pts, fill) { return '<polygon points="' + pts.map(pt).join(' ') + '" fill="' + fill + '" stroke="none"/>'; }

  /* ---------- hình q14: vòng quay 8 hình quạt bằng nhau, 3 ô Trúng thưởng (vàng, có sao), 5 ô Chúc may mắn (trắng) ---------- */
  var SPIN_PRIZE = [0, 3, 5];
  var figSpinner = (function () {
    var cx = 200, cy = 116, r = 100, s = '';
    for (var i = 0; i < 8; i++) {
      var a = onCircle(cx, cy, r, i * 45), b = onCircle(cx, cy, r, (i + 1) * 45), m = onCircle(cx, cy, r * 0.66, i * 45 + 22.5), prize = SPIN_PRIZE.indexOf(i) >= 0;
      s += '<path class="sector" data-prize="' + (prize ? 1 : 0) + '" d="M' + cx + ',' + cy + ' L' + a.x + ',' + a.y + ' A' + r + ',' + r + ' 0 0 1 ' + b.x + ',' + b.y + ' Z" fill="' + (prize ? '#fde047' : '#fff') + '" stroke="' + INK + '" stroke-width="2.5"/>';
      if (prize) s += T(m.x, m.y + 9, '★', '', { size: 26, weight: 900, fill: '#b45309' });
    }
    var tip = onCircle(cx, cy, r * 0.78, 112);   // kim chỉ vào giữa một ô trắng
    s += arrow(cx, cy, tip.x, tip.y, INK, 6) + '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="' + INK + '"/>';
    s += '<rect x="22" y="238" width="26" height="26" fill="#fde047" stroke="' + INK + '" stroke-width="2"/>' + T(130, 257, 'Trúng thưởng', 'Prize', { size: 19, weight: 800, fill: INK });
    s += '<rect x="214" y="238" width="26" height="26" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + T(322, 257, 'Chúc may mắn', 'Good luck', { size: 19, weight: 800, fill: INK });
    return card(s, 290);
  })();
  var spinFig = fig(figSpinner, 'Vòng quay hình tròn chia 8 hình quạt bằng nhau: 3 hình quạt tô màu vàng có ngôi sao là ô "Trúng thưởng", 5 hình quạt màu trắng là ô "Chúc may mắn" (chú thích ở dưới vòng quay). Ở tâm có mũi tên quay.', 'A spinner split into 8 equal sectors: 3 yellow sectors with a star are "Prize" and 5 white sectors are "Good luck" (key below the spinner). An arrow spins at the centre.');

  /* ---------- tam giác ABC vẽ đúng số đo góc: đáy BC nằm ngang, A ở trên ---------- */
  /** angB, angC in degrees; BC = base units long from (x, y). Returns { A, B, C }. */
  function triangle(angB, angC, x, y, base) {
    var rad = Math.PI / 180, angA = 180 - angB - angC, AB = base * Math.sin(angC * rad) / Math.sin(angA * rad);
    return { A: [r2(x + AB * Math.cos(angB * rad)), r2(y - AB * Math.sin(angB * rad))], B: [x, y], C: [x + base, y] };
  }
  /** Cung góc tại V giữa hai cạnh VP, VQ và số đo ghi trên đường phân giác, cách V một khoảng d. */
  function angleMark(V, P, Q, label, d) {
    var u = [P[0] - V[0], P[1] - V[1]], w = [Q[0] - V[0], Q[1] - V[1]], lu = Math.hypot(u[0], u[1]), lw = Math.hypot(w[0], w[1]), r = 24;
    u = [u[0] / lu, u[1] / lu]; w = [w[0] / lw, w[1] / lw];
    var a = [r2(V[0] + r * u[0]), r2(V[1] + r * u[1])], b = [r2(V[0] + r * w[0]), r2(V[1] + r * w[1])], sweep = u[0] * w[1] - u[1] * w[0] > 0 ? 1 : 0;
    var m = [u[0] + w[0], u[1] + w[1]], lm = Math.hypot(m[0], m[1]);
    return '<path class="angle" d="M' + pt(a) + ' A' + r + ',' + r + ' 0 0 ' + sweep + ' ' + pt(b) + '" fill="none" stroke="' + RED + '" stroke-width="2.5"/>' +
      T(r2(V[0] + d * m[0] / lm), r2(V[1] + d * m[1] / lm + 7), label, '', { size: 19, weight: 800, fill: RED });
  }
  function triShape(t) {
    return '<polygon class="tri" points="' + [t.A, t.B, t.C].map(pt).join(' ') + '" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      T(t.A[0], t.A[1] - 10, 'A', '', LBL) + T(t.B[0] - 16, t.B[1] + 8, 'B', '', LBL) + T(t.C[0] + 16, t.C[1] + 8, 'C', '', LBL);
  }

  /* ---------- hình q15: ∠A = 80°, ∠B = 60°, ∠C = 40° ---------- */
  var TRI15 = triangle(60, 40, 70, 200, 260);
  var figTri15 = card(triShape(TRI15) + angleMark(TRI15.A, TRI15.B, TRI15.C, '80°', 50) + angleMark(TRI15.B, TRI15.C, TRI15.A, '60°', 52) + angleMark(TRI15.C, TRI15.A, TRI15.B, '40°', 66), 226);
  var tri15Fig = fig(figTri15, 'Tam giác nhọn ABC, đỉnh A ở trên, cạnh BC nằm ngang ở dưới. Trong ba góc ghi ∠A = 80°, ∠B = 60°, ∠C = 40°. Không ghi độ dài cạnh.', 'An acute triangle ABC with A at the top and BC along the bottom. The angles are marked ∠A = 80°, ∠B = 60°, ∠C = 40°. No side lengths are given.');

  /* ---------- hình q17: trung tuyến AM, trọng tâm G (AG = 2/3 AM), MB = MC ---------- */
  var MED = (function () {
    var A = [150, 40], B = [50, 210], C = [350, 210], M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
    return { A: A, B: B, C: C, M: M, G: [r2(A[0] + 2 / 3 * (M[0] - A[0])), r2(A[1] + 2 / 3 * (M[1] - A[1]))] };
  })();
  function tick(P, Q) {   // vạch nhỏ vuông góc ở giữa đoạn PQ (kí hiệu hai đoạn bằng nhau)
    var mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, dx = Q[0] - P[0], dy = Q[1] - P[1], l = Math.hypot(dx, dy), nx = -dy / l * 9, ny = dx / l * 9;
    return '<line class="tick" x1="' + r2(mx - nx) + '" y1="' + r2(my - ny) + '" x2="' + r2(mx + nx) + '" y2="' + r2(my + ny) + '" stroke="' + INK + '" stroke-width="3"/>';
  }
  var figMedian = card(triShape(MED) + line(MED.A, MED.M, false, RED) + tick(MED.B, MED.M) + tick(MED.M, MED.C) +
    '<circle class="centroid" cx="' + MED.G[0] + '" cy="' + MED.G[1] + '" r="5.5" fill="' + INK + '"/>' + T(MED.G[0] + 18, MED.G[1] + 4, 'G', '', LBL) +
    '<circle cx="' + MED.M[0] + '" cy="' + MED.M[1] + '" r="4.5" fill="' + INK + '"/>' + T(MED.M[0], MED.M[1] + 26, 'M', '', LBL), 240);
  var medianFig = fig(figMedian, 'Tam giác ABC. Đoạn AM màu đỏ nối đỉnh A với trung điểm M của cạnh BC (MB và MC có cùng kí hiệu bằng nhau). Điểm G nằm trên AM, gần M hơn A. Không ghi số đo AG hay GM.', 'Triangle ABC. The red segment AM joins A to the midpoint M of BC (MB and MC carry the same equal-length mark). Point G is on AM, closer to M than to A. AG and GM are not given.');

  /* ---------- hình q18: AH ⊥ d, B và C bên phải H, HB = 4 cm, HC = 7 cm (1 cm = 40 đơn vị) ---------- */
  var PERP = (function () { var y = 150, H = [62, y]; return { A: [62, 40], H: H, B: [H[0] + 4 * 40, y], C: [H[0] + 7 * 40, y] }; })();
  function dim(P, Q, y, label) {   // đường ghi kích thước dưới d
    return '<line x1="' + P[0] + '" y1="' + y + '" x2="' + Q[0] + '" y2="' + y + '" stroke="#475569" stroke-width="2"/>' +
      '<line x1="' + P[0] + '" y1="' + (y - 8) + '" x2="' + P[0] + '" y2="' + (y + 8) + '" stroke="#475569" stroke-width="2"/><line x1="' + Q[0] + '" y1="' + (y - 8) + '" x2="' + Q[0] + '" y2="' + (y + 8) + '" stroke="#475569" stroke-width="2"/>' +
      tag((P[0] + Q[0]) / 2, y + 8, label, 60);
  }
  var figPerp = card('<line x1="14" y1="' + PERP.H[1] + '" x2="386" y2="' + PERP.H[1] + '" stroke="' + INK + '" stroke-width="3"/>' + T(26, PERP.H[1] - 10, 'd', '', { size: 20, weight: 800, fill: INK }) +
    line(PERP.A, PERP.H, false, RED) + line(PERP.A, PERP.B, false, '#15803d') + line(PERP.A, PERP.C, false, '#7c3aed') +
    '<path d="M' + (PERP.H[0] + 12) + ',' + PERP.H[1] + ' v-12 h-12" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
    ['A', 'H', 'B', 'C'].map(function (k) { return '<circle cx="' + PERP[k][0] + '" cy="' + PERP[k][1] + '" r="4.5" fill="' + INK + '"/>'; }).join('') +
    T(PERP.A[0] - 18, PERP.A[1] + 4, 'A', '', LBL) + T(PERP.H[0] - 18, PERP.H[1] + 24, 'H', '', LBL) + T(PERP.B[0] + 14, PERP.B[1] - 10, 'B', '', LBL) + T(PERP.C[0] + 16, PERP.C[1] - 10, 'C', '', LBL) +
    dim(PERP.H, PERP.B, 182, '4 cm') + dim(PERP.H, PERP.C, 224, '7 cm'), 250);
  var perpFig = fig(figPerp, 'Đường thẳng d nằm ngang, điểm A ở phía trên d. AH vuông góc với d tại H (có kí hiệu góc vuông). B và C nằm trên d, cùng ở bên phải H; dưới d ghi HB = 4 cm và HC = 7 cm. Có vẽ các đoạn AB, AC.', 'A horizontal line d with point A above it. AH is perpendicular to d at H (right-angle mark). B and C are on d, both to the right of H; below d, HB = 4 cm and HC = 7 cm are marked. Segments AB and AC are drawn.');

  /* ---------- hình q-canal (bài m7-geo-real): kênh ngang, AB ⊥ bờ tại B, CE = BC, A, C, D thẳng hàng; 1 m = 4 đơn vị ---------- */
  var CAN = { A: [110, 30], B: [110, 126], C: [170, 126], E: [230, 126], D: [230, 222] };
  function vtick(x, y) { return '<line x1="' + x + '" y1="' + (y - 8) + '" x2="' + x + '" y2="' + (y + 8) + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  var figCanal = card('<rect x="0" y="30" width="400" height="96" fill="#bfdbfe"/><line x1="0" y1="30" x2="400" y2="30" stroke="' + BLUE + '" stroke-width="3"/><line x1="0" y1="126" x2="400" y2="126" stroke="' + BLUE + '" stroke-width="3"/>' +
    '<polygon points="' + [CAN.A, CAN.B, CAN.C].map(pt).join(' ') + '" fill="#fde68a" fill-opacity="0.6" stroke="' + INK + '" stroke-width="3"/>' +
    '<polygon points="' + [CAN.D, CAN.E, CAN.C].map(pt).join(' ') + '" fill="#fde68a" fill-opacity="0.6" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M122,126 v-12 h-12" fill="none" stroke="' + INK + '" stroke-width="2"/><path d="M218,126 v12 h12" fill="none" stroke="' + INK + '" stroke-width="2"/>' +
    vtick(140, 126) + vtick(200, 126) +
    ['A', 'B', 'C', 'D', 'E'].map(function (k) { return '<circle cx="' + CAN[k][0] + '" cy="' + CAN[k][1] + '" r="4.5" fill="' + INK + '"/>'; }).join('') +
    T(94, 54, 'A', '', LBL) + T(92, 148, 'B', '', LBL) + T(172, 108, 'C', '', LBL) + T(248, 120, 'E', '', LBL) + T(212, 232, 'D', '', LBL) +
    T(140, 154, '15 m', '', { size: 18, weight: 800, fill: INK }) + T(285, 180, 'DE = 24 m', '', { size: 18, weight: 800, fill: INK }) + T(56, 84, 'AB = ?', '', { size: 18, weight: 800, fill: RED }), 246);

  /* ---------- hình hộp chữ nhật vẽ xiên (cạnh khuất nét đứt) ---------- */
  function cuboid(x, y, L, H, dx, dy) {
    var A = [x, y], B = [x + L, y], C = [x + L, y - H], D = [x, y - H];
    var A2 = [A[0] + dx, A[1] + dy], B2 = [B[0] + dx, B[1] + dy], C2 = [C[0] + dx, C[1] + dy], D2 = [D[0] + dx, D[1] + dy];
    var s = poly([D, C, C2, D2], '#bfdbfe') + poly([B, B2, C2, C], '#93c5fd') + poly([A, B, C, D], '#dbeafe');
    s += line(A, B) + line(B, C) + line(C, D) + line(D, A) + line(B, B2) + line(C, C2) + line(D, D2) + line(B2, C2) + line(C2, D2);
    s += '<g class="hidden-edges">' + line(A, A2, true) + line(A2, B2, true) + line(A2, D2, true) + '</g>';
    return { svg: s, A: A, B: B, C: C, D: D, B2: B2 };
  }
  /* q21: hình lập phương cạnh 5 cm */
  var CUBE = cuboid(104, 214, 150, 150, 62, -42);
  var cubeFig = fig(card(CUBE.svg + T(104 + 75, 214 + 26, '5 cm', '', LBL), 240), 'Hình lập phương vẽ nghiêng, ba cạnh khuất vẽ nét đứt. Một cạnh đáy ghi 5 cm.', 'A cube drawn at an angle, with the three hidden edges dashed. One bottom edge is labelled 5 cm.');
  /* q22: hình hộp chữ nhật dài 8 cm, rộng 5 cm, cao 4 cm */
  var BOX = cuboid(66, 200, 8 * 24, 4 * 24, 84, -54);
  var boxFig = fig(card(BOX.svg + T(66 + 96, 200 + 26, '8 cm', '', LBL) + T(66 - 32, 200 - 48 + 7, '4 cm', '', LBL) + T(BOX.B[0] + 42 + 32, BOX.B[1] - 27 + 16, '5 cm', '', LBL), 236),
    'Hình hộp chữ nhật vẽ nghiêng: chiều dài đáy 8 cm, chiều rộng đáy 5 cm, chiều cao 4 cm. Ba cạnh khuất vẽ nét đứt.', 'A cuboid drawn at an angle: base length 8 cm, base width 5 cm, height 4 cm. The three hidden edges are dashed.');

  /* ---------- hình q23: lăng trụ đứng tam giác nằm ngang, đáy tam giác vuông 2 m – 1,5 m – 2,5 m, dài 3 m (1 m = 56 đơn vị) ---------- */
  var PRISM = (function () {
    var k = 56, P = [60, 200], Q = [60 + 2 * k, 200], R = [60, 200 - 1.5 * k], dx = 170, dy = -70;
    return { P: P, Q: Q, R: R, P2: [P[0] + dx, P[1] + dy], Q2: [Q[0] + dx, Q[1] + dy], R2: [R[0] + dx, R[1] + dy] };
  })();
  var figPrism = (function () {
    var p = PRISM, s = '<line x1="20" y1="200" x2="390" y2="200" stroke="#a16207" stroke-width="2" opacity="0.5"/>';
    s += poly([p.R, p.Q, p.Q2, p.R2], '#fde68a') + poly([p.P, p.Q, p.R], '#fef3c7');
    s += line(p.P, p.Q) + line(p.Q, p.R) + line(p.R, p.P) + line(p.Q, p.Q2) + line(p.R, p.R2) + line(p.Q2, p.R2);
    s += '<g class="hidden-edges">' + line(p.P, p.P2, true) + line(p.P2, p.Q2, true) + line(p.P2, p.R2, true) + '</g>';
    s += '<path d="M' + (p.P[0] + 12) + ',' + p.P[1] + ' v-12 h-12" fill="none" stroke="' + INK + '" stroke-width="2"/>';
    s += T((p.P[0] + p.Q[0]) / 2, p.P[1] + 24, '2 m', '', LBL) + T(p.P[0] - 30, (p.P[1] + p.R[1]) / 2 + 2, '1,5 m', '1.5 m', { size: 18, weight: 800, fill: INK }) +
      '<rect x="121" y="110" width="58" height="42" rx="6" fill="#fffbeb" opacity="0.92"/>' + T(150, 128, '2,5 m', '2.5 m', { size: 18, weight: 800, fill: INK }) + T((p.Q[0] + p.Q2[0]) / 2 + 26, (p.Q[1] + p.Q2[1]) / 2 + 20, '3 m', '', LBL);
    return card(s, 230);
  })();
  var prismFig = fig(figPrism, 'Hình lăng trụ đứng tam giác nằm ngang. Mặt đáy phía trước là tam giác vuông: cạnh góc vuông 2 m nằm trên mặt đất, cạnh góc vuông 1,5 m dựng đứng, cạnh huyền 2,5 m là mái. Chiều dài lăng trụ 3 m. Các cạnh khuất vẽ nét đứt.', 'A right triangular prism lying on its side. The front face is a right triangle: the 2 m leg is on the ground, the 1.5 m leg stands upright and the 2.5 m hypotenuse is the roof. The prism is 3 m long. Hidden edges are dashed.');

  /* ---------- hình tự luận bài 3: ∠B = 70°, ∠C = 50° (không ghi ∠A, không vẽ D) ---------- */
  var TRI3 = triangle(70, 50, 90, 218, 220);
  var tl3Fig = fig(card(triShape(TRI3) + angleMark(TRI3.B, TRI3.C, TRI3.A, '70°', 50) + angleMark(TRI3.C, TRI3.A, TRI3.B, '50°', 56), 244),
    'Tam giác nhọn ABC, đỉnh A ở trên, cạnh BC nằm ngang. Ghi ∠B = 70° và ∠C = 50°. Không ghi số đo ∠A và độ dài các cạnh.', 'An acute triangle ABC with A at the top and BC horizontal. ∠B = 70° and ∠C = 50° are marked. ∠A and the side lengths are not given.');

  /* ---------- câu hỏi (chép y nguyên từ tệp nguồn; "lỗi" của từng phương án sai và lời giải từng bước để ở chú thích) ---------- */
  var groups = [
    { title: { vi: 'Phần 1 · Tỉ lệ thức và đại lượng tỉ lệ (Chương VI)', en: 'Part 1 · Proportions and proportional quantities (Chapter VI)' }, items: [
      // q01 · từng bước: x = (6 · 5) : 15 = 30 : 15 = 2. Thử lại: 2/6 = 1/3 = 5/15.
      q('q01', 'compute', 'm7-proportion', 'Tìm x trong tỉ lệ thức x/6 = 5/15.', 'Find x in the proportion x/6 = 5/15.', [
        o('2', '2', 'Theo tính chất tỉ lệ thức, x = (6 · 5) : 15 = 30 : 15 = 2.', 'By the proportion property, x = (6 · 5) : 15 = 30 : 15 = 2.', true),
        o('18', '18', 'Tích chéo là x · 15 = 6 · 5, nên x = 30 : 15 = 2, không phải 6 · 15 : 5.', 'Cross-multiplying gives x · 15 = 6 · 5, so x = 30 : 15 = 2, not 6 · 15 : 5.'),   // lỗi: nhân nhầm hai số cùng vế rồi chia cho 5
        o('3', '3', '5/15 = 1/3, nên x/6 = 1/3 ⇒ x = 6 : 3 = 2, không phải 3.', '5/15 = 1/3, so x/6 = 1/3 ⇒ x = 6 : 3 = 2, not 3.'),   // lỗi: lấy 15 : 5 mà quên nhân với 6
        o('1', '1', 'x/6 = 1/3 thì x = 6 · 1/3 = 2, không phải 1.', 'If x/6 = 1/3, then x = 6 · 1/3 = 2, not 1.')   // lỗi: rút gọn 5/15 = 1/3 rồi lấy luôn tử số
      ], 'Từ x/6 = 5/15 suy ra x · 15 = 6 · 5 = 30, nên x = 30 : 15 = 2.', 'From x/6 = 5/15, we get x · 15 = 6 · 5 = 30, so x = 30 : 15 = 2.'),
      // q02 · từng bước: y = kx với k = −3 ⇒ y = −3x.
      q('q02', 'explain', 'm7-proportional', 'Đại lượng y tỉ lệ thuận với đại lượng x theo hệ số tỉ lệ k = −3. Công thức liên hệ đúng là gì?', 'Quantity y is directly proportional to x with constant k = −3. Which formula is right?', [
        o('y = −3x', 'y = −3x', 'Nếu y tỉ lệ thuận với x theo hệ số k thì y = kx, nên y = −3x.', 'Direct proportion with constant k gives y = kx, so y = −3x.', true),
        o('y = −3/x', 'y = −3/x', 'y = −3/x là công thức đại lượng tỉ lệ nghịch. Tỉ lệ thuận viết là y = −3x.', 'y = −3/x is inverse proportion. Direct proportion is y = −3x.'),   // lỗi: nhầm công thức tỉ lệ thuận với tỉ lệ nghịch
        o('y = x − 3', 'y = x − 3', 'Đại lượng tỉ lệ thuận liên hệ bằng phép nhân y = kx, không phải phép cộng hay trừ.', 'Direct proportion uses multiplication y = kx, not addition or subtraction.'),   // lỗi: dùng phép trừ thay vì phép nhân
        o('y = 3x', 'y = 3x', 'Hệ số tỉ lệ là k = −3 nên công thức phải giữ dấu trừ: y = −3x.', 'The constant is k = −3, so keep the minus sign: y = −3x.')   // lỗi: bỏ quên dấu trừ của hệ số tỉ lệ
      ], 'Theo định nghĩa, y tỉ lệ thuận với x theo hệ số tỉ lệ k = −3 thì y = −3x.', 'By definition, y directly proportional to x with k = −3 means y = −3x.'),
      // q03 · từng bước: x/3 = y/5 = 32/8 = 4 ⇒ x = 12, y = 20.
      q('q03', 'compute', 'm7-proportion', 'Tìm hai số x và y biết x/3 = y/5 và x + y = 32.', 'Find x and y given x/3 = y/5 and x + y = 32.', [
        o('x = 12; y = 20', 'x = 12; y = 20', 'Áp dụng dãy tỉ số bằng nhau: x/3 = y/5 = 32/8 = 4, nên x = 12 và y = 20.', 'Using equal ratios: x/3 = y/5 = 32/8 = 4, so x = 12 and y = 20.', true),
        o('x = 20; y = 12', 'x = 20; y = 12', 'x ứng với 3 phần (4 · 3 = 12), còn y ứng với 5 phần (4 · 5 = 20).', 'x matches 3 parts (4 · 3 = 12), and y matches 5 parts (4 · 5 = 20).'),   // lỗi: đổi ngược giá trị của x và y
        o('x = 48; y = 80', 'x = 48; y = 80', 'Dãy tỉ số bằng nhau dùng tổng: (x + y)/(3 + 5) = 32/8 = 4, không dùng hiệu 5 − 3.', 'The equal-ratios property uses the sum (x + y)/(3 + 5) = 32/8 = 4, not the difference 5 − 3.'),   // lỗi: chia 32 cho hiệu 5 − 3 = 2 thay vì tổng 3 + 5
        o('x = 16; y = 16', 'x = 16; y = 16', 'x và y tỉ lệ với 3 và 5 nên không bằng nhau. Đúng là x = 12, y = 20.', 'x and y are in the ratio 3 : 5, so they are not equal. Here x = 12, y = 20.')   // lỗi: chia đôi 32 mà bỏ qua tỉ lệ 3 : 5
      ], 'x/3 = y/5 = (x + y)/(3 + 5) = 32/8 = 4. Suy ra x = 3 · 4 = 12 và y = 5 · 4 = 20.', 'x/3 = y/5 = (x + y)/(3 + 5) = 32/8 = 4. Hence x = 12 and y = 20.'),
      // q04 · từng bước: a = 4 · 6 = 24. Với x = 8 ⇒ y = 24 : 8 = 3.
      q('q04', 'find-error', 'm7-proportional', 'Biết x và y tỉ lệ nghịch; khi x = 4 thì y = 6. Nam tính khi x = 8 thì y = 12. Nam sai ở đâu?', 'x and y are inversely proportional; when x = 4, y = 6. Nam says when x = 8, y = 12. Where is Nam wrong?', [
        o('x tăng 2 lần thì y phải giảm 2 lần, nên y = 3', 'When x doubles, y must halve, so y = 3', 'Hai đại lượng tỉ lệ nghịch có tích x · y = 24 không đổi, nên x = 8 thì y = 24 : 8 = 3.', 'Inverse proportion keeps x · y = 24 constant, so when x = 8, y = 24 : 8 = 3.', true),
        o('Khi x tăng thêm 4 thì y cũng tăng thêm 4 thành 10', 'Adding 4 to x should add 4 to y, giving 10', 'Tỉ lệ nghịch giữ tích x · y không đổi (4 · 6 = 24), không giữ hiệu hay tổng không đổi.', 'Inverse proportion keeps the product x · y = 24 constant, not the difference.'),   // lỗi: dùng quy tắc cộng thêm bằng nhau
        o('Tích x · y phải bằng 10 nên y = 10/8', 'The product x · y should be 10, so y = 10/8', 'Hệ số tỉ lệ nghịch là tích a = x · y = 4 · 6 = 24, không phải tổng 4 + 6.', 'The constant is the product a = 4 · 6 = 24, not the sum 4 + 6.'),   // lỗi: tính nhầm hệ số tỉ lệ bằng tổng 4 + 6
        o('Nam tính đúng vì x tăng 2 lần thì y tăng 2 lần', 'Nam is right since doubling x doubles y', 'x tăng 2 lần, y tăng 2 lần là tỉ lệ thuận. Với tỉ lệ nghịch thì y giảm 2 lần: y = 3.', 'Doubling both is direct proportion. For inverse proportion, y halves to 3.')   // lỗi: nhầm đại lượng tỉ lệ nghịch với tỉ lệ thuận
      ], 'Vì x và y tỉ lệ nghịch nên x · y = 4 · 6 = 24. Khi x = 8 thì y = 24 : 8 = 3.', 'Since x and y are inversely proportional, x · y = 24. When x = 8, y = 24 : 8 = 3.'),
      // q05 · từng bước: 4 · t = 6 · 8 = 48 ⇒ t = 48 : 4 = 12 (giờ).
      q('q05', 'real-world', 'm7-proportional', '6 máy bơm cùng năng suất bơm đầy hồ trong 8 giờ. Nếu dùng 4 máy như thế thì cần mấy giờ?', '6 identical pumps fill a pond in 8 hours. How many hours do 4 such pumps take?', [
        o('12 giờ', '12 hours', 'Xuất sắc! Số máy và thời gian tỉ lệ nghịch nên thời gian là (6 · 8) : 4 = 12 giờ.', 'Great! Pumps and time are inversely proportional, so time = (6 · 8) : 4 = 12 hours.', true),
        o('10 giờ', '10 hours', 'Không cộng trừ số chênh lệch. Hai đại lượng tỉ lệ nghịch nên tích số máy và số giờ bằng 48.', 'Do not add the difference of 2. The two quantities are inversely proportional, so the product of pumps and hours stays 48.'),   // lỗi: thấy giảm 2 máy nên cộng thêm 2 giờ
        o('6 giờ', '6 hours', 'Ít máy hơn thì phải bơm lâu hơn 8 giờ, không thể nhanh hơn thành 6 giờ.', 'Fewer pumps must take longer than 8 hours, not less time.'),   // lỗi: thấy giảm 2 máy nên trừ 2 giờ
        o('16 giờ', '16 hours', '3 máy mới là một nửa của 6 máy. Với 4 máy, thời gian là 48 : 4 = 12 giờ.', '3 pumps is half of 6, not 4. With 4 pumps, time is 48 : 4 = 12 hours.')   // lỗi: nhầm 4 máy là một nửa của 6 máy nên nhân đôi thời gian
      ], 'Số máy bơm và thời gian bơm đầy hồ tỉ lệ nghịch: t = (6 · 8) : 4 = 12 (giờ).', 'Number of pumps and filling time are inversely proportional: t = (6 · 8) : 4 = 12 hours.')
    ] },
    { title: { vi: 'Phần 2 · Biểu thức đại số và đa thức một biến (Chương VII)', en: 'Part 2 · Algebraic expressions and polynomials in one variable (Chapter VII)' }, items: [
      // q06 · từng bước: 3 · 4 − 2 · (−1) = 12 − (−2) = 14.
      q('q06', 'compute', 'm7-algebraic-expressions', 'Giá trị của biểu thức 3x − 2y tại x = 4 và y = −1 là bao nhiêu?', 'What is the value of 3x − 2y when x = 4 and y = −1?', [
        o('14', '14', 'Thay số vào: 3 · 4 − 2 · (−1) = 12 + 2 = 14.', 'Substituting gives 3 · 4 − 2 · (−1) = 12 + 2 = 14.', true),
        o('10', '10', 'Tích của hai số âm là số dương: −2 · (−1) = +2, nên 12 + 2 = 14.', 'The product of two negatives is positive: −2 · (−1) = +2, giving 12 + 2 = 14.'),   // lỗi: sai dấu khi tính −2 · (−1)
        o('13', '13', 'Biểu thức có −2y chứ không phải −y. Con phải tính −2 · (−1) = +2 rồi cộng với 12 để được 14.', 'The term is −2y, not −y. Compute −2 · (−1) = +2 and add to 12 to get 14.'),   // lỗi: quên nhân hệ số 2 với y
        o('−11', '−11', 'Con đã thay nhầm x = −1 và y = 4. Phải thay x = 4 vào 3x (12) và y = −1 vào −2y (+2).', 'You swapped x and y. Put x = 4 into 3x (12) and y = −1 into −2y (+2).')   // lỗi: thay nhầm x và y cho nhau
      ], 'Thay x = 4, y = −1 vào biểu thức: 3 · 4 − 2 · (−1) = 12 + 2 = 14.', 'Substitute x = 4 and y = −1: 3 · 4 − 2 · (−1) = 12 + 2 = 14.'),
      // q07 · từng bước: P(x) = −5x³ + 4x² + 2x − 7 ⇒ bậc 3, hệ số cao nhất −5.
      q('q07', 'explain', 'm7-polynomial', 'Bậc và hệ số cao nhất của đa thức P(x) = 4x² − 5x³ + 2x − 7 lần lượt là bao nhiêu?', 'What are the degree and leading coefficient of P(x) = 4x² − 5x³ + 2x − 7?', [
        o('Bậc 3, hệ số cao nhất −5', 'Degree 3, leading coefficient −5', 'Hạng tử có bậc cao nhất là −5x³, nên bậc là 3 và hệ số cao nhất là −5.', 'The highest-degree term is −5x³, so degree is 3 and leading coefficient is −5.', true),
        o('Bậc 3, hệ số cao nhất 5', 'Degree 3, leading coefficient 5', 'Dấu trừ đứng trước 5x³ thuộc về hệ số của hạng tử đó, nên hệ số cao nhất là −5.', 'The minus sign belongs to −5x³, so the leading coefficient is −5, not 5.'),   // lỗi: quên dấu trừ của hệ số −5
        o('Bậc 2, hệ số cao nhất 4', 'Degree 2, leading coefficient 4', 'Đa thức chưa sắp xếp giảm dần theo luỹ thừa. Số mũ lớn nhất là 3 ở hạng tử −5x³.', 'The polynomial is not ordered yet. The highest exponent is 3 in −5x³.'),   // lỗi: lấy số hạng đứng đầu mà chưa tìm số mũ lớn nhất
        o('Bậc 3, hệ số cao nhất −7', 'Degree 3, leading coefficient −7', '−7 là hệ số tự do (bậc 0). Hệ số cao nhất đi với x³ là −5.', '−7 is the constant term. The leading coefficient goes with x³, which is −5.')   // lỗi: nhầm hệ số cao nhất với hệ số tự do
      ], 'Sắp xếp P(x) = −5x³ + 4x² + 2x − 7. Vậy bậc của P(x) là 3 và hệ số cao nhất là −5.', 'In standard form, P(x) = −5x³ + 4x² + 2x − 7, so its degree is 3 and leading coefficient is −5.'),
      // q08 · từng bước: 2x + 6 = 0 ⇒ 2x = −6 ⇒ x = −3.
      q('q08', 'compute', 'm7-polynomial', 'Số nào sau đây là nghiệm của đa thức Q(x) = 2x + 6?', 'Which number is a root of the polynomial Q(x) = 2x + 6?', [
        o('−3', '−3', 'Thay x = −3 ta có Q(−3) = 2 · (−3) + 6 = 0.', 'Substituting x = −3 gives Q(−3) = 2 · (−3) + 6 = 0.', true),
        o('3', '3', 'Thay x = 3 ta được 2 · 3 + 6 = 12 ≠ 0. Khi chuyển +6 sang vế phải phải đổi thành −6.', 'At x = 3, 2 · 3 + 6 = 12 ≠ 0. Moving +6 to the right changes it to −6.'),   // lỗi: chuyển vế quên đổi dấu
        o('−6', '−6', '2x = −6 thì x = −6 : 2 = −3. Thay −6 vào cho kết quả −6 ≠ 0.', 'From 2x = −6, divide by 2 to get −3. Substituting −6 gives −6 ≠ 0.'),   // lỗi: quên chia cho hệ số 2
        o('−1/3', '−1/3', 'Cần lấy −6 chia cho 2 để tìm x, không lấy 2 chia cho −6.', 'Divide −6 by 2 to find x, not 2 by −6.')   // lỗi: chia ngược 2 cho −6
      ], 'Nghiệm của Q(x) thỏa mãn 2x + 6 = 0 ⇒ 2x = −6 ⇒ x = −3.', 'A root satisfies 2x + 6 = 0 ⇒ 2x = −6 ⇒ x = −3.'),
      // q09 · từng bước: (2 − 1)x² + (−3 − 5)x + (1 − (−4)) = x² − 8x + 5.
      q('q09', 'compute', 'm7-polynomial-operations', 'Cho A(x) = 2x² − 3x + 1 và B(x) = x² + 5x − 4. Đa thức A(x) − B(x) là gì?', 'Given A(x) = 2x² − 3x + 1 and B(x) = x² + 5x − 4, what is A(x) − B(x)?', [
        o('x² − 8x + 5', 'x² − 8x + 5', 'Đổi dấu toàn bộ B(x) rồi cộng: (2 − 1)x² + (−3 − 5)x + (1 + 4) = x² − 8x + 5.', 'Flip all signs of B(x) and combine: (2 − 1)x² + (−3 − 5)x + (1 + 4) = x² − 8x + 5.', true),
        o('x² + 2x − 3', 'x² + 2x − 3', 'Bỏ dấu ngoặc có dấu trừ phía trước thì phải đổi dấu cả +5x thành −5x và −4 thành +4.', 'Removing parentheses after a minus flips both +5x to −5x and −4 to +4.'),   // lỗi: quên đổi dấu hai hạng tử sau của B(x)
        o('x² − 8x − 3', 'x² − 8x − 3', 'Hạng tử tự do là 1 − (−4) = 1 + 4 = +5, không phải 1 − 4 = −3.', 'The constant term is 1 − (−4) = 1 + 4 = +5, not 1 − 4 = −3.'),   // lỗi: quên đổi dấu hạng tử −4 của B(x)
        o('3x² + 2x − 3', '3x² + 2x − 3', 'Đề yêu cầu tìm hiệu A(x) − B(x), không phải tổng A(x) + B(x).', 'The question asks for the difference A(x) − B(x), not the sum A(x) + B(x).')   // lỗi: cộng hai đa thức thay vì trừ
      ], 'A(x) − B(x) = 2x² − 3x + 1 − x² − 5x + 4 = x² − 8x + 5.', 'A(x) − B(x) = 2x² − 3x + 1 − x² − 5x + 4 = x² − 8x + 5.'),
      // q10 · từng bước: 6x³ : (3x) − 9x² : (3x) + 3x : (3x) = 2x² − 3x + 1.
      q('q10', 'compute', 'm7-polynomial-division', 'Thương của phép chia (6x³ − 9x² + 3x) : (3x) là đa thức nào?', 'What is the quotient of (6x³ − 9x² + 3x) : (3x)?', [
        o('2x² − 3x + 1', '2x² − 3x + 1', 'Chia từng hạng tử cho 3x: 6x³ : 3x = 2x², −9x² : 3x = −3x, 3x : 3x = 1.', 'Divide each term by 3x: 2x², −3x, and +1.', true),
        o('2x² − 3x', '2x² − 3x', '3x chia cho 3x bằng 1, không bằng 0. Con không được bỏ số hạng +1.', '3x divided by 3x is 1, not 0. Do not drop the +1 term.'),   // lỗi: bỏ quên kết quả 3x : 3x = 1
        o('2x³ − 3x² + x', '2x³ − 3x² + x', 'Khi chia cho 3x, số mũ của biến x ở mỗi hạng tử đều giảm đi 1 đơn vị.', 'Dividing by 3x reduces the exponent of x in every term by 1.'),   // lỗi: chỉ chia hệ số mà quên trừ số mũ của x
        o('2x² + 3x + 1', '2x² + 3x + 1', '−9x² : (3x) = −3x, dấu trừ vẫn giữ nguyên.', '−9x² : (3x) = −3x; keep the minus sign.')   // lỗi: chia −9x² cho 3x quên giữ dấu trừ
      ], 'Chia từng hạng tử của đa thức cho đơn thức 3x, ta được 2x² − 3x + 1.', 'Dividing each term by 3x gives 2x² − 3x + 1.'),
      // q11 · từng bước: −2x · (3x − 5) = −6x² + 10x.
      q('q11', 'find-error', 'm7-polynomial-operations', 'Mai tính −2x · (3x − 5) = −6x² − 10x. Mai sai ở chỗ nào?', 'Mai calculates −2x · (3x − 5) = −6x² − 10x. Where is Mai\'s mistake?', [
        o('Nhân −2x với −5 phải ra +10x, không phải −10x', 'Multiplying −2x by −5 gives +10x, not −10x', 'Hai số âm nhân nhau ra số dương: (−2x) · (−5) = +10x, nên kết quả là −6x² + 10x.', 'A negative times a negative is positive: (−2x) · (−5) = +10x, giving −6x² + 10x.', true),
        o('−2x · 3x phải bằng −6x', '−2x · 3x should be −6x', 'x · x = x², nên −2x · 3x = −6x² là đúng. Mai chỉ sai dấu ở hạng tử thứ hai.', 'x · x = x², so −6x² is right. Mai\'s mistake is the sign of the second term.'),   // lỗi: quên nhân biến x · x = x²
        o('Phải cộng −2x + 3x trước khi nhân với −5', 'Add −2x + 3x before multiplying by −5', 'Cần nhân −2x với từng hạng tử trong ngoặc, không gộp −2x với 3x.', 'Distribute −2x to each term inside the parentheses instead of adding −2x + 3x.'),   // lỗi: không dùng tính chất phân phối của phép nhân
        o('Mai làm đúng vì dấu trừ đặt ngoài ngoặc', 'Mai is right because of the minus outside', 'Dấu trừ ngoài ngoặc nhân với dấu trừ của −5 thành dấu cộng: +10x.', 'The minus outside times the minus on −5 makes a plus: +10x.')   // lỗi: nhầm quy tắc nhân hai số âm
      ], 'Áp dụng tính chất phân phối: (−2x) · 3x + (−2x) · (−5) = −6x² + 10x.', 'Distributing gives (−2x) · 3x + (−2x) · (−5) = −6x² + 10x.')
    ] },
    { title: { vi: 'Phần 3 · Biến cố và xác suất (Chương VIII)', en: 'Part 3 · Events and probability (Chapter VIII)' }, items: [
      // q12 · từng bước: Tập kết quả {1; 2; 3; 4; 5; 6} không có phần tử > 6 ⇒ biến cố không thể.
      q('q12', 'explain', 'm7-probability', 'Gieo một con xúc xắc 6 mặt cân đối. Biến cố "Số chấm xuất hiện lớn hơn 6" thuộc loại nào?', 'Roll a fair 6-sided die. What type of event is "Rolling a number greater than 6"?', [
        o('Biến cố không thể', 'Impossible event', 'Xúc xắc chỉ có các mặt từ 1 đến 6 chấm nên không bao giờ lớn hơn 6.', 'A standard die only has faces 1 to 6, so greater than 6 can never happen.', true),
        o('Biến cố chắc chắn', 'Certain event', 'Biến cố chắc chắn là biến cố luôn xảy ra, còn số chấm lớn hơn 6 không bao giờ xảy ra.', 'A certain event always happens, whereas rolling above 6 can never happen.'),   // lỗi: nhầm ngược giữa biến cố chắc chắn và không thể
        o('Biến cố ngẫu nhiên', 'Random event', 'Biến cố ngẫu nhiên phải có khả năng xảy ra. Mặt lớn hơn 6 không tồn tại trên xúc xắc 6 mặt.', 'A random event must be able to happen. No face on a 6-sided die is over 6.'),   // lỗi: nghĩ mọi biến cố khi gieo xúc xắc đều là ngẫu nhiên
        o('Biến cố có xác suất 1/6', 'An event with probability 1/6', 'Ra đúng 6 chấm mới có xác suất 1/6. Lớn hơn 6 là biến cố không thể (xác suất bằng 0).', 'Rolling exactly 6 has probability 1/6. Greater than 6 is impossible (probability 0).')   // lỗi: nhầm "lớn hơn 6" với "bằng 6"
      ], 'Các kết quả có thể là 1, 2, 3, 4, 5, 6, không có số nào lớn hơn 6, nên đây là biến cố không thể.', 'Possible outcomes are 1 to 6; none is greater than 6, so it is an impossible event.'),
      // q13 · từng bước: Số kết quả đồng khả năng: 5. Số kết quả thuận lợi (số chẵn): 2 ⇒ P = 2/5.
      q('q13', 'compute', 'm7-probability', 'Hộp có 5 thẻ ghi số 1; 2; 3; 4; 5. Rút ngẫu nhiên 1 thẻ. Xác suất rút được thẻ ghi số chẵn là bao nhiêu?', 'A box has 5 cards numbered 1, 2, 3, 4, 5. Draw 1 card at random. What is the probability of an even number?', [
        o('2/5', '2/5', 'Có 2 số chẵn (2 và 4) trong 5 kết quả đồng khả năng, nên xác suất là 2/5.', 'There are 2 even numbers (2 and 4) out of 5 equally likely cards, so 2/5.', true),
        o('3/5', '3/5', '3/5 là xác suất rút được số lẻ (1, 3, 5). Số chẵn chỉ có 2 thẻ là 2 và 4.', '3/5 is the probability of an odd number (1, 3, 5). Only 2 and 4 are even.'),   // lỗi: đếm nhầm sang số lượng thẻ ghi số lẻ
        o('1/5', '1/5', 'Có tới 2 thẻ chẵn là số 2 và số 4, nên xác suất là 2/5.', 'There are 2 even cards (2 and 4), so the probability is 2/5.'),   // lỗi: chỉ tính 1 kết quả thuận lợi
        o('1/2', '1/2', 'Từ 1 đến 5 có 2 số chẵn và 3 số lẻ, không bằng nhau. Xác suất là 2/5.', 'From 1 to 5 there are 2 even and 3 odd numbers, not equal halves. So 2/5.')   // lỗi: nghĩ chẵn và lẻ luôn chiếm một nửa dù tổng số thẻ là 5
      ], 'Có 5 kết quả đồng khả năng, trong đó 2 kết quả thuận lợi (2 và 4), nên xác suất là 2/5.', 'Out of 5 equally likely outcomes, 2 are even (2 and 4), giving probability 2/5.'),
      // q14 · từng bước: Số ô không trúng: 8 − 3 = 5. Xác suất: 5/8.
      q('q14', 'real-world', 'm7-probability', 'Vòng quay may mắn trên hình chia thành 8 hình quạt bằng nhau. Xác suất kim chỉ vào ô không trúng thưởng là bao nhiêu?', 'The spinner is split into 8 equal sectors. What is the probability of landing on a non-prize sector?', [
        o('5/8', '5/8', 'Có 5 ô không trúng thưởng trong 8 ô bằng nhau, nên xác suất là 5/8.', 'There are 5 non-prize sectors out of 8 equal sectors, so 5/8.', true),
        o('3/8', '3/8', '3/8 là xác suất trúng thưởng. Đề hỏi ô không trúng thưởng, có 8 − 3 = 5 ô.', '3/8 is the chance of winning a prize. Non-prize sectors are 8 − 3 = 5, so 5/8.'),   // lỗi: tính xác suất trúng thưởng thay vì không trúng thưởng
        o('3/5', '3/5', 'Mẫu số của xác suất phải là tổng số kết quả đồng khả năng (8 ô), không phải 5.', 'The denominator must be the total number of equal sectors (8), not 5.'),   // lỗi: chia số ô trúng cho số ô không trúng
        o('1/8', '1/8', 'Có 5 ô không trúng thưởng bằng nhau, nên xác suất là 5/8, không phải 1/8.', 'There are 5 equal non-prize sectors, giving 5/8, not 1/8.')   // lỗi: chỉ tính 1 ô đơn lẻ
      ], 'Trên vòng quay có 5 ô không trúng thưởng trong 8 ô đồng khả năng, nên xác suất là 5/8.', 'There are 5 non-prize sectors out of 8 equally likely sectors, so the probability is 5/8.',
        spinFig)
    ] },
    { title: { vi: 'Phần 4 · Quan hệ giữa các yếu tố trong tam giác (Chương IX)', en: 'Part 4 · Relations between the parts of a triangle (Chapter IX)' }, items: [
      // q15 · từng bước: ∠A (80°) > ∠B (60°) > ∠C (40°) ⇒ BC > AC > AB. Cạnh lớn nhất là BC.
      q('q15', 'compute', 'm7-triangle-sides', 'Quan sát ΔABC trên hình. Cạnh nào có độ dài lớn nhất?', 'Look at ΔABC in the picture. Which side is the longest?', [
        o('BC', 'BC', 'Cạnh đối diện với góc lớn nhất (∠A = 80°) là cạnh lớn nhất, tức cạnh BC.', 'The side opposite the largest angle (∠A = 80°) is longest, which is BC.', true),
        o('AB', 'AB', 'Cạnh AB đối diện ∠C = 40° (góc nhỏ nhất), nên AB là cạnh ngắn nhất.', 'Side AB is opposite the smallest angle ∠C = 40°, so AB is the shortest side.'),   // lỗi: chọn cạnh đối diện góc nhỏ nhất
        o('AC', 'AC', 'AC đối diện ∠B = 60°. Cạnh đối diện góc lớn nhất ∠A = 80° là BC.', 'AC is opposite ∠B = 60°. The side opposite the largest angle ∠A = 80° is BC.'),   // lỗi: chọn cạnh kề góc lớn nhất thay vì cạnh đối diện
        o('Ba cạnh bằng nhau', 'All three sides are equal', 'Ba góc có số đo khác nhau (80°, 60°, 40°) nên ba cạnh không thể bằng nhau.', 'The three angles are all different (80°, 60°, 40°), so the sides cannot be equal.')   // lỗi: không liên hệ số đo góc với độ dài cạnh
      ], 'Trong một tam giác, cạnh đối diện góc lớn hơn thì lớn hơn. Vì ∠A lớn nhất nên BC lớn nhất.', 'In a triangle, the longest side is opposite the largest angle. Since ∠A is largest, BC is longest.',
        tri15Fig),
      // q16 · từng bước: Kiểm tra tổng hai cạnh nhỏ: 5 + 7 = 12 > 10 (thỏa mãn); các bộ khác đều ≤ cạnh lớn nhất.
      q('q16', 'explain', 'm7-triangle-sides', 'Bộ ba độ dài nào sau đây có thể là độ dài ba cạnh của một tam giác?', 'Which set of three lengths can form the sides of a triangle?', [
        o('5 cm; 7 cm; 10 cm', '5 cm; 7 cm; 10 cm', 'Tổng hai cạnh nhỏ là 5 + 7 = 12 > 10 nên thỏa mãn bất đẳng thức tam giác.', 'The two shorter sides sum to 5 + 7 = 12 > 10, satisfying the triangle inequality.', true),
        o('3 cm; 4 cm; 7 cm', '3 cm; 4 cm; 7 cm', '3 + 4 = 7, không lớn hơn 7, nên ba đoạn thẳng sẽ thẳng hàng và không tạo tam giác.', '3 + 4 = 7, not greater than 7, so the segments lie flat and cannot form a triangle.'),   // lỗi: nghĩ tổng hai cạnh bằng cạnh thứ ba vẫn tạo thành tam giác
        o('2 cm; 5 cm; 9 cm', '2 cm; 5 cm; 9 cm', '2 + 5 = 7 < 9, hai cạnh ngắn không đủ dài để nối tới nhau.', '2 + 5 = 7 < 9, so the two shorter sides cannot meet.'),   // lỗi: quên kiểm tra tổng hai cạnh nhỏ với cạnh lớn nhất
        o('4 cm; 4 cm; 9 cm', '4 cm; 4 cm; 9 cm', 'Dù có hai cạnh 4 cm bằng nhau, nhưng 4 + 4 = 8 < 9 nên không tạo được tam giác.', 'Even with two equal 4 cm sides, 4 + 4 = 8 < 9, so no triangle can be formed.')   // lỗi: thấy có hai cạnh bằng nhau nên tưởng lập được tam giác cân
      ], 'Theo bất đẳng thức tam giác, tổng độ dài hai cạnh nhỏ phải lớn hơn cạnh lớn nhất: 5 + 7 > 10.', 'By the triangle inequality, the sum of the two shorter sides must exceed the longest: 5 + 7 > 10.'),
      // q17 · từng bước: AG = 2/3 · AM = 2/3 · 12 = 8 (cm).
      q('q17', 'compute', 'm7-triangle-medians-bisectors', 'Trong ΔABC có trung tuyến AM = 12 cm và trọng tâm G như hình vẽ. Độ dài đoạn AG bằng bao nhiêu?', 'In ΔABC, median AM = 12 cm and G is the centroid as shown. What is the length of AG?', [
        o('8 cm', '8 cm', 'Trọng tâm cách đỉnh bằng 2/3 độ dài trung tuyến: AG = 2/3 · 12 = 8 cm.', 'The centroid is 2/3 of the median from the vertex: AG = 2/3 · 12 = 8 cm.', true),
        o('4 cm', '4 cm', '4 cm là độ dài đoạn GM (từ trọng tâm đến trung điểm M). Đoạn AG dài gấp đôi: 8 cm.', '4 cm is GM (centroid to midpoint). AG is twice as long: 8 cm.'),   // lỗi: tính nhầm đoạn GM = 1/3 · AM thay vì AG
        o('6 cm', '6 cm', 'Trọng tâm chia trung tuyến theo tỉ lệ 2 : 1, không chia đôi. AG = 2/3 · 12 = 8 cm.', 'The centroid splits the median in a 2 : 1 ratio, not in half. AG = 2/3 · 12 = 8 cm.'),   // lỗi: nhầm trọng tâm G là trung điểm của AM
        o('9 cm', '9 cm', 'Tỉ số đúng là AG/AM = 2/3, không phải 3/4. Nên AG = 2/3 · 12 = 8 cm.', 'The ratio is AG/AM = 2/3, not 3/4. Thus AG = 2/3 · 12 = 8 cm.')   // lỗi: nhầm tỉ số 2/3 thành 3/4
      ], 'Vì G là trọng tâm ΔABC nên AG = 2/3 · AM = 2/3 · 12 = 8 (cm).', 'Since G is the centroid of ΔABC, AG = 2/3 · AM = 2/3 · 12 = 8 cm.',
        medianFig),
      // q18 · từng bước: AH ⊥ d ⇒ AH < AB. Trong ΔAHB vuông tại H có ∠ABH < 90° ⇒ ∠ABC > 90° (kề bù) ⇒ trong ΔABC có AC > AB. Vậy AH < AB < AC.
      q('q18', 'compute', 'm7-triangle-sides', 'Từ điểm A ngoài đường thẳng d, kẻ đường vuông góc AH và hai đường xiên AB, AC như hình. Khẳng định nào đúng?', 'From point A outside line d, perpendicular AH and oblique segments AB, AC are drawn as shown. Which statement is true?', [
        o('AH < AB < AC', 'AH < AB < AC', 'AH vuông góc nên ngắn nhất. ∠ABC là góc tù nên trong ΔABC cạnh đối diện AC lớn hơn AB.', 'Perpendicular AH is shortest. ∠ABC is obtuse, so in ΔABC its opposite side AC is longer than AB.', true),
        o('AC < AB < AH', 'AC < AB < AH', 'Đường vuông góc luôn là đường ngắn nhất từ A đến d, không thể dài nhất.', 'The perpendicular is always the shortest path from A to d, never the longest.'),   // lỗi: đảo ngược thứ tự độ dài đường vuông góc và đường xiên
        o('AB < AH < AC', 'AB < AH < AC', 'Mọi đường xiên đều dài hơn đường vuông góc, nên AH < AB.', 'Every oblique segment is longer than the perpendicular, so AH < AB.'),   // lỗi: nhầm đường xiên gần H ngắn hơn đường vuông góc
        o('AB = AC', 'AB = AC', 'Trong ΔABC, ∠ABC là góc tù (lớn nhất) nên cạnh đối diện AC lớn hơn AB.', 'In ΔABC, ∠ABC is obtuse (the largest angle), so its opposite side AC is longer than AB.')   // lỗi: nghĩ hai đường xiên từ cùng một điểm luôn bằng nhau
      ], 'Đường vuông góc AH ngắn nhất nên AH < AB. Trong ΔABC, ∠ABC là góc tù nên cạnh đối diện AC > AB.', 'Perpendicular AH is shortest, so AH < AB. In ΔABC, ∠ABC is obtuse, so its opposite side AC > AB.',
        perpFig),
      // q19 · từng bước: Cách đều 3 đỉnh là giao điểm 3 đường trung trực, không phải trực tâm (giao 3 đường cao).
      q('q19', 'find-error', 'm7-triangle-perpendicular-altitudes', 'Trong ΔABC không đều, Linh nói trực tâm luôn cách đều ba đỉnh A, B, C. Linh sai ở đâu?', 'In a non-equilateral ΔABC, Linh says the orthocentre is always equidistant from A, B, and C. Where is she wrong?', [
        o('Giao điểm ba đường trung trực mới cách đều ba đỉnh', 'The intersection of the three perpendicular bisectors is equidistant from the three vertices', 'Giao điểm ba đường trung trực cách đều ba đỉnh, còn trực tâm là giao điểm ba đường cao.', 'The perpendicular bisectors meet equidistant from the vertices; the orthocentre is where altitudes meet.', true),
        o('Trọng tâm mới luôn cách đều ba đỉnh', 'The centroid is always equidistant from the three vertices', 'Trọng tâm chia mỗi trung tuyến theo tỉ lệ 2 : 1, không cách đều ba đỉnh trong tam giác thường.', 'The centroid divides medians 2 : 1 and is not equidistant from vertices in a general triangle.'),   // lỗi: nhầm tính chất trọng tâm với giao điểm ba đường trung trực
        o('Trực tâm luôn cách đều ba cạnh tam giác', 'The orthocentre is always equidistant from the three sides', 'Giao điểm ba đường phân giác mới cách đều ba cạnh, không phải trực tâm.', 'The angle bisectors meet equidistant from the three sides, not the orthocentre.'),   // lỗi: nhầm trực tâm với giao điểm ba đường phân giác
        o('Linh nói đúng với mọi tam giác', 'Linh is right for every triangle', 'Chỉ ở tam giác đều các điểm đặc biệt mới trùng nhau; trong tam giác không đều, trực tâm không cách đều ba đỉnh.', 'Only in an equilateral triangle do those points coincide; otherwise the orthocentre is not equidistant from vertices.')   // lỗi: đánh đồng tính chất tam giác đều cho mọi tam giác
      ], 'Giao điểm ba đường trung trực cách đều ba đỉnh; trong tam giác không đều, trực tâm không có tính chất này.', 'The perpendicular bisectors\' intersection is equidistant from the vertices; the orthocentre is not in a non-equilateral triangle.'),
      // q20 · từng bước: Điểm cách đều ba cạnh của tam giác là giao điểm ba đường phân giác.
      q('q20', 'real-world', 'm7-triangle-medians-bisectors', 'Ba con đường thẳng tạo thành ΔABC. Muốn đặt trạm cứu hộ I bên trong tam giác sao cho cách đều cả ba con đường, điểm I là giao điểm của ba đường nào?', 'Three straight roads form ΔABC. To place a rescue station I inside the triangle equidistant from all three roads, which three lines meet at I?', [
        o('Ba đường phân giác của ΔABC', 'The three angle bisectors of ΔABC', 'Xuất sắc! Giao điểm ba đường phân giác nằm trong tam giác và cách đều cả ba cạnh.', 'Great! The three angle bisectors meet inside the triangle at a point equidistant from all three sides.', true),
        o('Ba đường trung trực của ΔABC', 'The three perpendicular bisectors of ΔABC', 'Giao điểm ba đường trung trực cách đều ba ngã ba (ba đỉnh), không cách đều ba con đường (ba cạnh).', 'Perpendicular bisectors give a point equidistant from the three vertices, not the three sides.'),   // lỗi: nhầm cách đều ba cạnh với cách đều ba đỉnh
        o('Ba đường trung tuyến của ΔABC', 'The three medians of ΔABC', 'Trọng tâm là giao điểm ba đường trung tuyến, không có tính chất cách đều ba cạnh.', 'The centroid (where medians meet) is not equidistant from the three sides.'),   // lỗi: nhầm tính chất trọng tâm
        o('Ba đường cao của ΔABC', 'The three altitudes of ΔABC', 'Giao điểm ba đường cao là trực tâm, không cách đều ba cạnh tam giác.', 'The orthocentre (where altitudes meet) is not equidistant from the three sides.')   // lỗi: nhầm trực tâm với điểm cách đều ba cạnh
      ], 'Ba con đường ứng với ba cạnh của ΔABC. Điểm cách đều ba cạnh là giao điểm ba đường phân giác.', 'The three roads are the triangle\'s sides. The point equidistant from all three sides is where the angle bisectors meet.'),
      // q-canal · bài m7-geo-real (đo gián tiếp, ôn kiến thức tam giác bằng nhau của Chương IV đặt trong Chương IX).
      q('m7-gr-canal', 'real-world', 'm7-geo-real', 'Đo bề rộng kênh AB bằng ΔABC và ΔDEC vuông tại B, E, có BC = EC = 15 m, A, C, D thẳng hàng. Biết DE = 24 m, tìm AB.', 'To measure canal width AB, students build ΔABC and ΔDEC with right angles at B and E, BC = EC = 15 m, and A, C, D in a line. DE = 24 m. Find AB.', [
        o('15 m', '15 m', '15 m là đoạn BC dọc bờ kênh. Bề rộng kênh AB bằng cạnh tương ứng DE = 24 m.', '15 m is BC along the bank. The width AB matches DE = 24 m.'),
        o('39 m', '39 m', 'Không cộng hai cạnh lại. Từ ΔABC = ΔDEC ta suy ra ngay AB = DE = 24 m.', 'Do not add 15 and 24. Congruence gives AB = DE = 24 m directly.'),
        o('12 m', '12 m', 'Hai tam giác bằng nhau nên AB bằng đúng DE = 24 m, không chia đôi.', 'The triangles are congruent, so AB = DE = 24 m, not half of it.'),
        o('24 m', '24 m', 'Đúng. ΔABC = ΔDEC nên AB = DE = 24 m.', 'Correct. ΔABC = ΔDEC, so AB = DE = 24 m.', true)
      ], 'Ta có ∠B = ∠E = 90°, BC = EC và ∠ACB = ∠DCE (đối đỉnh), nên ΔABC = ΔDEC (g.c.g), suy ra AB = DE = 24 m.', 'With ∠B = ∠E = 90°, BC = EC and vertical angles at C, ΔABC = ΔDEC (ASA), so AB = DE = 24 m.',
        fig(figCanal, 'Kênh nước nằm ngang. A ở bờ trên, B ở bờ dưới, AB vuông góc với bờ. C trên bờ dưới, BC = CE = 15 m (hai vạch bằng nhau). E trên bờ dưới, ED vuông góc với bờ, D ở dưới bờ, DE = 24 m. A, C, D thẳng hàng. AB ghi dấu hỏi.', 'A horizontal canal. A on the far bank, B on the near bank, AB perpendicular to the bank. C on the near bank with BC = CE = 15 m (equal tick marks). ED is perpendicular to the bank, D below it, DE = 24 m. A, C, D are in a line. AB is marked with a question mark.'))
    ] },
    { title: { vi: 'Phần 5 · Một số hình khối trong thực tiễn (Chương X)', en: 'Part 5 · 3D shapes in everyday life (Chapter X)' }, items: [
      // q21 · từng bước: V = 5³ = 5 · 5 · 5 = 125 (cm³).
      q('q21', 'compute', 'm7-prisms', 'Hình lập phương có cạnh 5 cm như hình vẽ. Thể tích của hình lập phương đó là bao nhiêu?', 'A cube has edge length 5 cm as shown. What is its volume?', [
        o('125 cm³', '125 cm³', 'Thể tích hình lập phương là a³ = 5³ = 5 · 5 · 5 = 125 cm³.', 'The volume of a cube is a³ = 5³ = 5 · 5 · 5 = 125 cm³.', true),
        o('150 cm³', '150 cm³', '6 · 5² = 150 cm² là diện tích toàn phần. Thể tích phải tính 5³ = 125 cm³.', '6 · 5² = 150 cm² is total surface area. Volume is 5³ = 125 cm³.'),   // lỗi: tính nhầm sang diện tích toàn phần 6 · 5²
        o('100 cm³', '100 cm³', '4 · 5² = 100 cm² là diện tích xung quanh. Thể tích là 5 · 5 · 5 = 125 cm³.', '4 · 5² = 100 cm² is lateral area. Volume is 5 · 5 · 5 = 125 cm³.'),   // lỗi: tính nhầm sang diện tích xung quanh 4 · 5²
        o('25 cm³', '25 cm³', '5² = 25 cm² mới là diện tích một mặt đáy. Cần nhân thêm chiều cao 5 cm để ra 125 cm³.', '5² = 25 cm² is just one face. Multiply by the height 5 cm to get 125 cm³.')   // lỗi: chỉ tính diện tích một mặt 5²
      ], 'Thể tích hình lập phương cạnh a là V = a³. Với a = 5 cm, ta có V = 5³ = 125 (cm³).', 'Cube volume is V = a³. For a = 5 cm, V = 5³ = 125 cm³.',
        cubeFig),
      // q22 · từng bước: Chu vi đáy: 2 · (8 + 5) = 26 (cm). Diện tích xung quanh: 26 · 4 = 104 (cm²).
      q('q22', 'compute', 'm7-prisms', 'Tính diện tích xung quanh của hình hộp chữ nhật trên hình.', 'Find the lateral surface area of the rectangular prism in the picture.', [
        o('104 cm²', '104 cm²', 'Diện tích xung quanh bằng chu vi đáy nhân chiều cao: 2 · (8 + 5) · 4 = 104 cm².', 'Lateral area is base perimeter times height: 2 · (8 + 5) · 4 = 104 cm².', true),
        o('160 cm²', '160 cm²', '8 · 5 · 4 = 160 cm³ là thể tích. Diện tích xung quanh là 2 · (8 + 5) · 4 = 104 cm².', '8 · 5 · 4 = 160 cm³ is the volume. Lateral area is 2 · (8 + 5) · 4 = 104 cm².'),   // lỗi: tính nhầm sang thể tích 8 · 5 · 4
        o('52 cm²', '52 cm²', '(8 + 5) · 4 = 52 cm² mới là diện tích hai mặt bên. Hình hộp có bốn mặt bên nên nhân 2 được 104 cm².', '(8 + 5) · 4 = 52 cm² is only two side faces. Double it for all four side faces: 104 cm².'),   // lỗi: quên nhân 2 khi tính chu vi đáy
        o('184 cm²', '184 cm²', '184 cm² đã cộng thêm hai đáy 2 · 40 = 80 cm². Diện tích xung quanh chỉ gồm 4 mặt bên: 104 cm².', '184 cm² includes the top and bottom bases. Lateral area uses only the 4 side faces: 104 cm².')   // lỗi: tính nhầm sang diện tích toàn phần (cộng thêm hai đáy)
      ], 'Diện tích xung quanh hình hộp chữ nhật là S = 2 · (8 + 5) · 4 = 104 (cm²).', 'Lateral surface area is S = 2 · (8 + 5) · 4 = 104 cm².',
        boxFig),
      // q23 · từng bước: C đáy = 2 + 1,5 + 2,5 = 6 (m). S xung quanh = 6 · 3 = 18 (m²).
      q('q23', 'real-world', 'm7-prisms', 'Hình lăng trụ đứng tam giác có các kích thước như hình vẽ. Tính diện tích xung quanh của hình lăng trụ đứng đó.', 'A right triangular prism has the dimensions shown. Find the lateral surface area of this right prism.', [
        o('18 m²', '18 m²', 'Rất tốt! Chu vi đáy là 2 + 1,5 + 2,5 = 6 m. Diện tích xung quanh là 6 · 3 = 18 m².', 'Well done! Base perimeter is 2 + 1.5 + 2.5 = 6 m. Lateral area is 6 · 3 = 18 m².', true),
        o('4,5 m²', '4.5 m²', '4,5 m³ là thể tích hình lăng trụ. Diện tích xung quanh bằng chu vi đáy nhân chiều cao: 6 · 3 = 18 m².', '4.5 m³ is the volume. Lateral area is base perimeter times height: 6 · 3 = 18 m².'),   // lỗi: tính nhầm sang thể tích lăng trụ
        o('12 m²', '12 m²', 'Diện tích xung quanh lăng trụ đứng gồm cả 3 mặt bên ứng với 3 cạnh đáy: (2 + 1,5 + 2,5) · 3 = 18 m².', 'Lateral area of a triangular prism covers all 3 side faces: (2 + 1.5 + 2.5) · 3 = 18 m².'),   // lỗi: chỉ cộng hai cạnh bên mà bỏ quên một cạnh của đáy
        o('21 m²', '21 m²', '21 m² là diện tích toàn phần (cộng thêm 2 đáy 3 m²). Diện tích xung quanh chỉ là 18 m².', '21 m² is total surface area (including both bases). Lateral area is 18 m².')   // lỗi: cộng thêm cả diện tích hai mặt đáy
      ], 'Chu vi đáy là 2 + 1,5 + 2,5 = 6 (m). Diện tích xung quanh lăng trụ đứng là 6 · 3 = 18 (m²).', 'Base perimeter is 2 + 1.5 + 2.5 = 6 m. Lateral area is 6 · 3 = 18 m².',
        prismFig),
      // q24 · từng bước: Cao còn trống: 50 − 35 = 15 (cm). V thêm = 60 · 40 · 15 = 36 000 (cm³) = 36 (l).
      q('q24', 'real-world', 'm7-prisms', 'Bể cá hình hộp chữ nhật dài 60 cm, rộng 40 cm, cao 50 cm đang có nước cao 35 cm. Cần đổ thêm mấy lít để đầy bể? (1 l = 1000 cm³)', 'A rectangular fish tank is 60 cm long, 40 cm wide, and 50 cm high, with water 35 cm deep. How many litres more fill it? (1 l = 1000 cm³)', [
        o('36 l', '36 l', 'Xuất sắc! Phần trống cao 50 − 35 = 15 cm, thể tích cần thêm là 60 · 40 · 15 = 36 000 cm³ = 36 l.', 'Great! Empty height is 50 − 35 = 15 cm; volume needed is 60 · 40 · 15 = 36 000 cm³ = 36 l.', true),
        o('84 l', '84 l', '84 l là lượng nước hiện có trong bể (cao 35 cm). Phần cần đổ thêm cao 15 cm, tức 36 l.', '84 l is the water already in the tank (35 cm). The remaining 15 cm takes 36 l.'),   // lỗi: tính lượng nước đang có thay vì lượng cần đổ thêm
        o('120 l', '120 l', '120 l là sức chứa cả bể. Trong bể đã có sẵn 84 l nước nên chỉ cần thêm 36 l.', '120 l is the full tank capacity. With 84 l already inside, only 36 l more is needed.'),   // lỗi: tính thể tích cả bể mà quên trừ nước đang có
        o('3,6 l', '3.6 l', 'Vì 1 l = 1000 cm³ nên 36 000 cm³ = 36 000 : 1000 = 36 l, không phải 3,6 l.', 'Since 1 l = 1000 cm³, 36 000 cm³ = 36 000 : 1000 = 36 l, not 3.6 l.')   // lỗi: đổi sai đơn vị, chia cho 10 000 thay vì 1000
      ], 'Chiều cao phần trống là 50 − 35 = 15 (cm). Thể tích nước cần thêm: 60 · 40 · 15 = 36 000 (cm³) = 36 (l).', 'Empty height: 50 − 35 = 15 cm. Extra water volume: 60 · 40 · 15 = 36 000 cm³ = 36 l.')
    ] }
  ];

  /* Tự luận: lời giải từng bước kèm điểm từng ý (chép y nguyên). */
  var written = [
    // tl1 · chương VI · đáp số: 7A: 48 cây; 7B: 60 cây; 7C: 72 cây
    { id: 'tl1', points: 1, review: 'm7-proportion',
      prompt: { vi: '**Bài 1** (1 điểm). Ba lớp 7A, 7B, 7C trồng được tổng cộng 180 cây xanh. Biết số cây của ba lớp tỉ lệ với 4; 5; 6. Tính số cây mỗi lớp trồng được.', en: '**Problem 1** (1 point). Classes 7A, 7B, and 7C planted 180 trees in all. Their tree counts are in the ratio 4 : 5 : 6. Find how many trees each class planted.' },
      solution: { vi: '• Gọi số cây ba lớp 7A, 7B, 7C trồng được lần lượt là x, y, z (x, y, z > 0). Theo đề bài ta có x/4 = y/5 = z/6 và x + y + z = 180 (0,25 điểm)\n• Áp dụng tính chất của dãy tỉ số bằng nhau: x/4 = y/5 = z/6 = (x + y + z)/(4 + 5 + 6) = 180/15 = 12 (0,25 điểm)\n• Suy ra x = 12 · 4 = 48; y = 12 · 5 = 60; z = 12 · 6 = 72 (0,25 điểm)\n• Kết luận: lớp 7A trồng 48 cây, lớp 7B trồng 60 cây, lớp 7C trồng 72 cây (0,25 điểm)',
        en: '• Let x, y, z (x, y, z > 0) be the trees planted by 7A, 7B, and 7C. Then x/4 = y/5 = z/6 and x + y + z = 180 (0.25 pts)\n• By the equal-ratios property: x/4 = y/5 = z/6 = (x + y + z)/(4 + 5 + 6) = 180/15 = 12 (0.25 pts)\n• Therefore x = 12 · 4 = 48, y = 12 · 5 = 60, and z = 12 · 6 = 72 (0.25 pts)\n• Conclusion: 7A planted 48 trees, 7B planted 60 trees, and 7C planted 72 trees (0.25 pts)' } },
    // tl2 · chương VII · đáp số: M(x) = 4x − 8; nghiệm x = 2
    { id: 'tl2', points: 1, review: 'm7-polynomial-operations',
      prompt: { vi: '**Bài 2** (1 điểm). Cho hai đa thức P(x) = 3x² − 2x + 5 và Q(x) = −3x² + 6x − 13. Tính M(x) = P(x) + Q(x) rồi tìm nghiệm của M(x).', en: '**Problem 2** (1 point). Given P(x) = 3x² − 2x + 5 and Q(x) = −3x² + 6x − 13, find M(x) = P(x) + Q(x) and then find the root of M(x).' },
      solution: { vi: '• Viết tổng hai đa thức: M(x) = (3x² − 2x + 5) + (−3x² + 6x − 13) (0,25 điểm)\n• Nhóm các hạng tử cùng bậc và rút gọn: M(x) = (3 − 3)x² + (−2 + 6)x + (5 − 13) = 4x − 8 (0,25 điểm)\n• Để tìm nghiệm, đặt M(x) = 0 ta được 4x − 8 = 0 ⇒ 4x = 8 (0,25 điểm)\n• Suy ra x = 8 : 4 = 2. Vậy nghiệm của đa thức M(x) là x = 2 (0,25 điểm)',
        en: '• Write the sum: M(x) = (3x² − 2x + 5) + (−3x² + 6x − 13) (0.25 pts)\n• Group like terms and simplify: M(x) = (3 − 3)x² + (−2 + 6)x + (5 − 13) = 4x − 8 (0.25 pts)\n• Set M(x) = 0 to find the root: 4x − 8 = 0 ⇒ 4x = 8 (0.25 pts)\n• Thus x = 8 : 4 = 2. The root of M(x) is x = 2 (0.25 pts)' } },
    // tl3 · chương IX · đáp số: AB < BC < AC; D nằm giữa A và C vì AD = AB < AC
    { id: 'tl3', points: 1, review: 'm7-triangle-sides',
      prompt: { vi: '**Bài 3** (1 điểm). Quan sát ΔABC trên hình. So sánh độ dài ba cạnh AB, AC, BC. Trên cạnh AC lấy điểm D sao cho AD = AB. Giải thích vì sao D nằm giữa A và C.', en: '**Problem 3** (1 point). Look at ΔABC in the picture. Order the side lengths AB, AC, and BC. Take point D on side AC so that AD = AB. Explain why D lies between A and C.' },
      solution: { vi: '• Trong ΔABC có ∠A + ∠B + ∠C = 180°, suy ra ∠A = 180° − (70° + 50°) = 60° (0,25 điểm)\n• So sánh ba góc: ∠C < ∠A < ∠B (vì 50° < 60° < 70°), theo quan hệ góc và cạnh đối diện suy ra AB < BC < AC (0,5 điểm)\n• Vì D thuộc cạnh AC và AD = AB < AC nên điểm D nằm giữa A và C (0,25 điểm)',
        en: '• In ΔABC, ∠A + ∠B + ∠C = 180°, so ∠A = 180° − (70° + 50°) = 60° (0.25 pts)\n• Compare the angles: ∠C < ∠A < ∠B (50° < 60° < 70°), so by the angle–opposite side relation AB < BC < AC (0.5 pts)\n• Since D lies on side AC and AD = AB < AC, point D lies between A and C (0.25 pts)' },
      figure: tl3Fig }
  ];

  KL.mockExams.register({
    id: 'toan7-hk2', course: 'toan7', grade: 7, month: 5, final: true, minutes: 60,
    title: { vi: 'Ôn cuối năm · Toán 7', en: 'End-of-year review · Grade 7 maths' },
    scope: { vi: 'Ôn cả học kỳ 2: Chương VI–X (Bài 20–37)', en: 'All of semester 2: Chapters VI–X (Lessons 20–37)' },
    intro: [{ vi: 'Đề ôn cả học kỳ 2, giống đề kiểm tra cuối năm. Bài tự luận con làm ra giấy nháp, nộp xong mới xem lời giải và điểm từng ý để tự chấm.', en: 'A review of all of semester 2, like the end-of-year test. Do the written problems on paper; after submitting, mark them with the step-by-step solution and its points.' }],
    groups: groups, written: written
  });
})(typeof window === 'undefined' ? globalThis : window);

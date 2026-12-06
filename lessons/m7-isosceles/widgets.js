/* [Qoder-dot10] Widget "Gấp tam giác cân" của bài m7-isosceles (Toán 7 KNTT Bài 16, trang in 80–83 / PDF 081–084).
 *
 * Tam giác ABC cân tại A được DỰNG từ hai số: cạnh bên AB = AC và góc ở đỉnh ∠A (lượng giác, không kẻ na ná),
 * nên mọi điều kiện "cân" đều đúng thật trên toạ độ. Ba chế độ:
 *   'apex'    : gấp theo đường AD (D trung điểm BC) — hai nửa △ABD, △ACD chồng khít ⇒ góc đáy bằng nhau;
 *   'bisector': đoạn thẳng AB + đường trung trực d + điểm M chạy trên d — MA = MB, MO ⟂ AB tại O;
 *   'compass' : hai cung tròn cùng bán kính r > AB/2 cắt nhau tại M, N ⇒ MN chính là trung trực.
 * Model thuần (không DOM) ở KL.widgets['m7-isosceles/fold'].model cho test gọi thẳng.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, PI = Math.PI, DEG = 180 / PI;

  /* ---------- pure model ---------- */
  var MODES = ['apex', 'bisector', 'compass'];
  var MIN_APEX = 10, MAX_APEX = 170, LEG = 5, HALF = 3, RADIUS = 4;

  function clampApex(d) {
    var v = Math.round(Number(d));
    if (!isFinite(v)) return 90;
    return Math.min(MAX_APEX, Math.max(MIN_APEX, v));
  }
  /** Hai góc ở đáy của tam giác cân có góc đỉnh apex: luôn bằng nhau và cộng với apex thành 180°. */
  function baseAngles(apex) { var b = (180 - clampApex(apex)) / 2; return { b1: b, b2: b }; }
  /** Ngược lại: biết góc đáy thì góc đỉnh = 180 − 2·đáy. null khi vô lý (đáy ≥ 90°). */
  function apexOfBase(base) {
    if (!(base > 0) || !(base < 90)) return null;
    return 180 - 2 * base;
  }
  /** Góc đỉnh của tam giác cân có cạnh bên leg và cạnh đáy base. null nếu base ≥ 2·leg (bất đẳng thức tam giác). */
  function apexOf(leg, base) {
    if (!(leg > 0) || !(base > 0) || base >= 2 * leg) return null;
    return 2 * Math.asin(base / (2 * leg)) * DEG;
  }
  /** Cạnh đáy của tam giác cân cạnh bên leg, góc đỉnh apex. */
  function baseOf(leg, apex) { return 2 * leg * Math.sin(clampApex(apex) * PI / 360); }
  /** Cạnh bên cần có để đáy base đối diện góc đỉnh apex. */
  function legOf(base, apex) {
    var a = clampApex(apex);
    if (!(base > 0) || a <= 0 || a >= 180) return null;
    return base / (2 * Math.sin(a * PI / 360));
  }
  /** Đường cao từ đỉnh A xuống đáy = nửa cạnh bên nhân cos(apex/2); cũng là AD trong SGK H.4.60. */
  function heightOf(leg, apex) { return leg * Math.cos(clampApex(apex) * PI / 360); }
  /** Toạ độ toán (trục y hướng lên): A đỉnh, BC nằm ngang, O trung điểm BC tại gốc. */
  function triMath(apex, leg) {
    var a = clampApex(apex) * PI / 180, h = leg * Math.cos(a / 2), half = leg * Math.sin(a / 2);
    return { A: { x: 0, y: h }, B: { x: -half, y: 0 }, C: { x: half, y: 0 }, O: { x: 0, y: 0 }, D: { x: 0, y: 0 } };
  }
  /** Toạ độ điểm ảnh trong khung: o = gốc trục, u = px mỗi đơn vị. */
  function triPoints(apex, leg, u, o) {
    var t = triMath(apex, leg), oy = (o && o.y) || 0, ox = (o && o.x) || 0;
    function p(q) { return { x: ox + q.x * u, y: oy - q.y * u }; }
    return { A: p(t.A), B: p(t.B), C: p(t.C), O: p(t.O), D: p(t.D) };
  }
  /** Góc tại đỉnh V giữa hai tia V→P, V→X, tính từ toạ độ (dùng để kiểm hình vẽ khớp nhãn). */
  function angleAt(V, P, Q) {
    var ux = P.x - V.x, uy = P.y - V.y, vx = Q.x - V.x, vy = Q.y - V.y;
    return Math.acos((ux * vx + uy * vy) / (Math.hypot(ux, uy) * Math.hypot(vx, vy))) * DEG;
  }
  function dist(P, Q) { return Math.hypot(P.x - Q.x, P.y - Q.y); }
  /** Tam giác đều ⇔ ba góc 60° ⇔ góc đỉnh 60° (với tam giác cân). */
  function isEquilateral(apex) { return Math.abs(clampApex(apex) - 60) < 1e-9; }
  /** Tam giác vuông cân ⇔ góc đỉnh 90°, khi đó hai góc nhọn 45° (BT 4.26, trang in 84). */
  function isRightIsosceles(apex) { return Math.abs(clampApex(apex) - 90) < 1e-9; }
  /** Hệ quả luôn đúng: góc ở đáy tam giác cân luôn nhọn (< 90°). */
  function baseAlwaysAcute(apex) { return baseAngles(apex).b1 < 90; }
  /** Khoảng cách từ một điểm tới hai mút A, B. */
  function equidist(P, A, B) {
    var ma = dist(P, A), mb = dist(P, B);
    return { MA: ma, MB: mb, delta: ma - mb };
  }
  function onBisector(P, A, B, tol) { return Math.abs(equidist(P, A, B).delta) < (tol || 1e-9); }
  function foot(A, B) { return { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 }; }
  /** Giao của hai cung tròn cùng bán kính r tâm A và tâm B (r > AB/2); null khi hai cung không cắt nhau. */
  function arcPair(A, B, r) {
    var d = dist(A, B);
    if (!(r > d / 2) || d === 0) return null;
    var h = Math.sqrt(r * r - d * d / 4), O = foot(A, B);
    var ux = (B.x - A.x) / d, uy = (B.y - A.y) / d;
    return { M: { x: O.x - uy * h, y: O.y + ux * h }, N: { x: O.x + uy * h, y: O.y - ux * h }, O: O, h: h };
  }
  /** Vị trí M trên đường trung trực của AB (A(-3,0), B(3,0)) theo chiều cao hợp lệ 1..6. */
  function bisectorPoint(h) {
    var y = Math.min(6, Math.max(1, Number(h) || 4));
    return { y: y, A: { x: -HALF, y: 0 }, B: { x: HALF, y: 0 }, M: { x: 0, y: y }, O: { x: 0, y: 0 } };
  }

  var model = {
    MODES: MODES, MIN_APEX: MIN_APEX, MAX_APEX: MAX_APEX, LEG: LEG, HALF: HALF, RADIUS: RADIUS,
    clampApex: clampApex, baseAngles: baseAngles, apexOfBase: apexOfBase, apexOf: apexOf, baseOf: baseOf,
    legOf: legOf, heightOf: heightOf, triMath: triMath, triPoints: triPoints, angleAt: angleAt, dist: dist,
    isEquilateral: isEquilateral, isRightIsosceles: isRightIsosceles, baseAlwaysAcute: baseAlwaysAcute,
    equidist: equidist, onBisector: onBisector, foot: foot, arcPair: arcPair, bisectorPoint: bisectorPoint
  };

  /* ---------- drawing helpers (copy tự do từ bài m7-right-triangle-congruence, không import chéo) ---------- */
  function f(n) { return Math.round(n * 10) / 10; }
  function ln(p, q, color, w, dash) {
    return '<line x1="' + f(p.x) + '" y1="' + f(p.y) + '" x2="' + f(q.x) + '" y2="' + f(q.y) + '" stroke="' + color +
      '" stroke-width="' + (w || 4) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function txt(x, y, vi, en, size, color, anchor) {
    return S.t(x, y, vi, en || vi, { size: size || 22, fill: color || '#1e293b', weight: 800, anchor: anchor || 'middle' });
  }
  /** Vạch dấu cạnh bằng nhau: count vạch, vuông góc với cạnh, tại vị trí `at` (mặc định giữa cạnh). */
  function tick(p, q, count, color, at) {
    var dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, s = '';
    var k = at == null ? 0.5 : at;
    for (var j = 0; j < count; j++) {
      var off = (j - (count - 1) / 2) * 8;
      var x = p.x + dx * k + off * dx / d, y = p.y + dy * k + off * dy / d;
      s += ln({ x: x - 7 * dy / d, y: y + 7 * dx / d }, { x: x + 7 * dy / d, y: y - 7 * dx / d }, color, 3);
    }
    return s;
  }
  /** Ô vuông nhỏ báo góc vuông tại V, mở về phía U và X. */
  function rightMark(V, U, X, size, color) {
    var nu = Math.hypot(U.x - V.x, U.y - V.y) || 1, nx = Math.hypot(X.x - V.x, X.y - V.y) || 1;
    var ux = (U.x - V.x) / nu, uy = (U.y - V.y) / nu, vx = (X.x - V.x) / nx, vy = (X.y - V.y) / nx;
    var p = { x: V.x + ux * size, y: V.y + uy * size }, q = { x: V.x + (ux + vx) * size, y: V.y + (uy + vy) * size }, r = { x: V.x + vx * size, y: V.y + vy * size };
    return '<path d="M' + f(p.x) + ',' + f(p.y) + ' L' + f(q.x) + ',' + f(q.y) + ' L' + f(r.x) + ',' + f(r.y) + '" fill="none" stroke="' +
      (color || '#64748b') + '" stroke-width="3"/>';
  }
  /** Vùng tô góc tại V giữa hai tia V→U và V→X (lượng giác). */
  function wedge(V, U, X, r, color) {
    var a1 = Math.atan2(U.y - V.y, U.x - V.x), a2 = Math.atan2(X.y - V.y, X.x - V.x), d = a2 - a1;
    while (d <= -PI) d += 2 * PI;
    while (d > PI) d -= 2 * PI;
    var s0 = d > 0 ? a1 : a2, s1 = s0 + Math.abs(d);
    return '<path d="M' + f(V.x) + ',' + f(V.y) + ' L' + f(V.x + r * Math.cos(s0)) + ',' + f(V.y + r * Math.sin(s0)) +
      ' A' + r + ',' + r + ' 0 0 1 ' + f(V.x + r * Math.cos(s1)) + ',' + f(V.y + r * Math.sin(s1)) + ' Z" fill="' + color +
      '" fill-opacity=".22" stroke="' + color + '" stroke-width="2"/>';
  }
  /** Cung tròn tâm c bán kính r, quét từ góc a0 tới a1 (độ, chiều lượng giác, y hướng lên). */
  function arc(c, r, a0, a1, color, w, dash) {
    function pt(a) { var t = a * PI / 180; return { x: c.x + r * Math.cos(t), y: c.y - r * Math.sin(t) }; }
    var p = pt(a0), q = pt(a1), big = Math.abs(a1 - a0) > 180 ? 1 : 0, sweep = a1 > a0 ? 0 : 1;
    return '<path d="M' + f(p.x) + ',' + f(p.y) + ' A' + f(r) + ',' + f(r) + ' 0 ' + big + ' ' + sweep + ' ' + f(q.x) + ',' + f(q.y) +
      '" fill="none" stroke="' + (color || '#7c3aed') + '" stroke-width="' + (w || 4) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  /** Trục đối xứng (nét đứt đứng) qua đỉnh A và trung điểm đáy. */
  function axis(pts, extra, color) {
    return ln({ x: pts.A.x, y: pts.A.y - 14 }, { x: pts.O.x, y: pts.O.y + (extra || 16) }, color || '#dc2626', 4, '10 7');
  }

  var INK = '#1e293b', TEAL = '#0d9488', ORANGE = '#c2410c', PURPLE = '#7c3aed', RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8';

  /** Một tam giác cân ABC (cân tại A) kèm nhãn đỉnh, đánh dấu hai cạnh bên và các góc tô. */
  function iso(pts, o) {
    o = o || {};
    var nm = o.names || ['A', 'B', 'C'];
    var s = '<polygon points="' + f(pts.A.x) + ',' + f(pts.A.y) + ' ' + f(pts.B.x) + ',' + f(pts.B.y) + ' ' + f(pts.C.x) + ',' + f(pts.C.y) +
      '" fill="' + (o.fill || '#e0f2fe') + '" fill-opacity=".55" stroke="' + (o.stroke || BLUE) + '" stroke-width="4"' +
      (o.dashed ? ' stroke-dasharray="9 5"' : '') + '/>';
    if (o.legs !== false) { s += tick(pts.A, pts.B, 1, o.tickColor || BLUE, o.tickPos) + tick(pts.A, pts.C, 1, o.tickColor || BLUE, o.tickPos); }
    if (o.fold) { s += ln(pts.A, pts.O, RED, 4, '9 6'); }
    if (o.rightMark) { s += rightMark(pts.A, pts.B, pts.C, 15, '#475569'); }
    // Bán kính cung góc bám theo cỡ tam giác: tam giác mỏng thì cung nhỏ lại, không đè lên cung bên kia.
    var rBase = o.baseR || Math.max(6, Math.min(26, dist(pts.B, pts.C) * 0.4));
    var rApex = o.apexR || Math.max(8, Math.min(30, (pts.B.y - pts.A.y) * 0.45));
    if (o.apexWedge) { s += wedge(pts.A, pts.B, pts.C, rApex, PURPLE); }
    if (o.baseWedge) { s += wedge(pts.B, pts.A, pts.C, rBase, TEAL) + wedge(pts.C, pts.B, pts.A, rBase, TEAL); }
    s += txt(pts.A.x + (o.aName ? o.aName.dx : 0), pts.A.y - 16 + (o.aName ? o.aName.dy : 0), nm[0], nm[0], 22, o.labelColor || INK);
    if (!o.noNames) {
      s += txt(pts.B.x - 18, pts.B.y + 24, nm[1], nm[1], 22, o.labelColor || INK);
      s += txt(pts.C.x + 18, pts.C.y + 24, nm[2], nm[2], 22, o.labelColor || INK);
    }
    if (o.showD) { s += txt(pts.O.x + 16, pts.O.y + 26, 'D', 'D', 22, RED); }
    return s;
  }

  /** Cao độ của nhãn góc đáy so với cạnh đáy: đủ rời cung góc, không leo quá nửa tam giác. */
  function lyOf(h) { return Math.max(18, Math.min(30, h * 0.22)); }

  /** Số đo góc cho nhãn song ngữ: Việt dùng dấu phẩy thập phân, Anh dùng dấu chấm (docs/spec-lop7 §8). */
  function degLabel(v) {
    var r = Math.round(v * 10) / 10, whole = r % 1 === 0;
    var en = r + '°';
    return { vi: (whole ? r : r.toString().replace('.', ',')) + '°', en: en };
  }

  /** Ép khung card 400×boxH: thu tỉ lệ rồi hạ đáy để nhãn đỉnh A và nhãn B, C (+ chú giải cuối card) đều nằm gọn. */
  function fitApex(apex, leg, u, o) {
    var ah = clampApex(apex) * PI / 360, boxH = o.boxH || 240;   // ah = nửa góc ở đỉnh, tính bằng radian
    var topPad = 40, botPad = o.notePad == null ? 74 : o.notePad;   // 74 = nhãn B,C + dòng chú giải ở y = boxH - 24
    var cx = o.cx || 200, by = o.by || 186;
    if (o.origin) { cx = o.origin.x; by = o.origin.y; }
    function dim(k) { return { h: leg * Math.cos(ah) * k, wide: leg * Math.sin(ah) * k }; }
    var d = dim(u);
    if (topPad + d.h + botPad > boxH) { u = u * (boxH - topPad - botPad) / d.h; d = dim(u); }
    var room = Math.min(cx - 33, 397 - cx - 33);                     // nhãn B, C dài 33 px ra hai phía
    if (d.wide > room) { u = u * room / d.wide; d = dim(u); }
    return { u: u, h: d.h, wide: d.wide, cx: cx, by: Math.max(topPad + d.h, Math.min(by, boxH - botPad)) };
  }

  /** Cảnh 'apex': tam giác cân + nếp gấp AD, số đo góc thật lấy từ toạ độ. */
  function sceneApex(apex, leg, o) {
    o = o || {};
    var ah = clampApex(apex) * PI / 360;                 // nửa góc ở đỉnh (radian), khớp triMath
    var u = o.u || 26, cx = (o.origin && o.origin.x) || o.cx || 200, by = (o.origin && o.origin.y) || o.by || 186;
    var h = leg * Math.cos(ah) * u, wide = leg * Math.sin(ah) * u;
    if (!o.noFold) {                               // tự ép khung: mọi nhãn nằm trong viewBox
      var fit = fitApex(apex, leg, u, o);
      u = fit.u; h = fit.h; wide = fit.wide; cx = fit.cx; by = fit.by;
    }
    var pts = triPoints(apex, leg, u, { x: cx, y: by });
    var b = baseAngles(apex), ly = Math.max(12, Math.min(lyOf(h), h * 0.11)), flat = h < 70;   // bè: nhãn góc đỉnh phải vượt lên trên hẳn hàng nhãn đáy
    var ady = flat ? -Math.max(22, Math.min(44, ly + 34.5 - h)) : 0;
    var s = iso(pts, { fold: !o.noFold && o.foldLine !== false, legs: o.legs, rightMark: o.rightMark, names: o.names, stroke: o.stroke, fill: o.fill, tickColor: o.tickColor,
      labelColor: o.labelColor, noNames: o.noNames, showD: o.showD, aName: flat ? { dx: -34, dy: ady + 16 } : null, tickPos: 0.38,
      apexWedge: o.showApex !== false, baseWedge: o.showBase !== false });
    if (o.showApex !== false) {
      var dv = degLabel(clampApex(apex));
      var hwA = Math.max(dv.vi.length, dv.en.length) * 22 * 0.55 / 2;   // nửa rộng nhãn góc đỉnh (ước lượng 0,55*size)
      var ay = flat ? pts.A.y + ady : pts.A.y + Math.min(40, h * 0.30);
      // không đè cạnh bên hay vạch dấu cạnh: đặt tính từ đúng hoành độ cạnh AC ở mép trên hộp chữ
      var ax = flat ? pts.A.x
        : Math.min(pts.A.x + wide * (ay + 16.5 - pts.A.y) / h + hwA + 3, 397 - hwA);
      s += txt(ax, ay, dv.vi, dv.en, 22, PURPLE);
    }
    if (o.showBase !== false) {                    // số đo góc đáy: ưu tiên nằm trong góc, hẹp quá thì đẩy ra ngoài
      var k = wide * (ly + 16.5) / h;              // hoành độ cạnh bên tính ở mép TRÊN của hộp chữ
      var gx = k + 20.2, d1 = degLabel(b.b1), d2 = degLabel(b.b2);
      if (o.baseText) { d1 = d2 = { vi: o.baseText, en: o.baseText }; }   // câu hỏi: in "?" thay số đo, không lộ đáp án
      if (flat || gx > wide - k - 20.2) {          // bè hoặc hẹp: hai nhãn không chen được giữa hai cạnh
        s += txt(pts.B.x - 26, pts.B.y - 16, d1.vi, d1.en, 22, TEAL) +
          txt(pts.C.x + 26, pts.C.y - 16, d2.vi, d2.en, 22, TEAL);
      } else {
        s += txt(pts.B.x + gx, pts.B.y - ly, d1.vi, d1.en, 22, TEAL) +
          txt(pts.C.x - gx, pts.C.y - ly, d2.vi, d2.en, 22, TEAL);
      }
    }
    return { svg: s, pts: pts, base: b, fit: { cx: cx, by: by, h: h, wide: wide, u: u, flat: flat } };
  }
  function fmtDeg(v) { return degLabel(v).vi; }

  /** Cảnh 'bisector': đoạn AB, trung trực d, điểm M trên d, hai đoạn MA = MB. */
  function sceneBisector(h, o) {
    o = o || {};
    var boxH = o.boxH || 240, notePad = o.notePad == null ? 46 : o.notePad;
    var u = o.u || 34, b = bisectorPoint(h);
    var by = Math.min(o.by || 176, boxH - notePad);
    if (by - b.M.y * u < 34) u = (by - 34) / b.M.y;        // thu để M và nhãn M không tràn lên mép trên
    function P(p) { return { x: 200 + p.x * u, y: by - p.y * u }; }
    var A = P(b.A), B = P(b.B), M = P(b.M), O = P(b.O);
    var s = ln({ x: A.x - 26, y: A.y }, { x: B.x + 26, y: B.y }, INK, 4) +
      ln({ x: O.x, y: O.y + 24 }, { x: M.x, y: M.y - 28 }, RED, 4, '10 7') +
      ln(M, A, ORANGE, 4) + ln(M, B, ORANGE, 4) +
      rightMark(O, A, M, 14, '#475569') + tick(M, A, 1, GREEN) + tick(M, B, 1, GREEN) +
      txt(A.x - 18, A.y + 24, 'A', 'A', 22) + txt(B.x + 18, B.y + 24, 'B', 'B', 22) +
      txt(M.x + 20, M.y - 10, 'M', 'M', 22, ORANGE) + txt(O.x - 20, O.y + 24, 'O', 'O', 22, RED);
    return { svg: s, A: A, B: B, M: M, O: O, u: u, by: by, math: b };
  }

  /** Cảnh 'compass': hai cung tròn cùng bán kính cắt nhau tại M, N; MN là trung trực. */
  function sceneCompass(r, o) {
    o = o || {};
    var boxH = o.boxH || 240, notePad = o.notePad == null ? 70 : o.notePad;
    var rad = r || RADIUS, cx = o.cx || 200;
    var hh = Math.sqrt(Math.max(.0001, rad * rad - HALF * HALF));   // M, N cao bao nhiêu đơn vị trên/dưới AB
    var u = o.u || 34;
    if (rad * u + 12 + hh * u + notePad > boxH) u = (boxH - 12 - notePad) / (rad + hh);
    var by = Math.max(12 + rad * u, Math.min(o.by || 132, boxH - notePad - hh * u));
    var A = { x: cx - HALF * u, y: by }, B = { x: cx + HALF * u, y: by };
    var pair = arcPair({ x: A.x, y: -by }, { x: B.x, y: -by }, rad * u);
    if (!pair) {                                   // r ≤ AB/2: vẽ thật hai cung, chúng hụt nhau ở giữa
      return { svg: ln({ x: A.x - 22, y: A.y }, { x: B.x + 22, y: B.y }, INK, 4) +
        arc(A, rad * u, -60, 60, PURPLE, 4) + arc(B, rad * u, 120, 240, TEAL, 4) +
        txt(A.x - 18, A.y + 26, 'A', 'A', 22) + txt(B.x + 18, B.y + 26, 'B', 'B', 22), ok: false, u: u, by: by, radius: rad * u, A: A, B: B };
    }
    function up(p) { return { x: p.x, y: -p.y }; }
    var M = up(pair.M), N = up(pair.N);
    // Hai cung PHẢI đi qua đúng M và N: góc A→M (và B→M) tính lại từ số liệu, cộng 16° cho dài hơn chút.
    var th = Math.atan2(hh, HALF) * 180 / PI;                 // góc A→M so với cạnh AB, chỉ dùng đơn vị vẽ
    var lim = Math.asin(Math.min(1, (by - 12) / (rad * u), (boxH - 8 - by) / (rad * u))) * 180 / PI;
    var span = Math.min(th + 16, lim);
    var s = ln({ x: A.x - 22, y: A.y }, { x: B.x + 22, y: B.y }, INK, 4) +
      arc(A, rad * u, -span, span, PURPLE, 4) + arc(B, rad * u, 180 - span, 180 + span, TEAL, 4) +
      ln(M, N, RED, 4, '10 7') + dot(M, 'M', ORANGE, 32, -8) + dot(N, 'N', ORANGE, 32, 22) +
      txt(A.x - 18, A.y + 24, 'A', 'A', 22) + txt(B.x + 18, B.y + 24, 'B', 'B', 22);
    return { svg: s, M: M, N: N, O: up(pair.O), A: A, B: B, ok: true, radius: rad * u, u: u, by: by };
  }
  function dot(p, name, color, dx, dy) {
    return '<circle cx="' + f(p.x) + '" cy="' + f(p.y) + '" r="6" fill="' + color + '"/>' + txt(p.x + dx, p.y + dy, name, name, 22, color);
  }

  model.sceneApex = sceneApex; model.sceneBisector = sceneBisector; model.sceneCompass = sceneCompass;
  model.iso = iso; model.ln = ln; model.txt = txt; model.tick = tick; model.rightMark = rightMark;
  model.wedge = wedge; model.arc = arc; model.axis = axis; model.fmtDeg = fmtDeg;

  /* ---------- widget ---------- */
  function fold(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var mode = 'apex', apex = 40, leg = LEG, hh = 4, rr = RADIUS;
    var touchedApex = false, sawFold = false, sawOff = false, sawCut = false, seenApex = {};
    var scene = h('div'), out = h('div.wk-msg', { 'aria-live': 'polite' }), read = h('div.wk-readout');
    var chips = MODES.map(function (k) {
      return h('button.wk-btn', { type: 'button', 'data-mode': k, onclick: function () { mode = k; paint(); } },
        bi({ vi: { apex: 'Tam giác cân', bisector: 'Đường trung trực', compass: 'Vẽ bằng compa' }[k],
             en: { apex: 'Isosceles triangle', bisector: 'Perpendicular bisector', compass: 'Compass construction' }[k] }));
    });
    var minus = h('button.wk-btn', { type: 'button', 'data-action': 'minus', onclick: function () { nudge(-10); } }, bi({ vi: '−10°', en: '−10°' }));
    var plus = h('button.wk-btn', { type: 'button', 'data-action': 'plus', onclick: function () { nudge(10); } }, bi({ vi: '+10°', en: '+10°' }));
    var flip = h('button.wk-btn', { type: 'button', 'data-action': 'flip', onclick: function () {
      if (mode === 'apex') { leg = leg === 5 ? 3 : 5; }
      else if (mode === 'bisector') { hh = hh === 4 ? 1.5 : 4; }
      else { rr = rr === 4 ? 3.1 : rr === 3.1 ? 2.5 : 4; }   // 2,5 < AB/2 = 3: hai cung hụt nhau
      paint();
    } }, bi({ vi: 'Đổi số liệu', en: 'Change the data' }));
    var slider = h('input.wk-range', { type: 'range', min: '10', max: '170', step: '10', value: '40', 'aria-label': 'apex angle',
      oninput: function () { apex = model.clampApex(this.value); touchedApex = true; paint(); } });

    function nudge(d) { apex = model.clampApex(apex + d); slider.value = String(apex); touchedApex = true; paint(); }

    function cm(v) { return (Math.round(v * 100) / 100).toString().replace('.', ','); }
    function verdict() {
      if (mode === 'apex') {
        var b = model.baseAngles(apex);
        return { vi: '**Góc đỉnh ' + apex + '°.** Hai góc đáy mỗi góc **' + fmtDeg(b.b1) + '**, bằng nhau và luôn **nhọn**.',
                 en: '**Apex ' + apex + '°.** Each base angle is **' + fmtDeg(b.b1) + '** — equal and always **acute**.' };
      }
      if (mode === 'bisector') {
        var g = model.bisectorPoint(hh), e = model.equidist(g.M, g.A, g.B);
        return { vi: '**M trên trung trực.** MA = MB = **' + cm(e.MA) + '**, hiệu hai khoảng cách bằng **0**.',
                 en: '**M sits on the bisector.** MA = MB = **' + cm(e.MA).replace(',', '.') + '**, so the difference is **0**.' };
      }
      var pr = model.arcPair({ x: -HALF, y: 0 }, { x: HALF, y: 0 }, rr);
      if (!pr) return { vi: '**Hai cung không cắt nhau.** Bán kính ' + cm(rr) + ' không lớn hơn nửa đoạn thẳng (' + cm(HALF) + ').',
                        en: '**The arcs miss.** Radius ' + cm(rr).replace(',', '.') + ' is not bigger than half of AB (' + cm(HALF).replace(',', '.') + ').' };
      var mm = model.equidist(pr.M, { x: -HALF, y: 0 }, { x: HALF, y: 0 });
      return { vi: '**Giao điểm M.** MA = MB = **' + cm(mm.MA) + '**, nên MN đi qua trung điểm và vuông góc AB.',
              en: '**Meeting point M.** MA = MB = **' + cm(mm.MA).replace(',', '.') + '**, so MN crosses AB at its midpoint, at right angles.' };
    }
    function paint() {
      chips.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === mode)); });
      var isApex = mode === 'apex';
      slider.style.display = isApex ? '' : 'none';
      minus.style.display = plus.style.display = isApex ? '' : 'none';
      KL.ui.clear(flip).appendChild(bi(isApex
        ? { vi: 'Đổi cạnh bên 5 ↔ 3', en: 'Swap the leg 5 ↔ 3' }
        : mode === 'bisector' ? { vi: 'Đổi chiều cao M', en: 'Change the height of M' } : { vi: 'Đổi bán kính cung', en: 'Change the radius' }));
      var body = isApex ? model.sceneApex(apex, leg, { u: 26, by: 186, boxH: 240, notePad: 46 })
        : mode === 'bisector' ? model.sceneBisector(hh, { u: 34, by: 168, boxH: 240, notePad: 46 })
        : model.sceneCompass(rr, { u: 34, by: 150, boxH: 240, notePad: 46 });
      scene.innerHTML = S.card(body.svg, 240);
      scene.firstChild.setAttribute('role', 'img');
      scene.firstChild.setAttribute('aria-label', KL.i18n.plain(isApex
        ? { vi: 'Tam giác ABC cân tại A với nếp gấp AD và hai góc đáy được tô.', en: 'Triangle ABC isosceles at A, fold line AD, both base angles shaded.' }
        : mode === 'bisector'
          ? { vi: 'Đoạn AB, đường trung trực d và điểm M trên d nối về hai mút.', en: 'Segment AB, its perpendicular bisector d and a point M on d joined to both ends.' }
          : { vi: 'Hai cung tròn cùng bán kính tâm A và tâm B cắt nhau tại M và N.', en: 'Two equal arcs centred at A and B meeting at M and N.' }));
      KL.ui.clear(out).appendChild(bi(verdict()));
      KL.ui.clear(read);
      if (isApex) {
        var b = model.baseAngles(apex);
        read.appendChild(h('span.wk-value', { text: '∠A = ' + apex + '° · ∠B = ' + fmtDeg(b.b1) + ' · ∠C = ' + fmtDeg(b.b2) }));
        read.appendChild(h('span.wk-value', { text: 'BC = ' + cm(model.baseOf(leg, apex)) + ' · AD = ' + cm(model.heightOf(leg, apex)) }));
        if (apex !== 40) seenApex[apex] = true;               // đủ ba góc đỉnh khác nhau (khác 40° ban đầu) mới tích
        if (Object.keys(seenApex).length >= 3 && !sawFold) { sawFold = true; ctx.done('fold'); }
      } else if (mode === 'bisector') {
        var g = model.bisectorPoint(hh), e = model.equidist(g.M, g.A, g.B);
        read.appendChild(h('span.wk-value', { text: 'MA = ' + cm(e.MA) + ' · MB = ' + cm(e.MB) + ' · MA − MB = 0' }));
        if (hh !== 4 && !sawOff) { sawOff = true; ctx.done('off'); }
      } else {
        read.appendChild(h('span.wk-value', { text: 'AB = ' + cm(2 * HALF) + ' · r = ' + cm(rr) + ' · ' + (rr > HALF ? 'r > AB/2 = ' : 'r < AB/2 = ') + cm(HALF) }));
        if (rr < HALF && !sawCut) { sawCut = true; ctx.done('cut'); }   // đã thấy cả trường hợp hai cung không cắt nhau
      }
    }

    host.appendChild(h('div.wk-controls', null, chips.concat([slider, minus, plus, flip])));
    host.appendChild(scene);
    host.appendChild(read);
    host.appendChild(out);
    paint();
    return { destroy: function () {} };
  }

  fold.model = model;
  KL.registerWidget('m7-isosceles/fold', fold);
})(typeof window !== 'undefined' ? window : globalThis);

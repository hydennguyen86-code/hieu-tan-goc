/* Ôn tập kỹ năng Hoá học 7 (KHTN 7): 16 kỹ năng c7-*, mỗi kỹ năng 2 câu kiểu đề thi (1 thông hiểu, 1 vận dụng), 32 câu.
 * Câu do Gemini soạn, Claude rà: "Gemini sua tieng Viet/cau-de-khtn7/cau-de-hoa7.md" (ngoài repo). Chữ chép y nguyên;
 * dòng "lỗi" của từng lựa chọn sai để ở chú thích cạnh lựa chọn đó.
 * Vì sao là bộ luyện, không chèn vào đề: đề ôn KHTN 7 học kỳ 1 (js/semester-review.js) chỉ mượn câu có sẵn trong bài học
 * (cặp [bài, mã câu]), không chứa câu riêng; đề tháng khtn7-t1..t5 hỏi phần học kỳ 2 (Từ, Sinh), không có Hoá.
 * Tệp THUẦN DỮ LIỆU, cùng khuôn với drills/toan7-on-tap.js: mỗi bộ là một trang luyện (js/drills.js), mỗi kỹ năng một nhóm.
 * Hình: khung rộng 400, chữ cỡ 18 trở lên; hình không ghi đáp án (xem chú thích ở từng hình vẽ khác bản soạn).
 * Gắn kỹ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-on-tap-hoa7.test.js.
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

  var INK = '#1e293b', SOFT = '#64748b', PROTON = '#dc2626', NEUTRON = '#94a3b8', ELECTRON = '#2563eb', BG = '#f8fafc';

  /* ---------- vẽ hình (chuỗi SVG, khung rộng 400) ---------- */
  function f(n) { return (Math.round(n * 10) / 10).toString(); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function text(x, y, s, opt) {
    opt = opt || {};
    return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (opt.anchor || 'middle') + '" font-size="' + (opt.size || 18) + '" font-weight="' + (opt.weight || 700) +
      '" fill="' + (opt.color || INK) + '">' + esc(s) + '</text>';
  }
  function circle(x, y, r, opt) {
    opt = opt || {};
    return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + (opt.fill || 'none') + '" stroke="' + (opt.stroke || 'none') + '" stroke-width="' + (opt.w || 1.5) + '"' +
      (opt.dash ? ' stroke-dasharray="5 4"' : '') + '/>';
  }
  function rect(x, y, w, h, opt) {
    opt = opt || {};
    return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (opt.rx || 0) + '" fill="' + (opt.fill || 'none') + '" stroke="' + (opt.stroke || INK) +
      '" stroke-width="' + (opt.w || 1.5) + '"/>';
  }
  function line(x1, y1, x2, y2, opt) {
    opt = opt || {};
    return '<line x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + (opt.color || INK) + '" stroke-width="' + (opt.w || 2) + '"/>';
  }
  function svg(h, body, altVi, altEn) {
    return { svg: '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img">' + rect(0, 0, 400, h, { fill: BG, stroke: 'none' }) + body + '</svg>', alt: { vi: altVi, en: altEn } };
  }
  /** n electron (chấm xanh) cách đều trên vòng tròn bán kính r, bắt đầu từ góc start (độ). */
  function electrons(x, y, r, n, start) {
    var s = '';
    for (var i = 0; i < n; i++) { var a = ((start || -90) + 360 * i / n) * Math.PI / 180; s += circle(x + r * Math.cos(a), y + r * Math.sin(a), 5, { fill: ELECTRON }); }
    return s;
  }
  /** Hạt nhân gồm p chấm đỏ và n chấm xám xếp theo hình hoa hướng dương, bán kính hạt 4. */
  function nucleus(x, y, p, n) {
    var k = p + n, R = 5.2 * Math.sqrt(k) + 4, s = circle(x, y, R, { fill: '#fee2e2', stroke: PROTON, w: 1.5 });
    var colors = [];
    for (var j = 0; j < Math.max(p, n); j++) { if (j < p) colors.push(PROTON); if (j < n) colors.push(NEUTRON); }
    colors.forEach(function (c, i) {
      var rr = 5.2 * Math.sqrt(i + 0.5), a = i * 137.508 * Math.PI / 180;
      s += circle(x + rr * Math.cos(a), y + rr * Math.sin(a), 4, { fill: c, stroke: '#fff', w: 1 });
    });
    return s;
  }
  /** Nguyên tử: hạt nhân có chấm hạt (p, n) hoặc chỉ ghi điện tích (n = null), các lớp vỏ (bán kính radii) và số electron từng lớp. */
  function atom(x, y, p, n, shells, radii, opt) {
    opt = opt || {};
    var s = '';
    radii.forEach(function (r, i) { s += circle(x, y, r, { stroke: SOFT, w: 1.5 }) + electrons(x, y, r, shells[i], opt.start && opt.start[i]); });
    if (n == null) s += circle(x, y, opt.nr || 17, { fill: '#fee2e2', stroke: PROTON, w: 1.5 }) + text(x, y + 6.5, '+' + p, { color: PROTON });
    else s += nucleus(x, y, p, n);
    return s;
  }
  /** Chú thích hạt: chấm + chữ, một hàng ở đáy hình. */
  function legend(y, items) {
    var s = '', x = 200 - items.reduce(function (a, it) { return a + it[2]; }, 0) / 2;
    items.forEach(function (it) { s += circle(x + 7, y - 6, 6, { fill: it[0] }) + text(x + 19, y, it[1], { anchor: 'start', weight: 400 }); x += it[2]; });
    return s;
  }
  var LEG_PNE = [[PROTON, 'proton', 105], [NEUTRON, 'neutron', 112], [ELECTRON, 'electron', 112]];
  var LEG_E = [[ELECTRON, 'electron', 112]];

  /** Ô nguyên tố phóng to ở giữa khung. */
  function cell(z, sym, name, mass) {
    var x = 115, y = 20, w = 170, h = 190;
    return rect(x, y, w, h, { fill: '#fff', stroke: INK, w: 2.5, rx: 6 }) + text(x + 14, y + 32, z, { anchor: 'start', size: 24 }) +
      text(200, y + 110, sym, { size: 64 }) + text(200, y + 145, name, { size: 20, weight: 400 }) + text(200, y + 177, mass, { size: 22 });
  }
  /** Đoạn bảng tuần hoàn chu kì 2 và 3. fill(sym) cho màu nền ô; mark(sym) cho ô được khoanh hay tô. */
  var ROW2 = [['Li', 3], ['Be', 4], ['B', 5], ['C', 6], ['N', 7], ['O', 8], ['F', 9], ['Ne', 10]];
  var ROW3 = [['Na', 11], ['Mg', 12], ['Al', 13], ['Si', 14], ['P', 15], ['S', 16], ['Cl', 17], ['Ar', 18]];
  var GROUPS = ['IA', 'IIA', 'IIIA', 'IVA', 'VA', 'VIA', 'VIIA', 'VIIIA'];
  function table(fill, mark) {
    var x0 = 58, cw = 42, ch = 62, y0 = 40, s = '';
    GROUPS.forEach(function (g, i) { s += text(x0 + cw * i + cw / 2, y0 - 12, g, { size: 18, weight: 400, color: SOFT }); });
    [ROW2, ROW3].forEach(function (row, r) {
      var y = y0 + ch * r;
      s += text(29, y + 26, 'Chu kì', { weight: 400 }) + text(29, y + 50, String(r + 2));
      row.forEach(function (c, i) {
        var x = x0 + cw * i, m = mark(c[0]);
        s += rect(x, y, cw, ch, { fill: m === 'fill' ? '#fde68a' : fill(c[0]), stroke: INK, w: 1.2 }) + text(x + cw / 2, y + 22, String(c[1]), { size: 18, weight: 400, color: SOFT }) +
          text(x + cw / 2, y + 50, c[0], { size: 20 });
        if (m === 'ring') s += rect(x + 2.5, y + 2.5, cw - 5, ch - 5, { stroke: PROTON, w: 4, rx: 4 });
      });
    });
    return s;
  }

  var FIG = {};

  /** Một electron đặt ở góc deg (độ, chiều kim đồng hồ từ bên phải như toạ độ SVG) trên vòng bán kính r. */
  function eAt(x, y, r, deg, color, empty) {
    var a = deg * Math.PI / 180;
    return empty ? circle(x + r * Math.cos(a), y + r * Math.sin(a), 6, { stroke: color || ELECTRON, w: 2, dash: true }) : circle(x + r * Math.cos(a), y + r * Math.sin(a), 5, { fill: color || ELECTRON });
  }
  function shell(x, y, r) { return circle(x, y, r, { stroke: SOFT, w: 1.5 }); }
  function core(x, y, label, r) { return circle(x, y, r || 17, { fill: '#fee2e2', stroke: PROTON, w: 1.5 }) + text(x, y + 6.5, label, { color: PROTON }); }

  FIG['c7-atom-parts-de1'] = svg(255, atom(200, 118, 9, 10, [2, 7], [48, 88]) + legend(243, LEG_PNE),
    'Mô hình nguyên tử fluorine: hạt nhân có 9 proton và 10 neutron, lớp vỏ trong 2 electron, lớp vỏ ngoài 7 electron.',
    'Fluorine atom model: a nucleus with 9 protons and 10 neutrons, 2 electrons in the inner shell and 7 in the outer shell.');
  FIG['c7-atom-mass-de1'] = svg(255, atom(200, 118, 5, 6, [2, 3], [44, 84]) + legend(243, LEG_PNE),
    'Mô hình nguyên tử boron: hạt nhân có 5 proton và 6 neutron, lớp vỏ trong 2 electron, lớp vỏ ngoài 3 electron.',
    'Boron atom model: a nucleus with 5 protons and 6 neutrons, 2 electrons in the inner shell and 3 in the outer shell.');
  FIG['c7-element-id-de2'] = svg(265, atom(100, 105, 7, 7, [2, 5], [40, 74]) + atom(300, 105, 7, 8, [2, 5], [40, 74]) +
    text(100, 210, 'Nguyên tử X') + text(300, 210, 'Nguyên tử Y') + legend(250, LEG_PNE),
    'Hai mô hình nguyên tử. X: hạt nhân 7 proton, 7 neutron; Y: hạt nhân 7 proton, 8 neutron. Cả hai có lớp vỏ 2 và 5 electron.',
    'Two atom models. X: nucleus with 7 protons and 7 neutrons; Y: nucleus with 7 protons and 8 neutrons. Both have shells of 2 and 5 electrons.');
  FIG['c7-element-table-de1'] = svg(230, cell('15', 'P', 'Phosphorus', '31'),
    'Ô nguyên tố phóng to: góc trên trái số 15, giữa chữ P, bên dưới tên Phosphorus, hàng cuối số 31.',
    'Enlarged element cell: 15 in the top left corner, P in the middle, the name Phosphorus below and 31 on the last line.');
  FIG['c7-element-table-de2'] = svg(230, cell('13', 'Al', 'Aluminium', '27'),
    'Ô nguyên tố phóng to: góc trên trái số 13, giữa chữ Al, bên dưới tên Aluminium, hàng cuối số 27.',
    'Enlarged element cell: 13 in the top left corner, Al in the middle, the name Aluminium below and 27 on the last line.');
  FIG['c7-table-layout-de1'] = svg(180, table(function () { return '#fff'; }, function (x) { return x === 'Si' ? 'fill' : ''; }),
    'Đoạn bảng tuần hoàn: hàng chu kì 2 (Li đến Ne) và chu kì 3 (Na đến Ar), cột nhóm IA đến VIIIA; ô 14 Si tô vàng.',
    'Part of the periodic table: period 2 (Li to Ne) and period 3 (Na to Ar), groups IA to VIIIA; cell 14 Si is shaded yellow.');
  var METAL = ['Li', 'Be', 'Na', 'Mg', 'Al'], NOBLE = ['Ne', 'Ar'];
  FIG['c7-table-layout-de2'] = svg(215, table(function (x) { return METAL.indexOf(x) >= 0 ? '#dbeafe' : NOBLE.indexOf(x) >= 0 ? '#ede9fe' : '#fce7f3'; }, function (x) { return x === 'Ne' ? 'ring' : ''; }) +
    rect(70, 188, 20, 20, { fill: '#dbeafe', w: 1.2 }) + text(98, 204, 'kim loại', { anchor: 'start', weight: 400 }) +
    rect(220, 188, 20, 20, { fill: '#fce7f3', w: 1.2 }) + text(248, 204, 'phi kim', { anchor: 'start', weight: 400 }),
    'Đoạn bảng tuần hoàn chu kì 2 và 3, tô màu: kim loại (Li, Be, Na, Mg, Al) xanh nhạt, phi kim hồng nhạt, cột VIIIA (Ne, Ar) tím nhạt; ô 10 Ne được khoanh đỏ.',
    'Periods 2 and 3 of the periodic table, coloured: metals (Li, Be, Na, Mg, Al) light blue, nonmetals light pink, group VIIIA (Ne, Ar) light purple; cell 10 Ne is outlined in red.');
  FIG['c7-substance-de2'] = svg(215, [[138, 118], [200, 72], [262, 118]].map(function (c) { return circle(c[0], c[1], 38, { fill: '#ef4444', stroke: '#991b1b', w: 2 }) + text(c[0], c[1] + 9, 'O', { size: 26, color: '#fff' }); }).join('') +
    text(200, 195, 'Khí ozone (O₃)', { size: 20 }),
    'Mô hình phân tử ozone: 3 quả cầu đỏ giống hệt nhau, mỗi quả ghi O, nối thành góc gập.',
    'Ozone molecule model: 3 identical red spheres, each labelled O, joined in a bent shape.');
  FIG['c7-bond-model-de1'] = svg(265, shell(85, 110, 34) + eAt(85, 110, 34, 0) + core(85, 110, '+1', 16) +
    atom(275, 110, 17, null, [2, 8, 7], [32, 52, 74], { nr: 19 }) + text(175, 122, '?', { size: 32, color: SOFT }) +
    text(85, 212, 'H') + text(275, 212, 'Cl') + legend(252, LEG_E),
    'Hai nguyên tử đứng riêng: hydrogen (hạt nhân +1, 1 electron) và chlorine (hạt nhân +17, các lớp 2, 8, 7 electron); ở giữa có dấu hỏi.',
    'Two separate atoms: hydrogen (nucleus +1, 1 electron) and chlorine (nucleus +17, shells of 2, 8, 7 electrons); a question mark between them.');
  (function () {
    var Ca = [95, 112], O = [312, 112], s = '<defs><marker id="c7-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="' + INK + '"/></marker></defs>';
    [30, 45, 60].forEach(function (r, i) { s += shell(Ca[0], Ca[1], r) + electrons(Ca[0], Ca[1], r, [2, 8, 8][i], -90 + i * 11); });
    s += shell(Ca[0], Ca[1], 75) + eAt(Ca[0], Ca[1], 75, -16) + eAt(Ca[0], Ca[1], 75, 16) + core(Ca[0], Ca[1], '+20', 19);
    s += shell(O[0], O[1], 30) + electrons(O[0], O[1], 30, 2, -90) + shell(O[0], O[1], 54);
    [-60, -20, 20, 60, 100, 260].forEach(function (d) { s += eAt(O[0], O[1], 54, d); });
    s += eAt(O[0], O[1], 54, 196, ELECTRON, true) + eAt(O[0], O[1], 54, 164, ELECTRON, true) + core(O[0], O[1], '+8', 16);
    [[-16, 196], [16, 164]].forEach(function (p, i) {
      var a = p[0] * Math.PI / 180, b = p[1] * Math.PI / 180, x1 = Ca[0] + 75 * Math.cos(a) + 8, y1 = Ca[1] + 75 * Math.sin(a), x2 = O[0] + 54 * Math.cos(b) - 9, y2 = O[1] + 54 * Math.sin(b);
      s += '<path d="M' + f(x1) + ' ' + f(y1) + ' Q' + f((x1 + x2) / 2) + ' ' + f(i ? y1 + 34 : y1 - 34) + ' ' + f(x2) + ' ' + f(y2) + '" fill="none" stroke="' + INK + '" stroke-width="2" marker-end="url(#c7-arrow)"/>';
    });
    FIG['c7-bond-ion-de1'] = svg(262, s + text(Ca[0], 214, 'Ca') + text(O[0], 214, 'O') + legend(252, LEG_E),
      'Nguyên tử Ca (hạt nhân +20, các lớp 2, 8, 8, 2 electron) bên trái; hai mũi tên cong đưa 2 electron lớp ngoài của Ca sang hai chỗ trống ở lớp ngoài của nguyên tử O (hạt nhân +8, các lớp 2, 6 electron) bên phải.',
      'A Ca atom (nucleus +20, shells of 2, 8, 8, 2 electrons) on the left; two curved arrows carry its 2 outer electrons to two empty places in the outer shell of an O atom (nucleus +8, shells of 2, 6 electrons) on the right.');
  })();
  (function () {
    var C = [200, 138], d = 74, rC = 52, rH = 34, s = '', RED_E = '#dc2626';
    [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(function (u) { s += shell(C[0] + u[0] * d, C[1] + u[1] * d, rH); });
    s += shell(C[0], C[1], rC) + shell(C[0], C[1], 24) + electrons(C[0], C[1], 24, 2, 0);
    [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(function (u) {
      var m = 45, px = C[0] + u[0] * m, py = C[1] + u[1] * m, vx = -u[1] * 7, vy = u[0] * 7;
      s += circle(px + vx, py + vy, 5, { fill: ELECTRON }) + circle(px - vx, py - vy, 5, { fill: RED_E }) + core(C[0] + u[0] * d, C[1] + u[1] * d, '+1', 15);
    });
    s += core(C[0], C[1], '+6', 15);
    FIG['c7-bond-share-de1'] = svg(285, s +
      legend(275, [[ELECTRON, 'electron của C', 170], [RED_E, 'electron của H', 170]]),
      'Mô hình phân tử CH₄: nguyên tử C ở giữa (hạt nhân +6, lớp trong 2 electron) nối với 4 nguyên tử H (hạt nhân +1) ở trên, dưới, trái, phải; ở mỗi chỗ vòng C giao vòng H có 1 chấm xanh và 1 chấm đỏ.',
      'CH₄ model: a C atom in the middle (nucleus +6, 2 inner electrons) joined to 4 H atoms (nucleus +1) above, below, left and right; where the C ring meets each H ring there is 1 blue dot and 1 red dot.');
  })();
  (function () {
    var A = [140, 118], B = [260, 118], s = '';
    [A, B].forEach(function (P, k) {
      s += shell(P[0], P[1], 70) + shell(P[0], P[1], 24) + electrons(P[0], P[1], 24, 2, 0);
      (k ? [-80, -35, 35, 80] : [100, 145, 215, 260]).forEach(function (deg) { s += eAt(P[0], P[1], 70, deg); });
      s += core(P[0], P[1], '+8', 16);
    });
    FIG['c7-bond-share-de2'] = svg(262, s + text(200, 128, '?', { size: 26, color: SOFT }) + text(A[0], 214, 'O') + text(B[0], 214, 'O') + legend(252, LEG_E),
      'Mô hình phân tử O₂: hai nguyên tử O (hạt nhân +8, lớp trong 2 electron) có vòng lớp ngoài giao nhau; mỗi nguyên tử có 4 electron ở phía ngoài, vùng giao nhau để dấu hỏi.',
      'O₂ model: two O atoms (nucleus +8, 2 inner electrons) whose outer rings overlap; each atom has 4 electrons on its outer side, and the overlap shows a question mark.');
  })();

  KL.hoahoc7ReviewDrills = [
    { id: "on-nguyen-tu", title: {vi: "Ôn tập · Nguyên tử, nguyên tố, bảng tuần hoàn",en: "Review · Atoms, elements, the periodic table"},
      goal: { vi: "Mỗi kỹ năng 2 câu kiểu đề thi: một câu thông hiểu, một câu vận dụng.", en: "Two exam-style questions per skill: one to check understanding, one to apply it." },
      reviews: ["c7-atom","c7-elements","c7-periodic-table","c7-npk-label"],
      levels: [
        { key: "c7-atom-parts", title: { vi: "Đếm proton, neutron, electron; vì sao nguyên tử trung hoà điện", en: "Counting particles and explaining neutral atoms" }, count: 2 },
        { key: "c7-atom-mass", title: { vi: "Khối lượng nguyên tử (amu), mô hình nguyên tử", en: "Atomic mass and models" }, count: 2 },
        { key: "c7-element-id", title: { vi: "Nhận ra nguyên tố từ số proton và kí hiệu", en: "Identifying elements by protons and symbols" }, count: 2 },
        { key: "c7-element-table", title: { vi: "Đọc thông tin một ô nguyên tố", en: "Reading element information in the periodic table" }, count: 2 },
        { key: "c7-npk-element", title: { vi: "Đọc chữ N, P, K trên nhãn phân bón", en: "Reading N, P and K on a fertiliser label" }, count: 2 },
        { key: "c7-npk-mass", title: { vi: "Tính số kg chất từ phần trăm trên nhãn", en: "Working out kilograms from label percentages" }, count: 2 },
        { key: "c7-table-layout", title: { vi: "Ô, nhóm, chu kì; kim loại, phi kim, khí hiếm", en: "Reading element cells, groups and periods" }, count: 2 }],
      questions: [
    q("c7-atom-parts-de1", "find-error", "c7-atom-parts", "c7-atom", "Nhìn mô hình nguyên tử fluorine (9 proton, 10 neutron, 9 electron). Minh nói nguyên tử mang điện dương vì hạt nhân có 19 hạt. Minh sai ở đâu?", "Look at the fluorine atom model (9 protons, 10 neutrons, 9 electrons). Minh says the atom is positive because the nucleus has 19 particles. What is wrong?",
      [
        o("Hạt nhân chỉ có 9 hạt nên mang điện âm", "Nucleus has only 9 particles so it is negative", "Hạt nhân có 9 proton mang điện dương và 10 neutron không mang điện, tổng 19 hạt.", "The nucleus has 9 positive protons and 10 neutral neutrons, totalling 19 particles."), // lỗi: bỏ qua neutron và nhầm dấu proton
        o("Neutron không mang điện, 9p cân bằng 9e", "Neutrons have no charge; 9p balance 9e", "Điện tích dương của 9 proton cân bằng điện tích âm của 9 electron nên nguyên tử trung hoà điện.", "Nine positive protons balance nine negative electrons, so the atom is electrically neutral.", true),
        o("Electron mang điện dương nên nguyên tử dương", "Electrons are positive so the atom is positive", "Electron mang điện tích âm, còn proton trong hạt nhân mới mang điện tích dương.", "Electrons carry negative charge; protons in the nucleus carry positive charge."), // lỗi: nhầm dấu điện tích của electron
        o("Minh nói đúng vì số hạt nhân lớn hơn 9", "Minh is right since 19 exceeds 9", "Neutron không mang điện nên không làm tăng điện tích dương của hạt nhân.", "Neutrons carry no charge, so they do not add positive charge to the nucleus.")], // lỗi: cộng cả neutron vào điện tích hạt nhân
      "Neutron không mang điện; số proton (9) bằng số electron (9) nên nguyên tử fluorine trung hoà về điện.",
      "Neutrons are neutral, and 9 protons balance 9 electrons, so the fluorine atom is neutral.", FIG["c7-atom-parts-de1"]),
    q("c7-atom-parts-de2", "compute", "c7-atom-parts", "c7-atom", "Một nguyên tử aluminium có tổng 40 hạt gồm proton, neutron và electron, trong đó hạt nhân có 13 proton. Nguyên tử này có bao nhiêu neutron?", "An aluminium atom has 40 total subatomic particles (protons, neutrons, electrons), with 13 protons in its nucleus. How many neutrons does it have?",
      [
        o("13 neutron", "13 neutrons", "Số electron bằng 13, còn số neutron không luôn bằng proton; hãy trừ p và e khỏi 40.", "There are 13 electrons, and neutrons do not always equal protons; subtract p and e from 40."), // lỗi: tưởng số neutron luôn bằng số proton
        o("27 neutron", "27 neutrons", "27 là tổng số neutron và electron; hãy trừ đi 13 electron để tìm số neutron.", "27 is neutrons plus electrons; subtract the 13 electrons to find neutrons."), // lỗi: quên trừ số electron
        o("26 neutron", "26 neutrons", "26 là tổng proton và electron; hãy lấy tổng 40 hạt trừ đi 26.", "26 is protons plus electrons; subtract 26 from the 40 particles."), // lỗi: lấy 13 × 2 thay vì lấy 40 trừ 26
        o("14 neutron", "14 neutrons", "Nguyên tử trung hoà nên có 13 electron; số neutron là 40 − 13 − 13 = 14 hạt.", "A neutral atom has 13 electrons, so neutrons = 40 − 13 − 13 = 14.", true)],
      "Vì số electron bằng số proton (13) nên số neutron = 40 − 13 − 13 = 14.",
      "Electrons equal protons (13), so neutrons = 40 − 13 − 13 = 14."),
    q("c7-atom-mass-de1", "find-error", "c7-atom-mass", "c7-atom", "Nhìn mô hình nguyên tử boron (5 proton, 6 neutron, 5 electron). Lan tính khối lượng nguyên tử bằng 5 + 6 + 5 = 16 amu. Lan sai ở đâu?", "Look at the boron atom model (5 protons, 6 neutrons, 5 electrons). Lan calculates its atomic mass as 5 + 6 + 5 = 16 amu. What is wrong?",
      [
        o("Cộng thêm 5 electron rất nhẹ", "Added 5 very light electrons", "Khối lượng electron không đáng kể so với proton và neutron, nên khối lượng nguyên tử boron khoảng 5 + 6 = 11 amu.", "Electron mass is negligible compared to protons and neutrons, so boron's mass is about 5 + 6 = 11 amu.", true),
        o("Phải cộng thêm 6 neutron nữa thành 22 amu", "Must add 6 more neutrons to get 22 amu", "Hạt nhân chỉ có 5 proton và 6 neutron, mỗi hạt nặng khoảng 1 amu nên tổng là 11 amu.", "The nucleus has 5 protons and 6 neutrons at ~1 amu each, totalling 11 amu."), // lỗi: nhân đôi số neutron
        o("Quên trừ 5 electron nên phải bằng 6 amu", "Forgot to subtract 5 electrons to get 6 amu", "Khối lượng nguyên tử tập trung ở hạt nhân (proton + neutron = 11 amu), không trừ electron.", "Atomic mass equals protons plus neutrons (11 amu); never subtract electrons."), // lỗi: trừ electron khỏi khối lượng hạt nhân
        o("Lan tính đúng rồi", "Lan calculated right", "Electron nhẹ hơn proton gần 2 000 lần nên không tính 1 amu mỗi electron.", "Electrons are nearly 2,000 times lighter than protons, not 1 amu each.")], // lỗi: tưởng mỗi electron nặng 1 amu
      "Khối lượng nguyên tử hầu như tập trung ở hạt nhân: 5 + 6 = 11 amu (bỏ qua khối lượng electron).",
      "Atomic mass is concentrated in the nucleus: 5 + 6 = 11 amu (electrons are negligible).", FIG["c7-atom-mass-de1"]),
    q("c7-atom-mass-de2", "compute", "c7-atom-mass", "c7-atom", "Biết khối lượng nguyên tử magnesium là 24 amu và carbon là 12 amu. Nguyên tử magnesium nặng gấp mấy lần nguyên tử carbon?", "Magnesium has an atomic mass of 24 amu and carbon has 12 amu. How many times heavier is a magnesium atom than a carbon atom?",
      [
        o("12 lần", "12 times", "Hỏi nặng gấp mấy lần phải dùng phép chia 24 : 12, không trừ 24 − 12.", "To find how many times heavier, divide 24 by 12 instead of subtracting 24 − 12."), // lỗi: trừ 24 − 12 thay vì chia
        o("0,5 lần", "0.5 times", "Magnesium (24 amu) nặng hơn carbon (12 amu), nên hãy lấy 24 chia cho 12.", "Magnesium (24 amu) is heavier than carbon (12 amu), so divide 24 by 12."), // lỗi: chia ngược 12 : 24
        o("2 lần", "2 times", "Tỉ số khối lượng là 24 : 12 = 2, nên nguyên tử magnesium nặng gấp 2 lần nguyên tử carbon.", "The mass ratio is 24 ÷ 12 = 2, so magnesium is twice as heavy as carbon.", true),
        o("36 lần", "36 times", "Cộng 24 + 12 ra tổng khối lượng hai nguyên tử, không phải tỉ số nặng gấp mấy lần.", "Adding 24 + 12 gives total mass, not how many times heavier.")], // lỗi: cộng 24 + 12
      "Ta lấy 24 : 12 = 2, vậy nguyên tử magnesium nặng gấp 2 lần nguyên tử carbon.",
      "24 ÷ 12 = 2, so a magnesium atom is 2 times heavier than a carbon atom."),
    q("c7-element-id-de1", "find-error", "c7-element-id", "c7-elements", "Nam viết kí hiệu hoá học của nguyên tố chlorine là CL và calcium là ca. Nam viết sai quy tắc nào?", "Nam writes chemical symbols as CL for chlorine and ca for calcium. Which rule did Nam break?",
      [
        o("Mọi kí hiệu hoá học chỉ được có một chữ cái", "Every chemical symbol must have one letter", "Kí hiệu hoá học có thể gồm một hoặc hai chữ cái như Cl, Ca, Na, Fe.", "Chemical symbols can have one or two letters, such as Cl, Ca, Na, and Fe."), // lỗi: tưởng không có kí hiệu hai chữ cái
        o("Phải viết in hoa tất cả các chữ cái", "All letters must be uppercase", "Nếu viết hoa cả hai chữ sẽ dễ nhầm thành hai nguyên tố ghép lại; kiểm tra lại quy ước.", "Capitalising both letters makes it look like two elements combined; check the symbol rule."), // lỗi: hiểu ngược quy tắc chữ hoa, chữ thường
        o("Chữ đầu viết hoa, chữ thứ hai viết thường", "First letter capital, second letter lowercase", "Kí hiệu đúng của chlorine là Cl và calcium là Ca, không viết CL hay ca.", "Correct symbols are Cl for chlorine and Ca for calcium, never CL or ca.", true),
        o("Nam viết đúng cả hai kí hiệu", "Nam wrote both symbols right", "Viết sai chữ hoa hay chữ thường có thể gây nhầm sang hợp chất hoặc sai quy ước quốc tế.", "Wrong capitalisation breaks international IUPAC notation and causes confusion.")], // lỗi: không phân biệt chữ hoa và chữ thường
      "Quy ước kí hiệu hai chữ cái: chữ cái đầu in hoa, chữ cái thứ hai viết thường (Cl, Ca).",
      "Two-letter symbols use an uppercase first letter and lowercase second letter (Cl, Ca)."),
    q("c7-element-id-de2", "explain", "c7-element-id", "c7-elements", "Nhìn mô hình hai nguyên tử X (7 proton, 7 neutron) và Y (7 proton, 8 neutron). Hai nguyên tử X và Y có thuộc cùng một nguyên tố hoá học không?", "Look at atoms X (7 protons, 7 neutrons) and Y (7 protons, 8 neutrons). Do atoms X and Y belong to the same chemical element?",
      [
        o("Có, vì đều có 7 proton", "Yes, both have 7 protons", "Nguyên tố hoá học là tập hợp các nguyên tử cùng số proton trong hạt nhân (đều là nitrogen).", "A chemical element consists of atoms with the same proton count (both are nitrogen).", true),
        o("Không, vì số neutron của X và Y khác nhau", "No, because their neutron counts differ", "Các nguyên tử cùng một nguyên tố có thể khác số neutron, miễn là có cùng số proton.", "Atoms of the same element can differ in neutrons as long as protons match."), // lỗi: tưởng phải giống cả neutron
        o("Không, vì khối lượng nguyên tử khác nhau", "No, because their atomic masses differ", "Khối lượng khác nhau là do khác số neutron; hãy kiểm tra lại hạt nào quyết định nguyên tố.", "The different masses come from different neutron counts; check which particle defines an element."), // lỗi: dựa vào khối lượng thay vì số proton
        o("Chưa kết luận được vì chưa biết tên chất", "Cannot tell without knowing the substance name", "Không cần biết tên chất; chỉ cần so sánh loại hạt quyết định nguyên tố trong hạt nhân.", "You do not need the substance name; compare the particle that defines an element.")], // lỗi: không biết số proton quyết định nguyên tố
      "X và Y đều có 7 proton trong hạt nhân nên đều thuộc cùng nguyên tố nitrogen (N).",
      "Both X and Y have 7 protons in the nucleus, so both belong to nitrogen (N).", FIG["c7-element-id-de2"]),
    q("c7-element-table-de1", "compute", "c7-element-table", "c7-elements", "Nhìn ô nguyên tố phosphorus trong bảng tuần hoàn. Nguyên tử phosphorus có bao nhiêu proton và khối lượng nguyên tử bằng bao nhiêu?", "Look at the phosphorus cell from the periodic table. How many protons and what atomic mass does a phosphorus atom have?",
      [
        o("31 proton và 15 amu", "31 protons and 15 amu", "Con đã đọc ngược vị trí hai số trong ô nguyên tố; hãy kiểm tra ý nghĩa số trên và số dưới.", "You swapped the two numbers in the tile; check what the top and bottom numbers represent."), // lỗi: đảo ngược số hiệu nguyên tử và khối lượng nguyên tử
        o("15 proton và 15 amu", "15 protons and 15 amu", "15 mới là số proton; khối lượng nguyên tử tính cả neutron được ghi ở hàng cuối ô.", "15 is only the proton count; the atomic mass (including neutrons) is shown at the bottom."), // lỗi: lấy số proton làm khối lượng nguyên tử
        o("16 proton và 31 amu", "16 protons and 31 amu", "16 là số neutron (31 − 15); số proton đọc trực tiếp ở góc trên trái ô.", "16 is the neutron count (31 − 15); read the proton number at the top-left of the tile."), // lỗi: lấy 31 − 15 ra số neutron
        o("15 proton và 31 amu", "15 protons and 31 amu", "Số hiệu nguyên tử 15 cho biết có 15 proton, còn số 31 ở dưới là khối lượng nguyên tử (amu).", "Atomic number 15 gives 15 protons, and 31 at the bottom is the atomic mass in amu.", true)],
      "Trong ô nguyên tố, số hiệu nguyên tử là 15 (15 proton) và khối lượng nguyên tử là 31 amu.",
      "The cell shows atomic number 15 (15 protons) and atomic mass 31 amu.", FIG["c7-element-table-de1"]),
    q("c7-element-table-de2", "find-error", "c7-element-table", "c7-elements", "Nhìn ô nguyên tố aluminium (số hiệu 13, khối lượng 27). Hà kết luận nguyên tử aluminium có 27 electron ở lớp vỏ. Hà sai ở đâu?", "Look at the aluminium cell (atomic number 13, mass 27). Ha concludes an aluminium atom has 27 electrons. What is wrong?",
      [
        o("Nguyên tử aluminium có 14 electron", "Aluminium has 14 electrons", "27 − 13 = 14 là số neutron; số electron bằng số hiệu nguyên tử là 13.", "27 − 13 = 14 is the neutron count; electrons equal atomic number 13."), // lỗi: lấy số neutron làm số electron
        o("Nhầm khối lượng nguyên tử với số electron", "Confused atomic mass with electrons", "Số electron bằng số proton (bằng số hiệu nguyên tử 13), còn 27 là khối lượng nguyên tử.", "Electrons equal protons (atomic number 13), while 27 is the atomic mass.", true),
        o("Nguyên tử aluminium có 40 electron", "Aluminium has 40 electrons", "Không cộng số hiệu với khối lượng; số electron đúng bằng số hiệu nguyên tử là 13.", "Do not add 13 and 27; electron count simply equals atomic number 13."), // lỗi: cộng 13 + 27
        o("Hà đọc đúng số electron rồi", "Ha read the electron count right", "27 là khối lượng nguyên tử (tổng proton và neutron); số electron chỉ bằng 13.", "27 is the atomic mass (protons plus neutrons); there are only 13 electrons.")], // lỗi: tưởng số dưới cùng là số electron
      "Số hiệu nguyên tử bằng số proton và bằng số electron (13), còn 27 là khối lượng nguyên tử.",
      "Atomic number equals protons and electrons (13), whereas 27 is the atomic mass.", FIG["c7-element-table-de2"]),
    q("c7-table-layout-de1", "explain", "c7-table-layout", "c7-periodic-table", "Nhìn đoạn bảng tuần hoàn gồm chu kì 2 và chu kì 3. Nguyên tố silicon (Si, Z = 14) thuộc chu kì mấy và có mấy lớp electron?", "Look at the periodic table excerpt of periods 2 and 3. Which period is silicon (Si, Z = 14) in, and how many electron shells does it have?",
      [
        o("Chu kì 2, có 2 lớp electron", "Period 2, 2 electron shells", "Hàng trên là chu kì 2 (C ở ô 6); silicon (ô 14) nằm ở hàng dưới thuộc chu kì 3.", "The top row is period 2 (C is 6); silicon (14) sits in the row below, period 3."), // lỗi: nhìn nhầm sang hàng của C
        o("Chu kì 3, có 3 lớp electron", "Period 3, 3 electron shells", "Số thứ tự chu kì bằng số lớp electron, nên Si ở chu kì 3 có 3 lớp electron (2, 8, 4).", "Period number equals the number of electron shells, so period 3 means 3 shells (2, 8, 4).", true),
        o("Chu kì 4, có 4 lớp electron", "Period 4, 4 electron shells", "IVA là nhóm (cho biết 4 electron lớp ngoài cùng), còn hàng ngang của Si là chu kì 3.", "Group IVA gives 4 outer electrons, while silicon's horizontal row is period 3."), // lỗi: nhầm số nhóm IVA với số chu kì
        o("Chu kì 3, có 4 lớp electron", "Period 3, 4 electron shells", "Số lớp electron luôn bằng số thứ tự chu kì; hãy kiểm tra lại xem chu kì 3 có mấy lớp electron.", "The number of electron shells equals the period number; recheck how many shells period 3 has.")], // lỗi: tách rời số chu kì và số lớp electron
      "Silicon nằm ở hàng ngang chu kì 3 nên nguyên tử Si có đúng 3 lớp electron.",
      "Silicon is in horizontal period 3, so a silicon atom has 3 electron shells.", FIG["c7-table-layout-de1"]),
    q("c7-table-layout-de2", "find-error", "c7-table-layout", "c7-periodic-table", "Nhìn đoạn bảng tuần hoàn: neon (Ne, nhóm VIIIA) ở cột ngoài cùng bên phải. Khoa xếp neon vào nhóm kim loại vì nó ở cuối hàng. Khoa sai ở đâu?", "Look at the periodic table excerpt: neon (Ne, group VIIIA) is on the far right. Khoa classifies neon as a metal. What is wrong?",
      [
        o("Neon là phi kim mạnh nhất", "Neon is the strongest nonmetal", "Nhóm VIIA (như F, Cl) mới là phi kim mạnh; hãy xem lại tên nhóm của cột VIIIA ngoài cùng bên phải.", "Group VIIA (like F, Cl) are strong non-metals; recheck the name of group VIIIA on the far right."), // lỗi: nhầm khí hiếm với phi kim nhóm VIIA
        o("Kim loại nằm ở cột ngoài cùng bên phải", "Metals lie in the far-right column", "Kim loại nằm chủ yếu ở bên trái và giữa bảng, không nằm ở cột VIIIA bên phải.", "Metals occupy the left and centre of the table, not column VIIIA on the right."), // lỗi: đảo ngược vị trí kim loại và khí hiếm
        o("Khoa xếp đúng vì mọi nguyên tố chu kì 2 đều là kim loại", "Khoa is right; all period 2 elements are metals", "Chu kì 2 có kim loại (Li, Be), phi kim (B, C, N, O, F) và khí hiếm (Ne).", "Period 2 includes metals (Li, Be), nonmetals (B to F), and a noble gas (Ne)."), // lỗi: tưởng cả hàng đều là kim loại
        o("Cột VIIIA là nhóm khí hiếm", "Column VIIIA holds noble gases", "Nhóm VIIIA gồm các nguyên tố khí hiếm (He, Ne, Ar…) có lớp vỏ ngoài cùng bền vững.", "Group VIIIA contains noble gases (He, Ne, Ar) with stable outer shells.", true)],
      "Neon (Ne) thuộc nhóm VIIIA ở cột ngoài cùng bên phải bảng tuần hoàn nên là khí hiếm, không phải kim loại.",
      "Neon sits in group VIIIA on the far right, making it a noble gas, not a metal.", FIG["c7-table-layout-de2"]),
    q("c7-npk-mass-de1", "compute", "c7-npk-mass", "c7-npk-label", "Một bao phân NPK 20-10-10 nặng 40 kg (giả sử). Trong bao có bao nhiêu ki-lô-gam đạm (N)?", "A 40 kg bag of NPK 20-10-10 (assumed). How many kilograms of nitrogen (N) does it hold?",
      [
        o("8 kg", "8 kg", "Đúng: 20% của 40 kg là 0,2 · 40 = 8 kg.", "Right: 20% of 40 kg is 0.2 · 40 = 8 kg.", true),
        o("20 kg", "20 kg", "20 là phần trăm ghi trên nhãn, chưa nhân với khối lượng bao.", "20 is the percentage on the label, not yet multiplied by the bag mass.", false),
        o("4 kg", "4 kg", "4 kg là 10% của 40 kg, ứng với số thứ hai hoặc thứ ba.", "4 kg is 10% of 40 kg, which matches the second or third number.", false),
        o("16 kg", "16 kg", "16 kg là 40% của bao, cộng cả ba chỉ số thay vì chỉ lấy N.", "16 kg is 40% of the bag: it adds all three numbers instead of N only.", false)],
      "Khối lượng N = 20% · 40 kg = 0,2 · 40 = 8 kg.",
      "Mass of N = 20% · 40 kg = 0.2 · 40 = 8 kg."),
    q("c7-npk-mass-de2", "find-error", "c7-npk-mass", "c7-npk-label", "Bao NPK 16-16-8 nặng 25 kg (giả sử). Hùng tính: \"Kali quy đổi K₂O là 8 kg vì nhãn ghi 8.\" Hùng sai ở đâu?", "A 25 kg bag of NPK 16-16-8 (assumed). Hung says: \"The K₂O is 8 kg because the label says 8.\" What is wrong?",
      [
        o("Số 8 là số kg cho mọi cỡ bao", "The 8 is kilograms for any bag size", "Số trên nhãn là phần trăm, nên số kg đổi theo cỡ bao.", "The label numbers are percentages, so the kilograms change with the bag size.", false),
        o("8 là % nên K₂O là 8% · 25 = 2 kg", "8 is a %, so K₂O is 8% · 25 = 2 kg", "Đúng: 0,08 · 25 = 2 kg.", "Right: 0.08 · 25 = 2 kg.", true),
        o("Phải cộng 16 + 16 + 8 = 40 kg", "You must add 16 + 16 + 8 = 40 kg", "Cộng ba chỉ số không cho khối lượng riêng của K₂O.", "Adding the three numbers does not give the K₂O mass.", false),
        o("Số thứ ba là phần trăm lân", "The third number is phosphate", "Thứ tự trên nhãn là N – P₂O₅ – K₂O; số thứ ba là K₂O.", "The label order is N – P₂O₅ – K₂O; the third number is K₂O.", false)],
      "Số trên nhãn là phần trăm khối lượng: K₂O = 8% · 25 kg = 2 kg.",
      "Label numbers are mass percentages: K₂O = 8% · 25 kg = 2 kg."),
    q("c7-npk-element-de1", "explain", "c7-npk-element", "c7-npk-label", "Trên nhãn phân bón, chữ N trong \"NPK\" là kí hiệu của nguyên tố nào?", "On a fertiliser label, the N in \"NPK\" is the symbol of which element?",
      [
        o("Natri, vì tên bắt đầu bằng N", "Sodium, since its name starts with N", "Natri có kí hiệu Na, không phải N.", "Sodium's symbol is Na, not N.", false),
        o("Neon, một khí hiếm", "Neon, a noble gas", "Neon có kí hiệu Ne và không dùng làm phân bón.", "Neon's symbol is Ne and it is not used as fertiliser.", false),
        o("Nitrogen, nguyên tố cây cần để ra lá", "Nitrogen, which plants need for leaves", "Đúng: N là nitrogen (nitơ), phần \"đạm\" của phân.", "Right: N is nitrogen, the nitrogen part of the fertiliser.", true),
        o("Nickel, một kim loại", "Nickel, a metal", "Nickel có kí hiệu Ni.", "Nickel's symbol is Ni.", false)],
      "Kí hiệu N là nitrogen; trên bao phân, N cho biết phần trăm đạm.",
      "The symbol N is nitrogen; on a bag it gives the nitrogen percentage."),
    q("c7-npk-element-de2", "real-world", "c7-npk-element", "c7-npk-label", "Hai bao có nhãn NPK 15-5-20 và NPK 20-20-15 (giả sử). Cây đang nuôi quả cần nhiều kali. Con chọn bao nào và nhìn số nào?", "Two bags read NPK 15-5-20 and NPK 20-20-15 (assumed). A fruiting tree needs a lot of potassium. Which bag, and which number do you look at?",
      [
        o("Bao 20-20-15, vì số đầu lớn nhất", "20-20-15, because its first number is largest", "Số đầu là N (đạm), không phải kali.", "The first number is N (nitrogen), not potassium.", false),
        o("Hai bao như nhau vì đều có ba số", "Both are the same because both have three numbers", "Ba số khác nhau cho tỉ lệ chất khác nhau.", "Different numbers mean different nutrient shares.", false),
        o("Bao 20-20-15, vì tổng ba số lớn hơn", "20-20-15, because its total is larger", "Tổng lớn hơn không nói phần kali lớn hơn.", "A larger total does not mean more potassium.", false),
        o("Bao 15-5-20, vì số thứ ba (K₂O) lớn hơn", "15-5-20, because its third number (K₂O) is larger", "Đúng: số thứ ba là K₂O, 20 lớn hơn 15.", "Right: the third number is K₂O, and 20 is more than 15.", true)],
      "Kali ứng với số thứ ba (K₂O); 20% lớn hơn 15% nên chọn bao 15-5-20.",
      "Potassium is the third number (K₂O); 20% beats 15%, so pick 15-5-20.")
      ] },
    { id: "on-phan-tu-lien-ket", title: {vi: "Ôn tập · Đơn chất, hợp chất, liên kết hoá học",en: "Review · Elements, compounds, chemical bonds"},
      goal: { vi: "Mỗi kỹ năng 2 câu kiểu đề thi: một câu thông hiểu, một câu vận dụng.", en: "Two exam-style questions per skill: one to check understanding, one to apply it." },
      reviews: ["c7-molecules","c7-bonds"],
      levels: [
        { key: "c7-substance", title: { vi: "Đơn chất, hợp chất; đọc công thức phân tử", en: "Classifying substances and interpreting molecular formulas" }, count: 2 },
        { key: "c7-bond-model", title: { vi: "Cho nhận electron hay dùng chung electron", en: "Distinguishing transfer and sharing of electrons" }, count: 2 },
        { key: "c7-substance-properties", title: { vi: "Liên kết và tính chất (tan, dẫn điện, nhiệt độ sôi)", en: "Relating bonding to electrical conduction" }, count: 2 },
        { key: "c7-bond-ion", title: { vi: "Sự tạo ion, liên kết ion", en: "Explaining ion formation and ionic bonding" }, count: 2 },
        { key: "c7-bond-share", title: { vi: "Đọc mô hình liên kết cộng hoá trị", en: "Interpreting covalent bond models" }, count: 2 }],
      questions: [
    q("c7-substance-de1", "real-world", "c7-substance", "c7-molecules", "Bình khí oxygen y tế chứa khí O₂, còn khí thở ra có nhiều khí CO₂. Chất nào là đơn chất, chất nào là hợp chất?", "A medical cylinder holds oxygen gas (O₂), while exhaled air contains carbon dioxide (CO₂). Which is an element and which is a compound?",
      [
        o("O₂ là đơn chất, CO₂ là hợp chất", "O₂ is an element, CO₂ is a compound", "O₂ chỉ tạo nên từ một nguyên tố oxygen nên là đơn chất; CO₂ gồm hai nguyên tố C và O nên là hợp chất.", "O₂ is made of only oxygen (an element), while CO₂ contains carbon and oxygen (a compound).", true),
        o("Cả O₂ và CO₂ đều là hợp chất", "Both O₂ and CO₂ are compounds", "Phân tử O₂ có 2 nguyên tử nhưng đều là nguyên tử oxygen (1 nguyên tố) nên vẫn là đơn chất.", "O₂ has 2 atoms, but both are oxygen (one element), so it is still an element."), // lỗi: thấy chỉ số 2 trong O₂ nên tưởng hợp chất
        o("O₂ là hợp chất, CO₂ là đơn chất", "O₂ is a compound, CO₂ is an element", "Đơn chất chỉ tạo từ 1 nguyên tố, còn hợp chất tạo từ 2 nguyên tố trở lên; hãy đếm lại số nguyên tố.", "An element is made of 1 kind of atom, while a compound has 2 or more; recount the elements."), // lỗi: đảo ngược định nghĩa đơn chất và hợp chất
        o("Cả O₂ và CO₂ đều là đơn chất", "Both O₂ and CO₂ are elements", "CO₂ tạo từ hai nguyên tố khác nhau là carbon và oxygen nên là hợp chất.", "CO₂ is formed from two different elements (carbon and oxygen), so it is a compound.")], // lỗi: tưởng chất khí nào cũng là đơn chất
      "O₂ tạo từ 1 nguyên tố (oxygen) là đơn chất; CO₂ tạo từ 2 nguyên tố (carbon, oxygen) là hợp chất.",
      "O₂ has one element (elemental substance); CO₂ has two elements (compound)."),
    q("c7-substance-de2", "find-error", "c7-substance", "c7-molecules", "Nhìn mô hình phân tử khí ozone (O₃) có 3 nguyên tử oxygen dính nhau. Tú nói O₃ là hợp chất vì có tới 3 nguyên tử. Tú sai ở đâu?", "Look at the ozone (O₃) molecule model with 3 bonded oxygen atoms. Tu calls O₃ a compound because it has 3 atoms. What is wrong?",
      [
        o("Phân tử O₃ chỉ có 2 nguyên tử", "O₃ molecule has only 2 atoms", "O₃ đúng là có 3 nguyên tử oxygen, nhưng cả 3 đều thuộc cùng một nguyên tố.", "O₃ does have 3 oxygen atoms, yet all 3 belong to the same element."), // lỗi: nhầm O₃ với O₂
        o("Chỉ chất rắn mới là đơn chất", "Only solids can be elements", "Đơn chất có thể là khí (O₂, O₃, N₂), lỏng hoặc rắn, miễn chỉ gồm một nguyên tố.", "Elements can be gases, liquids, or solids as long as only one element is present."), // lỗi: nhầm trạng thái vật lí với phân loại chất
        o("Cả 3 nguyên tử đều là oxygen", "All 3 atoms are oxygen", "Phân biệt đơn chất hay hợp chất dựa vào số nguyên tố, không dựa vào số nguyên tử; O₃ chỉ có 1 nguyên tố O nên là đơn chất.", "Element vs compound depends on element types, not atom count; O₃ has only oxygen, so it is an element.", true),
        o("Tú nói đúng vì hợp chất có từ 3 nguyên tử trở lên", "Tu is right since compounds have 3+ atoms", "Ví dụ NaCl chỉ có 2 nguyên tử nhưng là hợp chất, còn O₃ có 3 nguyên tử cùng loại lại là đơn chất.", "NaCl has 2 atoms yet is a compound, while O₃ has 3 identical atoms and is an element.")], // lỗi: nhầm số nguyên tử với số nguyên tố
      "O₃ chỉ tạo nên từ một nguyên tố hoá học duy nhất là oxygen nên O₃ là đơn chất.",
      "O₃ consists of only one element (oxygen), making it an elemental substance.", FIG["c7-substance-de2"]),
    q("c7-bond-model-de1", "explain", "c7-bond-model", "c7-molecules", "Nhìn mô hình hai nguyên tử hydrogen (1e) và chlorine (2, 8, 7) tạo phân tử HCl. Hai nguyên tử này liên kết bằng cách nào?", "Look at hydrogen (1e) and chlorine (2, 8, 7) forming an HCl molecule. How do these two atoms bond?",
      [
        o("H nhường hẳn 1 electron cho Cl", "H gives away 1 electron to Cl", "Cả H và Cl đều là phi kim nên không nhường nhận hẳn electron để tạo ion H⁺ và Cl⁻.", "Both H and Cl are non-metals, so they do not transfer electrons to form H⁺ and Cl⁻ ions."), // lỗi: nhầm liên kết cộng hoá trị với liên kết ion
        o("Cl nhường hẳn 1 electron cho H", "Cl gives away 1 electron to H", "Cl có 7 electron lớp ngoài cùng nên cần thêm 1 electron (bằng cách góp chung), không nhường electron.", "Cl has 7 outer electrons and needs 1 more by sharing, not giving one away."), // lỗi: hiểu ngược xu hướng của Cl
        o("Góp chung 1 cặp electron", "Share 1 pair of electrons", "H góp 1e và Cl góp 1e tạo 1 cặp electron dùng chung, giúp H đạt 2e (như He) và Cl đạt 8e (như Ar).", "H and Cl each contribute 1 electron to share a pair, giving H 2e and Cl 8 outer electrons.", true),
        o("Không trao đổi hay dùng chung electron", "Neither transfer nor share electrons", "Hãy nhìn vùng giao nhau giữa hai lớp vỏ trên hình: hai nguyên tử có dùng chung electron không?", "Look at the overlapping shells in the diagram: are the two atoms sharing electrons?")], // lỗi: tưởng hai nguyên tử chỉ dính cơ học
      "Giữa hai nguyên tử phi kim H và Cl hình thành liên kết bằng cách góp chung 1 cặp electron.",
      "Nonmetals H and Cl bond by sharing 1 pair of electrons.", FIG["c7-bond-model-de1"]),
    q("c7-bond-model-de2", "find-error", "c7-bond-model", "c7-molecules", "Khi potassium (K, kim loại) kết hợp fluorine (F, phi kim) tạo KF, Huy nói hai nguyên tử dùng chung electron. Huy sai ở đâu?", "When potassium (K, metal) combines with fluorine (F, nonmetal) to form KF, Huy says they share electrons. What is wrong?",
      [
        o("Kim loại K nhường electron cho phi kim F", "Metal K transfers an electron to F", "K (1e lớp ngoài) nhường 1e cho F (7e lớp ngoài) tạo ion K⁺ và F⁻ hút nhau (liên kết ion).", "K (1 outer e) transfers 1e to F (7 outer e), forming K⁺ and F⁻ ions (ionic bond).", true),
        o("Phi kim F nhường 7 electron cho kim loại K", "Nonmetal F gives 7 electrons to metal K", "F chỉ cần nhận thêm 1e để đủ 8e lớp ngoài cùng, không nhường đi 7e.", "F only needs 1 electron to reach 8 outer electrons; it never gives away 7."), // lỗi: đảo ngược chiều cho – nhận electron
        o("K và F không thể tạo liên kết với nhau", "K and F cannot bond together", "Kim loại điển hình (K) và phi kim điển hình (F) rất dễ kết hợp bằng liên kết ion.", "Typical metals (K) and nonmetals (F) readily form ionic bonds."), // lỗi: tưởng kim loại không phản ứng phi kim
        o("Huy nói đúng vì mọi phân tử đều dùng chung electron", "Huy is right; all bonds share electrons", "Hợp chất giữa kim loại điển hình và phi kim điển hình thường hình thành bằng cách cho – nhận electron.", "Compounds between typical metals and nonmetals form via electron transfer, not sharing.")], // lỗi: đồng nhất mọi liên kết là cộng hoá trị
      "K (kim loại) nhường 1 electron cho F (phi kim) để tạo liên kết ion trong KF, không dùng chung electron.",
      "Metal K transfers 1 electron to nonmetal F to form ionic KF rather than sharing."),
    q("c7-substance-properties-de1", "real-world", "c7-substance-properties", "c7-molecules", "Hoà tan muối ăn (hợp chất ion) và đường ăn (hợp chất cộng hoá trị) vào hai cốc nước cất riêng. Dung dịch nào dẫn điện tốt?", "Table salt (ionic) and table sugar (covalent) are dissolved in two separate cups of distilled water. Which solution conducts electricity well?",
      [
        o("Chỉ dung dịch đường dẫn điện tốt", "Only the sugar solution conducts well", "Đường là chất cộng hoá trị nên khi tan trong nước không tạo ra các ion dẫn điện.", "Sugar is covalent and does not form ions in water, so it does not conduct electricity."), // lỗi: đảo ngược tính chất ion và cộng hoá trị
        o("Cả hai dung dịch đều dẫn điện tốt", "Both solutions conduct electricity well", "Cả hai đều tan trong nước, nhưng chất cộng hoá trị như đường có tách thành ion khi tan không?", "Both dissolve in water, but does a covalent substance like sugar split into ions when dissolved?"), // lỗi: tưởng chất nào tan trong nước cũng dẫn điện
        o("Cả hai dung dịch đều không dẫn điện", "Neither solution conducts electricity", "Khi tan trong nước, muối ăn tách thành các ion tự do nên dung dịch nước muối dẫn điện tốt.", "Dissolved salt splits into free ions, allowing the saltwater solution to conduct well."), // lỗi: quên dung dịch chất ion dẫn điện
        o("Chỉ dung dịch muối ăn dẫn điện tốt", "Only the salt solution conducts well", "Hợp chất ion (muối ăn) khi tan trong nước tạo dung dịch dẫn điện; hợp chất cộng hoá trị (đường) thì không.", "Ionic salt forms a conducting solution in water, whereas covalent sugar does not.", true)],
      "Dung dịch muối ăn (hợp chất ion) dẫn điện tốt; dung dịch đường (hợp chất cộng hoá trị) không dẫn điện.",
      "Saltwater (ionic) conducts electricity well; sugar water (covalent) does not."),
    q("c7-substance-properties-de2", "what-if", "c7-substance-properties", "c7-molecules", "Chất rắn X nóng chảy ở 801°C, dung dịch nước dẫn điện. Chất lỏng Y sôi ở 78°C, không dẫn điện. X và Y thuộc loại chất nào?", "Solid X melts at 801°C and its water solution conducts electricity. Liquid Y boils at 78°C and does not conduct. Predict the bond types of X and Y.",
      [
        o("Cả X và Y đều là chất cộng hoá trị", "Both X and Y are covalent", "Chất cộng hoá trị thường có nhiệt độ nóng chảy thấp và dung dịch không dẫn điện, khác hẳn tính chất của X.", "Covalent substances usually have low melting points and do not conduct, unlike X."), // lỗi: bỏ qua nhiệt độ nóng chảy cao và tính dẫn điện của X
        o("X là chất ion, Y là chất cộng hoá trị", "X is ionic, Y is covalent", "Chất ion thường rắn, nhiệt độ nóng chảy cao, dung dịch dẫn điện; chất cộng hoá trị dễ bay hơi, nhiệt độ sôi thấp, không dẫn điện.", "Ionic substances are high-melting solids that conduct in water; covalent ones boil low and do not conduct.", true),
        o("X là chất cộng hoá trị, Y là chất ion", "X is covalent, Y is ionic", "Chất ion thường rắn, khó nóng chảy và dung dịch dẫn điện; hãy đối chiếu lại nhiệt độ của X và Y.", "Ionic substances are usually high-melting solids whose solutions conduct; recheck X and Y."), // lỗi: đảo ngược tính chất hai loại chất
        o("Cả X và Y đều là chất ion", "Both X and Y are ionic", "Chất ion ở điều kiện thường là chất rắn khó nóng chảy, không thể là chất lỏng sôi ở 78°C như Y.", "Ionic compounds are high-melting solids at room temperature, not liquids boiling at 78°C.")], // lỗi: bỏ qua trạng thái lỏng và không dẫn điện của Y
      "X có nhiệt độ nóng chảy cao và dung dịch dẫn điện nên là chất ion; Y dễ sôi, không dẫn điện nên là chất cộng hoá trị.",
      "High melting point and conducting solution identify ionic X; low boiling point and no conduction identify covalent Y."),
    q("c7-bond-ion-de1", "explain", "c7-bond-ion", "c7-bonds", "Nhìn mô hình tạo liên kết ion trong calcium oxide (CaO): nguyên tử Ca (2, 8, 8, 2) nhường 2 electron cho nguyên tử O (2, 6). Hai ion tạo thành là gì?", "Look at ionic bonding in calcium oxide (CaO): Ca (2, 8, 8, 2) transfers 2 electrons to O (2, 6). Which ions are formed?",
      [
        o("Ion Ca²⁺ và ion O²⁻", "Ca²⁺ ion and O²⁻ ion", "Ca mất 2 electron mang điện tích 2+ (Ca²⁺); O nhận 2 electron mang điện tích 2− (O²⁻), hai ion trái dấu hút nhau.", "Losing 2 electrons gives Ca²⁺ and gaining 2 electrons gives O²⁻; opposite charges attract.", true),
        o("Ion Ca²⁻ và ion O²⁺", "Ca²⁻ ion and O²⁺ ion", "Con đổi ngược dấu. Electron mang điện âm: nguyên tử mất bớt electron thì ion còn lại mang điện gì?", "The signs are swapped. Electrons are negative: what charge is left when an atom loses some electrons?"), // lỗi: đảo ngược dấu điện tích khi cho – nhận electron
        o("Ion Ca⁺ và ion O⁻", "Ca⁺ ion and O⁻ ion", "Có tới 2 electron chuyển từ Ca sang O nên điện tích tương ứng là 2+ và 2−, không phải 1+ và 1−.", "Two electrons transfer from Ca to O, giving 2+ and 2− charges rather than 1+ and 1−."), // lỗi: quên số electron trao đổi là 2
        o("Cả hai đều trung hoà điện", "Both stay electrically neutral", "Sau khi nhường và nhận 2e, số proton và electron không còn bằng nhau nên cả hai trở thành ion mang điện.", "After electron transfer, protons no longer equal electrons, so both become charged ions.")], // lỗi: quên sự lệch giữa số proton và electron
      "Ca nhường 2e tạo ion dương Ca²⁺; O nhận 2e tạo ion âm O²⁻; hai ion trái dấu hút nhau tạo liên kết ion.",
      "Ca loses 2e to form Ca²⁺ and O gains 2e to form O²⁻; electrostatic attraction forms the ionic bond.", FIG["c7-bond-ion-de1"]),
    q("c7-bond-ion-de2", "find-error", "c7-bond-ion", "c7-bonds", "Khi giải thích sự tạo ion Na⁺ từ nguyên tử Na (11 proton, 11 electron), Bình nói nguyên tử Na đã nhận thêm 1 proton. Bình sai ở đâu?", "Explaining how Na⁺ forms from a Na atom (11 protons, 11 electrons), Binh says Na gained 1 proton. What is wrong?",
      [
        o("Nguyên tử Na nhận thêm 1 electron", "Na atom gained 1 electron", "Nếu nhận thêm 1 electron mang điện âm, Na sẽ thành ion âm Na⁻ chứ không phải Na⁺.", "Gaining 1 negative electron would form Na⁻, not Na⁺."), // lỗi: nhầm chiều nhận electron
        o("Nguyên tử Na mất đi 1 proton", "Na atom lost 1 proton", "Hạt nhân không đổi khi tạo liên kết hoá học; nếu đổi số proton sẽ biến thành nguyên tố khác.", "The nucleus stays unchanged during bonding; changing protons turns it into a different element."), // lỗi: cho hạt nhân thay đổi khi tạo liên kết
        o("Na nhường 1 electron, hạt nhân giữ nguyên", "Na loses 1 electron; nucleus stays unchanged", "Nguyên tử Na giữ nguyên 11 proton và nhường 1 electron lớp ngoài (còn 10e) nên thừa 1 điện tích dương thành Na⁺.", "Na keeps 11 protons and loses 1 outer electron (leaving 10e), giving a +1 charge (Na⁺).", true),
        o("Bình nói đúng vì thêm proton sẽ thêm điện dương", "Binh is right; adding a proton adds positive charge", "Sự tạo ion chỉ liên quan đến electron lớp ngoài cùng; số proton trong hạt nhân luôn không đổi.", "Ion formation involves only outer electrons; the proton count never changes.")], // lỗi: tưởng phản ứng hoá học làm đổi hạt nhân
      "Khi tạo ion Na⁺, hạt nhân giữ nguyên 11 proton, nguyên tử Na nhường đi 1 electron lớp ngoài cùng.",
      "To form Na⁺, sodium keeps 11 protons and loses 1 outer-shell electron."),
    q("c7-bond-share-de1", "explain", "c7-bond-share", "c7-bonds", "Carbon có 4 electron lớp ngoài, mỗi hydrogen có 1. Trong một phân tử methane (CH₄) có bao nhiêu cặp electron dùng chung?", "Carbon has 4 outer electrons and each hydrogen has 1. How many shared electron pairs are in one methane (CH₄) molecule?",
      [
        o("1 cặp electron dùng chung", "1 shared electron pair", "Mỗi nguyên tử H góp chung 1 cặp với C; hãy đếm xem trong CH₄ có mấy nguyên tử H.", "Each H atom shares 1 pair with C; count how many H atoms are in CH₄."), // lỗi: chỉ đếm ở một nguyên tử H
        o("4 cặp electron dùng chung", "4 shared electron pairs", "Nguyên tử C có 4 electron lớp ngoài, góp chung với 4 nguyên tử H tạo 4 cặp electron dùng chung (đủ 8e lớp ngoài).", "Carbon shares its 4 outer electrons with 4 H atoms, forming 4 shared pairs (8 outer electrons).", true),
        o("8 cặp electron dùng chung", "8 shared electron pairs", "8 là số electron dùng chung; hãy chia cho 2 để đổi sang số cặp electron.", "8 is the number of shared electrons; divide by 2 to get shared pairs."), // lỗi: nhầm số electron (8e) với số cặp
        o("2 cặp electron dùng chung", "2 shared electron pairs", "H₂O mới có 2 cặp dùng chung; hãy đếm lại số nguyên tử H liên kết với C trong CH₄.", "H₂O has 2 shared pairs; recount how many H atoms bond to C in CH₄.")], // lỗi: nhầm với phân tử H₂O
      "Trong phân tử CH₄, nguyên tử C góp chung với mỗi nguyên tử H một cặp electron, tổng là 4 cặp.",
      "In CH₄, carbon shares 1 electron pair with each of the 4 H atoms, totalling 4 pairs."),
    q("c7-bond-share-de2", "find-error", "c7-bond-share", "c7-bonds", "Nhìn mô hình phân tử O₂: mỗi nguyên tử O có 6 electron lớp ngoài. Mai nói hai nguyên tử O chỉ góp chung 1 cặp electron. Mai sai ở đâu?", "Look at the oxygen (O₂) model: each O atom has 6 outer electrons. Mai says they only share 1 electron pair. What is wrong?",
      [
        o("Hai nguyên tử O tạo liên kết ion", "Two O atoms form an ionic bond", "Hai nguyên tử O giống hệt nhau đều là phi kim nên không cho – nhận mà dùng chung electron.", "Two identical nonmetal O atoms share electrons rather than transferring them."), // lỗi: nhầm liên kết giữa hai phi kim giống nhau
        o("Hai nguyên tử O góp chung 4 cặp electron", "Two O atoms share 4 electron pairs", "Vùng giao nhau có 4 electron dùng chung; hãy chia đôi để đổi sang số cặp electron.", "The overlap has 4 shared electrons; halve this to find the number of shared pairs."), // lỗi: đếm số electron (4e) thành 4 cặp
        o("Mai nói đúng vì mỗi nguyên tử O chỉ cần thêm 1e", "Mai is right since each O needs 1e", "Mỗi nguyên tử O có 6e lớp ngoài, cần thêm 8 − 6 = 2e mới đạt lớp vỏ bền 8e.", "Each O has 6 outer electrons and needs 8 − 6 = 2 more to reach a stable octet."), // lỗi: trừ sai 8 − 6 = 1
        o("Cần góp chung 2 cặp để đủ 8e", "Must share 2 pairs to reach 8e", "Mỗi nguyên tử O có 6e lớp ngoài nên cần góp chung 2 cặp electron (mỗi bên góp 2e) để đạt 8e bền vững.", "Each O has 6 outer electrons, so they must share 2 pairs to reach 8 outer electrons.", true)],
      "Mỗi nguyên tử O có 6e lớp ngoài, cần góp chung 2 cặp electron (4e) để mỗi bên đều đạt 8e lớp ngoài cùng.",
      "Each O atom has 6 outer electrons and shares 2 pairs (4e) to achieve 8 outer electrons.", FIG["c7-bond-share-de2"])
      ] },
    { id: "on-hoa-tri", title: {vi: "Ôn tập · Hoá trị, công thức hoá học",en: "Review · Valency and chemical formulas"},
      goal: { vi: "Mỗi kỹ năng 2 câu kiểu đề thi: một câu thông hiểu, một câu vận dụng.", en: "Two exam-style questions per skill: one to check understanding, one to apply it." },
      reviews: ["c7-valence","c7-valence-read","c7-formula-write","c7-formula-check"],
      levels: [
        { key: "c7-valence-read", title: { vi: "Hoá trị đọc từ công thức", en: "Finding valency from a formula" }, count: 2 },
        { key: "c7-formula-build", title: { vi: "Lập công thức theo hoá trị", en: "Writing and checking formulas using valency" }, count: 2 },
        { key: "c7-mass-percent", title: { vi: "Khối lượng phân tử, phần trăm khối lượng nguyên tố", en: "Reading composition and calculating mass percentages" }, count: 2 },
        { key: "c7-valence-from-formula", title: { vi: "Tìm hoá trị chưa biết từ công thức", en: "Finding valency from a formula" }, count: 2 },
        { key: "c7-formula-write-ratio", title: { vi: "Chọn tỉ lệ chỉ số rồi viết công thức", en: "Choosing subscripts and writing a formula" }, count: 2 },
        { key: "c7-formula-check-error", title: { vi: "Kiểm tra và sửa công thức sai", en: "Checking and fixing formula errors" }, count: 2 }],
      questions: [
    q("c7-valence-read-de1", "explain", "c7-valence-read", "c7-valence", "Biết hydrogen có hoá trị I. Trong phân tử khí hydrogen sulfide (H₂S), một nguyên tử S liên kết với 2 nguyên tử H. Hoá trị của S trong H₂S là bao nhiêu?", "Hydrogen has valence I. In hydrogen sulfide (H₂S), one S atom bonds with 2 H atoms. What is the valence of S in H₂S?",
      [
        o("Hoá trị I", "Valence I", "Chỉ số của S là 1, nhưng hoá trị tính theo số nguyên tử H liên kết với 1 nguyên tử S.", "The subscript of S is 1, but valency depends on how many H atoms bond to 1 S atom."), // lỗi: lấy chỉ số 1 của S làm hoá trị
        o("Hoá trị IV", "Valence IV", "S có hoá trị IV trong SO₂, còn trong H₂S hãy đếm xem 1 nguyên tử S liên kết với mấy nguyên tử H.", "S has valency IV in SO₂, but in H₂S count how many H atoms bond to 1 S atom."), // lỗi: nhớ máy móc hoá trị khác của S
        o("Hoá trị II", "Valence II", "Hoá trị của nguyên tố là khả năng liên kết với số nguyên tử H; 1 nguyên tử S nối với 2 nguyên tử H nên S có hoá trị II.", "Valence matches the number of H atoms bonded; 1 S atom bonds with 2 H atoms, so S has valence II.", true),
        o("Hoá trị VI", "Valence VI", "Trong H₂S chỉ có 2 nguyên tử H liên kết với 1 nguyên tử S; hãy suy ra hoá trị của S từ số H này.", "In H₂S only 2 H atoms bond to 1 S atom; work out the valency of S from that count.")], // lỗi: nhầm với hoá trị của S trong SO₃
      "Vì 1 nguyên tử S liên kết được với 2 nguyên tử H (hoá trị I) nên S có hoá trị II trong H₂S.",
      "Since 1 S atom bonds to 2 H atoms (valence I), S has valence II in H₂S."),
    q("c7-valence-read-de2", "find-error", "c7-valence-read", "c7-valence", "Nhìn công thức khí methane (CH₄), Quang nói carbon có hoá trị I vì trong công thức chỉ có 1 nguyên tử C. Quang sai ở đâu?", "Looking at methane (CH₄), Quang says carbon has valence I because there is only 1 C atom. What is wrong?",
      [
        o("Nhầm chỉ số nguyên tử với hoá trị", "Confused atom subscript with valence", "Số 1 là số nguyên tử C trong phân tử; vì 1 nguyên tử C liên kết với 4 nguyên tử H nên C có hoá trị IV.", "1 is the number of C atoms; bonding with 4 H atoms gives carbon a valence of IV.", true),
        o("Carbon có hoá trị II vì 4 : 2 = 2", "Carbon has valence II since 4 ÷ 2 = 2", "Chỉ khi liên kết với O (hoá trị II) mới nhân 2; với H (hoá trị I) thì 1 C nối 4 H nên C có hoá trị IV.", "Hydrogen has valence I, so 1 C bonded to 4 H directly gives carbon valence IV."), // lỗi: chia đôi chỉ số H như khi làm với O
        o("Hydrogen có hoá trị IV trong CH₄", "Hydrogen has valence IV in CH₄", "Hydrogen luôn có hoá trị I; số 4 là số nguyên tử H, cho biết hoá trị của C là IV.", "Hydrogen always has valence I; subscript 4 means 4 H atoms, giving C valence IV."), // lỗi: gán chỉ số 4 của H thành hoá trị của H
        o("Quang nói đúng vì C không có chỉ số", "Quang is right since C has no subscript", "Không ghi chỉ số nghĩa là có 1 nguyên tử C, không phải hoá trị I; trong CH₄, C có hoá trị IV.", "No subscript means 1 C atom, not valence I; carbon has valence IV in CH₄.")], // lỗi: tưởng không có chỉ số là hoá trị I
      "Chỉ số 1 cho biết số nguyên tử C, còn hoá trị của C bằng số nguyên tử H liên kết với nó: hoá trị IV.",
      "Subscript 1 counts C atoms, while carbon's valence equals the 4 bonded H atoms (valence IV)."),
    q("c7-formula-build-de1", "compute", "c7-formula-build", "c7-valence", "Biết aluminium (Al) có hoá trị III và chlorine (Cl) có hoá trị I. Công thức hoá học đúng của aluminium chloride là gì?", "Aluminium (Al) has valence III and chlorine (Cl) has valence I. What is the correct formula of aluminium chloride?",
      [
        o("Al₃Cl", "Al₃Cl", "Không lấy hoá trị của Al làm chỉ số của chính nó; hãy chọn chỉ số để III × x = I × y.", "Do not use Al's valency as its own subscript; choose subscripts so that III × x = I × y."), // lỗi: đặt hoá trị làm chỉ số cùng nguyên tố
        o("AlCl", "AlCl", "Nếu là AlCl thì tích hoá trị là III × 1 ≠ I × 1; cần 3 nguyên tử Cl để cân bằng 1 nguyên tử Al.", "In AlCl, III × 1 ≠ I × 1; three Cl atoms are needed for one Al atom."), // lỗi: ghép hai kí hiệu mà quên quy tắc hoá trị
        o("Al₂Cl₃", "Al₂Cl₃", "Cl có hoá trị I chứ không phải II; hãy thử lại tỉ lệ x : y với Al(III) và Cl(I).", "Cl has valency I, not II; rework the x : y ratio for Al(III) and Cl(I)."), // lỗi: nhầm hoá trị của Cl là II như O
        o("AlCl₃", "AlCl₃", "Theo quy tắc hoá trị: III × x = I × y nên x = 1, y = 3, công thức là AlCl₃.", "By the valence rule, III × x = I × y gives x = 1, y = 3, so the formula is AlCl₃.", true)],
      "Al hoá trị III, Cl hoá trị I nên x : y = 1 : 3, công thức hoá học là AlCl₃.",
      "Al (III) and Cl (I) give ratio x : y = 1 : 3, forming AlCl₃."),
    q("c7-formula-build-de2", "real-world", "c7-formula-build", "c7-valence", "Lớp gỉ sắt màu nâu đỏ chứa hợp chất iron (III) oxide, tạo bởi Fe hoá trị III và O hoá trị II. Công thức hoá học của hợp chất này là gì?", "Reddish-brown rust contains iron (III) oxide, made of Fe (valence III) and O (valence II). What is its chemical formula?",
      [
        o("FeO", "FeO", "FeO ứng với Fe hoá trị II (II × 1 = II × 1); hãy lập lại công thức với Fe hoá trị III.", "FeO has Fe with valency II (II × 1 = II × 1); write the formula again for Fe(III)."), // lỗi: nhầm sang iron (II) oxide
        o("Fe₂O₃", "Fe₂O₃", "Theo quy tắc hoá trị: III × 2 = II × 3 (= 6), nên công thức của iron (III) oxide là Fe₂O₃.", "By the valence rule, III × 2 = II × 3 (= 6), giving Fe₂O₃.", true),
        o("Fe₃O₂", "Fe₃O₂", "Kiểm tra: III × 3 = 9 ≠ II × 2 = 4; hãy đặt chéo lại hai chỉ số để hai tích bằng nhau.", "Check: III × 3 = 9 ≠ II × 2 = 4; swap the subscripts so both products match."), // lỗi: đặt hoá trị trực tiếp làm chỉ số không chéo
        o("FeO₃", "FeO₃", "Trong FeO₃ thì III × 1 = 3 ≠ II × 3 = 6; cần 2 nguyên tử Fe để cân bằng 3 nguyên tử O.", "In FeO₃, III × 1 = 3 ≠ II × 3 = 6; two Fe atoms are needed for three O atoms.")], // lỗi: lấy hoá trị III của Fe làm chỉ số O và quên hoá trị II của O
      "Với Fe (III) và O (II), ta có III × x = II × y, chọn x = 2, y = 3 nên công thức là Fe₂O₃.",
      "For Fe (III) and O (II), III × x = II × y gives x = 2, y = 3, so the formula is Fe₂O₃."),
    q("c7-mass-percent-de1", "compute", "c7-mass-percent", "c7-valence", "Biết khối lượng nguyên tử C = 12 amu, O = 16 amu. Phần trăm khối lượng của oxygen trong khí carbon dioxide (CO₂) gần đúng là bao nhiêu?", "Given atomic masses C = 12 amu and O = 16 amu, what is the mass percentage of oxygen in carbon dioxide (CO₂)?",
      [
        o("57,1%", "57.1%", "Phân tử CO₂ có 2 nguyên tử O (2 × 16 = 32 amu), không phải 1 nguyên tử O.", "CO₂ has 2 oxygen atoms (2 × 16 = 32 amu), not just 1 oxygen atom."), // lỗi: chỉ tính 1 nguyên tử O (16 : 28)
        o("72,7%", "72.7%", "Khối lượng phân tử CO₂ là 12 + 2 × 16 = 44 amu; %O = (32 : 44) × 100% ≈ 72,7%.", "Molecular mass of CO₂ is 12 + 32 = 44 amu; %O = (32 ÷ 44) × 100% ≈ 72.7%.", true),
        o("27,3%", "27.3%", "27,3% là phần trăm khối lượng của carbon (12 : 44); đề hỏi phần trăm của oxygen.", "27.3% is the mass percentage of carbon (12 : 44); the question asks for oxygen."), // lỗi: tính phần trăm của carbon thay vì oxygen
        o("66,7%", "66.7%", "Phải tính theo khối lượng (chia khối lượng 2 O cho cả phân tử), không chia theo số nguyên tử 2 : 3.", "Calculate by mass (divide the mass of 2 O atoms by the molecular mass), not by atom count 2 : 3.")], // lỗi: chia theo số nguyên tử (2 : 3)
      "Khối lượng phân tử CO₂ = 12 + 16 × 2 = 44 amu. %O = (32 : 44) × 100% ≈ 72,7%.",
      "Molecular mass of CO₂ = 44 amu; %O = (32 ÷ 44) × 100% ≈ 72.7%."),
    q("c7-mass-percent-de2", "real-world", "c7-mass-percent", "c7-valence", "Phân đạm ammonium nitrate có công thức NH₄NO₃ (N = 14, H = 1, O = 16 amu). Phần trăm khối lượng của nguyên tố nitrogen trong phân này là bao nhiêu?", "Ammonium nitrate fertiliser has formula NH₄NO₃ (N = 14, H = 1, O = 16 amu). What is the mass percentage of nitrogen in it?",
      [
        o("17,5%", "17.5%", "Công thức NH₄NO₃ có tới 2 nguyên tử N (tổng 28 amu); hãy tính lại phần trăm với 28 amu.", "NH₄NO₃ contains 2 N atoms (28 amu in total); recalculate the percentage using 28 amu."), // lỗi: chỉ tính 1 nguyên tử N thay vì 2
        o("60,0%", "60.0%", "60,0% là phần trăm của oxygen (48 : 80); hãy tính riêng cho 2 nguyên tử nitrogen.", "60.0% is the percentage of oxygen (48 : 80); calculate separately for the 2 nitrogen atoms."), // lỗi: tính phần trăm của oxygen (48 : 80)
        o("28,0%", "28.0%", "28 amu là khối lượng của 2 nguyên tử N; phải chia cho khối lượng phân tử 80 amu rồi nhân 100%.", "28 amu is the mass of 2 N atoms; divide by total mass 80 amu and multiply by 100%."), // lỗi: lấy khối lượng 28 amu làm phần trăm
        o("35,0%", "35.0%", "Khối lượng phân tử NH₄NO₃ = 14 + 4 + 14 + 48 = 80 amu; %N = (28 : 80) × 100% = 35,0%.", "Molecular mass = 14 + 4 + 14 + 48 = 80 amu; %N = (28 ÷ 80) × 100% = 35.0%.", true)],
      "Khối lượng phân tử NH₄NO₃ = 80 amu, gồm 2 nguyên tử N (28 amu), nên %N = (28 : 80) × 100% = 35,0%.",
      "Molecular mass is 80 amu with 28 amu of N, so %N = (28 ÷ 80) × 100% = 35.0%."),
    q("c7-valence-from-formula-de1", "compute", "c7-valence-from-formula", "c7-valence-read", "Biết oxygen (O) có hoá trị II. Hoá trị của sulfur (S) trong hợp chất sulfur trioxide (SO₃) là bao nhiêu?", "Oxygen (O) has valence II. What is the valence of sulfur (S) in sulfur trioxide (SO₃)?",
      [
        o("Hoá trị VI", "Valence VI", "Theo quy tắc hoá trị: a × 1 = II × 3 = 6, nên sulfur có hoá trị VI trong SO₃.", "By the valence rule, a × 1 = II × 3 = 6, so sulfur has valence VI in SO₃.", true),
        o("Hoá trị III", "Valence III", "O có hoá trị II nên tổng hoá trị của 3 nguyên tử O là II × 3 = 6, không phải 3.", "Oxygen has valence II, so 3 O atoms give II × 3 = 6, not 3."), // lỗi: quên nhân với hoá trị II của O
        o("Hoá trị IV", "Valence IV", "S có hoá trị IV trong SO₂ (II × 2 = 4); hãy tính lại tích phía O khi có 3 nguyên tử O.", "S has valency IV in SO₂ (II × 2 = 4); recalculate the oxygen side for 3 oxygen atoms."), // lỗi: nhầm SO₃ với SO₂
        o("Hoá trị II", "Valence II", "Chỉ khi tỉ lệ 1 : 1 như MgO thì hai hoá trị mới bằng nhau; ở đây 1 S phải cân bằng tới 3 O.", "Valencies are equal only in a 1 : 1 ratio like MgO; here 1 S must balance 3 O atoms.")], // lỗi: tưởng hoá trị hai nguyên tố luôn bằng nhau
      "Gọi hoá trị của S là a: a × 1 = II × 3 = 6, vậy S có hoá trị VI.",
      "Let S have valence a: a × 1 = II × 3 = 6, so S has valence VI."),
    q("c7-valence-from-formula-de2", "find-error", "c7-valence-from-formula", "c7-valence-read", "Tìm hoá trị của P trong P₂O₅ (biết O hoá trị II), Chi thấy chỉ số P là 2 nên ghi P hoá trị II. Chi sai ở đâu?", "Finding the valence of P in P₂O₅ (O has valence II), Chi concludes P has valence II from subscript 2. What is wrong?",
      [
        o("Hoá trị của P bằng 5 + 2 = 7", "Valence of P is 5 + 2 = 7", "Quy tắc hoá trị là nhân hoá trị với chỉ số (a × 2 = II × 5), không cộng hai chỉ số 5 và 2.", "The valency rule multiplies valency by subscript (a × 2 = II × 5), rather than adding 5 and 2."), // lỗi: cộng hai chỉ số
        o("Hoá trị của P là X (10)", "Valence of P is X (10)", "10 mới là tích II × 5 ở phía O; hãy chia tích này cho chỉ số 2 của P.", "10 is just the product II × 5 for O; divide this product by the subscript 2 of P."), // lỗi: quên chia cho chỉ số 2 của P
        o("Lấy nhầm chỉ số P; đúng là hoá trị V", "Used P's subscript; valence is V", "Theo quy tắc hoá trị: a × 2 = II × 5 = 10, nên a = 10 : 2 = 5 (hoá trị V).", "By the valence rule, a × 2 = II × 5 = 10, so a = 10 ÷ 2 = 5 (valence V).", true),
        o("Chi làm đúng vì chỉ số của P là 2", "Chi is right since P has subscript 2", "Nếu P hoá trị II thì II × 2 = 4 ≠ II × 5 = 10; hãy chia 10 cho chỉ số 2 của P.", "If P had valency II, II × 2 = 4 ≠ II × 5 = 10; divide 10 by the subscript 2 of P.")], // lỗi: nhầm chỉ số với hoá trị
      "Áp dụng quy tắc hoá trị: a × 2 = II × 5 = 10, suy ra a = 5 (hoá trị V).",
      "Valence rule: a × 2 = II × 5 = 10, giving a = 5 (valence V)."),
    q("c7-formula-write-ratio-de1", "compute", "c7-formula-write-ratio", "c7-formula-write", "Lập công thức hợp chất tạo bởi nitrogen (N) hoá trị V và oxygen (O) hoá trị II. Tỉ lệ chỉ số tối giản x : y và công thức đúng là gì?", "Write the formula for nitrogen (valence V) and oxygen (valence II). What are the simplest subscript ratio x : y and the formula?",
      [
        o("Tỉ lệ 5 : 2 và công thức N₅O₂", "Ratio 5 : 2 and formula N₅O₂", "Theo quy tắc hoá trị, x/y = b/a không phải 5/2; thử đổi chéo hoá trị N và O.", "By the valency rule, x/y = b/a is not 5/2; try swapping the valencies of N and O."), // lỗi: không đổi chéo tỉ lệ x/y = b/a
        o("Tỉ lệ 1 : 5 và công thức NO₅", "Ratio 1 : 5 and formula NO₅", "Thử lại NO₅: V × 1 = 5 còn II × 5 = 10, hai tích chưa bằng nhau.", "Check NO₅: V × 1 = 5 but II × 5 = 10, so the two products are not equal."), // lỗi: quên hoá trị II của oxygen
        o("Tỉ lệ 1 : 2 và công thức NO₂", "Ratio 1 : 2 and formula NO₂", "NO₂ ứng với N hoá trị IV; hãy lập lại tỉ lệ x/y với N hoá trị V và O hoá trị II.", "NO₂ has N with valency IV; rework the x/y ratio for N(V) and O(II)."), // lỗi: nhầm N hoá trị IV
        o("Tỉ lệ 2 : 5 và công thức N₂O₅", "Ratio 2 : 5 and formula N₂O₅", "Ta có V × x = II × y, suy ra x/y = 2/5 (đã tối giản), nên công thức là N₂O₅.", "V × x = II × y gives irreducible ratio x/y = 2/5, so the formula is N₂O₅.", true)],
      "Từ V × x = II × y suy ra x : y = 2 : 5, công thức hoá học là N₂O₅.",
      "V × x = II × y yields x : y = 2 : 5, giving N₂O₅."),
    q("c7-formula-write-ratio-de2", "find-error", "c7-formula-write-ratio", "c7-formula-write", "Khi lập công thức hợp chất của sulfur (S) hoá trị IV và oxygen (O) hoá trị II, Dũng đổi chéo rồi viết S₂O₄. Dũng sai ở bước nào?", "Writing the formula for sulfur (IV) and oxygen (II), Dung swaps valences and writes S₂O₄. What step did Dung miss?",
      [
        o("Phải viết ngược lại thành S₄O₂", "Must write S₄O₂ instead", "Nếu viết S₄O₂ thì IV × 4 = 16 ≠ II × 2 = 4; thử xem cặp chỉ số 2 và 4 đã tối giản chưa.", "For S₄O₂, IV × 4 = 16 ≠ II × 2 = 4; check whether the ratio 2 : 4 is in its simplest form."), // lỗi: đổi ngược chỉ số
        o("Quên rút gọn tỉ lệ 2 : 4 thành 1 : 2", "Forgot to simplify ratio 2 : 4 to 1 : 2", "Tỉ lệ x/y = 2/4 rút gọn thành 1/2, nên công thức hoá học đúng là SO₂.", "The ratio x/y = 2/4 simplifies to 1/2, giving the correct formula SO₂.", true),
        o("Sulfur không có hoá trị IV", "Sulfur cannot have valence IV", "Sulfur có các hoá trị II, IV, VI; trong khí SO₂, sulfur đúng có hoá trị IV.", "Sulfur can have valence II, IV, or VI; it has valence IV in SO₂."), // lỗi: nghi ngờ đề bài
        o("Dũng viết đúng vì IV × 2 = II × 4", "Dung is right since IV × 2 = II × 4", "Hai tích bằng nhau nhưng chỉ số trong công thức hoá học phải là tỉ lệ nguyên tối giản: SO₂.", "Equal products alone are not enough; subscripts must be simplified to lowest terms: SO₂.")], // lỗi: bỏ qua bước tối giản phân số
      "Tỉ lệ x : y = 2 : 4 chưa tối giản; rút gọn thành 1 : 2 được công thức đúng là SO₂.",
      "Simplify ratio 2 : 4 to 1 : 2 to get the correct formula SO₂."),
    q("c7-formula-check-error-de1", "find-error", "c7-formula-check-error", "c7-formula-check", "Biết Al hoá trị III, O hoá trị II, K hoá trị I, Zn hoá trị II. Trong ba công thức K₂O, ZnO, AlO₃, công thức nào viết sai và sửa thế nào?", "Given Al (III), O (II), K (I), Zn (II), which of K₂O, ZnO, AlO₃ is written wrong and how should it be fixed?",
      [
        o("K₂O sai, sửa thành KO₂", "K₂O is wrong, fix to KO₂", "K₂O đúng vì I × 2 = II × 1; hãy kiểm tra tiếp hai công thức còn lại.", "K₂O is correct as I × 2 = II × 1; check the other two formulae."), // lỗi: nhầm hoá trị của K và O
        o("ZnO sai, sửa thành Zn₂O", "ZnO is wrong, fix to Zn₂O", "Zn (II) và O (II) cho tỉ lệ 1 : 1 nên ZnO đúng; hãy kiểm tra công thức còn lại.", "Zn(II) and O(II) give a 1 : 1 ratio so ZnO is correct; check the remaining formula."), // lỗi: quên rút gọn 2 : 2 thành 1 : 1
        o("AlO₃ sai, sửa thành Al₂O₃", "AlO₃ is wrong, fix to Al₂O₃", "Trong AlO₃ có III × 1 ≠ II × 3; sửa theo quy tắc hoá trị được Al₂O₃ (III × 2 = II × 3).", "In AlO₃, III × 1 ≠ II × 3; the valence rule gives Al₂O₃ (III × 2 = II × 3).", true),
        o("Cả ba công thức K₂O, ZnO, AlO₃ đều đúng", "All three formulas are correct", "Hãy kiểm tra lại tích hoá trị nhân chỉ số của từng công thức, đặc biệt công thức thứ ba.", "Recheck the product of valency and subscript for each formula, especially the third one.")], // lỗi: không kiểm tra tích hoá trị × chỉ số
      "K₂O và ZnO thoả quy tắc hoá trị; AlO₃ sai (3 ≠ 6), công thức đúng là Al₂O₃.",
      "K₂O and ZnO obey the valence rule; AlO₃ fails (3 ≠ 6) and corrects to Al₂O₃."),
    q("c7-formula-check-error-de2", "real-world", "c7-formula-check-error", "c7-formula-check", "Trên nhãn một lọ nước vôi trong ở phòng thí nghiệm ghi nhầm công thức là CaOH (biết Ca hoá trị II, nhóm OH hoá trị I). Cần sửa lại thành gì?", "A lab limewater bottle is mislabelled CaOH (Ca has valence II, OH group has valence I). How should it be corrected?",
      [
        o("Ca(OH)₂", "Ca(OH)₂", "Cần 2 nhóm (OH) hoá trị I để cân bằng 1 nguyên tử Ca hoá trị II, đặt ngoặc quanh OH thành Ca(OH)₂.", "Two (OH) groups (valence I) balance one Ca (valence II), using parentheses: Ca(OH)₂.", true),
        o("CaOH₂", "CaOH₂", "Thiếu ngoặc đơn thành CaOH₂ chỉ nhân đôi H chứ không nhân đôi cả nhóm OH.", "Without brackets, CaOH₂ only doubles H rather than the whole OH group."), // lỗi: quên dấu ngoặc đơn quanh nhóm OH
        o("Ca₂OH", "Ca₂OH", "Trong Ca₂OH thì II × 2 = 4 ≠ I × 1 = 1; hãy đặt chỉ số 2 cho nhóm OH kèm ngoặc.", "In Ca₂OH, II × 2 = 4 ≠ I × 1 = 1; put subscript 2 after the bracketed OH group."), // lỗi: đặt chỉ số 2 vào Ca thay vì nhóm OH
        o("Ca₂(OH)₂", "Ca₂(OH)₂", "Ca₂(OH)₂ có II × 2 = 4 ở phía Ca nhưng chỉ I × 2 = 2 ở phía OH; hãy chỉnh lại số nguyên tử Ca.", "In Ca₂(OH)₂ the Ca side gives II × 2 = 4 but the OH side only I × 2 = 2; adjust the number of Ca atoms.")], // lỗi: không rút gọn hoặc ghép sai tỉ lệ
      "Ca hoá trị II, nhóm (OH) hoá trị I nên cần 2 nhóm (OH) đặt trong dấu ngoặc: Ca(OH)₂.",
      "Ca (II) and (OH) (I) require two (OH) groups in parentheses: Ca(OH)₂.")
      ] }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { hoahoc7: KL.hoahoc7ReviewDrills };
})(typeof window === 'undefined' ? globalThis : window);

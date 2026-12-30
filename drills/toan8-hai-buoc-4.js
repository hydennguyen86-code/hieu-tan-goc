/* Bộ luyện Toán 8 hai bước, phần 4: 18 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m8-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan8-hai-buoc-2.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  /* ---------- Hình vẽ từ dữ liệu: chữ ≥ 20, nhãn một dòng nằm giữa ô ở cả ba chế độ (js không tự đo chữ, nên bề rộng ước theo số kí tự) ---------- */
  var INK = '#0f172a', LINE = '#94a3b8', RED = '#dc2626', BLUE = '#2563eb', MID = 'middle';
  function r1(v) { return Math.round(v * 10) / 10; }
  function two(v) { return v && typeof v === 'object' ? v : { vi: String(v), en: String(v) }; }
  function long(v) { v = two(v); return Math.max(v.vi.length, v.en.length); }
  function tx(x, y, s, a, cls) { return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || MID) + '" font-size="20" font-weight="700" fill="' + INK + '">' + s + '</text>'; }
  /** Nhãn: tiếng Anh cùng chỗ với tiếng Việt, chỉ hiện ở chế độ EN. */
  function sw(x, y, v, a) { v = two(v); return v.vi === v.en ? tx(x, y, v.vi, a) : '<g class="bi-svg">' + tx(x, y, v.vi, a, 'vi') + tx(x, y, v.en, a, 'en en-swap') + '</g>'; }
  /** Ngắt một chuỗi thành các dòng tối đa n kí tự; phần trong ngoặc luôn sang dòng mới khi phải ngắt. */
  function cut(s, n) {
    if (s.length <= n) return [s];
    var i = s.indexOf(' ('), out = [];
    if (i > 0) return cut(s.slice(0, i), n).concat(cut(s.slice(i + 1), n));
    s.split(' ').forEach(function (w) { var k = out.length - 1; if (k >= 0 && (out[k] + ' ' + w).length <= n) out[k] += ' ' + w; else out.push(w); });
    return out;
  }
  function rows(v, n) { v = two(v); return Math.max(cut(v.vi, n).length, cut(v.en, n).length); }
  function label(x, y, v, n, a) {
    v = two(v);
    var p = cut(v.vi, n), e = cut(v.en, n), s = '', i;
    for (i = 0; i < Math.max(p.length, e.length); i++) s += sw(x, y + i * 23, { vi: p[i] || '', en: e[i] || '' }, a);
    return s;
  }
  function ln(x1, y1, x2, y2, c, w, ex) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx, ex) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2"' + (ex || '') + '/>'; }
  function dot(x, y, r, fill, ex) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2"' + (ex || '') + '/>'; }
  function poly(pts, fill, ex) { return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"' + (ex || '') + '/>'; }
  var DRAW = {
    'bang': function (h) {
      var need = h.cot.map(function (c, i) { return Math.max.apply(null, [long(c)].concat(h.hang.map(function (r) { return long(r[i]); }))) * 11 + 16; });
      var sum = need.reduce(function (a, b) { return a + b; }, 0), W = Math.min(376, Math.max(280, sum)), x0 = 200 - W / 2, edge = [x0], s, H = 42;
      need.forEach(function (w, i) { edge.push(edge[i] + w * W / sum); });
      s = box(x0, 14, W, H, '#e0f2fe', LINE, 0, ' data-part="head"');
      h.hang.forEach(function (r, k) { s += box(x0, 14 + (k + 1) * H, W, H, '#ffffff', LINE, 0, ' data-part="row"'); });
      [h.cot].concat(h.hang).forEach(function (r, k) { r.forEach(function (c, i) { s += sw((edge[i] + edge[i + 1]) / 2, 14 + k * H + 28, c); }); });
      edge.slice(1, -1).forEach(function (x) { s += ln(x, 14, x, 14 + (h.hang.length + 1) * H, LINE); });
      return [28 + (h.hang.length + 1) * H, s];
    },
    'luoi': function (h) {
      var c = Math.min(36, Math.floor(360 / h.dong[0].length)), x0 = 200 - h.dong[0].length * c / 2, s = '';
      h.dong.forEach(function (d, r) { d.split('').forEach(function (ch, k) {
        var x = x0 + k * c, y = 14 + r * c;
        s += box(x, y, c, c, ch === '#' ? '#86efac' : '#ffffff', LINE, 0, ' data-cell="' + ch + '"');
        if (ch === 'n') s += poly([[x, y + c], [x + c, y + c], [x + c, y]], '#86efac');
      }); });
      return [28 + h.dong.length * c, s];
    },
    'tam-giac': function (h) {
      var c = h.canh[0], a = h.canh[1], b = h.canh[2], px = (a * a + c * c - b * b) / (2 * a), py = Math.sqrt(c * c - px * px), lo = Math.min(0, px), wide = Math.max(a, px) - lo, f = Math.min(230 / wide, 150 / py), x = 200 - wide * f / 2 - lo * f, y = 40 + py * f;
      var P = [[x + px * f, 40], [x, y], [x + a * f, y]], g = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], s = poly(P, '#e0f2fe', ' data-part="triangle"');
      P.forEach(function (p, i) { s += tx(p[0] + (i ? (i === 1 ? -14 : 14) : 0), i ? p[1] + 16 : 28, h.dinh[i]); });
      h.chu.forEach(function (v, i) {
        var p = P[i], q = P[(i + 1) % 3], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, nx = q[1] - p[1], ny = p[0] - q[0], L = Math.sqrt(nx * nx + ny * ny), k = nx * (mx - g[0]) + ny * (my - g[1]) > 0 ? 1 : -1;
        nx *= k / L; ny *= k / L; if (long(v)) s += sw(mx + nx * 12, my + ny * 18 + 7, v, nx > 0.3 ? 'start' : nx < -0.3 ? 'end' : MID);
      });
      return [y + 42, s];
    },
    'tam-giac-goc': function (h) {
      var A = h.goc[0] * Math.PI / 180, B = h.goc[1] * Math.PI / 180, C = Math.PI - A - B, c = Math.sin(C) / Math.sin(A), px = c * Math.cos(B), py = c * Math.sin(B), lo = Math.min(0, px), wide = Math.max(1, px) - lo, f = Math.min(280 / wide, 180 / py), x = 200 - wide * f / 2 - lo * f, y = 40 + py * f;
      var P = [[x + px * f, 40], [x, y], [x + f, y]], s = poly(P, '#e0f2fe', ' data-part="triangle"');
      P.forEach(function (p, i) {
        var q = P[(i + 1) % 3], r = P[(i + 2) % 3], u = Math.atan2(q[1] - p[1], q[0] - p[0]), v = Math.atan2(r[1] - p[1], r[0] - p[0]), d = v - u, m, R = 24, D;
        while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
        m = u + d / 2; D = Math.max(46, 20 / Math.sin(Math.abs(d) / 2));
        if (h.chu[i]) s += '<path d="M' + r1(p[0] + R * Math.cos(u)) + ' ' + r1(p[1] + R * Math.sin(u)) + ' A' + R + ' ' + R + ' 0 0 ' + (d > 0 ? 1 : 0) + ' ' + r1(p[0] + R * Math.cos(v)) + ' ' + r1(p[1] + R * Math.sin(v)) + '" fill="none" stroke="' + RED + '" stroke-width="3" data-part="arc"/>' + tx(p[0] + D * Math.cos(m), p[1] + D * Math.sin(m) + 7, h.chu[i]);
        s += tx(p[0] + (i ? (i === 1 ? -14 : 14) : 0), i ? p[1] + 16 : 28, h.dinh[i]);
      });
      return [y + 30, s];
    },
    'goc-giao': function (h) { return [190, cross(h, 200, 95, h.goc, 0, 80)]; },
    'day': function (h) {
      var s = '', y = 14;
      h.o.forEach(function (c, i) {
        var m = rows(c, 32), H = 20 + m * 23;
        if (i) { s += ln(200, y, 200, y + 14, INK, 3) + poly([[193, y + 12], [207, y + 12], [200, y + 22]], INK); y += 24; }
        s += box(20, y, 360, H, '#f0f9ff', '#0369a1', 10, ' data-part="step"') + label(200, y + 28, c, 32); y += H;
      });
      return [y + 14, s];
    }
  };
  function fig(h) {
    var d = DRAW[h.loai](h);
    return { svg: '<svg viewBox="0 0 400 ' + r1(d[0]) + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + r1(d[0] - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + d[1] + '</svg>', alt: h.alt };
  }

  /** at: chỗ của đáp án đúng (0–3); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu cần nghĩ hai bước: nghĩ ngược từ kết quả, hoặc chọn cách hợp mọi điều kiện.', en: 'Two questions per skill that take two steps: think backwards, or pick what meets every condition.' };

  KL.toan8HaiBuoc4Drills = [
    {
      id: "toan8-hb-tu-giac", title: {"vi":"Toán 8 · Hai bước: tứ giác và trung điểm","en":"Maths 8 · Two steps: quadrilaterals and midpoints"}, goal: GOAL,
      levels: [
        lv("m8-qu-angles", "Dùng tổng các góc của tứ giác", "Using the angle sum of a quadrilateral"),
        lv("m8-qu-isotrap", "Dùng tính chất hình thang cân", "Using properties of an isosceles trapezium"),
        lv("m8-pa-props", "Dùng tính chất hình bình hành", "Using properties of a parallelogram"),
        lv("m8-pa-signs", "Nhận biết hình bình hành", "Recognising a parallelogram"),
        lv("m8-rr-rect", "Nhận biết và dùng hình chữ nhật", "Recognising and using rectangles"),
        lv("m8-rr-rhsq", "Nhận biết và dùng hình thoi, hình vuông", "Recognising and using rhombuses and squares"),
        lv("m8-ml-props", "Hiểu tính chất đường trung bình", "Understanding the midline of a triangle"),
        lv("m8-ml-use", "Dùng đường trung bình để giải bài toán", "Solving problems with midlines"),
        lv("m8-hm-forward", "Dùng trung tuyến ứng với cạnh huyền để tính", "Using the median to the hypotenuse to calculate"),
        lv("m8-hm-converse", "Nhận ra góc vuông từ trung tuyến và dữ kiện còn thiếu", "Spotting a right angle from the median, and missing facts")
      ],
      questions: [
        q("m8-qu-angles-tt3", "m8-quadrilaterals", 1,
          {"vi":"Một mảnh sân tứ giác lồi ABCD có góc A bằng 84°, góc B bằng 96° và góc C gấp đôi góc D. Số đo góc C bằng bao nhiêu độ?","en":"A convex quadrilateral courtyard ABCD has angle A = 84°, angle B = 96°, and angle C is twice angle D. What is the measure of angle C?"},
          {"vi":"120°","en":"120°"},
          [{"vi":"60°","en":"60°","loi":{"vi":"Số đo này ứng với góc D nhỏ hơn; hãy kiểm tra lại đề đang hỏi góc C hay góc D.","en":"This is the measure of the smaller angle D; reread the question to see whether it asks for C or D."}},
            {"vi":"90°","en":"90°","loi":{"vi":"Chia đôi tổng góc C và góc D chỉ đúng khi hai góc bằng nhau; đề cho góc C gấp đôi góc D.","en":"Halving the sum of C and D assumes they are equal, whereas angle C is twice angle D."}},
            {"vi":"110°","en":"110°","loi":{"vi":"Nếu góc C bằng 110° thì góc D bằng một nửa; thử cộng cả bốn góc xem tổng có bằng 360° không.","en":"If angle C were 110°, angle D would be half that; add all four angles to check against 360°."}}],
          {"vi":"Tổng góc C và góc D là 360° − (84° + 96°) = 180°. Vì góc C = 2 · góc D nên 3 · góc D = 180°, suy ra góc D = 60° và góc C = 120°.","en":"Angle C + angle D = 360° − (84° + 96°) = 180°. Since C = 2D, 3D = 180°, giving D = 60° and C = 120°."}),
        q("m8-qu-angles-tt4", "m8-quadrilaterals", 3,
          {"vi":"Tứ giác lồi MNPQ có bốn góc lần lượt bằng x, 2x, 3x và 4x. Quân tìm x theo ba bước dưới đây nhưng ra sai. Quân sai ở bước nào?","en":"Convex quadrilateral MNPQ has angles x, 2x, 3x and 4x. Quan solves for x in three steps below and gets the wrong answer. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử cộng hệ số 1 + 2 + 3 + 4 ra giấy xem biểu thức tổng bốn góc có bị nhầm không.","en":"Add the coefficients 1 + 2 + 3 + 4 on paper to verify whether the sum expression is right."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử tính lại phép chia ở ô này ra giấy.","en":"Check the division in this box again on paper."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Thử thay x = 18° vào bốn góc rồi cộng lại xem có bằng tổng bốn góc của một tứ giác lồi không.","en":"Substitute x = 18° into all four angles and check whether they match a quadrilateral's angle sum."}}],
          {"vi":"Ở bước 2, tổng bốn góc của tứ giác lồi bằng 360° chứ không phải 180° (của tam giác). Đúng ra phải là 10x = 360°, suy ra x = 36°.","en":"In Step 2, a convex quadrilateral's interior angles sum to 360°, not 180°. It should be 10x = 360°, giving x = 36°."},
          {"loai":"day","o":[{"vi":"Tổng 4 góc: x+2x+3x+4x = 10x","en":"Sum of angles: x+2x+3x+4x = 10x"},{"vi":"Suy ra 10x = 180°","en":"So 10x = 180°"},{"vi":"Tìm được x = 18°","en":"Hence x = 18°"}],"alt":{"vi":"Ba bước của Quân: tổng 4 góc là 10x; suy ra 10x = 180°; tìm được x = 18°.","en":"Quan's three steps: sum of four angles is 10x; so 10x = 180°; hence x = 18°."}}),
        q("m8-qu-isotrap-tt3", "m8-quadrilaterals", 0,
          {"vi":"Một tấm gỗ hình thang cân ABCD (AB song song CD) có đáy nhỏ AB = 14 cm, cạnh bên AD = 10 cm và chu vi bằng 56 cm. Đáy lớn CD dài bao nhiêu xăng-ti-mét?","en":"An isosceles trapezium wooden board ABCD (AB parallel to CD) has shorter base AB = 14 cm, side AD = 10 cm, and perimeter 56 cm. How long is the longer base CD in centimetres?"},
          {"vi":"22 cm","en":"22 cm"},
          [{"vi":"32 cm","en":"32 cm","loi":{"vi":"Hình thang cân có hai cạnh bên bằng nhau; thử cộng đủ cả bốn cạnh nếu CD = 32 cm xem có khớp 56 cm không.","en":"An isosceles trapezium has two equal legs; add all four sides with CD = 32 cm to check against 56 cm."}},
            {"vi":"18 cm","en":"18 cm","loi":{"vi":"Thử cộng AB = 14 cm, CD = 18 cm và hai cạnh bên 10 cm xem chu vi có bằng 56 cm không.","en":"Add AB = 14 cm, CD = 18 cm and both 10 cm legs to check whether the perimeter reaches 56 cm."}},
            {"vi":"28 cm","en":"28 cm","loi":{"vi":"Thử cộng 14 cm, 28 cm và hai cạnh bên 10 cm rồi đối chiếu tổng đó với chu vi 56 cm.","en":"Add 14 cm, 28 cm and both 10 cm legs and compare the total with 56 cm."}}],
          {"vi":"Hình thang cân có hai cạnh bên bằng nhau nên BC = AD = 10 cm. Đáy lớn CD = 56 − 14 − 10 − 10 = 22 cm.","en":"An isosceles trapezium has equal legs BC = AD = 10 cm, so CD = 56 − 14 − 10 − 10 = 22 cm."}),
        q("m8-qu-isotrap-tt4", "m8-quadrilaterals", 2,
          {"vi":"Bảng ghi số đo của bốn khung hình thang ABCD (AB song song CD, cạnh tính bằng cm). Khung nào chắc chắn là hình thang cân và có chu vi không nhỏ hơn 40 cm?","en":"The table lists four trapezium frames ABCD (AB parallel to CD, lengths in cm). Which frame is definitely an isosceles trapezium with perimeter at least 40 cm?"},
          {"vi":"Khung 1","en":"Frame 1"},
          [{"vi":"Khung 2","en":"Frame 2","loi":{"vi":"Khung này là hình thang cân, nhưng thử cộng cả bốn cạnh xem chu vi có đạt ít nhất 40 cm không.","en":"This frame is an isosceles trapezium, but add all four sides to check whether the perimeter is at least 40 cm."}},
            {"vi":"Khung 3","en":"Frame 3","loi":{"vi":"Khung này có hai cạnh bên bằng nhau, nhưng kiểm tra hai góc kề đáy CD xem chúng có bằng nhau không.","en":"This frame has equal legs, but check whether the two angles on base CD are equal."}},
            {"vi":"Khung 4","en":"Frame 4","loi":{"vi":"Chu vi khung này lớn hơn 40 cm, nhưng thử so sánh hai góc kề đáy CD xem có bằng nhau không.","en":"Its perimeter exceeds 40 cm, but check whether the two angles along base CD are equal."}}],
          {"vi":"Khung 1 có hai góc kề đáy CD đều bằng 64° nên là hình thang cân, và chu vi 8 + 16 + 9 + 9 = 42 cm (không nhỏ hơn 40 cm). Khung 2 chu vi 34 cm; Khung 3 là hình bình hành không vuông; Khung 4 hai góc đáy khác nhau.","en":"Frame 1 has equal base angles (64°) and perimeter 8 + 16 + 9 + 9 = 42 cm (at least 40 cm). Frame 2 has perimeter 34 cm, Frame 3 is a non-rectangular parallelogram, and Frame 4 has unequal base angles."},
          {"loai":"bang","cot":[{"vi":"Khung","en":"Frame"},{"vi":"AB, CD","en":"AB, CD"},{"vi":"AD, BC","en":"AD, BC"},{"vi":"D, C (°)","en":"D, C (°)"}],"hang":[[{"vi":"Khung 1","en":"Frame 1"},"8, 16","9, 9","64, 64"],[{"vi":"Khung 2","en":"Frame 2"},"6, 12","8, 8","68, 68"],[{"vi":"Khung 3","en":"Frame 3"},"12, 12","10, 10","70, 110"],[{"vi":"Khung 4","en":"Frame 4"},"10, 18","8, 10","77, 51"]],"alt":{"vi":"Bảng bốn khung (cm): K1 (đáy 8, 16; bên 9, 9; góc 64°, 64°), K2 (6, 12; 8, 8; 68°, 68°), K3 (12, 12; 10, 10; 70°, 110°), K4 (10, 18; 8, 10; 77°, 51°).","en":"Four frames (cm): F1 (bases 8, 16; legs 9, 9; angles 64°, 64°), F2 (6, 12; 8, 8; 68°, 68°), F3 (12, 12; 10, 10; 70°, 110°), F4 (10, 18; 8, 10; 77°, 51°)."}}),
        q("m8-pa-props-tt3", "m8-parallelogram", 2,
          {"vi":"Một tấm biển hình bình hành ABCD có chu vi 64 cm. Biết cạnh AB dài hơn cạnh BC đúng 6 cm. Cạnh AB dài bao nhiêu xăng-ti-mét?","en":"A parallelogram signboard ABCD has perimeter 64 cm. Side AB is 6 cm longer than side BC. How long is side AB in centimetres?"},
          {"vi":"19 cm","en":"19 cm"},
          [{"vi":"13 cm","en":"13 cm","loi":{"vi":"Số đo này là cạnh ngắn BC; hãy đọc lại đề xem câu hỏi cần tìm cạnh dài AB hay cạnh ngắn BC.","en":"This is the shorter side BC; reread the question to check whether it asks for AB or BC."}},
            {"vi":"35 cm","en":"35 cm","loi":{"vi":"Cách này dùng cả chu vi 64 cm thay vì nửa chu vi (AB + BC); thử tính chu vi nếu AB = 35 cm.","en":"This used the full perimeter 64 cm instead of the semi-perimeter AB + BC; check the perimeter if AB = 35 cm."}},
            {"vi":"22 cm","en":"22 cm","loi":{"vi":"Nếu AB = 22 cm thì BC ngắn hơn 6 cm; thử tính chu vi hình bình hành với hai cạnh đó để so với 64 cm.","en":"If AB = 22 cm, BC is 6 cm shorter; find the parallelogram's perimeter and compare with 64 cm."}}],
          {"vi":"Trong hình bình hành, các cạnh đối bằng nhau nên nửa chu vi là AB + BC = 64 : 2 = 32 cm. Vì AB − BC = 6 cm nên AB = (32 + 6) : 2 = 19 cm.","en":"Opposite sides of a parallelogram are equal, so AB + BC = 64 : 2 = 32 cm. With AB − BC = 6 cm, AB = (32 + 6) : 2 = 19 cm."}),
        q("m8-pa-props-tt4", "m8-parallelogram", 0,
          {"vi":"Bảng ghi cạnh kề và góc nhọn của bốn tấm ốp hình bình hành. Tấm nào vừa có chu vi không quá 50 cm vừa có góc tù từ 120° trở lên?","en":"The table lists adjacent sides and the acute angle of four parallelogram tiles. Which tile has perimeter at most 50 cm and an obtuse angle of at least 120°?"},
          {"vi":"Tấm A","en":"Tile A"},
          [{"vi":"Tấm B","en":"Tile B","loi":{"vi":"Tấm này có góc tù đạt yêu cầu, nhưng thử tính chu vi cả bốn cạnh xem có vượt quá 50 cm không.","en":"This tile's obtuse angle meets the rule, but compute its full four-side perimeter against 50 cm."}},
            {"vi":"Tấm C","en":"Tile C","loi":{"vi":"Chu vi tấm này nhỏ hơn 50 cm, nhưng thử lấy 180° trừ góc nhọn để xem góc tù có đạt 120° trở lên không.","en":"Its perimeter is under 50 cm, but subtract the acute angle from 180° to check if the obtuse angle reaches 120°."}},
            {"vi":"Tấm D","en":"Tile D","loi":{"vi":"Thử tính cả chu vi bốn cạnh lẫn góc tù (bù với góc nhọn) của tấm này để đối chiếu hai điều kiện.","en":"Check both the four-side perimeter and the obtuse angle (supplementary to the acute angle) for this tile."}}],
          {"vi":"Tấm A có chu vi 2 · (10 + 14) = 48 cm (không quá 50 cm) và góc tù 180° − 55° = 125° (từ 120° trở lên). Tấm B chu vi 54 cm; Tấm C góc tù 112°; Tấm D chu vi 54 cm và góc tù 110°.","en":"Tile A has perimeter 48 cm (at most 50 cm) and obtuse angle 180° − 55° = 125° (at least 120°). Tile B has perimeter 54 cm, Tile C has obtuse angle 112°, and Tile D fails both."},
          {"loai":"bang","cot":[{"vi":"Tấm","en":"Tile"},{"vi":"Hai cạnh","en":"Sides"},{"vi":"Góc nhọn","en":"Acute"}],"hang":[[{"vi":"Tấm A","en":"Tile A"},"10, 14 cm","55°"],[{"vi":"Tấm B","en":"Tile B"},"12, 15 cm","50°"],[{"vi":"Tấm C","en":"Tile C"},"9, 13 cm","68°"],[{"vi":"Tấm D","en":"Tile D"},"11, 16 cm","70°"]],"alt":{"vi":"Bảng bốn tấm hình bình hành: Tấm A (cạnh 10 và 14 cm, góc nhọn 55°), Tấm B (12 và 15 cm, 50°), Tấm C (9 và 13 cm, 68°), Tấm D (11 và 16 cm, 70°).","en":"Table of four parallelogram tiles: Tile A (10, 14 cm; 55°), Tile B (12, 15 cm; 50°), Tile C (9, 13 cm; 68°), Tile D (11, 16 cm; 70°)."}}),
        q("m8-pa-signs-tt3", "m8-parallelogram", 3,
          {"vi":"Thợ mộc đóng một khung tứ giác lồi MNPQ có MN song song QP, biết MN = 3x − 4 (cm) và QP = x + 12 (cm). Với giá trị nào của x thì MNPQ chắc chắn là hình bình hành?","en":"A carpenter builds a convex quadrilateral frame MNPQ with MN parallel to QP, where MN = 3x − 4 (cm) and QP = x + 12 (cm). For what value of x is MNPQ definitely a parallelogram?"},
          {"vi":"x = 8","en":"x = 8"},
          [{"vi":"x = 4","en":"x = 4","loi":{"vi":"Thử thay x = 4 vào hai biểu thức 3x − 4 và x + 12 xem hai cạnh song song MN và QP có bằng nhau không.","en":"Substitute x = 4 into 3x − 4 and x + 12 to check whether the parallel sides MN and QP are equal."}},
            {"vi":"x = 2","en":"x = 2","loi":{"vi":"Thử thay x = 2 vào 3x − 4 và x + 12 để so sánh độ dài hai cạnh MN và QP.","en":"Substitute x = 2 into 3x − 4 and x + 12 to compare MN and QP."}},
            {"vi":"x = 16","en":"x = 16","loi":{"vi":"Cách này quên chia cho 2 sau khi chuyển vế; thử thay x = 16 vào hai cạnh MN và QP để kiểm tra.","en":"This misses dividing by 2 after collecting terms; plug x = 16 into MN and QP to check."}}],
          {"vi":"Đã có MN song song QP, nên MNPQ là hình bình hành khi MN = QP: 3x − 4 = x + 12, suy ra 2x = 16, tức x = 8 (khi đó MN = QP = 20 cm).","en":"Since MN is parallel to QP, MNPQ is a parallelogram when MN = QP: 3x − 4 = x + 12 gives 2x = 16, so x = 8."}),
        q("m8-pa-signs-tt4", "m8-parallelogram", 1,
          {"vi":"Tứ giác lồi ABCD có cạnh AB song song với cạnh CD và hai cạnh bên AD = BC. Châu nói: tứ giác ABCD chắc chắn là hình bình hành. Châu nói đúng hay sai?","en":"Convex quadrilateral ABCD has AB parallel to CD and sides AD = BC. Chau says ABCD is definitely a parallelogram. Is Chau right or wrong?"},
          {"vi":"Sai, vì tứ giác đó vẫn có thể là hình thang cân","en":"Wrong, because the quadrilateral could be an isosceles trapezium"},
          [{"vi":"Đúng, vì tứ giác có một cặp cạnh song song và một cặp bằng nhau","en":"Right, because it has one parallel pair and one equal pair","loi":{"vi":"Hãy kiểm tra xem cặp cạnh bằng nhau AD, BC có trùng với cặp cạnh song song AB, CD hay không.","en":"Check whether the equal pair AD, BC is the same pair as the parallel sides AB, CD."}},
            {"vi":"Sai, vì cần biết thêm hai đường chéo AC và BD bằng nhau","en":"Wrong, because the two diagonals AC and BD must also be equal","loi":{"vi":"Hình thang cân cũng có hai đường chéo bằng nhau, còn hình bình hành thường thì không cần hai đường chéo bằng nhau.","en":"An isosceles trapezium also has equal diagonals, whereas a general parallelogram does not."}},
            {"vi":"Đúng, vì khi AD = BC thì AD cũng tự động song song với BC","en":"Right, because AD = BC automatically makes AD parallel to BC","loi":{"vi":"Thử vẽ một hình thang cân có đáy trên ngắn hơn đáy dưới xem hai cạnh bên bằng nhau có song song không.","en":"Sketch an isosceles trapezium with a shorter top base to see whether its equal legs are parallel."}}],
          {"vi":"Dấu hiệu hình bình hành đòi hỏi chính cặp cạnh song song (AB và CD) phải bằng nhau. Khi chỉ có AB song song CD và AD = BC thì ABCD có thể là hình thang cân (với AB khác CD). Châu nói sai.","en":"A parallelogram requires the same pair of opposite sides to be both parallel and equal. With AB parallel to CD and AD = BC, ABCD could be an isosceles trapezium, so Chau is wrong."}),
        q("m8-rr-rect-tt3", "m8-rect-rhombus-square", 1,
          {"vi":"Một màn hình máy tính hình chữ nhật có chiều rộng 24 cm và độ dài đường chéo 40 cm. Diện tích màn hình bằng bao nhiêu xăng-ti-mét vuông?","en":"A rectangular computer screen has width 24 cm and diagonal 40 cm. What is the area of the screen in square centimetres?"},
          {"vi":"768 cm²","en":"768 cm²"},
          [{"vi":"960 cm²","en":"960 cm²","loi":{"vi":"40 cm là đường chéo chứ không phải chiều dài màn hình; hãy tìm chiều dài bằng định lí Pythagore trước khi nhân.","en":"40 cm is the diagonal rather than the length; find the length using Pythagoras before multiplying."}},
            {"vi":"384 cm²","en":"384 cm²","loi":{"vi":"Số này là diện tích một nửa màn hình (một tam giác vuông); hãy kiểm tra lại công thức diện tích hình chữ nhật.","en":"This is the area of one half-screen right triangle; check the formula for a full rectangle."}},
            {"vi":"112 cm²","en":"112 cm²","loi":{"vi":"Cách này tính chu vi hình chữ nhật thay vì diện tích; hãy kiểm tra lại yêu cầu của đề.","en":"This computes the perimeter rather than the area; reread what the question asks for."}}],
          {"vi":"Chiều dài hình chữ nhật là √(40² − 24²) = √(1 600 − 576) = √1 024 = 32 cm. Diện tích màn hình là 32 · 24 = 768 cm².","en":"The length is √(40² − 24²) = √1 024 = 32 cm, so the area is 32 · 24 = 768 cm²."}),
        q("m8-rr-rect-tt4", "m8-rect-rhombus-square", 3,
          {"vi":"Bảng ghi độ dài hai cặp cạnh đối bằng nhau (AB = CD, AD = BC) và hai đường chéo của bốn khung cửa tứ giác lồi ABCD (đơn vị dm). Khung nào chắc chắn là hình chữ nhật có đường chéo dài 25 dm?","en":"The table lists the equal opposite side pairs (AB = CD, AD = BC) and diagonals of four convex door frames ABCD (in dm). Which frame is definitely a rectangle with a 25 dm diagonal?"},
          {"vi":"Khung 1","en":"Frame 1"},
          [{"vi":"Khung 2","en":"Frame 2","loi":{"vi":"Khung này là hình bình hành, nhưng thử so sánh hai đường chéo AC và BD xem đã bằng nhau chưa.","en":"This frame is a parallelogram, but check whether its two diagonals AC and BD are equal."}},
            {"vi":"Khung 3","en":"Frame 3","loi":{"vi":"Một đường chéo bằng 25 dm nhưng hãy kiểm tra xem đường chéo còn lại có bằng 25 dm không.","en":"One diagonal is 25 dm, but check whether the other diagonal also equals 25 dm."}},
            {"vi":"Khung 4","en":"Frame 4","loi":{"vi":"Khung này đúng là hình chữ nhật, nhưng kiểm tra độ dài đường chéo của nó so với yêu cầu 25 dm.","en":"This frame is a rectangle, but check its diagonal length against the 25 dm requirement."}}],
          {"vi":"Khung 1 có các cạnh đối bằng nhau nên là hình bình hành, lại có hai đường chéo cùng bằng 25 dm nên là hình chữ nhật. Khung 2 và 3 có hai đường chéo không bằng nhau. Khung 4 là hình chữ nhật nhưng đường chéo chỉ 15 dm.","en":"Frame 1 has equal opposite sides, so it is a parallelogram, and both diagonals are 25 dm, so it is a rectangle. Frames 2 and 3 have unequal diagonals. Frame 4 is a rectangle, but its diagonals are only 15 dm."},
          {"loai":"bang","cot":[{"vi":"Khung","en":"Frame"},{"vi":"Cạnh đối","en":"Sides"},{"vi":"AC, BD","en":"AC, BD"}],"hang":[[{"vi":"Khung 1","en":"Frame 1"},"7, 24","25, 25"],[{"vi":"Khung 2","en":"Frame 2"},"15, 20","17, 31"],[{"vi":"Khung 3","en":"Frame 3"},"13, 16","25, 15"],[{"vi":"Khung 4","en":"Frame 4"},"9, 12","15, 15"]],"alt":{"vi":"Bảng cạnh đối và hai đường chéo (dm): Khung 1 cạnh 7, 24, chéo 25, 25; Khung 2 cạnh 15, 20, chéo 17, 31; Khung 3 cạnh 13, 16, chéo 25, 15; Khung 4 cạnh 9, 12, chéo 15, 15.","en":"Table of opposite sides and diagonals (dm): Frame 1 sides 7, 24, diagonals 25, 25; Frame 2 sides 15, 20, diagonals 17, 31; Frame 3 sides 13, 16, diagonals 25, 15; Frame 4 sides 9, 12, diagonals 15, 15."}}),
        q("m8-rr-rhsq-tt3", "m8-rect-rhombus-square", 0,
          {"vi":"Một mảnh vườn hình thoi có hai đường chéo dài 18 m và 24 m. Rào kín quanh vườn cần bao nhiêu mét hàng rào?","en":"A rhombus-shaped garden has diagonals of 18 m and 24 m. How many metres of fence go all the way round it?"},
          {"vi":"60 m","en":"60 m"},
          [{"vi":"15 m","en":"15 m","loi":{"vi":"Thử xem số này là độ dài một cạnh hay cả vòng rào.","en":"Is this the length of one side or of the whole fence?"}},
            {"vi":"120 m","en":"120 m","loi":{"vi":"Cách này dùng cả đường chéo làm cạnh góc vuông. Thử vẽ hai đường chéo cắt nhau rồi xem lại tam giác nhỏ.","en":"This uses whole diagonals as legs. Draw the diagonals crossing and look at one small triangle."}},
            {"vi":"84 m","en":"84 m","loi":{"vi":"Cách này coi hai đường chéo như hai cạnh. Thử vẽ hình thoi rồi chỉ ra đâu là cạnh.","en":"This treats the diagonals as sides. Draw the rhombus and point to its sides."}}],
          {"vi":"Hai đường chéo vuông góc và cắt nhau tại trung điểm, nên mỗi cạnh dài √(9² + 12²) = 15 m. Hàng rào dài 4 · 15 = 60 m.","en":"The diagonals are perpendicular and bisect each other, so each side is √(9² + 12²) = 15 m. The fence is 4 · 15 = 60 m."}),
        q("m8-rr-rhsq-tt4", "m8-rect-rhombus-square", 2,
          {"vi":"Tứ giác lồi MNPQ có bốn cạnh đều dài 15 cm. Khoa nói: tứ giác có bốn cạnh bằng nhau nên MNPQ chắc chắn là hình vuông. Khoa nói đúng hay sai?","en":"Convex quadrilateral MNPQ has all four sides equal to 15 cm. Khoa says having four equal sides guarantees MNPQ is a square. Is Khoa right or wrong?"},
          {"vi":"Sai, vì tứ giác đó mới chắc là hình thoi chưa chắc có góc vuông","en":"Wrong, because it is definitely a rhombus but may lack right angles"},
          [{"vi":"Đúng, vì bốn cạnh bằng nhau thì bốn góc tự động bằng 90°","en":"Right, because four equal sides force all four angles to be 90°","loi":{"vi":"Thử ghép bốn que tăm dài bằng nhau rồi đẩy nghiêng nhẹ sang một bên xem bốn góc có còn vuông không.","en":"Imagine four equal sticks joined in a loop and tilted slightly to see if the angles stay at 90°."}},
            {"vi":"Sai, vì chưa biết hai cặp cạnh đối có song song với nhau không","en":"Wrong, because we do not know whether opposite sides are parallel","loi":{"vi":"Thử kẻ một đường chéo rồi so sánh hai tam giác tạo thành.","en":"Draw one diagonal and compare the two triangles it makes."}},
            {"vi":"Đúng, vì chỉ có hình vuông mới có cả bốn cạnh bằng nhau","en":"Right, because only a square can have all four sides equal","loi":{"vi":"Hãy nhớ lại định nghĩa hình thoi xem một hình thoi có góc 60° thì bốn cạnh của nó thế nào.","en":"Recall the definition of a rhombus and consider one with a 60° angle."}}],
          {"vi":"Tứ giác có bốn cạnh bằng nhau là hình thoi, chưa chắc là hình vuông (ví dụ hình thoi có góc 60° và 120°). Muốn là hình vuông cần thêm một góc vuông hoặc hai đường chéo bằng nhau. Khoa nói sai.","en":"Four equal sides guarantee a rhombus, not a square (angles could be 60° and 120°). A right angle or equal diagonals is also needed, so Khoa is wrong."}),
        q("m8-ml-props-tt3", "m8-midline", 2,
          {"vi":"Trong tam giác ABC, gọi M, N, P lần lượt là trung điểm của các cạnh AB, AC, BC. Biết chu vi tam giác MNP bằng 27 cm. Chu vi tam giác ABC bằng bao nhiêu xăng-ti-mét?","en":"In triangle ABC, M, N and P are the midpoints of AB, AC and BC respectively. If triangle MNP has perimeter 27 cm, what is the perimeter of triangle ABC in centimetres?"},
          {"vi":"54 cm","en":"54 cm"},
          [{"vi":"13,5 cm","en":"13.5 cm","loi":{"vi":"Tam giác ABC lớn hơn tam giác MNP ở bên trong; thử kiểm tra xem chu vi tam giác ABC gấp đôi hay bằng một nửa 27 cm.","en":"Triangle ABC is larger than the inner triangle MNP; check whether its perimeter is double or half of 27 cm."}},
            {"vi":"108 cm","en":"108 cm","loi":{"vi":"Mỗi cạnh tam giác ABC gấp 2 lần đường trung bình tương ứng chứ không gấp 4 lần; thử cộng ba cạnh lớn theo ba đường trung bình.","en":"Each side of ABC is twice its matching midsegment rather than four times; sum the three sides in terms of MNP."}},
            {"vi":"81 cm","en":"81 cm","loi":{"vi":"Một tam giác có 3 đường trung bình nhưng mỗi cạnh lớn chỉ gấp mấy lần đường trung bình song song với nó?","en":"There are three midsegments, but how many times a single midsegment is its parallel side of ABC?"}}],
          {"vi":"Vì MN, NP, MP là ba đường trung bình của tam giác ABC nên BC = 2 · MN, AB = 2 · NP, AC = 2 · MP. Vậy chu vi tam giác ABC gấp đôi chu vi tam giác MNP: 2 · 27 = 54 cm.","en":"Since MN, NP and MP are the three midsegments of ABC, BC = 2 · MN, AB = 2 · NP and AC = 2 · MP, so perimeter(ABC) = 2 · 27 = 54 cm."}),
        q("m8-ml-props-tt4", "m8-midline", 0,
          {"vi":"Bảng ghi ba cạnh của bốn khung kệ tam giác ABC. Khung nào vừa có đường trung bình ứng với cạnh BC dài đúng 18 cm vừa có chu vi không quá 110 cm?","en":"The table lists the three sides of four triangular shelf frames ABC. Which frame has the midsegment parallel to BC equal to 18 cm and perimeter at most 110 cm?"},
          {"vi":"Khung 1","en":"Frame 1"},
          [{"vi":"Khung 2","en":"Frame 2","loi":{"vi":"Đường trung bình ứng với BC của khung này đúng 18 cm, nhưng thử cộng chu vi ba cạnh xem có vượt quá 110 cm không.","en":"Its midsegment parallel to BC is 18 cm, but add its three sides to check against the 110 cm limit."}},
            {"vi":"Khung 3","en":"Frame 3","loi":{"vi":"Đường trung bình bằng một nửa cạnh BC chứ không bằng cả cạnh BC; thử chia đôi BC của khung này.","en":"A midsegment is half of BC rather than equal to BC; halve BC for this frame to check."}},
            {"vi":"Khung 4","en":"Frame 4","loi":{"vi":"Chu vi khung này nhỏ hơn 110 cm, nhưng thử chia đôi cạnh BC xem đường trung bình có bằng 18 cm không.","en":"Its perimeter is under 110 cm, but halve BC to check whether the midsegment equals 18 cm."}}],
          {"vi":"Khung 1 có đường trung bình ứng với BC là 36 : 2 = 18 cm và chu vi 34 + 38 + 36 = 108 cm (không quá 110 cm). Khung 2 chu vi 118 cm; Khung 3 có đường trung bình 9 cm; Khung 4 có đường trung bình 20 cm.","en":"Frame 1 has midsegment 36 : 2 = 18 cm and perimeter 108 cm (at most 110 cm). Frame 2 has perimeter 118 cm, Frame 3 has midsegment 9 cm, and Frame 4 has midsegment 20 cm."},
          {"loai":"bang","cot":[{"vi":"Khung","en":"Frame"},{"vi":"AB","en":"AB"},{"vi":"AC","en":"AC"},{"vi":"BC","en":"BC"}],"hang":[[{"vi":"Khung 1","en":"Frame 1"},"34 cm","38 cm","36 cm"],[{"vi":"Khung 2","en":"Frame 2"},"40 cm","42 cm","36 cm"],[{"vi":"Khung 3","en":"Frame 3"},"36 cm","36 cm","18 cm"],[{"vi":"Khung 4","en":"Frame 4"},"28 cm","30 cm","40 cm"]],"alt":{"vi":"Bảng bốn khung kệ (cm): Khung 1 (AB 34, AC 38, BC 36), Khung 2 (40, 42, 36), Khung 3 (36, 36, 18), Khung 4 (28, 30, 40).","en":"Table of four frames (cm): Frame 1 (34, 38, 36), Frame 2 (40, 42, 36), Frame 3 (36, 36, 18), Frame 4 (28, 30, 40)."}}),
        q("m8-ml-use-tt3", "m8-midline", 3,
          {"vi":"Tứ giác lồi ABCD có hai đường chéo AC và BD bằng nhau. Nối lần lượt trung điểm bốn cạnh AB, BC, CD, DA ta được tứ giác MNPQ có chu vi 52 cm. Mỗi đường chéo của tứ giác ABCD dài bao nhiêu xăng-ti-mét?","en":"Convex quadrilateral ABCD has equal diagonals AC and BD. Joining the midpoints of AB, BC, CD and DA forms quadrilateral MNPQ with perimeter 52 cm. How long is each diagonal of ABCD in centimetres?"},
          {"vi":"26 cm","en":"26 cm"},
          [{"vi":"13 cm","en":"13 cm","loi":{"vi":"Số đo này là độ dài mỗi cạnh của tứ giác MNPQ (bằng một nửa đường chéo); nhớ tìm độ dài cả đường chéo AC.","en":"This is the length of one side of MNPQ (half a diagonal); remember to find the full diagonal AC."}},
            {"vi":"52 cm","en":"52 cm","loi":{"vi":"52 cm là tổng hai đường chéo AC + BD; vì AC = BD nên thử kiểm tra độ dài một đường chéo.","en":"52 cm is the sum AC + BD; since AC = BD, check the length of a single diagonal."}},
            {"vi":"104 cm","en":"104 cm","loi":{"vi":"Thử tính chu vi MNPQ bằng cách lấy bốn đường trung bình nếu mỗi đường chéo dài 104 cm để so với 52 cm.","en":"Compute MNPQ's perimeter from four midsegments if each diagonal were 104 cm and compare with 52 cm."}}],
          {"vi":"Bốn cạnh MN, PQ bằng 1/2 AC và NP, QM bằng 1/2 BD, nên chu vi MNPQ bằng AC + BD = 52 cm. Vì AC = BD nên mỗi đường chéo dài 52 : 2 = 26 cm.","en":"Sides MN and PQ each equal half of AC, while NP and QM each equal half of BD, so perimeter(MNPQ) = AC + BD = 52 cm. Since AC = BD, each diagonal is 26 cm."}),
        q("m8-ml-use-tt4", "m8-midline", 1,
          {"vi":"Tam giác nhọn ABC có đáy BC = 22 cm và M là trung điểm của BC. Đức nói: đoạn AM là đường trung bình của tam giác ABC nên AM = 11 cm. Đức nói đúng hay sai?","en":"Acute triangle ABC has base BC = 22 cm and M is the midpoint of BC. Duc says segment AM is a midsegment of triangle ABC so AM = 11 cm. Is Duc right or wrong?"},
          {"vi":"Sai, vì AM là đường trung tuyến chứ không phải đường trung bình","en":"Wrong, because AM is a median rather than a midsegment"},
          [{"vi":"Đúng, vì M là trung điểm BC nên đoạn đi tới M bằng nửa BC","en":"Right, because M is the midpoint of BC so AM equals half of BC","loi":{"vi":"Thử vẽ một tam giác nhọn rất cao có đáy 4 cm rồi đo đoạn nối đỉnh trên với điểm giữa đáy xem có bằng 2 cm không.","en":"Sketch a tall acute triangle with a 4 cm base and check whether the segment from the top vertex to the base midpoint is 2 cm."}},
            {"vi":"Sai, vì đường trung bình AM phải dài gấp đôi cạnh đáy BC","en":"Wrong, because midsegment AM must be twice as long as base BC","loi":{"vi":"Kiểm tra lại hai khái niệm: đường trung bình nối mấy trung điểm, còn AM nối điểm nào với điểm nào?","en":"Review both definitions: a midsegment joins two midpoints, whereas which two points does AM join?"}},
            {"vi":"Đúng, vì đường trung tuyến trong mọi tam giác đều bằng nửa cạnh đối","en":"Right, because a median in any triangle equals half its opposite side","loi":{"vi":"Tính chất trung tuyến bằng nửa cạnh đối diện chỉ đúng với cạnh huyền của loại tam giác đặc biệt nào?","en":"Which special type of triangle has a median equal to half the side it meets?"}}],
          {"vi":"A là đỉnh của tam giác nên AM nối đỉnh với trung điểm cạnh đối diện là đường trung tuyến, không phải đường trung bình (nối trung điểm hai cạnh). Trong tam giác nhọn, không thể suy ra AM = BC : 2. Đức nói sai.","en":"AM joins a vertex to the midpoint of the opposite side, so it is a median, not a midsegment. In an acute triangle, AM does not equal BC : 2, so Duc is wrong."}),
        q("m8-hm-forward-tt3", "m8-hypotenuse-median", 1,
          {"vi":"Tam giác ABC có số đo hai góc như hình vẽ. Gọi M là trung điểm của cạnh BC, biết đoạn AM dài 11 cm. Độ dài cạnh BC bằng bao nhiêu xăng-ti-mét?","en":"Triangle ABC has two angles shown in the figure. Let M be the midpoint of side BC, with segment AM = 11 cm. What is the length of side BC in centimetres?"},
          {"vi":"22 cm","en":"22 cm"},
          [{"vi":"5,5 cm","en":"5.5 cm","loi":{"vi":"Trung tuyến AM bằng nửa cạnh huyền BC, nên cạnh huyền BC dài hơn hay ngắn hơn AM?","en":"Median AM is half the hypotenuse BC, so is hypotenuse BC longer or shorter than AM?"}},
            {"vi":"11 cm","en":"11 cm","loi":{"vi":"11 cm là độ dài nửa cạnh huyền (MB và MC); nhớ tính cả cạnh huyền BC.","en":"11 cm is half the hypotenuse (MB and MC); remember to find the full length of BC."}},
            {"vi":"Chưa tính được","en":"Cannot be determined","loi":{"vi":"Thử tính góc A từ tổng ba góc tam giác trước để xem tam giác ABC có phải tam giác vuông không.","en":"Find angle A from the triangle angle sum first to see whether triangle ABC is right-angled."}}],
          {"vi":"Trong tam giác ABC, góc A = 180° − 32° − 58° = 90° nên tam giác vuông tại A. Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền, suy ra BC = 2 · AM = 2 · 11 = 22 cm.","en":"Angle A = 180° − 32° − 58° = 90°, so ABC is right-angled at A. The median to the hypotenuse is half the hypotenuse, giving BC = 2 · 11 = 22 cm."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[90,32,58],"chu":["","32°","58°"],"alt":{"vi":"Tam giác ABC có góc B bằng 32°, góc C bằng 58°, góc A chưa ghi số đo.","en":"Triangle ABC with angle B = 32°, angle C = 58°, and angle A unlabelled."}}),
        q("m8-hm-forward-tt4", "m8-hypotenuse-median", 3,
          {"vi":"Bảng ghi ba cạnh của bốn khung giá đỡ hình tam giác vuông. Khung nào vừa có trung tuyến ứng với cạnh huyền dài đúng 13 cm vừa có chu vi từ 60 cm trở lên?","en":"The table lists the three sides of four right-triangular frames. Which frame has hypotenuse median equal to 13 cm and perimeter at least 60 cm?"},
          {"vi":"Khung 1","en":"Frame 1"},
          [{"vi":"Khung 2","en":"Frame 2","loi":{"vi":"13 cm là cạnh huyền chứ không phải trung tuyến; thử chia đôi cạnh huyền và cộng chu vi khung này.","en":"13 cm is the hypotenuse rather than the median; halve the hypotenuse and check this frame's perimeter."}},
            {"vi":"Khung 3","en":"Frame 3","loi":{"vi":"Thử chia đôi cạnh huyền của khung này để tìm độ dài trung tuyến và so sánh với 13 cm.","en":"Halve this frame's hypotenuse to find the median length and compare it with 13 cm."}},
            {"vi":"Khung 4","en":"Frame 4","loi":{"vi":"Chu vi khung này đạt 60 cm, nhưng thử chia đôi cạnh huyền xem trung tuyến có đúng 13 cm không.","en":"Its perimeter reaches 60 cm, but halve its hypotenuse to check whether the median equals 13 cm."}}],
          {"vi":"Khung 1 có trung tuyến ứng với cạnh huyền là 26 : 2 = 13 cm và chu vi 10 + 24 + 26 = 60 cm (đạt từ 60 cm trở lên). Các khung còn lại đều có trung tuyến ứng với cạnh huyền khác 13 cm.","en":"Frame 1 has hypotenuse median 26 : 2 = 13 cm and perimeter 60 cm (at least 60 cm). The other frames all have hypotenuse medians different from 13 cm."},
          {"loai":"bang","cot":[{"vi":"Khung","en":"Frame"},{"vi":"Cạnh 1","en":"Side 1"},{"vi":"Cạnh 2","en":"Side 2"},{"vi":"Huyền","en":"Hyp."}],"hang":[[{"vi":"Khung 1","en":"Frame 1"},"10 cm","24 cm","26 cm"],[{"vi":"Khung 2","en":"Frame 2"},"5 cm","12 cm","13 cm"],[{"vi":"Khung 3","en":"Frame 3"},"12 cm","16 cm","20 cm"],[{"vi":"Khung 4","en":"Frame 4"},"15 cm","20 cm","25 cm"]],"alt":{"vi":"Bảng bốn khung tam giác vuông (cm): Khung 1 (10, 24, huyền 26), Khung 2 (5, 12, huyền 13), Khung 3 (12, 16, huyền 20), Khung 4 (15, 20, huyền 25).","en":"Table of four right frames (cm): Frame 1 (10, 24, hyp. 26), Frame 2 (5, 12, hyp. 13), Frame 3 (12, 16, hyp. 20), Frame 4 (15, 20, hyp. 25)."}}),
        q("m8-hm-converse-tt3", "m8-hypotenuse-median", 0,
          {"vi":"Tam giác DEF có EF = 34 cm, I là trung điểm của EF và DI = 17 cm. Biết DE = 16 cm, cạnh DF dài bao nhiêu?","en":"In triangle DEF, EF = 34 cm, I is the midpoint of EF and DI = 17 cm. Given that DE = 16 cm, how long is DF?"},
          {"vi":"30 cm","en":"30 cm"},
          [{"vi":"18 cm","en":"18 cm","loi":{"vi":"Cách này lấy hiệu hai cạnh. Thử xem tam giác có góc nào đặc biệt không.","en":"This subtracts two sides. Does the triangle have a special angle?"}},
            {"vi":"16 cm","en":"16 cm","loi":{"vi":"Thử xem có dữ kiện nào cho biết DE bằng DF không.","en":"Does anything given say that DE equals DF?"}},
            {"vi":"Chưa đủ dữ kiện","en":"Not enough information","loi":{"vi":"Thử so sánh DI với độ dài EF.","en":"Compare DI with the length of EF."}}],
          {"vi":"DI = 17 cm bằng một nửa EF nên tam giác DEF vuông tại D. Vậy DF = √(34² − 16²) = √900 = 30 cm.","en":"DI = 17 cm is half of EF, so triangle DEF is right-angled at D. So DF = √(34² − 16²) = √900 = 30 cm."}),
        q("m8-hm-converse-tt4", "m8-hypotenuse-median", 2,
          {"vi":"Một tấm gỗ tam giác MNP có cạnh NP = 24 cm, điểm K là trung điểm của NP và đoạn MK = 12 cm. Minh nói: góc M của tấm gỗ chắc chắn là góc vuông. Minh nói đúng hay sai?","en":"A triangular wooden board MNP has side NP = 24 cm, midpoint K of NP, and segment MK = 12 cm. Minh says angle M of the board is definitely a right angle. Is Minh right or wrong?"},
          {"vi":"Đúng, vì trung tuyến MK bằng đúng một nửa cạnh NP","en":"Right, because median MK equals exactly half of side NP"},
          [{"vi":"Sai, vì chưa biết độ dài hai cạnh MN và MP nên chưa kết luận được","en":"Wrong, because sides MN and MP are unknown so we cannot tell","loi":{"vi":"Hãy nhớ lại chiều đảo của tính chất đường trung tuyến ứng với cạnh huyền: chỉ cần so sánh MK với NP có đủ không?","en":"Recall the converse of the hypotenuse-median theorem: is comparing MK with NP already enough?"}},
            {"vi":"Sai, vì MK bằng nửa NP chỉ cho biết tam giác MNP cân tại M","en":"Wrong, because MK being half of NP only shows MNP is isosceles at M","loi":{"vi":"MK = KN = KP tạo ra hai tam giác cân tại K là KMN và KMP; thử cộng các góc ở đỉnh M của hai tam giác đó.","en":"MK = KN = KP creates two isosceles triangles at K; sum their angles meeting at vertex M."}},
            {"vi":"Đúng, vì trong mọi tam giác trung tuyến luôn vuông góc với cạnh đối","en":"Right, because a median is always perpendicular to the opposite side","loi":{"vi":"Góc vuông nằm ở đỉnh M chứ không phải ở chân K; đường trung tuyến có luôn vuông góc với cạnh đối diện không?","en":"The right angle is at vertex M, not at K; is a median always perpendicular to the opposite side?"}}],
          {"vi":"K là trung điểm NP nên MK là đường trung tuyến ứng với cạnh NP, và MK = 12 = 24 : 2 = NP : 2. Theo chiều đảo, tam giác MNP vuông tại M. Minh nói đúng.","en":"MK is the median to NP and MK = 12 = NP : 2. By the converse theorem, triangle MNP is right-angled at M, so Minh is right."})
      ]
    },
    {
      id: "toan8-hb-dong-dang", title: {"vi":"Toán 8 · Hai bước: Thalès và đồng dạng","en":"Maths 8 · Two steps: Thales and similarity"}, goal: GOAL,
      levels: [
        lv("m8-th-direct", "Tính độ dài bằng định lí Thalès", "Finding lengths with Thales’ theorem"),
        lv("m8-th-converse", "Dùng định lí Thalès đảo", "Using the converse of Thales’ theorem"),
        lv("m8-ab-ratio", "Tính toán với đường phân giác", "Calculating with an angle bisector"),
        lv("m8-ab-reason", "Lập luận với đường phân giác", "Reasoning with an angle bisector"),
        lv("m8-sm-cases", "Nhận ra hai tam giác đồng dạng", "Recognising similar triangles"),
        lv("m8-sm-ratio", "Dùng tỉ số đồng dạng để tính độ dài", "Using the similarity ratio to find lengths"),
        lv("m8-sr-right", "Nhận ra và dùng tam giác vuông đồng dạng", "Recognising and using similar right triangles"),
        lv("m8-sr-figures", "Nhận ra hình đồng dạng, phóng to không méo", "Similar figures and enlarging without distortion")
      ],
      questions: [
        q("m8-th-direct-tt3", "m8-thales", 2,
          {"vi":"Một vì kèo mái nhà hình tam giác ABC có thanh ngang DE song song với đáy BC (D thuộc AB, E thuộc AC). Biết DE = 120 cm, BC = 200 cm và AD = 90 cm. Cạnh AB của vì kèo dài bao nhiêu xăng-ti-mét?","en":"A triangular roof truss ABC has crossbar DE parallel to base BC (D on AB, E on AC). Given DE = 120 cm, BC = 200 cm and AD = 90 cm, how long is side AB in centimetres?"},
          {"vi":"150 cm","en":"150 cm"},
          [{"vi":"60 cm","en":"60 cm","loi":{"vi":"Đoạn này là phần DB còn lại dưới thanh ngang; hãy đọc lại đề xem câu hỏi cần tìm cả cạnh AB hay đoạn DB.","en":"This is only the lower segment DB; check whether the question asks for full side AB or segment DB."}},
            {"vi":"54 cm","en":"54 cm","loi":{"vi":"Cạnh AB phải dài hơn đoạn AD = 90 cm; thử kiểm tra xem 120 : 200 bằng AD : AB hay AB : AD.","en":"Full side AB must exceed AD = 90 cm; check whether 120 : 200 equals AD : AB or AB : AD."}},
            {"vi":"170 cm","en":"170 cm","loi":{"vi":"Cách này cộng hiệu 200 − 120 vào AD thay vì lập tỉ số; thử so sánh 90 : 170 với 120 : 200.","en":"This adds the difference 200 − 120 to AD instead of using proportions; compare 90 : 170 with 120 : 200."}}],
          {"vi":"Theo hệ quả định lí Thalès (DE song song BC): AD : AB = DE : BC = 120 : 200 = 3/5. Suy ra AB = 90 · 5 : 3 = 150 cm.","en":"By the corollary of Thales's theorem (DE parallel to BC), AD : AB = DE : BC = 120 : 200 = 3/5, so AB = 90 · 5 : 3 = 150 cm."}),
        q("m8-th-direct-tt4", "m8-thales", 0,
          {"vi":"Tam giác ABC có D thuộc AB, E thuộc AC và DE song song BC. Biết AD = 6 cm, DB = 9 cm, AE = 8 cm. Bình tính AC theo ba bước dưới đây nhưng ra sai. Bình sai ở bước nào?","en":"In triangle ABC, D lies on AB, E on AC, and DE is parallel to BC. Given AD = 6 cm, DB = 9 cm and AE = 8 cm, Binh finds AC in three steps below and gets the wrong answer. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Vì D nằm trên cạnh AB nên thử kiểm tra lại phép cộng AD + DB ra giấy.","en":"Since D lies on segment AB, double-check the addition AD + DB on paper."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử đối chiếu từng cặp đoạn trong tỉ lệ thức xem cả hai vế có cùng dạng đoạn trên chia cả cạnh không.","en":"Check whether both sides of the proportion use the same top-segment-to-whole-side form."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Đoạn AE đã dài 8 cm mà E nằm trên cạnh AC; cả cạnh AC có thể ngắn hơn 8 cm được không?","en":"AE is already 8 cm and E lies on AC; could the whole side AC possibly be shorter than 8 cm?"}}],
          {"vi":"Bước 1 và Bước 2 đều đúng (6 : 15 = 8 : AC). Ở bước 3, áp dụng nhân chéo đúng phải là AC = 8 · 15 : 6 = 20 cm, không phải 8 · 6 : 15.","en":"Steps 1 and 2 are right (6 : 15 = 8 : AC). In Step 3, cross-multiplying correctly gives AC = 8 · 15 : 6 = 20 cm, not 8 · 6 : 15."},
          {"loai":"day","o":[{"vi":"AB = 6+9 = 15 cm","en":"AB = 6+9 = 15 cm"},{"vi":"Tỉ lệ: 6:15 = 8:AC","en":"Ratio: 6:15 = 8:AC"},{"vi":"AC = 8·6:15 = 3,2 cm","en":"AC = 8·6:15 = 3.2 cm"}],"alt":{"vi":"Ba bước của Bình: tính AB = 6 + 9 = 15 cm; lập tỉ lệ 6 : 15 = 8 : AC; suy ra AC = 8 · 6 : 15 = 3,2 cm.","en":"Binh's three steps: AB = 6 + 9 = 15 cm; ratio 6 : 15 = 8 : AC; hence AC = 8 · 6 : 15 = 3.2 cm."}}),
        q("m8-th-converse-tt3", "m8-thales", 3,
          {"vi":"Thợ mộc lắp thanh ngang DE vào khung tam giác ABC (D thuộc AB, E thuộc AC) có AD = 24 cm, DB = 36 cm và cạnh AC = 75 cm. Điểm E phải cách đỉnh A bao nhiêu xăng-ti-mét để DE song song với đáy BC?","en":"A carpenter fits crossbar DE onto triangular frame ABC (D on AB, E on AC) with AD = 24 cm, DB = 36 cm and AC = 75 cm. How far from vertex A must E sit for DE to be parallel to base BC?"},
          {"vi":"30 cm","en":"30 cm"},
          [{"vi":"45 cm","en":"45 cm","loi":{"vi":"Đoạn này ứng với phần EC ở phía dưới; hãy kiểm tra xem đề hỏi khoảng cách từ E đến đỉnh A hay đến C.","en":"This is the lower segment EC; check whether the question asks for AE or EC."}},
            {"vi":"50 cm","en":"50 cm","loi":{"vi":"Cách này dùng tỉ số AD : DB thay vì AD : AB; thử kiểm tra xem 50 : 75 có bằng 24 : 60 không.","en":"This used AD : DB instead of AD : AB; check whether 50 : 75 equals 24 : 60."}},
            {"vi":"24 cm","en":"24 cm","loi":{"vi":"AD và AE chỉ bằng nhau khi tam giác ABC cân tại A; ở đây AB và AC có cùng độ dài không?","en":"AD and AE are only equal when AB = AC; check whether AB and AC have the same length here."}}],
          {"vi":"Ta có AB = 24 + 36 = 60 cm. Để DE song song BC theo định lí Thalès đảo thì AE : AC = AD : AB = 24 : 60 = 2/5, suy ra AE = 75 · (2/5) = 30 cm.","en":"AB = 24 + 36 = 60 cm. By the converse of Thales's theorem, DE is parallel to BC when AE : 75 = 24 : 60 = 2/5, giving AE = 30 cm."}),
        q("m8-th-converse-tt4", "m8-thales", 1,
          {"vi":"Bảng ghi số đo bốn chiếc thang chữ A dạng tam giác ABC có thanh ngang DE (D thuộc AB, E thuộc AC, số đo tính bằng cm). Chiếc thang nào vừa có thanh DE song song mặt đất BC vừa có chân AB dài từ 120 cm trở lên?","en":"The table lists four A-frame ladders ABC with crossbar DE (D on AB, E on AC, lengths in cm). Which ladder has DE parallel to the ground BC and leg AB at least 120 cm long?"},
          {"vi":"Thang 1","en":"Ladder 1"},
          [{"vi":"Thang 2","en":"Ladder 2","loi":{"vi":"Thanh ngang của thang này song song mặt đất, nhưng thử cộng AD + DB xem chân AB có đạt 120 cm trở lên không.","en":"This ladder's crossbar is parallel to the ground, but add AD + DB to check whether AB reaches 120 cm."}},
            {"vi":"Thang 3","en":"Ladder 3","loi":{"vi":"Chân AB đủ dài nhưng thử rút gọn hai tỉ số AD : DB và AE : EC xem chúng có bằng nhau không.","en":"Leg AB is long enough, but simplify AD : DB and AE : EC to see whether the ratios match."}},
            {"vi":"Thang 4","en":"Ladder 4","loi":{"vi":"Thử so sánh hai tỉ số AD : DB và AE : EC của thang này theo định lí Thalès đảo.","en":"Compare AD : DB and AE : EC for this ladder using the converse of Thales's theorem."}}],
          {"vi":"Thang 1 có AD : DB = 50 : 75 = 2/3 và AE : EC = 40 : 60 = 2/3 nên DE song song BC, đồng thời AB = 50 + 75 = 125 cm (từ 120 cm trở lên). Thang 2 có AB = 100 cm; Thang 3 và 4 có hai tỉ số khác nhau.","en":"Ladder 1 has 50 : 75 = 40 : 60 = 2/3 (so DE is parallel to BC) and AB = 125 cm (at least 120 cm). Ladder 2 has AB = 100 cm; Ladders 3 and 4 have unequal ratios."},
          {"loai":"bang","cot":[{"vi":"Thang","en":"Ladder"},{"vi":"AD, DB","en":"AD, DB"},{"vi":"AE, EC","en":"AE, EC"}],"hang":[[{"vi":"Thang 1","en":"Ladder 1"},"50, 75","40, 60"],[{"vi":"Thang 2","en":"Ladder 2"},"40, 60","36, 54"],[{"vi":"Thang 3","en":"Ladder 3"},"60, 80","45, 75"],[{"vi":"Thang 4","en":"Ladder 4"},"60, 90","50, 80"]],"alt":{"vi":"Bảng số đo bốn thang (cm): Thang 1 (AD 50, DB 75; AE 40, EC 60), Thang 2 (40, 60; 36, 54), Thang 3 (60, 80; 45, 75), Thang 4 (60, 90; 50, 80).","en":"Table of four ladders (cm): Ladder 1 (50, 75; 40, 60), Ladder 2 (40, 60; 36, 54), Ladder 3 (60, 80; 45, 75), Ladder 4 (60, 90; 50, 80)."}}),
        q("m8-ab-ratio-tt3", "m8-angle-bisector", 1,
          {"vi":"Tam giác ABC có hai cạnh như hình vẽ. Đường phân giác AD của góc A (D thuộc BC) chia cạnh BC sao cho DB = 8 cm. Độ dài cạnh AB bằng bao nhiêu xăng-ti-mét?","en":"Triangle ABC has two side lengths shown in the figure. Angle bisector AD of angle A (D on BC) gives DB = 8 cm. What is the length of side AB in centimetres?"},
          {"vi":"16 cm","en":"16 cm"},
          [{"vi":"36 cm","en":"36 cm","loi":{"vi":"Vì DB nhỏ hơn DC nên cạnh kề AB phải ngắn hơn hay dài hơn AC? Thử kiểm tra lại chiều tỉ lệ thức.","en":"Since DB is shorter than DC, should side AB be shorter or longer than AC? Recheck the ratio order."}},
            {"vi":"12 cm","en":"12 cm","loi":{"vi":"12 cm là độ dài đoạn DC; thử lập tỉ lệ thức AB : AC = DB : DC rồi tìm AB.","en":"12 cm is segment DC; set up the proportion AB : AC = DB : DC to find AB."}},
            {"vi":"9,6 cm","en":"9.6 cm","loi":{"vi":"Cách này dùng tỉ số DB : BC thay vì DB : DC; hãy tìm đoạn DC trước rồi mới lập tỉ lệ thức.","en":"This used DB : BC instead of DB : DC; find segment DC first before setting up the proportion."}}],
          {"vi":"Đoạn DC = BC − DB = 20 − 8 = 12 cm. Theo tính chất đường phân giác: AB : AC = DB : DC, tức AB : 24 = 8 : 12 = 2/3, suy ra AB = 24 · (2/3) = 16 cm.","en":"Segment DC = 20 − 8 = 12 cm. By the angle bisector theorem, AB : 24 = 8 : 12 = 2/3, so AB = 16 cm."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[16,20,24],"chu":["?","20 cm","24 cm"],"alt":{"vi":"Tam giác ABC có cạnh BC = 20 cm, cạnh AC = 24 cm, cạnh AB ghi dấu hỏi chấm.","en":"Triangle ABC with BC = 20 cm, AC = 24 cm, and AB marked with a question mark."}}),
        q("m8-ab-ratio-tt4", "m8-angle-bisector", 3,
          {"vi":"Một mảnh sân tam giác ABC có hai cạnh AB = 15 m, AC = 25 m và đường phân giác AD (D thuộc BC). Biết đoạn DC dài hơn đoạn DB đúng 6 m. Độ dài cạnh BC bằng bao nhiêu mét?","en":"A triangular yard ABC has sides AB = 15 m and AC = 25 m, with angle bisector AD (D on BC). If DC is 6 m longer than DB, what is the length of side BC in metres?"},
          {"vi":"24 m","en":"24 m"},
          [{"vi":"15 m","en":"15 m","loi":{"vi":"15 m mới là độ dài đoạn DC; nhớ cộng cả DB và DC để ra cạnh BC.","en":"15 m is only segment DC; remember to add DB and DC to get the full side BC."}},
            {"vi":"9 m","en":"9 m","loi":{"vi":"9 m mới là độ dài đoạn DB; hãy kiểm tra lại đề hỏi đoạn DB hay cả cạnh BC.","en":"9 m is only segment DB; reread the question to see whether it asks for DB or full side BC."}},
            {"vi":"40 m","en":"40 m","loi":{"vi":"40 m là tổng AB + AC; thử chia 40 m theo tỉ số 3 : 5 xem hiệu DC − DB có đúng bằng 6 m không.","en":"40 m is AB + AC; split 40 m in the ratio 3 : 5 to check whether DC − DB equals 6 m."}}],
          {"vi":"Theo tính chất đường phân giác, DB : DC = AB : AC = 15 : 25 = 3/5. Hiệu số phần là 5 − 3 = 2 phần ứng với 6 m, nên mỗi phần bằng 3 m. Tổng số phần là 3 + 5 = 8 phần, suy ra BC = 8 · 3 = 24 m.","en":"DB : DC = 15 : 25 = 3/5. The 5 − 3 = 2 part difference equals 6 m, so 1 part is 3 m. Thus BC = (3 + 5) · 3 = 24 m."}),
        q("m8-ab-reason-tt3", "m8-angle-bisector", 0,
          {"vi":"Tam giác ABC có chu vi 40 cm. Đường phân giác AD của góc A chia cạnh BC thành DB = 6 cm và DC = 9 cm. Cạnh AB dài bao nhiêu?","en":"Triangle ABC has a perimeter of 40 cm. The bisector AD of angle A divides BC into DB = 6 cm and DC = 9 cm. How long is AB?"},
          {"vi":"10 cm","en":"10 cm"},
          [{"vi":"15 cm","en":"15 cm","loi":{"vi":"Thử lập tỉ số AB : AC từ hai đoạn DB, DC rồi xem cạnh nào ngắn hơn.","en":"Use DB and DC to write AB : AC, then see which side is shorter."}},
            {"vi":"12,5 cm","en":"12.5 cm","loi":{"vi":"Cách này coi AB bằng AC. Thử xem khi đó DB và DC phải thế nào.","en":"This takes AB equal to AC. What would DB and DC have to be then?"}},
            {"vi":"16 cm","en":"16 cm","loi":{"vi":"Cách này chia cả chu vi. Thử xem chu vi còn gồm cạnh nào nữa.","en":"This shares out the whole perimeter. Which other side is part of it?"}}],
          {"vi":"BC = 6 + 9 = 15 cm nên AB + AC = 40 − 15 = 25 cm. AB : AC = DB : DC = 2 : 3, suy ra AB = 25 : 5 · 2 = 10 cm.","en":"BC = 6 + 9 = 15 cm, so AB + AC = 40 − 15 = 25 cm. AB : AC = DB : DC = 2 : 3, so AB = 25 : 5 · 2 = 10 cm."}),
        q("m8-ab-reason-tt4", "m8-angle-bisector", 2,
          {"vi":"Tam giác ABC có AB = 12 cm, AC = 18 cm, BC = 25 cm và điểm D nằm giữa B, C với DB = 10 cm. Lan kiểm tra xem AD có phải đường phân giác góc A không theo ba bước dưới đây. Lan sai ở bước nào?","en":"Triangle ABC has AB = 12 cm, AC = 18 cm, BC = 25 cm and D between B and C with DB = 10 cm. Lan checks whether AD bisects angle A in three steps below. Which step is wrong?"},
          {"vi":"Không sai bước nào","en":"No step is wrong"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Vì D nằm giữa B và C nên thử kiểm tra lại phép trừ BC − DB trên giấy.","en":"Since D lies between B and C, check the subtraction BC − DB on paper."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử tự rút gọn phân số 10/15 bằng cách chia cả tử và mẫu cho ước chung lớn nhất.","en":"Simplify the fraction 10/15 yourself by dividing numerator and denominator by their greatest common divisor."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử tự rút gọn AB : AC = 12 : 18 rồi đối chiếu với chiều đảo của tính chất đường phân giác.","en":"Simplify AB : AC = 12 : 18 yourself and recall the converse condition for an angle bisector."}}],
          {"vi":"Cả ba bước đều đúng: DC = 15 cm, DB : DC = 10 : 15 = 2/3 và AB : AC = 12 : 18 = 2/3. Vì D nằm giữa B, C và DB : DC = AB : AC nên AD đúng là đường phân giác góc A.","en":"All three steps are correct: DC = 15 cm, DB : DC = 2/3 and AB : AC = 12 : 18 = 2/3, so AD indeed bisects angle A."},
          {"loai":"day","o":[{"vi":"DC = 25−10 = 15 cm","en":"DC = 25−10 = 15 cm"},{"vi":"DB:DC = 10:15 = 2/3","en":"DB:DC = 10:15 = 2/3"},{"vi":"AB:AC = 2/3 nên AD phân giác","en":"AB:AC = 2/3 so AD bisects A"}],"alt":{"vi":"Ba bước của Lan: tính DC = 25 − 10 = 15 cm; tính DB : DC = 10 : 15 = 2/3; vì AB : AC = 2/3 nên AD là đường phân giác.","en":"Lan's three steps: DC = 25 − 10 = 15 cm; DB : DC = 10 : 15 = 2/3; since AB : AC = 2/3, AD bisects angle A."}}),
        q("m8-sm-cases-tt3", "m8-similar", 2,
          {"vi":"Tam giác ABC có hai góc như hình vẽ. Biết tam giác DEF đồng dạng với tam giác ABC, trong đó góc D bằng 54° và góc E là góc lớn nhất của tam giác DEF. Số đo góc F bằng bao nhiêu độ?","en":"Triangle ABC has two angles shown in the figure. Triangle DEF is similar to triangle ABC, with angle D equal to 54° and angle E as the largest angle of triangle DEF. What is the measure of angle F?"},
          {"vi":"58°","en":"58°"},
          [{"vi":"68°","en":"68°","loi":{"vi":"Đề đã cho góc E là góc lớn nhất của tam giác DEF; thử kiểm tra xem góc 68° ứng với đỉnh E hay đỉnh F.","en":"Angle E is given as the largest angle of triangle DEF; check whether 68° belongs to E or F."}},
            {"vi":"54°","en":"54°","loi":{"vi":"Thử cộng ba góc của tam giác ABC xem góc B có bằng 54° không trước khi ghép với góc F.","en":"Check the angle sum of triangle ABC to see whether angle B equals 54° before matching it to F."}},
            {"vi":"64°","en":"64°","loi":{"vi":"Thử cộng 54°, 68° và 64° xem tổng ba góc của tam giác có đúng bằng 180° không.","en":"Add 54°, 68° and 64° together to verify whether the angle sum equals 180°."}}],
          {"vi":"Trong tam giác ABC, góc B = 180° − 54° − 68° = 58°. Vì hai tam giác đồng dạng nên các góc tương ứng bằng nhau: góc D = 54°, góc E lớn nhất nên bằng 68°, suy ra góc F = 58°.","en":"In triangle ABC, angle B = 180° − 54° − 68° = 58°. Matching the angles of the similar triangles gives D = 54°, largest angle E = 68°, so F = 58°."},
          {"loai":"tam-giac-goc","dinh":["A","B","C"],"goc":[54,58,68],"chu":["54°","","68°"],"alt":{"vi":"Tam giác ABC có góc A bằng 54°, góc C bằng 68°, góc B chưa ghi số đo.","en":"Triangle ABC with angle A equal to 54°, angle C equal to 68°, and angle B unlabelled."}}),
        q("m8-sm-cases-tt4", "m8-similar", 0,
          {"vi":"Tam giác ABC có ba cạnh 6 cm, 8 cm, 10 cm và tam giác DEF có ba cạnh 9 cm, 12 cm, 15 cm. An kiểm tra xem hai tam giác có đồng dạng không theo ba bước dưới đây nhưng ra sai. An sai ở bước nào?","en":"Triangle ABC has sides 6 cm, 8 cm, 10 cm and triangle DEF has sides 9 cm, 12 cm, 15 cm. An checks whether they are similar in three steps below and reaches the wrong conclusion. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử rút gọn lại hai phân số trong ô này ra giấy.","en":"Simplify the two fractions in this box again on paper."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử xem hai tỉ số ở ô trước có khác nhau không.","en":"Are the two ratios in the box before really different?"}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Thử viết ba cạnh mỗi tam giác từ ngắn đến dài rồi tự kiểm tra lại từ đầu.","en":"Write the sides of each triangle from shortest to longest, then check from the start yourself."}}],
          {"vi":"Ở bước 1, An ghép nhầm cạnh ngắn nhất (6 cm) với cạnh dài nhất (15 cm). Ghép đúng theo thứ tự tăng dần: 6 : 9 = 8 : 12 = 10 : 15 = 2/3 nên hai tam giác đồng dạng (c.c.c).","en":"In Step 1, An paired the shortest side (6 cm) with the longest (15 cm). Ordering sides gives 6 : 9 = 8 : 12 = 10 : 15 = 2/3, so they are similar (SSS)."},
          {"loai":"day","o":[{"vi":"Ghép 6–15 và 8–12","en":"Pair 6–15 and 8–12"},{"vi":"6:15 = 2/5; 8:12 = 2/3","en":"6:15 = 2/5; 8:12 = 2/3"},{"vi":"Tỉ số khác nên khác dáng","en":"Ratios differ, not similar"}],"alt":{"vi":"Ba bước của An: ghép 6 với 15 và 8 với 12; tính 6 : 15 = 2/5 và 8 : 12 = 2/3; kết luận hai tỉ số khác nhau nên không đồng dạng.","en":"An's three steps: pair 6 with 15 and 8 with 12; find 6 : 15 = 2/5 and 8 : 12 = 2/3; conclude ratios differ so not similar."}}),
        q("m8-sm-ratio-tt3", "m8-similar", 3,
          {"vi":"Một mô hình biển báo hình tam giác có chu vi 54 cm, đồng dạng với biển báo thật theo tỉ số k = 3/10 (mô hình so với thật). Chu vi của biển báo thật bằng bao nhiêu xăng-ti-mét?","en":"A triangular road-sign model has perimeter 54 cm and is similar to the real sign with ratio k = 3/10 (model to real). What is the perimeter of the real sign in centimetres?"},
          {"vi":"180 cm","en":"180 cm"},
          [{"vi":"16,2 cm","en":"16.2 cm","loi":{"vi":"Biển báo thật phải lớn hơn mô hình; thử lấy 16,2 nhân với 3/10 xem có ra đúng chu vi mô hình 54 cm không.","en":"The real sign must be larger than the model; multiply 16.2 by 3/10 to check if it gives 54 cm."}},
            {"vi":"162 cm","en":"162 cm","loi":{"vi":"Thử lấy 54 chia cho 162 rồi rút gọn phân số xem có bằng đúng tỉ số 3/10 không.","en":"Divide 54 by 162 and simplify the fraction to see whether it matches 3/10."}},
            {"vi":"600 cm","en":"600 cm","loi":{"vi":"Tỉ số chu vi bằng đúng tỉ số đồng dạng k chứ không phải bình phương k²; thử kiểm tra tỉ số 54 : 600.","en":"The perimeter ratio equals k rather than k²; check the ratio 54 : 600 against 3/10."}}],
          {"vi":"Tỉ số chu vi bằng tỉ số đồng dạng: 54 : P = 3/10, suy ra chu vi biển báo thật là P = 54 · 10 : 3 = 180 cm.","en":"The perimeter ratio equals the similarity ratio: 54 : P = 3/10, so P = 54 · 10 : 3 = 180 cm."}),
        q("m8-sm-ratio-tt4", "m8-similar", 1,
          {"vi":"Xưởng làm cờ tam giác mẫu có ba cạnh 10 cm, 14 cm, 18 cm. Bảng ghi ba cạnh của bốn mẫu cờ mới. Mẫu nào vừa đồng dạng với cờ mẫu vừa có chu vi không quá 65 cm?","en":"A workshop's template pennant has sides 10 cm, 14 cm, 18 cm. The table lists four new pennants. Which one is similar to the template and has perimeter at most 65 cm?"},
          {"vi":"Mẫu 1","en":"Model 1"},
          [{"vi":"Mẫu 2","en":"Model 2","loi":{"vi":"Mẫu này đồng dạng với cờ mẫu, nhưng thử cộng chu vi của nó xem có vượt quá 65 cm không.","en":"This model is similar to the template, but add its three sides to check against the 65 cm limit."}},
            {"vi":"Mẫu 3","en":"Model 3","loi":{"vi":"Mẫu này cộng thêm 5 cm vào mỗi cạnh cờ mẫu; thử chia từng cặp cạnh tương ứng xem tỉ số có bằng nhau không.","en":"This model adds 5 cm to each template side; divide corresponding sides to check whether the ratios match."}},
            {"vi":"Mẫu 4","en":"Model 4","loi":{"vi":"Thử lập tỉ số ba cặp cạnh tương ứng của mẫu này với 10 cm, 14 cm, 18 cm xem cả ba tỉ số có bằng nhau không.","en":"Compute all three side ratios against 10 cm, 14 cm, 18 cm to check whether they are all equal."}}],
          {"vi":"Mẫu 1 có 15 : 10 = 21 : 14 = 27 : 18 = 1,5 nên đồng dạng và chu vi là 15 + 21 + 27 = 63 cm (không quá 65 cm). Mẫu 2 chu vi 84 cm; Mẫu 3 và Mẫu 4 không cùng tỉ số cạnh.","en":"Model 1 has ratios 15 : 10 = 21 : 14 = 27 : 18 = 1.5 and perimeter 63 cm (at most 65 cm). Model 2 has perimeter 84 cm, while Models 3 and 4 are not similar."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Model"},{"vi":"Cạnh 1","en":"Side 1"},{"vi":"Cạnh 2","en":"Side 2"},{"vi":"Cạnh 3","en":"Side 3"}],"hang":[[{"vi":"Mẫu 1","en":"Model 1"},"15 cm","21 cm","27 cm"],[{"vi":"Mẫu 2","en":"Model 2"},"20 cm","28 cm","36 cm"],[{"vi":"Mẫu 3","en":"Model 3"},"15 cm","19 cm","23 cm"],[{"vi":"Mẫu 4","en":"Model 4"},"10 cm","21 cm","27 cm"]],"alt":{"vi":"Bảng bốn mẫu cờ (cm): Mẫu 1 (15, 21, 27), Mẫu 2 (20, 28, 36), Mẫu 3 (15, 19, 23), Mẫu 4 (10, 21, 27).","en":"Table of four pennants (cm): Model 1 (15, 21, 27), Model 2 (20, 28, 36), Model 3 (15, 19, 23), Model 4 (10, 21, 27)."}}),
        q("m8-sr-right-tt3", "m8-similar-right", 1,
          {"vi":"Mặt cắt một cầu dốc là tam giác ABC vuông tại A có số đo như hình. Một cầu dốc nhỏ hơn có mặt cắt là tam giác DEF vuông tại D, đồng dạng với tam giác ABC, có cạnh huyền EF = 5 m. Cạnh góc vuông DF dài bao nhiêu mét?","en":"A ramp cross-section is triangle ABC, right-angled at A, with lengths shown. A smaller ramp has a similar cross-section DEF, right-angled at D, and has hypotenuse EF = 5 m. How long is leg DF in metres?"},
          {"vi":"4 m","en":"4 m"},
          [{"vi":"3 m","en":"3 m","loi":{"vi":"Độ dài này ứng với cạnh DE (tương ứng AB); hãy kiểm tra lại đề đang hỏi cạnh góc vuông nào của tam giác DEF.","en":"This matches side DE (corresponding to AB); check which leg of triangle DEF the question asks for."}},
            {"vi":"36 m","en":"36 m","loi":{"vi":"Cầu dốc nhỏ có cạnh huyền 5 m nhỏ hơn 15 m; thử kiểm tra xem cần nhân hay chia AC cho tỉ số 3.","en":"The smaller ramp's 5 m hypotenuse is shorter than 15 m; check whether AC should be multiplied or divided by 3."}},
            {"vi":"6 m","en":"6 m","loi":{"vi":"Trong tam giác vuông, cạnh góc vuông không bằng hiệu cạnh huyền trừ cạnh kia; hãy dùng định lí Pythagore tìm AC trước.","en":"A leg of a right triangle is not the hypotenuse minus the other leg; use Pythagoras to find AC first."}}],
          {"vi":"Theo định lí Pythagore, AC = √(15² − 9²) = √144 = 12 m. Vì tam giác DEF đồng dạng tam giác ABC theo tỉ số k = EF : BC = 5 : 15 = 1/3 nên DF = 12 · (1/3) = 4 m.","en":"By Pythagoras, AC = √(15² − 9²) = 12 m. Since DEF is similar to ABC with ratio 5 : 15 = 1/3, DF = 12 · (1/3) = 4 m."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[9,15,12],"chu":["9 m","15 m","?"],"alt":{"vi":"Tam giác ABC vuông tại A có cạnh AB = 9 m, cạnh huyền BC = 15 m, cạnh AC ghi dấu hỏi chấm.","en":"Right triangle ABC right-angled at A with AB = 9 m, hypotenuse BC = 15 m, and AC marked with a question mark."}}),
        q("m8-sr-right-tt4", "m8-similar-right", 3,
          {"vi":"Tam giác MNP vuông tại M có góc N bằng 28°. Tam giác XYZ vuông tại X có góc Z bằng 62°. Hà nói: hai tam giác vuông này chắc chắn đồng dạng với nhau. Hà nói đúng hay sai?","en":"Triangle MNP is right-angled at M with angle N = 28°. Triangle XYZ is right-angled at X with angle Z = 62°. Ha says these two right triangles are definitely similar. Is Ha right or wrong?"},
          {"vi":"Đúng, vì góc P bằng 62° nên hai tam giác có góc nhọn bằng nhau","en":"Right, because angle P is 62° so they share an equal acute angle"},
          [{"vi":"Sai, vì góc 28° khác góc 62° nên hai tam giác không đồng dạng","en":"Wrong, because 28° differs from 62° so they are not similar","loi":{"vi":"Mỗi tam giác vuông có tới hai góc nhọn; thử tính góc nhọn còn lại của tam giác MNP rồi so sánh lại.","en":"Each right triangle has two acute angles; work out the other acute angle of MNP and compare again."}},
            {"vi":"Sai, vì chưa biết độ dài cạnh nào của hai tam giác vuông","en":"Wrong, because no side lengths of either right triangle are given","loi":{"vi":"Hai tam giác vuông có cần biết độ dài cạnh để kết luận đồng dạng theo trường hợp góc nhọn không?","en":"Do two right triangles need side lengths to be proved similar by the acute-angle test?"}},
            {"vi":"Đúng, vì mọi tam giác vuông đều đồng dạng do cùng có góc 90°","en":"Right, because every right triangle is similar since all have a 90° angle","loi":{"vi":"Thử vẽ một tam giác vuông có góc 30° và một tam giác vuông có góc 45° xem chúng có giống dáng nhau không.","en":"Sketch a right triangle with a 30° angle and one with a 45° angle to see if all right triangles are similar."}}],
          {"vi":"Trong tam giác MNP vuông tại M, góc P = 90° − 28° = 62° = góc Z. Hai tam giác vuông có một cặp góc nhọn bằng nhau nên đồng dạng. Hà nói đúng.","en":"In right triangle MNP, angle P = 90° − 28° = 62° = angle Z. Two right triangles with an equal acute angle are similar, so Ha is right."}),
        q("m8-sr-figures-tt3", "m8-similar-right", 0,
          {"vi":"Trên lưới ô vuông (mỗi cạnh ô ứng với 1 cm), phần tô đậm là bản vẽ thu nhỏ đồng dạng của một tấm biển hình chữ nhật theo tỉ số 1/50. Chu vi thật của tấm biển bằng bao nhiêu mét?","en":"On the square grid (each cell side is 1 cm), the shaded rectangle is a scale drawing of a signboard at ratio 1/50. What is the real signboard's perimeter in metres?"},
          {"vi":"7 m","en":"7 m"},
          [{"vi":"3,5 m","en":"3.5 m","loi":{"vi":"Số này mới là tổng một chiều dài và một chiều rộng; nhớ tính đủ cả bốn cạnh để ra chu vi hình chữ nhật.","en":"This is only the sum of one length and one width; include all four sides for the rectangle's perimeter."}},
            {"vi":"6 m","en":"6 m","loi":{"vi":"Cách này đếm số ô tô màu (diện tích) rồi nhân 50 cm; hãy đo chiều dài, chiều rộng theo cạnh ô để tính chu vi.","en":"This multiplies the shaded square count (area) by 50 cm; measure side lengths along grid edges for perimeter."}},
            {"vi":"14 m","en":"14 m","loi":{"vi":"Thử tính chu vi bản vẽ theo xăng-ti-mét rồi nhân với 50 và đổi sang mét (chia cho 100).","en":"Find the drawing's perimeter in centimetres, multiply by 50, and convert to metres by dividing by 100."}}],
          {"vi":"Trên bản vẽ, hình chữ nhật dài 4 cm, rộng 3 cm nên chu vi bằng 2 · (4 + 3) = 14 cm. Chu vi thật bằng 14 · 50 = 700 cm = 7 m.","en":"The shaded rectangle is 4 cm by 3 cm, with perimeter 2 · (4 + 3) = 14 cm. The real perimeter is 14 · 50 = 700 cm = 7 m."},
          {"loai":"luoi","dong":["####.","####.","####."],"alt":{"vi":"Lưới ô vuông kích thước 3 hàng, 5 cột, trong đó phần tô đậm là hình chữ nhật rộng 3 ô và dài 4 ô.","en":"A 3-by-5 square grid with a shaded rectangle 3 squares high and 4 squares wide."}}),
        q("m8-sr-figures-tt4", "m8-similar-right", 2,
          {"vi":"Một bức ảnh gốc cỡ 12 cm × 18 cm. Bốn khung ảnh có kích thước (cm) như sau. Khung nào vừa đồng dạng với ảnh gốc vừa có cạnh dài không quá 30 cm?","en":"An original photo measures 12 cm × 18 cm. Four frames have dimensions in cm below. Which frame is similar to the photo and has its longer side at most 30 cm?"},
          {"vi":"18 cm × 27 cm","en":"18 cm × 27 cm"},
          [{"vi":"24 cm × 36 cm","en":"24 cm × 36 cm","loi":{"vi":"Khung này giữ đúng tỉ lệ ảnh gốc, nhưng kiểm tra xem cạnh dài có vượt quá giới hạn 30 cm không.","en":"This frame keeps the photo's aspect ratio, but check whether its longer side exceeds 30 cm."}},
            {"vi":"20 cm × 26 cm","en":"20 cm × 26 cm","loi":{"vi":"Khung này cộng thêm 8 cm vào mỗi cạnh ảnh gốc; thử so sánh tỉ số rộng trên dài với ảnh gốc 12 : 18.","en":"This adds 8 cm to each side; compare its width-to-length ratio with 12 : 18."}},
            {"vi":"16 cm × 28 cm","en":"16 cm × 28 cm","loi":{"vi":"Thử rút gọn hai phân số 12/18 và 16/28 xem hai tỉ số cạnh có bằng nhau không.","en":"Simplify 12/18 and 16/28 to check whether the two rectangles share the same ratio."}}],
          {"vi":"Ảnh gốc có tỉ số rộng : dài = 12 : 18 = 2/3. Khung 18 cm × 27 cm có 18 : 27 = 2/3 và cạnh dài 27 cm không quá 30 cm. Khung 24 × 36 quá dài; hai khung còn lại sai tỉ lệ.","en":"The photo has ratio 12 : 18 = 2/3. Only 18 cm × 27 cm matches 2/3 with its longer side at most 30 cm; 24 × 36 is too long and the other two distort the ratio."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan8: KL.toan8HaiBuoc4Drills };
})(typeof window === 'undefined' ? globalThis : window);

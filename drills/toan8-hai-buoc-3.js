/* Bộ luyện Toán 8 hai bước, phần 3: 14 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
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
    'cot': function (h) {
      var n = h.cot.length, top = Math.ceil(Math.max.apply(null, h.cot.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, most = 1, fit = Math.floor((w - 6) / 11);
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      h.cot.forEach(function (c, i) {
        s += box(x0 + (i + 0.5) * w - 20, y0 - c.so / h.vach * g, 40, c.so / h.vach * g, '#7dd3fc', '#0369a1', 0, ' data-part="bar"') + label(x0 + (i + 0.5) * w, y0 + 26, c.nhan, fit);
        most = Math.max(most, rows(c.nhan, fit));
      });
      return [y0 + 16 + most * 23, s];
    },
    'quat': function (h) {
      var C = ['#7dd3fc', '#fcd34d', '#86efac', '#fda4af', '#ddd6fe'], cx = 106, R = 88, H = Math.max(204, 28 + h.phan.reduce(function (a, p) { return a + rows(p.nhan, 14) * 23 + 14; }, 0)), cy = H / 2, a = -Math.PI / 2, s = '', y = H / 2 - (H - 28) / 2 + (H - 28 - h.phan.reduce(function (t, p) { return t + rows(p.nhan, 14) * 23 + 14; }, 0)) / 2;
      h.phan.forEach(function (p, i) {
        var b = a + p.so * Math.PI / 50, m = (a + b) / 2, at = function (r, t) { return r1(cx + r * Math.cos(t)) + ' ' + r1(cy + r * Math.sin(t)); }, r = p.so < 12 ? 0.76 : 0.62;
        s += '<path d="M' + cx + ' ' + r1(cy) + ' L' + at(R, a) + ' A' + R + ' ' + R + ' 0 ' + (p.so > 50 ? 1 : 0) + ' 1 ' + at(R, b) + ' Z" fill="' + C[i] + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round" data-part="slice" data-so="' + p.so + '"/>';
        s += sw(cx + R * r * Math.cos(m), cy + R * r * Math.sin(m) + 7, { vi: String(p.so).replace('.', ',') + '%', en: p.so + '%' });
        s += box(212, y + 5, 20, 20, C[i], INK, 3) + label(240, y + 22, p.nhan, 14, 'start'); y += rows(p.nhan, 14) * 23 + 14; a = b;
      });
      return [H, s];
    },
    'gap': function (h) {
      var n = h.diem.length, top = Math.ceil(Math.max.apply(null, h.diem.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, pt = h.diem.map(function (c, i) { return [x0 + (i + 0.5) * w, y0 - c.so / h.vach * g]; });
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      s += '<polyline points="' + pt.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>';
      h.diem.forEach(function (c, i) { s += dot(pt[i][0], pt[i][1], 6, '#7dd3fc', ' data-part="point"') + sw(pt[i][0], y0 + 26, c.nhan); });
      return [y0 + 39, s];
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

  KL.toan8HaiBuoc3Drills = [
    {
      id: "toan8-hb-do-hinh", title: {"vi":"Toán 8 · Hai bước: Pythagore và hình chóp","en":"Maths 8 · Two steps: Pythagoras and pyramids"}, goal: GOAL,
      levels: [
        lv("m8-py-theorem", "Dùng định lí Pythagore đúng cạnh huyền", "Using the Pythagorean theorem with the right hypotenuse"),
        lv("m8-py-apply", "Dùng định lí Pythagore đảo và giải bài toán thật", "Using the converse and solving real problems"),
        lv("m8-pm-area", "Tính diện tích xung quanh hình chóp đều", "Lateral area of a regular pyramid"),
        lv("m8-pm-volume", "Dùng công thức thể tích hình chóp đều", "Using the volume formula of a regular pyramid"),
        lv("m8-tp-net", "Nhận ra các mặt và các đoạn trong hình chóp tam giác đều", "Faces and key segments of a regular triangular pyramid"),
        lv("m8-tp-measure", "Tính số bìa và thể tích hình chóp tam giác đều", "Card needed and volume of a regular triangular pyramid")
      ],
      questions: [
        q("m8-py-theorem-tt3", "m8-pythagoras", 1,
          {"vi":"Tam giác ABC vuông tại B có hai cạnh góc vuông tỉ lệ với 3 và 4 như hình. Cạnh ngắn nhất dài bao nhiêu?","en":"Triangle ABC is right-angled at B and its legs are in the ratio 3 to 4, as shown. How long is the shortest side?"},
          {"vi":"12 cm","en":"12 cm"},
          [{"vi":"4 cm","en":"4 cm","loi":{"vi":"Thử xem số này là giá trị của x hay độ dài của một cạnh.","en":"Is this the value of x or the length of a side?"}},
            {"vi":"16 cm","en":"16 cm","loi":{"vi":"Thử tính cả hai cạnh góc vuông rồi so xem cạnh nào ngắn hơn.","en":"Work out both legs, then see which one is shorter."}},
            {"vi":"15 cm","en":"15 cm","loi":{"vi":"Cách này lấy 3/4 của cạnh huyền. Thử xem 3 và 4 là tỉ số của hai cạnh nào.","en":"This takes 3/4 of the hypotenuse. Which two sides are in the ratio 3 to 4?"}}],
          {"vi":"(3x)² + (4x)² = 20² nên 25x² = 400, x² = 16, x = 4. Cạnh ngắn nhất dài 3 · 4 = 12 cm.","en":"(3x)² + (4x)² = 20², so 25x² = 400, x² = 16 and x = 4. The shortest side is 3 · 4 = 12 cm."},
          {"loai":"tam-giac","dinh":["A","B","C"],"canh":[12,16,20],"chu":["3x","4x","20 cm"],"alt":{"vi":"Tam giác ABC vuông tại B: AB là 3x, BC là 4x, cạnh huyền AC là 20 cm.","en":"Triangle ABC, right-angled at B: AB is 3x, BC is 4x, hypotenuse AC is 20 cm."}}),
        q("m8-py-theorem-tt4", "m8-pythagoras", 3,
          {"vi":"Một tam giác vuông có hai cạnh góc vuông a, b và cạnh huyền c. Khoa nói: nếu tăng gấp ba cả hai cạnh góc vuông thành 3a và 3b thì cạnh huyền mới cũng tăng gấp ba thành 3c. Khoa nói đúng hay sai?","en":"A right triangle has legs a, b and hypotenuse c. Khoa says tripling both legs to 3a and 3b also triples the hypotenuse to 3c. Is Khoa right or wrong?"},
          {"vi":"Đúng, vì tổng bình phương tăng 9 lần nên cạnh huyền tăng 3 lần","en":"Right, because the sum of squares grows 9 times, so the hypotenuse triples"},
          [{"vi":"Sai, vì bình phương hai cạnh tăng 9 lần nên cạnh huyền tăng 9 lần","en":"Wrong, because squaring makes the hypotenuse grow 9 times","loi":{"vi":"Thử lấy tam giác vuông cạnh 3, 4, 5 rồi nhân ba hai cạnh góc vuông và tính cạnh huyền mới để kiểm tra.","en":"Take a 3-4-5 right triangle, triple both legs and compute the new hypotenuse to check."}},
            {"vi":"Sai, vì hai cạnh góc vuông cùng tăng 3 lần nên cạnh huyền tăng 6 lần","en":"Wrong, because both legs triple so the hypotenuse grows 6 times","loi":{"vi":"Thử kiểm tra với tam giác vuông có hai cạnh góc vuông 3 cm và 4 cm khi tăng gấp ba mỗi cạnh.","en":"Test with a right triangle of legs 3 cm and 4 cm after tripling each leg."}},
            {"vi":"Sai, vì cạnh huyền chỉ tăng thêm 3 đơn vị chứ không gấp 3 lần","en":"Wrong, because the hypotenuse only increases by 3 units","loi":{"vi":"Thử đặt a = 3, b = 4, c = 5 rồi tính bình phương cạnh huyền mới từ 9² + 12².","en":"Set a = 3, b = 4, c = 5 and check the new hypotenuse squared from 9² + 12²."}}],
          {"vi":"Cạnh huyền mới thoả (3a)² + (3b)² = 9a² + 9b² = 9(a² + b²) = 9c² = (3c)², nên cạnh huyền mới là 3c. Khoa nói đúng.","en":"The new hypotenuse squared is (3a)² + (3b)² = 9(a² + b²) = 9c² = (3c)², so the new hypotenuse is 3c. Khoa is right."}),
        q("m8-py-apply-tt3", "m8-pythagoras", 0,
          {"vi":"Sân trường hình chữ nhật dài 32 m, rộng 24 m. Từ một góc sân sang góc đối diện, đi thẳng theo đường chéo ngắn hơn đi dọc hai cạnh bao nhiêu mét?","en":"A rectangular schoolyard is 32 m long and 24 m wide. From one corner to the opposite corner, how much shorter is the straight diagonal than walking along two sides?"},
          {"vi":"16 m","en":"16 m"},
          [{"vi":"40 m","en":"40 m","loi":{"vi":"Thử xem số này là độ dài một đường đi hay là phần ngắn hơn.","en":"Is this the length of one route or the difference between the routes?"}},
            {"vi":"56 m","en":"56 m","loi":{"vi":"Thử xem số này là quãng đường của cách đi nào.","en":"Which route has this length?"}},
            {"vi":"8 m","en":"8 m","loi":{"vi":"Cách này lấy hiệu của hai cạnh sân. Thử tính riêng độ dài từng đường đi.","en":"This is the difference between the two sides. Work out the length of each route."}}],
          {"vi":"Đường chéo dài √(32² + 24²) = √1 600 = 40 m. Đi dọc hai cạnh dài 32 + 24 = 56 m. Đường chéo ngắn hơn 56 − 40 = 16 m.","en":"The diagonal is √(32² + 24²) = √1600 = 40 m. Two sides are 32 + 24 = 56 m. The diagonal is 56 − 40 = 16 m shorter."}),
        q("m8-py-apply-tt4", "m8-pythagoras", 2,
          {"vi":"Để kiểm tra ba thanh gỗ dài 12 cm, 35 cm và 37 cm có ghép thành tam giác vuông hay không, Mai làm ba bước bên dưới rồi kết luận là không ghép được. Mai sai ở bước nào?","en":"To check whether wooden strips of 12 cm, 35 cm and 37 cm form a right triangle, Mai follows the three steps below and concludes they do not. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử tính lại ba bình phương trong ô này ra giấy.","en":"Work out the three squares in this box again on paper."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử so lại hai số trong ô này xem có bằng nhau không.","en":"Compare the two numbers in this box. Are they equal?"}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Thử tính 12² + 35² rồi so sánh trực tiếp với 37² ra giấy.","en":"Calculate 12² + 35² on paper and compare it directly with 37²."}}],
          {"vi":"Khi dùng định lí Pythagore đảo, phải chọn cạnh dài nhất (37 cm) làm cạnh huyền. Vì 12² + 35² = 144 + 1 225 = 1 369 = 37² nên ba thanh gỗ ghép được tam giác vuông. Mai sai ở bước 1.","en":"The converse of Pythagoras' theorem must test the longest side (37 cm) as the hypotenuse. Since 12² + 35² = 1 369 = 37², they form a right triangle. Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"Chọn 35 cm là cạnh huyền","en":"Pick 35 cm as hypotenuse"},{"vi":"37²+12² = 1513; 35² = 1225","en":"37²+12² = 1513; 35² = 1225"},{"vi":"1513 khác 1225: lệch góc vuông","en":"1513 ≠ 1225: off right angle"}],"alt":{"vi":"Ba bước kiểm tra: chọn 35 cm là cạnh huyền; tính 37² + 12² = 1513 và 35² = 1225; kết luận 1513 khác 1225 nên lệch góc vuông.","en":"Three steps: pick 35 cm as hypotenuse; compute 37² + 12² = 1513 and 35² = 1225; conclude off right angle."}}),
        q("m8-pm-area-tt3", "m8-pyramids", 2,
          {"vi":"Một chiếc lều dạng hình chóp tứ giác đều có cạnh đáy dài 4 m. Không tính mép may và cửa, bốn mặt bên cần đúng 28 m² vải. Trung đoạn của chiếc lều dài bao nhiêu mét?","en":"A square-pyramid tent has a 4 m base edge. Excluding seams and the door, its four lateral faces need exactly 28 m² of fabric. How long is the slant height?"},
          {"vi":"3,5 m","en":"3.5 m"},
          [{"vi":"7 m","en":"7 m","loi":{"vi":"Thử tính nửa chu vi đáy rồi nhân với 7 m xem diện tích bốn mặt bên có khớp 28 m² không.","en":"Find the semi-perimeter of the base and multiply by 7 m to check against 28 m²."}},
            {"vi":"1,75 m","en":"1.75 m","loi":{"vi":"Trong công thức Sxq = p · d, p là nửa chu vi đáy chứ không phải cả chu vi; thử tính lại diện tích với 1,75 m.","en":"In S = p · d, p is the semi-perimeter rather than the full perimeter; check the area with 1.75 m."}},
            {"vi":"4 m","en":"4 m","loi":{"vi":"Thử tính diện tích một mặt tam giác có đáy 4 m và đường cao 4 m rồi nhân 4 mặt để so với 28 m².","en":"Compute the area of four triangular faces of base 4 m and height 4 m and compare with 28 m²."}}],
          {"vi":"Nửa chu vi đáy hình vuông là p = (4 · 4) : 2 = 8 m. Từ Sxq = p · d = 28, suy ra trung đoạn d = 28 : 8 = 3,5 m.","en":"The base semi-perimeter is p = (4 · 4) : 2 = 8 m. From 8 · d = 28, the slant height is d = 3.5 m."}),
        q("m8-pm-area-tt4", "m8-pyramids", 0,
          {"vi":"Bảng ghi cạnh đáy và trung đoạn của bốn mẫu mái che hình chóp tứ giác đều. Mẫu nào vừa có diện tích xung quanh nhỏ hơn 100 m² vừa có trung đoạn lớn hơn 5 m?","en":"The table lists the base edge and slant height of four square-pyramid canopies. Which model has a lateral area under 100 m² and a slant height greater than 5 m?"},
          {"vi":"Mẫu A","en":"Model A"},
          [{"vi":"Mẫu B","en":"Model B","loi":{"vi":"Thử tính nửa chu vi đáy nhân trung đoạn của mẫu này xem diện tích xung quanh có còn nhỏ hơn 100 m² không.","en":"Multiply the base semi-perimeter by the slant height for this model to check if it stays under 100 m²."}},
            {"vi":"Mẫu C","en":"Model C","loi":{"vi":"Diện tích xung quanh của mẫu này nhỏ hơn 100 m², nhưng kiểm tra lại xem trung đoạn có lớn hơn hẳn 5 m không.","en":"Its lateral area is under 100 m², but check whether the slant height is strictly greater than 5 m."}},
            {"vi":"Mẫu D","en":"Model D","loi":{"vi":"Thử tính diện tích bốn mặt bên của mẫu này rồi so sánh với giới hạn 100 m².","en":"Calculate the lateral area of this model and compare it with the 100 m² limit."}}],
          {"vi":"Mẫu A có p = 12 m nên Sxq = 12 · 7 = 84 m² (nhỏ hơn 100 m²) và trung đoạn 7 m (lớn hơn 5 m). Mẫu B (112 m²) và Mẫu D (120 m²) đều vượt 100 m²; Mẫu C có trung đoạn chỉ bằng 5 m.","en":"Model A has S = 12 · 7 = 84 m² (under 100 m²) and slant height 7 m (over 5 m). Models B (112 m²) and D (120 m²) exceed 100 m², while Model C has slant height 5 m."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Model"},{"vi":"Đáy (m)","en":"Base (m)"},{"vi":"Trung đ.","en":"Slant"}],"hang":[[{"vi":"Mẫu A","en":"Model A"},"6","7"],[{"vi":"Mẫu B","en":"Model B"},"8","7"],[{"vi":"Mẫu C","en":"Model C"},"6","5"],[{"vi":"Mẫu D","en":"Model D"},"10","6"]],"alt":{"vi":"Bảng bốn mẫu mái che: Mẫu A (đáy 6 m, trung đoạn 7 m), Mẫu B (8 m, 7 m), Mẫu C (6 m, 5 m), Mẫu D (10 m, 6 m).","en":"Table of four canopies: Model A (6 m, 7 m), Model B (8 m, 7 m), Model C (6 m, 5 m), Model D (10 m, 6 m)."}}),
        q("m8-pm-volume-tt3", "m8-pyramids", 3,
          {"vi":"Một khối chặn giấy thuỷ tinh hình chóp tứ giác đều có thể tích 147 cm³ và cạnh đáy dài 7 cm. Chiều cao của khối chặn giấy bằng bao nhiêu xăng-ti-mét?","en":"A square-pyramid glass paperweight has volume 147 cm³ and base edge 7 cm. What is its height in centimetres?"},
          {"vi":"9 cm","en":"9 cm"},
          [{"vi":"3 cm","en":"3 cm","loi":{"vi":"Cách này tính như hình lăng trụ mà thiếu hệ số 1/3; thử tính lại thể tích hình chóp với chiều cao 3 cm.","en":"This treats the pyramid like a prism without the 1/3 factor; check the pyramid volume with height 3 cm."}},
            {"vi":"21 cm","en":"21 cm","loi":{"vi":"Thể tích dùng diện tích đáy 7² chứ không phải cạnh đáy 7; thử tính (1/3) · 49 · 21 để kiểm tra.","en":"Volume uses base area 7² rather than edge 7; check (1/3) · 49 · 21 against 147."}},
            {"vi":"63 cm","en":"63 cm","loi":{"vi":"Thử thay diện tích đáy và chiều cao 63 cm vào công thức thể tích hình chóp để so với 147 cm³.","en":"Substitute the base area and height 63 cm into the pyramid volume formula to check against 147 cm³."}}],
          {"vi":"Diện tích đáy hình vuông là 7² = 49 cm². Từ V = (1/3) · 49 · h = 147, suy ra h = (147 · 3) : 49 = 9 cm.","en":"The square base area is 7² = 49 cm². From (1/3) · 49 · h = 147, we get h = (147 · 3) : 49 = 9 cm."}),
        q("m8-pm-volume-tt4", "m8-pyramids", 1,
          {"vi":"Đức nói: một hình chóp tứ giác đều được tăng cạnh đáy lên gấp đôi và giảm chiều cao còn một nửa thì thể tích không đổi. Đức nói đúng hay sai?","en":"Duc says: if a regular square pyramid has its base edge doubled and its height halved, the volume stays the same. Is Duc right or wrong?"},
          {"vi":"Sai, vì thể tích mới gấp 2 lần thể tích cũ","en":"Wrong, because the new volume is 2 times the old one"},
          [{"vi":"Đúng, vì gấp đôi rồi giảm một nửa thì bù cho nhau","en":"Right, because doubling and halving cancel out","loi":{"vi":"Thử với cạnh đáy 3 cm, chiều cao 4 cm rồi tính thể tích trước và sau.","en":"Try base edge 3 cm and height 4 cm, then find the volume before and after."}},
            {"vi":"Sai, vì thể tích mới gấp 4 lần thể tích cũ","en":"Wrong, because the new volume is 4 times the old one","loi":{"vi":"Thử xem cách này đã dùng cả thay đổi của chiều cao chưa.","en":"Does this use the change in height as well?"}},
            {"vi":"Sai, vì thể tích mới chỉ bằng một nửa thể tích cũ","en":"Wrong, because the new volume is only half the old one","loi":{"vi":"Thử xem diện tích đáy thay đổi thế nào khi cạnh đáy gấp đôi.","en":"What happens to the base area when the base edge doubles?"}}],
          {"vi":"Cạnh đáy gấp đôi thì diện tích đáy gấp 4 lần. Chiều cao còn một nửa nên thể tích gấp 4 : 2 = 2 lần. Đức nói sai.","en":"Doubling the base edge makes the base area 4 times as large. Halving the height makes the volume 4 : 2 = 2 times as large. Duc is wrong."}),
        q("m8-tp-net-tt3", "m8-triangular-pyramid", 1,
          {"vi":"Người ta uốn hết 84 cm dây thép để làm đủ 6 cạnh của một khung hình chóp tam giác đều. Biết mỗi cạnh đáy dài 12 cm, mỗi cạnh bên của khung dài bao nhiêu xăng-ti-mét?","en":"84 cm of wire is used to build all 6 edges of a regular triangular pyramid frame. If each base edge is 12 cm, how long is each lateral edge?"},
          {"vi":"16 cm","en":"16 cm"},
          [{"vi":"24 cm","en":"24 cm","loi":{"vi":"Hình chóp tam giác đều có 3 cạnh đáy chứ không phải 1 cạnh; thử tính tổng 3 cạnh đáy và 3 cạnh bên với 24 cm.","en":"A triangular pyramid has 3 base edges, not 1; check the total wire length for 3 base edges and three 24 cm edges."}},
            {"vi":"14 cm","en":"14 cm","loi":{"vi":"Cách này chia đều 84 cho 6 cạnh, tức coi cạnh bên bằng cạnh đáy; thử kiểm tra tổng độ dài khi cạnh đáy là 12 cm.","en":"This divides 84 equally by 6, assuming equal edges; check the total length when each base edge is 12 cm."}},
            {"vi":"12 cm","en":"12 cm","loi":{"vi":"Đáy hình chóp tam giác chỉ có 3 cạnh; thử tính tổng độ dài cả 6 cạnh nếu cạnh bên cũng bằng 12 cm.","en":"The triangular base has 3 edges; check the total of all 6 edges if lateral edges were also 12 cm."}}],
          {"vi":"Ba cạnh đáy dài tổng cộng 3 · 12 = 36 cm. Ba cạnh bên còn lại dài 84 − 36 = 48 cm, nên mỗi cạnh bên dài 48 : 3 = 16 cm.","en":"The 3 base edges use 3 · 12 = 36 cm, leaving 84 − 36 = 48 cm for the 3 lateral edges, so each is 48 : 3 = 16 cm."}),
        q("m8-tp-net-tt4", "m8-triangular-pyramid", 3,
          {"vi":"Bảng ghi độ dài cạnh đáy và cạnh bên của bốn mẫu hình chóp tam giác đều. Mẫu nào có độ dài trung đoạn bằng đúng 15 cm?","en":"The table lists the base edge and lateral edge of four regular triangular pyramid models. Which model has a slant height of exactly 15 cm?"},
          {"vi":"Mẫu 1","en":"Model 1"},
          [{"vi":"Mẫu 2","en":"Model 2","loi":{"vi":"Trong mặt bên tam giác cân, cạnh bên luôn dài hơn trung đoạn; nếu cạnh bên đã là 15 cm thì trung đoạn có bằng 15 cm được không?","en":"In each isosceles lateral face, the lateral edge is longer than the slant height; can the slant height equal 15 cm if the lateral edge is 15 cm?"}},
            {"vi":"Mẫu 3","en":"Model 3","loi":{"vi":"Thử dùng hệ thức d² = b² − (a/2)² cho mẫu này xem trung đoạn nhỏ hơn hay bằng 15 cm.","en":"Apply d² = b² − (a/2)² to this model to see whether its slant height is below or equal to 15 cm."}},
            {"vi":"Mẫu 4","en":"Model 4","loi":{"vi":"Với cạnh đáy 18 cm và cạnh bên 15 cm, thử tính bình phương trung đoạn từ nửa cạnh đáy và cạnh bên.","en":"With base 18 cm and lateral edge 15 cm, calculate slant height squared from half the base and the lateral edge."}}],
          {"vi":"Trung đoạn d thoả d² = b² − (a/2)². Với Mẫu 1, nửa cạnh đáy là 8 cm và b = 17 cm, nên d² = 17² − 8² = 289 − 64 = 225 = 15², suy ra d = 15 cm.","en":"Using d² = b² − (a/2)², Model 1 gives d² = 17² − 8² = 289 − 64 = 225, so d = 15 cm. The other three models have lateral edge 15 cm, so their slant height is under 15 cm."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Model"},{"vi":"Cạnh đáy","en":"Base"},{"vi":"Cạnh bên","en":"Lateral"}],"hang":[[{"vi":"Mẫu 1","en":"Model 1"},"16 cm","17 cm"],[{"vi":"Mẫu 2","en":"Model 2"},"16 cm","15 cm"],[{"vi":"Mẫu 3","en":"Model 3"},"12 cm","15 cm"],[{"vi":"Mẫu 4","en":"Model 4"},"18 cm","15 cm"]],"alt":{"vi":"Bảng bốn mẫu hình chóp tam giác đều: Mẫu 1 (đáy 16 cm, cạnh bên 17 cm), Mẫu 2 (16 cm, 15 cm), Mẫu 3 (12 cm, 15 cm), Mẫu 4 (18 cm, 15 cm).","en":"Table of four models: Model 1 (base 16 cm, lateral 17 cm), Model 2 (16 cm, 15 cm), Model 3 (12 cm, 15 cm), Model 4 (18 cm, 15 cm)."}}),
        q("m8-tp-measure-tt3", "m8-triangular-pyramid", 0,
          {"vi":"Một hộp quà hình chóp tam giác đều có thể tích 180 cm³ và chiều cao 15 cm. Diện tích mặt đáy của hộp quà là bao nhiêu xăng-ti-mét vuông?","en":"A regular triangular pyramid gift box has volume 180 cm³ and height 15 cm. What is the area of its triangular base in square centimetres?"},
          {"vi":"36 cm²","en":"36 cm²"},
          [{"vi":"12 cm²","en":"12 cm²","loi":{"vi":"Cách này tính như lăng trụ mà thiếu hệ số 1/3; thử tính thể tích hình chóp với diện tích đáy 12 cm² và chiều cao 15 cm.","en":"This omits the 1/3 factor for pyramids; test base area 12 cm² and height 15 cm in the pyramid volume formula."}},
            {"vi":"4 cm²","en":"4 cm²","loi":{"vi":"Muốn tìm diện tích đáy từ thể tích hình chóp cần nhân thể tích với 3 rồi chia chiều cao; thử thay 4 cm² lại vào công thức V.","en":"To find base area from pyramid volume, multiply volume by 3 before dividing by height; test 4 cm² in V."}},
            {"vi":"18 cm²","en":"18 cm²","loi":{"vi":"Thử thay diện tích đáy 18 cm² và chiều cao 15 cm vào công thức V = (1/3) · S · h để so với 180 cm³.","en":"Plug base area 18 cm² and height 15 cm into V = (1/3) · S · h to compare with 180 cm³."}}],
          {"vi":"Từ V = (1/3) · S · h, ta có (1/3) · S · 15 = 180, tức 5 · S = 180, suy ra S = 180 : 5 = 36 cm².","en":"From (1/3) · S · 15 = 180, we get 5 · S = 180, so S = 36 cm²."}),
        q("m8-tp-measure-tt4", "m8-triangular-pyramid", 2,
          {"vi":"Một chụp đèn không đáy hình chóp tam giác đều có cạnh đáy 8 cm và trung đoạn 11 cm. Lan tính diện tích giấy cần dùng (bỏ qua mép dán) theo ba bước bên dưới. Lan sai ở bước nào?","en":"An open-base regular triangular pyramid lampshade has base edge 8 cm and slant height 11 cm. Lan calculates the paper area needed (excluding seams) in three steps below. Which step is wrong?"},
          {"vi":"Không sai bước nào","en":"No step is wrong"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Đáy là tam giác đều cạnh 8 cm có mấy cạnh và tổng độ dài ba cạnh bằng bao nhiêu?","en":"An equilateral triangle of side 8 cm has how many sides, and what is their sum?"}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Trong công thức diện tích xung quanh Sxq = p · d, p là chu vi hay nửa chu vi đáy?","en":"In the lateral area formula S = p · d, is p the perimeter or the semi-perimeter?"}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử tính diện tích một mặt bên tam giác có đáy 8 cm, cao 11 cm rồi nhân 3 để so sánh với kết quả của Lan.","en":"Calculate the area of one triangular face (base 8 cm, height 11 cm), multiply by 3, and compare with Lan's result."}}],
          {"vi":"Cả ba bước đều đúng: chu vi đáy tam giác đều là 3 · 8 = 24 cm, nửa chu vi p = 12 cm, và diện tích xung quanh (chụp đèn không đáy) là 12 · 11 = 132 cm².","en":"All three steps are correct: base perimeter is 24 cm, semi-perimeter p = 12 cm, and lateral area (open base) is 12 · 11 = 132 cm²."},
          {"loai":"day","o":[{"vi":"Chu vi đáy = 24 cm","en":"Base perimeter = 24 cm"},{"vi":"Nửa chu vi: p = 12 cm","en":"Semi-perimeter: p = 12 cm"},{"vi":"Sxq = 12·11 = 132 cm²","en":"Area = 12·11 = 132 cm²"}],"alt":{"vi":"Ba bước tính diện tích giấy: chu vi đáy bằng 24 cm; nửa chu vi p bằng 12 cm; diện tích xung quanh bằng 12 · 11 = 132 cm².","en":"Three steps: base perimeter = 24 cm; semi-perimeter p = 12 cm; lateral area = 12 · 11 = 132 cm²."}})
      ]
    },
    {
      id: "toan8-hb-so-lieu", title: {"vi":"Toán 8 · Hai bước: xác suất, biểu đồ, lãi kép","en":"Maths 8 · Two steps: probability, charts, compound interest"}, goal: GOAL,
      levels: [
        lv("m8-pr-classic", "Tính xác suất khi các kết quả đồng khả năng", "Probability with equally likely outcomes"),
        lv("m8-pr-experiment", "Tính và dùng xác suất thực nghiệm", "Finding and using experimental probability"),
        lv("m8-dc-collect", "Phân loại dữ liệu và chọn mẫu", "Classifying data and choosing samples"),
        lv("m8-dc-chart", "Đọc và phân tích biểu đồ", "Reading and analysing charts"),
        lv("m8-cc-read", "Đọc biểu đồ có hai trục và đổi thang", "Reading charts with two axes and different scales"),
        lv("m8-cc-decide", "Dùng số liệu khí hậu để so sánh và quyết định", "Using climate data to compare and decide"),
        lv("m8-ci-formula", "Lập phép tính lãi kép theo kì hạn", "Setting up compound interest for each term"),
        lv("m8-ci-growth", "Dùng phép tăng, giảm đều theo phần trăm", "Using steady percentage growth and decay")
      ],
      questions: [
        q("m8-pr-classic-tt3", "m8-probability", 2,
          {"vi":"Một hộp có 24 thẻ rút thăm cùng cỡ, gồm thẻ màu xanh và thẻ màu cam. Biết xác suất rút ngẫu nhiên được thẻ cam là 3/8. Trong hộp có bao nhiêu thẻ màu xanh?","en":"A box holds 24 raffle cards of the same size, some green and some orange. The probability of drawing an orange card at random is 3/8. How many green cards are in the box?"},
          {"vi":"15 thẻ","en":"15 cards"},
          [{"vi":"9 thẻ","en":"9 cards","loi":{"vi":"Số này là số thẻ màu cam; hãy đọc lại đề xem câu hỏi yêu cầu tìm số thẻ màu nào.","en":"This is the count of orange cards; reread the question to check which colour is asked for."}},
            {"vi":"21 thẻ","en":"21 cards","loi":{"vi":"Cách này trừ trực tiếp tử số 3 khỏi 24 mà chưa đổi 3/8 ra số thẻ cam trên tổng 24 thẻ.","en":"This subtracts the numerator 3 from 24 instead of finding 3/8 of the 24 cards first."}},
            {"vi":"16 thẻ","en":"16 cards","loi":{"vi":"Thử tính số thẻ cam còn lại khi có 16 thẻ xanh rồi chia cho 24 xem tỉ số có bằng 3/8 không.","en":"Find how many orange cards would remain if 16 were green, then divide by 24 to check against 3/8."}}],
          {"vi":"Số thẻ cam là 24 · (3/8) = 9 thẻ. Số thẻ xanh trong hộp là 24 − 9 = 15 thẻ.","en":"There are 24 · (3/8) = 9 orange cards, leaving 24 − 9 = 15 green cards."}),
        q("m8-pr-classic-tt4", "m8-probability", 0,
          {"vi":"Bốn túi đựng các viên bi giống hệt nhau về kích thước như bảng. Túi nào vừa có tổng không quá 12 viên bi vừa có xác suất rút ngẫu nhiên một viên bi đỏ lớn hơn 1/2?","en":"Four bags hold identical marbles as shown. Which bag has at most 12 marbles in total and a probability greater than 1/2 of drawing a red marble?"},
          {"vi":"Túi 1","en":"Bag 1"},
          [{"vi":"Túi 2","en":"Bag 2","loi":{"vi":"Thử tính tỉ số bi đỏ trên tổng số bi ở túi này xem có lớn hơn hẳn 1/2 hay chỉ bằng 1/2.","en":"Compute the red fraction for this bag to check whether it is strictly greater than 1/2."}},
            {"vi":"Túi 3","en":"Bag 3","loi":{"vi":"Túi này có nhiều bi đỏ hơn bi trắng, nhưng thử cộng tổng số bi trong túi xem có vượt quá 12 viên không.","en":"This bag has more red than white marbles, but add the total marbles to check against 12."}},
            {"vi":"Túi 4","en":"Bag 4","loi":{"vi":"So sánh số bi đỏ và số bi trắng ở túi này để xem xác suất rút bi đỏ lớn hơn hay nhỏ hơn 1/2.","en":"Compare red and white counts in this bag to see whether the red probability exceeds 1/2."}}],
          {"vi":"Túi 1 có tổng 7 + 5 = 12 viên (không quá 12) và xác suất rút bi đỏ là 7/12 (lớn hơn 1/2). Túi 2 có xác suất đúng 1/2, Túi 3 có 14 viên, Túi 4 có 4/11 nhỏ hơn 1/2.","en":"Bag 1 has 12 marbles in total and P(red) = 7/12 (above 1/2). Bag 2 gives exactly 1/2, Bag 3 has 14 marbles, and Bag 4 gives 4/11 (below 1/2)."},
          {"loai":"bang","cot":[{"vi":"Túi","en":"Bag"},{"vi":"Bi đỏ","en":"Red"},{"vi":"Bi trắng","en":"White"}],"hang":[[{"vi":"Túi 1","en":"Bag 1"},"7","5"],[{"vi":"Túi 2","en":"Bag 2"},"5","5"],[{"vi":"Túi 3","en":"Bag 3"},"8","6"],[{"vi":"Túi 4","en":"Bag 4"},"4","7"]],"alt":{"vi":"Bảng số bi đỏ và trắng của bốn túi: Túi 1 (7 đỏ, 5 trắng), Túi 2 (5 đỏ, 5 trắng), Túi 3 (8 đỏ, 6 trắng), Túi 4 (4 đỏ, 7 trắng).","en":"Table of red and white marbles: Bag 1 (7, 5), Bag 2 (5, 5), Bag 3 (8, 6), Bag 4 (4, 7)."}}),
        q("m8-pr-experiment-tt3", "m8-probability", 3,
          {"vi":"Ở hội chợ trường, vòng quay may mắn dừng ở ô ngôi sao 27 lần, cho xác suất thực nghiệm bằng 0,15. Vòng quay đã được quay tổng cộng bao nhiêu lượt?","en":"At a school fair, a prize wheel landed on the star section 27 times, giving an experimental probability of 0.15. How many times was the wheel spun in total?"},
          {"vi":"180 lượt","en":"180 spins"},
          [{"vi":"153 lượt","en":"153 spins","loi":{"vi":"153 lượt là số lượt không trúng ô ngôi sao; thử chia 27 cho 153 xem có ra đúng 0,15 không.","en":"153 is the number of non-star spins; divide 27 by 153 to check if it equals 0.15."}},
            {"vi":"18 lượt","en":"18 spins","loi":{"vi":"Tổng số lượt quay không thể nhỏ hơn 27 lượt đã trúng; thử kiểm tra lại vị trí dấu phẩy khi chia cho 0,15.","en":"Total spins cannot be smaller than the 27 hits; recheck the decimal place when dividing by 0.15."}},
            {"vi":"405 lượt","en":"405 spins","loi":{"vi":"Thử lấy 27 chia cho 405 rồi so sánh tỉ số đó với xác suất thực nghiệm 0,15.","en":"Divide 27 by 405 and compare the ratio with the experimental probability 0.15."}}],
          {"vi":"Gọi n là tổng số lượt quay: 27 : n = 0,15, suy ra n = 27 : 0,15 = 180 lượt.","en":"Let n be total spins: 27 : n = 0.15 gives n = 27 : 0.15 = 180 spins."}),
        q("m8-pr-experiment-tt4", "m8-probability", 1,
          {"vi":"Giả sử một trạm thời tiết ghi nhận 12 ngày mưa trong 40 ngày theo dõi gần đây (xác suất thực nghiệm 0,3). Hùng nói: trong 10 ngày trại hè tới chắc chắn sẽ có đúng 3 ngày mưa. Hùng nói đúng hay sai?","en":"Suppose a weather station recorded 12 rainy days in 40 recent days (experimental probability 0.3). Hung says there will definitely be exactly 3 rainy days in the next 10 days of camp. Is Hung right or wrong?"},
          {"vi":"Sai, vì xác suất thực nghiệm chỉ giúp ước lượng chứ không chắc chắn","en":"Wrong, because experimental probability only estimates rather than guarantees"},
          [{"vi":"Đúng, vì 10 · 0,3 bằng đúng 3 ngày mưa trong đợt trại","en":"Right, because 10 · 0.3 equals exactly 3 rainy days","loi":{"vi":"Phép nhân 10 · 0,3 cho con số dự báo khoảng mấy ngày, nhưng thời tiết có bắt buộc xảy ra đúng con số đó không?","en":"10 · 0.3 gives an estimated count, but does weather have to match that exact number?"}},
            {"vi":"Sai, vì trong 10 ngày tới chắc chắn mưa nhiều hơn 3 ngày","en":"Wrong, because there will surely be more than 3 rainy days","loi":{"vi":"Số liệu 40 ngày trước có cho biết chắc điều này không?","en":"Do the last 40 days of data make this certain?"}},
            {"vi":"Sai, vì 40 ngày là quá ít nên không thể dùng để ước lượng gì cả","en":"Wrong, because 40 days is too few to make any estimate at all","loi":{"vi":"Thử nghĩ xem số liệu của 40 ngày có cho ta một con số gần đúng nào không.","en":"Could 40 days of data still give an approximate number?"}}],
          {"vi":"Từ xác suất thực nghiệm 12 : 40 = 0,3, ta chỉ ước lượng trong 10 ngày có khoảng 3 ngày mưa chứ không thể khẳng định chắc chắn đúng 3 ngày. Hùng nói sai.","en":"An experimental probability of 0.3 only estimates about 3 rainy days out of 10; it does not guarantee an exact count, so Hung is wrong."}),
        q("m8-dc-collect-tt3", "m8-data-charts", 1,
          {"vi":"Một trường THCS có 800 học sinh, trong đó khối 8 có 240 em. Trường chọn mẫu 60 em sao cho tỉ lệ mỗi khối trong mẫu giống như trong toàn trường. Cần chọn bao nhiêu em khối 8?","en":"A lower secondary school has 800 pupils, 240 of them in Grade 8. The school picks a sample of 60 so that each grade has the same share as in the whole school. How many Grade 8 pupils are needed?"},
          {"vi":"18 em","en":"18 pupils"},
          [{"vi":"15 em","en":"15 pupils","loi":{"vi":"Cách này chia đều 60 em cho bốn khối. Thử tính tỉ lệ khối 8 trong mẫu rồi so với toàn trường.","en":"This splits 60 equally among four grades. Compare the Grade 8 share in the sample with the whole school."}},
            {"vi":"24 em","en":"24 pupils","loi":{"vi":"Cách này lấy 10% của khối 8. Thử xem mẫu 60 em bằng mấy phần trăm toàn trường.","en":"This takes 10% of Grade 8. What percentage of the school is a sample of 60?"}},
            {"vi":"30 em","en":"30 pupils","loi":{"vi":"Thử xem khối 8 có chiếm một nửa toàn trường không.","en":"Does Grade 8 make up half of the school?"}}],
          {"vi":"Khối 8 chiếm 240 : 800 = 30% toàn trường. Trong mẫu 60 em cần 30% · 60 = 18 em khối 8.","en":"Grade 8 makes up 240 : 800 = 30% of the school. In a sample of 60, that is 30% · 60 = 18 pupils."}),
        q("m8-dc-collect-tt4", "m8-data-charts", 3,
          {"vi":"Trường có 500 học sinh muốn khảo sát thói quen đọc sách của toàn trường. Trong bảng bốn cách lấy mẫu sau, cách nào đảm bảo tính đại diện tốt nhất?","en":"A school of 500 pupils wants to survey reading habits across the whole school. Which sampling method in the table is the most representative?"},
          {"vi":"Cách 1","en":"Method 1"},
          [{"vi":"Cách 2","en":"Method 2","loi":{"vi":"Những bạn có mặt ở thư viện thường sẵn thích đọc sách nên mẫu có bị lệch so với toàn trường không?","en":"Pupils already in the library tend to enjoy reading—does that bias the sample?"}},
            {"vi":"Cách 3","en":"Method 3","loi":{"vi":"Dù hỏi tới 100 bạn nhưng chỉ ở một khối thì các khối 6, 7 và 9 có được đại diện không?","en":"Even with 100 pupils, sampling only one grade leaves out Grades 6, 7 and 9."}},
            {"vi":"Cách 4","en":"Method 4","loi":{"vi":"Thành viên câu lạc bộ Văn có thói quen đọc sách giống mặt bằng chung của toàn trường không?","en":"Do Literature club members reflect the reading habits of the entire school?"}}],
          {"vi":"Mẫu đại diện phải chọn ngẫu nhiên phủ đều mọi nhóm trong tổng thể. Cách 1 bốc thăm đều các lớp dù ít người hơn nhưng không bị thiên lệch như ba cách kia.","en":"A representative sample must draw randomly across all groups. Method 1 avoids the bias of the other three methods."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Method"},{"vi":"Nhóm hỏi","en":"Sample"}],"hang":[[{"vi":"Cách 1","en":"Method 1"},{"vi":"Bốc thăm 60 em","en":"60 by lottery"}],[{"vi":"Cách 2","en":"Method 2"},{"vi":"80 em thư viện","en":"80 in library"}],[{"vi":"Cách 3","en":"Method 3"},{"vi":"100 em khối 8","en":"100 in Grade 8"}],[{"vi":"Cách 4","en":"Method 4"},{"vi":"90 em CLB Văn","en":"90 in Lit club"}]],"alt":{"vi":"Bảng bốn cách lấy mẫu: Cách 1 bốc 60 em đều các lớp, Cách 2 hỏi 80 em ở thư viện, Cách 3 hỏi 100 em khối 8, Cách 4 hỏi 90 em câu lạc bộ Văn.","en":"Table of four methods: Method 1 60 random across all classes, Method 2 80 in library, Method 3 100 in Grade 8, Method 4 90 in Literature club."}}),
        q("m8-dc-chart-tt3", "m8-data-charts", 0,
          {"vi":"Biểu đồ hình quạt tròn ghi tỉ lệ phương tiện đi học của học sinh được khảo sát (số liệu giả sử). Biết có 63 bạn đi xe đạp, tổng cộng có bao nhiêu học sinh đã tham gia khảo sát?","en":"Suppose the pie chart shows how surveyed pupils travel to school. Given that 63 pupils cycle, how many pupils were surveyed in total?"},
          {"vi":"180 học sinh","en":"180 pupils"},
          [{"vi":"117 học sinh","en":"117 pupils","loi":{"vi":"117 là số bạn đi các phương tiện khác không phải xe đạp; thử tính 35% của 117 xem có ra 63 không.","en":"117 is the count of non-cyclists; check whether 35% of 117 equals 63."}},
            {"vi":"98 học sinh","en":"98 pupils","loi":{"vi":"Không thể cộng trực tiếp 63 bạn với số phần trăm 35; thử tính 35% của 98 để kiểm tra.","en":"You cannot add 63 pupils to the percentage 35; check 35% of 98."}},
            {"vi":"100 học sinh","en":"100 pupils","loi":{"vi":"Tổng phần trăm trên hình quạt luôn là 100%, nhưng tổng số người có thể khác 100; thử tính 35% của 100.","en":"Pie-chart percentages sum to 100%, not necessarily 100 pupils; check 35% of 100."}}],
          {"vi":"Nhóm đi xe đạp chiếm 35% ứng với 63 bạn, nên tổng số học sinh khảo sát là 63 : 0,35 = 180 học sinh.","en":"Cycling accounts for 35% (63 pupils), so the total surveyed is 63 : 0.35 = 180 pupils."},
          {"loai":"quat","phan":[{"so":35,"nhan":{"vi":"Xe đạp","en":"Cycling"}},{"so":25,"nhan":{"vi":"Đi bộ","en":"Walking"}},{"so":20,"nhan":{"vi":"Xe buýt","en":"Bus"}},{"so":20,"nhan":{"vi":"Xe nhà","en":"Family"}}],"alt":{"vi":"Biểu đồ hình quạt tròn: Xe đạp 35%, Đi bộ 25%, Xe buýt 20%, Xe nhà 20%.","en":"Pie chart: Cycling 35%, Walking 25%, Bus 20%, Family car/bike 20%."}}),
        q("m8-dc-chart-tt4", "m8-data-charts", 2,
          {"vi":"Giả sử một bản tin vẽ biểu đồ cột số sách bán ra với trục đứng bắt đầu từ mốc 80 cuốn: tháng 3 bán 84 cuốn, tháng 4 bán 92 cuốn nên cột tháng 4 cao gấp ba cột tháng 3. Phong nói tháng 4 bán gấp ba tháng 3. Phong nói đúng hay sai?","en":"Suppose a bar chart of book sales starts its vertical axis at 80 books: March sold 84 and April sold 92, making April's bar three times taller. Phong says April sold three times as many books. Is Phong right or wrong?"},
          {"vi":"Sai, vì trục đứng không bắt đầu từ 0 nên chiều cao cột gây hiểu nhầm","en":"Wrong, because the vertical axis does not start at 0, distorting bar height"},
          [{"vi":"Đúng, vì chiều cao cột trên biểu đồ luôn tỉ lệ với số liệu thật","en":"Right, because bar height on a chart is always proportional to the data","loi":{"vi":"Thử nhân số sách tháng 3 là 84 cuốn với 3 rồi so sánh trực tiếp với số sách tháng 4 là 92 cuốn.","en":"Multiply March's 84 books by 3 and compare directly with April's 92 books."}},
            {"vi":"Sai, vì tháng 4 chỉ bán gấp đôi tháng 3 theo hiệu số cuốn sách","en":"Wrong, because April sold only twice as many books as March","loi":{"vi":"Thử lấy 92 chia cho 84 xem tỉ số thật gần 1 hay gần 2.","en":"Divide 92 by 84 to see whether the true ratio is close to 1 or to 2."}},
            {"vi":"Đúng, vì phần chênh lệch so với mốc 80 tăng đúng gấp ba lần","en":"Right, because the amount above 80 tripled from March to April","loi":{"vi":"Thử hỏi: số sách bán được tính từ 0 hay chỉ tính phần trên mốc 80?","en":"Are book sales counted from 0, or only from the 80 mark?"}}],
          {"vi":"Vì trục đứng bị cắt từ 0 đến 80 nên cột chỉ thể hiện phần vượt trên 80 (4 và 12), làm cột tháng 4 cao gấp ba dù 92 chỉ nhiều hơn 84 đúng 8 cuốn. Phong nói sai.","en":"Truncating the axis at 80 shows only the excess (4 vs 12), making April's bar look three times taller even though 92 is only 8 more than 84. Phong is wrong."}),
        q("m8-cc-read-tt3", "m8-climate-charts", 2,
          {"vi":"Biểu đồ cột ghi lượng mưa năm tháng đầu năm tại một trạm đo (số liệu giả sử). Biết trung bình lượng mưa của cả sáu tháng đầu năm là 110 mm. Lượng mưa tháng 6 là bao nhiêu mi-li-mét?","en":"Suppose the bar chart shows rainfall for the first five months at a weather station. Given the average monthly rainfall for the first six months is 110 mm, what was June's rainfall?"},
          {"vi":"200 mm","en":"200 mm"},
          [{"vi":"90 mm","en":"90 mm","loi":{"vi":"Thử cộng năm tháng trong biểu đồ với 90 mm rồi chia cho 6 xem trung bình có bằng 110 mm không.","en":"Add the five months on the chart to 90 mm and divide by 6 to check whether the mean is 110 mm."}},
            {"vi":"110 mm","en":"110 mm","loi":{"vi":"110 mm là mức trung bình của cả 6 tháng; thử tính trung bình của 6 tháng nếu tháng 6 cũng là 110 mm.","en":"110 mm is the 6-month average; calculate the 6-month mean if June were also 110 mm."}},
            {"vi":"180 mm","en":"180 mm","loi":{"vi":"Thử cộng năm tháng đầu với 180 mm rồi chia 6 xem có đạt đúng trung bình 110 mm không.","en":"Add the first five months to 180 mm and divide by 6 to see if you reach 110 mm."}}],
          {"vi":"Tổng lượng mưa 6 tháng là 6 · 110 = 660 mm. Tổng 5 tháng đầu là 40 + 60 + 80 + 120 + 160 = 460 mm. Vậy tháng 6 mưa 660 − 460 = 200 mm.","en":"Total rainfall for 6 months is 6 · 110 = 660 mm. The first 5 months sum to 460 mm, so June has 660 − 460 = 200 mm."},
          {"loai":"cot","donVi":{"vi":"mm","en":"mm"},"vach":20,"cot":[{"so":40,"nhan":{"vi":"T1","en":"Jan"}},{"so":60,"nhan":{"vi":"T2","en":"Feb"}},{"so":80,"nhan":{"vi":"T3","en":"Mar"}},{"so":120,"nhan":{"vi":"T4","en":"Apr"}},{"so":160,"nhan":{"vi":"T5","en":"May"}}],"alt":{"vi":"Biểu đồ cột lượng mưa năm tháng: T1 là 40 mm, T2 là 60 mm, T3 là 80 mm, T4 là 120 mm, T5 là 160 mm.","en":"Bar chart of five-month rainfall: Jan 40 mm, Feb 60 mm, Mar 80 mm, Apr 120 mm, May 160 mm."}}),
        q("m8-cc-read-tt4", "m8-climate-charts", 0,
          {"vi":"Giả sử trên một biểu đồ khí hậu hai trục, đỉnh cột mưa tháng 7 (280 mm) nằm cao hơn điểm nhiệt độ tháng 7 (32 °C). Chi nói: vì cột nằm cao hơn nên lượng mưa tháng 7 lớn hơn nhiệt độ tháng 7. Chi nói đúng hay sai?","en":"Suppose on a dual-axis climate chart, July's rainfall bar (280 mm) sits higher than July's temperature dot (32 °C). Chi says rainfall is therefore greater than temperature in July. Is Chi right or wrong?"},
          {"vi":"Sai, vì mm và °C là hai đơn vị khác nhau không so được","en":"Wrong, because mm and °C are different units that cannot be compared"},
          [{"vi":"Đúng, vì số 280 lớn hơn số 32 trên cả hai trục số liệu","en":"Right, because 280 is a larger number than 32","loi":{"vi":"Hai số gắn với hai đơn vị khác nhau là mi-li-mét và độ C; ta có thể nói 280 mm lớn hơn 32 °C không?","en":"The two numbers carry different units (mm and °C); does it make sense to say 280 mm is greater than 32 °C?"}},
            {"vi":"Đúng, vì nét vẽ cao hơn trên biểu đồ luôn chỉ số lớn hơn","en":"Right, because a higher mark on the same chart always means a bigger value","loi":{"vi":"Nếu ta đổi thang trục mưa từ 0–400 mm thành 0–800 mm thì đỉnh cột sẽ thấp xuống dưới điểm nhiệt độ dù số liệu không đổi.","en":"Changing the rainfall axis scale from 0–400 mm to 0–800 mm drops the bar below the dot without changing the data."}},
            {"vi":"Sai, vì nhiệt độ tháng 7 mới lớn hơn lượng mưa tháng 7","en":"Wrong, because July's temperature is actually greater than its rainfall","loi":{"vi":"Ta không so sánh độ lớn giữa hai đại lượng khác hẳn đơn vị đo (mm và °C) theo cả hai chiều.","en":"You cannot compare the magnitude of two different units (mm and °C) in either direction."}}],
          {"vi":"Lượng mưa đo bằng mm, nhiệt độ đo bằng °C và đọc theo hai trục riêng nên không thể so sánh đại lượng nào lớn hơn. Chi nói sai.","en":"Rainfall (mm) and temperature (°C) use different units on separate axes and cannot be compared by magnitude or position. Chi is wrong."}),
        q("m8-cc-decide-tt3", "m8-climate-charts", 3,
          {"vi":"Biểu đồ ghi nhiệt độ trung bình năm tháng đầu năm ở một vùng trồng rau (số liệu giả sử). Một giống rau hợp với nhiệt độ từ 20 °C đến 28 °C. Có mấy tháng trong biểu đồ hợp với giống rau này?","en":"The graph shows average temperatures for the first five months in a vegetable-growing area (made-up data). One vegetable suits temperatures from 20 °C to 28 °C. How many months in the graph suit it?"},
          {"vi":"3 tháng","en":"3 months"},
          [{"vi":"1 tháng","en":"1 month","loi":{"vi":"Thử đọc lại chữ “từ … đến …”: hai mốc đó có được tính không?","en":"Read “from … to …” again. Do the two end values count?"}},
            {"vi":"2 tháng","en":"2 months","loi":{"vi":"Thử đánh dấu từng tháng trên biểu đồ xem có sót tháng nào không.","en":"Tick off the months one by one. Is any month missed?"}},
            {"vi":"4 tháng","en":"4 months","loi":{"vi":"Thử so nhiệt độ từng tháng với cả hai mốc, không chỉ một mốc.","en":"Compare each month with both limits, not just one."}}],
          {"vi":"Tháng 1 (16 °C) lạnh hơn 20 °C, tháng 5 (32 °C) nóng hơn 28 °C. Tháng 2, 3 và 4 có 20 °C, 24 °C và 28 °C nên đều hợp: 3 tháng.","en":"January (16 °C) is colder than 20 °C and May (32 °C) is hotter than 28 °C. February, March and April have 20 °C, 24 °C and 28 °C, so 3 months suit it."},
          {"loai":"gap","donVi":{"vi":"°C","en":"°C"},"vach":4,"diem":[{"so":16,"nhan":{"vi":"T1","en":"Jan"}},{"so":20,"nhan":{"vi":"T2","en":"Feb"}},{"so":24,"nhan":{"vi":"T3","en":"Mar"}},{"so":28,"nhan":{"vi":"T4","en":"Apr"}},{"so":32,"nhan":{"vi":"T5","en":"May"}}],"alt":{"vi":"Biểu đồ đoạn thẳng nhiệt độ: tháng 1 là 16 °C, tháng 2 là 20 °C, tháng 3 là 24 °C, tháng 4 là 28 °C, tháng 5 là 32 °C.","en":"Line graph of temperature: January 16 °C, February 20 °C, March 24 °C, April 28 °C, May 32 °C."}}),
        q("m8-cc-decide-tt4", "m8-climate-charts", 1,
          {"vi":"Bảng ghi lượng mưa và nhiệt độ trung bình bốn tháng ở một điểm du lịch (số liệu giả sử). Nhóm bạn muốn đi vào tháng có lượng mưa dưới 60 mm và nhiệt độ dưới 28 °C. Nên chọn tháng nào?","en":"Suppose the table lists average rainfall and temperature for four months at a destination. A group wants rainfall under 60 mm and temperature under 28 °C. Which month should they pick?"},
          {"vi":"Tháng 1","en":"January"},
          [{"vi":"Tháng 4","en":"April","loi":{"vi":"Tháng này ít mưa nhưng hãy đối chiếu nhiệt độ với điều kiện dưới 28 °C.","en":"Rainfall is low in this month, but check its temperature against the under-28 °C requirement."}},
            {"vi":"Tháng 8","en":"August","loi":{"vi":"Nhiệt độ tháng này đạt yêu cầu nhưng hãy kiểm tra lại lượng mưa so với mốc 60 mm.","en":"Temperature meets the rule in this month, but check rainfall against the 60 mm limit."}},
            {"vi":"Tháng 11","en":"November","loi":{"vi":"Tháng này mát nhưng hãy kiểm tra xem lượng mưa đã dưới 60 mm chưa.","en":"This month is cool enough, but check whether its rainfall is under 60 mm."}}],
          {"vi":"Tháng 1 có lượng mưa 35 mm (dưới 60 mm) và nhiệt độ 26 °C (dưới 28 °C), là tháng duy nhất đạt cả hai điều kiện.","en":"January has 35 mm of rain (under 60 mm) and 26 °C (under 28 °C), the only month meeting both conditions."},
          {"loai":"bang","cot":[{"vi":"Tháng","en":"Month"},{"vi":"Mưa (mm)","en":"Rain mm"},{"vi":"Nhiệt °C","en":"Temp °C"}],"hang":[[{"vi":"Tháng 1","en":"Jan"},"35","26"],[{"vi":"Tháng 4","en":"Apr"},"45","31"],[{"vi":"Tháng 8","en":"Aug"},"190","27"],[{"vi":"Tháng 11","en":"Nov"},"70","25"]],"alt":{"vi":"Bảng khí hậu bốn tháng: Tháng 1 (35 mm, 26 °C), Tháng 4 (45 mm, 31 °C), Tháng 8 (190 mm, 27 °C), Tháng 11 (70 mm, 25 °C).","en":"Table of four months: Jan (35 mm, 26 °C), Apr (45 mm, 31 °C), Aug (190 mm, 27 °C), Nov (70 mm, 25 °C)."}}),
        q("m8-ci-formula-tt3", "m8-compound-interest", 1,
          {"vi":"Giả sử một sổ tiết kiệm hưởng lãi kép 10% mỗi kì, lãi nhập vốn sau mỗi kì. Sau đúng 2 kì, tổng số tiền cả vốn lẫn lãi là 242 triệu đồng. Số tiền vốn gửi ban đầu là bao nhiêu?","en":"Suppose a savings account earns 10% compound interest per period. After 2 periods, the total amount is 242 million dong. What was the initial deposit?"},
          {"vi":"200 triệu đồng","en":"200 million dong"},
          [{"vi":"220 triệu đồng","en":"220 million dong","loi":{"vi":"Số này là tổng tiền ở cuối kì thứ nhất; thử tính lãi kép 2 kì với vốn 220 triệu xem có khớp 242 triệu không.","en":"This is the balance after the first period; compound 220 million over 2 periods to check against 242 million."}},
            {"vi":"193,6 triệu đồng","en":"193.6 million dong","loi":{"vi":"Giảm 20% từ 242 triệu không đảo ngược được phép tăng lãi kép 2 kì; thử nhân số này với 1,1² để kiểm tra.","en":"Taking 20% off 242 million does not reverse 2 periods of compounding; multiply this number by 1.1² to test."}},
            {"vi":"196,02 triệu đồng","en":"196.02 million dong","loi":{"vi":"Nhân với 0,9² không phải phép tính ngược của nhân với 1,1²; thử nhân số này với 1,1² để kiểm tra.","en":"Multiplying by 0.9² does not undo multiplying by 1.1²; multiply this number by 1.1² to check."}}],
          {"vi":"Gọi P là vốn ban đầu: P · 1,1² = 242, tức 1,21 · P = 242, suy ra P = 242 : 1,21 = 200 triệu đồng.","en":"Let P be the initial deposit: P · 1.1² = 242, so 1.21 · P = 242 and P = 200 million dong."}),
        q("m8-ci-formula-tt4", "m8-compound-interest", 3,
          {"vi":"Giả sử gửi 300 triệu đồng, lãi suất 6%/năm, kì hạn 6 tháng, lãi nhập vốn sau mỗi kì. Minh tính tổng tiền sau 1 năm theo ba bước bên dưới nhưng ra sai. Minh sai ở bước nào?","en":"Suppose 300 million dong is deposited at 6%/year compounded every 6 months. Minh calculates the total after 1 year in three steps below and gets the wrong answer. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử đếm xem trong 12 tháng có mấy khoảng thời gian dài 6 tháng.","en":"Count how many 6-month intervals fit into 12 months."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Với lãi suất năm 6% và 2 kì một năm, thử kiểm tra lại lãi suất của từng kì 6 tháng.","en":"With a 6% annual rate and 2 periods per year, recheck the rate for each 6-month period."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Thử tính riêng số tiền cuối kì 1 rồi lấy số đó tính tiếp lãi 3% cho kì 2 để so với kết quả cuối trong sơ đồ.","en":"Calculate the balance after Period 1, then apply 3% to that new balance for Period 2 and compare."}}],
          {"vi":"Hai bước đầu đúng, nhưng ở bước 3 Minh lại dùng công thức lãi đơn thay vì lãi kép 300 · 1,03² = 318,27 triệu đồng.","en":"The first two steps are right, but Step 3 uses simple interest instead of compound interest 300 · 1.03² = 318.27 million dong."},
          {"loai":"day","o":[{"vi":"1 năm có 2 kì hạn","en":"1 year has 2 periods"},{"vi":"Lãi 1 kì: 6%:2 = 3%","en":"Rate/period: 6%:2 = 3%"},{"vi":"300·(1 + 2·0,03) = 318","en":"300·(1 + 2·0.03) = 318"}],"alt":{"vi":"Ba bước tính lãi kép: 1 năm có 2 kì hạn; lãi mỗi kì 6% : 2 = 3%; tổng tiền 300 · (1 + 2 · 0,03) = 318.","en":"Three steps: 1 year has 2 periods; rate per period is 3%; total is 300 · (1 + 2 · 0.03) = 318."}}),
        q("m8-ci-growth-tt3", "m8-compound-interest", 0,
          {"vi":"Giả sử giá trị một chiếc xe máy giảm đều 10% mỗi năm so với năm trước. Sau đúng 2 năm sử dụng, chiếc xe còn giá trị 32,4 triệu đồng. Giá mua ban đầu của chiếc xe là bao nhiêu?","en":"Suppose a motorbike loses 10% of its value each year compared to the previous year. After 2 years, it is worth 32.4 million dong. What was its original price?"},
          {"vi":"40 triệu đồng","en":"40 million dong"},
          [{"vi":"36 triệu đồng","en":"36 million dong","loi":{"vi":"36 triệu là giá trị xe sau năm đầu tiên; thử giảm 10% hai lần liên tiếp từ 36 triệu để kiểm tra.","en":"36 million is the value after Year 1; reduce 36 million by 10% twice in a row to check."}},
            {"vi":"40,5 triệu đồng","en":"40.5 million dong","loi":{"vi":"Giảm 10% hai năm liên tiếp không cộng gộp thành giảm 20%; thử nhân 40,5 với 0,9² để kiểm tra.","en":"Two 10% drops do not add up to a 20% drop; multiply 40.5 by 0.9² to check."}},
            {"vi":"38,88 triệu đồng","en":"38.88 million dong","loi":{"vi":"Nhân với 1,2 không đảo ngược được hai lần nhân với 0,9; thử nhân số này với 0,9² để so với 32,4 triệu.","en":"Multiplying by 1.2 does not undo multiplying by 0.9 twice; test this price with 0.9²."}}],
          {"vi":"Mỗi năm xe còn 90% giá năm trước nên sau 2 năm còn P · 0,9² = 0,81 · P. Từ 0,81 · P = 32,4 suy ra P = 32,4 : 0,81 = 40 triệu đồng.","en":"Each year it keeps 90% of its value, so 0.9² · P = 0.81 · P = 32.4, giving P = 40 million dong."}),
        q("m8-ci-growth-tt4", "m8-compound-interest", 2,
          {"vi":"Giả sử dân số một thị trấn tăng đều 5% mỗi năm so với năm trước. Tú nói: sau đúng 2 năm, dân số thị trấn sẽ tăng thêm đúng 10% so với ban đầu. Tú nói đúng hay sai?","en":"Suppose a town's population grows by 5% each year over the previous year. Tu says after 2 years the population will have grown by exactly 10% from the start. Is Tu right or wrong?"},
          {"vi":"Sai, vì năm sau tăng 5% trên mức mới nên tăng 10,25%","en":"Wrong, because Year 2's 5% applies to the new total, giving 10.25%"},
          [{"vi":"Đúng, vì hai năm tăng liên tiếp nên cộng 5% + 5% thành 10%","en":"Right, because two years add 5% + 5% to make 10%","loi":{"vi":"Thử đặt dân số ban đầu là 10 000 người rồi tính từng năm tăng 5% để kiểm tra tổng phần trăm tăng.","en":"Start with 10 000 people and apply a 5% increase year by year to check the total percentage gain."}},
            {"vi":"Sai, vì sau 2 năm dân số chỉ tăng thêm 9,75% so với ban đầu","en":"Wrong, because after 2 years the population grows by only 9.75%","loi":{"vi":"Năm thứ hai tính 5% trên số dân đã lớn hơn năm đầu nên mức tăng tổng sẽ lớn hơn hay nhỏ hơn 10%?","en":"Year 2 takes 5% of a larger population than Year 1—is the total gain above or below 10%?"}},
            {"vi":"Sai, vì sau 2 năm dân số tăng thêm 25% do 5 · 5 = 25","en":"Wrong, because after 2 years it grows by 25% since 5 · 5 = 25","loi":{"vi":"Mỗi năm nhân số dân với 1,05 chứ không nhân phần trăm với nhau; thử tính 1,05 · 1,05.","en":"Each year multiplies the population by 1.05 rather than multiplying percentages; calculate 1.05 · 1.05."}}],
          {"vi":"Sau 2 năm dân số được nhân với 1,05² = 1,1025, tức bằng 110,25% ban đầu, tăng thêm 10,25% chứ không phải 10%. Tú nói sai.","en":"After 2 years the population multiplies by 1.05² = 1.1025, a 10.25% increase rather than 10%, so Tu is wrong."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan8: KL.toan8HaiBuoc3Drills };
})(typeof window === 'undefined' ? globalThis : window);

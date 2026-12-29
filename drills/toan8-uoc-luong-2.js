/* Bộ luyện Toán 8 ước lượng, thử lại và chọn cách làm, phần 2: 32 kĩ năng, mỗi kĩ năng 2 câu (tt7: kết quả này có hợp lí không; tt8: chọn cách làm đúng, chưa cần ra kết quả).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m8-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan8-uoc-luong.test.js.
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
    'tranh': function (h) {
      var s = '', y = 62, X = 168, icon = function (x, yy, half) { return half ? '<path d="M' + x + ' ' + (yy - 11) + ' A11 11 0 0 0 ' + x + ' ' + (yy + 11) + ' Z" fill="#4ade80" stroke="#166534" stroke-width="2" data-part="half"/>' : '<circle cx="' + x + '" cy="' + yy + '" r="11" fill="#4ade80" stroke="#166534" stroke-width="2" data-part="icon"/>'; };
      s += icon(30, 30).replace('data-part="icon"', 'data-part="key"') + sw(50, 37, { vi: '= ' + String(h.moiHinh).replace(/\B(?=(\d{3})+$)/g, ' ') + ' ' + two(h.vat).vi, en: '= ' + String(h.moiHinh).replace(/\B(?=(\d{3})+$)/g, ' ') + ' ' + two(h.vat).en }, 'start') + ln(12, 52, 388, 52, LINE, 1.5);
      h.hang.forEach(function (r) {
        var m = rows(r.nhan, 13), H = Math.max(40, m * 23 + 10), i;
        s += label(16, y + H / 2 + 7 - (m - 1) * 11.5, r.nhan, 13, 'start');
        for (i = 0; i < Math.floor(r.soHinh); i++) s += icon(X + 14 + i * 27, y + H / 2);
        if (r.soHinh % 1) s += icon(X + 14 + i * 27, y + H / 2, true);
        y += H; s += ln(12, y, 388, y, '#cbd5e1', 1.5);
      });
      return [y + 14, s];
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
  var GOAL = { vi: 'Con chưa cần tính hết. Hãy nghĩ xem kết quả có hợp lí không, hoặc cách làm nào đúng.', en: 'You need not work everything out. Decide if a result is reasonable, or which method is right.' };

  KL.toan8UocLuong2Drills = [
    {
      id: "toan8-ul-tu-giac-hinh-binh-hanh", title: {"vi":"Toán 8 · Ước lượng, thử lại: tứ giác và hình bình hành","en":"Maths 8 · Estimate and check: quadrilaterals and parallelograms"}, goal: GOAL,
      levels: [
        lv("m8-qu-angles", "Dùng tổng các góc của tứ giác", "Using the angle sum of a quadrilateral"),
        lv("m8-qu-isotrap", "Dùng tính chất hình thang cân", "Using properties of an isosceles trapezoid"),
        lv("m8-pa-props", "Dùng tính chất hình bình hành", "Using properties of a parallelogram"),
        lv("m8-pa-signs", "Nhận biết hình bình hành", "Recognising a parallelogram")
      ],
      questions: [
        q("m8-qu-angles-tt7", "m8-quadrilaterals", 1,
          {"vi":"Bảng ghi số đo ba góc. Linh nói: “Đây không thể là ba góc của một tứ giác lồi.” Linh nói đúng hay sai?","en":"The table gives three angles. Linh says, “These cannot be three angles of a convex quadrilateral.” Is Linh right or wrong?"},
          {"vi":"Đúng, vì góc còn lại sẽ lớn hơn 180°","en":"Right, because the fourth angle would be more than 180°"},
          [{"vi":"Đúng, vì tứ giác lồi không thể có ba góc nhọn","en":"Right, because a convex quadrilateral cannot have three acute angles","loi":{"vi":"Nếu ba góc đều bằng 80° thì góc thứ tư bằng bao nhiêu?","en":"If three angles are 80° each, what is the fourth?"}},
            {"vi":"Sai, vì ba góc này cộng lại chưa tới 360°","en":"Wrong, because these three angles add up to less than 360°","loi":{"vi":"Còn thiếu bao nhiêu độ nữa mới đủ 360°?","en":"How many more degrees are needed to make 360°?"}},
            {"vi":"Sai, vì góc nào cũng nhỏ hơn 180° là được","en":"Wrong, because it is enough that each one is under 180°","loi":{"vi":"Tứ giác có mấy góc? Con mới xem được mấy góc?","en":"How many angles does a quadrilateral have? How many have you checked?"}}],
          {"vi":"Ba góc cộng lại bằng 50° + 60° + 65° = 175°, nên góc thứ tư phải là 360° − 175° = 185°. Góc của tứ giác lồi luôn nhỏ hơn 180°.","en":"The three angles add up to 50° + 60° + 65° = 175°, so the fourth would be 360° − 175° = 185°. Angles of a convex quadrilateral are always under 180°."},
          {"loai":"bang","cot":[{"vi":"Góc","en":"Angle"},{"vi":"Số đo","en":"Measure"}],"hang":[[{"vi":"Góc 1","en":"Angle 1"},{"vi":"50°","en":"50°"}],[{"vi":"Góc 2","en":"Angle 2"},{"vi":"60°","en":"60°"}],[{"vi":"Góc 3","en":"Angle 3"},{"vi":"65°","en":"65°"}]],"alt":{"vi":"Bảng ba góc: 50°, 60° và 65°.","en":"Table of three angles: 50°, 60° and 65°."}}),
        q("m8-qu-angles-tt8", "m8-quadrilaterals", 3,
          {"vi":"Muốn giải thích vì sao tổng bốn góc của mọi tứ giác lồi ABCD luôn bằng 360°, bước mở đầu nào chuẩn nhất?","en":"To explain why the four angles of any convex quadrilateral ABCD always sum to 360°, which opening step is best?"},
          {"vi":"Kẻ một đường chéo để chia tứ giác thành hai tam giác","en":"Draw one diagonal to split the quadrilateral into two triangles"},
          [{"vi":"Kẻ cả hai đường chéo tạo bốn tam giác rồi lấy 4 · 180°","en":"Draw both diagonals to make four triangles and compute 4 · 180°","loi":{"vi":"Nếu cộng bốn tam giác quanh giao điểm O thì có cộng thừa vòng tròn 360° ở giữa không?","en":"Adding four triangles around the centre O includes an extra 360° at O, doesn’t it?"}},
            {"vi":"Chỉ cần lấy ví dụ hình vuông có bốn góc 90° nhân lên","en":"Just cite a square with four 90° angles multiplied together","loi":{"vi":"Một ví dụ riêng là hình vuông có chứng minh được cho mọi tứ giác lồi bất kì không?","en":"Does one special example like a square prove the rule for every convex quadrilateral?"}},
            {"vi":"Đo bằng thước đo góc trên một hình vẽ bất kì rồi kết luận","en":"Measure one drawn quadrilateral with a protractor and conclude","loi":{"vi":"Đo trên một hình cụ thể có thay cho lập luận đúng với mọi tứ giác không?","en":"Does measuring a single drawing prove the property for all quadrilaterals?"}}],
          {"vi":"Một đường chéo chia tứ giác lồi thành hai tam giác không chồng nhau, tổng góc mỗi tam giác là 180°, nên tổng bốn góc là 180° + 180° = 360°.","en":"One diagonal splits a convex quadrilateral into two non-overlapping triangles, each summing to 180°, giving 180° + 180° = 360°."}),
        q("m8-qu-isotrap-tt7", "m8-quadrilaterals", 0,
          {"vi":"Một hình thang ABCD (AB song song CD) có độ dài hai đường chéo như bảng. Khoa nói: “Chắc chắn ABCD là hình thang cân.” Khoa nói đúng hay sai?","en":"A trapezium ABCD (AB parallel to CD) has the diagonal lengths in the table. Khoa says: “ABCD is definitely an isosceles trapezium.” Is Khoa right or wrong?"},
          {"vi":"Đúng, vì hình thang có hai đường chéo bằng nhau là hình thang cân","en":"Right, because a trapezium with equal diagonals is an isosceles trapezium"},
          [{"vi":"Sai, vì hình bình hành xiên cũng có hai đường chéo bằng nhau","en":"Wrong, because a slanted parallelogram also has equal diagonals","loi":{"vi":"Trong hình bình hành không có góc vuông, hai đường chéo có bằng nhau không?","en":"In a non-rectangular parallelogram, are the two diagonals equal?"}},
            {"vi":"Sai, vì phải đo thêm hai góc kề đáy xem có bằng nhau","en":"Wrong, because you must also measure two base angles to be sure","loi":{"vi":"Khi hai đường chéo bằng nhau, hai góc kề đáy có thể khác nhau không?","en":"If the diagonals are equal, can the two base angles be different?"}},
            {"vi":"Sai, vì hình thang có hai đường chéo bằng nhau là hình chữ nhật","en":"Wrong, because a trapezium with equal diagonals must be a rectangle","loi":{"vi":"Hình thang cân có hai đáy dài khác nhau (6 cm và 10 cm) có hai đường chéo bằng nhau không?","en":"Can an isosceles trapezium with unequal bases (6 cm and 10 cm) have equal diagonals?"}}],
          {"vi":"Theo dấu hiệu nhận biết hình thang cân: hình thang có hai đường chéo bằng nhau là hình thang cân. Vì đã có AB // CD và AC = BD = 14 cm nên Khoa đúng.","en":"A trapezium with equal diagonals is always an isosceles trapezium. With AB // CD and AC = BD = 14 cm, Khoa is right."},
          {"loai":"bang","cot":[{"vi":"Yếu tố","en":"Element"},{"vi":"Thông tin","en":"Detail"}],"hang":[[{"vi":"Hai đáy","en":"Bases"},{"vi":"AB // CD","en":"AB // CD"}],["AC","14 cm"],["BD","14 cm"]],"alt":{"vi":"Bảng thông tin hình thang ABCD: AB song song CD, hai đường chéo AC = 14 cm và BD = 14 cm.","en":"Table for trapezium ABCD: AB parallel to CD, diagonals AC = 14 cm and BD = 14 cm."}}),
        q("m8-qu-isotrap-tt8", "m8-quadrilaterals", 2,
          {"vi":"Tứ giác PQRS đã biết PQ song song SR. Chỉ dùng thước đo góc, cần đo cặp góc nào để kiểm tra PQRS có phải hình thang cân không?","en":"Quadrilateral PQRS has PQ parallel to SR. Using only a protractor, which pair of angles checks if PQRS is an isosceles trapezium?"},
          {"vi":"Đo hai góc kề cùng một đáy như góc P và góc Q","en":"Measure two angles along the same base, such as angles P and Q"},
          [{"vi":"Đo hai góc kề một cạnh bên như góc P và góc S","en":"Measure two angles along one leg, such as angles P and S","loi":{"vi":"Trong mọi hình thang có PQ // SR, tổng góc P + góc S có luôn bằng 180° không?","en":"In every trapezium with PQ // SR, do angles P and S always add to 180°?"}},
            {"vi":"Đo hai góc đối P và R xem có bằng nhau không","en":"Measure opposite angles P and R to see if they are equal","loi":{"vi":"Nếu góc P = góc R (và không phải 90°) thì PQRS là hình bình hành hay hình thang cân?","en":"If opposite angles P and R are equal (and not 90°), is PQRS a parallelogram or an isosceles trapezium?"}},
            {"vi":"Chỉ cần đo riêng góc P xem có phải góc tù hay không","en":"Just measure angle P alone to check if it is obtuse","loi":{"vi":"Biết một mình góc P có cho biết góc Q bên kia có bằng góc P không?","en":"Does knowing angle P alone tell you whether angle Q matches it?"}}],
          {"vi":"Hình thang cân có hai góc kề một đáy bằng nhau (góc P = góc Q, hoặc góc S = góc R). Đo góc kề cạnh bên luôn bù nhau nên không phân biệt được.","en":"An isosceles trapezium has equal angles on the same base (P = Q or S = R). Angles on a leg always sum to 180° in any trapezium."}),
        q("m8-pa-props-tt7", "m8-parallelogram", 2,
          {"vi":"Bảng ghi số đo hai góc kề một cạnh của một hình bình hành do Huy đo được. Kết quả đo của Huy có hợp lí không?","en":"The table shows two adjacent angles of a parallelogram measured by Huy. Are Huy’s measurements reasonable?"},
          {"vi":"Không hợp lí, vì hai góc kề một cạnh phải cộng lại đúng 180°","en":"Not reasonable, because adjacent angles on one side must sum to 180°"},
          [{"vi":"Hợp lí, vì có một góc nhọn và một góc tù","en":"Reasonable, because having one acute and one obtuse angle looks right","loi":{"vi":"Cộng 68° với 122° ra 180° hay ra 190°?","en":"Do 68° and 122° add up to 180° or 190°?"}},
            {"vi":"Không hợp lí, vì hai góc kề cạnh AB phải bằng nhau mới đúng","en":"Not reasonable, because adjacent angles A and B must be equal","loi":{"vi":"Trong hình bình hành xiên, hai góc bằng nhau là hai góc đối hay hai góc kề?","en":"In a slanted parallelogram, are equal angles opposite or adjacent?"}},
            {"vi":"Hợp lí, miễn sao bốn góc cộng lại không vượt quá 360° là được","en":"Reasonable, as long as all four angles stay under 360°","loi":{"vi":"Nếu Â = Ĉ = 68° và B̂ = D̂ = 122° thì tổng bốn góc bằng mấy độ?","en":"If A = C = 68° and B = D = 122°, what do all four angles sum to?"}}],
          {"vi":"Trong hình bình hành, hai góc kề một cạnh là hai góc trong cùng phía nên bù nhau (tổng 180°). Ở đây 68° + 122° = 190° khác 180°, nên kết quả đo sai.","en":"Adjacent angles in a parallelogram are co-interior and sum to 180°. Here 68° + 122° = 190° ≠ 180°, so Huy’s measurements are wrong."},
          {"loai":"bang","cot":[{"vi":"Góc kề cạnh AB","en":"Angle on AB"},{"vi":"Số đo","en":"Measure"}],"hang":[["Â","68°"],["B̂","122°"]],"alt":{"vi":"Bảng hai góc kề cạnh AB của hình bình hành: góc A là 68°, góc B là 122°.","en":"Table of two adjacent angles on side AB: angle A is 68°, angle B is 122°."}}),
        q("m8-pa-props-tt8", "m8-parallelogram", 0,
          {"vi":"Cho hình bình hành MNPQ có hai đường chéo cắt nhau tại O, biết MO = 9 cm và NP = 11 cm. Muốn tìm độ dài đường chéo MP, ta chọn cách nào?","en":"Parallelogram MNPQ has diagonals crossing at O, with MO = 9 cm and NP = 11 cm. How do you find diagonal MP?"},
          {"vi":"Nhân đôi đoạn MO vì O là trung điểm của đường chéo MP","en":"Double MO because O is the midpoint of diagonal MP"},
          [{"vi":"Cộng hai đoạn MO và NP để được 9 + 11 = 20 cm","en":"Add MO and NP to get 9 + 11 = 20 cm","loi":{"vi":"Đoạn NP là cạnh bên của hình bình hành hay là phần còn lại của đường chéo MP?","en":"Is NP a side of the parallelogram or the other half of diagonal MP?"}},
            {"vi":"Dùng Pythagore tính √(9² + 11²) vì hai đường chéo luôn vuông góc","en":"Use Pythagoras √(9² + 11²) because diagonals are always perpendicular","loi":{"vi":"Trong một hình bình hành bất kì, hai đường chéo có bắt buộc vuông góc nhau không?","en":"Must the diagonals of every parallelogram be perpendicular?"}},
            {"vi":"Chưa tính được vì chưa biết độ dài đường chéo NQ","en":"Cannot find it without knowing the other diagonal NQ","loi":{"vi":"Tính chất giao điểm hai đường chéo hình bình hành cho biết MO và OP thế nào với nhau?","en":"What does the diagonal intersection property say about MO and OP?"}}],
          {"vi":"Hai đường chéo hình bình hành cắt nhau tại trung điểm mỗi đường nên O là trung điểm MP. Do đó MP = 2 · MO = 2 · 9 = 18 cm.","en":"Diagonals of a parallelogram bisect each other, so O is the midpoint of MP and MP = 2 · MO = 18 cm."}),
        q("m8-pa-signs-tt7", "m8-parallelogram", 3,
          {"vi":"Sơ đồ ghi cách lập luận để chứng minh tứ giác ABCD là hình bình hành. Lập luận trong sơ đồ có đứng vững không?","en":"The flowchart argues that quadrilateral ABCD is a parallelogram. Does this reasoning hold up?"},
          {"vi":"Không đứng vững, vì dữ kiện đó mới chỉ ra hình thang cân","en":"Does not hold, because those facts only prove an isosceles trapezium"},
          [{"vi":"Đứng vững, vì hình bình hành luôn có góc A bằng góc B","en":"Holds up, because a parallelogram always has angle A equal to angle B","loi":{"vi":"Nếu ABCD là hình thang cân có Â = B̂ = 120° và Ĉ = D̂ = 60°, nó có là hình bình hành không?","en":"If ABCD is an isosceles trapezium with A = B = 120° and C = D = 60°, is it a parallelogram?"}},
            {"vi":"Đứng vững, vì chỉ cần một cặp cạnh song song là đủ","en":"Holds up, because one pair of parallel sides AB // CD is enough","loi":{"vi":"Tứ giác có một cặp cạnh đối song song là hình thang hay đã là hình bình hành?","en":"Is a quadrilateral with one pair of parallel sides a trapezium or already a parallelogram?"}},
            {"vi":"Không đứng vững, vì phải đổi thành góc A bằng góc D mới đúng","en":"Does not hold, because it should say angle A equals angle D instead","loi":{"vi":"Nếu AB // CD và Â = D̂ (hai góc kề cạnh bên), liệu hai cạnh bên AD và BC có chắc song song không?","en":"If AB // CD and A = D (both 90°), does a right trapezium have to be a parallelogram?"}}],
          {"vi":"AB // CD và hai góc kề đáy Â = B̂ là dấu hiệu hình thang cân, chưa chắc là hình bình hành (ví dụ Â = B̂ = 120°, Ĉ = D̂ = 60°). Lập luận không đứng vững.","en":"AB // CD with equal base angles A = B only proves an isosceles trapezium (e.g. 120°, 120°, 60°, 60°), not a parallelogram."},
          {"loai":"day","o":[{"vi":"1. Có AB song song CD","en":"1. AB is parallel to CD"},{"vi":"2. Có góc A bằng góc B","en":"2. Angle A equals angle B"},{"vi":"3. Kết luận là hình bình hành","en":"3. Conclude parallelogram"}],"alt":{"vi":"Dãy 3 bước: có AB song song CD, có góc A bằng góc B, kết luận ABCD là hình bình hành.","en":"3-step flow: AB parallel to CD, angle A equals angle B, conclude ABCD is a parallelogram."}}),
        q("m8-pa-signs-tt8", "m8-parallelogram", 1,
          {"vi":"Một tứ giác lồi ABCD đã biết AB song song CD. Chỉ dùng thêm thước đo độ dài, cần kiểm tra điều gì để chắc chắn ABCD là hình bình hành?","en":"Convex quadrilateral ABCD has AB parallel to CD. Using only a ruler to measure lengths, what must you check to confirm it is a parallelogram?"},
          {"vi":"Đo đúng hai cạnh song song AB và CD xem có bằng nhau","en":"Measure the parallel sides AB and CD to check if they are equal"},
          [{"vi":"Đo hai cạnh bên AD và BC xem có bằng nhau hay không","en":"Measure the other two sides AD and BC to check if they are equal","loi":{"vi":"Hình thang cân cũng có AB // CD và AD = BC, nó có phải hình bình hành không?","en":"An isosceles trapezium also has AB // CD and AD = BC; is it a parallelogram?"}},
            {"vi":"Đo hai đường chéo AC và BD xem có bằng nhau hay không","en":"Measure diagonals AC and BD to check if they are equal","loi":{"vi":"Hình thang cân cũng có AC = BD; liệu hai đường chéo bằng nhau có chắc là hình bình hành không?","en":"An isosceles trapezium also has AC = BD; do equal diagonals guarantee a parallelogram?"}},
            {"vi":"Đo hai cạnh kề AB và BC xem có bằng nhau hay không","en":"Measure adjacent sides AB and BC to check if they are equal","loi":{"vi":"Nếu AB = BC = 5 cm nhưng đáy CD = 9 cm thì ABCD có phải hình bình hành không?","en":"If AB = BC = 5 cm while base CD = 9 cm, is ABCD a parallelogram?"}}],
          {"vi":"Theo dấu hiệu nhận biết: tứ giác có một cặp cạnh đối vừa song song vừa bằng nhau là hình bình hành. Phải kiểm tra đúng cặp song song AB = CD.","en":"A quadrilateral with one pair of opposite sides both parallel and equal is a parallelogram, so check AB = CD specifically."})
      ]
    },
    {
      id: "toan8-ul-chu-nhat-thoi-vuong-trung-tuyen", title: {"vi":"Toán 8 · Ước lượng, thử lại: hình chữ nhật, hình thoi, hình vuông và trung tuyến ứng với cạnh huyền","en":"Maths 8 · Estimate and check: rectangles, rhombuses, squares and the median to the hypotenuse"}, goal: GOAL,
      levels: [
        lv("m8-rr-rect", "Nhận biết và dùng hình chữ nhật", "Recognising and using rectangles"),
        lv("m8-rr-rhsq", "Nhận biết và dùng hình thoi, hình vuông", "Recognising and using rhombuses and squares"),
        lv("m8-hm-forward", "Dùng trung tuyến ứng với cạnh huyền để tính", "Using the median to the hypotenuse to calculate"),
        lv("m8-hm-converse", "Nhận ra góc vuông từ trung tuyến và dữ kiện còn thiếu", "Spotting a right angle from the median, and missing facts")
      ],
      questions: [
        q("m8-rr-rect-tt7", "m8-rect-rhombus-square", 1,
          {"vi":"Bảng ghi số đo hai đường chéo của một tứ giác lồi ABCD (chưa biết có phải hình bình hành). Mai nói: “Chắc chắn ABCD là hình chữ nhật.” Mai nói đúng hay sai?","en":"The table lists the diagonal lengths of a convex quadrilateral ABCD (not known to be a parallelogram). Mai says: “ABCD is definitely a rectangle.” Is Mai right or wrong?"},
          {"vi":"Sai, vì tứ giác có AC = BD có thể là hình thang cân","en":"Wrong, because a quadrilateral with AC = BD can be an isosceles trapezium"},
          [{"vi":"Đúng, vì chỉ duy nhất hình chữ nhật có hai đường chéo bằng nhau","en":"Right, because only rectangles have two equal diagonals","loi":{"vi":"Hình thang cân có hai đường chéo bằng nhau không?","en":"Does an isosceles trapezium also have two equal diagonals?"}},
            {"vi":"Đúng, vì hai đường chéo bằng nhau tự động cắt nhau tại trung điểm","en":"Right, because equal diagonals always bisect each other automatically","loi":{"vi":"Đặt chéo hai que dài 16 cm nhưng ghim lệch khỏi trung điểm thì bốn đầu có tạo hình chữ nhật không?","en":"If two 16 cm sticks cross off-centre, do their four tips form a rectangle?"}},
            {"vi":"Sai, vì tứ giác có hai đường chéo bằng nhau là hình vuông","en":"Wrong, because a quadrilateral with equal diagonals must be a square","loi":{"vi":"Hình chữ nhật 6 cm × 8 cm có hai đường chéo bằng 10 cm nhưng có phải hình vuông không?","en":"A 6 cm × 8 cm rectangle has two 10 cm diagonals; is it a square?"}}],
          {"vi":"Dấu hiệu AC = BD chỉ cho hình chữ nhật khi tứ giác đã là hình bình hành. Một tứ giác bất kì có AC = BD vẫn có thể là hình thang cân. Mai sai.","en":"Equal diagonals prove a rectangle only if the shape is already a parallelogram. Without that, it could be an isosceles trapezium. Mai is wrong."},
          {"loai":"bang","cot":[{"vi":"Yếu tố","en":"Element"},{"vi":"Thông tin","en":"Detail"}],"hang":[["AC","16 cm"],["BD","16 cm"],[{"vi":"Cạnh đối","en":"Opp. sides"},{"vi":"Chưa đo","en":"Unmeasured"}]],"alt":{"vi":"Bảng thông tin tứ giác ABCD: AC = 16 cm, BD = 16 cm, các cạnh đối chưa đo.","en":"Table for quadrilateral ABCD: AC = 16 cm, BD = 16 cm, opposite sides unmeasured."}}),
        q("m8-rr-rect-tt8", "m8-rect-rhombus-square", 3,
          {"vi":"Một khung tranh gỗ đã là hình bình hành (các cạnh đối bằng nhau). Chỉ có một sợi dây không giãn, làm sao kiểm tra nhanh khung đã vuông góc chưa?","en":"A wooden frame is already a parallelogram (opposite sides equal). With only a non-stretchy string, how can you quickly check if its corners are 90°?"},
          {"vi":"Căng dây đo hai đường chéo xem chúng có bằng nhau không","en":"Stretch the string across both diagonals to check if they match"},
          [{"vi":"Quấn dây đo chu vi khung tranh xem có là số chẵn không","en":"Wrap the string around the perimeter to check if it is even","loi":{"vi":"Khi đẩy xiên khung hình bình hành, chu vi của khung có thay đổi không?","en":"When you tilt a parallelogram frame, does its perimeter change at all?"}},
            {"vi":"Đo hai cạnh kề của khung tranh xem có bằng nhau không","en":"Compare two adjacent sides of the frame to see if they match","loi":{"vi":"Một khung hình chữ nhật 40 cm × 60 cm có cần hai cạnh kề bằng nhau để vuông góc không?","en":"Does a 40 cm × 60 cm rectangular frame need equal adjacent sides to have 90° corners?"}},
            {"vi":"Đo một đường chéo rồi so xem có lớn hơn cạnh dài không","en":"Measure one diagonal and check if it exceeds the longer side","loi":{"vi":"Khung hình bình hành bị xiên vẫn có một đường chéo rất dài hơn cạnh, nó có vuông góc không?","en":"A slanted parallelogram still has one diagonal longer than its sides; are its corners 90°?"}}],
          {"vi":"Khung đã là hình bình hành, nên chỉ cần hai đường chéo bằng nhau là chắc chắn trở thành hình chữ nhật (bốn góc đều 90°).","en":"Since the frame is already a parallelogram, equal diagonals guarantee it is a rectangle with four 90° angles."}),
        q("m8-rr-rhsq-tt7", "m8-rect-rhombus-square", 0,
          {"vi":"Một hình thoi EFGH có hai đường chéo ghi trong bảng. Phong nói: “Hình thoi EFGH chắc chắn là hình vuông.” Phong nói đúng hay sai?","en":"A rhombus EFGH has the diagonal lengths in the table. Phong says: “Rhombus EFGH is definitely a square.” Is Phong right or wrong?"},
          {"vi":"Đúng, vì hình thoi có hai đường chéo bằng nhau là hình vuông","en":"Right, because a rhombus with equal diagonals is always a square"},
          [{"vi":"Sai, vì mọi hình thoi vốn đều có hai đường chéo bằng nhau","en":"Wrong, because every rhombus naturally has two equal diagonals","loi":{"vi":"Khung diều hình thoi có hai đường chéo 20 cm và 48 cm có bằng nhau không?","en":"Are the diagonals (20 cm and 48 cm) of a rhombus kite frame equal?"}},
            {"vi":"Sai, vì cần biết thêm độ dài cạnh hình thoi mới kết luận được","en":"Wrong, because you also need the side length to conclude it is a square","loi":{"vi":"Hình thoi vốn là hình bình hành; thêm hai đường chéo bằng nhau thì nó thành hình gì nữa?","en":"A rhombus is already a parallelogram; adding equal diagonals also makes it what shape?"}},
            {"vi":"Sai, vì chỉ kết luận được EFGH là hình chữ nhật thôi","en":"Wrong, because it only proves EFGH is a rectangle, not a square","loi":{"vi":"Một hình vừa là hình chữ nhật vừa có bốn cạnh bằng nhau (hình thoi) là hình gì?","en":"What is a shape that is both a rectangle and a rhombus?"}}],
          {"vi":"Hình thoi có hai đường chéo bằng nhau vừa là hình thoi vừa là hình chữ nhật, nên chắc chắn là hình vuông (dấu hiệu nhận biết hình vuông). Phong nói đúng.","en":"A rhombus with equal diagonals is both a rhombus and a rectangle, hence a square. Phong is right."},
          {"loai":"bang","cot":[{"vi":"Yếu tố","en":"Element"},{"vi":"Thông tin","en":"Detail"}],"hang":[[{"vi":"Loại hình","en":"Shape"},{"vi":"Hình thoi","en":"Rhombus"}],["EG","22 cm"],["FH","22 cm"]],"alt":{"vi":"Bảng thông tin hình thoi EFGH có hai đường chéo EG = 22 cm và FH = 22 cm.","en":"Table for rhombus EFGH with diagonals EG = 22 cm and FH = 22 cm."}}),
        q("m8-rr-rhsq-tt8", "m8-rect-rhombus-square", 2,
          {"vi":"Đã có một hình chữ nhật ABCD. Để kiểm tra nhanh ABCD có phải hình vuông không bằng thước đo độ dài, chỉ cần so sánh cặp đoạn nào?","en":"Given a rectangle ABCD, to quickly test if it is a square using a ruler, which pair of segments should you compare?"},
          {"vi":"So sánh hai cạnh kề AB và BC xem có bằng nhau không","en":"Compare two adjacent sides AB and BC to see if they are equal"},
          [{"vi":"So sánh hai cạnh đối AB và CD xem có bằng nhau không","en":"Compare opposite sides AB and CD to see if they are equal","loi":{"vi":"Mọi hình chữ nhật (kể cả không vuông) có luôn có AB = CD không?","en":"Does every rectangle (even non-square ones) already have AB = CD?"}},
            {"vi":"So sánh hai đường chéo AC và BD xem có bằng nhau không","en":"Compare diagonals AC and BD to see if they are equal","loi":{"vi":"Hình chữ nhật 5 cm × 12 cm có hai đường chéo đều bằng 13 cm, nó có là hình vuông không?","en":"A 5 cm × 12 cm rectangle has both diagonals equal to 13 cm; is it a square?"}},
            {"vi":"So sánh cạnh AB với đường chéo AC xem có bằng nhau không","en":"Compare side AB with diagonal AC to see if they are equal","loi":{"vi":"Trong tam giác vuông ABC, cạnh huyền AC có bao giờ bằng cạnh góc vuông AB không?","en":"In right-angled triangle ABC, can hypotenuse AC ever equal leg AB?"}}],
          {"vi":"Hình chữ nhật đã có hai cặp cạnh đối bằng nhau và bốn góc vuông. Chỉ cần thêm hai cạnh kề AB = BC thì cả bốn cạnh bằng nhau, tức là hình vuông.","en":"A rectangle already has four right angles and equal opposite sides; adding equal adjacent sides AB = BC makes all four sides equal, so it is a square."}),
        q("m8-hm-forward-tt7", "m8-hypotenuse-median", 2,
          {"vi":"Tam giác PQR vuông tại P có M là trung điểm QR với số đo như bảng. Ngân nói: “PM = 19 cm và góc PMR = 64°.” Ngân nói đúng hay sai?","en":"Triangle PQR is right-angled at P with midpoint M of QR (see table). Ngan says: “PM = 19 cm and angle PMR = 64°.” Is Ngan right or wrong?"},
          {"vi":"Đúng, vì PM bằng nửa 38 cm và góc PMR gấp đôi 32°","en":"Right, because PM = 38 : 2 = 19 cm and angle PMR = 2 · 32°"},
          [{"vi":"Sai, vì góc PMR phải bằng đúng góc Q = 32°","en":"Wrong, because angle PMR must equal angle Q = 32°","loi":{"vi":"Góc PMR là góc ngoài tại đỉnh M của tam giác PMQ cân tại M, nên bằng mấy lần góc Q?","en":"Angle PMR is an exterior angle of isosceles triangle PMQ, so how does it relate to angle Q?"}},
            {"vi":"Sai, vì trung tuyến PM phải bằng 38 cm như cạnh huyền QR","en":"Wrong, because median PM must equal hypotenuse QR = 38 cm","loi":{"vi":"Trung tuyến ứng với cạnh huyền dài bằng hay bằng một nửa cạnh huyền?","en":"Is the median to the hypotenuse equal to or half of the hypotenuse?"}},
            {"vi":"Chưa tính được góc PMR vì chưa biết hai cạnh PQ, PR","en":"Cannot find angle PMR without knowing side lengths PQ and PR","loi":{"vi":"Biết MP = MQ và góc Q = 32° đã đủ tìm các góc của tam giác PMQ chưa?","en":"Do MP = MQ and angle Q = 32° already determine every angle of triangle PMQ?"}}],
          {"vi":"Vì tam giác PQR vuông tại P nên PM = MQ = QR : 2 = 19 cm. Tam giác PMQ cân tại M nên góc ngoài PMR = 2 · góc Q = 64°. Ngân nói đúng.","en":"Since angle P = 90°, PM = MQ = QR : 2 = 19 cm. Isosceles triangle PMQ gives exterior angle PMR = 2 · 32° = 64°, so Ngan is right."},
          {"loai":"bang","cot":[{"vi":"Yếu tố","en":"Element"},{"vi":"Số đo","en":"Measure"}],"hang":[[{"vi":"Cạnh huyền QR","en":"Hypotenuse QR"},"38 cm"],[{"vi":"Góc Q","en":"Angle Q"},"32°"]],"alt":{"vi":"Bảng số đo tam giác PQR vuông tại P: cạnh huyền QR = 38 cm và góc Q = 32°.","en":"Table for right-angled triangle PQR: hypotenuse QR = 38 cm and angle Q = 32°."}}),
        q("m8-hm-forward-tt8", "m8-hypotenuse-median", 0,
          {"vi":"Tam giác DEF vuông tại D có I là trung điểm cạnh EF, đã biết độ dài hai cạnh góc vuông DE và DF. Cách nào tính được trung tuyến DI?","en":"Triangle DEF is right-angled at D with midpoint I of EF, and legs DE and DF are known. How do you find median DI?"},
          {"vi":"Dùng định lí Pythagore tìm cạnh huyền EF rồi chia cho 2","en":"Use Pythagoras’ theorem to find hypotenuse EF, then divide by 2"},
          [{"vi":"Lấy trung bình cộng của hai cạnh góc vuông DE và DF","en":"Take the average of legs DE and DF","loi":{"vi":"Với tam giác vuông 6, 8, 10 thì trung tuyến ứng cạnh huyền là 5 hay (6 + 8) : 2 = 7?","en":"In a 6–8–10 right-angled triangle, is the hypotenuse median 5 or (6 + 8) : 2 = 7?"}},
            {"vi":"Dùng định lí Pythagore tìm cạnh huyền EF rồi nhân với 2","en":"Use Pythagoras’ theorem to find hypotenuse EF, then multiply by 2","loi":{"vi":"Trung tuyến DI nằm trong tam giác có thể dài gấp đôi cạnh huyền EF không?","en":"Can median DI inside the triangle be twice as long as hypotenuse EF?"}},
            {"vi":"Lấy tích DE · DF rồi chia cho cạnh huyền EF","en":"Multiply DE · DF and divide by hypotenuse EF","loi":{"vi":"Công thức (DE · DF) : EF tính đường cao hay đường trung tuyến ứng cạnh huyền?","en":"Does (DE · DF) : EF compute the altitude or the median to the hypotenuse?"}}],
          {"vi":"Trước hết dùng định lí Pythagore tính cạnh huyền EF = √(DE² + DF²), sau đó lấy EF chia 2 để ra trung tuyến DI ứng với cạnh huyền.","en":"First find hypotenuse EF = √(DE² + DF²) by Pythagoras, then divide EF by 2 to get median DI."}),
        q("m8-hm-converse-tt7", "m8-hypotenuse-median", 3,
          {"vi":"Tam giác HIK có N là trung điểm IK với hai số đo như bảng. Tú nói: “Góc H chắc chắn không vuông.” Tú nói đúng hay sai?","en":"In triangle HIK, N is the midpoint of IK, with two lengths in the table. Tu says, “Angle H is definitely not a right angle.” Is Tu right or wrong?"},
          {"vi":"Đúng, vì HN khác một nửa của IK","en":"Right, because HN is not half of IK"},
          [{"vi":"Đúng, vì HN ngắn hơn IK","en":"Right, because HN is shorter than IK","loi":{"vi":"Tam giác vuông 3, 4, 5 có trung tuyến 2,5. Trung tuyến ấy có ngắn hơn cạnh huyền không?","en":"A 3, 4, 5 right-angled triangle has a median of 2.5. Is that shorter than the hypotenuse?"}},
            {"vi":"Sai, vì 20 cm gần bằng một nửa của 42 cm","en":"Wrong, because 20 cm is close to half of 42 cm","loi":{"vi":"Góc 89° có được gọi là góc vuông không?","en":"Is an 89° angle called a right angle?"}},
            {"vi":"Sai, vì chưa biết HI và HK thì chưa nói được gì","en":"Wrong, because without HI and HK you cannot say anything","loi":{"vi":"Nếu góc H vuông thì HN bắt buộc phải dài bao nhiêu?","en":"If angle H were a right angle, how long would HN have to be?"}}],
          {"vi":"Nếu tam giác HIK vuông tại H thì trung tuyến HN ứng với cạnh huyền IK phải bằng đúng 42 : 2 = 21 cm. Vì HN = 20 cm nên góc H không vuông.","en":"If angle H were 90°, median HN would have to equal 42 : 2 = 21 cm. Since HN = 20 cm, angle H cannot be a right angle."},
          {"loai":"bang","cot":[{"vi":"Đoạn thẳng","en":"Segment"},{"vi":"Độ dài","en":"Length"}],"hang":[["IK","42 cm"],["HN","20 cm"]],"alt":{"vi":"Bảng số đo tam giác HIK có N là trung điểm IK: IK = 42 cm và trung tuyến HN = 20 cm.","en":"Table for triangle HIK with midpoint N of IK: IK = 42 cm and median HN = 20 cm."}}),
        q("m8-hm-converse-tt8", "m8-hypotenuse-median", 1,
          {"vi":"Trên sân có đoạn dây BC đã căng. Chỉ có thêm một sợi dây và phấn, muốn đánh dấu điểm A để góc BAC vuông, con làm cách nào?","en":"A string BC is stretched on the playground. You have one more string and some chalk. How can you mark a point A so that angle BAC is a right angle?"},
          {"vi":"Lấy A cách trung điểm của BC đúng bằng nửa BC","en":"Mark A at half of BC from the midpoint of BC"},
          [{"vi":"Lấy A cách trung điểm của BC đúng bằng cả BC","en":"Mark A at the full length of BC from its midpoint","loi":{"vi":"Trong tam giác vuông, trung tuyến tới cạnh huyền dài bằng mấy phần cạnh huyền?","en":"In a right-angled triangle, what part of the hypotenuse is the median to it?"}},
            {"vi":"Lấy A cách đều hai đầu B và C, xa bao nhiêu cũng được","en":"Mark A equally far from B and C, at any distance","loi":{"vi":"Lùi A ra thật xa thì góc nhìn đoạn BC to lên hay nhỏ lại?","en":"If A moves far away, does the angle looking at BC grow or shrink?"}},
            {"vi":"Lấy A cách đầu B đúng bằng độ dài đoạn BC","en":"Mark A at the length of BC from end B","loi":{"vi":"Nếu BA = BC thì góc A có thể bằng 60° không?","en":"If BA = BC, could angle A be 60°?"}}],
          {"vi":"Gọi M là trung điểm của BC. Khi AM = BC : 2, trung tuyến AM bằng nửa cạnh BC nên tam giác ABC vuông tại A.","en":"Let M be the midpoint of BC. When AM = BC : 2, the median AM is half of BC, so triangle ABC has a right angle at A."})
      ]
    },
    {
      id: "toan8-ul-thales-duong-trung-binh", title: {"vi":"Toán 8 · Ước lượng, thử lại: định lí Thalès và đường trung bình","en":"Maths 8 · Estimate and check: Thales’ theorem and midlines"}, goal: GOAL,
      levels: [
        lv("m8-th-direct", "Tính độ dài bằng định lí Thalès", "Finding lengths with Thales’ theorem"),
        lv("m8-th-converse", "Dùng định lí Thalès đảo", "Using the converse of Thales’ theorem"),
        lv("m8-ml-props", "Hiểu tính chất đường trung bình", "Understanding the midline of a triangle"),
        lv("m8-ml-use", "Dùng đường trung bình để giải bài toán", "Solving problems with midlines")
      ],
      questions: [
        q("m8-th-direct-tt7", "m8-thales", 1,
          {"vi":"Tam giác PQR có đường thẳng song song QR cắt PQ tại M, PR tại N với số đo như bảng. Khôi tính NR = 15 cm. Khôi tính đúng hay sai?","en":"In triangle PQR, a line parallel to QR meets PQ at M and PR at N (see table). Khoi calculates NR = 15 cm. Is Khoi right or wrong?"},
          {"vi":"Đúng, vì hai tỉ số 8 : 12 và 10 : 15 bằng nhau","en":"Right, because 8 : 12 and 10 : 15 both simplify to 2 : 3"},
          [{"vi":"Sai, vì hiệu 12 − 8 = 4 nên NR phải là 14 cm","en":"Wrong, because 12 − 8 = 4 so NR should be 14 cm","loi":{"vi":"Định lí Thalès giữ nguyên hiệu độ dài hay tỉ số các đoạn thẳng?","en":"Does Thales’ theorem preserve segment differences or segment ratios?"}},
            {"vi":"Sai, vì NR phải ngắn hơn PN = 10 cm mới đúng","en":"Wrong, because NR must be shorter than PN = 10 cm","loi":{"vi":"Ở cạnh PQ thì đoạn dưới MQ dài hơn hay ngắn hơn PM?","en":"On side PQ, is lower segment MQ longer or shorter than PM?"}},
            {"vi":"Chưa biết được vì đề chưa cho độ dài cạnh đáy QR","en":"Cannot tell because the base length QR is not given","loi":{"vi":"Tỉ số PM : MQ = PN : NR có cần dùng đến cạnh QR không?","en":"Does the ratio PM : MQ = PN : NR require knowing side QR?"}}],
          {"vi":"Vì MN song song QR nên theo định lí Thalès, PM : MQ = PN : NR. Thử lại: 8 : 12 = 2/3 và 10 : 15 = 2/3 bằng nhau, nên Khôi tính đúng.","en":"Since MN is parallel to QR, Thales’ theorem gives PM : MQ = PN : NR. Checking: 8 : 12 = 2/3 and 10 : 15 = 2/3 match, so Khoi is right."},
          {"loai":"bang","cot":[{"vi":"Đoạn thẳng","en":"Segment"},{"vi":"Độ dài","en":"Length"}],"hang":[["PM","8 cm"],["MQ","12 cm"],["PN","10 cm"]],"alt":{"vi":"Bảng độ dài ba đoạn thẳng: PM = 8 cm, MQ = 12 cm, PN = 10 cm.","en":"Table of three segments: PM = 8 cm, MQ = 12 cm, PN = 10 cm."}}),
        q("m8-th-direct-tt8", "m8-thales", 3,
          {"vi":"Tam giác ABC có D thuộc AB, E thuộc AC và DE song song BC. Biết độ dài AD, AB và BC, muốn tính DE ta chọn cách nào?","en":"In triangle ABC, D lies on AB, E on AC, and DE is parallel to BC. Given AD, AB, and BC, how do you find DE?"},
          {"vi":"Lập tỉ lệ thức DE : BC = AD : AB rồi tính DE","en":"Set up DE : BC = AD : AB and solve for DE"},
          [{"vi":"Lập tỉ lệ thức DE : BC = AD : DB rồi tính DE","en":"Set up DE : BC = AD : DB and solve for DE","loi":{"vi":"DB có phải là cạnh của tam giác ABC chứa cạnh đáy BC không?","en":"Is DB a full side of triangle ABC corresponding to base BC?"}},
            {"vi":"Lấy độ dài BC trừ cho hiệu AB − AD để ra DE","en":"Subtract (AB − AD) from BC to obtain DE","loi":{"vi":"Nếu AD bằng nửa AB thì DE bằng nửa BC hay bằng BC − AD?","en":"If AD is half of AB, is DE half of BC or BC − AD?"}},
            {"vi":"Lập tỉ lệ thức DE : AD = BC : DB rồi tính DE","en":"Set up DE : AD = BC : DB and solve for DE","loi":{"vi":"Cạnh AD của tam giác ADE tương ứng với cạnh nào của tam giác ABC?","en":"Which side of triangle ABC corresponds to side AD of triangle ADE?"}}],
          {"vi":"Theo hệ quả định lí Thalès, khi DE song song BC thì tam giác ADE và ABC có các cạnh tương ứng tỉ lệ: DE : BC = AD : AB.","en":"By the corollary of Thales’ theorem, DE parallel to BC gives proportional corresponding sides: DE : BC = AD : AB."}),
        q("m8-th-converse-tt7", "m8-thales", 0,
          {"vi":"Tam giác HKM có điểm E trên HK, F trên HM với bốn độ dài như bảng. Nhận xét nào đúng về hai đường thẳng EF và KM?","en":"In triangle HKM, E lies on HK and F on HM with the four lengths shown. Which conclusion about EF and KM is correct?"},
          {"vi":"EF không song song KM vì 7 : 14 khác 9 : 16","en":"EF is not parallel to KM because 7 : 14 differs from 9 : 16"},
          [{"vi":"EF song song KM vì cả hai đoạn trên đều ngắn hơn đoạn dưới","en":"EF is parallel to KM because both upper parts are shorter","loi":{"vi":"Hai tỉ số cùng nhỏ hơn 1 thì có chắc chắn bằng nhau không?","en":"If two ratios are both less than 1, must they be equal?"}},
            {"vi":"EF song song KM vì hiệu 14 − 7 bằng hiệu 16 − 9","en":"EF is parallel to KM because 14 − 7 equals 16 − 9","loi":{"vi":"Định lí Thalès đảo so sánh hiệu hay tỉ số của các đoạn thẳng?","en":"Does the converse of Thales compare differences or ratios of segments?"}},
            {"vi":"Chưa kết luận được vì chưa biết góc tạo bởi EF và KM","en":"Cannot conclude without knowing the angles formed by EF and KM","loi":{"vi":"Khi đã biết đủ bốn đoạn trên hai cạnh, ta có dùng định lí đảo được không?","en":"With all four segments on the two sides known, can the converse theorem decide?"}}],
          {"vi":"Ta có HE : EK = 7 : 14 = 0,5, còn HF : FM = 9 : 16 = 0,5625. Hai tỉ số khác nhau nên EF không song song với KM.","en":"HE : EK = 7 : 14 = 0.5, whereas HF : FM = 9 : 16 = 0.5625. Since the ratios differ, EF is not parallel to KM."},
          {"loai":"bang","cot":[{"vi":"Đoạn","en":"Segment"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"HE","en":"HE"},{"vi":"7 cm","en":"7 cm"}],[{"vi":"EK","en":"EK"},{"vi":"14 cm","en":"14 cm"}],[{"vi":"HF","en":"HF"},{"vi":"9 cm","en":"9 cm"}],[{"vi":"FM","en":"FM"},{"vi":"16 cm","en":"16 cm"}]],"alt":{"vi":"Bảng bốn số đo: HE = 7 cm, EK = 14 cm, HF = 9 cm, FM = 16 cm.","en":"Table of four lengths: HE = 7 cm, EK = 14 cm, HF = 9 cm, FM = 16 cm."}}),
        q("m8-th-converse-tt8", "m8-thales", 2,
          {"vi":"Cho tam giác ABC có M thuộc cạnh AB, N thuộc cạnh AC. Muốn kiểm tra MN có song song BC hay không, cách nào đúng?","en":"In triangle ABC, M lies on side AB and N on side AC. How do you check whether MN is parallel to BC?"},
          {"vi":"So sánh hai tỉ số AM : MB và AN : NC","en":"Compare the ratios AM : MB and AN : NC to see if they match"},
          [{"vi":"So sánh hai tỉ số AM : AB và NC : AC","en":"Compare the ratios AM : AB and NC : AC to see if they match","loi":{"vi":"Đoạn AM ở phía đỉnh A tương ứng với đoạn AN hay đoạn NC?","en":"Does segment AM near vertex A correspond to AN or to NC?"}},
            {"vi":"Kiểm tra xem AM + AN có bằng MB + NC không","en":"Check whether AM + AN equals MB + NC","loi":{"vi":"Nếu cắt gần đỉnh A sao cho MN song song BC thì AM + AN có bằng MB + NC không?","en":"If MN is parallel to BC near vertex A, does AM + AN equal MB + NC?"}},
            {"vi":"Kiểm tra xem độ dài MN có ngắn hơn độ dài BC hay không","en":"Check whether segment MN is shorter than side BC","loi":{"vi":"Một đoạn nối hai cạnh bị nghiêng có thể vẫn ngắn hơn BC không?","en":"Can a tilted segment joining two sides still be shorter than BC?"}}],
          {"vi":"Theo định lí Thalès đảo, nếu một đường thẳng cắt hai cạnh tam giác định ra các đoạn tương ứng tỉ lệ (AM : MB = AN : NC) thì nó song song với cạnh còn lại.","en":"By the converse of Thales’ theorem, if AM : MB = AN : NC on the two sides, then MN is parallel to BC."}),
        q("m8-ml-props-tt7", "m8-midline", 2,
          {"vi":"Tam giác DEF có M, N lần lượt là trung điểm DE, DF với số đo như bảng. Mai nói: “MN = 23 cm và góc DMN = 34°.” Mai nói đúng hay sai?","en":"In triangle DEF, M and N are midpoints of DE and DF (see table). Mai says: “MN = 23 cm and angle DMN = 34°.” Is Mai right or wrong?"},
          {"vi":"Sai, vì góc DMN đồng vị với góc E nên vẫn bằng 68°","en":"Wrong, because corresponding angle DMN still equals angle E = 68°"},
          [{"vi":"Đúng, vì đường trung bình chia đôi cả cạnh EF lẫn góc E","en":"Right, because the midline halves both side EF and angle E","loi":{"vi":"Hai đường thẳng song song MN và EF tạo hai góc đồng vị bằng nhau hay gấp đôi nhau?","en":"Do parallel lines MN and EF form equal or halved corresponding angles?"}},
            {"vi":"Sai, vì độ dài MN phải bằng đúng 46 cm như cạnh EF","en":"Wrong, because MN must equal 46 cm just like side EF","loi":{"vi":"Đường trung bình bằng một nửa hay bằng cả cạnh thứ ba?","en":"Is a triangle’s midline half of or equal to the third side?"}},
            {"vi":"Sai, vì góc DMN bù với góc E nên phải bằng 112°","en":"Wrong, because angle DMN is supplementary to angle E = 112°","loi":{"vi":"Góc DMN và góc E nằm ở vị trí đồng vị hay trong cùng phía?","en":"Are angles DMN and E corresponding angles or co-interior angles?"}}],
          {"vi":"Đường trung bình MN song song EF và bằng nửa EF nên MN = 23 cm. Vì MN song song EF nên góc đồng vị DMN bằng góc E = 68°, không bị chia đôi.","en":"Midline MN is parallel to EF and half its length (23 cm). By parallelism, corresponding angle DMN equals angle E = 68°, not 34°."},
          {"loai":"bang","cot":[{"vi":"Yếu tố","en":"Element"},{"vi":"Số đo","en":"Measure"}],"hang":[[{"vi":"Cạnh EF","en":"Side EF"},"46 cm"],[{"vi":"Góc E","en":"Angle E"},"68°"]],"alt":{"vi":"Bảng số đo tam giác DEF: cạnh EF = 46 cm và góc E = 68°.","en":"Table of triangle DEF measurements: side EF = 46 cm and angle E = 68°."}}),
        q("m8-ml-props-tt8", "m8-midline", 0,
          {"vi":"Cho tam giác PQR có chu vi đã biết; gọi I, K là trung điểm của PQ và PR. Muốn tính nhanh chu vi tam giác PIK, ta chọn cách nào?","en":"Triangle PQR has a known perimeter; I and K are midpoints of PQ and PR. How do you quickly find the perimeter of triangle PIK?"},
          {"vi":"Lấy chu vi tam giác PQR chia cho 2","en":"Divide the perimeter of triangle PQR by 2"},
          [{"vi":"Lấy chu vi tam giác PQR chia cho 4","en":"Divide the perimeter of triangle PQR by 4","loi":{"vi":"Mỗi cạnh của tam giác PIK bằng một nửa hay một phần tư cạnh tương ứng?","en":"Is each side of triangle PIK half or a quarter of the matching side?"}},
            {"vi":"Lấy chu vi tam giác PQR chia cho 3","en":"Divide the perimeter of triangle PQR by 3","loi":{"vi":"Khi cả ba cạnh đều giảm một nửa thì tổng độ dài ba cạnh giảm mấy lần?","en":"When all three sides are halved, by what factor does their sum shrink?"}},
            {"vi":"Không tính được nếu chưa biết riêng từng cạnh PQ, PR, QR","en":"Cannot be found without knowing PQ, PR, and QR separately","loi":{"vi":"Tổng (PQ + PR + QR) : 2 có cần biết từng cạnh riêng lẻ không?","en":"Does (PQ + PR + QR) : 2 require knowing each side separately?"}}],
          {"vi":"Ta có PI = PQ : 2, PK = PR : 2 và đường trung bình IK = QR : 2. Cộng ba cạnh lại được chu vi tam giác PIK bằng nửa chu vi tam giác PQR.","en":"PI = PQ : 2, PK = PR : 2, and midline IK = QR : 2. Adding all three gives half the perimeter of triangle PQR."}),
        q("m8-ml-use-tt7", "m8-midline", 3,
          {"vi":"Để đo bề rộng EF của ao, nhóm đo chọn điểm O trên bờ và lấy M, N là trung điểm của OE, OF (xem bảng). Báo cáo ghi ao rộng 74 m có hợp lí không?","en":"To measure the width EF of a pond, a team picks a point O on the bank and marks M and N, the midpoints of OE and OF (see the table). Is it reasonable to report a width of 74 m?"},
          {"vi":"Hợp lí, vì EF dài gấp đôi đường trung bình MN","en":"Reasonable, because EF is twice the midline MN"},
          [{"vi":"Không hợp lí, vì MN song song EF nên hai đoạn bằng nhau","en":"Not reasonable, because MN is parallel to EF, so they are equal","loi":{"vi":"Hai đoạn song song trong một tam giác có luôn dài bằng nhau không?","en":"Are two parallel segments in a triangle always equally long?"}},
            {"vi":"Không hợp lí, vì EF không thể dài hơn cả OE và OF","en":"Not reasonable, because EF cannot be longer than both OE and OF","loi":{"vi":"Tam giác có hai cạnh 3 cm, 4 cm thì cạnh thứ ba có thể là 5 cm không?","en":"If two sides of a triangle are 3 cm and 4 cm, can the third be 5 cm?"}},
            {"vi":"Không hợp lí, vì phải lấy trung bình cộng của OE và OF","en":"Not reasonable, because you should average OE and OF","loi":{"vi":"Giữ nguyên OE, OF mà mở rộng góc O thì EF có đổi không?","en":"If OE and OF stay the same but angle O opens wider, does EF change?"}}],
          {"vi":"M, N là trung điểm của OE, OF nên MN là đường trung bình của tam giác OEF. Vì thế EF = 2 · MN = 2 · 37 = 74 m.","en":"M and N are the midpoints of OE and OF, so MN is the midline of triangle OEF. So EF = 2 · MN = 2 · 37 = 74 m."},
          {"loai":"bang","cot":[{"vi":"Đoạn","en":"Segment"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"OE","en":"OE"},{"vi":"62 m","en":"62 m"}],[{"vi":"OF","en":"OF"},{"vi":"54 m","en":"54 m"}],[{"vi":"MN","en":"MN"},{"vi":"37 m","en":"37 m"}]],"alt":{"vi":"Bảng ba số đo: OE = 62 m, OF = 54 m, MN = 37 m.","en":"Table of three lengths: OE = 62 m, OF = 54 m, MN = 37 m."}}),
        q("m8-ml-use-tt8", "m8-midline", 1,
          {"vi":"Trong tam giác ABC có M nằm trên AB, N nằm trên AC. Chưa biết N là trung điểm AC, cần thêm điều kiện nào để chắc chắn MN là đường trung bình?","en":"In triangle ABC, M is on AB and N on AC. Without knowing N is the midpoint of AC, what confirms MN is a midline?"},
          {"vi":"M là trung điểm AB và MN song song với cạnh BC","en":"M is the midpoint of AB and MN is parallel to BC"},
          [{"vi":"Chỉ cần biết MN song song với cạnh BC là đủ","en":"Knowing only that MN is parallel to BC is enough","loi":{"vi":"Một đoạn song song BC nhưng nằm sát đỉnh A có đi qua trung điểm không?","en":"Does a segment parallel to BC near vertex A pass through the midpoints?"}},
            {"vi":"M là trung điểm AB và độ dài MN bằng độ dài BM","en":"M is the midpoint of AB and MN equals BM","loi":{"vi":"Nếu MN = BM nhưng nghiêng không song song BC thì N có là trung điểm AC không?","en":"If MN = BM but is tilted, must N be the midpoint of AC?"}},
            {"vi":"Chỉ cần biết tổng AM + AN bằng một nửa tổng AB + AC","en":"Knowing only that AM + AN is half of AB + AC","loi":{"vi":"AM tăng thêm 1 cm còn AN giảm 1 cm thì M, N còn là trung điểm không?","en":"If AM increases by 1 cm and AN decreases by 1 cm, are they still midpoints?"}}],
          {"vi":"Đường thẳng đi qua trung điểm một cạnh của tam giác và song song với cạnh thứ hai thì đi qua trung điểm cạnh thứ ba, nên MN là đường trung bình.","en":"A line through the midpoint of one side parallel to a second side bisects the third side, confirming MN is the midline."})
      ]
    },
    {
      id: "toan8-ul-phan-giac-dong-dang", title: {"vi":"Toán 8 · Ước lượng, thử lại: đường phân giác và tam giác đồng dạng","en":"Maths 8 · Estimate and check: angle bisectors and similar triangles"}, goal: GOAL,
      levels: [
        lv("m8-ab-ratio", "Tính toán với đường phân giác", "Calculating with an angle bisector"),
        lv("m8-ab-reason", "Lập luận với đường phân giác", "Reasoning with an angle bisector"),
        lv("m8-sm-cases", "Nhận ra hai tam giác đồng dạng", "Recognising similar triangles"),
        lv("m8-sm-ratio", "Dùng tỉ số đồng dạng để tính độ dài", "Using the similarity ratio to find lengths")
      ],
      questions: [
        q("m8-ab-ratio-tt7", "m8-angle-bisector", 1,
          {"vi":"Tam giác MNP có đường phân giác MK (K thuộc NP) với các số đo như bảng. Tùng tính KP = 15 cm. Tùng tính đúng hay sai?","en":"Triangle MNP has angle bisector MK (K on NP) with the measures in the table. Tung calculates KP = 15 cm. Is Tung right or wrong?"},
          {"vi":"Đúng, vì hai tỉ số 10 : 15 và 14 : 21 bằng nhau","en":"Right, because 10 : 15 and 14 : 21 both simplify to 2 : 3"},
          [{"vi":"Sai, vì đường phân giác chia đôi cạnh đối nên KP = 10 cm","en":"Wrong, because an angle bisector halves the opposite side to 10 cm","loi":{"vi":"Khi MN khác MP thì đường phân giác MK có trùng đường trung tuyến không?","en":"When MN differs from MP, does angle bisector MK bisect side NP?"}},
            {"vi":"Sai, vì 21 − 14 = 7 nên KP phải bằng 17 cm","en":"Wrong, because 21 − 14 = 7 so KP should be 10 + 7 = 17 cm","loi":{"vi":"Tính chất đường phân giác giữ bằng nhau hiệu độ dài hay tỉ số?","en":"Does the angle bisector theorem equate segment differences or ratios?"}},
            {"vi":"Chưa biết được vì đề chưa cho số đo góc M của tam giác","en":"Cannot tell because the size of angle M is not given","loi":{"vi":"Tỉ số NK : KP = MN : MP có phụ thuộc vào số đo góc M không?","en":"Does the ratio NK : KP = MN : MP depend on how large angle M is?"}}],
          {"vi":"Theo tính chất đường phân giác, NK : KP = MN : MP. Thử lại: 10 : 15 = 2/3 và 14 : 21 = 2/3 bằng nhau, nên Tùng tính đúng.","en":"By the angle bisector theorem, NK : KP = MN : MP. Checking: 10 : 15 = 2/3 and 14 : 21 = 2/3 match, so Tung is right."},
          {"loai":"bang","cot":[{"vi":"Đoạn thẳng","en":"Segment"},{"vi":"Độ dài","en":"Length"}],"hang":[["MN","14 cm"],["MP","21 cm"],["NK","10 cm"]],"alt":{"vi":"Bảng số đo tam giác MNP: MN = 14 cm, MP = 21 cm và NK = 10 cm.","en":"Table of triangle MNP segments: MN = 14 cm, MP = 21 cm, and NK = 10 cm."}}),
        q("m8-ab-ratio-tt8", "m8-angle-bisector", 3,
          {"vi":"Tam giác ABC có phân giác AD (D thuộc BC), đã biết độ dài cả ba cạnh AB, AC và BC. Cách nào tìm được độ dài DB?","en":"Triangle ABC has angle bisector AD (D on BC), with sides AB, AC, and BC known. Which method finds DB?"},
          {"vi":"Lập tỉ lệ DB : DC = AB : AC cùng tổng BC","en":"Use DB : DC = AB : AC with DB + DC = BC"},
          [{"vi":"Chia đôi cạnh BC để lấy ngay độ dài đoạn DB","en":"Divide side BC by 2 to get DB directly","loi":{"vi":"Nếu AB và AC không bằng nhau thì D có nằm chính giữa BC không?","en":"If AB and AC are unequal, does D lie at the midpoint of BC?"}},
            {"vi":"Lập tỉ lệ DB : BC = AB : AC để tính DB","en":"Set DB : BC = AB : AC and cross-multiply for DB","loi":{"vi":"Trong tỉ số AB : AC, cạnh AC tương ứng với đoạn DC hay cả cạnh BC?","en":"In AB : AC, does AC correspond to segment DC or to the whole side BC?"}},
            {"vi":"Lấy hiệu AC − AB rồi gán bằng hiệu DC − DB","en":"Set the difference AC − AB equal to DC − DB","loi":{"vi":"Đường phân giác chia cạnh đối theo cùng hiệu hay cùng tỉ số hai cạnh kề?","en":"Does an angle bisector divide the opposite side by equal differences or ratios?"}}],
          {"vi":"Đường phân giác cho DB : DC = AB : AC; biết thêm tổng DB + DC = BC, ta dùng tính chất dãy tỉ số bằng nhau để tính DB.","en":"The angle bisector gives DB : DC = AB : AC; combining this with DB + DC = BC lets you solve for DB."}),
        q("m8-ab-reason-tt7", "m8-angle-bisector", 0,
          {"vi":"Tam giác EFG có phân giác EH (H thuộc FG) với hai cạnh như bảng. Đức tính được HF = 14 cm, HG = 10 cm. Không cần chia, Đức tính có hợp lí không?","en":"Triangle EFG has angle bisector EH (H on FG) with two sides in the table. Duc gets HF = 14 cm and HG = 10 cm. Without dividing, is this reasonable?"},
          {"vi":"Không hợp lí, vì EF ngắn hơn EG nên HF phải ngắn hơn HG","en":"Not reasonable, because EF is shorter than EG so HF must be shorter"},
          [{"vi":"Hợp lí, vì cạnh kề ngắn hơn thì đoạn đối diện sẽ dài hơn","en":"Reasonable, because the shorter adjacent side gives a longer opposite segment","loi":{"vi":"Từ HF : HG = EF : EG, nếu EF nhỏ hơn EG thì HF nhỏ hơn hay lớn hơn HG?","en":"From HF : HG = EF : EG, if EF is less than EG, is HF less or greater than HG?"}},
            {"vi":"Hợp lí, vì 14 + 10 = 24 cm nhỏ hơn 11 + 25","en":"Reasonable, because 14 + 10 = 24 cm is less than 11 + 25","loi":{"vi":"Thoả bất đẳng thức tam giác đã đủ bảo đảm đúng tỉ số phân giác chưa?","en":"Does satisfying the triangle inequality guarantee the bisector ratio holds?"}},
            {"vi":"Chưa kiểm tra được vì chưa biết tổng độ dài cạnh FG","en":"Cannot check without knowing the total length of FG","loi":{"vi":"Chỉ cần so xem đoạn nào dài hơn giữa HF và HG đã đủ loại chưa?","en":"Is comparing which of HF and HG should be longer already enough?"}}],
          {"vi":"Vì HF : HG = EF : EG = 11 : 25 nhỏ hơn 1 nên HF bắt buộc ngắn hơn HG. Kết quả HF = 14 cm lớn hơn HG = 10 cm là vô lí.","en":"Since HF : HG = EF : EG = 11 : 25 is less than 1, HF must be shorter than HG. Getting 14 cm over 10 cm is impossible."},
          {"loai":"bang","cot":[{"vi":"Cạnh kề","en":"Adjacent side"},{"vi":"Độ dài","en":"Length"}],"hang":[["EF","11 cm"],["EG","25 cm"]],"alt":{"vi":"Bảng hai cạnh kề góc E của tam giác EFG: EF = 11 cm và EG = 25 cm.","en":"Table of two sides of triangle EFG: EF = 11 cm and EG = 25 cm."}}),
        q("m8-ab-reason-tt8", "m8-angle-bisector", 2,
          {"vi":"Tam giác PQR có cạnh PQ ngắn hơn PR và phân giác PS (S thuộc QR). Muốn so sánh nhanh SQ và SR mà không cần số đo, ta dựa vào đâu?","en":"Triangle PQR has PQ shorter than PR and angle bisector PS (S on QR). How do you quickly compare SQ and SR without numbers?"},
          {"vi":"Dựa vào tỉ số SQ : SR = PQ : PR nhỏ hơn 1","en":"Use the ratio SQ : SR = PQ : PR being less than 1"},
          [{"vi":"Dựa vào việc phân giác luôn chia cạnh QR thành hai phần bằng nhau","en":"Use that an angle bisector always splits QR into equal halves","loi":{"vi":"Khi PQ ngắn hơn PR thì S có nằm chính giữa cạnh QR không?","en":"When PQ is shorter than PR, does S sit at the midpoint of QR?"}},
            {"vi":"Dựa vào việc cạnh lớn hơn PR nằm gần đoạn ngắn hơn SR","en":"Use that longer side PR lies next to shorter segment SR","loi":{"vi":"Trong tỉ lệ thức SQ : SR = PQ : PR, hai đoạn lớn hơn nằm cùng tử hay khác vế?","en":"In SQ : SR = PQ : PR, do the larger lengths sit on the same side of the ratio?"}},
            {"vi":"Không so sánh được nếu chưa biết góc Q và góc R","en":"Cannot compare without knowing angles Q and R","loi":{"vi":"Biết PQ ngắn hơn PR đã đủ xác định tỉ số PQ : PR nhỏ hơn 1 chưa?","en":"Does knowing PQ is shorter than PR already show PQ : PR is under 1?"}}],
          {"vi":"Theo tính chất đường phân giác, SQ : SR = PQ : PR. Vì PQ ngắn hơn PR nên tỉ số này nhỏ hơn 1, suy ra ngay SQ ngắn hơn SR.","en":"By the angle bisector theorem, SQ : SR = PQ : PR. Since PQ is shorter than PR, the ratio is under 1, so SQ is shorter than SR."}),
        q("m8-sm-cases-tt7", "m8-similar", 2,
          {"vi":"Bảng ghi số đo hai góc của hai tam giác ABC và MNP. Chi nói: “Hai tam giác này chắc chắn đồng dạng.” Chi nói đúng hay sai?","en":"The table gives two angles of triangles ABC and MNP. Chi says: “These two triangles are definitely similar.” Is Chi right or wrong?"},
          {"vi":"Đúng, vì góc thứ ba của ABC là 70°, khớp hai góc của MNP","en":"Right, because ABC’s third angle is 70°, matching two angles of MNP"},
          [{"vi":"Sai, vì hai tam giác chỉ có chung đúng một góc 48°","en":"Wrong, because the two triangles share only one angle of 48°","loi":{"vi":"Tổng ba góc trong tam giác là 180°; góc thứ ba của ABC bằng bao nhiêu độ?","en":"Angles in a triangle sum to 180°; what is the third angle of ABC?"}},
            {"vi":"Sai, vì chưa biết độ dài cạnh nào của hai tam giác","en":"Wrong, because no side lengths of either triangle are given","loi":{"vi":"Trường hợp đồng dạng góc – góc (g.g) có cần biết độ dài cạnh không?","en":"Does the Angle–Angle (AA) similarity test require any side lengths?"}},
            {"vi":"Sai, vì 62° khác 70° nên hai tam giác không thể đồng dạng","en":"Wrong, because 62° differs from 70°, so they cannot be similar","loi":{"vi":"Góc thứ ba của tam giác MNP bằng 180° − 48° − 70°, ra mấy độ?","en":"What is the third angle of MNP: 180° − 48° − 70°?"}}],
          {"vi":"Góc thứ ba của ABC là 180° − 48° − 62° = 70°. Cả hai tam giác đều có hai góc 48° và 70° nên đồng dạng theo trường hợp g.g. Chi đúng.","en":"ABC’s third angle is 180° − 48° − 62° = 70°. Both triangles have angles 48° and 70°, so they are similar (AA). Chi is right."},
          {"loai":"bang","cot":[{"vi":"Tam giác","en":"Triangle"},{"vi":"Góc 1","en":"Angle 1"},{"vi":"Góc 2","en":"Angle 2"}],"hang":[["ABC","48°","62°"],["MNP","48°","70°"]],"alt":{"vi":"Bảng góc hai tam giác: ABC có góc 48° và 62°; MNP có góc 48° và 70°.","en":"Angle table: ABC has 48° and 62°; MNP has 48° and 70°."}}),
        q("m8-sm-cases-tt8", "m8-similar", 0,
          {"vi":"Hai tam giác ABC và DEF đã có hai cặp cạnh tỉ lệ AB/DE = AC/DF. Để dùng trường hợp c.g.c kết luận đồng dạng, cần đo thêm cặp góc nào?","en":"Triangles ABC and DEF satisfy AB/DE = AC/DF. To prove similarity by SAS, which pair of angles must you check?"},
          {"vi":"Đo hai góc xen giữa A và D xem có bằng nhau không","en":"Check whether the included angles A and D are equal"},
          [{"vi":"Đo hai góc B và E xem có bằng nhau không","en":"Check whether angles B and E are equal","loi":{"vi":"Góc B có nằm xen giữa hai cạnh AB và AC không?","en":"Does angle B lie between sides AB and AC?"}},
            {"vi":"Đo hai góc C và F xem có bằng nhau không","en":"Check whether angles C and F are equal","loi":{"vi":"Hai cạnh AB và AC cùng xuất phát từ đỉnh nào?","en":"Which vertex do sides AB and AC meet at?"}},
            {"vi":"Không cần đo góc, chỉ cần hai cặp cạnh tỉ lệ là đủ","en":"No angle is needed; two proportional side pairs already suffice","loi":{"vi":"Hai thanh gỗ dài 4 cm và 6 cm nối tại một khớp xoay có tạo được nhiều tam giác khác góc không?","en":"Can two rods of 4 cm and 6 cm hinged together form triangles with different shapes?"}}],
          {"vi":"Trường hợp c.g.c đòi hỏi góc bằng nhau phải nằm xen giữa đúng hai cạnh tỉ lệ. Cạnh AB, AC xen góc A; cạnh DE, DF xen góc D.","en":"SAS requires the equal angles to be included between the proportional sides: angle A between AB, AC and angle D between DE, DF."}),
        q("m8-sm-ratio-tt7", "m8-similar", 3,
          {"vi":"Biết △PQR ∽ △ABC theo tỉ số k = 4 và diện tích △ABC là 7 cm². Sơ đồ ghi cách tính diện tích △PQR. Cách làm trong sơ đồ đúng hay sai?","en":"Given △PQR ∽ △ABC with scale factor k = 4 and area of △ABC = 7 cm², the flowchart finds the area of △PQR. Is the flowchart right or wrong?"},
          {"vi":"Sai, vì đáy và chiều cao đều gấp 4 nên diện tích gấp 16","en":"Wrong, because both base and height quadruple, scaling area by 16"},
          [{"vi":"Đúng, vì diện tích luôn tăng đúng bằng tỉ số đồng dạng k","en":"Right, because area always increases by the scale factor k","loi":{"vi":"Nếu đáy tăng 4 lần và chiều cao cũng tăng 4 lần thì diện tích tăng mấy lần?","en":"If both base and height quadruple, by what factor does the area grow?"}},
            {"vi":"Sai, vì diện tích △PQR phải nhỏ hơn 7 cm² do chia cho 4","en":"Wrong, because the area of △PQR should be 7 divided by 4","loi":{"vi":"Tỉ số k = 4 lớn hơn 1 nghĩa là △PQR lớn hơn hay nhỏ hơn △ABC?","en":"Does k = 4 greater than 1 mean △PQR is larger or smaller than △ABC?"}},
            {"vi":"Sai, vì phải lấy 7 cộng thêm 4 để được 11 cm²","en":"Wrong, because you should add 4 to 7 to get 11 cm²","loi":{"vi":"Phóng to hình gấp 4 lần là phép nhân hay phép cộng thêm 4?","en":"Does enlarging a shape 4 times multiply dimensions or add 4?"}}],
          {"vi":"Khi cạnh tăng 4 lần thì đường cao tương ứng cũng tăng 4 lần, nên diện tích tăng 4² = 16 lần: 7 · 16 = 112 cm², không phải 28 cm².","en":"Quadrupling both base and corresponding height multiplies area by 4² = 16, giving 112 cm² instead of 28 cm²."},
          {"loai":"day","o":[{"vi":"1. Tỉ số k = 4","en":"1. Scale k = 4"},{"vi":"2. Tính: 7 · 4","en":"2. Multiply: 7 · 4"},{"vi":"3. Kết quả: 28 cm²","en":"3. Result: 28 cm²"}],"alt":{"vi":"Dãy 3 bước: tỉ số k = 4, lấy 7 nhân 4, kết quả 28 cm².","en":"3-step flow: scale k = 4, multiply 7 by 4, result 28 cm²."}}),
        q("m8-sm-ratio-tt8", "m8-similar", 1,
          {"vi":"Biết △DEF ∽ △ABC theo tỉ số k = DE/AB = 2/3 và đã biết chu vi △DEF. Muốn tìm chu vi △ABC, ta chọn cách nào?","en":"Given △DEF ∽ △ABC with scale factor k = DE/AB = 2/3 and the perimeter of △DEF known, how do you find the perimeter of △ABC?"},
          {"vi":"Lấy chu vi △DEF chia cho 2/3, tức là nhân với 3/2","en":"Divide the perimeter of △DEF by 2/3, which multiplies it by 3/2"},
          [{"vi":"Lấy chu vi △DEF nhân thẳng với 2/3","en":"Multiply the perimeter of △DEF directly by 2/3","loi":{"vi":"Vì DE/AB = 2/3 nhỏ hơn 1, tam giác ABC lớn hơn hay nhỏ hơn tam giác DEF?","en":"Since DE/AB = 2/3 is under 1, is △ABC larger or smaller than △DEF?"}},
            {"vi":"Lấy chu vi △DEF nhân với bình phương tỉ số là 9/4","en":"Multiply the perimeter of △DEF by the squared ratio 9/4","loi":{"vi":"Chu vi là tổng ba độ dài cạnh, nên tỉ số chu vi bằng k hay bằng k²?","en":"Perimeter is a sum of side lengths, so does it scale by k or k²?"}},
            {"vi":"Lấy chu vi △DEF cộng thêm 3 − 2 = 1 đơn vị","en":"Add 3 − 2 = 1 unit to the perimeter of △DEF","loi":{"vi":"Tỉ số 2/3 nói về thương hai độ dài hay hiệu hai độ dài?","en":"Does the ratio 2/3 describe a quotient or a difference?"}}],
          {"vi":"Vì chu vi △DEF : chu vi △ABC = 2/3, nên chu vi △ABC lớn hơn và bằng chu vi △DEF chia 2/3 (tức nhân 3/2).","en":"Since perimeter(DEF) / perimeter(ABC) = 2/3, perimeter(ABC) is larger and equals perimeter(DEF) divided by 2/3 (times 3/2)."})
      ]
    },
    {
      id: "toan8-ul-pythagore-dong-dang-vuong", title: {"vi":"Toán 8 · Ước lượng, thử lại: định lí Pythagore và hình đồng dạng","en":"Maths 8 · Estimate and check: Pythagoras’ theorem and similar shapes"}, goal: GOAL,
      levels: [
        lv("m8-py-theorem", "Dùng định lí Pythagore đúng cạnh huyền", "Using the Pythagorean theorem with the right hypotenuse"),
        lv("m8-py-apply", "Dùng định lí Pythagore đảo và giải bài toán thật", "Using the converse and solving real problems"),
        lv("m8-sr-right", "Nhận ra và dùng tam giác vuông đồng dạng", "Recognising and using similar right triangles"),
        lv("m8-sr-figures", "Nhận ra hình đồng dạng, phóng to không méo", "Similar figures and enlarging without distortion")
      ],
      questions: [
        q("m8-py-theorem-tt7", "m8-pythagoras", 1,
          {"vi":"Tam giác MNP vuông tại M có hai cạnh góc vuông như bảng. Quang tính cạnh huyền NP = 39 cm. Không cần tính hết, Quang tính đúng hay sai?","en":"Right-angled triangle MNP (right-angled at M) has the two legs in the table. Quang calculates hypotenuse NP = 39 cm. Without full calculation, is Quang right or wrong?"},
          {"vi":"Sai, vì cạnh huyền NP phải dài hơn cạnh góc vuông 40 cm","en":"Wrong, because hypotenuse NP must be longer than leg MP = 40 cm"},
          [{"vi":"Đúng, vì 39 cm nằm giữa hiệu 31 cm và tổng 49 cm","en":"Right, because 39 cm lies between 40 − 9 and 40 + 9","loi":{"vi":"Trong tam giác vuông, cạnh huyền là cạnh dài nhất hay ngắn hơn một cạnh góc vuông?","en":"In a right-angled triangle, is the hypotenuse the longest side or shorter than a leg?"}},
            {"vi":"Sai, vì cạnh huyền NP phải bằng tổng 9 + 40 = 49 cm","en":"Wrong, because hypotenuse NP must equal the sum 9 + 40 = 49 cm","loi":{"vi":"Đi thẳng cạnh NP có dài bằng đi vòng qua hai cạnh MN và MP không?","en":"Is going straight along NP as long as going along MN then MP?"}},
            {"vi":"Chưa biết được vì chưa tính căn bậc hai của 9² + 40²","en":"Cannot tell without computing the square root of 9² + 40²","loi":{"vi":"Chỉ cần so sánh 39 cm với cạnh góc vuông 40 cm đã loại được chưa?","en":"Is comparing 39 cm directly with the 40 cm leg already enough to rule it out?"}}],
          {"vi":"Trong tam giác vuông, cạnh huyền luôn là cạnh dài nhất. Vì 39 cm nhỏ hơn cạnh góc vuông 40 cm nên chắc chắn sai (tính đúng: √(9² + 40²) = 41 cm).","en":"The hypotenuse is always the longest side of a right-angled triangle. Since 39 cm is shorter than the 40 cm leg, Quang is wrong (exact: 41 cm)."},
          {"loai":"bang","cot":[{"vi":"Cạnh góc vuông","en":"Leg"},{"vi":"Độ dài","en":"Length"}],"hang":[["MN","9 cm"],["MP","40 cm"]],"alt":{"vi":"Bảng hai cạnh góc vuông của tam giác MNP vuông tại M: MN = 9 cm và MP = 40 cm.","en":"Table of the two legs of right-angled triangle MNP: MN = 9 cm and MP = 40 cm."}}),
        q("m8-py-theorem-tt8", "m8-pythagoras", 3,
          {"vi":"Tam giác HIK vuông tại K đã biết cạnh huyền HI và cạnh góc vuông HK. Muốn tính cạnh góc vuông KI, ta chọn cách nào?","en":"Triangle HIK is right-angled at K, with hypotenuse HI and leg HK known. How do you find leg KI?"},
          {"vi":"Lấy HI² trừ HK² rồi tính căn bậc hai của hiệu đó","en":"Subtract HK² from HI², then take the square root of the difference"},
          [{"vi":"Lấy HI² cộng HK² rồi tính căn bậc hai của tổng đó","en":"Add HI² and HK², then take the square root of the sum","loi":{"vi":"Nếu cộng bình phương thì cạnh góc vuông KI có dài hơn cạnh huyền HI không?","en":"If you add the squares, would leg KI turn out longer than hypotenuse HI?"}},
            {"vi":"Lấy độ dài HI trừ thẳng cho HK để ra cạnh KI","en":"Subtract HK directly from HI to get leg KI","loi":{"vi":"Với tam giác vuông 3, 4, 5 thì cạnh góc vuông 4 có bằng 5 − 3 không?","en":"In a 3–4–5 right-angled triangle, does leg 4 equal 5 − 3?"}},
            {"vi":"Lấy HK² trừ HI² rồi tính căn bậc hai của hiệu đó","en":"Subtract HI² from HK², then take the square root","loi":{"vi":"Giữa cạnh huyền HI và cạnh góc vuông HK, cạnh nào dài hơn?","en":"Between hypotenuse HI and leg HK, which side is longer?"}}],
          {"vi":"Theo định lí Pythagore, HI² = HK² + KI², nên KI² = HI² − HK². Vì vậy lấy HI² trừ HK² rồi lấy căn bậc hai.","en":"By Pythagoras’ theorem, HI² = HK² + KI², so KI² = HI² − HK²; subtract HK² from HI² and take the square root."}),
        q("m8-py-apply-tt7", "m8-pythagoras", 0,
          {"vi":"Bảng ghi ba cạnh (cm) của một khung gỗ tam giác. Hạnh nói: “Khung gỗ này tạo được một góc vuông.” Hạnh nói đúng hay sai?","en":"The table lists three side lengths (cm) of a wooden triangular frame. Hanh says: “This frame forms a right angle.” Is Hanh right or wrong?"},
          {"vi":"Đúng, vì 16² + 30² = 1 156 đúng bằng 34²","en":"Right, because 16² + 30² = 1 156 equals 34² exactly"},
          [{"vi":"Sai, vì 16 + 30 = 46 lớn hơn 34 nên không vuông","en":"Wrong, because 16 + 30 = 46 is greater than 34","loi":{"vi":"Định lí Pythagore đảo so sánh tổng độ dài hay tổng bình phương các cạnh?","en":"Does the converse of Pythagoras compare side sums or sums of squares?"}},
            {"vi":"Sai, vì cả ba số đều chẵn nên không tạo góc vuông","en":"Wrong, because three even numbers cannot form a right-angled triangle","loi":{"vi":"Bộ ba số chẵn 6, 8, 10 có tạo thành tam giác vuông không?","en":"Do the three even numbers 6, 8, 10 form a right-angled triangle?"}},
            {"vi":"Chưa biết được vì đề chưa cho số đo góc nào","en":"Cannot tell because no angle measurement is given","loi":{"vi":"Chỉ biết độ dài ba cạnh, ta có dùng định lí Pythagore đảo kiểm tra góc vuông được không?","en":"With only three side lengths, can the converse of Pythagoras test for a right angle?"}}],
          {"vi":"Kiểm tra theo định lí Pythagore đảo: 16² + 30² = 256 + 900 = 1 156 và 34² = 1 156. Hai vế bằng nhau nên khung tạo góc vuông đối diện thanh 34 cm.","en":"By the converse of Pythagoras: 16² + 30² = 256 + 900 = 1 156 = 34². Thus the frame forms a right angle opposite the 34 cm bar."},
          {"loai":"bang","cot":[{"vi":"Thanh gỗ","en":"Bar"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Thanh 1","en":"Bar 1"},"16 cm"],[{"vi":"Thanh 2","en":"Bar 2"},"30 cm"],[{"vi":"Thanh 3","en":"Bar 3"},"34 cm"]],"alt":{"vi":"Bảng độ dài ba thanh gỗ: 16 cm, 30 cm và 34 cm.","en":"Table of three wooden bars: 16 cm, 30 cm, and 34 cm."}}),
        q("m8-py-apply-tt8", "m8-pythagoras", 2,
          {"vi":"Muốn kiểm tra ba đoạn thẳng dài a, b, c (c dài nhất) có tạo thành tam giác vuông hay không, bước làm nào chuẩn nhất?","en":"To test whether three segments a, b, c (with c longest) form a right-angled triangle, which step is correct?"},
          {"vi":"Tính a² + b² rồi so sánh xem có bằng c² hay không","en":"Compute a² + b² and check whether it equals c²"},
          [{"vi":"Tính a + b rồi so sánh xem có bằng c hay không","en":"Compute a + b and check whether it equals c","loi":{"vi":"Nếu a + b = c thì ba đoạn thẳng có tạo nổi một tam giác không?","en":"If a + b = c, can the three segments even form a triangle?"}},
            {"vi":"Tính a² + c² rồi so sánh xem có bằng b² hay không","en":"Compute a² + c² and check whether it equals b²","loi":{"vi":"Vì c dài nhất nên a² + c² có thể bằng b² không?","en":"Since c is longest, could a² + c² ever equal b²?"}},
            {"vi":"Kiểm tra xem c − b có bằng a hay không","en":"Check whether c − b equals a","loi":{"vi":"Với tam giác vuông 5, 12, 13 thì 13 − 12 có bằng 5 không?","en":"In a 5–12–13 right-angled triangle, does 13 − 12 equal 5?"}}],
          {"vi":"Theo định lí Pythagore đảo, chỉ cần so tổng bình phương hai cạnh ngắn hơn (a² + b²) với bình phương cạnh dài nhất (c²).","en":"By the converse of Pythagoras, compare the sum of squares of the two shorter sides (a² + b²) against the square of the longest side (c²)."}),
        q("m8-sr-right-tt7", "m8-similar-right", 2,
          {"vi":"Trên sân phẳng cùng lúc, một cọc đứng cao 2 m và một cột đèn có bóng nắng như bảng. An tính cột đèn cao 4 m. Kết quả này hợp lí không?","en":"At the same moment on flat ground, a 2 m vertical pole and a lamppost cast the shadows in the table. An calculates the lamppost is 4 m tall. Is this reasonable?"},
          {"vi":"Không hợp lí, vì bóng gấp 4 lần nên cột cao 8 m","en":"Not reasonable, because the shadow is 4 times longer, giving 8 m"},
          [{"vi":"Hợp lí, vì bóng 6 m chia bóng 1,5 m đúng bằng 4","en":"Reasonable, because 6 m divided by 1.5 m equals 4","loi":{"vi":"Thương 6 : 1,5 = 4 là tỉ số phóng đại hay đã là chiều cao tính bằng mét?","en":"Is 6 : 1.5 = 4 the scale factor or already the height in metres?"}},
            {"vi":"Không hợp lí, vì cọc cao hơn bóng nên cột phải dưới 6 m","en":"Not reasonable, because the pole is taller than its shadow, so lamppost is under 6 m","loi":{"vi":"Nếu cọc 2 m cao hơn bóng 1,5 m thì cột đèn phải cao hơn hay thấp hơn bóng 6 m?","en":"If the 2 m pole is taller than its 1.5 m shadow, should the lamppost be taller or shorter than 6 m?"}},
            {"vi":"Không hợp lí, vì cột phải cao 6 + 0,5 = 6,5 m","en":"Not reasonable, because the lamppost should be 6 + 2 − 1.5 = 6.5 m","loi":{"vi":"Hai tam giác vuông đồng dạng giữ nguyên tỉ số hay giữ nguyên hiệu hai cạnh?","en":"Do similar right-angled triangles preserve the ratio or the difference of sides?"}}],
          {"vi":"Bóng cột đèn dài gấp 6 : 1,5 = 4 lần bóng cọc, nên chiều cao cột đèn gấp 4 lần cọc: 2 · 4 = 8 m. An quên nhân với chiều cao cọc 2 m.","en":"The lamppost’s shadow is 6 : 1.5 = 4 times longer, so its height is 2 · 4 = 8 m. An forgot to multiply by the 2 m pole height."},
          {"loai":"bang","cot":[{"vi":"Vật","en":"Object"},{"vi":"Bóng nắng","en":"Shadow"}],"hang":[[{"vi":"Cọc 2 m","en":"2 m pole"},{"vi":"1,5 m","en":"1.5 m"}],[{"vi":"Cột đèn","en":"Lamppost"},"6 m"]],"alt":{"vi":"Bảng độ dài bóng nắng: cọc cao 2 m có bóng 1,5 m; cột đèn có bóng 6 m.","en":"Shadow table: 2 m pole casts 1.5 m shadow; lamppost casts 6 m shadow."}}),
        q("m8-sr-right-tt8", "m8-similar-right", 0,
          {"vi":"Trên sân phẳng có nắng, muốn ước lượng chiều cao cây cau không cần trèo bằng một chiếc cọc thẳng, ta cần đo ba độ dài nào cùng lúc?","en":"On sunny flat ground, to estimate a tall palm tree’s height without climbing using a straight pole, which three lengths must you measure at the same time?"},
          {"vi":"Đo chiều cao cọc, bóng của cọc và bóng của cây cau","en":"Measure the pole’s height, the pole’s shadow, and the tree’s shadow"},
          [{"vi":"Đo chiều cao cọc, khoảng cách từ cọc tới cây và bóng cọc","en":"Measure the pole’s height, distance to the tree, and pole’s shadow","loi":{"vi":"Khoảng cách tuỳ ý từ cọc tới cây có cho biết độ lớn của cây không?","en":"Does an arbitrary distance between the pole and tree tell you the tree’s size?"}},
            {"vi":"Chỉ cần đo bóng của cây cau vào buổi sáng và buổi trưa","en":"Measure only the tree’s shadow in the morning and at noon","loi":{"vi":"Nếu không có vật mốc đã biết chiều cao như chiếc cọc thì có lập được tỉ số không?","en":"Without a reference object of known height, can you find the scale ratio?"}},
            {"vi":"Đo chu vi gốc cây, chiều cao cọc và bóng của cây cau","en":"Measure the trunk circumference, pole’s height, and tree’s shadow","loi":{"vi":"Hai tam giác vuông tạo bởi tia nắng có cạnh nào là chu vi gốc cây không?","en":"Is trunk circumference a side of the right-angled triangles formed by sunlight?"}}],
          {"vi":"Tia nắng song song tạo hai tam giác vuông đồng dạng (cùng góc nhọn). Đo chiều cao cọc, bóng cọc và bóng cây sẽ lập ngay tỉ số tính chiều cao cây.","en":"Parallel sun rays create similar right-angled triangles. Measuring the pole’s height and both shadows immediately gives the tree’s height by proportion."}),
        q("m8-sr-figures-tt7", "m8-similar-right", 3,
          {"vi":"Lưới vẽ hình chữ nhật tô đậm cỡ 2 × 4. Nam thêm 2 ô vào mỗi chiều thành hình 4 × 6 rồi nói hai hình đồng dạng. Nam đúng hay sai?","en":"The grid shows a shaded 2 × 4 rectangle. Nam adds 2 squares to each side to make a 4 × 6 rectangle and says both are similar. Is Nam right or wrong?"},
          {"vi":"Sai, vì tỉ số cạnh đổi từ 2/4 = 1/2 sang 4/6 = 2/3","en":"Wrong, because the side ratio changes from 2/4 = 1/2 to 4/6 = 2/3"},
          [{"vi":"Đúng, vì cả hai đều là hình chữ nhật có bốn góc vuông","en":"Right, because both are rectangles with four right angles","loi":{"vi":"Hình chữ nhật mảnh dài 1 × 10 và hình vuông 4 × 4 có cùng dáng không?","en":"Do a thin 1 × 10 rectangle and a 4 × 4 square have the same shape?"}},
            {"vi":"Đúng, vì cả chiều rộng lẫn chiều dài đều tăng thêm đúng 2 ô","en":"Right, because both width and length increased by the same 2 squares","loi":{"vi":"Từ 2 lên 4 là gấp đôi, còn từ 4 lên 6 có gấp đôi không?","en":"2 to 4 doubles the width; does 4 to 6 double the length?"}},
            {"vi":"Sai, vì hình mới phải giảm đi 2 ô mới đồng dạng được","en":"Wrong, because the new rectangle must shrink by 2 squares to be similar","loi":{"vi":"Giảm chiều rộng 2 ô đi 2 ô thì chiều rộng còn mấy ô?","en":"If you subtract 2 from a width of 2 squares, what width is left?"}}],
          {"vi":"Hai hình chữ nhật đồng dạng khi tỉ số rộng : dài bằng nhau. Ở đây 2 : 4 = 0,5 khác 4 : 6 ≈ 0,67 (muốn đồng dạng với rộng 4 phải có dài 8). Nam sai.","en":"Similar rectangles share the same width-to-length ratio. Here 2 : 4 = 0.5 differs from 4 : 6 (width 4 requires length 8). Nam is wrong."},
          {"loai":"luoi","dong":["####..","####..","......","......"],"alt":{"vi":"Lưới 4 hàng 6 cột, phần tô đậm ở góc trên trái là hình chữ nhật 2 hàng 4 cột.","en":"4-by-6 grid with a shaded 2-by-4 rectangle in the top-left corner."}}),
        q("m8-sr-figures-tt8", "m8-similar-right", 1,
          {"vi":"Muốn kiểm tra hai hình chữ nhật bất kì có đồng dạng với nhau hay không, ta cần so sánh điều gì?","en":"To check whether any two rectangles are similar, what must you compare?"},
          {"vi":"So sánh tỉ số chiều rộng trên chiều dài của hai hình","en":"Compare the width-to-length ratios of the two rectangles"},
          [{"vi":"So sánh hiệu chiều dài trừ chiều rộng của hai hình","en":"Compare the difference between length and width of each rectangle","loi":{"vi":"Hình 1 × 3 và hình 3 × 5 đều có hiệu bằng 2, tỉ số cạnh của chúng có bằng nhau không?","en":"Both 1 × 3 and 3 × 5 have difference 2; are their side ratios equal?"}},
            {"vi":"So sánh chu vi của hai hình xem có bằng nhau không","en":"Compare whether both rectangles have the same perimeter","loi":{"vi":"Hai hình chữ nhật đồng dạng có bắt buộc phải bằng cỡ nhau không?","en":"Must two similar rectangles have the exact same size?"}},
            {"vi":"Chỉ cần kiểm tra cả hai hình đều có bốn góc bằng 90°","en":"Just check that both rectangles have four 90° angles","loi":{"vi":"Mọi hình chữ nhật đều có bốn góc 90°, vậy mọi hình chữ nhật có đều đồng dạng không?","en":"Every rectangle has four 90° angles; are all rectangles similar to each other?"}}],
          {"vi":"Mọi hình chữ nhật đều có sẵn bốn góc 90°, nên chỉ cần so sánh tỉ số chiều rộng : chiều dài. Hai tỉ số bằng nhau thì hai hình đồng dạng.","en":"Since all rectangles share 90° angles, they are similar if and only if their width-to-length ratios match."})
      ]
    },
    {
      id: "toan8-ul-hinh-chop", title: {"vi":"Toán 8 · Ước lượng, thử lại: hình chóp tứ giác đều và hình chóp tam giác đều","en":"Maths 8 · Estimate and check: regular square and triangular pyramids"}, goal: GOAL,
      levels: [
        lv("m8-pm-area", "Tính diện tích xung quanh hình chóp đều", "Lateral area of a regular pyramid"),
        lv("m8-pm-volume", "Dùng công thức thể tích hình chóp đều", "Using the volume formula of a regular pyramid"),
        lv("m8-tp-net", "Nhận ra các mặt và các đoạn trong hình chóp tam giác đều", "Faces and key segments of a regular triangular pyramid"),
        lv("m8-tp-measure", "Tính số bìa và thể tích hình chóp tam giác đều", "Card needed and volume of a regular triangular pyramid")
      ],
      questions: [
        q("m8-pm-area-tt7", "m8-pyramids", 1,
          {"vi":"Bảng ghi số đo một hình chóp tứ giác đều. Hào tính trung đoạn d = 6 cm. Không cần tính hết, Hào tính đúng hay sai?","en":"The table gives measurements of a regular square pyramid. Hao calculates slant height d = 6 cm. Without full calculation, is Hao right or wrong?"},
          {"vi":"Sai, vì trung đoạn là cạnh huyền nên phải lớn hơn 8 cm","en":"Wrong, because slant height d is the hypotenuse and must exceed h = 8 cm"},
          [{"vi":"Đúng, vì trung đoạn d bằng đúng một nửa cạnh đáy 12 cm","en":"Right, because slant height d equals half the 12 cm base side","loi":{"vi":"Đoạn nối tâm đáy tới trung điểm cạnh đáy là a/2 = 6 cm hay là trung đoạn?","en":"Is half the base side (6 cm) the slant height or a leg on the base?"}},
            {"vi":"Đúng, vì trung đoạn nằm xiên nên luôn ngắn hơn chiều cao h","en":"Right, because a slanted segment is always shorter than the height h","loi":{"vi":"Trong tam giác vuông gồm h, a/2 và d, cạnh nào là cạnh huyền dài nhất?","en":"In the right-angled triangle formed by h, a/2, and d, which side is the longest?"}},
            {"vi":"Sai, vì trung đoạn d phải bằng đúng chiều cao h = 8 cm","en":"Wrong, because slant height d must equal the height h = 8 cm","loi":{"vi":"Đường cao hình chóp vuông góc đáy, còn trung đoạn nằm trên mặt bên, chúng có bằng nhau không?","en":"Height is perpendicular to the base while slant height lies on a face; can they be equal?"}}],
          {"vi":"Trung đoạn d là cạnh huyền của tam giác vuông có hai cạnh góc vuông h = 8 cm và a/2 = 6 cm, nên d = 10 cm (luôn lớn hơn h). Hào tính 6 cm là sai.","en":"Slant height d is the hypotenuse for legs h = 8 cm and a/2 = 6 cm, giving d = 10 cm (always greater than h). Hao is wrong."},
          {"loai":"bang","cot":[{"vi":"Yếu tố","en":"Element"},{"vi":"Số đo","en":"Value"}],"hang":[[{"vi":"Cạnh đáy a","en":"Base side a"},"12 cm"],[{"vi":"Chiều cao h","en":"Height h"},"8 cm"]],"alt":{"vi":"Bảng số đo hình chóp tứ giác đều: cạnh đáy a = 12 cm, chiều cao h = 8 cm.","en":"Table for regular square pyramid: base side a = 12 cm, height h = 8 cm."}}),
        q("m8-pm-area-tt8", "m8-pyramids", 3,
          {"vi":"Biết hình chóp tứ giác đều có cạnh đáy a và chiều cao h. Muốn tính diện tích xung quanh, việc nào cần làm trước khi dùng S_xq = p · d?","en":"A regular square pyramid has known base side a and height h. Before using lateral area S = p · d, what must you find first?"},
          {"vi":"Dùng Pythagore với h và a/2 để tính trung đoạn d trước","en":"Use Pythagoras with h and a/2 to compute slant height d first"},
          [{"vi":"Thay thẳng chiều cao h vào vị trí trung đoạn d rồi nhân p","en":"Substitute height h directly for slant height d and multiply by p","loi":{"vi":"Chiều cao h có phải là đường cao của mỗi mặt bên tam giác cân không?","en":"Is the pyramid’s height h the altitude of each triangular side face?"}},
            {"vi":"Dùng Pythagore với h và cả cạnh đáy a để tính trung đoạn d","en":"Use Pythagoras with h and the full base side a to get d","loi":{"vi":"Khoảng cách từ tâm hình vuông đáy tới trung điểm cạnh đáy bằng a hay a/2?","en":"Is the distance from the square’s centre to a side’s midpoint a or a/2?"}},
            {"vi":"Tính diện tích đáy a² rồi nhân với chiều cao h và chia 3","en":"Compute base area a², multiply by height h, and divide by 3","loi":{"vi":"Công thức (1/3) · a² · h tính diện tích xung quanh hay tính thể tích?","en":"Does (1/3) · a² · h compute lateral surface area or volume?"}}],
          {"vi":"Diện tích xung quanh cần trung đoạn d (đường cao mặt bên), không dùng trực tiếp h. Ta tính d từ d² = h² + (a/2)² trước rồi mới nhân nửa chu vi đáy p.","en":"Lateral area requires slant height d, not h directly. First find d from d² = h² + (a/2)², then multiply by half-perimeter p."}),
        q("m8-pm-volume-tt7", "m8-pyramids", 0,
          {"vi":"Biểu đồ ghi thể tích một khối lăng trụ đứng và một khối chóp đều có cùng đáy, cùng chiều cao. An nói: “Số đo trong biểu đồ khớp quy tắc thể tích.” An đúng hay sai?","en":"The chart shows the volumes of a prism and a regular pyramid with the same base and height. An says: “The chart matches the volume rule.” Is An right or wrong?"},
          {"vi":"Đúng, vì thể tích hình chóp 30 cm³ bằng đúng 1/3 của 90 cm³","en":"Right, because the pyramid’s 30 cm³ is exactly 1/3 of 90 cm³"},
          [{"vi":"Sai, vì thể tích hình chóp phải bằng một nửa là 45 cm³","en":"Wrong, because the pyramid’s volume should be half, equal to 45 cm³","loi":{"vi":"Đong nước bằng cốc hình chóp sang cốc lăng trụ cùng đáy, cùng cao cần mấy lần thì đầy?","en":"How many full pyramid cups fill a prism cup with the same base and height?"}},
            {"vi":"Sai, vì cùng đáy và chiều cao thì hai thể tích phải bằng nhau","en":"Wrong, because equal base and height should give equal volumes","loi":{"vi":"Hình chóp thu nhọn lên đỉnh thì chứa được bằng hay ít hơn hình lăng trụ cùng đáy, cùng cao?","en":"Since a pyramid tapers to a point, does it hold as much as or less than the prism?"}},
            {"vi":"Sai, vì hình chóp phải lớn gấp ba lần lăng trụ thành 270 cm³","en":"Wrong, because the pyramid should be three times larger at 270 cm³","loi":{"vi":"Hình chóp nằm gọn bên trong hình lăng trụ cùng đáy, cùng cao thì thể tích lớn hơn hay bé hơn?","en":"If a pyramid fits inside the prism with the same base and height, is its volume larger or smaller?"}}],
          {"vi":"Thể tích hình chóp đều bằng 1/3 thể tích hình lăng trụ có cùng đáy và chiều cao: 90 : 3 = 30 cm³. Biểu đồ khớp hoàn toàn nên An nói đúng.","en":"A regular pyramid’s volume is 1/3 of a prism with the same base and height: 90 : 3 = 30 cm³. An is right."},
          {"loai":"cot","donVi":{"vi":"cm³","en":"cm³"},"vach":15,"cot":[{"nhan":{"vi":"Lăng trụ","en":"Prism"},"so":90},{"nhan":{"vi":"Hình chóp","en":"Pyramid"},"so":30}],"alt":{"vi":"Biểu đồ cột thể tích: khối lăng trụ 90 cm³, khối chóp cùng đáy cùng chiều cao 30 cm³.","en":"Bar chart of volumes: prism is 90 cm³, pyramid with same base and height is 30 cm³."}}),
        q("m8-pm-volume-tt8", "m8-pyramids", 2,
          {"vi":"Một hình chóp tứ giác đều có đáy hình vuông cạnh a và chiều cao h. Cách làm nào cho đúng thể tích của hình chóp?","en":"A regular square pyramid has base side a and height h. Which method gives its correct volume?"},
          {"vi":"Tính diện tích đáy a² nhân với chiều cao h rồi chia cho 3","en":"Multiply base area a² by height h, then divide by 3"},
          [{"vi":"Tính chu vi đáy 4a nhân với chiều cao h rồi chia cho 3","en":"Multiply base perimeter 4a by height h, then divide by 3","loi":{"vi":"Công thức thể tích V = (1/3) · S_đáy · h dùng diện tích đáy hay chu vi đáy?","en":"Does V = (1/3) · BaseArea · h use the base area or the base perimeter?"}},
            {"vi":"Tính diện tích đáy a² nhân thẳng với chiều cao h là xong","en":"Multiply base area a² directly by height h and stop","loi":{"vi":"Tích a² · h là thể tích của hình chóp hay của hình hộp chữ nhật cùng đáy, cùng cao?","en":"Is a² · h the volume of the pyramid or of a rectangular prism with the same base and height?"}},
            {"vi":"Tính diện tích đáy a² nhân với trung đoạn d rồi chia cho 3","en":"Multiply base area a² by slant height d, then divide by 3","loi":{"vi":"Thể tích hình chóp cần chiều cao vuông góc với đáy hay trung đoạn nằm xiên?","en":"Does pyramid volume use the perpendicular height or the slanted slant height?"}}],
          {"vi":"Đáy là hình vuông cạnh a nên S_đáy = a². Thể tích hình chóp là V = (1/3) · a² · h (lấy diện tích đáy nhân chiều cao rồi chia 3).","en":"The square base has area a², so the pyramid’s volume is V = (1/3) · a² · h."}),
        q("m8-tp-net-tt7", "m8-triangular-pyramid", 2,
          {"vi":"Bảng ghi số đo một hình chóp tam giác đều. Bình ghi trung đoạn dài 19 cm. Không cần tính căn bậc hai, Bình ghi đúng hay sai?","en":"The table lists dimensions of a regular triangular pyramid. Binh records the slant height as 19 cm. Without square roots, is Binh right or wrong?"},
          {"vi":"Sai, vì trung đoạn phải ngắn hơn cạnh bên 17 cm","en":"Wrong, because the slant height must be shorter than lateral edge 17 cm"},
          [{"vi":"Đúng, vì trung đoạn nằm giữa mặt bên nên dài hơn cạnh bên","en":"Right, because the slant height runs down the middle, so it is longer than the lateral edge","loi":{"vi":"Từ đỉnh xuống cạnh đáy, đường vuông góc dài hơn hay ngắn hơn đường xiên?","en":"From the top to the base edge, is the perpendicular longer or shorter than a slanted line?"}},
            {"vi":"Sai, vì trung đoạn phải bằng nửa cạnh đáy, tức 8 cm","en":"Wrong, because the slant height must be half the base edge, 8 cm","loi":{"vi":"Hình chóp càng nhọn thì trung đoạn càng dài. Nửa cạnh đáy có dài theo không?","en":"A more pointed pyramid has a longer slant height. Does half the base edge grow too?"}},
            {"vi":"Chưa biết được vì chưa tính căn bậc hai của 17² − 8²","en":"Cannot tell without computing the square root of 17² − 8²","loi":{"vi":"Chỉ cần so sánh 19 cm với cạnh huyền 17 cm đã loại được ngay chưa?","en":"Is comparing 19 cm directly with the 17 cm hypotenuse already enough?"}}],
          {"vi":"Trên mặt bên, trung đoạn là đường cao ứng với cạnh đáy nên ngắn hơn cạnh bên 17 cm (thực tế dài 15 cm). Vì 19 lớn hơn 17 nên Bình ghi sai.","en":"On each lateral face, the slant height is an altitude and must be shorter than the 17 cm lateral edge (it is 15 cm). Thus 19 cm is wrong."},
          {"loai":"bang","cot":[{"vi":"Yếu tố","en":"Dimension"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Cạnh đáy","en":"Base edge"},"16 cm"],[{"vi":"Cạnh bên","en":"Lateral edge"},"17 cm"]],"alt":{"vi":"Bảng kích thước hình chóp tam giác đều: cạnh đáy 16 cm, cạnh bên 17 cm.","en":"Table for a regular triangular pyramid: base edge 16 cm, lateral edge 17 cm."}}),
        q("m8-tp-net-tt8", "m8-triangular-pyramid", 0,
          {"vi":"Có một tấm bìa phẳng gồm bốn tam giác nối cạnh với nhau. Muốn kiểm tra tấm bìa có gấp kín thành hình chóp tam giác đều không, cần xét điều gì?","en":"A flat net has four joined triangles. What must you check to see if it folds into a closed regular triangular pyramid?"},
          {"vi":"Một đáy tam giác đều, ba mặt bên cân bằng nhau, không đè nhau","en":"One equilateral base, three equal isosceles faces, and no overlapping faces"},
          [{"vi":"Chỉ cần đếm đủ 4 tam giác bất kì dính cạnh nhau","en":"Just counting any 4 edge-joined triangles guarantees a closed pyramid","loi":{"vi":"Nếu bốn tam giác đều chụm quanh một đỉnh thì gấp lại có bị đè mặt không?","en":"If four equilateral triangles meet at one vertex, do two faces overlap when folded?"}},
            {"vi":"Cả bốn mặt bắt buộc phải là bốn tam giác đều bằng nhau hết","en":"All four faces must be identical equilateral triangles","loi":{"vi":"Hình chóp tam giác đều có cạnh bên dài hơn cạnh đáy được không?","en":"Can a regular triangular pyramid have lateral edges longer than base edges?"}},
            {"vi":"Chỉ cần kiểm tra tổng diện tích bốn mặt bằng diện tích toàn phần","en":"Just check that the four areas add up to the total surface area","loi":{"vi":"Hai tấm bìa cùng tổng diện tích nhưng ghép lệch vị trí có đều gấp kín được không?","en":"Do two nets with equal total area always fold cleanly regardless of arrangement?"}}],
          {"vi":"Hình khai triển gấp kín được thành hình chóp tam giác đều cần 1 đáy tam giác đều, 3 mặt bên là tam giác cân bằng nhau và bố trí gấp không đè nhau.","en":"A valid net needs an equilateral base, three congruent isosceles lateral faces, and an arrangement that folds without overlapping."}),
        q("m8-tp-measure-tt7", "m8-triangular-pyramid", 3,
          {"vi":"Bảng ghi thông số trên nhãn một khối gỗ hình chóp tam giác đều. Thông số thể tích 540 cm³ ghi trên nhãn có hợp lí không?","en":"The table shows specifications printed on a regular triangular pyramid wooden block. Is the stated volume of 540 cm³ reasonable?"},
          {"vi":"Không hợp lí, vì 540 cm³ chưa nhân thêm hệ số một phần ba","en":"Not reasonable, because 540 cm³ omits the one-third factor"},
          [{"vi":"Hợp lí, vì 36 · 15 bằng đúng 540 cm³","en":"Reasonable, because 36 · 15 equals 540 cm³ exactly","loi":{"vi":"Thể tích hình chóp bằng thể tích lăng trụ cùng đáy, cùng cao hay bằng một phần ba?","en":"Is a pyramid’s volume equal to or one-third of a matching prism’s volume?"}},
            {"vi":"Không hợp lí, vì thể tích phải bằng nửa tích 36 · 15","en":"Not reasonable, because a pyramid’s volume should be half of 36 · 15","loi":{"vi":"Trong công thức thể tích hình chóp, hệ số trước S · h là 1/2 hay 1/3?","en":"In the pyramid volume formula, is the factor before S · h equal to 1/2 or 1/3?"}},
            {"vi":"Chưa kiểm tra được vì chưa biết độ dài cạnh đáy của tam giác","en":"Cannot check without knowing the base triangle’s side length","loi":{"vi":"Đã biết sẵn diện tích đáy 36 cm² và chiều cao 15 cm thì có tính được V không?","en":"With base area 36 cm² and height 15 cm already given, can you compute V?"}}],
          {"vi":"Thể tích hình chóp tam giác đều là V = 1/3 · S · h = 1/3 · 36 · 15 = 180 cm³. Ghi 540 cm³ là quên chia cho 3.","en":"Volume is V = 1/3 · S · h = 1/3 · 36 · 15 = 180 cm³. Writing 540 cm³ misses the factor of one-third."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Item"},{"vi":"Trên nhãn","en":"On label"}],"hang":[[{"vi":"Diện tích đáy","en":"Base area"},{"vi":"36 cm²","en":"36 cm²"}],[{"vi":"Chiều cao","en":"Height"},{"vi":"15 cm","en":"15 cm"}],[{"vi":"Thể tích","en":"Volume"},{"vi":"540 cm³","en":"540 cm³"}]],"alt":{"vi":"Bảng thông số trên nhãn: diện tích đáy 36 cm², chiều cao 15 cm, thể tích ghi 540 cm³.","en":"Table of label data: base area 36 cm², height 15 cm, stated volume 540 cm³."}}),
        q("m8-tp-measure-tt8", "m8-triangular-pyramid", 1,
          {"vi":"Cần tính diện tích bìa làm hộp quà kín đáy dạng hình chóp tam giác đều (bỏ mép dán), đã biết cạnh đáy, trung đoạn và diện tích đáy. Cách nào đúng?","en":"To find cardboard area for a closed regular triangular pyramid box (no tabs), given base edge, slant height, and base area, which method is right?"},
          {"vi":"Lấy nửa chu vi đáy nhân trung đoạn rồi cộng diện tích đáy","en":"Multiply half the base perimeter by slant height, then add base area"},
          [{"vi":"Lấy cả chu vi đáy nhân trung đoạn rồi cộng diện tích đáy","en":"Multiply the full base perimeter by slant height, then add base area","loi":{"vi":"Mỗi mặt bên là hình chữ nhật hay là hình tam giác có hệ số 1/2?","en":"Is each lateral face a rectangle or a triangle with a factor of 1/2?"}},
            {"vi":"Chỉ lấy nửa chu vi đáy nhân trung đoạn mà không cộng đáy","en":"Multiply half the base perimeter by slant height without adding the base","loi":{"vi":"Hộp quà kín đáy có cần cắt thêm tấm bìa cho mặt đáy không?","en":"Does a closed box also need cardboard for its base face?"}},
            {"vi":"Lấy một phần ba diện tích đáy nhân với độ dài trung đoạn","en":"Take one-third of the base area times the slant height","loi":{"vi":"Diện tích đáy nhân độ dài cho ra diện tích bìa (cm²) hay thể tích (cm³)?","en":"Does base area times a length produce cardboard area (cm²) or volume (cm³)?"}}],
          {"vi":"Hộp kín cần diện tích toàn phần bằng diện tích xung quanh (nửa chu vi đáy nhân trung đoạn) cộng với diện tích mặt đáy.","en":"A closed box requires total surface area: lateral area (half base perimeter times slant height) plus base area."})
      ]
    },
    {
      id: "toan8-ul-du-lieu-xac-suat", title: {"vi":"Toán 8 · Ước lượng, thử lại: dữ liệu và xác suất","en":"Maths 8 · Estimate and check: data and probability"}, goal: GOAL,
      levels: [
        lv("m8-dc-collect", "Phân loại dữ liệu và chọn mẫu", "Classifying data and choosing samples"),
        lv("m8-dc-chart", "Đọc và phân tích biểu đồ", "Reading and analysing charts"),
        lv("m8-pr-classic", "Tính xác suất khi các kết quả đồng khả năng", "Probability with equally likely outcomes"),
        lv("m8-pr-experiment", "Tính và dùng xác suất thực nghiệm", "Finding and using experimental probability")
      ],
      questions: [
        q("m8-dc-collect-tt7", "m8-data-charts", 1,
          {"vi":"Biểu đồ tranh ghi môn thể thao yêu thích của các bạn trong câu lạc bộ bóng đá trường. Linh nói: “Kết quả này đại diện cho cả trường.” Linh nói đúng hay sai?","en":"The pictogram shows favourite sports of members in the school football club. Linh says: “This represents the whole school.” Is Linh right or wrong?"},
          {"vi":"Sai, vì mẫu chỉ lấy trong câu lạc bộ bóng đá nên bị lệch","en":"Wrong, because sampling only the football club biases the result"},
          [{"vi":"Đúng, vì khảo sát được tới 32 bạn là đủ lớn cho cả trường","en":"Right, because 32 students is a large enough sample for the school","loi":{"vi":"Hỏi riêng người mê bóng đá thì nhóm bạn không thích bóng đá có được chọn không?","en":"If you ask only football club members, are non-football fans represented?"}},
            {"vi":"Đúng, vì biểu đồ tranh có đủ ba môn thể thao khác nhau","en":"Right, because the pictogram lists three different sports","loi":{"vi":"Liệt kê nhiều lựa chọn có sửa được việc chọn sai nhóm người hỏi không?","en":"Does offering three options fix a biased group of respondents?"}},
            {"vi":"Sai, vì biểu đồ tranh có nửa hình nên số liệu không hợp lệ","en":"Wrong, because half an icon makes the pictogram data invalid","loi":{"vi":"Mỗi hình ứng 4 bạn thì nửa hình biểu diễn đúng 2 bạn hay là sai?","en":"When one icon equals 4 students, is half an icon validly 2 students?"}}],
          {"vi":"Mẫu khảo sát chỉ gồm thành viên câu lạc bộ bóng đá nên thiên lệch hẳn về bóng đá, không đại diện cho sở thích của toàn trường.","en":"Surveying only football club members strongly biases results towards football, so the sample does not represent the whole school."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"bạn","en":"students"},"hang":[{"nhan":{"vi":"Bóng đá","en":"Football"},"soHinh":6},{"nhan":{"vi":"Cầu lông","en":"Badminton"},"soHinh":1.5},{"nhan":{"vi":"Bơi lội","en":"Swimming"},"soHinh":0.5}],"alt":{"vi":"Biểu đồ tranh (mỗi hình ứng 4 bạn): Bóng đá 6 hình, Cầu lông 1,5 hình, Bơi lội 0,5 hình.","en":"Pictogram (each icon = 4 students): Football 6 icons, Badminton 1.5 icons, Swimming 0.5 icons."}}),
        q("m8-dc-collect-tt8", "m8-data-charts", 3,
          {"vi":"Trường muốn khảo sát thời gian tự học buổi tối của học sinh cả bốn khối 6, 7, 8, 9. Cách chọn mẫu nào bảo đảm tính đại diện?","en":"A school wants to survey evening study time across Years 6 to 9. Which sampling method ensures representation?"},
          {"vi":"Chọn ngẫu nhiên học sinh từ đủ cả bốn khối 6, 7, 8, 9","en":"Randomly sample students across Years 6 to 9"},
          [{"vi":"Chỉ hỏi học sinh khối 9 vì các anh chị học nhiều nhất","en":"Ask only Year 9 students since they study the most","loi":{"vi":"Nếu chỉ hỏi khối 9 thì thói quen học của khối 6, 7, 8 có góp mặt không?","en":"If only Year 9 is surveyed, are Years 6, 7, and 8 represented?"}},
            {"vi":"Chỉ hỏi các bạn đang ngồi trong thư viện sau giờ tan học","en":"Ask only students sitting in the library after school","loi":{"vi":"Các bạn ở lại thư viện thường tự học nhiều hơn hay giống mức chung cả trường?","en":"Do students staying in the library study more than the school average?"}},
            {"vi":"Chỉ hỏi mười bạn đạt giải cao nhất trong kì thi học sinh giỏi","en":"Ask only the ten top scorers in the academic contest","loi":{"vi":"Nhóm mười bạn thi học sinh giỏi có đại diện cho mặt bằng chung không?","en":"Do ten top contest winners reflect the typical student across the school?"}}],
          {"vi":"Để mẫu đại diện cho cả bốn khối, cần chọn ngẫu nhiên học sinh từ đủ cả bốn khối thay vì khoanh vùng một nhóm đặc thù.","en":"To represent all four year groups fairly, sample randomly across Years 6 to 9 instead of picking one narrow subgroup."}),
        q("m8-dc-chart-tt7", "m8-data-charts", 0,
          {"vi":"Biểu đồ ghi số sách một hiệu sách bán trong bốn quý (giả sử). Hải nói: “Riêng quý 4 đã bán hơn một phần ba số sách cả năm.” Hải nói đúng hay sai?","en":"The chart shows the books a shop sold in four quarters (made up). Hai says, “Quarter 4 alone sold more than a third of the year’s books.” Is Hai right or wrong?"},
          {"vi":"Đúng, vì ba quý kia cộng lại chưa bằng hai lần quý 4","en":"Right, because the other three together are less than twice quarter 4"},
          [{"vi":"Đúng, vì cột quý 4 là cột cao nhất trong bốn cột","en":"Right, because the quarter 4 bar is the tallest of the four","loi":{"vi":"Bốn cột 9, 10, 10, 11: cột cao nhất có hơn một phần ba tổng không?","en":"With bars of 9, 10, 10 and 11, is the tallest more than a third of the total?"}},
            {"vi":"Sai, vì có bốn quý nên mỗi quý chỉ là một phần tư","en":"Wrong, because there are four quarters, so each is just a quarter of it","loi":{"vi":"Bốn cột có cao bằng nhau không?","en":"Are the four bars equally tall?"}},
            {"vi":"Sai, vì quý 4 còn chưa bằng một nửa số sách cả năm","en":"Wrong, because quarter 4 is not even half of the year’s books","loi":{"vi":"Một nửa và một phần ba của cùng một số, phần nào lớn hơn?","en":"Which is bigger, a half or a third of the same number?"}}],
          {"vi":"Ba quý đầu bán 120 + 180 + 150 = 450 cuốn, ít hơn 2 · 240 = 480. Vậy quý 4 chiếm hơn một phần ba: 240 trên 690.","en":"The first three sold 120 + 180 + 150 = 450 books, less than 2 · 240 = 480. So quarter 4 is more than a third: 240 out of 690."},
          {"loai":"cot","donVi":{"vi":"cuốn","en":"books"},"cot":[{"nhan":{"vi":"Quý 1","en":"Q1"},"so":120},{"nhan":{"vi":"Quý 2","en":"Q2"},"so":180},{"nhan":{"vi":"Quý 3","en":"Q3"},"so":150},{"nhan":{"vi":"Quý 4","en":"Q4"},"so":240}],"alt":{"vi":"Biểu đồ cột số sách bán ra: Quý 1 là 120, Quý 2 là 180, Quý 3 là 150, Quý 4 là 240 cuốn.","en":"Bar chart of books sold: Q1 is 120, Q2 is 180, Q3 is 150, Q4 is 240 books."},"vach":30}),
        q("m8-dc-chart-tt8", "m8-data-charts", 2,
          {"vi":"Một gia đình muốn biểu diễn tỉ lệ phần trăm các khoản chi tiêu trong tổng ngân sách tháng. Chọn loại biểu đồ nào phù hợp nhất?","en":"A family wants to show the percentage share of each expense in its monthly budget. Which chart type fits best?"},
          {"vi":"Biểu đồ hình quạt tròn để thấy rõ tỉ trọng từng khoản","en":"A pie chart to clearly show each category’s percentage share"},
          [{"vi":"Biểu đồ đoạn thẳng nối các khoản chi theo bảng chữ cái","en":"A line graph linking expense categories in alphabetical order","loi":{"vi":"Biểu đồ đoạn thẳng dùng cho biến đổi theo thời gian hay các mục độc lập?","en":"Are line graphs meant for trends over time or unrelated categories?"}},
            {"vi":"Biểu đồ đoạn thẳng kép để so sánh một tháng duy nhất","en":"A double line graph to display a single month","loi":{"vi":"Chỉ có một tập số liệu trong một tháng thì vẽ hai đường để làm gì?","en":"With only one month’s single dataset, what would a second line show?"}},
            {"vi":"Biểu đồ cột kép vì mỗi khoản chi chỉ có một số phần trăm","en":"A double bar chart because each expense has one percentage","loi":{"vi":"Mỗi khoản chỉ có một giá trị thì có cần ghép cặp hai cột cạnh nhau không?","en":"If each category has only one value, do you need paired double bars?"}}],
          {"vi":"Biểu đồ hình quạt tròn thích hợp nhất để biểu diễn tỉ lệ phần trăm của từng bộ phận hợp thành một tổng thể 100%.","en":"A pie chart is best suited for showing how percentage parts make up a 100% whole."}),
        q("m8-pr-classic-tt7", "m8-probability", 2,
          {"vi":"Biểu đồ ghi số viên bi cùng cỡ ba màu trong hộp. Lâm nói: “Có 3 màu nên xác suất rút ngẫu nhiên trúng bi xanh là 1/3.” Lâm nói đúng hay sai?","en":"The chart shows same-sized marbles of three colours in a box. Lam says: “There are 3 colours, so the probability of drawing blue is 1/3.” Is Lam right or wrong?"},
          {"vi":"Sai, vì số bi các màu không bằng nhau nên không đồng khả năng","en":"Wrong, because the colours have unequal counts and are not equally likely"},
          [{"vi":"Đúng, vì mỗi lần rút chỉ có thể ra 1 trong 3 màu","en":"Right, because each draw can only produce 1 of the 3 colours","loi":{"vi":"Trong hộp có tới 9 bi xanh nhưng chỉ 3 bi vàng, khả năng rút hai màu có như nhau không?","en":"With 9 blue marbles and only 3 yellow, are both colours equally likely?"}},
            {"vi":"Sai, vì xác suất trúng bi xanh phải là 9 : 9 = 1","en":"Wrong, because the probability of blue must be 9 : 9 = 1","loi":{"vi":"Trong hộp còn có bi đỏ và bi vàng, rút trúng bi xanh có chắc chắn 100% không?","en":"Since red and yellow marbles are also in the box, is drawing blue guaranteed?"}},
            {"vi":"Đúng, vì 9 chia hết cho 3 màu nên xác suất là 1/3","en":"Right, because 9 divides by 3 colours to give 1/3","loi":{"vi":"Nếu mỗi màu chiếm một phần ba thì ba cột có phải cao bằng nhau không?","en":"If each colour were a third of the box, would the three bars be equally tall?"}}],
          {"vi":"Chỉ từng viên bi mới đồng khả năng (tổng 6 + 9 + 3 = 18 viên), nên xác suất rút bi xanh là 9/18 = 1/2, không phải 1/3. Lâm nói sai.","en":"Individual marbles are equally likely (18 in total), so drawing blue has probability 9/18 = 1/2, not 1/3. Lam is wrong."},
          {"loai":"cot","donVi":{"vi":"viên","en":"marbles"},"vach":3,"cot":[{"nhan":{"vi":"Đỏ","en":"Red"},"so":6},{"nhan":{"vi":"Xanh","en":"Blue"},"so":9},{"nhan":{"vi":"Vàng","en":"Yellow"},"so":3}],"alt":{"vi":"Biểu đồ cột số bi trong hộp: Đỏ 6 viên, Xanh 9 viên, Vàng 3 viên.","en":"Bar chart of marbles in the box: 6 Red, 9 Blue, 3 Yellow."}}),
        q("m8-pr-classic-tt8", "m8-probability", 0,
          {"vi":"Rút ngẫu nhiên một thẻ từ 20 thẻ cùng cỡ đánh số 1 đến 20. Muốn tính xác suất rút được số chia hết cho 4, ta chọn cách nào?","en":"One card is drawn at random from 20 identical cards numbered 1 to 20. How do you find the probability of drawing a multiple of 4?"},
          {"vi":"Đếm các số chia hết cho 4 từ 1 đến 20, chia 20","en":"Count the multiples of 4 from 1 to 20, then divide by 20"},
          [{"vi":"Lấy số 4 chia thẳng cho tổng 20 thẻ để được 4/20","en":"Divide 4 directly by 20 cards to get 4/20","loi":{"vi":"Từ 1 đến 20 có mấy số chia hết cho 4: 4 số hay 5 số?","en":"How many multiples of 4 lie between 1 and 20: 4 or 5?"}},
            {"vi":"Đếm số chia hết cho 4 rồi chia cho số thẻ còn lại","en":"Divide the count of multiples of 4 by the count of non-multiples","loi":{"vi":"Mẫu số của công thức xác suất là tổng số kết quả có thể hay số kết quả bất lợi?","en":"Is the denominator of probability the total outcomes or the unfavourable ones?"}},
            {"vi":"Rút thử 4 lần rồi đếm số lần ra bội của 4","en":"Draw 4 times and divide how many multiples of 4 appear by 4","loi":{"vi":"Chỉ rút 4 lần có cho ra xác suất lí thuyết chính xác của hộp 20 thẻ không?","en":"Does drawing just 4 times give the exact theoretical probability?"}}],
          {"vi":"Các số chia hết cho 4 là 4, 8, 12, 16, 20 (5 kết quả thuận lợi) trên 20 thẻ đồng khả năng, nên xác suất là 5/20 = 1/4.","en":"There are 5 multiples of 4 (4, 8, 12, 16, 20) among 20 equally likely cards, giving probability 5/20 = 1/4."}),
        q("m8-pr-experiment-tt7", "m8-probability", 3,
          {"vi":"Bảng ghi số lần ném bóng trúng rổ của hai lớp trong buổi tập. Minh chỉ nhìn cột số lần trúng rồi kết luận lớp 8A ném chuẩn hơn 8B. Kết luận này hợp lí không?","en":"The table records basketball shots made by two classes. Looking only at hits, Minh concludes class 8A shoots more accurately than 8B. Is this reasonable?"},
          {"vi":"Không hợp lí, vì tỉ lệ trúng của 8B (0,8) cao hơn 8A (0,6)","en":"Not reasonable, because 8B’s hit rate of 0.8 beats 8A’s 0.6"},
          [{"vi":"Hợp lí, vì lớp 8A ném trúng 36 quả nhiều hơn 32 quả","en":"Reasonable, because 8A made 36 shots compared to 32 for 8B","loi":{"vi":"Hai lớp có thực hiện cùng một tổng số lượt ném hay khác nhau?","en":"Did the two classes take the same total number of shots or different totals?"}},
            {"vi":"Hợp lí, vì lớp 8A ném nhiều lượt hơn nên đáng tin hơn","en":"Reasonable, because 8A took more shots, making its accuracy higher","loi":{"vi":"Ném nhiều lượt hơn có đồng nghĩa với tỉ lệ ném trúng cao hơn không?","en":"Does taking more shots automatically mean a higher hit rate?"}},
            {"vi":"Không hợp lí, vì hai lớp có tỉ lệ ném trúng ngang bằng nhau","en":"Not reasonable, because both classes have the exact same hit rate","loi":{"vi":"Tính hai thương 36 : 60 và 32 : 40 xem chúng có bằng nhau không?","en":"Compute 36 : 60 and 32 : 40; are the two ratios equal?"}}],
          {"vi":"Xác suất thực nghiệm ném trúng của 8A là 36 : 60 = 0,6, còn của 8B là 32 : 40 = 0,8. Vì 0,8 lớn hơn 0,6 nên kết luận của Minh không hợp lí.","en":"The empirical hit rate is 36 : 60 = 0.6 for 8A versus 32 : 40 = 0.8 for 8B. Since 0.8 exceeds 0.6, Minh’s conclusion is wrong."},
          {"loai":"bang","cot":[{"vi":"Lớp","en":"Class"},{"vi":"Trúng","en":"Hits"},{"vi":"Tổng lượt","en":"Tries"}],"hang":[["8A","36","60"],["8B","32","40"]],"alt":{"vi":"Bảng ném bóng: lớp 8A trúng 36 trên 60 lượt, lớp 8B trúng 32 trên 40 lượt.","en":"Shooting table: class 8A made 36 of 60 shots, class 8B made 32 of 40 shots."}}),
        q("m8-pr-experiment-tt8", "m8-probability", 1,
          {"vi":"Xưởng muốn ước lượng tỉ lệ gói bánh lỗi trong lô 10 000 gói bằng xác suất thực nghiệm. Cách lấy mẫu nào đáng tin nhất?","en":"A bakery wants to estimate the defect rate in a batch of 10 000 biscuit packs using empirical probability. Which sampling plan is most reliable?"},
          {"vi":"Chọn ngẫu nhiên mẫu lớn như 400 gói từ nhiều thùng khác nhau","en":"Randomly inspect a large sample like 400 packs across many cartons"},
          [{"vi":"Chỉ kiểm tra 5 gói trên cùng của thùng đầu tiên cho nhanh","en":"Inspect just 5 packs from the top of the first carton","loi":{"vi":"Nếu chỉ kiểm tra 5 gói mà có 1 gói lỗi thì tỉ lệ nhảy vọt bao nhiêu phần trăm?","en":"With only 5 packs, how much does a single faulty pack swing the rate?"}},
            {"vi":"Chỉ chọn những gói nhìn bên ngoài đã bị rách vỏ để đếm","en":"Pick only packs that already look torn on the outside to count","loi":{"vi":"Nếu chỉ nhặt gói rách thì tỉ lệ lỗi ước lượng sẽ ra gần 100%, có đúng thực tế không?","en":"Picking only torn packs makes the defect rate near 100%; is that fair?"}},
            {"vi":"Không cần kiểm tra, lấy luôn xác suất 1/2 vì có hai khả năng","en":"Skip testing and use 1/2 since a pack is either faulty or good","loi":{"vi":"Trong sản xuất thực tế, khả năng gói lỗi và gói đạt có bằng nhau 50–50 không?","en":"In real manufacturing, are faulty and good packs equally likely at 50–50?"}}],
          {"vi":"Mẫu kiểm tra cần đủ lớn và lấy ngẫu nhiên khắp lô hàng để xác suất thực nghiệm k/n ổn định và phản ánh sát tỉ lệ thật.","en":"A large, random sample spread across the batch makes k/n stable and close to the true defect rate."})
      ]
    },
    {
      id: "toan8-ul-khi-hau-lai-kep", title: {"vi":"Toán 8 · Ước lượng, thử lại: biểu đồ khí hậu và lãi kép","en":"Maths 8 · Estimate and check: climate charts and compound interest"}, goal: GOAL,
      levels: [
        lv("m8-cc-read", "Đọc biểu đồ có hai trục và đổi thang", "Reading charts with two axes and different scales"),
        lv("m8-cc-decide", "Dùng số liệu khí hậu để so sánh và quyết định", "Using climate data to compare and decide"),
        lv("m8-ci-formula", "Lập phép tính lãi kép theo kì hạn", "Setting up compound interest for each term"),
        lv("m8-ci-growth", "Dùng phép tăng, giảm đều theo phần trăm", "Using steady percentage growth and decay")
      ],
      questions: [
        q("m8-cc-read-tt7", "m8-climate-charts", 1,
          {"vi":"Biểu đồ cột ghi lượng mưa 4 tháng tại trạm M (trục đứng 0–350 mm). Nếu giữ khung vẽ, đổi trục thành 0–700 mm, Huy nói: “Cột tháng 7 thấp còn một nửa nhưng vẫn là 280 mm.” Huy nói đúng hay sai?","en":"The bar chart shows 4-month rainfall at station M (axis 0–350 mm). Keeping the frame height and changing the axis to 0–700 mm, Huy says: “July’s bar halves in height yet stays 280 mm.” Is Huy right or wrong?"},
          {"vi":"Đúng, vì đổi thang trục chỉ đổi chiều cao vẽ, không đổi số liệu","en":"Right, rescaling alters bar height, not the actual data"},
          [{"vi":"Sai, vì cột thấp còn một nửa nên lượng mưa giảm còn 140 mm","en":"Wrong, because halving bar height halves rainfall to 140 mm","loi":{"vi":"Thay đổi vạch chia trên giấy vẽ có làm lượng mưa ngoài trời thay đổi không?","en":"Does changing tick marks on a chart alter the actual rainfall measured?"}},
            {"vi":"Sai, vì đổi trục lên 700 mm thì cột tháng 7 cao gấp đôi","en":"Wrong, because stretching the axis to 700 mm doubles the bar height","loi":{"vi":"Cùng khung cao như cũ mà trục chứa tới 700 mm thì 280 mm chiếm phần nhỏ hay lớn hơn?","en":"In the same frame height, does 280 mm take a smaller or larger share of 700 mm?"}},
            {"vi":"Sai, vì cột tháng 7 vẫn giữ nguyên chiều cao như hình ban đầu","en":"Wrong, because July’s bar keeps its original drawn height","loi":{"vi":"Vị trí mốc 280 mm trên thang 0–700 mm có còn cao bằng trên thang 0–350 mm không?","en":"Is 280 mm at the same height on a 0–700 mm axis as on a 0–350 mm axis?"}}],
          {"vi":"Tăng thang trục gấp đôi trên cùng khung vẽ làm mọi cột thấp còn một nửa, nhưng giá trị lượng mưa tháng 7 vẫn giữ nguyên là 280 mm.","en":"Doubling the axis range in the same frame halves every bar’s height, while July’s rainfall stays 280 mm."},
          {"loai":"cot","donVi":{"vi":"mm","en":"mm"},"cot":[{"nhan":{"vi":"Tháng 5","en":"May"},"so":140},{"nhan":{"vi":"Tháng 6","en":"Jun"},"so":210},{"nhan":{"vi":"Tháng 7","en":"Jul"},"so":280},{"nhan":{"vi":"Tháng 8","en":"Aug"},"so":350}],"alt":{"vi":"Biểu đồ cột lượng mưa trạm M: Tháng 5 là 140, Tháng 6 là 210, Tháng 7 là 280, Tháng 8 là 350 mm.","en":"Bar chart of rainfall at station M: May 140, Jun 210, Jul 280, Aug 350 mm."},"vach":70}),
        q("m8-cc-read-tt8", "m8-climate-charts", 3,
          {"vi":"Cần đặt hai biểu đồ cột lượng mưa của hai thành phố cạnh nhau để so sánh trực quan từng tháng. Bước chuẩn bị bắt buộc là gì?","en":"You place two cities’ monthly rainfall bar charts side by side for visual comparison. What preparation step is mandatory?"},
          {"vi":"Dùng cùng thang đo trục đứng và đủ cao cho cột lớn nhất","en":"Use the same vertical scale high enough for the tallest bar"},
          [{"vi":"Cho mỗi biểu đồ dừng trục đứng ở cột cao nhất của riêng nó","en":"Cap each chart’s vertical axis at its own tallest bar","loi":{"vi":"Nếu hai trục khác thang thì hai cột cao bằng nhau có chắc cùng số mm không?","en":"With different scales, do two equally tall bars represent the same rainfall?"}},
            {"vi":"Cắt bỏ phần trục dưới 50 mm để các cột chênh nhau rõ hơn","en":"Start the vertical axis at 50 mm to exaggerate differences","loi":{"vi":"Trục đứng không bắt đầu từ 0 thì tỉ lệ chiều cao hai cột còn đúng không?","en":"If the vertical axis does not start at 0, are bar height ratios still accurate?"}},
            {"vi":"Đổi một biểu đồ sang đơn vị xăng-ti-mét để nhìn cho gọn số","en":"Convert one chart to centimetres so its numbers look smaller","loi":{"vi":"Hai biểu đồ khác đơn vị đo thì có so thẳng chiều cao cột được không?","en":"Can you compare bar heights directly when the two charts use different units?"}}],
          {"vi":"Để so sánh trực quan chính xác, hai trục đứng phải có cùng đơn vị, bắt đầu từ 0, cùng thang chia và đủ cao cho cột lớn nhất cả hai nơi.","en":"Accurate visual comparison requires matching units, a shared zero-based vertical scale, and headroom for the tallest bar in either city."}),
        q("m8-cc-decide-tt7", "m8-climate-charts", 0,
          {"vi":"Bảng ghi trung bình 30 năm của một điểm du lịch. Một bạn khẳng định: “Đi ngày 10 tháng 2 chắc chắn không gặp mưa.” Khẳng định này hợp lí không?","en":"The table shows 30-year averages for a resort (hypothetical). A student claims: “Visiting on 10 February guarantees no rain.” Is this claim reasonable?"},
          {"vi":"Không hợp lí, vì trung bình 30 năm không chắc chắn cho một ngày","en":"Not reasonable; 30-year averages never guarantee one day"},
          [{"vi":"Hợp lí, vì 18 mm rất ít nên cả tháng đều tạnh","en":"Reasonable, because 18 mm is so little that every day stays dry","loi":{"vi":"Lượng mưa trung bình 18 mm có bằng 0 mm không?","en":"Does an average rainfall of 18 mm equal 0 mm?"}},
            {"vi":"Hợp lí, vì tháng 2 vừa mát nhất vừa ít mưa nhất trong bảng","en":"Reasonable, because February is both the coolest and driest month","loi":{"vi":"Ít mưa nhất trong bốn tháng có nghĩa là không bao giờ có mưa không?","en":"Does being the driest of four months mean it never rains at all?"}},
            {"vi":"Không hợp lí, vì 24 °C thấp nên chắc chắn sẽ mưa","en":"Not reasonable, because 24 °C is cool so it must rain","loi":{"vi":"Nhiệt độ mát 24 °C có bắt buộc phải đi kèm trời mưa không?","en":"Does a mild temperature of 24 °C automatically mean rain?"}}],
          {"vi":"Số liệu 18 mm là trung bình nhiều năm của cả tháng 2, cho thấy tháng 2 thường khô ráo nhưng không thể khẳng định chắc chắn thời tiết một ngày cụ thể.","en":"18 mm is a 30-year monthly average showing February is usually dry, not a guarantee for any single day."},
          {"loai":"bang","cot":[{"vi":"Tháng","en":"Month"},{"vi":"Mưa (mm)","en":"Rain (mm)"},{"vi":"Nhiệt độ","en":"Temp"}],"hang":[[{"vi":"Tháng 2","en":"Feb"},"18","24 °C"],[{"vi":"Tháng 5","en":"May"},"165","31 °C"],[{"vi":"Tháng 8","en":"Aug"},"290","32 °C"],[{"vi":"Tháng 11","en":"Nov"},"42","26 °C"]],"alt":{"vi":"Bảng trung bình 30 năm: Tháng 2 (18 mm, 24 °C), Tháng 5 (165 mm, 31 °C), Tháng 8 (290 mm, 32 °C), Tháng 11 (42 mm, 26 °C).","en":"30-year averages table: Feb (18 mm, 24 °C), May (165 mm, 31 °C), Aug (290 mm, 32 °C), Nov (42 mm, 26 °C)."}}),
        q("m8-cc-decide-tt8", "m8-climate-charts", 2,
          {"vi":"Ban tổ chức muốn chọn tháng chạy ngoài trời vừa mát (dưới 27 °C) vừa ít mưa (dưới 50 mm) từ bảng khí hậu 12 tháng. Cách lọc nào đúng?","en":"Organisers want a month for an outdoor run that is both under 27 °C and under 50 mm of rain from a 12-month table. Which filter is right?"},
          {"vi":"Chỉ giữ lại các tháng thoả đồng thời cả hai điều kiện","en":"Keep only months that satisfy both conditions together"},
          [{"vi":"Tính trung bình 12 tháng rồi so với mốc 27 °C và 50 mm","en":"Average all 12 months and check if the averages are under both limits","loi":{"vi":"Trung bình cả năm đạt yêu cầu thì tháng 7 nóng 34 °C có đạt không?","en":"If the yearly average passes, does a 34 °C July also pass?"}},
            {"vi":"Chọn tháng nào chỉ cần đạt một trong hai điều kiện là được","en":"Pick any month that meets at least one of the two limits","loi":{"vi":"Tháng mát 25 °C nhưng mưa 300 mm có hợp để chạy ngoài trời không?","en":"Would a 25 °C month with 300 mm of rain suit an outdoor run?"}},
            {"vi":"Chọn tháng ít mưa nhất mà không cần kiểm tra cột nhiệt độ","en":"Pick the driest month without checking the temperature column","loi":{"vi":"Tháng ít mưa nhất có thể bị nóng trên 30 °C không?","en":"Could the driest month still have temperatures above 30 °C?"}}],
          {"vi":"Yêu cầu “vừa mát vừa ít mưa” đòi hỏi kiểm tra từng tháng và chỉ giữ lại các tháng thoả đồng thời cả hai mốc dưới 27 °C và dưới 50 mm.","en":"Meeting both criteria requires checking each month individually and keeping only those under 27 °C and under 50 mm."}),
        q("m8-ci-formula-tt7", "m8-compound-interest", 2,
          {"vi":"Bảng ghi thông tin một sổ tiết kiệm giả sử (lãi nhập vốn sau mỗi kì). Nhi viết phép tính tổng tiền nhận được là 200 · 1,04⁶. Nhi viết đúng hay sai?","en":"The table shows a hypothetical savings account (interest compounded each term). Nhi writes 200 · 1.04⁶ for the final amount. Is Nhi right or wrong?"},
          {"vi":"Đúng, vì mỗi kì 4 tháng lãi 4% và 2 năm có 6 kì","en":"Right, because each 4-month term earns 4% across 6 terms"},
          [{"vi":"Sai, vì gửi 2 năm nên số mũ chỉ là 2 thay vì 6","en":"Wrong, because 2 years means the exponent is 2 instead of 6","loi":{"vi":"Với kì hạn 4 tháng thì trong 2 năm lãi được nhập vốn mấy lần?","en":"With a 4-month term, how many times is interest compounded in 2 years?"}},
            {"vi":"Sai, vì lãi suất 12%/năm nên cơ số phải là 1,12","en":"Wrong, because 12% per year means the base must be 1.12","loi":{"vi":"Một kì 4 tháng có được hưởng trọn mức lãi suất của cả năm không?","en":"Does a 4-month term earn the entire annual interest rate?"}},
            {"vi":"Sai, vì phải lấy 200 nhân với (1 + 0,04 · 6) mới đúng","en":"Wrong, because you should compute 200 · (1 + 0.04 · 6)","loi":{"vi":"Phép tính 200 · (1 + 0,04 · 6) là lãi đơn hay lãi kép?","en":"Does 200 · (1 + 0.04 · 6) calculate simple interest or compound interest?"}}],
          {"vi":"Một năm có 12 : 4 = 3 kì nên mỗi kì lãi 12% : 3 = 4% (nhân 1,04). Trong 2 năm có 2 · 3 = 6 kì, nên 200 · 1,04⁶ là đúng.","en":"One year has 12 : 4 = 3 terms, giving 4% per term (factor 1.04). Two years have 6 terms, so 200 · 1.04⁶ is right."},
          {"loai":"bang","cot":[{"vi":"Thông tin","en":"Item"},{"vi":"Giá trị","en":"Value"}],"hang":[[{"vi":"Tiền vốn","en":"Principal"},{"vi":"200 triệu đồng","en":"200 million dong"}],[{"vi":"Lãi suất năm","en":"Annual rate"},"12%"],[{"vi":"Kì hạn","en":"Term"},{"vi":"4 tháng","en":"4 months"}],[{"vi":"Thời gian gửi","en":"Duration"},{"vi":"2 năm","en":"2 years"}]],"alt":{"vi":"Bảng sổ tiết kiệm: vốn 200 triệu đồng, lãi suất 12%/năm, kì hạn 4 tháng, gửi 2 năm.","en":"Savings table: principal 200 million dong, rate 12% per year, 4-month term, 2 years."}}),
        q("m8-ci-formula-tt8", "m8-compound-interest", 0,
          {"vi":"Giả sử gửi vốn P theo lãi kép, biết lãi suất ghi theo năm, kì hạn 3 tháng trong t năm. Bước đổi đầu tiên trước khi thay vào công thức là gì?","en":"Principal P earns compound interest with an annual rate, 3-month term, for t years. What is the first conversion step?"},
          {"vi":"Chia lãi suất năm cho 4 và nhân số năm t với 4","en":"Divide the annual rate by 4 and multiply t years by 4"},
          [{"vi":"Chia lãi suất năm cho 3 và nhân số năm t với 3","en":"Divide the annual rate by 3 and multiply t years by 3","loi":{"vi":"Một năm 12 tháng chia thành bao nhiêu kì hạn 3 tháng?","en":"How many 3-month terms fit into a 12-month year?"}},
            {"vi":"Giữ nguyên lãi suất năm và chỉ nhân số năm t với 4","en":"Keep the annual rate unchanged and only multiply t by 4","loi":{"vi":"Nếu giữ nguyên lãi suất cả năm cho từng quý thì mỗi năm tính lãi mấy lần?","en":"If you use the full annual rate each quarter, how many years’ interest is charged per year?"}},
            {"vi":"Chia lãi suất năm cho 12 và giữ nguyên số năm t","en":"Divide the annual rate by 12 and keep t years unchanged","loi":{"vi":"Đơn vị của lãi suất kì và số kì có đang khớp cùng một kì hạn không?","en":"Do a monthly rate and a count in years match the same compounding period?"}}],
          {"vi":"Một năm có 12 : 3 = 4 kì hạn 3 tháng. Do đó cần chia lãi suất năm cho 4 để ra lãi suất một kì và nhân t với 4 để ra tổng số kì.","en":"There are 12 : 3 = 4 three-month terms per year, so divide the annual rate by 4 and multiply t by 4."}),
        q("m8-ci-growth-tt7", "m8-compound-interest", 3,
          {"vi":"Bảng ghi số cây rừng (nghìn cây) ở một khu bảo tồn qua bốn năm liên tiếp. Nhận xét nào đúng về quy luật tăng này?","en":"The table shows forest tree counts (thousands) over four consecutive years (hypothetical). Which statement describes this growth correctly?"},
          {"vi":"Tăng kiểu lãi kép với cùng tỉ lệ 20% mỗi năm","en":"Compound-style growth increasing by 20% each year"},
          [{"vi":"Tăng kiểu cộng đều vì mỗi năm đều tăng thêm 10 nghìn cây","en":"Linear growth adding a fixed 10 thousand trees every year","loi":{"vi":"Hiệu 72 − 60 và 86,4 − 72 có bằng 10 nghìn cây không?","en":"Do 72 − 60 and 86.4 − 72 equal 10 thousand trees?"}},
            {"vi":"Không theo quy luật đều vì mức tăng mỗi năm lại lớn hơn","en":"Not a uniform pattern because the yearly gain keeps rising","loi":{"vi":"Khi chia mỗi số cho số liền trước, các thương có bằng nhau không?","en":"When you divide each number by the previous one, are the ratios equal?"}},
            {"vi":"Tăng kiểu lãi kép với cùng tỉ lệ 10% mỗi năm","en":"Compound-style growth increasing by 10% each year","loi":{"vi":"Thương 60 : 50 bằng 1,1 hay bằng 1,2?","en":"Does 60 : 50 equal 1.1 or 1.2?"}}],
          {"vi":"Thử thương hai số liên tiếp: 60 : 50 = 1,2; 72 : 60 = 1,2; 86,4 : 72 = 1,2. Tỉ số không đổi là 1,2 nên tăng đều 20% mỗi năm.","en":"Checking consecutive ratios: 60 : 50 = 72 : 60 = 86.4 : 72 = 1.2. A constant 1.2 factor means steady 20% yearly growth."},
          {"loai":"bang","cot":[{"vi":"Năm","en":"Year"},{"vi":"Nghìn cây","en":"Thousand trees"}],"hang":[[{"vi":"1","en":"1"},{"vi":"50","en":"50"}],[{"vi":"2","en":"2"},{"vi":"60","en":"60"}],[{"vi":"3","en":"3"},{"vi":"72","en":"72"}],[{"vi":"4","en":"4"},{"vi":"86,4","en":"86.4"}]],"alt":{"vi":"Bảng số cây theo năm, nghìn cây: năm 1 là 50, năm 2 là 60, năm 3 là 72, năm 4 là 86,4.","en":"Table of trees in thousands: year 1 is 50, year 2 is 60, year 3 is 72, year 4 is 86.4."}}),
        q("m8-ci-growth-tt8", "m8-compound-interest", 1,
          {"vi":"Một thiết bị giá ban đầu là G; giả sử mỗi năm giá trị giảm đều 15% so với năm trước. Cách nào tính đúng giá trị sau 4 năm?","en":"A device starts at value G and hypothetically drops by 15% each year. Which method gives its value after 4 years?"},
          {"vi":"Nhân giá ban đầu G với luỹ thừa 0,85⁴","en":"Multiply initial value G by 0.85⁴"},
          [{"vi":"Nhân giá ban đầu G với luỹ thừa 0,15⁴","en":"Multiply initial value G by 0.15⁴","loi":{"vi":"Giảm 15% thì phần giá trị còn lại mỗi năm là 15% hay 85%?","en":"After a 15% drop, is the remaining value 15% or 85%?"}},
            {"vi":"Nhân giá ban đầu G với hiệu (1 − 0,15 · 4)","en":"Multiply initial value G by (1 − 0.15 · 4)","loi":{"vi":"Năm thứ hai giảm 15% trên giá ban đầu G hay trên giá còn lại?","en":"In year 2, is the 15% drop taken from G or from year 1’s remaining value?"}},
            {"vi":"Chia giá ban đầu G cho luỹ thừa 1,15⁴","en":"Divide initial value G by 1.15⁴","loi":{"vi":"Giảm 15% ứng với nhân 0,85 hay chia cho 1,15?","en":"Does a 15% decrease mean multiplying by 0.85 or dividing by 1.15?"}}],
          {"vi":"Mỗi năm giảm 15% nên còn lại 100% − 15% = 85%, tức nhân với 0,85. Sau 4 năm, giá trị còn lại là G · 0,85⁴.","en":"Dropping 15% leaves 85% (factor 0.85) each year. Over 4 years, the remaining value is G · 0.85⁴."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan8: KL.toan8UocLuong2Drills };
})(typeof window === 'undefined' ? globalThis : window);

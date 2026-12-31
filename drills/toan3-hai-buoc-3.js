/* Bộ luyện Toán 3 hai bước, phần 3: 11 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan37-hai-buoc-3.test.js.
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
    'dong-ho': function (h) {
      var n = h.mat.length, R = 80, s = '', most = 1;
      h.mat.forEach(function (m, i) {
        var cx = n === 1 ? 200 : 103 + i * 194, cy = 96, k, at = function (r, t) { t *= Math.PI / 30; return [cx + r * Math.sin(t), cy - r * Math.cos(t)]; }, p, e;
        s += dot(cx, cy, R, '#ffffff', ' data-face="' + i + '"');
        for (k = 0; k < 60; k += 1) { p = at(R - 2, k); e = at(R - (k % 5 ? 6 : 11), k); s += ln(p[0], p[1], e[0], e[1], k % 5 ? LINE : INK, k % 5 ? 1 : 3); }
        for (k = 1; k <= 12; k++) { p = at(R - 24, k * 5); s += tx(p[0], p[1] + 7, String(k)); }
        p = at(28, (m.gio % 12) * 5 + m.phut / 12); s += ln(cx, cy, p[0], p[1], INK, 7, ' data-hand="hour"');
        p = at(44, m.phut); s += ln(cx, cy, p[0], p[1], BLUE, 4, ' data-hand="minute"') + '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>';
        s += label(cx, 204, m.nhan, n === 1 ? 34 : 17); most = Math.max(most, rows(m.nhan, n === 1 ? 34 : 17));
      });
      return [198 + most * 23, s];
    },
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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
    'goc-giao': function (h) { return [190, cross(h, 200, 95, h.goc, 0, 80)]; }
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

  KL.toan3HaiBuoc3Drills = [
    {
      id: "toan3-hb-ve-do-hinh", title: {"vi":"Toán 3 · Hai bước: vẽ, đo hình và trung điểm","en":"Maths 3 · Two steps: drawing, measuring and midpoints"}, goal: GOAL,
      levels: [
        lv("sm-tools", "Dùng thước, ê ke, compa", "Using a ruler, set square and compass"),
        lv("sm-circle", "Tâm, bán kính, đường kính", "Centre, radius and diameter"),
        lv("sm-compose", "Ghép hình trên lưới", "Building shapes on a grid"),
        lv("mp-between", "Ba điểm thẳng hàng, điểm ở giữa hai điểm", "Collinear points and a point between two points"),
        lv("mp-mid", "Tìm trung điểm bằng đo và gấp", "Finding a midpoint by measuring and folding")
      ],
      questions: [
        q("sm-tools-tt3", "m3-shapes-make", 1,
          {"vi":"Chiếc que kem đặt lệch trên thước cm như hình. Nếu muốn đầu phải que kem chạm đúng vạch 12 cm thì đầu trái phải đặt ở vạch mấy cm?","en":"A craft stick is placed off-zero on the cm ruler as shown. To put its right end at 12 cm, which mark should its left end touch?"},
          {"vi":"Vạch 3 cm","en":"The 3 cm mark"},
          [{"vi":"Vạch 1 cm","en":"The 1 cm mark","loi":{"vi":"Cách này coi que kem dài 11 cm mà quên bỏ phần đầu thước trước vạch 2 cm. Thử đếm từng khoảng 1 cm trên thước.","en":"This treats the stick as 11 cm and ignores the 2 cm gap at the start. Count each 1 cm step on the ruler."}},
            {"vi":"Vạch 2 cm","en":"The 2 cm mark","loi":{"vi":"Nếu đầu trái vẫn ở vạch 2 cm thì đầu phải có nhích đi không? Thử tìm chiều dài que kem trước.","en":"If the left end stays at 2 cm, does the right end move at all? Find the length of the stick first."}},
            {"vi":"Vạch 9 cm","en":"The 9 cm mark","loi":{"vi":"Số này là chiều dài que kem, không phải vạch đặt đầu trái. Thử đếm lùi 9 cm từ vạch 12 cm.","en":"That is the stick's length, not the left mark. Count back 9 cm from the 12 cm mark."}}],
          {"vi":"Que kem dài 11 − 2 = 9 cm. Để đầu phải chạm vạch 12 cm, đầu trái phải đặt ở vạch 12 − 9 = 3 cm.","en":"The stick is 11 − 2 = 9 cm long. For the right end to reach 12 cm, the left end must be at 12 − 9 = 3 cm."},
          {"loai":"thuoc","dai":12,"tu":2,"den":11,"nhan":{"vi":"Que kem","en":"Craft stick"},"alt":{"vi":"Thước cm dài 12 cm có que kem đặt từ vạch 2 cm đến vạch 11 cm.","en":"A 12 cm ruler with a craft stick placed from the 2 cm mark to the 11 cm mark."}}),
        q("sm-tools-tt4", "m3-shapes-make", 3,
          {"vi":"Trong giờ thủ công, nhóm bé cần vẽ một mặt đồng hồ hình tròn và kẻ khung hình vuông cạnh 10 cm bao quanh. Ngoài bút chì, nhóm cần đủ bộ dụng cụ nào?","en":"In craft class, a group draws a round clock face and a 10 cm square frame around it. Besides a pencil, which set of tools do they need?"},
          {"vi":"Compa, ê ke và thước có vạch cm","en":"Compass, set square, and cm ruler"},
          [{"vi":"Chỉ cần thước có vạch cm và bút màu","en":"Only a cm ruler and coloured pencils","loi":{"vi":"Thử vẽ một hình tròn chỉ bằng thước thẳng xem có tròn đều không.","en":"Try to draw a circle with only a ruler. Is it perfectly round?"}},
            {"vi":"Chỉ cần compa và ê ke không vạch số","en":"Only a compass and an unmarked set square","loi":{"vi":"Thử nghĩ xem làm sao biết cạnh khung dài đúng 10 cm khi dụng cụ không có vạch số.","en":"With no marks on the tools, how would you know a side is exactly 10 cm?"}},
            {"vi":"Chỉ cần compa và thước có vạch cm","en":"Only a compass and a cm ruler","loi":{"vi":"Thử vẽ hình vuông chỉ bằng thước rồi gấp giấy xem các góc có khít nhau không.","en":"Draw a square with only a ruler, then fold the paper. Do the corners match?"}}],
          {"vi":"Cần compa để vẽ đường tròn, ê ke để vẽ và kiểm tra 4 góc vuông, cùng thước có vạch cm để đo đúng cạnh 10 cm.","en":"They need a compass for the circle, a set square for right angles, and a cm ruler to measure the 10 cm sides."}),
        q("sm-circle-tt3", "m3-shapes-make", 0,
          {"vi":"Hai bánh xe đồ chơi hình tròn giống hệt nhau đặt sát cạnh nhau thành một hàng ngang dài đúng 24 cm. Bán kính mỗi bánh xe dài mấy cm?","en":"Two identical round toy wheels sit side by side in a row 24 cm long. What is the radius of one wheel?"},
          {"vi":"6 cm","en":"6 cm"},
          [{"vi":"12 cm","en":"12 cm","loi":{"vi":"Số này là đường kính của một bánh xe. Thử gấp đôi 12 cm cho một bánh xem hai bánh dài bao nhiêu.","en":"That is the diameter of one wheel. Double 12 cm to see how wide two wheels would be."}},
            {"vi":"8 cm","en":"8 cm","loi":{"vi":"Thử tính đường kính khi bán kính là 8 cm, rồi ghép hai bánh xe xem tổng có bằng 24 cm không.","en":"Find the diameter for an 8 cm radius, then put two wheels together to check against 24 cm."}},
            {"vi":"4 cm","en":"4 cm","loi":{"vi":"Nếu bán kính 4 cm thì hai bánh xếp sát nhau dài mấy cm? Thử tính ngược lại để kiểm tra.","en":"If the radius is 4 cm, how long are two wheels side by side? Check against 24 cm."}}],
          {"vi":"Đường kính mỗi bánh xe là 24 : 2 = 12 cm. Bán kính bằng một nửa đường kính nên dài 12 : 2 = 6 cm.","en":"Each wheel's diameter is 24 ÷ 2 = 12 cm. The radius is half the diameter, so 12 ÷ 2 = 6 cm."}),
        q("sm-circle-tt4", "m3-shapes-make", 2,
          {"vi":"Nhìn bảng kích thước bốn nắp hộp tròn. Cần chọn nắp có đường kính lớn hơn 10 cm nhưng nhỏ hơn 14 cm để vừa miệng hộp. Con chọn nắp nào?","en":"Look at the table of four round lids. Choose a lid with a diameter greater than 10 cm and less than 14 cm. Which lid fits?"},
          {"vi":"Nắp B","en":"Lid B"},
          [{"vi":"Nắp A","en":"Lid A","loi":{"vi":"Thử đổi bán kính 5 cm ra đường kính rồi xem số đó có lớn hơn 10 cm không.","en":"Convert the 5 cm radius to diameter and check if it is greater than 10 cm."}},
            {"vi":"Nắp C","en":"Lid C","loi":{"vi":"Thử đổi bán kính 7 cm ra đường kính rồi so với mốc nhỏ hơn 14 cm.","en":"Convert the 7 cm radius to diameter and check if it is less than 14 cm."}},
            {"vi":"Nắp D","en":"Lid D","loi":{"vi":"Hãy so 16 cm với cả hai mốc trong đề.","en":"Compare 16 cm with both limits in the question."}}],
          {"vi":"Đường kính các nắp lần lượt là: A 10 cm, B 12 cm, C 14 cm, D 16 cm. Chỉ Nắp B nằm giữa 10 cm và 14 cm.","en":"Diameters are: Lid A 5 × 2 = 10 cm, Lid B 12 cm, Lid C 7 × 2 = 14 cm, Lid D 16 cm. Only Lid B (12 cm) fits between 10 cm and 14 cm."},
          {"loai":"bang","cot":[{"vi":"Nắp","en":"Lid"},{"vi":"Số đo","en":"Type"},{"vi":"Dài","en":"Size"}],"hang":[[{"vi":"Nắp A","en":"Lid A"},{"vi":"Bán kính","en":"Radius"},"5 cm"],[{"vi":"Nắp B","en":"Lid B"},{"vi":"Đ.kính","en":"Diameter"},"12 cm"],[{"vi":"Nắp C","en":"Lid C"},{"vi":"Bán kính","en":"Radius"},"7 cm"],[{"vi":"Nắp D","en":"Lid D"},{"vi":"Đ.kính","en":"Diameter"},"16 cm"]],"alt":{"vi":"Bảng bốn nắp tròn: Nắp A bán kính 5 cm, Nắp B đường kính 12 cm, Nắp C bán kính 7 cm, Nắp D đường kính 16 cm.","en":"Table of four round lids: Lid A radius 5 cm, Lid B diameter 12 cm, Lid C radius 7 cm, Lid D diameter 16 cm."}}),
        q("sm-compose-tt3", "m3-shapes-make", 2,
          {"vi":"Hình chữ nhật tô màu trên lưới ô vuông 1 cm² được ghép sát từ hai hình vuông bằng nhau. Mỗi hình vuông ban đầu có cạnh dài mấy cm?","en":"The shaded rectangle on the 1 cm² grid is made by joining two identical squares side by side. How long is each side of one original square?"},
          {"vi":"3 cm","en":"3 cm"},
          [{"vi":"6 cm","en":"6 cm","loi":{"vi":"Số này là chiều dài cả hình chữ nhật đã ghép. Hãy chia đôi theo chiều ngang để xem một hình vuông.","en":"That is the full length of the joined rectangle. Split it in half to check one square."}},
            {"vi":"2 cm","en":"2 cm","loi":{"vi":"Thử đếm số ô theo chiều dọc của phần tô màu xem cạnh hình vuông có đúng 2 cm không.","en":"Count the vertical grid squares of the shaded shape to check if the side is 2 cm."}},
            {"vi":"9 cm","en":"9 cm","loi":{"vi":"Số này là số ô vuông của một hình vuông, không phải độ dài một cạnh. Hãy đếm số ô dọc theo một cạnh.","en":"That is the area of one square, not its side length. Count the squares along one side."}}],
          {"vi":"Hình chữ nhật trên lưới dài 6 cm, rộng 3 cm. Chia đôi chiều dài 6 : 2 = 3 cm, ta được hai hình vuông bằng nhau cạnh 3 cm.","en":"The rectangle on the grid is 6 cm by 3 cm. Splitting the 6 cm length in half (6 ÷ 2 = 3 cm) gives two 3 cm squares."},
          {"loai":"luoi","dong":["######","######","######"],"alt":{"vi":"Lưới ô vuông 1 cm² tô kín hình chữ nhật gồm 3 hàng, mỗi hàng 6 ô vuông.","en":"A 1 cm² grid shaded as a rectangle with 3 rows of 6 squares."}}),
        q("sm-compose-tt4", "m3-shapes-make", 0,
          {"vi":"Ghép hai tấm bìa hình vuông cạnh 5 cm sát cạnh nhau thành một hình chữ nhật lớn. Hà nói hình chữ nhật mới dài 10 cm, rộng 10 cm. Hà nói đúng hay sai?","en":"Two 5 cm square cards are placed side by side to form a rectangle. Ha says the new rectangle is 10 cm long and 10 cm wide. Is Ha right?"},
          {"vi":"Sai, hình chữ nhật mới dài 10 cm nhưng rộng vẫn 5 cm","en":"No, the new rectangle is 10 cm long but still 5 cm wide"},
          [{"vi":"Đúng, vì ghép hai hình nên chiều dài và chiều rộng đều gấp đôi","en":"Yes, joining two squares doubles both length and width","loi":{"vi":"Thử đặt hai tờ giấy vuông sát cạnh nhau: cạnh nào nối dài thêm, còn cạnh kia có thay đổi không?","en":"Place two square papers side by side: which side gets longer, and does the other change?"}},
            {"vi":"Sai, hình chữ nhật mới chỉ dài 5 cm và rộng 5 cm","en":"No, the new rectangle is still 5 cm long and 5 cm wide","loi":{"vi":"Khi đặt hai cạnh 5 cm nối tiếp nhau thành một hàng, chiều dài sẽ là bao nhiêu cm?","en":"When two 5 cm edges line up in a row, how long is the combined edge?"}},
            {"vi":"Đúng, vì hai hình vuông ghép lại luôn thành hình vuông lớn hơn","en":"Yes, two squares joined always form a bigger square","loi":{"vi":"Muốn ghép thành hình vuông lớn hơn phải cần tới 4 hình vuông nhỏ, không phải 2 hình.","en":"You need 4 small squares to make a bigger square, not 2. Sketch 2 squares side by side."}}],
          {"vi":"Khi ghép sát 2 hình vuông cạnh 5 cm theo một hàng, chiều dài tăng lên 5 + 5 = 10 cm, còn chiều rộng vẫn giữ nguyên 5 cm.","en":"Placing two 5 cm squares side by side makes the length 5 + 5 = 10 cm, while the width stays 5 cm."}),
        q("mp-between-tt3", "m3-midpoint", 3,
          {"vi":"Trên một hàng cây thẳng tắp có ba cây A, B, C. Biết từ A đến B dài 15 m, từ B đến C dài 12 m và từ A đến C dài 27 m. Cây nào nằm ở giữa hai cây kia?","en":"Three trees A, B, and C stand in a straight line. From A to B is 15 m, B to C is 12 m, and A to C is 27 m. Which tree stands between the other two?"},
          {"vi":"Cây B","en":"Tree B"},
          [{"vi":"Cây A","en":"Tree A","loi":{"vi":"Thử vẽ ba chấm thẳng hàng: đoạn dài nhất 27 m nối hai cây ở hai đầu ngoài cùng.","en":"Sketch three dots in a line: the longest 27 m span connects the two outer trees."}},
            {"vi":"Cây C","en":"Tree C","loi":{"vi":"Nếu C ở giữa A và B thì đoạn AB phải dài nhất. Thử so 15 m, 12 m và 27 m.","en":"If C were in the middle, AB would be longest. Compare 15 m, 12 m, and 27 m."}},
            {"vi":"Không có cây nào nằm ở giữa","en":"No tree stands in between","loi":{"vi":"Ba điểm thẳng hàng phân biệt luôn có đúng một điểm nằm ở giữa. Thử cộng 15 m với 12 m.","en":"Three distinct points in a line always have one in the middle. Add 15 m and 12 m."}}],
          {"vi":"Vì 15 + 12 = 27 m, đoạn AC dài nhất nên A và C ở hai đầu, còn cây B nằm ở giữa A và C.","en":"Since 15 + 12 = 27 m, AC is the longest span, so A and C are at the ends and Tree B is in the middle."}),
        q("mp-between-tt4", "m3-midpoint", 1,
          {"vi":"Bảng ghi khoảng cách từ bốn điểm tới hai đầu một đoạn thẳng dài 12 cm. Điểm nào nằm giữa hai đầu đoạn thẳng và có hai phần lệch nhau 4 cm?","en":"The table gives the distances from four points to the two ends of a 12 cm segment. Which point lies between the ends, with parts that differ by 4 cm?"},
          {"vi":"Điểm Q","en":"Point Q"},
          [{"vi":"Điểm P","en":"Point P","loi":{"vi":"Thử lấy phần dài trừ phần ngắn của Điểm P.","en":"Take the shorter part from the longer part for Point P."}},
            {"vi":"Điểm R","en":"Point R","loi":{"vi":"Hai số của Điểm R lệch đúng, nhưng hãy đọc thêm cột Thẳng.","en":"The two numbers for Point R differ by the right amount, but read the In line column too."}},
            {"vi":"Điểm S","en":"Point S","loi":{"vi":"Thử tính hiệu hai phần 7 cm và 5 cm của Điểm S xem có đúng bằng 4 cm không.","en":"Find the difference between 7 cm and 5 cm for Point S and check against 4 cm."}}],
          {"vi":"Điểm Q thẳng hàng ở giữa đoạn 12 cm và chia thành hai phần 4 cm và 8 cm, lệch nhau 8 − 4 = 4 cm.","en":"Point Q lies in line between the ends and splits 12 cm into 4 cm and 8 cm, differing by 8 − 4 = 4 cm."},
          {"loai":"bang","cot":[{"vi":"Điểm","en":"Point"},{"vi":"Thẳng","en":"In line"},{"vi":"Hai phần","en":"Parts"}],"hang":[[{"vi":"P","en":"P"},{"vi":"Có","en":"Yes"},{"vi":"6, 6 cm","en":"6, 6 cm"}],[{"vi":"Q","en":"Q"},{"vi":"Có","en":"Yes"},{"vi":"4, 8 cm","en":"4, 8 cm"}],[{"vi":"R","en":"R"},{"vi":"Không","en":"No"},{"vi":"5, 9 cm","en":"5, 9 cm"}],[{"vi":"S","en":"S"},{"vi":"Có","en":"Yes"},{"vi":"5, 7 cm","en":"5, 7 cm"}]],"alt":{"vi":"Bảng khoảng cách tới hai đầu đoạn thẳng: P thẳng hàng, 6 cm và 6 cm; Q thẳng hàng, 4 cm và 8 cm; R không thẳng hàng, 5 cm và 9 cm; S thẳng hàng, 5 cm và 7 cm.","en":"Distances to the two ends: P in line, 6 cm and 6 cm; Q in line, 4 cm and 8 cm; R not in line, 5 cm and 9 cm; S in line, 5 cm and 7 cm."}}),
        q("mp-mid-tt3", "m3-midpoint", 1,
          {"vi":"Trên thước cm, đoạn AM (như hình) là một nửa thanh gỗ AB, với M là trung điểm của AB. Đầu B của thanh gỗ nằm ở vạch mấy cm?","en":"On the cm ruler, segment AM (shown) is half of wooden strip AB, with M as the midpoint of AB. Which mark is end B at?"},
          {"vi":"Vạch 10 cm","en":"The 10 cm mark"},
          [{"vi":"Vạch 12 cm","en":"The 12 cm mark","loi":{"vi":"Cách này tính AM dài 6 cm mà quên trừ 2 cm ở đầu thước. Thử đếm từng cm từ vạch 2 đến vạch 6.","en":"This treated AM as 6 cm without subtracting the 2 cm start. Count from 2 cm to 6 cm."}},
            {"vi":"Vạch 8 cm","en":"The 8 cm mark","loi":{"vi":"Số này là chiều dài cả thanh AB (8 cm), không phải vạch trên thước khi A bắt đầu từ vạch 2 cm.","en":"8 cm is the full strip length, not the ruler mark when A starts at 2 cm."}},
            {"vi":"Vạch 4 cm","en":"The 4 cm mark","loi":{"vi":"Số này là độ dài nửa đoạn AM. Thử đếm tiến từ vạch 6 cm thêm đúng 4 cm nữa.","en":"That is the length of AM. Count forward 4 cm past the 6 cm mark."}}],
          {"vi":"Đoạn AM dài 6 − 2 = 4 cm. Vì M là trung điểm nên MB = 4 cm, vậy đầu B ở vạch 6 + 4 = 10 cm.","en":"AM is 6 − 2 = 4 cm. Since M is the midpoint, MB = 4 cm, so end B is at 6 + 4 = 10 cm."},
          {"loai":"thuoc","dai":12,"tu":2,"den":6,"nhan":{"vi":"Đoạn AM","en":"Part AM"},"alt":{"vi":"Thước cm dài 12 cm có đoạn AM đặt từ vạch 2 cm đến vạch 6 cm.","en":"A 12 cm ruler showing segment AM from the 2 cm mark to the 6 cm mark."}}),
        q("mp-mid-tt4", "m3-midpoint", 3,
          {"vi":"Cô giáo muốn treo tranh cân giữa bức tường ngang dài 8 m. Minh đo từ mép trái sang 3 m rồi đánh dấu làm trung điểm. Minh cần dịch dấu sang phải mấy mét?","en":"A teacher wants to hang a picture at the midpoint of an 8 m wall. Minh measures 3 m from the left edge and marks it. How many metres to the right should the mark move?"},
          {"vi":"Dịch sang phải 1 m","en":"Move 1 m to the right"},
          [{"vi":"Dịch sang phải 2 m","en":"Move 2 m to the right","loi":{"vi":"Nếu dịch sang phải 2 m thì dấu sẽ cách mép trái 5 m, mép phải 3 m. Thử tìm trung điểm của 8 m trước.","en":"Moving 2 m puts the mark 5 m from the left and 3 m from the right. Find half of 8 m first."}},
            {"vi":"Giữ nguyên không cần dịch","en":"Keep it without moving","loi":{"vi":"Ở mức 3 m thì bên trái 3 m, bên phải 5 m nên chưa cách đều hai mép tường.","en":"At 3 m, the left side is 3 m and the right is 5 m, so it is not centred."}},
            {"vi":"Dịch sang trái 1 m","en":"Move 1 m to the left","loi":{"vi":"Nếu dịch sang trái 1 m thì bên trái chỉ còn 2 m, càng lệch hơn. Hãy kiểm tra nửa của 8 m.","en":"Moving 1 m left makes the left side only 2 m, even further off centre. Find half of 8 m."}}],
          {"vi":"Trung điểm của bức tường 8 m cách mép trái 8 : 2 = 4 m. Minh mới đo 3 m nên cần dịch sang phải 4 − 3 = 1 m.","en":"The midpoint of an 8 m wall is 8 ÷ 2 = 4 m from the left. Since Minh marked 3 m, he must move 4 − 3 = 1 m right."})
      ]
    },
    {
      id: "toan3-hb-goc-doi-xung-la-ma", title: {"vi":"Toán 3 · Hai bước: góc, đối xứng, khối và số La Mã","en":"Maths 3 · Two steps: angles, symmetry, solids and Roman numerals"}, goal: GOAL,
      levels: [
        lv("as-angle", "Góc vuông, góc không vuông và kiểm góc bằng ê ke", "Right angles, other angles and checking with a set square"),
        lv("as-shape", "Đỉnh, cạnh, góc của tam giác, tứ giác, hình chữ nhật, hình vuông", "Corners, sides and angles of triangles, quadrilaterals, rectangles and squares"),
        lv("sy-axis", "Đường đối xứng của một hình", "Lines of symmetry of a shape"),
        lv("sy-solid", "Khối lập phương, khối hộp, khối trụ, khối cầu", "Cubes, cuboids, cylinders and spheres"),
        lv("ro-read", "Đọc, viết số La Mã", "Reading and writing Roman numerals"),
        lv("ro-clock", "Đồng hồ số La Mã", "Roman numeral clocks")
      ],
      questions: [
        q("as-angle-tt3", "m3-angles-shapes", 0,
          {"vi":"Bác thợ mộc đặt đỉnh góc vuông ê ke trùng đỉnh góc khung cửa, một cạnh khung trùng cạnh ê ke, còn cạnh kia nằm lọt vào trong ê ke. Góc khung cửa là góc gì?","en":"A carpenter matches a set square's right-angle corner and one edge to a frame corner, and the frame's other edge falls inside the set square. What angle is it?"},
          {"vi":"Góc không vuông (bé hơn góc vuông)","en":"Non-right angle (smaller than a right angle)"},
          [{"vi":"Góc vuông chuẩn","en":"Exact right angle","loi":{"vi":"Góc vuông phải khít đúng cả hai cạnh góc vuông của ê ke. Hãy đọc lại vị trí cạnh kia.","en":"A right angle must match both edges of the set square. Reread where the second edge sits."}},
            {"vi":"Góc không vuông (lớn hơn góc vuông)","en":"Non-right angle (larger than a right angle)","loi":{"vi":"Nếu cạnh kia nằm lọt vào bên trong ê ke thì góc mở hẹp hơn hay rộng hơn góc vuông?","en":"If the second edge falls inside the set square, is the opening narrower or wider than a right angle?"}},
            {"vi":"Chưa biết được vì chưa đo độ dài hai cạnh","en":"Cannot tell without measuring both edge lengths","loi":{"vi":"Độ lớn của góc không phụ thuộc vào cạnh dài hay ngắn. Chỉ cần nhìn vị trí hai cạnh so với ê ke.","en":"Angle size does not depend on side length. Look at how the edges line up with the set square."}}],
          {"vi":"Vì cạnh còn lại của khung nằm lọt vào trong góc vuông ê ke chứ không trùng khít nên góc đó là góc không vuông và bé hơn góc vuông.","en":"Because the other edge falls inside the set square instead of matching it, the angle is not a right angle and is smaller than one."}),
        q("as-angle-tt4", "m3-angles-shapes", 2,
          {"vi":"Khôi muốn kiểm tra góc bàn có vuông không nhưng quên mang ê ke. Khôi chỉ có một tờ giấy. Cách nào tạo ra được một góc vuông để thử?","en":"Khoi wants to check whether a table corner is a right angle but has no set square, only a sheet of paper. Which way makes a right angle to test with?"},
          {"vi":"Gấp đôi tờ giấy, rồi gấp cho hai nửa nếp gấp trùng nhau","en":"Fold the paper in half, then fold so the crease lies on itself"},
          [{"vi":"Gấp chéo một góc của tờ giấy hình vuông cho hai cạnh trùng nhau","en":"Fold one corner of a square sheet so its two edges meet","loi":{"vi":"Làm thử rồi đặt góc nhọn vừa gấp vào góc quyển vở. Có khít không?","en":"Try it, then put the folded corner into the corner of a notebook. Does it fit?"}},
            {"vi":"Vẽ hai đoạn thẳng dài bằng nhau có chung một đầu","en":"Draw two lines of the same length that share one end","loi":{"vi":"Thử vẽ hai đoạn bằng nhau rồi mở rộng, khép hẹp. Góc có đổi không?","en":"Draw two equal lines, then open and close them. Does the angle change?"}},
            {"vi":"Cắt tờ giấy thành một hình tam giác có ba cạnh bằng nhau","en":"Cut the paper into a triangle with three equal sides","loi":{"vi":"Thử đặt một góc của tam giác ấy vào góc quyển vở xem có khít không.","en":"Put one corner of that triangle into the corner of a notebook. Does it fit?"}}],
          {"vi":"Nếp gấp thứ nhất là một đường thẳng. Gấp cho hai nửa của nó trùng nhau thì chia đều hai bên, nên được góc vuông.","en":"The first crease is a straight line. Folding it onto itself splits it evenly, so you get a right angle."}),
        q("as-shape-tt3", "m3-angles-shapes", 2,
          {"vi":"Lưới ô vuông 1 cm² vẽ một tấm bìa hình chữ nhật. Muốn ghép thêm vào chiều rộng để tấm bìa thành hình vuông có cạnh bằng chiều dài, cần ghép thêm mấy cm?","en":"The 1 cm² grid shows a rectangular card. To extend its width into a square whose side equals the card's length, how many cm must be added?"},
          {"vi":"2 cm","en":"2 cm"},
          [{"vi":"3 cm","en":"3 cm","loi":{"vi":"Số này là chiều rộng hiện có của tấm bìa. Thử cộng 3 cm vào chiều rộng xem có bằng chiều dài không.","en":"That is the current width. Add 3 cm to the width and compare with the length."}},
            {"vi":"5 cm","en":"5 cm","loi":{"vi":"Số này là chiều dài tấm bìa, chưa trừ phần chiều rộng đã có sẵn. Hãy đếm số ô chiều dài và chiều rộng.","en":"That is the full length without subtracting the existing width. Count both sides on the grid."}},
            {"vi":"8 cm","en":"8 cm","loi":{"vi":"Cách này cộng cả chiều dài với chiều rộng. Thử vẽ tấm bìa sau khi ghép thêm chừng ấy xem có thành hình vuông không.","en":"This adds the length and the width. Draw the card after adding that much. Is it a square?"}}],
          {"vi":"Tấm bìa dài 5 cm và rộng 3 cm. Để chiều rộng bằng chiều dài 5 cm, cần ghép thêm 5 − 3 = 2 cm.","en":"The card is 5 cm long and 3 cm wide. To make the width match 5 cm, add 5 − 3 = 2 cm."},
          {"loai":"luoi","dong":["#####","#####","#####"],"alt":{"vi":"Lưới ô vuông 1 cm² tô kín hình chữ nhật dài 5 ô, rộng 3 ô.","en":"A 1 cm² grid shaded as a rectangle 5 squares long and 3 squares wide."}}),
        q("as-shape-tt4", "m3-angles-shapes", 0,
          {"vi":"Bạn Đức xoay nghiêng một tấm thẻ hình chữ nhật dài 7 cm, rộng 4 cm rồi bảo: \"Xoay nghiêng đi thì 4 góc không còn vuông nữa.\" Đức nói đúng hay sai?","en":"Duc tilts a 7 cm by 4 cm rectangular card and says, 'Tilting it means the 4 corners are no longer right angles.' Is Duc right?"},
          {"vi":"Sai, xoay nghiêng không làm đổi góc vuông hay cạnh của hình","en":"No, tilting does not change right angles or side lengths"},
          [{"vi":"Đúng, vì các cạnh không còn nằm ngang và thẳng đứng nữa","en":"Yes, because the sides are no longer horizontal or vertical","loi":{"vi":"Thử xoay nghiêng quyển vở rồi đặt ê ke vào một góc xem góc vở có còn khít ê ke không.","en":"Tilt a notebook and test one corner with a set square—does it still fit?"}},
            {"vi":"Đúng, chỉ hình vuông xoay nghiêng mới giữ được 4 góc vuông","en":"Yes, only tilted squares keep their 4 right angles","loi":{"vi":"Thử xoay cả quyển vở lẫn một tấm thẻ vuông rồi đặt ê ke vào góc của từng thứ.","en":"Turn both a notebook and a square card, then test a corner of each with a set square."}},
            {"vi":"Sai, xoay nghiêng làm hình chữ nhật biến thành hình tam giác","en":"No, tilting turns the rectangle into a triangle","loi":{"vi":"Tấm thẻ vẫn có đủ 4 đỉnh và 4 cạnh, không thể thành hình 3 cạnh được.","en":"The card still has 4 corners and 4 sides, so it cannot become a 3-sided triangle."}}],
          {"vi":"Xoay nghiêng chỉ thay đổi cách đặt tấm thẻ, không làm thay đổi 4 góc vuông hay độ dài các cạnh, nên nó vẫn là hình chữ nhật.","en":"Tilting only changes orientation; all 4 right angles and side lengths stay the same, so it is still a rectangle."}),
        q("sy-axis-tt3", "m3-symmetry", 3,
          {"vi":"Trên lưới ô vuông 1 cm², đường đối xứng dọc nằm chính giữa (chia thành 3 cột trái và 3 cột phải). Bạn đã tô xong nửa trái nhưng tô thiếu vài ô bên phải. Cần tô thêm mấy ô?","en":"On the 1 cm² grid, the vertical symmetry line splits 3 left columns and 3 right columns. The left half is done, but the right half is missing squares. How many more squares are needed?"},
          {"vi":"3 ô vuông","en":"3 squares"},
          [{"vi":"4 ô vuông","en":"4 squares","loi":{"vi":"Số này là số ô đã tô sẵn bên phải. Thử đếm số ô bên trái rồi so với bên phải từng hàng.","en":"That is how many squares are already shaded on the right. Compare left and right row by row."}},
            {"vi":"7 ô vuông","en":"7 squares","loi":{"vi":"Số này là toàn bộ số ô của nửa trái, trong khi bên phải đã tô sẵn một số ô rồi.","en":"That is the entire left half, but some right-side squares are already shaded."}},
            {"vi":"2 ô vuông","en":"2 squares","loi":{"vi":"Thử dóng từng hàng một từ trái sang phải xem mỗi hàng bên phải thiếu mấy ô đối xứng.","en":"Check each row from left to right to see how many matching squares are missing."}}],
          {"vi":"Nửa trái có 2 + 3 + 2 = 7 ô vuông; nửa phải mới có 1 + 2 + 1 = 4 ô vuông. Cần tô thêm 7 − 4 = 3 ô vuông để hai nửa đối xứng.","en":"The left half has 2 + 3 + 2 = 7 squares; the right half has 1 + 2 + 1 = 4 squares. It needs 7 − 4 = 3 more squares."},
          {"loai":"luoi","dong":[".##.#.","#####.",".##.#."],"alt":{"vi":"Lưới 3 hàng 6 cột: hàng 1 tô cột 2, 3, 5; hàng 2 tô cột 1 đến 5; hàng 3 tô cột 2, 3, 5.","en":"3-by-6 grid: row 1 shaded cols 2, 3, 5; row 2 shaded cols 1 to 5; row 3 shaded cols 2, 3, 5."}}),
        q("sy-axis-tt4", "m3-symmetry", 1,
          {"vi":"Bạn Chi cắt một hình tam giác cân và một hình bình hành bằng bìa rồi bảo: \"Cả hai hình đều có đúng 1 đường đối xứng.\" Chi nói đúng hay sai?","en":"Chi cuts out an isosceles triangle and a parallelogram and says, 'Both shapes have exactly 1 line of symmetry.' Is Chi right?"},
          {"vi":"Sai, hình bình hành không có đường đối xứng nào","en":"No, a parallelogram has no line of symmetry"},
          [{"vi":"Đúng, vì cả hai hình đều gấp đôi được đúng một lần","en":"Yes, both shapes fold evenly in half once","loi":{"vi":"Thử gấp tờ giấy hình bình hành theo các đường khác nhau xem hai nửa có đè khít nhau không.","en":"Try folding a parallelogram paper along any line—do the two halves ever match?"}},
            {"vi":"Sai, vì tam giác cân có tới 3 đường đối xứng","en":"No, an isosceles triangle has 3 lines of symmetry","loi":{"vi":"Tam giác đều mới có 3 đường đối xứng. Hãy kiểm tra lại số đường đối xứng của hình bình hành.","en":"An equilateral triangle has 3 lines. Check the parallelogram's lines of symmetry instead."}},
            {"vi":"Sai, vì cả hai hình đều không có đường đối xứng nào","en":"No, neither shape has any line of symmetry","loi":{"vi":"Thử gấp tam giác cân theo đường từ đỉnh xuống giữa cạnh đáy xem hai bên có khít không.","en":"Fold an isosceles triangle down the middle from its top corner—do both sides match?"}}],
          {"vi":"Tam giác cân có đúng 1 đường đối xứng, nhưng hình bình hành thường gấp theo đường nào cũng lệch nên không có đường đối xứng nào.","en":"An isosceles triangle has 1 line of symmetry, but a regular parallelogram has none because folding always misses."}),
        q("sy-solid-tt3", "m3-symmetry", 1,
          {"vi":"Cô giáo giấu một đồ vật trong túi kín và gợi ý: \"Đặt nằm ngang thì lăn được, nhưng dựng đứng lên thì xếp chồng vững được.\" Đồ vật đó dạng khối gì?","en":"A teacher hides an object in a bag and gives a clue: 'It rolls when laid flat, yet stacks steadily when stood upright.' Which solid shape is it?"},
          {"vi":"Khối trụ","en":"Cylinder"},
          [{"vi":"Khối cầu","en":"Sphere","loi":{"vi":"Khối cầu lăn được mọi hướng nhưng không có mặt phẳng để đứng vững. Hãy xem khối nào có cả mặt cong lẫn mặt phẳng.","en":"A sphere rolls but has no flat face to stand steady. Find a solid with both curved and flat faces."}},
            {"vi":"Khối lập phương","en":"Cube","loi":{"vi":"Khối lập phương xếp chồng vững nhưng chỉ có mặt phẳng nên không lăn được. Hãy đọc lại cả hai gợi ý.","en":"A cube stacks steadily but cannot roll. Reread both clues together."}},
            {"vi":"Khối hộp chữ nhật","en":"Cuboid","loi":{"vi":"Khối hộp chữ nhật không có mặt cong để lăn khi đặt nằm ngang. Hãy tìm khối có mặt cong.","en":"A cuboid has no curved surface to roll. Look for a solid with a curved side."}}],
          {"vi":"Khối trụ (như lon nước) có mặt cong nên đặt nằm ngang sẽ lăn được, và có 2 mặt đáy phẳng nên dựng đứng xếp chồng vững được.","en":"A cylinder has a curved side that rolls when flat and two flat circular bases that stack steadily when upright."}),
        q("sy-solid-tt4", "m3-symmetry", 3,
          {"vi":"Nam dùng que tre làm cạnh và viên đất nặn làm đỉnh để dựng khung một khối hộp chữ nhật. Nam có 12 viên đất nặn và 10 que đủ độ dài. Đồ như vậy đã đủ chưa?","en":"Nam builds the frame of a cuboid with sticks as edges and clay balls as corners. Nam has 12 clay balls and 10 sticks of the right lengths. Is that enough?"},
          {"vi":"Chưa đủ, còn thiếu 2 que","en":"Not enough, 2 more sticks are needed"},
          [{"vi":"Đủ, còn thừa 4 viên đất nặn","en":"Enough, with 4 clay balls left over","loi":{"vi":"Cách này mới xét số đỉnh. Thử đếm số cạnh trên một hộp giấy thật.","en":"This looks at the corners only. Count the edges on a real box."}},
            {"vi":"Chưa đủ, còn thiếu 4 que","en":"Not enough, 4 more sticks are needed","loi":{"vi":"Thử đếm cạnh theo nhóm: cạnh ở mặt trên, ở mặt dưới, rồi các cạnh đứng.","en":"Count the edges in groups: on the top, on the bottom, then the upright ones."}},
            {"vi":"Chưa đủ, còn thiếu 2 viên đất nặn","en":"Not enough, 2 more clay balls are needed","loi":{"vi":"Thử chạm tay vào từng góc nhọn của một chiếc hộp thật rồi đếm.","en":"Touch every corner of a real box and count."}}],
          {"vi":"Khối hộp chữ nhật có 8 đỉnh và 12 cạnh. Nam đủ đất nặn, nhưng 10 que thì còn thiếu 12 − 10 = 2 que.","en":"A cuboid has 8 corners and 12 edges. Nam has enough clay, but with 10 sticks there are 12 − 10 = 2 missing."}),
        q("ro-read-tt3", "m3-roman", 0,
          {"vi":"Trong cuốn truyện ghi số chương bằng số La Mã, bé đọc xong chương nằm đúng giữa chương XIII và chương XV. Đó là chương mấy viết bằng số thường?","en":"In a storybook using Roman numerals, a child finishes the chapter right between Chapter XIII and Chapter XV. What chapter number is that?"},
          {"vi":"Chương 14","en":"Chapter 14"},
          [{"vi":"Chương 16","en":"Chapter 16","loi":{"vi":"Thử đổi XIII và XV sang số thường trước rồi xem số nào nằm ngay giữa hai số đó.","en":"Convert XIII and XV to regular numbers first, then find the number right between them."}},
            {"vi":"Chương 12","en":"Chapter 12","loi":{"vi":"Số 12 nhỏ hơn cả chương XIII. Hãy đếm lại giá trị của X và III.","en":"12 is smaller than Chapter XIII. Recount the value of X and III."}},
            {"vi":"Chương 9","en":"Chapter 9","loi":{"vi":"Trong XIII và XV, dấu X đứng đầu chỉ 10 nên hai chương đều lớn hơn 10.","en":"In XIII and XV, X stands for 10, so both chapters are greater than 10."}}],
          {"vi":"Đổi ra số thường: XIII là 13 và XV là 15. Số nằm đúng giữa 13 và 15 là 14 (viết La Mã là XIV).","en":"XIII is 13 and XV is 15. The number right between 13 and 15 is 14 (XIV)."}),
        q("ro-read-tt4", "m3-roman", 2,
          {"vi":"Nhìn bảng bốn thẻ số La Mã. Thẻ nào vừa lớn hơn 15 vừa nhỏ hơn 19?","en":"Look at the table of four Roman numeral cards. Which card is both greater than 15 and less than 19?"},
          {"vi":"Thẻ B (XVI)","en":"Card B (XVI)"},
          [{"vi":"Thẻ A (XIV)","en":"Card A (XIV)","loi":{"vi":"Trong XIV, dấu I đứng trước V nên phải trừ. Thử đổi XIV ra số thường rồi so với 15.","en":"In XIV, I comes before V so subtract. Convert XIV to a regular number and compare with 15."}},
            {"vi":"Thẻ C (XIX)","en":"Card C (XIX)","loi":{"vi":"Thử đổi XIX ra số thường xem nó có nhỏ hơn 19 không.","en":"Convert XIX to a regular number and check if it is less than 19."}},
            {"vi":"Thẻ D (XII)","en":"Card D (XII)","loi":{"vi":"Thử đổi XII ra số thường rồi đối chiếu với điều kiện lớn hơn 15.","en":"Convert XII to a regular number and check if it is greater than 15."}}],
          {"vi":"Đổi ra số thường: XIV = 14, XVI = 16, XIX = 19, XII = 12. Chỉ có Thẻ B (16) vừa lớn hơn 15 vừa nhỏ hơn 19.","en":"In regular numbers: XIV = 14, XVI = 16, XIX = 19, XII = 12. Only Card B (16) is between 15 and 19."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Số La Mã","en":"Roman"}],"hang":[[{"vi":"Thẻ A","en":"Card A"},"XIV"],[{"vi":"Thẻ B","en":"Card B"},"XVI"],[{"vi":"Thẻ C","en":"Card C"},"XIX"],[{"vi":"Thẻ D","en":"Card D"},"XII"]],"alt":{"vi":"Bảng bốn thẻ số La Mã: Thẻ A XIV, Thẻ B XVI, Thẻ C XIX, Thẻ D XII.","en":"Table of four Roman numeral cards: Card A XIV, Card B XVI, Card C XIX, Card D XII."}}),
        q("ro-clock-tt3", "m3-roman", 2,
          {"vi":"Đồng hồ số thường chỉ giờ bé làm xong bài thủ công buổi chiều sau đúng 20 phút. Nếu đổi sang mặt đồng hồ số La Mã, lúc bắt đầu làm kim dài chỉ số nào?","en":"This regular clock shows when a craft finished after 20 minutes. On a Roman numeral clock, which numeral did the minute hand point to at the start?"},
          {"vi":"Số V","en":"Numeral V"},
          [{"vi":"Số IX","en":"Numeral IX","loi":{"vi":"Số IX là vị trí kim dài lúc làm xong (45 phút). Thử quay ngược kim dài lùi lại 20 phút.","en":"IX is where the minute hand ended (45 minutes). Turn the minute hand back 20 minutes."}},
            {"vi":"Số IV","en":"Numeral IV","loi":{"vi":"Số IV là vị trí 20 phút. Thử cộng thêm 20 phút từ 20 phút xem có ra 45 phút không.","en":"IV is the 20-minute mark. Add 20 minutes to 20 and see if it reaches 45."}},
            {"vi":"Số VI","en":"Numeral VI","loi":{"vi":"Số VI là vị trí 30 phút. Thử đếm từ 30 phút đến 45 phút xem được mấy phút.","en":"VI is the 30-minute mark. Count how many minutes pass from 30 to 45."}}],
          {"vi":"Đồng hồ chỉ 4 giờ 45 phút. Lùi lại 20 phút là 4 giờ 25 phút, lúc đó kim dài chỉ số 5, viết bằng số La Mã là V.","en":"The clock shows 4:45. Going back 20 minutes gives 4:25, when the minute hand points to 5, which is V."},
          {"loai":"dong-ho","mat":[{"gio":4,"phut":45,"nhan":{"vi":"Xong bài (chiều)","en":"Finished (PM)"}}],"alt":{"vi":"Đồng hồ số thường chỉ 4 giờ 45 phút buổi chiều, ghi nhãn Xong bài.","en":"Regular analogue clock showing 4:45 PM, labelled Finished."}}),
        q("ro-clock-tt4", "m3-roman", 0,
          {"vi":"Đồng hồ số thường chỉ giờ vào lớp buổi sáng. Hai giờ nữa là giờ ra chơi lớn. Kiên nói trên mặt đồng hồ La Mã, lúc đó kim ngắn chỉ số IX. Kiên đúng hay sai?","en":"This regular clock shows morning class start. Big recess is 2 hours later. Kien says on a Roman clock the hour hand will point to IX. Is Kien right?"},
          {"vi":"Sai, lúc 11 giờ kim ngắn chỉ số XI chứ không phải IX","en":"No, at 11 o'clock the hour hand points to XI, not IX"},
          [{"vi":"Đúng, vì IX là số 11 trên mặt đồng hồ La Mã","en":"Yes, because IX stands for 11 on a Roman clock","loi":{"vi":"Trong IX, dấu I đứng trước X thì cộng hay trừ? Thử đổi IX ra số thường để kiểm tra.","en":"In IX, I comes before X—do you add or subtract? Convert IX to check."}},
            {"vi":"Sai, lúc đó là 10 giờ nên kim ngắn chỉ số X","en":"No, it will be 10 o'clock so the hand points to X","loi":{"vi":"Thử đọc lại giờ trên đồng hồ rồi đếm tiến thêm đúng 2 giờ nữa.","en":"Read the clock again and count forward 2 full hours."}},
            {"vi":"Sai, lúc đó là 12 giờ nên kim ngắn chỉ số XII","en":"No, it will be 12 o'clock so the hand points to XII","loi":{"vi":"Thử kiểm tra lại giờ vào lớp trên đồng hồ: 9 giờ cộng 2 giờ bằng mấy giờ?","en":"Check the start time on the clock: what is 9 o'clock plus 2 hours?"}}],
          {"vi":"Đồng hồ chỉ 9 giờ sáng. Thêm 2 giờ là 11 giờ sáng, kim ngắn chỉ XI (10 + 1), còn IX là 9 giờ.","en":"The clock shows 9:00 AM. Two hours later is 11:00 AM, when the hour hand points to XI (10 + 1), while IX is 9."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":0,"nhan":{"vi":"Vào lớp (sáng)","en":"Class start (AM)"}}],"alt":{"vi":"Đồng hồ số thường chỉ 9 giờ đúng buổi sáng, ghi nhãn Vào lớp.","en":"Regular analogue clock showing 9:00 AM, labelled Class start."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan3: KL.toan3HaiBuoc3Drills };
})(typeof window === 'undefined' ? globalThis : window);

/* Bộ luyện Toán 5 cho các bài mới, phần 9: 4 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-7.test.js.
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
    var kind = /đúng chưa/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.toan5BaiMoi9Drills = [
    {
      id: "toan5-bm-khai-trien", title: {"vi":"Toán 5 · Hình khai triển","en":"Maths 5 · Nets"}, goal: GOAL,
      levels: [
        lv("m5-ne-cube", "Gấp hình lập phương", "Fold a cube"),
        lv("m5-ne-box", "Gấp hộp và hình trụ", "Fold boxes and cylinders")
      ],
      questions: [
        q("m5-ne-cube-de1", "m5-nets", 1,
          {"vi":"Lưới dưới đây có 6 ô tô màu. Cắt ra rồi gấp thì được một hộp lập phương kín. Ô ở hàng 1 nằm đối diện với ô nào?","en":"The grid has 6 coloured squares. Cut them out and fold to make a closed cube. Which square ends up opposite the one in row 1?"},
          {"vi":"Ô ở hàng 3","en":"The square in row 3"},
          [{"vi":"Ô đầu tiên ở hàng 2","en":"The first square in row 2","loi":{"vi":"Hai ô này chung một cạnh. Gấp lên thì chúng kề nhau hay đối diện nhau?","en":"These two share an edge. After folding, are they next to each other or opposite?"}},
            {"vi":"Ô thứ hai ở hàng 2","en":"The second square in row 2","loi":{"vi":"Con cuộn cả hàng 2 thành một vòng. Ô ở hàng 1 đóng vào chỗ nào của vòng ấy?","en":"Roll row 2 into a loop. Which part of the loop does the square in row 1 close?"}},
            {"vi":"Ô cuối cùng ở hàng 2","en":"The last square in row 2","loi":{"vi":"Trong hàng 2, ô cuối cùng đối diện với ô nào? Con đếm cách một ô.","en":"Within row 2, which square is opposite the last one? Skip one square and count."}}],
          {"vi":"Hàng 2 cuộn thành bốn mặt xung quanh. Ô ở hàng 1 đóng một đầu, ô ở hàng 3 đóng đầu kia, nên hai ô này đối diện nhau.","en":"Row 2 rolls into the four side faces. The square in row 1 closes one end and the one in row 3 closes the other, so they are opposite."},
          {"loai":"luoi","dong":["#...","####","..#."],"alt":{"vi":"Lưới 3 hàng 4 cột gồm 6 ô vuông: hàng 1 có ô kín ở cột 1, hàng 2 có cả 4 ô kín, hàng 3 có ô kín ở cột 3.","en":"A 3-by-4 grid with 6 squares: row 1 has column 1 filled, row 2 has all 4 filled, row 3 has column 3 filled."}}),
        q("m5-ne-cube-de2", "m5-nets", 3,
          {"vi":"Trong lưới có 6 ô tô màu, gấp lại được một hộp lập phương kín. Ô thứ hai của hàng 1 nằm đối diện với ô nào?","en":"The grid has 6 coloured squares that fold into a closed cube. Which square is opposite the second one in row 1?"},
          {"vi":"Ô thứ hai của hàng 2","en":"The second square in row 2"},
          [{"vi":"Ô thứ nhất của hàng 1","en":"The first square in row 1","loi":{"vi":"Hai ô này chung một cạnh. Gấp lên thì chúng kề nhau hay đối diện nhau?","en":"These two share an edge. After folding, are they next to each other or opposite?"}},
            {"vi":"Ô thứ nhất của hàng 2","en":"The first square in row 2","loi":{"vi":"Con đặt ô thứ ba của hàng 1 nằm yên trên bàn, rồi dựng hai ô chạm vào nó.","en":"Keep the third square in row 1 flat on the table, then stand up the two squares that touch it."}},
            {"vi":"Ô thứ ba của hàng 2","en":"The third square in row 2","loi":{"vi":"Trong hàng 2, ô thứ ba cách ô thứ nhất đúng một ô. Vậy hai ô nào đối diện nhau?","en":"In row 2 the third square is one square away from the first. So which two are opposite?"}}],
          {"vi":"Đặt ô thứ ba của hàng 1 làm đáy. Ô thứ hai của hàng 1 dựng thành mặt trái, ô ngay dưới đáy thành mặt trước. Ô kế tiếp ở hàng 2 gập thành mặt phải, đối diện mặt trái.","en":"Use the third square in row 1 as the base. The second one stands up as the left face, and the one just below the base is the front. The next one in row 2 folds to the right face, opposite the left."},
          {"loai":"luoi","dong":["###..","..###"],"alt":{"vi":"Lưới 2 hàng 5 cột: hàng 1 có 3 ô kín đầu tiên, hàng 2 có 3 ô kín cuối cùng.","en":"A 2-by-5 grid: row 1 has the first 3 squares filled, row 2 has the last 3 squares filled."}}),
        q("m5-ne-cube-tt1", "m5-nets", 0,
          {"vi":"Khoa có một tờ bìa hình chữ nhật dài 32 cm, rộng 27 cm. Khoa cắt liền một mảnh như trong hình để gấp hộp lập phương. Cạnh hộp dài nhất là mấy xăng-ti-mét, tính theo số tự nhiên?","en":"Khoa has a sheet of card 32 cm long and 27 cm wide. Khoa cuts one piece like the one shown to fold a cube. What is the longest edge the cube can have, in whole centimetres?"},
          {"vi":"8 cm","en":"8 cm"},
          [{"vi":"9 cm","en":"9 cm","loi":{"vi":"Con thử theo chiều dài: 4 ô, mỗi ô 9 cm, thì cần mấy xăng-ti-mét?","en":"Try the long side: 4 squares of 9 cm each. How many centimetres is that?"}},
            {"vi":"6 cm","en":"6 cm","loi":{"vi":"Con thử xoay mảnh bìa: hàng 4 ô nên nằm theo cạnh nào của tờ giấy?","en":"Try turning the piece: which side of the sheet should the row of 4 squares lie along?"}},
            {"vi":"5 cm","en":"5 cm","loi":{"vi":"Con lấy 32 chia cho 6 ô. Trong hình, hàng dài nhất có mấy ô?","en":"You shared 32 between 6 squares. How many squares are in the longest row?"}}],
          {"vi":"Đặt hàng 4 ô theo chiều dài: 32 : 4 = 8 cm. Chiều kia có 3 ô, 3 × 8 = 24 cm, vẫn vừa 27 cm. Cạnh 9 cm thì cần 36 cm, không đủ.","en":"Lay the row of 4 along the length: 32 ÷ 4 = 8 cm. The other way has 3 squares, 3 × 8 = 24 cm, which fits in 27 cm. 9 cm would need 36 cm, too long."},
          {"loai":"luoi","dong":[".#..","####",".#.."],"alt":{"vi":"Lưới 3 hàng 4 cột có 6 ô tô màu xếp hình chữ thập: hàng 1 tô cột 2, hàng 2 tô cả 4 cột, hàng 3 tô cột 2.","en":"A 3-by-4 grid with 6 coloured squares in a cross: row 1 has column 2, row 2 has all 4 columns, row 3 has column 2."}}),
        q("m5-ne-cube-tt2", "m5-nets", 2,
          {"vi":"Một tờ bìa gấp được hộp lập phương: bốn ô 1, 2, 3, 4 xếp thẳng hàng, ô 5 ở phía trên ô 2, ô 6 ở phía dưới ô 2. Mặt 1 đối diện mặt 3. Nếu cắt ô 1 rồi dán vào cạnh bên kia của ô 4 thì mặt 1 đối diện mặt nào?","en":"A piece of card folds into a cube. Squares 1, 2, 3, 4 are in a row, 5 is above 2 and 6 is below 2. Face 1 is opposite face 3. If square 1 is cut off and stuck to the far side of square 4, which face is opposite face 1?"},
          {"vi":"Vẫn là mặt 3","en":"Still face 3"},
          [{"vi":"Đổi thành mặt 2","en":"Now face 2","loi":{"vi":"Hàng mới là 2, 3, 4, 1. Cuộn thành vòng thì ô đầu và ô cuối có chạm nhau không?","en":"The new row is 2, 3, 4, 1. When it rolls into a loop, do the first and last squares touch?"}},
            {"vi":"Đổi thành mặt 4","en":"Now face 4","loi":{"vi":"Ô 1 vừa được dán vào cạnh ô 4. Hai ô chung cạnh thì đối diện nhau được không?","en":"Square 1 is now stuck to square 4. Can two squares that share an edge be opposite?"}},
            {"vi":"Đổi thành mặt 5","en":"Now face 5","loi":{"vi":"Ô 5 đóng một đầu của vòng. Đầu kia do ô nào đóng?","en":"Square 5 closes one end of the loop. Which square closes the other end?"}}],
          {"vi":"Hàng mới 2, 3, 4, 1 cuộn lại vẫn thành đúng cái vòng cũ. Hai ô cách nhau một ô thì đối diện nhau: 2 với 4, 3 với 1.","en":"The new row 2, 3, 4, 1 rolls into the very same loop. Squares with one between them are opposite: 2 and 4, 3 and 1."}),
        q("m5-ne-box-de1", "m5-nets", 2,
          {"vi":"Bảng ghi kích thước các mặt của một hộp chữ nhật kín. Mặt 6 phải có kích thước nào?","en":"The table shows the sizes of the faces of a closed box. What size must Face 6 be?"},
          {"vi":"8 cm × 5 cm","en":"8 cm × 5 cm"},
          [{"vi":"12 cm × 8 cm","en":"12 cm × 8 cm","loi":{"vi":"Trong bảng đã có mấy mặt cỡ này? Một hộp có mấy mặt đối diện bằng nhau?","en":"How many faces of this size are already in the table? How many equal opposite faces go together?"}},
            {"vi":"12 cm × 5 cm","en":"12 cm × 5 cm","loi":{"vi":"Con ghép đôi các mặt giống nhau. Mặt nào còn lẻ?","en":"Pair up the faces that match. Which one has no partner?"}},
            {"vi":"8 cm × 8 cm","en":"8 cm × 8 cm","loi":{"vi":"Trong bảng có mặt nào cỡ này không? Mặt đối diện thì phải thế nào với nhau?","en":"Is there a face this size in the table? What must be true of opposite faces?"}}],
          {"vi":"Hộp chữ nhật có ba cặp mặt bằng nhau. Mặt 1 đi với Mặt 4, Mặt 2 đi với Mặt 5. Mặt 3 còn lẻ, nên Mặt 6 là 8 cm × 5 cm.","en":"A box has three pairs of equal faces. Face 1 goes with Face 4, and Face 2 with Face 5. Face 3 has no partner, so Face 6 is 8 cm × 5 cm."},
          {"loai":"bang","cot":[{"vi":"Mặt hộp","en":"Face"},{"vi":"Dài","en":"Length"},{"vi":"Rộng","en":"Width"}],"hang":[[{"vi":"Mặt 1","en":"Face 1"},"12 cm","8 cm"],[{"vi":"Mặt 2","en":"Face 2"},"12 cm","5 cm"],[{"vi":"Mặt 3","en":"Face 3"},"8 cm","5 cm"],[{"vi":"Mặt 4","en":"Face 4"},"12 cm","8 cm"],[{"vi":"Mặt 5","en":"Face 5"},"12 cm","5 cm"],[{"vi":"Mặt 6","en":"Face 6"},"?","?"]],"alt":{"vi":"Bảng kích thước 6 mặt hộp: Mặt 1 và 4 là 12 × 8 cm, Mặt 2 và 5 là 12 × 5 cm, Mặt 3 là 8 × 5 cm, Mặt 6 chưa biết.","en":"Table of 6 box faces: Faces 1 and 4 are 12 × 8 cm, Faces 2 and 5 are 12 × 5 cm, Face 3 is 8 × 5 cm, Face 6 unknown."}}),
        q("m5-ne-box-de2", "m5-nets", 0,
          {"vi":"Hương ghép một khay không nắp, đáy 10 cm × 6 cm, cao 4 cm. Bảng ghi số tấm bìa mỗi cỡ trong bốn bộ. Bộ nào vừa đủ, không thừa tấm nào?","en":"Huong makes a tray with no lid. The base is 10 cm × 6 cm and it is 4 cm high. The table shows the pieces of each size in four kits. Which kit is just right, with nothing left over?"},
          {"vi":"Bộ B","en":"Kit B"},
          [{"vi":"Bộ A","en":"Kit A","loi":{"vi":"Bộ này ghép được hộp kín. Khay của Hương có nắp không?","en":"This kit makes a closed box. Does Huong’s tray have a lid?"}},
            {"vi":"Bộ C","en":"Kit C","loi":{"vi":"Con đếm số thành quanh khay: bên trái, bên phải, trước, sau. Bộ này đủ chưa?","en":"Count the walls of the tray: left, right, front, back. Does this kit have them all?"}},
            {"vi":"Bộ D","en":"Kit D","loi":{"vi":"Cỡ 10×6 là đáy. Khay cần mấy tấm cỡ ấy?","en":"The 10×6 size is the base. How many of those does the tray need?"}}],
          {"vi":"Khay cần 1 đáy 10 × 6, hai thành 10 × 4 và hai thành 6 × 4. Chỉ Bộ B có đúng 1, 2, 2 tấm.","en":"The tray needs 1 base of 10 × 6, two walls of 10 × 4 and two walls of 6 × 4. Only Kit B has 1, 2, 2 pieces."},
          {"loai":"bang","cot":[{"vi":"Bộ","en":"Kit"},{"vi":"10×6","en":"10×6"},{"vi":"10×4","en":"10×4"},{"vi":"6×4","en":"6×4"}],"hang":[[{"vi":"Bộ A","en":"Kit A"},"2","2","2"],[{"vi":"Bộ B","en":"Kit B"},"1","2","2"],[{"vi":"Bộ C","en":"Kit C"},"1","2","1"],[{"vi":"Bộ D","en":"Kit D"},"2","1","2"]],"alt":{"vi":"Bảng số mảnh bìa cỡ 10×6, 10×4, 6×4: Bộ A (2, 2, 2); Bộ B (1, 2, 2); Bộ C (1, 2, 1); Bộ D (2, 1, 2).","en":"Table of piece counts for 10×6, 10×4, 6×4: Kit A (2, 2, 2); Kit B (1, 2, 2); Kit C (1, 2, 1); Kit D (2, 1, 2)."}}),
        q("m5-ne-box-tt1", "m5-nets", 3,
          {"vi":"Lan làm hộp trà hình trụ, đáy là hình tròn đường kính 10 cm. Tấm bìa nào trong bảng quấn vừa đúng một vòng quanh đáy?","en":"Lan makes a tea tin shaped like a cylinder. Its round base is 10 cm across. Which strip in the table wraps around the base exactly once?"},
          {"vi":"Tấm C","en":"Strip C"},
          [{"vi":"Tấm A","en":"Strip A","loi":{"vi":"10 cm là đi thẳng qua giữa đáy. Đi vòng quanh đáy thì dài hơn hay ngắn hơn?","en":"10 cm goes straight across the base. Is going all the way round longer or shorter?"}},
            {"vi":"Tấm B","en":"Strip B","loi":{"vi":"Đi thẳng qua đáy rồi quay lại là 20 cm. Đi vòng theo mép tròn thì dài mấy lần đường kính?","en":"Straight across and back is 20 cm. How many times the diameter is the way round the edge?"}},
            {"vi":"Tấm D","en":"Strip D","loi":{"vi":"Con lấy 5 × 3,14. Số 5 là gì của đáy: đường kính hay bán kính?","en":"This is 5 × 3.14. What is 5 here, the diameter or the radius?"}}],
          {"vi":"Chiều dài tấm bìa thân hình trụ bằng chu vi đáy tròn: 10 × 3,14 = 31,4 cm, nên chọn Tấm C.","en":"The strip length equals the circular base circumference: 10 × 3.14 = 31.4 cm, so choose Strip C."},
          {"loai":"bang","cot":[{"vi":"Tấm thân","en":"Strip"},{"vi":"Chiều dài","en":"Length"}],"hang":[[{"vi":"Tấm A","en":"Strip A"},"10 cm"],[{"vi":"Tấm B","en":"Strip B"},"20 cm"],[{"vi":"Tấm C","en":"Strip C"},{"vi":"31,4 cm","en":"31.4 cm"}],[{"vi":"Tấm D","en":"Strip D"},{"vi":"15,7 cm","en":"15.7 cm"}]],"alt":{"vi":"Bảng chiều dài bốn tấm bìa: Tấm A 10 cm, Tấm B 20 cm, Tấm C 31,4 cm, Tấm D 15,7 cm.","en":"Table of four strip lengths: Strip A 10 cm, Strip B 20 cm, Strip C 31.4 cm, Strip D 15.7 cm."}}),
        q("m5-ne-box-tt2", "m5-nets", 1,
          {"vi":"Hộp bút kín dài 12 cm, rộng 7 cm, cao 3 cm. Hình khai triển của hộp có 6 hình chữ nhật. Nếu làm hộp cao 5 cm, giữ nguyên chiều dài và chiều rộng, thì mấy hình chữ nhật phải vẽ lại cỡ khác?","en":"A closed pencil box is 12 cm long, 7 cm wide and 3 cm high. Its net has 6 rectangles. If the box is made 5 cm high, with the same length and width, how many rectangles need a new size?"},
          {"vi":"4 hình","en":"4 of them"},
          [{"vi":"6 hình","en":"6 of them","loi":{"vi":"Đáy và nắp có cạnh nào là chiều cao không?","en":"Is the height one of the sides of the base or the lid?"}},
            {"vi":"2 hình","en":"2 of them","loi":{"vi":"Con đếm mặt trước và mặt sau rồi. Còn hai mặt bên trái, bên phải?","en":"That is the front and the back. What about the left and right faces?"}},
            {"vi":"3 hình","en":"3 of them","loi":{"vi":"Các mặt đối diện bằng nhau nên luôn đi theo cặp. Số này có chia được thành từng cặp không?","en":"Opposite faces match, so they come in pairs. Can this number be made of pairs?"}}],
          {"vi":"Mặt trước, mặt sau và hai mặt bên đều có một cạnh là chiều cao, nên phải vẽ lại. Đáy và nắp vẫn là 12 cm × 7 cm.","en":"The front, back and two side faces all have the height as a side, so they change. The base and lid stay 12 cm × 7 cm."})
      ]
    },
    {
      id: "toan5-bm-tong-ti", title: {"vi":"Toán 5 · Tổng và tỉ số","en":"Maths 5 · Sum and ratio"}, goal: GOAL,
      levels: [
        lv("m5-sr-solve", "Tìm hai số", "Find two numbers"),
        lv("m5-sr-reason", "Chọn cách làm và thử lại", "Choose a method and check")
      ],
      questions: [
        q("m5-sr-solve-de1", "m5-sum-ratio", 1,
          {"vi":"Thư viện xếp sách lên hai giá theo số liệu trong bảng. Giá nhiều sách hơn giá kia bao nhiêu quyển?","en":"A library puts books on two shelves, as the table shows. How many more books are on the fuller shelf?"},
          {"vi":"12 quyển","en":"12 books"},
          [{"vi":"48 quyển","en":"48 books","loi":{"vi":"Đây là số sách của một giá. Con tính cả giá kia rồi đọc lại câu hỏi.","en":"This is how many are on one shelf. Work out the other shelf too, then read the question again."}},
            {"vi":"60 quyển","en":"60 books","loi":{"vi":"Đây là số sách của một giá. Đề hỏi hơn bao nhiêu, vậy cần làm thêm gì?","en":"This is how many are on one shelf. The question asks how many more, so what is left to do?"}},
            {"vi":"27 quyển","en":"27 books","loi":{"vi":"Con lấy 108 chia cho 4. Cả hai giá gộp lại có mấy phần?","en":"This is 108 shared into 4. How many parts do both shelves have together?"}}],
          {"vi":"Tổng số phần bằng nhau là 4 + 5 = 9 phần. Một phần là 108 : 9 = 12 quyển. Hai giá hơn nhau 5 − 4 = 1 phần, tức 12 quyển.","en":"Total equal parts: 4 + 5 = 9. One part is 108 ÷ 9 = 12 books. The shelves differ by 5 − 4 = 1 part, or 12 books."},
          {"loai":"bang","cot":[{"vi":"Thông tin","en":"Detail"},{"vi":"Số liệu","en":"Value"}],"hang":[[{"vi":"Tổng số sách","en":"Total books"},{"vi":"108 quyển","en":"108 books"}],[{"vi":"Tỉ số hai giá","en":"Shelf ratio"},"4 : 5"]],"alt":{"vi":"Bảng ghi tổng số sách hai giá là 108 quyển và tỉ số sách giữa hai giá là 4 : 5.","en":"Table showing total books on two shelves is 108 and the ratio between shelves is 4:5."}}),
        q("m5-sr-solve-de2", "m5-sum-ratio", 3,
          {"vi":"Hai số có tổng là 72 và tỉ số là 4 : 5. Thảo tìm số lớn như trong sơ đồ. Bài làm của Thảo đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Two numbers add up to 72 and their ratio is 4:5. Thao finds the larger one as shown. Is Thao’s work right? If not, which step goes wrong first?"},
          {"vi":"Đúng cả ba bước","en":"All three steps are right"},
          [{"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Đề cho tổng hay cho hiệu? Vậy cần cộng hay trừ số phần?","en":"Are we given the sum or the difference? So do we add or subtract the parts?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Con tính lại 9 × 8 xem có ra tổng của hai số không.","en":"Work out 9 × 8. Does it give the sum of the two numbers?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Số lớn ứng với 4 phần hay 5 phần?","en":"Does the larger number have 4 parts or 5 parts?"}}],
          {"vi":"Thử lại: số bé là 8 × 4 = 32, và 32 + 40 = 72. Tỉ số 32 : 40 rút gọn thành 4 : 5. Cả ba bước đều đúng.","en":"Check: the smaller number is 8 × 4 = 32, and 32 + 40 = 72. The ratio 32:40 simplifies to 4:5. All three steps are right."},
          {"loai":"day","o":[{"vi":"4 + 5 = 9 phần","en":"4 + 5 = 9 parts"},{"vi":"Một phần: 72 : 9 = 8","en":"One part: 72 ÷ 9 = 8"},{"vi":"Số lớn: 8 × 5 = 40","en":"Larger: 8 × 5 = 40"}],"alt":{"vi":"Sơ đồ ba bước làm của Thảo: 4 + 5 = 9 phần; tiếp theo Một phần: 72 : 9 = 8; tiếp theo Số lớn: 8 × 5 = 40.","en":"Three-step chain of Thao’s work: 4 + 5 = 9 parts; then One part: 72 ÷ 9 = 8; then Larger: 8 × 5 = 40."}}),
        q("m5-sr-solve-tt1", "m5-sum-ratio", 0,
          {"vi":"Buổi tối, An có 90 phút để đọc truyện rồi vẽ tranh, không nghỉ. Thời gian đọc và thời gian vẽ có tỉ số 2 : 3. An bắt đầu đọc lúc 19 giờ. Mấy giờ An chuyển sang vẽ?","en":"In the evening An has 90 minutes to read and then draw, with no break. Reading time to drawing time is 2:3. An starts reading at 7:00 pm. When does An start to draw?"},
          {"vi":"19 giờ 36 phút","en":"7:36 pm"},
          [{"vi":"19 giờ 45 phút","en":"7:45 pm","loi":{"vi":"Con chia đôi 90 phút. Hai việc có dài bằng nhau không?","en":"You split 90 minutes in half. Do the two activities take the same time?"}},
            {"vi":"19 giờ 54 phút","en":"7:54 pm","loi":{"vi":"Con xem lại: phần nào ứng với đọc, phần nào ứng với vẽ?","en":"Look again: which number of parts is for reading, and which is for drawing?"}},
            {"vi":"19 giờ 18 phút","en":"7:18 pm","loi":{"vi":"18 phút mới là một phần. Đọc truyện chiếm mấy phần?","en":"18 minutes is only one part. How many parts does reading take?"}}],
          {"vi":"Tổng số phần là 2 + 3 = 5. Một phần là 90 : 5 = 18 phút. Đọc hết 18 × 2 = 36 phút, nên An chuyển sang vẽ lúc 19 giờ 36 phút.","en":"There are 2 + 3 = 5 parts. One part is 90 ÷ 5 = 18 minutes. Reading takes 18 × 2 = 36 minutes, so An starts to draw at 7:36 pm."}),
        q("m5-sr-solve-tt2", "m5-sum-ratio", 2,
          {"vi":"Cửa hàng nhập cam và quýt, tất cả 60 kg, tỉ số cam và quýt là 2 : 3, nên có 24 kg cam. Nếu vẫn nhập 60 kg nhưng tỉ số là 1 : 3 thì lượng cam đổi thế nào?","en":"A shop orders 60 kg of oranges and tangerines in the ratio 2:3, so there are 24 kg of oranges. If it still orders 60 kg but in the ratio 1:3, how does the amount of oranges change?"},
          {"vi":"Giảm 9 kg, còn 15 kg","en":"Down 9 kg, to 15 kg"},
          [{"vi":"Giảm 4 kg, còn 20 kg","en":"Down 4 kg, to 20 kg","loi":{"vi":"Con lấy 60 chia cho 3. Cả cam và quýt có mấy phần?","en":"This is 60 shared into 3. How many parts do oranges and tangerines make together?"}},
            {"vi":"Giảm 12 kg, còn 12 kg","en":"Down 12 kg, to 12 kg","loi":{"vi":"Cam từ 2 phần xuống 1 phần. Nhưng mỗi phần có còn nặng như cũ không?","en":"Oranges go from 2 parts to 1. But does each part still weigh the same?"}},
            {"vi":"Tăng 9 kg, thành 33 kg","en":"Up 9 kg, to 33 kg","loi":{"vi":"So với quýt, cam bây giờ chiếm nhiều hơn hay ít hơn lúc trước?","en":"Compared with tangerines, are there more oranges now or fewer?"}}],
          {"vi":"Tỉ số mới có 1 + 3 = 4 phần. Một phần là 60 : 4 = 15 kg, đó là lượng cam. Giảm 24 − 15 = 9 kg.","en":"The new ratio has 1 + 3 = 4 parts. One part is 60 ÷ 4 = 15 kg, and that is the oranges. It goes down by 24 − 15 = 9 kg."}),
        q("m5-sr-reason-de1", "m5-sum-ratio", 2,
          {"vi":"Cô có 35 cái kẹo, chia hết vào hai túi, không bẻ cái nào. Số kẹo hai túi có thể theo tỉ số nào?","en":"A teacher puts all 35 sweets into two bags and breaks none. Which ratio could the two bags have?"},
          {"vi":"2 : 3","en":"2:3"},
          [{"vi":"1 : 2","en":"1:2","loi":{"vi":"Tỉ số này có tất cả mấy phần? Con thử chia 35 cho số phần ấy.","en":"How many parts are there in all? Try sharing 35 into that many."}},
            {"vi":"3 : 5","en":"3:5","loi":{"vi":"35 chia hết cho 5, nhưng tổng số phần có phải là 5 không?","en":"35 can be shared into 5, but is the total number of parts 5?"}},
            {"vi":"4 : 5","en":"4:5","loi":{"vi":"Con cộng số phần của hai túi. 35 có chia hết cho tổng ấy không?","en":"Add the parts of the two bags. Can 35 be shared into that many with none left?"}}],
          {"vi":"Tổng số phần phải chia hết được 35 cái. 2 + 3 = 5 và 35 : 5 = 7, nên hai túi có 14 và 21 cái. Tổng 3, 8 hay 9 phần thì chia còn dư.","en":"35 must share exactly into all the parts. 2 + 3 = 5 and 35 ÷ 5 = 7, so the bags hold 14 and 21. With 3, 8 or 9 parts some sweets are left over."}),
        q("m5-sr-reason-de2", "m5-sum-ratio", 0,
          {"vi":"Hai số có tổng là 48, số bé bằng 1/3 số lớn. Duy tìm hai số như trong sơ đồ. Bài làm của Duy đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Two numbers add up to 48. The smaller is 1/3 of the larger. Duy finds them as shown. Is Duy’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 2","en":"It goes wrong at step 2"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con thử lại hai điều: 16 và 32 có tổng đúng chưa? 16 có bằng 1/3 của 32 không?","en":"Check two things: do 16 and 32 have the right sum? Is 16 equal to 1/3 of 32?"}},
            {"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Số bé 1 phần, số lớn 3 phần. Cả hai có mấy phần?","en":"The smaller has 1 part and the larger has 3. How many is that together?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Lấy tổng trừ số bé thì ra số lớn. Cách làm này có sai không, hay sai từ trước đó?","en":"The sum minus the smaller gives the larger. Is this method wrong, or did it go wrong earlier?"}}],
          {"vi":"Có 4 phần nên một phần là 48 : 4 = 12, không phải 48 : 3. Hai số đúng là 12 và 36: tổng 48, và 12 bằng 1/3 của 36.","en":"There are 4 parts, so one part is 48 ÷ 4 = 12, not 48 ÷ 3. The right numbers are 12 and 36: they add to 48, and 12 is 1/3 of 36."},
          {"loai":"day","o":[{"vi":"1 + 3 = 4 phần","en":"1 + 3 = 4 parts"},{"vi":"Số bé: 48 : 3 = 16","en":"Smaller: 48 ÷ 3 = 16"},{"vi":"Số lớn: 48 − 16 = 32","en":"Larger: 48 − 16 = 32"}],"alt":{"vi":"Sơ đồ ba bước làm của Duy: 1 + 3 = 4 phần; tiếp theo Số bé: 48 : 3 = 16; tiếp theo Số lớn: 48 − 16 = 32.","en":"Three-step chain of Duy’s work: 1 + 3 = 4 parts; then Smaller: 48 ÷ 3 = 16; then Larger: 48 − 16 = 32."}}),
        q("m5-sr-reason-tt1", "m5-sum-ratio", 3,
          {"vi":"Nhãn chai si-rô ghi: pha 1 phần si-rô với 4 phần nước. Ngân rót 375 ml si-rô vào bình rồi thêm nước cho đủ 1 500 ml. So với nhãn, bình của Ngân thế nào?","en":"The label on a syrup bottle says: mix 1 part syrup with 4 parts water. Ngan pours 375 ml of syrup into a jug and adds water to make 1 500 ml. How does the jug compare with the label?"},
          {"vi":"Thừa 75 ml si-rô","en":"75 ml too much syrup"},
          [{"vi":"Pha vừa đúng như nhãn","en":"Just as the label says","loi":{"vi":"Con lấy 1 500 chia cho 4. Cả bình có 4 phần hay nhiều hơn?","en":"You shared 1 500 into 4. Does the whole jug have 4 parts, or more?"}},
            {"vi":"Thiếu 75 ml si-rô","en":"75 ml too little syrup","loi":{"vi":"Con tính một phần của cả bình rồi so với 375 ml.","en":"Work out one part of the whole jug, then compare it with 375 ml."}},
            {"vi":"Thừa 300 ml si-rô","en":"300 ml too much syrup","loi":{"vi":"300 ml là lượng si-rô nhãn cần. Ngân rót hơn lượng ấy bao nhiêu?","en":"300 ml is what the label needs. How much more than that did Ngan pour?"}}],
          {"vi":"Cả bình có 1 + 4 = 5 phần, mỗi phần 1 500 : 5 = 300 ml. Si-rô chỉ cần 300 ml mà Ngân rót 375 ml, thừa 75 ml.","en":"The whole jug has 1 + 4 = 5 parts of 1 500 ÷ 5 = 300 ml each. It needs 300 ml of syrup, but Ngan poured 375 ml, so 75 ml too much."}),
        q("m5-sr-reason-tt2", "m5-sum-ratio", 1,
          {"vi":"Hạt gieo ở chậu nhỏ và chậu lớn có tỉ số 3 : 5. Biết cả hai chậu có 32 hạt thì chậu nhỏ có 12 hạt. Nếu 32 lại là số hạt chậu lớn nhiều hơn chậu nhỏ thì chậu nhỏ có bao nhiêu hạt?","en":"Seeds in a small pot and a big pot are in the ratio 3:5. If both pots have 32 seeds in all, the small pot has 12. If instead the big pot has 32 more seeds than the small pot, how many are in the small pot?"},
          {"vi":"48 hạt","en":"48 seeds"},
          [{"vi":"12 hạt","en":"12 seeds","loi":{"vi":"Chậu lớn hơn chậu nhỏ 32 hạt. Con thử xem 12 hạt và 20 hạt có hơn nhau như thế không.","en":"The big pot has 32 more. Do 12 and 20 seeds differ by that much?"}},
            {"vi":"16 hạt","en":"16 seeds","loi":{"vi":"Đây mới là một phần. Chậu nhỏ có mấy phần?","en":"This is only one part. How many parts does the small pot have?"}},
            {"vi":"80 hạt","en":"80 seeds","loi":{"vi":"Con thử tính cả chậu kia. Chậu này là chậu nhỏ hay chậu lớn?","en":"Work out the other pot as well. Is this the small pot or the big one?"}}],
          {"vi":"Lần này biết hiệu nên trừ số phần: 5 − 3 = 2 phần, một phần là 32 : 2 = 16 hạt. Chậu nhỏ có 16 × 3 = 48 hạt, chậu lớn 80 hạt.","en":"Now we know the difference, so subtract the parts: 5 − 3 = 2 parts, and one part is 32 ÷ 2 = 16 seeds. The small pot has 16 × 3 = 48 and the big pot has 80."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi9Drills };
})(typeof window === 'undefined' ? globalThis : window);

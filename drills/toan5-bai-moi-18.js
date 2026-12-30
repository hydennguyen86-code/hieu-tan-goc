/* Bộ luyện Toán 5 cho các bài mới, phần 18: 4 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-16.test.js.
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
    'cot': function (h) {
      var n = h.cot.length, top = Math.ceil(Math.max.apply(null, h.cot.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, most = 1, fit = Math.floor((w - 6) / 11);
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      h.cot.forEach(function (c, i) {
        s += box(x0 + (i + 0.5) * w - 20, y0 - c.so / h.vach * g, 40, c.so / h.vach * g, '#7dd3fc', '#0369a1', 0, ' data-part="bar"') + label(x0 + (i + 0.5) * w, y0 + 26, c.nhan, fit);
        most = Math.max(most, rows(c.nhan, fit));
      });
      return [y0 + 16 + most * 23, s];
    },
    'luoi': function (h) {
      var c = Math.min(36, Math.floor(360 / h.dong[0].length)), x0 = 200 - h.dong[0].length * c / 2, s = '';
      h.dong.forEach(function (d, r) { d.split('').forEach(function (ch, k) {
        var x = x0 + k * c, y = 14 + r * c;
        s += box(x, y, c, c, ch === '#' ? '#86efac' : '#ffffff', LINE, 0, ' data-cell="' + ch + '"');
        if (ch === 'n') s += poly([[x, y + c], [x + c, y + c], [x + c, y]], '#86efac');
      }); });
      return [28 + h.dong.length * c, s];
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

  KL.toan5BaiMoi18Drills = [
    {
      id: "toan5-bm-khai-trien-2", title: {"vi":"Toán 5 · Hình khai triển (thêm)","en":"Maths 5 · Nets (more)"}, goal: GOAL,
      levels: [
        lv("m5-ne-cube", "Gấp hình lập phương", "Fold a cube"),
        lv("m5-ne-box", "Gấp hộp và hình trụ", "Fold boxes and cylinders")
      ],
      questions: [
        q("m5-ne-cube-de3", "m5-nets", 1,
          {"vi":"Lưới ô này có 5 ô tô màu, đếm hàng từ trên xuống, cột từ trái sang. Tô thêm ô nào thì cắt ra gấp được hộp lập phương kín?","en":"This grid has 5 coloured squares. Count rows from the top and columns from the left. Which square should you colour too, so that it folds into a closed cube?"},
          {"vi":"Hàng 2, cột 5","en":"Row 2, column 5"},
          [{"vi":"Hàng 1, cột 4","en":"Row 1, column 4","loi":{"vi":"Khi đó có bốn ô chụm lại thành một ô vuông lớn. Chỗ ấy gấp có đè lên nhau không?","en":"Then four squares make one bigger square. Do faces overlap when you fold there?"}},
            {"vi":"Hàng 2, cột 2","en":"Row 2, column 2","loi":{"vi":"Ô này nằm ngay dưới ô giữa của hàng 1. Con nhìn xem có bốn ô chụm vào một điểm không?","en":"This is just under the middle square of row 1. Do four squares meet at one point?"}},
            {"vi":"Hàng 2, cột 1","en":"Row 2, column 1","loi":{"vi":"Con thử gấp: ô này có trùng chỗ với ô hàng 2, cột 4 không?","en":"Try folding it: does this square land on the same face as row 2, column 4?"}}],
          {"vi":"Thêm ô hàng 2, cột 5 thì mỗi hàng có một dải ba ô, hai dải chung một cạnh. Gấp lại, sáu ô thành sáu mặt khác nhau.","en":"With row 2, column 5 each row has a strip of three, and the strips share one edge. Folded, the six squares become six different faces."},
          {"loai":"luoi","dong":["###..","..##."],"alt":{"vi":"Lưới 2 hàng 5 cột, 5 ô tô màu: hàng 1 tô cột 1, 2, 3; hàng 2 tô cột 3, 4.","en":"A 2-by-5 grid with 5 coloured squares: row 1 columns 1, 2, 3; row 2 columns 3, 4."}}),
        q("m5-ne-cube-de4", "m5-nets", 3,
          {"vi":"Lan nói: “Trên hình khai triển của hộp lập phương, hai ô chung một cạnh có thể thành hai mặt đối diện.” Lan nói đúng không?","en":"Lan says: “On a net of a cube, two squares that share an edge can become opposite faces.” Is Lan right?"},
          {"vi":"Sai, hai ô ấy luôn thành hai mặt kề nhau","en":"No, they always become faces next to each other"},
          [{"vi":"Đúng, khi hai ô ấy nằm ở đầu một dải bốn ô","en":"Yes, when they are at the end of a strip of four","loi":{"vi":"Con gấp một nếp giữa hai ô. Hai mặt ấy còn dính nhau ở đâu?","en":"Fold once between the two squares. Where do the two faces still touch?"}},
            {"vi":"Đúng, khi gấp hai ô ấy ngược chiều nhau","en":"Yes, when you fold them in opposite directions","loi":{"vi":"Gấp ra trước hay ra sau, nếp gấp có mất đi không?","en":"If you fold forward or back, does the fold go away?"}},
            {"vi":"Sai, hai ô ấy luôn đè khít lên nhau","en":"No, they always lie on top of each other","loi":{"vi":"Gấp vuông góc thì hai mặt có áp vào nhau không?","en":"If you fold to a right angle, do the two faces lie flat together?"}}],
          {"vi":"Nếp gấp giữa hai ô trở thành một cạnh của hộp, nên hai mặt vẫn chung cạnh ấy. Hai mặt đối diện thì không chung cạnh nào.","en":"The fold between the squares becomes an edge of the box, so the two faces still share it. Opposite faces share no edge."}),
        q("m5-ne-cube-tt3", "m5-nets", 0,
          {"vi":"Minh lỡ cắt mảnh bìa có 7 ô như trong hình, đếm hàng từ trên xuống, cột từ trái sang. Bỏ ô nào thì phần còn lại gấp được hộp lập phương kín?","en":"By mistake Minh cuts a card with 7 squares, as shown. Count rows from the top and columns from the left. Which square should go so that the rest folds into a closed cube?"},
          {"vi":"Hàng 1, cột 4","en":"Row 1, column 4"},
          [{"vi":"Hàng 1, cột 1","en":"Row 1, column 1","loi":{"vi":"Bỏ ô này rồi, bốn ô ở cột 3 và cột 4 còn chụm vào nhau không?","en":"Without it, do the four squares in columns 3 and 4 still sit in a block?"}},
            {"vi":"Hàng 2, cột 4","en":"Row 2, column 4","loi":{"vi":"Bỏ ô này thì ô hàng 2, cột 5 còn dính vào mảnh bìa không?","en":"Without it, is row 2, column 5 still joined to the card?"}},
            {"vi":"Hàng 2, cột 5","en":"Row 2, column 5","loi":{"vi":"Con nhìn cột 3 và cột 4: bốn ô chụm quanh một điểm thì gấp được không?","en":"Look at columns 3 and 4: can four squares around one point fold?"}}],
          {"vi":"Bốn ô ở cột 3, 4 chụm quanh một điểm nên không gấp được. Bỏ ô hàng 1, cột 4 thì còn hai dải ba ô lệch nhau, gấp vừa kín.","en":"Four squares in columns 3 and 4 meet at one point, so they cannot fold. Take away row 1, column 4 and two strips of three are left. They close up."},
          {"loai":"luoi","dong":["####.","..###"],"alt":{"vi":"Lưới 2 hàng 5 cột, 7 ô tô màu: hàng 1 tô cột 1 đến 4; hàng 2 tô cột 3 đến 5.","en":"A 2-by-5 grid with 7 coloured squares: row 1 columns 1 to 4; row 2 columns 3 to 5."}}),
        q("m5-ne-cube-tt4", "m5-nets", 2,
          {"vi":"Mảnh bìa trong hình gấp được hộp kín, đếm hàng từ trên xuống, cột từ trái sang. Nếu muốn hộp không nắp, đáy là ô hàng 2, cột 2, thì cắt bỏ ô nào?","en":"The card shown folds into a closed box. Count rows from the top and columns from the left. If you want no lid, and row 2, column 2 is the bottom, which square do you cut off?"},
          {"vi":"Hàng 2, cột 4","en":"Row 2, column 4"},
          [{"vi":"Hàng 2, cột 1","en":"Row 2, column 1","loi":{"vi":"Ô này chung cạnh với đáy. Nó thành nắp hay thành bên?","en":"This square shares an edge with the bottom. Is it a lid or a side?"}},
            {"vi":"Hàng 1, cột 2","en":"Row 1, column 2","loi":{"vi":"Gấp lên thì ô này đứng cạnh đáy. Nắp phải nằm ở đâu so với đáy?","en":"Folded up, this stands beside the bottom. Where should a lid be?"}},
            {"vi":"Hàng 3, cột 2","en":"Row 3, column 2","loi":{"vi":"Ô này chung cạnh với đáy. Hai mặt đối diện có chung cạnh không?","en":"This shares an edge with the bottom. Do opposite faces share an edge?"}}],
          {"vi":"Nắp là mặt đối diện đáy. Trong dải bốn ô, hai ô cách nhau một ô thì đối diện nhau: cột 2 với cột 4.","en":"The lid is opposite the bottom. In a strip of four, squares with one square between them are opposite: column 2 and column 4."},
          {"loai":"luoi","dong":[".#..","####",".#.."],"alt":{"vi":"Lưới 3 hàng 4 cột có 6 ô tô màu: hàng 1 tô cột 2, hàng 2 tô cả 4 cột, hàng 3 tô cột 2.","en":"A 3-by-4 grid with 6 coloured squares: row 1 column 2, row 2 all 4 columns, row 3 column 2."}}),
        q("m5-ne-box-de3", "m5-nets", 2,
          {"vi":"Bảng ghi các tấm bìa ghép vừa kín một hộp chữ nhật. Đặt hộp đứng trên một mặt hình vuông thì hộp cao bao nhiêu?","en":"The table lists the cards that make one closed box exactly. Stand the box on a square face. How tall is it?"},
          {"vi":"9 cm","en":"9 cm"},
          [{"vi":"6 cm","en":"6 cm","loi":{"vi":"Đó là cạnh của mặt đáy vuông. Tấm nào đứng thẳng bên cạnh đáy?","en":"That is the side of the square base. Which cards stand up beside it?"}},
            {"vi":"15 cm","en":"15 cm","loi":{"vi":"Con cộng hai cạnh của một tấm. Tấm bìa đứng lên thì chỉ một cạnh là chiều cao.","en":"You added two sides of a card. When a card stands up, only one side is the height."}},
            {"vi":"36 cm","en":"36 cm","loi":{"vi":"Con nhân với số tấm. Bốn tấm ấy xếp chồng lên hay đứng quanh đáy?","en":"You multiplied by the number of cards. Do those four stack up or stand around the base?"}}],
          {"vi":"Hai tấm vuông 6 cm × 6 cm là đáy và nắp. Bốn tấm còn lại đứng quanh đáy: cạnh 6 cm khớp với đáy, cạnh kia là chiều cao.","en":"The two 6 cm × 6 cm squares are the bottom and top. The other four stand around the base: the 6 cm side fits the base, and the other side is the height."},
          {"loai":"bang","cot":[{"vi":"Cỡ tấm bìa","en":"Card size"},{"vi":"Số tấm","en":"How many"}],"hang":[["6 cm × 6 cm","2"],["9 cm × 6 cm","4"]],"alt":{"vi":"Bảng: cỡ 6 cm × 6 cm có 2 tấm; cỡ 9 cm × 6 cm có 4 tấm.","en":"Table: 2 cards of 6 cm × 6 cm; 4 cards of 9 cm × 6 cm."}}),
        q("m5-ne-box-de4", "m5-nets", 0,
          {"vi":"Bảng ghi cỡ một mặt đáy và một mặt bên (đơn vị: cm). Mặt đáy và mặt bên ở dòng nào không thể thuộc cùng một hộp chữ nhật?","en":"The table gives the size of one base and one side, in cm. In which row can the base and side not belong to the same box?"},
          {"vi":"Hộp 3","en":"Box 3"},
          [{"vi":"Hộp 1","en":"Box 1","loi":{"vi":"Hai mặt này đều có cạnh 10 cm. Ghép cạnh ấy vào nhau được không?","en":"Both faces have a 10 cm edge. Can you join them there?"}},
            {"vi":"Hộp 2","en":"Box 2","loi":{"vi":"Con tìm cạnh giống nhau, dù nó viết trước hay viết sau.","en":"Look for an equal edge, even if it is written first or last."}},
            {"vi":"Hộp 4","en":"Box 4","loi":{"vi":"Mặt bên hình vuông vẫn được. Cạnh của nó có khớp cạnh nào của đáy không?","en":"A square side is fine. Does its edge match an edge of the base?"}}],
          {"vi":"Mặt bên phải chung một cạnh với đáy. Hộp 1 chung cạnh 10, Hộp 2 chung cạnh 5, Hộp 4 chung cạnh 4. Hai mặt 9 × 7 và 8 × 4 không có cạnh nào bằng nhau.","en":"A side must share an edge with the base. Box 1 shares 10, Box 2 shares 5, Box 4 shares 4. Faces 9 × 7 and 8 × 4 have no equal edge."},
          {"loai":"bang","cot":[{"vi":"Hộp","en":"Box"},{"vi":"Đáy","en":"Base"},{"vi":"Mặt bên","en":"Side"}],"hang":[[{"vi":"Hộp 1","en":"Box 1"},"10 × 6","10 × 4"],[{"vi":"Hộp 2","en":"Box 2"},"12 × 5","5 × 7"],[{"vi":"Hộp 3","en":"Box 3"},"9 × 7","8 × 4"],[{"vi":"Hộp 4","en":"Box 4"},"11 × 4","4 × 4"]],"alt":{"vi":"Bảng đáy và mặt bên (cm): Hộp 1 (10×6; 10×4), Hộp 2 (12×5; 5×7), Hộp 3 (9×7; 8×4), Hộp 4 (11×4; 4×4)","en":"Table of base and side (cm): Box 1 (10×6; 10×4), Box 2 (12×5; 5×7), Box 3 (9×7; 8×4), Box 4 (11×4; 4×4)"}}),
        q("m5-ne-box-tt3", "m5-nets", 3,
          {"vi":"Hà quấn giấy một vòng quanh ống hình trụ có đường kính đáy 8 cm. Một đầu giấy cần dài thêm 1,5 cm để dán mép. Hà cắt giấy dài bao nhiêu (lấy π = 3,14)?","en":"Ha wraps paper once around a tube with a base 8 cm across. One end needs an extra 1.5 cm for glue. How long should the paper be (use π = 3.14)?"},
          {"vi":"26,62 cm","en":"26.62 cm"},
          [{"vi":"25,12 cm","en":"25.12 cm","loi":{"vi":"Giấy này vừa đúng một vòng. Còn chỗ dán mép thì sao?","en":"This goes round exactly once. What about the part for glue?"}},
            {"vi":"9,5 cm","en":"9.5 cm","loi":{"vi":"Con cộng mép dán vào đường kính. Giấy đi vòng quanh ống hay đi ngang qua đáy?","en":"You added the glue part to the distance across. Does the paper go around the tube or across the base?"}},
            {"vi":"28,12 cm","en":"28.12 cm","loi":{"vi":"Con cộng mép dán hai lần. Đề nói mấy đầu cần dài thêm?","en":"You added the glue part twice. How many ends need extra paper?"}}],
          {"vi":"Một vòng quanh đáy dài 8 × 3,14 = 25,12 cm. Thêm mép dán 1,5 cm: 25,12 + 1,5 = 26,62 cm.","en":"Once around the base is 8 × 3.14 = 25.12 cm. Add 1.5 cm for glue: 25.12 + 1.5 = 26.62 cm."}),
        q("m5-ne-box-tt4", "m5-nets", 1,
          {"vi":"Tờ giấy dài 31,4 cm, rộng 15,7 cm. Nam cuộn cho cạnh dài thành vòng tròn đáy, được ống cao 15,7 cm. Nếu cho cạnh ngắn thành vòng tròn đáy thì ống mới thế nào?","en":"A sheet is 31.4 cm long and 15.7 cm wide. Nam rolls it so the long side makes the base circle. The tube is 15.7 cm tall. If the short side makes the circle, how does the tube change?"},
          {"vi":"Cao gấp đôi, đường kính đáy còn một nửa","en":"Twice as tall, half as wide across"},
          [{"vi":"Cao gấp đôi, đường kính đáy vẫn như cũ","en":"Twice as tall, just as wide across","loi":{"vi":"Vòng tròn đáy bây giờ dài 15,7 cm. Vòng ngắn đi thì đường kính ra sao?","en":"The base circle is now 15.7 cm around. If it is shorter around, what happens to the width?"}},
            {"vi":"Cao như cũ, đường kính đáy còn một nửa","en":"Just as tall, half as wide across","loi":{"vi":"Cạnh dài 31,4 cm bây giờ thành gì của ống?","en":"What part of the tube is the 31.4 cm side now?"}},
            {"vi":"Vẫn y như cũ vì cùng một tờ giấy","en":"No change, because it is the same sheet","loi":{"vi":"Tờ giấy không đổi, nhưng cạnh nào thành vòng tròn đáy?","en":"The sheet is the same, but which side makes the base circle?"}}],
          {"vi":"Chiều cao mới là 31,4 cm, gấp đôi 15,7 cm. Vòng đáy từ 31,4 cm còn 15,7 cm nên đường kính từ 10 cm còn 5 cm.","en":"The new height is 31.4 cm, twice 15.7 cm. The circle goes from 31.4 cm to 15.7 cm around, so it goes from 10 cm to 5 cm across."})
      ]
    },
    {
      id: "toan5-bm-tong-ti-2", title: {"vi":"Toán 5 · Tổng và tỉ số (thêm)","en":"Maths 5 · Sum and ratio (more)"}, goal: GOAL,
      levels: [
        lv("m5-sr-solve", "Tìm hai số", "Find two numbers"),
        lv("m5-sr-reason", "Chọn cách làm và thử lại", "Choose a method and check")
      ],
      questions: [
        q("m5-sr-solve-de3", "m5-sum-ratio", 1,
          {"vi":"Biểu đồ cột ghi số bút chì một nhà sách bán trong ba ngày. Số bút chì bấm bán được bằng 3/5 số bút chì gỗ, không bán loại nào khác. Ba ngày ấy bán mấy cây bút chì bấm?","en":"The bar chart shows pencils sold by a shop in three days. The number of click pencils is 3/5 of the number of wooden pencils, and there are no other kinds. How many click pencils are sold in the three days?"},
          {"vi":"45 cây","en":"45 pencils"},
          [{"vi":"75 cây","en":"75 pencils","loi":{"vi":"Đó là số bút chì gỗ. Loại nào ứng với 3 phần?","en":"That is the wooden ones. Which kind has 3 parts?"}},
            {"vi":"72 cây","en":"72 pencils","loi":{"vi":"Con lấy 3/5 của tổng. Số 3/5 so với tổng hay so với bút chì gỗ?","en":"You took 3/5 of the total. Is 3/5 compared with the total or with the wooden pencils?"}},
            {"vi":"15 cây","en":"15 pencils","loi":{"vi":"Đó mới là một phần. Bút chì bấm có mấy phần?","en":"That is just one part. How many parts are click pencils?"}}],
          {"vi":"Ba ngày bán 30 + 50 + 40 = 120 cây. Có 3 + 5 = 8 phần, mỗi phần 120 : 8 = 15 cây. Bút chì bấm: 15 × 3 = 45 cây.","en":"In three days: 30 + 50 + 40 = 120 pencils. There are 3 + 5 = 8 parts of 120 ÷ 8 = 15 each. Click pencils: 15 × 3 = 45."},
          {"loai":"cot","donVi":{"vi":"cây","en":"pencils"},"vach":10,"cot":[{"so":30,"nhan":{"vi":"Thứ Sáu","en":"Friday"}},{"so":50,"nhan":{"vi":"Thứ Bảy","en":"Saturday"}},{"so":40,"nhan":{"vi":"Chủ nhật","en":"Sunday"}}],"alt":{"vi":"Biểu đồ cột số bút chì bán ba ngày: Thứ Sáu 30 cây, Thứ Bảy 50 cây, Chủ nhật 40 cây","en":"Bar chart of pencils sold: Friday 30, Saturday 50, Sunday 40"}}),
        q("m5-sr-solve-de4", "m5-sum-ratio", 3,
          {"vi":"Một sân hình chữ nhật có chiều rộng bằng 2/7 chiều dài. Chiều rộng là 10 m. Chu vi sân là bao nhiêu?","en":"A rectangular yard is 2/7 as wide as it is long. It is 10 m wide. What is its perimeter?"},
          {"vi":"90 m","en":"90 m"},
          [{"vi":"45 m","en":"45 m","loi":{"vi":"Đó là một chiều dài cộng một chiều rộng. Đi hết một vòng sân thì qua mấy cạnh?","en":"That is one length plus one width. How many sides do you pass when you walk all the way round?"}},
            {"vi":"35 m","en":"35 m","loi":{"vi":"Đó là chiều dài. Con tính tiếp chu vi nhé.","en":"That is the length. Now go on to the perimeter."}},
            {"vi":"160 m","en":"160 m","loi":{"vi":"Con coi 10 m là một phần. Chiều rộng ứng với mấy phần?","en":"You used 10 m as one part. How many parts is the width?"}}],
          {"vi":"Chiều rộng 2 phần là 10 m, một phần là 5 m, chiều dài 5 × 7 = 35 m. Chu vi: (35 + 10) × 2 = 90 m.","en":"The width is 2 parts, 10 m, so one part is 5 m and the length is 5 × 7 = 35 m. Perimeter: (35 + 10) × 2 = 90 m."}),
        q("m5-sr-solve-tt3", "m5-sum-ratio", 0,
          {"vi":"Bảng ghi số vải của một cửa hàng gồm ba loại: hoa, xanh, trắng. Bán hết vải hoa rồi, cửa hàng còn bao nhiêu mét vải trắng?","en":"The table shows a shop’s cloth. There are three kinds: flowered, blue and white. When all the flowered cloth is sold, how many metres of white cloth are left?"},
          {"vi":"48 m","en":"48 m"},
          [{"vi":"36 m","en":"36 m","loi":{"vi":"Đó là vải xanh. Con đọc lại tỉ số: số nào viết trước?","en":"That is the blue cloth. Read the ratio again: which number comes first?"}},
            {"vi":"84 m","en":"84 m","loi":{"vi":"Đó là cả vải xanh lẫn vải trắng. Con chia tiếp theo tỉ số.","en":"That is blue and white together. Now share it using the ratio."}},
            {"vi":"12 m","en":"12 m","loi":{"vi":"Đó là một phần. Vải trắng có mấy phần?","en":"That is one part. How many parts are white?"}}],
          {"vi":"Xanh và trắng: 100 − 16 = 84 m. Có 3 + 4 = 7 phần, mỗi phần 84 : 7 = 12 m. Vải trắng: 12 × 4 = 48 m.","en":"Blue and white: 100 − 16 = 84 m. There are 3 + 4 = 7 parts of 84 ÷ 7 = 12 m. White: 12 × 4 = 48 m."},
          {"loai":"bang","cot":[{"vi":"Vải","en":"Cloth"},{"vi":"Số liệu","en":"Data"}],"hang":[[{"vi":"Tất cả","en":"All cloth"},"100 m"],[{"vi":"Vải hoa","en":"Flowered"},"16 m"],[{"vi":"Xanh và trắng","en":"Blue to white"},"3 : 4"]],"alt":{"vi":"Bảng: tất cả 100 m; vải hoa 16 m; tỉ số vải xanh và vải trắng là 3 : 4.","en":"Table: all cloth 100 m; flowered 16 m; ratio of blue to white 3:4."}}),
        q("m5-sr-solve-tt4", "m5-sum-ratio", 2,
          {"vi":"Hộp có 54 viên phấn, số phấn trắng và số phấn màu có tỉ số 5 : 4. Nếu thêm 18 viên mà tỉ số vẫn là 5 : 4 thì trong 18 viên ấy có mấy viên trắng?","en":"A box has 54 sticks of chalk. White to coloured is 5:4. If 18 sticks are added and the ratio is still 5:4, how many of those 18 are white?"},
          {"vi":"10 viên","en":"10 sticks"},
          [{"vi":"9 viên","en":"9 sticks","loi":{"vi":"Con chia đôi 18 viên. Trắng và màu có thêm bằng nhau thì tỉ số còn giữ được không?","en":"You split 18 in half. If white and coloured grow by the same amount, does the ratio stay the same?"}},
            {"vi":"8 viên","en":"8 sticks","loi":{"vi":"Đó là số viên màu thêm vào. Trắng ứng với mấy phần?","en":"That is the coloured ones added. How many parts are white?"}},
            {"vi":"40 viên","en":"40 sticks","loi":{"vi":"Đó là số phấn trắng lúc sau. Trước đó hộp có sẵn mấy viên trắng?","en":"That is all the white chalk at the end. How many white sticks were there before?"}}],
          {"vi":"Trước: 54 : 9 × 5 = 30 viên trắng. Sau: 54 + 18 = 72 viên, 72 : 9 × 5 = 40 viên trắng. Thêm 40 − 30 = 10 viên.","en":"Before: 54 ÷ 9 × 5 = 30 white. After: 54 + 18 = 72 sticks, 72 ÷ 9 × 5 = 40 white. 40 − 30 = 10 more."}),
        q("m5-sr-reason-de3", "m5-sum-ratio", 2,
          {"vi":"Bảng ghi tóm tắt bốn đề về hai đoạn dây (đơn vị: m). Đề nào phải lấy số phần trừ nhau trước khi tìm một phần?","en":"The table sums up four problems about two pieces of string, in metres. In which one do you subtract the parts before you find one part?"},
          {"vi":"Đề 2","en":"Problem 2"},
          [{"vi":"Đề 1","en":"Problem 1","loi":{"vi":"“Gộp 45” là tổng hay là phần hơn kém?","en":"Is “45 joined” a total or a difference?"}},
            {"vi":"Đề 3","en":"Problem 3","loi":{"vi":"“Cả hai 60” gồm những phần nào của hai đoạn dây?","en":"“Both 60” covers which parts of the two strings?"}},
            {"vi":"Đề 4","en":"Problem 4","loi":{"vi":"“Tổng 56” ứng với tất cả các phần. Con cộng hay trừ số phần?","en":"“Total 56” stands for all the parts. Do you add or subtract the parts?"}}],
          {"vi":"Đề 2 cho biết đoạn này dài hơn đoạn kia 18 m, tức là hiệu. Hiệu ứng với 5 − 2 = 3 phần. Ba đề kia cho tổng nên cộng số phần.","en":"Problem 2 says one string is 18 m longer, which is a difference. It matches 5 − 2 = 3 parts. The other three give totals, so you add the parts."},
          {"loai":"bang","cot":[{"vi":"Đề","en":"Problem"},{"vi":"Cho biết","en":"Given"},{"vi":"Tỉ số","en":"Ratio"}],"hang":[["1",{"vi":"Gộp 45","en":"45 joined"},"2 : 3"],["2",{"vi":"Hơn 18","en":"18 more"},"5 : 2"],["3",{"vi":"Cả hai 60","en":"Both 60"},"1 : 4"],["4",{"vi":"Tổng 56","en":"Total 56"},"3 : 5"]],"alt":{"vi":"Bảng: đề 1 gộp 45, tỉ số 2 : 3; đề 2 hơn 18, tỉ số 5 : 2; đề 3 cả hai 60, tỉ số 1 : 4; đề 4 tổng 56, tỉ số 3 : 5.","en":"Table: problem 1, 45 joined, ratio 2:3; problem 2, 18 more, ratio 5:2; problem 3, both 60, ratio 1:4; problem 4, total 56, ratio 3:5."}}),
        q("m5-sr-reason-de4", "m5-sum-ratio", 0,
          {"vi":"Hai số có tổng là 60 và tỉ số là 2 : 3. Vy nói: “3 − 2 = 1 nên hai số chỉ hơn kém nhau 1.” Vy nói đúng không?","en":"Two numbers add up to 60 and their ratio is 2:3. Vy says: “3 − 2 = 1, so the numbers are only 1 apart.” Is Vy right?"},
          {"vi":"Sai, hơn kém nhau 12","en":"No, they are 12 apart"},
          [{"vi":"Đúng, hơn kém nhau 1","en":"Yes, they are 1 apart","loi":{"vi":"Con thử hai số hơn kém nhau 1 mà cộng lại bằng 60. Có tìm được không?","en":"Try two whole numbers that are 1 apart and add up to 60. Can you find them?"}},
            {"vi":"Sai, hơn kém nhau 20","en":"No, they are 20 apart","loi":{"vi":"Con chia 60 cho 3. Cả hai số có tất cả mấy phần?","en":"You divided 60 by 3. How many parts do the two numbers have in all?"}},
            {"vi":"Sai, hơn kém nhau 5","en":"No, they are 5 apart","loi":{"vi":"Con cộng ra 5, đó là số phần. Mỗi phần bằng mấy?","en":"You added and got 5, the number of parts. How much is one part?"}}],
          {"vi":"Hai số hơn kém nhau 1 phần, không phải 1 đơn vị. Có 2 + 3 = 5 phần, một phần là 60 : 5 = 12. Hai số là 24 và 36.","en":"The numbers are 1 part apart, not 1. There are 2 + 3 = 5 parts, and one part is 60 ÷ 5 = 12. The numbers are 24 and 36."}),
        q("m5-sr-reason-tt3", "m5-sum-ratio", 3,
          {"vi":"Bình nước chanh có 100 ml nước cốt chanh và 400 ml nước. Rót thêm 100 ml nước cốt chanh và 100 ml nước rồi khuấy đều. Vị chua thay đổi thế nào?","en":"A jug has 100 ml of lemon juice and 400 ml of water. You pour in 100 ml more juice and 100 ml more water, then stir. How does the taste change?"},
          {"vi":"Chua hơn, vì cốt chanh so với nước là 2 : 5","en":"More sour: juice to water is now 2:5"},
          [{"vi":"Vẫn thế, vì thêm hai thứ bằng nhau","en":"The same: you add equal amounts","loi":{"vi":"Con tính lại: bây giờ có bao nhiêu cốt chanh, bao nhiêu nước?","en":"Work it out again: how much juice and how much water are there now?"}},
            {"vi":"Nhạt hơn, vì có nhiều nước hơn trước","en":"Less sour: there is more water than before","loi":{"vi":"Nước tăng, nhưng cốt chanh cũng tăng. Thứ nào tăng gấp đôi?","en":"There is more water, but more juice too. Which one doubled?"}},
            {"vi":"Chua hơn, vì cốt chanh nhiều hơn nước","en":"More sour: there is more juice than water","loi":{"vi":"Con so 200 ml với 500 ml. Thứ nào nhiều hơn?","en":"Compare 200 ml with 500 ml. Which is more?"}}],
          {"vi":"Lúc đầu 100 : 400, tức là 1 : 4 hay 2 : 8. Sau đó 200 : 500, tức là 2 : 5. Cùng 2 phần cốt chanh mà ít phần nước hơn nên chua hơn.","en":"At first it is 100:400, which is 1:4 or 2:8. Then it is 200:500, which is 2:5. The same 2 parts of juice have fewer parts of water, so it is more sour."}),
        q("m5-sr-reason-tt4", "m5-sum-ratio", 1,
          {"vi":"Bảng ghi số bóng trong hai giỏ. Nếu chuyển 4 quả từ giỏ B sang giỏ A thì tổng số bóng và tỉ số số bóng giỏ A và giỏ B thế nào?","en":"The table shows the balls in two baskets. If 4 balls move from basket B to basket A, what happens to the total and to the ratio of A to B?"},
          {"vi":"Tổng giữ nguyên, tỉ số thành 1 : 1","en":"Same total, the ratio becomes 1:1"},
          [{"vi":"Tổng giữ nguyên, tỉ số vẫn là 2 : 3","en":"Same total, the ratio stays 2:3","loi":{"vi":"Tổng không đổi là đúng. Con đếm lại số bóng mỗi giỏ sau khi chuyển.","en":"The total does stay the same. Count the balls in each basket after the move."}},
            {"vi":"Tổng thêm 4 quả, tỉ số thành 5 : 6","en":"4 more in total, the ratio becomes 5:6","loi":{"vi":"Giỏ A thêm 4 quả thì giỏ B thế nào?","en":"If basket A gets 4 more, what happens to basket B?"}},
            {"vi":"Tổng giữ nguyên, tỉ số thành 1 : 2","en":"Same total, the ratio becomes 1:2","loi":{"vi":"Giỏ A thêm 4 quả, giỏ B bớt 4 quả. Con tính lại số bóng mỗi giỏ rồi mới so nhé.","en":"Basket A gains 4 balls and Basket B loses 4. Work out the new count in each basket, then compare."}}],
          {"vi":"Giỏ A có 16 + 4 = 20 quả, giỏ B còn 24 − 4 = 20 quả. Tổng vẫn 40 quả, hai giỏ bằng nhau.","en":"Basket A has 16 + 4 = 20 and basket B has 24 − 4 = 20. The total is still 40 and the baskets are equal."},
          {"loai":"bang","cot":[{"vi":"Giỏ bóng","en":"Basket"},{"vi":"Ban đầu","en":"At start"}],"hang":[[{"vi":"Giỏ A","en":"Basket A"},{"vi":"16 quả","en":"16 balls"}],[{"vi":"Giỏ B","en":"Basket B"},{"vi":"24 quả","en":"24 balls"}]],"alt":{"vi":"Bảng số bóng bàn ban đầu: Giỏ A có 16 quả, Giỏ B có 24 quả","en":"Table of initial ping-pong balls: Basket A has 16 balls, Basket B has 24 balls"}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi18Drills };
})(typeof window === 'undefined' ? globalThis : window);

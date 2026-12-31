/* Bộ luyện Toán 4 ghép hai bài, phần 1: 29 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan4-vatly7-ket-hop.test.js.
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
  var GOAL = { vi: 'Mỗi câu cần kiến thức của hai bài. Con tìm xem phải dùng bài nào trước.', en: 'Each question needs two lessons. Work out which one to use first.' };

  KL.toan4KetHop1Drills = [
    {
      id: "toan4-kh-phan-so-goc", title: {"vi":"Toán 4 · Ghép hai bài: phân số và góc","en":"Maths 4 · Two lessons in one: fractions and angles"}, goal: GOAL,
      levels: [
        lv("m4-fr-def", "Phân số và phần bằng nhau", "Fractions and equal parts"),
        lv("m4-fr-rel", "Phân số và phép chia", "Fractions and division"),
        lv("m4-fr-apply", "Dùng phân số trong đời sống", "Using fractions"),
        lv("m4-an-kinds", "Các loại góc", "Kinds of angles"),
        lv("m4-an-meas", "Số đo góc", "Measuring angles"),
        lv("m4-an-apply", "Góc quanh ta", "Angles around us")
      ],
      questions: [
        q("m4-fr-def-tt5", "m4-fractions", 1,
          {"vi":"Lưới ô vuông bằng nhau thể hiện tổng số ô hai bạn An và Bình đã tô màu. Biết An tô nhiều hơn Bình 2 ô. Phần An tô chiếm phân số nào của cả lưới?","en":"The equal-square grid shows the total squares shaded by An and Binh together. An shaded 2 more squares than Binh. What fraction of the whole grid did An shade?"},
          {"vi":"6/16","en":"6/16"},
          [{"vi":"4/16","en":"4/16","loi":{"vi":"Phân số này là phần của bạn tô ít hơn; hãy thử tìm số lớn khi biết tổng và hiệu hai bạn.","en":"This fraction belongs to the student who shaded fewer squares; try finding the larger number from the sum and difference."}},
            {"vi":"6/10","en":"6/10","loi":{"vi":"Cách này lấy số ô đã tô làm mẫu số; hãy đếm lại tất cả các ô bằng nhau của cả lưới, kể cả ô trắng.","en":"This uses only the shaded squares as the denominator; recount every equal square in the whole grid, including unshaded ones."}},
            {"vi":"10/16","en":"10/16","loi":{"vi":"Phân số này là tổng phần tô của cả hai bạn chứ chưa tách riêng phần của An.","en":"This fraction shows both students combined instead of separating An's share."}}],
          {"vi":"Cả lưới có 16 ô bằng nhau, đã tô 10 ô. Số ô An tô là (10 + 2) : 2 = 6 ô, nên phần An tô là 6/16 cả lưới.","en":"The grid has 16 equal squares with 10 shaded. An shaded (10 + 2) ÷ 2 = 6 squares, which is 6/16 of the whole grid."},
          {"loai":"luoi","dong":["####","####","##..","...."],"alt":{"vi":"Lưới 4 hàng 4 cột gồm 16 ô vuông bằng nhau, trong đó có 10 ô tô màu và 6 ô trắng.","en":"4-by-4 grid of 16 equal squares, with 10 shaded squares and 6 unshaded squares."}}),
        q("m4-fr-def-tt6", "m4-fractions", 3,
          {"vi":"Bồn hoa chia thành các ô vuông bằng nhau như lưới (phần tô màu là tổng số ô ba tổ đã trồng hoa). Trung bình mỗi tổ trồng chiếm phân số nào của cả bồn hoa?","en":"The flowerbed is divided into equal squares as shown (shaded squares are the total planted by 3 groups). On average, what fraction of the whole flowerbed did each group plant?"},
          {"vi":"3/15","en":"3/15"},
          [{"vi":"9/15","en":"9/15","loi":{"vi":"Phân số này là tổng số ô của cả ba tổ chứ chưa chia đều để tìm mức trung bình của một tổ.","en":"This fraction is all three groups combined without dividing equally to find the average per group."}},
            {"vi":"3/9","en":"3/9","loi":{"vi":"Số ô mỗi tổ đúng, nhưng mẫu số phải đếm tất cả các ô bằng nhau của cả bồn hoa, kể cả ô chưa trồng.","en":"The squares per group are right, but the denominator must count every equal square in the whole flowerbed."}},
            {"vi":"5/15","en":"5/15","loi":{"vi":"Cách này chia cả số ô trống lẫn ô đã trồng cho 3; hãy chỉ tính trung bình trên số ô đã trồng hoa.","en":"This divides all squares including empty ones by 3; find the average using only the planted squares."}}],
          {"vi":"Bồn hoa có 15 ô bằng nhau, ba tổ đã trồng 9 ô. Trung bình mỗi tổ trồng 9 : 3 = 3 ô, chiếm 3/15 cả bồn hoa.","en":"The flowerbed has 15 equal squares with 9 planted. Each group averaged 9 ÷ 3 = 3 squares, or 3/15 of the flowerbed."},
          {"loai":"luoi","dong":["#####","####.","....."],"alt":{"vi":"Lưới 3 hàng 5 cột gồm 15 ô vuông bằng nhau, trong đó có 9 ô tô màu và 6 ô trắng.","en":"3-by-5 grid of 15 equal squares, with 9 shaded squares and 6 unshaded squares."}}),
        q("m4-fr-rel-tt5", "m4-fractions", 0,
          {"vi":"Hai đĩa có tất cả 8 chiếc bánh như nhau, đĩa to nhiều hơn đĩa nhỏ 2 chiếc. Năm bạn chia đều số bánh ở đĩa nhỏ. Mỗi bạn được mấy phần của một chiếc bánh?","en":"Two plates hold 8 equal cakes in total, and the big plate has 2 more than the small one. Five friends share the cakes on the small plate equally. What fraction of a cake does each friend get?"},
          {"vi":"3/5 chiếc bánh","en":"3/5 of a cake"},
          [{"vi":"5/3 chiếc bánh","en":"5/3 of a cake","loi":{"vi":"Phân số này lớn hơn 1. Hãy so số bánh ở đĩa nhỏ với số bạn: mỗi bạn được hơn hay kém một chiếc?","en":"This fraction is greater than 1. Compare the cakes on the small plate with the friends: does each get more or less than one cake?"}},
            {"vi":"6/5 chiếc bánh","en":"6/5 of a cake","loi":{"vi":"Cách này bớt phần hơn đi rồi dừng lại. Hãy vẽ hai đoạn thẳng xem phần còn lại ứng với mấy đĩa nhỏ.","en":"This takes away the extra and stops. Draw two bars: how many small plates does the rest stand for?"}},
            {"vi":"8/5 chiếc bánh","en":"8/5 of a cake","loi":{"vi":"Cách này chia hết bánh của cả hai đĩa. Hãy đọc lại xem các bạn chia bánh ở đâu.","en":"This shares the cakes from both plates. Read again: which cakes are shared?"}}],
          {"vi":"Đĩa nhỏ có (8 − 2) : 2 = 3 chiếc. Chia đều 3 chiếc cho 5 bạn, mỗi bạn được 3 : 5 = 3/5 chiếc bánh.","en":"The small plate has (8 − 2) ÷ 2 = 3 cakes. Sharing 3 cakes among 5 friends gives 3 ÷ 5 = 3/5 of a cake each."}),
        q("m4-fr-rel-tt6", "m4-fractions", 2,
          {"vi":"Hai hộp có trung bình 2 chiếc bánh mỗi hộp. Bảy bạn chia đều hết bánh của cả hai hộp. Nam nói mỗi bạn được 4/7 chiếc bánh. Nam nói đúng hay sai?","en":"Two boxes hold 2 cakes each on average. Seven friends share all the cakes from both boxes equally. Nam says each friend gets 4/7 of a cake. Is Nam right or wrong?"},
          {"vi":"Đúng, vì có 4 chiếc bánh chia cho 7 bạn","en":"Right: 4 cakes are shared among 7 friends"},
          [{"vi":"Sai, vì mỗi bạn chỉ được 2/7 chiếc bánh","en":"Wrong: each friend gets only 2/7 of a cake","loi":{"vi":"Cách này mới chia bánh của một hộp. Hãy tìm tổng số bánh của cả hai hộp.","en":"This shares only one box. Find the total for both boxes."}},
            {"vi":"Sai, vì mỗi bạn phải được 7/4 chiếc bánh","en":"Wrong: each friend should get 7/4 of a cake","loi":{"vi":"Phân số này lớn hơn 1. Hãy so số bánh với số bạn xem có đủ mỗi bạn một chiếc không.","en":"This is greater than 1. Compare cakes with friends: is there one cake for everyone?"}},
            {"vi":"Sai, vì mỗi bạn chỉ được 4/14 chiếc bánh","en":"Wrong: each friend gets only 4/14 of a cake","loi":{"vi":"Cách này nhân đôi số bạn vì có hai hộp. Hãy đếm lại có bao nhiêu bạn cùng chia.","en":"This doubles the friends because there are two boxes. How many friends are sharing?"}}],
          {"vi":"Trung bình mỗi hộp 2 chiếc nên hai hộp có 2 × 2 = 4 chiếc. Chia đều cho 7 bạn, mỗi bạn được 4 : 7 = 4/7 chiếc bánh. Nam nói đúng.","en":"The average is 2 per box, so two boxes hold 2 × 2 = 4 cakes. Shared among 7 friends, each gets 4 ÷ 7 = 4/7 of a cake. Nam is right."}),
        q("m4-fr-apply-tt5", "m4-fractions", 2,
          {"vi":"An dùng 4 nhát cắt chia thẳng một dải ruy băng thành các đoạn dài bằng nhau, rồi lấy 3 đoạn để buộc quà. An đã lấy mấy phần dải ruy băng?","en":"An makes 4 straight cuts to divide a ribbon into equal pieces, then takes 3 pieces to wrap a gift. What fraction of the ribbon did An take?"},
          {"vi":"3/5 dải ruy băng","en":"3/5 of the ribbon"},
          [{"vi":"3/4 dải ruy băng","en":"3/4 of the ribbon","loi":{"vi":"Cách này lấy số nhát cắt làm tổng số đoạn; hãy vẽ một đoạn thẳng rồi gạch 4 nét để đếm xem tạo ra mấy đoạn.","en":"This uses the number of cuts as total pieces; draw a line and make 4 marks to count how many pieces form."}},
            {"vi":"2/5 dải ruy băng","en":"2/5 of the ribbon","loi":{"vi":"Phân số này chỉ số đoạn còn lại sau khi cắt; đề bài hỏi phần dải ruy băng mà An đã lấy.","en":"This fraction shows the leftover pieces; the question asks for the part An took."}},
            {"vi":"5/3 dải ruy băng","en":"5/3 of the ribbon","loi":{"vi":"Phân số này đặt tổng số đoạn lên trên gạch ngang; hãy nhớ tử số đếm phần lấy còn mẫu số đếm tất cả các phần.","en":"This puts total pieces above the bar; remember the numerator counts pieces taken and the denominator counts all pieces."}}],
          {"vi":"Dùng 4 nhát cắt chia dải ruy băng thành 4 + 1 = 5 đoạn bằng nhau. Lấy 3 đoạn nên An đã lấy 3/5 dải ruy băng.","en":"4 cuts divide the ribbon into 4 + 1 = 5 equal pieces. Taking 3 pieces means An took 3/5 of the ribbon."}),
        q("m4-fr-apply-tt6", "m4-fractions", 0,
          {"vi":"Một băng giấy chia 12 phần bằng nhau. Hà và Nam tô tất cả 10 phần, trong đó Hà tô nhiều hơn Nam 2 phần. Nam nói phần Hà tô là 6/12 băng giấy. Nam nói đúng hay sai?","en":"A paper strip has 12 equal parts. Ha and Nam shade 10 parts in total, with Ha shading 2 more parts than Nam. Nam says Ha shaded 6/12 of the strip. Is Nam right or wrong?"},
          {"vi":"Đúng, vì Hà tô 6 phần trong 12 phần bằng nhau","en":"Right, because Ha shaded 6 of the 12 equal parts"},
          [{"vi":"Sai, vì Hà chỉ tô 4 phần nên là 4/12 băng giấy","en":"Wrong, because Ha shaded only 4 parts, or 4/12","loi":{"vi":"Số 4 là số bé ứng với phần của bạn tô ít hơn; hãy thử cộng tổng với hiệu rồi chia 2 để tìm phần của Hà.","en":"4 is the smaller number for the student who shaded less; add the sum and difference then divide by 2 for Ha."}},
            {"vi":"Sai, vì phần Hà tô phải viết là 6/10 băng giấy","en":"Wrong, because Ha's share must be written as 6/10","loi":{"vi":"Cách này dùng tổng 10 phần đã tô làm mẫu số; hãy kiểm tra cả băng giấy ban đầu có bao nhiêu phần bằng nhau.","en":"This uses the 10 shaded parts as the denominator; check how many equal parts the whole strip has."}},
            {"vi":"Sai, vì Hà tô nhiều hơn 2 phần nên phải là 8/12","en":"Wrong, because 2 more parts means Ha shaded 8/12","loi":{"vi":"Nếu Hà tô 8 phần thì Nam còn 2 phần, khi đó hai bạn hơn nhau mấy phần? Hãy thử lại hiệu giữa hai số.","en":"If Ha shaded 8 parts then Nam has 2, making what difference? Recheck the difference between the two numbers."}}],
          {"vi":"Số phần Hà tô là (10 + 2) : 2 = 6 phần (Nam tô 4 phần; thử lại 6 + 4 = 10 và 6 − 4 = 2). Vậy Hà tô 6/12 băng giấy, Nam nói đúng.","en":"Ha shaded (10 + 2) ÷ 2 = 6 parts (Nam shaded 4; check 6 + 4 = 10 and 6 − 4 = 2). So Ha shaded 6/12 of the strip, and Nam is right."}),
        q("m4-an-kinds-tt5", "m4-angles", 3,
          {"vi":"Hai góc có số đo trung bình cộng là 60°. Một góc đo được 25°. Góc còn lại là loại góc nào?","en":"Two angles have an average measure of 60°. One of them measures 25°. What kind of angle is the other one?"},
          {"vi":"Góc tù","en":"Obtuse angle"},
          [{"vi":"Góc nhọn","en":"Acute angle","loi":{"vi":"Cách này lấy số trung bình trừ đi góc đã biết. Hãy tìm tổng hai góc trước.","en":"This subtracts the known angle from the average. Find the total of the two angles first."}},
            {"vi":"Góc vuông","en":"Right angle","loi":{"vi":"Góc vuông đo đúng 90°. Hãy cộng thử 90° với góc đã biết xem có ra tổng của hai góc không.","en":"A right angle is exactly 90°. Add 90° to the known angle: does it give the total?"}},
            {"vi":"Góc bẹt","en":"Straight angle","loi":{"vi":"Góc bẹt đo 180°. Hãy xem tổng của cả hai góc đã tới 180° chưa.","en":"A straight angle is 180°. Does the total of both angles even reach 180°?"}}],
          {"vi":"Tổng hai góc là 60° × 2 = 120°. Góc còn lại là 120° − 25° = 95°, lớn hơn 90° và bé hơn 180° nên là góc tù.","en":"The two angles total 60° × 2 = 120°. The other is 120° − 25° = 95°, more than 90° and less than 180°, so it is obtuse."}),
        q("m4-an-kinds-tt6", "m4-angles", 1,
          {"vi":"Chia góc tạo bởi hai kim đồng hồ buổi chiều như hình thành hai góc chung đỉnh sao cho góc lớn hơn góc bé 40°. Góc bé là loại góc nào?","en":"Split the angle between the afternoon clock hands shown into two angles sharing the vertex so the larger exceeds the smaller by 40°. What kind of angle is the smaller one?"},
          {"vi":"Góc nhọn","en":"Acute angle"},
          [{"vi":"Góc vuông","en":"Right angle","loi":{"vi":"Nếu góc bé là 90° thì góc lớn sẽ là 130°, khi đó tổng hai góc có bằng đúng góc bẹt lúc 6 giờ không?","en":"If the smaller angle were 90°, the larger would be 130°; would their sum equal the straight angle at 6 o'clock?"}},
            {"vi":"Góc tù","en":"Obtuse angle","loi":{"vi":"Góc tù là kết quả của góc lớn (110°); đề bài hỏi loại góc của góc bé sau khi tách.","en":"An obtuse angle describes the larger angle (110°); the question asks for the smaller angle."}},
            {"vi":"Góc bẹt","en":"Straight angle","loi":{"vi":"Góc bẹt là tổng của cả hai góc lúc 6 giờ; sau khi tách nhỏ ra thì góc bé không thể vẫn bằng 180°.","en":"A straight angle is the total at 6 o'clock; after splitting it, the smaller angle cannot still be 180°."}}],
          {"vi":"Lúc 6 giờ, hai kim tạo góc bẹt 180°. Góc bé bằng (180 − 40) : 2 = 70°, bé hơn 90° nên là góc nhọn.","en":"At 6 o'clock the hands form a 180° straight angle. The smaller angle is (180 − 40) ÷ 2 = 70°, less than 90°, so it is acute."},
          {"loai":"dong-ho","mat":[{"gio":6,"phut":0,"nhan":{"vi":"Buổi chiều","en":"Afternoon"}}],"alt":{"vi":"Đồng hồ kim ghi Buổi chiều, chỉ đúng 6 giờ.","en":"Analogue clock labelled Afternoon, showing 6:00."}}),
        q("m4-an-meas-tt5", "m4-angles", 1,
          {"vi":"Đo ba góc bằng thước đo góc: góc thứ nhất có hai cạnh ở vạch 15° và 75° cùng một vòng, góc thứ hai là 50°, góc thứ ba là 70°. Trung bình cộng số đo ba góc đó là bao nhiêu độ?","en":"Three angles are measured: the first has rays at 15° and 75° on the same scale, the second is 50°, and the third is 70°. What is the average of the three angles?"},
          {"vi":"60°","en":"60°"},
          [{"vi":"65°","en":"65°","loi":{"vi":"Số này đọc nhầm góc thứ nhất là 75° mà quên cạnh đầu đặt ở vạch 15° chứ không ở vạch 0°.","en":"This reads the first angle as 75° without noticing the first ray starts at 15° instead of 0°."}},
            {"vi":"70°","en":"70°","loi":{"vi":"Cách này cộng 75° với 15° để ra góc thứ nhất; hãy thử trừ hai số chỉ vạch trên cùng vòng số.","en":"This adds 75° and 15° for the first angle; subtract the two scale readings on the same ring instead."}},
            {"vi":"180°","en":"180°","loi":{"vi":"Số này là tổng số đo của cả ba góc chứ chưa chia cho 3 để tìm số trung bình cộng.","en":"This is the sum of all three angles before dividing by 3 to find the average."}}],
          {"vi":"Góc thứ nhất bằng 75° − 15° = 60°. Trung bình cộng ba góc là (60° + 50° + 70°) : 3 = 180° : 3 = 60°.","en":"The first angle is 75° − 15° = 60°. The average of the three angles is (60° + 50° + 70°) ÷ 3 = 180° ÷ 3 = 60°."}),
        q("m4-an-meas-tt6", "m4-angles", 3,
          {"vi":"Cạnh thứ nhất của góc đặt ở vạch a = 20°, cạnh thứ hai ở vạch b = 115° cùng một vòng thước. Nam tìm số đo và gọi tên góc theo sơ đồ ba bước. Nam sai ở bước nào?","en":"An angle's rays lie at a = 20° and b = 115° on the same protractor scale. Nam finds the measure and angle type using this 3-step chart. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy nhớ lại muốn phân loại góc nhọn hay góc tù, ta cần so số đo góc vừa tìm với mốc nào.","en":"Recall which benchmark angle we compare a measured angle against to tell acute from obtuse."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Một góc lớn hơn 90° và bé hơn 180° thì gọi là góc gì? Hãy kiểm tra lại bước đầu tiên trước.","en":"What is an angle between 90° and 180° called? Recheck how the first step found the angle measure."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy kiểm tra lại phần độ mở nằm giữa vạch 20° và vạch 115° trên cùng vòng số là phép cộng hay phép trừ.","en":"Check whether the opening between the 20° mark and 115° mark on the same scale is found by adding or subtracting."}}],
          {"vi":"Khi cạnh đầu ở vạch 20° và cạnh kia ở 115°, số đo góc là hiệu b − a = 115° − 20° = 95°, không phải tổng a + b. Vậy Bước 1 sai.","en":"With rays at 20° and 115°, the angle is b − a = 115° − 20° = 95°, not a + b. So Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"1. Góc = a + b = 135°","en":"1. Angle = a + b = 135°"},{"vi":"2. So số đo góc với 90°","en":"2. Compare the measure with 90°"},{"vi":"3. Hơn 90° nên là góc tù","en":"3. Over 90°, so it is obtuse"}],"alt":{"vi":"Sơ đồ 3 bước nối bằng mũi tên: Bước 1 Tính góc bằng a + b = 135°; Bước 2 So số đo vừa tìm với 90°; Bước 3 Lớn hơn 90° nên là góc tù.","en":"3-step arrow diagram: Step 1 Find angle as a + b = 135°; Step 2 Compare the measure with 90°; Step 3 Greater than 90°, so obtuse."}}),
        q("m4-an-apply-tt5", "m4-angles", 0,
          {"vi":"Góc tạo bởi hai kim đồng hồ buổi chiều như hình được chia thành 3 phần bằng nhau. Nếu lấy 2 phần như thế (tức 2/3 góc đó) thì được góc bao nhiêu độ?","en":"The angle between the afternoon clock hands shown is split into 3 equal parts. Taking 2 of those parts (2/3 of the angle) gives an angle of how many degrees?"},
          {"vi":"60°","en":"60°"},
          [{"vi":"30°","en":"30°","loi":{"vi":"Số đo này mới là 1/3 của góc vuông lúc 3 giờ; đề bài hỏi góc gồm 2 phần như thế.","en":"This is only 1/3 of the 3 o'clock right angle; the question asks for 2 such parts."}},
            {"vi":"45°","en":"45°","loi":{"vi":"Số đo này chia đôi góc vuông (1/2) thay vì chia thành 3 phần bằng nhau rồi lấy 2 phần.","en":"This splits the right angle in half (1/2) instead of splitting into 3 equal parts and taking 2."}},
            {"vi":"120°","en":"120°","loi":{"vi":"Cách tính này lấy 2/3 của góc bẹt 180°; hãy nhìn mặt đồng hồ xem lúc 3 giờ là góc bao nhiêu độ.","en":"This takes 2/3 of a 180° straight angle; check the clock face to see how many degrees 3 o'clock makes."}}],
          {"vi":"Lúc 3 giờ, hai kim tạo góc vuông 90°. Chia 3 phần bằng nhau được 90° : 3 = 30° mỗi phần, lấy 2 phần được 30° × 2 = 60°.","en":"At 3 o'clock, the hands form a 90° right angle. Each of 3 equal parts is 90° : 3 = 30°, so 2 parts equal 30° × 2 = 60°."},
          {"loai":"dong-ho","mat":[{"gio":3,"phut":0,"nhan":{"vi":"Buổi chiều","en":"Afternoon"}}],"alt":{"vi":"Đồng hồ kim ghi Buổi chiều, chỉ đúng 3 giờ.","en":"Analogue clock labelled Afternoon, showing 3:00."}}),
        q("m4-an-apply-tt6", "m4-angles", 2,
          {"vi":"Chi gấp góc vuông của tờ giấy thành hai góc chung đỉnh sao cho góc lớn hơn góc bé 20°. Chi nói góc bé bằng 35° và là góc nhọn. Chi nói đúng hay sai?","en":"Chi folds a paper's right-angle corner into two angles so the larger exceeds the smaller by 20°. Chi says the smaller angle is 35° and is acute. Is Chi right or wrong?"},
          {"vi":"Đúng, vì góc bé bằng 35° nên là góc nhọn","en":"Right, because the smaller angle is 35° and is acute"},
          [{"vi":"Sai, vì góc bé bằng 55° nên là góc nhọn","en":"Wrong, because the smaller angle is 55° and is acute","loi":{"vi":"Số đo 55° là của góc lớn sau khi tách; hãy tính (90 − 20) : 2 để tìm góc bé.","en":"55° is the larger angle after folding; calculate (90 − 20) ÷ 2 to find the smaller angle."}},
            {"vi":"Sai, vì góc bé bằng 70° nên là góc nhọn","en":"Wrong, because the smaller angle is 70° and is acute","loi":{"vi":"Số 70° là kết quả 90° − 20° nhưng chưa chia đôi; hãy thử cộng 70° với 90° xem có vượt tổng không.","en":"70° is 90° − 20° before dividing by 2; check whether both angles would fit inside 90°."}},
            {"vi":"Sai, vì góc bé bằng 35° nên phải là góc tù","en":"Wrong, because a 35° angle must be an obtuse angle","loi":{"vi":"Số đo 35° đúng nhưng hãy nhớ lại góc bé hơn góc vuông 90° được gọi là góc gì.","en":"The measure 35° is right, but recall what an angle smaller than a 90° right angle is called."}}],
          {"vi":"Góc trang giấy là góc vuông 90°. Góc bé bằng (90 − 20) : 2 = 35° (góc lớn 55°; thử lại 55 + 35 = 90), bé hơn 90° nên là góc nhọn. Chi nói đúng.","en":"The paper corner is a 90° right angle. The smaller angle is (90 − 20) ÷ 2 = 35° (larger 55°; check 55 + 35 = 90), which is acute. Chi is right."})
      ]
    },
    {
      id: "toan4-kh-so-lon-the-ki", title: {"vi":"Toán 4 · Ghép hai bài: số lớn, làm tròn và thế kỉ","en":"Maths 4 · Two lessons in one: big numbers, rounding and centuries"}, goal: GOAL,
      levels: [
        lv("m4-bn-read", "Đọc, viết số lớn", "Reading and writing large numbers"),
        lv("m4-bn-build", "Tạo số theo hàng và lớp", "Building numbers by place"),
        lv("m4-bn-apply", "Dùng số lớn trong đời sống", "Large numbers in daily life"),
        lv("m4-cr-cmp", "So sánh, sắp xếp số lớn", "Comparing and ordering"),
        lv("m4-cr-round", "Làm tròn số", "Rounding"),
        lv("m4-cr-apply", "Số làm tròn trong tin tức", "Rounded numbers in the news"),
        lv("m4-ct-which", "Năm thuộc thế kỉ nào", "Which century a year is in"),
        lv("m4-ct-span", "Khoảng thời gian theo thế kỉ", "Spans of centuries")
      ],
      questions: [
        q("m4-bn-read-tt5", "m4-big-numbers", 2,
          {"vi":"Làm tròn số 4 582 000 đến hàng trăm nghìn để được số mới. Trong số mới đó, chữ số 6 có giá trị bằng bao nhiêu?","en":"Round 4 582 000 to the nearest hundred thousand to get a new number. In that new number, what is the value of the digit 6?"},
          {"vi":"600 000","en":"600 000"},
          [{"vi":"60 000","en":"60 000","loi":{"vi":"Số này đặt chữ số 6 ở hàng chục nghìn; hãy đếm lại số chữ số 0 phía sau hàng trăm nghìn.","en":"This places the digit 6 in the ten-thousands place; recount how many zeros follow the hundred-thousands place."}},
            {"vi":"6 000 000","en":"6 000 000","loi":{"vi":"Số này đặt chữ số 6 ở hàng triệu; hãy tách lớp số mới rồi xem chữ số 6 đứng ở lớp nghìn hay lớp triệu.","en":"This puts the digit 6 in the millions place; group the new number by periods to see where 6 stands."}},
            {"vi":"6 000","en":"6 000","loi":{"vi":"Số này là 6 nghìn; hãy kiểm tra lại đề yêu cầu làm tròn đến hàng nào trước khi đọc giá trị chữ số.","en":"This is 6 thousand; recheck which place value the question asks you to round to before finding the digit's value."}}],
          {"vi":"Số 4 582 000 có hàng chục nghìn là 8 nên làm tròn đến hàng trăm nghìn thành 4 600 000. Chữ số 6 ở hàng trăm nghìn nên có giá trị 600 000.","en":"4 582 000 has 8 in the ten-thousands place, so rounding to the nearest hundred thousand gives 4 600 000. The digit 6 is in the hundred-thousands place, worth 600 000."}),
        q("m4-bn-read-tt6", "m4-big-numbers", 0,
          {"vi":"Nghe đọc \"ba triệu không trăm sáu mươi nghìn\", Tú viết thành 3 600 000 rồi làm tròn đến hàng triệu được 4 000 000. Cách làm của Tú đúng hay sai?","en":"Hearing \"three million sixty thousand\", Tu writes 3 600 000 and rounds it to the nearest million as 4 000 000. Is Tu's work right or wrong?"},
          {"vi":"Sai, số đúng là 3 060 000 nên làm tròn thành 3 000 000","en":"Wrong, the number is 3 060 000 so it rounds to 3 000 000"},
          [{"vi":"Đúng, vì chữ số 6 làm tròn lên 4 000 000","en":"Right, because the digit 6 rounds up to 4 000 000","loi":{"vi":"Hãy viết lại từng lớp đủ 3 chữ số cho \"ba triệu không trăm sáu mươi nghìn\" để xem hàng trăm nghìn là chữ số mấy.","en":"Write each 3-digit period for \"three million sixty thousand\" to check which digit sits in the hundred-thousands place."}},
            {"vi":"Sai, số đúng là 3 006 000 nên làm tròn thành 4 000 000","en":"Wrong, the number is 3 006 000 so it rounds to 4 000 000","loi":{"vi":"Số 3 006 000 đọc là ba triệu không trăm linh sáu nghìn, và hàng trăm nghìn là 0 thì làm tròn lên hay xuống?","en":"3 006 000 reads three million six thousand, and with 0 in the hundred-thousands place, does it round up or down?"}},
            {"vi":"Đúng, vì số 7 chữ số đầu là 3 luôn tròn lên","en":"Right, because 7-digit numbers starting with 3 round up","loi":{"vi":"Làm tròn đến hàng triệu phải nhìn chữ số ở hàng trăm nghìn chứ không chỉ nhìn chữ số đầu tiên.","en":"Rounding to the nearest million depends on the hundred-thousands digit, not just the first digit."}}],
          {"vi":"Ba triệu không trăm sáu mươi nghìn viết đúng là 3 060 000 (hàng trăm nghìn là 0). Làm tròn đến hàng triệu được 3 000 000, nên Tú làm sai.","en":"Three million sixty thousand is written 3 060 000 (0 in hundred-thousands). Rounded to the nearest million it is 3 000 000, so Tu is wrong."}),
        q("m4-bn-build-tt5", "m4-big-numbers", 3,
          {"vi":"Một xe tải chở 2 tấn 4 tạ 5 kg gạo. Khi đổi tất cả khối lượng gạo đó sang ki-lô-gam, chữ số 4 đứng ở hàng nào?","en":"A truck carries 2 tonnes, 4 quintals, and 5 kg of rice. When converted to kilograms, which place is the digit 4 in?"},
          {"vi":"Hàng trăm","en":"Hundreds place"},
          [{"vi":"Hàng chục","en":"Tens place","loi":{"vi":"Hàng chục ứng với đơn vị yến (10 kg); hãy nhớ lại 1 tạ bằng bao nhiêu ki-lô-gam.","en":"The tens place matches yen (10 kg); recall how many kilograms equal 1 quintal (ta)."}},
            {"vi":"Hàng nghìn","en":"Thousands place","loi":{"vi":"Hàng nghìn ứng với đơn vị tấn (1 000 kg); hãy đổi từng đơn vị tấn, tạ, kg ra ki-lô-gam rồi ghép lại.","en":"The thousands place matches tonnes (1 000 kg); convert tonnes, quintals, and kg separately then combine."}},
            {"vi":"Hàng chục nghìn","en":"Ten-thousands place","loi":{"vi":"Số đo ki-lô-gam này chỉ có 4 chữ số; hãy viết rõ tổng 2 000 + 400 + 5 để xem vị trí từng chữ số.","en":"This kilogram value only has 4 digits; write out the sum of each converted part to see each digit's place."}}],
          {"vi":"Đổi ra ki-lô-gam: 2 tấn = 2 000 kg, 4 tạ = 400 kg, thêm 5 kg được 2 405 kg. Trong 2 405, chữ số 4 ở hàng trăm.","en":"Convert to kg: 2 tonnes = 2 000 kg, 4 quintals = 400 kg, plus 5 kg gives 2 405 kg. In 2 405, the digit 4 is in the hundreds place."}),
        q("m4-bn-build-tt6", "m4-big-numbers", 1,
          {"vi":"Nhìn bảng bốn số lớn. Số nào vừa có chữ số 7 thuộc lớp nghìn vừa làm tròn đến hàng triệu được 5 000 000?","en":"Look at the four large numbers in the table. Which number has the digit 7 in the thousands period and rounds to 5 000 000 to the nearest million?"},
          {"vi":"Số A","en":"Number A"},
          [{"vi":"Số B","en":"Number B","loi":{"vi":"Chữ số 7 nằm ở lớp nghìn, nhưng hãy kiểm tra chữ số hàng trăm nghìn xem số này làm tròn lên hay xuống.","en":"The digit 7 is in the thousands period, but check the hundred-thousands digit to see if it rounds up or down."}},
            {"vi":"Số C","en":"Number C","loi":{"vi":"Số này làm tròn đến hàng triệu được 5 000 000, nhưng hãy tách lớp xem chữ số 7 thuộc lớp nào.","en":"This rounds to 5 000 000 to the nearest million, but split the periods to see which period holds the digit 7."}},
            {"vi":"Số D","en":"Number D","loi":{"vi":"Chữ số 7 ở lớp nghìn, nhưng hãy thử làm tròn số này đến hàng triệu xem ra 5 000 000 hay 6 000 000.","en":"The digit 7 is in the thousands period, but round this number to the nearest million to check the result."}}],
          {"vi":"Số A là 4 720 000 có chữ số 7 ở hàng trăm nghìn (lớp nghìn) và vì 7 từ 5 trở lên nên làm tròn đến hàng triệu được 5 000 000.","en":"Number A is 4 720 000, with 7 in the hundred-thousands place (thousands period), and since 7 is at least 5 it rounds to 5 000 000."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Label"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Số A","en":"Number A"},"4 720 000"],[{"vi":"Số B","en":"Number B"},"4 370 000"],[{"vi":"Số C","en":"Number C"},"5 200 700"],[{"vi":"Số D","en":"Number D"},"5 710 000"]],"alt":{"vi":"Bảng 2 cột 4 hàng: Số A là 4 720 000; Số B là 4 370 000; Số C là 5 200 700; Số D là 5 710 000.","en":"Table with 2 columns and 4 rows: Number A 4 720 000; Number B 4 370 000; Number C 5 200 700; Number D 5 710 000."}}),
        q("m4-bn-apply-tt5", "m4-big-numbers", 1,
          {"vi":"Gian hàng hội chợ bán được 24 bộ đồ chơi gỗ, mỗi bộ giá 50 000 đồng. Tổng số tiền thu được là bao nhiêu đồng?","en":"A fair booth sells 24 wooden toy sets at 50 000 dong each. How much money does the booth earn in total?"},
          {"vi":"1 200 000 đồng","en":"1 200 000 dong"},
          [{"vi":"120 000 đồng","en":"120 000 dong","loi":{"vi":"Hãy tính tiền của 3 bộ rồi so với số này: bán 24 bộ mà thu ít hơn thế có hợp lí không?","en":"Work out the price of just 3 sets and compare it with this number. Can 24 sets earn less than that?"}},
            {"vi":"1 020 000 đồng","en":"1 020 000 dong","loi":{"vi":"Số này viết nhầm 2 trăm nghìn thành 2 chục nghìn; hãy tách lớp 1 200 nghìn đồng cho đúng vị trí.","en":"This places 2 in ten-thousands instead of hundred-thousands; group 1 200 thousand into periods carefully."}},
            {"vi":"12 000 000 đồng","en":"12 000 000 dong","loi":{"vi":"Số này bị thừa một chữ số 0 ở cuối; hãy ước lượng 20 × 50 000 xem nằm quanh 1 triệu hay 10 triệu.","en":"This has one extra zero at the end; estimate 20 × 50 000 to see whether it is near 1 million or 10 million."}}],
          {"vi":"Tính 24 × 50 = 1 200 (nghìn đồng). Đổi sang đồng theo hàng và lớp: 1 200 nghìn đồng bằng 1 200 000 đồng.","en":"Calculate 24 × 50 = 1 200 (thousand dong). Writing in full periods, 1 200 thousand dong is 1 200 000 dong."}),
        q("m4-bn-apply-tt6", "m4-big-numbers", 3,
          {"vi":"Bảng ghi tổng tiền mua 15 chiếc cặp giống nhau của bốn trường (giả sử). Trường nào mua với giá đúng 120 000 đồng một chiếc?","en":"The table shows what four schools paid for 15 identical backpacks each. Which school paid exactly 120 000 dong per backpack?"},
          {"vi":"Trường A","en":"School A"},
          [{"vi":"Trường B","en":"School B","loi":{"vi":"Hãy chia thử tổng tiền này cho 15 xem giá một chiếc cặp là bao nhiêu.","en":"Divide this total by 15. What does one backpack cost?"}},
            {"vi":"Trường C","en":"School C","loi":{"vi":"Hãy nhân 15 với 120 nghìn rồi viết đủ các lớp, sau đó so với số này.","en":"Multiply 15 by 120 thousand, write all the periods, then compare."}},
            {"vi":"Trường D","en":"School D","loi":{"vi":"Hãy tính tiền 10 chiếc trước, thêm tiền 5 chiếc, rồi so với số này.","en":"Find the cost of 10 backpacks, add the cost of 5, then compare with this number."}}],
          {"vi":"Giá 15 chiếc cặp loại 120 000 đồng là 15 × 120 000 = 1 800 000 đồng. Đó là số tiền của Trường A.","en":"15 backpacks at 120 000 dong cost 15 × 120 000 = 1 800 000 dong. That is what School A paid."},
          {"loai":"bang","cot":[{"vi":"Trường","en":"School"},{"vi":"Tổng (đồng)","en":"Total (dong)"}],"hang":[[{"vi":"Trường A","en":"School A"},"1 800 000"],[{"vi":"Trường B","en":"School B"},"1 500 000"],[{"vi":"Trường C","en":"School C"},"1 650 000"],[{"vi":"Trường D","en":"School D"},"2 100 000"]],"alt":{"vi":"Bảng tổng tiền: Trường A 1 800 000 đồng, Trường B 1 500 000 đồng, Trường C 1 650 000 đồng, Trường D 2 100 000 đồng.","en":"Table of totals: School A 1 800 000 dong, School B 1 500 000 dong, School C 1 650 000 dong, School D 2 100 000 dong."}}),
        q("m4-cr-cmp-tt5", "m4-compare-round", 0,
          {"vi":"Bảng ghi khối lượng bốn chuyến hàng nông sản. Xếp theo thứ tự từ nặng nhất đến nhẹ nhất thì chuyến đứng thứ hai là chuyến nào?","en":"The table lists four produce deliveries. Ordered from heaviest to lightest, which delivery is second?"},
          {"vi":"Chuyến D","en":"Trip D"},
          [{"vi":"Chuyến C","en":"Trip C","loi":{"vi":"Đổi 35 tạ ra 3 500 kg thì đây là chuyến nặng nhất (đứng thứ nhất), không phải đứng thứ hai.","en":"35 quintals is 3 500 kg, which is the heaviest (first), not second."}},
            {"vi":"Chuyến A","en":"Trip A","loi":{"vi":"Hãy đổi cả bốn chuyến sang cùng đơn vị ki-lô-gam rồi so sánh 3 400 kg với 345 yến.","en":"Convert all four deliveries into kilograms and compare 3 400 kg against 345 yen."}},
            {"vi":"Chuyến B","en":"Trip B","loi":{"vi":"Cách chọn này so số 3 250 với 35, 345 mà quên đổi tấn, tạ, yến ra ki-lô-gam trước.","en":"This compares 3 250 with 35 and 345 without converting tonnes, quintals, and yen to kg first."}}],
          {"vi":"Đổi hết ra kg: Chuyến C = 3 500 kg, Chuyến D = 3 450 kg, Chuyến A = 3 400 kg, Chuyến B = 3 250 kg. Đứng thứ hai là Chuyến D.","en":"In kg: Trip C = 3 500, Trip D = 3 450, Trip A = 3 400, Trip B = 3 250. Second heaviest is Trip D."},
          {"loai":"bang","cot":[{"vi":"Chuyến","en":"Trip"},{"vi":"Khối lượng","en":"Mass"}],"hang":[[{"vi":"Chuyến A","en":"Trip A"},{"vi":"3 tấn 4 tạ","en":"3 t 4 q"}],[{"vi":"Chuyến B","en":"Trip B"},"3 250 kg"],[{"vi":"Chuyến C","en":"Trip C"},{"vi":"35 tạ","en":"35 q"}],[{"vi":"Chuyến D","en":"Trip D"},{"vi":"345 yến","en":"345 yen"}]],"alt":{"vi":"Bảng 2 cột 4 hàng: Chuyến A 3 tấn 4 tạ; Chuyến B 3 250 kg; Chuyến C 35 tạ; Chuyến D 345 yến.","en":"Table with 2 columns and 4 rows: Trip A 3 tonnes 4 quintals; Trip B 3 250 kg; Trip C 35 quintals; Trip D 345 yen."}}),
        q("m4-cr-cmp-tt6", "m4-compare-round", 2,
          {"vi":"Bảng ghi số lượt khách tham quan bốn khu di tích. Khu nào vừa đón nhiều hơn 2 500 000 lượt khách vừa có chữ số 6 ở hàng chục nghìn?","en":"The table lists visitors at four heritage sites. Which site has more than 2 500 000 visitors and the digit 6 in the ten-thousands place?"},
          {"vi":"Khu C","en":"Site C"},
          [{"vi":"Khu A","en":"Site A","loi":{"vi":"Chữ số 6 đứng ở hàng chục nghìn, nhưng hãy so sánh hàng trăm nghìn của số này với 2 500 000.","en":"The digit 6 is in the ten-thousands place, but compare its hundred-thousands digit with 2 500 000."}},
            {"vi":"Khu B","en":"Site B","loi":{"vi":"Số lượt khách lớn hơn 2 500 000, nhưng hãy kiểm tra lại chữ số 6 trong 2 650 000 đứng ở hàng nào.","en":"Visitors exceed 2 500 000, but check which place value holds the digit 6 in 2 650 000."}},
            {"vi":"Khu D","en":"Site D","loi":{"vi":"Số lượt khách lớn hơn 2 500 000, nhưng hãy tách lớp 2 506 000 xem chữ số 6 ở hàng nghìn hay chục nghìn.","en":"Visitors exceed 2 500 000, but check whether 6 in 2 506 000 is in the thousands or ten-thousands place."}}],
          {"vi":"Khu C có 2 560 000 lượt khách: lớn hơn 2 500 000 và chữ số 6 đứng ở hàng chục nghìn. Các khu khác đều thiếu một điều kiện.","en":"Site C has 2 560 000 visitors: greater than 2 500 000 with 6 in the ten-thousands place. All other sites miss one condition."},
          {"loai":"bang","cot":[{"vi":"Khu","en":"Site"},{"vi":"Lượt khách","en":"Visitors"}],"hang":[[{"vi":"Khu A","en":"Site A"},"2 460 000"],[{"vi":"Khu B","en":"Site B"},"2 650 000"],[{"vi":"Khu C","en":"Site C"},"2 560 000"],[{"vi":"Khu D","en":"Site D"},"2 506 000"]],"alt":{"vi":"Bảng 2 cột 4 hàng: Khu A 2 460 000; Khu B 2 650 000; Khu C 2 560 000; Khu D 2 506 000.","en":"Table with 2 columns and 4 rows: Site A 2 460 000; Site B 2 650 000; Site C 2 560 000; Site D 2 506 000."}}),
        q("m4-cr-round-tt5", "m4-compare-round", 2,
          {"vi":"Một xưởng in 24 lô sách, mỗi lô gồm 1 500 quyển. Làm tròn tổng số sách in được đến hàng chục nghìn thì được bao nhiêu quyển?","en":"A press prints 24 batches of books, with 1 500 books per batch. Rounded to the nearest ten thousand, how many books are printed?"},
          {"vi":"40 000 quyển","en":"40 000 books"},
          [{"vi":"30 000 quyển","en":"30 000 books","loi":{"vi":"Tổng đúng là 36 000 quyển, nhưng hãy nhìn chữ số hàng nghìn là 6 để xem cần làm tròn lên hay xuống.","en":"The total 36 000 is right, but look at the thousands digit 6 to see whether to round up or down."}},
            {"vi":"36 000 quyển","en":"36 000 books","loi":{"vi":"Số này là tổng số sách chính xác chứ chưa làm tròn đến hàng chục nghìn theo yêu cầu.","en":"This is the exact book count before rounding to the nearest ten thousand as asked."}},
            {"vi":"10 000 quyển","en":"10 000 books","loi":{"vi":"Khi tính 15 × 24, tích riêng thứ hai bị viết thẳng cột ra 90 thay vì 360; hãy kiểm tra lại phép nhân.","en":"When multiplying 15 × 24, the second partial product was not shifted left; recheck the multiplication."}}],
          {"vi":"Tổng số sách là 1 500 × 24 = 36 000 quyển (thử lại 36 000 : 24 = 1 500). Hàng nghìn là 6 nên làm tròn đến hàng chục nghìn được 40 000 quyển.","en":"Total books = 1 500 × 24 = 36 000 (check 36 000 ÷ 24 = 1 500). With 6 in the thousands place, it rounds to 40 000 books."}),
        q("m4-cr-round-tt6", "m4-compare-round", 0,
          {"vi":"Biểu đồ cột ghi số lượt mượn sách trong 3 tháng của thư viện. Làm tròn số lượt mượn trung bình mỗi tháng đến hàng chục nghìn thì được bao nhiêu?","en":"The bar chart shows monthly library book loans over 3 months. Rounded to the nearest ten thousand, what is the monthly average?"},
          {"vi":"20 000 lượt","en":"20 000 loans"},
          [{"vi":"10 000 lượt","en":"10 000 loans","loi":{"vi":"Mức trung bình 16 000 có chữ số hàng nghìn là 6 nên hãy kiểm tra lại làm tròn lên hay xuống.","en":"The mean 16 000 has 6 in the thousands place, so recheck whether to round up or down."}},
            {"vi":"50 000 lượt","en":"50 000 loans","loi":{"vi":"Số này làm tròn tổng cả 3 tháng (48 000) mà quên chia cho 3 để tìm trung bình mỗi tháng.","en":"This rounds the 3-month total (48 000) without dividing by 3 for the monthly average."}},
            {"vi":"16 000 lượt","en":"16 000 loans","loi":{"vi":"Số này là mức trung bình chính xác chứ chưa làm tròn đến hàng chục nghìn như đề bài hỏi.","en":"This is the exact monthly average before rounding to the nearest ten thousand."}}],
          {"vi":"Trung bình mỗi tháng là (14 000 + 16 000 + 18 000) : 3 = 48 000 : 3 = 16 000 lượt. Làm tròn đến hàng chục nghìn được 20 000 lượt.","en":"Monthly average = (14 000 + 16 000 + 18 000) ÷ 3 = 48 000 ÷ 3 = 16 000 loans. Rounded to the nearest ten thousand, that is 20 000 loans."},
          {"loai":"cot","donVi":{"vi":"Lượt","en":"Loans"},"vach":2000,"cot":[{"so":14000,"nhan":{"vi":"Tháng 1","en":"Month 1"}},{"so":16000,"nhan":{"vi":"Tháng 2","en":"Month 2"}},{"so":18000,"nhan":{"vi":"Tháng 3","en":"Month 3"}}],"alt":{"vi":"Biểu đồ cột số lượt mượn sách, mỗi vạch 2 000 lượt: Tháng 1 là 14 000, Tháng 2 là 16 000, Tháng 3 là 18 000.","en":"Bar chart of book loans, 2 000 per tick: Month 1 is 14 000, Month 2 is 16 000, Month 3 is 18 000."}}),
        q("m4-cr-apply-tt5", "m4-compare-round", 3,
          {"vi":"Báo ghi số tiền quyên góp là \"ba triệu năm trăm bốn mươi nghìn đồng\". Làm tròn số tiền đó đến hàng trăm nghìn rồi tách lớp, lớp nghìn của số mới là số nào?","en":"A report lists donations of \"three million five hundred forty thousand dong\". Round that amount to the nearest hundred thousand; what is the thousands period of the new number?"},
          {"vi":"500","en":"500"},
          [{"vi":"600","en":"600","loi":{"vi":"Chữ số hàng chục nghìn của 3 540 000 là 4 (bé hơn 5) nên khi làm tròn đến hàng trăm nghìn phải làm tròn xuống.","en":"The ten-thousands digit of 3 540 000 is 4 (less than 5), so rounding to hundred-thousands rounds down."}},
            {"vi":"540","en":"540","loi":{"vi":"Đây là lớp nghìn của số gốc 3 540 000 trước khi làm tròn đến hàng trăm nghìn.","en":"This is the thousands period of the original 3 540 000 before rounding to the nearest hundred thousand."}},
            {"vi":"000","en":"000","loi":{"vi":"Ba chữ số 000 là lớp đơn vị ở tận cùng bên phải; đề bài hỏi lớp nghìn ở giữa.","en":"000 is the ones period at the far right; the question asks for the middle thousands period."}}],
          {"vi":"Viết số là 3 540 000. Hàng chục nghìn là 4 nên làm tròn đến hàng trăm nghìn được 3 500 000; tách lớp 3 | 500 | 000 có lớp nghìn là 500.","en":"The number is 3 540 000. With 4 in ten-thousands, it rounds to 3 500 000; splitting 3 | 500 | 000 gives 500 in the thousands period."}),
        q("m4-cr-apply-tt6", "m4-compare-round", 1,
          {"vi":"Một ngôi trường cổ thành lập năm 1948. Phúc làm tròn năm 1948 đến hàng trăm được 1900 rồi kết luận trường thành lập vào thế kỉ XIX. Kết luận của Phúc đúng hay sai?","en":"An old school was founded in 1948. Phuc rounds 1948 to the nearest hundred as 1900 and concludes it was founded in the 19th century. Is Phuc right or wrong?"},
          {"vi":"Sai, vì năm thật 1948 thuộc thế kỉ XX chứ không phải XIX","en":"Wrong, because the actual year 1948 is in the 20th century, not 19th"},
          [{"vi":"Đúng, vì 1948 làm tròn đến hàng trăm ra 1900 thuộc thế kỉ XIX","en":"Right, because 1948 rounds to 1900 which is in the 19th century","loi":{"vi":"Làm tròn 1948 thành 1900 đã đẩy năm lùi qua ranh giới 1900–1901; tìm thế kỉ phải dựa vào năm thật.","en":"Rounding 1948 to 1900 crosses the 1900–1901 boundary; finding the century must use the exact year."}},
            {"vi":"Sai, vì 1948 làm tròn đến hàng trăm phải ra 2000","en":"Wrong, because 1948 rounds to 2000 to the nearest hundred","loi":{"vi":"Chữ số hàng chục của 1948 là 4 nên làm tròn đến hàng trăm ra 1900 là đúng, nhưng không được dùng số làm tròn để tìm thế kỉ.","en":"With 4 in the tens place, 1948 does round to 1900, yet you cannot use a rounded year to name the century."}},
            {"vi":"Đúng, vì năm có hai chữ số đầu 19 thuộc thế kỉ XIX","en":"Right, because years starting with 19 are in the 19th century","loi":{"vi":"Hãy kiểm tra lại thế kỉ XX gồm những năm nào (từ 1901 đến 2000) để tránh nhầm với thế kỉ XIX.","en":"Recheck which years make up the 20th century (1901 to 2000) so you do not mix it up with the 19th."}}],
          {"vi":"Dù 1948 làm tròn đến hàng trăm thành 1900, không thể dùng năm đã làm tròn để xác định thế kỉ. Năm thật 1948 (từ 1901 đến 2000) thuộc thế kỉ XX, nên Phúc sai.","en":"Although 1948 rounds to 1900, you cannot use a rounded year to find the century. The exact year 1948 is in the 20th century, so Phuc is wrong."}),
        q("m4-ct-which-tt5", "m4-century", 1,
          {"vi":"Một làng mở hội lớn lần đầu năm 1844, sau đó cứ 12 năm lại mở một lần (giả sử). Lần hội thứ năm thuộc thế kỉ nào?","en":"A village held its first great festival in 1844 and then one every 12 years. In which century was the fifth festival?"},
          {"vi":"Thế kỉ XIX","en":"19th century"},
          [{"vi":"Thế kỉ XX","en":"20th century","loi":{"vi":"Hãy vẽ 5 chấm trên một đường thẳng rồi đếm số khoảng giữa chấm đầu và chấm cuối.","en":"Draw 5 dots on a line and count the gaps between the first dot and the last."}},
            {"vi":"Thế kỉ XVIII","en":"18th century","loi":{"vi":"Cách này lấy luôn hai chữ số đầu của năm. Hãy nhớ năm 1801 bắt đầu thế kỉ nào.","en":"This just takes the first two digits of the year. Which century began in 1801?"}},
            {"vi":"Thế kỉ XXI","en":"21st century","loi":{"vi":"Thế kỉ XXI bắt đầu từ năm 2001. Hãy tính xem từ lần đầu đến lần thứ năm cách nhau bao nhiêu năm.","en":"The 21st century began in 2001. How many years are there from the first festival to the fifth?"}}],
          {"vi":"Từ lần thứ nhất đến lần thứ năm có 4 khoảng, là 4 × 12 = 48 năm. Lần thứ năm vào năm 1844 + 48 = 1892, thuộc thế kỉ XIX.","en":"There are 4 gaps from the first to the fifth festival: 4 × 12 = 48 years. The fifth was in 1844 + 48 = 1892, in the 19th century."}),
        q("m4-ct-which-tt6", "m4-century", 3,
          {"vi":"Một bảo tàng xây năm 1900. Mai nói năm 1900 thuộc thế kỉ XIX và nếu làm tròn số 1 900 đến hàng nghìn thì được 2 000. Mai nói đúng hay sai?","en":"A museum was built in 1900. Mai says 1900 belongs to the 19th century and rounding 1 900 to the nearest thousand gives 2 000. Is Mai right or wrong?"},
          {"vi":"Đúng, vì 1900 thuộc thế kỉ XIX và làm tròn ra 2 000","en":"Right, because 1900 is in the 19th century and rounds to 2 000"},
          [{"vi":"Sai, vì năm 1900 đã bước sang thế kỉ XX rồi","en":"Wrong, because the year 1900 is already in the 20th century","loi":{"vi":"Hãy nhớ lại quy tắc năm tròn trăm: năm 1900 khép lại thế kỉ XIX hay mở đầu thế kỉ XX?","en":"Recall the round-hundred rule: does 1900 end the 19th century or start the 20th?"}},
            {"vi":"Sai, vì làm tròn 1 900 đến hàng nghìn phải ra 1 000","en":"Wrong, because rounding 1 900 to the nearest thousand gives 1 000","loi":{"vi":"Trong số 1 900, chữ số hàng trăm là 9 (từ 5 trở lên) thì làm tròn đến hàng nghìn lên hay xuống?","en":"In 1 900, the hundreds digit is 9 (at least 5), so does it round up or down?"}},
            {"vi":"Sai, vì đã làm tròn ra 2 000 nên phải thuộc thế kỉ XX","en":"Wrong, because rounding to 2 000 puts it in the 20th century","loi":{"vi":"Xác định thế kỉ phải dựa vào năm thật 1900, không dùng kết quả sau khi làm tròn đến hàng nghìn.","en":"Century lookup uses the actual year 1900, not the value after rounding to the nearest thousand."}}],
          {"vi":"Năm tròn trăm 1900 là năm cuối của thế kỉ XIX, và số 1 900 có hàng trăm là 9 nên làm tròn đến hàng nghìn được 2 000. Mai nói đúng cả hai ý.","en":"Round-hundred year 1900 ends the 19th century, and 1 900 rounds up to 2 000 to the nearest thousand. Mai is right."}),
        q("m4-ct-span-tt5", "m4-century", 0,
          {"vi":"Tổng số tuổi hai cây cổ thụ ở làng là 2 thế kỉ 40 năm. Biết cây đa nhiều hơn cây đề 30 năm tuổi. Cây đa bao nhiêu năm tuổi?","en":"Two ancient village trees have a combined age of 2 centuries 40 years. The banyan is 30 years older than the bodhi tree. How old is the banyan tree?"},
          {"vi":"135 năm","en":"135 years"},
          [{"vi":"105 năm","en":"105 years","loi":{"vi":"Số này là tuổi của cây đề (số bé); đề bài hỏi số tuổi của cây đa lớn hơn 30 năm.","en":"This is the bodhi tree's age (smaller number); the question asks for the older banyan tree."}},
            {"vi":"270 năm","en":"270 years","loi":{"vi":"Số 270 năm là tổng cộng hiệu (hai lần tuổi cây đa) nhưng chưa chia cho 2.","en":"270 years is sum plus difference (twice the banyan's age) before dividing by 2."}},
            {"vi":"35 năm","en":"35 years","loi":{"vi":"Số này ra từ (40 + 30) : 2, tức là con mới tính 40 năm mà quên 2 thế kỉ. Con đổi 2 thế kỉ ra năm rồi cộng vào tổng nhé.","en":"This comes from (40 + 30) ÷ 2: you only used the 40 years and left out the 2 centuries. Change them to years, then add them to the total."}}],
          {"vi":"Đổi 2 thế kỉ 40 năm = 240 năm. Tuổi cây đa là (240 + 30) : 2 = 135 năm (cây đề 105 năm).","en":"Convert 2 centuries 40 years = 240 years. The banyan is (240 + 30) ÷ 2 = 135 years old (bodhi is 105)."}),
        q("m4-ct-span-tt6", "m4-century", 2,
          {"vi":"Ba công trình cổ có số tuổi lần lượt là 1 thế kỉ 20 năm, 1 thế kỉ và 1 thế kỉ 40 năm. Trung bình mỗi công trình có bao nhiêu năm tuổi?","en":"Three historic sites are 1 century 20 years, 1 century, and 1 century 40 years old. What is their average age in years?"},
          {"vi":"120 năm","en":"120 years"},
          [{"vi":"360 năm","en":"360 years","loi":{"vi":"Số này là tổng số năm tuổi của cả ba công trình cộng lại chứ chưa chia cho 3.","en":"This is the combined age of all three sites before dividing by 3."}},
            {"vi":"180 năm","en":"180 years","loi":{"vi":"Cách tính chia tổng cho 2; hãy đếm lại có tất cả mấy công trình cổ trong đề.","en":"This divides the total by 2; recount how many historic sites are listed."}},
            {"vi":"70 năm","en":"70 years","loi":{"vi":"Cách đổi nhầm 1 thế kỉ thành 50 năm (nửa thế kỉ); hãy đổi đúng 1 thế kỉ bằng 100 năm.","en":"This converts 1 century as 50 years (half a century); use 100 years per century."}}],
          {"vi":"Đổi sang năm: 120 năm, 100 năm và 140 năm. Trung bình mỗi công trình có (120 + 100 + 140) : 3 = 360 : 3 = 120 năm tuổi.","en":"In years: 120, 100, and 140. Average age = (120 + 100 + 140) ÷ 3 = 360 ÷ 3 = 120 years."})
      ]
    },
    {
      id: "toan4-kh-bieu-thuc-day-co", title: {"vi":"Toán 4 · Ghép hai bài: biểu thức, dây cờ, tổng và hiệu","en":"Maths 4 · Two lessons in one: expressions, flag strings, sum and difference"}, goal: GOAL,
      levels: [
        lv("m4-ex-val", "Tính giá trị biểu thức chứa chữ", "Evaluating expressions"),
        lv("m4-ex-form", "Lập công thức bằng chữ", "Writing formulas"),
        lv("m4-ex-apply", "Dùng biểu thức trong đời sống", "Using expressions"),
        lv("m4-fg-gaps", "Đếm khoảng hở giữa các lá cờ", "Counting gaps between flags"),
        lv("m4-fg-length", "Tính chiều dài dây cờ", "Finding the rope length"),
        lv("m4-sd-find", "Tìm hai số khi biết tổng và hiệu", "Finding two numbers from sum and difference"),
        lv("m4-sd-spot", "Nhận ra dạng tổng – hiệu", "Spotting sum-and-difference problems")
      ],
      questions: [
        q("m4-ex-val-tt5", "m4-expressions", 2,
          {"vi":"Tính giá trị biểu thức a × 4 + b với a = 12 000 và b = 48 600, rồi làm tròn kết quả đến hàng chục nghìn. Được số nào?","en":"Find the value of a × 4 + b when a = 12 000 and b = 48 600, then round the result to the nearest ten thousand. What number do you get?"},
          {"vi":"100 000","en":"100 000"},
          [{"vi":"90 000","en":"90 000","loi":{"vi":"Cách này làm tròn xuống; hãy nhìn chữ số hàng nghìn của kết quả 96 600 để xem cần làm tròn lên hay xuống.","en":"This rounded down; check the thousands digit of 96 600 to see whether to round up or down."}},
            {"vi":"97 000","en":"97 000","loi":{"vi":"Số này làm tròn đến hàng nghìn chứ chưa làm tròn đến hàng chục nghìn như yêu cầu.","en":"This rounds to the nearest thousand instead of the nearest ten thousand as asked."}},
            {"vi":"240 000","en":"240 000","loi":{"vi":"Cách này cộng a với b trước rồi mới nhân 4; khi không có dấu ngoặc thì phải thực hiện phép tính nào trước?","en":"This adds a and b before multiplying by 4; without brackets, which operation comes first?"}}],
          {"vi":"Nhân trước cộng sau: 12 000 × 4 + 48 600 = 48 000 + 48 600 = 96 600. Hàng nghìn là 6 nên làm tròn đến hàng chục nghìn được 100 000.","en":"Multiply before adding: 12 000 × 4 + 48 600 = 48 000 + 48 600 = 96 600. The thousands digit is 6, so rounding to the nearest ten thousand gives 100 000."}),
        q("m4-ex-val-tt6", "m4-expressions", 0,
          {"vi":"Để tìm trung bình cộng của ba số a = 14, b = 18 và c = 16, Minh viết biểu thức a + b + c : 3. Cách viết biểu thức của Minh đúng hay sai?","en":"To find the average of a = 14, b = 18, and c = 16, Minh writes the expression a + b + c ÷ 3. Is Minh's expression right or wrong?"},
          {"vi":"Sai, vì thiếu dấu ngoặc quanh tổng trước dấu chia","en":"Wrong, because it needs brackets around the sum before dividing"},
          [{"vi":"Đúng, vì cộng từ trái sang phải rồi chia 3 là ra 16","en":"Right, because adding left to right then dividing by 3 gives 16","loi":{"vi":"Hãy nhớ lại quy tắc thứ tự phép tính: khi biểu thức có cả cộng và chia mà không có ngoặc thì làm phép nào trước?","en":"Recall order of operations: when an expression has addition and division without brackets, which goes first?"}},
            {"vi":"Sai, vì trung bình cộng ba số phải chia cho 2 mới đúng","en":"Wrong, because the average of three numbers must divide by 2","loi":{"vi":"Có 3 số hạng thì phải chia cho 3; hãy kiểm tra lại thứ tự thực hiện phép cộng và phép chia trong biểu thức.","en":"With 3 numbers you divide by 3; recheck the order of addition and division in the expression."}},
            {"vi":"Đúng, vì không cần dấu ngoặc khi biểu thức chứa ba chữ","en":"Right, because brackets are never needed with three letters","loi":{"vi":"Thứ tự tính nhân chia trước cộng trừ vẫn áp dụng cho biểu thức chứa chữ; thử thay số vào a + b + c : 3 xem.","en":"Order of operations still applies to letter expressions; try substituting numbers into a + b + c ÷ 3."}}],
          {"vi":"Không có dấu ngoặc thì phải chia c : 3 trước rồi mới cộng a và b. Để tìm trung bình cộng ba số, phải viết (a + b + c) : 3, nên Minh viết sai.","en":"Without brackets, c ÷ 3 happens first before adding a and b. The average must be written (a + b + c) ÷ 3, so Minh is wrong."}),
        q("m4-ex-form-tt5", "m4-expressions", 3,
          {"vi":"Mảnh vườn hình chữ nhật có nửa chu vi 34 m và chiều dài a lớn hơn chiều rộng b là 8 m. Một hình vuông có cạnh bằng a thì chu vi a × 4 bằng bao nhiêu mét?","en":"A rectangular garden has a semi-perimeter of 34 m, and its length a is 8 m longer than its width b. What is the perimeter a × 4 of a square with side a?"},
          {"vi":"84 m","en":"84 m"},
          [{"vi":"52 m","en":"52 m","loi":{"vi":"Kết quả này lấy chiều rộng b nhân 4; đề bài hỏi hình vuông có cạnh bằng chiều dài a.","en":"This multiplies the width b by 4; the question asks for a square with side equal to the length a."}},
            {"vi":"68 m","en":"68 m","loi":{"vi":"Số 68 m là chu vi của mảnh vườn hình chữ nhật ban đầu; hãy tìm chiều dài a trước rồi tính a × 4.","en":"68 m is the perimeter of the original rectangle; find the length a first, then calculate a × 4."}},
            {"vi":"168 m","en":"168 m","loi":{"vi":"Cách tính quên chia 2 khi tìm số lớn từ tổng và hiệu; hãy thử lại xem chiều dài có nhỏ hơn nửa chu vi không.","en":"This forgot to divide by 2 when finding the larger number; check whether length can exceed the semi-perimeter."}}],
          {"vi":"Chiều dài mảnh vườn là a = (34 + 8) : 2 = 21 m (chiều rộng 13 m). Chu vi hình vuông cạnh a là 21 × 4 = 84 m.","en":"The garden's length is a = (34 + 8) ÷ 2 = 21 m (width 13 m). The square's perimeter is 21 × 4 = 84 m."}),
        q("m4-ex-form-tt6", "m4-expressions", 1,
          {"vi":"Bảng ghi chiều dài a và chiều rộng b của bốn tấm bìa hình chữ nhật. Tấm nào vừa có chu vi (a + b) × 2 bé hơn 110 cm, vừa có tích a × b bằng 672?","en":"The table lists the length a and width b of four rectangular boards. Which board has a perimeter (a + b) × 2 less than 110 cm and a product a × b equal to 672?"},
          {"vi":"Tấm 1","en":"Board 1"},
          [{"vi":"Tấm 2","en":"Board 2","loi":{"vi":"Tấm này đạt điều kiện chu vi. Hãy đặt tính nhân hai số a và b xem tích là bao nhiêu.","en":"This board meets the perimeter condition. Now multiply a by b."}},
            {"vi":"Tấm 3","en":"Board 3","loi":{"vi":"Tấm này đạt điều kiện về tích. Hãy tính chu vi rồi so với 110 cm.","en":"This board meets the product condition. Now find its perimeter and compare it with 110 cm."}},
            {"vi":"Tấm 4","en":"Board 4","loi":{"vi":"Tấm này đạt điều kiện chu vi. Hãy tính thử 30 × 22 xem được bao nhiêu.","en":"This board meets the perimeter condition. Work out 30 × 22 to check."}}],
          {"vi":"Tấm 1 có chu vi (32 + 21) × 2 = 106 cm và tích 32 × 21 = 672, đạt cả hai. Tấm 3 có tích 42 × 16 = 672 nhưng chu vi 116 cm.","en":"Board 1 has perimeter (32 + 21) × 2 = 106 cm and product 32 × 21 = 672, so it meets both. Board 3 has product 42 × 16 = 672 but perimeter 116 cm."},
          {"loai":"bang","cot":[{"vi":"Tấm","en":"Board"},{"vi":"Dài a","en":"Len a"},{"vi":"Rộng b","en":"Wid b"}],"hang":[[{"vi":"Tấm 1","en":"Board 1"},"32 cm","21 cm"],[{"vi":"Tấm 2","en":"Board 2"},"28 cm","23 cm"],[{"vi":"Tấm 3","en":"Board 3"},"42 cm","16 cm"],[{"vi":"Tấm 4","en":"Board 4"},"30 cm","22 cm"]],"alt":{"vi":"Bảng: Tấm 1 dài 32 cm, rộng 21 cm; Tấm 2 dài 28 cm, rộng 23 cm; Tấm 3 dài 42 cm, rộng 16 cm; Tấm 4 dài 30 cm, rộng 22 cm.","en":"Table: Board 1 is 32 cm by 21 cm; Board 2 is 28 cm by 23 cm; Board 3 is 42 cm by 16 cm; Board 4 is 30 cm by 22 cm."}}),
        q("m4-ex-apply-tt5", "m4-expressions", 1,
          {"vi":"Mỗi vé xem múa rối giá a nghìn đồng, mỗi hộp bỏng ngô giá b nghìn đồng. Với a = 35 và b = 18, tổng tiền mua 12 suất gồm cả vé và bỏng ngô là bao nhiêu nghìn đồng?","en":"A puppet-show ticket costs a thousand dong and popcorn costs b thousand dong. When a = 35 and b = 18, how many thousand dong do 12 sets of both cost?"},
          {"vi":"636 nghìn đồng","en":"636 thousand dong"},
          [{"vi":"438 nghìn đồng","en":"438 thousand dong","loi":{"vi":"Cách tính lấy a × 12 + b nên mới tính tiền 1 hộp bỏng ngô; cần đặt dấu ngoặc (a + b) trước khi nhân 12.","en":"This computes a × 12 + b, counting only 1 popcorn; put brackets around (a + b) before multiplying by 12."}},
            {"vi":"159 nghìn đồng","en":"159 thousand dong","loi":{"vi":"Khi đặt tính nhân với 12, tích riêng thứ hai bị viết thẳng cột thay vì lùi sang trái một cột.","en":"When multiplying by 12 vertically, the second partial product was not shifted one column to the left."}},
            {"vi":"420 nghìn đồng","en":"420 thousand dong","loi":{"vi":"Số này mới tính tiền 12 chiếc vé mà chưa cộng tiền 12 hộp bỏng ngô đi kèm.","en":"This counts only the 12 tickets without including the 12 popcorns."}}],
          {"vi":"Giá một suất là 35 + 18 = 53 nghìn đồng. Mua 12 suất hết (35 + 18) × 12 = 53 × 12 = 636 nghìn đồng.","en":"One set costs 35 + 18 = 53 thousand dong. Buying 12 sets costs (35 + 18) × 12 = 53 × 12 = 636 thousand dong."}),
        q("m4-ex-apply-tt6", "m4-expressions", 3,
          {"vi":"Biểu đồ cột ghi số tiền (nghìn đồng) ba tổ góp mua sách. Mỗi quyển sách giá a = 15 nghìn đồng. Dùng toàn bộ số tiền góp, cả ba tổ mua được bao nhiêu quyển sách?","en":"The bar chart shows money (thousand dong) three groups raised for books. Each book costs a = 15 thousand dong. How many books can all three groups buy together?"},
          {"vi":"42 quyển sách","en":"42 books"},
          [{"vi":"16 quyển sách","en":"16 books","loi":{"vi":"Số này mới tính cho riêng tổ góp nhiều nhất; hãy cộng tổng số tiền của cả ba tổ trước khi chia cho a.","en":"This counts only the group that raised the most; add all three groups' totals before dividing by a."}},
            {"vi":"14 quyển sách","en":"14 books","loi":{"vi":"Số này là mức sách trung bình của một tổ; đề bài hỏi tổng số sách cả ba tổ mua được.","en":"This is the average number of books per group; the question asks for all three groups combined."}},
            {"vi":"40 quyển sách","en":"40 books","loi":{"vi":"Thử lại 40 × 15 = 600 nghìn đồng, vẫn còn thiếu 30 nghìn đồng nữa trong tổng quỹ của ba tổ.","en":"Checking 40 × 15 = 600 thousand dong leaves 30 thousand dong unspent from the three groups' total."}}],
          {"vi":"Tổng tiền ba tổ góp là 180 + 210 + 240 = 630 nghìn đồng. Số sách mua được là 630 : 15 = 42 quyển.","en":"Total raised is 180 + 210 + 240 = 630 thousand dong. Books bought = 630 ÷ 15 = 42 books."},
          {"loai":"cot","donVi":{"vi":"Nghìn đ","en":"k dong"},"vach":30,"cot":[{"so":180,"nhan":{"vi":"Tổ 1","en":"Gr 1"}},{"so":210,"nhan":{"vi":"Tổ 2","en":"Gr 2"}},{"so":240,"nhan":{"vi":"Tổ 3","en":"Gr 3"}}],"alt":{"vi":"Biểu đồ cột số tiền góp theo nghìn đồng, mỗi vạch 30 nghìn: Tổ 1 là 180, Tổ 2 là 210, Tổ 3 là 240.","en":"Bar chart of funds raised in thousand dong, 30 per tick: Gr 1 is 180, Gr 2 is 210, Gr 3 is 240."}}),
        q("m4-fg-gaps-tt5", "m4-flag-gaps", 0,
          {"vi":"Dọc một lối đi thẳng, lớp treo 16 lá cờ cách đều nhau 14 cm (bỏ qua bề rộng lá cờ và hai đầu dây). Khoảng cách từ lá cờ đầu đến lá cờ cuối là bao nhiêu xăng-ti-mét?","en":"Along a straight path, a class hangs 16 flags spaced 14 cm apart (ignoring flag width and cord ends). What is the distance from the first flag to the last flag?"},
          {"vi":"210 cm","en":"210 cm"},
          [{"vi":"224 cm","en":"224 cm","loi":{"vi":"Cách này lấy số khoảng hở bằng đúng 16 lá cờ; trên dây thẳng, số khoảng hở kém số cờ mấy đơn vị?","en":"This uses 16 gaps for 16 flags; on a straight line, how many fewer gaps are there than flags?"}},
            {"vi":"238 cm","en":"238 cm","loi":{"vi":"Cách tính lấy 17 khoảng hở; hãy thử vẽ 3 lá cờ trên một đoạn thẳng để kiểm tra quy luật số khoảng hở.","en":"This uses 17 gaps; draw 3 flags on a straight line to check the rule for counting gaps."}},
            {"vi":"75 cm","en":"75 cm","loi":{"vi":"Số khoảng hở đúng là 15, nhưng khi đặt tính nhân với 14 cần nhớ viết tích riêng thứ hai lùi sang trái một cột.","en":"The gap count 15 is right, but when multiplying by 14 vertically, shift the second partial product one column left."}}],
          {"vi":"Trên dây thẳng, 16 lá cờ tạo ra 16 − 1 = 15 khoảng hở. Khoảng cách từ cờ đầu đến cờ cuối là 15 × 14 = 210 cm.","en":"On a straight line, 16 flags create 16 − 1 = 15 gaps. The distance from first to last flag is 15 × 14 = 210 cm."}),
        q("m4-fg-gaps-tt6", "m4-flag-gaps", 2,
          {"vi":"Quanh một sân khấu hình tròn chu vi 324 m, ban tổ chức cắm các cột đèn cách đều nhau 18 m (bỏ qua bề rộng cột). Huy nói cần đúng 18 cột đèn. Huy nói đúng hay sai?","en":"Around a circular stage with a 324 m perimeter, organisers place light poles 18 m apart (ignoring pole width). Huy says they need exactly 18 poles. Is Huy right or wrong?"},
          {"vi":"Đúng, vì trên vòng khép kín số cột bằng đúng 18 khoảng hở","en":"Right, because on a closed loop poles equal the 18 gaps"},
          [{"vi":"Sai, vì phải cộng thêm 1 thành 19 cột đèn mới đủ","en":"Wrong, because you must add 1 to get 19 light poles","loi":{"vi":"Cách cộng thêm 1 chỉ dùng cho đường thẳng hai đầu rời; trên vòng tròn khép kín thì cột cuối nối về cột đầu.","en":"Adding 1 applies to a straight line with two ends; on a closed loop the last pole connects back to the first."}},
            {"vi":"Sai, vì phải bớt đi 1 nên chỉ cần 17 cột đèn","en":"Wrong, because you subtract 1 and need only 17 light poles","loi":{"vi":"Hãy vẽ một vòng tròn nhỏ chia thành 4 cung bằng nhau rồi chấm cột ở mỗi điểm chia để đếm xem có mấy cột.","en":"Draw a small circle split into 4 equal arcs and mark each division point to count the poles."}},
            {"vi":"Sai, vì 324 : 18 bằng 16 khoảng hở nên cần 16 cột","en":"Wrong, because 324 ÷ 18 equals 16 gaps so 16 poles","loi":{"vi":"Hãy thử nhân ngược 16 × 18 xem đã tới 324 m chưa rồi điều chỉnh thương thử lên cho đúng.","en":"Check by multiplying 16 × 18 to see if it reaches 324 m, then adjust your trial quotient."}}],
          {"vi":"Số khoảng hở quanh sân khấu là 324 : 18 = 18 khoảng (thử lại 18 × 18 = 324). Trên vòng khép kín số cột bằng số khoảng hở nên cần đúng 18 cột, Huy nói đúng.","en":"The number of gaps is 324 ÷ 18 = 18 (check 18 × 18 = 324). On a closed loop, poles equal gaps, so 18 poles are needed and Huy is right."}),
        q("m4-fg-length-tt5", "m4-flag-gaps", 2,
          {"vi":"Dây cờ thẳng treo n lá cờ rộng 12 cm, khoảng hở giữa hai cờ là 6 cm và mỗi đầu dây chừa a = 15 cm. Khi n = 9, cả sợi dây cờ dài bao nhiêu xăng-ti-mét?","en":"A straight flag cord holds n flags of width 12 cm, 6 cm gaps between flags, and a = 15 cm left at each end. When n = 9, how long is the whole cord in cm?"},
          {"vi":"186 cm","en":"186 cm"},
          [{"vi":"192 cm","en":"192 cm","loi":{"vi":"Cách tính này dùng 9 khoảng hở cho 9 lá cờ; trên dây thẳng, 9 lá cờ chỉ có mấy khoảng hở ở giữa?","en":"This uses 9 gaps for 9 flags; on a straight cord, how many gaps lie between 9 flags?"}},
            {"vi":"171 cm","en":"171 cm","loi":{"vi":"Tổng cờ và khoảng hở đúng, nhưng mới cộng một đầu dây buộc; một sợi dây thẳng có mấy đầu dây?","en":"Flags and gaps are right, but only one cord end was added; how many ends does a straight cord have?"}},
            {"vi":"156 cm","en":"156 cm","loi":{"vi":"Kết quả này mới cộng phần cờ và khoảng hở mà quên cộng phần dây chừa ở cả hai đầu.","en":"This adds only the flags and gaps while leaving out both cord ends."}}],
          {"vi":"9 lá cờ có 9 − 1 = 8 khoảng hở. Chiều dài dây là 9 × 12 + 8 × 6 + 15 × 2 = 108 + 48 + 30 = 186 cm.","en":"9 flags have 9 − 1 = 8 gaps. Cord length is 9 × 12 + 8 × 6 + 15 × 2 = 108 + 48 + 30 = 186 cm."}),
        q("m4-fg-length-tt6", "m4-flag-gaps", 0,
          {"vi":"Để tính độ dài dây thẳng treo 13 lá cờ rộng 14 cm, hở giữa hai cờ 5 cm, mỗi đầu chừa 12 cm, Lan tính ba phần theo sơ đồ. Lan sai ở bước nào?","en":"To find the length of a straight cord with 13 flags (14 cm wide), 5 cm gaps, and 12 cm ends, Lan computes three parts as shown. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy thử đặt tính nhân 13 × 14 bằng cách tách 13 × 10 + 13 × 4 để kiểm tra tổng bề rộng các lá cờ.","en":"Try multiplying 13 × 14 as 13 × 10 + 13 × 4 to check the total width of the flags."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Mỗi sợi dây thẳng có 2 đầu dây buộc bằng nhau; hãy kiểm tra phép nhân 12 × 2.","en":"A straight cord has 2 equal tying ends; recheck the product 12 × 2."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy kiểm tra lại quy tắc đếm số khoảng hở ở giữa khi treo 13 lá cờ trên một dây thẳng.","en":"Recheck the rule for counting interior gaps when hanging 13 flags on a straight cord."}}],
          {"vi":"Tổng cờ 13 × 14 = 182 cm và hai đầu 12 × 2 = 24 cm đều đúng. Nhưng 13 cờ thẳng chỉ có 12 khoảng hở (12 × 5 = 60 cm), nên Bước 2 sai.","en":"Flags 13 × 14 = 182 cm and ends 12 × 2 = 24 cm are right. But 13 flags have only 12 gaps (12 × 5 = 60 cm), so Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"1. Cờ: 13 × 14 = 182 cm","en":"1. Flags: 13 × 14 = 182 cm"},{"vi":"2. Hở: 13 × 5 = 65 cm","en":"2. Gaps: 13 × 5 = 65 cm"},{"vi":"3. Đầu: 12 × 2 = 24 cm","en":"3. Ends: 12 × 2 = 24 cm"}],"alt":{"vi":"Sơ đồ 3 bước nối bằng mũi tên: Bước 1 Tổng cờ 13 × 14 = 182 cm; Bước 2 Khoảng hở 13 × 5 = 65 cm; Bước 3 Hai đầu dây 12 × 2 = 24 cm.","en":"3-step arrow diagram: Step 1 Flags 13 × 14 = 182 cm; Step 2 Gaps 13 × 5 = 65 cm; Step 3 Two ends 12 × 2 = 24 cm."}}),
        q("m4-sd-find-tt5", "m4-sum-difference", 3,
          {"vi":"Trung bình cộng khối lượng hai bao gạo là 42 kg. Biết bao thứ nhất nặng hơn bao thứ hai 12 kg. Bao thứ nhất nặng bao nhiêu ki-lô-gam?","en":"The average mass of two bags of rice is 42 kg. The first bag is 12 kg heavier than the second. How heavy is the first bag in kg?"},
          {"vi":"48 kg","en":"48 kg"},
          [{"vi":"36 kg","en":"36 kg","loi":{"vi":"Số này là khối lượng của bao nhẹ hơn; đề bài hỏi khối lượng của bao thứ nhất là số lớn.","en":"This is the mass of the lighter bag; the question asks for the heavier first bag."}},
            {"vi":"27 kg","en":"27 kg","loi":{"vi":"Cách tính dùng trung bình cộng 42 kg làm tổng hai bao; cần nhân đôi trung bình cộng để tìm tổng trước.","en":"This uses the average 42 kg as the sum; double the average first to find the total of both bags."}},
            {"vi":"54 kg","en":"54 kg","loi":{"vi":"Nếu bao thứ nhất 54 kg thì bao thứ hai còn 30 kg, hiệu hai bao sẽ thành 24 kg thay vì 12 kg.","en":"If the first bag is 54 kg then the second is 30 kg, making their difference 24 kg instead of 12 kg."}}],
          {"vi":"Tổng khối lượng hai bao gạo là 42 × 2 = 84 kg. Bao thứ nhất nặng (84 + 12) : 2 = 48 kg (bao thứ hai 36 kg).","en":"Total mass of both bags is 42 × 2 = 84 kg. The first bag weighs (84 + 12) ÷ 2 = 48 kg (second bag 36 kg)."}),
        q("m4-sd-find-tt6", "m4-sum-difference", 1,
          {"vi":"Hai xe chở tất cả 3 tấn 6 tạ thóc, xe Một chở nhiều hơn xe Hai 4 tạ. An đổi ra tạ rồi nói: \"36 − 4 = 32 tạ, vậy xe Hai chở 32 tạ.\" An làm đúng hay sai?","en":"Two trucks carry 3 tonnes 6 quintals of rice in total, and Truck 1 carries 4 quintals more than Truck 2. An converts to quintals and says: \"36 − 4 = 32 quintals for Truck 2.\" Is An right or wrong?"},
          {"vi":"Sai, vì 32 tạ là hai lần xe Hai nên phải chia 2","en":"Wrong, because 32 quintals is twice Truck 2 and must be halved"},
          [{"vi":"Đúng, vì 36 tạ bớt 4 tạ còn 32 tạ","en":"Right, because 36 quintals minus 4 gives 32 quintals","loi":{"vi":"Nếu xe Hai chở 32 tạ thì xe Một chở 36 tạ, khi đó tổng hai xe là 68 tạ chứ không phải 36 tạ.","en":"If Truck 2 carried 32 quintals then Truck 1 carried 36, totalling 68 quintals instead of 36."}},
            {"vi":"Sai, vì 3 tấn 6 tạ phải đổi thành 306 tạ trước khi trừ","en":"Wrong, because 3 tonnes 6 quintals must convert to 306 quintals","loi":{"vi":"Hãy kiểm tra lại 1 tấn bằng mấy tạ (10 tạ hay 100 tạ) và xem công thức tìm số bé còn thiếu bước nào.","en":"Recheck how many quintals equal 1 tonne (10 or 100) and what step the smaller-number formula is missing."}},
            {"vi":"Sai, vì phải lấy 36 + 4 = 40 tạ cho xe Hai","en":"Wrong, because you must add 36 + 4 = 40 quintals for Truck 2","loi":{"vi":"Một xe không thể chở nhiều hơn tổng cả hai xe; hãy nhớ vẽ hai đoạn thẳng và chia đôi sau khi bớt hiệu.","en":"One truck cannot carry more than both trucks combined; draw two bars and divide by 2 after subtracting the difference."}}],
          {"vi":"Đổi 3 tấn 6 tạ = 36 tạ là đúng, nhưng 36 − 4 = 32 tạ là hai lần xe Hai. Xe Hai chở 32 : 2 = 16 tạ (xe Một 20 tạ), nên An sai.","en":"3 tonnes 6 quintals = 36 quintals is right, but 36 − 4 = 32 quintals is twice Truck 2. Truck 2 carries 32 ÷ 2 = 16 quintals (Truck 1 has 20), so An is wrong."}),
        q("m4-sd-spot-tt5", "m4-sum-difference", 1,
          {"vi":"Biểu đồ tranh ghi số hộp sữa hai lớp góp (1 hình ứng với 6 hộp). Cần chuyển mấy hộp sữa từ lớp 4A sang lớp 4B để mỗi lớp có đúng bằng mức trung bình cộng?","en":"The pictogram shows milk cartons donated by two classes (1 icon = 6 cartons). How many cartons must move from 4A to 4B so each class equals the average?"},
          {"vi":"6 hộp sữa","en":"6 cartons"},
          [{"vi":"12 hộp sữa","en":"12 cartons","loi":{"vi":"Số này là toàn bộ phần hơn giữa hai lớp; nếu chuyển hết 12 hộp thì lớp 4B lại nhiều hơn lớp 4A 12 hộp.","en":"This is the entire difference; moving all 12 cartons makes 4B have 12 more than 4A instead of equal."}},
            {"vi":"1 hộp sữa","en":"1 carton","loi":{"vi":"Số 1 là số hình cần chuyển trên biểu đồ chứ chưa nhân với 6 hộp ứng với mỗi hình.","en":"1 is the number of icons to move on the chart before multiplying by 6 cartons per icon."}},
            {"vi":"30 hộp sữa","en":"30 cartons","loi":{"vi":"Số 30 hộp là mức trung bình cộng của mỗi lớp sau khi san đều, không phải số hộp cần chuyển.","en":"30 cartons is each class's average after levelling, not the number of cartons to move."}}],
          {"vi":"Lớp 4A có 6 × 6 = 36 hộp, lớp 4B có 4 × 6 = 24 hộp (hơn nhau 12 hộp). Chuyển nửa hiệu là 12 : 2 = 6 hộp để cả hai lớp đều đạt 30 hộp.","en":"4A has 6 × 6 = 36 cartons and 4B has 4 × 6 = 24 (difference 12). Moving half the difference, 12 ÷ 2 = 6 cartons, makes both equal the average 30."},
          {"loai":"tranh","moiHinh":6,"vat":{"vi":"hộp sữa","en":"cartons"},"hang":[{"soHinh":6,"nhan":{"vi":"Lớp 4A","en":"Class 4A"}},{"soHinh":4,"nhan":{"vi":"Lớp 4B","en":"Class 4B"}}],"alt":{"vi":"Biểu đồ tranh số hộp sữa, mỗi hình 6 hộp: Lớp 4A có 6 hình, Lớp 4B có 4 hình.","en":"Pictogram of milk cartons, 6 per icon: Class 4A has 6 icons, Class 4B has 4 icons."}}),
        q("m4-sd-spot-tt6", "m4-sum-difference", 3,
          {"vi":"Bảng ghi chu vi P = (a + b) × 2 và hiệu chiều dài hơn chiều rộng của bốn mảnh đất hình chữ nhật. Mảnh đất nào có chiều dài 24 m và chiều rộng 14 m?","en":"The table lists perimeter P = (a + b) × 2 and the length-minus-width difference of four rectangular plots. Which plot is 24 m long and 14 m wide?"},
          {"vi":"Mảnh A","en":"Plot A"},
          [{"vi":"Mảnh B","en":"Plot B","loi":{"vi":"Số 38 m là nửa chu vi (tổng dài và rộng) chứ chưa nhân 2 để ra cả chu vi mảnh đất.","en":"38 m is the semi-perimeter (length plus width) before multiplying by 2 for the full perimeter."}},
            {"vi":"Mảnh C","en":"Plot C","loi":{"vi":"Chu vi đúng bằng 76 m, nhưng hãy thử lấy 24 − 14 để kiểm tra hiệu chiều dài và chiều rộng.","en":"The perimeter is 76 m, but subtract 24 − 14 to check the difference between length and width."}},
            {"vi":"Mảnh D","en":"Plot D","loi":{"vi":"Hiệu đúng bằng 10 m, nhưng hãy tính lại chu vi (24 + 14) × 2 xem bằng 76 m hay 80 m.","en":"The difference is 10 m, but recalculate perimeter (24 + 14) × 2 to check if it is 76 m or 80 m."}}],
          {"vi":"Mảnh đất dài 24 m, rộng 14 m có chu vi (24 + 14) × 2 = 76 m và hiệu 24 − 14 = 10 m, khớp đúng với Mảnh A.","en":"A 24 m by 14 m plot has perimeter (24 + 14) × 2 = 76 m and difference 24 − 14 = 10 m, matching Plot A."},
          {"loai":"bang","cot":[{"vi":"Mảnh","en":"Plot"},{"vi":"Chu vi","en":"Perim."},{"vi":"Hiệu","en":"Diff."}],"hang":[[{"vi":"Mảnh A","en":"Plot A"},"76 m","10 m"],[{"vi":"Mảnh B","en":"Plot B"},"38 m","10 m"],[{"vi":"Mảnh C","en":"Plot C"},"76 m","14 m"],[{"vi":"Mảnh D","en":"Plot D"},"80 m","10 m"]],"alt":{"vi":"Bảng 3 cột 4 hàng: Mảnh A chu vi 76 m hiệu 10 m; Mảnh B 38 m hiệu 10 m; Mảnh C 76 m hiệu 14 m; Mảnh D 80 m hiệu 10 m.","en":"Table with 3 columns and 4 rows: Plot A 76 m, diff 10 m; Plot B 38 m, diff 10 m; Plot C 76 m, diff 14 m; Plot D 80 m, diff 10 m."}})
      ]
    },
    {
      id: "toan4-kh-nhan-chia-khoi-luong", title: {"vi":"Toán 4 · Ghép hai bài: nhân, chia, trung bình và khối lượng","en":"Maths 4 · Two lessons in one: multiplying, dividing, averages and mass"}, goal: GOAL,
      levels: [
        lv("m4-x2-method", "Tách số và đặt tính nhân", "Splitting and column multiplication"),
        lv("m4-x2-apply", "Ước lượng và dùng phép nhân", "Estimating and using multiplication"),
        lv("m4-d2-trial", "Thử thương rồi chỉnh lại", "Trying and adjusting a quotient"),
        lv("m4-d2-apply", "Chia, thử lại và vận dụng", "Dividing, checking and applying"),
        lv("m4-av-find", "Tìm số trung bình cộng", "Finding the mean"),
        lv("m4-av-apply", "Dùng số trung bình cộng", "Using the mean"),
        lv("m4-ms-convert", "Đổi yến, tạ, tấn", "Converting yen, quintals and tonnes"),
        lv("m4-ms-compare", "So sánh khối lượng", "Comparing masses")
      ],
      questions: [
        q("m4-x2-method-tt5", "m4-multiply-2digit", 0,
          {"vi":"Một nông trại đóng 25 bao khoai tây, mỗi bao nặng 3 yến 2 kg. Tổng khối lượng 25 bao khoai tây đó là bao nhiêu ki-lô-gam?","en":"A farm packs 25 sacks of potatoes, each weighing 3 yen 2 kg. What is the total mass of all 25 sacks in kilograms?"},
          {"vi":"800 kg","en":"800 kg"},
          [{"vi":"224 kg","en":"224 kg","loi":{"vi":"Khi đặt tính nhân 32 × 25, tích riêng thứ hai bị viết thẳng cột thay vì lùi sang trái một cột.","en":"When multiplying 32 × 25 vertically, the second partial product was not shifted one column to the left."}},
            {"vi":"125 kg","en":"125 kg","loi":{"vi":"Cách đổi này cộng nhầm 3 với 2 thành 5 kg; hãy nhớ 1 yến bằng 10 kg nên 3 yến bằng bao nhiêu kg.","en":"This adds 3 and 2 as 5 kg; remember 1 yen equals 10 kg, so convert 3 yen before adding 2 kg."}},
            {"vi":"8 000 kg","en":"8 000 kg","loi":{"vi":"Cách đổi này nhầm 1 yến thành 100 kg (như 1 tạ); hãy kiểm tra lại bậc đơn vị giữa kg và yến.","en":"This confuses 1 yen with 100 kg (1 quintal); recheck the step between kg and yen."}}],
          {"vi":"Đổi 3 yến 2 kg = 32 kg. Tổng khối lượng 25 bao khoai là 32 × 25 = 800 kg (thử lại: 800 : 25 = 32).","en":"Convert 3 yen 2 kg = 32 kg. Total mass of 25 sacks is 32 × 25 = 800 kg (check: 800 ÷ 25 = 32)."}),
        q("m4-x2-method-tt6", "m4-multiply-2digit", 2,
          {"vi":"Để tính 46 × 23 rồi làm tròn kết quả đến hàng trăm, bạn Bình làm theo sơ đồ ba bước. Bạn Bình sai ở bước nào?","en":"To compute 46 × 23 and round the result to the nearest hundred, Binh follows this 3-step chart. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy kiểm tra lại tích riêng thứ nhất bằng cách tính 40 × 3 + 6 × 3.","en":"Recheck the first partial product by computing 40 × 3 + 6 × 3."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy kiểm tra lại 46 × 20 bằng 920 và cộng thử 138 + 920 xem tổng bằng bao nhiêu.","en":"Recheck 46 × 20 = 920 and add 138 + 920 to verify the total."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Khi làm tròn một số đến hàng trăm, nếu chữ số hàng chục là 5 thì ta làm tròn lên hay làm tròn xuống?","en":"When rounding to the nearest hundred, if the tens digit is 5, do you round up or down?"}}],
          {"vi":"Phép nhân 46 × 23 = 138 + 920 = 1 058 đều đúng. Khi làm tròn 1 058 đến hàng trăm, chữ số hàng chục là 5 nên phải làm tròn lên 1 100, vậy Bước 3 sai.","en":"46 × 23 = 138 + 920 = 1 058 is right. Rounding 1 058 to the nearest hundred has 5 in the tens place, so it rounds up to 1 100; Step 3 is wrong."},
          {"loai":"day","o":[{"vi":"1. Tính 46 × 3 = 138","en":"1. Compute 46 × 3 = 138"},{"vi":"2. Tổng: 138 + 920 = 1 058","en":"2. Sum: 138 + 920 = 1 058"},{"vi":"3. Tròn hàng trăm ra 1 000","en":"3. Round to hundreds: 1 000"}],"alt":{"vi":"Sơ đồ 3 bước nối bằng mũi tên: Bước 1 Tính 46 × 3 = 138; Bước 2 Tổng 138 + 920 = 1 058; Bước 3 Tròn hàng trăm ra 1 000.","en":"3-step arrow diagram: Step 1 Compute 46 × 3 = 138; Step 2 Sum 138 + 920 = 1 058; Step 3 Round to hundreds: 1 000."}}),
        q("m4-x2-apply-tt5", "m4-multiply-2digit", 2,
          {"vi":"Biểu đồ cột ghi số bộ bàn ghế xưởng lắp trong 4 ngày. Mỗi bộ cần 13 chiếc ốc vít. Theo mức trung bình mỗi ngày, xưởng dùng bao nhiêu chiếc ốc vít một ngày?","en":"The bar chart shows desk sets assembled over 4 days. Each set needs 13 screws. Based on the daily average, how many screws are used per day?"},
          {"vi":"429 chiếc","en":"429 screws"},
          [{"vi":"1 716 chiếc","en":"1 716 screws","loi":{"vi":"Số này là tổng ốc vít của cả 4 ngày cộng lại; đề bài hỏi mức ốc vít trung bình trong một ngày.","en":"This is the 4-day total of screws; the question asks for the average number used in one day."}},
            {"vi":"132 chiếc","en":"132 screws","loi":{"vi":"Mức trung bình 33 bộ đúng, nhưng khi đặt tính 33 × 13 cần lùi tích riêng thứ hai sang trái một cột.","en":"The average of 33 sets is right, but when multiplying 33 × 13 shift the second partial product one column left."}},
            {"vi":"702 chiếc","en":"702 screws","loi":{"vi":"Số này nhân số bộ của riêng ngày cao nhất với 13; hãy tính trung bình cộng của cả 4 ngày trước đã.","en":"This multiplies only the highest day by 13; find the 4-day average first."}}],
          {"vi":"Trung bình mỗi ngày xưởng lắp (18 + 36 + 24 + 54) : 4 = 132 : 4 = 33 bộ. Mỗi ngày xưởng dùng 33 × 13 = 429 chiếc ốc vít.","en":"Daily average is (18 + 36 + 24 + 54) ÷ 4 = 132 ÷ 4 = 33 sets. Screws used per day = 33 × 13 = 429 screws."},
          {"loai":"cot","donVi":{"vi":"Bộ","en":"Sets"},"vach":6,"cot":[{"so":18,"nhan":{"vi":"Ngày 1","en":"Day 1"}},{"so":36,"nhan":{"vi":"Ngày 2","en":"Day 2"}},{"so":24,"nhan":{"vi":"Ngày 3","en":"Day 3"}},{"so":54,"nhan":{"vi":"Ngày 4","en":"Day 4"}}],"alt":{"vi":"Biểu đồ cột số bộ bàn ghế, mỗi vạch 6 bộ: Ngày 1 là 18, Ngày 2 là 36, Ngày 3 là 24, Ngày 4 là 54.","en":"Bar chart of desk sets, 6 per tick: Day 1 is 18, Day 2 is 36, Day 3 is 24, Day 4 is 54."}}),
        q("m4-x2-apply-tt6", "m4-multiply-2digit", 0,
          {"vi":"Một hội trường có 28 hàng, mỗi hàng 32 ghế. Nga làm tròn hai thừa số đến hàng chục để ước lượng 30 × 30 = 900 ghế, rồi nói kết quả thật 896 ghế là hợp lí. Nga nói đúng hay sai?","en":"A hall has 28 rows of 32 seats. Nga rounds both factors to the nearest ten to estimate 30 × 30 = 900 seats, and says the exact result 896 seats is reasonable. Is Nga right or wrong?"},
          {"vi":"Đúng, vì ước lượng 900 ghế rất sát kết quả thật 896 ghế","en":"Right, because the 900 estimate is very close to 896 seats"},
          [{"vi":"Sai, vì làm tròn 28 thành 20 nên ước lượng chỉ là 600 ghế","en":"Wrong, because 28 rounds to 20 giving an estimate of 600 seats","loi":{"vi":"Hãy kiểm tra lại chữ số hàng đơn vị của 28 là 8 thì làm tròn đến hàng chục thành 20 hay 30.","en":"Check the ones digit of 28: since it is 8, does 28 round to 20 or 30?"}},
            {"vi":"Sai, vì kết quả thật phải bằng đúng 900 ghế như ước lượng","en":"Wrong, because the exact answer must equal the 900 estimate","loi":{"vi":"Ước lượng chỉ cho biết kết quả gần khoảng nào; hãy đặt tính nhân 28 × 32 để kiểm tra số ghế thật.","en":"Estimating only checks ballpark size; multiply 28 × 32 to verify the exact seat count."}},
            {"vi":"Sai, vì 28 × 32 chỉ bằng 140 ghế nên 896 là quá lớn","en":"Wrong, because 28 × 32 is only 140 seats so 896 is too big","loi":{"vi":"Cách tính ra 140 bị quên lùi cột ở tích riêng thứ hai; hãy so 140 với mức ước lượng 900 ghế.","en":"Getting 140 skips shifting the second partial product left; compare 140 against the 900 estimate."}}],
          {"vi":"Làm tròn đến hàng chục: 28 thành 30 và 32 thành 30, ước lượng 30 × 30 = 900. Đặt tính 28 × 32 = 896 rất gần 900, nên Nga nói đúng.","en":"Rounding to tens gives 30 × 30 = 900. Exact product 28 × 32 = 896 is very close to 900, so Nga is right."}),
        q("m4-d2-trial-tt5", "m4-divide-2digit", 3,
          {"vi":"Bảng ghi bốn phép chia cho số có hai chữ số. Phép chia nào có số chia làm tròn đến hàng chục thành 40 và thương đúng bằng 7 (chia hết)?","en":"The table lists four 2-digit divisions. Which division has a divisor that rounds to 40 (nearest ten) and an exact quotient of 7?"},
          {"vi":"Phép A","en":"Div A"},
          [{"vi":"Phép B","en":"Div B","loi":{"vi":"Thương đúng bằng 7, nhưng hãy làm tròn số chia 34 đến hàng chục xem ra 30 hay 40.","en":"The quotient is 7, but round the divisor 34 to the nearest ten to check if it gives 30 or 40."}},
            {"vi":"Phép C","en":"Div C","loi":{"vi":"Số chia làm tròn thành 40, nhưng hãy nhân thử 39 × 7 xem có bằng 312 không.","en":"The divisor rounds to 40, but multiply 39 × 7 to check whether it equals 312."}},
            {"vi":"Phép D","en":"Div D","loi":{"vi":"Hãy kiểm tra cả hai điều kiện: 45 làm tròn đến hàng chục thành mấy và 280 chia 45 có hết không.","en":"Check both conditions: what does 45 round to, and does 280 divide evenly by 45?"}}],
          {"vi":"Phép A là 294 : 42 có số chia 42 làm tròn đến hàng chục thành 40 và 42 × 7 = 294 nên thương đúng bằng 7.","en":"Div A is 294 ÷ 42; 42 rounds to 40 and 42 × 7 = 294, so the exact quotient is 7."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Item"},{"vi":"Phép chia","en":"Division"}],"hang":[[{"vi":"Phép A","en":"Div A"},"294 : 42"],[{"vi":"Phép B","en":"Div B"},"238 : 34"],[{"vi":"Phép C","en":"Div C"},"312 : 39"],[{"vi":"Phép D","en":"Div D"},"280 : 45"]],"alt":{"vi":"Bảng 2 cột 4 hàng: Phép A là 294 : 42; Phép B là 238 : 34; Phép C là 312 : 39; Phép D là 280 : 45.","en":"Table with 2 columns and 4 rows: Div A 294 ÷ 42; Div B 238 ÷ 34; Div C 312 ÷ 39; Div D 280 ÷ 45."}}),
        q("m4-d2-trial-tt6", "m4-divide-2digit", 1,
          {"vi":"Với a = 156 và b = 204, bạn Khoa tính giá trị biểu thức (a + b) : 24 theo sơ đồ ba bước. Bạn Khoa sai ở bước nào?","en":"With a = 156 and b = 204, Khoa evaluates (a + b) ÷ 24 using this 3-step chart. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy kiểm tra lại khi ước lượng thương chia cho 24, ta làm tròn 24 về số tròn chục nào gần nhất.","en":"Recheck which nearest ten you round 24 to when estimating a quotient."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy nhớ lại công thức thử lại phép chia bằng thương, số chia và số dư xem đã đúng quy tắc chưa.","en":"Recall the rule for checking division using quotient, divisor, and remainder."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy đặt tính cộng lại 156 + 204 theo từng hàng đơn vị, chục, trăm xem có quên số nhớ không.","en":"Add 156 + 204 column by column to check whether a carry was missed."}}],
          {"vi":"Tính trong ngoặc: 156 + 204 = 360 (6 + 4 = 10 viết 0 nhớ 1 sang hàng chục), không phải 350. Vậy Bước 1 sai.","en":"Inside brackets: 156 + 204 = 360 (carrying 1 to the tens place), not 350. So Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"1. Trong ngoặc: 156 + 204 = 350","en":"1. Parentheses: 156 + 204 = 350"},{"vi":"2. Tròn 24 thành 20 để nhẩm","en":"2. Round 24 to 20 to estimate"},{"vi":"3. Thử lại: thương × 24 + dư","en":"3. Check: quotient × 24 + rem"}],"alt":{"vi":"Sơ đồ 3 bước nối bằng mũi tên: Bước 1 Tính trong ngoặc 156 + 204 = 350; Bước 2 Làm tròn 24 thành 20 để nhẩm; Bước 3 Thử lại bằng thương × 24 + dư.","en":"3-step arrow diagram: Step 1 Parentheses 156 + 204 = 350; Step 2 Round 24 to 20 to estimate; Step 3 Check with quotient × 24 + rem."}}),
        q("m4-d2-apply-tt5", "m4-divide-2digit", 1,
          {"vi":"Kho nông sản có 1 tấn 4 tạ 4 yến gạo, đóng đều vào các bao, mỗi bao nặng 36 kg. Đóng được tất cả bao nhiêu bao gạo?","en":"A warehouse has 1 tonne, 4 quintals, and 4 yen of rice, packed equally into 36 kg bags. How many bags are packed in total?"},
          {"vi":"40 bao gạo","en":"40 bags"},
          [{"vi":"4 bao gạo","en":"4 bags","loi":{"vi":"Thử lại 4 × 36 = 144 kg, còn thiếu một chữ số 0 khi hạ 0 ở lượt chia cuối hoặc khi đổi sang ki-lô-gam.","en":"Checking 4 × 36 = 144 kg misses a zero either when converting to kg or at the last division step."}},
            {"vi":"400 bao gạo","en":"400 bags","loi":{"vi":"Thử lại 400 × 36 = 14 400 kg (hơn 14 tấn), vượt xa khối lượng gạo có trong kho.","en":"Checking 400 × 36 = 14 400 kg (over 14 tonnes) is far more rice than the warehouse holds."}},
            {"vi":"36 bao gạo","en":"36 bags","loi":{"vi":"Thử lại 36 × 36 = 1 296 kg, vẫn còn thừa gạo chưa đóng hết vào bao.","en":"Checking 36 × 36 = 1 296 kg still leaves rice unpacked."}}],
          {"vi":"Đổi 1 tấn 4 tạ 4 yến = 1 440 kg. Số bao gạo đóng được là 1 440 : 36 = 40 bao (thử lại: 40 × 36 = 1 440).","en":"Convert 1 tonne 4 quintals 4 yen = 1 440 kg. Bags packed = 1 440 ÷ 36 = 40 bags (check: 40 × 36 = 1 440)."}),
        q("m4-d2-apply-tt6", "m4-divide-2digit", 3,
          {"vi":"Một chuyến xe chở tối đa 1 tấn 2 tạ hàng. Muốn xếp vừa khít 25 thùng cùng loại không dư tải thì cần chọn loại thùng nào trong bảng?","en":"A truck trip carries at most 1 tonne 2 quintals. To load exactly 25 identical crates with no spare capacity, which crate in the table should be chosen?"},
          {"vi":"Loại B","en":"Type B"},
          [{"vi":"Loại A","en":"Type A","loi":{"vi":"Thử nhân 25 × 45 xem đã đủ 1 200 kg chưa hay vẫn còn dư tải trọng xe.","en":"Multiply 25 × 45 to see whether it reaches 1 200 kg or leaves unused capacity."}},
            {"vi":"Loại C","en":"Type C","loi":{"vi":"Thử nhân 25 × 50 sẽ thấy tổng khối lượng vượt quá 1 tấn 2 tạ của xe.","en":"Multiplying 25 × 50 shows the total mass exceeds the truck's 1 tonne 2 quintal limit."}},
            {"vi":"Loại D","en":"Type D","loi":{"vi":"Với thùng 40 kg thì 25 thùng chỉ nặng 1 tấn; hãy đổi 1 tấn 2 tạ ra kg rồi chia 25.","en":"25 crates of 40 kg weigh only 1 tonne; convert 1 tonne 2 quintals to kg and divide by 25."}}],
          {"vi":"Đổi 1 tấn 2 tạ = 1 200 kg. Để 25 thùng nặng vừa khít 1 200 kg, mỗi thùng nặng 1 200 : 25 = 48 kg (Loại B).","en":"Convert 1 tonne 2 quintals = 1 200 kg. For 25 crates to fill 1 200 kg exactly, each crate weighs 1 200 ÷ 25 = 48 kg (Type B)."},
          {"loai":"bang","cot":[{"vi":"Loại","en":"Type"},{"vi":"Mỗi thùng","en":"Per crate"}],"hang":[[{"vi":"Loại A","en":"Type A"},"45 kg"],[{"vi":"Loại B","en":"Type B"},"48 kg"],[{"vi":"Loại C","en":"Type C"},"50 kg"],[{"vi":"Loại D","en":"Type D"},"40 kg"]],"alt":{"vi":"Bảng 2 cột 4 hàng: Loại A nặng 45 kg; Loại B nặng 48 kg; Loại C nặng 50 kg; Loại D nặng 40 kg.","en":"Table with 2 columns and 4 rows: Type A 45 kg; Type B 48 kg; Type C 50 kg; Type D 40 kg."}}),
        q("m4-av-find-tt5", "m4-average", 0,
          {"vi":"Bảng ghi khối lượng gạo ba xe chở đến kho. Trung bình mỗi xe chở bao nhiêu tạ gạo?","en":"The table shows the mass of rice carried by three trucks to a warehouse. On average, how many quintals of rice does each truck carry?"},
          {"vi":"10 tạ","en":"10 quintals"},
          [{"vi":"30 tạ","en":"30 quintals","loi":{"vi":"Số này là tổng số tạ gạo của cả ba xe cộng lại chứ chưa chia cho 3 để tìm trung bình cộng.","en":"This is the total quintals from all three trucks before dividing by 3 to find the average."}},
            {"vi":"15 tạ","en":"15 quintals","loi":{"vi":"Cách tính chia tổng cho 2; hãy đếm lại có tất cả mấy xe chở gạo trong bảng.","en":"This divides the total by 2; recount how many trucks are listed in the table."}},
            {"vi":"7 tạ","en":"7 quintals","loi":{"vi":"Cách đổi nhầm 1 tấn thành 1 tạ rồi cộng 12 + 8 + 1; hãy nhớ lại 1 tấn bằng mấy tạ.","en":"This treats 1 tonne as 1 quintal when adding; recall how many quintals equal 1 tonne."}}],
          {"vi":"Đổi ra tạ: 1 tấn 2 tạ = 12 tạ, 1 tấn = 10 tạ. Trung bình mỗi xe chở (12 + 8 + 10) : 3 = 30 : 3 = 10 tạ.","en":"Convert to quintals: 1 tonne 2 quintals = 12, 1 tonne = 10. Average per truck = (12 + 8 + 10) ÷ 3 = 30 ÷ 3 = 10 quintals."},
          {"loai":"bang","cot":[{"vi":"Xe","en":"Truck"},{"vi":"Khối lượng","en":"Mass"}],"hang":[[{"vi":"Xe 1","en":"Truck 1"},{"vi":"1 tấn 2 tạ","en":"1 t 2 q"}],[{"vi":"Xe 2","en":"Truck 2"},{"vi":"8 tạ","en":"8 q"}],[{"vi":"Xe 3","en":"Truck 3"},{"vi":"1 tấn","en":"1 t"}]],"alt":{"vi":"Bảng 2 cột 3 hàng: Xe 1 chở 1 tấn 2 tạ; Xe 2 chở 8 tạ; Xe 3 chở 1 tấn.","en":"Table with 2 columns and 3 rows: Truck 1 carries 1 tonne 2 quintals; Truck 2 carries 8 quintals; Truck 3 carries 1 tonne."}}),
        q("m4-av-find-tt6", "m4-average", 2,
          {"vi":"Trong bốn tuần, tổ Hai gom giấy được a = 15 kg, 0 kg, b = 21 kg và 12 kg. Dũng tính trung bình mỗi tuần bằng (a + b + 12) : 3 = 16 kg. Dũng làm đúng hay sai?","en":"Over four weeks, Group 2 collects a = 15 kg, 0 kg, b = 21 kg, and 12 kg of paper. Dung finds the weekly average using (a + b + 12) ÷ 3 = 16 kg. Is Dung right or wrong?"},
          {"vi":"Sai, vì tuần 0 kg vẫn tính nên phải chia 4 được 12 kg","en":"Wrong, because the 0 kg week counts so dividing by 4 gives 12 kg"},
          [{"vi":"Đúng, vì tuần 0 kg không có giấy nên chỉ chia cho 3 tuần","en":"Right, because the 0 kg week has no paper so divide by 3 weeks","loi":{"vi":"Hãy nhớ lại quy tắc tính số trung bình cộng: lần đo có giá trị 0 có được bỏ khỏi số các số hạng không?","en":"Recall the average rule: can a week with 0 kg be dropped from the number of terms when dividing?"}},
            {"vi":"Sai, vì tổng số giấy là 46 kg, không phải 48 kg","en":"Wrong, because the total paper is 46 kg, not 48 kg","loi":{"vi":"Phép cộng 15 + 21 + 12 bằng đúng 48 kg; hãy kiểm tra lại số chia trong biểu thức của Dũng.","en":"15 + 21 + 12 really equals 48 kg; recheck the divisor Dung used in the expression."}},
            {"vi":"Sai, vì trung bình mỗi tuần phải là 48 kg","en":"Wrong, because the weekly average should be 48 kg","loi":{"vi":"Số này là tổng cả bốn tuần. Trung bình có thể lớn hơn tuần gom được nhiều nhất không?","en":"This is the total for all four weeks. Can an average be larger than the best week?"}}],
          {"vi":"Tuần gom 0 kg vẫn là một tuần nên phải chia cho 4: (15 + 0 + 21 + 12) : 4 = 48 : 4 = 12 kg. Dũng chia 3 là sai.","en":"The 0 kg week still counts as a week, so divide by 4: (15 + 0 + 21 + 12) ÷ 4 = 48 ÷ 4 = 12 kg. Dividing by 3 is wrong."}),
        q("m4-av-apply-tt5", "m4-average", 2,
          {"vi":"Biểu đồ cột ghi số sản phẩm xưởng làm trong 3 ngày. Nếu giữ đúng mức trung bình mỗi ngày đó, để làm hết 448 sản phẩm xưởng cần mấy ngày?","en":"The bar chart shows items a workshop made over 3 days. At that exact daily average, how many days are needed to make 448 items?"},
          {"vi":"14 ngày","en":"14 days"},
          [{"vi":"16 ngày","en":"16 days","loi":{"vi":"Số ngày này chia 448 cho mức của riêng ngày thấp nhất; hãy tính trung bình cộng của cả 3 ngày trước.","en":"This divides 448 by only the lowest day's output; find the 3-day average first."}},
            {"vi":"13 ngày","en":"13 days","loi":{"vi":"Thử lại 13 × 32 mới được 416 sản phẩm, vẫn còn thiếu 32 sản phẩm nữa.","en":"Checking 13 × 32 gives only 416 items, still 32 items short of 448."}},
            {"vi":"15 ngày","en":"15 days","loi":{"vi":"Thử lại 15 × 32 bằng 480 sản phẩm, vượt quá 448 sản phẩm; hãy giảm thương thử xuống 1.","en":"Checking 15 × 32 gives 480 items, more than 448; decrease the trial quotient by 1."}}],
          {"vi":"Trung bình mỗi ngày xưởng làm (28 + 36 + 32) : 3 = 96 : 3 = 32 sản phẩm. Để làm 448 sản phẩm cần 448 : 32 = 14 ngày.","en":"Daily average is (28 + 36 + 32) ÷ 3 = 96 ÷ 3 = 32 items. Making 448 items takes 448 ÷ 32 = 14 days."},
          {"loai":"cot","donVi":{"vi":"Sản phẩm","en":"Items"},"vach":4,"cot":[{"so":28,"nhan":{"vi":"Ngày 1","en":"Day 1"}},{"so":36,"nhan":{"vi":"Ngày 2","en":"Day 2"}},{"so":32,"nhan":{"vi":"Ngày 3","en":"Day 3"}}],"alt":{"vi":"Biểu đồ cột số sản phẩm, mỗi vạch 4 sản phẩm: Ngày 1 là 28, Ngày 2 là 36, Ngày 3 là 32.","en":"Bar chart of items made, 4 per tick: Day 1 is 28, Day 2 is 36, Day 3 is 32."}}),
        q("m4-av-apply-tt6", "m4-average", 0,
          {"vi":"Bốn số tự nhiên có trung bình cộng là 25, trong đó hai số đầu là 18 và 22. Biết số thứ ba lớn hơn số thứ tư 8 đơn vị. Số thứ ba là số nào?","en":"Four whole numbers average 25, and the first two are 18 and 22. The third number is 8 greater than the fourth. What is the third number?"},
          {"vi":"34","en":"34"},
          [{"vi":"26","en":"26","loi":{"vi":"Số này là số thứ tư (số bé); đề bài hỏi số thứ ba là số lớn hơn 8 đơn vị.","en":"This is the fourth (smaller) number; the question asks for the third number, which is 8 greater."}},
            {"vi":"54","en":"54","loi":{"vi":"Cách tính dùng tổng của cả 4 số (100) làm tổng hai số sau; hãy trừ đi 18 + 22 trước đã.","en":"This uses the 4-number sum (100) as the sum of the last two numbers; subtract 18 + 22 first."}},
            {"vi":"68","en":"68","loi":{"vi":"Số 68 là kết quả của 60 + 8 nhưng chưa chia 2; hãy thử lại xem tổng hai số cuối có bằng 60 không.","en":"68 is 60 + 8 before dividing by 2; check whether both last numbers can still sum to 60."}}],
          {"vi":"Tổng bốn số là 25 × 4 = 100. Tổng hai số cuối là 100 − (18 + 22) = 60. Số thứ ba là (60 + 8) : 2 = 34.","en":"The 4-number sum is 25 × 4 = 100. The last two sum to 100 − (18 + 22) = 60. The third number is (60 + 8) ÷ 2 = 34."}),
        q("m4-ms-convert-tt5", "m4-mass-units", 3,
          {"vi":"Xe chở thóc về kho: 3 chuyến đầu mỗi chuyến a tạ, chuyến cuối b tạ, tất cả là a × 3 + b tạ. Với a = 8 và b = 6, kho nhận bao nhiêu ki-lô-gam thóc?","en":"A truck brings paddy to a store: a quintals on each of the first 3 trips and b quintals on the last, so a × 3 + b quintals in all. When a = 8 and b = 6, how many kilograms arrive?"},
          {"vi":"3 000 kg","en":"3 000 kg"},
          [{"vi":"300 kg","en":"300 kg","loi":{"vi":"Kết quả biểu thức đúng là 30 tạ, nhưng hãy nhớ 1 tạ bằng 100 kg chứ không phải 10 kg.","en":"30 quintals is right, but remember 1 quintal equals 100 kg rather than 10 kg."}},
            {"vi":"30 000 kg","en":"30 000 kg","loi":{"vi":"Cách đổi này nhầm 1 tạ thành 1 000 kg (như 1 tấn); hãy kiểm tra lại bậc đơn vị giữa tạ và kg.","en":"This confuses 1 quintal with 1 000 kg (1 tonne); recheck the step between quintals and kg."}},
            {"vi":"7 200 kg","en":"7 200 kg","loi":{"vi":"Cách này cộng 3 + 6 trước rồi nhân 8; khi không có dấu ngoặc thì phải thực hiện phép tính nào trước?","en":"This adds 3 + 6 before multiplying by 8; without brackets, which operation goes first?"}}],
          {"vi":"Thay số vào biểu thức: 8 × 3 + 6 = 24 + 6 = 30 tạ. Đổi sang ki-lô-gam: 30 tạ = 30 × 100 = 3 000 kg.","en":"Substitute values: 8 × 3 + 6 = 24 + 6 = 30 quintals. Convert to kg: 30 × 100 = 3 000 kg."}),
        q("m4-ms-convert-tt6", "m4-mass-units", 1,
          {"vi":"Bảng ghi khối lượng bốn lô nông sản. Khi đổi sang ki-lô-gam, lô nào vừa nặng hơn 2 tấn vừa làm tròn đến hàng nghìn được 2 000 kg?","en":"The table lists the masses of four produce lots. When converted to kg, which lot is heavier than 2 tonnes and rounds to 2 000 kg to the nearest thousand?"},
          {"vi":"Lô A","en":"Lot A"},
          [{"vi":"Lô B","en":"Lot B","loi":{"vi":"Số đo làm tròn đến hàng nghìn được 2 000 kg, nhưng hãy so xem 1 tấn 9 tạ đã nặng hơn 2 tấn chưa.","en":"This rounds to 2 000 kg to the nearest thousand, but check whether 1 tonne 9 quintals is heavier than 2 tonnes."}},
            {"vi":"Lô C","en":"Lot C","loi":{"vi":"Lô này nặng hơn 2 tấn, nhưng chữ số hàng trăm là 6 nên làm tròn đến hàng nghìn sẽ ra 2 000 hay 3 000?","en":"This is heavier than 2 tonnes, but with 6 in the hundreds place, does it round to 2 000 or 3 000?"}},
            {"vi":"Lô D","en":"Lot D","loi":{"vi":"Đổi 25 tạ ra 2 500 kg: chữ số hàng trăm là 5 ở đúng điểm giữa thì làm tròn lên hay xuống?","en":"25 quintals is 2 500 kg: with 5 in the hundreds place at the midpoint, does it round up or down?"}}],
          {"vi":"Lô A nặng 2 300 kg, hơn 2 000 kg và hàng trăm là 3 nên tròn thành 2 000 kg. Lô B dưới 2 tấn; Lô C, D tròn lên 3 000 kg.","en":"Lot A is 2 300 kg (over 2 000 kg and rounds down to 2 000 kg). Lot B is under 2 tonnes; Lots C and D round up to 3 000 kg."},
          {"loai":"bang","cot":[{"vi":"Lô","en":"Lot"},{"vi":"Khối lượng","en":"Mass"}],"hang":[[{"vi":"Lô A","en":"Lot A"},{"vi":"2 tấn 3 tạ","en":"2 t 3 q"}],[{"vi":"Lô B","en":"Lot B"},{"vi":"1 tấn 9 tạ","en":"1 t 9 q"}],[{"vi":"Lô C","en":"Lot C"},{"vi":"2 tấn 6 tạ","en":"2 t 6 q"}],[{"vi":"Lô D","en":"Lot D"},{"vi":"25 tạ","en":"25 q"}]],"alt":{"vi":"Bảng 2 cột 4 hàng: Lô A 2 tấn 3 tạ; Lô B 1 tấn 9 tạ; Lô C 2 tấn 6 tạ; Lô D 25 tạ.","en":"Table with 2 columns and 4 rows: Lot A 2 tonnes 3 quintals; Lot B 1 tonne 9 quintals; Lot C 2 tonnes 6 quintals; Lot D 25 quintals."}}),
        q("m4-ms-compare-tt5", "m4-mass-units", 1,
          {"vi":"Biển đầu cầu giới hạn 6 tấn (tính cả xe và hàng). Xe rỗng nặng 2 tấn 5 tạ, chở 45 bao gạo nặng 8 yến mỗi bao. Xe này có được qua cầu không?","en":"A bridge sign limits total weight to 6 tonnes (truck plus cargo). An empty truck weighs 2 tonnes 5 quintals and carries 45 bags of 8 yen each. Can it cross?"},
          {"vi":"Không được, quá tải 1 tạ","en":"No, overloaded by 1 quintal"},
          [{"vi":"Được, vừa khít 6 tấn","en":"Yes, exactly 6 tonnes","loi":{"vi":"Hãy đặt tính nhân lại 45 × 8 yến rồi đổi tổng khối lượng xe và hàng sang cùng đơn vị tạ.","en":"Recalculate 45 × 8 yen, then convert both the empty truck and cargo into quintals before adding."}},
            {"vi":"Được, còn dư 1 tạ","en":"Yes, 1 quintal under limit","loi":{"vi":"Tổng số tạ của xe và 45 bao gạo lớn hơn 60 tạ; hãy kiểm tra lại phép cộng 25 tạ + 36 tạ.","en":"The total quintals of the truck and 45 bags exceed 60 quintals; recheck 25 + 36 quintals."}},
            {"vi":"Không được, quá tải 1 tấn","en":"No, overloaded by 1 tonne","loi":{"vi":"Phần vượt tải là 1 tạ (100 kg) chứ chưa tới 1 tấn (1 000 kg); hãy trừ 61 tạ cho 60 tạ.","en":"The overload is 1 quintal (100 kg), not 1 tonne (1 000 kg); subtract 60 quintals from 61 quintals."}}],
          {"vi":"45 bao gạo nặng 45 × 8 = 360 yến = 36 tạ. Cả xe và gạo nặng 25 + 36 = 61 tạ (6 tấn 1 tạ), vượt 6 tấn đúng 1 tạ nên không được qua cầu.","en":"45 bags weigh 45 × 8 = 360 yen = 36 quintals. Truck plus rice = 25 + 36 = 61 quintals (6 tonnes 1 quintal), 1 quintal over the 6-tonne limit."}),
        q("m4-ms-compare-tt6", "m4-mass-units", 3,
          {"vi":"Biểu đồ tranh ghi khối lượng thóc ở hai kho (1 hình ứng với 2 tạ thóc). Trung bình mỗi kho chứa bao nhiêu ki-lô-gam thóc?","en":"The pictogram shows paddy mass in two warehouses (1 icon = 2 quintals). On average, how many kilograms of paddy does each warehouse hold?"},
          {"vi":"1 000 kg","en":"1 000 kg"},
          [{"vi":"100 kg","en":"100 kg","loi":{"vi":"Mức trung bình 10 tạ đúng, nhưng hãy nhớ 1 tạ bằng 100 kg chứ không phải 10 kg.","en":"The average of 10 quintals is right, but remember 1 quintal equals 100 kg rather than 10 kg."}},
            {"vi":"2 000 kg","en":"2 000 kg","loi":{"vi":"Số này là tổng khối lượng thóc của cả hai kho chứ chưa chia 2 để tìm trung bình mỗi kho.","en":"This is the combined mass of both warehouses before dividing by 2 to find the average."}},
            {"vi":"500 kg","en":"500 kg","loi":{"vi":"Cách tính lấy trung bình 5 hình làm 5 tạ mà quên mỗi hình trên biểu đồ ứng với 2 tạ thóc.","en":"This treats the average 5 icons as 5 quintals without multiplying by 2 quintals per icon."}}],
          {"vi":"Kho A có 6 × 2 = 12 tạ, Kho B có 4 × 2 = 8 tạ. Trung bình mỗi kho có (12 + 8) : 2 = 10 tạ = 1 000 kg.","en":"Warehouse A has 6 × 2 = 12 quintals and B has 4 × 2 = 8. Average = (12 + 8) ÷ 2 = 10 quintals = 1 000 kg."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"tạ thóc","en":"quintals"},"hang":[{"soHinh":6,"nhan":{"vi":"Kho A","en":"Store A"}},{"soHinh":4,"nhan":{"vi":"Kho B","en":"Store B"}}],"alt":{"vi":"Biểu đồ tranh khối lượng thóc, mỗi hình 2 tạ: Kho A có 6 hình, Kho B có 4 hình.","en":"Pictogram of paddy mass, 2 quintals per icon: Store A has 6 icons, Store B has 4 icons."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4KetHop1Drills };
})(typeof window === 'undefined' ? globalThis : window);

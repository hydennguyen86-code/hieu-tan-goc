/* Bộ luyện Toán 4 cho các bài mới, phần 13: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-11.test.js.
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

  KL.toan4BaiMoi13Drills = [
    {
      id: "toan4-bm-so-phan-so-2", title: {"vi":"Toán 4 · So sánh phân số (thêm)","en":"Maths 4 · Comparing fractions (more)"}, goal: GOAL,
      levels: [
        lv("m4-cf-equal", "Phân số bằng nhau, rút gọn", "Equal and simplest fractions"),
        lv("m4-cf-compare", "So sánh hai phân số", "Compare two fractions")
      ],
      questions: [
        q("m4-cf-equal-de3", "m4-compare-fractions", 1,
          {"vi":"Lưới ô vuông dưới đây được tô một phần. Phần đã tô viết gọn nhất là phân số nào?","en":"Part of the grid of squares below is shaded. What is the shaded part as a fraction in its simplest form?"},
          {"vi":"2/3 lưới","en":"2/3 of the grid"},
          [{"vi":"4/6 lưới","en":"4/6 of the grid","loi":{"vi":"Phân số này đúng phần đã tô. Nhưng tử và mẫu còn cùng chia được cho số nào không?","en":"This is the right amount. But can the top and bottom still be divided by the same number?"}},
            {"vi":"1/3 lưới","en":"1/3 of the grid","loi":{"vi":"Đây là phần tô hay phần để trắng?","en":"Is this the shaded part or the white part?"}},
            {"vi":"8/4 lưới","en":"8/4 of the grid","loi":{"vi":"Cách này so ô tô với ô trắng. Mẫu số phải là số ô nào?","en":"This compares shaded with white squares. Which number of squares should be on the bottom?"}}],
          {"vi":"Lưới có 12 ô, đã tô 8 ô, tức là 8/12. Chia cả tử và mẫu cho 4 được 2/3.","en":"The grid has 12 squares and 8 are shaded, which is 8/12. Divide the top and bottom by 4 to get 2/3."},
          {"loai":"luoi","dong":["####","##..","##.."],"alt":{"vi":"Lưới hình chữ nhật gồm 3 hàng, mỗi hàng 4 ô vuông (tổng 12 ô), trong đó có 8 ô tô kín và 4 ô trống.","en":"A 3-by-4 grid of 12 unit squares, with 8 shaded squares and 4 empty squares."}}),
        q("m4-cf-equal-de4", "m4-compare-fractions", 3,
          {"vi":"Bảng ghi bốn thẻ phân số. Ba thẻ bằng nhau, một thẻ thì không. Thẻ nào khác ba thẻ kia?","en":"The table shows four fraction cards. Three are equal and one is not. Which card is different?"},
          {"vi":"Thẻ C","en":"Card C"},
          [{"vi":"Thẻ A","en":"Card A","loi":{"vi":"Con rút gọn thẻ này, rồi rút gọn thêm một thẻ nữa. Hai thẻ có bằng nhau không?","en":"Simplify this card, then simplify another one. Are the two equal?"}},
            {"vi":"Thẻ B","en":"Card B","loi":{"vi":"9 và 15 đều là số lẻ, nhưng vẫn cùng chia được cho một số. Đó là số nào?","en":"9 and 15 are both odd, but one number divides both. Which one?"}},
            {"vi":"Thẻ D","en":"Card D","loi":{"vi":"Thẻ này có số to nhất. Con rút gọn xem giá trị có khác không.","en":"This card has the biggest numbers. Simplify it: is its value different?"}}],
          {"vi":"6/10, 9/15 và 12/20 đều rút gọn thành 3/5. Riêng 10/14 rút gọn thành 5/7.","en":"6/10, 9/15 and 12/20 all simplify to 3/5. Only 10/14 simplifies to 5/7."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Phân số","en":"Fraction"}],"hang":[[{"vi":"Thẻ A","en":"Card A"},"6/10"],[{"vi":"Thẻ B","en":"Card B"},"9/15"],[{"vi":"Thẻ C","en":"Card C"},"10/14"],[{"vi":"Thẻ D","en":"Card D"},"12/20"]],"alt":{"vi":"Bảng 4 thẻ phân số: Thẻ A là 6/10, Thẻ B là 9/15, Thẻ C là 10/14, Thẻ D là 12/20.","en":"Table of 4 fraction cards: Card A 6/10, Card B 9/15, Card C 10/14, Card D 12/20."}}),
        q("m4-cf-equal-tt3", "m4-compare-fractions", 0,
          {"vi":"Vườn ươm có 24 chậu hoa cúc, 3/8 số chậu ấy nở hoa vàng. Có bao nhiêu chậu nở hoa vàng?","en":"A nursery has 24 pots of daisies, and 3/8 of them have yellow flowers. How many pots have yellow flowers?"},
          {"vi":"9 chậu","en":"9 pots"},
          [{"vi":"3 chậu","en":"3 pots","loi":{"vi":"Nếu chỉ có 8 chậu thì đúng là 3. Vườn có gấp mấy lần 8 chậu?","en":"With only 8 pots it would be 3. How many times 8 are there here?"}},
            {"vi":"8 chậu","en":"8 pots","loi":{"vi":"Cách này chia 24 chậu thành 3 phần. Mẫu số 8 bảo mình chia thành mấy phần?","en":"This splits 24 pots into 3 parts. How many parts does the 8 on the bottom tell us to make?"}},
            {"vi":"15 chậu","en":"15 pots","loi":{"vi":"Đây là số chậu không nở hoa vàng.","en":"This is the number of pots without yellow flowers."}}],
          {"vi":"3/8 = 9/24, vì nhân cả tử và mẫu với 3. Vậy 24 chậu thì có 9 chậu hoa vàng.","en":"3/8 = 9/24, because we multiply the top and bottom by 3. So 9 of the 24 pots have yellow flowers."}),
        q("m4-cf-equal-tt4", "m4-compare-fractions", 2,
          {"vi":"Lan đọc được 18 trang của cuốn truyện 24 trang, tức là 3/4 cuốn. Nếu cuốn truyện có 30 trang mà Lan vẫn đọc 18 trang thì Lan đọc được mấy phần cuốn truyện?","en":"Lan has read 18 pages of a 24-page book, which is 3/4 of it. If the book had 30 pages and Lan had still read 18, what fraction of the book would that be?"},
          {"vi":"3/5 cuốn","en":"3/5 of the book"},
          [{"vi":"3/4 cuốn","en":"3/4 of the book","loi":{"vi":"Số trang đã đọc không đổi. Nhưng cả cuốn có bao nhiêu trang rồi?","en":"The pages read are the same. But how many pages are in the whole book now?"}},
            {"vi":"4/5 cuốn","en":"4/5 of the book","loi":{"vi":"Cách này thêm 6 vào cả số trang đã đọc. Lan có đọc thêm trang nào không?","en":"This adds 6 to the pages read as well. Did Lan read any more pages?"}},
            {"vi":"2/5 cuốn","en":"2/5 of the book","loi":{"vi":"Đây là phần Lan chưa đọc.","en":"This is the part Lan has not read."}}],
          {"vi":"Lan đọc 18 trong 30 trang, tức là 18/30. Chia cả tử và mẫu cho 6 được 3/5.","en":"Lan has read 18 of 30 pages, which is 18/30. Divide the top and bottom by 6 to get 3/5."}),
        q("m4-cf-compare-de3", "m4-compare-fractions", 2,
          {"vi":"Bảng ghi phần nước trong bốn bình giống nhau. Bình nào có nhiều hơn 1/2 nhưng ít hơn 3/4 bình nước?","en":"The table shows how full four identical jugs are. Which jug is more than 1/2 full but less than 3/4 full?"},
          {"vi":"Bình B","en":"Jug B"},
          [{"vi":"Bình A","en":"Jug A","loi":{"vi":"Con đổi 1/2 ra phần tám. Bình này nhiều hơn hay ít hơn?","en":"Change 1/2 into eighths. Is this jug more or less than that?"}},
            {"vi":"Bình C","en":"Jug C","loi":{"vi":"Bình này hơn một nửa rồi. Con đổi 3/4 ra phần tám để so tiếp.","en":"This one is more than half. Now change 3/4 into eighths and compare."}},
            {"vi":"Bình D","en":"Jug D","loi":{"vi":"Con rút gọn 4/8 xem. Bình này có nhiều hơn 1/2 không?","en":"Simplify 4/8. Is this jug more than 1/2 full?"}}],
          {"vi":"1/2 = 4/8 và 3/4 = 6/8. Nằm giữa hai số ấy là 5/8, tức là bình B.","en":"1/2 = 4/8 and 3/4 = 6/8. Between them is 5/8, which is Jug B."},
          {"loai":"bang","cot":[{"vi":"Bình","en":"Jug"},{"vi":"Phần nước","en":"Water"}],"hang":[[{"vi":"Bình A","en":"Jug A"},"3/8"],[{"vi":"Bình B","en":"Jug B"},"5/8"],[{"vi":"Bình C","en":"Jug C"},"7/8"],[{"vi":"Bình D","en":"Jug D"},"4/8"]],"alt":{"vi":"Bảng phần nước: bình A 3/8, bình B 5/8, bình C 7/8, bình D 4/8.","en":"Table of water: Jug A 3/8, Jug B 5/8, Jug C 7/8, Jug D 4/8."}}),
        q("m4-cf-compare-de4", "m4-compare-fractions", 0,
          {"vi":"Huy so sánh 3/4 và 7/12 như trong sơ đồ. Bài làm của Huy đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Huy compares 3/4 and 7/12 as shown. Is Huy’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 1","en":"It goes wrong at step 1"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con lấy mốc 1/2 để kiểm tra: 3/4 hơn 1/2 nhiều hay ít?","en":"Use 1/2 to check: is 3/4 a lot or a little more than 1/2?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"7/12 đã có mẫu 12. Có cần đổi gì nữa không?","en":"7/12 already has 12 on the bottom. Does anything need changing?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Cùng mẫu thì so tử là đúng cách. Vậy số 6 ở đâu ra?","en":"With the same bottom, comparing tops is right. So where did the 6 come from?"}}],
          {"vi":"Từ mẫu 4 sang mẫu 12 là nhân với 3, nên tử cũng nhân với 3: 3/4 = 9/12. Vậy 3/4 lớn hơn 7/12.","en":"Going from 4 to 12 means multiplying by 3, so the top is multiplied by 3 too: 3/4 = 9/12. So 3/4 is greater than 7/12."},
          {"loai":"day","o":[{"vi":"3/4 = 6/12","en":"3/4 = 6/12"},{"vi":"Giữ nguyên 7/12","en":"Keep 7/12"},{"vi":"7/12 lớn hơn 3/4","en":"7/12 is greater than 3/4"}],"alt":{"vi":"Sơ đồ ba bước làm của Huy: 3/4 = 6/12; tiếp theo Giữ nguyên 7/12; tiếp theo 7/12 lớn hơn 3/4.","en":"Three-step chain of Huy’s work: 3/4 = 6/12; then Keep 7/12; then 7/12 is greater than 3/4."}}),
        q("m4-cf-compare-tt3", "m4-compare-fractions", 3,
          {"vi":"Hai hàng rào dài bằng nhau. Bác An sơn được 7/8 hàng rào thứ nhất, bác Bình sơn được 9/10 hàng rào thứ hai. Hàng rào nào còn ít chỗ chưa sơn hơn?","en":"Two fences are the same length. An has painted 7/8 of the first fence, and Binh has painted 9/10 of the second. Which fence has less left to paint?"},
          {"vi":"Hàng rào của bác Bình","en":"Binh’s fence"},
          [{"vi":"Hàng rào của bác An","en":"An’s fence","loi":{"vi":"Bác An còn 1/8, bác Bình còn 1/10. Chia một hàng rào thành 8 phần hay 10 phần thì mỗi phần nhỏ hơn?","en":"An has 1/8 left and Binh has 1/10. Which gives smaller parts: splitting a fence into 8 or into 10?"}},
            {"vi":"Hai hàng rào còn bằng nhau","en":"Both have the same left","loi":{"vi":"Cả hai đều còn một phần. Hai phần ấy có to bằng nhau không?","en":"Each has one part left. Are the two parts the same size?"}},
            {"vi":"Không so được vì khác mẫu số","en":"They cannot be compared","loi":{"vi":"Hai hàng rào dài bằng nhau. Con thử so hai phần còn lại xem.","en":"The fences are equally long. Try comparing the two parts that are left."}}],
          {"vi":"Bác An còn 1/8, bác Bình còn 1/10. Cùng tử số 1, mẫu lớn hơn thì phần nhỏ hơn, nên 1/10 bé hơn 1/8.","en":"An has 1/8 left and Binh has 1/10 left. Both tops are 1, and a bigger bottom means smaller parts, so 1/10 is less than 1/8."}),
        q("m4-cf-compare-tt4", "m4-compare-fractions", 1,
          {"vi":"Chia đều hai cái bánh giống nhau cho 6 bạn thì mỗi bạn được 1/3 cái. Nếu có thêm 2 bạn nữa cùng chia thì mỗi bạn được bao nhiêu?","en":"Two identical cakes shared equally by 6 children give each child 1/3 of a cake. If 2 more children join in, how much does each child get?"},
          {"vi":"1/4 cái, ít hơn 1/3 cái","en":"1/4 of a cake, less than 1/3"},
          [{"vi":"1/4 cái, nhiều hơn 1/3 cái","en":"1/4 of a cake, more than 1/3","loi":{"vi":"Số 4 lớn hơn số 3. Nhưng cắt bánh thành 4 phần thì mỗi phần to hơn hay nhỏ hơn?","en":"4 is more than 3. But if a cake is cut into 4, are the parts bigger or smaller?"}},
            {"vi":"1/8 cái, ít hơn 1/3 cái","en":"1/8 of a cake, less than 1/3","loi":{"vi":"Đây là khi 8 bạn chia nhau một cái bánh. Có mấy cái?","en":"This is for 8 children sharing one cake. How many cakes are there?"}},
            {"vi":"1/5 cái, ít hơn 1/3 cái","en":"1/5 of a cake, less than 1/3","loi":{"vi":"Cách này cộng 2 vào mẫu số. Con thử chia: mỗi cái bánh cho mấy bạn?","en":"This adds 2 to the bottom. Try sharing: how many children for each cake?"}}],
          {"vi":"Tám bạn chia 2 cái bánh thì 4 bạn chung một cái, mỗi bạn 1/4 cái. Cùng tử số 1, mẫu lớn hơn nên 1/4 bé hơn 1/3.","en":"Eight children share 2 cakes, so 4 share each cake and each gets 1/4. Both tops are 1 and 4 is the bigger bottom, so 1/4 is less than 1/3."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi13Drills };
})(typeof window === 'undefined' ? globalThis : window);

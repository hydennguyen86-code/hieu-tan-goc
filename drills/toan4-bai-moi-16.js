/* Bộ luyện Toán 4 cho các bài mới, phần 16: 4 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-14.test.js.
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

  KL.toan4BaiMoi16Drills = [
    {
      id: "toan4-bm-tinh-nhanh-2", title: {"vi":"Toán 4 · Tính nhanh (thêm)","en":"Maths 4 · Quick calculation (more)"}, goal: GOAL,
      levels: [
        lv("m4-sc-group", "Đổi chỗ, ghép cặp tròn", "Reorder and pair up"),
        lv("m4-sc-split", "Tách rồi nhân, gộp lại", "Split, multiply, join")
      ],
      questions: [
        q("m4-sc-group-de3", "m4-smart-calc", 1,
          {"vi":"Phép cộng 163 + 85 + 15 còn thêm được một số nữa. Chọn thẻ nào trong bảng để cả bốn số ghép vừa thành hai cặp tròn trăm?","en":"One more number can be added to 163 + 85 + 15. Which card in the table lets the four numbers make two pairs that are exact hundreds?"},
          {"vi":"Thẻ A","en":"Card A"},
          [{"vi":"Thẻ B","en":"Card B","loi":{"vi":"Con cộng thử hai chữ số hàng đơn vị: 3 và 3.","en":"Try adding the two ones digits: 3 and 3."}},
            {"vi":"Thẻ C","en":"Card C","loi":{"vi":"Con cộng 163 + 57, nhớ sang hàng chục. Có tròn trăm không?","en":"Work out 163 + 57 and carry the ten. Is it an exact hundred?"}},
            {"vi":"Thẻ D","en":"Card D","loi":{"vi":"63 giống phần cuối của 163, nhưng hai số có bù nhau không?","en":"63 looks like the end of 163, but do the two fill each other up?"}}],
          {"vi":"85 + 15 = 100 là một cặp. 163 cần thêm 200 − 163 = 37 để tròn 200, nên chọn thẻ A.","en":"85 + 15 = 100 is one pair. 163 needs 200 − 163 = 37 to make 200, so take Card A."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Số","en":"Number"}],"hang":[["A","37"],["B","43"],["C","57"],["D","63"]],"alt":{"vi":"Bảng bốn thẻ số: A là 37, B là 43, C là 57, D là 63.","en":"Table of four cards: A is 37, B is 43, C is 57, D is 63."}}),
        q("m4-sc-group-de4", "m4-smart-calc", 3,
          {"vi":"Tuấn tính nhanh 48 : 8 : 2 như trong sơ đồ. Bài làm của Tuấn đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Tuan works out 48 ÷ 8 ÷ 2 quickly, as shown. Is Tuan’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 1","en":"It goes wrong at step 1"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con tính lần lượt từ trái sang phải rồi so với kết quả của Tuấn.","en":"Work from left to right and compare with Tuan’s answer."}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"8 : 2 đúng là 4. Nhưng có được tính 8 : 2 trước không?","en":"8 ÷ 2 is 4. But may we do 8 ÷ 2 first?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"48 : 4 đúng là 12. Con soát lại cách đặt ngoặc.","en":"48 ÷ 4 is 12. Check where the brackets went."}}],
          {"vi":"Phép cộng và phép nhân đổi nhóm được, phép chia thì không. Phải tính 48 : 8 = 6 rồi 6 : 2 = 3.","en":"You can regroup when you add or multiply, but not when you divide. It must be 48 ÷ 8 = 6, then 6 ÷ 2 = 3."},
          {"loai":"day","o":[{"vi":"Nhóm thành 48 : (8 : 2)","en":"Group as 48 ÷ (8 ÷ 2)"},{"vi":"Tính 8 : 2 = 4","en":"Work out 8 ÷ 2 = 4"},{"vi":"Tính 48 : 4 = 12","en":"Work out 48 ÷ 4 = 12"}],"alt":{"vi":"Sơ đồ ba bước làm của Tuấn: Nhóm thành 48 : (8 : 2); tiếp theo Tính 8 : 2 = 4; tiếp theo Tính 48 : 4 = 12.","en":"Three-step chain of Tuan’s work: Group as 48 ÷ (8 ÷ 2); then Work out 8 ÷ 2 = 4; then Work out 48 ÷ 4 = 12."}}),
        q("m4-sc-group-tt3", "m4-smart-calc", 0,
          {"vi":"Cô Mai có 500 nghìn đồng, mua truyện hết 135 nghìn đồng, mua màu vẽ hết 65 nghìn đồng. Muốn nhẩm nhanh số tiền còn lại thì viết thế nào cho đúng?","en":"Ms Mai has 500 thousand dong and spends 135 thousand on books and 65 thousand on paints. Which is a right and quick way to find what is left?"},
          {"vi":"500 − (135 + 65)","en":"500 − (135 + 65)"},
          [{"vi":"500 − (135 − 65)","en":"500 − (135 − 65)","loi":{"vi":"Tiền mua màu vẽ là tiền trả đi. Cách này trừ đi hay cộng lại khoản ấy?","en":"The paint money is spent. Does this way take it off or put it back?"}},
            {"vi":"(500 − 135) + 65","en":"(500 − 135) + 65","loi":{"vi":"Mua thêm màu vẽ thì tiền trong ví tăng hay giảm?","en":"Does buying paints make the money go up or down?"}},
            {"vi":"(135 + 65) − 500","en":"(135 + 65) − 500","loi":{"vi":"Cô Mai có sẵn bao nhiêu? Lấy số nào bớt đi số nào?","en":"How much does Ms Mai start with? Which number is taken from which?"}}],
          {"vi":"Trả hai khoản thì gộp lại trừ một lần: 135 + 65 = 200, rồi 500 − 200 = 300 nghìn đồng.","en":"Two amounts are spent, so join them and subtract once: 135 + 65 = 200, then 500 − 200 = 300 thousand dong."}),
        q("m4-sc-group-tt4", "m4-smart-calc", 2,
          {"vi":"Xưởng đóng 2 kiện, mỗi kiện 17 hộp, mỗi hộp 50 cái bánh. Lần sau xưởng đóng 4 kiện, mỗi kiện vẫn 17 hộp, nhưng mỗi hộp chỉ 25 cái. Số bánh lần sau thế nào?","en":"A bakery packs 2 crates, each with 17 boxes of 50 biscuits. Next time it packs 4 crates, still with 17 boxes each, but only 25 biscuits in a box. How does the number of biscuits change?"},
          {"vi":"Vẫn như lần trước","en":"It stays the same"},
          [{"vi":"Gấp đôi lần trước","en":"It doubles","loi":{"vi":"Số kiện gấp đôi thật. Còn số bánh trong mỗi hộp thì sao?","en":"There are twice as many crates. But what about the biscuits in each box?"}},
            {"vi":"Bằng một nửa lần trước","en":"It halves","loi":{"vi":"Mỗi hộp ít đi một nửa thật. Còn số kiện thì sao?","en":"Each box does have half as many. But what about the crates?"}},
            {"vi":"Ít hơn lần trước 25 cái","en":"It drops by 25","loi":{"vi":"25 là phần bớt của một hộp. Có bao nhiêu hộp?","en":"25 is the drop for one box. How many boxes are there?"}}],
          {"vi":"Lần trước: (2 × 50) × 17 = 100 × 17. Lần sau: (4 × 25) × 17 = 100 × 17. Cả hai lần đều là 1 700 cái.","en":"Before: (2 × 50) × 17 = 100 × 17. After: (4 × 25) × 17 = 100 × 17. Both times it is 1 700 biscuits."}),
        q("m4-sc-split-de3", "m4-smart-calc", 2,
          {"vi":"Bảng ghi bốn phép tính. Phép nào gộp được ngay thành một phép nhân, nhờ hai tích có chung một thừa số?","en":"The table shows four sums. Which one can be joined at once into a single multiplication, because its two products share a factor?"},
          {"vi":"Phép B","en":"Sum B"},
          [{"vi":"Phép A","en":"Sum A","loi":{"vi":"8 và 7, 23 và 7. Có số nào nằm trong cả hai tích không?","en":"8 and 23, then 7 and 7. Is any number in both products?"}},
            {"vi":"Phép C","en":"Sum C","loi":{"vi":"14 và 6 cộng lại tròn chục thật. Nhưng hai tích có thừa số chung không?","en":"14 and 6 do make a round ten. But do the two products share a factor?"}},
            {"vi":"Phép D","en":"Sum D","loi":{"vi":"15 và 5 cộng lại tròn chục thật. Nhưng 3 và 2 có giống nhau không?","en":"15 and 5 do make a round ten. But are 3 and 2 the same?"}}],
          {"vi":"Phép B có 6 trong cả hai tích: 6 × 17 + 6 × 3 = 6 × (17 + 3) = 6 × 20 = 120. Số tròn chục chưa đủ, phải có thừa số chung.","en":"Sum B has 6 in both products: 6 × 17 + 6 × 3 = 6 × (17 + 3) = 6 × 20 = 120. A round ten is not enough; there must be a shared factor."},
          {"loai":"bang","cot":[{"vi":"Phép","en":"Sum"},{"vi":"Tính","en":"Work out"}],"hang":[["A","8 × 23 + 7 × 7"],["B","6 × 17 + 6 × 3"],["C","9 × 14 + 4 × 6"],["D","3 × 15 + 2 × 5"]],"alt":{"vi":"Bảng bốn phép tính: A là 8 × 23 + 7 × 7; B là 6 × 17 + 6 × 3; C là 9 × 14 + 4 × 6; D là 3 × 15 + 2 × 5.","en":"Table of four sums: A is 8 × 23 + 7 × 7; B is 6 × 17 + 6 × 3; C is 9 × 14 + 4 × 6; D is 3 × 15 + 2 × 5."}}),
        q("m4-sc-split-de4", "m4-smart-calc", 0,
          {"vi":"Không tính ra từng tích, con cho biết 7 × 48 bé hơn 7 × 50 bao nhiêu.","en":"Without working out each product, how much less is 7 × 48 than 7 × 50?"},
          {"vi":"14","en":"14"},
          [{"vi":"2","en":"2","loi":{"vi":"48 kém 50 là 2. Nhưng số kém ấy được lấy mấy lần?","en":"48 is 2 less than 50. But how many times is that difference taken?"}},
            {"vi":"7","en":"7","loi":{"vi":"Từ 48 nhóm lên 50 nhóm thì thêm mấy nhóm?","en":"How many more groups are there going from 48 groups to 50?"}},
            {"vi":"9","en":"9","loi":{"vi":"Có 2 nhóm, mỗi nhóm 7. Cộng 2 với 7 hay làm phép gì?","en":"There are 2 groups of 7. Do you add 2 and 7, or do something else?"}}],
          {"vi":"7 × 50 − 7 × 48 = 7 × (50 − 48) = 7 × 2 = 14. Bớt 2 nhóm, mỗi nhóm 7, là bớt 14.","en":"7 × 50 − 7 × 48 = 7 × (50 − 48) = 7 × 2 = 14. Two fewer groups of 7 is 14 less."}),
        q("m4-sc-split-tt3", "m4-smart-calc", 3,
          {"vi":"Tiệm nhập 8 thùng trà, mỗi thùng 102 gói. Con tách 102 để nhẩm. Tiệm có bao nhiêu gói trà?","en":"A shop gets 8 boxes of tea with 102 packs in each. Split 102 to work it out in your head. How many packs are there?"},
          {"vi":"816 gói","en":"816 packs"},
          [{"vi":"802 gói","en":"802 packs","loi":{"vi":"8 thùng đều dư 2 gói ngoài 100, hay chỉ một thùng?","en":"Do all 8 boxes have 2 more than 100, or only one box?"}},
            {"vi":"960 gói","en":"960 packs","loi":{"vi":"Cách này coi 102 là 100 + 20. Chữ số 2 ở hàng nào?","en":"This treats 102 as 100 + 20. Which place is the 2 in?"}},
            {"vi":"8 016 gói","en":"8 016 packs","loi":{"vi":"8 × 100 là bao nhiêu? Con cộng lại với 16.","en":"What is 8 × 100? Add it to 16 again."}}],
          {"vi":"102 = 100 + 2 nên 8 × 102 = 8 × 100 + 8 × 2 = 800 + 16 = 816 gói. Phải nhân 8 với cả 100 lẫn 2.","en":"102 = 100 + 2, so 8 × 102 = 8 × 100 + 8 × 2 = 800 + 16 = 816 packs. Both 100 and 2 must be multiplied by 8."}),
        q("m4-sc-split-tt4", "m4-smart-calc", 1,
          {"vi":"Tiệm có 12 hộp bánh, mỗi hộp 15 cái, cả thảy 180 cái. Bán đi 3 hộp thì cách tính nào cho đúng số bánh còn lại?","en":"A shop has 12 boxes of 15 biscuits, 180 in all. After 3 boxes are sold, which gives the number of biscuits left?"},
          {"vi":"(12 − 3) × 15","en":"(12 − 3) × 15"},
          [{"vi":"12 × 15 − 3","en":"12 × 15 − 3","loi":{"vi":"Cách này bớt 3 cái bánh hay 3 hộp bánh?","en":"Does this take away 3 biscuits or 3 boxes?"}},
            {"vi":"12 × (15 − 3)","en":"12 × (15 − 3)","loi":{"vi":"Cách này bớt 3 cái ở mỗi hộp. Đề nói bán đi thứ gì?","en":"This takes 3 biscuits from every box. What was really sold?"}},
            {"vi":"(12 + 3) × 15","en":"(12 + 3) × 15","loi":{"vi":"Bán đi thì số hộp tăng lên hay giảm xuống?","en":"Does selling make the number of boxes go up or down?"}}],
          {"vi":"Còn 12 − 3 = 9 hộp, nên còn 9 × 15 = 135 cái. Cũng bằng 180 − 3 × 15 = 180 − 45.","en":"There are 12 − 3 = 9 boxes left, so 9 × 15 = 135 biscuits. That is the same as 180 − 3 × 15 = 180 − 45."})
      ]
    },
    {
      id: "toan4-bm-don-vi-dien-tich-2", title: {"vi":"Toán 4 · Đơn vị diện tích (thêm)","en":"Maths 4 · Units of area (more)"}, goal: GOAL,
      levels: [
        lv("m4-au-convert", "Đổi đơn vị diện tích", "Changing units of area"),
        lv("m4-au-tile", "Lát kín một mặt phẳng", "Covering a flat surface")
      ],
      questions: [
        q("m4-au-convert-de3", "m4-area-units", 1,
          {"vi":"Một miếng vải rộng 4 070 cm². Viết theo dm² và cm² thì được số đo nào?","en":"A piece of cloth has an area of 4 070 cm². How is that written in dm² and cm²?"},
          {"vi":"40 dm² 70 cm²","en":"40 dm² 70 cm²"},
          [{"vi":"4 dm² 70 cm²","en":"4 dm² 70 cm²","loi":{"vi":"4 dm² chỉ là 400 cm². Con đếm xem 4 000 cm² gồm mấy trăm.","en":"4 dm² is only 400 cm². How many hundreds are in 4 000 cm²?"}},
            {"vi":"40 dm² 7 cm²","en":"40 dm² 7 cm²","loi":{"vi":"Bớt đi 4 000 cm² thì còn lại bao nhiêu xăng-ti-mét vuông?","en":"After taking away 4 000 cm², how many cm² are left?"}},
            {"vi":"407 dm²","en":"407 dm²","loi":{"vi":"Cách này coi 1 dm² là 10 cm². Một ô 1 dm² chứa mấy ô 1 cm²?","en":"This treats 1 dm² as 10 cm². How many 1 cm² squares fit in 1 dm²?"}}],
          {"vi":"Cứ 100 cm² là 1 dm². 4 070 = 40 × 100 + 70, nên được 40 dm² 70 cm².","en":"Every 100 cm² makes 1 dm². 4 070 = 40 × 100 + 70, so it is 40 dm² 70 cm²."}),
        q("m4-au-convert-de4", "m4-area-units", 3,
          {"vi":"Mực làm nhoè đơn vị trong vở: 5 m² = 50 000 □. Đơn vị bị nhoè là gì?","en":"Ink has covered the unit in a notebook: 5 m² = 50 000 □. What is the hidden unit?"},
          {"vi":"cm²","en":"cm²"},
          [{"vi":"dm²","en":"dm²","loi":{"vi":"5 m² bằng mấy đề-xi-mét vuông? Có tới 50 000 không?","en":"How many dm² are in 5 m²? Is it as many as 50 000?"}},
            {"vi":"mm²","en":"mm²","loi":{"vi":"Đơn vị này nhỏ lắm: 1 m² bằng tới một triệu đơn vị ấy. 5 m² thì bằng bao nhiêu?","en":"This unit is tiny: 1 m² is a million of them. So how many are in 5 m²?"}},
            {"vi":"cm","en":"cm","loi":{"vi":"Đơn vị này đo độ dài hay đo diện tích?","en":"Does this unit measure length or area?"}}],
          {"vi":"1 m² = 100 dm² = 10 000 cm², nên 5 m² = 50 000 cm². Số tăng 10 000 lần tức là xuống hai bậc đơn vị.","en":"1 m² = 100 dm² = 10 000 cm², so 5 m² = 50 000 cm². A number 10 000 times bigger means two steps down in units."}),
        q("m4-au-convert-tt3", "m4-area-units", 0,
          {"vi":"Bảng ghi diện tích bốn mặt, trong đó một dòng ghi nhầm đơn vị. Đó là dòng nào?","en":"The table gives the area of four surfaces, but one row has the wrong unit. Which one?"},
          {"vi":"Mặt bàn học","en":"Desk top"},
          [{"vi":"Con tem","en":"Stamp","loi":{"vi":"Con tem dài chừng 3 cm, rộng chừng 2 cm. 6 cm² có hợp lí không?","en":"A stamp is about 3 cm by 2 cm. Does 6 cm² make sense?"}},
            {"vi":"Bìa sách","en":"Book cover","loi":{"vi":"Bìa sách dài và rộng đều chừng 2 dm. Con nhân thử xem.","en":"A book cover is about 2 dm each way. Try multiplying."}},
            {"vi":"Sàn lớp học","en":"Classroom floor","loi":{"vi":"Lớp học dài chừng 8 m, rộng chừng 6 m. 48 m² có hợp lí không?","en":"A classroom is about 8 m by 6 m. Does 48 m² make sense?"}}],
          {"vi":"60 mm² chưa bằng 1 cm², nhỏ hơn cả con tem. Mặt bàn học chừng 60 dm².","en":"60 mm² is less than 1 cm², smaller even than the stamp. A desk top is about 60 dm²."},
          {"loai":"bang","cot":[{"vi":"Mặt","en":"Surface"},{"vi":"Diện tích","en":"Area"}],"hang":[[{"vi":"Con tem","en":"Stamp"},"6 cm²"],[{"vi":"Bìa sách","en":"Book cover"},"4 dm²"],[{"vi":"Sàn lớp học","en":"Classroom floor"},"48 m²"],[{"vi":"Mặt bàn học","en":"Desk top"},"60 mm²"]],"alt":{"vi":"Bảng diện tích: con tem 6 cm²; bìa sách 4 dm²; sàn lớp học 48 m²; mặt bàn học 60 mm².","en":"Area table: stamp 6 cm²; book cover 4 dm²; classroom floor 48 m²; desk top 60 mm²."}}),
        q("m4-au-convert-tt4", "m4-area-units", 2,
          {"vi":"Tấm thảm A rộng 8 dm², tấm thảm B rộng 800 cm². Nếu cắt bớt 100 cm² ở tấm B thì hai tấm thế nào với nhau?","en":"Mat A is 8 dm² and Mat B is 800 cm². If 100 cm² is cut off Mat B, how do the two compare?"},
          {"vi":"Tấm A lớn hơn 1 dm²","en":"Mat A is 1 dm² bigger"},
          [{"vi":"Tấm A lớn hơn 10 dm²","en":"Mat A is 10 dm² bigger","loi":{"vi":"100 cm² đổi ra được mấy đề-xi-mét vuông?","en":"How many dm² is 100 cm²?"}},
            {"vi":"Hai tấm bằng nhau","en":"They are the same size","loi":{"vi":"Trước khi cắt thì hai tấm thế nào? Cắt xong còn vậy không?","en":"How did they compare before the cut? Is it still so after?"}},
            {"vi":"Tấm B lớn hơn 692 cm²","en":"Mat B is 692 cm² bigger","loi":{"vi":"Cách này lấy 700 trừ 8. Hai số có cùng đơn vị không?","en":"This takes 8 from 700. Do the two numbers have the same unit?"}}],
          {"vi":"8 dm² = 800 cm² nên lúc đầu hai tấm bằng nhau. Tấm B mất 100 cm², tức là 1 dm², nên tấm A lớn hơn 1 dm².","en":"8 dm² = 800 cm², so at first they are equal. Mat B loses 100 cm², which is 1 dm², so Mat A is 1 dm² bigger."}),
        q("m4-au-tile-de3", "m4-area-units", 2,
          {"vi":"Bác thợ ốp gỗ một bức tường, chừa ô cửa sổ, như trong bảng. Mỗi tấm gỗ là hình vuông cạnh 1 m. Bác cần mấy tấm?","en":"A builder covers a wall with wood but leaves the window clear, as in the table. Each panel is a square with sides of 1 m. How many panels are needed?"},
          {"vi":"13 tấm","en":"13 panels"},
          [{"vi":"15 tấm","en":"15 panels","loi":{"vi":"Đây là cả bức tường. Có ốp lên cửa sổ không?","en":"This is the whole wall. Is the window covered too?"}},
            {"vi":"17 tấm","en":"17 panels","loi":{"vi":"Ô cửa sổ nằm trong bức tường. Phải thêm vào hay bớt ra?","en":"The window is part of the wall. Should it be added or taken off?"}},
            {"vi":"10 tấm","en":"10 panels","loi":{"vi":"Cách này lấy chu vi 16 trừ chu vi 6. Phủ kín một mặt thì cần chu vi hay diện tích?","en":"This takes one perimeter, 6, from the other, 16. Does covering need perimeter or area?"}}],
          {"vi":"Tường rộng 5 × 3 = 15 m², cửa sổ rộng 2 × 1 = 2 m². Phần phải ốp là 15 − 2 = 13 m², cần 13 tấm.","en":"The wall is 5 × 3 = 15 m² and the window is 2 × 1 = 2 m². The part to cover is 15 − 2 = 13 m², so 13 panels."},
          {"loai":"bang","cot":[{"vi":"Mặt","en":"Surface"},{"vi":"Dài","en":"Long"},{"vi":"Rộng","en":"Wide"}],"hang":[[{"vi":"Tường","en":"Wall"},"5 m","3 m"],[{"vi":"Cửa sổ","en":"Window"},"2 m","1 m"]],"alt":{"vi":"Bảng: tường dài 5 m, rộng 3 m; cửa sổ dài 2 m, rộng 1 m.","en":"Table: the wall is 5 m by 3 m; the window is 2 m by 1 m."}}),
        q("m4-au-tile-de4", "m4-area-units", 0,
          {"vi":"Một nền phòng lát vừa kín 50 viên gạch vuông cạnh 2 dm. Huy tìm diện tích nền phòng như trong sơ đồ. Bài làm của Huy đúng chưa? Nếu chưa thì sai từ bước nào?","en":"A floor is covered exactly by 50 square tiles with sides of 2 dm. Huy finds the area of the floor, as shown. Is Huy’s work right? If not, which step goes wrong first?"},
          {"vi":"Đúng cả ba bước","en":"All three steps are right"},
          [{"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Một viên gạch vuông cạnh 2 dm thì diện tích là 2 + 2 hay 2 × 2? Kết quả có khác nhau không?","en":"For a square with sides of 2 dm, is the area 2 + 2 or 2 × 2? Do they differ here?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Con nhân lại diện tích một viên với 50.","en":"Multiply the area of one tile by 50 again."}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"1 m² bằng 10 dm² hay 100 dm²? Con đổi lại xem.","en":"Is 1 m² equal to 10 dm² or 100 dm²? Change it again."}}],
          {"vi":"Một viên rộng 2 × 2 = 4 dm², 50 viên rộng 200 dm². Cứ 100 dm² là 1 m², nên nền phòng rộng 2 m².","en":"One tile is 2 × 2 = 4 dm², and 50 tiles are 200 dm². Every 100 dm² is 1 m², so the floor is 2 m²."},
          {"loai":"day","o":[{"vi":"Một viên rộng 4 dm²","en":"One tile is 4 dm²"},{"vi":"50 viên rộng 200 dm²","en":"50 tiles are 200 dm²"},{"vi":"200 dm² là 2 m²","en":"200 dm² is 2 m²"}],"alt":{"vi":"Sơ đồ ba bước làm của Huy: Một viên rộng 4 dm²; tiếp theo 50 viên rộng 200 dm²; tiếp theo 200 dm² là 2 m².","en":"Three-step chain of Huy’s work: One tile is 4 dm²; then 50 tiles are 200 dm²; then 200 dm² is 2 m²."}}),
        q("m4-au-tile-tt3", "m4-area-units", 3,
          {"vi":"Hành lang dài 4 m, rộng 2 m. Lát bằng gạch vuông cạnh 4 dm thay cho gạch vuông cạnh 2 dm thì bớt được bao nhiêu viên?","en":"A corridor is 4 m long and 2 m wide. How many fewer tiles are needed with 4 dm squares than with 2 dm squares?"},
          {"vi":"150 viên","en":"150 tiles"},
          [{"vi":"100 viên","en":"100 tiles","loi":{"vi":"Cạnh gấp đôi thì một viên lớn che chỗ của mấy viên nhỏ?","en":"If the sides double, how many small tiles does one big tile cover?"}},
            {"vi":"50 viên","en":"50 tiles","loi":{"vi":"Đây là số viên lớn cần dùng. Đề hỏi bớt được mấy viên.","en":"This is how many big tiles are used. The question asks how many fewer."}},
            {"vi":"200 viên","en":"200 tiles","loi":{"vi":"Đây là số viên nhỏ. Dùng viên lớn thì cần mấy viên?","en":"This is the number of small tiles. How many big ones are needed?"}}],
          {"vi":"Hành lang rộng 8 m² = 800 dm². Gạch nhỏ 4 dm² cần 200 viên, gạch lớn 16 dm² cần 50 viên. Bớt được 200 − 50 = 150 viên.","en":"The corridor is 8 m² = 800 dm². Small tiles of 4 dm² need 200, and big ones of 16 dm² need 50. That is 200 − 50 = 150 fewer."}),
        q("m4-au-tile-tt4", "m4-area-units", 1,
          {"vi":"Tấm bảng rộng 12 dm, dài 20 dm được phủ vừa kín bằng 15 tờ giấy vuông cạnh 4 dm. Nếu bảng dài 22 dm và chỉ được cắt bỏ phần thừa, không chắp mảnh, thì cần mấy tờ?","en":"A board 12 dm wide and 20 dm long is covered exactly by 15 square sheets with sides of 4 dm. If it were 22 dm long, and you may trim sheets but not patch scraps together, how many sheets are needed?"},
          {"vi":"18 tờ","en":"18 sheets"},
          [{"vi":"16 tờ","en":"16 sheets","loi":{"vi":"Dải dài thêm chạy hết bề rộng 12 dm. Một tờ che được mấy đề-xi-mét?","en":"The extra strip runs along the whole 12 dm width. How much of it does one sheet cover?"}},
            {"vi":"17 tờ","en":"17 sheets","loi":{"vi":"Cách này chia diện tích rồi chắp các mảnh lại. Đề có cho chắp mảnh không?","en":"This divides the areas and patches scraps. Is patching allowed?"}},
            {"vi":"21 tờ","en":"21 sheets","loi":{"vi":"Dải thêm chỉ rộng 2 dm. Cần thêm một cột giấy hay hai cột?","en":"The extra strip is only 2 dm wide. Is one more column enough, or are two needed?"}}],
          {"vi":"Bề rộng 12 dm xếp được 3 tờ. Dải thêm 2 dm cần một cột mới gồm 3 tờ, mỗi tờ cắt bỏ một nửa: 15 + 3 = 18 tờ.","en":"3 sheets fit along the 12 dm width. The extra 2 dm needs one new column of 3 sheets, each trimmed in half: 15 + 3 = 18 sheets."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi16Drills };
})(typeof window === 'undefined' ? globalThis : window);

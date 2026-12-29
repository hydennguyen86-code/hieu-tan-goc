/* Bộ luyện Toán 5 cho các bài mới, phần 15: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-13.test.js.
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

  KL.toan5BaiMoi15Drills = [
    {
      id: "toan5-bm-hon-so-2", title: {"vi":"Toán 5 · Hỗn số (thêm)","en":"Maths 5 · Mixed numbers (more)"}, goal: GOAL,
      levels: [
        lv("m5-mn-convert", "Đổi hỗn số và phân số", "Changing mixed numbers and fractions"),
        lv("m5-mn-compare", "So sánh hỗn số", "Comparing mixed numbers")
      ],
      questions: [
        q("m5-mn-convert-de3", "m5-mixed-numbers", 1,
          {"vi":"Mỗi mảnh ruy băng dài 1/3 m. Bảng ghi số mảnh của bốn bạn. Ai có vừa đúng 4 và 2/3 m ruy băng?","en":"Each piece of ribbon is 1/3 m long. The table shows how many pieces four children have. Who has exactly 4 and 2/3 m of ribbon?"},
          {"vi":"Chi","en":"Chi"},
          [{"vi":"An","en":"An","loi":{"vi":"6 mảnh mới gom được mấy mét? Mỗi mét gồm mấy mảnh?","en":"How many metres do 6 pieces make? How many pieces are in one metre?"}},
            {"vi":"Bình","en":"Binh","loi":{"vi":"Con gom 11 mảnh thành từng nhóm 3 mảnh xem được mấy mét.","en":"Put the 11 pieces into groups of 3. How many metres is that?"}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"Con gom 16 mảnh thành từng nhóm 3 mảnh. Đã quá 4 và 2/3 m chưa?","en":"Put the 16 pieces into groups of 3. Is it past 4 and 2/3 m?"}}],
          {"vi":"4 m gồm 4 × 3 = 12 mảnh, thêm 2 mảnh nữa là 14 mảnh. Vậy 4 và 2/3 = 14/3, đúng số mảnh của Chi.","en":"4 m is 4 × 3 = 12 pieces, and 2 more make 14. So 4 and 2/3 = 14/3, which is what Chi has."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Số mảnh","en":"Pieces"}],"hang":[["An","6"],[{"vi":"Bình","en":"Binh"},"11"],["Chi","14"],[{"vi":"Dũng","en":"Dung"},"16"]],"alt":{"vi":"Bảng số mảnh ruy băng: An 6, Bình 11, Chi 14, Dũng 16.","en":"Table of ribbon pieces: An 6, Binh 11, Chi 14, Dung 16."}}),
        q("m5-mn-convert-de4", "m5-mixed-numbers", 3,
          {"vi":"Mực đổ làm nhoè mẫu số trong vở: 23/□ = 3 và 5/□. Hai ô vuông là cùng một số. Số bị nhoè là số nào?","en":"Ink has covered the denominator in a notebook: 23/□ = 3 and 5/□. Both boxes hide the same number. What is it?"},
          {"vi":"6","en":"6"},
          [{"vi":"4","en":"4","loi":{"vi":"23/4 bằng 5 và 3/4. Con xem số nào đứng ở phần nguyên.","en":"23/4 is 5 and 3/4. Look at which number is the whole part."}},
            {"vi":"9","en":"9","loi":{"vi":"Gom 23 miếng thành từng nhóm 9 thì được mấy nhóm?","en":"Put 23 pieces into groups of 9. How many groups do you get?"}},
            {"vi":"8","en":"8","loi":{"vi":"Con lấy 3 nhân với 8 rồi cộng 5 xem có được 23 không.","en":"Take 3 times 8 and add 5. Do you get 23?"}}],
          {"vi":"Bớt 5 miếng lẻ thì còn 23 − 5 = 18 miếng, vừa đủ 3 cái nguyên. Mỗi cái có 18 : 3 = 6 miếng.","en":"Take away the 5 loose pieces and 23 − 5 = 18 are left, which make exactly 3 wholes. Each whole has 18 ÷ 3 = 6 pieces."}),
        q("m5-mn-convert-tt3", "m5-mixed-numbers", 0,
          {"vi":"Chuyến xe khách từ Cần Thơ đi Tiền Giang chạy hết 2 và 1/4 giờ. Đó là bao nhiêu phút?","en":"A coach from Can Tho to Tien Giang takes 2 and 1/4 hours. How many minutes is that?"},
          {"vi":"135 phút","en":"135 minutes"},
          [{"vi":"124 phút","en":"124 minutes","loi":{"vi":"1/4 giờ có phải là 4 phút không? Con chia 60 phút thành 4 phần.","en":"Is 1/4 of an hour 4 minutes? Split 60 minutes into 4 parts."}},
            {"vi":"145 phút","en":"145 minutes","loi":{"vi":"1/4 giờ có phải 25 phút không? Một giờ có bao nhiêu phút?","en":"Is 1/4 of an hour 25 minutes? How many minutes are in an hour?"}},
            {"vi":"225 phút","en":"225 minutes","loi":{"vi":"Cách này coi một giờ có 100 phút. Con đổi lại xem.","en":"This treats an hour as 100 minutes. Try changing it again."}}],
          {"vi":"2 giờ là 2 × 60 = 120 phút. 1/4 giờ là 60 : 4 = 15 phút. Tất cả là 120 + 15 = 135 phút.","en":"2 hours is 2 × 60 = 120 minutes. 1/4 of an hour is 60 ÷ 4 = 15 minutes. In all, 120 + 15 = 135 minutes."}),
        q("m5-mn-convert-tt4", "m5-mixed-numbers", 2,
          {"vi":"Cô Tư cắt được 11 mảnh vải, mỗi mảnh dài 1/4 m, cả thảy 2 và 3/4 m. Nếu vẫn 11 mảnh nhưng mỗi mảnh chỉ dài 1/5 m thì cả thảy dài bao nhiêu?","en":"Ms Tu cuts 11 pieces of cloth, each 1/4 m long, 2 and 3/4 m in all. If there are still 11 pieces but each is only 1/5 m long, how long are they in all?"},
          {"vi":"2 và 1/5 m","en":"2 and 1/5 m"},
          [{"vi":"2 và 3/5 m","en":"2 and 3/5 m","loi":{"vi":"Bây giờ mỗi mét gồm mấy mảnh? Gom 11 mảnh thì dư mấy mảnh?","en":"How many pieces make a metre now? After grouping 11, how many are left over?"}},
            {"vi":"1 và 6/5 m","en":"1 and 6/5 m","loi":{"vi":"Phần phân số của hỗn số phải bé hơn 1. 6 mảnh lẻ có gom thêm được không?","en":"The fraction part must be less than 1. Can you group any more of the 6 loose pieces?"}},
            {"vi":"3 và 1/5 m","en":"3 and 1/5 m","loi":{"vi":"Con đổi ngược lại xem 3 và 1/5 m gồm mấy mảnh 1/5 m.","en":"Work backwards. How many 1/5 m pieces are in 3 and 1/5 m?"}}],
          {"vi":"11 mảnh dài 1/5 m là 11/5 m. Cứ 5 mảnh được 1 m, nên 11 mảnh được 2 m và dư 1 mảnh: 2 và 1/5 m.","en":"11 pieces of 1/5 m make 11/5 m. Every 5 pieces make 1 m, so 11 make 2 m with 1 piece left: 2 and 1/5 m."}),
        q("m5-mn-compare-de3", "m5-mixed-numbers", 2,
          {"vi":"Bảng ghi bốn hỗn số. Số nào gần 3 nhất?","en":"The table shows four mixed numbers. Which one is closest to 3?"},
          {"vi":"Số C","en":"Number C"},
          [{"vi":"Số A","en":"Number A","loi":{"vi":"Số này còn thiếu 1/4 mới tới 3. Có số nào thiếu ít hơn không?","en":"This is 1/4 short of 3. Is any other number less far away?"}},
            {"vi":"Số B","en":"Number B","loi":{"vi":"Số này hơn 3 là 1/5. Con so 1/5 với phần thiếu của các số bé hơn 3.","en":"This is 1/5 more than 3. Compare 1/5 with how far below 3 the others are."}},
            {"vi":"Số D","en":"Number D","loi":{"vi":"Số này hơn 3 là 1/3. 1/3 lớn hay bé so với 1/5?","en":"This is 1/3 more than 3. Is 1/3 bigger or smaller than 1/5?"}}],
          {"vi":"Khoảng cách tới 3: A là 1/4, B là 1/5, C là 1/8, D là 1/3. Cùng tử số 1 thì mẫu số càng lớn phân số càng bé, nên 1/8 bé nhất.","en":"The distances from 3 are 1/4 for A, 1/5 for B, 1/8 for C and 1/3 for D. When the top number is 1, a bigger bottom number makes a smaller fraction, so 1/8 is the least."},
          {"loai":"bang","cot":[{"vi":"Số","en":"Number"},{"vi":"Hỗn số","en":"Mixed number"}],"hang":[["A",{"vi":"2 và 3/4","en":"2 and 3/4"}],["B",{"vi":"3 và 1/5","en":"3 and 1/5"}],["C",{"vi":"2 và 7/8","en":"2 and 7/8"}],["D",{"vi":"3 và 1/3","en":"3 and 1/3"}]],"alt":{"vi":"Bảng bốn hỗn số: A là 2 và 3/4; B là 3 và 1/5; C là 2 và 7/8; D là 3 và 1/3.","en":"Table of four mixed numbers: A is 2 and 3/4; B is 3 and 1/5; C is 2 and 7/8; D is 3 and 1/3."}}),
        q("m5-mn-compare-de4", "m5-mixed-numbers", 0,
          {"vi":"Linh so sánh 2 và 3/4 với 13/5 như trong sơ đồ. Bài làm của Linh đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Linh compares 2 and 3/4 with 13/5, as shown. Is Linh’s work right? If not, which step goes wrong first?"},
          {"vi":"Đúng cả ba bước","en":"All three steps are right"},
          [{"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Con gom 13 phần năm thành từng nhóm 5 phần xem được mấy, dư mấy.","en":"Put 13 fifths into groups of 5. How many groups are there, and how many are left?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Con nhìn phần nguyên của hai số sau khi đã đổi 13/5.","en":"Look at the whole parts of the two numbers once 13/5 is changed."}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Chia một cái bánh thành 4 miếng hay 5 miếng thì mỗi miếng to hơn?","en":"Is a piece bigger when a cake is cut into 4 or into 5?"}}],
          {"vi":"13/5 = 2 và 3/5. Phần nguyên đều là 2 nên so phần lẻ: miếng phần tư to hơn miếng phần năm, 3/4 lớn hơn 3/5. Vậy 2 và 3/4 lớn hơn 13/5.","en":"13/5 = 2 and 3/5. The whole parts are both 2, so compare the rest: a quarter is bigger than a fifth, so 3/4 is more than 3/5. That makes 2 and 3/4 greater than 13/5."},
          {"loai":"day","o":[{"vi":"13/5 là 2 và 3/5","en":"13/5 is 2 and 3/5"},{"vi":"Phần nguyên bằng nhau","en":"The whole parts are equal"},{"vi":"3/4 lớn hơn 3/5","en":"3/4 is more than 3/5"}],"alt":{"vi":"Sơ đồ ba bước làm của Linh: 13/5 là 2 và 3/5; tiếp theo Phần nguyên bằng nhau; tiếp theo 3/4 lớn hơn 3/5.","en":"Three-step chain of Linh’s work: 13/5 is 2 and 3/5; then The whole parts are equal; then 3/4 is more than 3/5."}}),
        q("m5-mn-compare-tt3", "m5-mixed-numbers", 3,
          {"vi":"Góc phòng còn trống 1 và 3/4 m. Bảng ghi bề ngang của bốn chiếc tủ. Tủ nào đặt lọt vào góc ấy?","en":"A corner has 1 and 3/4 m of free space. The table shows how wide four cupboards are. Which one fits?"},
          {"vi":"Tủ B","en":"Cupboard B"},
          [{"vi":"Tủ A","en":"Cupboard A","loi":{"vi":"9/5 là 1 và 4/5. Con so 4/5 với 3/4: mỗi số thiếu bao nhiêu mới tới 1?","en":"9/5 is 1 and 4/5. Compare 4/5 with 3/4. How far is each from 1?"}},
            {"vi":"Tủ C","en":"Cupboard C","loi":{"vi":"Con nhìn phần nguyên của số này trước.","en":"Look at the whole part of this number first."}},
            {"vi":"Tủ D","en":"Cupboard D","loi":{"vi":"11/6 là 1 và 5/6. Con so 5/6 với 3/4 xem.","en":"11/6 is 1 and 5/6. Now compare 5/6 with 3/4."}}],
          {"vi":"5/3 = 1 và 2/3. Số 2/3 thiếu 1/3 mới tới 1, còn 3/4 chỉ thiếu 1/4, nên 2/3 bé hơn 3/4 và tủ B đặt lọt. Ba tủ kia đều rộng hơn 1 và 3/4 m.","en":"5/3 = 1 and 2/3. 2/3 is 1/3 short of 1 and 3/4 is only 1/4 short, so 2/3 is less than 3/4 and Cupboard B fits. The other three are all wider than 1 and 3/4 m."},
          {"loai":"bang","cot":[{"vi":"Tủ","en":"Cupboard"},{"vi":"Bề ngang","en":"Width"}],"hang":[["A","9/5 m"],["B","5/3 m"],["C",{"vi":"2 và 1/4 m","en":"2 and 1/4 m"}],["D","11/6 m"]],"alt":{"vi":"Bảng bề ngang: tủ A 9/5 m; tủ B 5/3 m; tủ C 2 và 1/4 m; tủ D 11/6 m.","en":"Width table: Cupboard A 9/5 m; B 5/3 m; C 2 and 1/4 m; D 11/6 m."}}),
        q("m5-mn-compare-tt4", "m5-mixed-numbers", 1,
          {"vi":"Bảng ghi lượng nước trong hai bình. Lúc đầu bình A nhiều hơn. Nếu rót thêm 1/4 lít vào bình B thì sao?","en":"The table shows the water in two jugs. At first Jug A has more. What if 1/4 litre is poured into Jug B?"},
          {"vi":"Bình B nhiều hơn 1/6 lít","en":"Jug B has 1/6 litre more"},
          [{"vi":"Bình A vẫn nhiều hơn","en":"Jug A still has more","loi":{"vi":"3/4 lít thêm 1/4 lít thì được bao nhiêu? Bình B bây giờ có mấy lít?","en":"What do 3/4 litre and 1/4 litre make? How much is in Jug B now?"}},
            {"vi":"Hai bình bằng nhau","en":"Both have the same","loi":{"vi":"Bình B đầy tới mấy lít? Bình A còn thiếu bao nhiêu mới tới đó?","en":"How many litres are in Jug B? How far short of that is Jug A?"}},
            {"vi":"Bình B nhiều hơn 1/4 lít","en":"Jug B has 1/4 litre more","loi":{"vi":"1/4 lít là phần rót thêm. Lúc đầu bình B có ít hơn bình A không?","en":"1/4 litre is what was poured in. Did Jug B start with less than Jug A?"}}],
          {"vi":"1 và 3/4 lít thêm 1/4 lít là vừa 2 lít. Bình A có 1 và 5/6 lít, còn thiếu 1/6 lít mới tới 2 lít, nên bình B nhiều hơn 1/6 lít.","en":"1 and 3/4 litres plus 1/4 litre is exactly 2 litres. Jug A has 1 and 5/6 litres, which is 1/6 litre short of 2, so Jug B has 1/6 litre more."},
          {"loai":"bang","cot":[{"vi":"Bình","en":"Jug"},{"vi":"Lượng nước","en":"Water"}],"hang":[["A",{"vi":"1 và 5/6 lít","en":"1 and 5/6 litres"}],["B",{"vi":"1 và 3/4 lít","en":"1 and 3/4 litres"}]],"alt":{"vi":"Bảng: bình A có 1 và 5/6 lít; bình B có 1 và 3/4 lít.","en":"Table: Jug A has 1 and 5/6 litres; Jug B has 1 and 3/4 litres."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi15Drills };
})(typeof window === 'undefined' ? globalThis : window);

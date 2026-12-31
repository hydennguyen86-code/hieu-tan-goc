/* Bộ luyện Khoa học 5 cho các bài mới, phần 13: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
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
    'cot': function (h) {
      var n = h.cot.length, top = Math.ceil(Math.max.apply(null, h.cot.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, most = 1, fit = Math.floor((w - 6) / 11);
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      h.cot.forEach(function (c, i) {
        s += box(x0 + (i + 0.5) * w - 20, y0 - c.so / h.vach * g, 40, c.so / h.vach * g, '#7dd3fc', '#0369a1', 0, ' data-part="bar"') + label(x0 + (i + 0.5) * w, y0 + 26, c.nhan, fit);
        most = Math.max(most, rows(c.nhan, fit));
      });
      return [y0 + 16 + most * 23, s];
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

  KL.khoahoc5BaiMoi10Drills = [
    {
      id: "khoahoc5-bm-cay-con-2", title: {"vi":"Khoa học 5 · Cây con mọc từ đâu (thêm)","en":"Science 5 · Where new plants come from (more)"}, goal: GOAL,
      levels: [
        lv("s5-np-seed", "Từ hạt", "From seeds"),
        lv("s5-np-parts", "Từ thân, củ, lá", "From stems, tubers and leaves")
      ],
      questions: [
        q("s5-np-seed-de3", "s5-new-plants", 1,
          {"vi":"Bảng ghi bốn đĩa hạt bí. Đĩa nào chỉ cần tưới cho vừa ẩm, không phải đổi gì khác, là hạt dễ nảy mầm?","en":"The table shows four dishes of pumpkin seeds. Which dish only needs a little water, and no other change, for its seeds to sprout?"},
          {"vi":"Đĩa 1","en":"Dish 1"},
          [{"vi":"Đĩa 2","en":"Dish 2","loi":{"vi":"Tưới xong thì đĩa này đã đủ ấm chưa?","en":"After watering, is this dish warm enough?"}},
            {"vi":"Đĩa 3","en":"Dish 3","loi":{"vi":"Hạt đã rang chín thì phôi bên trong còn sống không?","en":"If a seed has been roasted, is the embryo inside still alive?"}},
            {"vi":"Đĩa 4","en":"Dish 4","loi":{"vi":"Đĩa này đang ngập nước. Tưới thêm thì hạt có đủ không khí không?","en":"This dish is already under water. With more water, will the seeds get enough air?"}}],
          {"vi":"Hạt cần nước, không khí và độ ấm, và phôi phải còn sống. Đĩa 1 chỉ thiếu nước. Đĩa 2 quá lạnh, đĩa 3 phôi đã chết, đĩa 4 thiếu không khí.","en":"Seeds need water, air and warmth, and a living embryo. Dish 1 lacks only water. Dish 2 is too cold, the embryos in Dish 3 are dead, and Dish 4 lacks air."},
          {"loai":"bang","cot":[{"vi":"Đĩa","en":"Dish"},{"vi":"Hạt","en":"Seeds"},{"vi":"Nước","en":"Water"},{"vi":"Độ ấm","en":"Warmth"}],"hang":[[{"vi":"Đĩa 1","en":"Dish 1"},{"vi":"Sống","en":"Raw"},{"vi":"Khô","en":"Dry"},"26 °C"],[{"vi":"Đĩa 2","en":"Dish 2"},{"vi":"Sống","en":"Raw"},{"vi":"Khô","en":"Dry"},"4 °C"],[{"vi":"Đĩa 3","en":"Dish 3"},{"vi":"Đã rang","en":"Roasted"},{"vi":"Khô","en":"Dry"},"26 °C"],[{"vi":"Đĩa 4","en":"Dish 4"},{"vi":"Sống","en":"Raw"},{"vi":"Ngập","en":"Flooded"},"26 °C"]],"alt":{"vi":"Bảng: đĩa 1 hạt sống, khô, 26 °C; đĩa 2 hạt sống, khô, 4 °C; đĩa 3 hạt đã rang, khô, 26 °C; đĩa 4 hạt sống, ngập nước, 26 °C.","en":"Table: Dish 1 raw seeds, dry, 26 °C; Dish 2 raw, dry, 4 °C; Dish 3 roasted, dry, 26 °C; Dish 4 raw, flooded, 26 °C."}}),
        q("s5-np-seed-de4", "s5-new-plants", 3,
          {"vi":"Cây đậu con càng lớn thì hai lá mầm càng teo lại rồi rụng. Linh giải thích như trong sơ đồ. Suy luận của Linh đúng chưa? Nếu chưa thì sai từ bước nào?","en":"As a young bean plant grows, its two seed leaves shrink and drop off. Linh explains why, as shown. Is Linh’s thinking right? If not, which step goes wrong first?"},
          {"vi":"Đúng cả ba bước","en":"All three steps are right"},
          [{"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Lúc mới nhú khỏi hạt, cây đậu có tự làm ra đủ thức ăn được chưa?","en":"When it has just come out of the seed, can the plant make enough food for itself?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Hai lá mầm dày và mập. Bên trong chứa gì?","en":"The two seed leaves are thick. What do they hold?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Khi thứ chứa bên trong được dùng dần thì hai lá mầm phồng lên hay xẹp đi?","en":"As what is inside gets used up, do the seed leaves swell or shrink?"}}],
          {"vi":"Cây con dùng chất dự trữ trong hai lá mầm để lớn. Khi có lá thật làm ra thức ăn thì chất dự trữ cũng gần hết, lá mầm teo đi rồi rụng.","en":"The young plant grows on the food stored in the seed leaves. By the time true leaves make food, the store is nearly gone, so the seed leaves shrink and drop."},
          {"loai":"day","o":[{"vi":"Cây con chưa có lá thật","en":"No true leaves yet"},{"vi":"Cây dùng chất dự trữ","en":"It uses the stored food"},{"vi":"Hết dự trữ, lá mầm teo","en":"Store gone, seed leaves shrink"}],"alt":{"vi":"Sơ đồ ba bước làm của Linh: Cây con chưa có lá thật; tiếp theo Cây dùng chất dự trữ; tiếp theo Hết dự trữ, lá mầm teo.","en":"Three-step chain of Linh’s work: No true leaves yet; then It uses the stored food; then Store gone, seed leaves shrink."}}),
        q("s5-np-seed-tt3", "s5-new-plants", 0,
          {"vi":"Bảng ghi kết quả một lần gieo thử hạt đậu nành ở dòng đầu. Nếu hạt mọc đều như lần thử thì muốn có 60 cây, bác nông dân nên gieo bao nhiêu hạt?","en":"A farmer tests some soya beans, and the first row of the table shows the result. If they sprout just as well next time, how many seeds should be sown to get 60 plants?"},
          {"vi":"80 hạt","en":"80 seeds"},
          [{"vi":"60 hạt","en":"60 seeds","loi":{"vi":"Lần thử gieo 20 hạt có mọc đủ 20 cây không?","en":"In the test, did 20 seeds give 20 plants?"}},
            {"vi":"65 hạt","en":"65 seeds","loi":{"vi":"Cứ 20 hạt thì 5 hạt không mọc. Gieo nhiều hơn thì có phải chỉ 5 hạt không mọc không?","en":"In every 20 seeds, 5 do not sprout. If more are sown, will only 5 fail?"}},
            {"vi":"45 hạt","en":"45 seeds","loi":{"vi":"Gieo ít hơn 60 hạt thì có được 60 cây không?","en":"Can fewer than 60 seeds give 60 plants?"}}],
          {"vi":"60 cây gấp 15 cây là 60 : 15 = 4 lần, nên số hạt cũng gấp 4 lần: 20 × 4 = 80 hạt.","en":"60 plants is 60 ÷ 15 = 4 times 15 plants, so 4 times as many seeds are needed: 20 × 4 = 80."},
          {"loai":"bang","cot":[{"vi":"Số hạt gieo","en":"Seeds sown"},{"vi":"Số cây mọc","en":"Plants"}],"hang":[["20","15"],["?","60"]],"alt":{"vi":"Bảng: gieo 20 hạt mọc 15 cây; gieo bao nhiêu hạt thì mọc 60 cây.","en":"Table: 20 seeds sown gave 15 plants; how many seeds for 60 plants."}}),
        q("s5-np-seed-tt4", "s5-new-plants", 2,
          {"vi":"Hạt cải nhỏ xíu gieo sâu chừng 1 cm thì mọc tốt. Nếu vùi hạt sâu tới 15 cm, đất vẫn ấm, ẩm và tơi, thì cây con dễ gặp chuyện gì?","en":"Tiny mustard seeds grow well when sown about 1 cm deep. If they are buried 15 cm deep, in soil that is still warm, damp and loose, what is likely to happen?"},
          {"vi":"Hết chất dự trữ trước khi lên tới mặt đất","en":"They run out of stored food before reaching the top"},
          [{"vi":"Mọc nhanh hơn, vì dưới sâu nhiều nước","en":"They grow faster, as deep soil has more water","loi":{"vi":"Đất ở 1 cm cũng đủ ẩm rồi. Dưới sâu thì mầm phải đi bao xa mới có ánh sáng?","en":"The soil at 1 cm is damp enough. From deep down, how far must the shoot go to reach light?"}},
            {"vi":"Không nảy mầm, vì hạt nào cũng cần nắng","en":"They do not sprout, as all seeds need sun","loi":{"vi":"Ở sâu 1 cm hạt cũng bị đất che kín. Vì sao vẫn mọc?","en":"At 1 cm deep the seeds are also covered by soil. Why do they still grow?"}},
            {"vi":"Lên đều như cũ, vì đất vẫn ấm và ẩm","en":"They come up as before, as it is warm and damp","loi":{"vi":"Hạt có thể nảy mầm. Nhưng hạt nhỏ xíu có đủ thức ăn cho quãng đường 15 cm không?","en":"They may sprout. But does a tiny seed hold enough food for a 15 cm trip?"}}],
          {"vi":"Khi còn dưới đất, mầm sống nhờ chất dự trữ trong hạt. Hạt cải rất nhỏ, dự trữ ít, nên gieo sâu thì mầm kiệt sức trước khi gặp ánh sáng.","en":"Under the soil, a shoot lives on the food stored in the seed. A mustard seed is tiny and stores little, so from deep down the shoot runs out before it meets the light."}),
        q("s5-np-parts-de3", "s5-new-plants", 2,
          {"vi":"Biểu đồ minh hoạ số ngày để có cây con theo hai cách. Bác Sáu cần cây con sau 20 ngày, giống hệt cây mẹ quả ngọt. Bác nên chọn cách nào?","en":"The chart gives an example of the days needed to get young plants in two ways. Mr Sau needs young plants in 20 days, just like the sweet-fruited parent. Which way should be chosen?"},
          {"vi":"Giâm cành, vì kịp ngày và giữ đúng giống","en":"Cuttings: in time, and same as the parent"},
          [{"vi":"Gieo hạt, vì kịp ngày và giữ đúng giống","en":"Seeds: in time, and same as the parent","loi":{"vi":"Con đọc cột gieo hạt xem mất bao nhiêu ngày.","en":"Read the bar for seeds. How many days does it take?"}},
            {"vi":"Gieo hạt, vì cây từ hạt luôn y hệt cây mẹ","en":"Seeds: they are always just like the parent","loi":{"vi":"Cây mọc từ hạt có thể khác cây mẹ. Cách nào lấy thẳng một phần của cây mẹ?","en":"A plant from seed may differ from the parent. Which way uses a piece of the parent itself?"}},
            {"vi":"Giâm cành, dù cây con sẽ khác cây mẹ","en":"Cuttings, though they will differ from the parent","loi":{"vi":"Cây con mọc ra từ chính cành của cây mẹ. Vậy nó giống hay khác?","en":"The young plant grows from the parent’s own branch. So is it the same or different?"}}],
          {"vi":"Giâm cành mất 15 ngày, kịp trong 20 ngày; gieo hạt mất 35 ngày. Cây mọc từ cành của cây mẹ thì giữ được giống quả ngọt.","en":"Cuttings take 15 days, which fits into 20; seeds take 35. A plant grown from the parent’s branch keeps the sweet fruit."},
          {"loai":"cot","donVi":{"vi":"ngày","en":"days"},"vach":5,"cot":[{"so":35,"nhan":{"vi":"Gieo hạt","en":"Seeds"}},{"so":15,"nhan":{"vi":"Giâm cành","en":"Cuttings"}}],"alt":{"vi":"Biểu đồ cột số ngày có cây con: gieo hạt 35 ngày, giâm cành 15 ngày.","en":"Bar chart of days to get young plants: seeds 35 days, cuttings 15 days."}}),
        q("s5-np-parts-de4", "s5-new-plants", 0,
          {"vi":"Bảng ghi bốn đoạn thân sắn người lớn đã cắt để trồng. Đoạn nào dễ mọc thành cây con nhất?","en":"The table shows four pieces of cassava stem that an adult has cut for planting. Which piece is most likely to grow into a new plant?"},
          {"vi":"Đoạn D","en":"Piece D"},
          [{"vi":"Đoạn A","en":"Piece A","loi":{"vi":"Đoạn này nhiều mắt nhất. Nhưng đất quanh nó thế nào?","en":"This one has the most buds. But what is the soil around it like?"}},
            {"vi":"Đoạn B","en":"Piece B","loi":{"vi":"Chồi mọc ra từ chỗ nào trên thân? Đoạn này có chỗ ấy không?","en":"Where on a stem do shoots come from? Does this piece have any?"}},
            {"vi":"Đoạn C","en":"Piece C","loi":{"vi":"Đoạn này có mắt và đất ẩm. Còn thân của nó còn sống không?","en":"This one has buds and damp soil. But is the stem still alive?"}}],
          {"vi":"Muốn mọc cây con, đoạn thân phải còn tươi, có mắt chồi và được trồng vào đất ẩm. Chỉ đoạn D có đủ cả ba.","en":"To grow, a piece must be fresh, have buds and be planted in damp soil. Only Piece D has all three."},
          {"loai":"bang","cot":[{"vi":"Đoạn","en":"Piece"},{"vi":"Mắt chồi","en":"Buds"},{"vi":"Thân","en":"Stem"},{"vi":"Đất","en":"Soil"}],"hang":[["A","5",{"vi":"Tươi","en":"Fresh"},{"vi":"Khô","en":"Dry"}],["B","0",{"vi":"Tươi","en":"Fresh"},{"vi":"Ẩm","en":"Damp"}],["C","4",{"vi":"Khô héo","en":"Dead"},{"vi":"Ẩm","en":"Damp"}],["D","3",{"vi":"Tươi","en":"Fresh"},{"vi":"Ẩm","en":"Damp"}]],"alt":{"vi":"Bảng bốn đoạn thân sắn: A có 5 mắt, tươi, đất khô; B không có mắt, tươi, đất ẩm; C có 4 mắt, khô héo, đất ẩm; D có 3 mắt, tươi, đất ẩm.","en":"Table of four cassava pieces: A, 5 buds, fresh, dry soil; B, no buds, fresh, damp soil; C, 4 buds, dead, damp soil; D, 3 buds, fresh, damp soil."}}),
        q("s5-np-parts-tt3", "s5-new-plants", 3,
          {"vi":"Con giúp bà gieo hạt giống mua ở cửa hàng. Hạt có màu hồng đậm, trên gói ghi “hạt đã tẩm thuốc”. Con nên làm gì?","en":"You are helping Grandma sow seeds from a shop. The seeds are bright pink, and the packet says “treated seeds”. What should you do?"},
          {"vi":"Để bà cầm hạt, con giúp việc khác","en":"Let Grandma handle the seeds and help in another way"},
          [{"vi":"Rửa hạt cho hết màu rồi cầm gieo","en":"Wash off the colour, then sow them by hand","loi":{"vi":"Rửa thì tay và chậu nước dính thứ gì?","en":"When you wash them, what gets on your hands and into the water?"}},
            {"vi":"Cầm gieo thật nhanh rồi lau tay vào áo","en":"Sow them quickly, then wipe your hands on your shirt","loi":{"vi":"Lau vào áo thì thuốc đi đâu?","en":"If you wipe your hands on your shirt, where does the chemical go?"}},
            {"vi":"Đem hạt còn thừa cho gà ăn","en":"Give the leftover seeds to the chickens","loi":{"vi":"Hạt có tẩm thuốc. Gà ăn vào thì sao?","en":"The seeds have chemicals on them. What if the chickens eat them?"}}],
          {"vi":"Thuốc tẩm giúp hạt khỏi mốc, mọt nhưng có thể gây hại cho người và con vật. Người lớn cầm hạt, còn con có thể tưới nước. Xong việc thì rửa tay bằng xà phòng.","en":"The chemical keeps mould and insects off the seeds but can harm people and animals. An adult handles the seeds, and you can water. Afterwards, wash your hands with soap."}),
        q("s5-np-parts-tt4", "s5-new-plants", 1,
          {"vi":"Đặt lá bỏng lên đất ẩm, mép lá mọc ra nhiều cây con. Nếu đặt một chiếc lá xoài tươi lên cùng khay đất ấy thì chuyện gì dễ xảy ra?","en":"When a leaf of the air plant is laid on damp soil, many little plants grow from its edge. If a fresh mango leaf is laid on the same soil, what is likely to happen?"},
          {"vi":"Lá héo dần, không mọc cây con","en":"The leaf withers and no plants grow"},
          [{"vi":"Mép lá mọc ra nhiều cây xoài con","en":"Many little mango trees grow from its edge","loi":{"vi":"Lá của cây nào cũng mọc được cây con như lá bỏng không?","en":"Can the leaves of every plant do what this leaf does?"}},
            {"vi":"Lá mọc rễ rồi thành hạt xoài","en":"The leaf grows roots and turns into a mango seed","loi":{"vi":"Hạt xoài hình thành từ bộ phận nào của cây?","en":"Which part of the plant do mango seeds form from?"}},
            {"vi":"Lá mọc cây con, chỉ chậm hơn lá bỏng","en":"Little plants grow, just more slowly","loi":{"vi":"Người ta trồng xoài bằng hạt hoặc cành. Con có thấy ai trồng xoài bằng lá chưa?","en":"People grow mangoes from seeds or branches. Have you ever seen one grown from a leaf?"}}],
          {"vi":"Mỗi loài cây mọc cây con từ những bộ phận khác nhau. Lá bỏng làm được, còn lá xoài rời cây thì héo dần.","en":"Different plants grow new ones from different parts. The air plant can do it from a leaf, but a mango leaf off the tree just withers."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5BaiMoi10Drills };
})(typeof window === 'undefined' ? globalThis : window);

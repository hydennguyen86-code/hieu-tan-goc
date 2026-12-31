/* Bộ luyện Toán 4 cho các bài mới, phần 15: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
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

  KL.toan4BaiMoi15Drills = [
    {
      id: "toan4-bm-rut-ve-don-vi-2", title: {"vi":"Toán 4 · Tìm một phần trước (thêm)","en":"Maths 4 · Find one part first (more)"}, goal: GOAL,
      levels: [
        lv("m4-ur-solve", "Tìm một phần rồi tính", "Find one part, then solve"),
        lv("m4-ur-reason", "Khi nào dùng được cách này", "When this way works")
      ],
      questions: [
        q("m4-ur-solve-de3", "m4-unit-rate", 1,
          {"vi":"Bác thợ cân hai lần như trong bảng. Các túi đinh nặng như nhau. Riêng 7 túi đinh, không tính hộp, nặng bao nhiêu?","en":"A worker weighs twice, as in the table. All the bags of nails have the same mass. What do 7 bags weigh without the tin?"},
          {"vi":"2 100 g","en":"2 100 g"},
          [{"vi":"2 450 g","en":"2 450 g","loi":{"vi":"1 400 g gồm những thứ gì? Con tách riêng phần hộp trước khi chia.","en":"What is included in 1 400 g? Take away the tin before you divide."}},
            {"vi":"300 g","en":"300 g","loi":{"vi":"Đây là cân nặng của mấy túi?","en":"How many bags is this the mass of?"}},
            {"vi":"2 300 g","en":"2 300 g","loi":{"vi":"Con đọc lại câu hỏi: có tính cả hộp không?","en":"Read the question again. Does it include the tin?"}}],
          {"vi":"4 túi nặng 1 400 − 200 = 1 200 g, nên một túi nặng 1 200 : 4 = 300 g. 7 túi nặng 300 × 7 = 2 100 g.","en":"4 bags weigh 1 400 − 200 = 1 200 g, so one bag weighs 1 200 ÷ 4 = 300 g. 7 bags weigh 300 × 7 = 2 100 g."},
          {"loai":"bang","cot":[{"vi":"Đặt lên cân","en":"On the scales"},{"vi":"Cân nặng","en":"Mass"}],"hang":[[{"vi":"Hộp rỗng","en":"Empty tin"},"200 g"],[{"vi":"Hộp và 4 túi","en":"Tin and 4 bags"},"1 400 g"]],"alt":{"vi":"Bảng: hộp rỗng nặng 200 g; hộp và 4 túi đinh nặng 1 400 g.","en":"Table: the empty tin weighs 200 g; the tin and 4 bags weigh 1 400 g."}}),
        q("m4-ur-solve-de4", "m4-unit-rate", 3,
          {"vi":"Vòi nước chảy đều, 4 phút được 24 lít. Tuấn tìm xem chảy 54 lít mất mấy phút như trong sơ đồ. Bài làm của Tuấn đúng chưa? Nếu chưa thì sai từ bước nào?","en":"A tap runs steadily and gives 24 litres in 4 minutes. Tuan finds how many minutes 54 litres takes, as shown. Is Tuan’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 1","en":"It goes wrong at step 1"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"54 lít chỉ hơn gấp đôi 24 lít một chút. Kết quả của Tuấn có hợp lí không?","en":"54 litres is only a little more than twice 24 litres. Does Tuan’s answer make sense?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Nếu ô thứ nhất đúng thì nhân như ô thứ hai có hợp lí không? Con soát lại từ đầu.","en":"If the first box were right, would the second box make sense? Check from the start."}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"54 × 6 đúng là 324. Chỗ nhầm có trước đó không?","en":"54 × 6 really is 324. Is there a mistake before that?"}}],
          {"vi":"24 : 4 = 6 là số lít chảy trong một phút, không phải số phút cho một lít. Vậy 54 lít cần 54 : 6 = 9 phút.","en":"24 ÷ 4 = 6 is the number of litres in one minute, not the minutes for one litre. So 54 litres takes 54 ÷ 6 = 9 minutes."},
          {"loai":"day","o":[{"vi":"1 lít cần 24 : 4 = 6 phút","en":"1 litre: 24 ÷ 4 = 6 min"},{"vi":"54 lít cần 54 × 6 phút","en":"54 litres: 54 × 6 min"},{"vi":"Tất cả là 324 phút","en":"That is 324 minutes"}],"alt":{"vi":"Sơ đồ ba bước làm của Tuấn: 1 lít cần 24 : 4 = 6 phút; tiếp theo 54 lít cần 54 × 6 phút; tiếp theo Tất cả là 324 phút.","en":"Three-step chain of Tuan’s work: 1 litre: 24 ÷ 4 = 6 min; then 54 litres: 54 × 6 min; then That is 324 minutes."}}),
        q("m4-ur-solve-tt3", "m4-unit-rate", 0,
          {"vi":"Sáng nay 6 bạn trồng xong 48 cây rau, bạn nào cũng trồng số cây như nhau. Sáng mai cần trồng 120 cây, mỗi bạn vẫn trồng chừng ấy. Cần thêm mấy bạn nữa?","en":"This morning 6 children planted 48 seedlings, all planting the same number. Tomorrow 120 must be planted at the same number each. How many more children are needed?"},
          {"vi":"9 bạn","en":"9 children"},
          [{"vi":"15 bạn","en":"15 children","loi":{"vi":"Đây là số bạn cần cả thảy. Đã có sẵn mấy bạn rồi?","en":"This is how many are needed in all. How many are there already?"}},
            {"vi":"72 bạn","en":"72 children","loi":{"vi":"72 là số cây nhiều hơn hôm nay. Mỗi bạn trồng được mấy cây?","en":"72 is how many more seedlings there are. How many does each child plant?"}},
            {"vi":"20 bạn","en":"20 children","loi":{"vi":"Cách này lấy 120 : 6. Số 6 là số bạn hay số cây của một bạn?","en":"This takes 120 ÷ 6. Is 6 the number of children or the seedlings for one child?"}}],
          {"vi":"Mỗi bạn trồng 48 : 6 = 8 cây. 120 cây cần 120 : 8 = 15 bạn. Đã có 6 bạn nên cần thêm 15 − 6 = 9 bạn.","en":"Each child plants 48 ÷ 6 = 8. 120 seedlings need 120 ÷ 8 = 15 children. There are already 6, so 15 − 6 = 9 more are needed."}),
        q("m4-ur-solve-tt4", "m4-unit-rate", 2,
          {"vi":"Bốn cuộn dây như nhau dài tất cả 36 m. Loại dây mới có mỗi cuộn ngắn hơn cuộn cũ 2 m. Sáu cuộn loại mới dài bao nhiêu?","en":"Four equal rolls of string are 36 m long in all. Each roll of a new kind is 2 m shorter than an old one. How long are six new rolls?"},
          {"vi":"42 m","en":"42 m"},
          [{"vi":"52 m","en":"52 m","loi":{"vi":"Cách này chỉ bớt 2 m một lần. Có mấy cuộn bị ngắn đi?","en":"This takes away 2 m only once. How many rolls are shorter?"}},
            {"vi":"54 m","en":"54 m","loi":{"vi":"Đây là 6 cuộn loại cũ. Mỗi cuộn mới dài bao nhiêu?","en":"This is six old rolls. How long is each new one?"}},
            {"vi":"66 m","en":"66 m","loi":{"vi":"Con đọc lại đề: cuộn mới dài hơn hay ngắn hơn cuộn cũ?","en":"Read again. Is a new roll longer or shorter than an old one?"}}],
          {"vi":"Một cuộn cũ dài 36 : 4 = 9 m, một cuộn mới dài 9 − 2 = 7 m. Sáu cuộn mới dài 7 × 6 = 42 m.","en":"One old roll is 36 ÷ 4 = 9 m, so one new roll is 9 − 2 = 7 m. Six new rolls are 7 × 6 = 42 m."}),
        q("m4-ur-reason-de3", "m4-unit-rate", 2,
          {"vi":"Hai vé xem phim cùng giá hết 40 nghìn đồng. An và Hà tính tiền 6 vé như vậy theo hai cách ghi trong bảng. Cách nào đúng?","en":"Two cinema tickets at the same price cost 40 thousand dong. An and Ha work out the cost of 6 such tickets in the two ways in the table. Who is right?"},
          {"vi":"Cả An và Hà","en":"Both An and Ha"},
          [{"vi":"Chỉ An","en":"Only An","loi":{"vi":"Con thử xem 6 vé gấp mấy lần 2 vé.","en":"How many times as many as 2 tickets are 6 tickets?"}},
            {"vi":"Chỉ Hà","en":"Only Ha","loi":{"vi":"40 : 2 cho biết điều gì? Sau đó nhân với 6 thì được gì?","en":"What does 40 ÷ 2 tell you? And then what do you get times 6?"}},
            {"vi":"Không bạn nào","en":"Neither of them","loi":{"vi":"Con tính thử hai kết quả rồi so với giá của 6 vé.","en":"Work out both answers and compare them with the price of 6 tickets."}}],
          {"vi":"An tìm giá một vé là 20 nghìn đồng rồi nhân 6. Hà thấy 6 vé gấp 3 lần 2 vé nên lấy 40 × 3. Cả hai cách đều được 120 nghìn đồng.","en":"An finds one ticket, 20 thousand dong, then multiplies by 6. Ha sees that 6 is 3 times 2 and takes 40 × 3. Both get 120 thousand dong."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Cách tính","en":"Working"}],"hang":[["An","40 : 2 × 6"],[{"vi":"Hà","en":"Ha"},"40 × 3"]],"alt":{"vi":"Bảng hai cách tính: An lấy 40 chia 2 rồi nhân 6; Hà lấy 40 nhân 3.","en":"Table of two ways: An takes 40 divided by 2, times 6; Ha takes 40 times 3."}}),
        q("m4-ur-reason-de4", "m4-unit-rate", 0,
          {"vi":"Khu vui chơi thu tiền vé vào cổng một lần, rồi thu thêm theo số giờ chơi. Chơi 2 giờ hết 40 000 đồng. Nếu tính tiền chơi 4 giờ bằng 40 000 : 2 × 4 thì kết quả thế nào?","en":"A play park charges an entry fee once, then more for each hour. 2 hours cost 40 000 dong. If you work out 4 hours as 40 000 ÷ 2 × 4, what do you get?"},
          {"vi":"Nhiều hơn số tiền phải trả","en":"More than the real cost"},
          [{"vi":"Đúng bằng số tiền phải trả","en":"Exactly the real cost","loi":{"vi":"Trong 40 000 đồng có tiền vé vào cổng. Chơi 4 giờ thì trả tiền vé mấy lần?","en":"The 40 000 dong includes the entry fee. How many times is it paid for 4 hours?"}},
            {"vi":"Ít hơn số tiền phải trả","en":"Less than the real cost","loi":{"vi":"Cách này tính tiền vé vào cổng thành mấy lần?","en":"How many times does this way count the entry fee?"}},
            {"vi":"Phải biết giá vé mới nói được","en":"We must know the entry fee to tell","loi":{"vi":"Con thử đặt giá vé là 10 000 rồi 20 000 đồng xem hai lần có giống nhau không.","en":"Try an entry fee of 10 000, then 20 000 dong. Is it the same both times?"}}],
          {"vi":"Phép 40 000 : 2 × 4 = 80 000 tính cả tiền vé vào cổng hai lần, trong khi chỉ phải trả một lần. Muốn dùng cách này thì phải tách tiền vé ra trước.","en":"40 000 ÷ 2 × 4 = 80 000 counts the entry fee twice, but it is paid only once. To use this way, take the entry fee out first."}),
        q("m4-ur-reason-tt3", "m4-unit-rate", 3,
          {"vi":"Mẹ phơi 3 chiếc áo cùng một lúc, 2 giờ sau thì khô cả. Nếu phơi 6 chiếc áo như thế cùng một lúc, chỗ phơi vẫn rộng và nắng như vậy, thì mấy giờ sau khô?","en":"Three shirts are hung out together and are all dry in 2 hours. If 6 such shirts are hung out together, with just as much space and sun, how long will they take?"},
          {"vi":"2 giờ","en":"2 hours"},
          [{"vi":"4 giờ","en":"4 hours","loi":{"vi":"Cách này coi áo khô lần lượt từng chiếc. Các áo phơi cùng lúc hay lần lượt?","en":"This treats the shirts as drying one after another. Are they hung out together or in turn?"}},
            {"vi":"1 giờ","en":"1 hour","loi":{"vi":"Có thêm áo thì mỗi chiếc có khô nhanh hơn không?","en":"Does each shirt dry faster when there are more shirts?"}},
            {"vi":"12 giờ","en":"12 hours","loi":{"vi":"Cách này lấy 6 × 2. Một chiếc áo phơi riêng thì mấy giờ khô?","en":"This takes 6 × 2. How long would one shirt on its own take?"}}],
          {"vi":"Các áo khô cùng lúc, nên thêm áo không làm lâu hơn. Rút về một đơn vị chỉ dùng khi thêm một phần thì tổng tăng thêm từng ấy.","en":"The shirts dry at the same time, so more shirts do not take longer. Finding one unit only works when each extra one adds the same amount to the total."}),
        q("m4-ur-reason-tt4", "m4-unit-rate", 1,
          {"vi":"Biểu đồ ghi tiền thuê sân cầu lông trong ba giờ đầu. Từ giờ thứ 4, mỗi giờ chỉ thu 20 nghìn đồng. Thuê 6 giờ hết bao nhiêu?","en":"The chart shows the cost of hiring a badminton court for up to three hours. From the 4th hour on, each hour costs only 20 thousand dong. What do 6 hours cost?"},
          {"vi":"150 nghìn đồng","en":"150 thousand dong"},
          [{"vi":"180 nghìn đồng","en":"180 thousand dong","loi":{"vi":"Cách này coi cả 6 giờ cùng một giá. Có đúng vậy không?","en":"This treats all 6 hours as the same price. Are they?"}},
            {"vi":"120 nghìn đồng","en":"120 thousand dong","loi":{"vi":"Ba giờ đầu có được giảm giá không? Con nhìn lại các cột.","en":"Are the first three hours cheaper too? Look at the bars again."}},
            {"vi":"110 nghìn đồng","en":"110 thousand dong","loi":{"vi":"Từ giờ thứ 4 tới hết giờ thứ 6 là mấy giờ?","en":"How many hours are there from the 4th to the end of the 6th?"}}],
          {"vi":"Ba giờ đầu hết 90 nghìn đồng, ba giờ sau hết 20 × 3 = 60 nghìn đồng, cả thảy 150 nghìn đồng. Giá mỗi giờ khác nhau thì phải tính riêng từng đoạn.","en":"The first three hours cost 90 thousand dong and the next three 20 × 3 = 60 thousand, 150 thousand in all. When the hours have different prices, work out each part on its own."},
          {"loai":"cot","donVi":{"vi":"nghìn đồng","en":"thousand dong"},"vach":10,"cot":[{"so":30,"nhan":{"vi":"1 giờ","en":"1 hour"}},{"so":60,"nhan":{"vi":"2 giờ","en":"2 hours"}},{"so":90,"nhan":{"vi":"3 giờ","en":"3 hours"}}],"alt":{"vi":"Biểu đồ cột tiền thuê sân: 1 giờ 30 nghìn đồng, 2 giờ 60 nghìn đồng, 3 giờ 90 nghìn đồng.","en":"Bar chart of court hire: 1 hour 30 thousand dong, 2 hours 60 thousand, 3 hours 90 thousand."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi15Drills };
})(typeof window === 'undefined' ? globalThis : window);

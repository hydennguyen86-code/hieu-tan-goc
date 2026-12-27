/* Bộ luyện Toán 2 hai bước, phần 1: 12 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-hai-buoc.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  /* ---------- Hình vẽ từ dữ liệu: chữ ≥ 20, nhãn một dòng nằm giữa ô ở cả ba chế độ (js không tự đo chữ, nên bề rộng ước theo số kí tự) ---------- */
  var INK = '#0f172a', LINE = '#94a3b8', RED = '#dc2626', BLUE = '#2563eb', MID = 'middle';
  function r1(v) { return Math.round(v * 10) / 10; }
  function two(v) { return v && typeof v === 'object' ? v : { vi: String(v), en: String(v) }; }
  function long(v) { v = two(v); return Math.max(v.vi.length, v.en.length); }
  function tx(x, y, s, a, cls) { return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || MID) + '" font-size="24" font-weight="700" fill="' + INK + '">' + s + '</text>'; }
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
    'nhiet-ke': function (h) {
      var n = h.cot.length, s = '', most = 1;
      h.cot.forEach(function (c, i) {
        var cx = 200 + (i - (n - 1) / 2) * 124 + 12, Y = function (d) { return 226 - d * 4; }, d;
        s += box(cx - 9, 16, 18, 222, '#ffffff', INK, 9) + box(cx - 5, Y(c.do), 10, 238 - Y(c.do), RED, RED, 0, ' data-part="level"') + dot(cx, 244, 14, RED);
        for (d = 0; d <= 50; d += 2) s += ln(cx - (d % 10 ? 18 : 24), Y(d), cx - 11, Y(d), INK, d % 10 ? 1.5 : 2.5, ' data-deg="' + d + '"');
        for (d = 0; d <= 50; d += 10) s += tx(cx - 29, Y(d) + 7, String(d), 'end');
        s += tx(cx + 14, 34, '°C', 'start') + label(cx - 8, 286, c.nhan, 11); most = Math.max(most, rows(c.nhan, 11));
      });
      return [278 + most * 23, s];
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

  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu cần nghĩ hai bước: nghĩ ngược từ kết quả, hoặc chọn cách hợp mọi điều kiện.', en: 'Two questions per skill that take two steps: think backwards, or pick what meets every condition.' };

  KL.toan2HaiBuoc1Drills = [
    {
      id: "toan2-hb-qua-10", title: {"vi":"Toán 2 · Cộng, trừ qua 10: hai bước","en":"Maths 2 · Past 10: two steps"}, goal: GOAL,
      levels: [
        lv("m2-a20-add", "Cộng qua 10", "Adding across 10"),
        lv("m2-a20-sub", "Trừ qua 10", "Subtracting across 10"),
        lv("m2-ml-find", "Nhiều hơn thì cộng, ít hơn thì trừ", "More: add. Fewer: subtract"),
        lv("m2-ml-who", "Xem ai nhiều hơn, hơn mấy", "Who has more, and how many more")
      ],
      questions: [
        q("m2-a20-add-tt3", "m2-add-sub-20", 1,
          {"vi":"Khay 10 ô đã có bánh như hình. Cần thêm mấy bánh để có tất cả 16 cái?","en":"The 10-frame tray has cakes as shown. How many more cakes make 16 in all?"},
          {"vi":"7 cái","en":"7 cakes"},
          [{"vi":"1 cái","en":"1 cake","loi":{"vi":"Số này mới lấp đầy khay. Con đếm tiếp xem tới 16 chưa.","en":"This only fills the tray. Count on. Have you reached 16 yet?"}},
            {"vi":"6 cái","en":"6 cakes","loi":{"vi":"Con nhìn lại khay xem đã đầy chưa.","en":"Look at the tray again. Is it full yet?"}}],
          {"vi":"Khay có 9 bánh. Thêm 1 bánh cho đủ 10, thêm 6 bánh nữa được 16. Cần 1 + 6 = 7 cái.","en":"The tray has 9 cakes. 1 more makes 10, and 6 more make 16. We need 1 + 6 = 7."},
          {"loai":"luoi","dong":["#####","####."],"alt":{"vi":"Khay 10 ô, hàng trên 5 bánh, hàng dưới 4 bánh và 1 ô trống.","en":"A tray of 10 spaces: 5 cakes on top, 4 cakes and 1 empty space below."}}),
        q("m2-a20-add-tt4", "m2-add-sub-20", 2,
          {"vi":"Minh tính 8 + 7: lấy 8 + 2 = 10 rồi dừng lại. Minh làm sai ở đâu?","en":"Minh adds 8 + 7: he does 8 + 2 = 10 and stops. Where did Minh go wrong?"},
          {"vi":"Chưa cộng 5 còn lại","en":"Missed adding the remaining 5"},
          [{"vi":"Cộng nhầm 8 với 2","en":"Added 8 and 2 wrongly","loi":{"vi":"Thử đếm thêm 2 từ 8 xem đã đủ 10 chưa, rồi nhớ lại 7 tách thành 2 và mấy.","en":"Count on 2 from 8 to check if it makes 10, then split 7 into 2 and the rest."}},
            {"vi":"Chưa trừ bớt đi 2","en":"Did not subtract 2","loi":{"vi":"Đây là phép cộng 8 + 7; sau khi lấy 2 trong 7 để lấp đủ 10, phần còn lại làm gì?","en":"This is addition 8 + 7; after using 2 from 7 to make 10, what happens to the rest?"}}],
          {"vi":"Tách 7 thành 2 và 5. Sau khi lấy 8 + 2 = 10, phải cộng thêm 5 còn lại được 15.","en":"Split 7 into 2 and 5. After 8 + 2 = 10, you must add the remaining 5 to get 15."}),
        q("m2-a20-sub-tt3", "m2-add-sub-20", 0,
          {"vi":"Lấy bớt 7 quả cam thì trên khay còn lại như hình. Lúc đầu có mấy quả cam?","en":"After taking 7 oranges away, the tray has the amount shown. How many were there at first?"},
          {"vi":"16 quả","en":"16 oranges"},
          [{"vi":"2 quả","en":"2 oranges","loi":{"vi":"Lúc đầu chưa lấy bớt nên phải nhiều hơn số còn lại; thử gộp số còn lại với 7 quả.","en":"At first there were more than what is left; combine the remaining oranges with the 7 taken."}},
            {"vi":"15 quả","en":"15 oranges","loi":{"vi":"Thử lấy 15 bớt 7 bằng cách bớt về 10 trước xem có còn đúng số cam trên khay không.","en":"Try taking 7 from 15 by going down to 10 first to see if it matches the tray."}}],
          {"vi":"Trên khay còn 9 quả. Lúc đầu có 9 + 7 = 16 quả cam (9 + 1 = 10, 10 + 6 = 16).","en":"9 oranges remain. At first there were 9 + 7 = 16 oranges (9 + 1 = 10, 10 + 6 = 16)."},
          {"loai":"luoi","dong":["#####","####."],"alt":{"vi":"Khay 10 ô có 9 ô tô màu và 1 ô trống.","en":"A 10-frame with 9 shaded squares and 1 empty square."}}),
        q("m2-a20-sub-tt4", "m2-add-sub-20", 2,
          {"vi":"Hà tính 13 − 7 theo ba bước như hình nhưng ra sai. Hà sai ở bước nào?","en":"Ha works out 13 − 7 in three steps and gets it wrong. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Con lấy 13 que tính, bớt 3 que xem còn mấy que.","en":"Take 13 sticks and remove 3. How many are left?"}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Con cộng kết quả của Hà với 7 xem có ra 13 không.","en":"Add 7 to Ha's answer. Do you get 13?"}}],
          {"vi":"Tách 7 thành 3 và 4. Bớt 3 còn 10, rồi phải bớt tiếp 4: 10 − 4 = 6. Hà chỉ bớt 3.","en":"7 is 3 and 4. Take 3 to get 10, then take 4 more: 10 − 4 = 6. Ha took only 3."},
          {"loai":"day","o":[{"vi":"13 − 3 = 10","en":"13 − 3 = 10"},{"vi":"10 − 3 = 7","en":"10 − 3 = 7"},{"vi":"Kết quả: 7","en":"Answer: 7"}],"alt":{"vi":"Sơ đồ các bước: 13 − 3 = 10; 10 − 3 = 7; Kết quả: 7.","en":"Steps: 13 − 3 = 10; 10 − 3 = 7; Answer: 7."}}),
        q("m2-ml-find-tt3", "m2-more-less", 0,
          {"vi":"Tổ Một trồng số cây như hình, ít hơn tổ Hai 5 cây. Tổ Hai trồng mấy cây?","en":"Team 1 planted the trees shown, 5 fewer than Team 2. How many did Team 2 plant?"},
          {"vi":"13 cây","en":"13 trees"},
          [{"vi":"3 cây","en":"3 trees","loi":{"vi":"Con đọc lại xem tổ nào trồng ít hơn.","en":"Read again. Which team planted fewer?"}},
            {"vi":"12 cây","en":"12 trees","loi":{"vi":"Con đếm lại số cây trong hình rồi đếm tiếp từng cây.","en":"Count the trees in the picture again, then count on one by one."}}],
          {"vi":"Tổ Một ít hơn nên tổ Hai nhiều hơn 5 cây. 8 + 5 = 13 cây.","en":"Team 1 has fewer, so Team 2 has 5 more. 8 + 5 = 13 trees."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"cây","en":"tree"},"hang":[{"soHinh":8,"nhan":{"vi":"Tổ Một","en":"Team 1"}},{"soHinh":6,"nhan":{"vi":"Tổ Ba","en":"Team 3"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 1 cây: tổ Một 8 hình, tổ Ba 6 hình.","en":"Picture graph, each picture is one tree: Team 1 has 8, Team 3 has 6."}}),
        q("m2-ml-find-tt4", "m2-more-less", 1,
          {"vi":"Lan có 9 nhãn vở. Huy có nhiều hơn Lan nhưng chưa tới 12 nhãn. Huy có thể có mấy nhãn?","en":"Lan has 9 stickers. Huy has more than Lan but fewer than 12. How many could Huy have?"},
          {"vi":"11 nhãn","en":"11 stickers"},
          [{"vi":"8 nhãn","en":"8 stickers","loi":{"vi":"Con so số này với số nhãn của Lan.","en":"Compare this with Lan's stickers."}},
            {"vi":"13 nhãn","en":"13 stickers","loi":{"vi":"Số này nhiều hơn của Lan. Con xem điều thứ hai trong đề.","en":"This is more than Lan has. Now check the second clue."}}],
          {"vi":"11 nhiều hơn 9 và ít hơn 12, nên hợp cả hai điều.","en":"11 is more than 9 and less than 12, so it fits both clues."}),
        q("m2-ml-who-tt3", "m2-more-less", 0,
          {"vi":"Xem số nhãn vở của ba bạn trong hình. Bình có nhiều hơn Chi mấy nhãn vở?","en":"Look at the notebook labels in the picture. How many more labels does Binh have than Chi?"},
          {"vi":"6 nhãn","en":"6 labels"},
          [{"vi":"3 nhãn","en":"3 labels","loi":{"vi":"Con xem lại một hình trong biểu đồ chỉ mấy nhãn vở.","en":"Look again. How many stickers does one picture stand for?"}},
            {"vi":"4 nhãn","en":"4 labels","loi":{"vi":"Con đọc lại xem đề so Bình với bạn nào.","en":"Read again. Who is Binh compared with?"}}],
          {"vi":"Bình có 14 nhãn, Chi có 8 nhãn. Bình nhiều hơn Chi: 14 − 8 = 6 nhãn.","en":"Binh has 14 labels and Chi has 8 labels. Binh has 14 − 8 = 6 more."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"nhãn","en":"label"},"hang":[{"soHinh":5,"nhan":{"vi":"An","en":"An"}},{"soHinh":7,"nhan":{"vi":"Bình","en":"Binh"}},{"soHinh":4,"nhan":{"vi":"Chi","en":"Chi"}}],"alt":{"vi":"Biểu đồ tranh mỗi hình là 2 nhãn: An có 5 hình, Bình có 7 hình, Chi có 4 hình.","en":"Pictogram with each icon worth 2 labels: An has 5, Binh has 7, Chi has 4."}}),
        q("m2-ml-who-tt4", "m2-more-less", 1,
          {"vi":"Bình nói: “Mình hơn Chi và kém An cùng một số quyển.” Bình nói đúng không?","en":"Binh says: “I am ahead of Chi and behind An by the same number of books.” Is Binh right?"},
          {"vi":"Đúng, cùng 4 quyển","en":"Yes, both by 4"},
          [{"vi":"Sai, hơn Chi nhiều hơn","en":"No, further ahead of Chi","loi":{"vi":"Con đếm số vạch từ cột của Bình tới cột của Chi.","en":"Count the lines between Binh's bar and Chi's bar."}},
            {"vi":"Sai, kém An nhiều hơn","en":"No, further behind An","loi":{"vi":"Con đếm số vạch từ cột của Bình tới cột của An.","en":"Count the lines between Binh's bar and An's bar."}}],
          {"vi":"12 − 8 = 4 và 16 − 12 = 4. Bình hơn Chi 4 quyển, kém An 4 quyển.","en":"12 − 8 = 4 and 16 − 12 = 4. Binh is 4 ahead of Chi and 4 behind An."},
          {"loai":"cot","donVi":{"vi":"quyển","en":"books"},"vach":2,"cot":[{"so":16,"nhan":{"vi":"An","en":"An"}},{"so":12,"nhan":{"vi":"Bình","en":"Binh"}},{"so":8,"nhan":{"vi":"Chi","en":"Chi"}}],"alt":{"vi":"Biểu đồ cột số quyển truyện: An 16 quyển, Bình 12 quyển, Chi 8 quyển.","en":"Bar chart of storybooks read: An 16, Binh 12, Chi 8."}})
      ]
    },
    {
      id: "toan2-hb-co-nho", title: {"vi":"Toán 2 · Có nhớ, cân và rót: hai bước","en":"Maths 2 · Carrying, kg and litres: two steps"}, goal: GOAL,
      levels: [
        lv("m2-a100-add", "Cộng có nhớ", "Adding with a carry"),
        lv("m2-a100-sub", "Trừ có nhớ", "Subtracting by swapping a ten"),
        lv("m2-kl-mass", "Cân và ki-lô-gam", "Balance and kilograms"),
        lv("m2-kl-litre", "Đo nước bằng lít", "Measuring water in litres")
      ],
      questions: [
        q("m2-a100-add-tt3", "m2-add-sub-100", 1,
          {"vi":"Lớp cần 75 bút màu. Hai hộp đã có số bút như hình. Còn thiếu mấy bút màu?","en":"The class needs 75 crayons. Two boxes hold the amounts shown. How many more are needed?"},
          {"vi":"15 bút","en":"15 crayons"},
          [{"vi":"25 bút","en":"25 crayons","loi":{"vi":"Cách này quên nhớ 1 chục khi cộng hai hộp; thử cộng 25 và 35 lại ra giấy.","en":"This missed carrying 1 ten when adding both boxes; add 25 and 35 again on paper."}},
            {"vi":"60 bút","en":"60 crayons","loi":{"vi":"60 bút là tổng số bút đã có; đọc lại đề xem câu hỏi tìm số bút đã có hay còn thiếu.","en":"60 is the total already in the boxes; check whether the question asks how many are missing."}}],
          {"vi":"Hai hộp có 25 + 35 = 60 bút (nhớ 1 chục). Còn thiếu 75 − 60 = 15 bút.","en":"Both boxes have 25 + 35 = 60 crayons. Still needed: 75 − 60 = 15 crayons."},
          {"loai":"cot","donVi":{"vi":"bút","en":"crayons"},"vach":5,"cot":[{"so":25,"nhan":{"vi":"Hộp 1","en":"Box 1"}},{"so":35,"nhan":{"vi":"Hộp 2","en":"Box 2"}}],"alt":{"vi":"Biểu đồ cột số bút màu: Hộp 1 có 25 bút, Hộp 2 có 35 bút.","en":"Bar chart of crayons: Box 1 has 25, Box 2 has 35."}}),
        q("m2-a100-add-tt4", "m2-add-sub-100", 2,
          {"vi":"Mai nói: “48 + 25 lớn hơn 70.” Mai nói đúng không?","en":"Mai says: “48 + 25 is more than 70.” Is Mai right?"},
          {"vi":"Đúng, tổng là 73","en":"Yes, it is 73"},
          [{"vi":"Sai, tổng là 63","en":"No, it is 63","loi":{"vi":"Con gộp 8 que lẻ với 5 que lẻ xem có đủ thêm một bó chục không.","en":"Put 8 single sticks with 5. Do they make another bundle of ten?"}},
            {"vi":"Sai, tổng là 70","en":"No, it is 70","loi":{"vi":"Con cộng lại hàng đơn vị xem có dư que lẻ nào không.","en":"Add the ones again. Are any single sticks left?"}}],
          {"vi":"8 + 5 = 13, viết 3 nhớ 1. 4 + 2 + 1 = 7. Tổng là 73, lớn hơn 70.","en":"8 + 5 = 13, write 3 and carry 1. 4 + 2 + 1 = 7. The sum is 73, more than 70."}),
        q("m2-a100-sub-tt3", "m2-add-sub-100", 0,
          {"vi":"Bảng ghi số bánh lúc đầu và số bánh còn lại. Tiệm đã bán bao nhiêu cái bánh?","en":"The table shows cakes at first and cakes left. How many cakes were sold?"},
          {"vi":"34 cái","en":"34 cakes"},
          [{"vi":"44 cái","en":"44 cakes","loi":{"vi":"Con cộng số này với số bánh còn lại xem có ra số lúc đầu không.","en":"Add this to the cakes left. Do you get the number at first?"}},
            {"vi":"46 cái","en":"46 cakes","loi":{"vi":"Con xem ở hàng đơn vị đã lấy số nào trừ số nào.","en":"Look at the ones. Which digit was taken from which?"}}],
          {"vi":"Số bánh đã bán là 62 − 28 = 34 cái (đổi 1 chục: 12 − 8 = 4; 5 − 2 = 3).","en":"Cakes sold: 62 − 28 = 34 (regroup 1 ten: 12 − 8 = 4, 5 − 2 = 3)."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Item"},{"vi":"Số bánh","en":"Cakes"}],"hang":[[{"vi":"Lúc đầu","en":"At first"},{"vi":"62 cái","en":"62"}],[{"vi":"Còn lại","en":"Left"},{"vi":"28 cái","en":"28"}]],"alt":{"vi":"Bảng ghi số bánh: lúc đầu 62 cái, còn lại 28 cái.","en":"Table of cakes: at first 62, left 28."}}),
        q("m2-a100-sub-tt4", "m2-add-sub-100", 2,
          {"vi":"Cắt đi 35 cm, phần dây còn lại phải dài hơn 20 cm. Xem bảng, con chọn cuộn nào?","en":"After cutting off 35 cm, more than 20 cm must be left. Look at the table. Which roll do you choose?"},
          {"vi":"Cuộn đỏ","en":"Red roll"},
          [{"vi":"Cuộn xanh","en":"Blue roll","loi":{"vi":"Con lấy độ dài cuộn này trừ đi 35 rồi so với 20.","en":"Take 35 from the length of this roll, then compare with 20."}},
            {"vi":"Cuộn vàng","en":"Yellow roll","loi":{"vi":"Cuộn này đủ để cắt. Con tính xem phần còn lại dài bao nhiêu.","en":"This roll is long enough to cut. How long is the part left?"}}],
          {"vi":"62 − 35 = 27, dài hơn 20. Cuộn xanh chỉ còn 19 cm, cuộn vàng chỉ còn 15 cm.","en":"62 − 35 = 27, more than 20 cm. Blue leaves 54 − 35 = 19 cm, yellow leaves 50 − 35 = 15 cm."},
          {"loai":"bang","cot":[{"vi":"Cuộn","en":"Roll"},{"vi":"Dài","en":"Length"}],"hang":[[{"vi":"Xanh","en":"Blue"},{"vi":"54 cm","en":"54 cm"}],[{"vi":"Đỏ","en":"Red"},{"vi":"62 cm","en":"62 cm"}],[{"vi":"Vàng","en":"Yellow"},{"vi":"50 cm","en":"50 cm"}]],"alt":{"vi":"Bảng độ dài: cuộn xanh 54 cm, cuộn đỏ 62 cm, cuộn vàng 50 cm.","en":"Table of lengths: blue 54 cm, red 62 cm, yellow 50 cm."}}),
        q("m2-kl-mass-tt3", "m2-kg-litre", 0,
          {"vi":"Vật trên hai đĩa cân nặng như hình. Thêm mấy ki-lô-gam vào đĩa trái thì cân thăng bằng?","en":"The two scale pans weigh as shown. How many kilograms on the left pan will balance them?"},
          {"vi":"6 kg","en":"6 kg"},
          [{"vi":"3 kg","en":"3 kg","loi":{"vi":"Con xem lại một hình trong biểu đồ chỉ mấy ki-lô-gam.","en":"Look again. How many kilograms does one picture stand for?"}},
            {"vi":"8 kg","en":"8 kg","loi":{"vi":"Con cộng 8 kg vào đĩa trái rồi so với đĩa phải.","en":"Add 8 kg to the left pan and compare it with the right pan."}}],
          {"vi":"Đĩa trái có 8 kg, đĩa phải có 14 kg. Cần thêm 14 − 8 = 6 kg.","en":"The left pan has 8 kg and the right has 14 kg. Add 14 − 8 = 6 kg."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"kg","en":"kg"},"hang":[{"soHinh":4,"nhan":{"vi":"Đĩa trái","en":"Left pan"}},{"soHinh":7,"nhan":{"vi":"Đĩa phải","en":"Right pan"}}],"alt":{"vi":"Biểu đồ tranh mỗi hình 2 kg: đĩa trái 4 hình, đĩa phải 7 hình.","en":"Pictogram with each icon worth 2 kg: left pan 4 icons, right pan 7 icons."}}),
        q("m2-kl-mass-tt4", "m2-kg-litre", 1,
          {"vi":"Giỏ chịu được nhiều nhất 10 kg. Xem bảng, chọn hai túi nào để giỏ không quá nặng?","en":"A basket holds at most 10 kg. From the table, which two bags stay within the limit?"},
          {"vi":"Túi bí và túi cam","en":"Pumpkin and oranges"},
          [{"vi":"Túi gạo và túi cam","en":"Rice and oranges","loi":{"vi":"Thử cộng cân nặng hai túi này xem có vượt quá mức 10 kg của giỏ không.","en":"Add the masses of these two bags to check whether they go over 10 kg."}},
            {"vi":"Túi gạo và túi bí","en":"Rice and pumpkin","loi":{"vi":"Thử cộng hai số trong bảng xem tổng cân nặng có nhẹ hơn 10 kg không.","en":"Add both masses from the table to see if the total fits under 10 kg."}}],
          {"vi":"Túi bí và túi cam nặng 5 + 3 = 8 kg, không quá 10 kg. Hai cách kia đều quá 10 kg.","en":"Pumpkin and oranges weigh 5 + 3 = 8 kg (at most 10 kg). Both other pairs exceed 10 kg."},
          {"loai":"bang","cot":[{"vi":"Túi","en":"Bag"},{"vi":"Cân nặng","en":"Mass"}],"hang":[[{"vi":"Túi gạo","en":"Rice"},"8 kg"],[{"vi":"Túi bí","en":"Pumpkin"},"5 kg"],[{"vi":"Túi cam","en":"Oranges"},"3 kg"]],"alt":{"vi":"Bảng cân nặng ba túi: túi gạo 8 kg, túi bí 5 kg, túi cam 3 kg.","en":"Table of three bags: rice 8 kg, pumpkin 5 kg, oranges 3 kg."}}),
        q("m2-kl-litre-tt3", "m2-kg-litre", 0,
          {"vi":"Rót nước từ can ra ngoài. Hình cho biết đã rót mấy lít, còn mấy lít. Lúc đầu can có mấy lít?","en":"Water was poured out of a can. The picture shows litres poured and litres left. How many litres at first?"},
          {"vi":"12 l","en":"12 l"},
          [{"vi":"4 l","en":"4 l","loi":{"vi":"Lúc đầu nhiều nước hơn bây giờ. Con so số này với số lít còn lại.","en":"There was more water at first. Compare this with the litres left."}},
            {"vi":"8 l","en":"8 l","loi":{"vi":"Đây là nước trong can bây giờ. Con nghĩ xem nước đã rót ra từ đâu.","en":"This is the water in the can now. Where did the poured water come from?"}}],
          {"vi":"Đã rót 4 l, còn 8 l. Lúc đầu can có 8 + 4 = 12 l.","en":"4 l were poured out and 8 l are left. At first there were 8 + 4 = 12 l."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"lít","en":"litre"},"hang":[{"soHinh":4,"nhan":{"vi":"Đã rót","en":"Poured"}},{"soHinh":8,"nhan":{"vi":"Còn lại","en":"Left"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 1 lít: đã rót 4 hình, còn lại 8 hình.","en":"Picture graph, each picture is 1 litre: 4 poured, 8 left."}}),
        q("m2-kl-litre-tt4", "m2-kg-litre", 1,
          {"vi":"Cần rót đúng 10 l nước vào thùng. Xem bảng, chọn hai xô nào đổ vừa đủ?","en":"We need exactly 10 l of water. From the table, which two buckets fill it exactly?"},
          {"vi":"Xô đỏ và xô vàng","en":"Red and yellow buckets"},
          [{"vi":"Xô xanh và xô vàng","en":"Blue and yellow buckets","loi":{"vi":"Thử cộng số lít của hai xô này xem đã đủ tròn 10 l chưa.","en":"Add the litres of these two buckets to check whether they make exactly 10 l."}},
            {"vi":"Xô xanh và xô đỏ","en":"Blue and red buckets","loi":{"vi":"Thử cộng lượng nước của hai xô này rồi so với mức 10 l cần rót.","en":"Add the amounts in both buckets and compare with the 10 l needed."}}],
          {"vi":"Xô đỏ 4 l và xô vàng 6 l cộng lại được 4 + 6 = 10 l, vừa đủ.","en":"The red bucket (4 l) and yellow bucket (6 l) make 4 + 6 = 10 l exactly."},
          {"loai":"bang","cot":[{"vi":"Xô","en":"Bucket"},{"vi":"Chứa","en":"Holds"}],"hang":[[{"vi":"Xanh","en":"Blue"},"3 l"],[{"vi":"Đỏ","en":"Red"},"4 l"],[{"vi":"Vàng","en":"Yellow"},"6 l"]],"alt":{"vi":"Bảng lượng nước ba ca: xô xanh 3 l, xô đỏ 4 l, xô vàng 6 l.","en":"Table of three buckets: blue bucket 3 l, red bucket 4 l, yellow bucket 6 l."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2HaiBuoc1Drills };
})(typeof window === 'undefined' ? globalThis : window);

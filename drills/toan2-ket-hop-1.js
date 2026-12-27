/* Bộ luyện Toán 2 ghép hai bài: 8 kĩ năng, mỗi kĩ năng 2 câu (tt5, tt6), mỗi câu 3 đáp án.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop12-ket-hop.test.js.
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu, có câu cần nhớ lại hai bài đã học.', en: 'Two questions per skill. Some need two lessons you have learned.' };

  KL.toan2KetHop1Drills = [
    {
      id: "toan2-kh-qua-10", title: {"vi":"Toán 2 · Cộng, trừ qua 10: ghép hai bài","en":"Maths 2 · Past 10: two lessons in one"}, goal: GOAL,
      levels: [
        lv("m2-a20-add", "Cộng qua 10", "Adding across 10"),
        lv("m2-a20-sub", "Trừ qua 10", "Subtracting across 10"),
        lv("m2-ml-find", "Nhiều hơn thì cộng, ít hơn thì trừ", "More: add. Fewer: subtract"),
        lv("m2-ml-who", "Xem ai nhiều hơn, hơn mấy", "Who has more, and how many more")
      ],
      questions: [
        q("m2-a20-add-tt5", "m2-add-sub-20", 1,
          {"vi":"Can đầu có số lít nước như hình, can sau có 6 lít. Cả hai can có mấy lít?","en":"The first can holds the litres shown; the second holds 6 litres. How many litres in all?"},
          {"vi":"14 l","en":"14 l"},
          [{"vi":"12 l","en":"12 l","loi":{"vi":"Con tách 6 thành 2 và mấy nhỉ? Con cộng lại phần sau.","en":"6 is 2 and how many? Add the second part again."}},
            {"vi":"15 l","en":"15 l","loi":{"vi":"Con lấp đủ 10 trước, rồi đếm tiếp phần còn lại.","en":"Make 10 first, then count on the rest."}}],
          {"vi":"Can đầu có 8 l. Tách 6 thành 2 và 4: 8 + 2 = 10, 10 + 4 = 14 l.","en":"The first can has 8 l. Split 6 into 2 and 4: 8 + 2 = 10, 10 + 4 = 14 l."},
          {"loai":"luoi","dong":["#####","###.."],"alt":{"vi":"Khung mười ô: hàng trên tô đủ 5 ô, hàng dưới tô 3 ô và còn 2 ô trắng.","en":"Ten-frame: top row has 5 filled, bottom row has 3 filled and 2 blank."}}),
        q("m2-a20-add-tt6", "m2-add-sub-20", 2,
          {"vi":"Túi cam nặng 8 kg, túi táo nặng 4 kg. Na tính tổng như hình. Na sai ở bước nào?","en":"Oranges weigh 8 kg and apples weigh 4 kg. Na finds the total as shown. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Con lấy 8 que tính, thêm 2 que, xem được mấy que.","en":"Take 8 sticks and add 2. How many do you get?"}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Con đếm thêm 1 từ số 10 xem tới số mấy.","en":"Count on 1 from 10. Which number do you reach?"}}],
          {"vi":"Số 4 gồm 2 và 2, không phải 2 và 1. Vì vậy Na làm sai ngay từ Bước 1.","en":"4 splits into 2 and 2, not 2 and 1. So Na made the mistake in Step 1."},
          {"loai":"day","o":[{"vi":"Tách 4 gồm 2 và 1","en":"Split 4 into 2, 1"},{"vi":"Lấp 8 + 2 = 10","en":"Make 8 + 2 = 10"},{"vi":"Cộng 10 + 1 = 11","en":"Add 10 + 1 = 11"}],"alt":{"vi":"Sơ đồ ba bước: Bước 1 viết Tách 4 gồm 2 và 1; Bước 2 viết Lấp 8 + 2 = 10; Bước 3 viết Cộng 10 + 1 = 11.","en":"Three steps: Step 1 writes Split 4 into 2, 1; Step 2 writes Make 8 + 2 = 10; Step 3 writes Add 10 + 1 = 11."}}),
        q("m2-a20-sub-tt5", "m2-add-sub-20", 0,
          {"vi":"Thùng có 10 l và can ngoài có số lít như hình. Tưới hết 8 l, còn lại mấy lít?","en":"A tub has 10 l and a jug holds the litres shown. After using 8 l, how many litres remain?"},
          {"vi":"5 l","en":"5 l"},
          [{"vi":"15 l","en":"15 l","loi":{"vi":"Con so số này với số lít lúc đầu xem có hợp lí không.","en":"Compare this with the litres at first. Does it make sense?"}},
            {"vi":"6 l","en":"6 l","loi":{"vi":"Con cộng số này với số đã bớt xem có ra số lúc đầu không.","en":"Add this to the amount taken away. Do you get the number at first?"}}],
          {"vi":"Lúc đầu có 10 + 3 = 13 l. Bớt 3 còn 10, bớt tiếp 5 thì còn 13 − 8 = 5 l.","en":"At first there were 13 l. Take 3 to get 10, then take 5 more to leave 5 l."},
          {"loai":"luoi","dong":["###..","....."],"alt":{"vi":"Khung mười ô: hàng trên tô 3 ô và còn 2 ô trắng, hàng dưới có 5 ô trắng.","en":"Ten-frame: top row has 3 filled and 2 blank, bottom row has 5 blank."}}),
        q("m2-a20-sub-tt6", "m2-add-sub-20", 2,
          {"vi":"Bể có 14 l nước, múc 8 l ra xô. An nói: “Nước trong bể ít hơn trong xô.” An đúng không?","en":"A tank has 14 l of water. 8 l goes into a bucket. An says: “The tank now has less than the bucket.” Is An right?"},
          {"vi":"Đúng, ít hơn 2 l","en":"Yes, 2 l less"},
          [{"vi":"Sai, nhiều hơn 2 l","en":"No, 2 l more","loi":{"vi":"Con lấy 14 trừ 8 rồi so số còn lại với 8.","en":"Take 8 from 14, then compare what is left with 8."}},
            {"vi":"Sai, hai bên bằng nhau","en":"No, both the same","loi":{"vi":"Con cộng 8 với 8 xem có ra 14 không.","en":"Add 8 and 8. Do you get 14?"}}],
          {"vi":"Trong bể còn 14 − 8 = 6 l. 6 ít hơn 8 là 2 l nên An nói đúng.","en":"The tank has 14 − 8 = 6 l left. 6 is 2 less than 8, so An is right."}),
        q("m2-ml-find-tt5", "m2-more-less", 0,
          {"vi":"Xem biểu đồ hai xô nước. Xô C ít hơn xô A 7 lít. Xô C có mấy lít?","en":"Look at the chart of two buckets. Bucket C has 7 l less than A. How many litres in C?"},
          {"vi":"9 l","en":"9 l"},
          [{"vi":"3 l","en":"3 l","loi":{"vi":"Con đọc lại xem xô C được so với xô nào.","en":"Read again. Which bucket is C compared with?"}},
            {"vi":"10 l","en":"10 l","loi":{"vi":"Con cộng số này với 7 xem có ra số lít của xô A không.","en":"Add 7 to this. Do you get the litres in bucket A?"}}],
          {"vi":"Xô A có 16 l. Vì xô C ít hơn xô A 7 l nên xô C có 16 − 7 = 9 l.","en":"Bucket A has 16 l. Since C has 7 l less, Bucket C has 16 − 7 = 9 l."},
          {"loai":"cot","donVi":{"vi":"l","en":"l"},"vach":2,"cot":[{"so":16,"nhan":{"vi":"Xô A","en":"Bucket A"}},{"so":10,"nhan":{"vi":"Xô B","en":"Bucket B"}}],"alt":{"vi":"Biểu đồ cột lượng nước: Xô A cao 16 l, Xô B cao 10 l.","en":"Bar chart of water: Bucket A is 16 l, Bucket B is 10 l."}}),
        q("m2-ml-find-tt6", "m2-more-less", 1,
          {"vi":"Bao gạo nặng 17 kg, nặng hơn bao ngô 8 kg. Cả hai bao nặng mấy ki-lô-gam?","en":"A rice sack weighs 17 kg, 8 kg more than a corn sack. How heavy are both sacks together?"},
          {"vi":"26 kg","en":"26 kg"},
          [{"vi":"25 kg","en":"25 kg","loi":{"vi":"Con đọc lại xem 8 kg có phải là cân nặng của bao ngô không.","en":"Read again. Is 8 kg the mass of the maize sack?"}},
            {"vi":"9 kg","en":"9 kg","loi":{"vi":"Số này nhỏ hơn một bao gạo. Con đọc lại xem đề hỏi mấy bao.","en":"This is less than one rice sack. How many sacks does the question ask about?"}}],
          {"vi":"Bao ngô nhẹ hơn: 17 − 8 = 9 kg. Cả hai bao nặng 17 + 9 = 26 kg.","en":"The corn sack is lighter: 17 − 8 = 9 kg. Together they weigh 17 + 9 = 26 kg."}),
        q("m2-ml-who-tt5", "m2-more-less", 0,
          {"vi":"Xem tranh số con vật ở ao và vườn. Con vật dưới nước nhiều hơn trên cạn mấy con?","en":"Look at the picture. How many more water animals are there than land animals?"},
          {"vi":"6 con","en":"6 animals"},
          [{"vi":"3 con","en":"3 animals","loi":{"vi":"Con xem lại một hình trong tranh chỉ mấy con vật.","en":"Look again. How many animals does one picture stand for?"}},
            {"vi":"22 con","en":"22 animals","loi":{"vi":"Con đọc lại xem đề hỏi tất cả hay hỏi hơn mấy con.","en":"Read again. Does it ask for the total, or how many more?"}}],
          {"vi":"Cá dưới nước có 14 con, gà trên cạn có 8 con. Nhiều hơn 14 − 8 = 6 con.","en":"There are 14 fish in water and 8 hens on land. That is 14 − 8 = 6 more."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"con vật","en":"animals"},"hang":[{"soHinh":7,"nhan":{"vi":"Cá","en":"Fish"}},{"soHinh":4,"nhan":{"vi":"Gà","en":"Hens"}}],"alt":{"vi":"Biểu đồ tranh (mỗi hình là 2 con vật): Cá có 7 hình, Gà có 4 hình.","en":"Pictograph (each icon is 2 animals): Fish has 7 icons, Hens has 4 icons."}}),
        q("m2-ml-who-tt6", "m2-more-less", 1,
          {"vi":"Bảng ghi số nhãn lúc đầu. Lan cho Nam 3 nhãn. Nam nói: “Mình vẫn ít hơn Lan.” Nam đúng không?","en":"The table shows the stickers at first. Lan gives Nam 3. Nam says: “I still have fewer than Lan.” Is Nam right?"},
          {"vi":"Đúng, ít hơn 1 nhãn","en":"Yes, 1 sticker fewer"},
          [{"vi":"Đúng, ít hơn 4 nhãn","en":"Yes, 4 stickers fewer","loi":{"vi":"Con nghĩ xem cho đi rồi thì số nhãn của Lan có đổi không.","en":"Think. After giving some away, does Lan still have the same number?"}},
            {"vi":"Sai, hai bạn bằng nhau","en":"No, both the same","loi":{"vi":"Con tính số nhãn mới của từng bạn rồi so lại.","en":"Work out the new number for each friend, then compare."}}],
          {"vi":"Lan còn 16 − 3 = 13 nhãn. Nam có 9 + 3 = 12 nhãn. 12 ít hơn 13 là 1.","en":"Lan has 16 − 3 = 13 left. Nam has 9 + 3 = 12. 12 is 1 fewer than 13."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Friend"},{"vi":"Số nhãn","en":"Stickers"}],"hang":[[{"vi":"Lan","en":"Lan"},{"vi":"16","en":"16"}],[{"vi":"Nam","en":"Nam"},{"vi":"9","en":"9"}]],"alt":{"vi":"Bảng số nhãn lúc đầu: Lan 16, Nam 9.","en":"Table of stickers at first: Lan 16, Nam 9."}})
      ]
    },
    {
      id: "toan2-kh-co-nho", title: {"vi":"Toán 2 · Có nhớ, cân và rót: ghép hai bài","en":"Maths 2 · Carrying, kg and litres: two lessons in one"}, goal: GOAL,
      levels: [
        lv("m2-a100-add", "Cộng có nhớ", "Adding with a carry"),
        lv("m2-a100-sub", "Trừ có nhớ", "Subtracting by swapping a ten"),
        lv("m2-kl-mass", "Cân và ki-lô-gam", "Balance and kilograms"),
        lv("m2-kl-litre", "Đo nước bằng lít", "Measuring water in litres")
      ],
      questions: [
        q("m2-a100-add-tt5", "m2-add-sub-100", 1,
          {"vi":"Hai bao gạo nặng như hình, thêm một túi 18 kg nữa. Tất cả nặng bao nhiêu ki-lô-gam?","en":"Two rice sacks weigh as shown, plus an 18 kg bag. What is the total mass in kg?"},
          {"vi":"53 kg","en":"53 kg"},
          [{"vi":"43 kg","en":"43 kg","loi":{"vi":"Con cộng lại hàng đơn vị xem có đủ thêm một chục không.","en":"Add the ones again. Do they make another ten?"}},
            {"vi":"25 kg","en":"25 kg","loi":{"vi":"Con xem lại một hình trong tranh chỉ mấy ki-lô-gam.","en":"Look again. How many kilograms does one picture stand for?"}}],
          {"vi":"Hai bao gạo nặng 20 + 15 = 35 kg. Cộng thêm túi 18 kg được 35 + 18 = 53 kg.","en":"The two sacks weigh 20 + 15 = 35 kg. Adding 18 kg gives 35 + 18 = 53 kg."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"kg","en":"kg"},"hang":[{"soHinh":4,"nhan":{"vi":"Bao 1","en":"Sack 1"}},{"soHinh":3,"nhan":{"vi":"Bao 2","en":"Sack 2"}}],"alt":{"vi":"Biểu đồ tranh cân nặng gạo (mỗi hình là 5 kg): Bao 1 có 4 hình, Bao 2 có 3 hình.","en":"Pictograph of rice mass (each icon is 5 kg): Sack 1 has 4 icons, Sack 2 has 3 icons."}}),
        q("m2-a100-add-tt6", "m2-add-sub-100", 2,
          {"vi":"Thùng có 27 l, đổ thêm 16 l. Minh tính tổng số lít như hình. Minh sai ở bước nào?","en":"A barrel has 27 l and 16 l are added. Minh adds as shown. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Con cộng lại 7 với 6 xem được mấy.","en":"Add 7 and 6 again. What do you get?"}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Con cộng lại 2 với 1 xem được mấy.","en":"Add 2 and 1 again. What do you get?"}}],
          {"vi":"7 + 6 = 13 thì phải viết 3, nhớ 1 sang hàng chục (ra 43 l). Minh sai ở Bước 2.","en":"7 + 6 = 13 means write 3 and carry 1 ten (making 43 l). Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"7 + 6 = 13","en":"7 + 6 = 13"},{"vi":"Viết 3, không nhớ","en":"Write 3, no carry"},{"vi":"2+1=3, viết 33","en":"2+1=3, write 33"}],"alt":{"vi":"Sơ đồ ba bước cộng: Bước 1 viết 7 + 6 = 13; Bước 2 viết Viết 3, không nhớ; Bước 3 viết 2+1=3, viết 33.","en":"Three steps: Step 1 writes 7 + 6 = 13; Step 2 writes Write 3, no carry; Step 3 writes 2+1=3, write 33."}}),
        q("m2-a100-sub-tt5", "m2-add-sub-100", 0,
          {"vi":"Xem nhiệt kế hai buổi trưa ở miền Bắc. Trưa mùa hạ nóng hơn trưa mùa đông mấy độ?","en":"Look at two middays in the north. How many degrees hotter is the summer one than the winter one?"},
          {"vi":"16 °C","en":"16 °C"},
          [{"vi":"26 °C","en":"26 °C","loi":{"vi":"Con cộng số này với 18 xem có ra số độ mùa hạ không.","en":"Add 18 to this. Do you get the summer temperature?"}},
            {"vi":"24 °C","en":"24 °C","loi":{"vi":"Con xem ở hàng đơn vị đã lấy số nào trừ số nào.","en":"Look at the ones. Which digit was taken from which?"}}],
          {"vi":"Mùa hạ 34 °C, mùa đông 18 °C. Nóng hơn 34 − 18 = 16 °C.","en":"Summer is 34 °C and winter is 18 °C. It is 34 − 18 = 16 °C hotter."},
          {"loai":"nhiet-ke","cot":[{"do":34,"nhan":{"vi":"Mùa hạ","en":"Summer"}},{"do":18,"nhan":{"vi":"Mùa đông","en":"Winter"}}],"alt":{"vi":"Hai nhiệt kế: trưa mùa hạ 34 °C, trưa mùa đông 18 °C.","en":"Two thermometers: summer midday 34 °C, winter midday 18 °C."}}),
        q("m2-a100-sub-tt6", "m2-add-sub-100", 2,
          {"vi":"Can có 51 l nước, tưới cây hết 24 l. Tú nói: “Còn đủ để tưới thêm 30 l.” Tú đúng không?","en":"A can has 51 l and 24 l goes on the plants. Tu says: “There is enough to use 30 l more.” Is Tu right?"},
          {"vi":"Sai, chỉ còn 27 l","en":"No, just 27 l left"},
          [{"vi":"Đúng, còn 33 l","en":"Yes, 33 l left","loi":{"vi":"Con xem ở hàng đơn vị đã lấy số nào trừ số nào.","en":"Look at the ones. Which digit was taken from which?"}},
            {"vi":"Sai, chỉ còn 17 l","en":"No, just 17 l left","loi":{"vi":"Con cộng số này với số đã bớt xem có ra số lúc đầu không.","en":"Add this to the amount taken away. Do you get the number at first?"}}],
          {"vi":"Can còn 51 − 24 = 27 l. 27 ít hơn 30 nên không đủ.","en":"51 − 24 = 27 l is left. 27 is less than 30, so there is not enough."}),
        q("m2-kl-mass-tt5", "m2-kg-litre", 0,
          {"vi":"Xem biểu đồ hai bao nông sản. Bao gạo và bao khoai nặng tất cả bao nhiêu ki-lô-gam?","en":"Look at the chart of two sacks. What is the total mass of rice and potatoes in kg?"},
          {"vi":"40 kg","en":"40 kg"},
          [{"vi":"30 kg","en":"30 kg","loi":{"vi":"Con cộng lại hàng đơn vị: 5 với 5 được mấy?","en":"Add the ones again. What do 5 and 5 make?"}},
            {"vi":"10 kg","en":"10 kg","loi":{"vi":"Con đọc lại xem đề hỏi tất cả hay hỏi hơn kém.","en":"Read again. Does it ask for the total or the difference?"}}],
          {"vi":"Bao gạo nặng 25 kg, bao khoai nặng 15 kg. Cả hai nặng 25 + 15 = 40 kg.","en":"Rice is 25 kg and potatoes are 15 kg. Together they weigh 25 + 15 = 40 kg."},
          {"loai":"cot","donVi":{"vi":"kg","en":"kg"},"vach":5,"cot":[{"so":25,"nhan":{"vi":"Gạo","en":"Rice"}},{"so":15,"nhan":{"vi":"Khoai","en":"Potato"}}],"alt":{"vi":"Biểu đồ cột cân nặng: cột Gạo cao 25 kg, cột Khoai cao 15 kg.","en":"Bar chart of mass: Rice bar is 25 kg, Potato bar is 15 kg."}}),
        q("m2-kl-mass-tt6", "m2-kg-litre", 1,
          {"vi":"Đĩa trái đặt túi bông 9 kg. Đĩa phải đặt hai cục sắt như bảng. Cân thế nào?","en":"A 9 kg bag of cotton is on the left pan. Two iron blocks from the table are on the right. What happens?"},
          {"vi":"Cân thăng bằng","en":"The scales balance"},
          [{"vi":"Đĩa sắt thấp hơn","en":"The iron side goes down","loi":{"vi":"Đừng nhìn cứng hay mềm. Con cộng hai cục sắt rồi so với túi bông.","en":"Hard or soft does not matter. Add the two blocks and compare with the cotton."}},
            {"vi":"Đĩa bông thấp hơn","en":"The cotton side goes down","loi":{"vi":"Đĩa phải có mấy cục sắt? Con cộng đủ rồi mới so.","en":"How many blocks are on the right? Add them all before comparing."}}],
          {"vi":"Hai cục sắt nặng 5 + 4 = 9 kg, bằng túi bông 9 kg nên cân thăng bằng.","en":"The iron blocks weigh 5 + 4 = 9 kg, the same as the 9 kg of cotton, so the scales balance."},
          {"loai":"bang","cot":[{"vi":"Cục sắt","en":"Iron"},{"vi":"Nặng","en":"Mass"}],"hang":[[{"vi":"To","en":"Big"},{"vi":"5 kg","en":"5 kg"}],[{"vi":"Nhỏ","en":"Small"},{"vi":"4 kg","en":"4 kg"}]],"alt":{"vi":"Bảng: cục sắt to 5 kg, cục sắt nhỏ 4 kg.","en":"Table: the big iron block is 5 kg, the small one is 4 kg."}}),
        q("m2-kl-litre-tt5", "m2-kg-litre", 0,
          {"vi":"Xem tranh số lít nước ở hai xô. Đổ chung cả hai xô vào thùng thì được mấy lít?","en":"Look at the water in two buckets. Pour both into a tub: how many litres in all?"},
          {"vi":"16 l","en":"16 l"},
          [{"vi":"15 l","en":"15 l","loi":{"vi":"Con tách 8 thành 2 và mấy nhỉ? Con cộng lại phần sau.","en":"8 is 2 and how many? Add the second part again."}},
            {"vi":"10 l","en":"10 l","loi":{"vi":"Con đếm lại xem đổ hết xô thứ hai chưa.","en":"Count again. Has all of the second bucket gone in?"}}],
          {"vi":"Mỗi xô có 8 l nước. Đổ chung cả hai xô được 8 + 8 = 16 l.","en":"Each bucket has 8 l of water. Pouring both together makes 8 + 8 = 16 l."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"lít","en":"litres"},"hang":[{"soHinh":8,"nhan":{"vi":"Xô 1","en":"Tub 1"}},{"soHinh":8,"nhan":{"vi":"Xô 2","en":"Tub 2"}}],"alt":{"vi":"Biểu đồ tranh lượng nước (mỗi hình là 1 lít): Xô 1 có 8 hình, Xô 2 có 8 hình.","en":"Pictograph of water (each icon is 1 litre): Tub 1 has 8 icons, Tub 2 has 8 icons."}}),
        q("m2-kl-litre-tt6", "m2-kg-litre", 1,
          {"vi":"Thùng chứa nhiều nhất 25 l, đang có 9 l nước. Đổ thêm hết hai xô như bảng thì sao?","en":"A tub holds 25 l at most and has 9 l in it. Both buckets in the table are poured in. What happens?"},
          {"vi":"Tràn ra 1 l","en":"1 l spills over"},
          [{"vi":"Vừa đầy thùng","en":"It is just full","loi":{"vi":"Con cộng cả ba số lít rồi so với 25.","en":"Add all three amounts, then compare with 25."}},
            {"vi":"Vẫn chưa đầy","en":"It is not full yet","loi":{"vi":"Con xem lại đã tính cả nước có sẵn trong thùng chưa.","en":"Check again. Is the water already in the tub counted?"}}],
          {"vi":"Hai xô có 8 + 9 = 17 l. Thêm 9 l có sẵn là 26 l, nhiều hơn 25 l là 1 l.","en":"The buckets hold 8 + 9 = 17 l. With the 9 l already there, that is 26 l, 1 l more than 25."},
          {"loai":"bang","cot":[{"vi":"Xô","en":"Bucket"},{"vi":"Nước","en":"Water"}],"hang":[[{"vi":"Đỏ","en":"Red"},{"vi":"8 l","en":"8 l"}],[{"vi":"Xanh","en":"Blue"},{"vi":"9 l","en":"9 l"}]],"alt":{"vi":"Bảng: xô đỏ 8 l, xô xanh 9 l.","en":"Table: red bucket 8 l, blue bucket 9 l."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2KetHop1Drills };
})(typeof window === 'undefined' ? globalThis : window);

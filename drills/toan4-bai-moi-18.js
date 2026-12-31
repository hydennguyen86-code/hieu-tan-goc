/* Bộ luyện Toán 4 cho các bài mới, phần 18: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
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

  KL.toan4BaiMoi18Drills = [
    {
      id: "toan4-bm-giay-2", title: {"vi":"Toán 4 · Giây (thêm)","en":"Maths 4 · Seconds (more)"}, goal: GOAL,
      levels: [
        lv("m4-se-convert", "Đọc và đổi phút, giây", "Read and change minutes and seconds"),
        lv("m4-se-compare", "So sánh thời gian ngắn", "Compare short times")
      ],
      questions: [
        q("m4-se-convert-de3", "m4-seconds", 1,
          {"vi":"Biểu đồ cột ghi số giây bốn lượt nhảy dây của tổ 3. Tổ muốn tổng thời gian đủ 3 phút. Lượt thứ năm phải dài ít nhất bao nhiêu giây?","en":"The bar chart shows four skipping turns by Team 3, in seconds. The team wants 3 minutes in total. How long must the fifth turn be, at least?"},
          {"vi":"10 giây","en":"10 seconds"},
          [{"vi":"130 giây","en":"130 seconds","loi":{"vi":"Con đổi 3 phút thành 300 giây. Mỗi phút có bao nhiêu giây?","en":"You changed 3 minutes to 300 seconds. How many seconds are in one minute?"}},
            {"vi":"50 giây","en":"50 seconds","loi":{"vi":"Đó là số giây lẻ khi đổi tổng bốn lượt ra phút. Tổng ấy còn cách 3 phút bao xa?","en":"Those are the extra seconds when you change the total to minutes. How far is that total from 3 minutes?"}},
            {"vi":"20 giây","en":"20 seconds","loi":{"vi":"Con cộng lại bốn cột: ghép 45 với 35, rồi 50 với 40.","en":"Add the four bars again: pair 45 with 35, then 50 with 40."}}],
          {"vi":"Bốn lượt: 45 + 35 + 50 + 40 = 170 giây. Ba phút là 60 × 3 = 180 giây. Còn thiếu 180 − 170 = 10 giây.","en":"Four turns: 45 + 35 + 50 + 40 = 170 seconds. Three minutes is 60 × 3 = 180 seconds. 180 − 170 = 10 seconds are missing."},
          {"loai":"cot","donVi":{"vi":"giây","en":"seconds"},"vach":5,"cot":[{"so":45,"nhan":{"vi":"Lượt 1","en":"Turn 1"}},{"so":35,"nhan":{"vi":"Lượt 2","en":"Turn 2"}},{"so":50,"nhan":{"vi":"Lượt 3","en":"Turn 3"}},{"so":40,"nhan":{"vi":"Lượt 4","en":"Turn 4"}}],"alt":{"vi":"Biểu đồ cột số giây bốn lượt nhảy dây: Lượt 1 là 45, Lượt 2 là 35, Lượt 3 là 50, Lượt 4 là 40","en":"Bar chart of four skipping turns in seconds: Turn 1 is 45, Turn 2 is 35, Turn 3 is 50, Turn 4 is 40"}}),
        q("m4-se-convert-de4", "m4-seconds", 3,
          {"vi":"Kim giây chạy đúng 40 giây thì dừng ở số 3, chưa hết một vòng. Lúc bắt đầu, kim giây chỉ vào số mấy?","en":"The second hand moves for exactly 40 seconds and stops at 3. That is less than one full turn. Which number did it start at?"},
          {"vi":"Số 7","en":"Number 7"},
          [{"vi":"Số 11","en":"Number 11","loi":{"vi":"Con đếm xuôi từ số 3. Ở đây số 3 là chỗ dừng, vậy phải đếm về phía nào?","en":"You counted forward from 3. Here 3 is where it stops, so which way should you count?"}},
            {"vi":"Số 8","en":"Number 8","loi":{"vi":"Kim đi 8 khoảng là đúng. Nhưng con cần tìm chỗ bắt đầu, đếm lùi từ số 3 xem.","en":"The hand does pass 8 gaps. But you need the starting place, so count back from 3."}},
            {"vi":"Số 5","en":"Number 5","loi":{"vi":"Lúc đếm lùi, sau số 1 là số nào trên mặt đồng hồ?","en":"When you count back, which number comes after 1 on the clock face?"}}],
          {"vi":"Giữa hai số liền nhau là 5 giây, nên 40 giây là 40 : 5 = 8 khoảng. Lùi 8 khoảng từ số 3: 2, 1, 12, 11, 10, 9, 8, 7.","en":"There are 5 seconds between two numbers next to each other, so 40 seconds is 40 ÷ 5 = 8 gaps. Count back 8 gaps from 3: 2, 1, 12, 11, 10, 9, 8, 7."}),
        q("m4-se-convert-tt3", "m4-seconds", 0,
          {"vi":"Gói cơm ghi: hâm 150 giây. Màn hình lò vi sóng hiện số phút trước, số giây sau dấu hai chấm. Người lớn phải chỉnh cho màn hình hiện số nào?","en":"A pack of rice says: heat for 150 seconds. The microwave screen shows minutes, then seconds after the dots. What should a grown-up set it to show?"},
          {"vi":"2:30","en":"2:30"},
          [{"vi":"1:50","en":"1:50","loi":{"vi":"Con tách 150 thành 100 và 50. Một phút có phải 100 giây không?","en":"You split 150 into 100 and 50. Is one minute 100 seconds?"}},
            {"vi":"2:50","en":"2:50","loi":{"vi":"Hai phút là đúng. Bớt 2 phút khỏi 150 giây thì còn mấy giây?","en":"Two minutes is right. Take 2 minutes from 150 seconds. How many seconds are left?"}},
            {"vi":"1:30","en":"1:30","loi":{"vi":"Số này chỉ bằng 90 giây. Còn thiếu so với 150 giây.","en":"This is only 90 seconds. That is less than 150."}}],
          {"vi":"Hai phút là 60 × 2 = 120 giây. 150 − 120 = 30 giây. Vậy 150 giây là 2 phút 30 giây.","en":"Two minutes is 60 × 2 = 120 seconds. 150 − 120 = 30 seconds. So 150 seconds is 2 minutes 30 seconds."}),
        q("m4-se-convert-tt4", "m4-seconds", 2,
          {"vi":"Bài khởi động có 4 động tác, mỗi động tác 45 giây, cả bài dài 3 phút. Nếu mỗi động tác rút ngắn 10 giây thì cả bài dài bao lâu?","en":"A warm-up has 4 moves of 45 seconds each, 3 minutes in all. If each move is 10 seconds shorter, how long is the warm-up?"},
          {"vi":"2 phút 20 giây","en":"2 minutes 20 seconds"},
          [{"vi":"2 phút 50 giây","en":"2 minutes 50 seconds","loi":{"vi":"Con mới bớt 10 giây một lần. Có mấy động tác được rút ngắn?","en":"You took off 10 seconds only once. How many moves get shorter?"}},
            {"vi":"1 phút 40 giây","en":"1 minute 40 seconds","loi":{"vi":"Tổng 140 giây là đúng. Nhưng một phút có phải 100 giây không?","en":"A total of 140 seconds is right. But is one minute 100 seconds?"}},
            {"vi":"2 phút 40 giây","en":"2 minutes 40 seconds","loi":{"vi":"Con bớt 40 giây khỏi 3 phút chưa đúng. 180 − 40 bằng mấy?","en":"Taking 40 seconds from 3 minutes went wrong. What is 180 − 40?"}}],
          {"vi":"Mỗi động tác còn 45 − 10 = 35 giây, 4 động tác là 35 × 4 = 140 giây. 140 = 60 × 2 + 20.","en":"Each move is now 45 − 10 = 35 seconds, so 4 moves take 35 × 4 = 140 seconds. 140 = 60 × 2 + 20."}),
        q("m4-se-compare-de3", "m4-seconds", 2,
          {"vi":"Bảng ghi thời gian hai lượt chạy tiếp sức của ba đội. Đội nhanh nhất về trước đội chậm nhất bao nhiêu giây?","en":"The table shows the two relay legs of three teams. How many seconds ahead of the slowest team is the fastest team?"},
          {"vi":"6 giây","en":"6 seconds"},
          [{"vi":"3 giây","en":"3 seconds","loi":{"vi":"Con đang so với đội về nhì. Con xếp lại ba tổng thời gian.","en":"You compared with the team in second place. Put the three totals in order again."}},
            {"vi":"16 giây","en":"16 seconds","loi":{"vi":"Con chỉ so lượt 2. Mỗi đội chạy mấy lượt?","en":"You compared leg 2 only. How many legs does each team run?"}},
            {"vi":"10 giây","en":"10 seconds","loi":{"vi":"Con chỉ so lượt 1. Cộng cả hai lượt của từng đội rồi so.","en":"You compared leg 1 only. Add both legs for each team, then compare."}}],
          {"vi":"Đổi 1 phút = 60 giây. Đội A: 55 + 60 = 115 giây. Đội B: 50 + 68 = 118 giây. Đội C: 60 + 52 = 112 giây. 118 − 112 = 6 giây.","en":"Change 1 minute to 60 seconds. Team A: 55 + 60 = 115. Team B: 50 + 68 = 118. Team C: 60 + 52 = 112. 118 − 112 = 6 seconds."},
          {"loai":"bang","cot":[{"vi":"Đội","en":"Team"},{"vi":"Lượt 1","en":"Leg 1"},{"vi":"Lượt 2","en":"Leg 2"}],"hang":[[{"vi":"Đội A","en":"Team A"},{"vi":"55 giây","en":"55 s"},{"vi":"1 phút","en":"1 min"}],[{"vi":"Đội B","en":"Team B"},{"vi":"50 giây","en":"50 s"},{"vi":"68 giây","en":"68 s"}],[{"vi":"Đội C","en":"Team C"},{"vi":"1 phút","en":"1 min"},{"vi":"52 giây","en":"52 s"}]],"alt":{"vi":"Bảng chạy tiếp sức: Đội A 55 giây và 1 phút; Đội B 50 giây và 68 giây; Đội C 1 phút và 52 giây","en":"Relay table: Team A 55 s and 1 min; Team B 50 s and 68 s; Team C 1 min and 52 s"}}),
        q("m4-se-compare-de4", "m4-seconds", 0,
          {"vi":"Bốn bạn nhắm mắt, giơ tay khi đoán vừa đúng 1 phút. Bảng ghi thời gian thật lúc mỗi bạn giơ tay. Ai đoán gần đúng nhất?","en":"Four children close their eyes and raise a hand when they think 1 minute has passed. The table shows the real times. Whose guess is closest?"},
          {"vi":"Bạn Chi","en":"Chi"},
          [{"vi":"Bạn An","en":"An","loi":{"vi":"An giơ tay sớm mấy giây? Con tính cả những bạn giơ tay muộn nữa.","en":"How many seconds early was An? Check the ones who were late too."}},
            {"vi":"Bạn Bình","en":"Binh","loi":{"vi":"Bình giơ tay muộn mấy giây? Còn bạn nào lệch ít hơn không?","en":"How many seconds late was Binh? Was anyone nearer than that?"}},
            {"vi":"Bạn Dung","en":"Dung","loi":{"vi":"Con tính 60 trừ số giây của Dung. Lệch nhiều hay ít?","en":"Take Dung’s seconds away from 60. Is the gap big or small?"}}],
          {"vi":"1 phút là 60 giây. An sớm 8 giây, Bình muộn 9 giây, Chi muộn 6 giây, Dung sớm 12 giây. Chi lệch ít nhất.","en":"1 minute is 60 seconds. An was 8 seconds early, Binh 9 late, Chi 6 late, Dung 12 early. Chi has the smallest gap."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Giơ tay lúc","en":"Hand up at"}],"hang":[["An",{"vi":"52 giây","en":"52 s"}],[{"vi":"Bình","en":"Binh"},{"vi":"1 phút 9 giây","en":"1 min 9 s"}],["Chi",{"vi":"66 giây","en":"66 s"}],["Dung",{"vi":"48 giây","en":"48 s"}]],"alt":{"vi":"Bảng: An 52 giây; Bình 1 phút 9 giây; Chi 66 giây; Dung 48 giây.","en":"Table: An 52 seconds; Binh 1 minute 9 seconds; Chi 66 seconds; Dung 48 seconds."}}),
        q("m4-se-compare-tt3", "m4-seconds", 3,
          {"vi":"Bảng ghi thời gian ba việc bố làm. Trong lúc ấm điện tự đun nước, bố lau bàn rồi xếp cốc. Bật ấm xong là bố làm ngay. Ít nhất bao lâu thì xong cả ba việc?","en":"The table shows how long three jobs take. While the electric kettle heats by itself, Dad wipes the table, then sets out cups. Dad starts at once. What is the shortest time for all three jobs?"},
          {"vi":"110 giây","en":"110 seconds"},
          [{"vi":"185 giây","en":"185 seconds","loi":{"vi":"Con cộng cả ba việc. Lúc ấm đang đun, bố có phải đứng chờ không?","en":"You added all three jobs. Does Dad have to stand and wait while the kettle heats?"}},
            {"vi":"75 giây","en":"75 seconds","loi":{"vi":"Lau bàn, xếp cốc xong rồi, nhưng nước sôi chưa?","en":"The table and cups are done, but is the water ready?"}},
            {"vi":"150 giây","en":"150 seconds","loi":{"vi":"Con đọc 1 phút 50 giây như số 150. Con đổi lại 1 phút xem.","en":"You read 1 minute 50 seconds as 150. Change the 1 minute again."}}],
          {"vi":"Đun nước: 60 + 50 = 110 giây. Lau bàn và xếp cốc: 45 + 30 = 75 giây, xong trước khi nước sôi. Vậy chỉ cần thời gian đun nước.","en":"Heating water: 60 + 50 = 110 seconds. Table and cups: 45 + 30 = 75 seconds, done before the water is hot. So only the heating time counts."},
          {"loai":"bang","cot":[{"vi":"Việc","en":"Job"},{"vi":"Thời gian","en":"Time"}],"hang":[[{"vi":"Đun nước","en":"Heat water"},{"vi":"1 phút 50 giây","en":"1 min 50 s"}],[{"vi":"Lau bàn","en":"Wipe table"},{"vi":"45 giây","en":"45 s"}],[{"vi":"Xếp cốc","en":"Set out cups"},{"vi":"30 giây","en":"30 s"}]],"alt":{"vi":"Bảng: đun nước 1 phút 50 giây; lau bàn 45 giây; xếp cốc 30 giây.","en":"Table: heat water 1 minute 50 seconds; wipe table 45 seconds; set out cups 30 seconds."}}),
        q("m4-se-compare-tt4", "m4-seconds", 1,
          {"vi":"Biểu đồ tranh ghi số lần nhảy tại chỗ của hai bạn trong 15 giây. Nếu cứ nhảy đều như thế đủ 1 phút thì Quân hơn Tú bao nhiêu lần nhảy?","en":"The picture graph shows how many jumps two children do in 15 seconds. If they keep the same pace for 1 minute, how many more jumps does Quan do than Tu?"},
          {"vi":"16 lần","en":"16 jumps"},
          [{"vi":"4 lần","en":"4 jumps","loi":{"vi":"Đó là phần hơn trong 15 giây. Một phút có mấy lần 15 giây?","en":"That is the gap in 15 seconds. How many times does 15 seconds fit in a minute?"}},
            {"vi":"1 lần","en":"1 jump","loi":{"vi":"Con đếm hơn nhau mấy hình. Mỗi hình là bao nhiêu lần nhảy?","en":"You counted how many more pictures. How many jumps does one picture stand for?"}},
            {"vi":"80 lần","en":"80 jumps","loi":{"vi":"Đó là số lần nhảy của riêng Quân trong 1 phút. Câu hỏi hỏi gì?","en":"That is Quan’s own number of jumps in 1 minute. What does the question ask?"}}],
          {"vi":"Trong 15 giây: Quân nhảy 5 × 4 = 20 lần, Tú nhảy 4 × 4 = 16 lần, hơn 4 lần. 1 phút gấp 4 lần 15 giây nên hơn 4 × 4 lần.","en":"In 15 seconds Quan does 5 × 4 = 20 and Tu does 4 × 4 = 16, so 4 more. 1 minute is 4 times 15 seconds, so 4 × 4 more."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"lần nhảy","en":"jumps"},"hang":[{"soHinh":5,"nhan":{"vi":"Quân","en":"Quan"}},{"soHinh":4,"nhan":{"vi":"Tú","en":"Tu"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 4 lần nhảy trong 15 giây: Quân 5 hình, Tú 4 hình.","en":"Picture graph, each picture is 4 jumps in 15 seconds: Quan 5 pictures, Tu 4 pictures."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi18Drills };
})(typeof window === 'undefined' ? globalThis : window);

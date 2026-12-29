/* Bộ luyện Toán 2 cho các bài mới, phần 8: 8 kĩ năng, mỗi kĩ năng thêm 4 câu (de3 đọc hình rồi nghĩ, de4 nghĩ ngược hoặc chọn, tt3 đời thực, tt4 đổi một điều hoặc xét lời bạn), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-bai-moi-8.test.js.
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
      var need = h.cot.map(function (c, i) { return Math.max.apply(null, [long(c)].concat(h.hang.map(function (r) { return long(r[i]); }))) * 13 + 16; });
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
    },
    'truc': function (h) {
      var n = (h.den - h.tu) * h.chia, x0 = 30, u = 340 / n, y = 66, s = ln(14, y, 384, y, INK, 2.5) + poly([[382, y - 7], [382, y + 7], [394, y]], INK), i, big, v;
      for (i = 0; i <= n; i++) {
        big = i % h.chia === 0; s += ln(x0 + i * u, y - (big ? 11 : 6), x0 + i * u, y + (big ? 11 : 6), INK, big ? 3 : 1.5, ' data-tick="' + i + '"');
        if (big) { v = h.tu + i / h.chia; s += tx(x0 + i * u, y + 36, v < 0 ? '−' + (-v) : String(v)); }
      }
      h.diem.forEach(function (d) { s += dot(x0 + d.vach * u, y, 6, RED, ' data-part="point"') + sw(x0 + d.vach * u, y - 20, d.nhan); });
      return [120, s];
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

  var KIND = { de3: 'explain', de4: 'compute', tt3: 'real-world', tt4: 'what-if' };
  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: KIND[id.slice(-3)], level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và xem lại lời một bạn.', en: 'Four questions per skill: understand, use, real life, and check a friend’s idea.' };

  KL.toan2BaiMoi8Drills = [
    {
      id: "toan2-bm-tia-so-2", title: {"vi":"Toán 2 · Luyện tia số, số liền trước, số liền sau (thêm)","en":"Maths 2 · Practise number lines, just before, just after (more)"}, goal: GOAL,
      levels: [
        lv("m2-nl-read", "Đọc tia số: xem mỗi vạch hơn nhau mấy, bên phải lớn hơn", "Reading number lines: find the step, right means larger"),
        lv("m2-nl-next", "Tìm số liền trước, số liền sau", "Finding the numbers just before and just after")
      ],
      questions: [
        q("m2-nl-read-de3", "m2-number-line", 1,
          {"vi":"Các số trên tia số cách đều nhau. Hai số bị che là số nào?","en":"The numbers on this number line go up by the same step. Which two are hidden?"},
          {"vi":"20 và 25","en":"20 and 25"},
          [{"vi":"16 và 17","en":"16 and 17","loi":{"vi":"Con đếm thêm 1. Sau 17 thêm 1 nữa có tới 30 không?","en":"You counted on by 1. Does one more after 17 reach 30?"}},
            {"vi":"18 và 21","en":"18 and 21","loi":{"vi":"Con đếm thêm 3. Sau 21 thêm 3 nữa có tới 30 không?","en":"You counted on by 3. Does 3 more after 21 reach 30?"}}],
          {"vi":"Từ 15 tới 30 có 3 bước đều nhau. Mỗi bước thêm 5: 15, 20, 25, 30.","en":"From 15 to 30 there are 3 equal steps. Each step adds 5: 15, 20, 25, 30."},
          {"loai":"day","o":[{"vi":"15","en":"15"},{"vi":"?","en":"?"},{"vi":"?","en":"?"},{"vi":"30","en":"30"}],"alt":{"vi":"Bốn số cách đều trên tia số: 15, hai số bị che, rồi 30.","en":"Four numbers with equal steps: 15, two hidden numbers, then 30."}}),
        q("m2-nl-read-de4", "m2-number-line", 0,
          {"vi":"Tia số này đếm thêm 5 và còn dài nữa. Số nào không nằm đúng vạch?","en":"This number line goes up in fives and keeps going. Which number is not on a mark?"},
          {"vi":"Số 32","en":"32"},
          [{"vi":"Số 35","en":"35","loi":{"vi":"Con đếm thêm 5 tiếp từ 15. Có gặp số này không?","en":"Count on in fives from 15. Do you meet this number?"}},
            {"vi":"Số 40","en":"40","loi":{"vi":"Con đếm tiếp: 25, 30… Có tới số này không?","en":"Keep counting: 25, 30… Do you reach this number?"}}],
          {"vi":"Đếm thêm 5: 20, 25, 30, 35, 40. Số 32 rơi vào giữa 30 và 35.","en":"Count in fives: 20, 25, 30, 35, 40. The number 32 falls between 30 and 35."},
          {"loai":"day","o":[{"vi":"0","en":"0"},{"vi":"5","en":"5"},{"vi":"10","en":"10"},{"vi":"15","en":"15"}],"alt":{"vi":"Bốn số đầu của tia số: 0, 5, 10, 15.","en":"The first four numbers on the line: 0, 5, 10, 15."}}),
        q("m2-nl-read-tt3", "m2-number-line", 2,
          {"vi":"Ếch ở vạch A nhảy tới vạch B, mỗi lần nhảy qua 1 đơn vị. Ếch nhảy mấy lần?","en":"A frog jumps from mark A to mark B. Each jump is 1 unit. How many jumps?"},
          {"vi":"7 lần","en":"7 jumps"},
          [{"vi":"8 lần","en":"8 jumps","loi":{"vi":"Con đếm cả vạch ếch đang đứng. Lúc đứng yên có phải là nhảy không?","en":"You counted the mark where the frog starts. Is standing still a jump?"}},
            {"vi":"9 lần","en":"9 jumps","loi":{"vi":"Con đếm từ vạch đầu của tia số. Ếch bắt đầu ở đâu?","en":"You counted from the first mark. Where does the frog start?"}}],
          {"vi":"A ở 32, B ở 39. Từ 32 nhảy tới 39 là 39 − 32 = 7 lần.","en":"A is at 32 and B is at 39. From 32 to 39 is 39 − 32 = 7 jumps."},
          {"loai":"truc","tu":30,"den":40,"chia":1,"diem":[{"vach":2,"nhan":{"vi":"A","en":"A"}},{"vach":9,"nhan":{"vi":"B","en":"B"}}],"alt":{"vi":"Tia số từ 30 đến 40, vạch A ở 32, vạch B ở 39.","en":"A number line from 30 to 40, with A at 32 and B at 39."}}),
        q("m2-nl-read-tt4", "m2-number-line", 2,
          {"vi":"Hà nói: “Ở hai tia số này, số ngay sau 20 khác nhau.” Hà nói đúng không?","en":"Ha says: “On these two number lines, the number just after 20 is different.” Is Ha right?"},
          {"vi":"Đúng, là 22 và 30","en":"Yes, 22 and 30"},
          [{"vi":"Sai, đều là số 21","en":"No, both are 21","loi":{"vi":"Mỗi tia số đếm thêm mấy? Con xem hai số đứng cạnh nhau.","en":"What does each line count on by? Look at two numbers side by side."}},
            {"vi":"Sai, đều là số 22","en":"No, both are 22","loi":{"vi":"Tia thứ hai đi từ 10 tới 20 là thêm mấy?","en":"On the second line, how much is added from 10 to 20?"}}],
          {"vi":"Tia 1 đếm thêm 2 nên sau 20 là 22. Tia 2 đếm thêm 10 nên sau 20 là 30.","en":"Line 1 counts in twos, so 22 comes after 20. Line 2 counts in tens, so 30 comes after 20."},
          {"loai":"bang","cot":[{"vi":"Tia số","en":"Line"},{"vi":"Các số","en":"Numbers"}],"hang":[[{"vi":"Tia 1","en":"Line 1"},"16, 18, 20, ?"],[{"vi":"Tia 2","en":"Line 2"},"0, 10, 20, ?"]],"alt":{"vi":"Bảng: tia 1 có 16, 18, 20 và một số chưa biết; tia 2 có 0, 10, 20 và một số chưa biết.","en":"Table: line 1 has 16, 18, 20 and an unknown number; line 2 has 0, 10, 20 and an unknown number."}}),
        q("m2-nl-next-de3", "m2-number-line", 0,
          {"vi":"Số ở vạch M liền sau 48. Nó liền trước số nào?","en":"The number at M is just after 48. Which number is it just before?"},
          {"vi":"Số 50","en":"50"},
          [{"vi":"Số 49","en":"49","loi":{"vi":"Đó là số ở vạch M. Đi thêm một bước sang phải thì tới đâu?","en":"That is the number at M. Where is one step to the right?"}},
            {"vi":"Số 47","en":"47","loi":{"vi":"Con đi sang trái rồi. M đứng trước số ở bên nào?","en":"You went left. On which side is the number that comes after M?"}}],
          {"vi":"Vạch M là số 49. Ngay sau 49 là 50, nên 49 liền trước 50.","en":"M is at 49. Just after 49 comes 50, so 49 is just before 50."},
          {"loai":"truc","tu":45,"den":55,"chia":1,"diem":[{"vach":4,"nhan":{"vi":"M","en":"M"}}],"alt":{"vi":"Tia số từ 45 đến 55, vạch M ngay sau vạch 48.","en":"A number line from 45 to 55, with M just after 48."}}),
        q("m2-nl-next-de4", "m2-number-line", 1,
          {"vi":"Cần thêm một thẻ để có bốn số liền nhau. Thẻ đó ghi số nào?","en":"One more card makes four numbers in a row. Which number is on it?"},
          {"vi":"Số 39","en":"39"},
          [{"vi":"Số 42","en":"42","loi":{"vi":"Con xếp 38, 40, 41, 42. Giữa 38 và 40 có hở chỗ nào không?","en":"Put 38, 40, 41, 42 in order. Is there a gap between 38 and 40?"}},
            {"vi":"Số 37","en":"37","loi":{"vi":"Con xếp 37, 38, 40, 41 rồi đếm to. Có bị nhảy cóc không?","en":"Put 37, 38, 40, 41 in order and count aloud. Do you skip one?"}}],
          {"vi":"Xếp lại: 38, ?, 40, 41. Liền sau 38 và liền trước 40 là 39.","en":"In order: 38, ?, 40, 41. The number just after 38 and just before 40 is 39."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Số","en":"Number"}],"hang":[["A","41"],["B","38"],["C","40"]],"alt":{"vi":"Bảng ba thẻ: thẻ A ghi 41, thẻ B ghi 38, thẻ C ghi 40.","en":"Table of three cards: card A is 41, card B is 38, card C is 40."}}),
        q("m2-nl-next-tt3", "m2-number-line", 1,
          {"vi":"Quầy đang gọi số 47, rồi gọi lần lượt. Mấy người được gọi trước Nam nữa?","en":"The desk is calling 47, then goes on one by one. How many more people are called before Nam?"},
          {"vi":"2 người","en":"2 people"},
          [{"vi":"3 người","en":"3 people","loi":{"vi":"Con đếm cả Nam rồi. Chỉ đếm những người được gọi trước Nam thôi.","en":"You counted Nam too. Count only the people called before Nam."}},
            {"vi":"5 người","en":"5 people","loi":{"vi":"Con đếm từ vạch đầu tia số. Quầy đang gọi tới số nào?","en":"You counted from the first mark. Which number is the desk calling now?"}}],
          {"vi":"Nam cầm số 50. Sau số 47 là 48, 49 rồi mới tới 50. Có 2 người trước Nam.","en":"Nam has number 50. After 47 come 48 and 49, then 50. So 2 people go before Nam."},
          {"loai":"truc","tu":45,"den":55,"chia":1,"diem":[{"vach":2,"nhan":{"vi":"Gọi","en":"Now"}},{"vach":5,"nhan":{"vi":"Nam","en":"Nam"}}],"alt":{"vi":"Tia số từ 45 đến 55: đang gọi số 47, Nam cầm số 50.","en":"A number line from 45 to 55: the desk is calling 47, Nam has 50."}}),
        q("m2-nl-next-tt4", "m2-number-line", 0,
          {"vi":"Tú nghĩ một số. Số liền trước của số đó là 34. Vậy số liền sau của nó là số nào?","en":"Tu thinks of a number. Just before it is 34. What is just after it?"},
          {"vi":"Số 36","en":"36"},
          [{"vi":"Số 35","en":"35","loi":{"vi":"Đó là số Tú nghĩ. Câu hỏi hỏi số đứng sau nó cơ.","en":"That is Tu’s number. The question asks what comes after it."}},
            {"vi":"Số 33","en":"33","loi":{"vi":"Con đi lùi rồi. Số Tú nghĩ lớn hơn hay bé hơn 34?","en":"You went back. Is Tu’s number bigger or smaller than 34?"}}],
          {"vi":"Liền sau 34 là 35, đó là số Tú nghĩ. Liền sau 35 là 36.","en":"Just after 34 is 35, so that is Tu’s number. Just after 35 is 36."})
      ]
    },
    {
      id: "toan2-bm-ten-goi-2", title: {"vi":"Toán 2 · Luyện tổng, hiệu và tên gọi các số (thêm)","en":"Maths 2 · Practise sums, differences and their parts (more)"}, goal: GOAL,
      levels: [
        lv("m2-sp-sum", "Dùng đúng tên số hạng và tổng", "Using the names addend and sum"),
        lv("m2-sp-diff", "Dùng đúng tên số bị trừ, số trừ và hiệu", "Using the names minuend, subtrahend and difference")
      ],
      questions: [
        q("m2-sp-sum-de3", "m2-sum-parts", 2,
          {"vi":"Hai thẻ nào ghi hai số hạng có tổng là 50?","en":"Which two cards add up to 50?"},
          {"vi":"Thẻ A và thẻ C","en":"Cards A and C"},
          [{"vi":"Thẻ B và thẻ D","en":"Cards B and D","loi":{"vi":"Con cộng hàng đơn vị trước: 4 và 8 được mấy?","en":"Add the ones first. What do 4 and 8 make?"}},
            {"vi":"Thẻ A và thẻ D","en":"Cards A and D","loi":{"vi":"Con cộng 18 với 28 lại lần nữa. Có tròn chục không?","en":"Add 18 and 28 again. Do you get a full ten?"}}],
          {"vi":"18 + 32 = 50. Hàng đơn vị 8 và 2 gộp thành 1 chục tròn.","en":"18 + 32 = 50. The ones, 8 and 2, make a full ten."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Số","en":"Number"}],"hang":[["A","18"],["B","24"],["C","32"],["D","28"]],"alt":{"vi":"Bảng bốn thẻ: A ghi 18, B ghi 24, C ghi 32, D ghi 28.","en":"Table of four cards: A is 18, B is 24, C is 32, D is 28."}}),
        q("m2-sp-sum-de4", "m2-sum-parts", 2,
          {"vi":"Bảng cho biết tổng và một số hạng. Số hạng kia là số nào?","en":"The table gives the total and one part. What is the other part?"},
          {"vi":"Số 42","en":"42"},
          [{"vi":"Số 88","en":"88","loi":{"vi":"Con cộng hai số trong bảng. Một số hạng có lớn hơn tổng được không?","en":"You added both numbers. Can one part be bigger than the total?"}},
            {"vi":"Số 32","en":"32","loi":{"vi":"Con lấy số này cộng với 23 thử xem. Có ra tổng không?","en":"Add this number to 23. Do you get the total?"}}],
          {"vi":"Tổng bớt đi số hạng đã biết: 65 − 23 = 42. Thử lại: 23 + 42 = 65.","en":"Take the part you know from the total: 65 − 23 = 42. Check: 23 + 42 = 65."},
          {"loai":"bang","cot":[{"vi":"Tên gọi","en":"Name"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Số hạng","en":"Part"},"23"],[{"vi":"Số hạng","en":"Part"},"?"],[{"vi":"Tổng","en":"Total"},"65"]],"alt":{"vi":"Bảng: một số hạng là 23, số hạng kia chưa biết, tổng là 65.","en":"Table: one part is 23, the other part is unknown, the total is 65."}}),
        q("m2-sp-sum-tt3", "m2-sum-parts", 0,
          {"vi":"Hai tổ gom vỏ lon như biểu đồ. Cần thêm mấy vỏ nữa để tổng là 70?","en":"Two teams collect cans, as the chart shows. How many more make a total of 70?"},
          {"vi":"10 vỏ","en":"10 cans"},
          [{"vi":"35 vỏ","en":"35 cans","loi":{"vi":"Con mới tính với một tổ. Tổng là của mấy tổ?","en":"You used only one team. How many teams are in the total?"}},
            {"vi":"60 vỏ","en":"60 cans","loi":{"vi":"Đó là số vỏ hai tổ đang có. Còn thiếu mấy vỏ nữa?","en":"That is what both teams have now. How many are still missing?"}}],
          {"vi":"Tổng bây giờ là 25 + 35 = 60 vỏ. Cần thêm 70 − 60 = 10 vỏ.","en":"The total now is 25 + 35 = 60 cans. They need 70 − 60 = 10 more."},
          {"loai":"cot","donVi":{"vi":"vỏ","en":"cans"},"vach":5,"cot":[{"so":25,"nhan":{"vi":"Tổ 1","en":"Team 1"}},{"so":35,"nhan":{"vi":"Tổ 2","en":"Team 2"}}],"alt":{"vi":"Biểu đồ cột: tổ 1 có 25 vỏ lon, tổ 2 có 35 vỏ lon.","en":"Bar chart: team 1 has 25 cans, team 2 has 35 cans."}}),
        q("m2-sp-sum-tt4", "m2-sum-parts", 1,
          {"vi":"25 + 14 = 39. Nếu số hạng 25 thêm 3, số hạng 14 bớt 3 thì tổng thế nào?","en":"25 + 14 = 39. If 25 goes up by 3 and 14 goes down by 3, what is the total?"},
          {"vi":"Vẫn là 39","en":"Still 39"},
          [{"vi":"Thành 42","en":"Now 42","loi":{"vi":"Một số thêm 3. Còn số kia thì sao?","en":"One number goes up by 3. What about the other one?"}},
            {"vi":"Thành 36","en":"Now 36","loi":{"vi":"Một số bớt 3. Còn số kia thì sao?","en":"One number goes down by 3. What about the other one?"}}],
          {"vi":"Bên này thêm 3, bên kia bớt 3. 28 + 11 = 39, tổng không đổi.","en":"One side gets 3 more and the other 3 fewer. 28 + 11 = 39, so the total stays the same."}),
        q("m2-sp-diff-de3", "m2-sum-parts", 1,
          {"vi":"Hai thẻ nào có hiệu bằng nhau?","en":"Which two cards have the same difference?"},
          {"vi":"Thẻ A và thẻ B","en":"Cards A and B"},
          [{"vi":"Thẻ A và thẻ C","en":"Cards A and C","loi":{"vi":"Con tính hiệu ở từng thẻ, viết ra giấy rồi so.","en":"Work out each card on paper, then compare."}},
            {"vi":"Thẻ B và thẻ C","en":"Cards B and C","loi":{"vi":"Con trừ hàng đơn vị, rồi hàng chục của từng thẻ xem.","en":"Take away the ones, then the tens, on each card."}}],
          {"vi":"46 − 25 = 21 và 58 − 37 = 21. Còn 64 − 31 = 33.","en":"46 − 25 = 21 and 58 − 37 = 21. But 64 − 31 = 33."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Phép trừ","en":"Take away"}],"hang":[["A","46 − 25"],["B","58 − 37"],["C","64 − 31"]],"alt":{"vi":"Bảng ba thẻ: A là 46 − 25, B là 58 − 37, C là 64 − 31.","en":"Table of three cards: A is 46 − 25, B is 58 − 37, C is 64 − 31."}}),
        q("m2-sp-diff-de4", "m2-sum-parts", 0,
          {"vi":"Bảng cho biết số trừ và hiệu. Số bị trừ là số nào?","en":"The table gives the number taken away and the difference. What was the first number?"},
          {"vi":"Số 59","en":"59"},
          [{"vi":"Số 11","en":"11","loi":{"vi":"Con thử lấy số này trừ đi 24. Có trừ được không?","en":"Try taking 24 from this number. Can you do it?"}},
            {"vi":"Số 49","en":"49","loi":{"vi":"Con lấy số này trừ 24 thử xem. Hiệu có đúng như bảng không?","en":"Take 24 from this number. Is the difference the one in the table?"}}],
          {"vi":"Gộp hiệu với số trừ thì được số bị trừ: 35 + 24 = 59. Thử lại: 59 − 24 = 35.","en":"Put the difference and the number taken away together: 35 + 24 = 59. Check: 59 − 24 = 35."},
          {"loai":"bang","cot":[{"vi":"Tên gọi","en":"Name"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Số bị trừ","en":"First number"},"?"],[{"vi":"Số trừ","en":"Taken away"},"24"],[{"vi":"Hiệu","en":"Difference"},"35"]],"alt":{"vi":"Bảng: số bị trừ chưa biết, số trừ là 24, hiệu là 35.","en":"Table: first number unknown, taken away 24, difference 35."}}),
        q("m2-sp-diff-tt3", "m2-sum-parts", 2,
          {"vi":"Lan cắt bớt 5 cm ở băng đỏ. Bây giờ hiệu độ dài hai băng là mấy?","en":"Lan cuts 5 cm off the red strip. What is the difference between the two strips now?"},
          {"vi":"10 cm","en":"10 cm"},
          [{"vi":"15 cm","en":"15 cm","loi":{"vi":"Đó là hiệu lúc chưa cắt. Băng đỏ bây giờ dài mấy?","en":"That is the difference before the cut. How long is the red strip now?"}},
            {"vi":"20 cm","en":"20 cm","loi":{"vi":"Cắt bớt thì băng đỏ dài ra hay ngắn đi?","en":"After the cut, is the red strip longer or shorter?"}}],
          {"vi":"Băng đỏ còn 45 − 5 = 40 cm. Hiệu bây giờ là 40 − 30 = 10 cm.","en":"The red strip is now 45 − 5 = 40 cm. The difference is 40 − 30 = 10 cm."},
          {"loai":"cot","donVi":{"vi":"cm","en":"cm"},"vach":5,"cot":[{"so":45,"nhan":{"vi":"Băng đỏ","en":"Red"}},{"so":30,"nhan":{"vi":"Băng xanh","en":"Blue"}}],"alt":{"vi":"Biểu đồ cột trước khi cắt: băng đỏ 45 cm, băng xanh 30 cm.","en":"Bar chart before the cut: red strip 45 cm, blue strip 30 cm."}}),
        q("m2-sp-diff-tt4", "m2-sum-parts", 2,
          {"vi":"Bình nói: “50 trừ nhiều hơn thì hiệu lớn hơn.” Nhìn hai phép trừ, Bình đúng không?","en":"Binh says: “Take more from 50 and the difference is bigger.” Look at the two sums. Is Binh right?"},
          {"vi":"Sai, hiệu bé đi","en":"No, it gets smaller"},
          [{"vi":"Đúng, hiệu lớn lên","en":"Yes, it gets bigger","loi":{"vi":"Có 50 viên bi, cho đi càng nhiều thì còn lại thế nào?","en":"You have 50 marbles. If you give away more, what is left?"}},
            {"vi":"Sai, hiệu không đổi","en":"No, it stays the same","loi":{"vi":"Con tính phép trừ thứ hai rồi so với 40.","en":"Work out the second one, then compare it with 40."}}],
          {"vi":"50 − 10 = 40, còn 50 − 15 = 35. Bớt đi nhiều hơn thì còn lại ít hơn.","en":"50 − 10 = 40, but 50 − 15 = 35. When you take more away, less is left."},
          {"loai":"day","o":[{"vi":"50 − 10 = 40","en":"50 − 10 = 40"},{"vi":"50 − 15 = ?","en":"50 − 15 = ?"}],"alt":{"vi":"Hai phép trừ: 50 − 10 = 40; 50 − 15 chưa có kết quả.","en":"Two sums: 50 − 10 = 40; 50 − 15 has no answer yet."}})
      ]
    },
    {
      id: "toan2-bm-nhan-chia-2", title: {"vi":"Toán 2 · Luyện nhân, chia bảng 2 và bảng 5 (thêm)","en":"Maths 2 · Practise the 2 and 5 times tables (more)"}, goal: GOAL,
      levels: [
        lv("m2-tm-mul", "Hiểu phép nhân, dùng bảng 2 và bảng 5", "Understanding multiplication, using the 2s and 5s"),
        lv("m2-tm-div", "Chia đều và chia theo nhóm 2, nhóm 5", "Sharing equally and grouping by 2 or 5")
      ],
      questions: [
        q("m2-tm-mul-de3", "m2-times-2-5", 0,
          {"vi":"Mỗi hình là 5 ngôi sao. Tổ 2 có nhiều hơn tổ 1 mấy ngôi sao?","en":"Each picture is 5 stars. How many more stars does team 2 have than team 1?"},
          {"vi":"10 ngôi sao","en":"10 stars"},
          [{"vi":"2 ngôi sao","en":"2 stars","loi":{"vi":"Con đếm hơn mấy hình. Mỗi hình là mấy ngôi sao?","en":"You counted how many more pictures. How many stars is each picture?"}},
            {"vi":"30 ngôi sao","en":"30 stars","loi":{"vi":"Đó là sao của một tổ thôi. Câu hỏi so hai tổ mà.","en":"That is just one team. The question compares two teams."}}],
          {"vi":"Tổ 2 hơn 2 hình. Mỗi hình 5 ngôi sao nên hơn 5 × 2 = 10 ngôi sao.","en":"Team 2 has 2 more pictures. Each is 5 stars, so 5 × 2 = 10 more stars."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"ngôi sao","en":"stars"},"hang":[{"soHinh":4,"nhan":{"vi":"Tổ 1","en":"Team 1"}},{"soHinh":6,"nhan":{"vi":"Tổ 2","en":"Team 2"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 5 ngôi sao: tổ 1 có 4 hình, tổ 2 có 6 hình.","en":"Picture graph, each picture is 5 stars: team 1 has 4, team 2 has 6."}}),
        q("m2-tm-mul-de4", "m2-times-2-5", 1,
          {"vi":"Bảng ghi số quả trên từng đĩa. Đĩa của bạn nào viết được thành 5 × 3?","en":"The table shows the fruit on each plate. Whose plates can you write as 5 × 3?"},
          {"vi":"Đĩa của Chi","en":"Chi’s plates"},
          [{"vi":"Đĩa của An","en":"An’s plates","loi":{"vi":"Có mấy đĩa? Mỗi đĩa có 5 quả không?","en":"How many plates are there? Does each have 5?"}},
            {"vi":"Đĩa của Bình","en":"Binh’s plates","loi":{"vi":"Con xem từng đĩa. Đĩa nào cũng như nhau chưa?","en":"Look at each plate. Are they all the same?"}}],
          {"vi":"5 × 3 là 5 được lấy 3 lần: 5 + 5 + 5. Ba đĩa phải bằng nhau.","en":"5 × 3 means 5 taken 3 times: 5 + 5 + 5. All three plates must be equal."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Các đĩa","en":"Plates"}],"hang":[["An",{"vi":"5 và 3","en":"5 and 3"}],[{"vi":"Bình","en":"Binh"},{"vi":"5, 5 và 4","en":"5, 5 and 4"}],["Chi",{"vi":"5, 5 và 5","en":"5, 5 and 5"}]],"alt":{"vi":"Bảng số quả trên đĩa: An 5 và 3; Bình 5, 5 và 4; Chi 5, 5 và 5.","en":"Table of fruit on plates: An 5 and 3; Binh 5, 5 and 4; Chi 5, 5 and 5."}}),
        q("m2-tm-mul-tt3", "m2-times-2-5", 1,
          {"vi":"Mỗi hình là một con gà, có 2 chân. Cả đàn có mấy chân?","en":"Each picture is one hen with 2 legs. How many legs are there in all?"},
          {"vi":"16 chân","en":"16 legs"},
          [{"vi":"8 chân","en":"8 legs","loi":{"vi":"Đó là số con gà. Mỗi con có mấy chân?","en":"That is the number of hens. How many legs does each have?"}},
            {"vi":"12 chân","en":"12 legs","loi":{"vi":"Con mới tính gà nâu. Còn gà trắng nữa.","en":"You counted only the brown hens. What about the white ones?"}}],
          {"vi":"Có 6 + 2 = 8 con gà. Mỗi con 2 chân: 2 × 8 = 16 chân.","en":"There are 6 + 2 = 8 hens. Each has 2 legs: 2 × 8 = 16 legs."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"chân","en":"legs"},"hang":[{"soHinh":6,"nhan":{"vi":"Gà nâu","en":"Brown hens"}},{"soHinh":2,"nhan":{"vi":"Gà trắng","en":"White hens"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là một con gà 2 chân: gà nâu 6 hình, gà trắng 2 hình.","en":"Picture graph, each picture is a hen with 2 legs: 6 brown hens, 2 white hens."}}),
        q("m2-tm-mul-tt4", "m2-times-2-5", 0,
          {"vi":"An nói: “2 × 10 và 5 × 4 bằng nhau.” An nói đúng không?","en":"An says: “2 × 10 and 5 × 4 are equal.” Is An right?"},
          {"vi":"Đúng, đều bằng 20","en":"Yes, both are 20"},
          [{"vi":"Sai, 2 × 10 lớn hơn","en":"No, 2 × 10 is bigger","loi":{"vi":"Con đếm thêm 5 bốn lần: 5, 10… tới đâu?","en":"Count in fives four times: 5, 10… Where do you stop?"}},
            {"vi":"Sai, 5 × 4 lớn hơn","en":"No, 5 × 4 is bigger","loi":{"vi":"Con đếm thêm 2 mười lần. Tới số nào?","en":"Count in twos ten times. Which number do you reach?"}}],
          {"vi":"2 × 10 = 20 và 5 × 4 = 20. Hai phép nhân khác nhau vẫn có thể ra cùng một số.","en":"2 × 10 = 20 and 5 × 4 = 20. Two different times sums can give the same number."}),
        q("m2-tm-div-de3", "m2-times-2-5", 2,
          {"vi":"Mỗi hình là 5 bút chì. Chia đều cả hai hộp cho 5 bạn. Mỗi bạn được mấy cây?","en":"Each picture is 5 pencils. Share both boxes equally among 5 children. How many each?"},
          {"vi":"6 cây","en":"6 pencils"},
          [{"vi":"4 cây","en":"4 pencils","loi":{"vi":"Con mới chia một hộp. Còn hộp kia thì sao?","en":"You shared only one box. What about the other box?"}},
            {"vi":"30 cây","en":"30 pencils","loi":{"vi":"Đó là tất cả bút. Chia cho 5 bạn thì mỗi bạn được mấy?","en":"That is all the pencils. How many does each of 5 children get?"}}],
          {"vi":"Cả hai hộp có 5 × 6 = 30 cây. Chia đều cho 5 bạn: 30 : 5 = 6 cây.","en":"Both boxes have 5 × 6 = 30 pencils. Share among 5: 30 ÷ 5 = 6 pencils."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"bút chì","en":"pencils"},"hang":[{"soHinh":2,"nhan":{"vi":"Hộp A","en":"Box A"}},{"soHinh":4,"nhan":{"vi":"Hộp B","en":"Box B"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 5 bút chì: hộp A có 2 hình, hộp B có 4 hình.","en":"Picture graph, each picture is 5 pencils: box A has 2, box B has 4."}}),
        q("m2-tm-div-de4", "m2-times-2-5", 2,
          {"vi":"Muốn tính 35 : 5, phép nhân ở thẻ nào giúp con ngay?","en":"You want to work out 35 ÷ 5. Which card helps you at once?"},
          {"vi":"Thẻ B","en":"Card B"},
          [{"vi":"Thẻ A","en":"Card A","loi":{"vi":"Con tìm phép nhân của 5 có kết quả là số đem chia.","en":"Look for a 5 times sum whose answer is the number you share."}},
            {"vi":"Thẻ C","en":"Card C","loi":{"vi":"Con nhìn kết quả của thẻ. Có phải số bị chia không?","en":"Look at the answer on the card. Is it the number you share?"}}],
          {"vi":"5 × 7 = 35 nên 35 : 5 = 7. Phép nhân giúp tìm phép chia.","en":"5 × 7 = 35, so 35 ÷ 5 = 7. A times sum helps you share."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Phép nhân","en":"Times sum"}],"hang":[["A","5 × 6 = 30"],["B","5 × 7 = 35"],["C","5 × 8 = 40"]],"alt":{"vi":"Bảng ba thẻ: A là 5 × 6 = 30, B là 5 × 7 = 35, C là 5 × 8 = 40.","en":"Table of three cards: A is 5 × 6 = 30, B is 5 × 7 = 35, C is 5 × 8 = 40."}}),
        q("m2-tm-div-tt3", "m2-times-2-5", 0,
          {"vi":"Cô chia đều hết hình dán cho 5 bạn. Mỗi bạn được 3 hình. Lúc đầu cô có mấy hình?","en":"A teacher shares all the stickers among 5 children. Each gets 3. How many were there at first?"},
          {"vi":"15 hình","en":"15 stickers"},
          [{"vi":"8 hình","en":"8 stickers","loi":{"vi":"Con vẽ 5 bạn, mỗi bạn 3 chấm, rồi đếm hết các chấm.","en":"Draw 5 children with 3 dots each. Then count all the dots."}},
            {"vi":"10 hình","en":"10 stickers","loi":{"vi":"Như thế mỗi bạn chỉ được 2 hình. Đề nói mỗi bạn mấy hình?","en":"Then each child gets only 2. How many does the question say?"}}],
          {"vi":"Gom lại 5 phần, mỗi phần 3 hình: 3 × 5 = 15 hình.","en":"Put back 5 shares of 3 stickers: 3 × 5 = 15 stickers."}),
        q("m2-tm-div-tt4", "m2-times-2-5", 1,
          {"vi":"Có 10 cái bánh. Hai cách trong bảng đều tính 10 : 2 = 5. Ở cách 2, số 5 là gì?","en":"There are 10 cakes. Both ways in the table use 10 ÷ 2 = 5. What is 5 in way 2?"},
          {"vi":"5 hộp bánh","en":"5 boxes of cakes"},
          [{"vi":"5 bánh mỗi bạn","en":"5 cakes for each child","loi":{"vi":"Cách 2 có chia cho bạn nào không?","en":"Does way 2 share with any children?"}},
            {"vi":"5 bánh còn thừa","en":"5 cakes left over","loi":{"vi":"Con vẽ 10 bánh, khoanh từng nhóm 2. Có bánh nào ở ngoài không?","en":"Draw 10 cakes and circle groups of 2. Is any cake left outside?"}}],
          {"vi":"Cách 2 xếp 2 cái vào một hộp. 10 cái xếp được 5 hộp. Cùng phép chia nhưng số 5 nói điều khác.","en":"Way 2 puts 2 cakes in a box. 10 cakes fill 5 boxes. It is the same sum, but 5 means something else."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Cách làm","en":"What to do"}],"hang":[["1",{"vi":"Chia cho 2 bạn","en":"2 children"}],["2",{"vi":"Mỗi hộp 2 cái","en":"2 in each box"}]],"alt":{"vi":"Bảng: cách 1 chia đều cho 2 bạn; cách 2 xếp mỗi hộp 2 cái.","en":"Table: way 1 shares between 2 children; way 2 puts 2 in each box."}})
      ]
    },
    {
      id: "toan2-bm-so-1000-2", title: {"vi":"Toán 2 · Luyện các số đến 1 000 (thêm)","en":"Maths 2 · Practise numbers to 1,000 (more)"}, goal: GOAL,
      levels: [
        lv("m2-nk-read", "Đọc, viết số đến 1 000 theo trăm, chục, đơn vị", "Reading and writing numbers to 1,000 by place value"),
        lv("m2-nk-cmp", "Thêm một trăm và so sánh số có ba chữ số", "Adding a hundred and comparing 3-digit numbers")
      ],
      questions: [
        q("m2-nk-read-de3", "m2-numbers-1000", 1,
          {"vi":"Ở số của bạn nào, chữ số 5 có nghĩa là 5 trăm?","en":"In whose number does the 5 mean 5 hundreds?"},
          {"vi":"Số của Bình","en":"Binh’s number"},
          [{"vi":"Số của An","en":"An’s number","loi":{"vi":"Chữ số 5 đứng thứ mấy? Con đọc to số này xem.","en":"Where does the 5 stand? Read the number aloud."}},
            {"vi":"Số của Chi","en":"Chi’s number","loi":{"vi":"Con đọc to số này. Con có nghe “năm trăm” không?","en":"Read this number aloud. Do you hear “five hundred”?"}}],
          {"vi":"Số 519 đọc là năm trăm mười chín. Chữ số 5 đứng ở hàng trăm.","en":"519 is five hundred and nineteen. The 5 is in the hundreds place."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Số","en":"Number"}],"hang":[["An","254"],[{"vi":"Bình","en":"Binh"},"519"],["Chi","305"]],"alt":{"vi":"Bảng: An có số 254, Bình có số 519, Chi có số 305.","en":"Table: An has 254, Binh has 519, Chi has 305."}}),
        q("m2-nk-read-de4", "m2-numbers-1000", 0,
          {"vi":"Ghép cả ba thẻ thành số có ba chữ số bé nhất. Đó là số nào?","en":"Use all three cards to make the smallest three-digit number. What is it?"},
          {"vi":"Số 407","en":"407"},
          [{"vi":"Số 470","en":"470","loi":{"vi":"Con đổi chỗ hai thẻ cuối xem số bé đi không?","en":"Swap the last two cards. Does the number get smaller?"}},
            {"vi":"Số 704","en":"704","loi":{"vi":"Thẻ đứng đầu nên là 7 hay một thẻ bé hơn?","en":"Should 7 go first, or a smaller card?"}}],
          {"vi":"Số 0 không đứng đầu được, nên hàng trăm là 4. Rồi tới 0, cuối cùng là 7.","en":"0 cannot go first, so 4 is the hundreds. Then comes 0, and 7 is last."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Chữ số","en":"Digit"}],"hang":[["A","7"],["B","0"],["C","4"]],"alt":{"vi":"Bảng ba thẻ: A là 7, B là 0, C là 4.","en":"Table of three cards: A is 7, B is 0, C is 4."}}),
        q("m2-nk-read-tt3", "m2-numbers-1000", 2,
          {"vi":"Cô có 12 bó que tính, mỗi bó 1 chục que. Cô có tất cả mấy que?","en":"A teacher has 12 bundles of sticks, with 10 in each. How many sticks in all?"},
          {"vi":"120 que","en":"120 sticks"},
          [{"vi":"22 que","en":"22 sticks","loi":{"vi":"Con cộng 12 với 10 rồi. Có bao nhiêu bó 1 chục?","en":"You added 12 and 10. How many bundles of ten are there?"}},
            {"vi":"102 que","en":"102 sticks","loi":{"vi":"10 bó là 1 trăm. Còn 2 bó nữa là 2 que hay 2 chục que?","en":"10 bundles make 1 hundred. Are 2 more bundles 2 sticks or 2 tens?"}}],
          {"vi":"10 chục là 1 trăm, còn 2 chục nữa. 1 trăm 2 chục là 120.","en":"10 tens make 1 hundred, and 2 tens are left. 1 hundred and 2 tens is 120."}),
        q("m2-nk-read-tt4", "m2-numbers-1000", 2,
          {"vi":"Tú đổi chỗ hai chữ số đầu của 346. Tú nói số mới bé hơn. Tú đúng không?","en":"Tu swaps the first two digits of 346. Tu says the new number is smaller. Is Tu right?"},
          {"vi":"Sai, nó lớn hơn","en":"No, it is bigger"},
          [{"vi":"Đúng, nó bé hơn","en":"Yes, it is smaller","loi":{"vi":"Con xếp số mới ra trăm, chục, đơn vị. Bây giờ có mấy trăm?","en":"Build the new number. How many hundreds are there now?"}},
            {"vi":"Sai, nó vẫn bằng","en":"No, it is the same","loi":{"vi":"Vẫn ba chữ số ấy, nhưng hàng trăm có còn là 3 không?","en":"The digits are the same, but is the hundreds digit still 3?"}}],
          {"vi":"Số mới là 436, có 4 trăm. 346 chỉ có 3 trăm. Nên 436 lớn hơn.","en":"The new number is 436, with 4 hundreds. 346 has only 3 hundreds. So 436 is bigger."}),
        q("m2-nk-cmp-de3", "m2-numbers-1000", 0,
          {"vi":"Thẻ của bạn nào có số lớn hơn 480 và bé hơn 520?","en":"Whose card is bigger than 480 and smaller than 520?"},
          {"vi":"Thẻ của Huy","en":"Huy’s card"},
          [{"vi":"Thẻ của Mai","en":"Mai’s card","loi":{"vi":"Con so số của Mai với 480, xem hàng chục nhé.","en":"Compare Mai’s number with 480. Look at the tens."}},
            {"vi":"Thẻ của Nam","en":"Nam’s card","loi":{"vi":"Con so số của Nam với 520, xem hàng chục nhé.","en":"Compare Nam’s number with 520. Look at the tens."}}],
          {"vi":"508 lớn hơn 480 và bé hơn 520. Còn 475 bé hơn 480, 525 lớn hơn 520.","en":"508 is bigger than 480 and smaller than 520. But 475 is below 480, and 525 is above 520."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Số","en":"Number"}],"hang":[["Mai","475"],["Nam","525"],["Huy","508"]],"alt":{"vi":"Bảng: Mai có số 475, Nam có số 525, Huy có số 508.","en":"Table: Mai has 475, Nam has 525, Huy has 508."}}),
        q("m2-nk-cmp-de4", "m2-numbers-1000", 1,
          {"vi":"Xếp số ở ba thẻ từ bé đến lớn. Cách xếp nào đúng?","en":"Put the three cards in order, smallest first. Which order is right?"},
          {"vi":"538, 583, 835","en":"538, 583, 835"},
          [{"vi":"538, 835, 583","en":"538, 835, 583","loi":{"vi":"Con so hai số đứng sau. Số nào có nhiều trăm hơn?","en":"Compare the last two. Which has more hundreds?"}},
            {"vi":"583, 538, 835","en":"583, 538, 835","loi":{"vi":"Hai số đầu cùng 5 trăm. Con so hàng chục xem.","en":"The first two both have 5 hundreds. Compare the tens."}}],
          {"vi":"538 và 583 cùng 5 trăm, 3 chục ít hơn 8 chục. 835 có 8 trăm nên lớn nhất.","en":"538 and 583 both have 5 hundreds, and 3 tens are fewer than 8 tens. 835 has 8 hundreds, so it is the biggest."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Số","en":"Number"}],"hang":[["A","583"],["B","835"],["C","538"]],"alt":{"vi":"Bảng ba thẻ: A là 583, B là 835, C là 538.","en":"Table of three cards: A is 583, B is 835, C is 538."}}),
        q("m2-nk-cmp-tt3", "m2-numbers-1000", 1,
          {"vi":"Rạp xiếc có 315 ghế. Buổi nào đủ ghế cho mọi khách?","en":"A circus has 315 seats. Which show has a seat for every guest?"},
          {"vi":"Buổi chiều","en":"Afternoon"},
          [{"vi":"Buổi sáng","en":"Morning","loi":{"vi":"Con so hàng trăm rồi hàng chục. Khách có nhiều hơn ghế không?","en":"Compare the hundreds, then the tens. Are there more guests than seats?"}},
            {"vi":"Buổi tối","en":"Evening","loi":{"vi":"Hai số cùng 3 trăm. Con so tiếp hàng chục nhé.","en":"Both have 3 hundreds. Now compare the tens."}}],
          {"vi":"Đủ ghế khi số khách không quá 315. Chỉ có 298 bé hơn 315.","en":"There are enough seats when the guests are no more than 315. Only 298 is smaller than 315."},
          {"loai":"bang","cot":[{"vi":"Buổi","en":"Show"},{"vi":"Số khách","en":"Guests"}],"hang":[[{"vi":"Sáng","en":"Morning"},"351"],[{"vi":"Chiều","en":"Afternoon"},"298"],[{"vi":"Tối","en":"Evening"},"320"]],"alt":{"vi":"Bảng số khách: sáng 351, chiều 298, tối 320.","en":"Table of guests: morning 351, afternoon 298, evening 320."}}),
        q("m2-nk-cmp-tt4", "m2-numbers-1000", 0,
          {"vi":"Lấy 1 tấm trăm ra khỏi số 647. Chữ số nào của số ấy thay đổi?","en":"Take 1 hundred away from 647. Which digit changes?"},
          {"vi":"Chỉ chữ số 6","en":"Only the 6"},
          [{"vi":"Chỉ chữ số 4","en":"Only the 4","loi":{"vi":"Chữ số 4 đếm mấy chục. Con lấy đi tấm trăm hay thanh chục?","en":"The 4 counts tens. Did you take a hundred or a ten?"}},
            {"vi":"Cả ba chữ số","en":"All three digits","loi":{"vi":"Các thanh chục và khối đơn vị có bị lấy đi không?","en":"Were any tens or ones taken away?"}}],
          {"vi":"647 bớt 100 còn 547. Hàng trăm từ 6 còn 5, chục và đơn vị giữ nguyên.","en":"647 take away 100 is 547. The hundreds go from 6 to 5. The tens and ones stay the same."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2BaiMoi8Drills };
})(typeof window === 'undefined' ? globalThis : window);

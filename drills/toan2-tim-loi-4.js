/* Bộ luyện Toán 2 tìm chỗ nhầm và đổi một dữ kiện, phần 4: 8 kĩ năng, mỗi kĩ năng thêm 4 câu (tt5 bài của bạn đúng chưa, tt6 đổi một điều, tt7 nghĩ ngược, tt8 đời thực).
 * Gemini soạn dữ liệu, Claude giải lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan2-tim-loi-4.test.js.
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
    'diem': function (h) {
      var P = {}, X = function (p) { return 20 + p[1] * 30; }, Y = function (p) { return 212 - p[2] * 32; }, s = box(14, 8, 372, 200, '#f8fafc', LINE, 8, ' data-part="frame"');
      h.diem.forEach(function (p) { P[p[0]] = { x: X(p), y: Y(p), nx: 0, ny: -1 }; });
      h.net.forEach(function (n) {
        var a = P[n[1]], b = P[n[2]], dx = b.x - a.x, dy = b.y - a.y, L = Math.sqrt(dx * dx + dy * dy), far = [];
        if (n[0] === 'cong') { s += '<path d="M' + r1(a.x) + ' ' + r1(a.y) + ' Q' + r1((a.x + b.x) / 2) + ' ' + r1((a.y + b.y) / 2 + 62) + ' ' + r1(b.x) + ' ' + r1(b.y) + '" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round" data-part="cong"/>'; return; }
        [a, b].forEach(function (p) { p.nx = Math.abs(dx) < 1 ? 1 : (dy < 0 ? -1 : 1) * Math.abs(dy) / L; p.ny = Math.abs(dx) < 1 ? 0 : -Math.abs(dx) / L; });
        if (n[0] === 'doan') { s += ln(a.x, a.y, b.x, b.y, BLUE, 4, ' data-part="doan"'); return; }
        [-1, 1].forEach(function (k) { var t = 1e9; if (dx) t = Math.min(t, ((k * dx > 0 ? 384 : 16) - a.x) / (k * dx)); if (dy) t = Math.min(t, ((k * dy > 0 ? 206 : 10) - a.y) / (k * dy)); far.push(a.x + k * dx * t, a.y + k * dy * t); });
        s += ln(far[0], far[1], far[2], far[3], BLUE, 4, ' data-part="duong"');
      });
      h.diem.forEach(function (p) { var q = P[p[0]]; s += dot(q.x, q.y, 6, RED, ' data-part="dot"') + tx(q.x + q.nx * 22, q.y + q.ny * 20 + (q.ny ? 5 : 8), p[0]); });
      return [216, s];
    },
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
    'duong': function (h) {
      var len = function (c) { var t = two(c).vi, ps = t.match(/(\d+)\/(\d+)/), v = ps ? ps[1] / ps[2] : Number(t.replace(/[^\d,]/g, '').replace(',', '.')); return /km/.test(t) ? v * 1000 : v; }, s = '', y = 32;
      var sum = h.duong.map(function (d) { return d.chang.reduce(function (a, c) { return a + len(c); }, 0); }), full = Math.max.apply(null, sum), best = h.duong.length > 1 ? 330 : 350;
      h.duong.forEach(function (d, i) {
        var x = 24, w = best * sum[i] / full, low = 78, free = d.chang.reduce(function (a, c) { return a + Math.max(0, len(c) - 0); }, 0);
        var px = d.chang.map(function (c) { return Math.max(low, len(c) / free * w); }), over = px.reduce(function (a, b) { return a + b; }, 0) - w;
        if (over > 0) px = px.map(function (p) { return p === Math.max.apply(null, px) ? p - over : p; });
        s += sw(16, y, d.ten, 'start');
        if (h.gap) { // đường gấp khúc: các đoạn lên xuống xen kẽ, độ dài vẽ theo số đo
          px.forEach(function (p, k) { var a = y + (k % 2 ? 48 : 92), b = y + (k % 2 ? 92 : 48), q = x + Math.sqrt(p * p - 44 * 44); s += ln(x, a, q, b, i ? '#d97706' : '#16a34a', 6, ' data-part="leg"') + sw((x + q) / 2, y + 42, d.chang[k]); x = q; });
          x = 24; s += dot(x, y + 92, 6, '#ffffff'); px.forEach(function (p, k) { x += Math.sqrt(p * p - 44 * 44); s += dot(x, y + (k % 2 ? 92 : 48), 6, '#ffffff'); });
          y += 128; return;
        }
        d.chang.forEach(function (c, k) { s += ln(x, y + 48, x + px[k], y + 48, i ? '#d97706' : '#16a34a', 6, ' data-part="leg"') + sw(x + px[k] / 2, y + 36, c); x += px[k]; });
        x = 24; s += dot(x, y + 48, 8, '#ffffff'); px.forEach(function (p, k) { x += p; s += dot(x, y + 48, k === px.length - 1 ? 9 : 6, k === px.length - 1 ? RED : '#ffffff'); });
        y += 92;
      });
      return [y - 12, s];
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

  var KIND = { tt5: 'explain', tt6: 'what-if', tt7: 'compute', tt8: 'real-world' };
  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: KIND[id.slice(-3)], level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: xem bài của bạn, đổi một điều, nghĩ ngược và gặp ngoài đời.', en: 'Four questions per skill: check a friend’s work, change one thing, think backwards, and real life.' };

  KL.toan2TimLoi4Drills = [
    {
      id: "toan2-tl-tia-so", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: tia số","en":"Maths 2 · Spot the slip, change one thing: number lines"}, goal: GOAL,
      levels: [
        lv("m2-nl-read", "Đọc tia số: xem mỗi vạch hơn nhau mấy, bên phải lớn hơn", "Reading number lines: find the step, right means larger"),
        lv("m2-nl-next", "Tìm số liền trước, số liền sau", "Finding the numbers just before and just after")
      ],
      questions: [
        q("m2-nl-read-tt5", "m2-number-line", 0,
          {"vi":"Tia số có 5 vạch cách đều, từ 10 tới 30. Vy tìm mỗi khoảng là mấy. Vy làm đúng chưa?","en":"A number line has 5 even marks, from 10 to 30. Vy works out each gap. Is it right?"},
          {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con vẽ 5 vạch rồi đếm số khoảng ở giữa các vạch.","en":"Draw 5 marks, then count the gaps between them."}},
            {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Con đếm thêm 10, bắt đầu từ 10 cho tới 30.","en":"Count in tens from 10 up to 30."}}],
          {"vi":"5 vạch chỉ có 4 khoảng. Mỗi khoảng là 5, vì 5 + 5 + 5 + 5 = 20.","en":"5 marks make only 4 gaps. Each gap is 5, because 5 + 5 + 5 + 5 = 20."},
          {"loai":"day","o":[{"vi":"1) Từ 10 tới 30 là 20","en":"1) From 10 to 30 is 20"},{"vi":"2) Có 5 vạch nên có 5 khoảng","en":"2) 5 marks, so 5 gaps"},{"vi":"3) Mỗi khoảng: 20 : 5 = 4","en":"3) Each gap: 20 ÷ 5 = 4"}],"alt":{"vi":"Ba ô: 1) Từ 10 tới 30 là 20. 2) Có 5 vạch nên có 5 khoảng. 3) Mỗi khoảng: 20 : 5 = 4.","en":"Three boxes: 1) From 10 to 30 is 20. 2) 5 marks, so 5 gaps. 3) Each gap: 20 ÷ 5 = 4."}}),
        q("m2-nl-read-tt6", "m2-number-line", 1,
          {"vi":"Dãy này đếm thêm 2. Nếu vẫn bắt đầu từ 10 mà đếm thêm 5 thì ô cuối là số nào?","en":"This row counts in twos. Start at 10 again but count in fives. What is the last number?"},
          {"vi":"25","en":"25"},
          [{"vi":"21","en":"21","loi":{"vi":"Chỉ ô cuối đổi, hay các ô ở giữa cũng đổi?","en":"Does only the last box change, or do the middle ones change too?"}},
            {"vi":"30","en":"30","loi":{"vi":"Từ ô đầu tới ô cuối phải nhảy mấy lần?","en":"How many jumps are there from the first box to the last?"}}],
          {"vi":"Đếm thêm 5 từ 10: 10, 15, 20, 25. Nhảy 3 lần, mỗi lần 5.","en":"Count in fives from 10: 10, 15, 20, 25. That is 3 jumps of 5."},
          {"loai":"day","o":[{"vi":"10","en":"10"},{"vi":"12","en":"12"},{"vi":"14","en":"14"},{"vi":"16","en":"16"}],"alt":{"vi":"Bốn ô nối nhau: 10, 12, 14, 16.","en":"Four linked boxes: 10, 12, 14, 16."}}),
        q("m2-nl-read-tt7", "m2-number-line", 2,
          {"vi":"Tia số đếm thêm 1. Từ chấm A sang phải 4 vạch thì tới 57. Chấm A ở số mấy?","en":"A number line counts in ones. 4 marks to the right of dot A is 57. Where is dot A?"},
          {"vi":"Số 53","en":"53"},
          [{"vi":"Số 61","en":"61","loi":{"vi":"Chấm A ở bên trái hay bên phải của 57?","en":"Is dot A to the left or to the right of 57?"}},
            {"vi":"Số 54","en":"54","loi":{"vi":"Con đặt ngón tay ở 57 rồi nhảy lùi từng vạch, đếm từng lần nhảy.","en":"Put a finger on 57 and jump back one mark at a time, counting the jumps."}}],
          {"vi":"Đi lùi lại 4 vạch từ 57: 57 − 4 = 53.","en":"Go back 4 marks from 57: 57 − 4 = 53."}),
        q("m2-nl-read-tt8", "m2-number-line", 0,
          {"vi":"Thước đo cây có vạch 40 cm, 50 cm và vạch chính giữa. Cây cao tới vạch giữa. Cây cao mấy?","en":"A plant ruler has marks at 40 cm, 50 cm and one halfway. The plant reaches the middle mark. How tall is it?"},
          {"vi":"45 cm","en":"45 cm"},
          [{"vi":"41 cm","en":"41 cm","loi":{"vi":"Từ vạch này tới 50 còn mấy? Hai khoảng có bằng nhau không?","en":"How far is this from 50? Are the two gaps equal?"}},
            {"vi":"35 cm","en":"35 cm","loi":{"vi":"Vạch ở giữa thì cao hơn hay thấp hơn vạch 40?","en":"Is the middle mark above or below the 40 mark?"}}],
          {"vi":"Từ 40 tới 50 là 10, chia 2 khoảng đều: mỗi khoảng 5. 40 + 5 = 45 cm.","en":"From 40 to 50 is 10, in 2 equal gaps of 5. 40 + 5 = 45 cm."}),
        q("m2-nl-next-tt5", "m2-number-line", 1,
          {"vi":"Nam tìm số liền sau của 39, rồi tìm số liền trước của số ấy. Nam làm đúng chưa?","en":"Nam finds the number just after 39, then the number just before that. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Con đếm to từ 37 lên từng số một.","en":"Count aloud from 37, one number at a time."}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Con đếm lùi từ 42 xuống từng số một.","en":"Count back from 42, one number at a time."}}],
          {"vi":"Thêm 1 rồi bớt 1 thì về số cũ: 39, 40, 39.","en":"Add 1, then take away 1, and you are back: 39, 40, 39."},
          {"loai":"day","o":[{"vi":"1) Liền sau 39 là 40","en":"1) Just after 39 is 40"},{"vi":"2) Liền trước 40 là 39","en":"2) Just before 40 is 39"},{"vi":"3) Vậy lại về số 39","en":"3) So we are back at 39"}],"alt":{"vi":"Ba ô: 1) Liền sau 39 là 40. 2) Liền trước 40 là 39. 3) Vậy lại về số 39.","en":"Three boxes: 1) Just after 39 is 40. 2) Just before 40 is 39. 3) So we are back at 39."}}),
        q("m2-nl-next-tt6", "m2-number-line", 2,
          {"vi":"Thẻ ghi số 60. Thay bằng thẻ ghi số bé hơn 2. Số liền sau của thẻ mới là số nào?","en":"A card says 60. Swap it for a card that is 2 less. What number is just after the new card?"},
          {"vi":"Số 59","en":"59"},
          [{"vi":"Số 61","en":"61","loi":{"vi":"Đây là số liền sau của thẻ cũ hay thẻ mới?","en":"Is this just after the old card or the new card?"}},
            {"vi":"Số 57","en":"57","loi":{"vi":"Liền sau thì đếm lên hay đếm xuống?","en":"For “just after”, do we count up or down?"}}],
          {"vi":"Thẻ mới ghi 60 − 2 = 58. Số liền sau 58 là 59.","en":"The new card says 60 − 2 = 58. Just after 58 is 59."}),
        q("m2-nl-next-tt7", "m2-number-line", 0,
          {"vi":"Hai số liền nhau cộng lại được 15. Đó là hai số nào?","en":"Two numbers next to each other add up to 15. Which two are they?"},
          {"vi":"7 và 8","en":"7 and 8"},
          [{"vi":"5 và 10","en":"5 and 10","loi":{"vi":"Hai số này có đứng cạnh nhau trên tia số không?","en":"Are these two side by side on the number line?"}},
            {"vi":"8 và 9","en":"8 and 9","loi":{"vi":"Con cộng thử hai số này xem được mấy.","en":"Add these two and see what you get."}}],
          {"vi":"7 và 8 đứng cạnh nhau trên tia số, và 7 + 8 = 15.","en":"7 and 8 are side by side on the number line, and 7 + 8 = 15."}),
        q("m2-nl-next-tt8", "m2-number-line", 1,
          {"vi":"An đọc xong trang 29, rồi đọc tiếp 2 trang nữa. An vừa đọc xong trang mấy?","en":"An finishes page 29, then reads 2 more pages. Which page has An just finished?"},
          {"vi":"Trang 31","en":"Page 31"},
          [{"vi":"Trang 30","en":"Page 30","loi":{"vi":"Con đếm tên từng trang An đọc tiếp. Đủ 2 trang chưa?","en":"Name each page An reads next. Is that 2 pages yet?"}},
            {"vi":"Trang 27","en":"Page 27","loi":{"vi":"Đọc tiếp thì số trang lớn lên hay bé đi?","en":"Reading on, do page numbers go up or down?"}}],
          {"vi":"Hai trang tiếp theo là trang 30 và trang 31.","en":"The next two pages are page 30 and page 31."})
      ]
    },
    {
      id: "toan2-tl-so-hang-hieu", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: số hạng, tổng, hiệu","en":"Maths 2 · Spot the slip, change one thing: parts, totals, differences"}, goal: GOAL,
      levels: [
        lv("m2-sp-sum", "Dùng đúng tên số hạng và tổng", "Using the names addend and sum"),
        lv("m2-sp-diff", "Dùng đúng tên số bị trừ, số trừ và hiệu", "Using the names minuend, subtrahend and difference")
      ],
      questions: [
        q("m2-sp-sum-tt5", "m2-sum-parts", 2,
          {"vi":"Mai tìm số hạng thiếu trong 34 + ? = 59 như hình. Mai làm đúng chưa?","en":"Mai finds the missing part in 34 + ? = 59 as shown. Is it right?"},
          {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con đặt số Mai tìm được vào chỗ dấu hỏi rồi thử lại.","en":"Put Mai’s number in place of the question mark and check."}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Con đặt tính cộng của ô này ra giấy rồi tính lại.","en":"Write out the adding in this box and work it out again."}}],
          {"vi":"Tổng gồm cả hai số hạng nên phải trừ: 59 − 34 = 25.","en":"The total holds both parts, so we take away: 59 − 34 = 25."},
          {"loai":"day","o":[{"vi":"1) Phải lấy tổng cộng số hạng","en":"1) Add the total and the part"},{"vi":"2) 59 + 34 = 93","en":"2) 59 + 34 = 93"},{"vi":"3) Số hạng thiếu là 93","en":"3) The missing part is 93"}],"alt":{"vi":"Ba ô: 1) Phải lấy tổng cộng số hạng. 2) 59 + 34 = 93. 3) Số hạng thiếu là 93.","en":"Three boxes: 1) Add the total and the part. 2) 59 + 34 = 93. 3) The missing part is 93."}}),
        q("m2-sp-sum-tt6", "m2-sum-parts", 0,
          {"vi":"Xem hai số hạng trong bảng. Tổng lúc sau thế nào so với lúc đầu?","en":"Look at the two parts in the table. How does the later total compare?"},
          {"vi":"Nhiều hơn 10","en":"10 more"},
          [{"vi":"Vẫn như lúc đầu","en":"The same as before","loi":{"vi":"Có số hạng nào bớt đi để bù lại không?","en":"Did either part get smaller to make up for it?"}},
            {"vi":"Nhiều hơn 20","en":"20 more","loi":{"vi":"Mấy số hạng được thêm? Con so từng số.","en":"How many parts grew? Compare them one by one."}}],
          {"vi":"Chỉ một số hạng thêm 10 nên tổng thêm 10: từ 38 lên 48.","en":"Only one part grew by 10, so the total grows by 10: from 38 to 48."},
          {"loai":"bang","cot":[{"vi":"Lúc","en":"When"},{"vi":"Hai số hạng","en":"Two parts"}],"hang":[[{"vi":"Lúc đầu","en":"At first"},{"vi":"23 và 15","en":"23 and 15"}],[{"vi":"Lúc sau","en":"Later"},{"vi":"33 và 15","en":"33 and 15"}]],"alt":{"vi":"Bảng hai số hạng: lúc đầu 23 và 15, lúc sau 33 và 15.","en":"Table of the two parts: at first 23 and 15, later 33 and 15."}}),
        q("m2-sp-sum-tt7", "m2-sum-parts", 1,
          {"vi":"Hai số hạng bằng nhau, tổng của chúng là 18. Mỗi số hạng là mấy?","en":"Two parts are equal and their total is 18. What is each part?"},
          {"vi":"Số 9","en":"9"},
          [{"vi":"Số 36","en":"36","loi":{"vi":"Một số hạng có thể lớn hơn cả tổng không?","en":"Can one part be larger than the total?"}},
            {"vi":"Số 16","en":"16","loi":{"vi":"Con cộng số này với chính nó xem được mấy.","en":"Add this number to itself. What do you get?"}}],
          {"vi":"Chia đều tổng làm 2 phần: 18 : 2 = 9. Thử lại: 9 + 9 = 18.","en":"Share the total into 2 equal parts: 18 ÷ 2 = 9. Check: 9 + 9 = 18."}),
        q("m2-sp-sum-tt8", "m2-sum-parts", 2,
          {"vi":"Hai xe chở học sinh như bảng. Cô đặt 60 suất cơm, mỗi bạn một suất. Có đủ không?","en":"Two buses carry children as in the table. There are 60 lunches, one each. Is that enough?"},
          {"vi":"Thiếu 2 suất","en":"2 too few"},
          [{"vi":"Thừa 8 suất","en":"8 too many","loi":{"vi":"Con cộng hàng đơn vị trước. Có đủ một chục mới không?","en":"Add the ones first. Do they make a new ten?"}},
            {"vi":"Vừa đủ","en":"Just enough","loi":{"vi":"Con tính tổng số bạn thật đúng, đừng làm tròn nhé.","en":"Work out the exact number of children; do not round."}}],
          {"vi":"Tổng số bạn là 34 + 28 = 62. 62 − 60 = 2 nên thiếu 2 suất.","en":"The total is 34 + 28 = 62 children. 62 − 60 = 2, so there are 2 too few."},
          {"loai":"bang","cot":[{"vi":"Xe","en":"Bus"},{"vi":"Số bạn","en":"Children"}],"hang":[["1","34"],["2","28"]],"alt":{"vi":"Bảng số bạn trên xe: xe 1 có 34 bạn, xe 2 có 28 bạn.","en":"Table of children on each bus: bus 1 has 34, bus 2 has 28."}}),
        q("m2-sp-diff-tt5", "m2-sum-parts", 1,
          {"vi":"Bình tính hiệu của 63 và 28 rồi thử lại như hình. Bình làm đúng chưa?","en":"Binh finds the difference of 63 and 28, then checks as shown. Is it right?"},
          {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Thử lại đúng thì phải ra số nào? Con tính ô cuối xem.","en":"Which number should a good check give? Work out the last box."}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Con đặt tính trừ của ô này ra giấy rồi tính lại.","en":"Write out the take-away in this box and work it out again."}}],
          {"vi":"Thử lại thì lấy hiệu cộng số trừ: 35 + 28 = 63, đúng bằng số bị trừ.","en":"To check, add the difference to the number taken away: 35 + 28 = 63, the starting number."},
          {"loai":"day","o":[{"vi":"1) Số bị trừ 63, số trừ 28","en":"1) Start with 63, take away 28"},{"vi":"2) 63 − 28 = 35","en":"2) 63 − 28 = 35"},{"vi":"3) Thử lại: 35 + 63","en":"3) Check: 35 + 63"}],"alt":{"vi":"Ba ô: 1) Số bị trừ 63, số trừ 28. 2) 63 − 28 = 35. 3) Thử lại: 35 + 63.","en":"Three boxes: 1) Start with 63, take away 28. 2) 63 − 28 = 35. 3) Check: 35 + 63."}}),
        q("m2-sp-diff-tt6", "m2-sum-parts", 0,
          {"vi":"Xem hai phép trừ trong bảng. Hiệu lúc sau thế nào so với lúc đầu?","en":"Look at the two take-aways in the table. How does the later answer compare?"},
          {"vi":"Lớn hơn 6","en":"6 more"},
          [{"vi":"Bé hơn 6","en":"6 less","loi":{"vi":"Có nhiều đồ hơn mà bớt đi như cũ thì còn nhiều hay ít?","en":"If you start with more and take away the same, is more or less left?"}},
            {"vi":"Vẫn như lúc đầu","en":"The same as before","loi":{"vi":"Hai số bị trừ có giống nhau không?","en":"Are the two starting numbers the same?"}}],
          {"vi":"Số bị trừ thêm 6, số trừ giữ nguyên nên hiệu thêm 6: từ 30 lên 36.","en":"The starting number grew by 6 and we take away the same, so 6 more is left: 30 to 36."},
          {"loai":"bang","cot":[{"vi":"Lúc","en":"When"},{"vi":"Phép trừ","en":"Take away"}],"hang":[[{"vi":"Lúc đầu","en":"At first"},"42 − 12"],[{"vi":"Lúc sau","en":"Later"},"48 − 12"]],"alt":{"vi":"Bảng: lúc đầu 42 − 12, lúc sau 48 − 12.","en":"Table: at first 42 − 12, later 48 − 12."}}),
        q("m2-sp-diff-tt7", "m2-sum-parts", 2,
          {"vi":"Bảng ghi số bị trừ và hiệu. Số trừ là số nào?","en":"The table gives the starting number and the answer. What was taken away?"},
          {"vi":"Số 28","en":"28"},
          [{"vi":"Số 76","en":"76","loi":{"vi":"Bớt đi được nhiều hơn số lúc đầu không?","en":"Can you take away more than you started with?"}},
            {"vi":"Số 32","en":"32","loi":{"vi":"Con thử lại: lấy số bị trừ trừ số này có ra hiệu không?","en":"Check: take this from the starting number. Do you get the answer?"}}],
          {"vi":"Lấy số bị trừ trừ hiệu: 52 − 24 = 28. Thử lại: 52 − 28 = 24.","en":"Take the answer from the starting number: 52 − 24 = 28. Check: 52 − 28 = 24."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Số bị trừ","en":"Start"},"52"],[{"vi":"Số trừ","en":"Take away"},"?"],[{"vi":"Hiệu","en":"Answer"},"24"]],"alt":{"vi":"Bảng: số bị trừ 52, số trừ chưa biết, hiệu 24.","en":"Table: starting number 52, number taken away not known, answer 24."}}),
        q("m2-sp-diff-tt8", "m2-sum-parts", 1,
          {"vi":"Cô có 24 quyển vở và phát hết cho lớp. Trong phép trừ kể chuyện này, hiệu là mấy?","en":"A teacher has 24 books and gives them all out. In the take-away for this story, what is the answer?"},
          {"vi":"Số 0","en":"0"},
          [{"vi":"Số 24","en":"24","loi":{"vi":"Phát xong thì trên tay cô còn mấy quyển?","en":"After giving them out, how many does the teacher still hold?"}},
            {"vi":"Số 48","en":"48","loi":{"vi":"Phát vở đi thì số vở nhiều lên hay ít đi?","en":"When books are given out, are there more or fewer?"}}],
          {"vi":"Phát hết là bớt cả 24 quyển: 24 − 24 = 0.","en":"Giving them all out takes away all 24: 24 − 24 = 0."})
      ]
    },
    {
      id: "toan2-tl-diem-duong", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: điểm và đường","en":"Maths 2 · Spot the slip, change one thing: points and lines"}, goal: GOAL,
      levels: [
        lv("m2-pt-identify", "Phân biệt đoạn thẳng, đường thẳng, đường cong", "Telling segments, straight lines and curves apart"),
        lv("m2-pt-collinear", "Nhận ra ba điểm thẳng hàng", "Spotting three points in one line")
      ],
      questions: [
        q("m2-pt-identify-tt5", "m2-points-lines", 0,
          {"vi":"Có nét thẳng nằm xiên, dừng ở M và N. Tâm gọi tên như hình. Tâm làm đúng chưa?","en":"A straight slanting line stops at M and N. Tam names it as shown. Is it right?"},
          {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con đặt mép thước dọc theo nét ấy. Nét có áp sát thước không?","en":"Put a ruler along the line. Does it fit against the ruler?"}},
            {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Đọc lại đề: nét ấy có đi qua khỏi M hay N không?","en":"Read again: does the line go past M or N?"}}],
          {"vi":"Nằm xiên mà vẫn thẳng. Nét thẳng dừng ở hai điểm là đoạn thẳng MN.","en":"It slants but is still straight. A straight line that stops at two points is line segment MN."},
          {"loai":"day","o":[{"vi":"1) Nét dừng ở M và N","en":"1) It stops at M and N"},{"vi":"2) Nằm xiên nên là nét cong","en":"2) It slants, so it is curved"},{"vi":"3) Gọi là đường cong MN","en":"3) Call it curve MN"}],"alt":{"vi":"Ba ô: 1) Nét dừng ở M và N. 2) Nằm xiên nên là nét cong. 3) Gọi là đường cong MN.","en":"Three boxes: 1) It stops at M and N. 2) It slants, so it is curved. 3) Call it curve MN."}}),
        q("m2-pt-identify-tt6", "m2-points-lines", 2,
          {"vi":"Xoay cả nét MN trong hình cho nằm dọc. Lúc ấy gọi nét này là gì?","en":"Turn line MN in the picture until it stands upright. What do we call it now?"},
          {"vi":"Đoạn thẳng MN","en":"Line segment MN"},
          [{"vi":"Đường thẳng MN","en":"Straight line MN","loi":{"vi":"Xoay rồi, nét có kéo dài qua khỏi M và N không?","en":"After turning, does it go on past M and N?"}},
            {"vi":"Đường cong MN","en":"Curve MN","loi":{"vi":"Xoay một cây thước thì thước có bị cong không?","en":"If you turn a ruler, does it bend?"}}],
          {"vi":"Xoay không làm nét cong đi hay dài ra. Nó vẫn thẳng và dừng ở M, N.","en":"Turning does not bend or stretch it. It is still straight and stops at M and N."},
          {"loai":"diem","diem":[["M",2,3],["N",9,3]],"net":[["doan","M","N"]],"alt":{"vi":"Hai điểm M và N nối bằng một nét thẳng nằm ngang, dừng ở M và N.","en":"Points M and N joined by a level straight line that stops at M and N."}}),
        q("m2-pt-identify-tt7", "m2-points-lines", 1,
          {"vi":"Trong hình có tất cả mấy đường cong?","en":"How many curves are there in the picture?"},
          {"vi":"2 đường cong","en":"2 curves"},
          [{"vi":"4 đường cong","en":"4 curves","loi":{"vi":"Con đặt mép thước vào từng nét. Nét nào áp sát thước?","en":"Put a ruler against each line. Which ones fit it?"}},
            {"vi":"1 đường cong","en":"1 curve","loi":{"vi":"Con lần theo từng nét, đánh dấu nét nào đã xem.","en":"Follow each line and tick the ones you have checked."}}],
          {"vi":"Nét AB và nét DE cong. Nét BC và nét AD thẳng.","en":"Lines AB and DE are curved. Lines BC and AD are straight."},
          {"loai":"diem","diem":[["A",2,4],["B",6,4],["C",10,4],["D",3,2],["E",8,2]],"net":[["cong","A","B"],["doan","B","C"],["cong","D","E"],["doan","A","D"]],"alt":{"vi":"Năm điểm A, B, C, D, E. A nối B và D nối E bằng nét uốn; B nối C và A nối D bằng nét kẻ theo thước.","en":"Five points A, B, C, D, E. A to B and D to E are bent; B to C and A to D are drawn with a ruler."}}),
        q("m2-pt-identify-tt8", "m2-points-lines", 0,
          {"vi":"Con nhìn một cạnh của trang vở, từ góc này tới góc kia. Nó giống hình nào?","en":"Look at one side of a page, from corner to corner. What is it like?"},
          {"vi":"Đoạn thẳng","en":"Line segment"},
          [{"vi":"Đường thẳng","en":"Straight line","loi":{"vi":"Cạnh trang vở có dừng lại ở hai góc không?","en":"Does the side of the page stop at the corners?"}},
            {"vi":"Đường cong","en":"Curve","loi":{"vi":"Con áp mép thước vào cạnh trang vở xem.","en":"Hold a ruler against the side of the page."}}],
          {"vi":"Cạnh trang vở thẳng và dừng ở hai góc, như đoạn thẳng dừng ở hai điểm.","en":"The side is straight and stops at two corners, like a line segment that stops at two points."}),
        q("m2-pt-collinear-tt5", "m2-points-lines", 1,
          {"vi":"Ba điểm A, B, C nằm theo hướng xiên. Lan kiểm tra như hình. Lan làm đúng chưa?","en":"Points A, B, C go in a slanting direction. Lan checks them as shown. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Đặt thước chạm hai điểm thì có giúp xem điểm còn lại không?","en":"Does a ruler touching two points help you check the third?"}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Con xoay nghiêng tờ giấy. Ba điểm có rời mép thước không?","en":"Turn the paper. Do the points leave the edge of the ruler?"}}],
          {"vi":"Cả ba điểm chạm một mép thước thẳng thì thẳng hàng, dù nằm xiên.","en":"If all three touch one straight edge, they are in a straight line, even when slanting."},
          {"loai":"day","o":[{"vi":"1) Đặt mép thước qua A và C","en":"1) Put a ruler on A and C"},{"vi":"2) B cũng chạm mép thước","en":"2) B touches the edge too"},{"vi":"3) Vậy A, B, C thẳng hàng","en":"3) So A, B, C are in line"}],"alt":{"vi":"Ba ô: 1) Đặt mép thước qua A và C. 2) B cũng chạm mép thước. 3) Vậy A, B, C thẳng hàng.","en":"Three boxes: 1) Put a ruler on A and C. 2) B touches the edge too. 3) So A, B, C are in line."}}),
        q("m2-pt-collinear-tt6", "m2-points-lines", 2,
          {"vi":"Ba điểm A, B, C đang thẳng hàng. Bỏ B, lấy D thay vào. Ba điểm A, D, C thì sao?","en":"A, B, C are in a straight line. Take D instead of B. What about A, D, C?"},
          {"vi":"Không thẳng hàng","en":"Not in line"},
          [{"vi":"Vẫn thẳng hàng","en":"Still in line","loi":{"vi":"Con đặt mép thước qua A và C. Điểm D có chạm không?","en":"Put a ruler on A and C. Does D touch it?"}},
            {"vi":"Thẳng hàng vì nằm ngang","en":"In line, because they are level","loi":{"vi":"Hai điểm ngang nhau rồi. Điểm thứ ba có ngang theo không?","en":"Two points are level. Is the third one level too?"}}],
          {"vi":"Mép thước qua A và C đi qua B, còn D nằm lệch xuống dưới.","en":"A ruler on A and C goes through B, but D is below it."},
          {"loai":"diem","diem":[["A",2,1],["B",5,3],["C",8,5],["D",5,1]],"net":[],"alt":{"vi":"Bốn chấm: A ở dưới bên trái, B ở giữa, C ở trên bên phải, D ở dưới B, ngang với A.","en":"Four dots: A at the bottom left, B in the middle, C at the top right, D below B and level with A."}}),
        q("m2-pt-collinear-tt7", "m2-points-lines", 0,
          {"vi":"Có đúng ba chấm trong hình thẳng hàng. Chấm nào nằm giữa hai chấm kia?","en":"Just three dots in the picture are in a straight line. Which one is between the other two?"},
          {"vi":"Chấm Q","en":"Dot Q"},
          [{"vi":"Chấm S","en":"Dot S","loi":{"vi":"Chấm này có cùng chạm mép thước với hai chấm khác không?","en":"Does this dot touch one ruler edge with two other dots?"}},
            {"vi":"Chấm P","en":"Dot P","loi":{"vi":"Đi dọc mép thước, con gặp chấm này đầu tiên hay ở giữa?","en":"Going along the ruler, do you meet this dot first or in the middle?"}}],
          {"vi":"P, Q, R cùng chạm một mép thước, đi từ P tới R thì gặp Q ở giữa.","en":"P, Q, R touch one ruler edge. Going from P to R, you meet Q in the middle."},
          {"loai":"diem","diem":[["P",2,1],["Q",5,3],["R",8,5],["S",2,4]],"net":[],"alt":{"vi":"Bốn chấm: P ở dưới bên trái, Q ở giữa, R ở trên bên phải, S ở trên bên trái.","en":"Four dots: P at the bottom left, Q in the middle, R at the top right, S at the upper left."}}),
        q("m2-pt-collinear-tt8", "m2-points-lines", 1,
          {"vi":"Bố cắm bốn cọc trong vườn. Căng một sợi dây thẳng thì chạm được ba cọc nào?","en":"There are four posts in the garden. One tight string can touch which three posts?"},
          {"vi":"Cọc M, N và P","en":"Posts M, N and P"},
          [{"vi":"Cọc M, K và P","en":"Posts M, K and P","loi":{"vi":"Con đặt thước từ cọc đầu tới cọc cuối. Cọc giữa có chạm không?","en":"Put a ruler from the first post to the last. Does the middle one touch?"}},
            {"vi":"Cọc M, K và N","en":"Posts M, K and N","loi":{"vi":"Hai cọc nào ngang nhau? Cọc còn lại có ngang theo không?","en":"Which two posts are level? Is the other one level too?"}}],
          {"vi":"M, N, P cùng nằm trên một đường xiên thẳng. K nằm lệch lên trên.","en":"M, N, P lie on one straight slanting line. K is above it."},
          {"loai":"diem","diem":[["M",2,5],["N",6,3],["P",10,1],["K",6,5]],"net":[],"alt":{"vi":"Bốn cọc: M ở trên bên trái, N ở giữa, P ở dưới bên phải, K ở trên N, ngang với M.","en":"Four posts: M at the top left, N in the middle, P at the bottom right, K above N and level with M."}})
      ]
    },
    {
      id: "toan2-tl-gap-khuc-khoi", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: đường gấp khúc, khối trụ, khối cầu","en":"Maths 2 · Spot the slip, change one thing: zigzag lines, cylinders, spheres"}, goal: GOAL,
      levels: [
        lv("m2-ls-lines", "Đường gấp khúc và hình tứ giác", "Bent lines and quadrilaterals"),
        lv("m2-ls-solids", "Nhận biết khối trụ và khối cầu", "Telling cylinders and spheres")
      ],
      questions: [
        q("m2-ls-lines-tt5", "m2-lines-solids", 2,
          {"vi":"Đường gấp khúc có 4 đoạn, hai đầu không chạm nhau. Huy đếm điểm như hình. Đúng chưa?","en":"A zigzag line has 4 parts and its ends do not touch. Huy counts the points as shown. Is it right?"},
          {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con xếp 4 que tính nối nhau rồi đếm cả hai đầu ngoài cùng.","en":"Join 4 sticks in a zigzag, then count the points, both ends too."}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Con xếp que tính nối nhau. Chỗ nối là một điểm hay hai điểm?","en":"Join two sticks. Is the join one point or two?"}}],
          {"vi":"Mỗi đoạn mở thêm 1 điểm, cộng điểm bắt đầu: 4 + 1 = 5 điểm.","en":"Each part adds 1 point, plus the starting point: 4 + 1 = 5 points."},
          {"loai":"day","o":[{"vi":"1) Đường này có 4 đoạn","en":"1) The line has 4 parts"},{"vi":"2) Đoạn liền nhau chung điểm","en":"2) Joined parts share 1 point"},{"vi":"3) Vậy có 4 điểm","en":"3) So there are 4 points"}],"alt":{"vi":"Ba ô: 1) Đường này có 4 đoạn. 2) Đoạn liền nhau chung điểm. 3) Vậy có 4 điểm.","en":"Three boxes: 1) The line has 4 parts. 2) Joined parts share 1 point. 3) So there are 4 points."}}),
        q("m2-ls-lines-tt6", "m2-lines-solids", 1,
          {"vi":"Đổi chỗ hai đoạn đầu của đường gấp khúc cho nhau. Bây giờ cả đường dài mấy xăng-ti-mét?","en":"Swap the first two parts of the zigzag line. How long is the whole line now?"},
          {"vi":"34 cm","en":"34 cm"},
          [{"vi":"25 cm","en":"25 cm","loi":{"vi":"Đổi chỗ thì có mất đi đoạn nào không?","en":"Does swapping make any part disappear?"}},
            {"vi":"23 cm","en":"23 cm","loi":{"vi":"Đường này có mấy đoạn? Con cộng đủ chưa?","en":"How many parts are there? Did you add them all?"}}],
          {"vi":"Vẫn ba đoạn ấy nên độ dài không đổi: 9 + 14 + 11 = 34 cm.","en":"They are the same three parts, so the length is the same: 9 + 14 + 11 = 34 cm."},
          {"loai":"duong","gap":true,"duong":[{"ten":{"vi":"Đường gấp khúc","en":"Zigzag line"},"chang":[{"vi":"14 cm","en":"14 cm"},{"vi":"9 cm","en":"9 cm"},{"vi":"11 cm","en":"11 cm"}]}],"alt":{"vi":"Đường gấp khúc ba đoạn: 14 cm, 9 cm, 11 cm.","en":"A zigzag line with three parts: 14 cm, 9 cm, 11 cm."}}),
        q("m2-ls-lines-tt7", "m2-lines-solids", 2,
          {"vi":"Uốn hết sợi dây 20 cm thành đường gấp khúc có 5 đoạn bằng nhau. Mỗi đoạn dài mấy xăng-ti-mét?","en":"Bend a 20 cm wire into a zigzag line with 5 equal parts. How long is each part?"},
          {"vi":"4 cm","en":"4 cm"},
          [{"vi":"15 cm","en":"15 cm","loi":{"vi":"Năm đoạn dài thế này thì có vượt quá sợi dây không?","en":"Would five parts this long be longer than the wire?"}},
            {"vi":"5 cm","en":"5 cm","loi":{"vi":"Đây là số đoạn hay độ dài một đoạn?","en":"Is this the number of parts or the length of one part?"}}],
          {"vi":"Chia đều sợi dây làm 5 phần: 20 : 5 = 4 cm.","en":"Share the wire into 5 equal parts: 20 ÷ 5 = 4 cm."}),
        q("m2-ls-lines-tt8", "m2-lines-solids", 0,
          {"vi":"Con có sợi dây dài 35 cm để dán theo đường gấp khúc này. Dây có đủ không?","en":"You have 35 cm of string to stick along this zigzag line. Is it enough?"},
          {"vi":"Thiếu 5 cm","en":"5 cm short"},
          [{"vi":"Thừa 8 cm","en":"8 cm left over","loi":{"vi":"Con đi hết đường chưa? Còn đoạn nào nữa không?","en":"Did you follow the whole line? Is any part left?"}},
            {"vi":"Vừa đủ","en":"Just enough","loi":{"vi":"Con cộng từng đoạn một rồi so với sợi dây.","en":"Add the parts one at a time, then compare with the string."}}],
          {"vi":"Cả đường dài 12 + 15 + 13 = 40 cm. 40 − 35 = 5 nên thiếu 5 cm.","en":"The whole line is 12 + 15 + 13 = 40 cm. 40 − 35 = 5, so it is 5 cm short."},
          {"loai":"duong","gap":true,"duong":[{"ten":{"vi":"Đường cần dán","en":"Line to cover"},"chang":[{"vi":"12 cm","en":"12 cm"},{"vi":"15 cm","en":"15 cm"},{"vi":"13 cm","en":"13 cm"}]}],"alt":{"vi":"Đường gấp khúc ba đoạn: 12 cm, 15 cm, 13 cm.","en":"A zigzag line with three parts: 12 cm, 15 cm, 13 cm."}}),
        q("m2-ls-solids-tt5", "m2-lines-solids", 1,
          {"vi":"Chi đặt lon sữa hình trụ nằm ngang rồi nghĩ như hình. Chi nghĩ đúng chưa?","en":"Chi lays a milk tin, a cylinder, on its side and thinks as shown. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Con lấy một cái lon, đặt nằm rồi sờ hai đầu xem.","en":"Lay a tin on its side and feel the two ends."}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Đặt nằm thì cái lon có đổi hình không?","en":"Does a tin change its shape when it lies down?"}}],
          {"vi":"Đứng hay nằm, lon vẫn có hai đáy tròn phẳng và mặt bên cong: vẫn là khối trụ.","en":"Standing or lying, it still has two flat round ends and a curved side: still a cylinder."},
          {"loai":"day","o":[{"vi":"1) Lúc đứng: có 2 đáy tròn","en":"1) Standing: 2 round ends"},{"vi":"2) Lúc nằm: vẫn 2 đáy tròn","en":"2) Lying: still 2 round ends"},{"vi":"3) Vậy vẫn là khối trụ","en":"3) So it is still a cylinder"}],"alt":{"vi":"Ba ô: 1) Lúc đứng: có 2 đáy tròn. 2) Lúc nằm: vẫn 2 đáy tròn. 3) Vậy vẫn là khối trụ.","en":"Three boxes: 1) Standing: 2 round ends. 2) Lying: still 2 round ends. 3) So it is still a cylinder."}}),
        q("m2-ls-solids-tt6", "m2-lines-solids", 0,
          {"vi":"Có khối trụ bằng đất nặn. Con vuốt nhọn một đầu như đầu bút chì. Bây giờ thì sao?","en":"You have a clay cylinder. You squeeze one end to a point, like a pencil. What about it now?"},
          {"vi":"Không còn là khối trụ","en":"It is no longer a cylinder"},
          [{"vi":"Vẫn là khối trụ","en":"It is still a cylinder","loi":{"vi":"Con đếm lại các đáy tròn phẳng xem còn mấy.","en":"Count the flat round ends again. How many are left?"}},
            {"vi":"Thành khối cầu","en":"It becomes a sphere","loi":{"vi":"Khối này có tròn đều ở mọi phía như quả bóng không?","en":"Is it round all over, like a ball?"}}],
          {"vi":"Khối trụ có hai đáy tròn phẳng bằng nhau. Vuốt nhọn một đầu thì mất một đáy.","en":"A cylinder has two equal flat round ends. Squeezing one to a point removes an end."}),
        q("m2-ls-solids-tt7", "m2-lines-solids", 2,
          {"vi":"Một khối đặt nằm thì lăn được, dựng đứng thì xếp chồng được. Đó là khối gì?","en":"A solid can roll when lying down, and can be stacked when standing. What is it?"},
          {"vi":"Khối trụ","en":"Cylinder"},
          [{"vi":"Khối cầu","en":"Sphere","loi":{"vi":"Con thử chồng hai quả bóng lên nhau xem.","en":"Try to put one ball on top of another."}},
            {"vi":"Khối lập phương","en":"Cube","loi":{"vi":"Con đẩy một khối gỗ vuông trên bàn. Nó lăn tròn hay trượt đi?","en":"Push a wooden block on a table. Does it roll or slide?"}}],
          {"vi":"Mặt bên cong nên lăn được. Hai đáy phẳng nên xếp chồng được.","en":"The curved side lets it roll. The two flat ends let it stack."}),
        q("m2-ls-solids-tt8", "m2-lines-solids", 0,
          {"vi":"Trò chơi cần một vật lăn được về mọi phía. Con chọn vật nào?","en":"A game needs something that rolls in every direction. Which do you choose?"},
          {"vi":"Quả bóng bàn","en":"Table tennis ball"},
          [{"vi":"Lon nước ngọt","en":"Drink can","loi":{"vi":"Đặt nằm, vật này lăn được sang mấy phía?","en":"Lying down, how many ways can this roll?"}},
            {"vi":"Cuộn băng dính","en":"Roll of tape","loi":{"vi":"Con thử đẩy nó sang ngang xem có lăn không.","en":"Try to push it sideways. Does it roll?"}}],
          {"vi":"Quả bóng bàn là khối cầu, tròn ở mọi phía. Lon và cuộn băng dính chỉ lăn theo mặt cong.","en":"The ball is a sphere, round all over. A can or a roll of tape rolls only on its curved side."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2TimLoi4Drills };
})(typeof window === 'undefined' ? globalThis : window);

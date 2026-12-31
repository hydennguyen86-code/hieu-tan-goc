/* Bộ luyện Toán 2 cho các bài mới, phần 9: 8 kĩ năng, mỗi kĩ năng thêm 4 câu (de3 đọc hình rồi nghĩ, de4 nghĩ ngược hoặc chọn, tt3 đời thực, tt4 đổi một điều hoặc xét lời bạn), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-bai-moi-9.test.js.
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
    'dong-ho': function (h) {
      var n = h.mat.length, R = 88, s = '', most = 1;
      h.mat.forEach(function (m, i) {
        var cx = n === 1 ? 200 : 103 + i * 194, cy = 98, k, at = function (r, t) { t *= Math.PI / 30; return [cx + r * Math.sin(t), cy - r * Math.cos(t)]; }, p, e;
        s += dot(cx, cy, R, '#ffffff', ' data-face="' + i + '"');
        for (k = 0; k < 60; k += 1) { p = at(R - 2, k); e = at(R - (k % 5 ? 6 : 11), k); s += ln(p[0], p[1], e[0], e[1], k % 5 ? LINE : INK, k % 5 ? 1 : 3); }
        for (k = 1; k <= 12; k++) { p = at(R - 24, k * 5); s += tx(p[0], p[1] + 8, String(k)).replace('"24"', '"22"'); }
        p = at(28, (m.gio % 12) * 5 + m.phut / 12); s += ln(cx, cy, p[0], p[1], INK, 7, ' data-hand="hour"');
        p = at(44, m.phut); s += ln(cx, cy, p[0], p[1], BLUE, 4, ' data-hand="minute"') + '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>';
        s += label(cx, 214, m.nhan, n === 1 ? 34 : 17); most = Math.max(most, rows(m.nhan, n === 1 ? 34 : 17));
      });
      return [208 + most * 23, s];
    },
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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
    'duong': function (h) {
      var len = function (c) { var t = two(c).vi, ps = t.match(/(\d+)\/(\d+)/), v = ps ? ps[1] / ps[2] : Number(t.replace(/[^\d,]/g, '').replace(',', '.')); return /km/.test(t) ? v * 1000 : v; }, s = '', y = 32;
      var sum = h.duong.map(function (d) { return d.chang.reduce(function (a, c) { return a + len(c); }, 0); }), full = Math.max.apply(null, sum), best = h.duong.length > 1 ? 330 : 350;
      h.duong.forEach(function (d, i) {
        var x = 24, w = best * sum[i] / full, low = 78, free = d.chang.reduce(function (a, c) { return a + Math.max(0, len(c) - 0); }, 0);
        var px = d.chang.map(function (c) { return Math.max(low, len(c) / free * w); }), over = px.reduce(function (a, b) { return a + b; }, 0) - w;
        if (over > 0) px = px.map(function (p) { return p === Math.max.apply(null, px) ? p - over : p; });
        s += sw(16, y, d.ten, 'start');
        d.chang.forEach(function (c, k) { s += ln(x, y + 48, x + px[k], y + 48, i ? '#d97706' : '#16a34a', 6, ' data-part="leg"') + sw(x + px[k] / 2, y + 36, c); x += px[k]; });
        x = 24; s += dot(x, y + 48, 8, '#ffffff'); px.forEach(function (p, k) { x += p; s += dot(x, y + 48, k === px.length - 1 ? 9 : 6, k === px.length - 1 ? RED : '#ffffff'); });
        y += 92;
      });
      return [y - 12, s];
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

  KL.toan2BaiMoi9Drills = [
    {
      id: "toan2-bm-dong-ho-lich-2", title: {"vi":"Toán 2 · Luyện xem đồng hồ và tờ lịch (thêm)","en":"Maths 2 · Practise clocks and calendars (more)"}, goal: GOAL,
      levels: [
        lv("m2-ck-time", "Xem đồng hồ đến 15 phút, 30 phút và đổi giờ chiều", "Reading clocks to 15 and 30 minutes, and afternoon hours"),
        lv("m2-ck-calendar", "Tìm thứ, ngày trên tờ lịch", "Finding days and dates on a calendar")
      ],
      questions: [
        q("m2-ck-time-de3", "m2-clock", 1,
          {"vi":"Hai đồng hồ đều chỉ giờ buổi sáng. Việc nào diễn ra trước?","en":"Both clocks show morning times. Which one happens first?"},
          {"vi":"Đọc sách trước","en":"Reading is first"},
          [{"vi":"Học vẽ trước","en":"Art is first","loi":{"vi":"Hai đồng hồ cùng qua 8 giờ. Con so tiếp kim dài nhé.","en":"Both clocks are past 8. Now compare the long hands."}},
            {"vi":"Hai việc cùng lúc","en":"Both at once","loi":{"vi":"Kim dài ở hai đồng hồ có chỉ cùng một chỗ không?","en":"Do the long hands point to the same place?"}}],
          {"vi":"Đọc sách lúc 8 giờ 15 phút, Học vẽ lúc 8 giờ 30 phút. 15 phút tới trước 30 phút.","en":"Reading is at 8:15 and Art is at 8:30. 15 minutes past comes before 30 minutes past."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":30,"nhan":{"vi":"Học vẽ","en":"Art"}},{"gio":8,"phut":15,"nhan":{"vi":"Đọc sách","en":"Reading"}}],"alt":{"vi":"Hai đồng hồ buổi sáng, kim ngắn đều qua số 8. Học vẽ: kim dài chỉ số 6. Đọc sách: kim dài chỉ số 3.","en":"Two morning clocks, short hands just past 8. Art: long hand on 6. Reading: long hand on 3."}}),
        q("m2-ck-time-de4", "m2-clock", 0,
          {"vi":"Phim vừa hết lúc đồng hồ chỉ như hình. Phim dài nửa giờ. Phim bắt đầu lúc nào?","en":"A cartoon has just ended at the time shown. It lasted half an hour. When did it start?"},
          {"vi":"9 giờ","en":"9:00"},
          [{"vi":"9 giờ 15 phút","en":"9:15","loi":{"vi":"Kim dài đi từ số 12 tới số 6 là nửa giờ. Con quay ngược lại xem.","en":"The long hand takes half an hour from 12 to 6. Turn it back."}},
            {"vi":"10 giờ","en":"10:00","loi":{"vi":"Phim bắt đầu trước hay sau khi hết phim?","en":"Does a cartoon start before or after it ends?"}}],
          {"vi":"Đồng hồ chỉ 9 giờ 30 phút. Lùi lại 30 phút thì được 9 giờ.","en":"The clock shows 9:30. Go back 30 minutes and you get 9:00."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":30,"nhan":{"vi":"Hết phim","en":"The end"}}],"alt":{"vi":"Đồng hồ lúc hết phim: kim ngắn ở giữa số 9 và số 10, kim dài chỉ số 6.","en":"Clock at the end: short hand between 9 and 10, long hand on 6."}}),
        q("m2-ck-time-tt3", "m2-clock", 2,
          {"vi":"Lớp bơi bắt đầu lúc 15 giờ. An tới nơi lúc đồng hồ chỉ như hình. An tới thế nào?","en":"Swimming starts at 15:00. An gets there at the time shown. How is that?"},
          {"vi":"Muộn 30 phút","en":"30 minutes late"},
          [{"vi":"Vừa đúng giờ","en":"Just on time","loi":{"vi":"Kim ngắn hợp rồi. Còn kim dài đang chỉ số mấy?","en":"The short hand fits. Where does the long hand point?"}},
            {"vi":"Sớm hơn 1 giờ","en":"Over 1 hour early","loi":{"vi":"Con đếm tiếp từ 12 giờ trưa: 13, 14, 15. Đó là mấy giờ chiều?","en":"Count on from 12 noon: 13, 14, 15. Which hour of the afternoon is that?"}}],
          {"vi":"15 giờ là 3 giờ chiều. Đồng hồ chỉ 3 giờ 30 phút chiều nên muộn 30 phút.","en":"15:00 is 3 o’clock in the afternoon. The clock shows 3:30, so that is 30 minutes late."},
          {"loai":"dong-ho","mat":[{"gio":3,"phut":30,"nhan":{"vi":"Buổi chiều","en":"Afternoon"}}],"alt":{"vi":"Đồng hồ buổi chiều: kim ngắn ở giữa số 3 và số 4, kim dài chỉ số 6.","en":"Afternoon clock: short hand between 3 and 4, long hand on 6."}}),
        q("m2-ck-time-tt4", "m2-clock", 2,
          {"vi":"Nam nhìn đồng hồ rồi nói: “6 giờ 3 phút.” Nam nói đúng không?","en":"Nam looks at the clock and says: “It is 6:03.” Is Nam right?"},
          {"vi":"Sai, là 6 giờ 15 phút","en":"No, it is 6:15"},
          [{"vi":"Đúng, là 6 giờ 3 phút","en":"Yes, it is 6:03","loi":{"vi":"Từ số 12, con đếm thêm 5 qua từng số xem được mấy phút.","en":"Start at 12 and count in fives at each number. How many minutes?"}},
            {"vi":"Sai, là 3 giờ 30 phút","en":"No, it is 3:30","loi":{"vi":"Kim ngắn cho biết giờ. Kim nào ngắn hơn?","en":"The short hand tells the hour. Which hand is shorter?"}}],
          {"vi":"Kim dài chỉ số 3 là 5, 10, 15 phút. Kim ngắn vừa qua số 6 nên là 6 giờ 15 phút.","en":"The long hand on 3 means 5, 10, 15 minutes. The short hand is just past 6, so it is 6:15."},
          {"loai":"dong-ho","mat":[{"gio":6,"phut":15,"nhan":{"vi":"Buổi sáng","en":"Morning"}}],"alt":{"vi":"Đồng hồ buổi sáng: kim ngắn qua số 6 một chút, kim dài chỉ số 3.","en":"Morning clock: short hand just past 6, long hand on 3."}}),
        q("m2-ck-calendar-de3", "m2-clock", 0,
          {"vi":"Hai việc nào trong tháng 3 cách nhau đúng một tuần?","en":"Which two events in March are exactly one week apart?"},
          {"vi":"Trồng cây và Vẽ tranh","en":"Planting and Art"},
          [{"vi":"Hội khoẻ và Trồng cây","en":"Sports and Planting","loi":{"vi":"Một tuần có mấy ngày? Con đếm từ ngày việc đầu tới ngày việc sau.","en":"How many days are in a week? Count from the first date to the next."}},
            {"vi":"Hội khoẻ và Vẽ tranh","en":"Sports and Art","loi":{"vi":"Ở giữa hai việc này còn một việc nữa. Con đếm lại xem mấy ngày.","en":"There is another event between these two. Count the days again."}}],
          {"vi":"Một tuần có 7 ngày. 21 − 14 = 7. Còn 14 − 6 = 8 và 21 − 6 = 15.","en":"A week has 7 days. 21 − 14 = 7. But 14 − 6 = 8 and 21 − 6 = 15."},
          {"loai":"bang","cot":[{"vi":"Việc","en":"Event"},{"vi":"Ngày","en":"Date"}],"hang":[[{"vi":"Hội khoẻ","en":"Sports"},"6"],[{"vi":"Trồng cây","en":"Planting"},"14"],[{"vi":"Vẽ tranh","en":"Art"},"21"]],"alt":{"vi":"Bảng tháng 3: Hội khoẻ ngày 6, Trồng cây ngày 14, Vẽ tranh ngày 21.","en":"Table for March: Sports on the 6th, Planting on the 14th, Art on the 21st."}}),
        q("m2-ck-calendar-de4", "m2-clock", 1,
          {"vi":"Bảng ghi hai Chủ nhật liền nhau. Chủ nhật tuần trước là ngày mấy?","en":"The table shows two Sundays in a row. What date was last Sunday?"},
          {"vi":"Ngày 11","en":"The 11th"},
          [{"vi":"Ngày 13","en":"The 13th","loi":{"vi":"Con đếm lùi từng ngày: Thứ Bảy, Thứ Sáu… tới Chủ nhật là mấy ngày?","en":"Count back day by day: Saturday, Friday… How many days until Sunday?"}},
            {"vi":"Ngày 25","en":"The 25th","loi":{"vi":"Tuần trước thì số ngày bé hơn hay lớn hơn 18?","en":"For last week, is the date smaller or bigger than 18?"}}],
          {"vi":"Từ Chủ nhật này lùi về Chủ nhật trước là 7 ngày: 18 − 7 = 11.","en":"From this Sunday back to the one before is 7 days: 18 − 7 = 11."},
          {"loai":"bang","cot":[{"vi":"Tuần","en":"Week"},{"vi":"Chủ nhật","en":"Sunday"}],"hang":[[{"vi":"Tuần trước","en":"Last week"},"?"],[{"vi":"Tuần này","en":"This week"},"18"]],"alt":{"vi":"Bảng hai Chủ nhật: tuần trước chưa biết, tuần này ngày 18.","en":"Table of two Sundays: last week unknown, this week the 18th."}}),
        q("m2-ck-calendar-tt3", "m2-clock", 1,
          {"vi":"Hôm nay là Thứ Ba. Sinh nhật Hà vào Thứ Sáu tuần này. Hôm đó là ngày mấy?","en":"Today is Tuesday. Ha’s birthday is this Friday. What date is that?"},
          {"vi":"Ngày 13","en":"The 13th"},
          [{"vi":"Ngày 12","en":"The 12th","loi":{"vi":"Con vừa đếm vừa đọc tên từng thứ. Hôm ấy đã tới Thứ Sáu chưa?","en":"Count and say each day’s name. Is it Friday yet?"}},
            {"vi":"Ngày 14","en":"The 14th","loi":{"vi":"Hôm nay đã là ngày 10. Ngày mai là ngày mấy?","en":"Today is already the 10th. What date is tomorrow?"}}],
          {"vi":"Thứ Tư 11, Thứ Năm 12, Thứ Sáu 13. Sinh nhật Hà là ngày 13.","en":"Wednesday 11, Thursday 12, Friday 13. Ha’s birthday is on the 13th."},
          {"loai":"day","o":[{"vi":"Thứ Ba: 10","en":"Tue: 10"},{"vi":"Thứ Tư: ?","en":"Wed: ?"},{"vi":"Thứ Năm: ?","en":"Thu: ?"},{"vi":"Thứ Sáu: ?","en":"Fri: ?"}],"alt":{"vi":"Bốn ngày liền nhau: Thứ Ba ngày 10, rồi Thứ Tư, Thứ Năm, Thứ Sáu chưa ghi ngày.","en":"Four days in a row: Tuesday the 10th, then Wednesday, Thursday and Friday with no dates."}}),
        q("m2-ck-calendar-tt4", "m2-clock", 0,
          {"vi":"Lớp định đi chơi Thứ Sáu ngày 15, rồi đổi sang sớm hơn 2 ngày. Đó là hôm nào?","en":"The class trip was on Friday the 15th. Now it is 2 days earlier. When is it?"},
          {"vi":"Thứ Tư ngày 13","en":"Wednesday the 13th"},
          [{"vi":"Chủ nhật ngày 17","en":"Sunday the 17th","loi":{"vi":"Đi sớm hơn thì đi trước hay sau ngày 15?","en":"If it is earlier, is it before or after the 15th?"}},
            {"vi":"Thứ Năm ngày 13","en":"Thursday the 13th","loi":{"vi":"Con lùi số ngày và tên thứ cùng một lúc xem.","en":"Step back the date and the day name together."}}],
          {"vi":"Lùi 1 ngày: Thứ Năm ngày 14. Lùi 2 ngày: Thứ Tư ngày 13.","en":"Back 1 day: Thursday the 14th. Back 2 days: Wednesday the 13th."})
      ]
    },
    {
      id: "toan2-bm-do-dai-2", title: {"vi":"Toán 2 · Luyện đề-xi-mét, mét, ki-lô-mét (thêm)","en":"Maths 2 · Practise decimetres, metres and kilometres (more)"}, goal: GOAL,
      levels: [
        lv("m2-le-units", "Đổi và chọn đơn vị dm, m, km", "Converting and choosing dm, m and km"),
        lv("m2-le-measure", "Đọc số đo trên thước và tính độ dài", "Reading a ruler and working out lengths")
      ],
      questions: [
        q("m2-le-units-de3", "m2-lengths", 2,
          {"vi":"Xếp ba sợi dây trong bảng từ ngắn đến dài. Cách nào đúng?","en":"Put the three ropes in order, shortest first. Which is right?"},
          {"vi":"A, C, B","en":"A, C, B"},
          [{"vi":"B, C, A","en":"B, C, A","loi":{"vi":"1, 9, 80 là các số. Nhưng đơn vị của ba dây có giống nhau không?","en":"The numbers are 1, 9 and 80. But are the units the same?"}},
            {"vi":"C, A, B","en":"C, A, B","loi":{"vi":"1 dm là 10 cm. Con đổi dây C ra cm rồi so với dây A.","en":"1 dm is 10 cm. Change rope C into cm, then compare it with rope A."}}],
          {"vi":"Đổi hết ra cm: dây A 80 cm, dây C 90 cm, dây B 100 cm.","en":"Change all to cm: rope A 80 cm, rope C 90 cm, rope B 100 cm."},
          {"loai":"bang","cot":[{"vi":"Dây","en":"Rope"},{"vi":"Độ dài","en":"Length"}],"hang":[["A","80 cm"],["B","1 m"],["C","9 dm"]],"alt":{"vi":"Bảng: dây A 80 cm, dây B 1 m, dây C 9 dm.","en":"Table: rope A 80 cm, rope B 1 m, rope C 9 dm."}}),
        q("m2-le-units-de4", "m2-lengths", 2,
          {"vi":"Trong bảng có một chỗ ghi nhầm đơn vị. Đó là đồ vật nào?","en":"One item in the table has the wrong unit. Which one?"},
          {"vi":"Bút chì","en":"Pencil"},
          [{"vi":"Bàn học","en":"Desk","loi":{"vi":"Con đo thử bàn của con xem được mấy gang tay.","en":"Measure your own desk. How many hand spans is it?"}},
            {"vi":"Lớp học","en":"Classroom","loi":{"vi":"Con bước từ đầu lớp tới cuối lớp. Bao nhiêu bước dài?","en":"Walk from one end of your classroom to the other. How many big steps?"}}],
          {"vi":"Bút chì dài 15 cm thôi. 15 m thì dài hơn cả lớp học 8 m.","en":"A pencil is only 15 cm long. 15 m is longer than the 8 m classroom."},
          {"loai":"bang","cot":[{"vi":"Đồ vật","en":"Item"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Bàn học","en":"Desk"},"12 dm"],[{"vi":"Lớp học","en":"Classroom"},"8 m"],[{"vi":"Bút chì","en":"Pencil"},"15 m"]],"alt":{"vi":"Bảng: bàn học 12 dm, lớp học 8 m, bút chì 15 m.","en":"Table: desk 12 dm, classroom 8 m, pencil 15 m."}}),
        q("m2-le-units-tt3", "m2-lengths", 0,
          {"vi":"Dải ruy băng dài 1 m. Cắt 3 dm để buộc quà thì còn mấy đề-xi-mét?","en":"A ribbon is 1 m long. You cut off 3 dm for a gift. How many decimetres are left?"},
          {"vi":"7 dm","en":"7 dm"},
          [{"vi":"2 dm","en":"2 dm","loi":{"vi":"1 ở đây là 1 mét. Con đổi ra đề-xi-mét trước nhé.","en":"The 1 here means 1 metre. Change it into decimetres first."}},
            {"vi":"97 dm","en":"97 dm","loi":{"vi":"100 là số xăng-ti-mét trong 1 mét. Còn đề-xi-mét thì sao?","en":"100 is how many centimetres make 1 metre. What about decimetres?"}}],
          {"vi":"1 m = 10 dm. Còn lại 10 − 3 = 7 dm.","en":"1 m = 10 dm. 10 − 3 = 7 dm are left."}),
        q("m2-le-units-tt4", "m2-lengths", 1,
          {"vi":"Huy đi bộ 900 m. Mai nói: “Thế là chưa tới 1 km.” Mai nói đúng không?","en":"Huy walks 900 m. Mai says: “That is not 1 km yet.” Is Mai right?"},
          {"vi":"Đúng, còn 100 m nữa","en":"Yes, 100 m to go"},
          [{"vi":"Sai, vừa tròn 1 km","en":"No, it is just 1 km","loi":{"vi":"1 km là mấy trăm mét? Con đếm từng trăm xem.","en":"How many hundreds of metres make 1 km? Count in hundreds."}},
            {"vi":"Sai, đã hơn 1 km","en":"No, it is over 1 km","loi":{"vi":"Số 900 to hơn số 1, nhưng hai đơn vị có giống nhau không?","en":"900 is a bigger number than 1, but are the units the same?"}}],
          {"vi":"1 km = 1 000 m. 900 m thêm 100 m mới đủ 1 000 m.","en":"1 km = 1,000 m. 900 m needs 100 m more to make 1,000 m."}),
        q("m2-le-measure-de3", "m2-lengths", 1,
          {"vi":"Bút sáp đặt trên thước như hình. Bút sáp dài mấy xăng-ti-mét?","en":"A crayon lies on a ruler, as shown. How many centimetres long is it?"},
          {"vi":"7 cm","en":"7 cm"},
          [{"vi":"9 cm","en":"9 cm","loi":{"vi":"Đầu bên trái của bút có nằm ở vạch 0 không?","en":"Is the left end of the crayon at 0?"}},
            {"vi":"8 cm","en":"8 cm","loi":{"vi":"Con đếm khoảng trống giữa các vạch, đừng đếm vạch.","en":"Count the gaps between the marks, not the marks."}}],
          {"vi":"Bút nằm từ vạch 2 tới vạch 9 nên dài 9 − 2 = 7 cm.","en":"The crayon goes from 2 to 9, so it is 9 − 2 = 7 cm long."},
          {"loai":"thuoc","dai":10,"tu":2,"den":9,"nhan":{"vi":"Bút sáp","en":"Crayon"},"alt":{"vi":"Thước 10 cm, bút sáp nằm từ vạch 2 tới vạch 9.","en":"10 cm ruler, a crayon lies from mark 2 to mark 9."}}),
        q("m2-le-measure-de4", "m2-lengths", 0,
          {"vi":"Que nằm trên thước như hình. Nối thêm mấy xăng-ti-mét để que dài 9 cm?","en":"A stick lies on a ruler, as shown. How many more centimetres make it 9 cm long?"},
          {"vi":"4 cm","en":"4 cm"},
          [{"vi":"1 cm","en":"1 cm","loi":{"vi":"Que kéo tới vạch 9 thì có dài 9 cm không? Nhìn đầu bên trái xem.","en":"If the stick reaches mark 9, is it 9 cm long? Look at the left end."}},
            {"vi":"5 cm","en":"5 cm","loi":{"vi":"Đó là độ dài của que bây giờ. Con còn thiếu mấy nữa?","en":"That is how long the stick is now. How much is missing?"}}],
          {"vi":"Que từ vạch 3 tới vạch 8 dài 5 cm. Cần thêm 9 − 5 = 4 cm.","en":"From 3 to 8 the stick is 5 cm long. It needs 9 − 5 = 4 cm more."},
          {"loai":"thuoc","dai":10,"tu":3,"den":8,"nhan":{"vi":"Que gỗ","en":"Stick"},"alt":{"vi":"Thước 10 cm, que gỗ nằm từ vạch 3 tới vạch 8.","en":"10 cm ruler, a stick lies from mark 3 to mark 8."}}),
        q("m2-le-measure-tt3", "m2-lengths", 2,
          {"vi":"Có hai đường tới trường. Đi đường A ngắn hơn đường B mấy mét?","en":"There are two paths to school. How many metres shorter is path A than path B?"},
          {"vi":"5 m","en":"5 m"},
          [{"vi":"10 m","en":"10 m","loi":{"vi":"Con mới so chặng đầu. Mỗi đường có mấy chặng?","en":"You compared only the first parts. How many parts does each path have?"}},
            {"vi":"55 m","en":"55 m","loi":{"vi":"Đó là cả một đường. Câu hỏi hỏi ngắn hơn mấy mét cơ.","en":"That is one whole path. The question asks how much shorter."}}],
          {"vi":"Đường A: 30 + 25 = 55 m. Đường B: 40 + 20 = 60 m. Ngắn hơn 60 − 55 = 5 m.","en":"Path A: 30 + 25 = 55 m. Path B: 40 + 20 = 60 m. It is 60 − 55 = 5 m shorter."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường A","en":"Path A"},"chang":[{"vi":"30 m","en":"30 m"},{"vi":"25 m","en":"25 m"}]},{"ten":{"vi":"Đường B","en":"Path B"},"chang":[{"vi":"40 m","en":"40 m"},{"vi":"20 m","en":"20 m"}]}],"alt":{"vi":"Hai đường: đường A có hai chặng 30 m và 25 m; đường B có hai chặng 40 m và 20 m.","en":"Two paths: path A has parts of 30 m and 25 m; path B has parts of 40 m and 20 m."}}),
        q("m2-le-measure-tt4", "m2-lengths", 2,
          {"vi":"Băng giấy 40 cm cắt làm hai. Nếu đoạn đầu dài thêm 5 cm thì đoạn kia thế nào?","en":"A 40 cm strip is cut in two. If the first piece is 5 cm longer, what about the other?"},
          {"vi":"Ngắn đi 5 cm","en":"5 cm shorter"},
          [{"vi":"Dài thêm 5 cm","en":"5 cm longer","loi":{"vi":"Cả hai đoạn cùng dài ra thì ghép lại còn là 40 cm không?","en":"If both pieces get longer, do they still make 40 cm?"}},
            {"vi":"Vẫn dài như cũ","en":"Just as long","loi":{"vi":"Con cắt thử một băng giấy, dời chỗ cắt đi một chút xem.","en":"Try it with a paper strip. Move the cut a little and look."}}],
          {"vi":"Cả băng vẫn là 40 cm. Bên này thêm 5 cm thì bên kia bớt 5 cm.","en":"The whole strip is still 40 cm. One side gets 5 cm more, so the other gets 5 cm less."})
      ]
    },
    {
      id: "toan2-bm-bieu-do-2", title: {"vi":"Toán 2 · Luyện kiểm đếm và biểu đồ tranh (thêm)","en":"Maths 2 · Practise tallies and pictographs (more)"}, goal: GOAL,
      levels: [
        lv("m2-pg-read", "Đọc vạch kiểm đếm và biểu đồ tranh", "Reading tally marks and pictographs"),
        lv("m2-pg-compare", "So sánh và tính từ biểu đồ tranh", "Comparing and working out from pictographs")
      ],
      questions: [
        q("m2-pg-read-de3", "m2-pictograph", 0,
          {"vi":"Mỗi bó là 5 vạch, mỗi vạch là 1 quả. Loại quả nào nhiều nhất?","en":"Each bundle is 5 marks, and each mark is 1 fruit. Which fruit has the most?"},
          {"vi":"Quả cam","en":"Oranges"},
          [{"vi":"Quả xoài","en":"Mangoes","loi":{"vi":"Con xoè một bàn tay cho 1 bó, rồi thêm các ngón cho vạch lẻ.","en":"Show one hand for 1 bundle, then add fingers for the single marks."}},
            {"vi":"Quả ổi","en":"Guavas","loi":{"vi":"Con đếm cả vạch lẻ nữa. Có loại nào hơn loại này không?","en":"Count the single marks too. Does any fruit have more than this?"}}],
          {"vi":"Cam: 5 + 5 + 1 = 11. Xoài: 5 + 4 = 9. Ổi: 5 + 5 = 10.","en":"Oranges: 5 + 5 + 1 = 11. Mangoes: 5 + 4 = 9. Guavas: 5 + 5 = 10."},
          {"loai":"bang","cot":[{"vi":"Quả","en":"Fruit"},{"vi":"Số vạch","en":"Marks"}],"hang":[[{"vi":"Xoài","en":"Mango"},{"vi":"1 bó 4 vạch","en":"1 bundle, 4"}],[{"vi":"Ổi","en":"Guava"},{"vi":"2 bó","en":"2 bundles"}],[{"vi":"Cam","en":"Orange"},{"vi":"2 bó 1 vạch","en":"2 bundles, 1"}]],"alt":{"vi":"Bảng đếm vạch: xoài 1 bó 4 vạch, ổi 2 bó, cam 2 bó 1 vạch.","en":"Mark table: mango 1 bundle and 4, guava 2 bundles, orange 2 bundles and 1."}}),
        q("m2-pg-read-de4", "m2-pictograph", 1,
          {"vi":"Vườn có 16 bông: cúc, hồng và sen. Biểu đồ chưa vẽ sen. Có mấy bông sen?","en":"A garden has 16 flowers: daisies, roses and lotuses. The chart has no lotuses yet. How many are there?"},
          {"vi":"4 bông","en":"4 flowers"},
          [{"vi":"12 bông","en":"12 flowers","loi":{"vi":"Đó là hoa đã vẽ trong biểu đồ. Sen thì chưa vẽ.","en":"Those are the flowers in the chart. The lotuses are not there yet."}},
            {"vi":"9 bông","en":"9 flowers","loi":{"vi":"Con mới bớt một hàng. Biểu đồ có mấy hàng?","en":"You took away only one row. How many rows are there?"}}],
          {"vi":"Cúc và hồng có 5 + 7 = 12 bông. Sen có 16 − 12 = 4 bông.","en":"Daisies and roses make 5 + 7 = 12. There are 16 − 12 = 4 lotuses."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"bông hoa","en":"flower"},"hang":[{"soHinh":5,"nhan":{"vi":"Hoa cúc","en":"Daisies"}},{"soHinh":7,"nhan":{"vi":"Hoa hồng","en":"Roses"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 1 bông hoa: hoa cúc 5, hoa hồng 7.","en":"Picture graph, each picture is 1 flower: daisies 5, roses 7."}}),
        q("m2-pg-read-tt3", "m2-pictograph", 1,
          {"vi":"Biểu đồ ghi các con vật trong một góc vườn. Có mấy con không biết bay?","en":"The chart shows animals in a garden corner. How many cannot fly?"},
          {"vi":"10 con","en":"10 animals"},
          [{"vi":"16 con","en":"16 animals","loi":{"vi":"Con đếm hết cả biểu đồ rồi. Con nào có cánh để bay?","en":"You counted the whole chart. Which animals have wings to fly?"}},
            {"vi":"6 con","en":"6 animals","loi":{"vi":"Con tìm được một loại rồi. Còn loại nào không bay nữa?","en":"You found one kind. Is there another kind that cannot fly?"}}],
          {"vi":"Cá và rùa không biết bay: 6 + 4 = 10 con. Chim sâu thì bay được.","en":"Fish and turtles cannot fly: 6 + 4 = 10. The little birds can fly."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"con vật","en":"animal"},"hang":[{"soHinh":6,"nhan":{"vi":"Cá vàng","en":"Goldfish"}},{"soHinh":6,"nhan":{"vi":"Chim sâu","en":"Little birds"}},{"soHinh":4,"nhan":{"vi":"Rùa","en":"Turtles"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 1 con vật: cá vàng 6, chim sâu 6, rùa 4.","en":"Picture graph, each picture is 1 animal: goldfish 6, little birds 6, turtles 4."}}),
        q("m2-pg-read-tt4", "m2-pictograph", 0,
          {"vi":"Chi xếp hai hàng nắp chai. Chi nói: “Hàng dài hơn luôn nhiều nắp hơn.” Chi đúng không?","en":"Chi makes two rows of bottle caps. Chi says: “The longer row always has more.” Is Chi right?"},
          {"vi":"Sai, phải đếm nắp","en":"No, count the caps"},
          [{"vi":"Đúng, dài là nhiều","en":"Yes, longer is more","loi":{"vi":"Con xếp 3 nắp thật thưa, rồi 5 nắp sát nhau. Hàng nào dài hơn?","en":"Put 3 caps far apart and 5 caps close together. Which row is longer?"}},
            {"vi":"Sai, ngắn mới nhiều","en":"No, shorter has more","loi":{"vi":"Con xếp 2 nắp sát nhau cạnh 5 nắp thật thưa rồi đếm.","en":"Put 2 caps close together next to 5 caps far apart. Then count."}}],
          {"vi":"Xếp thưa thì hàng dài ra mà số nắp vẫn thế. Phải đếm mới biết.","en":"Caps far apart make a longer row, but the number stays the same. You have to count."}),
        q("m2-pg-compare-de3", "m2-pictograph", 2,
          {"vi":"Hai loại nào gộp lại thì bằng số ly nước lọc?","en":"Which two drinks together make the same number as the water?"},
          {"vi":"Sữa và nước cam","en":"Milk and orange"},
          [{"vi":"Sữa và nước dừa","en":"Milk and coconut","loi":{"vi":"Con đếm hình ở hai hàng này rồi so với hàng nước lọc.","en":"Count the pictures in these two rows. Compare with the water."}},
            {"vi":"Nước cam và nước dừa","en":"Orange and coconut","loi":{"vi":"Con gộp thử hai hàng này. Có bằng hàng nước lọc không?","en":"Put these two rows together. Is it the same as the water?"}}],
          {"vi":"Sữa 4 ly, nước cam 3 ly: 4 + 3 = 7, bằng nước lọc.","en":"Milk 4 and orange 3: 4 + 3 = 7, the same as water."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"ly","en":"cup"},"hang":[{"soHinh":3,"nhan":{"vi":"Nước cam","en":"Orange"}},{"soHinh":7,"nhan":{"vi":"Nước lọc","en":"Water"}},{"soHinh":2,"nhan":{"vi":"Nước dừa","en":"Coconut"}},{"soHinh":4,"nhan":{"vi":"Sữa","en":"Milk"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 1 ly: nước cam 3, nước lọc 7, nước dừa 2, sữa 4.","en":"Picture graph, each picture is 1 cup: orange 3, water 7, coconut 2, milk 4."}}),
        q("m2-pg-compare-de4", "m2-pictograph", 2,
          {"vi":"Trường mua thêm 3 quả bóng bàn. Bây giờ loại bóng nào ít nhất?","en":"The school buys 3 more table tennis balls. Which kind has the fewest now?"},
          {"vi":"Bóng rổ","en":"Basketballs"},
          [{"vi":"Bóng bàn","en":"Table tennis","loi":{"vi":"Con vẽ thêm bóng mới mua vào hàng này rồi so lại.","en":"Draw the new balls in this row. Then compare again."}},
            {"vi":"Bóng đá","en":"Footballs","loi":{"vi":"Hàng này có thêm hay bớt gì không? Con so với các hàng khác.","en":"Did this row change? Compare it with the others."}}],
          {"vi":"Bóng bàn có 4 + 3 = 7 quả. Bóng đá 8, bóng rổ 6 nên bóng rổ ít nhất.","en":"There are 4 + 3 = 7 table tennis balls. Footballs 8, basketballs 6, so basketballs are the fewest."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"quả bóng","en":"ball"},"hang":[{"soHinh":8,"nhan":{"vi":"Bóng đá","en":"Footballs"}},{"soHinh":6,"nhan":{"vi":"Bóng rổ","en":"Basketballs"}},{"soHinh":4,"nhan":{"vi":"Bóng bàn","en":"Table tennis"}}],"alt":{"vi":"Biểu đồ tranh trước khi mua thêm, mỗi hình 1 quả: bóng đá 8, bóng rổ 6, bóng bàn 4.","en":"Picture graph before buying more, each picture is 1 ball: footballs 8, basketballs 6, table tennis 4."}}),
        q("m2-pg-compare-tt3", "m2-pictograph", 0,
          {"vi":"Mỗi bạn cần một mũ đỏ và một mũ xanh để diễn. Đủ mũ cho mấy bạn?","en":"For a show, each child needs one red hat and one blue hat. How many children can have both?"},
          {"vi":"5 bạn","en":"5 children"},
          [{"vi":"13 bạn","en":"13 children","loi":{"vi":"Con cộng hết mũ rồi. Mỗi bạn cần mấy cái mũ?","en":"You added all the hats. How many hats does each child need?"}},
            {"vi":"8 bạn","en":"8 children","loi":{"vi":"Tới bạn cuối cùng thì còn mũ xanh không?","en":"Is there a blue hat left for the last child?"}}],
          {"vi":"Chỉ có 5 mũ xanh nên chỉ đủ cho 5 bạn. Còn thừa 8 − 5 = 3 mũ đỏ.","en":"There are only 5 blue hats, so only 5 children can have both. 8 − 5 = 3 red hats are left."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"chiếc mũ","en":"hat"},"hang":[{"soHinh":8,"nhan":{"vi":"Mũ đỏ","en":"Red hats"}},{"soHinh":5,"nhan":{"vi":"Mũ xanh","en":"Blue hats"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 1 chiếc mũ: mũ đỏ 8, mũ xanh 5.","en":"Picture graph, each picture is 1 hat: red hats 8, blue hats 5."}}),
        q("m2-pg-compare-tt4", "m2-pictograph", 1,
          {"vi":"Một bạn chuyển từ tổ hát sang tổ múa. Bây giờ số bạn hai tổ thế nào?","en":"One child moves from singing to dancing. How do the two groups compare now?"},
          {"vi":"Hai tổ bằng nhau","en":"They are the same"},
          [{"vi":"Tổ hát hơn 1 bạn","en":"Singing has 1 more","loi":{"vi":"Bạn ấy đi khỏi tổ hát rồi tới đâu? Tổ kia có đổi không?","en":"The child leaves singing and goes where? Does the other group change?"}},
            {"vi":"Tổ hát hơn 2 bạn","en":"Singing has 2 more","loi":{"vi":"Đó là lúc chưa chuyển. Con lấy hai nắm hạt, chuyển thử một hạt.","en":"That is before the move. Take two piles of beans and move one."}}],
          {"vi":"Tổ hát còn 6 − 1 = 5 bạn. Tổ múa có 4 + 1 = 5 bạn.","en":"Singing has 6 − 1 = 5 children. Dancing has 4 + 1 = 5 children."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"bạn","en":"child"},"hang":[{"soHinh":6,"nhan":{"vi":"Tổ hát","en":"Singing"}},{"soHinh":4,"nhan":{"vi":"Tổ múa","en":"Dancing"}}],"alt":{"vi":"Biểu đồ tranh lúc đầu, mỗi hình 1 bạn: tổ hát 6, tổ múa 4.","en":"Picture graph at first, each picture is 1 child: singing 6, dancing 4."}})
      ]
    },
    {
      id: "toan2-bm-cong-tru-1000-2", title: {"vi":"Toán 2 · Luyện cộng, trừ trong phạm vi 1 000 (thêm)","en":"Maths 2 · Practise adding and subtracting within 1,000 (more)"}, goal: GOAL,
      levels: [
        lv("m2-at-add", "Đặt tính, cộng trong phạm vi 1 000 và ước lượng", "Column addition within 1,000 and estimating"),
        lv("m2-at-sub", "Trừ trong phạm vi 1 000, đổi 1 chục thành 10 đơn vị", "Subtracting within 1,000, swapping 1 ten for 10 ones")
      ],
      questions: [
        q("m2-at-add-de3", "m2-add-sub-1000", 1,
          {"vi":"Phép cộng ở thẻ nào không phải đổi 10 thành hàng lớn hơn?","en":"Which card can you add without swapping any 10 for the next place?"},
          {"vi":"Thẻ B","en":"Card B"},
          [{"vi":"Thẻ A","en":"Card A","loi":{"vi":"Con cộng hai chữ số hàng đơn vị trước. Có tới 10 không?","en":"Add the two ones digits first. Do they reach 10?"}},
            {"vi":"Thẻ C","en":"Card C","loi":{"vi":"Hàng đơn vị thì ổn. Con cộng tiếp hàng chục xem.","en":"The ones are fine. Now add the tens."}}],
          {"vi":"Thẻ B: 4 + 1 = 5, 2 + 5 = 7, 3 + 2 = 5. Không hàng nào tới 10.","en":"Card B: 4 + 1 = 5, 2 + 5 = 7, 3 + 2 = 5. No place reaches 10."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Phép cộng","en":"Add"}],"hang":[["A","247 + 136"],["B","324 + 251"],["C","462 + 150"]],"alt":{"vi":"Bảng ba thẻ: A là 247 + 136, B là 324 + 251, C là 462 + 150.","en":"Table of three cards: A is 247 + 136, B is 324 + 251, C is 462 + 150."}}),
        q("m2-at-add-de4", "m2-add-sub-1000", 0,
          {"vi":"Bảng ghi số vở của cả trường. Khối Ba góp mấy quyển?","en":"The table shows notebooks collected at school. How many did Year 3 give?"},
          {"vi":"237 quyển","en":"237 books"},
          [{"vi":"247 quyển","en":"247 books","loi":{"vi":"Con cộng số này với số vở khối Hai. Hàng chục có khớp không?","en":"Add this to the Year 2 number. Do the tens match?"}},
            {"vi":"889 quyển","en":"889 books","loi":{"vi":"Một khối góp nhiều hơn cả hai khối cộng lại được không?","en":"Can one year give more than both years together?"}}],
          {"vi":"Cả hai khối 563 bớt khối Hai 326: 563 − 326 = 237. Thử lại: 326 + 237 = 563.","en":"Both years 563, take away Year 2’s 326: 563 − 326 = 237. Check: 326 + 237 = 563."},
          {"loai":"bang","cot":[{"vi":"Khối","en":"Year"},{"vi":"Số vở","en":"Books"}],"hang":[[{"vi":"Khối Hai","en":"Year 2"},"326"],[{"vi":"Khối Ba","en":"Year 3"},"?"],[{"vi":"Cả hai","en":"Both"},"563"]],"alt":{"vi":"Bảng số vở: khối Hai 326, khối Ba chưa biết, cả hai khối 563.","en":"Table of notebooks: Year 2 gave 326, Year 3 unknown, both together 563."}}),
        q("m2-at-add-tt3", "m2-add-sub-1000", 2,
          {"vi":"Có 300 hộp sữa, mỗi bạn một hộp. Có đủ cho cả hai khối không?","en":"There are 300 cartons of milk, one for each child. Is that enough for both years?"},
          {"vi":"Thiếu 16 hộp","en":"16 too few"},
          [{"vi":"Thừa 16 hộp","en":"16 too many","loi":{"vi":"Con cộng số bạn hai khối. Số bạn hay số sữa nhiều hơn?","en":"Add the children in both years. Are there more children or more cartons?"}},
            {"vi":"Vừa đủ sữa","en":"Just enough","loi":{"vi":"Con cộng các trăm, rồi các chục trước. Có vượt 300 không?","en":"Add the hundreds, then the tens. Do you go past 300?"}}],
          {"vi":"162 + 154 = 316 bạn. 316 − 300 = 16 nên thiếu 16 hộp.","en":"162 + 154 = 316 children. 316 − 300 = 16, so 16 cartons are missing."},
          {"loai":"bang","cot":[{"vi":"Khối","en":"Year"},{"vi":"Số bạn","en":"Children"}],"hang":[[{"vi":"Khối Hai","en":"Year 2"},"162"],[{"vi":"Khối Ba","en":"Year 3"},"154"]],"alt":{"vi":"Bảng số bạn: khối Hai 162, khối Ba 154.","en":"Table of children: Year 2 has 162, Year 3 has 154."}}),
        q("m2-at-add-tt4", "m2-add-sub-1000", 2,
          {"vi":"Lan nói: “Biết 245 + 123 = 368 thì biết luôn 123 + 245.” Lan đúng không?","en":"Lan says: “If I know 245 + 123 = 368, I know 123 + 245 too.” Is Lan right?"},
          {"vi":"Đúng, vẫn là 368","en":"Yes, still 368"},
          [{"vi":"Sai, phải bé hơn","en":"No, it is smaller","loi":{"vi":"Con gộp hai đống hạt, đống nào trước cũng được. Số hạt có đổi không?","en":"Put two piles of beans together in any order. Does the number change?"}},
            {"vi":"Sai, phải lớn hơn","en":"No, it is bigger","loi":{"vi":"Con thử với số nhỏ: 5 + 2 rồi 2 + 5 xem.","en":"Try small numbers: 5 + 2, then 2 + 5."}}],
          {"vi":"Đổi chỗ hai số hạng thì tổng không đổi. Gộp bên nào trước cũng bằng nhau.","en":"You can swap the two numbers and the total stays the same. The order does not matter."}),
        q("m2-at-sub-de3", "m2-add-sub-1000", 0,
          {"vi":"Con tính 351 − 135 = 216. Muốn thử lại, con chọn thẻ nào?","en":"You worked out 351 − 135 = 216. Which card helps you check it?"},
          {"vi":"Thẻ A","en":"Card A"},
          [{"vi":"Thẻ B","en":"Card B","loi":{"vi":"Gộp phần còn lại với phần lấy đi thì ra gì? Hai phần ấy là số nào?","en":"Put what is left with what was taken. What do you get? Which numbers are they?"}},
            {"vi":"Thẻ C","en":"Card C","loi":{"vi":"Con lấy đi rồi, giờ lấy đi nữa thì có về lại số đầu không?","en":"You took some away. If you take more, do you get back to the start?"}}],
          {"vi":"Gộp phần còn lại với phần lấy đi: 216 + 135 = 351, đúng số lúc đầu.","en":"Put what is left with what was taken: 216 + 135 = 351, the number you started with."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Phép tính","en":"Sum"}],"hang":[["A","216 + 135"],["B","351 + 135"],["C","216 − 135"]],"alt":{"vi":"Bảng ba thẻ: A là 216 + 135, B là 351 + 135, C là 216 − 135.","en":"Table of three cards: A is 216 + 135, B is 351 + 135, C is 216 − 135."}}),
        q("m2-at-sub-de4", "m2-add-sub-1000", 1,
          {"vi":"Rạp xiếc in 462 vé như bảng. Đã bán mấy vé?","en":"A circus prints 462 tickets, as in the table. How many are sold?"},
          {"vi":"334 vé","en":"334 tickets"},
          [{"vi":"346 vé","en":"346 tickets","loi":{"vi":"Ở hàng đơn vị, 2 bớt 8 không được. Con đổi 1 chục ra 10 đơn vị xem.","en":"In the ones, you cannot take 8 from 2. Swap 1 ten for 10 ones."}},
            {"vi":"344 vé","en":"344 tickets","loi":{"vi":"Đổi đi 1 chục rồi thì hàng chục còn lại mấy?","en":"After you swap 1 ten, how many tens are left?"}}],
          {"vi":"462 − 128 = 334. Đổi 1 chục: 12 − 8 = 4, rồi 5 − 2 = 3, 4 − 1 = 3.","en":"462 − 128 = 334. Swap 1 ten: 12 − 8 = 4, then 5 − 2 = 3 and 4 − 1 = 3."},
          {"loai":"bang","cot":[{"vi":"Vé","en":"Tickets"},{"vi":"Số vé","en":"Number"}],"hang":[[{"vi":"Đã in","en":"Printed"},"462"],[{"vi":"Còn lại","en":"Left"},"128"],[{"vi":"Đã bán","en":"Sold"},"?"]],"alt":{"vi":"Bảng vé: đã in 462, còn lại 128, đã bán chưa biết.","en":"Ticket table: printed 462, left 128, sold unknown."}}),
        q("m2-at-sub-tt3", "m2-add-sub-1000", 1,
          {"vi":"Hai trường gom giấy cũ. Trường B cần gom thêm mấy ki-lô-gam để bằng trường A?","en":"Two schools collect old paper. How many more kilograms does school B need to match school A?"},
          {"vi":"426 kg","en":"426 kg"},
          [{"vi":"434 kg","en":"434 kg","loi":{"vi":"Hàng đơn vị: 4 bớt 8 có được không? Con đổi 1 chục nhé.","en":"In the ones, can you take 8 from 4? Swap 1 ten first."}},
            {"vi":"754 kg","en":"754 kg","loi":{"vi":"Trường B có sẵn một ít giấy rồi. Con chỉ tính phần thiếu.","en":"School B has some paper already. Find only what is missing."}}],
          {"vi":"Phần thiếu là 754 − 328 = 426 kg. Thử lại: 328 + 426 = 754.","en":"What is missing is 754 − 328 = 426 kg. Check: 328 + 426 = 754."},
          {"loai":"bang","cot":[{"vi":"Trường","en":"School"},{"vi":"Giấy cũ","en":"Paper"}],"hang":[["A","754 kg"],["B","328 kg"]],"alt":{"vi":"Bảng giấy cũ: trường A 754 kg, trường B 328 kg.","en":"Table of old paper: school A 754 kg, school B 328 kg."}}),
        q("m2-at-sub-tt4", "m2-add-sub-1000", 0,
          {"vi":"Ô thứ hai bớt 100 ở cả hai số. Hiệu mới thế nào so với 330?","en":"In the second box, both numbers lose 100. How is the new answer, next to 330?"},
          {"vi":"Vẫn là 330","en":"Still 330"},
          [{"vi":"Bớt đi 100","en":"100 less","loi":{"vi":"Con tính ô thứ hai xem. Số lấy đi có bớt theo không?","en":"Work out the second box. Did the amount taken away drop too?"}},
            {"vi":"Bớt đi 200","en":"200 less","loi":{"vi":"Con vẽ hai băng giấy, cắt mỗi băng một đoạn bằng nhau rồi so.","en":"Draw two strips. Cut the same length off each, then compare."}}],
          {"vi":"440 − 110 = 330. Cùng bớt 100 thì phần hơn kém vẫn thế.","en":"440 − 110 = 330. When both lose 100, the difference stays the same."},
          {"loai":"day","o":[{"vi":"540 − 210 = 330","en":"540 − 210 = 330"},{"vi":"440 − 110 = ?","en":"440 − 110 = ?"}],"alt":{"vi":"Hai phép trừ: 540 − 210 = 330; 440 − 110 chưa có kết quả.","en":"Two sums: 540 − 210 = 330; 440 − 110 has no answer yet."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2BaiMoi9Drills };
})(typeof window === 'undefined' ? globalThis : window);

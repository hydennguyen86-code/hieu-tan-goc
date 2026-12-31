/* Bộ luyện Toán 2 tìm chỗ nhầm và đổi một dữ kiện, phần 3: 8 kĩ năng, mỗi kĩ năng thêm 4 câu (tt5 bài của bạn đúng chưa, tt6 đổi một điều, tt7 nghĩ ngược, tt8 đời thực).
 * Gemini soạn dữ liệu, Claude giải lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan2-tim-loi-3.test.js.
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
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i)).replace('"24"', '"22"');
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

  KL.toan2TimLoi3Drills = [
    {
      id: "toan2-tl-dong-ho-lich", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: đồng hồ và lịch","en":"Maths 2 · Spot the slip, change one thing: clocks and calendars"}, goal: GOAL,
      levels: [
        lv("m2-ck-time", "Xem đồng hồ đến 15 phút, 30 phút và đổi giờ chiều", "Reading clocks to 15 and 30 minutes, and afternoon hours"),
        lv("m2-ck-calendar", "Tìm thứ, ngày trên tờ lịch", "Finding days and dates on a calendar")
      ],
      questions: [
        q("m2-ck-time-tt5", "m2-clock", 0,
          {"vi":"Hà đổi 16 giờ sang giờ chiều như hình. Hà làm đúng chưa?","en":"Ha changes 16:00 to an afternoon time as shown. Is it right?"},
          {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con đếm tiếp từ 12 giờ trưa: 13 giờ là mấy giờ chiều?","en":"Count on from 12 noon: which afternoon hour is 13:00?"}},
            {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Ở trường, 16 giờ là buổi nào trong ngày?","en":"At school, what part of the day is 16:00?"}}],
          {"vi":"Qua 12 giờ trưa thì đếm lại từ 1, nên phải bớt 12: 16 − 12 = 4, tức 4 giờ chiều.","en":"After 12 noon we count from 1 again, so take away 12: 16 − 12 = 4. It is 4 in the afternoon."},
          {"loai":"day","o":[{"vi":"1) 16 giờ là buổi chiều","en":"1) 16:00 is in the afternoon"},{"vi":"2) Phải bớt 10: 16 − 10 = 6","en":"2) Take away 10: 16 − 10 = 6"},{"vi":"3) Vậy là 6 giờ chiều","en":"3) So it is 6 pm"}],"alt":{"vi":"Ba ô: 1) 16 giờ là buổi chiều. 2) Phải bớt 10: 16 − 10 = 6. 3) Vậy là 6 giờ chiều.","en":"Three boxes: 1) 16:00 is in the afternoon. 2) Take away 10: 16 − 10 = 6. 3) So it is 6 pm."}}),
        q("m2-ck-time-tt6", "m2-clock", 1,
          {"vi":"Đồng hồ chỉ giờ buổi sáng. Kim dài quay tiếp tới số 6 thì là mấy giờ?","en":"It is morning. When the long hand moves on to 6, what time is it?"},
          {"vi":"8 giờ 30 phút","en":"Half past 8"},
          [{"vi":"8 giờ 6 phút","en":"6 minutes past 8","loi":{"vi":"Mỗi số trên mặt đồng hồ là mấy phút của kim dài?","en":"How many minutes does the long hand take for each number?"}},
            {"vi":"9 giờ 30 phút","en":"Half past 9","loi":{"vi":"Kim ngắn đã tới số 9 chưa?","en":"Has the short hand reached 9 yet?"}}],
          {"vi":"Kim dài chỉ số 6 là 30 phút. Kim ngắn mới đi tới giữa số 8 và số 9.","en":"The long hand on 6 means 30 minutes. The short hand is only halfway from 8 to 9."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":15,"nhan":{"vi":"Bây giờ","en":"Now"}}],"alt":{"vi":"Đồng hồ: kim ngắn vừa qua số 8, kim dài chỉ số 3.","en":"Clock: the short hand is just past 8, the long hand points to 3."}}),
        q("m2-ck-time-tt7", "m2-clock", 2,
          {"vi":"Đúng 17 giờ thì kim ngắn của đồng hồ chỉ số mấy?","en":"At exactly 17:00, which number does the short hand point to?"},
          {"vi":"Số 5","en":"5"},
          [{"vi":"Số 7","en":"7","loi":{"vi":"Từ 12 giờ trưa tới 17 giờ là mấy giờ nữa?","en":"How many hours are there from 12 noon to 17:00?"}},
            {"vi":"Số 12","en":"12","loi":{"vi":"Lúc giờ đúng, kim nào chỉ số này?","en":"At an exact hour, which hand points to this number?"}}],
          {"vi":"17 giờ là 5 giờ chiều, vì 17 − 12 = 5. Kim ngắn chỉ số 5.","en":"17:00 is 5 in the afternoon, because 17 − 12 = 5. The short hand points to 5."}),
        q("m2-ck-time-tt8", "m2-clock", 0,
          {"vi":"Hai đồng hồ chỉ giờ buổi sáng. Nam đi từ nhà tới trường hết mấy phút?","en":"Both clocks show morning times. How long does Nam take from home to school?"},
          {"vi":"15 phút","en":"15 minutes"},
          [{"vi":"30 phút","en":"30 minutes","loi":{"vi":"Lúc ra khỏi nhà, kim dài đang ở số 12 chưa?","en":"Was the long hand on 12 when Nam left home?"}},
            {"vi":"3 phút","en":"3 minutes","loi":{"vi":"Kim dài đi qua 3 số. Mỗi số là mấy phút?","en":"The long hand passed 3 numbers. How many minutes is each?"}}],
          {"vi":"Từ 7 giờ 15 phút tới 7 giờ 30 phút là 30 − 15 = 15 phút.","en":"From quarter past 7 to half past 7 is 30 − 15 = 15 minutes."},
          {"loai":"dong-ho","mat":[{"gio":7,"phut":15,"nhan":{"vi":"Rời nhà","en":"Leaves home"}},{"gio":7,"phut":30,"nhan":{"vi":"Tới trường","en":"At school"}}],"alt":{"vi":"Hai đồng hồ. Rời nhà: kim ngắn vừa qua số 7, kim dài chỉ số 3. Tới trường: kim ngắn giữa số 7 và 8, kim dài chỉ số 6.","en":"Two clocks. Leaving home: short hand just past 7, long hand on 3. At school: short hand between 7 and 8, long hand on 6."}}),
        q("m2-ck-calendar-tt5", "m2-clock", 1,
          {"vi":"Ngày 10 là Thứ Năm. Lan tìm thứ của ngày 17 như hình. Lan làm đúng chưa?","en":"The 10th is a Thursday. Lan finds the day of the 17th as shown. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Con kể tên các ngày trong một tuần, mỗi ngày một ngón tay.","en":"Name the days of a week, one finger for each day."}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Con đếm tiếp từ ngày 10, mỗi ngày đọc tên thứ của nó.","en":"Count on from the 10th and say the name of each day."}}],
          {"vi":"Từ ngày 10 tới ngày 17 là 7 ngày, đúng 1 tuần, nên thứ không đổi.","en":"From the 10th to the 17th is 7 days, exactly 1 week, so the day name is the same."},
          {"loai":"day","o":[{"vi":"1) 17 − 10 = 7 ngày","en":"1) 17 − 10 = 7 days"},{"vi":"2) 7 ngày là 1 tuần","en":"2) 7 days is 1 week"},{"vi":"3) Ngày 17 là Thứ Năm","en":"3) The 17th is a Thursday"}],"alt":{"vi":"Ba ô: 1) 17 − 10 = 7 ngày. 2) 7 ngày là 1 tuần. 3) Ngày 17 là Thứ Năm.","en":"Three boxes: 1) 17 − 10 = 7 days. 2) 7 days is 1 week. 3) The 17th is a Thursday."}}),
        q("m2-ck-calendar-tt6", "m2-clock", 2,
          {"vi":"Lịch khám răng là Thứ Ba, nay dời muộn thêm 8 ngày. Buổi khám mới vào thứ mấy?","en":"A dentist visit on Tuesday is moved 8 days later. What day is the new visit?"},
          {"vi":"Thứ Tư","en":"Wednesday"},
          [{"vi":"Thứ Ba","en":"Tuesday","loi":{"vi":"Muộn đúng 7 ngày thì là thứ mấy? Dời 8 ngày thì sao?","en":"What day is exactly 7 days later? What about 8 days?"}},
            {"vi":"Thứ Hai","en":"Monday","loi":{"vi":"Dời muộn thì đếm tới hay đếm lùi?","en":"Moving it later: do we count on or count back?"}}],
          {"vi":"7 ngày sau vẫn là Thứ Ba. Thêm 1 ngày nữa là Thứ Tư.","en":"7 days later is Tuesday again. One more day makes Wednesday."}),
        q("m2-ck-calendar-tt7", "m2-clock", 0,
          {"vi":"Lớp đi bảo tàng như bảng. Hôm nay là ngày mấy?","en":"The class visits a museum, as in the table. What is today’s date?"},
          {"vi":"Ngày 18","en":"The 18th"},
          [{"vi":"Ngày 26","en":"The 26th","loi":{"vi":"Hôm nay ở trước hay ở sau ngày đi?","en":"Is today before or after the visit?"}},
            {"vi":"Ngày 19","en":"The 19th","loi":{"vi":"Con đếm từ ngày này tới ngày đi. Được mấy ngày?","en":"Count from this date to the visit. How many days?"}}],
          {"vi":"Đếm lùi 4 ngày từ ngày 22: 22 − 4 = 18.","en":"Count back 4 days from the 22nd: 22 − 4 = 18."},
          {"loai":"bang","cot":[{"vi":"Điều cần biết","en":"What"},{"vi":"Ngày","en":"Date"}],"hang":[[{"vi":"Ngày đi","en":"Visit"},"22"],[{"vi":"Còn chờ","en":"Wait"},{"vi":"4 ngày nữa","en":"4 more days"}],[{"vi":"Hôm nay","en":"Today"},"?"]],"alt":{"vi":"Bảng: ngày đi là 22, còn 4 ngày nữa, hôm nay chưa biết.","en":"Table: the visit is on the 22nd, 4 days to wait, today not known."}}),
        q("m2-ck-calendar-tt8", "m2-clock", 1,
          {"vi":"Thư viện chỉ mở Thứ Hai và Thứ Năm. Nay là Thứ Sáu ngày 7. Ngày mở gần nhất sắp tới?","en":"The library opens only on Mondays and Thursdays. Today is Friday the 7th. When does it open next?"},
          {"vi":"Ngày 10","en":"The 10th"},
          [{"vi":"Ngày 13","en":"The 13th","loi":{"vi":"Trước ngày này, thư viện có mở buổi nào nữa không?","en":"Does the library open on any day before this one?"}},
            {"vi":"Ngày 8","en":"The 8th","loi":{"vi":"Sau Thứ Sáu một ngày là thứ mấy?","en":"What day comes one day after Friday?"}}],
          {"vi":"Thứ Bảy là ngày 8, Chủ nhật là ngày 9, Thứ Hai là ngày 10.","en":"Saturday is the 8th, Sunday the 9th and Monday the 10th."})
      ]
    },
    {
      id: "toan2-tl-do-dai", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: đo độ dài","en":"Maths 2 · Spot the slip, change one thing: measuring length"}, goal: GOAL,
      levels: [
        lv("m2-le-units", "Đổi và chọn đơn vị dm, m, km", "Converting and choosing dm, m and km"),
        lv("m2-le-measure", "Đọc số đo trên thước và tính độ dài", "Reading a ruler and working out lengths")
      ],
      questions: [
        q("m2-le-units-tt5", "m2-lengths", 2,
          {"vi":"Tú đổi 2 m ra xăng-ti-mét như hình. Tú làm đúng chưa?","en":"Tu changes 2 m into centimetres as shown. Is it right?"},
          {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con so 1 m với cái thước kẻ 20 cm. Cái nào dài hơn?","en":"Compare 1 m with a 20 cm ruler. Which is longer?"}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Con vẽ hai đoạn dài bằng nhau nối liền xem.","en":"Draw two parts of the same length, joined up."}}],
          {"vi":"1 m bằng 100 cm nên 2 m bằng 200 cm. 10 cm mới là 1 dm.","en":"1 m is 100 cm, so 2 m is 200 cm. 10 cm is only 1 dm."},
          {"loai":"day","o":[{"vi":"1) 1 m bằng 10 cm","en":"1) 1 m is 10 cm"},{"vi":"2) 2 m là hai lần 1 m","en":"2) 2 m is two lots of 1 m"},{"vi":"3) Vậy 2 m bằng 20 cm","en":"3) So 2 m is 20 cm"}],"alt":{"vi":"Ba ô: 1) 1 m bằng 10 cm. 2) 2 m là hai lần 1 m. 3) Vậy 2 m bằng 20 cm.","en":"Three boxes: 1) 1 m is 10 cm. 2) 2 m is two lots of 1 m. 3) So 2 m is 20 cm."}}),
        q("m2-le-units-tt6", "m2-lengths", 0,
          {"vi":"Vẫn chiếc khăn ấy, giờ ghi bằng xăng-ti-mét. Số nào thay cho dấu hỏi?","en":"It is the same towel, now written in centimetres. What number replaces the question mark?"},
          {"vi":"40","en":"40"},
          [{"vi":"4","en":"4","loi":{"vi":"Con ướm 4 cm bằng ngón tay. Khăn có ngắn thế không?","en":"Show 4 cm with your fingers. Is a towel that short?"}},
            {"vi":"14","en":"14","loi":{"vi":"Mỗi đề-xi-mét là mấy xăng-ti-mét? Có mấy đề-xi-mét?","en":"How many centimetres in each decimetre? How many decimetres?"}}],
          {"vi":"1 dm = 10 cm nên 4 dm = 40 cm. Khăn không dài ra, chỉ đơn vị bé hơn.","en":"1 dm = 10 cm, so 4 dm = 40 cm. The towel is no longer; the unit is just smaller."},
          {"loai":"bang","cot":[{"vi":"Cách ghi","en":"Way"},{"vi":"Khăn dài","en":"Towel"}],"hang":[["1","4 dm"],["2","? cm"]],"alt":{"vi":"Bảng: cách ghi một là 4 dm, cách ghi hai chưa biết số xăng-ti-mét.","en":"Table: way one is 4 dm, way two is an unknown number of centimetres."}}),
        q("m2-le-units-tt7", "m2-lengths", 1,
          {"vi":"Trong hộp dài 2 dm, đồ vật nào nằm thẳng mà lọt được?","en":"A box is 2 dm long. Which thing fits inside lying straight?"},
          {"vi":"Lược nhỏ","en":"Small comb"},
          [{"vi":"Cây sáo","en":"Flute","loi":{"vi":"2 dm là mấy xăng-ti-mét? Con so lại nhé.","en":"How many centimetres is 2 dm? Compare again."}},
            {"vi":"Cây dù","en":"Umbrella","loi":{"vi":"Con nhìn cả số lẫn đơn vị của vật này.","en":"Look at both the number and the unit here."}}],
          {"vi":"2 dm = 20 cm. Chỉ có 18 cm ngắn hơn 20 cm; 3 dm là 30 cm.","en":"2 dm = 20 cm. Only 18 cm is shorter than 20 cm; 3 dm is 30 cm."},
          {"loai":"bang","cot":[{"vi":"Đồ vật","en":"Thing"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Cây sáo","en":"Flute"},"25 cm"],[{"vi":"Lược nhỏ","en":"Small comb"},"18 cm"],[{"vi":"Cây dù","en":"Umbrella"},"3 dm"]],"alt":{"vi":"Bảng độ dài: cây sáo 25 cm, lược nhỏ 18 cm, cây dù 3 dm.","en":"Table of lengths: flute 25 cm, small comb 18 cm, umbrella 3 dm."}}),
        q("m2-le-units-tt8", "m2-lengths", 2,
          {"vi":"Cô Mai nối dây 1 m với dây 2 dm. Cả dây dài mấy đề-xi-mét, không kể chỗ nối?","en":"Miss Mai joins a 1 m string to a 2 dm string. How many decimetres in all, not counting the knot?"},
          {"vi":"12 dm","en":"12 dm"},
          [{"vi":"3 dm","en":"3 dm","loi":{"vi":"Hai số này có cùng đơn vị chưa?","en":"Do the two numbers have the same unit?"}},
            {"vi":"102 dm","en":"102 dm","loi":{"vi":"1 m bằng mấy đề-xi-mét? Mấy xăng-ti-mét?","en":"How many decimetres in 1 m? How many centimetres?"}}],
          {"vi":"1 m = 10 dm. Nối lại: 10 + 2 = 12 dm.","en":"1 m = 10 dm. Joined: 10 + 2 = 12 dm."}),
        q("m2-le-measure-tt5", "m2-lengths", 1,
          {"vi":"Minh đo thanh gỗ bằng thước như hình. Minh làm đúng chưa?","en":"Minh measures a stick with a ruler as shown. Is it right?"},
          {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Thanh gỗ có bắt đầu từ vạch 0 không?","en":"Does the stick start at the 0 mark?"}},
            {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Phải nhìn cả hai đầu. Ghi đầu phải ở đâu có thừa không?","en":"We must look at both ends. Is it a mistake to note the right end?"}}],
          {"vi":"Từ vạch 3 tới vạch 11 là 11 − 3 = 8 khoảng, nên thanh gỗ dài 8 cm.","en":"From mark 3 to mark 11 there are 11 − 3 = 8 gaps, so the stick is 8 cm long."},
          {"loai":"day","o":[{"vi":"1) Đầu trái ở vạch 3","en":"1) Left end at mark 3"},{"vi":"2) Đầu phải ở vạch 11","en":"2) Right end at mark 11"},{"vi":"3) Vậy thanh gỗ dài 11 cm","en":"3) So the stick is 11 cm"}],"alt":{"vi":"Ba ô: 1) Đầu trái ở vạch 3. 2) Đầu phải ở vạch 11. 3) Vậy thanh gỗ dài 11 cm.","en":"Three boxes: 1) Left end at mark 3. 2) Right end at mark 11. 3) So the stick is 11 cm."}}),
        q("m2-le-measure-tt6", "m2-lengths", 0,
          {"vi":"Con đẩy lược cho đầu trái về vạch 0. Lúc ấy đầu phải ở vạch nào?","en":"Slide the comb so its left end is at 0. Where is its right end now?"},
          {"vi":"Vạch 5","en":"Mark 5"},
          [{"vi":"Vạch 7","en":"Mark 7","loi":{"vi":"Đẩy lược đi thì chỉ một đầu chạy hay cả hai đầu cùng chạy?","en":"When the comb slides, does one end move or both?"}},
            {"vi":"Vạch 6","en":"Mark 6","loi":{"vi":"Con đếm khoảng giữa các vạch, đừng đếm vạch.","en":"Count the gaps between the marks, not the marks."}}],
          {"vi":"Lược dài 7 − 2 = 5 cm. Đẩy đi thì lược vẫn dài 5 cm.","en":"The comb is 7 − 2 = 5 cm long. Sliding does not change its length."},
          {"loai":"thuoc","dai":12,"tu":2,"den":7,"nhan":{"vi":"Chiếc lược","en":"Comb"},"alt":{"vi":"Chiếc lược trên thước, từ vạch 2 tới vạch 7.","en":"A comb on a ruler, from mark 2 to mark 7."}}),
        q("m2-le-measure-tt7", "m2-lengths", 2,
          {"vi":"Que gỗ dài 12 cm bị cắt đi một đoạn, phần còn lại như hình. Đoạn cắt đi dài mấy xăng-ti-mét?","en":"A 12 cm stick has a piece cut off. The picture shows what is left. How long is the cut piece?"},
          {"vi":"5 cm","en":"5 cm"},
          [{"vi":"4 cm","en":"4 cm","loi":{"vi":"Phần còn lại bắt đầu từ vạch nào?","en":"Which mark does the part that is left start at?"}},
            {"vi":"7 cm","en":"7 cm","loi":{"vi":"Đây là phần còn lại hay phần đã cắt?","en":"Is this the part left or the part cut off?"}}],
          {"vi":"Phần còn lại dài 8 − 1 = 7 cm. Đoạn cắt đi dài 12 − 7 = 5 cm.","en":"The part left is 8 − 1 = 7 cm. The cut piece is 12 − 7 = 5 cm."},
          {"loai":"thuoc","dai":12,"tu":1,"den":8,"nhan":{"vi":"Phần còn lại","en":"What is left"},"alt":{"vi":"Phần còn lại trên thước, từ vạch 1 tới vạch 8.","en":"The part left on a ruler, from mark 1 to mark 8."}}),
        q("m2-le-measure-tt8", "m2-lengths", 1,
          {"vi":"Cái hộp dài 6 cm. Chiếc thìa như hình có nằm lọt trong hộp không?","en":"A box is 6 cm long. Does the spoon in the picture fit inside?"},
          {"vi":"Không, dài hơn 1 cm","en":"No, 1 cm too long"},
          [{"vi":"Không, dài hơn 5 cm","en":"No, 5 cm too long","loi":{"vi":"Thìa dài mấy xăng-ti-mét? Con nhìn cả hai đầu.","en":"How long is the spoon? Look at both ends."}},
            {"vi":"Có, vừa khít hộp","en":"Yes, it just fits","loi":{"vi":"Con đếm từng khoảng dưới chiếc thìa xem được mấy.","en":"Count each gap under the spoon. How many?"}}],
          {"vi":"Thìa dài 11 − 4 = 7 cm, hơn cái hộp 7 − 6 = 1 cm.","en":"The spoon is 11 − 4 = 7 cm, longer than the box by 7 − 6 = 1 cm."},
          {"loai":"thuoc","dai":12,"tu":4,"den":11,"nhan":{"vi":"Chiếc thìa","en":"Spoon"},"alt":{"vi":"Chiếc thìa trên thước, từ vạch 4 tới vạch 11.","en":"A spoon on a ruler, from mark 4 to mark 11."}})
      ]
    },
    {
      id: "toan2-tl-bieu-do-tranh", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: biểu đồ tranh","en":"Maths 2 · Spot the slip, change one thing: picture graphs"}, goal: GOAL,
      levels: [
        lv("m2-pg-read", "Đọc vạch kiểm đếm và biểu đồ tranh", "Reading tally marks and pictographs"),
        lv("m2-pg-compare", "So sánh và tính từ biểu đồ tranh", "Comparing and working out from pictographs")
      ],
      questions: [
        q("m2-pg-read-tt5", "m2-pictograph", 0,
          {"vi":"Chi ghi vạch kiểm đếm cho 11 cái cốc như hình. Chi làm đúng chưa?","en":"Chi makes tally marks for 11 cups as shown. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Mỗi bó có mấy vạch? Con đếm thêm 5 xem.","en":"How many marks in a bundle? Count in fives."}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Đếm hết các bó rồi thì còn thiếu mấy cái cốc?","en":"After counting the bundles, how many cups are missing?"}}],
          {"vi":"2 bó năm vạch là 10. Thêm 1 vạch lẻ là đủ 11 cái cốc.","en":"2 bundles of five make 10. One more mark makes 11 cups."},
          {"loai":"day","o":[{"vi":"1) 11 gồm 5, 5 và 1","en":"1) 11 is 5, 5 and 1"},{"vi":"2) Vẽ 2 bó năm vạch","en":"2) Draw 2 bundles of five"},{"vi":"3) Vẽ thêm 1 vạch lẻ","en":"3) Draw 1 more mark"}],"alt":{"vi":"Ba ô: 1) 11 gồm 5, 5 và 1. 2) Vẽ 2 bó năm vạch. 3) Vẽ thêm 1 vạch lẻ.","en":"Three boxes: 1) 11 is 5, 5 and 1. 2) Draw 2 bundles of five. 3) Draw 1 more mark."}}),
        q("m2-pg-read-tt6", "m2-pictograph", 2,
          {"vi":"Vẽ lại biểu đồ, mỗi hình là 2 cây kem. Hàng vị dâu cần mấy hình?","en":"Draw the graph again with 2 ice creams for each picture. How many pictures for strawberry?"},
          {"vi":"3 hình","en":"3 pictures"},
          [{"vi":"12 hình","en":"12 pictures","loi":{"vi":"Mỗi hình gom được nhiều kem hơn thì cần nhiều hay ít hình?","en":"If each picture holds more, do we need more pictures or fewer?"}},
            {"vi":"6 hình","en":"6 pictures","loi":{"vi":"Một hình bây giờ là mấy cây kem?","en":"How many ice creams is one picture now?"}}],
          {"vi":"Vị dâu có 6 cây. Cứ 2 cây một hình: 6 : 2 = 3 hình.","en":"There are 6 strawberry ones. With 2 for each picture: 6 ÷ 2 = 3 pictures."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"cây kem","en":"ice cream"},"hang":[{"soHinh":6,"nhan":{"vi":"Vị dâu","en":"Strawberry"}},{"soHinh":4,"nhan":{"vi":"Vị cam","en":"Orange"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 1 cây kem: vị dâu 6 hình, vị cam 4 hình.","en":"Picture graph, each picture is 1 ice cream: strawberry 6, orange 4."}}),
        q("m2-pg-read-tt7", "m2-pictograph", 1,
          {"vi":"Cả hai rổ có 14 quả chanh. Rổ B chưa vẽ. Phải vẽ mấy hình cho rổ B?","en":"The two baskets hold 14 lemons. Basket B is not drawn yet. How many pictures does it need?"},
          {"vi":"3 hình","en":"3 pictures"},
          [{"vi":"6 hình","en":"6 pictures","loi":{"vi":"Đây là số quả hay số hình?","en":"Is this the number of lemons or of pictures?"}},
            {"vi":"7 hình","en":"7 pictures","loi":{"vi":"Phần chanh của rổ A đã để riêng ra chưa?","en":"Did you set basket A’s lemons aside first?"}}],
          {"vi":"Rổ A có 4 hình là 8 quả. Rổ B có 14 − 8 = 6 quả, tức 3 hình.","en":"Basket A has 4 pictures, so 8 lemons. Basket B has 14 − 8 = 6 lemons, so 3 pictures."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"quả chanh","en":"lemons"},"hang":[{"soHinh":4,"nhan":{"vi":"Rổ A","en":"Basket A"}},{"soHinh":0,"nhan":{"vi":"Rổ B","en":"Basket B"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 2 quả chanh: rổ A 4 hình, rổ B chưa vẽ.","en":"Picture graph, each picture is 2 lemons: basket A 4 pictures, basket B not drawn."}}),
        q("m2-pg-read-tt8", "m2-pictograph", 0,
          {"vi":"Lớp có 28 bạn, mỗi bạn mượn một quyển truyện ở tủ. Số truyện thế nào?","en":"A class of 28 children each borrow one story book. Are there enough books?"},
          {"vi":"Thừa 2 quyển","en":"2 books left over"},
          [{"vi":"Thiếu 22 quyển","en":"22 books short","loi":{"vi":"Mỗi hình là mấy quyển? Con đếm thêm 5 nhé.","en":"How many books is each picture? Count in fives."}},
            {"vi":"Thiếu 3 quyển","en":"3 books short","loi":{"vi":"Đếm đủ cả ba ngăn chưa nhỉ?","en":"Have you counted all three shelves?"}}],
          {"vi":"Có 6 hình: 5 × 6 = 30 quyển. 30 − 28 = 2 nên thừa 2 quyển.","en":"There are 6 pictures: 5 × 6 = 30 books. 30 − 28 = 2, so 2 are left over."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"quyển truyện","en":"story books"},"hang":[{"soHinh":3,"nhan":{"vi":"Ngăn 1","en":"Shelf 1"}},{"soHinh":2,"nhan":{"vi":"Ngăn 2","en":"Shelf 2"}},{"soHinh":1,"nhan":{"vi":"Ngăn 3","en":"Shelf 3"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 5 quyển: ngăn 1 có 3 hình, ngăn 2 có 2 hình, ngăn 3 có 1 hình.","en":"Picture graph, each picture is 5 books: shelf 1 has 3 pictures, shelf 2 has 2, shelf 3 has 1."}}),
        q("m2-pg-compare-tt5", "m2-pictograph", 2,
          {"vi":"Biểu đồ có 7 hình mèo, 4 hình chó, mỗi hình là 2 con. Nam so như hình. Đúng chưa?","en":"A graph has 7 cat pictures and 4 dog pictures, 2 animals each. Nam compares as shown. Is it right?"},
          {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Con lấy đồ vật xếp thử: mỗi hình đặt 2 cái.","en":"Try it with counters: put 2 for each picture."}},
            {"vi":"Nhầm ở ô 1","en":"Box 1 is wrong","loi":{"vi":"Con ghép từng hình chó với một hình mèo. Còn dư mấy hình?","en":"Pair each dog picture with a cat picture. How many are left?"}}],
          {"vi":"Mèo hơn 3 hình, mỗi hình 2 con nên hơn 2 × 3 = 6 con.","en":"Cats have 3 more pictures, 2 animals each, so 2 × 3 = 6 more."},
          {"loai":"day","o":[{"vi":"1) 7 − 4 = 3, mèo hơn 3 hình","en":"1) 7 − 4 = 3 more pictures"},{"vi":"2) Mỗi hình là 2 con","en":"2) Each picture is 2 animals"},{"vi":"3) Mèo hơn chó 3 con","en":"3) So there are 3 more cats"}],"alt":{"vi":"Ba ô: 1) 7 − 4 = 3, mèo hơn 3 hình. 2) Mỗi hình là 2 con. 3) Mèo hơn chó 3 con.","en":"Three boxes: 1) 7 − 4 = 3, cats have 3 more pictures. 2) Each picture is 2 animals. 3) There are 3 more cats."}}),
        q("m2-pg-compare-tt6", "m2-pictograph", 1,
          {"vi":"Mỗi tổ gấp thêm 2 chiếc diều nữa. Bây giờ tổ 1 hơn tổ 2 mấy chiếc?","en":"Each team makes 2 more kites. How many more does team 1 have now?"},
          {"vi":"3 chiếc","en":"3 kites"},
          [{"vi":"5 chiếc","en":"5 kites","loi":{"vi":"Tổ 2 có được thêm chiếc nào không?","en":"Did team 2 get any more kites?"}},
            {"vi":"1 chiếc","en":"1 kite","loi":{"vi":"Tổ 1 có được thêm chiếc nào không?","en":"Did team 1 get any more kites?"}}],
          {"vi":"Lúc đầu 7 và 4, lúc sau 9 và 6. Cùng thêm 2 nên vẫn hơn 3 chiếc.","en":"First 7 and 4, then 9 and 6. Both got 2 more, so the difference is still 3."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"chiếc diều","en":"kite"},"hang":[{"soHinh":7,"nhan":{"vi":"Tổ 1","en":"Team 1"}},{"soHinh":4,"nhan":{"vi":"Tổ 2","en":"Team 2"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 1 chiếc diều: tổ 1 có 7 hình, tổ 2 có 4 hình.","en":"Picture graph, each picture is 1 kite: team 1 has 7, team 2 has 4."}}),
        q("m2-pg-compare-tt7", "m2-pictograph", 0,
          {"vi":"Khay B nhiều hơn khay A 4 quả ổi. Phải vẽ mấy hình cho khay B?","en":"Tray B has 4 more guavas than tray A. How many pictures does tray B need?"},
          {"vi":"5 hình","en":"5 pictures"},
          [{"vi":"7 hình","en":"7 pictures","loi":{"vi":"Nhiều hơn 4 quả hay 4 hình?","en":"Is it 4 more guavas or 4 more pictures?"}},
            {"vi":"2 hình","en":"2 pictures","loi":{"vi":"Đây mới là phần hơn. Cả khay B thì sao?","en":"That is only the extra part. What about all of tray B?"}}],
          {"vi":"Hơn 4 quả là hơn 2 hình. Khay A có 3 hình nên khay B có 3 + 2 = 5 hình.","en":"4 more guavas is 2 more pictures. Tray A has 3, so tray B has 3 + 2 = 5 pictures."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"quả ổi","en":"guavas"},"hang":[{"soHinh":3,"nhan":{"vi":"Khay A","en":"Tray A"}},{"soHinh":0,"nhan":{"vi":"Khay B","en":"Tray B"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 2 quả ổi: khay A 3 hình, khay B chưa vẽ.","en":"Picture graph, each picture is 2 guavas: tray A 3 pictures, tray B not drawn."}}),
        q("m2-pg-compare-tt8", "m2-pictograph", 2,
          {"vi":"Dọn cơm, mâm nào cũng cần 8 cái bát như mâm 1. Phải lấy thêm mấy bát?","en":"Setting the meal, every tray needs 8 bowls like tray 1. How many more bowls are needed?"},
          {"vi":"5 bát","en":"5 bowls"},
          [{"vi":"3 bát","en":"3 bowls","loi":{"vi":"Còn mâm nào chưa xem không?","en":"Have you checked every tray?"}},
            {"vi":"11 bát","en":"11 bowls","loi":{"vi":"Đây là số bát đã có hay còn thiếu?","en":"Is this the bowls already there or the ones missing?"}}],
          {"vi":"Mâm 2 thiếu 3 bát, mâm 3 thiếu 2 bát: 3 + 2 = 5 bát.","en":"Tray 2 needs 3 bowls and tray 3 needs 2 bowls: 3 + 2 = 5 bowls."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"cái bát","en":"bowl"},"hang":[{"soHinh":8,"nhan":{"vi":"Mâm 1","en":"Tray 1"}},{"soHinh":5,"nhan":{"vi":"Mâm 2","en":"Tray 2"}},{"soHinh":6,"nhan":{"vi":"Mâm 3","en":"Tray 3"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 1 cái bát: mâm 1 có 8, mâm 2 có 5, mâm 3 có 6.","en":"Picture graph, each picture is 1 bowl: tray 1 has 8, tray 2 has 5, tray 3 has 6."}})
      ]
    },
    {
      id: "toan2-tl-kha-nang", title: {"vi":"Toán 2 · Tìm chỗ nhầm, đổi một điều: chắc chắn, có thể, không thể","en":"Maths 2 · Spot the slip, change one thing: certain, possible, impossible"}, goal: GOAL,
      levels: [
        lv("m2-ch-judge", "Chọn đúng chắc chắn, có thể hay không thể", "Choosing certain, possible or impossible"),
        lv("m2-ch-reason", "Nói về khả năng khi đồ trong hộp thay đổi hoặc có rất ít", "Judging chance when the box changes or has very few")
      ],
      questions: [
        q("m2-ch-judge-tt5", "m2-chance", 1,
          {"vi":"Hộp có 6 thẻ vàng, 1 thẻ hồng. An nghĩ về việc rút 1 thẻ như hình. Đúng chưa?","en":"A box has 6 yellow cards and 1 pink card. An thinks about drawing one. Is it right?"},
          {"vi":"Nhầm ở ô 2","en":"Box 2 is wrong"},
          [{"vi":"Đúng cả ba ô","en":"All three are right","loi":{"vi":"Trong hộp có thẻ hồng nào không? Tay con có chạm phải nó được không?","en":"Is there a pink card in the box? Could your hand touch it?"}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Con tìm trong hộp xem có thẻ nào màu xanh không.","en":"Look in the box for a green card."}}],
          {"vi":"Chỉ 1 thẻ hồng nhưng vẫn có, nên rút được nó là có thể.","en":"There is only 1 pink card, but it is there, so drawing it is possible."},
          {"loai":"day","o":[{"vi":"1) Có thể ra thẻ vàng","en":"1) Yellow is possible"},{"vi":"2) Không thể ra thẻ hồng","en":"2) Pink is impossible"},{"vi":"3) Không thể ra thẻ xanh","en":"3) Green is impossible"}],"alt":{"vi":"Ba ô: 1) Có thể ra thẻ vàng. 2) Không thể ra thẻ hồng. 3) Không thể ra thẻ xanh.","en":"Three boxes: 1) Yellow is possible. 2) Pink is impossible. 3) Green is impossible."}}),
        q("m2-ch-judge-tt6", "m2-chance", 2,
          {"vi":"Bỏ thêm 9 hạt đỗ vào hũ rồi nhắm mắt lấy 1 hạt. Có lấy được hạt sen không?","en":"Add 9 more beans, then take one seed without looking. Can it be a lotus seed?"},
          {"vi":"Có thể","en":"Possible"},
          [{"vi":"Không thể","en":"Impossible","loi":{"vi":"Thêm hạt đỗ thì hạt sen có biến mất không?","en":"When beans are added, does the lotus seed disappear?"}},
            {"vi":"Chắc chắn","en":"Certain","loi":{"vi":"Trong hũ có mấy loại hạt?","en":"How many kinds of seeds are in the jar?"}}],
          {"vi":"Hạt sen vẫn còn trong hũ, dù hạt đỗ nhiều hơn hẳn, nên vẫn là có thể.","en":"The lotus seed is still in the jar, even with many more beans, so it is still possible."},
          {"loai":"bang","cot":[{"vi":"Loại hạt","en":"Seed"},{"vi":"Lúc đầu","en":"At first"}],"hang":[[{"vi":"Hạt sen","en":"Lotus"},"1"],[{"vi":"Hạt đỗ","en":"Bean"},"8"]],"alt":{"vi":"Bảng số hạt lúc đầu: hạt sen 1, hạt đỗ 8.","en":"Table of seeds at first: 1 lotus seed, 8 beans."}}),
        q("m2-ch-judge-tt7", "m2-chance", 0,
          {"vi":"Nhắm mắt lấy 1 cái cốc. Ở hộp nào, lấy ra cốc sứ chỉ là có thể?","en":"Take one cup without looking. In which box is a china cup possible but not certain?"},
          {"vi":"Hộp B","en":"Box B"},
          [{"vi":"Hộp A","en":"Box A","loi":{"vi":"Ở hộp này có lấy ra được cốc nào không phải cốc sứ không?","en":"In this box, could you take a cup that is not china?"}},
            {"vi":"Hộp C","en":"Box C","loi":{"vi":"Ở hộp này có cái cốc sứ nào không?","en":"Is there any china cup in this box?"}}],
          {"vi":"Hộp B có cả hai loại cốc. Hộp A chắc chắn ra cốc sứ, hộp C thì không thể.","en":"Box B has both kinds. Box A is certain to give china, and box C cannot."},
          {"loai":"bang","cot":[{"vi":"Hộp","en":"Box"},{"vi":"Cốc sứ","en":"China"},{"vi":"Cốc nhựa","en":"Plastic"}],"hang":[["A","5","0"],["B","4","1"],["C","0","5"]],"alt":{"vi":"Bảng: hộp A có 5 cốc sứ; hộp B có 4 cốc sứ, 1 cốc nhựa; hộp C có 5 cốc nhựa.","en":"Table: box A has 5 china cups; box B 4 china and 1 plastic; box C 5 plastic cups."}}),
        q("m2-ch-judge-tt8", "m2-chance", 1,
          {"vi":"Úp bốn thẻ 2, 4, 6, 8 rồi rút một thẻ để chọn tổ trực nhật. Lời nào đúng?","en":"Cards 2, 4, 6, 8 lie face down. Draw one to choose the clean-up team. Which is true?"},
          {"vi":"Không thể ra số 5","en":"It cannot be 5"},
          [{"vi":"Chắc chắn ra số 8","en":"It must be 8","loi":{"vi":"Ngoài thẻ này còn thẻ nào khác không?","en":"Are there other cards besides this one?"}},
            {"vi":"Không thể ra số 2","en":"It cannot be 2","loi":{"vi":"Con tìm thẻ này trong bốn thẻ xem.","en":"Look for this card among the four."}}],
          {"vi":"Trong bốn thẻ không có số 5. Số 2 và số 8 đều có nên chỉ là có thể.","en":"There is no 5 among the four cards. 2 and 8 are there, so they are only possible."}),
        q("m2-ch-reason-tt5", "m2-chance", 2,
          {"vi":"Ban đầu hộp chỉ có khăn nâu. Bình nghĩ về việc lấy 1 khăn như hình. Đúng chưa?","en":"At first a box has only brown scarves. Binh thinks about taking one. Is it right?"},
          {"vi":"Đúng cả ba ô","en":"All three are right"},
          [{"vi":"Nhầm ở ô 2","en":"Box 2 is wrong","loi":{"vi":"Thêm khăn nâu thì trong hộp có màu nào khác không?","en":"If brown ones are added, is there any other colour in the box?"}},
            {"vi":"Nhầm ở ô 3","en":"Box 3 is wrong","loi":{"vi":"Lúc này trong hộp có mấy màu khăn?","en":"How many colours are in the box now?"}}],
          {"vi":"Chỉ có một màu thì chắc chắn ra màu ấy. Có thêm màu khác thì chỉ còn là có thể.","en":"With one colour, that colour is certain. With another colour added, it is only possible."},
          {"loai":"day","o":[{"vi":"1) Lấy khăn: chắc chắn ra nâu","en":"1) Take one: brown is certain"},{"vi":"2) Thêm 2 nâu: vẫn chắc chắn","en":"2) Add 2 brown: still certain"},{"vi":"3) Thêm 1 xanh: có thể ra nâu","en":"3) Add 1 blue: brown possible"}],"alt":{"vi":"Ba ô: 1) Lấy khăn: chắc chắn ra nâu. 2) Thêm 2 nâu: vẫn chắc chắn. 3) Thêm 1 xanh: có thể ra nâu.","en":"Three boxes: 1) Take one: brown is certain. 2) Add 2 brown: still certain. 3) Add 1 blue: brown possible."}}),
        q("m2-ch-reason-tt6", "m2-chance", 0,
          {"vi":"Đổi chiếc thẻ vàng lấy một thẻ đỏ. Bây giờ rút 1 thẻ, có ra thẻ đỏ không?","en":"Swap the yellow card for a red one. Now draw a card. Will it be red?"},
          {"vi":"Chắc chắn","en":"Certain"},
          [{"vi":"Có thể","en":"Possible","loi":{"vi":"Sau khi đổi, trong hộp còn mấy màu?","en":"After the swap, how many colours are in the box?"}},
            {"vi":"Không thể","en":"Impossible","loi":{"vi":"Con vẽ các thẻ trong hộp sau khi đổi xem.","en":"Draw the cards in the box after the swap."}}],
          {"vi":"Đổi xong, cả 5 thẻ đều màu đỏ, nên rút thẻ nào cũng đỏ.","en":"After the swap all 5 cards are red, so any card is red."},
          {"loai":"bang","cot":[{"vi":"Màu thẻ","en":"Card"},{"vi":"Lúc đầu","en":"At first"}],"hang":[[{"vi":"Đỏ","en":"Red"},"4"],[{"vi":"Vàng","en":"Yellow"},"1"]],"alt":{"vi":"Bảng thẻ lúc đầu: 4 thẻ đỏ, 1 thẻ vàng.","en":"Table of cards at first: 4 red, 1 yellow."}}),
        q("m2-ch-reason-tt7", "m2-chance", 1,
          {"vi":"Làm cách nào để nhắm mắt lấy 1 chiếc thì không thể ra nơ hồng?","en":"What makes it impossible to take a pink bow without looking?"},
          {"vi":"Lấy hết nơ hồng ra","en":"Take out all pink bows"},
          [{"vi":"Lấy bớt 1 nơ hồng ra","en":"Take out one pink bow","loi":{"vi":"Làm xong, trong hộp còn chiếc nơ hồng nào không?","en":"After that, is any pink bow left in the box?"}},
            {"vi":"Bỏ thêm 9 nơ xanh vào","en":"Put in 9 more blue bows","loi":{"vi":"Thêm nơ xanh thì nơ hồng có mất đi không?","en":"Does adding blue bows make the pink ones go away?"}}],
          {"vi":"Trong hộp không còn chiếc nơ hồng nào thì mới không thể ra nơ hồng.","en":"Pink is impossible only when no pink bow is left in the box."},
          {"loai":"bang","cot":[{"vi":"Màu nơ","en":"Bow"},{"vi":"Số chiếc","en":"Number"}],"hang":[[{"vi":"Hồng","en":"Pink"},"2"],[{"vi":"Xanh","en":"Blue"},"5"]],"alt":{"vi":"Bảng số nơ trong hộp: nơ hồng 2, nơ xanh 5.","en":"Table of bows in the box: 2 pink, 5 blue."}}),
        q("m2-ch-reason-tt8", "m2-chance", 0,
          {"vi":"Có 4 thăm “hát”, 1 thăm “múa”. Tổ 1 rút được thăm “múa” và giữ lại. Tổ 2 rút thì sao?","en":"There are 4 “sing” slips and 1 “dance” slip. Team 1 draws “dance” and keeps it. What about team 2?"},
          {"vi":"Chắc chắn là “hát”","en":"It must be “sing”"},
          [{"vi":"Có thể là “múa”","en":"It may be “dance”","loi":{"vi":"Thăm “múa” bây giờ đang ở đâu?","en":"Where is the “dance” slip now?"}},
            {"vi":"Không thể là “hát”","en":"It cannot be “sing”","loi":{"vi":"Trong hộp còn lại những thăm nào?","en":"Which slips are left in the box?"}}],
          {"vi":"Thăm “múa” đã ở tay tổ 1. Trong hộp chỉ còn 4 thăm “hát”.","en":"Team 1 is holding the “dance” slip. Only 4 “sing” slips are left in the box."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2TimLoi3Drills };
})(typeof window === 'undefined' ? globalThis : window);

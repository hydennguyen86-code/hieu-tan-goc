/* Bộ luyện Tự nhiên và Xã hội 3 tìm chỗ nhầm và đổi một dữ kiện, phần 3: 26 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh3-tim-loi.test.js.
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

  /** at: chỗ của đáp án đúng (0–3); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /-tt9$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.tnxh3TimLoi3Drills = [
    {
      id: "tnxh3-tl-khi-hau-thoi-tiet", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: khí hậu, thời tiết, lượng mưa","en":"Science 3 · Spot the slip, try a change: climate, weather and rain"}, goal: GOAL,
      levels: [
        lv("s3-ct-read", "Đọc nhiệt kế", "Reading a thermometer"),
        lv("s3-ct-zones", "Ba đới khí hậu", "Three climate zones"),
        lv("s3-wc-tally", "Kiểm đếm ngày nắng, mưa", "Tallying sunny and rainy days"),
        lv("s3-wc-chance", "Chắc chắn, có thể, không thể", "Certain, possible, impossible"),
        lv("s3-rg-measure", "Đo lượng mưa", "Measuring rainfall"),
        lv("s3-rg-data", "Bảng và biểu đồ lượng mưa", "Rainfall tables and charts")
      ],
      questions: [
        q("s3-ct-read-tt9", "s3-climate-temps", 1,
          {"vi":"Hai nhiệt kế đo buổi trưa ở hai vùng (giả sử). An ghi: 1) Vùng A: 36 °C; 2) Vùng B: 18 °C; 3) Chênh nhau: 36 − 18 = 28 °C. Con đồng ý với nhận xét nào?","en":"Two thermometers show noon in two areas (made-up data). An wrote: 1) Area A: 36 °C; 2) Area B: 18 °C; 3) Difference: 36 − 18 = 28 °C. Which comment do you agree with?"},
          {"vi":"Sai bước 3, vì 36 − 18 không phải là 28","en":"Wrong at step 3, because 36 − 18 is not 28"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn. Con tự đọc hai nhiệt kế, tính ra nháp rồi mới so với An.","en":"This trusts it. Read both thermometers yourself, work it out, then compare with An."}},
            {"vi":"Sai bước 1, vì Vùng A chỉ có 33 °C","en":"Wrong at step 1, because Area A is only 33 °C","loi":{"vi":"Từ 30 đến 40 có mấy vạch nhỏ? Vậy mỗi vạch là mấy độ?","en":"How many small marks are there from 30 to 40? So how much is each one?"}},
            {"vi":"Sai bước 2, vì Vùng B chỉ có 14 °C","en":"Wrong at step 2, because Area B is only 14 °C","loi":{"vi":"Mỗi vạch nhỏ là 2 °C. Con đếm từ vạch 10 lên.","en":"Each small mark is 2 °C. Count up from 10."}}],
          {"vi":"Vùng A đúng là 36 °C và Vùng B đúng là 18 °C. Khi trừ có nhớ ở hàng đơn vị, 36 − 18 = 18 °C chứ không phải 28 °C, nên bước 3 sai.","en":"Area A is 36 °C and Area B is 18 °C. Borrowing properly gives 36 − 18 = 18 °C, not 28 °C, so step 3 is wrong."},
          {"loai":"nhiet-ke","cot":[{"do":36,"nhan":{"vi":"Vùng A","en":"Area A"}},{"do":18,"nhan":{"vi":"Vùng B","en":"Area B"}}],"alt":{"vi":"Hai nhiệt kế: Vùng A chỉ 36 độ C, Vùng B chỉ 18 độ C.","en":"Two thermometers: Area A shows 36 degrees C, Area B shows 18 degrees C."}}),
        q("s3-ct-read-tt10", "s3-climate-temps", 3,
          {"vi":"Hai nhiệt kế đo lúc sáng sớm và buổi trưa cùng một ngày (giả sử). Nếu buổi chiều giảm 8 °C so với buổi trưa thì buổi chiều thế nào so với sáng sớm?","en":"Two thermometers show early morning and noon on one day (made-up data). If the afternoon is 8 °C lower than noon, how does it compare with early morning?"},
          {"vi":"24 °C, ấm hơn sáng sớm 4 °C","en":"24 °C, which is 4 °C warmer"},
          [{"vi":"24 °C, lạnh hơn sáng sớm 4 °C","en":"24 °C, which is 4 °C colder","loi":{"vi":"Con so 24 với số của sáng sớm. Số lớn hơn là ấm hơn hay lạnh hơn?","en":"Compare 24 with the early morning number. Is the bigger number warmer or colder?"}},
            {"vi":"12 °C, lạnh hơn sáng sớm 8 °C","en":"12 °C, which is 8 °C colder","loi":{"vi":"Cách này bắt đầu từ số của sáng sớm. Đề nói giảm so với lúc nào?","en":"This starts from the early morning. Which time does the question say it drops from?"}},
            {"vi":"40 °C, ấm hơn sáng sớm 20 °C","en":"40 °C, which is 20 °C warmer","loi":{"vi":"Khi trời mát đi, cột nhiệt kế dài ra hay ngắn lại?","en":"When the air cools, does the column get longer or shorter?"}}],
          {"vi":"Buổi trưa là 32 °C. Chiều muộn hạ 8 °C còn 32 − 8 = 24 °C. So với sáng sớm 20 °C, chiều muộn vẫn ấm hơn 24 − 20 = 4 °C.","en":"Noon is 32 °C. Cooling 8 °C gives 32 − 8 = 24 °C, which is still 24 − 20 = 4 °C warmer than morning's 20 °C."},
          {"loai":"nhiet-ke","cot":[{"do":20,"nhan":{"vi":"Sáng sớm","en":"Morning"}},{"do":32,"nhan":{"vi":"Buổi trưa","en":"Noon"}}],"alt":{"vi":"Hai nhiệt kế: Sáng sớm 20 độ C, Buổi trưa 32 độ C.","en":"Two thermometers: Morning 20 degrees C, Noon 32 degrees C."}}),
        q("s3-ct-zones-tt9", "s3-climate-temps", 0,
          {"vi":"Minh xếp 3 vùng theo nhiệt độ trung bình cả năm (giả sử) vào bảng như hình. Con kiểm tra lại, thấy thế nào?","en":"Minh sorted 3 regions by yearly average temperature (made-up data) in a table. Check it again. What do you find?"},
          {"vi":"Sai dòng 2, vì 2 °C hợp với đới lạnh","en":"Wrong in row 2, because 2 °C fits the cold zone"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con xếp ba số độ từ thấp đến cao rồi ghép với ba đới.","en":"This reads too fast. Put the three temperatures in order, then match them to the three zones."}},
            {"vi":"Sai dòng 1, vì 28 °C hợp với đới ôn hoà","en":"Wrong in row 1, because 28 °C fits the temperate zone","loi":{"vi":"Con nhớ lại một ngày 28 °C ở nhà: trời nóng hay mát lạnh?","en":"Think of a 28 °C day at home. Does it feel hot or chilly?"}},
            {"vi":"Sai dòng 3, vì 16 °C hợp với đới nóng","en":"Wrong in row 3, because 16 °C fits the hot zone","loi":{"vi":"16 °C là phải mặc thêm áo. Nơi nóng quanh năm có cần thế không?","en":"At 16 °C you need a jumper. Would you need one where it is hot all year?"}}],
          {"vi":"Vùng X nóng quanh năm (28 °C) thuộc đới nóng, Vùng Z mát vừa (16 °C) thuộc đới ôn hoà. Vùng Y trung bình chỉ 2 °C rất rét nên thuộc đới lạnh; dòng 2 sai.","en":"X (28 °C) is in the hot zone and Z (16 °C) is temperate. Y averages only 2 °C all year, which belongs to the cold zone; row 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Vùng","en":"Region"},{"vi":"Bạn xếp vào","en":"Sorted as"}],"hang":[[{"vi":"Vùng X: 28 °C","en":"X: 28 °C"},{"vi":"Đới nóng","en":"Hot zone"}],[{"vi":"Vùng Y: 2 °C","en":"Y: 2 °C"},{"vi":"Đới ôn hoà","en":"Temperate"}],[{"vi":"Vùng Z: 16 °C","en":"Z: 16 °C"},{"vi":"Đới ôn hoà","en":"Temperate"}]],"alt":{"vi":"Bảng: Vùng X: 28 °C – Đới nóng; Vùng Y: 2 °C – Đới ôn hoà; Vùng Z: 16 °C – Đới ôn hoà.","en":"Table: X: 28 °C – Hot zone; Y: 2 °C – Temperate; Z: 16 °C – Temperate."}}),
        q("s3-ct-zones-tt10", "s3-climate-temps", 2,
          {"vi":"Buổi trưa, một thị trấn thấp ở đới nóng đo được 32 °C (giả sử). Nếu đi lên đỉnh một ngọn núi cao ngay gần đó, nhiệt độ thế nào?","en":"At noon, a low-lying town in the hot zone is 32 °C (made-up data). What is it like at the top of a high mountain nearby?"},
          {"vi":"Thấp hơn 32 °C, dù vẫn ở đới nóng","en":"Below 32 °C, though still in the hot zone"},
          [{"vi":"Cao hơn 32 °C, vì gần Mặt Trời hơn","en":"Above 32 °C, because it is nearer the Sun","loi":{"vi":"Đà Lạt ở trên núi. Đi Đà Lạt, con mang áo ấm hay áo mỏng?","en":"Da Lat is up in the mountains. Would you pack warm clothes or thin ones?"}},
            {"vi":"Đúng 32 °C, vì cùng một đới","en":"Exactly 32 °C, because it is the same zone","loi":{"vi":"Mùa hè, nhiều người ở đồng bằng rủ nhau lên Sa Pa. Họ đi tìm gì?","en":"In summer, many people from the plains go up to Sa Pa. What are they looking for?"}},
            {"vi":"Thấp hơn 32 °C, vì đã sang đới lạnh","en":"Below 32 °C, because it is now the cold zone","loi":{"vi":"Ngọn núi ở ngay gần thị trấn. Đi một đoạn ngắn có sang đới khác không?","en":"The mountain is close to the town. Does a short trip take you to another zone?"}}],
          {"vi":"Càng lên cao không khí càng mát lạnh hơn. Vì vậy dù cùng nằm trong đới nóng, trên đỉnh núi cao nhiệt độ thấp hơn 32 °C ở đồng bằng.","en":"Air gets cooler at higher altitudes. Even inside the hot zone, a high peak stays cooler than the 32 °C lowland."}),
        q("s3-wc-tally-tt9", "s3-weather-chance", 2,
          {"vi":"Nam ghi thời tiết bằng bó 5 gạch (giả sử): 1) Nắng: 4 bó và 2 gạch = 22 ngày; 2) Mưa: 1 bó và 3 gạch = 8 ngày; 3) Nắng hơn mưa 16 ngày. Nhận xét nào đúng?","en":"Nam tallies the weather in bundles of 5 (made-up data): 1) Sunny: 4 bundles and 2 marks = 22 days; 2) Rainy: 1 bundle and 3 marks = 8 days; 3) 16 more sunny days than rainy. Which comment is right?"},
          {"vi":"Sai ý 3, vì 22 − 8 không phải là 16","en":"Wrong at point 3, because 22 − 8 is not 16"},
          [{"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Cách này tin luôn. Con vẽ lại các bó gạch rồi tự tính từng số.","en":"This trusts it. Draw the tally bundles again and work out each number yourself."}},
            {"vi":"Sai ý 1, vì 4 bó và 2 gạch là 18 ngày","en":"Wrong at point 1, because 4 bundles and 2 marks make 18 days","loi":{"vi":"Con đếm thêm 5 bốn lần, rồi thêm 2 gạch lẻ.","en":"Count up in fives four times, then add the 2 extra marks."}},
            {"vi":"Sai ý 2, vì 1 bó và 3 gạch là 13 ngày","en":"Wrong at point 2, because 1 bundle and 3 marks make 13 days","loi":{"vi":"Một bó là mấy gạch? Con đọc lại đề.","en":"How many marks are in one bundle? Read the question again."}}],
          {"vi":"Ngày nắng là 4 × 5 + 2 = 22 ngày và ngày mưa là 1 × 5 + 3 = 8 ngày. Hiệu là 22 − 8 = 14 ngày, nên ý 3 ghi 16 là sai.","en":"Sunny is 4 × 5 + 2 = 22 days and rainy is 1 × 5 + 3 = 8 days. The difference is 22 − 8 = 14 days, not 16, so point 3 is wrong."}),
        q("s3-wc-tally-tt10", "s3-weather-chance", 0,
          {"vi":"Biểu đồ ghi thời tiết một tháng (giả sử). Nam thấy mình ghi nhầm: 5 ngày Nắng thật ra là Mưa. Sửa lại thì số ngày Nắng hơn Mưa đổi thế nào?","en":"The chart shows one month of weather (made-up data). Nam finds a mistake: 5 of the Sunny days were really Rainy. After fixing it, how does the gap between Sunny and Rainy change?"},
          {"vi":"Từ 15 ngày còn 5 ngày","en":"From 15 days to 5 days"},
          [{"vi":"Từ 15 ngày còn 10 ngày","en":"From 15 days to 10 days","loi":{"vi":"Cách này mới bớt ở hàng Nắng. 5 ngày ấy chuyển sang hàng nào?","en":"This only takes away from Sunny. Which row do those 5 days move to?"}},
            {"vi":"Từ 3 ngày còn 1 ngày","en":"From 3 days to 1 day","loi":{"vi":"Đó là số hình. Mỗi hình là mấy ngày?","en":"Those are pictures. How many days is each picture?"}},
            {"vi":"Vẫn là 15 ngày","en":"Still 15 days","loi":{"vi":"Cả tháng vẫn từng ấy ngày. Nhưng riêng Nắng và riêng Mưa có như cũ không?","en":"The month is the same length. But are Sunny and Rainy each the same as before?"}}],
          {"vi":"Lúc đầu 20 − 5 = 15 ngày. Sửa lại, Nắng còn 15 ngày, Mưa thành 10 ngày, nên hơn nhau 15 − 10 = 5 ngày.","en":"At first, 20 − 5 = 15 days. After fixing, Sunny is 15 and Rainy is 10, so the gap is 15 − 10 = 5 days."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"ngày","en":"days"},"hang":[{"nhan":{"vi":"Nắng","en":"Sunny"},"soHinh":4},{"nhan":{"vi":"Mưa","en":"Rainy"},"soHinh":1},{"nhan":{"vi":"Mây","en":"Cloudy"},"soHinh":1}],"alt":{"vi":"Biểu đồ tranh mỗi hình 5 ngày: Nắng 4 hình, Mưa 1 hình, Mây 1 hình.","en":"Pictograph, 5 days per icon: Sunny 4 icons, Rainy 1 icon, Cloudy 1 icon."}}),
        q("s3-wc-chance-tt9", "s3-weather-chance", 3,
          {"vi":"Dũng xếp mức độ xảy ra của 3 sự việc thời tiết vào bảng như hình. Bài làm này đúng hay sai ở đâu?","en":"Dung sorted the likelihood of 3 weather events in a table as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 1, vì mây đen chưa chắc đã mưa","en":"Wrong in row 1, because dark clouds may not bring rain"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Với từng dòng, con hỏi: đã có lần nào khác đi chưa?","en":"This reads too fast. For each row, ask: has it ever turned out differently?"}},
            {"vi":"Sai dòng 2, vì trưa nào cũng chắc chắn có nắng","en":"Wrong in row 2, because every noon is certain to be sunny","loi":{"vi":"Con nhớ lại: đã có buổi trưa nào trời âm u chưa?","en":"Can you remember a cloudy noon?"}},
            {"vi":"Sai dòng 3, vì trời 36 °C vẫn có thể có tuyết","en":"Wrong in row 3, because it can still snow at 36 °C","loi":{"vi":"Con để viên đá ngoài trời 36 °C. Viên đá sẽ thế nào?","en":"Leave an ice cube outside at 36 °C. What happens to it?"}}],
          {"vi":"Khi trời kéo mây đen, gió có thể thổi tan mây nên mưa chỉ ở mức có thể chứ không chắc chắn xảy ra. Vì vậy dòng 1 sai.","en":"Dark clouds can sometimes blow away without rain, so rain is possible rather than certain. Row 1 is wrong."},
          {"loai":"bang","cot":[{"vi":"Sự việc","en":"Event"},{"vi":"Khả năng","en":"Chance"}],"hang":[[{"vi":"Mây đen sẽ mưa","en":"Dark sky rain"},{"vi":"Chắc chắn","en":"Certain"}],[{"vi":"Trưa có nắng","en":"Noon sun"},{"vi":"Có thể","en":"Possible"}],[{"vi":"Tuyết ở 36 °C","en":"Snow at 36 °C"},{"vi":"Không thể","en":"Impossible"}]],"alt":{"vi":"Bảng 3 dòng: Mây đen sẽ mưa Chắc chắn; Trưa có nắng Có thể; Tuyết rơi 36 độ C Không thể.","en":"3-row table: Dark sky rain Certain; Noon sun Possible; Snow at 36 C Impossible."}}),
        q("s3-wc-chance-tt10", "s3-weather-chance", 1,
          {"vi":"Hộp kín có 4 thẻ Nắng và 4 thẻ Mưa, nhắm mắt rút 1 thẻ. Nếu bỏ hết 4 thẻ Nắng ra, khả năng rút được thẻ Mưa đổi thế nào?","en":"A closed box has 4 Sun cards and 4 Rain cards. You draw 1 card without looking. If all 4 Sun cards are taken out, how does the chance of drawing Rain change?"},
          {"vi":"Từ có thể thành chắc chắn","en":"From possible to certain"},
          [{"vi":"Từ có thể thành không thể","en":"From possible to impossible","loi":{"vi":"Con vẽ những thẻ còn trong hộp. Có thẻ Mưa nào không?","en":"Draw the cards still in the box. Are there any Rain cards?"}},
            {"vi":"Vẫn là có thể, vì vẫn 4 thẻ Mưa","en":"Still possible, because there are still 4 Rain cards","loi":{"vi":"Thẻ Mưa vẫn thế, nhưng còn thẻ nào khác để rút trúng không?","en":"The Rain cards are the same. Could you draw any other kind now?"}},
            {"vi":"Từ chắc chắn thành có thể","en":"From certain to possible","loi":{"vi":"Lúc đầu hộp có cả hai loại thẻ. Đã chắc rút được thẻ Mưa chưa?","en":"At first both kinds were in the box. Were you sure to draw Rain?"}}],
          {"vi":"Lúc đầu có hai loại thẻ nên chỉ là có thể. Bỏ hết thẻ Nắng thì trong hộp toàn thẻ Mưa, rút thẻ nào cũng là Mưa.","en":"At first there were two kinds, so it was possible. With no Sun cards left, every card in the box is Rain."}),
        q("s3-rg-measure-tt9", "s3-rain-gauge", 1,
          {"vi":"Tuấn ghi 3 bước đo lượng mưa ngoài sân bằng ống thẳng thành có vạch mm như hình. Con đồng ý với nhận xét nào?","en":"Tuan wrote 3 steps to measure rain outdoors with a straight-sided mm gauge. Which comment do you agree with?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì nên đặt ống sát mái hiên","en":"Wrong at step 1, because the gauge should sit right by the roof edge","loi":{"vi":"Nước từ mái nhỏ xuống có phải là mưa rơi thẳng vào ống không?","en":"Is water dripping off a roof the same as rain falling straight in?"}},
            {"vi":"Sai bước 2, vì nên nhìn từ trên miệng ống xuống","en":"Wrong at step 2, because you should look down from the top","loi":{"vi":"Con nhìn cốc nước từ trên xuống rồi nhìn ngang. Cách nào thấy rõ mực nước ở vạch nào?","en":"Look at a glass of water from above, then from the side. Which shows the level clearly?"}},
            {"vi":"Sai bước 3, vì nên giữ nước cũ cho lần sau","en":"Wrong at step 3, because you should keep the water for next time","loi":{"vi":"Ống còn 10 mm nước cũ, mai mưa thêm 5 mm. Lúc đó ống chỉ bao nhiêu?","en":"The gauge still holds 10 mm and 5 mm more falls tomorrow. What will it show?"}}],
          {"vi":"Cả 3 bước đo mưa của Tuấn đều chuẩn: đặt nơi trống thoáng, đọc vạch ngang tầm mắt và đổ sạch nước sau khi ghi sổ cho lần đo mới.","en":"All 3 steps are right: set in an open spot, read at eye level, and empty after logging for the next day."},
          {"loai":"day","o":[{"vi":"Đặt ống nơi trống xa mái hiên","en":"Set gauge in open away from roof"},{"vi":"Đọc vạch mm ngang tầm mắt","en":"Read mm mark at eye level"},{"vi":"Đổ hết nước sau khi ghi sổ","en":"Empty water after recording"}],"alt":{"vi":"Dãy 3 ô: Đặt ống nơi trống xa mái hiên, Đọc vạch mm ngang tầm mắt, Đổ hết nước sau khi ghi sổ.","en":"3-step strip: Set gauge in open away from roof, Read mm mark at eye level, Empty water after recording."}}),
        q("s3-rg-measure-tt10", "s3-rain-gauge", 3,
          {"vi":"Ống đo mưa ở giữa sân trống chỉ 14 mm. Nếu trong cùng cơn mưa ấy, ống được đặt dưới tán cây rậm thì số đo thường thế nào?","en":"A rain gauge in an open yard shows 14 mm. What would it usually show in the same rain under a thick tree?"},
          {"vi":"Ít hơn 14 mm, vì lá giữ bớt nước","en":"Less than 14 mm, because leaves hold some water"},
          [{"vi":"Đúng 14 mm, vì cùng một cơn mưa","en":"Exactly 14 mm, because it is the same rain","loi":{"vi":"Mưa rơi như nhau. Nhưng trước khi tới ống, giọt mưa gặp gì?","en":"The same rain falls. But what do the drops meet before the gauge?"}},
            {"vi":"Nhiều hơn 14 mm, vì cây hút mưa về","en":"More than 14 mm, because trees pull rain in","loi":{"vi":"Đang mưa, con chạy vào dưới tán cây. Con bị ướt nhiều hơn hay ít hơn?","en":"You run under a tree in the rain. Do you get wetter or less wet?"}},
            {"vi":"Luôn là 0 mm, vì lá che kín hết","en":"Always 0 mm, because leaves block it all","loi":{"vi":"Mưa to, đứng dưới cây lâu, con có bị ướt chút nào không?","en":"In heavy rain, do you stay completely dry under a tree?"}}],
          {"vi":"Tán cây rậm chắn và giữ lại một phần nước mưa trên lá, nên ống đặt dưới tán cây hứng được ít hơn 14 mm so với ống ngoài sân trống.","en":"A dense tree canopy intercepts part of the rain on its leaves, so the shaded gauge collects less than 14 mm."}),
        q("s3-rg-data-tt9", "s3-rain-gauge", 0,
          {"vi":"Mưa (giả sử): Thứ Hai 12 mm, Thứ Ba 18 mm, Thứ Tư 15 mm. Linh tính: 1) Hai ngày đầu 30 mm; 2) Cả ba ngày 45 mm; 3) Thứ Ba hơn Thứ Hai 8 mm. Con kiểm tra lại, thấy thế nào?","en":"Rain (made-up data): Monday 12 mm, Tuesday 18 mm, Wednesday 15 mm. Linh wrote: 1) First two days 30 mm; 2) All three days 45 mm; 3) Tuesday had 8 mm more than Monday. Check it again. What do you find?"},
          {"vi":"Sai ý 3, vì 18 − 12 không phải là 8","en":"Wrong at point 3, because 18 − 12 is not 8"},
          [{"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Cách này tin luôn. Con che số của Linh, tự tính từng ý ra nháp.","en":"This trusts it. Cover Linh’s numbers and work out each point yourself."}},
            {"vi":"Sai ý 1, vì 12 + 18 chỉ bằng 20","en":"Wrong at point 1, because 12 + 18 is only 20","loi":{"vi":"Con cộng hàng đơn vị trước: 2 + 8. Có phải nhớ không?","en":"Add the ones first: 2 + 8. Do you need to carry?"}},
            {"vi":"Sai ý 2, vì 30 + 15 phải bằng 55","en":"Wrong at point 2, because 30 + 15 should be 55","loi":{"vi":"3 chục thêm 1 chục là mấy chục?","en":"What is 3 tens and 1 more ten?"}}],
          {"vi":"Hai ngày đầu là 12 + 18 = 30 mm và cả ba ngày là 30 + 15 = 45 mm đều đúng. Riêng Thứ Ba hơn Thứ Hai 18 − 12 = 6 mm, nên ý 3 sai.","en":"The two-day (30 mm) and three-day (45 mm) totals are right. Tuesday beat Monday by 18 − 12 = 6 mm, not 8 mm, so point 3 is wrong."}),
        q("s3-rg-data-tt10", "s3-rain-gauge", 2,
          {"vi":"Biểu đồ ghi lượng mưa ba ngày (giả sử). Nếu Thứ Năm mưa thêm 12 mm thì tổng lượng mưa ba ngày đổi thế nào?","en":"The chart shows the rain on three days (made-up data). If Thursday had 12 mm more, how would the three-day total change?"},
          {"vi":"Từ 54 mm lên 66 mm","en":"From 54 mm to 66 mm"},
          [{"vi":"Từ 54 mm lên 90 mm","en":"From 54 mm to 90 mm","loi":{"vi":"Cách này tăng cả ba ngày. Đề đổi mấy ngày?","en":"This raises all three days. How many days changed?"}},
            {"vi":"Từ 42 mm lên 54 mm","en":"From 42 mm to 54 mm","loi":{"vi":"Con cộng lại ba cột lúc chưa đổi, xem có sót cột nào không.","en":"Add the three bars again before the change. Did you miss one?"}},
            {"vi":"Vẫn là 54 mm","en":"Still 54 mm","loi":{"vi":"Một cột cao thêm thì tổng ba cột có như cũ không?","en":"If one bar grows, can the total stay the same?"}}],
          {"vi":"Tổng ban đầu là 18 + 24 + 12 = 54 mm. Khi Thứ Năm tăng thêm 12 mm thành 24 mm, tổng cả ba ngày tăng lên 54 + 12 = 66 mm.","en":"The starting total is 18 + 24 + 12 = 54 mm. Adding 12 mm to Thursday raises the total to 54 + 12 = 66 mm."},
          {"loai":"cot","donVi":{"vi":"mm","en":"mm"},"vach":6,"cot":[{"nhan":{"vi":"Thứ Ba","en":"Tue"},"so":18},{"nhan":{"vi":"Thứ Tư","en":"Wed"},"so":24},{"nhan":{"vi":"Thứ Năm","en":"Thu"},"so":12}],"alt":{"vi":"Biểu đồ cột lượng mưa: Thứ Ba 18 mm, Thứ Tư 24 mm, Thứ Năm 12 mm.","en":"Bar chart of rain: Tue 18 mm, Wed 24 mm, Thu 12 mm."}})
      ]
    },
    {
      id: "tnxh3-tl-cay-la-nui", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: lá cây, cây lớn, núi đồi","en":"Science 3 · Spot the slip, try a change: leaves, plants and mountains"}, goal: GOAL,
      levels: [
        lv("s3-la-count", "Đếm ô để biết diện tích lá", "Counting squares for leaf area"),
        lv("s3-la-shade", "Lá râm, lá nắng, lá dài", "Shade, sun and long leaves"),
        lv("s3-pn-fair", "Thí nghiệm công bằng với cây", "Fair tests with plants"),
        lv("s3-pn-table", "Theo dõi cây lớn lên", "Tracking how plants grow"),
        lv("s3-mh-numbers", "So sánh, làm tròn độ cao", "Comparing and rounding heights"),
        lv("s3-mh-landforms", "Núi, đồi và đồng bằng", "Mountains, hills and plains")
      ],
      questions: [
        q("s3-la-count-tt9", "s3-leaf-area", 2,
          {"vi":"Mỗi ô vuông trên lưới là 1 cm². Hà tính diện tích chiếc lá: 1) Có 10 ô kín; 2) Có 4 nửa ô; 3) 10 + 4 = 14 cm². Con đồng ý với nhận xét nào?","en":"Each square on the grid is 1 cm². Ha works out the area of the leaf: 1) 10 full squares; 2) 4 half squares; 3) 10 + 4 = 14 cm². Which comment do you agree with?"},
          {"vi":"Sai bước 3, vì 4 nửa ô không phải là 4 ô","en":"Wrong at step 3, because 4 half squares are not 4 squares"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn. Con tự đếm chiếc lá, tính ra nháp rồi mới so với Hà.","en":"This trusts it. Count the leaf yourself, work it out, then compare with Ha."}},
            {"vi":"Sai bước 1, vì lá chỉ che kín 8 ô","en":"Wrong at step 1, because the leaf covers only 8 full squares","loi":{"vi":"Con đếm lại từng hàng, chỉ đếm những ô lá che kín.","en":"Count row by row, only the squares that are fully covered."}},
            {"vi":"Sai bước 2, vì lá có tới 6 nửa ô","en":"Wrong at step 2, because the leaf has 6 half squares","loi":{"vi":"Con khoanh từng nửa ô ở viền lá rồi đếm lại.","en":"Ring each half square on the edge of the leaf, then count again."}}],
          {"vi":"Lá có 10 ô kín và 4 nửa ô. Hai nửa ô ghép thành 1 ô đầy, nên 4 nửa ô bằng 2 ô; diện tích ước lượng là 10 + 2 = 12 cm², bước 3 sai.","en":"There are 10 full and 4 half squares. Four halves equal 2 full squares, giving 10 + 2 = 12 cm²; step 3 is wrong."},
          {"loai":"luoi","dong":[".n##n.",".####.",".####.",".n..n."],"alt":{"vi":"Lưới 4 hàng 6 cột gồm 10 ô kín và 4 nửa ô tạo hình chiếc lá.","en":"4 by 6 grid with 10 full squares and 4 half squares forming a leaf."}}),
        q("s3-la-count-tt10", "s3-leaf-area", 0,
          {"vi":"Chiếc lá trên lưới ô 1 cm² rộng 9 cm². Tuần sau, lá che thêm 2 ô kín và 2 nửa ô. Lá rộng bao nhiêu?","en":"The leaf on this 1 cm² grid has an area of 9 cm². Next week it covers 2 more full squares and 2 half squares. What is its area?"},
          {"vi":"12 cm²","en":"12 cm²"},
          [{"vi":"13 cm²","en":"13 cm²","loi":{"vi":"Cách này tính mỗi nửa ô như một ô. Con ghép hai nửa ô lại xem được mấy ô.","en":"This counts each half as a whole square. Put the two halves together. How many squares?"}},
            {"vi":"11 cm²","en":"11 cm²","loi":{"vi":"Cách này mới cộng ô kín. Còn phần nào của lá chưa tính?","en":"This adds only the full squares. Which part of the leaf is left out?"}},
            {"vi":"10 cm²","en":"10 cm²","loi":{"vi":"Cách này mới cộng hai nửa ô. Con đọc lại xem lá còn che thêm gì.","en":"This adds only the two halves. Read again. What else does the leaf cover?"}}],
          {"vi":"Hai nửa ô ghép thành 1 ô. Lá thêm 2 + 1 = 3 ô nên rộng 9 + 3 = 12 cm².","en":"Two halves make 1 square. The leaf gains 2 + 1 = 3 squares, so its area is 9 + 3 = 12 cm²."},
          {"loai":"luoi","dong":[".###.",".###.",".###.","....."],"alt":{"vi":"Lưới 4 hàng 5 cột có 3 hàng kín mỗi hàng 3 ô, tổng 9 ô kín.","en":"4 by 5 grid with 3 full rows of 3 squares each, totalling 9 full squares."}}),
        q("s3-la-shade-tt9", "s3-leaf-area", 3,
          {"vi":"Chi ghi 3 ý về lá: 1) Nhiều cây ở chỗ râm có lá to; 2) Lá dài hơn chưa chắc có diện tích lớn hơn; 3) So hai lá phải dùng cùng cỡ ô. Con kiểm tra lại, thấy thế nào?","en":"Chi wrote 3 points about leaves: 1) Many plants in the shade have big leaves; 2) A longer leaf may not have a bigger area; 3) To compare two leaves, use squares of the same size. Check it again. What do you find?"},
          {"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong"},
          [{"vi":"Sai ý 1, vì cây ở chỗ râm luôn có lá nhỏ","en":"Wrong at point 1, because plants in the shade always have small leaves","loi":{"vi":"Chỗ râm ít nắng. Lá to hay lá nhỏ hứng được nhiều nắng hơn?","en":"There is little light in the shade. Which catches more, a big leaf or a small one?"}},
            {"vi":"Sai ý 2, vì lá dài hơn thì luôn rộng hơn","en":"Wrong at point 2, because a longer leaf always has a bigger area","loi":{"vi":"Con đặt lá sả cạnh lá trầu. Lá nào dài hơn, lá nào che nhiều ô hơn?","en":"Put a lemongrass leaf next to a betel leaf. Which is longer? Which covers more squares?"}},
            {"vi":"Sai ý 3, vì cỡ ô khác nhau vẫn so được","en":"Wrong at point 3, because squares of different sizes work too","loi":{"vi":"Cùng một chiếc lá, đếm bằng ô nhỏ và ô to có ra cùng một số không?","en":"Count one leaf with small squares, then with big ones. Do you get the same number?"}}],
          {"vi":"Cả 3 ý của Chi đều chính xác: lá bóng râm thường to bản để đón sáng, dài hơn chưa chắc rộng diện tích hơn và phải đo trên cùng cỡ ô.","en":"All 3 of Chi's notes are right: shade leaves widen to catch light, length alone does not decide area, and equal grid squares are required."}),
        q("s3-la-shade-tt10", "s3-leaf-area", 1,
          {"vi":"Một chiếc lá che 12 ô vuông to. Nếu đổi sang lưới ô nhỏ, cứ 4 ô nhỏ bằng 1 ô to, thì điều gì đổi?","en":"A leaf covers 12 big squares. What changes on a grid of small squares, where 4 small squares make 1 big one?"},
          {"vi":"Đếm được 48 ô, lá vẫn rộng như cũ","en":"You count 48, but the leaf is the same size"},
          [{"vi":"Đếm được 48 ô, lá rộng gấp 4 lần","en":"You count 48, and the leaf is 4 times bigger","loi":{"vi":"Con chỉ đổi tờ giấy kẻ ô. Chiếc lá có lớn thêm không?","en":"You only changed the grid paper. Did the leaf grow?"}},
            {"vi":"Đếm được 3 ô, lá vẫn rộng như cũ","en":"You count 3, but the leaf is the same size","loi":{"vi":"Ô nhỏ đi thì cần nhiều ô hơn hay ít ô hơn mới che hết lá?","en":"If the squares are smaller, do you need more or fewer to cover the leaf?"}},
            {"vi":"Đếm được 12 ô, lá nhỏ đi","en":"You count 12, and the leaf is smaller","loi":{"vi":"Mỗi ô to chứa mấy ô nhỏ? 12 ô to thì chứa bao nhiêu?","en":"How many small squares fit in one big one? How many in 12 big ones?"}}],
          {"vi":"Mỗi ô to bằng 4 ô nhỏ nên đếm được 12 × 4 = 48 ô. Chiếc lá không đổi, chỉ số ô đổi.","en":"Each big square holds 4 small ones, so you count 12 × 4 = 48. The leaf is the same, only the count changes."}),
        q("s3-pn-fair-tt9", "s3-plant-needs", 1,
          {"vi":"Quân muốn thử xem cây đậu có cần nước không. Quân ghi cách chăm hai chậu vào bảng. Nhận xét nào đúng?","en":"Quan wants to test if bean plants need water. The table shows how the two pots are cared for. Which comment is right?"},
          {"vi":"Sai dòng 2, vì hai chậu phải có ánh sáng như nhau","en":"Wrong in row 2, because both pots should get the same light"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con hỏi: Quân đang thử điều gì? Điều đó mới được khác nhau.","en":"This reads too fast. What is Quan testing? Only that should be different."}},
            {"vi":"Sai dòng 1, vì hai chậu phải dùng đất khác nhau","en":"Wrong in row 1, because the two pots should have different soil","loi":{"vi":"Đất khác nhau mà cây lớn khác nhau thì là do đất hay do nước?","en":"If the soils differ and the plants differ, is it the soil or the water?"}},
            {"vi":"Sai dòng 3, vì hai chậu phải tưới như nhau","en":"Wrong in row 3, because both pots should be watered the same","loi":{"vi":"Nếu tưới như nhau thì làm sao biết cây thiếu nước sẽ ra sao?","en":"If both get the same water, how can you see what happens without it?"}}],
          {"vi":"Quân thử nước nên chỉ nước được khác nhau. Một chậu nắng, một chậu tối thì không biết cây yếu vì thiếu nước hay thiếu sáng.","en":"Quan is testing water, so only water may differ. With one pot in the sun and one in the dark, you cannot tell which made the plant weak."},
          {"loai":"bang","cot":[{"vi":"Chăm cây","en":"Care"},{"vi":"Chậu 1","en":"Pot 1"},{"vi":"Chậu 2","en":"Pot 2"}],"hang":[[{"vi":"Đất","en":"Soil"},{"vi":"Đất vườn","en":"Garden"},{"vi":"Đất vườn","en":"Garden"}],[{"vi":"Ánh sáng","en":"Light"},{"vi":"Nắng","en":"Sunny"},{"vi":"Tối","en":"Dark"}],[{"vi":"Nước","en":"Water"},{"vi":"Tưới","en":"Watered"},{"vi":"Khô","en":"Dry"}]],"alt":{"vi":"Bảng: Đất – Đất vườn – Đất vườn; Ánh sáng – Nắng – Tối; Nước – Tưới – Khô.","en":"Table: Soil – Garden – Garden; Light – Sunny – Dark; Water – Watered – Dry."}}),
        q("s3-pn-fair-tt10", "s3-plant-needs", 3,
          {"vi":"Quân tưới hai chậu đậu như nhau, một chậu để nắng, một chậu để tối. Nếu giờ Quân muốn thử xem cây có cần nước không thì đổi thế nào?","en":"Quan waters two bean pots the same. One is in the sun and one is in the dark. What should change to test if beans need water?"},
          {"vi":"Để cả hai ngoài nắng, chỉ tưới một chậu","en":"Put both in the sun and water only one"},
          [{"vi":"Để cả hai ngoài nắng, tưới như nhau","en":"Put both in the sun and water both","loi":{"vi":"Hai chậu giống hệt nhau thì con so sánh được gì?","en":"If both pots are exactly the same, what can you compare?"}},
            {"vi":"Giữ chỗ cũ, thôi tưới chậu để tối","en":"Leave them and stop watering the dark one","loi":{"vi":"Con đếm xem hai chậu đang khác nhau mấy điều.","en":"Count how many things are different between the two pots."}},
            {"vi":"Để cả hai trong tối, tưới cả hai","en":"Put both in the dark and water both","loi":{"vi":"Muốn biết cây có cần nước không, phải có một chậu thế nào?","en":"To see if plants need water, what must one of the pots be like?"}}],
          {"vi":"Muốn thử nước thì chỉ nước được khác nhau. Hai chậu cùng ngoài nắng, một chậu tưới, một chậu không.","en":"To test water, only water may differ. Both pots stay in the sun, one is watered and one is not."}),
        q("s3-pn-table-tt9", "s3-plant-needs", 0,
          {"vi":"Hoa đo chiều cao 3 cây đậu từ Ngày 2 đến Ngày 8 (giả sử) rồi tính phần cao thêm vào bảng như hình. Bài làm này đúng hay sai ở đâu?","en":"Hoa measured 3 bean plants from Day 2 to Day 8 (made-up data) and calculated growth in a table. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 3, vì 11 − 3 không phải là 7","en":"Wrong in row 3, because 11 − 3 is not 7"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này tin luôn. Con lấy chiều cao lúc đầu cộng phần cao thêm, làm với cả ba cây.","en":"This trusts it. For all three plants, add the growth to the starting height."}},
            {"vi":"Sai dòng 1, vì 12 − 4 phải bằng 7","en":"Wrong in row 1, because 12 − 4 should be 7","loi":{"vi":"Con thử 7 + 4 xem có được 12 không.","en":"Try 7 + 4. Do you get 12?"}},
            {"vi":"Sai dòng 2, vì 11 − 5 phải bằng 7","en":"Wrong in row 2, because 11 − 5 should be 7","loi":{"vi":"Con thử 7 + 5 xem có được 11 không.","en":"Try 7 + 5. Do you get 11?"}}],
          {"vi":"Cây A cao thêm 12 − 4 = 8 cm và Cây B cao thêm 11 − 5 = 6 cm đều đúng. Cây C cao thêm 11 − 3 = 8 cm, không phải 7 cm; dòng 3 sai.","en":"Plant A (12 − 4 = 8 cm) and Plant B (11 − 5 = 6 cm) are right. Plant C grew 11 − 3 = 8 cm, not 7 cm; row 3 is wrong."},
          {"loai":"bang","cot":[{"vi":"Cây","en":"Plant"},{"vi":"Ngày 2–8","en":"Day 2–8"},{"vi":"Cao thêm","en":"Growth"}],"hang":[[{"vi":"Cây A","en":"Plant A"},{"vi":"4–12 cm","en":"4–12 cm"},{"vi":"8 cm","en":"8 cm"}],[{"vi":"Cây B","en":"Plant B"},{"vi":"5–11 cm","en":"5–11 cm"},{"vi":"6 cm","en":"6 cm"}],[{"vi":"Cây C","en":"Plant C"},{"vi":"3–11 cm","en":"3–11 cm"},{"vi":"7 cm","en":"7 cm"}]],"alt":{"vi":"Bảng 3 dòng: Cây A từ 4 đến 12 cm cao thêm 8 cm; Cây B 5 đến 11 cm thêm 6 cm; Cây C 3 đến 11 cm thêm 7 cm.","en":"3-row table: Plant A 4 to 12 cm grew 8 cm; Plant B 5 to 11 cm grew 6 cm; Plant C 3 to 11 cm grew 7 cm."}}),
        q("s3-pn-table-tt10", "s3-plant-needs", 2,
          {"vi":"Biểu đồ ghi chiều cao ba chậu rau (giả sử). Nếu Chậu 2 cao thêm 4 cm còn Chậu 1 giữ nguyên thì độ chênh giữa hai chậu này đổi thế nào?","en":"The chart shows the heights of three pots (made-up data). If Pot 2 grows 4 cm and Pot 1 stays the same, how does the gap between them change?"},
          {"vi":"Từ 6 cm còn 2 cm","en":"From 6 cm to 2 cm"},
          [{"vi":"Từ 6 cm lên 10 cm","en":"From 6 cm to 10 cm","loi":{"vi":"Chậu thấp hơn cao thêm thì gần chậu kia hơn hay xa hơn?","en":"The shorter one grows. Is it closer to the other pot or further away?"}},
            {"vi":"Từ 6 cm còn 4 cm","en":"From 6 cm to 4 cm","loi":{"vi":"4 cm là phần cao thêm. Con tính Chậu 2 cao bao nhiêu rồi so lại.","en":"4 cm is how much it grew. Find the new height of Pot 2, then compare."}},
            {"vi":"Vẫn là 6 cm","en":"Still 6 cm","loi":{"vi":"Chậu 1 như cũ, nhưng Chậu 2 thì sao?","en":"Pot 1 is the same, but what about Pot 2?"}}],
          {"vi":"Ban đầu Chậu 1 hơn Chậu 2 là 16 − 10 = 6 cm. Khi Chậu 2 tăng thêm 4 cm lên 14 cm, hai chậu chỉ còn chênh 16 − 14 = 2 cm.","en":"At first Pot 1 leads Pot 2 by 16 − 10 = 6 cm. Growing Pot 2 by 4 cm to 14 cm narrows the gap to 16 − 14 = 2 cm."},
          {"loai":"cot","donVi":{"vi":"cm","en":"cm"},"vach":2,"cot":[{"nhan":{"vi":"Chậu 1","en":"Pot 1"},"so":16},{"nhan":{"vi":"Chậu 2","en":"Pot 2"},"so":10},{"nhan":{"vi":"Chậu 3","en":"Pot 3"},"so":12}],"alt":{"vi":"Biểu đồ cột chiều cao: Chậu 1 là 16 cm, Chậu 2 là 10 cm, Chậu 3 là 12 cm.","en":"Bar chart of height: Pot 1 is 16 cm, Pot 2 is 10 cm, Pot 3 is 12 cm."}}),
        q("s3-mh-numbers-tt9", "s3-mountain-heights", 2,
          {"vi":"Khang làm tròn độ cao 3 ngọn núi (giả sử) đến hàng trăm rồi ghi vào bảng như hình. Nhận xét nào đúng?","en":"Khang rounded 3 mountain heights (made-up data) to the nearest hundred in a table. Which comment is right?"},
          {"vi":"Sai dòng 2, vì 1 440 làm tròn không phải 1 500","en":"Wrong in row 2, because 1 440 does not round to 1 500"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này tin luôn. Con vẽ tia số có các vạch tròn trăm, xem từng số gần vạch nào.","en":"This trusts it. Draw a number line marked in hundreds and see which mark each number is near."}},
            {"vi":"Sai dòng 1, vì 1 230 làm tròn phải là 1 300","en":"Wrong in row 1, because 1 230 should round to 1 300","loi":{"vi":"1 230 cách 1 200 bao nhiêu? Cách 1 300 bao nhiêu?","en":"How far is 1 230 from 1 200? How far from 1 300?"}},
            {"vi":"Sai dòng 3, vì 2 580 làm tròn phải là 2 500","en":"Wrong in row 3, because 2 580 should round to 2 500","loi":{"vi":"2 580 cách 2 500 bao nhiêu? Cách 2 600 bao nhiêu?","en":"How far is 2 580 from 2 500? How far from 2 600?"}}],
          {"vi":"Làm tròn hàng trăm: 1 230 m thành 1 200 m và 2 580 m thành 2 600 m đều đúng. Riêng 1 440 m có hàng chục là 4 nên thành 1 400 m; dòng 2 sai.","en":"Rounding to hundreds: 1 230 → 1 200 and 2 580 → 2 600 are right. Since 1 440 has tens digit 4 (less than 5), it rounds to 1 400 m; row 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Độ cao thật","en":"Actual height"},{"vi":"Làm tròn trăm","en":"Nearest 100"}],"hang":[[{"vi":"1 230 m","en":"1 230 m"},{"vi":"1 200 m","en":"1 200 m"}],[{"vi":"1 440 m","en":"1 440 m"},{"vi":"1 500 m","en":"1 500 m"}],[{"vi":"2 580 m","en":"2 580 m"},{"vi":"2 600 m","en":"2 600 m"}]],"alt":{"vi":"Bảng 3 dòng: 1 230 m tròn 1 200 m; 1 440 m tròn 1 500 m; 2 580 m tròn 2 600 m.","en":"3-row table: 1 230 m to 1 200 m; 1 440 m to 1 500 m; 2 580 m to 2 600 m."}}),
        q("s3-mh-numbers-tt10", "s3-mountain-heights", 0,
          {"vi":"Núi A cao 1 650 m, núi B cao 920 m (giả sử). Nếu đo lại kĩ hơn thấy núi B cao 950 m thì độ chênh giữa hai núi đổi thế nào?","en":"Mountain A is 1 650 m high and mountain B is 920 m (made-up data). A better measurement shows B is really 950 m. How does the gap between them change?"},
          {"vi":"Từ 730 m còn 700 m","en":"From 730 m to 700 m"},
          [{"vi":"Từ 730 m lên 760 m","en":"From 730 m to 760 m","loi":{"vi":"Núi thấp hơn nay cao thêm. Hai núi gần nhau hơn hay xa nhau hơn?","en":"The lower mountain is now higher. Are the two closer or further apart?"}},
            {"vi":"Từ 750 m còn 720 m","en":"From 750 m to 720 m","loi":{"vi":"Con lấy 920 + 750 xem có về đúng độ cao của núi A không.","en":"Try 920 + 750. Do you get the height of mountain A?"}},
            {"vi":"Vẫn là 730 m","en":"Still 730 m","loi":{"vi":"Số đo của núi A như cũ. Số đo của núi B thì sao?","en":"The number for A is the same. What about B?"}}],
          {"vi":"Lúc đầu chênh 1 650 − 920 = 730 m. Đo lại, núi B cao 950 m nên chỉ còn chênh 1 650 − 950 = 700 m.","en":"At first the gap is 1 650 − 920 = 730 m. With B at 950 m, the gap is 1 650 − 950 = 700 m."}),
        q("s3-mh-landforms-tt9", "s3-mountain-heights", 3,
          {"vi":"Vy lập bảng phân biệt 3 dạng địa hình quen thuộc như hình. Bài làm này đúng hay sai ở đâu?","en":"Vy made a table separating 3 common landforms as shown. Is this right, or where does it go wrong?"},
          {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong"},
          [{"vi":"Sai dòng 1, vì đồng bằng có sườn dốc","en":"Wrong in row 1, because plains have steep sides","loi":{"vi":"Con nghĩ tới cánh đồng lúa rộng. Đạp xe ở đó có phải lên dốc không?","en":"Think of wide rice fields. Do you cycle uphill there?"}},
            {"vi":"Sai dòng 2, vì đồi phải có đỉnh nhọn","en":"Wrong in row 2, because hills should have pointed tops","loi":{"vi":"Con nhớ hình đồi chè trong bài. Con vẽ đỉnh đồi bằng nét cong hay nét nhọn?","en":"Remember the tea hills. Would you draw the tops curved or pointed?"}},
            {"vi":"Sai dòng 3, vì núi có sườn thoải hơn đồi","en":"Wrong in row 3, because mountains have gentler sides than hills","loi":{"vi":"Leo núi và đi bộ lên đồi, lần nào mệt và phải bám tay nhiều hơn?","en":"Climbing a mountain or walking up a hill: which is harder work?"}}],
          {"vi":"Cả 3 dòng Vy ghi đều đúng đặc điểm nhận dạng: đồng bằng thấp phẳng, đồi đỉnh tròn sườn thoải, còn núi cao và sườn dốc.","en":"All 3 rows match the landforms accurately: plains are low and flat, hills have rounded tops, and mountains are high and steep."},
          {"loai":"bang","cot":[{"vi":"Địa hình","en":"Landform"},{"vi":"Dấu hiệu","en":"Feature"}],"hang":[[{"vi":"Đồng bằng","en":"Plain"},{"vi":"Thấp, phẳng","en":"Low, flat"}],[{"vi":"Đồi","en":"Hill"},{"vi":"Đỉnh tròn","en":"Rounded top"}],[{"vi":"Núi","en":"Mountain"},{"vi":"Cao, sườn dốc","en":"High, steep"}]],"alt":{"vi":"Bảng 3 dòng: Đồng bằng thấp phẳng; Đồi đỉnh tròn; Núi cao sườn dốc.","en":"3-row table: Plain low flat; Hill rounded top; Mountain high steep."}}),
        q("s3-mh-landforms-tt10", "s3-mountain-heights", 1,
          {"vi":"Một nơi nhô cao, đỉnh tròn, sườn thoải được gọi là đồi. Nếu nơi ấy cao hơn hẳn và sườn rất dốc thì gọi là gì?","en":"A raised place with a round top and gentle sides is called a hill. What if it were much higher, with very steep sides?"},
          {"vi":"Núi, vì cao hẳn lên và sườn dốc","en":"A mountain, because it is high and steep"},
          [{"vi":"Vẫn là đồi, vì vẫn nhô cao","en":"Still a hill, because it is still raised","loi":{"vi":"Đồi và núi đều nhô cao. Người ta phân biệt nhờ những gì nữa?","en":"Both hills and mountains are raised. What else tells them apart?"}},
            {"vi":"Đồng bằng, vì ở dưới chân có ruộng","en":"A plain, because there are fields at the foot","loi":{"vi":"Con nhìn chính nơi đang nói: nó bằng phẳng hay nhô cao?","en":"Look at the place itself. Is it flat or raised?"}},
            {"vi":"Cao nguyên, vì chỗ nào cao cũng thế","en":"A plateau, because every high place is one","loi":{"vi":"Cao nguyên tuy cao nhưng bề mặt khá bằng. Nơi này có sườn thế nào?","en":"A plateau is high but fairly flat. What are the sides like here?"}}],
          {"vi":"Đồi thấp, đỉnh tròn, sườn thoải. Núi cao hơn hẳn và sườn dốc, nên nơi ấy được gọi là núi.","en":"Hills are low with round tops and gentle sides. Mountains are much higher and steep, so it is a mountain."})
      ]
    },
    {
      id: "tnxh3-tl-an-sang-vat-nuoi", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: bữa sáng và thức ăn vật nuôi","en":"Science 3 · Spot the slip, try a change: breakfast and pet food"}, goal: GOAL,
      levels: [
        lv("s3-bb-money", "Tiền bữa sáng và tiền thừa", "Breakfast cost and change"),
        lv("s3-bb-groups", "Bữa sáng đủ nhóm chất", "A balanced breakfast"),
        lv("s3-pf-diet", "Con vật ăn gì", "What animals eat"),
        lv("s3-pf-grams", "Lượng thức ăn của thú cưng", "How much pets eat")
      ],
      questions: [
        q("s3-bb-money-tt9", "s3-breakfast-budget", 1,
          {"vi":"Nga có 35 000 đồng, mua cả ba món trong bảng (giả sử): 1) Bánh mì và trứng hết 22 000 đồng; 2) Thêm sữa là 30 000 đồng; 3) Còn thừa 5 000 đồng. Nhận xét nào đúng?","en":"Nga has 35 000 dong and buys all three items in the table (made-up prices): 1) Bread and egg cost 22 000; 2) With milk, 30 000; 3) 5 000 is left. Which comment is right?"},
          {"vi":"Sai bước 1, vì 14 000 + 7 000 không phải 22 000","en":"Wrong at step 1, because 14 000 + 7 000 is not 22 000"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn. Con nhìn giá trong bảng rồi tự tính từ đầu.","en":"This trusts it. Look at the prices and work it out from the start."}},
            {"vi":"Sai bước 2, vì 22 000 + 8 000 không phải 30 000","en":"Wrong at step 2, because 22 000 + 8 000 is not 30 000","loi":{"vi":"22 nghìn thêm 8 nghìn là mấy chục nghìn?","en":"How many tens of thousands are 22 thousand and 8 thousand?"}},
            {"vi":"Sai bước 3, vì 35 000 − 30 000 không phải 5 000","en":"Wrong at step 3, because 35 000 − 30 000 is not 5 000","loi":{"vi":"Con đếm từ 30 nghìn lên 35 nghìn.","en":"Count up from 30 thousand to 35 thousand."}}],
          {"vi":"Bánh mì và trứng là 14 000 + 7 000 = 21 000 đồng chứ không phải 22 000 đồng. Vì bước 1 cộng nhầm nên các bước sau lệch theo 1 000 đồng.","en":"Bread plus egg is 14 000 + 7 000 = 21 000 VND, not 22 000. That first mistake in step 1 shifted the later steps."},
          {"loai":"bang","cot":[{"vi":"Món ăn","en":"Item"},{"vi":"Giá (đồng)","en":"Price (VND)"}],"hang":[[{"vi":"Bánh mì","en":"Bread"},"14 000"],[{"vi":"Trứng luộc","en":"Boiled egg"},"7 000"],[{"vi":"Hộp sữa","en":"Milk box"},"8 000"]],"alt":{"vi":"Bảng giá 3 món: Bánh mì 14 000 đồng, Trứng luộc 7 000 đồng, Hộp sữa 8 000 đồng.","en":"Price table: Bread 14 000 VND, Boiled egg 7 000 VND, Milk box 8 000 VND."}}),
        q("s3-bb-money-tt10", "s3-breakfast-budget", 3,
          {"vi":"Huy có 40 000 đồng, ăn xôi 15 000 đồng và chuối 5 000 đồng (giả sử). Nếu Huy đổi xôi thành phở 25 000 đồng, tiền thừa đổi thế nào?","en":"Huy has 40 000 dong and buys sticky rice for 15 000 and a banana for 5 000 (made-up prices). If Huy swaps the rice for pho at 25 000, how does the change left over change?"},
          {"vi":"Từ 20 000 đồng còn 10 000 đồng","en":"From 20 000 to 10 000 dong"},
          [{"vi":"Từ 20 000 đồng lên 30 000 đồng","en":"From 20 000 to 30 000 dong","loi":{"vi":"Phở đắt hơn xôi. Trả nhiều hơn thì tiền thừa nhiều lên hay ít đi?","en":"Pho costs more. If you pay more, is there more or less left?"}},
            {"vi":"Từ 25 000 đồng còn 15 000 đồng","en":"From 25 000 to 15 000 dong","loi":{"vi":"Cách này quên một món. Con đếm lại các món Huy ăn.","en":"This forgets an item. Count what Huy eats."}},
            {"vi":"Vẫn là 20 000 đồng","en":"Still 20 000 dong","loi":{"vi":"Vẫn hai món, nhưng giá có như cũ không?","en":"Still two items, but are the prices the same?"}}],
          {"vi":"Ban đầu hết 15 000 + 5 000 = 20 000 đồng, thừa 20 000 đồng. Đổi sang phở hết 25 000 + 5 000 = 30 000 đồng, nên tiền thừa giảm còn 10 000 đồng.","en":"Before: 20 000 spent, 20 000 change. After: 25 000 + 5 000 = 30 000 spent, so change drops to 10 000 VND."}),
        q("s3-bb-groups-tt9", "s3-breakfast-budget", 0,
          {"vi":"Lan lập bảng xếp 3 món trong bữa sáng vào các nhóm chất chính như hình. Bài làm này đúng hay sai ở đâu?","en":"Lan sorted 3 breakfast foods into their main nutrient groups as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 3, vì nước ngọt không phải là rau quả","en":"Wrong in row 3, because fizzy drink is not fruit or vegetables"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Với từng món, con hỏi: món này làm từ gì?","en":"This reads too fast. For each food, ask: what is it made from?"}},
            {"vi":"Sai dòng 1, vì xôi thuộc nhóm chất đạm","en":"Wrong in row 1, because sticky rice is in the protein group","loi":{"vi":"Xôi nấu từ gạo nếp. Cơm và bánh mì thuộc nhóm nào?","en":"Sticky rice is a kind of rice. Which group are rice and bread in?"}},
            {"vi":"Sai dòng 2, vì trứng thuộc nhóm rau quả","en":"Wrong in row 2, because eggs are in the fruit and vegetable group","loi":{"vi":"Trứng thường được xếp cùng thịt và cá. Đó là nhóm nào?","en":"Eggs usually go with meat and fish. Which group is that?"}}],
          {"vi":"Xôi cung cấp bột đường, trứng cung cấp chất đạm là đúng. Nước ngọt có ga chủ yếu là đường và hương liệu, không phải nhóm rau quả giàu vi-ta-min, chất xơ; dòng 3 sai.","en":"Sticky rice gives carbs and egg gives protein. Fizzy soda is mostly sugar and flavouring, not fruit and veg; row 3 is wrong."},
          {"loai":"bang","cot":[{"vi":"Món ăn","en":"Food"},{"vi":"Nhóm chính","en":"Main group"}],"hang":[[{"vi":"Xôi trắng","en":"Sticky rice"},{"vi":"Bột đường","en":"Carbs"}],[{"vi":"Trứng ốp la","en":"Fried egg"},{"vi":"Chất đạm","en":"Protein"}],[{"vi":"Nước ngọt ga","en":"Fizzy soda"},{"vi":"Rau quả","en":"Fruit & veg"}]],"alt":{"vi":"Bảng 3 dòng: Xôi trắng Bột đường; Trứng ốp la Chất đạm; Nước ngọt ga Rau quả.","en":"3-row table: Sticky rice Carbs; Fried egg Protein; Fizzy soda Fruit and veg."}}),
        q("s3-bb-groups-tt10", "s3-breakfast-budget", 2,
          {"vi":"Bữa sáng của Mai có cháo trắng và một quả quýt. Nếu Mai đổi quả quýt lấy một quả trứng luộc thì bữa sáng thế nào?","en":"Mai’s breakfast is plain rice porridge and a tangerine. What if Mai swaps the tangerine for a boiled egg?"},
          {"vi":"Có thêm chất đạm nhưng thiếu rau quả","en":"It gains protein but has no fruit or vegetables"},
          [{"vi":"Đủ cả bột đường, chất đạm và rau quả","en":"It has carbs, protein, and fruit","loi":{"vi":"Con gạch món đã bỏ đi rồi đếm lại các nhóm còn trong bữa.","en":"Cross out the food that is gone. Then count the groups that are left."}},
            {"vi":"Vẫn thiếu chất đạm như lúc đầu","en":"It still has no protein, just like before","loi":{"vi":"Con nhớ lại trứng được xếp cùng nhóm với những món nào.","en":"Which foods are in the same group as eggs?"}},
            {"vi":"Có thêm chất đạm nhưng thiếu bột đường","en":"It gains protein but has no carbs","loi":{"vi":"Cháo nấu từ gạo. Gạo thuộc nhóm nào?","en":"Porridge is made from rice. Which group is rice in?"}}],
          {"vi":"Cháo cho bột đường, trứng cho chất đạm. Bỏ quả quýt thì bữa sáng không còn rau quả, nên thêm một loại quả nữa.","en":"Porridge gives carbs and the egg gives protein. Without the tangerine there is no fruit, so add some fruit."}),
        q("s3-pf-diet-tt9", "s3-pet-food", 2,
          {"vi":"Tú lập bảng nhóm thức ăn chính của 3 vật nuôi quen thuộc như hình. Con đồng ý với nhận xét nào?","en":"Tu made a table of the main diet groups of 3 familiar pets as shown. Which comment do you agree with?"},
          {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong"},
          [{"vi":"Sai dòng 1, vì thỏ ăn cả cá và thịt","en":"Wrong in row 1, because rabbits eat fish and meat too","loi":{"vi":"Con nhớ lại lúc cho thỏ ăn: người ta đưa cho thỏ những gì?","en":"Think of feeding a rabbit. What do people give it?"}},
            {"vi":"Sai dòng 2, vì mèo ăn cỏ là chính như thỏ","en":"Wrong in row 2, because cats mainly eat grass, like rabbits","loi":{"vi":"Mèo ngửi thấy cá thì làm gì? Thấy đám cỏ thì sao?","en":"What does a cat do when it smells fish? What about grass?"}},
            {"vi":"Sai dòng 3, vì gà chỉ ăn thóc và ngô","en":"Wrong in row 3, because chickens only eat rice grains and corn","loi":{"vi":"Con gà lấy chân bới đất để tìm gì?","en":"What is a chicken looking for when it scratches the ground?"}}],
          {"vi":"Cả 3 dòng đều chính xác: thỏ ăn thực vật, mèo ăn thức ăn nguồn gốc động vật, còn gà ăn cả thực vật lẫn động vật.","en":"All 3 rows are right: rabbits eat plants, cats need animal-based food, and chickens eat both."},
          {"loai":"bang","cot":[{"vi":"Vật nuôi","en":"Pet"},{"vi":"Nhóm thức ăn","en":"Main diet"}],"hang":[[{"vi":"Thỏ","en":"Rabbit"},{"vi":"Thực vật","en":"Plants"}],[{"vi":"Mèo","en":"Cat"},{"vi":"Động vật","en":"Meat & fish"}],[{"vi":"Gà","en":"Chicken"},{"vi":"Cả hai nhóm","en":"Both groups"}]],"alt":{"vi":"Bảng 3 dòng: Thỏ ăn Thực vật; Mèo ăn Động vật; Gà ăn Cả hai nhóm.","en":"3-row table: Rabbit eats Plants; Cat eats Meat and fish; Chicken eats Both groups."}}),
        q("s3-pf-diet-tt10", "s3-pet-food", 0,
          {"vi":"Chú chó đang ăn hạt dành cho chó. Nếu có người cho chó ăn sô-cô-la thì điều gì có thể xảy ra?","en":"A dog eats dog food. What could happen if someone gives it chocolate?"},
          {"vi":"Chó có thể bị ngộ độc và ốm nặng","en":"The dog could be poisoned and very ill"},
          [{"vi":"Chó khoẻ hơn, vì sô-cô-la nhiều sữa","en":"The dog gets stronger, because chocolate has milk","loi":{"vi":"Món người ăn thấy ngon có chắc là hợp với chó không?","en":"Is food that people enjoy always right for dogs?"}},
            {"vi":"Không sao, vì chó ăn được mọi thứ","en":"Nothing, because dogs can eat anything","loi":{"vi":"Chó ăn được cả thịt lẫn rau. Thế có nghĩa là món nào cũng an toàn không?","en":"Dogs eat meat and plants. Does that make every food safe?"}},
            {"vi":"Chó chỉ khát nước hơn một chút","en":"The dog just gets a bit thirsty","loi":{"vi":"Sô-cô-la có một chất cơ thể chó thải ra rất chậm. Chất đó ở lại lâu thì sao?","en":"Dogs get rid of one thing in chocolate very slowly. What if it stays inside for long?"}}],
          {"vi":"Sô-cô-la có chất gây độc cho chó. Lỡ chó ăn phải thì báo người lớn đưa đi thú y ngay.","en":"Chocolate contains something poisonous to dogs. If a dog eats some, tell an adult so they can call the vet at once."}),
        q("s3-pf-grams-tt9", "s3-pet-food", 3,
          {"vi":"Có 1 kg hạt, mỗi ngày mèo ăn 120 g (giả sử). Bình tính 5 ngày: 1) 120 × 5 = 600 g; 2) 1 kg = 100 g; 3) Vậy là thiếu hạt. Con kiểm tra lại, thấy thế nào?","en":"A bag holds 1 kg of food and the cat eats 120 g a day (made-up data). Binh works out 5 days: 1) 120 × 5 = 600 g; 2) 1 kg = 100 g; 3) So there is not enough. Check it again. What do you find?"},
          {"vi":"Sai bước 2, vì 1 kg không phải là 100 g","en":"Wrong at step 2, because 1 kg is not 100 g"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn. Con tự làm bài này ra nháp rồi so với Bình.","en":"This trusts it. Do the problem yourself on paper, then compare with Binh."}},
            {"vi":"Sai bước 1, vì 120 × 5 chỉ bằng 500","en":"Wrong at step 1, because 120 × 5 is only 500","loi":{"vi":"Con tính 100 × 5 và 20 × 5, rồi cộng cả hai.","en":"Work out 100 × 5 and 20 × 5, then add them."}},
            {"vi":"Sai bước 3, vì 100 g nhiều hơn 600 g","en":"Wrong at step 3, because 100 g is more than 600 g","loi":{"vi":"Con so 100 với 600: số nào lớn hơn?","en":"Compare 100 and 600. Which is bigger?"}}],
          {"vi":"5 ngày mèo ăn 120 × 5 = 600 g. Vì 1 kg = 1 000 g chứ không phải 100 g nên sau 5 ngày vẫn còn thừa 1 000 − 600 = 400 g; bước 2 sai.","en":"Five days take 120 × 5 = 600 g. Since 1 kg = 1 000 g, not 100 g, there are still 400 g left; step 2 is wrong."}),
        q("s3-pf-grams-tt10", "s3-pet-food", 1,
          {"vi":"Biểu đồ ghi lượng thức ăn một ngày của Chó và Mèo (giả sử). Nếu mỗi ngày Chó ăn thêm 1 hình thì lượng ăn của cả hai trong 2 ngày đổi thế nào?","en":"The chart shows one day of food for Dog and Cat (made-up data). If Dog eats 1 more picture each day, how does the total for both over 2 days change?"},
          {"vi":"Từ 600 g lên 700 g","en":"From 600 g to 700 g"},
          [{"vi":"Từ 600 g lên 650 g","en":"From 600 g to 650 g","loi":{"vi":"Cách này cộng thêm cho mấy ngày? Đề hỏi mấy ngày?","en":"How many days does this add for? How many does the question ask about?"}},
            {"vi":"Từ 300 g lên 350 g","en":"From 300 g to 350 g","loi":{"vi":"Đó là lượng ăn của mấy ngày? Con đọc lại câu hỏi.","en":"How many days is that for? Read the question again."}},
            {"vi":"Từ 600 g lên 800 g","en":"From 600 g to 800 g","loi":{"vi":"Ai ăn thêm: chỉ Chó, hay cả Chó và Mèo?","en":"Who eats more: just Dog, or both Dog and Cat?"}}],
          {"vi":"Ban đầu 1 ngày hai con ăn (4 + 2) × 50 = 300 g, nên 2 ngày ăn 600 g. Chó thêm 1 hình (50 g/ngày) làm 2 ngày tăng thêm 100 g thành 700 g.","en":"Before: 300 g/day, or 600 g in 2 days. Adding 50 g/day for Dog adds 100 g over 2 days, reaching 700 g."},
          {"loai":"tranh","moiHinh":50,"vat":{"vi":"g","en":"g"},"hang":[{"nhan":{"vi":"Chó","en":"Dog"},"soHinh":4},{"nhan":{"vi":"Mèo","en":"Cat"},"soHinh":2}],"alt":{"vi":"Biểu đồ tranh mỗi hình 50 g: Chó 4 hình, Mèo 2 hình.","en":"Pictograph, 50 g per icon: Dog 4 icons, Cat 2 icons."}})
      ]
    },
    {
      id: "tnxh3-tl-phong-chay-ve-sinh", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: phòng cháy, vệ sinh, che khi hắt hơi","en":"Science 3 · Spot the slip, try a change: fire safety, hygiene and sneezes"}, goal: GOAL,
      levels: [
        lv("s3-fs-hazard", "Nguy cơ cháy trong nhà", "Fire hazards at home"),
        lv("s3-fs-escape", "Thoát nạn khi có khói", "Escaping smoke"),
        lv("s3-hh-mosquito", "Nước đọng và muỗi", "Standing water and mosquitoes"),
        lv("s3-hh-clean", "Phân loại rác, rửa tay", "Sorting rubbish, washing hands"),
        lv("s3-sc-cover", "Che khi hắt hơi", "Covering a sneeze"),
        lv("s3-sc-spread", "Giọt bắn và thông gió", "Droplets and fresh air")
      ],
      questions: [
        q("s3-fs-hazard-tt9", "s3-fire-safety", 1,
          {"vi":"Đức ghi 3 việc để phòng cháy trong phòng ngủ như hình. Con đồng ý với nhận xét nào?","en":"Duc wrote 3 ways to prevent a fire in the bedroom, as shown. Which comment do you agree with?"},
          {"vi":"Sai bước 2, vì khăn giấy rất dễ bắt lửa","en":"Wrong at step 2, because tissues catch fire very easily"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Với từng việc, con hỏi: vật nào nóng, vật nào dễ cháy?","en":"This reads too fast. For each one, ask: what gets hot, and what burns easily?"}},
            {"vi":"Sai bước 1, vì rèm chạm vào đèn cũng không sao","en":"Wrong at step 1, because it is fine for curtains to touch a lamp","loi":{"vi":"Bóng đèn bật lâu thì nóng. Vải ở sát đó lâu sẽ ra sao?","en":"A lamp gets hot when it is on for long. What happens to cloth right next to it?"}},
            {"vi":"Sai bước 3, vì con nên tự quấn lại dây hở","en":"Wrong at step 3, because you should tape up the bare wire yourself","loi":{"vi":"Trong dây hở có điện. Trẻ em chạm vào thì sao?","en":"There is electricity in the wire. What if a child touches it?"}}],
          {"vi":"Để rèm xa đèn và báo người lớn khi dây hở đều an toàn. Phủ khăn giấy lên ổ cắm điện đang dùng ở bước 2 rất dễ gây cháy khi ổ cắm toả nhiệt.","en":"Keeping curtains away and reporting frayed cords are safe. Covering a live socket with tissues in step 2 creates a serious fire risk."},
          {"loai":"day","o":[{"vi":"Để rèm cửa xa đèn bàn","en":"Keep curtains away from the lamp"},{"vi":"Phủ khăn giấy lên ổ điện","en":"Cover the socket with tissue"},{"vi":"Thấy dây hở thì báo người lớn","en":"Tell an adult about bare wires"}],"alt":{"vi":"Dãy 3 ô: Để rèm cửa xa đèn bàn, Phủ khăn giấy lên ổ điện, Thấy dây hở thì báo người lớn.","en":"3-step strip: Keep curtains away from the lamp, Cover the socket with tissue, Tell an adult about bare wires."}}),
        q("s3-fs-hazard-tt10", "s3-fire-safety", 3,
          {"vi":"Một ổ điện đang cắm một chiếc quạt. Nếu cắm thêm ấm đun nước, bàn là và lò sưởi vào cùng ổ ấy thì điều gì dễ xảy ra?","en":"One socket powers a fan. What could happen if a kettle, an iron and a heater are plugged into the same socket too?"},
          {"vi":"Ổ điện nóng lên, dễ gây cháy","en":"The socket gets hot and could start a fire"},
          [{"vi":"Tốn ít điện hơn, vì dùng chung ổ","en":"It uses less electricity, because they share","loi":{"vi":"Mỗi đồ vẫn chạy như thường. Dùng chung ổ có làm chúng cần ít điện đi không?","en":"Each one still runs as usual. Does sharing a socket make them need less?"}},
            {"vi":"Không sao, miễn là phích cắm vừa lỗ","en":"Nothing, as long as the plugs fit","loi":{"vi":"Cắm vừa lỗ nghĩa là dòng điện qua ổ ít đi hay nhiều lên?","en":"If all the plugs fit, does more or less electricity go through the socket?"}},
            {"vi":"Quạt chạy nhanh hơn, vì có nhiều điện","en":"The fan runs faster, with more electricity","loi":{"vi":"Các đồ mới cũng cần điện. Ổ điện phải chịu nhiều hơn hay ít hơn?","en":"The new things need electricity too. Does the socket carry more or less?"}}],
          {"vi":"Ấm đun, bàn là, lò sưởi đều cần nhiều điện. Dồn vào một ổ thì ổ quá tải, nóng lên và có thể gây cháy.","en":"Kettles, irons and heaters need a lot of electricity. All in one socket, they overload it. It gets hot and may start a fire."}),
        q("s3-fs-escape-tt9", "s3-fire-safety", 0,
          {"vi":"Nghe chuông báo cháy và thấy khói trong nhà, Sơn ghi 3 bước như hình. Con kiểm tra lại, thấy thế nào?","en":"Hearing the fire alarm and seeing smoke at home, Son wrote 3 steps, as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 2, vì trốn trong tủ rất dễ bị ngạt khói","en":"Wrong at step 2, because smoke can choke you inside a wardrobe"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Với từng bước, con hỏi: làm thế có giúp ra ngoài an toàn không?","en":"This reads too fast. For each step, ask: does this help you get out safely?"}},
            {"vi":"Sai bước 1, vì có cháy thì nên giữ im lặng","en":"Wrong at step 1, because you should keep quiet in a fire","loi":{"vi":"Người đang ngủ ở phòng bên có biết để chạy ra không?","en":"Would someone asleep in the next room know to get out?"}},
            {"vi":"Sai bước 3, vì nên đứng thẳng mà chạy qua khói","en":"Wrong at step 3, because you should run upright through smoke","loi":{"vi":"Khói nóng bay lên cao hay nằm sát sàn? Chỗ nào dễ thở hơn?","en":"Does hot smoke rise or stay near the floor? Where is it easier to breathe?"}}],
          {"vi":"Khi có cháy, tuyệt đối không trốn trong tủ hay gầm giường vì dễ bị ngạt khói và cứu hoả khó tìm thấy. Phải báo người lớn, cúi thấp và thoát ra ngoài ngay.","en":"Never hide in a wardrobe or under a bed during a fire; smoke suffocates quickly and rescuers cannot find you. Alert adults, stay low, and get outside."},
          {"loai":"day","o":[{"vi":"Hô to cho người lớn biết","en":"Shout to let adults know"},{"vi":"Chui vào tủ, đóng kín cửa","en":"Get in a wardrobe and shut it"},{"vi":"Cúi thấp người, thoát ra ngoài","en":"Stay low and get outside"}],"alt":{"vi":"Dãy 3 ô: Hô to cho người lớn biết, Chui vào tủ, đóng kín cửa, Cúi thấp người, thoát ra ngoài.","en":"3-step strip: Shout to let adults know, Get in a wardrobe and shut it, Stay low and get outside."}}),
        q("s3-fs-escape-tt10", "s3-fire-safety", 2,
          {"vi":"Có cháy, cả nhà đã ra tới sân. Nếu lúc đó con chợt nhớ cặp sách còn trong phòng thì con làm gì?","en":"There is a fire and the whole family is out in the yard. What if you remember your schoolbag is still inside?"},
          {"vi":"Ở yên ngoài sân, không quay lại","en":"Stay out in the yard and do not go back"},
          [{"vi":"Chạy vào thật nhanh rồi ra ngay","en":"Run in very quickly and come straight out","loi":{"vi":"Khói độc chỉ cần hít vài hơi là nguy hiểm. Cặp sách có mua lại được không?","en":"A few breaths of smoke are dangerous. Can a bag be replaced?"}},
            {"vi":"Nhờ người lớn vào lấy hộ","en":"Ask an adult to go in and get it","loi":{"vi":"Người lớn vào chỗ có khói thì có an toàn hơn con không?","en":"Is smoke any safer for an adult than for you?"}},
            {"vi":"Đứng sát cửa, chờ bớt khói thì vào","en":"Wait at the door until the smoke clears","loi":{"vi":"Đứng sát cửa thì con đang ở gần hay xa khói?","en":"At the door, are you near the smoke or far from it?"}}],
          {"vi":"Đã ra ngoài thì không ai quay vào lấy đồ. Lửa và khói lan rất nhanh, còn cặp sách có thể mua lại.","en":"Once you are out, nobody goes back for things. Fire and smoke spread very fast, and a bag can be replaced."}),
        q("s3-hh-mosquito-tt9", "s3-home-hygiene", 2,
          {"vi":"Sau cơn mưa, Uyên ghi 3 việc ở góc sân để muỗi vằn không có chỗ đẻ trứng như hình. Nhận xét nào đúng?","en":"After the rain, Uyen wrote 3 jobs in the yard so that mosquitoes have nowhere to lay eggs, as shown. Which comment is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì nước mưa sạch nên muỗi không đẻ","en":"Wrong at step 1, because rainwater is clean, so mosquitoes avoid it","loi":{"vi":"Lọ hoa nước trong để lâu ngày, con có thấy con gì bơi bên trong không?","en":"Look at clear water left in a vase for days. Is anything swimming in it?"}},
            {"vi":"Sai bước 2, vì đổ nước là đủ, không cần cọ","en":"Wrong at step 2, because tipping the water out is enough","loi":{"vi":"Trứng muỗi nổi giữa nước hay bám ở thành đĩa?","en":"Do mosquito eggs float in the middle or stick to the sides?"}},
            {"vi":"Sai bước 3, vì để ngửa chậu cũng không sao","en":"Wrong at step 3, because leaving the pots facing up is fine","loi":{"vi":"Đêm nay lại mưa. Sáng mai trong chậu để ngửa có gì?","en":"It rains again tonight. What will be in an open pot tomorrow?"}}],
          {"vi":"Cả ba bước của Uyên đều đúng: đổ hết nước đọng, cọ rửa sạch trứng bám ở thành đĩa và úp ngược chậu không dùng để cắt đứt nơi muỗi vằn sinh sôi.","en":"All three of Uyen's steps are right: emptying standing water, scrubbing off clinging eggs, and turning unused pots upside down stop mosquitoes breeding."},
          {"loai":"day","o":[{"vi":"Đổ nước đọng trong đĩa chậu cây","en":"Tip water from pot saucers"},{"vi":"Cọ rửa thành đĩa cho sạch trứng","en":"Scrub saucer edges clean"},{"vi":"Úp ngược chậu nhựa không dùng","en":"Turn unused plastic pots upside down"}],"alt":{"vi":"Dãy 3 ô: Đổ nước đọng trong đĩa chậu cây, Cọ rửa thành đĩa cho sạch trứng, Úp ngược chậu nhựa không dùng.","en":"3-step strip: Tip water from pot saucers, Scrub saucer edges clean, Turn unused plastic pots upside down."}}),
        q("s3-hh-mosquito-tt10", "s3-home-hygiene", 0,
          {"vi":"Nhà con chỉ châm thêm nước vào bình hoa. Nếu đổi thành mỗi tuần đổ hết nước, cọ bình rồi thay nước mới thì sao?","en":"Your family only tops up the flower vase. What if you empty it, scrub it and refill it every week?"},
          {"vi":"Trứng và lăng quăng khó kịp thành muỗi","en":"Eggs and larvae have little time to become mosquitoes"},
          [{"vi":"Không đổi, vì muỗi vằn chỉ đẻ ngoài vườn","en":"Nothing changes, because they only lay eggs outdoors","loi":{"vi":"Muỗi vằn sống rất gần người. Trong nhà có chỗ nào đọng nước?","en":"These mosquitoes live close to people. Where is there still water indoors?"}},
            {"vi":"Muỗi đẻ nhiều hơn, vì nước mới trong","en":"More eggs, because the new water is clear","loi":{"vi":"Trứng cần nhiều ngày mới thành muỗi. Cứ một tuần lại đổ đi thì sao?","en":"Eggs take days to become mosquitoes. What if they are tipped out each week?"}},
            {"vi":"Chỉ bớt mùi hôi, lăng quăng vẫn lớn","en":"Less smell, but the larvae still grow","loi":{"vi":"Lăng quăng sống ở đâu? Đổ nước đi thì chúng đi đâu?","en":"Where do larvae live? Where do they go when you tip the water out?"}}],
          {"vi":"Chỉ châm thêm nước sẽ giữ nguyên trứng và lăng quăng ở lại bình. Đổ hết nước cũ, cọ rửa thành bình và thay nước hằng tuần giúp ngăn muỗi vằn sinh sôi.","en":"Merely topping up leaves eggs and larvae inside. Emptying, scrubbing, and refilling weekly stops dengue mosquitoes from developing."}),
        q("s3-hh-clean-tt9", "s3-home-hygiene", 3,
          {"vi":"Sau bữa tối, Vũ ghi 3 việc phân loại rác như hình. Bài làm này đúng hay sai ở đâu?","en":"After dinner, Vu wrote 3 steps for sorting the rubbish, as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 3, vì giấy dính dầu không tái chế được","en":"Wrong at step 3, because oily tissue cannot be recycled"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Với từng món, con hỏi: có mục đi được không, sạch hay bẩn?","en":"This reads too fast. For each thing, ask: does it rot, and is it clean or dirty?"}},
            {"vi":"Sai bước 1, vì vỏ cam phải bỏ vào thùng tái chế","en":"Wrong at step 1, because orange peel should be recycled","loi":{"vi":"Vỏ cam để lâu sẽ thế nào? Rác như thế thuộc nhóm nào?","en":"What happens to orange peel over time? Which group is that?"}},
            {"vi":"Sai bước 2, vì chai nhựa sạch không tái chế được","en":"Wrong at step 2, because clean plastic bottles cannot be recycled","loi":{"vi":"Người ta có thể làm chai cũ thành đồ mới không?","en":"Can old bottles be made into new things?"}}],
          {"vi":"Vỏ cam là rác hữu cơ và chai nhựa sạch là rác tái chế đều đúng. Tuy làm từ giấy nhưng khăn giấy dính dầu mỡ không tái chế được, cần bỏ vào thùng rác khác.","en":"Orange peel is organic and clean plastic bottles are recyclable. Greasy tissues cannot be recycled and must go in general waste."},
          {"loai":"day","o":[{"vi":"Vỏ cam: thùng hữu cơ","en":"Orange peel: food waste bin"},{"vi":"Chai nhựa sạch: thùng tái chế","en":"Clean bottle: recycling bin"},{"vi":"Giấy dính dầu: thùng tái chế","en":"Oily tissue: recycling bin"}],"alt":{"vi":"Dãy 3 ô: Vỏ cam: thùng hữu cơ, Chai nhựa sạch: thùng tái chế, Giấy dính dầu: thùng tái chế.","en":"3-step strip: Orange peel: food waste bin, Clean bottle: recycling bin, Oily tissue: recycling bin."}}),
        q("s3-hh-clean-tt10", "s3-home-hygiene", 1,
          {"vi":"Thùng rác bếp có nắp và được đổ mỗi ngày. Nếu vẫn đậy nắp nhưng cả tuần mới đổ một lần thì sao?","en":"The kitchen bin has a lid and is emptied every day. What if it still has the lid but is emptied once a week?"},
          {"vi":"Thức ăn thừa thối, dễ gọi ruồi và gián","en":"Food rots and attracts flies and cockroaches"},
          [{"vi":"Không đổi, vì nắp đã đậy kín","en":"Nothing changes, because the lid is shut","loi":{"vi":"Mỗi lần mở nắp ra bỏ rác thì mùi bên trong đi đâu?","en":"Where does the smell go each time you open the lid?"}},
            {"vi":"Rác khô dần nên bớt mùi","en":"The rubbish dries out and smells less","loi":{"vi":"Con để miếng cá thừa trong hộp kín vài ngày. Mở ra sẽ thế nào?","en":"Leave some fish in a closed box for days. What is it like when you open it?"}},
            {"vi":"Thùng chỉ đầy hơn, không có gì hại","en":"The bin is just fuller, with no harm","loi":{"vi":"Trong rác có thức ăn thừa. Mầm bệnh nhiều lên hay ít đi sau một tuần?","en":"There are food scraps in the bin. Are there more germs or fewer after a week?"}}],
          {"vi":"Nắp giúp ngăn mùi và ruồi, nhưng thức ăn thừa bên trong vẫn thối. Nên đậy nắp và đổ rác mỗi ngày.","en":"A lid helps to keep smells in and flies out, but the food inside still rots. Use a lid and empty the bin every day."}),
        q("s3-sc-cover-tt9", "s3-sneeze-cover", 1,
          {"vi":"Hân ghi 3 bước khi hắt hơi ở lớp như hình. Nhận xét nào đúng?","en":"Han wrote 3 steps for sneezing in class, as shown. Which comment is right?"},
          {"vi":"Sai bước 3, vì phải rửa tay bằng xà phòng","en":"Wrong at step 3, because you should wash your hands with soap"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Với từng bước, con hỏi: mầm bệnh đi đâu, còn ở tay không?","en":"This reads too fast. For each step, ask: where do the germs go? Are they still on your hands?"}},
            {"vi":"Sai bước 1, vì chỉ cần che miệng, không che mũi","en":"Wrong at step 1, because you only need to cover your mouth","loi":{"vi":"Khi hắt hơi, giọt bắn ra từ những chỗ nào trên mặt?","en":"When you sneeze, where on your face do the droplets come out?"}},
            {"vi":"Sai bước 2, vì nên cất khăn giấy để dùng lại","en":"Wrong at step 2, because you should keep the tissue to use again","loi":{"vi":"Khăn giấy vừa dùng có gì dính trên đó? Cất vào túi thì sao?","en":"What is on the used tissue? What if it goes in your pocket?"}}],
          {"vi":"Che mũi miệng bằng khăn giấy rồi bỏ vào thùng có nắp đều đúng. Tuy nhiên tráng nước lạnh 5 giây không sạch hết mầm bệnh; cần chà tay với xà phòng khoảng 20 giây.","en":"Covering with a tissue and binning it are right. However, a 5-second water rinse leaves germs behind; wash with soap for about 20 seconds."},
          {"loai":"day","o":[{"vi":"Dùng khăn giấy che mũi, miệng","en":"Cover nose and mouth with a tissue"},{"vi":"Bỏ khăn giấy vào thùng có nắp","en":"Put the tissue in a lidded bin"},{"vi":"Tráng tay bằng nước 5 giây","en":"Rinse hands in water for 5 seconds"}],"alt":{"vi":"Dãy 3 ô: Dùng khăn giấy che mũi, miệng, Bỏ khăn giấy vào thùng có nắp, Tráng tay bằng nước 5 giây.","en":"3-step strip: Cover nose and mouth with a tissue, Put the tissue in a lidded bin, Rinse hands in water for 5 seconds."}}),
        q("s3-sc-cover-tt10", "s3-sneeze-cover", 3,
          {"vi":"Hoa hắt hơi vào khăn giấy rồi bỏ khăn vào thùng có nắp. Nếu Hoa để khăn giấy ấy trên bàn thì sao?","en":"Hoa sneezes into a tissue and puts it in a lidded bin. What if Hoa leaves the tissue on the table?"},
          {"vi":"Bạn chạm vào khăn dễ bị lây","en":"Someone who touches it could catch the germs"},
          [{"vi":"Không sao, vì Hoa đã che kín rồi","en":"Nothing, because Hoa covered the sneeze","loi":{"vi":"Khăn giấy che giọt bắn. Vậy giờ mầm bệnh đang ở đâu?","en":"The tissue caught the droplets. So where are the germs now?"}},
            {"vi":"Không sao, vì khăn khô là hết mầm bệnh","en":"Nothing, because a dry tissue has no germs","loi":{"vi":"Khăn vừa dùng xong còn ẩm. Có bạn cầm lên ngay thì sao?","en":"The tissue is still damp. What if a friend picks it up right away?"}},
            {"vi":"Chỉ bàn bị bẩn, không lây cho ai","en":"The table gets dirty, but nobody catches anything","loi":{"vi":"Các bạn đặt tay ở đâu khi ngồi học? Rồi tay chạm lên đâu?","en":"Where do pupils put their hands? What do those hands touch next?"}}],
          {"vi":"Mầm bệnh nằm trên khăn giấy. Ai chạm vào khăn hay chỗ bàn đó rồi đưa tay lên mũi, miệng thì dễ bị lây.","en":"The germs are on the tissue. Anyone who touches it, or the table, and then their nose or mouth could catch them."}),
        q("s3-sc-spread-tt9", "s3-sneeze-cover", 0,
          {"vi":"Trời lạnh, trong lớp có bạn ho nhẹ. Kiên ghi 3 việc để lớp bớt lây bệnh như hình. Bài làm này đúng hay sai ở đâu?","en":"It is cold and a classmate has a mild cough. Kien wrote 3 ways to stop germs spreading, as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 3, vì trời lạnh vẫn cần mở cửa một lúc","en":"Wrong at step 3, because you still need to open windows for a while"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Với từng việc, con hỏi: giọt bắn trong lớp nhiều lên hay ít đi?","en":"This reads too fast. For each one, ask: are there more or fewer droplets in the room?"}},
            {"vi":"Sai bước 1, vì ho nhẹ thì không cần che","en":"Wrong at step 1, because a mild cough does not need covering","loi":{"vi":"Con thử ho nhẹ trước gương. Trên gương có gì không?","en":"Cough gently at a mirror. Is there anything on it?"}},
            {"vi":"Sai bước 2, vì ngồi sát bạn đang ho cũng không sao","en":"Wrong at step 2, because sitting right next to them is fine","loi":{"vi":"Đứng gần và đứng xa, chỗ nào dễ bị giọt bắn rơi trúng hơn?","en":"Where are droplets more likely to land on you: near or far?"}}],
          {"vi":"Che khi ho và ngồi cách ra đều giúp bớt lây. Đóng kín cửa cả buổi thì giọt rất nhỏ ở mãi trong phòng, nên mở cửa một lúc.","en":"Covering coughs and sitting apart both help. With the windows shut, tiny droplets stay in the room, so open them for a while."},
          {"loai":"day","o":[{"vi":"Nhắc bạn che khuỷu tay khi ho","en":"Remind them to cough into their elbow"},{"vi":"Không ngồi sát bạn đang ho","en":"Do not sit right next to them"},{"vi":"Đóng kín cửa sổ cả buổi","en":"Keep the windows shut all session"}],"alt":{"vi":"Dãy 3 ô: Nhắc bạn che khuỷu tay khi ho, Không ngồi sát bạn đang ho, Đóng kín cửa sổ cả buổi.","en":"3-step strip: Remind them to cough into their elbow, Do not sit right next to them, Keep the windows shut all session."}}),
        q("s3-sc-spread-tt10", "s3-sneeze-cover", 2,
          {"vi":"Giọt lớn khi ho thường rơi trong khoảng 2 m. Con đang ngồi cách bạn ho 1 m. Nếu chuyển ra xa 3 m thì điều gì đổi?","en":"Large droplets from a cough usually land within about 2 m. You sit 1 m from a coughing friend. What if you move 3 m away?"},
          {"vi":"Ít bị giọt lớn rơi trúng hơn","en":"Large droplets are less likely to land on you"},
          [{"vi":"Không đổi, vì giọt lớn bay khắp phòng","en":"Nothing changes, because large droplets fly everywhere","loi":{"vi":"Con đọc lại đề: giọt lớn thường rơi cách người ho bao xa?","en":"Read the question again. How far do large droplets usually go?"}},
            {"vi":"Chắc chắn không bị lây nữa","en":"You are certain not to catch it","loi":{"vi":"Còn giọt rất nhỏ lơ lửng thì sao? Còn bàn, tay nắm cửa thì sao?","en":"What about tiny droplets in the air? What about tables and door handles?"}},
            {"vi":"Dễ bị giọt lớn rơi trúng hơn","en":"Large droplets are more likely to land on you","loi":{"vi":"Con vẽ bạn ho, rồi vẽ chỗ cách 1 m và chỗ cách 3 m. Giọt rơi tới đâu?","en":"Draw the friend, then mark 1 m and 3 m. Where do the droplets land?"}}],
          {"vi":"3 m xa hơn 2 m nên giọt lớn ít rơi trúng con hơn. Vẫn cần mở cửa và rửa tay, vì còn giọt nhỏ và đồ dùng chung.","en":"3 m is more than 2 m, so large droplets reach you less. Still open windows and wash hands, because of tiny droplets and shared things."})
      ]
    },
    {
      id: "tnxh3-tl-nuoc-may-mat", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: nước máy và chăm sóc mắt","en":"Science 3 · Spot the slip, try a change: tap water and eye care"}, goal: GOAL,
      levels: [
        lv("s3-tw-convert", "Lít và mi-li-lít", "Litres and millilitres"),
        lv("s3-tw-save", "Tiết kiệm nước", "Saving water"),
        lv("s3-ec-habit", "Khoảng cách và ánh sáng khi đọc", "Reading distance and light"),
        lv("s3-ec-plan", "Giờ nghỉ mắt, giờ chơi ngoài trời", "Eye breaks and outdoor time")
      ],
      questions: [
        q("s3-tw-convert-tt9", "s3-tap-water", 2,
          {"vi":"Bình có 2 lít nước, rót thêm 500 ml rồi múc ra 300 ml. Bảo tính: 1) 2 lít = 200 ml; 2) 200 + 500 = 700 ml; 3) 700 − 300 = 400 ml. Con đồng ý với nhận xét nào?","en":"A jug holds 2 litres. 500 ml is poured in and 300 ml is taken out. Bao wrote: 1) 2 litres = 200 ml; 2) 200 + 500 = 700 ml; 3) 700 − 300 = 400 ml. Which comment do you agree with?"},
          {"vi":"Sai bước 1, vì 2 lít không phải là 200 ml","en":"Wrong at step 1, because 2 litres is not 200 ml"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn. Con đoán trước xem trong bình còn khoảng mấy lít rồi so với kết quả.","en":"This trusts it. First guess about how many litres are left, then compare."}},
            {"vi":"Sai bước 2, vì rót thêm thì phải làm phép trừ","en":"Wrong at step 2, because pouring in means you subtract","loi":{"vi":"Rót thêm vào thì nước nhiều lên hay ít đi?","en":"When you pour more in, is there more water or less?"}},
            {"vi":"Sai bước 3, vì múc ra thì phải làm phép cộng","en":"Wrong at step 3, because taking out means you add","loi":{"vi":"Múc ra thì nước nhiều lên hay ít đi?","en":"When you take some out, is there more water or less?"}}],
          {"vi":"Vì 1 lít = 1 000 ml nên 2 lít = 2 000 ml, không phải 200 ml. Tính đúng phải là 2 000 + 500 − 300 = 2 200 ml.","en":"Since 1 litre = 1 000 ml, 2 litres = 2 000 ml, not 200 ml. The right total is 2 000 + 500 − 300 = 2 200 ml."}),
        q("s3-tw-convert-tt10", "s3-tap-water", 0,
          {"vi":"Biểu đồ ghi ba đồ đựng nước (ml). Con cần múc đủ 1 lít. Nếu đổi từ Cốc nhỏ sang Ca vừa thì số lần múc đổi thế nào?","en":"The chart shows how much three containers hold (ml). You need to scoop 1 litre. If you change from the Small cup to the Medium jug, how does the number of scoops change?"},
          {"vi":"Từ 4 lần còn 2 lần","en":"From 4 scoops to 2"},
          [{"vi":"Từ 2 lần lên 4 lần","en":"From 2 scoops to 4","loi":{"vi":"Mỗi lần múc được nhiều hơn thì cần nhiều lần hay ít lần hơn?","en":"If each scoop holds more, do you need more scoops or fewer?"}},
            {"vi":"Từ 5 lần còn 2 lần","en":"From 5 scoops to 2","loi":{"vi":"Con cộng số ml của Cốc nhỏ nhiều lần, tới khi đủ 1 lít.","en":"Keep adding the Small cup’s ml until you reach 1 litre."}},
            {"vi":"Vẫn là 4 lần","en":"Still 4 scoops","loi":{"vi":"Lượng nước như cũ, nhưng đồ múc có như cũ không?","en":"The water is the same, but is the scoop the same?"}}],
          {"vi":"1 lít = 1 000 ml. Dùng cốc nhỏ 250 ml cần 1 000 : 250 = 4 lần; đổi sang ca vừa 500 ml chỉ cần 1 000 : 500 = 2 lần.","en":"1 litre = 1 000 ml. A 250 ml cup needs 4 scoops, while a 500 ml jug needs only 2 scoops."},
          {"loai":"cot","donVi":{"vi":"ml","en":"ml"},"vach":250,"cot":[{"nhan":{"vi":"Cốc nhỏ","en":"Small cup"},"so":250},{"nhan":{"vi":"Ca vừa","en":"Medium jug"},"so":500},{"nhan":{"vi":"Bình lớn","en":"Large jug"},"so":1000}],"alt":{"vi":"Biểu đồ cột sức chứa (ml): Cốc nhỏ 250, Ca vừa 500, Bình lớn 1 000.","en":"Bar chart of capacity (ml): Small cup 250, Medium jug 500, Large jug 1 000."}}),
        q("s3-tw-save-tt9", "s3-tap-water", 3,
          {"vi":"Trâm ghi 3 việc tiết kiệm nước khi phụ làm bếp như hình. Con kiểm tra lại, thấy thế nào?","en":"Tram wrote 3 ways to save water when helping in the kitchen, as shown. Check it again. What do you find?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì rửa dưới vòi chảy tốn ít nước hơn","en":"Wrong at step 1, because a running tap uses less water","loi":{"vi":"Con để chậu dưới vòi đang chảy. Bao lâu thì chậu đầy?","en":"Put a basin under a running tap. How soon is it full?"}},
            {"vi":"Sai bước 2, vì tắt vòi thì rửa bát không sạch","en":"Wrong at step 2, because the bowls will not get clean","loi":{"vi":"Lúc đang xoa xà phòng, nước chảy xuống có rửa được gì không?","en":"While you are rubbing on soap, does the running water wash anything?"}},
            {"vi":"Sai bước 3, vì nước rửa rau không dùng lại được","en":"Wrong at step 3, because rinse water cannot be used again","loi":{"vi":"Nước rửa rau có đất và lá vụn. Cây trong chậu có dùng được không?","en":"Rinse water has soil and bits of leaf in it. Could a pot plant use it?"}}],
          {"vi":"Cả ba việc của Trâm đều hợp lí: rửa rau bằng chậu, tắt vòi lúc xoa xà phòng và tận dụng nước rửa rau sạch xà phòng để tưới cây đều giúp tiết kiệm nước máy.","en":"All three habits are right: using a basin, turning off the tap while soaping, and reusing soap-free veg water for plants all save tap water."},
          {"loai":"day","o":[{"vi":"Rửa rau bằng chậu, không mở vòi","en":"Wash veg in a basin, not tap"},{"vi":"Tắt vòi lúc xoa xà phòng bát","en":"Turn tap off while soaping bowls"},{"vi":"Dùng nước rửa rau tưới chậu cây","en":"Use veg rinse water on plants"}],"alt":{"vi":"Dãy 3 ô: Rửa rau bằng chậu không mở vòi, Tắt vòi lúc xoa xà phòng bát, Dùng nước rửa rau tưới chậu cây.","en":"3-step strip: Wash veg in a basin, not tap; Turn tap off while soaping bowls; Use veg rinse water on plants."}}),
        q("s3-tw-save-tt10", "s3-tap-water", 1,
          {"vi":"Vòi chảy 5 lít mỗi phút (giả sử). An đánh răng 2 phút mà vẫn để vòi chảy. Nếu An khoá vòi trong 2 phút ấy thì bớt phí bao nhiêu?","en":"A tap runs at 5 litres a minute (made-up data). An brushes for 2 minutes with the tap on. How much is saved if An turns it off for those 2 minutes?"},
          {"vi":"10 lít","en":"10 litres"},
          [{"vi":"7 lít","en":"7 litres","loi":{"vi":"Cách này cộng lít với phút. Phút thứ nhất chảy mấy lít, phút thứ hai mấy lít?","en":"This adds litres and minutes. How much runs in the first minute, and in the second?"}},
            {"vi":"3 lít","en":"3 litres","loi":{"vi":"Cách này lấy lít trừ phút. Chỉ một phút đã chảy mấy lít rồi?","en":"This takes minutes from litres. How much runs in just one minute?"}},
            {"vi":"5 lít","en":"5 litres","loi":{"vi":"Đó là nước chảy trong mấy phút?","en":"How many minutes is that for?"}}],
          {"vi":"Mỗi phút chảy 5 lít nên 2 phút chảy 5 × 2 = 10 lít. Khoá vòi thì bớt phí 10 lít.","en":"5 litres run each minute, so 2 minutes is 5 × 2 = 10 litres. Turning the tap off saves 10 litres."}),
        q("s3-ec-habit-tt9", "s3-eye-care", 1,
          {"vi":"Phong viết tay phải, ghi 3 việc giữ mắt khi học buổi tối như hình. Nhận xét nào đúng?","en":"Phong writes with the right hand and wrote 3 ways to look after eyes in the evening, as shown. Which comment is right?"},
          {"vi":"Sai bước 3, vì xem màn hình vẫn cần bật đèn","en":"Wrong at step 3, because the room light should stay on for screens"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Con thử nghĩ mình làm từng việc: chỗ nào quá tối, chỗ nào chói?","en":"This reads too fast. Imagine doing each one. Where is it too dark, and where is there glare?"}},
            {"vi":"Sai bước 1, vì đèn bàn phải để ở bên phải","en":"Wrong at step 1, because the desk lamp should be on the right","loi":{"vi":"Con giơ tay phải lên viết, đèn cũng ở bên phải. Bóng tay rơi vào đâu?","en":"Write with your right hand, with the lamp on the right too. Where does the shadow fall?"}},
            {"vi":"Sai bước 2, vì nên cúi sát bàn để nhìn rõ","en":"Wrong at step 2, because you should bend close to see well","loi":{"vi":"Cúi sát bàn thì mắt cách vở bao nhiêu? Con nhớ mốc đã học.","en":"How far are your eyes from the page then? Remember the number from the lesson."}}],
          {"vi":"Đặt đèn bên trái cho người viết tay phải và ngồi thẳng lưng đều đúng. Tắt hết đèn phòng khi xem màn hình ở bước 3 làm độ chói chênh lệch lớn, rất dễ mỏi mắt.","en":"Left-side lamp placement for right-handers and straight posture are right. Turning off room lights makes the bright screen strain the eyes."},
          {"loai":"day","o":[{"vi":"Đặt đèn bàn ở phía bên trái","en":"Place desk lamp on the left"},{"vi":"Ngồi thẳng, hai chân chạm sàn","en":"Sit straight, feet flat on floor"},{"vi":"Tắt đèn phòng khi xem màn hình","en":"Turn room lights off for screens"}],"alt":{"vi":"Dãy 3 ô: Đặt đèn bàn ở phía bên trái, Ngồi thẳng lưng hai chân chạm sàn, Tắt đèn phòng khi xem màn hình.","en":"3-step strip: Place desk lamp on the left, Sit straight feet flat on floor, Turn room lights off for screens."}}),
        q("s3-ec-habit-tt10", "s3-eye-care", 3,
          {"vi":"Bàn học để đèn bên trái, Nam viết tay phải nên vở sáng đều. Nếu Linh, bạn viết tay trái, ngồi vào mà không dời đèn thì sao?","en":"The desk lamp is on the left. Nam writes with the right hand, so the page is well lit. What if Linh, who writes with the left hand, sits there and does not move the lamp?"},
          {"vi":"Bóng tay của Linh che mất chữ","en":"The shadow of Linh’s hand covers the writing"},
          [{"vi":"Vở vẫn sáng đều, vì đèn không đổi","en":"The page is still well lit, because the lamp is the same","loi":{"vi":"Đèn không đổi, nhưng bàn tay cầm bút giờ ở phía nào?","en":"The lamp is the same. But which side is the writing hand on now?"}},
            {"vi":"Vở sáng hơn, vì đèn gần tay viết","en":"The page is brighter, because the lamp is nearer the hand","loi":{"vi":"Con đưa tay chắn ngay trước đèn. Phía sau tay sáng hay tối?","en":"Hold your hand in front of a lamp. Is it bright or dark behind it?"}},
            {"vi":"Vở tối hẳn, vì đèn ở quá xa","en":"The page is dark, because the lamp is too far away","loi":{"vi":"Đèn vẫn trên bàn ấy. Cái gì đang chắn giữa đèn và trang vở?","en":"The lamp is still on the desk. What is now between it and the page?"}}],
          {"vi":"Đèn nên ở phía bên kia tay viết. Linh viết tay trái mà đèn cũng bên trái thì bóng tay rơi lên chữ, nên dời đèn sang phải.","en":"The lamp should be on the other side from the writing hand. Linh’s hand and the lamp are both on the left, so move the lamp to the right."}),
        q("s3-ec-plan-tt9", "s3-eye-care", 0,
          {"vi":"Dũng lập bảng kế hoạch giữ mắt mỗi ngày như hình. Bài làm này đúng hay sai ở đâu?","en":"Dung made a daily eye-care plan in a table, as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 3, vì xem điện thoại vẫn là nhìn gần","en":"Wrong in row 3, because watching a phone is still looking close up"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con nhớ lại các mốc trong bài rồi so với từng dòng.","en":"This reads too fast. Remember the numbers and rules in the lesson and check each row."}},
            {"vi":"Sai dòng 1, vì 28 cm là gần hơn mốc trong bài","en":"Wrong in row 1, because 28 cm is closer than the lesson says","loi":{"vi":"Bài học nói mắt cách vở ít nhất mấy xăng-ti-mét?","en":"What is the smallest distance in the lesson?"}},
            {"vi":"Sai dòng 2, vì 130 phút chưa đủ 120 phút","en":"Wrong in row 2, because 130 minutes is less than 120 minutes","loi":{"vi":"Con so 130 với 120: số nào lớn hơn?","en":"Compare 130 and 120. Which is bigger?"}}],
          {"vi":"Khoảng cách 28 cm và chơi ngoài sân 130 phút đều đạt mốc. Riêng dòng 3 sai vì xem điện thoại vẫn là nhìn gần; nghỉ 20 giây theo quy tắc 20-20-20 phải nhìn vật ở xa khoảng 6 m.","en":"28 cm distance and 130 outdoor minutes meet the marks. Row 3 is wrong because viewing a phone is still close-up; look about 6 m away during the 20-second break."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Item"},{"vi":"Kế hoạch","en":"Plan"}],"hang":[[{"vi":"Mắt cách vở","en":"Eye distance"},{"vi":"28 cm","en":"28 cm"}],[{"vi":"Chơi ngoài sân","en":"Outdoor play"},{"vi":"130 phút","en":"130 mins"}],[{"vi":"Nghỉ 20 giây","en":"20-sec break"},{"vi":"Xem điện thoại","en":"Watch phone"}]],"alt":{"vi":"Bảng 3 dòng: Mắt cách vở 28 cm; Chơi ngoài sân 130 phút; Nghỉ 20 giây: Xem điện thoại.","en":"3-row table: Eye distance 28 cm; Outdoor play 130 mins; 20-sec break: Watch phone."}}),
        q("s3-ec-plan-tt10", "s3-eye-care", 2,
          {"vi":"Mốc chơi ngoài trời là 120 phút mỗi ngày. Minh đã chơi 80 phút. Nếu chơi thêm 25 phút thì số phút còn thiếu đổi thế nào?","en":"The goal is 120 minutes outdoors each day. Minh has played for 80 minutes. If Minh plays 25 minutes more, how do the minutes still missing change?"},
          {"vi":"Từ 40 phút còn 15 phút","en":"From 40 minutes to 15"},
          [{"vi":"Từ 40 phút lên 65 phút","en":"From 40 minutes to 65","loi":{"vi":"Chơi thêm thì phần còn thiếu nhiều lên hay ít đi?","en":"If Minh plays more, is there more or less missing?"}},
            {"vi":"Từ 40 phút còn 25 phút","en":"From 40 minutes to 25","loi":{"vi":"25 phút là phần chơi thêm hay phần còn thiếu?","en":"Is 25 minutes the extra play or the part still missing?"}},
            {"vi":"Từ 40 phút còn 0 phút","en":"From 40 minutes to 0","loi":{"vi":"Con cộng 80 với 25 rồi so với 120.","en":"Add 80 and 25, then compare with 120."}}],
          {"vi":"Lúc đầu thiếu 120 − 80 = 40 phút. Chơi thêm 25 phút thì còn thiếu 40 − 25 = 15 phút.","en":"At first 120 − 80 = 40 minutes are missing. After 25 more, 40 − 25 = 15 minutes are missing."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh3: KL.tnxh3TimLoi3Drills };
})(typeof window === 'undefined' ? globalThis : window);

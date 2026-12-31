/* Bộ luyện Toán 5 cho các bài lớp 5 mới: 6 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop5-bai-moi-2.test.js.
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
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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
      var len = function (c) { var t = two(c).vi, v = Number(t.replace(/[^\d,]/g, '').replace(',', '.')); return /km/.test(t) ? v * 1000 : v; }, s = '', y = 32;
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

  KL.toan5BaiMoi2Drills = [
    {
      id: "toan5-bm-phan-tram", title: {"vi":"Toán 5 · Tỉ số phần trăm","en":"Maths 5 · Percentages"}, goal: GOAL,
      levels: [
        lv("m5-pc-meaning", "Hiểu phần trăm", "What a percentage means"),
        lv("m5-pc-apply", "Tính với phần trăm", "Working with percentages")
      ],
      questions: [
        q("m5-pc-meaning-de1", "m5-percent", 1,
          {"vi":"Biểu đồ cho biết 100 học sinh khối 5 chọn câu lạc bộ. Phần học sinh không chọn Bóng đá và Mỹ thuật viết thành số thập phân là số nào?","en":"The chart shows 100 Year 5 pupils choosing a club. Written as a decimal, what part did not choose Football or Art?"},
          {"vi":"0,4","en":"0.4"},
          [{"vi":"0,6","en":"0.6","loi":{"vi":"Số này đang tính phần học sinh đã chọn hai câu lạc bộ nhắc tới. Đọc lại đề xem cần tìm phần chọn hay phần còn lại.","en":"This counts the pupils who chose the two named clubs. Re-read whether the question asks for those or the rest."}},
            {"vi":"0,04","en":"0.04","loi":{"vi":"Cách này đổi lệch một hàng thập phân. Hãy viết số học sinh đó dưới dạng phân số có mẫu số là 100 rồi đối chiếu lại.","en":"This shifts the decimal point by one place. Write that count as a fraction out of 100 and check again."}},
            {"vi":"4,0","en":"4.0","loi":{"vi":"Số này lớn hơn 1, tức là lớn hơn cả 100%. Nhớ rằng một phần của 100 phần bằng nhau luôn bé hơn 1.","en":"This is greater than 1, which is more than 100%. Remember that a part of 100 equal parts is less than 1."}}],
          {"vi":"Số học sinh chọn Đọc sách và Nhảy dây là 20 + 20 = 40 bạn trong 100 bạn, tức 40% = 40/100 = 0,4.","en":"Reading and Rope have 20 + 20 = 40 out of 100 pupils, which is 40% = 40/100 = 0.4."},
          {"loai":"cot","donVi":{"vi":"học sinh","en":"pupils"},"vach":5,"cot":[{"so":35,"nhan":{"vi":"Bóng đá","en":"Football"}},{"so":25,"nhan":{"vi":"Mỹ thuật","en":"Art"}},{"so":20,"nhan":{"vi":"Đọc sách","en":"Reading"}},{"so":20,"nhan":{"vi":"Nhảy dây","en":"Rope"}}],"alt":{"vi":"Biểu đồ cột số học sinh chọn câu lạc bộ, mỗi vạch 5 học sinh: Bóng đá 35, Mỹ thuật 25, Đọc sách 20, Nhảy dây 20.","en":"Bar chart of pupils per club, 5 pupils per mark: Football 35, Art 25, Reading 20, Rope 20."}}),
        q("m5-pc-meaning-de2", "m5-percent", 3,
          {"vi":"Một bình đầy 1 lít nước. Sau khi rót ra 93% lượng nước trong bình, lượng nước còn lại là bao nhiêu lít?","en":"A jug holds 1 litre of water. After 93% of the water is poured out, how many litres remain in the jug?"},
          {"vi":"0,07 lít","en":"0.07 litres"},
          [{"vi":"0,7 lít","en":"0.7 litres","loi":{"vi":"Cách này đổi nhầm phần trăm ra hàng phần mười thay vì hàng phần trăm. Hãy nhớ 10% mới là một phần mười.","en":"This converts the percentage into tenths instead of hundredths. Remember that 10% is one tenth."}},
            {"vi":"0,93 lít","en":"0.93 litres","loi":{"vi":"Số này là lượng nước đã rót ra, không phải lượng nước còn lại trong bình. Đọc lại câu hỏi để phân biệt hai phần.","en":"This is the amount poured out, not what stays in the jug. Re-read the question to separate the two parts."}},
            {"vi":"0,17 lít","en":"0.17 litres","loi":{"vi":"Con thử cộng phần đã rót với phần này xem có đủ 1 lít không.","en":"Try adding this to the amount poured out. Do you get 1 litre?"}}],
          {"vi":"Phần nước còn lại chiếm 100% − 93% = 7%. Vì 7% = 7/100 = 0,07 nên còn 0,07 lít nước.","en":"The remaining water is 100% − 93% = 7%. Since 7% = 7/100 = 0.07, there are 0.07 litres left."}),
        q("m5-pc-meaning-tt1", "m5-percent", 0,
          {"vi":"Một khoảng sân lát vừa khít 100 viên gạch vuông bằng nhau theo bảng sau. Số gạch vàng chiếm bao nhiêu phần trăm cả sân?","en":"A yard is tiled with exactly 100 equal square tiles as listed. What percentage of the yard is yellow?"},
          {"vi":"8%","en":"8%"},
          [{"vi":"92%","en":"92%","loi":{"vi":"Số này là tổng phần trăm của gạch xám và gạch đỏ, chưa tìm phần gạch còn lại. Hãy lấy cả sân là 100% rồi đối chiếu.","en":"This is the combined percentage of grey and red tiles, not the remaining tiles. Compare with 100% for the whole yard."}},
            {"vi":"44%","en":"44%","loi":{"vi":"Cách này lấy hiệu giữa hai loại gạch đã biết thay vì tìm phần còn thiếu để đủ 100 viên. Thử cộng cả ba loại xem có đủ 100 không.","en":"This finds the difference between the two given colours instead of what is left from 100. Try adding all three colours to check."}},
            {"vi":"18%","en":"18%","loi":{"vi":"Con thử cộng số này với số gạch xám và gạch đỏ xem có đúng 100 viên không.","en":"Try adding this to the grey and red tiles. Do you get exactly 100?"}}],
          {"vi":"Số gạch xám và đỏ là 68 + 24 = 92 viên. Gạch vàng còn 100 − 92 = 8 viên trong 100 viên, tức 8%.","en":"Grey and red make 68 + 24 = 92 tiles. Yellow has 100 − 92 = 8 out of 100 tiles, or 8%."},
          {"loai":"bang","cot":[{"vi":"Màu gạch","en":"Tile colour"},{"vi":"Số viên","en":"Count"}],"hang":[[{"vi":"Gạch xám","en":"Grey"},"68"],[{"vi":"Gạch đỏ","en":"Red"},"24"],[{"vi":"Gạch vàng","en":"Yellow"},"?"]],"alt":{"vi":"Bảng số gạch lát sân tổng 100 viên: Gạch xám 68 viên, Gạch đỏ 24 viên, Gạch vàng dấu chấm hỏi.","en":"Table of 100 yard tiles: Grey 68, Red 24, Yellow question mark."}}),
        q("m5-pc-meaning-tt2", "m5-percent", 2,
          {"vi":"Một tệp trên máy tính đã tải xong 65%. Nếu tệp tải thêm 15% nữa thì phần chưa tải xong thay đổi thế nào?","en":"A file download is 65% complete. If another 15% downloads, how does the unfinished part change?"},
          {"vi":"Giảm từ 35% xuống 20%","en":"Drops from 35% to 20%"},
          [{"vi":"Tăng từ 65% lên 80%","en":"Rises from 65% to 80%","loi":{"vi":"Cách này đang theo dõi phần đã tải xong thay vì phần chưa tải. Tải thêm thì phần còn thiếu phải ít đi.","en":"This tracks the completed part instead of the unfinished part. Downloading more makes what is left smaller."}},
            {"vi":"Tăng từ 35% lên 50%","en":"Rises from 35% to 50%","loi":{"vi":"Cách này cộng thêm phần mới tải vào phần chưa tải. Thử nghĩ: đã tải xong thêm thì phần còn lại tăng hay giảm?","en":"This adds the new progress to the unfinished part. Think: when more downloads, does the leftover part grow or shrink?"}},
            {"vi":"Giảm từ 65% xuống 50%","en":"Drops from 65% to 50%","loi":{"vi":"Cách này lấy phần đã tải ban đầu trừ đi phần mới tải, nên không đúng với phần chưa tải ở cả hai thời điểm.","en":"This subtracts the new progress from the already completed part, so neither number matches the unfinished part."}}],
          {"vi":"Lúc đầu chưa tải: 100% − 65% = 35%. Tải thêm 15% thì đã tải 80%, nên chưa tải còn 100% − 80% = 20%.","en":"At first, unfinished is 100% − 65% = 35%. After 15% more, 80% is done, leaving 100% − 80% = 20%."}),
        q("m5-pc-apply-de1", "m5-percent", 2,
          {"vi":"Biểu đồ tranh ghi số chậu hoa ở sân trường. Số chậu hoa hồng chiếm bao nhiêu phần trăm tổng số chậu hoa?","en":"The pictogram shows flower pots in the schoolyard. What percentage of all the pots are roses?"},
          {"vi":"25%","en":"25%"},
          [{"vi":"10%","en":"10%","loi":{"vi":"Số này lấy thẳng số lượng chậu hoa hồng rồi gắn dấu %, chưa chia cho tổng số chậu hoa của cả sân trường.","en":"This uses the number of rose pots directly as a percentage without dividing by the total number of pots."}},
            {"vi":"30%","en":"30%","loi":{"vi":"Số này là tỉ số phần trăm của một loài hoa khác trên biểu đồ. Hãy kiểm tra lại hàng ghi tên loài hoa đề hỏi.","en":"This is the percentage of a different flower on the chart. Check which flower row the question asks about."}},
            {"vi":"45%","en":"45%","loi":{"vi":"Số này ứng với loài hoa nhiều chậu nhất trên biểu đồ. Hãy đọc lại đúng loài hoa cần tìm và tính lại tỉ số.","en":"This matches the flower with the most pots on the chart. Re-read which flower is asked for and recalculate."}}],
          {"vi":"Cúc có 3 × 4 = 12 chậu, hồng có 2,5 × 4 = 10 chậu, mai có 4,5 × 4 = 18 chậu. Tổng 40 chậu, nên hoa hồng chiếm 10 : 40 × 100% = 25%.","en":"Daisies: 3 × 4 = 12, roses: 2.5 × 4 = 10, mai: 4.5 × 4 = 18. Total is 40 pots, so roses are 10 ÷ 40 × 100% = 25%."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"chậu hoa","en":"flower pots"},"hang":[{"soHinh":3,"nhan":{"vi":"Hoa cúc","en":"Daisy"}},{"soHinh":2.5,"nhan":{"vi":"Hoa hồng","en":"Rose"}},{"soHinh":4.5,"nhan":{"vi":"Hoa mai","en":"Mai"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình ứng với 4 chậu hoa: Hoa cúc 3 hình, Hoa hồng 2,5 hình, Hoa mai 4,5 hình.","en":"Pictogram where each symbol stands for 4 flower pots: Daisy 3 symbols, Rose 2.5 symbols, Mai 4.5 symbols."}}),
        q("m5-pc-apply-de2", "m5-percent", 0,
          {"vi":"Lớp 5B có 12 bạn thích vẽ và 28 bạn không thích vẽ. Minh tìm tỉ số phần trăm bạn thích vẽ trong cả lớp theo sơ đồ. Bài làm của Minh đúng chưa?","en":"Class 5B has 12 pupils who like drawing and 28 who do not. Minh finds the percentage who like drawing as shown. Is Minh’s work correct?"},
          {"vi":"Sai từ bước 1","en":"Wrong from step 1"},
          [{"vi":"Bài làm đúng hoàn toàn","en":"All steps are correct","loi":{"vi":"Hãy kiểm tra số bị chia và số chia khi tìm tỉ số phần trăm của một nhóm trong cả lớp: cả lớp có tất cả bao nhiêu bạn?","en":"Check the numbers being divided when finding a percentage of the whole class: how many pupils are in the class altogether?"}},
            {"vi":"Sai từ bước 2","en":"Wrong from step 2","loi":{"vi":"Nhân thương với 100 có phải là cách đổi sang phần trăm không? Con thử với 1 : 2.","en":"Is multiplying by 100 the right way to change a quotient into a percentage? Try it with 1 ÷ 2."}},
            {"vi":"Sai từ bước 3","en":"Wrong from step 3","loi":{"vi":"Kết quả là tỉ số phần trăm thì có cần kí hiệu % không? Con xem lại các bước khác.","en":"Does a percentage need the % sign? Look at the other steps too."}}],
          {"vi":"Sai từ bước 1 vì tổng số học sinh cả lớp là 12 + 28 = 40 bạn, phải lấy 12 : 40 rồi nhân 100 để được 30%, không chia cho 28.","en":"Wrong from step 1: the whole class has 12 + 28 = 40 pupils, so you must divide 12 ÷ 40 then multiply by 100 to get 30%, not divide by 28."},
          {"loai":"day","o":[{"vi":"Lấy 12 : 28","en":"Divide 12 ÷ 28"},{"vi":"Nhân thương với 100","en":"Multiply by 100"},{"vi":"Viết thêm kí hiệu %","en":"Write the % sign"}],"alt":{"vi":"Sơ đồ 3 bước: Lấy 12 : 28, rồi Nhân thương với 100, rồi Viết thêm kí hiệu %.","en":"Three-step chain: Divide 12 ÷ 28, then Multiply by 100, then Write the % sign."}}),
        q("m5-pc-apply-tt1", "m5-percent", 3,
          {"vi":"Buổi sáng, một tiệm bánh làm 160 chiếc bánh mì. Đến trưa, tiệm đã bán được 75% số bánh đó. Hỏi tiệm đã bán bao nhiêu chiếc bánh mì?","en":"A bakery makes 160 loaves in the morning. By noon, 75% of the loaves are sold. How many loaves were sold?"},
          {"vi":"120 chiếc","en":"120 loaves"},
          [{"vi":"40 chiếc","en":"40 loaves","loi":{"vi":"Số này là số bánh còn lại chưa bán. Hãy đọc lại xem đề hỏi số bánh đã bán hay số bánh còn dư.","en":"This is the number of loaves still unsold. Check whether the question asks for loaves sold or loaves left."}},
            {"vi":"85 chiếc","en":"85 loaves","loi":{"vi":"Cách này trừ thẳng 75 như 75 chiếc bánh. Nhớ rằng 75% là 75 phần trong 100 phần của cả mẻ bánh.","en":"This subtracts 75 as if 75% meant 75 loaves. Remember 75% means 75 parts out of every 100 of the batch."}},
            {"vi":"75 chiếc","en":"75 loaves","loi":{"vi":"Cách này coi 75% bằng đúng 75 chiếc. Điều đó chỉ đúng khi tổng số bánh là 100 chiếc.","en":"This treats 75% as 75 loaves. That would only hold if the bakery made 100 loaves in total."}}],
          {"vi":"Số bánh đã bán là 160 : 100 × 75 = 120 chiếc (hoặc chia 4 phần bằng nhau lấy 3 phần: 160 : 4 × 3 = 120 chiếc).","en":"Loaves sold: 160 ÷ 100 × 75 = 120 loaves (or three quarters of 160: 160 ÷ 4 × 3 = 120 loaves)."}),
        q("m5-pc-apply-tt2", "m5-percent", 1,
          {"vi":"Đôi giày thể thao giá 300 000 đồng đang giảm 20%. Nếu cửa hàng đổi mức giảm thành 30% thì số tiền được giảm tăng thêm bao nhiêu?","en":"Trainers costing 300 000 VND are 20% off. If the shop changes the discount to 30%, how much more money is taken off?"},
          {"vi":"30 000 đồng","en":"30 000 VND"},
          [{"vi":"90 000 đồng","en":"90 000 VND","loi":{"vi":"Số này là toàn bộ số tiền được giảm theo mức mới. Đề hỏi số tiền giảm tăng thêm so với mức cũ.","en":"This is the full new discount. The question asks how much extra money is taken off compared with before."}},
            {"vi":"60 000 đồng","en":"60 000 VND","loi":{"vi":"Số này là số tiền được giảm ở mức ban đầu. Hãy so sánh số tiền giảm lúc sau với lúc đầu.","en":"This is the original discount amount. Compare the new discount amount with the original one."}},
            {"vi":"10 000 đồng","en":"10 000 VND","loi":{"vi":"Cách này đổi thẳng hiệu phần trăm thành số tiền mà không nhân với giá đôi giày. Hãy tính phần trăm đó trên 300 000 đồng.","en":"This turns the percentage difference straight into money without using the price. Find that percentage of 300 000 VND."}}],
          {"vi":"Lúc đầu giảm 300 000 : 100 × 20 = 60 000 đồng. Lúc sau giảm 300 000 : 100 × 30 = 90 000 đồng. Tăng thêm 90 000 − 60 000 = 30 000 đồng.","en":"First discount: 300 000 ÷ 100 × 20 = 60 000 VND. New discount: 90 000 VND. Extra amount off: 90 000 − 60 000 = 30 000 VND."})
      ]
    },
    {
      id: "toan5-bm-dien-tich", title: {"vi":"Toán 5 · Diện tích tam giác, hình thang","en":"Maths 5 · Area of triangles and trapeziums"}, goal: GOAL,
      levels: [
        lv("m5-ta-triangle", "Hình tam giác", "Triangles"),
        lv("m5-ta-trapezium", "Hình thang", "Trapeziums")
      ],
      questions: [
        q("m5-ta-triangle-de1", "m5-triangle-area", 1,
          {"vi":"Bảng ghi số đo ba tấm bìa hình tam giác gồm đáy, chiều cao ứng với đáy và một cạnh xiên. Tấm bìa nào có diện tích lớn nhất?","en":"The table gives the base, height to that base, and a slant side of three triangular boards. Which board has the largest area?"},
          {"vi":"Tấm C (36 cm²)","en":"Board C (36 cm²)"},
          [{"vi":"Tấm A (35 cm²)","en":"Board A (35 cm²)","loi":{"vi":"Cách này dùng cạnh xiên thay cho chiều cao vuông góc với đáy. Hãy kiểm tra lại hai số đo cần nhân với nhau.","en":"This uses the slant side instead of the height perpendicular to the base. Check which two measurements belong in the formula."}},
            {"vi":"Tấm B (30 cm²)","en":"Board B (30 cm²)","loi":{"vi":"Cách này lấy đáy nhân cạnh xiên rồi chia 2. Nhớ rằng chỉ chiều cao vuông góc với đáy mới dùng để tính diện tích.","en":"This multiplies the base by the slant side and divides by 2. Only the height perpendicular to the base gives the area."}},
            {"vi":"Tấm C (72 cm²)","en":"Board C (72 cm²)","loi":{"vi":"Số này là diện tích của cả hình chữ nhật cùng đáy và chiều cao. Tam giác chỉ bằng một nửa hình chữ nhật đó.","en":"This is the area of the full rectangle with the same base and height. A triangle is only half of that rectangle."}}],
          {"vi":"Bỏ cạnh xiên: Tấm A 10 × 6 : 2 = 30 cm²; Tấm B 12 × 4 : 2 = 24 cm²; Tấm C 9 × 8 : 2 = 36 cm² lớn nhất.","en":"Ignore slant sides: A is 30 cm²; B is 24 cm²; C is 9 × 8 ÷ 2 = 36 cm², the largest."},
          {"loai":"bang","cot":[{"vi":"Tấm","en":"Board"},{"vi":"Đáy","en":"Base"},{"vi":"Cao","en":"Height"},{"vi":"Xiên","en":"Slant"}],"hang":[["A","10 cm","6 cm","7 cm"],["B","12 cm","4 cm","5 cm"],["C","9 cm","8 cm","10 cm"]],"alt":{"vi":"Bảng số đo 3 tấm bìa tam giác: A đáy 10 cm, cao 6 cm, xiên 7 cm; B đáy 12 cm, cao 4 cm, xiên 5 cm; C đáy 9 cm, cao 8 cm, xiên 10 cm.","en":"Table of 3 triangular boards: A base 10 cm, height 6 cm, slant 7 cm; B base 12 cm, height 4 cm, slant 5 cm; C base 9 cm, height 8 cm, slant 10 cm."}}),
        q("m5-ta-triangle-de2", "m5-triangle-area", 3,
          {"vi":"Khi kẻ đường cao ứng với đáy MN của một hình tam giác từ đỉnh P, điều kiện nào dưới đây luôn phải đúng?","en":"When drawing the height from vertex P to base MN of a triangle, which condition must always hold?"},
          {"vi":"Vuông góc với đường thẳng MN","en":"Perpendicular to line MN"},
          [{"vi":"Đi qua điểm giữa cạnh MN","en":"Passes through the midpoint of MN","loi":{"vi":"Đoạn nối đỉnh với điểm giữa đáy thường nghiêng khi hai cạnh bên không bằng nhau. Hãy đặt ê ke thử xem có tạo góc vuông không.","en":"A segment to the midpoint often slants when the two sides differ. Check with a set square if it forms a right angle."}},
            {"vi":"Luôn nằm gọn trong tam giác","en":"Always stays inside the triangle","loi":{"vi":"Hãy nhớ lại hình tam giác tù: khi một góc ở đáy lớn hơn góc vuông thì đường cao hạ từ đỉnh rơi vào đâu?","en":"Recall an obtuse triangle: when a base angle is wider than a right angle, where does the height from the top vertex land?"}},
            {"vi":"Có độ dài bằng một cạnh bên","en":"Equals the length of a side","loi":{"vi":"Điều này chỉ xảy ra ở tam giác vuông. Ở tam giác thường, cạnh bên nghiêng luôn dài hơn khoảng cách thẳng từ đỉnh xuống đáy.","en":"That only happens in a right-angled triangle. In most triangles, a slanted side is longer than the straight drop to the base."}}],
          {"vi":"Đường cao của tam giác luôn kẻ từ đỉnh vuông góc với cạnh đáy hoặc đường thẳng kéo dài của đáy (ở tam giác tù).","en":"A triangle’s height is always drawn from the vertex perpendicular to the base or the extended base line (in obtuse triangles)."}),
        q("m5-ta-triangle-tt1", "m5-triangle-area", 0,
          {"vi":"Bác thợ mộc cưa một tấm gỗ hình tam giác làm kệ góc tường có đáy 3 dm, chiều cao ứng với đáy 14 cm và cạnh xiên 20 cm. Diện tích tấm gỗ là bao nhiêu cm²?","en":"A carpenter cuts a triangular corner shelf with base 3 dm, height 14 cm, and slant side 20 cm. What is its area in cm²?"},
          {"vi":"210 cm²","en":"210 cm²"},
          [{"vi":"420 cm²","en":"420 cm²","loi":{"vi":"Cách này đã đổi đơn vị đúng nhưng dừng ở diện tích hình chữ nhật ghép từ hai tam giác. Hãy nhớ bước cuối cùng.","en":"This converts the units properly but stops at the area of the rectangle made from two triangles. Remember the final step."}},
            {"vi":"300 cm²","en":"300 cm²","loi":{"vi":"Cách này lấy cạnh xiên làm chiều cao. Nhớ rằng chiều cao phải vuông góc với đáy thì mới cho đúng diện tích.","en":"This uses the slant side instead of the height. Only the height perpendicular to the base gives the true area."}},
            {"vi":"21 cm²","en":"21 cm²","loi":{"vi":"Cách này tính thẳng khi đáy và chiều cao chưa cùng đơn vị đo. Hãy đổi cả hai số đo về xăng-ti-mét trước khi tính.","en":"This calculates before converting the base and height to the same unit. Convert both lengths to centimetres first."}}],
          {"vi":"Đổi 3 dm = 30 cm. Bỏ cạnh xiên 20 cm, diện tích tấm gỗ là 30 × 14 : 2 = 210 cm².","en":"Convert 3 dm = 30 cm. Ignore the 20 cm slant side; the area is 30 × 14 ÷ 2 = 210 cm²."}),
        q("m5-ta-triangle-tt2", "m5-triangle-area", 2,
          {"vi":"Một biển báo hình tam giác có đáy 20 cm và chiều cao 15 cm. Nếu giữ nguyên chiều cao nhưng tăng đáy thêm 6 cm thì diện tích tăng thêm bao nhiêu cm²?","en":"A triangular sign has base 20 cm and height 15 cm. If the height stays the same and the base increases by 6 cm, how much more area does it have?"},
          {"vi":"45 cm²","en":"45 cm²"},
          [{"vi":"90 cm²","en":"90 cm²","loi":{"vi":"Số này lấy phần đáy tăng thêm nhân chiều cao nhưng chưa chia cho 2. Phần mở rộng cũng có dạng một hình tam giác.","en":"This multiplies the extra base by the height without dividing by 2. The added piece is also a triangle."}},
            {"vi":"195 cm²","en":"195 cm²","loi":{"vi":"Số này là toàn bộ diện tích biển báo sau khi mở rộng. Đề hỏi phần diện tích tăng thêm so với lúc đầu.","en":"This is the entire new area of the sign. The question asks only for the increase compared with before."}},
            {"vi":"150 cm²","en":"150 cm²","loi":{"vi":"Số này là diện tích ban đầu trước khi thay đổi. Hãy tính tiếp diện tích lúc sau rồi tìm hiệu hai diện tích.","en":"This is the original area before the change. Find the new area as well and compare the two."}}],
          {"vi":"Lúc đầu: 20 × 15 : 2 = 150 cm². Lúc sau đáy là 26 cm, diện tích 26 × 15 : 2 = 195 cm². Tăng thêm 195 − 150 = 45 cm².","en":"Before: 20 × 15 ÷ 2 = 150 cm². After: base 26 cm, area 26 × 15 ÷ 2 = 195 cm². Increase: 195 − 150 = 45 cm²."}),
        q("m5-ta-trapezium-de1", "m5-triangle-area", 2,
          {"vi":"Bảng ghi kích thước ba mặt bàn hình thang ở thư viện. Mặt bàn nào có diện tích bé nhất?","en":"The table gives the dimensions of three trapezium desks in the library. Which desk has the smallest area?"},
          {"vi":"Bàn 3 (36 dm²)","en":"Desk 3 (36 dm²)"},
          [{"vi":"Bàn 1 (40 dm²)","en":"Desk 1 (40 dm²)","loi":{"vi":"Diện tích tính cho bàn này đúng nhưng chưa phải bé nhất. Hãy tính đủ diện tích của cả ba mặt bàn rồi so sánh.","en":"The area for this desk is right, but it is not the smallest. Work out all three desk areas before comparing."}},
            {"vi":"Bàn 2 (42 dm²)","en":"Desk 2 (42 dm²)","loi":{"vi":"Bàn này có hai đáy ngắn nhất nhưng lại có chiều cao lớn hơn. Hãy tính đủ diện tích cả ba bàn thay vì chỉ nhìn hai đáy.","en":"This desk has the shortest bases, yet its height is taller. Calculate every desk’s area instead of only comparing bases."}},
            {"vi":"Bàn 3 (72 dm²)","en":"Desk 3 (72 dm²)","loi":{"vi":"Cách này tính tổng hai đáy nhân chiều cao nhưng quên chia cho 2. Nhớ rằng hai hình thang giống nhau mới ghép được thành hình lớn đó.","en":"This multiplies the sum of the bases by the height without dividing by 2. Remember to halve that product."}}],
          {"vi":"Bàn 1: (6 + 10) × 5 : 2 = 40 dm². Bàn 2: (5 + 9) × 6 : 2 = 42 dm². Bàn 3: (7 + 11) × 4 : 2 = 36 dm² là bé nhất.","en":"Desk 1: (6 + 10) × 5 ÷ 2 = 40 dm². Desk 2: (5 + 9) × 6 ÷ 2 = 42 dm². Desk 3: (7 + 11) × 4 ÷ 2 = 36 dm², the smallest."},
          {"loai":"bang","cot":[{"vi":"Bàn","en":"Desk"},{"vi":"Đáy 1","en":"Base 1"},{"vi":"Đáy 2","en":"Base 2"},{"vi":"Cao","en":"Height"}],"hang":[[{"vi":"Bàn 1","en":"Desk 1"},"6 dm","10 dm","5 dm"],[{"vi":"Bàn 2","en":"Desk 2"},"5 dm","9 dm","6 dm"],[{"vi":"Bàn 3","en":"Desk 3"},"7 dm","11 dm","4 dm"]],"alt":{"vi":"Bảng kích thước 3 mặt bàn hình thang: Bàn 1 đáy 6 dm, 10 dm, cao 5 dm; Bàn 2 đáy 5 dm, 9 dm, cao 6 dm; Bàn 3 đáy 7 dm, 11 dm, cao 4 dm.","en":"Table of 3 trapezium desks: Desk 1 bases 6 dm and 10 dm, height 5 dm; Desk 2 bases 5 dm and 9 dm, height 6 dm; Desk 3 bases 7 dm and 11 dm, height 4 dm."}}),
        q("m5-ta-trapezium-de2", "m5-triangle-area", 0,
          {"vi":"Một bậc thềm hình thang có hai đáy 1,4 m và 2,6 m, chiều cao 0,8 m. Lan tính diện tích bậc thềm theo sơ đồ sau. Bài làm của Lan đúng chưa?","en":"A trapezium step has bases 1.4 m and 2.6 m, and height 0.8 m. Lan calculates its area as shown. Is Lan’s work correct?"},
          {"vi":"Bài làm đúng hoàn toàn","en":"All steps are correct"},
          [{"vi":"Sai từ bước 1","en":"Wrong from step 1","loi":{"vi":"Hãy tự đặt tính cộng hai đáy theo cột thẳng dấu phẩy rồi kiểm tra xem tổng có đúng là số tự nhiên đó không.","en":"Line up the decimal points and add the two bases yourself to see whether the sum equals that whole number."}},
            {"vi":"Sai từ bước 2","en":"Wrong from step 2","loi":{"vi":"Hãy ước lượng phép nhân ở bước giữa: 4 nhân 8 phần mười thì được bao nhiêu phần mười?","en":"Estimate the middle multiplication: what is 4 times 8 tenths?"}},
            {"vi":"Sai từ bước 3","en":"Wrong from step 3","loi":{"vi":"Hãy thử nhân ngược kết quả cuối với 2 xem có ra đúng số trước khi chia không, và kiểm tra đơn vị diện tích.","en":"Multiply the final result back by 2 to check if it matches the number before dividing, and check the area unit."}}],
          {"vi":"Bài làm của Lan đúng hoàn toàn: tổng hai đáy là 1,4 + 2,6 = 4 m; nhân chiều cao 4 × 0,8 = 3,2; chia 2 được 1,6 m².","en":"Lan’s work is completely correct: sum of bases 1.4 + 2.6 = 4 m; times height 4 × 0.8 = 3.2; divided by 2 gives 1.6 m²."},
          {"loai":"day","o":[{"vi":"1,4 + 2,6 = 4 m","en":"1.4 + 2.6 = 4 m"},{"vi":"4 × 0,8 = 3,2","en":"4 × 0.8 = 3.2"},{"vi":"3,2 : 2 = 1,6 m²","en":"3.2 ÷ 2 = 1.6 m²"}],"alt":{"vi":"Sơ đồ 3 bước: 1,4 + 2,6 = 4 m, rồi 4 × 0,8 = 3,2, rồi 3,2 : 2 = 1,6 m².","en":"Three-step chain: 1.4 + 2.6 = 4 m, then 4 × 0.8 = 3.2, then 3.2 ÷ 2 = 1.6 m²."}}),
        q("m5-ta-trapezium-tt1", "m5-triangle-area", 3,
          {"vi":"Ngoài vườn có một luống rau hình thang với hai đáy dài 3 m và 5 m, chiều cao 2,5 m. Diện tích luống rau đó là bao nhiêu m²?","en":"A trapezium vegetable bed in the garden has parallel sides of 3 m and 5 m, and a height of 2.5 m. What is its area in m²?"},
          {"vi":"10 m²","en":"10 m²"},
          [{"vi":"20 m²","en":"20 m²","loi":{"vi":"Cách này đã cộng hai đáy rồi nhân chiều cao nhưng quên chia cho 2. Hãy kiểm tra lại công thức tính diện tích hình thang.","en":"This adds the two bases and multiplies by the height, but forgets to divide by 2. Review the trapezium area rule."}},
            {"vi":"6,25 m²","en":"6.25 m²","loi":{"vi":"Cách này chỉ dùng một đáy nhân chiều cao rồi chia 2 như hình tam giác. Hình thang có cả hai đáy song song.","en":"This uses only one base times the height divided by 2, like a triangle. A trapezium has two parallel bases."}},
            {"vi":"15 m²","en":"15 m²","loi":{"vi":"Cách này nhân hai đáy với nhau thay vì cộng chúng rồi dùng chiều cao. Hãy vẽ phác luống rau để thấy rõ chiều cao.","en":"This multiplies the two bases together instead of adding them and using the height. Sketch the bed to see the height clearly."}}],
          {"vi":"Tổng hai đáy là 3 + 5 = 8 m. Diện tích luống rau là 8 × 2,5 : 2 = 20 : 2 = 10 m².","en":"Sum of bases: 3 + 5 = 8 m. Area of the vegetable bed: 8 × 2.5 ÷ 2 = 20 ÷ 2 = 10 m²."}),
        q("m5-ta-trapezium-tt2", "m5-triangle-area", 1,
          {"vi":"Một tấm bạt che mái hiên hình thang có hai đáy 4 m và 6 m, chiều cao 3 m. Nếu mở rộng mỗi đáy thêm 1 m và giữ nguyên chiều cao thì diện tích tăng thêm bao nhiêu m²?","en":"A trapezium awning has bases 4 m and 6 m, and height 3 m. If both bases grow by 1 m while the height stays 3 m, how much does the area increase?"},
          {"vi":"3 m²","en":"3 m²"},
          [{"vi":"6 m²","en":"6 m²","loi":{"vi":"Cách này lấy phần tổng hai đáy tăng thêm nhân chiều cao nhưng quên chia cho 2. Hãy tính diện tích trước và sau rồi lấy hiệu.","en":"This multiplies the extra sum of bases by the height without dividing by 2. Compare the areas before and after."}},
            {"vi":"18 m²","en":"18 m²","loi":{"vi":"Số này là toàn bộ diện tích tấm bạt sau khi mở rộng. Đề hỏi phần diện tích tăng thêm so với ban đầu.","en":"This is the entire new area of the awning. The question asks only for how much the area increases."}},
            {"vi":"1,5 m²","en":"1.5 m²","loi":{"vi":"Cách này mới chỉ tính phần mở rộng cho một đáy. Đọc lại đề xem có mấy đáy được mở rộng thêm 1 m.","en":"This only counts the extra 1 m on one base. Re-read how many bases are extended by 1 m."}}],
          {"vi":"Ban đầu: (4 + 6) × 3 : 2 = 15 m². Lúc sau: (5 + 7) × 3 : 2 = 18 m². Tăng thêm 18 − 15 = 3 m².","en":"Before: (4 + 6) × 3 ÷ 2 = 15 m². After: (5 + 7) × 3 ÷ 2 = 18 m². Increase: 18 − 15 = 3 m²."})
      ]
    },
    {
      id: "toan5-bm-so-thap-phan", title: {"vi":"Toán 5 · Phép tính với số thập phân","en":"Maths 5 · Calculating with decimals"}, goal: GOAL,
      levels: [
        lv("m5-do-addsub", "Cộng, trừ", "Adding and subtracting"),
        lv("m5-do-muldiv", "Nhân, chia", "Multiplying and dividing")
      ],
      questions: [
        q("m5-do-addsub-de1", "m5-decimal-ops", 1,
          {"vi":"Cây bút chì đặt dọc theo thước xăng-ti-mét như hình. Độ dài thật của cây bút chì là bao nhiêu cm?","en":"The pencil lies along a centimetre ruler as shown. What is the true length of the pencil in cm?"},
          {"vi":"6,7 cm","en":"6.7 cm"},
          [{"vi":"8,2 cm","en":"8.2 cm","loi":{"vi":"Số này đọc thẳng vạch ở đầu nhọn bút chì. Hãy xem đầu còn lại của bút chì có đặt đúng ở vạch 0 không.","en":"This reads the mark at the pencil tip directly. Check whether the other end of the pencil starts at 0."}},
            {"vi":"7,3 cm","en":"7.3 cm","loi":{"vi":"Hàng phần mười: 2 không trừ được 5, con thử mượn 1 đơn vị rồi trừ lại xem.","en":"In the tenths, 5 cannot come from 2. Try borrowing 1 one and subtracting again."}},
            {"vi":"7,7 cm","en":"7.7 cm","loi":{"vi":"Phép trừ có mượn 1 đơn vị. Con xem ở hàng đơn vị có bớt đi 1 chưa.","en":"This subtraction borrows 1 one. Check whether the ones went down by 1."}}],
          {"vi":"Bút chì đặt từ vạch 1,5 cm đến vạch 8,2 cm, nên độ dài thật là 8,2 − 1,5 = 6,7 cm.","en":"The pencil runs from 1.5 cm to 8.2 cm, so its true length is 8.2 − 1.5 = 6.7 cm."},
          {"loai":"thuoc","dai":10,"tu":1.5,"den":8.2,"nhan":{"vi":"Bút chì","en":"Pencil"},"alt":{"vi":"Thước dài 10 cm, cây bút chì nằm từ vạch 1,5 cm đến vạch 8,2 cm.","en":"A 10 cm ruler with a pencil stretching from 1.5 cm to 8.2 cm."}}),
        q("m5-do-addsub-de2", "m5-decimal-ops", 3,
          {"vi":"Cuộn dây dài 9 m, cắt đi 2,45 m để buộc hàng. Hùng tính phần dây còn lại theo sơ đồ sau. Bài làm của Hùng đúng chưa?","en":"A 9 m roll of string has 2.45 m cut off. Hung works out the remaining length as shown. Is Hung’s work correct?"},
          {"vi":"Sai từ bước 2","en":"Wrong from step 2"},
          [{"vi":"Bài làm đúng hoàn toàn","en":"All steps are correct","loi":{"vi":"Hãy thử cộng ngược phần dây còn lại với 2,45 m xem tổng có bằng đúng 9,00 m hay bị dư.","en":"Try adding the remaining length back to 2.45 m to check if the total equals 9.00 m or goes over."}},
            {"vi":"Sai từ bước 1","en":"Wrong from step 1","loi":{"vi":"Viết thêm dấu phẩy và chữ số 0 vào cuối số tự nhiên có làm thay đổi giá trị của số đó không?","en":"Does writing a decimal point and trailing zeros after a whole number change its value?"}},
            {"vi":"Sai từ bước 3","en":"Wrong from step 3","loi":{"vi":"Phần nguyên 9 đã cho mượn 1. Con thử lấy số còn lại trừ 2 xem bước này có khớp không.","en":"The 9 ones already lent 1. Take 2 from what is left and see if this step matches."}}],
          {"vi":"Sai từ bước 2: khi mượn 1 đơn vị thành 100 phần trăm, 100 − 45 = 55 nên phần thập phân là 0,55, không phải 0,65. Kết quả đúng là 6,55 m.","en":"Wrong from step 2: regrouping 1 gives 100 hundredths, and 100 − 45 = 55, so the decimal part is 0.55, not 0.65. The true answer is 6.55 m."},
          {"loai":"day","o":[{"vi":"Viết 9 thành 9,00","en":"Write 9 as 9.00"},{"vi":"Trừ phần thập phân ra 0,65","en":"Decimal part gives 0.65"},{"vi":"Trừ phần nguyên còn 6","en":"Whole part leaves 6"}],"alt":{"vi":"Sơ đồ 3 bước: Viết 9 thành 9,00, rồi Trừ phần thập phân ra 0,65, rồi Trừ phần nguyên còn 6.","en":"Three-step chain: Write 9 as 9.00, then Decimal part gives 0.65, then Whole part leaves 6."}}),
        q("m5-do-addsub-tt1", "m5-decimal-ops", 0,
          {"vi":"Cô thợ may nối hai mảnh vải theo sơ đồ thành một dải dài. Hỏi dải vải sau khi nối dài bao nhiêu mét?","en":"A tailor joins two strips of cloth end to end as shown. How long is the joined strip in metres?"},
          {"vi":"4,45 m","en":"4.45 m"},
          [{"vi":"2,11 m","en":"2.11 m","loi":{"vi":"Cách này đặt thẳng lề phải thay vì đặt thẳng cột dấu phẩy. Nhẩm nhanh xem 2 m cộng hơn 1 m có thể bé hơn 3 m không.","en":"This aligns the right edges instead of the decimal points. Estimate: can 2 m plus more than 1 m be less than 3 m?"}},
            {"vi":"3,45 m","en":"3.45 m","loi":{"vi":"Cách này quên đổi 10 phần mười thành 1 đơn vị khi cộng ở hàng phần mười. Thử ước lượng: 2,6 cộng gần 2 sẽ gần mấy mét?","en":"This forgets to carry 10 tenths as 1 whole into the ones column. Estimate: what is 2.6 plus nearly 2?"}},
            {"vi":"3,145 m","en":"3.145 m","loi":{"vi":"Cách này cộng riêng phần nguyên rồi viết liền tổng phần thập phân sang bên phải dấu phẩy. Nhớ đổi 10 phần mười thành 1 đơn vị.","en":"This adds the wholes and writes the decimal sum right after the point without carrying. Remember 10 tenths make 1 whole."}}],
          {"vi":"Viết 2,6 thành 2,60 cho thẳng dấu phẩy với 1,85, rồi cộng từng hàng: 2,60 + 1,85 = 4,45 m.","en":"Write 2.6 as 2.60 to line up the decimal points with 1.85, then add: 2.60 + 1.85 = 4.45 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Dải vải","en":"Cloth strip"},"chang":[{"vi":"2,6 m","en":"2.6 m"},{"vi":"1,85 m","en":"1.85 m"}]}],"alt":{"vi":"Sơ đồ dải vải gồm hai đoạn nối tiếp dài 2,6 m và 1,85 m.","en":"Diagram of a cloth strip made of two joined pieces measuring 2.6 m and 1.85 m."}}),
        q("m5-do-addsub-tt2", "m5-decimal-ops", 2,
          {"vi":"Can đầy 5 lít dầu ăn, rót ra 1,25 lít. Nếu rót thêm 0,75 lít nữa thì lượng dầu còn trong can thay đổi thế nào?","en":"A full 5-litre can of oil has 1.25 litres poured out. If another 0.75 litres is poured out, how does the oil left in the can change?"},
          {"vi":"Giảm từ 3,75 lít xuống 3 lít","en":"Drops from 3.75 L to 3 L"},
          [{"vi":"Giảm từ 4,75 lít xuống 4 lít","en":"Drops from 4.75 L to 4 L","loi":{"vi":"Cách này quên trừ 1 đơn vị đã mượn ở phép trừ đầu tiên. Hãy cộng ngược lượng còn lại với 1,25 lít xem có bằng 5 lít không.","en":"This forgets the 1 whole regrouped in the first subtraction. Add the remaining amount back to 1.25 litres to check against 5 litres."}},
            {"vi":"Tăng từ 1,25 lít lên 2 lít","en":"Rises from 1.25 L to 2 L","loi":{"vi":"Cách này tính lượng dầu đã rót ra ngoài thay vì lượng dầu còn lại trong can. Đọc lại câu hỏi xem cần theo dõi phần nào.","en":"This tracks the oil poured out instead of the oil left in the can. Re-read which amount the question asks about."}},
            {"vi":"Giảm từ 3,75 lít xuống 3,5 lít","en":"Drops from 3.75 L to 3.5 L","loi":{"vi":"Con đặt thẳng dấu phẩy hai số ở lần rót thứ hai rồi trừ lại từng hàng.","en":"Line up the decimal points for the second pouring and subtract place by place."}}],
          {"vi":"Lúc đầu còn 5,00 − 1,25 = 3,75 lít. Rót thêm 0,75 lít thì còn 3,75 − 0,75 = 3 lít dầu ăn.","en":"At first, 5.00 − 1.25 = 3.75 litres remain. Pouring out 0.75 litres more leaves 3.75 − 0.75 = 3 litres."}),
        q("m5-do-muldiv-de1", "m5-decimal-ops", 2,
          {"vi":"Bảng ghi số gói và khối lượng mỗi gói của ba loại hàng. Loại hàng nào có tổng khối lượng lớn nhất?","en":"The table shows the number of packs and the mass of each pack for three goods. Which item has the greatest total mass?"},
          {"vi":"Bột mì (5 kg)","en":"Flour (5 kg)"},
          [{"vi":"Đường (4,5 kg)","en":"Sugar (4.5 kg)","loi":{"vi":"Khối lượng tính cho loại này đúng nhưng chưa lớn nhất. Hãy tính tổng khối lượng của cả ba loại rồi so sánh.","en":"The total mass for this item is right, yet not the largest. Calculate all three totals before comparing."}},
            {"vi":"Muối (45 kg)","en":"Salt (45 kg)","loi":{"vi":"Nhân với 10 chỉ chuyển dấu phẩy sang phải một chữ số. Ước lượng: 10 gói chưa tới nửa kg mỗi gói nặng khoảng mấy kg?","en":"Multiplying by 10 shifts the point just one place right. Estimate: ten packs under half a kilogram each weigh about how much?"}},
            {"vi":"Bột mì (0,5 kg)","en":"Flour (0.5 kg)","loi":{"vi":"Dấu phẩy đặt lệch sang trái một chữ số. Ước lượng: mỗi gói đã nặng hơn 1 kg thì 4 gói phải nặng hơn 4 kg.","en":"The decimal point is one place too far left. Estimate: each pack is over 1 kg, so 4 packs must weigh over 4 kg."}}],
          {"vi":"Bột mì: 1,25 × 4 = 5 kg; Đường: 0,75 × 6 = 4,5 kg; Muối: 0,45 × 10 = 4,5 kg. Bột mì nặng nhất với 5 kg.","en":"Flour: 1.25 × 4 = 5 kg; Sugar: 0.75 × 6 = 4.5 kg; Salt: 0.45 × 10 = 4.5 kg. Flour is heaviest at 5 kg."},
          {"loai":"bang","cot":[{"vi":"Loại","en":"Item"},{"vi":"Số gói","en":"Packs"},{"vi":"Mỗi gói","en":"Each"}],"hang":[[{"vi":"Bột mì","en":"Flour"},"4","1,25 kg"],[{"vi":"Đường","en":"Sugar"},"6","0,75 kg"],[{"vi":"Muối","en":"Salt"},"10","0,45 kg"]],"alt":{"vi":"Bảng 3 loại hàng: Bột mì 4 gói mỗi gói 1,25 kg; Đường 6 gói mỗi gói 0,75 kg; Muối 10 gói mỗi gói 0,45 kg.","en":"Table of 3 goods: Flour 4 packs of 1.25 kg; Sugar 6 packs of 0.75 kg; Salt 10 packs of 0.45 kg."}}),
        q("m5-do-muldiv-de2", "m5-decimal-ops", 0,
          {"vi":"Mỗi gói kẹo cân nặng 0,25 kg. Cần lấy bao nhiêu gói kẹo như vậy để có tổng khối lượng đúng bằng 25 kg?","en":"Each bag of sweets weighs 0.25 kg. How many such bags are needed to make a total mass of exactly 25 kg?"},
          {"vi":"100 gói","en":"100 bags"},
          [{"vi":"10 gói","en":"10 bags","loi":{"vi":"Nhân với 10 chỉ dịch dấu phẩy sang phải một chữ số. Hãy thử nhân 0,25 với số gói này xem được mấy ki-lô-gam.","en":"Multiplying by 10 shifts the decimal point just one place right. Multiply 0.25 by this count to see the mass."}},
            {"vi":"1 000 gói","en":"1 000 bags","loi":{"vi":"Số gói này làm dấu phẩy dịch sang phải tới ba chữ số nên tổng khối lượng sẽ vượt xa 25 kg.","en":"This count shifts the decimal point three places right, making the total mass far heavier than 25 kg."}},
            {"vi":"25 gói","en":"25 bags","loi":{"vi":"Số gói này chỉ đúng nếu mỗi gói nặng 1 kg. Vì mỗi gói nhẹ hơn 1 kg nên cần nhiều gói hơn.","en":"That would only work if each bag weighed 1 kg. Because each bag is lighter than 1 kg, more bags are needed."}}],
          {"vi":"Để dấu phẩy của 0,25 dịch sang phải hai chữ số thành 25, cần nhân với 100: 0,25 × 100 = 25 kg. Vậy cần 100 gói.","en":"To shift the decimal point of 0.25 two places right to get 25, multiply by 100: 0.25 × 100 = 25 kg. So 100 bags are needed."}),
        q("m5-do-muldiv-tt1", "m5-decimal-ops", 3,
          {"vi":"Cô giáo cắt sợi ruy-băng dài 13,5 m thành 5 đoạn bằng nhau để trang trí bảng. Mỗi đoạn dài bao nhiêu mét?","en":"A teacher cuts a 13.5 m ribbon into 5 equal pieces to decorate the board. How long is each piece in metres?"},
          {"vi":"2,7 m","en":"2.7 m"},
          [{"vi":"27 m","en":"27 m","loi":{"vi":"Cách này quên viết dấu phẩy ở thương sau khi chia hết phần nguyên. Nhẩm lại: mỗi đoạn cắt ra có thể dài hơn cả sợi ban đầu không?","en":"This forgets the decimal point after dividing the whole part. Check: can one cut piece be longer than the whole ribbon?"}},
            {"vi":"0,27 m","en":"0.27 m","loi":{"vi":"Dấu phẩy bị đặt lệch sang trái một chữ số. Ước lượng: chia hơn 10 m cho 5 phần thì mỗi phần phải lớn hơn 2 m.","en":"The decimal point sits one place too far left. Estimate: dividing over 10 m by 5 must give more than 2 m each."}},
            {"vi":"2,3 m","en":"2.3 m","loi":{"vi":"Cách này lấy số dư ở phần nguyên viết thẳng thành hàng phần mười mà chưa hạ chữ số sau dấu phẩy. Thử nhân ngược kết quả với 5.","en":"This writes the whole-number remainder straight as tenths without bringing down the next digit. Multiply back by 5 to test."}}],
          {"vi":"Chia phần nguyên 13 : 5 = 2 dư 3; viết dấu phẩy, hạ 5 được 35; 35 : 5 = 7. Mỗi đoạn dài 2,7 m.","en":"Divide 13 ÷ 5 = 2 remainder 3; place the decimal point, bring down 5 to get 35; 35 ÷ 5 = 7. Each piece is 2.7 m."}),
        q("m5-do-muldiv-tt2", "m5-decimal-ops", 1,
          {"vi":"Chia đều 16,8 kg gạo vào 4 túi bằng nhau. Nếu chia số gạo đó vào 8 túi bằng nhau thì khối lượng mỗi túi thay đổi thế nào?","en":"16.8 kg of rice is shared equally into 4 bags. If the same rice is shared equally into 8 bags instead, how does each bag’s mass change?"},
          {"vi":"Giảm từ 4,2 kg xuống 2,1 kg","en":"Drops from 4.2 kg to 2.1 kg"},
          [{"vi":"Tăng từ 4,2 kg lên 8,4 kg","en":"Rises from 4.2 kg to 8.4 kg","loi":{"vi":"Cách này nghĩ số túi gấp đôi thì mỗi túi nặng gấp đôi. Cùng một lượng gạo mà chia thành nhiều túi hơn thì mỗi túi nặng hay nhẹ đi?","en":"This assumes twice as many bags means twice as much rice per bag. Sharing the same rice into more bags makes each bag heavier or lighter?"}},
            {"vi":"Giảm từ 42 kg xuống 21 kg","en":"Drops from 42 kg to 21 kg","loi":{"vi":"Kết quả này quên đặt dấu phẩy ở thương. Nhẩm nhanh: tổng gạo chưa tới 17 kg thì mỗi túi không thể nặng tới 21 kg.","en":"The decimal point is missing from both quotients. Estimate: with under 17 kg in total, one bag cannot weigh 21 kg."}},
            {"vi":"Giảm từ 4,2 kg xuống 0,2 kg","en":"Drops from 4.2 kg to 0.2 kg","loi":{"vi":"Cách này lấy khối lượng cũ trừ đi 4 thay vì chia đều cho số túi mới. Hãy thử nhân ngược kết quả lúc sau với 8 túi.","en":"This subtracts 4 instead of dividing equally among the new number of bags. Multiply the new mass back by 8 bags to check."}}],
          {"vi":"Chia vào 4 túi: 16,8 : 4 = 4,2 kg mỗi túi. Chia vào 8 túi: 16,8 : 8 = 2,1 kg mỗi túi.","en":"Into 4 bags: 16.8 ÷ 4 = 4.2 kg per bag. Into 8 bags: 16.8 ÷ 8 = 2.1 kg per bag."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);

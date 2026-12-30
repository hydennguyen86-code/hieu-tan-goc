/* Bộ luyện Toán 5 trong đời thực, phần 1: 16 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan5-ung-dung.test.js.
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
    'dong-ho': function (h) {
      var n = h.mat.length, R = 80, s = '', most = 1;
      h.mat.forEach(function (m, i) {
        var cx = n === 1 ? 200 : 103 + i * 194, cy = 96, k, at = function (r, t) { t *= Math.PI / 30; return [cx + r * Math.sin(t), cy - r * Math.cos(t)]; }, p, e;
        s += dot(cx, cy, R, '#ffffff', ' data-face="' + i + '"');
        for (k = 0; k < 60; k += 1) { p = at(R - 2, k); e = at(R - (k % 5 ? 6 : 11), k); s += ln(p[0], p[1], e[0], e[1], k % 5 ? LINE : INK, k % 5 ? 1 : 3); }
        for (k = 1; k <= 12; k++) { p = at(R - 24, k * 5); s += tx(p[0], p[1] + 7, String(k)); }
        p = at(28, (m.gio % 12) * 5 + m.phut / 12); s += ln(cx, cy, p[0], p[1], INK, 7, ' data-hand="hour"');
        p = at(44, m.phut); s += ln(cx, cy, p[0], p[1], BLUE, 4, ' data-hand="minute"') + '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>';
        s += label(cx, 204, m.nhan, n === 1 ? 34 : 17); most = Math.max(most, rows(m.nhan, n === 1 ? 34 : 17));
      });
      return [198 + most * 23, s];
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
    'luoi': function (h) {
      var c = Math.min(36, Math.floor(360 / h.dong[0].length)), x0 = 200 - h.dong[0].length * c / 2, s = '';
      h.dong.forEach(function (d, r) { d.split('').forEach(function (ch, k) {
        var x = x0 + k * c, y = 14 + r * c;
        s += box(x, y, c, c, ch === '#' ? '#86efac' : '#ffffff', LINE, 0, ' data-cell="' + ch + '"');
        if (ch === 'n') s += poly([[x, y + c], [x + c, y + c], [x + c, y]], '#86efac');
      }); });
      return [28 + h.dong.length * c, s];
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

  /** at: chỗ của đáp án đúng (0–3); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: dùng toán vào việc thật hằng ngày.', en: 'Two questions per skill: using maths in everyday life.' };

  KL.toan5UngDung1Drills = [
    {
      id: "toan5-ud-so-va-do-luong", title: {"vi":"Toán 5 · Số thập phân, diện tích và bản đồ trong đời thực","en":"Maths 5 · Decimals, area and maps in real life"}, goal: GOAL,
      levels: [
        lv("m5-dc-place", "Hàng của số thập phân", "Decimal places"),
        lv("m5-dc-cmp", "So sánh số thập phân", "Comparing decimals"),
        lv("m5-dc-apply", "Số thập phân trong đời sống", "Decimals in daily life"),
        lv("m5-au-units", "Đổi m², ha, km²", "Converting m², ha and km²"),
        lv("m5-au-calc", "Tính và so sánh diện tích", "Working out and comparing areas"),
        lv("m5-au-apply", "Diện tích trong đời sống", "Areas in daily life"),
        lv("m5-sc-real", "Từ bản đồ ra độ dài thật", "From the map to real lengths"),
        lv("m5-sc-draw", "Từ độ dài thật ra bản đồ", "From real lengths to the map")
      ],
      questions: [
        q("m5-dc-place-tt1", "m5-decimals", 1,
          {"vi":"Điểm M trên tia số chỉ chiều cao một cây bưởi non, tính bằng mét (giả sử). Cây bưởi non cao bao nhiêu mét?","en":"Point M on the number line shows the height of a young pomelo tree in metres (assumed). How tall is the tree?"},
          {"vi":"1,4 m","en":"1.4 m"},
          [{"vi":"1,04 m","en":"1.04 m","loi":{"vi":"Số này đặt chữ số 4 ở hàng phần trăm. Con đếm xem từ 1 đến 2 được chia thành mấy phần bằng nhau.","en":"This puts 4 in the hundredths place. Count how many equal parts lie between 1 and 2."}},
            {"vi":"0,14 m","en":"0.14 m","loi":{"vi":"Số này chưa tính phần nguyên trước vạch 1. Con nhìn xem điểm M đứng sau vạch số nguyên nào.","en":"This misses the whole part past 1. Check which whole-number mark point M stands after."}},
            {"vi":"1,6 m","en":"1.6 m","loi":{"vi":"Cách đếm này đi ngược từ vạch 2 sang trái. Con đếm từ vạch 1 sang phải tới điểm M nhé.","en":"This counts backward from 2 to the left. Count forward from 1 to the right to reach M."}}],
          {"vi":"Từ 1 đến 2 chia thành 10 phần bằng nhau, mỗi vạch nhỏ là 0,1 m. Điểm M ở vạch thứ 4 sau số 1 nên cao 1,4 m.","en":"From 1 to 2 is split into 10 equal parts, so each tick is 0.1 m. Point M is 4 ticks past 1, giving 1.4 m."},
          {"loai":"truc","tu":0,"den":2,"chia":10,"diem":[{"vach":14,"nhan":{"vi":"M","en":"M"}}],"alt":{"vi":"Tia số từ 0 đến 2, mỗi đơn vị chia 10 phần bằng nhau. Điểm M nằm ở vạch nhỏ thứ tư sau vạch số 1.","en":"Number line from 0 to 2 with each unit split into 10 equal parts. Point M is at the fourth tick after 1."}}),
        q("m5-dc-place-tt2", "m5-decimals", 3,
          {"vi":"Đo bề ngang khung cửa sổ được 3 m 6 cm (giả sử), Hùng viết gọn thành 3,6 m. Hùng làm sai ở đâu?","en":"Measuring a window frame at 3 m 6 cm (assumed), Hung wrote 3.6 m. What mistake did Hung make?"},
          {"vi":"Viết 6 cm vào hàng phần mười thay vì hàng phần trăm","en":"Put 6 cm in the tenths place instead of hundredths"},
          [{"vi":"Chưa đổi 3 m sang xăng-ti-mét trước khi viết dấu phẩy","en":"Did not convert 3 m to centimetres before writing","loi":{"vi":"Phần nguyên là 3 m đã đúng đơn vị mét. Con thử đổi riêng 6 cm ra phân số thập phân của mét xem.","en":"The whole part 3 m is already in metres. Convert 6 cm alone into a decimal fraction of a metre."}},
            {"vi":"Đặt dấu phẩy trước chữ số 3 nên thiếu phần nguyên","en":"Placed the decimal point before 3 so units are missing","loi":{"vi":"Số đo có 3 mét nguyên nên 3 phải đứng trước dấu phẩy. Con kiểm tra lại vị trí của 6 cm sau dấu phẩy.","en":"There are 3 whole metres so 3 belongs before the point. Check where 6 cm goes after the point."}},
            {"vi":"Cần viết thêm hai chữ số 0 ngay sau dấu phẩy","en":"Needed two zeros right after the decimal point","loi":{"vi":"Thêm hai chữ số 0 sẽ đưa 6 sang hàng phần nghìn (mi-li-mét). Con nhớ lại 1 m bằng bao nhiêu xăng-ti-mét nhé.","en":"Two zeros would place 6 in the thousandths place. Recall how many centimetres make 1 metre."}}],
          {"vi":"Vì 1 cm = 1/100 m nên 6 cm = 6/100 m, chữ số 6 ở hàng phần trăm và hàng phần mười là 0. Đúng phải là 3,06 m.","en":"Since 1 cm = 1/100 m, 6 cm = 6/100 m, so 6 goes in the hundredths place with 0 in tenths. It should be 3.06 m."}),
        q("m5-dc-cmp-tt1", "m5-decimals", 0,
          {"vi":"Tia số ghi lượng nước (lít) trong bình A và bình B (giả sử). Bình C chứa 0,68 lít nước. So với bình A, bình C chứa thế nào?","en":"The number line shows water in bottles A and B in litres (assumed). Bottle C holds 0.68 L. How does C compare to A?"},
          {"vi":"Bình C chứa ít hơn bình A","en":"Bottle C holds less than bottle A"},
          [{"vi":"Bình C chứa nhiều hơn bình A","en":"Bottle C holds more than bottle A","loi":{"vi":"Cách này so 68 với 7 mà quên cùng hàng thập phân. Con viết lượng nước bình A thêm một chữ số 0 ở cuối rồi so.","en":"This compares 68 with 7 without matching places. Add a trailing zero to bottle A's amount and compare."}},
            {"vi":"Bình C chứa nhiều hơn bình B","en":"Bottle C holds more than bottle B","loi":{"vi":"Bình B đứng sau vạch 1 nên đã hơn 1 lít. Con so phần nguyên của hai số trước khi so phần thập phân nhé.","en":"Bottle B is past 1 so it holds over 1 litre. Compare the whole-number parts first."}},
            {"vi":"Bình C chứa bằng đúng bình A","en":"Bottle C holds the same as bottle A","loi":{"vi":"Hai số này khác nhau ở hàng phần mười. Con đọc đúng vị trí điểm A trên tia số rồi so từng hàng từ trái sang.","en":"These two numbers differ in the tenths place. Read point A on the line and compare place by place."}}],
          {"vi":"Điểm A ở vạch thứ 7 sau 0 nên bình A chứa 0,7 lít = 0,70 lít. Vì 0,68 bé hơn 0,70 nên bình C chứa ít hơn bình A.","en":"Point A is 7 ticks past 0, so bottle A has 0.7 L = 0.70 L. Since 0.68 is less than 0.70, bottle C holds less than A."},
          {"loai":"truc","tu":0,"den":2,"chia":10,"diem":[{"vach":7,"nhan":{"vi":"A","en":"A"}},{"vach":13,"nhan":{"vi":"B","en":"B"}}],"alt":{"vi":"Tia số từ 0 đến 2, mỗi đơn vị chia 10 phần bằng nhau. Điểm A ở vạch nhỏ thứ 7 sau 0; điểm B ở vạch nhỏ thứ 3 sau 1.","en":"Number line from 0 to 2 with 10 equal parts per unit. Point A is at tick 7 after 0; point B is at tick 3 after 1."}}),
        q("m5-dc-cmp-tt2", "m5-decimals", 2,
          {"vi":"Hoa cắt sợi ruy-băng dài 3/4 m, còn Vy cắt sợi dài 0,72 m để gói quà (giả sử). Sợi ruy-băng của bạn nào dài hơn?","en":"Hoa cut a 3/4 m ribbon and Vy cut a 0.72 m ribbon for gifts (assumed). Whose ribbon is longer?"},
          {"vi":"Sợi của Hoa dài hơn","en":"Hoa's ribbon is longer"},
          [{"vi":"Sợi của Vy dài hơn","en":"Vy's ribbon is longer","loi":{"vi":"Cách này chưa đổi 3/4 về phân số có mẫu 100. Con nhân cả tử và mẫu của 3/4 với 25 rồi so nhé.","en":"This has not converted 3/4 to hundredths. Multiply top and bottom of 3/4 by 25 and compare."}},
            {"vi":"Hai sợi dài bằng nhau","en":"Both ribbons are equal","loi":{"vi":"Đổi 3/4 sang số thập phân sẽ thấy hàng phần trăm khác nhau. Con viết 3/4 thành phần trăm rồi so với 0,72.","en":"Converting 3/4 to a decimal shows a different hundredths digit. Rewrite 3/4 as hundredths and compare."}},
            {"vi":"Không thể so sánh hai số khác dạng","en":"Cannot compare two different forms","loi":{"vi":"Phân số có thể đổi sang số thập phân rồi so sánh bình thường. Con đưa 3/4 về mẫu 100 trước nhé.","en":"Fractions can be turned into decimals to compare. Change 3/4 to a fraction with denominator 100 first."}}],
          {"vi":"Đổi 3/4 = 75/100 = 0,75 m. Vì 0,75 lớn hơn 0,72 nên sợi ruy-băng của Hoa dài hơn.","en":"Convert 3/4 = 75/100 = 0.75 m. Since 0.75 is greater than 0.72, Hoa's ribbon is longer."}),
        q("m5-dc-apply-tt1", "m5-decimals", 2,
          {"vi":"Bảng ghi thời gian chạy 60 m của bốn bạn trong hội khoẻ (giả sử). Bạn nào chạy nhanh nhất?","en":"The table shows 60 m sprint times for four students at sports day (assumed). Who ran the fastest?"},
          {"vi":"Khôi","en":"Khoi"},
          [{"vi":"Linh","en":"Linh","loi":{"vi":"Cách này nghĩ 9 bé hơn 75 nên chọn nhầm. Con thêm chữ số 0 vào cuối 10,9 rồi so hàng phần mười nhé.","en":"This compares 9 with 75 directly. Add a trailing zero to 10.9 and compare the tenths place."}},
            {"vi":"Hà","en":"Ha","loi":{"vi":"Số này lớn nhất trong bảng, nghĩa là hết nhiều thời gian nhất. Chạy nhanh nhất là hết ít thời gian nhất.","en":"This is the largest time in the table, meaning the slowest run. The fastest runner takes the least time."}},
            {"vi":"Phúc","en":"Phuc","loi":{"vi":"Chữ số 0 ở hàng phần mười dễ gây nhầm, nhưng phần nguyên đã lớn hơn 10. Con so phần nguyên trước nhé.","en":"The 0 in tenths can trick you, but the whole part is over 10. Compare the whole parts first."}}],
          {"vi":"Xếp từ ít đến nhiều thời gian: 10,75; 10,90; 11,05; 11,20 giây. Hết ít thời gian nhất là nhanh nhất nên Khôi nhanh nhất.","en":"From shortest to longest time: 10.75, 10.90, 11.05, 11.20 s. The shortest time is fastest, so Khoi ran fastest."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Thời gian","en":"Time"}],"hang":[["Hà",{"vi":"11,2 giây","en":"11.2 s"}],["Khôi",{"vi":"10,75 giây","en":"10.75 s"}],["Linh",{"vi":"10,9 giây","en":"10.9 s"}],["Phúc",{"vi":"11,05 giây","en":"11.05 s"}]],"alt":{"vi":"Bảng thời gian chạy 60 m: Hà 11,2 giây, Khôi 10,75 giây, Linh 10,9 giây, Phúc 11,05 giây.","en":"Table of 60 m run times: Ha 11.2 s, Khoi 10.75 s, Linh 10.9 s, Phuc 11.05 s."}}),
        q("m5-dc-apply-tt2", "m5-decimals", 0,
          {"vi":"Cửa hàng có ba túi đậu đồng giá 45 000 đồng: đậu xanh 1,65 kg, đậu đen 1,7 kg và đậu đỏ 1,68 kg (giả sử). Túi nào nặng nhất?","en":"Three bean bags cost 45 000 VND each: mung 1.65 kg, black 1.7 kg, and red 1.68 kg (assumed). Which bag is heaviest?"},
          {"vi":"Túi đậu đen","en":"Black bean bag"},
          [{"vi":"Túi đậu đỏ","en":"Red bean bag","loi":{"vi":"Cách này so 68 với 7 mà chưa viết cùng số chữ số sau dấu phẩy. Con so hàng phần mười trước nhé.","en":"This compares 68 with 7 without matching decimal places. Compare the tenths digit first."}},
            {"vi":"Túi đậu xanh","en":"Mung bean bag","loi":{"vi":"Số 1,65 có hai chữ số sau dấu phẩy nhưng hàng phần mười vẫn nhỏ hơn 7. Con thêm 0 vào cuối 1,7 rồi so.","en":"1.65 has two decimal digits, yet its tenths digit is less than 7. Add a zero to 1.7 and compare."}},
            {"vi":"Ba túi nặng như nhau","en":"All three weigh equally","loi":{"vi":"Giá 45 000 đồng chỉ là thông tin thêm, không quyết định cân nặng. Con so ba số đo ki-lô-gam với nhau nhé.","en":"The 45 000 VND price is extra information and does not decide weight. Compare the three kilogram amounts."}}],
          {"vi":"Viết cùng hai chữ số sau dấu phẩy: 1,70 kg lớn hơn 1,68 kg và 1,65 kg. Giá tiền là dữ kiện thừa, nên túi đậu đen nặng nhất.","en":"With two decimal places, 1.70 kg is greater than 1.68 kg and 1.65 kg. The price is extra, so black beans are heaviest."}),
        q("m5-au-units-tt1", "m5-area-units", 3,
          {"vi":"Một công viên cây xanh ở khu dân cư rộng 4,5 ha (giả sử). Công viên đó rộng bao nhiêu mét vuông?","en":"A neighbourhood green park has an area of 4.5 ha (assumed). What is its area in square metres?"},
          {"vi":"45 000 m²","en":"45 000 m²"},
          [{"vi":"4 500 m²","en":"4 500 m²","loi":{"vi":"Số này đổi theo mức 1 ha bằng 1 000 m². Con nhớ hình vuông 1 ha có cạnh 100 m nên diện tích lớn hơn.","en":"This uses 1 ha = 1 000 m². Recall a 1 ha square has 100 m sides, so its area is larger."}},
            {"vi":"450 m²","en":"450 m²","loi":{"vi":"Số này nhân với 100 thay vì đổi hai bậc diện tích. Con tính 100 × 100 xem 1 ha bằng bao nhiêu m².","en":"This multiplies by 100 instead of two area steps. Compute 100 × 100 to find m² in 1 ha."}},
            {"vi":"450 000 m²","en":"450 000 m²","loi":{"vi":"Số này nhân thừa một lần 10 khi bỏ dấu phẩy. Con thử lấy 4 × 10 000 và 0,5 × 10 000 rồi cộng lại.","en":"This multiplies by an extra 10 after removing the decimal point. Add 4 × 10 000 and 0.5 × 10 000."}}],
          {"vi":"Vì 1 ha = 10 000 m² nên 4,5 ha = 4,5 × 10 000 = 45 000 m².","en":"Since 1 ha = 10 000 m², 4.5 ha = 4.5 × 10 000 = 45 000 m²."}),
        q("m5-au-units-tt2", "m5-area-units", 1,
          {"vi":"Quang đổi 3 ha 40 m² ra mét vuông theo các bước trong hình. Quang làm sai ở chỗ nào?","en":"Quang converted 3 ha 40 m² into square metres using the steps shown. Where did Quang go wrong?"},
          {"vi":"Đổi 1 ha thành 1 000 m² thay vì 10 000 m²","en":"Converted 1 ha to 1 000 m² instead of 10 000 m²"},
          [{"vi":"Cộng thêm 40 m² thay vì trừ bớt 40 m²","en":"Added 40 m² instead of subtracting 40 m²","loi":{"vi":"Gộp phần ha đã đổi với 40 m² phải dùng phép cộng là đúng. Con kiểm tra lại số mét vuông ứng với 3 ha.","en":"Adding 40 m² to the converted hectares is right. Check how many square metres equal 3 ha."}},
            {"vi":"Chưa đổi 40 m² sang đơn vị đề-xi-mét vuông","en":"Did not convert 40 m² into square decimetres","loi":{"vi":"Đề bài hỏi kết quả theo mét vuông nên giữ nguyên 40 m² là đúng. Con xem lại phép đổi từ héc-ta sang mét vuông.","en":"The question asks for square metres, so keeping 40 m² is right. Recheck the hectare conversion."}},
            {"vi":"Không nhân 3 000 m² với 40 m² để ra diện tích","en":"Did not multiply 3 000 m² by 40 m²","loi":{"vi":"Hai phần diện tích gộp lại thì cộng, không nhân. Con nhớ lại 1 ha bằng bao nhiêu mét vuông nhé.","en":"Two area parts are added, not multiplied. Recall how many square metres make 1 hectare."}}],
          {"vi":"Vì 1 ha = 10 000 m² nên 3 ha = 30 000 m², không phải 3 000 m². Đổi đúng được 30 000 + 40 = 30 040 m².","en":"Since 1 ha = 10 000 m², 3 ha = 30 000 m², not 3 000 m². The right result is 30 000 + 40 = 30 040 m²."},
          {"loai":"day","o":[{"vi":"Đổi 3 ha = 3 000 m²","en":"Convert 3 ha = 3 000 m²"},{"vi":"Cộng thêm 40 m²","en":"Add 40 m²"},{"vi":"Kết quả: 3 040 m²","en":"Result: 3 040 m²"}],"alt":{"vi":"Ba bước giải của Quang: Đổi 3 ha = 3 000 m² → Cộng thêm 40 m² → Kết quả: 3 040 m².","en":"Quang's three steps: Convert 3 ha = 3 000 m² → Add 40 m² → Result: 3 040 m²."}}),
        q("m5-au-calc-tt1", "m5-area-units", 1,
          {"vi":"Sơ đồ vườn cây ăn quả vẽ trên lưới ô vuông (giả sử), mỗi ô tô màu ứng với 2 000 m². Phần vườn tô màu rộng bao nhiêu héc-ta?","en":"An orchard map is shown on a grid (assumed), with each shaded square equal to 2 000 m². How many hectares is the shaded part?"},
          {"vi":"3 ha","en":"3 ha"},
          [{"vi":"30 ha","en":"30 ha","loi":{"vi":"Số này chia tổng mét vuông cho 1 000 thay vì 10 000. Con nhớ lại 1 ha gồm bao nhiêu mét vuông nhé.","en":"This divides total square metres by 1 000 instead of 10 000. Recall how many m² make 1 ha."}},
            {"vi":"4 ha","en":"4 ha","loi":{"vi":"Cách này đếm luôn cả các ô trắng chưa tô màu. Con chỉ đếm số ô đã tô màu rồi nhân 2 000 m².","en":"This counts the unshaded squares too. Count only the shaded squares, then multiply by 2 000 m²."}},
            {"vi":"0,3 ha","en":"0.3 ha","loi":{"vi":"Số này chia nhầm cho 100 000 nên bị giảm 10 lần. Con đếm số ô tô màu rồi chia tổng m² cho 10 000.","en":"This divides by 100 000 by mistake. Count the shaded squares and divide the total m² by 10 000."}}],
          {"vi":"Có 15 ô tô màu, diện tích là 15 × 2 000 = 30 000 m². Đổi 30 000 : 10 000 = 3 ha.","en":"There are 15 shaded squares, giving 15 × 2 000 = 30 000 m². Converting gives 30 000 ÷ 10 000 = 3 ha."},
          {"loai":"luoi","dong":["#####","#####","#####","....."],"alt":{"vi":"Lưới 4 hàng, mỗi hàng 5 ô vuông: 3 hàng đầu tô màu kín (15 ô), hàng cuối để trắng (5 ô).","en":"A 4-by-5 square grid: the top 3 rows are fully shaded (15 squares) and the bottom row is blank (5 squares)."}}),
        q("m5-au-calc-tt2", "m5-area-units", 3,
          {"vi":"Bảng ghi diện tích mặt nước của bốn hồ trong khu du lịch (giả sử). Hồ nào rộng nhất?","en":"The table lists the surface areas of four lakes in a park (assumed). Which lake is the largest?"},
          {"vi":"Hồ Gió","en":"Gio Lake"},
          [{"vi":"Hồ Mây","en":"May Lake","loi":{"vi":"Cách này so thẳng số 92 với 1,05 mà chưa đổi cùng đơn vị. Con đổi tất cả số đo ra héc-ta rồi so nhé.","en":"This compares 92 directly with 1.05 without matching units. Convert all areas to hectares first."}},
            {"vi":"Hồ Xanh","en":"Xanh Lake","loi":{"vi":"Đổi 0,8 km² sang héc-ta chỉ nhân với 100, không nhân 1 000. Con đổi cả hai số km² sang ha rồi so lại.","en":"Converting 0.8 km² to hectares multiplies by 100, not 1 000. Convert both km² values to ha and compare."}},
            {"vi":"Hồ Trắng","en":"Trang Lake","loi":{"vi":"Số 75 lớn hơn 0,8 và 1,05 nhưng đang đo bằng héc-ta. Con đổi các số km² sang ha để cùng đơn vị nhé.","en":"75 is larger than 0.8 and 1.05, but it is in hectares. Convert the km² values to ha to compare."}}],
          {"vi":"Đổi ra héc-ta: Hồ Xanh 0,8 × 100 = 80 ha; Hồ Gió 1,05 × 100 = 105 ha. Trong bốn hồ, 105 ha lớn nhất nên Hồ Gió rộng nhất.","en":"In hectares: Xanh is 80 ha and Gio is 105 ha. Among the four lakes, 105 ha is the largest, so Gio Lake is biggest."},
          {"loai":"bang","cot":[{"vi":"Hồ","en":"Lake"},{"vi":"Diện tích","en":"Area"}],"hang":[[{"vi":"Hồ Xanh","en":"Xanh Lake"},{"vi":"0,8 km²","en":"0.8 km²"}],[{"vi":"Hồ Trắng","en":"Trang Lake"},"75 ha"],[{"vi":"Hồ Mây","en":"May Lake"},"92 ha"],[{"vi":"Hồ Gió","en":"Gio Lake"},{"vi":"1,05 km²","en":"1.05 km²"}]],"alt":{"vi":"Bảng diện tích bốn hồ: Hồ Xanh 0,8 km², Hồ Trắng 75 ha, Hồ Mây 92 ha, Hồ Gió 1,05 km².","en":"Table of four lake areas: Xanh Lake 0.8 km², Trang Lake 75 ha, May Lake 92 ha, Gio Lake 1.05 km²."}}),
        q("m5-au-apply-tt1", "m5-area-units", 0,
          {"vi":"Biểu đồ ghi diện tích rừng trồng mới ở bốn xã (giả sử). Tổng diện tích rừng trồng mới của cả bốn xã là bao nhiêu ki-lô-mét vuông?","en":"The chart shows newly planted forest areas in four communes (assumed). What is the total area in square kilometres?"},
          {"vi":"1,5 km²","en":"1.5 km²"},
          [{"vi":"15 km²","en":"15 km²","loi":{"vi":"Số này chia tổng héc-ta cho 10 thay vì 100. Con nhớ lại 1 km² gồm bao nhiêu héc-ta nhé.","en":"This divides total hectares by 10 instead of 100. Recall how many hectares make 1 km²."}},
            {"vi":"0,15 km²","en":"0.15 km²","loi":{"vi":"Số này chia tổng héc-ta cho 1 000. Từ héc-ta lên ki-lô-mét vuông chỉ có một bậc diện tích là chia 100.","en":"This divides total hectares by 1 000. Converting ha to km² is one area step, so divide by 100."}},
            {"vi":"150 km²","en":"150 km²","loi":{"vi":"Số 150 là tổng tính theo héc-ta, chưa đổi sang ki-lô-mét vuông. Con chia tổng đó cho 100 để đổi đơn vị.","en":"150 is the total in hectares, not square kilometres. Divide that total by 100 to convert."}}],
          {"vi":"Tổng diện tích là 35 + 45 + 30 + 40 = 150 ha. Đổi 150 : 100 = 1,5 km².","en":"The total area is 35 + 45 + 30 + 40 = 150 ha. Dividing by 100 gives 1.5 km²."},
          {"loai":"cot","donVi":{"vi":"ha","en":"ha"},"vach":5,"cot":[{"so":35,"nhan":{"vi":"Xã A","en":"A"}},{"so":45,"nhan":{"vi":"Xã B","en":"B"}},{"so":30,"nhan":{"vi":"Xã C","en":"C"}},{"so":40,"nhan":{"vi":"Xã D","en":"D"}}],"alt":{"vi":"Biểu đồ cột đơn vị ha, mỗi vạch 5 ha: Xã A 35 ha, Xã B 45 ha, Xã C 30 ha, Xã D 40 ha.","en":"Bar chart in hectares with 5 ha per tick: A 35 ha, B 45 ha, C 30 ha, D 40 ha."}}),
        q("m5-au-apply-tt2", "m5-area-units", 2,
          {"vi":"Một sân vận động hình chữ nhật dài 100 m, rộng 80 m, quanh sân có 16 cột đèn (giả sử). Sân rộng bao nhiêu héc-ta?","en":"A rectangular stadium field is 100 m long and 80 m wide, with 16 light poles around it (assumed). What is its area in hectares?"},
          {"vi":"0,8 ha","en":"0.8 ha"},
          [{"vi":"8 ha","en":"8 ha","loi":{"vi":"Số này chia diện tích mét vuông cho 1 000 thay vì 10 000. Con kiểm tra lại số chữ số 0 của 1 ha nhé.","en":"This divides the area in m² by 1 000 instead of 10 000. Check how many zeros are in 1 ha."}},
            {"vi":"80 ha","en":"80 ha","loi":{"vi":"Số này chia cho 100 như đổi độ dài. Muốn đổi mét vuông sang héc-ta, con chia cho 10 000.","en":"This divides by 100 like length units. To convert square metres to hectares, divide by 10 000."}},
            {"vi":"0,08 ha","en":"0.08 ha","loi":{"vi":"Số này chia nhầm cho 100 000 nên nhỏ hơn 10 lần. Con tính 100 × 80 trước rồi chia cho 10 000.","en":"This divides by 100 000 by mistake. Multiply 100 × 80 first, then divide by 10 000."}}],
          {"vi":"Số cột đèn là dữ kiện thừa. Diện tích sân là 100 × 80 = 8 000 m². Đổi 8 000 : 10 000 = 0,8 ha.","en":"The 16 poles are extra information. Field area is 100 × 80 = 8 000 m², which is 8 000 ÷ 10 000 = 0.8 ha."}),
        q("m5-sc-real-tt1", "m5-map-scale", 2,
          {"vi":"Trên bản đồ tỉ lệ 1 : 15 000 (giả sử), đường từ cổng tới hồ đo bằng thước như hình. Ngoài thực tế, đường đó dài bao nhiêu mét?","en":"On a 1 : 15 000 map (assumed), the path from the gate to the lake is measured on the ruler. How long is it in metres?"},
          {"vi":"900 m","en":"900 m"},
          [{"vi":"90 m","en":"90 m","loi":{"vi":"Số này chia cho 1 000 thay vì 100 khi đổi xăng-ti-mét ra mét. Con nhớ 1 m = 100 cm rồi đổi lại nhé.","en":"This divides by 1 000 instead of 100 when converting cm to m. Remember 1 m = 100 cm and retry."}},
            {"vi":"9 000 m","en":"9 000 m","loi":{"vi":"Số này mới chia cho 10 sau khi nhân với 15 000. Đổi từ xăng-ti-mét sang mét phải chia cho 100.","en":"This only divides by 10 after multiplying by 15 000. Divide centimetres by 100 to get metres."}},
            {"vi":"2 500 m","en":"2 500 m","loi":{"vi":"Cách này lấy 15 000 chia cho 6. Tìm độ dài thật phải nhân số xăng-ti-mét đo được với mẫu tỉ lệ.","en":"This divides 15 000 by 6. To find real length, multiply the measured centimetres by the scale number."}}],
          {"vi":"Trên thước đoạn đường dài 6 cm. Độ dài thật là 6 × 15 000 = 90 000 cm = 900 m.","en":"The ruler shows 6 cm. Real length is 6 × 15 000 = 90 000 cm = 900 m."},
          {"loai":"thuoc","dai":10,"tu":0,"den":6,"nhan":{"vi":"Đường tới hồ","en":"Path to lake"},"alt":{"vi":"Thước dài 10 cm, đoạn đường tới hồ đặt từ vạch 0 cm đến vạch 6 cm.","en":"A 10 cm ruler with the path to the lake running from 0 cm to 6 cm."}}),
        q("m5-sc-real-tt2", "m5-map-scale", 0,
          {"vi":"Trên bản đồ khu phố (giả sử), đoạn thẳng từ thư viện đến hiệu sách dài 7 cm. Muốn tính độ dài thật, con còn thiếu thông tin nào?","en":"On a neighbourhood map (assumed), the straight line from the library to the bookstore is 7 cm. What else is needed to find the real length?"},
          {"vi":"Tỉ lệ của bản đồ","en":"The map scale"},
          [{"vi":"Chiều rộng tờ giấy bản đồ","en":"Width of the map sheet","loi":{"vi":"Cỡ giấy không cho biết 1 cm trên bản đồ ứng với bao nhiêu ngoài đời. Con nhớ lại công thức tính độ dài thật.","en":"Paper size does not tell how much real distance 1 cm represents. Recall the real-length formula."}},
            {"vi":"Số ngã tư trên con đường","en":"Number of crossroads","loi":{"vi":"Số ngã tư không giúp đổi 7 cm ra mét. Con cần biết bản đồ này thu nhỏ thực tế bao nhiêu lần.","en":"The number of crossroads cannot convert 7 cm to metres. You need to know how much the map shrinks reality."}},
            {"vi":"Tên con phố có hiệu sách","en":"Street name of the bookstore","loi":{"vi":"Tên phố không chứa số đo để tính toán. Con tìm thông tin thường ghi ở góc bản đồ dưới dạng 1 : n.","en":"A street name gives no measurement. Look for the information printed in a map corner as 1 : n."}}],
          {"vi":"Muốn tìm độ dài thật, ta lấy độ dài trên bản đồ nhân với mẫu số của tỉ lệ bản đồ, nên còn thiếu tỉ lệ bản đồ.","en":"To find real length, multiply the map length by the scale denominator, so the map scale is missing."}),
        q("m5-sc-draw-tt1", "m5-map-scale", 3,
          {"vi":"Sân tập dài 160 m (giả sử). Hùng tính độ dài vẽ theo tỉ lệ 1 : 2 000 như trong hình. Hùng làm sai ở đâu?","en":"A field is 160 m long (assumed). Hung found the drawing length at scale 1 : 2 000 as shown. What is Hung's mistake?"},
          {"vi":"Quên đổi 160 m sang xăng-ti-mét trước khi chia","en":"Forgot to convert 160 m to centimetres first"},
          [{"vi":"Chia cho 2 000 thay vì nhân với 2 000","en":"Divided by 2 000 instead of multiplying","loi":{"vi":"Tìm độ dài trên giấy thì chia cho mẫu tỉ lệ là đúng. Con cầm thước xem 0,08 cm dài chừng nào, có hợp với sân tập không.","en":"Dividing by the scale number is right for a drawing. Look at a ruler: does 0.08 cm look right for this field?"}},
            {"vi":"Không đổi 160 m sang ki-lô-mét trước khi chia","en":"Did not convert 160 m to kilometres first","loi":{"vi":"Đổi sang ki-lô-mét thì số còn nhỏ hơn nữa. Con nghĩ xem thước kẻ dùng để vẽ trên giấy đo bằng đơn vị nào.","en":"Kilometres would make the number even smaller. Think about which unit your drawing ruler uses."}},
            {"vi":"Tính sai kết quả phép chia 160 cho 2 000","en":"Miscalculated 160 divided by 2 000","loi":{"vi":"160 : 2 000 = 0,08 là đúng. Con xem số bị chia và kết quả trong hình có cùng một đơn vị không.","en":"160 ÷ 2 000 = 0.08 is right. See whether the starting number and the result in the picture use the same unit."}}],
          {"vi":"Phải đổi 160 m = 16 000 cm trước rồi mới chia cho 2 000 để được 8 cm trên giấy.","en":"First convert 160 m = 16 000 cm, then divide by 2 000 to get 8 cm on paper."},
          {"loai":"day","o":[{"vi":"Giữ nguyên 160 m","en":"Keep 160 m as is"},{"vi":"Lấy 160 : 2 000","en":"Compute 160 : 2 000"},{"vi":"Vẽ đoạn 0,08 cm","en":"Draw 0.08 cm"}],"alt":{"vi":"Ba bước làm của Hùng: Giữ nguyên 160 m → Lấy 160 : 2 000 → Vẽ đoạn 0,08 cm.","en":"Hung's three steps: Keep 160 m as is → Compute 160 : 2 000 → Draw 0.08 cm."}}),
        q("m5-sc-draw-tt2", "m5-map-scale", 1,
          {"vi":"Cần vẽ con đường dài 450 m (giả sử) lên khung giấy dài tối đa 12 cm. Trong bảng, tỉ lệ nào vẽ vừa khung mà nét vẽ dài nhất?","en":"A 450 m road (assumed) must fit inside a 12 cm frame. Which scale in the table fits while making the drawing longest?"},
          {"vi":"Tỉ lệ C","en":"Scale C"},
          [{"vi":"Tỉ lệ A","en":"Scale A","loi":{"vi":"Chia 45 000 cm cho 1 000 ra đoạn vẽ dài vượt xa khung 12 cm. Con thử các tỉ lệ có mẫu số lớn hơn nhé.","en":"Dividing 45 000 cm by 1 000 gives a line far longer than 12 cm. Try larger scale numbers."}},
            {"vi":"Tỉ lệ B","en":"Scale B","loi":{"vi":"Đổi 450 m ra cm rồi chia 2 500 vẫn dài hơn 12 cm nên không vừa khung. Con kiểm tra kết quả chia với 5 000.","en":"Converting 450 m to cm and dividing by 2 500 still exceeds 12 cm. Try dividing by 5 000."}},
            {"vi":"Tỉ lệ D","en":"Scale D","loi":{"vi":"Tỉ lệ này vẽ vừa nhưng đường vẽ ngắn hơn mức lớn nhất có thể. Con xem có tỉ lệ nào lớn hơn mà vẫn dưới 12 cm không.","en":"This fits, but the drawn line is shorter than the longest possible. Check if a larger scale still fits under 12 cm."}}],
          {"vi":"Đổi 450 m = 45 000 cm. Chia cho 5 000 được 9 cm ≤ 12 cm; chia 2 500 ra 18 cm (quá khung), chia 10 000 chỉ 4,5 cm. Vậy chọn C.","en":"450 m = 45 000 cm. Dividing by 5 000 gives 9 cm ≤ 12 cm; 2 500 gives 18 cm (too long) and 10 000 gives 4.5 cm. Choose C."},
          {"loai":"bang","cot":[{"vi":"Mã","en":"Code"},{"vi":"Tỉ lệ","en":"Scale"}],"hang":[["A","1 : 1 000"],["B","1 : 2 500"],["C","1 : 5 000"],["D","1 : 10 000"]],"alt":{"vi":"Bảng bốn tỉ lệ: A là 1 : 1 000, B là 1 : 2 500, C là 1 : 5 000, D là 1 : 10 000.","en":"Table of four scales: A 1 : 1 000, B 1 : 2 500, C 1 : 5 000, D 1 : 10 000."}})
      ]
    },
    {
      id: "toan5-ud-ti-so-thoi-gian", title: {"vi":"Toán 5 · Tỉ số, thời gian và vận tốc trong đời thực","en":"Maths 5 · Ratios, time and speed in real life"}, goal: GOAL,
      levels: [
        lv("m5-dr-solve", "Tìm hai số khi biết hiệu và tỉ số", "Finding two numbers from difference and ratio"),
        lv("m5-dr-apply", "Dùng hiệu và tỉ số", "Using difference and ratio"),
        lv("m5-ca-keys", "Bấm máy tính cầm tay", "Pressing calculator keys"),
        lv("m5-ca-check", "Kiểm kết quả trên màn hình", "Checking the screen"),
        lv("m5-tc-mul", "Nhân số đo thời gian", "Multiplying times"),
        lv("m5-tc-div", "Chia số đo thời gian", "Dividing times"),
        lv("m5-sp-calc", "Tính vận tốc", "Working out speed"),
        lv("m5-sp-motion", "Hai xe cùng chuyển động", "Two bikes moving")
      ],
      questions: [
        q("m5-dr-solve-tt1", "m5-difference-ratio", 1,
          {"vi":"Hai giá sách có tỉ số quyển là 2 : 5, giá dưới nhiều hơn giá trên 48 quyển (giả sử). Minh giải theo các bước trong hình. Minh sai ở đâu?","en":"Two bookshelves have a book ratio of 2 : 5, with 48 more books on the lower shelf (assumed). Where did Minh go wrong?"},
          {"vi":"Cộng hai số phần thay vì tìm hiệu số phần","en":"Added the parts instead of finding their difference"},
          [{"vi":"Chia 48 cho 7 thay vì nhân 48 với 7","en":"Divided 48 by 7 instead of multiplying by 7","loi":{"vi":"Biết giá trị của nhiều phần, muốn tìm một phần thì chia là hợp lí. Con vẽ sơ đồ đoạn thẳng rồi xem 48 quyển ứng với đoạn nào.","en":"Dividing to find one part makes sense. Draw a bar model and see which stretch the 48 books match."}},
            {"vi":"Không chia thẳng 48 cho 5 phần của giá dưới","en":"Did not divide 48 directly by 5 parts","loi":{"vi":"48 quyển không phải là cả giá dưới nên không chia cho 5. Con đánh dấu 48 quyển lên sơ đồ đoạn thẳng xem nó dài mấy phần.","en":"48 books is not the whole lower shelf, so do not divide by 5. Mark the 48 books on a bar model and count its parts."}},
            {"vi":"Đặt nhầm giá trên ít phần hơn giá dưới","en":"Put fewer parts for the top shelf by mistake","loi":{"vi":"Đề cho giá dưới nhiều hơn nên giá trên 2 phần, giá dưới 5 phần là hợp lí. Con đọc lại xem đề cho biết điều gì về 48 quyển.","en":"The lower shelf has more books, so 2 parts and 5 parts fits. Reread what the question says about the 48 books."}}],
          {"vi":"Biết hiệu là 48 quyển nên phải tìm hiệu số phần: 5 − 2 = 3 phần, không cộng thành 7. Một phần là 48 : 3 = 16 quyển.","en":"Since 48 is the difference, find the difference of parts: 5 − 2 = 3, not 7. One part is 48 ÷ 3 = 16 books."},
          {"loai":"day","o":[{"vi":"Cộng phần: 2 + 5 = 7","en":"Add parts: 2 + 5 = 7"},{"vi":"Một phần: 48 : 7","en":"One part: 48 : 7"},{"vi":"Thấy chia còn dư","en":"Gets a remainder"}],"alt":{"vi":"Ba bước làm của Minh: Cộng phần: 2 + 5 = 7 → Một phần: 48 : 7 → Thấy chia còn dư.","en":"Minh's three steps: Add parts: 2 + 5 = 7 → One part: 48 : 7 → Gets a remainder."}}),
        q("m5-dr-solve-tt2", "m5-difference-ratio", 3,
          {"vi":"Sợi dây xanh dài gấp 4 lần sợi dây đỏ và dài hơn sợi dây đỏ 54 m (giả sử). Cả hai sợi dây dài tất cả bao nhiêu mét?","en":"A blue rope is 4 times as long as a red rope and 54 m longer (assumed). What is the total length of both ropes?"},
          {"vi":"90 m","en":"90 m"},
          [{"vi":"72 m","en":"72 m","loi":{"vi":"Số này mới là độ dài sợi dây xanh. Đề hỏi tổng độ dài của cả hai sợi dây nên con cộng thêm sợi dây đỏ.","en":"This is only the blue rope's length. The question asks for both ropes together, so add the red rope."}},
            {"vi":"18 m","en":"18 m","loi":{"vi":"Số này mới là độ dài sợi dây đỏ (1 phần). Con tính xem cả hai sợi gồm tất cả mấy phần bằng nhau nhé.","en":"This is only the red rope (1 part). Count how many equal parts both ropes have in total."}},
            {"vi":"67,5 m","en":"67.5 m","loi":{"vi":"Cách này chia 54 cho 4 thay vì hiệu số phần. Dây xanh 4 phần, dây đỏ 1 phần thì hiệu ứng với mấy phần?","en":"This divides 54 by 4 instead of the part difference. With 4 parts and 1 part, how many parts is the gap?"}}],
          {"vi":"Hiệu số phần là 4 − 1 = 3 phần. Dây đỏ dài 54 : 3 = 18 m, dây xanh dài 18 × 4 = 72 m. Cả hai sợi dài 18 + 72 = 90 m.","en":"Difference of parts is 4 − 1 = 3. Red rope is 54 ÷ 3 = 18 m, blue is 72 m. Total length is 18 + 72 = 90 m."}),
        q("m5-dr-apply-tt1", "m5-difference-ratio", 0,
          {"vi":"Số cây trồng của đội A và đội B có tỉ số 3 : 7, đội B nhiều hơn đội A 44 cây (giả sử). Dòng nào trong bảng thoả mãn cả hai điều kiện?","en":"Teams A and B planted trees in a 3 : 7 ratio, with B planting 44 more than A (assumed). Which table row satisfies both?"},
          {"vi":"Dòng 2","en":"Row 2"},
          [{"vi":"Dòng 1","en":"Row 1","loi":{"vi":"Hai số này có hiệu đúng bằng 44 nhưng tỉ số là 1 : 3. Con kiểm tra lại cả hiệu lẫn tỉ số 3 : 7 nhé.","en":"These have a difference of 44, but their ratio is 1 : 3. Check both the difference and the 3 : 7 ratio."}},
            {"vi":"Dòng 3","en":"Row 3","loi":{"vi":"Hai số này đúng tỉ số 3 : 7 nhưng hiệu chỉ là 40 cây. Con thử lại phép trừ của từng dòng trong bảng.","en":"These match the 3 : 7 ratio, but their difference is only 40. Check the subtraction for each row."}},
            {"vi":"Dòng 4","en":"Row 4","loi":{"vi":"Hai số này hơn nhau 44 nhưng không có tỉ số 3 : 7. Con tìm giá trị 1 phần bằng 44 : (7 − 3) rồi thử lại.","en":"These differ by 44, but their ratio is not 3 : 7. Find one part using 44 : (7 − 3) and recheck."}}],
          {"vi":"Hiệu số phần là 7 − 3 = 4. Một phần là 44 : 4 = 11 cây, nên đội A trồng 33 cây, đội B trồng 77 cây (Dòng 2).","en":"Difference of parts is 7 − 3 = 4. One part is 44 ÷ 4 = 11, so Team A has 33 and Team B has 77 (Row 2)."},
          {"loai":"bang","cot":[{"vi":"Dòng","en":"Row"},{"vi":"Đội A","en":"Team A"},{"vi":"Đội B","en":"Team B"}],"hang":[[{"vi":"Dòng 1","en":"Row 1"},"22","66"],[{"vi":"Dòng 2","en":"Row 2"},"33","77"],[{"vi":"Dòng 3","en":"Row 3"},"30","70"],[{"vi":"Dòng 4","en":"Row 4"},"15","59"]],"alt":{"vi":"Bảng số cây của hai đội: Dòng 1 (22 và 66), Dòng 2 (33 và 77), Dòng 3 (30 và 70), Dòng 4 (15 và 59).","en":"Table of trees for two teams: Row 1 (22 and 66), Row 2 (33 and 77), Row 3 (30 and 70), Row 4 (15 and 59)."}}),
        q("m5-dr-apply-tt2", "m5-difference-ratio", 2,
          {"vi":"Tiền tiết kiệm của chị bằng 5/2 tiền của em và nhiều hơn em 120 000 đồng (giả sử). Em muốn mua bộ xếp hình 95 000 đồng thì còn thiếu bao nhiêu?","en":"A sister's savings are 5/2 of her sibling's and 120 000 VND more (assumed). How much more does the sibling need for a 95 000 VND puzzle?"},
          {"vi":"15 000 đồng","en":"15 000 VND"},
          [{"vi":"55 000 đồng","en":"55 000 VND","loi":{"vi":"Cách này tính tiền của em chỉ bằng 1 phần là 40 000 đồng. Tỉ số 5/2 nghĩa là em chiếm mấy phần bằng nhau?","en":"This sets the sibling's savings to 1 part (40 000 VND). In a 5/2 ratio, how many parts is the sibling's share?"}},
            {"vi":"47 000 đồng","en":"47 000 VND","loi":{"vi":"Cách này chia 120 000 cho 5 thay vì hiệu số phần. Con trừ 5 − 2 trước để tìm giá trị một phần nhé.","en":"This divides 120 000 by 5 instead of the part difference. Subtract 5 − 2 first to find one part."}},
            {"vi":"80 000 đồng","en":"80 000 VND","loi":{"vi":"Số này là tiền em đang có, chưa phải số tiền còn thiếu. Con lấy giá bộ xếp hình trừ số tiền em đang có.","en":"This is the money the sibling already has, not the shortfall. Subtract it from the puzzle price."}}],
          {"vi":"Hiệu là 5 − 2 = 3 phần = 120 000 đồng, mỗi phần 40 000 đồng. Em có 80 000 đồng, còn thiếu 95 000 − 80 000 = 15 000 đồng.","en":"5 − 2 = 3 parts = 120 000 VND, so 1 part = 40 000 VND. The sibling has 80 000 VND and needs 95 000 − 80 000 = 15 000 VND more."}),
        q("m5-ca-keys-tt1", "m5-calculator", 2,
          {"vi":"Lan định bấm 740 + 380 nhưng gõ nhầm thành 740 + 385 và chưa bấm dấu bằng. Nhìn bảng phím, Lan bấm phím nào rồi gõ 0 là nhanh nhất?","en":"Lan meant to enter 740 + 380 but typed 740 + 385 without pressing equals. Using the table, which key then 0 fixes it fastest?"},
          {"vi":"Phím DEL","en":"The DEL key"},
          [{"vi":"Phím AC","en":"The AC key","loi":{"vi":"Phím này xoá hết cả phép tính từ đầu nên chỉ gõ 0 sẽ mất số 740. Con tìm phím chỉ xoá một chữ số cuối.","en":"This clears the whole calculation so typing 0 loses 740. Look for the key that removes only one digit."}},
            {"vi":"Phím C","en":"The C key","loi":{"vi":"Phím này xoá cả số 385 nên sau đó gõ mỗi chữ số 0 sẽ thành 740 + 0. Con chọn phím chỉ bỏ chữ số 5.","en":"This clears all of 385, so typing 0 gives 740 + 0. Choose the key that removes only the digit 5."}},
            {"vi":"Phím =","en":"The = key","loi":{"vi":"Bấm phím này sẽ tính ngay kết quả sai với số 385. Con cần xoá chữ số gõ nhầm trước khi tính nhé.","en":"Pressing this calculates the wrong sum with 385. Remove the wrong digit before computing."}}],
          {"vi":"Phím DEL chỉ xoá chữ số 5 cuối cùng để còn 38, rồi gõ 0 là thành 380 mà không phải nhập lại từ đầu.","en":"The DEL key deletes only the last digit 5 leaving 38, so typing 0 makes 380 without retyping."},
          {"loai":"bang","cot":[{"vi":"Phím","en":"Key"},{"vi":"Tác dụng","en":"Action"}],"hang":[["AC",{"vi":"Xoá hết","en":"Clear all"}],["C",{"vi":"Xoá số đang gõ","en":"Clear entry"}],["DEL",{"vi":"Xoá 1 chữ số","en":"Delete 1 digit"}],["=",{"vi":"Hiện kết quả","en":"Show result"}]],"alt":{"vi":"Bảng tác dụng phím máy tính: AC xoá hết, C xoá số đang gõ, DEL xoá 1 chữ số, dấu bằng hiện kết quả.","en":"Table of calculator keys: AC clears all, C clears entry, DEL deletes 1 digit, = shows result."}}),
        q("m5-ca-keys-tt2", "m5-calculator", 0,
          {"vi":"Thư viện xếp 195 quyển truyện vào các thùng 12 quyển, mỗi quyển giá 18 000 đồng (giả sử). Bấm 195 ÷ 12, máy hiện 16 phẩy 25. Còn dư mấy quyển?","en":"A library packs 195 books into boxes of 12; each book costs 18 000 VND (assumed). Pressing 195 ÷ 12 shows 16.25. How many books are left over?"},
          {"vi":"3 quyển","en":"3 books"},
          [{"vi":"25 quyển","en":"25 books","loi":{"vi":"Phần thập phân trên màn hình không phải số dư, hơn nữa số dư không thể lớn hơn 12. Con nhân 16 × 12 rồi trừ.","en":"The decimal part is not the remainder, and a remainder cannot exceed 12. Multiply 16 × 12 and subtract."}},
            {"vi":"16 quyển","en":"16 books","loi":{"vi":"Số 16 là số thùng xếp đầy, không phải số quyển dư. Con lấy 195 trừ đi số quyển đã xếp trong 16 thùng.","en":"16 is the number of full boxes, not leftover books. Subtract the books in 16 boxes from 195."}},
            {"vi":"2 quyển","en":"2 books","loi":{"vi":"Chữ số 2 ở hàng phần mười không phải số dư của phép chia. Con nhân ngược 16 × 12 rồi trừ khỏi 195 nhé.","en":"The tenths digit 2 is not the division remainder. Multiply 16 × 12 and subtract from 195."}}],
          {"vi":"Giá 18 000 đồng là dữ kiện thừa. 16 thùng chứa 16 × 12 = 192 quyển, nên còn dư 195 − 192 = 3 quyển.","en":"The 18 000 VND price is extra. 16 boxes hold 16 × 12 = 192 books, leaving 195 − 192 = 3 books."}),
        q("m5-ca-check-tt1", "m5-calculator", 3,
          {"vi":"Thu ngân bấm tính tiền bốn đơn hàng trong bảng (giả sử). Ước lượng nhanh từng tích, đơn nào chắc chắn bấm nhầm?","en":"A cashier calculated four orders in the table (assumed). By estimating quickly, which order was definitely mistyped?"},
          {"vi":"Đơn 3","en":"Order 3"},
          [{"vi":"Đơn 1","en":"Order 1","loi":{"vi":"Ước lượng 20 × 50 = 1 000, rất sát số 988 trên màn hình. Con ước lượng cả bốn đơn xem đơn nào lệch gấp 10 lần.","en":"Estimating 20 × 50 = 1 000 is very close to 988. Estimate all four orders to spot one off by 10 times."}},
            {"vi":"Đơn 2","en":"Order 2","loi":{"vi":"Ước lượng 40 × 30 = 1 200, rất gần 1 189 nên hợp lí. Con làm tròn hai thừa số của các đơn còn lại nhé.","en":"Estimating 40 × 30 = 1 200 is close to 1 189, which is reasonable. Round the factors in the other orders."}},
            {"vi":"Đơn 4","en":"Order 4","loi":{"vi":"Ước lượng 60 × 20 = 1 200, rất gần 1 218. Con kiểm tra đơn nào có kết quả vượt hẳn mức ước lượng hàng nghìn.","en":"Estimating 60 × 20 = 1 200 is close to 1 218. Check which order jumps far past its thousand-level estimate."}}],
          {"vi":"Ước lượng 31 × 48 ≈ 30 × 50 = 1 500, nhưng màn hình hiện 14 880 (gấp 10 lần vì bấm thừa chữ số 0). Vậy Đơn 3 bấm nhầm.","en":"Estimating 31 × 48 ≈ 30 × 50 = 1 500, yet the screen shows 14 880 (10 times too big). So Order 3 is mistyped."},
          {"loai":"bang","cot":[{"vi":"Đơn","en":"Order"},{"vi":"Phép tính","en":"Calc"},{"vi":"Màn hình","en":"Screen"}],"hang":[[{"vi":"Đơn 1","en":"Order 1"},"19 × 52","988"],[{"vi":"Đơn 2","en":"Order 2"},"41 × 29","1 189"],[{"vi":"Đơn 3","en":"Order 3"},"31 × 48","14 880"],[{"vi":"Đơn 4","en":"Order 4"},"58 × 21","1 218"]],"alt":{"vi":"Bảng bốn đơn hàng: Đơn 1 (19 × 52 hiện 988), Đơn 2 (41 × 29 hiện 1 189), Đơn 3 (31 × 48 hiện 14 880), Đơn 4 (58 × 21 hiện 1 218).","en":"Table of four orders: Order 1 (19 × 52 = 988), Order 2 (41 × 29 = 1 189), Order 3 (31 × 48 = 14 880), Order 4 (58 × 21 = 1 218)."}}),
        q("m5-ca-check-tt2", "m5-calculator", 1,
          {"vi":"Sữa giá 28 000 đồng, bánh mì 15 000 đồng (giả sử). Mua 1 hộp sữa và 4 ổ bánh, Huy bấm liền 28000 + 15000 × 4 = trên máy bốn phép tính. Máy hiện số nào?","en":"Milk costs 28 000 VND and bread 15 000 VND (assumed). On a basic left-to-right calculator, Huy presses 28000 + 15000 × 4 =. What appears?"},
          {"vi":"172 000","en":"172 000"},
          [{"vi":"88 000","en":"88 000","loi":{"vi":"Số này là tổng tiền đúng khi nhân trước cộng sau. Nhưng máy bốn phép tính làm lần lượt từng phép từ trái sang phải.","en":"This is the true total multiplying first. A basic four-function calculator works step by step from left to right."}},
            {"vi":"43 000","en":"43 000","loi":{"vi":"Số này mới cộng 28 000 và 15 000, chưa thực hiện phép nhân 4 phía sau. Con nhân tiếp kết quả đó với 4 nhé.","en":"This only adds 28 000 and 15 000 without multiplying by 4. Multiply that sum by 4 next."}},
            {"vi":"127 000","en":"127 000","loi":{"vi":"Cách này lấy 28 000 nhân 4 rồi mới cộng 15 000. Máy bốn phép tính cộng hai số đầu trước rồi mới nhân 4.","en":"This multiplies 28 000 by 4 then adds 15 000. A basic calculator adds the first two numbers before multiplying."}}],
          {"vi":"Máy bốn phép tính làm từ trái sang: 28 000 + 15 000 = 43 000, rồi 43 000 × 4 = 172 000 (sai so với tiền thật 88 000 đồng).","en":"A basic calculator works left to right: 28 000 + 15 000 = 43 000, then 43 000 × 4 = 172 000 (unlike the true 88 000)."}),
        q("m5-tc-mul-tt1", "m5-time-calc", 1,
          {"vi":"Buổi sáng, tiệm bánh bắt đầu nướng mẻ đầu lúc đồng hồ chỉ trong hình (giả sử). Mỗi mẻ hết 45 phút, nướng liền 3 mẻ thì xong lúc mấy giờ?","en":"In the morning, a bakery starts its first batch at the clock time shown (assumed). Each batch takes 45 minutes. When do 3 back-to-back batches finish?"},
          {"vi":"10 giờ 30 phút","en":"10:30"},
          [{"vi":"9 giờ 50 phút","en":"9:50","loi":{"vi":"Cách này đổi 135 phút theo mốc 100 phút thành 1 giờ 35 phút. Con đổi 135 phút theo mốc 60 phút nhé.","en":"This converts 135 minutes using 100 minutes per hour. Convert 135 minutes using 60 minutes per hour."}},
            {"vi":"9 giờ","en":"9:00","loi":{"vi":"Thời điểm này mới là lúc xong 1 mẻ bánh. Tiệm nướng liền 3 mẻ nên con nhân 45 phút với 3 trước.","en":"This is only when 1 batch finishes. Multiply 45 minutes by 3 batches before adding to the start time."}},
            {"vi":"10 giờ 15 phút","en":"10:15","loi":{"vi":"Cách này chỉ cộng thêm 2 giờ chẵn mà quên phần phút lẻ sau khi đổi 135 phút. Con trừ 135 − 120 xem còn mấy phút.","en":"This adds only 2 whole hours and drops the leftover minutes from 135 minutes. Compute 135 − 120."}}],
          {"vi":"Đồng hồ chỉ 8 giờ 15 phút. Ba mẻ bánh hết 45 × 3 = 135 phút = 2 giờ 15 phút. Xong lúc 8 giờ 15 phút + 2 giờ 15 phút = 10 giờ 30 phút.","en":"The clock shows 8:15. Three batches take 45 × 3 = 135 minutes = 2 h 15 min, finishing at 8:15 + 2:15 = 10:30."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":15,"nhan":{"vi":"Bắt đầu (sáng)","en":"Start (morning)"}}],"alt":{"vi":"Đồng hồ kim ghi nhãn Bắt đầu (sáng), chỉ 8 giờ 15 phút.","en":"Analogue clock labelled Start (morning), showing 8:15."}}),
        q("m5-tc-mul-tt2", "m5-time-calc", 3,
          {"vi":"Bảng ghi thời gian chạy mỗi ngày của bốn máy lọc nước (giả sử). Sau 7 ngày chạy đều, máy nào có tổng thời gian chạy vượt quá 1 ngày đêm?","en":"The table shows daily run times for four water filters (assumed). After 7 days, which machine runs for more than 1 full day (24 hours)?"},
          {"vi":"Máy B","en":"Machine B"},
          [{"vi":"Máy A","en":"Machine A","loi":{"vi":"Nhân 3 giờ 20 phút với 7 được 21 giờ 140 phút, đổi ra vẫn chưa tới 24 giờ. Con đổi 140 phút theo mốc 60 nhé.","en":"Multiplying 3 h 20 min by 7 gives 21 h 140 min, still under 24 hours. Convert 140 minutes by 60."}},
            {"vi":"Máy C","en":"Machine C","loi":{"vi":"Máy này chạy ít thời gian nhất mỗi ngày nên sau 7 ngày cũng ít nhất. Con nhân số phút của máy chạy lâu nhất với 7.","en":"This machine runs the least each day, so its 7-day total is smallest. Check the machine with the longest daily time."}},
            {"vi":"Máy D","en":"Machine D","loi":{"vi":"Nhân 3 giờ 25 phút với 7 ra 21 giờ 175 phút, đổi ra vẫn còn thiếu 5 phút mới đủ 24 giờ. Con kiểm tra lại phép đổi.","en":"3 h 25 min × 7 is 21 h 175 min, which is still 5 minutes short of 24 hours. Recheck the conversion."}}],
          {"vi":"1 ngày đêm = 24 giờ. Máy B chạy 3 giờ 30 phút × 7 = 21 giờ 210 phút = 24 giờ 30 phút, vượt quá 24 giờ; ba máy còn lại đều ít hơn.","en":"One full day is 24 hours. Machine B runs 3 h 30 min × 7 = 21 h 210 min = 24 h 30 min, exceeding 24 h; all others are under 24 h."},
          {"loai":"bang","cot":[{"vi":"Máy","en":"Machine"},{"vi":"Mỗi ngày","en":"Per day"}],"hang":[[{"vi":"Máy A","en":"Machine A"},{"vi":"3 giờ 20 phút","en":"3 h 20 min"}],[{"vi":"Máy B","en":"Machine B"},{"vi":"3 giờ 30 phút","en":"3 h 30 min"}],[{"vi":"Máy C","en":"Machine C"},{"vi":"3 giờ 15 phút","en":"3 h 15 min"}],[{"vi":"Máy D","en":"Machine D"},{"vi":"3 giờ 25 phút","en":"3 h 25 min"}]],"alt":{"vi":"Bảng thời gian chạy mỗi ngày: Máy A 3 giờ 20 phút, Máy B 3 giờ 30 phút, Máy C 3 giờ 15 phút, Máy D 3 giờ 25 phút.","en":"Table of daily run times: Machine A 3 h 20 min, Machine B 3 h 30 min, Machine C 3 h 15 min, Machine D 3 h 25 min."}}),
        q("m5-tc-div-tt1", "m5-time-calc", 0,
          {"vi":"Một chuyến tàu đi 5 chặng đều nhau hết 7 giờ 15 phút (giả sử). Bình tính thời gian mỗi chặng như trong hình. Bình sai ở đâu?","en":"A train covers 5 equal legs in 7 hours 15 minutes (assumed). Binh calculated each leg as shown. Where did Binh go wrong?"},
          {"vi":"Bỏ quên 2 giờ dư mà không đổi sang phút để chia tiếp","en":"Dropped the 2 leftover hours instead of converting to minutes"},
          [{"vi":"Chia 7 giờ cho 5 thay vì nhân 7 giờ với 5","en":"Divided 7 hours by 5 instead of multiplying by 5","loi":{"vi":"Tìm thời gian một chặng từ 5 chặng phải dùng phép chia là đúng. Con xem 7 chia 5 có chia hết không nhé.","en":"Dividing by 5 to find one leg is right. Check whether 7 divided by 5 leaves a remainder."}},
            {"vi":"Đổi nhầm 1 giờ thành 100 phút trong khi tính","en":"Converted 1 hour to 100 minutes by mistake","loi":{"vi":"Trong hình không có bước nào đổi giờ sang phút theo mốc 100. Con thử lại: 1 giờ 3 phút nhân 5 có ra 7 giờ 15 phút không?","en":"No step in the picture converts hours using 100. Check back: does 1 h 3 min times 5 give 7 h 15 min?"}},
            {"vi":"Tính sai kết quả phép chia 15 phút cho 5 chặng","en":"Miscalculated 15 minutes divided by 5 legs","loi":{"vi":"15 : 5 bằng 3 là đúng. Con thử lại bằng phép nhân: 1 giờ 3 phút nhân 5 được bao nhiêu, còn thiếu chừng nào?","en":"15 ÷ 5 = 3 is right. Check by multiplying: what is 1 h 3 min times 5, and how much is missing?"}}],
          {"vi":"7 giờ : 5 được 1 giờ, dư 2 giờ (= 120 phút). Gộp 120 + 15 = 135 phút rồi chia 5 được 27 phút. Mỗi chặng hết 1 giờ 27 phút.","en":"7 h ÷ 5 is 1 h with 2 h left (= 120 min). Adding 15 min gives 135 min; 135 ÷ 5 = 27 min, so 1 h 27 min per leg."},
          {"loai":"day","o":[{"vi":"7 giờ : 5 = 1 giờ","en":"7 h ÷ 5 = 1 h"},{"vi":"15 phút : 5 = 3 phút","en":"15 min ÷ 5 = 3 min"},{"vi":"Đáp số: 1 giờ 3 phút","en":"Answer: 1 h 3 min"}],"alt":{"vi":"Ba bước làm của Bình: 7 giờ : 5 = 1 giờ → 15 phút : 5 = 3 phút → Đáp số: 1 giờ 3 phút.","en":"Binh's three steps: 7 h ÷ 5 = 1 h → 15 min ÷ 5 = 3 min → Answer: 1 h 3 min."}}),
        q("m5-tc-div-tt2", "m5-time-calc", 2,
          {"vi":"Một bộ phim tài liệu dài 1 giờ 48 phút (giả sử) được chia đều thành 4 tập bằng nhau. Mỗi tập dài bao nhiêu phút?","en":"A documentary lasting 1 hour 48 minutes (assumed) is split evenly into 4 equal episodes. How many minutes is each episode?"},
          {"vi":"27 phút","en":"27 minutes"},
          [{"vi":"37 phút","en":"37 minutes","loi":{"vi":"Số này đổi nhầm 1 giờ thành 100 phút rồi chia 4. Con đổi 1 giờ thành 60 phút, cộng 48 phút rồi chia 4 nhé.","en":"This converts 1 hour to 100 minutes before dividing. Convert 1 hour to 60 minutes, add 48, then divide by 4."}},
            {"vi":"12 phút","en":"12 minutes","loi":{"vi":"Số này mới chia 48 phút cho 4 mà bỏ quên 1 giờ ở trước. Con đổi cả 1 giờ 48 phút sang phút trước khi chia.","en":"This only divides 48 minutes by 4 and ignores the 1 hour. Convert all of 1 h 48 min to minutes first."}},
            {"vi":"72 phút","en":"72 minutes","loi":{"vi":"Cách này giữ nguyên 1 giờ (60 phút) rồi chỉ chia 48 phút cho 4. Cả phần giờ lẫn phần phút đều phải chia cho 4.","en":"This keeps 1 hour (60 min) unshared and only divides 48 minutes by 4. Both hours and minutes must be divided."}}],
          {"vi":"Đổi 1 giờ 48 phút = 60 + 48 = 108 phút. Mỗi tập dài 108 : 4 = 27 phút.","en":"Convert 1 hour 48 minutes = 60 + 48 = 108 minutes. Each episode is 108 ÷ 4 = 27 minutes."}),
        q("m5-sp-calc-tt1", "m5-speed", 2,
          {"vi":"Chú Minh đạp xe đều hết quãng đường 24 km (giả sử), giờ đi và giờ tới ghi trên hai đồng hồ. Vận tốc của chú Minh là bao nhiêu?","en":"Uncle Minh cycled 24 km at a steady speed (assumed), with start and arrival times shown on the clocks. What was his speed?"},
          {"vi":"16 km/giờ","en":"16 km/h"},
          [{"vi":"36 km/giờ","en":"36 km/h","loi":{"vi":"Cách này lấy quãng đường nhân với thời gian. Muốn tìm vận tốc, con lấy quãng đường chia cho thời gian nhé.","en":"This multiplies distance by time. To find speed, divide distance by time."}},
            {"vi":"12 km/giờ","en":"12 km/h","loi":{"vi":"Số này chia cho 2 giờ, nhưng từ 7 giờ 30 phút đến 9 giờ chưa đủ 2 giờ. Con đổi thời gian đi sang giờ thập phân.","en":"This divides by 2 hours, but 7:30 to 9:00 is less than 2 hours. Convert the elapsed time to decimal hours."}},
            {"vi":"24 km/giờ","en":"24 km/h","loi":{"vi":"24 km là quãng đường đi trong cả chuyến, không phải trong 1 giờ. Con tính số giờ đi rồi lấy 24 chia cho số giờ đó.","en":"24 km is the whole trip, not the distance in 1 hour. Find the travel time in hours and divide 24 by it."}}],
          {"vi":"Thời gian đi là 9 giờ − 7 giờ 30 phút = 1 giờ 30 phút = 1,5 giờ. Vận tốc là 24 : 1,5 = 16 km/giờ.","en":"Travel time is 9:00 − 7:30 = 1 h 30 min = 1.5 h. Speed is 24 ÷ 1.5 = 16 km/h."},
          {"loai":"dong-ho","mat":[{"gio":7,"phut":30,"nhan":{"vi":"Xuất phát (sáng)","en":"Start (morning)"}},{"gio":9,"phut":0,"nhan":{"vi":"Tới nơi (sáng)","en":"Arrival (morning)"}}],"alt":{"vi":"Hai đồng hồ kim: đồng hồ Xuất phát (sáng) chỉ 7 giờ 30 phút, đồng hồ Tới nơi (sáng) chỉ 9 giờ.","en":"Two analogue clocks: Start (morning) shows 7:30, Arrival (morning) shows 9:00."}}),
        q("m5-sp-calc-tt2", "m5-speed", 0,
          {"vi":"Một đoàn tàu hoả chạy đều với vận tốc 60 km/giờ từ ga A đến ga B (giả sử). Muốn tính quãng đường giữa hai ga, con còn thiếu điều gì?","en":"A train travels steadily at 60 km/h from station A to station B (assumed). What else is needed to find the distance between the stations?"},
          {"vi":"Thời gian tàu chạy từ ga A đến ga B","en":"Time the train travels from A to B"},
          [{"vi":"Số toa hành khách của đoàn tàu","en":"Number of passenger cars on the train","loi":{"vi":"Số toa tàu không liên quan tới độ dài đường ray giữa hai ga. Con nhớ lại công thức tính quãng đường s = v × t.","en":"The number of train cars does not determine track length. Recall the distance formula s = v × t."}},
            {"vi":"Tên hai nhà ga ở hai đầu tuyến","en":"Names of the two stations on the route","loi":{"vi":"Tên nhà ga không cho biết số đo để nhân với vận tốc 60 km/giờ. Con xem công thức s = v × t còn thiếu chữ nào.","en":"Station names give no number to multiply with 60 km/h. Check which value is missing in s = v × t."}},
            {"vi":"Giá vé của mỗi hành khách trên tàu","en":"Ticket price for each passenger","loi":{"vi":"Giá vé không giúp tính ra ki-lô-mét quãng đường. Biết mỗi giờ tàu đi 60 km, con cần biết tàu đi trong bao lâu.","en":"Ticket price does not give kilometres. Knowing the train goes 60 km each hour, you need how long it travels."}}],
          {"vi":"Quãng đường bằng vận tốc nhân thời gian (s = v × t). Đã biết vận tốc 60 km/giờ nên còn thiếu thời gian tàu chạy.","en":"Distance equals speed times time (s = v × t). With speed 60 km/h known, the missing data is travel time."}),
        q("m5-sp-motion-tt1", "m5-speed", 3,
          {"vi":"Hai xe đạp đi cùng chiều, xuất phát cùng lúc cách nhau 15 km (giả sử); xe sau 20 km/giờ, xe trước 15 km/giờ. Hoa giải như hình. Hoa sai ở đâu?","en":"Two cyclists start together in the same direction 15 km apart (assumed): rear at 20 km/h, front at 15 km/h. Where did Hoa go wrong?"},
          {"vi":"Cộng hai vận tốc thay vì trừ hai vận tốc","en":"Added the two speeds instead of subtracting them"},
          [{"vi":"Lấy 15 chia cho 35 thay vì 35 chia cho 15","en":"Divided 15 by 35 instead of 35 by 15","loi":{"vi":"Muốn tìm thời gian phải lấy khoảng cách chia cho vận tốc, không làm ngược lại. Con vẽ hai xe sau 1 giờ xem chúng cách nhau bao xa.","en":"Time is distance divided by speed, not the other way round. Draw both bikes after 1 hour and see how far apart they are."}},
            {"vi":"Không nhân khoảng cách 15 km với tổng hai vận tốc","en":"Did not multiply 15 km by the sum of speeds","loi":{"vi":"Tìm thời gian thì chia khoảng cách, không nhân. Con vẽ hai xe sau 1 giờ rồi đo khoảng cách mới giữa chúng.","en":"To find time you divide the distance, not multiply. Draw both bikes after 1 hour and find the new gap."}},
            {"vi":"Chưa đổi 15 km sang đơn vị mét trước khi tính","en":"Did not convert 15 km to metres before dividing","loi":{"vi":"Khoảng cách là km và vận tốc là km/giờ nên đã cùng đơn vị. Con thử tính xem sau 1 giờ mỗi xe đi tới đâu.","en":"Distance in km and speed in km/h already match. Work out where each bike is after 1 hour."}}],
          {"vi":"Hai xe đi cùng chiều nên mỗi giờ khoảng cách giảm 20 − 15 = 5 km, không cộng hai vận tốc. Thời gian đuổi kịp là 15 : 5 = 3 giờ.","en":"Moving the same way, the gap shrinks by 20 − 15 = 5 km each hour, not the sum. Catch-up time is 15 ÷ 5 = 3 hours."},
          {"loai":"day","o":[{"vi":"Cộng: 20 + 15 = 35","en":"Add: 20 + 15 = 35"},{"vi":"Lấy 15 : 35","en":"Compute 15 ÷ 35"},{"vi":"Thấy chia không hết","en":"Does not divide evenly"}],"alt":{"vi":"Ba bước làm của Hoa: Cộng: 20 + 15 = 35 → Lấy 15 : 35 → Thấy chia không hết.","en":"Hoa's three steps: Add: 20 + 15 = 35 → Compute 15 ÷ 35 → Does not divide evenly."}}),
        q("m5-sp-motion-tt2", "m5-speed", 1,
          {"vi":"Hai xe máy điện xuất phát cùng lúc từ hai đầu đường thẳng dài 120 km, đi ngược chiều về phía nhau với vận tốc như biểu đồ (giả sử). Sau mấy giờ hai xe gặp nhau?","en":"Two electric scooters leave opposite ends of a 120 km straight road at the same time toward each other at the speeds shown (assumed). After how many hours do they meet?"},
          {"vi":"3 giờ","en":"3 hours"},
          [{"vi":"12 giờ","en":"12 hours","loi":{"vi":"Cách này lấy hiệu hai vận tốc như bài đuổi nhau cùng chiều. Hai xe đi ngược chiều về phía nhau thì mỗi giờ gần thêm bao nhiêu?","en":"This subtracts the speeds as if chasing. When moving toward each other, how much closer do they get each hour?"}},
            {"vi":"8 giờ","en":"8 hours","loi":{"vi":"Cách này chỉ chia cho vận tốc xe B như thể xe A đứng yên. Hai xe đi ngược chiều nên cộng hai vận tốc.","en":"This divides 120 km by scooter B's speed alone. Both scooters move toward each other, so add their speeds."}},
            {"vi":"4,8 giờ","en":"4.8 hours","loi":{"vi":"Số này chỉ chia 120 km cho vận tốc xe A mà chưa tính quãng đường xe B đi được. Con cộng hai vận tốc trước khi chia nhé.","en":"This divides 120 km by scooter A's speed alone. Add both speeds together before dividing 120 km."}}],
          {"vi":"Hai xe đi về phía nhau nên tổng vận tốc là 25 + 15 = 40 km/giờ. Thời gian gặp nhau là 120 : 40 = 3 giờ.","en":"Moving toward each other, combined speed is 25 + 15 = 40 km/h. They meet after 120 ÷ 40 = 3 hours."},
          {"loai":"cot","donVi":{"vi":"km/giờ","en":"km/h"},"vach":5,"cot":[{"so":25,"nhan":{"vi":"Xe A","en":"Scooter A"}},{"so":15,"nhan":{"vi":"Xe B","en":"Scooter B"}}],"alt":{"vi":"Biểu đồ cột vận tốc đơn vị km/giờ, mỗi vạch 5 km/giờ: Xe A 25 km/giờ, Xe B 15 km/giờ.","en":"Bar chart of speeds in km/h with 5 km/h per tick: Scooter A 25 km/h, Scooter B 15 km/h."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5UngDung1Drills };
})(typeof window === 'undefined' ? globalThis : window);

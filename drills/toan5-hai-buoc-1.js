/* Bộ luyện Toán 5 hai bước, phần 1: 16 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan5-hai-buoc.test.js.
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu cần nghĩ hai bước: nghĩ ngược từ kết quả, hoặc chọn cách hợp mọi điều kiện.', en: 'Two questions per skill that take two steps: think backwards, or pick what meets every condition.' };

  KL.toan5HaiBuoc1Drills = [
    {
      id: "toan5-hb-so-thap-phan-dien-tich", title: {"vi":"Toán 5 · Hai bước: số thập phân và đơn vị diện tích","en":"Maths 5 · Two steps: decimals and area units"}, goal: GOAL,
      levels: [
        lv("m5-dc-place", "Hàng của số thập phân", "Decimal places"),
        lv("m5-dc-cmp", "So sánh số thập phân", "Comparing decimals"),
        lv("m5-dc-apply", "Số thập phân trong đời sống", "Decimals in daily life"),
        lv("m5-au-units", "Đổi m², ha, km²", "Converting m², ha and km²"),
        lv("m5-au-calc", "Tính và so sánh diện tích", "Working out and comparing areas"),
        lv("m5-au-apply", "Diện tích trong đời sống", "Areas in daily life")
      ],
      questions: [
        q("m5-dc-place-tt3", "m5-decimals", 1,
          {"vi":"Trên tia số đo độ dài hai đoạn dây tính bằng mét (giả sử), điểm A chỉ dây ngắn, điểm B chỉ dây dài. Cần nối thêm bao nhiêu mét vào dây A để dài bằng dây B?","en":"On the number line showing lengths of two ropes in metres (made up), Point A is the shorter rope and Point B is the longer one. How many metres must be added to Rope A to match Rope B?"},
          {"vi":"0,7 m","en":"0.7 m"},
          [{"vi":"7 m","en":"7 m","loi":{"vi":"Số này đếm 7 vạch nhỏ nhưng quên mỗi vạch nhỏ chỉ bằng một phần mười mét. Xem lại giữa 2 và 3 có mấy khoảng bằng nhau.","en":"This counts 7 small ticks but forgets each tick is one tenth of a metre. Check how many equal parts lie between 2 and 3."}},
            {"vi":"0,07 m","en":"0.07 m","loi":{"vi":"Số này đặt chữ số 7 vào hàng phần trăm. Đếm số phần bằng nhau trong mỗi đơn vị trên tia số để xác định đúng hàng.","en":"This puts 7 in the hundredths place. Count how many equal parts divide each whole unit on the number line."}},
            {"vi":"1,3 m","en":"1.3 m","loi":{"vi":"Số này đo từ điểm A tới vạch 4 thay vì tới điểm B. Đọc lại vị trí chính xác của điểm B trên tia số.","en":"This measures from Point A to 4 instead of Point B. Read the exact position of Point B on the number line again."}}],
          {"vi":"Mỗi đơn vị chia 10 phần nên mỗi vạch nhỏ là 0,1 m. Điểm A ở 2,7 m, điểm B ở 3,4 m. Cần nối thêm 3,4 − 2,7 = 0,7 m.","en":"Each unit has 10 parts, so each tick is 0.1 m. Point A is at 2.7 m and Point B is at 3.4 m, needing 3.4 − 2.7 = 0.7 m more."},
          {"loai":"truc","tu":2,"den":4,"chia":10,"diem":[{"vach":7,"nhan":{"vi":"A","en":"A"}},{"vach":14,"nhan":{"vi":"B","en":"B"}}],"alt":{"vi":"Tia số từ 2 đến 4, mỗi đơn vị chia 10 phần bằng nhau. Điểm A ở vạch nhỏ thứ 7 sau số 2, điểm B ở vạch nhỏ thứ 4 sau số 3.","en":"Number line from 2 to 4, each unit split into 10 equal parts. Point A is 7 ticks past 2; Point B is 4 ticks past 3."}}),
        q("m5-dc-place-tt4", "m5-decimals", 3,
          {"vi":"Một túi gạo cân nặng 4 kg 50 g (giả sử). Bình viết gọn thành 4,5 kg vì nghĩ 50 g là 5 phần mười ki-lô-gam. Nhận xét nào đúng về cách viết của Bình?","en":"A bag of rice weighs 4 kg 50 g (made up). Binh writes it as 4.5 kg thinking 50 g is 5 tenths of a kilogram. Which comment is right?"},
          {"vi":"Sai vì 50 g là 5 phần trăm kg nên phải là 4,05 kg","en":"Wrong; 1 kg is 1 000 g, so 4 kg 50 g is 4.05 kg"},
          [{"vi":"Đúng vì chỉ cần bỏ chữ số 0 ở cuối 50 g","en":"Right because you just drop the zero at the end of 50 g","loi":{"vi":"Chỉ bỏ chữ số 0 tận cùng sau khi đã đổi đúng ra phân số thập phân. Kiểm tra xem 50 g bằng bao nhiêu phần nghìn của 1 kg.","en":"Only drop trailing zeros after converting to a decimal fraction. Check how many thousandths of a kilogram 50 g is."}},
            {"vi":"Sai vì 4 kg 50 g phải viết gọn thành 4,005 kg","en":"Wrong because 4 kg 50 g should be written as 4.005 kg","loi":{"vi":"Số 4,005 kg ứng với 4 kg 5 g chứ không phải 50 g. Viết 50/1000 thành số thập phân đủ ba chữ số sau dấu phẩy rồi đối chiếu.","en":"4.005 kg equals 4 kg 5 g rather than 50 g. Write 50/1000 with three decimal places and compare."}},
            {"vi":"Đúng vì 1 kg có 100 g nên 50 g là nửa ki-lô-gam","en":"Right because 1 kg has 100 g, so 50 g is half a kg","loi":{"vi":"Cách này nhầm mốc đổi giữa ki-lô-gam và gam. Nhớ lại 1 kg bằng bao nhiêu gam rồi viết phân số của 50 g.","en":"This mixes up the kilogram-to-gram conversion. Recall how many grams make 1 kg and write 50 g as a fraction."}}],
          {"vi":"Vì 1 kg = 1 000 g nên 50 g = 50/1 000 kg = 0,050 kg = 0,05 kg. Do đó 4 kg 50 g = 4,05 kg, Bình viết 4,5 kg là sai.","en":"Since 1 kg = 1 000 g, 50 g = 50/1 000 kg = 0.05 kg. Thus 4 kg 50 g = 4.05 kg, so 4.5 kg is wrong."}),
        q("m5-dc-cmp-tt3", "m5-decimals", 0,
          {"vi":"Trên tia số, điểm P và điểm Q chỉ lượng sữa (lít) trong hai bình (giả sử). Phân số nào dưới đây chỉ lượng sữa nhiều hơn bình P nhưng ít hơn bình Q?","en":"On the number line, Points P and Q show milk amounts (litres) in two pitchers (made up). Which fraction represents more milk than Pitcher P but less than Pitcher Q?"},
          {"vi":"19/10 lít","en":"19/10 litres"},
          [{"vi":"15/10 lít","en":"15/10 litres","loi":{"vi":"Đổi phân số này ra số thập phân rồi đặt lên tia số xem nó nằm bên trái hay bên phải điểm P.","en":"Convert this fraction to a decimal and check whether it falls left or right of Point P on the number line."}},
            {"vi":"23/10 lít","en":"23/10 litres","loi":{"vi":"Đổi phân số này ra số thập phân rồi so sánh với vị trí điểm Q xem có vượt quá bình Q không.","en":"Convert this fraction to a decimal and check whether it goes past Point Q."}},
            {"vi":"19/100 lít","en":"19/100 litres","loi":{"vi":"Mẫu số 100 tạo ra số thập phân bé hơn 1. Đổi từng phân số sang số thập phân rồi so với P và Q.","en":"A denominator of 100 makes a decimal smaller than 1. Convert each fraction to a decimal and compare with P and Q."}}],
          {"vi":"Trên tia số, P = 1,6 lít và Q = 2,2 lít. Đổi 19/10 = 1,9 lít nằm giữa 1,6 lít và 2,2 lít.","en":"On the number line, P = 1.6 L and Q = 2.2 L. Converting 19/10 = 1.9 L places it between 1.6 L and 2.2 L."},
          {"loai":"truc","tu":1,"den":3,"chia":10,"diem":[{"vach":6,"nhan":{"vi":"P","en":"P"}},{"vach":12,"nhan":{"vi":"Q","en":"Q"}}],"alt":{"vi":"Tia số từ 1 đến 3, mỗi đơn vị chia 10 phần bằng nhau. Điểm P ở vạch nhỏ thứ 6 sau số 1, điểm Q ở vạch nhỏ thứ 2 sau số 2.","en":"Number line from 1 to 3, each unit split into 10 equal parts. Point P is 6 ticks past 1; Point Q is 2 ticks past 2."}}),
        q("m5-dc-cmp-tt4", "m5-decimals", 2,
          {"vi":"Con cần chọn một số thập phân vừa lớn hơn 2,8 vừa bé hơn 2,85, đồng thời có một chữ số 0 bỏ đi được mà giá trị không đổi. Số nào đạt cả hai điều kiện?","en":"Pick a decimal that is both greater than 2.8 and less than 2.85, and has a zero that can be dropped without changing its value. Which number fits both?"},
          {"vi":"2,840","en":"2.840"},
          [{"vi":"2,804","en":"2.804","loi":{"vi":"Số này nằm giữa 2,8 và 2,85 nhưng chữ số 0 đang đứng ở giữa phần thập phân, bỏ đi sẽ đổi giá trị.","en":"This lies between 2.8 and 2.85, but its zero sits in the middle of the decimal part, so dropping it changes the value."}},
            {"vi":"2,860","en":"2.860","loi":{"vi":"Chữ số 0 ở cuối bỏ đi được, nhưng hãy so sánh hàng phần trăm của số này với 2,85.","en":"Its trailing zero can be dropped, but compare its hundredths digit with 2.85."}},
            {"vi":"2,084","en":"2.084","loi":{"vi":"So sánh hàng phần mười của số này với 2,8 và xem vị trí chữ số 0 có ở tận cùng phần thập phân không.","en":"Compare this number's tenths digit with 2.8 and check whether the zero is at the very end."}}],
          {"vi":"Số 2,840 lớn hơn 2,800 và bé hơn 2,850, đồng thời có chữ số 0 ở tận cùng phần thập phân nên bỏ đi thành 2,84 vẫn giữ nguyên giá trị.","en":"2.840 is between 2.800 and 2.850, and its trailing zero at the end of the decimal part can be dropped to 2.84 with no value change."}),
        q("m5-dc-apply-tt3", "m5-decimals", 2,
          {"vi":"Trong buổi đo sức khoẻ, Nam cao 1,42 m và cao hơn Hà 0,08 m (giả sử). Chiều cao của Hà viết theo mét và xăng-ti-mét là bao nhiêu?","en":"At a school checkup, Nam is 1.42 m tall, which is 0.08 m taller than Ha (made up). What is Ha's height in metres and centimetres?"},
          {"vi":"1 m 34 cm","en":"1 m 34 cm"},
          [{"vi":"1 m 50 cm","en":"1 m 50 cm","loi":{"vi":"Số này lớn hơn cả chiều cao của Nam. Đọc kĩ lại xem ai cao hơn ai rồi kiểm tra bằng cách cộng thử 0,08 m.","en":"This is taller than Nam. Re-read who is taller and test by adding 0.08 m back."}},
            {"vi":"62 cm","en":"62 cm","loi":{"vi":"Số này ứng với việc lấy 1,42 trừ 0,8 thay vì 0,08. Kiểm tra xem chữ số 8 nằm ở hàng phần mười hay phần trăm.","en":"This comes from subtracting 0.8 instead of 0.08. Check whether 8 is in the tenths or hundredths place."}},
            {"vi":"1 m 24 cm","en":"1 m 24 cm","loi":{"vi":"Thử lấy 1,24 m cộng thêm 0,08 m xem có ra đúng 1,42 m hay chưa.","en":"Try adding 0.08 m to 1.24 m to see if you reach 1.42 m."}}],
          {"vi":"Hà thấp hơn Nam 0,08 m nên Hà cao 1,42 − 0,08 = 1,34 m. Đổi 0,34 m = 34 cm nên Hà cao 1 m 34 cm.","en":"Ha is 0.08 m shorter than Nam, so Ha is 1.42 − 0.08 = 1.34 m, which equals 1 m 34 cm."}),
        q("m5-dc-apply-tt4", "m5-decimals", 0,
          {"vi":"Bảng ghi thời gian chạy 50 m và cân nặng ba lô của bốn bạn (giả sử). Cô giáo chọn bạn vừa chạy nhanh hơn 9,5 giây vừa đeo ba lô nhẹ hơn 2,4 kg. Nên chọn bạn nào?","en":"The table lists 50 m sprint times and backpack weights for four students (made up). The teacher picks someone both faster than 9.5 s and carrying under 2.4 kg. Who fits?"},
          {"vi":"Chi","en":"Chi"},
          [{"vi":"An","en":"An","loi":{"vi":"Bạn này đạt điều kiện về thời gian chạy, nhưng hãy so sánh cân nặng ba lô của bạn với 2,4 kg.","en":"This student meets the running time, but compare their backpack weight with 2.4 kg."}},
            {"vi":"Bình","en":"Binh","loi":{"vi":"Bạn này có ba lô nhẹ hơn 2,4 kg, nhưng chạy nhanh hơn nghĩa là thời gian phải ít hơn hay nhiều hơn 9,5 giây?","en":"This backpack is under 2.4 kg, but does running faster mean taking less or more than 9.5 seconds?"}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"Viết 2,4 thành 2,40 rồi so sánh với cân nặng ba lô của bạn này ở cột cuối trong bảng.","en":"Write 2.4 as 2.40 and compare it with this student's backpack weight in the last column."}}],
          {"vi":"Chạy nhanh hơn 9,5 giây là thời gian bé hơn 9,50 giây; ba lô nhẹ hơn 2,40 kg. Chỉ Chi (9,35 giây và 2,25 kg) đạt cả hai điều kiện.","en":"Faster than 9.5 s means under 9.50 s, and under 2.40 kg for the bag. Only Chi (9.35 s and 2.25 kg) meets both."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Chạy (s)","en":"Run (s)"},{"vi":"Ba lô","en":"Bag"}],"hang":[[{"vi":"An","en":"An"},{"vi":"9,2","en":"9.2"},{"vi":"2,5 kg","en":"2.5 kg"}],[{"vi":"Bình","en":"Binh"},{"vi":"9,6","en":"9.6"},{"vi":"2,1 kg","en":"2.1 kg"}],[{"vi":"Chi","en":"Chi"},{"vi":"9,35","en":"9.35"},{"vi":"2,25 kg","en":"2.25 kg"}],[{"vi":"Dũng","en":"Dung"},{"vi":"9,48","en":"9.48"},{"vi":"2,45 kg","en":"2.45 kg"}]],"alt":{"vi":"Bảng ba cột Bạn, Chạy (s), Ba lô. An: 9,2 và 2,5 kg. Bình: 9,6 và 2,1 kg. Chi: 9,35 và 2,25 kg. Dũng: 9,48 và 2,45 kg.","en":"Three-column table Name, Run (s), Bag. An: 9.2, 2.5 kg. Binh: 9.6, 2.1 kg. Chi: 9.35, 2.25 kg. Dung: 9.48, 2.45 kg."}}),
        q("m5-au-units-tt3", "m5-area-units", 3,
          {"vi":"Sơ đồ vườn hoa vẽ trên lưới các ô vuông bằng nhau (giả sử). Biết toàn bộ phần tô màu rộng 0,3 ha, hỏi mỗi ô vuông tô màu rộng bao nhiêu mét vuông?","en":"A flower garden is drawn on a grid of equal squares (made up). The shaded area is 0.3 ha in total. What is the area of one shaded square in square metres?"},
          {"vi":"200 m²","en":"200 m²"},
          [{"vi":"20 m²","en":"20 m²","loi":{"vi":"Số này đổi nhầm 1 ha thành 1 000 m². Nhớ lại 1 ha bằng bao nhiêu mét vuông rồi tính lại diện tích một ô.","en":"This converts 1 ha as 1 000 m² by mistake. Recall how many square metres equal 1 ha and recalculate one square."}},
            {"vi":"150 m²","en":"150 m²","loi":{"vi":"Số này chia đều cho tất cả 20 ô của cả lưới thay vì chỉ các ô tô màu. Đếm riêng số ô tô màu trong hình.","en":"This divides by all 20 grid squares instead of only the shaded ones. Count just the shaded squares in the grid."}},
            {"vi":"2 000 m²","en":"2 000 m²","loi":{"vi":"Thử lấy 2 000 m² nhân với 15 ô tô màu xem có vượt quá 0,3 ha hay không.","en":"Try multiplying 2 000 m² by 15 shaded squares to see if it goes far past 0.3 ha."}}],
          {"vi":"Đổi 0,3 ha = 3 000 m². Phần tô màu gồm 15 ô vuông bằng nhau nên mỗi ô rộng 3 000 : 15 = 200 m².","en":"Convert 0.3 ha = 3 000 m². The shaded region has 15 equal squares, so each square is 3 000 ÷ 15 = 200 m²."},
          {"loai":"luoi","dong":["#####","#####","#####","....."],"alt":{"vi":"Lưới ô vuông 4 hàng 5 cột (20 ô), trong đó 3 hàng đầu gồm 15 ô được tô màu và hàng cuối 5 ô để trắng.","en":"4-by-5 grid (20 squares) with the top 3 rows (15 squares) shaded and the bottom row (5 squares) blank."}}),
        q("m5-au-units-tt4", "m5-area-units", 1,
          {"vi":"An đổi 2 km² 50 ha ra mét vuông theo sơ đồ ba bước dưới đây. Sơ đồ của An sai ở bước nào?","en":"An converts 2 km² 50 ha into square metres using the three-step chart shown. Which step is wrong?"},
          {"vi":"Sai ở bước 1","en":"Step 1 is wrong"},
          [{"vi":"Sai ở bước 2","en":"Step 2 is wrong","loi":{"vi":"Phép cộng này dùng số ở ô trước. Thử vẽ một ô vuông cạnh 1 km rồi chia thành các ô cạnh 100 m.","en":"This addition uses the number from the box before. Draw a 1 km square and split it into squares with 100 m sides."}},
            {"vi":"Sai ở bước 3","en":"Step 3 is wrong","loi":{"vi":"Mỗi héc-ta là 10 000 m². Thử làm lại từ đầu trên giấy. Thử vẽ một ô vuông cạnh 1 km rồi chia thành các ô cạnh 100 m.","en":"Each hectare is 10 000 m². Redo it on paper. Draw a 1 km square and split it into squares with 100 m sides."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Kết quả 0,7 km² có hợp với đề nói hơn 2 km² không? Thử vẽ một ô vuông cạnh 1 km rồi chia thành các ô cạnh 100 m.","en":"Does 0.7 km² fit a problem with over 2 km²? Draw a 1 km square and split it into squares with 100 m sides."}}],
          {"vi":"Vì 1 km² = 100 ha nên 2 km² = 200 ha, không phải 20 ha. Sơ đồ sai ngay ở bước 1 (kết quả đúng là 250 ha = 2 500 000 m²).","en":"Since 1 km² = 100 ha, 2 km² = 200 ha, not 20 ha. Step 1 is wrong (the correct total is 250 ha = 2 500 000 m²)."},
          {"loai":"day","o":[{"vi":"1. 2 km² = 20 ha","en":"1. 2 km² = 20 ha"},{"vi":"2. 20 + 50 = 70 ha","en":"2. 20 + 50 = 70 ha"},{"vi":"3. 70 ha = 700 000 m²","en":"3. 70 ha = 700 000 m²"}],"alt":{"vi":"Sơ đồ ba bước: 1. 2 km² = 20 ha, 2. 20 + 50 = 70 ha, 3. 70 ha = 700 000 m².","en":"Three-step chart: 1. 2 km² = 20 ha, 2. 20 + 50 = 70 ha, 3. 70 ha = 700 000 m²."}}),
        q("m5-au-calc-tt3", "m5-area-units", 1,
          {"vi":"Một cánh đồng hình chữ nhật có diện tích 1,8 ha và chiều dài 150 m (giả sử). Chiều rộng của cánh đồng đó là bao nhiêu mét?","en":"A rectangular field has an area of 1.8 ha and a length of 150 m (made up). What is the width of the field in metres?"},
          {"vi":"120 m","en":"120 m"},
          [{"vi":"12 m","en":"12 m","loi":{"vi":"Số này đổi nhầm 1,8 ha thành 1 800 m². Thử lấy 150 m nhân 12 m rồi đổi ra héc-ta xem có bằng 1,8 ha không.","en":"This converts 1.8 ha as 1 800 m². Multiply 150 m by 12 m and convert to hectares to check if it equals 1.8 ha."}},
            {"vi":"30 m","en":"30 m","loi":{"vi":"Thử tính diện tích hình chữ nhật dài 150 m, rộng 30 m xem được bao nhiêu mét vuông và so với 1,8 ha.","en":"Find the area of a 150 m by 30 m rectangle in square metres and compare it with 1.8 ha."}},
            {"vi":"1 200 m","en":"1 200 m","loi":{"vi":"Số này đổi nhầm 1,8 ha thành 180 000 m². Đổi lại 1,8 ha ra mét vuông theo mốc 1 ha = 10 000 m².","en":"This converts 1.8 ha as 180 000 m². Re-convert 1.8 ha using 1 ha = 10 000 m²."}}],
          {"vi":"Đổi 1,8 ha = 18 000 m². Chiều rộng cánh đồng là 18 000 : 150 = 120 m.","en":"Convert 1.8 ha = 18 000 m². The width of the field is 18 000 ÷ 150 = 120 m."}),
        q("m5-au-calc-tt4", "m5-area-units", 3,
          {"vi":"Biểu đồ ghi diện tích bốn khu vườn cây ăn quả (giả sử). Mai bảo tổng diện tích cả bốn khu vườn vừa đúng 1 km². Nhận xét nào đúng?","en":"The bar chart shows made-up areas of four orchards. Mai says the total area of all four orchards is exactly 1 km². Which comment is right?"},
          {"vi":"Mai đúng vì tổng là 100 ha bằng 1 km²","en":"Mai is right; 100 ha equals 1 km²"},
          [{"vi":"Mai sai vì tổng là 100 ha bằng 10 km²","en":"Mai is wrong; 100 ha equals 10 km²","loi":{"vi":"Tổng số héc-ta đúng nhưng mốc đổi sang km² bị nhầm. Nhớ lại 1 km² gồm bao nhiêu ô 1 ha.","en":"The hectare total is right, but the km² conversion is off. Recall how many hectares make 1 km²."}},
            {"vi":"Mai sai vì tổng mới là 90 ha, chưa tới 1 km²","en":"Mai is wrong; the total is only 90 ha","loi":{"vi":"Cộng lại cẩn thận chiều cao cả bốn cột trên biểu đồ rồi so với mốc 1 km².","en":"Add the heights of all four bars on the chart carefully and compare with 1 km²."}},
            {"vi":"Mai sai vì 1 km² phải bằng 1 000 ha","en":"Mai is wrong; 1 km² must equal 1 000 ha","loi":{"vi":"Cách này nhầm 1 km = 1 000 m với đơn vị diện tích. Hình vuông cạnh 1 km gồm 10 × 10 ô cạnh 100 m.","en":"This confuses 1 km = 1 000 m with area units. A 1 km square holds 10 × 10 squares of 100 m."}}],
          {"vi":"Tổng diện tích bốn khu vườn là 20 + 35 + 15 + 30 = 100 ha. Vì 100 ha = 1 km² nên Mai nói đúng.","en":"The four orchards total 20 + 35 + 15 + 30 = 100 ha. Since 100 ha = 1 km², Mai is right."},
          {"loai":"cot","donVi":{"vi":"ha","en":"ha"},"vach":5,"cot":[{"so":20,"nhan":{"vi":"Vườn 1","en":"Plot 1"}},{"so":35,"nhan":{"vi":"Vườn 2","en":"Plot 2"}},{"so":15,"nhan":{"vi":"Vườn 3","en":"Plot 3"}},{"so":30,"nhan":{"vi":"Vườn 4","en":"Plot 4"}}],"alt":{"vi":"Biểu đồ cột đơn vị ha, mỗi vạch 5 ha: Vườn 1 là 20 ha, Vườn 2 là 35 ha, Vườn 3 là 15 ha, Vườn 4 là 30 ha.","en":"Bar chart in ha, each tick 5 ha: Plot 1 is 20, Plot 2 is 35, Plot 3 is 15, Plot 4 is 30."}}),
        q("m5-au-apply-tt3", "m5-area-units", 0,
          {"vi":"Bản vẽ lưới ô vuông của một trang trại có các ô bằng nhau (giả sử). Phần tô màu là khu trồng rau rộng 2,4 ha. Cả trang trại rộng bao nhiêu héc-ta?","en":"A farm grid has equal squares (made up). The shaded vegetable patch has an area of 2.4 ha. What is the total area of the whole farm in hectares?"},
          {"vi":"6 ha","en":"6 ha"},
          [{"vi":"3,6 ha","en":"3.6 ha","loi":{"vi":"Số này mới là diện tích của 18 ô trắng chưa tô màu. Đọc lại câu hỏi xem đề hỏi phần trắng hay cả trang trại.","en":"This is only the area of the 18 blank squares. Re-read whether the question asks for the blank part or the whole farm."}},
            {"vi":"4,8 ha","en":"4.8 ha","loi":{"vi":"Đếm xem số ô cả trang trại gấp mấy lần số ô tô màu: 30 ô không phải gấp đôi 12 ô.","en":"Count how many total squares there are compared to shaded squares: 30 is not double 12."}},
            {"vi":"60 ha","en":"60 ha","loi":{"vi":"Số này nhầm mỗi ô rộng 2 ha thay vì 0,2 ha. Thử nhân 12 ô tô màu với 2 ha xem có ra 2,4 ha không.","en":"This treats each square as 2 ha instead of 0.2 ha. Multiply 12 shaded squares by 2 ha to see if you get 2.4 ha."}}],
          {"vi":"Phần tô màu có 12 ô rộng 2,4 ha nên mỗi ô rộng 2,4 : 12 = 0,2 ha. Cả trang trại có 30 ô nên rộng 30 × 0,2 = 6 ha.","en":"12 shaded squares equal 2.4 ha, so 1 square is 2.4 ÷ 12 = 0.2 ha. All 30 squares equal 30 × 0.2 = 6 ha."},
          {"loai":"luoi","dong":["######","######","......","......","......"],"alt":{"vi":"Lưới ô vuông 5 hàng 6 cột (30 ô), trong đó 2 hàng đầu gồm 12 ô được tô màu và 3 hàng dưới gồm 18 ô để trắng.","en":"5-by-6 grid (30 squares) with the top 2 rows (12 squares) shaded and the bottom 3 rows (18 squares) blank."}}),
        q("m5-au-apply-tt4", "m5-area-units", 2,
          {"vi":"Một xã muốn chọn khu đất hình chữ nhật (giả sử) làm công viên sao cho diện tích lớn hơn 1 ha nhưng chu vi không quá 500 m. Kích thước nào đạt cả hai yêu cầu?","en":"A town wants a rectangular park (made up) with area over 1 ha and perimeter at most 500 m. Which dimensions meet both conditions?"},
          {"vi":"Dài 150 m, rộng 80 m","en":"150 m long, 80 m wide"},
          [{"vi":"Dài 120 m, rộng 80 m","en":"120 m long, 80 m wide","loi":{"vi":"Chu vi đạt yêu cầu nhưng hãy tính diện tích ra mét vuông rồi so với 1 ha (10 000 m²).","en":"The perimeter fits, but calculate the area in square metres and compare it with 1 ha (10 000 m²)."}},
            {"vi":"Dài 200 m, rộng 60 m","en":"200 m long, 60 m wide","loi":{"vi":"Diện tích lớn hơn 1 ha nhưng hãy tính chu vi mảnh đất này xem có vượt quá 500 m không.","en":"The area exceeds 1 ha, but calculate this rectangle's perimeter to see if it goes over 500 m."}},
            {"vi":"Dài 100 m, rộng 100 m","en":"100 m long, 100 m wide","loi":{"vi":"Mảnh đất này rộng bằng đúng 1 ha chứ chưa lớn hơn 1 ha. Đọc kĩ lại điều kiện diện tích trong đề.","en":"This plot is exactly 1 ha, not strictly over 1 ha. Re-read the area requirement in the problem."}}],
          {"vi":"Mảnh 150 m × 80 m có diện tích 12 000 m² = 1,2 ha (lớn hơn 1 ha) và chu vi (150 + 80) × 2 = 460 m (không quá 500 m).","en":"150 m by 80 m gives 12 000 m² = 1.2 ha (over 1 ha) and perimeter (150 + 80) × 2 = 460 m (at most 500 m)."})
      ]
    },
    {
      id: "toan5-hb-ti-le-hieu-ti", title: {"vi":"Toán 5 · Hai bước: tỉ lệ bản đồ, hiệu và tỉ số, máy tính","en":"Maths 5 · Two steps: map scale, difference and ratio, calculator"}, goal: GOAL,
      levels: [
        lv("m5-sc-real", "Từ bản đồ ra độ dài thật", "From the map to real lengths"),
        lv("m5-sc-draw", "Từ độ dài thật ra bản đồ", "From real lengths to the map"),
        lv("m5-dr-solve", "Tìm hai số khi biết hiệu và tỉ số", "Finding two numbers from difference and ratio"),
        lv("m5-dr-apply", "Dùng hiệu và tỉ số", "Using difference and ratio"),
        lv("m5-ca-keys", "Bấm máy tính cầm tay", "Pressing calculator keys"),
        lv("m5-ca-check", "Kiểm kết quả trên màn hình", "Checking the screen")
      ],
      questions: [
        q("m5-sc-real-tt3", "m5-map-scale", 2,
          {"vi":"Một bản đồ bị rách góc ghi tỉ lệ (giả sử). Đoạn đường từ trường tới bưu điện đo bằng thước như hình ứng với 250 m ngoài thực tế. Bản đồ đó có tỉ lệ nào?","en":"A map's scale corner is torn off (made up). The road from school to the post office measured on the ruler represents 250 m in reality. What is the map scale?"},
          {"vi":"1 : 5 000","en":"1 : 5 000"},
          [{"vi":"1 : 50","en":"1 : 50","loi":{"vi":"Cách này chia thẳng 250 m cho 5 cm mà quên đổi về cùng đơn vị xăng-ti-mét. Đổi 250 m ra cm trước khi chia.","en":"This divides 250 m by 5 cm without converting to the same unit first. Convert 250 m to cm before dividing."}},
            {"vi":"1 : 500","en":"1 : 500","loi":{"vi":"Thử nhân ngược 5 cm với 500 rồi đổi ra mét xem có bằng đúng 250 m ngoài thực tế không.","en":"Try multiplying 5 cm by 500 and converting to metres to see if you get 250 m."}},
            {"vi":"1 : 25 000","en":"1 : 25 000","loi":{"vi":"Số 25 000 cm là độ dài thật của cả đoạn 5 cm chứ chưa chia để tìm ứng với 1 cm trên bản đồ.","en":"25 000 cm is the real length of all 5 cm, not yet divided to find what 1 cm represents."}}],
          {"vi":"Đoạn đường trên bản đồ dài 6 − 1 = 5 cm. Đổi 250 m = 25 000 cm. Tỉ lệ bản đồ là 5 : 25 000 = 1 : 5 000.","en":"The map segment is 6 − 1 = 5 cm. Converting 250 m = 25 000 cm gives a scale of 5 : 25 000 = 1 : 5 000."},
          {"loai":"thuoc","dai":10,"tu":1,"den":6,"nhan":{"vi":"Đoạn đường","en":"Road segment"},"alt":{"vi":"Thước dài 10 cm, đoạn đường đặt từ vạch 1 cm đến vạch 6 cm.","en":"10 cm ruler with the road segment from the 1 cm mark to the 6 cm mark."}}),
        q("m5-sc-real-tt4", "m5-map-scale", 0,
          {"vi":"Con đường 600 m (giả sử) vẽ trên bản đồ A (1 : 10 000) và bản đồ B (1 : 20 000). Tuấn bảo nét vẽ ở bản đồ B dài gấp đôi bản đồ A. Tuấn đúng hay sai?","en":"The same 600 m road (made up) is drawn on Map A (1 : 10 000) and Map B (1 : 20 000). Tuan says the line on Map B is twice as long as on Map A. Is he right?"},
          {"vi":"Sai vì bản đồ B thu nhỏ mạnh hơn, nét vẽ ngắn một nửa","en":"Wrong; Map B shrinks more, so its line is half as long"},
          [{"vi":"Đúng vì 20 000 lớn gấp đôi 10 000","en":"Right because 20 000 is twice 10 000","loi":{"vi":"Số mẫu tỉ lệ càng lớn thì bản đồ thu nhỏ càng mạnh. Thử tính trực tiếp số xăng-ti-mét của 600 m trên từng bản đồ.","en":"A larger scale number shrinks the drawing more. Calculate the actual centimetres for 600 m on each map."}},
            {"vi":"Sai vì hai bản đồ vẽ cùng một đường nên nét vẽ bằng nhau","en":"Wrong because both maps show the same road equally long","loi":{"vi":"Hai bản đồ có tỉ lệ thu nhỏ khác nhau nên nét vẽ không bằng nhau. Đổi 600 m ra cm rồi chia cho từng mẫu số.","en":"Different map scales give different drawing lengths. Convert 600 m to cm and divide by each scale number."}},
            {"vi":"Sai vì bản đồ B vẽ dài hơn bản đồ A 10 cm","en":"Wrong because Map B draws the road 10 cm longer","loi":{"vi":"Thử tính độ dài trên giấy ở từng bản đồ (60 000 cm chia 10 000 và chia 20 000) rồi so sánh hai kết quả.","en":"Find the paper length on each map (60 000 cm divided by 10 000 and by 20 000) and compare."}}],
          {"vi":"Đổi 600 m = 60 000 cm. Bản đồ A vẽ 6 cm, bản đồ B vẽ 3 cm. Mẫu tỉ lệ gấp đôi thì nét vẽ ngắn một nửa nên Tuấn sai.","en":"600 m = 60 000 cm. Map A draws 6 cm and Map B draws 3 cm. Doubling the scale denominator halves the drawn length, so Tuan is wrong."}),
        q("m5-sc-draw-tt3", "m5-map-scale", 3,
          {"vi":"Trên sơ đồ phòng tập thể dục vẽ theo tỉ lệ 1 : 200 (giả sử), chiều dài vẽ 12 cm và chiều rộng vẽ 7 cm. Ngoài thực tế, chiều dài hơn chiều rộng bao nhiêu mét?","en":"On a 1 : 200 gym floor plan (made up), the length is 12 cm and the width is 7 cm. In reality, how many metres longer is the length than the width?"},
          {"vi":"10 m","en":"10 m"},
          [{"vi":"100 m","en":"100 m","loi":{"vi":"Số này đổi nhầm 1 000 cm thành 100 m. Nhớ mốc 1 m = 100 cm rồi đổi lại phần hiệu độ dài thật.","en":"This converts 1 000 cm as 100 m. Use 1 m = 100 cm to convert the real length difference again."}},
            {"vi":"38 m","en":"38 m","loi":{"vi":"Số này là tổng của chiều dài thật và chiều rộng thật. Đọc kĩ câu hỏi xem đề hỏi tổng hay hiệu hai cạnh.","en":"This is the sum of the real length and width. Re-read whether the question asks for the sum or the difference."}},
            {"vi":"1 m","en":"1 m","loi":{"vi":"Thử tính riêng chiều dài thật (12 × 200 cm) và chiều rộng thật (7 × 200 cm), đổi ra mét rồi tìm hiệu.","en":"Find the real length (12 × 200 cm) and real width (7 × 200 cm) in metres first, then subtract."}}],
          {"vi":"Trên sơ đồ chiều dài hơn chiều rộng 12 − 7 = 5 cm. Ngoài thực tế hơn 5 × 200 = 1 000 cm = 10 m (dài 24 m, rộng 14 m).","en":"On the plan, length exceeds width by 12 − 7 = 5 cm. In reality, 5 × 200 = 1 000 cm = 10 m (24 m vs 14 m)."}),
        q("m5-sc-draw-tt4", "m5-map-scale", 1,
          {"vi":"Cần vẽ con đường dài 800 m (giả sử) lên khung giấy rộng tối đa 10 cm, nhưng nét vẽ phải dài ít nhất 5 cm cho dễ nhìn. Trong bảng, tỉ lệ nào đạt cả hai yêu cầu?","en":"A 800 m road (made up) must fit inside a 10 cm paper frame yet be at least 5 cm long for clarity. Which scale in the table meets both?"},
          {"vi":"Tỉ lệ B","en":"Scale B"},
          [{"vi":"Tỉ lệ A","en":"Scale A","loi":{"vi":"Thử đổi 800 m ra cm rồi chia cho 5 000 xem nét vẽ có bị tràn ra ngoài khung giấy 10 cm không.","en":"Convert 800 m to cm and divide by 5 000 to see if the line overflows the 10 cm frame."}},
            {"vi":"Tỉ lệ C","en":"Scale C","loi":{"vi":"Tỉ lệ này vẽ vừa khung 10 cm, nhưng hãy tính độ dài nét vẽ xem có đạt tối thiểu 5 cm hay chưa.","en":"This fits inside 10 cm, but check if the drawn line reaches the 5 cm minimum."}},
            {"vi":"Tỉ lệ D","en":"Scale D","loi":{"vi":"Mẫu số tỉ lệ quá lớn làm nét vẽ rất ngắn. Tính số xăng-ti-mét ứng với từng dòng để chọn đúng khoảng 5 cm đến 10 cm.","en":"This scale shrinks the line too much. Calculate the centimetres for each row to stay between 5 cm and 10 cm."}}],
          {"vi":"Đổi 800 m = 80 000 cm. Tỉ lệ A ra 16 cm (tràn khung), B ra 8 cm (vừa từ 5 đến 10 cm), C ra 4 cm, D ra 2 cm (quá ngắn). Chọn Tỉ lệ B.","en":"800 m = 80 000 cm. Scale A gives 16 cm (too long), B gives 8 cm (fits 5–10 cm), C gives 4 cm, D gives 2 cm. Pick Scale B."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Code"},{"vi":"Tỉ lệ","en":"Scale"}],"hang":[[{"vi":"Tỉ lệ A","en":"Scale A"},"1 : 5 000"],[{"vi":"Tỉ lệ B","en":"Scale B"},"1 : 10 000"],[{"vi":"Tỉ lệ C","en":"Scale C"},"1 : 20 000"],[{"vi":"Tỉ lệ D","en":"Scale D"},"1 : 40 000"]],"alt":{"vi":"Bảng hai cột Mẫu và Tỉ lệ. Tỉ lệ A: 1 : 5 000. Tỉ lệ B: 1 : 10 000. Tỉ lệ C: 1 : 20 000. Tỉ lệ D: 1 : 40 000.","en":"Two-column table Code and Scale. Scale A: 1 : 5 000. Scale B: 1 : 10 000. Scale C: 1 : 20 000. Scale D: 1 : 40 000."}}),
        q("m5-dr-solve-tt3", "m5-difference-ratio", 1,
          {"vi":"Lúc đầu, số táo ở thùng nhỏ và thùng lớn có tỉ số 2 : 5 (giả sử). Sau khi lấy bớt 15 quả ở thùng lớn, thùng lớn vẫn nhiều hơn thùng nhỏ 21 quả. Lúc đầu thùng nhỏ có bao nhiêu quả?","en":"Initially, apples in a small and large basket are in the ratio 2 : 5 (made up). After 15 apples are taken from the large basket, it still has 21 more than the small one. How many apples did the small basket start with?"},
          {"vi":"24 quả","en":"24 apples"},
          [{"vi":"14 quả","en":"14 apples","loi":{"vi":"Số này dùng hiệu 21 quả lúc sau mà chưa khôi phục hiệu lúc đầu trước khi lấy bớt 15 quả.","en":"This uses the later difference of 21 without restoring the starting difference before 15 apples were removed."}},
            {"vi":"60 quả","en":"60 apples","loi":{"vi":"Số này là số táo lúc đầu của thùng lớn. Đọc lại câu hỏi xem đề hỏi thùng nhỏ hay thùng lớn.","en":"This is the starting count of the large basket. Re-read whether the question asks for the small or large basket."}},
            {"vi":"12 quả","en":"12 apples","loi":{"vi":"Số này mới là giá trị của 1 phần bằng nhau. Nhìn tỉ số 2 : 5 xem thùng nhỏ gồm mấy phần.","en":"This is only the value of 1 equal part. Check the 2 : 5 ratio to see how many parts the small basket has."}}],
          {"vi":"Lúc đầu thùng lớn hơn thùng nhỏ 21 + 15 = 36 quả. Hiệu 5 − 2 = 3 phần nên 1 phần là 12 quả, thùng nhỏ có 12 × 2 = 24 quả.","en":"Initially the large basket had 21 + 15 = 36 more apples. Difference in parts: 5 − 2 = 3, so 1 part = 12, and the small basket had 12 × 2 = 24 apples."}),
        q("m5-dr-solve-tt4", "m5-difference-ratio", 3,
          {"vi":"Số bi của hộp xanh và hộp đỏ có tỉ số 3 : 5, hộp xanh ít hơn 24 viên. Nga lấy ra mỗi hộp 6 viên rồi nói: “Hiệu số bi vẫn không đổi.” Nhận xét nào đúng?","en":"A blue and a red box hold marbles in the ratio 3 : 5; the blue box has 24 fewer. Nga takes 6 from each box and says, “The difference stays the same.” Which comment is right?"},
          {"vi":"Nga nói đúng, hộp xanh còn 30 viên","en":"Nga is right; the blue box has 30 left"},
          [{"vi":"Nga nói đúng, hộp xanh còn 36 viên","en":"Nga is right; the blue box has 36 left","loi":{"vi":"Số này là số bi hộp xanh trước khi lấy ra. Thử đọc lại xem Nga đã làm gì với mỗi hộp.","en":"This is the blue box before any were taken out. Read again what Nga did to each box."}},
            {"vi":"Nga nói sai, hiệu chỉ còn 18 viên","en":"Nga is wrong; the difference is now 18","loi":{"vi":"Thử với hai hộp nhỏ 10 viên và 14 viên, lấy ra mỗi hộp 2 viên rồi so lại.","en":"Try two small boxes of 10 and 14, take 2 from each, then compare again."}},
            {"vi":"Nga nói sai, hiệu chỉ còn 12 viên","en":"Nga is wrong; the difference is now 12","loi":{"vi":"Cách này trừ cả hai lần 6 viên vào hiệu. Thử với hai hộp nhỏ 10 viên và 14 viên.","en":"This takes both sixes off the difference. Try it with two small boxes of 10 and 14."}}],
          {"vi":"Hiệu 24 ứng với 2 phần, 1 phần là 12, nên hộp xanh 36, hộp đỏ 60 viên. Lấy mỗi hộp 6 viên còn 30 và 54, hiệu vẫn là 24.","en":"24 is 2 parts, so 1 part is 12: blue 36, red 60. After taking 6 from each: 30 and 54, still 24 apart."}),
        q("m5-dr-apply-tt3", "m5-difference-ratio", 0,
          {"vi":"Cách đây 3 năm, tuổi mẹ gấp 5 lần tuổi con và mẹ hơn con 28 tuổi (giả sử). Hỏi năm nay con bao nhiêu tuổi?","en":"Three years ago, a mother was 5 times as old as her child and 28 years older (made up). How old is the child this year?"},
          {"vi":"10 tuổi","en":"10 years old"},
          [{"vi":"7 tuổi","en":"7 years old","loi":{"vi":"Số này là tuổi con cách đây 3 năm. Đọc lại câu hỏi xem đề hỏi tuổi lúc trước hay tuổi năm nay.","en":"This is the child's age 3 years ago. Re-read whether the question asks for then or this year."}},
            {"vi":"4 tuổi","en":"4 years old","loi":{"vi":"Năm nay phải nhiều tuổi hơn cách đây 3 năm chứ không ít đi. Thử trừ 3 từ tuổi năm nay xem có khớp tuổi lúc trước không.","en":"This year is older than 3 years ago, not younger. Subtract 3 from this year's age to check if it matches."}},
            {"vi":"38 tuổi","en":"38 years old","loi":{"vi":"Số này là tuổi của mẹ năm nay. Kiểm tra lại đề bài hỏi tuổi mẹ hay tuổi con.","en":"This is the mother's age this year. Check whether the question asks for the mother's or the child's age."}}],
          {"vi":"Cách đây 3 năm, hiệu 28 tuổi ứng với 5 − 1 = 4 phần, nên con lúc đó 28 : 4 = 7 tuổi. Năm nay con 7 + 3 = 10 tuổi.","en":"Three years ago, 28 years matched 5 − 1 = 4 parts, so the child was 28 ÷ 4 = 7. This year the child is 7 + 3 = 10."}),
        q("m5-dr-apply-tt4", "m5-difference-ratio", 2,
          {"vi":"Tiền tiết kiệm của chị gấp 3 lần của em và nhiều hơn em 110 000 đồng (giả sử). Em muốn mua một bộ đồ trong bảng sao cho đủ tiền và còn dư ít nhất 10 000 đồng. Em chọn bộ nào?","en":"An older sister has 3 times her younger sibling's savings and 110 000 dong more (made up). The sibling wants one set from the table with at least 10 000 dong left over. Which set fits?"},
          {"vi":"Bộ C","en":"Set C"},
          [{"vi":"Bộ A","en":"Set A","loi":{"vi":"Tính số tiền của em từ hiệu 110 000 đồng và tỉ số 1 : 3, rồi so với giá của bộ này xem có đủ tiền mua không.","en":"Find the sibling's savings from the 110 000 difference and 1 : 3 ratio, then check if they can afford this set."}},
            {"vi":"Bộ B","en":"Set B","loi":{"vi":"Em đủ tiền mua bộ này nhưng hãy trừ giá tiền khỏi số tiền của em xem còn dư đủ 10 000 đồng không.","en":"The sibling can buy this set, but subtract its price from their savings to check if at least 10 000 dong remains."}},
            {"vi":"Bộ D","en":"Set D","loi":{"vi":"Giá bộ này ứng với số tiền của chị chứ không phải của em. Kiểm tra xem ai là người mua đồ trong đề.","en":"This price fits the older sister's savings, not the younger sibling's. Re-read who is buying the set."}}],
          {"vi":"Hiệu 110 000 đ ứng với 3 − 1 = 2 phần nên em có 55 000 đ. Muốn dư ít nhất 10 000 đ chỉ mua món từ 45 000 đ trở xuống: Bộ C.","en":"110 000 dong equals 3 − 1 = 2 parts, so the sibling has 55 000 dong. Keeping at least 10 000 dong means spending at most 45 000 dong: Set C."},
          {"loai":"bang","cot":[{"vi":"Bộ đồ","en":"Set"},{"vi":"Giá tiền","en":"Price"}],"hang":[[{"vi":"Bộ A","en":"Set A"},"60 000 đ"],[{"vi":"Bộ B","en":"Set B"},"50 000 đ"],[{"vi":"Bộ C","en":"Set C"},"42 000 đ"],[{"vi":"Bộ D","en":"Set D"},"150 000 đ"]],"alt":{"vi":"Bảng hai cột Bộ đồ và Giá tiền. Bộ A: 60 000 đ. Bộ B: 50 000 đ. Bộ C: 42 000 đ. Bộ D: 150 000 đ.","en":"Two-column table Set and Price. Set A: 60 000 d. Set B: 50 000 d. Set C: 42 000 d. Set D: 150 000 d."}}),
        q("m5-ca-keys-tt3", "m5-calculator", 2,
          {"vi":"Cô giáo chia đều một số quyển vở thành 6 chồng, mỗi chồng đúng 14 quyển và còn dư 3 quyển (giả sử). Nếu bấm tổng số vở chia cho 6 trên máy tính cầm tay thì màn hình hiện số nào?","en":"A teacher splits notebooks evenly into 6 stacks of 14 with 3 left over (made up). If you divide the total notebooks by 6 on a calculator, what decimal appears?"},
          {"vi":"14 phẩy 5","en":"14.5"},
          [{"vi":"14 phẩy 3","en":"14.3","loi":{"vi":"Cách này ghép thẳng số dư 3 vào sau dấu phẩy. Nhớ lại 3 chia cho 6 bằng bao nhiêu phần mười.","en":"This places the remainder 3 right after the decimal point. Check what 3 divided by 6 equals as a decimal."}},
            {"vi":"14 phẩy 2","en":"14.2","loi":{"vi":"Thử tính tổng số quyển vở rồi lấy phần dư 3 chia cho 6 xem bằng một nửa hay bằng 2 phần mười.","en":"Find the total notebooks and divide the remainder 3 by 6 to see whether it equals half or two tenths."}},
            {"vi":"15 phẩy 5","en":"15.5","loi":{"vi":"Thử nhân ngược 15 phẩy 5 với 6 xem có lớn hơn tổng số vở ban đầu không.","en":"Try multiplying 15.5 by 6 to see if it exceeds the original number of notebooks."}}],
          {"vi":"Tổng số vở là 14 × 6 + 3 = 87 quyển. Bấm 87 : 6 được 14,5 (vì 3 : 6 = 0,5), nên màn hình hiện 14 phẩy 5.","en":"Total notebooks: 14 × 6 + 3 = 87. Dividing 87 ÷ 6 gives 14.5 (since 3 ÷ 6 = 0.5)."}),
        q("m5-ca-keys-tt4", "m5-calculator", 0,
          {"vi":"Minh định bấm 360 + 145 nhưng gõ nhầm thành 360 + 148 và chưa bấm dấu bằng. Minh sửa theo sơ đồ ba bước trên máy tính có phím AC, C, DEL. Sơ đồ sai ở bước nào?","en":"Minh meant to type 360 + 145 but typed 360 + 148 without pressing equals. Minh fixes it in three steps on a calculator with AC, C, DEL. Which step is wrong?"},
          {"vi":"Sai ở bước 3","en":"Step 3 is wrong"},
          [{"vi":"Sai ở bước 1","en":"Step 1 is wrong","loi":{"vi":"Rà lại công dụng của từng phím xoá AC, C, DEL rồi xem phím nào đã bị bấm không đúng lúc trong sơ đồ.","en":"Review what AC, C, and DEL each erase, then check which key in the chart is pressed at the wrong moment."}},
            {"vi":"Sai ở bước 2","en":"Step 2 is wrong","loi":{"vi":"Nhớ lại phím DEL chỉ xoá một chữ số cuối. Xem tiếp ô sau đó xem Minh bấm phím gì tiếp theo.","en":"Recall that DEL erases only the last digit. Check what key Minh presses right after that."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Thử theo dõi màn hình máy tính qua từng ô trong sơ đồ xem phép cộng 360 + 14 có còn giữ lại được không.","en":"Trace the calculator screen box by box to see if 360 + 14 stays on the screen until the end."}}],
          {"vi":"Sau khi bấm DEL xoá số 8, chỉ cần gõ số 5 rồi bấm =. Bấm thêm phím AC ở bước 3 sẽ xoá sạch cả phép tính 360 + 14 về 0.","en":"After pressing DEL to erase 8, just type 5 and equals. Pressing AC in step 3 clears the entire 360 + 14 calculation back to 0."},
          {"loai":"day","o":[{"vi":"1. Màn hình đang hiện 148","en":"1. Screen shows 148"},{"vi":"2. Bấm DEL xoá số 8","en":"2. Press DEL to erase 8"},{"vi":"3. Bấm AC rồi gõ 5","en":"3. Press AC then type 5"}],"alt":{"vi":"Sơ đồ ba bước: 1. Màn hình đang hiện 148, 2. Bấm DEL xoá số 8, 3. Bấm AC rồi gõ 5.","en":"Three-step chart: 1. Screen shows 148, 2. Press DEL to erase 8, 3. Press AC then type 5."}}),
        q("m5-ca-check-tt3", "m5-calculator", 3,
          {"vi":"Một trường mua 24 bộ bàn ghế, mỗi bộ giá 450 000 đồng (giả sử). Người tính tiền bấm máy thấy hiện 1 080 000 đồng. Dựa vào ước lượng, người đó đã bấm nhầm điều gì?","en":"A school buys 24 desk sets at 450 000 dong each (made up). The calculator shows 1 080 000 dong. Using estimation, what mistake was made?"},
          {"vi":"Gõ thiếu một chữ số 0 ở giá tiền","en":"Missed one zero in the price"},
          [{"vi":"Gõ thừa một chữ số 0 ở giá tiền","en":"Typed an extra zero in the price","loi":{"vi":"Ước lượng 20 × 450 000 đã tới 9 000 000 đồng. Số trên màn hình lớn hơn hay nhỏ hơn ước lượng 10 lần?","en":"Estimating 20 × 450 000 already gives 9 000 000. Is the screen number 10 times bigger or smaller than that?"}},
            {"vi":"Bấm nhầm dấu cộng thay cho dấu nhân","en":"Pressed plus instead of multiply","loi":{"vi":"Nếu bấm cộng 24 + 450 000 thì kết quả chỉ hơn 450 000 đồng, khác xa 1 080 000 đồng. So sánh với tích ước lượng.","en":"Adding 24 + 450 000 gives just over 450 000, far from 1 080 000. Compare with the estimated product."}},
            {"vi":"Không bấm nhầm vì kết quả đã hợp lí","en":"No mistake; the result is reasonable","loi":{"vi":"Chỉ riêng 10 bộ bàn ghế đã tốn 4 500 000 đồng. So sánh con số đó với số đang hiện trên màn hình.","en":"Just 10 sets already cost 4 500 000 dong. Compare that with the number shown on the screen."}}],
          {"vi":"Ước lượng 20 × 450 000 = 9 000 000 đồng, tích đúng là 24 × 450 000 = 10 800 000 đồng. Máy hiện 1 080 000 (nhỏ hơn 10 lần) vì gõ thiếu một chữ số 0.","en":"Estimate 20 × 450 000 = 9 000 000; exact is 10 800 000. Showing 1 080 000 (10 times smaller) means one zero was missed."}),
        q("m5-ca-check-tt4", "m5-calculator", 1,
          {"vi":"Vy bấm 398 × 21, máy hiện 8 352. Ước lượng 400 × 20 = 8 000. Nhận xét nào đúng về số trên máy?","en":"Vy enters 398 × 21 and the calculator shows 8 352. An estimate is 400 × 20 = 8 000. Which comment about the screen is right?"},
          {"vi":"Sai, vì chữ số cuối của tích phải là 8","en":"Wrong; the last digit of the product must be 8"},
          [{"vi":"Đúng, vì số này gần với 8 000","en":"Right; it is close to 8 000","loi":{"vi":"Ước lượng chỉ giúp phát hiện số lệch nhiều. Thử nhân riêng hai chữ số hàng đơn vị.","en":"An estimate only catches big errors. Multiply just the two ones digits."}},
            {"vi":"Sai, vì tích đúng phải bé hơn 8 000","en":"Wrong; the product must be less than 8 000","loi":{"vi":"Khi ước lượng, 398 tăng lên chút ít nhưng 21 lại giảm. Thử tính 398 × 20 trước.","en":"In the estimate 398 went up a little but 21 went down. Work out 398 × 20 first."}},
            {"vi":"Sai, vì số này lệch ước lượng quá nhiều","en":"Wrong; it is too far from the estimate","loi":{"vi":"Thử tính 398 × 20 rồi thêm một lần 398, xem lệch bao nhiêu so với 8 000.","en":"Work out 398 × 20, add one more 398, and see how far it is from 8 000."}}],
          {"vi":"Hàng đơn vị: 8 × 1 = 8 nên tích phải tận cùng là 8. Tính lại: 398 × 20 + 398 = 7 960 + 398 = 8 358. Vy đã bấm nhầm.","en":"Ones digits: 8 × 1 = 8, so the product ends in 8. Check: 398 × 20 + 398 = 7 960 + 398 = 8 358. Vy pressed a wrong key."})
      ]
    },
    {
      id: "toan5-hb-thoi-gian-van-toc", title: {"vi":"Toán 5 · Hai bước: thời gian và vận tốc","en":"Maths 5 · Two steps: time and speed"}, goal: GOAL,
      levels: [
        lv("m5-tc-mul", "Nhân số đo thời gian", "Multiplying times"),
        lv("m5-tc-div", "Chia số đo thời gian", "Dividing times"),
        lv("m5-sp-calc", "Tính vận tốc", "Working out speed"),
        lv("m5-sp-motion", "Hai xe cùng chuyển động", "Two bikes moving")
      ],
      questions: [
        q("m5-tc-mul-tt3", "m5-time-calc", 1,
          {"vi":"Buổi sáng, cô thợ nướng liền 3 mẻ bánh, mỗi mẻ hết 55 phút (giả sử) và xong đúng lúc đồng hồ chỉ trong hình. Cô bắt đầu nướng mẻ đầu lúc mấy giờ sáng?","en":"In the morning, a baker bakes 3 batches back-to-back taking 55 minutes each (made up) and finishes at the clock time shown. When did she start?"},
          {"vi":"8 giờ 30 phút","en":"8:30 AM"},
          [{"vi":"9 giờ 30 phút","en":"9:30 AM","loi":{"vi":"Thử cộng 2 giờ 45 phút vào mốc này xem có vượt qua 11 giờ 15 phút trên đồng hồ không.","en":"Try adding 2 hours 45 minutes to this time to see if it goes past 11:15 on the clock."}},
            {"vi":"9 giờ 50 phút","en":"9:50 AM","loi":{"vi":"Cách này đổi nhầm 165 phút theo mốc 100 phút một giờ. Nhớ lại 1 giờ bằng 60 phút để đổi lại 55 phút × 3.","en":"This converts 165 minutes using 100 minutes per hour. Use 60 minutes per hour to convert 55 min × 3."}},
            {"vi":"14 giờ","en":"2:00 PM","loi":{"vi":"Giờ bắt đầu phải sớm hơn giờ xong trên đồng hồ. Thử lùi thời gian lại thay vì cộng thêm.","en":"The start time must be earlier than the finish time on the clock. Work backward instead of adding."}}],
          {"vi":"Ba mẻ bánh hết 55 × 3 = 165 phút = 2 giờ 45 phút. Đồng hồ chỉ 11 giờ 15 phút, lùi lại 2 giờ 45 phút được 8 giờ 30 phút sáng.","en":"Three batches take 55 × 3 = 165 min = 2 h 45 min. Counting back 2 h 45 min from 11:15 AM gives 8:30 AM."},
          {"loai":"dong-ho","mat":[{"gio":11,"phut":15,"nhan":{"vi":"Giờ xong (sáng)","en":"Finish (AM)"}}],"alt":{"vi":"Một mặt đồng hồ kim ghi nhãn Giờ xong (sáng), chỉ 11 giờ 15 phút.","en":"One analogue clock labelled Finish (AM) showing 11:15."}}),
        q("m5-tc-mul-tt4", "m5-time-calc", 3,
          {"vi":"Một máy đóng gói chạy đều trong 6 ngày liên tiếp (giả sử). Xưởng cần tổng thời gian chạy trong 6 ngày lớn hơn 1 ngày đêm (24 giờ) nhưng không quá 26 giờ. Lịch chạy mỗi ngày nào đạt yêu cầu?","en":"A packing machine runs evenly for 6 straight days (made up). The 6-day total must be over 1 full day (24 hours) but at most 26 hours. Which daily schedule fits?"},
          {"vi":"4 giờ 10 phút","en":"4 hours 10 minutes"},
          [{"vi":"3 giờ 50 phút","en":"3 hours 50 minutes","loi":{"vi":"Nhân lịch này với 6 ngày rồi đổi phút ra giờ theo mốc 60 xem tổng có vượt qua 24 giờ chưa.","en":"Multiply this schedule by 6 days and convert minutes using 60 per hour to check if it exceeds 24 hours."}},
            {"vi":"4 giờ 30 phút","en":"4 hours 30 minutes","loi":{"vi":"Nhân lịch này với 6 ngày xem tổng số giờ có vượt quá giới hạn 26 giờ của xưởng không.","en":"Multiply this schedule by 6 days to check whether the total goes over the 26-hour cap."}},
            {"vi":"4 giờ","en":"4 hours","loi":{"vi":"Nhân 4 giờ với 6 ngày được đúng 24 giờ, chưa lớn hơn 1 ngày đêm. Đọc kĩ lại hai mốc điều kiện trong đề.","en":"Multiplying 4 hours by 6 days gives exactly 24 hours, not strictly over 1 full day. Re-read both bounds."}}],
          {"vi":"4 giờ 10 phút × 6 = 24 giờ 60 phút = 25 giờ, nằm giữa 24 giờ và 26 giờ. Ba lịch còn lại lần lượt cho 23 giờ, 27 giờ và đúng 24 giờ nên loại.","en":"4 h 10 min × 6 = 24 h 60 min = 25 h, which is over 24 h and at most 26 h. The others give 23 h, 27 h, and 24 h."}),
        q("m5-tc-div-tt3", "m5-time-calc", 0,
          {"vi":"Bốn bạn chia đều một khoảng thời gian để biểu diễn văn nghệ, mỗi bạn được đúng 2 phút 35 giây (giả sử). Tổng thời gian ban đầu dành cho cả bốn bạn là bao lâu?","en":"Four students split a performance slot equally, getting 2 minutes 35 seconds each (made up). What was the total time for all four students?"},
          {"vi":"10 phút 20 giây","en":"10 minutes 20 seconds"},
          [{"vi":"9 phút 40 giây","en":"9 minutes 40 seconds","loi":{"vi":"Cách này đổi nhầm 100 giây thành 1 phút thay vì 60 giây. Kiểm tra lại 140 giây đổi được mấy phút dư mấy giây.","en":"This converts 100 seconds as 1 minute instead of 60 seconds. Re-convert 140 seconds into minutes and seconds."}},
            {"vi":"8 phút 35 giây","en":"8 minutes 35 seconds","loi":{"vi":"Số này mới nhân số phút với 4 mà quên nhân 35 giây với 4. Nhân cả hai đơn vị rồi đổi theo mốc 60 giây.","en":"This multiplies only the minutes by 4 and forgets to multiply 35 seconds by 4. Multiply both units."}},
            {"vi":"10 phút 40 giây","en":"10 minutes 40 seconds","loi":{"vi":"Thử chia ngược mốc này cho 4 bạn xem mỗi bạn có ra đúng 2 phút 35 giây không.","en":"Try dividing this time back by 4 students to see if each gets 2 minutes 35 seconds."}}],
          {"vi":"Tổng thời gian ban đầu là 2 phút 35 giây × 4 = 8 phút 140 giây. Đổi 140 giây = 2 phút 20 giây, vậy tổng là 10 phút 20 giây.","en":"Total time is 2 min 35 s × 4 = 8 min 140 s. Since 140 s = 2 min 20 s, the total is 10 minutes 20 seconds."}),
        q("m5-tc-div-tt4", "m5-time-calc", 2,
          {"vi":"Minh chia đều 8 giờ 20 phút cho 5 ca trực theo sơ đồ ba bước dưới đây (giả sử). Sơ đồ của Minh sai ở bước nào?","en":"Minh divides 8 hours 20 minutes equally among 5 shifts using the three-step chart (made up). Which step is wrong?"},
          {"vi":"Không sai bước nào","en":"No step is wrong"},
          [{"vi":"Sai ở bước 1","en":"Step 1 is wrong","loi":{"vi":"Thử kiểm tra phép chia có dư 8 chia 5: thương và số dư có khớp với 1 × 5 + 3 = 8 không.","en":"Check the division 8 divided by 5: verify whether 1 × 5 + 3 equals 8."}},
            {"vi":"Sai ở bước 2","en":"Step 2 is wrong","loi":{"vi":"Nhớ mốc 1 giờ = 60 phút để kiểm tra xem 3 giờ dư đổi ra bao nhiêu phút và gộp với 20 phút được mấy phút.","en":"Use 1 hour = 60 minutes to check the leftover 3 hours plus 20 minutes."}},
            {"vi":"Sai ở bước 3","en":"Step 3 is wrong","loi":{"vi":"Thử nhân ngược kết quả 1 giờ 40 phút với 5 ca trực rồi đổi phút ra giờ xem có bằng 8 giờ 20 phút không.","en":"Multiply 1 hour 40 minutes back by 5 shifts and convert minutes to see if you get 8 hours 20 minutes."}}],
          {"vi":"Cả ba bước đều đúng: 8 giờ : 5 được 1 giờ dư 3 giờ (= 180 phút), gộp thành 200 phút, chia 5 được 40 phút. Kết quả 1 giờ 40 phút, không sai bước nào.","en":"All three steps are right: 8 h ÷ 5 = 1 h remainder 3 h (180 min), plus 20 = 200 min, ÷ 5 = 40 min. Total 1 h 40 min; no step is wrong."},
          {"loai":"day","o":[{"vi":"1. 8:5 = 1 giờ dư 3","en":"1. 8÷5 = 1 h rem 3"},{"vi":"2. Đổi 3 giờ, tổng 200 phút","en":"2. Convert 3 h, total 200 min"},{"vi":"3. 200:5 = 40 phút","en":"3. 200÷5 = 40 min"}],"alt":{"vi":"Sơ đồ ba bước: 1. 8:5 = 1 giờ dư 3, 2. Đổi 3 giờ, tổng 200 phút, 3. 200:5 = 40 phút.","en":"Three-step chart: 1. 8÷5 = 1 h rem 3, 2. Convert 3 h, total 200 min, 3. 200÷5 = 40 min."}}),
        q("m5-sp-calc-tt3", "m5-speed", 2,
          {"vi":"Chú Hoà đạp xe đều với vận tốc 14 km/giờ trên quãng đường 21 km (giả sử) và tới nơi đúng lúc đồng hồ buổi sáng chỉ như hình. Chú Hoà xuất phát lúc mấy giờ?","en":"Uncle Hoa cycles steadily at 14 km/h for 21 km (made up) and arrives at the morning clock time shown. What time did he leave?"},
          {"vi":"8 giờ","en":"8:00 AM"},
          [{"vi":"7 giờ 40 phút","en":"7:40 AM","loi":{"vi":"Cách này đổi nhầm 1,5 giờ thành 1 giờ 50 phút. Nhớ lại 0,5 giờ là nửa giờ, tức bao nhiêu phút.","en":"This converts 1.5 hours as 1 hour 50 minutes. Recall how many minutes make half an hour (0.5 h)."}},
            {"vi":"11 giờ","en":"11:00 AM","loi":{"vi":"Giờ xuất phát phải ở trước giờ tới nơi trên đồng hồ. Lùi thời gian đi từ mốc 9 giờ 30 phút.","en":"Departure must be earlier than the arrival time on the clock. Count backward from 9:30 AM."}},
            {"vi":"8 giờ 30 phút","en":"8:30 AM","loi":{"vi":"Nếu đi trong 1 giờ với 14 km/giờ thì chỉ đi được 14 km. Tính lại thời gian đi hết 21 km.","en":"From 8:30 to 9:30 is only 1 hour, covering 14 km at 14 km/h. Recalculate the time for 21 km."}}],
          {"vi":"Thời gian đạp xe là 21 : 14 = 1,5 giờ = 1 giờ 30 phút. Lùi 1 giờ 30 phút từ 9 giờ 30 phút được 8 giờ sáng.","en":"Cycling time is 21 ÷ 14 = 1.5 hours = 1 h 30 min. Subtracting 1 h 30 min from 9:30 AM gives 8:00 AM."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":30,"nhan":{"vi":"Giờ tới (sáng)","en":"Arrival (AM)"}}],"alt":{"vi":"Một mặt đồng hồ kim ghi nhãn Giờ tới (sáng), chỉ 9 giờ 30 phút.","en":"One analogue clock labelled Arrival (AM) showing 9:30."}}),
        q("m5-sp-calc-tt4", "m5-speed", 0,
          {"vi":"Bảng ghi quãng đường và thời gian đạp xe đều của bốn bạn trên đường thẳng (giả sử). Cô giáo tìm bạn có vận tốc lớn hơn 12 km/giờ nhưng đi chưa tới 2 giờ. Đó là bạn nào?","en":"The table lists distance and time for four steady cyclists (made up). The teacher wants someone faster than 12 km/h who rode for under 2 hours. Who fits?"},
          {"vi":"Bình","en":"Binh"},
          [{"vi":"An","en":"An","loi":{"vi":"Tính vận tốc của bạn này và đối chiếu thời gian đi xem có đạt yêu cầu lớn hơn 12 km/giờ và chưa tới 2 giờ không.","en":"Find this rider's speed and check whether it is strictly over 12 km/h and under 2 hours."}},
            {"vi":"Chi","en":"Chi","loi":{"vi":"Bạn này đi chưa tới 2 giờ, nhưng hãy tính vận tốc bằng quãng đường chia thời gian xem có vượt 12 km/giờ không.","en":"This rider took under 2 hours, but divide distance by time to see if their speed beats 12 km/h."}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"Kiểm tra cả cột Thời gian lẫn vận tốc tính được của bạn này so với hai điều kiện trong đề.","en":"Check both the Time column and the calculated speed of this rider against both requirements."}}],
          {"vi":"An 12 km/giờ; Bình 21 : 1,5 = 14 km/giờ (lớn hơn 12) trong 1,5 giờ (chưa tới 2 giờ); Chi 10 km/giờ; Dũng 12 km/giờ. Chỉ Bình đạt.","en":"An 12 km/h, Binh 21 ÷ 1.5 = 14 km/h (over 12) in 1.5 h (under 2), Chi 10 km/h, Dung 12 km/h. Only Binh fits."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Đường","en":"Dist"},{"vi":"Thời gian","en":"Time"}],"hang":[[{"vi":"An","en":"An"},"24 km",{"vi":"2 giờ","en":"2 h"}],[{"vi":"Bình","en":"Binh"},"21 km",{"vi":"1,5 giờ","en":"1.5 h"}],[{"vi":"Chi","en":"Chi"},"15 km",{"vi":"1,5 giờ","en":"1.5 h"}],[{"vi":"Dũng","en":"Dung"},"30 km",{"vi":"2,5 giờ","en":"2.5 h"}]],"alt":{"vi":"Bảng ba cột Bạn, Đường, Thời gian. An: 24 km, 2 giờ. Bình: 21 km, 1,5 giờ. Chi: 15 km, 1,5 giờ. Dũng: 30 km, 2,5 giờ.","en":"Three-column table Name, Dist, Time. An: 24 km, 2 h. Binh: 21 km, 1.5 h. Chi: 15 km, 1.5 h. Dung: 30 km, 2.5 h."}}),
        q("m5-sp-motion-tt3", "m5-speed", 3,
          {"vi":"Hai xe đạp xuất phát cùng lúc từ hai đầu đường thẳng dài 65 km, đi đều về phía nhau và gặp nhau sau 2,5 giờ (giả sử). Biết xe thứ nhất đi 12 km/giờ, vận tốc xe thứ hai là bao nhiêu?","en":"Two cyclists leave opposite ends of a 65 km straight road at once, riding toward each other and meeting after 2.5 hours (made up). If the first rides 12 km/h, what is the second's speed?"},
          {"vi":"14 km/giờ","en":"14 km/h"},
          [{"vi":"26 km/giờ","en":"26 km/h","loi":{"vi":"Số này là tổng vận tốc của cả hai xe trong một giờ. Tách riêng phần vận tốc của xe thứ nhất đã biết.","en":"This is the combined speed of both cyclists in one hour. Remove the known speed of the first cyclist."}},
            {"vi":"38 km/giờ","en":"38 km/h","loi":{"vi":"Thử tính tổng quãng đường hai xe đi được trong 2,5 giờ nếu xe thứ hai đi 38 km/giờ xem có vượt 65 km không.","en":"Check the total distance covered in 2.5 hours at 12 km/h and 38 km/h to see if it far exceeds 65 km."}},
            {"vi":"15 km/giờ","en":"15 km/h","loi":{"vi":"Thử nhân tổng hai vận tốc (12 + 15) với 2,5 giờ xem có ra đúng 65 km hay vượt quá.","en":"Multiply the combined speed (12 + 15) by 2.5 hours to see if it equals 65 km or goes over."}}],
          {"vi":"Tổng vận tốc hai xe là 65 : 2,5 = 26 km/giờ. Vận tốc xe thứ hai là 26 − 12 = 14 km/giờ.","en":"Combined speed is 65 ÷ 2.5 = 26 km/h. The second cyclist's speed is 26 − 12 = 14 km/h."}),
        q("m5-sp-motion-tt4", "m5-speed", 1,
          {"vi":"Hai xe đạp đi đều cùng chiều trên đường thẳng, xuất phát cùng lúc cách nhau 18 km (giả sử); xe sau đi 24 km/giờ, xe trước đi 30 km/giờ. Nam bảo sau 3 giờ hai xe gặp nhau. Nhận xét nào đúng?","en":"Two bikes start at once going the same way 18 km apart (made up): the rear bike goes 24 km/h and the front bike goes 30 km/h. Nam says they meet after 3 hours. Which comment is right?"},
          {"vi":"Nam sai vì xe sau chậm hơn nên không thể đuổi kịp","en":"Nam is wrong; the slower rear bike can never catch up"},
          [{"vi":"Nam đúng vì hiệu vận tốc là 6 km/giờ nên đi hết 3 giờ","en":"Nam is right; speed gap is 6 km/h, so 18 ÷ 6 = 3 h","loi":{"vi":"Thử vẽ vị trí hai xe sau 1 giờ: xe trước tiến thêm 30 km, xe sau tiến 24 km. Khoảng cách giữa hai xe tăng hay giảm?","en":"Sketch both bikes after 1 hour: the front moves 30 km while the rear moves 24 km. Does the gap shrink or grow?"}},
            {"vi":"Nam sai vì phải cộng hai vận tốc để tìm giờ gặp nhau","en":"Nam is wrong because he should add both speeds","loi":{"vi":"Cộng hai vận tốc chỉ dùng khi hai xe đi ngược chiều về phía nhau. Kiểm tra xem xe nào đang đi nhanh hơn ở bài này.","en":"Adding speeds only applies to bikes heading toward each other. Check which bike is faster in this same-direction case."}},
            {"vi":"Nam sai vì hai xe sẽ gặp nhau sau đúng 6 giờ","en":"Nam is wrong because they will meet after 6 hours","loi":{"vi":"Mỗi giờ xe trước đi xa hơn xe sau 6 km. Thử tính khoảng cách giữa hai xe sau 1 giờ và sau 2 giờ.","en":"Each hour the front bike moves 6 km further ahead. Calculate the distance between them after 1 and 2 hours."}}],
          {"vi":"Muốn xe sau đuổi kịp xe trước khi đi cùng chiều, xe sau phải có vận tốc lớn hơn. Ở đây xe sau (24 km/giờ) chậm hơn xe trước (30 km/giờ) nên khoảng cách ngày càng xa, không gặp nhau.","en":"To catch up going the same way, the rear bike must be faster. Here the rear bike (24 km/h) is slower than the front bike (30 km/h), so the gap only grows."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5HaiBuoc1Drills };
})(typeof window === 'undefined' ? globalThis : window);

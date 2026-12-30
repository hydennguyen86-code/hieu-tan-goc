/* Bộ luyện Toán 7 trong đời thực, phần 1: 22 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan7-ung-dung.test.js.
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
    'cot': function (h) {
      var n = h.cot.length, top = Math.ceil(Math.max.apply(null, h.cot.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, most = 1, fit = Math.floor((w - 6) / 11);
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      h.cot.forEach(function (c, i) {
        s += box(x0 + (i + 0.5) * w - 20, y0 - c.so / h.vach * g, 40, c.so / h.vach * g, '#7dd3fc', '#0369a1', 0, ' data-part="bar"') + label(x0 + (i + 0.5) * w, y0 + 26, c.nhan, fit);
        most = Math.max(most, rows(c.nhan, fit));
      });
      return [y0 + 16 + most * 23, s];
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
    'quat': function (h) {
      var C = ['#7dd3fc', '#fcd34d', '#86efac', '#fda4af', '#ddd6fe'], cx = 106, R = 88, H = Math.max(204, 28 + h.phan.reduce(function (a, p) { return a + rows(p.nhan, 14) * 23 + 14; }, 0)), cy = H / 2, a = -Math.PI / 2, s = '', y = H / 2 - (H - 28) / 2 + (H - 28 - h.phan.reduce(function (t, p) { return t + rows(p.nhan, 14) * 23 + 14; }, 0)) / 2;
      h.phan.forEach(function (p, i) {
        var b = a + p.so * Math.PI / 50, m = (a + b) / 2, at = function (r, t) { return r1(cx + r * Math.cos(t)) + ' ' + r1(cy + r * Math.sin(t)); }, r = p.so < 12 ? 0.76 : 0.62;
        s += '<path d="M' + cx + ' ' + r1(cy) + ' L' + at(R, a) + ' A' + R + ' ' + R + ' 0 ' + (p.so > 50 ? 1 : 0) + ' 1 ' + at(R, b) + ' Z" fill="' + C[i] + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round" data-part="slice" data-so="' + p.so + '"/>';
        s += sw(cx + R * r * Math.cos(m), cy + R * r * Math.sin(m) + 7, { vi: String(p.so).replace('.', ',') + '%', en: p.so + '%' });
        s += box(212, y + 5, 20, 20, C[i], INK, 3) + label(240, y + 22, p.nhan, 14, 'start'); y += rows(p.nhan, 14) * 23 + 14; a = b;
      });
      return [H, s];
    },
    'gap': function (h) {
      var n = h.diem.length, top = Math.ceil(Math.max.apply(null, h.diem.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, pt = h.diem.map(function (c, i) { return [x0 + (i + 0.5) * w, y0 - c.so / h.vach * g]; });
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      s += '<polyline points="' + pt.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>';
      h.diem.forEach(function (c, i) { s += dot(pt[i][0], pt[i][1], 6, '#7dd3fc', ' data-part="point"') + sw(pt[i][0], y0 + 26, c.nhan); });
      return [y0 + 39, s];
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

  KL.toan7UngDung1Drills = [
    {
      id: "toan7-ud-so", title: {"vi":"Toán 7 · Số hữu tỉ, luỹ thừa và số thực trong đời thực","en":"Maths 7 · Rational numbers, powers and real numbers in real life"}, goal: GOAL,
      levels: [
        lv("r-sign", "Dấu khi cộng, nhân số hữu tỉ", "Signs when adding or multiplying rational numbers"),
        lv("r-frac", "Cách cộng, nhân, chia phân số", "How to add, multiply and divide fractions"),
        lv("r-order", "So sánh số hữu tỉ trên trục số", "Comparing rational numbers on the number line"),
        lv("pow-sign", "Dấu của luỹ thừa có cơ số âm", "The sign of a power with a negative base"),
        lv("pow-rules", "Nhân, chia hai luỹ thừa cùng cơ số và luỹ thừa của luỹ thừa", "Multiplying and dividing powers of one base, and a power of a power"),
        lv("pow-value", "Cách tính giá trị của một luỹ thừa", "Working out the value of a power"),
        lv("real-sqrt", "Căn bậc hai số học", "Arithmetic square roots"),
        lv("real-sets", "Số vô tỉ, số thực và giá trị tuyệt đối", "Irrational numbers, real numbers and absolute value"),
        lv("real-line", "Vị trí số thực trên trục số", "Placing real numbers on the number line"),
        lv("real-round", "Cách làm tròn số", "Rounding numbers")
      ],
      questions: [
        q("r-sign-tt1", "m7-rational", 1,
          {"vi":"Nhìn bảng theo dõi nhiệt độ một kho bảo quản thực phẩm buổi sáng (giả sử). Hỏi lúc 10 giờ, nhiệt độ trong kho là bao nhiêu độ C?","en":"Look at the sample morning temperature log for a cold storage room. What is the temperature in the room at 10:00?"},
          {"vi":"−5 °C","en":"−5 °C"},
          [{"vi":"−13 °C","en":"−13 °C","loi":{"vi":"Cách này lấy −9 trừ đi 4 thay vì cộng 4. Nhiệt độ tăng thêm 4 °C thì phải cộng +4.","en":"This subtracted 4 from −9 instead of adding 4. Rising by 4 °C means adding +4."}},
            {"vi":"5 °C","en":"5 °C","loi":{"vi":"Số này quên giữ dấu âm khi cộng −9 với 4. Vì 9 lớn hơn 4 nên tổng vẫn mang dấu âm.","en":"This dropped the minus sign when adding −9 and 4. Since 9 exceeds 4, the sum stays negative."}},
            {"vi":"0 °C","en":"0 °C","loi":{"vi":"Cách này cộng +2,5 ở bước đầu (−6,5 + 2,5 + 4 = 0). Giảm 2,5 °C phải cộng số âm (−2,5).","en":"This added +2.5 first (−6.5 + 2.5 + 4 = 0). Dropping 2.5 °C means adding −2.5."}}],
          {"vi":"Lúc 8 giờ kho ở −6,5 + (−2,5) = −9 °C. Đến 10 giờ tăng 4 °C thành −9 + 4 = −5 °C (thử lại: −5 − 4 = −9).","en":"At 8:00 the room is −6.5 + (−2.5) = −9 °C. Rising 4 °C by 10:00 gives −9 + 4 = −5 °C (check: −5 − 4 = −9)."},
          {"loai":"bang","cot":[{"vi":"Mốc giờ","en":"Time"},{"vi":"Ghi nhận","en":"Reading"}],"hang":[[{"vi":"Lúc 6 giờ","en":"At 6:00"},{"vi":"−6,5 °C","en":"−6.5 °C"}],[{"vi":"Từ 6h đến 8h","en":"6:00 to 8:00"},{"vi":"−2,5 °C","en":"−2.5 °C"}],[{"vi":"Từ 8h đến 10h","en":"8:00 to 10:00"},"+4 °C"]],"alt":{"vi":"Bảng nhiệt độ kho lạnh giả sử: lúc 6 giờ là −6,5 °C, từ 6h đến 8h thay đổi −2,5 °C, từ 8h đến 10h thay đổi +4 °C.","en":"Sample cold room log: −6.5 °C at 6:00, −2.5 °C change from 6:00 to 8:00, +4 °C change from 8:00 to 10:00."}}),
        q("r-sign-tt2", "m7-rational", 3,
          {"vi":"Một tàu lặn nghiên cứu đang ở độ cao −12 m so với mực nước biển. Để tính vị trí sau khi lặn sâu thêm 3 lượt, mỗi lượt −4,5 m, bạn Duy tính như sơ đồ. Bạn Duy làm sai ở đâu?","en":"A research sub is at −12 m relative to sea level. To find its position after diving 3 more legs of −4.5 m each, Duy calculates as shown. Where did Duy go wrong?"},
          {"vi":"Nhân số dương 3 với số âm −4,5 phải ra −13,5 m","en":"Multiplying positive 3 by negative −4.5 must give −13.5 m"},
          [{"vi":"Duy nhân sai phần số, 3 · 4,5 phải bằng 12,5 m","en":"Duy miscomputed the magnitude; 3 · 4.5 should be 12.5 m","loi":{"vi":"3 · 4,5 = 13,5 là đúng về độ lớn. Kiểm tra quy tắc dấu khi nhân hai số khác dấu.","en":"3 · 4.5 = 13.5 is right in size. Check the sign rule for multiplying opposite signs."}},
            {"vi":"Duy phải chia −4,5 cho 3 thay vì nhân với 3","en":"Duy should divide −4.5 by 3 instead of multiplying by 3","loi":{"vi":"Lặn 3 lượt giống nhau thì nhân với 3 là đúng. Xem lại dấu của tích 3 · (−4,5).","en":"Three equal legs requires multiplying by 3. Check the sign of 3 · (−4.5)."}},
            {"vi":"Bạn Duy tính đúng vì tích hai số luôn là số dương","en":"Duy is right because a product is always positive","loi":{"vi":"Chỉ hai số cùng dấu nhân nhau mới ra dương; khác dấu (dương nhân âm) phải ra âm.","en":"Only same signs give a positive product; opposite signs always give a negative product."}}],
          {"vi":"Hai số khác dấu nhân nhau ra âm: 3 · (−4,5) = −13,5 m. Vị trí mới là −12 + (−13,5) = −25,5 m (thử lại: −25,5 − (−13,5) = −12).","en":"Opposite signs give a negative product: 3 · (−4.5) = −13.5 m. New position: −12 + (−13.5) = −25.5 m (check: −25.5 − (−13.5) = −12)."},
          {"loai":"day","o":[{"vi":"3 · (−4,5) = +13,5 m","en":"3 · (−4.5) = +13.5 m"},{"vi":"−12 + 13,5 = +1,5 m","en":"−12 + 13.5 = +1.5 m"}],"alt":{"vi":"Sơ đồ 2 bước của Duy: 3 · (−4,5) = +13,5 m → −12 + 13,5 = +1,5 m.","en":"Duy's 2-step diagram: 3 · (−4.5) = +13.5 m → −12 + 13.5 = +1.5 m."}}),
        q("r-frac-tt1", "m7-rational", 0,
          {"vi":"Công thức làm bánh cần 3/4 kg bột mì và 2/5 kg đường (không tính 1 quả trứng nặng 60 g). Nhà đã có sẵn 1/2 kg bột và 1/5 kg đường. Tổng khối lượng bột và đường cần mua thêm là bao nhiêu kg?","en":"A cake recipe needs 3/4 kg flour and 2/5 kg sugar (ignore 1 egg weighing 60 g). You already have 1/2 kg flour and 1/5 kg sugar. How many kg of flour and sugar must you buy in total?"},
          {"vi":"9/20 kg","en":"9/20 kg"},
          [{"vi":"2/9 kg","en":"2/9 kg","loi":{"vi":"Cách này cộng tử với tử, mẫu với mẫu (1/4 + 1/5 thành 2/9). Phải quy đồng mẫu số chung 20.","en":"This added numerators and denominators (1/4 + 1/5 as 2/9). Use common denominator 20."}},
            {"vi":"13/20 kg","en":"13/20 kg","loi":{"vi":"Số này tính đúng bột thiếu 1/4 kg nhưng cộng cả 2/5 kg đường, quên trừ 1/5 kg đường đã có.","en":"This found 1/4 kg flour needed but added all 2/5 kg sugar without subtracting the 1/5 kg on hand."}},
            {"vi":"23/20 kg","en":"23/20 kg","loi":{"vi":"23/20 kg là tổng bột và đường của cả công thức (3/4 + 2/5), quên trừ phần đã có sẵn ở nhà.","en":"23/20 kg is the full recipe total (3/4 + 2/5), forgetting to subtract what you already have."}}],
          {"vi":"Bột cần mua thêm: 3/4 − 1/2 = 1/4 kg; đường cần mua thêm: 2/5 − 1/5 = 1/5 kg. Tổng mua thêm: 1/4 + 1/5 = 5/20 + 4/20 = 9/20 kg.","en":"Extra flour: 3/4 − 1/2 = 1/4 kg; extra sugar: 2/5 − 1/5 = 1/5 kg. Total to buy: 1/4 + 1/5 = 5/20 + 4/20 = 9/20 kg."}),
        q("r-frac-tt2", "m7-rational", 2,
          {"vi":"Một cuộn dây ruy-băng dài 15/4 m được cắt đều thành các đoạn dài 3/8 m để gói quà. Sau khi dùng hết 3 đoạn, còn lại bao nhiêu đoạn dây?","en":"A 15/4 m ribbon roll is cut into equal 3/8 m strips for gift wrapping. After using 3 strips, how many strips are left?"},
          {"vi":"7 đoạn","en":"7 strips"},
          [{"vi":"10 đoạn","en":"10 strips","loi":{"vi":"10 đoạn là tổng số đoạn cắt được lúc đầu (15/4 : 3/8 = 10). Cần trừ đi 3 đoạn đã dùng.","en":"10 strips is the starting total (15/4 ÷ 3/8 = 10). Remember to subtract the 3 used strips."}},
            {"vi":"13 đoạn","en":"13 strips","loi":{"vi":"Cách này lấy 10 cộng thêm 3 thay vì trừ 3 đoạn đã dùng hết.","en":"This added 3 to 10 instead of subtracting the 3 strips already used."}},
            {"vi":"2 đoạn","en":"2 strips","loi":{"vi":"Bước chia lấy nhầm 15 : 3 = 5 rồi trừ 3, quên nhân nghịch đảo 8/3 làm số đoạn tăng gấp đôi.","en":"Division took 15 ÷ 3 = 5 then subtracted 3, forgetting to multiply by the reciprocal 8/3."}}],
          {"vi":"Tổng số đoạn cắt được: 15/4 : 3/8 = 15/4 · 8/3 = 10 đoạn (thử lại: 10 · 3/8 = 15/4). Sau khi dùng 3 đoạn còn 10 − 3 = 7 đoạn.","en":"Total strips cut: 15/4 ÷ 3/8 = 15/4 · 8/3 = 10 strips (check: 10 · 3/8 = 15/4). Remaining: 10 − 3 = 7 strips."}),
        q("r-order-tt1", "m7-rational", 2,
          {"vi":"Nhìn trục số biểu diễn nhiệt độ (°C) của ba ngăn lạnh A, B, C (giả sử), mỗi đơn vị chia thành 4 phần bằng nhau. Ngăn A lạnh hơn ngăn B bao nhiêu độ C?","en":"Look at the sample number line of temperatures (°C) for chillers A, B, and C, with each unit divided into 4 equal parts. How many °C colder is A than B?"},
          {"vi":"1 °C","en":"1 °C"},
          [{"vi":"2,5 °C","en":"2.5 °C","loi":{"vi":"Cách này cộng độ lớn hai nhiệt độ (7/4 + 3/4 = 10/4 = 2,5 °C). Hai điểm cùng phía âm nên lấy hiệu.","en":"This added both magnitudes (7/4 + 3/4 = 2.5 °C). Both points are negative, so subtract."}},
            {"vi":"4 °C","en":"4 °C","loi":{"vi":"Giữa A và B có 4 vạch nhỏ, nhưng mỗi vạch nhỏ chỉ bằng 1/4 độ chứ không phải một đơn vị nguyên.","en":"There are 4 small ticks between A and B, but each tick equals 1/4 degree, not a whole unit."}},
            {"vi":"1,5 °C","en":"1.5 °C","loi":{"vi":"1,5 °C là chênh lệch giữa ngăn B (−3/4) và ngăn C (3/4). Đề hỏi giữa ngăn A và ngăn B.","en":"1.5 °C is the difference between B (−3/4) and C (3/4). Check A and B instead."}}],
          {"vi":"A ở −7/4 °C, B ở −3/4 °C. Ngăn A lạnh hơn ngăn B là −3/4 − (−7/4) = 4/4 = 1 °C (thử lại: −7/4 + 1 = −3/4).","en":"A is at −7/4 °C and B is at −3/4 °C. Difference: −3/4 − (−7/4) = 4/4 = 1 °C (check: −7/4 + 1 = −3/4)."},
          {"loai":"truc","tu":-2,"den":2,"chia":4,"diem":[{"vach":1,"nhan":{"vi":"A","en":"A"}},{"vach":5,"nhan":{"vi":"B","en":"B"}},{"vach":11,"nhan":{"vi":"C","en":"C"}}],"alt":{"vi":"Trục số từ −2 đến 2, mỗi đơn vị chia 4 phần: A ở vạch 1 (−7/4), B ở vạch 5 (−3/4), C ở vạch 11 (3/4).","en":"Number line from −2 to 2 split into quarters: A at tick 1 (−7/4), B at tick 5 (−3/4), C at tick 11 (3/4)."}}),
        q("r-order-tt2", "m7-rational", 0,
          {"vi":"Nhìn trục số biểu diễn độ cao (m) so với mặt hồ của ba cảm biến M, N, P thả trong hồ (giả sử), mỗi đơn vị chia 2 phần. Nếu nâng M lên thêm 3/4 m thì vị trí mới của M thế nào so với N?","en":"Look at the sample number line of heights (m) from the lake surface for sensors M, N, and P, with each unit split in halves. If M is raised by 3/4 m, how does M's new position compare to N?"},
          {"vi":"Vẫn thấp hơn N đúng 0,25 m","en":"Still 0.25 m lower than N"},
          [{"vi":"Cao hơn N đúng 0,25 m","en":"0.25 m higher than N","loi":{"vi":"Sau khi nâng, M ở −1,75 m. Trên trục số âm, −1,75 nằm bên trái −1,5 nên vẫn thấp hơn N.","en":"After raising, M is at −1.75 m. On the negative side, −1.75 lies left of −1.5, so it is lower."}},
            {"vi":"Trùng đúng vị trí của điểm N","en":"At the exact same spot as N","loi":{"vi":"M và N cách nhau 1 m, còn M chỉ được nâng thêm 3/4 m = 0,75 m nên chưa chạm tới N.","en":"M and N are 1 m apart, while M rises only 3/4 m = 0.75 m, so it does not reach N."}},
            {"vi":"Thấp hơn N đúng 1,75 m","en":"1.75 m lower than N","loi":{"vi":"Cách này lấy −2,5 − 0,75 = −3,25 m (nhầm nâng lên thành trừ). Nâng lên phải cộng +0,75 m.","en":"This subtracted 0.75 (−2.5 − 0.75 = −3.25 m). Raising means adding +0.75 m."}}],
          {"vi":"M ở −2,5 m, nâng thêm 3/4 m = 0,75 m thành −2,5 + 0,75 = −1,75 m. So với N (−1,5 m), M vẫn thấp hơn −1,5 − (−1,75) = 0,25 m.","en":"M is at −2.5 m; raising 0.75 m puts it at −1.75 m. Compared to N (−1.5 m), M is still −1.5 − (−1.75) = 0.25 m lower."},
          {"loai":"truc","tu":-3,"den":1,"chia":2,"diem":[{"vach":1,"nhan":{"vi":"M","en":"M"}},{"vach":3,"nhan":{"vi":"N","en":"N"}},{"vach":5,"nhan":{"vi":"P","en":"P"}}],"alt":{"vi":"Trục số từ −3 đến 1, mỗi đơn vị chia 2 phần: M ở vạch 1 (−2,5), N ở vạch 3 (−1,5), P ở vạch 5 (−0,5).","en":"Number line from −3 to 1 in halves: M at tick 1 (−2.5), N at tick 3 (−1.5), P at tick 5 (−0.5)."}}),
        q("pow-sign-tt1", "m7-powers", 3,
          {"vi":"Trong bài thực hành tính giá trị biểu thức −4² + (−2)³, bạn Hà làm theo sơ đồ như hình. Bạn Hà làm sai ở đâu?","en":"While evaluating −4² + (−2)³, Ha follows the steps shown in the diagram. Where did Ha go wrong?"},
          {"vi":"Không có ngoặc nên −4² = −16, kết quả đúng là −24","en":"Without parentheses −4² = −16, so the true answer is −24"},
          [{"vi":"Hà tính sai (−2)³, cơ số âm mũ 3 phải bằng +8","en":"Ha miscomputed (−2)³; a negative base to power 3 gives +8","loi":{"vi":"Số mũ 3 là số lẻ nên (−2)³ = −8 là đúng. Kiểm tra dấu của −4² khi không có ngoặc.","en":"Exponent 3 is odd, so (−2)³ = −8 is right. Check the sign of −4² without parentheses."}},
            {"vi":"Bạn Hà làm đúng vì số mũ 2 là chẵn nên −4² = +16","en":"Ha is right because power 2 is even so −4² = +16","loi":{"vi":"Chỉ (−4)² có ngoặc mới bằng 16; còn −4² không có ngoặc nghĩa là −(4 · 4) = −16.","en":"Only (−4)² with parentheses equals 16; −4² means −(4 · 4) = −16."}},
            {"vi":"Hà tính sai độ lớn, 4² phải bằng 8 và (−2)³ bằng −6","en":"Ha miscomputed magnitudes; 4² should be 8 and (−2)³ is −6","loi":{"vi":"Luỹ thừa không nhân cơ số với số mũ: 4² = 16 và 2³ = 8 là đúng độ lớn. Xem lại dấu của −4².","en":"Powers do not multiply base by exponent: 4² = 16 and 2³ = 8 are right. Check the sign of −4²."}}],
          {"vi":"Vì −4² không có ngoặc nên −4² = −(4 · 4) = −16, còn (−2)³ = −8. Tổng đúng là −16 + (−8) = −24 (thử lại: −24 − (−8) = −16).","en":"Without parentheses, −4² = −(4 · 4) = −16, and (−2)³ = −8. True sum: −16 + (−8) = −24 (check: −24 − (−8) = −16)."},
          {"loai":"day","o":[{"vi":"−4² = +16","en":"−4² = +16"},{"vi":"(−2)³ = −8","en":"(−2)³ = −8"},{"vi":"16 + (−8) = 8","en":"16 + (−8) = 8"}],"alt":{"vi":"Sơ đồ 3 bước của Hà: −4² = +16 → (−2)³ = −8 → 16 + (−8) = 8.","en":"Ha's 3-step diagram: −4² = +16 → (−2)³ = −8 → 16 + (−8) = 8."}}),
        q("pow-sign-tt2", "m7-powers", 1,
          {"vi":"Trong trò chơi câu lạc bộ Toán, điểm thưởng được tính bằng (−2)⁴ và điểm trừ được tính bằng (−3)³. Cộng hai giá trị này lại, tổng điểm cuối cùng là bao nhiêu?","en":"In a maths club game, bonus points equal (−2)⁴ and penalty points equal (−3)³. Adding these two values together, what is the final score?"},
          {"vi":"−11 điểm","en":"−11 points"},
          [{"vi":"43 điểm","en":"43 points","loi":{"vi":"Cách này tính nhầm (−3)³ thành +27 (16 + 27 = 43). Cơ số âm nâng mũ lẻ 3 phải ra số âm.","en":"This computed (−3)³ as +27 (16 + 27 = 43). A negative base to odd power 3 is negative."}},
            {"vi":"−43 điểm","en":"−43 points","loi":{"vi":"Cách này tính nhầm (−2)⁴ thành −16 (−16 + (−27) = −43). Có ngoặc và mũ chẵn 4 phải ra dương.","en":"This computed (−2)⁴ as −16 (−16 + (−27) = −43). With parentheses and even power 4, it is positive."}},
            {"vi":"−1 điểm","en":"−1 point","loi":{"vi":"Số này nhân cơ số với số mũ (2 · 4 = 8 và (−3) · 3 = −9, cộng lại thành −1). Phải nhân lặp cơ số.","en":"That multiplied base by exponent (2 · 4 = 8 and −3 · 3 = −9, sum −1). Multiply the base repeatedly."}}],
          {"vi":"(−2)⁴ = 16 (mũ chẵn nên dương), (−3)³ = −27 (mũ lẻ nên âm). Tổng điểm: 16 + (−27) = −11 (thử lại: −11 − (−27) = 16).","en":"(−2)⁴ = 16 (even power is positive) and (−3)³ = −27 (odd power is negative). Total: 16 + (−27) = −11 (check: −11 − (−27) = 16)."}),
        q("pow-rules-tt1", "m7-powers", 1,
          {"vi":"Nhìn bảng dung lượng của ba thiết bị lưu trữ viết dưới dạng luỹ thừa của 2 (giả sử). Dung lượng Thẻ nhớ B gấp mấy lần dung lượng USB A (không tính Ổ cứng C)?","en":"Look at the sample storage capacities written as powers of 2. How many times as large is Memory Card B as USB A (excluding Hard Drive C)?"},
          {"vi":"8 lần","en":"8 times"},
          [{"vi":"64 lần","en":"64 times","loi":{"vi":"64 lần là tỉ số giữa Ổ cứng C và USB A (2¹⁵ : 2⁹ = 2⁶ = 64). Đề hỏi Thẻ nhớ B so với USB A.","en":"64 times compares Hard Drive C to USB A (2¹⁵ ÷ 2⁹ = 2⁶ = 64). Compare Card B to USB A."}},
            {"vi":"3 lần","en":"3 times","loi":{"vi":"12 − 9 = 3 mới là hiệu hai số mũ. Cần giữ nguyên cơ số 2 rồi tính giá trị của 2³.","en":"12 − 9 = 3 is only the difference of exponents. Keep base 2 and evaluate 2³."}},
            {"vi":"2²¹ lần","en":"2²¹ times","loi":{"vi":"Cách này cộng hai số mũ (12 + 9 = 21) như phép nhân. Chia hai luỹ thừa cùng cơ số phải trừ số mũ.","en":"This added exponents (12 + 9 = 21) as in multiplication. Dividing same-base powers subtracts exponents."}}],
          {"vi":"Thẻ nhớ B là 2¹² MB, USB A là 2⁹ MB (bỏ qua Ổ cứng C). Chia cùng cơ số: 2¹² : 2⁹ = 2¹²⁻⁹ = 2³ = 8 lần (thử lại: 2³ · 2⁹ = 2¹²).","en":"Card B is 2¹² MB and USB A is 2⁹ MB (ignore Drive C). Divide: 2¹² ÷ 2⁹ = 2³ = 8 times (check: 2³ · 2⁹ = 2¹²)."},
          {"loai":"bang","cot":[{"vi":"Thiết bị","en":"Device"},{"vi":"Dung lượng","en":"Capacity"}],"hang":[[{"vi":"USB A","en":"USB A"},"2⁹ MB"],[{"vi":"Thẻ nhớ B","en":"Card B"},"2¹² MB"],[{"vi":"Ổ cứng C","en":"Drive C"},"2¹⁵ MB"]],"alt":{"vi":"Bảng dung lượng giả sử: USB A là 2⁹ MB, Thẻ nhớ B là 2¹² MB, Ổ cứng C là 2¹⁵ MB.","en":"Sample capacity table: USB A is 2⁹ MB, Card B is 2¹² MB, Drive C is 2¹⁵ MB."}}),
        q("pow-rules-tt2", "m7-powers", 3,
          {"vi":"Một trại giống chia bể nuôi tảo thành (2³)⁴ ô thí nghiệm nhỏ. Bạn Phúc rút gọn (2³)⁴ theo sơ đồ như hình. Bạn Phúc làm sai ở đâu?","en":"A lab divides an algae tank into (2³)⁴ small test cells. Phuc simplifies (2³)⁴ as shown in the diagram. Where did Phuc go wrong?"},
          {"vi":"Luỹ thừa của luỹ thừa phải nhân hai số mũ thành 2¹²","en":"A power of a power multiplies the exponents to give 2¹²"},
          [{"vi":"Phúc tính sai 2⁷, giá trị đúng của 2⁷ là 14 ô","en":"Phuc miscomputed 2⁷; the true value of 2⁷ is 14 cells","loi":{"vi":"2⁷ = 128 là đúng, nhưng bước rút gọn (2³)⁴ đã sai quy tắc số mũ ngay từ đầu.","en":"2⁷ = 128 is right, but simplifying (2³)⁴ used the wrong exponent rule at the start."}},
            {"vi":"Phúc phải trừ hai số mũ 4 − 3 để ra kết quả 2¹","en":"Phuc should subtract exponents 4 − 3 to get 2¹","loi":{"vi":"Trừ số mũ dùng cho phép chia hai luỹ thừa cùng cơ số. Với (xᵐ)ⁿ phải nhân m · n.","en":"Subtracting exponents is for division. For (xᵐ)ⁿ, multiply m · n."}},
            {"vi":"Bạn Phúc làm đúng vì cộng số mũ 3 + 4 = 7","en":"Phuc is right because adding exponents gives 3 + 4 = 7","loi":{"vi":"Chỉ 2³ · 2⁴ mới cộng số mũ thành 2⁷; còn (2³)⁴ là 4 nhóm 2³ nhân nhau nên phải nhân mũ.","en":"Only 2³ · 2⁴ adds exponents to 2⁷; (2³)⁴ is four 2³ factors multiplied, so multiply exponents."}}],
          {"vi":"Theo quy tắc luỹ thừa của luỹ thừa (xᵐ)ⁿ = xᵐ·ⁿ, ta có (2³)⁴ = 2³·⁴ = 2¹² ô (thử lại: 12 : 4 = 3), không phải 2⁷.","en":"By the power-of-a-power rule (xᵐ)ⁿ = xᵐ·ⁿ, (2³)⁴ = 2³·⁴ = 2¹² cells (check: 12 ÷ 4 = 3), not 2⁷."},
          {"loai":"day","o":[{"vi":"(2³)⁴ = 2³⁺⁴","en":"(2³)⁴ = 2³⁺⁴"},{"vi":"2⁷ = 128 ô","en":"2⁷ = 128 cells"}],"alt":{"vi":"Sơ đồ 2 bước của Phúc: (2³)⁴ = 2³⁺⁴ → 2⁷ = 128 ô.","en":"Phuc's 2-step diagram: (2³)⁴ = 2³⁺⁴ → 2⁷ = 128 cells."}}),
        q("pow-value-tt1", "m7-powers", 0,
          {"vi":"Nhìn biểu đồ số tế bào tảo trong đĩa thí nghiệm sau mỗi giờ (giả sử), biết cứ sau 1 giờ số tế bào lại tăng gấp đôi. Sau 5 giờ (tính từ 0h), đĩa thí nghiệm có bao nhiêu tế bào?","en":"Look at the sample algae cell chart by hour, where the count doubles every hour. After 5 hours (from 0h), how many cells are in the dish?"},
          {"vi":"128 tế bào","en":"128 cells"},
          [{"vi":"40 tế bào","en":"40 cells","loi":{"vi":"Cách này tính nhầm 2⁵ thành 2 · 5 = 10 rồi nhân 4 (4 · 10 = 40). Phải nhân 2 năm lần.","en":"This computed 2⁵ as 2 · 5 = 10 then 4 · 10 = 40. Multiply by 2 five times instead."}},
            {"vi":"64 tế bào","en":"64 cells","loi":{"vi":"64 tế bào mới là số lượng sau 4 giờ (4 · 2⁴ = 64). Cần nhân đôi thêm một lần nữa cho giờ thứ 5.","en":"64 cells is only after 4 hours (4 · 2⁴ = 64). Double once more for hour 5."}},
            {"vi":"256 tế bào","en":"256 cells","loi":{"vi":"256 là số lượng sau 6 giờ (4 · 2⁶), bị nhân dư một lần 2. Đếm kĩ số giờ từ 0h đến 5h.","en":"256 is after 6 hours (4 · 2⁶), one doubling too many. Count carefully from 0h to 5h."}}],
          {"vi":"Lúc 0h có 4 tế bào, mỗi giờ gấp đôi nên sau 5 giờ có 4 · 2⁵ = 4 · 32 = 128 tế bào (thử lại: 128 : 4 = 32 = 2⁵).","en":"Starting with 4 cells at 0h and doubling each hour gives 4 · 2⁵ = 4 · 32 = 128 cells after 5 hours (check: 128 ÷ 4 = 32 = 2⁵)."},
          {"loai":"cot","donVi":{"vi":"tế bào","en":"cells"},"vach":4,"cot":[{"so":4,"nhan":{"vi":"0h","en":"0h"}},{"so":8,"nhan":{"vi":"1h","en":"1h"}},{"so":16,"nhan":{"vi":"2h","en":"2h"}},{"so":32,"nhan":{"vi":"3h","en":"3h"}}],"alt":{"vi":"Biểu đồ cột số tế bào giả sử, mỗi vạch 4 tế bào: 0h là 4, 1h là 8, 2h là 16, 3h là 32.","en":"Sample algae cell bar chart, step 4 cells: 0h is 4, 1h is 8, 2h is 16, 3h is 32."}}),
        q("pow-value-tt2", "m7-powers", 2,
          {"vi":"Một khối gỗ hình lập phương nhỏ có cạnh 3 cm dùng để lắp mô hình. Người ta ghép 5 khối lập phương như thế thành một thanh dài. Tổng thể tích thanh gỗ đó là bao nhiêu cm³?","en":"A small wooden cube has a 3 cm edge. Five identical cubes are joined to form a long bar. What is the total volume of the bar in cm³?"},
          {"vi":"135 cm³","en":"135 cm³"},
          [{"vi":"45 cm³","en":"45 cm³","loi":{"vi":"Cách này tính nhầm 3³ thành 3 · 3 = 9 rồi nhân 5 (9 · 5 = 45). Thể tích khối lập phương là 3 · 3 · 3.","en":"This computed 3³ as 3 · 3 = 9 then 9 · 5 = 45. Cube volume is 3 · 3 · 3."}},
            {"vi":"27 cm³","en":"27 cm³","loi":{"vi":"27 cm³ mới là thể tích của 1 khối lập phương (3³). Cần nhân thêm 5 khối.","en":"27 cm³ is only 1 cube's volume (3³). Multiply by all 5 cubes."}},
            {"vi":"3 375 cm³","en":"3 375 cm³","loi":{"vi":"Cách này lấy cạnh 3 · 5 = 15 rồi lập phương 15³ = 3 375. Chỉ ghép 5 khối thành thanh, không phóng to cả 3 chiều.","en":"This multiplied 3 · 5 = 15 first and cubed it (15³ = 3 375). Multiply one cube's volume by 5 instead."}}],
          {"vi":"Thể tích mỗi khối lập phương là 3³ = 27 cm³. Tổng thể tích 5 khối là 27 · 5 = 135 cm³ (thử lại: 135 : 5 = 27 = 3³).","en":"One cube's volume is 3³ = 27 cm³. Total for 5 cubes: 27 · 5 = 135 cm³ (check: 135 ÷ 5 = 27 = 3³)."}),
        q("real-sqrt-tt1", "m7-real", 2,
          {"vi":"Một sân cầu lông mini hình vuông có diện tích 64 m² (cạnh đó có bồn hoa rộng 10 m² không rào). Người ta căng dây viền kín cả 4 cạnh sân cầu lông. Cần ít nhất bao nhiêu mét dây?","en":"A square mini badminton court has area 64 m² (next to an unfenced 10 m² flowerbed). Rope is stretched around all 4 sides of the court. At least how many metres of rope are needed?"},
          {"vi":"32 m","en":"32 m"},
          [{"vi":"8 m","en":"8 m","loi":{"vi":"8 m mới là độ dài một cạnh sân (√64 = 8). Viền kín cả 4 cạnh cần nhân thêm 4.","en":"8 m is only one side (√64 = 8). Multiply by 4 to surround all 4 sides."}},
            {"vi":"128 m","en":"128 m","loi":{"vi":"Cách này chia đôi 64 : 2 = 32 làm cạnh rồi nhân 4 (32 · 4 = 128). Tìm cạnh hình vuông phải khai căn √64.","en":"This halved 64 ÷ 2 = 32 for the side then multiplied by 4 (128). Take √64 to find the side."}},
            {"vi":"256 m","en":"256 m","loi":{"vi":"Cách này lấy luôn diện tích 64 nhân 4 (64 · 4 = 256) mà quên khai căn bậc hai tìm cạnh trước.","en":"This multiplied the area 64 by 4 (256) without taking the square root first."}}],
          {"vi":"Cạnh sân hình vuông là √64 = 8 m (bỏ qua bồn hoa 10 m²). Chu vi 4 cạnh sân là 8 · 4 = 32 m (thử lại: 32 : 4 = 8, 8² = 64).","en":"Court side is √64 = 8 m (ignore the 10 m² flowerbed). Perimeter: 8 · 4 = 32 m (check: 32 ÷ 4 = 8, 8² = 64)."}),
        q("real-sqrt-tt2", "m7-real", 0,
          {"vi":"Bác thợ mộc có một tấm gỗ phẳng hình chữ nhật diện tích 36 dm². Để tính chính xác chiều dài và chiều rộng của tấm gỗ đó, còn thiếu điều gì?","en":"A carpenter has a flat rectangular wooden board of area 36 dm². What is missing to find the exact length and width of the board?"},
          {"vi":"Tấm gỗ có phải hình vuông không, hoặc biết thêm một cạnh","en":"Whether the board is square, or the length of one side"},
          [{"vi":"Không thiếu gì, cứ lấy √36 = 6 dm là ra ngay hai cạnh","en":"Nothing missing; √36 = 6 dm gives both sides right away","loi":{"vi":"Chỉ hình vuông mới có cạnh bằng √36 = 6 dm; hình chữ nhật có thể là 9 dm × 4 dm hay 12 dm × 3 dm.","en":"Only a square has sides √36 = 6 dm; a rectangle could be 9 by 4 dm or 12 by 3 dm."}},
            {"vi":"Độ dày (tính bằng mm) của tấm gỗ bác thợ mộc dùng","en":"The thickness (in mm) of the carpenter's wooden board","loi":{"vi":"Độ dày không liên quan đến chiều dài và chiều rộng mặt trên. Cần biết thêm một cạnh hoặc dạng hình vuông.","en":"Thickness does not determine length and width. You need one side or to know it is a square."}},
            {"vi":"Loại gỗ và khối lượng của tấm gỗ đó","en":"The type of wood and weight of the board","loi":{"vi":"Loại gỗ và khối lượng không giúp tìm kích thước hai cạnh từ diện tích 36 dm².","en":"Wood type and weight cannot determine the two sides from an area of 36 dm²."}}],
          {"vi":"Diện tích 36 dm² có nhiều cặp cạnh (6 và 6, 9 và 4, 12 và 3…). Chỉ khi biết tấm gỗ là hình vuông (dùng √36) hoặc biết thêm một cạnh mới tính được.","en":"An area of 36 dm² fits many side pairs (6×6, 9×4, 12×3…). You must know whether it is a square (using √36) or know one side."}),
        q("real-sets-tt1", "m7-real", 3,
          {"vi":"Nhìn trục số biểu diễn độ lệch (mm) so với mốc 0 của hai chi tiết máy P và Q (giả sử), mỗi đơn vị chia 2 phần. Tổng hai giá trị tuyệt đối |P| + |Q| bằng bao nhiêu mm?","en":"Look at the sample number line showing deviations (mm) from 0 for machine parts P and Q, with each unit split in halves. What is |P| + |Q| in mm?"},
          {"vi":"6 mm","en":"6 mm"},
          [{"vi":"−1 mm","en":"−1 mm","loi":{"vi":"Cách này cộng trực tiếp −3,5 + 2,5 = −1 mà quên lấy giá trị tuyệt đối của P trước.","en":"This added −3.5 + 2.5 = −1 directly without taking the absolute value of P first."}},
            {"vi":"1 mm","en":"1 mm","loi":{"vi":"Cách này lấy |−3,5| trừ |2,5| (3,5 − 2,5 = 1) thay vì cộng tổng hai khoảng cách tới 0.","en":"This subtracted |−3.5| − |2.5| = 1 instead of adding both distances from 0."}},
            {"vi":"−6 mm","en":"−6 mm","loi":{"vi":"Giá trị tuyệt đối là khoảng cách tới 0 nên luôn không âm; tổng hai số không âm không thể là số âm.","en":"Absolute values are distances from 0 and are non-negative, so their sum cannot be negative."}}],
          {"vi":"P ở −3,5 nên |P| = 3,5 mm; Q ở 2,5 nên |Q| = 2,5 mm. Tổng |P| + |Q| = 3,5 + 2,5 = 6 mm (thử lại: 6 − 2,5 = 3,5).","en":"P is at −3.5 so |P| = 3.5 mm; Q is at 2.5 so |Q| = 2.5 mm. Sum: 3.5 + 2.5 = 6 mm (check: 6 − 2.5 = 3.5)."},
          {"loai":"truc","tu":-4,"den":4,"chia":2,"diem":[{"vach":1,"nhan":{"vi":"P","en":"P"}},{"vach":13,"nhan":{"vi":"Q","en":"Q"}}],"alt":{"vi":"Trục số từ −4 đến 4 chia nửa đơn vị: P ở vạch 1 (−3,5), Q ở vạch 13 (2,5).","en":"Number line from −4 to 4 in halves: P at tick 1 (−3.5), Q at tick 13 (2.5)."}}),
        q("real-sets-tt2", "m7-real", 1,
          {"vi":"Trong sổ ghi kết quả đo mô hình toán học (giả sử), bảng dưới đây ghi bốn số thực a, b, c, d. Số nào trong bảng là số vô tỉ?","en":"In a sample maths model logbook, the table lists four real numbers a, b, c, and d. Which number in the table is irrational?"},
          {"vi":"c = √11","en":"c = √11"},
          [{"vi":"a = √25","en":"a = √25","loi":{"vi":"25 là số chính phương nên √25 = 5 = 5/1, đây là số hữu tỉ chứ không phải số vô tỉ.","en":"25 is a perfect square, so √25 = 5 = 5/1, which is rational, not irrational."}},
            {"vi":"b = 0,(6)","en":"b = 0.(6)","loi":{"vi":"Số thập phân vô hạn tuần hoàn 0,(6) viết được thành phân số 2/3 nên vẫn là số hữu tỉ.","en":"Repeating decimal 0.(6) equals the fraction 2/3, so it is still a rational number."}},
            {"vi":"d = −3,2","en":"d = −3.2","loi":{"vi":"−3,2 là số thập phân hữu hạn, viết được thành phân số −16/5 nên là số hữu tỉ.","en":"−3.2 is a terminating decimal equal to −16/5, so it is rational."}}],
          {"vi":"Ta có √25 = 5, 0,(6) = 2/3, −3,2 = −16/5 đều là số hữu tỉ. Chỉ √11 viết thành số thập phân vô hạn không tuần hoàn nên là số vô tỉ.","en":"√25 = 5, 0.(6) = 2/3, and −3.2 = −16/5 are all rational. Only √11 is a non-repeating infinite decimal, hence irrational."},
          {"loai":"bang","cot":[{"vi":"Kí hiệu","en":"Symbol"},{"vi":"Giá trị","en":"Value"}],"hang":[["a","√25"],["b",{"vi":"0,(6)","en":"0.(6)"}],["c","√11"],["d",{"vi":"−3,2","en":"−3.2"}]],"alt":{"vi":"Bảng bốn số thực giả sử: a = √25, b = 0,(6), c = √11, d = −3,2.","en":"Sample table of four real numbers: a = √25, b = 0.(6), c = √11, d = −3.2."}}),
        q("real-line-tt1", "m7-real", 1,
          {"vi":"Nhìn trục số từ 1 đến 5 chia nửa đơn vị như hình. Một tấm thảm vuông diện tích 14 m² có cạnh dài √14 m. Trên trục số, điểm biểu diễn √14 nằm trong khoảng nào?","en":"Look at the number line from 1 to 5 in halves. A square rug of area 14 m² has side √14 m. On the number line, where does √14 lie?"},
          {"vi":"Giữa điểm B (3,5) và số 4","en":"Between point B (3.5) and 4"},
          [{"vi":"Giữa số 3 và điểm B (3,5)","en":"Between 3 and point B (3.5)","loi":{"vi":"Kiểm tra bình phương của điểm B: 3,5² = 12,25 bé hơn 14, nên √14 phải lớn hơn 3,5.","en":"Check B squared: 3.5² = 12.25 is less than 14, so √14 must be greater than 3.5."}},
            {"vi":"Giữa điểm A (2,5) và số 3","en":"Between point A (2.5) and 3","loi":{"vi":"Vì 3² = 9 bé hơn 14 nên √14 phải lớn hơn 3, không thể nằm bên trái số 3.","en":"Since 3² = 9 is less than 14, √14 must be greater than 3, not to its left."}},
            {"vi":"Giữa số 4 và điểm C (4,5)","en":"Between 4 and point C (4.5)","loi":{"vi":"Vì 4² = 16 lớn hơn 14 nên √14 phải bé hơn 4, nằm bên trái số 4.","en":"Since 4² = 16 is greater than 14, √14 must be less than 4, to its left."}}],
          {"vi":"Ta có 3,5² = 12,25 và 4² = 16. Vì 12,25 bé hơn 14 và 14 bé hơn 16 nên √14 nằm giữa điểm B (3,5) và số 4.","en":"We have 3.5² = 12.25 and 4² = 16. Since 14 is between 12.25 and 16, √14 lies between B (3.5) and 4."},
          {"loai":"truc","tu":1,"den":5,"chia":2,"diem":[{"vach":3,"nhan":{"vi":"A","en":"A"}},{"vach":5,"nhan":{"vi":"B","en":"B"}},{"vach":7,"nhan":{"vi":"C","en":"C"}}],"alt":{"vi":"Trục số từ 1 đến 5 chia nửa đơn vị: A ở 2,5; B ở 3,5; C ở 4,5.","en":"Number line from 1 to 5 in halves: A at 2.5, B at 3.5, C at 4.5."}}),
        q("real-line-tt2", "m7-real", 3,
          {"vi":"Một miếng bìa hình vuông có diện tích 30 cm² (cạnh dài √30 cm). Nếu đặt một đầu cạnh miếng bìa ở vạch 0 trên thước dài 8 cm, đầu kia nằm ở khoảng nào?","en":"A square card has area 30 cm² (side √30 cm). Placing one end of its side at 0 on an 8 cm ruler, where does the other end fall?"},
          {"vi":"Giữa vạch 5 cm và vạch 6 cm","en":"Between the 5 cm and 6 cm marks"},
          [{"vi":"Giữa vạch 6 cm và vạch 7 cm","en":"Between the 6 cm and 7 cm marks","loi":{"vi":"6² = 36 lớn hơn 30 nên cạnh √30 cm phải ngắn hơn 6 cm, không vượt quá vạch 6 cm.","en":"6² = 36 exceeds 30, so √30 cm must be shorter than 6 cm."}},
            {"vi":"Đúng tại vạch 5 cm vì 30 chia 6 bằng 5","en":"Right at 5 cm because 30 divided by 6 is 5","loi":{"vi":"5² = 25 vẫn bé hơn 30 nên √30 cm lớn hơn 5 cm; không tìm căn bằng phép chia 30 : 6.","en":"5² = 25 is still less than 30, so √30 exceeds 5; do not divide 30 by 6."}},
            {"vi":"Giữa vạch 4 cm và vạch 5 cm","en":"Between the 4 cm and 5 cm marks","loi":{"vi":"Vì 5² = 25 bé hơn 30 nên √30 phải lớn hơn 5, nằm bên phải vạch 5 cm.","en":"Since 5² = 25 is less than 30, √30 must be greater than 5, to the right of 5 cm."}}],
          {"vi":"Vì 5² = 25, 6² = 36 và 30 nằm giữa 25 và 36, nên √30 nằm giữa 5 cm và 6 cm trên thước kẻ.","en":"Because 5² = 25, 6² = 36, and 30 lies between 25 and 36, √30 falls between 5 cm and 6 cm."}),
        q("real-round-tt1", "m7-real", 0,
          {"vi":"Máy đo điện tử báo chiều dài sợi cáp là 18,463 m. Cần làm tròn đến hàng phần mười (độ chính xác 0,05), bạn Linh viết 18,4 m vì thấy chữ số cuối là 3 bé hơn 5. Bạn Linh sai ở đâu?","en":"A digital meter reads a cable length of 18.463 m. Rounding to the nearest tenth (accuracy 0.05), Linh writes 18.4 m because the last digit 3 is under 5. Where is Linh wrong?"},
          {"vi":"Nhìn nhầm chữ số hàng phần nghìn; hàng phần trăm là 6 nên thành 18,5 m","en":"Checked the thousandths digit; hundredths is 6, so it rounds to 18.5 m"},
          [{"vi":"Phải giữ lại hai chữ số thập phân thành 18,46 m mới đúng","en":"Must keep two decimal places as 18.46 m","loi":{"vi":"18,46 m là làm tròn đến hàng phần trăm (độ chính xác 0,005). Đề yêu cầu hàng phần mười.","en":"18.46 m is rounded to the nearest hundredth. The prompt asks for the nearest tenth."}},
            {"vi":"Bạn Linh làm đúng vì chữ số cuối cùng quyết định việc làm tròn","en":"Linh is right because the very last digit decides rounding","loi":{"vi":"Làm tròn đến hàng nào thì chỉ nhìn chữ số đứng ngay bên phải hàng đó, không nhìn chữ số cuối cùng.","en":"Look only at the digit immediately right of the rounding place, not the very last digit."}},
            {"vi":"Phải làm tròn đến hàng đơn vị thành 18 m cho gọn","en":"Should round to the nearest whole metre as 18 m","loi":{"vi":"Độ chính xác 0,05 ứng với làm tròn đến hàng phần mười (một chữ số sau dấu phẩy), không phải hàng đơn vị.","en":"Accuracy 0.05 means rounding to the nearest tenth (one decimal place), not the ones place."}}],
          {"vi":"Làm tròn đến hàng phần mười thì nhìn chữ số hàng phần trăm là 6 (từ 5 trở lên) nên tăng chữ số 4 lên 5, được 18,5 m.","en":"Rounding to tenths looks at the hundredths digit 6 (5 or more), so 4 increases to 5, giving 18.5 m."}),
        q("real-round-tt2", "m7-real", 2,
          {"vi":"Một khu vườn hình chữ nhật có chiều dài 12,84 m và chiều rộng 7,18 m. Trước khi nhân nhẩm ước lượng diện tích, bác chủ vườn làm tròn mỗi cạnh đến hàng đơn vị. Diện tích ước lượng là bao nhiêu m²?","en":"A rectangular garden is 12.84 m long and 7.18 m wide. To estimate the area mentally, the owner rounds each side to the nearest whole metre first. What is the estimated area in m²?"},
          {"vi":"91 m²","en":"91 m²"},
          [{"vi":"84 m²","en":"84 m²","loi":{"vi":"Cách này làm tròn sai 12,84 xuống 12 (12 · 7 = 84). Hàng phần mười là 8 nên phải làm tròn lên 13.","en":"This rounded 12.84 down to 12 (12 · 7 = 84). Since the tenths digit is 8, round up to 13."}},
            {"vi":"104 m²","en":"104 m²","loi":{"vi":"Cách này làm tròn sai 7,18 lên 8 (13 · 8 = 104). Hàng phần mười là 1 bé hơn 5 nên giữ là 7.","en":"This rounded 7.18 up to 8 (13 · 8 = 104). Since the tenths digit is 1, keep 7."}},
            {"vi":"40 m²","en":"40 m²","loi":{"vi":"40 là chu vi ước lượng ((13 + 7) · 2 = 40), không phải diện tích. Diện tích lấy dài nhân rộng.","en":"40 is the estimated perimeter ((13 + 7) · 2 = 40), not the area. Multiply length by width."}}],
          {"vi":"Làm tròn đến hàng đơn vị: 12,84 ≈ 13 m và 7,18 ≈ 7 m. Diện tích ước lượng là 13 · 7 = 91 m² (thử lại: 91 : 7 = 13).","en":"Rounded to ones: 12.84 ≈ 13 m and 7.18 ≈ 7 m. Estimated area: 13 · 7 = 91 m² (check: 91 ÷ 7 = 13)."})
      ]
    },
    {
      id: "toan7-ud-ti-le-du-lieu", title: {"vi":"Toán 7 · Tỉ lệ, xác suất và dữ liệu trong đời thực","en":"Maths 7 · Proportion, probability and data in real life"}, goal: GOAL,
      levels: [
        lv("prop-cross", "Nhân chéo trong tỉ lệ thức", "Cross products in a proportion"),
        lv("prop-share", "Chia theo tỉ lệ", "Sharing in a ratio"),
        lv("pq-kind", "Tỉ lệ thuận hay tỉ lệ nghịch", "Direct or inverse proportion"),
        lv("pq-direct", "Cách tính với đại lượng tỉ lệ thuận", "Working with directly proportional quantities"),
        lv("pq-inverse", "Tính với tỉ lệ nghịch", "Working with inverse proportion"),
        lv("prob-kind", "Biến cố chắc chắn, không thể, ngẫu nhiên", "Certain, impossible and random events"),
        lv("prob-value", "Xác suất với các phần bằng nhau", "Probability from equal parts"),
        lv("data-kind", "Loại dữ liệu và cách thu thập cho đại diện", "Kinds of data and collecting a fair sample"),
        lv("data-pie", "Cách đọc và vẽ biểu đồ hình quạt tròn", "Reading and drawing pie charts"),
        lv("data-line", "Cách đọc biểu đồ đoạn thẳng", "Reading line graphs"),
        lv("dp-check", "Số liệu vô lí và biểu đồ gây hiểu lầm", "Invalid data and misleading charts"),
        lv("dp-decide", "Cách đặt câu hỏi và quyết định từ dữ liệu", "Asking statistical questions and deciding from data")
      ],
      questions: [
        q("prop-cross-tt1", "m7-proportion", 2,
          {"vi":"Nhìn bảng công thức pha bột bánh kếp giữ đúng độ mịn (giả sử). Dùng tỉ lệ thức 120/180 = x/270, mẻ lớn cần bao nhiêu gam bột mì?","en":"Look at the sample pancake batter table keeping the same consistency. Using 120/180 = x/270, how many grams of flour does the large batch need?"},
          {"vi":"180 g","en":"180 g"},
          [{"vi":"210 g","en":"210 g","loi":{"vi":"Cách này thấy sữa tăng 270 − 180 = 90 nên cộng 120 + 90 = 210. Tỉ lệ thức phải dùng tích chéo.","en":"This saw milk rise by 90 and added 120 + 90 = 210. Use cross-multiplication for proportions."}},
            {"vi":"80 g","en":"80 g","loi":{"vi":"Số này nhân sai cặp không chéo (120 · 180 : 270 = 80). Phải nhân chéo 120 · 270 rồi chia 180.","en":"That multiplied a non-cross pair (120 · 180 ÷ 270 = 80). Cross-multiply 120 · 270, then divide by 180."}},
            {"vi":"405 g","en":"405 g","loi":{"vi":"Cách này lập ngược tỉ số thành 180/120 = x/270 (180 · 270 : 120 = 405). Giữ đúng thứ tự bột trên sữa.","en":"This flipped the ratio to 180/120 = x/270 (405). Keep flour over milk on both sides."}}],
          {"vi":"Từ 120/180 = x/270, nhân chéo được 180 · x = 120 · 270 = 32 400, suy ra x = 32 400 : 180 = 180 g (thử lại: 180 · 180 = 32 400).","en":"From 120/180 = x/270, cross-multiplying gives 180 · x = 120 · 270 = 32 400, so x = 180 g (check: 180 · 180 = 32 400)."},
          {"loai":"bang","cot":[{"vi":"Mẻ bánh","en":"Batch"},{"vi":"Bột (g)","en":"Flour (g)"},{"vi":"Sữa (ml)","en":"Milk (ml)"}],"hang":[[{"vi":"Mẻ nhỏ","en":"Small"},"120","180"],[{"vi":"Mẻ lớn","en":"Large"},"x","270"]],"alt":{"vi":"Bảng công thức bánh kếp giả sử: Mẻ nhỏ 120 g bột, 180 ml sữa; Mẻ lớn x g bột, 270 ml sữa.","en":"Sample pancake table: Small batch 120 g flour, 180 ml milk; Large batch x g flour, 270 ml milk."}}),
        q("prop-cross-tt2", "m7-proportion", 0,
          {"vi":"Trên bản đồ tỉ lệ 1 : 50 000, khoảng cách từ nhà văn hoá đến công viên đo được 6 cm. Bạn Kiên tính độ dài thật theo sơ đồ như hình. Bạn Kiên làm sai ở đâu?","en":"On a 1 : 50 000 scale map, the distance from the community centre to the park is 6 cm. Kien computes the real distance as shown. Where did Kien go wrong?"},
          {"vi":"Đổi sai đơn vị: 1 km = 100 000 cm nên đúng là 3 km","en":"Wrong unit conversion: 1 km = 100 000 cm, so it is 3 km"},
          [{"vi":"Kiên nhân sai, 6 · 50 000 phải bằng 30 000 cm","en":"Kien multiplied wrong; 6 · 50 000 should be 30 000 cm","loi":{"vi":"6 · 50 000 = 300 000 cm là đúng. Kiểm tra lại bước đổi từ xăng-ti-mét sang ki-lô-mét.","en":"6 · 50 000 = 300 000 cm is right. Check the step converting centimetres to kilometres."}},
            {"vi":"Kiên phải lấy 50 000 chia 6 thay vì nhân với 6","en":"Kien should divide 50 000 by 6 instead of multiplying","loi":{"vi":"1 cm ứng với 50 000 cm nên 6 cm phải nhân 6. Lỗi nằm ở bước đổi đơn vị sang km.","en":"1 cm maps to 50 000 cm, so multiplying by 6 is right. Check the conversion to km."}},
            {"vi":"Bạn Kiên làm đúng vì 1 km bằng 1 000 cm","en":"Kien is right because 1 km equals 1 000 cm","loi":{"vi":"1 km bằng 1 000 m, mà 1 m = 100 cm nên 1 km = 100 000 cm, không phải 1 000 cm.","en":"1 km is 1 000 m, and 1 m is 100 cm, so 1 km = 100 000 cm, not 1 000 cm."}}],
          {"vi":"Từ 1/50 000 = 6/x ta có x = 300 000 cm. Vì 1 km = 100 000 cm nên 300 000 : 100 000 = 3 km (thử lại: 3 · 100 000 = 300 000).","en":"From 1/50 000 = 6/x, x = 300 000 cm. Since 1 km = 100 000 cm, 300 000 ÷ 100 000 = 3 km (check: 3 · 100 000 = 300 000)."},
          {"loai":"day","o":[{"vi":"Bước 1: 6 · 50 000","en":"Step 1: 6 · 50 000"},{"vi":"Được 300 000 cm","en":"Gets 300 000 cm"},{"vi":"Chia 1 000 thành 300 km","en":"Divide 1 000 → 300 km"}],"alt":{"vi":"Sơ đồ 3 bước của Kiên: 6 · 50 000 → 300 000 cm → chia 1 000 thành 300 km.","en":"Kien's 3-step diagram: 6 · 50 000 → 300 000 cm → divide by 1 000 to get 300 km."}}),
        q("prop-share-tt1", "m7-proportion", 3,
          {"vi":"Ba lớp 7A, 7B, 7C quyên góp tất cả 180 quyển sách theo tỉ lệ 3 : 4 : 5 và xếp chung vào 6 thùng giống nhau. Hỏi lớp 7C góp nhiều hơn lớp 7A bao nhiêu quyển sách?","en":"Classes 7A, 7B, and 7C donate 180 books altogether in the ratio 3 : 4 : 5, packed into 6 identical boxes. How many more books did 7C donate than 7A?"},
          {"vi":"30 quyển","en":"30 books"},
          [{"vi":"75 quyển","en":"75 books","loi":{"vi":"75 quyển là tổng số sách của riêng lớp 7C (5 · 15). Cần trừ thêm số sách của lớp 7A.","en":"75 books is Class 7C's full total (5 · 15). Subtract Class 7A's books as well."}},
            {"vi":"45 quyển","en":"45 books","loi":{"vi":"45 quyển là số sách của lớp 7A (3 · 15), chưa phải phần chênh lệch giữa 7C và 7A.","en":"45 books is Class 7A's count (3 · 15), not the difference between 7C and 7A."}},
            {"vi":"2 quyển","en":"2 books","loi":{"vi":"5 − 3 = 2 mới là số phần chênh lệch. Cần nhân 2 phần với giá trị mỗi phần (180 : 12).","en":"5 − 3 = 2 is only the difference in parts. Multiply 2 parts by the value of one part (180 ÷ 12)."}}],
          {"vi":"Tổng số phần: 3 + 4 + 5 = 12 phần, mỗi phần 180 : 12 = 15 quyển (bỏ qua 6 thùng). Lớp 7C hơn 7A là (5 − 3) · 15 = 30 quyển.","en":"Total parts: 3 + 4 + 5 = 12; one part = 180 ÷ 12 = 15 books (ignore 6 boxes). 7C minus 7A is (5 − 3) · 15 = 30 books."}),
        q("prop-share-tt2", "m7-proportion", 1,
          {"vi":"Một thanh hợp kim đồng, thiếc và kẽm được đúc theo tỉ lệ khối lượng 5 : 3 : 2. Muốn tính chính xác khối lượng (gam) của từng kim loại trong thanh hợp kim, còn thiếu điều gì?","en":"An alloy bar of copper, tin, and zinc is mixed in the mass ratio 5 : 3 : 2. What is missing to find the exact mass (in grams) of each metal in the bar?"},
          {"vi":"Tổng khối lượng thanh hợp kim hoặc khối lượng một kim loại","en":"The bar's total mass or the mass of one metal"},
          [{"vi":"Tổng số phần của cả ba kim loại trong tỉ lệ","en":"The total number of parts in the ratio","loi":{"vi":"Tổng số phần đã tính được ngay từ 5 + 3 + 2 = 10 phần, nhưng vẫn chưa biết 1 phần nặng bao nhiêu.","en":"Total parts is already known (5 + 3 + 2 = 10), yet we still do not know the mass of 1 part."}},
            {"vi":"Không thiếu gì, ba kim loại nặng đúng 5 g, 3 g và 2 g","en":"Nothing missing; the metals weigh exactly 5 g, 3 g, and 2 g","loi":{"vi":"5, 3 và 2 chỉ là số phần tỉ lệ, không phải số gam thật. Thanh hợp kim có thể nặng 100 g hay 500 g.","en":"5, 3, and 2 are only ratio parts, not actual grams. The bar could weigh 100 g or 500 g."}},
            {"vi":"Nhiệt độ nóng chảy của đồng, thiếc và kẽm khi đúc","en":"The melting temperatures of copper, tin, and zinc","loi":{"vi":"Nhiệt độ nóng chảy không cho biết giá trị một phần khối lượng. Cần một số đo khối lượng cụ thể.","en":"Melting points do not tell the mass of one part. A specific mass measurement is needed."}}],
          {"vi":"Dãy tỉ số x/5 = y/3 = z/2 mới cho biết tỉ lệ các phần; cần biết thêm tổng khối lượng (x + y + z) hoặc khối lượng một kim loại (hoặc hiệu hai kim loại) để tìm giá trị 1 phần.","en":"The ratio x/5 = y/3 = z/2 only gives proportions; you need the total mass or one metal's mass (or a difference) to find the value of 1 part."}),
        q("pq-kind-tt1", "m7-proportional", 1,
          {"vi":"Nhìn bảng giá thuê xe đạp theo giờ tại hai trạm công viên (giả sử, đơn vị nghìn đồng). Trạm nào có số tiền thuê tỉ lệ thuận với số giờ?","en":"Look at the sample hourly bike rental table at two park stations (in thousand VND). Which station charges a fee directly proportional to the hours rented?"},
          {"vi":"Chỉ Trạm A vì tỉ số tiền : giờ luôn bằng 15","en":"Only Station A because fee ÷ hours is always 15"},
          [{"vi":"Cả hai trạm vì số giờ tăng thì tiền đều tăng","en":"Both stations because more hours always costs more","loi":{"vi":"Cùng tăng chưa chắc tỉ lệ thuận. Kiểm tra thương tiền : giờ ở Trạm B xem có giữ nguyên không.","en":"Increasing together is not enough. Check whether fee ÷ hours stays constant at Station B."}},
            {"vi":"Chỉ Trạm B vì mỗi giờ tăng đều thêm 15 nghìn","en":"Only Station B because each extra hour adds 15 thousand","loi":{"vi":"Trạm B có phí mở đầu 5 nghìn (20/1 = 20 khác 35/2 = 17,5) nên không có dạng y = ax.","en":"Station B has a 5-thousand base fee (20 ÷ 1 ≠ 35 ÷ 2), so it is not y = ax."}},
            {"vi":"Không trạm nào vì giá tiền hai trạm khác nhau","en":"Neither station because the two stations have different prices","loi":{"vi":"Thử chia từng cột ở Trạm A: 15 : 1, 30 : 2, 45 : 3 xem thương có không đổi không.","en":"Divide each row at Station A: 15 ÷ 1, 30 ÷ 2, 45 ÷ 3 to see if the ratio stays constant."}}],
          {"vi":"Trạm A có 15/1 = 30/2 = 45/3 = 15 (tỉ lệ thuận y = 15x). Trạm B có 20/1 = 20 khác 35/2 = 17,5 nên không tỉ lệ thuận.","en":"Station A has 15/1 = 30/2 = 45/3 = 15 (direct, y = 15x). Station B has 20/1 ≠ 35/2, so it is not directly proportional."},
          {"loai":"bang","cot":[{"vi":"Số giờ","en":"Hours"},{"vi":"Trạm A","en":"Station A"},{"vi":"Trạm B","en":"Station B"}],"hang":[["1","15","20"],["2","30","35"],["3","45","50"]],"alt":{"vi":"Bảng giá thuê xe giả sử (nghìn đồng): 1 giờ A là 15, B là 20; 2 giờ A là 30, B là 35; 3 giờ A là 45, B là 50.","en":"Sample rental table (thousand VND): 1 h A 15, B 20; 2 h A 30, B 35; 3 h A 45, B 50."}}),
        q("pq-kind-tt2", "m7-proportional", 3,
          {"vi":"Nhìn bảng thời gian tải cùng một tệp video bài giảng ở các tốc độ mạng khác nhau (giả sử). Hai đại lượng này liên hệ theo kiểu nào và tệp video nặng bao nhiêu MB?","en":"Look at the sample download time table for the same lesson video at different speeds. How are the two quantities related, and what is the video size in MB?"},
          {"vi":"Tỉ lệ nghịch, tệp nặng 240 MB","en":"Inversely proportional, size 240 MB"},
          [{"vi":"Tỉ lệ thuận, tệp nặng 240 MB","en":"Directly proportional, size 240 MB","loi":{"vi":"Tốc độ gấp đôi thì thời gian giảm một nửa (tích không đổi 240), đó là tỉ lệ nghịch chứ không phải thuận.","en":"Doubling speed halves the time (constant product 240), which is inverse, not direct."}},
            {"vi":"Tỉ lệ nghịch, tệp nặng 64 MB","en":"Inversely proportional, size 64 MB","loi":{"vi":"64 là tổng 4 + 60. Hệ số tỉ lệ nghịch bằng tích tốc độ · thời gian, không phải tổng.","en":"64 is the sum 4 + 60. The inverse proportionality constant is the product speed · time."}},
            {"vi":"Không tỉ lệ thuận cũng không tỉ lệ nghịch","en":"Neither directly nor inversely proportional","loi":{"vi":"Thử tính tích hai số ở từng hàng: 4 · 60, 8 · 30 và 12 · 20 xem chúng có bằng nhau không.","en":"Multiply each row's pair: 4 · 60, 8 · 30, and 12 · 20 to check if the product is constant."}}],
          {"vi":"Ở mọi hàng ta có tích không đổi: 4 · 60 = 8 · 30 = 12 · 20 = 240 MB (thử lại: 240 : 12 = 20), nên tốc độ và thời gian tỉ lệ nghịch với hệ số 240.","en":"Every row has the same product: 4 · 60 = 8 · 30 = 12 · 20 = 240 MB (check: 240 ÷ 12 = 20), so speed and time are inversely proportional."},
          {"loai":"bang","cot":[{"vi":"Tốc độ (MB/s)","en":"Speed (MB/s)"},{"vi":"Thời gian (s)","en":"Time (s)"}],"hang":[["4","60"],["8","30"],["12","20"]],"alt":{"vi":"Bảng tải tệp video giả sử: tốc độ 4 MB/s mất 60 s, 8 MB/s mất 30 s, 12 MB/s mất 20 s.","en":"Sample download table: 4 MB/s takes 60 s, 8 MB/s takes 30 s, 12 MB/s takes 20 s."}}),
        q("pq-direct-tt1", "m7-proportional", 0,
          {"vi":"Nhìn biểu đồ số tiền mua 4 kg của ba loại quả tại cửa hàng (giả sử). Biết số tiền tỉ lệ thuận với khối lượng, mua 7 kg cam (không mua ổi hay xoài) hết bao nhiêu tiền?","en":"Look at the sample chart of prices for 4 kg of three fruits. Since cost is directly proportional to mass, how much does 7 kg of oranges cost (excluding guava and mango)?"},
          {"vi":"175 nghìn đồng","en":"175 thousand VND"},
          [{"vi":"140 nghìn đồng","en":"140 thousand VND","loi":{"vi":"Số này tính nhầm từ cột Ổi (80 : 4 · 7 = 140). Kiểm tra đúng cột Cam trên biểu đồ.","en":"That used the Guava bar (80 ÷ 4 · 7 = 140) by mistake. Check the Orange bar."}},
            {"vi":"210 nghìn đồng","en":"210 thousand VND","loi":{"vi":"Số này tính nhầm từ cột Xoài (120 : 4 · 7 = 210). Đề chỉ hỏi tiền mua 7 kg cam.","en":"That used the Mango bar (120 ÷ 4 · 7 = 210). Calculate only for 7 kg of oranges."}},
            {"vi":"103 nghìn đồng","en":"103 thousand VND","loi":{"vi":"Cách này lấy 100 cộng thêm 3 (vì 7 − 4 = 3) thay vì tìm giá 1 kg rồi nhân với 7.","en":"This added 3 to 100 (since 7 − 4 = 3) instead of finding the price per kg and multiplying by 7."}}],
          {"vi":"4 kg cam giá 100 nghìn đồng (bỏ qua Ổi và Xoài), nên 1 kg cam là 100 : 4 = 25 nghìn. 7 kg cam hết 25 · 7 = 175 nghìn đồng (thử lại: 175 : 7 = 25).","en":"4 kg of oranges cost 100 thousand VND (ignore Guava and Mango), so 1 kg is 25 thousand. 7 kg costs 25 · 7 = 175 thousand VND (check: 175 ÷ 7 = 25)."},
          {"loai":"cot","donVi":{"vi":"nghìn đ","en":"k VND"},"vach":20,"cot":[{"so":100,"nhan":{"vi":"Cam","en":"Orange"}},{"so":80,"nhan":{"vi":"Ổi","en":"Guava"}},{"so":120,"nhan":{"vi":"Xoài","en":"Mango"}}],"alt":{"vi":"Biểu đồ cột giá 4 kg quả giả sử, mỗi vạch 20 nghìn đồng: Cam 100, Ổi 80, Xoài 120.","en":"Sample price chart for 4 kg of fruit, step 20k VND: Orange 100, Guava 80, Mango 120."}}),
        q("pq-direct-tt2", "m7-proportional", 2,
          {"vi":"Một xe máy chạy đều cứ 100 km hết 2,4 lít xăng (lượng xăng tỉ lệ thuận với quãng đường). Cho chuyến đi 150 km, trong bình đã có sẵn 1,5 lít xăng. Cần đổ thêm ít nhất bao nhiêu lít?","en":"A motorbike uses 2.4 L of fuel per 100 km (fuel is directly proportional to distance). For a 150 km trip, the tank already holds 1.5 L. At least how many more litres must be added?"},
          {"vi":"2,1 lít","en":"2.1 L"},
          [{"vi":"3,6 lít","en":"3.6 L","loi":{"vi":"3,6 lít là tổng lượng xăng cần cho cả 150 km. Cần trừ đi 1,5 lít đã có sẵn trong bình.","en":"3.6 L is the total fuel for 150 km. Subtract the 1.5 L already in the tank."}},
            {"vi":"0,9 lít","en":"0.9 L","loi":{"vi":"Cách này lấy 2,4 − 1,5 = 0,9 (mới tính cho 100 km), quên nhân tỉ lệ cho quãng đường 150 km.","en":"This computed 2.4 − 1.5 = 0.9 (for only 100 km), forgetting to scale up to 150 km."}},
            {"vi":"5,1 lít","en":"5.1 L","loi":{"vi":"Cách này cộng 3,6 + 1,5 = 5,1 thay vì trừ đi lượng xăng đã có sẵn trong bình.","en":"This added 3.6 + 1.5 = 5.1 instead of subtracting the fuel already in the tank."}}],
          {"vi":"Lượng xăng cho 150 km là 2,4 · 150 : 100 = 3,6 lít (thử lại: 3,6 : 1,5 = 2,4). Cần đổ thêm 3,6 − 1,5 = 2,1 lít (thử lại: 2,1 + 1,5 = 3,6).","en":"Fuel for 150 km is 2.4 · 150 ÷ 100 = 3.6 L. Fuel to add: 3.6 − 1.5 = 2.1 L (check: 2.1 + 1.5 = 3.6)."}),
        q("pq-inverse-tt1", "m7-proportional", 2,
          {"vi":"Năm bạn tình nguyện đóng gói xong lô quà trong 6 giờ (năng suất như nhau). Để tìm thời gian nếu có 10 bạn cùng làm, bạn Thảo tính 6 · 10 : 5 = 12 giờ. Bạn Thảo làm sai ở đâu?","en":"Five volunteers pack a batch of gift boxes in 6 hours at equal rates. To find the time for 10 volunteers, Thao computes 6 · 10 ÷ 5 = 12 hours. Where did Thao go wrong?"},
          {"vi":"Dùng cách tính tỉ lệ thuận cho bài tỉ lệ nghịch; đúng là 3 giờ","en":"Used direct proportion for an inverse problem; true time is 3 hours"},
          [{"vi":"Thảo nhân chia sai, 6 · 10 : 5 phải bằng 15 giờ","en":"Thao miscalculated; 6 · 10 ÷ 5 should equal 15 hours","loi":{"vi":"6 · 10 : 5 = 12 đúng về tính toán, nhưng số người gấp đôi thì thời gian phải giảm một nửa.","en":"6 · 10 ÷ 5 = 12 is arithmetically right, yet doubling workers must halve the time."}},
            {"vi":"Bạn Thảo làm đúng vì số người gấp đôi thì thời gian gấp đôi","en":"Thao is right because twice as many people take twice as long","loi":{"vi":"Thêm người làm cùng một công việc thì xong nhanh hơn, không thể lâu hơn. Đây là tỉ lệ nghịch.","en":"More people doing the same job finish faster, not slower. This is inverse proportion."}},
            {"vi":"Thảo phải cộng thêm 5 vào 6 thành 11 giờ mới đúng","en":"Thao should add 5 to 6 to get 11 hours","loi":{"vi":"Cùng một công việc thì tích số người · số giờ không đổi: 5 · 6 = 10 · t.","en":"For the same job, workers · hours stays constant: 5 · 6 = 10 · t."}}],
          {"vi":"Số người và số giờ tỉ lệ nghịch nên 5 · 6 = 10 · t, suy ra t = 30 : 10 = 3 giờ (thử lại: 10 · 3 = 30 = 5 · 6).","en":"Workers and hours are inversely proportional: 5 · 6 = 10 · t, so t = 30 ÷ 10 = 3 hours (check: 10 · 3 = 30 = 5 · 6)."}),
        q("pq-inverse-tt2", "m7-proportional", 0,
          {"vi":"Một đội 6 máy in giống nhau in xong lô sách trong 8 giờ. Sau khi cả 6 máy in được 2 giờ, có 2 máy bị hỏng. Hỏi các máy còn lại cần thêm bao nhiêu giờ để in xong phần việc còn lại?","en":"Six identical printers finish a book batch in 8 hours. After 2 hours of printing, 2 printers break down. How many more hours do the remaining printers need to finish the rest?"},
          {"vi":"9 giờ","en":"9 hours"},
          [{"vi":"12 giờ","en":"12 hours","loi":{"vi":"12 giờ là thời gian 4 máy in cả lô sách từ đầu (6 · 8 : 4 = 12), quên trừ 2 giờ đã in trước đó.","en":"12 hours is for 4 printers to do the whole batch (6 · 8 ÷ 4 = 12), forgetting the 2 hours already done."}},
            {"vi":"4 giờ","en":"4 hours","loi":{"vi":"Cách này dùng tỉ lệ thuận (6 · 4 : 6 = 4 giờ) nên ít máy hơn lại làm nhanh hơn. Phải dùng tỉ lệ nghịch.","en":"This used direct proportion (6 · 4 ÷ 6 = 4), making fewer printers finish faster. Use inverse proportion."}},
            {"vi":"6 giờ","en":"6 hours","loi":{"vi":"6 giờ là thời gian còn lại nếu vẫn đủ 6 máy. Nay chỉ còn 4 máy nên thời gian phải tăng lên.","en":"6 hours is the remaining time for all 6 printers. With only 4 printers left, it takes longer."}}],
          {"vi":"Phần việc còn lại 6 máy làm trong 8 − 2 = 6 giờ. Còn 6 − 2 = 4 máy nên 4 · t = 6 · 6 = 36, suy ra t = 36 : 4 = 9 giờ (thử lại: 4 · 9 = 36).","en":"The remaining work takes 6 printers 8 − 2 = 6 hours. With 4 printers left, 4 · t = 6 · 6 = 36, so t = 9 hours (check: 4 · 9 = 36)."}),
        q("prob-kind-tt1", "m7-probability", 3,
          {"vi":"Hộp rút thăm ở ngày hội STEM chứa các thẻ giống hệt nhau ghi trong bảng (giả sử). Rút ngẫu nhiên 1 thẻ. Biến cố \"rút được thẻ màu vàng\" là biến cố gì?","en":"A STEM fair draw box holds identical cards as shown in the sample table. Drawing 1 card at random, what kind of event is 'drawing a yellow card'?"},
          {"vi":"Biến cố ngẫu nhiên dù số thẻ vàng rất ít","en":"A random event even though yellow cards are few"},
          [{"vi":"Biến cố không thể vì chỉ có duy nhất 1 thẻ vàng","en":"An impossible event because there is only 1 yellow card","loi":{"vi":"Biến cố không thể chỉ xảy ra khi có 0 thẻ vàng. Còn 1 thẻ thì vẫn có thể rút trúng.","en":"Impossible means 0 yellow cards. With 1 yellow card inside, it can still be drawn."}},
            {"vi":"Biến cố chắc chắn vì hộp có chứa thẻ màu vàng","en":"A certain event because the box contains a yellow card","loi":{"vi":"Trong hộp còn 5 thẻ xanh và 4 thẻ đỏ nên không chắc chắn rút trúng thẻ vàng.","en":"There are also 5 blue and 4 red cards, so drawing yellow is not certain."}},
            {"vi":"Không phải biến cố vì chưa biết chắc kết quả","en":"Not an event because the outcome is uncertain","loi":{"vi":"Sự kiện không biết trước có xảy ra hay không chính là biến cố ngẫu nhiên.","en":"An outcome that may or may not happen is by definition a random event."}}],
          {"vi":"Hộp có 1 thẻ vàng và 9 thẻ màu khác. Việc rút trúng thẻ vàng có thể xảy ra hoặc không, nên là biến cố ngẫu nhiên.","en":"The box has 1 yellow card and 9 other cards. Drawing yellow may or may not happen, so it is a random event."},
          {"loai":"bang","cot":[{"vi":"Màu thẻ","en":"Card colour"},{"vi":"Số lượng","en":"Count"}],"hang":[[{"vi":"Xanh","en":"Blue"},"5"],[{"vi":"Đỏ","en":"Red"},"4"],[{"vi":"Vàng","en":"Yellow"},"1"]],"alt":{"vi":"Bảng số thẻ trong hộp giả sử: Xanh 5 thẻ, Đỏ 4 thẻ, Vàng 1 thẻ.","en":"Sample card box table: Blue 5, Red 4, Yellow 1."}}),
        q("prob-kind-tt2", "m7-probability", 1,
          {"vi":"Gieo một con xúc xắc cân đối 4 lần liên tiếp đều ra mặt 2 chấm. Bạn Nam nói: \"Mặt 2 chấm đang hên nên ở lần gieo thứ 5, xác suất ra mặt 2 chấm lớn hơn 1/6.\" Bạn Nam làm sai ở đâu?","en":"A fair die lands on 2 four times in a row. Nam says: '2 is on a streak, so on the 5th roll its probability is greater than 1/6.' Where did Nam go wrong?"},
          {"vi":"Xúc xắc không nhớ các lần trước, xác suất vẫn là 1/6","en":"The die has no memory, so the probability stays 1/6"},
          [{"vi":"Xác suất lần 5 phải bé hơn 1/6 vì mặt 2 đã ra nhiều","en":"Probability on roll 5 must be under 1/6 since 2 appeared often","loi":{"vi":"Mỗi lần gieo xúc xắc cân đối độc lập nhau, không tăng mà cũng không giảm xác suất.","en":"Each roll of a fair die is independent; past rolls neither raise nor lower the probability."}},
            {"vi":"Bạn Nam đúng vì 4 lần liên tiếp ra 2 chấm rất hiếm","en":"Nam is right because four 2s in a row is very rare","loi":{"vi":"Dù trước đó ra gì, ở lần thứ 5 vẫn có 6 mặt đồng khả năng nên mỗi mặt vẫn có xác suất 1/6.","en":"Regardless of earlier rolls, roll 5 still has 6 equally likely faces, each with probability 1/6."}},
            {"vi":"Lần thứ 5 chắc chắn không thể ra mặt 2 chấm nữa","en":"Roll 5 is impossible to land on 2 again","loi":{"vi":"Mặt 2 chấm vẫn nằm trên xúc xắc nên vẫn có thể xuất hiện với xác suất 1/6.","en":"The 2 face is still on the die, so it remains possible with probability 1/6."}}],
          {"vi":"Xúc xắc cân đối không nhớ kết quả những lần gieo trước. Ở lần thứ 5 vẫn có 6 mặt đồng khả năng nên xác suất ra mặt 2 chấm vẫn bằng 1/6.","en":"A fair die does not remember past rolls. Roll 5 still has 6 equally likely faces, so the probability of rolling 2 remains 1/6."}),
        q("prob-value-tt1", "m7-probability", 1,
          {"vi":"Vòng quay quà tặng hội chợ trường chia thành 5 phần bằng nhau như biểu đồ hình quạt tròn. Quay ngẫu nhiên 1 lần, xác suất kim dừng ở phần Sách là bao nhiêu?","en":"A school fair prize spinner is divided into 5 equal sectors as shown in the pie chart. Spinning once at random, what is the probability of landing on Book?"},
          {"vi":"1/5","en":"1/5"},
          [{"vi":"1/4","en":"1/4","loi":{"vi":"Cách này chia cho 4 phần còn lại thay vì tổng cả 5 phần bằng nhau trên vòng quay.","en":"This divided by the 4 other sectors instead of all 5 equal sectors on the spinner."}},
            {"vi":"1/2","en":"1/2","loi":{"vi":"Trúng Sách (1 phần) và không trúng Sách (4 phần) không đồng khả năng nên không phải 1/2.","en":"Winning Book (1 sector) and not winning Book (4 sectors) are not equally likely, so not 1/2."}},
            {"vi":"1/20","en":"1/20","loi":{"vi":"20% là 20/100 chứ không phải 1/20. Hãy rút gọn 20/100 hoặc đếm số phần bằng nhau.","en":"20% means 20/100, not 1/20. Simplify 20/100 or count the equal sectors."}}],
          {"vi":"Vòng quay gồm 5 phần bằng nhau (mỗi phần 20%) đồng khả năng, nên xác suất dừng ở phần Sách là 1/5 (thử lại: 5 · 1/5 = 1).","en":"The spinner has 5 equal, equally likely sectors (20% each), so the probability of Book is 1/5 (check: 5 · 1/5 = 1)."},
          {"loai":"quat","phan":[{"so":20,"nhan":{"vi":"Sách","en":"Book"}},{"so":20,"nhan":{"vi":"Bút","en":"Pen"}},{"so":20,"nhan":{"vi":"Vở","en":"Notebook"}},{"so":20,"nhan":{"vi":"Thước","en":"Ruler"}},{"so":20,"nhan":{"vi":"Tẩy","en":"Eraser"}}],"alt":{"vi":"Biểu đồ hình quạt tròn gồm 5 phần bằng nhau, mỗi phần 20%: Sách, Bút, Vở, Thước, Tẩy.","en":"Pie chart of 5 equal 20% sectors: Book, Pen, Notebook, Ruler, Eraser."}}),
        q("prob-value-tt2", "m7-probability", 3,
          {"vi":"Một hộp bốc thăm có 12 phiếu giống hệt nhau đánh số từ 1 đến 12. Cô giáo lấy bớt 2 phiếu mang số 11 và 12 ra ngoài, rồi cho rút ngẫu nhiên 1 phiếu. Xác suất rút được phiếu số 7 lúc này là bao nhiêu?","en":"A draw box holds 12 identical tickets numbered 1 to 12. The teacher removes tickets 11 and 12, then 1 ticket is drawn at random. What is the probability of drawing ticket 7 now?"},
          {"vi":"1/10","en":"1/10"},
          [{"vi":"1/12","en":"1/12","loi":{"vi":"1/12 là xác suất lúc đầu khi chưa bỏ bớt 2 phiếu. Đếm số phiếu còn lại trong hộp.","en":"1/12 was the probability before removing 2 tickets. Count how many tickets remain."}},
            {"vi":"7/10","en":"7/10","loi":{"vi":"Số 7 chỉ là nhãn ghi trên 1 tấm phiếu, không phải có 7 tấm phiếu. Chỉ có 1 phiếu ghi số 7.","en":"7 is only the label on 1 ticket, not 7 tickets. There is only 1 ticket labelled 7."}},
            {"vi":"1/14","en":"1/14","loi":{"vi":"Cách này cộng thêm 2 phiếu thành 12 + 2 = 14 thay vì bớt đi 2 phiếu.","en":"This added 2 tickets (12 + 2 = 14) instead of subtracting the 2 removed tickets."}}],
          {"vi":"Sau khi lấy bớt 2 phiếu, trong hộp còn 12 − 2 = 10 phiếu đồng khả năng (từ 1 đến 10). Xác suất rút phiếu số 7 là 1/10 (thử lại: 10 · 1/10 = 1).","en":"After removing 2 tickets, 12 − 2 = 10 equally likely tickets remain (1 to 10). Probability of ticket 7 is 1/10 (check: 10 · 1/10 = 1)."}),
        q("data-kind-tt1", "m7-data", 0,
          {"vi":"Nhìn bảng ghi chép thực địa của nhóm học sinh tại vườn bách thảo (giả sử). Mục nào trong bảng là dữ liệu là số (dữ liệu định lượng)?","en":"Look at the students' sample field log at a botanical garden. Which entry in the table is numerical (quantitative) data?"},
          {"vi":"Chiều cao cây (cm)","en":"Tree height (cm)"},
          [{"vi":"Mã khu vườn","en":"Zone code","loi":{"vi":"01, 02, 05 tuy viết bằng chữ số nhưng chỉ là mã tên gọi, cộng trừ không có nghĩa nên không là số liệu.","en":"01, 02, 05 use digits only as labels; adding them makes no sense, so they are not quantitative."}},
            {"vi":"Tên loài cây","en":"Tree species","loi":{"vi":"Tên loài cây là từ ngữ phân loại (dữ liệu định tính), không phải số đo hay số đếm.","en":"Species names are category words (qualitative data), not measurements or counts."}},
            {"vi":"Mức độ tươi","en":"Freshness level","loi":{"vi":"Tốt, Khá là dữ liệu không là số có thể xếp thứ tự (định tính), không phải số đo định lượng.","en":"Good, Fair are ordered categories (qualitative), not numerical measurements."}}],
          {"vi":"Chiều cao cây (145; 180; 210 cm) là số đo có thể cộng trừ, so sánh nên là dữ liệu là số (định lượng); các mục kia là dữ liệu không là số.","en":"Tree height (145, 180, 210 cm) is a numerical measurement (quantitative); the other entries are non-numerical (qualitative)."},
          {"loai":"bang","cot":[{"vi":"Mục ghi chép","en":"Log item"},{"vi":"Ví dụ","en":"Examples"}],"hang":[[{"vi":"Mã khu vườn","en":"Zone code"},"01; 02; 05"],[{"vi":"Tên loài cây","en":"Tree species"},{"vi":"Bàng; Phượng","en":"Oak; Pine"}],[{"vi":"Chiều cao cây","en":"Tree height"},"145; 180; 210"],[{"vi":"Mức độ tươi","en":"Freshness"},{"vi":"Tốt; Khá","en":"Good; Fair"}]],"alt":{"vi":"Bảng ghi chép vườn bách thảo giả sử: Mã khu vườn 01; 02; 05, Tên loài cây Bàng; Phượng, Chiều cao cây 145; 180; 210, Mức độ tươi Tốt; Khá.","en":"Sample garden log: Zone code 01; 02; 05, Tree species Oak; Pine, Tree height 145; 180; 210, Freshness Good; Fair."}}),
        q("data-kind-tt2", "m7-data", 2,
          {"vi":"Nhà trường muốn khảo sát xem học sinh toàn trường có muốn mở thêm giờ tự học buổi chiều không. Cô phụ trách đã chuẩn bị xong bảng câu hỏi rõ ràng. Để dữ liệu thu được có tính đại diện, còn thiếu điều gì?","en":"A school wants to survey whether students want extra afternoon study hours. The coordinator has already prepared clear questions. What is missing for the survey data to be representative?"},
          {"vi":"Chọn ngẫu nhiên học sinh từ tất cả các khối lớp","en":"Randomly selecting students from all grade levels"},
          [{"vi":"Chỉ hỏi toàn bộ học sinh của riêng một lớp 7A cho nhanh","en":"Asking only every student in Class 7A to save time","loi":{"vi":"Chỉ hỏi một lớp không đại diện cho học sinh các khối lớp khác trong toàn trường.","en":"Asking just one class cannot represent students from all other grades in the school."}},
            {"vi":"Chỉ hỏi các bạn đang ngồi trong phòng tự học buổi chiều","en":"Asking only students already in the afternoon study room","loi":{"vi":"Nhóm đang ngồi tự học chắc chắn nghiêng về đồng ý, làm kết quả bị lệch hẳn.","en":"Students already using the study room will be biased toward yes, skewing the results."}},
            {"vi":"Không thiếu gì, miễn câu hỏi rõ ràng thì hỏi ai cũng đại diện","en":"Nothing missing; clear questions make any group representative","loi":{"vi":"Câu hỏi rõ mới là một nửa; cách chọn mẫu ngẫu nhiên trên toàn trường mới quyết định tính đại diện.","en":"Clear questions alone are not enough; random sampling across the whole school ensures representation."}}],
          {"vi":"Muốn kết luận cho toàn trường, mẫu khảo sát phải được chọn ngẫu nhiên từ tất cả các khối lớp thay vì chỉ hỏi một nhóm nhỏ có sẵn.","en":"To represent the whole school, respondents must be randomly chosen across all grade levels rather than from one biased group."}),
        q("data-pie-tt1", "m7-data", 2,
          {"vi":"Biểu đồ hình quạt tròn cho biết phương tiện đến trường của 240 học sinh khối 7 (giả sử). Số bạn đi xe đạp nhiều hơn số bạn đi xe buýt bao nhiêu bạn?","en":"The sample pie chart shows how 240 seventh-graders commute to school. How many more students ride a bike than take the bus?"},
          {"vi":"48 bạn","en":"48 students"},
          [{"vi":"20 bạn","en":"20 students","loi":{"vi":"20% mới là hiệu tỉ lệ phần trăm (40% − 20%), không phải 20 bạn. Cần nhân 20% với tổng 240 bạn.","en":"20% is only the percent difference (40% − 20%), not 20 students. Multiply 20% by 240."}},
            {"vi":"96 bạn","en":"96 students","loi":{"vi":"96 bạn là toàn bộ số bạn đi xe đạp (40% · 240). Cần trừ đi số bạn đi xe buýt.","en":"96 students is all bike riders (40% · 240). Subtract the bus riders too."}},
            {"vi":"144 bạn","en":"144 students","loi":{"vi":"Cách này cộng tỉ lệ xe đạp và xe buýt (40% + 20% = 60% của 240 là 144) thay vì trừ nhau.","en":"This added bike and bus shares (60% of 240 = 144) instead of subtracting them."}}],
          {"vi":"Xe đạp hơn xe buýt là 40% − 20% = 20% số học sinh. Số bạn chênh lệch: 240 · 20 : 100 = 48 bạn (thử lại: 96 − 48 = 48).","en":"Bikes exceed buses by 40% − 20% = 20%. Difference: 240 · 20 ÷ 100 = 48 students (check: 96 − 48 = 48)."},
          {"loai":"quat","phan":[{"so":40,"nhan":{"vi":"Xe đạp","en":"Bike"}},{"so":25,"nhan":{"vi":"Đi bộ","en":"Walk"}},{"so":20,"nhan":{"vi":"Xe buýt","en":"Bus"}},{"so":15,"nhan":{"vi":"Gia đình chở","en":"Family ride"}}],"alt":{"vi":"Biểu đồ hình quạt tròn phương tiện đến trường giả sử: Xe đạp 40%, Đi bộ 25%, Xe buýt 20%, Gia đình chở 15%.","en":"Sample commute pie chart: Bike 40%, Walk 25%, Bus 20%, Family ride 15%."}}),
        q("data-pie-tt2", "m7-data", 0,
          {"vi":"Biểu đồ hình quạt tròn thể hiện cơ cấu các loại sách trong tủ sách 120 cuốn của lớp 7A (giả sử). Khi tự vẽ lại hình quạt nhóm Khoa học bằng thước đo góc, góc ở tâm bằng bao nhiêu độ?","en":"The sample pie chart shows book types in Class 7A's 120-book shelf. When redrawing the Science sector with a protractor, how many degrees is its central angle?"},
          {"vi":"108°","en":"108°"},
          [{"vi":"36°","en":"36°","loi":{"vi":"36 là số cuốn sách Khoa học (30% · 120 = 36 cuốn), không phải số độ. Nhân 30 với 3,6°.","en":"36 is the number of Science books (30% · 120 = 36), not degrees. Multiply 30 by 3.6°."}},
            {"vi":"30°","en":"30°","loi":{"vi":"30% không bằng 30° vì cả hình tròn là 360° ứng với 100%, nên mỗi 1% ứng với 3,6°.","en":"30% is not 30° because a full circle is 360° for 100%, so each 1% equals 3.6°."}},
            {"vi":"126°","en":"126°","loi":{"vi":"126° là góc ở tâm của nhóm Tiểu thuyết (35 · 3,6°). Đề hỏi nhóm Khoa học (30%).","en":"126° is the central angle for Fiction (35 · 3.6°). Calculate for Science (30%)."}}],
          {"vi":"Nhóm Khoa học chiếm 30% (không cần dùng tổng 120 cuốn). Vì 1% ứng với 3,6° nên góc ở tâm là 30 · 3,6° = 108° (thử lại: 108 : 3,6 = 30).","en":"Science is 30% (the 120-book total is not needed). Since 1% equals 3.6°, the angle is 30 · 3.6° = 108° (check: 108 ÷ 3.6 = 30)."},
          {"loai":"quat","phan":[{"so":35,"nhan":{"vi":"Tiểu thuyết","en":"Fiction"}},{"so":30,"nhan":{"vi":"Khoa học","en":"Science"}},{"so":20,"nhan":{"vi":"Lịch sử","en":"History"}},{"so":15,"nhan":{"vi":"Kĩ năng","en":"Skills"}}],"alt":{"vi":"Biểu đồ hình quạt tròn tủ sách giả sử: Tiểu thuyết 35%, Khoa học 30%, Lịch sử 20%, Kĩ năng 15%.","en":"Sample bookcase pie chart: Fiction 35%, Science 30%, History 20%, Skills 15%."}}),
        q("data-line-tt1", "m7-data", 3,
          {"vi":"Nhìn biểu đồ đoạn thẳng lượt truy cập phòng đọc điện tử từ Thứ Hai đến Thứ Sáu (giả sử). So với ngày liền trước, ngày nào có mức tăng lượt truy cập lớn nhất?","en":"Look at the sample line chart of e-library visits from Monday to Friday. Compared to the previous day, which day had the largest increase in visits?"},
          {"vi":"Thứ Năm (tăng 50 lượt)","en":"Thursday (up 50 visits)"},
          [{"vi":"Thứ Sáu (tăng 20 lượt)","en":"Friday (up 20 visits)","loi":{"vi":"Thứ Sáu có tổng lượt cao nhất (140), nhưng chỉ tăng 140 − 120 = 20 lượt so với Thứ Năm. Tìm đoạn dốc lên mạnh nhất.","en":"Friday has the highest total (140), but rose only 140 − 120 = 20 from Thursday. Find the steepest upward segment."}},
            {"vi":"Thứ Ba (tăng 20 lượt)","en":"Tuesday (up 20 visits)","loi":{"vi":"Thứ Ba tăng 80 − 60 = 20 lượt; hãy kiểm tra tiếp đoạn từ Thứ Tư sang Thứ Năm xem tăng mấy lượt.","en":"Tuesday rose 80 − 60 = 20; check the jump from Wednesday to Thursday as well."}},
            {"vi":"Thứ Tư (tăng 10 lượt)","en":"Wednesday (up 10 visits)","loi":{"vi":"Từ Thứ Ba (80) sang Thứ Tư (70) là đoạn đi xuống (giảm 10 lượt), không phải tăng.","en":"From Tuesday (80) to Wednesday (70) the line goes down (a drop of 10), not up."}}],
          {"vi":"Mức tăng các ngày: T3 tăng 80 − 60 = 20; T4 giảm 10; T5 tăng 120 − 70 = 50; T6 tăng 140 − 120 = 20. Vậy Thứ Năm tăng mạnh nhất (50 lượt).","en":"Daily changes: Tue +20, Wed −10, Thu 120 − 70 = +50, Fri +20. Thursday had the biggest increase (+50 visits)."},
          {"loai":"gap","donVi":{"vi":"lượt","en":"visits"},"vach":20,"diem":[{"so":60,"nhan":{"vi":"T2","en":"Mon"}},{"so":80,"nhan":{"vi":"T3","en":"Tue"}},{"so":70,"nhan":{"vi":"T4","en":"Wed"}},{"so":120,"nhan":{"vi":"T5","en":"Thu"}},{"so":140,"nhan":{"vi":"T6","en":"Fri"}}],"alt":{"vi":"Biểu đồ đoạn thẳng lượt truy cập giả sử, mỗi vạch 20 lượt: T2 là 60, T3 là 80, T4 là 70, T5 là 120, T6 là 140.","en":"Sample e-library visits line chart, step 20: Mon 60, Tue 80, Wed 70, Thu 120, Fri 140."}}),
        q("data-line-tt2", "m7-data", 1,
          {"vi":"Nhìn biểu đồ đoạn thẳng lượng điện tiêu thụ 4 tháng đầu năm của một phòng tin học (giả sử). Bạn Tú thấy đoạn nối Th2 và Th3 đi qua mức 275 kWh ở giữa nên bảo ngày giữa Tháng 2 dùng đúng 275 kWh. Tú sai ở đâu?","en":"Look at the sample 4-month electricity line chart for a computer lab. Seeing the segment from Feb to Mar cross 275 kWh at its midpoint, Tu claims mid-February used exactly 275 kWh. Where is Tu wrong?"},
          {"vi":"Chỉ có số đo theo từng tháng; đoạn nối chỉ tả xu hướng","en":"Only monthly points are measured; the line just shows trend"},
          [{"vi":"Tú tính sai trung bình, giữa 250 và 300 phải là 280 kWh","en":"Tu miscalculated the midpoint; halfway between 250 and 300 is 280 kWh","loi":{"vi":"Giữa 250 và 300 đúng là 275, nhưng biểu đồ không có số đo giữa hai tháng để kết luận như vậy.","en":"Halfway between 250 and 300 is 275, yet the chart has no measurement between months."}},
            {"vi":"Bạn Tú nói đúng vì mọi điểm trên đoạn nối đều là số đo thật","en":"Tu is right because every point on the segment is a real reading","loi":{"vi":"Biểu đồ đoạn thẳng chỉ ghi số liệu tại các mốc Th1, Th2, Th3, Th4; đoạn nối chỉ cho thấy tăng hay giảm.","en":"A line chart only records values at Jan, Feb, Mar, Apr; connecting segments only show trend."}},
            {"vi":"Lượng điện phòng tin học đang giảm dần qua các tháng","en":"The lab's electricity use is decreasing across the months","loi":{"vi":"Các điểm đi lên liên tiếp từ 200 đến 350 kWh là tăng dần. Xem ý nghĩa của đoạn nối hai điểm.","en":"The points rise from 200 to 350 kWh, so use is increasing. Think about what the segment means."}}],
          {"vi":"Trên biểu đồ đoạn thẳng, chỉ các điểm ở mốc Th1, Th2, Th3, Th4 mới là số liệu thực đo; đoạn thẳng nối chúng chỉ giúp nhìn xu hướng tăng giảm.","en":"On a line chart, only the plotted points at Jan, Feb, Mar, Apr are measured data; connecting segments only show the trend."},
          {"loai":"gap","donVi":{"vi":"kWh","en":"kWh"},"vach":50,"diem":[{"so":200,"nhan":{"vi":"Th1","en":"Jan"}},{"so":250,"nhan":{"vi":"Th2","en":"Feb"}},{"so":300,"nhan":{"vi":"Th3","en":"Mar"}},{"so":350,"nhan":{"vi":"Th4","en":"Apr"}}],"alt":{"vi":"Biểu đồ đoạn thẳng lượng điện giả sử, mỗi vạch 50 kWh: Th1 là 200, Th2 là 250, Th3 là 300, Th4 là 350.","en":"Sample electricity line chart, step 50 kWh: Jan 200, Feb 250, Mar 300, Apr 350."}}),
        q("dp-check-tt1", "m7-data-problems", 1,
          {"vi":"Bản tin trường đăng bảng tỉ lệ món ăn trưa yêu thích (giả sử) để vẽ biểu đồ hình quạt tròn. Bạn Chi nói bảng số liệu này hoàn toàn hợp lệ. Bạn Chi làm sai ở đâu?","en":"A school newsletter posts a sample table of favourite lunch ratios to draw a pie chart. Chi says the table is completely valid. Where did Chi go wrong?"},
          {"vi":"Tổng bốn tỉ lệ là 105%, vượt quá 100% nên số liệu sai","en":"The four percentages sum to 105%, exceeding 100%"},
          [{"vi":"Tỉ lệ các món không chia hết cho 5 nên không vẽ được","en":"The ratios are not multiples of 5 so they cannot be drawn","loi":{"vi":"Biểu đồ quạt tròn vẽ được mọi tỉ lệ (như 38%, 27%) miễn tổng đúng 100%. Hãy cộng cả bốn số lại.","en":"Pie charts allow any percentages (like 38%, 27%) as long as they total 100%. Add all four."}},
            {"vi":"Bạn Chi nói đúng vì cả bốn tỉ lệ đều là số dương","en":"Chi is right because all four percentages are positive","loi":{"vi":"Số dương chưa đủ cho biểu đồ quạt tròn; tổng tất cả các hình quạt bắt buộc phải đúng bằng 100%.","en":"Being positive is not enough; all sectors of a pie chart must add up to exactly 100%."}},
            {"vi":"Bảng bị thiếu số liệu vì tổng bốn tỉ lệ chỉ mới 95%","en":"The table is short because the four ratios sum to only 95%","loi":{"vi":"Cộng lại cẩn thận: 38 + 27 = 65, 65 + 25 = 90, rồi cộng thêm 15 xem ra lớn hơn hay nhỏ hơn 100.","en":"Re-add carefully: 38 + 27 = 65, 65 + 25 = 90, then add 15 to see if it is over or under 100."}}],
          {"vi":"Cộng các tỉ lệ trong bảng: 38% + 27% + 25% + 15% = 105% (thử lại: 105 − 15 − 25 − 27 = 38). Vì tổng khác 100% nên số liệu bị sai.","en":"Adding the ratios gives 38% + 27% + 25% + 15% = 105% (check: 105 − 15 − 25 − 27 = 38). Since the sum is not 100%, the table is invalid."},
          {"loai":"bang","cot":[{"vi":"Món ăn","en":"Dish"},{"vi":"Tỉ lệ","en":"Share"}],"hang":[[{"vi":"Phở","en":"Pho"},"38%"],[{"vi":"Bún","en":"Noodles"},"27%"],[{"vi":"Cơm","en":"Rice"},"25%"],[{"vi":"Mì","en":"Ramen"},"15%"]],"alt":{"vi":"Bảng tỉ lệ món ăn giả sử: Phở 38%, Bún 27%, Cơm 25%, Mì 15%.","en":"Sample lunch dish share table: Pho 38%, Noodles 27%, Rice 25%, Ramen 15%."}}),
        q("dp-check-tt2", "m7-data-problems", 3,
          {"vi":"Bảng ghi số ly trà trái cây bán trong ngày của hai quầy (giả sử). Một tờ quảng cáo vẽ biểu đồ cột có trục đứng bắt đầu từ 180 làm cột Quầy B cao gấp đôi cột Quầy A. Nhận xét nào đúng?","en":"The sample table shows daily fruit tea sales at two stands. An ad draws a bar chart with its vertical axis starting at 180, making Stand B's bar twice as tall as Stand A's. Which statement is true?"},
          {"vi":"Gây hiểu lầm vì trục cắt từ 180 phóng đại chênh lệch 10 ly","en":"Misleading because starting at 180 exaggerates the 10-cup gap"},
          [{"vi":"Quầy B thật sự bán được số ly gấp đôi Quầy A","en":"Stand B truly sold twice as many cups as Stand A","loi":{"vi":"Đọc số liệu thật trong bảng: 200 chỉ hơn 190 đúng 10 ly, không hề gấp đôi (gấp đôi 190 là 380).","en":"Check the real numbers: 200 is only 10 more than 190, nowhere near double (380)."}},
            {"vi":"Biểu đồ đã đổi ngược số liệu của Quầy A và Quầy B","en":"The chart swapped the sales numbers of Stand A and Stand B","loi":{"vi":"Quầy B (200) vẫn lớn hơn Quầy A (190), nhưng trục không bắt đầu từ 0 làm chênh lệch trông quá lớn.","en":"Stand B (200) is still higher than A (190), but not starting at 0 exaggerates the gap."}},
            {"vi":"Nếu vẽ trục đứng từ 0 thì cột Quầy A sẽ cao hơn Quầy B","en":"Starting the vertical axis at 0 would make Stand A taller","loi":{"vi":"Vẽ lại từ 0 giữ nguyên thứ tự 200 lớn hơn 190, chỉ làm hai cột trông gần cao bằng nhau.","en":"Starting at 0 keeps 200 above 190; it simply shows the two bars as nearly equal."}}],
          {"vi":"Chênh lệch thật chỉ là 200 − 190 = 10 ly (thử lại: 190 + 10 = 200). Cắt trục từ 180 làm cột 200 (cao 20 đơn vị) trông gấp đôi cột 190 (cao 10 đơn vị), gây hiểu lầm.","en":"The true difference is just 200 − 190 = 10 cups (check: 190 + 10 = 200). Starting the axis at 180 makes a 10-cup gap look double, misleading readers."},
          {"loai":"bang","cot":[{"vi":"Quầy hàng","en":"Stand"},{"vi":"Số ly bán","en":"Cups sold"}],"hang":[[{"vi":"Quầy A","en":"Stand A"},"190"],[{"vi":"Quầy B","en":"Stand B"},"200"]],"alt":{"vi":"Bảng doanh số trà trái cây giả sử: Quầy A bán 190 ly, Quầy B bán 200 ly.","en":"Sample fruit tea sales table: Stand A sold 190 cups, Stand B sold 200 cups."}}),
        q("dp-decide-tt1", "m7-data-problems", 0,
          {"vi":"Nhìn biểu đồ đoạn thẳng số hộp sữa chua bán ra tại căng tin trường từ Thứ Hai đến Thứ Sáu (giả sử). Dựa vào xu hướng dữ liệu, căng tin nên quyết định thế nào cho tuần tới?","en":"Look at the sample line chart of yogurt cups sold at the school canteen from Monday to Friday. Based on this trend, what should the canteen decide for next week?"},
          {"vi":"Tăng dần lượng nhập theo ngày vì nhu cầu tăng đều","en":"Gradually stock more each day since demand rises steadily"},
          [{"vi":"Giảm lượng nhập xuống dưới 40 hộp mỗi ngày để tránh thừa","en":"Cut stock below 40 cups per day to avoid leftovers","loi":{"vi":"Số hộp bán tăng liên tục từ 40 lên 80 hộp; giảm xuống dưới 40 hộp sẽ thiếu hàng nghiêm trọng.","en":"Sales rose steadily from 40 to 80 cups; cutting below 40 would cause a major shortage."}},
            {"vi":"Chỉ nhập sữa chua vào Thứ Hai rồi nghỉ bán các ngày sau","en":"Stock yogurt only on Monday and stop on later days","loi":{"vi":"Thứ Hai mới bán ít nhất (40 hộp), còn các ngày cuối tuần bán tới 70–80 hộp.","en":"Monday had the lowest sales (40 cups), while Thursday and Friday reached 70–80 cups."}},
            {"vi":"Nhập đúng 40 hộp cho cả Thứ Năm và Thứ Sáu như Thứ Hai","en":"Stock exactly 40 cups on Thursday and Friday like Monday","loi":{"vi":"Nhu cầu Thứ Năm (70) và Thứ Sáu (80) gần gấp đôi Thứ Hai nên nhập 40 hộp sẽ không đủ.","en":"Thursday (70) and Friday (80) demand is nearly double Monday's, so 40 cups is not enough."}}],
          {"vi":"Số sữa chua bán ra tăng đều 10 hộp mỗi ngày (40 → 50 → 60 → 70 → 80 hộp), nên căng tin cần tăng dần lượng nhập về cuối tuần.","en":"Yogurt sales grew steadily by 10 cups each day (40 → 50 → 60 → 70 → 80), so the canteen should stock more later in the week."},
          {"loai":"gap","donVi":{"vi":"hộp","en":"cups"},"vach":10,"diem":[{"so":40,"nhan":{"vi":"T2","en":"Mon"}},{"so":50,"nhan":{"vi":"T3","en":"Tue"}},{"so":60,"nhan":{"vi":"T4","en":"Wed"}},{"so":70,"nhan":{"vi":"T5","en":"Thu"}},{"so":80,"nhan":{"vi":"T6","en":"Fri"}}],"alt":{"vi":"Biểu đồ đoạn thẳng số hộp sữa chua giả sử, mỗi vạch 10 hộp: T2 là 40, T3 là 50, T4 là 60, T5 là 70, T6 là 80.","en":"Sample yogurt sales line chart, step 10 cups: Mon 40, Tue 50, Wed 60, Thu 70, Fri 80."}}),
        q("dp-decide-tt2", "m7-data-problems", 2,
          {"vi":"Khảo sát ngẫu nhiên 200 học sinh toàn trường về môn thể thao muốn mở thêm lớp năng khiếu cho kết quả như biểu đồ quạt tròn (giả sử). Nếu nhà trường mở lớp cho hai môn nhiều phiếu nhất, tổng số bạn chọn hai môn đó là bao nhiêu?","en":"A random survey of 200 students on new sports clubs gave the sample pie chart shown. If the school opens clubs for the top two sports, how many surveyed students chose those two?"},
          {"vi":"140 bạn","en":"140 students"},
          [{"vi":"70 bạn","en":"70 students","loi":{"vi":"70% mới là tổng tỉ lệ của hai môn nhiều nhất (45% + 25%). Cần nhân 70% với 200 bạn.","en":"70% is only the combined share (45% + 25%). Multiply 70% by the 200 surveyed students."}},
            {"vi":"90 bạn","en":"90 students","loi":{"vi":"90 bạn mới là số phiếu của riêng môn Bóng đá (45% · 200). Cần cộng thêm môn xếp thứ hai (Cầu lông).","en":"90 students is only Football (45% · 200). Add the second-highest sport (Badminton) too."}},
            {"vi":"40 bạn","en":"40 students","loi":{"vi":"Cách này lấy hiệu hai tỉ lệ (45% − 25% = 20% của 200 là 40) thay vì cộng tổng hai môn.","en":"This subtracted the two shares (20% of 200 = 40) instead of adding them together."}}],
          {"vi":"Hai môn nhiều phiếu nhất là Bóng đá (45%) và Cầu lông (25%), chiếm 45% + 25% = 70%. Tổng số bạn: 200 · 70 : 100 = 140 bạn (thử lại: 140 : 200 = 70%).","en":"Top two sports are Football (45%) and Badminton (25%), totalling 70%. Students: 200 · 70 ÷ 100 = 140 (check: 140 ÷ 200 = 70%)."},
          {"loai":"quat","phan":[{"so":45,"nhan":{"vi":"Bóng đá","en":"Football"}},{"so":25,"nhan":{"vi":"Cầu lông","en":"Badminton"}},{"so":20,"nhan":{"vi":"Bóng rổ","en":"Basketball"}},{"so":10,"nhan":{"vi":"Bơi","en":"Swimming"}}],"alt":{"vi":"Biểu đồ hình quạt tròn khảo sát thể thao giả sử: Bóng đá 45%, Cầu lông 25%, Bóng rổ 20%, Bơi 10%.","en":"Sample sports survey pie chart: Football 45%, Badminton 25%, Basketball 20%, Swimming 10%."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan7: KL.toan7UngDung1Drills };
})(typeof window === 'undefined' ? globalThis : window);

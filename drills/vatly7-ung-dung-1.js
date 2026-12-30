/* Bộ luyện Vật lý 7 trong đời thực, phần 1: 18 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài p7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khtn7-ung-dung.test.js.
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: dùng khoa học vào việc thật hằng ngày.', en: 'Two questions per skill: using science in everyday life.' };

  KL.vatly7UngDung1Drills = [
    {
      id: "vatly7-ud-chuyen-dong", title: {"vi":"Vật lý 7 · Đo đạc và chuyển động trong đời thực","en":"Physics 7 · Measuring and motion in real life"}, goal: GOAL,
      levels: [
        lv("p7-method-plan", "Lập kế hoạch thí nghiệm công bằng", "Planning a fair test"),
        lv("p7-method-data", "Đo và ghi số liệu", "Measuring and recording data"),
        lv("p7-force-friction", "Lực ma sát có lợi và có hại", "Helpful and harmful friction"),
        lv("p7-speed-calc", "Tính tốc độ và đổi đơn vị", "Calculating speed and converting units"),
        lv("p7-speed-graph", "Đọc đồ thị quãng đường – thời gian", "Reading distance–time graphs"),
        lv("p7-te-expr", "Viết quãng đường nhiều chặng bằng biểu thức", "Writing a multi-stage distance as an expression"),
        lv("p7-te-value", "Tính quãng đường từ biểu thức", "Working out distance from an expression"),
        lv("p7-road-safety", "Tốc độ và khoảng cách an toàn", "Speed and safe following distance")
      ],
      questions: [
        q("p7-method-plan-tt1", "p7-methods", 1,
          {"vi":"Muốn kiểm tra xem hạt đậu nảy mầm nhanh hơn trong đất ẩm hay đất khô, bạn Trâm lập kế hoạch như sơ đồ (giả sử). Bạn Trâm làm sai ở đâu?","en":"To test whether bean seeds sprout faster in damp or dry soil, Tram sets up the plan shown (sample). Where did Tram go wrong?"},
          {"vi":"Đổi cùng lúc độ ẩm và ánh sáng nên không công bằng","en":"Changed both moisture and light at once, making it unfair"},
          [{"vi":"Trâm làm đúng vì hai chậu phải khác nhau hoàn toàn","en":"Tram is right because the two pots must differ completely","loi":{"vi":"Thí nghiệm công bằng chỉ được đổi đúng yếu tố đang kiểm tra (độ ẩm), các yếu tố khác phải giữ nguyên.","en":"A fair test changes only the factor being tested (moisture) and keeps all other factors identical."}},
            {"vi":"Cần đổi thêm loại hạt ở chậu 2 sang hạt ngô","en":"Pot 2 should also switch from bean seeds to corn seeds","loi":{"vi":"Đổi thêm loại hạt sẽ làm tăng số yếu tố khác nhau, càng không biết kết quả do độ ẩm hay loại hạt.","en":"Changing the seed type adds yet another variable, making it harder to tell what caused the result."}},
            {"vi":"Không thể làm thí nghiệm về nảy mầm bằng hai chậu đất","en":"Sprouting cannot be tested using two soil pots","loi":{"vi":"Dùng hai chậu đất hoàn toàn thử được, miễn là đặt cả hai ở cùng chỗ có ánh sáng như nhau.","en":"Two soil pots work fine as long as both are placed in the exact same lighting."}}],
          {"vi":"Chậu 1 vừa ẩm vừa có nắng, chậu 2 vừa khô vừa tối. Vì đổi cùng lúc hai yếu tố (độ ẩm và ánh sáng), thí nghiệm mất công bằng nên không kết luận được riêng tác dụng của độ ẩm.","en":"Pot 1 is both damp and sunny while Pot 2 is dry and dark. Changing two variables at once makes the test unfair."},
          {"loai":"day","o":[{"vi":"Chậu 1: đất ẩm, ngoài nắng","en":"Pot 1: damp soil, sunny"},{"vi":"Chậu 2: đất khô, trong tủ tối","en":"Pot 2: dry soil, dark box"},{"vi":"So ngày nảy mầm","en":"Compare sprouting days"}],"alt":{"vi":"Sơ đồ ba bước của Trâm: Chậu 1 đất ẩm ngoài nắng, Chậu 2 đất khô trong tủ tối, rồi so ngày nảy mầm.","en":"Tram's three-step plan: Pot 1 damp soil in sun, Pot 2 dry soil in dark box, then compare sprouting days."}}),
        q("p7-method-plan-tt2", "p7-methods", 3,
          {"vi":"Nhóm con thả một viên bi thép trên máng gỗ nghiêng đúng 1 lần, bấm đồng hồ được 2,4 s (giả sử) rồi định ghi ngay kết quả vào báo cáo. Để số liệu tin cậy hơn, còn thiếu điều gì?","en":"Your group rolls a steel marble down a wooden ramp once, times 2.4 s (sample), and plans to report it immediately. What is missing to make the data more reliable?"},
          {"vi":"Đo lặp lại thêm vài lần rồi tính giá trị trung bình","en":"Repeat the measurement several times and take the average"},
          [{"vi":"Đổi sang viên bi nhựa nhẹ hơn cho lần đo sau","en":"Switch to a lighter plastic marble for the next trial","loi":{"vi":"Đổi loại bi sẽ làm thay đổi điều kiện thí nghiệm. Cần giữ nguyên viên bi thép và cách thả.","en":"Switching marbles changes the test conditions. Keep the same steel marble and release method."}},
            {"vi":"Làm tròn 2,4 s thành 2 s cho số liệu đẹp hơn","en":"Round 2.4 s down to 2 s for a cleaner number","loi":{"vi":"Làm tròn bớt chữ số chỉ làm mất độ chính xác, không giúp giảm sai lệch của một lần bấm tay.","en":"Rounding removes precision and does not reduce single-trial timing error."}},
            {"vi":"Đặt máng gỗ dốc hơn để thời gian ngắn lại","en":"Make the ramp steeper so the rolling time is shorter","loi":{"vi":"Thay đổi độ dốc sẽ đổi luôn đại lượng đang đo. Để tăng độ tin cậy, cần lặp lại đúng phép đo đó.","en":"Changing the slope alters the experiment itself. Repeat the exact same setup instead."}}],
          {"vi":"Đo một lần duy nhất dễ bị lệch do tay bấm giờ. Cần lặp lại phép đo trong cùng điều kiện (ví dụ 3 lần) rồi lấy giá trị trung bình để giảm ảnh hưởng sai lệch từng lần.","en":"A single trial is prone to hand-timing error. Repeating the measurement under the same conditions and averaging reduces random error."}),
        q("p7-method-data-tt1", "p7-methods", 0,
          {"vi":"Bạn Khôi đo chiều dài một nhánh cây bằng thước xăng-ti-mét như hình (giả sử), đầu nhánh đặt ở vạch 1,5 cm. Nhánh cây dài bao nhiêu xăng-ti-mét?","en":"Khoi measures a twig with a centimeter ruler as shown (sample), starting at the 1.5 cm mark. How long is the twig in centimeters?"},
          {"vi":"6,5 cm","en":"6.5 cm"},
          [{"vi":"8,0 cm","en":"8.0 cm","loi":{"vi":"8,0 cm là vạch ở đầu bên phải. Vì nhánh cây không đặt ở vạch 0 nên phải trừ đi vạch bắt đầu.","en":"8.0 cm is the right-end mark. Since the twig does not start at 0, subtract the starting mark."}},
            {"vi":"9,5 cm","en":"9.5 cm","loi":{"vi":"Cách này cộng 8,0 + 1,5 = 9,5 cm. Muốn tìm độ dài vật trên thước, lấy vạch cuối trừ vạch đầu.","en":"This added 8.0 + 1.5 = 9.5 cm. Subtract the start mark from the end mark to get the length."}},
            {"vi":"7,5 cm","en":"7.5 cm","loi":{"vi":"Kiểm tra lại phép trừ 8,0 − 1,5: thử cộng 7,5 + 1,5 = 9,0 cm, vượt quá vạch 8,0 cm.","en":"Recheck 8.0 − 1.5: adding 7.5 + 1.5 gives 9.0 cm, which goes past the 8.0 cm mark."}}],
          {"vi":"Chiều dài nhánh cây bằng hiệu hai vạch đầu và cuối: 8,0 − 1,5 = 6,5 cm (thử lại: 6,5 + 1,5 = 8,0 cm).","en":"The twig length is the difference between end and start marks: 8.0 − 1.5 = 6.5 cm (check: 6.5 + 1.5 = 8.0 cm)."},
          {"loai":"thuoc","dai":10,"tu":1.5,"den":8,"nhan":{"vi":"Nhánh cây","en":"Twig"},"alt":{"vi":"Thước 10 cm, nhánh cây nằm từ vạch 1,5 cm đến vạch 8,0 cm.","en":"A 10 cm ruler with a twig extending from the 1.5 cm mark to the 8.0 cm mark."}}),
        q("p7-method-data-tt2", "p7-methods", 2,
          {"vi":"Trong tiết thực hành, nhóm con đo thời gian nước chảy đầy một cốc 3 lần được bảng số liệu (giả sử). Giá trị trung bình thời gian đo là bao nhiêu giây?","en":"In lab class, your group times how long it takes water to fill a cup 3 times, as shown in the sample table. What is the average time in seconds?"},
          {"vi":"12,6 s","en":"12.6 s"},
          [{"vi":"37,8 s","en":"37.8 s","loi":{"vi":"37,8 s là tổng cả ba lần đo. Để tìm giá trị trung bình, cần chia tổng đó cho 3.","en":"37.8 s is the sum of all three trials. Divide that sum by 3 to get the average."}},
            {"vi":"12,8 s","en":"12.8 s","loi":{"vi":"12,8 s chỉ là kết quả của lần đo lớn nhất. Cần cộng đủ cả ba lần đo rồi chia cho 3.","en":"12.8 s is just the largest single reading. Add all three trials and divide by 3."}},
            {"vi":"12,5 s","en":"12.5 s","loi":{"vi":"Kiểm tra lại phép cộng: 12,5 · 3 = 37,5 s, còn tổng ba số trong bảng là 37,8 s.","en":"Recheck the sum: 12.5 · 3 = 37.5 s, whereas the three table values sum to 37.8 s."}}],
          {"vi":"Tổng ba lần đo là 12,4 + 12,8 + 12,6 = 37,8 s. Giá trị trung bình là 37,8 : 3 = 12,6 s (thử lại: 12,6 · 3 = 37,8 s).","en":"The sum of the three trials is 12.4 + 12.8 + 12.6 = 37.8 s. The average is 37.8 ÷ 3 = 12.6 s (check: 12.6 · 3 = 37.8 s)."},
          {"loai":"bang","cot":[{"vi":"Lần đo","en":"Trial"},{"vi":"Thời gian","en":"Time"}],"hang":[[{"vi":"Lần 1","en":"Trial 1"},{"vi":"12,4 s","en":"12.4 s"}],[{"vi":"Lần 2","en":"Trial 2"},{"vi":"12,8 s","en":"12.8 s"}],[{"vi":"Lần 3","en":"Trial 3"},{"vi":"12,6 s","en":"12.6 s"}]],"alt":{"vi":"Bảng thời gian 3 lần đo (giả sử): Lần 1 là 12,4 s, Lần 2 là 12,8 s, Lần 3 là 12,6 s.","en":"Sample table of 3 timing trials: Trial 1 is 12.4 s, Trial 2 is 12.8 s, Trial 3 is 12.6 s."}}),
        q("p7-force-friction-tt1", "p7-friction", 2,
          {"vi":"Bảng ghi lực kéo ngang để cùng một chậu cây trượt đều trên ba mặt sân (giả sử). Muốn kéo chậu cây nhẹ sức nhất, chọn mặt sân nào và vì sao?","en":"The sample table lists the horizontal pull needed to slide the same potted plant steadily on three surfaces. Which surface takes the least effort and why?"},
          {"vi":"Sân gạch, vì mặt nhẵn hơn nên ma sát trượt nhỏ nhất","en":"Tiled yard, because the smoother surface gives the least sliding friction"},
          [{"vi":"Thảm cỏ, vì cỏ mềm nên chậu cây nhẹ đi","en":"Grass lawn, because soft grass makes the pot weigh less","loi":{"vi":"Chậu cây không hề nhẹ đi, và số đo 22 N cho thấy thảm cỏ cản trượt mạnh nhất.","en":"The pot's weight does not change, and 22 N shows the grass resists sliding the most."}},
            {"vi":"Đường nhựa, vì lực kéo nằm ở mức giữa nên đều tay nhất","en":"Asphalt path, because the middle force feels steadiest","loi":{"vi":"14 N vẫn lớn hơn 8 N. Muốn kéo nhẹ sức nhất, hãy chọn mặt sân có lực kéo nhỏ nhất trong bảng.","en":"14 N is still greater than 8 N. Pick the surface with the smallest pull in the table."}},
            {"vi":"Cả ba như nhau vì cùng kéo một chậu cây","en":"All three are equal because the same pot is pulled","loi":{"vi":"Cùng lực ép nhưng lực ma sát còn phụ thuộc độ nhám của mặt tiếp xúc, nên số đo ở ba mặt rất khác nhau.","en":"Even with the same weight, friction depends on surface roughness, so the three forces differ."}}],
          {"vi":"Lực kéo đều cân bằng với lực ma sát trượt. Sân gạch nhẵn nhất có lực kéo nhỏ nhất (8 N), nên kéo chậu cây trên sân gạch nhẹ sức nhất.","en":"The steady pulling force equals sliding friction. The smooth tiled yard needs the smallest pull (8 N), so it takes the least effort."},
          {"loai":"bang","cot":[{"vi":"Mặt sân","en":"Surface"},{"vi":"Lực kéo","en":"Pull"}],"hang":[[{"vi":"Sân gạch","en":"Tiled yard"},"8 N"],[{"vi":"Đường nhựa","en":"Asphalt"},"14 N"],[{"vi":"Thảm cỏ","en":"Grass lawn"},"22 N"]],"alt":{"vi":"Bảng lực kéo chậu cây trên ba mặt sân (giả sử): Sân gạch 8 N, Đường nhựa 14 N, Thảm cỏ 22 N.","en":"Sample pull force table: Tiled yard 8 N, Asphalt 14 N, Grass lawn 22 N."}}),
        q("p7-force-friction-tt2", "p7-friction", 0,
          {"vi":"Thấy lối gạch ngoài sân trơn sau cơn mưa, bạn Quân bảo muốn bước đi nhanh hơn thì cứ làm mặt sân thật trơn để giảm ma sát cản chân. Bạn Quân sai ở đâu?","en":"Seeing a wet tiled path after rain, Quan says making the path even slicker would let people walk faster with less friction against their shoes. Where is Quan wrong?"},
          {"vi":"Ma sát nghỉ giúp đế giày bám mặt sân để đẩy người tiến lên","en":"Static friction lets shoe soles grip the path to push you forward"},
          [{"vi":"Quân nói đúng vì mọi lực ma sát đều cản trở bước đi","en":"Quan is right because all friction opposes walking forward","loi":{"vi":"Khi bước đi, chân đạp đất ra sau nên ma sát nghỉ lại hướng về phía trước giúp ta tiến lên.","en":"When walking, your foot pushes backward, so static friction pushes forward to move you ahead."}},
            {"vi":"Sân ướt làm tăng ma sát nên Quân không cần làm trơn thêm","en":"Wet tiles already increase friction, so Quan needs no extra slickness","loi":{"vi":"Nước đóng vai trò chất bôi trơn làm giảm ma sát giữa đế giày và gạch, không phải tăng ma sát.","en":"Water acts as a lubricant that lowers friction between shoes and tiles, not raises it."}},
            {"vi":"Bước đi chỉ cần trọng lực, không liên quan gì tới ma sát","en":"Walking relies only on gravity and does not involve friction","loi":{"vi":"Nếu không có ma sát nghỉ bám mặt sân, chân sẽ trượt lùi ra sau và người rất dễ té ngã.","en":"Without static friction gripping the ground, your foot slips backward and you easily fall."}}],
          {"vi":"Khi bước đi, chân đạp mặt sân về phía sau; lực ma sát nghỉ giữ đế giày không trượt và đẩy cơ thể về phía trước. Đường quá trơn làm giảm ma sát có lợi này và dễ gây té ngã.","en":"As your foot pushes backward, static friction stops the sole from slipping and pushes you forward. Too little friction causes slipping and falls."}),
        q("p7-speed-calc-tt1", "p7-speed", 3,
          {"vi":"Buổi sáng, bạn Chi đạp xe đều từ nhà đến nhà sách cách 5 km trong khoảng thời gian như hai đồng hồ (giả sử). Tốc độ trung bình của Chi là bao nhiêu km/h?","en":"In the morning, Chi cycles steadily 5 km from home to a bookstore over the time shown on the two clocks (sample). What is Chi's average speed in km/h?"},
          {"vi":"15 km/h","en":"15 km/h"},
          [{"vi":"0,25 km/h","en":"0.25 km/h","loi":{"vi":"0,25 là lấy 5 : 20 khi chưa đổi 20 phút ra giờ. Hãy chia 20 phút cho 60 để đổi ra giờ trước.","en":"0.25 comes from 5 ÷ 20 without converting 20 minutes to hours. Divide 20 by 60 first."}},
            {"vi":"100 km/h","en":"100 km/h","loi":{"vi":"100 là kết quả nhân 5 · 20. Tốc độ bằng quãng đường chia cho thời gian tính bằng giờ.","en":"100 comes from multiplying 5 · 20. Speed equals distance divided by time in hours."}},
            {"vi":"10 km/h","en":"10 km/h","loi":{"vi":"Cách này tính như thời gian là 0,5 giờ (5 : 0,5 = 10). Từ 7 giờ 10 đến 7 giờ 30 chỉ có 20 phút.","en":"This treated the trip as 0.5 hour (5 ÷ 0.5 = 10). From 7:10 to 7:30 is only 20 minutes."}}],
          {"vi":"Thời gian đi là 7 giờ 30 − 7 giờ 10 = 20 phút = 1/3 giờ. Tốc độ trung bình là v = 5 : (1/3) = 15 km/h (thử lại: 15 · 1/3 = 5 km).","en":"Travel time is 7:30 − 7:10 = 20 min = 1/3 h. Average speed is v = 5 ÷ (1/3) = 15 km/h (check: 15 · 1/3 = 5 km)."},
          {"loai":"dong-ho","mat":[{"gio":7,"phut":10,"nhan":{"vi":"Xuất phát (sáng)","en":"Start (AM)"}},{"gio":7,"phut":30,"nhan":{"vi":"Đến nơi (sáng)","en":"Arrive (AM)"}}],"alt":{"vi":"Hai đồng hồ buổi sáng: Xuất phát lúc 7 giờ 10 phút, Đến nơi lúc 7 giờ 30 phút.","en":"Two morning clocks: Start at 7:10 AM, Arrive at 7:30 AM."}}),
        q("p7-speed-calc-tt2", "p7-speed", 1,
          {"vi":"Một vận động viên mang bình nước nặng 500 g, chạy đều hết đường chạy công viên dài 900 m trong 3 phút (giả sử). Tốc độ chạy của vận động viên là bao nhiêu m/s?","en":"A runner carrying a 500 g water bottle jogs steadily along a 900 m park track in 3 minutes (sample). What is the runner's speed in m/s?"},
          {"vi":"5 m/s","en":"5 m/s"},
          [{"vi":"300 m/s","en":"300 m/s","loi":{"vi":"300 m/phút là lấy 900 : 3 khi chưa đổi 3 phút sang giây. Hãy đổi 3 phút = 180 giây trước khi chia.","en":"300 m/min comes from 900 ÷ 3 without converting minutes to seconds. Convert 3 min to 180 s first."}},
            {"vi":"18 m/s","en":"18 m/s","loi":{"vi":"18 là số sau khi nhân thêm 3,6 để đổi sang km/h. Đề bài hỏi trực tiếp tốc độ theo đơn vị m/s.","en":"18 is the value in km/h after multiplying by 3.6. The question asks directly for m/s."}},
            {"vi":"15 m/s","en":"15 m/s","loi":{"vi":"15 là lấy 900 : 60 như chạy trong 1 phút. Thời gian chạy ở đây là 3 phút (180 giây).","en":"15 comes from 900 ÷ 60 as if the run took 1 minute. The actual time is 3 minutes (180 s)."}}],
          {"vi":"Đổi 3 phút = 3 · 60 = 180 s. Tốc độ chạy là v = 900 : 180 = 5 m/s (thử lại: 5 · 180 = 900 m; khối lượng bình nước 500 g là dữ kiện thừa).","en":"Convert 3 min = 3 · 60 = 180 s. Speed is v = 900 ÷ 180 = 5 m/s (check: 5 · 180 = 900 m; the 500 g bottle mass is extra)."}),
        q("p7-speed-graph-tt1", "p7-speed", 1,
          {"vi":"Đồ thị quãng đường − thời gian cho biết chuyến đạp xe dạo công viên của bạn Hải (giả sử). Bạn Hải dừng nghỉ ở khoảng giờ nào và nghỉ bao lâu?","en":"The distance-time graph shows Hai's bike ride in the park (sample). During which interval did Hai rest, and for how long?"},
          {"vi":"Từ 2h đến 3h, nghỉ 1 giờ","en":"From 2h to 3h, resting for 1 hour"},
          [{"vi":"Từ 0h đến 1h, nghỉ 1 giờ","en":"From 0h to 1h, resting for 1 hour","loi":{"vi":"Từ 0h đến 1h đồ thị đi lên từ 0 km tới 6 km nên Hải đang đạp xe. Đoạn nghỉ phải là đoạn nằm ngang.","en":"From 0h to 1h the graph rises from 0 km to 6 km, so Hai is riding. Resting shows as a flat line."}},
            {"vi":"Từ 2h đến 4h, nghỉ 2 giờ","en":"From 2h to 4h, resting for 2 hours","loi":{"vi":"Từ 3h đến 4h đồ thị lại đi lên từ 12 km tới 18 km, nghĩa là Hải đã đạp xe tiếp từ lúc 3h.","en":"From 3h to 4h the graph rises again from 12 km to 18 km, meaning Hai resumed riding at 3h."}},
            {"vi":"Không nghỉ lúc nào vì quãng đường vẫn giữ ở 12 km","en":"Never rested because the distance stayed at 12 km","loi":{"vi":"Thời gian tăng từ 2h lên 3h mà quãng đường vẫn giữ nguyên 12 km chính là dấu hiệu xe đang đứng yên.","en":"Time increasing from 2h to 3h while distance stays at 12 km is exactly what stopping looks like."}}],
          {"vi":"Trên đồ thị quãng đường − thời gian, đoạn nằm ngang từ 2h đến 3h có quãng đường không đổi (vẫn 12 km), chứng tỏ Hải dừng nghỉ 3 − 2 = 1 giờ.","en":"On a distance-time graph, the flat segment from 2h to 3h keeps distance constant at 12 km, showing Hai rested for 3 − 2 = 1 hour."},
          {"loai":"gap","donVi":{"vi":"km","en":"km"},"vach":2,"diem":[{"so":0,"nhan":{"vi":"0h","en":"0h"}},{"so":6,"nhan":{"vi":"1h","en":"1h"}},{"so":12,"nhan":{"vi":"2h","en":"2h"}},{"so":12,"nhan":{"vi":"3h","en":"3h"}},{"so":18,"nhan":{"vi":"4h","en":"4h"}}],"alt":{"vi":"Đồ thị quãng đường theo giờ của Hải (giả sử): 0h ở 0 km, 1h ở 6 km, 2h ở 12 km, 3h ở 12 km, 4h ở 18 km.","en":"Sample distance-time graph for Hai: 0h at 0 km, 1h at 6 km, 2h at 12 km, 3h at 12 km, 4h at 18 km."}}),
        q("p7-speed-graph-tt2", "p7-speed", 3,
          {"vi":"Đồ thị quãng đường − thời gian cho thấy buổi đi bộ thể dục của bạn Tùng (giả sử). Trong đoạn 5 phút nhanh nhất, tốc độ của Tùng là bao nhiêu mét mỗi phút?","en":"The distance-time graph shows Tung's fitness walk (sample). During the fastest 5-minute segment, what is Tung's speed in meters per minute?"},
          {"vi":"80 m/phút","en":"80 m/min"},
          [{"vi":"60 m/phút","en":"60 m/min","loi":{"vi":"60 m/phút là tốc độ đoạn 0–5 phút (300 : 5). Hãy so độ dốc với đoạn 5–10 phút để tìm đoạn nhanh nhất.","en":"60 m/min is the 0–5 min segment (300 ÷ 5). Compare its slope with 5–10 min to find the steepest part."}},
            {"vi":"40 m/phút","en":"40 m/min","loi":{"vi":"40 m/phút là tốc độ đoạn 10–15 phút (200 : 5), đoạn thoải nhất chứ không phải đoạn nhanh nhất.","en":"40 m/min is the 10–15 min segment (200 ÷ 5), the slowest part rather than the fastest."}},
            {"vi":"140 m/phút","en":"140 m/min","loi":{"vi":"140 là lấy 700 : 5 mà quên trừ đi 300 m đã đi trước mốc 5 phút.","en":"140 comes from 700 ÷ 5 without subtracting the 300 m already walked by minute 5."}}],
          {"vi":"Ba đoạn 5 phút đi được lần lượt 300 m, 400 m (700 − 300) và 200 m (900 − 700). Đoạn 5–10 phút dốc nhất nên nhanh nhất, tốc độ là 400 : 5 = 80 m/phút (thử lại: 80 · 5 = 400 m).","en":"The three 5-min segments cover 300 m, 400 m (700 − 300), and 200 m (900 − 700). Segment 5–10 min is steepest with speed 400 ÷ 5 = 80 m/min (check: 80 · 5 = 400 m)."},
          {"loai":"gap","donVi":{"vi":"m","en":"m"},"vach":100,"diem":[{"so":0,"nhan":{"vi":"0 phút","en":"0 min"}},{"so":300,"nhan":{"vi":"5 phút","en":"5 min"}},{"so":700,"nhan":{"vi":"10 phút","en":"10 min"}},{"so":900,"nhan":{"vi":"15 phút","en":"15 min"}}],"alt":{"vi":"Đồ thị quãng đường theo phút của Tùng (giả sử): 0 phút ở 0 m, 5 phút ở 300 m, 10 phút ở 700 m, 15 phút ở 900 m.","en":"Sample distance-time graph for Tung: 0 m at 0 min, 300 m at 5 min, 700 m at 10 min, 900 m at 15 min."}}),
        q("p7-te-expr-tt1", "p7-trip-expression", 0,
          {"vi":"Chuyến đi tới công viên gồm hai chặng như bảng (giả sử): chặng đầu đạp xe v km/h trong 36 phút, chặng sau đi bộ 4 km/h trong 15 phút. Biểu thức tổng quãng đường (km) là gì?","en":"A trip to the park has two legs as in the table (sample): cycling at v km/h for 36 minutes, then walking at 4 km/h for 15 minutes. What is the total distance expression in km?"},
          {"vi":"0,6v + 1","en":"0.6v + 1"},
          [{"vi":"36v + 60","en":"36v + 60","loi":{"vi":"Cách này giữ nguyên số phút nhân với km/h. Hãy đổi 36 phút và 15 phút ra giờ (chia 60) trước.","en":"This multiplied minutes directly by km/h. Convert 36 min and 15 min to hours (divide by 60) first."}},
            {"vi":"0,6v + 60","en":"0.6v + 60","loi":{"vi":"Chặng 1 đã đổi sang giờ nhưng chặng 2 lại lấy 4 · 15 = 60. Đổi 15 phút = 0,25 giờ trước khi nhân 4.","en":"Leg 1 was converted to hours, but leg 2 used 4 · 15 = 60. Convert 15 min = 0.25 h first."}},
            {"vi":"1,6v","en":"1.6v","loi":{"vi":"Cách này gộp nhầm số 1 vào hệ số của v. Hạng tử chứa v và số tự do không đồng dạng nên không gộp được.","en":"This merged the constant 1 into the coefficient of v. Unlike terms cannot be combined."}}],
          {"vi":"Đổi 36 phút = 36 : 60 = 0,6 h và 15 phút = 15 : 60 = 0,25 h. Chặng đạp xe dài 0,6v (km), chặng đi bộ dài 4 · 0,25 = 1 km. Tổng quãng đường là 0,6v + 1 (km).","en":"Convert 36 min = 0.6 h and 15 min = 0.25 h. Cycling covers 0.6v km and walking covers 4 · 0.25 = 1 km. Total distance is 0.6v + 1 km."},
          {"loai":"bang","cot":[{"vi":"Chặng","en":"Leg"},{"vi":"Tốc độ","en":"Speed"},{"vi":"Thời gian","en":"Time"}],"hang":[[{"vi":"Đạp xe","en":"Cycling"},"v km/h",{"vi":"36 phút","en":"36 min"}],[{"vi":"Đi bộ","en":"Walking"},"4 km/h",{"vi":"15 phút","en":"15 min"}]],"alt":{"vi":"Bảng hai chặng (giả sử): đạp xe v km/h trong 36 phút; đi bộ 4 km/h trong 15 phút.","en":"Sample table of two legs: cycling at v km/h for 36 min; walking at 4 km/h for 15 min."}}),
        q("p7-te-expr-tt2", "p7-trip-expression", 2,
          {"vi":"Bạn Phúc đạp xe với tốc độ v km/h trong 0,4 giờ rồi đi xe buýt tốc độ w km/h trong 0,5 giờ (giả sử). Phúc thu gọn tổng quãng đường thành 0,9(v + w) km. Bạn Phúc làm sai ở đâu?","en":"Phuc cycles at v km/h for 0.4 h and then rides a bus at w km/h for 0.5 h (sample). Phuc simplifies the total distance to 0.9(v + w) km. Where did Phuc go wrong?"},
          {"vi":"0,4v và 0,5w khác biến nên không cộng gộp hai hệ số được","en":"0.4v and 0.5w have different variables and cannot be combined"},
          [{"vi":"Phúc làm đúng vì tổng thời gian hai chặng là 0,4 + 0,5 = 0,9 giờ","en":"Phuc is right because total time is 0.4 + 0.5 = 0.9 h","loi":{"vi":"Mỗi tốc độ chỉ đi trong thời gian của riêng nó, không phải cả v lẫn w đều đi suốt 0,9 giờ.","en":"Each speed applies only to its own leg, not to the full 0.9 h combined."}},
            {"vi":"Phúc cộng sai, đúng ra phải thu gọn thành 0,2(v + w)","en":"Phuc added wrong; it should simplify to 0.2(v + w)","loi":{"vi":"0,4 · 0,5 = 0,2 là nhân hai thời gian. Hai hạng tử 0,4v và 0,5w không đồng dạng nên giữ nguyên.","en":"0.4 · 0.5 = 0.2 multiplies the times. Unlike terms 0.4v and 0.5w must stay separate."}},
            {"vi":"Phải đổi 0,4 giờ và 0,5 giờ ra phút mới viết được biểu thức","en":"Must convert 0.4 h and 0.5 h to minutes to write the expression","loi":{"vi":"Tốc độ đã tính bằng km/h nên thời gian giữ nguyên đơn vị giờ là đúng, không đổi ra phút.","en":"Since speeds are in km/h, keeping time in hours is already consistent."}}],
          {"vi":"Tổng quãng đường đúng là 0,4v + 0,5w (km). Vì v và w là hai biến khác nhau (hạng tử không đồng dạng), không thể cộng gộp 0,4 + 0,5 thành 0,9(v + w).","en":"The correct expression is 0.4v + 0.5w km. Because v and w are different variables (unlike terms), their coefficients cannot be added into 0.9(v + w)."}),
        q("p7-te-value-tt1", "p7-trip-expression", 2,
          {"vi":"Chuyến về quê có hai chặng như bảng (giả sử), biết tốc độ xe đạp v = 12 km/h và tốc độ xe buýt w = 35 km/h. Tổng quãng đường cả chuyến là bao nhiêu ki-lô-mét?","en":"A trip has two legs as in the table (sample), with cycling speed v = 12 km/h and bus speed w = 35 km/h. What is the total distance in kilometers?"},
          {"vi":"23 km","en":"23 km"},
          [{"vi":"1 380 km","en":"1 380 km","loi":{"vi":"Cách này lấy 12 · 45 + 35 · 24 mà quên đổi phút ra giờ. Hãy chia số phút cho 60 trước khi nhân.","en":"This computed 12 · 45 + 35 · 24 without converting minutes to hours. Divide minutes by 60 first."}},
            {"vi":"17,4 km","en":"17.4 km","loi":{"vi":"Cách này đổi nhầm 24 phút thành 0,24 giờ (9 + 8,4). Một giờ có 60 phút nên 24 phút bằng 0,4 giờ.","en":"This misread 24 min as 0.24 h (9 + 8.4). Since 1 hour has 60 minutes, 24 min equals 0.4 h."}},
            {"vi":"14 km","en":"14 km","loi":{"vi":"14 km mới là độ dài chặng xe buýt (0,4 · 35). Cần cộng thêm độ dài chặng đạp xe ban đầu.","en":"14 km is only the bus leg (0.4 · 35). Remember to add the cycling leg."}}],
          {"vi":"Đổi 45 phút = 0,75 h và 24 phút = 0,4 h. Biểu thức là 0,75v + 0,4w. Thay số: 0,75 · 12 + 0,4 · 35 = 9 + 14 = 23 km (thử lại: 23 − 14 = 9 km).","en":"Convert 45 min = 0.75 h and 24 min = 0.4 h. Substituting into 0.75v + 0.4w gives 0.75 · 12 + 0.4 · 35 = 9 + 14 = 23 km (check: 23 − 14 = 9 km)."},
          {"loai":"bang","cot":[{"vi":"Chặng","en":"Leg"},{"vi":"Tốc độ","en":"Speed"},{"vi":"Thời gian","en":"Time"}],"hang":[[{"vi":"Xe đạp","en":"Bicycle"},"v km/h",{"vi":"45 phút","en":"45 min"}],[{"vi":"Xe buýt","en":"Bus"},"w km/h",{"vi":"24 phút","en":"24 min"}]],"alt":{"vi":"Bảng hai chặng (giả sử): xe đạp v km/h trong 45 phút; xe buýt w km/h trong 24 phút.","en":"Sample table of two legs: bicycle at v km/h for 45 min; bus at w km/h for 24 min."}}),
        q("p7-te-value-tt2", "p7-trip-expression", 0,
          {"vi":"Chiếc xe đạp nặng 11 kg có biểu thức quãng đường đi học s = 0,8v + 1,5 (km), với v là tốc độ đạp xe (km/h). Khi v = 15 (giả sử), tổng quãng đường s bằng bao nhiêu?","en":"An 11 kg bicycle follows the school-trip distance expression s = 0.8v + 1.5 (km), where v is cycling speed (km/h). When v = 15 (sample), what is total distance s?"},
          {"vi":"13,5 km","en":"13.5 km"},
          [{"vi":"12 km","en":"12 km","loi":{"vi":"12 km mới là tích 0,8 · 15. Hãy nhớ cộng thêm 1,5 km của chặng còn lại trong biểu thức.","en":"12 km is only the product 0.8 · 15. Remember to add the remaining 1.5 km."}},
            {"vi":"34,5 km","en":"34.5 km","loi":{"vi":"Cách này cộng 0,8 + 1,5 = 2,3 trước rồi nhân 15. Cần thực hiện phép nhân 0,8 · 15 trước rồi mới cộng 1,5.","en":"This added 0.8 + 1.5 before multiplying by 15. Multiply 0.8 · 15 first, then add 1.5."}},
            {"vi":"24,5 km","en":"24.5 km","loi":{"vi":"Cách này cộng thêm cả khối lượng xe 11 kg vào quãng đường. Khối lượng xe không dùng trong biểu thức s.","en":"This added the bicycle's 11 kg mass to the distance. The bike's mass is not used in s."}}],
          {"vi":"Thay v = 15 vào biểu thức: s = 0,8 · 15 + 1,5 = 12 + 1,5 = 13,5 km (thử lại: (13,5 − 1,5) : 0,8 = 15; khối lượng 11 kg là dữ kiện thừa).","en":"Substitute v = 15: s = 0.8 · 15 + 1.5 = 12 + 1.5 = 13.5 km (check: (13.5 − 1.5) ÷ 0.8 = 15; the 11 kg mass is extra)."}),
        q("p7-road-safety-tt1", "p7-braking", 3,
          {"vi":"Bảng ghi số liệu một ô tô chạy trên đường khô (giả sử). Từ lúc người lái nhìn thấy vật cản đến khi xe dừng hẳn, tổng quãng đường dừng xe là bao nhiêu mét?","en":"The sample table gives data for a car on a dry road. From the moment the driver spots an obstacle until the car stops completely, what is the total stopping distance in meters?"},
          {"vi":"31 m","en":"31 m"},
          [{"vi":"16 m","en":"16 m","loi":{"vi":"16 m chỉ là quãng đường phanh. Cần cộng thêm quãng đường phản ứng khi xe vẫn chạy đều trước lúc đạp phanh.","en":"16 m is only the braking distance. Add the reaction distance traveled before braking begins."}},
            {"vi":"15 m","en":"15 m","loi":{"vi":"15 m mới là quãng đường phản ứng (15 · 1). Cần cộng thêm quãng đường phanh trong bảng.","en":"15 m is only the reaction distance (15 · 1). Add the braking distance from the table."}},
            {"vi":"32 m","en":"32 m","loi":{"vi":"32 m là cộng 16 + 16. Quãng đường phản ứng tính theo tốc độ 15 m/s trong 1 s là 15 m, không phải 16 m.","en":"32 m comes from 16 + 16. At 15 m/s for 1 s, the reaction distance is 15 m, not 16 m."}}],
          {"vi":"Quãng đường phản ứng là 15 · 1 = 15 m. Tổng quãng đường dừng xe bằng quãng đường phản ứng cộng quãng đường phanh: 15 + 16 = 31 m (thử lại: 31 − 16 = 15 m).","en":"Reaction distance is 15 · 1 = 15 m. Total stopping distance is reaction plus braking distance: 15 + 16 = 31 m (check: 31 − 16 = 15 m)."},
          {"loai":"bang","cot":[{"vi":"Thông số","en":"Metric"},{"vi":"Giá trị","en":"Value"}],"hang":[[{"vi":"Tốc độ xe","en":"Car speed"},"15 m/s"],[{"vi":"Phản ứng","en":"Reaction"},"1 s"],[{"vi":"Đoạn phanh","en":"Braking"},"16 m"]],"alt":{"vi":"Bảng thông số xe (giả sử): Tốc độ xe 15 m/s, Phản ứng 1 s, Đoạn phanh 16 m.","en":"Sample car data table: Car speed 15 m/s, Reaction 1 s, Braking 16 m."}}),
        q("p7-road-safety-tt2", "p7-braking", 1,
          {"vi":"Một xe buýt dài 10 m chạy 40 km/h trên đường khô thì quãng đường phanh khoảng 8 m (giả sử). Theo mô hình lực hãm không đổi, nếu xe chạy 80 km/h trên cùng đường đó thì quãng đường phanh khoảng bao nhiêu?","en":"A 10 m bus at 40 km/h on a dry road needs about 8 m to brake (sample). Under constant braking force, about how long is its braking distance at 80 km/h on the same road?"},
          {"vi":"Khoảng 32 m","en":"About 32 m"},
          [{"vi":"Khoảng 16 m","en":"About 16 m","loi":{"vi":"16 m là lấy 8 · 2. Khi tốc độ gấp đôi, cả thời gian phanh lẫn tốc độ trung bình đều gấp đôi nên đoạn phanh gấp 4 lần.","en":"16 m comes from 8 · 2. Doubling speed doubles both braking time and average speed, quadrupling braking distance."}},
            {"vi":"Khoảng 8 m","en":"About 8 m","loi":{"vi":"Cùng lực hãm nhưng chạy nhanh hơn cần quãng đường phanh dài hơn nhiều chứ không giữ nguyên 8 m.","en":"With the same braking force, higher speed requires a much longer braking distance, not 8 m."}},
            {"vi":"Khoảng 42 m","en":"About 42 m","loi":{"vi":"Cách này cộng thêm chiều dài 10 m của thân xe vào quãng đường phanh. Chiều dài xe là dữ kiện thừa.","en":"This added the bus's 10 m body length to the braking distance. Bus length is extra data."}}],
          {"vi":"Tốc độ tăng gấp đôi (80 : 40 = 2) thì theo mô hình lực hãm không đổi, quãng đường phanh tăng gấp 2 · 2 = 4 lần: 8 · 4 = 32 m (thử lại: 32 : 4 = 8 m; chiều dài 10 m là dữ kiện thừa).","en":"Doubling speed (80 ÷ 40 = 2) quadruples braking distance under constant braking force: 8 · 4 = 32 m (check: 32 ÷ 4 = 8 m; the 10 m bus length is extra)."})
      ]
    },
    {
      id: "vatly7-ud-am-anh-sang", title: {"vi":"Vật lý 7 · Âm thanh, ánh sáng và bóng trong đời thực","en":"Physics 7 · Sound, light and shadows in real life"}, goal: GOAL,
      levels: [
        lv("p7-sound-travel", "Sự truyền âm", "How sound travels"),
        lv("p7-sound-pitch", "Độ cao và độ to của âm", "Pitch and loudness"),
        lv("p7-tp-scale", "Đổi BPM ra phách mỗi giây, thang s và thang ms", "BPM to beats per second, the s and ms scales"),
        lv("p7-tp-independent", "Nhịp BPM và tần số Hz độc lập nhau", "Tempo (BPM) and frequency (Hz) are independent"),
        lv("p7-echo", "Tiếng vang", "Echoes"),
        lv("p7-noise", "Chống ô nhiễm tiếng ồn", "Reducing noise"),
        lv("p7-nm-threshold", "So mức ồn với mốc so sánh 70 dB", "Comparing noise with a 70 dB comparison mark"),
        lv("p7-nm-graph", "Đọc biểu đồ tiếng ồn theo giờ", "Reading a noise-by-hour line graph"),
        lv("p7-light-beam", "Tia sáng và chùm sáng", "Light rays and beams"),
        lv("p7-shadow", "Vùng tối và vùng nửa tối", "Umbra and penumbra")
      ],
      questions: [
        q("p7-sound-travel-tt1", "p7-sound", 1,
          {"vi":"Biểu đồ cột ghi thời gian từ lúc thấy tia chớp tới lúc nghe tiếng sấm ở ba cơn dông (giả sử). Biết ánh sáng tới gần như tức thì và tốc độ âm trong không khí khoảng 340 m/s, cơn dông B cách chỗ đứng khoảng bao nhiêu mét?","en":"The bar chart shows the delay between seeing lightning and hearing thunder in three storms (sample). With light arriving nearly instantly and sound traveling at about 340 m/s in air, about how far away is Storm B?"},
          {"vi":"1 360 m","en":"1 360 m"},
          [{"vi":"680 m","en":"680 m","loi":{"vi":"680 m là khoảng cách của cơn dông A (340 · 2). Hãy đọc đúng cột của cơn dông B là 4 giây.","en":"680 m is for Storm A (340 · 2). Read Storm B's bar carefully: it is 4 seconds."}},
            {"vi":"2 380 m","en":"2 380 m","loi":{"vi":"2 380 m là khoảng cách của cơn dông C (340 · 7). Đề bài hỏi khoảng cách tới cơn dông B.","en":"2 380 m is for Storm C (340 · 7). The question asks for the distance to Storm B."}},
            {"vi":"85 m","en":"85 m","loi":{"vi":"85 là kết quả chia 340 : 4. Muốn tìm quãng đường âm truyền được, lấy tốc độ nhân với thời gian.","en":"85 comes from 340 ÷ 4. Multiply sound speed by travel time to find distance."}}],
          {"vi":"Theo biểu đồ, cơn dông B có độ trễ 4 s. Quãng đường âm đi trong 4 s là 340 · 4 = 1 360 m (thử lại: 1 360 : 4 = 340 m/s).","en":"From the chart, Storm B has a 4 s delay. The distance sound travels in 4 s is 340 · 4 = 1 360 m (check: 1 360 ÷ 4 = 340 m/s)."},
          {"loai":"cot","donVi":{"vi":"giây","en":"s"},"vach":1,"cot":[{"so":2,"nhan":{"vi":"Dông A","en":"Storm A"}},{"so":4,"nhan":{"vi":"Dông B","en":"Storm B"}},{"so":7,"nhan":{"vi":"Dông C","en":"Storm C"}}],"alt":{"vi":"Biểu đồ cột thời gian trễ chớp − sấm (giả sử): Dông A là 2 giây, Dông B là 4 giây, Dông C là 7 giây.","en":"Sample bar chart of lightning-thunder delay: Storm A is 2 s, Storm B is 4 s, Storm C is 7 s."}}),
        q("p7-sound-travel-tt2", "p7-sound", 3,
          {"vi":"Loa phát thanh đặt cách vị trí con đứng 510 m đang phát ở mức 60 dB, rồi thầy vặn to lên 75 dB (giả sử; tốc độ âm trong không khí khoảng 340 m/s). Thời gian âm đi từ loa tới tai con lúc sau là bao nhiêu giây?","en":"A loudspeaker 510 m away plays at 60 dB, and the teacher turns it up to 75 dB (sample; speed of sound in air ≈ 340 m/s). How many seconds does sound take to reach your ears now?"},
          {"vi":"1,5 s","en":"1.5 s"},
          [{"vi":"0,75 s","en":"0.75 s","loi":{"vi":"Cách này chia đôi thời gian vì nghĩ âm to đi nhanh hơn. Trong cùng không khí, độ to không đổi tốc độ âm.","en":"This halved the time assuming louder sound travels faster. In the same air, loudness does not change speed."}},
            {"vi":"3 s","en":"3 s","loi":{"vi":"3 s là nhân đôi 1,5 · 2 như khi có tiếng vang đi và về. Ở đây âm chỉ truyền một lượt từ loa tới tai.","en":"3 s doubled 1.5 · 2 as if for an echo. Here sound travels one way from the speaker to your ears."}},
            {"vi":"170 s","en":"170 s","loi":{"vi":"170 là kết quả trừ 510 − 340. Muốn tìm thời gian, lấy quãng đường chia cho tốc độ âm.","en":"170 comes from 510 − 340. Divide distance by sound speed to find time."}}],
          {"vi":"Trong cùng môi trường không khí, tốc độ truyền âm không phụ thuộc độ to (60 dB và 75 dB là dữ kiện thừa). Thời gian âm truyền là t = 510 : 340 = 1,5 s (thử lại: 1,5 · 340 = 510 m).","en":"In the same air, sound speed does not depend on loudness (60 dB and 75 dB are extra). Travel time is 510 ÷ 340 = 1.5 s (check: 1.5 · 340 = 510 m)."}),
        q("p7-sound-pitch-tt1", "p7-sound", 0,
          {"vi":"Bảng ghi số dao động đo được của ba dây đàn khác nhau (giả sử). Dây đàn nào phát ra âm cao (bổng) nhất và có tần số bao nhiêu?","en":"The sample table lists the number of vibrations measured for three different strings. Which string produces the highest-pitched sound, and at what frequency?"},
          {"vi":"Dây 1, tần số 440 Hz","en":"String 1, frequency 440 Hz"},
          [{"vi":"Dây 2, tần số 1 050 Hz","en":"String 2, frequency 1 050 Hz","loi":{"vi":"1 050 là tổng số dao động trong 3 giây. Cần chia cho 3 để tìm số dao động trong 1 giây trước khi so.","en":"1 050 is the total vibrations over 3 seconds. Divide by 3 first to find vibrations per second."}},
            {"vi":"Dây 2, tần số 350 Hz","en":"String 2, frequency 350 Hz","loi":{"vi":"350 Hz đúng là tần số dây 2 (1 050 : 3), nhưng hãy tính thêm tần số dây 1 (880 : 2) để so sánh.","en":"350 Hz is String 2's frequency (1 050 ÷ 3), but compute String 1 (880 ÷ 2) to compare."}},
            {"vi":"Dây 3, tần số 320 Hz","en":"String 3, frequency 320 Hz","loi":{"vi":"320 Hz (960 : 3) là tần số thấp nhất trong ba dây, nên dây 3 phát ra âm trầm nhất chứ không cao nhất.","en":"320 Hz (960 ÷ 3) is the lowest frequency of the three, giving the lowest pitch, not the highest."}}],
          {"vi":"Tần số từng dây: Dây 1 là 880 : 2 = 440 Hz; Dây 2 là 1 050 : 3 = 350 Hz; Dây 3 là 960 : 3 = 320 Hz. Vì 440 Hz lớn nhất nên Dây 1 phát âm cao nhất.","en":"Frequencies: String 1 is 880 ÷ 2 = 440 Hz; String 2 is 1 050 ÷ 3 = 350 Hz; String 3 is 960 ÷ 3 = 320 Hz. String 1 has the highest frequency and highest pitch."},
          {"loai":"bang","cot":[{"vi":"Dây","en":"String"},{"vi":"Dao động","en":"Cycles"},{"vi":"Giây","en":"Time"}],"hang":[[{"vi":"Dây 1","en":"String 1"},"880","2 s"],[{"vi":"Dây 2","en":"String 2"},"1 050","3 s"],[{"vi":"Dây 3","en":"String 3"},"960","3 s"]],"alt":{"vi":"Bảng số dao động của ba dây đàn (giả sử): Dây 1 là 880 trong 2 s, Dây 2 là 1 050 trong 3 s, Dây 3 là 960 trong 3 s.","en":"Sample vibration table: String 1 has 880 in 2 s, String 2 has 1 050 in 3 s, String 3 has 960 in 3 s."}}),
        q("p7-sound-pitch-tt2", "p7-sound", 2,
          {"vi":"Biểu đồ cột ghi tần số của bốn nguồn âm (giả sử). Nếu gõ trống mạnh hơn sao cho tiếng trống to hơn tiếng sáo, nhận xét nào đúng khi so tiếng trống với tiếng sáo?","en":"The bar chart shows the frequencies of four sound sources (sample). If the drum is struck harder so it sounds louder than the flute, which comparison is right?"},
          {"vi":"Tiếng trống to hơn nhưng vẫn trầm hơn tiếng sáo","en":"The drum is louder but still lower-pitched than the flute"},
          [{"vi":"Tiếng trống to hơn nên trở nên bổng hơn tiếng sáo","en":"The louder drum now has a higher pitch than the flute","loi":{"vi":"Độ to do biên độ quyết định, còn độ cao do tần số (Hz) quyết định; to hơn không làm âm bổng hơn.","en":"Loudness depends on amplitude while pitch depends on frequency (Hz); louder does not mean higher-pitched."}},
            {"vi":"Gõ mạnh làm tần số trống tăng vượt qua 500 Hz","en":"Striking harder raises the drum's frequency above 500 Hz","loi":{"vi":"Gõ mạnh chỉ làm tăng biên độ dao động của mặt trống (âm to hơn), không làm thay đổi tần số 100 Hz.","en":"Striking harder increases the drumhead's amplitude (louder), not its 100 Hz frequency."}},
            {"vi":"Tiếng trống và tiếng sáo nghe cao bằng nhau","en":"The drum and the flute sound equal in pitch","loi":{"vi":"Tần số trống (100 Hz) nhỏ hơn nhiều so với sáo (500 Hz) nên trống vẫn trầm hơn hẳn.","en":"The drum's 100 Hz is much lower than the flute's 500 Hz, so the drum remains much lower-pitched."}}],
          {"vi":"Gõ trống mạnh làm tăng biên độ nên tiếng trống to hơn, nhưng tần số vẫn là 100 Hz (thấp hơn 500 Hz của sáo), vì vậy tiếng trống vẫn trầm hơn tiếng sáo.","en":"Striking harder increases amplitude so the drum is louder, but its frequency stays 100 Hz (below the flute's 500 Hz), so it stays lower-pitched."},
          {"loai":"cot","donVi":{"vi":"Hz","en":"Hz"},"vach":100,"cot":[{"so":100,"nhan":{"vi":"Trống","en":"Drum"}},{"so":200,"nhan":{"vi":"Giọng nam","en":"Male voice"}},{"so":500,"nhan":{"vi":"Sáo","en":"Flute"}},{"so":800,"nhan":{"vi":"Chuông","en":"Bell"}}],"alt":{"vi":"Biểu đồ cột tần số nguồn âm (giả sử): Trống 100 Hz, Giọng nam 200 Hz, Sáo 500 Hz, Chuông 800 Hz.","en":"Sample frequency bar chart: Drum 100 Hz, Male voice 200 Hz, Flute 500 Hz, Bell 800 Hz."}}),
        q("p7-tp-scale-tt1", "p7-tempo-pitch", 2,
          {"vi":"Bảng ghi tốc độ phách của hai bài tập gõ trống trong phòng nhạc (giả sử). Trong 10 giây, Bài B có nhiều hơn Bài A bao nhiêu phách?","en":"The sample table lists the beat tempos of two drumming drills. In 10 seconds, how many more beats does Drill B have than Drill A?"},
          {"vi":"6 phách","en":"6 beats"},
          [{"vi":"36 phách","en":"36 beats","loi":{"vi":"36 là hiệu số phách trong cả 1 phút (108 − 72). Hãy đổi sang khoảng thời gian 10 giây (chia 6).","en":"36 is the beat difference over a full minute (108 − 72). Scale it down to 10 seconds (divide by 6)."}},
            {"vi":"18 phách","en":"18 beats","loi":{"vi":"18 phách là tổng số phách của riêng Bài B trong 10 giây. Cần trừ đi số phách của Bài A.","en":"18 beats is Drill B's total in 10 seconds. Subtract Drill A's beats in 10 seconds."}},
            {"vi":"12 phách","en":"12 beats","loi":{"vi":"12 phách là số phách của riêng Bài A trong 10 giây (72 : 6). Đề hỏi phần chênh lệch giữa hai bài.","en":"12 beats is Drill A's total in 10 seconds (72 ÷ 6). Find the difference between the two drills."}}],
          {"vi":"Trong 10 giây (1/6 phút): Bài A có 72 : 6 = 12 phách, Bài B có 108 : 6 = 18 phách. Bài B nhiều hơn Bài A là 18 − 12 = 6 phách (thử lại: 6 + 12 = 18).","en":"In 10 seconds (1/6 minute): Drill A has 72 ÷ 6 = 12 beats and Drill B has 108 ÷ 6 = 18 beats. Drill B has 18 − 12 = 6 more beats (check: 6 + 12 = 18)."},
          {"loai":"bang","cot":[{"vi":"Bài tập","en":"Drill"},{"vi":"Nhịp","en":"Tempo"}],"hang":[[{"vi":"Bài A","en":"Drill A"},"72 BPM"],[{"vi":"Bài B","en":"Drill B"},"108 BPM"]],"alt":{"vi":"Bảng tốc độ phách (giả sử): Bài A là 72 BPM, Bài B là 108 BPM.","en":"Sample tempo table: Drill A is 72 BPM, Drill B is 108 BPM."}}),
        q("p7-tp-scale-tt2", "p7-tempo-pitch", 0,
          {"vi":"Một bạn thổi sáo nốt 440 Hz đều theo máy đếm nhịp 132 BPM (giả sử). Hỏi trong 5 giây có tất cả bao nhiêu phách nhịp?","en":"A student plays a 440 Hz flute note steadily along with a 132 BPM metronome (sample). How many beats occur in 5 seconds?"},
          {"vi":"11 phách","en":"11 beats"},
          [{"vi":"660 phách","en":"660 beats","loi":{"vi":"660 là lấy 132 · 5 khi chưa đổi BPM (phách/phút) ra phách/giây. Hãy chia 132 cho 60 trước.","en":"660 comes from 132 · 5 without converting BPM to beats per second. Divide 132 by 60 first."}},
            {"vi":"2 200 phách","en":"2 200 beats","loi":{"vi":"2 200 là số dao động sóng âm (440 · 5). Đề hỏi số phách nhịp theo đơn vị BPM, không phải số dao động Hz.","en":"2 200 is the sound-wave cycles (440 · 5). The question asks for metronome beats from BPM, not Hz."}},
            {"vi":"22 phách","en":"22 beats","loi":{"vi":"22 là số phách trong 10 giây (132 : 6). Thời gian đề cho chỉ là 5 giây nên lấy một nửa.","en":"22 is the number of beats in 10 seconds (132 ÷ 6). For 5 seconds, take half as many."}}],
          {"vi":"Đổi 132 BPM = 132 : 60 = 2,2 phách/s. Trong 5 giây có 2,2 · 5 = 11 phách (thử lại: 11 : 5 · 60 = 132 BPM; tần số 440 Hz là dữ kiện thừa).","en":"Convert 132 BPM = 132 ÷ 60 = 2.2 beats/s. In 5 seconds there are 2.2 · 5 = 11 beats (check: 11 ÷ 5 · 60 = 132 BPM; 440 Hz is extra)."}),
        q("p7-tp-independent-tt1", "p7-tempo-pitch", 3,
          {"vi":"Muốn kiểm tra xem tăng nhịp BPM có làm nốt đàn nghe bổng hơn không, bạn Đạt thử theo sơ đồ (giả sử) rồi kết luận tăng BPM làm nốt bổng hơn. Bạn Đạt làm sai ở đâu?","en":"To test whether raising BPM makes a note sound higher-pitched, Dat runs the steps shown (sample) and concludes faster BPM raises pitch. Where did Dat go wrong?"},
          {"vi":"Đổi cả BPM lẫn tần số Hz nên không biết do biến nào","en":"Changed both BPM and frequency Hz, so the cause is unclear"},
          [{"vi":"Đạt làm đúng vì tăng từ 80 lên 120 BPM luôn làm nốt cao hơn","en":"Dat is right because raising 80 to 120 BPM always raises pitch","loi":{"vi":"Nhịp BPM và tần số Hz độc lập nhau. Độ cao chỉ thay đổi vì Đạt đổi sang phím 330 Hz.","en":"BPM and frequency Hz are independent. Pitch rose only because Dat switched to the 330 Hz key."}},
            {"vi":"Đạt chỉ cần tăng nhịp lên 160 BPM là phép thử sẽ công bằng","en":"Dat just needs to raise tempo to 160 BPM to make it fair","loi":{"vi":"Muốn phép thử công bằng để kiểm tra BPM, phải giữ nguyên phím 220 Hz ở cả hai lần thử.","en":"A fair test of BPM must keep the same 220 Hz note in both trials."}},
            {"vi":"Tần số 330 Hz trầm hơn 220 Hz nên Đạt nghe nhầm độ cao","en":"330 Hz is lower-pitched than 220 Hz, so Dat misheard the pitch","loi":{"vi":"330 Hz lớn hơn 220 Hz nên nghe bổng hơn là đúng; lỗi của Đạt là đổi cả hai biến cùng lúc.","en":"330 Hz is indeed higher-pitched than 220 Hz; Dat's mistake was changing both variables at once."}}],
          {"vi":"Từ mẫu gốc (80 BPM, 220 Hz) sang lần thử (120 BPM, 330 Hz), Đạt đã đổi đồng thời cả nhịp BPM lẫn tần số Hz. Muốn kiểm tra riêng BPM phải giữ nguyên 220 Hz.","en":"Going from (80 BPM, 220 Hz) to (120 BPM, 330 Hz) changed both BPM and Hz at once. Keep 220 Hz fixed to test BPM fairly."},
          {"loai":"day","o":[{"vi":"Mẫu gốc: 80 BPM, 220 Hz","en":"Baseline: 80 BPM, 220 Hz"},{"vi":"Lần thử: 120 BPM, 330 Hz","en":"Trial: 120 BPM, 330 Hz"},{"vi":"Kết luận: BPM tăng độ cao","en":"Claim: BPM raises pitch"}],"alt":{"vi":"Sơ đồ ba bước của Đạt: Mẫu gốc 80 BPM và 220 Hz, Lần thử 120 BPM và 330 Hz, Kết luận BPM tăng độ cao.","en":"Dat's three steps: Baseline 80 BPM, 220 Hz; Trial 120 BPM, 330 Hz; Claim BPM raises pitch."}}),
        q("p7-tp-independent-tt2", "p7-tempo-pitch", 1,
          {"vi":"Bạn Mai tập gõ đoạn nhạc 1 ở nhịp 100 BPM và đoạn nhạc 2 ở nhịp 140 BPM (giả sử). Muốn biết đoạn nào có nốt nhạc bổng hơn, còn thiếu điều gì mới trả lời được?","en":"Mai practises Passage 1 at 100 BPM and Passage 2 at 140 BPM (sample). What information is still missing to tell which passage has the higher-pitched note?"},
          {"vi":"Tần số (Hz) của nốt nhạc ở hai đoạn","en":"The frequency (Hz) of the notes in both passages"},
          [{"vi":"Số phách mỗi giây của từng đoạn nhạc","en":"The number of beats per second in each passage","loi":{"vi":"Số phách mỗi giây vẫn chỉ cho biết tốc độ nhịp (BPM : 60), không cho biết độ cao của nốt.","en":"Beats per second still only measures tempo (BPM ÷ 60), not the pitch of the notes."}},
            {"vi":"Thời gian chơi tổng cộng của mỗi đoạn","en":"The total playing duration of each passage","loi":{"vi":"Đoạn nhạc dài hay ngắn không quyết định nốt trầm hay bổng. Độ cao phụ thuộc tần số dao động.","en":"Duration does not determine pitch. Pitch depends on vibration frequency."}},
            {"vi":"Không thiếu gì vì 140 BPM luôn bổng hơn 100 BPM","en":"Nothing missing because 140 BPM is always higher-pitched than 100 BPM","loi":{"vi":"BPM chỉ đo tốc độ phách; một đoạn 140 BPM hoàn toàn có thể chơi nốt trầm hơn đoạn 100 BPM.","en":"BPM only measures tempo; a 140 BPM passage can easily play lower notes than a 100 BPM one."}}],
          {"vi":"Tốc độ phách (BPM) độc lập với độ cao âm. Muốn biết đoạn nào có nốt bổng hơn, bắt buộc phải biết tần số dao động (Hz) của nốt ở cả hai đoạn.","en":"Tempo (BPM) is independent of pitch. To tell which passage has a higher note, you need the vibration frequency (Hz) of the notes in both passages."}),
        q("p7-echo-tt1", "p7-sound-reflection", 1,
          {"vi":"Đứng trước một bức tường bê tông lớn ở sân vận động, bạn Khoa vỗ tay và nghe thấy tiếng vang sau 0,3 giây (giả sử; tốc độ âm trong không khí khoảng 340 m/s). Bức tường cách Khoa khoảng bao nhiêu mét?","en":"Standing before a large concrete stadium wall, Khoa claps and hears an echo after 0.3 s (sample; speed of sound in air ≈ 340 m/s). About how far is the wall from Khoa?"},
          {"vi":"51 m","en":"51 m"},
          [{"vi":"102 m","en":"102 m","loi":{"vi":"102 m là tổng quãng đường âm đi tới tường rồi dội về (340 · 0,3). Cần chia đôi để tìm khoảng cách tới tường.","en":"102 m is the round-trip distance (340 · 0.3). Divide by 2 to get the one-way distance to the wall."}},
            {"vi":"204 m","en":"204 m","loi":{"vi":"Cách này nhân đôi 102 · 2 = 204 m thay vì chia đôi. Thời gian 0,3 s đã bao gồm cả lượt đi và lượt về.","en":"This doubled 102 · 2 = 204 m instead of halving. The 0.3 s already covers both going and returning."}},
            {"vi":"225 m","en":"225 m","loi":{"vi":"225 m là dùng nhầm tốc độ âm trong nước 1 500 m/s (1 500 · 0,3 : 2). Ở sân vận động, âm truyền trong không khí.","en":"225 m wrongly used the speed of sound in water (1 500 · 0.3 ÷ 2). In a stadium, sound travels in air."}}],
          {"vi":"Trong 0,3 s, âm đi cả lượt tới tường và lượt dội về được 340 · 0,3 = 102 m. Khoảng cách tới tường là 102 : 2 = 51 m (thử lại: 51 · 2 : 340 = 0,3 s).","en":"In 0.3 s, sound covers a round trip of 340 · 0.3 = 102 m. The wall is 102 ÷ 2 = 51 m away (check: 51 · 2 ÷ 340 = 0.3 s)."}),
        q("p7-echo-tt2", "p7-sound-reflection", 3,
          {"vi":"Một tàu thăm dò phát sóng sonar xuống đáy biển và thu được âm dội sau 1,2 giây (âm trong nước biển khoảng 1 500 m/s, giả sử). Bạn Bảo tính độ sâu theo sơ đồ. Bạn Bảo làm sai ở đâu?","en":"A survey boat sends a sonar pulse to the seafloor and receives the echo after 1.2 s (sound in seawater ≈ 1 500 m/s, sample). Bao computes the depth as shown. Where did Bao go wrong?"},
          {"vi":"Quên chia đôi 1 800 m vì âm đi xuống rồi dội lên","en":"Forgot to halve 1 800 m since sound travels down and back"},
          [{"vi":"Bảo nhân sai vì 1 500 · 1,2 phải bằng 1 200 m","en":"Bao multiplied wrong; 1 500 · 1.2 should equal 1 200 m","loi":{"vi":"1 500 · 1,2 = 1 800 m là đúng phép nhân, nhưng đó là tổng quãng đường cả đi xuống lẫn dội lên.","en":"1 500 · 1.2 = 1 800 m is correct multiplication, but it represents the full round trip."}},
            {"vi":"Bảo dùng nhầm tốc độ âm trong không khí thay vì trong nước","en":"Bao wrongly used sound speed in air instead of seawater","loi":{"vi":"1 500 m/s đúng là tốc độ âm trong nước biển. Lỗi của Bảo nằm ở bước kết luận cuối cùng.","en":"1 500 m/s is the right speed in seawater. Check Bao's final conclusion step."}},
            {"vi":"Bảo làm đúng vì 1,2 giây chỉ là thời gian âm đi xuống đáy","en":"Bao is right because 1.2 s is only the downward travel time","loi":{"vi":"Máy sonar đặt ở đáy tàu nên 1,2 giây là tổng thời gian âm đi xuống đáy rồi dội ngược về tàu.","en":"The sonar is on the ship, so 1.2 s includes both going down to the seafloor and returning."}}],
          {"vi":"Trong 1,2 s, sóng âm đi được 1 500 · 1,2 = 1 800 m gồm cả lượt xuống và lượt lên. Độ sâu thật là 1 800 : 2 = 900 m (thử lại: 900 · 2 : 1 500 = 1,2 s).","en":"In 1.2 s, sound travels 1 500 · 1.2 = 1 800 m down and back. The true depth is 1 800 ÷ 2 = 900 m (check: 900 · 2 ÷ 1 500 = 1.2 s)."},
          {"loai":"day","o":[{"vi":"Đo thời gian t = 1,2 s","en":"Measure time t = 1.2 s"},{"vi":"Nhân tốc độ với 1,2 s","en":"Multiply speed by 1.2 s"},{"vi":"Kết luận đáy sâu 1 800 m","en":"Conclude depth is 1 800 m"}],"alt":{"vi":"Sơ đồ ba bước của Bảo: Đo thời gian 1,2 s, Tính 1 500 nhân 1,2 bằng 1 800 m, Kết luận đáy sâu 1 800 m.","en":"Bao's three steps: Measure t = 1.2 s, compute 1 500 · 1.2 = 1 800 m, conclude depth is 1 800 m."}}),
        q("p7-noise-tt1", "p7-sound-reflection", 0,
          {"vi":"Nhà thi đấu của trường có tường bê tông phẳng và sàn gỗ cứng khiến tiếng còi và tiếng cổ vũ dội vang ù tai. Cách nào giúp giảm âm dội ngay trong nhà thi đấu?","en":"The school gym has flat concrete walls and a hard wooden floor, making whistles and cheers echo loudly. Which action reduces echoes inside the gym?"},
          {"vi":"Lắp thêm tấm mút xốp, rèm vải dày hoặc tấm tiêu âm lên tường","en":"Add foam panels, heavy curtains, or acoustic panels to the walls"},
          [{"vi":"Ốp thêm gạch men bóng lên toàn bộ mặt tường nhà thi đấu","en":"Cover all gym walls with glossy ceramic tiles","loi":{"vi":"Gạch men bóng là vật cứng, nhẵn nên phản xạ âm rất tốt, làm tiếng vang càng dội mạnh hơn.","en":"Glossy tiles are hard and smooth, reflecting sound strongly and making echoes worse."}},
            {"vi":"Thay toàn bộ cửa gỗ bằng các tấm kính phẳng thật nhẵn","en":"Replace wooden doors with smooth flat glass panes","loi":{"vi":"Kính phẳng nhẵn phản xạ âm tốt, không hấp thụ âm để giảm độ vang trong nhà thi đấu.","en":"Smooth glass reflects sound well and does not absorb echoes inside the gym."}},
            {"vi":"Tháo bỏ hết ghế bọc đệm để không gian nhà thi đấu rộng hơn","en":"Remove all padded seats to make the gym space emptier","loi":{"vi":"Ghế bọc đệm mềm xốp giúp hút bớt âm. Tháo bỏ hết sẽ làm phòng trống trơn và vang hơn hẳn.","en":"Padded seats absorb sound. Removing them leaves only hard surfaces and increases echoes."}}],
          {"vi":"Vật mềm, xốp như mút, rèm vải dày và tấm tiêu âm hấp thụ âm tốt, làm yếu âm phản xạ từ tường và giảm cảm giác ù vang trong nhà thi đấu.","en":"Soft, porous materials such as foam, heavy curtains, and acoustic panels absorb sound well, weakening reflections and cutting echoes."}),
        q("p7-noise-tt2", "p7-sound-reflection", 2,
          {"vi":"Căn phòng tập đàn ở sát nhà hàng xóm. Bạn Thành dán kín mút tiêu âm lên tường trong phòng rồi khẳng định hàng xóm sẽ không nghe thấy tiếng đàn nữa. Bạn Thành hiểu sai ở đâu?","en":"A music practice room shares a wall with neighbors. Thanh covers the inside walls with acoustic foam and claims neighbors will hear nothing now. Where is Thanh wrong?"},
          {"vi":"Mút chỉ giảm âm dội trong phòng, không chặn hết âm xuyên tường","en":"Foam only cuts indoor echoes and cannot block sound through walls"},
          [{"vi":"Mút xốp làm âm dội mạnh hơn khiến hàng xóm nghe to hơn","en":"Foam reflects sound harder, making it louder for neighbors","loi":{"vi":"Mút xốp hấp thụ âm tốt nên giúp phòng bớt dội, chỉ là nó không thay thế được tường dày hay cửa kín để cách âm.","en":"Foam absorbs reflections nicely; its limit is that it does not block sound passing through thin walls."}},
            {"vi":"Thành hiểu đúng vì mút tiêu âm chặn kín mọi âm truyền ra ngoài","en":"Thanh is right because acoustic foam blocks all sound leaving the room","loi":{"vi":"Tiêu âm (giảm dội) khác với cách âm (chặn âm đi qua). Âm vẫn truyền qua tường mỏng, sàn và khe cửa.","en":"Sound absorption (less echo) differs from soundproofing (blocking sound). Sound still passes through thin walls and gaps."}},
            {"vi":"Chỉ cần sơn tường bằng sơn bóng là chặn hết tiếng đàn sang nhà bên","en":"Painting the wall with glossy paint blocks all sound to neighbors","loi":{"vi":"Sơn bóng chỉ làm mặt tường nhẵn hơn và tăng độ vang trong phòng, không ngăn được âm truyền sang nhà bên.","en":"Glossy paint only makes walls smoother and more echoey; it does not soundproof the room."}}],
          {"vi":"Dán mút tiêu âm giúp phòng bớt vang dội nhưng không chặn được âm truyền qua tường mỏng, sàn hay khe cửa. Muốn giảm ồn sang nhà bên cần cách âm (cửa kín, tường dày) và điều chỉnh độ to tại nguồn.","en":"Acoustic foam reduces indoor echoes but does not block sound through walls, floors, or door gaps. Blocking noise requires heavy, sealed barriers and lower volume at the source."}),
        q("p7-nm-threshold-tt1", "p7-noise-map", 2,
          {"vi":"Biểu đồ đoạn thẳng ghi mức tiếng ồn ở hành lang tầng 1 từ 7h đến 11h (giả sử). Lấy 70 dB làm mốc so sánh như trong bài, có mấy mốc giờ đo được cao hơn mốc 70 dB?","en":"The line graph records noise levels in the first-floor hallway from 7h to 11h (sample). Using 70 dB as the comparison benchmark, how many measured times exceed 70 dB?"},
          {"vi":"3 mốc","en":"3 times"},
          [{"vi":"1 mốc","en":"1 time","loi":{"vi":"1 mốc là chỉ đếm đỉnh cao nhất 85 dB lúc 9h. Hãy kiểm tra từng mốc xem còn điểm nào trên 70 dB không.","en":"1 time counts only the 85 dB peak at 9h. Check every point on the graph above 70 dB."}},
            {"vi":"2 mốc","en":"2 times","loi":{"vi":"Hãy dò lại đủ cả năm mốc: ngoài 9h (85 dB) và 11h (80 dB), xem mốc 8h đang ở mức nào.","en":"Check all five points again: besides 9h (85 dB) and 11h (80 dB), check the level at 8h."}},
            {"vi":"5 mốc","en":"5 times","loi":{"vi":"5 là tổng số lần đo trên biểu đồ. Các mốc 7h (60 dB) và 10h (65 dB) đều thấp hơn 70 dB.","en":"5 is the total number of readings. Both 7h (60 dB) and 10h (65 dB) are below 70 dB."}}],
          {"vi":"So với mốc 70 dB, có 3 mốc giờ cao hơn là 8h (75 dB), 9h (85 dB) và 11h (80 dB); còn 7h (60 dB) và 10h (65 dB) đều thấp hơn.","en":"Three measured times exceed 70 dB: 8h (75 dB), 9h (85 dB), and 11h (80 dB); 7h (60 dB) and 10h (65 dB) are below 70 dB."},
          {"loai":"gap","donVi":{"vi":"dB","en":"dB"},"vach":10,"diem":[{"so":60,"nhan":{"vi":"7h","en":"7h"}},{"so":75,"nhan":{"vi":"8h","en":"8h"}},{"so":85,"nhan":{"vi":"9h","en":"9h"}},{"so":65,"nhan":{"vi":"10h","en":"10h"}},{"so":80,"nhan":{"vi":"11h","en":"11h"}}],"alt":{"vi":"Biểu đồ đoạn thẳng mức ồn hành lang (giả sử): 7h là 60 dB, 8h là 75 dB, 9h là 85 dB, 10h là 65 dB, 11h là 80 dB.","en":"Sample hallway noise line graph: 7h is 60 dB, 8h is 75 dB, 9h is 85 dB, 10h is 65 dB, 11h is 80 dB."}}),
        q("p7-nm-threshold-tt2", "p7-noise-map", 0,
          {"vi":"Nhóm bạn muốn chọn nơi yên hơn giữa Thư viện và Phòng tin học vào giờ ra chơi lúc 9h30, nhưng bảng đo mới có hai số liệu (giả sử). Để so sánh công bằng lúc 9h30, còn thiếu điều gì?","en":"Students want to pick the quieter room between the Library and Computer Room at 9:30 recess, but the sample table only has two readings. What is missing for a fair 9:30 comparison?"},
          {"vi":"Đo thêm mức ồn ở Thư viện vào đúng lúc 9h30","en":"Measure the Library's noise level at 9:30 as well"},
          [{"vi":"Không thiếu gì vì 48 dB đã thấp hơn 56 dB rồi","en":"Nothing missing because 48 dB is already lower than 56 dB","loi":{"vi":"Hai số đo được lấy ở hai khung giờ khác nhau (8h00 và 9h30). Tiếng ồn đổi theo giờ nên chưa so được.","en":"The two readings were taken at different times (8:00 and 9:30). Noise varies by hour, so they cannot be compared directly."}},
            {"vi":"Đo thêm mức ồn ở Sân trường vào lúc 8h00","en":"Measure the School Yard's noise level at 8:00","loi":{"vi":"Sân trường không phải một trong hai phòng đang so sánh, và mốc 8h00 không phải giờ ra chơi 9h30.","en":"The yard is not one of the two rooms being compared, and 8:00 is not the 9:30 recess time."}},
            {"vi":"Đo thêm nhiệt độ trong cả hai phòng vào lúc 9h30","en":"Measure the temperature in both rooms at 9:30","loi":{"vi":"Nhiệt độ phòng không cho biết mức độ ồn. Cần bổ sung số đo dB của Thư viện ở cùng mốc 9h30.","en":"Room temperature does not measure noise. You need the Library's dB reading at the same 9:30 time."}}],
          {"vi":"Vì tiếng ồn thay đổi mạnh giữa giờ học (8h00) và giờ ra chơi (9h30), muốn so hai phòng ở cùng điều kiện lúc 9h30 cần đo thêm mức ồn tại Thư viện vào đúng 9h30.","en":"Because noise changes between class time (8:00) and recess (9:30), a fair 9:30 comparison requires measuring the Library at 9:30 too."},
          {"loai":"bang","cot":[{"vi":"Phòng","en":"Room"},{"vi":"Giờ đo","en":"Time"},{"vi":"Mức ồn","en":"Noise"}],"hang":[[{"vi":"Thư viện","en":"Library"},"8h00","48 dB"],[{"vi":"Tin học","en":"Comp Lab"},"9h30","56 dB"]],"alt":{"vi":"Bảng đo tiếng ồn (giả sử): Thư viện lúc 8h00 là 48 dB, Tin học lúc 9h30 là 56 dB.","en":"Sample noise table: Library at 8:00 is 48 dB, Comp Lab at 9:30 is 56 dB."}}),
        q("p7-nm-graph-tt1", "p7-noise-map", 3,
          {"vi":"Biểu đồ đoạn thẳng ghi mức ồn trước cổng thư viện từ 13h đến 17h (giả sử). Trong khoảng 1 giờ nào tiếng ồn tăng nhanh nhất và tăng bao nhiêu dB?","en":"The line graph shows noise levels outside the library gate from 13h to 17h (sample). During which 1-hour interval did noise rise fastest, and by how many dB?"},
          {"vi":"Từ 15h đến 16h, tăng 20 dB","en":"From 15h to 16h, up 20 dB"},
          [{"vi":"Từ 14h đến 15h, tăng 15 dB","en":"From 14h to 15h, up 15 dB","loi":{"vi":"Đoạn 14h−15h tăng 65 − 50 = 15 dB, nhưng hãy xem độ dốc đoạn 15h−16h ngay sau đó.","en":"From 14h to 15h noise rose 65 − 50 = 15 dB, but check the steeper climb right after from 15h to 16h."}},
            {"vi":"Từ 16h đến 17h, tăng 15 dB","en":"From 16h to 17h, up 15 dB","loi":{"vi":"Từ 16h đến 17h đường biểu đồ đi xuống từ 85 dB về 70 dB, nghĩa là tiếng ồn giảm chứ không tăng.","en":"From 16h to 17h the line slopes downward from 85 dB to 70 dB, so noise dropped rather than rose."}},
            {"vi":"Từ 13h đến 16h, tăng 40 dB","en":"From 13h to 16h, up 40 dB","loi":{"vi":"13h đến 16h là khoảng thời gian 3 giờ. Đề bài hỏi riêng trong một khoảng 1 giờ tăng nhanh nhất.","en":"13h to 16h spans 3 hours. The question asks for the single 1-hour interval with the fastest rise."}}],
          {"vi":"Các đoạn 1 giờ đi lên: 13h−14h tăng 5 dB; 14h−15h tăng 15 dB; 15h−16h tăng 85 − 65 = 20 dB (thử lại: 65 + 20 = 85 dB). Đoạn 15h−16h dốc nhất nên tăng nhanh nhất.","en":"Rising 1-hour intervals: 13h–14h up 5 dB; 14h–15h up 15 dB; 15h–16h up 85 − 65 = 20 dB (check: 65 + 20 = 85 dB). Thus 15h–16h rose fastest."},
          {"loai":"gap","donVi":{"vi":"dB","en":"dB"},"vach":10,"diem":[{"so":45,"nhan":{"vi":"13h","en":"13h"}},{"so":50,"nhan":{"vi":"14h","en":"14h"}},{"so":65,"nhan":{"vi":"15h","en":"15h"}},{"so":85,"nhan":{"vi":"16h","en":"16h"}},{"so":70,"nhan":{"vi":"17h","en":"17h"}}],"alt":{"vi":"Biểu đồ đoạn thẳng mức ồn cổng thư viện (giả sử): 13h là 45 dB, 14h là 50 dB, 15h là 65 dB, 16h là 85 dB, 17h là 70 dB.","en":"Sample library-gate noise graph: 13h is 45 dB, 14h is 50 dB, 15h is 65 dB, 16h is 85 dB, 17h is 70 dB."}}),
        q("p7-nm-graph-tt2", "p7-noise-map", 1,
          {"vi":"Biểu đồ đoạn thẳng ghi mức ồn phòng thực hành trong buổi sáng (giả sử). Mức ồn cao nhất chênh lệch bao nhiêu dB so với mức ồn thấp nhất đã đo?","en":"The line graph tracks lab-room noise during the morning (sample). By how many dB does the highest measured level exceed the lowest measured level?"},
          {"vi":"35 dB","en":"35 dB"},
          [{"vi":"25 dB","en":"25 dB","loi":{"vi":"25 dB là lấy 75 − 50 (mốc 11h). Mức thấp nhất trên biểu đồ là 40 dB lúc 7h, không phải 50 dB.","en":"25 dB comes from 75 − 50 (at 11h). The lowest point on the graph is 40 dB at 7h, not 50 dB."}},
            {"vi":"10 dB","en":"10 dB","loi":{"vi":"10 dB là hiệu giữa mốc cuối và mốc đầu (50 − 40). Cần tìm đỉnh cao nhất và điểm thấp nhất trên cả biểu đồ.","en":"10 dB is the end minus start (50 − 40). Compare the highest peak and the lowest point overall."}},
            {"vi":"115 dB","en":"115 dB","loi":{"vi":"115 là lấy 75 + 40. Muốn tìm độ chênh lệch giữa mức cao nhất và thấp nhất, hãy thực hiện phép trừ.","en":"115 comes from 75 + 40. Subtract the lowest reading from the highest to find the difference."}}],
          {"vi":"Mức ồn cao nhất là 75 dB (lúc 9h), mức thấp nhất là 40 dB (lúc 7h). Độ chênh lệch là 75 − 40 = 35 dB (thử lại: 35 + 40 = 75 dB).","en":"The highest level is 75 dB (at 9h) and the lowest is 40 dB (at 7h). The difference is 75 − 40 = 35 dB (check: 35 + 40 = 75 dB)."},
          {"loai":"gap","donVi":{"vi":"dB","en":"dB"},"vach":10,"diem":[{"so":40,"nhan":{"vi":"7h","en":"7h"}},{"so":65,"nhan":{"vi":"8h","en":"8h"}},{"so":75,"nhan":{"vi":"9h","en":"9h"}},{"so":55,"nhan":{"vi":"10h","en":"10h"}},{"so":50,"nhan":{"vi":"11h","en":"11h"}}],"alt":{"vi":"Biểu đồ đoạn thẳng mức ồn phòng thực hành (giả sử): 7h là 40 dB, 8h là 65 dB, 9h là 75 dB, 10h là 55 dB, 11h là 50 dB.","en":"Sample lab noise graph: 7h is 40 dB, 8h is 65 dB, 9h is 75 dB, 10h is 55 dB, 11h is 50 dB."}}),
        q("p7-light-beam-tt1", "p7-light-shadow", 1,
          {"vi":"Trong phòng thí nghiệm tối, bạn Dũng xếp ba tấm bìa đục lỗ nhỏ trước đèn pin theo sơ đồ (giả sử) rồi ngạc nhiên vì màn chắn không có chấm sáng. Bạn Dũng làm sai ở đâu?","en":"In a dark lab room, Dung arranges three cards with small holes in front of a flashlight as shown (sample) and wonders why no light spot hits the screen. Where did Dung go wrong?"},
          {"vi":"Đặt lỗ bìa 2 lệch hàng nên bìa chặn tia sáng đi thẳng","en":"Card 2's hole is off-line, so the card blocks straight-moving light"},
          [{"vi":"Đèn pin yếu quá nên ánh sáng không vòng qua lỗ bìa 2 được","en":"The flashlight is too dim for light to bend around card 2","loi":{"vi":"Dù đèn sáng mạnh đến đâu, trong không khí ánh sáng vẫn truyền thẳng chứ không uốn vòng qua vật đục.","en":"No matter how bright the light is, in air it travels straight and does not bend around opaque cards."}},
            {"vi":"Ánh sáng chỉ truyền thẳng ngoài trời nắng, không truyền thẳng trong phòng","en":"Light travels straight only outdoors in sunlight, not indoors","loi":{"vi":"Trong không khí đồng tính, cả ánh sáng đèn pin lẫn ánh nắng đều truyền theo đường thẳng.","en":"In uniform air, both flashlight beams and sunlight travel in straight lines."}},
            {"vi":"Màn chắn đặt xa quá nên tia sáng tự biến mất giữa đường","en":"The screen is too far away, so the beam vanishes mid-air","loi":{"vi":"Ánh sáng không tự biến mất; nó bị chính phần bìa đục của tấm 2 chặn lại vì ba lỗ chưa thẳng hàng.","en":"Light does not vanish; the opaque part of card 2 blocks it because the three holes are misaligned."}}],
          {"vi":"Trong không khí, ánh sáng truyền theo đường thẳng. Khi lỗ bìa 2 bị lệch khỏi đường thẳng nối ba lỗ, phần bìa đục sẽ chặn chùm sáng nên không có chấm sáng trên màn.","en":"In air, light travels in straight lines. When card 2's hole is shifted off the line, the opaque card blocks the beam from reaching the screen."},
          {"loai":"day","o":[{"vi":"Bật đèn pin chiếu thẳng","en":"Turn on flashlight beam"},{"vi":"Lỗ bìa 2 lệch sang bên","en":"Card 2 hole shifted aside"},{"vi":"Màn chắn không có chấm sáng","en":"No light spot on screen"}],"alt":{"vi":"Sơ đồ ba bước của Dũng: Bật đèn pin chiếu thẳng, Lỗ bìa 2 lệch sang bên, Màn chắn không có chấm sáng.","en":"Dung's three steps: Turn on flashlight beam, Card 2 hole shifted aside, No light spot on screen."}}),
        q("p7-light-beam-tt2", "p7-light-shadow", 3,
          {"vi":"Trong phòng học, vệt nắng lọt qua khe rèm đi thẳng giữ nguyên bề rộng, còn kính lúp gom ánh sáng đèn thành một chấm nhỏ trên tấm bìa. Hai chùm sáng này lần lượt là loại nào?","en":"In a classroom, a sunbeam through a curtain gap keeps the same width, while a magnifying glass focuses lamp light into a tiny spot on cardboard. Which two beam types are these?"},
          {"vi":"Chùm sáng song song và chùm sáng hội tụ","en":"A parallel beam and a converging beam"},
          [{"vi":"Chùm sáng phân kì và chùm sáng song song","en":"A diverging beam and a parallel beam","loi":{"vi":"Chùm phân kì loe rộng dần ra, còn vệt nắng giữ nguyên bề rộng là chùm song song và kính lúp gom lại là hội tụ.","en":"A diverging beam spreads wider; a constant-width sunbeam is parallel and a focused beam is converging."}},
            {"vi":"Chùm sáng hội tụ và chùm sáng phân kì","en":"A converging beam and a diverging beam","loi":{"vi":"Vệt nắng giữ nguyên bề rộng không thu hẹp thành điểm, còn kính lúp gom tia sáng lại chứ không toả ra.","en":"The constant-width sunbeam does not meet at a point, and the lens focuses rays rather than spreading them."}},
            {"vi":"Cả hai đều là chùm sáng phân kì","en":"Both are diverging beams","loi":{"vi":"Cả hai chùm trên đều không loe rộng ra. Hãy phân biệt chùm giữ nguyên bề rộng và chùm gom về một điểm.","en":"Neither beam spreads wider. Distinguish a constant-width beam from one that meets at a point."}}],
          {"vi":"Vệt nắng có các tia không gặp nhau và giữ nguyên bề rộng là chùm sáng song song; kính lúp gom các tia gặp nhau tại một điểm là chùm sáng hội tụ.","en":"A sunbeam keeping a constant width is a parallel beam; rays focused to a single spot by a lens form a converging beam."}),
        q("p7-shadow-tt1", "p7-light-shadow", 0,
          {"vi":"Buổi tối, bạn Hà chiếu một đèn bàn có chao rộng vào hộp sữa đặt cách tường 30 cm thì rìa bóng trên tường bị mờ (có vùng nửa tối). Giữ nguyên đèn và tường, muốn rìa bóng sắc hơn nên làm gì?","en":"At night, Ha shines a wide-shade desk lamp at a milk carton 30 cm from a wall, making a fuzzy shadow edge (penumbra). Keeping lamp and wall fixed, how can Ha make the edge sharper?"},
          {"vi":"Dịch hộp sữa lại gần tường hơn để thu hẹp dải nửa tối","en":"Move the carton closer to the wall to narrow the penumbra"},
          [{"vi":"Dịch hộp sữa lại sát chao đèn hơn để nhận ánh sáng mạnh hơn","en":"Move the carton closer to the lamp for stronger light","loi":{"vi":"Đưa vật chắn ra xa tường làm hai tia biên tách xa nhau hơn, khiến dải nửa tối càng rộng và mờ hơn.","en":"Moving the object farther from the wall lets edge rays spread wider, making the penumbra fuzzier."}},
            {"vi":"Thay chao đèn rộng hơn nữa để ánh sáng phủ đều khắp tường","en":"Use an even wider lampshade to spread light evenly","loi":{"vi":"Nguồn sáng càng rộng thì dải nửa tối càng rộng và rìa bóng càng mềm mờ hơn.","en":"A wider light source produces a wider penumbra and an even fuzzier shadow edge."}},
            {"vi":"Bật bóng đèn sáng mạnh hơn vì rìa bóng mờ do đèn quá yếu","en":"Use a brighter bulb because fuzzy edges come from dim light","loi":{"vi":"Rìa bóng mờ là do bề rộng nguồn sáng tạo vùng nửa tối, không phải do đèn yếu hay mạnh.","en":"Fuzzy edges come from the source's width creating a penumbra, not from low brightness."}}],
          {"vi":"Vật chắn càng gần tường thì dải nửa tối càng hẹp. Dịch hộp sữa lại gần tường hơn giúp hai tia biên chưa kịp tách xa, nên dải nửa tối hẹp lại và rìa bóng sắc nét hơn.","en":"Penumbra width grows with object-to-wall distance. Moving the carton closer to the wall keeps the edge rays closer together, making the shadow edge sharper."}),
        q("p7-shadow-tt2", "p7-light-shadow", 2,
          {"vi":"Trên sân khấu trường học có hai đèn chiếu lớn đặt ở hai góc trái và phải phía trước phông nền. Khi một bạn đứng giữa sân khấu, trên phông hiện hai cái bóng nhưng đều nhạt chứ không đen kịt. Vì sao?","en":"On a school stage, two large spotlights stand at the left and right front corners facing the backdrop. A student standing center stage casts two pale shadows instead of pitch-black ones. Why?"},
          {"vi":"Chỗ bị che ánh sáng đèn này vẫn nhận ánh sáng thẳng từ đèn kia","en":"Each shadow blocked from one spotlight is still lit directly by the other"},
          [{"vi":"Ánh sáng từ đèn tự uốn vòng qua người bạn để chiếu vào phía sau","en":"Spotlight beams bend around the student to light the area behind","loi":{"vi":"Trong không khí ánh sáng đi thẳng, không uốn vòng qua vật đục. Hãy xét riêng từng đèn chiếu.","en":"In air, light travels straight and does not bend around opaque objects. Consider each spotlight separately."}},
            {"vi":"Cơ thể người là vật trong suốt nên cho một nửa ánh sáng đi qua","en":"The human body is transparent and lets half the light pass through","loi":{"vi":"Cơ thể người là vật đục, chặn hoàn toàn ánh sáng chiếu thẳng vào nó. Bóng nhạt là nhờ đèn còn lại chiếu tới.","en":"The body is opaque and blocks direct light. The shadow looks pale because the second spotlight lights it."}},
            {"vi":"Hai đèn chiếu cùng lúc triệt tiêu nhau nên không thể có bóng tối","en":"Two spotlights cancel each other out so no dark shadow can form","loi":{"vi":"Hai nguồn sáng không triệt tiêu nhau; mỗi đèn tạo một vùng bị che riêng và đèn kia rọi sáng vào vùng đó.","en":"Light beams do not cancel each other; each spotlight casts a shadow that the other spotlight illuminates."}}],
          {"vi":"Ánh sáng đi thẳng nên mỗi đèn tạo một bóng ở phía đối diện. Trong bóng của đèn trái vẫn nhận ánh sáng trực tiếp từ đèn phải (và ngược lại), nên cả hai bóng đều nhạt.","en":"Light travels straight, so each spotlight casts its own shadow. The left lamp's shadow is still lit directly by the right lamp (and vice versa), making both shadows pale."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { vatly7: KL.vatly7UngDung1Drills };
})(typeof window === 'undefined' ? globalThis : window);

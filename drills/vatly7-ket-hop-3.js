/* Bộ luyện Vật lý 7 ghép hai bài, phần 3: 6 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài p7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan4-vatly7-ket-hop.test.js.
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
  var GOAL = { vi: 'Mỗi câu cần kiến thức của hai bài. Con tìm xem phải dùng bài nào trước.', en: 'Each question needs two lessons. Work out which one to use first.' };

  KL.vatly7KetHop3Drills = [
    {
      id: "vatly7-kh-do-trai-dat", title: {"vi":"Vật lý 7 · Ghép hai bài: đo đạc, bóng nắng và vùng khuất","en":"Physics 7 · Two lessons in one: measuring, shadows and blind spots"}, goal: GOAL,
      levels: [
        lv("p7-method-plan", "Lập kế hoạch thí nghiệm công bằng", "Planning a fair test"),
        lv("p7-method-data", "Đo và ghi số liệu", "Measuring and recording data"),
        lv("p7-er-angle", "Tia nắng song song và góc ở tâm", "Parallel sunlight and the centre angle"),
        lv("p7-er-compute", "Tính chu vi Trái Đất từ góc bóng", "Earth's circumference from a shadow angle"),
        lv("p7-tb-cone", "Vùng nhìn thấy qua gương chiếu hậu", "A side mirror's field of view"),
        lv("p7-tb-safe", "Vùng mù và chỗ chờ an toàn", "Blind zones and safe waiting spots")
      ],
      questions: [
        q("p7-method-plan-tt5", "p7-methods", 1,
          {"vi":"Hai nhóm ở hai trường cùng kinh tuyến lập kế hoạch đo góc bóng nắng lúc chính ngọ theo sơ đồ ba bước (giả sử, không nhìn Mặt Trời). Bước nào bị sai?","en":"Two teams on the same meridian plan a noon shadow-angle measurement using this 3-step chart (never look at the Sun). Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Cách này bỏ qua hai điều kiện vị trí và thời điểm của phép đo Eratosthenes; hãy nhớ lại hai trường cần nằm ở đâu và đo lúc nào.","en":"This overlooks the location and timing rules of Eratosthenes' method; recall where the two schools must be and when to measure."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy kiểm tra lại việc đo lặp lại nhiều lần rồi tính trung bình có giúp giảm sai lệch ở từng lần đo hay không.","en":"Check whether repeating measurements several times and taking the average reduces random error from individual trials."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy xem lại phương của cây cọc khi cắm xuống sân: nếu cọc không hướng đúng tâm Trái Đất thì góc bóng có còn bằng góc ở tâm không?","en":"Recheck how the stick is planted: if a stick does not point to Earth's centre, does its shadow angle still equal the central angle?"}}],
          {"vi":"Cây cọc phải cắm thẳng đứng theo dây dọi ở cả hai sân để hướng về tâm Trái Đất và giữ công bằng thí nghiệm. Cắm cọc nghiêng ở một sân làm sai góc bóng, nên Bước 1 sai.","en":"Both sticks must stand vertical using a plumb line to point toward Earth's centre and keep the test fair. Tilting one stick ruins the shadow angle, so Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"1. Cắm cọc nghiêng nhẹ ở một sân","en":"1. Tilt the stick slightly at one yard"},{"vi":"2. Đo cùng kinh tuyến lúc chính ngọ","en":"2. Measure on same meridian at noon"},{"vi":"3. Đo góc ba lần, lấy trung bình","en":"3. Read angle three times and average"}],"alt":{"vi":"Sơ đồ 3 bước nối bằng mũi tên: Bước 1 Cắm cọc nghiêng nhẹ ở một sân; Bước 2 Đo cùng kinh tuyến lúc chính ngọ; Bước 3 Đo góc ba lần, lấy trung bình.","en":"3-step arrow diagram: Step 1 Tilt the stick slightly at one yard; Step 2 Measure on same meridian at noon; Step 3 Read angle three times and average."}}),
        q("p7-method-plan-tt6", "p7-methods", 3,
          {"vi":"Trên mô hình bàn với gương phẳng dựng đứng, An giữ cố định mắt E và vị trí gương, chỉ đổi gương rộng 15 cm sang 25 cm rồi đo vùng nhìn 3 lần lấy trung bình. Lan nói kế hoạch của An công bằng và đáng tin. Lan nói đúng hay sai?","en":"On a tabletop flat-mirror model, An keeps eye E and the mirror position fixed, switches only from a 15 cm to a 25 cm mirror, and averages 3 viewing-width trials. Lan says An's plan is fair and reliable. Is Lan right or wrong?"},
          {"vi":"Đúng, chỉ đổi bề rộng gương và đo lặp lấy trung bình","en":"Right, only mirror width changes and averaging cuts trial error"},
          [{"vi":"Sai, phải dịch mắt E ra xa thêm mới đúng phép thử","en":"Wrong, eye E must move further back for a proper test","loi":{"vi":"Cách này làm thay đổi đồng thời hai yếu tố (bề rộng gương và vị trí ảnh ảo E'); hãy nhớ nguyên tắc thí nghiệm công bằng.","en":"That would change two factors at once (mirror width and virtual image E'); recall the rule for a fair test."}},
            {"vi":"Sai, vùng nhìn gương phẳng không đổi nên đo 1 lần là đủ","en":"Wrong, flat-mirror view never changes so one trial is enough","loi":{"vi":"Hãy kiểm tra lại góc giữa hai tia biên từ ảnh E' khi bản gương rộng hơn và lí do cần đo nhiều lần trong khoa học.","en":"Recheck the angle between rays from E' with a wider mirror and why scientists repeat measurements."}},
            {"vi":"Đúng, vì gương rộng 25 cm luôn xoá hết vùng mù quanh xe","en":"Right, because a 25 cm mirror removes all blind spots around trucks","loi":{"vi":"Kết luận đúng nhưng lí do sai: gương rộng hơn chỉ mở rộng nón tia phản xạ, phần ngoài hai tia biên vẫn là gì?","en":"The verdict is right but the reason is wrong: a wider mirror widens the cone, yet what remains outside the boundary rays?"}}],
          {"vi":"An giữ cố định mắt E và khoảng cách mắt–gương (ảnh E' không đổi), chỉ đổi bề rộng gương nên thí nghiệm công bằng; đo 3 lần lấy trung bình giúp giảm sai lệch từng lần đo.","en":"An keeps eye E and mirror position fixed (keeping E' constant) and varies only mirror width, making it a fair test; averaging 3 trials reduces individual measurement error."}),
        q("p7-method-data-tt5", "p7-methods", 0,
          {"vi":"Bảng ghi 3 lần đo góc bóng lúc chính ngọ tại trường B, cách trường A (không có bóng) 900 km trên cùng kinh tuyến (giả sử, không nhìn Mặt Trời). Dùng giá trị trung bình của 3 lần đo, chu vi Trái Đất là bao nhiêu?","en":"The table shows 3 noon shadow-angle trials at school B, 900 km along the same meridian from shadowless school A (never look at the Sun). Using the 3-trial average, what is Earth's circumference?"},
          {"vi":"40 500 km","en":"40 500 km"},
          [{"vi":"36 000 km","en":"36 000 km","loi":{"vi":"Số này dùng riêng góc 9,0° của Lần 2 để tính; hãy cộng cả ba lần đo rồi chia cho 3 trước khi tìm số phần quạt.","en":"This uses only Trial 2's 9.0° angle; add all three measurements and divide by 3 before finding the number of sectors."}},
            {"vi":"43 200 km","en":"43 200 km","loi":{"vi":"Số này lấy riêng góc 7,5° của một lần đo; một phép đo lẻ dễ sai lệch nên cần lấy giá trị trung bình của cả ba lần.","en":"This uses only a single 7.5° trial; one trial may be off, so find the mean of all three trials first."}},
            {"vi":"13 500 km","en":"13 500 km","loi":{"vi":"Cách tính này dùng tổng ba góc đo (24°) mà quên chia cho 3 để ra góc trung bình trước khi lấy 360° chia cho góc.","en":"This uses the sum of the three angles (24°) without dividing by 3 to get the mean before dividing 360°."}}],
          {"vi":"Góc bóng trung bình là (7,5° + 9,0° + 7,5°) : 3 = 8,0°. Số phần quạt là 360° : 8° = 45, nên chu vi Trái Đất là 900 · 45 = 40 500 km.","en":"The mean shadow angle is (7.5° + 9.0° + 7.5°) ÷ 3 = 8.0°. There are 360° ÷ 8° = 45 sectors, so Earth's circumference is 900 · 45 = 40 500 km."},
          {"loai":"bang","cot":[{"vi":"Lần đo","en":"Trial"},{"vi":"Góc bóng","en":"Angle"}],"hang":[[{"vi":"Lần 1","en":"Trial 1"},{"vi":"7,5°","en":"7.5°"}],[{"vi":"Lần 2","en":"Trial 2"},{"vi":"9,0°","en":"9.0°"}],[{"vi":"Lần 3","en":"Trial 3"},{"vi":"7,5°","en":"7.5°"}]],"alt":{"vi":"Bảng 2 cột 3 hàng góc bóng: Lần 1 là 7,5°, Lần 2 là 9,0°, Lần 3 là 7,5°.","en":"Table with 2 columns and 3 rows of shadow angles: Trial 1 is 7.5°, Trial 2 is 9.0°, Trial 3 is 7.5°."}}),
        q("p7-method-data-tt6", "p7-methods", 2,
          {"vi":"Trên mô hình bàn (giả sử, ảnh E' cách gương 50 cm, gương rộng 20 cm), nhóm Quân đo bề rộng vùng nhìn tại vị trí cách E' 300 cm qua 3 lần như biểu đồ cột. Quân chọn 140 cm làm kết quả vì lớn nhất. Quân nói đúng hay sai?","en":"On a tabletop model (E' is 50 cm from a 20 cm mirror), Quan's team measures the viewing width 300 cm from E' three times as shown. Quan picks 140 cm as the result because it is largest. Is Quan right or wrong?"},
          {"vi":"Sai, trung bình ba lần là 120 cm và khớp bề rộng vùng nhìn","en":"Wrong, the 3-trial mean is 120 cm and matches the viewing cone"},
          [{"vi":"Đúng, vì kết quả lớn nhất luôn chính xác nhất khi đo gương","en":"Right, because the largest reading is always most accurate for mirrors","loi":{"vi":"Cách chọn một lần đo lẻ dễ bị sai lệch; hãy tính trung bình ba cột rồi so với tỉ lệ loe đều từ ảnh E'.","en":"Picking a single trial is prone to error; average all three bars and compare with the cone ratio from E'."}},
            {"vi":"Sai, kết quả đúng phải là 360 cm bằng tổng ba lần đo","en":"Wrong, the right result must be 360 cm, the sum of all three trials","loi":{"vi":"Số 360 cm là tổng của ba lần đo chứ chưa chia cho số lần đo; hãy kiểm tra thêm tỉ lệ 300 cm gấp mấy lần 50 cm.","en":"360 cm is the sum of three trials before dividing by 3; also check how many times 300 cm is larger than 50 cm."}},
            {"vi":"Đúng, vì ở khoảng cách 300 cm vùng nhìn luôn rộng đúng 140 cm","en":"Right, because at 300 cm distance the viewing width is always 140 cm","loi":{"vi":"Hãy tự thử tính tỉ lệ hình học: khoảng cách tăng từ 50 cm lên 300 cm (gấp mấy lần) thì bản gương 20 cm loe ra bao nhiêu?","en":"Try the geometric ratio: from 50 cm to 300 cm is how many times further, and how wide does a 20 cm mirror spread?"}}],
          {"vi":"Trung bình ba lần đo là (120 + 140 + 100) : 3 = 120 cm, khớp đúng bề rộng vùng nhìn tính từ ảnh E': 20 · (300 : 50) = 120 cm. Chọn số lớn nhất 140 cm là sai.","en":"The 3-trial mean is (120 + 140 + 100) ÷ 3 = 120 cm, matching the cone width from E': 20 · (300 ÷ 50) = 120 cm. Picking the largest value 140 cm is wrong."},
          {"loai":"cot","donVi":{"vi":"cm","en":"cm"},"vach":20,"cot":[{"so":120,"nhan":{"vi":"Lần 1","en":"Try 1"}},{"so":140,"nhan":{"vi":"Lần 2","en":"Try 2"}},{"so":100,"nhan":{"vi":"Lần 3","en":"Try 3"}}],"alt":{"vi":"Biểu đồ cột bề rộng vùng nhìn theo cm, mỗi vạch 20 cm: Lần 1 là 120 cm, Lần 2 là 140 cm, Lần 3 là 100 cm.","en":"Bar chart of viewing width in cm, 20 cm per tick: Try 1 is 120 cm, Try 2 is 140 cm, Try 3 is 100 cm."}}),
        q("p7-er-angle-tt5", "p7-eratosthenes", 2,
          {"vi":"Lúc chính ngọ, cọc ở trường A không có bóng. Ở trường B trên cùng kinh tuyến, nhóm Vy đo góc bóng nắng ba lần được 6°, 8° và 7° (giả sử). Lấy giá trị trung bình, góc ở tâm Trái Đất giữa hai trường bằng bao nhiêu?","en":"At local noon a stick at school A has no shadow. At school B on the same meridian, Vy's team measures the shadow angle three times: 6°, 8° and 7°. Using the mean, what is the angle at the centre of the Earth between the two schools?"},
          {"vi":"7°","en":"7°"},
          [{"vi":"21°","en":"21°","loi":{"vi":"Số này cộng cả ba lần đo. Hãy xem nó có nằm giữa lần đo nhỏ nhất và lớn nhất không.","en":"This adds all three readings. Does it lie between the smallest and the largest reading?"}},
            {"vi":"83°","en":"83°","loi":{"vi":"Cách này lấy phần phụ với góc bóng. Hãy vẽ hai tia nắng song song và đường nối cọc với tâm, rồi tìm cặp góc so le trong.","en":"This takes the complement of the shadow angle. Draw two parallel sunbeams and the line from the stick to the centre, then find the alternate angles."}},
            {"vi":"173°","en":"173°","loi":{"vi":"Cách này lấy phần bù với góc bóng. Hãy vẽ hình: hai góc so le trong bằng nhau hay bù nhau?","en":"This takes the supplement of the shadow angle. Draw it: are alternate angles equal or supplementary?"}}],
          {"vi":"Góc bóng trung bình: (6° + 8° + 7°) : 3 = 7°. Các tia nắng song song nên góc bóng và góc ở tâm Trái Đất là hai góc so le trong, bằng nhau. Góc ở tâm là 7°.","en":"Mean shadow angle: (6° + 8° + 7°) ÷ 3 = 7°. Sunbeams are parallel, so the shadow angle and the angle at the centre are alternate angles and are equal. The angle at the centre is 7°."}),
        q("p7-er-angle-tt6", "p7-eratosthenes", 0,
          {"vi":"Bạn Chi so sánh hai hiện tượng quang học: \"Nhờ ánh sáng truyền thẳng, cọc thẳng đứng lúc chính ngọ tạo góc bóng rõ ràng, và đầu xe tải cao chắn tia sáng tạo vùng mù ngay trước cản xe.\" Chi nói đúng hay sai?","en":"Chi compares two optics phenomena: \"Because light travels in straight lines, a vertical stick at noon casts a clear shadow angle, and a tall truck front blocks light to create a front blind spot.\" Is Chi right or wrong?"},
          {"vi":"Đúng, cả hai hiện tượng đều dựa vào ánh sáng truyền thẳng","en":"Right, both phenomena rely on light travelling in straight lines"},
          [{"vi":"Sai, vùng mù trước đầu xe tải chỉ do gương chiếu hậu nhỏ","en":"Wrong, the front truck blind spot comes only from small side mirrors","loi":{"vi":"Hãy nhớ lại cách kẻ tia nhìn từ mắt tài xế qua mép dưới kính lái: vật nào chắn đường truyền thẳng của ánh sáng ngay trước cản xe?","en":"Recall tracing the sightline from the driver's eyes past the lower windshield edge: what blocks straight light rays in front?"}},
            {"vi":"Sai, tia nắng uốn cong theo Trái Đất nên mới có góc bóng","en":"Wrong, sunbeams bend around Earth to create the shadow angle","loi":{"vi":"Hãy kiểm tra lại tính chất đường truyền của chùm tia nắng từ Mặt Trời tới hai thành phố trong cách đo Eratosthenes.","en":"Recheck how sunbeams travel from the distant Sun to two cities in Eratosthenes' measurement."}},
            {"vi":"Đúng, vì cả hai đều dùng gương phẳng để tạo ảnh ảo","en":"Right, because both use a flat mirror to form a virtual image","loi":{"vi":"Kết luận đúng nhưng lí do sai: phép đo bóng cọc của Eratosthenes và vùng khuất trước đầu xe có dùng gương phẳng không?","en":"The verdict is right but the reason is wrong: do Eratosthenes' stick shadow and the front blind spot use a flat mirror?"}}],
          {"vi":"Trong môi trường không khí đồng tính, ánh sáng truyền thẳng: chùm tia nắng song song tạo bóng cọc xác định góc ở tâm, còn đầu xe tải chắn tia sáng từ vùng thấp sát cản trước tạo điểm mù.","en":"Light travels in straight lines: parallel sunbeams cast a stick's shadow to find Earth's central angle, while a tall truck front blocks straight rays from the low front area to create a blind spot."}),
        q("p7-er-compute-tt5", "p7-eratosthenes", 3,
          {"vi":"Biểu đồ đoạn thẳng ghi góc bóng nắng quanh buổi trưa tại trường Q (giả sử, không nhìn Mặt Trời), cách trường P (không bóng lúc chính ngọ) 1 300 km trên cùng kinh tuyến. Dùng số đo đúng lúc chính ngọ, chu vi Trái Đất là bao nhiêu?","en":"The line graph tracks noon shadow angles at school Q (never look at the Sun), 1 300 km along the same meridian from shadowless school P. Using the true noon reading, what is Earth's circumference?"},
          {"vi":"39 000 km","en":"39 000 km"},
          [{"vi":"19 500 km","en":"19 500 km","loi":{"vi":"Số này dùng góc 24° lúc 11h00; hãy nhìn trên biểu đồ xem thời điểm nào bóng ngắn nhất (góc bóng nhỏ nhất) mới là chính ngọ.","en":"This uses 24° at 11:00; check the graph to find which time has the smallest shadow angle for local noon."}},
            {"vi":"26 000 km","en":"26 000 km","loi":{"vi":"Số này dùng góc 18° lúc 12h30 khi bóng đã dài ra trở lại; hãy tìm điểm thấp nhất trên đường gấp khúc.","en":"This uses 18° at 12:30 after the shadow grew again; find the lowest point on the line graph."}},
            {"vi":"15 600 km","en":"15 600 km","loi":{"vi":"Cách tính này nhân 1 300 km với góc 12° thay vì tìm xem 12° chiếm một phần mấy của cả vòng tròn 360°.","en":"This multiplies 1 300 km by 12° instead of finding how many 12° sectors fit into a full 360° circle."}}],
          {"vi":"Trên biểu đồ, góc bóng nhỏ nhất là 12° lúc 12h00 (chính ngọ). Số phần quạt là 360° : 12° = 30, nên chu vi Trái Đất là 1 300 · 30 = 39 000 km.","en":"On the graph, the smallest shadow angle is 12° at 12:00 (noon). There are 360° : 12° = 30 sectors, so Earth's circumference is 1 300 · 30 = 39 000 km."},
          {"loai":"gap","donVi":{"vi":"Độ (°)","en":"Deg (°)"},"vach":4,"diem":[{"so":24,"nhan":{"vi":"11h00","en":"11:00"}},{"so":16,"nhan":{"vi":"11h30","en":"11:30"}},{"so":12,"nhan":{"vi":"12h00","en":"12:00"}},{"so":18,"nhan":{"vi":"12h30","en":"12:30"}},{"so":26,"nhan":{"vi":"13h00","en":"13:00"}}],"alt":{"vi":"Biểu đồ đoạn thẳng góc bóng theo giờ, mỗi vạch 4 độ: 11h00 là 24°, 11h30 là 16°, 12h00 là 12°, 12h30 là 18°, 13h00 là 26°.","en":"Line graph of shadow angle over time, 4 degrees per tick: 11:00 is 24°, 11:30 is 16°, 12:00 is 12°, 12:30 is 18°, 13:00 is 26°."}}),
        q("p7-er-compute-tt6", "p7-eratosthenes", 1,
          {"vi":"Đo bóng hai trường cùng kinh tuyến cách nhau 1 100 km (giả sử, không nhìn Mặt Trời), Đức dùng thước đo góc có ĐCNN 5° đo đúng một lần được 10° rồi kết luận chu vi Trái Đất chính xác là 39 600 km. Kết luận của Đức đúng hay sai?","en":"Measuring two schools 1 100 km apart on the same meridian (never look at the Sun), Duc uses a protractor with 5° divisions once, reads 10°, and concludes Earth's circumference is exactly 39 600 km. Is Duc right or wrong?"},
          {"vi":"Sai, thước chia 5° quá thô và mới đo một lần nên dễ lệch lớn","en":"Wrong, 5° divisions are too coarse and one trial risks large error"},
          [{"vi":"Đúng, vì 1 100 · 36 bằng đúng 39 600 km không sai số","en":"Right, because 1 100 · 36 equals 39 600 km with zero error","loi":{"vi":"Phép nhân đúng nhưng số 10° có thể lệch tới vài độ do thước chia 5°; hãy thử thay góc thành 9° hoặc 11° xem chu vi lệch bao nhiêu.","en":"The multiplication is right, yet 10° may be off by degrees with 5° steps; try plugging 9° or 11° to see how much C shifts."}},
            {"vi":"Sai, vì công thức phải là 1 100 · 10 = 11 000 km mới đúng","en":"Wrong, because the formula should be 1 100 · 10 = 11 000 km","loi":{"vi":"Cách này dùng sai công thức Eratosthenes; hãy kiểm tra lại tỉ lệ 360° chia cho góc ở tâm và xem lại độ chính xác của thước đo.","en":"This uses the wrong Eratosthenes formula; recheck 360° divided by the central angle and look at the protractor's precision."}},
            {"vi":"Đúng, vì chỉ cần đo đúng một lần lúc chính ngọ là đủ tin cậy","en":"Right, because measuring once at noon is always accurate enough","loi":{"vi":"Hãy nhớ lại nguyên tắc chọn ĐCNN của dụng cụ và lí do cần lặp lại phép đo nhiều lần khi báo cáo kết quả.","en":"Recall the rule for choosing instrument smallest division and why scientists repeat trials before reporting."}}],
          {"vi":"Dù 1 100 · (360 : 10) = 39 600 km, thước có ĐCNN 5° quá thô và mới đo 1 lần; chỉ lệch 1° ở mẫu số đã làm chu vi lệch hàng nghìn km nên không thể kết luận chính xác.","en":"Although 1 100 · (360 : 10) = 39 600 km, a 5° division is too coarse and one trial is unreliable; even a 1° error in the denominator shifts circumference by thousands of km."}),
        q("p7-tb-cone-tt5", "p7-truck-blindspot", 1,
          {"vi":"Trên mô hình bàn có ảnh ảo E' của mắt cách gương phẳng 40 cm và bản gương rộng 16 cm, nhóm cần đo bề rộng vùng nhìn tại chỗ cách E' 200 cm trong đúng một lần đặt thước, đọc tinh tới 1 mm. Cần chọn thước nào trong bảng?","en":"On a tabletop model where virtual image E' is 40 cm from a 16 cm flat mirror, a team must measure the viewing width 200 cm from E' in one placement to 1 mm precision. Which ruler in the table should they choose?"},
          {"vi":"Thước C","en":"Ruler C"},
          [{"vi":"Thước A","en":"Ruler A","loi":{"vi":"Thước này đọc được tới 1 mm nhưng GHĐ 50 cm có đủ lớn để đo hết bề rộng vùng nhìn tại 200 cm trong một lần không?","en":"This reads to 1 mm, but is a 50 cm range long enough to measure the full viewing width at 200 cm in one placement?"}},
            {"vi":"Thước B","en":"Ruler B","loi":{"vi":"GHĐ 100 cm đủ đo trong một lần, nhưng hãy kiểm tra cột ĐCNN xem thước này có đọc tinh tới từng 1 mm được không.","en":"The 100 cm range fits in one placement, but check the smallest-division column to see if it reads down to 1 mm."}},
            {"vi":"Thước D","en":"Ruler D","loi":{"vi":"Cách chọn này nhầm bề rộng vùng nhìn vẫn bằng bề rộng gương 16 cm; hãy tính vùng nhìn loe rộng gấp mấy lần khi cách E' 200 cm.","en":"This assumes the viewing width stays equal to the 16 cm mirror; calculate how many times wider it spreads at 200 cm from E'."}}],
          {"vi":"Khoảng cách 200 cm gấp 200 : 40 = 5 lần khoảng cách 40 cm, nên vùng nhìn rộng 16 · 5 = 80 cm. Để đo một lần và đọc tới 1 mm, chọn Thước C (GHĐ 100 cm, ĐCNN 1 mm).","en":"200 cm is 200 ÷ 40 = 5 times 40 cm, so the viewing width is 16 · 5 = 80 cm. To measure in one placement to 1 mm, choose Ruler C (100 cm range, 1 mm step)."},
          {"loai":"bang","cot":[{"vi":"Thước","en":"Ruler"},{"vi":"GHĐ","en":"Range"},{"vi":"ĐCNN","en":"Step"}],"hang":[[{"vi":"Thước A","en":"Ruler A"},{"vi":"50 cm","en":"50 cm"},{"vi":"1 mm","en":"1 mm"}],[{"vi":"Thước B","en":"Ruler B"},{"vi":"100 cm","en":"100 cm"},{"vi":"1 cm","en":"1 cm"}],[{"vi":"Thước C","en":"Ruler C"},{"vi":"100 cm","en":"100 cm"},{"vi":"1 mm","en":"1 mm"}],[{"vi":"Thước D","en":"Ruler D"},{"vi":"30 cm","en":"30 cm"},{"vi":"1 mm","en":"1 mm"}]],"alt":{"vi":"Bảng 3 cột 4 hàng: Thước A GHĐ 50 cm ĐCNN 1 mm; Thước B GHĐ 100 cm ĐCNN 1 cm; Thước C GHĐ 100 cm ĐCNN 1 mm; Thước D GHĐ 30 cm ĐCNN 1 mm.","en":"Table with 3 columns and 4 rows: Ruler A 50 cm / 1 mm; Ruler B 100 cm / 1 cm; Ruler C 100 cm / 1 mm; Ruler D 30 cm / 1 mm."}}),
        q("p7-tb-cone-tt6", "p7-truck-blindspot", 3,
          {"vi":"Nhóm của Vy dùng mô hình bàn để kiểm tra xem gương phẳng rộng hơn có làm vùng nhìn mở rộng hơn không. Trong sơ đồ ba bước của nhóm, bước nào bị sai?","en":"Vy's team uses a tabletop model to test whether a wider flat mirror makes the viewing cone wider. In their 3-step chart, which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy kiểm tra lại việc giữ cố định mắt E và vị trí gương có giúp giữ nguyên ảnh ảo E' khi so hai gương không.","en":"Check whether keeping eye E and the mirror position fixed keeps virtual image E' constant when comparing two mirrors."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thí nghiệm đang muốn kiểm tra ảnh hưởng của bề rộng gương; việc thay gương 15 cm bằng gương 25 cm có đúng yếu tố cần đổi không?","en":"The experiment tests mirror width; is switching from a 15 cm mirror to a 25 cm mirror the exact factor to change?"}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy đọc kĩ bước cuối cùng xem có mấy yếu tố bị thay đổi cùng lúc và số lần đo đã đủ tin cậy chưa.","en":"Read the final step carefully to see how many factors changed at once and whether one trial is reliable."}}],
          {"vi":"Giữ cố định mắt E, vị trí gương và chỉ đổi bề rộng gương 15 cm sang 25 cm là đúng. Dịch mắt E ra xa làm đổi vị trí ảnh ảo E' (mất công bằng) và đo một lần dễ sai lệch, nên Bước 3 sai.","en":"Keeping eye E and mirror position fixed while varying only mirror width is right. Moving eye E shifts virtual image E' (unfair test) and measuring once risks error, so Step 3 is wrong."},
          {"loai":"day","o":[{"vi":"1. Giữ nguyên mắt E và gương","en":"1. Keep eye E and mirror fixed"},{"vi":"2. Thử gương 15 cm rồi 25 cm","en":"2. Test 15 cm then 25 cm mirrors"},{"vi":"3. Dịch mắt E xa, đo 1 lần","en":"3. Move eye E back, measure once"}],"alt":{"vi":"Sơ đồ 3 bước nối bằng mũi tên: Bước 1 Giữ nguyên mắt E và gương; Bước 2 Thử gương 15 cm rồi 25 cm; Bước 3 Dịch mắt E xa, đo 1 lần.","en":"3-step arrow diagram: Step 1 Keep eye E and mirror fixed; Step 2 Test 15 cm then 25 cm mirrors; Step 3 Move eye E back, measure once."}}),
        q("p7-tb-safe-tt5", "p7-truck-blindspot", 0,
          {"vi":"Dưới sự giám sát của thầy cô trên sân bãi kín, nhóm muốn đo chiều dài vùng mù ngay trước đầu một xe tải. Nhìn bảng bốn kế hoạch, cách nào vừa an toàn vừa đúng phương pháp đo?","en":"Under teacher supervision in a closed yard, a team wants to measure the length of the front blind spot of one truck. Looking at the four plans, which is both safe and scientifically sound?"},
          {"vi":"Cách C","en":"Plan C"},
          [{"vi":"Cách A","en":"Plan A","loi":{"vi":"Hãy kiểm tra cột trạng thái xe tải: khi khảo sát vùng mù thực tế cùng người lớn, xe có được phép đang nổ máy không?","en":"Check the truck status column: when testing blind spots with adults, should the truck engine ever be running?"}},
            {"vi":"Cách B","en":"Plan B","loi":{"vi":"Tuyệt đối không để học sinh đứng sát đầu xe tải để thử; hãy chọn phương án thay người bằng vật mẫu an toàn.","en":"Never have a student stand in front of a truck to test; choose a plan that uses a safe object instead."}},
            {"vi":"Cách D","en":"Plan D","loi":{"vi":"Cách này đổi sang hai xe tải khác nhau khiến chiều cao cabin và mép kính lái thay đổi, không giữ đúng một đối tượng đo.","en":"Switching between two different trucks changes cabin height and windshield edge, breaking a consistent measurement."}}],
          {"vi":"Cách C đảm bảo an toàn (xe tắt máy, dùng cọc tiêu thay người) và đo lặp 3 lần trên cùng một xe để lấy trung bình, nên Cách C đúng.","en":"Plan C stays safe (engine off, using a cone instead of a person) and repeats 3 trials on the same truck to average, so Plan C is right."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Plan"},{"vi":"Xe tải","en":"Truck"},{"vi":"Thử bằng","en":"Method"}],"hang":[[{"vi":"Cách A","en":"Plan A"},{"vi":"Nổ máy","en":"Engine on"},{"vi":"Cọc tiêu","en":"Cone"}],[{"vi":"Cách B","en":"Plan B"},{"vi":"Tắt máy","en":"Off"},{"vi":"Bạn đứng","en":"Student"}],[{"vi":"Cách C","en":"Plan C"},{"vi":"Tắt máy","en":"Off"},{"vi":"Cọc, 3×","en":"Cone, 3×"}],[{"vi":"Cách D","en":"Plan D"},{"vi":"Tắt máy","en":"Off"},{"vi":"2 xe khác","en":"2 trucks"}]],"alt":{"vi":"Bảng 3 cột 4 hàng: Cách A Nổ máy — Cọc tiêu; Cách B Tắt máy — Bạn đứng; Cách C Tắt máy — Cọc, 3×; Cách D Tắt máy — 2 xe khác.","en":"Table with 3 columns and 4 rows: Plan A Engine on — Cone; Plan B Off — Student; Plan C Off — Cone, 3×; Plan D Off — 2 trucks."}}),
        q("p7-tb-safe-tt6", "p7-truck-blindspot", 2,
          {"vi":"Xe tải tắt máy trong sân kín, có người lớn. Nhóm Quân dời cọc cao 1 m ra xa đầu xe tới khi người ở ghế lái vừa thấy đỉnh. Ba lần đo: 3,8 m; 4,1 m; 4,1 m (giả sử). Quân nói: \"Trung bình 4,0 m, ai đứng cách xe 4,0 m tài xế cũng thấy.\" Đúng hay sai?","en":"A truck is parked in a closed yard, engine off, with adults. Quan's team moves a 1 m cone away from the front until the person in the driver's seat can just see its tip. Three trials give 3.8 m, 4.1 m and 4.1 m. Quan says, \"The mean is 4.0 m, so the driver sees anyone standing 4.0 m away.\" Right or wrong?"},
          {"vi":"Sai, em bé thấp hơn cọc đứng ở đó vẫn có thể bị khuất","en":"Wrong: a child shorter than the cone could still be hidden there"},
          [{"vi":"Sai, giá trị trung bình của ba lần đo phải là 12,0 m","en":"Wrong: the mean of the three trials should be 12.0 m","loi":{"vi":"Số này là tổng ba lần đo. Hãy xem giá trị trung bình có thể lớn hơn mọi lần đo không.","en":"This is the sum of the three trials. Can a mean be larger than every reading?"}},
            {"vi":"Đúng, đo ba lần rồi lấy trung bình thì hết sai số","en":"Right: averaging three trials removes all error","loi":{"vi":"Đo nhiều lần làm giảm ảnh hưởng của sai số chứ không xoá hết. Hãy vẽ tia nhìn từ mắt tài xế sát mép đầu xe xuống đất.","en":"Repeating reduces the effect of error but does not remove it. Draw the sightline from the driver's eye past the front edge down to the ground."}},
            {"vi":"Đúng, thấy đỉnh cọc thì thấy mọi vật đặt ở chỗ đó","en":"Right: seeing the tip means seeing anything placed there","loi":{"vi":"Hãy vẽ tia nhìn đi thẳng từ mắt tài xế tới đỉnh cọc, rồi vẽ thêm một vật thấp hơn ở đúng chỗ ấy.","en":"Draw the straight sightline from the driver's eye to the tip, then add a lower object at the same place."}}],
          {"vi":"Trung bình đúng là (3,8 + 4,1 + 4,1) : 3 = 4,0 m, nhưng số đo này chỉ cho vật cao 1 m. Tia nhìn đi thẳng qua đỉnh cọc, phần phía dưới tia vẫn khuất. Đừng đứng gần đầu xe tải.","en":"The mean is indeed (3.8 + 4.1 + 4.1) ÷ 3 = 4.0 m, but it applies only to an object 1 m tall. The sightline runs straight past the tip, and everything below it is still hidden. Never stand close to the front of a truck."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { vatly7: KL.vatly7KetHop3Drills };
})(typeof window === 'undefined' ? globalThis : window);

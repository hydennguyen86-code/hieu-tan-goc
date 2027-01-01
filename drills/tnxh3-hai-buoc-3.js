/* Bộ luyện Tự nhiên và Xã hội 3 hai bước, phần 3: 32 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh3-hai-buoc-3.test.js.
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

  KL.tnxh3HaiBuoc3Drills = [
    {
      id: "tnxh3-hb-nui-cay-vat-nuoi", title: {"vi":"TNXH 3 · Hai bước: núi, cây trồng, vật nuôi và nước","en":"Science 3 · Two steps: mountains, plants, pets and water"}, goal: GOAL,
      levels: [
        lv("s3-mh-numbers", "So sánh, làm tròn độ cao", "Comparing and rounding heights"),
        lv("s3-mh-landforms", "Núi, đồi và đồng bằng", "Mountains, hills and plains"),
        lv("s3-pn-fair", "Thí nghiệm công bằng với cây", "Fair tests with plants"),
        lv("s3-pn-table", "Theo dõi cây lớn lên", "Tracking how plants grow"),
        lv("s3-pf-diet", "Con vật ăn gì", "What animals eat"),
        lv("s3-pf-grams", "Lượng thức ăn của thú cưng", "How much pets eat"),
        lv("s3-tw-convert", "Lít và mi-li-lít", "Litres and millilitres"),
        lv("s3-tw-save", "Tiết kiệm nước", "Saving water")
      ],
      questions: [
        q("s3-mh-numbers-tt3", "s3-mountain-heights", 1,
          {"vi":"Sau khi làm tròn đến hàng trăm, độ cao giả sử một đỉnh núi là 1 500 m. Đỉnh núi đó có thể cao bao nhiêu mét?","en":"Rounded to the nearest hundred, a mountain peak's height is 1 500 m. Which height could the peak actually be?"},
          {"vi":"1 470 m","en":"1 470 m"},
          [{"vi":"1 420 m","en":"1 420 m","loi":{"vi":"Số này có hàng chục bé hơn 5. Thử làm tròn ngược lại đến hàng trăm xem ra mấy.","en":"Its tens digit is less than 5. Try rounding this number to the nearest hundred."}},
            {"vi":"1 560 m","en":"1 560 m","loi":{"vi":"Số này đã vượt qua 1 550 m. Thử xem chữ số hàng chục rồi làm tròn lại.","en":"This is above 1 550 m. Check its tens digit and round it to the nearest hundred."}},
            {"vi":"1 390 m","en":"1 390 m","loi":{"vi":"Số này chưa tới 1 400 m. Thử làm tròn số này đến hàng trăm để đối chiếu.","en":"This is below 1 400 m. Try rounding it to the nearest hundred to check."}}],
          {"vi":"Số 1 470 có hàng chục là 7 (từ 5 trở lên) nên làm tròn đến hàng trăm được 1 500 m. Các số kia ra 1 400 m hoặc 1 600 m.","en":"1 470 has a tens digit of 7 (5 or more), so it rounds to 1 500 m. The other numbers round to 1 400 m or 1 600 m."}),
        q("s3-mh-numbers-tt4", "s3-mountain-heights", 3,
          {"vi":"Trên tấm bảng giả sử, số đo Núi Voi bị nhoè. Biết Núi Voi cao hơn Núi Ngựa nhưng thấp hơn Núi Gấu. Núi Voi có thể cao bao nhiêu mét?","en":"On this made-up sign, the height of Elephant Peak is smudged. It is higher than Horse Peak but lower than Bear Peak. How high could Elephant Peak be?"},
          {"vi":"2 350 m","en":"2 350 m"},
          [{"vi":"2 058 m","en":"2 058 m","loi":{"vi":"Số này mới thử với Núi Gấu. Thử so tiếp với Núi Ngựa, từ hàng trăm rồi tới hàng chục.","en":"This was checked against Bear Peak only. Now compare it with Horse Peak, hundreds first, then tens."}},
            {"vi":"2 805 m","en":"2 805 m","loi":{"vi":"Số này mới thử với Núi Ngựa. Thử so tiếp chữ số hàng trăm với Núi Gấu.","en":"This was checked against Horse Peak only. Now compare the hundreds digit with Bear Peak."}},
            {"vi":"2 580 m","en":"2 580 m","loi":{"vi":"Hàng nghìn và hàng trăm giống Núi Gấu. Thử so tiếp hàng chục của hai số.","en":"The thousands and hundreds match Bear Peak. Now compare the tens of the two numbers."}}],
          {"vi":"Núi Voi phải cao hơn 2 085 m và thấp hơn 2 508 m. Chỉ có 2 350 m nằm giữa hai số đó.","en":"Elephant Peak must be above 2 085 m and below 2 508 m. Only 2 350 m lies between them."},
          {"loai":"bang","cot":[{"vi":"Ngọn núi","en":"Peak"},{"vi":"Độ cao","en":"Height"}],"hang":[[{"vi":"Núi Ngựa","en":"Horse Peak"},{"vi":"2 085 m","en":"2 085 m"}],[{"vi":"Núi Voi","en":"Elephant Peak"},{"vi":"? m","en":"? m"}],[{"vi":"Núi Gấu","en":"Bear Peak"},{"vi":"2 508 m","en":"2 508 m"}]],"alt":{"vi":"Bảng độ cao: Núi Ngựa 2 085 m; Núi Voi chưa đọc được; Núi Gấu 2 508 m.","en":"Heights: Horse Peak 2 085 m; Elephant Peak cannot be read; Bear Peak 2 508 m."}}),
        q("s3-mh-landforms-tt3", "s3-mountain-heights", 0,
          {"vi":"Trong chuyến tham quan cùng gia đình, bé thấy nơi mình đứng rất cao, sườn dốc đứng và mây bay ngang sườn. Bé đang ở dạng địa hình nào?","en":"On a family trip, a child stands very high up with steep slopes and clouds drifting by the side. Which landform is this?"},
          {"vi":"Núi cao","en":"High mountain"},
          [{"vi":"Đồng bằng","en":"Plain","loi":{"vi":"Cách chọn này hợp với vùng đất thấp, bằng phẳng. Hãy đọc lại chi tiết sườn dốc và rất cao.","en":"This matches low, flat land. Reread the clues about steep slopes and great height."}},
            {"vi":"Ngọn đồi thấp","en":"Low hill","loi":{"vi":"Đồi thường có sườn thoải và thấp hơn nhiều. Thử so lại với đặc điểm sườn dốc đứng.","en":"Hills have gentle slopes and are much lower. Compare that with the steep slope clue."}},
            {"vi":"Bãi biển bằng phẳng","en":"Flat beach","loi":{"vi":"Bãi biển nằm sát mặt nước và bằng phẳng. Thử ghép lại hai dấu hiệu cao và sườn dốc.","en":"A beach is low and flat by the sea. Put together the clues of height and steepness."}}],
          {"vi":"Núi cao hơn hẳn đồi và đồng bằng, có sườn dốc đứng. Đồi thấp hơn, đỉnh tròn, sườn thoải; còn đồng bằng thì thấp và bằng phẳng.","en":"Mountains are much higher than hills or plains and have steep slopes. Hills are lower with gentle slopes, and plains are flat."}),
        q("s3-mh-landforms-tt4", "s3-mountain-heights", 2,
          {"vi":"Nhìn biểu đồ độ cao giả sử. Chi nói Khu A và Khu B chắc chắn là đồi vì đều thấp dưới 300 m. Cần xem thêm gì mới biết chắc?","en":"Look at the height chart. Chi says Areas A and B must be hills because both are under 300 m. What else is needed to be sure?"},
          {"vi":"Đất bằng phẳng hay nhô cao đỉnh tròn, sườn thoải","en":"Whether the land is flat or rises with round tops and gentle slopes"},
          [{"vi":"Khu A và Khu B cách nhau bao nhiêu mét","en":"How many metres apart Areas A and B are","loi":{"vi":"Khoảng cách giữa hai nơi không cho biết dáng đất. Thử nhớ lại điểm khác giữa đồi và đồng bằng.","en":"Distance between places does not show land shape. Recall how hills differ from plains."}},
            {"vi":"Không cần thêm vì cứ thấp dưới 300 m là đồi","en":"Nothing else, because any land under 300 m is a hill","loi":{"vi":"Vùng đất thấp có thể không chỉ có một dạng địa hình. Thử nghĩ xem đồng bằng cao hay thấp.","en":"Low land is not always one landform. Think about whether plains are high or low."}},
            {"vi":"Khu C có nhiều cây cối hay ít cây cối hơn","en":"Whether Area C has more or fewer trees","loi":{"vi":"Số cây ở Khu C không giúp phân biệt Khu A và Khu B. Hãy nhìn vào hình dáng mặt đất.","en":"Trees in Area C do not identify Areas A and B. Focus on the shape of the land."}}],
          {"vi":"Cả đồng bằng lẫn đồi đều thấp hơn núi, nên chỉ biết độ cao dưới 300 m chưa đủ. Phải xem đất bằng phẳng (đồng bằng) hay nhô lên đỉnh tròn, sườn thoải (đồi).","en":"Both plains and hills are lower than mountains, so height under 300 m is not enough. You must check if the land is flat or has rounded gentle slopes."},
          {"loai":"cot","donVi":{"vi":"m","en":"m"},"vach":100,"cot":[{"so":100,"nhan":{"vi":"Khu A","en":"Area A"}},{"so":200,"nhan":{"vi":"Khu B","en":"Area B"}},{"so":800,"nhan":{"vi":"Khu C","en":"Area C"}}],"alt":{"vi":"Biểu đồ cột độ cao ba khu: Khu A 100 m, Khu B 200 m, Khu C 800 m.","en":"Bar chart of heights of three areas: Area A 100 m, Area B 200 m, Area C 800 m."}}),
        q("s3-pn-fair-tt3", "s3-plant-needs", 2,
          {"vi":"Nhìn bảng thí nghiệm trồng đậu giả sử. Bạn Khánh chỉ so sánh Chậu 1 với Chậu 2 để rút kết luận. Khánh đang muốn kiểm tra cây cần gì?","en":"Look at the bean plant table. Khanh compares only Pot 1 and Pot 2 to draw a conclusion. What is Khanh testing?"},
          {"vi":"Cây có cần đủ nước không","en":"Whether plants need enough water"},
          [{"vi":"Cây có cần ánh sáng không","en":"Whether plants need sunlight","loi":{"vi":"Thử dóng từng cột của Chậu 1 và Chậu 2 xem hai chậu có khác nhau về ánh sáng không.","en":"Check each column for Pot 1 and Pot 2 to see if they differ in sunlight."}},
            {"vi":"Cây có cần đất trồng không","en":"Whether plants need soil","loi":{"vi":"Thử đối chiếu cột Đất của Chậu 1 và Chậu 2 xem điều kiện nào giống, điều kiện nào khác.","en":"Compare the Soil column for Pot 1 and Pot 2 to see what is the same or different."}},
            {"vi":"Cây có cần cả nắng lẫn đất không","en":"Whether plants need both light and soil","loi":{"vi":"Phép thử công bằng chỉ đổi một điều kiện. Hãy tìm đúng một cột khác nhau giữa Chậu 1 và 2.","en":"A fair test changes only one condition. Find the single column that differs between Pots 1 and 2."}}],
          {"vi":"Chậu 1 và Chậu 2 cùng đặt ngoài nắng và cùng trồng trong đất, chỉ khác nhau ở lượng nước (đủ và ít). Vậy Khánh đang kiểm tra nhu cầu nước của cây.","en":"Pots 1 and 2 have the same sunlight and soil, differing only in water (enough vs little). So Khanh is testing whether plants need water."},
          {"loai":"bang","cot":[{"vi":"Chậu","en":"Pot"},{"vi":"Nắng","en":"Light"},{"vi":"Nước","en":"Water"},{"vi":"Đất","en":"Soil"}],"hang":[["1",{"vi":"Có","en":"Yes"},{"vi":"Đủ","en":"Full"},{"vi":"Đất","en":"Soil"}],["2",{"vi":"Có","en":"Yes"},{"vi":"Ít","en":"Low"},{"vi":"Đất","en":"Soil"}],["3",{"vi":"Tối","en":"Dark"},{"vi":"Đủ","en":"Full"},{"vi":"Bông","en":"Pad"}]],"alt":{"vi":"Bảng ba chậu đậu: Chậu 1 nắng, đủ nước, đất; Chậu 2 nắng, ít nước, đất; Chậu 3 tối, đủ nước, bông.","en":"Table of three bean pots: Pot 1 light, full water, soil; Pot 2 light, low water, soil; Pot 3 dark, full water, pad."}}),
        q("s3-pn-fair-tt4", "s3-plant-needs", 0,
          {"vi":"Quân muốn thử xem đất ngập nước có hại rễ cây không: Chậu 1 đất ẩm đặt ngoài nắng, Chậu 2 đất ngập nước đặt trong phòng tối. Cần sửa gì để công bằng?","en":"Quan tests if waterlogged soil harms roots: Pot 1 has moist soil in sunlight, Pot 2 has flooded soil in a dark room. How to make it fair?"},
          {"vi":"Đặt cả hai chậu cùng ở ngoài nắng như nhau","en":"Place both pots in the same sunlight"},
          [{"vi":"Đổ thêm nước ngập đầy cả Chậu 1 lẫn Chậu 2","en":"Flood both Pot 1 and Pot 2 with water","loi":{"vi":"Nếu hai chậu giống hệt nhau về nước thì không còn thứ cần thử. Hãy xem điều kiện nào đang bị đổi thừa.","en":"If both pots have flooded soil, you cannot test waterlogging. Check which extra condition changed."}},
            {"vi":"Thay đất ở Chậu 2 bằng bông ướt cho dễ nhìn","en":"Replace the soil in Pot 2 with wet cotton","loi":{"vi":"Đổi thêm loại đất sẽ làm hai chậu khác nhau nhiều thứ hơn nữa. Chỉ nên giữ khác đúng một điều kiện.","en":"Changing soil too adds another difference. A fair test must keep all other conditions the same."}},
            {"vi":"Giữ nguyên vì cây ngập nước cần để chỗ tối","en":"Keep it as is because flooded plants belong in the dark","loi":{"vi":"Nếu Chậu 2 yếu đi, ta không biết do ngập nước hay do thiếu nắng. Hãy đếm số điều kiện đang khác nhau.","en":"If Pot 2 weakens, you will not know if flooding or darkness caused it. Count how many factors differ."}}],
          {"vi":"Hai chậu đang khác cả lượng nước lẫn ánh sáng. Muốn thử công bằng tác hại của đất ngập nước, cần đặt cả hai chậu cùng ngoài nắng như nhau.","en":"The two pots differ in both water and light. To test waterlogging fairly, place both pots in the same sunlight."}),
        q("s3-pn-table-tt3", "s3-plant-needs", 3,
          {"vi":"Thước đo chiều cao giả sử của cây rau cải vào ngày 8. Biết từ ngày 4 đến ngày 8 cây cao thêm 5 cm. Ngày 4 cây cao mấy cm?","en":"The ruler shows a mustard plant's height on day 8. It grew 5 cm from day 4 to day 8. How tall was it on day 4?"},
          {"vi":"6 cm","en":"6 cm"},
          [{"vi":"11 cm","en":"11 cm","loi":{"vi":"Số này là chiều cao ở ngày 8. Thử đếm lùi từ vạch trên thước đi phần cây đã lớn thêm.","en":"That is the height on day 8. Count back on the ruler by the amount it grew."}},
            {"vi":"5 cm","en":"5 cm","loi":{"vi":"Số này mới là phần cây cao thêm. Thử lấy 5 cm cộng thêm 5 cm xem có khớp vạch thước không.","en":"That is only the growth amount. Add 5 cm to 5 cm and see if it matches the ruler."}},
            {"vi":"16 cm","en":"16 cm","loi":{"vi":"Ngày 4 cây phải thấp hơn ngày 8 chứ không cao hơn. Thử đối chiếu lại chiều cao trên thước.","en":"On day 4 the plant must be shorter than on day 8. Check the height on the ruler again."}}],
          {"vi":"Trên thước, ngày 8 cây cao 11 cm. Từ ngày 4 đến ngày 8 cây cao thêm 5 cm nên ngày 4 cây cao 11 − 5 = 6 cm.","en":"On the ruler, the plant is 11 cm tall on day 8. Since it grew 5 cm since day 4, on day 4 it was 11 − 5 = 6 cm."},
          {"loai":"thuoc","dai":12,"tu":0,"den":11,"nhan":{"vi":"Cây ngày 8","en":"Day 8 plant"},"alt":{"vi":"Thước cm dài 12 cm đo cây rau cải ngày 8 từ vạch 0 đến vạch 11 cm.","en":"A 12 cm ruler measuring the day 8 mustard plant from 0 to 11 cm."}}),
        q("s3-pn-table-tt4", "s3-plant-needs", 1,
          {"vi":"Nhìn bảng bốn chậu đậu giả sử sau 7 ngày. Nam nhìn số 18 cm rồi bảo Chậu A khoẻ nhất. Nhận xét của Nam đúng hay sai?","en":"Look at the table of four bean pots after 7 days. Nam sees 18 cm and says Pot A is the healthiest. Is Nam right?"},
          {"vi":"Sai, Chậu B lá xanh và thân mập mới khoẻ hơn","en":"No, Pot B has green leaves and a thick stem"},
          [{"vi":"Đúng, vì Chậu A cao hơn mọi chậu còn lại","en":"Yes, because Pot A is taller than all other pots","loi":{"vi":"Chỉ nhìn cột chiều cao dễ nhầm cây vống. Hãy đọc thêm hai cột Lá và Thân trong bảng.","en":"Looking only at height can confuse a weak stretched plant. Read the Leaf and Stem columns too."}},
            {"vi":"Sai, Chậu C thấp nhất nên chắc chắn khoẻ nhất","en":"No, Pot C is shortest so it must be healthiest","loi":{"vi":"Cây thấp chưa chắc đã khoẻ. Hãy xem tình trạng lá và thân của từng chậu trong bảng.","en":"A short plant is not always healthy. Check the leaves and stems of each pot in the table."}},
            {"vi":"Đúng, vì lá vàng cho thấy cây lớn rất nhanh","en":"Yes, because yellow leaves show fast healthy growth","loi":{"vi":"Cây vống trong tối thường cao mảnh và lá vàng. Thử so đặc điểm của từng chậu để chọn cây khoẻ.","en":"Plants in the dark grow tall, thin, and yellow. Compare all columns to find the healthy pot."}}],
          {"vi":"Chậu A cao 18 cm nhưng lá vàng, thân mảnh (cây vống yếu). Chậu B tuy 14 cm nhưng lá xanh, thân mập nên khoẻ hơn.","en":"Pot A is 18 cm tall but has yellow leaves and a thin stem (weak). Pot B is 14 cm with green leaves and a thick stem, so it is healthier."},
          {"loai":"bang","cot":[{"vi":"Chậu","en":"Pot"},{"vi":"Cao","en":"Tall"},{"vi":"Lá","en":"Leaf"},{"vi":"Thân","en":"Stem"}],"hang":[["A","18 cm",{"vi":"Vàng","en":"Yellow"},{"vi":"Mảnh","en":"Thin"}],["B","14 cm",{"vi":"Xanh","en":"Green"},{"vi":"Mập","en":"Thick"}],["C","9 cm",{"vi":"Héo","en":"Dry"},{"vi":"Mảnh","en":"Thin"}],["D","16 cm",{"vi":"Vàng","en":"Yellow"},{"vi":"Mảnh","en":"Thin"}]],"alt":{"vi":"Bảng bốn chậu đậu: A 18 cm lá vàng thân mảnh; B 14 cm lá xanh thân mập; C 9 cm lá héo thân mảnh; D 16 cm lá vàng thân mảnh.","en":"Table of four bean pots: A 18 cm yellow thin; B 14 cm green thick; C 9 cm dry thin; D 16 cm yellow thin."}}),
        q("s3-pf-diet-tt3", "s3-pet-food", 1,
          {"vi":"Trong ảnh sách khoa học, một loài vật nuôi có răng hàm bản rộng, phẳng để nghiền lá cỏ và không có răng nanh nhọn. Loài đó ăn nhóm thức ăn nào?","en":"In a science book, a farm animal has wide, flat back teeth for grinding grass and no sharp fangs. Which food group does it eat?"},
          {"vi":"Chỉ ăn thực vật như cỏ, rau","en":"Only plants such as grass and leaves"},
          [{"vi":"Chỉ ăn động vật như thịt, cá","en":"Only animals such as meat and fish","loi":{"vi":"Động vật ăn thịt thường cần răng nhọn để xé mồi. Hãy đọc lại hình dáng răng của loài này.","en":"Meat-eaters need sharp teeth to tear food. Reread the shape of this animal's teeth."}},
            {"vi":"Chủ yếu ăn côn trùng như sâu, dế","en":"Mostly insects such as crickets","loi":{"vi":"Sâu, dế nhỏ và mềm hơn cỏ khô nhiều. Thử nghĩ xem mặt răng rộng, phẳng giúp làm việc gì.","en":"Insects are small and much softer than dry grass. Think what a wide, flat tooth surface helps to do."}},
            {"vi":"Vừa ăn thịt cá vừa ăn rau củ","en":"Both meat and vegetables","loi":{"vi":"Con vật ăn cả hai thường có cả răng nhọn. Hãy đọc lại hình dáng răng của loài này.","en":"Animals that eat both often have some pointed teeth too. Reread the shape of these teeth."}}],
          {"vi":"Răng hàm rộng, phẳng giúp nghiền nhỏ cỏ lá. Cấu tạo răng này phù hợp với động vật ăn thực vật (như thỏ).","en":"Wide, flat back teeth grind grass and leaves. This tooth structure belongs to plant-eating animals (like rabbits)."}),
        q("s3-pf-diet-tt4", "s3-pet-food", 3,
          {"vi":"Nhìn bảng bốn món có sẵn trong bếp. Cần chọn món vừa hợp với mèo vừa an toàn cho sức khoẻ. Con chọn món nào?","en":"Look at the table of four kitchen items. Choose one that suits a cat and is safe for its health."},
          {"vi":"Hạt cho mèo (nhạt)","en":"Cat kibble (unsalted)"},
          [{"vi":"Cá kho mặn (đồ người)","en":"Salty braised fish","loi":{"vi":"Món này có cá nhưng hãy kiểm tra thêm cột Vị xem có an toàn cho mèo không.","en":"This has fish, but check the Taste column to see if it is safe for cats."}},
            {"vi":"Cỏ khô (nhạt)","en":"Dry hay (unsalted)","loi":{"vi":"Món này nhạt nhưng hợp với thỏ hơn. Hãy kiểm tra xem mèo thuộc nhóm ăn gì.","en":"This is unsalted, but it suits rabbits. Check which food group cats belong to."}},
            {"vi":"Sô-cô-la (ngọt)","en":"Chocolate (sweet)","loi":{"vi":"Món ngọt này có thể gây ngộ độc cho mèo. Hãy chọn món vừa hợp loài vừa an toàn.","en":"This sweet item can poison cats. Pick an item that is both suitable and safe."}}],
          {"vi":"Mèo ăn động vật và cần tránh sô-cô-la, đồ mặn. Hạt dành riêng cho mèo vừa hợp khẩu phần vừa nhạt, an toàn.","en":"Cats are meat-eaters and must avoid chocolate and salty foods. Unsalted cat kibble is both suitable and safe."},
          {"loai":"bang","cot":[{"vi":"Món ăn","en":"Food"},{"vi":"Loại","en":"Type"},{"vi":"Vị","en":"Taste"}],"hang":[[{"vi":"Cỏ khô","en":"Dry hay"},{"vi":"Cỏ lá","en":"Plant"},{"vi":"Nhạt","en":"Plain"}],[{"vi":"Cá kho","en":"Fish"},{"vi":"Cá thịt","en":"Meat"},{"vi":"Mặn","en":"Salty"}],[{"vi":"Sô-cô-la","en":"Choco"},{"vi":"Kẹo","en":"Candy"},{"vi":"Ngọt","en":"Sweet"}],[{"vi":"Hạt mèo","en":"Kibble"},{"vi":"Hạt riêng","en":"Pet food"},{"vi":"Nhạt","en":"Plain"}]],"alt":{"vi":"Bảng bốn món ăn: Cỏ khô (cỏ lá, nhạt), Cá kho (cá thịt, mặn), Sô-cô-la (kẹo, ngọt), Hạt mèo (hạt riêng, nhạt).","en":"Table of four foods: Dry hay (plant, plain), Fish (meat, salty), Choco (candy, sweet), Kibble (pet food, plain)."}}),
        q("s3-pf-grams-tt3", "s3-pet-food", 0,
          {"vi":"Bạn Tú đổ một phần túi hạt 1 kg vào hộp cho chó ăn, trong túi còn lại 350 g (giả sử). Phần đổ ra chia đều 5 bữa. Mỗi bữa mấy gam?","en":"Tu pours part of a 1 kg bag of dog kibble into a box, leaving 350 g in the bag. The poured part makes 5 equal meals. How many grams per meal?"},
          {"vi":"130 g","en":"130 g"},
          [{"vi":"70 g","en":"70 g","loi":{"vi":"Số này tính từ phần còn lại trong túi. Thử nhân 70 g với 5 bữa rồi cộng 350 g xem có đủ 1 kg không.","en":"This uses the leftover amount. Multiply 70 g by 5 and add 350 g to see if it equals 1 kg."}},
            {"vi":"200 g","en":"200 g","loi":{"vi":"Cách này chia cả túi 1 kg mà chưa trừ phần còn lại. Thử nhân 200 g với 5 bữa rồi đối chiếu.","en":"This divides the whole 1 kg without removing what is left. Multiply 200 g by 5 to check."}},
            {"vi":"650 g","en":"650 g","loi":{"vi":"Số này là cả phần hạt đã đổ ra hộp, chưa chia 5 bữa. Thử lấy 650 g nhân 5 xem có hợp lí không.","en":"That is the total poured out, not one meal. Check if 5 meals of 650 g fit in 1 kg."}}],
          {"vi":"Đổi 1 kg = 1 000 g. Phần hạt đổ vào hộp là 1 000 − 350 = 650 g. Chia đều 5 bữa, mỗi bữa có 650 : 5 = 130 g.","en":"1 kg = 1 000 g. The poured kibble is 1 000 − 350 = 650 g. Divided into 5 equal meals: 650 ÷ 5 = 130 g per meal."}),
        q("s3-pf-grams-tt4", "s3-pet-food", 2,
          {"vi":"Nhìn biểu đồ lượng thức ăn giả sử mỗi ngày. Lan nói túi 1 kg đủ cho cả mèo và thỏ ăn trong 5 ngày. Lan nói đúng hay sai?","en":"Look at the daily pet food chart. Lan says a 1 kg bag is enough for both the cat and the rabbit for 5 days. Is Lan right?"},
          {"vi":"Sai, cả hai con ăn 5 ngày cần 1 250 g nên thiếu","en":"No, both pets need 1 250 g for 5 days, so it is short"},
          [{"vi":"Đúng, vì cả hai con ăn 5 ngày chỉ hết 750 g","en":"Yes, because both pets eat only 750 g in 5 days","loi":{"vi":"Số này mới tính cho một con trong 5 ngày. Thử cộng khẩu phần cả mèo và thỏ trong 1 ngày trước.","en":"That counts only one pet for 5 days. First add the daily amounts for both the cat and the rabbit."}},
            {"vi":"Đúng, vì cả hai con ăn 5 ngày hết đúng 1 000 g","en":"Yes, because both pets eat exactly 1 000 g in 5 days","loi":{"vi":"Thử đọc lại cột của mèo và thỏ trên biểu đồ rồi tính tổng cho 1 ngày, sau đó tính 5 ngày.","en":"Read the bars for the cat and rabbit again, find the 1-day total, then check 5 days."}},
            {"vi":"Sai, vì 1 kg chỉ bằng 100 g nên không đủ 1 ngày","en":"No, because 1 kg equals only 100 g, not enough for 1 day","loi":{"vi":"Kiểm tra lại xem 1 kg đổi ra được bao nhiêu gam trước khi so sánh với lượng thức ăn.","en":"Check how many grams are in 1 kg before comparing with the food amount."}}],
          {"vi":"Mỗi ngày mèo và thỏ ăn 100 + 150 = 250 g. Trong 5 ngày cần 250 × 5 = 1 250 g, lớn hơn 1 kg (1 000 g) nên không đủ.","en":"Each day the cat and rabbit eat 100 + 150 = 250 g. In 5 days they need 250 × 5 = 1 250 g, which is more than 1 kg (1 000 g)."},
          {"loai":"cot","donVi":{"vi":"g","en":"g"},"vach":50,"cot":[{"so":100,"nhan":{"vi":"Mèo","en":"Cat"}},{"so":50,"nhan":{"vi":"Rùa","en":"Turtle"}},{"so":150,"nhan":{"vi":"Thỏ","en":"Rabbit"}}],"alt":{"vi":"Biểu đồ cột lượng thức ăn mỗi ngày: Mèo 100 g, Rùa 50 g, Thỏ 150 g.","en":"Bar chart of daily pet food: Cat 100 g, Turtle 50 g, Rabbit 150 g."}}),
        q("s3-tw-convert-tt3", "s3-tap-water", 2,
          {"vi":"Bình tưới có 2 lít nước. Tưới đều 3 chậu hoa giống nhau xong, trong bình còn 800 ml (giả sử). Mỗi chậu được tưới bao nhiêu mi-li-lít?","en":"A watering can holds 2 litres of water. After watering 3 identical pots equally, 800 ml is left. How many millilitres did each pot get?"},
          {"vi":"400 ml","en":"400 ml"},
          [{"vi":"1 200 ml","en":"1 200 ml","loi":{"vi":"Số này là nước của cả ba chậu. Thử xem mỗi chậu nhận chừng ấy thì cần mấy lít.","en":"This is the water for all three pots. If each pot got this much, how many litres would you need?"}},
            {"vi":"800 ml","en":"800 ml","loi":{"vi":"Số này là nước còn trong bình. Thử tìm phần nước đã rời khỏi bình trước.","en":"This is the water still in the can. First find how much water left the can."}},
            {"vi":"300 ml","en":"300 ml","loi":{"vi":"Thử tính nước của 3 chậu rồi cộng phần còn trong bình, xem đã đủ 2 lít chưa.","en":"Find the water for 3 pots, add what is left in the can, and see if it makes 2 litres."}}],
          {"vi":"Đổi 2 lít = 2 000 ml. Nước đã tưới là 2 000 − 800 = 1 200 ml. Mỗi chậu nhận 1 200 : 3 = 400 ml.","en":"2 litres = 2 000 ml. The pots got 2 000 − 800 = 1 200 ml. Each pot got 1 200 ÷ 3 = 400 ml."}),
        q("s3-tw-convert-tt4", "s3-tap-water", 0,
          {"vi":"Nhìn bảng sức chứa giả sử bốn đồ đựng. Bác bảo vệ cần đong đúng 1 lít 500 ml nước bằng cách múc đúng 3 lần đầy một loại đồ đựng. Bác chọn loại nào?","en":"Look at the table of four containers. The janitor needs exactly 1 litre 500 ml by filling one container 3 full times. Which container should be used?"},
          {"vi":"Bình nhỡ (500 ml)","en":"Medium jug (500 ml)"},
          [{"vi":"Ca nhỏ (300 ml)","en":"Small mug (300 ml)","loi":{"vi":"Thử múc 3 lần đầy ca nhỏ rồi so tổng số ml với 1 lít 500 ml.","en":"Try filling the small mug 3 times and compare the total with 1 litre 500 ml."}},
            {"vi":"Xô xanh (2 lít)","en":"Blue bucket (2 l)","loi":{"vi":"Mới 1 lần đầy xô xanh đã nhiều hơn 1 lít 500 ml. Thử đổi 1 lít 500 ml sang ml trước.","en":"Even 1 full blue bucket is more than 1 litre 500 ml. Convert 1 litre 500 ml to ml first."}},
            {"vi":"Ca lớn (600 ml)","en":"Large mug (600 ml)","loi":{"vi":"Thử tính 3 lần đầy ca 600 ml rồi so xem có khớp đúng 1 500 ml không.","en":"Find the total of 3 full 600 ml mugs and check if it matches 1 500 ml."}}],
          {"vi":"Đổi 1 lít 500 ml = 1 500 ml. Múc 3 lần đầy bình 500 ml được 500 × 3 = 1 500 ml, vừa khớp lượng nước cần đong.","en":"1 litre 500 ml = 1 500 ml. Filling the 500 ml jug 3 times gives 500 × 3 = 1 500 ml, an exact match."},
          {"loai":"bang","cot":[{"vi":"Đồ đựng","en":"Container"},{"vi":"Sức chứa","en":"Capacity"}],"hang":[[{"vi":"Ca nhỏ","en":"Small mug"},"300 ml"],[{"vi":"Bình nhỡ","en":"Medium jug"},"500 ml"],[{"vi":"Ca lớn","en":"Large mug"},"600 ml"],[{"vi":"Xô xanh","en":"Blue bucket"},{"vi":"2 lít","en":"2 litres"}]],"alt":{"vi":"Bảng sức chứa bốn đồ đựng: Ca nhỏ 300 ml, Bình nhỡ 500 ml, Ca lớn 600 ml, Xô xanh 2 lít.","en":"Table of four container capacities: Small mug 300 ml, Medium jug 500 ml, Large mug 600 ml, Blue bucket 2 litres."}}),
        q("s3-tw-save-tt3", "s3-tap-water", 3,
          {"vi":"Một tuần (7 ngày) cả nhà đổi sang tắt vòi lúc xoa xà phòng rửa bát nên tiết kiệm được 63 lít nước (giả sử). Trung bình mỗi ngày tiết kiệm mấy lít?","en":"In one week (7 days), a family saves 63 litres of water by turning off the tap while soaping dishes. How many litres do they save per day?"},
          {"vi":"9 lít","en":"9 litres"},
          [{"vi":"7 lít","en":"7 litres","loi":{"vi":"Thử lấy 7 lít nhân với 7 ngày xem tổng có ra 63 lít không.","en":"Try multiplying 7 litres by 7 days to see if it reaches 63 litres."}},
            {"vi":"56 lít","en":"56 litres","loi":{"vi":"Cách này bớt 7 khỏi 63. Thử nghĩ nếu mỗi ngày bớt 56 lít thì 7 ngày sẽ lớn tới mức nào.","en":"This subtracted 7 from 63. Check how huge 7 days of 56 litres would be."}},
            {"vi":"8 lít","en":"8 litres","loi":{"vi":"Thử nhân ngược 8 lít với 7 ngày rồi so với số 63 lít trong đề.","en":"Multiply 8 litres by 7 days and compare with the 63 litres in the problem."}}],
          {"vi":"Một tuần có 7 ngày, tiết kiệm đều 63 lít nên mỗi ngày tiết kiệm 63 : 7 = 9 lít nước sạch.","en":"A week has 7 days, so saving 63 litres in total means saving 63 ÷ 7 = 9 litres per day."}),
        q("s3-tw-save-tt4", "s3-tap-water", 1,
          {"vi":"An muốn thử xem rửa rau bằng chậu có ít tốn nước hơn mở vòi chảy thẳng không: An rửa 1 bó rau bằng chậu, rồi rửa 3 bó rau dưới vòi chảy. Cần sửa gì để công bằng?","en":"An tests if washing greens in a basin uses less water than a running tap: An washes 1 bunch in a basin and 3 bunches under the tap. How to make it fair?"},
          {"vi":"Rửa cùng số lượng rau như nhau cho cả hai cách","en":"Wash the same number of bunches for both methods"},
          [{"vi":"Dùng chậu rửa cả hai lần để khỏi phải mở vòi chảy","en":"Use the basin both times instead of the running tap","loi":{"vi":"Nếu hai lần đều dùng chậu thì không so được hai cách rửa. Hãy tìm điều kiện đang khác nhau ngoài cách rửa.","en":"Using the basin both times stops comparing the two methods. Find the other factor that changed."}},
            {"vi":"Giữ nguyên vì 3 bó rau thì cần nhiều nước hơn là đúng rồi","en":"Keep it as is because 3 bunches naturally need more water","loi":{"vi":"Chính vì 3 bó cần nhiều nước hơn nên kết quả sẽ không công bằng. Hãy chỉnh lượng rau hai bên.","en":"Because 3 bunches need more water, the comparison is unfair. Adjust the amount of greens."}},
            {"vi":"Rửa 1 bó bằng chậu nhỏ và 3 bó bằng chậu lớn","en":"Wash 1 bunch in a small basin and 3 in a large basin","loi":{"vi":"Cách này vẫn rửa số bó rau khác nhau và bỏ mất vòi chảy. Hãy chỉ giữ khác đúng cách rửa.","en":"This still uses different amounts and drops the tap. Change only the washing method."}}],
          {"vi":"Muốn so lượng nước của hai cách rửa thật công bằng, phải giữ nguyên số lượng rau (ví dụ cùng rửa 1 bó) và chỉ đổi cách rửa.","en":"To compare water use fairly, keep the amount of greens the same (such as 1 bunch each) and change only the washing method."})
      ]
    },
    {
      id: "tnxh3-hb-an-toan-sach-se", title: {"vi":"TNXH 3 · Hai bước: an toàn và sạch sẽ","en":"Science 3 · Two steps: staying safe and clean"}, goal: GOAL,
      levels: [
        lv("s3-fs-hazard", "Nguy cơ cháy trong nhà", "Fire hazards at home"),
        lv("s3-fs-escape", "Thoát nạn khi có khói", "Escaping smoke"),
        lv("s3-hh-mosquito", "Nước đọng và muỗi", "Standing water and mosquitoes"),
        lv("s3-hh-clean", "Phân loại rác, rửa tay", "Sorting rubbish, washing hands"),
        lv("s3-sc-cover", "Che khi hắt hơi", "Covering a sneeze"),
        lv("s3-sc-spread", "Giọt bắn và thông gió", "Droplets and fresh air"),
        lv("s3-ss-safe", "An toàn ở trường", "Staying safe at school"),
        lv("s3-ss-clean", "Giữ vệ sinh ở trường", "Keeping school clean")
      ],
      questions: [
        q("s3-fs-hazard-tt3", "s3-fire-safety", 1,
          {"vi":"Sau khi dập tắt một đám cháy nhỏ, chú cứu hoả thấy ổ cắm điện bị chảy nhựa với 7 phích cắm liền lúc. Nguyên nhân dễ gây cháy là gì?","en":"After putting out a small fire, a firefighter finds a melted power strip with 7 plugs in it at once. What likely caused the fire?"},
          {"vi":"Ổ cắm điện bị quá tải","en":"An overloaded power outlet"},
          [{"vi":"Các phích cắm có nhiều màu khác nhau","en":"The plugs come in different colours","loi":{"vi":"Màu của phích cắm không làm ổ điện nóng lên. Hãy đọc lại dấu hiệu bất thường ở chiếc ổ cắm.","en":"The colour of a plug does not heat an outlet. Reread what was unusual about this outlet."}},
            {"vi":"Do phòng mở cửa sổ quá thoáng gió","en":"The room had an open window with fresh air","loi":{"vi":"Gió thoáng không làm ổ điện nóng chảy. Hãy xem điều bất thường ở chiếc ổ cắm đó.","en":"Fresh air does not melt an outlet. Look closely at what was unusual about the outlet."}},
            {"vi":"Do chậu cây xanh đặt ở góc phòng","en":"A green potted plant in the room corner","loi":{"vi":"Cây xanh không gây cháy ổ cắm. Hãy chú ý tới số lượng phích cắm trên cùng một ổ điện.","en":"A potted plant does not ignite an outlet. Focus on the number of plugs in one outlet."}}],
          {"vi":"Cắm quá nhiều thiết bị vào cùng một ổ điện làm ổ cắm quá tải, nóng lên, chảy nhựa và dễ phát sinh cháy.","en":"Plugging too many devices into one strip overloads the outlet, making it overheat, melt, and catch fire."}),
        q("s3-fs-hazard-tt4", "s3-fire-safety", 3,
          {"vi":"Nhìn bảng cách đặt sách vở giả sử ở bốn góc nhà. Góc nào vừa đặt xa nguồn lửa vừa không cắm quá tải ổ điện?","en":"Look at the table of four study corners. Which corner is both far from fire sources and free from overloaded outlets?"},
          {"vi":"Góc C","en":"Corner C"},
          [{"vi":"Góc A","en":"Corner A","loi":{"vi":"Góc này ổn ở ổ điện nhưng hãy xem lại cột Nguồn lửa để kiểm tra điều kiện thứ nhất.","en":"The outlet is fine here, but check the Fire column for the first condition."}},
            {"vi":"Góc B","en":"Corner B","loi":{"vi":"Góc này xa nguồn lửa nhưng hãy nhìn sang cột Ổ điện xem có an toàn không.","en":"This corner is far from fire, but check the Outlet column to see if it is safe."}},
            {"vi":"Góc D","en":"Corner D","loi":{"vi":"Hãy kiểm tra cả hai cột của góc này xem có thứ gì dễ bén lửa vào sách vở không.","en":"Check both columns for this corner to see if anything could ignite the books."}}],
          {"vi":"Góc C đặt sách xa nguồn lửa và ổ điện chỉ cắm 1 phích nên an toàn. Góc A và D gần bếp hoặc nến; Góc B quá tải 6 phích.","en":"Corner C is far from fire and uses only 1 plug, so it is safe. Corners A and D are near flames; Corner B has 6 plugs."},
          {"loai":"bang","cot":[{"vi":"Góc","en":"Spot"},{"vi":"Nguồn lửa","en":"Fire"},{"vi":"Ổ điện","en":"Outlet"}],"hang":[[{"vi":"Góc A","en":"Spot A"},{"vi":"Gần bếp","en":"Near gas"},{"vi":"1 phích","en":"1 plug"}],[{"vi":"Góc B","en":"Spot B"},{"vi":"Xa bếp","en":"No fire"},{"vi":"6 phích","en":"6 plugs"}],[{"vi":"Góc C","en":"Spot C"},{"vi":"Xa bếp","en":"No fire"},{"vi":"1 phích","en":"1 plug"}],[{"vi":"Góc D","en":"Spot D"},{"vi":"Gần nến","en":"Candle"},{"vi":"2 phích","en":"2 plugs"}]],"alt":{"vi":"Bảng bốn góc đặt sách: Góc A gần bếp, 1 phích; Góc B xa bếp, 6 phích; Góc C xa bếp, 1 phích; Góc D gần nến, 2 phích.","en":"Table of four book spots: Spot A near gas, 1 plug; Spot B no fire, 6 plugs; Spot C no fire, 1 plug; Spot D near candle, 2 plugs."}}),
        q("s3-fs-escape-tt3", "s3-fire-safety", 0,
          {"vi":"Khi chuông báo cháy vang lên, bé Hoa chạm nhẹ mu bàn tay vào cửa phòng thấy cửa nóng nên không mở. Điều đó cho biết ngoài hành lang thế nào?","en":"When the fire alarm rings, Hoa touches the closed door with the back of one hand, feels heat and leaves it shut. What does this show about the hallway?"},
          {"vi":"Ngoài hành lang đang có lửa hoặc khói nóng nguy hiểm","en":"There is dangerous fire or hot smoke in the hallway"},
          [{"vi":"Ngoài hành lang đã an toàn để đi ra ngoài ngay","en":"The hallway is already safe to walk into","loi":{"vi":"Vật ở gần nguồn nóng mới nóng lên. Nếu cửa nóng thì bên kia cửa có an toàn không?","en":"Objects heat up near a heat source. If the door is hot, is the other side safe?"}},
            {"vi":"Thang máy ngoài hành lang đang mở sẵn chờ người","en":"The hallway lift is open and waiting","loi":{"vi":"Độ nóng của cửa không liên quan đến thang máy, và khi cháy không đi thang máy. Hãy nghĩ vì sao cửa nóng.","en":"A hot door is not about lifts, and never use lifts in a fire. Think why the door is hot."}},
            {"vi":"Chuông báo cháy chỉ đang thử nghiệm nên không có lửa","en":"It is only a drill with no real fire outside","loi":{"vi":"Chuông thử nghiệm không làm cánh cửa nóng lên. Hãy ghép dấu hiệu cửa nóng với kiến thức về nhiệt.","en":"A drill does not heat up a door. Connect the hot door clue with what causes heat."}}],
          {"vi":"Cánh cửa nóng chứng tỏ phía ngoài hành lang đang có lửa hoặc khói nóng áp sát. Không mở cửa đó, hãy báo người lớn và tìm cách thoát an toàn.","en":"A hot door means fire or hot smoke is right outside in the hallway. Do not open it; alert an adult and seek a safe way out."}),
        q("s3-fs-escape-tt4", "s3-fire-safety", 2,
          {"vi":"Chuông báo cháy chung cư reo. Nhìn bảng bốn lối xuống tầng trệt (giả sử). Gia đình con nên đi lối nào?","en":"The fire alarm rings in a block of flats. Look at the table of four ways down. Which way should a family take?"},
          {"vi":"Lối C","en":"Route C"},
          [{"vi":"Lối A","en":"Route A","loi":{"vi":"Đây là thang bộ nhưng hãy đọc thêm cột Khói. Khói có hại gì khi đi qua?","en":"This one is stairs, but read the Smoke column too. What does smoke do to people walking through it?"}},
            {"vi":"Lối B","en":"Route B","loi":{"vi":"Lối này không có khói nhưng hãy đọc thêm cột Kiểu. Khi cháy, điện có thể ra sao?","en":"This one has no smoke, but read the Type column too. What can happen to the power in a fire?"}},
            {"vi":"Lối D","en":"Route D","loi":{"vi":"Hãy đọc cả hai cột Kiểu và Khói của lối này rồi mới chọn.","en":"Read both the Type and Smoke columns for this route before choosing."}}],
          {"vi":"Khi có cháy, đi thang bộ và tránh chỗ có khói. Thang máy có thể mất điện và kẹt lại. Chỉ Lối C đạt cả hai điều.","en":"In a fire, use the stairs and keep away from smoke. A lift can lose power and get stuck. Only Route C meets both rules."},
          {"loai":"bang","cot":[{"vi":"Lối","en":"Route"},{"vi":"Kiểu","en":"Type"},{"vi":"Khói","en":"Smoke"}],"hang":[[{"vi":"Lối A","en":"Route A"},{"vi":"Thang bộ","en":"Stairs"},{"vi":"Có khói","en":"Smoky"}],[{"vi":"Lối B","en":"Route B"},{"vi":"Thang máy","en":"Lift"},{"vi":"Không","en":"None"}],[{"vi":"Lối C","en":"Route C"},{"vi":"Thang bộ","en":"Stairs"},{"vi":"Không","en":"None"}],[{"vi":"Lối D","en":"Route D"},{"vi":"Thang máy","en":"Lift"},{"vi":"Có khói","en":"Smoky"}]],"alt":{"vi":"Bảng bốn lối: A thang bộ, có khói; B thang máy, không khói; C thang bộ, không khói; D thang máy, có khói.","en":"Four routes: A stairs, smoky; B lift, no smoke; C stairs, no smoke; D lift, smoky."}}),
        q("s3-hh-mosquito-tt3", "s3-home-hygiene", 2,
          {"vi":"Sân nhà bạn Dũng quét rất sạch, không có rác bẩn nhưng gần đây vẫn có nhiều muỗi vằn bay vào nhà. Quanh sân dễ đang có gì?","en":"Dung's yard is swept clean with no rubbish, yet many striped mosquitoes still fly indoors. What is likely sitting in the yard?"},
          {"vi":"Xô, chậu hoặc vật chứa đang đọng nước mưa trong","en":"Buckets, trays, or containers holding clear rainwater"},
          [{"vi":"Nền sân xi măng khô ráo dưới ánh nắng","en":"Dry concrete ground under bright sunlight","loi":{"vi":"Nền khô không phải nơi muỗi đẻ trứng. Hãy nghĩ xem giai đoạn lăng quăng cần môi trường nào.","en":"Dry ground cannot hatch larvae. Think about what environment mosquito eggs and larvae need."}},
            {"vi":"Những chiếc xô nhựa đã được úp ngược gọn gàng","en":"Plastic buckets neatly turned upside down","loi":{"vi":"Xô úp ngược không giữ nước bên trong. Hãy tìm nguyên nhân tạo ra chỗ cho muỗi đẻ trứng.","en":"Upside-down buckets cannot hold water. Look for what gives mosquitoes a place to lay eggs."}},
            {"vi":"Thùng rác có nắp đậy kín đặt ở góc sân","en":"A tightly covered rubbish bin in the corner","loi":{"vi":"Thùng rác đậy kín giúp giữ sạch sân. Hãy nhớ lại nơi muỗi vằn thích đẻ trứng quanh nhà.","en":"A closed bin keeps the yard clean. Recall where striped mosquitoes prefer to lay eggs."}}],
          {"vi":"Muỗi vằn thích đẻ trứng trong nước đọng quanh nhà, kể cả nước mưa rất trong ở xô, chậu, khay cây hay lốp xe cũ.","en":"Striped mosquitoes lay eggs in standing water around the home, even clear rainwater in buckets, trays, or old tyres."}),
        q("s3-hh-mosquito-tt4", "s3-home-hygiene", 0,
          {"vi":"Sơ đồ bốn bước dọn sân sau cơn mưa có một bước khiến nước lại đọng thành chỗ muỗi đẻ. Bước nào sai và cần sửa thế nào?","en":"This four-step yard cleanup chart after rain has one mistake that lets water collect again. Which step is wrong and how to fix it?"},
          {"vi":"Bước 3 sai, phải úp ngược xô chậu sau khi đổ nước","en":"Step 3 is wrong; turn buckets upside down after emptying"},
          [{"vi":"Bước 1 sai, chỉ cần kiểm tra sân khi thấy nước đục","en":"Step 1 is wrong; only check when water looks muddy","loi":{"vi":"Muỗi vằn đẻ cả ở nước trong sau mưa. Hãy đọc từng ô xem ô nào khiến xô hứng lại nước mưa.","en":"Mosquitoes lay eggs in clear rainwater too. Read each box to see which one lets rain collect again."}},
            {"vi":"Bước 2 sai, nên giữ nước mưa trong xô để tưới cây sau","en":"Step 2 is wrong; leave rainwater open in buckets for later","loi":{"vi":"Đổ nước đọng ở đồ không dùng là việc đúng. Hãy xem lại ô nào tạo chỗ chứa nước mới.","en":"Emptying unused standing water is right. Check which box lets buckets catch rain again."}},
            {"vi":"Bước 4 sai, chỉ dọn xô chậu thì không cần rửa tay","en":"Step 4 is wrong; washing hands is not needed after yard work","loi":{"vi":"Rửa tay xà phòng sau khi dọn sân luôn cần thiết. Hãy tìm bước khiến xô vẫn hứng nước mưa.","en":"Washing hands after cleaning is always needed. Look for the step that leaves buckets open to rain."}}],
          {"vi":"Nếu để ngửa xô ngoài trời, trận mưa sau nước sẽ lại đọng làm chỗ cho muỗi đẻ trứng. Cần úp ngược xô chậu sau khi đổ hết nước.","en":"Leaving buckets upright outdoors lets the next rain pool inside for mosquitoes. Turn buckets upside down after emptying them."},
          {"loai":"day","o":[{"vi":"1. Kiểm tra xô chậu sau mưa","en":"1. Check buckets after rain"},{"vi":"2. Đổ hết nước mưa đọng","en":"2. Empty standing rainwater"},{"vi":"3. Xếp ngửa xô ngoài sân","en":"3. Leave buckets upright outside"},{"vi":"4. Rửa tay với xà phòng","en":"4. Wash hands with soap"}],"alt":{"vi":"Sơ đồ 4 bước: 1. Kiểm tra xô chậu sau mưa; 2. Đổ hết nước mưa đọng; 3. Xếp ngửa xô ngoài sân; 4. Rửa tay với xà phòng.","en":"4-step chart: 1. Check buckets after rain; 2. Empty standing rainwater; 3. Leave buckets upright outside; 4. Wash hands with soap."}}),
        q("s3-hh-clean-tt3", "s3-home-hygiene", 3,
          {"vi":"Cô lao công báo thùng rác tái chế của tổ có một món bỏ nhầm thùng. Nhìn bảng bốn món trong thùng, món nào cần lấy ra bỏ sang nhóm rác khác?","en":"The cleaner says one item was placed in the recycling bin by mistake. Look at the table: which item belongs in general waste?"},
          {"vi":"Hộp xốp dính dầu","en":"Oily foam box"},
          [{"vi":"Chai nhựa sạch","en":"Clean bottle","loi":{"vi":"Chai nhựa đã rửa sạch thuộc nhóm có thể tái chế. Hãy xem cột Tình trạng của từng món trong bảng.","en":"A clean plastic bottle can be recycled. Check the Condition column for each item."}},
            {"vi":"Lon nước khô","en":"Dry soda can","loi":{"vi":"Lon kim loại sạch tái chế được. Hãy kiểm tra món nào bị dính bẩn không tái chế được.","en":"Clean metal cans are recyclable. Look for the dirty item that cannot be recycled."}},
            {"vi":"Giấy báo khô","en":"Dry newspaper","loi":{"vi":"Giấy báo khô bỏ vào thùng tái chế là đúng. Hãy so lại với món còn dính dầu mỡ.","en":"Dry newspaper belongs in recycling. Compare it with the item stained with grease."}}],
          {"vi":"Chai nhựa sạch, lon khô và giấy báo khô đều thuộc rác tái chế. Hộp xốp dính dầu mỡ không tái chế được nên phải bỏ vào thùng rác khác.","en":"Clean bottles, dry cans, and dry newspapers are recyclable. An oily foam box cannot be recycled and belongs in general waste."},
          {"loai":"bang","cot":[{"vi":"Món đồ","en":"Item"},{"vi":"Tình trạng","en":"State"}],"hang":[[{"vi":"Chai nhựa","en":"Plastic bottle"},{"vi":"Đã rửa sạch","en":"Washed clean"}],[{"vi":"Lon nước","en":"Soda can"},{"vi":"Đã tráng khô","en":"Rinsed dry"}],[{"vi":"Giấy báo","en":"Newspaper"},{"vi":"Khô, gọn","en":"Dry, neat"}],[{"vi":"Hộp xốp","en":"Foam box"},{"vi":"Dính dầu mỡ","en":"Greasy, oily"}]],"alt":{"vi":"Bảng bốn món trong thùng tái chế: Chai nhựa đã rửa sạch, Lon nước đã tráng khô, Giấy báo khô gọn, Hộp xốp dính dầu mỡ.","en":"Table of four items in the recycling bin: Plastic bottle washed clean, Soda can rinsed dry, Newspaper dry neat, Foam box greasy oily."}}),
        q("s3-hh-clean-tt4", "s3-home-hygiene", 1,
          {"vi":"Quét sân và bỏ rác xong, bạn Bảo nhìn hai bàn tay rồi nói: \"Tay tớ không dính bùn đất nên sạch rồi, ăn bánh luôn được.\" Bảo nói đúng hay sai?","en":"After sweeping the yard and tossing rubbish, Bao looks at both hands and says, 'No mud on them, so they are clean enough to eat.' Is Bao right?"},
          {"vi":"Sai, vi khuẩn rất nhỏ không thấy nên vẫn cần rửa xà phòng","en":"No, invisible germs require soap"},
          [{"vi":"Đúng, chỉ khi thấy vết bẩn rõ trên tay mới cần rửa xà phòng","en":"Yes, soap is only needed when dirt is visible on hands","loi":{"vi":"Mắt thường có nhìn thấy vi khuẩn bám trên tay không? Hãy nhớ lại bài về vi khuẩn và rửa tay.","en":"Can our eyes see germs on our hands? Think back to what you learned about germs."}},
            {"vi":"Đúng, chỉ cần vỗ hai bàn tay cho hết bụi rồi cầm bánh ăn","en":"Yes, clapping off dust is enough before eating a snack","loi":{"vi":"Vỗ tay chỉ làm rơi hạt bụi lớn. Hãy nghĩ xem thứ nhỏ hơn bụi có rơi hết được không.","en":"Clapping only shakes off big dust specks. Think whether tiny germs come off that way."}},
            {"vi":"Sai, chỉ cần lau tay vào khăn khô là hết sạch mọi vi khuẩn","en":"No, wiping hands on a dry towel removes all germs","loi":{"vi":"Khăn khô không rửa trôi vi khuẩn được. Hãy chọn cách làm sạch tay đúng sau khi đổ rác.","en":"A dry towel does not wash germs away. Choose the proper way to clean hands after chores."}}],
          {"vi":"Vi khuẩn rất nhỏ, mắt thường không nhìn thấy. Sau khi quét sân và bỏ rác, phải rửa tay bằng xà phòng và nước sạch để vi khuẩn không vào bụng.","en":"Germs are too tiny to see. After sweeping and handling rubbish, washing hands with soap and clean water keeps germs out of the stomach."}),
        q("s3-sc-cover-tt3", "s3-sneeze-cover", 1,
          {"vi":"Cô giả làm mầm bệnh bằng cách rắc kim tuyến vào lòng bàn tay một bạn. Cuối giờ chơi, kim tuyến có trên tay nắm cửa và bút dùng chung. Điều này cho thấy gì?","en":"To act out germs, a teacher puts glitter on one pupil's palms. After playtime there is glitter on the door handle and the shared pens. What does this show?"},
          {"vi":"Bàn tay đưa mầm bệnh sang đồ dùng chung","en":"Hands carry germs to shared things"},
          [{"vi":"Mầm bệnh tự bò từ tay sang cây bút","en":"Germs crawl from the hand to the pen alone","loi":{"vi":"Kim tuyến không tự di chuyển được. Thử nghĩ xem bút và tay nắm cửa có điểm gì chung.","en":"Glitter cannot move by itself. Think what the pens and the door handle have in common."}},
            {"vi":"Mầm bệnh chỉ lây khi có người hắt hơi","en":"Germs spread only when someone sneezes","loi":{"vi":"Trong trò này không ai hắt hơi. Vậy kim tuyến tới cây bút bằng cách nào?","en":"Nobody sneezed in this activity. So how did the glitter reach the pens?"}},
            {"vi":"Bút và tay nắm cửa sinh ra mầm bệnh","en":"Pens and door handles make germs","loi":{"vi":"Lúc đầu kim tuyến chỉ có ở một chỗ. Thử lần theo đường đi của nó.","en":"At first the glitter was in one place only. Try to trace its path."}}],
          {"vi":"Bạn ấy chạm vào đâu thì kim tuyến dính vào đó. Mầm bệnh trên tay cũng vậy, nên che hắt hơi bằng khuỷu tay và rửa tay bằng xà phòng.","en":"Glitter sticks to whatever the pupil touches. Germs on hands do the same, so sneeze into your elbow and wash hands with soap."}),
        q("s3-sc-cover-tt4", "s3-sneeze-cover", 3,
          {"vi":"Hà muốn thử xem rửa tay bằng xà phòng có sạch hơn chỉ xả nước không: bạn A rửa xà phòng 20 giây, bạn B xả nước 5 giây. Cần sửa gì để công bằng?","en":"Ha tests if soap cleans hands better than water alone: A washes with soap for 20 seconds, B rinses with water for 5 seconds. How to make it fair?"},
          {"vi":"Cho cả hai bạn cùng rửa tay trong đúng 20 giây như nhau","en":"Have both students wash for the same 20 seconds"},
          [{"vi":"Cho cả hai bạn đều dùng xà phòng để rửa cho thật sạch","en":"Have both students use soap to get very clean","loi":{"vi":"Nếu cả hai đều dùng xà phòng thì không so được với chỉ xả nước. Hãy tìm điều kiện đang khác thêm.","en":"If both use soap, you cannot compare soap with water alone. Find the extra difference."}},
            {"vi":"Giữ nguyên vì 20 giây là thời gian chuẩn khi rửa xà phòng","en":"Keep it as is because 20 seconds is right for soap","loi":{"vi":"Hai bạn đang khác cả xà phòng lẫn số giây rửa. Hãy nhớ quy tắc phép thử công bằng.","en":"Both soap and washing time differ here. Recall the rule for a fair test."}},
            {"vi":"Đổi bạn B sang lau tay bằng khăn khô trong 20 giây","en":"Have Student B wipe hands on a dry towel for 20 seconds","loi":{"vi":"Đề bài muốn so xà phòng với chỉ xả nước, không phải khăn khô. Hãy xem điều gì cần giữ giống nhau.","en":"The test compares soap with water, not a dry towel. Check what should stay the same."}}],
          {"vi":"Phép thử công bằng chỉ đổi đúng một điều kiện (có hay không có xà phòng), nên thời gian rửa tay của cả hai bạn phải giống nhau là 20 giây.","en":"A fair test changes only one condition (soap vs water), so both students must wash for the same 20 seconds."}),
        q("s3-sc-spread-tt3", "s3-sneeze-cover", 0,
          {"vi":"Trời lạnh, phòng học đóng kín hết cửa sổ. Dù một bạn đang ho đã che khuỷu tay đúng cách, bạn ngồi xa vẫn có thể bị lây. Vì sao?","en":"On a cold day, all classroom windows stay shut. Even though a coughing student covers with an elbow, someone sitting far away can still catch it. Why?"},
          {"vi":"Giọt rất nhỏ có thể lơ lửng lâu trong không khí phòng kín","en":"Tiny droplets can float for a long time in closed rooms"},
          [{"vi":"Giọt bắn lớn luôn bay thẳng xa hơn 10 m xuyên qua lớp","en":"Large droplets always fly over 10 m across the room","loi":{"vi":"Giọt lớn thường rơi gần trong khoảng 1 đến 2 m. Hãy nghĩ tới loại giọt còn lại trong phòng kín.","en":"Large droplets usually fall within 1 to 2 m. Think about the other kind of droplets."}},
            {"vi":"Che bằng khuỷu tay không chắn được giọt bắn nào cả","en":"Covering with an elbow blocks no droplets at all","loi":{"vi":"Khuỷu tay chắn tốt giọt bắn lớn. Hãy chú ý chi tiết phòng học đang đóng kín hết cửa sổ.","en":"Elbows block large droplets well. Notice the clue that all windows are shut tight."}},
            {"vi":"Không khí lạnh ngoài trời tự tạo ra vi khuẩn trong phòng","en":"Cold outdoor air creates germs inside the room","loi":{"vi":"Mầm bệnh không do trời lạnh tự sinh ra. Hãy nghĩ xem gió thông thoáng giúp đẩy thứ gì ra ngoài.","en":"Cold weather does not create germs. Think about what fresh air helps push out."}}],
          {"vi":"Ngoài giọt lớn rơi gần, còn có giọt rất nhỏ lơ lửng lâu trong phòng đóng kín. Mở hé cửa sổ từng lúc giúp thông gió, đẩy giọt nhỏ ra ngoài.","en":"Besides large droplets that fall nearby, tiny droplets float longer in closed rooms. Cracking windows open lets fresh air clear them out."}),
        q("s3-sc-spread-tt4", "s3-sneeze-cover", 2,
          {"vi":"Một bạn đang ho nhẹ ngồi chờ bố mẹ đón ở phòng y tế. Nhìn bảng bốn cách bố trí giả sử, cách nào vừa thông gió vừa giữ khoảng cách xa giọt lớn?","en":"A student with a mild cough waits for a parent in the nurse's room. Which setup in the table has both fresh air and safe distance from large droplets?"},
          {"vi":"Cách D (mở hé cửa, cách 3 m)","en":"Setup D (window cracked, 3 m apart)"},
          [{"vi":"Cách A (đóng kín cửa, cách 1 m)","en":"Setup A (closed window, 1 m apart)","loi":{"vi":"Hãy đối chiếu cả hai cột với yêu cầu thông gió và khoảng rơi 1 đến 2 m của giọt lớn.","en":"Check both columns against fresh air and the 1 to 2 m range of large droplets."}},
            {"vi":"Cách B (mở hé cửa, cách 1 m)","en":"Setup B (window cracked, 1 m apart)","loi":{"vi":"Cách này đã thông gió nhưng hãy kiểm tra lại cột Khoảng cách so với tầm rơi 1 đến 2 m.","en":"This has fresh air, but check the Distance column against the 1 to 2 m droplet range."}},
            {"vi":"Cách C (đóng kín cửa, cách 3 m)","en":"Setup C (closed window, 3 m apart)","loi":{"vi":"Khoảng cách đã xa nhưng hãy nhìn sang cột Cửa sổ xem phòng có được thông gió không.","en":"The distance is good, but check the Window column for fresh air."}}],
          {"vi":"Cách D mở hé cửa sổ để thông gió và giữ khoảng cách 3 m (xa hơn tầm 1 đến 2 m của giọt lớn), đạt cả hai điều kiện.","en":"Setup D cracks the window for fresh air and keeps 3 m apart (beyond the 1 to 2 m range of large droplets), meeting both needs."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Setup"},{"vi":"Cửa sổ","en":"Window"},{"vi":"Cách xa","en":"Distance"}],"hang":[[{"vi":"Cách A","en":"Setup A"},{"vi":"Đóng kín","en":"Closed"},"1 m"],[{"vi":"Cách B","en":"Setup B"},{"vi":"Mở hé","en":"Open"},"1 m"],[{"vi":"Cách C","en":"Setup C"},{"vi":"Đóng kín","en":"Closed"},"3 m"],[{"vi":"Cách D","en":"Setup D"},{"vi":"Mở hé","en":"Open"},"3 m"]],"alt":{"vi":"Bảng bốn cách bố trí: Cách A đóng kín, 1 m; Cách B mở hé, 1 m; Cách C đóng kín, 3 m; Cách D mở hé, 3 m.","en":"Table of four setups: Setup A closed, 1 m; Setup B open, 1 m; Setup C closed, 3 m; Setup D open, 3 m."}}),
        q("s3-ss-safe-tt3", "s3-school-safety", 2,
          {"vi":"Giờ ra chơi, bác bảo vệ đặt biển báo vàng và căng dây quanh một đoạn hành lang tầng 1 dù không có đồ vỡ. Đoạn hành lang đó dễ đang có nguy cơ gì?","en":"At recess, the school guard puts a yellow sign and tape around part of a ground-floor hallway even though nothing is broken. What hazard is likely there?"},
          {"vi":"Sàn hành lang đang ướt trơn, dễ trượt ngã","en":"The hallway floor is wet and slippery"},
          [{"vi":"Các bạn lớp 3 đang xếp hàng đi thăm thư viện","en":"Third graders are lining up for the library","loi":{"vi":"Xếp hàng đi thư viện không cần căng dây chặn hành lang. Hãy nghĩ tới nguy cơ làm học sinh dễ ngã.","en":"Lining up for the library needs no warning tape. Think of a floor hazard that causes falls."}},
            {"vi":"Đèn hành lang sáng hơn bình thường nên cần tránh","en":"The hallway lights are brighter than usual","loi":{"vi":"Đèn sáng giúp đi lại an toàn hơn. Hãy nhớ lại những nguy cơ trượt ngã ở hành lang trường.","en":"Bright lights make walking safer. Recall what makes a school hallway dangerous to walk on."}},
            {"vi":"Hành lang này ít bạn đi qua giờ ra chơi","en":"Few pupils use this hallway at recess","loi":{"vi":"Chỗ vắng người thì có cần chặn lại không? Hãy nghĩ xem điều gì làm người đi qua bị ngã.","en":"Does a quiet place need to be blocked? Think what could make someone fall there."}}],
          {"vi":"Biển báo và dây chắn ở hành lang không có đồ vỡ thường cảnh báo sàn đang ướt nước hoặc xà phòng trơn trượt để học sinh đi tránh.","en":"A warning sign and tape in a hallway with no broken glass usually warn of a wet, slippery floor so students walk around it."}),
        q("s3-ss-safe-tt4", "s3-school-safety", 0,
          {"vi":"Nhìn bảng cách xử lí khi gặp chỗ hỏng ở trường (giả sử). Cách xử lí ở khu vực nào sai và gây nguy hiểm?","en":"Look at the table of responses to school hazards. Which area shows an unsafe and wrong response?"},
          {"vi":"Lớp 3B (tự dán băng dính vào ổ điện nứt)","en":"Room 3B (taping a cracked electrical outlet)"},
          [{"vi":"Lớp 3A (tách ghế hỏng sang bên, báo cô)","en":"Room 3A (setting a broken chair aside, telling teacher)","loi":{"vi":"Tách ghế hỏng và báo thầy cô giúp không ai ngồi nhầm. Hãy đọc kĩ cả bốn hàng trong bảng.","en":"Setting a broken chair aside and telling the teacher is safe. Check all four rows carefully."}},
            {"vi":"Lớp 3C (đứng xa cửa sổ hỏng, báo cô)","en":"Room 3C (staying back from a broken window, telling teacher)","loi":{"vi":"Đứng tránh xa đồ hỏng và báo người lớn là cách đúng. Hãy tìm hàng có việc tự chạm vào vật nguy hiểm.","en":"Staying back and telling an adult is right. Find the row where someone touches a hazard."}},
            {"vi":"Sân chơi (nhắc bạn tránh vũng nước trơn)","en":"Yard (warning friends away from a puddle)","loi":{"vi":"Nhắc bạn tránh chỗ ướt là việc làm an toàn. Hãy rà lại bảng tìm chỗ có nguy cơ điện giật.","en":"Warning friends away from wet ground is safe. Check the table for an electrical danger."}}],
          {"vi":"Khi thấy ổ điện nứt vỏ, tuyệt đối không tự chạm hay dán băng dính vì dễ bị điện giật; phải tránh xa, nhắc bạn và báo ngay thầy cô.","en":"Never touch or tape a cracked electrical outlet due to shock risk; stay away, warn others, and tell a teacher immediately."},
          {"loai":"bang","cot":[{"vi":"Nơi","en":"Place"},{"vi":"Chỗ hỏng","en":"Hazard"},{"vi":"Cách làm","en":"Action"}],"hang":[[{"vi":"Lớp 3A","en":"Room 3A"},{"vi":"Ghế gãy","en":"Chair"},{"vi":"Báo cô","en":"Tell"}],[{"vi":"Lớp 3B","en":"Room 3B"},{"vi":"Ổ điện","en":"Outlet"},{"vi":"Tự dán","en":"Tape it"}],[{"vi":"Lớp 3C","en":"Room 3C"},{"vi":"Cửa bung","en":"Window"},{"vi":"Đứng xa","en":"Step back"}],[{"vi":"Sân chơi","en":"Yard"},{"vi":"Sàn ướt","en":"Wet spot"},{"vi":"Đi tránh","en":"Avoid"}]],"alt":{"vi":"Bảng xử lí chỗ hỏng: Lớp 3A ghế gãy báo cô; Lớp 3B ổ điện tự dán; Lớp 3C cửa bung đứng xa; Sân chơi sàn ướt đi tránh.","en":"Hazard response table: Room 3A chair tell; Room 3B outlet tape it; Room 3C window step back; Yard wet spot avoid."}}),
        q("s3-ss-clean-tt3", "s3-school-safety", 3,
          {"vi":"Sơ đồ bốn bước giữ sạch nhà vệ sinh ở trường có một bước làm tắc bồn cầu, mất vệ sinh. Bước nào sai và cần sửa thế nào?","en":"This four-step school restroom chart has one step that clogs toilets and causes mess. Which step is wrong and how to fix it?"},
          {"vi":"Bước 3 sai, phải bỏ giấy và vỏ rác vào đúng thùng rác","en":"Step 3 is wrong; put tissues and wrappers in the rubbish bin"},
          [{"vi":"Bước 1 sai, không cần xả nước sau khi dùng bồn cầu","en":"Step 1 is wrong; do not flush after using the toilet","loi":{"vi":"Xả nước sau khi đi vệ sinh là việc cần làm. Hãy đọc từng ô xem ô nào dễ gây tắc nghẽn.","en":"Flushing after use is necessary. Read each box to see which action clogs the toilet."}},
            {"vi":"Bước 2 sai, nên mở vòi té nước khắp sàn cho mát","en":"Step 2 is wrong; splash water across the floor","loi":{"vi":"Giữ sàn khô ráo giúp tránh trượt ngã. Hãy kiểm tra xem rác và khăn ướt nên bỏ ở đâu.","en":"Keeping the floor dry prevents slips. Check where rubbish and wipes should go."}},
            {"vi":"Bước 4 sai, chỉ cần lau tay vào áo là đủ sạch","en":"Step 4 is wrong; wiping hands on clothes is enough","loi":{"vi":"Rửa tay xà phòng sau khi đi vệ sinh rất quan trọng. Hãy tìm bước gây tắc bồn cầu trong sơ đồ.","en":"Washing hands with soap is essential. Find the step in the chart that clogs toilets."}}],
          {"vi":"Bỏ vỏ kẹo, khăn ướt hay rác vào bồn cầu sẽ làm tắc nghẽn và mất vệ sinh. Luôn bỏ rác vào đúng thùng rác có nắp rồi rửa tay xà phòng.","en":"Putting wrappers or wipes in the toilet clogs it. Always throw rubbish into the lidded bin and wash hands with soap."},
          {"loai":"day","o":[{"vi":"1. Xả nước sau khi dùng","en":"1. Flush after use"},{"vi":"2. Giữ sàn không bị ướt","en":"2. Keep the floor dry"},{"vi":"3. Bỏ rác vào bồn cầu","en":"3. Toss rubbish in toilet"},{"vi":"4. Rửa tay với xà phòng","en":"4. Wash hands with soap"}],"alt":{"vi":"Sơ đồ 4 bước: 1. Xả nước sau khi dùng; 2. Giữ sàn không bị ướt; 3. Bỏ rác vào bồn cầu; 4. Rửa tay với xà phòng.","en":"4-step chart: 1. Flush after use; 2. Keep the floor dry; 3. Toss rubbish in toilet; 4. Wash hands with soap."}}),
        q("s3-ss-clean-tt4", "s3-school-safety", 1,
          {"vi":"Tổ 2 trực nhật theo thứ tự như hình. Làm xong cả bốn việc, trong lớp vẫn còn một đống rác. Lần sau tổ nên đổi thứ tự thế nào?","en":"Team 2 cleans the classroom in the order shown. After all four jobs, a pile of rubbish is still in the room. How should the order change next time?"},
          {"vi":"Quét lớp xong rồi mới đi đổ rác","en":"Sweep first, then empty the bin"},
          [{"vi":"Rửa tay trước rồi mới lau bảng","en":"Wash hands first, then wipe the board","loi":{"vi":"Đổi như vậy thì đống rác quét ra sau cùng sẽ nằm ở đâu? Thử làm theo từng việc.","en":"With this change, where does the swept rubbish end up? Follow the jobs one by one."}},
            {"vi":"Đổ rác trước rồi mới lau bảng","en":"Empty the bin first, then wipe the board","loi":{"vi":"Thử đi theo thứ tự mới này xem rác quét ra có được mang đi không.","en":"Follow this new order and see whether the swept rubbish gets taken away."}},
            {"vi":"Rửa tay trước rồi mới quét lớp","en":"Wash hands first, then sweep","loi":{"vi":"Quét xong thì tay lại bẩn, còn rác nằm ở đâu? Thử làm theo từng việc.","en":"Sweeping makes hands dirty again, and where is the rubbish? Follow the jobs one by one."}}],
          {"vi":"Quét lớp tạo ra rác mới. Phải đổ rác sau khi quét thì lớp mới sạch, rồi rửa tay cuối cùng.","en":"Sweeping makes a new pile of rubbish. Empty the bin after sweeping, then wash hands last."},
          {"loai":"day","o":[{"vi":"1. Lau bảng","en":"1. Wipe the board"},{"vi":"2. Đổ thùng rác","en":"2. Empty the bin"},{"vi":"3. Quét lớp","en":"3. Sweep the floor"},{"vi":"4. Rửa tay với xà phòng","en":"4. Wash hands with soap"}],"alt":{"vi":"Sơ đồ các bước: 1. Lau bảng; 2. Đổ thùng rác; 3. Quét lớp; 4. Rửa tay với xà phòng.","en":"Steps: 1. Wipe the board; 2. Empty the bin; 3. Sweep the floor; 4. Wash hands with soap."}})
      ]
    },
    {
      id: "tnxh3-hb-cong-dong", title: {"vi":"TNXH 3 · Hai bước: cộng đồng và nơi con sống","en":"Science 3 · Two steps: community and the place you live"}, goal: GOAL,
      levels: [
        lv("s3-lp-groups", "Nông nghiệp, thủ công, công nghiệp", "Farming, handicraft, industry"),
        lv("s3-lp-respect", "Dùng tiết kiệm, quý công người làm", "Using less, valuing work"),
        lv("s3-ca-join", "Chọn việc cộng đồng vừa sức", "Choosing community tasks that fit"),
        lv("s3-ca-safe", "An toàn khi đi hoạt động", "Staying safe at activities"),
        lv("s3-bd-picto", "Đọc biểu đồ tranh", "Reading a pictograph"),
        lv("s3-bd-recycle", "Làm sạch và gom vỏ chai", "Cleaning and collecting bottles"),
        lv("s3-lm-tell", "Di tích và cảnh quan thiên nhiên", "Historic sites and natural places"),
        lv("s3-lm-care", "Cư xử khi tham quan", "Good manners when visiting")
      ],
      questions: [
        q("s3-lp-groups-tt3", "s3-local-production", 1,
          {"vi":"Trên bàn có một chiếc giỏ mây đan tay và một chiếc quạt điện. Nếu xét theo cách làm ra sản phẩm, điểm khác lớn nhất giữa hai món đồ là gì?","en":"On a table sit a handwoven rattan basket and an electric fan. Looking at how they are made, what is the biggest difference?"},
          {"vi":"Giỏ mây đan bằng tay, còn quạt điện làm hàng loạt bằng máy","en":"The basket is handmade; the fan is factory-made"},
          [{"vi":"Giỏ mây thuộc nông nghiệp, còn quạt điện thuộc nhóm thủ công","en":"The basket is agriculture, while the fan is a handicraft","loi":{"vi":"Cây mây trồng ngoài vườn mới là nông nghiệp. Hãy nghĩ xem khi đan thành giỏ thì thuộc nhóm nào.","en":"Growing rattan is agriculture. Think about which group weaving it into a basket belongs to."}},
            {"vi":"Cả hai món đều sản xuất hàng loạt bằng máy trong nhà máy","en":"Both items are mass-produced by machines in a factory","loi":{"vi":"Hãy đọc kĩ cụm từ 'đan tay' ở giỏ mây để phân biệt với đồ làm bằng máy trong nhà máy.","en":"Notice the clue 'handwoven' for the basket to tell it apart from factory-made goods."}},
            {"vi":"Quạt điện làm thủ công bằng tay, còn giỏ mây làm trong nhà máy","en":"The fan is handmade, while the basket is made in a factory","loi":{"vi":"Thử đảo lại xem món nào cần dây chuyền máy móc, món nào cần đôi tay khéo léo của người thợ.","en":"Check again which item uses factory machines and which uses skilled human hands."}}],
          {"vi":"Giỏ mây đan tay thuộc sản xuất thủ công (dùng đôi tay và dụng cụ đơn giản); quạt điện thuộc công nghiệp (dùng máy móc sản xuất hàng loạt).","en":"A handwoven basket is a handicraft (made by hand with simple tools), while an electric fan is industrial (mass-produced by machines)."}),
        q("s3-lp-groups-tt4", "s3-local-production", 3,
          {"vi":"Nhìn bảng bốn sản phẩm địa phương. Món nào vừa làm từ nguyên liệu cây trồng vừa được tạo ra bằng đôi tay người thợ (thủ công)?","en":"Look at the table of four local products. Which item is both made from plant material and crafted by hand (handicraft)?"},
          {"vi":"Rổ tre","en":"Bamboo basket"},
          [{"vi":"Cam tươi","en":"Fresh orange","loi":{"vi":"Cam tươi đến từ cây trồng nhưng hãy nhìn cột Cách làm xem có phải đồ thủ công không.","en":"Oranges come from plants, but check the Method column to see if it is a handicraft."}},
            {"vi":"Hộp sữa","en":"Milk carton","loi":{"vi":"Hãy kiểm tra cả hai cột Nguồn và Cách làm của Hộp sữa để đối chiếu yêu cầu đề.","en":"Check both the Source and Method columns for the milk carton against the question."}},
            {"vi":"Bát nhựa","en":"Plastic bowl","loi":{"vi":"Bát nhựa không làm từ cây trồng và cũng không làm bằng tay. Hãy dóng từng hàng trong bảng.","en":"Plastic bowls are neither from plants nor handmade. Check each row in the table."}}],
          {"vi":"Rổ tre làm từ cây tre và được người thợ đan tỉ mỉ bằng tay, đạt cả hai điều kiện. Cam tươi là nông nghiệp; hộp sữa và bát nhựa là công nghiệp.","en":"The bamboo basket uses bamboo plants and is woven by hand, meeting both rules. Oranges are agriculture; milk and plastic bowls are industrial."},
          {"loai":"bang","cot":[{"vi":"Sản phẩm","en":"Item"},{"vi":"Nguồn","en":"Source"},{"vi":"Cách làm","en":"Method"}],"hang":[[{"vi":"Hộp sữa","en":"Milk box"},{"vi":"Bò sữa","en":"Dairy cow"},{"vi":"Đóng máy","en":"Machine"}],[{"vi":"Rổ tre","en":"Basket"},{"vi":"Cây tre","en":"Bamboo"},{"vi":"Đan tay","en":"Handmade"}],[{"vi":"Cam tươi","en":"Orange"},{"vi":"Vườn cây","en":"Orchard"},{"vi":"Hái tươi","en":"Picked"}],[{"vi":"Bát nhựa","en":"Bowl"},{"vi":"Hạt nhựa","en":"Plastic"},{"vi":"Đúc máy","en":"Machine"}]],"alt":{"vi":"Bảng bốn sản phẩm: Hộp sữa từ bò sữa, đóng máy; Rổ tre từ cây tre, đan tay; Cam tươi từ vườn cây, hái tươi; Bát nhựa từ hạt nhựa, đúc máy.","en":"Table of four items: Milk box from dairy cow, machine; Basket from bamboo, handmade; Orange from orchard, picked; Bowl from plastic, machine."}}),
        q("s3-lp-respect-tt3", "s3-local-production", 0,
          {"vi":"Đoạn sông chảy qua gần một khu nhà máy bỗng đổi màu sẫm, bốc mùi hôi và nhiều cá nhỏ chết nổi. Nguyên nhân nào dễ xảy ra nhất?","en":"A river near a factory suddenly turns dark, smells bad, and many small fish float dead. What is the most likely cause?"},
          {"vi":"Nhà máy xả nước thải chưa xử lí thẳng ra sông","en":"The factory released untreated wastewater into the river"},
          [{"vi":"Nước sông quá nhiều nên cá không có chỗ bơi","en":"The river has too much water for fish to swim","loi":{"vi":"Nước nhiều không làm sông đổi màu sẫm và bốc mùi hôi. Hãy nghĩ tới tác hại từ sản xuất.","en":"Plenty of water does not make a river dark and smelly. Think about factory pollution."}},
            {"vi":"Bác nông dân dùng rổ tre múc nước tưới rau","en":"Farmers scooped river water with bamboo baskets","loi":{"vi":"Múc nước tưới rau không làm ô nhiễm nước sông. Hãy đọc lại vị trí đoạn sông nằm gần khu nhà máy.","en":"Watering crops does not pollute the river. Notice the river flows near a factory."}},
            {"vi":"Nhà máy đã xử lí sạch nước thải trước khi xả","en":"The factory treated its wastewater cleanly first","loi":{"vi":"Nếu nước thải được xử lí sạch thì sông sẽ không bị ô nhiễm nặng như vậy. Hãy suy ngược lại.","en":"Cleanly treated water would not kill fish or smell bad. Think of the opposite cause."}}],
          {"vi":"Nước thải sản xuất chưa xử lí xả thẳng ra sông làm ô nhiễm nguồn nước, khiến cá chết và ảnh hưởng đến cây trồng, sức khoẻ con người.","en":"Untreated factory wastewater pollutes the river, killing fish and harming crops and people's health."}),
        q("s3-lp-respect-tt4", "s3-local-production", 2,
          {"vi":"Sơ đồ bốn bước tham quan xưởng gốm thủ công của lớp có một bước làm hỏng đồ của bác thợ. Bước nào sai và cần sửa thế nào?","en":"This four-step pottery workshop visit chart has one step that damages the potter's work. Which step is wrong and how to fix it?"},
          {"vi":"Bước 3 sai, chỉ quan sát nhẹ nhàng và hỏi phép trước khi chạm","en":"Step 3 is wrong; look gently and ask permission before touching"},
          [{"vi":"Bước 1 sai, học sinh nên tự tách đoàn đi xem riêng","en":"Step 1 is wrong; students should wander off alone","loi":{"vi":"Đi theo hàng cùng thầy cô giúp an toàn. Hãy rà lại bốn ô tìm việc làm hỏng bình gốm.","en":"Staying with the teacher keeps everyone safe. Check all four boxes for what harms pottery."}},
            {"vi":"Bước 2 sai, không cần nghe bác thợ giới thiệu nghề","en":"Step 2 is wrong; no need to listen to the potter","loi":{"vi":"Lắng nghe bác thợ thể hiện sự tôn trọng người lao động. Hãy tìm ô tác động trực tiếp vào bình đất.","en":"Listening shows respect for workers. Find the box that directly harms the clay pots."}},
            {"vi":"Bước 4 sai, không cần chào hay cảm ơn bác thợ","en":"Step 4 is wrong; no need to thank the potter","loi":{"vi":"Chào và cảm ơn là phép lịch sự. Hãy kiểm tra lại bước nào chạm vào sản phẩm còn mềm.","en":"Saying thank you is polite. Check which step touches soft, unfinished clay."}}],
          {"vi":"Bình đất sét chưa nung rất mềm, tự ý bấm tay vào sẽ làm móp hỏng công sức của bác thợ. Khi tham quan cần quan sát nhẹ nhàng và hỏi phép trước.","en":"Unfired clay pots are soft, so poking them ruins the potter's work. Always observe gently and ask before touching."},
          {"loai":"day","o":[{"vi":"1. Đi theo hàng cùng thầy cô","en":"1. Stay in line with teacher"},{"vi":"2. Nghe bác thợ kể cách làm","en":"2. Listen to the potter"},{"vi":"3. Tự bấm thử bình đất ướt","en":"3. Poke wet clay pots"},{"vi":"4. Cảm ơn bác thợ khi về","en":"4. Thank the potter"}],"alt":{"vi":"Sơ đồ 4 bước: 1. Đi theo hàng cùng thầy cô; 2. Nghe bác thợ kể cách làm; 3. Tự bấm thử bình đất ướt; 4. Cảm ơn bác thợ khi về.","en":"4-step chart: 1. Stay in line with teacher; 2. Listen to the potter; 3. Poke wet clay pots; 4. Thank the potter."}}),
        q("s3-ca-join-tt3", "s3-community-action", 2,
          {"vi":"Lớp tặng các cụ ở viện dưỡng lão 30 tấm thiệp tự làm. Nhiều cụ khen đẹp nhưng không đọc được lời chúc. Lần sau, lớp nên sửa điều gì trước tiên?","en":"A class gives 30 handmade cards to older people at a care home. Many say the cards are pretty but cannot read the messages. What should the class change first next time?"},
          {"vi":"Viết lời chúc bằng chữ to, nét đậm","en":"Write the message in big, bold letters"},
          [{"vi":"Làm thêm nhiều thiệp hơn lần này","en":"Make many more cards than this time","loi":{"vi":"Có nhiều thiệp hơn thì các cụ có đọc được chữ dễ hơn không?","en":"Would more cards make the words any easier to read?"}},
            {"vi":"Tô nhiều màu và dán thêm hoa","en":"Use more colours and add more flowers","loi":{"vi":"Các cụ đã khen thiệp đẹp rồi. Hãy đọc lại điều các cụ chưa làm được.","en":"The cards are already called pretty. Reread what the older people could not do."}},
            {"vi":"Viết lời chúc dài và hay hơn","en":"Write longer and nicer messages","loi":{"vi":"Trên cùng một tấm thiệp, lời dài hơn thì chữ sẽ thế nào?","en":"On the same card, what happens to the size of the letters if the message is longer?"}}],
          {"vi":"Nhiều cụ nhìn chữ nhỏ không rõ. Việc tốt là việc hợp với điều người nhận cần, nên chữ phải to và đậm.","en":"Many older people cannot see small letters well. Good help fits what the other person needs, so write big and bold."}),
        q("s3-ca-join-tt4", "s3-community-action", 0,
          {"vi":"Nhìn bảng bốn việc dự kiến cho buổi góp sức cuối tuần. Việc nào vừa hợp sức học sinh lớp 3, vừa có ích cho mọi người?","en":"Look at the table of four weekend community tasks. Which task is both suitable for a 3rd grader and helpful to others?"},
          {"vi":"Việc B (dán lại bìa sách bị bong)","en":"Task B (mending loose book covers)"},
          [{"vi":"Việc A (khiêng kệ sách gỗ nặng)","en":"Task A (lifting heavy wooden shelves)","loi":{"vi":"Việc này có ích nhưng hãy nhìn cột Sức lực xem có an toàn với học sinh lớp 3 không.","en":"This helps the library, but check the Effort column to see if it is safe for a 3rd grader."}},
            {"vi":"Việc C (viết tên lớp lên bìa sách)","en":"Task C (writing class name on covers)","loi":{"vi":"Việc này nhẹ nhưng hãy xem cột Kết quả xem có làm hỏng sách chung của thư viện không.","en":"This is light work, but check the Result column to see if it harms shared library books."}},
            {"vi":"Việc D (đẩy xe rác đầy nặng)","en":"Task D (pushing a heavy rubbish cart)","loi":{"vi":"Hãy đối chiếu cả hai cột của việc này: có vừa sức với học sinh lớp 3 không?","en":"Check both columns for this task: is it light enough for a 3rd grader?"}}],
          {"vi":"Dán lại bìa sách bị bong vừa nhẹ nhàng, vừa sức lớp 3 vừa giúp sách bền đẹp cho mọi người đọc. Khiêng kệ hay đẩy xe nặng để người lớn làm.","en":"Mending loose covers is light, safe for 3rd graders, and helps readers. Heavy lifting should be left to adults."},
          {"loai":"bang","cot":[{"vi":"Việc","en":"Task"},{"vi":"Sức lực","en":"Effort"},{"vi":"Kết quả","en":"Result"}],"hang":[[{"vi":"Việc A","en":"Task A"},{"vi":"Rất nặng","en":"Too heavy"},{"vi":"Gọn kệ","en":"Neat"}],[{"vi":"Việc B","en":"Task B"},{"vi":"Vừa sức","en":"Light"},{"vi":"Bền sách","en":"Helpful"}],[{"vi":"Việc C","en":"Task C"},{"vi":"Vừa sức","en":"Light"},{"vi":"Bẩn bìa","en":"Messy"}],[{"vi":"Việc D","en":"Task D"},{"vi":"Rất nặng","en":"Too heavy"},{"vi":"Sạch ngõ","en":"Clean"}]],"alt":{"vi":"Bảng bốn việc: Việc A rất nặng, gọn kệ; Việc B vừa sức, bền sách; Việc C vừa sức, bẩn bìa; Việc D rất nặng, sạch ngõ.","en":"Table of four tasks: Task A too heavy, neat; Task B just right, helpful; Task C just right, messy; Task D too heavy, clean."}}),
        q("s3-ca-safe-tt3", "s3-community-action", 3,
          {"vi":"Trong buổi quét lá khô ở vườn hoa cùng lớp, bạn An bỗng dừng chổi, lùi ra sau hai bước và gọi cô giáo tới. An dễ vừa thấy thứ gì dưới đám lá?","en":"While sweeping dry leaves in a garden with the class, An suddenly stops, steps back two paces, and calls the teacher. What did An likely spot?"},
          {"vi":"Mảnh chai vỡ hoặc vật sắc nhọn nguy hiểm","en":"Broken glass or a sharp dangerous object"},
          [{"vi":"Vài chiếc lá khô rơi thêm từ cành cây xuống","en":"A few more dry leaves falling from a branch","loi":{"vi":"Lá khô là việc An đang quét bình thường, không cần lùi xa. Hãy nghĩ tới vật có thể gây đứt tay.","en":"Dry leaves are normal to sweep. Think of an object that could cut or injure someone."}},
            {"vi":"Một bông hoa nhỏ mới nở ở góc bồn cây","en":"A small flower blooming in the flowerbed","loi":{"vi":"Thấy hoa nở không cần lùi xa để tránh nguy hiểm. Hãy nhớ quy tắc gặp vật nguy hiểm khi dọn dẹp.","en":"A blooming flower is not a hazard. Recall the safety rule when cleaning outdoors."}},
            {"vi":"Chiếc vỏ kẹo giấy nằm trên bãi cỏ sạch","en":"A paper candy wrapper on the grass","loi":{"vi":"Vỏ kẹo giấy có thể quét gọn bỏ bao rác. Hãy nghĩ xem thứ gì bắt buộc phải để người lớn gom.","en":"A paper wrapper can be swept up safely. Think what must be handled only by an adult."}}],
          {"vi":"Khi thấy mảnh chai vỡ, đinh gỉ hay vật sắc nhọn lẫn trong lá, học sinh không tự nhặt mà dừng lại, lùi xa và báo ngay người lớn xử lí.","en":"When spotting broken glass or sharp objects under leaves, students do not touch them; they step back and call an adult."}),
        q("s3-ca-safe-tt4", "s3-community-action", 1,
          {"vi":"Bốn nhóm chuẩn bị nhặt rác ở công viên. Nhìn bảng, nhóm nào đã sẵn sàng để bắt đầu an toàn?","en":"Four groups are getting ready to pick up litter in a park. Look at the table. Which group is ready to start safely?"},
          {"vi":"Nhóm 3","en":"Group 3"},
          [{"vi":"Nhóm 1","en":"Group 1","loi":{"vi":"Nhóm này có người lớn. Thử đọc thêm cột Găng tay: tay sẽ chạm vào những gì?","en":"This group has an adult. Read the Gloves column too: what will their hands touch?"}},
            {"vi":"Nhóm 2","en":"Group 2","loi":{"vi":"Nhóm này có găng tay. Nếu gặp mảnh chai vỡ thì các bạn gọi ai?","en":"This group has gloves. If they find broken glass, who can they call?"}},
            {"vi":"Nhóm 4","en":"Group 4","loi":{"vi":"Hãy đọc cả hai cột của nhóm này. Gặp vật sắc nhọn thì chuyện gì có thể xảy ra?","en":"Read both columns for this group. What could happen if they meet something sharp?"}}],
          {"vi":"Nhặt rác cần găng tay để giữ tay sạch và cần người lớn đi cùng để xử lí vật nguy hiểm. Chỉ Nhóm 3 có đủ cả hai.","en":"Picking up litter needs gloves to keep hands clean and an adult to deal with anything dangerous. Only Group 3 has both."},
          {"loai":"bang","cot":[{"vi":"Nhóm","en":"Group"},{"vi":"Người lớn","en":"Adult"},{"vi":"Găng tay","en":"Gloves"}],"hang":[[{"vi":"Nhóm 1","en":"Group 1"},{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}],[{"vi":"Nhóm 2","en":"Group 2"},{"vi":"Không","en":"No"},{"vi":"Có","en":"Yes"}],[{"vi":"Nhóm 3","en":"Group 3"},{"vi":"Có","en":"Yes"},{"vi":"Có","en":"Yes"}],[{"vi":"Nhóm 4","en":"Group 4"},{"vi":"Không","en":"No"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng bốn nhóm: Nhóm 1 có người lớn, không găng tay; Nhóm 2 không người lớn, có găng tay; Nhóm 3 có cả hai; Nhóm 4 không có cả hai.","en":"Four groups: Group 1 adult, no gloves; Group 2 no adult, gloves; Group 3 both; Group 4 neither."}}),
        q("s3-bd-picto-tt3", "s3-bottle-drive", 1,
          {"vi":"Biểu đồ tranh ghi số vỏ chai sạch ba tổ đầu gom được (giả sử, 1 hình = 10 chai). Biết cả 4 tổ lớp 3A gom được 130 chai. Riêng Tổ 4 gom mấy chai?","en":"The pictograph shows clean bottles collected by three teams (1 icon = 10 bottles). All 4 teams in Class 3A collected 130 bottles. How many did Team 4 collect?"},
          {"vi":"30 vỏ chai","en":"30 bottles"},
          [{"vi":"100 vỏ chai","en":"100 bottles","loi":{"vi":"Số này là tổng của ba tổ đã vẽ trong biểu đồ. Thử cộng 100 với 100 xem có khớp tổng 130 không.","en":"That is the total of the first three teams. Check if adding 100 more matches 130."}},
            {"vi":"120 vỏ chai","en":"120 bottles","loi":{"vi":"Cách này mới đếm số hình chứ chưa đổi mỗi hình thành 10 chai. Thử đọc lại chú thích biểu đồ.","en":"This counted icons without multiplying by 10. Check the pictograph key again."}},
            {"vi":"40 vỏ chai","en":"40 bottles","loi":{"vi":"Thử đếm kĩ lại hai nửa hình ở Tổ 2 và Tổ 3 rồi cộng lại với Tổ 1 xem ra mấy chục.","en":"Recount the half-icons in Teams 2 and 3 carefully, then add Team 1."}}],
          {"vi":"Tổ 1 có 40 chai, Tổ 2 có 35 chai, Tổ 3 có 25 chai; tổng ba tổ là 40 + 35 + 25 = 100 chai. Vậy Tổ 4 gom 130 − 100 = 30 vỏ chai.","en":"Team 1 has 40, Team 2 has 35, Team 3 has 25; together that is 100 bottles. Team 4 collected 130 − 100 = 30 bottles."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"vỏ chai","en":"bottles"},"hang":[{"soHinh":4,"nhan":{"vi":"Tổ 1","en":"Team 1"}},{"soHinh":3.5,"nhan":{"vi":"Tổ 2","en":"Team 2"}},{"soHinh":2.5,"nhan":{"vi":"Tổ 3","en":"Team 3"}}],"alt":{"vi":"Biểu đồ tranh (1 hình = 10 vỏ chai): Tổ 1 có 4 hình, Tổ 2 có 3 hình rưỡi, Tổ 3 có 2 hình rưỡi.","en":"Pictograph (1 icon = 10 bottles): Team 1 has 4 icons, Team 2 has 3 and a half icons, Team 3 has 2 and a half icons."}}),
        q("s3-bd-picto-tt4", "s3-bottle-drive", 3,
          {"vi":"Lớp 3M vẽ 5 hình chai (1 hình = 10 chai). Lớp 3N vẽ 6 hình chai nhưng 1 hình chỉ bằng 5 chai (giả sử). Nam bảo 3N nhiều hơn vì 6 lớn hơn 5. Cần sửa cách so nào cho công bằng?","en":"Class 3M draws 5 icons (1 icon = 10 bottles). Class 3N draws 6 icons (1 icon = 5 bottles). Nam says 3N has more because 6 beats 5. How to compare fairly?"},
          {"vi":"Đổi cả hai lớp ra số chai thật theo chú thích rồi so","en":"Convert both charts to real bottle counts"},
          [{"vi":"Giữ nguyên cách đếm số hình vì lớp nào nhiều hình hơn là thắng","en":"Keep counting icons because more icons always means more bottles","loi":{"vi":"Hai biểu đồ đang dùng chú thích khác nhau. Thử tính số chai thật của 3M và 3N rồi so lại.","en":"The two charts use different keys. Calculate the real bottle counts for 3M and 3N first."}},
            {"vi":"Xoá bớt 1 hình của Lớp 3N để hai lớp bằng số hình","en":"Erase 1 icon from Class 3N so both classes look equal","loi":{"vi":"Xoá bớt hình sẽ làm sai số liệu thật của Lớp 3N. Hãy tìm cách tính số chai thật của từng lớp.","en":"Erasing an icon changes Class 3N's real data. Find the actual bottle count of each class."}},
            {"vi":"Cộng số hình của hai lớp với chú thích của từng lớp để so","en":"Add each class's icon count to its key number to compare","loi":{"vi":"Mỗi hình ứng với một nhóm chai giống nhau, không phải cộng thêm. Hãy xem cách tính từ chú thích.","en":"Each icon stands for a group of bottles, not an addition. Check how pictograph keys work."}}],
          {"vi":"Vì hai chú thích khác nhau, phải tính số chai thật: 3M có 5 × 10 = 50 chai, 3N có 6 × 5 = 30 chai. Vậy Lớp 3M gom nhiều hơn.","en":"Because the keys differ, find real totals: 3M has 5 × 10 = 50 bottles and 3N has 6 × 5 = 30 bottles. Class 3M collected more."},
          {"loai":"bang","cot":[{"vi":"Lớp","en":"Class"},{"vi":"Số hình","en":"Icons"},{"vi":"1 hình =","en":"1 icon ="}],"hang":[["3M","5","10"],["3N","6","5"]],"alt":{"vi":"Bảng so sánh hai lớp: Lớp 3M có 5 hình, 1 hình bằng 10 chai; Lớp 3N có 6 hình, 1 hình bằng 5 chai.","en":"Comparison table: Class 3M has 5 icons, 1 icon equals 10 bottles; Class 3N has 6 icons, 1 icon equals 5 bottles."}}),
        q("s3-bd-recycle-tt3", "s3-bottle-drive", 0,
          {"vi":"Thùng gom vỏ chai nhựa của lớp mới đặt hai ngày đã có mùi chua và nhiều kiến bò quanh miệng thùng. Trước khi bỏ chai vào thùng, các bạn dễ đã quên gì?","en":"The class plastic bottle bin smells sour and draws ants after just two days. What did students likely forget before dropping bottles in?"},
          {"vi":"Quên đổ hết nước ngọt thừa và tráng sạch, để ráo vỏ chai","en":"Forgetting to empty leftover drinks and rinse bottles dry"},
          [{"vi":"Quên đếm số vỏ chai và ghi vào biểu đồ tranh mỗi buổi chiều","en":"Forgetting to count bottles and update the pictograph","loi":{"vi":"Đếm số chai không làm hết mùi chua hay kiến. Hãy nghĩ thứ gì trong chai thu hút kiến.","en":"Counting bottles does not stop ants or sour smells. Think what inside bottles attracts ants."}},
            {"vi":"Quên đặt thêm một thùng rác giấy báo ngay bên cạnh thùng chai","en":"Forgetting to place a paper bin right next to the bottle bin","loi":{"vi":"Thùng giấy báo không ngăn được kiến tìm đường ngọt. Hãy xem tình trạng bên trong các vỏ chai.","en":"A paper bin does not stop ants looking for sugar. Check what was left inside the bottles."}},
            {"vi":"Quên vặn thật chặt nắp vào thân chai để nước ở yên bên trong","en":"Forgetting to screw caps tight to trap leftover drink inside","loi":{"vi":"Giữ nước thừa trong chai vừa mất vệ sinh vừa khó tái chế. Hãy nhớ hai bước làm sạch vỏ chai.","en":"Trapping leftover drink inside makes recycling harder. Recall the cleaning steps before collecting."}}],
          {"vi":"Nước ngọt, sữa thừa đọng trong chai nhanh lên mùi chua và thu hút kiến ruồi. Trước khi gom phải đổ hết nước, tráng sạch và để ráo.","en":"Leftover sweet drinks turn sour and draw ants. Always empty, rinse clean, and dry bottles before collecting them."}),
        q("s3-bd-recycle-tt4", "s3-bottle-drive", 2,
          {"vi":"Biểu đồ tranh ghi số vỏ chai sạch Lớp 3B gom trong 2 tuần (giả sử, 1 hình = 10 chai). Biết cứ 8 vỏ chai sạch đổi 1 quyển vở tái chế. Lớp đổi được mấy quyển vở?","en":"The pictograph shows clean bottles Class 3B collected in 2 weeks (1 icon = 10 bottles). Every 8 clean bottles trade for 1 recycled notebook. How many notebooks can they get?"},
          {"vi":"10 quyển vở","en":"10 notebooks"},
          [{"vi":"8 quyển vở","en":"8 notebooks","loi":{"vi":"Số này mới là tổng số hình chai trên biểu đồ. Thử tính tổng số vỏ chai thật rồi kiểm tra lại.","en":"That is only the total number of icons. Find the real number of bottles first."}},
            {"vi":"80 quyển vở","en":"80 notebooks","loi":{"vi":"Số này là tổng số vỏ chai sạch, chưa đổi sang số quyển vở. Cứ 8 chai mới được 1 quyển vở.","en":"That is the total number of bottles, not notebooks. It takes 8 bottles for 1 notebook."}},
            {"vi":"9 quyển vở","en":"9 notebooks","loi":{"vi":"Thử nhân ngược 9 quyển vở với 8 vỏ chai rồi so với tổng số chai trong biểu đồ.","en":"Multiply 9 notebooks by 8 bottles and compare with the total bottles on the chart."}}],
          {"vi":"Tuần 1 gom 35 chai, Tuần 2 gom 45 chai; tổng cả 2 tuần là 35 + 45 = 80 vỏ chai sạch. Số quyển vở đổi được là 80 : 8 = 10 quyển.","en":"Week 1 has 35 bottles and Week 2 has 45 bottles, totalling 80 clean bottles. Trading 8 per notebook gives 80 ÷ 8 = 10 notebooks."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"vỏ chai","en":"bottles"},"hang":[{"soHinh":3.5,"nhan":{"vi":"Tuần 1","en":"Week 1"}},{"soHinh":4.5,"nhan":{"vi":"Tuần 2","en":"Week 2"}}],"alt":{"vi":"Biểu đồ tranh (1 hình = 10 vỏ chai): Tuần 1 có 3 hình rưỡi, Tuần 2 có 4 hình rưỡi.","en":"Pictograph (1 icon = 10 bottles): Week 1 has 3 and a half icons, Week 2 has 4 and a half icons."}}),
        q("s3-lm-tell-tt3", "s3-landmarks", 2,
          {"vi":"Trong sổ tay du lịch có đoạn tả một địa danh: \"Công trình có tường thành đá lớn do ông cha xây từ xưa, gắn với lịch sử đất nước.\" Nơi đó thuộc loại nào?","en":"A travel notebook describes a site: 'Great stone walls built by ancestors long ago, tied to national history.' What type of site is it?"},
          {"vi":"Di tích lịch sử – văn hoá","en":"Historical and cultural relic"},
          [{"vi":"Cảnh quan thiên nhiên","en":"Natural landscape","loi":{"vi":"Cảnh quan thiên nhiên không do con người xây dựng. Hãy đọc lại cụm từ 'do ông cha xây từ xưa'.","en":"Natural landscapes are not built by people. Reread the clue 'built by ancestors long ago'."}},
            {"vi":"Khu nhà máy công nghiệp mới","en":"Modern industrial factory","loi":{"vi":"Nhà máy sản xuất hàng hoá không phải tường thành cổ gắn với lịch sử. Hãy xem lại hai loại địa danh đã học.","en":"A factory is not an ancient wall tied to history. Recall the two types of landmarks taught."}},
            {"vi":"Vùng đồng bằng trồng lúa rộng","en":"Wide rice-growing plain","loi":{"vi":"Đồng bằng là dạng địa hình tự nhiên, không phải công trình xây dựng. Hãy dựa vào dấu hiệu tường thành đá.","en":"A plain is a natural landform, not a built structure. Use the stone wall clue."}}],
          {"vi":"Công trình do ông cha xây dựng từ xưa và gắn với lịch sử, văn hoá (như Thành Nhà Hồ) là di tích lịch sử – văn hoá.","en":"A structure built by ancestors long ago and tied to history and culture (such as Ho Dynasty Citadel) is a historical and cultural relic."}),
        q("s3-lm-tell-tt4", "s3-landmarks", 0,
          {"vi":"Biểu đồ ghi số địa điểm nổi tiếng giả sử ở một tỉnh. Mai nói tỉnh có tất cả 6 di tích lịch sử – văn hoá và cảnh quan thiên nhiên. Mai nói đúng hay sai?","en":"The chart shows famous spots in a province. Mai says there are 6 historical relics and natural landscapes in total. Is Mai right?"},
          {"vi":"Sai, có 7 nơi gồm 4 di tích và 3 cảnh thiên nhiên","en":"No, 7 total: 4 relics and 3 natural sites"},
          [{"vi":"Đúng, vì cộng số di tích với số chợ mới ra đúng 6 nơi","en":"Yes, adding relics and new markets equals 6 places","loi":{"vi":"Chợ mới xây có phải cảnh quan thiên nhiên không? Hãy chọn đúng hai cột mà đề bài hỏi.","en":"Is a new market a natural landscape? Check which two bars the question asks for."}},
            {"vi":"Sai, có 9 nơi vì phải cộng cả ba cột trong biểu đồ","en":"No, there are 9 because you must add all three bars together","loi":{"vi":"Hãy kiểm tra xem cột Chợ mới có thuộc di tích hay cảnh quan thiên nhiên không.","en":"Check whether the New market bar counts as a relic or a natural landscape."}},
            {"vi":"Sai, chỉ có 5 nơi gồm cảnh thiên nhiên và khu chợ mới","en":"No, there are only 5 from natural spots and new markets","loi":{"vi":"Cách này đã bỏ sót cột Di tích và tính nhầm cột Chợ mới. Hãy đọc kĩ tên từng cột.","en":"This left out Relics and counted New markets. Read the label under each bar carefully."}}],
          {"vi":"Chợ mới không phải di tích hay cảnh quan thiên nhiên. Tổng số di tích (4) và cảnh quan thiên nhiên (3) là 4 + 3 = 7 nơi.","en":"New markets are neither relics nor natural landscapes. Relics (4) plus natural landscapes (3) equals 4 + 3 = 7 sites."},
          {"loai":"cot","donVi":{"vi":"nơi","en":"sites"},"vach":1,"cot":[{"so":4,"nhan":{"vi":"Di tích","en":"Relics"}},{"so":3,"nhan":{"vi":"Thiên nhiên","en":"Nature"}},{"so":2,"nhan":{"vi":"Chợ mới","en":"Markets"}}],"alt":{"vi":"Biểu đồ cột số địa điểm: Di tích 4 nơi, Thiên nhiên 3 nơi, Chợ mới 2 nơi.","en":"Bar chart of sites: Relics 4, Nature 3, Markets 2."}}),
        q("s3-lm-care-tt3", "s3-landmarks", 3,
          {"vi":"Bảng ghi số thùng rác và số món rác rơi ở bốn chỗ trong một khu di tích (giả sử). Ban quản lí nên thử việc nào trước để giảm rác rơi?","en":"The table shows bins and pieces of dropped litter at four spots in a heritage site. What should the managers try first to cut the litter?"},
          {"vi":"Đặt thùng rác ở sân sau","en":"Put bins in the back yard"},
          [{"vi":"Đặt thêm thùng rác ở cổng","en":"Add more bins at the gate","loi":{"vi":"Thử so số rác rơi ở cổng với ba chỗ còn lại.","en":"Compare the litter at the gate with the other three spots."}},
            {"vi":"Bớt thùng rác ở đền chính","en":"Take bins away from the temple","loi":{"vi":"Thử nhìn xem chỗ ít thùng thì rác rơi nhiều hay ít.","en":"Look at whether spots with fewer bins have more or less litter."}},
            {"vi":"Dời hết thùng rác ra vườn","en":"Move all the bins to the garden","loi":{"vi":"Nếu làm vậy, ba chỗ còn lại sẽ có mấy thùng? Thử đoán số rác ở đó.","en":"If so, how many bins would the other three spots have? Guess the litter there."}}],
          {"vi":"Sân sau không có thùng rác và có tới 19 món rác rơi, nhiều nhất. Có chỗ bỏ rác gần đó thì khách dễ giữ sạch hơn.","en":"The back yard has no bins and 19 pieces of litter, the most of all. A bin nearby makes it easier for visitors to keep it clean."},
          {"loai":"bang","cot":[{"vi":"Chỗ","en":"Spot"},{"vi":"Thùng rác","en":"Bins"},{"vi":"Rác rơi","en":"Litter"}],"hang":[[{"vi":"Cổng","en":"Gate"},{"vi":"3","en":"3"},{"vi":"2","en":"2"}],[{"vi":"Đền chính","en":"Temple"},{"vi":"2","en":"2"},{"vi":"4","en":"4"}],[{"vi":"Vườn","en":"Garden"},{"vi":"2","en":"2"},{"vi":"3","en":"3"}],[{"vi":"Sân sau","en":"Back yard"},{"vi":"0","en":"0"},{"vi":"19","en":"19"}]],"alt":{"vi":"Bảng: Cổng 3 thùng rác, 2 món rác rơi; Đền chính 2 thùng, 4 món; Vườn 2 thùng, 3 món; Sân sau 0 thùng, 19 món.","en":"Table: Gate 3 bins, 2 pieces of litter; Temple 2 bins, 4 pieces; Garden 2 bins, 3 pieces; Back yard 0 bins, 19 pieces."}}),
        q("s3-lm-care-tt4", "s3-landmarks", 1,
          {"vi":"Trong vườn tre ở khu di tích, Sơn định khắc tên lên thân tre và nói: \"Tre lớn lên thì vết khắc sẽ mất.\" Sơn nói đúng không?","en":"In a bamboo garden at a heritage site, Son wants to carve a name on a stem and says, \"The mark will go away as the bamboo grows.\" Is Son right?"},
          {"vi":"Không, vết khắc còn mãi và làm hại cây","en":"No, the mark stays and harms the plant"},
          [{"vi":"Đúng, cây lớn lên thì vỏ tự liền lại","en":"Yes, the skin heals as the plant grows","loi":{"vi":"Thử nhớ lại những thân tre cũ bị khắc chữ ở nơi con từng đi. Chữ có biến mất không?","en":"Think of old carved bamboo stems you may have seen. Did the letters go away?"}},
            {"vi":"Đúng, chỉ đồ cổ bằng đá mới cần giữ","en":"Yes, only old stone things need care","loi":{"vi":"Khu di tích có cả cây cối, lối đi, nhà cửa. Khách tới sau muốn thấy vườn tre thế nào?","en":"A heritage site has plants, paths and buildings too. How would later visitors like to see the garden?"}},
            {"vi":"Không, nên khắc ở gốc cho kín hơn","en":"No, it is better to carve near the base","loi":{"vi":"Khắc chỗ kín thì cây có bớt bị cắt vào thân không?","en":"If the carving is hidden, is the stem cut any less?"}}],
          {"vi":"Thân tre mọc xong thì không dày thêm, nên vết khắc ở lại mãi và cây dễ hỏng. Muốn làm kỉ niệm, con chụp ảnh hoặc vẽ lại vườn tre.","en":"A grown bamboo stem does not get any thicker, so the mark stays and the plant can be damaged. For a memory, take a photo or draw the garden."})
      ]
    },
    {
      id: "tnxh3-hb-gia-dinh-truong-hoc", title: {"vi":"TNXH 3 · Hai bước: gia đình, trường học và giữ mắt","en":"Science 3 · Two steps: family, school and eye care"}, goal: GOAL,
      levels: [
        lv("s3-ec-habit", "Khoảng cách và ánh sáng khi đọc", "Reading distance and light"),
        lv("s3-ec-plan", "Giờ nghỉ mắt, giờ chơi ngoài trời", "Eye breaks and outdoor time"),
        lv("s3-mv-time", "Giờ tham quan", "Visiting times"),
        lv("s3-mv-ticket", "Tiền vé và khoản chi", "Tickets and costs"),
        lv("s3-fr-kin", "Họ nội, họ ngoại", "Both sides of the family"),
        lv("s3-fr-days", "Ngày kỉ niệm của gia đình", "Family special days"),
        lv("s3-st-know", "Tìm hiểu truyền thống trường", "Learning about school traditions"),
        lv("s3-st-keep", "Giữ gìn truyền thống trường", "Keeping school traditions")
      ],
      questions: [
        q("s3-ec-habit-tt3", "s3-eye-care", 1,
          {"vi":"Đoạn trên thước chỉ phần khoảng cách mắt–vở giả sử của bạn Kiên còn thiếu so với mốc 25 cm trong bài. Hiện tại mắt Kiên cách vở bao nhiêu cm?","en":"The ruler shows how many cm Kien's eye-to-notebook distance is short of the 25 cm lesson benchmark. How far are Kien's eyes from the notebook now?"},
          {"vi":"17 cm","en":"17 cm"},
          [{"vi":"8 cm","en":"8 cm","loi":{"vi":"Số này mới là phần còn thiếu trên thước. Thử lấy 8 cm cộng thêm 8 cm xem có tới 25 cm không.","en":"That is only the missing part on the ruler. Add 8 cm to 8 cm to see if it reaches 25 cm."}},
            {"vi":"33 cm","en":"33 cm","loi":{"vi":"Khoảng cách của Kiên đang ngắn hơn mốc 25 cm chứ không dài hơn. Thử đối chiếu lại với mốc 25 cm.","en":"Kien's distance is shorter than 25 cm, not longer. Compare again with the 25 cm mark."}},
            {"vi":"18 cm","en":"18 cm","loi":{"vi":"Thử cộng ngược 18 cm với số cm đọc trên thước xem có bằng đúng 25 cm không.","en":"Add 18 cm to the ruler reading and check if the sum equals 25 cm."}}],
          {"vi":"Trên thước, phần còn thiếu là 8 cm. Vì mắt Kiên ngắn hơn mốc 25 cm đúng 8 cm nên khoảng cách hiện tại là 25 − 8 = 17 cm.","en":"The ruler shows 8 cm short. Since Kien's eyes are 8 cm closer than 25 cm, the current distance is 25 − 8 = 17 cm."},
          {"loai":"thuoc","dai":12,"tu":0,"den":8,"nhan":{"vi":"Phần thiếu","en":"Short by"},"alt":{"vi":"Thước cm dài 12 cm đo phần khoảng cách còn thiếu từ vạch 0 đến vạch 8 cm.","en":"A 12 cm ruler measuring the missing distance from 0 to 8 cm."}}),
        q("s3-ec-habit-tt4", "s3-eye-care", 3,
          {"vi":"Nhìn bảng góc học tập giả sử của bốn bạn. Bạn nào vừa đặt đèn không bị tay viết che bóng vừa đạt mốc 25 cm trong bài?","en":"Look at the table of four study desks. Who both avoids hand shadows on the page and meets the 25 cm lesson benchmark?"},
          {"vi":"Bình","en":"Binh"},
          [{"vi":"An","en":"An","loi":{"vi":"An đạt mốc 25 cm nhưng hãy kiểm tra phía đặt đèn so với tay cầm bút của An.","en":"An meets 25 cm, but check which side the lamp is on compared with An's writing hand."}},
            {"vi":"Chi","en":"Chi","loi":{"vi":"Chi đặt đèn ngược phía tay viết nhưng hãy so cột Khoảng cách với mốc 25 cm.","en":"Chi's lamp side is good, but compare the Distance column with 25 cm."}},
            {"vi":"Dũng","en":"Dung","loi":{"vi":"Hãy kiểm tra cả hai điều kiện của Dũng: phía đặt đèn và khoảng cách mắt–vở.","en":"Check both of Dung's columns: lamp side and eye-to-notebook distance."}}],
          {"vi":"Bình viết tay trái, đặt đèn bên phải nên không bị bóng tay che, và mắt cách vở 27 cm (đạt mốc 25 cm). Ba bạn kia đều thiếu ít nhất một điều kiện.","en":"Binh writes with the left hand, places the lamp on the right (no shadow), and sits 27 cm away (meets 25 cm)."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Tay","en":"Hand"},{"vi":"Đèn","en":"Lamp"},{"vi":"Cách","en":"Dist"}],"hang":[["An",{"vi":"Phải","en":"Right"},{"vi":"Phải","en":"Right"},"26 cm"],[{"vi":"Bình","en":"Binh"},{"vi":"Trái","en":"Left"},{"vi":"Phải","en":"Right"},"27 cm"],["Chi",{"vi":"Phải","en":"Right"},{"vi":"Trái","en":"Left"},"15 cm"],[{"vi":"Dũng","en":"Dung"},{"vi":"Trái","en":"Left"},{"vi":"Trái","en":"Left"},"18 cm"]],"alt":{"vi":"Bảng bốn bạn: An tay phải, đèn phải, 26 cm; Bình tay trái, đèn phải, 27 cm; Chi tay phải, đèn trái, 15 cm; Dũng tay trái, đèn trái, 18 cm.","en":"Table of four students: An right hand, right lamp, 26 cm; Binh left hand, right lamp, 27 cm; Chi right hand, left lamp, 15 cm; Dung left hand, left lamp, 18 cm."}}),
        q("s3-ec-plan-tt3", "s3-eye-care", 0,
          {"vi":"Buổi tối, đồng hồ chỉ giờ nghỉ mắt lần thứ nhất của bé Hà sau 20 phút đọc sách theo quy tắc 20-20-20 (giả sử). Hà bắt đầu đọc lúc mấy giờ?","en":"In the evening, the clock shows Ha's first eye break after 20 minutes of reading using the 20-20-20 rule. What time did Ha start reading?"},
          {"vi":"8 giờ 05 phút tối","en":"8:05 PM"},
          [{"vi":"8 giờ 45 phút tối","en":"8:45 PM","loi":{"vi":"Giờ bắt đầu phải sớm hơn giờ nghỉ mắt trên đồng hồ. Thử quay ngược kim phút lùi lại 20 phút.","en":"The start time must be earlier than the break time. Turn the minute hand back 20 minutes."}},
            {"vi":"8 giờ 15 phút tối","en":"8:15 PM","loi":{"vi":"Thử cộng thêm 20 phút vào 8 giờ 15 phút xem có khớp giờ chỉ trên đồng hồ không.","en":"Add 20 minutes to 8:15 PM and see if it matches the clock."}},
            {"vi":"7 giờ 45 phút tối","en":"7:45 PM","loi":{"vi":"Thử đếm tiến từ 7 giờ 45 phút thêm 20 phút xem kim phút dừng ở số nào.","en":"Count forward 20 minutes from 7:45 PM and check if it matches the clock."}}],
          {"vi":"Đồng hồ chỉ 8 giờ 25 phút tối. Lùi lại 20 phút (25 − 20 = 5), bé Hà bắt đầu đọc sách lúc 8 giờ 05 phút tối.","en":"The clock shows 8:25 PM. Counting back 20 minutes (25 − 20 = 5), Ha started reading at 8:05 PM."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":25,"nhan":{"vi":"Lần nghỉ 1 (tối)","en":"Break 1 (PM)"}}],"alt":{"vi":"Đồng hồ kim chỉ 8 giờ 25 phút buổi tối, ghi nhãn Lần nghỉ 1.","en":"Analogue clock showing 8:25 in the evening, labelled Break 1."}}),
        q("s3-ec-plan-tt4", "s3-eye-care", 2,
          {"vi":"Hai đồng hồ ghi giờ bé Minh chơi ngoài sân buổi chiều (giả sử). Sáng nay Minh đã chơi ngoài trời 60 phút. Minh nói hôm nay đã đủ 120 phút ngoài trời. Minh nói đúng hay sai?","en":"The clocks show Minh's afternoon outdoor playtime. Minh also played outside for 60 minutes this morning and says that makes 120 minutes today. Is Minh right?"},
          {"vi":"Sai, tổng mới được 110 phút nên còn thiếu 10 phút","en":"No, the total is 110 minutes, still 10 minutes short"},
          [{"vi":"Đúng, vì buổi chiều Minh chơi đúng 60 phút nữa","en":"Yes, because Minh played another 60 minutes in the afternoon","loi":{"vi":"Thử đếm từng khoảng 5 phút từ kim phút đồng hồ đầu đến đồng hồ sau xem được mấy phút.","en":"Count by 5s from the first clock's minute hand to the second clock's minute hand."}},
            {"vi":"Đúng, vì buổi chiều Minh chơi tới 70 phút nên dư 10 phút","en":"Yes, because Minh played 70 minutes in the afternoon, 10 extra","loi":{"vi":"Từ 4 giờ 10 đến 5 giờ 00 chưa tới trọn 1 giờ. Hãy đếm lại số phút buổi chiều.","en":"From 4:10 to 5:00 is less than a full hour. Recount the afternoon minutes."}},
            {"vi":"Sai, tổng mới được 100 phút nên còn thiếu 20 phút","en":"No, the total is 100 minutes, still 20 minutes short","loi":{"vi":"Thử cộng 40 phút vào 4 giờ 10 phút xem đã tới 5 giờ 00 phút chưa.","en":"Add 40 minutes to 4:10 PM and see if it reaches 5:00 PM."}}],
          {"vi":"Buổi chiều từ 4 giờ 10 phút đến 5 giờ 00 phút là 50 phút. Cả hai buổi là 60 + 50 = 110 phút, còn thiếu 120 − 110 = 10 phút.","en":"From 4:10 to 5:00 PM is 50 minutes. Both sessions make 60 + 50 = 110 minutes, which is 120 − 110 = 10 minutes short."},
          {"loai":"dong-ho","mat":[{"gio":4,"phut":10,"nhan":{"vi":"Ra sân (chiều)","en":"Start (PM)"}},{"gio":5,"phut":0,"nhan":{"vi":"Vào nhà (chiều)","en":"End (PM)"}}],"alt":{"vi":"Hai đồng hồ buổi chiều: Ra sân chỉ 4 giờ 10 phút, Vào nhà chỉ 5 giờ 00 phút.","en":"Two afternoon clocks: Start shows 4:10 PM, End shows 5:00 PM."}}),
        q("s3-mv-time-tt3", "s3-museum-visit", 2,
          {"vi":"Đồng hồ chỉ giờ lớp 3C ra khỏi bảo tàng buổi sáng sau khi tham quan đúng 45 phút (giả sử). Cả lớp đã vào cổng lúc mấy giờ?","en":"The clock shows when Class 3C left the museum in the morning after a 45-minute visit. What time did the class enter?"},
          {"vi":"9 giờ 30 phút sáng","en":"9:30 AM"},
          [{"vi":"11 giờ 00 phút sáng","en":"11:00 AM","loi":{"vi":"Giờ vào cổng phải sớm hơn giờ ra cổng trên đồng hồ. Thử quay ngược kim phút lùi lại 45 phút.","en":"Entry time must be earlier than exit time. Turn the minute hand back 45 minutes."}},
            {"vi":"9 giờ 40 phút sáng","en":"9:40 AM","loi":{"vi":"Thử cộng thêm 45 phút vào 9 giờ 40 phút xem kim phút có dừng đúng 10 giờ 15 phút không.","en":"Add 45 minutes to 9:40 AM and check if it lands on 10:15 AM."}},
            {"vi":"9 giờ 70 phút sáng","en":"9:70 AM","loi":{"vi":"Một giờ chỉ có 60 phút, không có 70 phút. Thử tách 45 phút thành 15 phút và 30 phút rồi lùi dần.","en":"An hour has 60 minutes, not 70. Split 45 minutes into 15 and 30 and count back."}}],
          {"vi":"Đồng hồ chỉ 10 giờ 15 phút sáng. Lùi 15 phút về 10 giờ 00, lùi tiếp 30 phút nữa được 9 giờ 30 phút sáng.","en":"The clock shows 10:15 AM. Counting back 15 minutes gives 10:00 AM, and 30 minutes more gives 9:30 AM."},
          {"loai":"dong-ho","mat":[{"gio":10,"phut":15,"nhan":{"vi":"Giờ ra cổng (sáng)","en":"Exit time (AM)"}}],"alt":{"vi":"Đồng hồ kim chỉ 10 giờ 15 phút buổi sáng, ghi nhãn Giờ ra cổng.","en":"Analogue clock showing 10:15 in the morning, labelled Exit time."}}),
        q("s3-mv-time-tt4", "s3-museum-visit", 0,
          {"vi":"Bảo tàng nghỉ trưa lúc 11 giờ 30 phút sáng (giả sử). Đồng hồ chỉ giờ đoàn đến cổng. Xem khu chính cần đúng 1 giờ. Đoàn có kịp xem xong trước giờ nghỉ trưa không?","en":"The museum closes for lunch at 11:30 AM. The clock shows when a group arrives at the gate. Touring the main hall takes 1 hour. Will they finish before lunch?"},
          {"vi":"Có kịp, xem xong lúc 11 giờ 25 phút sáng, còn dư 5 phút","en":"Yes, they finish at 11:25 AM with 5 minutes to spare"},
          [{"vi":"Không kịp, vì xem xong lúc 11 giờ 35 phút sáng, trễ 5 phút","en":"No, they finish at 11:35 AM, 5 minutes late","loi":{"vi":"Thử đọc kĩ lại vị trí kim phút trên đồng hồ rồi cộng thêm đúng 1 giờ.","en":"Read the minute hand carefully on the clock and add exactly 1 hour."}},
            {"vi":"Không kịp, vì từ 10 giờ 25 đến 11 giờ 30 chỉ 55 phút","en":"No, there are only 55 minutes from 10:25 AM to 11:30 AM","loi":{"vi":"Thử đếm từ 10 giờ 25 phút lên 11 giờ 25 phút là 60 phút, rồi xem còn mấy phút tới 11 giờ 30.","en":"From 10:25 AM to 11:25 AM is 60 minutes; see how many minutes remain until 11:30."}},
            {"vi":"Vừa khít giờ nghỉ trưa lúc 11 giờ 30 phút, không dư phút nào","en":"Just in time at 11:30 AM with zero minutes left","loi":{"vi":"Thử cộng 60 phút vào 10 giờ 25 phút xem có ra đúng 11 giờ 30 phút không.","en":"Add 60 minutes to 10:25 AM and check if it equals 11:30 AM."}}],
          {"vi":"Đồng hồ chỉ 10 giờ 25 phút sáng. Thêm 1 giờ xem khu chính là 11 giờ 25 phút sáng, sớm hơn giờ nghỉ trưa (11 giờ 30) đúng 5 phút nên kịp.","en":"The clock shows 10:25 AM. Adding 1 hour gives 11:25 AM, which is 5 minutes before the 11:30 AM lunch break."},
          {"loai":"dong-ho","mat":[{"gio":10,"phut":25,"nhan":{"vi":"Đến cổng (sáng)","en":"Arrival (AM)"}}],"alt":{"vi":"Đồng hồ kim chỉ 10 giờ 25 phút buổi sáng, ghi nhãn Đến cổng.","en":"Analogue clock showing 10:25 in the morning, labelled Arrival."}}),
        q("s3-mv-ticket-tt3", "s3-museum-visit", 3,
          {"vi":"Biểu đồ ghi giá vé và gửi xe giả sử ở bảo tàng (nghìn đồng). Sau khi mua 1 vé người lớn, 2 vé trẻ em và gửi 1 xe, bác Hưng còn thừa 40 nghìn đồng. Lúc đầu bác có bao nhiêu?","en":"The chart shows museum fees in thousand dong. After buying 1 adult ticket, 2 child tickets, and 1 parking pass, Uncle Hung has 40 thousand dong left. How much was there at the start?"},
          {"vi":"100 nghìn đồng","en":"100 thousand dong"},
          [{"vi":"60 nghìn đồng","en":"60 thousand dong","loi":{"vi":"Số này mới là tổng tiền bác Hưng đã trả. Thử lấy 60 trừ tổng tiền vé xem có dư 40 không.","en":"That is only the amount spent. Check if starting with 60 leaves 40 thousand dong."}},
            {"vi":"90 nghìn đồng","en":"90 thousand dong","loi":{"vi":"Cách này thiếu một khoản chi trong biểu đồ. Thử cộng đủ 1 vé lớn, 2 vé trẻ em, 1 gửi xe rồi cộng tiền thừa.","en":"One fee was missed. Add 1 adult, 2 child tickets, 1 parking fee, and the leftover money."}},
            {"vi":"80 nghìn đồng","en":"80 thousand dong","loi":{"vi":"Thử lấy 80 nghìn đồng trừ đi tổng tiền đã chi trong biểu đồ xem có còn đúng 40 nghìn đồng không.","en":"Subtract all spent fees from 80 thousand dong to see if 40 thousand dong remains."}}],
          {"vi":"Tổng tiền đã trả là 30 + 10 × 2 + 10 = 60 nghìn đồng. Vì còn thừa 40 nghìn đồng nên lúc đầu bác Hưng có 60 + 40 = 100 nghìn đồng.","en":"Total spent is 30 + 10 × 2 + 10 = 60 thousand dong. With 40 thousand left, he started with 60 + 40 = 100 thousand dong."},
          {"loai":"cot","donVi":{"vi":"nghìn đ","en":"k VND"},"vach":10,"cot":[{"so":30,"nhan":{"vi":"Vé lớn","en":"Adult"}},{"so":10,"nhan":{"vi":"Vé trẻ","en":"Child"}},{"so":10,"nhan":{"vi":"Gửi xe","en":"Parking"}}],"alt":{"vi":"Biểu đồ cột giá tiền tính bằng nghìn đồng: Vé lớn 30, Vé trẻ 10, Gửi xe 10.","en":"Bar chart of fees in thousand dong: Adult 30, Child 10, Parking 10."}}),
        q("s3-mv-ticket-tt4", "s3-museum-visit", 1,
          {"vi":"Ở một di tích, giá vé giả sử là 25 000 đồng một người lớn và 10 000 đồng một trẻ em. Nhóm 1 người lớn và 3 trẻ em mang 50 000 đồng. Hà nói đủ mua vé. Hà tính đúng hay sai?","en":"At a relic site, tickets cost 25 000 VND per adult and 10 000 VND per child. A group of 1 adult and 3 children brings 50 000 VND. Ha says it is enough. Is Ha right?"},
          {"vi":"Sai, tổng tiền vé là 55 000 đồng nên còn thiếu 5 000 đồng","en":"No, tickets total 55 000 VND, so they are 5 000 VND short"},
          [{"vi":"Đúng, vì tổng tiền vé chỉ hết 35 000 đồng, dư 15 000 đồng","en":"Yes, tickets cost only 35 000 VND, with 15 000 VND left","loi":{"vi":"Số này mới tính cho 1 trẻ em thay vì 3 trẻ em. Thử cộng đủ tiền vé cho cả 3 bạn nhỏ.","en":"That counts only 1 child instead of 3. Add tickets for all 3 children."}},
            {"vi":"Đúng, vì tổng tiền vé là 45 000 đồng, còn dư 5 000 đồng","en":"Yes, tickets total 45 000 VND, with 5 000 VND left","loi":{"vi":"Thử đếm lại số trẻ em trong nhóm rồi tính tiền 3 vé trẻ em trước khi cộng vé người lớn.","en":"Recount the children and find the cost of 3 child tickets before adding the adult ticket."}},
            {"vi":"Sai, tổng tiền vé là 65 000 đồng nên thiếu 15 000 đồng","en":"No, tickets total 65 000 VND, so they are 15 000 VND short","loi":{"vi":"Thử kiểm tra lại xem nhóm có mấy người lớn và mấy trẻ em rồi cộng từng khoản.","en":"Check how many adults and children are in the group, then add each part again."}}],
          {"vi":"Tiền 3 vé trẻ em là 10 000 × 3 = 30 000 đồng. Cộng 1 vé người lớn: 25 000 + 30 000 = 55 000 đồng, nhiều hơn 50 000 đồng nên thiếu 5 000 đồng.","en":"3 child tickets cost 10 000 × 3 = 30 000 VND. Plus 1 adult ticket: 25 000 + 30 000 = 55 000 VND, which is 5 000 VND over 50 000 VND."}),
        q("s3-fr-kin-tt3", "s3-family-relatives", 1,
          {"vi":"Trong câu chuyện về gia đình bạn Mai (giả sử), Mai gọi em gái ruột của bà Lan là dì và gọi em trai ruột của bà Lan là cậu. Bà Lan là ai của Mai?","en":"In a story about Mai's family, Mai calls Mrs. Lan's younger sister 'dì' (maternal aunt) and Mrs. Lan's younger brother 'cậu' (maternal uncle). Who is Mrs. Lan to Mai?"},
          {"vi":"Mẹ của Mai","en":"Mai's mother"},
          [{"vi":"Cô ruột của Mai","en":"Mai's paternal aunt","loi":{"vi":"Cô là người bên họ nội. Hãy xem lại cách gọi dì và cậu thuộc bên họ nào.","en":"A paternal aunt is on the father's side. Check which side 'dì' and 'cậu' belong to."}},
            {"vi":"Bà nội của Mai","en":"Mai's paternal grandmother","loi":{"vi":"Em gái, em trai của bà nội không gọi là dì và cậu. Hãy kiểm tra lại họ ngoại gồm những ai.","en":"A paternal grandmother's siblings are not called 'dì' and 'cậu'. Check who is on the mother's side."}},
            {"vi":"Bác gái bên họ nội của Mai","en":"Mai's aunt on the father's side","loi":{"vi":"Dì và cậu là em gái, em trai ruột của ai trong gia đình? Hãy suy ngược từ hai cách gọi này.","en":"Whose siblings are called 'dì' and 'cậu'? Work backward from those two titles."}}],
          {"vi":"Em gái ruột của mẹ gọi là dì, em trai ruột của mẹ gọi là cậu (họ ngoại). Vì Mai gọi em của bà Lan là dì và cậu nên bà Lan là mẹ của Mai.","en":"A mother's younger sister is called 'dì' and younger brother is 'cậu' (maternal side). So Mrs. Lan is Mai's mother."}),
        q("s3-fr-kin-tt4", "s3-family-relatives", 3,
          {"vi":"Biểu đồ tranh ghi số người thân họ ngoại đến họp mặt ở nhà bạn Bình (giả sử, 1 hình = 1 người). Ngoài ra có 2 người hàng xóm sang chơi. Có tất cả mấy người thân họ ngoại?","en":"The pictograph shows maternal relatives at Binh's gathering (1 icon = 1 person). Two neighbours also visit. How many maternal relatives are there in total?"},
          {"vi":"7 người","en":"7 people"},
          [{"vi":"9 người","en":"9 people","loi":{"vi":"Số này đã cộng thêm cả 2 người hàng xóm. Hãy chỉ đếm những người thân họ ngoại trong biểu đồ.","en":"This included the 2 neighbours. Count only the maternal relatives shown on the chart."}},
            {"vi":"5 người","en":"5 people","loi":{"vi":"Cách này đã bỏ sót một hàng trên biểu đồ. Hãy đếm đủ cả ông bà ngoại, dì và cậu.","en":"One row on the chart was missed. Count grandparents, aunts, and uncles together."}},
            {"vi":"3 người","en":"3 people","loi":{"vi":"Cậu và ông bà ngoại đều là người thân họ ngoại chứ không chỉ có dì. Hãy đếm đủ ba hàng.","en":"Uncles and grandparents are also maternal relatives, not just aunts. Count all three rows."}}],
          {"vi":"Họ ngoại gồm ông bà ngoại (2), các dì (3) và các cậu (2): tổng là 2 + 3 + 2 = 7 người. Hàng xóm không tính vào họ hàng.","en":"Maternal relatives include maternal grandparents (2), aunts (3), and uncles (2): 2 + 3 + 2 = 7 people. Neighbours are not relatives."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"người","en":"people"},"hang":[{"soHinh":2,"nhan":{"vi":"Ông bà ngoại","en":"Grandparents"}},{"soHinh":3,"nhan":{"vi":"Dì","en":"Aunts"}},{"soHinh":2,"nhan":{"vi":"Cậu","en":"Uncles"}}],"alt":{"vi":"Biểu đồ tranh (1 hình = 1 người): Ông bà ngoại 2 hình, Dì 3 hình, Cậu 2 hình.","en":"Pictograph (1 icon = 1 person): Grandparents 2 icons, Aunts 3 icons, Uncles 2 icons."}}),
        q("s3-fr-days-tt3", "s3-family-relatives", 0,
          {"vi":"Trong một buổi sum họp gia đình bạn Khánh (giả sử), mọi người cùng nghe người lớn kể chuyện cũ về cụ cố đã mất và xem lại ảnh xưa. Đó là dịp nào?","en":"At a gathering in Khanh's family, everyone listens to stories about a late great-grandparent and looks at old photos. Which family occasion is this?"},
          {"vi":"Ngày giỗ tổ tiên","en":"Ancestors' memorial day"},
          [{"vi":"Lễ mừng thọ ông bà","en":"A long-life party for grandparents","loi":{"vi":"Lễ mừng thọ chúc người đang sống khoẻ mạnh. Hãy đọc lại xem cả nhà đang nhớ về ai.","en":"A long-life party wishes health to someone living. Reread who the family is remembering."}},
            {"vi":"Tiệc sinh nhật của Khánh","en":"Khanh's birthday party","loi":{"vi":"Sinh nhật mừng ngày một người ra đời. Hãy đọc lại các câu chuyện và tấm ảnh nói về ai.","en":"A birthday celebrates the day someone was born. Reread who the stories and photos are about."}},
            {"vi":"Đêm rằm Trung thu","en":"Mid-Autumn Festival night","loi":{"vi":"Trung thu thường có đèn lồng, bánh và trăng tròn. Hãy tìm xem đề có những dấu hiệu đó không.","en":"Mid-Autumn has lanterns, cakes and a full moon. Look for those signs in the question."}}],
          {"vi":"Ngày giỗ tổ tiên là dịp gia đình, họ hàng sum họp để tưởng nhớ người đã mất và nghe kể chuyện xưa về ông bà, cụ cố.","en":"An ancestors' memorial day is when family gathers to honour loved ones who passed away and share old stories."}),
        q("s3-fr-days-tt4", "s3-family-relatives", 2,
          {"vi":"Sinh nhật bà là thứ Năm, ngày 15. Cả nhà muốn mừng vào Chủ nhật ngay sau đó. Trên thiệp mời, bé Hà ghi ngày mấy?","en":"Grandma's birthday is Thursday the 15th. The family will celebrate on the very next Sunday. Which date should Ha write on the invitation?"},
          {"vi":"Ngày 18","en":"The 18th"},
          [{"vi":"Ngày 17","en":"The 17th","loi":{"vi":"Thử viết lịch từ thứ Năm ngày 15, mỗi thứ một ngày, xem ngày này là thứ mấy.","en":"Write the calendar from Thursday the 15th, one day at a time. Which weekday is this date?"}},
            {"vi":"Ngày 19","en":"The 19th","loi":{"vi":"Thử đếm từng ngày sau thứ Năm: thứ Sáu là ngày mấy? Đếm tiếp tới Chủ nhật.","en":"Count each day after Thursday: which date is Friday? Keep counting to Sunday."}},
            {"vi":"Ngày 22","en":"The 22nd","loi":{"vi":"Cộng thêm 7 ngày thì lại rơi vào thứ mấy? Thử đếm từng ngày.","en":"If you add 7 days, which weekday do you land on? Count day by day."}}],
          {"vi":"Thứ Sáu là ngày 16, thứ Bảy là ngày 17, Chủ nhật là ngày 18.","en":"Friday is the 16th, Saturday is the 17th and Sunday is the 18th."}),
        q("s3-st-know-tt3", "s3-school-tradition", 2,
          {"vi":"Năm 2019, một trường tiểu học (giả sử) mừng tròn 25 năm thành lập. Đến năm 2026, trường được bao nhiêu năm?","en":"In 2019, a primary school celebrated 25 years since it opened. How old will the school be in 2026?"},
          {"vi":"32 năm","en":"32 years"},
          [{"vi":"7 năm","en":"7 years","loi":{"vi":"Số này mới là thời gian từ buổi lễ tới năm 2026. Trước buổi lễ, trường đã có chưa?","en":"This is only the time from the party to 2026. Was the school there before the party?"}},
            {"vi":"18 năm","en":"18 years","loi":{"vi":"Càng về sau trường nhiều tuổi hơn hay ít tuổi hơn lúc làm lễ?","en":"As time goes on, is the school older or younger than at the party?"}},
            {"vi":"33 năm","en":"33 years","loi":{"vi":"Thử tính xem năm 2020 trường được bao nhiêu năm, rồi đếm tiếp tới 2026.","en":"Work out how old the school was in 2020, then count on to 2026."}}],
          {"vi":"Từ 2019 đến 2026 là 2026 − 2019 = 7 năm. Trường được 25 + 7 = 32 năm.","en":"From 2019 to 2026 is 2026 − 2019 = 7 years. The school is 25 + 7 = 32 years old."}),
        q("s3-st-know-tt4", "s3-school-tradition", 0,
          {"vi":"Nhìn bảng lịch truyền thống quen thuộc của năm học. Hoạt động nào vừa diễn ra ở Học kì II vừa giúp rèn luyện thể lực và tinh thần đoàn kết?","en":"Look at the school year calendar table. Which event both takes place in Term II and builds physical fitness and teamwork?"},
          {"vi":"Hội khoẻ (Tháng 3)","en":"Sports Day (March)"},
          [{"vi":"Khai giảng (Tháng 9)","en":"Opening (September)","loi":{"vi":"Hãy kiểm tra lại cột Học kì của lễ Khai giảng xem có thuộc Học kì II không.","en":"Check the Term column for Opening Day to see if it is in Term II."}},
            {"vi":"Nhà giáo (Tháng 11)","en":"Teachers (November)","loi":{"vi":"Ngày Nhà giáo diễn ra ở học kì nào? Hãy đối chiếu cả hai điều kiện trong đề.","en":"Which term is Teachers' Day in? Check both conditions in the question."}},
            {"vi":"Tổng kết (Tháng 5)","en":"Closing (May)","loi":{"vi":"Lễ Tổng kết ở Học kì II nhưng là dịp tổng kết năm học, không phải ngày hội thi thể thao.","en":"Closing Day is in Term II, but it reviews the year rather than hosting sports."}}],
          {"vi":"Hội khoẻ Phù Đổng diễn ra vào Tháng 3 (Học kì II) với các môn thi thể thao rèn sức khoẻ và tinh thần đoàn kết, đạt cả hai điều kiện.","en":"Sports Day takes place in March (Term II) and features athletic events that build fitness and teamwork."},
          {"loai":"bang","cot":[{"vi":"Ngày hội","en":"Event"},{"vi":"Tháng","en":"Month"},{"vi":"Học kì","en":"Term"}],"hang":[[{"vi":"Lễ 5/9","en":"Opening"},{"vi":"Tháng 9","en":"Sep"},{"vi":"Học kì I","en":"Term I"}],[{"vi":"Nhà giáo","en":"Teachers"},{"vi":"Tháng 11","en":"Nov"},{"vi":"Học kì I","en":"Term I"}],[{"vi":"Hội khoẻ","en":"Sports"},{"vi":"Tháng 3","en":"Mar"},{"vi":"Học kì II","en":"Term II"}],[{"vi":"Tổng kết","en":"Closing"},{"vi":"Tháng 5","en":"May"},{"vi":"Học kì II","en":"Term II"}]],"alt":{"vi":"Bảng 4 ngày hội: Lễ 5/9 (Khai giảng) Tháng 9 Học kì I; Nhà giáo Tháng 11 Học kì I; Hội khoẻ Tháng 3 Học kì II; Tổng kết Tháng 5 Học kì II.","en":"Table of 4 events: Opening Sep Term I; Teachers Nov Term I; Sports Mar Term II; Closing May Term II."}}),
        q("s3-st-keep-tt3", "s3-school-tradition", 3,
          {"vi":"Lớp 3A góp một tấm ảnh cho phòng truyền thống. Nhiều năm sau, ai xem cũng hỏi: \"Đây là lớp nào, chụp lúc nào?\" Khi góp ảnh, lớp nên ghi gì ở bảng tên bên dưới?","en":"Class 3A gives a photo to the school history room. Years later, everyone asks, \"Which class is this, and when was it taken?\" What should the class have written on the label?"},
          {"vi":"Tên lớp, năm học và dịp chụp ảnh","en":"The class, the school year and the event"},
          [{"vi":"Tên tiệm in ảnh và khổ của tấm ảnh","en":"The print shop and the size of the photo","loi":{"vi":"Biết khổ ảnh rồi thì người xem đã trả lời được câu hỏi kia chưa?","en":"Would the size of the photo answer the visitors' question?"}},
            {"vi":"Lời khen tấm ảnh rất đẹp và vui","en":"A note saying the photo is lovely and fun","loi":{"vi":"Lời khen có cho người xem biết ai ở trong ảnh không?","en":"Does praise tell visitors who is in the photo?"}},
            {"vi":"Tên người treo ảnh và ngày treo lên","en":"Who hung the photo and on which day","loi":{"vi":"Ngày treo ảnh có chắc là ngày chụp không? Hãy đọc lại hai điều người xem hỏi.","en":"Is the day it was hung sure to be the day it was taken? Reread the two things visitors ask."}}],
          {"vi":"Người xem hỏi lớp nào và chụp lúc nào. Ghi tên lớp, năm học và dịp chụp thì ảnh kể được chuyện của trường cho các khoá sau.","en":"Visitors ask which class and when. The class, year and event let the photo tell the school's story to later pupils."}),
        q("s3-st-keep-tt4", "s3-school-tradition", 1,
          {"vi":"Trường muốn giữ truyền thống yêu sách, sao cho bạn nào cũng góp sức và làm được suốt năm học. Nhìn bảng bốn kế hoạch, nên chọn kế hoạch nào?","en":"A school wants to keep its love of books alive, with every pupil helping all year long. Look at the four plans. Which one should it choose?"},
          {"vi":"Kế hoạch C","en":"Plan C"},
          [{"vi":"Kế hoạch A","en":"Plan A","loi":{"vi":"Kế hoạch này có nhiều bạn cùng làm. Hãy đọc thêm cột Bao lâu.","en":"This plan has many pupils helping. Read the How long column too."}},
            {"vi":"Kế hoạch B","en":"Plan B","loi":{"vi":"Kế hoạch này kéo dài. Hãy đọc thêm cột Ai làm.","en":"This plan goes on for a long time. Read the Who column too."}},
            {"vi":"Kế hoạch D","en":"Plan D","loi":{"vi":"Hãy đọc cả hai cột Ai làm và Bao lâu rồi so với điều trường muốn.","en":"Read both the Who and How long columns, then compare with what the school wants."}}],
          {"vi":"Truyền thống được giữ khi nhiều người cùng làm và làm đều. Chỉ Kế hoạch C có cả trường tham gia trong cả năm.","en":"A tradition lives on when many people keep it up. Only Plan C has the whole school taking part all year."},
          {"loai":"bang","cot":[{"vi":"Kế hoạch","en":"Plan"},{"vi":"Ai làm","en":"Who"},{"vi":"Bao lâu","en":"How long"}],"hang":[[{"vi":"A","en":"A"},{"vi":"Cả trường","en":"Everyone"},{"vi":"1 ngày","en":"1 day"}],[{"vi":"B","en":"B"},{"vi":"2 bạn","en":"2 pupils"},{"vi":"Cả năm","en":"All year"}],[{"vi":"C","en":"C"},{"vi":"Cả trường","en":"Everyone"},{"vi":"Cả năm","en":"All year"}],[{"vi":"D","en":"D"},{"vi":"2 bạn","en":"2 pupils"},{"vi":"1 ngày","en":"1 day"}]],"alt":{"vi":"Bảng bốn kế hoạch: A cả trường làm trong 1 ngày; B 2 bạn làm cả năm; C cả trường làm cả năm; D 2 bạn làm trong 1 ngày.","en":"Four plans: A everyone for 1 day; B 2 pupils all year; C everyone all year; D 2 pupils for 1 day."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh3: KL.tnxh3HaiBuoc3Drills };
})(typeof window === 'undefined' ? globalThis : window);

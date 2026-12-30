/* Bộ luyện Vật lí 6 ghép hai bài, phần 1: 29 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài p6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop6-ket-hop-2.test.js.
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
  var GOAL = { vi: 'Mỗi câu cần kiến thức của hai bài. Con tìm xem phải dùng bài nào trước.', en: 'Each question needs two lessons. Work out which one to use first.' };

  KL.vatly6KetHop1Drills = [
    {
      id: "vatly6-kh-do-luong", title: {"vi":"Vật lí 6 · Ghép hai bài: đo lường, kính lúp, kính hiển vi và an toàn","en":"Physics 6 · Two lessons in one: measuring, lenses, microscopes and safety"}, goal: GOAL,
      levels: [
        lv("p6-ms-tool", "Chọn dụng cụ đo", "Choosing measuring tools"),
        lv("p6-ms-read", "Đọc đúng số đo", "Reading scales correctly"),
        lv("p6-ms-apply", "Đo trong đời sống", "Measuring in daily life"),
        lv("p6-tm-convert", "Đổi đơn vị thời gian", "Converting time units"),
        lv("p6-tm-measure", "Dùng đồng hồ bấm giây", "Using a stopwatch"),
        lv("p6-is-science", "Khoa học tự nhiên và vật sống", "Natural science and living things"),
        lv("p6-is-safety", "An toàn trong phòng thực hành", "Safety in the lab"),
        lv("p6-mm-magnifier", "Dùng kính lúp", "Using a magnifier"),
        lv("p6-mm-microscope", "Dùng kính hiển vi", "Using a microscope")
      ],
      questions: [
        q("p6-ms-tool-tt5", "p6-measuring", 1,
          {"vi":"Cần đo trọng lượng túi táo khối lượng 450 g trong một lần đo và đọc chính xác tới 0,1 N (lấy 1 kg có trọng lượng 10 N). Nên chọn lực kế nào trong bảng?","en":"To measure the weight of a 450 g bag of apples in one step accurately to 0.1 N (take 1 kg as 10 N), which spring scale in the table should be chosen?"},
          {"vi":"Lực kế B","en":"Scale B"},
          [{"vi":"Lực kế A","en":"Scale A","loi":{"vi":"Lực kế này đọc rất nhỏ nhưng hãy đổi 450 g ra niutơn rồi so với giới hạn đo.","en":"This scale reads very finely, so convert 450 g to newtons and compare with its max limit."}},
            {"vi":"Lực kế C","en":"Scale C","loi":{"vi":"Giới hạn đo đủ lớn nhưng độ chia nhỏ nhất chưa khớp yêu cầu đọc tới 0,1 N.","en":"The limit is large enough, yet the smallest division does not meet the 0.1 N accuracy."}},
            {"vi":"Lực kế D","en":"Scale D","loi":{"vi":"Chọn dụng cụ có giới hạn đo lớn nhất chưa chắc đọc được chính xác từng phần mười niutơn.","en":"Picking the largest limit does not guarantee reading accurately to tenths of a newton."}}],
          {"vi":"Túi táo 450 g = 0,45 kg có trọng lượng khoảng 0,45 · 10 = 4,5 (N). Lực kế B có GHĐ 5 N lớn hơn 4,5 N và ĐCNN 0,1 N nên phù hợp.","en":"450 g = 0.45 kg weighs about 0.45 · 10 = 4.5 (N). Scale B has a 5 N limit above 4.5 N and a 0.1 N division."},
          {"loai":"bang","cot":[{"vi":"Lực kế","en":"Scale"},{"vi":"GHĐ","en":"Limit"},{"vi":"ĐCNN","en":"Division"}],"hang":[[{"vi":"Lực kế A","en":"Scale A"},"2 N","0,05 N"],[{"vi":"Lực kế B","en":"Scale B"},"5 N","0,1 N"],[{"vi":"Lực kế C","en":"Scale C"},"5 N","0,5 N"],[{"vi":"Lực kế D","en":"Scale D"},"20 N","1 N"]],"alt":{"vi":"Bảng 3 cột Lực kế, GHĐ, ĐCNN: Lực kế A 2 N và 0,05 N; Lực kế B 5 N và 0,1 N; Lực kế C 5 N và 0,5 N; Lực kế D 20 N và 1 N.","en":"3-column table Scale, Limit, Division: Scale A 2 N and 0.05 N; Scale B 5 N and 0.1 N; Scale C 5 N and 0.5 N; Scale D 20 N and 1 N."}}),
        q("p6-ms-tool-tt6", "p6-measuring", 3,
          {"vi":"Cô giáo cần bấm giờ một bạn chạy 100 m (ước lượng khoảng 14 giây) và ghi kết quả chính xác tới 0,1 s. Nên chọn đồng hồ nào trong bảng?","en":"The teacher needs to time a 100 m run (estimated around 14 seconds) accurately to 0.1 s. Which timer in the table should be chosen?"},
          {"vi":"Đồng hồ A","en":"Timer A"},
          [{"vi":"Đồng hồ B","en":"Timer B","loi":{"vi":"Độ chia nhỏ nhất 1 phút quá lớn để phân biệt các khoảng thời gian tính bằng giây.","en":"A 1-minute division is far too coarse to measure times in seconds."}},
            {"vi":"Đồng hồ C","en":"Timer C","loi":{"vi":"Độ chia nhỏ nhất đạt yêu cầu nhưng hãy so giới hạn đo 10 s với ước lượng 14 s.","en":"The smallest division matches, yet compare its 10 s limit with the 14 s estimate."}},
            {"vi":"Đồng hồ D","en":"Timer D","loi":{"vi":"Giới hạn đo đủ lớn nhưng độ chia nhỏ nhất 1 s không đọc được tới phần mười giây.","en":"The limit is large enough, but a 1 s division cannot read tenths of a second."}}],
          {"vi":"Khoảng thời gian ước lượng là 14 s và cần đọc tới 0,1 s, nên đồng hồ A (GHĐ 60 s, ĐCNN 0,1 s) đáp ứng cả hai điều kiện.","en":"The estimated time is 14 s needing 0.1 s precision, so Timer A (60 s limit, 0.1 s division) meets both needs."},
          {"loai":"bang","cot":[{"vi":"Đồng hồ","en":"Timer"},{"vi":"GHĐ","en":"Limit"},{"vi":"ĐCNN","en":"Division"}],"hang":[[{"vi":"Đồng hồ A","en":"Timer A"},"60 s","0,1 s"],[{"vi":"Đồng hồ B","en":"Timer B"},"12 h","1 min"],[{"vi":"Đồng hồ C","en":"Timer C"},"10 s","0,1 s"],[{"vi":"Đồng hồ D","en":"Timer D"},"60 min","1 s"]],"alt":{"vi":"Bảng 3 cột Đồng hồ, GHĐ, ĐCNN: Đồng hồ A 60 s và 0,1 s; Đồng hồ B 12 h và 1 min; Đồng hồ C 10 s và 0,1 s; Đồng hồ D 60 min và 1 s.","en":"3-column table Timer, Limit, Division: Timer A 60 s and 0.1 s; Timer B 12 h and 1 min; Timer C 10 s and 0.1 s; Timer D 60 min and 1 s."}}),
        q("p6-ms-read-tt5", "p6-measuring", 0,
          {"vi":"Một lò xo lúc chưa treo vật dài 3 cm. Khi treo quả nặng, lò xo đặt dọc theo thước như hình. Độ giãn của lò xo là bao nhiêu?","en":"An unstretched spring is 3 cm long. With a weight attached, it lies along the ruler as shown. What is the spring's extension?"},
          {"vi":"4,5 cm","en":"4.5 cm"},
          [{"vi":"7,5 cm","en":"7.5 cm","loi":{"vi":"Con số này là toàn bộ chiều dài lò xo lúc treo vật, chưa trừ chiều dài ban đầu.","en":"That number is the spring's full stretched length without subtracting its starting length."}},
            {"vi":"5,5 cm","en":"5.5 cm","loi":{"vi":"Phép tính này lấy 8,5 cm trừ 3 cm mà quên đầu trái lò xo đặt ở vạch 1 cm.","en":"This subtracts 3 cm from 8.5 cm while overlooking that the left end starts at 1 cm."}},
            {"vi":"8,5 cm","en":"8.5 cm","loi":{"vi":"Số chỉ ở đầu phải thước chưa phải độ giãn; cần tính chiều dài thật trước rồi trừ 3 cm.","en":"The right-end reading is not the extension; find the true length first, then subtract 3 cm."}}],
          {"vi":"Lò xo đặt từ vạch 1 cm tới 8,5 cm nên dài 8,5 − 1 = 7,5 (cm). Độ giãn là 7,5 − 3 = 4,5 (cm).","en":"The spring runs from 1 cm to 8.5 cm, so its length is 8.5 − 1 = 7.5 (cm). Its extension is 7.5 − 3 = 4.5 (cm)."},
          {"loai":"thuoc","dai":10,"tu":1,"den":8.5,"nhan":{"vi":"Lò xo","en":"Spring"},"alt":{"vi":"Thước 10 cm, vật mang nhãn Lò xo nằm từ vạch 1 cm đến vạch 8,5 cm.","en":"10 cm ruler with an object labelled Spring spanning from 1 cm to 8.5 cm."}}),
        q("p6-ms-read-tt6", "p6-measuring", 2,
          {"vi":"Trong giờ thực hành, nhóm học sinh đo nhiệt độ cốc nước ấm cùng cô giáo theo sơ đồ ba bước. Sơ đồ sai ở bước nào?","en":"During lab class, a group measures the temperature of warm water with the teacher using a three-step plan. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử kiểm tra xem trước khi đo có cần xem giới hạn đo để tránh vỡ nhiệt kế không.","en":"Check whether checking the temperature limit first helps prevent breaking the thermometer."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Xem lại việc ghi kết quả theo đúng độ chia nhỏ nhất của nhiệt kế có hợp quy tắc không.","en":"Review whether recording the reading according to the thermometer's smallest division follows the rule."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy đối chiếu lại từng bước với quy tắc an toàn và tư thế mắt khi đọc dụng cụ đo.","en":"Check all three steps carefully against lab safety and eye-position rules for reading scales."}}],
          {"vi":"Khi đọc nhiệt kế phải đặt mắt vuông góc với vạch chia ở đầu cột chất lỏng; nhìn xiên từ trên xuống sẽ làm sai lệch số đo.","en":"Eye level must be perpendicular to the liquid column when reading a thermometer; viewing at an angle causes reading errors."},
          {"loai":"day","o":[{"vi":"1. Chọn nhiệt kế có GHĐ phù hợp","en":"1. Pick thermometer with safe limit"},{"vi":"2. Nhìn xiên từ trên xuống vạch chia","en":"2. Read the scale from an angle"},{"vi":"3. Ghi kết quả theo đúng ĐCNN","en":"3. Record result by smallest division"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 Chọn nhiệt kế có GHĐ phù hợp; Bước 2 Nhìn xiên từ trên xuống vạch chia; Bước 3 Ghi kết quả theo đúng ĐCNN.","en":"3-step diagram: Step 1 Pick thermometer with safe limit; Step 2 Read the scale from an angle; Step 3 Record result by smallest division."}}),
        q("p6-ms-apply-tt5", "p6-measuring", 2,
          {"vi":"Nhóm học sinh đo đường kính quả cầu làm Trái Đất trên thước như hình. Để dựng mô hình Trái Đất – Mặt Trăng đúng tỉ lệ khoảng cách gấp 30 lần bề rộng Trái Đất, cần đặt hai quả cách nhau bao nhiêu mét?","en":"A group measures a model Earth sphere on a ruler as shown. To place the Moon at the true scale distance of 30 Earth diameters, how many metres apart should they be?"},
          {"vi":"1,2 m","en":"1.2 m"},
          [{"vi":"1,8 m","en":"1.8 m","loi":{"vi":"Số này lấy 6 cm nhân 30 mà quên trừ vạch bắt đầu 2 cm trên thước.","en":"This multiplies 6 cm by 30 without subtracting the 2 cm starting mark on the ruler."}},
            {"vi":"12 m","en":"12 m","loi":{"vi":"Đổi từ xentimét sang mét ở phép tính này bị lệch một chữ số; nhớ 1 m = 100 cm.","en":"Converting centimetres to metres here is off by a factor of ten; remember 1 m = 100 cm."}},
            {"vi":"1,08 m","en":"1.08 m","loi":{"vi":"Tỉ số 0,27 dùng để tính đường kính Mặt Trăng chứ không phải khoảng cách giữa hai quả.","en":"The 0.27 ratio finds the Moon's diameter rather than the distance between the two spheres."}}],
          {"vi":"Đường kính quả cầu là 6 − 2 = 4 (cm). Khoảng cách đúng tỉ lệ là 4 · 30 = 120 (cm) = 1,2 m.","en":"The sphere's diameter is 6 − 2 = 4 (cm). At scale, the distance is 4 · 30 = 120 (cm) = 1.2 m."},
          {"loai":"thuoc","dai":10,"tu":2,"den":6,"nhan":{"vi":"Trái Đất","en":"Earth"},"alt":{"vi":"Thước 10 cm, vật mang nhãn Trái Đất nằm từ vạch 2 cm đến vạch 6 cm.","en":"10 cm ruler with an object labelled Earth spanning from 2 cm to 6 cm."}}),
        q("p6-ms-apply-tt6", "p6-measuring", 0,
          {"vi":"Đặt thìa nhôm và thìa gỗ chung phòng suốt đêm, nhiệt kế đo cả hai đều 24 °C. Bình nói: “Tay thấy thìa nhôm lạnh hơn vì nhiệt năng truyền nhanh từ tay sang nhôm.” Bình đúng hay sai?","en":"An aluminium spoon and a wooden spoon sit in the same room all night, and a thermometer reads 24 °C for both. Binh says: 'The aluminium spoon feels colder because thermal energy flows faster from my hand into it.' Is Binh right or wrong?"},
          {"vi":"Đúng, nhiệt truyền từ tay sang nhôm","en":"Right, heat flows from hand to aluminium"},
          [{"vi":"Sai, thìa nhôm có nhiệt độ thấp hơn","en":"Wrong, the aluminium spoon has a lower temperature","loi":{"vi":"Nhiệt kế đã đo cùng mức 24 °C; khi giác quan khác với dụng cụ đo thì phải tin nhiệt kế.","en":"The thermometer already read 24 °C for both; trust the thermometer over touch."}},
            {"vi":"Đúng, vì hơi lạnh từ nhôm chạy vào tay","en":"Right, because cold flows from the aluminium into the hand","loi":{"vi":"Hãy nghĩ xem nhiệt truyền từ vật nóng hơn sang vật lạnh hơn, hay ngược lại. Có thứ gì gọi là \"hơi lạnh\" không?","en":"Which way does heat move: from hot to cold, or from cold to hot? Is \"cold\" something that can flow?"}},
            {"vi":"Sai, hai thìa không truyền nhiệt cho tay","en":"Wrong, neither spoon exchanges heat with the hand","loi":{"vi":"Thân nhiệt tay người cao hơn 24 °C nên khi chạm vào vẫn xảy ra sự truyền nhiệt.","en":"Your hand is warmer than 24 °C, so heat transfer still happens upon touch."}}],
          {"vi":"Hai thìa cùng nhiệt độ 24 °C theo nhiệt kế; tay ấm hơn truyền nhiệt năng sang thìa nhôm nhanh hơn thìa gỗ nên ta thấy mát lạnh hơn.","en":"Both spoons are at 24 °C; your warmer hand transfers thermal energy to aluminium faster than to wood, making it feel colder."}),
        q("p6-tm-convert-tt5", "p6-time", 3,
          {"vi":"Một quạt điện nhận 40 J điện năng mỗi giây. Nếu quạt chạy liên tục trong 2,5 phút thì nhận tất cả bao nhiêu kilôjun (kJ)?","en":"An electric fan receives 40 J of electrical energy each second. If it runs continuously for 2.5 minutes, how many kilojoules (kJ) does it receive?"},
          {"vi":"6 kJ","en":"6 kJ"},
          [{"vi":"6,8 kJ","en":"6.8 kJ","loi":{"vi":"Đổi 2,5 phút thành 2 phút 50 giây là dùng nhầm hệ 100 thay vì hệ 60.","en":"Turning 2.5 minutes into 2 minutes 50 seconds uses base 100 instead of base 60."}},
            {"vi":"10 kJ","en":"10 kJ","loi":{"vi":"Phép tính này coi 1 phút bằng 100 giây; cần nhân số phút với 60.","en":"This treats 1 minute as 100 seconds; multiply minutes by 60 instead."}},
            {"vi":"60 kJ","en":"60 kJ","loi":{"vi":"Bước đổi jun sang kilôjun bị lệch; nhớ 1 kJ bằng 1 000 J.","en":"The joules-to-kilojoules conversion is off; remember 1 kJ equals 1 000 J."}}],
          {"vi":"Đổi 2,5 phút = 2,5 · 60 = 150 (s). Quạt nhận 150 · 40 = 6 000 (J) = 6 kJ.","en":"2.5 minutes = 2.5 · 60 = 150 (s). The fan receives 150 · 40 = 6 000 (J) = 6 kJ."}),
        q("p6-tm-convert-tt6", "p6-time", 1,
          {"vi":"Nhóm học sinh quan sát đồng hồ mặt trời đặt nghiêng đúng cách (bóng que quay đều 15° mỗi giờ do Trái Đất tự quay) từ lúc bắt đầu đến lúc kết thúc buổi sáng như hai đồng hồ. Bóng que đã quay bao nhiêu độ?","en":"Students observe a sundial tilted the right way (its shadow turns 15° each hour as Earth rotates) between the two morning clock times shown. How many degrees did the shadow turn?"},
          {"vi":"40°","en":"40°"},
          [{"vi":"36°","en":"36°","loi":{"vi":"Con số này đổi 2 giờ 40 phút thành 2,4 giờ theo hệ 100; hãy tính theo 60 phút mỗi giờ.","en":"This turns 2 hours 40 minutes into 2.4 hours using base 100; use 60 minutes per hour."}},
            {"vi":"30°","en":"30°","loi":{"vi":"Phép tính này mới tính phần nguyên 2 giờ mà bỏ qua 40 phút lẻ.","en":"This counts only the 2 whole hours and leaves out the extra 40 minutes."}},
            {"vi":"42°","en":"42°","loi":{"vi":"Hãy tính lại hiệu giữa 10 giờ 00 phút và 7 giờ 20 phút theo hệ 60 phút.","en":"Recalculate the time from 7:20 to 10:00 carefully using 60 minutes per hour."}}],
          {"vi":"Từ 7 giờ 20 đến 10 giờ 00 là 2 giờ 40 phút = 160 phút. Mỗi giờ (60 phút) quay 15°, tức 4 phút quay 1°, nên bóng quay 160 : 4 = 40°.","en":"From 7:20 to 10:00 is 2 h 40 min = 160 min. At 15° per 60 min (1° every 4 min), the shadow turns 160 ÷ 4 = 40°."},
          {"loai":"dong-ho","mat":[{"gio":7,"phut":20,"nhan":{"vi":"Bắt đầu (sáng)","en":"Start (AM)"}},{"gio":10,"phut":0,"nhan":{"vi":"Kết thúc (sáng)","en":"End (AM)"}}],"alt":{"vi":"Hai đồng hồ kim buổi sáng: đồng hồ Bắt đầu (sáng) chỉ 7 giờ 20 phút; đồng hồ Kết thúc (sáng) chỉ 10 giờ 00 phút.","en":"Two morning analogue clocks: Start (AM) shows 7:20; End (AM) shows 10:00."}}),
        q("p6-tm-measure-tt5", "p6-time", 1,
          {"vi":"Nhóm học sinh bấm giờ bốn thuyền gỗ cùng khối lượng trôi qua máng nước 2 m, nhưng có lần quên bấm Reset về 0. Theo bảng, thuyền nào chịu lực cản của nước nhỏ nhất?","en":"Students time four equal-mass wooden boats crossing a 2 m water trough, though some trials were not reset to 0. From the table, which boat faced the least water drag?"},
          {"vi":"Thuyền B","en":"Boat B"},
          [{"vi":"Thuyền A","en":"Boat A","loi":{"vi":"Chỉ nhìn số cuối nhỏ nhất là chưa đủ; cần trừ số ban đầu ở những lần chưa về 0.","en":"Checking only the smallest final reading is not enough; subtract the starting number when not reset."}},
            {"vi":"Thuyền C","en":"Boat C","loi":{"vi":"Thời gian chạy càng dài nghĩa là thuyền đi chậm hơn, tức lực cản nước lớn hơn.","en":"A longer travel time means the boat moved slower, facing greater water drag."}},
            {"vi":"Thuyền D","en":"Boat D","loi":{"vi":"Hãy trừ số đầu khỏi số cuối cho từng thuyền rồi so xem thuyền nào mất ít giây nhất.","en":"Subtract start from end for each boat and compare which one took the fewest seconds."}}],
          {"vi":"Thời gian thật của các thuyền là: A: 4,8 s; B: 5,7 − 1,5 = 4,2 (s); C: 6,4 s; D: 5,5 − 0,5 = 5,0 (s). Thuyền B nhanh nhất nên chịu lực cản nhỏ nhất.","en":"True times: A: 4.8 s; B: 5.7 − 1.5 = 4.2 (s); C: 6.4 s; D: 5.5 − 0.5 = 5.0 (s). Boat B is fastest, so it faced the least drag."},
          {"loai":"bang","cot":[{"vi":"Thuyền","en":"Boat"},{"vi":"Số đầu","en":"Start"},{"vi":"Số cuối","en":"End"}],"hang":[[{"vi":"Thuyền A","en":"Boat A"},"0,0 s","4,8 s"],[{"vi":"Thuyền B","en":"Boat B"},"1,5 s","5,7 s"],[{"vi":"Thuyền C","en":"Boat C"},"0,0 s","6,4 s"],[{"vi":"Thuyền D","en":"Boat D"},"0,5 s","5,5 s"]],"alt":{"vi":"Bảng 3 cột Thuyền, Số đầu, Số cuối: Thuyền A 0,0 s và 4,8 s; Thuyền B 1,5 s và 5,7 s; Thuyền C 0,0 s và 6,4 s; Thuyền D 0,5 s và 5,5 s.","en":"3-column table Boat, Start, End: Boat A 0.0 s and 4.8 s; Boat B 1.5 s and 5.7 s; Boat C 0.0 s and 6.4 s; Boat D 0.5 s and 5.5 s."}}),
        q("p6-tm-measure-tt6", "p6-time", 3,
          {"vi":"Đêm Trăng tròn, đồng hồ buổi tối chỉ lúc gia đình bắt đầu ngắm Trăng như hình. Cần đợi khoảng bao nhiêu phút nữa thì Trăng tròn lên cao nhất trên bầu trời?","en":"On a Full Moon night, the evening clock shows when a family starts moon-watching. About how many minutes remain until the Full Moon reaches its highest point in the sky?"},
          {"vi":"210 phút","en":"210 minutes"},
          [{"vi":"330 phút","en":"330 minutes","loi":{"vi":"Viết 3 giờ 30 phút thành 330 phút là đang đổi giờ theo hệ 100 thay vì nhân 60.","en":"Writing 3 hours 30 minutes as 330 minutes uses base 100 instead of multiplying by 60."}},
            {"vi":"180 phút","en":"180 minutes","loi":{"vi":"Phép tính này mới lấy 3 giờ chẵn mà quên phần 30 phút trên mặt đồng hồ.","en":"This only counts 3 whole hours and misses the 30 minutes shown on the clock."}},
            {"vi":"270 phút","en":"270 minutes","loi":{"vi":"Hãy đọc lại kim giờ: khi kim giờ nằm giữa hai số thì lấy số nào?","en":"Read the hour hand again. When it lies between two numbers, which one do you use?"}}],
          {"vi":"Trăng tròn lên cao nhất vào khoảng 12 giờ đêm. Từ 8 giờ 30 tối tới 12 giờ đêm là 3 giờ 30 phút = 3 · 60 + 30 = 210 (phút).","en":"A Full Moon peaks around midnight (12:00). From 8:30 PM to 12:00 is 3 h 30 min = 3 · 60 + 30 = 210 (minutes)."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":30,"nhan":{"vi":"Buổi tối","en":"Evening"}}],"alt":{"vi":"Một đồng hồ kim mang nhãn Buổi tối chỉ 8 giờ 30 phút.","en":"One analogue clock labelled Evening showing 8:30."}}),
        q("p6-is-science-tt5", "p6-intro-safety", 0,
          {"vi":"Bảng ghi bốn đề tài tìm hiểu tự nhiên của câu lạc bộ khoa học. Đề tài nào thuộc lĩnh vực Thiên văn học?","en":"The table lists four science club projects. Which project belongs to astronomy?"},
          {"vi":"Đề tài C","en":"Project C"},
          [{"vi":"Đề tài A","en":"Project A","loi":{"vi":"Đo chuyển động của viên bi thuộc lĩnh vực Vật lí học chứ không phải Thiên văn học.","en":"Measuring a rolling marble belongs to physics rather than astronomy."}},
            {"vi":"Đề tài B","en":"Project B","loi":{"vi":"Theo dõi chồi non của cây đậu là nghiên cứu vật sống thuộc lĩnh vực Sinh học.","en":"Counting bean shoots studies living things, which belongs to biology."}},
            {"vi":"Đề tài D","en":"Project D","loi":{"vi":"Đo nhiệt độ nước là hiện tượng vật lí, không tìm hiểu các thiên thể ngoài vũ trụ.","en":"Measuring water temperature is physics, not the study of celestial bodies."}}],
          {"vi":"Kim tinh là một hành tinh trong Hệ Mặt Trời; theo dõi vị trí thiên thể trên bầu trời đêm thuộc lĩnh vực Thiên văn học.","en":"Venus is a planet in the Solar System, so tracking celestial bodies in the night sky belongs to astronomy."},
          {"loai":"bang","cot":[{"vi":"Đề tài","en":"Project"},{"vi":"Việc làm","en":"Activity"}],"hang":[[{"vi":"Đề tài A","en":"Project A"},{"vi":"Đo bi lăn","en":"Time marble"}],[{"vi":"Đề tài B","en":"Project B"},{"vi":"Đếm chồi đậu","en":"Count shoots"}],[{"vi":"Đề tài C","en":"Project C"},{"vi":"Ngắm Kim tinh","en":"Track Venus"}],[{"vi":"Đề tài D","en":"Project D"},{"vi":"Đo nhiệt nước","en":"Check water °C"}]],"alt":{"vi":"Bảng 2 cột Đề tài, Việc làm: Đề tài A Đo bi lăn; Đề tài B Đếm chồi đậu; Đề tài C Ngắm Kim tinh; Đề tài D Đo nhiệt nước.","en":"2-column table Project, Activity: Project A Time marble; Project B Count shoots; Project C Track Venus; Project D Check water °C."}}),
        q("p6-is-science-tt6", "p6-intro-safety", 2,
          {"vi":"Khi soi một giọt nước ao bằng kính hiển vi quang học, nhóm học sinh thấy những sinh vật rất nhỏ đang bơi và tự tách đôi thành hai cá thể mới. Dấu hiệu nào chứng tỏ chúng là vật sống?","en":"Viewing pond water under a light microscope, students see tiny organisms swimming and splitting into two new ones. Which sign proves they are living things?"},
          {"vi":"Chúng có khả năng sinh sản","en":"They are able to reproduce"},
          [{"vi":"Chúng quá nhỏ với mắt thường","en":"They are too tiny to see","loi":{"vi":"Hạt bụi hay hạt cát mịn cũng rất nhỏ nhưng đều là vật không sống.","en":"Dust grains are also too small to see clearly, yet they are non-living."}},
            {"vi":"Chúng di chuyển trong giọt nước","en":"They move inside the droplet","loi":{"vi":"Hạt bụi trôi theo dòng nước hay rô-bốt tự chạy đều chuyển động nhưng không phải vật sống.","en":"Floating dust or robots can move too without being living things."}},
            {"vi":"Ảnh của chúng bị lộn ngược","en":"Their image appears upside down","loi":{"vi":"Ảnh lộn ngược là đặc điểm của kính hiển vi, xảy ra với cả chữ in lẫn vật không sống.","en":"An inverted image is a microscope feature that happens with non-living objects too."}}],
          {"vi":"Kính hiển vi giúp thấy sinh vật nhỏ li ti; việc tự tách đôi tạo cá thể mới là dấu hiệu sinh sản đặc trưng của vật sống.","en":"The microscope reveals tiny organisms, and splitting into new individuals shows reproduction, a key trait of living things."}),
        q("p6-is-safety-tt5", "p6-intro-safety", 2,
          {"vi":"Chuẩn bị dùng kính hiển vi có đèn cắm điện trong phòng thực hành, Minh viết sơ đồ ba bước kiểm tra an toàn. Sơ đồ sai ở bước nào?","en":"Before using a plug-in lighted microscope in the lab, Minh writes a three-step safety check. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy xem việc để thầy cô kiểm tra dây và cắm điện có đúng quy tắc phòng thực hành không.","en":"Check whether letting the teacher inspect and plug in the cord follows lab rules."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Kiểm tra lại quy tắc về độ khô ráo của tay khi bật công tắc đèn điện.","en":"Review the rule about keeping hands dry when switching on electrical devices."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Với từng ô, hãy tưởng tượng chuyện xấu nhất có thể xảy ra nếu ai đó lỡ tay.","en":"For each box, imagine the worst that could happen if someone slipped."}}],
          {"vi":"Không được đặt cốc nước cạnh ổ cắm điện vì nước đổ vào ổ điện dễ gây điện giật nguy hiểm.","en":"Never place a cup of water near an electrical outlet because spilled water can cause electric shock."},
          {"loai":"day","o":[{"vi":"1. Đặt cốc nước ngay cạnh ổ cắm","en":"1. Place water cup right beside outlet"},{"vi":"2. Chờ thầy cô kiểm tra dây điện","en":"2. Wait for teacher to check cord"},{"vi":"3. Giữ hai tay khô khi bật đèn","en":"3. Keep hands dry when switching on"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 Đặt cốc nước ngay cạnh ổ cắm; Bước 2 Chờ thầy cô kiểm tra dây điện; Bước 3 Giữ hai tay khô khi bật đèn.","en":"3-step diagram: Step 1 Place water cup right beside outlet; Step 2 Wait for teacher to check cord; Step 3 Keep hands dry when switching on."}}),
        q("p6-is-safety-tt6", "p6-intro-safety", 0,
          {"vi":"Hôm có nắng nhẹ qua lớp mây mỏng, Nam định cầm kính lúp nhìn thẳng lên Mặt Trời và nói: “Có mây che bớt nắng rồi nên nhìn qua kính lúp sẽ không sao.” Nam đúng hay sai?","en":"On a hazy sunny day with thin clouds, Nam plans to look straight at the Sun through a magnifying glass, saying: 'The clouds block enough sunlight, so it is safe.' Is Nam right or wrong?"},
          {"vi":"Sai, kính lúp gom nắng làm hỏng mắt","en":"Wrong, the lens focuses sunlight and harms eyes"},
          [{"vi":"Đúng, mây mỏng đã chặn hết tia nắng","en":"Right, thin clouds block all harmful rays","loi":{"vi":"Ngay cả khi có mây, ánh sáng Mặt Trời vẫn rất mạnh và không được nhìn thẳng.","en":"Even through clouds, sunlight remains dangerously bright and must never be viewed directly."}},
            {"vi":"Sai, chỉ cần đeo thêm kính râm là được","en":"Wrong, wearing sunglasses makes it safe","loi":{"vi":"Kính râm không bảo vệ được mắt khi nhìn thẳng vào Mặt Trời, nhất là qua kính lúp.","en":"Sunglasses cannot protect your eyes when looking directly at the Sun, especially through a lens."}},
            {"vi":"Đúng, nếu chỉ nhìn trong vài giây","en":"Right, if looking for just a few seconds","loi":{"vi":"Kính lúp hội tụ ánh nắng cực mạnh nên chỉ một thoáng nhìn cũng có thể làm tổn thương mắt.","en":"A magnifying glass concentrates sunlight intensely, so even a brief glance can injure the eyes."}}],
          {"vi":"Không bao giờ được nhìn thẳng vào Mặt Trời, kể cả khi có mây hay đeo kính râm; nhìn qua kính lúp càng nguy hiểm vì kính gom ánh nắng làm hỏng mắt ngay.","en":"Never look directly at the Sun, even through clouds or sunglasses; a magnifying glass focuses sunlight and can damage eyes instantly."}),
        q("p6-mm-magnifier-tt5", "p6-magnifier-microscope", 3,
          {"vi":"Dùng kính lúp phóng to 8 lần soi hai tấm gỗ phẳng A và B, thấy chỗ gồ ghề trên mặt A trông cao 2,4 mm, trên mặt B trông cao 0,8 mm. Chỗ gồ ghề thật trên mặt gây ma sát trượt lớn hơn cao bao nhiêu mi-li-mét?","en":"Using an 8x magnifying glass on two wood boards A and B, bumps look 2.4 mm high on A and 0.8 mm high on B. How tall in millimetres are the real bumps on the surface with greater sliding friction?"},
          {"vi":"0,3 mm","en":"0.3 mm"},
          [{"vi":"0,1 mm","en":"0.1 mm","loi":{"vi":"Con số này là của mặt B ít gồ ghề hơn; mặt càng gồ ghề thì ma sát trượt càng lớn.","en":"That value belongs to the smoother board B; rougher surfaces create greater sliding friction."}},
            {"vi":"19,2 mm","en":"19.2 mm","loi":{"vi":"Nhân với 8 làm kích thước lớn thêm; ảnh qua kính đã phóng to nên phải chia cho 8.","en":"Multiplying by 8 makes it larger; since the lens enlarged it, divide by 8 to find true size."}},
            {"vi":"2,4 mm","en":"2.4 mm","loi":{"vi":"2,4 mm mới là chiều cao ảnh nhìn qua kính lúp 8 lần, chưa phải kích thước thật.","en":"2.4 mm is only the magnified image height, not the real height of the bumps."}}],
          {"vi":"Mặt A gồ ghề hơn nên gây ma sát trượt lớn hơn. Vì kính phóng to 8 lần nên độ cao thật là 2,4 : 8 = 0,3 (mm).","en":"Board A is rougher and has greater sliding friction. Dividing the 8x image gives 2.4 ÷ 8 = 0.3 (mm)."}),
        q("p6-mm-magnifier-tt6", "p6-magnifier-microscope", 1,
          {"vi":"Bảng ghi bốn cách lau và cất kính lúp sau giờ thực hành. Cách nào vừa giữ mặt kính khỏi xước, vừa tránh nguy cơ gây cháy trong phòng?","en":"The table lists four ways to clean and store a magnifying glass after lab class. Which way both prevents scratches and avoids fire risk in the room?"},
          {"vi":"Cách 2","en":"Way 2"},
          [{"vi":"Cách 1","en":"Way 1","loi":{"vi":"Vạt áo dễ làm xước kính, còn để ngoài nắng có thể gom sáng làm cháy giấy.","en":"A shirt can scratch the lens, and sunlight through the lens can start a fire."}},
            {"vi":"Cách 3","en":"Way 3","loi":{"vi":"Lau bằng giấy kính là đúng nhưng hãy kiểm tra lại nơi cất có ánh nắng chiếu vào không.","en":"Wiping with lens paper is right, yet check whether sunlight hits the storage spot."}},
            {"vi":"Cách 4","en":"Way 4","loi":{"vi":"Cất trong hộp là an toàn nhưng giấy báo cũ có sợi thô dễ làm xước mặt kính.","en":"Storing in a case is safe, yet rough newspaper fibres easily scratch the glass."}}],
          {"vi":"Cách 2 dùng giấy lau kính chuyên dụng để không xước mặt kính và cất trong hộp tránh ánh nắng chiếu vào gây điểm nóng cháy.","en":"Way 2 uses lens paper to avoid scratches and keeps the glass in a case away from direct sunlight."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Lau kính","en":"Wipe with"},{"vi":"Nơi cất","en":"Store in"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},{"vi":"Vạt áo","en":"Shirt"},{"vi":"Cửa nắng","en":"Sunny"}],[{"vi":"Cách 2","en":"Way 2"},{"vi":"Giấy kính","en":"Lens pad"},{"vi":"Trong hộp","en":"Case"}],[{"vi":"Cách 3","en":"Way 3"},{"vi":"Giấy kính","en":"Lens pad"},{"vi":"Cửa nắng","en":"Sunny"}],[{"vi":"Cách 4","en":"Way 4"},{"vi":"Báo cũ","en":"Newspaper"},{"vi":"Trong hộp","en":"Case"}]],"alt":{"vi":"Bảng 3 cột Cách, Lau kính, Nơi cất: Cách 1 Vạt áo Cửa nắng; Cách 2 Giấy kính Trong hộp; Cách 3 Giấy kính Cửa nắng; Cách 4 Báo cũ Trong hộp.","en":"3-column table Way, Wipe with, Store in: Way 1 Shirt Sunny; Way 2 Lens pad Case; Way 3 Lens pad Sunny; Way 4 Newspaper Case."}}),
        q("p6-mm-microscope-tt5", "p6-magnifier-microscope", 1,
          {"vi":"Một tế bào nấm men rộng 0,008 mm; nhóm học sinh muốn nhìn thấy ảnh của nó rộng đúng 3,2 mm. Theo bảng thị kính và vật kính, cần chọn kính hiển vi nào?","en":"A yeast cell is 0.008 mm wide; students want its image to appear 3.2 mm wide. From the eyepiece and objective table, which microscope should they choose?"},
          {"vi":"Kính 3","en":"Scope 3"},
          [{"vi":"Kính 1","en":"Scope 1","loi":{"vi":"Hãy tính xem kính này làm tế bào trông rộng bao nhiêu, rồi so với đề.","en":"Work out how wide the cell would look in this one, then compare with the question."}},
            {"vi":"Kính 2","en":"Scope 2","loi":{"vi":"Độ phóng to 100 lần chỉ làm tế bào trông rộng 0,8 mm, nhỏ hơn 3,2 mm.","en":"100x magnification makes the cell look 0.8 mm wide, smaller than 3.2 mm."}},
            {"vi":"Kính 4","en":"Scope 4","loi":{"vi":"Kính này phóng to tới 600 lần, làm ảnh rộng 4,8 mm chứ không phải 3,2 mm.","en":"This magnifies 600 times, giving a 4.8 mm image instead of 3.2 mm."}}],
          {"vi":"Cần độ phóng to 3,2 : 0,008 = 400 (lần). Kính 3 có thị kính 10x và vật kính 40x nên phóng to 10 · 40 = 400 (lần).","en":"The required magnification is 3.2 ÷ 0.008 = 400. Scope 3 multiplies 10 · 40 = 400 times."},
          {"loai":"bang","cot":[{"vi":"Kính","en":"Scope"},{"vi":"Thị kính","en":"Eyepiece"},{"vi":"Vật kính","en":"Objective"}],"hang":[[{"vi":"Kính 1","en":"Scope 1"},"10x","4x"],[{"vi":"Kính 2","en":"Scope 2"},"10x","10x"],[{"vi":"Kính 3","en":"Scope 3"},"10x","40x"],[{"vi":"Kính 4","en":"Scope 4"},"15x","40x"]],"alt":{"vi":"Bảng 3 cột Kính, Thị kính, Vật kính: Kính 1 là 10x và 4x; Kính 2 là 10x và 10x; Kính 3 là 10x và 40x; Kính 4 là 15x và 40x.","en":"3-column table Scope, Eyepiece, Objective: Scope 1 is 10x and 4x; Scope 2 is 10x and 10x; Scope 3 is 10x and 40x; Scope 4 is 15x and 40x."}}),
        q("p6-mm-microscope-tt6", "p6-magnifier-microscope", 3,
          {"vi":"Trong giờ thực hành, Lan soi tiêu bản thuỷ tinh bằng kính hiển vi quang học theo sơ đồ ba bước. Sơ đồ sai ở bước nào?","en":"In lab class, Lan views a glass slide under a light microscope using a three-step plan. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Kiểm tra lại tác dụng của hai thanh kẹp trên bàn kính đối với tiêu bản.","en":"Check what the stage clips do to hold the glass slide steady."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Xem lại công dụng của ốc nhỏ ở bước chỉnh cho ảnh rõ nét.","en":"Review the role of the fine focus knob when sharpening the image."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Với từng ô, hãy hỏi: tay làm gì và mắt nhìn vào đâu lúc đó?","en":"For each box, ask: what are the hands doing, and where are the eyes looking?"}}],
          {"vi":"Khi mắt nhìn vào thị kính chỉ được nâng vật kính lên; vừa nhìn thị kính vừa hạ vật kính bằng ốc to dễ làm vật kính đè vỡ tiêu bản thuỷ tinh.","en":"While looking through the eyepiece, only raise the objective; lowering it with the coarse knob risks smashing the glass slide."},
          {"loai":"day","o":[{"vi":"1. Kẹp chặt tiêu bản lên bàn kính","en":"1. Clip the slide onto the stage"},{"vi":"2. Nhìn thị kính, xoay ốc to hạ","en":"2. Look in eyepiece while lowering lens"},{"vi":"3. Xoay ốc nhỏ chậm cho ảnh nét","en":"3. Turn fine knob slowly to focus"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 Kẹp chặt tiêu bản lên bàn kính; Bước 2 Nhìn thị kính, xoay ốc to hạ; Bước 3 Xoay ốc nhỏ chậm cho ảnh nét.","en":"3-step diagram: Step 1 Clip the slide onto the stage; Step 2 Look in eyepiece while lowering lens; Step 3 Turn fine knob slowly to focus."}})
      ]
    },
    {
      id: "vatly6-kh-luc", title: {"vi":"Vật lí 6 · Ghép hai bài: lò xo, trọng lượng, ma sát và lực cản","en":"Physics 6 · Two lessons in one: springs, weight, friction and drag"}, goal: GOAL,
      levels: [
        lv("p6-sp-force", "Tác dụng của lực", "What forces do"),
        lv("p6-sp-scale", "Mũi tên lực và độ dãn lò xo", "Force arrows and spring stretch"),
        lv("p6-sp-apply", "Dùng lò xo làm cân", "Using a spring as a scale"),
        lv("p6-wg-concepts", "Khối lượng, trọng lượng, lực hấp dẫn", "Mass, weight and gravity"),
        lv("p6-wg-compute", "Tính trọng lượng", "Working out weight"),
        lv("p6-fd-friction", "Lực ma sát", "Friction"),
        lv("p6-fd-drag", "Lực cản của nước và không khí", "Water and air resistance")
      ],
      questions: [
        q("p6-sp-force-tt5", "p6-spring", 0,
          {"vi":"Khi búng nhẹ miếng gỗ trượt trên mặt bàn nằm ngang, miếng gỗ chậm dần rồi dừng lại. Lực làm miếng gỗ thay đổi tốc độ thuộc loại nào?","en":"When a wooden block is flicked across a flat table, it slows down and stops. What kind of force changes its speed?"},
          {"vi":"Lực tiếp xúc là ma sát trượt","en":"Contact force of sliding friction"},
          [{"vi":"Lực tiếp xúc là ma sát nghỉ","en":"Contact force of static friction","loi":{"vi":"Miếng gỗ đang chuyển động trượt trên mặt bàn chứ chưa đứng yên.","en":"The block is already sliding across the table rather than staying at rest."}},
            {"vi":"Lực không tiếp xúc là trọng lực","en":"Non-contact force of gravity","loi":{"vi":"Trọng lực kéo thẳng xuống dưới, không kéo ngược chiều trượt dọc mặt bàn.","en":"Gravity pulls straight downward rather than backward along the table surface."}},
            {"vi":"Lực không tiếp xúc của bàn tay","en":"Non-contact force from the hand","loi":{"vi":"Miếng gỗ đã rời tay nên bàn tay không còn tác dụng lực lên nó nữa.","en":"Once the block leaves the hand, the hand no longer pushes on it."}}],
          {"vi":"Miếng gỗ tiếp xúc trực tiếp và trượt trên mặt bàn nên chịu lực ma sát trượt kéo ngược chiều chuyển động, làm nó chậm dần.","en":"The sliding block touches the table directly, so sliding friction acts opposite its motion and slows it down."}),
        q("p6-sp-force-tt6", "p6-spring", 2,
          {"vi":"Quả bưởi rời cành rơi nhanh dần xuống đất. Minh nói: “Lực hút của Trái Đất lên quả bưởi là lực tiếp xúc vì cuối cùng quả bưởi chạm đất.” Minh đúng hay sai?","en":"A pomelo falls faster and faster from a branch. Minh says: 'Earth's pull on the pomelo is a contact force because it touches the ground at the end.' Is Minh right or wrong?"},
          {"vi":"Sai, lực hút tác dụng từ khi chưa chạm","en":"Wrong, gravity pulls before it touches"},
          [{"vi":"Đúng, vì cuối cùng bưởi chạm mặt đất","en":"Right, because it lands on the ground","loi":{"vi":"Hãy xét ngay lúc quả bưởi đang lơ lửng rơi trên không xem nó đã chạm đất chưa.","en":"Consider the pomelo while it is still falling through the air before reaching the ground."}},
            {"vi":"Sai, quả bưởi rơi nhanh nhờ gió đẩy","en":"Wrong, wind pushes the pomelo faster","loi":{"vi":"Ngay cả khi trời lặng gió, vật rời tay vẫn rơi xuống dưới nhờ lực hút của Trái Đất.","en":"Even in calm air, dropped objects still fall due to Earth's gravitational pull."}},
            {"vi":"Đúng, vì mọi lực kéo đều cần tiếp xúc","en":"Right, because every pull needs contact","loi":{"vi":"Nam châm hút đinh sắt hay Trái Đất hút vật rơi đều kéo được mà không cần chạm.","en":"A magnet pulling iron or Earth pulling a falling fruit works without touching."}}],
          {"vi":"Trái Đất hút quả bưởi ngay khi nó còn ở trên cao chưa chạm đất, nên lực hấp dẫn là lực không tiếp xúc.","en":"Earth pulls on the pomelo while it is still high in the air without touching, so gravity is a non-contact force."}),
        q("p6-sp-scale-tt5", "p6-spring", 2,
          {"vi":"Biểu đồ ghi chiều dài một lò xo khi treo các quả nặng trong giới hạn đàn hồi. Khi treo túi cam, lò xo dài 17 cm. Lấy 1 kg có trọng lượng 10 N, trọng lượng túi cam gần bằng bao nhiêu?","en":"The graph shows a spring's length with hanging weights inside its elastic limit. Hanging a bag of oranges makes it 17 cm long. Taking 1 kg as 10 N, what is the bag's weight?"},
          {"vi":"3,5 N","en":"3.5 N"},
          [{"vi":"8,5 N","en":"8.5 N","loi":{"vi":"Phép tính này dùng cả chiều dài 17 cm thay vì trừ đi chiều dài ban đầu 10 cm.","en":"This uses the full 17 cm length instead of subtracting the 10 cm starting length."}},
            {"vi":"35 N","en":"35 N","loi":{"vi":"Cần đổi khối lượng từ gam sang kilôgam trước khi nhân với 10 để ra niutơn.","en":"Convert the mass from grams to kilograms before multiplying by 10 to get newtons."}},
            {"vi":"7 N","en":"7 N","loi":{"vi":"Độ giãn 7 cm chưa phải 7 N; hãy xem mỗi 2 cm độ giãn ứng với bao nhiêu gam trên đồ thị.","en":"A 7 cm stretch is not 7 N; check how many grams match each 2 cm stretch on the graph."}}],
          {"vi":"Chiều dài ban đầu là 10 cm, độ giãn là 17 − 10 = 7 (cm). Cứ 2 cm ứng 100 g nên túi cam nặng 7 : 2 · 100 = 350 (g) = 0,35 kg, trọng lượng là 0,35 · 10 = 3,5 (N).","en":"Starting length is 10 cm, so extension is 17 − 10 = 7 (cm). At 2 cm per 100 g, mass is 350 g = 0.35 kg, giving 0.35 · 10 = 3.5 (N)."},
          {"loai":"gap","donVi":{"vi":"cm","en":"cm"},"vach":2,"diem":[{"so":10,"nhan":{"vi":"0 g","en":"0 g"}},{"so":12,"nhan":{"vi":"100 g","en":"100 g"}},{"so":14,"nhan":{"vi":"200 g","en":"200 g"}},{"so":16,"nhan":{"vi":"300 g","en":"300 g"}},{"so":18,"nhan":{"vi":"400 g","en":"400 g"}}],"alt":{"vi":"Biểu đồ đoạn thẳng chiều dài lò xo (cm) theo khối lượng: 0 g là 10; 100 g là 12; 200 g là 14; 300 g là 16; 400 g là 18.","en":"Line graph of spring length (cm) by mass: 0 g is 10; 100 g is 12; 200 g is 14; 300 g is 16; 400 g is 18."}}),
        q("p6-sp-scale-tt6", "p6-spring", 0,
          {"vi":"Một lò xo lúc chưa kéo dài 4 cm; cứ giãn thêm 1 cm ứng với lực kéo 2 N. Khi kéo hộp, lò xo nằm dọc thước như hình. Với tỉ xích 1 cm ứng 5 N, mũi tên lực kéo dài mấy cm?","en":"An unstretched spring is 4 cm long, and each 1 cm stretch equals a 2 N pull. Pulling a box places it along the ruler as shown. At a scale of 1 cm per 5 N, how long is the force arrow?"},
          {"vi":"2 cm","en":"2 cm"},
          [{"vi":"3,6 cm","en":"3.6 cm","loi":{"vi":"Số này tính lực từ toàn bộ chiều dài 9 cm mà chưa trừ chiều dài ban đầu 4 cm.","en":"This computes force from the full 9 cm length without subtracting the 4 cm unstretched length."}},
            {"vi":"5 cm","en":"5 cm","loi":{"vi":"5 cm mới là độ giãn của lò xo; cần tìm độ lớn lực theo niutơn rồi chia cho tỉ xích.","en":"5 cm is only the spring's extension; find the force in newtons first, then divide by the scale."}},
            {"vi":"10 cm","en":"10 cm","loi":{"vi":"10 N là độ lớn của lực, chưa chia cho tỉ xích 1 cm ứng với 5 N.","en":"10 N is the force magnitude, before dividing by the 5 N per cm scale."}}],
          {"vi":"Độ giãn lò xo là 9 − 4 = 5 (cm), ứng với lực kéo 5 · 2 = 10 (N). Theo tỉ xích 1 cm ứng 5 N, mũi tên dài 10 : 5 = 2 (cm).","en":"Extension is 9 − 4 = 5 (cm), giving a force of 5 · 2 = 10 (N). At 1 cm per 5 N, the arrow is 10 ÷ 5 = 2 (cm)."},
          {"loai":"thuoc","dai":10,"tu":0,"den":9,"nhan":{"vi":"Lò xo","en":"Spring"},"alt":{"vi":"Thước 10 cm, vật mang nhãn Lò xo nằm từ vạch 0 cm đến vạch 9 cm.","en":"10 cm ruler with an object labelled Spring spanning from 0 cm to 9 cm."}}),
        q("p6-sp-apply-tt5", "p6-spring", 3,
          {"vi":"Một lò xo lúc trống dài 12 cm, trong giới hạn đàn hồi cứ treo thêm 100 g thì giãn thêm 1,5 cm. Lấy 1 kg có trọng lượng 10 N. Theo bảng, túi nào có trọng lượng 4 N?","en":"An empty spring is 12 cm long and stretches 1.5 cm per 100 g within its elastic limit. Taking 1 kg as 10 N, which bag in the table weighs 4 N?"},
          {"vi":"Túi B","en":"Bag B"},
          [{"vi":"Túi A","en":"Bag A","loi":{"vi":"Độ giãn 3 cm chỉ ứng với 200 g; hãy tìm độ giãn ứng với 400 g.","en":"A 3 cm stretch matches only 200 g; find the stretch needed for 400 g."}},
            {"vi":"Túi C","en":"Bag C","loi":{"vi":"Túi này làm lò xo giãn tới 9 cm, lớn hơn độ giãn ứng với trọng lượng 4 N.","en":"This bag stretches the spring 9 cm, which is more than the stretch for 4 N."}},
            {"vi":"Túi D","en":"Bag D","loi":{"vi":"Độ giãn 4,5 cm ứng với 300 g; hãy đổi 4 N sang gam rồi tính độ giãn lại.","en":"A 4.5 cm stretch corresponds to 300 g; convert 4 N to grams and check the stretch again."}}],
          {"vi":"Trọng lượng 4 N ứng với khối lượng 4 : 10 = 0,4 (kg) = 400 g. Lò xo giãn 4 · 1,5 = 6 (cm), nên dài 12 + 6 = 18 (cm), đúng với Túi B.","en":"4 N equals 0.4 kg = 400 g. The spring stretches 4 · 1.5 = 6 (cm) to 12 + 6 = 18 (cm), matching Bag B."},
          {"loai":"bang","cot":[{"vi":"Túi đồ","en":"Bag"},{"vi":"Chiều dài","en":"Length"}],"hang":[[{"vi":"Túi A","en":"Bag A"},"15 cm"],[{"vi":"Túi B","en":"Bag B"},"18 cm"],[{"vi":"Túi C","en":"Bag C"},"21 cm"],[{"vi":"Túi D","en":"Bag D"},"16,5 cm"]],"alt":{"vi":"Bảng 2 cột Túi đồ, Chiều dài: Túi A 15 cm; Túi B 18 cm; Túi C 21 cm; Túi D 16,5 cm.","en":"2-column table Bag, Length: Bag A 15 cm; Bag B 18 cm; Bag C 21 cm; Bag D 16.5 cm."}}),
        q("p6-sp-apply-tt6", "p6-spring", 1,
          {"vi":"Hà dùng lực kế lò xo có GHĐ 5 N để đo trọng lượng hộp bút theo sơ đồ ba bước (lấy 1 kg có trọng lượng 10 N). Sơ đồ của Hà sai ở bước nào?","en":"Ha uses a 5 N spring scale to measure a pencil case's weight with a three-step plan (take 1 kg as 10 N). Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy kiểm tra xem trước khi đo lực có cần chỉnh kim chỉ thị về đúng vạch 0 không.","en":"Check whether adjusting the pointer to zero is required before measuring force."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Xem lại tư thế đặt mắt khi đọc số chỉ trên vạch chia lực kế có đúng quy tắc không.","en":"Review whether looking straight at the scale mark follows proper reading technique."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Với từng ô, hãy hỏi: lực kế có bị kéo quá mức nó chịu được không, và số đọc có đúng không?","en":"For each box, ask: could the scale be pulled past what it can take, and would the reading be right?"}}],
          {"vi":"Vật 2 kg có trọng lượng khoảng 2 · 10 = 20 (N), vượt xa GHĐ 5 N nên treo thử sẽ làm lò xo giãn quá giới hạn đàn hồi và hỏng ngay.","en":"A 2 kg block weighs about 2 · 10 = 20 (N), far past the 5 N limit, permanently damaging the spring."},
          {"loai":"day","o":[{"vi":"1. Treo quả 2 kg thử lò xo","en":"1. Hang a 2 kg block to test"},{"vi":"2. Chỉnh kim lực kế về vạch 0","en":"2. Set the spring scale pointer to zero"},{"vi":"3. Móc hộp bút, nhìn vuông góc đọc","en":"3. Hang pencil case and read straight on"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 Treo quả 2 kg thử lò xo; Bước 2 Chỉnh kim lực kế về vạch 0; Bước 3 Móc hộp bút, nhìn vuông góc đọc.","en":"3-step diagram: Step 1 Hang a 2 kg block to test; Step 2 Set the spring scale pointer to zero; Step 3 Hang pencil case and read straight on."}}),
        q("p6-wg-concepts-tt5", "p6-weight-gravity", 1,
          {"vi":"Hai hòn đá A (2 kg) và B (4 kg) cùng nằm yên ở một độ cao trên mỏm núi. Vì sao hòn đá B có thế năng hấp dẫn lớn hơn hòn đá A?","en":"Two stones A (2 kg) and B (4 kg) rest at the same height on a cliff. Why does stone B have greater gravitational potential energy than stone A?"},
          {"vi":"Trái Đất hút hòn đá B mạnh hơn","en":"Earth pulls stone B more strongly"},
          [{"vi":"Hòn đá B đặt ở độ cao lớn hơn","en":"Stone B sits at a greater height","loi":{"vi":"Đề bài cho biết hai hòn đá nằm cùng một độ cao; cần so sánh yếu tố khác giữa A và B.","en":"The problem states both stones are at the same height; compare what differs between A and B."}},
            {"vi":"Hòn đá B đang chuyển động nhanh hơn","en":"Stone B is moving faster","loi":{"vi":"Cả hai hòn đá đều đang nằm yên nên không có động năng.","en":"Both stones are at rest, so neither has kinetic energy."}},
            {"vi":"Hòn đá B chứa nhiều hoá năng hơn","en":"Stone B stores more chemical energy","loi":{"vi":"Đá không phải thức ăn hay nhiên liệu; thế năng hấp dẫn liên quan đến khối lượng và lực hút Trái Đất.","en":"Stone is not fuel or food; gravitational potential energy relates to mass and Earth's pull."}}],
          {"vi":"Ở cùng độ cao, hòn đá B có khối lượng lớn hơn nên chịu lực hút của Trái Đất (trọng lượng) mạnh hơn, do đó có thế năng hấp dẫn lớn hơn.","en":"At the same height, stone B has greater mass and weight (stronger pull from Earth), giving it greater gravitational potential energy."}),
        q("p6-wg-concepts-tt6", "p6-weight-gravity", 3,
          {"vi":"Biết Mặt Trăng là vệ tinh quay quanh Trái Đất và hai vật có khối lượng đều hút lẫn nhau. An nói: “Không chỉ Trái Đất hút Mặt Trăng, mà Mặt Trăng cũng hút Trái Đất.” An đúng hay sai?","en":"Knowing the Moon orbits Earth and objects with mass attract each other, An says: 'Earth pulls the Moon, and the Moon also pulls Earth.' Is An right or wrong?"},
          {"vi":"Đúng, hai thiên thể hút lẫn nhau","en":"Right, both bodies attract each other"},
          [{"vi":"Sai, chỉ Trái Đất lớn hơn mới hút","en":"Wrong, only the larger Earth pulls","loi":{"vi":"Lực hấp dẫn luôn tác dụng ở cả hai phía giữa mọi vật có khối lượng, không chỉ một chiều.","en":"Gravity always acts both ways between any two objects with mass, not just one way."}},
            {"vi":"Sai, ở quá xa nên không hút nhau","en":"Wrong, they are too far to attract","loi":{"vi":"Lực hấp dẫn là lực không tiếp xúc, vẫn tồn tại dù hai thiên thể cách xa nhau.","en":"Gravity is a non-contact force that still acts across space."}},
            {"vi":"Đúng, nhưng chỉ vào đêm Trăng tròn","en":"Right, but only on Full Moon nights","loi":{"vi":"Pha Mặt Trăng chỉ do góc nhìn ánh sáng phản xạ, không làm thay đổi sự tồn tại của lực hấp dẫn.","en":"Moon phases only reflect sunlight angles and do not turn gravity on or off."}}],
          {"vi":"Lực hấp dẫn là lực hút lẫn nhau giữa hai vật có khối lượng, nên Trái Đất và Mặt Trăng luôn hút nhau.","en":"Gravitational force is a mutual pull between any two masses, so Earth and the Moon always attract each other."}),
        q("p6-wg-compute-tt5", "p6-weight-gravity", 0,
          {"vi":"Biểu đồ ghi số chỉ (g) trên một cân đồng hồ khi cân riêng từng túi, nhưng cân bị lệch sẵn ở 100 g khi đĩa trống. Lấy 1 kg có trọng lượng 10 N, trọng lượng thật của Túi C là bao nhiêu?","en":"The chart shows dial-scale readings (g) for four bags, though the empty scale was stuck at 100 g. Taking 1 kg as 10 N, what is Bag C's true weight?"},
          {"vi":"5 N","en":"5 N"},
          [{"vi":"6 N","en":"6 N","loi":{"vi":"Số này dùng trực tiếp 600 g mà quên trừ 100 g kim bị lệch sẵn trên mặt cân.","en":"This uses 600 g directly without subtracting the 100 g zero error."}},
            {"vi":"7 N","en":"7 N","loi":{"vi":"Kim lệch sẵn ở 100 g làm số đọc thừa ra 100 g chứ không thiếu đi 100 g.","en":"A 100 g offset makes the reading 100 g too high, not 100 g too low."}},
            {"vi":"50 N","en":"50 N","loi":{"vi":"Hãy xem lại bước đổi gam ra kilôgam: 1 kg bằng bao nhiêu gam?","en":"Look again at changing grams to kilograms. How many grams are in 1 kg?"}}],
          {"vi":"Khối lượng thật của Túi C là 600 − 100 = 500 (g) = 0,5 kg. Trọng lượng thật của Túi C là 0,5 · 10 = 5 (N).","en":"Bag C's true mass is 600 − 100 = 500 (g) = 0.5 kg. Its true weight is 0.5 · 10 = 5 (N)."},
          {"loai":"cot","donVi":{"vi":"g","en":"g"},"vach":100,"cot":[{"so":300,"nhan":{"vi":"Túi A","en":"Bag A"}},{"so":500,"nhan":{"vi":"Túi B","en":"Bag B"}},{"so":600,"nhan":{"vi":"Túi C","en":"Bag C"}},{"so":400,"nhan":{"vi":"Túi D","en":"Bag D"}}],"alt":{"vi":"Biểu đồ cột số chỉ cân (g): Túi A 300; Túi B 500; Túi C 600; Túi D 400.","en":"Bar chart of scale readings (g): Bag A 300; Bag B 500; Bag C 600; Bag D 400."}}),
        q("p6-wg-compute-tt6", "p6-weight-gravity", 2,
          {"vi":"Một lực kế có GHĐ 5 N. Trên Trái Đất mỗi 1 kg bị hút 10 N, còn trên Mặt Trăng mỗi 1 kg bị hút khoảng 1,6 N. Theo bảng, vật nào vượt GHĐ trên Trái Đất nhưng vẫn treo an toàn trên Mặt Trăng?","en":"A spring scale has a 5 N limit. Each 1 kg feels 10 N on Earth and about 1.6 N on the Moon. Which object in the table exceeds the limit on Earth yet hangs safely on the Moon?"},
          {"vi":"Vật 2","en":"Object 2"},
          [{"vi":"Vật 1","en":"Object 1","loi":{"vi":"Hãy tính trọng lượng của 0,4 kg trên Trái Đất xem nó đã vượt quá 5 N chưa.","en":"Compute the weight of 0.4 kg on Earth to check whether it exceeds 5 N."}},
            {"vi":"Vật 3","en":"Object 3","loi":{"vi":"Nhân 3,5 kg với 1,6 N để kiểm tra xem trên Mặt Trăng vật này có còn dưới 5 N không.","en":"Multiply 3.5 kg by 1.6 N to check whether it stays within 5 N on the Moon."}},
            {"vi":"Vật 4","en":"Object 4","loi":{"vi":"Vật 4 kg nặng tới 6,4 N ngay cả trên Mặt Trăng, vượt quá giới hạn đàn hồi của lực kế.","en":"A 4 kg object weighs 6.4 N even on the Moon, exceeding the scale's elastic limit."}}],
          {"vi":"Vật 2 (2,5 kg) trên Trái Đất có trọng lượng 2,5 · 10 = 25 (N) vượt 5 N, nhưng trên Mặt Trăng chỉ có 2,5 · 1,6 = 4 (N) nên treo an toàn.","en":"Object 2 (2.5 kg) weighs 2.5 · 10 = 25 (N) on Earth (over 5 N), yet only 2.5 · 1.6 = 4 (N) on the Moon (safe)."},
          {"loai":"bang","cot":[{"vi":"Vật","en":"Object"},{"vi":"Khối lượng","en":"Mass"}],"hang":[[{"vi":"Vật 1","en":"Object 1"},"0,4 kg"],[{"vi":"Vật 2","en":"Object 2"},"2,5 kg"],[{"vi":"Vật 3","en":"Object 3"},"3,5 kg"],[{"vi":"Vật 4","en":"Object 4"},"4 kg"]],"alt":{"vi":"Bảng 2 cột Vật, Khối lượng: Vật 1 là 0,4 kg; Vật 2 là 2,5 kg; Vật 3 là 3,5 kg; Vật 4 là 4 kg.","en":"2-column table Object, Mass: Object 1 is 0.4 kg; Object 2 is 2.5 kg; Object 3 is 3.5 kg; Object 4 is 4 kg."}}),
        q("p6-fd-friction-tt5", "p6-friction-drag", 2,
          {"vi":"Khi người đi xe đạp bóp phanh để xe dừng lại, má phanh cọ xát mạnh vào vành bánh xe làm cả hai nóng lên. Động năng của xe đã chuyển hoá chủ yếu thành dạng năng lượng nào?","en":"When a cyclist squeezes the brakes to stop, the brake pads rub hard against the wheel rim and both get warm. The bike's kinetic energy turns mainly into which form of energy?"},
          {"vi":"Nhiệt năng do lực ma sát","en":"Thermal energy from friction"},
          [{"vi":"Hoá năng dự trữ trong lốp","en":"Chemical energy stored in tyres","loi":{"vi":"Cọ xát giữa má phanh và vành bánh làm chúng nóng lên chứ không tạo hoá năng.","en":"Rubbing between pads and rim warms them up rather than storing chemical energy."}},
            {"vi":"Thế năng hấp dẫn của xe","en":"Gravitational potential energy of the bike","loi":{"vi":"Xe dừng lại trên đường bằng không tăng độ cao nên không tăng thế năng hấp dẫn.","en":"Stopping on flat ground does not raise the bike's height, so potential energy does not grow."}},
            {"vi":"Điện năng chạy qua vành bánh","en":"Electrical energy in the wheel rim","loi":{"vi":"Phanh cơ học trên xe đạp hoạt động nhờ ma sát trượt, không tạo ra dòng điện.","en":"Bicycle rim brakes work through sliding friction, not by generating electricity."}}],
          {"vi":"Lực ma sát trượt giữa má phanh và vành bánh làm xe chậm lại và chuyển động năng của xe chủ yếu thành nhiệt năng.","en":"Sliding friction between brake pads and the wheel rim slows the bike, turning kinetic energy mainly into thermal energy."}),
        q("p6-fd-friction-tt6", "p6-friction-drag", 0,
          {"vi":"Dùng cùng một lực kế (lúc trống lò xo dài 8 cm, cứ giãn 1 cm ứng với 2 N) kéo đều một hộp gỗ trên bốn mặt phẳng. Theo bảng, lực kéo thắng ma sát trượt ở mặt nhẵn nhất bằng bao nhiêu?","en":"Using one spring scale (8 cm unstretched, 2 N per 1 cm stretch), a wooden block is pulled steadily across four surfaces. From the table, what is the pulling force on the smoothest surface?"},
          {"vi":"4 N","en":"4 N"},
          [{"vi":"20 N","en":"20 N","loi":{"vi":"Phép tính này nhân cả chiều dài 10 cm với 2 N mà quên trừ chiều dài ban đầu 8 cm.","en":"This multiplies the full 10 cm length by 2 N without subtracting the 8 cm starting length."}},
            {"vi":"14 N","en":"14 N","loi":{"vi":"Con số này ứng với mặt nhám nhất (lò xo dài nhất); đề đang hỏi mặt nhẵn nhất.","en":"That number matches the roughest surface (longest spring); the question asks for the smoothest one."}},
            {"vi":"2 N","en":"2 N","loi":{"vi":"2 cm mới là độ giãn của lò xo; cần nhân độ giãn với 2 N mỗi xentimét.","en":"2 cm is only the spring's extension; multiply the extension by 2 N per centimetre."}}],
          {"vi":"Mặt nhẵn nhất có ma sát trượt nhỏ nhất nên lò xo giãn ít nhất (Mặt B: 10 cm). Độ giãn là 10 − 8 = 2 (cm), lực kéo là 2 · 2 = 4 (N).","en":"The smoothest surface has the least friction and shortest length (Surface B: 10 cm). Extension is 10 − 8 = 2 (cm), so force is 2 · 2 = 4 (N)."},
          {"loai":"bang","cot":[{"vi":"Mặt phẳng","en":"Surface"},{"vi":"Dài lò xo","en":"Spring length"}],"hang":[[{"vi":"Mặt A","en":"Surface A"},"13 cm"],[{"vi":"Mặt B","en":"Surface B"},"10 cm"],[{"vi":"Mặt C","en":"Surface C"},"15 cm"],[{"vi":"Mặt D","en":"Surface D"},"11,5 cm"]],"alt":{"vi":"Bảng 2 cột Mặt phẳng, Dài lò xo: Mặt A 13 cm; Mặt B 10 cm; Mặt C 15 cm; Mặt D 11,5 cm.","en":"2-column table Surface, Spring length: Surface A 13 cm; Surface B 10 cm; Surface C 15 cm; Surface D 11.5 cm."}}),
        q("p6-fd-drag-tt5", "p6-friction-drag", 3,
          {"vi":"Một chiếc xích đu không ai đẩy cứ đu thấp dần rồi dừng hẳn do lực cản không khí và ma sát ở trục treo. Theo định luật bảo toàn năng lượng, phần năng lượng giảm đi của xích đu đã đi đâu?","en":"An unpushed swing rises lower and lower until it stops due to air drag and pivot friction. By the law of conservation of energy, where did its lost energy go?"},
          {"vi":"Chuyển thành nhiệt truyền ra xung quanh","en":"Turned into heat released to surroundings"},
          [{"vi":"Tự biến mất hoàn toàn khi dừng","en":"Disappeared completely when it stopped","loi":{"vi":"Định luật bảo toàn năng lượng khẳng định năng lượng không tự mất đi mà chỉ chuyển dạng.","en":"Conservation of energy states energy never vanishes; it only changes form or transfers."}},
            {"vi":"Ở nguyên trong dây treo xích đu","en":"Stayed unchanged inside the swing ropes","loi":{"vi":"Nếu năng lượng vẫn ở nguyên trong xích đu thì nó đã tiếp tục lên cao như cũ.","en":"If all energy stayed in the swing, it would keep rising to the same height."}},
            {"vi":"Biến thành hoá năng của không khí","en":"Turned into chemical energy of air","loi":{"vi":"Ma sát và lực cản không tạo ra hoá năng. Con nhớ lại khi hai vật cọ xát nhau thì sinh ra dạng gì?","en":"Friction and air resistance do not create chemical energy. Think what form of energy rubbing produces."}}],
          {"vi":"Năng lượng không tự mất đi; do lực cản không khí và ma sát ở trục, năng lượng của xích đu chuyển hoá dần thành nhiệt năng truyền ra môi trường.","en":"Energy is never destroyed; air drag and pivot friction gradually convert the swing's energy into heat spread to the surroundings."}),
        q("p6-fd-drag-tt6", "p6-friction-drag", 1,
          {"vi":"Thả hai viên đất sét cùng khối lượng 60 g từ một độ cao trong ống nước sâu: viên A vo tròn, viên B ép dẹt. Viên A chạm đáy trước. Khoa nói: “Viên A chạm đáy trước vì vo tròn làm nó nặng hơn.” Khoa đúng hay sai?","en":"Two 60 g clay pieces drop from the same height in a deep water tube: piece A is a ball, piece B is flat. Piece A hits bottom first. Khoa says: 'Piece A is faster because rolling it into a ball made it heavier.' Is Khoa right or wrong?"},
          {"vi":"Sai, nặng như nhau nhưng A ít bị cản","en":"Wrong, same weight but A faces less drag"},
          [{"vi":"Đúng, viên vo tròn có trọng lượng lớn hơn","en":"Right, the ball shape has greater weight","loi":{"vi":"Nặn đổi hình dạng không thêm bớt đất nên khối lượng và trọng lượng giữ nguyên.","en":"Reshaping clay without adding or removing any keeps both mass and weight unchanged."}},
            {"vi":"Sai, nước không cản viên đất vo tròn","en":"Wrong, water creates no drag on the ball","loi":{"vi":"Mọi vật chuyển động trong nước đều chịu lực cản, chỉ khác nhau về độ lớn.","en":"Every object moving through water faces drag, only the size of the drag differs."}},
            {"vi":"Đúng, ép dẹt làm giảm khối lượng đất","en":"Right, flattening reduces the clay's mass","loi":{"vi":"Cả hai viên đều làm từ 60 g đất sét nên lượng chất của hai viên bằng nhau.","en":"Both pieces contain 60 g of clay, so their amounts of matter are identical."}}],
          {"vi":"Hai viên đất đều 60 g nên trọng lượng bằng nhau; viên A vo tròn có mặt cản nhỏ hơn viên B ép dẹt nên chịu lực cản nước nhỏ hơn và rơi nhanh hơn.","en":"Both pieces are 60 g and have equal weight; the round ball has a smaller front area than the flat disc, so water drag is smaller."})
      ]
    },
    {
      id: "vatly6-kh-nang-luong", title: {"vi":"Vật lí 6 · Ghép hai bài: các dạng năng lượng và tiết kiệm năng lượng","en":"Physics 6 · Two lessons in one: forms of energy and saving energy"}, goal: GOAL,
      levels: [
        lv("p6-ef-transfer", "Sự truyền năng lượng", "Energy transfer"),
        lv("p6-ef-forms", "Các dạng năng lượng", "Forms of energy"),
        lv("p6-es-convert", "Chuyển hoá và hao phí", "Conversion and waste"),
        lv("p6-es-renew", "Nguồn tái tạo và tiết kiệm", "Renewable sources and saving")
      ],
      questions: [
        q("p6-ef-transfer-tt5", "p6-energy-forms", 1,
          {"vi":"Biểu đồ ghi tổng điện năng (kJ) một chiếc đèn học nhận được theo thời gian sử dụng. Mỗi giây chiếc đèn này nhận bao nhiêu jun (J) điện năng?","en":"The graph shows the total electrical energy (kJ) a desk lamp receives over time. How many joules (J) of electrical energy does the lamp receive each second?"},
          {"vi":"20 J","en":"20 J"},
          [{"vi":"12 J","en":"12 J","loi":{"vi":"Đổi 5 phút thành 500 giây là nhầm theo hệ 100; hãy đổi theo 60 giây mỗi phút.","en":"Turning 5 minutes into 500 seconds uses base 100; use 60 seconds per minute instead."}},
            {"vi":"1,2 J","en":"1.2 J","loi":{"vi":"Cách này chia số kilôjun cho số phút. Đề hỏi đơn vị nào?","en":"This divides kilojoules by minutes. Which units does the question ask for?"}},
            {"vi":"1 200 J","en":"1 200 J","loi":{"vi":"Cách này chia cho số phút. Đề hỏi năng lượng nhận trong mỗi giây.","en":"This divides by the number of minutes. The question asks about each second."}}],
          {"vi":"Trong 5 phút = 5 · 60 = 300 (s), đèn nhận 6 kJ = 6 000 J. Mỗi giây đèn nhận 6 000 : 300 = 20 (J).","en":"In 5 min = 5 · 60 = 300 (s), the lamp receives 6 kJ = 6 000 J. Each second it receives 6 000 ÷ 300 = 20 (J)."},
          {"loai":"gap","donVi":{"vi":"kJ","en":"kJ"},"vach":6,"diem":[{"so":0,"nhan":{"vi":"0p","en":"0m"}},{"so":6,"nhan":{"vi":"5p","en":"5m"}},{"so":12,"nhan":{"vi":"10p","en":"10m"}},{"so":18,"nhan":{"vi":"15p","en":"15m"}}],"alt":{"vi":"Biểu đồ đoạn thẳng tổng điện năng (kJ) theo thời gian: 0p là 0; 5p là 6; 10p là 12; 15p là 18.","en":"Line graph of total electrical energy (kJ) over time: 0m is 0; 5m is 6; 10m is 12; 15m is 18."}}),
        q("p6-ef-transfer-tt6", "p6-energy-forms", 3,
          {"vi":"Khi nén chặt một lò xo đồ chơi rồi thả chốt cho lò xo bung ra đẩy viên bi lăn nhanh trên sàn, năng lượng đã truyền từ lò xo sang viên bi bằng cách nào?","en":"When a compressed toy spring is released to push a marble rolling fast across the floor, how was energy transferred from the spring to the marble?"},
          {"vi":"Nhờ tác dụng lực đẩy của lò xo","en":"Through the spring's pushing force"},
          [{"vi":"Nhờ truyền nhiệt từ lò xo sang bi","en":"Through heat flow from spring to marble","loi":{"vi":"Lò xo không nóng hơn viên bi; hãy xem lò xo đã làm gì khi chạm vào viên bi.","en":"The spring is not hotter than the marble; notice what the spring did when touching the marble."}},
            {"vi":"Nhờ lực không tiếp xúc hút viên bi","en":"Through a non-contact pulling force","loi":{"vi":"Lò xo chạm trực tiếp và đẩy viên bi ra xa chứ không hút từ xa.","en":"The spring directly touched and pushed the marble away rather than pulling from afar."}},
            {"vi":"Nhờ dòng điện chạy qua lò xo","en":"Through electric current in the spring","loi":{"vi":"Đồ chơi này chỉ dùng tính đàn hồi của lò xo, không dùng pin hay nguồn điện.","en":"This toy uses only the spring's elasticity, without any battery or electric circuit."}}],
          {"vi":"Lò xo bị nén khi bung ra tác dụng lực đẩy trực tiếp lên viên bi làm bi chuyển động, tức là truyền năng lượng nhờ tác dụng lực.","en":"The compressed spring expands and applies a direct pushing force on the marble, transferring energy through force."}),
        q("p6-ef-forms-tt5", "p6-energy-forms", 0,
          {"vi":"Nếu để quên kính lúp trên bệ cửa sổ có nắng chiếu thẳng vào tờ giấy bên dưới, tờ giấy có thể bốc cháy. Kính lúp đã gom dạng năng lượng nào vào một điểm trên giấy?","en":"If a magnifying glass is left on a sunny windowsill above paper, the paper may catch fire. Which form of energy does the lens focus onto one spot?"},
          {"vi":"Quang năng từ ánh sáng Mặt Trời","en":"Light energy from sunlight"},
          [{"vi":"Điện năng tích sẵn trong tấm kính","en":"Electrical energy stored in the lens","loi":{"vi":"Tấm kính thuỷ tinh không chứa pin hay điện năng; nguồn sáng chiếu từ ngoài cửa sổ là nắng.","en":"A glass lens stores no electricity; the energy comes from sunlight through the window."}},
            {"vi":"Động năng của gió qua cửa sổ","en":"Kinetic energy of wind through the window","loi":{"vi":"Gió không thể bị tấm kính gom lại thành điểm sáng nóng rực trên giấy.","en":"Wind cannot be focused by a glass lens into a hot bright spot on paper."}},
            {"vi":"Thế năng hấp dẫn của tờ giấy","en":"Gravitational potential energy of the paper","loi":{"vi":"Vị trí của tờ giấy trên bàn không tự làm giấy nóng lên tới mức bốc cháy.","en":"The paper's height on the sill does not heat it up to the point of burning."}}],
          {"vi":"Ánh nắng mang quang năng; kính lúp gom quang năng vào một điểm rất nóng trên giấy nên dễ gây cháy và không được để kính lúp ngoài nắng.","en":"Sunlight carries light energy; the magnifying glass focuses light energy into a hot spot, which is why it must not be left in the sun."}),
        q("p6-ef-forms-tt6", "p6-energy-forms", 2,
          {"vi":"Góc khoa học của lớp có một cây đậu non, một viên pin mới, một rô-bốt nhỏ đang chạy và một viên sỏi. Thứ nào vừa là vật sống, vừa có hoá năng dự trữ?","en":"The class science corner has a bean seedling, a new battery, a small moving robot and a pebble. Which one is both a living thing and a store of chemical energy?"},
          {"vi":"Cây đậu non","en":"Bean seedling"},
          [{"vi":"Viên pin mới","en":"New battery","loi":{"vi":"Viên pin có hoá năng nhưng không trao đổi chất, không lớn lên và không sinh sản.","en":"A battery stores chemical energy, yet it does not grow, reproduce, or exchange matter."}},
            {"vi":"Rô-bốt nhỏ","en":"Small robot","loi":{"vi":"Rô-bốt tự chạy được nhưng không lớn lên hay sinh sản nên là vật không sống.","en":"A robot can move on its own, yet it neither grows nor reproduces, so it is non-living."}},
            {"vi":"Viên sỏi","en":"Pebble","loi":{"vi":"Viên sỏi là vật không sống và cũng không dự trữ hoá năng như sinh vật hay thức ăn.","en":"A pebble is non-living and does not store chemical energy like living organisms or food."}}],
          {"vi":"Cây đậu non biết trao đổi chất, lớn lên và sinh sản nên là vật sống, đồng thời chứa chất hữu cơ dự trữ hoá năng.","en":"A bean seedling grows, reproduces, and exchanges matter as a living thing while storing chemical energy."}),
        q("p6-es-convert-tt5", "p6-energy-saving", 2,
          {"vi":"Biểu đồ hình quạt tròn ghi tỉ lệ chuyển hoá năng lượng của một máy bơm nước. Mỗi phút máy bơm nhận 24 kJ điện năng. Mỗi giây phần năng lượng hao phí của máy là bao nhiêu jun (J)?","en":"The pie chart shows how a water pump converts electrical energy. Each minute it receives 24 kJ. How many joules (J) are wasted each second?"},
          {"vi":"120 J","en":"120 J"},
          [{"vi":"280 J","en":"280 J","loi":{"vi":"Số này là phần có ích làm nước chuyển động. Đề hỏi phần nào?","en":"This is the useful part that moves the water. Which part does the question ask for?"}},
            {"vi":"80 J","en":"80 J","loi":{"vi":"Cách này mới tính một dạng hao phí. Còn dạng nào không giúp bơm nước nữa không?","en":"This counts only one kind of waste. Is there another kind that does not help pump water?"}},
            {"vi":"72 J","en":"72 J","loi":{"vi":"Cách này coi 1 phút là 100 giây. Hãy đổi phút ra giây lại.","en":"This treats 1 minute as 100 seconds. Change minutes to seconds again."}}],
          {"vi":"Hao phí gồm nhiệt năng và âm thanh: 20% + 10% = 30%. Mỗi phút hao phí 24 000 · 30 : 100 = 7 200 J, nên mỗi giây hao phí 7 200 : 60 = 120 J.","en":"Heat and sound are wasted: 20% + 10% = 30%. Each minute wastes 24 000 · 30 ÷ 100 = 7 200 J, so each second wastes 7 200 ÷ 60 = 120 J."},
          {"loai":"quat","phan":[{"so":70,"nhan":{"vi":"Động năng","en":"Kinetic"}},{"so":20,"nhan":{"vi":"Nhiệt năng","en":"Thermal"}},{"so":10,"nhan":{"vi":"Âm thanh","en":"Sound"}}],"alt":{"vi":"Biểu đồ hình quạt tròn của máy bơm: Động năng 70%, Nhiệt năng 20%, Âm thanh 10%.","en":"Pie chart of the pump: Kinetic 70%, Heat 20%, Sound 10%."}}),
        q("p6-es-convert-tt6", "p6-energy-saving", 0,
          {"vi":"Thấy trục bánh xe đạp kêu cót két và nóng lên khi đạp, An viết sơ đồ ba bước để giảm năng lượng hao phí. Sơ đồ của An sai ở bước nào?","en":"Hearing a bicycle axle squeak and warm up while riding, An writes a three-step plan to cut energy waste. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử xem việc nhờ người lớn kiểm tra trục bánh khi xe có tiếng kêu có hợp lí không.","en":"Check whether asking an adult to inspect a squeaking axle is a sensible thing to do."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Xem lại tác dụng của việc tra dầu bôi trơn lên lực ma sát ở trục quay.","en":"Review how oiling a rotating axle affects friction between metal parts."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Với từng ô, hãy hỏi: việc này có làm được trong thực tế không?","en":"For each box, ask: can this really be done?"}}],
          {"vi":"Tra dầu giúp giảm ma sát nên giảm bớt nhiệt hao phí, nhưng mọi sự chuyển hoá năng lượng đều luôn có hao phí, không thể loại bỏ hoàn toàn.","en":"Oiling reduces friction and cuts heat loss, yet every energy conversion always has some waste and can never rule out it completely."},
          {"loai":"day","o":[{"vi":"1. Nhờ người lớn kiểm tra trục bánh","en":"1. Ask an adult to check axle"},{"vi":"2. Tra dầu bôi trơn giảm ma sát","en":"2. Oil the axle to reduce friction"},{"vi":"3. Loại bỏ hoàn toàn mọi hao phí","en":"3. Remove all energy waste completely"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 Nhờ người lớn kiểm tra trục bánh; Bước 2 Tra dầu bôi trơn giảm ma sát; Bước 3 Loại bỏ hoàn toàn mọi hao phí.","en":"3-step diagram: Step 1 Ask an adult to check axle; Step 2 Oil the axle to reduce friction; Step 3 Remove all energy waste completely."}}),
        q("p6-es-renew-tt5", "p6-energy-saving", 3,
          {"vi":"Biểu đồ hình quạt tròn ghi tỉ lệ các nguồn phát ra tổng cộng 800 nghìn kJ điện năng của một thị trấn. Bao nhiêu nghìn kJ điện năng được tạo ra từ các nguồn tái tạo?","en":"The pie chart shows the sources generating 800 thousand kJ of electricity for a town. How many thousand kJ come from renewable energy sources?"},
          {"vi":"520 nghìn kJ","en":"520 thousand kJ"},
          [{"vi":"280 nghìn kJ","en":"280 thousand kJ","loi":{"vi":"Con số này tính cho 35% than đá và khí đốt, đó là các nguồn không tái tạo.","en":"This computes the 35% from coal and natural gas, which are non-renewable sources."}},
            {"vi":"320 nghìn kJ","en":"320 thousand kJ","loi":{"vi":"Phép tính này mới lấy riêng 40% của gió mà quên cộng thêm nguồn tái tạo còn lại.","en":"This only uses the 40% from wind and omits the other renewable source on the chart."}},
            {"vi":"200 nghìn kJ","en":"200 thousand kJ","loi":{"vi":"25% chỉ là phần của Mặt Trời; cần cộng tất cả các nguồn được thiên nhiên bổ sung liên tục.","en":"25% is only solar power; add every source that nature replenishes continuously."}}],
          {"vi":"Gió (40%) và Mặt Trời (25%) là nguồn tái tạo, chiếm 40% + 25% = 65%. Lượng điện tái tạo là 800 · 65 : 100 = 520 (nghìn kJ).","en":"Wind (40%) and solar (25%) are renewable, totalling 65%. Renewable electricity is 800 · 65 ÷ 100 = 520 (thousand kJ)."},
          {"loai":"quat","phan":[{"so":40,"nhan":{"vi":"Gió","en":"Wind"}},{"so":25,"nhan":{"vi":"Mặt Trời","en":"Solar"}},{"so":20,"nhan":{"vi":"Than đá","en":"Coal"}},{"so":15,"nhan":{"vi":"Khí đốt","en":"Gas"}}],"alt":{"vi":"Biểu đồ hình quạt tròn nguồn phát điện: Gió 40%, Mặt Trời 25%, Than đá 20%, Khí đốt 15%.","en":"Pie chart of electricity sources: Wind 40%, Solar 25%, Coal 20%, Gas 15%."}}),
        q("p6-es-renew-tt6", "p6-energy-saving", 1,
          {"vi":"Sau khi soi mẫu bằng kính hiển vi có đèn, cô giáo dặn học sinh bấm công tắc tắt đèn khi tay khô, còn cô sẽ rút phích cắm. Thảo nói: “Làm vậy vừa tiết kiệm điện vừa đúng quy tắc an toàn.” Thảo đúng hay sai?","en":"After using a lighted microscope, the teacher tells students to switch off the lamp with dry hands while the teacher unplugs the cord. Thao says: 'This both saves energy and follows lab safety.' Is Thao right or wrong?"},
          {"vi":"Đúng, tiết kiệm điện và tránh giật điện","en":"Right, it saves power and prevents shocks"},
          [{"vi":"Sai, học sinh cần tự rút phích cắm","en":"Wrong, students should unplug the cord","loi":{"vi":"Cắm và rút phích cắm điện là việc của thầy cô hoặc người lớn để đảm bảo an toàn.","en":"Plugging and unplugging electrical cords is handled by teachers or adults for safety."}},
            {"vi":"Sai, nên để đèn bật suốt giờ học","en":"Wrong, leave the lamp on all class","loi":{"vi":"Để đèn sáng khi không còn quan sát sẽ gây lãng phí điện năng.","en":"Leaving the lamp on when not viewing wastes electrical energy."}},
            {"vi":"Đúng, nhưng nên để tay ướt bấm nút","en":"Right, though wet hands are fine too","loi":{"vi":"Nước dẫn điện nên luôn phải giữ tay thật khô trước khi chạm vào công tắc.","en":"Water conducts electricity, so hands must always be dry before touching switches."}}],
          {"vi":"Tắt đèn ngay khi dùng xong giúp tiết kiệm điện năng; giữ tay khô khi bấm công tắc và để thầy cô rút phích cắm là đúng quy tắc an toàn điện.","en":"Switching off the lamp saves electricity, while keeping hands dry and letting the teacher unplug follows electrical safety rules."})
      ]
    },
    {
      id: "vatly6-kh-bau-troi", title: {"vi":"Vật lí 6 · Ghép hai bài: Mặt Trăng, Mặt Trời và sao Bắc Cực","en":"Physics 6 · Two lessons in one: the Moon, the Sun and Polaris"}, goal: GOAL,
      levels: [
        lv("p6-mn-light", "Ánh sáng của Mặt Trăng", "The light of the Moon"),
        lv("p6-mn-phases", "Các pha của Mặt Trăng", "Phases of the Moon"),
        lv("p6-mn-apply", "Mặt Trăng trong đời sống", "The Moon in daily life"),
        lv("p6-em-ratio", "Tỉ số kích thước và khoảng cách", "Size and distance ratios"),
        lv("p6-em-model", "Kiểm tra mô hình", "Checking a model"),
        lv("p6-ss-sun", "Mặt Trời mọc và lặn", "Sunrise and sunset"),
        lv("p6-ss-system", "Hệ Mặt Trời", "The Solar System"),
        lv("p6-sn-find", "Tìm sao Bắc Cực và hướng bắc", "Finding Polaris and north"),
        lv("p6-sn-height", "Đo độ cao của sao", "Measuring how high a star is")
      ],
      questions: [
        q("p6-mn-light-tt5", "p6-moon", 1,
          {"vi":"Mặt Trời, Hoả tinh và Mặt Trăng đều trông sáng trên bầu trời. Những thiên thể nào trong ba thiên thể này chỉ sáng nhờ phản chiếu ánh sáng Mặt Trời?","en":"The Sun, Mars, and the Moon all appear bright in the sky. Which of these three celestial bodies shine only by reflecting sunlight?"},
          {"vi":"Hoả tinh và Mặt Trăng","en":"Mars and the Moon"},
          [{"vi":"Chỉ riêng Mặt Trăng","en":"Only the Moon","loi":{"vi":"Hoả tinh là hành tinh chứ không phải ngôi sao nên nó cũng không tự phát sáng.","en":"Mars is a planet rather than a star, so it does not produce its own light either."}},
            {"vi":"Mặt Trời và Mặt Trăng","en":"The Sun and the Moon","loi":{"vi":"Mặt Trời là một ngôi sao tự phát sáng, không phải vật phản chiếu sáng.","en":"The Sun is a star that generates its own light rather than reflecting it."}},
            {"vi":"Cả ba thiên thể trên","en":"All three celestial bodies","loi":{"vi":"Hãy phân biệt ngôi sao tự phát sáng với hành tinh và vệ tinh.","en":"Distinguish a self-luminous star from planets and moons."}}],
          {"vi":"Mặt Trời là ngôi sao tự phát sáng; còn Hoả tinh (hành tinh) và Mặt Trăng (vệ tinh) đều chỉ sáng nhờ phản chiếu ánh sáng Mặt Trời.","en":"The Sun is a self-luminous star, while Mars (a planet) and the Moon (a natural satellite) both shine by reflecting sunlight."}),
        q("p6-mn-light-tt6", "p6-moon", 3,
          {"vi":"Biết Mặt Trời rộng gấp khoảng 400 lần Mặt Trăng và cũng ở xa Trái Đất hơn khoảng 400 lần. Chi nói: “Nhờ tỉ lệ đó nên khi nhật thực, Mặt Trăng nhỏ hơn nhiều vẫn che kín được Mặt Trời.” Chi đúng hay sai?","en":"Knowing the Sun is about 400 times wider than the Moon and also about 400 times further from Earth, Chi says: 'Because of that ratio, the much smaller Moon can fully cover the Sun during a solar eclipse.' Is Chi right or wrong?"},
          {"vi":"Đúng, hai thiên thể trông to gần bằng nhau","en":"Right, both appear nearly the same size"},
          [{"vi":"Sai, Mặt Trăng phải to bằng Mặt Trời","en":"Wrong, the Moon must match the Sun's size","loi":{"vi":"Vật nhỏ ở gần mắt vẫn che kín được vật rất lớn ở xa; hãy nhớ tỉ số 400 lần.","en":"A small nearby object can block a giant distant one; recall the 400-times ratio."}},
            {"vi":"Sai, nhật thực do bóng Trái Đất che Trăng","en":"Wrong, Earth's shadow causes solar eclipses","loi":{"vi":"Bóng Trái Đất che Mặt Trăng là nguyệt thực, không phải nhật thực.","en":"Earth's shadow covering the Moon is a lunar eclipse, not a solar eclipse."}},
            {"vi":"Đúng, vì Mặt Trăng ở xa hơn Mặt Trời","en":"Right, because the Moon is further away","loi":{"vi":"Mặt Trăng quay quanh Trái Đất nên ở gần Trái Đất hơn Mặt Trời rất nhiều.","en":"The Moon orbits Earth and is much closer to Earth than the Sun is."}}],
          {"vi":"Mặt Trời to gấp khoảng 400 lần nhưng cũng xa hơn khoảng 400 lần, nên nhìn từ Trái Đất hai thiên thể to gần bằng nhau và Mặt Trăng có thể che kín Mặt Trời.","en":"Because the Sun is roughly 400 times wider and 400 times further, both look nearly the same size from Earth, allowing total solar eclipses."}),
        q("p6-mn-phases-tt5", "p6-moon", 0,
          {"vi":"Lấy một Tuần Trăng dài đúng 29,5 ngày và một ngày có 24 giờ. Khoảng thời gian từ lúc Không Trăng đến đêm Trăng tròn kế tiếp (nửa Tuần Trăng) dài bao nhiêu giờ?","en":"Taking one lunar cycle as exactly 29.5 days and one day as 24 hours, how many hours pass from New Moon to the next Full Moon (half a lunar cycle)?"},
          {"vi":"354 giờ","en":"354 hours"},
          [{"vi":"708 giờ","en":"708 hours","loi":{"vi":"Số này tính cho cả một Tuần Trăng 29,5 ngày; từ Không Trăng đến Trăng tròn chỉ là nửa vòng.","en":"That is a full 29.5-day cycle; New Moon to Full Moon is only half a cycle."}},
            {"vi":"177 giờ","en":"177 hours","loi":{"vi":"177 giờ chỉ là một phần tư Tuần Trăng (tới bán nguyệt), chưa tới Trăng tròn.","en":"177 hours is only a quarter cycle (to Half Moon), not yet Full Moon."}},
            {"vi":"360 giờ","en":"360 hours","loi":{"vi":"Con số này làm tròn thành 15 ngày; hãy tính đúng nửa của 29,5 ngày rồi nhân 24.","en":"This rounds up to 15 days; take exact half of 29.5 days before multiplying by 24."}}],
          {"vi":"Nửa Tuần Trăng dài 29,5 : 2 = 14,75 (ngày). Đổi ra giờ là 14,75 · 24 = 354 (giờ).","en":"Half a lunar cycle is 29.5 ÷ 2 = 14.75 (days). In hours, 14.75 · 24 = 354 (hours)."}),
        q("p6-mn-phases-tt6", "p6-moon", 2,
          {"vi":"Tối nay ở Việt Nam, con cùng người lớn đứng sao cho sao Bắc Cực ở ngay sau lưng rồi ngẩng lên thấy Mặt Trăng bán nguyệt sáng bên phải. Hôm nay rơi vào khoảng ngày nào của tháng âm lịch?","en":"Tonight in Vietnam, you and an adult stand with Polaris directly behind you and see a Half Moon lit on the right. Roughly which lunar day is it?"},
          {"vi":"Khoảng mùng 7 đến mùng 8","en":"Around lunar day 7 or 8"},
          [{"vi":"Khoảng ngày 22 đến 23","en":"Around lunar day 22 or 23","loi":{"vi":"Khi quay mặt về hướng nam, bán nguyệt cuối tháng (ngày 22–23) sáng ở bên trái.","en":"When facing south, the last-quarter Moon (around day 22–23) is lit on the left."}},
            {"vi":"Khoảng ngày rằm 15","en":"Around lunar day 15","loi":{"vi":"Vào khoảng rằm 15 âm lịch, ta thấy Trăng tròn sáng cả mặt chứ không phải bán nguyệt.","en":"Around lunar day 15, the Moon appears full rather than half-lit."}},
            {"vi":"Khoảng ngày mùng 1","en":"Around lunar day 1","loi":{"vi":"Ngày mùng 1 âm lịch là pha Không Trăng nên không nhìn thấy phần sáng.","en":"Lunar day 1 is New Moon, when the lit half faces away from Earth."}}],
          {"vi":"Sao Bắc Cực ở sau lưng tức là con đang quay mặt về hướng nam. Nhìn về hướng nam ở Việt Nam, bán nguyệt sáng bên phải là đầu tháng, khoảng mùng 7 đến mùng 8 âm lịch.","en":"With Polaris behind you, you face south. Facing south in Vietnam, a right-lit Half Moon occurs in the first quarter, around lunar day 7 or 8."}),
        q("p6-mn-apply-tt5", "p6-moon", 2,
          {"vi":"Chiều rằm tháng Tám trời quang, con cùng người lớn đứng quay mặt về hướng sao Bắc Cực (hướng bắc). Lúc Mặt Trời vừa lặn, muốn thấy Trăng tròn vừa mọc thì con nhìn về phía nào của mình?","en":"On a clear Mid-Autumn evening (lunar day 15), you and an adult face Polaris (north). As the Sun sets, which side of you should you look to see the Full Moon rising?"},
          {"vi":"Bên tay phải của con","en":"To your right side"},
          [{"vi":"Bên tay trái của con","en":"To your left side","loi":{"vi":"Khi quay mặt về hướng bắc, bên tay trái là hướng tây — nơi Mặt Trời vừa lặn.","en":"Facing north, your left side is west, where the Sun is setting."}},
            {"vi":"Ngay trước mặt con","en":"Straight ahead of you","loi":{"vi":"Trước mặt là hướng bắc; Trăng tròn mọc ở phía đối diện Mặt Trời lúc lặn.","en":"Ahead is north; the Full Moon rises opposite the setting Sun."}},
            {"vi":"Ngay sau lưng con","en":"Directly behind you","loi":{"vi":"Sau lưng con là hướng nam, không phải phía chân trời nơi Trăng tròn mọc.","en":"Behind you is south, not the horizon where the Full Moon rises."}}],
          {"vi":"Chiều rằm, Mặt Trời lặn phía tây thì Trăng tròn mọc ở phía đông. Quay mặt về hướng bắc thì hướng đông ở bên tay phải.","en":"At sunset on the 15th, the Full Moon rises in the east. Facing north puts east on your right."}),
        q("p6-mn-apply-tt6", "p6-moon", 0,
          {"vi":"Bảng ghi bốn lịch hẹn ngắm Trăng lúc chập tối ở Việt Nam (giả sử trời quang). Lịch nào khớp đúng cả ngày âm lịch lẫn phía mọc của Trăng tròn?","en":"The table lists four evening moon-watching plans in Vietnam (clear sky assumed). Which plan matches both the lunar date and the rising side of the Full Moon?"},
          {"vi":"Lần 2","en":"Plan 2"},
          [{"vi":"Lần 1","en":"Plan 1","loi":{"vi":"Phía đông là đúng hướng mọc nhưng ngày mùng 1 âm lịch là pha Không Trăng.","en":"East is the right rising direction, yet lunar day 1 is New Moon."}},
            {"vi":"Lần 3","en":"Plan 3","loi":{"vi":"Ngày 15 đúng là Trăng tròn nhưng Trái Đất quay từ tây sang đông nên Trăng không mọc ở phía tây.","en":"Day 15 is Full Moon, yet Earth rotates west to east so the Moon does not rise in the west."}},
            {"vi":"Lần 4","en":"Plan 4","loi":{"vi":"Cả ngày mùng 1 lẫn hướng mọc phía tây đều chưa khớp với đêm Trăng tròn.","en":"Neither lunar day 1 nor rising in the west matches a Full Moon."}}],
          {"vi":"Ngày 15 âm lịch là Trăng tròn; do Trái Đất tự quay từ tây sang đông nên lúc chập tối Trăng tròn mọc ở phía đông (Lần 2).","en":"Lunar day 15 has a Full Moon, and Earth's west-to-east rotation makes it rise in the east at dusk (Plan 2)."},
          {"loai":"bang","cot":[{"vi":"Lần","en":"Plan"},{"vi":"Ngày âm","en":"Lunar day"},{"vi":"Chiều tối","en":"Evening"}],"hang":[[{"vi":"Lần 1","en":"Plan 1"},{"vi":"Mùng 1","en":"Day 1"},{"vi":"Tròn đông","en":"Full East"}],[{"vi":"Lần 2","en":"Plan 2"},{"vi":"Ngày 15","en":"Day 15"},{"vi":"Tròn đông","en":"Full East"}],[{"vi":"Lần 3","en":"Plan 3"},{"vi":"Ngày 15","en":"Day 15"},{"vi":"Tròn tây","en":"Full West"}],[{"vi":"Lần 4","en":"Plan 4"},{"vi":"Mùng 1","en":"Day 1"},{"vi":"Tròn tây","en":"Full West"}]],"alt":{"vi":"Bảng 3 cột Lần, Ngày âm, Chiều tối: Lần 1 Mùng 1 Tròn đông; Lần 2 Ngày 15 Tròn đông; Lần 3 Ngày 15 Tròn tây; Lần 4 Mùng 1 Tròn tây.","en":"3-column table Plan, Lunar day, Evening: Plan 1 Day 1 Full East; Plan 2 Day 15 Full East; Plan 3 Day 15 Full West; Plan 4 Day 1 Full West."}}),
        q("p6-em-ratio-tt5", "p6-earth-moon-scale", 3,
          {"vi":"Lấy 1 đơn vị thiên văn (AU) bằng 150 triệu km và khoảng cách Trái Đất – Mặt Trăng gần bằng 0,38 triệu km. Nếu thu nhỏ để 1 AU dài 150 m thì khoảng cách Trái Đất – Mặt Trăng dài bao nhiêu xentimét?","en":"Taking 1 AU as 150 million km and the Earth–Moon distance as about 0.38 million km, if 1 AU is scaled down to 150 m, how many centimetres is the Earth–Moon distance?"},
          {"vi":"38 cm","en":"38 cm"},
          [{"vi":"3,8 cm","en":"3.8 cm","loi":{"vi":"Đổi 0,38 m sang xentimét cần nhân 100 chứ không phải nhân 10.","en":"Converting 0.38 m to centimetres multiplies by 100 rather than 10."}},
            {"vi":"380 cm","en":"380 cm","loi":{"vi":"Số này nhân nhầm với 1 000 thay vì 100 khi đổi mét sang xentimét.","en":"This multiplies by 1 000 instead of 100 when converting metres to centimetres."}},
            {"vi":"1,5 cm","en":"1.5 cm","loi":{"vi":"150 triệu km ứng với 150 m nghĩa là mỗi 1 triệu km ứng với 1 m; hãy áp dụng cho 0,38 triệu km.","en":"150 million km equals 150 m, so 1 million km equals 1 m; apply that to 0.38 million km."}}],
          {"vi":"Vì 150 triệu km ứng với 150 m nên mỗi 1 triệu km ứng với 1 m. Do đó 0,38 triệu km ứng với 0,38 m = 0,38 · 100 = 38 (cm).","en":"Since 150 million km scales to 150 m, 1 million km equals 1 m. Thus 0.38 million km is 0.38 m = 0.38 · 100 = 38 (cm)."}),
        q("p6-em-ratio-tt6", "p6-earth-moon-scale", 1,
          {"vi":"Nhóm học sinh bày mô hình Trái Đất – Mặt Trăng đúng tỉ lệ khoảng cách (gấp 30 lần bề rộng Trái Đất) trên bàn dài 2 m. Theo bảng, quả cầu Trái Đất lớn nhất nào bày vừa bàn?","en":"Students set out an Earth–Moon model at true scale distance (30 times Earth’s width) on a table 2 m long. Which is the largest Earth ball in the table that fits?"},
          {"vi":"Quả B","en":"Sphere B"},
          [{"vi":"Quả A","en":"Sphere A","loi":{"vi":"Quả này bày vừa bàn. Còn quả nào lớn hơn mà vẫn vừa không?","en":"This one fits. Is there a larger one that still fits?"}},
            {"vi":"Quả C","en":"Sphere C","loi":{"vi":"Hãy tính khoảng cách cần có cho quả này rồi so với chiều dài bàn.","en":"Work out the distance this ball needs and compare it with the table."}},
            {"vi":"Quả D","en":"Sphere D","loi":{"vi":"Đây là quả lớn nhất trong bảng. Hãy kiểm tra xem bàn có đủ dài không.","en":"This is the largest in the table. Check whether the desk is long enough."}}],
          {"vi":"Quả B cần 6 · 30 = 180 cm = 1,8 m, vừa bàn 2 m. Quả C cần 8 · 30 = 240 cm = 2,4 m, dài hơn bàn.","en":"Ball B needs 6 · 30 = 180 cm = 1.8 m, which fits on 2 m. Ball C needs 8 · 30 = 240 cm = 2.4 m, longer than the table."},
          {"loai":"bang","cot":[{"vi":"Quả cầu","en":"Sphere"},{"vi":"Đường kính","en":"Diameter"}],"hang":[[{"vi":"Quả A","en":"Sphere A"},"4 cm"],[{"vi":"Quả B","en":"Sphere B"},"6 cm"],[{"vi":"Quả C","en":"Sphere C"},"8 cm"],[{"vi":"Quả D","en":"Sphere D"},"10 cm"]],"alt":{"vi":"Bảng 2 cột Quả cầu, Đường kính: Quả A 4 cm; Quả B 6 cm; Quả C 8 cm; Quả D 10 cm.","en":"2-column table Sphere, Diameter: Sphere A 4 cm; Sphere B 6 cm; Sphere C 8 cm; Sphere D 10 cm."}}),
        q("p6-em-model-tt5", "p6-earth-moon-scale", 1,
          {"vi":"Một nhóm dùng quả bóng rộng 10 cm làm Trái Đất và đặt Mặt Trăng đúng tỉ lệ khoảng cách. Để đo khoảng cách đó trong một lần đo, thước có GHĐ nhỏ nhất nào là đủ?","en":"A group uses a ball 10 cm wide as Earth and places the Moon at the true scale distance. What is the smallest tape limit that can measure this distance in one go?"},
          {"vi":"Thước GHĐ 3,5 m","en":"3.5 m tape measure"},
          [{"vi":"Thước GHĐ 1,5 m","en":"1.5 m tape measure","loi":{"vi":"Thước này dài gấp 15 lần quả bóng. Hãy nhớ lại Mặt Trăng cách Trái Đất khoảng mấy lần bề rộng Trái Đất.","en":"This tape is 15 times as long as the ball. About how many Earth widths away is the Moon?"}},
            {"vi":"Thước GHĐ 2,5 m","en":"2.5 m tape measure","loi":{"vi":"Thước này dài gấp 25 lần quả bóng. Như vậy đã đủ chưa?","en":"This tape is 25 times as long as the ball. Is that enough?"}},
            {"vi":"Thước GHĐ 5 m","en":"5 m tape measure","loi":{"vi":"Thước này đo được. Còn thước nào ngắn hơn mà vẫn đủ không?","en":"This tape works. Is there a shorter one that still works?"}}],
          {"vi":"Mặt Trăng cách Trái Đất khoảng 30 lần bề rộng Trái Đất: 10 · 30 = 300 cm = 3 m. Thước ngắn nhất đủ đo một lần là thước 3,5 m.","en":"The Moon is about 30 Earth widths away: 10 · 30 = 300 cm = 3 m. The shortest tape that measures it in one go is the 3.5 m one."}),
        q("p6-em-model-tt6", "p6-earth-moon-scale", 3,
          {"vi":"Nhìn hình minh hoạ các pha Mặt Trăng trong sách (vẽ Mặt Trăng cách Trái Đất khoảng 2 lần bề rộng Trái Đất), Huy nói: “Ngoài thực tế Mặt Trăng cũng chỉ cách Trái Đất khoảng 2 lần bề rộng Trái Đất.” Huy đúng hay sai?","en":"Looking at a Moon-phase diagram where the Moon sits 2 Earth widths from Earth, Huy says: 'In reality, the Moon is also only about 2 Earth widths away.' Is Huy right or wrong?"},
          {"vi":"Sai, thực tế cách khoảng 30 lần","en":"Wrong, reality is about 30 times"},
          [{"vi":"Đúng, hình trong sách luôn đúng tỉ lệ","en":"Right, textbook diagrams are to scale","loi":{"vi":"Hình pha Mặt Trăng thường vẽ gần lại cho dễ nhìn cả hai thiên thể trên trang giấy.","en":"Moon-phase diagrams draw them close together so both fit visibly on a page."}},
            {"vi":"Sai, thực tế chỉ cách 0,27 lần","en":"Wrong, reality is only 0.27 times","loi":{"vi":"0,27 lần là tỉ số đường kính Mặt Trăng so với Trái Đất, không phải khoảng cách.","en":"0.27 is the diameter ratio of Moon to Earth, not the distance ratio."}},
            {"vi":"Đúng, vì Mặt Trăng quay sát Trái Đất","en":"Right, because the Moon orbits closely","loi":{"vi":"Mặt Trăng cách Trái Đất trung bình 384 400 km, không quay sát. Con xem lại tỉ số khoảng cách thật.","en":"The Moon is on average 384 400 km from Earth, not close by. Check the real distance ratio again."}}],
          {"vi":"Hình pha Mặt Trăng vẽ không đúng tỉ lệ để dễ quan sát; thực tế Mặt Trăng cách Trái Đất trung bình khoảng 30 lần bề rộng Trái Đất.","en":"Moon-phase diagrams are not drawn to scale; in reality the Moon averages about 30 Earth diameters away."}),
        q("p6-ss-sun-tt5", "p6-sun-solar-system", 0,
          {"vi":"Buổi sáng sớm lúc Mặt Trời vừa mọc, con đứng ngoài sân quay mặt về đúng hướng sao Bắc Cực (hướng bắc). Bóng của con trên sân lúc này ngả về phía nào của con?","en":"Early in the morning as the Sun rises, you stand in the yard facing the direction of Polaris (north). Which side of you does your shadow point toward?"},
          {"vi":"Bên tay trái của con","en":"To your left side"},
          [{"vi":"Bên tay phải của con","en":"To your right side","loi":{"vi":"Quay mặt về hướng bắc thì bên tay phải là hướng đông — phía Mặt Trời đang mọc.","en":"Facing north puts east on your right, which is where the Sun is rising."}},
            {"vi":"Ngay trước mặt con","en":"Straight ahead of you","loi":{"vi":"Trước mặt là hướng bắc; bóng luôn ngả về phía đối diện với Mặt Trời.","en":"Ahead is north; a shadow always points directly away from the Sun."}},
            {"vi":"Ngay sau lưng con","en":"Directly behind you","loi":{"vi":"Sau lưng là hướng nam, không đối diện với hướng đông lúc Mặt Trời mọc.","en":"Behind you is south, not opposite the eastern sunrise."}}],
          {"vi":"Sáng sớm Mặt Trời mọc ở phía đông nên bóng ngả về phía tây. Khi quay mặt về hướng bắc, phía tây nằm ở bên tay trái.","en":"The morning Sun rises in the east, casting shadows west. Facing north puts west on your left."}),
        q("p6-ss-sun-tt6", "p6-sun-solar-system", 2,
          {"vi":"Biết Trái Đất tự quay một vòng quanh trục mất 24 giờ, còn Hoả tinh tự quay một vòng mất 24,6 giờ. Một vòng tự quay của Hoả tinh dài hơn Trái Đất bao nhiêu phút?","en":"Earth takes 24 hours to spin once on its axis, while Mars takes 24.6 hours. How many minutes longer is one rotation of Mars than Earth?"},
          {"vi":"36 phút","en":"36 minutes"},
          [{"vi":"60 phút","en":"60 minutes","loi":{"vi":"0,6 giờ không phải 60 phút; hãy nhân phần thập phân 0,6 với 60 phút.","en":"0.6 hours is not 60 minutes; multiply the decimal 0.6 by 60 minutes."}},
            {"vi":"6 phút","en":"6 minutes","loi":{"vi":"Phép tính này coi 0,1 giờ là 1 phút; mỗi 0,1 giờ thực ra bằng 6 phút.","en":"This treats 0.1 hour as 1 minute; each 0.1 hour is actually 6 minutes."}},
            {"vi":"30 phút","en":"30 minutes","loi":{"vi":"30 phút là 0,5 giờ; phần chênh lệch giữa 24,6 giờ và 24 giờ là 0,6 giờ.","en":"30 minutes equals 0.5 hours; the difference between 24.6 and 24 hours is 0.6 hours."}}],
          {"vi":"Thời gian chênh lệch là 24,6 − 24 = 0,6 (giờ). Đổi theo hệ 60 được 0,6 · 60 = 36 (phút).","en":"The difference is 24.6 − 24 = 0.6 (hours). Converting by 60 gives 0.6 · 60 = 36 (minutes)."}),
        q("p6-ss-system-tt5", "p6-sun-solar-system", 2,
          {"vi":"Bảng ghi độ lớn lực hút lên mỗi 1 kg tại ba thiên thể. Hành tinh thứ tư tính từ Mặt Trời hút một hộp thiết bị 3 kg bằng lực bao nhiêu niutơn?","en":"The table lists the gravitational pull on each 1 kg at three bodies. How many newtons does the fourth planet from the Sun pull on a 3 kg equipment box?"},
          {"vi":"11,1 N","en":"11.1 N"},
          [{"vi":"30 N","en":"30 N","loi":{"vi":"30 N là lực hút trên Trái Đất — hành tinh thứ ba tính từ Mặt Trời.","en":"30 N is the pull on Earth, which is the third planet from the Sun."}},
            {"vi":"4,8 N","en":"4.8 N","loi":{"vi":"Số này tính cho Mặt Trăng, nhưng Mặt Trăng là vệ tinh chứ không phải hành tinh thứ tư.","en":"This uses the Moon, which is a satellite rather than the fourth planet."}},
            {"vi":"6,7 N","en":"6.7 N","loi":{"vi":"Cộng 3 với 3,7 là nhầm phép tính; cần nhân số kilôgam với lực hút lên 1 kg.","en":"Adding 3 and 3.7 uses the wrong operation; multiply kilograms by the pull per kilogram."}}],
          {"vi":"Thứ tự từ Mặt Trời là Thuỷ tinh, Kim tinh, Trái Đất, Hoả tinh. Trên Hoả tinh, hộp 3 kg bị hút 3 · 3,7 = 11,1 (N).","en":"The fourth planet from the Sun is Mars (Mercury, Venus, Earth, Mars). On Mars, 3 kg feels 3 · 3.7 = 11.1 (N)."},
          {"loai":"bang","cot":[{"vi":"Thiên thể","en":"Body"},{"vi":"Lực hút 1 kg","en":"Pull per 1 kg"}],"hang":[[{"vi":"Trái Đất","en":"Earth"},"10 N"],[{"vi":"Hoả tinh","en":"Mars"},"3,7 N"],[{"vi":"Mặt Trăng","en":"Moon"},"1,6 N"]],"alt":{"vi":"Bảng 2 cột Thiên thể, Lực hút 1 kg: Trái Đất 10 N; Hoả tinh 3,7 N; Mặt Trăng 1,6 N.","en":"2-column table Body, Pull per 1 kg: Earth 10 N; Mars 3.7 N; Moon 1.6 N."}}),
        q("p6-ss-system-tt6", "p6-sun-solar-system", 0,
          {"vi":"Buổi tối trời quang, con thấy một chấm sáng lướt đều qua bầu trời — đó là trạm vũ trụ có phi hành gia đang bay quanh Trái Đất. Trạm vũ trụ này thuộc loại nào?","en":"On a clear night, you see a bright dot gliding steadily across the sky—it is a crewed space station orbiting Earth. How is this space station classified?"},
          {"vi":"Vật không sống, không phải thiên thể","en":"Non-living object, not a celestial body"},
          [{"vi":"Thiên thể tự nhiên quay quanh Trái Đất","en":"Natural celestial body orbiting Earth","loi":{"vi":"Thiên thể phải là vật thể tự nhiên trong vũ trụ; trạm vũ trụ do con người chế tạo.","en":"Celestial bodies are natural objects in space; a space station is human-made."}},
            {"vi":"Vật sống vì có người ở bên trong","en":"Living thing because people live inside","loi":{"vi":"Bản thân con tàu vũ trụ không lớn lên hay sinh sản nên vẫn là vật không sống.","en":"The station itself does not grow or reproduce, so it is a non-living object."}},
            {"vi":"Ngôi sao nhỏ tự phát sáng ban đêm","en":"Small star shining on its own","loi":{"vi":"Trạm vũ trụ không tự phát sáng như sao mà chỉ phản chiếu ánh sáng Mặt Trời.","en":"A space station does not shine like a star; it reflects sunlight."}}],
          {"vi":"Trạm vũ trụ do con người chế tạo, không lớn lên hay sinh sản nên là vật không sống và không phải thiên thể tự nhiên.","en":"A space station is human-made and neither grows nor reproduces, so it is a non-living object, not a natural celestial body."}),
        q("p6-sn-find-tt5", "p6-star-north", 3,
          {"vi":"Suốt đêm, các ngôi sao khác trông như quay vòng quanh sao Bắc Cực, còn riêng sao Bắc Cực gần như đứng yên. Nguyên nhân của hiện tượng này là gì?","en":"All night long, other stars appear to circle Polaris while Polaris stays nearly still. What causes this?"},
          {"vi":"Trục tự quay Trái Đất hướng gần sao đó","en":"Earth's rotation axis points near it"},
          [{"vi":"Sao Bắc Cực nằm gần Trái Đất nhất","en":"Polaris is the closest star to Earth","loi":{"vi":"Ngôi sao gần Trái Đất nhất là Mặt Trời; vị trí đứng yên là do hướng trục quay.","en":"The closest star to Earth is the Sun; staying still comes from axis alignment."}},
            {"vi":"Các sao khác bay quanh Trái Đất mỗi đêm","en":"Other stars orbit Earth every night","loi":{"vi":"Chuyển động nhìn thấy của bầu trời đêm là do Trái Đất tự quay quanh trục.","en":"The apparent nightly motion of stars comes from Earth spinning on its axis."}},
            {"vi":"Sao Bắc Cực sáng hơn mọi sao khác","en":"Polaris is brighter than all other stars","loi":{"vi":"Độ sáng không làm ngôi sao đứng yên, và nhiều sao khác còn sáng hơn sao Bắc Cực.","en":"Brightness does not hold a star still, and many stars are brighter than Polaris."}}],
          {"vi":"Trái Đất tự quay quanh trục nên ta thấy bầu trời sao quay theo; sao Bắc Cực nằm gần đường kéo dài trục quay về phía bắc nên gần như đứng yên.","en":"Earth spins on its axis, making the sky appear to turn; Polaris lies near the northern axis line, so it barely moves."}),
        q("p6-sn-find-tt6", "p6-star-north", 1,
          {"vi":"Biết sau 6 giờ, hình cái gáo của chòm Gấu Lớn quay đều được một phần tư vòng (90°) quanh sao Bắc Cực. Nếu ngắm lúc 20 giờ rồi xem lại lúc 23 giờ cùng đêm, cái gáo đã quay bao nhiêu độ?","en":"Every 6 hours, the Big Dipper turns evenly by a quarter circle (90°) around Polaris. Between 20:00 and 23:00 on the same night, how many degrees does it turn?"},
          {"vi":"45°","en":"45°"},
          [{"vi":"90°","en":"90°","loi":{"vi":"90° là góc quay trong 6 giờ; khoảng thời gian từ 20 giờ đến 23 giờ chỉ bằng một nửa.","en":"90° takes 6 hours; from 20:00 to 23:00 is only half as long."}},
            {"vi":"30°","en":"30°","loi":{"vi":"Lấy 90° chia 3 là nhầm tỉ số; 3 giờ bằng một nửa của 6 giờ, không phải một phần ba.","en":"Dividing 90° by 3 uses the wrong ratio; 3 hours is half of 6 hours, not one-third."}},
            {"vi":"180°","en":"180°","loi":{"vi":"Quay 180° (nửa vòng) cần tới 12 giờ, dài gấp bốn lần khoảng thời gian 3 giờ.","en":"Turning 180° (half a circle) takes 12 hours, four times longer than 3 hours."}}],
          {"vi":"Từ 20 giờ đến 23 giờ là 23 − 20 = 3 (giờ), bằng nửa của 6 giờ nên cái gáo quay 90° : 2 = 45°.","en":"From 20:00 to 23:00 is 23 − 20 = 3 (hours), half of 6 hours, so the Dipper turns 90° : 2 = 45°."}),
        q("p6-sn-height-tt5", "p6-star-north", 1,
          {"vi":"Biểu đồ cột ghi độ cao góc của sao Bắc Cực tại bốn nơi ở bắc bán cầu. Khi duỗi thẳng tay đo (mỗi nắm 10°), một bạn đặt nắm tay đầu tiên cao hơn đường chân trời 1 nắm rồi đếm thêm 2,5 nắm nữa mới tới sao. Bạn đang ở nơi nào?","en":"The bar chart shows Polaris's altitude at four northern places. Measuring with a straight arm (10° per fist), a student starts 1 fist above the horizon and counts 2.5 more fists up to Polaris. Which place is it?"},
          {"vi":"Nơi C","en":"Place C"},
          [{"vi":"Nơi B","en":"Place B","loi":{"vi":"25° chỉ tính 2,5 nắm tay đếm được mà bỏ quên 1 nắm tay trống sát đường chân trời.","en":"25° counts only the 2.5 fists and forgets the 1-fist gap above the horizon."}},
            {"vi":"Nơi A","en":"Place A","loi":{"vi":"Trừ 2,5 − 1 là ngược chiều; vì không đặt từ vạch 0 (chân trời) nên phải cộng thêm phần bỏ trống.","en":"Subtracting 2.5 − 1 goes the wrong way; skipping the horizon means adding the missing 1 fist."}},
            {"vi":"Nơi D","en":"Place D","loi":{"vi":"45° ứng với 4,5 nắm tay; hãy cộng lại số nắm bỏ trống và số nắm đã đếm.","en":"45° equals 4.5 fists; add the skipped fist and the counted fists again."}}],
          {"vi":"Tổng độ cao từ đường chân trời là 1 + 2,5 = 3,5 (nắm tay), ứng với 3,5 · 10° = 35°, đúng với Nơi C.","en":"Total height from the horizon is 1 + 2.5 = 3.5 (fists), or 3.5 · 10° = 35°, matching Place C."},
          {"loai":"cot","donVi":{"vi":"độ","en":"deg"},"vach":5,"cot":[{"so":15,"nhan":{"vi":"Nơi A","en":"Place A"}},{"so":25,"nhan":{"vi":"Nơi B","en":"Place B"}},{"so":35,"nhan":{"vi":"Nơi C","en":"Place C"}},{"so":45,"nhan":{"vi":"Nơi D","en":"Place D"}}],"alt":{"vi":"Biểu đồ cột độ cao góc sao Bắc Cực (độ): Nơi A 15; Nơi B 25; Nơi C 35; Nơi D 45.","en":"Bar chart of Polaris altitude (deg): Place A 15; Place B 25; Place C 35; Place D 45."}}),
        q("p6-sn-height-tt6", "p6-star-north", 3,
          {"vi":"Ở Cà Mau (vĩ độ 9° bắc), sao Bắc Cực chỉ cao gần một nắm tay sát chân trời. Để vừa nhìn rõ sao Bắc Cực vừa đảm bảo an toàn vào buổi tối, nên chọn vị trí nào?","en":"In Ca Mau (9° N latitude), Polaris sits only about one fist above the horizon. Which evening spot is both clear for viewing and safe?"},
          {"vi":"Bãi thoáng phía bắc, đi cùng người lớn","en":"Open northern clearing with an adult"},
          [{"vi":"Sát bờ sông phía bắc cho đỡ vướng cây","en":"Right by a riverbank to avoid trees","loi":{"vi":"Đứng sát bờ nước vào ban đêm rất nguy hiểm, không đúng quy tắc an toàn khi ngắm sao.","en":"Standing close to water at night is unsafe when stargazing."}},
            {"vi":"Ven đường xe chạy có đèn đường sáng","en":"Beside a lit road with passing traffic","loi":{"vi":"Vừa nguy hiểm vì xe cộ vừa bị đèn đường làm chói, khó nhìn thấy sao mờ.","en":"Traffic is dangerous and bright streetlights make faint stars harder to see."}},
            {"vi":"Trong vườn nhiều cây cao để chắn gió","en":"Inside a tall-tree garden to block wind","loi":{"vi":"Sao chỉ cao khoảng 9° nên hàng cây cao phía bắc sẽ che khuất hoàn toàn.","en":"At 9° altitude, tall trees to the north will completely block Polaris."}}],
          {"vi":"Sao Bắc Cực ở vĩ độ 9° bắc rất thấp nên cần bãi thoáng về phía bắc để không bị cây che, đồng thời xa bờ nước, đường xe chạy và có người lớn đi cùng.","en":"At 9° N, Polaris is very low, requiring an open view north away from water and traffic, with an adult present."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { vatly6: KL.vatly6KetHop1Drills };
})(typeof window === 'undefined' ? globalThis : window);

/* Bộ luyện Vật lí 6 trong đời thực, phần 1: 16 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài p6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khtn6-ung-dung.test.js.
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

  KL.vatly6UngDung1Drills = [
    {
      id: "vatly6-ud-do-luc", title: {"vi":"Vật lí 6 · Đo lường và lực trong đời thực","en":"Physics 6 · Measuring and forces in real life"}, goal: GOAL,
      levels: [
        lv("p6-ms-tool", "Chọn dụng cụ đo", "Choosing measuring tools"),
        lv("p6-ms-read", "Đọc đúng số đo", "Reading scales correctly"),
        lv("p6-ms-apply", "Đo trong đời sống", "Measuring in daily life"),
        lv("p6-tm-convert", "Đổi đơn vị thời gian", "Converting time units"),
        lv("p6-tm-measure", "Dùng đồng hồ bấm giây", "Using a stopwatch"),
        lv("p6-sp-force", "Tác dụng của lực", "What forces do"),
        lv("p6-sp-scale", "Mũi tên lực và độ dãn lò xo", "Force arrows and spring stretch"),
        lv("p6-sp-apply", "Dùng lò xo làm cân", "Using a spring as a scale")
      ],
      questions: [
        q("p6-ms-tool-tt1", "p6-measuring", 1,
          {"vi":"Lớp cần đo chiều dài một chiếc ghế gỗ dài khoảng 1,4 m trong một lần đo và đọc chính xác đến từng milimét. Nên chọn chiếc thước nào trong bảng?","en":"The class needs to measure a wooden bench about 1.4 m long in one go to the nearest millimetre. Which ruler in the table should they choose?"},
          {"vi":"Thước C vì GHĐ lớn hơn 1,4 m và ĐCNN 1 mm","en":"Ruler C since its max exceeds 1.4 m and step is 1 mm"},
          [{"vi":"Thước A vì ĐCNN 1 mm nên đọc được rất nhỏ","en":"Ruler A since its 1 mm step gives fine readings","loi":{"vi":"ĐCNN của thước này phù hợp nhưng GHĐ nhỏ hơn chiều dài ghế nên không thể đo trong một lần.","en":"Its smallest division fits, but its range is shorter than the bench so it cannot measure in one go."}},
            {"vi":"Thước B vì GHĐ tính bằng mét nên tiện cầm tay","en":"Ruler B since its range is in metres and handy","loi":{"vi":"Thước này vừa ngắn hơn chiếc ghế vừa chỉ chia vạch đến từng xentimét, chưa đạt độ chính xác yêu cầu.","en":"This ruler is both shorter than the bench and only marked in centimetres, lacking the required precision."}},
            {"vi":"Cả thước A và thước B đều đo gọn trong một lần","en":"Both Ruler A and Ruler B measure cleanly in one go","loi":{"vi":"Muốn đo một lần thì GHĐ của thước phải lớn hơn chiều dài ước lượng của chiếc ghế.","en":"To measure in one go, the ruler's maximum range must exceed the bench's estimated length."}}],
          {"vi":"Ghế dài khoảng 1,4 m và cần đọc đến milimét nên chọn thước có GHĐ lớn hơn 1,4 m và ĐCNN là 1 mm, tức là Thước C.","en":"The bench is about 1.4 m long and needs millimetre precision, so choose a ruler with max range over 1.4 m and 1 mm division: Ruler C."},
          {"loai":"bang","cot":[{"vi":"Thước","en":"Ruler"},{"vi":"GHĐ","en":"Max"},{"vi":"ĐCNN","en":"Step"}],"hang":[[{"vi":"Thước A","en":"Ruler A"},"30 cm","1 mm"],[{"vi":"Thước B","en":"Ruler B"},"1 m","1 cm"],[{"vi":"Thước C","en":"Ruler C"},"2 m","1 mm"]],"alt":{"vi":"Bảng so sánh GHĐ và ĐCNN của ba chiếc thước: Thước A 30 cm và 1 mm, Thước B 1 m và 1 cm, Thước C 2 m và 1 mm.","en":"Table comparing max range and smallest division of three rulers: Ruler A 30 cm and 1 mm, Ruler B 1 m and 1 cm, Ruler C 2 m and 1 mm."}}),
        q("p6-ms-tool-tt2", "p6-measuring", 3,
          {"vi":"Lan muốn cân một túi bột mì nặng khoảng 800 g trong một lần cân. Trong bếp có hai chiếc cân đều ghi ĐCNN là 10 g. Lan đã chọn được chiếc cân phù hợp chưa?","en":"Lan wants to weigh a flour bag of about 800 g in one weighing. The kitchen has two scales, both with a 10 g division. Can Lan pick the right scale yet?"},
          {"vi":"Chưa chọn được vì thiếu GHĐ của từng chiếc cân","en":"Not yet because each scale's maximum range is missing"},
          [{"vi":"Chọn chiếc nào cũng được vì cả hai đều có ĐCNN 10 g","en":"Either scale works since both have a 10 g division","loi":{"vi":"ĐCNN chỉ cho biết cân đọc kĩ tới đâu. Con nghĩ xem đặt vật quá nặng lên một chiếc cân nhỏ thì sao.","en":"The division only tells how finely a scale reads. What happens if you put something too heavy on a small scale?"}},
            {"vi":"Không chọn được cái nào vì ĐCNN 10 g quá lớn","en":"Neither works since a 10 g division is too large","loi":{"vi":"800 g là 80 lần của 10 g, nên cân vẫn đọc khá kĩ. Con nghĩ xem còn cần biết gì về từng chiếc cân.","en":"800 g is 80 times 10 g, so the reading is fine enough. What else do we need to know about each scale?"}},
            {"vi":"Chỉ cần biết kích thước túi bột là chọn ngay được cân","en":"Knowing the bag's size alone is enough to choose","loi":{"vi":"Túi to hay nhỏ không cho biết cân có chịu được không. Con nhớ lại hai số cần xem trên một dụng cụ đo.","en":"The bag’s size does not tell whether the scale can take it. Recall the two numbers to check on a measuring tool."}}],
          {"vi":"Để chọn cân đo một lần, ta phải biết GHĐ của cân có lớn hơn 800 g hay không. Đề chưa cho GHĐ nên chưa thể chọn.","en":"To pick a scale for one weighing, we must know whether its max range exceeds 800 g. That information is missing."}),
        q("p6-ms-read-tt1", "p6-measuring", 0,
          {"vi":"Quan sát chiếc kẹp sách đặt dọc theo thước chia vạch xentimét trong hình. Chiếc kẹp sách dài bao nhiêu xentimét?","en":"Look at the bookmark placed along the centimetre ruler in the picture. How many centimetres long is the bookmark?"},
          {"vi":"8 cm","en":"8 cm"},
          [{"vi":"11 cm","en":"11 cm","loi":{"vi":"Đầu bên trái của kẹp sách không đặt ở vạch 0 nên số ghi ở đầu bên phải chưa phải chiều dài thực của vật.","en":"The bookmark's left end is not at the 0 mark, so the number at the right end is not its true length."}},
            {"vi":"9 cm","en":"9 cm","loi":{"vi":"Độ dài được tính theo số khoảng 1 cm giữa hai đầu vật, không đếm cả hai vạch đầu và cuối thành khoảng.","en":"Length is the number of 1 cm intervals between both ends, not the count of tick marks including both endpoints."}},
            {"vi":"14 cm","en":"14 cm","loi":{"vi":"Chiếc kẹp sách nằm gọn trên thước 12 cm nên chiều dài thực không thể vượt quá độ dài cả cây thước.","en":"The bookmark fits inside the 12 cm ruler, so its real length cannot exceed the ruler itself."}}],
          {"vi":"Kẹp sách đặt từ vạch 3 cm đến vạch 11 cm nên chiều dài là 11 − 3 = 8 cm.","en":"The bookmark spans from 3 cm to 11 cm, so its length is 11 − 3 = 8 cm."},
          {"loai":"thuoc","dai":12,"tu":3,"den":11,"nhan":{"vi":"Kẹp sách","en":"Bookmark"},"alt":{"vi":"Thước dài 12 cm có chiếc kẹp sách đặt từ vạch 3 cm đến vạch 11 cm.","en":"A 12 cm ruler with a bookmark placed from the 3 cm mark to the 11 cm mark."}}),
        q("p6-ms-read-tt2", "p6-measuring", 2,
          {"vi":"Minh đo chiều rộng bìa vở theo dãy việc bên dưới nhưng kết quả bị lệch vài milimét. Minh đã làm sai ở đâu?","en":"Minh measured a notebook cover's width using the steps below, but the reading was off by a few millimetres. Where did Minh go wrong?"},
          {"vi":"Đặt mắt nhìn xiên thay vì vuông góc với cạnh thước","en":"Looking sideways instead of perpendicular to the ruler"},
          [{"vi":"Đặt đầu bìa vở trùng ngay vạch 0 của thước","en":"Placing the cover's start right at the 0 mark","loi":{"vi":"Đặt một đầu vật trùng vạch 0 giúp đọc trực tiếp số đo ở đầu kia, đây là thao tác đúng.","en":"Aligning one end with the 0 mark lets you read the length directly; that step is correct."}},
            {"vi":"Đặt thước dọc theo mép thẳng của bìa vở","en":"Aligning the ruler straight along the cover's edge","loi":{"vi":"Thước cần đặt dọc sát theo chiều dài cần đo thì mới không bị lệch góc.","en":"The ruler must lie straight along the edge being measured to avoid tilt error."}},
            {"vi":"Đọc số đo theo vạch chia gần đầu vở nhất","en":"Reading the tick mark closest to the other end","loi":{"vi":"Khi đo bằng thước có vạch chia, đọc theo vạch gần đầu vật nhất là quy tắc chuẩn.","en":"Reading the tick mark nearest the object's end is the standard rule when using a ruler."}}],
          {"vi":"Khi đọc kết quả đo chiều dài, mắt phải nhìn theo hướng vuông góc với cạnh thước tại đầu kia của vật; nhìn xiên sẽ làm lệch số đo.","en":"Your eye must look perpendicular to the ruler at the object's end; looking sideways causes parallax error."},
          {"loai":"day","o":[{"vi":"Đặt thước dọc mép vở","en":"Align ruler along edge"},{"vi":"Đầu vở trùng vạch 0","en":"Start edge at 0 mark"},{"vi":"Nhìn xiên từ một bên","en":"Look at ruler sideways"},{"vi":"Đọc vạch chia gần nhất","en":"Read nearest tick mark"}],"alt":{"vi":"Dãy bốn bước đo chiều rộng vở: đặt thước dọc mép, đầu vở trùng vạch 0, nhìn xiên từ một bên, đọc vạch chia gần nhất.","en":"Four measuring steps: align ruler along edge, start at 0 mark, look sideways, read nearest tick mark."}}),
        q("p6-ms-apply-tt1", "p6-measuring", 2,
          {"vi":"Hai nhiệt kế chất lỏng trong hình đo nhiệt độ nước bể cá và không khí ngoài hiên mát cùng lúc. Không khí ngoài hiên nóng hơn nước bể cá bao nhiêu độ C?","en":"The two liquid thermometers show aquarium water and shaded porch air temperatures at the same time. How many °C warmer is the porch air than the water?"},
          {"vi":"6 °C","en":"6 °C"},
          [{"vi":"32 °C","en":"32 °C","loi":{"vi":"Đó là nhiệt độ của không khí ngoài hiên, chưa phải mức chênh lệch giữa hai nơi.","en":"That is the porch air temperature itself, not the difference between the two readings."}},
            {"vi":"26 °C","en":"26 °C","loi":{"vi":"Đó là nhiệt độ của nước bể cá, chưa so sánh với nhiệt độ ngoài hiên.","en":"That is the tank water temperature, not how much warmer the porch air is."}},
            {"vi":"58 °C","en":"58 °C","loi":{"vi":"Mức chênh lệch nhiệt độ giữa hai nơi phải nhỏ hơn nhiệt độ cao nhất đo được.","en":"The temperature difference between two places must be smaller than the higher reading."}}],
          {"vi":"Nhiệt kế chỉ nước bể cá 26 °C và hiên mát 32 °C nên ngoài hiên nóng hơn 32 − 26 = 6 °C.","en":"The thermometers read 26 °C for tank water and 32 °C for the porch, so the porch is 32 − 26 = 6 °C warmer."},
          {"loai":"nhiet-ke","cot":[{"do":26,"nhan":{"vi":"Nước bể cá","en":"Tank water"}},{"do":32,"nhan":{"vi":"Hiên mát","en":"Shaded porch"}}],"alt":{"vi":"Hai nhiệt kế chỉ 26 độ C ở nước bể cá và 32 độ C ở hiên mát.","en":"Two thermometers showing 26 °C for tank water and 32 °C for the shaded porch."}}),
        q("p6-ms-apply-tt2", "p6-measuring", 0,
          {"vi":"Một hũ thuỷ tinh cao 18 cm, khi rỗng cân nặng 240 g. Đổ hạt sen khô vào hũ rồi cân lại được 690 g. Khối lượng hạt sen khô trong hũ là bao nhiêu?","en":"An 18 cm tall glass jar has a mass of 240 g when empty. With dried lotus seeds inside, it weighs 690 g. What is the mass of the seeds?"},
          {"vi":"450 g","en":"450 g"},
          [{"vi":"690 g","en":"690 g","loi":{"vi":"Số đo này bao gồm cả khối lượng vỏ hũ thuỷ tinh lẫn phần hạt sen bên trong.","en":"This reading includes both the glass jar and the dried seeds inside."}},
            {"vi":"930 g","en":"930 g","loi":{"vi":"Khối lượng riêng phần hạt sen phải nhỏ hơn tổng khối lượng cả hũ và hạt.","en":"The mass of the seeds alone must be smaller than the combined mass of jar and seeds."}},
            {"vi":"432 g","en":"432 g","loi":{"vi":"Chiều cao chiếc hũ là thông tin độ dài, không dùng để tính khối lượng hạt sen.","en":"The jar's height is a length measurement and does not affect the seeds' mass."}}],
          {"vi":"Chiều cao 18 cm là dữ kiện thừa. Khối lượng hạt sen khô bằng tổng khối lượng trừ khối lượng hũ rỗng: 690 − 240 = 450 g.","en":"The 18 cm height is extra data. The seeds' mass equals total mass minus the empty jar: 690 − 240 = 450 g."}),
        q("p6-tm-convert-tt1", "p6-time", 3,
          {"vi":"Mẹ nướng một ổ bánh bông lan mất 1,4 giờ. Mai đổi ra phút rồi viết 1,4 giờ = 1 giờ 40 phút. Mai đã hiểu sai ở đâu?","en":"Mum bakes a sponge cake in 1.4 hours. Mai converts this and writes 1.4 hours = 1 hour 40 minutes. Where did Mai go wrong?"},
          {"vi":"Coi 1 giờ bằng 100 phút thay vì 60 phút","en":"Treating 1 hour as 100 minutes instead of 60 minutes"},
          [{"vi":"Giữ nguyên phần nguyên 1 giờ mà không đổi ra phút","en":"Keeping the whole 1 hour without changing it to minutes","loi":{"vi":"Giữ nguyên phần 1 giờ rồi chỉ đổi phần lẻ 0,4 giờ ra phút là cách làm hoàn toàn hợp lí.","en":"Keeping the whole 1 hour and converting only the 0.4 hour part is completely valid."}},
            {"vi":"Dùng dấu phẩy thập phân khi ghi thời gian bằng giờ","en":"Using a decimal number when writing time in hours","loi":{"vi":"Giờ vẫn viết được dưới dạng số thập phân. Con thử đổi nửa giờ, tức 0,5 giờ, ra phút xem sao.","en":"Hours can be written as decimals. Try changing half an hour, 0.5 hour, into minutes."}},
            {"vi":"Quên đổi luôn 1 giờ thành 3 600 giây trước khi tính","en":"Forgetting to convert 1 hour into 3 600 seconds first","loi":{"vi":"Đề chỉ cần đổi sang giờ và phút nên không nhất thiết phải đổi qua đơn vị giây.","en":"The conversion only needs hours and minutes, so converting to seconds is unnecessary."}}],
          {"vi":"Mỗi giờ có 60 phút nên 0,4 giờ = 0,4 · 60 = 24 phút, tức 1,4 giờ = 1 giờ 24 phút. Mai đã nhầm 1 giờ thành 100 phút.","en":"Each hour has 60 minutes, so 0.4 h = 0.4 · 60 = 24 min, giving 1 h 24 min. Mai treated 1 hour as 100 minutes."}),
        q("p6-tm-convert-tt2", "p6-time", 1,
          {"vi":"Ba bạn cùng gấp một mẫu hạc giấy giống nhau, tuổi và thời gian hoàn thành ghi trong bảng. Bạn nào gấp xong nhanh nhất?","en":"Three friends each fold the same paper crane model, with their age and finish time shown in the table. Who finished fastest?"},
          {"vi":"Chi vì mất ít giây nhất","en":"Chi because she took the fewest seconds"},
          [{"vi":"An vì số 2 nhỏ hơn 110 và 135","en":"An because 2 is smaller than 110 and 135","loi":{"vi":"Không thể so sánh trực tiếp số đo phút với số đo giây khi chưa đổi về cùng một đơn vị thời gian.","en":"You cannot compare a number in minutes directly with numbers in seconds before using the same unit."}},
            {"vi":"Bình vì số thời gian lớn nhất và lớn tuổi hơn","en":"Binh because his time is largest and he is older","loi":{"vi":"Gấp nhanh nhất nghĩa là tốn ít thời gian nhất, còn tuổi của các bạn không ảnh hưởng kết quả so sánh.","en":"Finishing fastest means taking the least time, and age does not determine who finished first."}},
            {"vi":"An và Chi bằng nhau vì cùng 11 tuổi","en":"An and Chi tied because both are 11 years old","loi":{"vi":"Cột tuổi là dữ kiện thừa; muốn biết ai nhanh hơn phải đổi thời gian của các bạn về cùng đơn vị.","en":"Age is extra information; to see who was faster, compare their times in the same unit."}}],
          {"vi":"Tuổi là dữ kiện thừa. Đổi 2 phút = 2 · 60 = 120 giây. Vì 110 giây ít hơn 120 giây và 135 giây nên Chi gấp nhanh nhất.","en":"Age is extra data. Converting 2 min = 2 · 60 = 120 s. Since 110 s is less than 120 s and 135 s, Chi finished fastest."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Tuổi","en":"Age"},{"vi":"Thời gian","en":"Time"}],"hang":[["An","11",{"vi":"2 phút","en":"2 min"}],["Bình","12",{"vi":"135 giây","en":"135 s"}],["Chi","11",{"vi":"110 giây","en":"110 s"}]],"alt":{"vi":"Bảng ghi tuổi và thời gian gấp hạc của ba bạn: An 11 tuổi 2 phút, Bình 12 tuổi 135 giây, Chi 11 tuổi 110 giây.","en":"Table of ages and crane-folding times: An age 11 took 2 min, Binh age 12 took 135 s, Chi age 11 took 110 s."}}),
        q("p6-tm-measure-tt1", "p6-time", 1,
          {"vi":"Hai đồng hồ chỉ lúc bắt đầu và kết thúc buổi tưới vườn chiều nay của tổ trực nhật. Tổ đã tưới trong bao nhiêu phút?","en":"The two clocks show when the duty team started and finished watering the garden this afternoon. How many minutes did they water?"},
          {"vi":"35 phút","en":"35 minutes"},
          [{"vi":"50 phút","en":"50 minutes","loi":{"vi":"Đó là số phút ghi trên đồng hồ lúc kết thúc, chưa tính từ thời điểm bắt đầu tưới.","en":"That is the minute reading at the finish time, not the elapsed duration from the start."}},
            {"vi":"45 phút","en":"45 minutes","loi":{"vi":"Con đặt ngón tay ở kim phút lúc bắt đầu rồi đếm từng 5 phút tới kim phút lúc kết thúc.","en":"Put a finger on the minute hand at the start and count by fives to the minute hand at the finish."}},
            {"vi":"65 phút","en":"65 minutes","loi":{"vi":"Số này cộng hai số phút lại. Cả hai lúc đều nằm giữa 4 giờ và 5 giờ, con xem có thể dài hơn một giờ không.","en":"This adds the two minute readings. Both times are between 4 and 5 o’clock. Could it be longer than an hour?"}}],
          {"vi":"Tổ bắt đầu lúc 4 giờ 15 phút và kết thúc lúc 4 giờ 50 phút, nên tưới trong 50 − 15 = 35 phút.","en":"They started at 4:15 and finished at 4:50, so they watered for 50 − 15 = 35 minutes."},
          {"loai":"dong-ho","mat":[{"gio":4,"phut":15,"nhan":{"vi":"Bắt đầu","en":"Start"}},{"gio":4,"phut":50,"nhan":{"vi":"Kết thúc","en":"Finish"}}],"alt":{"vi":"Hai đồng hồ kim. Bắt đầu: 4 giờ 15 phút. Kết thúc: 4 giờ 50 phút.","en":"Two clocks. Start: 4:15. Finish: 4:50."}}),
        q("p6-tm-measure-tt2", "p6-time", 3,
          {"vi":"Nam dùng đồng hồ bấm giây đo thời gian thuyền giấy trôi qua bể nước theo dãy việc sau nhưng kết quả lớn hơn thực tế. Nam đã làm sai ở đâu?","en":"Nam used a stopwatch to time a paper boat crossing a basin using these steps, but his reading was too high. Where did Nam go wrong?"},
          {"vi":"Không hiệu chỉnh đồng hồ về vạch 0 trước khi đo","en":"Not resetting the stopwatch to zero before measuring"},
          [{"vi":"Chọn đồng hồ bấm giây cho lần đo ngắn vài giây","en":"Choosing a stopwatch for a short few-second run","loi":{"vi":"Đồng hồ bấm giây chính là dụng cụ phù hợp nhất để đo các khoảng thời gian ngắn.","en":"A stopwatch is the right instrument for measuring short time intervals accurately."}},
            {"vi":"Bấm nút bắt đầu đúng lúc thuyền rời vạch xuất phát","en":"Pressing start right as the boat leaves the start","loi":{"vi":"Bấm bắt đầu khớp thời điểm vật chuyển động là thao tác đúng để tránh trễ thời gian.","en":"Pressing start right when motion begins is correct to avoid reaction delay."}},
            {"vi":"Bấm dừng đúng lúc mũi thuyền chạm vào bờ bên kia","en":"Pressing stop right as the boat touches the edge","loi":{"vi":"Dừng đồng hồ đúng lúc kết thúc hành trình giúp ghi nhận trọn vẹn thời gian di chuyển.","en":"Stopping right at the finish marks the exact end of the boat's motion."}}],
          {"vi":"Trước khi đo bằng đồng hồ bấm giây, cần hiệu chỉnh về vạch 0. Nếu bỏ qua, số đo mới bị cộng dồn thêm số cũ.","en":"Always reset a stopwatch to zero before measuring; skipping this adds the previous reading to the new time."},
          {"loai":"day","o":[{"vi":"Chọn đồng hồ bấm giây","en":"Pick a stopwatch"},{"vi":"Kim đang chỉ 4 giây","en":"Hand is at 4 seconds"},{"vi":"Bấm khi thuyền xuất phát","en":"Start as boat leaves"},{"vi":"Dừng khi thuyền chạm bờ","en":"Stop at far edge"}],"alt":{"vi":"Bốn ô nối nhau: chọn đồng hồ bấm giây; kim đang chỉ 4 giây; bấm khi thuyền xuất phát; dừng khi thuyền chạm bờ.","en":"Four linked boxes: pick a stopwatch; hand is at 4 seconds; start as boat leaves; stop at far edge."}}),
        q("p6-sp-force-tt1", "p6-spring", 0,
          {"vi":"Lan xếp loại lực trong bốn việc như bảng. Dòng nào xếp sai?","en":"Lan sorts the forces in four events as shown. Which row is wrong?"},
          {"vi":"Quả ổi rụng","en":"Guava falling"},
          [{"vi":"Đá quả bóng","en":"Kicking a ball","loi":{"vi":"Chân có chạm vào quả bóng lúc đá. Con xét tiếp từng dòng xem hai vật có chạm nhau không.","en":"The foot does touch the ball. Go on and check in each row whether the two objects touch."}},
            {"vi":"Kéo cánh cửa","en":"Pulling a door","loi":{"vi":"Tay nắm vào cánh cửa để kéo. Con xét tiếp từng dòng xem hai vật có chạm nhau không.","en":"The hand holds the door to pull it. Go on and check in each row whether the two objects touch."}},
            {"vi":"Nam châm hút","en":"Magnet pulling","loi":{"vi":"Nam châm kéo được đinh sắt khi còn ở cách xa. Con tìm dòng khác có hai vật không chạm nhau.","en":"A magnet can pull a nail from a distance. Look for another row where the two objects do not touch."}}],
          {"vi":"Trái Đất hút quả ổi rơi xuống mà không cần chạm vào nó, nên đó là lực không tiếp xúc.","en":"The Earth pulls the guava down without touching it, so it is a non-contact force."},
          {"loai":"bang","cot":[{"vi":"Việc","en":"Event"},{"vi":"Loại lực","en":"Force type"}],"hang":[[{"vi":"Đá quả bóng","en":"Kicking a ball"},{"vi":"Tiếp xúc","en":"Contact"}],[{"vi":"Quả ổi rụng","en":"Guava falling"},{"vi":"Tiếp xúc","en":"Contact"}],[{"vi":"Kéo cánh cửa","en":"Pulling a door"},{"vi":"Tiếp xúc","en":"Contact"}],[{"vi":"Nam châm hút","en":"Magnet pulling"},{"vi":"Không tiếp xúc","en":"Non-contact"}]],"alt":{"vi":"Bảng hai cột, việc và loại lực: đá quả bóng, tiếp xúc; quả ổi rụng, tiếp xúc; kéo cánh cửa, tiếp xúc; nam châm hút, không tiếp xúc.","en":"Two-column table, event and force type: kicking a ball, contact; guava falling, contact; pulling a door, contact; magnet pulling, non-contact."}}),
        q("p6-sp-force-tt2", "p6-spring", 2,
          {"vi":"Trong sân trường, quả cầu lông đang bay tới thì Hoa vung vợt đánh trả mạnh khiến quả cầu bay ngược lại và nhanh hơn. Lực của vợt đã gây ra tác dụng nào?","en":"A shuttlecock flies toward Hoa, and she hits it back hard so it reverses direction and speeds up. What effects did the racket's force cause?"},
          {"vi":"Làm đổi cả hướng chuyển động lẫn tốc độ quả cầu","en":"Changed both the shuttlecock's direction and its speed"},
          [{"vi":"Chỉ làm đổi hướng bay mà tốc độ vẫn giữ nguyên","en":"Only changed direction while keeping speed the same","loi":{"vi":"Đề bài nêu rõ quả cầu sau khi chạm vợt bay nhanh hơn trước, nên tốc độ cũng đã thay đổi.","en":"The problem states the shuttlecock flies faster after the hit, so its speed also changed."}},
            {"vi":"Chỉ làm biến dạng mặt vợt mà không đổi chuyển động","en":"Only deformed the racket without changing motion","loi":{"vi":"Quả cầu đã bay ngược lại và nhanh hơn, chứng tỏ chuyển động của quả cầu thay đổi rõ rệt.","en":"The shuttlecock reversed and sped up, showing a clear change in its motion."}},
            {"vi":"Làm quả cầu dừng hẳn tại chỗ rồi rơi thẳng xuống","en":"Stopped the shuttlecock completely so it dropped straight","loi":{"vi":"Quả cầu không dừng lại mà bật ngược chiều bay với tốc độ lớn hơn.","en":"The shuttlecock did not stop; it flew back in the opposite direction faster."}}],
          {"vi":"Lực vợt vừa làm quả cầu bay ngược chiều (đổi hướng) vừa làm bay nhanh hơn (đổi tốc độ).","en":"The racket's force both reversed the shuttlecock's direction and increased its speed."}),
        q("p6-sp-scale-tt1", "p6-spring", 2,
          {"vi":"Bảng ghi chiều dài một lò xo khi treo các quả cân trong giới hạn đàn hồi. Nếu treo quả cân 250 g vào lò xo đó thì chiều dài lò xo là bao nhiêu?","en":"The table shows a spring's length when hanging masses within its elastic limit. What is the spring's length when hanging a 250 g mass?"},
          {"vi":"13 cm","en":"13 cm"},
          [{"vi":"5 cm","en":"5 cm","loi":{"vi":"Đó mới là độ dãn thêm của lò xo, chưa tính cả chiều dài tự nhiên ban đầu khi chưa treo vật.","en":"That is only the extra stretch, without including the spring's natural unstretched length."}},
            {"vi":"12,5 cm","en":"12.5 cm","loi":{"vi":"Trong giới hạn đàn hồi, độ dãn tỉ lệ thuận với khối lượng nên mức tăng cho 50 g phải bằng nửa mức tăng cho 100 g.","en":"Within the elastic limit, stretch is proportional to mass, so 50 g gives half the stretch of 100 g."}},
            {"vi":"15 cm","en":"15 cm","loi":{"vi":"Quả cân 250 g nhẹ hơn 300 g nên lò xo không thể dài hơn mức đo ở 300 g.","en":"A 250 g mass is lighter than 300 g, so the spring cannot be longer than at 300 g."}}],
          {"vi":"Chiều dài tự nhiên là 8 cm; cứ treo thêm 100 g lò xo dãn 2 cm, nên 250 g dãn 5 cm. Chiều dài lò xo là 8 + 5 = 13 cm.","en":"Natural length is 8 cm; each 100 g stretches it by 2 cm, so 250 g stretches it by 5 cm. Total length is 8 + 5 = 13 cm."},
          {"loai":"bang","cot":[{"vi":"Quả cân","en":"Mass"},{"vi":"Chiều dài","en":"Length"}],"hang":[["0 g","8 cm"],["100 g","10 cm"],["200 g","12 cm"],["300 g","14 cm"]],"alt":{"vi":"Bảng ghi chiều dài lò xo theo khối lượng treo: 0 g là 8 cm, 100 g là 10 cm, 200 g là 12 cm, 300 g là 14 cm.","en":"Table of spring length by mass: 0 g is 8 cm, 100 g is 10 cm, 200 g is 12 cm, 300 g is 14 cm."}}),
        q("p6-sp-scale-tt2", "p6-spring", 0,
          {"vi":"Một lò xo cứ treo thêm 100 g thì dãn thêm 2 cm trong giới hạn đàn hồi. Khi treo một quả xoài, lò xo dài 19 cm. Có tìm được khối lượng quả xoài không?","en":"A spring stretches 2 cm per 100 g within its elastic limit. Hanging a mango makes the spring 19 cm long. Can we find the mango's mass?"},
          {"vi":"Chưa tìm được vì thiếu chiều dài tự nhiên lò xo","en":"Not yet because the spring's natural length is missing"},
          [{"vi":"Tìm được ngay là 950 g vì lấy 19 chia 2 rồi nhân 100","en":"Yes, 950 g by using the full 19 cm as the stretch","loi":{"vi":"Độ dãn của lò xo chỉ là phần dài thêm so với lúc chưa treo vật, không phải toàn bộ chiều dài 19 cm.","en":"Spring stretch is only the extra length beyond its unstretched state, not the full 19 cm."}},
            {"vi":"Tìm được ngay vì chỉ cần biết tỉ lệ dãn theo khối lượng","en":"Yes, because knowing the stretch per 100 g is enough","loi":{"vi":"Biết tỉ lệ dãn vẫn chưa đủ để xác định độ dãn thực tế nếu không biết lò xo dài bao nhiêu khi chưa treo vật.","en":"Knowing the stretch rate is not enough to find the actual stretch without the unstretched length."}},
            {"vi":"Không tìm được vì thiếu kích thước vỏ quả xoài","en":"No, because the mango's outer size is missing","loi":{"vi":"Độ dãn lò xo phụ thuộc khối lượng vật treo chứ không phụ thuộc kích thước bên ngoài của quả xoài.","en":"Spring stretch depends on the hung object's mass, not on the mango's outer size."}}],
          {"vi":"Muốn tính độ dãn lò xo cần lấy chiều dài 19 cm trừ chiều dài tự nhiên ban đầu. Vì đề chưa cho chiều dài tự nhiên nên chưa tìm được.","en":"To find stretch, you need the difference between 19 cm and the natural length. Without the natural length, the mass cannot be found."}),
        q("p6-sp-apply-tt1", "p6-spring", 3,
          {"vi":"Để đo lực kéo khoảng 3,5 N của một hộp bút bằng lực kế lò xo trong lớp, con nên chọn lực kế nào dưới đây để đo chính xác nhất?","en":"To measure a pencil case's pull of about 3.5 N with a spring scale in class, which scale below gives the most accurate reading?"},
          {"vi":"Lực kế có GHĐ 5 N và ĐCNN 0,1 N","en":"Scale with 5 N max range and 0.1 N division"},
          [{"vi":"Lực kế có GHĐ 2 N và ĐCNN 0,1 N","en":"Scale with 2 N max range and 0.1 N division","loi":{"vi":"Vật cần đo lớn hơn GHĐ của lực kế này nên sẽ làm quá tải và dễ hỏng lò xo bên trong.","en":"The force exceeds this scale's maximum range, overloading and potentially damaging its spring."}},
            {"vi":"Lực kế có GHĐ 20 N và ĐCNN 1 N","en":"Scale with 20 N max range and 1 N division","loi":{"vi":"Lực kế này đo được vật nhưng vạch chia 1 N quá thưa, không đọc chính xác phần lẻ 0,5 N.","en":"This scale holds the object, but its 1 N divisions are too coarse to read 0.5 N accurately."}},
            {"vi":"Lực kế có GHĐ 3 N và ĐCNN 0,05 N","en":"Scale with 3 N max range and 0.05 N division","loi":{"vi":"Dù vạch chia rất nhỏ, lực cần đo vẫn vượt quá GHĐ nên không được dùng lực kế này.","en":"Even with fine divisions, the force exceeds the scale's range so it must not be used."}}],
          {"vi":"Cần chọn lực kế có GHĐ lớn hơn 3,5 N và ĐCNN nhỏ để đọc rõ phần thập phân, nên chọn loại GHĐ 5 N, ĐCNN 0,1 N.","en":"Choose a scale with max range above 3.5 N and fine divisions for decimals: 5 N max range, 0.1 N division."}),
        q("p6-sp-apply-tt2", "p6-spring", 1,
          {"vi":"Khoa dùng lực kế lò xo có GHĐ 5 N để đo một chồng sách theo các bước bên dưới, khiến lò xo bị dãn hỏng. Khoa đã làm sai ở đâu?","en":"Khoa used a 5 N spring scale to weigh a stack of books with these steps, damaging the spring. Where did Khoa go wrong?"},
          {"vi":"Treo vật có lực lớn hơn GHĐ của lực kế","en":"Hanging a load exceeding the scale's maximum range"},
          [{"vi":"Chỉnh kim chỉ thị về đúng vạch 0 trước khi đo","en":"Adjusting the pointer to the 0 mark before measuring","loi":{"vi":"Chỉnh kim về vạch 0 trước khi treo vật là bước bắt buộc để tránh sai số điểm 0.","en":"Zeroing the pointer before hanging the load is required to avoid zero error."}},
            {"vi":"Treo chồng sách thẳng đứng vào móc của lực kế","en":"Hanging the stack vertically from the scale's hook","loi":{"vi":"Giữ lực kế thẳng đứng theo phương của trọng lực là tư thế đo đúng.","en":"Holding the scale vertically along gravity's direction is the proper measuring posture."}},
            {"vi":"Đặt mắt nhìn ngang vạch chia khi đọc kết quả","en":"Keeping eyes level with the mark while reading","loi":{"vi":"Đặt mắt vuông góc ngang tầm vạch chia giúp đọc đúng số đo mà không làm hỏng lò xo.","en":"Reading at eye level ensures accuracy and does not harm the spring."}}],
          {"vi":"Chồng sách ước lượng 7 N vượt quá GHĐ 5 N của lực kế, làm lò xo vượt giới hạn đàn hồi và bị dãn hỏng.","en":"The estimated 7 N load exceeds the scale's 5 N limit, stretching the spring past its elastic limit."},
          {"loai":"day","o":[{"vi":"Ước lượng vật nặng 7 N","en":"Estimate load at 7 N"},{"vi":"Chỉnh kim về vạch 0","en":"Adjust pointer to 0"},{"vi":"Treo thẳng đứng vào móc","en":"Hang vertically on hook"},{"vi":"Đọc số đo ngang tầm mắt","en":"Read scale at eye level"}],"alt":{"vi":"Dãy bốn bước dùng lực kế 5 N: ước lượng vật 7 N, chỉnh kim về 0, treo thẳng đứng vào móc, đọc số đo ngang tầm mắt.","en":"Four steps using a 5 N scale: estimate load at 7 N, zero pointer, hang vertically, read at eye level."}})
      ]
    },
    {
      id: "vatly6-ud-nang-luong", title: {"vi":"Vật lí 6 · Trọng lượng, ma sát, năng lượng trong đời thực","en":"Physics 6 · Weight, friction and energy in real life"}, goal: GOAL,
      levels: [
        lv("p6-wg-concepts", "Khối lượng, trọng lượng, lực hấp dẫn", "Mass, weight and gravity"),
        lv("p6-wg-compute", "Tính trọng lượng", "Working out weight"),
        lv("p6-fd-friction", "Lực ma sát", "Friction"),
        lv("p6-fd-drag", "Lực cản của nước và không khí", "Water and air resistance"),
        lv("p6-ef-transfer", "Sự truyền năng lượng", "Energy transfer"),
        lv("p6-ef-forms", "Các dạng năng lượng", "Forms of energy"),
        lv("p6-es-convert", "Chuyển hoá và hao phí", "Conversion and waste"),
        lv("p6-es-renew", "Nguồn tái tạo và tiết kiệm", "Renewable sources and saving")
      ],
      questions: [
        q("p6-wg-concepts-tt1", "p6-weight-gravity", 1,
          {"vi":"Đọc nhãn bao gạo 3 kg, Huy nói: \"Bao gạo này có trọng lượng 3 kg và mang lên Mặt Trăng thì khối lượng sẽ giảm đi\". Huy hiểu sai ở đâu?","en":"Reading a 3 kg rice bag label, Huy says: 'This bag has a weight of 3 kg, and on the Moon its mass will decrease.' Where is Huy wrong?"},
          {"vi":"Nhầm khối lượng với trọng lượng và tưởng khối lượng thay đổi","en":"Confusing mass with weight and thinking mass changes there"},
          [{"vi":"Đọc số 3 kg in trên bao bì làm đơn vị đo","en":"Reading 3 kg printed on the bag as a unit","loi":{"vi":"Trên nhãn đúng là ghi 3 kg. Con nhớ lại kilôgam là đơn vị của đại lượng nào.","en":"The label does say 3 kg. Recall which quantity is measured in kilograms."}},
            {"vi":"Cho rằng lực hút trên Mặt Trăng nhỏ hơn Trái Đất","en":"Assuming gravity on the Moon is weaker than on Earth","loi":{"vi":"Mặt Trăng hút yếu hơn Trái Đất là đúng. Con nghĩ xem số hạt gạo trong bao có bớt đi không.","en":"The Moon does pull more weakly. Does the bag lose any grains of rice?"}},
            {"vi":"Không đổi 3 kg thành 3 000 g trước khi so sánh","en":"Not converting 3 kg into 3 000 g before comparing","loi":{"vi":"Đổi ra gam vẫn là cùng một đại lượng. Con nhớ lại đơn vị của trọng lượng là gì.","en":"Changing to grams keeps the same quantity. Recall the unit of weight."}}],
          {"vi":"Số 3 kg là khối lượng (đơn vị kg), còn trọng lượng đo bằng niutơn (N). Mang lên Mặt Trăng, trọng lượng giảm nhưng khối lượng giữ nguyên.","en":"3 kg is mass (in kg), while weight is measured in newtons (N). On the Moon, weight decreases but mass stays unchanged."}),
        q("p6-wg-concepts-tt2", "p6-weight-gravity", 3,
          {"vi":"Hai thùng bìa kín đặt trên bàn trong lớp học. Thùng A có thể tích lớn gấp đôi thùng B, nhưng chưa biết khối lượng mỗi thùng. Có biết thùng nào có trọng lượng lớn hơn không?","en":"Two sealed boxes sit on a classroom table. Box A has twice the volume of Box B, but neither mass is known. Can we tell which has greater weight?"},
          {"vi":"Chưa biết được vì thiếu khối lượng của từng thùng","en":"Not yet because each box's mass is missing"},
          [{"vi":"Thùng A nặng hơn vì kích thước lớn gấp đôi thùng B","en":"Box A weighs more since it is twice as large","loi":{"vi":"Thùng lớn có thể chứa bông nhẹ còn thùng nhỏ chứa sách đặc; trọng lượng phụ thuộc khối lượng chứ không phụ thuộc thể tích.","en":"A big box could hold light cotton while a small one holds books; weight depends on mass, not volume."}},
            {"vi":"Hai thùng có trọng lượng bằng nhau vì đặt cùng bàn","en":"Both boxes have equal weight on the same table","loi":{"vi":"Đặt cùng nơi trên Trái Đất chỉ cho biết lực hút theo mỗi kilôgam như nhau, chưa biết mỗi thùng nặng bao nhiêu kilôgam.","en":"Being at the same place only means gravity per kilogram is equal, not that both boxes have equal mass."}},
            {"vi":"Thùng B nặng hơn vì nhỏ gọn nên chắc đặc hơn","en":"Box B weighs more since smaller boxes are denser","loi":{"vi":"Không thể đoán độ đặc hay khối lượng của vật bên trong thùng kín chỉ qua kích thước bên ngoài.","en":"You cannot guess what is inside a sealed box or its mass from outer size alone."}}],
          {"vi":"Trọng lượng của vật phụ thuộc vào khối lượng của vật. Vì chưa biết khối lượng mỗi thùng nên chưa thể kết luận thùng nào có trọng lượng lớn hơn.","en":"An object's weight depends on its mass. Without knowing each box's mass, we cannot tell which has greater weight."}),
        q("p6-wg-compute-tt1", "p6-weight-gravity", 0,
          {"vi":"Biểu đồ cột ghi trọng lượng bốn túi trái cây trên Trái Đất, biết cứ 1 kg có trọng lượng 10 N. Túi nào có khối lượng đúng 2 kg?","en":"The bar chart shows the weights of four fruit bags on Earth, where 1 kg weighs 10 N. Which bag has a mass of exactly 2 kg?"},
          {"vi":"Túi lê","en":"Pears"},
          [{"vi":"Túi ổi","en":"Guavas","loi":{"vi":"Túi này chỉ có trọng lượng ứng với 1 kg trên Trái Đất, nhẹ hơn mức đề yêu cầu.","en":"This bag's weight corresponds to only 1 kg on Earth, lighter than requested."}},
            {"vi":"Túi cam","en":"Oranges","loi":{"vi":"Trọng lượng 15 N ứng với khối lượng nhỏ hơn 2 kg khi mỗi kilôgam có trọng lượng 10 N.","en":"A weight of 15 N corresponds to less than 2 kg when each kilogram weighs 10 N."}},
            {"vi":"Túi táo","en":"Apples","loi":{"vi":"Túi này có trọng lượng 25 N, tương ứng khối lượng lớn hơn 2 kg.","en":"This bag weighs 25 N, which corresponds to a mass greater than 2 kg."}}],
          {"vi":"Trên Trái Đất, vật khối lượng 2 kg có trọng lượng 2 · 10 = 20 N. Nhìn biểu đồ cột, túi lê có trọng lượng 20 N.","en":"On Earth, a 2 kg mass weighs 2 · 10 = 20 N. From the chart, the pears bag weighs 20 N."},
          {"loai":"cot","donVi":{"vi":"N","en":"N"},"vach":5,"cot":[{"so":15,"nhan":{"vi":"Túi cam","en":"Oranges"}},{"so":25,"nhan":{"vi":"Túi táo","en":"Apples"}},{"so":20,"nhan":{"vi":"Túi lê","en":"Pears"}},{"so":10,"nhan":{"vi":"Túi ổi","en":"Guavas"}}],"alt":{"vi":"Biểu đồ cột trọng lượng bốn túi trái cây: túi cam 15 N, túi táo 25 N, túi lê 20 N, túi ổi 10 N.","en":"Bar chart of four fruit bag weights: oranges 15 N, apples 25 N, pears 20 N, guavas 10 N."}}),
        q("p6-wg-compute-tt2", "p6-weight-gravity", 2,
          {"vi":"Mẹ mua một túi đường và một túi bột mì theo bảng bên dưới. Biết trên Trái Đất vật 1 kg có trọng lượng 10 N, tổng trọng lượng hai túi mẹ mua là bao nhiêu?","en":"Mum buys one bag of sugar and one bag of flour from the table. Given 1 kg weighs 10 N on Earth, what is the total weight of both bags?"},
          {"vi":"20 N","en":"20 N"},
          [{"vi":"25 N","en":"25 N","loi":{"vi":"Mẹ chỉ mua túi đường và túi bột mì, không mua túi đậu xanh trong bảng.","en":"Mum only bought sugar and flour, not the beans listed in the table."}},
            {"vi":"2 N","en":"2 N","loi":{"vi":"Tổng khối lượng hai túi là 2 kg, nhưng mỗi kilôgam trên Trái Đất có trọng lượng 10 N chứ không phải 1 N.","en":"Total mass is 2 kg, but each kilogram on Earth weighs 10 N, not 1 N."}},
            {"vi":"47 N","en":"47 N","loi":{"vi":"Cột giá tiền là thông tin thừa, không dùng để tính trọng lượng của các túi hàng.","en":"The price column is extra data and is not used to find the bags' weight."}}],
          {"vi":"Giá tiền và đậu xanh là dữ kiện thừa. Đổi 500 g = 0,5 kg. Tổng khối lượng là 0,5 + 1,5 = 2 kg, nên trọng lượng là 2 · 10 = 20 N.","en":"Prices and beans are extra data. 500 g = 0.5 kg. Total mass is 0.5 + 1.5 = 2 kg, so weight is 2 · 10 = 20 N."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Item"},{"vi":"Nặng","en":"Mass"},{"vi":"Giá","en":"Price"}],"hang":[[{"vi":"Đường","en":"Sugar"},"500 g",{"vi":"15 nghìn","en":"15k"}],[{"vi":"Bột mì","en":"Flour"},{"vi":"1,5 kg","en":"1.5 kg"},{"vi":"32 nghìn","en":"32k"}],[{"vi":"Đậu xanh","en":"Beans"},"500 g",{"vi":"25 nghìn","en":"25k"}]],"alt":{"vi":"Bảng ba món hàng: đường 500 g giá 15 nghìn, bột mì 1,5 kg giá 32 nghìn, đậu xanh 500 g giá 25 nghìn.","en":"Table of three groceries: sugar 500 g at 15k, flour 1.5 kg at 32k, beans 500 g at 25k."}}),
        q("p6-fd-friction-tt1", "p6-friction-drag", 2,
          {"vi":"Một thùng gỗ nằm yên trên mặt dốc mà không trượt xuống. Quân nói: \"Vì thùng đứng yên nên giữa thùng và mặt dốc không có lực ma sát.\" Quân hiểu sai ở đâu?","en":"A wooden crate rests on a ramp without sliding down. Quan says: 'Since it is still, there is no friction between the crate and ramp.' Where is Quan wrong?"},
          {"vi":"Có lực ma sát nghỉ giữ thùng không trượt xuống dốc","en":"Static friction holds the crate from sliding down"},
          [{"vi":"Có lực ma sát trượt kéo thùng đi lên phía trên dốc","en":"Sliding friction pulls the crate upward along the ramp","loi":{"vi":"Lực ma sát trượt chỉ xuất hiện khi vật đang trượt trên bề mặt, còn thùng gỗ lúc này vẫn đứng yên.","en":"Sliding friction only acts while an object is sliding, whereas this crate is at rest."}},
            {"vi":"Không có trọng lực hút thùng nên thùng mới nằm yên","en":"No gravity pulls on the crate so it stays still","loi":{"vi":"Trái Đất luôn hút mọi vật có khối lượng đặt trên nó, kể cả khi vật đứng yên trên mặt dốc.","en":"Earth always pulls on every object with mass, even when it stays still on a ramp."}},
            {"vi":"Lực cản không khí đỡ toàn bộ thùng gỗ đứng yên","en":"Air drag alone supports the resting crate completely","loi":{"vi":"Lực cản không khí chỉ xuất hiện khi vật chuyển động trong không khí, không giữ thùng đứng yên trên dốc.","en":"Air drag acts on moving objects, not to hold a motionless crate on a wooden ramp."}}],
          {"vi":"Khi thùng gỗ nằm yên trên mặt dốc, lực ma sát nghỉ giữa mặt dốc và đáy thùng giúp giữ thùng không bị trượt xuống.","en":"When a crate rests on a ramp, static friction between the ramp and crate keeps it from sliding down."}),
        q("p6-fd-friction-tt2", "p6-friction-drag", 0,
          {"vi":"Biểu đồ cột ghi lực kéo cần dùng để một khối gỗ trượt đều trên bốn mặt phẳng. Bề mặt nào gây ra lực ma sát trượt lớn nhất?","en":"The bar chart shows the pulling force needed to slide a wood block steadily on four surfaces. Which surface causes the greatest sliding friction?"},
          {"vi":"Giấy ráp vì bề mặt nhám nhất, cần lực kéo lớn nhất","en":"Sandpaper since it is roughest and needs the most pull"},
          [{"vi":"Kính vì bề mặt phẳng nhẵn, cần lực kéo nhỏ nhất","en":"Glass since it is smoothest and needs the smallest pull","loi":{"vi":"Lực kéo cần dùng nhỏ nhất chứng tỏ lực ma sát trượt cản trở khối gỗ trên mặt này là nhỏ nhất.","en":"The smallest pulling force means sliding friction opposing the block is weakest on this surface."}},
            {"vi":"Gạch men vì khối gỗ trượt êm hơn trên gỗ nhám","en":"Tile since the block slides smoother than on rough wood","loi":{"vi":"Trượt êm hơn nghĩa là lực ma sát trượt nhỏ hơn, không phải lớn nhất trong bốn bề mặt.","en":"Sliding more smoothly indicates smaller sliding friction, not the greatest among the four surfaces."}},
            {"vi":"Gỗ nhám vì cùng chất liệu gỗ với khối đang kéo","en":"Rough wood since it shares material with the block","loi":{"vi":"Cần dựa vào số đo lực kéo thực nghiệm trên biểu đồ; mặt nào đòi hỏi lực kéo lớn hơn thì có ma sát lớn hơn.","en":"Rely on the measured pulling force in the chart; the surface needing a larger pull has stronger friction."}}],
          {"vi":"Để khối gỗ trượt đều, lực kéo lớn hơn khi lực ma sát trượt lớn hơn. Trên giấy ráp lực kéo lớn nhất (9 N) nên ma sát trượt lớn nhất.","en":"Steady sliding requires a larger pull when friction is greater. Sandpaper needs the largest pull (9 N), so it has the greatest friction."},
          {"loai":"cot","donVi":{"vi":"N","en":"N"},"vach":1,"cot":[{"so":2,"nhan":{"vi":"Kính","en":"Glass"}},{"so":3,"nhan":{"vi":"Gạch men","en":"Tile"}},{"so":6,"nhan":{"vi":"Gỗ nhám","en":"Rough wood"}},{"so":9,"nhan":{"vi":"Giấy ráp","en":"Sand paper"}}],"alt":{"vi":"Biểu đồ cột lực kéo khối gỗ trượt đều: kính 2 N, gạch men 3 N, gỗ nhám 6 N, giấy ráp 9 N.","en":"Bar chart of pulling force to slide a wood block: glass 2 N, tile 3 N, rough wood 6 N, sandpaper 9 N."}}),
        q("p6-fd-drag-tt1", "p6-friction-drag", 3,
          {"vi":"Khi đi bộ ngược chiều gió mạnh, người mở rộng chiếc ô thường thấy bước đi khó hơn nhiều so với lúc cụp ô lại. Nguyên nhân chính là gì?","en":"Walking against a strong wind feels much harder with an open umbrella than with a closed one. What is the main reason?"},
          {"vi":"Diện tích chắn gió tăng làm lực cản không khí lớn hơn","en":"Larger wind-facing area increases air resistance"},
          [{"vi":"Khối lượng chiếc ô tăng lên khi bung tán vải ra","en":"The umbrella's mass increases when its canopy opens","loi":{"vi":"Mở rộng hay cụp ô không làm thêm chất liệu nên khối lượng chiếc ô không hề thay đổi.","en":"Opening or closing an umbrella adds no material, so its mass does not change."}},
            {"vi":"Lực ma sát giữa đế giày và mặt đường biến mất hẳn","en":"Friction between shoe soles and the ground disappears","loi":{"vi":"Bung ô không làm mất ma sát dưới chân; lực cản chính đến từ luồng gió thổi vào mặt ô rộng.","en":"Opening an umbrella does not remove ground friction; the extra resistance comes from wind hitting the canopy."}},
            {"vi":"Trọng lực tác dụng lên người đi bộ tăng gấp đôi","en":"Gravity acting on the walker doubles suddenly","loi":{"vi":"Trọng lực chỉ phụ thuộc khối lượng của người và đồ cầm theo, không đổi khi mở chiếc ô.","en":"Gravity depends only on mass and does not change just by opening an umbrella."}}],
          {"vi":"Khi mở ô, diện tích mặt cản gió tăng lên rất nhiều nên lực cản của không khí ngược chiều chuyển động tăng mạnh.","en":"Opening the umbrella greatly increases the area facing the wind, so air resistance opposing motion increases."}),
        q("p6-fd-drag-tt2", "p6-friction-drag", 1,
          {"vi":"Nhóm học sinh thả ba thuyền giấy cùng khối lượng với cùng lực đẩy ban đầu trên máng nước, kết quả ghi trong bảng. Kết luận nào đúng?","en":"Students pushed three equal-mass paper boats with the same initial push in a water tray, recording the table below. Which conclusion is right?"},
          {"vi":"Mũi nhọn giảm lực cản của nước nên thuyền đi xa nhất","en":"A pointed bow reduces water drag so it travels farthest"},
          [{"vi":"Mũi vuông chịu ít lực cản nước nhất nên dừng sớm","en":"A flat bow faces the least water drag so it stops early","loi":{"vi":"Thuyền dừng sớm nhất chứng tỏ nước cản trở mạnh nhất, không phải ít lực cản nhất.","en":"Stopping earliest shows the water resisted it most strongly, not with the least drag."}},
            {"vi":"Hình dạng mũi thuyền không ảnh hưởng tới lực cản nước","en":"Bow shape has no effect on water resistance","loi":{"vi":"Cả ba thuyền cùng khối lượng và lực đẩy nhưng đi được quãng đường rất khác nhau khi đổi hình mũi.","en":"All three had equal mass and push yet travelled very different distances when only bow shape changed."}},
            {"vi":"Mẫu A đi xa hơn vì nặng hơn hai mẫu còn lại","en":"Boat A travelled farther because it was heavier","loi":{"vi":"Đề bài nêu rõ cả ba chiếc thuyền có cùng khối lượng; điểm khác nhau duy nhất là hình dạng mũi thuyền.","en":"All three boats had the same mass; the only difference tested was the bow shape."}}],
          {"vi":"Cả ba thuyền cùng khối lượng và lực đẩy, nhưng mẫu mũi nhọn đi xa nhất (85 cm) vì hình dạng thuôn nhọn giúp giảm lực cản của nước.","en":"With equal mass and push, the pointed bow travelled farthest (85 cm) because its streamlined shape reduces water drag."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Boat"},{"vi":"Mũi","en":"Bow"},{"vi":"Quãng đi","en":"Distance"}],"hang":[[{"vi":"Mẫu A","en":"Boat A"},{"vi":"Nhọn","en":"Pointed"},"85 cm"],[{"vi":"Mẫu B","en":"Boat B"},{"vi":"Tròn","en":"Rounded"},"60 cm"],[{"vi":"Mẫu C","en":"Boat C"},{"vi":"Vuông","en":"Flat"},"35 cm"]],"alt":{"vi":"Bảng quãng đường ba thuyền giấy đi được: mẫu A mũi nhọn 85 cm, mẫu B mũi tròn 60 cm, mẫu C mũi vuông 35 cm.","en":"Table of paper boat distances: Boat A pointed 85 cm, Boat B rounded 60 cm, Boat C flat 35 cm."}}),
        q("p6-ef-transfer-tt1", "p6-energy-forms", 1,
          {"vi":"Hai cốc nước đặt trong phòng có nhiệt độ ghi trên nhiệt kế như hình. Khi đổ chung hai cốc nước vào một bình lớn, nhiệt năng sẽ truyền theo chiều nào?","en":"Two cups of water have temperatures shown on the thermometers. When poured together into one pitcher, which way does thermal energy transfer?"},
          {"vi":"Từ phần nước nóng cốc A sang phần nước mát cốc B","en":"From warmer Cup A water to cooler Cup B water"},
          [{"vi":"Từ phần nước mát cốc B sang phần nước nóng cốc A","en":"From cooler Cup B water to warmer Cup A water","loi":{"vi":"Nhiệt năng luôn tự truyền từ vật có nhiệt độ cao hơn sang vật có nhiệt độ thấp hơn.","en":"Thermal energy always transfers naturally from a warmer substance to a cooler one."}},
            {"vi":"Không truyền nhiệt năng vì cả hai đều là nước","en":"No energy transfers since both cups hold water","loi":{"vi":"Sự truyền nhiệt năng xảy ra hễ có chênh lệch nhiệt độ, dù hai phần cùng một chất liệu.","en":"Thermal energy transfers whenever there is a temperature difference, even within the same substance."}},
            {"vi":"Truyền đều hai chiều với lượng nhiệt năng bằng nhau","en":"Transfers equally both ways with the same amount","loi":{"vi":"Nếu truyền hai chiều bằng nhau thì nhiệt độ hai phần nước sẽ không thay đổi về mức cân bằng.","en":"If equal amounts transferred both ways, neither water temperature would move toward balance."}}],
          {"vi":"Cốc A có nhiệt độ 44 °C cao hơn cốc B (24 °C), nên khi trộn chung, nhiệt năng truyền từ nước nóng cốc A sang nước mát cốc B.","en":"Cup A (44 °C) is warmer than Cup B (24 °C), so thermal energy transfers from Cup A's water to Cup B's water."},
          {"loai":"nhiet-ke","cot":[{"do":44,"nhan":{"vi":"Cốc A","en":"Cup A"}},{"do":24,"nhan":{"vi":"Cốc B","en":"Cup B"}}],"alt":{"vi":"Hai nhiệt kế chỉ cốc A 44 độ C và cốc B 24 độ C.","en":"Two thermometers showing Cup A at 44 °C and Cup B at 24 °C."}}),
        q("p6-ef-transfer-tt2", "p6-energy-forms", 3,
          {"vi":"Đi chân trần từ thảm bước sang nền gạch, Thảo thấy lạnh chân và nói: “Hơi lạnh từ gạch chạy vào chân mình.” Thảo hiểu sai ở đâu?","en":"Stepping barefoot from a rug onto tiles, Thao feels cold and says: “Cold flows from the tiles into my feet.” What did Thao get wrong?"},
          {"vi":"Nhiệt năng truyền từ chân sang nền gạch","en":"Thermal energy goes from the feet to the tiles"},
          [{"vi":"Nền gạch và chân không truyền năng lượng cho nhau","en":"No energy passes between the tiles and the feet","loi":{"vi":"Chân lạnh đi nghĩa là có năng lượng truyền. Con so xem chân và nền gạch, bên nào ấm hơn.","en":"The feet get colder, so energy is moving. Compare the feet and the tiles. Which is warmer?"}},
            {"vi":"Nhiệt năng truyền từ nền gạch sang chân","en":"Thermal energy goes from the tiles to the feet","loi":{"vi":"Nếu được nhận thêm nhiệt năng thì chân sẽ ấm lên hay lạnh đi? Con so với điều Thảo thấy.","en":"If the feet gained thermal energy, would they warm up or cool down? Compare with what Thao feels."}},
            {"vi":"Chân tự mất nhiệt năng mà không truyền cho vật nào","en":"The feet lose thermal energy without passing it on","loi":{"vi":"Năng lượng không tự biến mất. Con nghĩ xem chỗ gạch vừa giẫm lên sẽ ấm hơn hay lạnh hơn trước.","en":"Energy does not just vanish. Would the tile you stood on be warmer or cooler than before?"}}],
          {"vi":"Chân ấm hơn nền gạch nên nhiệt năng truyền từ chân sang gạch. Chân mất bớt nhiệt năng nên ta thấy lạnh; không có “hơi lạnh” chạy vào chân.","en":"The feet are warmer than the tiles, so thermal energy goes from the feet to the tiles. Losing it makes the feet feel cold; no “cold” flows in."}),
        q("p6-ef-forms-tt1", "p6-energy-forms", 0,
          {"vi":"Dãy dưới đây mô tả hoạt động của chiếc đèn sân vườn dùng tấm pin mặt trời. Dạng năng lượng được tích trữ bên trong pin sạc để dùng vào ban đêm là gì?","en":"The chain below shows how a solar garden lamp works. What form of energy is stored inside the rechargeable battery for nighttime use?"},
          {"vi":"Hoá năng tích trữ trong các chất bên trong pin sạc","en":"Chemical energy stored in the battery's substances"},
          [{"vi":"Quang năng chiếu sáng liên tục bên trong lõi pin","en":"Light energy shining continuously inside the battery","loi":{"vi":"Pin sạc không giữ ánh sáng ở dạng tia sáng bên trong. Con nghĩ xem năng lượng cất trong các chất của pin là dạng nào.","en":"A rechargeable battery does not store light beams inside. Think what form of energy is stored in its chemicals."}},
            {"vi":"Động năng do các bộ phận bên trong pin quay nhanh","en":"Kinetic energy from parts spinning rapidly inside","loi":{"vi":"Pin sạc không có cánh quạt hay trục quay tạo chuyển động cơ học bên trong.","en":"A rechargeable battery has no spinning parts storing mechanical motion inside."}},
            {"vi":"Thế năng hấp dẫn vì đèn được cắm trên mặt đất","en":"Gravitational potential energy from standing outdoors","loi":{"vi":"Thế năng hấp dẫn liên quan đến độ cao của vật so với mặt đất, không phải năng lượng tích trữ trong pin.","en":"Gravitational potential energy depends on height above ground, not energy stored inside a battery."}}],
          {"vi":"Pin sạc lưu trữ năng lượng dưới dạng hoá năng; khi trời tối, hoá năng chuyển thành điện năng rồi thành quang năng ở đèn LED.","en":"A rechargeable battery stores chemical energy, which becomes electrical energy and then light in the LED at night."},
          {"loai":"day","o":[{"vi":"Ánh sáng Mặt Trời","en":"Sunlight"},{"vi":"Tấm pin mặt trời","en":"Solar panel"},{"vi":"Pin sạc tích trữ","en":"Battery stores energy"},{"vi":"Đèn LED phát sáng","en":"LED lamp lights up"}],"alt":{"vi":"Dãy bốn bước hoạt động đèn sân vườn: ánh sáng Mặt Trời, tấm pin mặt trời, pin sạc tích trữ, đèn LED phát sáng.","en":"Four-step chain of a solar garden lamp: sunlight, solar panel, battery stores energy, LED lamp lights up."}}),
        q("p6-ef-forms-tt2", "p6-energy-forms", 2,
          {"vi":"Phong ghi dạng năng lượng của bốn thứ như bảng. Dòng nào ghi sai?","en":"Phong lists a form of energy for each of four things. Which row is wrong?"},
          {"vi":"Pin chưa dùng","en":"Unused battery"},
          [{"vi":"Bánh mì","en":"Bread","loi":{"vi":"Ta ăn bánh mì để có sức chạy nhảy. Con nghĩ xem năng lượng ấy cất ở đâu, rồi xét các dòng khác.","en":"We eat bread to have energy to run. Think where that energy is stored, then check the other rows."}},
            {"vi":"Xe đang chạy","en":"Moving bike","loi":{"vi":"Vật nào đang chuyển động cũng có động năng. Con xét tiếp các dòng còn lại.","en":"Anything that is moving has kinetic energy. Go on and check the other rows."}},
            {"vi":"Dây chun căng","en":"Stretched band","loi":{"vi":"Dây chun bị kéo căng thì bật lại được. Con nhớ tên dạng năng lượng của vật bị biến dạng như thế.","en":"A stretched rubber band can snap back. Recall the name of the energy stored in objects stretched like that."}}],
          {"vi":"Pin chưa dùng dự trữ hoá năng trong các chất bên trong. Pin không phát ra ánh sáng; khi lắp vào đèn, đèn mới sáng.","en":"An unused battery stores chemical energy in its substances. The battery gives no light; only the lamp lights up when connected."},
          {"loai":"bang","cot":[{"vi":"Thứ","en":"Thing"},{"vi":"Dạng năng lượng","en":"Energy form"}],"hang":[[{"vi":"Bánh mì","en":"Bread"},{"vi":"Hoá năng","en":"Chemical"}],[{"vi":"Xe đang chạy","en":"Moving bike"},{"vi":"Động năng","en":"Kinetic"}],[{"vi":"Pin chưa dùng","en":"Unused battery"},{"vi":"Quang năng","en":"Light"}],[{"vi":"Dây chun căng","en":"Stretched band"},{"vi":"Đàn hồi","en":"Elastic"}]],"alt":{"vi":"Bảng hai cột, thứ và dạng năng lượng: bánh mì, hoá năng; xe đang chạy, động năng; pin chưa dùng, quang năng; dây chun căng, đàn hồi.","en":"Two-column table, thing and energy form: bread, chemical; moving bike, kinetic; unused battery, light; stretched band, elastic."}}),
        q("p6-es-convert-tt1", "p6-energy-saving", 2,
          {"vi":"Hùng vẽ sơ đồ chuyển hoá năng lượng của chiếc quạt bàn đang quay như hình bên dưới. Hùng đã hiểu sai ở đâu?","en":"Hung drew the energy conversion chain below for a running desk fan. Where did Hung go wrong?"},
          {"vi":"Một phần điện năng chuyển thành nhiệt năng và âm thanh hao phí","en":"Part of the electrical energy becomes wasted heat and sound"},
          [{"vi":"Quạt bàn hoạt động nhờ hoá năng chứ không dùng điện năng","en":"A desk fan runs on chemical energy instead of electricity","loi":{"vi":"Quạt bàn cắm vào nguồn điện nên năng lượng đầu vào đúng là điện năng.","en":"A desk fan plugs into power, so its input energy is indeed electrical energy."}},
            {"vi":"Cánh quạt quay tạo gió không mang dạng động năng nào","en":"Spinning fan blades do not carry any kinetic energy","loi":{"vi":"Mọi vật đang chuyển động như cánh quạt quay đều có động năng.","en":"Any moving object, including spinning fan blades, possesses kinetic energy."}},
            {"vi":"Điện năng biến mất hoàn toàn sau khi làm quay động cơ","en":"Electrical energy vanishes completely after spinning the motor","loi":{"vi":"Năng lượng không tự mất đi mà chỉ chuyển hoá từ dạng này sang dạng khác, gồm phần có ích và phần hao phí.","en":"Energy never disappears; it converts into useful forms and wasted forms like heat and sound."}}],
          {"vi":"Khi năng lượng chuyển hoá luôn có phần hao phí. Quạt bàn chạy một lúc sẽ ấm lên và phát tiếng ồn, tức có nhiệt năng và âm thanh hao phí.","en":"Energy conversions always have waste. A running fan warms up and makes noise, producing wasted thermal and sound energy."},
          {"loai":"day","o":[{"vi":"Điện năng vào quạt","en":"Electrical energy in"},{"vi":"Động cơ quạt quay","en":"Fan motor spins"},{"vi":"Động năng cánh quạt","en":"Blades gain motion"},{"vi":"Không có năng lượng hao phí","en":"No wasted energy"}],"alt":{"vi":"Sơ đồ bốn ô của quạt bàn: điện năng vào quạt, động cơ quạt quay, động năng cánh quạt, không có năng lượng hao phí.","en":"Four-box chain for a desk fan: electrical energy in, fan motor spins, blades gain motion, no wasted energy."}}),
        q("p6-es-convert-tt2", "p6-energy-saving", 0,
          {"vi":"100 J điện năng cấp cho máy thổi khô tay chia thành ba phần như biểu đồ (giả sử). Phần năng lượng có ích để làm khô tay là bao nhiêu?","en":"The chart shows how 100 J of electrical energy splits in a hand dryer (assumed). How much energy is useful for drying hands?"},
          {"vi":"90 J","en":"90 J"},
          [{"vi":"60 J","en":"60 J","loi":{"vi":"Số này mới tính hơi ấm. Con nghĩ xem máy còn làm gì nữa để tay mau khô.","en":"This counts only the warmth. What else does the dryer do to help hands dry?"}},
            {"vi":"100 J","en":"100 J","loi":{"vi":"Số này là tất cả điện năng cấp vào. Con nghĩ xem tiếng ù của máy có giúp tay khô không.","en":"This is all the energy supplied. Does the humming noise help dry hands?"}},
            {"vi":"10 J","en":"10 J","loi":{"vi":"Đó là phần năng lượng âm thanh hao phí, không phải tổng năng lượng có ích của máy.","en":"That is the wasted sound energy, not the machine's total useful energy."}}],
          {"vi":"Năng lượng có ích của máy sấy tay gồm nhiệt làm ấm (60 J) và luồng gió thổi (30 J), tổng là 60 + 30 = 90 J.","en":"Useful energy includes useful heat (60 J) and useful airflow (30 J), totalling 60 + 30 = 90 J."},
          {"loai":"cot","donVi":{"vi":"J","en":"J"},"vach":10,"cot":[{"so":60,"nhan":{"vi":"Nhiệt","en":"Heat"}},{"so":30,"nhan":{"vi":"Gió","en":"Moving air"}},{"so":10,"nhan":{"vi":"Âm thanh","en":"Sound"}}],"alt":{"vi":"Biểu đồ cột, đơn vị J: nhiệt 60, gió 30, âm thanh 10.","en":"Bar chart in J: heat 60, moving air 30, sound 10."}}),
        q("p6-es-renew-tt1", "p6-energy-saving", 3,
          {"vi":"Bảng dưới đây ghi bốn nguồn năng lượng được dùng để phát điện ở các địa phương. Nguồn nào là năng lượng không tái tạo?","en":"The table lists four energy sources used to generate electricity in different regions. Which source is non-renewable?"},
          {"vi":"Khí đốt vì hình thành hàng triệu năm và sẽ cạn kiệt","en":"Gas since it takes millions of years to form and depletes"},
          [{"vi":"Gió vì đôi khi trời lặng không thổi suốt cả ngày","en":"Wind since the air is sometimes calm during the day","loi":{"vi":"Gió có lúc mạnh lúc yếu nhưng luôn được tự nhiên bổ sung liên tục nên vẫn là năng lượng tái tạo.","en":"Wind varies in strength but is continuously replenished by nature, making it renewable."}},
            {"vi":"Mặt Trời vì ban đêm tấm pin không nhận được ánh nắng","en":"Sun since panels receive no sunlight during nighttime","loi":{"vi":"Ánh sáng Mặt Trời xuất hiện trở lại mỗi ngày nên thuộc nhóm năng lượng tái tạo.","en":"Sunlight returns every day and is classified as a renewable energy source."}},
            {"vi":"Nước chảy vì cần xây đập mới quay được tua bin","en":"Water since a dam is needed to spin the turbine","loi":{"vi":"Dòng nước luôn được tuần hoàn nhờ mưa và sông suối nên là nguồn năng lượng tái tạo.","en":"Flowing water is continuously renewed through the water cycle, so it is renewable."}}],
          {"vi":"Gió, Mặt Trời và nước chảy là năng lượng tái tạo. Khí đốt tự nhiên là nhiên liệu hoá thạch, mất hàng triệu năm hình thành nên không tái tạo.","en":"Wind, sun, and flowing water are renewable. Natural gas is a fossil fuel taking millions of years to form, so it is non-renewable."},
          {"loai":"bang","cot":[{"vi":"Nguồn","en":"Source"},{"vi":"Thiết bị","en":"Device"},{"vi":"Nơi đặt","en":"Site"}],"hang":[[{"vi":"Gió","en":"Wind"},{"vi":"Tua bin","en":"Turbine"},{"vi":"Đồi cao","en":"Hilltop"}],[{"vi":"Mặt Trời","en":"Sun"},{"vi":"Tấm pin","en":"Panels"},{"vi":"Mái nhà","en":"Rooftop"}],[{"vi":"Khí đốt","en":"Gas"},{"vi":"Lò đốt","en":"Burner"},{"vi":"Mỏ sâu","en":"Mine"}],[{"vi":"Nước chảy","en":"Water"},{"vi":"Tua bin","en":"Turbine"},{"vi":"Sông lớn","en":"River"}]],"alt":{"vi":"Bảng bốn nguồn phát điện: gió ở đồi cao, Mặt Trời trên mái nhà, khí đốt từ mỏ sâu, nước chảy trên sông lớn.","en":"Table of four power sources: wind on hilltop, sun on rooftop, gas from mine, water on river."}}),
        q("p6-es-renew-tt2", "p6-energy-saving", 1,
          {"vi":"Nhà Ngọc có bốn phòng đều sơn tường trắng và dùng đèn LED học tập. Thói quen nào sau đây giúp gia đình tiết kiệm điện năng hiệu quả và an toàn nhất?","en":"Ngoc's house has four white-painted rooms using LED study lamps. Which habit saves electricity most effectively and safely?"},
          {"vi":"Mở rèm đón sáng ban ngày và tắt đèn khi rời phòng","en":"Open curtains for daylight and turn off lights when leaving"},
          [{"vi":"Bật đèn cả ngày vì đèn LED tiêu thụ rất ít điện","en":"Leave LEDs on all day since they use very little power","loi":{"vi":"Dù đèn LED tiết kiệm hơn đèn sợi đốt, bật đèn khi không cần vẫn gây lãng phí điện năng.","en":"Even though LEDs use less power than old bulbs, leaving them on needlessly still wastes electricity."}},
            {"vi":"Để quạt chạy sẵn cho đỡ phải bật lại nhiều lần","en":"Keep the fan running to avoid switching it on again","loi":{"vi":"Quạt chạy lúc phòng trống vẫn dùng điện từng phút. Con nghĩ xem lúc ấy có ai cần gió không.","en":"A fan running in an empty room uses electricity every minute. Does anyone need the breeze then?"}},
            {"vi":"Sơn lại cả bốn phòng màu tối hơn","en":"Repaint all four rooms a darker colour","loi":{"vi":"Tường tối phản xạ ánh sáng kém hơn tường trắng. Con nghĩ xem khi đó phòng cần bật thêm hay bớt đèn.","en":"Dark walls reflect less light than white ones. Would the rooms then need more lamps or fewer?"}}],
          {"vi":"Chi tiết bốn phòng sơn trắng là thông tin thừa. Tận dụng ánh sáng tự nhiên ban ngày và tắt đèn khi không dùng giúp tiết kiệm điện an toàn.","en":"Four white rooms is extra detail. Using natural daylight and switching off unused lights saves electricity safely."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { vatly6: KL.vatly6UngDung1Drills };
})(typeof window === 'undefined' ? globalThis : window);

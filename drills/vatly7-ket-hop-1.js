/* Bộ luyện Vật lý 7 ghép hai bài, phần 1: 22 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài p7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh3-vatly7-ket-hop.test.js.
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

  KL.vatly7KetHop1Drills = [
    {
      id: "vatly7-kh-toc-do-an-toan", title: {"vi":"Vật lý 7 · Ghép hai bài: ma sát, tốc độ, dừng xe an toàn","en":"Physics 7 · Two lessons in one: friction, speed and safe stopping"}, goal: GOAL,
      levels: [
        lv("p7-force-friction", "Lực ma sát có lợi và có hại", "Helpful and harmful friction"),
        lv("p7-speed-calc", "Tính tốc độ và đổi đơn vị", "Calculating speed and converting units"),
        lv("p7-speed-graph", "Đọc đồ thị quãng đường – thời gian", "Reading distance–time graphs"),
        lv("p7-te-expr", "Viết quãng đường nhiều chặng bằng biểu thức", "Writing a multi-stage distance as an expression"),
        lv("p7-te-value", "Tính quãng đường từ biểu thức", "Working out distance from an expression"),
        lv("p7-road-safety", "Tốc độ và khoảng cách an toàn", "Speed and safe following distance")
      ],
      questions: [
        q("p7-force-friction-tt5", "p7-friction", 1,
          {"vi":"Ô tô chạy 15 m/s, thời gian phản ứng 1 s. Bảng ghi quãng đường phanh trên hai mặt đường. Khi trời mưa làm giảm ma sát lốp – đường, tổng quãng đường dừng xe là bao nhiêu mét?","en":"A car moves at 15 m/s with 1 s reaction time. The table shows braking distances on two roads. When rain lowers tyre-road friction, what is the total stopping distance?"},
          {"vi":"42 m","en":"42 m"},
          [{"vi":"27 m","en":"27 m","loi":{"vi":"Số này mới là đoạn phanh trên đường ướt, chưa tính quãng đường xe đi trong 1 s phản ứng.","en":"This is only the wet braking part, missing the distance during the 1 s reaction time."}},
            {"vi":"33 m","en":"33 m","loi":{"vi":"Số này dùng quãng đường phanh của đường khô; hãy xem lại hàng mặt đường khi trời mưa.","en":"This uses the dry road braking distance; recheck the row for the wet road."}},
            {"vi":"12 m","en":"12 m","loi":{"vi":"Hai đoạn nối tiếp nhau làm tổng quãng đường dài hơn, không lấy đoạn phanh trừ đoạn phản ứng.","en":"The two stages add up to a longer total rather than subtracting one from the other."}}],
          {"vi":"Trong 1 s phản ứng, xe đi 15 · 1 = 15 m. Nước mưa giảm ma sát nên đoạn phanh là 27 m. Tổng quãng đường dừng xe: 15 + 27 = 42 m.","en":"During 1 s reaction, the car travels 15 · 1 = 15 m. Rain lowers friction so braking is 27 m. Total stopping distance: 15 + 27 = 42 m."},
          {"loai":"bang","cot":[{"vi":"Mặt đường","en":"Road"},{"vi":"Ma sát","en":"Friction"},{"vi":"Phanh","en":"Braking"}],"hang":[[{"vi":"Nhựa khô","en":"Dry"},{"vi":"Lớn","en":"High"},{"vi":"18 m","en":"18 m"}],[{"vi":"Nhựa ướt","en":"Wet"},{"vi":"Giảm","en":"Lower"},{"vi":"27 m","en":"27 m"}]],"alt":{"vi":"Bảng hai mặt đường: nhựa khô ma sát lớn phanh 18 m; nhựa ướt ma sát giảm phanh 27 m.","en":"Table of two roads: dry asphalt high friction braking 18 m; wet asphalt lower friction braking 27 m."}}),
        q("p7-force-friction-tt6", "p7-friction", 3,
          {"vi":"Một tài xế nói: \"Trên đường nhựa ướt, đạp phanh thật mạnh để bánh xe khoá cứng trượt lết sẽ dừng ngắn hơn vì bánh đã ngừng quay.\" Nhận xét này đúng hay sai?","en":"A driver says: \"On wet asphalt, slamming the brakes so wheels lock and skid stops shorter because wheels stop spinning.\" Is this claim right or wrong?"},
          {"vi":"Sai, bánh trượt lết chỉ còn ma sát trượt nhỏ hơn và dễ mất lái","en":"Wrong, skidding leaves smaller sliding friction and loses steering"},
          [{"vi":"Đúng, vì khi bánh ngừng quay thì lực cản của mặt đường lớn nhất","en":"Right, because stopped wheels create the largest road friction","loi":{"vi":"Hãy so sánh độ lớn của ma sát trượt khi trượt lết với mức lớn nhất của ma sát nghỉ.","en":"Compare sliding friction during a skid with maximum static friction."}},
            {"vi":"Đúng, nhưng chỉ đúng khi trời mưa còn đường khô thì ngược lại","en":"Right, yet only in rain while dry roads work the opposite way","loi":{"vi":"Cả trên đường khô lẫn đường ướt, bánh khoá cứng trượt lết đều làm giảm khả năng bám và lái.","en":"On both dry and wet asphalt, locked skidding wheels reduce grip and steering control."}},
            {"vi":"Sai, vì khoá cứng bánh làm tăng thời gian phản ứng của tài xế","en":"Wrong, because locked wheels increase the driver's reaction time","loi":{"vi":"Cách phanh ảnh hưởng đến quãng đường phanh sau khi đã đạp phanh, không đổi thời gian phản ứng.","en":"Braking style affects braking distance after pressing the pedal, not reaction time."}}],
          {"vi":"Với lốp thường trên đường nhựa, bánh khoá cứng trượt lết chỉ còn ma sát trượt (nhỏ hơn mức lớn nhất của ma sát nghỉ khi bánh còn lăn), nên quãng đường phanh dài hơn và mất lái.","en":"On asphalt, locked skidding tyres only have sliding friction (smaller than max static friction when rolling), increasing braking distance and losing steering."}),
        q("p7-speed-calc-tt5", "p7-speed", 0,
          {"vi":"Ô tô chạy đều 64,8 km/h. Khi thấy vật cản, người lái phản ứng hết 0,5 s rồi xe phanh thêm 21 m mới dừng như sơ đồ. Tổng quãng đường dừng xe là bao nhiêu mét?","en":"A car moves at 64.8 km/h. Seeing an obstacle, the driver reacts for 0.5 s then brakes 21 m to stop as shown. What is the total stopping distance?"},
          {"vi":"30 m","en":"30 m"},
          [{"vi":"53,4 m","en":"53.4 m","loi":{"vi":"Cách này nhân thẳng km/h với giây mà chưa đổi tốc độ sang m/s trước.","en":"This multiplies km/h directly by seconds without converting speed to m/s first."}},
            {"vi":"39 m","en":"39 m","loi":{"vi":"Số này tính đoạn phản ứng cho 1 giây; hãy xem lại thời gian phản ứng đề bài cho.","en":"This calculates reaction distance for 1 second; recheck the given reaction time."}},
            {"vi":"9 m","en":"9 m","loi":{"vi":"Số này mới là quãng đường phản ứng, chưa cộng thêm đoạn phanh để ra tổng quãng đường dừng.","en":"This is only the reaction distance, before adding the braking stage."}}],
          {"vi":"Đổi 64,8 km/h = 64,8 : 3,6 = 18 m/s. Quãng đường phản ứng là 18 · 0,5 = 9 m. Tổng quãng đường dừng xe là 9 + 21 = 30 m.","en":"Convert 64.8 km/h = 64.8 ÷ 3.6 = 18 m/s. Reaction distance is 18 · 0.5 = 9 m. Total stopping distance is 9 + 21 = 30 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Quãng đường dừng","en":"Stopping path"},"chang":[{"vi":"0,5 s đầu","en":"First 0.5 s"},{"vi":"Phanh 21 m","en":"Brake 21 m"}]}],"alt":{"vi":"Sơ đồ hai chặng: chặng phản ứng 0,5 giây nối tiếp chặng phanh 21 mét.","en":"Two-stage diagram: 0.5-second reaction stage followed by 21-metre braking stage."}}),
        q("p7-speed-calc-tt6", "p7-speed", 2,
          {"vi":"Lan đi chặng đầu 9 km hết 30 phút, chặng sau 6 km hết 15 phút. Lan tính tốc độ trung bình cả chuyến theo dãy ba bước. Cách làm của Lan sai từ bước nào?","en":"Lan travels 9 km in 30 minutes, then 6 km in 15 minutes. She finds average speed in three steps. Which step has an error?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy kiểm tra lại từng bước từ đầu bằng cách nhớ 1 giờ có bao nhiêu phút.","en":"Recheck each step from the start by recalling how many minutes make 1 hour."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử đối chiếu công thức tốc độ trung bình và kiểm tra các số đã đổi trước đó.","en":"Check the average speed formula and verify the converted numbers from earlier."}},
            {"vi":"Cả ba bước đều đúng","en":"All three steps are right","loi":{"vi":"Thử nhân ngược số giờ đã đổi với 60 phút xem có ra lại 30 phút và 15 phút không.","en":"Multiply the converted hours back by 60 minutes to see if you get 30 and 15."}}],
          {"vi":"1 giờ = 60 phút nên 30 phút = 30 : 60 = 0,5 h và 15 phút = 15 : 60 = 0,25 h, không phải chia 100. Vậy Lan sai từ Bước 1 (tốc độ đúng là 15 : 0,75 = 20 km/h).","en":"1 hour = 60 minutes, so 30 min = 0.5 h and 15 min = 0.25 h, not dividing by 100. Step 1 is wrong (correct speed: 15 ÷ 0.75 = 20 km/h)."},
          {"loai":"day","o":[{"vi":"B1: 30p = 0,3h; 15p = 0,15h","en":"S1: 30m = 0.3h; 15m = 0.15h"},{"vi":"B2: Tổng s = 15 km","en":"S2: Total s = 15 km"},{"vi":"B3: v = 15 : 0,45","en":"S3: v = 15 ÷ 0.45"}],"alt":{"vi":"Dãy ba bước: B1 đổi 30 phút bằng 0,3 giờ và 15 phút bằng 0,15 giờ; B2 tổng 15 km; B3 lấy 15 chia tổng giờ.","en":"Three steps: S1 converts 30 min to 0.3 h and 15 min to 0.15 h; S2 total 15 km; S3 divides 15 by total hours."}}),
        q("p7-speed-graph-tt5", "p7-speed", 2,
          {"vi":"Đồ thị quãng đường – thời gian cho biết chuyển động đều của một xe máy. Nếu người lái mất 0,8 s phản ứng rồi phanh thêm 16 m, tổng quãng đường dừng xe là bao nhiêu mét?","en":"The distance-time graph shows a motorbike's steady motion. If the rider reacts for 0.8 s then brakes 16 m, what is the total stopping distance?"},
          {"vi":"28 m","en":"28 m"},
          [{"vi":"31 m","en":"31 m","loi":{"vi":"Số này cộng trực tiếp tốc độ 1 s với đoạn phanh mà chưa nhân với 0,8 s.","en":"This adds the 1-second distance directly without multiplying by 0.8 s."}},
            {"vi":"12 m","en":"12 m","loi":{"vi":"Số này mới là đoạn xe đi trong lúc phản ứng, chưa cộng thêm quãng đường phanh.","en":"This is only the reaction distance, before adding the braking distance."}},
            {"vi":"34,75 m","en":"34.75 m","loi":{"vi":"Cách này chia tốc độ cho thời gian phản ứng thay vì nhân để tìm quãng đường phản ứng.","en":"This divides speed by reaction time instead of multiplying to get distance."}}],
          {"vi":"Từ đồ thị, xe đi 60 m trong 4 s nên tốc độ v = 60 : 4 = 15 m/s. Quãng đường phản ứng: 15 · 0,8 = 12 m. Tổng quãng đường dừng: 12 + 16 = 28 m.","en":"From the graph, v = 60 ÷ 4 = 15 m/s. Reaction distance: 15 · 0.8 = 12 m. Total stopping distance: 12 + 16 = 28 m."},
          {"loai":"gap","donVi":{"vi":"m","en":"m"},"vach":10,"diem":[{"so":0,"nhan":{"vi":"0s","en":"0s"}},{"so":15,"nhan":{"vi":"1s","en":"1s"}},{"so":30,"nhan":{"vi":"2s","en":"2s"}},{"so":45,"nhan":{"vi":"3s","en":"3s"}},{"so":60,"nhan":{"vi":"4s","en":"4s"}}],"alt":{"vi":"Biểu đồ đoạn thẳng đơn vị m, mỗi vạch 10: tại 0s là 0, 1s là 15, 2s là 30, 3s là 45, 4s là 60.","en":"Line graph in metres, 10 per tick: 0s is 0, 1s is 15, 2s is 30, 3s is 45, 4s is 60."}}),
        q("p7-speed-graph-tt6", "p7-speed", 0,
          {"vi":"Trên đồ thị s–t, một xe đi 12 km trong 0,5 h, đứng yên nghỉ 15 phút, rồi đi tiếp 6 km trong 0,25 h. Minh kết luận tốc độ trung bình cả chuyến là 18 km/h. Minh nói đúng hay sai?","en":"On a distance-time graph, a vehicle goes 12 km in 0.5 h, stops 15 min, then goes 6 km in 0.25 h. Minh says the trip's average speed is 18 km/h. Right or wrong?"},
          {"vi":"Đúng, vì tổng quãng đường 18 km chia tổng thời gian 1 giờ","en":"Right, total distance 18 km divided by total time 1 hour"},
          [{"vi":"Sai, vì không tính 15 phút đứng yên nên tốc độ phải là 24 km/h","en":"Wrong, excluding the 15-minute stop gives 24 km/h instead","loi":{"vi":"Tốc độ trung bình cả chuyến phải chia cho tổng thời gian, tính cả khoảng đứng yên.","en":"Average speed for a whole trip divides by total elapsed time, including stops."}},
            {"vi":"Sai, vì phải lấy trung bình cộng tốc độ hai chặng chạy là 24 km/h","en":"Wrong, averaging the two moving speeds gives 24 km/h","loi":{"vi":"Tốc độ trung bình không phải trung bình cộng các tốc độ từng chặng và cần tính cả lúc nghỉ.","en":"Average speed is not the mean of segment speeds and must include resting time."}},
            {"vi":"Sai, vì 15 phút là 0,15 h nên tổng thời gian là 0,9 h","en":"Wrong, 15 minutes equals 0.15 h so total time is 0.9 h","loi":{"vi":"Kiểm tra lại cách đổi 15 phút sang giờ bằng cách chia cho 60.","en":"Recheck how to convert 15 minutes to hours by dividing by 60."}}],
          {"vi":"Đổi 15 phút = 0,25 h. Tổng quãng đường 12 + 6 = 18 km; tổng thời gian cả lúc nghỉ là 0,5 + 0,25 + 0,25 = 1 h. Tốc độ trung bình: 18 : 1 = 18 km/h. Minh nói đúng.","en":"15 min = 0.25 h. Total distance 12 + 6 = 18 km; total time including rest is 0.5 + 0.25 + 0.25 = 1 h. Average speed: 18 ÷ 1 = 18 km/h. Minh is right."}),
        q("p7-te-expr-tt5", "p7-trip-expression", 3,
          {"vi":"Ô tô chạy tốc độ v (m/s), thời gian phản ứng 0,8 s. Trên đường khô đoạn phanh dài d (m); sang đường ướt ma sát giảm khiến đoạn phanh dài gấp đôi như sơ đồ. Biểu thức quãng đường dừng trên đường ướt (m) là gì?","en":"A car moves at v (m/s) with 0.8 s reaction time. Dry braking takes d (m); lower wet friction doubles braking distance as shown. What is the wet stopping distance expression (m)?"},
          {"vi":"0,8v + 2d","en":"0.8v + 2d"},
          [{"vi":"1,6v + 2d","en":"1.6v + 2d","loi":{"vi":"Đường ướt giảm ma sát nên làm dài đoạn phanh, không làm thay đổi đoạn phản ứng.","en":"Wet roads lower friction and lengthen braking, not the reaction distance."}},
            {"vi":"2,8(v + d)","en":"2.8(v + d)","loi":{"vi":"Hai hạng tử chứa hai biến khác nhau là v và d nên không cộng gộp hệ số được.","en":"The two terms have different variables v and d, so their coefficients cannot combine."}},
            {"vi":"0,8v + d","en":"0.8v + d","loi":{"vi":"Biểu thức này mới là quãng đường dừng trên đường khô, chưa xét đoạn phanh trên đường ướt.","en":"This expression is for the dry road, before doubling braking on the wet road."}}],
          {"vi":"Đoạn phản ứng vẫn là 0,8v (m) vì đường ướt không đổi phản ứng. Đường ướt giảm ma sát nên đoạn phanh là 2d (m). Tổng quãng đường dừng: 0,8v + 2d (m).","en":"Reaction distance stays 0.8v (m). Lower wet friction makes braking 2d (m). Total wet stopping distance: 0.8v + 2d (m)."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường ướt","en":"Wet road"},"chang":[{"vi":"0,8 s đầu","en":"First 0.8 s"},{"vi":"Phanh 2d","en":"Brake 2d"}]}],"alt":{"vi":"Sơ đồ đường ướt gồm hai chặng: phản ứng 0,8 giây nối tiếp phanh 2d.","en":"Wet road diagram with two stages: 0.8 s reaction followed by 2d braking."}}),
        q("p7-te-expr-tt6", "p7-trip-expression", 1,
          {"vi":"Sóng âm đi trong nước (1 500 m/s) suốt t giây rồi đi trong không khí (340 m/s) suốt 2t giây. Tuấn viết biểu thức tổng quãng đường (m) qua ba bước. Tuấn làm sai ở bước nào?","en":"Sound travels in water (1 500 m/s) for t seconds, then in air (340 m/s) for 2t seconds. Tuan writes the total distance expression (m) in three steps. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử thay t = 1 giây vào từng bước rồi so với quãng đường âm đi trong nước và không khí.","en":"Try plugging t = 1 second into each step and check the distance in water and air."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử thay t = 1 giây để xem âm đi trong không khí 2 giây được bao nhiêu mét.","en":"Try t = 1 second to see how far sound travels in air during 2 seconds."}},
            {"vi":"Cả ba bước đều đúng","en":"All three steps are right","loi":{"vi":"Thử thay t = 1 giây rồi cộng kết quả hai chặng đầu xem có khớp kết quả cuối không.","en":"Plug in t = 1 second and add the first two stages to compare with the last step."}}],
          {"vi":"Chặng 1 dài 1 500t và chặng 2 dài 680t. Khi thu gọn phải cộng hai hệ số 1 500 + 680 = 2 180t, nhưng Bước 3 lại cộng với 340 nên sai.","en":"Stage 1 is 1 500t and Stage 2 is 680t. Combining like terms gives 1 500 + 680 = 2 180t, so Step 3 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Trong nước đi 1 500t","en":"S1: In water: 1 500t"},{"vi":"B2: Trong khí 340·2t = 680t","en":"S2: In air: 340·2t = 680t"},{"vi":"B3: Tổng (1 500+340)t = 1 840t","en":"S3: Total (1 500+340)t = 1 840t"}],"alt":{"vi":"Dãy ba bước: B1 trong nước 1 500t; B2 trong khí 340 nhân 2t bằng 680t; B3 tổng bằng 1 840t.","en":"Three steps: S1 in water 1 500t; S2 in air 340 times 2t equals 680t; S3 total equals 1 840t."}}),
        q("p7-te-value-tt5", "p7-trip-expression", 1,
          {"vi":"Chuyến đi gồm hai chặng như bảng: đạp xe v = 15 km/h trong 24 phút, rồi đi xe buýt w = 10 m/s trong 15 phút. Tổng quãng đường cả chuyến là bao nhiêu ki-lô-mét?","en":"A two-stage trip is shown in the table: cycling at v = 15 km/h for 24 min, then bus at w = 10 m/s for 15 min. What is the total distance in kilometres?"},
          {"vi":"15 km","en":"15 km"},
          [{"vi":"8,5 km","en":"8.5 km","loi":{"vi":"Cách này dùng trực tiếp 10 m/s như km/h mà chưa đổi đơn vị tốc độ chặng xe buýt.","en":"This uses 10 m/s as if it were km/h without converting the bus speed."}},
            {"vi":"9 km","en":"9 km","loi":{"vi":"Thử nghĩ xem 24 phút là hơn hay kém nửa giờ, rồi so với số giờ đã dùng.","en":"Is 24 minutes more or less than half an hour? Compare that with the hours you used."}},
            {"vi":"510 km","en":"510 km","loi":{"vi":"Cách này nhân thẳng số phút với tốc độ km/h mà quên đổi phút sang giờ.","en":"This multiplies minutes directly by km/h without converting minutes to hours."}}],
          {"vi":"Đổi 24 phút = 0,4 h; 15 phút = 0,25 h; 10 m/s = 10 · 3,6 = 36 km/h. Tổng quãng đường: 15 · 0,4 + 36 · 0,25 = 6 + 9 = 15 km.","en":"Convert 24 min = 0.4 h; 15 min = 0.25 h; 10 m/s = 10 · 3.6 = 36 km/h. Total distance: 15 · 0.4 + 36 · 0.25 = 6 + 9 = 15 km."},
          {"loai":"bang","cot":[{"vi":"Chặng","en":"Stage"},{"vi":"Tốc độ","en":"Speed"},{"vi":"Thời gian","en":"Time"}],"hang":[[{"vi":"Xe đạp","en":"Bike"},{"vi":"15 km/h","en":"15 km/h"},{"vi":"24 phút","en":"24 min"}],[{"vi":"Xe buýt","en":"Bus"},{"vi":"10 m/s","en":"10 m/s"},{"vi":"15 phút","en":"15 min"}]],"alt":{"vi":"Bảng hai chặng: xe đạp 15 km/h trong 24 phút; xe buýt 10 m/s trong 15 phút.","en":"Table of two stages: bike 15 km/h for 24 min; bus 10 m/s for 15 min."}}),
        q("p7-te-value-tt6", "p7-trip-expression", 3,
          {"vi":"Bảng ghi bốn tuyến đi gồm chặng 1 (30 phút) và chặng 2 (30 phút) với các tốc độ. Tuyến nào dài hơn 20 km và có tốc độ trung bình không vượt quá 25 km/h?","en":"The table lists four routes with two 30-minute stages each. Which route is longer than 20 km and has an average speed of at most 25 km/h?"},
          {"vi":"Tuyến C","en":"Route C"},
          [{"vi":"Tuyến A","en":"Route A","loi":{"vi":"Đổi 5 m/s sang km/h rồi tính tổng quãng đường trong 1 giờ xem có lớn hơn 20 km không.","en":"Convert 5 m/s to km/h and check if total distance in 1 hour exceeds 20 km."}},
            {"vi":"Tuyến B","en":"Route B","loi":{"vi":"Tuyến này dài hơn 20 km, nhưng hãy kiểm tra xem tốc độ trung bình có vượt 25 km/h không.","en":"This route exceeds 20 km, so check whether its average speed stays within 25 km/h."}},
            {"vi":"Tuyến D","en":"Route D","loi":{"vi":"Thử tính lại quãng đường cả hai chặng sau khi đổi 5 m/s ra km/h.","en":"Recalculate total distance for both stages after converting 5 m/s to km/h."}}],
          {"vi":"Tổng thời gian mỗi tuyến là 0,5 + 0,5 = 1 h; 5 m/s = 18 km/h, 10 m/s = 36 km/h. Tuyến A: 15 km; B: 26 km (vượt 25 km/h); C: 0,5·12 + 0,5·36 = 24 km (24 km/h, đạt); D: 18 km.","en":"Total time is 1 h; 5 m/s = 18 km/h, 10 m/s = 36 km/h. A: 15 km; B: 26 km (over 25 km/h); C: 6 + 18 = 24 km (24 km/h, fits); D: 18 km."},
          {"loai":"bang","cot":[{"vi":"Tuyến","en":"Route"},{"vi":"Chặng 1","en":"Stage 1"},{"vi":"Chặng 2","en":"Stage 2"}],"hang":[[{"vi":"Tuyến A","en":"Route A"},{"vi":"12 km/h","en":"12 km/h"},{"vi":"5 m/s","en":"5 m/s"}],[{"vi":"Tuyến B","en":"Route B"},{"vi":"16 km/h","en":"16 km/h"},{"vi":"10 m/s","en":"10 m/s"}],[{"vi":"Tuyến C","en":"Route C"},{"vi":"12 km/h","en":"12 km/h"},{"vi":"10 m/s","en":"10 m/s"}],[{"vi":"Tuyến D","en":"Route D"},{"vi":"18 km/h","en":"18 km/h"},{"vi":"5 m/s","en":"5 m/s"}]],"alt":{"vi":"Bảng bốn tuyến mỗi chặng 30 phút: A 12 km/h và 5 m/s; B 16 km/h và 10 m/s; C 12 km/h và 10 m/s; D 18 km/h và 5 m/s.","en":"Table of four routes, 30 min per stage: A 12 km/h & 5 m/s; B 16 km/h & 10 m/s; C 12 km/h & 10 m/s; D 18 km/h & 5 m/s."}}),
        q("p7-road-safety-tt5", "p7-braking", 0,
          {"vi":"Đồ thị quãng đường – thời gian cho biết chuyển động đều của một ô tô trước khi gặp vật cản cách 32 m. Người lái mất 1,2 s phản ứng rồi phanh thêm 15 m. Xe có dừng kịp không?","en":"The distance-time graph shows a car's steady motion before an obstacle 32 m ahead. With 1.2 s reaction and 15 m braking, does the car stop in time?"},
          {"vi":"Kịp, dừng ở 29,4 m nên còn cách vật cản 2,6 m","en":"Yes, stops in 29.4 m with 2.6 m to spare"},
          [{"vi":"Kịp, dừng ở 27 m nên còn cách vật cản 5 m","en":"Yes, stops in 27 m with 5 m to spare","loi":{"vi":"Số này mới tính đoạn phản ứng trong 1 s; hãy kiểm tra lại thời gian phản ứng là 1,2 s.","en":"This uses 1 s reaction time; recheck the given 1.2 s reaction time."}},
            {"vi":"Không kịp, vì quãng đường dừng xe dài tới 33 m","en":"No, because stopping distance reaches 33 m","loi":{"vi":"Đọc lại tốc độ 1 s trên đồ thị rồi nhân với 1,2 s trước khi cộng đoạn phanh.","en":"Read the 1-second speed from the graph and multiply by 1.2 s before adding braking."}},
            {"vi":"Kịp, vì chỉ cần quãng đường phanh 15 m nhỏ hơn 32 m","en":"Yes, since 15 m braking alone is less than 32 m","loi":{"vi":"Cần tính cả quãng đường phản ứng khi xe chưa phanh rồi mới so với 32 m.","en":"Include the reaction distance before braking when comparing against 32 m."}}],
          {"vi":"Từ đồ thị, v = 48 : 4 = 12 m/s. Đoạn phản ứng: 12 · 1,2 = 14,4 m. Tổng quãng đường dừng: 14,4 + 15 = 29,4 m nhỏ hơn 32 m, nên xe dừng kịp và còn cách 2,6 m.","en":"From the graph, v = 48 ÷ 4 = 12 m/s. Reaction: 12 · 1.2 = 14.4 m. Total: 14.4 + 15 = 29.4 m under 32 m, stopping with 2.6 m to spare."},
          {"loai":"gap","donVi":{"vi":"m","en":"m"},"vach":6,"diem":[{"so":0,"nhan":{"vi":"0s","en":"0s"}},{"so":12,"nhan":{"vi":"1s","en":"1s"}},{"so":24,"nhan":{"vi":"2s","en":"2s"}},{"so":36,"nhan":{"vi":"3s","en":"3s"}},{"so":48,"nhan":{"vi":"4s","en":"4s"}}],"alt":{"vi":"Biểu đồ đoạn thẳng đơn vị m, mỗi vạch 6: tại 0s là 0, 1s là 12, 2s là 24, 3s là 36, 4s là 48.","en":"Line graph in metres, 6 per tick: 0s is 0, 1s is 12, 2s is 24, 3s is 36, 4s is 48."}}),
        q("p7-road-safety-tt6", "p7-braking", 2,
          {"vi":"Bảng ghi bốn tình huống xe chạy trên đường mưa ướt. Tình huống nào đảm bảo cả độ bám ma sát tốt hơn lẫn khoảng cách an toàn hợp lí?","en":"The table shows four wet-road driving situations. Which situation ensures both better tyre friction grip and safer stopping distance?"},
          {"vi":"Xe 3","en":"Car 3"},
          [{"vi":"Xe 1","en":"Car 1","loi":{"vi":"Kiểm tra lại cột lốp xe xem lốp mòn nhẵn có đẩy nước thoát ra dưới lốp được không.","en":"Check the tyres column to see if worn smooth tyres can clear water."}},
            {"vi":"Xe 2","en":"Car 2","loi":{"vi":"Dù lốp tốt, chạy nhanh và bám sát trên đường ướt vẫn không đủ khoảng cách dừng.","en":"Even with good tyres, driving fast and close on wet roads leaves too little stopping room."}},
            {"vi":"Xe 4","en":"Car 4","loi":{"vi":"Tình huống này đồng thời thiếu ma sát thoát nước và thiếu khoảng cách an toàn.","en":"This situation lacks both water-clearing tread grip and safe distance."}}],
          {"vi":"Trên đường ướt, lốp có rãnh sâu giúp thoát nước giữ ma sát tốt, đồng thời đi chậm và giữ khoảng cách xa giúp đủ quãng đường dừng xe. Chỉ Xe 3 đạt cả hai.","en":"On wet roads, deep tread clears water for friction while driving slow and keeping distance gives safe stopping room. Only Car 3 meets both."},
          {"loai":"bang","cot":[{"vi":"Xe","en":"Car"},{"vi":"Lốp xe","en":"Tyres"},{"vi":"Cách lái","en":"Driving"}],"hang":[[{"vi":"Xe 1","en":"Car 1"},{"vi":"Mòn nhẵn","en":"Worn smooth"},{"vi":"Chậm, xa","en":"Slow, far"}],[{"vi":"Xe 2","en":"Car 2"},{"vi":"Rãnh sâu","en":"Deep tread"},{"vi":"Nhanh, sát","en":"Fast, close"}],[{"vi":"Xe 3","en":"Car 3"},{"vi":"Rãnh sâu","en":"Deep tread"},{"vi":"Chậm, xa","en":"Slow, far"}],[{"vi":"Xe 4","en":"Car 4"},{"vi":"Mòn nhẵn","en":"Worn smooth"},{"vi":"Nhanh, sát","en":"Fast, close"}]],"alt":{"vi":"Bảng bốn xe trên đường ướt: Xe 1 lốp mòn chậm xa; Xe 2 rãnh sâu nhanh sát; Xe 3 rãnh sâu chậm xa; Xe 4 lốp mòn nhanh sát.","en":"Table of four cars on wet road: Car 1 worn tyres slow far; Car 2 deep tread fast close; Car 3 deep tread slow far; Car 4 worn tyres fast close."}})
      ]
    },
    {
      id: "vatly7-kh-am-thanh", title: {"vi":"Vật lý 7 · Ghép hai bài: âm thanh, nhịp và tiếng ồn","en":"Physics 7 · Two lessons in one: sound, beat and noise"}, goal: GOAL,
      levels: [
        lv("p7-sound-travel", "Sự truyền âm", "How sound travels"),
        lv("p7-sound-pitch", "Độ cao và độ to của âm", "Pitch and loudness"),
        lv("p7-tp-scale", "Đổi BPM ra phách mỗi giây, thang s và thang ms", "BPM to beats per second, the s and ms scales"),
        lv("p7-tp-independent", "Nhịp BPM và tần số Hz độc lập nhau", "Tempo (BPM) and frequency (Hz) are independent"),
        lv("p7-echo", "Tiếng vang", "Echoes"),
        lv("p7-noise", "Chống ô nhiễm tiếng ồn", "Reducing noise"),
        lv("p7-nm-threshold", "So mức ồn với mốc so sánh 70 dB", "Comparing noise with a 70 dB comparison mark"),
        lv("p7-nm-graph", "Đọc biểu đồ tiếng ồn theo giờ", "Reading a noise-by-hour line graph")
      ],
      questions: [
        q("p7-sound-travel-tt5", "p7-sound", 2,
          {"vi":"Quan sát cơn dông từ xa, tia sáng chớp truyền thẳng tới mắt gần như tức thì, còn tiếng sấm (340 m/s) tới tai sau 4,5 s. Chỗ tia chớp cách người quan sát khoảng bao nhiêu mét?","en":"Watching a distant storm, lightning travels straight to the eye almost instantly, while thunder (340 m/s) arrives 4.5 s later. About how far away is the lightning?"},
          {"vi":"1 530 m","en":"1 530 m"},
          [{"vi":"765 m","en":"765 m","loi":{"vi":"Tiếng sấm chỉ đi một chiều từ chỗ chớp tới tai, không phải tiếng vang đi rồi quay về.","en":"Thunder travels one way from the lightning to your ear, not round-trip like an echo."}},
            {"vi":"3 060 m","en":"3 060 m","loi":{"vi":"Số này gấp đôi quãng đường một chiều; kiểm tra lại công thức s = v · t.","en":"This doubles the one-way distance; recheck s = v · t."}},
            {"vi":"1 360 m","en":"1 360 m","loi":{"vi":"Số này ứng với 4 s; cần tính thêm quãng đường âm đi trong 0,5 s còn lại.","en":"This matches 4 s; include the distance sound travels in the extra 0.5 s."}}],
          {"vi":"Ánh sáng truyền thẳng cực nhanh nên 4,5 s chính là thời gian âm đi một chiều tới tai. Khoảng cách: 340 · 4,5 = 1 530 m.","en":"Light arrives almost instantly, so 4.5 s is the one-way sound travel time. Distance: 340 · 4.5 = 1 530 m."}),
        q("p7-sound-travel-tt6", "p7-sound", 0,
          {"vi":"Nam nói: \"Ngoài vũ trụ chân không, phi hành gia vẫn nhìn thấy ánh đèn chớp của tàu bạn từ xa nhưng không nghe thấy tiếng còi của tàu đó.\" Nhận xét này đúng hay sai?","en":"Nam says: \"In the vacuum of space, an astronaut can see a distant ship's flashing light but cannot hear its horn.\" Is this claim right or wrong?"},
          {"vi":"Đúng, vì ánh sáng truyền qua chân không còn sóng âm thì không","en":"Right, because light travels through vacuum while sound cannot"},
          [{"vi":"Sai, vì cả ánh sáng lẫn âm thanh đều không truyền qua chân không","en":"Wrong, because neither light nor sound travels through vacuum","loi":{"vi":"Hãy nghĩ xem ánh sáng Mặt Trời đi qua khoảng không vũ trụ tới Trái Đất bằng cách nào.","en":"Think about how sunlight reaches Earth across the vacuum of space."}},
            {"vi":"Sai, vì tiếng còi đủ to vẫn truyền được qua chân không chậm hơn","en":"Wrong, because a loud horn still travels slowly through vacuum","loi":{"vi":"Sóng âm cần các hạt của môi trường rắn, lỏng hoặc khí để chuyền dao động.","en":"Sound waves require particles of a solid, liquid, or gas to pass vibrations."}},
            {"vi":"Đúng, vì ánh sáng bị phản xạ còn âm thanh bị Mặt Trăng hút hết","en":"Right, because light reflects while the Moon absorbs all sound","loi":{"vi":"Lí do không nghe thấy là chân không không có môi trường truyền dao động, không phải bị hút.","en":"Silence in space is due to having no medium for vibrations, not absorption."}}],
          {"vi":"Ánh sáng truyền thẳng được qua chân không nên thấy đèn chớp; sóng âm cần môi trường vật chất để lan truyền nên không đi qua được chân không. Nam nói đúng.","en":"Light travels through vacuum so the flash is visible; sound needs matter to travel so the horn is silent. Nam is right."}),
        q("p7-sound-pitch-tt5", "p7-sound", 3,
          {"vi":"Bảng ghi số liệu hai đoạn nhạc. Đoạn nào có nốt nhạc cao (bổng) hơn và tần số nốt đó bằng bao nhiêu Hz?","en":"The table lists data for two music clips. Which clip has the higher-pitched note, and what is its frequency in Hz?"},
          {"vi":"Đoạn 1, tần số 420 Hz","en":"Clip 1, frequency 420 Hz"},
          [{"vi":"Đoạn 2, tần số 320 Hz","en":"Clip 2, frequency 320 Hz","loi":{"vi":"Nhịp BPM nhanh hơn không làm nốt bổng hơn; hãy so hai tần số tính ra theo Hz.","en":"A faster BPM does not make a note higher; compare the calculated frequencies in Hz."}},
            {"vi":"Đoạn 2, tần số 960 Hz","en":"Clip 2, frequency 960 Hz","loi":{"vi":"Tần số là số dao động trong 1 giây, cần chia tổng dao động cho số giây đo.","en":"Frequency is vibrations per 1 second, so divide total vibrations by the time in seconds."}},
            {"vi":"Đoạn 1, tần số 840 Hz","en":"Clip 1, frequency 840 Hz","loi":{"vi":"840 là số dao động trong 2 giây, chưa tính về 1 giây để ra đơn vị Hz.","en":"840 is the count over 2 seconds, not yet reduced to 1 second for Hz."}}],
          {"vi":"Đoạn 1 có f₁ = 840 : 2 = 420 Hz; Đoạn 2 có f₂ = 960 : 3 = 320 Hz. Độ cao phụ thuộc tần số chứ không phụ thuộc BPM, nên Đoạn 1 bổng hơn với 420 Hz.","en":"Clip 1 has f₁ = 840 ÷ 2 = 420 Hz; Clip 2 has f₂ = 960 ÷ 3 = 320 Hz. Pitch depends on Hz, not BPM, so Clip 1 is higher at 420 Hz."},
          {"loai":"bang","cot":[{"vi":"Đoạn","en":"Clip"},{"vi":"Nhịp","en":"Tempo"},{"vi":"Dao động","en":"Vibrations"}],"hang":[[{"vi":"Đoạn 1","en":"Clip 1"},{"vi":"90 BPM","en":"90 BPM"},{"vi":"840 / 2 s","en":"840 / 2 s"}],[{"vi":"Đoạn 2","en":"Clip 2"},{"vi":"150 BPM","en":"150 BPM"},{"vi":"960 / 3 s","en":"960 / 3 s"}]],"alt":{"vi":"Bảng hai đoạn nhạc: Đoạn 1 nhịp 90 BPM, 840 dao động trong 2 s; Đoạn 2 nhịp 150 BPM, 960 dao động trong 3 s.","en":"Table of two clips: Clip 1 at 90 BPM, 840 vibrations in 2 s; Clip 2 at 150 BPM, 960 vibrations in 3 s."}}),
        q("p7-sound-pitch-tt6", "p7-sound", 1,
          {"vi":"Thấy máy đo tiếng ồn sân trường tăng từ 55 dB lên 75 dB (vượt mốc 70 dB), Lan kết luận tần số âm ở sân trường đã tăng lên cao hơn trước. Lan nói đúng hay sai?","en":"Seeing the schoolyard noise meter jump from 55 dB to 75 dB (above 70 dB), Lan concludes the sound frequency increased. Is Lan right or wrong?"},
          {"vi":"Sai, số dB tăng cho biết biên độ và độ to tăng, không phải tần số","en":"Wrong, higher dB means greater amplitude and loudness, not frequency"},
          [{"vi":"Đúng, vì mức dB vượt mốc 70 dB nghĩa là âm trở nên bổng hơn","en":"Right, because exceeding 70 dB means the sound became higher-pitched","loi":{"vi":"Phân biệt lại hai đại lượng: đơn vị dB đo độ to hay đo độ cao của âm?","en":"Review the two properties: does dB measure loudness or pitch?"}},
            {"vi":"Đúng, vì biên độ dao động càng lớn thì tần số cũng tăng theo","en":"Right, because larger amplitude always increases frequency too","loi":{"vi":"Biên độ (độ to) và tần số (độ cao) là hai đại lượng độc lập với nhau.","en":"Amplitude (loudness) and frequency (pitch) are independent properties."}},
            {"vi":"Sai, vì 75 dB tăng lên chứng tỏ tốc độ truyền âm tăng nhanh hơn","en":"Wrong, because rising to 75 dB proves sound travels faster","loi":{"vi":"Trong cùng không khí, âm to hay nhỏ đều truyền cùng tốc độ; dB chỉ đo độ to.","en":"In the same air, loud and soft sounds travel at the same speed; dB measures loudness."}}],
          {"vi":"Đơn vị dB đo độ to của âm (gắn với biên độ dao động), còn độ cao gắn với tần số (Hz). Mức ồn từ 55 dB lên 75 dB chỉ cho thấy âm to hơn, không suy ra tần số tăng.","en":"Decibels measure loudness (amplitude), while pitch depends on frequency (Hz). Rising from 55 dB to 75 dB shows louder sound, not higher frequency."}),
        q("p7-tp-scale-tt5", "p7-tempo-pitch", 1,
          {"vi":"Trong phòng tập nhạc, trống gõ đều nhịp 90 BPM trong khi dây đàn dao động 1 800 lần trong 6 s. Trong 1 giây, số dao động của dây đàn gấp mấy lần số phách trống?","en":"In music practice, drums keep a steady 90 BPM beat while a string vibrates 1 800 times in 6 s. Per second, how many times more string vibrations are there than drum beats?"},
          {"vi":"200 lần","en":"200 times"},
          [{"vi":"20 lần","en":"20 times","loi":{"vi":"Cách này lấy thẳng số dao động trong 6 s chia cho 90 BPM mà chưa đưa cả hai về 1 giây.","en":"This divides 6-second vibrations by 90 BPM without converting both to per-second rates."}},
            {"vi":"1 200 lần","en":"1 200 times","loi":{"vi":"Đã đổi 90 BPM về phách/giây nhưng chưa chia 1 800 dao động cho 6 giây.","en":"90 BPM was converted to beats/s, but 1 800 vibrations was not divided by 6 s."}},
            {"vi":"100 lần","en":"100 times","loi":{"vi":"Kiểm tra lại phép đổi 90 BPM sang phách/giây (chia 60) rồi tính lại tỉ số.","en":"Recheck converting 90 BPM to beats per second (divide by 60) and recompute the ratio."}}],
          {"vi":"Nhịp trống: 90 : 60 = 1,5 phách/s. Tần số dây đàn: 1 800 : 6 = 300 dao động/s (300 Hz). Tỉ số mỗi giây: 300 : 1,5 = 200 lần.","en":"Drum rate: 90 ÷ 60 = 1.5 beats/s. String frequency: 1 800 ÷ 6 = 300 vibrations/s. Ratio per second: 300 ÷ 1.5 = 200 times."}),
        q("p7-tp-scale-tt6", "p7-tempo-pitch", 3,
          {"vi":"Minh tính số phách mà máy đếm nhịp 150 BPM gõ trong 12 giây bằng dãy ba bước. Bước nào trong cách tính của Minh bị sai?","en":"Minh finds how many beats a 150 BPM metronome ticks in 12 seconds in three steps. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử kiểm tra 12 giây là bao nhiêu phần của 60 giây, rồi ước lượng số phách trong thời gian ngắn hơn 1 phút.","en":"Check what fraction 12 s is of 60 s, then estimate if beats in under a minute should be fewer than 150."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Ước lượng xem trong 12 giây (ít hơn 1 phút) số phách phải ít hơn hay nhiều hơn 150 phách.","en":"Estimate whether 12 seconds (less than 1 minute) should have fewer or more than 150 beats."}},
            {"vi":"Cả ba bước đều đúng","en":"All three steps are right","loi":{"vi":"1 phút chỉ có 150 phách; thử đối chiếu xem 12 giây có thể tới 750 phách không.","en":"One full minute has 150 beats; check whether 12 seconds could possibly have 750 beats."}}],
          {"vi":"Đổi 12 s = 0,2 phút là đúng. Muốn tìm số phách phải nhân tốc độ nhịp với thời gian: 150 · 0,2 = 30 phách, không phải chia. Vậy Bước 2 sai.","en":"12 s = 0.2 min is right. Total beats equals rate times time: 150 · 0.2 = 30 beats, not dividing. So Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Đổi 12 giây = 0,2 phút","en":"S1: Convert 12 s = 0.2 min"},{"vi":"B2: 150 : 0,2 = 750 phách","en":"S2: 150 ÷ 0.2 = 750 beats"},{"vi":"B3: Kết luận có 750 phách","en":"S3: Conclude 750 beats"}],"alt":{"vi":"Dãy ba bước: B1 đổi 12 giây bằng 0,2 phút; B2 lấy 150 chia 0,2 bằng 750; B3 kết luận 750 phách.","en":"Three steps: S1 converts 12 s to 0.2 min; S2 divides 150 by 0.2 getting 750; S3 concludes 750 beats."}}),
        q("p7-tp-independent-tt5", "p7-tempo-pitch", 0,
          {"vi":"Mẫu gốc ở phòng tập có nhịp 80 BPM, nốt 300 Hz và mức to 58 dB. Nhìn bảng bốn lần thử, lần nào có nhịp nhanh hơn, âm to hơn nhưng độ cao giữ nguyên?","en":"The studio reference is 80 BPM, 300 Hz, and 58 dB. From the table, which trial has a faster beat and louder sound while keeping the same pitch?"},
          {"vi":"Lần 2","en":"Trial 2"},
          [{"vi":"Lần 1","en":"Trial 1","loi":{"vi":"Kiểm tra lại cột tần số Hz xem độ cao của lần thử này có giữ nguyên 300 Hz không.","en":"Check the Hz column to see if this trial keeps the pitch at 300 Hz."}},
            {"vi":"Lần 3","en":"Trial 3","loi":{"vi":"So sánh cột BPM của lần này với mẫu gốc 80 BPM xem nhịp nhanh hơn hay chậm hơn.","en":"Compare this trial's BPM against the 80 BPM reference to see if it is faster."}},
            {"vi":"Lần 4","en":"Trial 4","loi":{"vi":"So sánh cột độ to dB của lần này với mẫu gốc 58 dB xem âm to hơn hay nhỏ hơn.","en":"Compare this trial's dB against the 58 dB reference to see if it is louder."}}],
          {"vi":"Nhịp nhanh hơn 80 BPM, độ cao giữ nguyên 300 Hz và âm to hơn 58 dB. Chỉ Lần 2 (110 BPM, 300 Hz, 64 dB) đạt cả ba điều kiện.","en":"Faster than 80 BPM, same 300 Hz pitch, and louder than 58 dB. Only Trial 2 (110 BPM, 300 Hz, 64 dB) fits all three."},
          {"loai":"bang","cot":[{"vi":"Lần","en":"Trial"},{"vi":"Nhịp","en":"BPM"},{"vi":"Tần số","en":"Hz"},{"vi":"Độ to","en":"dB"}],"hang":[[{"vi":"Lần 1","en":"Trial 1"},"110","450","64"],[{"vi":"Lần 2","en":"Trial 2"},"110","300","64"],[{"vi":"Lần 3","en":"Trial 3"},"60","300","64"],[{"vi":"Lần 4","en":"Trial 4"},"110","300","52"]],"alt":{"vi":"Bảng bốn lần thử (BPM, Hz, dB): Lần 1: 110, 450, 64; Lần 2: 110, 300, 64; Lần 3: 60, 300, 64; Lần 4: 110, 300, 52.","en":"Table of four trials (BPM, Hz, dB): Trial 1: 110, 450, 64; Trial 2: 110, 300, 64; Trial 3: 60, 300, 64; Trial 4: 110, 300, 52."}}),
        q("p7-tp-independent-tt6", "p7-tempo-pitch", 2,
          {"vi":"Huy tăng nhịp máy gõ từ 60 BPM lên 120 BPM và giữ nguyên mức đo 64 dB, rồi nói tiếng gõ giờ đã vượt mốc so sánh 70 dB vì nhịp nhanh gấp đôi. Huy nói đúng hay sai?","en":"Huy raises a metronome from 60 BPM to 120 BPM while keeping loudness at 64 dB, claiming it now exceeds 70 dB because the beat doubled. Right or wrong?"},
          {"vi":"Sai, tăng BPM chỉ làm phách dày hơn chứ không tăng mức dB","en":"Wrong, raising BPM only crowds beats without raising dB"},
          [{"vi":"Đúng, vì nhịp tăng gấp đôi thì mức dB cũng tăng lên 128 dB","en":"Right, because doubling BPM also doubles loudness to 128 dB","loi":{"vi":"Tốc độ nhịp (BPM) không quyết định biên độ hay mức dB của từng tiếng gõ.","en":"Beat tempo (BPM) does not determine the amplitude or dB level of each tick."}},
            {"vi":"Đúng, vì nhịp nhanh hơn luôn làm biên độ dao động lớn hơn","en":"Right, because faster beats always increase vibration amplitude","loi":{"vi":"Biên độ phụ thuộc độ mạnh của mỗi lần gõ, không phụ thuộc gõ nhanh hay chậm.","en":"Amplitude depends on how hard each beat strikes, not how fast the tempo is."}},
            {"vi":"Sai, vì tăng BPM làm mức ồn giảm xuống một nửa còn 32 dB","en":"Wrong, because raising BPM cuts loudness in half to 32 dB","loi":{"vi":"Thay đổi nhịp BPM không làm tăng cũng không làm giảm mức dB của nguồn âm giữ nguyên độ mạnh.","en":"Changing BPM neither raises nor lowers dB when strike strength stays constant."}}],
          {"vi":"Nhịp BPM là tốc độ lặp phách theo thời gian, còn dB đo độ to (biên độ). Giữ nguyên độ mạnh gõ thì mức ồn vẫn là 64 dB, chưa vượt mốc 70 dB. Huy nói sai.","en":"BPM measures beat speed over time while dB measures loudness (amplitude). Keeping strike strength fixed leaves loudness at 64 dB, below 70 dB. Huy is wrong."}),
        q("p7-echo-tt5", "p7-sound-reflection", 2,
          {"vi":"Tàu đo độ sâu đáy biển bằng sóng sonar (1 500 m/s) ở hai vị trí như bảng. Đáy biển ở Vị trí B sâu hơn Vị trí A bao nhiêu mét?","en":"A ship measures seabed depth with sonar (1 500 m/s) at two spots as shown. How many metres deeper is Spot B than Spot A?"},
          {"vi":"300 m","en":"300 m"},
          [{"vi":"600 m","en":"600 m","loi":{"vi":"Số này là phần chênh lệch cả lượt đi và về của sóng âm, chưa chia đôi để ra độ sâu.","en":"This is the round-trip sound difference, before dividing by 2 for depth."}},
            {"vi":"750 m","en":"750 m","loi":{"vi":"Đây là tổng độ sâu tại Vị trí B; đề hỏi Vị trí B sâu hơn Vị trí A bao nhiêu mét.","en":"This is the full depth at Spot B; the question asks how much deeper Spot B is."}},
            {"vi":"68 m","en":"68 m","loi":{"vi":"Cách này dùng tốc độ âm trong không khí (340 m/s) thay vì tốc độ âm trong nước biển.","en":"This uses sound speed in air (340 m/s) instead of in seawater."}}],
          {"vi":"Tại Vị trí A: 1 500 · 0,6 : 2 = 450 m. Tại Vị trí B: t = 1,0 s nên 1 500 · 1,0 : 2 = 750 m. Chênh lệch: 750 − 450 = 300 m.","en":"Spot A: 1 500 · 0.6 ÷ 2 = 450 m. Spot B: t = 1.0 s so 1 500 · 1.0 ÷ 2 = 750 m. Difference: 750 − 450 = 300 m."},
          {"loai":"bang","cot":[{"vi":"Vị trí","en":"Spot"},{"vi":"Thời gian dội","en":"Echo time"}],"hang":[[{"vi":"Vị trí A","en":"Spot A"},{"vi":"t = 0,6 s","en":"t = 0.6 s"}],[{"vi":"Vị trí B","en":"Spot B"},{"vi":"t + 0,4 s","en":"t + 0.4 s"}]],"alt":{"vi":"Bảng hai vị trí đo sonar: Vị trí A mất t bằng 0,6 giây; Vị trí B mất t cộng 0,4 giây.","en":"Table of two sonar spots: Spot A takes t = 0.6 s; Spot B takes t + 0.4 s."}}),
        q("p7-echo-tt6", "p7-sound-reflection", 0,
          {"vi":"Đứng cách vách đá 68 m trong không khí (340 m/s), An vỗ tay và nghe tiếng vang sau 0,4 s. An nói nếu vỗ tay mạnh hơn gấp đôi thì tiếng vang nghe to hơn nhưng vẫn về sau đúng 0,4 s. An nói đúng hay sai?","en":"Standing 68 m from a cliff in air (340 m/s), An claps and hears an echo after 0.4 s. An says clapping twice as loud makes the echo louder but still arrive in 0.4 s. Right or wrong?"},
          {"vi":"Đúng, vì độ to không làm đổi tốc độ truyền âm trong không khí","en":"Right, because loudness does not change sound speed in air"},
          [{"vi":"Sai, vì tiếng vỗ tay to hơn đi nhanh hơn nên về sớm hơn","en":"Wrong, because a louder clap travels faster and returns sooner","loi":{"vi":"Nhớ lại xem tốc độ truyền âm phụ thuộc vào môi trường hay phụ thuộc vào độ to.","en":"Recall whether sound speed depends on the medium or on loudness."}},
            {"vi":"Sai, vì vỗ tay to hơn làm âm dội về chậm hơn thành 0,8 s","en":"Wrong, because a louder clap returns slower in 0.8 s","loi":{"vi":"Khoảng cách tới vách đá và môi trường không khí không đổi nên thời gian dội không đổi.","en":"With the same cliff distance and air medium, echo travel time stays unchanged."}},
            {"vi":"Sai, vì ở khoảng cách 68 m âm dội về quá sớm chưa tạo tiếng vang","en":"Wrong, because at 68 m the echo returns too soon to hear","loi":{"vi":"So sánh 0,4 s với mốc khoảng 1/15 s (tức 11 m) để xem đã nghe tiếng vang rõ chưa.","en":"Compare 0.4 s with the 1/15 s (about 11 m) threshold for hearing an echo."}}],
          {"vi":"Thời gian tiếng vang t = 2 · 68 : 340 = 0,4 s (lớn hơn 1/15 s). Trong cùng không khí, âm to hay nhỏ truyền cùng tốc độ 340 m/s nên thời gian vẫn là 0,4 s. An nói đúng.","en":"Echo time t = 2 · 68 ÷ 340 = 0.4 s (over 1/15 s). In the same air, louder sound travels at the same 340 m/s, so arrival stays 0.4 s. An is right."}),
        q("p7-noise-tt5", "p7-sound-reflection", 3,
          {"vi":"Biểu đồ đoạn thẳng ghi mức ồn (dB) trong phòng học sát đường lớn. Có mấy mốc giờ vượt mốc so sánh 70 dB, và cách nào chặn tiếng xe trên đường truyền hiệu quả nhất?","en":"The line graph shows noise (dB) in a roadside classroom. How many times exceed the 70 dB reference, and what best blocks traffic noise along its path?"},
          {"vi":"2 mốc; lắp cửa kính hai lớp kín và trồng hàng cây","en":"2 times; install sealed double-glazed windows and plant trees"},
          [{"vi":"2 mốc; dán mút xốp mỏng lên trần để chặn tiếng xe ngoài","en":"2 times; stick thin foam on the ceiling to block street noise","loi":{"vi":"Mút xốp chỉ giảm âm dội bên trong phòng chứ không chặn tốt tiếng ồn truyền từ ngoài vào.","en":"Foam mainly reduces indoor echo rather than blocking outside traffic noise."}},
            {"vi":"3 mốc; lắp cửa kính hai lớp kín và trồng hàng cây","en":"3 times; install sealed double-glazed windows and plant trees","loi":{"vi":"Đếm lại trên biểu đồ xem có đúng mấy điểm nằm cao hơn vạch 70 dB.","en":"Recount how many plotted points lie strictly above the 70 dB line."}},
            {"vi":"2 mốc; mở rộng cửa sổ để âm thanh bay thoát ra ngoài","en":"2 times; open all windows wide so sound escapes outside","loi":{"vi":"Mở cửa sổ sẽ làm tiếng xe ngoài đường truyền thẳng vào lớp ồn hơn nữa.","en":"Opening windows lets even more street traffic noise enter the classroom."}}],
          {"vi":"Có 2 mốc vượt 70 dB là 8h (75 dB) và 9h (80 dB). Để chặn tiếng xe trên đường truyền vào lớp, cần cửa kính hai lớp kín khít kết hợp hàng cây xanh.","en":"Two times exceed 70 dB: 8:00 (75 dB) and 9:00 (80 dB). Sealed double-glazed windows and trees best block street noise along its path."},
          {"loai":"gap","donVi":{"vi":"dB","en":"dB"},"vach":10,"diem":[{"so":50,"nhan":{"vi":"7h","en":"7h"}},{"so":75,"nhan":{"vi":"8h","en":"8h"}},{"so":80,"nhan":{"vi":"9h","en":"9h"}},{"so":60,"nhan":{"vi":"10h","en":"10h"}}],"alt":{"vi":"Biểu đồ đoạn thẳng đơn vị dB, mỗi vạch 10: 7h là 50, 8h là 75, 9h là 80, 10h là 60.","en":"Line graph in dB, 10 per tick: 7:00 is 50, 8:00 is 75, 9:00 is 80, 10:00 is 60."}}),
        q("p7-noise-tt6", "p7-sound-reflection", 1,
          {"vi":"Đặt tấm đệm cao su dưới chân máy giặt đang rung vừa tăng ma sát nghỉ giữ máy khỏi trượt vừa giảm dao động truyền qua sàn nhà xuống tầng dưới. Nhận xét này đúng hay sai?","en":"Placing rubber pads under a vibrating washing machine both increases static friction to stop sliding and reduces vibrations sent through the floor. Right or wrong?"},
          {"vi":"Đúng, đệm cao su vừa giúp bám sàn vừa giảm truyền âm","en":"Right, rubber pads both grip the floor and dampen sound"},
          [{"vi":"Sai, vì cao su mềm làm mất hết ma sát nên máy trượt nhanh hơn","en":"Wrong, because soft rubber removes friction and causes sliding","loi":{"vi":"Nhớ lại thí nghiệm lót thảm cao su dưới đáy bát trên bàn đá nhẵn có tác dụng gì.","en":"Recall how a rubber mat under a bowl on a smooth table affects static friction."}},
            {"vi":"Sai, vì sàn nhà là chất rắn nên không thể truyền dao động âm","en":"Wrong, because a solid floor cannot transmit sound vibrations","loi":{"vi":"Chất rắn truyền âm rất tốt; đệm cao su đàn hồi giúp cắt bớt dao động truyền xuống sàn.","en":"Solids transmit sound well; elastic rubber pads help isolate vibrations from the floor."}},
            {"vi":"Sai, vì chỉ cần sơn bóng nền gạch là máy vừa hết trượt vừa hết ồn","en":"Wrong, because painting tiles glossy stops both sliding and noise","loi":{"vi":"Mặt gạch bóng nhẵn làm giảm ma sát và phản xạ âm tốt, không giúp giảm trượt hay giảm ồn.","en":"Glossy tiles reduce friction and reflect sound strongly instead of helping."}}],
          {"vi":"Đệm cao su tăng ma sát nghỉ có lợi giữ máy giặt đứng yên, đồng thời hấp thụ bớt dao động tại nguồn và trên đường truyền xuống sàn rắn. Nhận xét đúng.","en":"Rubber pads increase helpful static friction to stop sliding and absorb vibrations before they travel through the solid floor. Right."}),
        q("p7-nm-threshold-tt5", "p7-noise-map", 1,
          {"vi":"Biểu đồ ghi mức ồn ở bốn phòng gần đường khi mở cửa. Đóng cửa kính làm mức ồn mỗi phòng giảm 15 dB. Khi đóng cửa, phòng nào vẫn vượt mốc so sánh 70 dB?","en":"The chart shows the noise level in four roadside rooms with windows open. Closing the glass windows lowers each room by 15 dB. With windows closed, which rooms are still above the 70 dB reference?"},
          {"vi":"Chỉ phòng A","en":"Only Room A"},
          [{"vi":"Phòng A và phòng C","en":"Rooms A and C","loi":{"vi":"Các phòng này vượt mốc lúc mở cửa. Thử viết mức ồn mới của từng phòng sau khi đóng cửa.","en":"These rooms are above the mark with windows open. Write the new level of each room with windows closed."}},
            {"vi":"Phòng A, phòng C và phòng D","en":"Rooms A, C and D","loi":{"vi":"Thử đọc lại chữ \"vượt\" xem mức đúng bằng 70 dB có tính không, và biểu đồ đo lúc nào.","en":"Does \"above\" include exactly 70 dB? And when was the chart measured?"}},
            {"vi":"Không phòng nào","en":"None of the rooms","loi":{"vi":"Thử lấy cột cao nhất rồi tính riêng mức ồn của phòng ấy khi đóng cửa.","en":"Take the tallest bar and work out that room’s level with windows closed."}}],
          {"vi":"Khi đóng cửa: A còn 90 − 15 = 75 dB, B còn 45 dB, C còn 65 dB, D còn 55 dB. Chỉ phòng A vượt 70 dB. Cửa kính chặn bớt âm trên đường truyền.","en":"With windows closed: A is 90 − 15 = 75 dB, B is 45 dB, C is 65 dB and D is 55 dB. Only Room A is above 70 dB. The glass blocks some of the sound on its way in."},
          {"loai":"cot","donVi":{"vi":"dB","en":"dB"},"vach":10,"cot":[{"so":90,"nhan":{"vi":"Phòng A","en":"Room A"}},{"so":60,"nhan":{"vi":"Phòng B","en":"Room B"}},{"so":80,"nhan":{"vi":"Phòng C","en":"Room C"}},{"so":70,"nhan":{"vi":"Phòng D","en":"Room D"}}],"alt":{"vi":"Biểu đồ cột mức ồn khi mở cửa: A 90 dB, B 60 dB, C 80 dB, D 70 dB.","en":"Noise with windows open: A 90 dB, B 60 dB, C 80 dB, D 70 dB."}}),
        q("p7-nm-threshold-tt6", "p7-noise-map", 3,
          {"vi":"Bảng ghi bốn điểm đo cùng lúc 9h gồm mức ồn (dB) và tần số chính (Hz). Điểm nào dưới mốc so sánh 70 dB và phát âm có độ cao (bổng) nhất trong các điểm dưới mốc?","en":"The table lists noise (dB) and main frequency (Hz) at four spots at 9:00. Which spot is below 70 dB and has the highest pitch among those below 70 dB?"},
          {"vi":"Điểm 3","en":"Spot 3"},
          [{"vi":"Điểm 1","en":"Spot 1","loi":{"vi":"Điểm này có tần số cao nhất nhưng hãy kiểm tra cột mức ồn với mốc 70 dB.","en":"This spot has the highest frequency, so check its noise column against 70 dB."}},
            {"vi":"Điểm 2","en":"Spot 2","loi":{"vi":"Điểm này dưới 70 dB, nhưng hãy so tần số của nó với các điểm dưới 70 dB khác.","en":"This spot is under 70 dB, so compare its frequency with the other spots under 70 dB."}},
            {"vi":"Điểm 4","en":"Spot 4","loi":{"vi":"Điểm này yên nhất nhưng độ cao (bổng) của âm phụ thuộc cột tần số Hz.","en":"This spot is quietest, yet pitch depends on the Hz frequency column."}}],
          {"vi":"Loại Điểm 1 vì 76 dB vượt 70 dB. Trong ba điểm dưới 70 dB (Điểm 2: 400 Hz, Điểm 3: 650 Hz, Điểm 4: 250 Hz), Điểm 3 có tần số lớn nhất nên bổng nhất.","en":"Exclude Spot 1 (76 dB above 70 dB). Among the spots below 70 dB (Spot 2: 400 Hz, Spot 3: 650 Hz, Spot 4: 250 Hz), Spot 3 has the highest pitch."},
          {"loai":"bang","cot":[{"vi":"Điểm","en":"Spot"},{"vi":"Mức ồn","en":"Noise"},{"vi":"Tần số","en":"Freq"}],"hang":[[{"vi":"Điểm 1","en":"Spot 1"},"76 dB","900 Hz"],[{"vi":"Điểm 2","en":"Spot 2"},"58 dB","400 Hz"],[{"vi":"Điểm 3","en":"Spot 3"},"64 dB","650 Hz"],[{"vi":"Điểm 4","en":"Spot 4"},"52 dB","250 Hz"]],"alt":{"vi":"Bảng bốn điểm đo: Điểm 1 là 76 dB và 900 Hz; Điểm 2 là 58 dB và 400 Hz; Điểm 3 là 64 dB và 650 Hz; Điểm 4 là 52 dB và 250 Hz.","en":"Table of four spots: Spot 1 is 76 dB, 900 Hz; Spot 2 is 58 dB, 400 Hz; Spot 3 is 64 dB, 650 Hz; Spot 4 is 52 dB, 250 Hz."}}),
        q("p7-nm-graph-tt5", "p7-noise-map", 0,
          {"vi":"Biểu đồ đoạn thẳng ghi mức tiếng ồn (dB) tại nhà ăn trường học. Từ 11h đến 12h, mức ồn tăng bao nhiêu dB và lúc 12h đại lượng nào của sóng âm đạt lớn nhất?","en":"The line graph shows cafeteria noise (dB). From 11:00 to 12:00, how many dB does noise rise, and which sound wave property peaks at 12:00?"},
          {"vi":"Tăng 20 dB; biên độ dao động đạt lớn nhất","en":"Rises 20 dB; vibration amplitude reaches its peak"},
          [{"vi":"Tăng 20 dB; tần số dao động đạt lớn nhất","en":"Rises 20 dB; vibration frequency reaches its peak","loi":{"vi":"Mức ồn dB phản ánh độ to gắn với biên độ, không quyết định tần số cao hay thấp.","en":"Decibels reflect loudness tied to amplitude, not frequency."}},
            {"vi":"Tăng 35 dB; biên độ dao động đạt lớn nhất","en":"Rises 35 dB; vibration amplitude reaches its peak","loi":{"vi":"35 dB là mức tăng từ 10h đến 12h; đề hỏi riêng đoạn từ 11h đến 12h.","en":"35 dB is the rise from 10:00 to 12:00; check only the 11:00 to 12:00 interval."}},
            {"vi":"Tăng 30 dB; tốc độ truyền âm đạt lớn nhất","en":"Rises 30 dB; sound travel speed reaches its peak","loi":{"vi":"Đọc lại hai điểm 11h và 12h; ngoài ra âm to hơn không đi nhanh hơn trong không khí.","en":"Recheck 11:00 and 12:00; also, louder sounds do not travel faster in air."}}],
          {"vi":"Từ 11h (65 dB) lên 12h (85 dB), mức ồn tăng 85 − 65 = 20 dB. Tại đỉnh 85 dB, âm to nhất nên biên độ dao động đạt lớn nhất.","en":"From 11:00 (65 dB) to 12:00 (85 dB), noise rises 85 − 65 = 20 dB. At the 85 dB peak, loudness and amplitude are greatest."},
          {"loai":"gap","donVi":{"vi":"dB","en":"dB"},"vach":10,"diem":[{"so":50,"nhan":{"vi":"10h","en":"10h"}},{"so":65,"nhan":{"vi":"11h","en":"11h"}},{"so":85,"nhan":{"vi":"12h","en":"12h"}},{"so":55,"nhan":{"vi":"13h","en":"13h"}}],"alt":{"vi":"Biểu đồ đoạn thẳng đơn vị dB, mỗi vạch 10: 10h là 50, 11h là 65, 12h là 85, 13h là 55.","en":"Line graph in dB, 10 per tick: 10:00 is 50, 11:00 is 65, 12:00 is 85, 13:00 is 55."}}),
        q("p7-nm-graph-tt6", "p7-noise-map", 2,
          {"vi":"Biểu đồ đoạn thẳng ghi mức ồn sân trường ở bốn mốc không cách đều. Bình nói đoạn 8h–10h tăng nhanh hơn mỗi giờ so với đoạn 7h–8h vì tăng tới 20 dB. Bình nói đúng hay sai?","en":"The line graph tracks schoolyard noise at uneven times. Binh says 8:00–10:00 rose faster per hour than 7:00–8:00 because it rose 20 dB. Right or wrong?"},
          {"vi":"Sai, cả hai đoạn đều tăng trung bình 10 dB mỗi giờ","en":"Wrong, both intervals average a 10 dB rise per hour"},
          [{"vi":"Đúng, vì mức tăng 20 dB lớn gấp đôi mức tăng 10 dB","en":"Right, because a 20 dB increase is double a 10 dB increase","loi":{"vi":"Cần chia mức tăng dB cho số giờ tương ứng của từng đoạn trước khi so tốc độ tăng.","en":"Divide each dB increase by its number of hours before comparing rates."}},
            {"vi":"Sai, vì đoạn 7h–8h tăng tới 15 dB mỗi giờ nên nhanh hơn","en":"Wrong, because 7:00–8:00 rises 15 dB per hour and is faster","loi":{"vi":"Đọc lại hai giá trị tại 7h và 8h trên biểu đồ rồi trừ lại cẩn thận.","en":"Recheck the plotted values at 7:00 and 8:00 and subtract again."}},
            {"vi":"Đúng, vì điểm 10h nằm cao nhất trên đồ thị với 85 dB","en":"Right, because 10:00 is the highest point at 85 dB","loi":{"vi":"Điểm cao nhất cho biết mức lớn nhất, không cho biết tốc độ tăng mỗi giờ nhanh hơn.","en":"The highest point shows the peak level, not a faster hourly rate of increase."}}],
          {"vi":"Đoạn 7h–8h (1 giờ) tăng 65 − 55 = 10 dB → 10 dB/giờ. Đoạn 8h–10h (2 giờ) tăng 85 − 65 = 20 dB → 20 : 2 = 10 dB/giờ. Hai đoạn tăng mỗi giờ bằng nhau nên Bình nói sai.","en":"7:00–8:00 (1 h) rises 10 dB → 10 dB/h. 8:00–10:00 (2 h) rises 20 dB → 20 ÷ 2 = 10 dB/h. Both rates are equal, so Binh is wrong."},
          {"loai":"gap","donVi":{"vi":"dB","en":"dB"},"vach":10,"diem":[{"so":55,"nhan":{"vi":"7h","en":"7h"}},{"so":65,"nhan":{"vi":"8h","en":"8h"}},{"so":85,"nhan":{"vi":"10h","en":"10h"}},{"so":70,"nhan":{"vi":"11h","en":"11h"}}],"alt":{"vi":"Biểu đồ đoạn thẳng đơn vị dB, mỗi vạch 10: 7h là 55, 8h là 65, 10h là 85, 11h là 70.","en":"Line graph in dB, 10 per tick: 7:00 is 55, 8:00 is 65, 10:00 is 85, 11:00 is 70."}})
      ]
    },
    {
      id: "vatly7-kh-anh-sang-guong", title: {"vi":"Vật lý 7 · Ghép hai bài: ánh sáng, bóng và gương","en":"Physics 7 · Two lessons in one: light, shadows and mirrors"}, goal: GOAL,
      levels: [
        lv("p7-light-beam", "Tia sáng và chùm sáng", "Light rays and beams"),
        lv("p7-shadow", "Vùng tối và vùng nửa tối", "Umbra and penumbra"),
        lv("p7-reflect-law", "Định luật phản xạ ánh sáng", "The law of reflection"),
        lv("p7-mirror", "Ảnh qua gương phẳng", "Images in a plane mirror"),
        lv("p7-ma-count", "Số ảnh qua hai gương ghép góc", "Images in two angled mirrors"),
        lv("p7-ma-flip", "Ảnh đảo hay không sau nhiều lần phản xạ", "Flipped or not after several reflections"),
        lv("p7-ps-path", "Đường tia qua kính tiềm vọng", "The ray path through a periscope"),
        lv("p7-ps-tilt", "Gương lệch x° thì tia lệch 2x°", "A mirror off by x° tilts the ray 2x°")
      ],
      questions: [
        q("p7-light-beam-tt5", "p7-light-shadow", 2,
          {"vi":"Dãy ba bước sau giải thích vì sao mắt con nhìn thấy trang giấy trắng dưới ánh đèn bàn. Bước nào trong dãy bị viết sai?","en":"This three-step sequence explains why your eye sees a white page under a desk lamp. Which step is wrong?"},
          {"vi":"Không bước nào sai","en":"No step is wrong"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy kiểm tra lại chiều truyền ánh sáng từ nguồn sáng (đèn) tới vật và cách ánh sáng truyền trong không khí.","en":"Recheck how light travels from a source (lamp) to an object in air."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Nhớ lại vì sao ta đọc được chữ trên giấy từ nhiều góc nhìn mà không bị soi gương.","en":"Recall why you can read paper from many angles without seeing a mirror image."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử nhớ lại trong phòng tối om ta có thấy giấy không để biết ánh sáng đi từ vật vào mắt hay ngược lại.","en":"Think about a pitch-dark room to check whether light goes from the page to the eye."}}],
          {"vi":"Cả ba bước đều đúng: ánh sáng đi thẳng từ nguồn tới trang giấy, mặt giấy gồ ghề phản xạ khuếch tán ra nhiều hướng, và một phần đi thẳng vào mắt giúp ta thấy trang giấy.","en":"All three steps are right: light travels straight from lamp to paper, rough paper reflects diffusely, and some rays travel straight into the eye."},
          {"loai":"day","o":[{"vi":"B1: Đèn chiếu thẳng tới giấy","en":"S1: Lamp shines straight to paper"},{"vi":"B2: Giấy nhám phản xạ khuếch tán","en":"S2: Rough paper reflects diffusely"},{"vi":"B3: Tia phản xạ đi vào mắt","en":"S3: Reflected rays enter the eye"}],"alt":{"vi":"Dãy ba bước: B1 đèn phát tia đi thẳng tới giấy; B2 giấy nhám phản xạ khuếch tán; B3 tia phản xạ đi thẳng vào mắt.","en":"Three steps: S1 lamp sends straight rays to paper; S2 rough paper reflects diffusely; S3 reflected rays go straight to eye."}}),
        q("p7-light-beam-tt6", "p7-light-shadow", 0,
          {"vi":"Minh nói: \"Dùng kính tiềm vọng hai gương phẳng nhìn trực tiếp lên Mặt Trời sẽ an toàn vì ánh sáng đã bị hai gương cản hết năng lượng.\" Minh nói đúng hay sai?","en":"Minh says: \"Looking straight at the Sun through a two-mirror periscope is safe because the two mirrors block all light energy.\" Right or wrong?"},
          {"vi":"Sai, ánh sáng Mặt Trời phản xạ qua hai gương vẫn cực mạnh, hại mắt","en":"Wrong, sunlight reflected by two mirrors stays intense and harms eyes"},
          [{"vi":"Đúng, vì mỗi gương phẳng hấp thụ toàn bộ năng lượng ánh sáng","en":"Right, because each flat mirror absorbs all light energy","loi":{"vi":"Gương phẳng phản xạ phần lớn ánh sáng tới chứ không hấp thụ hết năng lượng.","en":"Flat mirrors reflect most incoming light rather than absorbing all energy."}},
            {"vi":"Đúng, vì ánh sáng Mặt Trời chỉ mang năng lượng khi chiếu thẳng","en":"Right, because sunlight only carries energy when shining directly","loi":{"vi":"Ánh sáng vẫn mang năng lượng rất mạnh sau khi đổi hướng qua gương phẳng.","en":"Sunlight still carries intense energy even after reflecting off flat mirrors."}},
            {"vi":"Sai, nhưng chỉ cần nối thân kính tiềm vọng dài thêm là nhìn được","en":"Wrong, yet making the periscope tube longer makes it safe","loi":{"vi":"Kéo dài ống không làm giảm nguy hiểm; tuyệt đối không nhìn trực tiếp Mặt Trời qua kính tiềm vọng.","en":"A longer tube does not make it safe; never look at the Sun with a periscope."}}],
          {"vi":"Ánh sáng mang năng lượng lớn. Gương phẳng phản xạ phần lớn ánh sáng Mặt Trời tới mắt nên tuyệt đối không bao giờ dùng kính tiềm vọng nhìn vào Mặt Trời.","en":"Sunlight carries intense energy. Flat mirrors reflect most of it into the eye, so never point a periscope at the Sun."}),
        q("p7-shadow-tt5", "p7-light-shadow", 3,
          {"vi":"Một tấm bìa đục cao 16 cm đặt song song trước gương phẳng như bảng. Đèn chiếu tạo vùng tối sau bìa, còn nhìn vào gương thấy ảnh của bìa. Ảnh của tấm bìa cao bao nhiêu và cách tấm bìa bao nhiêu cm?","en":"An opaque 16 cm card stands parallel to a flat mirror as shown. A lamp casts a shadow behind it while the mirror forms its image. How tall is the image, and how far is it from the card?"},
          {"vi":"Cao 16 cm và cách tấm bìa 50 cm","en":"16 cm tall and 50 cm from the card"},
          [{"vi":"Cao 16 cm và cách tấm bìa 25 cm","en":"16 cm tall and 25 cm from the card","loi":{"vi":"25 cm là khoảng cách từ tấm bìa tới gương; ảnh nằm đối xứng phía sau gương.","en":"25 cm is from the card to the mirror; the image sits symmetrically behind the mirror."}},
            {"vi":"Cao 32 cm và cách tấm bìa 50 cm","en":"32 cm tall and 50 cm from the card","loi":{"vi":"Khoảng cách vật–ảnh gấp đôi vật–gương, nhưng chiều cao ảnh qua gương phẳng bằng bao nhiêu?","en":"Object-to-image distance doubles, but what happens to image height in a flat mirror?"}},
            {"vi":"Không có ảnh vì tấm bìa đục chặn ánh sáng tạo bóng phía sau","en":"No image forms because the opaque card casts a shadow","loi":{"vi":"Mặt trước của tấm bìa vẫn hắt ánh sáng tới gương phẳng để tạo ảnh ảo phía sau gương.","en":"The card's front surface still reflects light to the mirror to form a virtual image."}}],
          {"vi":"Tấm bìa đục chắn sáng tạo bóng phía sau nhưng mặt trước vẫn phản xạ ánh sáng tới gương. Ảnh qua gương phẳng cao bằng vật (16 cm) và cách tấm bìa 25 · 2 = 50 cm.","en":"The opaque card casts a shadow behind, while its front reflects light to the mirror. The flat-mirror image is 16 cm tall and 25 · 2 = 50 cm from the card."},
          {"loai":"bang","cot":[{"vi":"Thông số","en":"Detail"},{"vi":"Giá trị","en":"Value"}],"hang":[[{"vi":"Cao tấm bìa","en":"Card height"},"16 cm"],[{"vi":"Cách gương","en":"To mirror"},"25 cm"],[{"vi":"Tính chất bìa","en":"Opacity"},{"vi":"Vật đục","en":"Opaque"}]],"alt":{"vi":"Bảng thông số tấm bìa: cao 16 cm, cách gương 25 cm, là vật đục.","en":"Card table: height 16 cm, distance to mirror 25 cm, opaque."}}),
        q("p7-shadow-tt6", "p7-light-shadow", 1,
          {"vi":"Chiếu chùm sáng song song vào tấm gương phẳng và vào tấm bìa gỗ đục cùng kích thước: cả hai đều tạo vùng tối phía sau, nhưng gương phản xạ gọn một hướng còn bìa gỗ phản xạ khuếch tán. Nhận xét này đúng hay sai?","en":"Shining a parallel beam at a flat mirror and an equal opaque wooden board: both cast a dark region behind, yet the mirror reflects neatly in one direction while wood reflects diffusely. Right or wrong?"},
          {"vi":"Đúng, cả hai đều chắn sáng đi qua nhưng khác độ nhẵn mặt trước","en":"Right, both block light through while differing in surface smoothness"},
          [{"vi":"Sai, vì gương phẳng cho ánh sáng đi xuyên qua nên không có vùng tối","en":"Wrong, because a flat mirror lets light pass through with no shadow","loi":{"vi":"Gương phẳng có lớp tráng đục phía sau nên ánh sáng bị phản xạ lại, không xuyên qua được.","en":"A flat mirror has an opaque backing so light reflects back instead of passing through."}},
            {"vi":"Sai, vì tấm bìa gỗ đục hút hết toàn bộ ánh sáng, không phản xạ","en":"Wrong, because an opaque wooden board absorbs all light with no reflection","loi":{"vi":"Ta nhìn thấy tấm bìa gỗ chính vì mặt nó phản xạ khuếch tán một phần ánh sáng vào mắt.","en":"We see the wooden board precisely because its rough face diffusely reflects light."}},
            {"vi":"Sai, vì cả gương phẳng lẫn bìa gỗ đều tạo phản xạ gương như nhau","en":"Wrong, because both the mirror and wood produce mirror reflection","loi":{"vi":"So sánh độ nhẵn bề mặt của gương phẳng với bề mặt gồ ghề của gỗ.","en":"Compare the smooth surface of a flat mirror with the rough surface of wood."}}],
          {"vi":"Gương phẳng (có lớp tráng đục) và bìa gỗ đều chặn ánh sáng tạo vùng tối phía sau; mặt trước gương nhẵn tạo phản xạ gương còn mặt gỗ gồ ghề tạo phản xạ khuếch tán. Nhận xét đúng.","en":"Both a backed mirror and wood block light to cast a shadow behind; the smooth mirror gives specular reflection while rough wood gives diffuse reflection. Right."}),
        q("p7-reflect-law-tt5", "p7-reflection", 1,
          {"vi":"Trong một kính tiềm vọng, tia sáng nằm ngang chiếu tới gương trên M1 đặt nghiêng 42° so với phương ngang. Góc hợp bởi tia tới và tia phản xạ tại M1 bằng bao nhiêu độ?","en":"In a periscope, a horizontal ray hits top mirror M1 tilted at 42° to the horizontal. What is the angle between the incident and reflected rays at M1?"},
          {"vi":"96°","en":"96°"},
          [{"vi":"84°","en":"84°","loi":{"vi":"Cách này lấy 42° làm góc tới thay vì trừ khỏi 90° để tìm góc giữa tia tới và pháp tuyến.","en":"This treats 42° as the angle of incidence instead of subtracting from 90°."}},
            {"vi":"48°","en":"48°","loi":{"vi":"48° mới là góc tới i (bằng góc phản xạ i'); đề hỏi góc hợp bởi cả hai tia.","en":"48° is only the angle of incidence; the question asks for the angle between both rays."}},
            {"vi":"90°","en":"90°","loi":{"vi":"Góc giữa hai tia chỉ bằng 90° khi gương đặt đúng chuẩn 45°; ở đây gương nghiêng 42°.","en":"The angle between the rays is 90° only for a 45° mirror; here M1 is at 42°."}}],
          {"vi":"Gương nghiêng 42° so với tia tới ngang nên góc tới i = 90° − 42° = 48°. Theo định luật phản xạ, i' = i = 48°, nên góc giữa tia tới và tia phản xạ là 48° + 48° = 96°.","en":"The mirror makes 42° with the horizontal ray, so i = 90° − 42° = 48°. By reflection law i' = 48°, giving 48° + 48° = 96° between the two rays."}),
        q("p7-reflect-law-tt6", "p7-reflection", 3,
          {"vi":"Phóng to bề mặt tờ giấy trắng ta thấy lồi lõm (giống mô hình giải thích lực ma sát), khiến pháp tuyến mỗi chỗ một hướng nên ánh sáng phản xạ khuếch tán dù từng tia vẫn đúng định luật. Nhận xét này đúng hay sai?","en":"Zooming in on white paper reveals tiny bumps (like the friction model), tilting each normal differently so light reflects diffusely even though each ray obeys the reflection law. Right or wrong?"},
          {"vi":"Đúng, mặt gồ ghề làm pháp tuyến đổi hướng còn mỗi tia vẫn theo luật","en":"Right, bumps tilt each normal while every ray still obeys the law"},
          [{"vi":"Sai, vì phản xạ khuếch tán không tuân theo định luật phản xạ ánh sáng","en":"Wrong, because diffuse reflection breaks the law of reflection","loi":{"vi":"Nhớ lại thí nghiệm mặt gồ ghề: ngay tại điểm chạm, góc phản xạ vẫn bằng góc tới.","en":"Recall the rough-surface experiment: at each contact point, angle of reflection still equals incidence."}},
            {"vi":"Sai, vì tờ giấy trắng phẳng lì nên không có chỗ lồi lõm nào cả","en":"Wrong, because white paper is perfectly smooth with no bumps","loi":{"vi":"Nhìn bằng mắt thấy phẳng nhưng phóng to rất nhiều lần, mặt giấy vẫn gồ ghề vi mô.","en":"Paper looks smooth to the eye, yet magnified strongly it is microscopically rough."}},
            {"vi":"Sai, vì mặt giấy càng gồ ghề thì phản xạ gương càng rõ nét hơn","en":"Wrong, because rougher paper produces clearer mirror reflection","loi":{"vi":"Phản xạ gương chỉ xảy ra trên mặt rất nhẵn phẳng như gương soi hoặc mặt hồ lặng.","en":"Mirror reflection occurs only on very smooth surfaces like mirrors or still water."}}],
          {"vi":"Giống mô hình mặt gồ ghề ở bài Ma sát, bề mặt giấy phóng to lồi lõm làm các pháp tuyến không song song; mỗi tia vẫn có i' = i nhưng toả ra mọi hướng (khuếch tán). Nhận xét đúng.","en":"Like the rough-surface model in Friction, paper's tiny bumps tilt local normals differently; each ray obeys i' = i yet scatters diffusely. Right."}),
        q("p7-mirror-tt5", "p7-reflection", 0,
          {"vi":"Biểu đồ cột ghi khoảng cách ban đầu của ba xe đồ chơi tới gương phẳng. Xe C chạy thẳng lại gần gương với tốc độ 10 cm/s trong 4 s. Lúc sau, xe C cách ảnh của nó trong gương bao nhiêu cm?","en":"The bar chart shows starting distances of three toy cars from a flat mirror. Car C moves straight toward the mirror at 10 cm/s for 4 s. How far is Car C from its image afterward?"},
          {"vi":"200 cm","en":"200 cm"},
          [{"vi":"100 cm","en":"100 cm","loi":{"vi":"100 cm mới là khoảng cách từ xe C tới gương sau 4 s, chưa tính đoạn từ gương tới ảnh.","en":"100 cm is only from Car C to the mirror, before adding the distance behind the mirror."}},
            {"vi":"360 cm","en":"360 cm","loi":{"vi":"Xe chạy lại gần gương nên khoảng cách tới gương giảm đi, không cộng thêm 40 cm.","en":"Car C moves toward the mirror, so subtract 40 cm instead of adding it."}},
            {"vi":"240 cm","en":"240 cm","loi":{"vi":"Cả xe lẫn ảnh đều tiến lại gần gương 40 cm, nên khoảng cách xe–ảnh giảm đi gấp đôi 40 cm.","en":"Both car and image move 40 cm closer to the mirror, reducing their separation by 80 cm."}}],
          {"vi":"Trong 4 s, xe C đi được 10 · 4 = 40 cm, còn cách gương 140 − 40 = 100 cm. Ảnh đối xứng sau gương cũng cách gương 100 cm, nên xe C cách ảnh 100 · 2 = 200 cm.","en":"In 4 s, Car C moves 10 · 4 = 40 cm, leaving 140 − 40 = 100 cm to the mirror. Its image is 100 cm behind, so they are 100 · 2 = 200 cm apart."},
          {"loai":"cot","donVi":{"vi":"cm","en":"cm"},"vach":20,"cot":[{"so":60,"nhan":{"vi":"Xe A","en":"Car A"}},{"so":100,"nhan":{"vi":"Xe B","en":"Car B"}},{"so":140,"nhan":{"vi":"Xe C","en":"Car C"}}],"alt":{"vi":"Biểu đồ cột đơn vị cm, mỗi vạch 20: Xe A 60 cm, Xe B 100 cm, Xe C 140 cm.","en":"Bar chart in cm, 20 per tick: Car A 60 cm, Car B 100 cm, Car C 140 cm."}}),
        q("p7-mirror-tt6", "p7-reflection", 2,
          {"vi":"Chi đặt tấm thẻ chữ \"N\" cách một gương phẳng đơn 30 cm rồi lùi ra 60 cm. Chi nói ảnh trong gương lúc sau vừa xoay thành chữ xuôi vừa nhỏ đi một nửa. Chi nói đúng hay sai?","en":"Chi places a letter \"N\" card 30 cm from a single flat mirror, then moves it to 60 cm. She says the image turns normal (unflipped) and shrinks to half size. Right or wrong?"},
          {"vi":"Sai, qua một gương ảnh luôn đảo chiều và luôn lớn bằng vật","en":"Wrong, a single mirror always flips and keeps the same size"},
          [{"vi":"Đúng, vì lùi ra xa gấp đôi thì ảnh nhỏ đi một nửa và hết đảo","en":"Right, doubling distance halves image size and removes flipping","loi":{"vi":"Kiểm tra lại độ lớn ảnh qua gương phẳng và số lần phản xạ quyết định việc đảo chữ.","en":"Recheck flat-mirror image size and how the number of reflections controls flipping."}},
            {"vi":"Sai, ảnh nhỏ đi một nửa nhưng vẫn bị đảo chiều như cũ","en":"Wrong, the image shrinks to half size while staying flipped","loi":{"vi":"Ảnh qua gương phẳng có thay đổi kích thước thật khi vật ra xa gương không?","en":"Does a flat-mirror image's actual size change when the object moves further away?"}},
            {"vi":"Sai, ảnh vẫn lớn bằng vật nhưng đã xoay thành chữ xuôi","en":"Wrong, the image stays full size yet turns normal (unflipped)","loi":{"vi":"Chỉ khi phản xạ chẵn lần (như 2 gương) ảnh mới hết đảo; một gương đơn chỉ phản xạ 1 lần.","en":"Only an even number of reflections (like 2 mirrors) un-flips text; one mirror reflects once."}}],
          {"vi":"Với một gương phẳng đơn (1 lần phản xạ lẻ), ảnh luôn bị đảo trước–sau ở mọi khoảng cách và luôn có kích thước bằng vật thật. Vậy Chi sai cả hai ý.","en":"A single flat mirror (1 odd reflection) always flips front-to-back at any distance and always keeps image size equal to the object. Chi is wrong."}),
        q("p7-ma-count-tt5", "p7-mirror-angles", 2,
          {"vi":"Biểu đồ cột ghi số ảnh của một hạt cườm trong ba kính vạn hoa (mỗi kính có 360° : góc ghép là số chẵn). Ở Kính 2, một tia sáng đi song song với mặt gương kia rồi chiếu tới gương 1. Góc tới i tại gương 1 bằng bao nhiêu độ?","en":"The bar chart shows bead images in three kaleidoscopes (each has even 360° ÷ angle). In Scope 2, a ray parallel to one mirror hits Mirror 1. What is the angle of incidence i at Mirror 1?"},
          {"vi":"30°","en":"30°"},
          [{"vi":"60°","en":"60°","loi":{"vi":"60° là góc giữa tia tới và mặt gương 1, chưa phải góc tới đo từ pháp tuyến.","en":"60° is the angle with Mirror 1's surface, not measured from the normal."}},
            {"vi":"18°","en":"18°","loi":{"vi":"Khi tính góc ghép của Kính 2 từ số ảnh 5, nhớ cộng thêm 1 phần chứa hạt cườm thật.","en":"When finding Scope 2's mirror angle from 5 images, add 1 sector for the real bead."}},
            {"vi":"45°","en":"45°","loi":{"vi":"Góc 45° là góc ghép của Kính 3 (7 ảnh); hãy đọc lại đúng cột Kính 2.","en":"45° is Scope 3's angle (7 images); recheck the bar for Scope 2."}}],
          {"vi":"Kính 2 có 5 ảnh nên có 5 + 1 = 6 phần quạt, góc ghép θ = 360° : 6 = 60°. Tia song song gương 2 tạo với mặt gương 1 góc 60°, nên góc tới i = 90° − 60° = 30°.","en":"Scope 2 has 5 + 1 = 6 sectors, so θ = 360° ÷ 6 = 60°. A ray parallel to Mirror 2 makes 60° with Mirror 1, so i = 90° − 60° = 30°."},
          {"loai":"cot","donVi":{"vi":"ảnh","en":"images"},"vach":1,"cot":[{"so":3,"nhan":{"vi":"Kính 1","en":"Scope 1"}},{"so":5,"nhan":{"vi":"Kính 2","en":"Scope 2"}},{"so":7,"nhan":{"vi":"Kính 3","en":"Scope 3"}}],"alt":{"vi":"Biểu đồ cột đơn vị ảnh, mỗi vạch 1: Kính 1 có 3 ảnh, Kính 2 có 5 ảnh, Kính 3 có 7 ảnh.","en":"Bar chart in images, 1 per tick: Scope 1 has 3, Scope 2 has 5, Scope 3 has 7."}}),
        q("p7-ma-count-tt6", "p7-mirror-angles", 0,
          {"vi":"Bảng ghi bốn cách ghép hai gương phẳng quanh một viên bi cao 2 cm. Cách ghép nào luôn tạo đúng 5 ảnh ở mọi vị trí đặt bi và mỗi ảnh đều cao 2 cm?","en":"The table lists four mirror-angle setups around a 2 cm marble. Which setup always creates exactly 5 images regardless of marble position, each 2 cm tall?"},
          {"vi":"Mẫu 3","en":"Setup 3"},
          [{"vi":"Mẫu 2","en":"Setup 2","loi":{"vi":"Thương 360° : 72° = 5 là số lẻ nên số ảnh đổi theo vị trí bi và chưa trừ 1 vật thật.","en":"360° ÷ 72° = 5 is odd so image count varies by position, and 1 sector holds the real marble."}},
            {"vi":"Mẫu 1","en":"Setup 1","loi":{"vi":"Thương bằng 3 là số lẻ và chỉ tạo 2 hoặc 3 ảnh, không đạt 5 ảnh cố định.","en":"Quotient 3 is odd and gives only 2 or 3 images, not 5 fixed images."}},
            {"vi":"Mẫu 4","en":"Setup 4","loi":{"vi":"Thương bằng 8 là số chẵn nên tạo cố định mấy ảnh sau khi trừ 1 phần chứa bi thật?","en":"Quotient 8 is even; how many images remain after subtracting 1 for the real marble?"}}],
          {"vi":"Mẫu 3 có 360° : 60° = 6 (số chẵn) nên luôn tạo 6 − 1 = 5 ảnh ở mọi vị trí; các ảnh tạo bởi gương phẳng đều có chiều cao bằng viên bi là 2 cm.","en":"Setup 3 has 360° ÷ 60° = 6 (even), always giving 6 − 1 = 5 images; every flat-mirror image stays 2 cm tall."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Setup"},{"vi":"Góc ghép","en":"Angle"},{"vi":"360° : góc","en":"360° ÷ angle"}],"hang":[[{"vi":"Mẫu 1","en":"Setup 1"},"120°","3"],[{"vi":"Mẫu 2","en":"Setup 2"},"72°","5"],[{"vi":"Mẫu 3","en":"Setup 3"},"60°","6"],[{"vi":"Mẫu 4","en":"Setup 4"},"45°","8"]],"alt":{"vi":"Bảng bốn mẫu: Mẫu 1 góc 120° thương 3; Mẫu 2 góc 72° thương 5; Mẫu 3 góc 60° thương 6; Mẫu 4 góc 45° thương 8.","en":"Table of four setups: Setup 1: 120°, quotient 3; Setup 2: 72°, quotient 5; Setup 3: 60°, quotient 6; Setup 4: 45°, quotient 8."}}),
        q("p7-ma-flip-tt5", "p7-mirror-angles", 3,
          {"vi":"Dùng kính tiềm vọng có hai gương phẳng song song nghiêng 45° để nhìn tấm biển \"AN TOÀN\" phía trên tường cao. Nhận xét nào đúng về tia ló và chữ nhìn thấy qua ống?","en":"A periscope with two parallel 45° flat mirrors views an \"AN TOAN\" sign over a wall. Which statement about the outgoing ray and viewed text is right?"},
          {"vi":"Tia ló song song tia vào, chữ hiện xuôi vì phản xạ 2 lần","en":"Outgoing ray stays parallel, text reads normal after 2 reflections"},
          [{"vi":"Tia ló song song tia vào, nhưng chữ bị đảo ngược trái–phải","en":"Outgoing ray stays parallel, yet text flips left to right","loi":{"vi":"Đếm số lần phản xạ qua hai gương: phản xạ 2 lần (số chẵn) có còn đảo chữ không?","en":"Count the reflections across both mirrors: does an even count (2) keep text flipped?"}},
            {"vi":"Tia ló vuông góc tia vào, chữ hiện xuôi vì hai gương bằng nhau","en":"Outgoing ray is perpendicular, text reads normal from equal mirrors","loi":{"vi":"Nhớ lại tính chất hai gương đặt song song nghiêng 45° trong kính tiềm vọng.","en":"Recall the direction of the outgoing ray from two parallel 45° mirrors."}},
            {"vi":"Tia ló song song tia vào, nhưng chữ bị lộn ngược trên–dưới","en":"Outgoing ray stays parallel, yet text flips upside down","loi":{"vi":"Hai gương song song trong kính tiềm vọng phản xạ 2 lần liên tiếp và không làm chữ lộn ngược.","en":"Two parallel periscope mirrors reflect twice in a row without turning text upside down."}}],
          {"vi":"Hai gương song song 45° giữ tia ló song song và cùng chiều tia vào; đồng thời ánh sáng phản xạ 2 lần (chẵn) nên lần sau khử sự đảo chiều của lần đầu, chữ đọc xuôi bình thường.","en":"Parallel 45° mirrors keep the outgoing ray parallel to the incoming ray, and 2 (even) reflections cancel flipping so the text reads normally."}),
        q("p7-ma-flip-tt6", "p7-mirror-angles", 1,
          {"vi":"Đứng giữa hai gương phẳng song song đối diện nhau trong phòng tập, vì sao ảnh thứ 3 (tạo bởi 3 lần phản xạ) vừa bị đảo chiều vừa tối mờ hơn ảnh thứ 1?","en":"Between two parallel facing mirrors in a studio, why is the 3rd image (after 3 reflections) both flipped and dimmer than the 1st image?"},
          {"vi":"Phản xạ 3 lần (lẻ) nên đảo, và mỗi lần gương hút bớt sáng","en":"3 reflections (odd) flips it, and each mirror absorbs some light"},
          [{"vi":"Vì ảnh thứ 3 bị gương phẳng thu nhỏ lại nên mất dần ánh sáng","en":"Because flat mirrors shrink the 3rd image so it loses light","loi":{"vi":"Ảnh qua gương phẳng luôn lớn bằng vật; nó chỉ trông nhỏ hơn vì ở xa mắt hơn.","en":"Flat-mirror images stay full size; they only look smaller because they are further away."}},
            {"vi":"Vì phản xạ 3 lần làm ánh sáng đi chậm lại trong không khí","en":"Because 3 reflections slow down light in air","loi":{"vi":"Tốc độ ánh sáng trong không khí không đổi; nguyên nhân tối mờ là hao hụt năng lượng ở mặt gương.","en":"Light speed in air stays constant; dimming comes from energy absorbed at each mirror."}},
            {"vi":"Vì gương phẳng chỉ phản xạ đủ 100% ánh sáng ở ảnh thứ 1","en":"Because flat mirrors reflect 100% of light only for the 1st image","loi":{"vi":"Mọi lần phản xạ trên gương thực tế đều mất một phần năng lượng ánh sáng, càng nhiều lần càng tối.","en":"Every real reflection absorbs a fraction of light energy, making deeper images dimmer."}}],
          {"vi":"Ảnh thứ 3 qua 3 lần phản xạ (số lẻ) nên bị đảo chiều; mặt khác ánh sáng mang năng lượng và mỗi lần phản xạ mặt gương hấp thụ một phần nên ảnh càng sâu càng tối mờ.","en":"Three (odd) reflections leave the 3rd image flipped; each real mirror absorbs part of the light energy, making deeper images dimmer."}),
        q("p7-ps-path-tt5", "p7-periscope", 1,
          {"vi":"Bảng ghi bốn mẫu kính tiềm vọng tự làm. Mẫu nào vừa dẫn tia ngang đi thẳng dọc ống rồi ló ngang, vừa tạo ảnh rõ nét nhờ phản xạ gương?","en":"The table shows four homemade periscopes. Which one both guides a horizontal ray straight down and out horizontally, and gives a clear specular image?"},
          {"vi":"Mẫu C","en":"Model C"},
          [{"vi":"Mẫu A","en":"Model A","loi":{"vi":"Kiểm tra lại cột mặt phản xạ xem giấy trắng tạo phản xạ gương hay phản xạ khuếch tán.","en":"Check the surface column to see if white paper gives specular or diffuse reflection."}},
            {"vi":"Mẫu B","en":"Model B","loi":{"vi":"Hai gương không song song (45° và 40°) nên tia ló ra khỏi gương dưới sẽ bị lệch.","en":"Non-parallel mirrors (45° and 40°) deflect the outgoing ray away from horizontal."}},
            {"vi":"Mẫu D","en":"Model D","loi":{"vi":"Hai gương cùng 35° tuy song song nhưng tia giữa đi chéo, dễ đập vào thành ống.","en":"Both at 35° are parallel, yet the middle ray goes diagonally into the tube wall."}}],
          {"vi":"Cần cả hai gương nghiêng đúng 45° song song để tia đi thẳng dọc ống và ló ngang, đồng thời mặt phản xạ phải là gương phẳng nhẵn mới cho ảnh rõ. Chỉ Mẫu C đạt.","en":"Both mirrors must be parallel at 45° to send rays straight down and out horizontally, and must be smooth flat mirrors for a clear image. Only Model C fits."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Model"},{"vi":"Góc M1/M2","en":"M1/M2"},{"vi":"Mặt phản xạ","en":"Surface"}],"hang":[[{"vi":"Mẫu A","en":"Model A"},"45° / 45°",{"vi":"Giấy trắng","en":"White paper"}],[{"vi":"Mẫu B","en":"Model B"},"45° / 40°",{"vi":"Gương phẳng","en":"Flat mirror"}],[{"vi":"Mẫu C","en":"Model C"},"45° / 45°",{"vi":"Gương phẳng","en":"Flat mirror"}],[{"vi":"Mẫu D","en":"Model D"},"35° / 35°",{"vi":"Gương phẳng","en":"Flat mirror"}]],"alt":{"vi":"Bảng bốn mẫu kính tiềm vọng: A 45/45 giấy trắng; B 45/40 gương phẳng; C 45/45 gương phẳng; D 35/35 gương phẳng.","en":"Table of four periscopes: A 45/45 white paper; B 45/40 flat mirror; C 45/45 flat mirror; D 35/35 flat mirror."}}),
        q("p7-ps-path-tt6", "p7-periscope", 3,
          {"vi":"Dãy bốn bước sau mô tả đường truyền ánh sáng và ảnh tạo bởi kính tiềm vọng lắp đúng chuẩn hai gương 45° song song. Bước nào trong dãy bị viết sai?","en":"This four-step sequence describes light rays and the image in a standard 45° parallel-mirror periscope. Which step is wrong?"},
          {"vi":"Bước 4","en":"Step 4"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Kiểm tra lại hướng đi của ánh sáng trong không khí khi vào lỗ ngắm trên của kính tiềm vọng.","en":"Recheck how light travels in air into the top opening of a periscope."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử vẽ tia nằm ngang gặp gương nghiêng 45° để kiểm tra hướng tia phản xạ.","en":"Sketch a horizontal ray hitting a 45° mirror to check the reflected ray direction."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Kiểm tra hướng tia ló khi tia thẳng đứng gặp gương dưới M2 đặt song song gương trên.","en":"Check the outgoing direction when a vertical ray hits the lower parallel 45° mirror."}}],
          {"vi":"Đường đi tia sáng qua hai gương 45° song song ở B1–B3 đều đúng. Tuy nhiên ảnh tạo bởi gương phẳng luôn là ảnh ảo, không hứng được trên màn chắn, nên Bước 4 sai.","en":"Ray paths in S1–S3 are correct for parallel 45° mirrors. However, flat mirrors always form virtual images that cannot be caught on a screen, so Step 4 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Tia ngang đi thẳng vào M1","en":"S1: Horizontal ray hits M1"},{"vi":"B2: M1 phản xạ tia thẳng xuống","en":"S2: M1 reflects ray straight down"},{"vi":"B3: M2 hắt tia ngang ra mắt","en":"S3: M2 reflects ray horizontally"},{"vi":"B4: Ảnh hứng được trên màn","en":"S4: Image caught on screen"}],"alt":{"vi":"Dãy bốn bước: B1 tia ngang vào M1; B2 M1 phản xạ thẳng xuống; B3 M2 phản xạ ngang ra mắt; B4 ảnh cuối hứng được trên màn.","en":"Four steps: S1 horizontal ray hits M1; S2 M1 reflects straight down; S3 M2 reflects horizontally; S4 final image caught on a screen."}}),
        q("p7-ps-tilt-tt5", "p7-periscope", 0,
          {"vi":"Trong kính tiềm vọng, gương trên M1 đặt chuẩn 45° nên tia đi thẳng đứng xuống gương dưới M2. Biết góc tới của tia này tại M2 là 53°. Tia ló ra khỏi M2 lệch khỏi phương nằm ngang bao nhiêu độ?","en":"In a periscope, top mirror M1 is at 45° so the ray goes straight down to M2. Its angle of incidence at M2 is 53°. By how many degrees does the outgoing ray deviate from horizontal?"},
          {"vi":"16°","en":"16°"},
          [{"vi":"8°","en":"8°","loi":{"vi":"8° là độ lệch của gương M2 so với góc chuẩn 45°; khi gương lệch x° thì tia ló lệch mấy lần?","en":"8° is how far mirror M2 is tilted from 45°; how many times more does the outgoing ray deflect?"}},
            {"vi":"106°","en":"106°","loi":{"vi":"106° là tổng góc tới và góc phản xạ (so với phương thẳng đứng), không phải độ lệch khỏi phương ngang.","en":"106° is the angle between incident and reflected rays, not the deviation from horizontal."}},
            {"vi":"37°","en":"37°","loi":{"vi":"37° là góc giữa tia tới và mặt gương M2; hãy so góc tới 53° với góc chuẩn 45°.","en":"37° is the angle with M2's surface; compare the 53° incidence angle with the standard 45°."}}],
          {"vi":"Khi chuẩn 45°, góc tới tại M2 là 45°. Do góc tới đo được là 53°, gương M2 bị lệch 53° − 45° = 8°. Theo quy tắc lệch 2x°, tia ló lệch khỏi phương ngang 2 · 8° = 16°.","en":"Normally incidence at M2 is 45°. At 53°, M2 is tilted by 53° − 45° = 8°. By the 2x° rule, the outgoing ray deviates 2 · 8° = 16° from horizontal."}),
        q("p7-ps-tilt-tt6", "p7-periscope", 2,
          {"vi":"Kính tiềm vọng có gương trên M1 chuẩn 45° và gương dưới M2 đặt lệch ở 48°. Nhìn tấm biển chữ \"HỌC\" qua ống, tia ló lệch khỏi phương ngang bao nhiêu độ và chữ có bị đảo ngược trái–phải không?","en":"A periscope has top mirror M1 at 45° and bottom mirror M2 tilted to 48°. Viewing a \"HỌC\" sign, how many degrees does the outgoing ray deflect, and is the text flipped left–right?"},
          {"vi":"Lệch 6° và chữ vẫn đọc xuôi vì phản xạ 2 lần","en":"Deflects 6° and text stays normal after 2 reflections"},
          [{"vi":"Lệch 3° và chữ vẫn đọc xuôi vì phản xạ 2 lần","en":"Deflects 3° and text stays normal after 2 reflections","loi":{"vi":"3° là độ lệch của gương M2 so với 45°; kiểm tra lại quy tắc độ lệch tia ló.","en":"3° is M2's tilt from 45°; recheck the outgoing ray deflection rule."}},
            {"vi":"Lệch 6° và chữ bị đảo ngược vì hai gương không song song","en":"Deflects 6° and text flips because the mirrors are not parallel","loi":{"vi":"Đảo chữ hay không phụ thuộc vào số lần phản xạ (chẵn hay lẻ), không phụ thuộc góc lệch nhỏ.","en":"Whether text flips depends on the even or odd reflection count, not a small tilt."}},
            {"vi":"Lệch 3° và chữ bị đảo ngược vì gương dưới bị đặt lệch","en":"Deflects 3° and text flips because the lower mirror is tilted","loi":{"vi":"Kiểm tra lại cả quy tắc gương lệch x° lẫn tác dụng của 2 lần phản xạ chẵn lên chữ.","en":"Recheck both the 2x° deflection rule and the effect of 2 (even) reflections on text."}}],
          {"vi":"Gương M2 lệch 48° − 45° = 3° nên tia ló lệch khỏi phương ngang 2 · 3° = 6°. Ánh sáng vẫn phản xạ 2 lần (chẵn) qua M1 và M2 nên chữ \"HỌC\" vẫn đọc xuôi.","en":"M2 is off by 48° − 45° = 3°, so the outgoing ray deflects 2 · 3° = 6°. Two (even) reflections keep \"HỌC\" reading normally."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { vatly7: KL.vatly7KetHop1Drills };
})(typeof window === 'undefined' ? globalThis : window);

/* Bộ luyện Tự nhiên và Xã hội 3 ghép hai bài, phần 1: 27 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s3-* của app.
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
  var GOAL = { vi: 'Mỗi câu cần kiến thức của hai bài. Con tìm xem phải dùng bài nào trước.', en: 'Each question needs two lessons. Work out which one to use first.' };

  KL.tnxh3KetHop1Drills = [
    {
      id: "tnxh3-kh-cay-con-vat", title: {"vi":"TNXH 3 · Ghép hai bài: cây và con vật","en":"Science 3 · Two lessons in one: plants and animals"}, goal: GOAL,
      levels: [
        lv("s3-pp-parts", "Chức năng của rễ, thân, lá, hoa, quả, hạt", "Jobs of roots, stem, leaves, flowers, fruit and seeds"),
        lv("s3-pp-needs", "Nhu cầu nước, ánh sáng và chất khoáng của cây", "Plants needs for water, light and minerals"),
        lv("s3-pp-care", "Chăm sóc cây trồng và tưới nước vừa đủ", "Caring for plants and watering properly"),
        lv("s3-ap-cover", "Lớp bao phủ cơ thể của các loài động vật", "Body coverings of different animals"),
        lv("s3-ap-move", "Cơ quan di chuyển: chân, cánh, vây của động vật", "Body parts for moving: legs, wings and fins"),
        lv("s3-ap-apply", "So sánh cây với con vật và thích nghi môi trường", "Comparing plants with animals and adaptation")
      ],
      questions: [
        q("s3-pp-parts-tt5", "s3-plant-parts", 1,
          {"vi":"Lan làm nhà kính mini trồng cây rau mầm. Dựa vào bảng vật liệu, nắp nào giúp lá cây nhận đủ ánh sáng để tạo chất dinh dưỡng?","en":"Lan makes a mini greenhouse for sprouts. From the table, which lid lets leaves get enough sunlight to make food?"},
          {"vi":"Nắp A vì nhựa trong cho ánh sáng chiếu tới lá","en":"Lid A because clear plastic lets sunlight reach the leaves"},
          [{"vi":"Nắp B vì gỗ ván giữ ẩm nên lá không cần nắng","en":"Lid B because wood keeps moisture so leaves need no sun","loi":{"vi":"Lá cây vẫn cần ánh sáng để chế tạo chất dinh dưỡng, không chỉ cần độ ẩm.","en":"Plant leaves still need light to make food, not just moisture."}},
            {"vi":"Nắp C vì tấm tôn bóng phản chiếu ánh sáng vào trong","en":"Lid C because shiny metal reflects light inside the box","loi":{"vi":"Thử nghĩ xem ở trong hộp, khi đậy tấm tôn, lá còn thấy sáng không.","en":"Imagine being inside the box under a metal sheet. Is it still bright?"}},
            {"vi":"Cả ba nắp như nhau vì rễ cây tự hút đủ thức ăn","en":"All three lids work equally since roots absorb all food","loi":{"vi":"Rễ hút nước và chất khoáng, còn lá cần ánh sáng mới tạo được chất nuôi cây.","en":"Roots absorb water and minerals, while leaves need light to make food."}}],
          {"vi":"Lá cây cần ánh sáng để tạo chất dinh dưỡng. Nhựa trong suốt cho ánh sáng truyền qua, nên nắp A giúp cây rau mầm phát triển tốt.","en":"Leaves need light to make food. Clear plastic lets light pass through, so Lid A helps the sprouts grow well."},
          {"loai":"bang","cot":[{"vi":"Nắp hộp","en":"Box lid"},{"vi":"Vật liệu","en":"Material"}],"hang":[[{"vi":"Nắp A","en":"Lid A"},{"vi":"Nhựa trong","en":"Clear plastic"}],[{"vi":"Nắp B","en":"Lid B"},{"vi":"Gỗ ván","en":"Wood"}],[{"vi":"Nắp C","en":"Lid C"},{"vi":"Tôn","en":"Metal sheet"}]],"alt":{"vi":"Bảng ba nắp hộp: A nhựa trong, B gỗ ván, C tôn.","en":"Three lids: A clear plastic, B wood, C metal sheet."}}),
        q("s3-pp-parts-tt6", "s3-plant-parts", 3,
          {"vi":"Thân cây đưa nước từ rễ lên lá. Trong cơ thể người, bộ phận nào cũng làm việc đưa đi nuôi các nơi như thân cây?","en":"A stem carries water from the roots up to the leaves. Which part of the human body also carries things to feed every part, like a stem?"},
          {"vi":"Mạch máu","en":"Blood vessels"},
          [{"vi":"Dạ dày","en":"Stomach","loi":{"vi":"Dạ dày nhào trộn thức ăn. Thử nghĩ xem thân cây làm biến đổi nước hay chỉ dẫn nước đi.","en":"The stomach churns food. Does a stem change the water or just carry it?"}},
            {"vi":"Não","en":"Brain","loi":{"vi":"Não điều khiển hoạt động. Thử nghĩ xem thân cây ra lệnh hay dẫn nước.","en":"The brain controls the body. Does a stem give orders or carry water?"}},
            {"vi":"Phổi","en":"Lungs","loi":{"vi":"Phổi lấy không khí. Thử nghĩ xem bộ phận nào của cây làm việc giống phổi hơn.","en":"Lungs take in air. Which plant part works more like the lungs?"}}],
          {"vi":"Thân cây dẫn nước từ rễ lên lá. Mạch máu dẫn máu mang ô-xi và chất dinh dưỡng đi khắp cơ thể, nên hai bộ phận làm việc giống nhau.","en":"A stem carries water from the roots to the leaves. Blood vessels carry blood with oxygen and nutrients around the body, so the two do a similar job."}),
        q("s3-pp-needs-tt5", "s3-plant-parts", 0,
          {"vi":"Quan sát hai nhiệt kế ở đới nóng và đới lạnh. Vì sao cây xoài xanh tốt ở nơi 30 °C nhưng khó sống ở nơi 0 °C?","en":"Look at the two thermometers in hot and cold zones. Why do mango trees thrive at 30 °C but struggle at 0 °C?"},
          {"vi":"Đới nóng ấm áp, nhiều nắng còn đới lạnh đóng băng nước","en":"The hot zone is warm and sunny; water freezes in the cold zone"},
          [{"vi":"Đới lạnh không có không khí cho lá cây hô hấp","en":"Cold zone has no air for plant leaves to breathe","loi":{"vi":"Đới lạnh vẫn có không khí, trở ngại chính là nhiệt độ quá thấp và ít nắng.","en":"The cold zone still has air; the main barrier is freezing cold and weak sun."}},
            {"vi":"Cây xoài chỉ cần nhiệt độ cao và không cần nước","en":"Mango trees only need high heat and need no water","loi":{"vi":"Mọi cây xanh đều cần đủ nước, ánh sáng, không khí và nhiệt độ thích hợp.","en":"All green plants need water, light, air, and a suitable temperature."}},
            {"vi":"Ở đới nóng tia nắng chiếu xiên nên lá dễ nhận sáng","en":"In hot zones sunbeams slant so leaves catch light easily","loi":{"vi":"Kiểm tra lại góc chiếu của ánh nắng mặt trời ở đới nóng gần xích đạo.","en":"Recheck the angle of sunlight in the hot zone near the equator."}}],
          {"vi":"Cây cần nhiệt độ thích hợp, nước lỏng và ánh sáng. Ở 0 °C nước đóng băng, nắng yếu nên cây xoài đới nóng khó sống.","en":"Plants need suitable warmth, liquid water, and sunlight. At 0 °C water freezes and sun is weak, so tropical mango trees struggle."},
          {"loai":"nhiet-ke","cot":[{"do":30,"nhan":{"vi":"Đới nóng","en":"Hot zone"}},{"do":0,"nhan":{"vi":"Đới lạnh","en":"Cold zone"}}],"alt":{"vi":"Hai nhiệt kế: đới nóng chỉ 30 độ C, đới lạnh chỉ 0 độ C.","en":"Two thermometers: Hot zone shows 30 degrees C, Cold zone shows 0 degrees C."}}),
        q("s3-pp-needs-tt6", "s3-plant-parts", 2,
          {"vi":"An thử xem cây có cần ánh sáng không: chậu 1 đậy hộp nhựa trong và tưới nước; chậu 2 đậy hộp gỗ tối và không tưới. Cần sửa gì để phép thử công bằng?","en":"An tests if plants need light: pot 1 has a clear plastic box with water; pot 2 has a dark wood box with no water. How to make the test fair?"},
          {"vi":"Tưới lượng nước như nhau cho cả hai chậu cây","en":"Give both pots the same amount of water"},
          [{"vi":"Đổi hộp gỗ tối của chậu 2 thành hộp nhựa trong","en":"Change pot 2's dark wood box to clear plastic","loi":{"vi":"Nếu đổi vậy thì cả hai chậu đều có ánh sáng, không còn thử được yếu tố ánh sáng.","en":"Changing that gives both pots light, so you can no longer test light."}},
            {"vi":"Trồng hai loài cây khác nhau ở hai chậu cho dễ so","en":"Plant two different species in the pots to compare","loi":{"vi":"Phép thử công bằng cần giữ giống nhau mọi yếu tố trừ điều đang kiểm tra.","en":"A fair test must keep every factor identical except the one being tested."}},
            {"vi":"Không tưới chậu 1 nhưng đặt cả hai ra ngoài sân nắng","en":"Stop watering pot 1 and put both in the sunny yard","loi":{"vi":"Nếu cả hai đều thiếu nước thì cây héo vì khát, không kết luận được về ánh sáng.","en":"Without water both plants wilt from thirst, so you cannot test light."}}],
          {"vi":"Muốn thử ảnh hưởng của ánh sáng qua hai loại hộp (nhựa trong và gỗ đục), chỉ được thay đổi lượng ánh sáng, còn nước tưới ở hai chậu phải bằng nhau.","en":"To test light through clear plastic versus opaque wood, only light should differ; both pots must get equal water."}),
        q("s3-pp-care-tt5", "s3-plant-parts", 2,
          {"vi":"Dựa vào bảng đặc điểm địa hình và nguồn nước, nơi nào thuận lợi nhất để trồng lúa nước?","en":"Based on the landform and water table, which place is best for growing wet rice?"},
          {"vi":"Đồng bằng vì đất phẳng và có sông nước ngọt tưới","en":"Plain because land is flat with freshwater river irrigation"},
          [{"vi":"Bãi biển vì mặt cát phẳng và nước biển rất dồi dào","en":"Beach because sand is flat and sea water is abundant","loi":{"vi":"Cây lúa cần nước ngọt, nước biển mặn làm héo rễ cây trồng.","en":"Rice needs fresh water; salty sea water harms crop roots."}},
            {"vi":"Núi cao vì sườn dốc giúp nước mưa thoát đi thật nhanh","en":"High mountain because steep slopes drain rain away quickly","loi":{"vi":"Lúa nước cần giữ được nước ngọt trên ruộng phẳng chứ không phải đất dốc khô.","en":"Wet rice needs flat fields that hold fresh water, not dry steep rock."}},
            {"vi":"Cả đồng bằng và bãi biển đều trồng lúa nước tốt như nhau","en":"Both plains and beaches grow wet rice equally well","loi":{"vi":"Hãy kiểm tra cột nguồn nước xem loại nước nào phù hợp tưới cây lúa.","en":"Check the water column to see which water type suits rice."}}],
          {"vi":"Đồng bằng thấp, bằng phẳng, dễ giữ nước và có sông cung cấp nước ngọt nên thuận lợi nhất để trồng lúa.","en":"Plains are low, flat, hold water well, and have freshwater rivers, making them best for wet rice."},
          {"loai":"bang","cot":[{"vi":"Nơi","en":"Place"},{"vi":"Mặt đất","en":"Ground"},{"vi":"Nước","en":"Water"}],"hang":[[{"vi":"Đồng bằng","en":"Plain"},{"vi":"Phẳng","en":"Flat"},{"vi":"Nước ngọt","en":"Fresh"}],[{"vi":"Núi cao","en":"Mountain"},{"vi":"Dốc","en":"Steep"},{"vi":"Ít nước","en":"Little"}],[{"vi":"Bãi biển","en":"Beach"},{"vi":"Phẳng","en":"Flat"},{"vi":"Nước mặn","en":"Salty"}]],"alt":{"vi":"Bảng ba nơi: đồng bằng phẳng, nước ngọt; núi cao dốc, ít nước; bãi biển phẳng, nước mặn.","en":"Three places: plain, flat, fresh water; mountain, steep, little water; beach, flat, salty water."}}),
        q("s3-pp-care-tt6", "s3-plant-parts", 0,
          {"vi":"Bác nông dân nói: \"Phủ rơm khô lên gốc cây trưa nắng 38 °C giúp đất đỡ nóng và giữ ẩm lâu hơn.\" Câu nói đó đúng hay sai?","en":"A farmer says: \"Spreading dry straw around plant roots on a 38 °C sunny noon keeps soil cooler and moist longer.\" Right or wrong?"},
          {"vi":"Đúng vì rơm cách nhiệt làm chậm nước trong đất bay hơi","en":"Right because straw insulates and slows soil water evaporation"},
          [{"vi":"Sai vì rơm khô tự sinh thêm nhiệt làm đất nóng hơn","en":"Wrong because dry straw makes its own heat and warms soil","loi":{"vi":"Vật liệu cách nhiệt không tự sinh nhiệt mà chỉ làm chậm sự truyền nhiệt.","en":"Insulating materials do not generate heat; they slow heat transfer."}},
            {"vi":"Sai vì phủ rơm sẽ ngăn không cho lá cây nhận ánh nắng","en":"Wrong because straw on soil blocks sunlight from reaching leaves","loi":{"vi":"Rơm chỉ phủ trên mặt đất quanh gốc, còn thân và lá cây vẫn ở phía trên đón nắng.","en":"Straw only covers soil at the base; stems and leaves stay above in the sun."}},
            {"vi":"Đúng vì rơm khô tự biến thành nước nuôi rễ cây","en":"Right because dry straw turns directly into water for roots","loi":{"vi":"Rơm khô không tạo ra nước, nó giúp ngăn nắng nóng làm nước trong đất bay hơi nhanh.","en":"Dry straw does not make water; it slows hot air from drying out the soil."}}],
          {"vi":"Rơm khô dẫn nhiệt kém, giúp ngăn nhiệt từ không khí nóng 38 °C truyền xuống đất, giữ đất mát và đủ ẩm cho rễ cây.","en":"Dry straw insulates well, slowing heat from 38 °C air into the soil so roots stay cool and moist."}),
        q("s3-ap-cover-tt5", "s3-animal-parts", 3,
          {"vi":"Gấu Bắc Cực sống ở đới lạnh, quanh năm băng tuyết. Theo bảng, đặc điểm nào giúp gấu giữ ấm?","en":"Polar bears live in the cold zone, with ice and snow all year. From the table, which feature helps them stay warm?"},
          {"vi":"Lớp lông mao dày giữ lại nhiệt cho cơ thể","en":"Thick fur traps warmth around the bear's body"},
          [{"vi":"Lớp vảy khô giúp ngăn gió lạnh ở vùng băng tuyết","en":"Dry scales block icy winds in snowy regions","loi":{"vi":"Xem lại bảng xem gấu Bắc Cực có lớp bao phủ loại gì.","en":"Recheck the table to see what covering a polar bear has."}},
            {"vi":"Làn da trơn ẩm giúp gấu chịu được thời tiết băng giá","en":"Moist bare skin helps the bear endure freezing weather","loi":{"vi":"Da trơn ẩm là đặc điểm của ếch, không phải lớp giữ ấm ở vùng băng tuyết.","en":"Moist bare skin belongs to frogs, not animals keeping warm in snow."}},
            {"vi":"Bộ lông dày tự tạo ra ánh nắng để sưởi ấm","en":"Thick fur creates sunlight to warm the bear","loi":{"vi":"Bộ lông giúp giữ nhiệt từ cơ thể chứ không tự tạo ra ánh nắng.","en":"Fur holds in body heat rather than making sunlight."}}],
          {"vi":"Đới lạnh ở Bắc bán cầu rất rét. Lớp lông mao dày bao phủ cơ thể gấu Bắc Cực giúp giữ nhiệt, bảo vệ cơ thể khỏi cái lạnh.","en":"The Northern cold zone is freezing. A polar bear's thick fur traps body heat and protects it from the cold."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Lớp bao phủ","en":"Covering"}],"hang":[[{"vi":"Gấu Bắc Cực","en":"Polar bear"},{"vi":"Lông mao dày","en":"Thick fur"}],[{"vi":"Thằn lằn","en":"Lizard"},{"vi":"Vảy khô","en":"Dry scales"}],[{"vi":"Ếch đồng","en":"Frog"},{"vi":"Da trơn ẩm","en":"Moist skin"}]],"alt":{"vi":"Bảng lớp bao phủ: gấu Bắc Cực lông mao dày, thằn lằn vảy khô, ếch đồng da trơn ẩm.","en":"Coverings: polar bear thick fur, lizard dry scales, frog moist skin."}}),
        q("s3-ap-cover-tt6", "s3-animal-parts", 1,
          {"vi":"Hùng nói: \"Bộ lông cừu dày tự phát ra nhiệt như bếp lửa nên cừu mới ấm vào mùa đông.\" Nhận xét của Hùng đúng hay sai?","en":"Hung says: \"Thick sheep wool produces heat like a stove, so sheep stay warm in winter.\" Is Hung right or wrong?"},
          {"vi":"Sai vì lông cừu chỉ làm chậm mất nhiệt từ cơ thể","en":"Wrong because wool only slows heat loss from the body"},
          [{"vi":"Đúng vì lông cừu chạm vào thấy ấm nên nó tự sinh nhiệt","en":"Right because wool feels warm so it generates its own heat","loi":{"vi":"Giống áo khoác dày, hãy nhớ vật liệu giữ ấm làm gì với nhiệt của cơ thể.","en":"Like a thick coat, recall what insulating materials do with body heat."}},
            {"vi":"Đúng vì lông cừu hút khí lạnh ngoài trời biến thành hơi ấm","en":"Right because wool turns cold outdoor air into warm air","loi":{"vi":"Không khí lạnh không tự biến thành nhiệt; nhiệt luôn truyền từ nơi nóng sang nơi lạnh.","en":"Cold air does not become heat; heat always flows from warmer to colder places."}},
            {"vi":"Sai vì bộ lông cừu dẫn nhiệt rất nhanh vào trong cơ thể","en":"Wrong because sheep wool conducts heat quickly into the body","loi":{"vi":"Nếu lông dẫn nhiệt nhanh thì nhiệt cơ thể sẽ thoát ra ngoài khí lạnh rất mau.","en":"If wool conducted heat fast, body warmth would escape rapidly into cold air."}}],
          {"vi":"Lông cừu không tự sinh nhiệt mà dẫn nhiệt kém, giúp làm chậm sự truyền nhiệt từ cơ thể cừu ấm ra không khí mùa đông lạnh.","en":"Sheep wool does not generate heat; it insulates well and slows heat loss from the warm body to cold winter air."}),
        q("s3-ap-move-tt5", "s3-animal-parts", 1,
          {"vi":"Quan sát bảng cơ quan di chuyển. Nơi nào thích hợp nhất để cả cá chép và vịt nhà cùng di chuyển dễ dàng?","en":"Look at the movement table. Which place best lets both the carp and the duck move easily?"},
          {"vi":"Sông và hồ nước ngọt êm ả quanh đồng bằng","en":"Calm freshwater rivers and lakes in the plains"},
          [{"vi":"Đỉnh núi cao nhiều vách đá dốc đứng và khô ráo","en":"Dry steep rocky peaks of high mountains","loi":{"vi":"Vây cá và chân màng của vịt dùng để bơi trong nước, không dùng để leo vách đá.","en":"Fish fins and webbed feet are built for swimming in water, not climbing cliffs."}},
            {"vi":"Biển khơi nước mặn có sóng lớn quanh năm","en":"Open salty sea with huge waves all year","loi":{"vi":"Cá chép và vịt nhà quen sống ở vùng nước ngọt êm như sông, ao, hồ.","en":"Carp and domestic ducks live in calm fresh water like rivers, ponds, and lakes."}},
            {"vi":"Cao nguyên đá khô ít sông hồ và không có ao","en":"Dry rocky plateau with no rivers, lakes, or ponds","loi":{"vi":"Cá chép cần sống hoàn toàn trong nước, còn vịt cần mặt nước để bơi.","en":"Carp must live underwater and ducks need open water to paddle."}}],
          {"vi":"Cá chép dùng vây bơi trong nước ngọt, vịt dùng chân màng bơi trên mặt nước nên sông, hồ nước ngọt là môi trường phù hợp nhất.","en":"Carp swim in fresh water with fins and ducks paddle with webbed feet, so freshwater rivers and lakes fit best."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Bộ phận","en":"Body part"}],"hang":[[{"vi":"Cá chép","en":"Carp"},{"vi":"Vây và đuôi","en":"Fins and tail"}],[{"vi":"Vịt nhà","en":"Duck"},{"vi":"Chân có màng","en":"Webbed feet"}],[{"vi":"Dê núi","en":"Goat"},{"vi":"Chân có guốc","en":"Hooves"}]],"alt":{"vi":"Bảng bộ phận di chuyển: cá chép vây và đuôi, vịt nhà chân có màng, dê núi chân có guốc.","en":"Body parts for moving: carp fins and tail, duck webbed feet, goat hooves."}}),
        q("s3-ap-move-tt6", "s3-animal-parts", 3,
          {"vi":"Hà thử xem mái chèo cao su hay mái chèo gỗ đẩy nước tốt như chân màng vịt hơn. Hà làm mái cao su to gấp đôi mái gỗ. Cần sửa gì để phép thử công bằng?","en":"Ha tests whether a rubber or wooden paddle pushes water better like duck feet. Her rubber paddle is twice as big as the wood one. How to make it fair?"},
          {"vi":"Làm hai mái chèo có cùng kích thước và hình dạng","en":"Make both paddles the same size and shape"},
          [{"vi":"Dùng hai chậu nước nóng lạnh khác nhau để thử","en":"Use two tubs of different water temperatures to test","loi":{"vi":"Thêm khác biệt về nhiệt độ nước sẽ làm phép thử càng thiếu công bằng.","en":"Adding another difference in water temperature makes the test even less fair."}},
            {"vi":"Đổi cả hai mái chèo sang cùng làm bằng gỗ nhẹ","en":"Change both paddles so both are made of light wood","loi":{"vi":"Nếu cả hai cùng bằng gỗ thì không còn so sánh được cao su với gỗ nữa.","en":"If both are wood, you can no longer compare rubber against wood."}},
            {"vi":"Chèo mái cao su nhanh hơn mái gỗ để dễ quan sát","en":"Sweep the rubber paddle faster than the wood one","loi":{"vi":"Cần giữ lực và tốc độ chèo giống nhau để kết quả chỉ phụ thuộc vật liệu.","en":"Keep speed and force equal so results depend only on the material."}}],
          {"vi":"Muốn so sánh vật liệu cao su và gỗ một cách công bằng, hai mái chèo phải có kích thước, hình dạng và cách chèo hoàn toàn giống nhau.","en":"To compare rubber and wood fairly, both paddles must match in size, shape, and sweeping motion."}),
        q("s3-ap-apply-tt5", "s3-animal-parts", 0,
          {"vi":"Dãy sau mô tả phản ứng của Nam khi gặp một con chó lạ trên đường. Bước nào trong dãy chưa an toàn và cần sửa?","en":"This sequence shows Nam's reaction when meeting a strange dog on the road. Which step is unsafe and must be changed?"},
          {"vi":"Bước 3 vì phải giữ bình tĩnh và tránh xa chó lạ","en":"Step 3: stay calm and move away safely"},
          [{"vi":"Bước 1 vì không nên nhìn thấy con vật trên đường đi","en":"Step 1 because he should not look at animals outside","loi":{"vi":"Quan sát xung quanh giúp phát hiện nguy hiểm sớm để phòng tránh.","en":"Observing your surroundings helps spot danger early to stay safe."}},
            {"vi":"Bước 2 vì tim mới là cơ quan nhận tín hiệu từ mắt","en":"Step 2 because the heart receives signals from the eyes","loi":{"vi":"Cơ quan điều khiển phản ứng khi gặp nguy hiểm là hệ thần kinh, gồm não và dây thần kinh.","en":"The nervous system, with the brain and nerves, controls reactions to danger."}},
            {"vi":"Không bước nào sai vì vuốt lông giúp chó hết gầm gừ","en":"No step is wrong because petting calms a growling dog","loi":{"vi":"Tuyệt đối không lại gần hay trêu chó mèo lạ đang gầm gừ vì dễ bị cắn.","en":"Never approach or touch a growling strange animal because it may bite."}}],
          {"vi":"Khi mắt thấy chó lạ gầm gừ và báo về não, cần giữ bình tĩnh, đứng yên hoặc lùi chậm tránh xa, không chạy lại gần vì rất dễ bị chó cắn.","en":"When eyes and brain detect a growling strange dog, stay calm and back away slowly; approaching risks a dangerous bite."},
          {"loai":"day","o":[{"vi":"B1: Mắt thấy chó lạ gầm gừ","en":"S1: Eyes see stray dog growling"},{"vi":"B2: Dây thần kinh báo về não","en":"S2: Nerves send signal to brain"},{"vi":"B3: Chạy lại gần vuốt lông chó","en":"S3: Run closer to pet the dog"}],"alt":{"vi":"Dãy ba bước: Bước 1 mắt thấy chó lạ gầm gừ; Bước 2 dây thần kinh báo về não; Bước 3 chạy lại gần vuốt lông chó.","en":"Three-step sequence: Step 1 eyes see a stray dog growling; Step 2 nerves signal the brain; Step 3 run closer to pet the dog."}}),
        q("s3-ap-apply-tt6", "s3-animal-parts", 2,
          {"vi":"Áo mưa lấy ý tưởng từ bộ lông không thấm nước của con vịt. Tính chất nào của nhựa giúp áo mưa giữ quần áo khô ráo?","en":"Raincoats mimic a duck's water-repelling feathers. Which property of plastic helps raincoats keep clothes dry?"},
          {"vi":"Nhựa không thấm nước nên nước mưa trượt ra ngoài","en":"Plastic is waterproof so rain slides off"},
          [{"vi":"Nhựa cứng và nặng hơn sắt nên cản được gió bão","en":"Plastic is harder and heavier than iron to block wind","loi":{"vi":"Áo mưa làm từ màng nhựa nhẹ và dẻo, không cứng nặng hơn kim loại.","en":"Raincoats use light, flexible plastic, not material heavier than metal."}},
            {"vi":"Nhựa hút hết nước mưa vào trong để quần áo khô","en":"Plastic soaks up all rainwater so clothes stay dry","loi":{"vi":"Vật liệu thấm nước như vải bông mới hút nước; áo mưa cần ngăn nước thấm qua.","en":"Absorbent fabric soaks up water; a raincoat must block water from soaking through."}},
            {"vi":"Nhựa dẫn nhiệt nhanh nên làm khô ngay giọt nước mưa","en":"Plastic conducts heat fast to dry raindrops instantly","loi":{"vi":"Nhựa dẫn nhiệt kém và công dụng chính của áo mưa là ngăn nước thấm vào người.","en":"Plastic is a poor heat conductor, and a raincoat's job is blocking water."}}],
          {"vi":"Nhờ tính chất không thấm nước giống lớp lông mượt của vịt, áo mưa bằng nhựa giúp nước mưa trượt đi và giữ khô quần áo.","en":"Because plastic is waterproof like a duck's feathers, rainwater slides off and clothes stay dry."})
      ]
    },
    {
      id: "tnxh3-kh-tieu-hoa-rang", title: {"vi":"TNXH 3 · Ghép hai bài: tiêu hoá và răng","en":"Science 3 · Two lessons in one: digestion and teeth"}, goal: GOAL,
      levels: [
        lv("s3-dg-path", "Đường đi của thức ăn và các cơ quan tiêu hoá", "Food pathway and digestive organs"),
        lv("s3-dg-care", "Vai trò nhai kĩ, nước và nghỉ ngơi sau khi ăn", "Chewing well, water and resting after meals"),
        lv("s3-dg-habit", "Chọn thói quen ăn uống lành mạnh bảo vệ tiêu hoá", "Choosing healthy eating habits for digestion"),
        lv("s3-bt-count", "Đếm răng theo bốn góc hàm", "Counting teeth in four jaw quarters"),
        lv("s3-bt-care", "Chăm sóc răng sữa và răng vĩnh viễn", "Caring for baby and permanent teeth")
      ],
      questions: [
        q("s3-dg-path-tt5", "s3-digestion", 2,
          {"vi":"Dãy sau mô tả đường đi của chất dinh dưỡng sau khi ăn vào cơ thể. Bước nào bị viết sai cơ quan thực hiện?","en":"This sequence traces nutrients after eating into the body. Which step names the wrong organ?"},
          {"vi":"Bước 1 vì ruột non mới hấp thụ chất dinh dưỡng vào máu","en":"Step 1: small intestine absorbs nutrients"},
          [{"vi":"Bước 2 vì máu chỉ chảy từ tim đi chứ không quay về tim","en":"Step 2 because blood only leaves the heart and never returns","loi":{"vi":"Trong vòng tuần hoàn kín, tĩnh mạch luôn đưa máu trở về tim.","en":"In a closed loop, veins always return blood to the heart."}},
            {"vi":"Bước 3 vì phổi mới là cơ quan bơm máu đi khắp cơ thể","en":"Step 3 because lungs pump blood throughout the body","loi":{"vi":"Nhớ lại chức năng co bóp bơm máu trong hệ tuần hoàn thuộc về cơ quan nào.","en":"Recall which organ in the circulatory system contracts to pump blood."}},
            {"vi":"Không bước nào sai vì cả ba bước đều đúng thứ tự","en":"No step is wrong because all three steps are correct","loi":{"vi":"Kiểm tra lại xem dạ dày hay ruột non có nhiệm vụ hấp thụ chất bổ vào máu.","en":"Recheck whether the stomach or small intestine absorbs nutrients into blood."}}],
          {"vi":"Dạ dày nghiền và nhào trộn thức ăn; ruột non mới hấp thụ chất dinh dưỡng vào máu để tim bơm đi nuôi cơ thể. Vì vậy Bước 1 sai.","en":"The stomach churns food; the small intestine absorbs nutrients into blood for the heart to pump. So Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Dạ dày hấp thụ chất bổ","en":"S1: Stomach absorbs nutrients"},{"vi":"B2: Máu mang chất bổ về tim","en":"S2: Blood carries nutrients to heart"},{"vi":"B3: Tim bơm máu nuôi cơ thể","en":"S3: Heart pumps blood to body"}],"alt":{"vi":"Dãy ba bước: Bước 1 dạ dày thấm chất bổ vào máu; Bước 2 máu mang chất bổ về tim; Bước 3 tim bơm máu đi nuôi cơ thể.","en":"Three-step sequence: Step 1 stomach absorbs nutrients to blood; Step 2 blood carries nutrients to heart; Step 3 heart pumps blood to body."}}),
        q("s3-dg-path-tt6", "s3-digestion", 0,
          {"vi":"Vì sao nhai kĩ thức ăn bằng răng hàm ở miệng lại giúp dạ dày và ruột non làm việc nhẹ nhàng hơn?","en":"Why does chewing food well with molars in the mouth make work easier for the stomach and small intestine?"},
          {"vi":"Thức ăn được nghiền nhỏ sẵn nên dễ tiêu hoá và hấp thụ","en":"Crushed food is easier to digest and absorb"},
          [{"vi":"Nhai kĩ giúp thức ăn đi thẳng từ miệng xuống ruột non","en":"Chewing well sends food straight from mouth to small intestine","loi":{"vi":"Dù nhai kĩ, thức ăn vẫn đi đúng thứ tự qua thực quản rồi xuống dạ dày.","en":"Even when chewed well, food still travels through the oesophagus to the stomach."}},
            {"vi":"Răng hàm hấp thụ sẵn chất dinh dưỡng ngay tại miệng","en":"Molars absorb nutrients directly inside the mouth","loi":{"vi":"Răng hàm chỉ nghiền thức ăn; việc hấp thụ chất bổ diễn ra chủ yếu ở ruột non.","en":"Molars only grind food; nutrient absorption happens mainly in the small intestine."}},
            {"vi":"Nhai kĩ làm thực quản ngắn lại nên thức ăn xuống nhanh hơn","en":"Chewing well shortens the oesophagus so food drops faster","loi":{"vi":"Chiều dài thực quản không thay đổi khi nhai; lợi ích là thức ăn nhỏ và mềm hơn.","en":"Oesophagus length does not change; chewing makes food smaller and softer."}}],
          {"vi":"Răng hàm nghiền nhỏ thức ăn và trộn nước bọt ở miệng, nhờ đó dạ dày không phải co bóp quá sức và ruột non hấp thụ dễ hơn.","en":"Molars grind food and mix it with saliva in the mouth, easing stomach churning and helping small-intestine absorption."}),
        q("s3-dg-care-tt5", "s3-digestion", 3,
          {"vi":"Mai lấy chai nước trong tủ lạnh ra, để trên bàn một giờ rồi mới uống cho đỡ lạnh bụng. Nhìn ba nhiệt kế, vì sao nước bớt lạnh?","en":"Mai takes a bottle of water from the fridge and leaves it on the table for an hour so it is not too cold to drink. Look at the three thermometers. Why is the water less cold?"},
          {"vi":"Nhiệt từ không khí ấm trong phòng truyền sang nước","en":"Heat moves from the warm room air into the water"},
          [{"vi":"Nhiệt từ nước truyền ra không khí trong phòng","en":"Heat moves from the water into the room air","loi":{"vi":"Thử so nước lúc mới lấy ra với không khí trong phòng xem cái nào nóng hơn.","en":"Compare the water just taken out with the room air. Which is warmer?"}},
            {"vi":"Nước tự sinh ra nhiệt khi không ở trong tủ lạnh","en":"The water makes its own heat outside the fridge","loi":{"vi":"Thử nghĩ xem nếu để chai trong tủ lạnh thêm một giờ thì nước có tự ấm lên không.","en":"If the bottle stayed in the fridge for another hour, would the water warm up by itself?"}},
            {"vi":"Vỏ chai giữ lại hơi lạnh của tủ lạnh","en":"The bottle keeps in the cold of the fridge","loi":{"vi":"Nếu giữ được lạnh thì số đo sau một giờ phải thế nào? Thử so với nhiệt kế thứ hai.","en":"If the cold were kept in, what would the water read after an hour? Check the second thermometer."}}],
          {"vi":"Nhiệt truyền từ nơi nóng hơn sang nơi lạnh hơn. Phòng 28 °C ấm hơn nước 4 °C nên nước nhận nhiệt, sau một giờ lên 20 °C. Uống nước bớt lạnh dễ chịu hơn cho họng và bụng.","en":"Heat moves from a warmer place to a colder one. The room at 28 °C is warmer than the water at 4 °C, so the water takes in heat and reaches 20 °C. Less cold water is easier on the throat and tummy."},
          {"loai":"nhiet-ke","cot":[{"do":4,"nhan":{"vi":"Mới lấy ra","en":"Just out"}},{"do":20,"nhan":{"vi":"Sau 1 giờ","en":"After 1 hour"}},{"do":28,"nhan":{"vi":"Trong phòng","en":"Room air"}}],"alt":{"vi":"Ba nhiệt kế: nước mới lấy ra 4 °C, nước sau 1 giờ 20 °C, không khí trong phòng 28 °C.","en":"Three thermometers: water just out 4 °C, water after 1 hour 20 °C, room air 28 °C."}}),
        q("s3-dg-care-tt6", "s3-digestion", 1,
          {"vi":"Tuấn nói: \"Vừa ăn cơm xong chạy nhanh ngay sẽ giúp tim đập mạnh và tiêu hoá thức ăn nhanh hơn.\" Nhận xét của Tuấn đúng hay sai?","en":"Tuan says: \"Running fast right after lunch makes the heart beat faster and digests food quicker.\" Is Tuan right or wrong?"},
          {"vi":"Sai vì chạy ngay khiến cơ quan tiêu hoá thiếu máu, dễ đau bụng","en":"Wrong because running diverts blood from digestion and causes pain"},
          [{"vi":"Đúng vì tim đập càng nhanh thì dạ dày càng khoẻ hơn","en":"Right because faster heartbeats always make the stomach stronger","loi":{"vi":"Khi chạy mạnh, máu ưu tiên dồn về cơ chân chứ không tập trung cho tiêu hoá.","en":"During hard running, blood shifts to leg muscles instead of digestive organs."}},
            {"vi":"Đúng vì chạy nhảy giúp thức ăn rơi nhanh qua thực quản","en":"Right because jumping helps food fall faster down the oesophagus","loi":{"vi":"Thực quản tự co bóp đẩy thức ăn, không cần chạy nhảy ngay sau bữa ăn.","en":"The oesophagus pushes food by itself; running right after eating is harmful."}},
            {"vi":"Sai vì khi chạy tim sẽ ngừng bơm máu xuống dạ dày hoàn toàn","en":"Wrong because running makes the heart stop pumping to the stomach","loi":{"vi":"Tim không ngừng bơm máu, chỉ giảm lượng máu ưu tiên cho tiêu hoá nên dễ xóc hông.","en":"The heart never stops pumping; less blood goes to digestion, causing cramps."}}],
          {"vi":"Ngay sau khi ăn, nên nghỉ ngơi nhẹ để máu tập trung giúp dạ dày và ruột tiêu hoá; chạy nhảy mạnh dễ gây đau bụng, xóc hông.","en":"Right after eating, rest lightly so blood supports digestion; running hard diverts blood to legs and can cause stomach pain."}),
        q("s3-dg-habit-tt5", "s3-digestion", 1,
          {"vi":"Nhìn hai đồng hồ ghi giờ ăn xong và giờ bắt đầu vui chơi buổi trưa của Mai. Khoảng nghỉ này mang lại lợi ích gì cho tiêu hoá và thần kinh?","en":"Look at Mai's clocks for finishing lunch and starting midday play. How does this rest help both digestion and the nervous system?"},
          {"vi":"Nghỉ 30 phút giúp tiêu hoá êm và não bộ được thư giãn","en":"Resting 30 minutes helps smooth digestion and relaxes the brain"},
          [{"vi":"Nghỉ 60 phút giúp dạ dày tiêu hoá hết sạch toàn bộ thức ăn","en":"Resting 60 minutes lets the stomach finish all digestion","loi":{"vi":"Xem lại kim phút trên hai mặt đồng hồ cách nhau bao nhiêu phút.","en":"Recheck how many minutes pass between the two clock faces."}},
            {"vi":"Nghỉ 30 phút làm não bộ ngừng hoạt động hoàn toàn buổi trưa","en":"Resting 30 minutes makes the brain stop working completely","loi":{"vi":"Não bộ luôn hoạt động điều khiển cơ thể, nghỉ ngơi chỉ giúp não thư giãn.","en":"The brain always stays active; resting simply lets it relax."}},
            {"vi":"Nghỉ 15 phút là đủ để chạy đua hết sức ngoài sân trường","en":"Resting 15 minutes is enough to race hard in the yard","loi":{"vi":"Đọc lại thời gian giữa 12 giờ và 12 giờ 30 phút trên hình đồng hồ.","en":"Read the elapsed time between 12:00 and 12:30 on the clocks again."}}],
          {"vi":"Từ 12 giờ đến 12 giờ 30 phút là 30 phút nghỉ ngơi, giúp cơ quan tiêu hoá làm việc êm ái và não bộ được thư giãn trước khi hoạt động.","en":"From 12:00 to 12:30 is a 30-minute rest, letting digestion work smoothly and the brain relax before play."},
          {"loai":"dong-ho","mat":[{"gio":12,"phut":0,"nhan":{"vi":"Ăn xong (trưa)","en":"Done eating (noon)"}},{"gio":12,"phut":30,"nhan":{"vi":"Chơi nhẹ (trưa)","en":"Light play (noon)"}}],"alt":{"vi":"Hai mặt đồng hồ buổi trưa: ăn xong lúc 12 giờ đúng, bắt đầu chơi nhẹ lúc 12 giờ 30 phút.","en":"Two midday clocks: finished lunch at 12:00, started light play at 12:30."}}),
        q("s3-dg-habit-tt6", "s3-digestion", 3,
          {"vi":"Dựa vào bảng đồ đựng, vật nào an toàn nhất để mang nước đun sôi để nguội đi học mỗi ngày?","en":"From the container table, which item is safest for carrying boiled cooled drinking water to school daily?"},
          {"vi":"Bình 1 vì nhẹ, không thấm nước và nắp kín tránh bụi bẩn","en":"Bottle 1: light, waterproof, tightly sealed"},
          [{"vi":"Bình 2 vì thuỷ tinh trong suốt nên uống vẫn rất an toàn","en":"Bottle 2 because clear glass is always safe to drink from","loi":{"vi":"Thuỷ tinh bị nứt dễ vỡ và cắt đứt tay hoặc miệng khi sử dụng.","en":"Cracked glass breaks easily and can cut your hands or mouth."}},
            {"vi":"Cốc 3 vì cốc giấy nhẹ và giữ nước nóng lạnh tốt nhất","en":"Cup 3 because thin paper is light and keeps water best","loi":{"vi":"Giấy mỏng dễ thấm nước bị rách, lại không có nắp nên bụi bẩn dễ rơi vào.","en":"Thin paper soaks through and tears, and without a lid dirt gets in."}},
            {"vi":"Cả bình 1 và bình 2 đều mang đi học an toàn như nhau","en":"Both Bottle 1 and Bottle 2 are equally safe for school","loi":{"vi":"Kiểm tra lại cột tình trạng của bình 2 xem có nguy cơ gây thương tích không.","en":"Check the condition column for Bottle 2 to spot any injury risk."}}],
          {"vi":"Bình nhựa sạch có nắp kín nhẹ, không thấm nước và giữ nước uống vệ sinh cho hệ tiêu hoá; thuỷ tinh nứt dễ gây đứt tay, miệng.","en":"A clean lidded plastic bottle is light, waterproof, and hygienic for digestion; cracked glass can cut and thin paper leaks."},
          {"loai":"bang","cot":[{"vi":"Đồ đựng","en":"Container"},{"vi":"Vật liệu","en":"Material"},{"vi":"Tình trạng","en":"Condition"}],"hang":[[{"vi":"Bình 1","en":"Bottle 1"},{"vi":"Nhựa sạch","en":"Clean plastic"},{"vi":"Nắp đậy kín","en":"Tight lid"}],[{"vi":"Bình 2","en":"Bottle 2"},{"vi":"Thuỷ tinh","en":"Glass"},{"vi":"Miệng bị nứt","en":"Cracked rim"}],[{"vi":"Cốc 3","en":"Cup 3"},{"vi":"Giấy mỏng","en":"Thin paper"},{"vi":"Không nắp","en":"No lid"}]],"alt":{"vi":"Bảng ba đồ đựng: bình 1 nhựa sạch nắp kín; bình 2 thuỷ tinh miệng nứt; cốc 3 giấy mỏng không nắp.","en":"Table of three containers: Bottle 1 clean plastic with tight lid; Bottle 2 glass with cracked rim; Cup 3 thin paper with no lid."}}),
        q("s3-bt-count-tt5", "s3-baby-teeth", 0,
          {"vi":"Biểu đồ tranh cho thấy 4 cung hàm răng sữa của bé 6 tuổi. Bé vừa mọc thêm 4 răng hàm lớn vĩnh viễn phía sau. Hiện bé có bao nhiêu răng để nhai thức ăn?","en":"The pictograph shows a 6-year-old's 4 baby-teeth quadrants. Four permanent molars just grew behind them. How many teeth help chew food now?"},
          {"vi":"24 răng","en":"24 teeth"},
          [{"vi":"20 răng","en":"20 teeth","loi":{"vi":"Răng hàm lớn mọc thêm ở phía sau không thay thế răng sữa nào, cần cộng thêm.","en":"First permanent molars grow behind without replacing baby teeth, so add them."}},
            {"vi":"16 răng","en":"16 teeth","loi":{"vi":"Răng hàm số 6 mọc thêm chứ không làm rụng bớt răng sữa đi.","en":"The 6-year molars add to the count rather than subtracting baby teeth."}},
            {"vi":"32 răng","en":"32 teeth","loi":{"vi":"32 là số răng tối đa của người trưởng thành, bé mới thêm 4 răng hàm lớn.","en":"32 is the adult maximum; this child only added 4 permanent molars."}}],
          {"vi":"Bốn cung hàm có 4 × 5 = 20 răng sữa. Cộng thêm 4 răng hàm lớn vĩnh viễn mọc phía sau được 20 + 4 = 24 răng giúp nhai thức ăn.","en":"Four quadrants have 4 × 5 = 20 baby teeth. Adding 4 new permanent molars gives 20 + 4 = 24 teeth for chewing."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"răng sữa","en":"baby tooth"},"hang":[{"soHinh":5,"nhan":{"vi":"Hàm trên trái","en":"Upper left"}},{"soHinh":5,"nhan":{"vi":"Hàm trên phải","en":"Upper right"}},{"soHinh":5,"nhan":{"vi":"Hàm dưới trái","en":"Lower left"}},{"soHinh":5,"nhan":{"vi":"Hàm dưới phải","en":"Lower right"}}],"alt":{"vi":"Biểu đồ tranh bốn cung hàm: mỗi cung có 5 hình răng sữa, mỗi hình ứng với 1 răng.","en":"Pictograph of four jaw quadrants: each quadrant shows 5 baby-tooth icons, 1 tooth per icon."}}),
        q("s3-bt-count-tt6", "s3-baby-teeth", 2,
          {"vi":"Chi nói: \"Bộ răng sữa có 20 chiếc, bộ răng vĩnh viễn có 32 chiếc. Vậy em chỉ mọc 12 chiếc răng vĩnh viễn thôi.\" Chi nói đúng hay sai?","en":"Chi says, \"A baby set has 20 teeth and a permanent set has 32. So only 12 permanent teeth will grow.\" Is Chi right or wrong?"},
          {"vi":"Sai, vì 20 chiếc răng sữa cũng được thay","en":"Wrong, because the 20 baby teeth are replaced too"},
          [{"vi":"Đúng, vì 32 − 20 = 12","en":"Right, because 32 − 20 = 12","loi":{"vi":"Phép trừ này cho biết bộ sau nhiều hơn bộ trước mấy chiếc. Thử nghĩ xem răng sữa có ở lại mãi không.","en":"This shows how many more teeth the later set has. Do baby teeth stay for ever?"}},
            {"vi":"Sai, vì 32 + 20 = 52 chiếc","en":"Wrong, because 32 + 20 = 52 teeth","loi":{"vi":"Cách này đếm cả răng sữa. Thử đếm riêng răng vĩnh viễn trong một bộ đầy đủ.","en":"This counts the baby teeth as well. Count only the permanent teeth in a full set."}},
            {"vi":"Đúng, vì răng sữa không bao giờ rụng","en":"Right, because baby teeth never fall out","loi":{"vi":"Thử nhớ xem các bạn 6, 7 tuổi hay có chuyện gì với răng cửa.","en":"What often happens to the front teeth of six- and seven-year-olds?"}}],
          {"vi":"Răng sữa rụng dần và răng vĩnh viễn mọc thay. 20 chiếc mọc thay chỗ răng sữa, thêm 12 chiếc mọc mới nên bộ răng vĩnh viễn đầy đủ có 20 + 12 = 32 chiếc.","en":"Baby teeth fall out and permanent teeth replace them. 20 teeth replace baby teeth and 12 more are new, so a full permanent set has 20 + 12 = 32 teeth."}),
        q("s3-bt-care-tt5", "s3-baby-teeth", 2,
          {"vi":"Vì sao không nên nhai nước đá lạnh 0 °C ngay sau khi vừa uống canh nóng?","en":"Why shouldn't you chew 0 °C ice right after drinking hot soup?"},
          {"vi":"Thay đổi nhiệt độ đột ngột dễ làm ê buốt và hại men răng","en":"Sudden heat change harms tooth enamel"},
          [{"vi":"Nước đá làm răng sữa rụng ngay lập tức trong một phút","en":"Ice makes baby teeth fall out within one minute","loi":{"vi":"Nước đá không làm răng rụng ngay, nhưng thay đổi nóng lạnh đột ngột rất hại răng.","en":"Ice does not make teeth fall out instantly, but sudden heat-cold swings harm them."}},
            {"vi":"Nước đá có nhiều đường nên dễ làm sâu răng","en":"Ice has lots of sugar, so it causes tooth decay","loi":{"vi":"Nước đá chỉ là nước đông lại. Thử nghĩ xem trong nước lọc có đường không.","en":"Ice is only frozen water. Is there any sugar in plain water?"}},
            {"vi":"Nhai đá lạnh chỉ tốt vì giúp răng sạch mảng bám nhanh hơn","en":"Chewing ice is good because it scrubs plaque off faster","loi":{"vi":"Nhai vật quá cứng và quá lạnh như đá dễ làm mẻ răng và ê buốt.","en":"Chewing hard ice risks chipping teeth and causing sharp sensitivity."}}],
          {"vi":"Nhiệt truyền rất nhanh khi chuyển từ canh nóng sang đá 0 °C, cộng thêm đá cứng dễ làm ê buốt, hại men răng và mẻ răng.","en":"Rapid heat transfer from hot soup to 0 °C hard ice causes sharp sensitivity, harms enamel, and risks chipping teeth."}),
        q("s3-bt-care-tt6", "s3-baby-teeth", 0,
          {"vi":"Bảng ghi ba bàn chải. Bàn chải nào hợp nhất để một bạn lớp 3 chải tới răng hàm trong cùng mà không làm đau nướu?","en":"The table lists three toothbrushes. Which one best lets a Grade 3 child reach the back molars without hurting the gums?"},
          {"vi":"Bàn chải A","en":"Brush A"},
          [{"vi":"Bàn chải B","en":"Brush B","loi":{"vi":"Thử nghĩ xem sợi lông cứng chạm vào nướu sẽ thấy thế nào.","en":"How would stiff bristles feel on your gums?"}},
            {"vi":"Bàn chải C","en":"Brush C","loi":{"vi":"Thử nghĩ xem đầu bàn chải ấy có vào được tới chỗ răng trong cùng không.","en":"Could a brush head like that fit right at the back?"}},
            {"vi":"Cả ba như nhau","en":"All three are the same","loi":{"vi":"Thử đọc từng cột rồi tìm chỗ khác nhau giữa ba bàn chải.","en":"Read each column and find how the three brushes differ."}}],
          {"vi":"Lông mềm không làm xước nướu, đầu nhỏ đưa được tới răng hàm trong cùng. Chỉ bàn chải A có cả hai điều này.","en":"Soft bristles do not scratch the gums, and a small head reaches the back molars. Only Brush A has both."},
          {"loai":"bang","cot":[{"vi":"Bàn chải","en":"Brush"},{"vi":"Sợi lông","en":"Bristles"},{"vi":"Đầu","en":"Head"}],"hang":[[{"vi":"A","en":"A"},{"vi":"Mềm","en":"Soft"},{"vi":"Nhỏ","en":"Small"}],[{"vi":"B","en":"B"},{"vi":"Cứng","en":"Stiff"},{"vi":"Nhỏ","en":"Small"}],[{"vi":"C","en":"C"},{"vi":"Mềm","en":"Soft"},{"vi":"To","en":"Big"}]],"alt":{"vi":"Bảng ba bàn chải: A lông mềm, đầu nhỏ; B lông cứng, đầu nhỏ; C lông mềm, đầu to.","en":"Three brushes: A soft bristles, small head; B stiff bristles, small head; C soft bristles, big head."}})
      ]
    },
    {
      id: "tnxh3-kh-tim-nao", title: {"vi":"TNXH 3 · Ghép hai bài: tim, mạch máu và não","en":"Science 3 · Two lessons in one: heart, blood vessels and brain"}, goal: GOAL,
      levels: [
        lv("s3-cr-flow", "Vai trò của tim, mạch máu và vòng tuần hoàn", "Role of the heart, blood vessels and circulation"),
        lv("s3-cr-pulse", "Đo nhịp mạch lúc nghỉ, sau vận động và bảo vệ tim", "Counting pulse at rest, after exercise and heart care"),
        lv("s3-nv-parts", "Não, tuỷ sống, dây thần kinh và đường đi của tin", "Brain, spinal cord, nerves and how messages travel"),
        lv("s3-nv-protect", "Bảo vệ não: ngủ đủ, đội mũ bảo hiểm, phản xạ an toàn", "Protecting the brain: sleep, helmets and safe reflexes"),
        lv("s3-nv-apply", "Giữ an toàn cho cơ quan thần kinh mỗi ngày", "Keeping the nervous system safe every day")
      ],
      questions: [
        q("s3-cr-flow-tt5", "s3-circulation", 3,
          {"vi":"Dãy sau mô tả đường máu mang ô-xi đi nuôi não bộ. Bước nào bị viết sai chiều chảy của máu?","en":"This sequence traces oxygen-rich blood feeding the brain. Which step states the wrong blood flow direction?"},
          {"vi":"Bước 4 vì tĩnh mạch đưa máu từ các cơ quan về tim","en":"Step 4: veins return blood to the heart"},
          [{"vi":"Bước 1 vì máu giàu ô-xi đi từ dạ dày về tim","en":"Step 1 because oxygen-rich blood flows from stomach to heart","loi":{"vi":"Phổi lấy khí ô-xi từ không khí rồi đưa máu giàu ô-xi về tim.","en":"The lungs take in oxygen and send oxygen-rich blood to the heart."}},
            {"vi":"Bước 2 vì động mạch chỉ đưa máu từ cơ thể về tim","en":"Step 2 because arteries only return blood to the heart","loi":{"vi":"Phân biệt lại vai trò của động mạch (ra khỏi tim) và tĩnh mạch (về tim).","en":"Review the roles of arteries (away from heart) versus veins (back to heart)."}},
            {"vi":"Bước 3 vì não bộ không cần ô-xi từ máu để hoạt động","en":"Step 3 because the brain needs no oxygen from blood","loi":{"vi":"Não bộ và mọi cơ quan đều cần máu mang ô-xi và chất bổ tới nuôi liên tục.","en":"The brain and every organ need blood delivering oxygen and nutrients continuously."}}],
          {"vi":"Động mạch đưa máu từ tim đi nuôi cơ quan như não, còn tĩnh mạch đưa máu từ cơ quan trở về tim. Vì vậy Bước 4 sai.","en":"Arteries carry blood away from the heart to organs like the brain, while veins return blood to the heart. So Step 4 is wrong."},
          {"loai":"day","o":[{"vi":"B1: Máu từ phổi về tim","en":"S1: Blood flows lungs to heart"},{"vi":"B2: Tim bơm máu theo động mạch","en":"S2: Heart pumps via arteries"},{"vi":"B3: Mao mạch đưa ô-xi tới não","en":"S3: Capillaries feed oxygen to brain"},{"vi":"B4: Tĩnh mạch đưa máu lên não","en":"S4: Veins carry blood to brain"}],"alt":{"vi":"Dãy bốn bước: Bước 1 máu từ phổi về tim; Bước 2 tim bơm theo động mạch; Bước 3 mao mạch nuôi não; Bước 4 tĩnh mạch đưa máu từ tim lên não.","en":"Four-step sequence: Step 1 blood from lungs to heart; Step 2 heart pumps via arteries; Step 3 capillaries feed brain; Step 4 veins carry blood from heart to brain."}}),
        q("s3-cr-flow-tt6", "s3-circulation", 1,
          {"vi":"Hương nói: \"Máu chảy qua mao mạch vừa mang ô-xi từ phổi vừa mang chất dinh dưỡng ruột non hấp thụ đến nuôi cơ thể.\" Nhận xét này đúng hay sai?","en":"Huong says: \"Blood in capillaries carries both oxygen from lungs and nutrients absorbed by the small intestine to feed the body.\" Right or wrong?"},
          {"vi":"Đúng vì máu vận chuyển cả ô-xi và chất dinh dưỡng","en":"Right because blood delivers both oxygen and nutrients"},
          [{"vi":"Sai vì máu chỉ mang ô-xi chứ không mang chất dinh dưỡng","en":"Wrong because blood carries only oxygen and no nutrients","loi":{"vi":"Nhớ lại chất dinh dưỡng sau khi ruột non hấp thụ sẽ đi vào đâu để tới các cơ quan.","en":"Recall where nutrients go after the small intestine absorbs them."}},
            {"vi":"Sai vì ruột già mới hấp thụ toàn bộ chất dinh dưỡng vào máu","en":"Wrong because the large intestine absorbs all nutrients to blood","loi":{"vi":"Ruột già chủ yếu hấp thụ nước; ruột non mới hấp thụ phần lớn chất dinh dưỡng.","en":"The large intestine mainly absorbs water; the small intestine absorbs nutrients."}},
            {"vi":"Đúng nhưng máu tự tạo ra chất dinh dưỡng ngay trong tim","en":"Right, yet blood creates nutrients inside the heart itself","loi":{"vi":"Chất dinh dưỡng đến từ thức ăn được hệ tiêu hoá xử lí và ruột non hấp thụ.","en":"Nutrients come from food digested and absorbed by the small intestine."}}],
          {"vi":"Hệ tiêu hoá đưa chất dinh dưỡng từ ruột non vào máu, phổi cung cấp ô-xi, rồi tim bơm máu qua mao mạch nuôi khắp cơ thể.","en":"The small intestine passes nutrients into blood, lungs supply oxygen, and the heart pumps blood via capillaries everywhere."}),
        q("s3-cr-pulse-tt5", "s3-circulation", 1,
          {"vi":"Biểu đồ cột ghi số nhịp mạch trong 10 giây của Nam. Khi chạy nhẹ, hệ thần kinh điều khiển tim đập tăng thêm bao nhiêu nhịp trong 10 giây so với lúc ngồi nghỉ?","en":"The bar chart shows Nam's pulse in 10 seconds. When jogging, how many more beats in 10 seconds does the nervous system trigger compared to resting?"},
          {"vi":"6 nhịp","en":"6 beats"},
          [{"vi":"3 nhịp","en":"3 beats","loi":{"vi":"Đề so sánh lúc chạy nhẹ với lúc ngồi nghỉ, không phải với lúc đi bộ.","en":"Compare jogging with resting, not with walking."}},
            {"vi":"30 nhịp","en":"30 beats","loi":{"vi":"Để tìm số nhịp tăng thêm, cần trừ số nhịp hai cột thay vì cộng lại.","en":"To find how many more beats, subtract the two bars instead of adding."}},
            {"vi":"9 nhịp","en":"9 beats","loi":{"vi":"Đọc lại đúng số vạch ở cột ngồi nghỉ và cột chạy nhẹ rồi trừ lại.","en":"Recheck the tick values for resting and jogging before subtracting."}}],
          {"vi":"Lúc chạy nhẹ là 18 nhịp, lúc ngồi nghỉ là 12 nhịp trong 10 giây. Tim đập tăng thêm: 18 − 12 = 6 nhịp để bơm thêm máu nuôi cơ.","en":"Jogging is 18 beats and resting is 12 beats in 10 seconds. Increase: 18 − 12 = 6 beats to pump more blood to muscles."},
          {"loai":"cot","donVi":{"vi":"nhịp","en":"beats"},"vach":3,"cot":[{"so":12,"nhan":{"vi":"Ngồi nghỉ","en":"Resting"}},{"so":15,"nhan":{"vi":"Đi bộ","en":"Walking"}},{"so":18,"nhan":{"vi":"Chạy nhẹ","en":"Jogging"}}],"alt":{"vi":"Biểu đồ cột đơn vị nhịp, mỗi vạch 3: ngồi nghỉ 12 nhịp, đi bộ 15 nhịp, chạy nhẹ 18 nhịp trong 10 giây.","en":"Bar chart in beats, 3 per tick: Resting 12, Walking 15, Jogging 18 beats in 10 seconds."}}),
        q("s3-cr-pulse-tt6", "s3-circulation", 3,
          {"vi":"Bình muốn biết uống một cốc nước mát xong mạch có thay đổi không. Bình ngồi yên, đếm mạch 10 giây trước khi uống và 15 giây sau khi uống. Cần sửa gì để so sánh công bằng?","en":"Binh wants to know if a cool drink changes his pulse. Sitting still, he counts beats for 10 seconds before the drink and 15 seconds after it. What should he change to make the comparison fair?"},
          {"vi":"Đếm mạch trong 10 giây ở cả hai lần","en":"Count for 10 seconds both times"},
          [{"vi":"Chạy tại chỗ một lúc trước lần đếm thứ hai","en":"Jog on the spot before the second count","loi":{"vi":"Thử kể ra mọi thứ khác nhau giữa hai lần đếm nếu làm thêm việc này.","en":"List everything that would differ between the two counts if he did this."}},
            {"vi":"Uống hai cốc nước rồi đếm trong 15 giây","en":"Drink two cups, then count for 15 seconds","loi":{"vi":"Thử viết số giây của hai lần đếm cạnh nhau rồi so.","en":"Write the seconds of the two counts side by side and compare."}},
            {"vi":"Đếm 5 giây trước khi uống, 15 giây sau khi uống","en":"Count 5 seconds before and 15 seconds after","loi":{"vi":"Thử nghĩ xem đếm lâu hơn thì số nhịp nhiều hơn vì nước mát hay vì lí do khác.","en":"If you count for longer, are there more beats because of the drink or for another reason?"}}],
          {"vi":"Đếm lâu hơn thì số nhịp tự nhiên nhiều hơn. Hai lần đếm phải cùng số giây và cùng ngồi yên thì mới biết nước mát có làm mạch đổi hay không.","en":"Counting for longer always gives more beats. Both counts need the same number of seconds and the same sitting still to show whether the drink made a difference."}),
        q("s3-nv-parts-tt5", "s3-nervous", 0,
          {"vi":"Dựa vào bảng cơ quan trong cơ thể, cặp nào nêu đúng cơ quan điều khiển suy nghĩ, vận động và cơ quan bơm máu?","en":"From the organ table, which pair correctly names the organ controlling thought and movement and the organ pumping blood?"},
          {"vi":"Não điều khiển suy nghĩ, vận động; tim co bóp bơm máu","en":"The brain controls thought and movement; the heart pumps blood"},
          [{"vi":"Tim điều khiển suy nghĩ, vận động; não co bóp bơm máu","en":"The heart controls thought and movement; the brain pumps blood","loi":{"vi":"Thử đặt tay lên ngực trái xem cơ quan ở đó đang làm việc gì.","en":"Put a hand on your chest. What is the organ there doing?"}},
            {"vi":"Dạ dày điều khiển vận động; não nhào trộn thức ăn","en":"The stomach controls movement; the brain churns food","loi":{"vi":"Dạ dày thuộc hệ tiêu hoá dùng để nhào trộn thức ăn, không điều khiển vận động.","en":"The stomach belongs to digestion and churns food rather than controlling movement."}},
            {"vi":"Não chỉ dùng khi học toán, còn tim điều khiển chạy nhảy","en":"The brain works only for maths while the heart controls running","loi":{"vi":"Não điều khiển cả suy nghĩ học tập lẫn các hoạt động chạy nhảy, thể thao.","en":"The brain controls both thinking and physical activities like running."}}],
          {"vi":"Não thuộc hệ thần kinh điều khiển mọi suy nghĩ và vận động; tim thuộc hệ tuần hoàn co bóp bơm máu đi khắp cơ thể.","en":"The brain in the nervous system controls all thinking and movement; the heart in the circulatory system pumps blood."},
          {"loai":"bang","cot":[{"vi":"Cơ quan","en":"Organ"},{"vi":"Thuộc hệ","en":"System"}],"hang":[[{"vi":"Não","en":"Brain"},{"vi":"Thần kinh","en":"Nervous"}],[{"vi":"Tim","en":"Heart"},{"vi":"Tuần hoàn","en":"Circulatory"}],[{"vi":"Dạ dày","en":"Stomach"},{"vi":"Tiêu hoá","en":"Digestive"}]],"alt":{"vi":"Bảng: não thuộc hệ thần kinh, tim thuộc hệ tuần hoàn, dạ dày thuộc hệ tiêu hoá.","en":"Brain: nervous system; heart: circulatory system; stomach: digestive system."}}),
        q("s3-nv-parts-tt6", "s3-nervous", 2,
          {"vi":"Khi tay chạm phải ấm nước đang nóng 80 °C, bộ phận nào của hệ thần kinh giúp tay giật lùi ngay lập tức để giảm bỏng?","en":"When a hand touches an 80 °C hot kettle, which parts of the nervous system pull the hand back instantly to reduce burns?"},
          {"vi":"Dây thần kinh và tuỷ sống phối hợp phản xạ thật nhanh","en":"Nerves and the spinal cord coordinate a fast reflex"},
          [{"vi":"Động mạch và tĩnh mạch tự kéo ngón tay ra khỏi ấm nóng","en":"Arteries and veins pull fingers away from the hot kettle","loi":{"vi":"Động mạch và tĩnh mạch dẫn máu, không trực tiếp truyền tín hiệu phản xạ.","en":"Arteries and veins carry blood rather than triggering reflex signals."}},
            {"vi":"Thực quản và dạ dày truyền lệnh cho cánh tay giật lùi","en":"Oesophagus and stomach send commands to pull the arm back","loi":{"vi":"Thực quản và dạ dày thuộc hệ tiêu hoá, không thuộc hệ thần kinh.","en":"The oesophagus and stomach are digestive organs, not nervous system parts."}},
            {"vi":"Da bàn tay tự nhớ tránh nóng mà không cần dây thần kinh","en":"Hand skin avoids heat alone without needing any nerves","loi":{"vi":"Da nhận cảm giác nóng nhưng cần dây thần kinh truyền tín hiệu để tạo phản xạ.","en":"Skin senses heat, yet nerves must carry signals to trigger the reflex."}}],
          {"vi":"Khi gặp vật nóng 80 °C, dây thần kinh truyền tín hiệu nóng về tuỷ sống tạo phản xạ rụt tay tức thì giúp bảo vệ da khỏi bỏng nặng.","en":"On touching an 80 °C kettle, nerves signal the spinal cord for an instant pull-back reflex that limits burns."}),
        q("s3-nv-protect-tt5", "s3-nervous", 2,
          {"vi":"Nhìn hai mặt đồng hồ ghi giờ đi ngủ buổi tối và giờ thức dậy buổi sáng của Hoa. Hoa ngủ bao nhiêu giờ, và thời lượng đó có đủ cho não học sinh lớp 3 không?","en":"Look at Hoa's evening bedtime and morning wake-up clocks. How many hours does Hoa sleep, and is it enough for a Grade 3 brain?"},
          {"vi":"9 giờ, đủ mức giúp não bộ nghỉ ngơi và tỉnh táo","en":"9 hours, enough for the brain to rest and stay alert"},
          [{"vi":"3 giờ, quá ít nên sáng hôm sau não bộ rất mệt mỏi","en":"3 hours, too short so the brain feels tired next morning","loi":{"vi":"Đếm từ 9 giờ tối qua 12 giờ đêm rồi tới 6 giờ sáng, không lấy 9 trừ 6.","en":"Count from 9 pm past midnight to 6 am instead of subtracting 6 from 9."}},
            {"vi":"15 giờ, quá dài nên không tốt cho sức khoẻ buổi sáng","en":"15 hours, too long for healthy morning energy","loi":{"vi":"Không cộng 9 và 6 lại; hãy đếm số giờ từ 9 giờ tối tới 12 giờ đêm rồi thêm 6 giờ.","en":"Do not add 9 and 6; count from 9 pm to midnight, then add 6 hours."}},
            {"vi":"9 giờ nhưng vẫn thiếu vì lớp 3 phải ngủ đủ 14 giờ","en":"9 hours, still too short since Grade 3 needs 14 hours","loi":{"vi":"Nhớ lại mức ngủ đủ mỗi đêm cho học sinh tiểu học khoảng 9 đến 10 giờ.","en":"Recall that elementary students need about 9 to 10 hours of sleep nightly."}}],
          {"vi":"Từ 9 giờ tối đến 12 giờ đêm là 3 giờ, cộng thêm 6 giờ sáng được 9 giờ. Học sinh lớp 3 ngủ 9–10 giờ mỗi đêm giúp não nghỉ ngơi và ăn sáng ngon miệng.","en":"From 9 pm to midnight is 3 hours, plus 6 hours to 6 am equals 9 hours, matching the 9–10 hours a Grade 3 brain needs."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":0,"nhan":{"vi":"Đi ngủ (tối)","en":"Bedtime (evening)"}},{"gio":6,"phut":0,"nhan":{"vi":"Thức dậy (sáng)","en":"Wake up (morning)"}}],"alt":{"vi":"Hai đồng hồ: đi ngủ lúc 9 giờ tối và thức dậy lúc 6 giờ sáng hôm sau.","en":"Two clocks: bedtime at 9:00 in the evening and wake up at 6:00 the next morning."}}),
        q("s3-nv-protect-tt6", "s3-nervous", 0,
          {"vi":"Vì sao mũ bảo hiểm đi xe đạp có lớp vỏ nhựa cứng bên ngoài và lớp xốp mềm bên trong?","en":"Why does a bicycle helmet combine a hard plastic outer shell with a soft foam inner liner?"},
          {"vi":"Vỏ nhựa cứng chịu va đập, lớp xốp mềm đệm êm bảo vệ não","en":"Hard shell resists impact, soft foam cushions"},
          [{"vi":"Lớp nhựa cứng giữ ấm đầu còn lớp xốp thấm hút hết nước mưa","en":"Hard plastic warms the head while foam soaks up rainwater","loi":{"vi":"Công dụng chính của mũ bảo hiểm là bảo vệ hộp sọ và não bộ khỏi chấn thương khi ngã.","en":"A helmet's main purpose is protecting the skull and brain during a fall."}},
            {"vi":"Vỏ cứng làm mũ thật nặng để gió không thổi bay khỏi đầu","en":"The hard shell makes the helmet heavy so wind cannot blow it off","loi":{"vi":"Quai cài vừa khít giúp giữ mũ trên đầu, còn vỏ cứng và xốp dùng để chống va đập.","en":"A buckled strap holds the helmet on; shell and foam absorb impacts."}},
            {"vi":"Lớp xốp mềm giúp mũ nổi được trên nước khi đi gần sông","en":"Soft foam helps the helmet float when riding near rivers","loi":{"vi":"Lớp xốp bên trong mũ nhằm giảm lực chấn động lên não khi xảy ra va chạm.","en":"The inner foam cushions impact forces to protect the brain in a crash."}}],
          {"vi":"Kết hợp vật liệu nhựa cứng bên ngoài chịu lực và xốp mềm bên trong giảm chấn động giúp bảo vệ hộp sọ, não bộ an toàn khi đi xe.","en":"Combining impact-resistant hard plastic outside with shock-absorbing soft foam inside protects the skull and brain."}),
        q("s3-nv-apply-tt5", "s3-nervous", 3,
          {"vi":"An nói: \"Chơi thể thao vừa sức ngoài trời và nghỉ ngơi hợp lí giúp cả não bộ tỉnh táo lẫn tim mạch bơm máu khoẻ hơn.\" Câu nói này đúng hay sai?","en":"An says: \"Moderate outdoor sports and proper rest keep both the brain alert and the heart pumping stronger.\" Right or wrong?"},
          {"vi":"Đúng vì vận động vừa sức và nghỉ đủ tốt cho cả hai hệ","en":"Right because moderate exercise and rest benefit both systems"},
          [{"vi":"Sai vì chơi thể thao chỉ giúp chân khoẻ, không ích gì cho não","en":"Wrong because sports only strengthen legs and never help the brain","loi":{"vi":"Vận động tăng lưu thông máu mang ô-xi lên não giúp tinh thần sảng khoái và tập trung hơn.","en":"Exercise improves oxygen-rich blood flow to the brain, boosting alertness."}},
            {"vi":"Sai vì nghỉ ngơi làm tim yếu đi do đập chậm hơn lúc chạy","en":"Wrong because resting weakens the heart by beating slower","loi":{"vi":"Nghỉ ngơi giúp tim và hệ thần kinh hồi phục sau khi vận động, hoàn toàn không làm tim yếu.","en":"Rest lets the heart and nervous system recover; it does not weaken the heart."}},
            {"vi":"Đúng nhưng càng tập mệt kiệt sức càng tốt cho não bộ","en":"Right, and exercising until total exhaustion is even better","loi":{"vi":"Cần vận động vừa sức và nghỉ hợp lí; tập quá sức gây mệt mỏi cho cả tim và thần kinh.","en":"Exercise moderately and rest well; overexertion strains both heart and nerves."}}],
          {"vi":"Vận động vừa sức giúp tim bơm máu giàu ô-xi nuôi cơ thể và não tốt hơn, còn nghỉ ngơi hợp lí giúp hệ thần kinh hồi phục tỉnh táo.","en":"Moderate exercise helps the heart pump oxygen-rich blood to body and brain, while proper rest restores nervous system energy."}),
        q("s3-nv-apply-tt6", "s3-nervous", 1,
          {"vi":"Khi đang chơi gần cánh đồng bằng trống trải thì trời nổi giông sét và mưa lớn, em nên xử lí thế nào để an toàn?","en":"While playing near an open flat plain, a thunderstorm with lightning and heavy rain begins. What should you do to stay safe?"},
          {"vi":"Vào ngay trong nhà kín an toàn cùng người lớn","en":"Go inside a closed building with an adult"},
          [{"vi":"Đứng trú dưới một gốc cây cao đứng lẻ loi giữa cánh đồng","en":"Shelter under a tall lone tree in the open field","loi":{"vi":"Cây cao đứng lẻ loi giữa vùng trống rất dễ bị sét đánh trúng.","en":"A tall lone tree in an open area is very likely to be struck by lightning."}},
            {"vi":"Tiếp tục chạy chơi giữa đồng bằng trống để mau về đích","en":"Keep running across the open plain to finish the game","loi":{"vi":"Ở ngoài trời trống trải khi có giông sét cực kì nguy hiểm, cần tìm nơi kín trú ngay.","en":"Staying outdoors in an open plain during lightning is dangerous; go indoors."}},
            {"vi":"Lội xuống bờ sông gần đó ngồi chờ hết cơn mưa giông","en":"Sit in the nearby river edge until the storm passes","loi":{"vi":"Tuyệt đối tránh xa mặt nước và sông hồ khi có mưa giông, sấm sét.","en":"Always stay away from rivers and water during thunderstorms and lightning."}}],
          {"vi":"Trên đồng bằng trống trải, không đứng ngoài trời, dưới cây cao hay gần sông nước khi có giông sét; cần bình tĩnh vào ngay nhà kín an toàn.","en":"On an open plain during a thunderstorm, stay away from lone trees and water; go calmly inside an enclosed building right away."})
      ]
    },
    {
      id: "tnxh3-kh-trai-dat", title: {"vi":"TNXH 3 · Ghép hai bài: đới khí hậu và địa hình","en":"Science 3 · Two lessons in one: climate zones and landforms"}, goal: GOAL,
      levels: [
        lv("s3-cz-map", "Xích đạo, hai bán cầu và vị trí Việt Nam", "Equator, hemispheres and location of Viet Nam"),
        lv("s3-cz-zones", "Đặc điểm năm đới khí hậu trên Trái Đất", "Features of the five climate zones on Earth"),
        lv("s3-cz-apply", "Góc chiếu Mặt Trời và chuẩn bị đồ theo khí hậu", "Sunlight angle and packing for climates"),
        lv("s3-lf-land", "Phân biệt núi, đồi, cao nguyên và đồng bằng", "Distinguishing mountains, hills, plateaus and plains"),
        lv("s3-lf-water", "Sông, hồ, đại dương và vị trí châu Á", "Rivers, lakes, oceans and locating Asia")
      ],
      questions: [
        q("s3-cz-map-tt5", "s3-climate-zones", 1,
          {"vi":"Quan sát bảng vị trí trên Trái Đất. Hàng nào ghi đúng cả châu lục và đới khí hậu của Việt Nam?","en":"Look at the Earth location table. Which row matches both Vietnam's continent and its climate zone?"},
          {"vi":"Hàng 1 vì Việt Nam ở châu Á và thuộc đới nóng","en":"Row 1 because Vietnam is in Asia and the hot zone"},
          [{"vi":"Hàng 2 vì miền Bắc Việt Nam có mùa đông lạnh giá","en":"Row 2 because northern Vietnam has a chilly winter","loi":{"vi":"Dù có mùa đông mát lạnh, vị trí Việt Nam gần xích đạo nên vẫn thuộc đới nóng.","en":"Even with cool winters, Vietnam's position near the equator puts it in the hot zone."}},
            {"vi":"Hàng 3 vì Việt Nam nằm ở châu Âu giáp Đại Tây Dương","en":"Row 3 because Vietnam lies in Europe by the Atlantic","loi":{"vi":"Nhớ lại tên châu lục nơi Việt Nam nằm và tiếp giáp Thái Bình Dương.","en":"Recall which continent Vietnam belongs to beside the Pacific Ocean."}},
            {"vi":"Không hàng nào đúng vì Việt Nam thuộc đới ôn hoà","en":"No row is right because Vietnam is in the temperate zone","loi":{"vi":"Kiểm tra lại đới khí hậu chính của Việt Nam ở Bắc bán cầu gần xích đạo.","en":"Recheck Vietnam's climate zone in the Northern Hemisphere near the equator."}}],
          {"vi":"Việt Nam thuộc châu Á và nằm ở Bắc bán cầu trong đới nóng, nên hàng 1 là hàng ghi đúng cả hai thông tin.","en":"Vietnam is in Asia and lies in the Northern Hemisphere's hot zone, so Row 1 matches both facts."},
          {"loai":"bang","cot":[{"vi":"Hàng","en":"Row"},{"vi":"Châu lục","en":"Continent"},{"vi":"Đới khí hậu","en":"Climate zone"}],"hang":[[{"vi":"Hàng 1","en":"Row 1"},{"vi":"Châu Á","en":"Asia"},{"vi":"Đới nóng","en":"Hot zone"}],[{"vi":"Hàng 2","en":"Row 2"},{"vi":"Châu Á","en":"Asia"},{"vi":"Đới lạnh","en":"Cold zone"}],[{"vi":"Hàng 3","en":"Row 3"},{"vi":"Châu Âu","en":"Europe"},{"vi":"Đới nóng","en":"Hot zone"}]],"alt":{"vi":"Bảng ba hàng: hàng 1 châu Á và đới nóng; hàng 2 châu Á và đới lạnh; hàng 3 châu Âu và đới nóng.","en":"Table of three rows: Row 1 Asia and hot zone; Row 2 Asia and cold zone; Row 3 Europe and hot zone."}}),
        q("s3-cz-map-tt6", "s3-climate-zones", 3,
          {"vi":"Khánh nói: \"Gấu Bắc Cực và chim cánh cụt thường đi săn cùng nhau trên một tảng băng vì đều sống ở đới lạnh.\" Câu nói này đúng hay sai?","en":"Khanh says: \"Polar bears and penguins often hunt together on the same ice because both live in cold zones.\" Right or wrong?"},
          {"vi":"Sai vì gấu ở đới lạnh Bắc còn chim cánh cụt ở Nam","en":"Wrong because polar bears live in the North and penguins South"},
          [{"vi":"Đúng vì Trái Đất chỉ có duy nhất một đới lạnh ở Bắc Cực","en":"Right because Earth has only one cold zone at the North Pole","loi":{"vi":"Trái Đất có hai đới lạnh đối xứng nhau ở hai cực Bắc và Nam.","en":"Earth has two cold zones, one near the North Pole and one near the South Pole."}},
            {"vi":"Đúng vì chim cánh cụt có thể bay từ Nam Cực lên Bắc Cực","en":"Right because penguins can fly from the South to North Pole","loi":{"vi":"Cánh của chim cánh cụt dùng để bơi dưới nước, không bay xa qua các châu lục.","en":"Penguin wings are for swimming, not flying across hemispheres."}},
            {"vi":"Sai vì chim cánh cụt chỉ sống ở vùng đồng bằng đới nóng","en":"Wrong because penguins only live in hot-zone plains","loi":{"vi":"Chim cánh cụt vẫn sống ở đới lạnh, nhưng thuộc Nam bán cầu.","en":"Penguins do live in a cold zone, just in the Southern Hemisphere."}}],
          {"vi":"Trái Đất có hai đới lạnh ở hai bán cầu: gấu Bắc Cực sống ở Bắc bán cầu, còn chim cánh cụt không bay được sống ở Nam bán cầu nên không gặp nhau.","en":"Earth has two cold zones: polar bears live in the North while flightless penguins live in the South, so they never meet."}),
        q("s3-cz-zones-tt5", "s3-climate-zones", 0,
          {"vi":"Ba nhiệt kế đo nhiệt độ buổi trưa tại ba đới khí hậu khác nhau. Nhiệt độ ở đới nóng cao hơn ở đới lạnh bao nhiêu độ C?","en":"Three thermometers show noon temperatures in three climate zones. How many degrees Celsius warmer is the hot zone than the cold zone?"},
          {"vi":"32 °C","en":"32 °C"},
          [{"vi":"16 °C","en":"16 °C","loi":{"vi":"Đề hỏi hiệu giữa đới nóng và đới lạnh, hãy kiểm tra lại hai cột cần chọn.","en":"The question compares the hot and cold zones; recheck which two columns to use."}},
            {"vi":"36 °C","en":"36 °C","loi":{"vi":"Để tìm cao hơn bao nhiêu độ, cần thực hiện phép trừ thay vì cộng.","en":"To find how much warmer one is, subtract instead of adding."}},
            {"vi":"30 °C","en":"30 °C","loi":{"vi":"Đọc lại đúng vạch chia trên cả nhiệt kế đới nóng và đới lạnh rồi trừ lại.","en":"Read both the hot-zone and cold-zone thermometer marks again before subtracting."}}],
          {"vi":"Đới nóng là 34 °C và đới lạnh là 2 °C. Đới nóng cao hơn đới lạnh: 34 − 2 = 32 °C.","en":"The hot zone is 34 °C and the cold zone is 2 °C. Difference: 34 − 2 = 32 °C."},
          {"loai":"nhiet-ke","cot":[{"do":34,"nhan":{"vi":"Đới nóng","en":"Hot zone"}},{"do":18,"nhan":{"vi":"Đới ôn hoà","en":"Temperate"}},{"do":2,"nhan":{"vi":"Đới lạnh","en":"Cold zone"}}],"alt":{"vi":"Ba nhiệt kế: đới nóng 34 độ C, đới ôn hoà 18 độ C, đới lạnh 2 độ C.","en":"Three thermometers: Hot zone 34 degrees C, Temperate 18 degrees C, Cold zone 2 degrees C."}}),
        q("s3-cz-zones-tt6", "s3-climate-zones", 2,
          {"vi":"Sa Pa ở vùng núi cao của Việt Nam, vẫn nằm trong đới nóng. Vì sao mùa đông ở Sa Pa lạnh hơn hẳn vùng đồng bằng?","en":"Sa Pa is high in the mountains of Vietnam, still in the hot zone. Why is winter in Sa Pa much colder than on the plains?"},
          {"vi":"Vì địa hình núi càng lên cao thì không khí càng lạnh hơn","en":"Because air gets colder at higher mountain elevations"},
          [{"vi":"Vì Sa Pa nằm trong đới lạnh ở gần Bắc Cực","en":"Because Sa Pa is in the cold zone near the North Pole","loi":{"vi":"Thử tìm Việt Nam trên quả địa cầu xem gần xích đạo hay gần Bắc Cực hơn.","en":"Find Vietnam on a globe. Is it nearer the equator or the North Pole?"}},
            {"vi":"Vì vùng đồng bằng gần biển luôn nhận tia nắng nóng gấp đôi","en":"Because coastal plains receive twice as many sunbeams","loi":{"vi":"Hai nơi cùng trong một đới khí hậu; sự khác biệt chính đến từ độ cao địa hình.","en":"Both places share one climate zone; the main difference comes from elevation."}},
            {"vi":"Vì núi cao ở xa Mặt Trời hơn vùng đồng bằng","en":"Because high mountains are further from the Sun than plains","loi":{"vi":"Thử hình dung con leo lên đỉnh núi thì gần Mặt Trời hơn hay xa hơn.","en":"Imagine climbing to the top. Are you nearer to the Sun or further away?"}}],
          {"vi":"Dù cùng nằm trong đới nóng, dạng địa hình núi cao có không khí lạnh hơn nhiều so với đồng bằng thấp bên dưới.","en":"Even inside the hot zone, high mountain landforms have much colder air than low plains below."}),
        q("s3-cz-apply-tt5", "s3-climate-zones", 2,
          {"vi":"Gia đình Vy sắp đi một nơi ở đới lạnh, nhiệt độ ngoài trời 4 °C. Vy nên chọn áo nào, vì sao?","en":"Vy’s family is going to a place in the cold zone where it is 4 °C outside. Which clothes should Vy choose, and why?"},
          {"vi":"Áo len dày, vì len dẫn nhiệt kém","en":"A thick wool jumper, because wool conducts heat poorly"},
          [{"vi":"Áo len dày, vì len tự toả ra nhiệt","en":"A thick wool jumper, because wool makes its own heat","loi":{"vi":"Thử nghĩ xem áo len để trong tủ, không ai mặc, sờ vào có nóng không.","en":"If a wool jumper lies unworn in a cupboard, does it feel hot?"}},
            {"vi":"Áo cộc tay mỏng, vì vải mỏng giữ nhiệt lâu","en":"A thin T-shirt, because thin cloth holds heat longer","loi":{"vi":"Thử nhớ xem ngày rét mặc áo mỏng con thấy ấm hay lạnh.","en":"On a cold day, do you feel warm or cold in a thin shirt?"}},
            {"vi":"Áo mưa mỏng, vì nhựa không thấm nước","en":"A thin raincoat, because plastic is waterproof","loi":{"vi":"Điều này giúp tránh ướt. Thử nghĩ xem ở nơi 4 °C Vy cần nhất điều gì.","en":"That keeps you dry. What does Vy need most at 4 °C?"}}],
          {"vi":"Ở nơi 4 °C, nhiệt từ cơ thể truyền ra ngoài rất nhanh. Len dẫn nhiệt kém nên nhiệt thoát ra chậm, người giữ được ấm.","en":"At 4 °C heat leaves the body fast. Wool conducts heat poorly, so heat escapes slowly and the body stays warm."}),
        q("s3-cz-apply-tt6", "s3-climate-zones", 0,
          {"vi":"Biểu đồ cột ghi số loài cây xanh tìm thấy trong một khu vườn mẫu ở ba đới khí hậu. Vì sao đới nóng có nhiều loài cây hơn đới lạnh?","en":"The bar chart shows green plant species found in sample plots across three climate zones. Why does the hot zone have more species than the cold zone?"},
          {"vi":"Đới nóng có nhiều ánh nắng ấm áp và mưa thuận lợi cho cây","en":"Hot zones get warm sunlight and rain that help plants grow"},
          [{"vi":"Đới lạnh có đất màu mỡ nhưng cây không thích mọc trên tuyết","en":"Cold zones have rich soil but plants dislike snow","loi":{"vi":"Khó khăn chính ở đới lạnh là nhiệt độ đóng băng, ít nước lỏng và nắng yếu.","en":"The real barriers in cold zones are freezing temperatures, frozen water, and weak light."}},
            {"vi":"Cây ở đới nóng không cần nước vì ánh nắng đã đủ nuôi cây","en":"Hot-zone plants need no water since sunlight alone feeds them","loi":{"vi":"Cây xanh ở mọi đới đều cần đủ nước, không khí, ánh sáng và nhiệt độ phù hợp.","en":"Green plants everywhere need water, air, sunlight, and suitable warmth."}},
            {"vi":"Số loài cây ở đới lạnh nhiều gấp đôi ở đới ôn hoà","en":"Cold zones have twice as many species as temperate zones","loi":{"vi":"Nhìn lại chiều cao các cột trên biểu đồ để so sánh đúng đới lạnh và ôn hoà.","en":"Recheck the bar heights to compare cold and temperate zones accurately."}}],
          {"vi":"Trên biểu đồ, đới nóng có 16 loài, nhiều hơn hẳn đới lạnh (4 loài) vì đới nóng giàu ánh nắng ấm và nước mưa đáp ứng tốt nhu cầu của cây.","en":"The chart shows 16 species in the hot zone versus 4 in the cold zone, because warm sunlight and rain meet plant needs well."},
          {"loai":"cot","donVi":{"vi":"loài cây","en":"species"},"vach":2,"cot":[{"so":16,"nhan":{"vi":"Đới nóng","en":"Hot zone"}},{"so":10,"nhan":{"vi":"Ôn hoà","en":"Temperate"}},{"so":4,"nhan":{"vi":"Đới lạnh","en":"Cold zone"}}],"alt":{"vi":"Biểu đồ cột đơn vị loài cây, mỗi vạch 2: đới nóng 16 loài, ôn hoà 10 loài, đới lạnh 4 loài.","en":"Bar chart in species, 2 per tick: Hot zone 16, Temperate 10, Cold zone 4."}}),
        q("s3-lf-land-tt5", "s3-landforms", 3,
          {"vi":"Bác Tư tìm nơi cao, mát, mặt đất rộng và khá phẳng để trồng cỏ nuôi bò. Theo bảng, bác nên chọn dạng địa hình nào?","en":"A farmer wants high, cool land that is wide and fairly flat to grow grass for cows. From the table, which landform should the farmer choose?"},
          {"vi":"Cao nguyên","en":"Plateau"},
          [{"vi":"Núi cao","en":"High mountain","loi":{"vi":"Núi cao có đỉnh nhọn, sườn dốc đứng nên không có mặt trên rộng phẳng.","en":"High mountains have sharp peaks and steep slopes, not a wide flat top."}},
            {"vi":"Đồng bằng","en":"Plain","loi":{"vi":"Đồng bằng có độ cao thấp, còn đề hỏi nơi cao nhưng mặt trên rộng phẳng.","en":"Plains are low; the question asks for a high landform with a flat top."}},
            {"vi":"Cả núi cao và đồng bằng","en":"Both high mountain and plain","loi":{"vi":"Kiểm tra đồng thời cả hai cột độ cao và mặt trên trong bảng.","en":"Check both the height and top surface columns together in the table."}}],
          {"vi":"Cao nguyên là vùng đất cao, sườn dốc nhưng đỉnh rộng và tương đối bằng phẳng, thích hợp trồng cỏ chăn nuôi đàn bò.","en":"A plateau is high with steep sides yet a wide, fairly flat top, ideal for grassy pastures where cows walk and graze."},
          {"loai":"bang","cot":[{"vi":"Nơi","en":"Place"},{"vi":"Độ cao","en":"Height"},{"vi":"Mặt đất","en":"Ground"}],"hang":[[{"vi":"Cao nguyên","en":"Plateau"},{"vi":"Cao","en":"High"},{"vi":"Khá phẳng","en":"Flat"}],[{"vi":"Núi cao","en":"Mountain"},{"vi":"Rất cao","en":"Very high"},{"vi":"Dốc","en":"Steep"}],[{"vi":"Đồng bằng","en":"Plain"},{"vi":"Thấp","en":"Low"},{"vi":"Phẳng","en":"Flat"}]],"alt":{"vi":"Bảng địa hình: cao nguyên cao, khá phẳng; núi cao rất cao, dốc; đồng bằng thấp, phẳng.","en":"Landforms: plateau high and fairly flat; mountain very high and steep; plain low and flat."}}),
        q("s3-lf-land-tt6", "s3-landforms", 1,
          {"vi":"Hải nói: \"Dù Trái Đất có 6 châu lục và chỉ 4 đại dương, diện tích đại dương vẫn lớn hơn đất liền và ảnh hưởng tới khí hậu ven biển.\" Câu nói này đúng hay sai?","en":"Hai says: \"Though Earth has 6 continents and only 4 oceans, oceans cover more area than land and affect coastal climate.\" Right or wrong?"},
          {"vi":"Đúng vì 4 đại dương trải rất rộng, lớn hơn diện tích đất liền","en":"Right because the 4 oceans are vast and larger than all land"},
          [{"vi":"Sai vì 6 lớn hơn 4 nên đất liền rộng hơn đại dương","en":"Wrong because 6 is more than 4 so land must be larger","loi":{"vi":"Số lượng nhiều hơn không có nghĩa tổng diện tích lớn hơn; mỗi đại dương cực kì rộng.","en":"Having more pieces does not mean more total area; each ocean is huge."}},
            {"vi":"Sai vì Trái Đất có 4 châu lục và 6 đại dương","en":"Wrong because Earth has 4 continents and 6 oceans","loi":{"vi":"Kiểm tra lại số lượng châu lục và đại dương trên quả địa cầu.","en":"Recheck the number of continents and oceans on the globe."}},
            {"vi":"Đúng nhưng nước đại dương là nước ngọt giống nước sông","en":"Right, yet ocean water is fresh water like river water","loi":{"vi":"Nước biển và đại dương có vị mặn, khác với nước ngọt ở sông và hầu hết hồ.","en":"Sea and ocean water is salty, unlike fresh water in rivers."}}],
          {"vi":"Trái Đất có 6 châu lục và 4 đại dương, nhưng tổng diện tích đại dương chiếm phần lớn bề mặt Trái Đất và góp phần điều hoà khí hậu.","en":"Earth has 6 continents and 4 oceans, yet oceans cover most of Earth's surface and help moderate coastal climates."}),
        q("s3-lf-water-tt5", "s3-landforms", 1,
          {"vi":"Dựa vào bảng phương tiện và dạng nước, vì sao bè gỗ nổi trên hồ còn tàu thép rỗng vẫn nổi khi chở hàng ngoài biển?","en":"From the vessel and water table, why does a wooden raft float on a lake while a hollow steel ship floats at sea?"},
          {"vi":"Gỗ nhẹ nổi trên nước, còn tàu thép rỗng chứa nhiều không khí","en":"Wood floats naturally, while a hollow steel hull holds much air"},
          [{"vi":"Tất cả đồ vật làm bằng sắt thép đều tự nổi trên mặt biển","en":"All objects made of iron or steel float naturally on seas","loi":{"vi":"Một đinh thép đặc sẽ chìm trong nước; tàu nổi nhờ thân rỗng chứa không khí.","en":"A solid steel nail sinks in water; ships float because their hulls are hollow."}},
            {"vi":"Chỉ có nước hồ mới nâng được vật nổi, còn biển làm vật chìm","en":"Only lake water lifts floating objects while sea sinks them","loi":{"vi":"Tàu thuyền vẫn nổi tốt trên biển nước mặn nhờ cấu tạo thân tàu phù hợp.","en":"Ships float well on salty seas thanks to their hollow hull design."}},
            {"vi":"Bè gỗ nổi vì gỗ thấm đầy nước rồi trở nên nhẹ hơn nước","en":"Wooden rafts float because soaked wood becomes lighter","loi":{"vi":"Gỗ tự có tính nổi trên nước, không phải nhờ thấm đầy nước vào bên trong.","en":"Wood naturally floats on water rather than needing to soak up water."}}],
          {"vi":"Gỗ là vật liệu nổi trên nước nên bè gỗ nổi trên hồ; thép đặc chìm nhưng tàu thép làm rỗng lòng chứa nhiều không khí nên vẫn nổi trên biển.","en":"Wood floats naturally on lakes; solid steel sinks, but a hollow steel ship holds air inside so it floats on the sea."},
          {"loai":"bang","cot":[{"vi":"Vật nổi","en":"Vessel"},{"vi":"Vật liệu","en":"Material"},{"vi":"Nơi đi","en":"Where"}],"hang":[[{"vi":"Bè","en":"Raft"},{"vi":"Gỗ","en":"Wood"},{"vi":"Hồ","en":"Lake"}],[{"vi":"Tàu hàng","en":"Ship"},{"vi":"Thép rỗng","en":"Steel"},{"vi":"Biển","en":"Sea"}]],"alt":{"vi":"Bảng: bè bằng gỗ đi trên hồ; tàu hàng bằng thép, thân rỗng, đi trên biển.","en":"A wooden raft on a lake; a cargo ship with a hollow steel hull at sea."}}),
        q("s3-lf-water-tt6", "s3-landforms", 3,
          {"vi":"Tùng nói: \"Mặt sông gần bờ trông rất êm và mắt em thấy nông nên học sinh lớp 3 có thể tự lội xuống chơi một mình.\" Nhận xét này đúng hay sai?","en":"Tung says: \"The river near the bank looks calm and shallow to my eyes, so a Grade 3 child can wade in alone.\" Right or wrong?"},
          {"vi":"Sai vì sông có thể sâu, chảy xiết, không tự xuống một mình","en":"Wrong: rivers can be deep or fast; never go alone"},
          [{"vi":"Đúng vì mắt đã thấy nước êm là chắc chắn an toàn","en":"Right because eyes signal the brain that calm water is safe","loi":{"vi":"Mặt nước trông êm vẫn có thể có hố sâu và dòng chảy ngầm rất nguy hiểm.","en":"Calm-looking water can still hide deep drops and strong currents."}},
            {"vi":"Đúng nếu em mang thêm đôi ủng cao su không thấm nước","en":"Right if the child wears waterproof rubber boots","loi":{"vi":"Ủng cao su không giúp nổi hay chống đuối nước; trẻ em không tự xuống sông một mình.","en":"Rubber boots do not prevent drowning; children must never enter rivers alone."}},
            {"vi":"Sai vì chỉ nước hồ mới sâu, còn nước sông lúc nào cũng cạn","en":"Wrong because only lakes are deep while rivers are shallow","loi":{"vi":"Cả sông, hồ và biển đều tiềm ẩn nguy cơ đuối nước nếu không có người lớn giám sát.","en":"Rivers, lakes, and seas all carry drowning risks without adult supervision."}}],
          {"vi":"Tuyệt đối không tự ý xuống sông, hồ, ao hay biển khi không có người lớn đi cùng vì nước có thể sâu, trơn trượt và chảy xiết bất ngờ.","en":"Never enter rivers, lakes, ponds, or seas without an adult, because water can be unexpectedly deep, slippery, or fast."})
      ]
    },
    {
      id: "tnxh3-kh-vat-lieu-nhiet", title: {"vi":"TNXH 3 · Ghép hai bài: vật liệu và nhiệt","en":"Science 3 · Two lessons in one: materials and heat"}, goal: GOAL,
      levels: [
        lv("s3-mt-props", "Tính chất cứng, mềm, trong suốt, nổi chìm của vật liệu", "Hard, soft, clear and floating properties of materials"),
        lv("s3-mt-test", "Dẫn nhiệt và thử nghiệm chọn vật liệu", "Heat conduction and testing materials"),
        lv("s3-mt-apply", "Chọn vật liệu phù hợp làm cốc, cửa sổ, hộp", "Choosing materials for cups, windows and boxes"),
        lv("s3-ht-flow", "Chiều truyền nhiệt từ vật nóng sang vật lạnh và nhiệt kế", "Heat flow from hot to cold and thermometers"),
        lv("s3-ht-safe", "Vật dẫn nhiệt, cách nhiệt và đọc nhiệt kế an toàn", "Conductors, insulators and reading thermometers safely"),
        lv("s3-ht-apply", "Chọn muôi, cách giữ ấm và làm nguội an toàn", "Choosing ladles and cooling or keeping drinks warm")
      ],
      questions: [
        q("s3-mt-props-tt5", "s3-materials", 0,
          {"vi":"Dựa vào bảng thử ba chiếc thìa cắm trong bát canh nóng, vì sao cán thìa gỗ và nhựa giúp tay không bị bỏng?","en":"From the table of three spoons in hot soup, why do wooden and plastic handles keep your hand from getting burned?"},
          {"vi":"Gỗ và nhựa dẫn nhiệt kém nên nhiệt truyền tới tay rất chậm","en":"Wood and plastic conduct heat poorly, slowing heat to the hand"},
          [{"vi":"Gỗ và nhựa tự tạo ra hơi lạnh làm nguội ngay bát canh","en":"Wood and plastic generate cold air that cools the soup","loi":{"vi":"Gỗ và nhựa không tự sinh ra lạnh mà chỉ cản trở nhiệt truyền nhanh lên cán thìa.","en":"Wood and plastic do not create cold; they simply slow heat transfer."}},
            {"vi":"Inox nóng lên vì canh chảy thấm xuyên qua thân thìa inox","en":"Steel heats up because soup soaks straight through steel","loi":{"vi":"Kim loại không thấm nước; cán nóng vì kim loại dẫn nhiệt rất nhanh.","en":"Metal is waterproof; the handle heats up because metal conducts heat fast."}},
            {"vi":"Nhựa và gỗ nổi trong nước nên không chạm tới canh nóng","en":"Plastic and wood float so they never touch the hot soup","loi":{"vi":"Cả ba thìa đều cắm vào bát canh nóng; khác biệt là khả năng dẫn nhiệt.","en":"All three spoons sit in the hot soup; the difference is heat conduction."}}],
          {"vi":"Kim loại inox dẫn nhiệt tốt nên nóng nhanh, còn gỗ và nhựa dẫn nhiệt kém giúp ngăn nhiệt truyền lên cán, bảo vệ tay khỏi bỏng.","en":"Steel conducts heat well and gets hot fast, whereas wood and plastic conduct poorly and protect hands from burns."},
          {"loai":"bang","cot":[{"vi":"Chiếc thìa","en":"Spoon"},{"vi":"Vật liệu","en":"Material"},{"vi":"Cán thìa","en":"Handle"}],"hang":[[{"vi":"Thìa 1","en":"Spoon 1"},{"vi":"Inox","en":"Steel"},{"vi":"Rất nóng","en":"Very hot"}],[{"vi":"Thìa 2","en":"Spoon 2"},{"vi":"Gỗ","en":"Wood"},{"vi":"Vẫn mát","en":"Still cool"}],[{"vi":"Thìa 3","en":"Spoon 3"},{"vi":"Nhựa","en":"Plastic"},{"vi":"Vẫn mát","en":"Still cool"}]],"alt":{"vi":"Bảng ba thìa sau 3 phút trong canh nóng: thìa 1 inox rất nóng; thìa 2 gỗ và thìa 3 nhựa vẫn mát.","en":"Table of three spoons after 3 minutes in hot soup: Spoon 1 steel very hot; Spoon 2 wood and Spoon 3 plastic still cool."}}),
        q("s3-mt-props-tt6", "s3-materials", 2,
          {"vi":"Linh nói: \"Vỏ nhựa cứng của mũ bảo hiểm che chắn cho não bộ giống như mai cứng của con rùa bảo vệ phần thân mềm.\" Câu nói này đúng hay sai?","en":"Linh says: \"A helmet's hard plastic shell shields the brain just like a turtle's hard shell protects its soft body.\" Right or wrong?"},
          {"vi":"Đúng vì cả hai đều có lớp vỏ cứng chịu va đập bên ngoài","en":"Right because both use a hard outer shell to resist impacts"},
          [{"vi":"Sai vì mũ bảo hiểm làm bằng nhựa dẻo mềm chứ không cứng","en":"Wrong because helmets use soft flexible plastic, not hard shells","loi":{"vi":"Mũ bảo hiểm cần lớp vỏ ngoài bằng nhựa cứng để chịu lực va đập bảo vệ đầu.","en":"Helmets need a hard plastic outer shell to withstand impacts and protect the head."}},
            {"vi":"Sai vì mai rùa chỉ giúp rùa bơi nhanh chứ không bảo vệ thân","en":"Wrong because a turtle's shell only helps swimming, not safety","loi":{"vi":"Mai cứng là lớp bao phủ giúp rùa bảo vệ cơ thể mềm trước kẻ thù và va đập.","en":"The hard shell covers and protects the turtle's soft body from harm."}},
            {"vi":"Đúng nên chỉ cần đội mũ nhựa mỏng không cần cài quai","en":"Right, so a thin plastic cap without buckling is enough","loi":{"vi":"Khi đi xe phải đội mũ bảo hiểm đạt chuẩn, vừa đầu và cài quai chắc chắn.","en":"Always wear a proper snug helmet with the strap buckled when riding."}}],
          {"vi":"Mai rùa cứng bảo vệ thân mềm; tương tự, vỏ nhựa cứng của mũ bảo hiểm (kết hợp lớp xốp êm bên trong) giúp bảo vệ não bộ khi va chạm.","en":"A turtle's hard shell shields its soft body; similarly, a helmet's hard plastic shell and foam liner protect the brain."}),
        q("s3-mt-test-tt5", "s3-materials", 2,
          {"vi":"Quân thử xem thìa kim loại hay thìa gỗ dẫn nhiệt nhanh hơn: nhúng thìa kim loại vào bát nước nóng 50 °C và thìa gỗ vào bát nước mát 26 °C. Cần sửa gì để công bằng?","en":"Quan tests if a metal or wooden spoon conducts heat faster: metal in 50 °C hot water and wood in 26 °C cool water. How to make it fair?"},
          {"vi":"Nhúng cả hai thìa vào cùng một bát nước nóng 50 °C","en":"Place both spoons in the same 50 °C bowl of hot water"},
          [{"vi":"Đổi thìa gỗ thành thìa kim loại để hai chiếc giống hệt nhau","en":"Replace the wooden spoon with metal so both match","loi":{"vi":"Nếu cả hai đều bằng kim loại thì không còn so sánh được kim loại với gỗ nữa.","en":"If both are metal, you can no longer compare metal against wood."}},
            {"vi":"Dùng thìa kim loại dài gấp đôi thìa gỗ cho dễ cầm","en":"Use a metal spoon twice as long as the wooden one","loi":{"vi":"Hai thìa nên có kích thước tương đương và đặt trong cùng nguồn nhiệt mới công bằng.","en":"Both spoons should be similar size in the same heat source for a fair test."}},
            {"vi":"Nhúng thìa kim loại 5 phút còn thìa gỗ chỉ nhúng 1 phút","en":"Soak the metal spoon 5 minutes and the wooden spoon 1 minute","loi":{"vi":"Thời gian nhúng khác nhau sẽ làm kết quả so sánh thiếu chính xác.","en":"Different soaking times make the comparison unfair and inaccurate."}}],
          {"vi":"Muốn so sánh khả năng dẫn nhiệt giữa kim loại và gỗ công bằng, cần đặt cả hai thìa vào cùng một bát nước nóng trong cùng thời gian.","en":"To compare heat conduction fairly between metal and wood, put both spoons in the same hot water for the same time."}),
        q("s3-mt-test-tt6", "s3-materials", 0,
          {"vi":"Biểu đồ cột ghi số giọt nước thấm qua ba vật liệu khi thử nghiệm. Để lót dưới chậu cây trên bàn gỗ không bị ướt mặt bàn, nên chọn vật liệu nào?","en":"The bar chart shows water drops absorbed by three materials. Which material should line under a plant pot so a wooden desk stays dry?"},
          {"vi":"Màng nhựa vì không thấm giọt nước nào xuống bàn","en":"Plastic film because zero drops soak through to the desk"},
          [{"vi":"Vải bông vì thấm được nhiều nước nhất là 12 giọt","en":"Cotton because it absorbs the most water at 12 drops","loi":{"vi":"Vải bông thấm ướt rồi sẽ truyền ẩm xuống làm hỏng mặt bàn gỗ bên dưới.","en":"Soaked cotton passes moisture through to the wooden desk beneath."}},
            {"vi":"Giấy ăn vì nhẹ và dễ hút nước tưới thừa của cây","en":"Tissue because it is light and absorbs extra plant water","loi":{"vi":"Giấy thấm nước rất nhanh bị rách nát và để nước tràn ra mặt bàn.","en":"Wet tissue tears quickly and lets water leak onto the desk."}},
            {"vi":"Không cần lót gì vì đất trong chậu giữ hết toàn bộ nước","en":"No liner needed because pot soil holds every drop of water","loi":{"vi":"Chậu cây có lỗ thoát nước đáy để rễ không bị úng nên cần đĩa hoặc lớp lót chống thấm.","en":"Pots drain excess water from the bottom to prevent root rot, so use a waterproof liner."}}],
          {"vi":"Đáy chậu cây có lỗ thoát nước giúp rễ không bị úng. Màng nhựa thấm 0 giọt (không thấm nước) nên lót dưới chậu sẽ giữ mặt bàn gỗ khô ráo.","en":"Pots drain extra water so roots do not rot. Plastic absorbs 0 drops (waterproof), keeping the wooden desk dry."},
          {"loai":"cot","donVi":{"vi":"giọt","en":"drops"},"vach":2,"cot":[{"so":12,"nhan":{"vi":"Vải bông","en":"Cotton"}},{"so":10,"nhan":{"vi":"Giấy ăn","en":"Tissue"}},{"so":0,"nhan":{"vi":"Màng nhựa","en":"Plastic"}}],"alt":{"vi":"Biểu đồ cột đơn vị giọt, mỗi vạch 2: vải bông thấm 12 giọt, giấy ăn 10 giọt, màng nhựa 0 giọt.","en":"Bar chart in drops, 2 per tick: Cotton 12 drops, Tissue 10 drops, Plastic 0 drops."}}),
        q("s3-mt-apply-tt5", "s3-materials", 3,
          {"vi":"Dãy sau ghi các bước xử lí khi một chiếc cốc thuỷ tinh rơi vỡ trên sàn nhà. Bước nào nguy hiểm và cần sửa ngay?","en":"This sequence shows steps when a glass cup shatters on the floor. Which step is dangerous and must be changed?"},
          {"vi":"Bước 2 vì thuỷ tinh vỡ rất sắc, dễ cắt chảy máu tay","en":"Step 2 because broken glass is sharp and cuts bare hands"},
          [{"vi":"Bước 1 vì cần chạy thật nhanh qua chỗ mảnh vỡ ra cửa","en":"Step 1 because you should run quickly across the shards","loi":{"vi":"Chạy qua mảnh thuỷ tinh vỡ dễ giẫm phải gây thương tích nặng ở bàn chân.","en":"Running over broken glass risks severe cuts to your feet."}},
            {"vi":"Bước 3 vì trẻ lớp 3 tự dọn được không cần gọi người lớn","en":"Step 3 because Grade 3 kids should clean glass without adults","loi":{"vi":"Mảnh thuỷ tinh nhỏ rất khó thấy và sắc nhọn, luôn cần người lớn hỗ trợ dọn.","en":"Tiny glass splinters are sharp and hard to see; always ask an adult."}},
            {"vi":"Không bước nào sai vì nhặt mảnh to trước sẽ đỡ nguy hiểm","en":"No step is wrong because picking big pieces first is safe","loi":{"vi":"Kiểm tra lại xem dùng tay không cầm mảnh thuỷ tinh vỡ có an toàn không.","en":"Recheck whether touching broken glass shards with bare hands is safe."}}],
          {"vi":"Thuỷ tinh dễ vỡ thành mảnh sắc nhọn, dễ làm đứt tay chảy máu. Khi cốc vỡ, đứng yên tránh giẫm phải và gọi ngay người lớn dọn, không dùng tay không nhặt.","en":"Glass breaks into sharp shards that cut skin. Stand still and call an adult; never pick up broken glass bare-handed."},
          {"loai":"day","o":[{"vi":"B1: Đứng yên tránh mảnh vỡ","en":"S1: Stand still, avoid shards"},{"vi":"B2: Tay không nhặt mảnh thuỷ tinh","en":"S2: Pick up glass bare-handed"},{"vi":"B3: Gọi người lớn dọn sạch sàn","en":"S3: Call adult to clean floor"}],"alt":{"vi":"Dãy ba bước: Bước 1 đứng yên tránh mảnh vỡ; Bước 2 dùng tay không nhặt mảnh thuỷ tinh; Bước 3 báo người lớn dọn sạch.","en":"Three-step sequence: Step 1 stand still avoiding shards; Step 2 pick up glass bare-handed; Step 3 call an adult to clean up."}}),
        q("s3-mt-apply-tt6", "s3-materials", 1,
          {"vi":"Chạy nhảy vừa sức giúp tim khoẻ, nhưng dễ trượt chân. Vì sao giày thể thao thường có đế cao su?","en":"Running and jumping keep the heart healthy, but it is easy to slip. Why do sports shoes often have rubber soles?"},
          {"vi":"Cao su đàn hồi giảm xóc êm chân và bám sàn tránh trượt ngã","en":"Elastic rubber cushions impacts and grips floors to prevent slips"},
          [{"vi":"Cao su cứng nên giữ cho bàn chân không gập lại được","en":"Rubber is stiff, so it stops the foot from bending","loi":{"vi":"Thử bẻ nhẹ một miếng cao su hay cục tẩy xem nó cứng hay uốn được.","en":"Gently bend a piece of rubber or an eraser. Is it stiff or bendy?"}},
            {"vi":"Cao su trong suốt như thuỷ tinh nên dễ nhìn thấy mặt sân","en":"Rubber is clear like glass so you can see the court","loi":{"vi":"Cao su không trong suốt; tính chất nổi bật của đế giày cao su là đàn hồi và bền.","en":"Rubber is opaque; its key shoe properties are elasticity and grip."}},
            {"vi":"Cao su dẫn nhiệt mạnh giúp hút sạch mồ hôi bàn chân","en":"Rubber conducts heat fast to soak up all foot sweat","loi":{"vi":"Cao su không thấm nước và dẫn nhiệt kém, không dùng để thấm hút mồ hôi.","en":"Rubber is waterproof and insulates; it does not absorb sweat."}}],
          {"vi":"Vận động chạy nhảy tốt cho hệ tuần hoàn. Đế cao su đàn hồi, không thấm nước và bám tốt giúp giảm lực dội lên chân và hạn chế trượt ngã.","en":"Running and jumping strengthen circulation. Elastic, grippy rubber soles cushion each landing and help prevent slips."}),
        q("s3-ht-flow-tt5", "s3-heat", 1,
          {"vi":"Hai cốc sữa nóng 48 °C giống nhau để trong phòng 12 phút được ghi vào bảng. Sau 12 phút, cốc bọc khăn bông giữ nhiệt cao hơn cốc để trần bao nhiêu độ C?","en":"Two identical 48 °C cups of warm milk sit in a room for 12 minutes as shown. How many degrees Celsius warmer is the towel-wrapped cup than the bare cup?"},
          {"vi":"8 °C","en":"8 °C"},
          [{"vi":"6 °C","en":"6 °C","loi":{"vi":"Đề hỏi độ chênh lệch giữa hai cốc sau 12 phút, không phải độ giảm của cốc 1.","en":"Find the difference between the two cups after 12 minutes, not Cup 1's drop."}},
            {"vi":"14 °C","en":"14 °C","loi":{"vi":"14 °C là độ nguội đi của cốc 2 so với lúc đầu; hãy so sánh hai cốc sau 12 phút.","en":"14 °C is how much Cup 2 cooled from the start; compare both cups at 12 minutes."}},
            {"vi":"76 °C","en":"76 °C","loi":{"vi":"Muốn biết cao hơn bao nhiêu độ, cần trừ hai số đo thay vì cộng lại.","en":"To find how much warmer one is, subtract the two temperatures instead of adding."}}],
          {"vi":"Khăn bông dẫn nhiệt kém nên cốc 1 giữ được 42 °C, cao hơn cốc 2 để trần (34 °C) là: 42 − 34 = 8 °C.","en":"Cotton insulates well, keeping Cup 1 at 42 °C versus bare Cup 2 at 34 °C. Difference: 42 − 34 = 8 °C."},
          {"loai":"bang","cot":[{"vi":"Cốc sữa","en":"Milk cup"},{"vi":"Cách bọc","en":"Wrapping"},{"vi":"Sau 12p","en":"After 12m"}],"hang":[[{"vi":"Cốc 1","en":"Cup 1"},{"vi":"Bọc khăn bông","en":"Cotton towel"},{"vi":"42 °C","en":"42 °C"}],[{"vi":"Cốc 2","en":"Cup 2"},{"vi":"Để trần","en":"Unwrapped"},{"vi":"34 °C","en":"34 °C"}]],"alt":{"vi":"Bảng hai cốc sữa sau 12 phút: cốc 1 bọc khăn bông còn 42 độ C; cốc 2 để trần còn 34 độ C.","en":"Table of two milk cups after 12 minutes: Cup 1 wrapped in cotton towel is 42 degrees C; Cup 2 unwrapped is 34 degrees C."}}),
        q("s3-ht-flow-tt6", "s3-heat", 3,
          {"vi":"Chi muốn thử xem áo vải tối màu hay sáng màu nóng lên nhanh hơn dưới nắng trưa. Chi phơi áo tối ngoài sân nắng và để áo sáng trong phòng mát. Cần sửa gì?","en":"Chi tests whether dark or light cloth heats up faster under the noon sun. She puts the dark shirt in the sunny yard and the light shirt in a cool room. What should she fix?"},
          {"vi":"Đặt cả hai áo ngoài sân nắng trong cùng thời gian","en":"Place both shirts in the same sunny yard for equal time"},
          [{"vi":"Đổi cả hai chiếc áo sang cùng một màu sáng giống nhau","en":"Make both shirts the same light colour","loi":{"vi":"Nếu hai áo cùng màu thì không còn kiểm tra được sự khác biệt về màu sắc.","en":"If both shirts share one colour, you can no longer test colour."}},
            {"vi":"Tưới thêm nước lạnh lên áo sáng màu cho dễ nhận ra","en":"Pour cold water on the light shirt to spot the difference","loi":{"vi":"Làm ướt một áo thêm yếu tố mới khiến phép thử mất công bằng.","en":"Wetting one shirt adds a new variable and spoils the fair test."}},
            {"vi":"Đem áo tối màu vào phòng mát còn giữ nguyên áo sáng trong phòng","en":"Bring the dark shirt inside and keep both shirts in the room","loi":{"vi":"Đề muốn thử dưới nắng trưa nên cả hai áo đều cần được đặt ngoài nắng.","en":"The test is about noon sunlight, so both shirts must sit in the sun."}}],
          {"vi":"Để phép thử công bằng khi so sánh hai màu áo dưới nắng, cả hai áo phải cùng chất vải, đặt cùng chỗ nắng và cùng khoảng thời gian.","en":"For a fair test under hot-zone sun, both shirts must be the same fabric, placed in the exact same sunlight for equal time."}),
        q("s3-ht-safe-tt5", "s3-heat", 0,
          {"vi":"Dãy sau mô tả phản ứng và cách xử lí khi tay lỡ chạm vào quai nồi nóng. Bước nào trong dãy bị viết sai?","en":"This sequence shows the reaction and care when a hand accidentally touches a hot pot handle. Which step is wrong?"},
          {"vi":"Không bước nào sai vì phản xạ và sơ cứu đều đúng","en":"No step is wrong because the reflex and care are both right"},
          [{"vi":"Bước 2 vì phải chờ suy nghĩ thật lâu rồi tay mới rụt lại","en":"Step 2 because you must think slowly before pulling back","loi":{"vi":"Khi chạm vật nóng, dây thần kinh và tuỷ sống giúp tay phản xạ rụt ngay để giảm bỏng.","en":"On touching heat, nerves and spinal cord trigger an instant pull-back reflex."}},
            {"vi":"Bước 3 vì bị bỏng phải ngâm tay ngay vào nước đá 0 °C","en":"Step 3 because burns need soaking in 0 °C ice water","loi":{"vi":"Nước đá quá lạnh gây hại thêm cho da bị bỏng; xả nước mát sạch và báo người lớn mới đúng.","en":"Ice water harms burned skin further; cool clean running water and telling an adult is right."}},
            {"vi":"Bước 3 vì chỉ cần thổi nhẹ vào tay, không cần báo ai","en":"Step 3 because blowing on the hand is enough without telling","loi":{"vi":"Cần xả nước mát sạch để làm dịu nhiệt và báo người lớn kiểm tra vết bỏng.","en":"Rinse with cool water to remove heat and always let an adult check the burn."}}],
          {"vi":"Cả ba bước đều đúng: hệ thần kinh tạo phản xạ rụt tay nhanh khi chạm nóng, sau đó xả dưới nước mát sạch và báo người lớn để xử lí an toàn.","en":"All three steps are right: the nervous system triggers a fast pull-back reflex, then cool water rinsing and telling an adult keeps care safe."},
          {"loai":"day","o":[{"vi":"B1: Tay chạm quai nồi nóng","en":"S1: Hand touches hot handle"},{"vi":"B2: Thần kinh phản xạ rụt tay","en":"S2: Nerves pull hand back"},{"vi":"B3: Xả nước mát, báo người lớn","en":"S3: Rinse cool, tell adult"}],"alt":{"vi":"Dãy ba bước: Bước 1 tay chạm quai nồi nóng; Bước 2 hệ thần kinh phản xạ rụt tay; Bước 3 xả nước mát sạch và báo người lớn.","en":"Three-step sequence: Step 1 hand touches hot handle; Step 2 nervous system pulls hand back; Step 3 rinse with cool water and tell an adult."}}),
        q("s3-ht-safe-tt6", "s3-heat", 2,
          {"vi":"Mẹ đặt bát cháo nóng vào chậu nước mát cho mau nguội để bé ăn đỡ bỏng miệng. Nhận xét \"nhiệt truyền từ cháo nóng sang nước mát nên cháo nguội nhanh hơn\" đúng hay sai?","en":"Mum sets a bowl of hot porridge in a basin of cool water so it cools safely to eat. Is \"heat flows from hot porridge to cool water, cooling it faster\" right or wrong?"},
          {"vi":"Đúng vì nhiệt luôn truyền từ vật nóng sang vật lạnh hơn","en":"Right because heat always flows from warmer to cooler objects"},
          [{"vi":"Sai vì nước mát truyền cái lạnh thấm xuyên qua bát vào cháo","en":"Wrong because cool water sends coldness soaking through the bowl","loi":{"vi":"Nhớ lại quy tắc chiều truyền nhiệt giữa hai vật có nhiệt độ khác nhau.","en":"Recall the direction heat always flows between warmer and cooler objects."}},
            {"vi":"Sai vì đặt vào nước mát làm cháo giữ nguyên nhiệt độ ban đầu","en":"Wrong because cool water keeps the porridge at its starting heat","loi":{"vi":"Khi tiếp xúc vật mát hơn, vật nóng sẽ truyền nhiệt sang vật mát và giảm nhiệt độ.","en":"In contact with cooler water, hot porridge loses heat and cools down."}},
            {"vi":"Đúng nên trẻ nhỏ tự bưng nồi cháo sôi đặt vào chậu nước","en":"Right, so young kids can carry a boiling pot into water alone","loi":{"vi":"Đồ ăn sôi rất dễ gây bỏng, luôn cần người lớn bưng bê và làm nguội giúp.","en":"Boiling food causes serious burns; always let an adult handle hot pots."}}],
          {"vi":"Nhiệt luôn truyền từ vật nóng hơn (bát cháo) sang vật lạnh hơn (chậu nước mát), giúp cháo nguội nhanh để ăn an toàn cho miệng và dạ dày.","en":"Heat always flows from warmer porridge to cooler water, helping it reach a safe temperature for the mouth and stomach."}),
        q("s3-ht-apply-tt5", "s3-heat", 2,
          {"vi":"Vì sao bình giữ nhiệt giúp nước ấm mang đi học vào sáng mùa đông lâu bị nguội hơn cốc kim loại để trần?","en":"Why does a thermos keep warm drinking water hot longer on a winter morning than a bare metal cup?"},
          {"vi":"Lớp cách nhiệt và nắp kín làm chậm nhiệt thoát ra khí lạnh","en":"Insulating walls and a tight lid slow heat escape to cold air"},
          [{"vi":"Bình giữ nhiệt có bếp nhỏ bên trong tự đun nước nóng mãi","en":"A thermos has a tiny heater inside that keeps boiling water","loi":{"vi":"Bình giữ nhiệt không tự sinh nhiệt mà chỉ hạn chế nhiệt truyền ra ngoài.","en":"A thermos does not create heat; it simply slows heat loss."}},
            {"vi":"Cốc kim loại dẫn nhiệt kém hơn nên nước nguội rất chậm","en":"Metal cups insulate better so water cools very slowly","loi":{"vi":"Kiểm tra lại tính dẫn nhiệt của kim loại so với lớp cách nhiệt.","en":"Recheck how fast metal conducts heat compared to insulating layers."}},
            {"vi":"Nước trong bình giữ nhiệt không bao giờ nguội đi dù để nhiều tuần","en":"Water in a thermos never cools even after several weeks","loi":{"vi":"Lớp cách nhiệt chỉ làm chậm sự mất nhiệt chứ không chặn được mãi mãi.","en":"Insulation slows heat loss greatly but cannot stop it forever."}}],
          {"vi":"Kim loại dẫn nhiệt nhanh khiến nước trong cốc trần mau nguội; bình giữ nhiệt có lớp cách nhiệt và nắp kín giúp làm chậm nhiệt truyền ra không khí lạnh.","en":"Bare metal conducts heat away quickly; a thermos uses insulating walls and a tight lid to slow heat loss to cold air."}),
        q("s3-ht-apply-tt6", "s3-heat", 0,
          {"vi":"Đức nói: \"Sáng sớm thằn lằn bò lên tảng đá ấm phơi nắng để nhiệt từ thân thằn lằn mát truyền sang làm ấm tảng đá.\" Nhận xét của Đức đúng hay sai?","en":"Duc says: \"In the morning a lizard lies on a warm rock so heat flows from the cool lizard into the warm rock.\" Is Duc right or wrong?"},
          {"vi":"Sai vì nhiệt truyền từ tảng đá và nắng ấm sang thân thằn lằn","en":"Wrong because heat flows from the warm rock and sun to the lizard"},
          [{"vi":"Đúng vì vật mát luôn truyền nhiệt sang vật nóng hơn quanh nó","en":"Right because cooler objects always send heat to warmer ones","loi":{"vi":"Xem lại chiều truyền nhiệt tự nhiên: luôn từ vật nóng hơn hay từ vật lạnh hơn?","en":"Review natural heat flow: does it move from hotter to colder or the reverse?"}},
            {"vi":"Đúng vì thằn lằn có bộ lông mao dày tự giữ nhiệt rất cao","en":"Right because lizards have thick fur keeping high heat","loi":{"vi":"Thằn lằn có vảy khô, không có lông mao, và cần phơi nắng để sưởi ấm.","en":"Lizards have dry scales, not fur, and sunbathe to absorb warmth."}},
            {"vi":"Sai vì tảng đá ngoài nắng không bao giờ nóng lên được","en":"Wrong because rocks in sunlight can never warm up","loi":{"vi":"Ánh nắng mặt trời truyền nhiệt làm tảng đá ấm lên vào buổi sáng.","en":"Sunlight warms rocks up in the morning so they feel warm."}}],
          {"vi":"Nhiệt luôn truyền từ vật nóng hơn sang vật lạnh hơn. Thằn lằn có vảy khô phơi nắng trên đá ấm để nhận nhiệt từ ánh nắng và tảng đá.","en":"Heat always flows from warmer to cooler objects. Scaly lizards bask on warm rocks to absorb warmth from the rock and sun."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh3: KL.tnxh3KetHop1Drills };
})(typeof window === 'undefined' ? globalThis : window);

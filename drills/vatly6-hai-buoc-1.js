/* Bộ luyện Vật lí 6 hai bước, phần 1: 29 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài p6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khtn6-hai-buoc-2.test.js.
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu cần nghĩ hai bước: nghĩ ngược từ kết quả, hoặc chọn cách hợp mọi điều kiện.', en: 'Two questions per skill that take two steps: think backwards, or pick what meets every condition.' };

  KL.vatly6HaiBuoc1Drills = [
    {
      id: "vatly6-hb-do-luong", title: {"vi":"Vật lí 6 · Hai bước: an toàn và đo lường","en":"Physics 6 · Two steps: safety and measuring"}, goal: GOAL,
      levels: [
        lv("p6-is-science", "Khoa học tự nhiên và vật sống", "Natural science and living things"),
        lv("p6-is-safety", "An toàn trong phòng thực hành", "Safety in the lab"),
        lv("p6-ms-tool", "Chọn dụng cụ đo", "Choosing measuring tools"),
        lv("p6-ms-read", "Đọc đúng số đo", "Reading scales correctly"),
        lv("p6-ms-apply", "Đo trong đời sống", "Measuring in daily life"),
        lv("p6-tm-convert", "Đổi đơn vị thời gian", "Converting time units"),
        lv("p6-tm-measure", "Dùng đồng hồ bấm giây", "Using a stopwatch")
      ],
      questions: [
        q("p6-is-science-tt3", "p6-intro-safety", 1,
          {"vi":"Một chiếc xe đạp điện có thể tự chạy khi nạp đầy pin, nhưng không trao đổi chất, không lớn lên và không sinh sản. Theo khoa học tự nhiên, xe đạp điện thuộc loại vật nào?","en":"An electric bicycle can move when its battery is charged, but it does not exchange substances, grow or reproduce. In natural science, how is it classified?"},
          {"vi":"Vật không sống","en":"Non-living thing"},
          [{"vi":"Vật sống vì có thể tự di chuyển","en":"Living thing because it can move on its own","loi":{"vi":"Di chuyển không phải dấu hiệu duy nhất của vật sống; nhiều vật sống như cây cối còn đứng yên một chỗ.","en":"Movement alone does not define life; many living things like trees stay rooted in one spot."}},
            {"vi":"Vật sống vì biết nạp điện như ăn thức ăn","en":"Living thing because charging acts like eating","loi":{"vi":"Sạc pin không giúp xe lớn lên theo thời gian hay sinh ra chiếc xe con.","en":"Charging a battery does not make a bicycle grow larger or produce baby bicycles."}},
            {"vi":"Vừa là vật sống vừa là vật không sống","en":"Both a living and a non-living thing","loi":{"vi":"Một vật chỉ được xếp là vật sống khi có các dấu hiệu sống như trao đổi chất, lớn lên và sinh sản.","en":"Something is classified as living only when it shows living signs such as growth and reproduction."}}],
          {"vi":"Vật sống có các dấu hiệu trao đổi chất, lớn lên và sinh sản. Xe đạp điện không có những dấu hiệu đó nên là vật không sống.","en":"Living things exchange substances, grow and reproduce. Since an electric bicycle lacks these signs, it is a non-living thing."}),
        q("p6-is-science-tt4", "p6-intro-safety", 3,
          {"vi":"Câu lạc bộ cần một đề tài thuộc Thiên văn học, làm được ban ngày ở sân trường và không ai phải nhìn vào Mặt Trời. Nên chọn đề tài nào?","en":"A club needs an Astronomy project that can be done by day in the school yard, with nobody looking at the Sun. Which project should it choose?"},
          {"vi":"Ghi chiều dài bóng cột cờ mỗi giờ","en":"Recording the flagpole’s shadow every hour"},
          [{"vi":"Vẽ lại hình các chòm sao","en":"Drawing the shapes of constellations","loi":{"vi":"Đúng lĩnh vực rồi. Thử nghĩ lúc nào thì thấy được các chòm sao.","en":"The field is right. When can we see constellations?"}},
            {"vi":"Đo tốc độ xe đồ chơi trên sân","en":"Measuring the speed of a toy car","loi":{"vi":"Làm ban ngày được. Thử hỏi chuyển động của xe thuộc lĩnh vực nào.","en":"This works by day. Which field studies how a car moves?"}},
            {"vi":"Đếm số loài chim đậu trên cây","en":"Counting the kinds of birds in the trees","loi":{"vi":"Làm ban ngày được. Thử hỏi loài chim thuộc lĩnh vực nào.","en":"This works by day. Which field studies birds?"}}],
          {"vi":"Bóng cột cờ đổi theo giờ vì Trái Đất tự quay, đó là chuyện của Thiên văn học. Các bạn chỉ nhìn bóng trên sân nên an toàn. Chòm sao chỉ thấy ban đêm; hai đề tài kia thuộc Vật lí học và Sinh học.","en":"The shadow changes through the day because Earth spins, and that is Astronomy. The students look only at the shadow, so it is safe. Constellations need night; the other two belong to Physics and Biology."}),
        q("p6-is-safety-tt3", "p6-intro-safety", 0,
          {"vi":"Cô dặn cả lớp: “Lọ này phải để xa đèn cồn và nguồn nhiệt, lấy xong đậy nắp ngay.” Trên lọ có biển tam giác vàng viền đen. Trong biển nhiều khả năng vẽ hình gì?","en":"The teacher says: “Keep this bottle away from burners and heat, and close it right after use.” The bottle has a yellow triangle sign with a black border. What is most likely drawn in it?"},
          {"vi":"Ngọn lửa","en":"A flame"},
          [{"vi":"Tia sét","en":"A lightning bolt","loi":{"vi":"Thử nghĩ biển ấy hay dán ở đâu: ổ điện hay lọ hoá chất?","en":"Where is that sign usually found: on a socket or on a bottle?"}},
            {"vi":"Đầu lâu","en":"A skull","loi":{"vi":"Biển này báo chất độc. Thử nghĩ lời cô dặn tránh điều gì.","en":"That sign warns of poison. What is the teacher’s advice trying to prevent?"}},
            {"vi":"Giọt chất lỏng rơi xuống bàn tay","en":"Drops falling on a hand","loi":{"vi":"Biển này báo chất ăn mòn da. Thử nghĩ vì sao cô nhắc tới nguồn nhiệt.","en":"That sign warns of burns to the skin from chemicals. Why does the teacher mention heat?"}}],
          {"vi":"Để xa lửa và nguồn nhiệt là lời dặn cho chất dễ cháy, nên biển vẽ ngọn lửa. Chỉ dùng lọ này khi có thầy cô hướng dẫn.","en":"Keeping away from flames and heat is advice for substances that catch fire easily, so the sign shows a flame. Use this bottle only with a teacher’s guidance."}),
        q("p6-is-safety-tt4", "p6-intro-safety", 2,
          {"vi":"Nhóm chuẩn bị làm thí nghiệm có hoá chất. Huy nói: “Mình chỉ đứng cạnh ghi số liệu, không cầm lọ nào, nên khỏi đeo kính.” Nhận xét nào đúng?","en":"A group is about to do an experiment with chemicals. Huy says: “I only stand nearby and write down numbers. I hold no bottles, so I need no goggles.” Which comment is right?"},
          {"vi":"Huy sai, vì hoá chất có thể bắn sang người đứng cạnh","en":"Huy is wrong, because chemicals can splash people nearby"},
          [{"vi":"Huy đúng, vì chỉ người cầm lọ mới có thể bị bắn vào mắt","en":"Huy is right, because only the person holding a bottle can be splashed","loi":{"vi":"Thử hình dung một giọt bắn lên: nó có chọn người để bay tới không?","en":"Picture a drop splashing up. Does it choose whom to hit?"}},
            {"vi":"Huy sai, vì đeo kính giúp nhìn rõ số để ghi hơn","en":"Huy is wrong, because goggles make the numbers easier to read","loi":{"vi":"Thử nhớ kính trong phòng thực hành dùng để làm gì.","en":"What are goggles in the lab for?"}},
            {"vi":"Huy đúng, miễn là Huy đứng yên một chỗ","en":"Huy is right, as long as Huy stays in one place","loi":{"vi":"Thử nghĩ đứng yên có chặn được giọt bắn không.","en":"Does standing still stop a splash?"}}],
          {"vi":"Kính bảo hộ che mắt khỏi giọt bắn. Hoá chất có thể bắn sang cả người đứng cạnh, nên ai ở gần bàn thí nghiệm cũng cần đeo kính.","en":"Goggles protect the eyes from splashes. Chemicals can splash people standing nearby too, so everyone near the table needs goggles."}),
        q("p6-ms-tool-tt3", "p6-measuring", 2,
          {"vi":"Minh đo bút chì bằng một chiếc thước và ghi đúng quy tắc: 12,6 cm. Thước của Minh không thể có độ chia nhỏ nhất (ĐCNN) nào?","en":"Minh measures a pencil with a ruler and correctly records 12.6 cm. Which smallest division can the ruler not have?"},
          {"vi":"0,5 cm","en":"0.5 cm"},
          [{"vi":"0,1 cm","en":"0.1 cm","loi":{"vi":"Thử đếm từ 12 cm, mỗi vạch thêm 0,1 cm, xem có tới 12,6 cm không.","en":"Count on from 12 cm in steps of 0.1 cm. Do you reach 12.6 cm?"}},
            {"vi":"0,2 cm","en":"0.2 cm","loi":{"vi":"Thử đếm từ 12 cm, mỗi vạch thêm 0,2 cm, xem có tới 12,6 cm không.","en":"Count on from 12 cm in steps of 0.2 cm. Do you reach 12.6 cm?"}},
            {"vi":"0,3 cm","en":"0.3 cm","loi":{"vi":"Ít thước chia kiểu này, nhưng thử đếm từ 12 cm xem có tới 12,6 cm không.","en":"Few rulers are marked like this, but count on from 12 cm. Do you reach 12.6 cm?"}}],
          {"vi":"Số đo phải rơi đúng một vạch của thước. Thước ĐCNN 0,5 cm chỉ có các vạch 12; 12,5; 13, không có vạch 12,6 cm.","en":"A reading must fall on a mark. A ruler with 0.5 cm divisions has marks at 12, 12.5 and 13, but none at 12.6 cm."}),
        q("p6-ms-tool-tt4", "p6-measuring", 0,
          {"vi":"Cân nhà bếp có ĐCNN 1 g. Linh muốn biết khối lượng một tờ giấy, chỉ khoảng vài gam, sao cho sai lệch nhỏ nhất. Cách nào tốt nhất?","en":"A kitchen scale has 1 g divisions. Linh wants the mass of one sheet of paper, only a few grams, with the smallest error. Which way is best?"},
          {"vi":"Cân 100 tờ giống nhau rồi chia cho 100","en":"Weigh 100 identical sheets, then divide by 100"},
          [{"vi":"Cân một tờ rồi đoán thêm phần lẻ","en":"Weigh one sheet, then guess the fraction","loi":{"vi":"Thử hỏi hai bạn cùng đoán phần lẻ thì có ra một số không.","en":"Would two people guess the same fraction?"}},
            {"vi":"Cân một tờ 100 lần rồi chọn số hay gặp","en":"Weigh one sheet 100 times and take the usual number","loi":{"vi":"Lần nào cân cũng chỉ hiện số gam tròn. Thử nghĩ phần lẻ có hiện ra không.","en":"Each time the scale shows only whole grams. Would the fraction ever appear?"}},
            {"vi":"Gấp nhỏ tờ giấy lại rồi mới đặt lên cân","en":"Fold the sheet up small before weighing it","loi":{"vi":"Thử nghĩ gấp lại thì lượng giấy có thay đổi không.","en":"Does folding change the amount of paper?"}}],
          {"vi":"Cân có thể lệch tới khoảng 1 g. Cân 100 tờ một lần rồi chia cho 100 thì phần lệch ấy cũng chia cho 100, nên số tìm được sát hơn nhiều.","en":"The scale may be off by about 1 g. When 100 sheets are weighed together, that error is also divided by 100, so the answer is much closer."}),
        q("p6-ms-read-tt3", "p6-measuring", 3,
          {"vi":"Thước bị gãy đầu nên Lan đặt một viên gạch nhỏ theo thước như hình. Nếu xếp liền nhau 3 viên gạch giống hệt vậy thành một hàng thẳng thì hàng gạch dài bao nhiêu?","en":"Because the ruler end is broken, Lan places a small tile along it as shown. If 3 identical tiles are lined up end to end, how long is the row?"},
          {"vi":"15 cm","en":"15 cm"},
          [{"vi":"21 cm","en":"21 cm","loi":{"vi":"Kiểm tra lại xem đầu trái viên gạch đang đặt ở vạch 0 hay ở một vạch khác trước khi nhân 3.","en":"Check whether the left end of the tile sits at 0 or at another mark before multiplying by 3."}},
            {"vi":"27 cm","en":"27 cm","loi":{"vi":"Muốn tìm chiều dài một viên gạch, cần lấy hiệu hai vạch ở hai đầu chứ không cộng chúng lại.","en":"To find the length of one tile, take the difference between the two end marks rather than adding them."}},
            {"vi":"18 cm","en":"18 cm","loi":{"vi":"Đếm lại số khoảng 1 cm từ đầu trái đến đầu phải viên gạch trên thước rồi nhân với 3.","en":"Recount the number of 1 cm spaces from the left end to the right end of the tile, then multiply by 3."}}],
          {"vi":"Chiều dài một viên gạch là 7 − 2 = 5 cm. Xếp liền 3 viên gạch giống nhau thì hàng gạch dài 5 · 3 = 15 cm.","en":"One tile is 7 − 2 = 5 cm long. Lining up 3 identical tiles gives 5 · 3 = 15 cm."},
          {"loai":"thuoc","dai":10,"tu":2,"den":7,"nhan":{"vi":"Viên gạch","en":"Tile"},"alt":{"vi":"Viên gạch đặt dọc thước chia xăng-ti-mét, đầu trái tại vạch 2 cm và đầu phải tại vạch 7 cm.","en":"A tile placed along a centimetre ruler with its left end at 2 cm and its right end at 7 cm."}}),
        q("p6-ms-read-tt4", "p6-measuring", 1,
          {"vi":"Chiếc thước bị mờ vạch 0 nên Hải đo chiều dài thanh gỗ theo các bước bên dưới và ra kết quả sai. Hải đã làm sai ở bước nào?","en":"The zero mark on a ruler has worn off, so Hai measures a wooden bar using the steps below and gets the wrong length. Which step is wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử đặt một vật dài 5 cm từ vạch này rồi đoán đầu phải nằm ở đâu.","en":"Place a 5 cm object from this mark. Where would its right end be?"}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử nghĩ con số được ghi ra có đúng là chiều dài của thanh gỗ không.","en":"Is the number written down really the length of the bar?"}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Thử làm theo ba việc này với một vật dài 5 cm rồi so kết quả.","en":"Follow the three steps with a 5 cm object, then compare the result."}}],
          {"vi":"Đặt đầu trái ở vạch 2 cm là hợp lí, nhưng ở bước 2 phải lấy số chỉ đầu phải trừ đi 2 cm mới ra chiều dài thật của thanh gỗ.","en":"Starting at 2 cm is fine, but you must subtract 2 cm from the right-end reading to get the true length of the bar."},
          {"loai":"day","o":[{"vi":"Đặt đầu trái tại vạch 2 cm","en":"Place left end at 2 cm mark"},{"vi":"Lấy ngay số chỉ tại đầu phải","en":"Take the number at the right end"},{"vi":"Ghi kết quả kèm đơn vị cm","en":"Write the result with unit cm"}],"alt":{"vi":"Dãy ba bước đo thanh gỗ: đặt đầu trái tại vạch 2 cm, lấy ngay số chỉ tại đầu phải, ghi kết quả kèm đơn vị cm.","en":"Three steps for measuring a bar: place left end at 2 cm mark, take the number at the right end, write the result with unit cm."}}),
        q("p6-ms-apply-tt3", "p6-measuring", 1,
          {"vi":"Sáng sớm, nhiệt kế rượu treo trong phòng học chỉ như hình. Đến trưa, nhiệt độ phòng tăng thêm 6 °C, sau đó bật quạt thông gió làm giảm đi 2 °C. Nhiệt độ phòng lúc sau là bao nhiêu?","en":"Early in the morning, the alcohol thermometer in a classroom reads as shown. By noon, the room warms by 6 °C, then a ventilation fan cools it by 2 °C. What is the temperature afterwards?"},
          {"vi":"32 °C","en":"32 °C"},
          [{"vi":"34 °C","en":"34 °C","loi":{"vi":"Đọc kĩ mức đầu tiên trên nhiệt kế, sau khi cộng phần tăng thì đừng bỏ sót phần giảm đi khi bật quạt.","en":"Read the starting level carefully, and after adding the rise, remember to account for the cooling afterwards."}},
            {"vi":"36 °C","en":"36 °C","loi":{"vi":"Khi nhiệt độ giảm đi, ta cần bớt xuống chứ không cộng thêm cả hai mức thay đổi.","en":"When the room cools, the temperature drops rather than adding both changes together."}},
            {"vi":"24 °C","en":"24 °C","loi":{"vi":"Kiểm tra lại xem giữa mức tăng và mức giảm thì nhiệt độ lúc sau cao hơn hay thấp hơn lúc sáng sớm.","en":"Compare the warming and cooling amounts to see whether the final temperature is higher or lower than in the morning."}}],
          {"vi":"Nhiệt kế chỉ 28 °C. Đến trưa phòng đạt 28 + 6 = 34 °C; sau khi giảm 2 °C còn 34 − 2 = 32 °C.","en":"The thermometer reads 28 °C. At noon it reaches 28 + 6 = 34 °C, and after cooling by 2 °C it is 34 − 2 = 32 °C."},
          {"loai":"nhiet-ke","cot":[{"do":28,"nhan":{"vi":"Sáng sớm","en":"Morning"}}],"alt":{"vi":"Nhiệt kế chia từ 0 đến 50 độ C, cột chất lỏng chỉ mức 28 độ C.","en":"A thermometer from 0 to 50 °C with the liquid column at 28 °C."}}),
        q("p6-ms-apply-tt4", "p6-measuring", 3,
          {"vi":"Cân hai đĩa đang thăng bằng. Đĩa trái có gói bột và một quả cân 50 g. Đĩa phải có quả cân 500 g và quả cân 200 g. Gói bột nặng bao nhiêu?","en":"A two-pan balance is level. The left pan holds a bag of flour and a 50 g weight. The right pan holds a 500 g and a 200 g weight. What is the mass of the flour?"},
          {"vi":"650 g","en":"650 g"},
          [{"vi":"750 g","en":"750 g","loi":{"vi":"Thử đặt gói 750 g lên đĩa trái cùng quả 50 g rồi so với đĩa phải.","en":"Put a 750 g bag on the left with the 50 g weight, then compare with the right."}},
            {"vi":"700 g","en":"700 g","loi":{"vi":"Đây là tổng bên đĩa phải. Thử xem đĩa trái có những gì.","en":"This is the total on the right pan. What is on the left pan?"}},
            {"vi":"450 g","en":"450 g","loi":{"vi":"Thử cộng lại đủ mọi quả cân ở mỗi bên.","en":"Add up all the weights on each side again."}}],
          {"vi":"Hai bên bằng nhau: gói bột cộng 50 g bằng 500 + 200 = 700 g. Gói bột nặng 700 − 50 = 650 g.","en":"Both sides are equal: the flour plus 50 g equals 500 + 200 = 700 g. The flour is 700 − 50 = 650 g."}),
        q("p6-tm-convert-tt3", "p6-time", 0,
          {"vi":"Một bộ phim tài liệu về thiên nhiên chiếu trong 1 giờ 45 phút. Viết thời lượng bộ phim đó theo đơn vị giờ là bao nhiêu?","en":"A nature documentary lasts 1 hour 45 minutes. How is this duration written in hours?"},
          {"vi":"1,75 giờ","en":"1.75 hours"},
          [{"vi":"1,45 giờ","en":"1.45 hours","loi":{"vi":"Một giờ có 60 phút chứ không phải 100 phút, nên không viết thẳng số phút sau dấu phẩy.","en":"An hour has 60 minutes, not 100, so do not place the minutes directly after the decimal point."}},
            {"vi":"1,5 giờ","en":"1.5 hours","loi":{"vi":"Nửa giờ là 30 phút; thử so sánh 45 phút với một giờ gồm 60 phút.","en":"Half an hour is 30 minutes; compare 45 minutes with a full 60-minute hour."}},
            {"vi":"1,25 giờ","en":"1.25 hours","loi":{"vi":"Thử tính xem 45 phút chiếm mấy phần tư của một giờ 60 phút.","en":"Work out how many quarters of a 60-minute hour are in 45 minutes."}}],
          {"vi":"Đổi 45 phút sang giờ: 45 : 60 = 0,75 giờ. Cộng với 1 giờ được 1 + 0,75 = 1,75 giờ.","en":"Convert 45 minutes to hours: 45 ÷ 60 = 0.75 hours. Adding 1 hour gives 1.75 hours."}),
        q("p6-tm-convert-tt4", "p6-time", 2,
          {"vi":"Tiết thực hành buổi sáng bắt đầu lúc đồng hồ chỉ như hình. Tiết học dài 45 phút, sau đó nghỉ giải lao 10 phút rồi vào tiết tiếp theo. Tiết tiếp theo bắt đầu lúc mấy giờ?","en":"A morning practical lesson starts at the time shown. The lesson lasts 45 minutes, followed by a 10-minute break before the next lesson. When does the next lesson start?"},
          {"vi":"9 giờ 20 phút sáng","en":"9:20 in the morning"},
          [{"vi":"9 giờ 10 phút sáng","en":"9:10 in the morning","loi":{"vi":"Cần tính thêm cả thời gian nghỉ giải lao giữa hai tiết trước khi tìm giờ bắt đầu tiết kế.","en":"Include the break between the two lessons before finding the start of the next one."}},
            {"vi":"8 giờ 80 phút sáng","en":"8:80 in the morning","loi":{"vi":"Khi số phút vượt quá 60 phút, cần đổi 60 phút thành 1 giờ để viết đúng giờ đồng hồ.","en":"Once minutes pass 60, convert 60 minutes into 1 hour to write a valid clock time."}},
            {"vi":"9 giờ 30 phút sáng","en":"9:30 in the morning","loi":{"vi":"Đọc lại vị trí kim phút trên đồng hồ và cộng cẩn thận tổng số phút của tiết học cùng giờ nghỉ.","en":"Recheck the minute hand on the clock and carefully add the lesson and break times."}}],
          {"vi":"Đồng hồ chỉ 8 giờ 25 phút sáng. Tổng thời gian thêm là 45 + 10 = 55 phút. Từ 8 giờ 25 phút cộng 55 phút là 9 giờ 20 phút sáng.","en":"The clock shows 8:25 a.m. Total elapsed time is 45 + 10 = 55 minutes, so 8:25 plus 55 minutes gives 9:20 in the morning."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":25,"nhan":{"vi":"Vào tiết sáng","en":"Morning start"}}],"alt":{"vi":"Đồng hồ kim chỉ 8 giờ 25 phút buổi sáng.","en":"An analogue clock showing 8:25 in the morning."}}),
        q("p6-tm-measure-tt3", "p6-time", 2,
          {"vi":"Đồng hồ treo tường buổi sáng chỉ như hình nhưng đang chạy nhanh 8 phút so với giờ đúng. Nếu buổi sinh hoạt bắt đầu lúc 8 giờ 00 phút sáng thì còn bao nhiêu phút nữa mới đến giờ?","en":"A wall clock in the morning shows the time below, but it is 8 minutes fast. If an assembly starts at 8:00 a.m., how many minutes remain until it actually begins?"},
          {"vi":"18 phút","en":"18 minutes"},
          [{"vi":"10 phút","en":"10 minutes","loi":{"vi":"Đồng hồ này đang chạy nhanh hơn giờ thật, nên cần tìm giờ đúng trước khi tính thời gian còn lại.","en":"The clock is running ahead of real time, so find the true time before calculating the minutes left."}},
            {"vi":"2 phút","en":"2 minutes","loi":{"vi":"Khi đồng hồ chạy nhanh 8 phút, giờ thật đang sớm hơn hay muộn hơn số trên mặt đồng hồ?","en":"If a clock is 8 minutes fast, is the true time earlier or later than what the hands show?"}},
            {"vi":"28 phút","en":"28 minutes","loi":{"vi":"Đọc lại kim phút trên mặt đồng hồ xem đang là 7 giờ bao nhiêu phút rồi tính lại khoảng cách tới 8 giờ.","en":"Check the minute hand again to read the exact time on the face, then recalculate the gap to 8:00."}}],
          {"vi":"Đồng hồ chỉ 7 giờ 50 phút nhưng chạy nhanh 8 phút, nên giờ đúng là 7 giờ 42 phút. Từ 7 giờ 42 phút đến 8 giờ 00 phút còn 18 phút.","en":"The clock reads 7:50 but is 8 minutes fast, so the true time is 7:42. From 7:42 to 8:00 is 18 minutes."},
          {"loai":"dong-ho","mat":[{"gio":7,"phut":50,"nhan":{"vi":"Đồng hồ sáng","en":"Morning clock"}}],"alt":{"vi":"Đồng hồ kim chỉ 7 giờ 50 phút buổi sáng.","en":"An analogue clock showing 7:50 in the morning."}}),
        q("p6-tm-measure-tt4", "p6-time", 0,
          {"vi":"Biểu đồ ghi thời gian chạy 60 m của bốn bạn đo bằng đồng hồ bấm giây. Nam nói bạn D chạy nhanh nhất vì cột của D cao nhất. Nhận xét nào đúng?","en":"The bar chart shows 60 m sprint times of four students measured with a stopwatch. Nam says D ran fastest because D's bar is tallest. Which statement is correct?"},
          {"vi":"Nam sai vì bạn C mất ít thời gian nhất mới là người nhanh nhất","en":"Nam is wrong because C took the least time and is fastest"},
          [{"vi":"Nam đúng vì số giây đo được càng lớn thì bạn đó chạy càng nhanh","en":"Nam is right because a larger number of seconds means running faster","loi":{"vi":"Thử nghĩ xem trên cùng quãng đường 60 m, người về đích trước mất ít giây hơn hay nhiều giây hơn.","en":"Think about a 60 m race: does the runner who finishes first take fewer seconds or more seconds?"}},
            {"vi":"Nam sai vì chỉ cần so sánh chiều cao cột của bạn A và bạn B","en":"Nam is wrong because only the bars for A and B should be compared","loi":{"vi":"Để tìm người chạy nhanh nhất trong nhóm, cần đối chiếu thời gian của cả bốn bạn trên biểu đồ.","en":"To find the fastest runner in the group, compare the times of all four students on the chart."}},
            {"vi":"Chưa kết luận được vì biểu đồ không ghi chiều cao của bốn bạn","en":"No conclusion is possible because the chart omits the students' heights","loi":{"vi":"Người chạy nhanh hay chậm trên cùng quãng đường 60 m được quyết định bởi thời gian về đích.","en":"Who is faster over the same 60 m distance depends on the finishing time, not body height."}}],
          {"vi":"Trên cùng quãng đường 60 m, ai mất ít thời gian hơn thì chạy nhanh hơn. Bạn C chỉ mất 10 giây nên nhanh nhất, còn bạn D mất 16 giây là chậm nhất.","en":"Over the same 60 m, a shorter time means a faster run. C took only 10 s and is fastest, whereas D took 16 s and is slowest."},
          {"loai":"cot","donVi":{"vi":"giây","en":"s"},"vach":2,"cot":[{"so":12,"nhan":{"vi":"Bạn A","en":"A"}},{"so":14,"nhan":{"vi":"Bạn B","en":"B"}},{"so":10,"nhan":{"vi":"Bạn C","en":"C"}},{"so":16,"nhan":{"vi":"Bạn D","en":"D"}}],"alt":{"vi":"Biểu đồ cột thời gian chạy 60 m tính bằng giây: bạn A 12, bạn B 14, bạn C 10, bạn D 16.","en":"Bar chart of 60 m sprint times in seconds: A 12, B 14, C 10, D 16."}})
      ]
    },
    {
      id: "vatly6-hb-luc", title: {"vi":"Vật lí 6 · Hai bước: lò xo, trọng lượng và ma sát","en":"Physics 6 · Two steps: springs, weight and friction"}, goal: GOAL,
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
        q("p6-sp-force-tt3", "p6-spring", 3,
          {"vi":"Một chiếc xe đồ chơi đang chạy thẳng đều trên sàn phẳng bỗng rẽ ngoặt sang phải nhưng tốc độ không đổi. Điều này cho biết chắc chắn điều gì?","en":"A toy car moving straight at steady speed on a flat floor suddenly swerves right without changing speed. What does this definitely show?"},
          {"vi":"Đã có lực tác dụng lên xe làm đổi hướng chuyển động","en":"A force acted on the car to change its direction"},
          [{"vi":"Không có lực nào tác dụng vì tốc độ của xe không đổi","en":"No force acted because the car's speed stayed constant","loi":{"vi":"Nhớ lại các tác dụng của lực: lực có thể làm vật đổi tốc độ hoặc đổi hướng chuyển động.","en":"Recall the effects of a force: it can change a body's speed or its direction of motion."}},
            {"vi":"Lực tác dụng lên xe chắc chắn làm chiếc xe bị biến dạng","en":"The force acting on the car must have deformed it","loi":{"vi":"Lực có thể làm biến đổi chuyển động mà không nhất thiết làm móp méo hay biến dạng vật.","en":"A force can alter motion without necessarily squashing or deforming the object."}},
            {"vi":"Chiếc xe tự đổi hướng mà không cần bất kì tương tác nào","en":"The car turned by itself without any interaction","loi":{"vi":"Khi một vật đang đi thẳng muốn rẽ sang hướng khác, luôn cần có sự đẩy hoặc kéo từ vật khác.","en":"For a straight-moving object to turn, another object must push or pull on it."}}],
          {"vi":"Đổi hướng chuyển động là một dạng biến đổi chuyển động, nên chắc chắn đã có lực tác dụng lên xe dù tốc độ không đổi.","en":"Changing direction is a change in motion, so a force must have acted on the car even though its speed stayed constant."}),
        q("p6-sp-force-tt4", "p6-spring", 1,
          {"vi":"Xét bốn hiện tượng: (1) đẩy cánh cửa gỗ, (2) nam châm hút đinh sắt từ xa, (3) quả dừa rụng xuống đất, (4) tay kéo căng dây thun. Cặp hiện tượng nào chỉ gồm lực không tiếp xúc?","en":"Consider four events: (1) pushing a wooden door, (2) a magnet pulling an iron nail from a distance, (3) a coconut falling, (4) stretching a rubber band. Which pair involves only non-contact forces?"},
          {"vi":"Hiện tượng (2) và (3)","en":"Events (2) and (3)"},
          [{"vi":"Hiện tượng (1) và (4)","en":"Events (1) and (4)","loi":{"vi":"Kiểm tra xem ở hai hiện tượng này, tay người có chạm trực tiếp vào cánh cửa và dây thun không.","en":"Check whether the hand touches the door and rubber band directly in these two events."}},
            {"vi":"Hiện tượng (2) và (4)","en":"Events (2) and (4)","loi":{"vi":"Thử xem khi kéo căng dây thun, tay có cần chạm vào dây để tạo ra lực hay không.","en":"Check whether your fingers need to touch the rubber band in order to stretch it."}},
            {"vi":"Hiện tượng (1) và (3)","en":"Events (1) and (3)","loi":{"vi":"Một trong hai hiện tượng này cần chạm trực tiếp mới tạo được lực; thử kiểm tra lại từng cái.","en":"One of these two events requires direct touch to exert a force; recheck each one."}}],
          {"vi":"Lực không tiếp xúc xuất hiện khi hai vật không chạm nhau: nam châm hút đinh từ xa (2) và Trái Đất hút quả dừa rơi (3). Đẩy cửa (1) và kéo dây thun (4) đều là lực tiếp xúc.","en":"Non-contact forces act without touching: the magnet attracting the nail (2) and Earth pulling the falling coconut (3). Pushing a door (1) and stretching a band (4) are contact forces."}),
        q("p6-sp-scale-tt3", "p6-spring", 1,
          {"vi":"Biểu đồ ghi chiều dài một lò xo khi treo các quả cân, trong giới hạn đàn hồi. Treo một túi sỏi, lò xo dài 10,5 cm. Túi sỏi có khối lượng bao nhiêu?","en":"The graph shows the length of a spring with different masses, within its elastic limit. With a bag of pebbles, the spring is 10.5 cm long. What is the mass of the bag?"},
          {"vi":"300 g","en":"300 g"},
          [{"vi":"700 g","en":"700 g","loi":{"vi":"Cách này lấy cả chiều dài lò xo. Thử nghĩ lúc chưa treo gì lò xo đã dài bao nhiêu.","en":"This uses the whole length of the spring. How long is it with nothing on it?"}},
            {"vi":"200 g","en":"200 g","loi":{"vi":"Thử đọc trên biểu đồ xem ở 200 g lò xo dài bao nhiêu.","en":"Read from the graph how long the spring is at 200 g."}},
            {"vi":"400 g","en":"400 g","loi":{"vi":"Thử đọc trên biểu đồ xem ở 400 g lò xo dài bao nhiêu.","en":"Read from the graph how long the spring is at 400 g."}}],
          {"vi":"Lúc chưa treo, lò xo dài 6 cm. Cứ thêm 200 g, lò xo dài thêm 3 cm. Túi sỏi làm lò xo dãn 10,5 − 6 = 4,5 cm, ứng với 4,5 : 3 · 200 = 300 g.","en":"With no load, the spring is 6 cm long. Every 200 g adds 3 cm. The bag stretches it by 10.5 − 6 = 4.5 cm, which means 4.5 : 3 · 200 = 300 g."},
          {"loai":"gap","donVi":{"vi":"cm","en":"cm"},"vach":2,"diem":[{"so":6,"nhan":{"vi":"0 g","en":"0 g"}},{"so":9,"nhan":{"vi":"200 g","en":"200 g"}},{"so":12,"nhan":{"vi":"400 g","en":"400 g"}},{"so":15,"nhan":{"vi":"600 g","en":"600 g"}}],"alt":{"vi":"Biểu đồ chiều dài lò xo: 0 g dài 6 cm, 200 g dài 9 cm, 400 g dài 12 cm, 600 g dài 15 cm.","en":"Graph of spring length: 6 cm at 0 g, 9 cm at 200 g, 12 cm at 400 g, 15 cm at 600 g."}}),
        q("p6-sp-scale-tt4", "p6-spring", 3,
          {"vi":"Tổ của Nam treo dần các quả cân vào một lò xo và ghi chiều dài như bảng. Nhận xét nào hợp với cả bốn số đo?","en":"Nam’s team hangs heavier and heavier weights on a spring and records its length in the table. Which statement fits all four readings?"},
          {"vi":"Từ 0 tới 200 g lò xo dãn đều, sau đó thì không","en":"The spring stretches evenly up to 200 g, but not after"},
          [{"vi":"Cứ thêm 100 g, lò xo luôn dài thêm 3 cm","en":"Every extra 100 g always adds 3 cm","loi":{"vi":"Số 3 cm là mức trung bình. Thử tính phần dài thêm ở từng lần treo.","en":"3 cm is the average. Work out the extra length for each step."}},
            {"vi":"Treo 400 g thì lò xo chắc chắn dài 21 cm","en":"At 400 g the spring will certainly be 21 cm long","loi":{"vi":"Thử xem lần treo cuối lò xo dài thêm có giống các lần trước không.","en":"Did the last step add the same length as the steps before it?"}},
            {"vi":"Treo nặng gấp đôi thì lò xo dài gấp đôi","en":"With twice the load, the spring is twice as long","loi":{"vi":"Thử so chiều dài lò xo khi treo 100 g với khi treo 200 g.","en":"Compare the spring’s length at 100 g with its length at 200 g."}}],
          {"vi":"Hai lần đầu, mỗi 100 g làm lò xo dài thêm 2 cm. Lần cuối dài thêm tới 5 cm, nên có lẽ đã vượt giới hạn đàn hồi và lò xo không còn dãn đều.","en":"In the first two steps, each 100 g adds 2 cm. The last step adds 5 cm, so the elastic limit has probably been passed and the stretch is no longer even."},
          {"loai":"bang","cot":[{"vi":"Quả cân","en":"Load"},{"vi":"Lò xo dài","en":"Length"}],"hang":[[{"vi":"0 g","en":"0 g"},{"vi":"10 cm","en":"10 cm"}],[{"vi":"100 g","en":"100 g"},{"vi":"12 cm","en":"12 cm"}],[{"vi":"200 g","en":"200 g"},{"vi":"14 cm","en":"14 cm"}],[{"vi":"300 g","en":"300 g"},{"vi":"19 cm","en":"19 cm"}]],"alt":{"vi":"Bảng chiều dài lò xo: 0 g dài 10 cm, 100 g dài 12 cm, 200 g dài 14 cm, 300 g dài 19 cm.","en":"Table of spring length: 0 g 10 cm, 100 g 12 cm, 200 g 14 cm, 300 g 19 cm."}}),
        q("p6-sp-apply-tt3", "p6-spring", 0,
          {"vi":"Một lò xo treo thẳng đứng khi chưa móc vật có chiều dài như hình. Trong giới hạn đàn hồi, cứ móc thêm 50 g thì lò xo dãn thêm 1,5 cm. Khi móc 150 g, lò xo dài bao nhiêu?","en":"An unloaded hanging spring has the length shown on the ruler. Within its elastic limit, every 50 g stretches it by 1.5 cm. How long is it when 150 g is hung?"},
          {"vi":"12,5 cm","en":"12.5 cm"},
          [{"vi":"4,5 cm","en":"4.5 cm","loi":{"vi":"Con số này mới là phần lò xo dãn thêm, cần cộng với chiều dài ban đầu trên thước.","en":"That number is only the extra stretch; add it to the original length shown on the ruler."}},
            {"vi":"9,5 cm","en":"9.5 cm","loi":{"vi":"Đề bài móc 150 g, lớn gấp mấy lần 50 g? Hãy nhân phần dãn thêm với đúng số lần đó.","en":"How many times larger is 150 g than 50 g? Multiply the stretch by that exact factor."}},
            {"vi":"11 cm","en":"11 cm","loi":{"vi":"Kiểm tra lại phép nhân 1,5 cm với số lần tăng khối lượng trước khi cộng vào 8 cm.","en":"Recheck multiplying 1.5 cm by the number of 50 g steps before adding 8 cm."}}],
          {"vi":"Chiều dài ban đầu là 8 cm. Vì 150 g gấp 3 lần 50 g nên lò xo dãn thêm 3 · 1,5 = 4,5 cm. Chiều dài lúc sau là 8 + 4,5 = 12,5 cm.","en":"The unloaded length is 8 cm. Since 150 g is 3 times 50 g, the spring stretches by 3 · 1.5 = 4.5 cm, giving 8 + 4.5 = 12.5 cm."},
          {"loai":"thuoc","dai":10,"tu":0,"den":8,"nhan":{"vi":"Lò xo","en":"Spring"},"alt":{"vi":"Lò xo đặt dọc thước xăng-ti-mét từ vạch 0 cm đến vạch 8 cm.","en":"A spring placed along a centimetre ruler from 0 cm to 8 cm."}}),
        q("p6-sp-apply-tt4", "p6-spring", 2,
          {"vi":"Kim lực kế ban đầu đang lệch khỏi vạch 0 một chút, nhưng Tú vẫn đo trọng lượng hộp bút theo dãy việc bên dưới. Tú đã làm sai ở bước nào?","en":"A dynamometer pointer starts slightly off the zero mark, yet Tu measures a pencil case using the steps below. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử nghĩ nếu nghiêng lực kế hay nhìn chéo thì số đọc được sẽ ra sao.","en":"What would happen to the reading if you tilted the scale or looked from an angle?"}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử hỏi: lực được đo bằng đơn vị nào?","en":"Which unit is used for force?"}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Thử đọc lại câu đầu của đề rồi nghĩ: chưa treo gì mà kim đã lệch thì số đọc được sẽ ra sao?","en":"Read the first sentence again. If the pointer is off before anything is hung, what happens to the reading?"}}],
          {"vi":"Vì kim đang lệch khỏi vạch 0 nên trước khi treo hộp bút, Tú phải điều chỉnh kim về đúng vạch 0. Móc vật vào ngay làm kết quả đo bị lệch.","en":"Because the pointer starts off zero, Tu must adjust it back to 0 before hanging the pencil case, or the reading will be shifted."},
          {"loai":"day","o":[{"vi":"Móc hộp bút vào lực kế ngay","en":"Hook pencil case on right away"},{"vi":"Cầm thẳng đứng, mắt ngang kim","en":"Hold upright, eye level with pointer"},{"vi":"Đọc số chỉ kèm đơn vị niutơn","en":"Read value with unit newtons"}],"alt":{"vi":"Dãy ba bước đo bằng lực kế: móc hộp bút vào lực kế ngay, cầm thẳng đứng mắt ngang kim, đọc số chỉ kèm đơn vị niutơn.","en":"Three steps for using a dynamometer: hook pencil case on right away, hold upright eye level with pointer, read value in newtons."}}),
        q("p6-wg-concepts-tt3", "p6-weight-gravity", 2,
          {"vi":"Lan nặn một cục đất sét 400 g từ hình cầu thành hình con voi mà không bỏ bớt hay thêm đất. Ở cùng vị trí đó, khối lượng và trọng lượng của đất sét thay đổi ra sao?","en":"Lan reshapes a 400 g ball of clay into an elephant without adding or removing any clay. At the same place, how do its mass and weight change?"},
          {"vi":"Cả khối lượng và trọng lượng đều giữ nguyên","en":"Both its mass and its weight stay the same"},
          [{"vi":"Khối lượng giữ nguyên nhưng trọng lượng tăng lên","en":"Its mass stays the same but its weight increases","loi":{"vi":"Ở cùng một nơi trên Trái Đất, trọng lượng chỉ phụ thuộc vào khối lượng chứ không phụ thuộc hình dáng.","en":"At the same place on Earth, weight depends only on mass, not on shape."}},
            {"vi":"Trọng lượng giữ nguyên nhưng khối lượng giảm xuống","en":"Its weight stays the same but its mass decreases","loi":{"vi":"Lượng đất sét trong tay Lan có bị bớt đi chút nào khi nặn sang hình khác không?","en":"Was any clay removed when Lan reshaped it into another form?"}},
            {"vi":"Cả khối lượng và trọng lượng đều tăng vì vật lớn hơn","en":"Both mass and weight increase because the shape looks larger","loi":{"vi":"Hình dáng trải rộng ra không làm tăng thêm lượng chất tạo nên cục đất sét.","en":"Spreading the clay into a wider shape does not add more matter to it."}}],
          {"vi":"Vì không thêm hay bớt đất nên lượng chất (khối lượng) vẫn là 400 g. Tại cùng một nơi trên Trái Đất, khối lượng không đổi thì trọng lượng cũng không đổi.","en":"Since no clay is added or removed, the mass stays 400 g. At the same location on Earth, unchanged mass means unchanged weight."}),
        q("p6-wg-concepts-tt4", "p6-weight-gravity", 0,
          {"vi":"Biết lực hút hấp dẫn trên Hoả tinh yếu hơn trên Trái Đất. An nói: nếu đem tảng đá 5 kg lên Hoả tinh thì khối lượng vẫn là 5 kg, còn trọng lượng sẽ nhỏ hơn. An nói đúng hay sai?","en":"Gravity on Mars is weaker than on Earth. An says that taking a 5 kg rock to Mars keeps its mass at 5 kg while reducing its weight. Is An right or wrong?"},
          {"vi":"Đúng, vì lượng chất không đổi còn lực hút giảm đi","en":"Right, because the amount of matter stays fixed while gravity is weaker"},
          [{"vi":"Sai, vì lên Hoả tinh thì cả khối lượng lẫn trọng lượng đều giảm","en":"Wrong, because on Mars both mass and weight decrease","loi":{"vi":"Phân biệt khối lượng (lượng chất trong tảng đá) với trọng lượng (độ lớn lực hút tác dụng lên đá).","en":"Distinguish mass (the amount of matter in the rock) from weight (the strength of the gravitational pull)."}},
            {"vi":"Sai, vì trọng lượng của vật luôn giữ nguyên ở mọi hành tinh","en":"Wrong, because an object's weight stays the same on every planet","loi":{"vi":"Trọng lượng là độ lớn lực hút của hành tinh lên vật; lực hút yếu đi thì trọng lượng ra sao?","en":"Weight is the size of the planet's gravitational pull; what happens to weight when gravity is weaker?"}},
            {"vi":"Đúng, vì khối lượng chỉ thay đổi khi đưa tảng đá lên Mặt Trăng","en":"Right, because mass only changes when a rock goes to the Moon","loi":{"vi":"Xem lại lí do: liệu mang tảng đá tới Mặt Trăng có làm thay đổi lượng chất bên trong nó không?","en":"Check the reason: would taking the rock to the Moon change the amount of matter inside it?"}}],
          {"vi":"An nói đúng. Khối lượng đo lượng chất nên vẫn là 5 kg ở mọi nơi, còn trọng lượng giảm vì lực hút của Hoả tinh yếu hơn Trái Đất.","en":"An is right. Mass measures matter so it stays 5 kg everywhere, while weight decreases because Mars pulls less strongly than Earth."}),
        q("p6-wg-compute-tt3", "p6-weight-gravity", 3,
          {"vi":"Biểu đồ ghi trọng lượng của 4 kiện hàng đo bằng lực kế. Lấy 1 kg có trọng lượng 10 N. Tổng khối lượng của hai kiện nhẹ nhất là bao nhiêu?","en":"The bar chart shows the weights of four parcels. Take 1 kg to have a weight of 10 N. What is the combined mass of the two lightest parcels?"},
          {"vi":"3,5 kg","en":"3.5 kg"},
          [{"vi":"35 kg","en":"35 kg","loi":{"vi":"Biểu đồ đang cho trọng lượng tính bằng niutơn; cần đổi sang ki-lô-gam theo quy tắc 10 N ứng với 1 kg.","en":"The chart gives weights in newtons; convert to kilograms using 10 N for each 1 kg."}},
            {"vi":"5,5 kg","en":"5.5 kg","loi":{"vi":"Đọc kĩ yêu cầu xem đề hỏi hai kiện nhẹ nhất hay hai kiện nặng nhất trên biểu đồ.","en":"Check carefully whether the question asks for the two lightest or the two heaviest parcels."}},
            {"vi":"4 kg","en":"4 kg","loi":{"vi":"So sánh lại chiều cao cả bốn cột để chắc chắn đã chọn đúng hai cột thấp nhất.","en":"Compare all four bars again to make sure you picked the two shortest ones."}}],
          {"vi":"Hai kiện nhẹ nhất là A (15 N) và C (20 N), tổng trọng lượng là 15 + 20 = 35 N. Đổi sang khối lượng: 35 : 10 = 3,5 kg.","en":"The two lightest parcels are A (15 N) and C (20 N), totalling 35 N. Dividing by 10 N/kg gives 3.5 kg."},
          {"loai":"cot","donVi":{"vi":"N","en":"N"},"vach":5,"cot":[{"so":15,"nhan":{"vi":"Kiện A","en":"A"}},{"so":25,"nhan":{"vi":"Kiện B","en":"B"}},{"so":20,"nhan":{"vi":"Kiện C","en":"C"}},{"so":30,"nhan":{"vi":"Kiện D","en":"D"}}],"alt":{"vi":"Biểu đồ cột trọng lượng tính bằng niutơn: Kiện A 15, Kiện B 25, Kiện C 20, Kiện D 30.","en":"Bar chart of parcel weights in newtons: A 15, B 25, C 20, D 30."}}),
        q("p6-wg-compute-tt4", "p6-weight-gravity", 1,
          {"vi":"Một móc treo tường chịu được trọng lượng tối đa 15 N. Lấy 1 kg có trọng lượng 10 N. Treo cùng lúc cặp đồ vật nào trong bảng sẽ vượt quá giới hạn chịu lực của móc?","en":"A wall hook supports at most 15 N. Take 1 kg to have a weight of 10 N. Hanging which pair of items from the table together will exceed the hook's limit?"},
          {"vi":"Túi muối và hộp bánh","en":"Salt bag and biscuits"},
          [{"vi":"Túi muối và hộp sữa","en":"Salt bag and milk box","loi":{"vi":"Đổi khối lượng cả hai đồ vật sang ki-lô-gam, nhân với 10 N rồi so sánh với mốc 15 N.","en":"Convert both masses to kilograms, multiply by 10 N and compare the total with 15 N."}},
            {"vi":"Hộp bánh và hộp sữa","en":"Biscuits and milk box","loi":{"vi":"Tính tổng trọng lượng bằng niutơn của cặp này xem đã lớn hơn 15 N chưa.","en":"Find the combined weight in newtons for this pair to see if it goes above 15 N."}},
            {"vi":"Túi muối và gói trà","en":"Salt bag and tea pack","loi":{"vi":"Cẩn thận đổi 900 g ra ki-lô-gam trước khi cộng với 0,3 kg rồi nhân với 10.","en":"Convert 900 g to kilograms carefully before adding 0.3 kg and multiplying by 10."}}],
          {"vi":"Đổi ra ki-lô-gam: muối 0,9 kg (9 N), bánh 0,7 kg (7 N), sữa 0,5 kg (5 N), trà 0,3 kg (3 N). Chỉ cặp muối và bánh có tổng 9 + 7 = 16 N vượt quá 15 N.","en":"Converting to kilograms gives weights of 9 N (salt), 7 N (biscuits), 5 N (milk) and 3 N (tea). Only the salt and biscuits total 16 N, exceeding 15 N."},
          {"loai":"bang","cot":[{"vi":"Đồ vật","en":"Item"},{"vi":"Khối lượng","en":"Mass"}],"hang":[[{"vi":"Túi muối","en":"Salt bag"},"900 g"],[{"vi":"Hộp bánh","en":"Biscuits"},{"vi":"0,7 kg","en":"0.7 kg"}],[{"vi":"Hộp sữa","en":"Milk box"},"500 g"],[{"vi":"Gói trà","en":"Tea pack"},{"vi":"0,3 kg","en":"0.3 kg"}]],"alt":{"vi":"Bảng khối lượng bốn đồ vật: túi muối 900 g, hộp bánh 0,7 kg, hộp sữa 500 g, gói trà 0,3 kg.","en":"Table of masses: salt bag 900 g, biscuits 0.7 kg, milk box 500 g, tea pack 0.3 kg."}}),
        q("p6-fd-friction-tt3", "p6-friction-drag", 1,
          {"vi":"Bác Tám đẩy thùng sách mạnh dần. Tới 60 N thùng mới bắt đầu trượt. Lúc bác mới đẩy 40 N, lực ma sát giữa thùng và sàn thế nào?","en":"Uncle Tam pushes a box of books harder and harder. It starts to slide only at 60 N. When the push was 40 N, what was the friction between the box and the floor like?"},
          {"vi":"Ma sát nghỉ, ngược chiều đẩy","en":"Static friction, against the push"},
          [{"vi":"Ma sát trượt, ngược chiều đẩy","en":"Sliding friction, against the push","loi":{"vi":"Thử hỏi: lúc đẩy 40 N, thùng đã trượt trên sàn chưa?","en":"At 40 N, was the box already sliding on the floor?"}},
            {"vi":"Ma sát nghỉ, cùng chiều đẩy","en":"Static friction, in the same direction as the push","loi":{"vi":"Thử nghĩ lực giúp thêm cho bác Tám thì thùng dễ đi hay khó đi hơn.","en":"If the force helped the push, would the box move more easily or less?"}},
            {"vi":"Chưa có ma sát vì thùng còn đứng yên","en":"No friction yet, as the box is still","loi":{"vi":"Có lực đẩy mà thùng vẫn đứng yên. Thử hỏi điều gì giữ nó lại.","en":"The box is pushed yet stays still. What holds it back?"}}],
          {"vi":"Đẩy 40 N thùng chưa trượt, vì lực ma sát nghỉ giữ thùng lại, ngược chiều đẩy. Khi thùng đã trượt thì mới là ma sát trượt.","en":"At 40 N the box does not slide, because static friction holds it back, against the push. Sliding friction acts only once the box is sliding."}),
        q("p6-fd-friction-tt4", "p6-friction-drag", 3,
          {"vi":"Bảng ghi bốn việc làm hằng ngày liên quan đến ma sát. Dòng nào vừa có ma sát có lợi vừa áp dụng cách làm tăng ma sát?","en":"The table lists four everyday actions involving friction. Which row involves useful friction and a way of increasing it?"},
          {"vi":"Dòng 2","en":"Row 2"},
          [{"vi":"Dòng 1","en":"Row 1","loi":{"vi":"Tra dầu vào xích xe giúp giảm lực cản để đạp nhẹ hơn hay làm tăng ma sát?","en":"Does oiling a bicycle chain reduce friction for easier pedalling or increase it?"}},
            {"vi":"Dòng 3","en":"Row 3","loi":{"vi":"Lắp bánh xe giúp đẩy nhẹ hơn, tức là đang làm tăng hay làm giảm ma sát?","en":"Adding wheels makes pushing easier, so does that increase or reduce friction?"}},
            {"vi":"Dòng 4","en":"Row 4","loi":{"vi":"Làm nhẵn mặt cầu trượt giúp trượt đi dễ hơn là đang làm tăng hay giảm ma sát?","en":"Polishing a slide makes sliding easier, so is that increasing or reducing friction?"}}],
          {"vi":"Xẻ rãnh đế giày làm tăng độ nhám để tăng ma sát có lợi giúp đi không bị trượt ngã. Ba việc còn lại đều nhằm giảm ma sát có hại.","en":"Adding tread to shoe soles increases useful friction to stop slipping. The other three actions reduce unwanted friction."},
          {"loai":"bang","cot":[{"vi":"Dòng","en":"Row"},{"vi":"Việc làm","en":"Action"}],"hang":[[{"vi":"Dòng 1","en":"Row 1"},{"vi":"Tra dầu xích","en":"Oil a chain"}],[{"vi":"Dòng 2","en":"Row 2"},{"vi":"Xẻ rãnh giày","en":"Shoe tread"}],[{"vi":"Dòng 3","en":"Row 3"},{"vi":"Lắp bánh xe","en":"Add wheels"}],[{"vi":"Dòng 4","en":"Row 4"},{"vi":"Mài cầu trượt","en":"Polish slide"}]],"alt":{"vi":"Bảng bốn việc làm: tra dầu xích, xẻ rãnh giày, lắp bánh xe, đánh bóng sàn trượt.","en":"Table of four actions: oil a chain, shoe tread, add wheels, polish slide."}}),
        q("p6-fd-drag-tt3", "p6-friction-drag", 0,
          {"vi":"Linh thả cùng lúc hai tờ giấy giống hệt nhau từ cùng độ cao trong phòng kín gió: một tờ vo tròn chặt, một tờ để phẳng. Tờ vo tròn chạm sàn trước. Vì sao?","en":"Linh drops two identical sheets of paper at once from the same height indoors: one crumpled tightly, one flat. The crumpled sheet hits the floor first. Why?"},
          {"vi":"Tờ vo tròn có mặt cản gió nhỏ hơn nên chịu lực cản nhỏ hơn","en":"The crumpled sheet presents a smaller area, so air drag is smaller"},
          [{"vi":"Tờ giấy vo tròn chặt lại nên có khối lượng lớn hơn tờ để phẳng","en":"Crumpling the paper gives it a greater mass than the flat sheet","loi":{"vi":"Vo tròn một tờ giấy có làm thêm lượng giấy nào vào không mà khối lượng tăng lên?","en":"Does crumpling a sheet of paper add any extra paper to increase its mass?"}},
            {"vi":"Tờ giấy để phẳng không chịu lực hút của Trái Đất khi rơi","en":"The flat sheet does not experience Earth's gravity while falling","loi":{"vi":"Mọi vật gần Trái Đất đều chịu lực hút của Trái Đất, kể cả tờ giấy rơi chậm.","en":"Every object near Earth is pulled by gravity, including a slowly falling sheet of paper."}},
            {"vi":"Không khí trong phòng kín không gây lực cản lên tờ vo tròn","en":"Air in a closed room causes no drag on the crumpled ball","loi":{"vi":"Cả hai tờ đều chuyển động trong không khí nên đều chịu lực cản, chỉ khác nhau về độ lớn.","en":"Both sheets move through air and face air drag; only the size of the drag differs."}}],
          {"vi":"Hai tờ giấy có cùng khối lượng nên cùng trọng lượng, nhưng tờ vo tròn có mặt cản gió nhỏ hơn nhiều nên chịu lực cản không khí ít hơn và rơi nhanh hơn.","en":"Both sheets have the same mass and weight, but the crumpled ball presents a much smaller surface to the air, so it faces less air drag and falls faster."}),
        q("p6-fd-drag-tt4", "p6-friction-drag", 2,
          {"vi":"Nhóm học sinh thả các mẫu đất sét cùng khối lượng 50 g rơi trong ống nước sâu 1 m và ghi kết quả như bảng. Kết luận nào rút ra đúng từ bảng?","en":"Students drop 50 g clay models through a 1 m tube of water and record the times in the table. Which conclusion follows from the data?"},
          {"vi":"Hình thuôn chịu lực cản của nước nhỏ nhất nên rơi nhanh nhất","en":"The tapered shape faces the least water drag and falls fastest"},
          [{"vi":"Hình đĩa dẹt chịu lực cản nhỏ nhất vì có thời gian lớn nhất","en":"The flat disc faces the least water drag because its time is largest","loi":{"vi":"Trên cùng chiều sâu 1 m, vật mất nhiều thời gian hơn là đang bị nước cản mạnh hơn hay yếu hơn?","en":"Over the same 1 m depth, does a longer falling time mean stronger or weaker water drag?"}},
            {"vi":"Lực cản của nước chỉ phụ thuộc khối lượng chứ không phụ thuộc hình dạng","en":"Water drag depends only on mass and not on shape","loi":{"vi":"Cả ba mẫu đều nặng 50 g nhưng thời gian rơi lại rất khác nhau; yếu tố nào đã thay đổi?","en":"All three models have a mass of 50 g yet fall in different times; what changed between them?"}},
            {"vi":"Mẫu thuôn rơi nhanh nhất vì nặng hơn hai mẫu còn lại","en":"The tapered model falls fastest because it is heavier than the others","loi":{"vi":"Đọc lại khối lượng của cả ba mẫu đất sét đã nêu ở câu mở đầu đề bài.","en":"Recheck the mass of all three clay models given at the start of the question."}}],
          {"vi":"Cả ba mẫu đều có khối lượng 50 g và rơi cùng 1 m. Mẫu hình thuôn mất ít thời gian nhất (1,1 s) chứng tỏ chịu lực cản của nước nhỏ nhất.","en":"All three models weigh the same and fall 1 m. The tapered one takes the shortest time (1.1 s), showing it faces the least water drag."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Model"},{"vi":"Hình","en":"Shape"},{"vi":"Rơi hết","en":"Time"}],"hang":[[{"vi":"Mẫu 1","en":"No. 1"},{"vi":"Đĩa dẹt","en":"Flat disc"},{"vi":"3,2 s","en":"3.2 s"}],[{"vi":"Mẫu 2","en":"No. 2"},{"vi":"Hình cầu","en":"Sphere"},{"vi":"1,8 s","en":"1.8 s"}],[{"vi":"Mẫu 3","en":"No. 3"},{"vi":"Thuôn","en":"Tapered"},{"vi":"1,1 s","en":"1.1 s"}]],"alt":{"vi":"Bảng thời gian rơi trong nước của ba mẫu đất sét 50 g: đĩa dẹt 3,2 s, hình cầu 1,8 s, hình thuôn 1,1 s.","en":"Table of falling times in water for three 50 g clay models: flat disc 3.2 s, sphere 1.8 s, tapered 1.1 s."}})
      ]
    },
    {
      id: "vatly6-hb-nang-luong-kinh", title: {"vi":"Vật lí 6 · Hai bước: năng lượng và kính phóng to","en":"Physics 6 · Two steps: energy and magnifiers"}, goal: GOAL,
      levels: [
        lv("p6-ef-transfer", "Sự truyền năng lượng", "Energy transfer"),
        lv("p6-ef-forms", "Các dạng năng lượng", "Forms of energy"),
        lv("p6-es-convert", "Chuyển hoá và hao phí", "Conversion and waste"),
        lv("p6-es-renew", "Nguồn tái tạo và tiết kiệm", "Renewable sources and saving"),
        lv("p6-mm-magnifier", "Dùng kính lúp", "Using a magnifier"),
        lv("p6-mm-microscope", "Dùng kính hiển vi", "Using a microscope")
      ],
      questions: [
        q("p6-ef-transfer-tt3", "p6-energy-forms", 2,
          {"vi":"Biểu đồ ghi nhiệt độ của một cốc nước ấm đặt trong phòng mát 25 °C sau mỗi 5 phút. Nhiệt năng truyền theo chiều nào và cốc nước nguội nhanh nhất trong khoảng nào?","en":"The graph records the temperature of a warm cup of water in a cool 25 °C room every 5 minutes. Which way does heat flow, and during which interval does it cool fastest?"},
          {"vi":"Từ nước sang không khí; nhanh nhất từ 0 đến 5 phút","en":"From water to air; fastest from 0 to 5 minutes"},
          [{"vi":"Từ không khí sang nước; nhanh nhất từ 0 đến 5 phút","en":"From air to water; fastest from 0 to 5 minutes","loi":{"vi":"Nhiệt năng luôn truyền tự nhiên từ vật nóng hơn sang vật lạnh hơn; so sánh 50 °C với 25 °C.","en":"Heat flows naturally from hotter to cooler; compare 50 °C with the 25 °C room."}},
            {"vi":"Từ nước sang không khí; nhanh nhất từ 10 đến 15 phút","en":"From water to air; fastest from 10 to 15 minutes","loi":{"vi":"Thử tính số độ giảm được trong từng khoảng 5 phút rồi so sánh xem khoảng nào giảm nhiều nhất.","en":"Calculate the temperature drop in each 5-minute interval and compare which drop is largest."}},
            {"vi":"Từ nước sang không khí; giảm đều nhau ở mọi khoảng 5 phút","en":"From water to air; cooling equally in every 5-minute interval","loi":{"vi":"Lấy hiệu nhiệt độ của từng đoạn 5 phút liên tiếp xem các hiệu đó có bằng nhau không.","en":"Subtract the temperatures for each 5-minute step to see whether the drops are equal."}}],
          {"vi":"Nước nóng hơn phòng nên nhiệt năng truyền từ nước sang không khí. Độ giảm nhiệt theo từng 5 phút lần lượt là 10 °C, 5 °C và 5 °C, nên 5 phút đầu nguội nhanh nhất.","en":"The water is warmer than the room, so heat flows from water to air. The 5-minute drops are 10 °C, 5 °C and 5 °C, so cooling is fastest in the first 5 minutes."},
          {"loai":"gap","donVi":{"vi":"°C","en":"°C"},"vach":5,"diem":[{"so":50,"nhan":{"vi":"0 phút","en":"0 min"}},{"so":40,"nhan":{"vi":"5 phút","en":"5 min"}},{"so":35,"nhan":{"vi":"10 phút","en":"10 min"}},{"so":30,"nhan":{"vi":"15 phút","en":"15 min"}}],"alt":{"vi":"Biểu đồ đường nhiệt độ cốc nước theo thời gian: 0 phút là 50 °C, 5 phút là 40 °C, 10 phút là 35 °C, 15 phút là 30 °C.","en":"Line graph of water temperature over time: 0 min 50 °C, 5 min 40 °C, 10 min 35 °C, 15 min 30 °C."}}),
        q("p6-ef-transfer-tt4", "p6-energy-forms", 0,
          {"vi":"Một bếp điện truyền 300 J nhiệt năng vào nồi nước mỗi giây. Muốn truyền đủ 18 kJ nhiệt năng vào nồi nước thì cần thời gian bao nhiêu phút?","en":"An electric hob transfers 300 J of heat energy to a pot of water each second. How many minutes are needed to transfer 18 kJ?"},
          {"vi":"1 phút","en":"1 minute"},
          [{"vi":"60 phút","en":"60 minutes","loi":{"vi":"Kết quả chia 18 000 J cho 300 J/s đang ở đơn vị giây; nhớ đổi sang phút theo đề bài.","en":"Dividing 18 000 J by 300 J/s gives seconds; remember to convert the result into minutes."}},
            {"vi":"6 phút","en":"6 minutes","loi":{"vi":"Kiểm tra lại quy đổi 1 kJ bằng 1 000 J rồi thực hiện lại phép chia và đổi sang phút.","en":"Recheck that 1 kJ equals 1 000 J, then redo the division and convert to minutes."}},
            {"vi":"0,6 phút","en":"0.6 minutes","loi":{"vi":"Tính lại số giây trước: 18 000 chia 300 được bao nhiêu giây, rồi so với 60 giây trong mỗi phút.","en":"Find the number of seconds first (18 000 divided by 300), then compare with 60 seconds in a minute."}}],
          {"vi":"Đổi 18 kJ = 18 000 J. Thời gian cần là 18 000 : 300 = 60 giây, đổi ra bằng 1 phút.","en":"Convert 18 kJ to 18 000 J. The time needed is 18 000 ÷ 300 = 60 seconds, which equals 1 minute."}),
        q("p6-ef-forms-tt3", "p6-energy-forms", 3,
          {"vi":"Một vận động viên bắn cung đang kéo căng dây cung và giữ yên mũi tên trước khi thả tay. Dây cung đang tích trữ chủ yếu dạng năng lượng nào, và khi thả tay sẽ chuyển thành dạng nào ở mũi tên?","en":"An archer pulls a bowstring taut and holds the arrow still before release. What energy is mainly stored in the bow, and what does it become in the arrow upon release?"},
          {"vi":"Thế năng đàn hồi chuyển thành động năng","en":"Elastic potential energy turning into kinetic energy"},
          [{"vi":"Động năng chuyển thành thế năng đàn hồi","en":"Kinetic energy turning into elastic potential energy","loi":{"vi":"Khi đang kéo căng và giữ yên, dây cung chưa chuyển động mà đang bị biến dạng đàn hồi.","en":"While held still and taut, the bowstring is elastically deformed rather than moving."}},
            {"vi":"Hoá năng chuyển thành nhiệt năng","en":"Chemical energy turning into thermal energy","loi":{"vi":"Dây cung bị kéo căng giống như lò xo bị kéo giãn, không phải nhiên liệu đang cháy hay pin.","en":"A stretched bowstring acts like a stretched spring, not like burning fuel or a battery."}},
            {"vi":"Thế năng hấp dẫn chuyển thành quang năng","en":"Gravitational potential energy turning into light energy","loi":{"vi":"Mũi tên khi bay vút đi có năng lượng gắn với chuyển động, không phải ánh sáng phát ra.","en":"A flying arrow carries energy of motion, not emitted light."}}],
          {"vi":"Cánh cung và dây cung bị biến dạng đàn hồi nên tích trữ thế năng đàn hồi. Khi thả tay, năng lượng đó làm mũi tên bay nhanh, tức chuyển thành động năng.","en":"The bent bow stores elastic potential energy. On release, it launches the arrow forward, converting that energy into kinetic energy."}),
        q("p6-ef-forms-tt4", "p6-energy-forms", 1,
          {"vi":"Xích đu lên tới chỗ cao nhất rồi dừng một thoáng trước khi đi xuống. Khoa nói: “Lúc dừng, xích đu hết sạch năng lượng.” Nhận xét nào đúng?","en":"A swing reaches its highest point and stops for a moment before coming down. Khoa says: “When it stops, the swing has no energy left.” Which comment is right?"},
          {"vi":"Khoa sai, vì xích đu đang ở trên cao nên có thế năng","en":"Khoa is wrong, because up high the swing has potential energy"},
          [{"vi":"Khoa đúng, vì vật đứng yên thì không có năng lượng","en":"Khoa is right, because a still object has no energy","loi":{"vi":"Thử nghĩ một lò xo bị nén và giữ yên thì có năng lượng không.","en":"Does a squashed spring that is held still have energy?"}},
            {"vi":"Khoa sai, vì ở chỗ cao nhất động năng lớn nhất","en":"Khoa is wrong, because kinetic energy is greatest at the top","loi":{"vi":"Thử nghĩ lúc ấy xích đu đang đi nhanh hay chậm.","en":"Is the swing moving fast or slowly at that moment?"}},
            {"vi":"Khoa đúng, vì năng lượng đã mất hết trên đường đi lên","en":"Khoa is right, because all the energy was lost on the way up","loi":{"vi":"Thử hỏi: ngay sau đó, xích đu lấy năng lượng ở đâu để đi xuống nhanh dần?","en":"Right after that, where does the swing get the energy to speed up on its way down?"}}],
          {"vi":"Lúc dừng, xích đu không có động năng nhưng đang ở trên cao nên có thế năng hấp dẫn. Thế năng ấy chuyển thành động năng khi xích đu đi xuống.","en":"When it stops, the swing has no kinetic energy, but it is up high, so it has gravitational potential energy. This turns into kinetic energy on the way down."}),
        q("p6-es-convert-tt3", "p6-energy-saving", 1,
          {"vi":"Một máy bơm hao phí 25% điện năng nhận vào. Trong một giây, phần hao phí là 50 J (số giả sử). Mỗi giây máy bơm nhận vào bao nhiêu jun?","en":"A pump wastes 25% of the electrical energy it takes in. In one second it wastes 50 J (made-up numbers). How many joules does it take in each second?"},
          {"vi":"200 J","en":"200 J"},
          [{"vi":"150 J","en":"150 J","loi":{"vi":"Thử tính 25% của 150 J xem có bằng phần hao phí không.","en":"Find 25% of 150 J. Does it match the waste?"}},
            {"vi":"75 J","en":"75 J","loi":{"vi":"Số này là 50 cộng 25, nhưng 25 không phải số jun.","en":"This is 50 plus 25, but the 25 is not in joules."}},
            {"vi":"12,5 J","en":"12.5 J","loi":{"vi":"Số này nhỏ hơn cả phần hao phí. Thử nghĩ máy có thể nhận ít hơn số nó làm mất không.","en":"This is less than the waste itself. Can the pump take in less than it wastes?"}}],
          {"vi":"25% là một phần tư. Một phần tư năng lượng nhận vào là 50 J, nên cả phần nhận vào là 50 · 4 = 200 J.","en":"25% is one quarter. One quarter of the input is 50 J, so the whole input is 50 · 4 = 200 J."}),
        q("p6-es-convert-tt4", "p6-energy-saving", 3,
          {"vi":"Biểu đồ ghi phần năng lượng có ích khi mỗi đồ dùng nhận 100 J điện năng (số giả sử). Đồ dùng nào hao phí nhiều nhất, và hao phí bao nhiêu?","en":"The chart shows the useful energy when each device takes in 100 J of electricity (made-up numbers). Which device wastes the most, and how much?"},
          {"vi":"Đèn dây tóc, 90 J","en":"The filament bulb, 90 J"},
          [{"vi":"Đèn dây tóc, 10 J","en":"The filament bulb, 10 J","loi":{"vi":"Thử đọc lại xem cột trong biểu đồ ghi phần nào của năng lượng.","en":"Read again which part of the energy the bars show."}},
            {"vi":"Quạt điện, 70 J","en":"The fan, 70 J","loi":{"vi":"Thử nghĩ cột cao cho biết đồ dùng tốt hay hao phí nhiều.","en":"Does a tall bar mean a device does well or wastes a lot?"}},
            {"vi":"Đèn huỳnh quang, 80 J","en":"The fluorescent lamp, 80 J","loi":{"vi":"Số hao phí này tính đúng. Thử tính thêm cho các đồ dùng còn lại.","en":"This waste is worked out correctly. Now work out the others."}}],
          {"vi":"Phần hao phí bằng 100 J trừ phần có ích. Đèn dây tóc hao phí 100 − 10 = 90 J, đèn huỳnh quang 80 J, đèn LED 60 J, quạt điện 30 J.","en":"The waste is 100 J minus the useful part. The filament bulb wastes 100 − 10 = 90 J, the fluorescent lamp 80 J, the LED 60 J and the fan 30 J."},
          {"loai":"cot","donVi":{"vi":"J","en":"J"},"vach":10,"cot":[{"so":10,"nhan":{"vi":"Dây tóc","en":"Filament"}},{"so":20,"nhan":{"vi":"Huỳnh quang","en":"Tube lamp"}},{"so":40,"nhan":{"vi":"Đèn LED","en":"LED"}},{"so":70,"nhan":{"vi":"Quạt điện","en":"Fan"}}],"alt":{"vi":"Biểu đồ cột phần năng lượng có ích: đèn dây tóc 10 J, đèn huỳnh quang 20 J, đèn LED 40 J, quạt điện 70 J.","en":"Bar chart of useful energy: filament bulb 10 J, fluorescent lamp 20 J, LED 40 J, fan 70 J."}}),
        q("p6-es-renew-tt3", "p6-energy-saving", 0,
          {"vi":"Một xã ven biển nhiều nắng và gió muốn xây nguồn điện dùng lâu dài, ít ô nhiễm và tự bổ sung liên tục trong tự nhiên. Nên ưu tiên cặp nguồn năng lượng nào?","en":"A sunny, windy coastal town wants long-term electricity from low-pollution sources that replenish naturally. Which pair of energy sources should it prioritise?"},
          {"vi":"Năng lượng Mặt Trời và năng lượng gió","en":"Solar energy and wind energy"},
          [{"vi":"Than đá và khí tự nhiên","en":"Coal and natural gas","loi":{"vi":"Kiểm tra xem than đá và khí tự nhiên có tự bổ sung nhanh hay sẽ cạn kiệt sau khi khai thác.","en":"Check whether coal and natural gas replenish quickly or run out as they are used."}},
            {"vi":"Dầu mỏ và năng lượng gió","en":"Oil and wind energy","loi":{"vi":"Một trong hai nguồn của cặp này là nhiên liệu hoá thạch không tái tạo và sinh khí thải.","en":"One source in this pair is a non-renewable fossil fuel that produces pollution."}},
            {"vi":"Than đá và năng lượng Mặt Trời","en":"Coal and solar energy","loi":{"vi":"Than đá cần hàng triệu năm để hình thành và đốt sinh nhiều khói bụi, nên không đạt đủ điều kiện.","en":"Coal takes millions of years to form and creates smoke when burnt, so it fails the criteria."}}],
          {"vi":"Năng lượng Mặt Trời và gió đều là năng lượng tái tạo, tự bổ sung liên tục và ít gây ô nhiễm, phù hợp với vùng ven biển nhiều nắng gió.","en":"Both solar and wind are renewable, naturally replenished and low-pollution sources, well suited to a sunny, windy coast."}),
        q("p6-es-renew-tt4", "p6-energy-saving", 2,
          {"vi":"Một làng trên núi cần nguồn điện tái tạo mà vẫn chạy vào đêm lặng gió. Bảng ghi hoạt động của bốn nguồn ở làng (giả sử). Nên chọn nguồn nào?","en":"A mountain village needs a renewable source of electricity that still works on a calm night. The table shows how four sources behave there (made-up). Which should it choose?"},
          {"vi":"Nước suối chảy","en":"Stream water"},
          [{"vi":"Ánh nắng","en":"Sunlight","loi":{"vi":"Nguồn này tái tạo. Thử xem nó có đạt yêu cầu còn lại không.","en":"This source is renewable. Does it meet the other need?"}},
            {"vi":"Gió","en":"Wind","loi":{"vi":"Nguồn này tái tạo. Thử nghĩ đêm lặng gió thì cánh quạt có quay không.","en":"This source is renewable. Would the blades turn on a calm night?"}},
            {"vi":"Dầu mỏ","en":"Crude oil","loi":{"vi":"Nguồn này chạy được ban đêm. Thử hỏi thiên nhiên có bù lại kịp số đã dùng không.","en":"This source works at night. Can nature replace it as fast as we use it?"}}],
          {"vi":"Nắng, gió và nước chảy là nguồn tái tạo. Vào đêm lặng gió, chỉ nước suối vẫn chạy được. Dầu mỏ chạy được nhưng không phải nguồn tái tạo.","en":"Sunlight, wind and flowing water are renewable. On a calm night only the stream still works. Oil works too, but it is not renewable."},
          {"loai":"bang","cot":[{"vi":"Nguồn","en":"Source"},{"vi":"Đêm lặng gió","en":"Calm night"}],"hang":[[{"vi":"Ánh nắng","en":"Sunlight"},{"vi":"Ngừng","en":"Stops"}],[{"vi":"Gió","en":"Wind"},{"vi":"Ngừng","en":"Stops"}],[{"vi":"Nước suối","en":"Stream"},{"vi":"Vẫn chạy","en":"Works"}],[{"vi":"Dầu mỏ","en":"Crude oil"},{"vi":"Vẫn chạy","en":"Works"}]],"alt":{"vi":"Bảng hoạt động vào đêm lặng gió: ánh nắng ngừng, gió ngừng, nước suối vẫn chạy, dầu mỏ vẫn chạy.","en":"Table for a calm night: sunlight stops, wind stops, stream works, crude oil works."}}),
        q("p6-mm-magnifier-tt3", "p6-magnifier-microscope", 2,
          {"vi":"Một hạt phấn hoa rộng 0,4 mm, khi soi qua kính lúp thấy ảnh rộng khoảng 4 mm. Kính lúp này phóng to bao nhiêu lần, và có đủ thấy rõ tế bào nấm men rộng 0,008 mm không?","en":"A 0.4 mm pollen grain looks about 4 mm wide through a magnifying glass. What is its magnification, and is it enough to see a 0.008 mm yeast cell clearly?"},
          {"vi":"Phóng to 10 lần; không đủ thấy rõ tế bào nấm men","en":"10 times; not enough to see a yeast cell clearly"},
          [{"vi":"Phóng to 10 lần; đủ thấy rõ tế bào nấm men","en":"10 times; enough to see a yeast cell clearly","loi":{"vi":"Nhân 0,008 mm với 10 lần chỉ ra 0,08 mm, vẫn quá nhỏ so với mắt thường; tế bào cần kính hiển vi.","en":"Multiplying 0.008 mm by 10 gives only 0.08 mm, still far too tiny for the eye; cells need a microscope."}},
            {"vi":"Phóng to 1,6 lần; không đủ thấy rõ tế bào nấm men","en":"1.6 times; not enough to see a yeast cell clearly","loi":{"vi":"Thử nhân 0,4 mm với 1,6 xem có ra bề rộng của ảnh không.","en":"Multiply 0.4 mm by 1.6. Do you get the width of the image?"}},
            {"vi":"Phóng to 4 lần; đủ thấy rõ tế bào nấm men","en":"4 times; enough to see a yeast cell clearly","loi":{"vi":"Kiểm tra lại thương 4 : 0,4 và nhớ lại kính lúp chỉ phóng to khoảng 3 đến 20 lần nên không thấy rõ tế bào.","en":"Recheck 4 : 0.4 and remember a magnifying glass only magnifies 3 to 20 times, not enough for cells."}}],
          {"vi":"Độ phóng to của kính lúp là 4 : 0,4 = 10 lần. Phóng to 10 lần chỉ làm tế bào nấm men rộng 0,08 mm, mắt không thấy rõ, nên phải dùng kính hiển vi.","en":"The magnification is 4 ÷ 0.4 = 10 times. At 10 times, a yeast cell appears only 0.08 mm wide, too small to see without a microscope."}),
        q("p6-mm-magnifier-tt4", "p6-magnifier-microscope", 0,
          {"vi":"Soi gân lá xong, mặt kính lúp dính chút bụi và nước. Cách nào vừa giữ mặt kính khỏi xước, vừa an toàn khi cất?","en":"After looking at leaf veins, a magnifying glass has a little dust and water on it. Which way keeps the lens from being scratched and is also safe for storing it?"},
          {"vi":"Lau bằng khăn mềm sạch rồi cất vào hộp","en":"Wipe it with a clean soft cloth, then put it in its box"},
          [{"vi":"Lau bằng khăn mềm rồi để trên bệ cửa sổ có nắng","en":"Wipe it with a soft cloth, then leave it on a sunny sill","loi":{"vi":"Phần lau thì tốt. Thử nghĩ kính lúp làm gì với ánh nắng chiếu qua.","en":"The wiping is fine. What does a magnifying glass do to sunlight passing through it?"}},
            {"vi":"Lau bằng giấy vở rồi cất vào hộp","en":"Wipe it with notebook paper, then put it in its box","loi":{"vi":"Chỗ cất thì tốt. Thử sờ giấy vở rồi so với khăn mềm.","en":"The storage is fine. Feel notebook paper and compare it with a soft cloth."}},
            {"vi":"Lau bằng khăn mềm rồi để chung ngăn với kéo","en":"Wipe it with a soft cloth, then keep it beside the scissors","loi":{"vi":"Phần lau thì tốt. Thử nghĩ khi kéo ngăn bàn ra vào, các đồ vật chạm nhau thế nào.","en":"The wiping is fine. What happens to things in a drawer when it is opened and shut?"}}],
          {"vi":"Khăn mềm sạch không làm xước mặt kính, còn hộp che kính khỏi va chạm và ánh nắng. Kính lúp gom nắng vào một điểm rất nóng, có thể gây cháy.","en":"A clean soft cloth does not scratch the lens, and the box protects it from knocks and sunlight. A magnifying glass gathers sunlight into a very hot spot that can start a fire."}),
        q("p6-mm-microscope-tt3", "p6-magnifier-microscope", 3,
          {"vi":"Một kính hiển vi quang học đang phóng to mẫu vật 200 lần khi dùng vật kính 20x. Nếu giữ nguyên thị kính đó và xoay sang vật kính 40x thì độ phóng to mới là bao nhiêu lần?","en":"An optical microscope magnifies a specimen 200 times with a 20x objective lens. Keeping the same eyepiece and switching to a 40x objective, what is the new magnification?"},
          {"vi":"400 lần","en":"400 times"},
          [{"vi":"240 lần","en":"240 times","loi":{"vi":"Độ phóng to của kính hiển vi tính bằng tích số trên thị kính và vật kính, không phải phép cộng.","en":"Total magnification is the product of eyepiece and objective powers, not their sum."}},
            {"vi":"100 lần","en":"100 times","loi":{"vi":"Đổi sang vật kính có số lớn hơn thì độ phóng to phải tăng lên chứ không giảm đi.","en":"Switching to a higher-power objective increases magnification rather than lowering it."}},
            {"vi":"800 lần","en":"800 times","loi":{"vi":"Tìm số ghi trên thị kính bằng cách lấy 200 chia 20 trước, rồi nhân với vật kính 40x.","en":"Find the eyepiece power by dividing 200 by 20 first, then multiply by the 40x objective."}}],
          {"vi":"Số phóng to của thị kính là 200 : 20 = 10x. Khi đổi sang vật kính 40x, độ phóng to mới là 10 · 40 = 400 lần.","en":"The eyepiece power is 200 ÷ 20 = 10x. With the 40x objective, the new total magnification is 10 · 40 = 400 times."}),
        q("p6-mm-microscope-tt4", "p6-magnifier-microscope", 1,
          {"vi":"Trong giờ thực hành có thầy cô hướng dẫn, Vy tìm ảnh tiêu bản vảy hành trên kính hiển vi quang học theo ba bước bên dưới. Vy đã làm sai ở bước nào?","en":"Under teacher guidance, Vy focuses an onion-skin slide on an optical microscope using the steps below. Which step is wrong?"},
          {"vi":"Không sai bước nào","en":"No step is wrong"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử nghĩ tiêu bản bị xê dịch thì ảnh trong kính sẽ thế nào.","en":"What would happen to the image if the slide moved?"}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử nghĩ khi hạ vật kính thì nên canh khoảng cách nào, và nhìn từ đâu mới thấy khoảng cách ấy.","en":"When the lens goes down, which gap matters? From where can you see it?"}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Thử nghĩ khi mắt đang nhìn vào thị kính, vật kính đi lên hay đi xuống thì an toàn cho tiêu bản hơn.","en":"While your eye is at the eyepiece, is it safer for the slide if the lens moves up or down?"}}],
          {"vi":"Cả ba bước đều đúng và an toàn: cố định tiêu bản, nhìn ngang khi hạ vật kính 4x để tránh vỡ lam kính, rồi nhìn vào thị kính nâng ốc to từ từ để tìm ảnh.","en":"All three steps are correct and safe: clip the slide, watch from the side while lowering the 4x lens, then raise the coarse knob slowly while viewing."},
          {"loai":"day","o":[{"vi":"Kẹp chặt tiêu bản lên bàn kính","en":"Clip the slide onto the stage"},{"vi":"Nhìn ngang hạ vật kính 4x xuống","en":"Look sideways, lower 4x lens gently"},{"vi":"Nhìn thị kính nâng ốc to chậm","en":"Look in eyepiece, raise coarse knob"}],"alt":{"vi":"Dãy ba bước soi kính hiển vi: kẹp cố định tiêu bản lên bàn kính, nhìn ngang hạ vật kính 4x sát mẫu, nhìn thị kính nâng ốc to thật chậm.","en":"Three microscope steps: clip the slide onto the stage, look sideways and lower 4x lens near slide, look in eyepiece and raise coarse knob slowly."}})
      ]
    },
    {
      id: "vatly6-hb-bau-troi", title: {"vi":"Vật lí 6 · Hai bước: Mặt Trời, Mặt Trăng và sao","en":"Physics 6 · Two steps: Sun, Moon and stars"}, goal: GOAL,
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
        q("p6-mn-light-tt3", "p6-moon", 1,
          {"vi":"Vào một đêm Trăng tròn, Mặt Trăng bỗng tối dần rồi chuyển màu đỏ sẫm do xảy ra nguyệt thực. Lúc đó ba thiên thể xếp theo thứ tự nào trên gần như một đường thẳng?","en":"On a full Moon night, the Moon darkens and turns reddish during a lunar eclipse. In what order are the three bodies lined up?"},
          {"vi":"Mặt Trời, Trái Đất, Mặt Trăng","en":"Sun, Earth, Moon"},
          [{"vi":"Mặt Trời, Mặt Trăng, Trái Đất","en":"Sun, Moon, Earth","loi":{"vi":"Khi Mặt Trăng nằm giữa Mặt Trời và Trái Đất, bóng Mặt Trăng rơi lên Trái Đất tạo nhật thực, không phải nguyệt thực.","en":"With the Moon in the middle, its shadow falls on Earth to cause a solar eclipse, not a lunar eclipse."}},
            {"vi":"Trái Đất, Mặt Trời, Mặt Trăng","en":"Earth, Sun, Moon","loi":{"vi":"Mặt Trời nằm ở trung tâm Hệ Mặt Trời và cách ta rất xa; liệu Mặt Trời có thể xen vào giữa Trái Đất và Mặt Trăng không?","en":"Can the Sun ever sit between Earth and the Moon?"}},
            {"vi":"Mặt Trăng, Mặt Trời, Trái Đất","en":"Moon, Sun, Earth","loi":{"vi":"Kiểm tra xem thiên thể nào phải đứng giữa để chắn ánh nắng chiếu tới Mặt Trăng tạo bóng lên nó.","en":"Check which body must stand in the middle to block sunlight from reaching the Moon."}}],
          {"vi":"Nguyệt thực xảy ra vào đêm Trăng tròn khi Trái Đất nằm giữa Mặt Trời và Mặt Trăng, làm bóng Trái Đất che khuất Mặt Trăng.","en":"A lunar eclipse happens at full Moon when Earth sits between the Sun and the Moon, casting Earth's shadow onto the Moon."}),
        q("p6-mn-light-tt4", "p6-moon", 3,
          {"vi":"Ngọc nói: nửa Mặt Trăng luôn quay đi khỏi Trái Đất lúc nào cũng chìm trong bóng tối suốt cả tháng. Ngọc nói đúng hay sai?","en":"Ngoc says that the side of the Moon facing away from Earth stays in darkness all month long. Is Ngoc right or wrong?"},
          {"vi":"Sai, vì nửa đó vẫn được Mặt Trời chiếu sáng, như lúc Không Trăng","en":"Wrong, because that side still receives sunlight, such as at new Moon"},
          [{"vi":"Đúng, vì từ Trái Đất ta không bao giờ nhìn thấy nửa đó sáng","en":"Right, because from Earth we never see that side lit up","loi":{"vi":"Ta không nhìn thấy nửa kia từ Trái Đất không có nghĩa là Mặt Trời không chiếu tới nó.","en":"Not seeing that side from Earth does not mean the Sun cannot shine on it."}},
            {"vi":"Đúng, vì ánh sáng Mặt Trời chỉ chiếu được tới nửa quay về Trái Đất","en":"Right, because sunlight only reaches the side facing Earth","loi":{"vi":"Mặt Trăng quay quanh Trái Đất: khi Mặt Trăng ở giữa Trái Đất và Mặt Trời, nửa nào hướng về Mặt Trời?","en":"When the Moon is between Earth and the Sun, which half faces the Sun?"}},
            {"vi":"Sai, vì nửa đó tự phát ra ánh sáng yếu vào ban đêm","en":"Wrong, because that side gives off its own faint light at night","loi":{"vi":"Nhớ lại bản chất ánh sáng của Mặt Trăng: nó tự phát sáng hay chỉ phản chiếu ánh sáng Mặt Trời?","en":"Recall how the Moon shines: does it emit its own light or reflect sunlight?"}}],
          {"vi":"Ngọc nói sai. Nửa Mặt Trăng hướng về Mặt Trời luôn được chiếu sáng; vào ngày Không Trăng, chính nửa quay đi khỏi Trái Đất đang sáng rực dưới ánh nắng.","en":"Ngoc is wrong. Whichever half faces the Sun is lit; at new Moon, the far side facing away from Earth is fully sunlit."}),
        q("p6-mn-phases-tt3", "p6-moon", 0,
          {"vi":"Lúc 5 giờ 30 phút sáng nay ở Việt Nam, con cùng người lớn nhìn về hướng nam và thấy bán nguyệt sáng bên trái. Lấy một Tuần Trăng dài 29,5 ngày, đêm Trăng tròn đã qua cách đây khoảng mấy ngày?","en":"At 5:30 this morning in Vietnam, you face south with an adult and see a half Moon lit on the left. Taking one lunar cycle as 29.5 days, roughly how many days ago was the full Moon?"},
          {"vi":"Khoảng 7 ngày","en":"About 7 days"},
          [{"vi":"Khoảng 15 ngày","en":"About 15 days","loi":{"vi":"15 ngày là nửa Tuần Trăng, tức khoảng cách từ Không Trăng đến Trăng tròn chứ không phải đến bán nguyệt.","en":"15 days is half a lunar cycle, the span from new Moon to full Moon rather than to a quarter Moon."}},
            {"vi":"Khoảng 22 ngày","en":"About 22 days","loi":{"vi":"22 ngày là khoảng thời gian tính từ ngày Không Trăng đầu tháng đến bán nguyệt cuối tháng, không phải từ Trăng tròn.","en":"22 days is the span from new Moon to last quarter, not from full Moon."}},
            {"vi":"Khoảng 29 ngày","en":"About 29 days","loi":{"vi":"29 ngày gần trọn một Tuần Trăng từ Trăng tròn lần trước tới Trăng tròn lần sau.","en":"29 days is almost a full cycle from one full Moon to the next."}}],
          {"vi":"Bán nguyệt sáng bên trái là bán nguyệt cuối tháng, xảy ra sau Trăng tròn khoảng một phần tư Tuần Trăng: 29,5 : 4 ≈ 7 ngày.","en":"A left-lit half Moon is last quarter, coming about one quarter of a lunar cycle after full Moon: 29.5 ÷ 4 ≈ 7 days."}),
        q("p6-mn-phases-tt4", "p6-moon", 2,
          {"vi":"Bảng ghi kết quả ngắm Trăng khi quay mặt về hướng nam từ Việt Nam trong bốn đêm khác nhau của cùng tháng âm lịch. Đêm nào Mặt Trăng đã bước sang nửa cuối tháng và đang khuyết dần?","en":"The table logs Moon observations facing south from Vietnam on four nights in the same lunar month. On which night is the Moon in the second half of the month and waning?"},
          {"vi":"Đêm 4","en":"Night 4"},
          [{"vi":"Đêm 1","en":"Night 1","loi":{"vi":"Khi nhìn về hướng nam ở Việt Nam, phần sáng nằm bên phải ứng với nửa đầu hay nửa cuối tháng âm lịch?","en":"Facing south in Vietnam, does the lit part on the right mean the first half or second half of the lunar month?"}},
            {"vi":"Đêm 2","en":"Night 2","loi":{"vi":"Bán nguyệt sáng bên phải xuất hiện trước rằm hay sau rằm?","en":"Does a right-lit half Moon appear before or after the full Moon?"}},
            {"vi":"Đêm 3","en":"Night 3","loi":{"vi":"Dù sáng tới 85%, hãy xem phần sáng vẫn đang ở bên nào để biết Trăng đang tròn dần hay khuyết dần.","en":"Even at 85% lit, check which side is bright to tell whether the Moon is waxing or waning."}}],
          {"vi":"Nhìn về hướng nam ở Việt Nam, nửa đầu tháng (tròn dần) sáng bên phải, còn nửa cuối tháng (khuyết dần) sáng bên trái. Chỉ Đêm 4 sáng bên trái.","en":"Facing south in Vietnam, the waxing first half is lit on the right and the waning second half is lit on the left. Only Night 4 is lit on the left."},
          {"loai":"bang","cot":[{"vi":"Đêm","en":"Night"},{"vi":"Mức sáng","en":"Lit"},{"vi":"Bên sáng","en":"Side"}],"hang":[[{"vi":"Đêm 1","en":"Night 1"},"25%",{"vi":"Phải","en":"Right"}],[{"vi":"Đêm 2","en":"Night 2"},"50%",{"vi":"Phải","en":"Right"}],[{"vi":"Đêm 3","en":"Night 3"},"85%",{"vi":"Phải","en":"Right"}],[{"vi":"Đêm 4","en":"Night 4"},"60%",{"vi":"Trái","en":"Left"}]],"alt":{"vi":"Bảng bốn đêm ngắm Trăng: Đêm 1 sáng 25% bên phải, Đêm 2 sáng 50% bên phải, Đêm 3 sáng 85% bên phải, Đêm 4 sáng 60% bên trái.","en":"Table of four Moon nights: Night 1 25% right, Night 2 50% right, Night 3 85% right, Night 4 60% left."}}),
        q("p6-mn-apply-tt3", "p6-moon", 2,
          {"vi":"Trong phòng tối, con làm mô hình pha Mặt Trăng với đèn bàn làm Mặt Trời, đầu con làm Trái Đất và quả bóng cầm tay làm Mặt Trăng. Muốn thấy pha Trăng tròn mà không bị bóng đầu che, con đứng thế nào?","en":"In a dark room, a lamp represents the Sun, your head is Earth and a ball in your hand is the Moon. How should you stand to see a full Moon without your head shadowing the ball?"},
          {"vi":"Quay lưng về phía đèn, giơ quả bóng trước mặt cao hơn đầu một chút","en":"Face away from the lamp, holding the ball slightly above head height in front"},
          [{"vi":"Quay mặt thẳng về phía đèn, giơ quả bóng ngang tầm mắt","en":"Face the lamp directly, holding the ball at eye level","loi":{"vi":"Khi quả bóng ở giữa mắt và đèn, nửa tối của bóng quay về mắt ta; hơn nữa không nhìn thẳng vào bóng đèn sáng.","en":"With the ball between you and the lamp, its dark side faces you; also avoid staring directly at a bright lamp."}},
            {"vi":"Đứng ngang với đèn, giơ quả bóng sang một bên tay phải","en":"Stand sideways to the lamp, holding the ball out to your right","loi":{"vi":"Khi quả bóng nằm ngang vuông góc với hướng đèn, con chỉ thấy một nửa quả bóng sáng (bán nguyệt).","en":"With the ball held at a right angle to the lamp, you see only half of it lit, like a quarter Moon."}},
            {"vi":"Quay lưng về phía đèn, hạ quả bóng thấp ngang ngực để đầu che kín đèn","en":"Face away from the lamp, holding the ball at chest height inside your shadow","loi":{"vi":"Nếu để đầu chắn mất ánh đèn chiếu vào quả bóng thì đó là mô phỏng nguyệt thực chứ không phải Trăng tròn sáng đủ.","en":"Blocking the lamp with your head models a lunar eclipse rather than a fully lit full Moon."}}],
          {"vi":"Để thấy cả mặt quả bóng sáng như Trăng tròn, đầu (Trái Đất) phải ở giữa đèn và bóng; giơ bóng cao hơn đầu một chút giúp ánh đèn chiếu trọn mặt bóng.","en":"To see the whole face lit like a full Moon, your head (Earth) sits between lamp and ball; raising the ball slightly clears your head's shadow."}),
        q("p6-mn-apply-tt4", "p6-moon", 0,
          {"vi":"Đêm rằm (ngày 15) tháng Tám âm lịch là Trăng tròn. Lấy một Tuần Trăng 29,5 ngày, nếu câu lạc bộ muốn ngắm bán nguyệt sáng bên phải của tháng Chín âm lịch thì nên hẹn vào khoảng ngày nào?","en":"The 15th of the 8th lunar month is a full Moon. Taking a lunar cycle as 29.5 days, around which date should a club meet to view the right-lit half Moon of the 9th lunar month?"},
          {"vi":"Khoảng mùng 7 hoặc mùng 8 tháng Chín âm lịch","en":"Around the 7th or 8th of the 9th lunar month"},
          [{"vi":"Khoảng ngày 22 tháng Tám âm lịch","en":"Around the 22nd of the 8th lunar month","loi":{"vi":"Ngày 22 tháng Tám là khoảng một tuần sau rằm tháng Tám, lúc đó là bán nguyệt sáng bên trái của tháng Tám.","en":"The 22nd of the 8th month is a week after full Moon, giving the left-lit half Moon of the 8th month."}},
            {"vi":"Khoảng mùng 1 tháng Chín âm lịch","en":"Around the 1st of the 9th lunar month","loi":{"vi":"Mùng 1 đầu tháng âm lịch là pha Không Trăng, nửa sáng quay về phía Mặt Trời.","en":"The 1st of a lunar month is the new Moon, when the lit side faces away from Earth."}},
            {"vi":"Khoảng ngày 22 tháng Chín âm lịch","en":"Around the 22nd of the 9th lunar month","loi":{"vi":"Ngày 22 tháng Chín đã qua rằm tháng Chín nên phần sáng lúc ấy chuyển sang bên trái.","en":"The 22nd of the 9th month is past the 9th full Moon, so the lit side has switched to the left."}}],
          {"vi":"Mùng 1 tháng Chín âm lịch là Không Trăng. Sau đó khoảng một phần tư Tuần Trăng (khoảng 7 ngày), tức mùng 7–8 tháng Chín, sẽ xuất hiện bán nguyệt sáng bên phải.","en":"The 1st of the 9th lunar month is new Moon. Roughly a quarter cycle (about 7 days) later, on the 7th or 8th, comes the right-lit first-quarter Moon."}),
        q("p6-em-ratio-tt3", "p6-earth-moon-scale", 3,
          {"vi":"Nhóm học sinh chọn một viên bi đường kính 2,7 cm làm Mặt Trăng. Lấy Mặt Trăng rộng bằng 0,27 lần Trái Đất và cách Trái Đất 30 lần bề rộng Trái Đất. Quả cầu Trái Đất rộng bao nhiêu và đặt cách viên bi bao xa?","en":"Students pick a 2.7 cm marble as the Moon. Taking the Moon's width as 0.27 times Earth's and the distance as 30 times Earth's width, how wide should the Earth ball be and how far away?"},
          {"vi":"Rộng 10 cm, cách 3 m","en":"10 cm wide, 3 m apart"},
          [{"vi":"Rộng 10 cm, cách 81 cm","en":"10 cm wide, 81 cm apart","loi":{"vi":"Khoảng cách gấp 30 lần bề rộng quả cầu Trái Đất chứ không phải 30 lần viên bi Mặt Trăng.","en":"The separation is 30 times Earth's diameter, not 30 times the Moon marble's diameter."}},
            {"vi":"Rộng 7,3 cm, cách 3 m","en":"7.3 cm wide, 3 m apart","loi":{"vi":"Biết Mặt Trăng bằng 0,27 lần Trái Đất thì tìm cỡ Trái Đất bằng phép chia cho 0,27.","en":"Since the Moon is 0.27 times Earth's width, find Earth's width by dividing by 0.27."}},
            {"vi":"Rộng 10 cm, cách 30 m","en":"10 cm wide, 30 m apart","loi":{"vi":"Kiểm tra lại bước đổi đơn vị từ xăng-ti-mét sang mét sau khi nhân 10 cm với 30.","en":"Recheck converting centimetres into metres after multiplying 10 cm by 30."}}],
          {"vi":"Đường kính Trái Đất là 2,7 : 0,27 = 10 cm. Khoảng cách đúng tỉ lệ là 10 · 30 = 300 cm = 3 m.","en":"Earth's diameter is 2.7 ÷ 0.27 = 10 cm. The scaled distance is 10 · 30 = 300 cm = 3 m."}),
        q("p6-em-ratio-tt4", "p6-earth-moon-scale", 1,
          {"vi":"Lớp muốn bày mô hình Trái Đất – Mặt Trăng dọc bức tường dài 4,5 m, đúng tỉ lệ khoảng cách gấp 30 lần bề rộng Trái Đất. Phương án nào trong bảng vừa bức tường vừa đúng tỉ lệ?","en":"A class wants to display an Earth–Moon model along a 4.5 m wall with distance 30 times Earth's width. Which plan in the table fits the wall and keeps the right scale?"},
          {"vi":"Mẫu A","en":"Plan A"},
          [{"vi":"Mẫu B","en":"Plan B","loi":{"vi":"Phương án này đúng tỉ lệ 30 lần, nhưng so sánh 6 m với chiều dài bức tường 4,5 m xem có bày vừa không.","en":"This plan keeps the 30-times ratio, but check whether 6 m fits inside a 4.5 m wall."}},
            {"vi":"Mẫu C","en":"Plan C","loi":{"vi":"Thử nhân bề rộng Trái Đất 15 cm với 30 rồi đổi sang mét xem có khớp với 3 m không.","en":"Multiply Earth's 15 cm width by 30 and convert to metres to see if it matches 3 m."}},
            {"vi":"Mẫu D","en":"Plan D","loi":{"vi":"Nhân 10 cm với 30 rồi đổi sang mét xem khoảng cách đúng tỉ lệ phải là bao nhiêu.","en":"Multiply 10 cm by 30 and convert to metres to check what the scaled distance should be."}}],
          {"vi":"Mẫu A có 12 cm · 30 = 360 cm = 3,6 m, nhỏ hơn 4,5 m nên vừa bức tường và đúng tỉ lệ. Mẫu B dài quá 4,5 m; mẫu C và D sai tỉ lệ 30 lần.","en":"Plan A gives 12 cm · 30 = 360 cm = 3.6 m, fitting inside 4.5 m at the right scale. Plan B exceeds 4.5 m, and Plans C and D miss the 30-times ratio."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Plan"},{"vi":"Trái Đất","en":"Earth"},{"vi":"Cách nhau","en":"Distance"}],"hang":[[{"vi":"Mẫu A","en":"Plan A"},"12 cm",{"vi":"3,6 m","en":"3.6 m"}],[{"vi":"Mẫu B","en":"Plan B"},"20 cm","6 m"],[{"vi":"Mẫu C","en":"Plan C"},"15 cm","3 m"],[{"vi":"Mẫu D","en":"Plan D"},"10 cm","4 m"]],"alt":{"vi":"Bảng bốn phương án mô hình Trái Đất – Mặt Trăng: Mẫu A 12 cm cách 3,6 m; Mẫu B 20 cm cách 6 m; Mẫu C 15 cm cách 3 m; Mẫu D 10 cm cách 4 m.","en":"Table of four Earth–Moon plans: Plan A 12 cm at 3.6 m; Plan B 20 cm at 6 m; Plan C 15 cm at 3 m; Plan D 10 cm at 4 m."}}),
        q("p6-em-model-tt3", "p6-earth-moon-scale", 1,
          {"vi":"Một bảng trưng bày dài 2,4 m dùng để gắn mô hình Trái Đất – Mặt Trăng đúng tỉ lệ (khoảng cách gấp 30 lần bề rộng Trái Đất). Quả cầu Trái Đất lớn nhất có thể chọn rộng bao nhiêu?","en":"A 2.4 m display board holds a to-scale Earth–Moon model (distance 30 times Earth's width). What is the widest Earth sphere that can fit?"},
          {"vi":"8 cm","en":"8 cm"},
          [{"vi":"80 cm","en":"80 cm","loi":{"vi":"Kiểm tra lại bước đổi 2,4 m sang xăng-ti-mét (1 m = 100 cm) trước khi chia cho 30.","en":"Recheck converting 2.4 m into centimetres (1 m = 100 cm) before dividing by 30."}},
            {"vi":"2,16 cm","en":"2.16 cm","loi":{"vi":"Tỉ số 0,27 dùng để tính cỡ Mặt Trăng theo Trái Đất; muốn tìm cỡ Trái Đất từ khoảng cách thì dùng tỉ số 30.","en":"The 0.27 ratio links the Moon to Earth; to get Earth's width from the distance, use the ratio 30."}},
            {"vi":"12 cm","en":"12 cm","loi":{"vi":"Thử nhân ngược 12 cm với 30 xem cần bảng dài mấy mét, có vượt quá 2,4 m không.","en":"Multiply 12 cm back by 30 to see how long a board it needs and whether it exceeds 2.4 m."}}],
          {"vi":"Đổi 2,4 m = 240 cm. Vì khoảng cách bằng 30 lần bề rộng Trái Đất nên bề rộng lớn nhất là 240 : 30 = 8 cm.","en":"Convert 2.4 m to 240 cm. Since distance is 30 times Earth's width, the largest Earth width is 240 ÷ 30 = 8 cm."}),
        q("p6-em-model-tt4", "p6-earth-moon-scale", 3,
          {"vi":"Bảng ghi số đo của 4 mô hình Trái Đất – Mặt Trăng. Lấy tỉ lệ thật là 0,27 lần cho bề rộng Mặt Trăng và 30 lần cho khoảng cách. Mô hình nào đúng khoảng cách nhưng sai cỡ Mặt Trăng?","en":"The table lists four Earth–Moon models. Taking true ratios as 0.27 for Moon width and 30 for distance, which model has the right distance but the wrong Moon size?"},
          {"vi":"Mẫu 2","en":"No. 2"},
          [{"vi":"Mẫu 1","en":"No. 1","loi":{"vi":"Kiểm tra cả hai tỉ số 0,27 và 30 ở mẫu này xem cỡ Mặt Trăng có bị sai không.","en":"Check both the 0.27 and 30 ratios here to see whether the Moon size is actually wrong."}},
            {"vi":"Mẫu 3","en":"No. 3","loi":{"vi":"Thử nhân 20 cm với 30 để xem khoảng cách 2 m ở mẫu này đúng hay sai tỉ lệ.","en":"Multiply 20 cm by 30 to check whether a 2 m gap matches the distance ratio."}},
            {"vi":"Mẫu 4","en":"No. 4","loi":{"vi":"Mẫu này lệch cả kích thước Mặt Trăng lẫn khoảng cách; đề bài chỉ hỏi mẫu đúng khoảng cách.","en":"This model misses both the Moon size and the distance, whereas the question asks for a right distance."}}],
          {"vi":"Với Trái Đất 10 cm, khoảng cách đúng là 3 m và Mặt Trăng đúng là 2,7 cm. Mẫu 2 giữ đúng khoảng cách 3 m nhưng làm Mặt Trăng to 5 cm là sai cỡ.","en":"For a 10 cm Earth, the right gap is 3 m and the right Moon is 2.7 cm. Model 2 keeps the 3 m gap but makes the Moon 5 cm wide."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"No."},{"vi":"T.Đất","en":"Earth"},{"vi":"M.Trăng","en":"Moon"},{"vi":"Cách","en":"Gap"}],"hang":[[{"vi":"Mẫu 1","en":"No. 1"},"10 cm",{"vi":"2,7 cm","en":"2.7 cm"},"3 m"],[{"vi":"Mẫu 2","en":"No. 2"},"10 cm","5 cm","3 m"],[{"vi":"Mẫu 3","en":"No. 3"},"20 cm",{"vi":"5,4 cm","en":"5.4 cm"},"2 m"],[{"vi":"Mẫu 4","en":"No. 4"},"20 cm","10 cm","2 m"]],"alt":{"vi":"Bảng bốn mô hình: Mẫu 1 (10 cm, 2,7 cm, 3 m); Mẫu 2 (10 cm, 5 cm, 3 m); Mẫu 3 (20 cm, 5,4 cm, 2 m); Mẫu 4 (20 cm, 10 cm, 2 m).","en":"Table of four models: No. 1 (10 cm, 2.7 cm, 3 m); No. 2 (10 cm, 5 cm, 3 m); No. 3 (20 cm, 5.4 cm, 2 m); No. 4 (20 cm, 10 cm, 2 m)."}}),
        q("p6-ss-sun-tt3", "p6-sun-solar-system", 0,
          {"vi":"Vào một buổi sáng nắng, con chỉ nhìn bóng cột cờ trên sân trường (không nhìn Mặt Trời) và thấy bóng ngắn dần từ 8 giờ đến 11 giờ. Nguyên nhân nào gây ra hiện tượng đó?","en":"On a sunny morning, looking only at a flagpole's shadow on the ground (never at the Sun), you see the shadow shorten from 8:00 to 11:00. What causes this?"},
          {"vi":"Trái Đất tự quay làm ta thấy Mặt Trời lên cao dần trên bầu trời","en":"Earth's rotation makes the Sun appear higher in the sky"},
          [{"vi":"Mặt Trời bay quanh Trái Đất và lại gần sân trường hơn vào buổi trưa","en":"The Sun orbits Earth and moves closer to the playground near noon","loi":{"vi":"Nhớ lại chuyển động thật: Mặt Trời quay quanh Trái Đất hay Trái Đất tự quay quanh trục của nó?","en":"Recall the real motion: does the Sun orbit Earth, or does Earth spin on its axis?"}},
            {"vi":"Cột cờ co ngắn lại khi ánh nắng chiếu nóng hơn về buổi trưa","en":"The flagpole shrinks as midday sunlight warms it up","loi":{"vi":"Chiều dài bóng thay đổi theo góc chiếu ánh sáng, không phải do cột cờ đột ngột ngắn đi.","en":"Shadow length changes with the angle of sunlight, not because the flagpole shrinks."}},
            {"vi":"Trái Đất quay quanh Mặt Trời xong nửa vòng trong một buổi sáng","en":"Earth completes half an orbit around the Sun in a single morning","loi":{"vi":"Trái Đất quay quanh Mặt Trời một vòng mất cả một năm, không phải chỉ trong vài giờ buổi sáng.","en":"Earth takes a full year to orbit the Sun, not just a few morning hours."}}],
          {"vi":"Trái Đất tự quay từ tây sang đông làm ta thấy Mặt Trời mọc ở phía đông rồi lên cao dần đến trưa, khiến bóng cột cờ ngắn dần.","en":"Earth rotates from west to east, making the Sun appear to climb higher towards noon and shortening the flagpole's shadow."}),
        q("p6-ss-sun-tt4", "p6-sun-solar-system", 2,
          {"vi":"Lan nói: ta thấy Mặt Trời mọc ở phía đông và lặn ở phía tây hằng ngày là do Trái Đất tự quay quanh trục từ tây sang đông, không phải do Mặt Trời bay quanh Trái Đất. Lan nói đúng hay sai?","en":"Lan says we see the Sun rise in the east and set in the west each day because Earth spins from west to east, not because the Sun orbits Earth. Is Lan right or wrong?"},
          {"vi":"Đúng, vì Trái Đất tự quay từ tây sang đông hết khoảng 24 giờ một vòng","en":"Right, because Earth rotates west to east once roughly every 24 hours"},
          [{"vi":"Sai, vì Trái Đất quay từ đông sang tây nên Mặt Trời mọc phía đông","en":"Wrong, because Earth rotates east to west for the Sun to rise in the east","loi":{"vi":"Thử tưởng tượng ngồi trên ghế xoay quay sang trái: đồ vật quanh phòng trông như trôi ngược về bên phải.","en":"Imagine spinning on a chair to your left: objects around the room appear to sweep past to your right."}},
            {"vi":"Sai, vì hiện tượng ngày đêm là do Mặt Trời chuyển động quanh Trái Đất","en":"Wrong, because day and night happen as the Sun moves around Earth","loi":{"vi":"Chuyển động của Mặt Trời trên bầu trời chỉ là chuyển động nhìn thấy do chính Trái Đất tự quay.","en":"The Sun's path across the sky is only an apparent motion caused by Earth spinning."}},
            {"vi":"Đúng, nhưng mỗi vòng tự quay của Trái Đất phải mất trọn một tháng","en":"Right, except one rotation of Earth takes a full month","loi":{"vi":"Kiểm tra lại chu kì tự quay của Trái Đất: một ngày đêm dài khoảng bao nhiêu giờ?","en":"Recheck Earth's rotation period: roughly how many hours make one day and night?"}}],
          {"vi":"Lan nói đúng. Trái Đất tự quay quanh trục từ tây sang đông mỗi vòng khoảng 24 giờ nên người trên Trái Đất thấy Mặt Trời mọc phía đông, lặn phía tây.","en":"Lan is right. Earth spins from west to east in about 24 hours, so observers see the Sun rise in the east and set in the west."}),
        q("p6-ss-system-tt3", "p6-sun-solar-system", 2,
          {"vi":"Lấy 1 đơn vị thiên văn (AU) bằng 150 triệu km. Thổ tinh cách Mặt Trời khoảng 1 425 triệu km. Khoảng cách đó bằng bao nhiêu đơn vị thiên văn?","en":"Take 1 astronomical unit (AU) as 150 million km. Saturn lies about 1 425 million km from the Sun. How many astronomical units is this?"},
          {"vi":"9,5 AU","en":"9.5 AU"},
          [{"vi":"0,95 AU","en":"0.95 AU","loi":{"vi":"Thổ tinh ở xa Mặt Trời hơn Trái Đất rất nhiều nên khoảng cách phải lớn hơn 1 AU nhiều lần.","en":"Saturn is much further from the Sun than Earth, so its distance must be far greater than 1 AU."}},
            {"vi":"19 AU","en":"19 AU","loi":{"vi":"Thử nhân ngược 19 với 150 triệu km xem có khớp với 1 425 triệu km hay vượt gấp đôi.","en":"Multiply 19 back by 150 million km to see if it matches 1 425 million km or is twice as big."}},
            {"vi":"95 AU","en":"95 AU","loi":{"vi":"Kiểm tra lại vị trí dấu phẩy thập phân khi chia 1 425 cho 150.","en":"Recheck the decimal point when dividing 1 425 by 150."}}],
          {"vi":"Mỗi 1 AU bằng 150 triệu km, nên khoảng cách của Thổ tinh tính theo AU là 1 425 : 150 = 9,5 AU.","en":"Since 1 AU equals 150 million km, Saturn's distance in AU is 1 425 ÷ 150 = 9.5 AU."}),
        q("p6-ss-system-tt4", "p6-sun-solar-system", 0,
          {"vi":"Hành tinh càng xa Mặt Trời thì thời gian đi hết một vòng (một năm của nó) càng dài. Dựa vào bảng, hành tinh nào có một năm dài hơn Trái Đất nhưng ngắn hơn Mộc tinh?","en":"The further a planet is from the Sun, the longer its year. Using the table, which planet has a year longer than Earth's but shorter than Jupiter's?"},
          {"vi":"Hoả tinh","en":"Mars"},
          [{"vi":"Thuỷ tinh","en":"Mercury","loi":{"vi":"Trái Đất cách Mặt Trời 1 AU; hành tinh có khoảng cách nhỏ hơn 1 AU thì một năm ngắn hơn Trái Đất.","en":"Earth is 1 AU from the Sun; a planet closer than 1 AU has a shorter year than Earth."}},
            {"vi":"Kim tinh","en":"Venus","loi":{"vi":"So sánh 0,7 AU với khoảng cách 1 AU của Trái Đất xem hành tinh này ở gần hơn hay xa hơn.","en":"Compare 0.7 AU with Earth's 1 AU to see whether this planet is closer or further."}},
            {"vi":"Thổ tinh","en":"Saturn","loi":{"vi":"Mộc tinh ở khoảng 5,2 AU; hành tinh ở 9,5 AU còn xa hơn cả Mộc tinh nên một năm dài hơn.","en":"Jupiter sits around 5.2 AU, so a planet at 9.5 AU is even further out than Jupiter."}}],
          {"vi":"Trái Đất cách Mặt Trời 1 AU, Mộc tinh khoảng 5,2 AU. Trong bảng, chỉ Hoả tinh (1,5 AU) nằm giữa 1 AU và 5,2 AU nên có một năm dài hơn Trái Đất và ngắn hơn Mộc tinh.","en":"Earth is at 1 AU and Jupiter around 5.2 AU. In the table, only Mars (1.5 AU) lies between them, giving a year longer than Earth's and shorter than Jupiter's."},
          {"loai":"bang","cot":[{"vi":"Hành tinh","en":"Planet"},{"vi":"Cách M.Trời","en":"Distance"}],"hang":[[{"vi":"Thuỷ tinh","en":"Mercury"},{"vi":"0,4 AU","en":"0.4 AU"}],[{"vi":"Kim tinh","en":"Venus"},{"vi":"0,7 AU","en":"0.7 AU"}],[{"vi":"Hoả tinh","en":"Mars"},{"vi":"1,5 AU","en":"1.5 AU"}],[{"vi":"Thổ tinh","en":"Saturn"},{"vi":"9,5 AU","en":"9.5 AU"}]],"alt":{"vi":"Bảng khoảng cách tới Mặt Trời: Thuỷ tinh 0,4 AU, Kim tinh 0,7 AU, Hoả tinh 1,5 AU, Thổ tinh 9,5 AU.","en":"Table of distances from the Sun: Mercury 0.4 AU, Venus 0.7 AU, Mars 1.5 AU, Saturn 9.5 AU."}}),
        q("p6-sn-find-tt3", "p6-star-north", 3,
          {"vi":"Buổi tối đi cắm trại cùng người lớn ở bãi đất thoáng, con đứng sao cho sao Bắc Cực nằm ngay bên tay phải của con. Con đang quay mặt về hướng nào?","en":"Camping at night with an adult in an open field, you stand so the North Star is directly to your right. Which direction are you facing?"},
          {"vi":"Hướng tây","en":"West"},
          [{"vi":"Hướng đông","en":"East","loi":{"vi":"Thử đứng quay mặt về hướng bắc rồi xoay người từng góc vuông: nếu quay mặt về đông thì hướng bắc nằm bên tay nào?","en":"Imagine facing north and turning a quarter turn: if you face east, which side is north on?"}},
            {"vi":"Hướng nam","en":"South","loi":{"vi":"Nếu con quay mặt về hướng nam thì sao Bắc Cực sẽ ở ngay sau lưng chứ không phải bên tay phải.","en":"If you face south, the North Star sits directly behind your back rather than to your right."}},
            {"vi":"Hướng bắc","en":"North","loi":{"vi":"Khi quay mặt về hướng bắc, sao Bắc Cực nằm ngay trước mặt con.","en":"When you face north, the North Star is straight ahead of you."}}],
          {"vi":"Sao Bắc Cực chỉ hướng bắc. Khi hướng bắc ở bên tay phải, hướng nam ở bên tay trái, hướng đông sau lưng và trước mặt con là hướng tây.","en":"The North Star marks north. With north on your right, south is on your left, east is behind you and you are facing west."}),
        q("p6-sn-find-tt4", "p6-star-north", 1,
          {"vi":"Buổi tối cùng người lớn ngắm sao ở bãi thoáng, Huy tìm sao Bắc Cực theo ba bước bên dưới nhưng không gặp đúng sao. Huy đã làm sai ở bước nào?","en":"Stargazing with an adult in an open field, Huy tries to find the North Star using the steps below but misses it. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Thử nghĩ đứng ở chỗ có đèn sáng hay cây che thì có dễ thấy sao hơn không.","en":"Would bright lights or trees make the stars easier to see?"}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Thử nhớ hai sao chỉ đường nằm ở chòm sao nào.","en":"Which star group holds the two pointer stars?"}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Thử vẽ cái gáo ra giấy rồi đánh dấu chỗ sao Bắc Cực, xem nó xa cái gáo tới đâu.","en":"Draw the dipper on paper and mark the North Star. How far from the dipper is it?"}}],
          {"vi":"Từ hai sao ở mép ngoài thân gáo, cần kéo dài thêm khoảng 5 lần khoảng cách giữa chúng mới gặp sao Bắc Cực, chứ không phải 2 lần.","en":"From the two outer bowl stars, you must extend the line about 5 times their separation to reach the North Star, not twice."},
          {"loai":"day","o":[{"vi":"Ra bãi thoáng cùng người lớn","en":"Go to open field with adult"},{"vi":"Tìm bảy sao hình cái gáo","en":"Find seven stars of Big Dipper"},{"vi":"Nối hai sao mép gáo 2 lần","en":"Extend two outer bowl stars twice"}],"alt":{"vi":"Dãy ba bước tìm sao Bắc Cực: ra bãi thoáng cùng người lớn, tìm bảy sao hình cái gáo, kéo dài hai sao mép gáo 2 lần.","en":"Three steps to find the North Star: go to open field with adult, find seven stars of Big Dipper, extend two outer bowl stars twice."}}),
        q("p6-sn-height-tt3", "p6-star-north", 1,
          {"vi":"Duỗi thẳng tay đo độ cao sao Bắc Cực (mỗi nắm tay khoảng 10°), một người đi xa đo được 3 nắm tay ở nơi A và 1 nắm tay ở nơi B. Nhận xét nào đúng về hai nơi này?","en":"Measuring the North Star with an outstretched fist (about 10° per fist), a traveller gets 3 fists at place A and 1 fist at place B. Which statement is correct?"},
          {"vi":"Nơi A ở phía bắc hơn nơi B, chênh khoảng 20° vĩ độ","en":"Place A is further north than B by about 20° of latitude"},
          [{"vi":"Nơi B ở phía bắc hơn nơi A, chênh khoảng 20° vĩ độ","en":"Place B is further north than A by about 20° of latitude","loi":{"vi":"Càng đi về phía bắc (vĩ độ bắc càng lớn), sao Bắc Cực nằm càng cao hay càng thấp trên chân trời?","en":"As you travel further north (higher north latitude), does the North Star sit higher or lower?"}},
            {"vi":"Nơi A ở phía bắc hơn nơi B, chênh khoảng 40° vĩ độ","en":"Place A is further north than B by about 40° of latitude","loi":{"vi":"Muốn tìm độ chênh giữa 3 nắm tay và 1 nắm tay, cần tính hiệu chứ không cộng lại.","en":"To find the difference between 3 fists and 1 fist, subtract rather than adding them."}},
            {"vi":"Hai nơi có cùng vĩ độ nhưng đo ở hai giờ khác nhau","en":"Both places share the same latitude, just measured at different hours","loi":{"vi":"Sao Bắc Cực gần như đứng yên suốt đêm nên giờ đo không làm độ cao của nó thay đổi nhiều như vậy.","en":"The North Star stays nearly fixed all night, so the hour does not change its altitude like that."}}],
          {"vi":"Độ cao góc sao Bắc Cực gần bằng vĩ độ bắc: nơi A khoảng 30° bắc, nơi B khoảng 10° bắc. Vậy A ở phía bắc hơn B khoảng 30° − 10° = 20°.","en":"The North Star's altitude roughly equals north latitude: A is near 30° N and B near 10° N, so A is about 20° further north."}),
        q("p6-sn-height-tt4", "p6-star-north", 3,
          {"vi":"Biểu đồ ghi độ cao góc của sao Bắc Cực tại bốn thành phố ở bắc bán cầu. Lấy mỗi nắm tay duỗi thẳng che khoảng 10°. Thành phố nào ở xa xích đạo nhất và cao hơn nơi M mấy nắm tay?","en":"The chart shows the North Star's altitude at four northern cities. Taking one outstretched fist as 10°, which city is farthest from the equator and how many fists higher than M?"},
          {"vi":"Nơi Q, cao hơn 3 nắm tay","en":"City Q, 3 fists higher"},
          [{"vi":"Nơi Q, cao hơn 4 nắm tay","en":"City Q, 4 fists higher","loi":{"vi":"4 nắm tay là độ cao của nơi Q tính từ chân trời; đề hỏi cao hơn nơi M bao nhiêu nắm tay.","en":"4 fists is Q's height above the horizon; the question asks how many fists higher it is than M."}},
            {"vi":"Nơi M, cao hơn 3 nắm tay","en":"City M, 3 fists higher","loi":{"vi":"Càng xa xích đạo về phía bắc thì vĩ độ càng lớn và sao Bắc Cực càng lên cao.","en":"Farther north from the equator means a larger latitude and a higher North Star."}},
            {"vi":"Nơi P, cao hơn 2 nắm tay","en":"City P, 2 fists higher","loi":{"vi":"So sánh chiều cao cột của cả bốn thành phố xem thành phố nào có độ cao lớn nhất.","en":"Compare all four bars to see which city has the greatest altitude."}}],
          {"vi":"Nơi Q có độ cao 40° lớn nhất nên ở xa xích đạo nhất. Chênh lệch với nơi M là 40° − 10° = 30°, tương ứng 30 : 10 = 3 nắm tay.","en":"City Q has the highest altitude (40°), so it is farthest from the equator. The difference from M is 40° − 10° = 30°, or 3 fists."},
          {"loai":"cot","donVi":{"vi":"độ","en":"°"},"vach":10,"cot":[{"so":10,"nhan":{"vi":"Nơi M","en":"M"}},{"so":20,"nhan":{"vi":"Nơi N","en":"N"}},{"so":30,"nhan":{"vi":"Nơi P","en":"P"}},{"so":40,"nhan":{"vi":"Nơi Q","en":"Q"}}],"alt":{"vi":"Biểu đồ cột độ cao góc sao Bắc Cực: Nơi M 10 độ, Nơi N 20 độ, Nơi P 30 độ, Nơi Q 40 độ.","en":"Bar chart of North Star altitude: M 10°, N 20°, P 30°, Q 40°."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { vatly6: KL.vatly6HaiBuoc1Drills };
})(typeof window === 'undefined' ? globalThis : window);

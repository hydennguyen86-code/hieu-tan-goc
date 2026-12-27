/* Bộ luyện Tự nhiên và Xã hội 3 xét kết luận và chọn cách thử, phần 1: 27 kĩ năng, mỗi kĩ năng 2 câu (tt7: kết luận này có đứng vững không; tt8: chọn cách tìm hiểu đúng).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh3-vatly7-uoc-luong.test.js.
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
  var GOAL = { vi: 'Con chưa cần tính hết. Hãy nghĩ xem kết quả có hợp lí không, hoặc cách làm nào đúng.', en: 'You need not work everything out. Decide if a result is reasonable, or which method is right.' };

  KL.tnxh3UocLuong1Drills = [
    {
      id: "tnxh3-ul-cay-con-vat", title: {"vi":"TNXH 3 · Xét kết luận, chọn cách thử: cây và con vật","en":"Science 3 · Check a claim, choose a test: plants and animals"}, goal: GOAL,
      levels: [
        lv("s3-pp-parts", "Chức năng của rễ, thân, lá, hoa, quả, hạt", "Jobs of roots, stem, leaves, flowers, fruit and seeds"),
        lv("s3-pp-needs", "Nhu cầu nước, ánh sáng và chất khoáng của cây", "Plants needs for water, light and minerals"),
        lv("s3-pp-care", "Chăm sóc cây trồng và tưới nước vừa đủ", "Caring for plants and watering properly"),
        lv("s3-ap-cover", "Lớp bao phủ cơ thể của các loài động vật", "Body coverings of different animals"),
        lv("s3-ap-move", "Cơ quan di chuyển: chân, cánh, vây của động vật", "Body parts for moving: legs, wings and fins"),
        lv("s3-ap-apply", "So sánh cây với con vật và thích nghi môi trường", "Comparing plants with animals and adaptation")
      ],
      questions: [
        q("s3-pp-parts-tt7", "s3-plant-parts", 1,
          {"vi":"Nhìn sơ đồ đường đi của nước trong cây. Minh nói nếu thân cây bị cắt đứt ngang thì lá trên ngọn sẽ thiếu nước dù rễ vẫn còn nguyên. Minh nói đúng hay sai?","en":"Look at how water moves in a plant. Minh says if the stem is cut across, top leaves will lack water even with intact roots. Is Minh right or wrong?"},
          {"vi":"Đúng, vì thân là đường dẫn nước từ rễ lên tới lá","en":"Right, because the stem carries water from roots to leaves"},
          [{"vi":"Sai, vì lá tự hút trực tiếp nước từ dưới đất lên","en":"Wrong, because leaves pull water straight from the soil","loi":{"vi":"Lá ở trên cao không chạm đất. Hãy lần lại mũi tên trong sơ đồ xem nước vào cây từ đâu.","en":"Leaves are up high, away from soil. Follow the arrows to see where water enters."}},
            {"vi":"Sai, vì chỉ cần rễ còn nguyên là lá vẫn đủ nước","en":"Wrong, because intact roots alone keep the leaves watered","loi":{"vi":"Rễ hút được nước nhưng nước cần có đường đi lên ngọn. Hãy xem bộ phận nối rễ với lá.","en":"Roots absorb water, but it still needs a path upwards. Check what links roots and leaves."}},
            {"vi":"Đúng, vì thân giữ nước cho cây như một bình chứa","en":"Right, because the stem stores water for the plant like a tank","loi":{"vi":"Nếu thân chỉ chứa sẵn nước thì khi rễ gãy cây có héo không? Lần theo các mũi tên lần nữa.","en":"If the stem only stored water, would a plant wilt when its roots break? Follow the arrows again."}}],
          {"vi":"Rễ hút nước từ đất rồi nhờ thân dẫn lên lá. Nếu thân bị cắt đứt, nước không lên được lá nên Minh nói đúng.","en":"Roots absorb water and the stem carries it up to the leaves. If the stem is cut, water cannot reach the leaves, so Minh is right."},
          {"loai":"day","o":[{"vi":"1. Nước trong đất","en":"1. Water in soil"},{"vi":"2. Rễ hút nước","en":"2. Roots absorb water"},{"vi":"3. Thân dẫn lên","en":"3. Stem carries up"},{"vi":"4. Lá nhận nước","en":"4. Leaves get water"}],"alt":{"vi":"Sơ đồ 4 ô nối mũi tên: Nước trong đất, Rễ hút nước, Thân dẫn lên, Lá nhận nước.","en":"4-box flow: Water in soil, Roots absorb water, Stem carries up, Leaves get water."}}),
        q("s3-pp-parts-tt8", "s3-plant-parts", 3,
          {"vi":"Bé muốn tự kiểm tra xem thân cọng cần tây có dẫn nước lên lá hay không. Cách thử nào dưới đây cho thấy rõ nhất?","en":"You want to check if a celery stem carries water up to its leaves. Which test shows this most clearly?"},
          {"vi":"Cắm một cọng vào nước pha màu thực phẩm, một cọng vào nước lã","en":"Put one stalk in coloured water and one in plain water"},
          [{"vi":"Đặt cả hai cọng lên bàn khô rồi xem lá có xanh không","en":"Leave both celery stalks on a dry table and watch the leaves","loi":{"vi":"Không có nước thì không thể quan sát được nước đi lên trong thân. Hãy nghĩ cách làm thấy rõ đường nước đi.","en":"Without water you cannot see water moving up. Think how to make the water path visible."}},
            {"vi":"Cắm cả hai cọng vào nước lã rồi chờ xem sau một ngày","en":"Put both stalks in plain water and wait for one day","loi":{"vi":"Nước lã trong suốt nên khó nhìn thấy nước đã chạy lên tới đâu trong thân và lá.","en":"Plain water is clear, making it hard to see where water travelled inside the stalk."}},
            {"vi":"Cắt rời hết lá rồi ngâm riêng lá vào cốc nước màu","en":"Cut off all the leaves and soak only the leaves in coloured water","loi":{"vi":"Cách này bỏ mất phần thân nên không chứng minh được thân dẫn nước lên lá.","en":"This leaves out the stem, so it cannot test whether the stem carries water."}}],
          {"vi":"Cắm một cọng vào nước pha màu thực phẩm và một cọng vào nước lã để đối chứng; sau một ngày lá ở cốc nước màu đổi màu cho thấy thân dẫn nước lên.","en":"Putting one stalk in coloured water and one in plain water lets you see the colour rise through the stem into the leaves."}),
        q("s3-pp-needs-tt7", "s3-plant-parts", 0,
          {"vi":"Biểu đồ ghi chiều cao 3 cây đậu sau 14 ngày: A đủ mọi thứ, B thiếu nước, C thiếu khoáng. Thấy C cao hơn B, có bạn nói cây không cần khoáng. Có hợp lí không?","en":"The chart shows 3 bean plants after 14 days: A has all needs, B lacks water, C lacks minerals. Since C beats B, a pupil says plants need no minerals. Reasonable?"},
          {"vi":"Không, vì Cây C vẫn thấp hơn Cây A có đủ chất khoáng","en":"No, because Plant C is shorter than Plant A"},
          [{"vi":"Hợp lí, vì Cây C cao tới 12 cm là đã rất khoẻ","en":"Reasonable, because 12 cm shows Plant C is already very healthy","loi":{"vi":"Muốn biết thiếu khoáng có hại không, phải so Cây C với cây đủ mọi thứ trong biểu đồ.","en":"To judge mineral lack, compare Plant C with the plant that had everything."}},
            {"vi":"Hợp lí, vì Cây C cao hơn Cây B nên không cần khoáng","en":"Reasonable, because C is taller than B so minerals do not matter","loi":{"vi":"So hai cây cùng bị thiếu (một cây thiếu nước, một cây thiếu khoáng) không cho biết thiếu khoáng có sao không.","en":"Comparing two deprived plants does not show whether minerals are needed."}},
            {"vi":"Không, vì cây C chỉ cao 8 cm giống hệt cây B","en":"No, because Plant C is only 8 cm tall like Plant B","loi":{"vi":"Hãy đọc lại chiều cao cột Cây C trên biểu đồ rồi so với cột Cây A.","en":"Read Plant C's bar height again and compare it with Plant A."}}],
          {"vi":"Cây C thiếu khoáng chỉ cao 12 cm, thấp hơn Cây A đủ khoáng (20 cm) tới 8 cm. Vậy cây vẫn cần chất khoáng để lớn tốt.","en":"Plant C (12 cm) is 8 cm shorter than Plant A (20 cm), proving plants need minerals to grow well."},
          {"loai":"cot","donVi":{"vi":"cm","en":"cm"},"vach":4,"cot":[{"so":20,"nhan":{"vi":"Cây A","en":"Plant A"}},{"so":8,"nhan":{"vi":"Cây B","en":"Plant B"}},{"so":12,"nhan":{"vi":"Cây C","en":"Plant C"}}],"alt":{"vi":"Biểu đồ cột chiều cao (cm): Cây A cao 20 cm, Cây B cao 8 cm, Cây C cao 12 cm.","en":"Bar chart of height (cm): Plant A is 20 cm, Plant B is 8 cm, Plant C is 12 cm."}}),
        q("s3-pp-needs-tt8", "s3-plant-parts", 2,
          {"vi":"Bé dùng hai chậu rau giống nhau để thử xem cây có cần nước không. Để phép thử công bằng, bé phải giữ những gì giống nhau ở hai chậu?","en":"You use two identical pots to test if a plant needs water. To make it a fair test, what must stay the same in both pots?"},
          {"vi":"Cùng loại đất và cùng chỗ có nắng, chỉ khác việc tưới nước","en":"Same soil and same sunny spot, changing only the watering"},
          [{"vi":"Một chậu để nắng, chậu kia cất tủ tối cho dễ thấy héo","en":"Put one pot in sun and the other in a dark cupboard","loi":{"vi":"Nếu đổi cả ánh sáng lẫn nước thì khi cây yếu đi sẽ không biết rõ do thiếu nước hay thiếu nắng.","en":"If both light and water change, you cannot tell which one made the plant weak."}},
            {"vi":"Cả hai chậu đều không tưới nước để so sánh cho thật công bằng","en":"Give neither pot any water so both are treated equally","loi":{"vi":"Hai chậu giống hệt nhau thì so được điều gì về nước?","en":"If both pots are treated exactly alike, what can you learn about water?"}},
            {"vi":"Trồng cây rau ở chậu 1 và cây xương rồng ở chậu 2","en":"Grow a vegetable in pot 1 and a cactus in pot 2","loi":{"vi":"Hai loài cây khác nhau cần lượng nước khác nhau. Phép thử công bằng chỉ được đổi đúng một thứ.","en":"Different plant species need different amounts of water. Change only one thing."}}],
          {"vi":"Thí nghiệm công bằng chỉ thay đổi đúng một yếu tố cần kiểm tra (có tưới nước và không tưới nước), còn đất, giống cây và ánh sáng phải giống nhau.","en":"A fair test changes only the factor being tested (watering) while keeping soil, plant type, and sunlight the same."}),
        q("s3-pp-care-tt7", "s3-plant-parts", 2,
          {"vi":"Bảng ghi cách tưới 3 chậu cây giống nhau. Có bạn nói cứ tưới càng nhiều lần mỗi ngày thì cây càng xanh tốt. Bảng này có ủng hộ ý kiến đó không?","en":"The table shows watering for 3 identical pots. A pupil says watering more times daily always makes plants greener. Does the table support this?"},
          {"vi":"Không, vì Chậu 2 tưới 4 lần làm đất sũng, lá vàng","en":"No, because Pot 2 gets soggy soil and yellow leaves"},
          [{"vi":"Có, vì Chậu 3 không tưới nên lá bị héo rũ xuống","en":"Yes, because Pot 3 got no water and wilted","loi":{"vi":"Chậu 3 cho biết thiếu nước thì sao. Muốn xét việc tưới thật nhiều thì xem chậu nào?","en":"Pot 3 tells you about too little water. Which pot tells you about a lot of water?"}},
            {"vi":"Có, vì rễ cây chỉ cần thật nhiều nước, không cần không khí","en":"Yes, because roots only need lots of water, not air","loi":{"vi":"Đất ngập úng lâu làm rễ thiếu không khí. Hãy xem kết quả của chậu tưới nhiều lần nhất.","en":"Waterlogged soil starves roots of air. Check the result of the most watered pot."}},
            {"vi":"Không, vì cây không cần tưới nước vẫn xanh tốt như Chậu 1","en":"No, because plants stay green like Pot 1 without any water","loi":{"vi":"Chậu 1 vẫn được tưới vừa đủ mỗi khi đất khô, khác hẳn Chậu 3 không tưới.","en":"Pot 1 is still watered when the soil dries, unlike Pot 3."}}],
          {"vi":"Bảng cho thấy Chậu 1 tưới vừa đủ mới xanh tốt, còn Chậu 2 tưới ngập 4 lần mỗi ngày lại vàng lá do rễ thiếu không khí.","en":"The table shows Pot 1 (watered just enough) stays green, while Pot 2 (4 times daily) turns yellow from soggy roots."},
          {"loai":"bang","cot":[{"vi":"Chậu","en":"Pot"},{"vi":"Tưới","en":"Watering"},{"vi":"Lá cây","en":"Leaves"}],"hang":[[{"vi":"Chậu 1","en":"Pot 1"},{"vi":"Khi khô","en":"When dry"},{"vi":"Xanh tốt","en":"Green"}],[{"vi":"Chậu 2","en":"Pot 2"},{"vi":"4 lần","en":"4 times"},{"vi":"Vàng úa","en":"Yellow"}],[{"vi":"Chậu 3","en":"Pot 3"},{"vi":"0 lần","en":"0 times"},{"vi":"Héo rũ","en":"Wilted"}]],"alt":{"vi":"Bảng 3 chậu cây: Chậu 1 tưới khi khô, lá xanh tốt; Chậu 2 tưới 4 lần, lá vàng úa; Chậu 3 tưới 0 lần, lá héo rũ.","en":"Table of 3 pots: Pot 1 watered when dry, green; Pot 2 watered 4 times, yellow; Pot 3 watered 0 times, wilted."}}),
        q("s3-pp-care-tt8", "s3-plant-parts", 0,
          {"vi":"Sáng sớm ra ban công chăm chậu hoa, việc đầu tiên nào giúp con biết lúc đó có nên tưới nước hay chưa?","en":"When caring for a balcony pot in the morning, what should you check first to know whether to water it?"},
          {"vi":"Chạm nhẹ tay vào mặt đất xem đất còn ẩm hay đã se khô","en":"Touch the soil gently to feel if it is damp or dry"},
          [{"vi":"Đổ ngay một ca nước đầy cho chắc chắn cây không bao giờ khát","en":"Pour a full jug right away so the plant never gets thirsty","loi":{"vi":"Nếu đất đang ướt sẵn mà vẫn đổ đầy nước thì rễ dễ bị úng. Hãy kiểm tra đất trước.","en":"Pouring water on already wet soil can waterlog the roots. Check the soil first."}},
            {"vi":"Đo chiều cao thân cây bằng thước xem hôm nay có cao thêm không","en":"Measure the stem height with a ruler to see if it grew today","loi":{"vi":"Đo chiều cao không cho biết ngay đất trong chậu đang khô hay đang ướt.","en":"Height does not tell you whether the soil is currently dry or wet."}},
            {"vi":"Đếm xem trên cây có bao nhiêu bông hoa đang nở","en":"Count how many flowers are blooming on the plant","loi":{"vi":"Số bông hoa không cho biết lượng nước còn trong đất. Hãy kiểm tra nơi rễ hút nước.","en":"Flower count does not show soil moisture. Check where the roots take in water."}}],
          {"vi":"Kiểm tra độ ẩm mặt đất trước khi tưới giúp tưới vừa đủ: đất se khô mới tưới, còn ướt đẫm thì chờ thêm.","en":"Checking soil moisture first ensures you water just enough: water when dry, wait when damp."}),
        q("s3-ap-cover-tt7", "s3-animal-parts", 3,
          {"vi":"Nhìn bảng đặc điểm 3 con vật. Hà nói vì cá heo sống dưới nước giống cá chép nên cá heo cũng thuộc nhóm có vảy. Hà nói đúng hay sai?","en":"Look at the table of 3 animals. Ha says since dolphins live in water like carp, dolphins also belong to the scaly group. Is Ha right or wrong?"},
          {"vi":"Sai, vì xếp theo lớp bao phủ phải xem có vảy hay da trơn","en":"Wrong, because covering depends on scales or smooth skin"},
          [{"vi":"Đúng, vì mọi con vật sống dưới nước đều có vảy giống cá chép","en":"Right, because every water animal has scales like carp","loi":{"vi":"Hãy nhìn cột lớp bao phủ của cá heo trong bảng xem nó có vảy hay không.","en":"Check the body-covering column for dolphins to see if they have scales."}},
            {"vi":"Đúng, vì cá heo không có lông mao nên phải xếp chung nhóm vảy","en":"Right, because dolphins lack fur so they go in the scaly group","loi":{"vi":"Không có lông mao không có nghĩa là có vảy; còn có nhóm da trơn, da trần hay mai cứng.","en":"Having no fur does not mean having scales; there are smooth skin and shells too."}},
            {"vi":"Sai, vì cá chép và rắn có vảy nhưng đều sống trên cạn","en":"Wrong, because both carp and snakes have scales and live on land","loi":{"vi":"Hãy kiểm tra lại nơi sống của cá chép trong bảng xem nó ở nước hay trên cạn.","en":"Recheck where carp live in the table."}}],
          {"vi":"Dù cùng sống dưới nước, cá chép có vảy còn cá heo có da trơn (không vảy) và ngoi lên thở, nên không xếp cá heo vào nhóm có vảy. Hà nói sai.","en":"Although both live in water, carp have scales while dolphins have smooth skin (no scales), so dolphins are not in the scaly group. Ha is wrong."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Bao phủ","en":"Covering"},{"vi":"Nơi sống","en":"Habitat"}],"hang":[[{"vi":"Cá chép","en":"Carp"},{"vi":"Vảy","en":"Scales"},{"vi":"Dưới nước","en":"Water"}],[{"vi":"Cá heo","en":"Dolphin"},{"vi":"Da trơn","en":"Smooth"},{"vi":"Dưới nước","en":"Water"}],[{"vi":"Rắn","en":"Snake"},{"vi":"Vảy khô","en":"Dry scale"},{"vi":"Trên cạn","en":"Land"}]],"alt":{"vi":"Bảng 3 con vật: Cá chép có vảy, sống dưới nước; Cá heo da trơn, sống dưới nước; Rắn có vảy khô, sống trên cạn.","en":"Table of 3 animals: Carp scales, water; Dolphin smooth skin, water; Snake dry scales, land."}}),
        q("s3-ap-cover-tt8", "s3-animal-parts", 1,
          {"vi":"Trong sách tranh có hai hình phóng to lưng của con rắn và con giun đất. Dấu hiệu nào giúp con phân biệt đúng hai con vật này?","en":"A picture book shows close-up backs of a snake and an earthworm. Which feature best tells them apart?"},
          {"vi":"Xem lớp ngoài có vảy khô xếp lớp hay là da trần ẩm","en":"Check for dry overlapping scales versus bare moist skin"},
          [{"vi":"Xem con nào không có chân","en":"See which one has no legs","loi":{"vi":"Tìm chân của cả hai con vật rồi xem dấu hiệu này có tách được chúng không.","en":"Look for legs on both animals. Does this clue separate them?"}},
            {"vi":"Xem con nào hay ở chỗ đất ẩm","en":"See which one lives in damp soil","loi":{"vi":"Hai bức hình chỉ phóng to lưng. Nơi ở có nhìn thấy trong hình không?","en":"The pictures show only their backs. Can you see where they live?"}},
            {"vi":"Đo xem con nào dài hơn vì con dài hơn luôn là rắn","en":"Measure length because the longer one is always a snake","loi":{"vi":"Rắn non có thể ngắn bằng con giun lớn. Chiều dài không phải dấu hiệu phân loại lớp bao phủ.","en":"A young snake can be as short as a big worm. Length is not a covering feature."}}],
          {"vi":"Rắn có lớp vảy khô xếp lớp như mái ngói, còn giun đất có da trần trơn ẩm. Quan sát lớp bao phủ giúp phân biệt chính xác.","en":"Snakes have dry overlapping scales, while earthworms have bare moist skin. Checking the covering tells them apart."}),
        q("s3-ap-move-tt7", "s3-animal-parts", 1,
          {"vi":"Thấy chim bồ câu và con vịt nhà đều có hai cánh và lông vũ, một bạn nói con vật có cánh nào cũng bay xa như nhau. Nhận xét này có hợp lí không?","en":"Seeing both pigeons and farm ducks have wings and feathers, a pupil says all winged animals fly equally far. Is this reasonable?"},
          {"vi":"Không, vì bay xa hay gần còn tuỳ thân nặng nhẹ, cánh dài","en":"No, because flight depends on body weight and wing length"},
          [{"vi":"Hợp lí, vì có lông vũ là chắc chắn bay cao qua nhiều vùng","en":"Reasonable, because having feathers always means flying high and far","loi":{"vi":"Hãy nhớ lại con gà hoặc vịt nhà: chúng có lông vũ nhưng thân nặng, cánh ngắn nên không bay xa.","en":"Think of chickens or farm ducks: they have feathers, yet heavy bodies and short wings limit flight."}},
            {"vi":"Hợp lí, vì vịt có chân màng nên bay nhanh hơn bồ câu","en":"Reasonable, because webbed feet make ducks fly faster than pigeons","loi":{"vi":"Chân có màng giúp vịt bơi trên nước, không phải để bay nhanh trên trời.","en":"Webbed feet help ducks swim on water, not fly faster in the air."}},
            {"vi":"Không, vì con nào biết bơi thì cánh không dùng để bay","en":"No, because animals that swim never use their wings to fly","loi":{"vi":"Vịt trời vừa bơi giỏi vừa bay xa. Vậy biết bơi có phải là lí do không?","en":"Wild ducks swim well and also fly far. So is swimming the reason?"}}],
          {"vi":"Chim bồ câu thân nhẹ, cánh dài nên bay xa, còn vịt nhà thân nặng, cánh ngắn nên chủ yếu đi bộ và bơi bằng chân có màng.","en":"Pigeons are light with long wings for far flight, while farm ducks are heavier with shorter wings and mostly walk or swim."}),
        q("s3-ap-move-tt8", "s3-animal-parts", 3,
          {"vi":"Bảng ghi cách di chuyển của các con vật, dòng con ếch còn trống. Bé nên xem đoạn phim nào để điền đúng dòng này?","en":"The table shows how animals move, and the frog row is empty. Which video clip should you watch to fill it in correctly?"},
          {"vi":"Ếch nhảy trên bờ rồi bơi dưới ao","en":"A frog hopping on the bank, then swimming in a pond"},
          [{"vi":"Ếch ngồi yên kêu trong đêm mưa","en":"A frog sitting still and croaking on a rainy night","loi":{"vi":"Lúc ngồi yên, con vật có dùng bộ phận di chuyển không?","en":"Does an animal use its moving parts while sitting still?"}},
            {"vi":"Ếch phóng lưỡi ra bắt con ruồi","en":"A frog shooting out its tongue to catch a fly","loi":{"vi":"Lưỡi giúp ếch làm việc gì? Đọc lại tên hai cột còn trống.","en":"What does the tongue help the frog do? Read the two empty column names again."}},
            {"vi":"Ếch con chui ra khỏi trứng","en":"A baby frog coming out of its egg","loi":{"vi":"Đoạn này kể ếch lớn lên thế nào. Bảng đang hỏi điều gì về ếch?","en":"This clip shows how a frog grows. What is the table asking about the frog?"}}],
          {"vi":"Bảng cần bộ phận di chuyển và cách đi. Xem ếch nhảy và bơi thì thấy hai chân sau dài, có màng.","en":"The table needs the moving part and the way of moving. Watching a frog hop and swim shows its long, webbed back legs."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Bộ phận","en":"Part"},{"vi":"Cách đi","en":"Movement"}],"hang":[[{"vi":"Thỏ","en":"Rabbit"},{"vi":"Chân","en":"Legs"},{"vi":"Nhảy","en":"Hop"}],[{"vi":"Cá vàng","en":"Goldfish"},{"vi":"Vây, đuôi","en":"Fins"},{"vi":"Bơi","en":"Swim"}],[{"vi":"Chim sẻ","en":"Sparrow"},{"vi":"Cánh","en":"Wings"},{"vi":"Bay","en":"Fly"}],[{"vi":"Ếch","en":"Frog"},"?","?"]],"alt":{"vi":"Bảng 4 con vật: Thỏ dùng chân để nhảy; Cá vàng dùng vây, đuôi để bơi; Chim sẻ dùng cánh để bay; Ếch ghi dấu hỏi.","en":"Table of 4 animals: Rabbit legs hop; Goldfish fins swim; Sparrow wings fly; Frog has question marks."}}),
        q("s3-ap-apply-tt7", "s3-animal-parts", 0,
          {"vi":"Hà xếp con ốc sên trên cây và con cua dưới biển vào cùng một nhóm vì đều có vỏ cứng. Cách xếp này có hợp lí không?","en":"Ha puts a snail on a tree and a crab in the sea into one group because both have a hard shell. Is this grouping reasonable?"},
          {"vi":"Hợp lí, vì nhóm này xếp theo lớp bao phủ","en":"Reasonable, because this group is sorted by outer covering"},
          [{"vi":"Hợp lí, vì cả hai con đều sống ở dưới nước","en":"Reasonable, because both animals live in water","loi":{"vi":"Đọc lại đề xem ốc sên đang ở đâu.","en":"Read the question again. Where is the snail?"}},
            {"vi":"Không, vì hai con sống ở hai nơi khác nhau","en":"No, because they live in two different places","loi":{"vi":"Hà đang xếp nhóm theo nơi sống hay theo dấu hiệu nào?","en":"Is Ha sorting by where they live, or by another feature?"}},
            {"vi":"Không, vì ốc sên bò chậm còn cua bò ngang","en":"No, because the snail is slow and the crab walks sideways","loi":{"vi":"Cách di chuyển là một dấu hiệu khác. Đọc lại lí do Hà nêu ra.","en":"How they move is a different feature. Read the reason Ha gave."}}],
          {"vi":"Muốn xếp nhóm thì chọn một dấu hiệu rồi xét từng con. Hà chọn vỏ cứng, ốc sên và cua đều có vỏ cứng.","en":"To make a group, choose one feature and check each animal. Ha chose a hard shell, and both the snail and the crab have one."}),
        q("s3-ap-apply-tt8", "s3-animal-parts", 2,
          {"vi":"Muốn cho em thấy cây ổi không cần đi tìm thức ăn như con thỏ, nên cho em quan sát điều gì?","en":"You want to show your little brother that a guava tree does not look for food as a rabbit does. What should he watch?"},
          {"vi":"Cây đứng một chỗ, có nắng và nước, vẫn ra lá mới","en":"The tree stays put with sun and water, yet grows new leaves"},
          [{"vi":"Cây ổi cao hơn con thỏ rất nhiều lần","en":"The guava tree is many times taller than the rabbit","loi":{"vi":"Cao hay thấp có cho biết thức ăn từ đâu ra không?","en":"Does height tell you where food comes from?"}},
            {"vi":"Cây ổi có quả, còn con thỏ thì đẻ con","en":"The tree has fruit, while the rabbit has babies","loi":{"vi":"Điều này kể chuyện sinh con, kết quả. Đề đang hỏi về chuyện gì?","en":"This is about making fruit and babies. What is the question about?"}},
            {"vi":"Cây ổi có vỏ sần, còn con thỏ có lông mềm","en":"The tree has rough bark, while the rabbit has soft fur","loi":{"vi":"Đây là khác nhau ở lớp ngoài. Nó có liên quan tới việc ăn không?","en":"This is a difference in outer covering. Is it linked to feeding?"}}],
          {"vi":"Thỏ phải chạy đi tìm cỏ. Cây ổi đứng yên mà vẫn lớn vì lá tự làm ra thức ăn nhờ nắng, nước và không khí.","en":"A rabbit must go and find grass. A guava tree stays still and still grows, because its leaves make food from sunlight, water and air."})
      ]
    },
    {
      id: "tnxh3-ul-an-uong-rang-mieng", title: {"vi":"TNXH 3 · Xét kết luận, chọn cách thử: tiêu hoá và răng","en":"Science 3 · Check a claim, choose a test: digestion and teeth"}, goal: GOAL,
      levels: [
        lv("s3-dg-path", "Đường đi của thức ăn và các cơ quan tiêu hoá", "Food pathway and digestive organs"),
        lv("s3-dg-care", "Vai trò nhai kĩ, nước và nghỉ ngơi sau khi ăn", "Chewing well, water and resting after meals"),
        lv("s3-dg-habit", "Chọn thói quen ăn uống lành mạnh bảo vệ tiêu hoá", "Choosing healthy eating habits for digestion"),
        lv("s3-bt-count", "Đếm răng theo bốn góc hàm", "Counting teeth in four jaw quarters"),
        lv("s3-bt-care", "Chăm sóc răng sữa và răng vĩnh viễn", "Caring for baby and permanent teeth")
      ],
      questions: [
        q("s3-dg-path-tt7", "s3-digestion", 2,
          {"vi":"Một bạn vẽ sơ đồ đường đi của miếng cơm như hình rồi nói cơm đi qua ruột non trước khi vào dạ dày. Sơ đồ này có hợp lí không?","en":"A pupil draws this food path and says rice passes through the small intestine before the stomach. Is this diagram reasonable?"},
          {"vi":"Không, vì cơm từ thực quản xuống dạ dày rồi mới qua ruột non","en":"No, food enters the stomach before the small intestine"},
          [{"vi":"Hợp lí, vì ruột non nằm ngay dưới cổ nên nhận cơm trước","en":"Reasonable, because the small intestine sits right below the neck","loi":{"vi":"Dạ dày nằm phía trên dưới xương sườn, còn ruột non nằm thấp hơn quanh vùng rốn.","en":"The stomach sits higher under the ribs, while the small intestine lies lower around the navel."}},
            {"vi":"Hợp lí, vì ruột non nhào cơm nhuyễn rồi đẩy lên dạ dày","en":"Reasonable, because the small intestine churns food up into the stomach","loi":{"vi":"Thức ăn đi xuống hay đi lên trong ống tiêu hoá? Lấy tay chỉ dần từ miệng xuống bụng.","en":"Does food move down or up the digestive tube? Trace the way from your mouth to your belly."}},
            {"vi":"Không, vì cơm từ miệng rơi thẳng xuống ruột già bỏ qua dạ dày","en":"No, because food drops straight from mouth to large intestine","loi":{"vi":"Thức ăn phải đi lần lượt qua đủ 6 chặng nối liền: miệng, thực quản, dạ dày, ruột non, ruột già, hậu môn.","en":"Food travels through all 6 connected stages in order without skipping the stomach."}}],
          {"vi":"Thức ăn đi theo thứ tự: miệng → thực quản → dạ dày (nhào nhuyễn) → ruột non (thấm chất bổ) → ruột già → hậu môn.","en":"Food travels in order: mouth → oesophagus → stomach → small intestine → large intestine → anus."},
          {"loai":"day","o":[{"vi":"1. Miệng","en":"1. Mouth"},{"vi":"2. Thực quản","en":"2. Oesophagus"},{"vi":"3. Ruột non","en":"3. Small int."},{"vi":"4. Dạ dày","en":"4. Stomach"}],"alt":{"vi":"Sơ đồ 4 ô nối mũi tên: Miệng, Thực quản, Ruột non, Dạ dày.","en":"4-box flow: Mouth, Oesophagus, Small int., Stomach."}}),
        q("s3-dg-path-tt8", "s3-digestion", 0,
          {"vi":"Bạn em thắc mắc: \"Thức ăn không đi vào gan và tuỵ, vậy sao chúng vẫn thuộc cơ quan tiêu hoá?\" Cách giải thích nào đúng nhất?","en":"A friend asks: \"Food never enters the liver or pancreas, so why are they part of digestion?\" Which explanation is best?"},
          {"vi":"Gan và tuỵ là tuyến tiêu hoá ngoài ống, tiết dịch đổ vào ống","en":"They are digestive glands outside the tube that send juices in"},
          [{"vi":"Gan và tuỵ giữ nhiệm vụ nghiền nhỏ thức ăn thay cho hàm răng","en":"They grind food into small pieces instead of the teeth","loi":{"vi":"Răng ở miệng mới nghiền thức ăn; gan và tuỵ nằm ngoài ống nên không trực tiếp chạm thức ăn.","en":"Teeth in the mouth grind food; the liver and pancreas sit outside the tube."}},
            {"vi":"Thực ra một nửa miếng cơm vẫn rẽ vào gan rồi mới xuống ruột","en":"Half the food actually detours into the liver before the gut","loi":{"vi":"Thức ăn chỉ đi bên trong ống tiêu hoá 6 chặng, không đi vào bên trong gan hay tuỵ.","en":"Food stays inside the 6-part digestive tube and never enters the liver or pancreas."}},
            {"vi":"Gan và tuỵ chỉ là nơi chứa nước thải trước khi ra hậu môn","en":"They only store waste before it leaves through the anus","loi":{"vi":"Nơi hút bớt nước và tạo phân từ cặn bã là ruột già, không phải gan hay tuỵ.","en":"The large intestine absorbs water and forms waste, not the liver or pancreas."}}],
          {"vi":"Tuyến nước bọt, gan và tuỵ là các tuyến tiêu hoá nằm ngoài ống tiêu hoá, tiết dịch tiêu hoá đổ vào ống giúp biến đổi thức ăn.","en":"Salivary glands, liver, and pancreas sit outside the tube and release digestive juices into it to help break down food."}),
        q("s3-dg-care-tt7", "s3-digestion", 3,
          {"vi":"Hai đồng hồ ghi giờ ăn tối xong và giờ đi bộ nhẹ của Lan (buổi tối). Lan nói nghỉ 45 phút sau bữa ăn giúp dạ dày làm việc êm hơn. Lan nói đúng hay sai?","en":"The clocks show when Lan finished dinner and began a gentle walk (evening). Lan says resting 45 minutes helps her stomach work smoothly. Is Lan right or wrong?"},
          {"vi":"Đúng, vì nghỉ sau ăn giúp dạ dày co bóp, đỡ đau bụng","en":"Right, resting helps the stomach digest without ache"},
          [{"vi":"Sai, vì ăn xong nên chạy thật nhanh ngay để cơm mau xuống ruột","en":"Wrong, because running right after dinner pushes food down faster","loi":{"vi":"Vừa ăn no đã chạy nhảy mạnh làm dạ dày bị xóc, dễ đau bụng và khó tiêu.","en":"Running right after eating jolts the stomach and easily causes tummy ache."}},
            {"vi":"Sai, vì từ 6 giờ 30 tới 7 giờ 15 chỉ 15 phút","en":"Wrong, because 6:30 to 7:15 is only 15 minutes","loi":{"vi":"Hãy đếm từng khoảng 15 phút trên mặt đồng hồ từ 6 giờ 30 phút tới 7 giờ 15 phút.","en":"Count the 15-minute steps on the clock from 6:30 to 7:15."}},
            {"vi":"Đúng, vì dạ dày chỉ bắt đầu co bóp sau đúng 45 phút","en":"Right, because the stomach only starts churning 45 minutes after eating","loi":{"vi":"Dạ dày bắt đầu làm việc ngay khi thức ăn xuống tới; nghỉ ngơi giúp nó làm việc trơn tru hơn.","en":"The stomach starts working as soon as food arrives; resting simply helps it work smoothly."}}],
          {"vi":"Từ 6 giờ 30 phút đến 7 giờ 15 phút là 45 phút. Nghỉ ngơi nhẹ sau bữa ăn giúp dạ dày tập trung co bóp tiêu hoá, tránh đau bụng. Lan nói đúng.","en":"From 6:30 to 7:15 is 45 minutes. Resting gently after dinner helps the stomach digest smoothly without pain. Lan is right."},
          {"loai":"dong-ho","mat":[{"gio":6,"phut":30,"nhan":{"vi":"Ăn xong","en":"Done eating"}},{"gio":7,"phut":15,"nhan":{"vi":"Đi bộ nhẹ","en":"Light walk"}}],"alt":{"vi":"Hai mặt đồng hồ buổi tối: Ăn xong lúc 6 giờ 30 phút, Đi bộ nhẹ lúc 7 giờ 15 phút.","en":"Two evening clocks: Done eating at 6:30, Light walk at 7:15."}}),
        q("s3-dg-care-tt8", "s3-digestion", 1,
          {"vi":"Bé muốn tự cảm nhận cổ họng và thực quản đang đẩy nước xuống chứ không phải tự rơi. Cách thử nào ở nhà vừa đúng vừa an toàn?","en":"You want to feel your throat and oesophagus pushing water down. Which home test is both right and safe?"},
          {"vi":"Ngồi yên, đặt nhẹ tay lên cổ rồi nuốt một ngụm nước nhỏ","en":"Sit still, place a hand gently on your neck, and swallow a sip"},
          [{"vi":"Vừa chạy quanh phòng vừa uống thật nhanh một cốc nước lớn","en":"Run around the room while gulping a large glass of water","loi":{"vi":"Vừa chạy vừa uống rất dễ bị sặc. Khi ăn uống cần ngồi yên và chậm rãi.","en":"Drinking while running can easily cause choking. Always sit still when swallowing."}},
            {"vi":"Đặt tay lên ngay chỗ rốn rồi cười đùa trong lúc đang nuốt nước","en":"Put a hand on your navel and laugh while swallowing water","loi":{"vi":"Vừa nuốt vừa cười đùa rất dễ sặc, hơn nữa thực quản ở vùng cổ ngực chứ không ở rốn.","en":"Laughing while swallowing risks choking, and the oesophagus is in the neck and chest, not the navel."}},
            {"vi":"Nuốt thử một miếng cơm thật to mà không cần nhai chút nào","en":"Swallow a huge bite of rice without chewing at all","loi":{"vi":"Nuốt miếng to không nhai rất nguy hiểm vì dễ bị hóc và làm hại dạ dày.","en":"Swallowing large unchewed bites risks choking and strains the stomach."}}],
          {"vi":"Ngồi yên, đặt nhẹ tay lên cổ rồi nuốt một ngụm nước nhỏ giúp cảm nhận rõ cử động nuốt và tránh nguy cơ hóc, sặc.","en":"Sitting still with a hand gently on the neck while swallowing a small sip lets you feel swallowing safely."}),
        q("s3-dg-habit-tt7", "s3-digestion", 1,
          {"vi":"Nhìn bảng bữa phụ của 3 bạn. Có bạn nói Quả táo của Bạn 2 vỏ bóng đẹp nên nhìn đã sạch, ăn ngay khỏi cần rửa. Ý kiến này có hợp lí không?","en":"Look at the snack table for 3 pupils. A pupil says Pupil 2's shiny apple looks clean and needs no washing. Is this reasonable?"},
          {"vi":"Không, vì vi khuẩn rất nhỏ mắt không thấy, vẫn cần rửa sạch quả","en":"No, because tiny germs are invisible so fruit still needs washing"},
          [{"vi":"Hợp lí, vì vỏ quả bóng đẹp chứng tỏ không có bụi bẩn","en":"Reasonable, because shiny skin proves no dirt is on it","loi":{"vi":"Bụi mịn và vi khuẩn gây đau bụng quá nhỏ nên mắt thường không nhìn thấy được.","en":"Fine dust and germs causing tummy ache are too small to see with bare eyes."}},
            {"vi":"Hợp lí, vì rửa tay sạch rồi ăn quả chưa rửa là được","en":"Reasonable, because washing your hands alone makes unwashed fruit safe","loi":{"vi":"Tay sạch nhưng vỏ quả chưa rửa vẫn đưa vi khuẩn vào miệng. Hãy rửa sạch cả hai.","en":"Clean hands do not remove germs on unwashed fruit skin. Wash both."}},
            {"vi":"Không, vì ăn táo tươi không tốt cho tiêu hoá bằng uống nước lã","en":"No, because fresh apples are worse for digestion than tap water","loi":{"vi":"Trái cây rửa sạch rất tốt cho tiêu hoá, còn nước lã chưa đun sôi dễ gây đau bụng.","en":"Washed fruit is great for digestion, whereas unboiled water risks tummy ache."}}],
          {"vi":"Vi khuẩn gây đau bụng rất nhỏ nên vỏ quả trông bóng sạch vẫn cần rửa kĩ trước khi ăn, đồng thời rửa tay sạch trước khi ăn.","en":"Germs are too small to see, so even shiny fruit must be washed thoroughly along with your hands before eating."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Pupil"},{"vi":"Món ăn","en":"Snack"},{"vi":"Cách làm","en":"Habit"}],"hang":[[{"vi":"Bạn 1","en":"Pupil 1"},{"vi":"Cam","en":"Orange"},{"vi":"Rửa sạch","en":"Washed"}],[{"vi":"Bạn 2","en":"Pupil 2"},{"vi":"Táo bóng","en":"Shiny"},{"vi":"Chưa rửa","en":"Unwashed"}],[{"vi":"Bạn 3","en":"Pupil 3"},{"vi":"Nước vòi","en":"Tap water"},{"vi":"Uống ngay","en":"Raw"}]],"alt":{"vi":"Bảng bữa phụ 3 bạn: Bạn 1 ăn cam đã rửa sạch; Bạn 2 ăn táo bóng chưa rửa; Bạn 3 uống ngay nước vòi.","en":"Snack table: Pupil 1 washed orange; Pupil 2 unwashed shiny apple; Pupil 3 raw tap water."}}),
        q("s3-dg-habit-tt8", "s3-digestion", 3,
          {"vi":"Bữa tối có món cá rán nhiều xương dăm. Việc nào con nên làm trước tiên để ăn an toàn và tốt cho tiêu hoá?","en":"Dinner has fried fish with tiny bones. What should you do first to eat safely and protect digestion?"},
          {"vi":"Nhờ người lớn gỡ sạch xương rồi ngồi yên ăn chậm, nhai kĩ","en":"Ask an adult to remove bones, then sit calmly and chew well"},
          [{"vi":"Nuốt nhanh từng miếng cá lớn để khỏi cảm thấy xương trong miệng","en":"Swallow big bites quickly so you do not feel the bones","loi":{"vi":"Nuốt nhanh cá còn xương rất nguy hiểm vì dễ bị hóc xương ở cổ họng.","en":"Swallowing fish with bones quickly risks choking on a bone."}},
            {"vi":"Vừa gắp cá vừa cười đùa lớn tiếng cho bữa cơm thêm vui","en":"Laugh loudly while eating fish to make dinner livelier","loi":{"vi":"Vừa ăn vừa cười đùa làm dễ hóc xương hoặc sặc thức ăn.","en":"Laughing while eating greatly increases the risk of choking."}},
            {"vi":"Ăn thật nhanh xong rồi chạy ngay ra sân cho mau tiêu hoá","en":"Eat very fast and run straight outside to digest quickly","loi":{"vi":"Ăn vội dễ hóc, còn chạy ngay sau bữa ăn dễ làm dạ dày đau và khó tiêu.","en":"Rushing risks choking, and running right after eating causes tummy ache."}}],
          {"vi":"Với món cá có xương nhỏ, cần nhờ người lớn gỡ xương trước, sau đó ngồi yên, ăn chậm và nhai kĩ để tránh hóc xương và giúp dạ dày dễ tiêu.","en":"For bony fish, ask an adult to remove bones first, then sit still, eat slowly, and chew thoroughly."}),
        q("s3-bt-count-tt7", "s3-baby-teeth", 0,
          {"vi":"Biểu đồ ghi số răng ở 4 góc hàm của Nam 8 tuổi. Nam chỉ đếm góc trên trái có 6 răng rồi nhân 4 ra 24 răng. Nam nói đúng hay sai?","en":"The chart shows teeth in 4 jaw quarters of 8-year-old Nam. Nam counts 6 in upper-left and multiplies by 4 to get 24. Is Nam right or wrong?"},
          {"vi":"Sai, vì góc dưới phải chỉ có 4 răng nên tổng là 22 chiếc","en":"Wrong, because lower-right has 4 teeth, making 22 in total"},
          [{"vi":"Đúng, vì cung hàm luôn có 4 góc bằng nhau nên nhân 4","en":"Right, because all 4 jaw quarters are always equal so 6 times 4 works","loi":{"vi":"Đang tuổi thay răng, có góc vừa rụng răng nên 4 góc không hẳn bằng nhau. Hãy đọc đủ 4 cột.","en":"While losing baby teeth, quarters may be unequal. Read all 4 bars in the chart."}},
            {"vi":"Đúng, vì 8 tuổi phải có ít nhất 24 chiếc răng trong miệng","en":"Right, because an 8-year-old must have at least 24 teeth","loi":{"vi":"Mỗi bạn thay răng sớm muộn khác nhau; hãy cộng đúng số răng hiện có ở từng cột.","en":"Children lose and grow teeth at different times; add the actual numbers in the chart."}},
            {"vi":"Sai, vì chỉ có 2 góc hàm nên 6 nhân 2 bằng 12","en":"Wrong, because there are only 2 jaw quarters so 6 times 2 is 12","loi":{"vi":"Cung hàm chia thành 4 góc (trên trái, trên phải, dưới trái, dưới phải), không phải 2 góc.","en":"The jaw splits into 4 quarters, not 2. Add all 4 bars."}}],
          {"vi":"Bốn góc hàm của Nam chưa đều nhau: 6 + 6 + 6 + 4 = 22 chiếc răng, nên lấy 6 × 4 = 24 là sai.","en":"Nam's four quarters are unequal: 6 + 6 + 6 + 4 = 22 teeth, so 6 × 4 = 24 is wrong."},
          {"loai":"cot","donVi":{"vi":"răng","en":"teeth"},"vach":2,"cot":[{"so":6,"nhan":{"vi":"Trên trái","en":"Up-L"}},{"so":6,"nhan":{"vi":"Trên phải","en":"Up-R"}},{"so":6,"nhan":{"vi":"Dưới trái","en":"Low-L"}},{"so":4,"nhan":{"vi":"Dưới phải","en":"Low-R"}}],"alt":{"vi":"Biểu đồ cột số răng 4 góc hàm: Trên trái 6, Trên phải 6, Dưới trái 6, Dưới phải 4.","en":"Bar chart of teeth in 4 quarters: Up-L 6, Up-R 6, Low-L 6, Low-R 4."}}),
        q("s3-bt-count-tt8", "s3-baby-teeth", 2,
          {"vi":"Bố mẹ muốn kiểm tra xem bé 7 tuổi đã mọc chiếc răng hàm 6 tuổi nào chưa mà không bị đếm nhầm. Cách kiểm tra nào đúng nhất?","en":"Parents want to check if a 7-year-old has grown any 6-year molars without miscounting. Which check is best?"},
          {"vi":"Nhờ bố mẹ hoặc nha sĩ kiểm tra sau cùng cả 4 góc","en":"Have parents or a dentist check behind all 4 quarters"},
          [{"vi":"Chỉ đếm mấy chiếc răng cửa phía trước xem có chiếc nào rụng chưa","en":"Check only the front teeth to see if any fell out","loi":{"vi":"Răng hàm 6 tuổi mọc thêm ở phía sau cùng mà không cần làm rụng răng sữa nào phía trước.","en":"6-year molars grow at the very back without replacing any front baby teeth."}},
            {"vi":"Đếm một góc hàm rồi suy ra ba góc còn lại giống hệt","en":"Check just one quarter and assume the other three match","loi":{"vi":"Răng có thể mọc sớm muộn khác nhau giữa các góc hàm, nên cần kiểm tra đủ cả 4 góc.","en":"Teeth can erupt at slightly different times in each quarter, so check all 4."}},
            {"vi":"Chờ răng sữa phía sau rụng mới biết răng 6 tuổi đã mọc","en":"Wait for a back baby tooth to fall out before checking","loi":{"vi":"Răng hàm 6 tuổi mọc thêm vào khoảng trống phía sau dãy răng sữa, không đẩy răng sữa nào rụng.","en":"6-year molars grow behind the baby teeth without pushing any baby tooth out."}}],
          {"vi":"Răng hàm 6 tuổi là răng vĩnh viễn mọc thêm ở phía sau cùng dãy răng sữa, nên cần người lớn hoặc nha sĩ soi kiểm tra đủ cả 4 góc hàm.","en":"6-year molars are permanent teeth growing behind the baby teeth, so parents or a dentist should check the back of all 4 quarters."}),
        q("s3-bt-care-tt7", "s3-baby-teeth", 2,
          {"vi":"Nhìn sơ đồ việc làm buổi tối của một bạn rồi nghe bạn nói súc miệng nước lọc đã đủ sạch răng cả đêm. Kết luận này có hợp lí không?","en":"Look at a pupil's bedtime routine; they say rinsing with plain water cleans teeth well enough all night. Is this reasonable?"},
          {"vi":"Không, vì nước lọc không sạch mảng bám; cần chải 4 góc","en":"No, water misses plaque; brush all 4 jaw quarters"},
          [{"vi":"Hợp lí, vì chỉ ăn cơm không ăn kẹo thì không sâu răng","en":"Reasonable, because eating only rice without sweets never causes decay","loi":{"vi":"Mảnh thức ăn thừa bám trên răng suốt đêm vẫn có thể gây sâu răng nếu không chải sạch.","en":"Leftover food on teeth overnight can still cause decay without brushing."}},
            {"vi":"Hợp lí, vì đang còn răng sữa nên buổi tối chưa cần chải kĩ","en":"Reasonable, because baby teeth do not need careful brushing at night","loi":{"vi":"Răng sữa sâu gây đau nhức, khó nhai và ảnh hưởng mầm răng vĩnh viễn nằm ngay bên dưới.","en":"Decayed baby teeth hurt, hinder chewing, and can harm permanent teeth underneath."}},
            {"vi":"Không, vì buổi tối phải tự nhổ răng lung lay trước khi đi ngủ","en":"No, because you must pull loose teeth yourself before bed","loi":{"vi":"Tuyệt đối không tự nhổ răng; điều cần làm mỗi tối là chải sạch đều cả 4 góc hàm.","en":"Never pull teeth yourself; the right bedtime habit is brushing all 4 jaw quarters."}}],
          {"vi":"Súc miệng bằng nước lọc không làm sạch hết thức ăn thừa bám kẽ răng. Trước khi ngủ cần chải kĩ cả 4 góc hàm, kể cả răng hàm trong cùng.","en":"Plain water cannot remove all food stuck between teeth. Brush all 4 quarters thoroughly, including back molars, before bed."},
          {"loai":"day","o":[{"vi":"1. Ăn tối xong","en":"1. Finish dinner"},{"vi":"2. Súc nước lọc","en":"2. Rinse with water"},{"vi":"3. Đi ngủ luôn","en":"3. Go to bed"}],"alt":{"vi":"Sơ đồ 3 ô: Ăn tối xong, Súc nước lọc, Đi ngủ luôn.","en":"3-box flow: Finish dinner, Rinse with water, Go to bed."}}),
        q("s3-bt-care-tt8", "s3-baby-teeth", 0,
          {"vi":"Bé 8 tuổi soi gương thấy hai chiếc răng cửa mới mọc to hơn hẳn mấy răng bên cạnh, không đau và không mọc lệch. Cách xử lí nào hợp lí nhất?","en":"An 8-year-old sees two new front teeth much bigger than neighbouring teeth, with no pain or crowding. What is the best response?"},
          {"vi":"Hiểu đó là răng vĩnh viễn mọc thay răng sữa và chải sạch đều","en":"Know they are permanent teeth replacing baby teeth and brush well"},
          [{"vi":"Dùng tay đẩy mạnh hai răng to cho nhỏ bằng răng bên","en":"Push the two big teeth hard so they shrink to match","loi":{"vi":"Không tự dùng tay đẩy hay bẻ răng; răng vĩnh viễn vốn lớn hơn răng sữa là điều bình thường.","en":"Never push or bend teeth; permanent teeth are naturally bigger than baby teeth."}},
            {"vi":"Bỏ qua không chải hai răng đó kẻo bàn chải làm răng to thêm","en":"Skip brushing those two teeth so they do not grow bigger","loi":{"vi":"Răng vĩnh viễn sẽ theo con suốt đời nên càng cần được chải sạch mỗi ngày.","en":"Permanent teeth last a lifetime and need careful daily brushing."}},
            {"vi":"Nghĩ răng mọc hỏng rồi lấy chỉ tự kéo răng bên cạnh","en":"Worry they are faulty and tie string to pull the next tooth","loi":{"vi":"Không tự giật răng bằng chỉ; nếu có gì bất thường hay đau nhức thì báo bố mẹ đưa khám nha sĩ.","en":"Never pull teeth with string; if anything feels wrong or hurts, tell an adult."}}],
          {"vi":"Ở tuổi thay răng, răng cửa vĩnh viễn to hơn đứng cạnh răng sữa nhỏ là bình thường. Chỉ cần giữ vệ sinh và chải đều cả 4 góc hàm.","en":"Larger permanent front teeth next to smaller baby teeth are completely normal; keep brushing all 4 jaw quarters cleanly."})
      ]
    },
    {
      id: "tnxh3-ul-tim-nao", title: {"vi":"TNXH 3 · Xét kết luận, chọn cách thử: tim mạch và thần kinh","en":"Science 3 · Check a claim, choose a test: heart and nerves"}, goal: GOAL,
      levels: [
        lv("s3-cr-flow", "Vai trò của tim, mạch máu và vòng tuần hoàn", "Role of the heart, blood vessels and circulation"),
        lv("s3-cr-pulse", "Đo nhịp mạch lúc nghỉ, sau vận động và bảo vệ tim", "Counting pulse at rest, after exercise and heart care"),
        lv("s3-nv-parts", "Não, tuỷ sống, dây thần kinh và đường đi của tin", "Brain, spinal cord, nerves and how messages travel"),
        lv("s3-nv-protect", "Bảo vệ não: ngủ đủ, đội mũ bảo hiểm, phản xạ an toàn", "Protecting the brain: sleep, helmets and safe reflexes"),
        lv("s3-nv-apply", "Giữ an toàn cho cơ quan thần kinh mỗi ngày", "Keeping the nervous system safe every day")
      ],
      questions: [
        q("s3-cr-flow-tt7", "s3-circulation", 3,
          {"vi":"Nhìn sơ đồ vòng tuần hoàn máu mà một bạn vẽ. Bạn nói sơ đồ này đúng chiều chảy của máu trong cơ thể. Sơ đồ có hợp lí không?","en":"Look at a pupil's blood-flow diagram. They say it shows the right direction of blood flow. Is the diagram reasonable?"},
          {"vi":"Không, vì động mạch đưa máu ra khỏi tim, tĩnh mạch đưa về tim","en":"No, arteries leave the heart and veins return blood"},
          [{"vi":"Hợp lí, vì tĩnh mạch đưa máu từ tim ra khắp cơ thể","en":"Reasonable, because veins carry blood from the heart to the whole body","loi":{"vi":"Hãy nhớ lại tên hai loại mạch theo chiều đi: mạch đưa máu ra khỏi tim và mạch đưa máu về tim.","en":"Recall which vessel leaves the heart and which returns blood to the heart."}},
            {"vi":"Hợp lí, vì máu chạy theo chiều nào trong mạch cũng như nhau","en":"Reasonable, because blood can flow either way inside every vessel","loi":{"vi":"Máu chạy theo một vòng tròn có chiều nhất định từ tim ra động mạch rồi theo tĩnh mạch về tim.","en":"Blood flows in one fixed loop: out through arteries and back through veins."}},
            {"vi":"Không, vì máu đi khắp cơ thể rồi ở lại đó, không về tim","en":"No, because blood stays in the body and never returns to the heart","loi":{"vi":"Nếu máu không quay về thì tim lấy máu đâu để bơm mãi?","en":"If blood never came back, what would the heart keep pumping?"}}],
          {"vi":"Tim bơm máu theo động mạch đi khắp cơ thể, rồi máu theo tĩnh mạch trở về tim. Sơ đồ viết ngược tên hai loại mạch.","en":"The heart pumps blood out through arteries, and it returns through veins. The diagram swaps the two names."},
          {"loai":"day","o":[{"vi":"1. Tim bơm máu","en":"1. Heart pumps"},{"vi":"2. Tĩnh mạch đưa đi","en":"2. Veins carry out"},{"vi":"3. Khắp cơ thể","en":"3. Whole body"},{"vi":"4. Động mạch đưa về","en":"4. Arteries return"}],"alt":{"vi":"Sơ đồ các bước: Tim bơm máu; Tĩnh mạch đưa đi; Khắp cơ thể; Động mạch đưa về.","en":"Steps: Heart pumps; Veins carry out; Whole body; Arteries return."}}),
        q("s3-cr-flow-tt8", "s3-circulation", 1,
          {"vi":"Khi nhìn một bức tranh vẽ vòng tuần hoàn có các mũi tên chỉ chiều máu chảy, dấu hiệu nào giúp con phân biệt động mạch với tĩnh mạch?","en":"On a circulation picture with arrows showing blood flow, what helps you tell arteries from veins?"},
          {"vi":"Xem chiều mũi tên máu chảy ra khỏi tim hay trở về tim","en":"Check whether arrows point away from the heart or back to it"},
          [{"vi":"Xem mạch nào nối thẳng với dạ dày thì gọi là động mạch","en":"Call whichever vessel connects straight to the stomach an artery","loi":{"vi":"Mạch máu đi khắp mọi cơ quan; phân biệt động mạch và tĩnh mạch dựa vào chiều chảy so với tim.","en":"Vessels reach every organ; arteries and veins are told apart by flow direction relative to the heart."}},
            {"vi":"Mạch ở tay là động mạch, còn mạch ở chân là tĩnh mạch","en":"Call vessels in the arms arteries and vessels in the legs veins","loi":{"vi":"Cả tay lẫn chân đều có động mạch đưa máu tới và tĩnh mạch đưa máu về tim.","en":"Both arms and legs have arteries bringing blood and veins taking it back."}},
            {"vi":"Đếm số mũi tên vì động mạch luôn vẽ nhiều mũi tên hơn","en":"Count the arrows because arteries always have more arrows drawn","loi":{"vi":"Số mũi tên chỉ là cách vẽ minh hoạ; điều quan trọng là hướng mũi tên đi ra hay đi vào tim.","en":"Arrow count is just drawing style; what matters is whether arrows leave or enter the heart."}}],
          {"vi":"Động mạch đưa máu từ tim đi ra, còn tĩnh mạch đưa máu từ các cơ quan trở về tim, nên nhìn chiều mũi tên so với tim sẽ phân biệt chính xác.","en":"Arteries carry blood out of the heart and veins carry it back, so arrow direction tells them apart."}),
        q("s3-cr-pulse-tt7", "s3-circulation", 1,
          {"vi":"Bảng ghi số nhịp mạch hai bạn đếm được khi ngồi yên. Một bạn nói tim Khoa và tim Lan đang đập nhanh như nhau. Nói vậy có hợp lí không?","en":"The table shows the pulse beats two pupils counted while sitting still. Someone says Khoa’s heart and Lan’s heart are beating equally fast. Is this reasonable?"},
          {"vi":"Hợp lí, vì Lan đếm lâu gấp đôi và số nhịp cũng gấp đôi","en":"Reasonable, because Lan counted twice as long and got twice as many beats"},
          [{"vi":"Hợp lí, vì khi ngồi yên thì tim ai cũng đập nhanh như nhau","en":"Reasonable, because everyone’s heart beats equally fast when sitting still","loi":{"vi":"Đặt tay lên cổ tay của con và của bố, hai người có đập đều như nhau không?","en":"Feel your own wrist and then Dad’s. Do they beat at the same speed?"}},
            {"vi":"Không, vì 26 nhịp nhiều hơn 13 nhịp nên tim Lan đập nhanh hơn","en":"No, because 26 is more than 13, so Lan’s heart is faster","loi":{"vi":"Hai bạn có đếm trong cùng một khoảng thời gian không?","en":"Did the two pupils count for the same length of time?"}},
            {"vi":"Không, vì phải đếm đủ một phút thì mới so được hai bạn","en":"No, because you can only compare after counting a full minute","loi":{"vi":"Nếu cả hai cùng đếm 10 giây thì có so được không?","en":"If both counted for 10 seconds, could you compare them?"}}],
          {"vi":"20 giây gấp đôi 10 giây, 26 nhịp gấp đôi 13 nhịp. Vậy cứ 10 giây mỗi bạn đều có 13 nhịp.","en":"20 seconds is twice 10 seconds, and 26 beats is twice 13 beats. So each has 13 beats every 10 seconds."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Pupil"},{"vi":"Đếm","en":"Time"},{"vi":"Số nhịp","en":"Beats"}],"hang":[["Khoa",{"vi":"10 giây","en":"10 s"},"13"],["Lan",{"vi":"20 giây","en":"20 s"},"26"]],"alt":{"vi":"Bảng: Khoa đếm 10 giây được 13 nhịp, Lan đếm 20 giây được 26 nhịp.","en":"Table: Khoa counted 13 beats in 10 seconds, Lan counted 26 beats in 20 seconds."}}),
        q("s3-cr-pulse-tt8", "s3-circulation", 3,
          {"vi":"Bé cùng bố thử đo nhịp mạch cổ tay lúc ngồi yên và sau khi đi bộ nhanh quanh sân. Việc nào giúp hai lần đếm so sánh công bằng nhất?","en":"You and Dad compare your wrist pulse at rest and after a brisk walk. What makes the comparison fairest?"},
          {"vi":"Đếm cùng 10 giây ở hai lần và đếm ngay khi dừng","en":"Count 10 seconds both times, right after stopping"},
          [{"vi":"Lúc ngồi yên đếm 10 giây, còn sau khi đi bộ đếm 20 giây","en":"Count 10 seconds at rest and 20 seconds after walking","loi":{"vi":"Đếm trong hai khoảng thời gian khác nhau thì số đếm lớn hơn chưa chắc vì tim đập nhanh hơn.","en":"Different counting times make the two numbers unfair to compare."}},
            {"vi":"Đi bộ xong ngồi nghỉ 15 phút rồi mới bắt đầu đếm lần hai","en":"Rest for 15 minutes after walking before taking the second count","loi":{"vi":"Nghỉ lâu tới 15 phút thì tim đã đập chậm lại gần như lúc ngồi yên ban đầu.","en":"After resting 15 minutes, the heart has already slowed back down to resting speed."}},
            {"vi":"Chạy thật nhanh tới khi kiệt sức rồi tự đếm không cần đồng hồ","en":"Sprint until exhausted and count without using a clock","loi":{"vi":"Chỉ nên vận động vừa sức cho an toàn và phải dùng đồng hồ canh đúng cùng số giây.","en":"Exercise safely within your limits and always use a timer for equal seconds."}}],
          {"vi":"Để so sánh công bằng, cần đếm nhịp mạch trong cùng một khoảng thời gian (như 10 giây) và đếm ngay sau khi vừa vận động vừa sức.","en":"To compare fairly, count for the exact same time (such as 10 seconds) immediately after moderate exercise."}),
        q("s3-nv-parts-tt7", "s3-nervous", 0,
          {"vi":"Nhìn sơ đồ khi nghe tiếng bạn gọi phía sau. Huy nói sơ đồ này đúng vì cổ quay lại trước rồi dây thần kinh mới báo tin về não. Huy nói đúng hay sai?","en":"Look at the diagram for hearing a friend call behind you. Huy says it is right because the head turns before nerves report to the brain. Is Huy right or wrong?"},
          {"vi":"Sai, vì dây thần kinh phải đưa tin về não trước rồi mới quay","en":"Wrong, because nerves must send the message to the brain first"},
          [{"vi":"Đúng, vì tai và cổ tự quay lại mà không cần não","en":"Right, because ears and neck turn on their own without the brain","loi":{"vi":"Mọi cử động đều do não điều khiển sau khi nhận tin từ giác quan qua dây thần kinh.","en":"Movements are directed by the brain after nerves carry signals from the senses."}},
            {"vi":"Đúng, vì dây thần kinh chỉ báo tin sau khi quay xong","en":"Right, because nerves only report to the brain after the action ends","loi":{"vi":"Nếu chưa nhận tin từ tai thì não chưa biết có tiếng gọi để ra lệnh quay lại.","en":"Without first receiving the signal from the ears, the brain would not know to turn."}},
            {"vi":"Sai, vì não phải ra lệnh trước khi tai nghe thấy tiếng","en":"Wrong, because the brain gives the order before the ears hear anything","loi":{"vi":"Lúc chưa có tiếng gọi thì não biết chuyện gì để ra lệnh?","en":"Before anyone calls, what would the brain know about?"}}],
          {"vi":"Đường đi đúng là: tai nghe tiếng → dây thần kinh đưa tin về não → não xử lí và ra lệnh → cổ quay lại nhìn. Huy nói sai.","en":"The right order is: ears hear → nerves carry signal to brain → brain sends command → head turns. Huy is wrong."},
          {"loai":"day","o":[{"vi":"1. Tai nghe tiếng","en":"1. Ears hear call"},{"vi":"2. Cổ quay lại","en":"2. Head turns"},{"vi":"3. Dây dẫn tin","en":"3. Nerves send"},{"vi":"4. Não xử lí","en":"4. Brain thinks"}],"alt":{"vi":"Sơ đồ 4 ô nối mũi tên: Tai nghe tiếng, Cổ quay lại, Dây dẫn tin, Não xử lí.","en":"4-box flow: Ears hear call, Head turns, Nerves send, Brain thinks."}}),
        q("s3-nv-parts-tt8", "s3-nervous", 2,
          {"vi":"Bé muốn tự kiểm chứng ở nhà xem da bàn tay có gửi tin về não khi không dùng mắt hay không. Cách thử nào cùng bố mẹ vừa đúng vừa an toàn?","en":"You want to test at home whether hand skin sends signals to the brain without using eyes. Which test with parents is right and safe?"},
          {"vi":"Nhắm mắt, nhờ bố mẹ chạm nhẹ một ngón rồi đoán chỗ","en":"Close eyes, let a parent tap a finger, and name it"},
          [{"vi":"Mở mắt nhìn chằm chằm vào bàn tay lúc bố mẹ chạm vào","en":"Keep your eyes wide open watching while a parent taps your hand","loi":{"vi":"Nếu mở mắt nhìn thì mắt cũng báo tin về não, không tách riêng được cảm nhận của da tay.","en":"If eyes stay open, sight also tells the brain, so you are not testing skin alone."}},
            {"vi":"Nhắm mắt rồi tự đưa tay chạm gần ấm nước đang sôi 100 °C","en":"Close your eyes and reach near a kettle of 100 °C boiling water","loi":{"vi":"Chạm gần nước sôi rất nguy hiểm vì gây bỏng nặng; chỉ thử bằng cách chạm tay nhẹ nhàng.","en":"Reaching near boiling water causes severe burns; only use a gentle touch."}},
            {"vi":"Đứng một mình nhắm mắt chạy thật nhanh trong phòng khách","en":"Close your eyes and run fast around the living room alone","loi":{"vi":"Nhắm mắt chạy dễ va đập vào bàn ghế gây chấn thương đầu và không thử được cảm nhận da tay.","en":"Running with eyes shut risks serious bumps and does not test hand skin."}}],
          {"vi":"Khi nhắm mắt và nhờ bố mẹ chạm nhẹ vào một ngón tay, bé vẫn nói đúng vị trí nhờ da nhận cảm giác và dây thần kinh báo tin về não.","en":"With eyes closed, naming the gently tapped finger shows that skin receptors and nerves report touch to the brain."}),
        q("s3-nv-protect-tt7", "s3-nervous", 2,
          {"vi":"Hai đồng hồ ghi giờ đi ngủ buổi tối và thức dậy buổi sáng của Ngọc. Ngọc nói ngủ 9 giờ 30 phút là đủ giấc cho não. Ngọc nói đúng hay sai?","en":"The clocks show Ngoc's bedtime and wake-up time. Ngoc says 9 hours 30 minutes is enough sleep for the brain. Is Ngoc right or wrong?"},
          {"vi":"Đúng, vì trẻ lớp 3 cần ngủ đủ 9 đến 10 giờ","en":"Right, Year 3 children need 9 to 10 hours of sleep"},
          [{"vi":"Sai, vì từ 9 giờ tối tới 6 giờ 30 chỉ 3 giờ","en":"Wrong, because 9:00 pm to 6:30 am is only 3 hours 30 minutes","loi":{"vi":"Hãy đếm tiếp qua mốc 12 giờ đêm: từ 9 giờ tới 12 giờ là 3 giờ, cộng thêm 6 giờ 30 phút nữa.","en":"Count across midnight: 3 hours from 9 to 12, plus 6 hours 30 minutes more."}},
            {"vi":"Sai, vì ngủ hơn 9 giờ là quá lâu làm quên bài","en":"Wrong, because 9 hours 30 minutes is too long and makes the brain forget","loi":{"vi":"Ngủ đủ 9–10 giờ không làm quên bài mà giúp não bộ nghỉ ngơi, hôm sau học tỉnh táo hơn.","en":"Getting 9–10 hours helps the brain rest and stay sharp the next day."}},
            {"vi":"Đúng, vì trẻ em chỉ cần ngủ 5 giờ là thừa sức","en":"Right, because children only need 5 hours of sleep per night","loi":{"vi":"Ngủ 5 giờ là thiếu ngủ nặng, khiến cơ quan thần kinh mệt mỏi. Hãy nhớ mức 9–10 giờ.","en":"5 hours is far too little and tires the brain. Recall the 9–10 hour need."}}],
          {"vi":"Từ 9 giờ tối đến 6 giờ 30 sáng hôm sau là 3 giờ + 6 giờ 30 phút = 9 giờ 30 phút, nằm gọn trong mức 9–10 giờ tốt cho não. Ngọc nói đúng.","en":"From 9:00 pm to 6:30 am is 9 hours 30 minutes, right inside the healthy 9–10 hour range for the brain. Ngoc is right."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":0,"nhan":{"vi":"Đi ngủ tối","en":"Bedtime"}},{"gio":6,"phut":30,"nhan":{"vi":"Dậy sáng","en":"Wake up"}}],"alt":{"vi":"Hai đồng hồ: Đi ngủ tối lúc 9 giờ đúng, Dậy sáng lúc 6 giờ 30 phút.","en":"Two clocks: Bedtime at 9:00, Wake up at 6:30."}}),
        q("s3-nv-protect-tt8", "s3-nervous", 0,
          {"vi":"Trước khi ngồi sau xe máy cùng bố mẹ đi ra chợ gần nhà, bước kiểm tra mũ bảo hiểm nào giúp bảo vệ não đúng cách nhất?","en":"Before riding on a motorbike with parents to a nearby market, which helmet check protects the brain best?"},
          {"vi":"Đội mũ vừa đầu, không lắc lỏng và cài quai chắc chắn dưới cằm","en":"Wear a snug helmet that does not wobble and fasten the chin strap"},
          [{"vi":"Chỉ đặt mũ lên đầu không cài quai vì đoạn đường đi rất gần","en":"Rest the helmet on your head unfastened since the ride is short","loi":{"vi":"Tai nạn bất ngờ có thể xảy ra ngay trên đoạn đường ngắn; không cài quai mũ sẽ văng ra.","en":"Accidents can happen on short trips too; an unfastened helmet can fly off."}},
            {"vi":"Mượn chiếc mũ thật rộng của người lớn đội cho thoáng mát","en":"Borrow an adult's oversized helmet so it feels airy","loi":{"vi":"Mũ rộng dễ lắc lư, xô lệch khi đi xe nên không bảo vệ chắc chắn cho hộp sọ và não.","en":"An oversized helmet wobbles and shifts, failing to protect the skull and brain."}},
            {"vi":"Đội chiếc mũ lưỡi trai vải mềm thay cho mũ bảo hiểm","en":"Wear a soft fabric cap instead of a helmet","loi":{"vi":"Mũ vải chỉ che nắng, không có lớp vỏ cứng chịu va đập để bảo vệ hộp sọ và não.","en":"A fabric cap only blocks sun and cannot protect the skull from impacts."}}],
          {"vi":"Dù đi gần hay xa, mũ bảo hiểm phải vừa vặn với đầu và được cài quai chắc chắn mới bảo vệ được hộp sọ và bộ não.","en":"Whether the trip is short or long, only a properly fitted, strapped helmet protects the skull and brain."}),
        q("s3-nv-apply-tt7", "s3-nervous", 3,
          {"vi":"Biểu đồ tranh ghi số giờ ngủ đêm qua của 3 bạn lớp 3, mỗi hình 2 giờ. Có bạn nói Cường ngủ 6 giờ vẫn khoẻ như An vì trẻ chỉ cần 5 giờ. Hợp lí không?","en":"The pictogram shows sleep hours for 3 Year 3 pupils, each symbol = 2 hours. A pupil says Cuong’s 6 hours is enough since 5 hours suffices. Reasonable?"},
          {"vi":"Không, vì ngủ 6 giờ là thiếu ngủ, dễ làm não mệt","en":"No, 6 hours is too little and tires the brain"},
          [{"vi":"Hợp lí, vì ngủ ít giúp có thêm giờ xem điện thoại","en":"Reasonable, because sleeping less leaves more evening screen time","loi":{"vi":"Thức khuya xem màn hình khiến não không được nghỉ đủ, sáng hôm sau dễ buồn ngủ và kém tập trung.","en":"Late screen time stops the brain from resting, leaving you tired the next morning."}},
            {"vi":"Hợp lí, vì An ngủ 10 giờ là quá nhiều không tốt cho não","en":"Reasonable, because An's 10 hours is too much for the brain","loi":{"vi":"Mức ngủ tốt cho trẻ lớp 3 là khoảng 9 đến 10 giờ mỗi đêm, nên 10 giờ của An rất hợp lí.","en":"9 to 10 hours per night is healthy for Year 3 children, so An's 10 hours is right."}},
            {"vi":"Không, vì Cường chỉ ngủ có 3 giờ theo số hình trong biểu đồ","en":"No, because Cuong only slept 3 hours according to the symbols","loi":{"vi":"Mỗi hình ứng với 2 giờ nên 3 hình là 3 × 2 = 6 giờ; mức 6 giờ vẫn thiếu so với 9–10 giờ.","en":"Each symbol equals 2 hours, so 3 symbols mean 6 hours — still short of 9–10 hours."}}],
          {"vi":"An ngủ 5 × 2 = 10 giờ, Bình ngủ 9 giờ (đủ giấc), còn Cường chỉ ngủ 3 × 2 = 6 giờ nên thiếu ngủ và dễ mệt mỏi thần kinh.","en":"An slept 10 hours and Binh slept 9 hours (enough), while Cuong slept only 6 hours, tiring the nervous system."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"giờ","en":"hours"},"hang":[{"soHinh":5,"nhan":{"vi":"An","en":"An"}},{"soHinh":4.5,"nhan":{"vi":"Bình","en":"Binh"}},{"soHinh":3,"nhan":{"vi":"Cường","en":"Cuong"}}],"alt":{"vi":"Biểu đồ tranh số giờ ngủ (mỗi hình 2 giờ): An 5 hình, Bình 4 hình rưỡi, Cường 3 hình.","en":"Pictogram of sleep hours (each symbol = 2 hours): An 5, Binh 4.5, Cuong 3."}}),
        q("s3-nv-apply-tt8", "s3-nervous", 1,
          {"vi":"Sáng mai lớp có bài kiểm tra. Cách sắp xếp buổi tối nào giúp não làm việc tốt nhất vào sáng mai?","en":"There is a test at school tomorrow morning. Which evening plan helps your brain work best tomorrow?"},
          {"vi":"Ôn bài sớm, soạn cặp rồi ngủ lúc 9 giờ tối","en":"Revise early, pack your bag, then sleep at 9 pm"},
          [{"vi":"Ôn tới 11 giờ đêm để nhớ được nhiều hơn","en":"Revise until 11 pm to remember more","loi":{"vi":"Tính xem từ 11 giờ đêm tới 6 giờ sáng ngủ được mấy giờ. Đã đủ chưa?","en":"How many hours of sleep are there from 11 pm to 6 am? Is that enough?"}},
            {"vi":"Ngủ sớm rồi dậy lúc 3 giờ sáng học tiếp","en":"Sleep early, then get up at 3 am to study","loi":{"vi":"Ngủ từ 9 giờ tối tới 3 giờ sáng là mấy giờ? So với mức trẻ lớp 3 cần.","en":"How long is it from 9 pm to 3 am? Compare it with what Year 3 children need."}},
            {"vi":"Ôn xong xem phim tới khuya cho đỡ lo","en":"Revise, then watch films until late to stop worrying","loi":{"vi":"Xem phim khuya thì mắt và não có được nghỉ không?","en":"Do your eyes and brain rest while you watch films late?"}}],
          {"vi":"Trẻ lớp 3 cần ngủ khoảng 9 đến 10 giờ. Ôn sớm rồi ngủ lúc 9 giờ thì não được nghỉ đủ, sáng mai tỉnh táo.","en":"Year 3 children need about 9 to 10 hours of sleep. Revising early and sleeping at 9 pm gives the brain enough rest."})
      ]
    },
    {
      id: "tnxh3-ul-dia-cau-dia-hinh", title: {"vi":"TNXH 3 · Xét kết luận, chọn cách thử: địa cầu, khí hậu và địa hình","en":"Science 3 · Check a claim, choose a test: globe, climate and landforms"}, goal: GOAL,
      levels: [
        lv("s3-cz-map", "Xích đạo, hai bán cầu và vị trí Việt Nam", "Equator, hemispheres and location of Viet Nam"),
        lv("s3-cz-zones", "Đặc điểm năm đới khí hậu trên Trái Đất", "Features of the five climate zones on Earth"),
        lv("s3-cz-apply", "Góc chiếu Mặt Trời và chuẩn bị đồ theo khí hậu", "Sunlight angle and packing for climates"),
        lv("s3-lf-land", "Phân biệt núi, đồi, cao nguyên và đồng bằng", "Distinguishing mountains, hills, plateaus and plains"),
        lv("s3-lf-water", "Sông, hồ, đại dương và vị trí châu Á", "Rivers, lakes, oceans and locating Asia")
      ],
      questions: [
        q("s3-cz-map-tt7", "s3-climate-zones", 1,
          {"vi":"Trên quả địa cầu, Việt Nam nằm ở phía trên và khá gần đường xích đạo. Một bạn nói Việt Nam thuộc bán cầu Bắc. Bạn ấy nói có hợp lí không?","en":"On a globe, Vietnam lies above the equator and quite near it. A pupil says Vietnam is in the Northern Hemisphere. Is this reasonable?"},
          {"vi":"Hợp lí, vì từ xích đạo lên cực Bắc đều là bán cầu Bắc","en":"Reasonable, because everything from the equator up to the North Pole is the Northern Hemisphere"},
          [{"vi":"Hợp lí, vì nước nào ở gần xích đạo cũng thuộc bán cầu Bắc","en":"Reasonable, because every country near the equator is in the Northern Hemisphere","loi":{"vi":"Tìm một nước ở gần xích đạo nhưng nằm phía dưới xem sao.","en":"Find a country near the equator but below it. What about that one?"}},
            {"vi":"Không, vì chỉ những nơi có băng tuyết mới thuộc bán cầu Bắc","en":"No, because only icy places are in the Northern Hemisphere","loi":{"vi":"Hai bán cầu được chia bằng một đường. Đó là đường nào?","en":"One line divides the two hemispheres. Which line is it?"}},
            {"vi":"Không, vì ở gần xích đạo thì không thuộc bán cầu nào","en":"No, because places near the equator are in neither hemisphere","loi":{"vi":"Chỉ tay vào Việt Nam xem nằm đúng trên đường xích đạo hay lệch về một phía.","en":"Point to Vietnam. Is it right on the equator or on one side of it?"}}],
          {"vi":"Đường xích đạo chia Trái Đất thành hai nửa. Việt Nam ở phía trên đường này nên thuộc bán cầu Bắc, dù khá gần xích đạo.","en":"The equator divides Earth into two halves. Vietnam is above this line, so it is in the Northern Hemisphere, even though it is near the equator."}),
        q("s3-cz-map-tt8", "s3-climate-zones", 3,
          {"vi":"Muốn xem một đất nước trên quả địa cầu nằm ở bán cầu Bắc hay bán cầu Nam, con cần tìm đường nào trước tiên?","en":"To check whether a country on a globe is in the Northern or Southern Hemisphere, what should you locate first?"},
          {"vi":"Tìm đường xích đạo vòng quanh giữa quả địa cầu, cách đều hai cực","en":"Find the equator circling the middle, midway between both poles"},
          [{"vi":"Xem nước đó có giáp biển hay không","en":"See if that country is next to the sea","loi":{"vi":"Nước giáp biển có ở cả hai nửa địa cầu không? Thử tìm vài nước.","en":"Are there countries by the sea in both halves of the globe? Try to find some."}},
            {"vi":"Xem màu sơn của đất nước đó đậm hay nhạt trên quả địa cầu","en":"Check whether the country's colour on the globe is dark or light","loi":{"vi":"Màu trên quả địa cầu chỉ giúp phân biệt các vùng hay quốc gia, không chia hai bán cầu.","en":"Map colours distinguish regions or countries, not the two hemispheres."}},
            {"vi":"Xem nước đó ở bên trái hay bên phải quả địa cầu","en":"See if that country is on the left or right of the globe","loi":{"vi":"Xoay quả địa cầu nửa vòng thì bên trái, bên phải có đổi không?","en":"Turn the globe half way round. Do left and right change?"}}],
          {"vi":"Đường xích đạo nằm giữa, cách đều cực Bắc và cực Nam, chia Trái Đất thành bán cầu Bắc (phía trên) và bán cầu Nam (phía dưới).","en":"The equator runs midway between the poles, dividing Earth into the Northern and Southern Hemispheres."}),
        q("s3-cz-zones-tt7", "s3-climate-zones", 0,
          {"vi":"Nhìn bảng khí hậu ba vùng. My nói Vùng 2 thuộc đới ôn hoà vì không quá nóng cũng không quá lạnh và có bốn mùa. My nói đúng hay sai?","en":"Look at the climate table for 3 regions. My says Region 2 is temperate because it is mild with four seasons. Is My right or wrong?"},
          {"vi":"Đúng, vì đới ôn hoà mát mẻ vừa phải và có bốn mùa","en":"Right, temperate zones are mild with four seasons"},
          [{"vi":"Sai, vì đới ôn hoà luôn có băng tuyết phủ trắng quanh năm","en":"Wrong, because temperate zones have snow and ice all year","loi":{"vi":"Nơi băng tuyết gần như quanh năm là đới lạnh, không phải đới ôn hoà.","en":"Snow and ice almost all year describes the polar zone, not the temperate zone."}},
            {"vi":"Sai, vì đới ôn hoà nóng quanh năm giống Vùng 1","en":"Wrong, because temperate zones are hot all year like Region 1","loi":{"vi":"Nóng quanh năm quanh xích đạo là đặc điểm của đới nóng, không phải đới ôn hoà.","en":"Hot all year near the equator describes the tropical zone, not the temperate zone."}},
            {"vi":"Đúng, vì Trái Đất chỉ có duy nhất một đới ôn hoà ở giữa","en":"Right, because Earth has only one temperate zone in the middle","loi":{"vi":"Đới nằm ở giữa quanh xích đạo là đới nóng; mỗi bán cầu đều có một đới ôn hoà (tất cả 2 đới).","en":"The tropical zone is in the middle; there are two temperate zones, one in each hemisphere."}}],
          {"vi":"Đới ôn hoà nằm giữa đới nóng và đới lạnh, có thời tiết không quá nóng hay quá lạnh và đủ bốn mùa rõ rệt. My nói đúng.","en":"Temperate zones lie between tropical and polar zones, with mild weather and four clear seasons. My is right."},
          {"loai":"bang","cot":[{"vi":"Vùng","en":"Region"},{"vi":"Thời tiết","en":"Weather"},{"vi":"Số mùa","en":"Seasons"}],"hang":[[{"vi":"Vùng 1","en":"Region 1"},{"vi":"Nóng ấm","en":"Hot"},{"vi":"Quanh năm","en":"All year"}],[{"vi":"Vùng 2","en":"Region 2"},{"vi":"Ôn hoà","en":"Mild"},{"vi":"4 mùa rõ","en":"4 clear"}],[{"vi":"Vùng 3","en":"Region 3"},{"vi":"Băng giá","en":"Freezing"},{"vi":"Lạnh mãi","en":"Cold all"}]],"alt":{"vi":"Bảng 3 vùng: Vùng 1 nóng ấm quanh năm; Vùng 2 ôn hoà, 4 mùa rõ; Vùng 3 băng giá lạnh mãi.","en":"Table of 3 regions: Region 1 hot all year; Region 2 mild, 4 clear seasons; Region 3 freezing cold."}}),
        q("s3-cz-zones-tt8", "s3-climate-zones", 2,
          {"vi":"Muốn biết một thành phố thuộc đới nóng hay đới ôn hoà, cách tìm hiểu nào chính xác nhất?","en":"To find out whether a city is in the tropical or temperate zone, which way is most accurate?"},
          {"vi":"Xem vị trí trên địa cầu và thời tiết thường gặp nhiều năm","en":"Check its globe position and typical weather over many years"},
          [{"vi":"Chỉ đo nhiệt độ một buổi sáng hôm nay rồi kết luận ngay","en":"Measure the temperature on just one morning and decide","loi":{"vi":"Trời một ngày là thời tiết, có thể gặp ngày lạnh đột xuất; khí hậu phải xét trong nhiều năm.","en":"One morning is just weather; climate depends on patterns over many years."}},
            {"vi":"Hỏi xem thành phố đó có nhiều nhà cao tầng hay không","en":"Check whether the city has many tall buildings","loi":{"vi":"Nhà cao tầng không quyết định đới khí hậu; phải dựa vào vị trí so với xích đạo và khí hậu nhiều năm.","en":"Tall buildings do not determine climate zones; check position and long-term climate."}},
            {"vi":"Chỉ hỏi xem mùa đông nơi đó có từng có ngày rét hay không","en":"Ask only if winter there ever has a cold day","loi":{"vi":"Việt Nam có mùa đông rét ở miền Bắc nhưng phần lớn năm vẫn nóng ấm nên vẫn thuộc đới nóng.","en":"Northern Vietnam has cool winter days yet remains in the tropical zone overall."}}],
          {"vi":"Khí hậu là thời tiết thường gặp nhiều năm và gắn với vị trí gần xích đạo hay gần cực, nên cần xem cả vị trí địa cầu lẫn thời tiết nhiều năm.","en":"Climate reflects multi-year weather patterns and distance from the equator, so check both globe position and long-term weather."}),
        q("s3-cz-apply-tt7", "s3-climate-zones", 2,
          {"vi":"Hai nhiệt kế đo ngoài sân lúc sáng sớm và buổi trưa cùng ngày nắng. Có bạn nói trưa nóng hơn 12 °C vì buổi trưa Trái Đất chạy gần Mặt Trời hơn. Giải thích này có đúng không?","en":"Two thermometers show early morning and noon outside on a sunny day. A pupil says noon is 12 °C hotter because Earth moves closer to the Sun at noon. Is this right?"},
          {"vi":"Không, vì buổi trưa nắng chiếu gần thẳng nên tập trung nhiều nhiệt","en":"No, because noon sunlight shines nearly straight down, concentrating heat"},
          [{"vi":"Đúng, vì buổi trưa Mặt Trời hạ thấp sát mái nhà hơn sáng sớm","en":"Right, because the Sun drops closer to rooftops at noon","loi":{"vi":"Mặt Trời ở rất xa và buổi trưa lên cao hơn chứ không gần hơn; điều đổi là góc chiếu tia nắng.","en":"The Sun is very far away and higher at noon; what changes is the angle of sunlight."}},
            {"vi":"Đúng, vì buổi trưa Mặt Trời to gấp đôi lúc sáng sớm","en":"Right, because the Sun is twice as big at noon","loi":{"vi":"Kích thước Mặt Trời không đổi trong ngày; hãy nghĩ xem tia nắng trưa chiếu thẳng hay chiếu xiên.","en":"The Sun's size does not change; think about straight versus slanted sunbeams."}},
            {"vi":"Không, vì buổi trưa chỉ nóng hơn sáng sớm có 10 °C","en":"No, because noon is only 10 °C hotter than morning","loi":{"vi":"Hãy trừ lại hai số trên nhiệt kế: 36 − 24 bằng mấy, rồi xem lí do vì sao trưa nóng hơn.","en":"Subtract the two readings (36 − 24) again, then check why noon feels hotter."}}],
          {"vi":"36 − 24 = 12 °C là đúng, nhưng lí do là buổi trưa Mặt Trời lên cao, nắng chiếu gần thẳng nên tập trung nhiệt hơn lúc sáng nắng xiên.","en":"36 − 24 = 12 °C is right, but the reason is that noon sunlight shines nearly straight down rather than slanted."},
          {"loai":"nhiet-ke","cot":[{"do":24,"nhan":{"vi":"Sáng sớm","en":"Morning"}},{"do":36,"nhan":{"vi":"Buổi trưa","en":"Noon"}}],"alt":{"vi":"Hai nhiệt kế: Sáng sớm chỉ 24 °C, Buổi trưa chỉ 36 °C.","en":"Two thermometers: Morning shows 24 °C, Noon shows 36 °C."}}),
        q("s3-cz-apply-tt8", "s3-climate-zones", 0,
          {"vi":"Trong phòng tối, bé muốn dùng đèn pin và tờ giấy để thử xem nắng chiếu thẳng hay xiên trải rộng hơn. Cách làm nào đúng và an toàn?","en":"In a dark room, you use a torch and paper to test straight versus slanted light. Which method is right and safe?"},
          {"vi":"Chiếu thẳng rồi nghiêng đèn cùng khoảng cách, không chiếu vào mắt","en":"Shine straight then slanted at equal distance, never into eyes"},
          [{"vi":"Ra sân nhìn thẳng lên Mặt Trời buổi trưa rồi nhìn lúc chiều","en":"Go outside and stare straight at the Sun at noon and dusk","loi":{"vi":"Nhìn thẳng vào Mặt Trời rất nguy hiểm, có thể làm hỏng mắt. Dùng đèn pin chiếu xuống giấy mới an toàn.","en":"Looking directly at the Sun can severely harm your eyes. Use a torch on paper safely."}},
            {"vi":"Chiếu thẳng sát giấy, rồi chiếu xiên thì đưa đèn ra xa","en":"Hold the torch close when straight, then far away when slanted","loi":{"vi":"Đổi cả khoảng cách lẫn góc nghiêng thì không công bằng. Hãy giữ nguyên khoảng cách, chỉ đổi góc chiếu.","en":"Changing both distance and angle is unfair. Keep the distance the same and change only the angle."}},
            {"vi":"Chiếu đèn pin thẳng vào mắt bạn để bạn nói lúc nào chói hơn","en":"Shine the torch straight into a friend's eyes to test brightness","loi":{"vi":"Không bao giờ chiếu đèn pin vào mắt người khác vì rất hại mắt; hãy chiếu xuống tờ giấy.","en":"Never shine a torch into anyone's eyes; shine it onto the paper instead."}}],
          {"vi":"Giữ cùng khoảng cách từ đèn pin tới giấy, chỉ đổi từ chiếu thẳng sang chiếu xiên để so độ rộng vệt sáng, và tuyệt đối không chiếu đèn vào mắt.","en":"Keep the torch at the same distance from the paper, change only the angle from straight to slanted, and never shine it into eyes."}),
        q("s3-lf-land-tt7", "s3-landforms", 3,
          {"vi":"Nhìn bảng đặc điểm 3 vùng đất. Quân nói Vùng 2 là cao nguyên chứ không phải đồng bằng. Quân nói đúng hay sai?","en":"Look at the table of 3 land areas. Quan says Area 2 is a plateau, not a plain. Is Quan right or wrong?"},
          {"vi":"Đúng, vì cao nguyên có mặt khá phẳng nhưng nằm cao hơn xung quanh","en":"Right, plateaus are flat yet higher than nearby land"},
          [{"vi":"Sai, vì nơi nào có mặt đất phẳng đều gọi là đồng bằng","en":"Wrong, because any fairly flat land is always called a plain","loi":{"vi":"Cả đồng bằng và cao nguyên đều có mặt khá phẳng; hãy xem thêm cột độ cao trong bảng.","en":"Both plains and plateaus are fairly flat; check the height column in the table."}},
            {"vi":"Sai, vì nơi cao hơn xung quanh phải là ngọn núi có đỉnh nhọn","en":"Wrong, because high land must be a steep mountain peak","loi":{"vi":"Nhìn lại cột mặt đất của Vùng 2 xem có giống sườn núi không.","en":"Look at the surface column for Area 2 again. Is it like a mountainside?"}},
            {"vi":"Đúng, vì cao nguyên là vùng đất thấp hơn cả đồng bằng","en":"Right, because a plateau lies lower than a plain","loi":{"vi":"Hãy đọc lại cột độ cao của Vùng 2 và Vùng 3 để xem nơi nào cao hơn.","en":"Recheck the height column for Area 2 and Area 3 to see which is higher."}}],
          {"vi":"Vùng 2 vừa có bề mặt khá phẳng vừa nhô cao hơn vùng xung quanh nên là cao nguyên, khác với đồng bằng nằm thấp (Vùng 3). Quân nói đúng.","en":"Area 2 is both fairly flat and elevated above nearby land, so it is a plateau rather than a low plain (Area 3). Quan is right."},
          {"loai":"bang","cot":[{"vi":"Vùng","en":"Area"},{"vi":"Độ cao","en":"Height"},{"vi":"Mặt đất","en":"Surface"}],"hang":[[{"vi":"Vùng 1","en":"Area 1"},{"vi":"Rất cao","en":"Very high"},{"vi":"Sườn dốc","en":"Steep"}],[{"vi":"Vùng 2","en":"Area 2"},{"vi":"Nhô cao","en":"High"},{"vi":"Khá phẳng","en":"Flat"}],[{"vi":"Vùng 3","en":"Area 3"},{"vi":"Thấp","en":"Low"},{"vi":"Rộng phẳng","en":"Flat"}]],"alt":{"vi":"Bảng 3 vùng đất: Vùng 1 rất cao, sườn dốc; Vùng 2 nhô cao, khá phẳng; Vùng 3 thấp, rộng phẳng.","en":"Table of 3 areas: Area 1 very high, steep; Area 2 high, flat; Area 3 low, flat."}}),
        q("s3-lf-land-tt8", "s3-landforms", 1,
          {"vi":"Có hai bức ảnh đều chụp mặt đất rộng và khá bằng phẳng. Muốn phân biệt ảnh nào là đồng bằng, ảnh nào là cao nguyên, con cần biết thêm điều gì?","en":"Two photos both show wide, fairly flat land. To tell which is a plain and which is a plateau, what else must you know?"},
          {"vi":"Độ cao của vùng đất đó so với vùng đất xung quanh","en":"How high the land sits compared with the surrounding area"},
          [{"vi":"Màu sắc của bầu trời lúc chụp từng bức ảnh","en":"The colour of the sky when each photo was taken","loi":{"vi":"Màu trời phụ thuộc thời tiết, không giúp phân biệt dạng địa hình đất liền.","en":"Sky colour depends on weather, not on the landform type."}},
            {"vi":"Số ngôi nhà xuất hiện trong mỗi bức ảnh","en":"How many houses appear in each photo","loi":{"vi":"Cả đồng bằng lẫn cao nguyên đều có thể có nhà cửa; hãy nhớ điểm khác nhau chính giữa chúng.","en":"Both plains and plateaus can have houses; recall their main physical difference."}},
            {"vi":"Xem vùng đất đó có cây xanh mọc trên mặt đất hay không","en":"Whether green plants grow on the ground","loi":{"vi":"Cây cỏ mọc được ở cả đồng bằng và cao nguyên, nên không dùng để phân biệt hai dạng này.","en":"Plants grow on both plains and plateaus, so greenery cannot tell them apart."}}],
          {"vi":"Đồng bằng và cao nguyên đều có mặt khá bằng phẳng, nhưng đồng bằng nằm thấp còn cao nguyên nhô cao hơn vùng xung quanh.","en":"Plains and plateaus are both fairly flat, so height above surrounding land tells them apart."}),
        q("s3-lf-water-tt7", "s3-landforms", 1,
          {"vi":"Bảng ghi ba vùng nước. Vùng C rộng tới mức đứng bên này không thấy bờ bên kia. Một bạn vẫn nói đó là hồ. Nói vậy có hợp lí không?","en":"The table shows three areas of water. Area C is so wide that you cannot see the other side. A pupil still says it is a lake. Is this reasonable?"},
          {"vi":"Hợp lí, vì nước ngọt và có đất bao quanh","en":"Reasonable, because it is fresh water with land all around"},
          [{"vi":"Hợp lí, vì nơi nào có nước ngọt cũng là hồ","en":"Reasonable, because any fresh water is a lake","loi":{"vi":"Xem trong bảng còn vùng nào có nước ngọt nữa không.","en":"Look in the table. Is there another area with fresh water?"}},
            {"vi":"Không, vì rộng không thấy bờ thì phải là biển","en":"No, because water that wide must be the sea","loi":{"vi":"Biển khác hồ ở độ rộng hay ở điều gì khác? Đọc hai cột bên phải.","en":"Is width what makes a sea different from a lake? Read the two right-hand columns."}},
            {"vi":"Không, vì nước ngọt thì phải là sông","en":"No, because fresh water must be a river","loi":{"vi":"Nước sông thì đứng yên hay chảy? So với cột đặc điểm.","en":"Does river water stay still or flow? Compare with the feature column."}}],
          {"vi":"Hồ là vùng nước có đất bao quanh, thường là nước ngọt. Có hồ rất rộng nhưng vẫn là hồ.","en":"A lake is water with land all around it, usually fresh. Some lakes are very wide, but they are still lakes."},
          {"loai":"bang","cot":[{"vi":"Vùng","en":"Area"},{"vi":"Đặc điểm","en":"Feature"},{"vi":"Vị nước","en":"Water"}],"hang":[[{"vi":"Vùng A","en":"Area A"},{"vi":"Nối biển","en":"Open sea"},{"vi":"Mặn","en":"Salty"}],[{"vi":"Vùng B","en":"Area B"},{"vi":"Chảy dòng","en":"Flowing"},{"vi":"Ngọt","en":"Fresh"}],[{"vi":"Vùng C","en":"Area C"},{"vi":"Đất bao","en":"Landlocked"},{"vi":"Ngọt","en":"Fresh"}]],"alt":{"vi":"Bảng 3 vùng nước: Vùng A nối biển, nước mặn; Vùng B chảy thành dòng, nước ngọt; Vùng C đất bao quanh, nước ngọt.","en":"Table of 3 water areas: Area A open sea, salty; Area B flowing, fresh; Area C landlocked, fresh."}}),
        q("s3-lf-water-tt8", "s3-landforms", 3,
          {"vi":"Muốn tìm thật nhanh vị trí Việt Nam trên quả địa cầu cỡ lớn, cách tìm nào gọn và đúng nhất?","en":"To quickly find Vietnam on a large globe, which search step is best?"},
          {"vi":"Tìm châu Á ở bán cầu Bắc, gần đường xích đạo và giáp biển","en":"Look in Asia in the Northern Hemisphere, near the equator and sea"},
          [{"vi":"Tìm ở châu Nam Cực gần cực Nam đầy băng tuyết","en":"Look in Antarctica near the icy South Pole","loi":{"vi":"Việt Nam thuộc đới nóng ở bán cầu Bắc, không phải vùng băng giá gần cực Nam.","en":"Vietnam is in the northern tropical zone, not near the icy South Pole."}},
            {"vi":"Tìm ở châu Âu giáp với Đại Tây Dương","en":"Look in Europe next to the Atlantic Ocean","loi":{"vi":"Hãy nhớ lại trong 6 châu lục, Việt Nam nằm ở châu lục nào.","en":"Recall which of the six continents Vietnam belongs to."}},
            {"vi":"Tìm ở giữa đại dương tách biệt hoàn toàn khỏi 6 châu lục","en":"Look in the middle of an ocean far from all six continents","loi":{"vi":"Việt Nam nằm trên châu Á (phần đất liền giáp biển Đông nối ra Thái Bình Dương).","en":"Vietnam lies on the Asian continent along the sea."}}],
          {"vi":"Việt Nam nằm ở châu Á, thuộc bán cầu Bắc, gần đường xích đạo và giáp biển nên tìm theo châu Á giúp thấy ngay.","en":"Vietnam is in Asia, in the Northern Hemisphere near the equator and sea, so locating Asia finds it right away."})
      ]
    },
    {
      id: "tnxh3-ul-vat-lieu-nhiet", title: {"vi":"TNXH 3 · Xét kết luận, chọn cách thử: vật liệu và nhiệt","en":"Science 3 · Check a claim, choose a test: materials and heat"}, goal: GOAL,
      levels: [
        lv("s3-mt-props", "Tính chất cứng, mềm, trong suốt, nổi chìm của vật liệu", "Hard, soft, clear and floating properties of materials"),
        lv("s3-mt-test", "Dẫn nhiệt và thử nghiệm chọn vật liệu", "Heat conduction and testing materials"),
        lv("s3-mt-apply", "Chọn vật liệu phù hợp làm cốc, cửa sổ, hộp", "Choosing materials for cups, windows and boxes"),
        lv("s3-ht-flow", "Chiều truyền nhiệt từ vật nóng sang vật lạnh và nhiệt kế", "Heat flow from hot to cold and thermometers"),
        lv("s3-ht-safe", "Vật dẫn nhiệt, cách nhiệt và đọc nhiệt kế an toàn", "Conductors, insulators and reading thermometers safely"),
        lv("s3-ht-apply", "Chọn muôi, cách giữ ấm và làm nguội an toàn", "Choosing ladles and cooling or keeping drinks warm")
      ],
      questions: [
        q("s3-mt-props-tt7", "s3-materials", 0,
          {"vi":"Nhìn bảng kết quả thử 3 mẫu vật liệu. Chi nói Mẫu 3 có tính chất giống mảnh gỗ chứ không phải viên bi kính. Chi nói đúng hay sai?","en":"Look at the test table for 3 material samples. Chi says Sample 3 matches wood rather than glass. Is Chi right or wrong?"},
          {"vi":"Đúng, vì gỗ cứng, chắn sáng và nổi trên mặt nước","en":"Right, because wood is hard, blocks light, and floats on water"},
          [{"vi":"Sai, vì mảnh gỗ mềm, bấm lún rồi bật lại như Mẫu 1","en":"Wrong, because wood is soft and springs back like Sample 1","loi":{"vi":"Vật liệu bấm lún rồi bật lại là cao su, không phải gỗ. Hãy xem lại tính chất của gỗ.","en":"Springing back when pressed is rubber, not wood. Recheck wood's properties."}},
            {"vi":"Sai, vì mảnh gỗ trong suốt và chìm dưới nước như Mẫu 2","en":"Wrong, because wood is clear and sinks like Sample 2","loi":{"vi":"Trong suốt và chìm là đặc điểm của thuỷ tinh (viên bi kính), còn gỗ chắn sáng và nổi.","en":"Clear and sinking describes glass; wood blocks light and floats."}},
            {"vi":"Đúng, vì cả gỗ và thuỷ tinh đều nổi trên mặt nước","en":"Right, because both wood and glass float on water","loi":{"vi":"Hãy nhìn cột thả nước của Mẫu 2 xem thuỷ tinh nổi hay chìm.","en":"Check the water test column for Sample 2 to see if glass floats or sinks."}}],
          {"vi":"Mẫu 3 cứng, chắn sáng và nổi trên nước — khớp với gỗ; còn viên bi kính cứng, trong suốt và chìm (Mẫu 2). Chi nói đúng.","en":"Sample 3 is hard, opaque, and floats like wood, whereas glass is clear and sinks (Sample 2). Chi is right."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Bấm","en":"Press"},{"vi":"Soi","en":"Light"},{"vi":"Nước","en":"Water"}],"hang":[[{"vi":"Mẫu 1","en":"No. 1"},{"vi":"Mềm","en":"Soft"},{"vi":"Chắn","en":"Opaque"},{"vi":"Nổi","en":"Floats"}],[{"vi":"Mẫu 2","en":"No. 2"},{"vi":"Cứng","en":"Hard"},{"vi":"Trong","en":"Clear"},{"vi":"Chìm","en":"Sinks"}],[{"vi":"Mẫu 3","en":"No. 3"},{"vi":"Cứng","en":"Hard"},{"vi":"Chắn","en":"Opaque"},{"vi":"Nổi","en":"Floats"}]],"alt":{"vi":"Bảng 3 mẫu: Mẫu 1 mềm, chắn sáng, nổi; Mẫu 2 cứng, trong suốt, chìm; Mẫu 3 cứng, chắn sáng, nổi.","en":"Table of 3 samples: No. 1 soft, opaque, floats; No. 2 hard, clear, sinks; No. 3 hard, opaque, floats."}}),
        q("s3-mt-props-tt8", "s3-materials", 2,
          {"vi":"Trên bàn có một tấm bìa cứng và một tấm nhựa đục cùng màu xanh. Phép thử nào giúp tìm nhanh tấm không thấm nước?","en":"On a table lie a blue cardboard sheet and a blue opaque plastic sheet. Which test quickly finds the waterproof one?"},
          {"vi":"Nhỏ vài giọt nước lên mỗi tấm xem nước đọng hay thấm vào","en":"Drop a little water on each and see if it beads or soaks in"},
          [{"vi":"Soi chữ qua từng tấm xem tấm nào trong suốt hơn","en":"Hold each sheet over text to see which is clearer","loi":{"vi":"Cả hai tấm đều đục nên soi sáng không cho biết tấm nào thấm nước hay không.","en":"Both sheets are opaque, so a light test will not show which is waterproof."}},
            {"vi":"Cân hai tấm xem tấm nào nặng hơn","en":"Weigh both sheets to see which is heavier","loi":{"vi":"Vật nặng có thấm nước không? Nghĩ tới viên gạch và cái đĩa sứ.","en":"Can a heavy thing soak up water? Think of a brick and a china plate."}},
            {"vi":"Nhìn màu xanh xem tấm nào đậm màu hơn thì không thấm nước","en":"Check which blue is darker because darker sheets are waterproof","loi":{"vi":"Màu sắc không quyết định tính thấm nước; phải thử trực tiếp bằng nước.","en":"Colour does not determine waterproofing; test directly with water."}}],
          {"vi":"Nhỏ vài giọt nước lên từng tấm: nước thấm vào tấm bìa còn đọng giọt trên tấm nhựa không thấm nước.","en":"Dropping water on each shows water soaking into cardboard while beading up on waterproof plastic."}),
        q("s3-mt-test-tt7", "s3-materials", 2,
          {"vi":"Một bạn thử xem bóng cao su hay bóng gỗ nảy cao hơn và ghi cách làm vào bảng. Phép thử này có công bằng không?","en":"A pupil tests whether a rubber ball or a wooden ball bounces higher and writes the method in the table. Is this test fair?"},
          {"vi":"Công bằng, vì chỉ có vật liệu làm bóng là khác nhau","en":"Fair, because only the material of the balls is different"},
          [{"vi":"Công bằng, vì bóng nào được thả cũng sẽ nảy","en":"Fair, because any ball that is dropped will bounce","loi":{"vi":"Nếu một bóng thả từ mái nhà, một bóng thả từ mặt bàn thì so có công bằng không?","en":"If one ball fell from a roof and one from a table, would that be fair?"}},
            {"vi":"Không, vì bóng gỗ cứng nên phải thả từ cao hơn","en":"No, because the wooden ball is hard and must be dropped from higher up","loi":{"vi":"Thả bóng gỗ cao hơn thì khi kết quả khác nhau, con biết là do gỗ hay do độ cao?","en":"If the wooden ball drops from higher up, is a different result due to wood or to height?"}},
            {"vi":"Không, vì hai quả bóng phải làm bằng cùng một thứ","en":"No, because both balls must be made of the same material","loi":{"vi":"Hai bóng giống hệt nhau thì so được cao su với gỗ không?","en":"With two identical balls, could you compare rubber with wood?"}}],
          {"vi":"Bạn ấy muốn so cao su với gỗ nên chỉ đổi vật liệu. Độ cao thả và mặt sân giữ như nhau, vậy là công bằng.","en":"The pupil wants to compare rubber with wood, so only the material changes. The drop height and the floor stay the same, so the test is fair."},
          {"loai":"bang","cot":[{"vi":"Bóng","en":"Ball"},{"vi":"Thả cao","en":"Drop"},{"vi":"Mặt sân","en":"Floor"}],"hang":[[{"vi":"Cao su","en":"Rubber"},"1 m",{"vi":"Gạch","en":"Tile"}],[{"vi":"Gỗ","en":"Wood"},"1 m",{"vi":"Gạch","en":"Tile"}]],"alt":{"vi":"Bảng cách thử: bóng cao su thả từ 1 m xuống sân gạch, bóng gỗ thả từ 1 m xuống sân gạch.","en":"Test table: rubber ball dropped from 1 m onto tiles, wooden ball dropped from 1 m onto tiles."}}),
        q("s3-mt-test-tt8", "s3-materials", 0,
          {"vi":"Bé muốn kiểm tra xem vỏ chai nhựa mỏng có trong suốt giống tấm kính không. Cách thử nào đơn giản và cho kết quả rõ nhất?","en":"You want to check if a thin plastic bottle is as transparent as glass. Which simple test gives the clearest answer?"},
          {"vi":"Đặt vỏ chai lên trang chữ rồi nhìn xem có đọc rõ chữ không","en":"Place it over printed text and see if the letters read clearly"},
          [{"vi":"Thả vỏ chai nhựa vào chậu nước xem nó nổi hay chìm","en":"Drop the plastic bottle into water to see if it floats","loi":{"vi":"Thả nước chỉ kiểm tra nổi hay chìm, không cho biết ánh sáng có đi qua vỏ chai không.","en":"Floating tests buoyancy, not whether light passes clearly through the plastic."}},
            {"vi":"Bóp nhẹ vỏ chai xem nó cứng hay mềm hơn tấm kính","en":"Squeeze the bottle to see if it is softer than glass","loi":{"vi":"Bóp thử chỉ kiểm tra độ cứng hay mềm, không đo tính trong suốt.","en":"Squeezing checks hardness, not transparency."}},
            {"vi":"Nhúng vỏ chai vào nước ấm xem nó có nóng nhanh không","en":"Dip the bottle in warm water to see if it heats fast","loi":{"vi":"Nhúng nước ấm dùng để thử tính dẫn nhiệt, không thử tính trong suốt.","en":"Warm water tests heat conduction, not transparency."}}],
          {"vi":"Tính trong suốt thể hiện ở việc cho ánh sáng đi qua để nhìn rõ vật phía sau, nên đặt lên trang chữ hoặc soi đèn là phép thử đúng.","en":"Transparency means letting light through clearly, so placing it over text is the right test."}),
        q("s3-mt-apply-tt7", "s3-materials", 3,
          {"vi":"Nhìn bảng 3 chiếc cốc đựng nước ấm cho em nhỏ hay làm rơi. Bình chọn Cốc 1 vì trong suốt đẹp mắt nên an toàn nhất. Bình nói đúng hay sai?","en":"Look at the table of 3 warm-water cups for a toddler who drops things. Binh picks Cup 1 as safest because it is clear. Is Binh right or wrong?"},
          {"vi":"Sai, vì cốc thuỷ tinh rơi dễ vỡ sắc nhọn gây đứt tay","en":"Wrong, because glass shatters into sharp pieces if dropped"},
          [{"vi":"Đúng, vì nhìn thấy nước bên trong giúp cốc không bao giờ rơi","en":"Right, because seeing the water keeps the cup from dropping","loi":{"vi":"Trong suốt không làm cốc bớt vỡ; với em nhỏ hay làm rơi, độ bền khó vỡ mới là ưu tiên hàng đầu.","en":"Being clear does not prevent shattering; shatter resistance comes first when drops happen."}},
            {"vi":"Đúng, vì thuỷ tinh mềm hơn nhựa nên rơi xuống sẽ nảy lên","en":"Right, because glass is softer than plastic and bounces back","loi":{"vi":"Thuỷ tinh cứng nhưng giòn và rất dễ vỡ, không mềm đàn hồi như cao su.","en":"Glass is hard and brittle, not soft or bouncy like rubber."}},
            {"vi":"Sai, vì nên chọn Cốc 3 bằng kim loại dẫn nhiệt thật nhanh","en":"Wrong, because metal Cup 3 conducts heat fastest so it is safest","loi":{"vi":"Cốc kim loại đựng nước ấm sẽ làm nóng tay rất nhanh; hãy xem lại Cốc 2 trong bảng.","en":"A metal cup heats up hands quickly; check Cup 2 in the table."}}],
          {"vi":"Thuỷ tinh rơi dễ vỡ thành mảnh sắc nguy hiểm, còn cốc nhựa cứng có quai (Cốc 2) vừa nhẹ, khó vỡ vừa đỡ nóng tay. Bình nói sai.","en":"Glass shatters dangerously when dropped; a sturdy handled plastic cup (Cup 2) is light, durable, and cooler to hold. Binh is wrong."},
          {"loai":"bang","cot":[{"vi":"Cốc","en":"Cup"},{"vi":"Chất liệu","en":"Material"},{"vi":"Khi rơi","en":"If drop"}],"hang":[[{"vi":"Cốc 1","en":"Cup 1"},{"vi":"Thuỷ tinh","en":"Glass"},{"vi":"Dễ vỡ","en":"Breaks"}],[{"vi":"Cốc 2","en":"Cup 2"},{"vi":"Nhựa tốt","en":"Plastic"},{"vi":"Khó vỡ","en":"Sturdy"}],[{"vi":"Cốc 3","en":"Cup 3"},{"vi":"Kim loại","en":"Metal"},{"vi":"Nóng tay","en":"Gets hot"}]],"alt":{"vi":"Bảng 3 cốc: Cốc 1 thuỷ tinh dễ vỡ; Cốc 2 nhựa tốt khó vỡ; Cốc 3 kim loại nóng tay.","en":"Table of 3 cups: Cup 1 glass breaks; Cup 2 plastic sturdy; Cup 3 metal gets hot."}}),
        q("s3-mt-apply-tt8", "s3-materials", 1,
          {"vi":"Xưởng đồ bếp muốn làm chiếc xoong vừa nấu canh nhanh chín vừa cầm không nóng tay. Cách chọn vật liệu nào đúng nhất?","en":"A kitchen workshop wants a saucepan that cooks soup fast yet stays cool to hold. Which material pair is best?"},
          {"vi":"Thân xoong bằng kim loại dẫn nhiệt tốt, quai bọc nhựa hoặc gỗ","en":"Metal pan body to conduct heat, plastic or wood handles"},
          [{"vi":"Thân xoong bằng gỗ cho nhẹ, quai cầm bằng kim loại cho chắc","en":"Wood pan body for lightness, metal handles for strength","loi":{"vi":"Gỗ không chịu được lửa bếp và dẫn nhiệt kém, còn quai kim loại trần dễ làm bỏng tay.","en":"Wood burns on a stove and insulates poorly for cooking, while bare metal handles burn hands."}},
            {"vi":"Cả thân xoong lẫn quai cầm đều làm bằng nhựa cứng chịu lực","en":"Both pan body and handles made of sturdy plastic","loi":{"vi":"Nhựa dẫn nhiệt kém và không đặt trực tiếp lên lửa nấu canh được.","en":"Plastic conducts heat poorly and cannot sit directly on stove flames."}},
            {"vi":"Cả thân xoong lẫn quai cầm đều làm bằng thuỷ tinh mỏng trong suốt","en":"Both pan body and handles made of thin clear glass","loi":{"vi":"Thuỷ tinh mỏng rất dễ vỡ khi va chạm hoặc gặp nhiệt cao, không an toàn làm xoong.","en":"Thin glass shatters easily from bumps or high heat, making it unsafe."}}],
          {"vi":"Kim loại dẫn nhiệt tốt và chịu lửa nên hợp làm thân xoong; nhựa và gỗ dẫn nhiệt kém nên hợp bọc quai cầm tránh bỏng tay.","en":"Metal conducts heat well and withstands stove heat for the body, while plastic or wood insulates the handles."}),
        q("s3-ht-flow-tt7", "s3-heat", 1,
          {"vi":"Hai nhiệt kế đo hai cốc nước lúc vừa đặt sát nhau. Đức đoán lát nữa Cốc A sẽ còn 40 °C, Cốc B lên 21 °C. Đức đoán có hợp lí không?","en":"Two thermometers show two cups of water just placed side by side. Duc guesses that soon Cup A will be 40 °C and Cup B 21 °C. Is this reasonable?"},
          {"vi":"Hợp lí, vì nhiệt truyền từ cốc nóng sang cốc mát","en":"Reasonable, because heat moves from the hot cup to the cool cup"},
          [{"vi":"Hợp lí, vì nước để một lúc thì cốc nào cũng nguội đi","en":"Reasonable, because every cup of water cools down after a while","loi":{"vi":"Theo lời đoán của Đức, có phải cả hai cốc đều giảm độ không?","en":"In Duc’s guess, do both cups go down?"}},
            {"vi":"Không, vì đặt sát nhau thì hai cốc giữ nguyên độ","en":"No, because cups side by side keep their temperatures","loi":{"vi":"Nhớ lại khi con áp tay lạnh vào cốc nước ấm thì tay thế nào.","en":"Remember holding a warm cup with cold hands. What happened to your hands?"}},
            {"vi":"Không, vì hai cốc sẽ bằng nhau ngay lập tức","en":"No, because the two cups become equal at once","loi":{"vi":"Nhiệt truyền dần dần hay xong trong chớp mắt?","en":"Does heat move little by little or all in a flash?"}}],
          {"vi":"Nhiệt truyền từ vật nóng hơn sang vật mát hơn. Cốc A từ 46 °C giảm dần, cốc B từ 18 °C tăng dần, nên lời đoán hợp lí.","en":"Heat moves from the hotter thing to the cooler one. Cup A goes down from 46 °C and Cup B goes up from 18 °C, so the guess is reasonable."},
          {"loai":"nhiet-ke","cot":[{"do":46,"nhan":{"vi":"Cốc A","en":"Cup A"}},{"do":18,"nhan":{"vi":"Cốc B","en":"Cup B"}}],"alt":{"vi":"Hai nhiệt kế: Cốc A chỉ 46 °C, Cốc B chỉ 18 °C.","en":"Two thermometers: Cup A shows 46 °C, Cup B shows 18 °C."}}),
        q("s3-ht-flow-tt8", "s3-heat", 3,
          {"vi":"Bé muốn biết sau 5 phút cốc nước ấm đã nguội đi bao nhiêu độ. Bé nên làm thế nào?","en":"You want to know how many degrees a cup of warm water cools in 5 minutes. What should you do?"},
          {"vi":"Đọc nhiệt kế ngay, rồi đọc lại sau 5 phút","en":"Read the thermometer now, then again after 5 minutes"},
          [{"vi":"Chờ đủ 5 phút rồi đọc nhiệt kế một lần","en":"Wait 5 minutes, then read the thermometer once","loi":{"vi":"Chỉ có một số đo thì con lấy số nào để so?","en":"With only one reading, what will you compare it with?"}},
            {"vi":"Áp tay vào cốc hai lần rồi nhớ lại cảm giác","en":"Touch the cup twice and remember how it felt","loi":{"vi":"Bàn tay có cho con biết đúng mấy độ C không?","en":"Can your hand tell you exactly how many degrees?"}},
            {"vi":"Đọc nhiệt kế của hai cốc khác nhau cùng một lúc","en":"Read the thermometers of two different cups together","loi":{"vi":"Hai cốc khác nhau thì có kể được chuyện một cốc nguội dần không?","en":"Can two different cups tell you how one cup cooled?"}}],
          {"vi":"Muốn biết nguội đi mấy độ thì cần số đo lúc đầu và lúc sau của cùng một cốc, rồi lấy hiệu.","en":"To find how much it cooled, you need a first and a later reading of the same cup, then subtract."}),
        q("s3-ht-safe-tt7", "s3-heat", 0,
          {"vi":"Nhìn ba nhiệt kế đo ba cốc nước trên bàn. Có bạn nhìn Cốc 3 chỉ 42 °C rồi nói nước đó sắp sôi tới nơi rồi. Nhận xét này có hợp lí không?","en":"Look at three thermometers in three cups. A pupil sees 42 °C in Cup 3 and says it is almost boiling. Is this reasonable?"},
          {"vi":"Không, vì nước sôi tới 100 °C, còn 42 °C chỉ là nước ấm","en":"No, because boiling water is 100 °C, while 42 °C is just warm"},
          [{"vi":"Hợp lí, vì 42 °C cao hơn nhiều 0 °C nên sắp sôi","en":"Reasonable, because 42 °C is well above 0 °C so it is near boiling","loi":{"vi":"Hãy nhớ lại mốc nhiệt độ của nước sôi là bao nhiêu độ C rồi so với 42 °C.","en":"Recall the boiling temperature of water in °C and compare it with 42 °C."}},
            {"vi":"Hợp lí, vì 42 °C nằm gần vạch cao nhất nhiệt kế này","en":"Reasonable, because 42 °C is near the top of this thermometer","loi":{"vi":"Nhiệt kế trên hình chỉ vẽ tới 50 °C để đo nước ấm, không có nghĩa 50 °C là nước sôi.","en":"This thermometer only goes up to 50 °C for warm water; 50 °C is not boiling."}},
            {"vi":"Không, vì nước 42 °C thực ra lạnh hơn cả nước đá đang tan","en":"No, because 42 °C water is actually colder than melting ice","loi":{"vi":"Nước đá đang tan là 0 °C (Cốc 1), thấp hơn 42 °C rất nhiều.","en":"Melting ice is 0 °C (Cup 1), far colder than 42 °C."}}],
          {"vi":"Nước đá đang tan là 0 °C, nước ấm khoảng 40–42 °C, còn nước sôi tới 100 °C (cao hơn 42 °C tới 58 °C). Vì vậy 42 °C chưa phải sắp sôi.","en":"Melting ice is 0 °C, warm water is around 42 °C, and boiling water is 100 °C (58 °C hotter), so 42 °C is not nearly boiling."},
          {"loai":"nhiet-ke","cot":[{"do":0,"nhan":{"vi":"Cốc 1","en":"Cup 1"}},{"do":26,"nhan":{"vi":"Cốc 2","en":"Cup 2"}},{"do":42,"nhan":{"vi":"Cốc 3","en":"Cup 3"}}],"alt":{"vi":"Ba nhiệt kế: Cốc 1 chỉ 0 °C, Cốc 2 chỉ 26 °C, Cốc 3 chỉ 42 °C.","en":"Three thermometers: Cup 1 shows 0 °C, Cup 2 shows 26 °C, Cup 3 shows 42 °C."}}),
        q("s3-ht-safe-tt8", "s3-heat", 2,
          {"vi":"Trong bếp có nồi nước vừa đun sôi 100 °C bốc hơi nghi ngút. Cách xử lí nào an toàn cho học sinh lớp 3?","en":"A pot of 100 °C boiling water is steaming in the kitchen. Which action is safe for a Year 3 pupil?"},
          {"vi":"Đứng cách xa nồi nước sôi và nhờ người lớn kiểm tra, rót hộ","en":"Stay well back from the boiling pot and ask an adult to help"},
          [{"vi":"Chạm nhanh đầu ngón tay vào thành nồi xem nồi đã nguội chưa","en":"Tap the pot side quickly with a finger to check if it cooled","loi":{"vi":"Thành nồi kim loại dẫn nhiệt rất mạnh nên chạm nhẹ cũng gây bỏng ngay. Hãy đứng xa.","en":"A hot metal pot burns skin instantly even on a quick tap. Stay well away."}},
            {"vi":"Tự cầm nhiệt kế thuỷ ngân cắm vào nồi nước sôi để đọc số","en":"Hold a mercury thermometer in the boiling pot yourself to read it","loi":{"vi":"Không tự đo nước sôi và không nghịch nhiệt kế thuỷ ngân vì rất dễ bỏng hoặc vỡ gây nguy hiểm.","en":"Never measure boiling water yourself or play with a mercury thermometer."}},
            {"vi":"Tự bưng nồi nước sôi ra bàn bằng tay không phụ mẹ","en":"Carry the boiling pot to the table bare-handed to help Mum","loi":{"vi":"Nước sôi 100 °C gây bỏng rất nặng nếu đổ ra người; chỉ người lớn mới được nhấc nồi nóng.","en":"Boiling water at 100 °C causes severe burns; only adults should lift hot pots."}}],
          {"vi":"Nước sôi 100 °C và hơi nóng gây bỏng rất nhanh, nên học sinh lớp 3 cần đứng xa bếp và nhờ người lớn kiểm tra hay rót nước.","en":"Boiling water at 100 °C and steam burn rapidly, so keep clear and let an adult handle it."}),
        q("s3-ht-apply-tt7", "s3-heat", 2,
          {"vi":"Bảng ghi ba cách với bát cháo còn nóng. Muốn cháo mau nguội, một bạn chọn Cách 2 và nhờ người lớn làm. Chọn vậy có hợp lí không?","en":"The table shows three things to do with a hot bowl of porridge. To cool it quickly, a pupil chooses Way 2 and asks an adult to do it. Is this reasonable?"},
          {"vi":"Hợp lí, vì nhiệt từ bát cháo truyền sang nước mát","en":"Reasonable, because heat moves from the bowl to the cool water"},
          [{"vi":"Hợp lí, vì cái lạnh của nước đi vào trong bát cháo","en":"Reasonable, because cold from the water goes into the porridge","loi":{"vi":"Nước trong chậu sau đó ấm lên hay lạnh đi? Vậy cái gì đã truyền sang?","en":"Does the water in the tub get warmer or colder afterwards? So what has moved?"}},
            {"vi":"Không, vì quấn khăn len hút hơi nóng nhanh hơn","en":"No, because a wool scarf soaks up heat faster","loi":{"vi":"Mùa đông con quấn khăn len để làm gì?","en":"Why do you wear a wool scarf in winter?"}},
            {"vi":"Không, vì phải đậy nắp thì hơi nóng mới thoát ra","en":"No, because heat only gets out when the lid is on","loi":{"vi":"Cơm trong nồi đậy nắp và cơm xới ra đĩa, cái nào nguội trước?","en":"Rice in a covered pot or rice on a plate: which cools first?"}}],
          {"vi":"Nhiệt truyền từ bát cháo nóng sang nước mát nên cháo mau nguội. Khăn len và nắp đậy đều giữ nhiệt lại.","en":"Heat moves from the hot bowl to the cool water, so the porridge cools quickly. A wool scarf and a lid both keep heat in."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Way"},{"vi":"Việc làm","en":"Action"}],"hang":[[{"vi":"Cách 1","en":"Way 1"},{"vi":"Đậy kín nắp","en":"Close lid"}],[{"vi":"Cách 2","en":"Way 2"},{"vi":"Đặt nước mát","en":"In cool water"}],[{"vi":"Cách 3","en":"Way 3"},{"vi":"Quấn khăn len","en":"Wrap in wool"}]],"alt":{"vi":"Bảng 3 cách: Cách 1 đậy kín nắp; Cách 2 đặt vào nước mát; Cách 3 quấn khăn len.","en":"Table of 3 ways: Way 1 close lid; Way 2 set in cool water; Way 3 wrap in wool."}}),
        q("s3-ht-apply-tt8", "s3-heat", 0,
          {"vi":"Có một thìa gỗ và một thìa kim loại dài bằng nhau. Bé muốn biết cán thìa nào nóng lên nhanh hơn. Nên thử thế nào cùng bố mẹ?","en":"You have a wooden spoon and a metal spoon of the same length. You want to know which handle warms up faster. How should you test it with a parent?"},
          {"vi":"Cắm cả hai vào cùng cốc nước ấm rồi sờ đầu cán","en":"Stand both in one cup of warm water, then feel both handle ends"},
          [{"vi":"Cắm thìa gỗ vào nước ấm, thìa kim loại vào nước mát","en":"Stand the wooden one in warm water and the metal one in cool water","loi":{"vi":"Hai cốc nước khác nhau thì kết quả khác là do thìa hay do nước?","en":"If the water is different, is the result due to the spoon or the water?"}},
            {"vi":"Cầm hai thìa còn khô, xem thìa nào thấy mát tay hơn","en":"Hold both dry spoons and see which feels cooler","loi":{"vi":"Bé muốn biết cán nóng lên thế nào. Ở đây đã có vật nóng nào chưa?","en":"You want to see handles warming up. Is there anything warm here yet?"}},
            {"vi":"Cắm thìa gỗ trước, lấy ra rồi mới cắm thìa kim loại lâu hơn","en":"Put the wooden one in first, then the metal one for longer","loi":{"vi":"Một thìa ngâm lâu hơn thì so có công bằng không?","en":"If one spoon stays in longer, is that fair?"}}],
          {"vi":"Cùng một cốc nước ấm, cùng thời gian, chỉ khác vật liệu thì so mới công bằng. Cán kim loại sẽ ấm lên trước vì kim loại dẫn nhiệt tốt.","en":"The test is fair with the same warm water and the same time, changing only the material. The metal handle warms up first because metal conducts heat well."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh3: KL.tnxh3UocLuong1Drills };
})(typeof window === 'undefined' ? globalThis : window);

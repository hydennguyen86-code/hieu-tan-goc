/* Bộ luyện Tự nhiên và Xã hội 3 tìm chỗ nhầm và đổi một dữ kiện, phần 1: 27 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh3-tim-loi.test.js.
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
    var x = { id: id, type: 'mcq', kind: /-tt9$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.tnxh3TimLoi1Drills = [
    {
      id: "tnxh3-tl-cay-con-vat", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: cây và con vật","en":"Science 3 · Spot the slip, try a change: plants and animals"}, goal: GOAL,
      levels: [
        lv("s3-pp-parts", "Chức năng của rễ, thân, lá, hoa, quả, hạt", "Jobs of roots, stem, leaves, flowers, fruit and seeds"),
        lv("s3-pp-needs", "Nhu cầu nước, ánh sáng và chất khoáng của cây", "Plants needs for water, light and minerals"),
        lv("s3-pp-care", "Chăm sóc cây trồng và tưới nước vừa đủ", "Caring for plants and watering properly"),
        lv("s3-ap-cover", "Lớp bao phủ cơ thể của các loài động vật", "Body coverings of different animals"),
        lv("s3-ap-move", "Cơ quan di chuyển: chân, cánh, vây của động vật", "Body parts for moving: legs, wings and fins"),
        lv("s3-ap-apply", "So sánh cây với con vật và thích nghi môi trường", "Comparing plants with animals and adaptation")
      ],
      questions: [
        q("s3-pp-parts-tt9", "s3-plant-parts", 1,
          {"vi":"Minh xếp 4 bước tạo hạt của cây có hoa như sơ đồ. Nhận xét nào đúng?","en":"Minh ordered 4 steps for a flowering plant to make seeds as shown. Which comment is right?"},
          {"vi":"Sai bước 2, vì hoa thành quả có hạt trước khi rơi","en":"Wrong at step 2, because flowers form fruit before seeds fall"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn sơ đồ. Con kể lại chuyện một quả đậu, từ lúc cây có hoa.","en":"This trusts the diagram. Tell the story of a bean pod, starting from the flower."}},
            {"vi":"Sai bước 1, vì cây phải ra quả trước rồi mới nở hoa","en":"Wrong at step 1, because a plant grows fruit before blooming","loi":{"vi":"Con nghĩ tới cây bưởi trong vườn: cành có hoa trước hay có quả trước?","en":"Think of a pomelo tree. Does a branch have flowers first or fruit first?"}},
            {"vi":"Sai bước 4, vì hạt chỉ nảy mầm khi còn trên cành","en":"Wrong at step 4, because seeds only sprout while still on the branch","loi":{"vi":"Con nhớ lại lúc gieo hạt đậu: mình đặt hạt ở đâu để hạt mọc mầm?","en":"Remember sowing beans. Where do you put a bean so that it sprouts?"}}],
          {"vi":"Trên cây có hoa, hoa tạo thành quả, bên trong quả mới có hạt. Vì vậy bước 2 xếp hạt rơi trước khi hoa thành quả là sai thứ tự.","en":"On a flowering plant, flowers form fruit, and seeds grow inside the fruit. So placing falling seeds before fruit formation in step 2 is out of order."},
          {"loai":"day","o":[{"vi":"Cây nở hoa","en":"Plant blooms"},{"vi":"Hạt rơi xuống đất","en":"Seeds fall down"},{"vi":"Hoa tạo thành quả","en":"Flower forms fruit"},{"vi":"Hạt nảy mầm cây mới","en":"Seeds sprout new plant"}],"alt":{"vi":"Dãy 4 ô: Cây nở hoa, Hạt rơi xuống đất, Hoa tạo thành quả, Hạt nảy mầm cây mới.","en":"4-step strip: Plant blooms, Seeds fall down, Flower forms fruit, Seeds sprout new plant."}}),
        q("s3-pp-parts-tt10", "s3-plant-parts", 3,
          {"vi":"Cây cà chua đang xanh tốt. Nếu cắt hết hoa trên cây thì điều gì sẽ đổi?","en":"A tomato plant is growing well. If all its flowers are cut off, what will change?"},
          {"vi":"Cây không ra quả, rễ và lá vẫn sống","en":"No tomatoes grow, but roots and leaves live on"},
          [{"vi":"Cây héo dần, vì hoa hút nước cho cây","en":"The plant wilts, because flowers take in its water","loi":{"vi":"Con nhớ lại phần nào của cây nằm trong đất ẩm.","en":"Which part of the plant sits in the damp soil?"}},
            {"vi":"Cây vẫn ra quả, nhưng quả nhỏ hơn","en":"Tomatoes still grow, but smaller ones","loi":{"vi":"Quả nhỏ hay to thì cũng phải bắt đầu từ một bộ phận. Đó là bộ phận nào?","en":"Big or small, a tomato starts from one part of the plant. Which part?"}},
            {"vi":"Không đổi gì, vì quả mọc từ thân cây","en":"Nothing changes, because tomatoes grow from the stem","loi":{"vi":"Con nhìn kĩ một quả cà chua non: đầu quả còn dính phần khô của bộ phận nào?","en":"Look closely at a baby tomato. What dried part is still stuck to it?"}}],
          {"vi":"Hoa phát triển thành quả chứa hạt. Khi không còn hoa, cây không thể kết quả, nhưng rễ vẫn hút nước và lá vẫn làm thức ăn nuôi cây.","en":"Flowers develop into fruit with seeds. Without flowers, the plant cannot make fruit, though roots still take in water and leaves still make food."}),
        q("s3-pp-needs-tt9", "s3-plant-parts", 0,
          {"vi":"Lan lập bảng nhu cầu sống của cây đậu xanh như hình. Bài làm này đúng hay sai ở đâu?","en":"Lan made a table of a mung bean plant's needs as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 2, vì lá đón ánh sáng, không phải rễ","en":"Wrong in row 2, because leaves catch light, not roots"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con che cột giữa lại rồi tự nói cây lấy từng thứ bằng gì.","en":"This reads too fast. Cover the middle column and say how the plant gets each thing."}},
            {"vi":"Sai dòng 1, vì lá mới là bộ phận hút nước từ đất","en":"Wrong in row 1, because leaves absorb water from the soil","loi":{"vi":"Con nhớ lại phần nào của cây nằm trong đất ẩm.","en":"Which part of the plant sits in the damp soil?"}},
            {"vi":"Sai dòng 3, vì cây không cần chất khoáng trong đất","en":"Wrong in row 3, because plants do not need soil minerals","loi":{"vi":"Cây trồng lâu trong cát sạch, chỉ tưới nước, sẽ lớn thế nào?","en":"How well does a plant grow for a long time in clean sand with only water?"}}],
          {"vi":"Rễ nằm dưới đất nên hút nước và chất khoáng, còn lá vươn ra ngoài để đón ánh sáng làm thức ăn. Vì vậy dòng 2 ghi rễ đón ánh sáng là sai.","en":"Roots sit underground to absorb water and minerals, while leaves spread out to catch light for making food. So row 2 listing roots for light is wrong."},
          {"loai":"bang","cot":[{"vi":"Thứ cần","en":"Need"},{"vi":"Cây lấy ở","en":"Taken by"},{"vi":"Công dụng","en":"Role"}],"hang":[[{"vi":"Nước","en":"Water"},{"vi":"Rễ","en":"Roots"},{"vi":"Nuôi cây","en":"Growth"}],[{"vi":"Ánh sáng","en":"Light"},{"vi":"Rễ","en":"Roots"},{"vi":"Thức ăn","en":"Food"}],[{"vi":"Khoáng","en":"Minerals"},{"vi":"Rễ","en":"Roots"},{"vi":"Cây khoẻ","en":"Health"}]],"alt":{"vi":"Bảng 3 dòng: Nước lấy ở rễ; Ánh sáng lấy ở rễ; Chất khoáng lấy ở rễ.","en":"3-row table: Water taken by roots; Light taken by roots; Minerals taken by roots."}}),
        q("s3-pp-needs-tt10", "s3-plant-parts", 2,
          {"vi":"Một chậu rau cải đang để ngoài nắng bỗng bị che kín bằng tấm bìa tối suốt 5 ngày, vẫn tưới đủ nước. Lá cải sẽ đổi thế nào?","en":"A sunny pot of greens is covered tightly with dark cardboard for 5 days while still watered. How will its leaves change?"},
          {"vi":"Lá nhạt màu rồi vàng dần","en":"The leaves turn pale, then yellow"},
          [{"vi":"Lá xanh đậm hơn, vì không bị nắng nóng","en":"The leaves turn darker, because the Sun is not heating them","loi":{"vi":"Cách nghĩ này coi ánh sáng làm hại lá. Con nhớ lại xem lá cần gì để giữ màu xanh và tạo thức ăn.","en":"This treats sunlight as harmful to leaves. Recall what leaves need to stay green and make food."}},
            {"vi":"Lá vẫn xanh, vì cây đủ nước","en":"The leaves stay green, because there is enough water","loi":{"vi":"Cách này chỉ nghĩ tới nước. Cây còn cần những gì nữa?","en":"This only thinks about water. What else does a plant need?"}},
            {"vi":"Lá vẫn xanh, chỉ là cây không ra lá mới","en":"The leaves stay green, but no new ones grow","loi":{"vi":"Con nhớ lại màu của đám cỏ bị một viên gạch đè lên nhiều ngày.","en":"Remember the colour of grass that has been under a brick for days."}}],
          {"vi":"Dù đủ nước, khi bị che tối 5 ngày, lá thiếu ánh sáng nên không làm được thức ăn và dần ngả màu vàng nhạt.","en":"Even with enough water, covering the plant in the dark for 5 days stops leaves from making food, so they fade toward yellow."}),
        q("s3-pp-care-tt9", "s3-plant-parts", 2,
          {"vi":"Hà ghi 3 bước chăm chậu hoa hồng ngoài ban công vào sáng sớm. Con đồng ý với nhận xét nào?","en":"Ha wrote 3 early-morning steps to care for a balcony rose pot. Which comment do you agree with?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì sáng nào cũng phải tưới, không cần xem đất","en":"Wrong at step 1, because you must water every morning without checking","loi":{"vi":"Nếu đêm qua mưa to thì sáng nay chậu hoa có cần thêm nước không?","en":"If it rained hard last night, does the pot need more water?"}},
            {"vi":"Sai bước 2, vì phải tưới ngập chậu cây mới đủ nước","en":"Wrong at step 2, because the pot must be flooded","loi":{"vi":"Rễ cây cũng cần không khí. Đất ngập nước lâu thì rễ sẽ ra sao?","en":"Roots need air too. What happens to them in flooded soil?"}},
            {"vi":"Sai bước 3, vì hoa hồng thích chỗ tối và mát","en":"Wrong at step 3, because roses like cool, dark places","loi":{"vi":"Lá cây cần gì để làm ra thức ăn?","en":"What do leaves need to make food?"}}],
          {"vi":"Cả 3 bước của Hà đều hợp lí: kiểm tra độ ẩm đất trước, tưới vừa đủ vào gốc lúc sáng mát và đặt chậu nơi có nắng.","en":"All 3 of Ha's steps make sense: check soil moisture first, water the base moderately in the cool morning, and keep the pot in sunlight."},
          {"loai":"day","o":[{"vi":"Sờ xem đất đã se khô chưa","en":"Touch soil to check dryness"},{"vi":"Tưới nước vừa đủ vào gốc","en":"Water the base moderately"},{"vi":"Để chậu nơi có ánh sáng","en":"Place pot in a sunny spot"}],"alt":{"vi":"Dãy 3 ô: Sờ xem đất đã se khô chưa, Tưới nước vừa đủ vào gốc, Để chậu nơi có ánh sáng.","en":"3-step strip: Touch soil to check dryness, Water the base moderately, Place pot in a sunny spot."}}),
        q("s3-pp-care-tt10", "s3-plant-parts", 0,
          {"vi":"Ruộng lúa đang xanh tốt. Nếu người trồng bón gấp đôi lượng phân cần thiết trong một lần, cây lúa sẽ đổi thế nào?","en":"A rice field is growing well. If the farmer adds double the needed fertiliser at once, how will the rice change?"},
          {"vi":"Rễ dễ bị hại, lá có thể héo vàng","en":"The roots can be harmed and the leaves may yellow"},
          [{"vi":"Lúa cao gấp đôi, nhiều hạt gấp đôi","en":"The rice grows twice as tall, with twice the grain","loi":{"vi":"Cách này nghĩ càng nhiều càng tốt. Con ăn mặn gấp đôi thì người có khoẻ gấp đôi không?","en":"This thinks more is always better. Does twice the salt make you twice as healthy?"}},
            {"vi":"Lúa không đổi, vì rễ chỉ lấy đủ phần cần","en":"Nothing changes, because roots take only what they need","loi":{"vi":"Phần phân thừa không biến mất. Nó nằm ở đâu, sát bộ phận nào của cây?","en":"The extra fertiliser does not vanish. Where is it, and what is it touching?"}},
            {"vi":"Lúa xanh tốt hơn, chỉ tốn thêm tiền phân","en":"The rice grows better, it just costs more","loi":{"vi":"Người trồng lúa luôn đọc lượng phân ghi trên bao. Vì sao họ không bón nhiều hơn?","en":"Farmers always read the amount on the bag. Why do they not use more?"}}],
          {"vi":"Cây cần chất khoáng vừa đủ. Bón phân quá nhiều cùng lúc sẽ làm hại rễ, khiến cây yếu đi và lá dễ vàng héo.","en":"Plants need the right amount of minerals. Adding too much fertiliser at once harms roots, weakening the plant and yellowing its leaves."}),
        q("s3-ap-cover-tt9", "s3-animal-parts", 3,
          {"vi":"Nam lập bảng lớp bao phủ của 3 con vật như hình. Nhận xét nào đúng?","en":"Nam made a table of 3 animals' body coverings as shown. Which comment is right?"},
          {"vi":"Sai dòng 3, vì thỏ có lông mao, không phải lông vũ","en":"Wrong in row 3, because rabbits have fur, not feathers"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con nhớ lại cảm giác khi sờ từng con vật trong bảng.","en":"This reads too fast. Remember how each animal in the table feels to touch."}},
            {"vi":"Sai dòng 1, vì gà mái có lông mao như mèo","en":"Wrong in row 1, because hens have fur like cats","loi":{"vi":"Con nhặt một chiếc lông gà lên xem: nó có ống cứng ở giữa không?","en":"Pick up a hen’s feather. Does it have a stiff tube in the middle?"}},
            {"vi":"Sai dòng 2, vì cá chép có da trơn, không có vảy","en":"Wrong in row 2, because carp have smooth skin without scales","loi":{"vi":"Khi làm cá chép, người ta phải cạo lớp gì ở ngoài?","en":"What do people scrape off a carp before cooking it?"}}],
          {"vi":"Gà mái có lông vũ, cá chép có vảy, còn thỏ có bộ lông mao mềm giữ ấm. Vì vậy dòng 3 ghi thỏ có lông vũ là sai.","en":"Hens have feathers, carp have scales, and rabbits have soft fur to stay warm. So row 3 listing feathers for a rabbit is wrong."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Lớp phủ","en":"Covering"},{"vi":"Tác dụng","en":"Job"}],"hang":[[{"vi":"Gà mái","en":"Hen"},{"vi":"Lông vũ","en":"Feathers"},{"vi":"Giữ ấm","en":"Warmth"}],[{"vi":"Cá chép","en":"Carp"},{"vi":"Vảy","en":"Scales"},{"vi":"Bảo vệ","en":"Protects"}],[{"vi":"Thỏ","en":"Rabbit"},{"vi":"Lông vũ","en":"Feathers"},{"vi":"Giữ ấm","en":"Warmth"}]],"alt":{"vi":"Bảng 3 dòng: Gà mái lông vũ, Cá chép vảy, Thỏ lông vũ.","en":"3-row table: Hen feathers, Carp scales, Rabbit feathers."}}),
        q("s3-ap-cover-tt10", "s3-animal-parts", 1,
          {"vi":"Lông vịt có lớp dầu nên nước không thấm vào. Nếu lớp dầu ấy mất đi, điều gì sẽ đổi khi vịt bơi?","en":"A duck’s feathers have a coat of oil that keeps water out. If the oil is gone, what changes when the duck swims?"},
          {"vi":"Lông ngấm nước, vịt nặng hơn và dễ lạnh","en":"The feathers soak up water, so the duck is heavier and colder"},
          [{"vi":"Lông vẫn khô, vịt chỉ bơi chậm hơn","en":"The feathers stay dry, the duck just swims slower","loi":{"vi":"Lớp dầu làm việc gì? Bỏ việc đó đi thì nước sẽ đi đâu?","en":"What does the oil do? Without it, where will the water go?"}},
            {"vi":"Không đổi gì, vì chân vịt có màng","en":"Nothing changes, because ducks have webbed feet","loi":{"vi":"Màng chân giúp vịt đẩy nước. Nó có che được bộ lông không?","en":"Webbed feet push water. Can they cover the feathers?"}},
            {"vi":"Lông ngấm nước nên vịt nổi cao hơn","en":"The feathers soak up water, so the duck floats higher","loi":{"vi":"Con nhúng chiếc áo khô vào nước rồi nhấc lên. Nó nhẹ đi hay nặng thêm?","en":"Dip a dry shirt in water and lift it. Is it lighter or heavier?"}}],
          {"vi":"Nhờ lớp lông không thấm nước, vịt bơi lâu mà vẫn nhẹ và ấm. Nếu mất tính chống thấm, lông sẽ ngấm nước, nặng hơn và làm vịt dễ lạnh.","en":"Waterproof feathers keep a duck light and warm while swimming. Without that coating, feathers soak up water, grow heavier, and chill the duck."}),
        q("s3-ap-move-tt9", "s3-animal-parts", 1,
          {"vi":"Vy ghi bộ phận di chuyển chính của 3 con vật vào bảng. Bài làm này đúng hay sai ở đâu?","en":"Vy listed the main moving parts of 3 animals in a table. Is this right, or where does it go wrong?"},
          {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong"},
          [{"vi":"Sai dòng 1, vì chim én đi lại chủ yếu bằng chân","en":"Wrong in row 1, because swallows get around mostly on foot","loi":{"vi":"Con nhớ lại lúc thấy chim én: chúng thường ở trên trời hay đi dưới đất?","en":"When you see swallows, are they mostly in the sky or on the ground?"}},
            {"vi":"Sai dòng 2, vì cá rô bơi được là nhờ mang","en":"Wrong in row 2, because perch swim with their gills","loi":{"vi":"Mang giúp cá thở. Lúc cá lao tới, phần nào của cá quẫy mạnh?","en":"Gills help fish breathe. What part flicks hard when a fish darts forward?"}},
            {"vi":"Sai dòng 3, vì ngựa chạy chỉ bằng hai chân sau","en":"Wrong in row 3, because horses run on their back legs only","loi":{"vi":"Con nhớ lại đoạn phim ngựa phi: mấy chân của ngựa chạm đất?","en":"Remember a film of a galloping horse. How many of its legs touch the ground?"}}],
          {"vi":"Cả 3 dòng đều chính xác: chim én dùng cánh để bay, cá rô dùng vây và đuôi để bơi, ngựa dùng bốn chân để đi và chạy.","en":"All 3 rows are accurate: swallows fly with wings, perch swim with fins and tail, and horses walk and run on four legs."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Bộ phận","en":"Body part"},{"vi":"Cách đi","en":"Motion"}],"hang":[[{"vi":"Chim én","en":"Swallow"},{"vi":"Cánh","en":"Wings"},{"vi":"Bay","en":"Fly"}],[{"vi":"Cá rô","en":"Perch"},{"vi":"Vây, đuôi","en":"Fins"},{"vi":"Bơi","en":"Swim"}],[{"vi":"Ngựa","en":"Horse"},{"vi":"Bốn chân","en":"Four legs"},{"vi":"Chạy","en":"Run"}]],"alt":{"vi":"Bảng 3 dòng: Chim én dùng cánh bay, Cá rô dùng vây bơi, Ngựa dùng bốn chân chạy.","en":"3-row table: Swallow flies with wings, Perch swims with fins, Horse runs on four legs."}}),
        q("s3-ap-move-tt10", "s3-animal-parts", 3,
          {"vi":"Ếch có hai chân sau dài và màng giữa các ngón chân. Nếu chân sau ngắn lại và không có màng, điều gì sẽ đổi?","en":"A frog has long back legs and webbed toes. If its back legs were short and had no webbing, what would change?"},
          {"vi":"Ếch nhảy gần hơn và bơi chậm hơn","en":"It would jump less far and swim slower"},
          [{"vi":"Ếch nhảy gần hơn, bơi vẫn nhanh như cũ","en":"It would jump less far but swim just as fast","loi":{"vi":"Cách này mới nghĩ tới chân dài. Màng giữa các ngón chân dùng để làm gì?","en":"This only thinks about long legs. What is the webbing for?"}},
            {"vi":"Ếch nhảy vẫn xa, chỉ bơi chậm hơn","en":"It would jump just as far but swim slower","loi":{"vi":"Cách này mới nghĩ tới màng chân. Chân sau dài giúp ếch làm gì?","en":"This only thinks about webbing. What do long back legs help a frog do?"}},
            {"vi":"Không đổi gì, vì ếch vẫn đủ bốn chân","en":"Nothing would change, because it still has four legs","loi":{"vi":"Con thử bật nhảy khi gập sâu gối, rồi bật khi gần như đứng thẳng. Lần nào xa hơn?","en":"Jump with your knees bent deep, then with legs almost straight. Which goes further?"}}],
          {"vi":"Chân sau dài khoẻ giúp ếch bật nhảy xa trên cạn, còn màng giữa ngón chân giúp đẩy nước khi bơi. Mất hai đặc điểm này, ếch nhảy và bơi đều kém hơn.","en":"Long, strong hind legs power a frog's leaps on land, while webbed toes push water when swimming. Losing both weakens jumping and swimming."}),
        q("s3-ap-apply-tt9", "s3-animal-parts", 0,
          {"vi":"Khoa ghi 3 bước làm quen với con mèo nhà hàng xóm như hình. Con đồng ý với nhận xét nào?","en":"Khoa wrote 3 steps for meeting a neighbour’s cat, as shown. Which comment do you agree with?"},
          {"vi":"Sai bước 2, vì mèo đang ăn dễ cào khi bị chạm vào","en":"Wrong at step 2, because a cat may scratch if touched while eating"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Ở mỗi bước, con thử nghĩ xem con mèo cảm thấy thế nào.","en":"This reads too fast. At each step, think about how the cat feels."}},
            {"vi":"Sai bước 1, vì mèo hiền thì không cần hỏi ai","en":"Wrong at step 1, because a gentle cat needs no asking","loi":{"vi":"Mình chưa quen con mèo ấy. Ai biết rõ tính nó nhất?","en":"You do not know this cat yet. Who knows it best?"}},
            {"vi":"Sai bước 3, vì mèo sạch nên không cần rửa tay","en":"Wrong at step 3, because cats are clean, so there is no need to wash","loi":{"vi":"Mèo đi khắp nơi, cả ra vườn. Trên lông mèo có thể dính những gì?","en":"A cat walks everywhere, even in the garden. What could be on its fur?"}}],
          {"vi":"Hỏi chủ nhà trước và rửa tay sau khi chạm vào mèo đều đúng. Lúc đang ăn, mèo dễ giật mình và cào, nên bước 2 sai.","en":"Asking the owner first and washing hands afterwards are both right. A cat that is eating startles easily and may scratch, so step 2 is wrong."},
          {"loai":"day","o":[{"vi":"Hỏi chủ nhà trước","en":"Ask the owner first"},{"vi":"Vuốt ve lúc mèo đang ăn","en":"Stroke it while it eats"},{"vi":"Rửa tay bằng xà phòng","en":"Wash hands with soap"}],"alt":{"vi":"Dãy 3 ô: Hỏi chủ nhà trước, Vuốt ve lúc mèo đang ăn, Rửa tay bằng xà phòng.","en":"3-step strip: Ask the owner first, Stroke it while it eats, Wash hands with soap."}}),
        q("s3-ap-apply-tt10", "s3-animal-parts", 2,
          {"vi":"Biểu đồ tranh ghi số con vật có vỏ cứng ở trang trại (mỗi hình là 2 con). Nếu thêm 1 hình vào hàng Rùa, tổng số con sẽ đổi thế nào?","en":"The pictograph shows hard-shelled animals at a farm (each icon is 2). If 1 icon is added to Turtles, how does the total change?"},
          {"vi":"Tăng thêm 2 con, từ 18 lên 20 con","en":"2 more, from 18 to 20"},
          [{"vi":"Tăng thêm 1 con, từ 18 lên 19 con","en":"1 more, from 18 to 19","loi":{"vi":"Cách này coi thêm 1 hình là thêm 1 con. Con đọc lại chú thích của biểu đồ.","en":"This counts 1 new icon as 1 animal. Read the key again."}},
            {"vi":"Tăng thêm 6 con, từ 18 lên 24 con","en":"6 more, from 18 to 24","loi":{"vi":"Cách tính này cộng thêm cả 3 hình của hàng Rùa thay vì chỉ 1 hình mới. Con đọc lại đề.","en":"This adds all 3 turtle icons instead of just 1 new icon. Re-read what is added."}},
            {"vi":"Tăng thêm 2 con, từ 9 lên 11 con","en":"2 more, from 9 to 11","loi":{"vi":"9 mới là số hình trên biểu đồ. Con đổi ra số con vật trước đã.","en":"9 is the number of icons. Change it into animals first."}}],
          {"vi":"Ban đầu có 3 + 4 + 2 = 9 hình, ứng với 9 × 2 = 18 con. Thêm 1 hình tức thêm 2 con, nên tổng tăng từ 18 lên 20 con.","en":"At first there are 3 + 4 + 2 = 9 icons, or 9 × 2 = 18 animals. Adding 1 icon adds 2 animals, raising the total from 18 to 20."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"con","en":"animals"},"hang":[{"nhan":{"vi":"Rùa","en":"Turtles"},"soHinh":3},{"nhan":{"vi":"Cua","en":"Crabs"},"soHinh":4},{"nhan":{"vi":"Ốc","en":"Snails"},"soHinh":2}],"alt":{"vi":"Biểu đồ tranh, mỗi hình ứng 2 con: Rùa 3 hình, Cua 4 hình, Ốc 2 hình.","en":"Pictograph, 2 animals per icon: Turtles 3 icons, Crabs 4 icons, Snails 2 icons."}})
      ]
    },
    {
      id: "tnxh3-tl-an-uong-rang-mieng", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: tiêu hoá và răng","en":"Science 3 · Spot the slip, try a change: digestion and teeth"}, goal: GOAL,
      levels: [
        lv("s3-dg-path", "Đường đi của thức ăn và các cơ quan tiêu hoá", "Food pathway and digestive organs"),
        lv("s3-dg-care", "Vai trò nhai kĩ, nước và nghỉ ngơi sau khi ăn", "Chewing well, water and resting after meals"),
        lv("s3-dg-habit", "Chọn thói quen ăn uống lành mạnh bảo vệ tiêu hoá", "Choosing healthy eating habits for digestion"),
        lv("s3-bt-count", "Đếm răng theo bốn góc hàm", "Counting teeth in four jaw quarters"),
        lv("s3-bt-care", "Chăm sóc răng sữa và răng vĩnh viễn", "Caring for baby and permanent teeth")
      ],
      questions: [
        q("s3-dg-path-tt9", "s3-digestion", 2,
          {"vi":"Bình xếp đường đi của miếng bánh mì qua ống tiêu hoá như hình. Con đồng ý với nhận xét nào?","en":"Binh ordered a piece of bread's path through the digestive tract. Which comment do you agree with?"},
          {"vi":"Sai bước 3, vì sau thực quản thức ăn xuống dạ dày","en":"Wrong at step 3, because food enters the stomach next"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn sơ đồ. Con đặt tay lên cổ rồi kéo dần xuống bụng, kể tên từng chỗ.","en":"This trusts the diagram. Move your hand from your throat to your tummy and name each place."}},
            {"vi":"Sai bước 1, vì miệng không tham gia tiêu hoá thức ăn","en":"Wrong at step 1, because the mouth does not help digest food","loi":{"vi":"Con nhai một miếng bánh mì thật lâu. Miếng bánh trong miệng đổi thế nào?","en":"Chew some bread for a long time. How does it change in your mouth?"}},
            {"vi":"Sai bước 2, vì thức ăn đi thẳng từ miệng xuống dạ dày","en":"Wrong at step 2, because food goes straight from mouth to stomach","loi":{"vi":"Miệng ở trên đầu, dạ dày ở trong bụng. Cái gì nối hai chỗ ấy?","en":"The mouth is in the head and the stomach is in the tummy. What joins them?"}}],
          {"vi":"Thức ăn đi theo thứ tự: miệng, thực quản, dạ dày, ruột non rồi mới tới ruột già. Đặt ruột già trước dạ dày ở bước 3 là sai.","en":"Food travels from mouth to oesophagus, stomach, small intestine, and then large intestine. Placing the large intestine before the stomach in step 3 is wrong."},
          {"loai":"day","o":[{"vi":"Miệng nhai nhỏ","en":"Mouth chews food"},{"vi":"Thực quản đẩy xuống","en":"Oesophagus pushes down"},{"vi":"Ruột già hấp thụ","en":"Large intestine absorbs"},{"vi":"Dạ dày nghiền tiếp","en":"Stomach churns more"}],"alt":{"vi":"Dãy 4 ô: Miệng nhai nhỏ, Thực quản đẩy xuống, Ruột già hấp thụ, Dạ dày nghiền tiếp.","en":"4-step strip: Mouth chews food, Oesophagus pushes down, Large intestine absorbs, Stomach churns more."}}),
        q("s3-dg-path-tt10", "s3-digestion", 0,
          {"vi":"Hôm nào con cũng nhai kĩ. Hôm nay vội, con nuốt cả miếng cơm to. Dạ dày của con sẽ thế nào?","en":"You always chew well. Today you are in a hurry and swallow big mouthfuls of rice. What happens in your stomach?"},
          {"vi":"Phải nhào trộn lâu và vất vả hơn","en":"It has to churn longer and harder"},
          [{"vi":"Được nghỉ, vì thức ăn xuống nhanh hơn","en":"It gets a rest, because the food arrives sooner","loi":{"vi":"Miếng to tới dạ dày vẫn là miếng to. Phần việc của răng giờ ai làm?","en":"A big lump is still a big lump in the stomach. Who does the teeth’s job now?"}},
            {"vi":"Vẫn như cũ, vì nhai chỉ để thấy ngon","en":"The same as before, because chewing is just for taste","loi":{"vi":"Con so miếng cơm trước và sau khi nhai kĩ. Nó khác nhau ở chỗ nào?","en":"Compare rice before and after chewing. What is different?"}},
            {"vi":"Vẫn như cũ, vì răng làm bù vào lúc sau","en":"The same as before, because teeth do the work later","loi":{"vi":"Cơm đã nuốt xuống thì răng còn chạm tới được không?","en":"Once the rice is swallowed, can your teeth still reach it?"}}],
          {"vi":"Nhai kĩ giúp thức ăn nhỏ mềm sẵn ở miệng. Nếu nuốt vội, miếng thức ăn còn to khiến dạ dày phải co bóp mạnh và lâu hơn, dễ gây đau bụng.","en":"Chewing well breaks food down early. Swallowing hastily leaves big chunks, forcing the stomach to churn harder and longer."}),
        q("s3-dg-care-tt9", "s3-digestion", 3,
          {"vi":"Tuấn ghi 3 việc làm sau bữa ăn trưa như hình. Con kiểm tra lại, thấy thế nào?","en":"Tuan wrote 3 after-lunch steps as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 3, vì vừa ăn no không nên chạy nhanh","en":"Wrong at step 3, because you should not run hard on a full stomach"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Ở mỗi bước, con thử hỏi: lúc này dạ dày đang làm gì?","en":"This reads too fast. At each step, ask: what is the stomach doing now?"}},
            {"vi":"Sai bước 1, vì ăn xong phải nằm ngay, không đi lại","en":"Wrong at step 1, because you must lie down right after eating","loi":{"vi":"Con nằm ngay lúc bụng còn căng thì thấy dễ chịu hay khó chịu?","en":"How does it feel to lie down with a very full tummy?"}},
            {"vi":"Sai bước 2, vì ăn xong thì không được uống nước","en":"Wrong at step 2, because you must not drink after a meal","loi":{"vi":"Một ngụm nước nhỏ có làm dạ dày đầy thêm nhiều không?","en":"Does one small sip fill the stomach much more?"}}],
          {"vi":"Sau bữa ăn, dạ dày cần thời gian nghỉ ngơi để tiêu hoá. Chạy đua mạnh ngay ở bước 3 dễ gây xóc hông, đau bụng và hại tiêu hoá.","en":"After a meal, the stomach needs quiet time to digest. Racing right away in step 3 can cause cramps and upset digestion."},
          {"loai":"day","o":[{"vi":"Cất bát gọn gàng","en":"Put bowls away neatly"},{"vi":"Uống ngụm nước lọc","en":"Sip clean water"},{"vi":"Chạy đua ngoài sân ngay","en":"Race outside right away"}],"alt":{"vi":"Dãy 3 ô: Cất bát gọn gàng, Uống ngụm nước lọc, Chạy đua ngoài sân ngay.","en":"3-step strip: Put bowls away neatly, Sip clean water, Race outside right away."}}),
        q("s3-dg-care-tt10", "s3-digestion", 1,
          {"vi":"Bữa tối của Hoa có cơm và thịt. Nếu Hoa ăn thêm rau luộc và chuối, việc tiêu hoá sẽ đổi thế nào?","en":"Hoa has rice and meat for dinner. If Hoa also eats boiled greens and a banana, how does digestion change?"},
          {"vi":"Có thêm chất xơ nên đỡ bị táo bón","en":"There is more fibre, so constipation is less likely"},
          [{"vi":"Khó tiêu hơn, vì ruột không làm gì với rau","en":"It gets harder, because the gut does nothing with greens","loi":{"vi":"Hôm nào ít ăn rau, con đi vệ sinh dễ hơn hay khó hơn?","en":"On days with few vegetables, is going to the toilet easier or harder?"}},
            {"vi":"Không đổi, vì cơm và thịt đã đủ mọi chất","en":"No change, because rice and meat have everything","loi":{"vi":"Trong cơm và thịt có nhiều chất xơ không? Loại thức ăn nào mới có nhiều?","en":"Do rice and meat have much fibre? Which foods do?"}},
            {"vi":"Không đổi, vì rau và chuối chỉ có nước","en":"No change, because greens and bananas are just water","loi":{"vi":"Con xé một cọng rau ra xem. Ngoài nước còn thấy những sợi gì?","en":"Pull a vegetable stalk apart. What threads do you see besides water?"}}],
          {"vi":"Rau và quả chín có nhiều chất xơ. Chất xơ giúp thức ăn đi qua ruột dễ hơn nên đỡ bị táo bón.","en":"Vegetables and ripe fruit have plenty of fibre. Fibre helps food move through the gut, so constipation is less likely."}),
        q("s3-dg-habit-tt9", "s3-digestion", 1,
          {"vi":"Mai ghi 3 việc vệ sinh ăn uống hằng ngày: 1) Rửa tay trước khi ăn; 2) Ăn chín uống sôi; 3) Đậy lồng bàn thức ăn thừa. Nhận xét nào đúng?","en":"Mai listed 3 daily food hygiene habits: 1) Wash hands before eating; 2) Eat cooked food and boiled water; 3) Cover leftover food. Which comment is right?"},
          {"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong"},
          [{"vi":"Sai ý 1, vì tay không dính bùn thì không cần rửa","en":"Wrong at point 1, because hands without mud need no washing","loi":{"vi":"Vi khuẩn nhỏ tới mức mắt không thấy. Nhìn tay sạch đã chắc là sạch chưa?","en":"Germs are too small to see. Is a hand that looks clean really clean?"}},
            {"vi":"Sai ý 2, vì nước ở vòi trong là uống được","en":"Wrong at point 2, because clear tap water is fine to drink","loi":{"vi":"Nước trong vẫn có thể có mầm bệnh. Đun sôi để làm gì?","en":"Clear water can still carry germs. What is boiling for?"}},
            {"vi":"Sai ý 3, vì thức ăn để mở cho thoáng mới lâu hỏng","en":"Wrong at point 3, because food keeps longer uncovered","loi":{"vi":"Để mở bát thức ăn thì con gì hay đậu vào?","en":"What lands on food left uncovered?"}}],
          {"vi":"Cả 3 ý của Mai đều là thói quen vệ sinh ăn uống đúng: rửa tay sạch, ăn chín uống sôi và che đậy thức ăn tránh ruồi bụi.","en":"All 3 of Mai's points are proper food hygiene habits: washing hands, eating cooked food and boiled water, and covering food from flies and dust."}),
        q("s3-dg-habit-tt10", "s3-digestion", 3,
          {"vi":"Đồng hồ ghi giờ Hùng ăn trưa xong và giờ đi đá bóng. Nếu Hùng đá bóng muộn hơn 15 phút, thời gian nghỉ sau ăn đổi thế nào?","en":"The clocks show when Hung finishes lunch and when football starts. If Hung plays 15 minutes later, how does the rest time change?"},
          {"vi":"Tăng từ 30 phút lên 45 phút","en":"It goes up from 30 to 45 minutes"},
          [{"vi":"Giảm từ 30 phút xuống 15 phút","en":"It goes down from 30 to 15 minutes","loi":{"vi":"Đá bóng muộn hơn thì phải chờ lâu hơn hay nhanh hơn? Con quay kim đồng hồ xem.","en":"If football starts later, is the wait longer or shorter? Turn the clock hands to see."}},
            {"vi":"Tăng từ 30 phút lên 1 giờ","en":"It goes up from 30 minutes to 1 hour","loi":{"vi":"Số này thêm tới 30 phút. Con đọc lại đề xem muộn hơn bao nhiêu phút.","en":"This adds 30 minutes. Read again: how many minutes later?"}},
            {"vi":"Vẫn là 30 phút","en":"It stays at 30 minutes","loi":{"vi":"Giờ ăn xong không đổi, còn giờ đá bóng thì sao?","en":"The end of lunch stays the same. What about the start of football?"}}],
          {"vi":"Ban đầu từ 12 giờ đến 12 giờ 30 phút là 30 phút. Lùi giờ đá bóng thêm 15 phút thành 12 giờ 45 phút, nên thời gian nghỉ tăng lên 45 phút.","en":"From 12:00 to 12:30 is 30 minutes. Moving football 15 minutes later to 12:45 increases the rest period to 45 minutes, which helps digestion."},
          {"loai":"dong-ho","mat":[{"gio":12,"phut":0,"nhan":{"vi":"Ăn xong","en":"Lunch done"}},{"gio":12,"phut":30,"nhan":{"vi":"Đá bóng","en":"Football"}}],"alt":{"vi":"Hai đồng hồ: Ăn xong lúc 12 giờ, Đá bóng lúc 12 giờ 30 phút.","en":"Two clocks: Lunch done at 12:00, Football at 12:30."}}),
        q("s3-bt-count-tt9", "s3-baby-teeth", 0,
          {"vi":"Chi lập bảng số răng của em bé 5 tuổi (đủ bộ răng sữa) và người lớn (đủ bộ răng vĩnh viễn). Con kiểm tra lại, thấy thế nào?","en":"Chi made a table of tooth counts for a 5-year-old (full baby teeth) and an adult (full adult teeth). Check it again. What do you find?"},
          {"vi":"Sai dòng 4, vì 32 : 4 = 8 chiếc","en":"Wrong in row 4, because 32 ÷ 4 = 8 teeth"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này tin bảng ngay. Con lấy số chiếc của từng góc nhân với 4 để thử lại.","en":"This trusts the table. Multiply the teeth in one corner by 4 to check."}},
            {"vi":"Sai dòng 1, vì đủ bộ răng sữa có 24 chiếc","en":"Wrong in row 1, because a full set of baby teeth has 24","loi":{"vi":"Mỗi góc hàm có 5 răng sữa. Bốn góc có mấy chiếc?","en":"Each corner has 5 baby teeth. How many do four corners have?"}},
            {"vi":"Sai dòng 2, vì 20 : 4 = 4 chiếc","en":"Wrong in row 2, because 20 ÷ 4 = 4 teeth","loi":{"vi":"Con thử lại bằng phép nhân: 4 × 4 được bao nhiêu?","en":"Check by multiplying: what is 4 × 4?"}}],
          {"vi":"Bộ răng sữa có 20 chiếc, mỗi góc 20 : 4 = 5 chiếc. Bộ răng vĩnh viễn có 32 chiếc, mỗi góc phải là 32 : 4 = 8 chiếc, nên dòng 4 sai.","en":"A full baby set has 20 teeth, or 5 per corner. A full adult set has 32 teeth, or 32 ÷ 4 = 8 per corner, so row 4 showing 6 is wrong."},
          {"loai":"bang","cot":[{"vi":"Bộ răng","en":"Tooth set"},{"vi":"Số chiếc","en":"Count"}],"hang":[[{"vi":"Răng sữa","en":"Baby teeth"},20],[{"vi":"Góc răng sữa","en":"Baby corner"},5],[{"vi":"Răng vĩnh viễn","en":"Adult teeth"},32],[{"vi":"Góc vĩnh viễn","en":"Adult corner"},6]],"alt":{"vi":"Bảng 4 dòng: Răng sữa 20, Góc răng sữa 5, Răng vĩnh viễn 32, Góc vĩnh viễn 6.","en":"4-row table: Baby teeth 20, Baby corner 5, Adult teeth 32, Adult corner 6."}}),
        q("s3-bt-count-tt10", "s3-baby-teeth", 2,
          {"vi":"Biểu đồ ghi số răng ở 4 góc hàm của An, 8 tuổi (giả sử). Nếu An mọc thêm 1 răng ở góc dưới trái, tổng số răng đổi thế nào?","en":"The chart shows the teeth in the 4 corners of An’s mouth at age 8 (made-up data). If 1 more tooth grows in the lower left, how does the total change?"},
          {"vi":"Từ 23 lên 24 chiếc","en":"From 23 to 24"},
          [{"vi":"Từ 24 lên 25 chiếc","en":"From 24 to 25","loi":{"vi":"Cách này coi bốn cột cao bằng nhau. Con đọc lại từng cột.","en":"This takes all four bars as equal. Read each bar again."}},
            {"vi":"Vẫn là 23 chiếc","en":"It stays at 23","loi":{"vi":"Biểu đồ đếm răng đang có. Mọc thêm một chiếc thì phải đếm thêm không?","en":"The chart counts the teeth there now. Does a new one count?"}},
            {"vi":"Từ 23 lên 27 chiếc","en":"From 23 to 27","loi":{"vi":"Số này thêm răng ở cả 4 góc. Đề nói mấy góc mọc thêm?","en":"This adds a tooth in all 4 corners. How many corners get a new tooth?"}}],
          {"vi":"Hiện tại An có 6 + 6 + 5 + 6 = 23 chiếc răng. Mọc thêm 1 răng ở góc dưới trái giúp góc này lên 6 chiếc và tổng tăng thành 24 chiếc.","en":"An currently has 6 + 6 + 5 + 6 = 23 teeth. Growing 1 tooth in the lower-left brings that corner to 6 and the total to 24."},
          {"loai":"cot","donVi":{"vi":"chiếc","en":"teeth"},"vach":1,"cot":[{"nhan":{"vi":"Trên trái","en":"Up left"},"so":6},{"nhan":{"vi":"Trên phải","en":"Up right"},"so":6},{"nhan":{"vi":"Dưới trái","en":"Low left"},"so":5},{"nhan":{"vi":"Dưới phải","en":"Low right"},"so":6}],"alt":{"vi":"Biểu đồ cột số răng: Trên trái 6, Trên phải 6, Dưới trái 5, Dưới phải 6.","en":"Bar chart of teeth: Up-left 6, Up-right 6, Low-left 5, Low-right 6."}}),
        q("s3-bt-care-tt9", "s3-baby-teeth", 2,
          {"vi":"Đức ghi 3 bước chải răng buổi tối như hình. Nhận xét nào đúng?","en":"Duc wrote 3 bedtime toothbrushing steps as shown. Which comment is right?"},
          {"vi":"Sai bước 3, vì đường bám trên răng suốt đêm dễ gây sâu răng","en":"Wrong at step 3, because sugar left on teeth all night can cause decay"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Làm xong cả ba bước, trên răng còn lại những gì?","en":"This reads too fast. After all the steps, what is left on the teeth?"}},
            {"vi":"Sai bước 1, vì chỉ cần chải mặt ngoài răng cửa","en":"Wrong at step 1, because only the fronts of the front teeth need brushing","loi":{"vi":"Con nhai cơm bằng răng nào? Thức ăn hay mắc lại ở đâu?","en":"Which teeth do you chew rice with? Where does food get stuck?"}},
            {"vi":"Sai bước 2, vì nuốt bọt kem cũng được","en":"Wrong at step 2, because it is fine to swallow the foam","loi":{"vi":"Kem đánh răng để làm sạch răng. Nó có phải thức ăn không?","en":"Toothpaste is for cleaning teeth. Is it food?"}}],
          {"vi":"Chải đủ các mặt răng rồi nhổ bọt ra là đúng. Uống sữa ngọt xong ngủ luôn thì đường ở trên răng cả đêm, dễ sâu răng.","en":"Brushing every side and spitting out the foam are right. Sweet milk just before sleep leaves sugar on the teeth all night, which can cause decay."},
          {"loai":"day","o":[{"vi":"Chải đủ các mặt răng","en":"Brush every side"},{"vi":"Nhổ hết bọt kem ra","en":"Spit out all the foam"},{"vi":"Uống sữa ngọt rồi ngủ","en":"Drink sweet milk, then sleep"}],"alt":{"vi":"Dãy 3 ô: Chải đủ các mặt răng, Nhổ hết bọt kem ra, Uống sữa ngọt rồi ngủ.","en":"3-step strip: Brush every side, Spit out all the foam, Drink sweet milk, then sleep."}}),
        q("s3-bt-care-tt10", "s3-baby-teeth", 0,
          {"vi":"Lan chải răng sáng và tối bằng bàn chải mềm. Nếu Lan đổi sang bàn chải rất cứng và chà thật mạnh, điều gì dễ xảy ra?","en":"Lan brushes morning and night with a soft brush. If Lan changes to a very hard brush and scrubs hard, what is likely?"},
          {"vi":"Nướu dễ chảy máu, men răng mòn dần","en":"Gums may bleed and enamel slowly wears away"},
          [{"vi":"Răng sạch hơn, nướu vẫn khoẻ","en":"Teeth get cleaner and gums stay healthy","loi":{"vi":"Con thử chà lông cứng lên mu bàn tay. Chỗ da mềm sẽ thế nào?","en":"Rub something bristly on the back of your hand. What happens to soft skin?"}},
            {"vi":"Nướu đau, còn men răng dày thêm","en":"Gums hurt, but enamel gets thicker","loi":{"vi":"Chà mãi một chỗ thì chỗ ấy dày lên hay mòn đi?","en":"Does rubbing one spot again and again make it thicker or thinner?"}},
            {"vi":"Không đổi gì, vì vẫn chải hai lần","en":"Nothing changes, because it is still twice a day","loi":{"vi":"Số lần không đổi, nhưng cách chải đã đổi. Lông cứng khác lông mềm ở chỗ nào?","en":"The number of times is the same, but the way is not. How do hard bristles differ from soft ones?"}}],
          {"vi":"Bàn chải lông quá cứng kết hợp chà ngang mạnh dễ làm trầy xước nướu gây chảy máu và làm mòn lớp men bảo vệ răng. Nên dùng lông mềm và chải nhẹ.","en":"Very stiff bristles with hard sideways scrubbing can injure gums, cause bleeding, and wear down protective enamel. Soft bristles and gentle brushing are safer."})
      ]
    },
    {
      id: "tnxh3-tl-tim-nao", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: tim mạch và thần kinh","en":"Science 3 · Spot the slip, try a change: heart and nerves"}, goal: GOAL,
      levels: [
        lv("s3-cr-flow", "Vai trò của tim, mạch máu và vòng tuần hoàn", "Role of the heart, blood vessels and circulation"),
        lv("s3-cr-pulse", "Đo nhịp mạch lúc nghỉ, sau vận động và bảo vệ tim", "Counting pulse at rest, after exercise and heart care"),
        lv("s3-nv-parts", "Não, tuỷ sống, dây thần kinh và đường đi của tin", "Brain, spinal cord, nerves and how messages travel"),
        lv("s3-nv-protect", "Bảo vệ não: ngủ đủ, đội mũ bảo hiểm, phản xạ an toàn", "Protecting the brain: sleep, helmets and safe reflexes"),
        lv("s3-nv-apply", "Giữ an toàn cho cơ quan thần kinh mỗi ngày", "Keeping the nervous system safe every day")
      ],
      questions: [
        q("s3-cr-flow-tt9", "s3-circulation", 3,
          {"vi":"Quân lập bảng về việc của tim và các mạch máu như hình. Bài làm này đúng hay sai ở đâu?","en":"Quan made a table of what the heart and blood vessels do, as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 2, vì động mạch đưa máu từ tim đi","en":"Wrong in row 2, because arteries carry blood away from the heart"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Nếu bảng đúng thì mạch nào đưa máu đi nuôi cơ thể?","en":"This reads too fast. If the table is right, which vessels feed the body?"}},
            {"vi":"Sai dòng 1, vì phổi mới đẩy máu đi","en":"Wrong in row 1, because the lungs pump the blood","loi":{"vi":"Con đặt tay lên ngực trái. Cái gì đang đập đều?","en":"Put a hand on the left of your chest. What is beating?"}},
            {"vi":"Sai dòng 3, vì tĩnh mạch đưa máu từ tim đi","en":"Wrong in row 3, because veins carry blood away from the heart","loi":{"vi":"Máu đi nuôi cơ thể xong phải quay về. Mạch nào làm việc ấy?","en":"After feeding the body, blood must go back. Which vessels do that?"}}],
          {"vi":"Tim co bóp đẩy máu đi. Động mạch đưa máu từ tim đi khắp cơ thể, tĩnh mạch đưa máu về tim, nên dòng 2 sai.","en":"The heart pumps blood out. Arteries carry it away around the body and veins bring it back, so row 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Bộ phận","en":"Part"},{"vi":"Việc làm","en":"Job"}],"hang":[[{"vi":"Tim","en":"Heart"},{"vi":"Đẩy máu đi","en":"Pumps blood"}],[{"vi":"Động mạch","en":"Arteries"},{"vi":"Đưa máu về tim","en":"To the heart"}],[{"vi":"Tĩnh mạch","en":"Veins"},{"vi":"Đưa máu về tim","en":"To the heart"}]],"alt":{"vi":"Bảng: Tim – Đẩy máu đi; Động mạch – Đưa máu về tim; Tĩnh mạch – Đưa máu về tim.","en":"Table: Heart – Pumps blood; Arteries – To the heart; Veins – To the heart."}}),
        q("s3-cr-flow-tt10", "s3-circulation", 1,
          {"vi":"Con đang ngồi đọc sách. Nếu con đứng dậy tập thể dục 5 phút, tim và máu sẽ đổi thế nào?","en":"You are sitting and reading. If you get up and exercise for 5 minutes, what changes in your heart and blood?"},
          {"vi":"Tim đập nhanh hơn, máu chảy nhanh hơn","en":"The heart beats faster and blood flows faster"},
          [{"vi":"Tim đập chậm lại để người đỡ mệt","en":"The heart slows down so you get less tired","loi":{"vi":"Con chạy tại chỗ một lúc rồi đặt tay lên ngực. Tim đập thế nào?","en":"Run on the spot, then put a hand on your chest. How does your heart feel?"}},
            {"vi":"Tim đập như cũ, chỉ thở nhanh hơn","en":"The heart stays the same, only breathing speeds up","loi":{"vi":"Thở nhanh để lấy thêm ô-xi. Cái gì đưa ô-xi ấy tới chân tay?","en":"Fast breathing brings in more oxygen. What carries it to your arms and legs?"}},
            {"vi":"Tim đập nhanh hơn, máu chảy chậm lại","en":"The heart beats faster but blood slows down","loi":{"vi":"Mỗi nhịp tim đẩy đi một lượng máu. Nhiều nhịp hơn thì máu đi nhanh hay chậm?","en":"Each beat pushes out some blood. With more beats, does blood go faster or slower?"}}],
          {"vi":"Khi vận động, cơ bắp cần nhiều khí ô-xi và chất dinh dưỡng hơn, nên tim đập nhanh hơn để đẩy máu lưu thông mạnh hơn.","en":"During exercise, muscles need more oxygen and nutrients, so the heart beats faster to circulate blood more briskly."}),
        q("s3-cr-pulse-tt9", "s3-circulation", 1,
          {"vi":"Thảo ghi 3 ý về nhịp tim: 1) Lúc chạy, tim đập nhanh hơn; 2) Lúc ngồi nghỉ, tim đập chậm dần; 3) Lúc ngủ, tim ngừng đập để nghỉ. Con đồng ý với nhận xét nào?","en":"Thao wrote 3 points about heartbeats: 1) Running makes the heart beat faster; 2) Sitting down to rest slows it; 3) During sleep the heart stops to rest. Which comment do you agree with?"},
          {"vi":"Sai ý 3, vì lúc ngủ tim vẫn đập, chỉ chậm hơn","en":"Wrong at point 3, because the heart keeps beating in sleep, only slower"},
          [{"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Cách này đọc lướt. Con thử áp tai vào ngực một người đang ngủ xem nghe thấy gì.","en":"This reads too fast. Put your ear to the chest of someone asleep. What do you hear?"}},
            {"vi":"Sai ý 1, vì chạy làm tim mệt nên tim đập chậm","en":"Wrong at point 1, because running tires the heart, so it slows","loi":{"vi":"Con chạy tại chỗ một lúc rồi đặt tay lên ngực xem.","en":"Run on the spot for a while, then put a hand on your chest."}},
            {"vi":"Sai ý 2, vì nghỉ rồi tim vẫn đập nhanh như lúc chạy","en":"Wrong at point 2, because the heart stays as fast as when running","loi":{"vi":"Con đếm mạch ngay sau khi chạy, rồi đếm lại sau 10 phút ngồi yên.","en":"Count your pulse right after running, then again after sitting for 10 minutes."}}],
          {"vi":"Chạy thì tim đập nhanh, nghỉ thì chậm dần. Lúc ngủ tim vẫn đập để đưa máu đi nuôi cơ thể, nên ý 3 sai.","en":"Running speeds the heart up and rest slows it down. In sleep it still beats to send blood around the body, so point 3 is wrong."}),
        q("s3-cr-pulse-tt10", "s3-circulation", 3,
          {"vi":"Biểu đồ ghi nhịp mạch trong 1 phút của Nam ở 3 lúc (giả sử). Vừa chạy xong, Nam ngồi yên 10 phút. Nhịp mạch sẽ đổi thế nào?","en":"The chart shows Nam’s pulse in 1 minute at 3 moments (made-up data). After the run, Nam sits still for 10 minutes. How does the pulse change?"},
          {"vi":"Giảm dần từ 140 về gần 80","en":"It falls from 140 to near 80"},
          [{"vi":"Tăng tiếp từ 140 lên 180","en":"It climbs from 140 to 180","loi":{"vi":"Ngồi yên thì cơ thể cần nhiều sức hơn hay ít sức hơn lúc chạy?","en":"Does sitting take more effort than running, or less?"}},
            {"vi":"Vẫn giữ ở mức 140","en":"It stays at 140","loi":{"vi":"Con nhớ lại sau giờ thể dục: ngồi một lúc thì ngực còn đập mạnh không?","en":"After PE, when you sit for a while, is your heart still pounding?"}},
            {"vi":"Giảm dần từ 140 về 100 rồi dừng ở đó","en":"It falls from 140 to 100 and stays there","loi":{"vi":"100 là nhịp mạch lúc Nam đang làm gì? Bây giờ Nam đang làm gì?","en":"What is Nam doing when the pulse is 100? What is Nam doing now?"}}],
          {"vi":"Khi vừa chạy xong nhịp mạch là 140 lần/phút. Ngồi nghỉ yên 10 phút giúp cơ thể dịu lại, nhịp mạch giảm dần về gần mức 80 lần/phút lúc ngồi yên.","en":"Right after running, the pulse is 140 beats/min. Sitting quietly for 10 minutes lets the heart slow down back toward the resting 80 beats/min."},
          {"loai":"cot","donVi":{"vi":"lần","en":"beats"},"vach":20,"cot":[{"nhan":{"vi":"Ngồi yên","en":"Sitting"},"so":80},{"nhan":{"vi":"Đi bộ","en":"Walking"},"so":100},{"nhan":{"vi":"Vừa chạy","en":"Running"},"so":140}],"alt":{"vi":"Biểu đồ cột nhịp mạch: Ngồi yên 80 lần, Đi bộ 100 lần, Vừa chạy 140 lần.","en":"Bar chart of pulse: Sitting 80 beats, Walking 100 beats, Running 140 beats."}}),
        q("s3-nv-parts-tt9", "s3-nervous", 0,
          {"vi":"Nhung vẽ đường đi của tin khi đang đạp xe thì thấy đèn đỏ. Bài làm này đúng hay sai ở đâu?","en":"Nhung drew how a message travels when a cyclist sees a red light. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 2, vì não mới nhận tin và ra lệnh","en":"Wrong at step 2, because the brain gets the message and decides"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn sơ đồ. Khi làm toán khó, con nghĩ bằng bộ phận nào?","en":"This trusts the diagram. When you do hard sums, which part of you thinks?"}},
            {"vi":"Sai bước 1, vì da mới nhận ra đèn đỏ","en":"Wrong at step 1, because the skin notices the red light","loi":{"vi":"Con nhắm mắt lại. Con còn biết đèn màu gì không?","en":"Close your eyes. Can you still tell the colour of the light?"}},
            {"vi":"Sai bước 3, vì mạch máu mới đưa lệnh đi","en":"Wrong at step 3, because blood vessels carry the order","loi":{"vi":"Mạch máu chở máu đi nuôi cơ thể. Còn tin tức chạy trên đường nào?","en":"Blood vessels carry blood. What do messages travel along?"}}],
          {"vi":"Mắt thấy đèn đỏ, báo về não. Não ra lệnh, dây thần kinh đưa lệnh tới tay để bóp phanh. Tim chỉ đẩy máu nên bước 2 sai.","en":"The eyes see red and tell the brain. The brain decides, and nerves carry the order to the hands. The heart only pumps blood, so step 2 is wrong."},
          {"loai":"day","o":[{"vi":"Mắt thấy đèn đỏ","en":"Eyes see a red light"},{"vi":"Tim nhận tin, ra lệnh","en":"The heart decides"},{"vi":"Dây thần kinh đưa lệnh đi","en":"Nerves carry the order"},{"vi":"Tay bóp phanh","en":"Hands brake"}],"alt":{"vi":"Dãy 4 ô: Mắt thấy đèn đỏ, Tim nhận tin, ra lệnh, Dây thần kinh đưa lệnh đi, Tay bóp phanh.","en":"4-step strip: Eyes see a red light, The heart decides, Nerves carry the order, Hands brake."}}),
        q("s3-nv-parts-tt10", "s3-nervous", 2,
          {"vi":"Chạm phải vật nóng, tay con rụt lại ngay, chưa kịp nghĩ. Nếu tay phải chờ con nghĩ xong mới rụt thì sao?","en":"When you touch something hot, your hand pulls back before you can think. What if it had to wait until you had thought about it?"},
          {"vi":"Tay chạm lâu hơn nên dễ bỏng nặng hơn","en":"It touches for longer, so the burn could be worse"},
          [{"vi":"Tay rụt chậm hơn nhưng bỏng nhẹ hơn","en":"It pulls back later but the burn is lighter","loi":{"vi":"Chạm vào vật nóng càng lâu thì nhiệt truyền sang tay càng nhiều hay càng ít?","en":"The longer you touch it, does more heat reach your hand or less?"}},
            {"vi":"Tay rụt nhanh hơn, vì đã nghĩ kĩ","en":"It pulls back faster, because you thought carefully","loi":{"vi":"Nghĩ thêm thì có mất thêm thời gian không?","en":"Does thinking take extra time?"}},
            {"vi":"Không khác gì, vì cuối cùng tay vẫn rụt","en":"No difference, because it pulls back in the end","loi":{"vi":"Rụt ngay và rụt sau vài giây khác nhau ở chỗ nào?","en":"How is pulling back at once different from waiting a few seconds?"}}],
          {"vi":"Rụt tay ngay là phản xạ, do tuỷ sống điều khiển. Nếu phải chờ nghĩ, tay chạm vật nóng lâu hơn và dễ bỏng nặng hơn.","en":"Pulling back at once is a reflex, controlled by the spinal cord. Waiting to think means a longer touch and possibly a worse burn."}),
        q("s3-nv-protect-tt9", "s3-nervous", 2,
          {"vi":"Trang ghi 3 bước bảo vệ đầu khi ngồi sau xe máy như hình. Con đồng ý với nhận xét nào?","en":"Trang wrote 3 steps to protect the head when riding behind on a motorbike. Which comment do you agree with?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì mũ rộng một chút mới thoáng","en":"Wrong at step 1, because a slightly loose helmet is airier","loi":{"vi":"Con đội mũ rộng rồi lắc đầu. Mũ có nằm yên không?","en":"Put on a loose helmet and shake your head. Does it stay put?"}},
            {"vi":"Sai bước 2, vì đi gần nhà thì không cần cài quai","en":"Wrong at step 2, because short trips need no strap","loi":{"vi":"Đi gần nhà thì xe có bao giờ phải phanh gấp không?","en":"On short trips, does a motorbike ever have to stop suddenly?"}},
            {"vi":"Sai bước 3, vì ngồi sau thì không cần bám","en":"Wrong at step 3, because the person behind need not hold on","loi":{"vi":"Xe đang đứng bỗng chạy nhanh thì người ngồi sau ngả về phía nào?","en":"When a motorbike starts off fast, which way does the person behind lean?"}}],
          {"vi":"Cả 3 bước của Trang đều đúng và an toàn: chọn mũ vừa cỡ đầu, cài quai chắc chắn và ngồi ngay ngắn bám vững khi đi xe máy.","en":"All 3 of Trang's steps are safe and right: wearing a fitting helmet, fastening the strap snugly, and sitting steadily while holding on."},
          {"loai":"day","o":[{"vi":"Chọn mũ vừa đầu","en":"Pick a helmet that fits"},{"vi":"Cài quai mũ vừa khít","en":"Fasten the strap snugly"},{"vi":"Ngồi ngay, ôm người lái","en":"Sit still, hold the driver"}],"alt":{"vi":"Dãy 3 ô: Chọn mũ vừa đầu, Cài quai mũ vừa khít, Ngồi ngay, ôm người lái.","en":"3-step strip: Pick a helmet that fits, Fasten the strap snugly, Sit still, hold the driver."}}),
        q("s3-nv-protect-tt10", "s3-nervous", 0,
          {"vi":"Con vẫn ngủ 9 giờ mỗi đêm. Nếu nhiều hôm liền con thức khuya xem màn hình và chỉ ngủ 6 giờ, ban ngày con sẽ thế nào?","en":"You usually sleep 9 hours a night. If you stay up with a screen and sleep only 6 hours for many days, how will you be in the daytime?"},
          {"vi":"Buồn ngủ, khó tập trung hơn","en":"Sleepy and less able to focus"},
          [{"vi":"Vẫn tỉnh táo, vì não sẽ quen dần","en":"Still alert, because the brain gets used to it","loi":{"vi":"Con nhớ lại hôm sau một đêm thức khuya. Càng nhiều hôm thế thì càng đỡ hay càng mệt?","en":"Remember a day after a late night. Do more late nights make it better or worse?"}},
            {"vi":"Chỉ mỏi mắt, còn não vẫn nhanh nhẹn","en":"Only the eyes get tired, the brain stays quick","loi":{"vi":"Lúc ngủ, não được làm gì? Thiếu 3 giờ ấy thì sao?","en":"What does the brain do in sleep? What if 3 hours are missing?"}},
            {"vi":"Không đổi, vì 6 giờ là đủ cho trẻ em","en":"No change, because 6 hours is enough for children","loi":{"vi":"Trẻ tiểu học cần ngủ ít nhất 9 giờ. Con so với 6 giờ xem.","en":"Primary school children need at least 9 hours. Compare that with 6."}}],
          {"vi":"Ngủ đủ giấc giúp cơ quan thần kinh nghỉ ngơi. Nếu thức khuya xem màn hình chỉ ngủ 6 giờ, ban ngày não sẽ mệt mỏi, buồn ngủ và khó tập trung học tập.","en":"Enough sleep lets the nervous system rest. Sleeping only 6 hours after late screen time leaves the brain tired, drowsy, and less focused."}),
        q("s3-nv-apply-tt9", "s3-nervous", 3,
          {"vi":"Long ghi 3 việc cho buổi tối trước ngày thi: 1) Học 30 phút thì nghỉ mắt; 2) Uống nước lọc; 3) Uống trà đặc để thức tới khuya. Con kiểm tra lại, thấy thế nào?","en":"Long plans the evening before a test: 1) Study 30 minutes, then rest the eyes; 2) Drink plain water; 3) Drink strong tea to stay up late. Check it again. What do you find?"},
          {"vi":"Sai ý 3, vì trà đặc và thức khuya làm não mệt","en":"Wrong at point 3, because strong tea and late nights tire the brain"},
          [{"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Cách này đọc lướt. Với từng việc, con nghĩ xem sáng hôm sau Long sẽ thấy thế nào.","en":"This reads too fast. For each one, think how Long will feel next morning."}},
            {"vi":"Sai ý 1, vì phải học liền 3 giờ mới nhớ lâu","en":"Wrong at point 1, because you must study 3 hours without a break to remember","loi":{"vi":"Con đọc sách thật lâu không nghỉ. Trang cuối con còn nhớ rõ như trang đầu không?","en":"After reading for ages, do you remember the last page as well as the first?"}},
            {"vi":"Sai ý 2, vì nước lọc cũng làm mất ngủ như trà","en":"Wrong at point 2, because plain water keeps you awake like tea","loi":{"vi":"Trong trà có chất kích thích. Trong nước lọc có không?","en":"Tea has a stimulant in it. Does plain water?"}}],
          {"vi":"Học có lúc nghỉ và uống nước lọc đều tốt. Trà đặc có chất kích thích làm khó ngủ, sáng hôm sau não sẽ mệt, nên ý 3 sai.","en":"Study breaks and plain water are both good. Strong tea has a stimulant that keeps you awake, so the brain is tired next morning. Point 3 is wrong."}),
        q("s3-nv-apply-tt10", "s3-nervous", 1,
          {"vi":"Vy học liền 60 phút rồi nghỉ 10 phút. Nếu đổi thành học 30 phút, nghỉ 10 phút, rồi học thêm 30 phút thì sao?","en":"Vy studies for 60 minutes and then rests for 10. What if Vy studies 30 minutes, rests 10, then studies 30 more?"},
          {"vi":"Vẫn học 60 phút nhưng đỡ mệt hơn","en":"Still 60 minutes of study, but less tiring"},
          [{"vi":"Chỉ còn học 30 phút, đỡ mệt hơn","en":"Only 30 minutes of study, but less tiring","loi":{"vi":"Cách này mới đếm một lần học. Vy học mấy lần 30 phút?","en":"This counts one study time. How many 30-minute times are there?"}},
            {"vi":"Vẫn học 60 phút và mệt như cũ","en":"Still 60 minutes of study, and just as tiring","loi":{"vi":"Giờ nghỉ nằm ở giữa. Lúc bắt đầu học lần hai, mắt và não thế nào?","en":"The rest is now in the middle. How are the eyes and brain at the start of the second part?"}},
            {"vi":"Học được tới 70 phút, đỡ mệt hơn","en":"70 minutes of study, and less tiring","loi":{"vi":"70 phút là cả lúc nghỉ. Con cộng riêng những lúc học.","en":"70 minutes includes the rest. Add up only the study times."}}],
          {"vi":"30 + 30 = 60 phút nên thời gian học không đổi. Nghỉ xen giữa giúp mắt và não đỡ mệt hơn.","en":"30 + 30 = 60 minutes, so the study time is the same. A break in the middle makes it less tiring for the eyes and brain."})
      ]
    },
    {
      id: "tnxh3-tl-dia-cau-dia-hinh", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: địa cầu, khí hậu và địa hình","en":"Science 3 · Spot the slip, try a change: globe, climate and landforms"}, goal: GOAL,
      levels: [
        lv("s3-cz-map", "Xích đạo, hai bán cầu và vị trí Việt Nam", "Equator, hemispheres and location of Viet Nam"),
        lv("s3-cz-zones", "Đặc điểm năm đới khí hậu trên Trái Đất", "Features of the five climate zones on Earth"),
        lv("s3-cz-apply", "Góc chiếu Mặt Trời và chuẩn bị đồ theo khí hậu", "Sunlight angle and packing for climates"),
        lv("s3-lf-land", "Phân biệt núi, đồi, cao nguyên và đồng bằng", "Distinguishing mountains, hills, plateaus and plains"),
        lv("s3-lf-water", "Sông, hồ, đại dương và vị trí châu Á", "Rivers, lakes, oceans and locating Asia")
      ],
      questions: [
        q("s3-cz-map-tt9", "s3-climate-zones", 1,
          {"vi":"An nhìn quả địa cầu rồi lập bảng như hình. Con kiểm tra lại, thấy thế nào?","en":"An looked at a globe and made the table shown. Check it again. What do you find?"},
          {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong"},
          [{"vi":"Sai dòng 1, vì xích đạo nằm ở đới ôn hoà","en":"Wrong in row 1, because the equator is in the temperate zone","loi":{"vi":"Ở xích đạo, tia nắng chiếu gần thẳng xuống. Nơi ấy nhiều nắng hay ít nắng?","en":"At the equator, sunlight comes almost straight down. Is there a lot of sun or little?"}},
            {"vi":"Sai dòng 2, vì Việt Nam ở bán cầu Nam","en":"Wrong in row 2, because Vietnam is in the Southern Hemisphere","loi":{"vi":"Con tìm Việt Nam trên quả địa cầu: ở phía trên hay phía dưới xích đạo?","en":"Find Vietnam on a globe. Is it above or below the equator?"}},
            {"vi":"Sai dòng 3, vì chỉ cực Bắc lạnh, cực Nam thì nóng","en":"Wrong in row 3, because only the North Pole is cold and the South Pole is hot","loi":{"vi":"Chim cánh cụt sống quanh cực Nam. Ở đó có những gì?","en":"Penguins live near the South Pole. What is it like there?"}}],
          {"vi":"Cả 3 dòng đều đúng: vùng quanh xích đạo là đới nóng, Việt Nam nằm ở bán cầu Bắc, cực Nam nằm trong đới lạnh.","en":"All 3 rows are right: the hot zone lies around the equator, Vietnam is in the Northern Hemisphere, and the South Pole is in the cold zone."},
          {"loai":"bang","cot":[{"vi":"Nơi","en":"Place"},{"vi":"Ở đâu","en":"Where"}],"hang":[[{"vi":"Xích đạo","en":"Equator"},{"vi":"Đới nóng","en":"Hot zone"}],[{"vi":"Việt Nam","en":"Vietnam"},{"vi":"Bán cầu Bắc","en":"North half"}],[{"vi":"Cực Nam","en":"South Pole"},{"vi":"Đới lạnh","en":"Cold zone"}]],"alt":{"vi":"Bảng: Xích đạo – Đới nóng; Việt Nam – Bán cầu Bắc; Cực Nam – Đới lạnh.","en":"Table: Equator – Hot zone; Vietnam – North half; South Pole – Cold zone."}}),
        q("s3-cz-map-tt10", "s3-climate-zones", 3,
          {"vi":"Con đặt ngón tay lên đường xích đạo của quả địa cầu rồi đưa thẳng lên cực Bắc. Ngón tay đi qua các đới theo thứ tự nào?","en":"You put a finger on the equator of a globe and slide it straight up to the North Pole. In what order does it cross the zones?"},
          {"vi":"Đới nóng, đới ôn hoà, đới lạnh","en":"Hot, temperate, cold"},
          [{"vi":"Đới lạnh, đới ôn hoà, đới nóng","en":"Cold, temperate, hot","loi":{"vi":"Con xem lại ngón tay xuất phát ở đâu. Ở đó nắng nhiều hay ít?","en":"Where does your finger start? Is there a lot of sun there?"}},
            {"vi":"Đới nóng, đới lạnh, đới ôn hoà","en":"Hot, cold, temperate","loi":{"vi":"Trời lạnh dần khi đi lên cực. Đới vừa phải nằm ở khoảng nào?","en":"It gets colder towards the pole. Where does the mild zone fit?"}},
            {"vi":"Đới ôn hoà, đới nóng, đới lạnh","en":"Temperate, hot, cold","loi":{"vi":"Con chỉ lại vào đường xích đạo. Đó là đới nào?","en":"Point at the equator again. Which zone is that?"}}],
          {"vi":"Từ xích đạo đi dần về phía hai cực, ta đi lần lượt qua đới nóng, tới đới ôn hoà rồi đến đới lạnh quanh cực.","en":"Moving from the equator toward either pole passes in order from the warm zone to the temperate zone and then the cold zone."}),
        q("s3-cz-zones-tt9", "s3-climate-zones", 0,
          {"vi":"Huy lập bảng về 3 đới khí hậu như hình. Nhận xét nào đúng?","en":"Huy made a table of the 3 climate zones, as shown. Which comment is right?"},
          {"vi":"Sai dòng 2, vì đới ôn hoà có bốn mùa rõ rệt","en":"Wrong in row 2, because the temperate zone has four clear seasons"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con tìm từng đới trên quả địa cầu rồi so với bảng.","en":"This reads too fast. Find each zone on a globe and compare it with the table."}},
            {"vi":"Sai dòng 1, vì đới nóng có mùa đông rất rét","en":"Wrong in row 1, because the hot zone has very cold winters","loi":{"vi":"Đới nóng ở quanh xích đạo, nơi nắng nhiều nhất. Ở đó có tuyết rơi không?","en":"The hot zone is around the equator, where there is most sun. Does it snow there?"}},
            {"vi":"Sai dòng 3, vì đới lạnh có mùa hè nóng","en":"Wrong in row 3, because the cold zone has hot summers","loi":{"vi":"Con nhớ lại hình chụp ở gần cực: băng có tan hết vào mùa hè không?","en":"Remember photos taken near the poles. Does all the ice melt in summer?"}}],
          {"vi":"Đới nóng nóng quanh năm, đới lạnh rét quanh năm. Đới ôn hoà có đủ xuân, hạ, thu, đông nên dòng 2 sai.","en":"The hot zone is hot all year and the cold zone is cold all year. The temperate zone has spring, summer, autumn and winter, so row 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Đới","en":"Zone"},{"vi":"Khí hậu","en":"Climate"}],"hang":[[{"vi":"Đới nóng","en":"Hot"},{"vi":"Nóng quanh năm","en":"Always hot"}],[{"vi":"Đới ôn hoà","en":"Temperate"},{"vi":"Rét quanh năm","en":"Always cold"}],[{"vi":"Đới lạnh","en":"Cold"},{"vi":"Rét quanh năm","en":"Always cold"}]],"alt":{"vi":"Bảng: Đới nóng – Nóng quanh năm; Đới ôn hoà – Rét quanh năm; Đới lạnh – Rét quanh năm.","en":"Table: Hot – Always hot; Temperate – Always cold; Cold – Always cold."}}),
        q("s3-cz-zones-tt10", "s3-climate-zones", 2,
          {"vi":"Ở một nơi thuộc đới ôn hoà, mùa thu vừa hết và mùa đông bắt đầu. Cây cối và thời tiết sẽ đổi thế nào?","en":"In a place in the temperate zone, autumn has just ended and winter begins. How do the trees and weather change?"},
          {"vi":"Trời lạnh hơn, nhiều cây trụi lá","en":"It gets colder and many trees are bare"},
          [{"vi":"Trời ấm lên, cây đâm chồi","en":"It gets warmer and trees bud","loi":{"vi":"Cây đâm chồi là lúc hết mùa lạnh. Đó là mùa nào?","en":"Trees bud when the cold is over. Which season is that?"}},
            {"vi":"Không đổi, giống hệt mùa thu","en":"No change, just like autumn","loi":{"vi":"Đới ôn hoà có mấy mùa? Mỗi mùa có giống nhau không?","en":"How many seasons does the temperate zone have? Are they the same?"}},
            {"vi":"Trời lạnh hơn, lá cây xanh dày hơn","en":"It gets colder and leaves grow thicker","loi":{"vi":"Lá cây rụng từ mùa thu. Sang đông cây còn nhiều lá không?","en":"Leaves began to fall in autumn. Are there many left by winter?"}}],
          {"vi":"Ở đới ôn hoà, khi chuyển từ thu sang đông, nhiệt độ hạ thấp lạnh hơn, nhiều loài cây rụng lá và một số nơi có tuyết rơi.","en":"In temperate zones, moving from autumn to winter brings colder temperatures, leafless trees, and snow in many areas."}),
        q("s3-cz-apply-tt9", "s3-climate-zones", 2,
          {"vi":"Ngọc sắp đồ đi thăm người thân ở vùng đới lạnh: 1) Áo khoác dày; 2) Khăn len, găng tay; 3) Giày vải mỏng. Bài làm này đúng hay sai ở đâu?","en":"Ngoc packs to visit family in the cold zone: 1) Thick coat; 2) Wool scarf and gloves; 3) Thin cloth shoes. Is this right, or where does it go wrong?"},
          {"vi":"Sai ý 3, vì giày mỏng dễ thấm tuyết làm lạnh chân","en":"Wrong at point 3, because thin shoes let in snow and chill the feet"},
          [{"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Cách này đọc lướt. Con tưởng tượng mình đi bộ trên tuyết với từng món đồ ấy.","en":"This reads too fast. Imagine walking in snow with each of these things."}},
            {"vi":"Sai ý 1, vì trong nhà có lò sưởi nên không cần áo dày","en":"Wrong at point 1, because houses have heaters, so no thick coat is needed","loi":{"vi":"Ngọc có ở trong nhà suốt chuyến đi không?","en":"Will Ngoc stay indoors for the whole trip?"}},
            {"vi":"Sai ý 2, vì chỉ thân người mới cần giữ ấm","en":"Wrong at point 2, because only the body needs to stay warm","loi":{"vi":"Trời rét, con thấy chỗ nào trên người cóng trước?","en":"When it is cold, which parts of you feel numb first?"}}],
          {"vi":"Đới lạnh rét và nhiều tuyết. Áo dày, khăn len, găng tay giữ ấm tốt. Giày vải mỏng dễ thấm nước nên ý 3 sai.","en":"The cold zone is freezing and snowy. A thick coat, scarf and gloves keep Ngoc warm. Thin cloth shoes soak up water, so point 3 is wrong."}),
        q("s3-cz-apply-tt10", "s3-climate-zones", 0,
          {"vi":"Hai nhiệt kế đo nhiệt độ buổi trưa ở nơi A (đới nóng) và nơi B (đới ôn hoà). Nếu nơi B mát thêm 6 °C, hai nơi chênh nhau thế nào?","en":"Two thermometers show noon temperatures in City A (hot zone) and City B (temperate zone). If City B cools by 6 °C, how does the difference change?"},
          {"vi":"Tăng từ 12 °C lên 18 °C","en":"It goes up from 12 °C to 18 °C"},
          [{"vi":"Giảm từ 12 °C xuống 6 °C","en":"It goes down from 12 °C to 6 °C","loi":{"vi":"B mát đi thì tới gần A hay xa A hơn? Con đánh dấu số mới của B lên hình.","en":"If B gets cooler, is it closer to A or further away? Mark B’s new reading."}},
            {"vi":"Vẫn là 12 °C","en":"It stays at 12 °C","loi":{"vi":"A không đổi, nhưng B đã đổi. Con tính lại số của B trước.","en":"A has not changed, but B has. Work out B first."}},
            {"vi":"Tăng từ 12 °C lên 28 °C","en":"It goes up from 12 °C to 28 °C","loi":{"vi":"28 là 22 cộng 6. Đó là nhiệt độ của nơi nào, hay là độ chênh?","en":"28 is 22 plus 6. Is that a temperature or a difference?"}}],
          {"vi":"Ban đầu chênh nhau 34 − 22 = 12 °C. Khi B giảm 6 °C còn 16 °C, hai nơi chênh nhau 34 − 16 = 18 °C.","en":"At first the gap is 34 − 22 = 12 °C. When City B drops 6 °C to 16 °C, the gap widens to 34 − 16 = 18 °C."},
          {"loai":"nhiet-ke","cot":[{"do":34,"nhan":{"vi":"Nơi A","en":"City A"}},{"do":22,"nhan":{"vi":"Nơi B","en":"City B"}}],"alt":{"vi":"Hai nhiệt kế: nơi A 34 độ C, nơi B 22 độ C.","en":"Two thermometers: City A 34 degrees C, City B 22 degrees C."}}),
        q("s3-lf-land-tt9", "s3-landforms", 3,
          {"vi":"Khang lập bảng so sánh 3 dạng địa hình trên đất liền như hình. Nhận xét nào đúng?","en":"Khang made a table comparing 3 landforms as shown. Which comment is right?"},
          {"vi":"Sai dòng 2, vì đồi đỉnh tròn và sườn thoải","en":"Wrong in row 2, because hills have rounded tops"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con vẽ nhanh ba dạng địa hình ra giấy rồi so với bảng.","en":"This reads too fast. Sketch the three landforms and compare them with the table."}},
            {"vi":"Sai dòng 1, vì đồng bằng cao và dốc","en":"Wrong in row 1, because plains are high and steep","loi":{"vi":"Người ta hay trồng lúa ở đồng bằng. Ruộng lúa nước cần mặt đất thế nào?","en":"People grow rice on plains. What kind of ground does a rice field need?"}},
            {"vi":"Sai dòng 3, vì cao nguyên thấp hơn đồng bằng","en":"Wrong in row 3, because plateaus are lower than plains","loi":{"vi":"Chữ “cao” trong tên gọi cho con biết điều gì?","en":"What does the word “high” in the table tell you about a place like Da Lat?"}}],
          {"vi":"Đồng bằng và cao nguyên đều ghi đúng. Đồi thường có đỉnh tròn, sườn thoải chứ không phải đỉnh nhọn như nhiều ngọn núi, nên dòng 2 sai.","en":"Plain and plateau are right. Hills have rounded tops and gentle slopes rather than sharp peaks like mountains, so row 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Địa hình","en":"Landform"},{"vi":"Đặc điểm","en":"Feature"}],"hang":[[{"vi":"Đồng bằng","en":"Plain"},{"vi":"Thấp, phẳng","en":"Low, flat"}],[{"vi":"Đồi","en":"Hill"},{"vi":"Đỉnh nhọn","en":"Sharp peak"}],[{"vi":"Cao nguyên","en":"Plateau"},{"vi":"Cao, phẳng","en":"High, flat"}]],"alt":{"vi":"Bảng 3 dòng: Đồng bằng thấp bằng phẳng; Đồi trung bình đỉnh nhọn; Cao nguyên cao khá phẳng.","en":"3-row table: Plain low flat; Hill medium sharp peak; Plateau high fairly flat."}}),
        q("s3-lf-land-tt10", "s3-landforms", 1,
          {"vi":"Một gia đình đang ở đồng bằng. Nếu họ đi xe lên vùng núi cao, đường đi và thời tiết sẽ đổi thế nào?","en":"A family is on a plain. If they drive up into high mountains, how do the road and weather change?"},
          {"vi":"Đường dốc hơn, trời mát hơn","en":"The road is steeper and the air is cooler"},
          [{"vi":"Đường phẳng hơn, trời mát hơn","en":"The road is flatter and the air is cooler","loi":{"vi":"Muốn lên cao thì xe phải leo. Đường ấy phẳng hay dốc?","en":"To go up, the car must climb. Is that road flat or steep?"}},
            {"vi":"Đường dốc hơn, trời nóng hơn","en":"The road is steeper and the air is hotter","loi":{"vi":"Cách này nghĩ lên cao là gần Mặt Trời hơn nên nóng. Mùa hè, người ta lên Sa Pa để làm gì?","en":"This thinks being nearer the Sun makes it hotter. Why do people go to Sa Pa in summer?"}},
            {"vi":"Đường và trời vẫn như ở đồng bằng","en":"The road and air stay the same","loi":{"vi":"Con so tranh vẽ núi với tranh vẽ đồng lúa. Mặt đất khác nhau thế nào?","en":"Compare a picture of mountains with one of rice fields. How is the ground different?"}}],
          {"vi":"Khác với đồng bằng thấp và phẳng, vùng núi cao có sườn dốc nên đường đi quanh co, có nhiều dốc hơn và không khí thường mát hơn.","en":"Unlike low, flat plains, high mountains have steep slopes, making roads steeper and curvier while the air becomes cooler."}),
        q("s3-lf-water-tt9", "s3-landforms", 1,
          {"vi":"Phương lập bảng phân biệt 3 dạng vùng nước trên Trái Đất như hình. Bài làm này đúng hay sai ở đâu?","en":"Phuong made a table distinguishing 3 bodies of water as shown. Is this right, or where does it go wrong?"},
          {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong"},
          [{"vi":"Sai dòng 1, vì nước sông đứng yên","en":"Wrong in row 1, because river water stands still","loi":{"vi":"Con thả một chiếc lá xuống sông. Chiếc lá có nằm yên một chỗ không?","en":"Drop a leaf in a river. Does it stay in one place?"}},
            {"vi":"Sai dòng 2, vì hồ phải nối ra biển","en":"Wrong in row 2, because a lake must join the sea","loi":{"vi":"Con nhớ lại một cái hồ đã thấy: đi một vòng quanh hồ có được không?","en":"Think of a lake you know. Can you walk all the way round it?"}},
            {"vi":"Sai dòng 3, vì nước biển gần bờ là nước ngọt","en":"Wrong in row 3, because sea water near the shore is fresh","loi":{"vi":"Lúc tắm biển ngay sát bờ, nước dính vào môi có vị gì?","en":"When you play at the edge of the sea, what does the water taste like?"}}],
          {"vi":"Cả 3 dòng đều đúng: nước sông chảy thành dòng, hồ có đất bao quanh, nước biển mặn.","en":"All 3 rows are right: river water flows, a lake has land all around it, and sea water is salty."},
          {"loai":"bang","cot":[{"vi":"Vùng nước","en":"Water"},{"vi":"Đặc điểm","en":"Feature"}],"hang":[[{"vi":"Sông","en":"River"},{"vi":"Nước chảy","en":"Water flows"}],[{"vi":"Hồ","en":"Lake"},{"vi":"Đất bao quanh","en":"Land around"}],[{"vi":"Biển","en":"Sea"},{"vi":"Nước mặn","en":"Salty water"}]],"alt":{"vi":"Bảng: Sông – Nước chảy; Hồ – Đất bao quanh; Biển – Nước mặn.","en":"Table: River – Water flows; Lake – Land around; Sea – Salty water."}}),
        q("s3-lf-water-tt10", "s3-landforms", 3,
          {"vi":"Mưa rất to nhiều ngày ở vùng núi đầu nguồn. Dòng sông phía dưới, gần đồng bằng, sẽ đổi thế nào?","en":"Heavy rain falls for days in the mountains where a river starts. How does the river change lower down, near the plain?"},
          {"vi":"Nước dâng cao, chảy xiết và đục hơn","en":"It rises, flows fast and gets muddier"},
          [{"vi":"Nước không đổi, vì mưa ở nơi xa","en":"It does not change, because the rain is far away","loi":{"vi":"Nước mưa trên núi có nằm yên ở đó không? Nó chảy về đâu?","en":"Does rain stay on the mountain? Where does it run?"}},
            {"vi":"Nước cạn bớt, vì mưa đọng lại trên núi","en":"It gets lower, because the rain stays on the mountain","loi":{"vi":"Con đổ nước lên đỉnh một đống cát. Nước đứng yên hay chảy xuống?","en":"Pour water on top of a sand pile. Does it stay or run down?"}},
            {"vi":"Nước dâng cao, chảy chậm và trong hơn","en":"It rises, flows slowly and gets clearer","loi":{"vi":"Nước chảy qua đất đồi núi thì cuốn theo thứ gì?","en":"What does water pick up as it runs over mountain soil?"}}],
          {"vi":"Nước mưa lớn ở vùng núi đầu nguồn đổ dồn xuống sông, làm mực nước phía hạ lưu dâng cao, chảy xiết và cuốn theo nhiều đất cát nên đục hơn.","en":"Heavy rain in upstream mountains pours into the river, making downstream water rise higher, flow faster, and carry mud."})
      ]
    },
    {
      id: "tnxh3-tl-vat-lieu-nhiet", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: vật liệu và nhiệt","en":"Science 3 · Spot the slip, try a change: materials and heat"}, goal: GOAL,
      levels: [
        lv("s3-mt-props", "Tính chất cứng, mềm, trong suốt, nổi chìm của vật liệu", "Hard, soft, clear and floating properties of materials"),
        lv("s3-mt-test", "Dẫn nhiệt và thử nghiệm chọn vật liệu", "Heat conduction and testing materials"),
        lv("s3-mt-apply", "Chọn vật liệu phù hợp làm cốc, cửa sổ, hộp", "Choosing materials for cups, windows and boxes"),
        lv("s3-ht-flow", "Chiều truyền nhiệt từ vật nóng sang vật lạnh và nhiệt kế", "Heat flow from hot to cold and thermometers"),
        lv("s3-ht-safe", "Vật dẫn nhiệt, cách nhiệt và đọc nhiệt kế an toàn", "Conductors, insulators and reading thermometers safely"),
        lv("s3-ht-apply", "Chọn muôi, cách giữ ấm và làm nguội an toàn", "Choosing ladles and cooling or keeping drinks warm")
      ],
      questions: [
        q("s3-mt-props-tt9", "s3-materials", 0,
          {"vi":"Linh lập bảng tính chất của 3 vật liệu quen thuộc như hình. Con đồng ý với nhận xét nào?","en":"Linh made a table of 3 common materials' properties as shown. Which comment do you agree with?"},
          {"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong"},
          [{"vi":"Sai dòng 1, vì thuỷ tinh cứng nên rơi không vỡ","en":"Wrong in row 1, because glass is hard, so it does not break","loi":{"vi":"Cứng chưa chắc đã bền. Chiếc cốc thuỷ tinh rơi xuống sàn gạch thì sao?","en":"Hard does not always mean strong. What happens when a glass falls on tiles?"}},
            {"vi":"Sai dòng 2, vì cao su thấm nước như vải","en":"Wrong in row 2, because rubber soaks up water like cloth","loi":{"vi":"Người ta đi ủng cao su để làm gì?","en":"Why do people wear rubber boots?"}},
            {"vi":"Sai dòng 3, vì vải bông không thấm nước","en":"Wrong in row 3, because cotton does not soak up water","loi":{"vi":"Khăn lau tay thường làm bằng gì? Vì sao nó làm khô được tay?","en":"What are hand towels made of? Why do they dry your hands?"}}],
          {"vi":"Cả 3 dòng đều chính xác: thuỷ tinh không thấm nước, cứng nhưng dễ vỡ; cao su không thấm, đàn hồi; vải bông mềm và thấm nước.","en":"All 3 rows are right: glass is waterproof, hard, and brittle; rubber is waterproof and elastic; cotton is soft and absorbs water."},
          {"loai":"bang","cot":[{"vi":"Vật liệu","en":"Material"},{"vi":"Thấm nước","en":"Soaks water"},{"vi":"Độ cứng","en":"Hardness"}],"hang":[[{"vi":"Thuỷ tinh","en":"Glass"},{"vi":"Không","en":"No"},{"vi":"Dễ vỡ","en":"Brittle"}],[{"vi":"Cao su","en":"Rubber"},{"vi":"Không","en":"No"},{"vi":"Đàn hồi","en":"Elastic"}],[{"vi":"Vải bông","en":"Cotton"},{"vi":"Có","en":"Yes"},{"vi":"Mềm","en":"Soft"}]],"alt":{"vi":"Bảng 3 dòng: Thuỷ tinh không thấm cứng dễ vỡ; Cao su không thấm đàn hồi; Vải bông thấm nước mềm.","en":"3-row table: Glass waterproof hard brittle; Rubber waterproof elastic; Cotton absorbs water soft."}}),
        q("s3-mt-props-tt10", "s3-materials", 2,
          {"vi":"Chiếc áo mưa đang làm bằng nhựa dẻo mỏng. Nếu đổi sang may chiếc áo mưa đó bằng vải bông thấm nước, điều gì sẽ xảy ra khi đi dưới mưa?","en":"A raincoat is made of thin flexible plastic. If it were sewn from absorbent cotton instead, what would happen in the rain?"},
          {"vi":"Nước thấm qua vải, làm ướt áo bên trong","en":"Water soaks through and wets the clothes inside"},
          [{"vi":"Quần áo khô hơn, vì nước trượt khỏi vải","en":"Clothes stay drier, because water slides off cloth","loi":{"vi":"Con đổ nước lên khăn bông: nước trượt đi hay ngấm vào?","en":"Pour water on a cotton towel. Does it slide off or soak in?"}},
            {"vi":"Áo nhẹ hơn, vì vải nhẹ hơn nhựa","en":"The coat is lighter, because cloth is lighter","loi":{"vi":"Đó là lúc áo còn khô. Đi dưới mưa một lúc thì áo vải nặng hay nhẹ?","en":"That is when it is dry. How heavy is a cloth coat after some time in the rain?"}},
            {"vi":"Không đổi gì, vì vải cũng che được mưa","en":"Nothing changes, because cloth blocks rain too","loi":{"vi":"Con nhỏ vài giọt nước lên áo mưa, rồi lên khăn bông. Hai nơi khác nhau thế nào?","en":"Put a few drops on a raincoat, then on a cotton towel. What is different?"}}],
          {"vi":"Nhựa không thấm nước nên che mưa tốt. Nếu đổi sang vải bông thấm nước, nước mưa sẽ ngấm qua áo và làm ướt quần áo bên trong.","en":"Plastic is waterproof and keeps rain out. Switching to absorbent cotton lets rainwater soak through and wet the clothes underneath."}),
        q("s3-mt-test-tt9", "s3-materials", 2,
          {"vi":"Tú muốn thử xem khăn giấy hay vải bông thấm nước nhiều hơn và ghi kế hoạch vào bảng. Con kiểm tra lại, thấy thế nào?","en":"Tu wants to test whether paper towel or cotton absorbs more water and wrote a plan. Check it again. What do you find?"},
          {"vi":"Sai dòng 2, vì miếng vải to gấp đôi khăn giấy","en":"Wrong in row 2, because cotton is twice as big"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Muốn so cho công bằng, hai miếng chỉ được khác nhau ở một điều.","en":"This reads too fast. In a fair test, the two pieces may differ in only one way."}},
            {"vi":"Sai dòng 1, vì không được đổ nước lên khăn giấy","en":"Wrong in row 1, because you cannot pour water on paper towel","loi":{"vi":"Không nhỏ nước thì làm sao biết khăn giấy thấm được bao nhiêu?","en":"Without water, how can we tell how much paper soaks up?"}},
            {"vi":"Sai dòng 2, vì phải đổ cho vải bông 2 thìa nước","en":"Wrong in row 2, because cotton needs 2 spoons of water","loi":{"vi":"Hai mẫu nhận lượng nước khác nhau thì so có công bằng không?","en":"Is it fair if the two samples get different amounts of water?"}}],
          {"vi":"Để phép thử công bằng, hai mẫu phải cùng kích thước và cùng lượng nước. Miếng vải bông ở dòng 2 rộng 20 cm, to gấp đôi khăn giấy 10 cm nên chưa công bằng.","en":"A fair test keeps sample size and water amount equal. In row 2, the 20 cm cotton piece is twice as large as the 10 cm paper towel, making it unfair."},
          {"loai":"bang","cot":[{"vi":"Mẫu thử","en":"Sample"},{"vi":"Cỡ miếng","en":"Size"},{"vi":"Nước đổ","en":"Water"}],"hang":[[{"vi":"Khăn giấy","en":"Paper"},{"vi":"10 cm","en":"10 cm"},{"vi":"1 thìa","en":"1 spoon"}],[{"vi":"Vải bông","en":"Cotton"},{"vi":"20 cm","en":"20 cm"},{"vi":"1 thìa","en":"1 spoon"}]],"alt":{"vi":"Bảng 2 dòng: Khăn giấy cỡ 10 cm đổ 1 thìa nước; Vải bông cỡ 20 cm đổ 1 thìa nước.","en":"2-row table: Paper size 10 cm with 1 spoon water; Cotton size 20 cm with 1 spoon water."}}),
        q("s3-mt-test-tt10", "s3-materials", 0,
          {"vi":"Qua cửa kính trong, con nhìn rõ cái cây ngoài sân. Nếu thay tấm kính bằng tấm gỗ dày, điều gì sẽ đổi?","en":"Through a clear glass window you can see a tree outside. If the glass is replaced by thick wood, what changes?"},
          {"vi":"Không thấy cây, phòng tối hơn","en":"You cannot see the tree and the room is darker"},
          [{"vi":"Không thấy cây, phòng vẫn sáng như cũ","en":"You cannot see the tree but the room is just as bright","loi":{"vi":"Ánh sáng vào phòng qua chỗ nào? Chỗ ấy giờ có gì chắn?","en":"Where does light enter the room? What is in the way now?"}},
            {"vi":"Vẫn thấy cây mờ mờ, phòng tối hơn","en":"You still see the tree dimly and the room is darker","loi":{"vi":"Con giơ quyển vở lên trước mắt. Có thấy mờ mờ thứ ở phía sau không?","en":"Hold a notebook in front of your eyes. Can you see anything behind it?"}},
            {"vi":"Không đổi gì, vì kính và gỗ đều cứng","en":"Nothing changes, because glass and wood are both hard","loi":{"vi":"Ở đây cần xem ánh sáng có đi qua được không, chứ không phải cứng hay mềm.","en":"What matters here is whether light can pass through, not hardness."}}],
          {"vi":"Kính trong suốt cho ánh sáng đi qua nên nhìn xuyên được. Gỗ dày không trong suốt, chắn ánh sáng nên không thấy cây ngoài sân và phòng tối đi.","en":"Clear glass lets light pass through. Thick wood is opaque and blocks light, so you can no longer see the trees and the room becomes darker."}),
        q("s3-mt-apply-tt9", "s3-materials", 3,
          {"vi":"Sơn ghi 3 bước dọn đồ chơi bằng nhựa dính bùn đất như hình. Nhận xét nào đúng?","en":"Son wrote 3 steps to clean muddy plastic toys as shown. Which comment is right?"},
          {"vi":"Sai bước 2, vì nhựa gặp nóng dễ chảy, tay dễ bỏng","en":"Wrong at step 2, because plastic melts in heat and hands can burn"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Ở mỗi bước, con hỏi: nhựa có chịu được không, có an toàn không?","en":"This reads too fast. At each step ask: can plastic take it, and is it safe?"}},
            {"vi":"Sai bước 1, vì nhựa thấm nước nên sẽ hỏng","en":"Wrong at step 1, because plastic soaks up water and spoils","loi":{"vi":"Chai nước làm bằng gì? Nó có bị nước ngấm vào không?","en":"What are water bottles made of? Does the water soak in?"}},
            {"vi":"Sai bước 3, vì phải để ngoài nắng cả ngày mới cất","en":"Wrong at step 3, because toys must sit in the sun all day first","loi":{"vi":"Đồ chơi khô rồi thì có cần để thêm ngoài nắng không? Nắng lâu làm nhựa thế nào?","en":"Once dry, do toys need more sun? What does long sun do to plastic?"}}],
          {"vi":"Nhựa không thấm nước nên rửa được. Nhựa gặp nóng thì mềm và chảy, lại gần bếp còn dễ bỏng, nên bước 2 sai. Lau khô là đủ.","en":"Plastic keeps water out, so washing is fine. Heat softens and melts it, and stoves burn, so step 2 is wrong. Just wipe the toys dry."},
          {"loai":"day","o":[{"vi":"Rửa sạch bùn bằng nước","en":"Wash off the mud"},{"vi":"Hơ sát bếp cho mau khô","en":"Hold near a stove to dry"},{"vi":"Cất gọn vào hộp","en":"Put away in a box"}],"alt":{"vi":"Dãy 3 ô: Rửa sạch bùn bằng nước, Hơ sát bếp cho mau khô, Cất gọn vào hộp.","en":"3-step strip: Wash off the mud, Hold near a stove to dry, Put away in a box."}}),
        q("s3-mt-apply-tt10", "s3-materials", 1,
          {"vi":"Chiếc cốc nhựa rơi xuống sàn gạch mà không vỡ. Nếu đó là chiếc cốc thuỷ tinh mỏng, điều gì dễ xảy ra?","en":"A plastic cup falls on a tiled floor and does not break. If it were a thin glass cup, what is likely?"},
          {"vi":"Cốc vỡ thành mảnh sắc, dễ đứt tay","en":"It breaks into sharp pieces that can cut"},
          [{"vi":"Cốc không vỡ, vì thuỷ tinh cứng hơn nhựa","en":"It does not break, because glass is harder than plastic","loi":{"vi":"Viên phấn cũng cứng. Phấn rơi xuống sàn thì sao?","en":"Chalk is hard too. What happens when it falls on the floor?"}},
            {"vi":"Cốc chỉ móp một chỗ nhỏ","en":"It only gets a small dent","loi":{"vi":"Vật mềm dẻo mới bị móp. Thuỷ tinh có bẻ cong được không?","en":"Only bendy things get dents. Can you bend glass?"}},
            {"vi":"Không đổi gì, vì rơi từ cùng một chỗ","en":"Nothing changes, because it falls from the same place","loi":{"vi":"Chỗ rơi giống nhau, nhưng vật liệu đã khác. Hai vật liệu này khác nhau ở điểm nào?","en":"The fall is the same, but the material is not. How do the two materials differ?"}}],
          {"vi":"Thuỷ tinh cứng nhưng giòn, dễ vỡ khi va đập mạnh vào sàn gạch, tạo ra mảnh sắc gây đứt tay. Vì vậy nên chọn cốc nhựa an toàn cho em nhỏ.","en":"Glass is hard yet brittle, so dropping it on tile can shatter it into sharp shards. That is why plastic cups are safer for toddlers."}),
        q("s3-ht-flow-tt9", "s3-heat", 1,
          {"vi":"Dũng ghi 3 ý khi đặt cốc nước ấm trên bàn mát: 1) Nước ấm hơn không khí; 2) Nhiệt truyền từ không khí mát sang nước ấm; 3) Nước nguội dần. Bài làm này đúng hay sai ở đâu?","en":"Dung wrote 3 notes on a warm cup on a cool table: 1) The cup is warmer than air; 2) Heat flows from cool air to the warm cup; 3) The water cools down. Is this right, or where does it go wrong?"},
          {"vi":"Sai ý 2, vì nhiệt truyền từ nước ấm sang không khí mát","en":"Wrong at point 2, because heat moves from the warm water to the cool air"},
          [{"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Cách này đọc lướt. Nếu nhiệt đi vào cốc thì nước phải nóng lên hay nguội đi?","en":"This reads too fast. If heat went into the cup, would the water warm up or cool down?"}},
            {"vi":"Sai ý 1, vì cốc để trên bàn mát thì mát ngay","en":"Wrong at point 1, because a cup on a cool table is cool at once","loi":{"vi":"Con vừa rót nước ấm ra cốc rồi sờ vào. Con thấy ấm hay mát?","en":"Pour warm water into a cup and touch it. Is it warm or cool?"}},
            {"vi":"Sai ý 3, vì nước ấm để lâu vẫn ấm như cũ","en":"Wrong at point 3, because warm water stays just as warm","loi":{"vi":"Con để quên một cốc nước ấm, nửa giờ sau uống lại. Nước thế nào?","en":"You forget a cup of warm water for half an hour. How is it when you drink it?"}}],
          {"vi":"Nhiệt luôn truyền từ vật nóng hơn sang vật lạnh hơn. Vì vậy nhiệt truyền từ cốc nước ấm ra không khí mát xung quanh, khiến nước nguội dần; ý 2 sai.","en":"Heat always moves from warmer objects to cooler ones. So heat flows from the warm cup into the cool air, cooling the water; point 2 is wrong."}),
        q("s3-ht-flow-tt10", "s3-heat", 3,
          {"vi":"Hai nhiệt kế đo nước ở cốc A và cốc B. Nếu đổ thêm một ít nước đá lạnh vào cốc A, số chỉ của cốc A đổi thế nào?","en":"Two thermometers show the water in cup A and cup B. If a little ice-cold water is poured into cup A, how does its reading change?"},
          {"vi":"Xuống thấp hơn 40 °C","en":"It drops below 40 °C"},
          [{"vi":"Lên cao hơn 40 °C","en":"It rises above 40 °C","loi":{"vi":"Có thêm nước, nhưng là nước lạnh. Nước ấm sẽ truyền nhiệt đi đâu?","en":"There is more water, but it is cold. Where will the warm water’s heat go?"}},
            {"vi":"Vẫn là 40 °C","en":"It stays at 40 °C","loi":{"vi":"Con pha nước tắm: thêm nước lạnh thì chậu nước thế nào?","en":"Think of mixing bath water. What happens when you add cold?"}},
            {"vi":"Xuống ngay 0 °C","en":"It drops straight to 0 °C","loi":{"vi":"Chỉ thêm một ít nước lạnh thôi. Cả cốc có thành nước đá được không?","en":"Only a little cold water is added. Could the whole cup turn icy?"}}],
          {"vi":"Nước ở Cốc A đang 40 °C. Khi pha thêm nước đá lạnh, nhiệt truyền từ nước ấm sang nước lạnh nên nhiệt độ Cốc A hạ xuống dưới 40 °C.","en":"Cup A starts at 40 °C. Adding cold ice water lets heat flow from the warm water to the cold water, lowering the reading below 40 °C."},
          {"loai":"nhiet-ke","cot":[{"do":40,"nhan":{"vi":"Cốc A","en":"Cup A"}},{"do":24,"nhan":{"vi":"Cốc B","en":"Cup B"}}],"alt":{"vi":"Hai nhiệt kế: Cốc A 40 độ C, Cốc B 24 độ C.","en":"Two thermometers: Cup A 40 degrees C, Cup B 24 degrees C."}}),
        q("s3-ht-safe-tt9", "s3-heat", 0,
          {"vi":"Hải ghi 3 bước bưng bát canh nóng đặt lên mâm như hình. Con đồng ý với nhận xét nào?","en":"Hai wrote 3 steps for moving a bowl of hot soup onto a tray, as shown. Which comment do you agree with?"},
          {"vi":"Sai bước 2, vì bát nóng dễ làm bỏng tay trần","en":"Wrong at step 2, because a hot bowl can burn bare hands"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Ở mỗi bước, tay của Hải chạm vào cái gì?","en":"This reads too fast. At each step, what are Hai’s hands touching?"}},
            {"vi":"Sai bước 1, vì có hơi bốc lên là canh đã nguội","en":"Wrong at step 1, because steam means the soup has cooled","loi":{"vi":"Lúc canh vừa múc ra hay lúc đã nguội thì hơi bốc lên nhiều hơn?","en":"Is there more steam when soup is just served or when it is cold?"}},
            {"vi":"Sai bước 3, vì bát canh nóng thì đặt đâu cũng được","en":"Wrong at step 3, because a hot bowl can go anywhere","loi":{"vi":"Đặt bát ở mép bàn thì điều gì dễ xảy ra?","en":"What could happen if the bowl is on the edge of the table?"}}],
          {"vi":"Bát canh đang bốc hơi rất nóng. Cầm tay trần ở bước 2 dễ bị bỏng và làm rơi vỡ bát canh; học sinh lớp 3 cần nhờ người lớn hoặc dùng đồ lót cách nhiệt.","en":"Steaming soup is very hot. Grabbing it bare-handed in step 2 risks burns and spills; ask an adult or use heat-insulating pads."},
          {"loai":"day","o":[{"vi":"Thấy bát canh bốc hơi nóng","en":"See steam on hot soup"},{"vi":"Cầm tay trần nhấc bát lên","en":"Grab hot bowl bare-handed"},{"vi":"Đặt bát ngay ngắn trên mâm","en":"Set bowl neatly on tray"}],"alt":{"vi":"Dãy 3 ô: Thấy bát canh bốc hơi nóng, Cầm tay trần nhấc bát lên, Đặt bát ngay ngắn trên mâm.","en":"3-step strip: See steam on hot soup, Grab hot bowl bare-handed, Set bowl neatly on tray."}}),
        q("s3-ht-safe-tt10", "s3-heat", 2,
          {"vi":"Yên xe đạp để ngoài nắng trưa rất nóng. Nếu con dắt xe vào bóng cây chờ 15 phút, yên xe sẽ thế nào?","en":"A bike seat left in the midday sun is very hot. If you move the bike into the shade and wait 15 minutes, what happens to the seat?"},
          {"vi":"Nguội dần, ngồi đỡ bỏng hơn","en":"It slowly cools and is safer to sit on"},
          [{"vi":"Nóng thêm, vì bóng cây giữ hơi nóng","en":"It gets hotter, because shade traps heat","loi":{"vi":"Dưới bóng cây con thấy mát hơn hay nóng hơn ngoài nắng?","en":"Do you feel cooler or hotter under a tree?"}},
            {"vi":"Vẫn nóng như cũ tới tối","en":"It stays just as hot until evening","loi":{"vi":"Không còn nắng chiếu nữa, nhiệt của yên xe truyền đi đâu?","en":"With no sun on it, where does the seat’s heat go?"}},
            {"vi":"Nguội ngay khi vừa vào bóng cây","en":"It is cool the moment it is in the shade","loi":{"vi":"Cốc nước nóng để ra bàn có nguội ngay lập tức không?","en":"Does a hot drink cool the moment you put it on the table?"}}],
          {"vi":"Đưa xe vào bóng râm giúp yên xe tránh nắng trực tiếp và truyền bớt nhiệt ra không khí mát xung quanh, nên yên nguội dần và an toàn khi ngồi.","en":"Moving the bike into shade blocks direct sunlight and lets the hot seat lose heat to cooler air, making it safer to sit on."}),
        q("s3-ht-apply-tt9", "s3-heat", 2,
          {"vi":"Kiên ghi 3 ý về áo khoác bông mùa đông: 1) Người ấm hơn trời lạnh; 2) Bông giữ nhiệt của cơ thể; 3) Áo tự toả nhiệt như lò sưởi. Con kiểm tra lại, thấy thế nào?","en":"Kien wrote 3 points about a padded winter coat: 1) The body is warmer than the cold air; 2) Padding keeps body heat in; 3) The coat gives off heat like a heater. Check it again. What do you find?"},
          {"vi":"Sai ý 3, vì áo chỉ giữ nhiệt, không tự toả nhiệt","en":"Wrong at point 3, because a coat keeps heat in but does not make it"},
          [{"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Cách này đọc lướt. Áo khoác treo trong tủ, chưa ai mặc, sờ vào có ấm không?","en":"This reads too fast. Does a coat hanging in the cupboard feel warm?"}},
            {"vi":"Sai ý 1, vì trời lạnh thì người cũng lạnh như trời","en":"Wrong at point 1, because in the cold, the body is as cold as the air","loi":{"vi":"Trời rét, con áp tay vào bụng. Bụng ấm hay lạnh như không khí?","en":"On a cold day, put a hand on your tummy. Is it as cold as the air?"}},
            {"vi":"Sai ý 2, vì bông để nhiệt thoát ra nhanh","en":"Wrong at point 2, because padding lets heat out quickly","loi":{"vi":"Nếu nhiệt thoát nhanh qua bông thì mặc áo bông có thấy ấm không?","en":"If heat escaped quickly through padding, would the coat feel warm?"}}],
          {"vi":"Áo khoác bông không tự sinh nhiệt như lò sưởi; nó chỉ cách nhiệt tốt, làm chậm quá trình nhiệt từ cơ thể ấm thoát ra ngoài trời lạnh. Vì vậy ý 3 sai.","en":"A winter coat does not generate heat like a heater; it insulates well, slowing heat loss from the warm body to cold air. So point 3 is wrong."}),
        q("s3-ht-apply-tt10", "s3-heat", 0,
          {"vi":"Hai cốc nước ấm giống nhau. Sau 10 phút, cốc 1 để trần, cốc 2 đậy nắp có nhiệt độ như hình. Nếu cốc 2 không đậy nắp từ đầu thì sao?","en":"Two cups of warm water are the same. After 10 minutes, open cup 1 and lidded cup 2 read as shown. What if cup 2 had no lid from the start?"},
          {"vi":"Cốc 2 còn khoảng 32 °C","en":"Cup 2 would be about 32 °C"},
          [{"vi":"Cốc 2 vẫn là 42 °C","en":"Cup 2 would still be 42 °C","loi":{"vi":"Hai cốc chỉ khác nhau ở cái nắp mà chênh tới 10 °C. Nắp đã làm việc gì?","en":"The cups differ only by the lid, yet by 10 °C. What did the lid do?"}},
            {"vi":"Cốc 2 còn khoảng 52 °C","en":"Cup 2 would be about 52 °C","loi":{"vi":"Bỏ nắp ra thì nhiệt thoát nhanh hơn hay chậm hơn?","en":"Without a lid, does heat escape faster or slower?"}},
            {"vi":"Cốc 2 còn khoảng 22 °C","en":"Cup 2 would be about 22 °C","loi":{"vi":"Số này thấp hơn cả cốc 1. Khi cùng để trần, hai cốc khác nhau ở điều gì?","en":"This is lower than cup 1. If both are open, how do the cups differ?"}}],
          {"vi":"Nắp giữ bớt nhiệt nên cốc 2 ấm hơn. Không đậy nắp thì cốc 2 giống hệt cốc 1, sau 10 phút cũng còn khoảng 32 °C.","en":"The lid holds heat in, so cup 2 is warmer. With no lid, cup 2 is just like cup 1 and would also be about 32 °C after 10 minutes."},
          {"loai":"nhiet-ke","cot":[{"do":32,"nhan":{"vi":"Cốc 1 trần","en":"Cup 1 open"}},{"do":42,"nhan":{"vi":"Cốc 2 nắp","en":"Cup 2 lidded"}}],"alt":{"vi":"Hai nhiệt kế: Cốc 1 để trần 32 độ C, Cốc 2 đậy nắp 42 độ C.","en":"Two thermometers: Cup 1 open 32 degrees C, Cup 2 lidded 42 degrees C."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh3: KL.tnxh3TimLoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);

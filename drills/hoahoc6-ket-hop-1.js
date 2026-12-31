/* Bộ luyện Hoá học 6 ghép hai bài, phần 1: 16 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài c6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop6-ket-hop.test.js.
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

  KL.hoahoc6KetHop1Drills = [
    {
      id: "hoahoc6-kh-chat-va-the", title: {"vi":"Hoá học 6 · Ghép hai bài: chất và sự chuyển thể","en":"Chemistry 6 · Two lessons in one: substances and changes of state"}, goal: GOAL,
      levels: [
        lv("c6-sb-objects", "Vật thể tự nhiên, nhân tạo, vật sống, vật không sống và chất", "Natural and man-made objects, living things and substances"),
        lv("c6-sb-props", "Phân biệt tính chất vật lí và tính chất hoá học", "Telling physical from chemical properties"),
        lv("c6-st-props", "Đặc điểm ba thể rắn, lỏng, khí và tính nén được", "Properties of solids, liquids and gases"),
        lv("c6-st-change", "Nóng chảy, đông đặc, bay hơi, sôi và ngưng tụ", "Melting, freezing, evaporation, boiling and condensation"),
        lv("c6-st-apply", "Giải thích hiện tượng chuyển thể trong đời sống và tạo mây", "Explaining state changes in daily life and cloud formation")
      ],
      questions: [
        q("c6-sb-objects-tt5", "c6-substances", 1,
          {"vi":"Buổi tối, trong bình kín có một cây đậu non, một con ốc sên và một chiếc cốc sứ. Lượng khí oxygen trong bình giảm dần. Những thứ nào đã dùng oxygen?","en":"At night, a sealed jar holds a young bean plant, a snail and a china cup. The oxygen in the jar slowly drops. Which of them have been using oxygen?"},
          {"vi":"Cây đậu và ốc sên","en":"The bean plant and the snail"},
          [{"vi":"Chỉ con ốc sên","en":"Only the snail","loi":{"vi":"Cây không chạy nhảy như con vật. Nhưng cây có lớn lên và có hô hấp không?","en":"A plant does not move about like an animal. But does it grow and respire?"}},
            {"vi":"Chỉ cây đậu","en":"Only the bean plant","loi":{"vi":"Hãy nghĩ xem vật sống nào cũng cần khí gì để hô hấp.","en":"Which gas does every one of these living things need for respiration?"}},
            {"vi":"Cả ba thứ trong bình","en":"All three things in the jar","loi":{"vi":"Hãy xét từng thứ: nó có lớn lên, có sinh sản được không?","en":"Check each one: can it grow and reproduce?"}}],
          {"vi":"Cây đậu và ốc sên là vật sống nên đều hô hấp, dùng oxygen cả ban đêm. Cốc sứ là vật không sống nên không hô hấp.","en":"The bean plant and the snail are living things, so both respire and use oxygen, even at night. The china cup is not living, so it does not."}),
        q("c6-sb-objects-tt6", "c6-substances", 3,
          {"vi":"Bảng ghi nguồn gốc và khả năng dẫn nhiệt của bốn mẫu vật. Mẫu nào vừa là vật thể nhân tạo, vừa hợp làm phần tay cầm nồi cách nhiệt?","en":"The table shows the origin and heat flow of four samples. Which sample is both human-made and suitable for an insulated pot handle?"},
          {"vi":"Mẫu C","en":"Sample C"},
          [{"vi":"Mẫu A","en":"Sample A","loi":{"vi":"Cách này mới xét nguồn gốc nhân tạo; hãy kiểm tra thêm khả năng dẫn nhiệt cho tay cầm nồi.","en":"This only checks the human-made origin; also check heat flow for a pot handle."}},
            {"vi":"Mẫu B","en":"Sample B","loi":{"vi":"Cách này mới xét khả năng cách nhiệt; hãy xem mẫu đó có phải vật thể nhân tạo hay không.","en":"This only checks heat insulation; check whether the sample is human-made or natural."}},
            {"vi":"Mẫu D","en":"Sample D","loi":{"vi":"Cách này chỉ chú ý cột dẫn nhiệt; hãy đối chiếu lại nguồn gốc ở cột giữa của bảng.","en":"This only looks at heat flow; check the origin column in the middle of the table."}}],
          {"vi":"Mẫu C do nhà máy tạo ra nên là vật thể nhân tạo và dẫn nhiệt kém, hợp làm tay cầm nồi cách nhiệt.","en":"Sample C is made in a factory (human-made) and conducts heat slowly, making it suitable for an insulated pot handle."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Nguồn","en":"Origin"},{"vi":"Dẫn nhiệt","en":"Heat flow"}],"hang":[[{"vi":"Mẫu A","en":"Sample A"},{"vi":"Nhà máy","en":"Factory"},{"vi":"Tốt","en":"Fast"}],[{"vi":"Mẫu B","en":"Sample B"},{"vi":"Rừng cây","en":"Forest"},{"vi":"Kém","en":"Slow"}],[{"vi":"Mẫu C","en":"Sample C"},{"vi":"Nhà máy","en":"Factory"},{"vi":"Kém","en":"Slow"}],[{"vi":"Mẫu D","en":"Sample D"},{"vi":"Bờ suối","en":"Stream"},{"vi":"Kém","en":"Slow"}]],"alt":{"vi":"Bảng 3 cột Mẫu, Nguồn, Dẫn nhiệt: Mẫu A Nhà máy Tốt; Mẫu B Rừng cây Kém; Mẫu C Nhà máy Kém; Mẫu D Bờ suối Kém.","en":"3-column table Sample, Origin, Heat flow: Sample A Factory Fast; Sample B Forest Slow; Sample C Factory Slow; Sample D Stream Slow."}}),
        q("c6-sb-props-tt5", "c6-substances", 0,
          {"vi":"Để lấy lại muối ăn tan trong nước, cô giáo đun nước muối cho nước bay hơi hết rồi thu lại hạt muối trắng ở đáy bát. Cách cô cạn này dựa trên loại tính chất nào?","en":"To recover dissolved salt from salt water, the teacher heats it until all water evaporates and white salt stays at the bottom. Which property type does this use?"},
          {"vi":"Tính chất vật lí vì chỉ đổi thể, không tạo chất mới","en":"Physical property because only state changes with no new substance"},
          [{"vi":"Tính chất hoá học vì hạt muối trắng mới hiện ra ở đáy","en":"Chemical property because white salt appears at the bottom","loi":{"vi":"Cách này tưởng muối mới được sinh ra; hãy nhớ trước khi đun muối đã có sẵn trong nước.","en":"This assumes salt was newly created; remember the salt was already dissolved in the water."}},
            {"vi":"Tính chất hoá học vì phải dùng ngọn lửa để đun nóng bát","en":"Chemical property because a flame is used to heat the dish","loi":{"vi":"Cách này dựa vào việc có đun nóng; hãy tự hỏi sau khi đun có chất mới nào sinh ra không.","en":"This focuses on heating; ask whether any brand-new substance is formed during the process."}},
            {"vi":"Tính chất vật lí vì cả nước và muối cùng biến thành khí","en":"Physical property because both water and salt turn into gas","loi":{"vi":"Cách này nhầm muối cũng bay hơi như nước; hãy nhớ muối rất khó bay hơi nên ở lại đáy bát.","en":"This assumes salt evaporates like water; remember salt barely evaporates and stays behind."}}],
          {"vi":"Cô cạn chỉ làm nước chuyển từ thể lỏng sang thể hơi, còn muối vẫn là muối, không tạo chất mới nên dựa vào tính chất vật lí.","en":"Evaporation only changes water from liquid to gas while salt stays salt; no new substance forms, so it uses physical properties."}),
        q("c6-sb-props-tt6", "c6-substances", 2,
          {"vi":"Quan sát người lớn đốt củi khô ngoài bếp sân tạo thành than đen, tro trắng và khói, Hùng nói: “Củi cháy là tính chất hoá học vì đã tạo chất mới.” Nhận xét nào đúng?","en":"Watching an adult burn dry firewood outdoors into black charcoal, white ash, and smoke, Hung says: 'Burning wood is a chemical property because new substances form.' Which statement is right?"},
          {"vi":"Đúng, vì củi cháy biến đổi thành tro và khí mới","en":"Right, because burning wood forms ash and new gases"},
          [{"vi":"Sai, vì củi chỉ chuyển từ thể rắn sang thể khí","en":"Wrong, because wood only changes from solid to gas","loi":{"vi":"Cách này coi đốt củi giống như bay hơi; hãy xem tro trắng có còn là chất gỗ ban đầu không.","en":"This treats burning like evaporation; check whether white ash is still the original wood."}},
            {"vi":"Sai, vì củi cháy toả nhiệt nên là tính chất vật lí","en":"Wrong, because releasing heat makes it a physical property","loi":{"vi":"Cách này chưa xét dấu hiệu tạo chất mới; hãy nhớ sự khác nhau giữa tính chất vật lí và hoá học.","en":"This overlooks whether new substances form; recall the difference between physical and chemical properties."}},
            {"vi":"Đúng, vì mọi việc đun nóng đều là tính chất hoá học","en":"Right, because any heating is always a chemical property","loi":{"vi":"Cách này gộp cả việc đun nước sôi; hãy nhớ đun nóng có thể chỉ làm đổi thể chứ không tạo chất mới.","en":"This includes boiling water too; remember heating can change state without forming a new substance."}}],
          {"vi":"Khi nhiên liệu củi cháy, gỗ không còn như cũ mà biến đổi thành tro và các khí mới, nên đây là tính chất hoá học.","en":"When firewood burns, it turns into ash and new gases instead of staying wood, so burning is a chemical property."}),
        q("c6-st-props-tt5", "c6-states", 2,
          {"vi":"Săm xe đạp bằng cao su thường được bơm đầy không khí. Nếu bơm đầy nước thay cho không khí thì khi đi qua chỗ xóc, xe sẽ thế nào?","en":"A bicycle inner tube is made of rubber and filled with air. If it were filled with water instead of air, how would the bike feel over bumps?"},
          {"vi":"Xóc hơn, vì nước khó nén","en":"Bumpier, because water is hard to compress"},
          [{"vi":"Êm hơn, vì nước mềm và chảy được","en":"Smoother, because water is soft and flows","loi":{"vi":"Nước chảy được, nhưng trong săm kín thì nước chạy đi đâu? Hãy nhớ lại ống tiêm chứa đầy nước bị bịt đầu.","en":"Water flows, but where can it go in a sealed tube? Think of a sealed syringe full of water."}},
            {"vi":"Êm như cũ, vì vỏ vẫn là cao su","en":"The same, because the tube is still rubber","loi":{"vi":"Cao su chỉ là một phần. Hãy nghĩ xem lớp bên trong có lún xuống được như không khí không.","en":"Rubber is only part of it. Can what is inside squash down the way air does?"}},
            {"vi":"Xóc hơn, vì nước làm cao su cứng lại","en":"Bumpier, because water makes rubber hard","loi":{"vi":"Hãy nghĩ tới đôi ủng cao su: khi ướt nó có cứng lại không?","en":"Think of rubber boots. Do they turn hard when they get wet?"}}],
          {"vi":"Hạt của chất khí ở xa nhau nên không khí dễ nén, cùng vỏ cao su đàn hồi làm xe êm. Hạt của chất lỏng ở gần nhau nên nước rất khó nén, xe sẽ xóc hơn.","en":"Gas particles are far apart, so air squashes easily and, with the elastic rubber, gives a smooth ride. Liquid particles are close together, so water is very hard to compress and the ride is bumpier."}),
        q("c6-st-props-tt6", "c6-states", 0,
          {"vi":"Minh kéo đầy không khí vào ống tiêm, bịt kín đầu rồi ấn pít-tông xuống được một đoạn. Minh nói: “Các hạt khí oxygen và nitrogen đã bị ép nhỏ lại.” Minh đúng hay sai?","en":"Minh draws air into a syringe, seals the tip and pushes the plunger in part of the way. He says, \"The oxygen and nitrogen particles were squashed smaller.\" Is Minh right or wrong?"},
          {"vi":"Sai, vì các hạt chỉ lại gần nhau hơn","en":"Wrong, because the particles only moved closer"},
          [{"vi":"Đúng, vì thể tích khí giảm thì hạt cũng nhỏ đi","en":"Right, because less volume means smaller particles","loi":{"vi":"Hãy nghĩ tới một lớp học dồn vào góc phòng: chỗ đứng hẹp lại, còn từng bạn có nhỏ đi không?","en":"Think of a class crowding into one corner. The space shrinks, but does each child get smaller?"}},
            {"vi":"Sai, vì một phần khí đã thoát ra ngoài","en":"Wrong, because some of the gas escaped","loi":{"vi":"Hãy đọc lại đề xem đầu ống tiêm đang mở hay đã bịt.","en":"Read again: is the tip of the syringe open or sealed?"}},
            {"vi":"Đúng, vì oxygen nhẹ nên dễ bị ép nhỏ","en":"Right, because oxygen is light and easy to squash","loi":{"vi":"Hãy nghĩ xem giữa các hạt của chất khí có gì.","en":"What is there between the particles of a gas?"}}],
          {"vi":"Ở thể khí, các hạt cách xa nhau. Khi ấn pít-tông, khoảng cách giữa các hạt giảm nên khí chiếm ít chỗ hơn. Từng hạt oxygen, nitrogen không đổi.","en":"In a gas the particles are far apart. Pushing the plunger makes the gaps smaller, so the gas takes up less room. Each oxygen or nitrogen particle stays the same."}),
        q("c6-st-change-tt5", "c6-states", 3,
          {"vi":"Cô giáo đun một chất lỏng trong suốt ở áp suất thường. Biểu đồ ghi nhiệt độ theo thời gian; từ phút 8 chất lỏng sôi đều. Đó có thể là chất lỏng nào?","en":"The teacher heats a clear liquid at normal pressure. The graph shows its temperature over time; it boils steadily from minute 8. Which liquid could it be?"},
          {"vi":"Nước cất","en":"Distilled water"},
          [{"vi":"Nước muối đặc","en":"Strong salt water","loi":{"vi":"Nước muối cũng trong suốt. Hãy nhớ lại: hỗn hợp có sôi ở đúng mốc của nước tinh khiết không?","en":"Salt water is clear too. Does a mixture boil at exactly the same point as pure water?"}},
            {"vi":"Nước phù sa","en":"Muddy river water","loi":{"vi":"Hãy đọc lại đề xem chất lỏng này nhìn như thế nào.","en":"Read again: what does this liquid look like?"}},
            {"vi":"Nước đường đặc","en":"Strong sugar water","loi":{"vi":"Nước đường là chất tinh khiết hay hỗn hợp? Hãy nhớ lại điều gì làm đổi nhiệt độ sôi của nước.","en":"Is sugar water a pure substance or a mixture? What changes the boiling point of water?"}}],
          {"vi":"Biểu đồ cho thấy nhiệt độ sôi đứng yên ở 100 °C. Ở áp suất thường, nước tinh khiết luôn sôi ở đúng 100 °C.","en":"The graph levels off at 100 °C during boiling. At normal pressure, pure water always boils at exactly 100 °C."},
          {"loai":"gap","donVi":{"vi":"°C","en":"°C"},"vach":20,"diem":[{"so":20,"nhan":{"vi":"0p","en":"0m"}},{"so":40,"nhan":{"vi":"2p","en":"2m"}},{"so":60,"nhan":{"vi":"4p","en":"4m"}},{"so":80,"nhan":{"vi":"6p","en":"6m"}},{"so":100,"nhan":{"vi":"8p","en":"8m"}},{"so":100,"nhan":{"vi":"10p","en":"10m"}}],"alt":{"vi":"Biểu đồ đoạn thẳng nhiệt độ (°C) theo thời gian: 0p là 20, 2p là 40, 4p là 60, 6p là 80, 8p là 100, 10p là 100.","en":"Line graph of temperature (°C) over time: 0m is 20, 2m is 40, 4m is 60, 6m is 80, 8m is 100, 10m is 100."}}),
        q("c6-st-change-tt6", "c6-states", 1,
          {"vi":"Thầy giáo muốn lấy lại cả nước và muối từ một bình nước muối. Nam ghi cách làm theo ba bước. Nam sai ở bước nào?","en":"The teacher wants to get back both the water and the salt from a flask of salt water. Nam writes three steps. Which step is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy nghĩ xem đun nóng thì nước trong bình chuyển sang thể nào.","en":"What state does the water in the flask change into when heated?"}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy nhớ lại vung nồi canh: hơi nước gặp vật lạnh thì thành gì?","en":"Think of the lid on a soup pan. What does vapour become when it meets something cool?"}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Với từng ô, hãy hỏi: lúc này nước đang ở đâu, muối đang ở đâu?","en":"For each box, ask: where is the water now, and where is the salt?"}}],
          {"vi":"Muối rất khó bay hơi nên ở lại trong bình đun. Chỉ có nước bay hơi rồi ngưng tụ vào cốc hứng, nên trong cốc là nước, không có muối.","en":"Salt hardly evaporates, so it stays in the heated flask. Only water evaporates and condenses into the cup, so the cup holds water and no salt."},
          {"loai":"day","o":[{"vi":"1. Đun nước muối trong bình","en":"1. Heat the salt water"},{"vi":"2. Dẫn hơi qua ống lạnh, hứng nước","en":"2. Cool the vapour, collect water"},{"vi":"3. Lấy muối trong cốc hứng","en":"3. Take salt from the collecting cup"}],"alt":{"vi":"Sơ đồ ba bước nối bằng mũi tên: Bước 1 đun nước muối trong bình. Bước 2 dẫn hơi qua ống lạnh, hứng nước. Bước 3 lấy muối trong cốc hứng.","en":"Three-step arrow diagram: Step 1 heat the salt water in the flask. Step 2 cool the vapour and collect the water. Step 3 take the salt from the collecting cup."}}),
        q("c6-st-apply-tt5", "c6-states", 1,
          {"vi":"Trên ruộng muối, nước biển được dẫn thành một lớp mỏng trải rộng dưới nắng và gió. Nếu chứa cùng lượng nước đó trong một ao sâu và hẹp thì sao?","en":"On a salt field, sea water is spread in a thin, wide layer in the sun and wind. What if the same amount of water were kept in a deep, narrow pond?"},
          {"vi":"Nước cạn chậm hơn nên lâu có muối","en":"Water dries more slowly, so salt takes longer"},
          [{"vi":"Nước cạn nhanh hơn vì dồn lại một chỗ","en":"Water dries faster because it is in one place","loi":{"vi":"Hãy so một bát nước với cùng lượng nước đổ loang trên sân: chỗ nào khô trước?","en":"Compare a bowl of water with the same water spilled on the ground. Which dries first?"}},
            {"vi":"Nước cạn nhanh như nhau vì cùng lượng nước","en":"Both dry equally fast, as the amount is the same","loi":{"vi":"Lượng nước giống nhau. Nhưng phần nước tiếp xúc với nắng và gió có giống nhau không?","en":"The amount is the same. Is the surface touching the sun and wind the same?"}},
            {"vi":"Lượng muối thu được ít hơn vì muối tan mất","en":"There is less salt because it dissolves away","loi":{"vi":"Hãy nghĩ xem khi tan trong nước, muối có mất đi không.","en":"Does salt disappear when it dissolves in water?"}}],
          {"vi":"Nước bay hơi từ mặt thoáng. Ao sâu và hẹp có mặt thoáng nhỏ nên nước bay hơi chậm hơn. Lượng muối không đổi, chỉ thu được muộn hơn.","en":"Water evaporates from its surface. A deep, narrow pond has a small surface, so evaporation is slower. The amount of salt is the same; it just comes later."}),
        q("c6-st-apply-tt6", "c6-states", 3,
          {"vi":"Để phơi thóc mới gặt nhanh khô nhằm tránh nấm mốc khi cất giữ, bác nông dân xem bảng dự báo thời tiết bốn ngày. Ngày nào thuận lợi nhất?","en":"To dry freshly harvested rice quickly so mould does not grow in storage, a farmer checks a four-day forecast. Which day is best?"},
          {"vi":"Thứ Ba","en":"Tuesday"},
          [{"vi":"Thứ Hai","en":"Monday","loi":{"vi":"Cách này chọn ngày mát và gió nhẹ; hãy nhớ hai yếu tố thời tiết nào giúp nước bay hơi nhanh hơn.","en":"This picks a cool, light-wind day; recall which two weather factors speed up evaporation."}},
            {"vi":"Thứ Tư","en":"Wednesday","loi":{"vi":"Cách này chỉ xem nhiệt độ cao mà bỏ qua cột gió; hãy so sánh hai ngày cùng nóng 35 °C.","en":"This only checks high temperature and ignores wind; compare the two days that are both 35 °C."}},
            {"vi":"Thứ Năm","en":"Thursday","loi":{"vi":"Cách này chỉ xem gió mạnh mà bỏ qua cột nhiệt độ; hãy tìm ngày vừa nóng vừa có gió mạnh.","en":"This only checks strong wind and ignores temperature; find the day with both heat and strong wind."}}],
          {"vi":"Thứ Ba vừa nóng 35 °C vừa có gió mạnh nên nước trong thóc bay hơi nhanh nhất, giúp thóc khô ráo để nấm mốc khó phát triển.","en":"Tuesday is both hot (35 °C) and windy, so water evaporates fastest, drying the rice to prevent mould."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Nhiệt độ","en":"Temp"},{"vi":"Gió","en":"Wind"}],"hang":[[{"vi":"Thứ Hai","en":"Monday"},"24 °C",{"vi":"Nhẹ","en":"Light"}],[{"vi":"Thứ Ba","en":"Tuesday"},"35 °C",{"vi":"Mạnh","en":"Strong"}],[{"vi":"Thứ Tư","en":"Wednesday"},"35 °C",{"vi":"Lặng","en":"Calm"}],[{"vi":"Thứ Năm","en":"Thursday"},"22 °C",{"vi":"Mạnh","en":"Strong"}]],"alt":{"vi":"Bảng 3 cột Ngày, Nhiệt độ, Gió: Thứ Hai 24 °C Nhẹ; Thứ Ba 35 °C Mạnh; Thứ Tư 35 °C Lặng; Thứ Năm 22 °C Mạnh.","en":"3-column table Day, Temp, Wind: Monday 24 °C Light; Tuesday 35 °C Strong; Wednesday 35 °C Calm; Thursday 22 °C Strong."}})
      ]
    },
    {
      id: "hoahoc6-kh-khong-khi-vat-lieu", title: {"vi":"Hoá học 6 · Ghép hai bài: không khí, vật liệu, nhiên liệu và thực phẩm","en":"Chemistry 6 · Two lessons in one: air, materials, fuels and food"}, goal: GOAL,
      levels: [
        lv("c6-ox-comp", "Thành phần phần trăm các khí trong không khí", "Composition of air by volume"),
        lv("c6-ox-role", "Vai trò của oxygen đối với sự sống và sự cháy", "Role of oxygen in breathing and burning"),
        lv("c6-ox-apply", "Vận dụng kiến thức không khí và bảo vệ bầu không khí sạch", "Applying air knowledge and keeping air clean"),
        lv("c6-mt-materials", "Tính chất và cách dùng vật liệu", "Properties and uses of materials"),
        lv("c6-mt-raw", "Nguyên liệu và khai thác bền vững", "Raw materials and sustainable use"),
        lv("c6-ff-fuels", "Nhiên liệu và dùng an toàn, tiết kiệm", "Fuels and using them safely"),
        lv("c6-ff-food", "Lương thực, thực phẩm và các nhóm chất", "Staple foods and nutrient groups")
      ],
      questions: [
        q("c6-ox-comp-tt5", "c6-oxygen-air", 0,
          {"vi":"Biểu đồ hình quạt ghi tỉ lệ thể tích các khí trong không khí sạch. Một bó củi cháy hết đã dùng 105 lít oxygen. Lượng oxygen đó có trong bao nhiêu lít không khí sạch?","en":"The pie chart shows the share of gases in clean air by volume. A bundle of firewood used up 105 litres of oxygen as it burned. How many litres of clean air contain that much oxygen?"},
          {"vi":"500 L","en":"500 L"},
          [{"vi":"22,05 L","en":"22.05 L","loi":{"vi":"Số này ra từ cách nhân 105 với 21%; hãy nghĩ xem lượng không khí toàn phần phải lớn hơn hay nhỏ hơn lượng oxygen.","en":"This comes from multiplying 105 by 21%; think whether total air must be larger or smaller than the oxygen alone."}},
            {"vi":"126 L","en":"126 L","loi":{"vi":"Số này ra từ cách cộng 105 với 21; hãy nhớ 21% là tỉ lệ phần trăm chứ không phải 21 L.","en":"This comes from adding 105 and 21; remember 21% is a percentage, not 21 litres."}},
            {"vi":"1 050 L","en":"1 050 L","loi":{"vi":"Số này coi oxygen chỉ chiếm 10% không khí; hãy đọc lại đúng tỉ lệ phần trăm của oxygen trên biểu đồ.","en":"This treats oxygen as 10% of air; read the exact percentage for oxygen on the chart again."}}],
          {"vi":"Củi cháy cần khí oxygen, chiếm 21% thể tích không khí. Lượng không khí cần là 105 : 21 · 100 = 500 (L).","en":"Burning wood needs oxygen, which is 21% of air. The clean air needed is 105 ÷ 21 · 100 = 500 (L)."},
          {"loai":"quat","phan":[{"so":79,"nhan":{"vi":"Khí còn lại","en":"Other gases"}},{"so":21,"nhan":{"vi":"Oxygen","en":"Oxygen"}}],"alt":{"vi":"Biểu đồ hình quạt tròn thành phần không khí sạch: Khí còn lại (chủ yếu nitrogen) 79%, Oxygen 21%.","en":"Pie chart of clean air composition: Other gases (mostly nitrogen) 79%, Oxygen 21%."}}),
        q("c6-ox-comp-tt6", "c6-oxygen-air", 2,
          {"vi":"Đọc thấy không khí sạch gồm 78% nitrogen, 21% oxygen và 1% khí khác, Lan nói: “Không khí sạch dù trong suốt vẫn là hỗn hợp chứ không phải chất tinh khiết.” Lan đúng hay sai?","en":"Reading that clean air is 78% nitrogen, 21% oxygen, and 1% other gases, Lan says: 'Even though clean air is clear, it is a mixture, not a pure substance.' Is Lan right or wrong?"},
          {"vi":"Đúng, vì không khí gồm nhiều chất khí trộn đều nhau","en":"Right, because air contains several gases mixed evenly"},
          [{"vi":"Sai, vì không khí trong suốt nên là chất tinh khiết","en":"Wrong, because clear air must be a pure substance","loi":{"vi":"Cách này dựa vào độ trong suốt; hãy nhớ chất tinh khiết chỉ có một chất, còn hỗn hợp có từ hai chất.","en":"This judges by clarity alone; recall that a pure substance has one substance, while a mixture has two or more."}},
            {"vi":"Sai, vì các khí đã trộn thành một chất duy nhất","en":"Wrong, because the gases have blended into one single substance","loi":{"vi":"Khi hoà đường vào nước, đường và nước có thành một chất mới không? Hãy nghĩ tương tự với các khí.","en":"When sugar mixes into water, do they become one new substance? Think of the gases in the same way."}},
            {"vi":"Đúng, vì không khí là huyền phù của các hạt khí","en":"Right, because air is a suspension of gas particles","loi":{"vi":"Cách này nhầm khái niệm huyền phù; hãy nhớ huyền phù có hạt rắn lơ lửng trong chất lỏng.","en":"This misuses suspension; recall a suspension has solid particles floating in a liquid."}}],
          {"vi":"Không khí sạch gồm nhiều chất khí khác nhau trộn đều như nitrogen, oxygen, carbon dioxide nên là hỗn hợp, không phải chất tinh khiết.","en":"Clean air is made of several evenly mixed gases like nitrogen, oxygen, and carbon dioxide, so it is a mixture, not a pure substance."}),
        q("c6-ox-role-tt5", "c6-oxygen-air", 2,
          {"vi":"Cá trong bể cần ít nhất 8 mg khí oxygen hoà tan trong mỗi lít nước để hô hấp bình thường. Theo biểu đồ, mức nhiệt độ cao nhất nào nước vẫn đủ oxygen cho cá?","en":"Fish in a tank need at least 8 mg of dissolved oxygen per litre of water to breathe normally. From the chart, what is the highest temperature that still has enough oxygen?"},
          {"vi":"25 °C","en":"25 °C"},
          [{"vi":"15 °C","en":"15 °C","loi":{"vi":"Cách này chọn mức có nhiều oxygen nhất; hãy kiểm tra xem ở nhiệt độ cao hơn nước có vẫn đạt 8 mg/L không.","en":"This picks the temperature with the most oxygen; check whether a warmer level still reaches 8 mg/L."}},
            {"vi":"30 °C","en":"30 °C","loi":{"vi":"Cách này đọc nhầm cột; hãy so sánh chiều cao cột 30 °C với mốc 8 mg/L cần cho cá.","en":"This misreads the bar; compare the height at 30 °C with the 8 mg/L needed by fish."}},
            {"vi":"35 °C","en":"35 °C","loi":{"vi":"Cách này nhầm nước càng nóng khí tan càng nhiều; hãy nhìn chiều giảm của các cột khi nhiệt độ tăng.","en":"This assumes warmer water dissolves more gas; look at how the bars drop as temperature rises."}}],
          {"vi":"Nước càng nóng thì khí oxygen tan càng ít. Ở 15 °C có 12 mg/L và ở 25 °C có 8 mg/L đều đủ cho cá hô hấp, còn từ 30 °C trở lên thì thiếu.","en":"Warmer water dissolves less oxygen. Both 15 °C (12 mg/L) and 25 °C (8 mg/L) meet the 8 mg/L need, while 30 °C and 35 °C are too low."},
          {"loai":"cot","donVi":{"vi":"mg/L","en":"mg/L"},"vach":2,"cot":[{"so":12,"nhan":{"vi":"15 °C","en":"15 °C"}},{"so":8,"nhan":{"vi":"25 °C","en":"25 °C"}},{"so":6,"nhan":{"vi":"30 °C","en":"30 °C"}},{"so":4,"nhan":{"vi":"35 °C","en":"35 °C"}}],"alt":{"vi":"Biểu đồ cột lượng oxygen hoà tan (mg/L) theo nhiệt độ nước: 15 °C là 12; 25 °C là 8; 30 °C là 6; 35 °C là 4.","en":"Bar chart of dissolved oxygen (mg/L) by water temperature: 15 °C is 12; 25 °C is 8; 30 °C is 6; 35 °C is 4."}}),
        q("c6-ox-role-tt6", "c6-oxygen-air", 0,
          {"vi":"Khi chảo dầu ăn trên bếp bỗng bốc lửa nhỏ, bác An ghi lại sơ đồ ba bước xử lí để dập lửa an toàn. Sơ đồ của bác An sai ở bước nào?","en":"When a pan of cooking oil catches a small fire on the stove, Uncle An writes a three-step safety plan to put it out. Which step is wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy nhớ lại: ngọn lửa cần khí nào để cháy tiếp?","en":"Which gas does a flame need to keep burning?"}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy nghĩ xem hết gas và có người lớn khác tới giúp thì tình hình tốt lên hay xấu đi.","en":"With the gas off and another adult helping, does it get better or worse?"}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Với từng ô, hãy hỏi: việc này làm ngọn lửa nhỏ đi hay lan ra?","en":"For each box, ask: does this make the fire smaller or spread it?"}}],
          {"vi":"Dầu ăn nhẹ hơn và không tan trong nước, nên dội nước sẽ làm dầu nổi lên và lửa bùng lan rộng; cần đậy kín vung để chắn oxygen.","en":"Cooking oil is lighter than and insoluble in water, so pouring water spreads the burning oil; covering the pan blocks oxygen."},
          {"loai":"day","o":[{"vi":"1. Dội ngay gáo nước lạnh vào chảo","en":"1. Pour cold water straight into pan"},{"vi":"2. Đậy kín vung để chắn không khí","en":"2. Cover lid tightly to block air"},{"vi":"3. Khoá van gas, báo người hỗ trợ","en":"3. Shut gas valve and get help"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 Dội ngay gáo nước lạnh vào chảo; Bước 2 Đậy kín vung để chắn không khí; Bước 3 Khoá van gas, báo người hỗ trợ.","en":"3-step diagram: Step 1 Pour cold water straight into pan; Step 2 Cover lid tightly to block air; Step 3 Shut gas valve and get help."}}),
        q("c6-ox-apply-tt5", "c6-oxygen-air", 3,
          {"vi":"Khí thải nhà máy xi măng lẫn nhiều hạt bụi đá rắn li ti gây ô nhiễm không khí. Cho luồng khí đi qua màng vải có lỗ siêu nhỏ để giữ bụi lại là dùng cách tách chất nào?","en":"Cement factory exhaust carries tiny solid dust particles that pollute the air. Passing the gas through a fine-mesh cloth to trap the dust uses which separation method?"},
          {"vi":"Lọc","en":"Filtering"},
          [{"vi":"Cô cạn","en":"Evaporating","loi":{"vi":"Cô cạn làm chất lỏng bay hơi để lấy chất rắn tan trong đó. Ở đây có chất lỏng nào không?","en":"Evaporating drives off a liquid to leave a dissolved solid. Is there any liquid here?"}},
            {"vi":"Chiết","en":"Using a separating funnel","loi":{"vi":"Phễu chiết dùng cho hai chất lỏng tách lớp. Bụi đá ở thể nào?","en":"A separating funnel is for two liquids that form layers. What state is stone dust in?"}},
            {"vi":"Để lắng","en":"Letting it settle","loi":{"vi":"Để lắng thì hạt tự rơi xuống. Ở đây thứ gì đã chặn hạt bụi lại?","en":"In settling, grains fall by themselves. What stopped the dust here?"}}],
          {"vi":"Màng vải có lỗ siêu nhỏ hoạt động như giấy lọc: cho khí sạch đi qua và giữ lại các hạt bụi rắn để bảo vệ không khí.","en":"The fine cloth works like filter paper, letting clean air pass while trapping solid dust particles to keep air cleaner."}),
        q("c6-ox-apply-tt6", "c6-oxygen-air", 1,
          {"vi":"Biểu đồ ghi lượng bụi thải mỗi ngày của bốn nhà máy phát lượng điện bằng nhau. Nếu thay cả hai nhà máy dùng nhiên liệu hoá thạch nhiều bụi nhất bằng điện gió, mỗi ngày giảm được bao nhiêu kg bụi?","en":"The chart shows daily dust from four power plants producing equal electricity. Replacing the two dustiest fossil-fuel plants with wind power cuts how many kg of dust per day?"},
          {"vi":"220 kg","en":"220 kg"},
          [{"vi":"140 kg","en":"140 kg","loi":{"vi":"Số này mới tính riêng nhà máy đốt than đá; hãy kiểm tra xem đề hỏi thay mấy nhà máy.","en":"This only counts the coal plant; check how many plants the question replaces."}},
            {"vi":"60 kg","en":"60 kg","loi":{"vi":"Số này lấy lượng bụi than đá trừ đi lượng bụi dầu; hãy nhớ cả hai nhà máy đều được thay sang điện gió.","en":"This subtracts oil dust from coal dust; remember both plants are replaced with wind power."}},
            {"vi":"240 kg","en":"240 kg","loi":{"vi":"Số này cộng cả ba nhà máy nhiên liệu hoá thạch; hãy đọc lại đề chỉ thay hai nhà máy nhiều bụi nhất.","en":"This adds all three fossil-fuel plants; reread that only the two dustiest plants are replaced."}}],
          {"vi":"Hai nhà máy nhiên liệu hoá thạch nhiều bụi nhất là than đá (140 kg) và dầu (80 kg); điện gió thải 0 kg nên mỗi ngày giảm 140 + 80 = 220 (kg).","en":"The two dustiest fossil-fuel plants are coal (140 kg) and oil (80 kg); wind emits 0 kg, cutting 140 + 80 = 220 (kg) daily."},
          {"loai":"cot","donVi":{"vi":"kg","en":"kg"},"vach":20,"cot":[{"so":140,"nhan":{"vi":"Than đá","en":"Coal"}},{"so":80,"nhan":{"vi":"Dầu","en":"Oil"}},{"so":20,"nhan":{"vi":"Khí","en":"Gas"}},{"so":0,"nhan":{"vi":"Gió","en":"Wind"}}],"alt":{"vi":"Biểu đồ cột lượng bụi thải mỗi ngày (kg): Than đá 140; Dầu 80; Khí 20; Gió 0.","en":"Bar chart of daily dust emissions (kg): Coal 140; Oil 80; Gas 20; Wind 0."}}),
        q("c6-mt-materials-tt5", "c6-materials", 1,
          {"vi":"Chiếc cổng sắt để ngoài trời ẩm lâu ngày phủ lớp nâu đỏ giòn nên bác thợ đánh sạch rồi quét lớp sơn phủ kín mặt sắt. Lớp sơn giúp ngăn quá trình thuộc loại tính chất nào của sắt?","en":"An outdoor iron gate develops a crumbly reddish-brown layer, so a worker cleans and paints it tightly. Painting prevents a change belonging to which property type of iron?"},
          {"vi":"Tính chất hoá học, vì gỉ sắt là chất mới","en":"Chemical, because rust is a new substance"},
          [{"vi":"Tính chất vật lí, vì sắt chỉ đổi màu","en":"Physical, because the iron only changes colour","loi":{"vi":"Hãy so lớp nâu đỏ với sắt: nó có còn cứng và sáng như sắt không?","en":"Compare the red-brown layer with iron. Is it still hard and shiny like iron?"}},
            {"vi":"Tính chất vật lí, vì nước mưa hoà tan sắt","en":"Physical, because rainwater dissolves the iron","loi":{"vi":"Nếu sắt tan trong nước thì có còn lớp nâu đỏ bám trên cổng không?","en":"If iron dissolved in water, would a red-brown layer stay on the gate?"}},
            {"vi":"Tính chất hoá học, vì lớp sơn là chất mới","en":"Chemical, because the paint is a new substance","loi":{"vi":"Sơn là chất được phủ thêm lên. Đề hỏi về sự thay đổi của chất nào?","en":"Paint is something added on top. Which substance does the question ask about?"}}],
          {"vi":"Sắt dễ bị gỉ trong không khí ẩm tạo thành chất mới màu nâu đỏ giòn, nên sự gỉ sắt là tính chất hoá học; lớp sơn ngăn không khí ẩm chạm vào sắt.","en":"Iron rusts in moist air to form a new crumbly brown substance, which is a chemical property; paint blocks moist air from reaching the iron."}),
        q("c6-mt-materials-tt6", "c6-materials", 3,
          {"vi":"Xưởng tái chế nấu chảy vỏ lon nhôm rồi đổ khuôn thành thanh nhôm mới. Minh nói: “Nhôm vẫn là nhôm nên có thể tái chế nhiều lần.” Minh đúng hay sai?","en":"A recycling plant melts aluminium cans and pours the metal into moulds to make new bars. Minh says, \"It is still aluminium, so it can be recycled many times.\" Is Minh right or wrong?"},
          {"vi":"Đúng, vì nhôm chỉ đổi thể chứ không thành chất khác","en":"Right, because it only changes state, not substance"},
          [{"vi":"Sai, vì nhôm lỏng là một chất khác với nhôm rắn","en":"Wrong, because liquid aluminium is a different substance","loi":{"vi":"Hãy nghĩ tới nước đá tan rồi đông lại: đó là một chất hay hai chất?","en":"Think of ice melting and freezing again. Is that one substance or two?"}},
            {"vi":"Sai, vì đã nung bằng lửa thì luôn tạo chất mới","en":"Wrong, because heating with fire always makes something new","loi":{"vi":"Hãy nghĩ tới việc đun sôi nước: có dùng lửa, vậy có chất mới không?","en":"Think of boiling water. It uses a flame, but is anything new made?"}},
            {"vi":"Đúng, vì thứ gì nung lên rồi để nguội cũng như cũ","en":"Right, because anything heated and cooled goes back to normal","loi":{"vi":"Hãy thử nghĩ tới tờ giấy bị đốt: để nguội nó có trở lại như cũ không?","en":"Think of a sheet of paper that has been burned. Does it go back when it cools?"}}],
          {"vi":"Nấu chảy là nhôm chuyển từ thể rắn sang thể lỏng, để nguội thì đông đặc lại. Không có chất mới nên thanh nhôm vẫn là nhôm và còn tái chế được.","en":"Melting turns solid aluminium into a liquid, and cooling makes it solid again. No new substance forms, so the bar is still aluminium and can be recycled again."}),
        q("c6-mt-raw-tt5", "c6-materials", 0,
          {"vi":"Biểu đồ ghi tỉ lệ dùng 200 tấn dầu mỏ ở một nhà máy. Có bao nhiêu tấn dầu mỏ được dùng làm nguyên liệu chế nhựa thay vì đốt làm nhiên liệu?","en":"The chart shows how a factory uses 200 tonnes of crude oil. How many tonnes of crude oil are used as raw material to make plastic instead of fuel?"},
          {"vi":"30 tấn","en":"30 tonnes"},
          [{"vi":"100 tấn","en":"100 tonnes","loi":{"vi":"Đây là phần xăng dầu. Xăng dầu dùng để đốt hay để làm ra đồ vật?","en":"This is the petrol share. Is petrol burned or made into objects?"}},
            {"vi":"150 tấn","en":"150 tonnes","loi":{"vi":"Số này gộp xăng dầu với dầu đốt. Hai phần đó dùng làm gì?","en":"This adds petrol and fuel oil. What are those two used for?"}},
            {"vi":"15 tấn","en":"15 tonnes","loi":{"vi":"Số 15 trên biểu đồ là số tấn hay số phần trăm?","en":"Is the 15 on the chart a number of tonnes or a percentage?"}}],
          {"vi":"Xăng dầu và dầu đốt là nhiên liệu. Phần làm nguyên liệu chế nhựa chiếm 15%: 200 · 15 : 100 = 30 tấn.","en":"Petrol and fuel oil are fuels. The part used as raw material for plastic is 15%: 200 · 15 ÷ 100 = 30 tonnes."},
          {"loai":"quat","phan":[{"so":50,"nhan":{"vi":"Xăng dầu","en":"Petrol"}},{"so":25,"nhan":{"vi":"Dầu đốt","en":"Fuel oil"}},{"so":15,"nhan":{"vi":"Chế nhựa","en":"Plastic"}},{"so":10,"nhan":{"vi":"Khác","en":"Other"}}],"alt":{"vi":"Biểu đồ hình quạt: xăng dầu 50%, dầu đốt 25%, chế nhựa 15%, khác 10%.","en":"Pie chart: petrol 50%, fuel oil 25%, plastic 15%, other 10%."}}),
        q("c6-mt-raw-tt6", "c6-materials", 2,
          {"vi":"Ở xưởng tái chế, vụn sắt, nhôm và nhựa bị trộn lẫn. Dựa vào bảng tính chất, cách nào tách riêng được đúng vụn sắt chỉ trong một bước?","en":"At a recycling plant, iron, aluminium, and plastic scraps are mixed. Using the property table, which method separates only the iron scrap in one step?"},
          {"vi":"Đưa nam châm lại gần","en":"Bring a magnet close"},
          [{"vi":"Thả vào nước rồi lấy phần chìm","en":"Put them in water and take what sinks","loi":{"vi":"Hãy đọc hết cột Nước xem những loại vụn nào cùng chìm.","en":"Read the whole Water column. Which kinds of scrap sink?"}},
            {"vi":"Thả vào nước rồi vớt phần nổi","en":"Put them in water and skim what floats","loi":{"vi":"Hãy tra trong bảng xem thứ nổi lên là loại vụn nào.","en":"Check the table: which scrap floats?"}},
            {"vi":"Khuấy với nước rồi lọc qua giấy","en":"Stir into water and filter through paper","loi":{"vi":"Hãy nghĩ xem có loại vụn nào tan trong nước để lọt qua giấy không.","en":"Does any of these scraps dissolve in water and pass through the paper?"}}],
          {"vi":"Trong ba vật liệu cần phân loại tái chế, chỉ có sắt bị nam châm hút; thả vào nước thì cả sắt và nhôm đều chìm nên không tách riêng được sắt.","en":"Among the three recyclable materials, only iron is magnetic; in water, both iron and aluminium sink, so water cannot isolate iron alone."},
          {"loai":"bang","cot":[{"vi":"Vụn","en":"Scrap"},{"vi":"Nam châm","en":"Magnet"},{"vi":"Nước","en":"Water"}],"hang":[[{"vi":"Sắt","en":"Iron"},{"vi":"Hút","en":"Yes"},{"vi":"Chìm","en":"Sinks"}],[{"vi":"Nhôm","en":"Aluminium"},{"vi":"Không","en":"No"},{"vi":"Chìm","en":"Sinks"}],[{"vi":"Nhựa","en":"Plastic"},{"vi":"Không","en":"No"},{"vi":"Nổi","en":"Floats"}]],"alt":{"vi":"Bảng 3 cột Vụn, Nam châm, Nước: Sắt Hút Chìm; Nhôm Không Chìm; Nhựa Không Nổi.","en":"3-column table Scrap, Magnet, Water: Iron Yes Sinks; Aluminium No Sinks; Plastic No Floats."}}),
        q("c6-ff-fuels-tt5", "c6-fuels-food", 2,
          {"vi":"Bảng ghi vật liệu thân và quai của bốn chiếc nồi cùng cỡ. Để đỡ tốn nhiên liệu gas khi đun sôi nước mà vẫn an toàn không bỏng tay khi nhấc nồi, người lớn nên chọn nồi nào?","en":"The table lists the body and handle materials of four same-size pots. To save gas while boiling water and stay safe from burns when lifting, which pot should an adult choose?"},
          {"vi":"Nồi B","en":"Pot B"},
          [{"vi":"Nồi A","en":"Pot A","loi":{"vi":"Cách này chưa xét khả năng truyền nhiệt của thân nồi; hãy nhớ đất nung dẫn nhiệt kém nên đun lâu tốn gas hơn.","en":"This overlooks the pot body's heat flow; clay conducts heat poorly, so boiling takes longer and uses more gas."}},
            {"vi":"Nồi C","en":"Pot C","loi":{"vi":"Cách này mới chọn thân dẫn nhiệt tốt; hãy xem lại vật liệu phần quai xem cầm vào có bị nóng bỏng không.","en":"This only checks the fast-heating body; check the handle material to see if it gets too hot to touch."}},
            {"vi":"Nồi D","en":"Pot D","loi":{"vi":"Cách này đảo ngược hai yêu cầu; hãy tìm nồi có thân dẫn nhiệt tốt và quai dẫn nhiệt kém.","en":"This reverses both needs; look for a pot with a fast-conducting body and an insulating handle."}}],
          {"vi":"Nồi B có thân nhôm dẫn nhiệt tốt giúp nước nhanh sôi để tiết kiệm nhiên liệu gas, còn quai nhựa cách nhiệt giúp cầm an toàn.","en":"Pot B has an aluminium body that conducts heat well to save gas, and a plastic handle that insulates heat for safe lifting."},
          {"loai":"bang","cot":[{"vi":"Nồi","en":"Pot"},{"vi":"Thân","en":"Body"},{"vi":"Quai","en":"Handle"}],"hang":[[{"vi":"Nồi A","en":"Pot A"},{"vi":"Đất nung","en":"Clay"},{"vi":"Đất nung","en":"Clay"}],[{"vi":"Nồi B","en":"Pot B"},{"vi":"Nhôm","en":"Aluminium"},{"vi":"Nhựa","en":"Plastic"}],[{"vi":"Nồi C","en":"Pot C"},{"vi":"Nhôm","en":"Aluminium"},{"vi":"Nhôm","en":"Aluminium"}],[{"vi":"Nồi D","en":"Pot D"},{"vi":"Thuỷ tinh","en":"Glass"},{"vi":"Nhôm","en":"Aluminium"}]],"alt":{"vi":"Bảng 3 cột Nồi, Thân, Quai: Nồi A Đất nung Đất nung; Nồi B Nhôm Nhựa; Nồi C Nhôm Nhôm; Nồi D Thuỷ tinh Nhôm.","en":"3-column table Pot, Body, Handle: Pot A Clay Clay; Pot B Aluminium Plastic; Pot C Aluminium Aluminium; Pot D Glass Aluminium."}}),
        q("c6-ff-fuels-tt6", "c6-fuels-food", 0,
          {"vi":"Hà nói: “Tắt đèn và tắt quạt khi ra khỏi phòng học cũng góp phần giảm khói bụi cho bầu không khí, vì nhiều nhà máy điện vẫn đốt than đá.” Hà nói đúng hay sai?","en":"Ha says: 'Turning off lights and fans when leaving the classroom also helps cut air dust, because many power plants still burn coal.' Is Ha right or wrong?"},
          {"vi":"Đúng, vì dùng ít điện giúp đốt ít than đá hơn","en":"Right, because using less power burns less coal"},
          [{"vi":"Sai, vì bóng đèn trong lớp không hề thải ra khói","en":"Wrong, because classroom lights release no smoke at all","loi":{"vi":"Cách này chỉ nhìn ngay tại phòng học; hãy nghĩ xem điện cung cấp cho bóng đèn được tạo ra từ đâu.","en":"This only looks inside the classroom; think about where the electricity for those lights comes from."}},
            {"vi":"Sai, vì tắt vài bóng đèn thì nhà máy vẫn đốt như cũ","en":"Wrong, because a few lights change nothing at the power plant","loi":{"vi":"Hãy nghĩ xem nếu rất nhiều lớp học cùng làm thế thì nhà máy cần phát bao nhiêu điện.","en":"If very many classrooms did the same, how much electricity would the plant need to make?"}},
            {"vi":"Đúng, vì tắt quạt giúp phòng học có thêm khí oxygen","en":"Right, because turning off fans creates more oxygen gas","loi":{"vi":"Cách này giải thích sai nguyên nhân; quạt không làm mất oxygen, mà tắt quạt giúp tiết kiệm điện.","en":"This gives the wrong reason; fans do not use up oxygen, rather turning them off saves electricity."}}],
          {"vi":"Tiết kiệm điện giúp nhà máy đốt ít than đá hơn, từ đó vừa tiết kiệm nhiên liệu hoá thạch vừa giảm khói bụi thải ra không khí.","en":"Saving electricity reduces the coal burned at power plants, which saves fossil fuels and cuts dust released into the air."}),
        q("c6-ff-food-tt5", "c6-fuels-food", 3,
          {"vi":"Bảng ghi trạng thái khi để yên và nhóm chất dinh dưỡng chính của bốn đồ uống. Đồ uống nào vừa là nhũ tương, vừa giàu chất giúp cơ thể lớn lên?","en":"The table lists the resting look and main nutrient of four drinks. Which drink is both an emulsion and rich in the nutrient that helps the body grow?"},
          {"vi":"Sữa tươi","en":"Milk"},
          [{"vi":"Nước mía","en":"Cane","loi":{"vi":"Cách này chọn dung dịch giàu đường; hãy nhớ loại hỗn hợp nào gồm các giọt lỏng lơ lửng và chất nào giúp lớn lên.","en":"This picks a sugar solution; recall which mixture has tiny liquid droplets and which nutrient builds the body."}},
            {"vi":"Bột sắn","en":"Starch","loi":{"vi":"Cách này chọn huyền phù có hạt lắng đáy; hãy phân biệt nhũ tương với huyền phù và xem cột Giàu chất.","en":"This picks a suspension with settled particles; distinguish emulsion from suspension and check the nutrient column."}},
            {"vi":"Trà chanh","en":"Lemon tea","loi":{"vi":"Cách này chọn dung dịch trong đều giàu vitamin; hãy kiểm tra đủ cả hai điều kiện trong bảng.","en":"This picks a clear vitamin solution; check both required conditions against the table."}}],
          {"vi":"Sữa tươi gồm các giọt lỏng nhỏ lơ lửng nên là nhũ tương, đồng thời giàu protein giúp cơ thể lớn lên.","en":"Milk has tiny suspended liquid droplets, making it an emulsion, and it is rich in protein that helps the body grow."},
          {"loai":"bang","cot":[{"vi":"Đồ uống","en":"Drink"},{"vi":"Để yên","en":"At rest"},{"vi":"Giàu chất","en":"Main type"}],"hang":[[{"vi":"Nước mía","en":"Cane"},{"vi":"Trong đều","en":"Clear"},{"vi":"Đường","en":"Sugar"}],[{"vi":"Sữa tươi","en":"Milk"},{"vi":"Giọt lỏng","en":"Droplets"},{"vi":"Protein","en":"Protein"}],[{"vi":"Bột sắn","en":"Starch"},{"vi":"Hạt lắng","en":"Settled"},{"vi":"Tinh bột","en":"Starch"}],[{"vi":"Trà chanh","en":"Lemon tea"},{"vi":"Trong đều","en":"Clear"},{"vi":"Vitamin","en":"Vitamin"}]],"alt":{"vi":"Bảng 3 cột Đồ uống, Để yên, Giàu chất: Nước mía Trong đều Đường; Sữa tươi Giọt lỏng Protein; Bột sắn Hạt lắng Tinh bột; Trà chanh Trong đều Vitamin.","en":"3-column table Drink, At rest, Main type: Cane Clear Sugar; Milk Droplets Protein; Starch Settled Starch; Lemon tea Clear Vitamin."}}),
        q("c6-ff-food-tt6", "c6-fuels-food", 1,
          {"vi":"Thấy túi lạc để lâu nơi ẩm có nhiều hạt lên mốc xanh, bác Hải ghi lại ba bước xử lí như sơ đồ. Sơ đồ của bác Hải sai ở bước nào?","en":"Finding green mould on peanuts kept in a damp place, Uncle Hai writes a three-step plan. Which step in his plan is wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy nghĩ xem dàn mỏng ra thì nhìn thấy hạt mốc dễ hơn hay khó hơn.","en":"Spread out thinly, are mouldy nuts easier or harder to see?"}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Hãy nhớ lại quy tắc với thức ăn nghi đã hỏng.","en":"Recall the rule for food that may have gone bad."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy nhớ lại nấm mốc để lại thứ gì trong hạt, và nhiệt có làm mất thứ đó không.","en":"What does mould leave inside the nut, and does heat remove it?"}}],
          {"vi":"Nấm mốc tạo ra chất độc trong hạt lạc. Rang kĩ không làm mất chất độc đó, nên lạc mốc phải bỏ đi, không ăn.","en":"Mould makes toxins inside the peanuts. Roasting does not remove them, so mouldy peanuts must be thrown away."},
          {"loai":"day","o":[{"vi":"1. Đổ lạc ra mâm để kiểm tra","en":"1. Pour peanuts onto tray to check"},{"vi":"2. Không nếm thử hạt đã bị mốc","en":"2. Do not taste any mouldy peanuts"},{"vi":"3. Rang kĩ hạt mốc rồi ăn tiếp","en":"3. Roast mouldy peanuts well and eat"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 Đổ lạc ra mâm để kiểm tra; Bước 2 Không nếm thử hạt đã bị mốc; Bước 3 Rang kĩ hạt mốc rồi ăn tiếp.","en":"3-step diagram: Step 1 Pour peanuts onto tray to check; Step 2 Do not taste any mouldy peanuts; Step 3 Roast mouldy peanuts well and eat."}})
      ]
    },
    {
      id: "hoahoc6-kh-hon-hop-tach-chat", title: {"vi":"Hoá học 6 · Ghép hai bài: hỗn hợp và cách tách chất","en":"Chemistry 6 · Two lessons in one: mixtures and separation"}, goal: GOAL,
      levels: [
        lv("c6-mx-kinds", "Chất tinh khiết, dung dịch, huyền phù, nhũ tương", "Pure substances, solutions, suspensions, emulsions"),
        lv("c6-mx-dissolve", "Sự hoà tan và yếu tố ảnh hưởng", "Dissolving and what affects it"),
        lv("c6-sp-choose", "Chọn cách tách theo tính chất", "Choosing a separation method"),
        lv("c6-sp-methods", "Lọc, cô cạn, chiết trong thực tế", "Filtering, evaporating and decanting in real life")
      ],
      questions: [
        q("c6-mx-kinds-tt5", "c6-mixtures", 1,
          {"vi":"Bảng ghi hiện tượng của bốn cốc hỗn hợp lúc vừa khuấy và sau khi để yên 20 phút. Nếu chỉ dùng phễu chiết có khoá, cô giáo tách riêng được chất trong cốc nào?","en":"The table records four mixtures right after stirring and after resting 20 minutes. Using only a separating funnel with a tap, which cup can the teacher separate?"},
          {"vi":"Cốc 3","en":"Cup 3"},
          [{"vi":"Cốc 1","en":"Cup 1","loi":{"vi":"Cách này chọn dung dịch đồng nhất; hãy nhớ phễu chiết chỉ tách được hai lớp chất lỏng riêng biệt.","en":"This picks a uniform solution; remember a separating funnel only separates two distinct liquid layers."}},
            {"vi":"Cốc 2","en":"Cup 2","loi":{"vi":"Cách này chọn huyền phù có cặn rắn ở đáy; hãy nhớ dụng cụ tách hạt rắn không tan là giấy lọc, không phải phễu chiết.","en":"This picks a suspension with solid sediment; remember filter paper separates insoluble solids, not a separating funnel."}},
            {"vi":"Cốc 4","en":"Cup 4","loi":{"vi":"Cách này chọn cốc trong suốt không đổi; hãy tìm cốc có hai chất lỏng tách lớp rõ rệt.","en":"This picks an unchanged clear cup; look for the cup whose two liquids separate into clear layers."}}],
          {"vi":"Cốc 3 lúc đầu đục rồi tách thành hai lớp là nhũ tương của hai chất lỏng không tan vào nhau, nên tách riêng được bằng phễu chiết.","en":"Cup 3 starts cloudy and forms two layers, so it is an emulsion of two unmixing liquids that can be separated with a separating funnel."},
          {"loai":"bang","cot":[{"vi":"Cốc","en":"Cup"},{"vi":"Ban đầu","en":"At first"},{"vi":"Để yên","en":"At rest"}],"hang":[[{"vi":"Cốc 1","en":"Cup 1"},{"vi":"Trong","en":"Clear"},{"vi":"Trong đều","en":"Uniform"}],[{"vi":"Cốc 2","en":"Cup 2"},{"vi":"Đục","en":"Cloudy"},{"vi":"Cặn đáy","en":"Bottom"}],[{"vi":"Cốc 3","en":"Cup 3"},{"vi":"Đục","en":"Cloudy"},{"vi":"Hai lớp","en":"2 layers"}],[{"vi":"Cốc 4","en":"Cup 4"},{"vi":"Trong","en":"Clear"},{"vi":"Không đổi","en":"Same"}]],"alt":{"vi":"Bảng 3 cột Cốc, Ban đầu, Để yên: Cốc 1 Trong Trong đều; Cốc 2 Đục Cặn đáy; Cốc 3 Đục Hai lớp; Cốc 4 Trong Không đổi.","en":"3-column table Cup, At first, At rest: Cup 1 Clear Uniform; Cup 2 Cloudy Bottom; Cup 3 Cloudy 2 layers; Cup 4 Clear Same."}}),
        q("c6-mx-kinds-tt6", "c6-mixtures", 3,
          {"vi":"Thấy khối đá A làm từ nước cất và khối đá B làm từ nước muối loãng đều trong suốt, Khoa nói: “Cả hai khối chắc chắn cùng nóng chảy ở đúng 0 °C.” Khoa đúng hay sai?","en":"Seeing ice block A made from distilled water and ice block B made from light salt water both looking clear, Khoa says: 'Both blocks definitely melt at exactly 0 °C.' Is Khoa right or wrong?"},
          {"vi":"Sai, vì nước muối là hỗn hợp nên không tan đúng 0 °C","en":"Wrong, because salt water is a mixture and does not melt at 0 °C"},
          [{"vi":"Đúng, vì chất lỏng trong suốt nào cũng đông ở 0 °C","en":"Right, because every clear liquid freezes at 0 °C","loi":{"vi":"Cách này dựa vào độ trong suốt; hãy nhớ chỉ chất tinh khiết như nước cất mới có nhiệt độ nóng chảy xác định là 0 °C.","en":"This judges by clarity; remember only pure distilled water has the fixed melting point of 0 °C."}},
            {"vi":"Sai, vì nước cất không đông ở đúng 0 °C","en":"Wrong, because distilled water does not freeze at exactly 0 °C","loi":{"vi":"Nước cất là chất tinh khiết hay hỗn hợp? Hãy nhớ lại mốc đông của nó.","en":"Is distilled water pure or a mixture? Recall its freezing point."}},
            {"vi":"Đúng, vì muối loãng không làm thay đổi gì","en":"Right, because a little salt changes nothing","loi":{"vi":"Hãy nhớ lại điều gì xảy ra với nhiệt độ sôi khi cho muối vào nước.","en":"What happens to the boiling point when salt is added to water?"}}],
          {"vi":"Nước cất là chất tinh khiết nên nóng chảy ở đúng 0 °C, còn nước muối là hỗn hợp có tính chất đổi theo lượng muối nên không nóng chảy đúng 0 °C.","en":"Distilled water is pure and melts at 0 °C, whereas salt water is a mixture whose properties change with salt content."}),
        q("c6-mx-dissolve-tt5", "c6-mixtures", 0,
          {"vi":"Biểu đồ ghi lượng chất rắn Y tối đa tan trong 100 mL nước ở bốn nhiệt độ. Cô giáo hoà tan hết 90 g chất Y vào 100 mL nước ở 80 °C, để nguội xuống 20 °C rồi lọc qua giấy lọc. Giấy lọc giữ lại bao nhiêu gam chất Y?","en":"The graph shows the maximum solid Y dissolving in 100 mL of water at four temperatures. The teacher dissolves 90 g of Y at 80 °C, cools it to 20 °C, and filters it. How many grams of Y stay on the filter paper?"},
          {"vi":"60 g","en":"60 g"},
          [{"vi":"30 g","en":"30 g","loi":{"vi":"Số này là lượng chất Y vẫn còn tan trong nước ở 20 °C; hãy nhớ chất đã tan sẽ lọt qua giấy lọc.","en":"This is the amount still dissolved at 20 °C; remember dissolved particles pass through filter paper."}},
            {"vi":"90 g","en":"90 g","loi":{"vi":"Số này là toàn bộ chất Y lúc đầu; hãy nhớ ở 20 °C vẫn còn một phần chất Y tan trong nước và lọt qua giấy.","en":"This is all of Y added at first; remember part of Y stays dissolved at 20 °C and passes through."}},
            {"vi":"45 g","en":"45 g","loi":{"vi":"Số này đọc ở mốc 40 °C rồi lấy 90 − 45; hãy kiểm tra lại nhiệt độ sau khi để nguội trong đề.","en":"This reads 40 °C and computes 90 − 45; check the final cooled temperature given in the question."}}],
          {"vi":"Ở 20 °C nước chỉ hoà tan tối đa 30 g nên 90 − 30 = 60 (g) chất Y tách ra thành hạt rắn không tan và bị giấy lọc giữ lại.","en":"At 20 °C water holds at most 30 g, so 90 − 30 = 60 (g) of Y separates as solid grains and stays on the filter paper."},
          {"loai":"gap","donVi":{"vi":"g","en":"g"},"vach":15,"diem":[{"so":30,"nhan":{"vi":"20 °C","en":"20 °C"}},{"so":45,"nhan":{"vi":"40 °C","en":"40 °C"}},{"so":60,"nhan":{"vi":"60 °C","en":"60 °C"}},{"so":90,"nhan":{"vi":"80 °C","en":"80 °C"}}],"alt":{"vi":"Biểu đồ đoạn thẳng lượng chất Y tan tối đa (g) trong 100 mL nước: 20 °C là 30; 40 °C là 45; 60 °C là 60; 80 °C là 90.","en":"Line graph of max solid Y (g) in 100 mL water: 20 °C is 30; 40 °C is 45; 60 °C is 60; 80 °C is 90."}}),
        q("c6-mx-dissolve-tt6", "c6-mixtures", 2,
          {"vi":"Bốn cốc đều có 100 mL nước và 12 g đường, giữ ở nhiệt độ ghi trong bảng, áp suất thường. Ở cốc nào đường tan nhanh nhất?","en":"Four cups each hold 100 mL of water and 12 g of sugar, kept at the temperature in the table at normal pressure. In which cup does the sugar dissolve fastest?"},
          {"vi":"Cốc 2","en":"Cup 2"},
          [{"vi":"Cốc 1","en":"Cup 1","loi":{"vi":"Hãy nghĩ xem nước ở nhiệt độ này đang ở thể nào.","en":"What state is water in at this temperature?"}},
            {"vi":"Cốc 3","en":"Cup 3","loi":{"vi":"Hãy tìm cốc cùng nhiệt độ với cốc này rồi so cỡ hạt đường.","en":"Find the cup at the same temperature and compare the size of the sugar grains."}},
            {"vi":"Cốc 4","en":"Cup 4","loi":{"vi":"Hãy tìm cốc cũng dùng đường mịn rồi so nhiệt độ.","en":"Find another cup with fine sugar and compare the temperatures."}}],
          {"vi":"Ở −4 °C nước đã đông thành đá. Trong ba cốc nước lỏng, Cốc 2 vừa nóng nhất vừa dùng đường mịn và được khuấy nên đường tan nhanh nhất.","en":"At −4 °C the water is ice. Of the three cups of liquid water, Cup 2 is as hot as any, has fine sugar and is stirred, so its sugar dissolves fastest."},
          {"loai":"bang","cot":[{"vi":"Cốc","en":"Cup"},{"vi":"Nhiệt","en":"Temp"},{"vi":"Đường","en":"Sugar"},{"vi":"Khuấy","en":"Stir"}],"hang":[[{"vi":"Cốc 1","en":"Cup 1"},"−4 °C",{"vi":"Mịn","en":"Fine"},{"vi":"Có","en":"Yes"}],[{"vi":"Cốc 2","en":"Cup 2"},"65 °C",{"vi":"Mịn","en":"Fine"},{"vi":"Có","en":"Yes"}],[{"vi":"Cốc 3","en":"Cup 3"},"65 °C",{"vi":"Hạt to","en":"Coarse"},{"vi":"Có","en":"Yes"}],[{"vi":"Cốc 4","en":"Cup 4"},"30 °C",{"vi":"Mịn","en":"Fine"},{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng bốn cột: Cốc 1 −4 °C, đường mịn, có khuấy. Cốc 2 65 °C, đường mịn, có khuấy. Cốc 3 65 °C, đường hạt to, có khuấy. Cốc 4 30 °C, đường mịn, có khuấy.","en":"Four-column table: Cup 1 −4 °C, fine sugar, stirred. Cup 2 65 °C, fine sugar, stirred. Cup 3 65 °C, coarse sugar, stirred. Cup 4 30 °C, fine sugar, stirred."}}),
        q("c6-sp-choose-tt5", "c6-separation", 2,
          {"vi":"Trong phòng thí nghiệm có một bình dầu hoả lẫn nước, nước nằm ở đáy. Thầy giáo dùng phễu chiết chứ không đun để tách. Vì sao không được đun?","en":"In the lab there is a bottle of kerosene with water at the bottom. The teacher uses a separating funnel instead of heating. Why must it not be heated?"},
          {"vi":"Dầu hoả là nhiên liệu dễ cháy","en":"Kerosene is a fuel and catches fire easily"},
          [{"vi":"Dầu hoả tan trong nước nên đun không tách được","en":"Kerosene dissolves in water, so heating cannot help","loi":{"vi":"Hãy đọc lại đề: nếu tan vào nhau thì có thấy nước nằm riêng ở đáy không?","en":"Read again: if they dissolved, would the water lie separately at the bottom?"}},
            {"vi":"Có dầu ở trên thì nước không bao giờ sôi","en":"Water never boils with oil on top","loi":{"vi":"Hãy nghĩ tới nồi canh có váng mỡ trên mặt: canh có sôi được không?","en":"Think of soup with a layer of fat on top. Can it still boil?"}},
            {"vi":"Đun nóng làm dầu hoả đông đặc lại","en":"Heating makes kerosene turn solid","loi":{"vi":"Khi nóng lên, một chất lỏng có thể chuyển sang thể nào?","en":"When a liquid gets hotter, what state can it change into?"}}],
          {"vi":"Dầu hoả là nhiên liệu nên đun lên rất dễ bốc cháy. Dầu hoả không tan trong nước và nổi ở trên, nên dùng phễu chiết cho nước chảy ra trước là an toàn.","en":"Kerosene is a fuel, so heating it could start a fire. It does not dissolve in water and floats on top, so letting the water run out of a separating funnel first is safe."}),
        q("c6-sp-choose-tt6", "c6-separation", 0,
          {"vi":"Bảng ghi tính chất vật lí của bốn chất rắn. Cặp hỗn hợp nào tách được bằng cách hoà vào nước rồi lọc, nhưng không tách được bằng nam châm?","en":"The table lists physical properties of four solids. Which mixture pair can be separated by adding water and filtering, but cannot be separated with a magnet?"},
          {"vi":"Chất P và Chất Q","en":"Solid P and Solid Q"},
          [{"vi":"Chất Q và Chất R","en":"Solid Q and Solid R","loi":{"vi":"Cách này chọn hai chất đều không tan trong nước; hãy xem cặp nào có một chất tan và một chất không tan.","en":"This picks two solids that are both insoluble; look for a pair with one soluble and one insoluble solid."}},
            {"vi":"Chất P và Chất S","en":"Solid P and Solid S","loi":{"vi":"Cách này chọn hai chất cùng tan hết trong nước; nếu cả hai đều tan thì giấy lọc không giữ lại chất nào.","en":"This picks two solids that both dissolve; if both dissolve, filter paper cannot trap either one."}},
            {"vi":"Chất P và Chất R","en":"Solid P and Solid R","loi":{"vi":"Cách này mới kiểm tra cột Tan nước; hãy xem lại cột Nam châm để kiểm tra điều kiện thứ hai.","en":"This only checks the water column; check the Magnet column for the second condition."}}],
          {"vi":"Chất P tan còn Chất Q không tan nên cho vào nước rồi lọc sẽ giữ lại Q; cả hai đều không bị nam châm hút nên không tách được bằng nam châm.","en":"Solid P dissolves while Solid Q does not, so filtering traps Q; neither is magnetic, so a magnet cannot separate them."},
          {"loai":"bang","cot":[{"vi":"Chất","en":"Solid"},{"vi":"Tan nước","en":"In water"},{"vi":"Nam châm","en":"Magnet"}],"hang":[[{"vi":"Chất P","en":"Solid P"},{"vi":"Tan","en":"Soluble"},{"vi":"Không","en":"No"}],[{"vi":"Chất Q","en":"Solid Q"},{"vi":"Không","en":"No"},{"vi":"Không","en":"No"}],[{"vi":"Chất R","en":"Solid R"},{"vi":"Không","en":"No"},{"vi":"Hút","en":"Yes"}],[{"vi":"Chất S","en":"Solid S"},{"vi":"Tan","en":"Soluble"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng 3 cột Chất, Tan nước, Nam châm: Chất P Tan Không; Chất Q Không Không; Chất R Không Hút; Chất S Tan Không.","en":"3-column table Solid, In water, Magnet: Solid P Soluble No; Solid Q No No; Solid R No Yes; Solid S Soluble No."}}),
        q("c6-sp-methods-tt5", "c6-separation", 3,
          {"vi":"Cô giáo đun nóng nước muối trong bình kín có ống dẫn hơi sang cốc lạnh để thu lại nước tinh khiết. Hai quá trình chuyển thể nào xảy ra lần lượt với nước?","en":"The teacher heats salt water in a closed flask with a tube leading vapour to a cold cup to collect pure water. Which two state changes happen to water in order?"},
          {"vi":"Bay hơi ở bình đun rồi ngưng tụ ở cốc lạnh","en":"Evaporation in the flask then condensation in the cold cup"},
          [{"vi":"Nóng chảy ở bình đun rồi đông đặc ở cốc lạnh","en":"Melting in the flask then freezing in the cold cup","loi":{"vi":"Cách này dùng hai quá trình giữa rắn và lỏng; hãy nhớ nước trong bình ban đầu đang ở thể lỏng và chuyển thành hơi.","en":"This uses solid-liquid changes; remember the water starts as a liquid and turns into vapour."}},
            {"vi":"Đông đặc ở bình đun rồi bay hơi ở cốc lạnh","en":"Freezing in the flask then evaporation in the cold cup","loi":{"vi":"Cách này nhầm chiều tác dụng của nhiệt; khi đun nóng nước lỏng không thể đông đặc thành đá.","en":"This reverses the effect of heating; heating liquid water cannot freeze it into ice."}},
            {"vi":"Ngưng tụ ở bình đun rồi nóng chảy ở cốc lạnh","en":"Condensation in the flask then melting in the cold cup","loi":{"vi":"Cách này đảo lộn thứ tự chuyển thể; hãy theo dõi nước đi từ lỏng sang hơi rồi trở lại lỏng.","en":"This mixes up the order of changes; trace water going from liquid to vapour and back to liquid."}}],
          {"vi":"Khi đun, nước bay hơi tách khỏi muối khó bay hơi; hơi nước theo ống gặp cốc lạnh thì ngưng tụ lại thành giọt nước tinh khiết.","en":"Heating evaporates water away from non-volatile salt; the vapour then meets the cold cup and condenses back into pure liquid water."}),
        q("c6-sp-methods-tt6", "c6-separation", 1,
          {"vi":"Nhóm học sinh muốn làm trong một bình nước sông nhiều bùn nhanh nhất có thể. Các bạn ghi ba bước. Bước nào nên bỏ?","en":"A group wants to clear a jar of muddy river water as quickly as possible. They write three steps. Which step should be left out?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy nghĩ xem hạt bùn nặng đi đâu khi bình đứng yên.","en":"Where do heavy mud grains go when the jar stands still?"}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy nhớ lại giấy lọc giữ lại loại hạt nào.","en":"Which kind of grains does filter paper hold back?"}},
            {"vi":"Không bước nào","en":"None of them","loi":{"vi":"Với từng ô, hãy hỏi: sau việc này nước trong hơn hay đục hơn?","en":"For each box, ask: is the water clearer or cloudier after this?"}}],
          {"vi":"Để yên thì bùn lắng xuống đáy. Nếu khuấy lên, bùn lại lơ lửng và làm tắc giấy lọc. Nên gạn nhẹ phần nước trong rồi mới lọc.","en":"Left still, the mud settles at the bottom. Stirring lifts it again and it clogs the filter paper. Gently pour off the clear water, then filter it."},
          {"loai":"day","o":[{"vi":"1. Để yên cho bùn lắng xuống","en":"1. Let the mud settle"},{"vi":"2. Khuấy đều cả bình lên","en":"2. Stir the whole jar well"},{"vi":"3. Rót từ từ qua giấy lọc","en":"3. Pour slowly through filter paper"}],"alt":{"vi":"Sơ đồ ba bước nối bằng mũi tên: Bước 1 để yên cho bùn lắng xuống. Bước 2 khuấy đều cả bình lên. Bước 3 rót từ từ qua giấy lọc.","en":"Three-step arrow diagram: Step 1 let the mud settle. Step 2 stir the whole jar well. Step 3 pour slowly through filter paper."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { hoahoc6: KL.hoahoc6KetHop1Drills };
})(typeof window === 'undefined' ? globalThis : window);

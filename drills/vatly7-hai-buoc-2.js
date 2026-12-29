/* Bộ luyện Vật lý 7 hai bước, phần 2: 24 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài c7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khtn7-hai-buoc.test.js.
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

  KL.vatly7HaiBuoc2Drills = [
    {
      id: "vatly7-hb-guong-nam-cham", title: {"vi":"Vật lý 7 · Hai bước: gương, vùng mù, nam châm","en":"Physics 7 · Two steps: mirrors, blind spots, magnets"}, goal: GOAL,
      levels: [
        lv("p7-ma-count", "Số ảnh qua hai gương ghép góc", "Images in two angled mirrors"),
        lv("p7-ma-flip", "Ảnh đảo hay không sau nhiều lần phản xạ", "Flipped or not after several reflections"),
        lv("p7-tb-cone", "Vùng nhìn thấy qua gương chiếu hậu", "A side mirror's field of view"),
        lv("p7-tb-safe", "Vùng mù và chỗ chờ an toàn", "Blind zones and safe waiting spots"),
        lv("p7-magnet-poles", "Hai cực của nam châm", "The two poles of a magnet"),
        lv("p7-magnet-field", "Từ trường và đường sức từ", "Magnetic fields and field lines")
      ],
      questions: [
        q("p7-ma-count-tt3", "p7-mirror-angles", 1,
          {"vi":"Hai gương ghép góc 60° cho 5 ảnh của một hạt cườm. An muốn thấy thêm đúng 4 ảnh nữa. Cần khép góc giữa hai gương nhỏ lại bao nhiêu độ? (360° chia cho góc mới vẫn là số chẵn)","en":"Two mirrors at 60° give 5 images of a bead. An wants exactly 4 more images. By how many degrees must the angle be made smaller? (360° ÷ the new angle is still even)"},
          {"vi":"24°","en":"24°"},
          [{"vi":"36°","en":"36°","loi":{"vi":"Hãy đọc lại câu hỏi: đề hỏi góc mới hay hỏi phần góc phải bớt đi?","en":"Read the question again. Does it ask for the new angle or for how much to take away?"}},
            {"vi":"20°","en":"20°","loi":{"vi":"Hãy thử góc còn lại sau khi khép rồi tính số ảnh, nhớ phần chứa hạt cườm thật.","en":"Work out the angle that is left, then find the number of images. Remember the part with the real bead."}},
            {"vi":"15°","en":"15°","loi":{"vi":"Hãy tính số ảnh ở góc còn lại sau khi khép xem đã thêm đủ 4 ảnh chưa.","en":"Find the number of images at the angle that is left. Are there 4 more yet?"}}],
          {"vi":"Cần 5 + 4 = 9 ảnh, thêm phần chứa hạt cườm thật là 10 phần đều nhau. Góc mới là 360° : 10 = 36°, nên phải khép bớt 60° − 36° = 24°.","en":"You need 5 + 4 = 9 images, plus the part with the real bead: 10 equal parts. The new angle is 360° ÷ 10 = 36°, so the angle gets smaller by 60° − 36° = 24°."}),
        q("p7-ma-count-tt4", "p7-mirror-angles", 3,
          {"vi":"Biểu đồ cột ghi số ảnh của một hạt cườm đặt giữa hai gương phẳng trong bốn ống kính vạn hoa (mỗi ống đều có 360° : góc ghép là số chẵn). Ống nào có hai gương ghép góc 60°, và ống đó cho nhiều hơn ống ghép góc 90° mấy ảnh?","en":"The bar chart shows the number of bead images inside four kaleidoscopes (each with 360° ÷ angle being even). Which tube has its mirrors joined at 60°, and how many more images does it show than the 90° tube?"},
          {"vi":"Ống 2 ghép góc 60°, nhiều hơn ống 90° đúng 2 ảnh","en":"Tube 2 is 60°, showing 2 more images than the 90° tube"},
          [{"vi":"Ống 3 ghép góc 60°, nhiều hơn ống 90° đúng 4 ảnh","en":"Tube 3 is 60°, showing 4 more images than the 90° tube","loi":{"vi":"Hãy tính số ảnh cho góc 60° (nhớ trừ 1 phần chứa hạt cườm thật) rồi đối chiếu cột trên biểu đồ.","en":"Calculate the image count for 60° (subtracting the real bead's sector) and match it on the chart."}},
            {"vi":"Ống 2 ghép góc 60°, nhiều hơn ống 90° đúng 3 ảnh","en":"Tube 2 is 60°, showing 3 more images than the 90° tube","loi":{"vi":"Đúng Ống 2 rồi, nhưng hãy tính lại số ảnh của ống góc 90° rồi lấy hiệu giữa hai cột.","en":"Right tube, but recalculate the image count for 90° and take the difference between the two bars."}},
            {"vi":"Ống 1 ghép góc 60°, nhiều hơn ống 90° đúng 2 ảnh","en":"Tube 1 is 60°, showing 2 more images than the 90° tube","loi":{"vi":"Góc ghép càng nhỏ thì số ảnh tăng lên hay giảm đi? Hãy tính lại số ảnh cho cả 60° và 90°.","en":"Does a smaller angle give more or fewer images? Recalculate image counts for both 60° and 90°."}}],
          {"vi":"Góc 60° cho 360° : 60° − 1 = 5 ảnh (Ống 2). Góc 90° cho 360° : 90° − 1 = 3 ảnh (Ống 1). Ống 2 cho nhiều hơn Ống 1 là 5 − 3 = 2 ảnh.","en":"A 60° angle gives 360° ÷ 60° − 1 = 5 images (Tube 2). A 90° angle gives 360° ÷ 90° − 1 = 3 images (Tube 1). Tube 2 shows 5 − 3 = 2 more images."},
          {"loai":"cot","donVi":{"vi":"ảnh","en":"images"},"vach":1,"cot":[{"nhan":{"vi":"Ống 1","en":"Tube 1"},"so":3},{"nhan":{"vi":"Ống 2","en":"Tube 2"},"so":5},{"nhan":{"vi":"Ống 3","en":"Tube 3"},"so":7},{"nhan":{"vi":"Ống 4","en":"Tube 4"},"so":9}],"alt":{"vi":"Biểu đồ cột số ảnh của bốn ống kính vạn hoa: Ống 1 có 3 ảnh, Ống 2 có 5 ảnh, Ống 3 có 7 ảnh, Ống 4 có 9 ảnh","en":"Bar chart of images in four kaleidoscopes: Tube 1 has 3, Tube 2 has 5, Tube 3 has 7, Tube 4 has 9"}}),
        q("p7-ma-flip-tt3", "p7-mirror-angles", 0,
          {"vi":"Một chiếc kính tiềm vọng đồ chơi gắn hai gương phẳng song song trong ống để nhìn qua bờ tường cao: ánh sáng từ tấm biển chữ \"LỚP 7\" phản xạ qua gương trên rồi qua gương dưới mới tới mắt. Chữ \"LỚP 7\" nhìn qua ống có bị đảo ngược trái–phải không?","en":"A toy periscope holds two parallel flat mirrors inside a tube to peek over a wall: light from a \"CLASS 7\" sign reflects off the top mirror, then the bottom mirror into the eye. Does \"CLASS 7\" look reversed left-to-right?"},
          {"vi":"Không bị đảo vì phản xạ 2 lần, lần sau đảo ngược lại lần đầu","en":"Not reversed because light reflects twice, the second flip undoing the first"},
          [{"vi":"Bị đảo ngược trái–phải vì cứ nhìn qua gương phẳng là chữ luôn ngược","en":"Reversed left-to-right because flat mirrors always leave text backwards","loi":{"vi":"Hãy đếm xem tia sáng từ tấm biển đã phản xạ qua gương phẳng mấy lần (chẵn hay lẻ).","en":"Count how many flat-mirror reflections the light undergoes—an even or an odd number?"}},
            {"vi":"Bị đảo ngược gấp đôi nên chữ bị lộn ngược từ trên xuống dưới","en":"Reversed twice so the letters turn upside down","loi":{"vi":"Khi đảo một lần rồi đảo ngược lại đúng kiểu đó thêm một lần nữa thì hình quay về trạng thái nào?","en":"When an image is flipped once and then flipped the same way a second time, how does it look?"}},
            {"vi":"Không thấy được chữ vì hai gương song song chặn hết ánh sáng đi xuống","en":"No letters appear because two parallel mirrors block all light","loi":{"vi":"Trong kính tiềm vọng, gương trên hắt tia sáng xuống gương dưới rồi truyền ngang tới mắt; hãy xét số lần phản xạ.","en":"In a periscope, the top mirror sends light down to the bottom mirror and into your eye; count the reflections."}}],
          {"vi":"Ánh sáng từ tấm biển phản xạ đúng 2 lần (số chẵn) qua hai gương phẳng. Gương đầu tiên đảo ảnh, gương thứ hai đảo ngược trở lại nên mắt đọc được chữ \"LỚP 7\" xuôi bình thường.","en":"Light reflects 2 times (an even number) across the two flat mirrors. The first mirror flips the image and the second flips it back, so \"CLASS 7\" reads normally."}),
        q("p7-ma-flip-tt4", "p7-mirror-angles", 2,
          {"vi":"Đặt tấm thẻ chữ \"F\" giữa hai gương phẳng ghép góc 60°, Minh thấy vòng tròn gồm 5 ảnh rồi nói: \"Cả 5 ảnh này đều bị đảo ngược giống như soi trong một gương phẳng.\" Vì sao Minh nói chưa đúng?","en":"Placing a letter \"F\" card between two flat mirrors at 60°, Minh sees a ring of 5 images and says: \"All 5 images are flipped backwards just like in a single mirror.\" Why is Minh wrong?"},
          {"vi":"Ảnh phản xạ 2 lần (chẵn) hiện xuôi, chỉ ảnh phản xạ lẻ lần mới đảo","en":"Images formed by 2 reflections (even) appear unflipped; only odd-reflection images flip"},
          [{"vi":"Cả 5 ảnh đều hiện xuôi bình thường vì có tới hai gương phẳng ghép nhau","en":"All 5 images appear unflipped simply because two flat mirrors are joined","loi":{"vi":"Trong 5 ảnh đó, hai ảnh tạo trực tiếp từ 1 lần phản xạ ở từng gương có bị đảo không?","en":"Among the 5 images, are the two images made by just 1 reflection still flipped?"}},
            {"vi":"Góc 60° chỉ tạo được 3 ảnh chứ không thể tạo 5 ảnh","en":"A 60° angle makes only 3 images, not the 5 Minh sees","loi":{"vi":"Số ảnh của góc 60° đúng là 360° : 60° − 1 = 5; hãy xét quy tắc phản xạ chẵn và lẻ lần.","en":"60° indeed gives 360° ÷ 60° − 1 = 5 images; focus on the even-versus-odd reflection rule."}},
            {"vi":"Chỉ góc 90° mới có ảnh xuôi, còn góc 60° mọi ảnh đều đảo","en":"Only a 90° angle makes unflipped images, while 60° flips every image","loi":{"vi":"Quy tắc đảo hay không phụ thuộc vào góc 90° hay vào số lần phản xạ (chẵn hay lẻ) tạo ra ảnh đó?","en":"Does flipping depend on having 90° or on whether the image formed after an even or odd number of reflections?"}}],
          {"vi":"Trong vòng 5 ảnh của góc 60°, các ảnh tạo qua 1 lần hoặc 3 lần phản xạ (số lẻ) bị đảo, còn hai ảnh tạo qua 2 lần phản xạ (số chẵn) hiện xuôi không bị đảo.","en":"In the 5-image ring at 60°, images made by 1 or 3 reflections (odd) are flipped, while the two images made by 2 reflections (even) appear unflipped."}),
        q("p7-tb-cone-tt3", "p7-truck-blindspot", 2,
          {"vi":"Nhìn từ trên xuống một gương chiếu hậu phẳng (giả sử): ảnh ảo E' của mắt tài xế nằm cách mặt gương 60 cm, bản gương rộng 20 cm và vùng nhìn loe đều từ E'. Ở khoảng cách bao nhiêu tính từ E' thì bề rộng vùng nhìn thấy đạt đúng 180 cm?","en":"Viewed from above, the virtual image E' of a driver's eye sits 60 cm behind a 20 cm-wide flat side mirror, and the visible field widens evenly from E'. At what distance from E' is the visible field 180 cm wide?"},
          {"vi":"540 cm","en":"540 cm"},
          [{"vi":"480 cm","en":"480 cm","loi":{"vi":"Đó là khoảng cách tính từ mặt gương; đề hỏi khoảng cách tính từ ảnh ảo E' của mắt tài xế.","en":"That is the distance from the mirror surface; the question asks for the distance from E'."}},
            {"vi":"360 cm","en":"360 cm","loi":{"vi":"Hãy kiểm tra lại bề rộng 180 cm gấp mấy lần bề rộng 20 cm của mặt gương.","en":"Recheck how many times wider 180 cm is than the 20 cm mirror width."}},
            {"vi":"240 cm","en":"240 cm","loi":{"vi":"Vì vùng nhìn loe đều theo hai tia thẳng từ E', tỉ số bề rộng bằng tỉ số khoảng cách tính từ E'.","en":"Because the field spreads between straight rays from E', the width ratio equals the distance ratio from E'."}}],
          {"vi":"Bề rộng vùng nhìn 180 cm gấp bề rộng gương 180 : 20 = 9 lần. Do vùng nhìn loe đều từ E', khoảng cách từ E' tới chỗ đó cũng gấp 9 lần khoảng cách từ E' tới gương: 60 · 9 = 540 cm.","en":"A 180 cm field is 180 ÷ 20 = 9 times the 20 cm mirror width. Since the rays spread evenly from E', the distance from E' is also 9 times 60 cm: 60 · 9 = 540 cm."}),
        q("p7-tb-cone-tt4", "p7-truck-blindspot", 0,
          {"vi":"Hai xe tải P và Q có mắt tài xế ngồi cao bằng nhau và cách kính lái như nhau, chỉ khác thiết kế đầu xe như bảng. Vùng mù ngay trước đầu xe nào ngắn hơn và vì sao?","en":"Trucks P and Q have drivers seated at the same eye height and distance from the windshield, differing only in front design as shown. Which truck has a shorter blind spot right in front, and why?"},
          {"vi":"Xe P ngắn hơn vì tia nhìn chúc xuống chạm mặt đường gần đầu xe hơn","en":"Truck P is shorter because the downward line of sight hits the road closer"},
          [{"vi":"Xe Q ngắn hơn vì đầu xe dài đẩy vùng mù lùi ra sau cabin","en":"Truck Q is shorter because a long hood pushes the blind spot behind the cab","loi":{"vi":"Hãy tưởng tượng kẻ tia thẳng từ mắt tài xế lướt qua mép dưới kính và mũi đầu xe xuống mặt đường.","en":"Picture a straight line of sight from the driver's eye grazing the lower windshield and hood down to the road."}},
            {"vi":"Hai xe có vùng mù trước đầu bằng nhau vì mắt tài xế cao bằng nhau","en":"Both trucks have equal front blind spots because driver eye heights match","loi":{"vi":"Ngoài độ cao mắt tài xế, phần mép kính lái và mũi đầu xe có chắn bớt tia nhìn xuống dưới không?","en":"Besides eye height, do the windshield bottom and hood length block the downward line of sight?"}},
            {"vi":"Xe Q ngắn hơn vì mép kính cao giúp nhìn xa hơn phía trước","en":"Truck Q is shorter because a higher glass edge lets the driver see further ahead","loi":{"vi":"Nhìn xa hơn nghĩa là phần mặt đường sát ngay trước mũi xe bị che khuất rộng ra hay hẹp lại?","en":"If the lowest ray hits the road further away, does the hidden zone right in front grow larger or smaller?"}}],
          {"vi":"Mép dưới kính lái thấp và đầu xe ngắn của Xe P ít chắn tầm nhìn xuống dưới hơn, nên đường nhìn thấp nhất của tài xế chạm mặt đường gần đầu xe hơn. Vì thế vùng mù phía trước ngắn hơn.","en":"Truck P's lower windshield edge and shorter hood block less downward view, so the driver's line of sight meets the road closer to the front, shortening the blind spot."},
          {"loai":"bang","cot":[{"vi":"Xe tải","en":"Truck"},{"vi":"Mép kính","en":"Glass"},{"vi":"Đầu xe","en":"Hood"}],"hang":[[{"vi":"Xe P","en":"Truck P"},{"vi":"Thấp hơn","en":"Lower"},{"vi":"Ngắn hơn","en":"Shorter"}],[{"vi":"Xe Q","en":"Truck Q"},{"vi":"Cao hơn","en":"Higher"},{"vi":"Dài hơn","en":"Longer"}]],"alt":{"vi":"Bảng so sánh mép dưới kính lái và độ dài đầu xe của Xe P (thấp hơn, ngắn hơn) và Xe Q (cao hơn, dài hơn)","en":"Table comparing lower windshield edge and hood length of Truck P (lower, shorter) and Truck Q (higher, longer)"}}),
        q("p7-tb-safe-tt3", "p7-truck-blindspot", 3,
          {"vi":"Một xe tải lớn đang bật xi-nhan chuẩn bị rẽ phải tại ngã tư. Bảng mô tả bốn vị trí đứng chờ của người đi bộ. Vị trí nào an toàn để đứng chờ xe rẽ xong?","en":"A large truck signals to turn right at an intersection. The table describes four spots where a pedestrian might wait. Which spot is safe to wait until the truck finishes turning?"},
          {"vi":"Vị trí C vì trên vỉa hè xa tầm quét và thấy mặt tài xế","en":"Spot C, far on the pavement outside the turn path and seeing the driver"},
          [{"vi":"Vị trí A vì đứng sát hông phải sẽ thấy rõ bánh xe khi xe rẽ","en":"Spot A, because standing by the right side shows the wheels clearly","loi":{"vi":"Hông phải xe tải là vùng mù lớn và bánh sau quét sát vào lề khi xe rẽ phải.","en":"The right side of a truck is a large blind spot and rear wheels sweep inward during a right turn."}},
            {"vi":"Vị trí B vì đứng trước đầu xe thì tài xế nhìn thẳng sẽ thấy","en":"Spot B, because the driver looks straight out the windshield","loi":{"vi":"Hãy kiểm tra cột Thấy mặt tài xế: ngay sát đầu xe tải cao có vùng mù che khuất người thấp.","en":"Check the See face column: right in front of a tall truck sits a blind spot hiding shorter people."}},
            {"vi":"Vị trí D vì xe rẽ lên trước nên đứng sát đuôi luôn an toàn","en":"Spot D, because the truck is turning forward so close behind is always safe","loi":{"vi":"Ngay sát sau đuôi xe là vùng mù hoàn toàn của tài xế; hãy chọn nơi vừa xa xe vừa thấy được tài xế.","en":"Directly behind a truck is a total blind spot; pick a spot far from the vehicle where you see the driver."}}],
          {"vi":"Sát hông phải, sát đầu và sát đuôi xe tải đều nằm trong vùng mù nguy hiểm. Chỉ Vị trí C trên vỉa hè xa hẳn tầm rẽ và nhìn thấy mặt tài xế (trực tiếp hoặc trong gương) mới an toàn.","en":"Close to the right side, front, and rear of a truck are dangerous blind spots. Only Spot C—far back on the pavement and able to see the driver's face—is safe."},
          {"loai":"bang","cot":[{"vi":"Vị trí","en":"Spot"},{"vi":"Chỗ đứng","en":"Place"},{"vi":"Thấy mặt","en":"See face"}],"hang":[[{"vi":"Vị trí A","en":"Spot A"},{"vi":"Sát hông","en":"By side"},{"vi":"Không","en":"No"}],[{"vi":"Vị trí B","en":"Spot B"},{"vi":"Sát đầu","en":"In front"},{"vi":"Không","en":"No"}],[{"vi":"Vị trí C","en":"Spot C"},{"vi":"Vỉa hè xa","en":"Far kerb"},{"vi":"Có","en":"Yes"}],[{"vi":"Vị trí D","en":"Spot D"},{"vi":"Sát đuôi","en":"Behind"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng bốn vị trí đứng chờ cạnh xe tải sắp rẽ phải: A sát hông, B sát đầu, C trên vỉa hè xa thấy mặt tài xế, D sát đuôi","en":"Table of four waiting spots near a right-turning truck: A by side, B in front, C far on pavement seeing driver, D behind"}}),
        q("p7-tb-safe-tt4", "p7-truck-blindspot", 1,
          {"vi":"Long đội mũ màu cam sáng, đứng sát đuôi một xe tải sắp lùi và nói: \"Mũ mình nổi bật nên tài xế sẽ thấy.\" Long cần nhận ra điều gì?","en":"Long wears a bright orange hat and stands right behind a truck that is about to reverse. Long says: \"My hat stands out, so the driver will see me.\" What does Long need to realise?"},
          {"vi":"Màu sáng không giúp được gì trong vùng mù, phải ra xa xe ngay","en":"A bright colour does not help in a blind spot, so move well away now"},
          [{"vi":"Đứng yên một chỗ thì tài xế dễ nhận ra hơn là đi lại","en":"Standing still makes a person easier to notice than moving","loi":{"vi":"Nguy hiểm: xe sắp lùi về phía Long. Hãy nghĩ xem đường nhìn của tài xế có tới được chỗ sát đuôi xe không.","en":"This is dangerous because the truck is about to move towards Long. Can the driver's line of sight reach the spot right behind the truck?"}},
            {"vi":"Giơ tay thật cao và vẫy mạnh thì tài xế sẽ nhìn thấy","en":"Raising an arm high and waving hard will catch the driver's eye","loi":{"vi":"Nguy hiểm: thùng xe cao che hết phía sau. Hãy vẽ đường nhìn của tài xế qua gương rồi xem chỗ Long đứng.","en":"This is dangerous because the tall body hides everything behind it. Draw the driver's view in the mirrors and look at where Long is."}},
            {"vi":"Mũ sáng màu chỉ có ích vào ban đêm, ban ngày cần thêm áo sáng","en":"The bright hat only helps at night, and by day a bright shirt is needed too","loi":{"vi":"Hãy nghĩ xem điều quyết định là màu áo mũ hay là chỗ đứng.","en":"Think about what matters most here: the colour of the clothes or the place where Long stands."}}],
          {"vi":"Sát đuôi xe tải là vùng mù: thùng xe che hết đường nhìn của tài xế, nên mặc màu gì cũng không được thấy. Việc cần làm là ra xa xe ngay, đến chỗ nhìn thấy mặt tài xế.","en":"Right behind a truck is a blind spot. The body blocks the driver's view, so no colour can be seen there. Move well away at once, to a place where you can see the driver's face."}),
        q("p7-magnet-poles-tt3", "p7-magnet", 1,
          {"vi":"Có ba thanh kim loại giống hệt nhau A, B, C không ghi nhãn. Khi lần lượt đưa cực Bắc (N) của một thanh nam châm lại gần từng đầu của mỗi thanh, ta được bảng kết quả. Kết luận nào phân loại đúng cả ba thanh?","en":"Three identical unmarked metal bars A, B, and C are tested by bringing the North (N) pole of a bar magnet near each end, giving the table results. Which classification matches all three bars?"},
          {"vi":"A là nam châm, B là sắt thường, C là kim loại không bị hút","en":"A is a magnet, B is plain iron, C is a non-magnetic metal like aluminium"},
          [{"vi":"Cả A và B đều là nam châm, còn C là thanh sắt thường","en":"Both A and B are magnets, while C is plain iron","loi":{"vi":"Nếu Thanh B là nam châm thì một trong hai đầu của nó phải cùng tên với cực N và bị đẩy ra.","en":"If Bar B were a magnet, one of its two ends would match the N pole and be repelled."}},
            {"vi":"B là nam châm mạnh hơn A vì hai đầu đều hút N, C là đồng","en":"B is a stronger magnet than A since both ends attract N, and C is copper","loi":{"vi":"Một thanh nam châm có thể có cả hai đầu đều là cực Nam để hút cực N không?","en":"Can a bar magnet have both ends as South poles attracting the North pole?"}},
            {"vi":"A là nam châm, C là sắt thường, B là kim loại không bị hút","en":"A is a magnet, C is plain iron, B is a non-magnetic metal","loi":{"vi":"Hãy kiểm tra lại bảng: thanh sắt thường bị nam châm hút hay không bị nam châm hút?","en":"Recheck the table: is plain iron attracted by a magnet or not attracted at all?"}}],
          {"vi":"Chỉ nam châm mới đẩy được cực cùng tên nên A là nam châm. Thanh sắt thường bị nam châm hút ở cả hai đầu nên B là sắt thường. C không bị hút nên là kim loại như nhôm hoặc đồng.","en":"Only a magnet can repel a like pole, so A is a magnet. Plain iron is attracted at both ends, so B is iron. C shows no attraction, so it is a non-magnetic metal like aluminium or copper."},
          {"loai":"bang","cot":[{"vi":"Thanh","en":"Bar"},{"vi":"Đầu 1","en":"End 1"},{"vi":"Đầu 2","en":"End 2"}],"hang":[[{"vi":"Thanh A","en":"Bar A"},{"vi":"Hút","en":"Pulls"},{"vi":"Đẩy","en":"Pushes"}],[{"vi":"Thanh B","en":"Bar B"},{"vi":"Hút","en":"Pulls"},{"vi":"Hút","en":"Pulls"}],[{"vi":"Thanh C","en":"Bar C"},{"vi":"Không hút","en":"None"},{"vi":"Không hút","en":"None"}]],"alt":{"vi":"Bảng thử cực N với hai đầu ba thanh: Thanh A (hút, đẩy), Thanh B (hút, hút), Thanh C (không hút, không hút)","en":"Table testing N pole on both ends of three bars: Bar A (pulls, pushes), Bar B (pulls, pulls), Bar C (none, none)"}}),
        q("p7-magnet-poles-tt4", "p7-magnet", 3,
          {"vi":"Hai thanh P và Q trông giống hệt nhau, một thanh là nam châm, một thanh là sắt. Chạm đầu P vào giữa Q thì hút mạnh. Chạm đầu Q vào giữa P thì hầu như không hút. Kết luận nào đúng?","en":"Bars P and Q look exactly alike. One is a magnet and the other is iron. The end of P pulls strongly on the middle of Q. The end of Q hardly pulls on the middle of P. Which conclusion is right?"},
          {"vi":"P là nam châm, vì lực từ ở giữa nam châm rất yếu","en":"P is the magnet, as a magnet pulls very weakly at its middle"},
          [{"vi":"Q là nam châm, vì giữa thanh Q hút được đầu P","en":"Q is the magnet, as its middle can pull the end of P","loi":{"vi":"Hãy nhớ lại hình mạt sắt quanh một thanh nam châm: mạt sắt bám dày ở đâu, thưa ở đâu?","en":"Recall the iron filings around a bar magnet. Where are they thick and where are they thin?"}},
            {"vi":"Cả hai đều có thể là nam châm, vì có một lần hút mạnh","en":"Either one could be the magnet, as they pulled strongly only once","loi":{"vi":"Hãy giả sử Q là nam châm rồi đoán kết quả hai lần chạm, so với điều đề kể.","en":"Suppose Q is the magnet. Predict both tests, then compare with what happened."}},
            {"vi":"P là nam châm, vì sắt không bao giờ hút được nam châm","en":"P is the magnet, as iron and a magnet never pull each other","loi":{"vi":"Đúng thanh rồi, nhưng hãy xét lại lí do: đầu P vừa hút mạnh thanh nào?","en":"Right bar, but check the reason. Which bar did the end of P just pull strongly?"}}],
          {"vi":"Nam châm thẳng hút mạnh nhất ở hai đầu và rất yếu ở giữa. Đầu P hút mạnh được thanh sắt Q ở bất cứ chỗ nào, còn đầu Q chạm vào giữa P là chỗ yếu nhất nên hầu như không hút. Vậy P là nam châm.","en":"A bar magnet pulls hardest at its two ends and very weakly at its middle. The end of P can pull the iron bar Q anywhere, but the end of Q touched the middle of P, its weakest place. So P is the magnet."}),
        q("p7-magnet-field-tt3", "p7-magnet", 0,
          {"vi":"Một thanh nam châm thẳng bị mờ hết chữ đặt nằm ngang trên bàn gỗ. Đặt một la bàn nhỏ ngay phía trên chính giữa thanh (bỏ qua từ trường Trái Đất), thấy đầu cực Bắc (N) của kim la bàn chỉ sang phải. Đầu nào của thanh nam châm là cực Bắc (N)?","en":"An unmarked bar magnet lies horizontally on a wooden table. Placing a small compass directly above its middle (ignoring Earth's field), the North (N) end of the needle points to the right. Which end of the bar magnet is its North (N) pole?"},
          {"vi":"Đầu bên trái là cực Bắc (N), đầu bên phải là cực Nam (S)","en":"The left end is North (N) and the right end is South (S)"},
          [{"vi":"Đầu bên phải là cực Bắc (N), đầu bên trái là cực Nam (S)","en":"The right end is North (N) and the left end is South (S)","loi":{"vi":"Bên ngoài thanh nam châm, đường sức từ đi ra từ cực nào và đi vào cực nào?","en":"Outside a bar magnet, which pole do magnetic field lines leave and which pole do they enter?"}},
            {"vi":"Cả hai đầu thanh nam châm đều là cực Nam (S) nên kim chỉ sang phải","en":"Both ends of the bar magnet are South (S), making the needle point right","loi":{"vi":"Mỗi thanh nam châm luôn có đủ hai cực từ nào ở hai đầu?","en":"Which two magnetic poles does every bar magnet always have at its ends?"}},
            {"vi":"Không xác định được vì ở chính giữa thanh nam châm không có đường sức từ","en":"Cannot be determined because no field lines pass above the middle","loi":{"vi":"Đường sức từ nối vòng từ đầu cực này sang đầu cực kia bên ngoài thanh, nên ngay phía trên giữa thanh có đường sức không?","en":"Field lines loop outside the magnet from one pole to the other, so do they pass above its middle?"}}],
          {"vi":"Bên ngoài thanh nam châm, đường sức từ có chiều đi ra từ cực Bắc (N) và đi vào cực Nam (S). Đầu N của kim la bàn chỉ sang phải tức đường sức đi từ trái sang phải, nên đầu trái là N và đầu phải là S.","en":"Outside a bar magnet, field lines run from North (N) to South (S). Because the compass N end points right, the field runs left to right, so the left end is N and the right end is S."}),
        q("p7-magnet-field-tt4", "p7-magnet", 2,
          {"vi":"Hà đặt la bàn ở bốn chỗ trên sân trường rồi đo góc giữa đầu N của kim và vạch sơn thẳng trên sân, như bảng (giả sử). Kết luận nào hợp lí nhất?","en":"Ha places a compass at four spots in the school yard and measures the angle between the N end of the needle and a straight painted line, as shown. Which conclusion makes the most sense?"},
          {"vi":"Số đo cạnh cửa sắt không đáng tin, vì sắt làm lệch kim","en":"The reading by the iron gate is unreliable, as iron pulls the needle off"},
          [{"vi":"Hướng Bắc ở cạnh cửa sắt khác hướng Bắc ở ba chỗ kia","en":"North by the iron gate is a different direction from the other spots","loi":{"vi":"Bốn chỗ cùng nằm trong một sân. Hãy nghĩ xem hướng Bắc đổi, hay chỉ kim la bàn bị ảnh hưởng.","en":"All four spots are in one yard. Did North change, or was only the needle affected?"}},
            {"vi":"La bàn đã hỏng, vì bốn số đo không bằng nhau","en":"The compass is broken, as the four readings are not equal","loi":{"vi":"Hãy so các số đo với nhau xem mấy số giống nhau, rồi nhìn xem chỗ đo có gì đặc biệt.","en":"Compare the readings. How many agree? Then look at what is special about each spot."}},
            {"vi":"Lấy trung bình bốn số đo sẽ được hướng Bắc đúng nhất","en":"The average of the four readings gives the most accurate North","loi":{"vi":"Hãy thử tính trung bình rồi so với ba số đo giống nhau. Một số đo bị nhiễu có nên tính vào không?","en":"Work out the average and compare it with the three equal readings. Should a disturbed reading be included?"}}],
          {"vi":"Ba chỗ xa đồ sắt đều cho 20°, chỉ chỗ cạnh cửa sắt cho 55°. Sắt làm thay đổi từ trường quanh kim nên kim lệch đi. Muốn tìm hướng Bắc, dùng số đo ở chỗ xa sắt và nam châm.","en":"The three spots away from iron all give 20°. Only the spot by the iron gate gives 55°. Iron changes the magnetic field around the needle and turns it. To find North, use readings taken far from iron and magnets."},
          {"loai":"bang","cot":[{"vi":"Chỗ đặt","en":"Spot"},{"vi":"Góc đo được","en":"Angle"}],"hang":[[{"vi":"Giữa bãi cỏ","en":"Lawn"},{"vi":"20°","en":"20°"}],[{"vi":"Bàn gỗ","en":"Wooden table"},{"vi":"20°","en":"20°"}],[{"vi":"Cạnh cửa sắt","en":"By iron gate"},{"vi":"55°","en":"55°"}],[{"vi":"Dưới gốc cây","en":"Under a tree"},{"vi":"20°","en":"20°"}]],"alt":{"vi":"Bảng góc đo: giữa bãi cỏ 20°, bàn gỗ 20°, cạnh cửa sắt 55°, dưới gốc cây 20°.","en":"Angles: lawn 20°, wooden table 20°, by the iron gate 55°, under a tree 20°."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { vatly7: KL.vatly7HaiBuoc2Drills };
})(typeof window === 'undefined' ? globalThis : window);

/* Bộ luyện Hoá học 6 hai bước, phần 1: 16 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài c6-* của app.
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu cần nghĩ hai bước: nghĩ ngược từ kết quả, hoặc chọn cách hợp mọi điều kiện.', en: 'Two questions per skill that take two steps: think backwards, or pick what meets every condition.' };

  KL.hoahoc6HaiBuoc1Drills = [
    {
      id: "hoahoc6-hb-chat-vat-lieu", title: {"vi":"Hoá học 6 · Hai bước: chất, thể và vật liệu","en":"Chemistry 6 · Two steps: substances, states and materials"}, goal: GOAL,
      levels: [
        lv("c6-sb-objects", "Vật thể tự nhiên, nhân tạo, vật sống, vật không sống và chất", "Natural and man-made objects, living things and substances"),
        lv("c6-sb-props", "Phân biệt tính chất vật lí và tính chất hoá học", "Telling physical from chemical properties"),
        lv("c6-st-props", "Đặc điểm ba thể rắn, lỏng, khí và tính nén được", "Properties of solids, liquids and gases"),
        lv("c6-st-change", "Nóng chảy, đông đặc, bay hơi, sôi và ngưng tụ", "Melting, freezing, evaporation, boiling and condensation"),
        lv("c6-st-apply", "Giải thích hiện tượng chuyển thể trong đời sống và tạo mây", "Explaining state changes in daily life and cloud formation"),
        lv("c6-mt-materials", "Tính chất và cách dùng vật liệu", "Properties and uses of materials"),
        lv("c6-mt-raw", "Nguyên liệu và khai thác bền vững", "Raw materials and sustainable use")
      ],
      questions: [
        q("c6-sb-objects-tt3", "c6-substances", 1,
          {"vi":"Vật thể X hút nước và chất khoáng, lớn dần theo thời gian, kết hạt tạo cây non mới và chứa cả nước, chất xơ lẫn tinh bột. X thuộc nhóm nào?","en":"Object X absorbs water and minerals, grows over time, produces seeds for new plants, and contains water, fibre, and starch. Which group does X belong to?"},
          {"vi":"Vật thể tự nhiên, vật sống, gồm nhiều chất","en":"Natural object, living thing, made of many substances"},
          [{"vi":"Vật thể tự nhiên, vật không sống, gồm nhiều chất","en":"Natural object, non-living thing, made of many substances","loi":{"vi":"Hãy đối chiếu các dấu hiệu trao đổi chất, lớn lên và sinh sản của X với tiêu chí nhận biết vật sống.","en":"Compare X's traits of taking in nutrients, growing, and reproducing with the signs of a living thing."}},
            {"vi":"Vật thể nhân tạo, vật sống, gồm nhiều chất","en":"Man-made object, living thing, made of many substances","loi":{"vi":"Một loài cây tự nảy mầm và kết hạt có phải đồ vật do con người chế tạo ra không?","en":"Is a plant that grows and produces seeds an object manufactured by humans?"}},
            {"vi":"Vật thể tự nhiên, vật sống, chỉ gồm một chất","en":"Natural object, living thing, made of one substance","loi":{"vi":"Hãy đếm lại xem đề bài đã liệt kê mấy chất khác nhau có trong thân của X.","en":"Count how many different substances the question listed inside X."}}],
          {"vi":"X là thực vật nên có sẵn trong tự nhiên (vật thể tự nhiên), có trao đổi chất, lớn lên và sinh sản (vật sống), đồng thời chứa nhiều chất (nước, chất xơ, tinh bột).","en":"X is a plant, so it is a natural object, a living thing (grows and reproduces), and made of multiple substances (water, fibre, starch)."}),
        q("c6-sb-objects-tt4", "c6-substances", 3,
          {"vi":"Bảng phân loại bốn món đồ quen thuộc. Món nào vừa là vật thể nhân tạo, vừa được tạo nên từ nhiều chất khác nhau?","en":"The table classifies four familiar items. Which item is both man-made and composed of more than one substance?"},
          {"vi":"Món 3","en":"Item 3"},
          [{"vi":"Món 1","en":"Item 1","loi":{"vi":"Hãy kiểm tra cả hai yêu cầu của đề bài với món này: nguồn gốc tạo ra và số lượng chất.","en":"Check both requirements of the question against this item: its origin and number of substances."}},
            {"vi":"Món 2","en":"Item 2","loi":{"vi":"Món này do con người làm ra, nhưng hãy kiểm tra xem nó gồm một chất hay nhiều chất.","en":"This item is man-made, but check whether it is made of one substance or several."}},
            {"vi":"Món 4","en":"Item 4","loi":{"vi":"Món này có nhiều chất, nhưng nó là vật thể có sẵn trong tự nhiên hay do người làm?","en":"This item contains many substances, but is it natural or man-made?"}}],
          {"vi":"Món 1 và Món 4 là vật thể tự nhiên; Món 2 chỉ gồm một chất. Chỉ Món 3 (như chiếc bút chì gồm gỗ, than chì, sơn) vừa là vật thể nhân tạo vừa gồm nhiều chất.","en":"Items 1 and 4 are natural; Item 2 has only one substance. Only Item 3 (like a pencil made of wood, graphite, and paint) is both man-made and made of many substances."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Item"},{"vi":"Nguồn","en":"Origin"},{"vi":"Số chất","en":"Made of"}],"hang":[["1",{"vi":"Tự nhiên","en":"Natural"},{"vi":"Một chất","en":"One"}],["2",{"vi":"Nhân tạo","en":"Man-made"},{"vi":"Một chất","en":"One"}],["3",{"vi":"Nhân tạo","en":"Man-made"},{"vi":"Nhiều","en":"Many"}],["4",{"vi":"Tự nhiên","en":"Natural"},{"vi":"Nhiều","en":"Many"}]],"alt":{"vi":"Bảng bốn món theo nguồn gốc và số chất: Món 1 tự nhiên một chất, Món 2 nhân tạo một chất, Món 3 nhân tạo nhiều chất, Món 4 tự nhiên nhiều chất.","en":"Table of four items by origin and substances: Item 1 natural/one, Item 2 man-made/one, Item 3 man-made/many, Item 4 natural/many."}}),
        q("c6-sb-props-tt3", "c6-substances", 0,
          {"vi":"Khi nướng lát bánh mì trắng, mặt bánh chuyển sang nâu vàng, có mùi thơm mới và khi để nguội không quay lại thành ruột bánh trắng mềm như cũ. Điều gì chứng tỏ đây là biến đổi hoá học?","en":"When a slice of white bread is toasted, its surface turns golden brown with a new aroma and does not turn back into soft white bread when cooled. What proves this is a chemical change?"},
          {"vi":"Đã có chất mới tạo thành khác hẳn chất ban đầu","en":"New substances have formed that differ from the original bread"},
          [{"vi":"Lát bánh mì chỉ nóng lên rồi nguội đi sau khi nướng","en":"The bread simply warmed up and cooled down after toasting","loi":{"vi":"Nếu chỉ nóng lên rồi nguội đi như chiếc thìa nhôm thì mùi vị và màu mặt bánh có đổi hẳn không?","en":"If it only warmed and cooled like a metal spoon, would its colour and aroma change permanently?"}},
            {"vi":"Lát bánh mì chỉ mất bớt nước nên cứng và giòn hơn trước","en":"The bread merely lost water so it became harder and crisper","loi":{"vi":"Chỉ làm bay hơi nước có tạo ra lớp vỏ nâu vàng và mùi thơm mới không?","en":"Does evapourating water alone create a brown crust and a completely new aroma?"}},
            {"vi":"Bất kì sự thay đổi màu sắc nào cũng đều là biến đổi hoá học","en":"Every colour change is automatically a chemical change","loi":{"vi":"Hãy nhớ lại ví dụ pha màu thực phẩm vào nước lọc: đổi màu có luôn đồng nghĩa với tạo chất mới không?","en":"Recall mixing food colouring into water: does a colour change always mean a new substance formed?"}}],
          {"vi":"Dấu hiệu quyết định của biến đổi hoá học là tạo ra chất mới. Mặt bánh mì nướng chuyển nâu, có mùi và vị mới, không trở lại như bánh cũ cho thấy chất mới đã hình thành.","en":"A chemical change is confirmed when new substances form. The brown crust, new aroma, and inability to revert to raw dough show new substances formed."}),
        q("c6-sb-props-tt4", "c6-substances", 2,
          {"vi":"Thấy mẩu sáp nến trắng đục nóng chảy thành chất lỏng trong suốt, Chi nói: “Sáp đã đổi cả thể lẫn vẻ ngoài nên chắc chắn là biến đổi hoá học.” Nhận xét nào đúng?","en":"Seeing opaque white candle wax melt into a clear liquid, Chi says: \"The wax changed both state and appearance, so it must be a chemical change.\" Which statement is correct?"},
          {"vi":"Chi sai, vì khi nguội sáp đông lại vẫn là chất sáp cũ","en":"Chi is wrong, as cooled wax solidifies back into the same wax"},
          [{"vi":"Chi đúng, vì chất lỏng trong suốt là một chất mới khác sáp rắn","en":"Chi is right, because the clear liquid is a new substance","loi":{"vi":"Nếu để sáp lỏng nguội đi trên đĩa, ta thu được chất gì so với mẩu sáp ban đầu?","en":"If the liquid wax cools on a dish, how does the solid compare with the original wax?"}},
            {"vi":"Chi đúng, vì mọi quá trình cần nhiệt độ cao đều là biến đổi hoá học","en":"Chi is right, because every process involving heat is a chemical change","loi":{"vi":"Hãy thử nhớ lại nước đá nóng chảy hay nước đun sôi có tạo ra chất khác không phải nước không.","en":"Think about ice melting or water boiling: do they produce a substance other than water?"}},
            {"vi":"Chi sai, vì biến đổi hoá học chỉ xảy ra khi có khí bay lên","en":"Chi is wrong, because chemical changes only happen when gas is released","loi":{"vi":"Đinh sắt bị gỉ hay lát táo bị thâm nâu có cần sủi bọt khí mới là biến đổi hoá học không?","en":"Do rusting iron or browning apple slices need gas bubbles to count as chemical changes?"}}],
          {"vi":"Sáp nến nóng chảy chỉ là sự chuyển thể từ rắn sang lỏng, không tạo ra chất mới; khi nguội sáp lại đông đặc thành chất sáp ban đầu. Đó không phải biến đổi hoá học nên Chi nói sai.","en":"Melting wax is only a state change from solid to liquid with no new substance; it solidifies back into the same wax on cooling. Chi is wrong."}),
        q("c6-st-props-tt3", "c6-states", 2,
          {"vi":"Một khối chất X hình lập phương đặt từ hộp nhỏ sang đĩa rộng vẫn giữ nguyên hình khối lập phương, không chảy tràn và rất khó ép gọn lại. Các hạt của chất X sắp xếp và chuyển động thế nào?","en":"A cube of substance X moved from a small box to a wide dish keeps its exact cube shape, does not flow, and is very hard to compress. How are the particles of X arranged and moving?"},
          {"vi":"Xếp khít, trật tự và chỉ rung quanh chỗ cố định","en":"Packed tightly in order and vibrating around fixed spots"},
          [{"vi":"Ở gần nhau nhưng trượt lên nhau và đổi chỗ dần","en":"Close together while sliding past one another","loi":{"vi":"Nếu các hạt trượt lên nhau được thì khi đặt sang đĩa rộng, chất X sẽ giữ hình khối hay chảy tràn?","en":"If particles could slide past one another, would X keep its cube shape or spread across the dish?"}},
            {"vi":"Ở rất xa nhau và bay tự do ra khắp không gian","en":"Very far apart and flying freely everywhere","loi":{"vi":"Các hạt ở rất xa nhau là mô hình của thể nào, dễ nén hay rất khó nén?","en":"Which state has particles very far apart, and is it easy or hard to compress?"}},
            {"vi":"Đứng yên tuyệt đối, không hề có chút rung động nào","en":"Completely motionless with zero vibration at all","loi":{"vi":"Hãy kiểm tra lại mô hình hạt ở thể rắn: các hạt đứng im hoàn toàn hay vẫn rung tại chỗ?","en":"Check the particle model for solids: are particles completely still or vibrating in place?"}}],
          {"vi":"Giữ nguyên hình dạng, không tự chảy và rất khó nén là đặc điểm của thể rắn. Trong chất rắn, các hạt xếp khít, trật tự và chỉ rung quanh vị trí cố định.","en":"Keeping a fixed shape, not flowing, and resisting compression identify a solid. Solid particles are tightly packed in order and vibrate in fixed positions."}),
        q("c6-st-props-tt4", "c6-states", 0,
          {"vi":"Khoa nói: “Nước đá cứng, nước lỏng chảy được và hơi nước bay khắp phòng đều gồm cùng một loại hạt nước, chỉ khác cách các hạt xếp và chuyển động.” Nhận xét nào đúng?","en":"Khoa says: \"Hard ice, flowing liquid water, and invisible water vapour are all made of the same kind of water particles, differing only in how they are arranged and move.\" Which statement is correct?"},
          {"vi":"Khoa đúng, vì chuyển thể không làm thay đổi bản thân các hạt","en":"Khoa is right, because changing state does not change the particles themselves"},
          [{"vi":"Khoa sai, vì hạt nước đá phải cứng và lạnh hơn hạt nước lỏng","en":"Khoa is wrong, because ice particles must be harder than liquid ones","loi":{"vi":"Tính cứng của cục đá đến từ việc từng hạt trở nên cứng hơn hay từ cách các hạt xếp khít cố định?","en":"Does ice's hardness come from harder individual particles or from particles being tightly locked in place?"}},
            {"vi":"Khoa sai, vì khi hoá hơi các hạt nước nở to ra nhiều lần","en":"Khoa is wrong, because water particles swell much larger when evapourating","loi":{"vi":"Khi nước thành hơi và chiếm thể tích lớn hơn, bản thân mỗi hạt to ra hay khoảng cách giữa các hạt rộng ra?","en":"When water becomes vapour and expands, do the particles grow bigger or move further apart?"}},
            {"vi":"Khoa sai, vì hơi nước không còn gồm các hạt nước như nước lỏng","en":"Khoa is wrong, because water vapour no longer contains water particles","loi":{"vi":"Khi hơi nước gặp tấm kính lạnh, nó ngưng tụ lại thành chất gì?","en":"When water vapour meets a cold glass plate, what substance condenses on it?"}}],
          {"vi":"Khi nước chuyển giữa ba thể rắn, lỏng và khí, bản thân các hạt nước không thay đổi; chỉ khoảng cách, cách sắp xếp và mức độ chuyển động của chúng đổi khác. Khoa nói đúng.","en":"Across solid, liquid, and gas states, water particles stay identical; only their spacing, arrangement, and movement change. Khoa is right."}),
        q("c6-st-change-tt3", "c6-states", 3,
          {"vi":"Hai ống kín đựng cùng một chất rắn X, mỗi ống ngâm trong một cốc nước có nhiệt độ như hình. Lúc lâu sau, X ở cốc 1 vẫn rắn, X ở cốc 2 đã chảy lỏng. Nhiệt độ nóng chảy của X có thể là bao nhiêu?","en":"Two sealed tubes hold the same solid X. Each stands in a cup of water at the temperature shown. Much later, X in cup 1 is still solid and X in cup 2 is liquid. What could the melting point of X be?"},
          {"vi":"36 °C","en":"36 °C"},
          [{"vi":"20 °C","en":"20 °C","loi":{"vi":"Thử hình dung chất nóng chảy ở 20 °C mà ngâm trong cốc 1 thì sẽ thế nào.","en":"Imagine a substance that melts at 20 °C standing in cup 1. What would happen?"}},
            {"vi":"48 °C","en":"48 °C","loi":{"vi":"Thử hỏi: nước trong cốc 2 đã đủ nóng để làm chảy chất này chưa?","en":"Is the water in cup 2 hot enough to melt a substance like this?"}},
            {"vi":"0 °C","en":"0 °C","loi":{"vi":"Đó là nhiệt độ nóng chảy của nước đá. Thử xem ở cốc 1 nước đá sẽ còn rắn không.","en":"That is the melting point of ice. Would ice stay solid in cup 1?"}}],
          {"vi":"Ở 26 °C, X vẫn rắn nên X nóng chảy ở nhiệt độ cao hơn 26 °C. Ở 44 °C, X đã lỏng nên nhiệt độ nóng chảy thấp hơn 44 °C. Chỉ 36 °C nằm giữa hai mốc đó.","en":"At 26 °C, X is still solid, so it melts above 26 °C. At 44 °C, X is liquid, so it melts below 44 °C. Only 36 °C lies between them."},
          {"loai":"nhiet-ke","cot":[{"do":26,"nhan":{"vi":"Cốc 1","en":"Cup 1"}},{"do":44,"nhan":{"vi":"Cốc 2","en":"Cup 2"}}],"alt":{"vi":"Hai nhiệt kế: cốc 1 chỉ 26 °C, cốc 2 chỉ 44 °C.","en":"Two thermometers: cup 1 reads 26 °C, cup 2 reads 44 °C."}}),
        q("c6-st-change-tt4", "c6-states", 1,
          {"vi":"Bảng ghi nhiệt độ nóng chảy và sôi của bốn chất tinh khiết ở áp suất thường (giả sử). Chất nào ở 10 °C là chất rắn, nhưng khi làm ấm lên 50 °C thì ở thể lỏng?","en":"The table lists melting and boiling points of four pure substances at normal pressure. Which substance is solid at 10 °C, yet liquid when warmed to 50 °C?"},
          {"vi":"Chất Q","en":"Substance Q"},
          [{"vi":"Chất P","en":"Substance P","loi":{"vi":"Hãy so sánh mốc 10 °C với nhiệt độ nóng chảy −10 °C để xem chất này đã chảy lỏng từ trước chưa.","en":"Compare 10 °C with the −10 °C melting point to see if this substance has already melted."}},
            {"vi":"Chất R","en":"Substance R","loi":{"vi":"Ở 50 °C, nhiệt độ đã vượt qua nhiệt độ nóng chảy của chất này chưa?","en":"At 50 °C, has the temperature reached this substance's melting point yet?"}},
            {"vi":"Chất S","en":"Substance S","loi":{"vi":"Chất này rắn ở 10 °C, nhưng khi lên tới 50 °C thì nhiệt độ đã vượt qua nhiệt độ sôi chưa?","en":"This substance is solid at 10 °C, but by 50 °C has it already passed its boiling point?"}}],
          {"vi":"Muốn rắn ở 10 °C thì nhiệt độ nóng chảy phải lớn hơn 10 °C (loại P). Muốn lỏng ở 50 °C thì nóng chảy dưới 50 °C (loại R) và sôi trên 50 °C (loại S). Chỉ Chất Q thoả cả hai.","en":"Solid at 10 °C requires melting above 10 °C (rules out P). Liquid at 50 °C requires melting below 50 °C (rules out R) and boiling above 50 °C (rules out S). Only Q fits."},
          {"loai":"bang","cot":[{"vi":"Chất","en":"Subst."},{"vi":"Chảy","en":"Melt"},{"vi":"Sôi","en":"Boil"}],"hang":[["P","−10 °C","65 °C"],["Q","22 °C","95 °C"],["R","60 °C","140 °C"],["S","15 °C","42 °C"]],"alt":{"vi":"Bảng nhiệt độ nóng chảy và sôi: P (−10 °C, 65 °C), Q (22 °C, 95 °C), R (60 °C, 140 °C), S (15 °C, 42 °C).","en":"Table of melting and boiling points: P (−10 °C, 65 °C), Q (22 °C, 95 °C), R (60 °C, 140 °C), S (15 °C, 42 °C)."}}),
        q("c6-st-apply-tt3", "c6-states", 1,
          {"vi":"Rót cùng 150 mL nước vào một đĩa rộng và một cốc cao miệng hẹp, đặt cạnh nhau trên cùng mặt bàn trong nhà (giả sử). Sau 2 ngày, đĩa đã cạn sạch trong khi cốc vẫn còn hơn nửa lượng nước. Điều này cho thấy yếu tố nào đã làm tăng tốc độ bay hơi?","en":"Two containers each hold 150 mL of water side by side on an indoor table: a wide dish and a tall narrow cup. After 2 days, the dish is dry while the cup is still over half full. Which factor sped up evapouration?"},
          {"vi":"Diện tích mặt thoáng của nước rộng hơn","en":"The wider exposed surface area of the water"},
          [{"vi":"Nhiệt độ trong đĩa nóng tới 100 °C nên nước sôi nhanh","en":"Water in the dish reached 100 °C and boiled away","loi":{"vi":"Cả đĩa và cốc đều đặt cạnh nhau trên bàn trong nhà; nước có cần sôi tới 100 °C mới bay hơi không?","en":"Both sit side by side indoors; does water need to boil at 100 °C in order to evapourate?"}},
            {"vi":"Gió thổi vào đĩa mạnh hơn nhiều so với cốc đặt ngay sát bên","en":"Much stronger wind blew on the dish than the cup right beside it","loi":{"vi":"Đĩa và cốc đặt ngay cạnh nhau trong nhà thì điều kiện nhiệt độ và gió khác nhau hay giống nhau?","en":"Since the dish and cup sit right next to each other indoors, are temperature and wind the same?"}},
            {"vi":"Nước trong đĩa ít hơn nước trong cốc ngay từ lúc rót ban đầu","en":"The dish started with less water than the cup","loi":{"vi":"Hãy đọc lại lượng nước ban đầu đã rót vào cả đĩa và cốc trong đề bài.","en":"Reread the starting amount of water poured into both containers in the question."}}],
          {"vi":"Hai vật chứa cùng 150 mL nước ở cùng nơi (cùng nhiệt độ, cùng gió), chỉ khác độ rộng mặt thoáng. Đĩa có mặt thoáng rộng hơn nhiều nên nước bay hơi nhanh hơn hẳn.","en":"Both held 150 mL of water under identical room temperature and airflow, differing only in surface area. The wider surface let the dish evapourate much faster."}),
        q("c6-st-apply-tt4", "c6-states", 3,
          {"vi":"Dương vẽ sơ đồ ba bước giải thích sự tạo thành mây trên bầu trời như hình. Dương bắt đầu sai ở bước nào?","en":"Duong draws a three-step chart explaining how clouds form in the sky. At which step does Duong first go wrong?"},
          {"vi":"Sai ở Bước 2","en":"Wrong at Step 2"},
          [{"vi":"Sai ở Bước 1","en":"Wrong at Step 1","loi":{"vi":"Nước từ sông, hồ, biển chuyển từ thể lỏng sang thể hơi gọi là quá trình gì?","en":"What is the process of liquid water from rivers and lakes turning into vapour called?"}},
            {"vi":"Sai ở Bước 3","en":"Wrong at Step 3","loi":{"vi":"Đám mây trên cao gồm những giọt nước li ti tụ lại với nhau; hãy rà lại tên sự chuyển thể trước đó.","en":"Clouds are made of tiny water droplets gathering together; recheck the state-change name right before that."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Hãy kiểm tra lại tên gọi của sự chuyển từ thể hơi sang thể lỏng khi gặp không khí lạnh.","en":"Recheck the name for changing from vapour to liquid when meeting cold air."}}],
          {"vi":"Nóng chảy là chuyển từ rắn sang lỏng. Khi hơi nước bay lên cao gặp không khí lạnh và chuyển thành những giọt nước li ti, quá trình đó là sự ngưng tụ, không phải nóng chảy.","en":"Melting is solid to liquid. When rising water vapour cools into tiny droplets, the process is condensation, not melting."},
          {"loai":"day","o":[{"vi":"B1: Nước sông hồ bay hơi lên","en":"S1: River water evapourates upward"},{"vi":"B2: Hơi gặp lạnh nóng chảy ra","en":"S2: Cool vapour melts into drops"},{"vi":"B3: Giọt nước nhỏ tụ thành mây","en":"S3: Tiny drops gather into clouds"}],"alt":{"vi":"Dãy ba bước tạo mây của Dương: nước bay hơi lên, hơi gặp lạnh nóng chảy ra, giọt nhỏ tụ thành mây.","en":"Three-step box of cloud formation by Duong: water evapourates, cool vapour melts, tiny drops gather into clouds."}}),
        q("c6-mt-materials-tt3", "c6-materials", 0,
          {"vi":"Chiếc ghế để ngoài hiên hay bị mưa hắt. Sau vài tháng, chân ghế nổi lớp màu nâu xốp, sờ vào rơi vụn, nhưng ghế chưa bao giờ bị gãy hay bị cháy. Vật liệu làm chân ghế chưa hợp ở điểm nào?","en":"A chair stands on a porch where rain often blows in. After a few months its legs have a crumbly brown layer, but the chair has never broken or burned. In what way is the material of the legs unsuitable?"},
          {"vi":"Dễ bị gỉ khi gặp nước","en":"It rusts easily when wet"},
          [{"vi":"Mềm quá, không đỡ nổi người","en":"It is too soft to hold a person","loi":{"vi":"Thử đọc lại xem chiếc ghế đã gãy lần nào chưa.","en":"Read again: has the chair ever broken?"}},
            {"vi":"Dẫn nhiệt kém nên nắng làm hỏng","en":"It conducts heat poorly, so the sun ruins it","loi":{"vi":"Thử nghĩ lớp nâu xốp này hay gặp trên đồ vật nào ở nơi ẩm ướt.","en":"Where else have you seen a crumbly brown layer in a damp place?"}},
            {"vi":"Dễ cháy khi để ngoài hiên","en":"It catches fire easily on a porch","loi":{"vi":"Vết cháy có màu gì? Thử so với lớp màu nâu xốp ở chân ghế.","en":"What colour is a burn mark? Compare it with the crumbly brown layer."}}],
          {"vi":"Lớp nâu xốp là gỉ sắt. Sắt dễ gỉ khi gặp nước và không khí. Chỗ hay bị mưa hắt nên dùng nhựa, thép không gỉ, hoặc sơn kín chân ghế.","en":"The crumbly brown layer is rust. Iron rusts easily in water and air. For a rainy spot, use plastic or stainless steel, or paint the legs."}),
        q("c6-mt-materials-tt4", "c6-materials", 2,
          {"vi":"Bảng so sánh bốn vật liệu để làm tay cầm cho ấm đun nước (giả sử). Muốn tay cầm vừa hạn chế bỏng tay khi ấm nóng, vừa khó vỡ nếu lỡ va chạm thì nên chọn vật liệu nào?","en":"The table compares four materials for a kettle handle. To avoid burning hands when hot while resisting breakage if bumped, which material should be chosen?"},
          {"vi":"Loại 3","en":"Type 3"},
          [{"vi":"Loại 1","en":"Type 1","loi":{"vi":"Nếu tay cầm dẫn nhiệt rất tốt thì nhiệt từ nước nóng truyền ra tay sẽ nhanh hay chậm?","en":"If the handle conducts heat very well, will heat reach your hand quickly or slowly?"}},
            {"vi":"Loại 2","en":"Type 2","loi":{"vi":"Vật liệu này chống nóng tốt, nhưng hãy kiểm tra lại yêu cầu thứ hai khi ấm bị va chạm.","en":"This material resists heat well, but check the second requirement if the kettle gets bumped."}},
            {"vi":"Loại 4","en":"Type 4","loi":{"vi":"Hãy kiểm tra lại cả hai tính chất của vật liệu này xem có đạt điều kiện nào không.","en":"Check both properties of this material to see if it meets either requirement."}}],
          {"vi":"Tay cầm ấm cần dẫn nhiệt kém để không làm bỏng tay (loại 1 và 4) và cần khó vỡ khi va chạm (loại 2). Chỉ Loại 3 đáp ứng đủ cả hai yêu cầu.","en":"A kettle handle needs low heat conduction to prevent burns (rules out 1 and 4) and toughness against impact (rules out 2). Only Type 3 meets both."},
          {"loai":"bang","cot":[{"vi":"Loại","en":"Type"},{"vi":"Dẫn nhiệt","en":"Heat cond"},{"vi":"Va chạm","en":"Impact"}],"hang":[["1",{"vi":"Rất tốt","en":"High"},{"vi":"Khó vỡ","en":"Tough"}],["2",{"vi":"Rất kém","en":"Low"},{"vi":"Dễ vỡ","en":"Fragile"}],["3",{"vi":"Rất kém","en":"Low"},{"vi":"Khó vỡ","en":"Tough"}],["4",{"vi":"Rất tốt","en":"High"},{"vi":"Dễ vỡ","en":"Fragile"}]],"alt":{"vi":"Bảng bốn vật liệu theo độ dẫn nhiệt và độ bền va chạm: Loại 1 tốt/khó vỡ, Loại 2 kém/dễ vỡ, Loại 3 kém/khó vỡ, Loại 4 tốt/dễ vỡ.","en":"Table of four materials by heat conduction and impact: Type 1 high/tough, Type 2 low/fragile, Type 3 low/tough, Type 4 high/fragile."}}),
        q("c6-mt-raw-tt3", "c6-materials", 2,
          {"vi":"Vật liệu làm một món đồ được nấu từ quặng lấy ở mỏ. Khi món đồ hỏng, người ta nấu chảy nó để đúc thành món mới, đỡ phải đào thêm quặng. Đó có thể là món nào?","en":"The material of an object is made from ore dug from a mine. When the object breaks, it is melted and cast into something new, so less ore is dug. Which object could it be?"},
          {"vi":"Nồi nhôm","en":"An aluminium pot"},
          [{"vi":"Cốc thuỷ tinh","en":"A glass cup","loi":{"vi":"Món này cũng nấu chảy làm lại được. Thử nhớ thuỷ tinh được nấu từ nguyên liệu nào.","en":"This can also be melted and reused. What raw material is glass made from?"}},
            {"vi":"Chai nhựa","en":"A plastic bottle","loi":{"vi":"Thử nhớ nhựa được làm từ thứ gì lấy trong lòng đất, và thứ ấy có phải quặng không.","en":"What from underground is plastic made from? Is that an ore?"}},
            {"vi":"Áo vải bông","en":"A cotton shirt","loi":{"vi":"Thử nghĩ sợi bông lấy từ đâu.","en":"Where does cotton come from?"}}],
          {"vi":"Nhôm được nấu từ quặng nhôm. Đồ nhôm hỏng có thể nấu chảy để làm món mới. Thuỷ tinh nấu từ cát, nhựa làm từ dầu mỏ, còn vải bông lấy từ cây bông.","en":"Aluminium is made from aluminium ore, and old aluminium can be melted into new objects. Glass is made from sand, plastic from crude oil, and cotton comes from a plant."}),
        q("c6-mt-raw-tt4", "c6-materials", 0,
          {"vi":"Hùng vẽ sơ đồ ba bước làm ra chiếc cốc thuỷ tinh bắt đầu từ tự nhiên như hình. Hùng bắt đầu sai ở bước nào?","en":"Hung draws a three-step chart for making a glass cup starting from nature. At which step does Hung first go wrong?"},
          {"vi":"Sai ở Bước 1","en":"Wrong at Step 1"},
          [{"vi":"Sai ở Bước 2","en":"Wrong at Step 2","loi":{"vi":"Hãy kiểm tra lại xem trong tự nhiên có sẵn mỏ thuỷ tinh hay con người phải nấu từ nguyên liệu nào.","en":"Check whether glass occurs naturally in mines or is made by melting a natural raw material."}},
            {"vi":"Sai ở Bước 3","en":"Wrong at Step 3","loi":{"vi":"Thuỷ tinh sau khi nấu chảy dẻo có thể tạo hình thành cốc, chai; hãy rà lại ngay từ đầu sơ đồ.","en":"Molten glass can indeed be shaped into cups; check right from the beginning of the sequence."}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Hãy phân biệt nguyên liệu tự nhiên (như cát) với vật liệu đã qua chế biến (như thuỷ tinh).","en":"Distinguish a natural raw material (like sand) from a processed material (like glass)."}}],
          {"vi":"Thuỷ tinh là vật liệu do nhà máy nấu từ nguyên liệu cát, không có sẵn trong lòng đất để đào lên. Vì vậy sơ đồ sai ngay từ Bước 1.","en":"Glass is a manufactured material made by melting sand, not dug straight out of a mine. The chart goes wrong right at Step 1."},
          {"loai":"day","o":[{"vi":"B1: Đào mỏ lấy thuỷ tinh","en":"S1: Mine raw glass from ground"},{"vi":"B2: Nấu nóng chảy trong lò","en":"S2: Melt inside a hot furnace"},{"vi":"B3: Thổi tạo hình chiếc cốc","en":"S3: Shape into a drinking cup"}],"alt":{"vi":"Dãy ba bước làm cốc của Hùng: đào mỏ lấy thuỷ tinh, nấu nóng chảy trong lò, thổi tạo hình chiếc cốc.","en":"Three-step box of making a cup by Hung: mine raw glass, melt in furnace, shape into a cup."}})
      ]
    },
    {
      id: "hoahoc6-hb-khong-khi-hon-hop", title: {"vi":"Hoá học 6 · Hai bước: không khí, nhiên liệu và hỗn hợp","en":"Chemistry 6 · Two steps: air, fuels and mixtures"}, goal: GOAL,
      levels: [
        lv("c6-ox-comp", "Thành phần phần trăm các khí trong không khí", "Composition of air by volume"),
        lv("c6-ox-role", "Vai trò của oxygen đối với sự sống và sự cháy", "Role of oxygen in breathing and burning"),
        lv("c6-ox-apply", "Vận dụng kiến thức không khí và bảo vệ bầu không khí sạch", "Applying air knowledge and keeping air clean"),
        lv("c6-ff-fuels", "Nhiên liệu và dùng an toàn, tiết kiệm", "Fuels and using them safely"),
        lv("c6-ff-food", "Lương thực, thực phẩm và các nhóm chất", "Staple foods and nutrient groups"),
        lv("c6-mx-kinds", "Chất tinh khiết, dung dịch, huyền phù, nhũ tương", "Pure substances, solutions, suspensions, emulsions"),
        lv("c6-mx-dissolve", "Sự hoà tan và yếu tố ảnh hưởng", "Dissolving and what affects it"),
        lv("c6-sp-choose", "Chọn cách tách theo tính chất", "Choosing a separation method"),
        lv("c6-sp-methods", "Lọc, cô cạn, chiết trong thực tế", "Filtering, evaporating and decanting in real life")
      ],
      questions: [
        q("c6-ox-comp-tt3", "c6-oxygen-air", 3,
          {"vi":"Biểu đồ hình quạt tròn ghi tỉ lệ phần trăm thể tích oxygen và các khí còn lại trong không khí thường. Một khoang kín chứa khoảng 63 lít oxygen (giả sử). Thể tích không khí trong khoang đó khoảng bao nhiêu lít?","en":"The pie chart shows the volume percentage of oxygen and other gases in normal air. A sealed chamber holds about 63 litres of oxygen. Roughly how many litres of air are in the chamber?"},
          {"vi":"300 lít","en":"300 litres"},
          [{"vi":"237 lít","en":"237 litres","loi":{"vi":"Số này mới là phần thể tích các khí còn lại; hãy cộng thêm phần oxygen để ra cả khoang không khí.","en":"That number is only the remaining gases; include oxygen to get the total volume of air."}},
            {"vi":"84 lít","en":"84 litres","loi":{"vi":"Số này là 63 cộng 21, nhưng 21 trong hình không phải số lít. Thử đọc lại đơn vị trên hình.","en":"This is 63 plus 21, but the 21 in the chart is not in litres. Check the unit in the chart."}},
            {"vi":"400 lít","en":"400 litres","loi":{"vi":"Nếu cả khoang có 400 lít không khí thì 21% lượng đó sẽ là bao nhiêu lít oxygen?","en":"If the chamber held 400 litres of air, how many litres would 21% oxygen be?"}}],
          {"vi":"Oxygen chiếm khoảng 21% thể tích không khí. Vì 21% ứng với 63 lít nên 1% là 63 : 21 = 3 lít, và thể tích không khí trong khoang là 3 · 100 = 300 lít.","en":"Oxygen makes up about 21% of air by volume. Since 21% is 63 litres, 1% is 63 : 21 = 3 litres, giving 3 · 100 = 300 litres of air."},
          {"loai":"quat","phan":[{"so":79,"nhan":{"vi":"Khí khác","en":"Other"}},{"so":21,"nhan":{"vi":"Oxygen","en":"Oxygen"}}],"alt":{"vi":"Biểu đồ hình quạt tròn thành phần không khí: Oxygen 21%, Nitrogen và các khí khác 79%.","en":"Pie chart of air composition: Oxygen 21%, Nitrogen and other gases 79%."}}),
        q("c6-ox-comp-tt4", "c6-oxygen-air", 1,
          {"vi":"Hưng nói: “Nitrogen chiếm tới 78% thể tích không khí nên đó mới là khí chính mà con người và động vật dùng để hô hấp.” Nhận xét nào đúng?","en":"Hung says: \"Nitrogen makes up 78% of air by volume, so it must be the main gas that humans and animals use for breathing.\" Which statement is correct?"},
          {"vi":"Hưng sai, vì sự hô hấp cần khí oxygen chứ không phải nitrogen","en":"Hung is wrong, because breathing requires oxygen rather than nitrogen"},
          [{"vi":"Hưng đúng, vì khí nào có tỉ lệ cao nhất thì cơ thể dùng để thở","en":"Hung is right, because the body breathes whichever gas is most abundant","loi":{"vi":"Khí nhiều nhất trong không khí có phải lúc nào cũng là khí duy trì sự sống và sự cháy không?","en":"Is the most abundant gas in air automatically the one that supports breathing and burning?"}},
            {"vi":"Hưng sai, vì oxygen mới là khí chiếm 78% thể tích không khí","en":"Hung is wrong, because oxygen actually makes up 78% of air","loi":{"vi":"Hãy kiểm tra lại tỉ lệ phần trăm của từng khí: oxygen chiếm chưa tới một phần tư không khí.","en":"Recheck the percentage of each gas: oxygen makes up less than a quarter of air."}},
            {"vi":"Hưng sai, vì con người dùng carbon dioxide để hô hấp hằng ngày","en":"Hung is wrong, because humans use carbon dioxide for daily breathing","loi":{"vi":"Cây xanh lấy carbon dioxide để quang hợp, còn sinh vật cần khí nào để hô hấp?","en":"Plants take in carbon dioxide for photosynthesis, whereas which gas do living things need to respire?"}}],
          {"vi":"Nitrogen chiếm nhiều nhất (khoảng 78%), nhưng khí duy trì sự hô hấp của người, động vật và thực vật là oxygen (khoảng 21%). Vì vậy Hưng nói sai.","en":"Nitrogen is the most abundant gas (about 78%), yet oxygen (about 21%) is the gas required for respiration in humans, animals, and plants. Hung is wrong."}),
        q("c6-ox-role-tt3", "c6-oxygen-air", 1,
          {"vi":"Khi mất điện làm máy sục khí của một bể cá đông ngừng chạy, lượng oxygen hoà tan trong nước thay đổi như biểu đồ (giả sử). Sau 4 giờ, lượng oxygen đã giảm đi bao nhiêu đơn vị và vì sao?","en":"When a power cut stops the aerator in a crowded fish tank, dissolved oxygen changes as shown. After 4 hours, by how many units has oxygen dropped, and why?"},
          {"vi":"Giảm 16 đơn vị, vì cá hô hấp dùng dần oxygen ít tan trong nước","en":"Dropped by 16 units, as fish respire and oxygen dissolves slowly"},
          [{"vi":"Giảm 8 đơn vị, vì cá hô hấp dùng dần oxygen hoà tan trong nước","en":"Dropped by 8 units, as fish gradually use dissolved oxygen","loi":{"vi":"8 đơn vị là lượng còn lại ở mốc 4h; hãy tìm phần chênh lệch giữa lúc đầu và sau 4 giờ.","en":"8 units is the amount remaining at 4h; find the difference between the start and 4 hours later."}},
            {"vi":"Giảm 16 đơn vị, vì nước tự tách hết oxygen bay ra ngoài khi lặng","en":"Dropped by 16 units, as still water pushes all oxygen out on its own","loi":{"vi":"Trong bể cá đông, chính sinh vật nào đang liên tục lấy oxygen hoà tan để sống?","en":"Inside a crowded tank, which living things are continuously consuming the dissolved oxygen?"}},
            {"vi":"Giảm 24 đơn vị, vì cá dùng cạn sạch oxygen về 0 sau 4 giờ","en":"Dropped by 24 units, as fish used up all oxygen to zero after 4 hours","loi":{"vi":"Hãy đọc kĩ giá trị trên biểu đồ tại thời điểm 4h xem đã chạm vạch 0 hay chưa.","en":"Read the graph value at 4h carefully to check whether it has reached zero."}}],
          {"vi":"Lượng oxygen giảm từ 24 xuống 8 đơn vị, tức giảm 24 − 8 = 16 đơn vị. Vì oxygen ít tan trong nước nên khi máy sục khí ngừng, cá hô hấp dùng dần mà oxygen được bù quá chậm.","en":"Oxygen fell from 24 to 8 units, a drop of 24 − 8 = 16 units. Because oxygen dissolves poorly in water, fish use it faster than it can be replaced without aeration."},
          {"loai":"gap","donVi":{"vi":"đơn vị","en":"units"},"vach":4,"diem":[{"so":24,"nhan":{"vi":"0h","en":"0h"}},{"so":20,"nhan":{"vi":"1h","en":"1h"}},{"so":16,"nhan":{"vi":"2h","en":"2h"}},{"so":12,"nhan":{"vi":"3h","en":"3h"}},{"so":8,"nhan":{"vi":"4h","en":"4h"}}],"alt":{"vi":"Biểu đồ đoạn thẳng lượng oxygen hoà tan trong bể cá từ 0h đến 4h: 24, 20, 16, 12, 8 đơn vị.","en":"Line graph of dissolved oxygen in a fish tank from 0h to 4h: 24, 20, 16, 12, and 8 units."}}),
        q("c6-ox-role-tt4", "c6-oxygen-air", 3,
          {"vi":"Thấy bình khí oxygen ở bệnh viện dán biển “Cấm lửa”, Lâm nói: “Biển này cảnh báo vì bản thân khí oxygen là chất tự bốc cháy rất mạnh.” Nhận xét nào đúng?","en":"Seeing a \"No Fire\" sign on a hospital oxygen cylinder, Lam says: \"That warns us because oxygen gas itself catches fire fiercely.\" Which statement is correct?"},
          {"vi":"Lâm sai, vì oxygen không tự cháy mà duy trì sự cháy mạnh hơn","en":"Lam is wrong, as oxygen does not burn itself but fuels stronger fires"},
          [{"vi":"Lâm đúng, vì oxygen tự cháy được giống như khí gas trong bếp","en":"Lam is right, because oxygen burns on its own just like kitchen gas","loi":{"vi":"Hãy phân biệt chất cháy (như gỗ, gas) với chất duy trì sự cháy: thiếu chất cháy thì oxygen có tự cháy không?","en":"Distinguish a fuel (like wood or gas) from a gas that supports burning: can oxygen burn without fuel?"}},
            {"vi":"Lâm sai, vì bình oxygen không liên quan gì tới nguy cơ cháy nổ","en":"Lam is wrong, because oxygen cylinders pose no fire hazard at all","loi":{"vi":"Nếu có tia lửa gần nơi nhiều khí oxygen, ngọn lửa sẽ yếu đi hay bùng cháy rất nguy hiểm?","en":"If a spark occurs near concentrated oxygen, does fire die out or flare up dangerously?"}},
            {"vi":"Lâm đúng, vì ở bệnh viện người ta đốt khí oxygen để sưởi ấm phòng","en":"Lam is right, because hospitals burn oxygen gas to heat rooms","loi":{"vi":"Ở bệnh viện, bình khí oxygen được dùng cho mục đích nào theo chỉ định của bác sĩ?","en":"In hospitals, what medical purpose are oxygen cylinders actually used for?"}}],
          {"vi":"Oxygen không tự cháy mà duy trì sự cháy. Dù vậy, gần nguồn nhiều oxygen thì chỉ một tia lửa nhỏ cũng khiến vật cháy bùng lên rất dữ dội, nên bình oxygen luôn phải để xa lửa. Lâm nói sai.","en":"Oxygen does not burn by itself, but it strongly supports combustion, making any nearby spark flare dangerously. That is why cylinders must stay away from fire. Lam is wrong."}),
        q("c6-ox-apply-tt3", "c6-oxygen-air", 0,
          {"vi":"Bảng ghi mức bụi ở một con phố trong bốn ngày (số giả sử). Muốn biết riêng việc bớt xe có làm giảm bụi không, nên so hai ngày nào?","en":"The table shows dust levels on one street over four days (made-up numbers). To find out whether fewer vehicles alone lowers the dust, which two days should we compare?"},
          {"vi":"Thứ Hai và Chủ nhật","en":"Monday and Sunday"},
          [{"vi":"Thứ Hai và thứ Bảy","en":"Monday and Saturday","loi":{"vi":"Thử liệt kê mọi điều khác nhau giữa hai ngày này.","en":"List everything that differs between these two days."}},
            {"vi":"Thứ Hai và thứ Tư","en":"Monday and Wednesday","loi":{"vi":"Thử xem lượng xe của hai ngày này có khác nhau không.","en":"Did the number of vehicles differ between these two days?"}},
            {"vi":"Thứ Tư và Chủ nhật","en":"Wednesday and Sunday","loi":{"vi":"Thử hỏi: nếu bụi khác nhau thì do xe hay do trời mưa?","en":"If the dust differs, is it because of vehicles or rain?"}}],
          {"vi":"Thứ Hai và Chủ nhật đều không mưa, chỉ khác lượng xe. Bụi từ 80 giảm còn 30, nên có thể nghĩ là nhờ bớt xe. Các cặp kia có mưa xen vào hoặc xe không đổi.","en":"Monday and Sunday were both dry and differed only in traffic. Dust fell from 80 to 30, so fewer vehicles is a likely cause. In the other pairs, rain also changed or traffic stayed the same."},
          {"loai":"bang","cot":[{"vi":"Ngày","en":"Day"},{"vi":"Xe","en":"Cars"},{"vi":"Mưa","en":"Rain"},{"vi":"Bụi","en":"Dust"}],"hang":[[{"vi":"T2","en":"Mon"},{"vi":"Đông","en":"Many"},{"vi":"Không","en":"No"},{"vi":"80","en":"80"}],[{"vi":"T4","en":"Wed"},{"vi":"Đông","en":"Many"},{"vi":"Có","en":"Yes"},{"vi":"40","en":"40"}],[{"vi":"T7","en":"Sat"},{"vi":"Vắng","en":"Few"},{"vi":"Có","en":"Yes"},{"vi":"20","en":"20"}],[{"vi":"CN","en":"Sun"},{"vi":"Vắng","en":"Few"},{"vi":"Không","en":"No"},{"vi":"30","en":"30"}]],"alt":{"vi":"Bảng bốn ngày. Thứ Hai: đông xe, không mưa, bụi 80. Thứ Tư: đông xe, có mưa, bụi 40. Thứ Bảy: vắng xe, có mưa, bụi 20. Chủ nhật: vắng xe, không mưa, bụi 30.","en":"Table of four days. Monday: many vehicles, no rain, dust 80. Wednesday: many, rain, 40. Saturday: few, rain, 20. Sunday: few, no rain, 30."}}),
        q("c6-ox-apply-tt4", "c6-oxygen-air", 2,
          {"vi":"Nhóm học sinh đo mức bụi mịn gần một ngã tư vào cùng buổi sáng: lúc đèn đỏ đông xe máy nổ máy cao hơn hẳn lúc đường vắng. Nhóm kết luận nên ưu tiên đi xe đạp, xe buýt để giảm ô nhiễm. Kết luận này thế nào?","en":"Students measure fine dust at a crossroads on the same morning: levels are much higher when many motorbikes idle at red lights than when the road is quiet. They conclude using bikes and buses helps cut pollution. How sound is this conclusion?"},
          {"vi":"Hợp lí, vì số đo gắn liền với khí thải từ lượng xe chạy qua","en":"Sound, as the readings link higher dust with heavier vehicle exhaust"},
          [{"vi":"Không hợp lí, vì xe máy chỉ thải khí chứ không làm tăng bụi mịn","en":"Unsound, because motorbikes release only gases and never fine dust","loi":{"vi":"Khói thải xe chạy xăng dầu có chứa cả khí thải lẫn các hạt bụi mịn gây ô nhiễm không khí không?","en":"Does vehicle exhaust contain both waste gases and fine dust particles that pollute air?"}},
            {"vi":"Không hợp lí, vì đi xe buýt chở nhiều người cũng gây khói như xe riêng","en":"Unsound, because a full bus causes the same exhaust as separate motorbikes","loi":{"vi":"Một chiếc xe buýt chở hàng chục người giúp giảm tổng số xe đốt nhiên liệu trên đường hay tăng thêm?","en":"Does one bus carrying dozens of passengers reduce or increase the total number of fuel-burning vehicles?"}},
            {"vi":"Không hợp lí, vì chỉ khói nhà máy mới gây ô nhiễm không khí đô thị","en":"Unsound, because only factory smoke causes urban air pollution","loi":{"vi":"Hãy nhớ lại các nguồn gây ô nhiễm không khí do con người: ngoài nhà máy còn có phương tiện giao thông không?","en":"Recall human-made sources of air pollution: besides factories, do vehicles contribute too?"}}],
          {"vi":"Số liệu đo cùng buổi sáng cho thấy mức bụi tăng mạnh khi đông xe nổ máy. Chuyển sang đi xe đạp, xe buýt giúp giảm lượng xe đốt nhiên liệu nên giảm khí thải và bụi mịn.","en":"Same-morning measurements link heavy traffic with higher dust. Choosing bicycles and buses cuts fuel-burning vehicles and lowers exhaust and dust."}),
        q("c6-ff-fuels-tt3", "c6-fuels-food", 2,
          {"vi":"Hai nguồn năng lượng X và Y cùng được dùng để phát điện. Nguồn X luôn được thiên nhiên bù lại và không tạo khói bụi, còn nguồn Y khai thác từ mỏ trong lòng đất ngày càng cạn dần và sinh nhiều bụi. Cặp X và Y có thể là gì?","en":"Energy sources X and Y both generate electricity. Source X is naturally replenished with no smoke or dust, while Source Y is mined underground, slowly runs out, and creates heavy dust. What could X and Y be?"},
          {"vi":"X là gió, Y là than đá","en":"X is wind, Y is coal"},
          [{"vi":"X là khí thiên nhiên, Y là ánh nắng","en":"X is natural gas, Y is sunlight","loi":{"vi":"Khí thiên nhiên có phải nguồn tái tạo vô tận, và ánh nắng có được khai thác từ mỏ dưới đất không?","en":"Is natural gas infinitely renewable, and is sunlight mined from underground?"}},
            {"vi":"X là than đá, Y là dầu mỏ","en":"X is coal, Y is crude oil","loi":{"vi":"Cả than đá và dầu mỏ đều thuộc nhóm nhiên liệu hoá thạch; nguồn X cần thuộc nhóm nào?","en":"Both coal and crude oil are fossil fuels; which category must Source X belong to?"}},
            {"vi":"X là dòng nước chảy, Y là ánh nắng","en":"X is flowing water, Y is sunlight","loi":{"vi":"Ánh nắng có gây nhiều khói bụi và bị cạn dần sau khi khai thác từ mỏ không?","en":"Does sunlight produce heavy dust and run out from underground mines?"}}],
          {"vi":"Gió (hoặc nắng, nước chảy) là nguồn năng lượng tái tạo sạch, luôn được bù lại; còn than đá là nhiên liệu hoá thạch khai thác từ mỏ, sẽ cạn dần và thải nhiều bụi khi đốt.","en":"Wind is a clean renewable source, whereas coal is a finite mined fossil fuel that produces heavy dust when burned."}),
        q("c6-ff-fuels-tt4", "c6-fuels-food", 0,
          {"vi":"Bốn xe cùng chạy một quãng đường, số người và lượng nhiên liệu ghi trong bảng (số giả sử). Đi xe nào thì mỗi người tốn ít nhiên liệu nhất?","en":"Four vehicles travel the same distance. The table shows the people on board and the fuel used (made-up numbers). Which vehicle uses the least fuel per person?"},
          {"vi":"Xe buýt","en":"The bus"},
          [{"vi":"Xe máy","en":"The motorbike","loi":{"vi":"Cả xe tốn ít chưa chắc mỗi người tốn ít. Thử nghĩ có mấy người cùng dùng số nhiên liệu ấy.","en":"A small total does not always mean little per person. How many people share that fuel?"}},
            {"vi":"Ô tô","en":"The car","loi":{"vi":"Thử tính phần của một người trên xe này rồi so với xe khác.","en":"Work out one person’s share here and compare with another vehicle."}},
            {"vi":"Xe van","en":"The van","loi":{"vi":"Xe này khá tiết kiệm. Thử kiểm tra xem còn xe nào thấp hơn nữa không.","en":"This one does quite well. Check whether any other is even lower."}}],
          {"vi":"Mỗi người đi xe máy tốn 0,2 lít, ô tô 0,6 : 4 = 0,15 lít, xe van 1 : 8 = 0,125 lít, xe buýt 3 : 30 = 0,1 lít. Đi chung xe đông người giúp tiết kiệm xăng dầu, thứ dùng mãi sẽ cạn.","en":"Per person: motorbike 0.2 litres, car 0.6 : 4 = 0.15, van 1 : 8 = 0.125, bus 3 : 30 = 0.1. Sharing a full vehicle saves petrol and diesel, which will run out one day."},
          {"loai":"bang","cot":[{"vi":"Xe","en":"Vehicle"},{"vi":"Số người","en":"People"},{"vi":"Số lít","en":"Litres"}],"hang":[[{"vi":"Xe máy","en":"Motorbike"},{"vi":"1","en":"1"},{"vi":"0,2","en":"0.2"}],[{"vi":"Ô tô","en":"Car"},{"vi":"4","en":"4"},{"vi":"0,6","en":"0.6"}],[{"vi":"Xe van","en":"Van"},{"vi":"8","en":"8"},{"vi":"1","en":"1"}],[{"vi":"Xe buýt","en":"Bus"},{"vi":"30","en":"30"},{"vi":"3","en":"3"}]],"alt":{"vi":"Bảng số người và số lít nhiên liệu: xe máy 1 người, 0,2 lít; ô tô 4 người, 0,6 lít; xe van 8 người, 1 lít; xe buýt 30 người, 3 lít.","en":"Table of people and litres of fuel: motorbike 1 and 0.2; car 4 and 0.6; van 8 and 1; bus 30 and 3."}}),
        q("c6-ff-food-tt3", "c6-fuels-food", 3,
          {"vi":"Bữa tối của gia đình có cơm trắng, thịt kho trứng và canh đậu phụ nấu thịt băm. Thực đơn này đã có nhiều tinh bột, đạm và chất béo nhưng đang thiếu rõ nhóm chất nào, nên thêm món gì?","en":"A family dinner has white rice, braised pork with eggs, and tofu soup with minced meat. It has plenty of starch, protein, and fat, so which nutrient group is missing and what should be added?"},
          {"vi":"Thiếu vitamin và chất khoáng; nên thêm đĩa rau xanh hoặc trái cây","en":"Missing vitamins and minerals; add green vegetables or fresh fruit"},
          [{"vi":"Thiếu carbohydrate; nên thêm một đĩa khoai lang luộc hoặc bún","en":"Missing carbohydrates; add boiled sweet potatoes or rice noodles","loi":{"vi":"Trong bữa tối đã có cơm trắng rất giàu nhóm chất dinh dưỡng nào rồi?","en":"Which nutrient group is already supplied in plenty by the white rice?"}},
            {"vi":"Thiếu protein; nên thêm một đĩa cá rán hoặc tôm hấp","en":"Missing protein; add fried fish or steamed prawns","loi":{"vi":"Thịt, trứng và đậu phụ trong thực đơn đều đã giàu nhóm chất dinh dưỡng nào?","en":"Which nutrient group is already well supplied by meat, eggs, and tofu?"}},
            {"vi":"Thiếu lipid; nên thêm nhiều dầu mỡ vào canh đậu phụ","en":"Missing lipids; add extra cooking oil to the tofu soup","loi":{"vi":"Thịt kho và trứng đã có chất béo; hãy đối chiếu thực đơn với đủ 5 nhóm chất để tìm nhóm còn trống.","en":"Braised pork and eggs already provide fat; check all 5 nutrient groups to spot the missing one."}}],
          {"vi":"Cơm cho carbohydrate, thịt–trứng–đậu phụ cho protein và lipid, nhưng thực đơn chưa có rau hay quả nên thiếu vitamin và chất khoáng. Thêm rau xanh hoặc trái cây sẽ đủ 5 nhóm chất.","en":"Rice gives carbohydrate and meat, eggs, and tofu give protein and lipid, but there are no vegetables or fruit for vitamins and minerals. Adding greens or fruit balances the meal."}),
        q("c6-ff-food-tt4", "c6-fuels-food", 1,
          {"vi":"Bảng ghi khối lượng (gam) ba nhóm chất trong 100 g của bốn món ăn (giả sử). Món nào vừa có từ 20 g protein trở lên, vừa có dưới 5 g chất béo?","en":"The table lists grams of three nutrients per 100 g of four foods. Which food provides at least 20 g of protein while staying under 5 g of fat?"},
          {"vi":"Món B","en":"Food B"},
          [{"vi":"Món A","en":"Food A","loi":{"vi":"Món này ít chất béo, nhưng lượng chất đạm đã đạt mốc từ 20 g trở lên chưa?","en":"This food is low in fat, but does its protein reach at least 20 g?"}},
            {"vi":"Món C","en":"Food C","loi":{"vi":"Món này giàu chất đạm, nhưng hãy kiểm tra lại mức chất béo xem có dưới 5 g không.","en":"This food is rich in protein, but check whether its fat stays under 5 g."}},
            {"vi":"Món D","en":"Food D","loi":{"vi":"Hãy so sánh lượng chất đạm của món này với điều kiện từ 20 g trở lên.","en":"Compare this food's protein content against the 20 g minimum requirement."}}],
          {"vi":"Món A và D có lượng đạm dưới 20 g (7 g và 2 g). Món C có 25 g đạm nhưng tới 48 g chất béo. Chỉ Món B đạt cả hai điều kiện: 22 g đạm và 3 g chất béo.","en":"Foods A and D have under 20 g protein. Food C has 25 g protein but 48 g fat. Only Food B meets both conditions with 22 g protein and 3 g fat."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Food"},{"vi":"Bột (g)","en":"Carb"},{"vi":"Đạm (g)","en":"Prot"},{"vi":"Béo (g)","en":"Fat"}],"hang":[["A",75,7,1],["B",1,22,3],["C",16,25,48],["D",4,2,0]],"alt":{"vi":"Bảng dinh dưỡng trong 100 g bốn món (Bột, Đạm, Béo): A (75, 7, 1), B (1, 22, 3), C (16, 25, 48), D (4, 2, 0).","en":"Table of nutrients per 100 g (Carb, Protein, Fat): A (75, 7, 1), B (1, 22, 3), C (16, 25, 48), D (4, 2, 0)."}}),
        q("c6-mx-kinds-tt3", "c6-mixtures", 1,
          {"vi":"Rót một chất lỏng X vào cốc nước rồi lắc mạnh, hỗn hợp trở nên đục mờ; để yên 20 phút sau không có cặn rắn dưới đáy mà xuất hiện một lớp chất lỏng nổi hẳn trên mặt nước. Lúc vừa lắc, hỗn hợp là loại nào và X có tính chất gì?","en":"Liquid X is poured into water and shaken hard, turning cloudy; after 20 minutes standing still, no solid settles at the bottom, and a clear liquid layer floats on top. Right after shaking, what mixture was it and what is X like?"},
          {"vi":"Nhũ tương; X không tan và nhẹ hơn nước","en":"Emulsion; X is insoluble and lighter than water"},
          [{"vi":"Huyền phù; X là hạt rắn không tan trong nước","en":"Suspension; X is an insoluble solid powder","loi":{"vi":"Đề bài cho biết X là chất lỏng hay chất rắn, và sau 20 phút nó nổi lên hay lắng thành cặn rắn?","en":"Did the question describe X as a liquid or a solid, and did it float or settle as solid sediment?"}},
            {"vi":"Dung dịch; X đã tan đều hoàn toàn vào trong nước","en":"Solution; X dissolved completely throughout the water","loi":{"vi":"Một dung dịch đồng nhất có tách riêng thành hai lớp rõ rệt khi để yên 20 phút không?","en":"Does a uniform solution separate into two distinct layers when left still for 20 minutes?"}},
            {"vi":"Nhũ tương; X không tan và nặng hơn nước","en":"Emulsion; X is insoluble and heavier than water","loi":{"vi":"Nếu cùng một thể tích mà X nặng hơn nước thì lớp chất X sẽ nổi lên trên hay chìm xuống dưới?","en":"If X were heavier than water for the same volume, would it float on top or sink below?"}}],
          {"vi":"Các giọt chất lỏng X lơ lửng trong nước lúc vừa lắc tạo thành nhũ tương. Sau đó X tách hẳn lên lớp trên chứng tỏ X không tan và nhẹ hơn nước.","en":"Droplets of liquid X suspended in water right after shaking form an emulsion. Floating into a top layer afterwards shows X is insoluble and lighter than water."}),
        q("c6-mx-kinds-tt4", "c6-mixtures", 3,
          {"vi":"Bảng ghi kết quả quan sát bốn cốc hỗn hợp sau khi khuấy đều và để yên 30 phút (giả sử). Cốc nào vừa là hỗn hợp không đồng nhất, vừa thuộc loại huyền phù?","en":"The table records four mixed cups stirred well and left still for 30 minutes. Which cup is both a non-uniform mixture and a suspension?"},
          {"vi":"Cốc 2","en":"Cup 2"},
          [{"vi":"Cốc 1","en":"Cup 1","loi":{"vi":"Hỗn hợp đồng nhất trong đều từ đáy lên mặt là dung dịch hay huyền phù?","en":"Is a mixture that stays uniform and clear from bottom to top a solution or a suspension?"}},
            {"vi":"Cốc 3","en":"Cup 3","loi":{"vi":"Hỗn hợp có lớp dầu lỏng nổi lên trên thuộc loại nhũ tương hay huyền phù?","en":"Does a mixture with a floating liquid oil layer belong to emulsions or suspensions?"}},
            {"vi":"Cốc 4","en":"Cup 4","loi":{"vi":"Hỗn hợp có màu đỏ đều khắp cốc và không lắng cặn là dung dịch hay hỗn hợp không đồng nhất?","en":"Is a mixture that stays evenly red without settling a solution or a non-uniform mixture?"}}],
          {"vi":"Cốc 1 và 4 là dung dịch đồng nhất. Cốc 3 là nhũ tương (hai chất lỏng tách lớp). Chỉ Cốc 2 có các hạt rắn không tan lắng xuống đáy, đúng là huyền phù.","en":"Cups 1 and 4 are uniform solutions. Cup 3 is an emulsion (oil on water). Only Cup 2 has insoluble solid particles settling at the bottom, making it a suspension."},
          {"loai":"bang","cot":[{"vi":"Cốc","en":"Cup"},{"vi":"Đáy cốc","en":"Bottom"},{"vi":"Mặt trên","en":"Top"}],"hang":[["1",{"vi":"Trong đều","en":"All clear"},{"vi":"Trong đều","en":"All clear"}],["2",{"vi":"Cặn rắn","en":"Solids"},{"vi":"Hơi đục","en":"Cloudy"}],["3",{"vi":"Nước đục","en":"Cloudy"},{"vi":"Lớp dầu","en":"Oil layer"}],["4",{"vi":"Đỏ đều","en":"Even red"},{"vi":"Đỏ đều","en":"Even red"}]],"alt":{"vi":"Bảng bốn cốc sau 30 phút: Cốc 1 trong đều, Cốc 2 có cặn rắn đáy, Cốc 3 có lớp dầu nổi, Cốc 4 đỏ đều.","en":"Table of four cups after 30 minutes: Cup 1 all clear, Cup 2 solid at bottom, Cup 3 oil layer on top, Cup 4 even red."}}),
        q("c6-mx-dissolve-tt3", "c6-mixtures", 0,
          {"vi":"Biểu đồ cột ghi lượng chất rắn X tối đa tan được trong 100 mL nước ở bốn nhiệt độ (giả sử). Cô hoà tan hết 70 g chất X vào 100 mL nước ở 60 °C rồi để nguội xuống 20 °C. Bao nhiêu gam chất X tách ra thành hạt rắn?","en":"The bar chart shows the maximum mass of solid X that dissolves in 100 mL of water at four temperatures. A teacher dissolves 70 g of X at 60 °C, then lets it cool to 20 °C. How many grams of X separate out as solid?"},
          {"vi":"40 g","en":"40 g"},
          [{"vi":"30 g","en":"30 g","loi":{"vi":"30 g là phần vẫn còn tan trong nước ở 20 °C; hãy tìm phần dư không tan nữa tách ra ngoài.","en":"30 g stays dissolved at 20 °C; find the leftover excess that separates out as solid."}},
            {"vi":"20 g","en":"20 g","loi":{"vi":"Hãy kiểm tra lại nhiệt độ cuối cùng trong đề bài là 40 °C hay 20 °C.","en":"Check whether the final cooled temperature in the question is 40 °C or 20 °C."}},
            {"vi":"100 g","en":"100 g","loi":{"vi":"Lượng chất tách ra có thể lớn hơn 70 g ban đầu đã cho vào cốc không?","en":"Could the amount separating out be larger than the 70 g originally put in?"}}],
          {"vi":"Ở 60 °C có 70 g chất X tan hết. Khi nguội xuống 20 °C, 100 mL nước chỉ giữ tan tối đa 30 g, nên phần tách ra thành hạt rắn là 70 − 30 = 40 g.","en":"At 60 °C all 70 g dissolves. Cooling to 20 °C leaves at most 30 g dissolved, so 70 − 30 = 40 g separates out as solid."},
          {"loai":"cot","donVi":{"vi":"gam","en":"g"},"vach":10,"cot":[{"so":30,"nhan":{"vi":"20 °C","en":"20 °C"}},{"so":50,"nhan":{"vi":"40 °C","en":"40 °C"}},{"so":70,"nhan":{"vi":"60 °C","en":"60 °C"}},{"so":90,"nhan":{"vi":"80 °C","en":"80 °C"}}],"alt":{"vi":"Biểu đồ cột lượng chất X tan tối đa trong 100 mL nước: 20 °C là 30 g, 40 °C là 50 g, 60 °C là 70 g, 80 °C là 90 g.","en":"Bar chart of max solid X dissolved in 100 mL water: 30 g at 20 °C, 50 g at 40 °C, 70 g at 60 °C, 90 g at 80 °C."}}),
        q("c6-mx-dissolve-tt4", "c6-mixtures", 2,
          {"vi":"Thấy chai nước ngọt có ga để ngoài trời ấm nhanh bị nhạt ga hơn chai cất trong tủ lạnh, Bình nói: “Nước càng nóng thì khí carbon dioxide hoà tan được càng nhiều giống như đường ăn.” Nhận xét nào đúng?","en":"Noticing a fizzy drink left in a warm room goes flat faster than one kept in the fridge, Binh says: \"Warmer water dissolves more carbon dioxide gas, just like sugar.\" Which statement is correct?"},
          {"vi":"Bình sai, vì nước càng nóng thì chất khí tan được càng ít","en":"Binh is wrong, as warmer water dissolves less gas, not more"},
          [{"vi":"Bình đúng, vì chất rắn hay chất khí đều tan nhiều hơn trong nước nóng","en":"Binh is right, because both solids and gases dissolve more in warm water","loi":{"vi":"Hãy thử đối chiếu với chính hiện tượng chai nước ngọt để ấm nhanh hết ga hơn chai để lạnh.","en":"Check this against the observation itself: why did the warm fizzy drink lose its gas faster?"}},
            {"vi":"Bình sai, vì khí carbon dioxide không thể hoà tan trong nước ở mọi nhiệt độ","en":"Binh is wrong, because carbon dioxide cannot dissolve in water at any temperature","loi":{"vi":"Trong chai nước ngọt có ga khi chưa mở nắp, khí carbon dioxide đang nằm ở đâu?","en":"Before a fizzy drink bottle is opened, where is the carbon dioxide gas stored?"}},
            {"vi":"Bình sai, vì đường ăn cũng tan ít đi khi nước nóng lên","en":"Binh is wrong, because sugar also dissolves less as water gets warmer","loi":{"vi":"Khi pha nước đường bằng nước ấm so với nước lạnh, nước ấm hoà tan được nhiều hay ít đường hơn?","en":"Compared with cold water, does warm water dissolve more sugar or less sugar?"}}],
          {"vi":"Khác với hầu hết chất rắn (tan nhiều hơn khi nước nóng), chất khí tan được ít hơn khi nhiệt độ nước tăng. Vì thế chai nước ngọt để ấm nhanh thoát ga hơn. Bình nói sai.","en":"Unlike most solids, gases dissolve less in warmer water. That is why a warm fizzy drink goes flat faster than a chilled one. Binh is wrong."}),
        q("c6-sp-choose-tt3", "c6-separation", 2,
          {"vi":"Để tách hỗn hợp hai chất rắn X và Y, nhóm học sinh khuấy chúng vào nước rồi rót qua giấy lọc: trên giấy giữ lại X, còn cô cạn phần nước chảy xuống cùng thầy cô thì thu lại Y. X và Y khác nhau ở tính chất nào?","en":"To separate two solids X and Y, students stir them in water and pour through filter paper: X stays on the paper, and evapourating the filtrate with their teacher recovers Y. How do X and Y differ?"},
          {"vi":"X không tan trong nước; Y tan trong nước và khó bay hơi","en":"X is insoluble in water; Y dissolves and stays when the water evapourates"},
          [{"vi":"X tan hết trong nước; Y không tan trong nước và dễ bay hơi","en":"X dissolves in water; Y is insoluble and evapourates easily","loi":{"vi":"Giấy lọc giữ lại chất rắn tan hay chất rắn không tan trong nước?","en":"Does filter paper trap a solid that dissolves or a solid that does not dissolve?"}},
            {"vi":"Cả X và Y đều không tan trong nước nhưng hạt X to hơn hạt Y","en":"Both X and Y are insoluble, but X has larger grains than Y","loi":{"vi":"Nếu Y cũng không tan trong nước thì Y có lọt qua giấy lọc để chờ cô cạn không?","en":"If Y were insoluble too, would it pass through the filter paper to be recovered by evapouration?"}},
            {"vi":"Cả X và Y đều tan trong nước nhưng X nặng hơn nên ở trên giấy","en":"Both X and Y dissolve, but X is heavier so it stays on the paper","loi":{"vi":"Một chất đã tan thành dung dịch có bị giấy lọc giữ lại không?","en":"Can a substance already dissolved into a solution be stopped by filter paper?"}}],
          {"vi":"X bị giữ trên giấy lọc chứng tỏ X không tan trong nước. Y đi qua giấy lọc cùng nước và còn lại sau khi cô cạn chứng tỏ Y tan trong nước và khó bay hơi.","en":"X staying on the filter paper shows X is insoluble. Y passing through and remaining after evapouration shows Y dissolves in water and does not evapourate easily."}),
        q("c6-sp-choose-tt4", "c6-separation", 0,
          {"vi":"Bảng ghi bốn hỗn hợp, mỗi hỗn hợp là nước trộn với một chất (giả sử). Hỗn hợp nào có thể tách riêng bằng cách lọc qua giấy lọc mà không cần cô cạn hay dùng phễu chiết?","en":"The table shows four mixtures, each made of water and one other substance. Which mixture can be separated using filter paper alone without evapouration or a separating funnel?"},
          {"vi":"Hỗn hợp 2","en":"Mixture 2"},
          [{"vi":"Hỗn hợp 1","en":"Mixture 1","loi":{"vi":"Chất rắn đã tan hết thành dung dịch có bị lỗ giấy lọc giữ lại không?","en":"Can a solid that has completely dissolved be trapped by filter paper?"}},
            {"vi":"Hỗn hợp 3","en":"Mixture 3","loi":{"vi":"Hai chất lỏng không tan vào nhau thường tách bằng phễu chiết hay bằng giấy lọc?","en":"Are two insoluble liquids separated with a separating funnel or with filter paper?"}},
            {"vi":"Hỗn hợp 4","en":"Mixture 4","loi":{"vi":"Hai chất lỏng hoà tan vào nhau sẽ cùng chảy qua giấy lọc hay tách được?","en":"Will two liquids dissolved together both pass straight through filter paper?"}}],
          {"vi":"Phương pháp lọc dùng để tách chất rắn không tan khỏi chất lỏng (như cát trong nước). Hỗn hợp 1 và 4 đã tan hết; Hỗn hợp 3 là hai chất lỏng cần chiết. Chỉ Hỗn hợp 2 tách được bằng lọc.","en":"Filtration separates an insoluble solid from a liquid. Mixtures 1 and 4 are dissolved, and Mixture 3 needs a separating funnel. Only Mixture 2 works with filtration."},
          {"loai":"bang","cot":[{"vi":"Hỗn hợp","en":"Mixture"},{"vi":"Tính tan","en":"Soluble"},{"vi":"Chất trộn","en":"Mixed in"}],"hang":[["1",{"vi":"Tan hết","en":"Yes"},{"vi":"Chất rắn","en":"Solid"}],["2",{"vi":"Không tan","en":"No"},{"vi":"Chất rắn","en":"Solid"}],["3",{"vi":"Không tan","en":"No"},{"vi":"Chất lỏng","en":"Liquid"}],["4",{"vi":"Tan hết","en":"Yes"},{"vi":"Chất lỏng","en":"Liquid"}]],"alt":{"vi":"Bảng bốn hỗn hợp với nước: 1 rắn tan hết, 2 rắn không tan, 3 lỏng không tan, 4 lỏng tan hết.","en":"Table of four water mixtures: 1 soluble solid, 2 insoluble solid, 3 insoluble liquid, 4 soluble liquid."}}),
        q("c6-sp-methods-tt3", "c6-separation", 3,
          {"vi":"Rót hỗn hợp dầu ăn và nước vào phễu chiết rồi để yên cho tách thành hai lớp rõ rệt. Khi mở khoá ở đáy phễu từ từ và đóng lại đúng lúc mặt phân cách vừa chạm tới khoá, kết quả thu được thế nào?","en":"A mixture of cooking oil and water separates cleanly into two layers inside a separating funnel. If the tap at the bottom is opened slowly and shut right as the boundary reaches it, what is the result?"},
          {"vi":"Nước chảy xuống cốc hứng trước; dầu ăn còn lại trong phễu","en":"Water drains into the beaker first; cooking oil remains in the funnel"},
          [{"vi":"Dầu ăn chảy xuống cốc hứng trước; nước còn lại trong phễu","en":"Cooking oil drains into the beaker first; water remains in the funnel","loi":{"vi":"Cùng một thể tích, dầu ăn nhẹ hơn hay nặng hơn nước nên nổi ở lớp trên hay nằm ở đáy phễu?","en":"For the same volume, is cooking oil lighter or heavier than water, so does it float on top or sit at the bottom?"}},
            {"vi":"Cả dầu ăn và nước chảy ra trộn đều nhau xuống cốc hứng","en":"Both oil and water flow out mixed together into the beaker","loi":{"vi":"Khi hai lớp đã tách hẳn và khoá được đóng đúng mặt phân cách, lớp trên đã chảy xuống chưa?","en":"Once separated cleanly and shut right at the boundary, has the top layer reached the tap yet?"}},
            {"vi":"Nước bay hơi hết lên miệng phễu; chỉ còn dầu ăn chảy xuống","en":"Water evapourates out the top; only cooking oil drains down","loi":{"vi":"Phương pháp chiết tách hai chất lỏng dựa vào sự bay hơi hay dựa vào vị trí lớp trên và lớp dưới?","en":"Does a separating funnel rely on evapouration or on one liquid floating above the other?"}}],
          {"vi":"Dầu ăn không tan và nhẹ hơn nước nên nổi ở lớp trên, nước nằm ở lớp dưới sát khoá phễu. Mở khoá từ từ và đóng đúng mặt phân cách sẽ thu được nước ở cốc hứng, dầu ăn giữ lại trong phễu.","en":"Oil is insoluble and lighter than water, so water sits below near the tap. Closing the tap right at the boundary collects water below and leaves oil in the funnel."}),
        q("c6-sp-methods-tt4", "c6-separation", 1,
          {"vi":"Để tách riêng cát và muối ăn từ hỗn hợp hai chất rắn cùng thầy cô, Quân ghi quy trình ba bước như sơ đồ. Quân bắt đầu sai ở bước nào?","en":"To separate sand and table salt from a solid mixture with their teacher, Quan writes the three steps shown. At which step does Quan first go wrong?"},
          {"vi":"Sai ở Bước 3","en":"Wrong at Step 3"},
          [{"vi":"Sai ở Bước 1","en":"Wrong at Step 1","loi":{"vi":"Cho hỗn hợp muối và cát vào nước rồi khuấy giúp tách hai chất dựa trên tính tan hay làm chúng dính chặt hơn?","en":"Does stirring salt and sand in water help use their different solubilities?"}},
            {"vi":"Sai ở Bước 2","en":"Wrong at Step 2","loi":{"vi":"Khi muối đã tan và cát không tan, rót qua giấy lọc có giữ lại cát trên giấy được không?","en":"Once salt dissolves while sand does not, can filter paper hold back the sand?"}},
            {"vi":"Không sai bước nào","en":"No step is wrong","loi":{"vi":"Phễu chiết dùng cho hai chất lỏng tách lớp hay cho nước muối đã tan đồng nhất?","en":"Is a separating funnel used for two separate liquid layers or for a uniform salt solution?"}}],
          {"vi":"Sau khi lọc cát, phần còn lại là dung dịch nước muối đồng nhất, không tách lớp nên không dùng phễu chiết được. Phải nhờ thầy cô cô cạn để nước bay hơi và thu lại muối.","en":"After filtering sand, the remaining salt water is a uniform solution, not two liquid layers, so a separating funnel will not work. Evapouration with the teacher is needed."},
          {"loai":"day","o":[{"vi":"B1: Khuấy hỗn hợp trong nước","en":"S1: Stir mixture in clean water"},{"vi":"B2: Lọc qua giấy giữ lại cát","en":"S2: Filter paper traps the sand"},{"vi":"B3: Dùng phễu chiết tách muối","en":"S3: Take out salt by funnel"}],"alt":{"vi":"Dãy ba bước tách cát và muối của Quân: khuấy trong nước, lọc giữ lại cát, dùng phễu chiết tách muối.","en":"Three-step box of separating sand and salt by Quan: stir in water, filter out sand, use separating funnel for salt."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { hoahoc6: KL.hoahoc6HaiBuoc1Drills };
})(typeof window === 'undefined' ? globalThis : window);

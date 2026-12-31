/* Bộ luyện Sinh học 6 trong đời thực, phần 2: 16 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài b6-* của app.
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

  KL.sinhhoc6UngDung2Drills = [
    {
      id: "sinhhoc6-ud-vi-sinh", title: {"vi":"Sinh học 6 · Vi khuẩn, virus, nấm trong đời thực","en":"Biology 6 · Bacteria, viruses and fungi in real life"}, goal: GOAL,
      levels: [
        lv("b6-ba-structure", "Hình dạng và cấu tạo vi khuẩn", "Shape and structure of bacteria"),
        lv("b6-ba-roles", "Vai trò của vi khuẩn và phòng bệnh", "Roles of bacteria and disease prevention"),
        lv("b6-vi-structure", "Cấu tạo và hình dạng virus", "Virus structure and shapes"),
        lv("b6-vi-roles", "Vai trò của virus và phòng bệnh", "Roles of viruses and disease prevention"),
        lv("b6-pf-protists", "Nguyên sinh vật và bệnh do chúng gây ra", "Protists and the diseases they cause"),
        lv("b6-pf-fungi", "Nấm: đa dạng, vai trò và an toàn", "Fungi: diversity, roles and safety"),
        lv("b6-lm-yoghurt", "Làm sữa chua: nhiệt độ ủ và vai trò vi khuẩn lactic", "Making yoghurt: incubation temperature and lactic bacteria"),
        lv("b6-lm-observe", "Quan sát nguyên sinh vật, nấm và an toàn với mốc", "Observing protists and fungi safely")
      ],
      questions: [
        q("b6-ba-structure-tt1", "b6-bacteria", 1,
          {"vi":"Bảng ghi đặc điểm ba loài vi khuẩn quan sát được dưới kính hiển vi. Loài nào có hình xoắn và có lông bám vào bề mặt?","en":"The table lists traits of three bacterial species seen under a microscope. Which species is spiral-shaped and has pili to cling to surfaces?"},
          {"vi":"Loài C","en":"Type C"},
          [{"vi":"Loài A","en":"Type A","loi":{"vi":"Loài này có lông bám nhưng hình dạng là hình que; hãy đối chiếu lại cả hai cột đặc điểm.","en":"This species has pili, but its shape is rod-like; check both trait columns together."}},
            {"vi":"Loài B","en":"Type B","loi":{"vi":"Loài này có hình cầu và không có lông bám; hãy tìm hàng khớp cả hai yêu cầu của đề.","en":"This species is spherical and lacks pili; find the row matching both requirements."}},
            {"vi":"Cả loài A và loài C","en":"Both Type A and Type C","loi":{"vi":"Hai loài này đều có lông bám nhưng hình dạng khác nhau; chỉ chọn loài đúng hình xoắn.","en":"Both species have pili, yet their shapes differ; choose only the spiral-shaped one."}}],
          {"vi":"Vi khuẩn thường có ba dạng: hình que, hình cầu và hình xoắn. Đối chiếu bảng, chỉ loài C vừa có hình xoắn vừa có lông để bám vào bề mặt.","en":"Bacteria commonly come in rod, sphere, and spiral shapes. From the table, only Type C is both spiral-shaped and equipped with pili for attachment."},
          {"loai":"bang","cot":[{"vi":"Loài","en":"Species"},{"vi":"Hình dạng","en":"Shape"},{"vi":"Có lông","en":"Has pili"}],"hang":[[{"vi":"Loài A","en":"Type A"},{"vi":"Hình que","en":"Rod"},{"vi":"Có","en":"Yes"}],[{"vi":"Loài B","en":"Type B"},{"vi":"Hình cầu","en":"Sphere"},{"vi":"Không","en":"No"}],[{"vi":"Loài C","en":"Type C"},{"vi":"Hình xoắn","en":"Spiral"},{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng ba loài vi khuẩn: Loài A hình que có lông, Loài B hình cầu không lông, Loài C hình xoắn có lông","en":"Table of three bacteria: Type A rod with pili, Type B sphere without pili, Type C spiral with pili"}}),
        q("b6-ba-structure-tt2", "b6-bacteria", 3,
          {"vi":"Nhìn sơ đồ vi khuẩn hình que có thành tế bào, Khoa kết luận vi khuẩn này là tế bào thực vật. Khoa hiểu sai ở đâu?","en":"Seeing a rod-shaped bacterium with a cell wall, Khoa concludes it must be a plant cell. Where is Khoa's mistake?"},
          {"vi":"Vi khuẩn là tế bào nhân sơ chưa có màng nhân","en":"Bacteria are prokaryotes without a nuclear membrane"},
          [{"vi":"Vi khuẩn không bao giờ có thành tế bào nên sơ đồ vẽ sai","en":"Bacteria never have a cell wall, so the diagram is wrong","loi":{"vi":"Tế bào vi khuẩn có thành, màng, tế bào chất và vùng nhân; thành tế bào không chỉ có riêng ở thực vật.","en":"Bacterial cells do have a wall, membrane, cytoplasm, and nucleoid; cell walls are not unique to plants."}},
            {"vi":"Tế bào thực vật không có thành tế bào nên khác vi khuẩn","en":"Plant cells lack a cell wall, so they cannot match bacteria","loi":{"vi":"Tế bào thực vật có thành tế bào, nhưng khác vi khuẩn ở chỗ đã có nhân hoàn chỉnh với màng nhân.","en":"Plant cells do have a cell wall, yet they differ from bacteria by having a membrane-bound nucleus."}},
            {"vi":"Mọi vi khuẩn hình que đều là thực vật, chỉ hình cầu mới khác","en":"All rod-shaped bacteria are plants; only spherical ones differ","loi":{"vi":"Dù có hình que, hình cầu hay hình xoắn, vi khuẩn đều thuộc nhóm nhân sơ chưa có màng nhân.","en":"Whether rod, sphere, or spiral, all bacteria are prokaryotic cells without a nuclear membrane."}}],
          {"vi":"Cả vi khuẩn và thực vật đều có thành tế bào, nhưng vi khuẩn chỉ có vùng nhân (chưa có màng nhân), còn tế bào thực vật là tế bào nhân thực có màng nhân.","en":"Both bacteria and plants have cell walls, but bacteria have only a nucleoid without a nuclear membrane, whereas plant cells are eukaryotic with a true nucleus."}),
        q("b6-ba-roles-tt1", "b6-bacteria", 0,
          {"vi":"Đi đá bóng về, Nam thực hiện bốn việc trước và sau khi ăn trái cây như sơ đồ dưới đây. Cách làm của Nam sai ở đâu?","en":"After soccer, Nam follows four steps before and after eating fruit as shown below. Where is Nam's hygiene mistake?"},
          {"vi":"Cần rửa tay bằng xà phòng ít nhất 20 giây trước khi ăn","en":"Hands must be washed with soap for at least 20 seconds"},
          [{"vi":"Không nên cất trái cây thừa vào tủ lạnh vì vi khuẩn tăng nhanh","en":"Leftover fruit should stay out because cold speeds up bacteria","loi":{"vi":"Nhiệt độ lạnh trong tủ lạnh làm vi khuẩn phát triển chậm lại, giúp giữ thức ăn lâu hỏng hơn.","en":"Cold fridge temperatures slow bacterial growth and help food stay fresh longer."}},
            {"vi":"Đậy kín hộp thức ăn làm vi khuẩn có hại sinh sôi nhanh","en":"Closing a food box makes harmful bacteria multiply much faster","loi":{"vi":"Đậy kín giúp bụi và vi khuẩn bên ngoài không rơi vào. Con đọc từng việc và nghĩ xem vi khuẩn có bớt đi không.","en":"A closed box keeps out dust and germs. Read each step and ask whether it really removes or slows bacteria."}},
            {"vi":"Rửa táo dưới vòi nước làm mất hết vi khuẩn có ích","en":"Washing the apple removes helpful bacteria needed in the gut","loi":{"vi":"Rửa sạch trái cây giúp loại bỏ bụi bẩn và vi khuẩn gây hại bám ngoài vỏ.","en":"Rinsing fruit washes away dirt and harmful bacteria clinging to the peel."}}],
          {"vi":"Tráng nhanh bằng nước lã 5 giây không loại sạch vi khuẩn gây bệnh trên tay. Trước khi ăn cần rửa tay bằng xà phòng ít nhất 20 giây.","en":"A quick 5-second plain water rinse does not remove harmful bacteria. Before eating, wash hands with soap for at least 20 seconds."},
          {"loai":"day","o":[{"vi":"Tráng tay nước lã 5 giây","en":"Rinse hands with water 5s"},{"vi":"Rửa táo dưới vòi nước sạch","en":"Wash apple under clean tap"},{"vi":"Cất phần thừa vào tủ lạnh","en":"Store leftovers in fridge"},{"vi":"Đậy kín hộp thức ăn","en":"Close food box tightly"}],"alt":{"vi":"Sơ đồ bốn việc: Tráng tay nước lã 5 giây → Rửa táo dưới vòi nước sạch → Cất phần thừa vào tủ lạnh → Đậy kín hộp thức ăn","en":"Four-step flow: Rinse hands with water 5s → Wash apple under clean tap → Store leftovers in fridge → Close food box tightly"}}),
        q("b6-ba-roles-tt2", "b6-bacteria", 2,
          {"vi":"Trên thửa ruộng rộng 500 m², bác nông dân trồng luân canh cây lạc (họ đậu) để đất màu mỡ hơn mà bớt bón phân đạm. Vì sao cây lạc giúp cải tạo đất?","en":"On a 500 m² plot, a farmer rotates peanut plants (legumes) to enrich the soil with less nitrogen fertilizer. Why do peanuts enrich the soil?"},
          {"vi":"Vi khuẩn ở nốt rễ cây đậu lấy khí nitrogen tạo chất đạm","en":"Bacteria in legume root nodules turn nitrogen gas into nutrients"},
          [{"vi":"Rễ cây lạc diệt hết mọi vi khuẩn trong đất nên đất sạch hơn","en":"Peanut roots kill all soil bacteria to keep the soil clean","loi":{"vi":"Trong đất có nhiều vi khuẩn có ích giúp phân huỷ lá rụng và cố định đạm cho cây trồng.","en":"Soil holds many helpful bacteria that decompose leaves and supply nitrogen to plants."}},
            {"vi":"Lá cây lạc tự hút thẳng phân đạm hoá học trong không khí","en":"Peanut leaves directly absorb chemical fertilizer from the air","loi":{"vi":"Cây đậu không tự dùng trực tiếp khí nitrogen trong không khí mà cần nhờ vi khuẩn sống ở nốt rễ.","en":"Legumes cannot use nitrogen gas alone; they rely on helpful bacteria living in their root nodules."}},
            {"vi":"Cây lạc không cần chất đạm nên đất còn dư","en":"Peanut plants need no nitrogen, so the soil keeps it","loi":{"vi":"Cây nào cũng cần chất đạm để lớn. Con nghĩ xem cây lạc lấy thêm chất đạm nhờ ai.","en":"Every plant needs nitrogen to grow. Who helps the peanut plant get more?"}}],
          {"vi":"Vi khuẩn sống trong nốt rễ cây họ đậu (như cây lạc) lấy khí nitrogen làm ra chất đạm nuôi cây và làm giàu cho đất. Diện tích 500 m² là thông tin thừa.","en":"Bacteria in legume root nodules (such as peanuts) convert nitrogen gas into nitrogen compounds that nourish plants and enrich the soil. The 500 m² area is extra data."}),
        q("b6-vi-structure-tt1", "b6-viruses", 2,
          {"vi":"Bảng so sánh cấu tạo ba đối tượng rất nhỏ quan sát bằng kính hiển vi. Mẫu nào là virus?","en":"The table compares three tiny objects viewed with microscopes. Which sample is a virus?"},
          {"vi":"Mẫu X","en":"Sample X"},
          [{"vi":"Mẫu Y","en":"Sample Y","loi":{"vi":"Mẫu có thành tế bào và vùng nhân là tế bào vi khuẩn nhân sơ, không phải virus.","en":"A sample with a cell wall and nucleoid is a prokaryotic bacterial cell, not a virus."}},
            {"vi":"Mẫu Z","en":"Sample Z","loi":{"vi":"Mẫu có màng tế bào và nhân là tế bào nhân thực hoàn chỉnh; virus chưa có cấu tạo tế bào.","en":"A sample with a cell membrane and nucleus is a complete eukaryotic cell; viruses are non-cellular."}},
            {"vi":"Cả mẫu X và mẫu Y","en":"Both Sample X and Sample Y","loi":{"vi":"Vi khuẩn đã là một tế bào hoàn chỉnh, còn virus chưa có cấu tạo tế bào và chỉ có vỏ protein bọc lõi.","en":"Bacteria are complete cells, whereas viruses lack cellular structure and consist of a protein coat around a core."}}],
          {"vi":"Virus chưa có cấu tạo tế bào, chỉ gồm vỏ protein bọc quanh lõi vật chất di truyền, nên đó là mẫu X. Mẫu Y là tế bào nhân sơ, mẫu Z là tế bào nhân thực.","en":"Viruses are non-cellular and consist of a protein coat surrounding a genetic core, matching Sample X. Sample Y is prokaryotic and Sample Z is eukaryotic."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Lớp bọc","en":"Outer"},{"vi":"Cấu tạo","en":"Structure"}],"hang":[[{"vi":"Mẫu X","en":"Sample X"},{"vi":"Protein","en":"Protein"},{"vi":"Chưa TB","en":"Non-cell"}],[{"vi":"Mẫu Y","en":"Sample Y"},{"vi":"Thành TB","en":"Cell wall"},{"vi":"Vùng nhân","en":"Nucleoid"}],[{"vi":"Mẫu Z","en":"Sample Z"},{"vi":"Màng TB","en":"Membrane"},{"vi":"Có nhân","en":"Nucleus"}]],"alt":{"vi":"Bảng ba mẫu: Mẫu X vỏ protein chưa có cấu tạo tế bào, Mẫu Y thành TB có vùng nhân, Mẫu Z màng TB có nhân","en":"Table of three samples: Sample X protein coat non-cellular, Sample Y cell wall with nucleoid, Sample Z membrane with nucleus"}}),
        q("b6-vi-structure-tt2", "b6-viruses", 0,
          {"vi":"Vi khuẩn sữa chua lớn được trên đĩa thạch có chất dinh dưỡng. Virus cúm đặt lên đĩa ấy thì không tăng thêm. Vì sao?","en":"Yogurt bacteria grow on a dish of jelly with nutrients. Flu virus placed on the same dish does not increase. Why?"},
          {"vi":"Virus chỉ nhân lên được trong tế bào sống","en":"Viruses can only multiply inside living cells"},
          [{"vi":"Virus cần nhiều chất dinh dưỡng hơn vi khuẩn","en":"Viruses need more nutrients than bacteria","loi":{"vi":"Thêm bao nhiêu chất dinh dưỡng vào đĩa thạch cũng vậy. Con so cấu tạo của virus với một tế bào.","en":"Adding more nutrients would not help. Compare the structure of a virus with a cell."}},
            {"vi":"Virus lớn chậm nên phải chờ lâu hơn","en":"Viruses grow slowly, so you must wait longer","loi":{"vi":"Chờ thêm thì số virus vẫn không tăng. Con nhớ lại virus có phải là một tế bào không.","en":"Waiting longer changes nothing. Is a virus a cell?"}},
            {"vi":"Virus đã bị thạch làm cho chết ngay","en":"The jelly destroys the virus at once","loi":{"vi":"Thạch không phải thuốc diệt virus. Con nghĩ xem đĩa thạch đang thiếu thứ gì.","en":"Jelly is not a virus killer. What is missing from the dish?"}}],
          {"vi":"Virus chưa có cấu tạo tế bào nên không tự lớn lên, sinh sản được. Nó chỉ nhân lên khi ở trong tế bào sống.","en":"A virus has no cell structure, so it cannot grow or reproduce on its own. It multiplies only inside a living cell."}),
        q("b6-vi-roles-tt1", "b6-viruses", 3,
          {"vi":"Cuối tháng 1, một khu dân cư tiêm vaccine cúm mùa và rửa tay thường xuyên hơn. Biểu đồ ghi số ca cúm (giả sử). Nhận xét nào đúng với biểu đồ?","en":"At the end of January, a neighborhood got flu vaccines and washed hands more often. The chart shows flu cases (made up). Which statement fits the chart?"},
          {"vi":"Số ca giảm dần nhưng vẫn còn người mắc","en":"Cases went down, but some people still got sick"},
          [{"vi":"Từ tháng 2 không còn ai mắc cúm","en":"From February on, nobody had the flu","loi":{"vi":"Con đọc lại chiều cao cột tháng 2 và tháng 3.","en":"Read the February and March bars again."}},
            {"vi":"Số ca tăng đều qua ba tháng","en":"Cases rose steadily over three months","loi":{"vi":"Con đọc lần lượt ba cột từ trái sang phải.","en":"Read the three bars from left to right."}},
            {"vi":"Số ca giảm vì mọi người đều uống kháng sinh","en":"Cases fell because everyone was taking antibiotics","loi":{"vi":"Đề có nói tới kháng sinh không? Con nhớ lại kháng sinh trị được loại mầm bệnh nào.","en":"Does the question mention antibiotics? Which kind of germ do they work on?"}}],
          {"vi":"Số ca giảm từ 60 xuống 40 rồi 20, chưa hết hẳn. Vaccine và rửa tay giúp ít người mắc hơn, nhưng vẫn có thể có người bệnh.","en":"Cases fell from 60 to 40 to 20, but not to zero. Vaccines and handwashing help fewer people get sick, though some still can."},
          {"loai":"cot","donVi":{"vi":"ca","en":"cases"},"vach":10,"cot":[{"nhan":{"vi":"Tháng 1","en":"Month 1"},"so":60},{"nhan":{"vi":"Tháng 2","en":"Month 2"},"so":40},{"nhan":{"vi":"Tháng 3","en":"Month 3"},"so":20}],"alt":{"vi":"Biểu đồ cột số ca cúm giả sử: Tháng 1 là 60 ca, Tháng 2 là 40 ca, Tháng 3 là 20 ca","en":"Bar chart of hypothetical flu cases: Month 1 is 60 cases, Month 2 is 40 cases, Month 3 is 20 cases"}}),
        q("b6-vi-roles-tt2", "b6-viruses", 1,
          {"vi":"Một bạn bị chó lạ cắn xước nhẹ ở chân. Bạn khác bảo: “Vết nhỏ thôi, lau khô là xong.” Con khuyên bạn bị cắn làm gì?","en":"A stray dog gives a child a small bite on the leg. A friend says, “It’s tiny, just wipe it dry.” What do you tell the child to do?"},
          {"vi":"Rửa xà phòng dưới vòi nước 15 phút, báo người lớn đưa đi khám","en":"Wash with soap and running water 15 minutes, then see a doctor"},
          [{"vi":"Lau bằng nước muối rồi ở nhà theo dõi vài ngày","en":"Wipe with salt water and watch it at home for a few days","loi":{"vi":"Rất nguy hiểm: virus dại có thể vào qua vết cắn nhỏ, chờ có dấu hiệu bệnh thì đã muộn.","en":"Very dangerous: rabies virus can enter through a small bite, and waiting for signs is too late."}},
            {"vi":"Uống kháng sinh còn ở nhà để diệt virus","en":"Take leftover antibiotics to kill the virus","loi":{"vi":"Kháng sinh không trị được virus, và không được tự ý uống. Con nghĩ xem ai mới quyết định được cách chữa.","en":"Antibiotics do not work on viruses, and must not be taken on your own. Who can decide on treatment?"}},
            {"vi":"Băng kín vết cắn lại rồi đi học tiếp","en":"Cover the bite with a bandage and go on to school","loi":{"vi":"Rất nguy hiểm: băng kín giữ mầm bệnh lại trong vết cắn, và người lớn không biết để giúp.","en":"Very dangerous: a bandage traps germs in the bite, and no adult knows to help."}}],
          {"vi":"Bị chó mèo lạ cắn, dù vết nhỏ, cần rửa ngay bằng xà phòng dưới vòi nước sạch 15 phút rồi báo người lớn đưa đi khám ở cơ sở y tế để phòng bệnh dại.","en":"After any stray dog or cat bite, wash immediately with soap under running water for 15 minutes and tell an adult to seek medical care right away."}),
        q("b6-pf-protists-tt1", "b6-protists-fungi", 1,
          {"vi":"Bảng mô tả đặc điểm của bốn nguyên sinh vật thường học. Loài nào sống ở ao hồ, có một tế bào và tự tạo thức ăn nhờ lục lạp?","en":"The table describes four studied protists. Which species lives in ponds, has one cell, and makes its own food with chloroplasts?"},
          {"vi":"Trùng roi","en":"Euglena"},
          [{"vi":"Trùng giày","en":"Paramecium","loi":{"vi":"Trùng giày di chuyển bằng lông bơi nhưng không có lục lạp để tự quang hợp như loài cần tìm.","en":"Paramecium moves with cilia and lacks chloroplasts to photosynthesise."}},
            {"vi":"Rong mơ","en":"Sargassum","loi":{"vi":"Rong mơ là tảo đa bào sống ở biển, không phải nguyên sinh vật một tế bào ở ao hồ.","en":"Sargassum is a multicellular marine alga, not a single-celled pond protist."}},
            {"vi":"Trùng kiết lị","en":"Dysentery protist","loi":{"vi":"Trùng kiết lị sống kí sinh gây bệnh trong ruột người chứ không có lục lạp tự tạo thức ăn.","en":"The dysentery protist is a gut parasite and does not have chloroplasts to make food."}}],
          {"vi":"Theo bảng, trùng roi là nguyên sinh vật đơn bào sống ở ao hồ, vừa di chuyển bằng roi vừa có lục lạp giúp tự làm thức ăn khi có ánh sáng.","en":"From the table, Euglena is a single-celled pond protist that moves with a flagellum and contains chloroplasts to make its own food in light."},
          {"loai":"bang","cot":[{"vi":"Loài","en":"Species"},{"vi":"Đặc điểm","en":"Traits"}],"hang":[[{"vi":"Trùng giày","en":"Paramecium"},{"vi":"1 TB, lông bơi","en":"1 cell, cilia"}],[{"vi":"Trùng roi","en":"Euglena"},{"vi":"1 TB, lục lạp","en":"1 cell, green"}],[{"vi":"Rong mơ","en":"Sargassum"},{"vi":"Đa bào, biển","en":"Multi, marine"}],[{"vi":"Trùng kiết lị","en":"Dysentery"},{"vi":"Gây bệnh ruột","en":"Gut pathogen"}]],"alt":{"vi":"Bảng bốn nguyên sinh vật: Trùng giày 1 TB lông bơi, Trùng roi 1 TB lục lạp, Rong mơ đa bào ở biển, Trùng kiết lị gây bệnh ruột","en":"Table of four protists: Paramecium 1 cell cilia, Euglena 1 cell green, Sargassum multicellular marine, Dysentery gut pathogen"}}),
        q("b6-pf-protists-tt2", "b6-protists-fungi", 3,
          {"vi":"Quân ngủ trong màn mỗi tối nên nghĩ mình đã tránh được mọi bệnh do nguyên sinh vật và có thể uống thẳng nước suối chưa đun sôi. Quân hiểu sai ở đâu?","en":"Quan sleeps under a net every night, so he thinks he avoids all protist diseases and can drink unboiled stream water. Where is Quan's mistake?"},
          {"vi":"Trùng kiết lị lây qua nước và đồ ăn bẩn nên cần uống sôi","en":"Dysentery spreads via dirty water, so water must be boiled"},
          [{"vi":"Ngủ màn chỉ phòng bệnh do virus chứ không phòng được sốt rét","en":"Nets only block viral diseases and cannot prevent malaria","loi":{"vi":"Ngủ màn đúng là cách ngăn muỗi Anophen truyền trùng sốt rét, nhưng còn bệnh nguyên sinh vật khác lây qua ăn uống.","en":"Nets do block Anopheles mosquitoes that carry malaria, yet another protist disease spreads through food and water."}},
            {"vi":"Nước suối chảy liên tục không bao giờ chứa nguyên sinh vật gây bệnh","en":"Flowing stream water never contains any disease-causing protists","loi":{"vi":"Nước suối trông trong vẫn có thể lẫn trùng kiết lị và vi khuẩn; luôn cần đun sôi nước trước khi uống.","en":"Clear-looking stream water can still carry dysentery protists and bacteria; always boil drinking water."}},
            {"vi":"Mọi bệnh do nguyên sinh vật chỉ truyền qua muỗi đốt ban đêm","en":"All protist diseases spread solely through nighttime mosquito bites","loi":{"vi":"Không phải bệnh nào cũng do muỗi truyền; trùng kiết lị theo phân ra ngoài rồi lẫn vào nước và thức ăn.","en":"Not all protist diseases spread by mosquitoes; dysentery protists contaminate water and food."}}],
          {"vi":"Ngủ trong màn giúp tránh muỗi truyền trùng sốt rét, nhưng không chặn được trùng kiết lị lây qua đường ăn uống. Muốn phòng kiết lị vẫn phải uống nước đun sôi, ăn chín và rửa tay.","en":"Sleeping under a net prevents mosquito-borne malaria, not waterborne dysentery. Preventing dysentery still requires boiling water, cooking food, and washing hands."}),
        q("b6-pf-fungi-tt1", "b6-protists-fungi", 0,
          {"vi":"Tuấn làm bánh mì với nấm men theo bốn bước trong sơ đồ nhưng ủ xong bột không hề nở. Cách làm của Tuấn sai ở đâu?","en":"Tuan made bread dough with yeast in four steps below, yet the dough did not rise at all. Where is Tuan's mistake?"},
          {"vi":"Đun sôi làm chết tế bào nấm men nên bột không tạo khí nở","en":"Boiling kills yeast cells so dough cannot rise"},
          [{"vi":"Trộn đường vào bột làm nấm men ngừng hoạt động và co lại","en":"Adding sugar stops yeast from working and shrinks the dough","loi":{"vi":"Nấm men dùng đường làm thức ăn. Nấm men là sinh vật sống: con xem ở mỗi bước nó có sống được không.","en":"Yeast uses sugar as food. Yeast is alive: ask at each step whether it can survive."}},
            {"vi":"Ủ bột ở nơi ấm làm nấm men không thể quang hợp tạo khí","en":"Resting dough warm prevents yeast from photosynthesizing gas","loi":{"vi":"Nấm men không quang hợp. Nấm men là sinh vật sống: con xem ở mỗi bước nó có sống được không.","en":"Yeast does not photosynthesize. Yeast is alive: ask at each step whether it can survive."}},
            {"vi":"Nhào bột kĩ khiến nấm men biến thành nấm mốc có hại","en":"Kneading thoroughly turns baker's yeast into harmful mold","loi":{"vi":"Nấm men không biến thành loài khác được. Con xem ở mỗi bước nó có sống được không.","en":"Yeast cannot turn into another species. Ask at each step whether it can survive."}}],
          {"vi":"Nấm men là sinh vật sống dùng đường trong bột để thải khí carbon dioxide làm bánh nở. Đun sôi làm chết nấm men nên bột không nở được.","en":"Yeast is a living fungus that uses sugar to release carbon dioxide gas, making dough rise. Boiling kills the yeast so the dough stays flat."},
          {"loai":"day","o":[{"vi":"Trộn bột mì với đường","en":"Mix flour with sugar"},{"vi":"Đun sôi hỗn hợp nấm men","en":"Boil the yeast mixture"},{"vi":"Nhào bột thành khối mịn","en":"Knead into smooth dough"},{"vi":"Ủ bột nơi ấm 1 giờ","en":"Rest dough warm 1 hour"}],"alt":{"vi":"Sơ đồ làm bánh mì: Trộn bột mì với đường → Đun sôi hỗn hợp nấm men → Nhào bột thành khối mịn → Ủ bột nơi ấm 1 giờ","en":"Bread-making flow: Mix flour with sugar → Boil the yeast mixture → Knead into smooth dough → Rest dough warm 1 hour"}}),
        q("b6-pf-fungi-tt2", "b6-protists-fungi", 2,
          {"vi":"Trên khúc gỗ ẩm, nhóm học sinh thấy một loại nấm thân gồm các sợi mảnh và không có màu xanh. Nhóm còn thiếu thông tin gì để xếp nó vào nấm đảm, nấm túi hay nấm tiếp hợp?","en":"On damp wood, students find a non-green fungus made of thin filaments. What extra information do they need to classify it as club, sac, or zygote fungus?"},
          {"vi":"Đặc điểm cơ quan sinh sản như mũ có phiến, túi hay bào tử","en":"Its reproductive structure such as gills, sacs, or spore bodies"},
          [{"vi":"Chiều dài chính xác của khúc gỗ mục nơi cây nấm đang mọc","en":"The exact length of the rotting log where the fungus grows","loi":{"vi":"Kích thước khúc gỗ chỉ là nơi sống, không phải dấu hiệu phân loại các nhóm nấm.","en":"Log size only describes the habitat, not the traits used to separate fungal groups."}},
            {"vi":"Nấm đó có quang hợp được dưới ánh nắng Mặt Trời hay không","en":"Whether that fungus can photosynthesize in bright sunlight","loi":{"vi":"Mọi loài nấm đều không có lục lạp và không quang hợp, nên đặc điểm này không giúp tách ba nhóm nấm.","en":"All fungi lack chloroplasts and cannot photosynthesize, so that does not separate the three fungal groups."}},
            {"vi":"Màu sắc của thân nấm có sặc sỡ hay nhạt màu như nấm rơm","en":"Whether the fungus color is bright or pale like straw mushrooms","loi":{"vi":"Màu sắc không phải tiêu chí phân nhóm nấm và cũng không phân biệt được nấm ăn được hay nấm độc.","en":"Color neither separates fungal groups nor tells edible mushrooms from poisonous ones."}}],
          {"vi":"Nhiều loại nấm đều có thân dạng sợi mảnh và không có lục lạp. Để xếp vào nấm đảm, nấm túi hay nấm tiếp hợp, cần quan sát thêm cấu tạo cơ quan sinh sản của chúng.","en":"Many fungi have thin filaments and lack chloroplasts. Classifying a fungus as club, sac, or zygote fungus requires observing its reproductive structures."}),
        q("b6-lm-yoghurt-tt1", "b6-lab-microbes", 2,
          {"vi":"Khi ủ sữa chua trong thùng mỏng, nhiệt kế ghi nhiệt độ lúc mới ủ và sau 3 giờ như hình. Sau 8 giờ sữa vẫn lỏng. Nguyên nhân hợp lí nhất là gì?","en":"While incubating yoghurt in a thin box, thermometers show the start and 3-hour temperatures below. After 8 hours the milk is still runny. What is the likeliest reason?"},
          {"vi":"Nhiệt độ giảm quá thấp dưới 40–45 °C nên vi khuẩn lactic chậm lại","en":"Temperature fell below 40–45 °C, slowing lactic acid bacteria"},
          [{"vi":"Nhiệt độ 44 °C lúc đầu quá nóng làm chết hết vi khuẩn lactic","en":"Starting at 44 °C was too hot and killed all bacteria","loi":{"vi":"Mức 40–45 °C là khoảng nhiệt độ thích hợp cho vi khuẩn lactic hoạt động; hãy xem điều xảy ra sau 3 giờ.","en":"The 40–45 °C range is ideal for lactic acid bacteria; look at what happened after 3 hours."}},
            {"vi":"Nhiệt độ 24 °C làm vi khuẩn lactic biến acid ngược lại thành đường","en":"At 24 °C, bacteria turn acid back into milk sugar","loi":{"vi":"Nhiệt độ thấp chỉ làm vi khuẩn hoạt động chậm lại chứ không đổi ngược quá trình lên men.","en":"Lower temperature slows bacterial activity rather than reversing fermentation."}},
            {"vi":"Ủ sữa chua cần để ngăn đá ngay từ đầu cho nhanh đặc","en":"Yoghurt must be placed in the freezer right away to thicken","loi":{"vi":"Sữa chua chỉ cất vào ngăn mát tủ lạnh sau khi đã ủ ấm và đông lại.","en":"Yoghurt goes into the refrigerator only after warm incubation has thickened it."}}],
          {"vi":"Vi khuẩn lactic hoạt động tốt quanh 40–45 °C. Nhiệt độ lúc đầu 44 °C phù hợp, nhưng sau 3 giờ tụt xuống 24 °C khiến vi khuẩn làm việc rất chậm nên sữa không đông.","en":"Lactic acid bacteria thrive around 40–45 °C. Starting at 44 °C was fine, but dropping to 24 °C slowed the bacteria too much for the milk to set."},
          {"loai":"nhiet-ke","cot":[{"do":44,"nhan":{"vi":"Lúc đầu","en":"Start"}},{"do":24,"nhan":{"vi":"Sau 3 giờ","en":"After 3h"}}],"alt":{"vi":"Hai nhiệt kế ủ sữa chua: Lúc đầu 44 °C, Sau 3 giờ giảm xuống 24 °C","en":"Two yoghurt thermometers: Start 44 °C, After 3h dropped to 24 °C"}}),
        q("b6-lm-yoghurt-tt2", "b6-lab-microbes", 0,
          {"vi":"Minh cùng người lớn làm sữa chua theo bốn bước dưới đây. Cách làm của Minh mất an toàn ở đâu?","en":"Minh made homemade yoghurt with an adult following the four steps below. Where is the safety mistake?"},
          {"vi":"Sữa chua có mùi lạ có thể đã hỏng, phải bỏ ngay không nếm","en":"Odd-smelling yoghurt may be spoiled; discard without tasting"},
          [{"vi":"Pha sữa ấm 42 °C làm sữa bị vón cục và sinh độc tố","en":"Mixing milk at 42 °C creates lumps and harmful toxins","loi":{"vi":"Sữa ấm khoảng 40–45 °C hợp với vi khuẩn lactic. Con đọc từng bước và nghĩ xem bước nào có thể làm người bị bệnh.","en":"Milk at 40–45 °C suits lactic acid bacteria. Read each step and ask which could make a person ill."}},
            {"vi":"Trộn sữa chua giống vào sữa ấm khiến vi khuẩn có hại tăng nhanh","en":"Mixing starter into warm milk multiplies harmful bacteria","loi":{"vi":"Sữa chua giống mang vi khuẩn có ích vào sữa. Con đọc từng bước và nghĩ xem bước nào có thể làm người bị bệnh.","en":"The starter brings in helpful bacteria. Read each step and ask which could make a person ill."}},
            {"vi":"Ủ ấm trong thùng kín 8 giờ làm mất chất dinh dưỡng sữa","en":"Incubating 8 hours in a closed box destroys milk nutrients","loi":{"vi":"Thùng kín giữ ấm cho sữa đông đều. Con đọc từng bước và nghĩ xem bước nào có thể làm người bị bệnh.","en":"A closed box keeps the milk warm so it sets evenly. Read each step and ask which could make a person ill."}}],
          {"vi":"Sữa chua nhà làm nếu có mùi lạ, đổi màu, nổi mốc hoặc không đông là dấu hiệu đã hỏng do vi sinh vật có hại. Phải bỏ đi ngay, tuyệt đối không nếm thử.","en":"Homemade yoghurt with an odd smell, discoloration, mold, or runny texture may be spoiled by harmful microbes. Discard it right away and never taste it."},
          {"loai":"day","o":[{"vi":"Người lớn pha sữa ấm 42 °C","en":"Adult mixes 42 °C milk"},{"vi":"Trộn đều sữa chua giống","en":"Stir in yoghurt starter"},{"vi":"Ủ ấm 8 giờ trong thùng kín","en":"Incubate warm 8h in box"},{"vi":"Thấy hũ có mùi lạ vẫn nếm","en":"Taste jar with odd smell"}],"alt":{"vi":"Sơ đồ bốn bước làm sữa chua: Người lớn pha sữa ấm 42 °C → Trộn đều sữa chua giống → Ủ ấm 8 giờ trong thùng kín → Thấy hũ có mùi lạ vẫn nếm","en":"Four yoghurt steps: Adult mixes 42 °C milk → Stir in yoghurt starter → Incubate warm 8h in box → Taste jar with odd smell"}}),
        q("b6-lm-observe-tt1", "b6-lab-microbes", 3,
          {"vi":"Trong giờ thực hành, mẫu vỏ cam mốc được đặt trong hộp nhựa trong đậy kín để soi bằng kính lúp. Đức định mở nắp hộp đưa sát mũi ngửi thử. Vì sao việc đó mất an toàn?","en":"In lab, a moldy orange peel is kept in a sealed clear box for viewing with a hand lens. Đức wants to open the lid and sniff closely. Why is this unsafe?"},
          {"vi":"Bào tử mốc rất nhẹ, bay vào mũi dễ gây ho hoặc dị ứng","en":"Mold spores enter the nose, causing cough or allergy"},
          [{"vi":"Mở nắp hộp làm ánh sáng lọt vào khiến nấm mốc tan biến ngay","en":"Opening the lid lets light in and melts the mold immediately","loi":{"vi":"Nấm mốc không tan biến vì ánh sáng; nguy hiểm thật sự đến từ những hạt bào tử rất nhẹ bay trong không khí.","en":"Mold does not melt in light; the real hazard comes from tiny airborne spores."}},
            {"vi":"Vỏ cam mốc sẽ phát nhiệt rất nóng khi gặp không khí bên ngoài","en":"Moldy orange peel heats up dangerously when exposed to air","loi":{"vi":"Mẫu mốc không nóng lên gây bỏng; hãy nhớ nấm mốc sinh sản bằng bộ phận nào rất nhỏ và dễ bay.","en":"Moldy peel does not heat up to burn you; recall what tiny airborne particles mold releases."}},
            {"vi":"Kính lúp chỉ phóng to được khi hộp nhựa luôn được đóng thật kín","en":"A hand lens only magnifies objects inside a tightly sealed box","loi":{"vi":"Đóng kín hộp là để giữ an toàn hô hấp cho học sinh chứ không phải để kính lúp hoạt động.","en":"Keeping the box sealed protects your breathing, not the hand lens's ability to magnify."}}],
          {"vi":"Nấm mốc sinh sản bằng bào tử rất nhỏ và nhẹ, dễ bay theo hơi thở vào đường hô hấp gây ho hoặc dị ứng. Vì vậy luôn quan sát mốc qua hộp kín và không ngửi.","en":"Mold reproduces via tiny, lightweight spores that can be inhaled and trigger coughing or allergies. Always observe mold through a sealed container and never sniff it."}),
        q("b6-lm-observe-tt2", "b6-lab-microbes", 1,
          {"vi":"Từ hộp sữa chua không đường nặng 100 g, cô giáo chỉ lấy một ít khuấy đều vào 10 mL nước cất trước khi nhỏ lên lam kính soi vi khuẩn. Vì sao cần pha loãng như vậy?","en":"From a 100 g cup of plain yoghurt, the teacher stirs a tiny bit into 10 mL of distilled water before placing a drop on a slide. Why dilute it first?"},
          {"vi":"Sữa đặc che sáng và vi khuẩn dày đặc, pha loãng giúp thấy rõ","en":"Thick yoghurt blocks light; diluting separates tiny bacteria"},
          [{"vi":"Nước cất làm từng tế bào vi khuẩn lactic phình to gấp trăm lần","en":"Distilled water makes each bacterium swell a hundred times larger","loi":{"vi":"Nước cất không phóng to vi khuẩn; độ phóng đại do kính hiển vi tạo ra, còn pha loãng giúp mẫu mỏng và thưa hơn.","en":"Water does not magnify bacteria; the microscope magnifies, while dilution thins and separates the sample."}},
            {"vi":"Pha loãng để vi khuẩn chết, khỏi lây bệnh","en":"Diluting kills the bacteria so nobody gets ill","loi":{"vi":"Vi khuẩn sữa chua là loài có ích và vẫn sống trong nước. Con nghĩ xem ánh sáng đi qua mẫu đặc thế nào.","en":"Yogurt bacteria are helpful and stay alive in water. How does light pass through a thick sample?"}},
            {"vi":"Nước cất nhuộm màu xanh cho vi khuẩn để dễ phân biệt với sữa","en":"Distilled water dyes bacteria blue to stand out from milk","loi":{"vi":"Nước cất trong suốt không có màu; mục đích chính là làm loãng nền sữa đặc để ánh sáng đi qua.","en":"Distilled water is colorless; its purpose is to thin the dense yoghurt so light passes through."}}],
          {"vi":"Sữa chua nguyên chất đặc, ánh sáng khó xuyên qua và vi khuẩn chồng chất lên nhau. Pha loãng với nước cất giúp tách thưa vi khuẩn để dễ quan sát dưới kính hiển vi. Số 100 g thừa.","en":"Undiluted yoghurt is dense, blocking light and crowding bacteria. Diluting with distilled water thins the sample so bacteria are clearly visible under the microscope. 100 g is extra."})
      ]
    },
    {
      id: "sinhhoc6-ud-cay-con-vat", title: {"vi":"Sinh học 6 · Thực vật, động vật trong đời thực","en":"Biology 6 · Plants and animals in real life"}, goal: GOAL,
      levels: [
        lv("b6-pl-groups", "Nhận biết các nhóm thực vật", "Recognising plant groups"),
        lv("b6-pl-roles", "Vai trò và tác hại của thực vật", "Roles and harms of plants"),
        lv("b6-an-groups", "Nhận biết các nhóm động vật", "Recognising animal groups"),
        lv("b6-an-roles", "Vai trò và tác hại của động vật", "Roles and harms of animals"),
        lv("b6-bd-what", "Đa dạng sinh học và nơi sống", "Biodiversity and habitats"),
        lv("b6-bd-protect", "Vai trò và bảo vệ đa dạng sinh học", "Value and protection of biodiversity"),
        lv("b6-lf-groups", "Nhận biết nhóm thực vật, động vật qua mẫu thật", "Identifying plant and animal groups from samples"),
        lv("b6-lf-fieldwork", "Dụng cụ, ghi chép và an toàn khi đi thực địa", "Tools, records and safety on field trips")
      ],
      questions: [
        q("b6-pl-groups-tt1", "b6-plants", 1,
          {"vi":"Bảng ghi đặc điểm ba loài cây trồng trong vườn trường. Cây nào thuộc ngành Dương xỉ?","en":"The table lists traits of three plants in the school garden. Which plant belongs to the Fern group?"},
          {"vi":"Cây Z","en":"Plant Z"},
          [{"vi":"Cây X","en":"Plant X","loi":{"vi":"Cây sinh sản bằng bào tử nhưng không có mạch dẫn thuộc ngành Rêu, không phải Dương xỉ.","en":"A spore-producing plant without vascular vessels belongs to Mosses, not Ferns."}},
            {"vi":"Cây Y","en":"Plant Y","loi":{"vi":"Cây có mạch dẫn và hạt nằm trên nón thuộc thực vật hạt trần; dương xỉ sinh sản bằng bào tử.","en":"A vascular plant with seeds on cones is a gymnosperm; ferns reproduce by spores."}},
            {"vi":"Cả cây X và cây Z","en":"Both Plant X and Plant Z","loi":{"vi":"Cả rêu và dương xỉ đều có bào tử, nhưng chỉ dương xỉ có mạch dẫn trong thân.","en":"Both mosses and ferns produce spores, yet only ferns have vascular vessels."}}],
          {"vi":"Ngành Dương xỉ có mạch dẫn, rễ thật và sinh sản bằng bào tử, đúng với cây Z. Cây X là rêu (chưa có mạch dẫn), còn cây Y là thực vật hạt trần.","en":"Ferns have vascular vessels, true roots, and reproduce by spores, matching Plant Z. Plant X is moss (no vessels), and Plant Y is a gymnosperm."},
          {"loai":"bang","cot":[{"vi":"Cây","en":"Plant"},{"vi":"Mạch dẫn","en":"Vessels"},{"vi":"Sinh sản","en":"Reprod."}],"hang":[[{"vi":"Cây X","en":"Plant X"},{"vi":"Không","en":"No"},{"vi":"Bào tử","en":"Spores"}],[{"vi":"Cây Y","en":"Plant Y"},{"vi":"Có","en":"Yes"},{"vi":"Hạt nón","en":"Cone seed"}],[{"vi":"Cây Z","en":"Plant Z"},{"vi":"Có","en":"Yes"},{"vi":"Bào tử","en":"Spores"}]],"alt":{"vi":"Bảng ba cây: Cây X không mạch dẫn sinh sản bào tử, Cây Y có mạch dẫn hạt trên nón, Cây Z có mạch dẫn sinh sản bào tử","en":"Table of three plants: Plant X no vessels spores, Plant Y vessels cone seeds, Plant Z vessels spores"}}),
        q("b6-pl-groups-tt2", "b6-plants", 3,
          {"vi":"Chậu dương xỉ xanh tốt, mặt dưới lá có nhiều đốm nâu nhỏ xếp thành hàng đều. Anh Huy định phun thuốc vì tưởng là sâu bệnh. Các đốm ấy là gì?","en":"A healthy potted fern has many small brown spots in neat rows under its leaves. Huy wants to spray it, thinking it is sick. What are the spots?"},
          {"vi":"Nơi chứa bào tử để dương xỉ sinh sản","en":"Where the spores for reproduction are kept"},
          [{"vi":"Hạt của cây dương xỉ sắp rụng","en":"Fern seeds about to fall","loi":{"vi":"Con nhớ lại dương xỉ sinh sản bằng gì, có ra hoa không.","en":"How does a fern reproduce? Does it have flowers?"}},
            {"vi":"Trứng của một loài sâu ăn lá","en":"Eggs of a leaf-eating insect","loi":{"vi":"Cây vẫn xanh tốt, đốm lại xếp đều trên nhiều lá. Con nhớ lại cách dương xỉ sinh sản.","en":"The plant is healthy and the spots are evenly spaced on many leaves. How do ferns reproduce?"}},
            {"vi":"Nụ hoa nhỏ chưa nở của cây","en":"Tiny flower buds that have not opened","loi":{"vi":"Con nhớ lại nhóm cây nào có hoa, dương xỉ có trong nhóm ấy không.","en":"Which plant group has flowers? Is a fern in it?"}}],
          {"vi":"Dương xỉ không có hoa, không có hạt. Các đốm nâu dưới lá chứa bào tử để sinh ra cây mới, nên không cần phun thuốc.","en":"Ferns have no flowers or seeds. The brown spots hold spores that make new plants, so no spray is needed."}),
        q("b6-pl-roles-tt1", "b6-plants", 0,
          {"vi":"Buổi trưa, hai nhiệt kế đo nhiệt độ không khí ở sân bê tông nắng và dưới tán hàng cây bàng như hình. Dưới tán cây mát hơn bao nhiêu độ và nhờ đâu?","en":"At noon, two thermometers measure air temperature on a sunny concrete yard and under shade trees below. How many °C cooler is it under the trees, and why?"},
          {"vi":"Mát hơn 6 °C, nhờ tán lá che nắng và thoát hơi nước","en":"6 °C cooler, as leaves block sunlight and release water vapor"},
          [{"vi":"Mát hơn 4 °C, nhờ thân cây hút hết hơi nóng từ mặt sân","en":"4 °C cooler, because tree trunks absorb heat from the yard","loi":{"vi":"Hãy kiểm tra lại hiệu số giữa hai mức nhiệt độ trên hình và nhớ hai tác dụng làm mát của lá cây.","en":"Recheck the temperature difference on the thermometers and recall how leaves cool the air."}},
            {"vi":"Mát hơn 6 °C, nhờ lá cây ngừng thoát hơi nước buổi trưa","en":"6 °C cooler, because leaves stop releasing water vapor at noon","loi":{"vi":"Chênh lệch nhiệt độ đã đúng, nhưng chính quá trình lá thoát hơi nước cùng tán lá che nắng mới giúp không khí mát hơn.","en":"The temperature difference is right, but cooling comes from shade and leaves releasing water vapor."}},
            {"vi":"Mát hơn 8 °C, nhờ rễ cây giữ nước nên mặt sân không nóng","en":"8 °C cooler, because roots hold water beneath the concrete yard","loi":{"vi":"Hãy đọc kĩ vạch chia của hai nhiệt kế và nhớ vai trò che nắng, thoát hơi nước của tán lá.","en":"Read both thermometer readings carefully and recall how the canopy cools the air."}}],
          {"vi":"Chênh lệch nhiệt độ là 38 − 32 = 6 °C (thử lại: 32 + 6 = 38 °C). Dưới tán cây mát hơn nhờ lá che ánh nắng trực tiếp và thoát hơi nước.","en":"The difference is 38 − 32 = 6 °C (check: 32 + 6 = 38 °C). Under trees it is cooler because leaves shade the ground and transpire water vapor."},
          {"loai":"nhiet-ke","cot":[{"do":38,"nhan":{"vi":"Sân nắng","en":"Sunny yard"}},{"do":32,"nhan":{"vi":"Dưới tán","en":"Under trees"}}],"alt":{"vi":"Hai nhiệt kế buổi trưa: Sân nắng 38 °C, Dưới tán cây 32 °C","en":"Two noon thermometers: Sunny yard 38 °C, Under trees 32 °C"}}),
        q("b6-pl-roles-tt2", "b6-plants", 2,
          {"vi":"Một xã muốn chọn loài cây trồng trên sườn đồi dốc để giữ đất chống xói mòn. Phiếu giới thiệu loài cây M chỉ ghi \"cây cao khoảng 3 m\". Còn thiếu thông tin quan trọng nào?","en":"A village wants trees for a steep hillside to prevent soil erosion. The profile for Species M only says \"grows about 3 m tall\". What key information is missing?"},
          {"vi":"Bộ rễ có bám chắc giữ đất và tán lá che mưa tốt không","en":"Whether its roots grip soil and canopy cushions rain"},
          [{"vi":"Màu sắc của hoa cây M có đẹp và thơm vào mùa xuân không","en":"Whether Species M has pretty, fragrant flowers in spring","loi":{"vi":"Màu sắc hay hương thơm của hoa không giúp giữ đất trên sườn đồi khi mưa lớn.","en":"Flower color or scent does not hold hillside soil in place during heavy rain."}},
            {"vi":"Quả của cây M bán được bao nhiêu tiền","en":"How much money the fruit of Species M sells for","loi":{"vi":"Bán được quả cũng tốt, nhưng xã đang muốn giữ đất. Con nghĩ xem bộ phận nào của cây chạm vào đất.","en":"Selling fruit is nice, but the goal is to hold the soil. Which part of the plant touches the soil?"}},
            {"vi":"Lá cây M có rụng hết ngay sau mỗi trận mưa nhỏ hay không","en":"Whether Species M sheds every leaf after a light drizzle","loi":{"vi":"Cần biết trực tiếp đặc điểm bộ rễ bám đất và tán lá che chắn mưa của cây trên đất dốc.","en":"Focus directly on how well the root system anchors soil and how the canopy shields against rain."}}],
          {"vi":"Chiều cao 3 m chưa đủ để biết cây giữ đất tốt không. Cần biết thêm bộ rễ có phát triển, đan chắc để giữ đất và tán lá có đỡ bớt lực mưa rơi không.","en":"Height alone does not show erosion resistance. We also need to know whether the roots anchor soil firmly and the canopy cushions heavy rainfall."}),
        q("b6-an-groups-tt1", "b6-animals", 2,
          {"vi":"Bảng ghi đặc điểm cơ thể của ba con vật trong buổi tham quan thiên nhiên. Con nào thuộc nhóm Lưỡng cư?","en":"The table lists body traits of three animals seen on a nature visit. Which animal belongs to Amphibians?"},
          {"vi":"Con 2","en":"Animal 2"},
          [{"vi":"Con 1","en":"Animal 1","loi":{"vi":"Động vật có xương sống và lớp da vảy khô thuộc nhóm Bò sát, khác với lớp da của Lưỡng cư.","en":"A vertebrate with dry scaly skin belongs to Reptiles, unlike the skin of Amphibians."}},
            {"vi":"Con 3","en":"Animal 3","loi":{"vi":"Con vật không có xương sống thuộc nhóm động vật không xương sống, còn Lưỡng cư có xương sống.","en":"An animal without a backbone is an invertebrate, whereas Amphibians are vertebrates."}},
            {"vi":"Cả con 1 và con 2","en":"Both Animal 1 and Animal 2","loi":{"vi":"Cả hai đều có xương sống nhưng lớp da khác nhau; hãy đối chiếu lớp da đặc trưng của Lưỡng cư.","en":"Both have backbones yet different skin coverings; check the skin type specific to Amphibians."}}],
          {"vi":"Lưỡng cư là động vật có xương sống có lớp da ẩm trơn giúp trao đổi khí, đúng với con 2. Con 1 là bò sát (vảy khô), còn con 3 là động vật không xương sống.","en":"Amphibians are vertebrates with moist skin that aids breathing, matching Animal 2. Animal 1 is a reptile (dry scales), and Animal 3 is an invertebrate."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Xương","en":"Backbone"},{"vi":"Lớp da","en":"Skin"}],"hang":[[{"vi":"Con 1","en":"Animal 1"},{"vi":"Có","en":"Yes"},{"vi":"Vảy khô","en":"Dry scale"}],[{"vi":"Con 2","en":"Animal 2"},{"vi":"Có","en":"Yes"},{"vi":"Da ẩm","en":"Moist"}],[{"vi":"Con 3","en":"Animal 3"},{"vi":"Không","en":"No"},{"vi":"Vỏ cứng","en":"Hard"}]],"alt":{"vi":"Bảng ba con vật: Con 1 có xương sống vảy khô, Con 2 có xương sống da ẩm, Con 3 không xương sống vỏ cứng","en":"Table of three animals: Animal 1 backbone dry scales, Animal 2 backbone moist skin, Animal 3 no backbone hard shell"}}),
        q("b6-an-groups-tt2", "b6-animals", 0,
          {"vi":"Chiều tối thấy đàn dơi bay quanh đèn đường, Chi kết luận dơi thuộc nhóm Chim vì có cánh và bay giỏi. Chi hiểu sai ở đâu?","en":"Seeing bats fly near a streetlight at dusk, Chi concludes bats belong to Birds because they have wings and fly well. Where is Chi wrong?"},
          {"vi":"Dơi thuộc nhóm Thú vì có lông mao và nuôi con bằng sữa","en":"Bats belong to Mammals because they have fur and nurse with milk"},
          [{"vi":"Dơi thuộc nhóm Chân khớp vì bay vào ban đêm giống bướm đêm","en":"Bats belong to Arthropods because they fly at night like moths","loi":{"vi":"Dơi là động vật có xương sống, không phải chân khớp; hãy nhớ lớp da và cách nuôi con của dơi.","en":"Bats are vertebrates, not arthropods; recall bats' body covering and how they feed their young."}},
            {"vi":"Dơi thuộc nhóm Bò sát vì có lớp cánh da không có lông vũ","en":"Bats belong to Reptiles because their wings lack bird feathers","loi":{"vi":"Không có lông vũ không có nghĩa là bò sát; thân dơi có lông mao và dơi mẹ nuôi con bằng sữa.","en":"Lacking feathers does not make an animal a reptile; bats have fur and feed their young milk."}},
            {"vi":"Mọi động vật có cánh bay được đều phải xếp chung vào nhóm Chim","en":"Every winged animal that flies must be placed in the Bird group","loi":{"vi":"Côn trùng và dơi đều bay được nhưng không phải chim; nhóm Chim có đặc điểm đặc trưng là lông vũ.","en":"Insects and bats also fly yet are not birds; birds are characterized by feathers."}}],
          {"vi":"Xếp nhóm động vật dựa vào đặc điểm cơ thể chứ không chỉ dựa vào việc biết bay. Dơi có lông mao, thở bằng phổi và nuôi con bằng sữa nên thuộc nhóm Thú.","en":"Animal groups depend on body traits, not just flight. Bats have fur, breathe with lungs, and nurse their young with milk, placing them in Mammals."}),
        q("b6-an-roles-tt1", "b6-animals", 3,
          {"vi":"Biểu đồ ghi số giun đất giả sử đếm được trên 1 m² đất ở ba luống rau cùng loại đất. Luống nào có khả năng đất tơi xốp nhất nhờ hoạt động của giun đất?","en":"The chart shows hypothetical earthworm counts per 1 m² in three vegetable beds with the same soil. Which bed is likely the loosest thanks to earthworms?"},
          {"vi":"Luống C, vì nhiều giun đất đào hang giúp đất tơi xốp","en":"Bed C, since more earthworms burrow and loosen the soil"},
          [{"vi":"Luống A, vì ít giun đất ăn rễ nên đất giữ nguyên độ xốp","en":"Bed A, since fewer worms eat roots and keep soil loose","loi":{"vi":"Giun đất không phá rễ rau mà đào hang giúp không khí và nước thấm tốt hơn, làm đất tơi xốp.","en":"Earthworms do not destroy vegetable roots; their burrows aerate and loosen the soil."}},
            {"vi":"Luống B, vì quá nhiều giun ở luống C làm đất nén chặt lại","en":"Bed B, since too many worms in Bed C pack soil tight","loi":{"vi":"Hoạt động đào hang của giun đất tạo các khe hở làm đất thoáng khí chứ không làm nén chặt đất.","en":"Earthworm burrowing creates air passages that loosen soil rather than compacting it."}},
            {"vi":"Ba luống như nhau, vì giun đất không ảnh hưởng đến độ xốp","en":"All three beds are equal because worms do not affect soil","loi":{"vi":"Giun đất là động vật có ích cho trồng trọt nhờ khả năng đào hang làm đất tơi xốp hơn.","en":"Earthworms benefit farming specifically by burrowing and making soil looser."}}],
          {"vi":"Giun đất đào hang trong đất giúp đất tơi xốp và thoáng khí. Theo biểu đồ, luống C có nhiều giun đất nhất (35 con/m²) nên đất có khả năng tơi xốp nhất.","en":"Earthworms dig burrows that loosen and aerate soil. Bed C has the highest earthworm count (35 per m²), so its soil is likely the loosest."},
          {"loai":"cot","donVi":{"vi":"con","en":"worms"},"vach":5,"cot":[{"nhan":{"vi":"Luống A","en":"Bed A"},"so":5},{"nhan":{"vi":"Luống B","en":"Bed B"},"so":20},{"nhan":{"vi":"Luống C","en":"Bed C"},"so":35}],"alt":{"vi":"Biểu đồ cột số giun đất giả sử trên 1 m²: Luống A là 5 con, Luống B là 20 con, Luống C là 35 con","en":"Bar chart of hypothetical earthworms per 1 m²: Bed A 5 worms, Bed B 20 worms, Bed C 35 worms"}}),
        q("b6-an-roles-tt2", "b6-animals", 1,
          {"vi":"Khi lúa đã cứng cây, bác nông dân thả vịt vào ruộng. Vịt ăn ốc và cỏ non, thải phân xuống nước. Vịt giúp ruộng lúa thế nào?","en":"When the rice stems are firm, a farmer lets ducks into the field. They eat snails and young weeds and drop manure in the water. How do they help the rice?"},
          {"vi":"Bớt ốc, bớt cỏ và thêm chất dinh dưỡng cho lúa","en":"Fewer snails and weeds, more nutrients for rice"},
          [{"vi":"Chỉ thêm chất dinh dưỡng cho lúa","en":"Only more nutrients for the rice","loi":{"vi":"Con đọc lại xem vịt còn ăn những gì. Những thứ ấy có lợi hay có hại cho lúa?","en":"Read again what the ducks eat. Are those things good or bad for the rice?"}},
            {"vi":"Chỉ bớt ốc cắn lúa","en":"Only fewer snails biting the rice","loi":{"vi":"Con đọc lại mọi việc vịt làm trong ruộng, rồi xét từng việc.","en":"Read again everything the ducks do in the field and check each one."}},
            {"vi":"Không giúp gì, vì vịt chỉ kiếm ăn cho mình","en":"No help, since the ducks are only feeding themselves","loi":{"vi":"Vịt kiếm ăn thật, nhưng số ốc và cỏ trong ruộng thay đổi thế nào?","en":"They are feeding, but what happens to the number of snails and weeds?"}}],
          {"vi":"Vịt ăn ốc cắn lúa và cỏ giành chất dinh dưỡng của lúa; phân vịt lại nuôi cây. Một con vật có thể có ích theo nhiều cách.","en":"Ducks eat snails that bite the rice and weeds that compete with it, and their manure feeds the plants. One animal can help in several ways."}),
        q("b6-bd-what-tt1", "b6-biodiversity", 1,
          {"vi":"Lớp con được trồng 20 cây con trong vườn trường. Cách chọn nào làm vườn đa dạng sinh học hơn cả?","en":"Your class may plant 20 young plants in the school garden. Which choice gives the garden the most biodiversity?"},
          {"vi":"5 loài, mỗi loài 4 cây","en":"5 species, 4 plants each"},
          [{"vi":"1 loài, 20 cây thật to khoẻ","en":"1 species, 20 big healthy plants","loi":{"vi":"Cây to khoẻ rất tốt, nhưng trong vườn có mấy loại sinh vật khác nhau?","en":"Big healthy plants are good, but how many different kinds would there be?"}},
            {"vi":"2 loài, mỗi loài 10 cây","en":"2 species, 10 plants each","loi":{"vi":"Cách này đã hơn trồng một loài. Con so số loài của cả bốn cách.","en":"That beats a single species. Compare the number of species in all four choices."}},
            {"vi":"1 loài có hoa nhiều màu, 20 cây","en":"1 species with many flower colors, 20 plants","loi":{"vi":"Hoa khác màu nhưng có phải khác loài không? Con đếm số loài của từng cách.","en":"The colors differ, but are they different species? Count the species in each choice."}}],
          {"vi":"Cùng 20 cây, cách nào nhiều loài hơn thì đa dạng hơn. 5 loài còn cho chỗ ở và thức ăn cho nhiều loài vật khác nhau.","en":"With 20 plants each time, more species means more biodiversity. Five species also give homes and food to more kinds of animals."}),
        q("b6-bd-what-tt2", "b6-biodiversity", 3,
          {"vi":"Xem ảnh sa mạc cát khô nóng, Tùng kết luận hoang mạc hoàn toàn không có sinh vật nào sống được. Tùng hiểu sai ở đâu?","en":"Looking at photos of a hot dry desert, Tung concludes that no living organisms can survive in a desert at all. Where is Tung wrong?"},
          {"vi":"Hoang mạc ít loài nhưng vẫn có xương rồng, thằn lằn chịu khô","en":"Deserts have fewer species yet host cacti and lizards"},
          [{"vi":"Hoang mạc có số loài cây nhiều ngang bằng với rừng mưa nhiệt đới","en":"Deserts hold just as many plant species as tropical rainforests","loi":{"vi":"Do rất thiếu nước, hoang mạc có ít loài hơn hẳn rừng mưa, nhưng không phải hoàn toàn không có sự sống.","en":"Because water is scarce, deserts have far fewer species than rainforests, yet they are not lifeless."}},
            {"vi":"Ở hoang mạc chỉ có động vật sinh sống, không thể có thực vật","en":"Only animals can survive in deserts, with no plants at all","loi":{"vi":"Hoang mạc vẫn có những loài thực vật chịu khô giỏi như xương rồng làm nơi ở và thức ăn cho động vật.","en":"Deserts still support drought-tolerant plants like cacti that provide food and shelter."}},
            {"vi":"Chỉ vùng băng giá gần cực có sinh vật, còn hoang mạc thì không","en":"Only icy polar regions have life while hot deserts have none","loi":{"vi":"Cả vùng lạnh gần cực lẫn hoang mạc khô nóng đều có những loài riêng thích nghi được với môi trường đó.","en":"Both cold polar zones and hot dry deserts have specialised species adapted to those conditions."}}],
          {"vi":"Mỗi môi trường sống đều có những loài riêng thích nghi với nó. Hoang mạc tuy khô nóng và ít loài hơn rừng mưa nhưng vẫn có xương rồng, thằn lằn và nhiều loài chịu khô giỏi.","en":"Every habitat has species adapted to it. Though dry and less diverse than rainforests, deserts still support cacti, lizards, and other drought-tolerant life."}),
        q("b6-bd-protect-tt1", "b6-biodiversity", 0,
          {"vi":"Sau khi ngừng chặt phá và trồng bổ sung nhiều loài cây ngập mặn, số loài chim giả sử đếm được qua 4 năm như biểu đồ. Năm 4 nhiều hơn năm 1 bao nhiêu loài và điều đó cho thấy gì?","en":"After logging stopped and diverse mangroves were planted, hypothetical bird species counts over 4 years are shown below. How many more species appeared in Year 4 than Year 1, and what does this show?"},
          {"vi":"Nhiều hơn 12 loài; giữ và trồng rừng giúp sinh vật trở lại","en":"12 more species; restoring diverse forest helps wildlife return"},
          [{"vi":"Nhiều hơn 8 loài; chỉ cần trồng một loài cây duy nhất là đủ","en":"8 more species; planting just one tree species is enough","loi":{"vi":"Hãy so sánh lại cột năm 4 với năm 1 và nhớ rằng trồng nhiều loài cây mới tạo đa dạng chỗ ở, thức ăn.","en":"Recheck Year 4 versus Year 1 and recall that diverse trees provide varied food and shelter."}},
            {"vi":"Nhiều hơn 12 loài; nhưng số loài chim tăng hoàn toàn ngẫu nhiên","en":"12 more species; yet the increase happened purely by chance","loi":{"vi":"Số chênh lệch đã đúng, nhưng chính việc ngừng phá rừng và phục hồi nơi sống đã thu hút nhiều loài chim quay về.","en":"The count difference is right, but protecting and restoring the habitat is what brought birds back."}},
            {"vi":"Nhiều hơn 14 loài; chỉ cần cấm vào rừng mà không cần trồng cây","en":"14 more species; banning visitors works without planting trees","loi":{"vi":"Hãy tính lại hiệu giữa cột năm 4 và cột năm 1; trong đề cả hai việc giữ rừng và trồng rừng đều được thực hiện.","en":"Recalculate the gap between Year 4 and Year 1; both stopping logging and replanting were done here."}}],
          {"vi":"Năm 4 nhiều hơn năm 1 là 18 − 6 = 12 loài chim (thử lại: 6 + 12 = 18). Kết quả cho thấy bảo vệ và trồng rừng nhiều loài cây giúp phục hồi đa dạng sinh học.","en":"Year 4 has 18 − 6 = 12 more bird species than Year 1 (check: 6 + 12 = 18). Protecting and planting diverse forests helps restore biodiversity."},
          {"loai":"cot","donVi":{"vi":"loài","en":"species"},"vach":2,"cot":[{"nhan":{"vi":"Năm 1","en":"Year 1"},"so":6},{"nhan":{"vi":"Năm 2","en":"Year 2"},"so":10},{"nhan":{"vi":"Năm 3","en":"Year 3"},"so":14},{"nhan":{"vi":"Năm 4","en":"Year 4"},"so":18}],"alt":{"vi":"Biểu đồ cột số loài chim giả sử: Năm 1 là 6, Năm 2 là 10, Năm 3 là 14, Năm 4 là 18 loài","en":"Bar chart of hypothetical bird species: Year 1 is 6, Year 2 is 10, Year 3 is 14, Year 4 is 18 species"}}),
        q("b6-bd-protect-tt2", "b6-biodiversity", 2,
          {"vi":"Ở chợ ven đường gần khu bảo tồn, một người rao bán rùa rừng hoang dã làm thú cưng. Hành động nào góp phần bảo vệ đa dạng sinh học?","en":"At a roadside market near a nature reserve, someone sells a wild forest turtle as a pet. Which action helps protect biodiversity?"},
          {"vi":"Không mua động vật hoang dã để không tiếp tay cho nạn săn bắt","en":"Refuse to buy wild animals so illegal hunting is not encouraged"},
          [{"vi":"Mua rùa về nuôi trong chậu cho an toàn hơn ở rừng","en":"Buy the turtle to keep in a tub safely at home","loi":{"vi":"Mua động vật hoang dã sẽ tạo thêm lợi nhuận khiến người bán tiếp tục săn bắt thêm nhiều con khác ngoài rừng.","en":"Buying wild animals creates demand that drives more illegal hunting in the forest."}},
            {"vi":"Mua rùa ở chợ rồi tự thả xuống ao bất kì gần nhà","en":"Buy the turtle and release it into any nearby pond","loi":{"vi":"Vừa tiếp tay cho việc săn bắt, vừa có thể đưa loài lạ hoặc mầm bệnh sang nơi sống không phù hợp.","en":"That still funds poaching and risks introducing a mismatched species or disease into a local pond."}},
            {"vi":"Khuyên bạn bè cùng mua để cứu hết số rùa bày bán ở chợ","en":"Ask friends to buy all the turtles displayed at the market","loi":{"vi":"Càng nhiều người mua thì việc săn bắt và buôn bán động vật hoang dã càng tăng mạnh.","en":"More buyers only encourage more capture and trade of wild animals."}}],
          {"vi":"Không mua bán, không nuôi động vật hoang dã là cách thiết thực để cắt nguồn cầu, hạn chế săn bắt trái phép và bảo vệ đa dạng sinh học.","en":"Refusing to buy or keep wild animals removes market demand, curbs illegal hunting, and protects biodiversity."}),
        q("b6-lf-groups-tt1", "b6-lab-field", 2,
          {"vi":"Bảng ghi nhận đặc điểm ba mẫu động vật không xương sống mà nhóm học sinh quan sát được ở vườn trường. Mẫu nào là côn trùng?","en":"The table records traits of three invertebrates observed by students in the school garden. Which specimen is an insect?"},
          {"vi":"Mẫu A","en":"Sample A"},
          [{"vi":"Mẫu B","en":"Sample B","loi":{"vi":"Động vật chân khớp có 8 chân như nhện không phải côn trùng; hãy nhớ số chân đặc trưng của côn trùng.","en":"An 8-legged arthropod like a spider is not an insect; recall how many legs insects have."}},
            {"vi":"Mẫu C","en":"Sample C","loi":{"vi":"Mẫu không có chân có thể là giun hoặc ốc sên, không thuộc nhóm côn trùng của ngành Chân khớp.","en":"A legless specimen may be a worm or snail, not an insect in the Arthropod group."}},
            {"vi":"Cả mẫu A và mẫu B","en":"Both Sample A and Sample B","loi":{"vi":"Cả hai đều có chân khớp nhưng chỉ loài có 6 chân mới là côn trùng.","en":"Both have jointed legs, yet only the 6-legged specimen is an insect."}}],
          {"vi":"Côn trùng thuộc ngành Chân khớp có đặc điểm nổi bật là 6 chân (nhiều loài có cánh), đúng với mẫu A. Mẫu B có 8 chân (như nhện), mẫu C không có chân.","en":"Insects are arthropods with 6 legs (many with wings), matching Sample A. Sample B has 8 legs (like a spider), and Sample C has no legs."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Số chân","en":"Legs"},{"vi":"Cánh","en":"Wings"}],"hang":[[{"vi":"Mẫu A","en":"Sample A"},{"vi":"6 chân","en":"6 legs"},{"vi":"Có","en":"Yes"}],[{"vi":"Mẫu B","en":"Sample B"},{"vi":"8 chân","en":"8 legs"},{"vi":"Không","en":"No"}],[{"vi":"Mẫu C","en":"Sample C"},{"vi":"0 chân","en":"0 legs"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng ba mẫu vườn trường: Mẫu A có 6 chân và có cánh, Mẫu B có 8 chân không cánh, Mẫu C không chân không cánh","en":"Table of three garden samples: Sample A 6 legs with wings, Sample B 8 legs no wings, Sample C 0 legs no wings"}}),
        q("b6-lf-groups-tt2", "b6-lab-field", 0,
          {"vi":"Đi thực địa ở công viên, Thảo nhặt một chiếc lá xanh rụng dưới đất, không thấy hoa, quả, nón hay ổ bào tử trên đó. Thảo nên ghi nhóm thực vật vào sổ thế nào?","en":"On a park field trip, Thao finds one fallen green leaf with no flowers, fruits, cones, or spore spots. How should Thao record its plant group in her notebook?"},
          {"vi":"Ghi \"chưa chắc\" vì một chiếc lá chưa đủ dấu hiệu phân nhóm","en":"Write \"uncertain\" since one leaf lacks key group traits"},
          [{"vi":"Ghi ngay \"Hạt kín\" vì hầu hết cây trong công viên đều có hoa","en":"Write \"Angiosperm\" right away since most park trees flower","loi":{"vi":"Xếp nhóm thực vật cần dựa vào dấu hiệu nhìn thấy thật trên mẫu, không đoán mò theo số đông.","en":"Plant classification must rely on observed traits on the specimen, not guessing by frequency."}},
            {"vi":"Ghi ngay \"Rêu\" vì trên chiếc lá không nhìn thấy hoa hay quả","en":"Write \"Moss\" right away since no flower or fruit appears","loi":{"vi":"Không thấy hoa hay quả trên một chiếc lá rụng chưa thể kết luận là rêu; cây hạt trần hay cây hạt kín chưa ra hoa cũng không có.","en":"Seeing no flower or fruit on one fallen leaf does not prove moss; gymnosperms and non-flowering angiosperms lack them too."}},
            {"vi":"Ghi ngay \"Dương xỉ\" vì lá xanh và rơi ở chỗ râm mát","en":"Write \"Fern\" right away since the leaf is green and shaded","loi":{"vi":"Màu xanh hay nơi rơi không đủ để nhận biết dương xỉ; cần có dấu hiệu như ổ bào tử dưới lá hoặc mạch dẫn.","en":"Green color and shade cannot identify a fern; reproductive traits like spore spots are needed."}}],
          {"vi":"Khi đi thực địa, xếp nhóm cây theo dấu hiệu nhìn thấy trực tiếp trên mẫu (hoa, quả, nón, ổ bào tử). Nếu mẫu thiếu dấu hiệu cần thiết, ghi \"chưa chắc\" để tìm hiểu thêm.","en":"In fieldwork, classify plants by visible traits (flowers, fruits, cones, spore spots). When a sample lacks clear traits, record \"uncertain\" for further study."}),
        q("b6-lf-fieldwork-tt1", "b6-lab-field", 3,
          {"vi":"Trước buổi đi thực địa quanh hồ cùng lớp, Kiên lên kế hoạch bốn việc như sơ đồ dưới đây. Kế hoạch của Kiên mất an toàn ở đâu?","en":"Before a class lakeside field trip, Kien planned four steps below. Where is the safety mistake in Kien's plan?"},
          {"vi":"Xuống mép nước rất nguy hiểm, dễ trượt ngã và làm hại sinh vật","en":"Wading into water risks slipping and harms aquatic life"},
          [{"vi":"Mang theo kính lúp ngoài trời dễ làm mất dấu sinh vật nhỏ","en":"Bringing a hand lens outdoors hides tiny organisms","loi":{"vi":"Kính lúp là dụng cụ phù hợp để quan sát vật nhỏ ở gần; hãy tìm hành động gây nguy hiểm tính mạng.","en":"A hand lens is the right tool for small nearby specimens; look for a serious safety hazard."}},
            {"vi":"Đi theo nhóm cùng thầy cô làm sinh vật sợ không chụp ảnh được","en":"Staying with the teacher scares wildlife away from photos","loi":{"vi":"Đi theo nhóm có thầy cô hướng dẫn là quy tắc an toàn bắt buộc khi đi thực địa.","en":"Staying in a group with the teacher is an essential fieldwork safety rule."}},
            {"vi":"Ghi ngày và nơi thấy vào sổ là dư thừa khi đã chụp ảnh","en":"Logging date and location is unnecessary once photos are taken","loi":{"vi":"Ghi ngày và nơi quan sát giúp sổ thực địa có giá trị khoa học; hãy tìm thao tác mất an toàn.","en":"Logging date and location makes field notes useful; focus on the unsafe physical action."}}],
          {"vi":"Khi đi thực địa, học sinh phải tránh mép nước, tuyệt đối không tự ý lội xuống hồ vì nguy cơ trượt chân đuối nước, đồng thời không bắt làm hại sinh vật.","en":"During fieldwork, students must stay away from water edges and never wade in due to slipping and drowning risks, and avoid disturbing wildlife."},
          {"loai":"day","o":[{"vi":"Mang sổ ghi chép và kính lúp","en":"Bring notebook and hand lens"},{"vi":"Đi theo nhóm cùng thầy cô","en":"Stay in group with teacher"},{"vi":"Lội xuống mép hồ vớt cá con","en":"Wade into lake to catch fish"},{"vi":"Chụp ảnh ghi ngày và nơi thấy","en":"Photo and log date and site"}],"alt":{"vi":"Sơ đồ bốn việc đi thực địa: Mang sổ ghi chép và kính lúp → Đi theo nhóm cùng thầy cô → Lội xuống mép hồ vớt cá con → Chụp ảnh ghi ngày và nơi thấy","en":"Four fieldwork steps: Bring notebook and hand lens → Stay in group with teacher → Wade into lake to catch fish → Photo and log date and site"}}),
        q("b6-lf-fieldwork-tt2", "b6-lab-field", 1,
          {"vi":"Hà ghi nhãn cho một lá dương xỉ rụng như bảng. Tháng sau, nhóm bạn muốn tới xem đúng cây ấy. Nhãn cần ghi thêm điều gì trước hết?","en":"Ha labels a fallen fern leaf as shown. Next month another group wants to see the same plant. What should the label add first?"},
          {"vi":"Nơi lấy mẫu","en":"Where it was collected"},
          [{"vi":"Chiều dài chiếc lá","en":"The length of the leaf","loi":{"vi":"Biết chiều dài lá thì các bạn đi tới đâu để tìm? Con đóng vai người cầm nhãn này.","en":"Knowing the length, where would they go? Imagine you are holding this label."}},
            {"vi":"Tên của thầy cô dẫn đoàn","en":"The name of the teacher in charge","loi":{"vi":"Con đóng vai người cầm nhãn này đi tìm cây: con cần biết điều gì?","en":"Imagine using this label to look for the plant: what would you need to know?"}},
            {"vi":"Loại kính lúp đã dùng","en":"The kind of magnifier used","loi":{"vi":"Kính lúp giúp nhìn rõ, nhưng có giúp tìm tới cái cây không?","en":"A magnifier helps you see, but does it help you find the plant?"}}],
          {"vi":"Nhãn mẫu cần đủ tên, nơi lấy, môi trường sống, ngày lấy và người lấy. Thiếu nơi lấy thì không tìm lại được đúng cây.","en":"A label needs the name, place, habitat, date and collector. Without the place, nobody can find the same plant again."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Item"},{"vi":"Hà ghi","en":"Ha wrote"}],"hang":[[{"vi":"Tên mẫu","en":"Name"},{"vi":"Lá dương xỉ","en":"Fern leaf"}],[{"vi":"Ngày lấy","en":"Date"},{"vi":"12/3","en":"12 March"}],[{"vi":"Người lấy","en":"Collector"},{"vi":"Hà","en":"Ha"}]],"alt":{"vi":"Bảng hai cột: tên mẫu, lá dương xỉ; ngày lấy, 12/3; người lấy, Hà.","en":"Two-column table: name, fern leaf; date, 12 March; collector, Ha."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { sinhhoc6: KL.sinhhoc6UngDung2Drills };
})(typeof window === 'undefined' ? globalThis : window);

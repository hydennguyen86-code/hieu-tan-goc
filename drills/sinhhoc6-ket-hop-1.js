/* Bộ luyện Sinh học 6 ghép hai bài, phần 1: 29 kĩ năng, mỗi kĩ năng 2 câu (tt5: hai bước, hai bài; tt6: xét lời một bạn, tìm chỗ sai hoặc chọn phương án hợp hai điều kiện).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài b6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop6-ket-hop-2.test.js.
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

  KL.sinhhoc6KetHop1Drills = [
    {
      id: "sinhhoc6-kh-te-bao", title: {"vi":"Sinh học 6 · Ghép hai bài: tế bào và sự phân chia tế bào","en":"Biology 6 · Two lessons in one: cells and cell division"}, goal: GOAL,
      levels: [
        lv("b6-cl-size", "Kích thước tế bào và quan sát bằng kính hiển vi", "Cell sizes and observing under a microscope"),
        lv("b6-cl-parts", "Ba thành phần chính, tế bào nhân sơ và nhân thực", "Three main cell parts, prokaryotic and eukaryotic cells"),
        lv("b6-cl-plant-animal", "Phân biệt tế bào thực vật, động vật và lục lạp", "Comparing plant and animal cells and chloroplasts"),
        lv("b6-cd-process", "Sự lớn lên, phân chia tế bào và nối với cấu tạo tế bào", "Cell growth, division and link to cell parts"),
        lv("b6-cd-math", "Tính số tế bào sau các lần phân chia", "Calculating cell counts after repeated divisions"),
        lv("b6-cd-meaning", "Ý nghĩa sinh sản tế bào trong lớn lên và hàn gắn vết thương", "Role of cell division in growth and healing"),
        lv("b6-lc-slide", "Làm tiêu bản và lấy nét kính hiển vi", "Making slides and focusing a microscope"),
        lv("b6-lc-organisms", "Nhận ra tế bào, cơ thể đơn bào và đa bào khi quan sát", "Recognising cells, single-celled and multicellular organisms")
      ],
      questions: [
        q("b6-cl-size-tt5", "b6-cells", 1,
          {"vi":"Biểu đồ ghi chiều dài thật của bốn mẫu tế bào (giả sử, 1 mm = 1 000 µm). Khi soi bằng kính hiển vi có thị kính 10x và vật kính 4x, mẫu nào nhìn qua kính dài 2 mm?","en":"The chart shows the actual length of four cell samples (1 mm = 1 000 µm). Viewed with a 10x eyepiece and 4x objective, which sample appears 2 mm long?"},
          {"vi":"Mẫu C","en":"Sample C"},
          [{"vi":"Mẫu A","en":"Sample A","loi":{"vi":"Hãy nhân chiều dài thật của mẫu này với số phóng đại chung, rồi đổi ra mi-li-mét.","en":"Multiply this sample’s real length by the total magnification, then change it to millimetres."}},
            {"vi":"Mẫu B","en":"Sample B","loi":{"vi":"Hãy nhân rồi đổi ra mi-li-mét: mẫu này trông dài hơn hay ngắn hơn 2 mm?","en":"Multiply and change to millimetres. Does this sample look longer or shorter than 2 mm?"}},
            {"vi":"Mẫu D","en":"Sample D","loi":{"vi":"Số phóng đại chung tìm bằng cách nhân hay cộng hai số ghi trên kính?","en":"Do you multiply or add the two numbers on the lenses to get the total magnification?"}}],
          {"vi":"Độ phóng đại chung là 10 · 4 = 40 lần. Đổi 2 mm = 2 000 µm; chiều dài thật cần tìm là 2 000 : 40 = 50 (µm), đúng với Mẫu C.","en":"Total magnification is 10 · 4 = 40x. Converting 2 mm = 2 000 µm gives an actual length of 2 000 : 40 = 50 (µm), matching Sample C."},
          {"loai":"cot","donVi":{"vi":"µm","en":"µm"},"vach":10,"cot":[{"so":20,"nhan":{"vi":"Mẫu A","en":"Sample A"}},{"so":40,"nhan":{"vi":"Mẫu B","en":"Sample B"}},{"so":50,"nhan":{"vi":"Mẫu C","en":"Sample C"}},{"so":100,"nhan":{"vi":"Mẫu D","en":"Sample D"}}],"alt":{"vi":"Biểu đồ cột chiều dài thật của tế bào: Mẫu A 20 µm, Mẫu B 40 µm, Mẫu C 50 µm, Mẫu D 100 µm.","en":"Bar chart of actual cell length: Sample A 20 µm, Sample B 40 µm, Sample C 50 µm, Sample D 100 µm."}}),
        q("b6-cl-size-tt6", "b6-cells", 3,
          {"vi":"An nói: “Cây phượng cao lớn hơn cây đậu rất nhiều không phải vì mỗi tế bào phượng to gấp trăm lần, mà vì tế bào phân chia tạo số lượng lớn hơn hẳn.” An đúng hay sai?","en":"An says: 'A flamboyant tree is much taller than a bean plant not because each cell is a hundred times bigger, but because cell division produces far more cells.' Is An right or wrong?"},
          {"vi":"Đúng, cây lớn nhờ số tế bào tăng","en":"Right, growth comes from more cells"},
          [{"vi":"Sai, cây càng cao thì tế bào càng to","en":"Wrong, taller trees have giant cells","loi":{"vi":"Tế bào chỉ lớn đến giới hạn nhất định; sinh vật lớn và nhỏ có cỡ tế bào gần nhau.","en":"Cells only grow to a set size; large and small organisms have similar cell sizes."}},
            {"vi":"Sai, tế bào cây phượng không phân chia","en":"Wrong, tree cells do not divide","loi":{"vi":"Mô phân sinh ở chồi và đầu rễ vẫn phân chia giúp cây cao và to lên.","en":"Meristem cells in shoots and root tips divide so the tree grows taller and wider."}},
            {"vi":"Đúng, chỉ cây to mới có tế bào phân chia","en":"Right, only big trees have dividing cells","loi":{"vi":"Hãy nghĩ tới hạt đậu nảy mầm: cây con dài ra nhờ đâu?","en":"Think of a bean sprouting. What makes the seedling grow longer?"}}],
          {"vi":"Tế bào các loài có kích thước gần nhau và không lớn mãi; cơ thể đa bào lớn lên chủ yếu nhờ phân chia làm tăng mạnh số tế bào.","en":"Cells of different species have similar sizes and stop growing at a limit; multicellular bodies grow mainly by dividing to increase cell count."}),
        q("b6-cl-parts-tt5", "b6-cells", 0,
          {"vi":"Bảng ghi cấu tạo tế bào của bốn sinh vật đơn bào quan sát qua kính hiển vi điện tử. Sinh vật nào thuộc giới Khởi sinh?","en":"The table shows cell features of four single-celled organisms viewed under an electron microscope. Which organism belongs to Kingdom Monera?"},
          {"vi":"Mẫu 2","en":"Sample 2"},
          [{"vi":"Mẫu 1","en":"Sample 1","loi":{"vi":"Mẫu 1 đã có màng nhân bao quanh nhân nên thuộc nhóm tế bào nhân thực.","en":"Sample 1 has a nuclear membrane around its nucleus, making it eukaryotic."}},
            {"vi":"Mẫu 3","en":"Sample 3","loi":{"vi":"Không có thành tế bào chưa đủ để xếp vào Khởi sinh; cần kiểm tra cột Màng nhân.","en":"Lacking a cell wall does not place it in Monera; check the Nucleus column."}},
            {"vi":"Mẫu 4","en":"Sample 4","loi":{"vi":"Mẫu 4 có màng nhân hoàn chỉnh giống trùng giày hoặc trùng roi ở giới Nguyên sinh.","en":"Sample 4 has a true nuclear membrane like protists rather than bacteria."}}],
          {"vi":"Giới Khởi sinh gồm các sinh vật đơn bào, tế bào nhân sơ chưa có màng nhân. Trong bảng chỉ có Mẫu 2 chưa có màng nhân.","en":"Kingdom Monera consists of single-celled prokaryotes without a nuclear membrane. Only Sample 2 lacks a nuclear membrane."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Màng nhân","en":"Membrane"},{"vi":"Thành","en":"Wall"}],"hang":[[{"vi":"Mẫu 1","en":"Sample 1"},{"vi":"Có","en":"Yes"},{"vi":"Có","en":"Yes"}],[{"vi":"Mẫu 2","en":"Sample 2"},{"vi":"Không","en":"No"},{"vi":"Có","en":"Yes"}],[{"vi":"Mẫu 3","en":"Sample 3"},{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}],[{"vi":"Mẫu 4","en":"Sample 4"},{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng 3 cột Mẫu, Màng nhân, Thành: Mẫu 1 Có, Có; Mẫu 2 Không, Có; Mẫu 3 Có, Không; Mẫu 4 Có, Không.","en":"3-column table Sample, Membrane, Wall: Sample 1 Yes, Yes; Sample 2 No, Yes; Sample 3 Yes, No; Sample 4 Yes, No."}}),
        q("b6-cl-parts-tt6", "b6-cells", 2,
          {"vi":"Một mầm bệnh rất nhỏ chỉ gồm vỏ protein bọc lõi di truyền, hoàn toàn không có màng tế bào hay tế bào chất. Đối tượng này thuộc loại nào?","en":"A tiny pathogen has only a protein coat around genetic material, with no cell membrane or cytoplasm. What is it?"},
          {"vi":"Virus, chưa có cấu tạo tế bào","en":"A virus without cell structure"},
          [{"vi":"Vi khuẩn, tế bào nhân sơ","en":"Bacteria with prokaryotic cells","loi":{"vi":"Vi khuẩn tuy chưa có màng nhân nhưng vẫn là một tế bào có màng và tế bào chất.","en":"Bacteria lack a nuclear membrane, yet they still have a cell membrane and cytoplasm."}},
            {"vi":"Nguyên sinh vật đơn bào","en":"A single-celled protist","loi":{"vi":"Nguyên sinh vật là tế bào nhân thực hoàn chỉnh có đủ màng, tế bào chất và nhân.","en":"Protists are complete eukaryotic cells with membrane, cytoplasm, and nucleus."}},
            {"vi":"Nấm men thuộc giới Nấm","en":"Yeast in Kingdom Fungi","loi":{"vi":"Nấm men có cấu tạo tế bào nhân thực đầy đủ chứ không chỉ gồm vỏ protein và lõi.","en":"Yeast has full eukaryotic cell structure rather than just a protein coat and core."}}],
          {"vi":"Mọi tế bào đều có màng tế bào và tế bào chất. Đối tượng chỉ có vỏ protein và lõi di truyền là virus, chưa có cấu tạo tế bào.","en":"Every cell has a cell membrane and cytoplasm. Having only a protein coat and genetic core identifies a virus without cell structure."}),
        q("b6-cl-plant-animal-tt5", "b6-cells", 2,
          {"vi":"Trong giờ thực hành, bốn mẫu gồm biểu bì hành, lá rong, da ếch và trùng roi xanh được ghi cấu tạo tế bào vào bảng. Mẫu nào là lá rong?","en":"In lab class, four samples—onion skin, pondweed leaf, frog skin, and euglena—are recorded in the table. Which sample is the pondweed leaf?"},
          {"vi":"Mẫu D","en":"Sample D"},
          [{"vi":"Mẫu A","en":"Sample A","loi":{"vi":"Mẫu A có thành tế bào nhưng thiếu lục lạp, khớp với biểu bì vảy hành nằm dưới đất.","en":"Sample A has a cell wall but no chloroplasts, matching underground onion skin."}},
            {"vi":"Mẫu B","en":"Sample B","loi":{"vi":"Mẫu B không có thành tế bào và không có lục lạp, giống tế bào da ếch.","en":"Sample B lacks both cell wall and chloroplasts, matching frog skin cells."}},
            {"vi":"Mẫu C","en":"Sample C","loi":{"vi":"Mẫu C có lục lạp nhưng không có thành tế bào cứng, khớp với trùng roi xanh.","en":"Sample C has chloroplasts but no rigid cell wall, matching euglena."}}],
          {"vi":"Lá rong là bộ phận xanh của thực vật nên tế bào có cả thành tế bào bọc ngoài lẫn lục lạp quang hợp, đúng với Mẫu D.","en":"Pondweed leaf is green plant tissue, so its cells have both a cell wall and chloroplasts, matching Sample D."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Thành","en":"Wall"},{"vi":"Lục lạp","en":"Chloro."}],"hang":[[{"vi":"Mẫu A","en":"Sample A"},{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}],[{"vi":"Mẫu B","en":"Sample B"},{"vi":"Không","en":"No"},{"vi":"Không","en":"No"}],[{"vi":"Mẫu C","en":"Sample C"},{"vi":"Không","en":"No"},{"vi":"Có","en":"Yes"}],[{"vi":"Mẫu D","en":"Sample D"},{"vi":"Có","en":"Yes"},{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng 3 cột Mẫu, Thành, Lục lạp: Mẫu A Có, Không; Mẫu B Không, Không; Mẫu C Không, Có; Mẫu D Có, Có.","en":"3-column table Sample, Wall, Chloro.: Sample A Yes, No; Sample B No, No; Sample C No, Yes; Sample D Yes, Yes."}}),
        q("b6-cl-plant-animal-tt6", "b6-cells", 0,
          {"vi":"Giả sử toàn bộ tế bào lá của một chậu cây xanh đều mất hết lục lạp nhưng các phần khác vẫn nguyên vẹn. Hoạt động nào của cây dừng lại trực tiếp?","en":"Suppose all leaf cells of a green potted plant lose their chloroplasts while other parts stay intact. Which plant process stops directly?"},
          {"vi":"Quang hợp tạo chất hữu cơ và oxygen","en":"Photosynthesis making food and oxygen"},
          [{"vi":"Hô hấp lấy oxygen và thải khí","en":"Respiration taking in oxygen gas","loi":{"vi":"Cây hô hấp cả khi không có ánh sáng và không cần lục lạp để hô hấp.","en":"Plants respire even in the dark and do not require chloroplasts for respiration."}},
            {"vi":"Hút nước từ đất qua các rễ","en":"Absorbing water through the roots","loi":{"vi":"Rễ nằm trong đất tối vốn không có lục lạp nhưng vẫn hút nước bình thường.","en":"Underground roots naturally lack chloroplasts yet absorb water normally."}},
            {"vi":"Giữ hình dạng cứng cho thân lá","en":"Keeping stems and leaves rigid","loi":{"vi":"Nhiệm vụ giữ hình dạng cứng cho tế bào thực vật là của thành tế bào, không phải lục lạp.","en":"Keeping plant cells rigid is the job of the cell wall, not chloroplasts."}}],
          {"vi":"Lục lạp chứa chất diệp lục hấp thụ ánh sáng để cây quang hợp tạo chất hữu cơ và thải oxygen; mất lục lạp thì quang hợp dừng lại.","en":"Chloroplasts hold chlorophyll that absorbs light for photosynthesis to make organic food and release oxygen; without them, photosynthesis stops."}),
        q("b6-cd-process-tt5", "b6-cell-division", 3,
          {"vi":"Khi ôn tập về cấu tạo và sự phân chia của tế bào da người, Nam vẽ sơ đồ ba bước như hình. Sơ đồ của Nam bắt đầu sai ở bước nào?","en":"Reviewing human skin cell structure and division, Nam draws a three-step diagram as shown. Which step first goes wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Hãy kiểm tra xem tế bào non có cần lớn lên đến cỡ nhất định trước khi chia không.","en":"Check whether a young cell must grow to a mature size before dividing."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Hãy nghĩ xem sau việc này mỗi tế bào con nhận được gì.","en":"What does each daughter cell receive after this happens?"}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy vẽ ba ô ra giấy theo đúng thứ tự rồi xem tế bào nào có thể bị thiếu thứ gì.","en":"Draw the three boxes in order. Could any cell end up with something missing?"}}],
          {"vi":"Khi tế bào nhân thực phân chia, nhân chứa vật chất di truyền phải chia đôi trước rồi tế bào chất mới chia sau, nên Bước 2 sai.","en":"During eukaryotic cell division, the nucleus with genetic material divides first and cytoplasm divides second, so Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"1. Tế bào con lớn thành trưởng thành","en":"1. Young cell grows to mature size"},{"vi":"2. Tế bào chất chia đôi trước","en":"2. Cytoplasm splits into two first"},{"vi":"3. Nhân tách đôi vào hai tế bào","en":"3. Nucleus splits into two cells"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 Tế bào con lớn thành trưởng thành; Bước 2 Tế bào chất chia đôi trước; Bước 3 Nhân tách đôi vào hai tế bào.","en":"3-step diagram: Step 1 Young cell grows to mature size; Step 2 Cytoplasm splits into two first; Step 3 Nucleus splits into two cells."}}),
        q("b6-cd-process-tt6", "b6-cell-division", 1,
          {"vi":"Một con trùng biến hình và một tế bào da tay đều vừa hoàn thành một lần phân chia. Kết quả của trùng biến hình khác tế bào da ở điểm nào?","en":"An amoeba and a human skin cell each finish one division. How does the amoeba's outcome differ from the skin cell's?"},
          {"vi":"Tạo ra hai cơ thể mới độc lập","en":"Forms two independent new organisms"},
          [{"vi":"Tạo ra ba tế bào mới cùng lúc","en":"Forms three new cells at once","loi":{"vi":"Một tế bào mẹ tách thành hai tế bào con chứ không giữ lại tế bào mẹ thành ba.","en":"One parent cell splits into two daughter cells, never three."}},
            {"vi":"Chỉ có tế bào chất tách đôi","en":"Only the cytoplasm splits in two","loi":{"vi":"Trùng biến hình là sinh vật nhân thực nên nhân vẫn chia đôi trước tế bào chất.","en":"Amoeba is eukaryotic, so its nucleus still divides before its cytoplasm."}},
            {"vi":"Ghép hai tế bào thành một mô mới","en":"Joins two cells into a new tissue","loi":{"vi":"Trùng biến hình là sinh vật đơn bào sống độc lập, không ghép thành mô như cơ thể đa bào.","en":"Amoebas are single-celled organisms living independently, not joined into tissues."}}],
          {"vi":"Trùng biến hình là cơ thể đơn bào nên mỗi lần phân chia tạo hai cơ thể mới độc lập; tế bào da chia chỉ thêm tế bào cho cơ thể người.","en":"An amoeba is unicellular, so one division creates two separate organisms, whereas a skin cell only adds cells to one human body."}),
        q("b6-cd-math-tt5", "b6-cell-division", 1,
          {"vi":"Giả sử có 4 vi khuẩn trong nồi canh để quên ở bếp ấm, cứ 20 phút tất cả lại phân chia một lần như biểu đồ. Sau 1 giờ 40 phút có bao nhiêu vi khuẩn?","en":"Suppose there are 4 bacteria in soup left in a warm kitchen, and they all divide every 20 minutes as in the graph. How many are there after 1 hour 40 minutes?"},
          {"vi":"128 vi khuẩn","en":"128 bacteria"},
          [{"vi":"40 vi khuẩn","en":"40 bacteria","loi":{"vi":"Cách này cho mỗi lần chia thêm cùng một số. Hãy nhìn biểu đồ xem số vi khuẩn có tăng đều không.","en":"This adds the same number each time. Look at the graph: does the number go up evenly?"}},
            {"vi":"64 vi khuẩn","en":"64 bacteria","loi":{"vi":"Cách này thiếu một lần chia. Hãy đổi 1 giờ 40 phút ra phút rồi đếm lại.","en":"This is one division short. Change 1 hour 40 minutes to minutes and count again."}},
            {"vi":"256 vi khuẩn","en":"256 bacteria","loi":{"vi":"Cách này thừa một lần chia. Hãy đếm lại số lần 20 phút.","en":"This is one division too many. Count the 20-minute steps again."}}],
          {"vi":"1 giờ 40 phút = 100 phút, tức là 100 : 20 = 5 lần phân chia. Từ 4 vi khuẩn: 4 · 2 · 2 · 2 · 2 · 2 = 128.","en":"1 hour 40 minutes = 100 minutes, so there are 100 : 20 = 5 divisions. Starting from 4: 4 · 2 · 2 · 2 · 2 · 2 = 128."},
          {"loai":"gap","donVi":{"vi":"vi khuẩn","en":"bacteria"},"vach":4,"diem":[{"so":4,"nhan":{"vi":"0 phút","en":"0 min"}},{"so":8,"nhan":{"vi":"20 phút","en":"20 min"}},{"so":16,"nhan":{"vi":"40 phút","en":"40 min"}},{"so":32,"nhan":{"vi":"60 phút","en":"60 min"}}],"alt":{"vi":"Biểu đồ đoạn thẳng số vi khuẩn: 0 phút 4, 20 phút 8, 40 phút 16, 60 phút 32.","en":"Line graph of bacteria: 0 min 4, 20 min 8, 40 min 16, 60 min 32."}}),
        q("b6-cd-math-tt6", "b6-cell-division", 3,
          {"vi":"Trong hũ sữa đang ủ ấm ở 42 °C, giả sử có 3 vi khuẩn lactic cùng phân chia liên tiếp 4 lần và vi khuẩn nào cũng chia đôi ở mỗi lần. Cuối cùng có bao nhiêu vi khuẩn?","en":"In a jar of yoghurt incubating at 42 °C, suppose 3 lactic bacteria each divide 4 times in a row. How many bacteria are there at the end?"},
          {"vi":"48 vi khuẩn","en":"48 bacteria"},
          [{"vi":"16 vi khuẩn","en":"16 bacteria","loi":{"vi":"16 chỉ là số vi khuẩn sinh ra từ 1 tế bào ban đầu; cần nhân với 3 vi khuẩn ban đầu.","en":"16 is the count from 1 starting cell; multiply by the 3 starting bacteria."}},
            {"vi":"24 vi khuẩn","en":"24 bacteria","loi":{"vi":"Số này mới tính sau 3 lần chia (3 · 8 = 24), còn thiếu lần phân chia thứ 4.","en":"This counts only 3 divisions (3 · 8 = 24), missing the fourth division."}},
            {"vi":"12 vi khuẩn","en":"12 bacteria","loi":{"vi":"Lấy 3 · 4 chưa nhân gấp đôi qua từng lần phân chia liên tiếp.","en":"Multiplying 3 · 4 does not double the population at each division."}}],
          {"vi":"Ở 42 °C vi khuẩn lactic sinh sôi thuận lợi. Sau 4 lần chia, từ 1 tế bào thành 2 · 2 · 2 · 2 = 16, nên từ 3 tế bào có 3 · 16 = 48 vi khuẩn.","en":"At 42 °C lactic bacteria thrive. Four divisions turn 1 cell into 16, so 3 cells produce 3 · 16 = 48 bacteria."}),
        q("b6-cd-meaning-tt5", "b6-cell-division", 0,
          {"vi":"Bình nói: “Con trùng giày lớn lên về kích thước chủ yếu nhờ nó phân chia tạo nhiều tế bào ghép chung vào một cơ thể to hơn.” Bình đúng hay sai?","en":"Binh says: 'A paramecium grows larger mainly by dividing into many cells that join together into one bigger body.' Is Binh right or wrong?"},
          {"vi":"Sai, trùng giày là cơ thể đơn bào","en":"Wrong, paramecium is single-celled"},
          [{"vi":"Đúng, mọi sinh vật lớn nhờ thêm tế bào","en":"Right, all life grows by adding cells","loi":{"vi":"Cách lớn lên nhờ tăng số tế bào trong cùng một cơ thể chỉ đúng với sinh vật đa bào.","en":"Growing by adding cells within one body applies only to multicellular organisms."}},
            {"vi":"Sai, trùng giày không bao giờ phân chia","en":"Wrong, paramecium never divides","loi":{"vi":"Trùng giày vẫn phân chia để sinh sản thành hai cá thể mới, không ghép chung thành một.","en":"Paramecium still divides to reproduce into two separate organisms, not to merge."}},
            {"vi":"Đúng, vì trùng giày thuộc nhóm động vật","en":"Right, because it is an animal","loi":{"vi":"Trùng giày thuộc giới Nguyên sinh, cơ thể chỉ gồm đúng một tế bào duy nhất.","en":"Paramecium belongs to Kingdom Protista and consists of just one single cell."}}],
          {"vi":"Trùng giày là sinh vật đơn bào nên nó lớn lên chỉ do một tế bào đó to ra; khi phân chia nó tách thành hai cơ thể mới.","en":"A paramecium is unicellular, so it grows only as its single cell enlarges; division splits it into two separate organisms."}),
        q("b6-cd-meaning-tt6", "b6-cell-division", 2,
          {"vi":"Tế bào ở chồi ngọn của cây rêu vẫn lớn lên và phân chia như các cây khác, nhưng cây rêu vẫn luôn thấp bé. Vì sao?","en":"Cells at a moss shoot tip still grow and divide like other plants, yet moss stays very short. Why?"},
          {"vi":"Rêu không có mạch dẫn nước lên cao","en":"Moss lacks vessels to lift water high"},
          [{"vi":"Tế bào rêu không có thành tế bào","en":"Moss cells have no cell wall","loi":{"vi":"Rêu thuộc giới Thực vật nên tế bào của nó vẫn có thành tế bào và lục lạp.","en":"Moss belongs to Kingdom Plantae, so its cells still have cell walls and chloroplasts."}},
            {"vi":"Rêu là sinh vật đơn bào cực nhỏ","en":"Moss is a tiny single-celled organism","loi":{"vi":"Cây rêu là thực vật đa bào có thân, lá nhỏ và rễ giả chứ không phải đơn bào.","en":"Moss is a multicellular plant with tiny stems, leaves, and rhizoids, not unicellular."}},
            {"vi":"Rêu không thể tự quang hợp tạo chất","en":"Moss cannot make food with light","loi":{"vi":"Rêu có màu xanh lục nhờ lục lạp và vẫn tự quang hợp được khi có ánh sáng.","en":"Moss is green with chloroplasts and still photosynthesizes in the light."}}],
          {"vi":"Rêu thiếu mạch dẫn nên nước chỉ thấm chậm qua từng tế bào, không thể đưa lên cao được dù tế bào vẫn phân chia.","en":"Without vascular vessels, water seeps slowly from cell to cell and cannot reach great heights even though cells divide."}),
        q("b6-lc-slide-tt5", "b6-lab-cells", 2,
          {"vi":"Trong giờ thực hành cùng cô giáo, Đức làm tiêu bản soi trùng giày trong nước ao theo ba bước như sơ đồ. Đức bắt đầu sai ở bước nào?","en":"In lab class with his teacher, Duc prepares a pond-water slide to view paramecium in three steps as shown. Which step first goes wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Xem lại việc làm trước khi hút giọt nước ao để sinh vật phân bố đều trong cốc.","en":"Review what helps pond organisms spread evenly before taking a drop."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Nhớ lại tác dụng của vài sợi bông khi soi các sinh vật bơi nhanh trong giọt nước.","en":"Recall how a few cotton fibres help when viewing fast-swimming organisms."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Với từng ô, hãy hỏi: làm vậy thì dễ tìm thấy trùng giày hơn hay khó hơn?","en":"For each box, ask: does this make the paramecium easier or harder to find?"}}],
          {"vi":"Khuấy nhẹ nước và thả vài sợi bông cản trùng bơi là đúng; nhưng cần tìm mẫu ở vật kính 10x trước khi xoay sang 40x, nên Bước 3 sai.","en":"Stirring gently and adding cotton fibres are right, but you must locate the specimen at 10x before switching to 40x, so Step 3 is wrong."},
          {"loai":"day","o":[{"vi":"1. Khuấy nhẹ cốc nước ao rồi hút","en":"1. Stir pond water gently before pipetting"},{"vi":"2. Thả vài sợi bông, đậy nghiêng lamen","en":"2. Add cotton fibres, lower coverslip gently"},{"vi":"3. Quay ngay vật kính 40x để tìm","en":"3. Start searching with the 40x lens"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 Khuấy nhẹ cốc nước ao rồi hút; Bước 2 Thả vài sợi bông, đậy nghiêng lamen; Bước 3 Quay ngay vật kính 40x để tìm.","en":"3-step diagram: Step 1 Stir pond water gently before pipetting; Step 2 Add cotton fibres, lower coverslip gently; Step 3 Start searching with the 40x lens."}}),
        q("b6-lc-slide-tt6", "b6-lab-cells", 0,
          {"vi":"Khi làm tiêu bản biểu bì vảy hành, cô giáo nhỏ một giọt thuốc nhuộm làm nhân tế bào đậm màu hơn. Phần đậm màu ấy giữ vai trò gì?","en":"When making an onion skin slide, the teacher adds a drop of stain so the nucleus stands out darkly. What is the role of that dark part?"},
          {"vi":"Điều khiển mọi hoạt động của tế bào","en":"Controls all activities of the cell"},
          [{"vi":"Giữ cho tế bào hành có hình hộp","en":"Keeps the onion cell box-shaped","loi":{"vi":"Lớp vỏ cứng giữ hình hộp cho tế bào thực vật là thành tế bào ở ngoài cùng.","en":"The rigid outer layer keeping plant cells box-shaped is the cell wall."}},
            {"vi":"Hấp thụ ánh sáng để tự quang hợp","en":"Absorbs sunlight for photosynthesis","loi":{"vi":"Việc hấp thụ ánh sáng là của lục lạp, mà tế bào vảy hành lại không có lục lạp.","en":"Light absorption is done by chloroplasts, which onion skin cells do not have."}},
            {"vi":"Cho các chất đi vào và đi ra","en":"Lets substances enter and leave","loi":{"vi":"Kiểm soát chất đi vào và đi ra là nhiệm vụ của màng tế bào bao quanh bên ngoài.","en":"Controlling what enters and leaves is the job of the outer cell membrane."}}],
          {"vi":"Thuốc nhuộm làm nổi rõ nhân tế bào; nhân chứa vật chất di truyền và là trung tâm điều khiển mọi hoạt động sống của tế bào.","en":"Stain highlights the nucleus, which holds genetic material and acts as the control centre for all cell activities."}),
        q("b6-lc-organisms-tt5", "b6-lab-cells", 3,
          {"vi":"Trong giờ thực hành soi mẫu nước ao cùng cô giáo, bốn sinh vật nhân thực được ghi vào bảng. Mẫu nào là nguyên sinh vật tự tạo thức ăn nhờ ánh sáng?","en":"In a pond-water lab with the teacher, four eukaryotic organisms are recorded in the table. Which sample is a protist that makes food using light?"},
          {"vi":"Mẫu A","en":"Sample A"},
          [{"vi":"Mẫu B","en":"Sample B","loi":{"vi":"Mẫu B không có lục lạp nên phải lấy thức ăn từ bên ngoài giống trùng giày.","en":"Sample B lacks chloroplasts, so it must take in outside food like paramecium."}},
            {"vi":"Mẫu C","en":"Sample C","loi":{"vi":"Mẫu C có cơ thể đa bào kèm lục lạp, khớp với thực vật thuỷ sinh như cây rong.","en":"Sample C is multicellular with chloroplasts, matching an aquatic plant like pondweed."}},
            {"vi":"Mẫu D","en":"Sample D","loi":{"vi":"Mẫu D đa bào và không có lục lạp, không phải nguyên sinh vật quang hợp.","en":"Sample D is multicellular without chloroplasts, not a photosynthetic protist."}}],
          {"vi":"Mẫu A là sinh vật nhân thực, đơn bào và có lục lạp (như trùng roi xanh) nên thuộc giới Nguyên sinh và tự quang hợp được.","en":"Sample A is eukaryotic, unicellular, and has chloroplasts (like euglena), placing it among photosynthetic protists."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Cơ thể","en":"Body"},{"vi":"Lục lạp","en":"Chloro."}],"hang":[[{"vi":"Mẫu A","en":"Sample A"},{"vi":"Đơn bào","en":"1 cell"},{"vi":"Có","en":"Yes"}],[{"vi":"Mẫu B","en":"Sample B"},{"vi":"Đơn bào","en":"1 cell"},{"vi":"Không","en":"No"}],[{"vi":"Mẫu C","en":"Sample C"},{"vi":"Đa bào","en":"Many"},{"vi":"Có","en":"Yes"}],[{"vi":"Mẫu D","en":"Sample D"},{"vi":"Đa bào","en":"Many"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng 3 cột Mẫu, Cơ thể, Lục lạp: Mẫu A Đơn bào, Có; Mẫu B Đơn bào, Không; Mẫu C Đa bào, Có; Mẫu D Đa bào, Không.","en":"3-column table Sample, Body, Chloro.: Sample A 1 cell, Yes; Sample B 1 cell, No; Sample C Many, Yes; Sample D Many, No."}}),
        q("b6-lc-organisms-tt6", "b6-lab-cells", 1,
          {"vi":"Hà nói: “Trứng cá chưa thụ tinh là một tế bào động vật lớn cỡ 1 mm nên dùng kính lúp đã thấy hình dạng, và nó không có thành tế bào như vảy hành.” Hà đúng hay sai?","en":"Ha says: 'An unfertilised fish egg is a large ~1 mm animal cell, so a hand lens shows its shape, and it has no cell wall like onion skin.' Is Ha right or wrong?"},
          {"vi":"Đúng, trứng cá to và thiếu thành","en":"Right, fish eggs are large, wall-free"},
          [{"vi":"Sai, trứng cá phải có thành tế bào","en":"Wrong, fish eggs have a cell wall","loi":{"vi":"Tế bào động vật chỉ có màng tế bào bọc ngoài, không có thành tế bào cứng như thực vật.","en":"Animal cells have a cell membrane, not a rigid cell wall like plants."}},
            {"vi":"Sai, trứng cá là cơ thể đa bào","en":"Wrong, a fish egg is multicellular","loi":{"vi":"Trứng cá chưa thụ tinh là một tế bào duy nhất có kích thước lớn tới khoảng 1 mm.","en":"An unfertilised fish egg is a single unusually large cell about 1 mm wide."}},
            {"vi":"Đúng, tế bào nào cũng thấy được bằng kính lúp","en":"Right, a hand lens shows every cell","loi":{"vi":"Hãy nghĩ tới tế bào vảy hành: lớp mình phải soi bằng dụng cụ gì?","en":"Think of onion skin cells. Which tool do you need to see them?"}}],
          {"vi":"Trứng cá chưa thụ tinh là tế bào động vật lớn khoảng 1 mm nên kính lúp thấy rõ hình dạng, và nó không có thành tế bào.","en":"An unfertilised fish egg is a ~1 mm animal cell visible through a hand lens and lacks a plant-like cell wall."})
      ]
    },
    {
      id: "sinhhoc6-kh-phan-loai", title: {"vi":"Sinh học 6 · Ghép hai bài: phân loại và cơ thể sinh vật","en":"Biology 6 · Two lessons in one: classification and organisms"}, goal: GOAL,
      levels: [
        lv("b6-cf-ranks", "Bậc phân loại sinh vật và cách viết tên khoa học", "Taxonomic ranks and scientific naming"),
        lv("b6-cf-kingdoms", "Năm giới sinh vật và nối với cấu tạo tế bào", "Five kingdoms of life and link to cell structure"),
        lv("b6-cf-key", "Xây dựng và sử dụng khoá lưỡng phân", "Building and using dichotomous keys"),
        lv("b6-or-cells", "Cơ thể đơn bào và đa bào", "Unicellular and multicellular organisms"),
        lv("b6-or-levels", "Các cấp độ tổ chức cơ thể", "Levels of body organisation")
      ],
      questions: [
        q("b6-cf-ranks-tt5", "b6-classification", 1,
          {"vi":"Bảng ghi tên chi và vị trí hạt của bốn loài cây trong một vườn thực vật. Cặp loài nào vừa có quan hệ họ hàng gần nhau nhất, vừa thuộc thực vật hạt kín?","en":"The table lists the genus and seed location of four plants in a botanical garden. Which pair is both most closely related and flowering plants?"},
          {"vi":"Cây 1 và Cây 2","en":"Plant 1 and Plant 2"},
          [{"vi":"Cây 3 và Cây 4","en":"Plant 3 and Plant 4","loi":{"vi":"Hai cây này cùng chi nhưng hạt nằm lộ trên nón nên thuộc thực vật hạt trần.","en":"These two share a genus, yet their seeds sit exposed on cones as gymnosperms."}},
            {"vi":"Cây 1 và Cây 3","en":"Plant 1 and Plant 3","loi":{"vi":"Hai loài này khác chi và còn thuộc hai nhóm thực vật khác hẳn nhau.","en":"These two differ in genus and even belong to different major plant groups."}},
            {"vi":"Cây 2 và Cây 4","en":"Plant 2 and Plant 4","loi":{"vi":"Cây 2 khác chi với Cây 4 và Cây 4 không có hạt nằm trong quả.","en":"Plant 2 and Plant 4 are in different genera, and Plant 4 lacks fruit-enclosed seeds."}}],
          {"vi":"Cây 1 và Cây 2 cùng chi Citrus nên gần họ hàng nhau, đồng thời có hạt nằm trong quả nên thuộc thực vật hạt kín.","en":"Plant 1 and Plant 2 share genus Citrus, making them closely related, and their seeds are enclosed in fruit as angiosperms."},
          {"loai":"bang","cot":[{"vi":"Cây","en":"Plant"},{"vi":"Tên chi","en":"Genus"},{"vi":"Vị trí hạt","en":"Seed"}],"hang":[[{"vi":"Cây 1","en":"Plant 1"},"Citrus",{"vi":"Trong quả","en":"In fruit"}],[{"vi":"Cây 2","en":"Plant 2"},"Citrus",{"vi":"Trong quả","en":"In fruit"}],[{"vi":"Cây 3","en":"Plant 3"},"Pinus",{"vi":"Trên nón","en":"On cone"}],[{"vi":"Cây 4","en":"Plant 4"},"Pinus",{"vi":"Trên nón","en":"On cone"}]],"alt":{"vi":"Bảng 3 cột Cây, Tên chi, Vị trí hạt: Cây 1 Citrus Trong quả; Cây 2 Citrus Trong quả; Cây 3 Pinus Trên nón; Cây 4 Pinus Trên nón.","en":"3-column table Plant, Genus, Seed: Plant 1 Citrus In fruit; Plant 2 Citrus In fruit; Plant 3 Pinus On cone; Plant 4 Pinus On cone."}}),
        q("b6-cf-ranks-tt6", "b6-classification", 3,
          {"vi":"Cây rêu tường thuộc ngành Rêu, còn cây dương xỉ thuộc ngành Dương xỉ. Bậc phân loại nhỏ nhất mà hai loài này chắc chắn cùng thuộc là bậc nào?","en":"Wall moss belongs to the moss division and ferns belong to the fern division. What is the smallest classification rank they definitely share?"},
          {"vi":"Giới","en":"Kingdom"},
          [{"vi":"Ngành","en":"Division","loi":{"vi":"Đề bài đã cho biết hai cây thuộc hai ngành khác nhau là ngành Rêu và ngành Dương xỉ.","en":"The prompt already states they belong to two different divisions."}},
            {"vi":"Lớp","en":"Class","loi":{"vi":"Lớp là bậc nhỏ hơn ngành; đã khác ngành thì không thể cùng lớp được.","en":"Class is smaller than division; organisms in different divisions cannot share a class."}},
            {"vi":"Bộ","en":"Order","loi":{"vi":"Bộ nằm dưới ngành và lớp, nên hai loài khác ngành không thể xếp chung một bộ.","en":"Order sits below division and class, so species in different divisions cannot share an order."}}],
          {"vi":"Hai cây khác ngành nhưng đều là thực vật nên bậc nhỏ nhất chứa cả ngành Rêu và ngành Dương xỉ là bậc Giới (giới Thực vật).","en":"Both are plants in different divisions, so the smallest rank containing both divisions is Kingdom (Kingdom Plantae)."}),
        q("b6-cf-kingdoms-tt5", "b6-classification", 0,
          {"vi":"Biểu đồ ghi tỉ lệ phần trăm của 200 loài sinh vật khảo sát trong một khu bảo tồn. Có tất cả bao nhiêu loài thuộc hai giới không có lục lạp là Động vật và Nấm?","en":"The chart shows percentages of 200 species surveyed in a nature reserve. How many species belong to the two non-photosynthetic kingdoms, Animals and Fungi?"},
          {"vi":"100 loài","en":"100 species"},
          [{"vi":"70 loài","en":"70 species","loi":{"vi":"70 loài mới là riêng giới Động vật (35% của 200), chưa cộng thêm giới Nấm.","en":"70 species counts only Animals (35% of 200), leaving out Fungi."}},
            {"vi":"120 loài","en":"120 species","loi":{"vi":"Tỉ lệ 60% chỉ đúng nếu cộng nhầm thêm phần Nguyên sinh; đề chỉ hỏi Động vật và Nấm.","en":"60% mistakenly includes Protists; the question asks only for Animals and Fungi."}},
            {"vi":"50 loài","en":"50 species","loi":{"vi":"50 là số phần trăm của hai giới, chưa nhân với tổng 200 loài đã khảo sát.","en":"50 is the combined percentage, before multiplying by the 200 surveyed species."}}],
          {"vi":"Giới Động vật chiếm 35%, giới Nấm chiếm 15%, tổng là 50%. Số loài của hai giới này là 200 · 50 : 100 = 100 (loài).","en":"Animals make up 35% and Fungi 15%, totalling 50%. That gives 200 · 50 : 100 = 100 species."},
          {"loai":"quat","phan":[{"so":40,"nhan":{"vi":"Thực vật","en":"Plants"}},{"so":35,"nhan":{"vi":"Động vật","en":"Animals"}},{"so":15,"nhan":{"vi":"Nấm","en":"Fungi"}},{"so":10,"nhan":{"vi":"Nguyên sinh","en":"Protists"}}],"alt":{"vi":"Biểu đồ quạt tròn tỉ lệ số loài: Thực vật 40%, Động vật 35%, Nấm 15%, Nguyên sinh 10%.","en":"Pie chart of species shares: Plants 40%, Animals 35%, Fungi 15%, Protists 10%."}}),
        q("b6-cf-kingdoms-tt6", "b6-classification", 2,
          {"vi":"Vi khuẩn lactic trong sữa chua và nấm men làm bánh mì đều có cơ thể chỉ gồm một tế bào. Vì sao chúng vẫn được xếp vào hai giới khác nhau?","en":"Lactic bacteria in yoghurt and baking yeast are both single-celled. Why are they still placed in two different kingdoms?"},
          {"vi":"Vi khuẩn nhân sơ, nấm men nhân thực","en":"Bacteria are prokaryotic, yeast eukaryotic"},
          [{"vi":"Nấm men tự quang hợp còn vi khuẩn không","en":"Yeast photosynthesizes while bacteria do not","loi":{"vi":"Tế bào nấm men không có lục lạp nên nó không tự quang hợp tạo thức ăn.","en":"Yeast cells have no chloroplasts, so yeast cannot photosynthesize."}},
            {"vi":"Vi khuẩn có nhiều tế bào hơn nấm men","en":"Bacteria have more cells than yeast","loi":{"vi":"Cả vi khuẩn lactic lẫn nấm men đều là sinh vật đơn bào gồm đúng một tế bào.","en":"Both lactic bacteria and yeast are single-celled organisms."}},
            {"vi":"Vi khuẩn luôn gây hại còn nấm men có ích","en":"Bacteria always harm while yeast helps","loi":{"vi":"Vi khuẩn lactic cũng có ích và việc xếp giới dựa trên cấu tạo tế bào, không theo lợi hại.","en":"Lactic bacteria are helpful too, and kingdom placement depends on cell structure."}}],
          {"vi":"Vi khuẩn lactic là tế bào nhân sơ nên thuộc giới Khởi sinh; nấm men là tế bào nhân thực nên thuộc giới Nấm.","en":"Lactic bacteria are prokaryotic and belong to Monera, whereas yeast is eukaryotic and belongs to Fungi."}),
        q("b6-cf-key-tt5", "b6-classification", 2,
          {"vi":"Lan lập khoá lưỡng phân tách bốn cây (rêu, dương xỉ, thông, xoài) theo sơ đồ ba bước như hình. Sơ đồ của Lan bắt đầu sai ở bước nào?","en":"Lan builds a dichotomous key for four plants (moss, fern, pine, mango) in three steps as shown. Which step first goes wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Kiểm tra xem câu hỏi về quả có tách rõ cây hạt trần và cây hạt kín không.","en":"Check whether asking about fruit cleanly separates gymnosperms from angiosperms."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Xem lại đặc điểm mạch dẫn có phải dấu hiệu rõ ràng để phân biệt rêu và dương xỉ không.","en":"Review whether vascular vessels clearly distinguish mosses from ferns."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy đưa từng câu hỏi cho hai bạn khác nhau trả lời. Hai bạn có luôn trả lời giống nhau không?","en":"Give each question to two different people. Would they always give the same answer?"}}],
          {"vi":"“Đẹp hay không đẹp” tuỳ cảm nhận mỗi người, không phải đặc điểm sinh học đối lập rõ ràng để tách nhóm, nên Bước 1 sai.","en":"'Pretty or not' depends on personal taste rather than an objective biological trait, so Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"1. Tách bằng câu: Cây đẹp hay không?","en":"1. Split by: Is the plant pretty?"},{"vi":"2. Tách nhóm hạt bằng: Có quả không?","en":"2. Split seed group by: Has fruit?"},{"vi":"3. Tách nhóm bào tử: Có mạch dẫn?","en":"3. Split spore group: Has vessels?"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 Tách bằng câu: Cây đẹp hay không?; Bước 2 Tách nhóm hạt bằng: Có quả không?; Bước 3 Tách nhóm bào tử: Có mạch dẫn?.","en":"3-step diagram: Step 1 Split by: Is the plant pretty?; Step 2 Split seed group by: Has fruit?; Step 3 Split spore group: Has vessels?."}}),
        q("b6-cf-key-tt6", "b6-classification", 0,
          {"vi":"Để tách riêng cá voi và cá chép trong một khoá lưỡng phân, câu hỏi nào chia đúng hai con vật này thành hai nhánh riêng?","en":"To separate a whale and a carp in a dichotomous key, which question splits them cleanly into two branches?"},
          {"vi":"Nuôi con bằng sữa hay không?","en":"Does it feed young with milk?"},
          [{"vi":"Sống dưới nước hay trên cạn?","en":"Lives in water or on land?","loi":{"vi":"Cả cá voi và cá chép đều sống dưới nước nên câu hỏi này không tách được hai con.","en":"Both whales and carp live in water, so this question fails to separate them."}},
            {"vi":"Có xương sống hay không có?","en":"Has a backbone or not?","loi":{"vi":"Cả nhóm Thú lẫn nhóm Cá đều là động vật có xương sống nên vẫn ở chung một nhánh.","en":"Both mammals and fish have backbones, leaving them in the same branch."}},
            {"vi":"Bơi nhanh hay bơi chậm hơn?","en":"Swims fast or swims slowly?","loi":{"vi":"Nhanh hay chậm mang tính cảm nhận, không phải đặc điểm đối lập rõ ràng cho khoá.","en":"Fast or slow is subjective rather than a clear opposing trait for a key."}}],
          {"vi":"Cá voi là động vật nhóm Thú nên nuôi con bằng sữa, còn cá chép thuộc nhóm Cá thì không; câu hỏi này tách rõ hai nhánh.","en":"Whales are mammals that nurse their young with milk, whereas carp are fish and do not, cleanly splitting the two."}),
        q("b6-or-cells-tt5", "b6-organisms", 3,
          {"vi":"Bảng ghi đặc điểm bốn sinh vật nhân thực thuộc giới Nguyên sinh và giới Nấm. Mẫu nào khớp với loài rong mơ sống ở biển?","en":"The table lists features of four eukaryotes from Protista and Fungi. Which sample matches sea sargassum (brown algae)?"},
          {"vi":"Mẫu C","en":"Sample C"},
          [{"vi":"Mẫu A","en":"Sample A","loi":{"vi":"Mẫu A chỉ có một tế bào giống trùng roi xanh, còn rong mơ là cơ thể đa bào lớn.","en":"Sample A has only one cell like euglena, while sargassum is a large multicellular alga."}},
            {"vi":"Mẫu B","en":"Sample B","loi":{"vi":"Mẫu B đơn bào và không có lục lạp, khớp với trùng giày hoặc nấm men.","en":"Sample B is single-celled without chloroplasts, matching paramecium or yeast."}},
            {"vi":"Mẫu D","en":"Sample D","loi":{"vi":"Mẫu D đa bào nhưng thiếu lục lạp, khớp với nấm rơm chứ không phải tảo quang hợp.","en":"Sample D is multicellular without chloroplasts, matching a mushroom rather than photosynthetic algae."}}],
          {"vi":"Rong mơ thuộc nhóm tảo trong giới Nguyên sinh, có cơ thể đa bào và có lục lạp để tự quang hợp, đúng với Mẫu C.","en":"Sargassum is a multicellular alga in Protista that contains chloroplasts for photosynthesis, matching Sample C."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Số tế bào","en":"Cells"},{"vi":"Lục lạp","en":"Chloro."}],"hang":[[{"vi":"Mẫu A","en":"Sample A"},"1",{"vi":"Có","en":"Yes"}],[{"vi":"Mẫu B","en":"Sample B"},"1",{"vi":"Không","en":"No"}],[{"vi":"Mẫu C","en":"Sample C"},{"vi":"Nhiều","en":"Many"},{"vi":"Có","en":"Yes"}],[{"vi":"Mẫu D","en":"Sample D"},{"vi":"Nhiều","en":"Many"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng 3 cột Mẫu, Số tế bào, Lục lạp: Mẫu A 1, Có; Mẫu B 1, Không; Mẫu C Nhiều, Có; Mẫu D Nhiều, Không.","en":"3-column table Sample, Cells, Chloro.: Sample A 1, Yes; Sample B 1, No; Sample C Many, Yes; Sample D Many, No."}}),
        q("b6-or-cells-tt6", "b6-organisms", 1,
          {"vi":"Soi một giọt sữa chua pha loãng, Minh thấy chuỗi 6 hạt vi khuẩn hình cầu dính liền nhau rồi nói: “Sáu hạt này ghép thành một cơ thể đa bào.” Minh đúng hay sai?","en":"Viewing diluted yoghurt, Minh sees a chain of 6 round bacteria stuck together and says: 'These six cells form one multicellular organism.' Is Minh right or wrong?"},
          {"vi":"Sai, đó là sáu cơ thể đơn bào","en":"Wrong, they are six unicellular ones"},
          [{"vi":"Đúng, dính liền là thành đa bào","en":"Right, sticking makes it multicellular","loi":{"vi":"Các tế bào chỉ đứng thành chuỗi chứ không chia việc thành mô và cơ quan.","en":"The cells merely form a chain without specialising into tissues and organs."}},
            {"vi":"Đúng, đó là một mô của sữa chua","en":"Right, it is a yoghurt tissue","loi":{"vi":"Mỗi hạt vi khuẩn tự thực hiện mọi hoạt động sống như một cơ thể riêng biệt.","en":"Each bacterial cell carries out all life processes as its own separate organism."}},
            {"vi":"Sai, vi khuẩn là hạt virus dính nhau","en":"Wrong, bacteria are stuck viruses","loi":{"vi":"Vi khuẩn là tế bào hoàn chỉnh, khác hẳn virus chưa có cấu tạo tế bào.","en":"Bacteria are complete cells, quite different from viruses without cell structure."}}],
          {"vi":"Vi khuẩn hình cầu thường đứng thành chuỗi nhưng mỗi tế bào vẫn tự sống độc lập, nên chuỗi 6 hạt là 6 cơ thể đơn bào.","en":"Round bacteria often form chains, yet each cell lives independently, so a chain of 6 is six unicellular organisms."}),
        q("b6-or-levels-tt5", "b6-organisms", 1,
          {"vi":"Bảng ghi các bộ phận thuộc hệ rễ và hệ chồi của bốn loài cây trong vườn. Cây nào thuộc nhóm thực vật hạt trần?","en":"The table lists parts of the root system and shoot system of four garden plants. Which plant is a gymnosperm?"},
          {"vi":"Cây 3","en":"Plant 3"},
          [{"vi":"Cây 1","en":"Plant 1","loi":{"vi":"Cây 1 chỉ có rễ giả và lá nhỏ, đó là đặc điểm của ngành Rêu.","en":"Plant 1 has only rhizoids and tiny leaves, which characterizes mosses."}},
            {"vi":"Cây 2","en":"Plant 2","loi":{"vi":"Cây 2 có rễ thật và lá mang đốm bào tử ở mặt dưới, thuộc ngành Dương xỉ.","en":"Plant 2 has true roots and leaves with spore spots underneath, placing it in ferns."}},
            {"vi":"Cây 4","en":"Plant 4","loi":{"vi":"Cây 4 có hoa và quả ở hệ chồi nên thuộc thực vật hạt kín.","en":"Plant 4 bears flowers and fruits on its shoot system, making it an angiosperm."}}],
          {"vi":"Thực vật hạt trần có rễ thật và cơ quan sinh sản ở hệ chồi là nón mang hạt lộ, không có hoa và quả, đúng với Cây 3.","en":"Gymnosperms have true roots and cones bearing exposed seeds on the shoot system, without flowers or fruit, matching Plant 3."},
          {"loai":"bang","cot":[{"vi":"Cây","en":"Plant"},{"vi":"Hệ rễ","en":"Root"},{"vi":"Hệ chồi","en":"Shoot"}],"hang":[[{"vi":"Cây 1","en":"Plant 1"},{"vi":"Rễ giả","en":"Rhizoid"},{"vi":"Lá nhỏ","en":"Tiny leaf"}],[{"vi":"Cây 2","en":"Plant 2"},{"vi":"Rễ thật","en":"True root"},{"vi":"Đốm lá","en":"Spore dot"}],[{"vi":"Cây 3","en":"Plant 3"},{"vi":"Rễ thật","en":"True root"},{"vi":"Nón gỗ","en":"Wood cone"}],[{"vi":"Cây 4","en":"Plant 4"},{"vi":"Rễ thật","en":"True root"},{"vi":"Hoa, quả","en":"Flower"}]],"alt":{"vi":"Bảng 3 cột Cây, Hệ rễ, Hệ chồi: Cây 1 Rễ giả, Lá nhỏ; Cây 2 Rễ thật, Đốm lá; Cây 3 Rễ thật, Nón gỗ; Cây 4 Rễ thật, Hoa, quả.","en":"3-column table Plant, Root, Shoot: Plant 1 Rhizoid, Tiny leaf; Plant 2 True root, Spore dot; Plant 3 True root, Wood cone; Plant 4 True root, Flower."}}),
        q("b6-or-levels-tt6", "b6-organisms", 3,
          {"vi":"Con ếch đã có phổi thuộc hệ hô hấp, nhưng khi trời hạn kéo dài làm da khô đi, ếch vẫn khó thở. Điều này cho thấy điều gì ở ếch?","en":"A frog has lungs in its respiratory system, yet during a drought when its skin dries out, it struggles to breathe. What does this show?"},
          {"vi":"Ếch còn hô hấp qua lớp da ẩm","en":"Frogs also breathe through moist skin"},
          [{"vi":"Phổi của ếch chỉ hoạt động dưới nước","en":"Frog lungs work only underwater","loi":{"vi":"Phổi giúp ếch thở không khí trên cạn, còn dưới nước phổi không lấy được oxygen hoà tan.","en":"Lungs breathe air on land rather than extracting dissolved oxygen underwater."}},
            {"vi":"Ếch trưởng thành thở hoàn toàn bằng mang","en":"Adult frogs breathe only with gills","loi":{"vi":"Chỉ nòng nọc mới thở bằng mang; con xem ngoài phổi, phần nào đang bị khô.","en":"Only tadpoles breathe with gills; check what else besides lungs is drying out."}},
            {"vi":"Các cơ quan của ếch không liên quan nhau","en":"Frog organs work independently","loi":{"vi":"Da khô ảnh hưởng trực tiếp tới việc thở, cho thấy các cơ quan trong cơ thể đa bào phối hợp chặt.","en":"Dry skin directly impairs breathing, showing organs in a multicellular body work together."}}],
          {"vi":"Ếch thuộc nhóm Lưỡng cư, hô hấp bằng cả phổi và lớp da ẩm; khi da khô đi thì việc trao đổi khí bị cản trở.","en":"Frogs are amphibians that breathe with both lungs and moist skin, so drying skin hampers gas exchange."})
      ]
    },
    {
      id: "sinhhoc6-kh-vi-sinh-vat", title: {"vi":"Sinh học 6 · Ghép hai bài: vi khuẩn, virus, nguyên sinh vật và nấm","en":"Biology 6 · Two lessons in one: bacteria, viruses, protists and fungi"}, goal: GOAL,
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
        q("b6-ba-structure-tt5", "b6-bacteria", 0,
          {"vi":"Bảng mô tả bốn đối tượng rất nhỏ quan sát bằng kính hiển vi điện tử. Mẫu nào là vi khuẩn có thể tự bơi chủ động trong nước?","en":"The table describes four tiny specimens viewed under an electron microscope. Which sample is a bacterium that can actively swim in water?"},
          {"vi":"Mẫu A","en":"Sample A"},
          [{"vi":"Mẫu B","en":"Sample B","loi":{"vi":"Mẫu B chưa có cấu tạo tế bào và có vỏ gai, đó là đặc điểm của virus.","en":"Sample B lacks cell structure and has a spiked coat, matching a virus."}},
            {"vi":"Mẫu C","en":"Sample C","loi":{"vi":"Lông giúp vi khuẩn bám vào bề mặt chứ không quay như chân vịt để bơi.","en":"Pili help bacteria cling to surfaces rather than spinning like a propeller to swim."}},
            {"vi":"Mẫu D","en":"Sample D","loi":{"vi":"Mẫu D chưa có cấu tạo tế bào và có dạng hỗn hợp đầu-đuôi, đó là virus.","en":"Sample D has no cell structure and a head-tail shape, identifying a virus."}}],
          {"vi":"Vi khuẩn có cấu tạo tế bào hoàn chỉnh và dùng roi quay như chân vịt để tự bơi trong nước, đúng với Mẫu A.","en":"Bacteria have cellular structure and use a flagellum like a propeller to swim actively, matching Sample A."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Tế bào","en":"Cell"},{"vi":"Đặc điểm","en":"Feature"}],"hang":[[{"vi":"Mẫu A","en":"Sample A"},{"vi":"Có","en":"Yes"},{"vi":"Có roi","en":"Flagellum"}],[{"vi":"Mẫu B","en":"Sample B"},{"vi":"Không","en":"No"},{"vi":"Vỏ gai","en":"Spikes"}],[{"vi":"Mẫu C","en":"Sample C"},{"vi":"Có","en":"Yes"},{"vi":"Lông bám","en":"Pili"}],[{"vi":"Mẫu D","en":"Sample D"},{"vi":"Không","en":"No"},{"vi":"Đầu, đuôi","en":"Head-tail"}]],"alt":{"vi":"Bảng 3 cột Mẫu, Tế bào, Đặc điểm: Mẫu A Có, Có roi; Mẫu B Không, Vỏ gai; Mẫu C Có, Lông bám; Mẫu D Không, Đầu, đuôi.","en":"3-column table Sample, Cell, Feature: Sample A Yes, Flagellum; Sample B No, Spikes; Sample C Yes, Pili; Sample D No, Head-tail."}}),
        q("b6-ba-structure-tt6", "b6-bacteria", 2,
          {"vi":"Ngoài việc cuốn trôi chất bẩn, rửa tay bằng xà phòng ít nhất 20 giây còn diệt được nhiều vi khuẩn nhờ tác động trực tiếp vào bộ phận nào của tế bào vi khuẩn?","en":"Besides washing away dirt, washing hands with soap for at least 20 seconds kills many bacteria by directly damaging which part of the bacterial cell?"},
          {"vi":"Làm rách màng tế bào","en":"Tears open the cell membrane"},
          [{"vi":"Phá vỡ màng nhân bên trong","en":"Breaks the inner nuclear membrane","loi":{"vi":"Vi khuẩn là tế bào nhân sơ nên vốn không có màng nhân bao quanh vật chất di truyền.","en":"Bacteria are prokaryotes and do not have a nuclear membrane."}},
            {"vi":"Làm rụng các hạt lục lạp","en":"Removes the chloroplasts","loi":{"vi":"Tế bào vi khuẩn không có bào quan lục lạp như tế bào lá cây xanh.","en":"Bacterial cells do not contain chloroplasts like green plant leaf cells."}},
            {"vi":"Làm teo không bào lớn ở giữa","en":"Shrinks the large central vacuole","loi":{"vi":"Không bào lớn là đặc điểm của tế bào thực vật, không có ở tế bào vi khuẩn.","en":"A large central vacuole is a plant cell feature, not found in bacteria."}}],
          {"vi":"Xà phòng có thể làm rách màng tế bào của nhiều vi khuẩn, khiến chất bên trong thoát ra ngoài và vi khuẩn chết.","en":"Soap can tear the cell membrane of many bacteria, letting inner contents leak out so the bacteria die."}),
        q("b6-ba-roles-tt5", "b6-bacteria", 2,
          {"vi":"Ban đầu bốn hộp đều có 100 g lá khô: Hộp 1 đất rừng ẩm, Hộp 2 đất hấp nóng ẩm, Hộp 3 đất rừng khô, Hộp 4 đất rừng giữ lạnh 4 °C. Sau 3 tháng, Hộp 1 phân huỷ nhiều hơn Hộp 2 bao nhiêu gam lá?","en":"Four boxes start with 100 g of dry leaves: Box 1 moist forest soil, Box 2 steamed moist soil, Box 3 dry forest soil, Box 4 cold 4 °C forest soil. After 3 months, how many more grams did Box 1 decompose than Box 2?"},
          {"vi":"70 g","en":"70 g"},
          [{"vi":"80 g","en":"80 g","loi":{"vi":"Đây là lượng lá đã phân huỷ ở riêng một hộp. Đề hỏi hai hộp hơn kém nhau bao nhiêu.","en":"This is what one box alone broke down. The question asks for the difference between two boxes."}},
            {"vi":"20 g","en":"20 g","loi":{"vi":"Số này là lá còn lại. Cột trên biểu đồ ghi lá còn hay lá đã phân huỷ?","en":"This is the leaves left. Do the bars show leaves left or leaves broken down?"}},
            {"vi":"60 g","en":"60 g","loi":{"vi":"Cách này so với hộp giữ lạnh. Đề so với hộp nào?","en":"This compares with the cold box. Which box does the question name?"}}],
          {"vi":"Hộp 1 còn 20 g nên đã phân huỷ 100 − 20 = 80 g. Hộp 2 còn 90 g nên phân huỷ 100 − 90 = 10 g. Hiệu là 80 − 10 = 70 g.","en":"Box 1 has 20 g left, so 100 − 20 = 80 g broke down. Box 2 has 90 g left, so 100 − 90 = 10 g broke down. The difference is 80 − 10 = 70 g."},
          {"loai":"cot","donVi":{"vi":"g lá còn","en":"g left"},"vach":10,"cot":[{"so":20,"nhan":{"vi":"Hộp 1","en":"Box 1"}},{"so":90,"nhan":{"vi":"Hộp 2","en":"Box 2"}},{"so":70,"nhan":{"vi":"Hộp 3","en":"Box 3"}},{"so":80,"nhan":{"vi":"Hộp 4","en":"Box 4"}}],"alt":{"vi":"Biểu đồ cột khối lượng lá còn lại: Hộp 1 20 g, Hộp 2 90 g, Hộp 3 70 g, Hộp 4 80 g.","en":"Bar chart of leaves left: Box 1 20 g, Box 2 90 g, Box 3 70 g, Box 4 80 g."}}),
        q("b6-ba-roles-tt6", "b6-bacteria", 0,
          {"vi":"Thảo nói: “Bệnh tả do vi khuẩn gây ra nên bác sĩ có thể kê kháng sinh phù hợp, còn bệnh cúm do virus gây ra nên tự uống kháng sinh sẽ không khỏi.” Thảo đúng hay sai?","en":"Thao says: 'Cholera is caused by bacteria so a doctor may prescribe suitable antibiotics, whereas flu is caused by a virus so taking antibiotics will not cure it.' Is Thao right or wrong?"},
          {"vi":"Đúng, kháng sinh không trị virus","en":"Right, antibiotics do not treat viruses"},
          [{"vi":"Sai, kháng sinh diệt được cả virus cúm","en":"Wrong, antibiotics kill flu viruses too","loi":{"vi":"Virus không có cấu tạo tế bào như vi khuẩn nên thuốc kháng sinh không tác dụng lên virus.","en":"Viruses lack bacterial cell structure, so antibiotics do not work against them."}},
            {"vi":"Sai, bệnh tả cũng do virus gây ra","en":"Wrong, cholera is also viral","loi":{"vi":"Bệnh tả do vi khuẩn theo nước và thức ăn bẩn vào cơ thể gây ra, không phải virus.","en":"Cholera is caused by bacteria entering through contaminated water or food, not viruses."}},
            {"vi":"Đúng, nên tự mua kháng sinh khi đau bụng","en":"Right, so buy antibiotics for stomachache","loi":{"vi":"Tuyệt đối không tự ý uống kháng sinh; chỉ dùng thuốc theo đơn và hướng dẫn của bác sĩ.","en":"Never take antibiotics on your own; use them only when prescribed by a doctor."}}],
          {"vi":"Kháng sinh chỉ trị bệnh do vi khuẩn khi có chỉ định bác sĩ và không diệt được virus gây cúm, nên Thảo nói đúng.","en":"Antibiotics only treat bacterial infections under a doctor's prescription and do not kill flu viruses, so Thao is right."}),
        q("b6-vi-structure-tt5", "b6-viruses", 3,
          {"vi":"Bảng ghi cấu tạo và môi trường nhân lên của bốn mẫu rất nhỏ trong thí nghiệm. Mẫu nào là virus?","en":"The table lists structure and reproduction sites of four tiny lab samples. Which sample is a virus?"},
          {"vi":"Mẫu A","en":"Sample A"},
          [{"vi":"Mẫu B","en":"Sample B","loi":{"vi":"Mẫu B có cấu tạo tế bào và tự nhân lên trong sữa ấm như vi khuẩn lactic.","en":"Sample B has cell structure and multiplies in warm milk like lactic bacteria."}},
            {"vi":"Mẫu C","en":"Sample C","loi":{"vi":"Mẫu C có cấu tạo tế bào và mọc trên bánh ẩm giống nấm mốc.","en":"Sample C has cell structure and grows on damp bread like mould."}},
            {"vi":"Mẫu D","en":"Sample D","loi":{"vi":"Mẫu D có cấu tạo tế bào và sống tự do trong nước ao như nguyên sinh vật.","en":"Sample D has cell structure and lives freely in pond water like protists."}}],
          {"vi":"Virus chưa có cấu tạo tế bào và chỉ nhân lên được bên trong tế bào sống của sinh vật chủ, đúng với Mẫu A.","en":"Viruses lack cellular structure and reproduce only inside living host cells, matching Sample A."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Tế bào","en":"Cell"},{"vi":"Nhân lên","en":"Multiplies"}],"hang":[[{"vi":"Mẫu A","en":"Sample A"},{"vi":"Không","en":"No"},{"vi":"Tế bào","en":"Host cell"}],[{"vi":"Mẫu B","en":"Sample B"},{"vi":"Có","en":"Yes"},{"vi":"Sữa ấm","en":"Warm milk"}],[{"vi":"Mẫu C","en":"Sample C"},{"vi":"Có","en":"Yes"},{"vi":"Bánh ẩm","en":"Damp bread"}],[{"vi":"Mẫu D","en":"Sample D"},{"vi":"Có","en":"Yes"},{"vi":"Nước ao","en":"Pond"}]],"alt":{"vi":"Bảng 3 cột Mẫu, Tế bào, Nhân lên: Mẫu A Không, Tế bào; Mẫu B Có, Sữa ấm; Mẫu C Có, Bánh ẩm; Mẫu D Có, Nước ao.","en":"3-column table Sample, Cell, Multiplies: Sample A No, Host cell; Sample B Yes, Warm milk; Sample C Yes, Damp bread; Sample D Yes, Pond."}}),
        q("b6-vi-structure-tt6", "b6-viruses", 1,
          {"vi":"Một vi khuẩn trong bát canh ấm có thể phân chia tăng gấp đôi liên tiếp, còn 100 hạt virus cúm trên mặt bàn khô sau 2 giờ vẫn không tăng thêm hạt nào. Vì sao?","en":"A bacterium in warm soup doubles repeatedly, while 100 flu virus particles on a dry table do not increase after 2 hours. Why?"},
          {"vi":"Virus chỉ nhân lên trong tế bào sống","en":"Viruses multiply only in living cells"},
          [{"vi":"Virus chết ngay khi rời người bệnh","en":"Viruses die immediately outside hosts","loi":{"vi":"Trên đồ vật, virus không nhân lên nhưng vẫn có thể giữ khả năng lây trong vài giờ.","en":"On surfaces, viruses cannot multiply yet can remain infectious for hours."}},
            {"vi":"Virus phân chia rất chậm trên mặt bàn","en":"Viruses divide slowly on the table","loi":{"vi":"Virus không tự phân chia tế bào trên vật vô sinh dù chờ bao lâu đi nữa.","en":"Viruses never divide on non-living surfaces regardless of how long they sit."}},
            {"vi":"Mặt bàn thiếu ánh sáng cho virus","en":"The table lacks light for viruses","loi":{"vi":"Virus không quang hợp nên ánh sáng không phải điều kiện để virus nhân lên.","en":"Viruses do not photosynthesize, so sunlight is not what they need to multiply."}}],
          {"vi":"Virus chưa có cấu tạo tế bào nên không tự lớn lên và phân chia như vi khuẩn; chúng chỉ nhân lên được bên trong tế bào sống.","en":"Without cell structure, viruses cannot grow and divide like bacteria; they only multiply inside living cells."}),
        q("b6-vi-roles-tt5", "b6-viruses", 1,
          {"vi":"Bác nông dân phun chế phẩm chứa một loài virus chỉ nhân lên trong sâu ăn lá; ong thụ phấn quanh ruộng không bị hại. Theo biểu đồ, từ Tuần 1 đến Tuần 4 số sâu mỗi luống giảm bao nhiêu con?","en":"A farmer sprays a bio-pesticide with a virus that multiplies only in leaf caterpillars, leaving pollinating bees unharmed. From Week 1 to Week 4, by how many caterpillars per plot did the count drop?"},
          {"vi":"70 con","en":"70 caterpillars"},
          [{"vi":"10 con","en":"10 caterpillars","loi":{"vi":"10 con là số sâu còn lại ở Tuần 4, chưa lấy số sâu Tuần 1 trừ đi số này.","en":"10 is the number left in Week 4 rather than the decrease from Week 1."}},
            {"vi":"50 con","en":"50 caterpillars","loi":{"vi":"50 con mới là mức giảm từ Tuần 1 đến Tuần 3 (80 − 30), chưa tính đến Tuần 4.","en":"50 is the drop from Week 1 to Week 3 (80 − 30), before Week 4."}},
            {"vi":"30 con","en":"30 caterpillars","loi":{"vi":"30 con chỉ là mức giảm riêng từ Tuần 1 sang Tuần 2 (80 − 50).","en":"30 is only the drop from Week 1 to Week 2 (80 − 50)."}}],
          {"vi":"Tuần 1 có 80 con sâu, Tuần 4 còn 10 con, nên số sâu giảm 80 − 10 = 70 (con) mỗi luống mà vẫn bảo vệ được ong thụ phấn.","en":"Week 1 had 80 caterpillars and Week 4 had 10, a drop of 80 − 10 = 70 per plot while keeping pollinating bees safe."},
          {"loai":"gap","donVi":{"vi":"con sâu","en":"caterpillars"},"vach":10,"diem":[{"so":80,"nhan":{"vi":"Tuần 1","en":"Week 1"}},{"so":50,"nhan":{"vi":"Tuần 2","en":"Week 2"}},{"so":30,"nhan":{"vi":"Tuần 3","en":"Week 3"}},{"so":10,"nhan":{"vi":"Tuần 4","en":"Week 4"}}],"alt":{"vi":"Biểu đồ đoạn thẳng số con sâu mỗi luống: Tuần 1 là 80; Tuần 2 là 50; Tuần 3 là 30; Tuần 4 là 10.","en":"Line graph of caterpillars per plot: Week 1 is 80; Week 2 is 50; Week 3 is 30; Week 4 is 10."}}),
        q("b6-vi-roles-tt6", "b6-viruses", 3,
          {"vi":"Khi bị sốt nhẹ, ho và sổ mũi nghi do cúm, Huy định xử lí theo sơ đồ ba bước như hình. Sơ đồ của Huy bắt đầu sai ở bước nào?","en":"With a mild fever, cough, and runny nose suspected to be flu, Huy plans three steps as shown. Which step first goes wrong?"},
          {"vi":"Bước 1","en":"Step 1"},
          [{"vi":"Bước 2","en":"Step 2","loi":{"vi":"Xem lại thói quen hạn chế bắn giọt dịch mang mầm bệnh ra không khí khi ho.","en":"Review proper habits for limiting droplets when coughing around others."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Kiểm tra xem khi thấy mệt và sốt thì việc trao đổi với người lớn có cần thiết không.","en":"Check whether telling an adult to see a doctor is the right move when sick."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Với từng ô, hãy hỏi: việc này giúp mình mau khoẻ, giúp người khác không bị lây, hay không giúp gì?","en":"For each box, ask: does it help you get well, protect others, or do neither?"}}],
          {"vi":"Cúm do virus gây ra nên kháng sinh không có tác dụng, và không bao giờ tự uống thuốc cũ còn ở nhà, nên Bước 1 sai.","en":"Flu is viral so antibiotics do not help, and one should never take leftover medicine at home, so Step 1 is wrong."},
          {"loai":"day","o":[{"vi":"1. Uống kháng sinh cũ còn ở nhà","en":"1. Take leftover antibiotics at home"},{"vi":"2. Che miệng bằng khuỷu tay khi ho","en":"2. Cover mouth with elbow when coughing"},{"vi":"3. Báo người lớn để được đi khám","en":"3. Tell an adult to visit a doctor"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 Uống kháng sinh cũ còn ở nhà; Bước 2 Che miệng bằng khuỷu tay khi ho; Bước 3 Báo người lớn để được đi khám.","en":"3-step diagram: Step 1 Take leftover antibiotics at home; Step 2 Cover mouth with elbow when coughing; Step 3 Tell an adult to visit a doctor."}}),
        q("b6-pf-protists-tt5", "b6-protists-fungi", 0,
          {"vi":"Bảng ghi mầm bệnh và đường lây của bốn bệnh thường học. Thói quen uống nước đun sôi và rửa tay bằng xà phòng trước khi ăn giúp phòng cặp bệnh nào?","en":"The table lists the pathogen and route of four common diseases. Boiling drinking water and washing hands with soap before meals help prevent which pair?"},
          {"vi":"Kiết lị và Bệnh tả","en":"Dysentery and Cholera"},
          [{"vi":"Sốt rét và Sốt XH","en":"Malaria and Dengue","loi":{"vi":"Hai bệnh này đều truyền qua muỗi đốt nên cần ngủ màn và dọn nước đọng.","en":"Both diseases spread via mosquito bites, requiring bed nets and removing standing water."}},
            {"vi":"Sốt rét và Kiết lị","en":"Malaria and Dysentery","loi":{"vi":"Cả hai đều do nguyên sinh vật nhưng sốt rét lây qua muỗi Anophen, không qua ăn uống.","en":"Both are caused by protists, yet malaria spreads via mosquitoes rather than food or water."}},
            {"vi":"Sốt XH và Bệnh tả","en":"Dengue and Cholera","loi":{"vi":"Sốt xuất huyết truyền qua muỗi vằn đốt ban ngày, không lây qua đường nước uống.","en":"Dengue spreads through daytime mosquito bites rather than drinking water."}}],
          {"vi":"Cả trùng kiết lị (nguyên sinh vật) và vi khuẩn tả đều lây qua đường ăn uống, nên uống nước đun sôi và rửa tay giúp phòng cả hai.","en":"Both dysentery protists and cholera bacteria spread through food and water, so boiled water and handwashing prevent both."},
          {"loai":"bang","cot":[{"vi":"Bệnh","en":"Disease"},{"vi":"Tác nhân","en":"Agent"},{"vi":"Đường lây","en":"Route"}],"hang":[[{"vi":"Sốt rét","en":"Malaria"},{"vi":"Trùng","en":"Protist"},{"vi":"Muỗi đêm","en":"Mosquito"}],[{"vi":"Kiết lị","en":"Dysentery"},{"vi":"Trùng","en":"Protist"},{"vi":"Ăn uống","en":"Food"}],[{"vi":"Sốt XH","en":"Dengue"},{"vi":"Virus","en":"Virus"},{"vi":"Muỗi ngày","en":"Mosquito"}],[{"vi":"Bệnh tả","en":"Cholera"},{"vi":"Vi khuẩn","en":"Bacteria"},{"vi":"Ăn uống","en":"Food"}]],"alt":{"vi":"Bảng 3 cột Bệnh, Tác nhân, Đường lây: Sốt rét Trùng Muỗi đêm; Kiết lị Trùng Ăn uống; Sốt XH Virus Muỗi ngày; Bệnh tả Vi khuẩn Ăn uống.","en":"3-column table Disease, Agent, Route: Malaria Protist Night bit; Dysentery Protist Food; Dengue Virus Day bite; Cholera Bacteria Food."}}),
        q("b6-pf-protists-tt6", "b6-protists-fungi", 2,
          {"vi":"Nếu toàn bộ tảo trong một ao nước ngọt bị chết hết, đàn cá sống trong ao sẽ đối mặt với khó khăn nào trước tiên?","en":"If all the algae in a freshwater pond die out, what problem will the fish in the pond face first?"},
          {"vi":"Thiếu oxygen và nguồn thức ăn","en":"Less oxygen and less food"},
          [{"vi":"Nước ao lập tức cạn khô hết","en":"The pond water dries up at once","loi":{"vi":"Tảo quang hợp tạo oxygen và làm thức ăn chứ không tạo ra lượng nước cho ao.","en":"Algae supply oxygen and food rather than producing the pond's water volume."}},
            {"vi":"Cá khoẻ hơn vì nước sạch hơn","en":"Fish thrive in cleaner water","loi":{"vi":"Mất tảo khiến lượng oxygen hoà tan giảm và chuỗi thức ăn trong ao bị đứt gãy.","en":"Losing algae cuts dissolved oxygen and breaks the pond's food chain."}},
            {"vi":"Không ảnh hưởng vì cá không ăn tảo","en":"No effect since fish ignore algae","loi":{"vi":"Nhiều loài tảo vừa là thức ăn trực tiếp của cá vừa bổ sung oxygen cho nước ao.","en":"Many algae serve directly as fish food and release oxygen into the water."}}],
          {"vi":"Khi có nắng, tảo quang hợp thêm oxygen cho nước và làm thức ăn cho nhiều loài cá; mất tảo làm cá thiếu cả hai.","en":"In sunlight, algae add oxygen to pond water and feed many fish; losing them deprives fish of both."}),
        q("b6-pf-fungi-tt5", "b6-protists-fungi", 2,
          {"vi":"Quang nói: “Cả nấm rơm lẫn cây dương xỉ đều sinh sản bằng bào tử nên phải xếp nấm rơm vào giới Thực vật.” Quang đúng hay sai?","en":"Quang says: 'Both straw mushrooms and ferns reproduce by spores, so straw mushrooms must belong to Kingdom Plantae.' Is Quang right or wrong?"},
          {"vi":"Sai, nấm thiếu lục lạp nên thuộc giới Nấm","en":"Wrong, fungi lack chloroplasts"},
          [{"vi":"Đúng, sinh sản bằng bào tử là thực vật","en":"Right, spore-makers are all plants","loi":{"vi":"Cách dinh dưỡng và có lục lạp hay không mới là căn cứ quan trọng tách Nấm khỏi Thực vật.","en":"Nutrition mode and presence of chloroplasts separate Fungi from Plants, not spores alone."}},
            {"vi":"Sai, dương xỉ sinh sản bằng hạt lộ","en":"Wrong, ferns reproduce by naked seeds","loi":{"vi":"Dương xỉ vẫn sinh sản bằng bào tử ở mặt dưới lá; cây hạt trần mới có hạt lộ.","en":"Ferns do reproduce by spores under leaves; gymnosperms have naked seeds."}},
            {"vi":"Sai, nấm rơm thuộc giới Khởi sinh","en":"Wrong, mushrooms belong to Monera","loi":{"vi":"Nấm rơm là sinh vật đa bào nhân thực nên thuộc giới Nấm, không phải giới Khởi sinh.","en":"Straw mushrooms are multicellular eukaryotes in Kingdom Fungi, not Monera."}}],
          {"vi":"Tuy đều có bào tử, tế bào nấm không có lục lạp và phải lấy thức ăn có sẵn từ rơm mục, nên nấm thuộc giới Nấm riêng.","en":"Despite both making spores, fungi lack chloroplasts and absorb ready-made food, placing them in their own kingdom."}),
        q("b6-pf-fungi-tt6", "b6-protists-fungi", 0,
          {"vi":"Thấy túi bánh mì mềm ở nhà có vài đốm mốc xanh, Kiên xử lí theo sơ đồ ba bước như hình. Sơ đồ của Kiên bắt đầu sai ở bước nào?","en":"Seeing green mould spots on a bag of soft bread at home, Kien follows three steps as shown. Which step first goes wrong?"},
          {"vi":"Bước 2","en":"Step 2"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Nhớ lại xem sợi nấm mốc trên bánh mì mềm có lan sâu vào phần chưa thấy đốm không.","en":"Recall whether mould threads spread deep into parts of soft bread that still look clean."}},
            {"vi":"Bước 3","en":"Step 3","loi":{"vi":"Kiểm tra xem cách bỏ đồ ăn mốc và vệ sinh tay ở cuối sơ đồ có đúng an toàn không.","en":"Check whether sealing the mouldy bread for disposal and washing hands are safe practices."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Hãy nghĩ xem ở từng ô, bào tử nấm mốc có thể đi đâu.","en":"For each box, think about where the mould spores could go."}}],
          {"vi":"Bào tử nấm mốc rất nhẹ, dễ bay vào mũi gây ho hoặc dị ứng nên tuyệt đối không mở túi ngửi đồ ăn mốc; Bước 2 sai.","en":"Mould spores are very light and easily inhaled, causing coughing or allergies, so never open and sniff mouldy food; Step 2 is wrong."},
          {"loai":"day","o":[{"vi":"1. Không ăn cả phần bánh còn trắng","en":"1. Do not eat the white part either"},{"vi":"2. Mở túi ngửi xem có mùi không","en":"2. Open bag and sniff for bad smell"},{"vi":"3. Nhờ người lớn bỏ đi, rửa tay","en":"3. Adult discards it, then wash hands"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 Không ăn cả phần bánh còn trắng; Bước 2 Mở túi ngửi xem có mùi không; Bước 3 Nhờ người lớn bỏ đi, rửa tay.","en":"3-step diagram: Step 1 Do not eat the white part either; Step 2 Open bag and sniff for bad smell; Step 3 Adult discards it, then wash hands."}}),
        q("b6-lm-yoghurt-tt5", "b6-lab-microbes", 3,
          {"vi":"Bảng ghi nhiệt độ ủ suốt 8 giờ và kết quả của bốn hũ sữa đã pha sữa chua giống. Hũ nào còn vi khuẩn lactic sống nhưng làm việc rất chậm vì lạnh?","en":"The table shows 8-hour incubation temperatures and results for four milk jars with yoghurt starter. Which jar still has live lactic bacteria working very slowly due to cold?"},
          {"vi":"Hũ A","en":"Jar A"},
          [{"vi":"Hũ B","en":"Jar B","loi":{"vi":"42 °C nằm trong khoảng ấm 40–45 °C nên vi khuẩn lactic hoạt động mạnh làm sữa đông.","en":"42 °C is within the ideal 40–45 °C range, so lactic bacteria thrive and thicken the milk."}},
            {"vi":"Hũ C","en":"Jar C","loi":{"vi":"Nhiệt độ quá cao 85 °C đã làm chết vi khuẩn lactic chứ không chỉ làm chúng chậm lại.","en":"A high temperature of 85 °C kills lactic bacteria rather than merely slowing them down."}},
            {"vi":"Hũ D","en":"Jar D","loi":{"vi":"Hũ này để ở nhiệt độ phòng. Hãy so các nhiệt độ trong bảng xem đâu là mức lạnh nhất.","en":"This jar is at room temperature. Compare the temperatures to find the coldest."}}],
          {"vi":"Giữ lạnh ở 8 °C không giết chết vi khuẩn lactic mà chỉ làm chúng tăng rất chậm nên sữa chưa đông, đúng với Hũ A.","en":"Keeping milk cold at 8 °C does not kill lactic bacteria; it only slows them down so the milk stays liquid, matching Jar A."},
          {"loai":"bang","cot":[{"vi":"Hũ","en":"Jar"},{"vi":"Nhiệt độ","en":"Temp"},{"vi":"Kết quả","en":"Result"}],"hang":[[{"vi":"Hũ A","en":"Jar A"},"8 °C",{"vi":"Lỏng","en":"Liquid"}],[{"vi":"Hũ B","en":"Jar B"},"42 °C",{"vi":"Đông","en":"Thick"}],[{"vi":"Hũ C","en":"Jar C"},"85 °C",{"vi":"Lỏng","en":"Liquid"}],[{"vi":"Hũ D","en":"Jar D"},"25 °C",{"vi":"Lỏng","en":"Liquid"}]],"alt":{"vi":"Bảng 3 cột Hũ, Nhiệt độ, Kết quả: Hũ A 8 °C Lỏng; Hũ B 42 °C Đông; Hũ C 85 °C Lỏng; Hũ D 25 °C Lỏng.","en":"3-column table Jar, Temp, Result: Jar A 8 °C Liquid; Jar B 42 °C Thick; Jar C 85 °C Liquid; Jar D 25 °C Liquid."}}),
        q("b6-lm-yoghurt-tt6", "b6-lab-microbes", 1,
          {"vi":"Ngay khi mẻ sữa chua vừa đông mịn, người ta cất ngay các hũ vào ngăn mát tủ lạnh thay vì để tiếp ngoài bếp ấm. Làm vậy nhằm mục đích gì?","en":"As soon as homemade yoghurt sets smoothly, the jars are placed in the fridge instead of left in a warm kitchen. What is the purpose?"},
          {"vi":"Làm vi khuẩn lactic phân chia chậm lại","en":"Slows lactic bacteria from dividing"},
          [{"vi":"Diệt sạch hoàn toàn vi khuẩn lactic","en":"Kills all lactic bacteria completely","loi":{"vi":"Ngăn mát tủ lạnh không giết hết vi khuẩn lactic; vì thế sữa chua lạnh vẫn dùng làm giống được.","en":"A fridge does not kill lactic bacteria; chilled yoghurt can still serve as starter."}},
            {"vi":"Giúp vi khuẩn lactic tăng số lượng nhanh","en":"Helps lactic bacteria multiply faster","loi":{"vi":"Vi khuẩn lactic sinh sôi nhanh nhất quanh 40–45 °C, còn nhiệt độ lạnh làm chúng chậm lại.","en":"Lactic bacteria multiply fastest near 40–45 °C, while cold temperatures slow them down."}},
            {"vi":"Biến acid trong sữa trở lại thành đường","en":"Turns acid back into milk sugar","loi":{"vi":"Giữ lạnh chỉ hạn chế tạo thêm acid chứ không đảo ngược quá trình lên men đã xảy ra.","en":"Chilling limits further acid production rather than reversing fermentation."}}],
          {"vi":"Nhiệt độ lạnh làm vi khuẩn lactic phân chia và tạo acid chậm hẳn lại, giúp sữa chua không bị chua gắt và lâu hỏng hơn.","en":"Cold slows bacterial division and acid production, preventing the yoghurt from turning overly sour or spoiling quickly."}),
        q("b6-lm-observe-tt5", "b6-lab-microbes", 1,
          {"vi":"Bảng ghi dụng cụ quan sát và hình ảnh thấy được của bốn mẫu trong giờ thực hành. Mẫu nào là vi khuẩn lactic từ sữa chua không đường đã pha loãng?","en":"The table lists the viewing tool and what students saw for four lab samples. Which sample is lactic bacteria from diluted plain yoghurt?"},
          {"vi":"Mẫu 2","en":"Sample 2"},
          [{"vi":"Mẫu 1","en":"Sample 1","loi":{"vi":"Mẫu 1 thấy phiến nấm bằng kính lúp, khớp với cây nấm lớn bổ dọc chứ không phải vi khuẩn.","en":"Sample 1 shows gills under a hand lens, matching a sliced mushroom rather than bacteria."}},
            {"vi":"Mẫu 3","en":"Sample 3","loi":{"vi":"Sinh vật có lông bơi quanh thân trong nước ao là trùng giày thuộc giới Nguyên sinh.","en":"An organism with swimming cilia in pond water is a paramecium in Protista."}},
            {"vi":"Mẫu 4","en":"Sample 4","loi":{"vi":"Sợi mốc soi qua hộp kín bằng kính lúp thuộc giới Nấm, không phải vi khuẩn lactic.","en":"Mould threads viewed through a closed box with a hand lens are fungi, not bacteria."}}],
          {"vi":"Vi khuẩn rất nhỏ nên phải soi bằng kính hiển vi quang học; ở trường, vi khuẩn lactic trong sữa chua hiện ra như các chấm và que nhỏ, đúng Mẫu 2.","en":"Bacteria are tiny and require a microscope; in school labs, lactic bacteria appear as tiny dots and rods, matching Sample 2."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Dụng cụ","en":"Tool"},{"vi":"Thấy gì","en":"Observed"}],"hang":[[{"vi":"Mẫu 1","en":"Sample 1"},{"vi":"Kính lúp","en":"Hand lens"},{"vi":"Phiến nấm","en":"Gills"}],[{"vi":"Mẫu 2","en":"Sample 2"},{"vi":"Hiển vi","en":"Microsc."},{"vi":"Chấm, que","en":"Dots, rod"}],[{"vi":"Mẫu 3","en":"Sample 3"},{"vi":"Hiển vi","en":"Microsc."},{"vi":"Lông bơi","en":"Cilia"}],[{"vi":"Mẫu 4","en":"Sample 4"},{"vi":"Kính lúp","en":"Hand lens"},{"vi":"Sợi mốc","en":"Mould web"}]],"alt":{"vi":"Bảng 3 cột Mẫu, Dụng cụ, Thấy gì: Mẫu 1 Kính lúp Phiến nấm; Mẫu 2 Hiển vi Chấm, que; Mẫu 3 Hiển vi Lông bơi; Mẫu 4 Kính lúp Sợi mốc.","en":"3-column table Sample, Tool, Observed: Sample 1 Hand lens Gills; Sample 2 Microsc. Dots, rod; Sample 3 Microsc. Cilia; Sample 4 Hand lens Mould web."}}),
        q("b6-lm-observe-tt6", "b6-lab-microbes", 3,
          {"vi":"Cả nấm rơm lẫn cây dương xỉ đều sinh sản bằng bào tử. Khi quan sát mẫu thật, bào tử của nấm rơm và cây dương xỉ lần lượt nằm ở đâu?","en":"Both straw mushrooms and ferns reproduce by spores. When inspecting real specimens, where are spores located in each?"},
          {"vi":"Phiến dưới mũ nấm và đốm dưới lá","en":"Gills under cap and dots under leaf"},
          [{"vi":"Cuống nấm và thân ngầm dưới đất","en":"Mushroom stalk and underground stem","loi":{"vi":"Cuống nấm nâng đỡ mũ, còn bào tử nấm rơi ra từ các phiến xếp toả tròn dưới mũ.","en":"The stalk supports the cap, while spores drop from the radiating gills underneath."}},
            {"vi":"Mặt trên mũ nấm và trên cánh hoa","en":"Top of cap and on flower petals","loi":{"vi":"Cây dương xỉ không có hoa; bào tử nằm ở các ổ bào tử màu nâu mặt dưới lá.","en":"Ferns do not produce flowers; their spores sit in brown spots under the leaves."}},
            {"vi":"Sợi nấm trong rơm và trong quả chín","en":"Threads in straw and inside ripe fruit","loi":{"vi":"Dương xỉ không có quả chứa hạt như cây hạt kín mà tạo bào tử ở mặt dưới lá.","en":"Ferns lack seed-bearing fruit and form spores on the underside of leaves."}}],
          {"vi":"Bào tử nấm rơm nằm trên các phiến dưới mũ nấm, còn bào tử dương xỉ nằm trong các chấm nâu ở mặt dưới lá.","en":"Straw mushroom spores form on gills under the cap, while fern spores sit in brown spots beneath the leaves."})
      ]
    },
    {
      id: "sinhhoc6-kh-cay-con-vat", title: {"vi":"Sinh học 6 · Ghép hai bài: thực vật, động vật và đa dạng sinh học","en":"Biology 6 · Two lessons in one: plants, animals and biodiversity"}, goal: GOAL,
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
        q("b6-pl-groups-tt5", "b6-plants", 0,
          {"vi":"Khi đi thực địa, nhóm học sinh ghi đặc điểm bốn mẫu cây vào bảng. Mẫu nào nhóm cần ghi “chưa chắc” vì chưa đủ dấu hiệu để chốt đúng một nhóm thực vật?","en":"During fieldwork, students record traits of four plant samples in the table. Which sample should be marked 'unsure' for lacking enough evidence to name one group?"},
          {"vi":"Mẫu D","en":"Sample D"},
          [{"vi":"Mẫu A","en":"Sample A","loi":{"vi":"Không có mạch dẫn và sinh sản bằng bào tử đã đủ dấu hiệu để xếp vào ngành Rêu.","en":"Lacking vascular vessels and making spores already identifies the moss group."}},
            {"vi":"Mẫu B","en":"Sample B","loi":{"vi":"Có mạch dẫn và sinh sản bằng bào tử là dấu hiệu đặc trưng của ngành Dương xỉ.","en":"Having vascular vessels and reproducing by spores clearly identifies ferns."}},
            {"vi":"Mẫu C","en":"Sample C","loi":{"vi":"Có mạch dẫn và hạt nằm lộ trên nón đã xác định rõ là thực vật hạt trần.","en":"Having vessels and exposed seeds on cones clearly identifies gymnosperms."}}],
          {"vi":"Mẫu D mới biết có mạch dẫn, chưa thấy cơ quan sinh sản nên chưa phân biệt được Dương xỉ, Hạt trần hay Hạt kín; cần ghi “chưa chắc”.","en":"Sample D only shows vascular vessels without reproductive parts, so it cannot be pinned to one group and should be marked 'unsure'."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Mạch dẫn","en":"Vessels"},{"vi":"Sinh sản","en":"Reprod."}],"hang":[[{"vi":"Mẫu A","en":"Sample A"},{"vi":"Không","en":"No"},{"vi":"Bào tử","en":"Spores"}],[{"vi":"Mẫu B","en":"Sample B"},{"vi":"Có","en":"Yes"},{"vi":"Bào tử","en":"Spores"}],[{"vi":"Mẫu C","en":"Sample C"},{"vi":"Có","en":"Yes"},{"vi":"Hạt lộ","en":"Naked"}],[{"vi":"Mẫu D","en":"Sample D"},{"vi":"Có","en":"Yes"},{"vi":"Chưa rõ","en":"Unclear"}]],"alt":{"vi":"Bảng 3 cột Mẫu, Mạch dẫn, Sinh sản: Mẫu A Không Bào tử; Mẫu B Có Bào tử; Mẫu C Có Hạt lộ; Mẫu D Có Chưa rõ.","en":"3-column table Sample, Vessels, Reprod.: Sample A No Spores; Sample B Yes Spores; Sample C Yes Naked; Sample D Yes Unclear."}}),
        q("b6-pl-groups-tt6", "b6-plants", 2,
          {"vi":"Một đợt khảo sát đa dạng sinh học ở thung lũng ghi nhận đúng 100 loài thực vật với tỉ lệ như biểu đồ. Có bao nhiêu loài sinh sản bằng bào tử?","en":"A valley biodiversity survey records 100 plant species with the shares shown. How many species reproduce by spores?"},
          {"vi":"25 loài","en":"25 species"},
          [{"vi":"15 loài","en":"15 species","loi":{"vi":"Cách này mới tính một nhóm. Còn nhóm nào cũng không có hạt?","en":"This counts one group. Which other group also has no seeds?"}},
            {"vi":"35 loài","en":"35 species","loi":{"vi":"Cách này tính cả cây hạt trần. Hãy đọc kĩ tên của nhóm đó: chúng sinh sản bằng gì?","en":"This includes the conifers. What do conifers carry in their cones?"}},
            {"vi":"10 loài","en":"10 species","loi":{"vi":"Cách này mới tính một nhóm. Hãy xét lần lượt từng nhóm trong biểu đồ.","en":"This counts one group. Check each group in the chart in turn."}}],
          {"vi":"Dương xỉ (15%) và rêu (10%) sinh sản bằng bào tử, tổng là 25%. Trong 100 loài có 25 loài như vậy.","en":"Ferns (15%) and mosses (10%) reproduce by spores, which makes 25%. That is 25 of the 100 species."},
          {"loai":"quat","phan":[{"so":65,"nhan":{"vi":"Hạt kín","en":"Flowering"}},{"so":15,"nhan":{"vi":"Dương xỉ","en":"Ferns"}},{"so":10,"nhan":{"vi":"Rêu","en":"Mosses"}},{"so":10,"nhan":{"vi":"Hạt trần","en":"Conifers"}}],"alt":{"vi":"Biểu đồ quạt tròn tỉ lệ 100 loài thực vật: Hạt kín 65%, Dương xỉ 15%, Rêu 10%, Hạt trần 10%.","en":"Pie chart of 100 plant species: Flowering 65%, Ferns 15%, Mosses 10%, Conifers 10%."}}),
        q("b6-pl-roles-tt5", "b6-plants", 2,
          {"vi":"Biểu đồ ghi khối lượng đất bị nước mưa cuốn trôi ở bốn ô đất cùng độ dốc sau một cơn mưa lớn: Ô 1 đất trống, Ô 2 cỏ thưa, Ô 3 cây bụi, Ô 4 rừng nhiều tầng cây. Lượng đất trôi ở Ô 1 gấp mấy lần Ô 4?","en":"The chart shows soil washed away on four equal-slope plots after heavy rain: Plot 1 bare soil, Plot 2 sparse grass, Plot 3 shrubs, Plot 4 multi-layer forest. Plot 1 lost how many times as much soil as Plot 4?"},
          {"vi":"8 lần","en":"8 times"},
          [{"vi":"42 lần","en":"42 times","loi":{"vi":"42 kg là hiệu số giữa 48 kg và 6 kg; hỏi gấp mấy lần cần thực hiện phép chia.","en":"42 kg is the difference 48 − 6; finding how many times as much requires division."}},
            {"vi":"4 lần","en":"4 times","loi":{"vi":"4 lần là tỉ số giữa Ô 1 và Ô 3 cây bụi (48 : 12), không phải so với Ô 4.","en":"4 times compares Plot 1 with Plot 3 shrubs (48 : 12) rather than Plot 4."}},
            {"vi":"2 lần","en":"2 times","loi":{"vi":"2 lần chỉ là tỉ số giữa Ô 1 đất trống và Ô 2 cỏ thưa (48 : 24).","en":"2 times compares Plot 1 with Plot 2 sparse grass (48 : 24)."}}],
          {"vi":"Ô 1 đất trống mất 48 kg đất, Ô 4 có rừng nhiều tầng cây chỉ mất 6 kg nhờ tán lá đỡ mưa và rễ giữ đất; tỉ số là 48 : 6 = 8 (lần).","en":"Bare Plot 1 lost 48 kg while forested Plot 4 lost only 6 kg thanks to canopy and roots, giving 48 : 6 = 8 times."},
          {"loai":"cot","donVi":{"vi":"kg đất","en":"kg soil"},"vach":6,"cot":[{"so":48,"nhan":{"vi":"Ô 1","en":"Plot 1"}},{"so":24,"nhan":{"vi":"Ô 2","en":"Plot 2"}},{"so":12,"nhan":{"vi":"Ô 3","en":"Plot 3"}},{"so":6,"nhan":{"vi":"Ô 4","en":"Plot 4"}}],"alt":{"vi":"Biểu đồ cột khối lượng đất trôi (kg): Ô 1 là 48; Ô 2 là 24; Ô 3 là 12; Ô 4 là 6.","en":"Bar chart of soil washed away (kg): Plot 1 is 48; Plot 2 is 24; Plot 3 is 12; Plot 4 is 6."}}),
        q("b6-pl-roles-tt6", "b6-plants", 0,
          {"vi":"Mai nói: “Ban ngày cây xanh vừa hô hấp vừa quang hợp nhưng lượng oxygen tạo ra nhiều hơn lượng dùng, nhờ đó giúp cung cấp oxygen cho nhiều loài sinh vật khác.” Mai đúng hay sai?","en":"Mai says: 'By day, green plants both respire and photosynthesize, yet release more oxygen than they use, supplying oxygen for many other organisms.' Is Mai right or wrong?"},
          {"vi":"Đúng, ban ngày cây thêm oxygen","en":"Right, plants add oxygen by day"},
          [{"vi":"Sai, cây dùng hết oxygen mình tạo ra","en":"Wrong, plants use up all the oxygen they make","loi":{"vi":"Nếu cây dùng hết thì oxygen trong không khí cho người và động vật thở lấy từ đâu?","en":"If plants used it all, where would the oxygen that people and animals breathe come from?"}},
            {"vi":"Sai, cây chỉ thải khí vào ban đêm","en":"Wrong, plants release oxygen at night","loi":{"vi":"Quang hợp cần ánh sáng nên cây chỉ thải ra oxygen vào ban ngày khi có nắng.","en":"Photosynthesis requires light, so plants release oxygen during daytime."}},
            {"vi":"Đúng, vì ban ngày cây ngừng hô hấp","en":"Right, because plants stop respiring by day","loi":{"vi":"Hãy nghĩ xem vật sống có lúc nào ngừng hô hấp không.","en":"Does a living thing ever stop respiring?"}}],
          {"vi":"Cây hô hấp suốt ngày đêm, nhưng ban ngày quang hợp tạo lượng oxygen lớn hơn lượng hô hấp dùng, góp phần nuôi sống nhiều loài.","en":"Plants respire all day and night, yet daytime photosynthesis produces more oxygen than respiration uses, supporting other species."}),
        q("b6-an-groups-tt5", "b6-animals", 3,
          {"vi":"Bảng ghi đặc điểm cơ thể của bốn con vật. Khi lập khoá lưỡng phân cho bốn con này, câu hỏi “Có xương sống hay không?” sẽ tách riêng con nào vào một nhánh một mình?","en":"The table lists body traits of four animals. In a dichotomous key for these four, the question 'Has a backbone?' isolates which animal into its own branch?"},
          {"vi":"Con 1","en":"Animal 1"},
          [{"vi":"Con 2","en":"Animal 2","loi":{"vi":"Con 2 có xương sống và da ẩm thuộc nhóm Lưỡng cư, đi cùng nhánh với Con 3 và Con 4.","en":"Animal 2 has a backbone and moist skin (amphibian), grouping with Animals 3 and 4."}},
            {"vi":"Con 3","en":"Animal 3","loi":{"vi":"Con 3 có xương sống và vảy khô thuộc nhóm Bò sát, không bị tách riêng ở câu hỏi này.","en":"Animal 3 has a backbone and dry scales (reptile), so it stays with the vertebrates."}},
            {"vi":"Con 4","en":"Animal 4","loi":{"vi":"Con 4 có xương sống và lông mao thuộc nhóm Thú, nằm chung nhánh có xương sống.","en":"Animal 4 has a backbone and fur (mammal), staying in the vertebrate branch."}}],
          {"vi":"Trong bốn con vật, chỉ có Con 1 không có xương sống nên câu hỏi “Có xương sống hay không?” tách riêng Con 1 sang một nhánh.","en":"Only Animal 1 lacks a backbone, so asking 'Has a backbone?' immediately separates Animal 1 into its own branch."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Xương","en":"Backbone"},{"vi":"Da, vỏ","en":"Covering"}],"hang":[[{"vi":"Con 1","en":"Animal 1"},{"vi":"Không","en":"No"},{"vi":"Vỏ cứng","en":"Hard shell"}],[{"vi":"Con 2","en":"Animal 2"},{"vi":"Có","en":"Yes"},{"vi":"Da ẩm","en":"Moist"}],[{"vi":"Con 3","en":"Animal 3"},{"vi":"Có","en":"Yes"},{"vi":"Vảy khô","en":"Dry scale"}],[{"vi":"Con 4","en":"Animal 4"},{"vi":"Có","en":"Yes"},{"vi":"Lông mao","en":"Fur"}]],"alt":{"vi":"Bảng 3 cột Con vật, Xương, Da, vỏ: Con 1 Không Vỏ cứng; Con 2 Có Da ẩm; Con 3 Có Vảy khô; Con 4 Có Lông mao.","en":"3-column table Animal, Backbone, Covering: Animal 1 No Hard shell; Animal 2 Yes Moist; Animal 3 Yes Dry scale; Animal 4 Yes Fur."}}),
        q("b6-an-groups-tt6", "b6-animals", 1,
          {"vi":"Một khu bảo tồn khảo sát được 400 loài động vật với tỉ lệ như biểu đồ. Số loài động vật không xương sống nhiều hơn số loài có xương sống bao nhiêu loài?","en":"A nature reserve surveys 400 animal species with the shares shown. How many more invertebrate species are there than vertebrate species?"},
          {"vi":"320 loài","en":"320 species"},
          [{"vi":"360 loài","en":"360 species","loi":{"vi":"Số này là tổng các loài không xương sống. Đề hỏi nhiều hơn bao nhiêu.","en":"This is the total of invertebrates. The question asks how many more."}},
            {"vi":"40 loài","en":"40 species","loi":{"vi":"Số này là số loài có xương sống. Đề hỏi hai nhóm hơn kém nhau bao nhiêu.","en":"This is the number of vertebrates. The question asks for the difference between the two groups."}},
            {"vi":"180 loài","en":"180 species","loi":{"vi":"Cách này chỉ lấy nhóm Chân khớp. Còn nhóm nào cũng không có xương sống?","en":"This uses only the arthropods. Which other groups have no backbone?"}}],
          {"vi":"Động vật có xương sống chiếm 10%, tức 40 loài. Các nhóm còn lại không có xương sống: 400 − 40 = 360 loài. Hiệu là 360 − 40 = 320 loài.","en":"Vertebrates make up 10%, or 40 species. The other groups have no backbone: 400 − 40 = 360 species. The difference is 360 − 40 = 320 species."},
          {"loai":"quat","phan":[{"so":55,"nhan":{"vi":"Chân khớp","en":"Arthropods"}},{"so":20,"nhan":{"vi":"Thân mềm","en":"Molluscs"}},{"so":15,"nhan":{"vi":"Giun, sứa","en":"Worms"}},{"so":10,"nhan":{"vi":"Xương sống","en":"Vertebr."}}],"alt":{"vi":"Biểu đồ quạt tròn 400 loài động vật: Chân khớp 55%, Thân mềm 20%, Giun và sứa 15%, Có xương sống 10%.","en":"Pie chart of 400 animal species: Arthropods 55%, Molluscs 20%, Worms and jellyfish 15%, Vertebrates 10%."}}),
        q("b6-an-roles-tt5", "b6-animals", 1,
          {"vi":"Bảng ghi việc làm có ích của bốn con vật trong vườn. Con vật nào vừa có xương sống, vừa giúp cây phát tán hạt?","en":"The table shows a useful job done by four garden animals. Which animal both has a backbone and helps plants spread their seeds?"},
          {"vi":"Chào mào","en":"Bulbul"},
          [{"vi":"Kiến","en":"Ant","loi":{"vi":"Con này có mang hạt đi. Hãy nghĩ xem cơ thể nó được đỡ bằng xương sống hay bằng vỏ ngoài.","en":"It does carry seeds. Is its body held up by a backbone or by an outer shell?"}},
            {"vi":"Ếch","en":"Frog","loi":{"vi":"Con này có xương sống. Việc nó làm giúp hạt đi xa hay giúp bớt sâu?","en":"It has a backbone. Does its job move seeds or keep pests down?"}},
            {"vi":"Ong mật","en":"Honeybee","loi":{"vi":"Thụ phấn giúp hoa kết quả. Việc đó có đưa hạt đi nơi khác không?","en":"Pollination helps flowers form fruit. Does it carry seeds to a new place?"}}],
          {"vi":"Kiến và chào mào đều mang hạt đi nơi khác, nhưng kiến là động vật không xương sống. Chào mào là chim nên có xương sống.","en":"The ant and the bulbul both carry seeds away, but an ant has no backbone. The bulbul is a bird, so it has one."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Việc làm","en":"Job"}],"hang":[[{"vi":"Kiến","en":"Ant"},{"vi":"Tha hạt về tổ","en":"Carries seeds"}],[{"vi":"Chào mào","en":"Bulbul"},{"vi":"Ăn quả, rơi hạt","en":"Drops seeds"}],[{"vi":"Ếch","en":"Frog"},{"vi":"Ăn sâu bọ","en":"Eats insects"}],[{"vi":"Ong mật","en":"Honeybee"},{"vi":"Thụ phấn hoa","en":"Pollinates"}]],"alt":{"vi":"Bảng: kiến tha hạt về tổ; chào mào ăn quả, làm rơi hạt; ếch ăn sâu bọ; ong mật thụ phấn cho hoa.","en":"Table: ant carries seeds; bulbul eats fruit and drops seeds; frog eats insects; honeybee pollinates flowers."}}),
        q("b6-an-roles-tt6", "b6-animals", 3,
          {"vi":"Long nói: “Phun thuốc diệt sạch mọi loài côn trùng quanh vườn cam đang nở hoa sẽ giúp vườn sai quả hơn hẳn vì không còn sâu hại.” Long đúng hay sai?","en":"Long says: 'Spraying to wipe out all insects around a blooming orange orchard will give far more fruit because no pests remain.' Is Long right or wrong?"},
          {"vi":"Sai, mất ong khiến hoa ít thụ phấn","en":"Wrong, losing bees cuts pollination"},
          [{"vi":"Đúng, mọi côn trùng đều phá hại cây","en":"Right, all insects harm fruit trees","loi":{"vi":"Nhiều loài côn trùng như ong mật rất có ích vì chúng thụ phấn giúp hoa kết quả.","en":"Many insects such as honeybees are vital because they pollinate flowers to form fruit."}},
            {"vi":"Đúng, cây cam tự kết quả không cần ong","en":"Right, oranges fruit without bees","loi":{"vi":"Khi ong ít đi vào lúc hoa nở rộ, rất ít hoa được thụ phấn nên số quả giảm mạnh.","en":"When bees disappear during blooming, far fewer flowers get pollinated and yields drop."}},
            {"vi":"Sai, thuốc diệt côn trùng làm đất khô","en":"Wrong, insecticide dries out the soil","loi":{"vi":"Thuốc diệt côn trùng không làm đất khô đi. Con nghĩ xem loài côn trùng có ích nào giúp hoa đậu quả.","en":"Insecticide does not dry out the soil. Think which helpful insects help flowers turn into fruit."}}],
          {"vi":"Diệt sạch côn trùng lúc hoa nở rộ sẽ giết cả ong thụ phấn, khiến hoa cam ít được thụ phấn và đậu rất ít quả; Long sai.","en":"Wiping out all insects during bloom kills pollinating bees too, causing far fewer oranges to set; Long is wrong."}),
        q("b6-bd-what-tt5", "b6-biodiversity", 0,
          {"vi":"Bảng ghi số loài thuộc giới Thực vật và giới Động vật đếm được ở bốn khu rừng cùng diện tích. Khu nào có đa dạng sinh học về hai giới này cao nhất?","en":"The table lists species counts from the Plant and Animal kingdoms in four equal-area forest plots. Which plot has the highest biodiversity across both kingdoms?"},
          {"vi":"Khu 2","en":"Plot 2"},
          [{"vi":"Khu 1","en":"Plot 1","loi":{"vi":"Khu 1 chỉ có tổng 12 + 8 = 20 loài, ít nhất trong bốn khu khảo sát.","en":"Plot 1 totals only 12 + 8 = 20 species, the fewest of all four plots."}},
            {"vi":"Khu 3","en":"Plot 3","loi":{"vi":"Khu 3 có nhiều loài động vật nhất nhưng tổng hai giới chỉ là 10 + 18 = 28 loài.","en":"Plot 3 has the most animal species, yet its combined total is only 10 + 18 = 28."}},
            {"vi":"Khu 4","en":"Plot 4","loi":{"vi":"Khu 4 có nhiều loài thực vật nhất nhưng tổng hai giới mới là 30 + 4 = 34 loài, chưa phải cao nhất.","en":"Plot 4 has the most plant species, yet its combined total of 30 + 4 = 34 is still not the highest."}}],
          {"vi":"Tổng số loài của hai giới lần lượt là Khu 1: 20, Khu 2: 25 + 15 = 40, Khu 3: 28, Khu 4: 34. Khu 2 có nhiều loài nhất.","en":"Combined species counts are Plot 1: 20, Plot 2: 25 + 15 = 40, Plot 3: 28, and Plot 4: 34. Plot 2 is the most diverse."},
          {"loai":"bang","cot":[{"vi":"Khu","en":"Plot"},{"vi":"Thực vật","en":"Plants"},{"vi":"Động vật","en":"Animals"}],"hang":[[{"vi":"Khu 1","en":"Plot 1"},"12","8"],[{"vi":"Khu 2","en":"Plot 2"},"25","15"],[{"vi":"Khu 3","en":"Plot 3"},"10","18"],[{"vi":"Khu 4","en":"Plot 4"},"30","4"]],"alt":{"vi":"Bảng 3 cột Khu, Thực vật, Động vật: Khu 1 là 12, 8; Khu 2 là 25, 15; Khu 3 là 10, 18; Khu 4 là 30, 4.","en":"3-column table Plot, Plants, Animals: Plot 1 is 12, 8; Plot 2 is 25, 15; Plot 3 is 10, 18; Plot 4 is 30, 4."}}),
        q("b6-bd-what-tt6", "b6-biodiversity", 2,
          {"vi":"Bảng ghi các loài gặp trong một góc vườn và số cây hoặc số con đếm được. Trong góc vườn này có bao nhiêu loài động vật?","en":"The table lists the species found in a garden corner and how many of each were counted. How many animal species are there?"},
          {"vi":"4 loài","en":"4 species"},
          [{"vi":"6 loài","en":"6 species","loi":{"vi":"Số này đếm mọi loài trong bảng. Có phải loài nào cũng là động vật không?","en":"This counts every species in the table. Are all of them animals?"}},
            {"vi":"5 loài","en":"5 species","loi":{"vi":"Hãy xét lại từng loài không tự quang hợp: có loài nào không phải động vật không?","en":"Check the species that do not photosynthesise. Is any of them not an animal?"}},
            {"vi":"65 loài","en":"65 species","loi":{"vi":"Số này cộng số con. Đếm số loài thì có cần cộng số con không?","en":"This adds up the animals. Do you need that to count species?"}}],
          {"vi":"Kiến, ếch, giun đất và chào mào là động vật, tức là 4 loài. Nấm rơm thuộc giới Nấm, rêu tường thuộc giới Thực vật. Số con nhiều hay ít không làm đổi số loài.","en":"Ants, frogs, earthworms and bulbuls are animals, which makes 4 species. Straw mushrooms are fungi and wall moss is a plant. The number of each does not change the number of species."},
          {"loai":"bang","cot":[{"vi":"Loài","en":"Species"},{"vi":"Số đếm được","en":"Count"}],"hang":[[{"vi":"Kiến","en":"Ant"},"40"],[{"vi":"Ếch","en":"Frog"},"5"],[{"vi":"Giun đất","en":"Earthworm"},"12"],[{"vi":"Chào mào","en":"Bulbul"},"8"],[{"vi":"Nấm rơm","en":"Mushroom"},"9"],[{"vi":"Rêu tường","en":"Wall moss"},"30"]],"alt":{"vi":"Bảng số đếm được: kiến 40, ếch 5, giun đất 12, chào mào 8, nấm rơm 9, rêu tường 30.","en":"Table of counts: ant 40, frog 5, earthworm 12, bulbul 8, mushroom 9, wall moss 30."}}),
        q("b6-bd-protect-tt5", "b6-biodiversity", 2,
          {"vi":"Sau khi trồng lại nhiều loài cây rừng bản địa trên một quả đồi trọc, số loài chim rừng quay về làm tổ và kiếm ăn qua 5 năm như biểu đồ. Từ Năm 1 đến Năm 5, số loài chim tăng thêm bao nhiêu loài?","en":"After replanting diverse native trees on a bare hill, returning forest bird species were counted over 5 years. From Year 1 to Year 5, how many more bird species arrived?"},
          {"vi":"20 loài","en":"20 species"},
          [{"vi":"28 loài","en":"28 species","loi":{"vi":"Số này là số loài ở Năm 5. Đề hỏi tăng thêm bao nhiêu so với lúc đầu.","en":"This is the number in Year 5. The question asks how many more than at the start."}},
            {"vi":"12 loài","en":"12 species","loi":{"vi":"Cách này dừng ở Năm 4. Hãy đọc lại hai mốc năm trong đề.","en":"This stops at Year 4. Read the two years in the question again."}},
            {"vi":"8 loài","en":"8 species","loi":{"vi":"Cách này chỉ tính một năm cuối. Đề hỏi cả khoảng thời gian nào?","en":"This counts only the last year. What whole period does the question ask about?"}}],
          {"vi":"Năm 1 có 8 loài chim, Năm 5 có 28 loài, nên tăng thêm 28 − 8 = 20 loài. Rừng nhiều loài cây cho chim nhiều nơi ở và thức ăn hơn.","en":"There were 8 bird species in Year 1 and 28 in Year 5, so 28 − 8 = 20 more. A forest with many kinds of trees gives birds more homes and food."},
          {"loai":"gap","donVi":{"vi":"loài chim","en":"bird spp."},"vach":4,"diem":[{"so":8,"nhan":{"vi":"Năm 1","en":"Year 1"}},{"so":12,"nhan":{"vi":"Năm 2","en":"Year 2"}},{"so":16,"nhan":{"vi":"Năm 3","en":"Year 3"}},{"so":20,"nhan":{"vi":"Năm 4","en":"Year 4"}},{"so":28,"nhan":{"vi":"Năm 5","en":"Year 5"}}],"alt":{"vi":"Biểu đồ đoạn thẳng số loài chim: Năm 1 8, Năm 2 12, Năm 3 16, Năm 4 20, Năm 5 28.","en":"Line graph of bird species: Year 1 8, Year 2 12, Year 3 16, Year 4 20, Year 5 28."}}),
        q("b6-bd-protect-tt6", "b6-biodiversity", 0,
          {"vi":"Trong buổi đi thực địa ở công viên cùng lớp, nhóm học sinh gặp một con bướm và một chú ếch bên bụi cây. Cách làm nào vừa hoàn thành bài tập vừa góp phần bảo vệ đa dạng sinh học?","en":"On a class field trip in a park, students spot a butterfly and a frog near bushes. Which action completes the assignment while protecting biodiversity?"},
          {"vi":"Chụp ảnh, ghi chép và giữ nguyên chúng","en":"Take photos, take notes, leave them"},
          [{"vi":"Bắt cả hai cho vào lọ mang về lớp","en":"Catch both in jars to bring to class","loi":{"vi":"Bắt sinh vật mang khỏi nơi sống làm giảm số lượng loài tại chỗ và dễ khiến chúng chết.","en":"Removing animals from their habitat lowers local numbers and can easily kill them."}},
            {"vi":"Bắt chú ếch rồi thả sang hồ ở công viên khác","en":"Move the frog to a different park pond","loi":{"vi":"Đem sinh vật thả sang nơi sống khác có thể mang mầm bệnh hoặc làm rối loạn nơi mới.","en":"Moving animals to another habitat can spread disease or disrupt the new environment."}},
            {"vi":"Bẻ cành hoa quanh bụi để dụ thêm bướm","en":"Break nearby flowers to attract butterflies","loi":{"vi":"Bẻ hoa làm hại cây xanh và mất nguồn mật hoa nuôi các loài côn trùng tại công viên.","en":"Breaking flowers harms plants and destroys nectar sources for park insects."}}],
          {"vi":"Chụp ảnh và ghi chép là cách quan sát thực địa tốt nhất để giữ thông tin học tập mà vẫn giữ nguyên sự sống hoang dã tại nơi ở của chúng.","en":"Photographing and taking notes gathers study data while leaving wild organisms undisturbed in their natural habitat."}),
        q("b6-lf-groups-tt5", "b6-lab-field", 3,
          {"vi":"Trong buổi thực địa ở vườn trường, nhóm học sinh ghi đặc điểm bốn con vật không xương sống vào bảng. Mẫu nào thuộc nhóm Chân khớp nhưng KHÔNG phải côn trùng, khớp với con nhện?","en":"During schoolyard fieldwork, students record four invertebrates in the table. Which sample is an arthropod but NOT an insect, matching a spider?"},
          {"vi":"Mẫu 2","en":"Sample 2"},
          [{"vi":"Mẫu 1","en":"Sample 1","loi":{"vi":"Mẫu 1 có 6 chân và có cánh nên thuộc nhóm côn trùng, không phải nhện.","en":"Sample 1 has 6 legs and wings, placing it among insects rather than spiders."}},
            {"vi":"Mẫu 3","en":"Sample 3","loi":{"vi":"Mẫu 3 có 10 chân để bò giống tôm hoặc cua, còn nhện chỉ có 8 chân.","en":"Sample 3 has 10 legs like shrimp or crabs, whereas a spider has 8 legs."}},
            {"vi":"Mẫu 4","en":"Sample 4","loi":{"vi":"Mẫu 4 không có chân giống giun đất hay ốc sên, không thuộc ngành Chân khớp.","en":"Sample 4 has no legs like earthworms or snails, so it is not an arthropod."}}],
          {"vi":"Nhện thuộc ngành Chân khớp (chân gồm nhiều đốt) nhưng có 8 chân và không có cánh, khác côn trùng có 6 chân, đúng Mẫu 2.","en":"Spiders are arthropods with jointed legs, yet have 8 legs and no wings—unlike 6-legged insects—matching Sample 2."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Số chân","en":"Legs"},{"vi":"Cánh","en":"Wings"}],"hang":[[{"vi":"Mẫu 1","en":"Sample 1"},"6",{"vi":"Có","en":"Yes"}],[{"vi":"Mẫu 2","en":"Sample 2"},"8",{"vi":"Không","en":"No"}],[{"vi":"Mẫu 3","en":"Sample 3"},"10",{"vi":"Không","en":"No"}],[{"vi":"Mẫu 4","en":"Sample 4"},"0",{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng 3 cột Mẫu, Số chân, Cánh: Mẫu 1 là 6, Có; Mẫu 2 là 8, Không; Mẫu 3 là 10, Không; Mẫu 4 là 0, Không.","en":"3-column table Sample, Legs, Wings: Sample 1 is 6, Yes; Sample 2 is 8, No; Sample 3 is 10, No; Sample 4 is 0, No."}}),
        q("b6-lf-groups-tt6", "b6-lab-field", 1,
          {"vi":"Trong vườn trường, Nam thấy một “que khô” từ từ bò đi bằng 6 chân có nhiều đốt. Nam ghi vào phiếu: “Côn trùng”. Nam xếp nhóm đúng hay sai?","en":"In the school garden, Nam sees a \"dry twig\" slowly walking on 6 jointed legs. Nam writes \"insect\" on the record sheet. Is Nam right or wrong?"},
          {"vi":"Đúng, vì nó có 6 chân gồm nhiều đốt","en":"Right, because it has 6 jointed legs"},
          [{"vi":"Đúng, vì con nào biết bò cũng là côn trùng","en":"Right, because anything that crawls is an insect","loi":{"vi":"Hãy thử với con giun đất và con thằn lằn: chúng cũng bò, vậy chúng có là côn trùng không?","en":"Try an earthworm and a lizard. They crawl too, so are they insects?"}},
            {"vi":"Sai, vì côn trùng nào cũng phải có cánh","en":"Wrong, because every insect must have wings","loi":{"vi":"Hãy nghĩ tới con kiến thợ: nó có cánh không?","en":"Think of a worker ant. Does it have wings?"}},
            {"vi":"Sai, vì nó giống cành cây nên là thực vật","en":"Wrong, because it looks like a twig, so it is a plant","loi":{"vi":"Hãy nghĩ xem hình dáng bên ngoài hay cấu tạo cơ thể cho biết nhóm của một sinh vật.","en":"Is it the outer look or the body plan that tells you a living thing’s group?"}}],
          {"vi":"Đó là con bọ que. Nó có 6 chân gồm nhiều đốt nên là côn trùng, thuộc ngành Chân khớp. Dáng giống cành khô giúp nó trốn chim.","en":"It is a stick insect. With 6 jointed legs it is an insect, one of the arthropods. Looking like a twig helps it hide from birds."}),
        q("b6-lf-fieldwork-tt5", "b6-lab-field", 1,
          {"vi":"Trong buổi đi thực địa ở công viên cùng thầy cô, nhóm Quân thực hiện ba việc như sơ đồ. Sơ đồ của nhóm Quân bắt đầu sai ở bước nào?","en":"On a park field trip with their teacher, Quan's group follows three steps as shown. Which step first goes wrong?"},
          {"vi":"Bước 3","en":"Step 3"},
          [{"vi":"Bước 1","en":"Step 1","loi":{"vi":"Kiểm tra lại quy tắc đi theo nhóm và giữ khoảng cách an toàn với mép nước ngoài trời.","en":"Review the safety rule about staying with the group and keeping clear of water edges."}},
            {"vi":"Bước 2","en":"Step 2","loi":{"vi":"Nhớ lại loại dụng cụ phù hợp nhất khi muốn quan sát rõ chim đậu trên tán cây cao.","en":"Recall which tool is designed for viewing birds perched high up in distant treetops."}},
            {"vi":"Không bước nào sai","en":"No step is wrong","loi":{"vi":"Với từng ô, hãy hỏi: việc này có an toàn cho mình và cho sinh vật ở đó không?","en":"For each box, ask: is this safe for you and for the living things there?"}}],
          {"vi":"Đi theo nhóm tránh mép hồ và dùng ống nhòm xem chim ở xa đều đúng; nhưng không được hái nấm lạ vì có thể rất độc, nên Bước 3 sai.","en":"Staying together away from water and using binoculars are safe, but never pick wild mushrooms since they may be deadly; Step 3 is wrong."},
          {"loai":"day","o":[{"vi":"1. Đi theo nhóm, tránh xa mép hồ","en":"1. Stay in group, away from pond edge"},{"vi":"2. Dùng ống nhòm xem chim trên cây","en":"2. Use binoculars to watch treetop birds"},{"vi":"3. Hái nấm trắng đẹp mang về lớp","en":"3. Pick pretty white mushrooms for class"}],"alt":{"vi":"Sơ đồ 3 bước: Bước 1 Đi theo nhóm, tránh xa mép hồ; Bước 2 Dùng ống nhòm xem chim trên cây; Bước 3 Hái nấm trắng đẹp mang về lớp.","en":"3-step diagram: Step 1 Stay in group, away from pond edge; Step 2 Use binoculars to watch treetop birds; Step 3 Pick pretty white mushrooms for class."}}),
        q("b6-lf-fieldwork-tt6", "b6-lab-field", 3,
          {"vi":"Trong buổi thực địa, bốn nhóm đều quan sát đúng 15 phút trên một ô rộng 1 m² ở bốn vị trí khác nhau và ghi tổng số loài sinh vật như biểu đồ. Ô có đa dạng sinh học cao nhất nhiều hơn ô thấp nhất bao nhiêu loài?","en":"During fieldwork, four groups each observe a 1 m² plot for 15 minutes at four locations and record species counts as graphed. The most diverse plot has how many more species than the least diverse?"},
          {"vi":"12 loài","en":"12 species"},
          [{"vi":"14 loài","en":"14 species","loi":{"vi":"Số này là số loài ở ô nhiều nhất. Đề hỏi nhiều hơn bao nhiêu.","en":"This is the count in the richest plot. The question asks how many more."}},
            {"vi":"6 loài","en":"6 species","loi":{"vi":"Số này là chiều cao của một cột. Hãy tìm cột cao nhất và cột thấp nhất.","en":"This is the height of one bar. Find the tallest and the shortest bars."}},
            {"vi":"4 loài","en":"4 species","loi":{"vi":"Cách này so hai cột cao nhất với nhau. Đề so với ô nào?","en":"This compares the two tallest bars. Which plot does the question compare with?"}}],
          {"vi":"Các ô cùng rộng 1 m² và cùng quan sát 15 phút nên so được. Ô 3 có 14 loài, Ô 2 có 2 loài: 14 − 2 = 12 loài.","en":"All plots are 1 m² and were watched for 15 minutes, so they can be compared. Plot 3 has 14 species and Plot 2 has 2: 14 − 2 = 12 species."},
          {"loai":"cot","donVi":{"vi":"loài","en":"species"},"vach":2,"cot":[{"so":10,"nhan":{"vi":"Ô 1","en":"Plot 1"}},{"so":2,"nhan":{"vi":"Ô 2","en":"Plot 2"}},{"so":14,"nhan":{"vi":"Ô 3","en":"Plot 3"}},{"so":6,"nhan":{"vi":"Ô 4","en":"Plot 4"}}],"alt":{"vi":"Biểu đồ cột số loài: Ô 1 10, Ô 2 2, Ô 3 14, Ô 4 6.","en":"Bar chart of species: Plot 1 10, Plot 2 2, Plot 3 14, Plot 4 6."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { sinhhoc6: KL.sinhhoc6KetHop1Drills };
})(typeof window === 'undefined' ? globalThis : window);

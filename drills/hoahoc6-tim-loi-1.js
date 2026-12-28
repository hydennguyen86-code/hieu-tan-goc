/* Bộ luyện Hoá học 6 tìm chỗ nhầm và đổi một dữ kiện, phần 1: 16 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài c6-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-hoahoc6-tim-loi.test.js.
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
    var x = { id: id, type: 'mcq', kind: /-tt9$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.hoahoc6TimLoi1Drills = [
    {
      id: "hoahoc6-tl-chat-the-cua-chat", title: {"vi":"Hoá học 6 · Tìm chỗ nhầm, thử đổi: chất và các thể của chất","en":"Chemistry 6 · Spot the slip, try a change: substances and states of matter"}, goal: GOAL,
      levels: [
        lv("c6-sb-objects", "Vật thể tự nhiên, nhân tạo, vật sống, vật không sống và chất", "Natural and man-made objects, living things and substances"),
        lv("c6-sb-props", "Phân biệt tính chất vật lí và tính chất hoá học", "Telling physical from chemical properties"),
        lv("c6-st-props", "Đặc điểm ba thể rắn, lỏng, khí và tính nén được", "Properties of solids, liquids and gases"),
        lv("c6-st-change", "Nóng chảy, đông đặc, bay hơi, sôi và ngưng tụ", "Melting, freezing, evaporation, boiling and condensation"),
        lv("c6-st-apply", "Giải thích hiện tượng chuyển thể trong đời sống và tạo mây", "Explaining state changes in daily life and cloud formation")
      ],
      questions: [
        q("c6-sb-objects-tt9", "c6-substances", 1,
          {"vi":"Hùng phân loại ba vật thể trong sân vườn vào bảng. Con đồng ý với nhận xét nào?","en":"Hung classified three objects in the garden into a table. Which comment do you agree with?"},
          {"vi":"Sai dòng 1, vì viên sỏi là vật thể tự nhiên","en":"Wrong in row 1, because a pebble is a natural object"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Thử tự hỏi xem từng vật thể trong bảng do con người làm ra hay có sẵn trong tự nhiên, và có lớn lên không.","en":"Ask whether each object in the table is made by people or found in nature, and whether it grows."}},
            {"vi":"Sai dòng 2, vì cốc nhựa làm từ dầu mỏ nên là tự nhiên","en":"Wrong in row 2, because plastic comes from oil so it is natural","loi":{"vi":"Vật thể do nhà máy chế tạo từ nguyên liệu thiên nhiên thuộc nhóm tự nhiên hay nhân tạo?","en":"Is an object shaped in a factory from natural raw materials natural or artificial?"}},
            {"vi":"Sai dòng 3, vì con kiến nhỏ nên không tính là vật sống","en":"Wrong in row 3, because an ant is too small to be living","loi":{"vi":"Một sinh vật biết ăn, lớn lên và sinh sản thì kích thước nhỏ có làm nó ngừng là vật sống không?","en":"If a creature feeds, grows, and reproduces, does small size stop it from being living?"}}],
          {"vi":"Viên sỏi có sẵn trong tự nhiên nên là vật thể tự nhiên, vật không sống. Cốc nhựa là vật thể nhân tạo không sống, con kiến là vật thể tự nhiên và là vật sống.","en":"A pebble forms in nature, so it is a natural non-living object. A plastic cup is artificial and non-living; an ant is natural and living."},
          {"loai":"bang","cot":[{"vi":"Vật thể","en":"Object"},{"vi":"Nguồn gốc","en":"Origin"},{"vi":"Sống?","en":"Living?"}],"hang":[[{"vi":"Viên sỏi","en":"Pebble"},{"vi":"Nhân tạo","en":"Man-made"},{"vi":"Không","en":"No"}],[{"vi":"Cốc nhựa","en":"Cup"},{"vi":"Nhân tạo","en":"Man-made"},{"vi":"Không","en":"No"}],[{"vi":"Con kiến","en":"Ant"},{"vi":"Tự nhiên","en":"Natural"},{"vi":"Vật sống","en":"Living"}]],"alt":{"vi":"Bảng 3 cột phân loại của Hùng: Viên sỏi nhân tạo không sống; Cốc nhựa nhân tạo không sống; Con kiến tự nhiên vật sống.","en":"Three-column table by Hung: Pebble man-made non-living; Cup man-made non-living; Ant natural living."}}),
        q("c6-sb-objects-tt10", "c6-substances", 3,
          {"vi":"Bác thợ mộc cưa một thân cây gỗ tự nhiên đã đổ rồi đóng thành chiếc ghế gỗ. Khi đổi từ thân cây thành chiếc ghế, nhóm vật thể và chất gỗ đổi thế nào?","en":"A carpenter saws a fallen natural tree trunk and builds a wooden chair. Changing from the trunk to the chair, how do the object type and wood substance change?"},
          {"vi":"Vật thể thành nhân tạo, còn chất gỗ giữ nguyên","en":"Object becomes man-made, while wood stays the same"},
          [{"vi":"Vẫn là vật thể tự nhiên vì làm hoàn toàn bằng gỗ","en":"Stays a natural object because it is all wood","loi":{"vi":"Chiếc ghế có tự mọc sẵn trong rừng hay do bàn tay con người tạo dáng ra?","en":"Does a chair grow in the forest by itself, or do people craft it?"}},
            {"vi":"Vật thể thành nhân tạo và gỗ đổi thành chất mới","en":"Object becomes man-made and wood turns into a new substance","loi":{"vi":"Khi chỉ cưa xẻ và đóng ghép, bản thân gỗ có bị biến thành chất khác không?","en":"When wood is only sawn and joined, does it turn into a different substance?"}},
            {"vi":"Cả loại vật thể lẫn chất tạo nên đều không đổi","en":"Neither the object category nor the substance changes","loi":{"vi":"So sánh nguồn gốc của thân cây ngoài rừng với chiếc ghế do thợ đóng.","en":"Compare the origin of a forest trunk with a chair built by a carpenter."}}],
          {"vi":"Thân cây có sẵn trong tự nhiên còn chiếc ghế do con người tạo ra nên vật thể đổi từ tự nhiên sang nhân tạo. Việc cưa đóng không làm đổi chất gỗ.","en":"A trunk occurs naturally while a chair is crafted by people, so the object becomes artificial. Sawing and joining do not change the wood substance."}),
        q("c6-sb-props-tt9", "c6-substances", 0,
          {"vi":"Mai xếp ba tính chất của đường ăn vào hai nhóm vật lí và hoá học như bảng. Con kiểm tra lại, thấy thế nào?","en":"Mai sorted three properties of table sugar into physical and chemical groups as shown. Check it again. What do you find?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai dòng 1, vì đường tan mất trong nước là hoá học","en":"Wrong in row 1, because dissolving in water is a chemical property","loi":{"vi":"Khi đường tan trong nước, vị ngọt của đường còn đó hay đã biến thành chất mới?","en":"When sugar dissolves in water, does it keep its sweetness or turn into a new substance?"}},
            {"vi":"Sai dòng 2, vì nếm vị ngọt là tính chất hoá học","en":"Wrong in row 2, because sweet taste is chemical","loi":{"vi":"Vị, màu sắc, mùi có cần biến chất thành chất khác mới nhận ra không?","en":"Do taste, colour, and smell require turning the substance into another substance?"}},
            {"vi":"Sai dòng 3, vì đun cháy đen chỉ là đổi màu vật lí","en":"Wrong in row 3, because charring black is only physical","loi":{"vi":"Đường bị cháy đen có vị đắng và không quay lại thành đường trắng được; đã có chất mới chưa?","en":"Charred sugar tastes bitter and cannot turn back into white sugar; has a new substance formed?"}}],
          {"vi":"Cả ba dòng đều đúng: tính tan và vị ngọt không tạo chất mới nên là tính chất vật lí; đun cháy thành chất đen đắng tạo ra chất mới nên là tính chất hoá học.","en":"All three rows are right: solubility and sweet taste form no new substance (physical); charring into a bitter black solid forms a new substance (chemical)."},
          {"loai":"bang","cot":[{"vi":"Tính chất","en":"Sugar property"},{"vi":"Nhóm","en":"Group"}],"hang":[[{"vi":"Tan trong nước","en":"Dissolves"},{"vi":"Vật lí","en":"Physical"}],[{"vi":"Có vị ngọt","en":"Sweet taste"},{"vi":"Vật lí","en":"Physical"}],[{"vi":"Đun cháy đen","en":"Chars black"},{"vi":"Hoá học","en":"Chemical"}]],"alt":{"vi":"Bảng xếp tính chất đường ăn của Mai: Tan trong nước là vật lí; Có vị ngọt là vật lí; Đun cháy đen là hoá học.","en":"Table of sugar properties by Mai: Dissolves is physical; Sweet taste is physical; Chars black is chemical."}}),
        q("c6-sb-props-tt10", "c6-substances", 2,
          {"vi":"Một thanh sắt sạch đang được uốn cong thành móc treo (biến đổi vật lí). Nếu thay vì uốn cong, để thanh sắt lâu ngoài mưa nắng đến khi phủ lớp gỉ nâu xốp thì loại biến đổi đổi thế nào?","en":"A clean iron rod is bent into a hook (a physical change). If instead it is left outdoors in rain until flaky brown rust covers it, how does the type of change differ?"},
          {"vi":"Đổi thành biến đổi hoá học vì có chất mới","en":"Becomes a chemical change as a new substance forms"},
          [{"vi":"Vẫn là biến đổi vật lí vì chỉ đổi màu bề mặt","en":"Stays a physical change as only the surface colour shifts","loi":{"vi":"Lớp gỉ nâu giòn xốp có còn cứng, dẻo và sáng bóng như chất sắt ban đầu không?","en":"Is flaky brown rust still hard, bendable, and shiny like the original iron?"}},
            {"vi":"Không phải biến đổi nào vì thanh sắt vẫn nguyên hình","en":"Not a change at all since the rod keeps its shape","loi":{"vi":"Biến đổi chất được nhận biết theo hình dạng bên ngoài hay theo việc có chất mới tạo thành?","en":"Do we spot a chemical change by outer shape or by a new substance forming?"}},
            {"vi":"Đổi thành biến đổi hoá học nhưng không tạo chất mới","en":"Becomes a chemical change without forming any new substance","loi":{"vi":"Dấu hiệu cốt lõi để phân biệt biến đổi hoá học với biến đổi vật lí là gì?","en":"What is the key feature that separates a chemical change from a physical one?"}}],
          {"vi":"Uốn cong chỉ đổi hình dạng, vẫn là sắt nên là biến đổi vật lí. Sắt bị gỉ tạo ra lớp gỉ nâu xốp là chất mới khác hẳn sắt, nên đổi thành biến đổi hoá học.","en":"Bending only alters shape, keeping iron unchanged (physical). Rusting creates flaky brown rust, a new substance unlike iron, so it becomes a chemical change."}),
        q("c6-st-props-tt9", "c6-states", 2,
          {"vi":"Khoa lập bảng so sánh ba thể của chất về hình dạng và khả năng bị nén. Con kiểm tra lại, thấy thế nào?","en":"Khoa made a table comparing the three states of matter by shape and compressibility. Check it again. What do you find?"},
          {"vi":"Sai dòng 2, vì chất lỏng rất khó bị nén","en":"Wrong in row 2, because liquids are very hard to compress"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Với mỗi thể, nhớ lại các hạt ở sát nhau hay xa nhau rồi xét khả năng bị nén.","en":"For each state, recall whether the particles are close or far apart, then think about squeezing it."}},
            {"vi":"Sai dòng 1, vì chất rắn cũng dễ nén như khí","en":"Wrong in row 1, because solids compress as easily as gases","loi":{"vi":"Các hạt trong chất rắn xếp sát nhau và liên kết chặt hay ở rất xa nhau?","en":"Are particles in a solid packed tightly together or far apart?"}},
            {"vi":"Sai dòng 3, vì chất khí có hình dạng xác định","en":"Wrong in row 3, because gases have a fixed shape","loi":{"vi":"Khi mở lọ nước hoa trong phòng, khí thơm đứng yên một chỗ hay lan ra khắp không gian?","en":"When perfume opens in a room, does the scent stay in one shape or spread everywhere?"}}],
          {"vi":"Chất lỏng có hình dạng theo vật chứa nhưng các hạt vẫn ở rất gần nhau nên rất khó bị nén. Chỉ chất khí có khoảng cách hạt lớn mới dễ nén.","en":"Liquids take the container's shape, yet their particles stay very close together, making them very hard to compress. Only gases compress easily."},
          {"loai":"bang","cot":[{"vi":"Thể","en":"State"},{"vi":"Hình dạng","en":"Shape"},{"vi":"Nén","en":"Compress"}],"hang":[[{"vi":"Rắn","en":"Solid"},{"vi":"Cố định","en":"Fixed"},{"vi":"Khó nén","en":"Hard"}],[{"vi":"Lỏng","en":"Liquid"},{"vi":"Theo bình","en":"Not fixed"},{"vi":"Dễ nén","en":"Easy"}],[{"vi":"Khí","en":"Gas"},{"vi":"Theo bình","en":"Not fixed"},{"vi":"Dễ nén","en":"Easy"}]],"alt":{"vi":"Bảng: Rắn – Cố định – Khó nén; Lỏng – Theo bình – Dễ nén; Khí – Theo bình – Dễ nén.","en":"Table: Solid – Fixed – Hard; Liquid – Not fixed – Easy; Gas – Not fixed – Easy."}}),
        q("c6-st-props-tt10", "c6-states", 0,
          {"vi":"Rót hết 200 mL nước từ chai cổ hẹp sang chậu rộng (không làm đổ giọt nào). Hình dạng và thể tích của lượng nước đó đổi thế nào?","en":"All 200 mL of water is poured from a narrow bottle into a wide basin without spilling. How do the shape and volume of the water change?"},
          {"vi":"Hình dạng đổi theo chậu, thể tích vẫn 200 mL","en":"Shape changes to match the basin, volume stays 200 mL"},
          [{"vi":"Hình dạng đổi theo chậu, thể tích tăng lên","en":"Shape changes to match the basin, volume grows","loi":{"vi":"Rót sang chậu rộng chỉ làm nước trải mỏng ra hay có tạo thêm nước mới không?","en":"Does pouring into a wider basin create extra water, or just spread the same water thinner?"}},
            {"vi":"Hình dạng đổi theo chậu, thể tích giảm vì mực thấp","en":"Shape matches the basin, volume drops as depth falls","loi":{"vi":"Mực nước thấp đi nhưng đáy chậu rộng hơn; lượng nước thật sự có mất đi không?","en":"The water level is lower but wider; has any water actually disappeared?"}},
            {"vi":"Cả hình dạng lẫn thể tích đều giữ nguyên như cũ","en":"Both shape and volume stay the same as before","loi":{"vi":"Chất lỏng có giữ nguyên hình chiếc chai khi rót ra chậu không?","en":"Does a liquid keep the bottle's shape when poured into a basin?"}}],
          {"vi":"Chất lỏng không có hình dạng xác định nên đổi theo lòng chậu, nhưng có thể tích xác định nên lượng nước vẫn đúng 200 mL.","en":"A liquid has no fixed shape, so it takes the basin's shape, yet it has a fixed volume, so it stays 200 mL."}),
        q("c6-st-change-tt9", "c6-states", 3,
          {"vi":"Cô giáo đun nóng nước đá tinh khiết từ −5 °C lên 20 °C ở áp suất thường. Minh ghi ba bước như hình. Nhận xét nào đúng?","en":"The teacher heats pure ice from −5 °C to 20 °C at normal pressure. Minh wrote three steps as shown. Which comment is right?"},
          {"vi":"Sai bước 3, vì lúc đá đang tan nhiệt độ giữ 0 °C","en":"Wrong at step 3, because melting ice stays at 0 °C"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Ở từng bước, so nhiệt độ ghi trong ô với mốc nóng chảy của nước đá.","en":"At each step, compare the temperature in the box with the melting point of ice."}},
            {"vi":"Sai bước 1, vì ở −5 °C nước đã chảy lỏng","en":"Wrong at step 1, because water is liquid at −5 °C","loi":{"vi":"Nhiệt độ nóng chảy của nước đá tinh khiết ở áp suất thường là bao nhiêu độ?","en":"What is the melting point of pure ice at normal pressure?"}},
            {"vi":"Sai bước 2, vì nước đá chỉ tan từ 10 °C trở lên","en":"Wrong at step 2, because ice melts only above 10 °C","loi":{"vi":"Mốc nhiệt độ để nước đá tinh khiết bắt đầu nóng chảy là mốc nào?","en":"At what temperature mark does pure ice begin to melt?"}}],
          {"vi":"Bước 1 và 2 đúng. Bước 3 sai vì trong suốt thời gian nước đá tinh khiết đang tan, nhiệt độ giữ nguyên ở 0 °C; chỉ khi tan hết thành nước lỏng nhiệt độ mới tăng tiếp lên 20 °C.","en":"Steps 1 and 2 are right. Step 3 is wrong because pure ice stays at 0 °C throughout melting; temperature rises towards 20 °C only after all ice melts."},
          {"loai":"day","o":[{"vi":"−5 °C là thể rắn","en":"Solid at −5 °C"},{"vi":"0 °C bắt đầu tan","en":"Melts at 0 °C"},{"vi":"Đang tan tăng lên 20 °C","en":"Rises to 20 °C while melting"}],"alt":{"vi":"Dãy 3 ô: −5 °C là thể rắn, 0 °C bắt đầu tan, Đang tan tăng lên 20 °C.","en":"3-step strip: Solid at −5 °C, Melts at 0 °C, Rises to 20 °C while melting."}}),
        q("c6-st-change-tt10", "c6-states", 1,
          {"vi":"Đun 1 lít nước tinh khiết từ 25 °C, nước sôi ở 100 °C (áp suất thường, người lớn đun). Nếu đun 2 lít nước cũng từ 25 °C trên bếp đó, lửa như cũ, thời gian chờ sôi và nhiệt độ sôi đổi thế nào?","en":"1 litre of pure water is heated from 25 °C and boils at 100 °C (normal pressure, adult heating). If 2 litres are heated from 25 °C on the same flame, how do the waiting time and boiling temperature change?"},
          {"vi":"Chờ lâu hơn, nước vẫn sôi ở 100 °C","en":"Takes longer, still boils at 100 °C"},
          [{"vi":"Chờ lâu hơn, nước sôi ở nhiệt độ cao hơn 100 °C","en":"Takes longer, boils at a temperature above 100 °C","loi":{"vi":"Nhiệt độ sôi là tính chất của chất. Nồi to và cốc nhỏ có sôi ở hai nhiệt độ khác nhau không?","en":"The boiling point is a property of the substance. Do a big pot and a small cup boil at different temperatures?"}},
            {"vi":"Thời gian chờ như cũ, vẫn sôi ở 100 °C","en":"Waiting time is the same, still boils at 100 °C","loi":{"vi":"Cùng ngọn lửa, 2 lít nước cần nhận nhiều nhiệt hơn hay bằng 1 lít nước?","en":"On the same flame, do 2 litres need more heat than 1 litre, or the same?"}},
            {"vi":"Thời gian chờ như cũ, nước sôi ở 200 °C","en":"Waiting time is the same, boils at 200 °C","loi":{"vi":"Lượng nước gấp đôi có làm mốc nhiệt độ sôi gấp đôi không?","en":"Does doubling the water double the boiling temperature?"}}],
          {"vi":"Nhiều nước hơn thì cần nhiều nhiệt hơn nên lâu sôi hơn. Nhiệt độ sôi không phụ thuộc lượng nước: ở áp suất thường, nước tinh khiết vẫn sôi ở 100 °C.","en":"More water needs more heat, so it takes longer to boil. The boiling temperature does not depend on the amount: at normal pressure, pure water still boils at 100 °C."}),
        q("c6-st-apply-tt9", "c6-states", 1,
          {"vi":"Linh viết ba bước giải thích vì sao sáng sớm lạnh có giọt sương đọng trên lá cỏ như hình. Bài làm này đúng hay sai ở đâu?","en":"Linh wrote three steps explaining why dew drops form on grass leaves on a chilly morning as shown. Is this right, or where does it go wrong?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì không khí ban đêm không có hơi nước","en":"Wrong at step 1, because night air holds no water vapour","loi":{"vi":"Trong thành phần không khí xung quanh ta có chứa hơi nước không?","en":"Does the air around us normally contain water vapour?"}},
            {"vi":"Sai bước 2, vì lá cây toả nhiệt làm hơi nước nóng lên","en":"Wrong at step 2, because leaves warm the water vapour","loi":{"vi":"Vào sáng sớm trời lạnh, bề mặt lá cỏ lạnh hơn hay nóng hơn không khí quanh nó?","en":"On a chilly morning, are grass leaves colder or warmer than the air?"}},
            {"vi":"Sai bước 3, vì hơi nước chuyển thành lỏng là bay hơi","en":"Wrong at step 3, because vapour turning to liquid is evaporation","loi":{"vi":"Quá trình chuyển từ thể khí sang thể lỏng gọi là bay hơi hay ngưng tụ?","en":"Is changing from gas to liquid called evaporation or condensation?"}}],
          {"vi":"Cả ba bước đều đúng: không khí luôn có hơi nước; ban đêm lá cỏ nguội lạnh làm hơi nước gặp lạnh mất nhiệt và ngưng tụ thành các giọt sương lỏng.","en":"All three steps are right: air holds water vapour; chilly leaves cool the vapour so it condenses from gas into liquid dew drops."},
          {"loai":"day","o":[{"vi":"Khí có hơi nước","en":"Air has vapour"},{"vi":"Gặp lá cỏ lạnh","en":"Meets cold leaf"},{"vi":"Ngưng tụ thành giọt","en":"Condenses to drops"}],"alt":{"vi":"Dãy 3 ô: Khí có hơi nước, Gặp lá cỏ lạnh, Ngưng tụ thành giọt.","en":"3-step strip: Air has vapour, Meets cold leaf, Condenses to drops."}}),
        q("c6-st-apply-tt10", "c6-states", 3,
          {"vi":"Hai phòng kín gió, độ ẩm như nhau, nhiệt độ đo như hình. Nếu chuyển đĩa đựng 50 mL nước từ phòng A sang phòng B (giữ nguyên đĩa) thì tốc độ bay hơi đổi thế nào?","en":"Two still, equally humid rooms have temperatures as shown. If a dish holding 50 mL of water moves from Room A to Room B in the same dish, how does the evaporation rate change?"},
          {"vi":"Bay hơi nhanh hơn vì nhiệt độ phòng B cao hơn","en":"Evaporates faster because Room B is warmer"},
          [{"vi":"Không bay hơi vì cả hai phòng đều dưới 100 °C","en":"Does not evaporate since both rooms are under 100 °C","loi":{"vi":"Nước chỉ bay hơi khi đun sôi hay có thể bay hơi ở mọi nhiệt độ?","en":"Does water evaporate only when boiling, or at any temperature?"}},
            {"vi":"Tốc độ bay hơi giữ nguyên vì diện tích mặt thoáng như cũ","en":"Evaporation rate stays equal as surface area is unchanged","loi":{"vi":"Ngoài mặt thoáng và gió, nhiệt độ môi trường có ảnh hưởng tới tốc độ bay hơi không?","en":"Besides surface area and wind, does temperature affect how fast water evaporates?"}},
            {"vi":"Bay hơi chậm hơn vì không khí ấm giữ nước lâu hơn","en":"Evaporates slower because warmer air holds water inside","loi":{"vi":"Nhớ lại quần áo phơi hôm trời nắng ấm khô nhanh hơn hay chậm hơn hôm mát?","en":"Do wet clothes dry faster or slower on a warm day than on a cool day?"}}],
          {"vi":"Phòng B ấm hơn (34 °C so với 24 °C). Khi gió và mặt thoáng như nhau, nhiệt độ càng cao thì nước bay hơi càng nhanh.","en":"Room B is warmer (34 °C versus 24 °C). With the same dish and still air, higher temperature makes water evaporate faster."},
          {"loai":"nhiet-ke","cot":[{"do":24,"nhan":{"vi":"Phòng A","en":"Room A"}},{"do":34,"nhan":{"vi":"Phòng B","en":"Room B"}}],"alt":{"vi":"Hai nhiệt kế đo nhiệt độ phòng: Phòng A chỉ 24 °C, Phòng B chỉ 34 °C.","en":"Two room thermometers: Room A reads 24 °C, Room B reads 34 °C."}})
      ]
    },
    {
      id: "hoahoc6-tl-khong-khi-nhien-lieu", title: {"vi":"Hoá học 6 · Tìm chỗ nhầm, thử đổi: không khí, nhiên liệu và thực phẩm","en":"Chemistry 6 · Spot the slip, try a change: air, fuels and food"}, goal: GOAL,
      levels: [
        lv("c6-ox-comp", "Thành phần phần trăm các khí trong không khí", "Composition of air by volume"),
        lv("c6-ox-role", "Vai trò của oxygen đối với sự sống và sự cháy", "Role of oxygen in breathing and burning"),
        lv("c6-ox-apply", "Vận dụng kiến thức không khí và bảo vệ bầu không khí sạch", "Applying air knowledge and keeping air clean"),
        lv("c6-ff-fuels", "Nhiên liệu và dùng an toàn, tiết kiệm", "Fuels and using them safely"),
        lv("c6-ff-food", "Lương thực, thực phẩm và các nhóm chất", "Staple foods and nutrient groups")
      ],
      questions: [
        q("c6-ox-comp-tt9", "c6-oxygen-air", 0,
          {"vi":"Nam ghi ba ý về thành phần không khí sạch vào bảng. Con đồng ý với nhận xét nào?","en":"Nam wrote three notes on clean air composition in the table. Which comment do you agree with?"},
          {"vi":"Sai ý 1, vì oxygen chỉ chiếm khoảng 21%","en":"Wrong at point 1, because oxygen is only about 21%"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Kiểm tra lại tỉ lệ phần trăm của từng khí chính trong không khí sạch và bản chất hỗn hợp của nó.","en":"Check the percentage of each main gas in clean air and whether air is a mixture."}},
            {"vi":"Sai ý 2, vì hơi nước và khí khác chiếm tới 21%","en":"Wrong at point 2, because vapour and other gases are 21%","loi":{"vi":"Khí nào chiếm khoảng 78% và khí nào chiếm khoảng 21% thể tích không khí?","en":"Which gas makes up about 78% and which makes up about 21% of air by volume?"}},
            {"vi":"Sai ý 3, vì không khí sạch là một chất tinh khiết","en":"Wrong at point 3, because clean air is a pure substance","loi":{"vi":"Không khí sạch gồm nhiều khí khác nhau trộn lẫn hay chỉ có đúng một chất?","en":"Does clean air contain several mixed gases or just one single substance?"}}],
          {"vi":"Trong không khí sạch, nitrogen mới chiếm khoảng 78%, còn oxygen chiếm khoảng 21%. Khoảng 1% là các khí khác và không khí là hỗn hợp nên ý 2 và 3 đúng.","en":"In clean air, nitrogen is about 78% and oxygen is about 21%. Other gases make up about 1% and air is a mixture, so notes 2 and 3 are right."},
          {"loai":"bang","cot":[{"vi":"Ý","en":"Note"},{"vi":"Ghi chép","en":"Record"}],"hang":[["1",{"vi":"Oxygen: 78%","en":"Oxygen: 78%"}],["2",{"vi":"Khí khác: 1%","en":"Others: 1%"}],["3",{"vi":"Là hỗn hợp","en":"A mixture"}]],"alt":{"vi":"Bảng 3 ý của Nam về không khí sạch: 1 Oxygen 78%; 2 Khí khác 1%; 3 Là hỗn hợp.","en":"Table of Nam's three notes on clean air: 1 Oxygen 78%; 2 Others 1%; 3 A mixture."}}),
        q("c6-ox-comp-tt10", "c6-oxygen-air", 2,
          {"vi":"Một thùng kín chứa 100 lít không khí sạch (khoảng 21 lít oxygen). Nếu đổi sang thùng kín lớn gấp đôi chứa 200 lít không khí sạch cùng loại thì thể tích và tỉ lệ phần trăm oxygen đổi thế nào?","en":"A sealed tank holds 100 litres of clean air (about 21 litres of oxygen). Switching to a sealed tank twice as large holding 200 litres of the same clean air, how do the volume and percentage of oxygen change?"},
          {"vi":"Thể tích gấp đôi thành 42 lít, tỉ lệ vẫn 21%","en":"Volume doubles to 42 litres, percentage stays 21%"},
          [{"vi":"Cả thể tích lẫn tỉ lệ phần trăm đều tăng gấp đôi","en":"Both the volume and the percentage double","loi":{"vi":"Khi lượng không khí gấp đôi, lượng nitrogen cũng gấp đôi nên tỉ lệ của mỗi khí có đổi không?","en":"When air volume doubles, nitrogen doubles too, so does each gas's share change?"}},
            {"vi":"Thể tích vẫn 21 lít, còn tỉ lệ giảm còn một nửa","en":"Volume stays 21 litres, while percentage halves","loi":{"vi":"Lấy 200 lít không khí sạch cùng loại thì lượng oxygen có tăng theo lượng không khí không?","en":"In 200 litres of the same clean air, does oxygen amount grow with the air?"}},
            {"vi":"Cả thể tích lẫn tỉ lệ phần trăm đều giữ nguyên","en":"Both the volume and percentage stay unchanged","loi":{"vi":"Thử so sánh lượng khí oxygen trong hai thùng không khí có kích cỡ khác nhau.","en":"Compare the amount of oxygen in two air tanks of different sizes."}}],
          {"vi":"Không khí sạch luôn có khoảng 21% oxygen về thể tích. Khi thể tích không khí tăng gấp đôi từ 100 lít lên 200 lít, lượng oxygen tăng gấp đôi thành 42 lít nhưng tỉ lệ vẫn là 21%.","en":"Clean air always holds about 21% oxygen by volume. Doubling the air from 100 to 200 litres doubles oxygen to 42 litres, while its share stays 21%."}),
        q("c6-ox-role-tt9", "c6-oxygen-air", 2,
          {"vi":"Thầy giáo úp cốc thuỷ tinh kín lên ngọn nến đang cháy. Lan giải thích ba bước như hình. Con kiểm tra lại, thấy thế nào?","en":"The teacher places a sealed glass jar over a burning candle. Lan explained three steps as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 2, vì oxygen duy trì sự cháy chứ không tự cháy","en":"Wrong at step 2, because oxygen helps burning but does not burn"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Ở từng bước, hỏi: chất nào đang cháy, chất nào giúp sự cháy tiếp tục?","en":"At each step, ask which substance is burning and which one keeps the burning going."}},
            {"vi":"Sai bước 1, vì ngọn nến cháy nhờ khí nitrogen","en":"Wrong at step 1, because the candle burns using nitrogen","loi":{"vi":"Khí nào trong không khí giúp duy trì sự cháy của nến và củi?","en":"Which gas in the air supports the burning of candles and wood?"}},
            {"vi":"Sai bước 3, vì nến chỉ tắt khi sáp chảy hết hoàn toàn","en":"Wrong at step 3, because a candle stops only when its wax runs out","loi":{"vi":"Khi úp cốc kín, nến còn nhiều sáp nhưng vẫn tắt; yếu tố nào đã bị thiếu?","en":"Under a sealed jar, the candle goes out with plenty of wax left; what ran low?"}}],
          {"vi":"Bước 1 và 3 đúng. Bước 2 sai vì khí oxygen không tự bốc cháy; chất cháy là hơi sáp nến, còn oxygen chỉ duy trì sự cháy.","en":"Steps 1 and 3 are right. Step 2 is wrong because oxygen does not burn by itself; candle wax burns, while oxygen supports burning."},
          {"loai":"day","o":[{"vi":"Nến cháy cần oxygen","en":"Candle needs oxygen"},{"vi":"Oxygen tự bốc cháy","en":"Oxygen burns itself"},{"vi":"Giảm oxygen, nến tắt","en":"Low oxygen, flame out"}],"alt":{"vi":"Dãy 3 ô: Nến cháy cần oxygen, Oxygen tự bốc cháy, Giảm oxygen, nến tắt.","en":"3-step strip: Candle needs oxygen, Oxygen burns itself, Low oxygen, flame out."}}),
        q("c6-ox-role-tt10", "c6-oxygen-air", 0,
          {"vi":"Thầy giáo úp một cốc thuỷ tinh kín lên cây nến đang cháy, sau 12 giây nến tắt (giả sử). Nếu úp chính cốc đó lên hai cây nến giống hệt cùng đang cháy thì thời gian cháy đổi thế nào?","en":"The teacher puts a glass over a lit candle and seals it; the candle goes out after 12 seconds (made-up data). If the same glass covers two identical lit candles, how does the burning time change?"},
          {"vi":"Tắt sớm hơn vì oxygen được dùng nhanh hơn","en":"Go out sooner as oxygen is used up faster"},
          [{"vi":"Cháy lâu gấp đôi vì có hai cây nến","en":"Burn twice as long as there are two candles","loi":{"vi":"Thêm nến có làm cốc chứa thêm oxygen không?","en":"Does an extra candle put more oxygen in the glass?"}},
            {"vi":"Vẫn tắt sau 12 giây vì cùng một chiếc cốc","en":"Still go out at 12 seconds as the glass is the same","loi":{"vi":"Lượng oxygen như cũ, nhưng nay có mấy cây nến cùng dùng?","en":"The oxygen is the same, but how many candles are using it now?"}},
            {"vi":"Cháy tới khi hết sáp vì mỗi cây cháy riêng","en":"Burn until the wax ends as each burns separately","loi":{"vi":"Hai cây nến ở chung một cốc kín hay mỗi cây có không khí riêng?","en":"Do the two candles share one sealed glass, or does each have its own air?"}}],
          {"vi":"Cốc vẫn chứa lượng oxygen như cũ nhưng hai cây nến cùng dùng nên oxygen giảm nhanh hơn, nến tắt sớm hơn.","en":"The glass still holds the same amount of oxygen, but two candles use it together, so it drops faster and the flames go out sooner."}),
        q("c6-ox-apply-tt9", "c6-oxygen-air", 3,
          {"vi":"Tổ 2 ghi ba việc làm và tác dụng của từng việc với không khí ở khu phố vào bảng. Nhận xét nào đúng?","en":"Group 2 listed three actions and their effects on the neighbourhood air in the table. Which comment is right?"},
          {"vi":"Sai dòng 3, vì đốt nhựa sinh khói độc","en":"Wrong in row 3, because burning plastic makes toxic smoke"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Xem xét từng việc làm xem việc nào giảm khói bụi và việc nào lại xả thêm khí độc vào không khí.","en":"Check each action to see which ones cut smoke and dust and which one adds harmful fumes."}},
            {"vi":"Sai dòng 1, vì cây xanh không giúp giảm bụi không khí","en":"Wrong in row 1, because trees do not help to lower air dust","loi":{"vi":"Tán lá cây xanh có tác dụng chắn bụi và tạo khí oxygen không?","en":"Do green tree canopies help trap dust and produce oxygen?"}},
            {"vi":"Sai dòng 2, vì đi xe đạp tốn nhiều nhiên liệu hơn","en":"Wrong in row 2, because cycling uses more fuel","loi":{"vi":"Xe đạp có đốt xăng dầu và xả khói thải như xe máy không?","en":"Does a bicycle burn petrol and emit exhaust fumes like a motorbike?"}}],
          {"vi":"Trồng cây xanh và đi xe đạp đều giúp bầu không khí sạch hơn. Đốt túi nhựa và rác ngoài trời sinh nhiều khói bụi độc hại, làm ô nhiễm không khí nặng hơn.","en":"Planting trees and cycling help keep air clean. Burning plastic bags outdoors releases toxic smoke and dust, worsening air pollution."},
          {"loai":"bang","cot":[{"vi":"Việc làm","en":"Action"},{"vi":"Tác dụng","en":"Effect"}],"hang":[[{"vi":"Trồng cây xanh","en":"Plant trees"},{"vi":"Giảm bụi","en":"Less dust"}],[{"vi":"Đi xe đạp","en":"Cycle"},{"vi":"Bớt khói xe","en":"Less exhaust"}],[{"vi":"Đốt túi nhựa","en":"Burn plastic"},{"vi":"Sạch không khí","en":"Cleaner air"}]],"alt":{"vi":"Bảng: Trồng cây xanh – Giảm bụi; Đi xe đạp – Bớt khói xe; Đốt túi nhựa – Sạch không khí.","en":"Table: Plant trees – Less dust; Cycle – Less exhaust; Burn plastic – Cleaner air."}}),
        q("c6-ox-apply-tt10", "c6-oxygen-air", 1,
          {"vi":"Biểu đồ ghi mức bụi đo cùng buổi sáng tại ba nơi (giả sử). Nếu dọc Đường lớn được trồng thêm hàng cây xanh và giảm xe chạy dầu thì mức bụi ở Đường lớn đổi thế nào?","en":"The bar chart shows morning dust levels at three places (made-up data). If trees are planted along the Main road and diesel traffic drops, how does its dust level change?"},
          {"vi":"Giảm xuống, tiến gần hơn tới mức ở Công viên","en":"Drops down, moving closer to the Park level"},
          [{"vi":"Tăng lên bằng mức ở Xưởng do có thêm cây","en":"Rises to the Factory level because of more trees","loi":{"vi":"Cây xanh và việc giảm xe chạy dầu làm tăng hay giảm nguồn phát sinh khói bụi?","en":"Do trees and fewer diesel vehicles add dust or reduce dust in the air?"}},
            {"vi":"Giữ nguyên 60 vì bụi chỉ đến từ nhà máy xa","en":"Stays at 60 as dust comes only from factories","loi":{"vi":"Xe cộ chạy dầu trên đường lớn có phải là nguồn gây bụi đáng kể không?","en":"Are diesel vehicles on a busy road a major source of air dust?"}},
            {"vi":"Giảm về đúng 0 ngay lập tức, sạch tuyệt đối","en":"Drops straight to 0 immediately with no dust left","loi":{"vi":"Nhìn cột Công viên nhiều cây xanh xem mức bụi tự nhiên có về đúng 0 không.","en":"Check the Park bar to see whether even a leafy park has a dust reading of zero."}}],
          {"vi":"Giảm xe chạy dầu làm bớt nguồn thải bụi, còn hàng cây xanh giúp chắn và giữ bụi. Do đó mức bụi ở Đường lớn giảm xuống gần hơn mức Công viên, nhưng khó về đúng 0.","en":"Fewer diesel vehicles cut dust emissions and trees trap dust, lowering the Main road level towards the Park level, though not to absolute zero."},
          {"loai":"cot","donVi":{"vi":"đơn vị","en":"units"},"vach":10,"cot":[{"nhan":{"vi":"Xưởng","en":"Factory"},"so":80},{"nhan":{"vi":"Đường lớn","en":"Main road"},"so":60},{"nhan":{"vi":"Công viên","en":"Park"},"so":20}],"alt":{"vi":"Biểu đồ cột mức bụi ở ba nơi: Xưởng 80, Đường lớn 60, Công viên 20 đơn vị.","en":"Bar chart of dust levels at three places: Factory 80, Main road 60, Park 20 units."}}),
        q("c6-ff-fuels-tt9", "c6-fuels-food", 1,
          {"vi":"Hải ghi ba bước xử lí khi ngửi thấy mùi khí gas trong bếp như hình. Nhận xét nào đúng?","en":"Hai wrote three steps for smelling gas in the kitchen as shown. Which comment is right?"},
          {"vi":"Sai bước 1, vì bật đèn có thể tạo tia lửa gây nổ","en":"Wrong at step 1, because a light switch can spark an explosion"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Với từng việc, hỏi: việc này làm bớt khí gas trong bếp, hay có thể gây cháy?","en":"For each action, ask: does it lower the gas in the kitchen, or could it start a fire?"}},
            {"vi":"Sai bước 2, vì khoá van sẽ làm gas rò mạnh hơn","en":"Wrong at step 2, because shutting the valve leaks more gas","loi":{"vi":"Khoá van bình gas giúp ngăn hay làm tăng lượng khí gas thoát ra ngoài?","en":"Does shutting the gas cylinder valve stop or increase the gas leak?"}},
            {"vi":"Sai bước 3, vì nên đóng kín cửa giữ gas trong nhà","en":"Wrong at step 3, because doors should stay shut to trap gas","loi":{"vi":"Mở thoáng cửa giúp khí gas tản bớt ra ngoài hay tích tụ đậm đặc hơn?","en":"Does opening doors and windows help gas disperse or build up more thickly?"}}],
          {"vi":"Khi có mùi gas, tuyệt đối không bật tắt công tắc điện vì tia lửa nhỏ có thể gây cháy nổ. Cần mở thoáng cửa, khoá van gas (người lớn làm) và ra ngoài báo người lớn.","en":"When smelling gas, never flip electric switches because a tiny spark can ignite the gas. Open doors, shut off the valve (adults), and leave to alert adults."},
          {"loai":"day","o":[{"vi":"Bật đèn xem chỗ rò","en":"Flip light to check"},{"vi":"Người lớn khoá van gas","en":"An adult shuts the valve"},{"vi":"Mở cửa, báo người lớn","en":"Open doors, tell adult"}],"alt":{"vi":"Dãy 3 ô: Bật đèn xem chỗ rò, Người lớn khoá van gas, Mở cửa, báo người lớn.","en":"3-step strip: Flip light to check, An adult shuts the valve, Open doors, tell adult."}}),
        q("c6-ff-fuels-tt10", "c6-fuels-food", 3,
          {"vi":"Người lớn đang đun nồi nước trên bếp gas với ngọn lửa quá to trùm ra ngoài thành nồi. Nếu vặn nhỏ lửa lại cho vừa gọn dưới đáy nồi thì lượng gas lãng phí đổi thế nào?","en":"An adult boils water on a gas stove with flames spilling past the pot base. Turning the flame down to fit neatly under the base, how does wasted gas change?"},
          {"vi":"Giảm đi vì nhiệt tập trung vào đáy nồi","en":"Drops because more heat focuses on the pot base"},
          [{"vi":"Tăng thêm vì nước phải đun lâu hơn nhiều","en":"Increases because the water takes far longer","loi":{"vi":"Phần ngọn lửa trùm ra ngoài thành nồi có làm nóng nước nhiều hơn hay toả nhiệt ra không khí?","en":"Do flames spilling outside the pot heat the water effectively or escape into the air?"}},
            {"vi":"Không đổi vì lượng nước cần đun vẫn như cũ","en":"Stays the same since the water amount is unchanged","loi":{"vi":"Cùng lượng nước, nhưng khi nhiệt bị thất thoát ra ngoài nhiều thì tổng lượng gas dùng có giống nhau không?","en":"With the same water, if lots of heat escapes sideways, is the total gas used the same?"}},
            {"vi":"Không còn lãng phí chút nào, mọi nhiệt đều vào nước","en":"No waste at all, as every bit of heat enters the water","loi":{"vi":"Thành nồi và không khí quanh bếp có còn nóng lên không?","en":"Do the pot sides and the air around the stove still get warm?"}}],
          {"vi":"Lửa trùm ra ngoài làm thất thoát nhiệt ra không khí và dễ làm cháy quai nồi. Chỉnh lửa vừa gọn dưới đáy nồi giúp truyền nhiệt hiệu quả, giảm lượng gas lãng phí.","en":"Flames spilling past the base waste heat into the air and can scorch handles. Keeping the flame neatly under the base transfers heat efficiently and saves gas."}),
        q("c6-ff-food-tt9", "c6-fuels-food", 0,
          {"vi":"Chi xếp ba món ăn quen thuộc theo nhóm chất dinh dưỡng có nhiều trong món như bảng. Bài làm này đúng hay sai ở đâu?","en":"Chi matched three everyday foods to their main nutrient group in the table. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 3, vì đậu phụ giàu chất đạm, không phải tinh bột","en":"Wrong in row 3, because tofu is rich in protein"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Xem lại nguyên liệu làm ra từng món trong bảng (gạo, hạt vừng, hạt đậu tương) để đối chiếu nhóm chất chính.","en":"Think about what each food is made from (rice, sesame, soybeans) to check its main nutrient."}},
            {"vi":"Sai dòng 1, vì cơm trắng giàu chất béo là chính","en":"Wrong in row 1, because white rice is mostly made of fat","loi":{"vi":"Gạo thuộc nhóm lương thực nên chứa nhiều nhóm chất cung cấp năng lượng nào?","en":"Rice is a staple grain, so which energy-giving nutrient is it rich in?"}},
            {"vi":"Sai dòng 2, vì dầu vừng thuộc nhóm chất đạm","en":"Wrong in row 2, because sesame oil is protein","loi":{"vi":"Các loại dầu thực vật ép từ hạt thuộc nhóm chất dinh dưỡng nào?","en":"Which nutrient group do plant oils pressed from seeds belong to?"}}],
          {"vi":"Cơm trắng giàu tinh bột và dầu vừng giàu chất béo là đúng. Đậu phụ làm từ đậu tương nên giàu chất đạm (protein), không phải nhóm tinh bột.","en":"White rice is rich in starch and sesame oil in fat. Tofu is made from soybeans, so it is rich in protein rather than starch."},
          {"loai":"bang","cot":[{"vi":"Món ăn","en":"Food"},{"vi":"Nhóm chính","en":"Main group"}],"hang":[[{"vi":"Cơm trắng","en":"White rice"},{"vi":"Tinh bột","en":"Starch"}],[{"vi":"Dầu vừng","en":"Sesame oil"},{"vi":"Chất béo","en":"Fat"}],[{"vi":"Đậu phụ","en":"Tofu"},{"vi":"Tinh bột","en":"Starch"}]],"alt":{"vi":"Bảng xếp nhóm chất của Chi: Cơm trắng tinh bột; Dầu vừng chất béo; Đậu phụ tinh bột.","en":"Chi's food group table: White rice starch; Sesame oil fat; Tofu starch."}}),
        q("c6-ff-food-tt10", "c6-fuels-food", 2,
          {"vi":"Bữa ăn hằng ngày đang có cơm, cá rán và rau cải luộc. Nếu bỏ hẳn rau cải ra khỏi bữa ăn nhiều ngày liền (không thay bằng rau quả khác) thì cơ thể dễ thiếu nhóm chất nào nhất?","en":"Daily meals have rice, fried fish, and boiled greens. Dropping the greens for many days without replacing them with other vegetables or fruit, what is the body most likely to lack?"},
          {"vi":"Thiếu vitamin và chất xơ, đạm và tinh bột vẫn có","en":"Lacks vitamins and fibre, while protein and starch remain"},
          [{"vi":"Thiếu tinh bột vì rau là nguồn tinh bột chính","en":"Lacks starch as greens are the main starch source","loi":{"vi":"Trong mâm cơm trên, món nào mới là nguồn cung cấp tinh bột chính?","en":"Among the dishes listed, which one is the main source of starch?"}},
            {"vi":"Thiếu chất đạm vì chỉ rau xanh mới có chất đạm","en":"Lacks protein as only green vegetables give protein","loi":{"vi":"Món cá rán trong bữa ăn cung cấp nhiều nhóm chất dinh dưỡng nào?","en":"Which main nutrient group does fried fish provide in the meal?"}},
            {"vi":"Không thiếu chất nào vì ăn cơm với cá đã đủ no","en":"Lacks nothing since rice and fish fill you up","loi":{"vi":"Ăn đủ no có đồng nghĩa với việc cơ thể đã nhận đủ vitamin và chất xơ không?","en":"Does feeling full guarantee the body gets enough vitamins and fibre?"}}],
          {"vi":"Cơm cung cấp tinh bột, cá rán cung cấp chất đạm và chất béo. Rau xanh là nguồn vitamin và chất xơ chính nên bỏ hẳn rau sẽ dễ thiếu nhóm này.","en":"Rice provides starch, and fried fish provides protein and fat. Leafy greens supply vitamins and fibre, so removing them causes a lack of those."})
      ]
    },
    {
      id: "hoahoc6-tl-vat-lieu-hon-hop", title: {"vi":"Hoá học 6 · Tìm chỗ nhầm, thử đổi: vật liệu, hỗn hợp và tách chất","en":"Chemistry 6 · Spot the slip, try a change: materials, mixtures and separation"}, goal: GOAL,
      levels: [
        lv("c6-mt-materials", "Tính chất và cách dùng vật liệu", "Properties and uses of materials"),
        lv("c6-mt-raw", "Nguyên liệu và khai thác bền vững", "Raw materials and sustainable use"),
        lv("c6-mx-kinds", "Chất tinh khiết, dung dịch, huyền phù, nhũ tương", "Pure substances, solutions, suspensions, emulsions"),
        lv("c6-mx-dissolve", "Sự hoà tan và yếu tố ảnh hưởng", "Dissolving and what affects it"),
        lv("c6-sp-choose", "Chọn cách tách theo tính chất", "Choosing a separation method"),
        lv("c6-sp-methods", "Lọc, cô cạn, chiết trong thực tế", "Filtering, evaporating and decanting in real life")
      ],
      questions: [
        q("c6-mt-materials-tt9", "c6-materials", 2,
          {"vi":"Tú chọn vật liệu cho ba bộ phận đồ dùng gia đình như bảng. Con đồng ý với nhận xét nào?","en":"Tu chose materials for three household parts in the table. Which comment do you agree with?"},
          {"vi":"Sai dòng 2, vì nhôm dẫn điện nên rất nguy hiểm","en":"Wrong in row 2, because aluminium conducts electricity"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Đối chiếu tính dẫn điện, cách điện và độ trong suốt của từng vật liệu với công dụng của bộ phận đó.","en":"Match each material's electrical conductivity or transparency with what each part must do."}},
            {"vi":"Sai dòng 1, vì đồng không dẫn được dòng điện","en":"Wrong in row 1, because copper cannot conduct electricity","loi":{"vi":"Nhớ lại kim loại đồng thường được dùng ở bộ phận nào bên trong dây điện gia đình.","en":"Recall which part inside household wires is commonly made of copper."}},
            {"vi":"Sai dòng 3, vì thuỷ tinh đục không nhìn được kim","en":"Wrong in row 3, because glass stops us seeing the clock hands","loi":{"vi":"Tính chất nổi bật của thuỷ tinh giúp ta nhìn rõ mặt số bên trong là gì?","en":"What key property of glass lets us see the clock face clearly through it?"}}],
          {"vi":"Lõi dây điện bằng đồng dẫn điện tốt và mặt đồng hồ bằng thuỷ tinh trong suốt đều hợp lí. Vỏ phích cắm phải cách điện (như nhựa), dùng nhôm dẫn điện sẽ gây nguy cơ giật điện.","en":"Copper wire cores and clear glass covers make sense. A plug casing must insulate electricity (such as plastic); conductive aluminium risks electric shock."},
          {"loai":"bang","cot":[{"vi":"Bộ phận","en":"Part"},{"vi":"Vật liệu","en":"Material"}],"hang":[[{"vi":"Lõi dây điện","en":"Wire core"},{"vi":"Đồng","en":"Copper"}],[{"vi":"Vỏ phích cắm","en":"Plug casing"},{"vi":"Nhôm","en":"Aluminium"}],[{"vi":"Mặt đồng hồ","en":"Clock cover"},{"vi":"Thuỷ tinh","en":"Glass"}]],"alt":{"vi":"Bảng chọn vật liệu của Tú: Lõi dây điện chọn đồng; Vỏ phích cắm chọn nhôm; Mặt đồng hồ chọn thuỷ tinh.","en":"Tu's material table: Wire core copper; Plug casing aluminium; Clock cover glass."}}),
        q("c6-mt-materials-tt10", "c6-materials", 0,
          {"vi":"Một chiếc muôi múc canh nóng có cán bằng nhựa chịu nhiệt nên người lớn cầm không bị bỏng. Nếu đổi phần cán sang đồng (giữ nguyên kích thước) thì mức độ nóng ở tay cầm đổi thế nào?","en":"A soup ladle has a heat-resistant plastic handle so adults do not burn their hands. Changing the handle to copper of the same size, how does handle heat change?"},
          {"vi":"Nóng nhanh hơn nhiều vì đồng dẫn nhiệt tốt","en":"Heats up much faster as copper conducts heat well"},
          [{"vi":"Mát hơn vì kim loại luôn lạnh khi chạm tay","en":"Stays cooler as metals always feel cold to touch","loi":{"vi":"Khi một đầu thanh kim loại ngâm trong canh nóng, nhiệt có truyền dọc theo thanh tới tay không?","en":"When one end of a metal rod sits in hot soup, does heat travel along it to the hand?"}},
            {"vi":"Không đổi vì lượng canh nóng vẫn như cũ","en":"Stays unchanged because the hot soup is the same","loi":{"vi":"So sánh khả năng dẫn nhiệt của nhựa và của kim loại đồng.","en":"Compare how well plastic and copper conduct heat."}},
            {"vi":"Chỉ nóng ở đầu muôi, không truyền lên cán đồng","en":"Only the bowl gets hot, never reaching the handle","loi":{"vi":"Đồng là vật liệu cách nhiệt hay dẫn nhiệt tốt?","en":"Is copper a heat insulator or a good heat conductor?"}}],
          {"vi":"Nhựa dẫn nhiệt kém nên ngăn nhiệt truyền lên tay. Đồng là kim loại dẫn nhiệt rất tốt nên nhiệt từ canh nóng truyền nhanh lên cán, dễ gây bỏng tay.","en":"Plastic conducts heat poorly, protecting the hand. Copper conducts heat very well, so heat from the soup travels rapidly up the handle."}),
        q("c6-mt-raw-tt9", "c6-materials", 3,
          {"vi":"An viết sơ đồ ba bước giúp dùng bền vững nguồn quặng kim loại như hình. Con kiểm tra lại, thấy thế nào?","en":"An wrote a three-step chart for sustainable use of metal ores as shown. Check it again. What do you find?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì quặng mỏ luôn tự mọc lại rất nhanh","en":"Wrong at step 1, because ores regrow quickly in mines","loi":{"vi":"Quặng kim loại trong lòng đất có tự tái tạo nhanh trong đời người hay sẽ cạn dần?","en":"Do metal ores underground renew quickly, or do mines gradually run out?"}},
            {"vi":"Sai bước 2, vì đồ kim loại hỏng không dùng lại được","en":"Wrong at step 2, because broken metal items cannot be reused","loi":{"vi":"Vỏ lon nhôm hay sắt vụn có thể thu gom về xưởng tái chế không?","en":"Can old aluminium cans and scrap iron be collected for recycling?"}},
            {"vi":"Sai bước 3, vì tái chế làm tăng lượng quặng phải đào","en":"Wrong at step 3, because recycling increases ore mining","loi":{"vi":"Khi nấu chảy kim loại cũ đúc thành đồ mới, nhà máy cần đào thêm hay đào bớt quặng mới?","en":"When old metal is melted into new items, do factories need to mine more or less fresh ore?"}}],
          {"vi":"Cả ba bước đều đúng: quặng kim loại không tự tái tạo nên cần khai thác tiết kiệm, thu gom kim loại phế liệu và tái chế để giảm khai thác mỏ mới.","en":"All three steps are right: metal ores are non-renewable, so careful mining, scrap collection, and recycling reduce the need to mine fresh ore."},
          {"loai":"day","o":[{"vi":"Khai thác tiết kiệm","en":"Mine sparingly"},{"vi":"Gom phế liệu kim loại","en":"Collect scrap metal"},{"vi":"Tái chế giảm đào mỏ","en":"Recycle to cut mining"}],"alt":{"vi":"Dãy 3 ô: Khai thác tiết kiệm, Gom phế liệu kim loại, Tái chế giảm đào mỏ.","en":"3-step strip: Mine sparingly, Collect scrap metal, Recycle to cut mining."}}),
        q("c6-mt-raw-tt10", "c6-materials", 1,
          {"vi":"Một xưởng giấy đang sản xuất giấy hoàn toàn từ gỗ khai thác. Nếu xưởng giữ nguyên lượng giấy làm ra nhưng dùng 40% nguyên liệu là giấy vụn tái chế thì lượng gỗ cần chặt đổi thế nào?","en":"A paper mill makes paper entirely from harvested wood. Keeping total paper output the same while using 40% recycled scrap paper, how does the wood needed change?"},
          {"vi":"Giảm đáng kể, giúp tiết kiệm nguồn gỗ","en":"Drops significantly, helping to save wood resources"},
          [{"vi":"Giữ nguyên vì tổng lượng giấy làm ra không đổi","en":"Stays the same since total paper output is unchanged","loi":{"vi":"Nếu giấy vụn đã thay thế cho một phần nguyên liệu thì phần gỗ mới cần dùng tăng hay giảm?","en":"If scrap paper replaces part of the raw material, does the fresh wood needed rise or fall?"}},
            {"vi":"Tăng thêm 40% vì phải trộn cùng giấy vụn","en":"Rises by 40% because it mixes with scrap paper","loi":{"vi":"Giấy vụn đóng vai trò thay bớt gỗ hay đòi hỏi chặt thêm gỗ?","en":"Does scrap paper replace some wood or require cutting extra wood?"}},
            {"vi":"Giảm về 0, không cần dùng thêm chút gỗ nào","en":"Drops to zero, needing no fresh wood at all","loi":{"vi":"Giấy vụn mới chiếm 40% nguyên liệu, vậy 60% còn lại vẫn lấy từ đâu?","en":"Recycled paper makes up 40%, so where does the remaining 60% still come from?"}}],
          {"vi":"Dùng 40% giấy vụn tái chế thay thế một phần bột gỗ giúp lượng gỗ phải chặt giảm đi rõ rệt (chỉ còn khoảng 60% so với trước), góp phần bảo vệ rừng.","en":"Using 40% recycled paper replaces part of the wood pulp, cutting fresh wood needed to about 60% and helping conserve forests."}),
        q("c6-mx-kinds-tt9", "c6-mixtures", 1,
          {"vi":"Vũ phân loại ba hỗn hợp sau khi khuấy hoặc lắc đều với nước vào bảng. Nhận xét nào đúng?","en":"Vu classified three mixtures after stirring or shaking with water into a table. Which comment is right?"},
          {"vi":"Sai dòng 2, vì dầu ăn lắc với nước là nhũ tương","en":"Wrong in row 2, because oil and water form an emulsion"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Với mỗi dòng, hỏi: chất trộn vào là rắn hay lỏng, có tan trong nước không?","en":"For each row, ask: is the added substance solid or liquid, and does it dissolve in water?"}},
            {"vi":"Sai dòng 1, vì nước đường là hỗn hợp không đồng nhất","en":"Wrong in row 1, because sugar water is a non-uniform mixture","loi":{"vi":"Khi đường tan hết trong nước, dung dịch thu được trong suốt đồng nhất hay đục có cặn?","en":"When sugar fully dissolves in water, is the mixture clear and uniform or cloudy?"}},
            {"vi":"Sai dòng 3, vì nước phù sa là một dung dịch","en":"Wrong in row 3, because muddy river water is a solution","loi":{"vi":"Các hạt đất mịn trong nước phù sa có tan hẳn vào nước hay lơ lửng rồi lắng xuống?","en":"Do fine mud grains dissolve in water, or stay suspended and settle out?"}}],
          {"vi":"Nước đường là dung dịch và nước phù sa là huyền phù đều đúng. Dầu ăn và nước là hai chất lỏng không tan vào nhau nên khi lắc đều tạo thành nhũ tương, không phải huyền phù.","en":"Sugar water is a solution and muddy water is a suspension. Oil and water are two immiscible liquids, so shaking them forms an emulsion, not a suspension."},
          {"loai":"bang","cot":[{"vi":"Hỗn hợp","en":"Mixture"},{"vi":"Loại","en":"Type"}],"hang":[[{"vi":"Nước đường","en":"Sugar water"},{"vi":"Dung dịch","en":"Solution"}],[{"vi":"Nước dầu ăn","en":"Oil & water"},{"vi":"Huyền phù","en":"Suspension"}],[{"vi":"Nước phù sa","en":"Muddy water"},{"vi":"Huyền phù","en":"Suspension"}]],"alt":{"vi":"Bảng phân loại hỗn hợp của Vũ: Nước đường dung dịch; Nước dầu ăn huyền phù; Nước phù sa huyền phù.","en":"Vu's mixture table: Sugar water solution; Oil and water suspension; Muddy water suspension."}}),
        q("c6-mx-kinds-tt10", "c6-mixtures", 3,
          {"vi":"Một cốc nước muối trong suốt là hỗn hợp đồng nhất (dung dịch). Nếu khuấy thêm một thìa bột phấn không tan vào cốc để các hạt phấn lơ lửng thì hỗn hợp đổi thế nào?","en":"A clear glass of salt water is a uniform mixture (solution). If a spoon of insoluble chalk powder is stirred in so grains float throughout, how does the mixture change?"},
          {"vi":"Từ hỗn hợp đồng nhất thành hỗn hợp không đồng nhất","en":"From a uniform mixture to a non-uniform mixture"},
          [{"vi":"Vẫn là dung dịch vì nước muối vốn là dung dịch","en":"Stays a solution because salt water is a solution","loi":{"vi":"Khi có các hạt rắn không tan lơ lửng làm nước đục, hỗn hợp còn trong suốt đồng nhất không?","en":"When insoluble solid grains make the liquid cloudy, is the mixture still clear and uniform?"}},
            {"vi":"Đổi thành nhũ tương vì nước trở nên trắng đục","en":"Becomes an emulsion because the water turns milky","loi":{"vi":"Bột phấn cho vào nước ở thể rắn hay thể lỏng?","en":"Is chalk powder added to the water a solid or a liquid?"}},
            {"vi":"Đổi thành chất tinh khiết vì phấn hút hết muối","en":"Becomes a pure substance as chalk absorbs the salt","loi":{"vi":"Thêm một chất nữa vào hỗn hợp có làm số chất giảm về một được không?","en":"Can adding another substance to a mixture reduce it to a single pure substance?"}}],
          {"vi":"Bột phấn là chất rắn không tan trong nước. Khi khuấy vào nước muối, các hạt phấn lơ lửng làm hỗn hợp chuyển từ đồng nhất thành không đồng nhất (huyền phù).","en":"Chalk powder is an insoluble solid. Stirring it into salt water leaves suspended solid grains, turning the uniform solution into a non-uniform suspension."}),
        q("c6-mx-dissolve-tt9", "c6-mixtures", 0,
          {"vi":"Muốn hoà tan 12 g đường phèn cục vào 150 mL nước thật nhanh, Đức ghi ba bước như hình. Bài làm này đúng hay sai ở đâu?","en":"To dissolve 12 g of lump rock sugar in 150 mL of water quickly, Duc wrote three steps as shown. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 1, vì nghiền nhỏ mới giúp đường tan nhanh","en":"Wrong at step 1, because small pieces dissolve faster"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Nhớ lại ba yếu tố giúp chất rắn tan nhanh hơn trong nước: kích thước hạt, nhiệt độ và khuấy.","en":"Recall the three factors that speed up dissolving a solid: particle size, temperature, and stirring."}},
            {"vi":"Sai bước 2, vì nước lạnh làm đường tan nhanh hơn","en":"Wrong at step 2, because cold water dissolves sugar faster","loi":{"vi":"Đường ăn tan nhanh hơn trong cốc nước ấm hay cốc nước đá lạnh?","en":"Does sugar dissolve faster in warm water or in ice-cold water?"}},
            {"vi":"Sai bước 3, vì khuấy đều làm chậm quá trình tan","en":"Wrong at step 3, because stirring slows dissolving down","loi":{"vi":"Khi pha nước chanh đường, ta khuấy đều để đường tan nhanh hay để giữ nguyên hạt đường?","en":"When making lemonade, do we stir to dissolve sugar faster or slower?"}}],
          {"vi":"Dùng nước ấm và khuấy đều đều giúp đường tan nhanh. Để nguyên cục to làm diện tích tiếp xúc với nước nhỏ nên tan chậm; phải nghiền nhỏ đường trước.","en":"Warm water and stirring both speed up dissolving. Keeping large lumps shrinks surface contact with water, slowing it down; crushing it makes it dissolve faster."},
          {"loai":"day","o":[{"vi":"Giữ cục to cho mau tan","en":"Keep lump to speed up"},{"vi":"Dùng nước ấm 50 °C","en":"Use warm 50 °C water"},{"vi":"Khuấy đều liên tục","en":"Stir steadily"}],"alt":{"vi":"Dãy 3 ô: Giữ cục to cho mau tan, Dùng nước ấm 50 °C, Khuấy đều liên tục.","en":"3-step strip: Keep lump to speed up, Use warm 50 °C water, Stir steadily."}}),
        q("c6-mx-dissolve-tt10", "c6-mixtures", 2,
          {"vi":"Đang hoà tan 10 g đường hạt vào 100 g nước ở 25 °C bằng cách khuấy đều. Nếu nghiền mịn đúng 10 g đường đó thành bột rồi pha y như cũ thì tốc độ tan và khối lượng dung dịch đổi thế nào?","en":"10 g of granulated sugar is stirred into 100 g of water at 25 °C. If that same 10 g of sugar is ground into fine powder and stirred the same way, how do dissolving speed and solution mass change?"},
          {"vi":"Tan nhanh hơn, khối lượng dung dịch vẫn 110 g","en":"Dissolves faster, solution mass stays 110 g"},
          [{"vi":"Tan nhanh hơn, khối lượng giảm vì hạt nhỏ đi","en":"Dissolves faster, mass drops as grains are smaller","loi":{"vi":"Nghiền mịn có làm mất bớt lượng đường 10 g ban đầu không?","en":"Does grinding the sugar remove any of the original 10 g of sugar?"}},
            {"vi":"Tốc độ tan giữ nguyên vì nhiệt độ nước vẫn 25 °C","en":"Dissolving speed stays the same as water is still 25 °C","loi":{"vi":"Khi hạt đường mịn hơn, diện tích tiếp xúc giữa đường và nước tăng hay không đổi?","en":"When sugar is finer, does contact area between sugar and water grow or stay the same?"}},
            {"vi":"Tan nhanh hơn, khối lượng dung dịch chỉ còn 100 g","en":"Dissolves faster, solution mass drops to 100 g","loi":{"vi":"Đường tan vào nước là biến mất hẳn hay vẫn nằm trong dung dịch?","en":"Does dissolved sugar vanish, or does it stay inside the solution?"}}],
          {"vi":"Nghiền mịn tăng diện tích tiếp xúc với nước nên đường tan nhanh hơn. Đường chỉ phân tán đều chứ không biến mất nên khối lượng dung dịch vẫn là 100 + 10 = 110 g.","en":"Grinding increases contact area with water, so sugar dissolves faster. Sugar stays in the liquid rather than vanishing, so total mass remains 100 + 10 = 110 g."}),
        q("c6-sp-choose-tt9", "c6-separation", 2,
          {"vi":"Thảo chọn phương pháp tách riêng chất cho ba hỗn hợp trong bảng. Bài làm này đúng hay sai ở đâu?","en":"Thao chose a separation method for three mixtures in the table. Is this right, or where does it go wrong?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai dòng 1, vì cát lẫn nước phải dùng phễu chiết","en":"Wrong in row 1, because sand and water need a separating funnel","loi":{"vi":"Cát là chất rắn không tan trong nước; cách nào dùng giấy có lỗ nhỏ giữ chất rắn lại?","en":"Sand is an insoluble solid in water; which method traps solid grains on paper?"}},
            {"vi":"Sai dòng 2, vì nước muối chỉ cần lọc qua giấy","en":"Wrong in row 2, because salt water only needs filtering","loi":{"vi":"Muối đã tan hoàn toàn vào nước thì giấy lọc có giữ lại được hạt muối không?","en":"Once salt dissolves completely in water, can filter paper hold the salt back?"}},
            {"vi":"Sai dòng 3, vì dầu lẫn nước tách bằng lọc giấy","en":"Wrong in row 3, because oil and water separate by filtering","loi":{"vi":"Dầu và nước là hai chất lỏng tách lớp rõ rệt; dụng cụ nào xả riêng lớp dưới ra trước?","en":"Oil and water form two liquid layers; which method drains the lower layer out first?"}}],
          {"vi":"Cả ba dòng đều đúng: lọc tách chất rắn không tan (cát), cô cạn tách chất rắn tan bền nhiệt (muối), và chiết tách hai chất lỏng không tan vào nhau tách lớp (dầu và nước).","en":"All three rows are right: filtration removes insoluble sand, evaporation recovers dissolved salt, and a separating funnel splits layered oil and water."},
          {"loai":"bang","cot":[{"vi":"Hỗn hợp","en":"Mixture"},{"vi":"Cách tách","en":"Method"}],"hang":[[{"vi":"Cát và nước","en":"Sand & water"},{"vi":"Lọc","en":"Filtration"}],[{"vi":"Muối và nước","en":"Salt & water"},{"vi":"Cô cạn","en":"Evaporation"}],[{"vi":"Dầu và nước","en":"Oil & water"},{"vi":"Chiết","en":"Separating"}]],"alt":{"vi":"Bảng chọn cách tách của Thảo: Cát và nước dùng lọc; Muối và nước dùng cô cạn; Dầu và nước dùng chiết.","en":"Thao's separation table: Sand and water filtration; Salt and water evaporation; Oil and water separating."}}),
        q("c6-sp-choose-tt10", "c6-separation", 0,
          {"vi":"Nhóm học sinh đang rót hỗn hợp cát và nước qua phễu lọc, cát ở lại trên giấy lọc. Nếu thay cát bằng muối ăn đã tan hết trong nước rồi rót qua giấy lọc thì kết quả đổi thế nào?","en":"Students pour sand and water through filter paper, trapping sand on top. If sand is replaced by fully dissolved table salt and poured through filter paper, how does the result change?"},
          {"vi":"Muối chảy qua giấy cùng nước, không tách được","en":"Salt passes through with water and is not separated"},
          [{"vi":"Muối vẫn nằm lại trên giấy lọc y như hạt cát","en":"Salt still stays on the filter paper just like sand","loi":{"vi":"Hạt muối đã tan nhỏ tới mức nào so với lỗ li ti của giấy lọc?","en":"How small are dissolved salt particles compared with the pores in filter paper?"}},
            {"vi":"Nước bị giữ lại trên giấy còn muối chảy xuống cốc","en":"Water stays on the paper while salt flows down","loi":{"vi":"Giấy lọc cho chất lỏng đi qua hay giữ chất lỏng lại?","en":"Does filter paper let liquid pass through or hold liquid back?"}},
            {"vi":"Tách được một nửa muối trên giấy, nửa kia chảy xuống","en":"Half the salt stays on paper and half passes through","loi":{"vi":"Muối đã tan hoàn toàn thành dung dịch đồng nhất nên có hạt rắn nào sót lại trên giấy không?","en":"Since the salt dissolved completely into a uniform solution, are any solid grains left?"}}],
          {"vi":"Muối đã tan hoàn toàn vào nước tạo dung dịch nên đi qua lỗ giấy lọc cùng với nước. Muốn tách muối khỏi nước phải dùng cách cô cạn, không dùng lọc.","en":"Dissolved salt forms a solution that passes straight through filter paper with water. Separating salt requires evaporation, not filtration."}),
        q("c6-sp-methods-tt9", "c6-separation", 3,
          {"vi":"Để tách lấy muối ăn từ hỗn hợp muối lẫn cát mịn (cô giáo làm phần đun), Minh ghi ba bước như hình. Con đồng ý với nhận xét nào?","en":"To recover table salt from a mixture of salt and fine sand (the teacher handles heating), Minh wrote three steps as shown. Which comment do you agree with?"},
          {"vi":"Sai bước 3, vì phải cô cạn nước lọc, không đun cát","en":"Wrong at step 3, because the filtered liquid should be heated"},
          [{"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Sau mỗi bước, ghi lại muối đang ở đâu và cát đang ở đâu.","en":"After each step, note where the salt is and where the sand is."}},
            {"vi":"Sai bước 1, vì không được cho nước vào muối lẫn cát","en":"Wrong at step 1, because water must never be added to salt","loi":{"vi":"Cho nước vào giúp khai thác sự khác nhau nào giữa tính tan của muối và của cát?","en":"Adding water takes advantage of what difference in solubility between salt and sand?"}},
            {"vi":"Sai bước 2, vì giấy lọc giữ lại muối chứ không giữ cát","en":"Wrong at step 2, because filter paper traps salt, not sand","loi":{"vi":"Trong hai chất cát và muối, chất nào không tan nên bị giữ lại trên giấy lọc?","en":"Between sand and salt, which one is insoluble and stays trapped on the filter paper?"}}],
          {"vi":"Bước 1 hoà tan muối và bước 2 lọc giữ lại cát là đúng. Muối tan đi theo phần nước lọc xuống dưới nên bước 3 phải cô cạn nước lọc để thu muối, không đun phần cát trên giấy.","en":"Dissolving salt and filtering out sand are right. Dissolved salt goes into the filtrate below, so step 3 must evaporate the filtrate rather than heating the sand."},
          {"loai":"day","o":[{"vi":"Hoà nước cho muối tan","en":"Add water to dissolve"},{"vi":"Lọc giữ cát trên giấy","en":"Filter sand on paper"},{"vi":"Đun phần cát thu muối","en":"Heat sand to get salt"}],"alt":{"vi":"Dãy 3 ô: Hoà nước cho muối tan, Lọc giữ cát trên giấy, Đun phần cát thu muối.","en":"3-step strip: Add water to dissolve, Filter sand on paper, Heat sand to get salt."}}),
        q("c6-sp-methods-tt10", "c6-separation", 1,
          {"vi":"Trên ruộng muối, nước biển được phơi trong ô ruộng nông, mặt thoáng rộng để cô cạn tự nhiên. Nếu chứa cùng lượng nước biển đó vào bể sâu, miệng hẹp ở cùng nơi nắng gió thì thời gian thu muối và lượng muối thu được đổi thế nào?","en":"In salt pans, seawater dries in shallow wide ponds. If the same seawater is kept in a deep narrow tank under the same sun and wind, how do drying time and salt yield change?"},
          {"vi":"Chờ lâu hơn vì bay hơi chậm, lượng muối vẫn như cũ","en":"Takes longer to dry, while total salt stays the same"},
          [{"vi":"Thu muối nhanh hơn vì nước gom sâu một chỗ","en":"Gets salt faster as water gathers deeper together","loi":{"vi":"Thu hẹp diện tích mặt thoáng làm nước bay hơi nhanh hơn hay chậm hơn?","en":"Does shrinking the surface area make water evaporate faster or slower?"}},
            {"vi":"Chờ lâu hơn và lượng muối thu được ít đi một nửa","en":"Takes longer and yields only half as much salt","loi":{"vi":"Bể sâu hay ruộng nông có làm thay đổi lượng muối vốn tan sẵn trong cùng lượng nước biển không?","en":"Does container shape change how much salt is dissolved in the same amount of seawater?"}},
            {"vi":"Cả thời gian chờ lẫn lượng muối thu được đều không đổi","en":"Both the waiting time and salt yield stay unchanged","loi":{"vi":"So sánh tốc độ bay hơi khi diện tích mặt thoáng bị thu hẹp lại.","en":"Compare evaporation speed when the exposed water surface becomes much narrower."}}],
          {"vi":"Bể sâu miệng hẹp có diện tích mặt thoáng nhỏ hơn nhiều nên nước bay hơi chậm, phải chờ lâu hơn. Tuy nhiên cùng một lượng nước biển nên lượng muối thu được vẫn như cũ.","en":"A deep narrow tank has much less surface area, so water evaporates slower and takes longer. Since it is the same seawater, the total salt yield stays the same."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { hoahoc6: KL.hoahoc6TimLoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);

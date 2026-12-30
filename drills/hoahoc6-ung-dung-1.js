/* Bộ luyện Hoá học 6 trong đời thực, phần 1: 16 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài c6-* của app.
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

  KL.hoahoc6UngDung1Drills = [
    {
      id: "hoahoc6-ud-chat-khi", title: {"vi":"Hoá học 6 · Chất, thể và không khí trong đời thực","en":"Chemistry 6 · Substances, states and air in real life"}, goal: GOAL,
      levels: [
        lv("c6-sb-objects", "Vật thể tự nhiên, nhân tạo, vật sống, vật không sống và chất", "Natural and man-made objects, living things and substances"),
        lv("c6-sb-props", "Phân biệt tính chất vật lí và tính chất hoá học", "Telling physical from chemical properties"),
        lv("c6-st-props", "Đặc điểm ba thể rắn, lỏng, khí và tính nén được", "Properties of solids, liquids and gases"),
        lv("c6-st-change", "Nóng chảy, đông đặc, bay hơi, sôi và ngưng tụ", "Melting, freezing, evaporation, boiling and condensation"),
        lv("c6-st-apply", "Giải thích hiện tượng chuyển thể trong đời sống và tạo mây", "Explaining state changes in daily life and cloud formation"),
        lv("c6-ox-comp", "Thành phần phần trăm các khí trong không khí", "Composition of air by volume"),
        lv("c6-ox-role", "Vai trò của oxygen đối với sự sống và sự cháy", "Role of oxygen in breathing and burning"),
        lv("c6-ox-apply", "Vận dụng kiến thức không khí và bảo vệ bầu không khí sạch", "Applying air knowledge and keeping air clean")
      ],
      questions: [
        q("c6-sb-objects-tt1", "c6-substances", 1,
          {"vi":"Nhìn chiếc xe đạp dựng ngoài sân, Phong nói: \"Xe đạp là vật thể nhân tạo nên chỉ làm từ một chất duy nhất là sắt.\" Phong hiểu sai ở đâu?","en":"Looking at a bicycle in the yard, Phong says: 'A bicycle is man-made, so it is made of only one substance, iron.' Where is Phong wrong?"},
          {"vi":"Một vật thể nhân tạo có thể gồm nhiều chất khác nhau","en":"One man-made object can contain several different substances"},
          [{"vi":"Xe đạp là vật thể tự nhiên vì sắt lấy từ lòng đất","en":"A bicycle is a natural object since iron comes from earth","loi":{"vi":"Quặng sắt có trong lòng đất, nhưng ai làm ra chiếc xe? Con kể thêm các bộ phận của xe và chất làm ra chúng.","en":"Iron ore is in the ground, but who builds the bicycle? List its parts and what each is made of."}},
            {"vi":"Xe đạp là vật sống vì bánh xe có thể quay tiến về trước","en":"A bicycle is living because its wheels can roll forward","loi":{"vi":"Xe đạp không trao đổi chất, không lớn lên và không sinh sản nên là vật không sống.","en":"A bicycle does not exchange matter, grow, or reproduce, so it is non-living."}},
            {"vi":"Chiếc xe đạp chỉ làm hoàn toàn từ cao su và nhựa dẻo","en":"A bicycle is made completely out of rubber and plastic","loi":{"vi":"Khung và xích xe thường bằng kim loại. Con kể tên chất ở từng bộ phận.","en":"The frame and chain are usually metal. Name the substance in each part."}}],
          {"vi":"Một vật thể có thể tạo nên từ nhiều chất. Xe đạp là vật thể nhân tạo gồm kim loại (khung, xích), cao su (lốp) và nhựa (yên, tay cầm).","en":"One object can be made of many substances. A bicycle combines metal (frame, chain), rubber (tyres), and plastic (seat, grips)."}),
        q("c6-sb-objects-tt2", "c6-substances", 3,
          {"vi":"Lan xếp bốn thứ ở vườn vào nhóm vật thể nhân tạo như bảng. Thứ nào bị xếp sai?","en":"Lan puts four things from the garden in the man-made group, as shown. Which one does not belong?"},
          {"vi":"Tổ chim","en":"Bird nest"},
          [{"vi":"Hàng rào tre","en":"Bamboo fence","loi":{"vi":"Tre mọc sẵn, còn hàng rào thì ai làm ra? Con hỏi câu ấy cho từng dòng.","en":"Bamboo grows by itself, but who makes a fence? Ask that for each row."}},
            {"vi":"Chậu đất nung","en":"Clay pot","loi":{"vi":"Đất sét có sẵn, còn cái chậu thì ai nặn và nung? Con hỏi câu ấy cho từng dòng.","en":"Clay is found in nature, but who shapes and fires a pot? Ask that for each row."}},
            {"vi":"Áo mưa","en":"Raincoat","loi":{"vi":"Áo mưa may từ tấm nhựa. Con hỏi từng dòng: vật ấy do ai làm ra?","en":"A raincoat is made from plastic sheet. Ask for each row: who made it?"}}],
          {"vi":"Vật thể nhân tạo là do con người làm ra. Tổ chim do chim tha cỏ, cành cây về làm, nên là vật thể tự nhiên.","en":"Man-made objects are made by people. A nest is built by a bird from grass and twigs, so it is a natural object."},
          {"loai":"bang","cot":[{"vi":"Vật thể","en":"Object"},{"vi":"Làm từ","en":"Made from"}],"hang":[[{"vi":"Hàng rào tre","en":"Bamboo fence"},{"vi":"Cây tre","en":"Bamboo"}],[{"vi":"Chậu đất nung","en":"Clay pot"},{"vi":"Đất sét","en":"Clay"}],[{"vi":"Tổ chim","en":"Bird nest"},{"vi":"Cỏ khô","en":"Dry grass"}],[{"vi":"Áo mưa","en":"Raincoat"},{"vi":"Nhựa","en":"Plastic"}]],"alt":{"vi":"Bảng hai cột: hàng rào tre làm từ cây tre; chậu đất nung từ đất sét; tổ chim từ cỏ khô; áo mưa từ nhựa.","en":"Two-column table: bamboo fence from bamboo; clay pot from clay; bird nest from dry grass; raincoat from plastic."}}),
        q("c6-sb-props-tt1", "c6-substances", 0,
          {"vi":"Chiếc xích xe đạp để ngoài mưa lâu ngày xuất hiện lớp gỉ màu nâu xốp, còn viên phấn viết bảng bẻ làm đôi thành hai đoạn ngắn. Hiện tượng nào thể hiện tính chất hoá học?","en":"A bicycle chain left in the rain develops flaky brown rust, while a chalk stick breaks into two short pieces. Which shows a chemical property?"},
          {"vi":"Xích xe đạp bị gỉ vì sắt đã biến thành chất mới","en":"The chain rusting because iron turns into a new substance"},
          [{"vi":"Viên phấn gãy đôi vì hình dạng viên phấn đã đổi khác","en":"The chalk breaking because its outer shape changed","loi":{"vi":"Viên phấn bẻ đôi chỉ thay đổi kích thước và hình dạng, chất phấn vẫn giữ nguyên không tạo chất mới.","en":"Breaking chalk only changes size and shape; the chalk substance stays the same with no new substance."}},
            {"vi":"Cả hai hiện tượng vì đồ vật đều không còn nguyên như cũ","en":"Both events because neither object looks like before","loi":{"vi":"Tính chất hoá học chỉ thể hiện khi có chất mới tạo thành, không chỉ dựa vào việc đồ vật bị gãy hay đổi hình.","en":"A chemical property requires forming a new substance, not merely breaking or reshaping an object."}},
            {"vi":"Không hiện tượng nào vì cả hai đều xảy ra ở nhiệt độ thường","en":"Neither event because both occur at room temperature","loi":{"vi":"Biến đổi hoá học có thể xảy ra ngay ở nhiệt độ thường, chẳng hạn sắt tiếp xúc ẩm tạo ra gỉ sắt.","en":"Chemical changes can happen at room temperature, such as iron forming rust in moist air."}}],
          {"vi":"Gỉ sắt màu nâu xốp là chất mới khác hẳn sắt ban đầu nên thể hiện tính chất hoá học; bẻ phấn chỉ là biến đổi vật lí.","en":"Flaky brown rust is a new substance different from iron, showing a chemical property; breaking chalk is physical."}),
        q("c6-sb-props-tt2", "c6-substances", 2,
          {"vi":"Dưới đây là bốn điều đúng về sắt. Điều nào phải làm sắt biến thành chất khác mới biết được?","en":"Here are four true facts about iron. Which one can be found out only by turning iron into another substance?"},
          {"vi":"Để nơi ẩm thì bị gỉ","en":"It rusts in damp air"},
          [{"vi":"Bị nam châm hút","en":"A magnet attracts it","loi":{"vi":"Con thử lấy nam châm ra: miếng sắt có còn là sắt không?","en":"Take the magnet away: is the piece still iron?"}},
            {"vi":"Dẫn điện được","en":"It conducts electricity","loi":{"vi":"Ngắt điện đi, miếng sắt có còn là sắt không? Con hỏi câu ấy cho từng điều.","en":"Switch off the current: is it still iron? Ask that for each fact."}},
            {"vi":"Nung rất nóng thì chảy lỏng","en":"It melts when very hot","loi":{"vi":"Để nguội thì chất lỏng ấy lại thành gì? Con hỏi câu ấy cho từng điều.","en":"When that liquid cools, what does it become? Ask that for each fact."}}],
          {"vi":"Khi gỉ, sắt biến thành gỉ sắt là chất khác, nên đó là tính chất hoá học. Bị hút, dẫn điện hay nóng chảy thì sắt vẫn là sắt.","en":"When iron rusts it turns into rust, a different substance, so that is a chemical property. Attracted, conducting or melted, iron is still iron."}),
        q("c6-st-props-tt1", "c6-states", 2,
          {"vi":"Đặt một túi thơm thảo mộc ở góc tủ quần áo, hôm sau mở tủ thấy mùi thơm lan khắp mọi ngăn. Vy nói: \"Chất thơm đã chảy thành nước thấm đều khắp tủ.\" Vy hiểu sai ở đâu?","en":"A scented sachet sits in one closet corner; next day the scent fills every shelf. Vy says: 'The scent melted into liquid and soaked the whole closet.' Where is Vy wrong?"},
          {"vi":"Chất thơm lan ở thể khí với các hạt bay tự do khắp tủ","en":"The scent spreads as a gas with particles moving freely"},
          [{"vi":"Chất thơm ở thể rắn nên tự chạy đều sang các ngăn khác","en":"The scent stays solid and slides across all the shelves","loi":{"vi":"Chất rắn có các hạt xếp khít rung tại chỗ, không thể tự lan toả khắp khoảng trống trong tủ.","en":"Solid particles vibrate in fixed spots and cannot spread across empty spaces in a closet."}},
            {"vi":"Không khí trong tủ đã biến hoàn toàn thành chất lỏng thơm","en":"Air inside the closet turned completely into scented liquid","loi":{"vi":"Không khí vẫn ở thể khí; chỉ có các hạt khí mang mùi thơm bay ra từ túi và trộn lẫn vào không khí.","en":"The air remains a gas; scent gas particles simply leave the sachet and mix into the air."}},
            {"vi":"Túi thơm không thể toả mùi nếu đóng kín cửa tủ quần áo","en":"A sachet cannot spread its scent inside a closed closet","loi":{"vi":"Các hạt khí luôn chuyển động tự do về mọi hướng nên dù đóng kín cửa tủ, mùi thơm vẫn lan đầy tủ.","en":"Gas particles move freely in all directions, so the scent fills the entire closet even when closed."}}],
          {"vi":"Mùi thơm lan khắp tủ là vì chất tạo mùi bay hơi thành thể khí; các hạt khí ở xa nhau và chuyển động tự do đi khắp không gian tủ.","en":"The scent spreads because it becomes a gas whose particles are far apart and move freely throughout the closet."}),
        q("c6-st-props-tt2", "c6-states", 0,
          {"vi":"Quả bóng nhựa nặng 180 g đã bơm hơi khi bóp nhẹ bằng tay thấy lõm xuống dễ dàng, còn chai nước đầy đậy kín bóp gần như không lõm. Vì sao quả bóng dễ bóp lõm hơn?","en":"A 180 g inflated plastic ball dents easily when squeezed, while a full sealed water bottle barely dents. Why is the ball much easier to squeeze?"},
          {"vi":"Bên trong bóng là chất khí có các hạt ở xa nhau, dễ nén","en":"Air inside is a gas with far-apart particles"},
          [{"vi":"Vì quả bóng nhẹ 180 g nên vỏ bóng không giữ được nước","en":"Because the 180 g ball is light and cannot hold water","loi":{"vi":"Khối lượng 180 g là chi tiết thừa; sự khác biệt nằm ở khả năng chịu nén của chất khí so với chất lỏng.","en":"The 180 g mass is extra detail; the difference comes from how easily gases compress compared to liquids."}},
            {"vi":"Vì các hạt không khí trong bóng tự nhỏ lại khi bị bóp","en":"Because the air particles inside shrink when squeezed","loi":{"vi":"Kích thước từng hạt khí không đổi; ta nén được bóng vì giữa các hạt khí còn nhiều khoảng trống.","en":"Gas particles do not shrink; squeezing works because wide empty spaces separate them."}},
            {"vi":"Vì nước trong chai đã đông cứng lại thành thể rắn","en":"Because water in the bottle turned into a hard solid","loi":{"vi":"Nước vẫn ở thể lỏng, nhưng các hạt chất lỏng đã xếp gần nhau nên chất lỏng rất khó bị nén.","en":"The water is still liquid, yet liquid particles are already packed closely, making liquids very hard to compress."}}],
          {"vi":"Khối lượng 180 g là dữ kiện thừa. Không khí ở thể khí có các hạt ở rất xa nhau nên dễ nén; nước ở thể lỏng có các hạt gần nhau nên khó nén.","en":"180 g is extra data. Air is a gas with widely spaced particles (easily compressed); water is a liquid with close particles (hard to compress)."}),
        q("c6-st-change-tt1", "c6-states", 3,
          {"vi":"Hai nhiệt kế trong hình đo nhiệt độ phòng mát và hiên nắng cùng lúc. Biết bơ thực vật nóng chảy ở khoảng 32 °C, đĩa bơ để ở chỗ nào sẽ chảy thành chất lỏng?","en":"The thermometers show temperatures in a cool room and a sunny porch. Knowing butter melts around 32 °C, where will a dish of butter melt into liquid?"},
          {"vi":"Ở hiên nắng vì nhiệt độ cao hơn 32 °C","en":"On the sunny porch because it is above 32 °C"},
          [{"vi":"Ở phòng mát vì 24 °C đã cao hơn 0 °C","en":"In the cool room because 24 °C is above 0 °C","loi":{"vi":"Mốc 0 °C là nhiệt độ nóng chảy của nước đá, còn mỗi chất như bơ có nhiệt độ nóng chảy riêng.","en":"0 °C is ice's melting point; each substance like butter has its own melting temperature."}},
            {"vi":"Cả hai chỗ đều không chảy vì chưa tới 100 °C","en":"Neither place because neither reaches 100 °C","loi":{"vi":"100 °C là nhiệt độ sôi của nước, không phải nhiệt độ nóng chảy của bơ thực vật.","en":"100 °C is water's boiling point, not the melting temperature of butter."}},
            {"vi":"Ở cả hai chỗ vì bơ để ngoài tủ lạnh luôn tự chảy","en":"In both places because butter always melts outdoors","loi":{"vi":"Con đọc số ở từng nhiệt kế rồi so với nhiệt độ nóng chảy của bơ.","en":"Read each thermometer and compare it with the melting point of the butter."}}],
          {"vi":"Nhiệt kế chỉ phòng mát 24 °C (thấp hơn 32 °C, bơ rắn) và hiên nắng 36 °C (cao hơn 32 °C, bơ nóng chảy thành lỏng).","en":"The cool room is 24 °C (below 32 °C, solid) while the sunny porch is 36 °C (above 32 °C, butter melts)."},
          {"loai":"nhiet-ke","cot":[{"do":24,"nhan":{"vi":"Phòng mát","en":"Cool room"}},{"do":36,"nhan":{"vi":"Hiên nắng","en":"Sunny porch"}}],"alt":{"vi":"Hai nhiệt kế chỉ 24 độ C ở phòng mát và 36 độ C ở hiên nắng.","en":"Two thermometers showing 24 °C in the cool room and 36 °C on the sunny porch."}}),
        q("c6-st-change-tt2", "c6-states", 1,
          {"vi":"Hải ghi lại quá trình đổi thể của thanh sô-cô-la khi để ngoài nắng nóng rồi cất vào ngăn mát tủ lạnh theo dãy bên dưới. Hải đã ghi sai ở đâu?","en":"Hai wrote the state changes of a chocolate bar left in the hot sun and then chilled in a fridge below. Where did Hai go wrong?"},
          {"vi":"Gọi sự chuyển từ rắn sang lỏng là bay hơi thay vì nóng chảy","en":"Calling solid-to-liquid change evaporation instead of melting"},
          [{"vi":"Gọi thanh sô-cô-la lúc đầu là chất ở thể rắn","en":"Calling the initial chocolate bar a solid substance","loi":{"vi":"Thanh sô-cô-la giữ hình dạng cố định nên đúng là chất ở thể rắn.","en":"A firm chocolate bar keeps its fixed shape, so it is indeed a solid."}},
            {"vi":"Gọi sự chuyển từ lỏng lại thành rắn trong tủ là đông đặc","en":"Calling liquid-to-solid hardening in the fridge freezing","loi":{"vi":"Chất lỏng nguội đi chuyển thành chất rắn chính là sự đông đặc.","en":"A liquid cooling back into a solid is correctly called freezing (solidification)."}},
            {"vi":"Cho rằng sô-cô-la có thể trở lại thể rắn sau khi chảy","en":"Thinking melted chocolate can turn solid again later","loi":{"vi":"Chuyển thể chỉ đổi cách sắp xếp hạt, không tạo chất mới, nên làm lạnh sô-cô-la lỏng sẽ đông cứng lại.","en":"State change only rearranges particles without forming a new substance, so cooling hardens it again."}}],
          {"vi":"Bay hơi là chuyển từ lỏng sang hơi. Sô-cô-la chuyển từ rắn sang lỏng khi gặp nắng gọi là sự nóng chảy.","en":"Evaporation is liquid to gas. Solid chocolate turning into liquid in the sun is melting."},
          {"loai":"day","o":[{"vi":"Sô-cô-la ở thể rắn","en":"Chocolate in solid state"},{"vi":"Gặp nắng nên bay hơi","en":"Sun makes it evaporate"},{"vi":"Sô-cô-la thành thể lỏng","en":"Chocolate turns to liquid"},{"vi":"Vào tủ lạnh đông đặc","en":"Chilling makes it freeze"}],"alt":{"vi":"Dãy bốn ô: sô-cô-la ở thể rắn, gặp nắng nên bay hơi, sô-cô-la thành thể lỏng, vào tủ lạnh đông đặc.","en":"Four-box chain: solid chocolate, sun makes it evaporate, turns to liquid, chilling makes it freeze."}}),
        q("c6-st-apply-tt1", "c6-states", 1,
          {"vi":"Sau khi tắm nước ấm trong phòng tắm đóng kín cửa, mặt gương soi phủ một lớp mờ đục gồm rất nhiều giọt nước nhỏ li ti. Hiện tượng chuyển thể nào đã tạo ra lớp mờ đó?","en":"After a warm shower in a closed bathroom, the mirror becomes foggy with tiny water droplets. Which state change caused this fog?"},
          {"vi":"Sự ngưng tụ khi hơi nước gặp mặt gương mát hơn","en":"Condensation of vapour on the cooler mirror"},
          [{"vi":"Sự nóng chảy của lớp thuỷ tinh trên bề mặt gương","en":"Melting of the glass layer on the mirror surface","loi":{"vi":"Thuỷ tinh chỉ nóng chảy ở nhiệt độ cực cao, không thể chảy ra trong phòng tắm nước ấm.","en":"Glass melts only at extremely high temperatures, never in a warm bathroom."}},
            {"vi":"Sự đông đặc của nước bắn từ vòi sen lên mặt gương","en":"Freezing of shower water splashed onto the mirror","loi":{"vi":"Giọt nước bám trên gương lau được ngay, có phải nước đá không? Con nghĩ xem chúng từ đâu tới.","en":"The drops wipe off easily. Are they ice? Where did they come from?"}},
            {"vi":"Sự sôi của nước đọng sẵn trên bề mặt gương soi","en":"Boiling of water already resting on the mirror","loi":{"vi":"Gương chỉ hơi ấm, nước chưa thể sôi. Con nghĩ xem hơi nước trong phòng gặp gương thì ra sao.","en":"The mirror is only slightly warm, so water cannot boil. What happens when vapour meets the mirror?"}}],
          {"vi":"Hơi nước ấm trong phòng tắm chạm vào mặt gương mát hơn thì chuyển từ thể hơi sang thể lỏng, tạo thành các giọt nhỏ: đó là sự ngưng tụ.","en":"Warm water vapour touches the cooler mirror and turns from gas into tiny liquid droplets—condensation."}),
        q("c6-st-apply-tt2", "c6-states", 3,
          {"vi":"Biểu đồ cột ghi thời gian khô hoàn toàn của bốn chiếc khăn mặt ướt giống nhau phơi cùng lúc ở bốn chỗ khác nhau. Chiếc khăn nào có thể đã được trải rộng nơi nhiều nắng và thoáng gió nhất?","en":"The bar chart shows drying times for four identical wet towels hung at the same time in different spots. Which towel was likely spread flat in the sunniest, breeziest spot?"},
          {"vi":"Khăn A vì khô nhanh nhất, nước bay hơi nhanh nhất","en":"Towel A since it dried fastest by evaporation"},
          [{"vi":"Khăn D vì có thời gian phơi nắng lâu nhất trên biểu đồ","en":"Towel D since it took the longest time on the chart","loi":{"vi":"Mất nhiều giờ mới khô chứng tỏ nước bay hơi chậm, thường do nơi phơi râm mát, ít gió hoặc khăn bị gấp dày.","en":"Taking the longest time means slow evaporation, usually from shade, calm air, or folded fabric."}},
            {"vi":"Khăn C vì mất 5 giờ vừa đủ cho nước sôi hết","en":"Towel C since 5 hours is enough for water to boil","loi":{"vi":"Quần áo khô nhờ sự bay hơi ở nhiệt độ thường, không cần nước sôi tới 100 °C.","en":"Clothes dry by evaporation at everyday temperatures, without water ever reaching boiling point."}},
            {"vi":"Khăn B vì thời gian khô bằng một nửa của khăn D","en":"Towel B since its drying time is half of Towel D","loi":{"vi":"Khăn B vẫn khô chậm hơn một chiếc khăn khác trên biểu đồ; nơi nắng ấm và thoáng gió nhất giúp khô nhanh nhất.","en":"Towel B still took longer than another towel; the sunniest, breeziest spot dries the towel fastest."}}],
          {"vi":"Nắng ấm, thoáng gió và trải rộng mặt thoáng giúp nước bay hơi nhanh hơn. Khăn A khô chỉ sau 2 giờ, nhanh nhất nên ở chỗ nắng gió nhất.","en":"Warmth, wind, and wide surface area speed up evaporation. Towel A dried in just 2 h, fastest of all."},
          {"loai":"cot","donVi":{"vi":"giờ","en":"h"},"vach":1,"cot":[{"so":2,"nhan":{"vi":"Khăn A","en":"Towel A"}},{"so":4,"nhan":{"vi":"Khăn B","en":"Towel B"}},{"so":5,"nhan":{"vi":"Khăn C","en":"Towel C"}},{"so":8,"nhan":{"vi":"Khăn D","en":"Towel D"}}],"alt":{"vi":"Biểu đồ cột thời gian khô bốn chiếc khăn: khăn A 2 giờ, khăn B 4 giờ, khăn C 5 giờ, khăn D 8 giờ.","en":"Bar chart of drying times: Towel A 2 h, Towel B 4 h, Towel C 5 h, Towel D 8 h."}}),
        q("c6-ox-comp-tt1", "c6-oxygen-air", 0,
          {"vi":"Một thùng kín chứa 500 lít không khí thường, trong đó nitrogen chiếm khoảng 78% và oxygen khoảng 21% thể tích. Trong thùng có khoảng bao nhiêu lít nitrogen?","en":"A sealed tank holds 500 L of ordinary air, about 78% nitrogen and 21% oxygen by volume. About how many litres of nitrogen are in it?"},
          {"vi":"390 lít","en":"390 L"},
          [{"vi":"105 lít","en":"105 L","loi":{"vi":"Con xem lại tên hai khí trong đề: số này ứng với khí nào?","en":"Look again at the two gases in the question: which one does this number belong to?"}},
            {"vi":"78 lít","en":"78 L","loi":{"vi":"Nếu thùng chỉ có 100 lít không khí thì mới là số này. Thùng này có bao nhiêu lít?","en":"That would be right for 100 L of air. How much air is in this tank?"}},
            {"vi":"395 lít","en":"395 L","loi":{"vi":"Ngoài nitrogen và oxygen, không khí còn khoảng 1% khí khác. Con xem đã tính lẫn phần ấy chưa.","en":"Besides nitrogen and oxygen, air has about 1% other gases. Check whether you counted those too."}}],
          {"vi":"Nitrogen chiếm 78% thể tích không khí, nên trong 500 lít không khí có 500 · 78 : 100 = 390 lít nitrogen.","en":"Nitrogen makes up 78% of air by volume, so 500 L of air contains 500 · 78 : 100 = 390 L of nitrogen."}),
        q("c6-ox-comp-tt2", "c6-oxygen-air", 2,
          {"vi":"Nam nói: “Ngoài nitrogen và oxygen, các khí khác chỉ chiếm khoảng 1% không khí nên chẳng có ích gì.” Điều nào cho thấy Nam sai?","en":"Nam says, “Besides nitrogen and oxygen, the other gases are only about 1% of air, so they are useless.” What shows Nam is wrong?"},
          {"vi":"Trong 1% ấy có carbon dioxide mà cây cần để quang hợp","en":"That 1% includes carbon dioxide, which plants need for photosynthesis"},
          [{"vi":"Phần 1% đó chính là toàn bộ lượng oxygen để con người thở","en":"That 1% is all the oxygen people need for breathing","loi":{"vi":"Con nhớ lại oxygen chiếm khoảng bao nhiêu phần không khí.","en":"Recall about how much of the air is oxygen."}},
            {"vi":"Trong 1% ấy có nitrogen giúp cây có chất bón","en":"That 1% includes nitrogen, which helps feed plants","loi":{"vi":"Con nhớ lại nitrogen chiếm bao nhiêu phần không khí.","en":"Recall how much of the air is nitrogen."}},
            {"vi":"Trong 1% ấy có khói bụi giúp che nắng","en":"That 1% includes smoke that blocks the sun","loi":{"vi":"Khói bụi làm bẩn không khí, không phải thứ có ích. Con nghĩ xem cây cần khí nào.","en":"Smoke pollutes the air, it is not useful. Which gas do plants need?"}}],
          {"vi":"Phần nhỏ ấy có carbon dioxide cần cho cây quang hợp, và hơi nước tạo ra mây, mưa. Ít nhưng vẫn quan trọng.","en":"That small part includes carbon dioxide, needed for photosynthesis, and water vapour, which makes clouds and rain. Small but important."}),
        q("c6-ox-role-tt1", "c6-oxygen-air", 2,
          {"vi":"Dầu trong chảo bốc cháy. Người lớn tắt bếp rồi đậy kín bằng nắp kim loại, lửa tắt. Vì sao đậy nắp thì lửa tắt?","en":"Oil in a pan catches fire. An adult turns off the stove and covers the pan with a metal lid, and the fire goes out. Why does the lid work?"},
          {"vi":"Không khí mới không vào được, lửa thiếu oxygen","en":"Fresh air cannot get in, so the fire lacks oxygen"},
          [{"vi":"Nắp kim loại lạnh làm dầu nguội ngay","en":"The cold metal lid cools the oil at once","loi":{"vi":"Dầu trong chảo còn nóng rất lâu nên chưa được mở nắp. Con nghĩ xem lửa cần thứ gì ở bên ngoài.","en":"The oil stays hot for a long time, so the lid must stay on. What does fire need from outside?"}},
            {"vi":"Nắp giữ nitrogen lại, nitrogen dập lửa","en":"The lid traps nitrogen, which puts out fire","loi":{"vi":"Lúc dầu đang cháy, quanh chảo cũng đầy nitrogen rồi. Con nghĩ xem đậy nắp thì khí nào hết dần.","en":"Nitrogen was already all around the burning pan. Which gas runs out under the lid?"}},
            {"vi":"Lửa bị nắp đè xuống nên tắt","en":"The lid presses the flame down","loi":{"vi":"Nếu nắp đè nhưng hở nhiều khe thì lửa vẫn cháy. Con nhớ lại cây nến bị úp cốc.","en":"If the lid pressed down but left big gaps, the fire would keep burning. Recall the candle under a glass."}}],
          {"vi":"Sự cháy cần oxygen. Đậy kín thì oxygen dưới nắp hết dần mà không khí mới không vào được, nên lửa tắt. Việc này chỉ người lớn làm; con ra xa và gọi người lớn.","en":"Burning needs oxygen. Under a tight lid the oxygen runs low and no fresh air gets in, so the fire goes out. Only adults do this; you should move away and call one."}),
        q("c6-ox-role-tt2", "c6-oxygen-air", 0,
          {"vi":"Có hai bình kín chứa khí không màu: bình 1 làm tàn đóm đỏ bùng cháy, bình 2 làm tắt que diêm đang cháy. Chỉ với thử nghiệm đó, đã kết luận được bình 2 là khí nitrogen chưa?","en":"Two sealed jars hold colourless gases: Jar 1 relights a glowing splint, Jar 2 extinguishes a burning match. From this test alone, can we confirm Jar 2 is nitrogen?"},
          {"vi":"Chưa được vì thiếu phép thử phân biệt với carbon dioxide","en":"Not yet without a test against carbon dioxide"},
          [{"vi":"Kết luận được ngay vì chỉ có nitrogen làm tắt lửa","en":"Yes because only nitrogen puts out a burning flame","loi":{"vi":"Con nhớ lại còn khí nào khác cũng làm tắt lửa.","en":"Recall which other gas also puts out a flame."}},
            {"vi":"Chưa được vì cần cân xem bình 2 nặng hơn bình 1 không","en":"Not yet because we must weigh Jar 2 against Jar 1","loi":{"vi":"Khối lượng cả bình còn tuỳ vỏ bình và lượng khí. Con nghĩ xem còn khí nào cũng làm tắt lửa, và thử nó bằng gì.","en":"The weight also depends on the jar and the amount of gas. Which other gas puts out a flame, and how do you test for it?"}},
            {"vi":"Kết luận được ngay vì bình 1 đã chắc chắn là khí oxygen","en":"Yes because Jar 1 is already proven to be oxygen","loi":{"vi":"Biết bình 1 rồi thì bình 2 còn có thể là những khí nào?","en":"Knowing Jar 1, which gases could Jar 2 still be?"}}],
          {"vi":"Nitrogen và carbon dioxide đều không màu và làm tắt lửa. Cần thử thêm bằng nước vôi trong (carbon dioxide làm đục) mới kết luận được.","en":"Both nitrogen and carbon dioxide are colourless and extinguish fire. A limewater test is needed to tell them apart."}),
        q("c6-ox-apply-tt1", "c6-oxygen-air", 3,
          {"vi":"Biểu đồ cột ghi mức bụi mịn giả sử đo cùng một giờ sáng tại bốn nơi quanh thành phố. Khi đi qua nơi nào cần đeo khẩu trang lọc bụi ôm kín mũi miệng nhất?","en":"The bar chart shows hypothetical dust levels measured at four city spots one morning. Passing which spot most requires a snug dust-filtering mask?"},
          {"vi":"Công trường vì mức bụi đo được cao nhất","en":"Work site because its dust level is highest"},
          [{"vi":"Công viên vì nhiều cây xanh dễ giữ bụi lại","en":"Park because trees trap dust near the ground","loi":{"vi":"Cây xanh giúp lọc không khí và trên biểu đồ công viên có mức bụi thấp nhất trong bốn nơi.","en":"Trees help clean the air, and the park actually has the lowest dust level on the chart."}},
            {"vi":"Khu ở vì mức bụi gấp đôi mức ở công viên","en":"Homes because dust there is double the park","loi":{"vi":"Mức bụi 40 vẫn thấp hơn nhiều so với hai địa điểm còn lại trên biểu đồ.","en":"A level of 40 is still much lower than two other locations shown on the chart."}},
            {"vi":"Ngã tư vì xe cộ chạy qua làm mất hết oxygen","en":"Junction because traffic removes all the oxygen","loi":{"vi":"Xe cộ thải nhiều khói bụi nhưng trên biểu đồ vẫn còn một nơi có mức bụi cao hơn ngã tư.","en":"Traffic adds smoke and dust, yet another site on the chart has an even higher dust reading."}}],
          {"vi":"Trên biểu đồ, công trường có mức bụi cao nhất (90), dễ gây hại đường hô hấp nên cần đeo khẩu trang lọc bụi ôm kín mũi miệng nhất.","en":"On the chart, the work site has the highest dust level (90), posing the greatest breathing risk."},
          {"loai":"cot","donVi":{"vi":"mức","en":"idx"},"vach":10,"cot":[{"so":20,"nhan":{"vi":"Công viên","en":"Park"}},{"so":40,"nhan":{"vi":"Khu ở","en":"Homes"}},{"so":80,"nhan":{"vi":"Ngã tư","en":"Junction"}},{"so":90,"nhan":{"vi":"Công trường","en":"Work site"}}],"alt":{"vi":"Biểu đồ cột mức bụi bốn nơi: công viên 20, khu ở 40, ngã tư 80, công trường 90.","en":"Bar chart of dust levels: park 20, homes 40, junction 80, work site 90."}}),
        q("c6-ox-apply-tt2", "c6-oxygen-air", 1,
          {"vi":"Sau buổi dọn vệ sinh sân trường có nhiều lá cây khô và chai nhựa rỗng. Cách xử lí nào vừa an toàn vừa giúp bảo vệ bầu không khí sạch?","en":"After cleaning the schoolyard, there are piles of dry leaves and empty plastic bottles. Which disposal method is both safe and protects clean air?"},
          {"vi":"Ủ lá khô làm phân bón và gom chai nhựa đi tái chế","en":"Compost dry leaves and collect plastic to recycle"},
          [{"vi":"Gom lá khô và chai nhựa ra góc sân đốt sạch cho gọn","en":"Pile leaves and plastic in a corner and burn them","loi":{"vi":"Đốt nhựa và lá khô thải ra rất nhiều khói bụi, khí độc gây ô nhiễm không khí và nguy cơ cháy lan nguy hiểm.","en":"Burning plastic and leaves releases toxic smoke that pollutes air and creates a dangerous fire hazard."}},
            {"vi":"Chỉ đốt lá khô còn chai nhựa thì chôn sâu dưới gốc cây","en":"Burn only dry leaves and bury plastic under trees","loi":{"vi":"Đốt lá vẫn sinh nhiều khói bụi làm bẩn không khí, còn chai nhựa chôn dưới đất rất lâu phân huỷ.","en":"Burning leaves still pollutes the air with smoke, and buried plastic takes centuries to break down."}},
            {"vi":"Đổ lẫn cả lá khô và chai nhựa vào cùng một thùng rác","en":"Dump both dry leaves and plastic into one rubbish bin","loi":{"vi":"Không phân loại làm mất cơ hội ủ phân hữu cơ và tái chế nhựa, tăng lượng rác thải ra môi trường.","en":"Mixing them prevents composting leaves and recycling plastic, increasing environmental waste."}}],
          {"vi":"Không đốt lá và nhựa để tránh khói độc, ô nhiễm không khí và cháy nổ; ủ lá làm phân bón và gom chai nhựa tái chế là cách an toàn, bền vững.","en":"Avoid burning to prevent toxic smoke and fire hazards; composting leaves and recycling bottles keeps air clean."})
      ]
    },
    {
      id: "hoahoc6-ud-vat-lieu-tach", title: {"vi":"Hoá học 6 · Vật liệu, thức ăn, tách chất trong đời thực","en":"Chemistry 6 · Materials, food and separating in real life"}, goal: GOAL,
      levels: [
        lv("c6-mt-materials", "Tính chất và cách dùng vật liệu", "Properties and uses of materials"),
        lv("c6-mt-raw", "Nguyên liệu và khai thác bền vững", "Raw materials and sustainable use"),
        lv("c6-ff-fuels", "Nhiên liệu và dùng an toàn, tiết kiệm", "Fuels and using them safely"),
        lv("c6-ff-food", "Lương thực, thực phẩm và các nhóm chất", "Staple foods and nutrient groups"),
        lv("c6-mx-kinds", "Chất tinh khiết, dung dịch, huyền phù, nhũ tương", "Pure substances, solutions, suspensions, emulsions"),
        lv("c6-mx-dissolve", "Sự hoà tan và yếu tố ảnh hưởng", "Dissolving and what affects it"),
        lv("c6-sp-choose", "Chọn cách tách theo tính chất", "Choosing a separation method"),
        lv("c6-sp-methods", "Lọc, cô cạn, chiết trong thực tế", "Filtering, evaporating and decanting in real life")
      ],
      questions: [
        q("c6-mt-materials-tt1", "c6-materials", 1,
          {"vi":"Bảng so sánh bốn vật liệu làm mái che sân phơi. Muốn mái che vừa chắn mưa, vừa lấy được ánh nắng xuống sân mà ít bị vỡ khi gió mạnh, nên chọn loại nào?","en":"The table compares four roof materials for a drying yard. To block rain, let sunlight through, and resist breaking in strong wind, which material fits best?"},
          {"vi":"Nhựa dày vì lấy sáng tốt và chịu va đập khá bền","en":"Polycarb since it lets light in and resists impacts"},
          [{"vi":"Thuỷ tinh vì cho ánh nắng xuyên qua tốt nhất","en":"Glass since it transmits the most sunlight through","loi":{"vi":"Thuỷ tinh lấy sáng tốt nhưng rất dễ vỡ khi gặp gió mạnh hay vật rơi, gây nguy hiểm bên dưới.","en":"Glass lets light through well but shatters easily in strong wind or falling objects."}},
            {"vi":"Tôn thép vì có độ bền chịu va đập cao nhất","en":"Steel since it has the highest impact resistance","loi":{"vi":"Tôn thép rất bền nhưng chắn kín ánh sáng, không đáp ứng yêu cầu lấy nắng cho sân phơi.","en":"Steel is very tough but blocks all sunlight, failing the drying yard's light requirement."}},
            {"vi":"Gỗ ván vì bền và giúp giữ ấm cho sân phơi","en":"Wood since it is strong and keeps the yard warm","loi":{"vi":"Gỗ ván không cho ánh sáng truyền qua và để ngoài mưa nắng lâu ngày còn dễ mục hỏng.","en":"Wood blocks sunlight and rots quickly when exposed to rain and sun outdoors."}}],
          {"vi":"Cần cân nhắc cả hai tính chất: lấy sáng và bền ít vỡ. Nhựa dày (tấm lợp lấy sáng) đáp ứng cả hai yêu cầu này.","en":"We need both light transmission and impact resistance. Thick clear plastic meets both requirements."},
          {"loai":"bang","cot":[{"vi":"Vật liệu","en":"Material"},{"vi":"Lấy sáng","en":"Light"},{"vi":"Chịu va","en":"Toughness"}],"hang":[[{"vi":"Thuỷ tinh","en":"Glass"},{"vi":"Rất tốt","en":"Very high"},{"vi":"Dễ vỡ","en":"Fragile"}],[{"vi":"Tôn thép","en":"Steel"},{"vi":"Không","en":"None"},{"vi":"Rất bền","en":"Very high"}],[{"vi":"Nhựa dày","en":"Polycarb"},{"vi":"Tốt","en":"Good"},{"vi":"Khá bền","en":"Strong"}],[{"vi":"Gỗ ván","en":"Wood"},{"vi":"Không","en":"None"},{"vi":"Khá bền","en":"Strong"}]],"alt":{"vi":"Bảng tính chất bốn vật liệu làm mái che: thuỷ tinh lấy sáng rất tốt nhưng dễ vỡ, tôn thép và gỗ không lấy sáng, nhựa dày lấy sáng tốt và khá bền.","en":"Table of four roof materials: glass lets light through but is fragile, steel and wood block light, thick plastic lets light through and is strong."}}),
        q("c6-mt-materials-tt2", "c6-materials", 3,
          {"vi":"Quai đeo của chiếc cặp sách thường may bằng vải dù chắc và lót thêm lớp mút cao su mềm, thay vì làm bằng sợi dây thép cứng. Vì sao cách chọn vật liệu này hợp lí?","en":"School backpack straps are sewn from strong woven fabric with soft foam rubber padding instead of stiff steel wire. Why is this choice sensible?"},
          {"vi":"Vải chắc chịu lực và lớp mút đàn hồi giúp đeo êm vai","en":"Strong fabric holds weight while elastic foam cushions shoulders"},
          [{"vi":"Vì dây thép cứng không đủ sức giữ được quyển sách nặng","en":"Because steel wire is too weak to hold heavy books","loi":{"vi":"Thép rất chắc, chịu lực tốt nhưng quá cứng và sắc cạnh nên sẽ gây đau vai khi đeo cặp.","en":"Steel is very strong, yet its stiffness and thin edge would press painfully into shoulders."}},
            {"vi":"Vì vải dù và mút cao su dẫn điện tốt hơn dây thép","en":"Because woven fabric and rubber conduct electricity better","loi":{"vi":"Vải và cao su là vật liệu cách điện; lí do chọn chúng cho quai cặp là độ mềm, nhẹ và đàn hồi.","en":"Fabric and rubber are insulators; they are chosen for straps because they are light, soft, and elastic."}},
            {"vi":"Vì thép không thể uốn cong theo vai","en":"Because steel cannot be bent to fit a shoulder","loi":{"vi":"Sợi thép mảnh vẫn uốn cong được. Con nghĩ xem khi đeo cặp nặng, vai cảm thấy thế nào.","en":"Thin steel wire can be bent. How would your shoulder feel under a heavy bag?"}}],
          {"vi":"Chọn vật liệu phải hợp công dụng của đồ vật: quai cặp cần bền chắc để giữ sách nặng, đồng thời nhẹ và có tính đàn hồi để êm vai.","en":"Materials must match the object's use: straps need strength to hold books plus lightness and elasticity for comfort."}),
        q("c6-mt-raw-tt1", "c6-materials", 0,
          {"vi":"Mai vẽ sơ đồ quá trình làm ra khung xe đạp từ tự nhiên đến sản phẩm như dãy bên dưới. Mai đã sắp xếp sai ở đâu?","en":"Mai drew a flowchart from natural resources to a bicycle frame below. Where did Mai make a mistake?"},
          {"vi":"Đặt vật liệu thép tấm trước nguyên liệu quặng sắt","en":"Putting steel sheets before raw iron ore"},
          [{"vi":"Dùng quặng sắt làm nguyên liệu ban đầu để luyện thép","en":"Using iron ore as the raw material for steel","loi":{"vi":"Quặng sắt chính là nguyên liệu tự nhiên dùng để luyện thành sắt, thép.","en":"Iron ore is indeed the natural raw material processed to make steel."}},
            {"vi":"Chế tạo khung kim loại trước khi lắp thành xe đạp","en":"Shaping the metal frame before assembling the bike","loi":{"vi":"Vật liệu thép được tạo hình thành các bộ phận như khung xe rồi mới lắp ráp thành sản phẩm hoàn chỉnh.","en":"Steel is shaped into parts like the frame before the complete bicycle is assembled."}},
            {"vi":"Xếp chiếc xe đạp hoàn chỉnh ở cuối dãy chế biến","en":"Placing the finished bicycle at the end of the chain","loi":{"vi":"Xe đạp đúng là thứ làm ra sau cùng. Con xem thứ nào lấy từ lòng đất, thứ nào ra từ nhà máy.","en":"The bicycle is indeed made last. Which thing comes from the ground, and which from a factory?"}}],
          {"vi":"Quặng sắt là nguyên liệu lấy từ tự nhiên, qua nhà máy mới luyện ra vật liệu thép tấm; phải xếp khai thác quặng sắt trước thép tấm.","en":"Iron ore is the natural raw material processed into steel sheets, so mining ore must come before steel sheets."},
          {"loai":"day","o":[{"vi":"Thép tấm từ nhà máy","en":"Steel sheets from plant"},{"vi":"Khai thác quặng sắt","en":"Mine iron ore from earth"},{"vi":"Chế tạo khung kim loại","en":"Shape the metal frame"},{"vi":"Lắp ráp xe đạp mới","en":"Assemble new bicycle"}],"alt":{"vi":"Dãy bốn ô: thép tấm từ nhà máy, khai thác quặng sắt, chế tạo khung kim loại, lắp ráp xe đạp mới.","en":"Four-box chain: steel sheets from plant, mine iron ore, shape metal frame, assemble new bicycle."}}),
        q("c6-mt-raw-tt2", "c6-materials", 2,
          {"vi":"Biểu đồ cột ghi khối lượng chai nhựa dùng một lần của một trường gom được mỗi tháng sau khi học sinh mang bình nước cá nhân (số giả sử). Từ tháng 1 đến tháng 4, lượng chai nhựa giảm bao nhiêu ki-lô-gam?","en":"The bar chart shows monthly single-use plastic bottle mass collected at a school after students brought reusable bottles (hypothetical). How many kg did it drop from Month 1 to Month 4?"},
          {"vi":"25 kg","en":"25 kg"},
          [{"vi":"15 kg","en":"15 kg","loi":{"vi":"Đó là lượng chai nhựa thu gom được trong tháng 4, chưa phải phần đã giảm đi so với tháng 1.","en":"That is Month 4's collected mass, not the reduction compared with Month 1."}},
            {"vi":"10 kg","en":"10 kg","loi":{"vi":"Đó chỉ là mức giảm giữa tháng 1 với tháng 2 hoặc tháng 3 với tháng 4, chưa xét suốt từ tháng 1 đến tháng 4.","en":"That is only a one-month drop, not the total reduction from Month 1 to Month 4."}},
            {"vi":"55 kg","en":"55 kg","loi":{"vi":"Lượng giảm đi không thể lớn hơn lượng chai nhựa ban đầu ở tháng 1.","en":"The reduction cannot be larger than the starting amount in Month 1."}}],
          {"vi":"Tháng 1 gom 40 kg, tháng 4 còn 15 kg. Lượng chai nhựa dùng một lần đã giảm 40 − 15 = 25 kg nhờ thói quen giảm dùng (3R).","en":"Month 1 had 40 kg and Month 4 had 15 kg, a reduction of 40 − 15 = 25 kg through the Reduce habit (3R)."},
          {"loai":"cot","donVi":{"vi":"kg","en":"kg"},"vach":5,"cot":[{"so":40,"nhan":{"vi":"Tháng 1","en":"Month 1"}},{"so":30,"nhan":{"vi":"Tháng 2","en":"Month 2"}},{"so":25,"nhan":{"vi":"Tháng 3","en":"Month 3"}},{"so":15,"nhan":{"vi":"Tháng 4","en":"Month 4"}}],"alt":{"vi":"Biểu đồ cột lượng chai nhựa thải ra: tháng 1 là 40 kg, tháng 2 là 30 kg, tháng 3 là 25 kg, tháng 4 là 15 kg.","en":"Bar chart of plastic bottle waste: Month 1 is 40 kg, Month 2 is 30 kg, Month 3 is 25 kg, Month 4 is 15 kg."}}),
        q("c6-ff-fuels-tt1", "c6-fuels-food", 2,
          {"vi":"Bước vào bếp nghe mùi khí gas nồng nặc, Tân xử lí theo dãy việc bên dưới. Tân đã làm sai ở đâu?","en":"Smelling a strong gas leak in the kitchen, Tan followed the steps below. Where did Tan go wrong?"},
          {"vi":"Bật quạt điện dễ phát tia lửa điện gây cháy nổ khí gas","en":"Turning on a fan can spark and ignite leaking gas"},
          [{"vi":"Mở rộng cửa sổ cho khí gas thoát bớt ra ngoài trời","en":"Opening windows wide to let leaking gas escape outside","loi":{"vi":"Mở cửa giúp không khí lưu thông và làm loãng nồng độ khí gas, đây là việc làm đúng.","en":"Opening windows ventilates the room and lowers gas concentration, which is the right action."}},
            {"vi":"Đi nhanh ra khỏi khu vực có mùi gas tới nơi thoáng khí","en":"Leaving the gas-filled area quickly for fresh air","loi":{"vi":"Rời khỏi phòng ngay giúp tránh hít phải khí gas và giữ an toàn nếu xảy ra sự cố.","en":"Getting outdoors right away prevents breathing gas and keeps you safe from danger."}},
            {"vi":"Gọi báo ngay cho người lớn tới kiểm tra và khoá van gas","en":"Calling an adult right away to check and shut the valve","loi":{"vi":"Báo người lớn ngay lập tức là quy tắc an toàn bắt buộc khi phát hiện rò rỉ gas.","en":"Alerting an adult immediately is a mandatory safety rule whenever gas leaks."}}],
          {"vi":"Khi ngửi thấy mùi gas tuyệt đối không bật tắt công tắc đèn hay quạt vì tia lửa điện có thể kích nổ khí gas; hãy mở cửa, ra ngoài và báo người lớn.","en":"Never flip light or fan switches near a gas leak because electrical sparks can trigger an explosion; open doors, go outside, and tell an adult."},
          {"loai":"day","o":[{"vi":"Bật quạt điện hút mùi","en":"Turn on electric fan"},{"vi":"Mở rộng các cửa sổ bếp","en":"Open kitchen windows wide"},{"vi":"Đi nhanh ra ngoài trời","en":"Walk quickly outdoors"},{"vi":"Gọi báo ngay cho người lớn","en":"Alert an adult right away"}],"alt":{"vi":"Dãy bốn việc khi ngửi mùi gas: bật quạt điện hút mùi, mở rộng cửa sổ bếp, đi nhanh ra ngoài trời, gọi báo ngay cho người lớn.","en":"Four steps on smelling gas: turn on electric fan, open kitchen windows, go outdoors quickly, alert an adult."}}),
        q("c6-ff-fuels-tt2", "c6-fuels-food", 0,
          {"vi":"Bảng liệt kê bốn loại nhiên liệu quen thuộc kèm thể và nguồn gốc. Loại nào là nhiên liệu hoá thạch ở thể lỏng?","en":"The table lists four common fuels with their state and origin. Which one is a liquid fossil fuel?"},
          {"vi":"Dầu hoả vì ở thể lỏng và chế biến từ dầu mỏ","en":"Kerosene since it is liquid from crude oil"},
          [{"vi":"Than đá vì khai thác từ các mỏ sâu trong lòng đất","en":"Coal since it is mined deep underground","loi":{"vi":"Than đá đúng là nhiên liệu hoá thạch nhưng ở thể rắn, không phải thể lỏng.","en":"Coal is indeed a fossil fuel, but it is a solid rather than a liquid."}},
            {"vi":"Khí gas vì có nguồn gốc từ các mỏ khí tự nhiên","en":"Gas since it comes from underground gas wells","loi":{"vi":"Khí gas là nhiên liệu hoá thạch nhưng tồn tại ở thể khí ở điều kiện thường.","en":"Natural gas is a fossil fuel, but it is a gas rather than a liquid."}},
            {"vi":"Củi khô vì cháy toả nhiều nhiệt khi đun nấu","en":"Firewood since it releases strong heat when burned","loi":{"vi":"Củi khô ở thể rắn và lấy từ cây gỗ trồng lại được, không phải nhiên liệu hoá thạch thể lỏng.","en":"Firewood is solid and comes from regrown trees, not a liquid fossil fuel."}}],
          {"vi":"Than đá, dầu mỏ và khí thiên nhiên là nhiên liệu hoá thạch. Trong bảng, dầu hoả chế biến từ dầu mỏ và ở thể lỏng.","en":"Coal, crude oil, and natural gas are fossil fuels. In the table, kerosene comes from crude oil and is liquid."},
          {"loai":"bang","cot":[{"vi":"Loại","en":"Fuel"},{"vi":"Thể","en":"State"},{"vi":"Nguồn","en":"Origin"}],"hang":[[{"vi":"Than đá","en":"Coal"},{"vi":"Rắn","en":"Solid"},{"vi":"Mỏ sâu","en":"Mine"}],[{"vi":"Dầu hoả","en":"Kerosene"},{"vi":"Lỏng","en":"Liquid"},{"vi":"Dầu mỏ","en":"Crude oil"}],[{"vi":"Củi khô","en":"Firewood"},{"vi":"Rắn","en":"Solid"},{"vi":"Cây gỗ","en":"Trees"}],[{"vi":"Khí gas","en":"Gas"},{"vi":"Khí","en":"Gas"},{"vi":"Mỏ khí","en":"Gas well"}]],"alt":{"vi":"Bảng bốn nhiên liệu: than đá rắn từ mỏ sâu, dầu hoả lỏng từ dầu mỏ, củi khô rắn từ cây gỗ, khí gas khí từ mỏ khí.","en":"Table of four fuels: solid coal from mines, liquid kerosene from crude oil, solid firewood from trees, gas from gas wells."}}),
        q("c6-ff-food-tt1", "c6-fuels-food", 3,
          {"vi":"Hai món cùng khối lượng 100 g. Theo bảng (số giả sử), món nào cho cơ thể nhiều năng lượng dự trữ dạng chất béo hơn, và món nào giúp xây dựng cơ thể nhiều hơn?","en":"Compare 100 g of each food. From the table (made-up numbers), which gives more fat for energy stores, and which gives more to build the body?"},
          {"vi":"Lạc cho nhiều chất béo hơn, cá xây dựng cơ thể nhiều hơn","en":"Peanuts give more fat, fish builds the body more"},
          [{"vi":"Lạc hơn cá ở cả hai điều","en":"Peanuts give more of both","loi":{"vi":"Con dò riêng từng cột của bảng, rồi nhớ lại nhóm chất nào giúp xây dựng cơ thể.","en":"Check each column on its own, then recall which nutrient builds the body."}},
            {"vi":"Cá hơn lạc ở cả hai điều","en":"Fish gives more of both","loi":{"vi":"Con dò riêng từng cột của bảng và xem lại lipid còn gọi là gì.","en":"Check each column on its own and recall another name for lipid."}},
            {"vi":"Cá cho nhiều chất béo hơn, lạc xây dựng cơ thể nhiều hơn","en":"Fish gives more fat, peanuts build the body more","loi":{"vi":"Con nhớ lại protein và lipid mỗi nhóm có ích gì, rồi mới đọc số.","en":"Recall what protein and lipid each do, then read the numbers."}}],
          {"vi":"Lipid là chất béo: lạc 45 g, cá 5 g. Protein giúp xây dựng cơ thể: cá 30 g, lạc 25 g.","en":"Lipid is fat: peanuts 45 g, fish 5 g. Protein builds the body: fish 30 g, peanuts 25 g."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Food"},{"vi":"Protein","en":"Protein"},{"vi":"Lipid","en":"Lipid"}],"hang":[[{"vi":"Cá khô","en":"Dried fish"},{"vi":"30 g","en":"30 g"},{"vi":"5 g","en":"5 g"}],[{"vi":"Lạc","en":"Peanuts"},{"vi":"25 g","en":"25 g"},{"vi":"45 g","en":"45 g"}]],"alt":{"vi":"Bảng ba cột: cá khô có 30 g protein, 5 g lipid; lạc có 25 g protein, 45 g lipid.","en":"Three-column table: dried fish has 30 g protein and 5 g lipid; peanuts have 25 g protein and 45 g lipid."}}),
        q("c6-ff-food-tt2", "c6-fuels-food", 1,
          {"vi":"Nồi thịt kho nấu từ sáng sớm bị để quên trên bàn bếp suốt 6 giờ giữa trưa hè nóng bức; ngửi thử vẫn chưa thấy mùi chua. Cách xử lí nào an toàn nhất?","en":"A pot of braised pork cooked early in the morning sat on the kitchen counter for 6 hours on a hot summer day, though it does not smell sour. What is safest?"},
          {"vi":"Bỏ đi không ăn vì đồ ăn để lâu trời nóng dễ hỏng","en":"Discard it since food left in heat spoils easily"},
          [{"vi":"Đun sôi kĩ lại rồi ăn bình thường vì chưa có mùi chua","en":"Boil it well and eat since it does not smell sour","loi":{"vi":"Vi khuẩn và độc tố sinh sôi trong đồ ăn để lâu trời nóng dù chưa có mùi chua, đun lại vẫn có nguy cơ ngộ độc.","en":"Bacteria and toxins grow rapidly in food left out in heat without smelling sour, and reheating may not make it safe."}},
            {"vi":"Cất ngay vào tủ lạnh để chiều tối lấy ra ăn tiếp","en":"Put it in the fridge now to eat later at dinner","loi":{"vi":"Tủ lạnh chỉ làm chậm vi khuẩn phát triển lúc đồ ăn còn mới, không thể khôi phục thức ăn đã để ngoài nóng quá lâu.","en":"Refrigeration only slows spoilage on fresh food; it cannot make food left out in heat for 6 hours safe again."}},
            {"vi":"Nếm thử một miếng nhỏ xem có bị đau bụng không","en":"Taste a small piece to see if it upsets your stomach","loi":{"vi":"Không nên nếm thử đồ ăn nghi ngờ đã hỏng vì chỉ một lượng nhỏ thức ăn nhiễm khuẩn cũng có thể gây ngộ độc thực phẩm.","en":"Never taste-test questionable food; even a small bite of spoiled food can cause food poisoning."}}],
          {"vi":"Thức ăn chín để quá lâu ngoài trời nóng ẩm dễ bị vi khuẩn phát triển và sinh độc tố dù chưa có mùi lạ, nên cần bỏ đi để bảo đảm an toàn.","en":"Cooked food left out for hours in hot weather can harbour bacteria and toxins even without odour, so discard it for safety."}),
        q("c6-mx-kinds-tt1", "c6-mixtures", 1,
          {"vi":"Bảng ghi kết quả quan sát ba cốc hỗn hợp trong bếp khi vừa khuấy đều và sau khi để yên 15 phút. Cốc nào là nhũ tương?","en":"The table records observations of three kitchen mixtures right after stirring and after sitting still for 15 minutes. Which cup is an emulsion?"},
          {"vi":"Cốc C vì gồm các giọt chất lỏng lơ lửng rồi tách lớp","en":"Cup C since liquid droplets suspend then separate"},
          [{"vi":"Cốc A vì hỗn hợp đồng nhất và giữ nguyên độ trong suốt","en":"Cup A since it stays uniform and completely clear","loi":{"vi":"Hỗn hợp đồng nhất, trong đều và không lắng hay tách lớp là dung dịch, không phải nhũ tương.","en":"A uniform, clear mixture that never settles or separates is a solution, not an emulsion."}},
            {"vi":"Cốc B vì có các hạt rắn lơ lửng rồi lắng xuống đáy","en":"Cup B since solid bits suspend then sink down","loi":{"vi":"Hỗn hợp có các hạt chất rắn nhỏ lơ lửng trong chất lỏng là huyền phù, không phải nhũ tương.","en":"A mixture of tiny solid particles suspended in a liquid is a suspension, not an emulsion."}},
            {"vi":"Cả cốc B và cốc C vì đều không giữ nguyên như lúc khuấy","en":"Both B and C since neither stays as it was when stirred","loi":{"vi":"Con xem trong mỗi cốc, thứ lơ lửng là hạt rắn hay giọt lỏng.","en":"In each cup, are the floating bits solid grains or liquid drops?"}}],
          {"vi":"Nhũ tương là hỗn hợp gồm các giọt chất lỏng này lơ lửng trong chất lỏng khác (như dầu giấm) và có thể tách lớp khi để yên, ứng với Cốc C.","en":"An emulsion consists of tiny droplets of one liquid suspended in another and can separate into layers, matching Cup C."},
          {"loai":"bang","cot":[{"vi":"Cốc","en":"Cup"},{"vi":"Lúc khuấy","en":"Stirred"},{"vi":"Để yên","en":"Settled"}],"hang":[[{"vi":"Cốc A","en":"Cup A"},{"vi":"Trong đều","en":"Clear"},{"vi":"Vẫn trong","en":"Clear"}],[{"vi":"Cốc B","en":"Cup B"},{"vi":"Hạt rắn","en":"Solid bit"},{"vi":"Lắng đáy","en":"Sinks"}],[{"vi":"Cốc C","en":"Cup C"},{"vi":"Giọt lỏng","en":"Droplets"},{"vi":"Tách lớp","en":"Two layer"}]],"alt":{"vi":"Bảng ba cốc hỗn hợp: cốc A trong đều vẫn trong, cốc B có hạt rắn lắng đáy, cốc C có giọt lỏng tách lớp.","en":"Table of three cups: Cup A stays clear, Cup B has solid bits that sink, Cup C has liquid droplets separating into layers."}}),
        q("c6-mx-kinds-tt2", "c6-mixtures", 3,
          {"vi":"Nhìn cốc nước muối pha loãng trong vắt không có chút cặn nào, Quân nói: \"Nước trong suốt thế này chắc chắn là nước tinh khiết.\" Quân hiểu sai ở đâu?","en":"Seeing a crystal-clear cup of salt water with no sediment, Quan says: 'Water this clear must be pure water.' Where is Quan wrong?"},
          {"vi":"Dung dịch muối cũng trong suốt nhưng là hỗn hợp hai chất","en":"A salt solution is also clear yet mixes two substances"},
          [{"vi":"Nước tinh khiết luôn phải hơi đục chứ không trong suốt","en":"Pure water is always slightly cloudy instead of clear","loi":{"vi":"Nước tinh khiết đúng là trong suốt, nhưng không phải chất lỏng nào trong suốt cũng chỉ chứa một chất.","en":"Pure water is clear, yet not every clear liquid contains only a single substance."}},
            {"vi":"Muối ăn khi tan vào nước đã biến mất hoàn toàn khỏi cốc","en":"Dissolved salt vanishes completely from the cup of water","loi":{"vi":"Muối tan không biến mất mà tách thành các hạt cực nhỏ phân bố đều trong nước nên mắt không thấy.","en":"Dissolved salt does not disappear; it splits into tiny invisible particles spread evenly in water."}},
            {"vi":"Nước muối pha loãng là một huyền phù chưa kịp lắng xuống","en":"Dilute salt water is a suspension that has not settled yet","loi":{"vi":"Muối tan hoàn toàn tạo dung dịch đồng nhất, để yên bao lâu cũng không lắng hạt muối xuống đáy.","en":"Salt dissolves fully into a uniform solution and will not settle out on standing."}}],
          {"vi":"Chất tan như muối hay đường khi tan hết tạo dung dịch trong suốt nhưng vẫn là hỗn hợp hai chất; trong suốt không đủ kết luận là chất tinh khiết.","en":"Dissolved salt forms a clear solution that is still a mixture of two substances; clarity alone does not mean purity."}),
        q("c6-mx-dissolve-tt1", "c6-mixtures", 0,
          {"vi":"Hai cốc đều chứa 100 mL nước với nhiệt độ đo như hình. Cho cùng 10 g đường hạt giống nhau vào mỗi cốc rồi khuấy đều như nhau. Cốc nào làm đường tan hết nhanh hơn?","en":"Two cups each hold 100 mL of water at the temperatures shown. Adding 10 g of the same sugar to each and stirring equally, which cup dissolves the sugar faster?"},
          {"vi":"Cốc 2 vì nước ấm hơn giúp chất rắn tan nhanh hơn","en":"Cup 2 because warmer water dissolves solids faster"},
          [{"vi":"Cốc 1 vì nước mát giúp hạt đường tách nhỏ dễ hơn","en":"Cup 1 because cooler water breaks sugar down faster","loi":{"vi":"Con nhớ lại pha đường với nước đá và với nước ấm, lần nào tan lâu hơn.","en":"Recall stirring sugar into iced water and into warm water. Which took longer?"}},
            {"vi":"Hai cốc tan nhanh bằng nhau vì cùng khuấy đều như nhau","en":"Both dissolve equally fast since both are stirred equally","loi":{"vi":"Hai cốc khuấy như nhau, nhưng con xem hình: chúng còn khác nhau ở điều gì?","en":"Both are stirred the same way, but look at the picture: what else is different?"}},
            {"vi":"Cốc 2 không tan được đường vì nhiệt độ cao làm đường bay hơi","en":"Cup 2 cannot dissolve sugar because warmth makes it evaporate","loi":{"vi":"Uống nước đường ấm vẫn thấy ngọt. Vậy đường có bay đi mất không?","en":"Warm sugar water still tastes sweet. So did the sugar fly away?"}}],
          {"vi":"Cùng lượng nước, lượng đường và cách khuấy, nước ở Cốc 2 ấm hơn (46 °C so với 20 °C) nên hoà tan đường nhanh hơn.","en":"With equal water, sugar, and stirring, Cup 2 is warmer (46 °C vs 20 °C), so sugar dissolves faster."},
          {"loai":"nhiet-ke","cot":[{"do":20,"nhan":{"vi":"Cốc 1","en":"Cup 1"}},{"do":46,"nhan":{"vi":"Cốc 2","en":"Cup 2"}}],"alt":{"vi":"Hai nhiệt kế chỉ 20 độ C ở cốc 1 và 46 độ C ở cốc 2.","en":"Two thermometers showing 20 °C for Cup 1 and 46 °C for Cup 2."}}),
        q("c6-mx-dissolve-tt2", "c6-mixtures", 2,
          {"vi":"Lan và Minh cùng cho 15 g đường vào hai cốc có cùng 100 mL nước; cốc của Lan tan hết sớm hơn. Nếu không biết gì thêm, có kết luận được nước của Lan nóng hơn nước của Minh không?","en":"Lan and Minh each put 15 g of sugar into 100 mL of water, and Lan's dissolves sooner. Without knowing anything else, can we conclude Lan's water is hotter?"},
          {"vi":"Chưa đủ vì thiếu thông tin về cỡ hạt đường và việc khuấy","en":"Not yet because sugar grain size and stirring are unknown"},
          [{"vi":"Kết luận được ngay vì chỉ có nhiệt độ mới làm tan nhanh hơn","en":"Yes because only temperature makes sugar dissolve faster","loi":{"vi":"Chất rắn tan nhanh hơn nhờ ba yếu tố: nước ấm, nghiền nhỏ hạt và khuấy đều, không chỉ riêng nhiệt độ.","en":"Three factors speed up dissolving: warmer water, finer grains, and stirring—not temperature alone."}},
            {"vi":"Chưa đủ vì thiếu màu sắc của hai chiếc cốc đựng nước","en":"Not yet because the colours of the two cups are missing","loi":{"vi":"Màu sắc của cốc không ảnh hưởng tốc độ tan; con xem lại hai yếu tố khác làm đường tan nhanh hơn ngoài nhiệt độ.","en":"The colour of the cup does not affect how fast sugar dissolves; think of two other factors besides temperature."}},
            {"vi":"Kết luận được ngay vì cả hai bạn đều dùng đúng 15 g đường","en":"Yes because both students used the exact same 15 g mass","loi":{"vi":"Cùng 15 g đường nhưng đường xay mịn hoặc có khuấy vẫn tan nhanh hơn đường cục không khuấy ở cùng nhiệt độ.","en":"Even with 15 g each, powdered or stirred sugar dissolves faster than coarse unstirred sugar at the same temperature."}}],
          {"vi":"Tốc độ tan phụ thuộc nhiệt độ nước, kích thước hạt đường và việc khuấy. Thiếu thông tin về cỡ hạt và việc khuấy nên chưa thể kết luận nước của Lan nóng hơn.","en":"Dissolving speed depends on temperature, grain size, and stirring. Without knowing grain size and stirring, we cannot conclude Lan's water is hotter."}),
        q("c6-sp-choose-tt1", "c6-separation", 2,
          {"vi":"Trong rổ có 2 kg gạo bị lẫn ít hạt sạn nhỏ, tính chất hai thứ ghi trong bảng. Nên dựa vào đặc điểm nào để tách bớt sạn nhỏ ra khỏi gạo?","en":"A basket holds 2 kg of rice mixed with tiny grit, with properties shown in the table. Which property helps separate the tiny grit from the rice?"},
          {"vi":"Sự khác nhau về cỡ hạt để rây cho sạn nhỏ lọt qua","en":"Size difference using a sieve to drop tiny grit"},
          [{"vi":"Tính tan trong nước, khuấy cho sạn tan hết","en":"Dissolving in water: stir until the grit is gone","loi":{"vi":"Con xem lại cột “Tan nước” của cả hai thứ trong bảng.","en":"Look again at the “Soluble” column for both items."}},
            {"vi":"Bị nam châm hút, đưa nam châm lại gần rổ","en":"Magnetism: hold a magnet near the basket","loi":{"vi":"Sạn là đá vụn, nam châm không hút. Con đọc bảng xem hai thứ khác nhau ở cột nào.","en":"Grit is bits of stone, and a magnet does not attract it. In which column do the two differ?"}},
            {"vi":"Bay hơi khi đun, đun cho sạn bay đi","en":"Evaporation: heat until the grit is gone","loi":{"vi":"Đun lên thì sạn vẫn là hạt đá nằm đó. Con đọc bảng xem hai thứ khác nhau ở cột nào.","en":"When heated, grit is still just bits of stone. In which column do the two differ?"}}],
          {"vi":"Khối lượng 2 kg là dữ kiện thừa. Gạo và sạn khác nhau về kích thước hạt nên dùng sàng, rây có lỗ thích hợp sẽ giữ hạt gạo và cho sạn nhỏ lọt qua.","en":"2 kg is extra data. Rice and grit differ in particle size, so sieving lets the smaller grit pass through."},
          {"loai":"bang","cot":[{"vi":"Chất","en":"Item"},{"vi":"Cỡ hạt","en":"Size"},{"vi":"Tan nước","en":"Soluble"}],"hang":[[{"vi":"Hạt gạo","en":"Rice"},{"vi":"To hơn","en":"Larger"},{"vi":"Không","en":"No"}],[{"vi":"Hạt sạn","en":"Grit"},{"vi":"Nhỏ hơn","en":"Smaller"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng so sánh hạt gạo và hạt sạn: hạt gạo to hơn, hạt sạn nhỏ hơn, cả hai đều không tan trong nước.","en":"Table comparing rice and grit: rice is larger, grit is smaller, and neither dissolves in water."}}),
        q("c6-sp-choose-tt2", "c6-separation", 0,
          {"vi":"Bát nước luộc gà dung tích 600 mL để nguội có một lớp váng mỡ lỏng nổi kín trên mặt nước. Vì sao người lớn có thể dễ dàng tách riêng lớp mỡ ra khỏi nước?","en":"A 600 mL bowl of cooled chicken broth has a thin layer of liquid fat floating on top. Why can an adult easily separate the fat from the broth?"},
          {"vi":"Mỡ không tan và nhẹ hơn nước nên nổi tách thành lớp trên","en":"Fat is insoluble and floats on top of the broth"},
          [{"vi":"Mỡ tan hoàn toàn vào nước nên lọc qua giấy sẽ giữ lại mỡ","en":"Fat dissolves fully so paper filtration traps the fat","loi":{"vi":"Mỡ không tan trong nước; hơn nữa nếu một chất đã tan hoàn toàn thì cũng lọt qua giấy lọc.","en":"Fat does not dissolve in water, and any dissolved substance would pass right through filter paper anyway."}},
            {"vi":"Dung tích 600 mL làm mỡ tự bay hơi hết trước khi nước nguội","en":"The 600 mL volume makes the fat evaporate before cooling","loi":{"vi":"Dung tích 600 mL là dữ kiện thừa và mỡ lỏng khó bay hơi hơn nước nên vẫn nổi trên mặt bát.","en":"600 mL is extra data, and liquid fat evaporates much less readily than water."}},
            {"vi":"Mỡ nặng hơn nước nên chìm xuống đáy bát để gạn nước đi","en":"Fat is heavier than water and sinks for easy decanting","loi":{"vi":"Cùng một thể tích, mỡ nhẹ hơn nước nên nổi lên trên mặt nước chứ không chìm xuống đáy.","en":"For the same volume, fat is lighter than water, so it floats on top rather than sinking."}}],
          {"vi":"Dung tích 600 mL là dữ kiện thừa. Dầu mỡ không tan và nhẹ hơn nước nên tách thành lớp nổi phía trên, dễ tách bằng cách chiết hoặc hớt nhẹ.","en":"600 mL is extra data. Fat is insoluble and less dense than water, floating as a separate layer that is easy to skim or decant."}),
        q("c6-sp-methods-tt1", "c6-separation", 3,
          {"vi":"Dũng muốn lấy lại muối ăn từ cốc nước muối trong suốt theo dãy việc bên dưới nhưng trên giấy lọc không có hạt muối nào. Dũng đã làm sai ở đâu?","en":"Dung tried to recover salt from clear salt water using the steps below, but no salt stayed on the filter paper. Where did Dung go wrong?"},
          {"vi":"Dùng cách lọc cho dung dịch vì hạt muối tan lọt qua giấy lọc","en":"Filtering a solution because dissolved salt passes through paper"},
          [{"vi":"Đặt tờ giấy lọc vào trong phễu trước khi rót chất lỏng","en":"Placing the filter paper inside the funnel before pouring","loi":{"vi":"Lọc thì phải đặt giấy vào phễu trước. Con nghĩ xem hạt muối đã tan to hay nhỏ so với lỗ giấy.","en":"Filter paper does go in first. How big is dissolved salt compared with the holes in the paper?"}},
            {"vi":"Hứng phần chất lỏng chảy qua phễu vào chiếc cốc bên dưới","en":"Collecting the liquid dripping through into a cup below","loi":{"vi":"Lọc thì phải hứng nước chảy xuống. Con nghĩ xem lúc này muối đang ở đâu.","en":"You do need to catch the liquid. Where is the salt now?"}},
            {"vi":"Chỉ rót một lần duy nhất thay vì lọc đi lọc lại nhiều lần","en":"Pouring only once instead of filtering it many times","loi":{"vi":"Lọc thêm nhiều lần thì trên giấy vẫn không có muối. Con nghĩ xem vì sao.","en":"Even after many more tries there is no salt on the paper. Why not?"}}],
          {"vi":"Nước muối là dung dịch, các hạt muối đã tan lọt qua lỗ giấy lọc. Muốn lấy lại muối ăn cần nhờ người lớn hoặc thầy cô dùng cách cô cạn.","en":"Salt water is a solution whose dissolved salt passes through filter paper; recovering salt requires evaporation (done by an adult)."},
          {"loai":"day","o":[{"vi":"Đặt giấy lọc vào phễu","en":"Place filter paper in funnel"},{"vi":"Rót nước muối qua phễu","en":"Pour salt water in funnel"},{"vi":"Hứng nước chảy xuống cốc","en":"Collect liquid in cup below"},{"vi":"Tìm muối trên giấy lọc","en":"Check paper for salt grains"}],"alt":{"vi":"Dãy bốn việc của Dũng: đặt giấy lọc vào phễu, rót nước muối qua phễu, hứng nước chảy xuống cốc, tìm muối trên giấy lọc.","en":"Dung's four steps: put filter paper in funnel, pour salt water, collect liquid below, check paper for salt."}}),
        q("c6-sp-methods-tt2", "c6-separation", 1,
          {"vi":"Dãy dưới đây mô tả các bước làm muối ăn từ nước biển trên ruộng muối ven biển. Cách làm này ứng dụng phương pháp tách chất nào?","en":"The chain below shows how sea salt is harvested in coastal salt pans. Which separation method does this process use?"},
          {"vi":"Cô cạn vì nước bay hơi còn muối khó bay hơi ở lại","en":"Evaporation since water evaporates while salt stays"},
          [{"vi":"Lọc vì mặt đất ruộng muối giữ lại các hạt muối tan","en":"Filtration since the pan floor traps dissolved salt","loi":{"vi":"Muối trong nước biển đã tan, có bị mặt đất giữ lại không? Con xem nước đi đâu mất.","en":"Salt in seawater is dissolved. Would the ground hold it back? See where the water goes."}},
            {"vi":"Chiết vì muối nhẹ hơn nước biển nên nổi thành lớp trên","en":"Decanting since salt floats as a separate top layer","loi":{"vi":"Con thử nhớ: để yên nước biển thì có thấy hai lớp như dầu và nước không?","en":"Think: does seawater left still form two layers like oil and water?"}},
            {"vi":"Lắng và gạn vì muối tự chìm xuống đáy ngay khi đứng yên","en":"Settling since salt sinks right away when left still","loi":{"vi":"Một chai nước biển để yên cả tuần vẫn mặn đều. Con xem nắng gió làm gì với nước.","en":"A bottle of seawater left for a week is still salty all through. What do sun and wind do to the water?"}}],
          {"vi":"Dưới nắng và gió, nước biển bay hơi dần còn muối ăn rất khó bay hơi nên kết tinh lại trên ruộng: đó là nguyên tắc cô cạn.","en":"Sun and wind evaporate the water while salt barely evaporates and crystallises behind—the principle of evaporation."},
          {"loai":"day","o":[{"vi":"Dẫn nước biển vào ruộng","en":"Fill pan with seawater"},{"vi":"Phơi nắng gió nhiều ngày","en":"Dry under sun and wind"},{"vi":"Nước trong ruộng cạn dần","en":"Water in the pan runs low"},{"vi":"Thu hạt muối kết tinh","en":"Harvest salt crystals"}],"alt":{"vi":"Bốn ô nối nhau: dẫn nước biển vào ruộng, phơi nắng gió nhiều ngày, nước trong ruộng cạn dần, thu hạt muối kết tinh.","en":"Four linked boxes: fill pan with seawater, dry under sun and wind, water in the pan runs low, harvest salt crystals."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { hoahoc6: KL.hoahoc6UngDung1Drills };
})(typeof window === 'undefined' ? globalThis : window);

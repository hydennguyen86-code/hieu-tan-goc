/* Bộ luyện Tự nhiên và Xã hội 2 tìm chỗ nhầm và đổi một dữ kiện, phần 1: 4 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop12-tim-loi.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  /* ---------- Hình vẽ từ dữ liệu: chữ ≥ 20, nhãn một dòng nằm giữa ô ở cả ba chế độ (js không tự đo chữ, nên bề rộng ước theo số kí tự) ---------- */
  var INK = '#0f172a', LINE = '#94a3b8', RED = '#dc2626', BLUE = '#2563eb', MID = 'middle';
  function r1(v) { return Math.round(v * 10) / 10; }
  function two(v) { return v && typeof v === 'object' ? v : { vi: String(v), en: String(v) }; }
  function long(v) { v = two(v); return Math.max(v.vi.length, v.en.length); }
  function tx(x, y, s, a, cls) { return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || MID) + '" font-size="24" font-weight="700" fill="' + INK + '">' + s + '</text>'; }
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
    'goc-giao': function (h) { return [190, cross(h, 200, 95, h.goc, 0, 80)]; }
  };
  function fig(h) {
    var d = DRAW[h.loai](h);
    return { svg: '<svg viewBox="0 0 400 ' + r1(d[0]) + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + r1(d[0] - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + d[1] + '</svg>', alt: h.alt };
  }

  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /-tt9$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.tnxh2TimLoi1Drills = [
    {
      id: "tnxh2-tl-noi-song-mua", title: {"vi":"Tự nhiên và Xã hội 2 · Tìm chỗ nhầm, đổi một điều: nơi sống và mùa","en":"Nature and Society 2 · Find the mistake, change one thing: homes and seasons"}, goal: GOAL,
      levels: [
        lv("s2-hb-home", "Con vật hợp với nơi sống", "Animals fit their homes"),
        lv("s2-hb-keep", "Nơi sống cần gì, giữ nơi sống sạch", "What a home needs, keeping it clean"),
        lv("s2-se-know", "Các mùa ở hai miền", "Seasons in the North and South"),
        lv("s2-se-wear", "Mặc hợp thời tiết", "Dressing for the weather")
      ],
      questions: [
        q("s2-hb-home-tt9", "s2-habitats", 1,
          {"vi":"Bi ghi nơi sống của ếch, sen và tôm như bảng. Con xem lại, thấy thế nào?","en":"Bi writes where frogs, lotuses and shrimp live. Check the table. What do you think?"},
          {"vi":"Nhầm ở dòng 3","en":"Row 3 has a mistake"},
          [{"vi":"Đúng hết, không nhầm","en":"All right, no mistake","loi":{"vi":"Với mỗi dòng, con nghĩ xem đưa ra chỗ khác thì có sống được không.","en":"For each row, ask if it could live somewhere else."}},
            {"vi":"Nhầm ở dòng 1","en":"Row 1 has a mistake","loi":{"vi":"Con nghĩ xem ếch bơi ở đâu, nhảy ở đâu.","en":"Think where a frog swims and where it hops."}}],
          {"vi":"Tôm thở bằng mang nên sống dưới nước. Lên cạn lâu thì tôm chết.","en":"Shrimp breathe with gills, so they live in water. They die if they stay on land."},
          {"loai":"bang","cot":[{"vi":"Tên","en":"Name"},{"vi":"Nơi sống","en":"Home"}],"hang":[[{"vi":"Ếch","en":"Frog"},{"vi":"Cạn và nước","en":"Both"}],[{"vi":"Sen","en":"Lotus"},{"vi":"Dưới nước","en":"Water"}],[{"vi":"Tôm","en":"Shrimp"},{"vi":"Trên cạn","en":"Land"}]],"alt":{"vi":"Bảng của Bi: ếch sống trên cạn và dưới nước, sen dưới nước, tôm trên cạn.","en":"Bi’s table: frogs on land and in water, lotuses in water, shrimp on land."}}),
        q("s2-hb-home-tt10", "s2-habitats", 0,
          {"vi":"Mùa khô, cái ao nhỏ cạn hết nước. Con vật nào khó sống nhất?","en":"In the dry season a small pond dries up. Which animal finds it hardest to live?"},
          {"vi":"Cá chép","en":"Carp"},
          [{"vi":"Chim sẻ","en":"Sparrow","loi":{"vi":"Chim sẻ có bay đi chỗ khác được không?","en":"Can a sparrow fly somewhere else?"}},
            {"vi":"Kiến đen","en":"Black ant","loi":{"vi":"Kiến bò trên đất hay bơi trong ao?","en":"Does an ant walk on the ground or swim in the pond?"}}],
          {"vi":"Cá chép sống và thở dưới nước. Ao cạn thì cá không còn nơi sống.","en":"Carp live and breathe in water. With no water they have no home."}),
        q("s2-hb-keep-tt9", "s2-habitats", 2,
          {"vi":"Lớp con làm ba việc này để giữ nơi sống cho cây và con vật. Con thấy thế nào?","en":"Your class does these three things to look after the homes of plants and animals. What do you think?"},
          {"vi":"Đúng hết, không nhầm","en":"All right, no mistake"},
          [{"vi":"Nhầm ở dòng 1","en":"Row 1 has a mistake","loi":{"vi":"Sân có rác hay sân sạch thì tốt cho cây và chim?","en":"Is a messy yard or a clean one better for plants and birds?"}},
            {"vi":"Nhầm ở dòng 2","en":"Row 2 has a mistake","loi":{"vi":"Có thêm cây thì chim có thêm chỗ đậu không?","en":"If there are more trees, do birds have more places to rest?"}}],
          {"vi":"Nhặt rác, trồng cây và giữ ao sạch đều giúp cây và con vật sống tốt.","en":"Picking up litter, planting trees and keeping the pond clean all help."},
          {"loai":"bang","cot":[{"vi":"Ở đâu","en":"Where"},{"vi":"Việc làm","en":"Action"}],"hang":[[{"vi":"Sân","en":"Yard"},{"vi":"Nhặt rác","en":"Tidy litter"}],[{"vi":"Vườn","en":"Garden"},{"vi":"Trồng cây","en":"Plant trees"}],[{"vi":"Bờ ao","en":"Pond"},{"vi":"Giữ sạch","en":"Keep clean"}]],"alt":{"vi":"Bảng việc làm: ở sân nhặt rác, ở vườn trồng cây, ở bờ ao giữ sạch.","en":"Table of actions: tidy litter in the yard, plant trees in the garden, keep the pond clean."}}),
        q("s2-hb-keep-tt10", "s2-habitats", 2,
          {"vi":"Bãi cỏ sạch có nhiều bướm. Nếu nhiều người vứt rác ở đó thì sao?","en":"A clean meadow has many butterflies. What if lots of people drop litter there?"},
          {"vi":"Bướm ít dần đi","en":"Fewer butterflies"},
          [{"vi":"Bướm vẫn như cũ","en":"Just as many butterflies","loi":{"vi":"Rác đè lên hoa thì bướm còn chỗ đậu và hút mật không?","en":"If litter covers the flowers, where can butterflies land and feed?"}},
            {"vi":"Hoa mọc tốt hơn","en":"The flowers grow better","loi":{"vi":"Con thử nghĩ cây nằm dưới đống rác có đủ nắng không.","en":"Do plants under a pile of litter get enough sunlight?"}}],
          {"vi":"Rác làm hỏng cỏ và hoa. Bướm mất chỗ ở và thức ăn nên bay đi nơi khác.","en":"Litter spoils the grass and flowers. Butterflies lose their home and food, so they leave."}),
        q("s2-se-know-tt9", "s2-seasons", 0,
          {"vi":"Bi ghi về các mùa ở nước ta như bảng. Con xem lại, thấy thế nào?","en":"Bi writes about the seasons in Vietnam. Check the table. What do you think?"},
          {"vi":"Nhầm ở dòng 1","en":"Row 1 has a mistake"},
          [{"vi":"Đúng hết, không nhầm","en":"All right, no mistake","loi":{"vi":"Con nhớ xem hai miền có số mùa giống nhau không.","en":"Do the North and the South have the same number of seasons?"}},
            {"vi":"Nhầm ở dòng 2","en":"Row 2 has a mistake","loi":{"vi":"Con kể tên các mùa ở Hà Nội rồi đếm nhé.","en":"Name the seasons in Hanoi, then count them."}}],
          {"vi":"Miền Nam có hai mùa: mùa mưa và mùa khô. Miền Bắc mới có bốn mùa.","en":"The South has two seasons, rainy and dry. It is the North that has four."},
          {"loai":"bang","cot":[{"vi":"Nơi, mùa","en":"Topic"},{"vi":"Bi ghi","en":"Bi wrote"}],"hang":[[{"vi":"Miền Nam","en":"The South"},{"vi":"Bốn mùa","en":"4 seasons"}],[{"vi":"Miền Bắc","en":"The North"},{"vi":"Bốn mùa","en":"4 seasons"}],[{"vi":"Mùa hạ","en":"Summer"},{"vi":"Trời nóng","en":"Hot"}]],"alt":{"vi":"Bảng của Bi: miền Nam bốn mùa, miền Bắc bốn mùa, mùa hạ trời nóng.","en":"Bi’s table: the South has 4 seasons, the North has 4 seasons, summer is hot."}}),
        q("s2-se-know-tt10", "s2-seasons", 1,
          {"vi":"Nhiệt kế này đo trưa mùa hạ ở Hà Nội. Đo lại vào trưa mùa đông thì cột nhiệt kế thế nào?","en":"This was measured at midday in a Hanoi summer. What happens if you measure again in winter?"},
          {"vi":"Tụt xuống thấp","en":"It goes down"},
          [{"vi":"Lên cao hơn","en":"It goes up more","loi":{"vi":"Mùa đông ở Hà Nội nóng hơn hay lạnh hơn mùa hạ?","en":"Is winter in Hanoi hotter or colder than summer?"}},
            {"vi":"Vẫn ở chỗ cũ","en":"It stays there","loi":{"vi":"Hai mùa ấy trời có nóng như nhau không?","en":"Are the two seasons just as hot?"}}],
          {"vi":"Mùa đông ở Hà Nội lạnh hơn mùa hạ nên cột nhiệt kế xuống thấp.","en":"Winter in Hanoi is colder than summer, so the thermometer goes down."},
          {"loai":"nhiet-ke","cot":[{"do":36,"nhan":{"vi":"Mùa hạ","en":"Summer"}}],"alt":{"vi":"Nhiệt kế mùa hạ chỉ 36 °C.","en":"A summer thermometer shows 36 °C."}}),
        q("s2-se-wear-tt9", "s2-seasons", 1,
          {"vi":"Bi chọn đồ mặc cho ba kiểu thời tiết như bảng. Con xem lại, thấy thế nào?","en":"Bi picks clothes for three kinds of weather. Check the table. What do you think?"},
          {"vi":"Nhầm ở dòng 3","en":"Row 3 has a mistake"},
          [{"vi":"Đúng hết, không nhầm","en":"All right, no mistake","loi":{"vi":"Con tưởng tượng mình mặc từng món đồ ấy ra ngoài trời.","en":"Imagine going outside in each of these."}},
            {"vi":"Nhầm ở dòng 1","en":"Row 1 has a mistake","loi":{"vi":"Mặc món ấy ra ngoài mưa thì người ướt hay khô?","en":"In the rain, would you be wet or dry in that?"}}],
          {"vi":"Nắng nóng thì mặc áo mỏng cho mát. Áo len dày làm người nóng thêm.","en":"On hot days wear thin clothes to stay cool. A thick jumper makes you hotter."},
          {"loai":"bang","cot":[{"vi":"Thời tiết","en":"Weather"},{"vi":"Bi chọn","en":"Bi’s pick"}],"hang":[[{"vi":"Trời mưa","en":"Rainy"},{"vi":"Áo mưa","en":"Raincoat"}],[{"vi":"Gió lạnh","en":"Cold wind"},{"vi":"Áo khoác","en":"Jacket"}],[{"vi":"Nắng nóng","en":"Hot sun"},{"vi":"Áo len dày","en":"Thick wool"}]],"alt":{"vi":"Bảng của Bi: trời mưa mặc áo mưa, gió lạnh mặc áo khoác, nắng nóng mặc áo len dày.","en":"Bi’s table: raincoat for rain, jacket for cold wind, thick wool for hot sun."}}),
        q("s2-se-wear-tt10", "s2-seasons", 0,
          {"vi":"Sáng nắng nóng, con mặc áo cộc đi học. Lúc về trời đổ mưa to. Con cần thêm gì?","en":"It is hot, so you wear a T-shirt to school. At home time it rains hard. What else do you need?"},
          {"vi":"Áo mưa","en":"A raincoat"},
          [{"vi":"Áo len","en":"A woolly jumper","loi":{"vi":"Áo len gặp mưa thì khô hay ướt sũng?","en":"Would wool stay dry in the rain or get soaked?"}},
            {"vi":"Kính râm","en":"Sunglasses","loi":{"vi":"Kính râm che nắng. Bây giờ trời thế nào?","en":"Sunglasses block the sun. What is the weather now?"}}],
          {"vi":"Thời tiết đổi thì đồ mặc đổi theo. Trời mưa to thì cần áo mưa.","en":"When the weather changes, so do your clothes. In heavy rain you need a raincoat."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2TimLoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);

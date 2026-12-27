/* Bộ luyện Tự nhiên và Xã hội 2 trong đời thực, phần 1: 4 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-ung-dung.test.js.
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
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: dùng khoa học vào việc thật hằng ngày.', en: 'Two questions per skill: using science in everyday life.' };

  KL.tnxh2UngDung1Drills = [
    {
      id: "tnxh2-ud-noi-song-mua", title: {"vi":"Tự nhiên và Xã hội 2 · Nơi sống và mùa trong đời thực","en":"Nature and Society 2 · Homes and seasons in real life"}, goal: GOAL,
      levels: [
        lv("s2-hb-home", "Con vật hợp với nơi sống", "Animals fit their homes"),
        lv("s2-hb-keep", "Nơi sống cần gì, giữ nơi sống sạch", "What a home needs, keeping it clean"),
        lv("s2-se-know", "Các mùa ở hai miền", "Seasons in the North and South"),
        lv("s2-se-wear", "Mặc hợp thời tiết", "Dressing for the weather")
      ],
      questions: [
        q("s2-hb-home-tt1", "s2-habitats", 1,
          {"vi":"Xem bảng bộ phận của ba con vật. Con vật nào chỉ sống được dưới nước?","en":"Look at the body parts of three animals. Which animal can live only in water?"},
          {"vi":"Con cá rô","en":"The perch"},
          [{"vi":"Con vịt","en":"The duck","loi":{"vi":"Vịt bơi giỏi, nhưng vịt có đi lại trên bờ được không?","en":"Ducks swim well, but can they also walk on land?"}},
            {"vi":"Con chó","en":"The dog","loi":{"vi":"Con nghĩ xem chó ăn, ngủ và chạy chơi ở đâu.","en":"Think where a dog eats, sleeps and runs."}}],
          {"vi":"Cá rô có vây và mang để bơi và thở dưới nước, nên chỉ sống được dưới nước.","en":"A perch uses fins and gills to swim and breathe in water, so it lives only underwater."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Bộ phận","en":"Body part"}],"hang":[[{"vi":"Cá rô","en":"Perch"},{"vi":"Vây, mang","en":"Fins, gills"}],[{"vi":"Con vịt","en":"Duck"},{"vi":"Màng chân","en":"Webbed feet"}],[{"vi":"Con chó","en":"Dog"},{"vi":"Bốn chân","en":"Four legs"}]],"alt":{"vi":"Bảng bộ phận: Cá rô có vây và mang, Con vịt có màng chân, Con chó có bốn chân","en":"Body parts table: Perch has fins and gills, Duck has webbed feet, Dog has four legs"}}),
        q("s2-hb-home-tt2", "s2-habitats", 2,
          {"vi":"Cô mang cây bèo tây về góc xanh của lớp. Nên thả cây vào đâu để cây sống?","en":"The teacher brings a water hyacinth to class. Where should it go so that it can live?"},
          {"vi":"Chậu có nhiều nước","en":"A tub full of water"},
          [{"vi":"Chậu đất khô","en":"A pot of dry soil","loi":{"vi":"Con nhớ lại xem bèo tây thường nổi ở đâu.","en":"Remember: where do you see this plant floating?"}},
            {"vi":"Khay cát trên cửa sổ","en":"A sand tray by the window","loi":{"vi":"Con nhớ lại xem bèo tây thường nổi ở đâu.","en":"Remember: where do you see this plant floating?"}}],
          {"vi":"Bèo tây sống dưới nước, lá nổi trên mặt nước. Chậu nước giống nơi sống của cây.","en":"This plant lives in water and its leaves float. A tub of water is like its home."}),
        q("s2-hb-keep-tt1", "s2-habitats", 0,
          {"vi":"Trời nắng nóng cả tuần, bồn hoa ở trường khô nứt. Việc nào giúp cây sống khoẻ?","en":"It has been hot all week. The school flower bed is dry and cracked. What helps the plants?"},
          {"vi":"Tưới nước cho cây","en":"Water the plants"},
          [{"vi":"Bẻ bớt cành non","en":"Break off young twigs","loi":{"vi":"Cây đang thiếu gì? Con nhìn đất trong bồn hoa nhé.","en":"What do the plants need? Look at the soil."}},
            {"vi":"Lấp thêm đá lên gốc","en":"Pile stones on the roots","loi":{"vi":"Đất đang khô nứt. Thêm đá thì đất có hết khô không?","en":"The soil is dry. Do stones make it less dry?"}}],
          {"vi":"Cây cần nước để sống. Đất khô nứt là cây đang thiếu nước.","en":"Plants need water to live. Dry, cracked soil means they do not have enough."}),
        q("s2-hb-keep-tt2", "s2-habitats", 2,
          {"vi":"Bể cá của lớp có nước đục và thức ăn thừa. Việc nào giúp cá sống khoẻ?","en":"The class fish tank has cloudy water and old food in it. What helps the fish?"},
          {"vi":"Cùng cô thay nước sạch","en":"Change the water with teacher"},
          [{"vi":"Cho cá ăn thêm nhiều","en":"Give the fish more food","loi":{"vi":"Trong bể đang thừa thức ăn. Cho thêm thì nước sạch hơn hay bẩn hơn?","en":"There is old food in the tank. Will more food make the water cleaner or dirtier?"}},
            {"vi":"Đậy kín bể cá lại","en":"Cover the tank tightly","loi":{"vi":"Đậy kín thì nước trong bể có sạch hơn không?","en":"Does a cover make the water any cleaner?"}}],
          {"vi":"Cá sống và thở trong nước. Nước sạch thì cá mới khoẻ.","en":"Fish live and breathe in water. They need clean water to stay healthy."}),
        q("s2-se-know-tt1", "s2-seasons", 0,
          {"vi":"Xem nhiệt kế hai ngày ở miền Bắc. Ngày B lạnh như vậy thường là mùa nào?","en":"Look at two days in northern Vietnam. A cold day like Day B is usually which season?"},
          {"vi":"Mùa đông","en":"Winter"},
          [{"vi":"Mùa hạ","en":"Summer","loi":{"vi":"Mùa hạ ở miền Bắc rất nắng nóng như Ngày A. Hãy nhìn cột nhiệt độ thấp ở Ngày B.","en":"Summer in the north is very hot like Day A. Look at the low temperature on Day B."}},
            {"vi":"Mùa khô","en":"Dry season","loi":{"vi":"Mùa khô là một trong hai mùa ở miền Nam. Hãy nhớ lại bốn mùa của miền Bắc.","en":"Dry season is one of two seasons in the south. Recall the four seasons in the north."}}],
          {"vi":"Ngày B chỉ 14 °C, trời lạnh. Ở miền Bắc, mùa trời trở lạnh là mùa đông.","en":"Day B is 14 °C and cold. In northern Vietnam, the cold season is winter."},
          {"loai":"nhiet-ke","cot":[{"do":36,"nhan":{"vi":"Ngày A","en":"Day A"}},{"do":14,"nhan":{"vi":"Ngày B","en":"Day B"}}],"alt":{"vi":"Hai nhiệt kế: Ngày A chỉ 36 °C, Ngày B chỉ 14 °C","en":"Two thermometers: Day A shows 36 °C, Day B shows 14 °C"}}),
        q("s2-se-know-tt2", "s2-seasons", 1,
          {"vi":"Ở miền Bắc, trời đang rét, cây rụng lá. Hết mùa này sẽ đến mùa nào?","en":"In northern Vietnam it is cold and the trees are losing leaves. Which season comes next?"},
          {"vi":"Mùa xuân","en":"Spring"},
          [{"vi":"Mùa đông","en":"Winter","loi":{"vi":"Con đọc lại câu hỏi: hỏi mùa đang có hay mùa sắp đến?","en":"Read again: is it asking about this season or the next one?"}},
            {"vi":"Mùa hạ","en":"Summer","loi":{"vi":"Con đọc tên bốn mùa theo vòng tròn, bắt đầu từ mùa đang rét.","en":"Say the four seasons in a circle, starting from the cold one."}}],
          {"vi":"Trời rét, cây rụng lá là mùa đông. Sau mùa đông là mùa xuân ấm dần.","en":"Cold weather and falling leaves mean winter. After winter comes spring, and it gets warmer."}),
        q("s2-se-wear-tt1", "s2-seasons", 0,
          {"vi":"Nhiệt kế buổi trưa chỉ rất nóng như hình. Con nên chọn việc nào để giữ sức khoẻ?","en":"The noon thermometer shows very hot weather below. Which activity keeps you healthy?"},
          {"vi":"Chơi trong nhà, uống đủ nước","en":"Play indoors and drink water"},
          [{"vi":"Chạy chơi ngoài nắng gắt","en":"Run outside in strong sun","loi":{"vi":"38 °C là trời rất nóng, chạy ngoài nắng gắt dễ mệt. Hãy chọn cách vui chơi mát mẻ.","en":"38 °C is very hot and running in strong sun is tiring. Pick a cool, safe activity."}},
            {"vi":"Mặc thêm áo khoác thật dày","en":"Wear a thick warm coat","loi":{"vi":"Áo khoác dày chỉ mặc khi trời lạnh. Hãy nhìn lại vạch cao trên nhiệt kế buổi trưa.","en":"Thick coats are for cold weather. Check the high mark on the noon thermometer again."}}],
          {"vi":"Trời trưa 38 °C rất nóng, nên chơi chỗ mát trong nhà và uống đủ nước để giữ sức khoẻ.","en":"At 38 °C it is very hot, so playing indoors and drinking enough water keeps you healthy."},
          {"loai":"nhiet-ke","cot":[{"do":38,"nhan":{"vi":"Trưa nay","en":"This noon"}}],"alt":{"vi":"Nhiệt kế buổi trưa chỉ 38 °C","en":"Noon thermometer showing 38 °C"}}),
        q("s2-se-wear-tt2", "s2-seasons", 1,
          {"vi":"Xem nhiệt độ hôm nay. Con mặc thế nào để cả ngày đều dễ chịu?","en":"Look at the temperatures today. What should you wear to feel good all day?"},
          {"vi":"Áo thun, thêm áo khoác","en":"T-shirt with a jacket"},
          [{"vi":"Chỉ mặc áo thun","en":"Only a T-shirt","loi":{"vi":"Con nhìn nhiệt kế buổi sáng và buổi chiều. Mặc vậy lúc đó thấy thế nào?","en":"Look at the morning and evening. How would you feel then?"}},
            {"vi":"Áo len dày cả ngày","en":"A thick jumper all day","loi":{"vi":"Con nhìn nhiệt kế buổi trưa. Mặc vậy lúc đó thấy thế nào?","en":"Look at noon. How would you feel then?"}}],
          {"vi":"Sáng và chiều lạnh thì mặc áo khoác. Trưa ấm lên thì cởi áo khoác ra.","en":"Morning and evening are cold, so wear the jacket. Take it off at noon when it is warm."},
          {"loai":"nhiet-ke","cot":[{"do":14,"nhan":{"vi":"Sáng","en":"Morning"}},{"do":28,"nhan":{"vi":"Trưa","en":"Noon"}},{"do":16,"nhan":{"vi":"Chiều","en":"Evening"}}],"alt":{"vi":"Ba nhiệt kế: sáng 14 °C, trưa 28 °C, chiều 16 °C.","en":"Three thermometers: morning 14 °C, noon 28 °C, evening 16 °C."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2UngDung1Drills };
})(typeof window === 'undefined' ? globalThis : window);

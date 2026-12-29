/* Bộ luyện Tự nhiên và Xã hội 2 hai bước, phần 1: 12 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-hai-buoc.test.js.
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
    'luoi': function (h) {
      var c = Math.min(36, Math.floor(360 / h.dong[0].length)), x0 = 200 - h.dong[0].length * c / 2, s = '';
      h.dong.forEach(function (d, r) { d.split('').forEach(function (ch, k) {
        var x = x0 + k * c, y = 14 + r * c;
        s += box(x, y, c, c, ch === '#' ? '#86efac' : '#ffffff', LINE, 0, ' data-cell="' + ch + '"');
        if (ch === 'n') s += poly([[x, y + c], [x + c, y + c], [x + c, y]], '#86efac');
      }); });
      return [28 + h.dong.length * c, s];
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

  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu cần nghĩ hai bước: nghĩ ngược từ kết quả, hoặc chọn cách hợp mọi điều kiện.', en: 'Two questions per skill that take two steps: think backwards, or pick what meets every condition.' };

  KL.tnxh2HaiBuoc1Drills = [
    {
      id: "tnxh2-hb-noi-song-mua", title: {"vi":"Tự nhiên và Xã hội 2 · Nơi sống và mùa: hai bước","en":"Nature and Society 2 · Homes and seasons: two steps"}, goal: GOAL,
      levels: [
        lv("s2-hb-home", "Con vật hợp với nơi sống", "Animals fit their homes"),
        lv("s2-hb-keep", "Nơi sống cần gì, giữ nơi sống sạch", "What a home needs, keeping it clean"),
        lv("s2-se-know", "Các mùa ở hai miền", "Seasons in the North and South"),
        lv("s2-se-wear", "Mặc hợp thời tiết", "Dressing for the weather")
      ],
      questions: [
        q("s2-hb-home-tt3", "s2-habitats", 1,
          {"vi":"Bạn xếp các con vật vào hai cột như bảng. Con nào bị xếp nhầm chỗ?","en":"A friend sorted animals into two columns. Which animal is in the wrong column?"},
          {"vi":"Con mèo","en":"The cat"},
          [{"vi":"Con tôm","en":"The shrimp","loi":{"vi":"Con nhớ lại xem tôm sống ở ao hay ở vườn.","en":"Think. Does a shrimp live in a pond or in a garden?"}},
            {"vi":"Con thỏ","en":"The rabbit","loi":{"vi":"Con nghĩ xem thỏ chạy nhảy ở đâu.","en":"Think about where a rabbit runs and hops."}}],
          {"vi":"Mèo sống trên cạn nên phải ở cột bên phải. Cá chép và tôm sống dưới nước.","en":"A cat lives on land, so it belongs on the right. Carp and shrimp live in water."},
          {"loai":"bang","cot":[{"vi":"Dưới nước","en":"In water"},{"vi":"Trên cạn","en":"On land"}],"hang":[[{"vi":"Cá chép","en":"Carp"},{"vi":"Con gà","en":"Chicken"}],[{"vi":"Con tôm","en":"Shrimp"},{"vi":"Con thỏ","en":"Rabbit"}],[{"vi":"Con mèo","en":"Cat"},{"vi":"Con chó","en":"Dog"}]],"alt":{"vi":"Bảng hai cột. Dưới nước: cá chép, con tôm, con mèo. Trên cạn: con gà, con thỏ, con chó.","en":"Two columns. In water: carp, shrimp, cat. On land: chicken, rabbit, dog."}}),
        q("s2-hb-home-tt4", "s2-habitats", 2,
          {"vi":"Minh nói cây nào cũng chỉ sống được trên cạn. Minh nói đúng hay sai?","en":"Minh says every plant can only live on land. Is Minh right or wrong?"},
          {"vi":"Minh nói sai","en":"Minh is wrong"},
          [{"vi":"Minh nói đúng","en":"Minh is right","loi":{"vi":"Con nhớ lại các cây quanh ao, hồ đã gặp trong bài.","en":"Think of the plants around ponds and lakes in the lesson."}},
            {"vi":"Chưa biết được","en":"Cannot tell","loi":{"vi":"Con thử tìm một cây không mọc trên cạn xem có không.","en":"Try to find one plant that does not grow on land."}}],
          {"vi":"Có cây sống trên cạn và cũng có cây sống dưới nước như cây sen, bèo tây. Minh nói sai.","en":"Some plants live on land and some live in water, like lotus and water hyacinth. Minh is wrong."}),
        q("s2-hb-keep-tt3", "s2-habitats", 0,
          {"vi":"Ăn bánh xong ở công viên, thùng rác đã đầy. Con để vỏ bánh ở đâu?","en":"You finish a snack in the park, but the bin is full. Where do you put the wrapper?"},
          {"vi":"Mang về nhà bỏ thùng","en":"Take it to a bin at home"},
          [{"vi":"Đặt dưới đất cạnh thùng","en":"Put it down by the bin","loi":{"vi":"Con nghĩ xem gió thổi thì vỏ bánh bay đi đâu.","en":"Think. Where will the wrapper go when the wind blows?"}},
            {"vi":"Giấu vào trong bụi cây","en":"Hide it in a bush","loi":{"vi":"Giấu đi thì rác vẫn còn đó. Con nghĩ tới các con vật sống trong bụi cây.","en":"The rubbish is still there. Think about the animals living in the bush."}}],
          {"vi":"Mang vỏ bánh về bỏ thùng rác thì cỏ cây sạch và con vật được an toàn.","en":"Taking it home to a bin keeps the plants clean and the animals safe."}),
        q("s2-hb-keep-tt4", "s2-habitats", 2,
          {"vi":"Bảng tả ba nơi khác nhau. Nơi nào hợp nhất để cá chép sống khoẻ?","en":"The table describes three places. Which place is best for a carp to live?"},
          {"vi":"Nơi B","en":"Place B"},
          [{"vi":"Nơi A","en":"Place A","loi":{"vi":"Cá chép thở bằng mang dưới nước; thử xem nơi đất khô có hợp với cá không.","en":"Carp breathe with gills in water; check whether dry soil suits a fish."}},
            {"vi":"Nơi C","en":"Place C","loi":{"vi":"Ao này có nước nhưng đầy rác bẩn; nước bẩn có giúp cá sống khoẻ không?","en":"This pond has water but is full of rubbish; can fish stay healthy in dirty water?"}}],
          {"vi":"Cá chép sống dưới nước và cần nước sạch để khoẻ mạnh, nên Nơi B hợp nhất.","en":"Carp live in water and need clean water to stay healthy, so Place B is best."},
          {"loai":"bang","cot":[{"vi":"Nơi","en":"Place"},{"vi":"Đặc điểm","en":"Feature"}],"hang":[[{"vi":"Nơi A","en":"Place A"},{"vi":"Đất khô","en":"Dry soil"}],[{"vi":"Nơi B","en":"Place B"},{"vi":"Ao sạch","en":"Clean pond"}],[{"vi":"Nơi C","en":"Place C"},{"vi":"Ao đầy rác","en":"Dirty pond"}]],"alt":{"vi":"Bảng tả ba nơi: Nơi A đất khô, Nơi B ao sạch, Nơi C ao đầy rác.","en":"Table of three places: Place A dry soil, Place B clean pond, Place C dirty pond."}}),
        q("s2-se-know-tt3", "s2-seasons", 0,
          {"vi":"Nhiệt kế buổi trưa ở miền Bắc chỉ như hình. Hôm đó thường là mùa nào?","en":"The midday thermometer in northern Viet Nam reads as shown. Which season is it likely to be?"},
          {"vi":"Mùa hạ","en":"Summer"},
          [{"vi":"Mùa đông","en":"Winter","loi":{"vi":"Nhìn vạch nhiệt kế xem trời đang rất nóng hay rất lạnh rồi chọn lại mùa.","en":"Check the thermometer reading to see if the weather is very hot or very cold."}},
            {"vi":"Mùa thu","en":"Autumn","loi":{"vi":"Mùa thu ở miền Bắc trời mát mẻ; thử xem mức nhiệt trên hình có mát không.","en":"Autumn in the north is cool; check whether the temperature shown is cool or hot."}}],
          {"vi":"Nhiệt kế chỉ 36 °C là trời rất nắng nóng, đặc trưng của mùa hạ ở miền Bắc.","en":"36 °C is very hot weather, typical of summer in northern Viet Nam."},
          {"loai":"nhiet-ke","cot":[{"do":36,"nhan":{"vi":"Buổi trưa","en":"Midday"}}],"alt":{"vi":"Nhiệt kế buổi trưa chỉ 36 độ C.","en":"Thermometer at midday reading 36 degrees Celsius."}}),
        q("s2-se-know-tt4", "s2-seasons", 1,
          {"vi":"Cùng một ngày tháng 12, trời ở nơi hai bạn như bảng. Bạn nào ở miền Nam?","en":"On the same day in December, the table shows the weather where two friends live. Who lives in the south?"},
          {"vi":"Bạn Tú","en":"Tu"},
          [{"vi":"Bạn Mai","en":"Mai","loi":{"vi":"Con nhớ lại miền nào có mùa đông lạnh.","en":"Which part of the country has a cold winter?"}},
            {"vi":"Cả hai bạn","en":"Both of them","loi":{"vi":"Con so thời tiết hai nơi xem có giống nhau không.","en":"Compare the weather in the two places. Is it the same?"}}],
          {"vi":"Tháng 12, miền Bắc là mùa đông lạnh, còn miền Nam là mùa khô, trời nắng. Tú ở miền Nam.","en":"In December the north has a cold winter, while the south is sunny in its dry season. Tu lives in the south."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Friend"},{"vi":"Trời","en":"Weather"}],"hang":[[{"vi":"Mai","en":"Mai"},{"vi":"Rét, có gió","en":"Cold, windy"}],[{"vi":"Tú","en":"Tu"},{"vi":"Nắng, khô","en":"Sunny, dry"}]],"alt":{"vi":"Bảng thời tiết: chỗ Mai rét, có gió; chỗ Tú nắng, khô.","en":"Weather table: cold and windy where Mai is; sunny and dry where Tu is."}}),
        q("s2-se-wear-tt3", "s2-seasons", 0,
          {"vi":"Ra ngoài trời, Lan mặc đồ như bảng. Thời tiết hôm đó thế nào?","en":"Going outside, Lan wears the items in the table. What is the weather like?"},
          {"vi":"Trời lạnh","en":"Cold weather"},
          [{"vi":"Trời nắng nóng","en":"Hot and sunny","loi":{"vi":"Trời nắng nóng mà mặc áo khoác dày và quàng khăn len thì cơ thể thấy thế nào?","en":"How would wearing a warm coat and wool scarf feel on a hot sunny day?"}},
            {"vi":"Trời mưa rào","en":"Heavy rain","loi":{"vi":"Khăn len gặp mưa sẽ bị ướt; đồ trong bảng giúp giữ ấm chứ không che mưa.","en":"A wool scarf gets soaked in rain; these items keep you warm rather than dry."}}],
          {"vi":"Áo khoác ấm và khăn len dùng để giữ ấm cơ thể khi trời lạnh.","en":"A warm coat and wool scarf keep the body warm in cold weather."},
          {"loai":"bang","cot":[{"vi":"Đồ dùng","en":"Item"},{"vi":"Lan chọn","en":"Lan wears"}],"hang":[[{"vi":"Áo","en":"Top"},{"vi":"Áo khoác","en":"Warm coat"}],[{"vi":"Phụ kiện","en":"Extra"},{"vi":"Khăn len","en":"Wool scarf"}]],"alt":{"vi":"Bảng đồ Lan mặc: áo khoác ấm và khăn len.","en":"Table of Lan's clothes: warm coat and wool scarf."}}),
        q("s2-se-wear-tt4", "s2-seasons", 1,
          {"vi":"Trời vừa lạnh vừa mưa. Con chọn bộ đồ nào khi đi học?","en":"It is cold and raining. What do you wear to school?"},
          {"vi":"Áo ấm và áo mưa","en":"Warm coat and raincoat"},
          [{"vi":"Áo cộc và áo mưa","en":"T-shirt and raincoat","loi":{"vi":"Bộ này che được mưa. Con nghĩ xem người có ấm không.","en":"This keeps the rain off. Will you be warm?"}},
            {"vi":"Áo ấm và mũ vải","en":"Warm coat and cloth hat","loi":{"vi":"Bộ này giữ ấm. Con nghĩ xem quần áo có bị ướt không.","en":"This keeps you warm. Will your clothes get wet?"}}],
          {"vi":"Áo ấm giữ ấm người, áo mưa che mưa. Phải có cả hai thứ.","en":"A warm coat keeps you warm and a raincoat keeps you dry. You need both."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2HaiBuoc1Drills };
})(typeof window === 'undefined' ? globalThis : window);

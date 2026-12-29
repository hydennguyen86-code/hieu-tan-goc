/* Bộ luyện Tự nhiên và Xã hội 2 ghép hai bài: 4 kĩ năng, mỗi kĩ năng 2 câu (tt5, tt6), mỗi câu 3 đáp án.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop12-ket-hop.test.js.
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
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu, có câu cần nhớ lại hai bài đã học.', en: 'Two questions per skill. Some need two lessons you have learned.' };

  KL.tnxh2KetHop1Drills = [
    {
      id: "tnxh2-kh-noi-song-mua", title: {"vi":"Tự nhiên và Xã hội 2 · Nơi sống và mùa: ghép hai bài","en":"Nature and Society 2 · Homes and seasons: two lessons in one"}, goal: GOAL,
      levels: [
        lv("s2-hb-home", "Con vật hợp với nơi sống", "Animals fit their homes"),
        lv("s2-hb-keep", "Nơi sống cần gì, giữ nơi sống sạch", "What a home needs, keeping it clean"),
        lv("s2-se-know", "Các mùa ở hai miền", "Seasons in the North and South"),
        lv("s2-se-wear", "Mặc hợp thời tiết", "Dressing for the weather")
      ],
      questions: [
        q("s2-hb-home-tt5", "s2-habitats", 1,
          {"vi":"Xem tranh số con vật quanh nhà. Có tất cả bao nhiêu con sống dưới nước?","en":"Look at the picture of animals. How many animals live in water in all?"},
          {"vi":"18 con","en":"18 animals"},
          [{"vi":"24 con","en":"24 animals","loi":{"vi":"Con xem lại từng loài sống ở ao hay ở vườn.","en":"Look again. Does each animal live in the pond or in the garden?"}},
            {"vi":"9 con","en":"9 animals","loi":{"vi":"Con xem lại một hình trong tranh chỉ mấy con vật.","en":"Look again. How many animals does one picture stand for?"}}],
          {"vi":"Cá (10 con) và cua (8 con) sống dưới nước, còn gà trên cạn. Tổng là 10 + 8 = 18 con.","en":"Fish (10) and crabs (8) live in water, while hens live on land. Total is 10 + 8 = 18."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"con","en":"animals"},"hang":[{"soHinh":5,"nhan":{"vi":"Cá","en":"Fish"}},{"soHinh":4,"nhan":{"vi":"Cua","en":"Crabs"}},{"soHinh":3,"nhan":{"vi":"Gà","en":"Hens"}}],"alt":{"vi":"Biểu đồ tranh số con vật (mỗi hình 2 con): Cá có 5 hình, Cua có 4 hình, Gà có 3 hình.","en":"Pictograph of animals (2 per icon): Fish has 5 icons, Crabs has 4 icons, Hens has 3 icons."}}),
        q("s2-hb-home-tt6", "s2-habitats", 2,
          {"vi":"Khoa đếm được như bảng. Khoa nói: “Trên cạn có nhiều hơn dưới nước.” Khoa đúng không?","en":"The table shows what Khoa counted. Khoa says: “There are more on land than in water.” Is Khoa right?"},
          {"vi":"Sai, 8 ít hơn 11","en":"No, 8 is less than 11"},
          [{"vi":"Đúng, 13 nhiều hơn 6","en":"Yes, 13 is more than 6","loi":{"vi":"Con nhớ lại xem cây sen mọc ở vườn hay ở ao.","en":"Think. Does a lotus grow in a garden or in a pond?"}},
            {"vi":"Đúng, 8 nhiều hơn 6","en":"Yes, 8 is more than 6","loi":{"vi":"Con xem lại bảng, có dòng nào chưa được tính không.","en":"Look at the table again. Has any row been left out?"}}],
          {"vi":"Cá rô và cây sen sống dưới nước: 6 + 5 = 11. Cây bàng ở trên cạn: 8. Khoa nói sai.","en":"Perch and lotus live in water: 6 + 5 = 11. The almond trees are on land: 8. Khoa is wrong."},
          {"loai":"bang","cot":[{"vi":"Loài","en":"Kind"},{"vi":"Số đếm được","en":"Counted"}],"hang":[[{"vi":"Cá rô","en":"Perch"},{"vi":"6","en":"6"}],[{"vi":"Cây sen","en":"Lotus"},{"vi":"5","en":"5"}],[{"vi":"Cây bàng","en":"Almond"},{"vi":"8","en":"8"}]],"alt":{"vi":"Bảng: cá rô 6, cây sen 5, cây bàng 8.","en":"Table: perch 6, lotus 5, almond trees 8."}}),
        q("s2-hb-keep-tt5", "s2-habitats", 0,
          {"vi":"Bảng ghi số túi rác nhặt được ở bờ ao. Nơi sống của cá thay đổi thế nào?","en":"The table shows the bags of litter found by a pond. How has the home of the fish changed?"},
          {"vi":"Sạch hơn, bớt 7 túi","en":"Cleaner, 7 bags fewer"},
          [{"vi":"Bẩn hơn, thêm 7 túi","en":"Dirtier, 7 bags more","loi":{"vi":"Con xem lại tháng nào đến sau trong năm.","en":"Look again. Which month comes later in the year?"}},
            {"vi":"Sạch hơn, bớt 8 túi","en":"Cleaner, 8 bags fewer","loi":{"vi":"Con đọc lại xem số này là số túi còn thấy hay số túi đã bớt.","en":"Read again. Is this the number still found, or how many fewer?"}}],
          {"vi":"Tháng 9 có 15 túi, tháng 12 còn 8 túi, bớt 15 − 8 = 7 túi. Bờ ao ít rác hơn nên sạch hơn.","en":"September had 15 bags and December had 8, so 15 − 8 = 7 fewer. Less litter means a cleaner pond."},
          {"loai":"bang","cot":[{"vi":"Lúc","en":"When"},{"vi":"Rác","en":"Litter"}],"hang":[[{"vi":"Tháng 9","en":"September"},{"vi":"15 túi","en":"15 bags"}],[{"vi":"Tháng 12","en":"December"},{"vi":"8 túi","en":"8 bags"}]],"alt":{"vi":"Bảng số túi rác: tháng 9 là 15 túi, tháng 12 là 8 túi.","en":"Table of litter: 15 bags in September, 8 bags in December."}}),
        q("s2-hb-keep-tt6", "s2-habitats", 2,
          {"vi":"Có bao rác nặng 8 kg nằm sát bờ ao. Con nên làm gì?","en":"An 8 kg bag of rubbish is lying at the edge of a pond. What should you do?"},
          {"vi":"Nhờ người lớn dọn giúp","en":"Ask a grown-up to move it"},
          [{"vi":"Tự kéo bao rác đi","en":"Drag it away by yourself","loi":{"vi":"Bờ ao trơn, bao lại nặng. Con nghĩ xem ai giúp được.","en":"The edge is slippery and the bag is heavy. Who could help?"}},
            {"vi":"Cứ để bao rác ở đó","en":"Just leave it there","loi":{"vi":"Rác có thể rơi xuống ao. Con nghĩ tới các con vật dưới nước.","en":"It could fall into the pond. Think about the animals in the water."}}],
          {"vi":"Người lớn dọn thì bờ ao sạch cho cá, mà con không bị ngã xuống nước.","en":"When a grown-up moves it, the pond stays clean for the fish and you do not fall in."}),
        q("s2-se-know-tt5", "s2-seasons", 0,
          {"vi":"Miền Bắc đang là mùa đông. Qua hai mùa nữa thì đến mùa nào?","en":"It is winter in the north. Which season is it two seasons later?"},
          {"vi":"Mùa hạ","en":"Summer"},
          [{"vi":"Mùa xuân","en":"Spring","loi":{"vi":"Con đếm lại xem từ mùa đông tới đây đã đủ hai mùa chưa.","en":"Count again. Is this two seasons after winter?"}},
            {"vi":"Mùa thu","en":"Autumn","loi":{"vi":"Con đọc bốn mùa theo thứ tự rồi đếm từng mùa một.","en":"Say the four seasons in order and count them one by one."}}],
          {"vi":"Sau mùa đông là mùa xuân, rồi đến mùa hạ. Đếm hai mùa là tới mùa hạ.","en":"After winter comes spring, then summer. Two seasons on is summer."}),
        q("s2-se-know-tt6", "s2-seasons", 1,
          {"vi":"Bảng ghi số ngày mưa ở một nơi tại miền Nam. Chi nói tháng 2 là mùa mưa. Chi đúng không?","en":"The table shows rainy days at a place in the south. Chi says February is in the rainy season. Is Chi right?"},
          {"vi":"Sai, chỉ mưa 3 ngày","en":"No, just 3 rainy days"},
          [{"vi":"Đúng, mưa 22 ngày","en":"Yes, 22 rainy days","loi":{"vi":"Con dò lại xem số này nằm ở dòng của tháng nào.","en":"Check the table again. Which month is this number for?"}},
            {"vi":"Đúng, mưa cả năm","en":"Yes, it rains all year","loi":{"vi":"Con so số ngày mưa của hai tháng xem có gần bằng nhau không.","en":"Compare the rainy days in the two months. Are they nearly the same?"}}],
          {"vi":"Tháng 2 chỉ mưa 3 ngày, đó là mùa khô. Tháng 8 mưa 22 ngày mới là mùa mưa.","en":"February has just 3 rainy days, so it is the dry season. August, with 22, is in the rainy season."},
          {"loai":"bang","cot":[{"vi":"Tháng","en":"Month"},{"vi":"Ngày mưa","en":"Rainy days"}],"hang":[[{"vi":"Tháng 2","en":"February"},{"vi":"3","en":"3"}],[{"vi":"Tháng 8","en":"August"},{"vi":"22","en":"22"}]],"alt":{"vi":"Bảng số ngày mưa: tháng 2 có 3 ngày, tháng 8 có 22 ngày.","en":"Table of rainy days: 3 in February, 22 in August."}}),
        q("s2-se-wear-tt5", "s2-seasons", 0,
          {"vi":"Xem nhiệt kế hai ngày ở miền Bắc. Ngày nào mặc áo khoác dày, lạnh hơn ngày kia mấy độ?","en":"Look at two days in the north. Which day needs a thick coat, and how much colder is it?"},
          {"vi":"Ngày A, lạnh hơn 22 °C","en":"Day A, 22 °C colder"},
          [{"vi":"Ngày A, lạnh hơn 14 °C","en":"Day A, 14 °C colder","loi":{"vi":"Số này là số độ của một ngày. Con tìm xem hai ngày chênh nhau mấy độ.","en":"This is the reading for one day. How far apart are the two days?"}},
            {"vi":"Ngày B, lạnh hơn 22 °C","en":"Day B, 22 °C colder","loi":{"vi":"Con nhìn lại xem nhiệt kế nào chỉ số nhỏ hơn.","en":"Look again. Which thermometer shows the smaller number?"}}],
          {"vi":"Ngày A 14 °C là lạnh nên mặc áo khoác dày. Lạnh hơn ngày B 36 − 14 = 22 °C.","en":"Day A is 14 °C, so it needs a thick coat. It is 36 − 14 = 22 °C colder than day B."},
          {"loai":"nhiet-ke","cot":[{"do":14,"nhan":{"vi":"Ngày A","en":"Day A"}},{"do":36,"nhan":{"vi":"Ngày B","en":"Day B"}}],"alt":{"vi":"Hai nhiệt kế: ngày A 14 °C, ngày B 36 °C.","en":"Two thermometers: day A 14 °C, day B 36 °C."}}),
        q("s2-se-wear-tt6", "s2-seasons", 1,
          {"vi":"Đi chơi ngày nắng nóng, ba lô chỉ nên nặng nhiều nhất 2 kg. Xem bảng, con chọn ba lô nào?","en":"On a hot sunny day out, your backpack should weigh 2 kg at most. Look at the table. Which do you choose?"},
          {"vi":"Ba lô A","en":"Backpack A"},
          [{"vi":"Ba lô B","en":"Backpack B","loi":{"vi":"Ba lô này nhẹ. Con xem đồ bên trong có hợp trời nóng không.","en":"This one is light. Is what is inside right for a hot day?"}},
            {"vi":"Ba lô C","en":"Backpack C","loi":{"vi":"Đồ bên trong hợp trời nắng. Con xem lại cân nặng của ba lô.","en":"What is inside suits a sunny day. Now check how heavy it is."}}],
          {"vi":"Ba lô A có mũ che nắng, nặng đúng 2 kg. Ba lô B chỉ có áo len, ba lô C nặng quá.","en":"Backpack A has a sun hat and is exactly 2 kg. B has only a jumper, and C is too heavy."},
          {"loai":"bang","cot":[{"vi":"Ba lô","en":"Bag"},{"vi":"Đồ","en":"Inside"},{"vi":"Nặng","en":"Mass"}],"hang":[[{"vi":"A","en":"A"},{"vi":"Mũ vải","en":"Sun hat"},{"vi":"2 kg","en":"2 kg"}],[{"vi":"B","en":"B"},{"vi":"Áo len","en":"Jumper"},{"vi":"1 kg","en":"1 kg"}],[{"vi":"C","en":"C"},{"vi":"Nước","en":"Water"},{"vi":"5 kg","en":"5 kg"}]],"alt":{"vi":"Bảng: ba lô A có mũ vải, 2 kg; ba lô B có áo len, 1 kg; ba lô C có nước, 5 kg.","en":"Table: A has a sun hat, 2 kg; B has a jumper, 1 kg; C has water, 5 kg."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2KetHop1Drills };
})(typeof window === 'undefined' ? globalThis : window);

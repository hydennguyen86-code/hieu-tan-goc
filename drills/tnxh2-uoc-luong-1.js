/* Bộ luyện Tự nhiên và Xã hội 2 ước lượng, thử lại và chọn cách làm, phần 1: 4 kĩ năng, mỗi kĩ năng 2 câu, mỗi câu 3 đáp án (tt7: kết quả này có hợp lí không; tt8: chọn cách làm đúng, chưa cần ra kết quả).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop12-uoc-luong.test.js.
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
  var GOAL = { vi: 'Con nghĩ xem điều bạn nói có hợp lí không, hoặc chọn cách làm đúng.', en: 'Decide if what a friend says makes sense, or choose the right way.' };

  KL.tnxh2UocLuong1Drills = [
    {
      id: "tnxh2-ul-noi-song-mua", title: {"vi":"Tự nhiên và Xã hội 2 · Nói thế có hợp lí không: nơi sống và mùa","en":"Nature and Society 2 · Does it make sense: homes and seasons"}, goal: GOAL,
      levels: [
        lv("s2-hb-home", "Con vật hợp với nơi sống", "Animals fit their homes"),
        lv("s2-hb-keep", "Nơi sống cần gì, giữ nơi sống sạch", "What a home needs, keeping it clean"),
        lv("s2-se-know", "Các mùa ở hai miền", "Seasons in the North and South"),
        lv("s2-se-wear", "Mặc hợp thời tiết", "Dressing for the weather")
      ],
      questions: [
        q("s2-hb-home-tt7", "s2-habitats", 1,
          {"vi":"Bảng ghi bộ phận của hai con vật. Bi đoán: “Con B sống dưới nước.” Bi đoán có hợp lí không?","en":"The table lists body parts of two animals. Bi guesses: “Animal B lives in water.” Is that sensible?"},
          {"vi":"Có, vây giúp nó bơi","en":"Yes, fins help it swim"},
          [{"vi":"Không, nó sống trên cây","en":"No, it lives in trees","loi":{"vi":"Con vật ở trên cây cần gì để leo hay bay? Con đọc lại bảng nhé.","en":"What does a tree animal need to climb or fly? Read the table again."}},
            {"vi":"Không, nó sống trong rừng","en":"No, it lives in a forest","loi":{"vi":"Con đọc lại bảng xem con B có chân để đi không.","en":"Read the table again. Does animal B have legs to walk with?"}}],
          {"vi":"Vây giúp con vật bơi, mang giúp nó thở dưới nước. Vậy con B sống dưới nước.","en":"Fins help an animal swim and gills help it breathe in water. So B lives in water."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Bộ phận","en":"Body parts"}],"hang":[[{"vi":"Con A","en":"Animal A"},{"vi":"Cánh, chân","en":"Wings, legs"}],[{"vi":"Con B","en":"Animal B"},{"vi":"Vây, mang","en":"Fins, gills"}]],"alt":{"vi":"Bảng bộ phận: con A có cánh và chân, con B có vây và mang.","en":"Table of body parts: A has wings and legs, B has fins and gills."}}),
        q("s2-hb-home-tt8", "s2-habitats", 0,
          {"vi":"Con thấy một con vật lạ trong tranh. Muốn đoán nó sống ở đâu, con nhìn gì trước?","en":"You see a strange animal in a picture. What do you look at first to guess where it lives?"},
          {"vi":"Vây, chân hay cánh","en":"Fins, legs or wings"},
          [{"vi":"Màu của nó","en":"Its colour","loi":{"vi":"Cá vàng và mèo vàng cùng màu. Chúng có ở cùng một nơi không?","en":"A goldfish and a ginger cat are alike in colour. Do they live in one place?"}},
            {"vi":"Nó to hay bé","en":"If it is big or small","loi":{"vi":"Kiến và tôm con đều bé. Chúng có ở cùng một nơi không?","en":"Ants and baby prawns are both small. Do they live in one place?"}}],
          {"vi":"Vây để bơi, chân để đi, cánh để bay. Nhìn các bộ phận này con đoán được nơi sống.","en":"Fins swim, legs walk, wings fly. These parts help you guess where it lives."}),
        q("s2-hb-keep-tt7", "s2-habitats", 2,
          {"vi":"Ao làng có nhiều rác. Nam nói: “Người lớn vớt rác đi thì cá dễ sống hơn.” Có hợp lí không?","en":"The village pond has a lot of litter. Nam says: “If grown-ups clear it, the fish will live better.” Is that sensible?"},
          {"vi":"Có, nước ao sẽ sạch","en":"Yes, the water gets clean"},
          [{"vi":"Không, cá cần có rác","en":"No, fish need litter","loi":{"vi":"Rác ngâm lâu trong ao thì nước thế nào? Cá ở trong nước đó mà.","en":"What does old litter do to pond water? That is the water fish live in."}},
            {"vi":"Không, cá sống đâu cũng được","en":"No, fish can live anywhere","loi":{"vi":"Con nghĩ xem cá có khoẻ trong nước rất bẩn không.","en":"Think about it. Can fish stay healthy in very dirty water?"}}],
          {"vi":"Cá sống và thở trong nước ao. Vớt rác đi thì nước sạch hơn, cá dễ sống hơn.","en":"Fish live and breathe in the pond. With the litter gone the water is cleaner for them."}),
        q("s2-hb-keep-tt8", "s2-habitats", 2,
          {"vi":"Con thấy một tổ chim trên cành thấp. Con làm thế nào để chim được yên?","en":"You see a bird’s nest on a low branch. What should you do to leave the bird in peace?"},
          {"vi":"Đứng xa ngắm thôi","en":"Just watch from far away"},
          [{"vi":"Mang tổ về nhà nuôi","en":"Take the nest home","loi":{"vi":"Chim mẹ bay về không thấy tổ thì sao nhỉ?","en":"What if the mother bird comes back and the nest is gone?"}},
            {"vi":"Lay cành xem có trứng không","en":"Shake the branch for eggs","loi":{"vi":"Cành lay mạnh thì trứng trong tổ sẽ thế nào?","en":"If the branch shakes hard, what happens to the eggs?"}}],
          {"vi":"Tổ là nhà của chim. Con đứng xa ngắm thì chim yên tâm ở lại.","en":"The nest is the bird’s home. If you watch from far away, it feels safe to stay."}),
        q("s2-se-know-tt7", "s2-seasons", 0,
          {"vi":"Trưa tháng 12, nhiệt kế ở hai miền như hình. Tí nói: “Cả nước đang rét.” Tí nói đúng không?","en":"At noon in December the thermometers show this. Ti says: “The whole country is cold.” Is Ti right?"},
          {"vi":"Sai, miền Nam vẫn nóng","en":"No, the South is hot"},
          [{"vi":"Đúng, tháng 12 là rét","en":"Yes, December is cold","loi":{"vi":"Con đọc cả hai nhiệt kế xem hai số có gần nhau không.","en":"Read both thermometers. Are the two numbers close?"}},
            {"vi":"Sai, cả hai miền đều nóng","en":"No, both are hot","loi":{"vi":"Con nhìn lại nhiệt kế miền Bắc xem trời nóng hay rét.","en":"Look at the thermometer for the North. Is it hot or cold?"}}],
          {"vi":"Miền Bắc 14 °C là rét. Miền Nam 30 °C vẫn nóng vì ở đó không có mùa đông rét.","en":"14 °C in the North is cold. 30 °C in the South is hot, as it has no cold winter."},
          {"loai":"nhiet-ke","cot":[{"do":14,"nhan":{"vi":"Miền Bắc","en":"North"}},{"do":30,"nhan":{"vi":"Miền Nam","en":"South"}}],"alt":{"vi":"Hai nhiệt kế: miền Bắc 14 °C, miền Nam 30 °C.","en":"Two thermometers: the North 14 °C, the South 30 °C."}}),
        q("s2-se-know-tt8", "s2-seasons", 1,
          {"vi":"Ở miền Nam, con muốn biết đang là mùa mưa hay mùa khô. Con để ý điều gì?","en":"You are in the South. What tells you if it is the rainy season or the dry season?"},
          {"vi":"Mưa nhiều hay ít","en":"If it rains a lot or a little"},
          [{"vi":"Lá cây có màu gì","en":"What colour the leaves are","loi":{"vi":"Nhiều cây ở miền Nam xanh quanh năm. Lá có báo mùa cho con không?","en":"Many trees in the South are green all year. Do leaves show the season?"}},
            {"vi":"Trời có rét hay không","en":"If it is cold or not","loi":{"vi":"Miền Nam có mùa đông rét như miền Bắc không?","en":"Does the South have a cold winter like the North?"}}],
          {"vi":"Miền Nam có mùa mưa và mùa khô. Mùa mưa thì mưa nhiều, mùa khô thì ít mưa.","en":"The South has a rainy and a dry season. It rains a lot in one and little in the other."},
          {"loai":"bang","cot":[{"vi":"Miền","en":"Region"},{"vi":"Các mùa","en":"Seasons"}],"hang":[[{"vi":"Miền Bắc","en":"North"},{"vi":"Bốn mùa","en":"Four"}],[{"vi":"Miền Nam","en":"South"},{"vi":"Hai mùa","en":"Two"}]],"alt":{"vi":"Bảng: miền Bắc có bốn mùa, miền Nam có hai mùa.","en":"Table: the North has four seasons, the South has two."}}),
        q("s2-se-wear-tt7", "s2-seasons", 1,
          {"vi":"Trời nắng, nhiệt kế như hình. Bo nói: “Có nắng, mặc áo cộc là đủ ấm.” Có hợp lí không?","en":"It is sunny and the thermometer shows this. Bo says: “It is sunny, so a T-shirt is warm enough.” Is that sensible?"},
          {"vi":"Không, trời vẫn rét","en":"No, it is still cold"},
          [{"vi":"Có, cứ nắng là nóng","en":"Yes, sun means hot","loi":{"vi":"Có nắng thì có phải lúc nào cũng nóng không? Con đọc nhiệt kế nhé.","en":"Is it always hot when the sun is out? Read the thermometer."}},
            {"vi":"Có, 14 °C là nóng","en":"Yes, 14 °C is hot","loi":{"vi":"Ngày nóng nhiệt kế thường chỉ hơn 30 °C. Con so với 14 °C.","en":"On hot days it often shows over 30 °C. Compare that with 14 °C."}}],
          {"vi":"Trời có nắng nhưng 14 °C vẫn rét. Con mặc áo ấm khi ra ngoài.","en":"It is sunny, but 14 °C is still cold. Wear warm clothes outside."},
          {"loai":"nhiet-ke","cot":[{"do":14,"nhan":{"vi":"Sáng nay","en":"This morning"}}],"alt":{"vi":"Nhiệt kế sáng nay chỉ 14 °C.","en":"The thermometer this morning shows 14 °C."}}),
        q("s2-se-wear-tt8", "s2-seasons", 0,
          {"vi":"Tối nay con soạn quần áo cho sáng mai. Con làm gì để chọn đồ cho đúng?","en":"Tonight you get your clothes ready for tomorrow. What helps you choose the right ones?"},
          {"vi":"Xem dự báo thời tiết","en":"Check the weather forecast"},
          [{"vi":"Chọn bộ đẹp nhất","en":"Pick the prettiest ones","loi":{"vi":"Bộ đẹp nhất mà mỏng, sáng mai lại rét thì sao?","en":"What if the prettiest ones are thin and tomorrow is cold?"}},
            {"vi":"Chọn đồ giống hôm nay","en":"Pick the same as today","loi":{"vi":"Thời tiết sáng mai có chắc giống hôm nay không?","en":"Is tomorrow’s weather sure to be the same as today’s?"}}],
          {"vi":"Thời tiết mỗi ngày một khác. Xem dự báo thì con biết mai nóng, rét hay mưa.","en":"The weather changes from day to day. The forecast tells you if it will be hot, cold or wet."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2UocLuong1Drills };
})(typeof window === 'undefined' ? globalThis : window);

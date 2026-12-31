/* Bộ luyện Khoa học 4 cho các bài mới, phần 3: 6 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop4-bai-moi-3.test.js.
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
    'day': function (h) {
      var s = '', y = 14;
      h.o.forEach(function (c, i) {
        var m = rows(c, 32), H = 20 + m * 23;
        if (i) { s += ln(200, y, 200, y + 14, INK, 3) + poly([[193, y + 12], [207, y + 12], [200, y + 22]], INK); y += 24; }
        s += box(20, y, 360, H, '#f0f9ff', '#0369a1', 10, ' data-part="step"') + label(200, y + 28, c, 32); y += H;
      });
      return [y + 14, s];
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
    var kind = /đúng chưa/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.khoahoc4BaiMoi3Drills = [
    {
      id: "khoahoc4-bm-chuoi-thuc-an", title: {"vi":"Khoa học 4 · Chuỗi thức ăn","en":"Science 4 · Food chains"}, goal: GOAL,
      levels: [
        lv("s4-fc-read", "Đọc chuỗi thức ăn", "Reading a food chain"),
        lv("s4-fc-balance", "Một loài đổi, loài khác đổi theo", "One change leads to another")
      ],
      questions: [
        q("s4-fc-read-de1", "s4-food-chains", 1,
          {"vi":"Bảng dưới đây ghi thức ăn của vài con vật ở vườn dâu tằm. Chuỗi thức ăn nào đúng theo chiều mũi tên?","en":"The table lists what some animals eat in a mulberry garden. Which food chain follows the arrow direction?"},
          {"vi":"Lá dâu → Con tằm → Thằn lằn","en":"Mulberry leaf → Silkworm → Lizard"},
          [{"vi":"Thằn lằn → Con tằm → Lá dâu","en":"Lizard → Silkworm → Mulberry leaf","loi":{"vi":"Con đọc thử mũi tên đầu tiên: con tằm có ăn thằn lằn không?","en":"Read the first arrow: does the silkworm eat the lizard?"}},
            {"vi":"Con tằm → Lá dâu → Thằn lằn","en":"Silkworm → Mulberry leaf → Lizard","loi":{"vi":"Con đọc thử một mũi tên: cái nào là thức ăn của cái nào? Rồi so với bảng.","en":"Read one arrow aloud: which one is the food of the other? Then compare with the table."}},
            {"vi":"Lá dâu → Ong mật → Thằn lằn","en":"Mulberry leaf → Honeybee → Lizard","loi":{"vi":"Bảng không cho thấy ong mật ăn lá dâu. Con đối chiếu lại thức ăn của từng loài trong bảng.","en":"The table does not show honeybees eating mulberry leaves. Re-check each animal's food in the table."}}],
          {"vi":"Lá dâu là thực vật đứng đầu, con tằm ăn lá dâu và thằn lằn ăn con tằm nên chuỗi là Lá dâu → Con tằm → Thằn lằn.","en":"Mulberry leaf starts as a plant; silkworms eat the leaf and lizards eat silkworms: Mulberry leaf → Silkworm → Lizard."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Thức ăn","en":"Food"}],"hang":[[{"vi":"Con tằm","en":"Silkworm"},{"vi":"Lá dâu","en":"Mulberry leaf"}],[{"vi":"Thằn lằn","en":"Lizard"},{"vi":"Con tằm","en":"Silkworm"}],[{"vi":"Ong mật","en":"Honeybee"},{"vi":"Mật hoa","en":"Flower nectar"}]],"alt":{"vi":"Bảng hai cột: Con tằm ăn Lá dâu; Thằn lằn ăn Con tằm; Ong mật ăn Mật hoa.","en":"Two-column table: Silkworm eats Mulberry leaf; Lizard eats Silkworm; Honeybee eats Flower nectar."}}),
        q("s4-fc-read-de2", "s4-food-chains", 3,
          {"vi":"Một chuỗi ở vườn xoài bị che mắt xích cuối: Lá xoài → Rệp cây → ? Dựa vào bảng, sinh vật ở dấu hỏi là con nào?","en":"A mango garden chain hides its last link: Mango leaf → Aphid → ? Using the table, which animal belongs at the question mark?"},
          {"vi":"Bọ rùa","en":"Ladybird"},
          [{"vi":"Ốc sên","en":"Garden snail","loi":{"vi":"Ốc sên ăn trực tiếp lá cây chứ không ăn rệp cây. Con tìm loài dùng mắt xích đứng trước làm thức ăn.","en":"Snails eat leaves directly rather than aphids. Find the animal that eats the previous link."}},
            {"vi":"Bướm","en":"Butterfly","loi":{"vi":"Bướm hút mật hoa nên không nối trực tiếp sau rệp cây. Con đối chiếu lại thức ăn từng loài.","en":"Butterflies sip nectar and do not follow aphids. Compare each animal's food again."}},
            {"vi":"Cây xoài","en":"Mango tree","loi":{"vi":"Cây xanh tự làm thức ăn bằng ánh nắng nên đứng đầu chuỗi, không ăn rệp cây.","en":"Green plants make food from sunlight and start the chain; they do not eat aphids."}}],
          {"vi":"Mũi tên đi từ rệp cây sang con vật ăn nó. Theo bảng, bọ rùa ăn rệp cây nên dấu hỏi là Bọ rùa.","en":"The arrow points from aphid to what eats it. In the table, ladybirds eat aphids, so it is Ladybird."},
          {"loai":"bang","cot":[{"vi":"Con vật","en":"Animal"},{"vi":"Thức ăn","en":"Food"}],"hang":[[{"vi":"Bọ rùa","en":"Ladybird"},{"vi":"Rệp cây","en":"Aphid"}],[{"vi":"Ốc sên","en":"Garden snail"},{"vi":"Lá xoài","en":"Mango leaf"}],[{"vi":"Bướm","en":"Butterfly"},{"vi":"Mật hoa","en":"Flower nectar"}]],"alt":{"vi":"Bảng hai cột: Bọ rùa ăn Rệp cây; Ốc sên ăn Lá xoài; Bướm ăn Mật hoa.","en":"Two-column table: Ladybird eats Aphid; Garden snail eats Mango leaf; Butterfly eats Flower nectar."}}),
        q("s4-fc-read-tt1", "s4-food-chains", 0,
          {"vi":"Ở ao làng có bèo tấm nổi trên mặt nước, cá trắm cỏ ăn bèo tấm, còn chim bói cá bắt cá trắm cỏ nhỏ. Chuỗi thức ăn nào đúng?","en":"In a village pond, duckweed floats on top, grass carp eat duckweed, and kingfishers catch small grass carp. Which food chain is right?"},
          {"vi":"Bèo tấm → Cá trắm cỏ → Chim bói cá","en":"Duckweed → Grass carp → Kingfisher"},
          [{"vi":"Chim bói cá → Cá trắm cỏ → Bèo tấm","en":"Kingfisher → Grass carp → Duckweed","loi":{"vi":"Con đọc thử mũi tên đầu tiên: cá trắm cỏ có ăn chim không?","en":"Read the first arrow: do grass carp eat birds?"}},
            {"vi":"Cá trắm cỏ → Bèo tấm → Chim bói cá","en":"Grass carp → Duckweed → Kingfisher","loi":{"vi":"Con đọc mũi tên đầu tiên: bèo tấm có ăn cá không?","en":"Read the first arrow: does duckweed eat fish?"}},
            {"vi":"Bèo tấm → Chim bói cá → Cá trắm cỏ","en":"Duckweed → Kingfisher → Grass carp","loi":{"vi":"Mũi tên cuối chỉ chim bói cá làm thức ăn cho cá trắm cỏ. Con đọc lại xem ai ăn ai.","en":"The last arrow means grass carp eat kingfishers. Re-read who eats whom."}}],
          {"vi":"Bèo tấm là thực vật đứng đầu, mũi tên đi từ thức ăn sang con ăn nên đúng là Bèo tấm → Cá trắm cỏ → Chim bói cá.","en":"Duckweed is the plant at the start and arrows go from food to eater: Duckweed → Grass carp → Kingfisher."}),
        q("s4-fc-read-tt2", "s4-food-chains", 2,
          {"vi":"Vườn rau có chuỗi Lá bắp cải → Sâu tơ → Bọ ngựa. Nếu đổi sang chuỗi có con người ăn bắp cải luộc thì mũi tên tới con người đi từ đâu?","en":"A garden has Cabbage leaf → Caterpillar → Mantis. If changed to a chain where people eat boiled cabbage, where does the arrow to people start?"},
          {"vi":"Đi từ lá bắp cải tới con người","en":"From cabbage leaf to people"},
          [{"vi":"Đi từ bọ ngựa tới con người","en":"From mantis to people","loi":{"vi":"Đề nói con người ăn rau bắp cải chứ không ăn bọ ngựa. Mũi tên chỉ đi từ đúng thức ăn sang người ăn.","en":"People eat cabbage, not mantises. Arrows connect only the actual food to its eater."}},
            {"vi":"Đi từ sâu tơ tới con người","en":"From caterpillar to people","loi":{"vi":"Mũi tên từ sâu tơ nghĩa là con người ăn sâu tơ. Con xem lại thức ăn của con người trong đề.","en":"An arrow from the caterpillar means people eat caterpillars. Re-check what people eat here."}},
            {"vi":"Đi từ con người sang lá bắp cải","en":"From people to cabbage leaf","loi":{"vi":"Con đọc thử mũi tên này: bắp cải có ăn con người không?","en":"Read this arrow: does the cabbage eat people?"}}],
          {"vi":"Con người ăn trực tiếp lá bắp cải nên chuỗi mới là Lá bắp cải → Con người; mũi tên đi từ lá bắp cải tới con người.","en":"People eat cabbage directly, so the new chain is Cabbage leaf → People, with the arrow from cabbage leaf to people."}),
        q("s4-fc-balance-de1", "s4-food-chains", 2,
          {"vi":"Đầm sen có chuỗi Tảo lục → Cá rô đồng → Cò trắng. Biểu đồ ghi số cò trắng quan sát được qua ba năm. Lúc đầu số cá rô đồng có thể thay đổi thế nào?","en":"A lotus pond has Green algae → Climbing perch → Egret. The bar chart shows egret counts over three years. At first, how might perch numbers change?"},
          {"vi":"Tăng lên vì ít cò trắng săn bắt","en":"Increase as fewer egrets hunt them"},
          [{"vi":"Giảm đi vì thiếu cò trắng sống cùng","en":"Decrease without egrets nearby","loi":{"vi":"Cò trắng là loài ăn cá rô đồng chứ không phải thức ăn của cá. Con xem lại hướng mũi tên.","en":"Egrets eat perch rather than feeding them. Check the arrow direction again."}},
            {"vi":"Không đổi vì cá vẫn còn tảo lục","en":"Stay equal as algae remain","loi":{"vi":"Cá có đủ tảo để ăn. Nhưng số con vật ăn cá thì sao? Con nhìn lại biểu đồ.","en":"The fish have enough algae. But what about the animals that eat them? Look at the chart again."}},
            {"vi":"Biến mất ngay trong năm thứ ba","en":"Vanish at once in year three","loi":{"vi":"Ít kẻ săn bắt không làm cá biến mất. Con nhìn lại chiều tăng giảm trên biểu đồ.","en":"Having fewer hunters does not wipe fish out. Look again at the trend in the chart."}}],
          {"vi":"Biểu đồ cho thấy cò trắng giảm mạnh từ 30 xuống 5 con. Ít kẻ săn bắt nên lúc đầu số cá rô đồng có thể tăng lên.","en":"The chart shows egrets falling from 30 to 5. With fewer predators, climbing perch numbers may increase at first."},
          {"loai":"cot","donVi":{"vi":"con","en":"birds"},"vach":5,"cot":[{"so":30,"nhan":{"vi":"Năm 1","en":"Year 1"}},{"so":20,"nhan":{"vi":"Năm 2","en":"Year 2"}},{"so":5,"nhan":{"vi":"Năm 3","en":"Year 3"}}],"alt":{"vi":"Biểu đồ cột số cò trắng: Năm 1 là 30 con, Năm 2 là 20 con, Năm 3 là 5 con.","en":"Bar chart of egret counts: Year 1 has 30, Year 2 has 20, Year 3 has 5 birds."}}),
        q("s4-fc-balance-de2", "s4-food-chains", 0,
          {"vi":"Ruộng ngô có chuỗi Lá ngô → Sâu đục thân → Chim chìa vôi. Lúc đầu thấy sâu đục thân tăng vọt bất thường. Điều nào dưới đây có thể vừa xảy ra?","en":"A maize field has Maize leaf → Stem borer → Wagtail. At first, stem borers suddenly surge. Which event below might have just happened?"},
          {"vi":"Chim chìa vôi bị giảm mạnh","en":"Wagtail numbers dropped sharply"},
          [{"vi":"Chim chìa vôi tăng lên rất nhiều","en":"Wagtail numbers grew very high","loi":{"vi":"Chim chìa vôi ăn sâu đục thân. Nếu chim tăng mạnh thì lượng sâu bị bắt ăn sẽ nhiều hơn.","en":"Wagtails eat stem borers. More wagtails would mean more borers get eaten."}},
            {"vi":"Lá ngô trong ruộng bị héo sạch","en":"All maize leaves dried away","loi":{"vi":"Sâu đục thân cần cây ngô làm thức ăn. Nếu hết lá ngô thì sâu khó mà tăng vọt được.","en":"Stem borers need maize for food. Without leaves, borers could hardly surge."}},
            {"vi":"Chuỗi thức ăn không có thay đổi gì","en":"Nothing changed in the food chain","loi":{"vi":"Sâu nhiều lên hẳn thì phải có lí do. Con xem loài nào ăn sâu, loài nào bị sâu ăn.","en":"Borers do not surge without a reason. Look at what eats them and what they eat."}}],
          {"vi":"Chim chìa vôi săn sâu đục thân. Khi số chim giảm mạnh, sâu ít bị ăn nên lúc đầu có thể tăng vọt.","en":"Wagtails hunt stem borers. When wagtail numbers drop sharply, fewer borers are eaten so they may surge at first."}),
        q("s4-fc-balance-tt1", "s4-food-chains", 3,
          {"vi":"Đồi cỏ có chuỗi Cỏ → Thỏ → Đại bàng. Năm nay hạn hán, cỏ chết gần hết. Chuyện gì dễ xảy ra?","en":"A grassy hill has Grass → Rabbit → Eagle. A drought this year killed most of the grass. What is likely to happen?"},
          {"vi":"Thỏ ít đi, rồi đại bàng cũng ít đi","en":"Fewer rabbits, then fewer eagles too"},
          [{"vi":"Thỏ ít đi, đại bàng vẫn như cũ","en":"Fewer rabbits, but as many eagles","loi":{"vi":"Con đi tiếp theo mũi tên: đại bàng ăn con gì?","en":"Follow the next arrow: what do eagles eat?"}},
            {"vi":"Thỏ vẫn như cũ, đại bàng ít đi","en":"As many rabbits, but fewer eagles","loi":{"vi":"Thỏ ăn gì trong chuỗi này? Con xem thứ ấy còn nhiều không.","en":"What do rabbits eat in this chain? Check whether there is still a lot of it."}},
            {"vi":"Không loài nào đổi, vì chỉ cỏ bị chết","en":"No change, as only the grass died","loi":{"vi":"Cỏ là thức ăn của con vật nào? Con đọc lại mũi tên đầu tiên.","en":"Which animal eats the grass? Read the first arrow again."}}],
          {"vi":"Cỏ đứng đầu chuỗi. Cỏ chết thì thỏ thiếu thức ăn nên ít đi. Ít thỏ thì đại bàng cũng thiếu mồi.","en":"Grass is at the start of the chain. Without it, rabbits lack food and their number falls. Then eagles have less to eat too."}),
        q("s4-fc-balance-tt2", "s4-food-chains", 1,
          {"vi":"Ruộng lúa non có chuỗi Lúa non → Ốc bươu vàng → Vịt. Nếu bác nông dân thả thêm vịt vào ruộng thì lúc đầu lúa non có thể thế nào?","en":"A young rice field has Young rice → Apple snail → Duck. If the farmer lets more ducks into the field, what may happen to the young rice at first?"},
          {"vi":"Bị ăn ít hơn vì ốc ít đi","en":"Less is eaten, as there are fewer snails"},
          [{"vi":"Bị ăn nhiều hơn vì ốc nhiều lên","en":"More is eaten, as there are more snails","loi":{"vi":"Vịt ăn con gì? Thêm vịt thì con ấy nhiều lên hay ít đi?","en":"What do ducks eat? With more ducks, will there be more of it or less?"}},
            {"vi":"Như cũ vì vịt không ăn lúa non","en":"No change, as ducks do not eat young rice","loi":{"vi":"Trong chuỗi này vịt không ăn lúa, nhưng vịt ăn con vật nào đang ăn lúa?","en":"In this chain ducks do not eat rice. But which rice-eating animal do they eat?"}},
            {"vi":"Như cũ vì ốc vẫn đủ lúa để ăn","en":"No change, as snails still have rice","loi":{"vi":"Con nghĩ xem số ốc còn như trước không khi có thêm vịt.","en":"Think: will there still be as many snails when more ducks come?"}}],
          {"vi":"Thêm vịt thì ốc bị ăn nhiều hơn nên ít đi. Ốc ít thì lúa non đỡ bị cắn. Nhiều nơi thả vịt để bớt ốc.","en":"More ducks eat more snails, so there are fewer snails. Then less young rice is eaten. Farmers in many places use ducks this way."})
      ]
    },
    {
      id: "khoahoc4-bm-giu-nhiet", title: {"vi":"Khoa học 4 · Giữ nóng, giữ lạnh","en":"Science 4 · Keeping things hot or cold"}, goal: GOAL,
      levels: [
        lv("s4-kh-conduct", "Dẫn nhiệt tốt và kém", "Good and poor conductors"),
        lv("s4-kh-insulate", "Giữ nóng, giữ lạnh", "Keeping heat in or out")
      ],
      questions: [
        q("s4-kh-conduct-de1", "s4-keep-heat", 1,
          {"vi":"Ba thanh dài và to bằng nhau được cắm vào cùng một chậu nước ấm. Đầu trên mỗi thanh gắn một mẩu bơ. Bảng ghi lúc bơ bắt đầu chảy. Thanh nào dẫn nhiệt tốt nhất?","en":"Three rods of the same size stand in one tub of warm water. Each has a bit of butter on top. The table shows when the butter starts to melt. Which rod conducts heat best?"},
          {"vi":"Thanh A","en":"Rod A"},
          [{"vi":"Thanh B","en":"Rod B","loi":{"vi":"Bơ trên thanh này chảy sớm hay muộn nhất? Nhiệt phải đi từ đâu tới bơ?","en":"Does the butter here melt first or last? Where must the heat travel from?"}},
            {"vi":"Thanh C","en":"Rod C","loi":{"vi":"Con so số phút của thanh này với hai thanh kia.","en":"Compare the minutes for this rod with the other two."}},
            {"vi":"Ba thanh như nhau","en":"All three are equal","loi":{"vi":"Cùng một chậu nước ấm, nhưng số phút trong bảng có giống nhau không?","en":"The water is the same, but are the minutes in the table the same?"}}],
          {"vi":"Nhiệt đi từ nước ấm lên đầu thanh rồi mới làm bơ chảy. Thanh A mất ít phút nhất nên nhiệt đi qua nhanh nhất.","en":"Heat travels from the warm water up the rod and then melts the butter. Rod A takes the fewest minutes, so heat moves through it fastest."},
          {"loai":"bang","cot":[{"vi":"Thanh","en":"Rod"},{"vi":"Bơ chảy sau","en":"Butter melts after"}],"hang":[[{"vi":"Thanh A","en":"Rod A"},{"vi":"2 phút","en":"2 minutes"}],[{"vi":"Thanh B","en":"Rod B"},{"vi":"15 phút","en":"15 minutes"}],[{"vi":"Thanh C","en":"Rod C"},{"vi":"5 phút","en":"5 minutes"}]],"alt":{"vi":"Bảng thời gian bơ bắt đầu chảy: Thanh A sau 2 phút; Thanh B sau 15 phút; Thanh C sau 5 phút","en":"Table of when the butter starts to melt: Rod A after 2 minutes; Rod B after 15 minutes; Rod C after 5 minutes"}}),
        q("s4-kh-conduct-de2", "s4-keep-heat", 3,
          {"vi":"Bảng dưới đây ghi vật liệu ba bộ phận của chiếc bàn là. Vì sao mặt đế bàn là làm bằng nhôm mà không làm bằng nhựa cứng?","en":"The table lists materials for three parts of a clothes iron. Why is the soleplate made of aluminium instead of hard plastic?"},
          {"vi":"Nhôm dẫn nhiệt nhanh sang quần áo","en":"Aluminium passes heat fast to cloth"},
          [{"vi":"Nhựa dẫn nhiệt nhanh hơn cả nhôm","en":"Plastic conducts heat faster than metal","loi":{"vi":"Con nhớ lại nhóm vật dẫn nhiệt tốt và kém: kim loại hay nhựa truyền nhiệt nhanh hơn?","en":"Recall good and poor conductors: does metal or plastic carry heat faster?"}},
            {"vi":"Nhôm chặn nhiệt để đế luôn mát","en":"Aluminium blocks heat to stay cool","loi":{"vi":"Nếu đế luôn mát thì bàn là có làm phẳng vải được không?","en":"If the soleplate stayed cool, could the iron smooth the cloth?"}},
            {"vi":"Nhôm nhẹ hơn nên đỡ mỏi tay","en":"Aluminium is lighter to lift","loi":{"vi":"Nhẹ hay nặng có làm vải nóng lên không? Con nghĩ xem vải cần nhận thứ gì để phẳng.","en":"Does the weight make the cloth hot? Think what the cloth needs to get smooth."}}],
          {"vi":"Nhôm dẫn nhiệt tốt giúp nhiệt truyền nhanh và đều từ bàn là sang quần áo; nhựa dẫn nhiệt kém dùng làm tay cầm.","en":"Aluminium conducts heat well to warm clothes quickly; poor-conducting plastic is used for the handle."},
          {"loai":"bang","cot":[{"vi":"Bộ phận","en":"Part"},{"vi":"Vật liệu","en":"Material"}],"hang":[[{"vi":"Mặt đế là","en":"Soleplate"},{"vi":"Nhôm","en":"Aluminium"}],[{"vi":"Tay cầm","en":"Handle"},{"vi":"Nhựa cứng","en":"Hard plastic"}],[{"vi":"Vỏ dây","en":"Cord wrap"},{"vi":"Vải dày","en":"Thick cloth"}]],"alt":{"vi":"Bảng hai cột: Mặt đế là bằng Nhôm; Tay cầm bằng Nhựa cứng; Vỏ dây bằng Vải dày.","en":"Two-column table: Soleplate made of Aluminium; Handle made of Hard plastic; Cord wrap made of Thick cloth."}}),
        q("s4-kh-conduct-tt1", "s4-keep-heat", 0,
          {"vi":"Hai viên đá giống nhau: một viên đặt trên khay nhôm, một viên đặt trên thớt gỗ. Khay và thớt dày như nhau, để trong phòng từ sáng. Viên nào tan nhanh hơn?","en":"Two identical ice cubes: one sits on an aluminium tray, one on a wooden board. The tray and board are equally thick and have been in the room since morning. Which cube melts faster?"},
          {"vi":"Viên trên khay nhôm, vì nhiệt tới đá nhanh","en":"The one on the tray: heat gets to it fast"},
          [{"vi":"Viên trên khay nhôm, vì nhôm nóng hơn gỗ","en":"The one on the tray: the tray is hotter","loi":{"vi":"Khay và thớt để cùng phòng từ sáng. Nhiệt độ của chúng có khác nhau không?","en":"The tray and board have been in the same room since morning. Are their temperatures different?"}},
            {"vi":"Viên trên thớt gỗ, vì sờ gỗ ấm hơn","en":"The one on the board: wood feels warmer","loi":{"vi":"Cảm giác ở tay chưa cho biết nhiệt độ. Con nghĩ xem nhiệt đi qua vật nào nhanh.","en":"How it feels does not tell you the temperature. Think which one lets heat through faster."}},
            {"vi":"Tan như nhau, vì cùng một phòng","en":"Both the same: it is the same room","loi":{"vi":"Cùng phòng, nhưng thứ chạm vào viên đá có giống nhau không?","en":"It is the same room, but is the thing touching each cube the same?"}}],
          {"vi":"Khay và thớt bằng nhiệt độ nhau. Nhôm dẫn nhiệt tốt nên đưa nhiệt tới viên đá nhanh, đá tan nhanh hơn.","en":"The tray and board are at the same temperature. Aluminium conducts heat well, so it brings heat to the ice faster and the ice melts sooner."}),
        q("s4-kh-conduct-tt2", "s4-keep-heat", 2,
          {"vi":"Khay nướng bánh bằng thép giúp nhiệt từ lò truyền vào bột bánh nhanh. Nếu thay bằng khay cùng độ dày làm từ vật dẫn nhiệt kém hơn thì nhiệt truyền vào bánh thế nào?","en":"A steel baking tray carries oven heat into batter quickly. If swapped for a tray of equal thickness made of a poorer conductor, how does heat reach the batter?"},
          {"vi":"Truyền nhiệt vào bánh chậm hơn","en":"Heat reaches the batter more slowly"},
          [{"vi":"Truyền nhiệt vào bánh nhanh gấp đôi","en":"Heat reaches the batter twice as fast","loi":{"vi":"Vật dẫn nhiệt kém cho nhiệt đi qua chậm lại chứ không nhanh hơn kim loại.","en":"A poorer conductor lets heat pass more slowly, not faster than metal."}},
            {"vi":"Bị chặn hoàn toàn nên bánh không ấm","en":"Blocked completely so batter stays cold","loi":{"vi":"Vật dẫn nhiệt kém làm nhiệt truyền chậm chứ không chặn hết hoàn toàn.","en":"Poor conductors slow heat down; they do not stop heat completely."}},
            {"vi":"Giữ nguyên tốc độ vì cùng một lò","en":"Stays the same speed in the same oven","loi":{"vi":"Dù cùng nhiệt độ lò, tốc độ nhiệt đi qua thành khay vẫn phụ thuộc vật liệu làm khay.","en":"Even in the same oven, how fast heat crosses the tray depends on its material."}}],
          {"vi":"Trước đó thép dẫn nhiệt tốt nên truyền nhanh; đổi sang vật dẫn nhiệt kém hơn thì nhiệt vẫn đi qua nhưng chậm hơn.","en":"Steel conducts well so heat moved fast; switching to a poorer conductor lets heat pass more slowly."}),
        q("s4-kh-insulate-de1", "s4-keep-heat", 2,
          {"vi":"Bảng ghi nhiệt độ hai cốc nước ấm đặt trong phòng 26 °C. Cốc nào giữ nóng tốt hơn và vì sao?","en":"The table records two warm water cups in a 26 °C room. Which cup stays warm better and why?"},
          {"vi":"Cốc bọc len vì nhiệt thoát chậm hơn","en":"Wool cup as heat escapes more slowly"},
          [{"vi":"Cốc trần vì nhiệt độ giảm nhanh hơn","en":"Plain cup as its reading drops faster","loi":{"vi":"Giữ nóng tốt nghĩa là nước nguội đi chậm hơn. Con so sánh độ giảm nhiệt độ của hai cốc sau 20 phút.","en":"Keeping warm means cooling more slowly. Compare how much each cup cooled after 20 minutes."}},
            {"vi":"Cốc bọc len vì len tự làm nước ấm lên","en":"Wool cup as wool warms the water up","loi":{"vi":"Con nhìn lại dãy số của cốc bọc len: nhiệt độ đang tăng lên hay vẫn giảm dần?","en":"Check the wool cup readings again: is the temperature rising or still falling?"}},
            {"vi":"Hai cốc như nhau vì cùng đặt ở 26 °C","en":"Both are equal in the same 26 °C room","loi":{"vi":"Cả hai đều tiến về 26 °C nhưng tốc độ nguội khác nhau. Con đối chiếu số đo ở phút thứ 20.","en":"Both move towards 26 °C, yet at different speeds. Compare the readings at minute 20."}}],
          {"vi":"Sau 20 phút, cốc bọc len chỉ giảm 7 °C (còn 41 °C), còn cốc trần giảm 14 °C (còn 34 °C) vì len dẫn nhiệt kém.","en":"After 20 minutes, the wool cup drops 7 °C (to 41 °C) while the plain cup drops 14 °C (to 34 °C) because wool conducts poorly."},
          {"loai":"bang","cot":[{"vi":"Phút","en":"Min"},{"vi":"Cốc len","en":"Wool cup"},{"vi":"Cốc trần","en":"Plain cup"}],"hang":[["0","48 °C","48 °C"],["10","44 °C","39 °C"],["20","41 °C","34 °C"]],"alt":{"vi":"Bảng 3 cột: phút 0 hai cốc đều 48 °C; phút 10 cốc len 44 °C, cốc trần 39 °C; phút 20 cốc len 41 °C, cốc trần 34 °C.","en":"3-column table: at 0 min both 48 °C; at 10 min wool 44 °C, plain 39 °C; at 20 min wool 41 °C, plain 34 °C."}}),
        q("s4-kh-insulate-de2", "s4-keep-heat", 0,
          {"vi":"Hùng giải thích vì sao hộp xốp giúp đá lâu tan theo các ý dưới đây. Hùng viết đúng chưa, nếu sai thì từ bước nào?","en":"Hung explained why a foam box keeps ice from melting fast in the steps below. Is Hung right, or where does the first mistake occur?"},
          {"vi":"Sai từ bước thứ hai","en":"Wrong from the second step"},
          [{"vi":"Hùng viết đúng cả ba bước","en":"Hung wrote all three steps right","loi":{"vi":"Con đọc lại từng bước và hỏi: điều này có đúng với vật dẫn nhiệt kém không?","en":"Read each step again and ask: is this true for a poor conductor?"}},
            {"vi":"Sai từ bước đầu tiên","en":"Wrong from the first step","loi":{"vi":"So sánh nhiệt độ giữa đá viên và không khí phòng xem phát biểu mở đầu có hợp lí không.","en":"Compare the temperature of ice and room air to check if the opening statement makes sense."}},
            {"vi":"Sai từ bước thứ ba","en":"Wrong from the third step","loi":{"vi":"Đá trong hộp xốp có tan chậm hơn đá để ngoài không? Con xem lại từng bước.","en":"Does ice in a foam box melt more slowly than ice outside? Check each step again."}}],
          {"vi":"Hùng sai từ bước thứ hai vì xốp không tự sinh hơi lạnh; xốp dẫn nhiệt kém nên làm nhiệt nóng bên ngoài truyền vào chậm hơn.","en":"Hung went wrong at step two. Foam does not make cold; as a poor conductor, it slows outside heat entering."},
          {"loai":"day","o":[{"vi":"Đá lạnh hơn không khí ngoài","en":"Ice is colder than room air"},{"vi":"Xốp tự sinh hơi lạnh giữ đá","en":"Foam makes cold to keep ice"},{"vi":"Nhờ vậy đá trong hộp tan chậm","en":"So ice melts more slowly"}],"alt":{"vi":"Ba ý nối tiếp: Đá lạnh hơn không khí ngoài; Xốp tự sinh hơi lạnh giữ đá; Nhờ vậy đá trong hộp tan chậm.","en":"Three steps in order: Ice is colder than room air; Foam makes cold to keep ice; So ice melts more slowly."}}),
        q("s4-kh-insulate-tt1", "s4-keep-heat", 3,
          {"vi":"Cốc giấy đựng trà nóng thường có thêm một vòng bìa gợn sóng ôm bên ngoài. Vòng bìa ấy giúp gì cho tay người cầm?","en":"Paper cups of hot tea often have a wavy cardboard sleeve around them. How does the sleeve help the hand that holds the cup?"},
          {"vi":"Giữ một lớp khí, nhiệt tới tay chậm hơn","en":"It holds a layer of air that slows the heat"},
          [{"vi":"Chặn hết nhiệt, tay không thấy ấm chút nào","en":"It stops all heat, so nothing feels warm","loi":{"vi":"Cầm cốc lâu thì tay vẫn thấy ấm. Vậy vòng bìa có chặn được hết nhiệt không?","en":"If you hold the cup for a while, your hand still feels warm. So does the sleeve stop all the heat?"}},
            {"vi":"Tự tạo hơi lạnh làm mát bàn tay","en":"It makes cold air that cools the hand","loi":{"vi":"Bìa giấy không có điện hay đá lạnh. Con nghĩ xem trong các nếp gợn có gì.","en":"Cardboard has no power and no ice. Think what is inside the waves."}},
            {"vi":"Hút nhiệt ra để trà nguội thật nhanh","en":"It pulls heat out so tea cools very fast","loi":{"vi":"Nếu nhiệt ra nhanh thì tay cầm cốc thấy thế nào?","en":"If heat came out fast, how would the hand on the cup feel?"}}],
          {"vi":"Trong các nếp gợn có không khí đứng yên. Không khí và giấy đều dẫn nhiệt kém nên nhiệt từ trà tới tay chậm hơn.","en":"There is still air inside the waves. Air and paper both conduct heat poorly, so heat from the tea reaches the hand more slowly."}),
        q("s4-kh-insulate-tt2", "s4-keep-heat", 1,
          {"vi":"Cốc sữa mát 8 °C đặt trong phòng 28 °C (như hình) đang được quấn hai lớp khăn khô. Nếu tháo bỏ lớp khăn ra thì sau 10 phút sữa thế nào?","en":"A cool 8 °C glass of milk in a 28 °C room (shown) is wrapped in two dry cloths. If the cloths are removed, what happens after 10 minutes?"},
          {"vi":"Ấm lên nhanh hơn về gần 28 °C","en":"Warms up faster towards 28 °C"},
          [{"vi":"Lạnh lâu hơn vì không bị khăn làm ấm","en":"Stays cold longer without warm cloths","loi":{"vi":"Khăn khô có tự làm ra nhiệt không? Con xem phòng hay cốc sữa nóng hơn.","en":"Does a dry cloth make heat? Check which is warmer, the room or the milk."}},
            {"vi":"Tăng vọt lên nóng hơn cả 28 °C","en":"Shoots up hotter than 28 °C","loi":{"vi":"Nhiệt chỉ truyền từ phòng 28 °C vào sữa cho đến khi bằng nhau, không thể vượt quá nhiệt độ phòng.","en":"Heat flows from the 28 °C room until temperatures match; it cannot go past room temperature."}},
            {"vi":"Vẫn giữ nguyên 8 °C như lúc có khăn","en":"Stays at 8 °C just like when wrapped","loi":{"vi":"Không có lớp khăn cách nhiệt, nhiệt từ không khí phòng truyền trực tiếp vào thành cốc nhanh hơn.","en":"Without the cloth wrap, heat from room air enters the glass wall more quickly."}}],
          {"vi":"Trước đó khăn khô làm chậm nhiệt từ phòng 28 °C vào sữa; tháo khăn ra thì sữa nhận nhiệt nhanh hơn và ấm dần về 28 °C.","en":"The dry cloths slowed heat from the 28 °C room; removing them lets the milk warm faster towards 28 °C."},
          {"loai":"nhiet-ke","cot":[{"do":28,"nhan":{"vi":"Phòng","en":"Room"}},{"do":8,"nhan":{"vi":"Cốc sữa","en":"Milk cup"}}],"alt":{"vi":"Hai nhiệt kế: Phòng chỉ 28 °C, Cốc sữa chỉ 8 °C.","en":"Two thermometers: Room at 28 °C, Milk cup at 8 °C."}})
      ]
    },
    {
      id: "khoahoc4-bm-nam", title: {"vi":"Khoa học 4 · Nấm quanh ta","en":"Science 4 · Fungi around us"}, goal: GOAL,
      levels: [
        lv("s4-fu-nature", "Nấm sống thế nào", "How fungi live"),
        lv("s4-fu-safety", "An toàn với nấm và đồ mốc", "Staying safe with fungi and mould")
      ],
      questions: [
        q("s4-fu-nature-de1", "s4-fungi", 1,
          {"vi":"Bảng ghi điều quan sát được ở ba sinh vật trong vườn. Sinh vật nào có thể là nấm?","en":"The table shows what was seen about three living things in a garden. Which one could be a fungus?"},
          {"vi":"Sinh vật 2","en":"Living thing 2"},
          [{"vi":"Sinh vật 1","en":"Living thing 1","loi":{"vi":"Sinh vật này có lá xanh. Lá xanh dùng để làm gì?","en":"This one has green leaves. What are green leaves for?"}},
            {"vi":"Sinh vật 3","en":"Living thing 3","loi":{"vi":"Con xem cách sinh vật này tìm thức ăn. Nấm có làm được như thế không?","en":"Look at how this one gets its food. Can a fungus do that?"}},
            {"vi":"Cả ba đều là nấm","en":"All three are fungi","loi":{"vi":"Con so cột lá xanh và cột thức ăn của ba sinh vật.","en":"Compare the leaves and the food of the three living things."}}],
          {"vi":"Nấm không có lá xanh và mọc ngay trên thức ăn như gỗ mục. Sinh vật 1 là cây xanh, sinh vật 3 là động vật.","en":"A fungus has no green leaves and grows right on its food, such as rotting wood. Living thing 1 is a plant and living thing 3 is an animal."},
          {"loai":"bang","cot":[{"vi":"Số","en":"No."},{"vi":"Lá xanh","en":"Green leaves"},{"vi":"Thức ăn","en":"Food"}],"hang":[["1",{"vi":"Có","en":"Yes"},{"vi":"Tự làm","en":"Makes it"}],["2",{"vi":"Không","en":"No"},{"vi":"Gỗ mục","en":"Dead wood"}],["3",{"vi":"Không","en":"No"},{"vi":"Đi tìm lá","en":"Finds leaves"}]],"alt":{"vi":"Bảng ba sinh vật: số 1 có lá xanh, tự làm thức ăn; số 2 không có lá xanh, lấy thức ăn từ gỗ mục; số 3 không có lá xanh, đi tìm lá để ăn","en":"Table of three living things: number 1 has green leaves and makes its food; number 2 has no green leaves and feeds on dead wood; number 3 has no green leaves and goes to find leaves to eat"}}),
        q("s4-fu-nature-de2", "s4-fungi", 3,
          {"vi":"Ba cục bột cùng cao 4 cm được ủ một giờ. Bảng ghi độ cao lúc sau. Bột nở nhiều nhất khi nào?","en":"Three balls of dough, each 4 cm high, rested for one hour. The table shows their height after that. When does dough rise the most?"},
          {"vi":"Có nấm men và để chỗ ấm","en":"With yeast, in a warm place"},
          [{"vi":"Có nấm men, ấm hay lạnh như nhau","en":"With yeast, warm or cold is the same","loi":{"vi":"Con so hai cục bột có men: chúng cao bằng nhau không?","en":"Compare the two balls with yeast. Are they the same height?"}},
            {"vi":"Để chỗ ấm, có men hay không đều được","en":"In a warm place, with or without yeast","loi":{"vi":"Con so hai cục bột để chỗ ấm: chúng cao bằng nhau không?","en":"Compare the two balls in a warm place. Are they the same height?"}},
            {"vi":"Để chỗ lạnh cho bột nở từ từ","en":"In a cold place, so it rises slowly","loi":{"vi":"Con đọc độ cao của cục bột để chỗ lạnh rồi so với các cục kia.","en":"Read the height of the cold dough and compare it with the others."}}],
          {"vi":"Cục có men để chỗ ấm cao 8 cm, cao nhất. Nấm men tạo bọt khí làm bột phồng lên, ở chỗ ấm thì tạo nhanh hơn.","en":"The ball with yeast in a warm place is 8 cm high, the highest. Yeast makes gas bubbles that puff up the dough, and it works faster when warm."},
          {"loai":"bang","cot":[{"vi":"Cục bột","en":"Dough"},{"vi":"Sau 1 giờ","en":"After 1 hour"}],"hang":[[{"vi":"Có men, ấm","en":"Yeast, warm"},"8 cm"],[{"vi":"Có men, lạnh","en":"Yeast, cold"},"5 cm"],[{"vi":"Không men, ấm","en":"No yeast, warm"},"4 cm"]],"alt":{"vi":"Bảng độ cao sau 1 giờ: có men, để ấm 8 cm; có men, để lạnh 5 cm; không men, để ấm 4 cm","en":"Table of heights after 1 hour: yeast, warm 8 cm; yeast, cold 5 cm; no yeast, warm 4 cm"}}),
        q("s4-fu-nature-tt1", "s4-fungi", 0,
          {"vi":"Người trồng nấm rơm ủ rơm ướt thành đống, để ở chỗ không cần nắng. Rơm giúp gì cho nấm?","en":"To grow straw mushrooms, farmers pile up wet straw in a place that needs no sunshine. How does the straw help the mushrooms?"},
          {"vi":"Cho nấm thức ăn và giữ ẩm","en":"It gives them food and keeps them damp"},
          [{"vi":"Giữ nắng để nấm tự làm thức ăn","en":"It holds sunlight so they can make food","loi":{"vi":"Nấm có lá xanh để dùng ánh nắng không?","en":"Do mushrooms have green leaves to use sunlight?"}},
            {"vi":"Rơm ướt tự biến thành nấm","en":"Wet straw turns into mushrooms","loi":{"vi":"Nấm là sinh vật, phải mọc ra từ nấm. Con nghĩ xem nấm cần gì để lớn.","en":"Mushrooms are living things and come from other mushrooms. Think what they need to grow."}},
            {"vi":"Chỉ để cây nấm khỏi bị đổ","en":"It only stops them from falling over","loi":{"vi":"Nấm mọc nhiều ngày thì rơm mục dần. Rơm đã đi đâu?","en":"As the mushrooms grow, the straw slowly rots away. Where does it go?"}}],
          {"vi":"Nấm không tự làm ra thức ăn. Nấm lấy thức ăn từ rơm, và rơm ướt giữ chỗ ẩm cho nấm mọc.","en":"Mushrooms cannot make their own food. They feed on the straw, and wet straw keeps the place damp."}),
        q("s4-fu-nature-tt2", "s4-fungi", 2,
          {"vi":"Chiếc ghế gỗ để trong nhà khô ráo nhiều năm vẫn chắc. Nếu để ghế ngoài góc vườn ẩm suốt nhiều năm thì dễ xảy ra chuyện gì?","en":"A wooden stool stays strong for years in a dry house. If it stands in a damp corner of the garden for years, what is likely to happen?"},
          {"vi":"Nấm mọc trên gỗ, gỗ mục dần","en":"Fungi grow on it and the wood rots"},
          [{"vi":"Gỗ cứng hơn vì hút thêm nước mưa","en":"The wood gets harder as it soaks up rain","loi":{"vi":"Khúc gỗ ướt lâu ngày trong vườn thì cứng hay mềm ra?","en":"Does a log that stays wet for years get harder or softer?"}},
            {"vi":"Nấm mọc nhưng gỗ vẫn y như cũ","en":"Fungi grow but the wood stays the same","loi":{"vi":"Nấm lấy thức ăn từ đâu để lớn lên?","en":"Where do the fungi get their food to grow?"}},
            {"vi":"Ghế vẫn chắc vì gỗ đã khô từ trước","en":"It stays strong as the wood was dry before","loi":{"vi":"Gỗ khô để ngoài mưa thì có còn khô không?","en":"Does dry wood stay dry when it is out in the rain?"}}],
          {"vi":"Gỗ ẩm là chỗ nấm dễ mọc. Nấm lấy thức ăn từ gỗ nên gỗ mềm và mục dần. Vì thế nên giữ đồ gỗ khô ráo.","en":"Fungi grow easily on damp wood. They feed on it, so the wood turns soft and rots. That is why we keep wooden things dry."}),
        q("s4-fu-safety-de1", "s4-fungi", 2,
          {"vi":"Biểu đồ tranh ghi số quả cam bị mốc sau một tuần ở ba cách cất. Cách nào có nhiều quả mốc nhất và vì sao?","en":"The pictograph shows mouldy oranges after one week under three storage ways. Which way had the most mouldy fruit and why?"},
          {"vi":"Túi kín ẩm vì nấm mốc ưa nơi ẩm","en":"Damp bag as mould thrives in damp"},
          [{"vi":"Rổ thoáng vì gió mang nhiều nước","en":"Open basket as wind brings water","loi":{"vi":"Con đếm lại số hình ở từng hàng trong biểu đồ tranh xem hàng nào nhiều quả mốc nhất.","en":"Recount the icons in each row of the pictograph to see which has the most mouldy fruit."}},
            {"vi":"Tủ mát khô vì lạnh giúp mốc lớn","en":"Dry fridge as cold helps mould grow","loi":{"vi":"Con đếm số hình ở hàng này rồi so với hai hàng kia.","en":"Count the icons in this row and compare with the other two."}},
            {"vi":"Ba cách đều có số quả mốc bằng nhau","en":"All three ways had equal mouldy fruit","loi":{"vi":"Mỗi hình tròn ứng với 2 quả cam mốc; số hình ở ba hàng khác nhau rất rõ.","en":"Each icon stands for 2 mouldy oranges; the three rows clearly differ."}}],
          {"vi":"Túi kín ẩm có 4,5 × 2 = 9 quả mốc (nhiều nhất), so với rổ thoáng (4 quả) và tủ mát khô (1 quả), vì nấm mốc ưa ẩm.","en":"The damp bag has 4.5 × 2 = 9 mouldy oranges (most), versus 4 in the basket and 1 in the fridge, as mould likes damp."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"quả cam mốc","en":"mouldy oranges"},"hang":[{"soHinh":0.5,"nhan":{"vi":"Tủ mát khô","en":"Dry fridge"}},{"soHinh":2,"nhan":{"vi":"Rổ thoáng","en":"Open basket"}},{"soHinh":4.5,"nhan":{"vi":"Túi kín ẩm","en":"Damp bag"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 2 quả cam mốc: Tủ mát khô 0,5 hình; Rổ thoáng 2 hình; Túi kín ẩm 4,5 hình.","en":"Pictograph where each icon equals 2 mouldy oranges: Dry fridge 0.5; Open basket 2; Damp bag 4.5."}}),
        q("s4-fu-safety-de2", "s4-fungi", 0,
          {"vi":"Bốn đôi giày vải giống nhau được cất một tháng ở bốn chỗ như bảng. Đôi nào dễ bị mốc nhất?","en":"Four identical pairs of cloth shoes were kept for a month in the places shown. Which pair is most likely to go mouldy?"},
          {"vi":"Đôi 3","en":"Pair 3"},
          [{"vi":"Đôi 1","en":"Pair 1","loi":{"vi":"Chỗ này ấm, nhưng nấm mốc còn cần gì nữa để mọc?","en":"This place is warm. But what else does mould need to grow?"}},
            {"vi":"Đôi 2","en":"Pair 2","loi":{"vi":"Con đọc lại hàng này: có điều nào nấm mốc thích không?","en":"Read this row again. Is there anything here that mould likes?"}},
            {"vi":"Đôi 4","en":"Pair 4","loi":{"vi":"Chỗ này có một điều nấm mốc thích. Con tìm chỗ có đủ cả hai điều.","en":"This place has one thing mould likes. Look for a place that has both."}}],
          {"vi":"Nấm mốc mọc nhanh nhất ở chỗ vừa ấm vừa ẩm. Chỉ Đôi 3 ở chỗ có cả hai. Phơi khô giày rồi mới cất thì đỡ mốc.","en":"Mould grows fastest where it is both warm and damp. Only Pair 3 was in such a place. Drying shoes before storing them helps."},
          {"loai":"bang","cot":[{"vi":"Giày","en":"Shoes"},{"vi":"Chỗ cất","en":"Place"}],"hang":[[{"vi":"Đôi 1","en":"Pair 1"},{"vi":"Ấm, khô","en":"Warm, dry"}],[{"vi":"Đôi 2","en":"Pair 2"},{"vi":"Mát, khô","en":"Cool, dry"}],[{"vi":"Đôi 3","en":"Pair 3"},{"vi":"Ấm, ẩm","en":"Warm, damp"}],[{"vi":"Đôi 4","en":"Pair 4"},{"vi":"Mát, ẩm","en":"Cool, damp"}]],"alt":{"vi":"Bảng chỗ cất giày: Đôi 1 ấm, khô; Đôi 2 mát, khô; Đôi 3 ấm, ẩm; Đôi 4 mát, ẩm","en":"Table of storage places: Pair 1 warm, dry; Pair 2 cool, dry; Pair 3 warm, damp; Pair 4 cool, damp"}}),
        q("s4-fu-safety-tt1", "s4-fungi", 3,
          {"vi":"Ven đường có người bán một rổ nấm nhiều loại, nói là vừa hái trong rừng. Nhà mình nên làm gì?","en":"By the road, someone sells a basket of mixed mushrooms and says they were just picked in the forest. What should your family do?"},
          {"vi":"Không mua, vì trong rổ có thể có nấm độc","en":"Do not buy them: some may be poisonous"},
          [{"vi":"Mua về nấu thật chín cho hết độc","en":"Buy them and cook them very well","loi":{"vi":"Nhiều chất độc của nấm không mất khi nấu chín. Không ăn nấm rừng không rõ loại.","en":"Many mushroom poisons stay after cooking. Never eat wild mushrooms you are not sure about."}},
            {"vi":"Mua, rồi chỉ chọn những cây màu trắng","en":"Buy them and pick only the white ones","loi":{"vi":"Có nấm màu trắng rất độc. Nhìn màu không biết được nấm lành.","en":"Some white mushrooms are very poisonous. Colour does not tell you which are safe."}},
            {"vi":"Mua, vì người bán nói ăn thử rồi","en":"Buy them, as the seller has tried some","loi":{"vi":"Trong rổ có nhiều loại nấm. Một cây ăn được có cho biết các cây khác lành không?","en":"There are many kinds in the basket. Does one safe mushroom tell you the others are safe?"}}],
          {"vi":"Nấm hái trong rừng dễ lẫn nấm độc mà mắt thường không nhận ra. Nên ăn nấm trồng, có nơi bán rõ ràng.","en":"Mushrooms picked in the forest can include poisonous ones that nobody notices. Eat farmed mushrooms from a shop you know."}),
        q("s4-fu-safety-tt2", "s4-fungi", 1,
          {"vi":"Một hũ mứt dâu trong tủ bếp xuất hiện mảng mốc trắng trên mặt. Nếu chỉ hớt bỏ lớp mốc rồi cất hũ mứt vào tủ lạnh thì có ăn tiếp được không?","en":"A jar of strawberry jam develops white mould on top. If you just scoop off the mould and put the jar in the fridge, is the rest safe to eat?"},
          {"vi":"Không, phải bỏ cả hũ và không ngửi","en":"No, discard the whole jar, do not sniff"},
          [{"vi":"Được, vì lớp mốc trên mặt đã hớt đi","en":"Yes, as the top mould was scooped","loi":{"vi":"Mứt mềm và ẩm. Mắt có thấy được phần mốc ở bên trong không? Đồ mốc thì không ăn và không ngửi.","en":"Jam is soft and moist. Can you see mould that is inside it? Never eat or sniff mouldy food."}},
            {"vi":"Được, vì hơi lạnh tủ lạnh diệt hết mốc","en":"Yes, as fridge cold kills all mould","loi":{"vi":"Lạnh chỉ làm mốc mọc chậm lại. Mốc đã có trong hũ thì còn đó. Đồ mốc thì không ăn và không ngửi.","en":"Cold only slows mould down. Mould already in the jar stays there. Never eat or sniff mouldy food."}},
            {"vi":"Được, vì chỉ mốc đen mới có hại","en":"Yes, as only black mould is harmful","loi":{"vi":"Nhìn màu không biết được mốc có hại hay không. Đồ mốc màu nào cũng không ăn, không ngửi.","en":"Colour does not tell you if mould is harmful. Never eat or sniff mouldy food of any colour."}}],
          {"vi":"Mốc lan ngầm trong mứt mềm và tủ lạnh không diệt được mốc đã có. Phải bỏ cả hũ vào thùng rác có nắp, không ăn và không ngửi.","en":"Mould spreads through soft jam and cold cannot remove it. Discard the whole jar in a lidded bin; do not eat or sniff it."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4BaiMoi3Drills };
})(typeof window === 'undefined' ? globalThis : window);

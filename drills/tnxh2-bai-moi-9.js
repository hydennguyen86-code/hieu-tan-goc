/* Bộ luyện Tự nhiên và Xã hội 2 cho các bài mới, phần 9: 8 kĩ năng, mỗi kĩ năng thêm 4 câu (de3 đọc hình rồi nghĩ, de4 nghĩ ngược hoặc chọn, tt3 đời thực, tt4 đổi một điều hoặc xét lời bạn), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-bai-moi-13.test.js.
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
      var need = h.cot.map(function (c, i) { return Math.max.apply(null, [long(c)].concat(h.hang.map(function (r) { return long(r[i]); }))) * 13 + 16; });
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

  var KIND = { de3: 'explain', de4: 'compute', tt3: 'real-world', tt4: 'what-if' };
  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: KIND[id.slice(-3)], level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và xem lại lời một bạn.', en: 'Four questions per skill: understand, use, real life, and check a friend’s idea.' };

  KL.tnxh2BaiMoi9Drills = [
    {
      id: "tnxh2-bm-lu-sat-lo-2", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: mưa lớn, lũ và sạt lở đất (thêm)","en":"Nature and Society 2 · Practise: heavy rain, floods and landslides (more)"}, goal: GOAL,
      levels: [
        lv("s2-fl-cause", "Vì sao có lũ, sạt lở và cây giúp gì", "Why floods and landslides happen and how trees help"),
        lv("s2-fl-safety", "Nhận ra dấu hiệu nguy hiểm và giữ an toàn khi có lũ", "Spotting warning signs and staying safe in floods")
      ],
      questions: [
        q("s2-fl-cause-de3", "s2-floods-landslides", 1,
          {"vi":"Ba ngọn đồi cùng gặp một trận mưa lớn. Đồi nào dễ sạt lở nhất?","en":"The same heavy rain falls on three hills. Which hill is most likely to slide?"},
          {"vi":"Đồi M","en":"Hill M"},
          [{"vi":"Đồi N","en":"Hill N","loi":{"vi":"Đồi này ít cây. Nhưng con xem độ dốc của nó thế nào?","en":"This hill has few trees. But how steep is it?"}},
            {"vi":"Đồi P","en":"Hill P","loi":{"vi":"Đồi này rất dốc. Nhưng rễ cây trên đồi làm gì cho đất?","en":"This hill is very steep. But what do tree roots do for the soil?"}}],
          {"vi":"Đồi M vừa rất dốc vừa ít rễ cây giữ đất. Hai điều gộp lại nên đất dễ trôi nhất.","en":"Hill M is very steep and has few roots to hold the soil. Together, these make it most likely to slide."},
          {"loai":"bang","cot":[{"vi":"Đồi","en":"Hill"},{"vi":"Dốc","en":"Slope"},{"vi":"Cây","en":"Trees"}],"hang":[["M",{"vi":"Rất dốc","en":"Steep"},{"vi":"Ít","en":"Few"}],["N",{"vi":"Hơi dốc","en":"Gentle"},{"vi":"Ít","en":"Few"}],["P",{"vi":"Rất dốc","en":"Steep"},{"vi":"Nhiều","en":"Many"}]],"alt":{"vi":"Bảng: đồi M rất dốc, ít cây; đồi N hơi dốc, ít cây; đồi P rất dốc, nhiều cây.","en":"Table: hill M steep, few trees; hill N gentle, few trees; hill P steep, many trees."}}),
        q("s2-fl-cause-de4", "s2-floods-landslides", 0,
          {"vi":"Một khay đất trồng cỏ, một khay đất trống. Đặt nghiêng, tưới nước như nhau. Khay 2 là khay nào?","en":"One tray has grass, one has bare soil. Both are tilted and watered the same. Which is tray 2?"},
          {"vi":"Khay đất trống","en":"The bare soil"},
          [{"vi":"Khay trồng cỏ","en":"The one with grass","loi":{"vi":"Rễ cỏ giữ đất lại. Vậy nước chảy ra sẽ trong hay đục?","en":"Grass roots hold the soil. So is the water clear or muddy?"}},
            {"vi":"Khay nào cũng được","en":"It could be either","loi":{"vi":"Hai khay cho nước khác nhau. Con xem lại cột bên phải.","en":"The two trays give different water. Look at the right-hand column."}}],
          {"vi":"Nước đục vì cuốn theo đất. Đất trống không có rễ giữ nên trôi nhiều hơn.","en":"Muddy water is carrying soil. Bare soil has no roots to hold it, so more washes away."},
          {"loai":"bang","cot":[{"vi":"Khay","en":"Tray"},{"vi":"Nước chảy ra","en":"Water"}],"hang":[["1",{"vi":"Trong","en":"Clear"}],["2",{"vi":"Đục","en":"Muddy"}]],"alt":{"vi":"Bảng: khay 1 nước chảy ra trong, khay 2 nước chảy ra đục.","en":"Table: tray 1 gives clear water, tray 2 gives muddy water."}}),
        q("s2-fl-cause-tt3", "s2-floods-landslides", 2,
          {"vi":"Ở làng đã tạnh mưa mà nước sông vẫn dâng. Vì sao có thể như thế?","en":"The rain has stopped in the village, but the river is still rising. Why could that be?"},
          {"vi":"Nước từ núi còn đổ về","en":"Hill water is still coming"},
          [{"vi":"Cây ven sông nhả nước","en":"Riverside trees let out water","loi":{"vi":"Rễ cây hút nước hay làm sông đầy thêm?","en":"Do roots take in water or fill the river?"}},
            {"vi":"Nắng làm nước nhiều lên","en":"Sunshine makes more water","loi":{"vi":"Phơi áo ướt ngoài nắng thì nước trong áo nhiều lên hay bớt đi?","en":"Hang a wet shirt in the sun. Is there more water in it or less?"}}],
          {"vi":"Nước mưa trên cao theo suối xuống sông, tới làng chậm hơn. Tạnh mưa rồi vẫn cần tránh xa bờ sông.","en":"Rain from high ground flows down streams and reaches the village later. Stay away from the river even after rain."},
          {"loai":"day","o":[{"vi":"Ở làng: tạnh mưa","en":"Village: rain stops"},{"vi":"Nước sông vẫn dâng","en":"River still rises"},{"vi":"Vì sao: ?","en":"Why: ?"}],"alt":{"vi":"Ba ô: ở làng tạnh mưa, nước sông vẫn dâng, vì sao chưa biết.","en":"Three boxes: rain stops in the village, river still rises, reason unknown."}}),
        q("s2-fl-cause-tt4", "s2-floods-landslides", 2,
          {"vi":"Đồi trọc vừa trồng cây con hôm qua. Tú nói: “Hết lo sạt lở rồi.” Tú đúng không?","en":"Young trees were planted on a bare hill yesterday. Tu says: “No more landslides now.” Is Tu right?"},
          {"vi":"Sai, rễ cây còn ngắn","en":"No, the roots are still short"},
          [{"vi":"Đúng, đồi đã có cây","en":"Yes, there are trees now","loi":{"vi":"Cái gì của cây giữ đất? Ở cây con, phần ấy đã lớn chưa?","en":"Which part of a tree holds the soil? Is it big yet in a young tree?"}},
            {"vi":"Đúng, đồi trọc đã hết dốc","en":"Yes, the hill is flat now","loi":{"vi":"Trồng cây xong thì quả đồi có thấp xuống không?","en":"Does planting trees make a hill lower?"}}],
          {"vi":"Cây cần nhiều năm để rễ mọc dài và giữ được đất. Lúc này mưa lớn vẫn có thể gây sạt lở.","en":"Roots need years to grow long and hold the soil. Heavy rain could still cause a landslide now."}),
        q("s2-fl-safety-de3", "s2-floods-landslides", 0,
          {"vi":"Biểu đồ ghi mực nước sông hôm nay. Chiều nay con ra bờ sông chơi được không?","en":"The chart shows the river level today. Can you play by the river this evening?"},
          {"vi":"Không, nước đang dâng","en":"No, the water is rising"},
          [{"vi":"Được, nước đang rút","en":"Yes, the water is falling","loi":{"vi":"Con so cột Sáng với cột Chiều. Cột nào cao hơn?","en":"Compare the first bar with the last bar. Which is taller?"}},
            {"vi":"Được, nước vẫn như sáng","en":"Yes, it is the same as before","loi":{"vi":"Hai cột đầu và cuối có cao bằng nhau không?","en":"Are the first and last bars the same height?"}}],
          {"vi":"Mực nước từ 20 cm lên 40 cm rồi 60 cm. Nước dâng nhanh thì tránh xa bờ sông.","en":"The level goes from 20 cm to 40 cm to 60 cm. When water rises fast, stay away from the river."},
          {"loai":"cot","donVi":{"vi":"cm","en":"cm"},"vach":10,"cot":[{"so":20,"nhan":{"vi":"Sáng","en":"Morning"}},{"so":40,"nhan":{"vi":"Trưa","en":"Noon"}},{"so":60,"nhan":{"vi":"Chiều","en":"Evening"}}],"alt":{"vi":"Biểu đồ cột mực nước sông: sáng 20 cm, trưa 40 cm, chiều 60 cm.","en":"Bar chart of river level: morning 20 cm, noon 40 cm, evening 60 cm."}}),
        q("s2-fl-safety-de4", "s2-floods-landslides", 1,
          {"vi":"Cả nhà sắp lên chỗ cao tránh lũ, chỉ mang được một túi. Nên mang túi nào?","en":"Your family is moving to high ground. You can take only one bag. Which one?"},
          {"vi":"Túi 1","en":"Bag 1"},
          [{"vi":"Túi 2","en":"Bag 2","loi":{"vi":"Túi này có đèn rồi. Khát nước thì cả nhà uống gì?","en":"This bag has a torch. What will everyone drink?"}},
            {"vi":"Túi 3","en":"Bag 3","loi":{"vi":"Đồ trong túi này để chơi. Trời tối và khát thì có giúp được không?","en":"These things are for playing. Do they help when it is dark and you are thirsty?"}}],
          {"vi":"Nước lũ rất bẩn, không uống được. Cả nhà cần nước sạch, và đèn pin để soi lúc trời tối.","en":"Flood water is dirty and not safe to drink. The family needs clean water, and a torch for the dark."},
          {"loai":"bang","cot":[{"vi":"Túi","en":"Bag"},{"vi":"Đồ bên trong","en":"Inside"}],"hang":[["1",{"vi":"Nước sạch, đèn pin","en":"Clean water, torch"}],["2",{"vi":"Đèn pin, truyện","en":"Torch, comics"}],["3",{"vi":"Bóng, diều","en":"Ball, kite"}]],"alt":{"vi":"Bảng: túi 1 nước sạch, đèn pin; túi 2 đèn pin, truyện; túi 3 bóng, diều.","en":"Table: bag 1 clean water, torch; bag 2 torch, comics; bag 3 ball, kite."}}),
        q("s2-fl-safety-tt3", "s2-floods-landslides", 1,
          {"vi":"Bố đưa con đi học. Đoạn đường phía trước ngập, nước đục không thấy đáy. Hai bố con nên làm gì?","en":"Dad is taking you to school. The road ahead is flooded and muddy. What should you both do?"},
          {"vi":"Quay lại, chọn đường khác","en":"Turn back, go another way"},
          [{"vi":"Bố dắt con lội qua","en":"Dad leads you through","loi":{"vi":"Có người lớn thì chỗ hố sâu dưới nước đục có hiện ra không?","en":"With an adult there, can you see a deep hole under muddy water?"}},
            {"vi":"Đi theo sau xe tải","en":"Follow a lorry","loi":{"vi":"Xe tải cao và nặng. Người và xe máy có đứng vững như thế không?","en":"A lorry is tall and heavy. Are people and motorbikes as steady?"}}],
          {"vi":"Dưới nước đục có thể có hố sâu, nước chảy dễ cuốn ngã. Người lớn cũng không nên lội qua.","en":"Muddy water can hide deep holes, and moving water can knock you over. Adults should not walk through either."}),
        q("s2-fl-safety-tt4", "s2-floods-landslides", 0,
          {"vi":"Nửa đêm loa báo lũ về. Lan nói: “Gọi cả nhà dậy đi ngay.” Lan đúng không?","en":"At midnight a loudspeaker warns of a flood. Lan says: “Wake everyone and go now.” Is Lan right?"},
          {"vi":"Đúng, nước dâng rất nhanh","en":"Yes, water rises very fast"},
          [{"vi":"Sai, đợi sáng hãy đi","en":"No, wait until morning","loi":{"vi":"Từ giờ tới sáng còn lâu. Trong lúc ấy nước sông có đứng yên không?","en":"Morning is a long way off. Will the river stay still until then?"}},
            {"vi":"Sai, để người lớn đi thôi","en":"No, only adults should go","loi":{"vi":"Trẻ em ở lại nhà thì có an toàn không?","en":"Would children be safe if they stayed at home?"}}],
          {"vi":"Lũ có thể về lúc trời tối. Nghe báo là cả nhà cùng lên chỗ cao, nhớ mang đèn pin.","en":"A flood can come in the dark. When you hear the warning, everyone goes to high ground together. Take a torch."})
      ]
    },
    {
      id: "tnxh2-bm-bien-bao-2", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: biển báo và đi xe an toàn (thêm)","en":"Nature and Society 2 · Practise: road signs and safe travel (more)"}, goal: GOAL,
      levels: [
        lv("s2-ts-signs", "Nhận ra nhóm biển báo qua hình dạng và màu", "Telling sign types by shape and colour"),
        lv("s2-ts-safe-travel", "An toàn khi đi xe máy, xe buýt và đò", "Staying safe on motorbikes, buses and boats")
      ],
      questions: [
        q("s2-ts-signs-de3", "s2-traffic-signs", 2,
          {"vi":"Mỗi hình là một biển báo gặp trên đường. Có mấy biển không phải biển cấm?","en":"Each picture is one sign seen on the way. How many are not ban signs?"},
          {"vi":"6 biển","en":"6 signs"},
          [{"vi":"3 biển","en":"3 signs","loi":{"vi":"Đó là số biển hình tròn viền đỏ. Chúng thuộc nhóm nào?","en":"That is the number of red-edged circles. Which group are they?"}},
            {"vi":"9 biển","en":"9 signs","loi":{"vi":"Đó là tất cả các biển. Có nhóm nào cần bỏ ra không?","en":"That is every sign. Is there a group to leave out?"}}],
          {"vi":"Hình tròn viền đỏ là biển cấm, có 3 biển. Còn lại 2 + 4 = 6 biển.","en":"Red-edged circles are ban signs, and there are 3. The others are 2 + 4 = 6 signs."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"biển báo","en":"sign"},"hang":[{"soHinh":3,"nhan":{"vi":"Tròn đỏ","en":"Red circle"}},{"soHinh":2,"nhan":{"vi":"Tam giác","en":"Triangle"}},{"soHinh":4,"nhan":{"vi":"Vuông xanh","en":"Blue square"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 1 biển báo: tròn viền đỏ 3, tam giác vàng 2, vuông xanh 4.","en":"Picture graph, each picture is 1 sign: red-edged circle 3, yellow triangle 2, blue square 4."}}),
        q("s2-ts-signs-de4", "s2-traffic-signs", 2,
          {"vi":"Bạn Bi chép hình của ba nhóm biển báo nhưng nhầm một dòng. Dòng nào nhầm?","en":"Bi wrote down the shapes of three groups of signs. One row is wrong. Which one?"},
          {"vi":"Dòng biển nguy hiểm","en":"The warning row"},
          [{"vi":"Dòng biển cấm","en":"The ban sign row","loi":{"vi":"Con nhớ biển cấm xe đạp. Viền của nó cong tròn hay có góc?","en":"Think of the “no bicycles” sign. Is its edge round, or does it have corners?"}},
            {"vi":"Dòng biển chỉ dẫn","en":"The guide sign row","loi":{"vi":"Con nhớ biển chỉ chỗ đỗ xe có chữ P. Nó có mấy góc?","en":"Think of the parking sign with a P. How many corners does it have?"}}],
          {"vi":"Biển nguy hiểm có hình tam giác, viền đỏ, nền vàng, không phải hình chữ nhật.","en":"Warning signs are triangles with a red edge and yellow inside, not rectangles."},
          {"loai":"bang","cot":[{"vi":"Nhóm biển","en":"Group"},{"vi":"Hình","en":"Shape"}],"hang":[[{"vi":"Cấm","en":"Ban"},{"vi":"Tròn","en":"Circle"}],[{"vi":"Nguy hiểm","en":"Warning"},{"vi":"Chữ nhật","en":"Rectangle"}],[{"vi":"Chỉ dẫn","en":"Guide"},{"vi":"Vuông","en":"Square"}]],"alt":{"vi":"Bảng Bi chép: biển cấm hình tròn, biển nguy hiểm hình chữ nhật, biển chỉ dẫn hình vuông.","en":"Bi’s table: ban signs circle, warning signs rectangle, guide signs square."}}),
        q("s2-ts-signs-tt3", "s2-traffic-signs", 0,
          {"vi":"Một biển báo cũ đã phai hết màu. Con vẫn đoán được nó thuộc nhóm nào?","en":"An old road sign has lost all its colour. Which group can you still tell it belongs to?"},
          {"vi":"Biển báo nguy hiểm","en":"Warning signs"},
          [{"vi":"Biển báo cấm","en":"Ban signs","loi":{"vi":"Biển của nhóm này tròn hay có góc?","en":"Are signs in this group round, or do they have corners?"}},
            {"vi":"Biển chỉ dẫn","en":"Guide signs","loi":{"vi":"Biển của nhóm này có mấy góc? Con so với bảng.","en":"How many corners do signs in this group have? Compare with the table."}}],
          {"vi":"Màu mất rồi nhưng hình còn. Trong ba nhóm con học, chỉ nhóm này có hình tam giác.","en":"The colour is gone but the shape is still there. Of the three groups, only this one uses triangles."},
          {"loai":"bang","cot":[{"vi":"Biển cũ","en":"Old sign"},{"vi":"Còn thấy","en":"You can see"}],"hang":[[{"vi":"Màu","en":"Colour"},{"vi":"Không rõ","en":"Not clear"}],[{"vi":"Hình","en":"Shape"},{"vi":"Tam giác","en":"Triangle"}]],"alt":{"vi":"Bảng biển cũ: màu không rõ, hình tam giác.","en":"Old sign table: colour not clear, shape triangle."}}),
        q("s2-ts-signs-tt4", "s2-traffic-signs", 1,
          {"vi":"Bi muốn vẽ một biển báo cấm nhưng vẽ như bảng. Bi cần sửa gì?","en":"Bi wants to draw a ban sign but draws it as in the table. What must Bi change?"},
          {"vi":"Đổi thành hình tròn","en":"Make it a circle"},
          [{"vi":"Đổi thành hình vuông","en":"Make it a square","loi":{"vi":"Biển hình vuông thường cấm hay chỉ dẫn cho mình?","en":"Do square signs usually ban things or guide you?"}},
            {"vi":"Đổi viền sang xanh","en":"Make the edge blue","loi":{"vi":"Biển cấm có viền màu gì? Bi đã tô đúng màu đó chưa?","en":"What colour is the edge of a ban sign? Has Bi used it?"}}],
          {"vi":"Biển cấm thường tròn, viền đỏ, nền trắng. Bi tô đúng màu, chỉ sai hình.","en":"Ban signs are usually round with a red edge and white inside. Bi’s colours are right, but the shape is wrong."},
          {"loai":"bang","cot":[{"vi":"Phần","en":"Part"},{"vi":"Bi vẽ","en":"Bi draws"}],"hang":[[{"vi":"Hình","en":"Shape"},{"vi":"Tam giác","en":"Triangle"}],[{"vi":"Viền","en":"Edge"},{"vi":"Đỏ","en":"Red"}],[{"vi":"Nền","en":"Inside"},{"vi":"Trắng","en":"White"}]],"alt":{"vi":"Bảng Bi vẽ: hình tam giác, viền đỏ, nền trắng.","en":"Bi’s drawing: shape triangle, edge red, inside white."}}),
        q("s2-ts-safe-travel-de3", "s2-traffic-signs", 1,
          {"vi":"Ba bạn đi đò cùng người lớn. Có mấy bạn đã làm đủ cả hai điều an toàn?","en":"Three children are on a boat with adults. How many are doing both safe things?"},
          {"vi":"1 bạn","en":"1 child"},
          [{"vi":"2 bạn","en":"2 children","loi":{"vi":"Con xem từng hàng, cả hai cột. Hàng nào có chỗ chưa an toàn?","en":"Check each row, both columns. Which rows have something unsafe?"}},
            {"vi":"3 bạn","en":"3 children","loi":{"vi":"Có bạn nào đứng dậy hoặc chưa mặc áo phao không?","en":"Is anyone standing up or not wearing a life jacket?"}}],
          {"vi":"Chỉ An vừa mặc áo phao vừa ngồi yên. Bình đang đứng, Chi chưa mặc áo phao.","en":"Only An wears a life jacket and sits still. Binh is standing, and Chi has no life jacket."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Child"},{"vi":"Áo phao","en":"Life jacket"},{"vi":"Trên đò","en":"On the boat"}],"hang":[["An",{"vi":"Có","en":"Yes"},{"vi":"Ngồi yên","en":"Sits"}],[{"vi":"Bình","en":"Binh"},{"vi":"Có","en":"Yes"},{"vi":"Đứng","en":"Stands"}],["Chi",{"vi":"Chưa","en":"No"},{"vi":"Ngồi yên","en":"Sits"}]],"alt":{"vi":"Bảng: An có áo phao, ngồi yên; Bình có áo phao, đứng; Chi chưa có áo phao, ngồi yên.","en":"Table: An life jacket, sits; Binh life jacket, stands; Chi no life jacket, sits."}}),
        q("s2-ts-safe-travel-de4", "s2-traffic-signs", 0,
          {"vi":"Con ngồi ghế xe buýt, mang theo cặp sách. Để cặp ở đâu thì không vướng ai?","en":"You are sitting on a bus with your school bag. Where can it go so nobody trips?"},
          {"vi":"Trên đùi con","en":"On your lap"},
          [{"vi":"Giữa lối đi","en":"In the aisle","loi":{"vi":"Người khác đi xuống cuối xe thì bước qua chỗ nào?","en":"Where do other people walk to reach the back of the bus?"}},
            {"vi":"Ngay cạnh cửa xe","en":"Right by the door","loi":{"vi":"Xe dừng, mọi người lên xuống ở đâu?","en":"When the bus stops, where do people get on and off?"}}],
          {"vi":"Lối đi và cửa xe cần để trống cho mọi người lên xuống an toàn.","en":"The aisle and the door must be clear so people can get on and off safely."}),
        q("s2-ts-safe-travel-tt3", "s2-traffic-signs", 2,
          {"vi":"Mũ bảo hiểm cài quai rồi mà lắc đầu là mũ xoay. Làm gì trước khi đi?","en":"Your helmet strap is fastened, but the helmet turns when you shake your head. What do you do first?"},
          {"vi":"Nhờ người lớn chỉnh quai","en":"Ask an adult to fix the strap"},
          [{"vi":"Lấy một tay giữ mũ","en":"Hold it with one hand","loi":{"vi":"Ngồi sau xe máy thì hai tay con cần làm gì?","en":"What do both your hands need to do on a motorbike?"}},
            {"vi":"Đi luôn vì đã cài","en":"Go, because it is fastened","loi":{"vi":"Xe phanh gấp thì cái mũ lỏng có che được đầu không?","en":"If the bike stops suddenly, will a loose helmet protect your head?"}}],
          {"vi":"Mũ phải vừa đầu và quai ôm gọn dưới cằm thì mới che chở được đầu.","en":"A helmet protects you only when it fits and the strap is snug under your chin."},
          {"loai":"day","o":[{"vi":"Đội mũ","en":"Put on helmet"},{"vi":"Cài quai","en":"Fasten strap"},{"vi":"Lắc đầu: mũ xoay","en":"Shake: it turns"},{"vi":"Làm gì: ?","en":"What next: ?"}],"alt":{"vi":"Bốn ô: đội mũ, cài quai, lắc đầu thấy mũ xoay, làm gì tiếp chưa biết.","en":"Four boxes: put on helmet, fasten strap, shake and it turns, next step unknown."}}),
        q("s2-ts-safe-travel-tt4", "s2-traffic-signs", 2,
          {"vi":"Mai bơi giỏi. Mai nói: “Mình đi đò không cần áo phao.” Mai đúng không?","en":"Mai swims well. Mai says: “I do not need a life jacket on the boat.” Is Mai right?"},
          {"vi":"Sai, ai cũng cần mặc","en":"No, everyone needs one"},
          [{"vi":"Đúng, bơi giỏi là đủ","en":"Yes, swimming well is enough","loi":{"vi":"Bơi ở bể nước lặng và ở sông nước chảy mạnh có giống nhau không?","en":"Is swimming in a calm pool the same as in a fast river?"}},
            {"vi":"Đúng, nếu sông hẹp","en":"Yes, if the river is narrow","loi":{"vi":"Sông hẹp thì nước có thể sâu và chảy mạnh không?","en":"Can a narrow river still be deep and fast?"}}],
          {"vi":"Nước sông có thể sâu và chảy mạnh, người bơi giỏi cũng mệt. Đi đò là mặc áo phao.","en":"A river can be deep and fast, and even good swimmers get tired. Always wear a life jacket on a boat."})
      ]
    },
    {
      id: "tnxh2-bm-nha-sach-2", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: nhà sạch, phòng ngộ độc (thêm)","en":"Nature and Society 2 · Practise: a clean, safe home (more)"}, goal: GOAL,
      levels: [
        lv("s2-hs-poison", "Phòng tránh ngộ độc trong nhà", "Preventing poisoning at home"),
        lv("s2-hs-clean", "Giữ nhà sạch và ăn uống an toàn", "Keeping home clean and food safe")
      ],
      questions: [
        q("s2-hs-poison-de3", "s2-home-safety", 0,
          {"vi":"Bảng ghi ba chai nước tẩy. Chai nào đã được cất đúng cả hai điều?","en":"The table shows three bottles of cleaner. Which one is right in both ways?"},
          {"vi":"Chai C","en":"Bottle C"},
          [{"vi":"Chai A","en":"Bottle A","loi":{"vi":"Chai này còn nhãn. Nhưng em bé có với tới kệ thấp không?","en":"This bottle has its label. But can a toddler reach a low shelf?"}},
            {"vi":"Chai B","en":"Bottle B","loi":{"vi":"Chai này ở trong tủ khoá. Nhưng người lớn có biết bên trong là gì không?","en":"This one is locked away. But can an adult tell what is inside?"}}],
          {"vi":"Chai C ở trong tủ khoá, em bé không lấy được. Nhãn còn nên không ai dùng nhầm.","en":"Bottle C is locked away, so a toddler cannot get it. Its label is there, so nobody mixes it up."},
          {"loai":"bang","cot":[{"vi":"Chai","en":"Bottle"},{"vi":"Chỗ cất","en":"Place"},{"vi":"Nhãn","en":"Label"}],"hang":[["A",{"vi":"Kệ thấp","en":"Low shelf"},{"vi":"Còn","en":"Yes"}],["B",{"vi":"Tủ khoá","en":"Locked"},{"vi":"Mất","en":"No"}],["C",{"vi":"Tủ khoá","en":"Locked"},{"vi":"Còn","en":"Yes"}]],"alt":{"vi":"Bảng: chai A kệ thấp, còn nhãn; chai B tủ khoá, mất nhãn; chai C tủ khoá, còn nhãn.","en":"Table: bottle A low shelf, label; bottle B locked, no label; bottle C locked, label."}}),
        q("s2-hs-poison-de4", "s2-home-safety", 1,
          {"vi":"Con thấy một lọ nước lạ không có nhãn. Ô dấu hỏi nên là việc gì?","en":"You find a jar of liquid with no label. What should go in the box with the question mark?"},
          {"vi":"Báo người lớn","en":"Tell an adult"},
          [{"vi":"Đổ đi cho sạch","en":"Pour it away","loi":{"vi":"Lúc đổ, nước lạ bắn vào tay hay vào mắt thì sao?","en":"What if it splashes on your hands or in your eyes?"}},
            {"vi":"Cất vào tủ bếp","en":"Put it in the kitchen cupboard","loi":{"vi":"Người nấu ăn mở tủ ra có biết đó là gì không?","en":"Will the person cooking know what it is?"}}],
          {"vi":"Lọ không nhãn thì không ai chắc bên trong là gì. Con để yên đó và gọi người lớn.","en":"With no label, nobody can be sure what is inside. Leave it there and call an adult."},
          {"loai":"day","o":[{"vi":"Thấy lọ không nhãn","en":"Jar with no label"},{"vi":"Không nếm, không ngửi","en":"Do not taste or sniff"},{"vi":"?","en":"?"}],"alt":{"vi":"Ba ô: thấy lọ không nhãn, không nếm không ngửi, dấu hỏi.","en":"Three boxes: jar with no label, do not taste or sniff, question mark."}}),
        q("s2-hs-poison-tt3", "s2-home-safety", 1,
          {"vi":"Viên giặt nhiều màu trông như kẹo. Làm sao để em bé không ăn nhầm?","en":"Laundry capsules are colourful and look like sweets. How do you stop a toddler eating one?"},
          {"vi":"Cất trên cao, có khoá","en":"Lock them up high"},
          [{"vi":"Dặn em đừng ăn","en":"Tell the toddler not to","loi":{"vi":"Em bé nhỏ có nhớ lời dặn mãi không?","en":"Will a toddler always remember what you said?"}},
            {"vi":"Để sẵn cạnh máy giặt","en":"Leave them by the washing machine","loi":{"vi":"Chỗ ấy cao hay thấp? Em bé có tới được không?","en":"Is that place high or low? Can a toddler get there?"}}],
          {"vi":"Em bé hay cho đồ đẹp vào miệng. Phải để ở chỗ em không với tới và không mở được.","en":"Toddlers put pretty things in their mouths. Keep these where they cannot reach or open them."}),
        q("s2-hs-poison-tt4", "s2-home-safety", 0,
          {"vi":"Hộp thuốc đã hết. Chi nói: “Mình lấy hộp này đựng kẹo.” Chi đúng không?","en":"The medicine box is empty. Chi says: “I will keep sweets in it.” Is Chi right?"},
          {"vi":"Sai, em bé dễ nhầm","en":"No, a toddler may mix them up"},
          [{"vi":"Đúng, hộp đã hết thuốc","en":"Yes, there is no medicine in it now","loi":{"vi":"Lần sau thấy hộp thuốc thật, em bé sẽ nghĩ bên trong có gì?","en":"Next time a toddler sees a real medicine box, what will they expect inside?"}},
            {"vi":"Đúng, hộp có nắp kín","en":"Yes, it has a tight lid","loi":{"vi":"Nắp kín giữ được kẹo. Nhưng nhìn hộp, người ta tưởng là gì?","en":"The lid keeps sweets in. But what does the box look like?"}}],
          {"vi":"Quen thấy kẹo trong hộp thuốc, em bé có thể ăn cả thuốc thật. Kẹo để riêng, thuốc để riêng.","en":"If sweets come from a medicine box, a toddler may eat real medicine. Keep sweets and medicine apart."},
          {"loai":"day","o":[{"vi":"Kẹo trong hộp thuốc","en":"Sweets in a pill box"},{"vi":"Em bé mở ra, ăn kẹo","en":"Toddler opens, eats"},{"vi":"Gặp hộp thuốc thật: ?","en":"Real pill box: ?"}],"alt":{"vi":"Ba ô: kẹo trong hộp thuốc, em bé mở ra ăn kẹo, gặp hộp thuốc thật thì sao chưa biết.","en":"Three boxes: sweets in a pill box, toddler opens and eats, real pill box unknown."}}),
        q("s2-hs-clean-de3", "s2-home-safety", 2,
          {"vi":"Con dọn phòng cùng bố. Vì sao quét trước rồi mới lau?","en":"You clean the room with Dad. Why do you sweep before you mop?"},
          {"vi":"Bụi khô dễ quét hơn","en":"Dry dust is easier to sweep"},
          [{"vi":"Để khỏi giặt khăn lau","en":"So the mop needs no washing","loi":{"vi":"Lau xong thì khăn vẫn sạch hay đã bẩn?","en":"After mopping, is the mop still clean?"}},
            {"vi":"Làm việc nào trước cũng được","en":"Either one can go first","loi":{"vi":"Con thử nghĩ: bụi gặp nước thì thành gì?","en":"Think: what does dust turn into when it gets wet?"}}],
          {"vi":"Bụi gặp nước thì bết xuống sàn, khó lấy đi. Quét hết bụi rồi lau thì sàn sạch.","en":"Wet dust sticks to the floor and is hard to remove. Sweep it up first, then mop."},
          {"loai":"day","o":[{"vi":"Quét sàn","en":"Sweep"},{"vi":"Lau sàn","en":"Mop"},{"vi":"Giặt và phơi khăn","en":"Wash and dry mop"}],"alt":{"vi":"Ba ô: quét sàn, lau sàn, giặt và phơi khăn.","en":"Three boxes: sweep, mop, wash and dry the mop."}}),
        q("s2-hs-clean-de4", "s2-home-safety", 2,
          {"vi":"Tối nay bếp có mùi hôi. Nhìn bảng việc đã làm, mùi có thể từ đâu ra?","en":"The kitchen smells bad tonight. Look at the jobs done. Where could the smell come from?"},
          {"vi":"Từ thùng rác","en":"From the bin"},
          [{"vi":"Từ mặt bàn","en":"From the table top","loi":{"vi":"Việc lau bàn đã xong chưa? Con xem cột bên phải.","en":"Has the table been wiped? Look at the right-hand column."}},
            {"vi":"Từ chồng bát","en":"From the pile of bowls","loi":{"vi":"Bát đã rửa rồi. Còn việc nào chưa ai làm?","en":"The bowls are washed. Which job has nobody done?"}}],
          {"vi":"Rác thức ăn để lâu thì hôi và gọi ruồi tới. Đổ rác và đậy nắp thùng là hết mùi.","en":"Old food waste smells and brings flies. Empty the bin and close the lid."},
          {"loai":"bang","cot":[{"vi":"Việc","en":"Job"},{"vi":"Đã làm","en":"Done"}],"hang":[[{"vi":"Lau bàn","en":"Wipe table"},{"vi":"Rồi","en":"Yes"}],[{"vi":"Rửa bát","en":"Wash bowls"},{"vi":"Rồi","en":"Yes"}],[{"vi":"Đổ rác","en":"Empty bin"},{"vi":"Chưa","en":"No"}]],"alt":{"vi":"Bảng việc bếp: lau bàn rồi, rửa bát rồi, đổ rác chưa.","en":"Kitchen jobs: wipe table yes, wash bowls yes, empty bin no."}}),
        q("s2-hs-clean-tt3", "s2-home-safety", 0,
          {"vi":"Táo rửa sạch rồi lại bỏ vào cái rổ còn dính đất. Chuyện gì xảy ra?","en":"Clean apples go into a basket with soil on it. What happens?"},
          {"vi":"Táo lại dính bẩn","en":"The apples get dirty again"},
          [{"vi":"Táo vẫn sạch","en":"The apples stay clean","loi":{"vi":"Vỏ táo đang ướt chạm vào đất thì đất nằm yên hay bám theo?","en":"Wet apples touch the soil. Does the soil stay there or stick?"}},
            {"vi":"Rổ sạch theo táo","en":"The basket gets clean too","loi":{"vi":"Đất trong rổ tự biến đi đâu được không?","en":"Can the soil in the basket go away by itself?"}}],
          {"vi":"Đất và mầm bệnh trong rổ bám sang táo. Rửa cả rổ thì táo mới sạch thật.","en":"Soil and germs move from the basket to the apples. Wash the basket too."},
          {"loai":"day","o":[{"vi":"Rửa táo","en":"Wash apples"},{"vi":"Bỏ vào rổ dính đất","en":"Into a dirty basket"},{"vi":"Táo: ?","en":"Apples: ?"}],"alt":{"vi":"Ba ô: rửa táo, bỏ vào rổ dính đất, táo thế nào chưa biết.","en":"Three boxes: wash apples, into a dirty basket, apples unknown."}}),
        q("s2-hs-clean-tt4", "s2-home-safety", 1,
          {"vi":"Vy nói: “Mỗi ngày dọn một ít thì đỡ mệt hơn để dồn cả tuần.” Vy đúng không?","en":"Vy says: “Tidying a little every day is easier than leaving it all week.” Is Vy right?"},
          {"vi":"Đúng, bẩn ít dễ dọn","en":"Yes, a little dirt is easy"},
          [{"vi":"Sai, dồn lại dọn nhanh hơn","en":"No, one big clean is quicker","loi":{"vi":"Vết canh để một tuần và vết canh vừa rớt, vết nào dễ lau?","en":"An old soup stain or a fresh one: which is easier to wipe?"}},
            {"vi":"Sai, nhà sạch khỏi cần dọn","en":"No, a clean home needs no work","loi":{"vi":"Hôm nay sạch, mai cả nhà ăn cơm, đi lại thì sao?","en":"It is clean today. What happens after meals and walking around tomorrow?"}}],
          {"vi":"Vết bẩn mới lau là sạch, để lâu thì khô cứng. Mỗi người làm một ít, nhà lúc nào cũng gọn.","en":"Fresh dirt wipes off, but old dirt dries hard. If everyone does a little, the home stays tidy."})
      ]
    },
    {
      id: "tnxh2-bm-su-kien-2", title: {"vi":"Tự nhiên và Xã hội 2 · Luyện: sự kiện ở trường (thêm)","en":"Nature and Society 2 · Practise: school events (more)"}, goal: GOAL,
      levels: [
        lv("s2-ev-purpose", "Biết mục đích sự kiện và việc cần chuẩn bị", "Knowing what events are for and what to prepare"),
        lv("s2-ev-safety", "Giữ an toàn khi dự sự kiện đông người", "Staying safe at busy events")
      ],
      questions: [
        q("s2-ev-purpose-de3", "s2-school-events", 1,
          {"vi":"Bảng ghi số bạn cần và số bạn đã nhận việc ở hội sách. Con nên nhận việc nào?","en":"The table shows how many children each book fair job needs and has. Which job should you take?"},
          {"vi":"Nhặt rác","en":"Picking up litter"},
          [{"vi":"Xếp sách","en":"Sorting books","loi":{"vi":"Việc này cần 4 bạn và đã có mấy bạn rồi?","en":"This job needs 4 children. How many does it have?"}},
            {"vi":"Vẽ biển","en":"Painting signs","loi":{"vi":"Việc này đã có nhiều bạn hơn số cần. Còn việc nào thiếu?","en":"This job has more children than it needs. Which one is short?"}}],
          {"vi":"Nhặt rác cần 5 bạn mà mới có 2, còn thiếu 3. Con giúp chỗ thiếu thì hội sách chạy tốt.","en":"Picking up litter needs 5 and has 2, so 3 are missing. Help where people are needed."},
          {"loai":"bang","cot":[{"vi":"Việc","en":"Job"},{"vi":"Cần","en":"Needs"},{"vi":"Đã có","en":"Has"}],"hang":[[{"vi":"Xếp sách","en":"Books"},"4","4"],[{"vi":"Vẽ biển","en":"Signs"},"2","3"],[{"vi":"Nhặt rác","en":"Litter"},"5","2"]],"alt":{"vi":"Bảng: xếp sách cần 4, đã có 4; vẽ biển cần 2, đã có 3; nhặt rác cần 5, đã có 2.","en":"Table: books needs 4, has 4; signs needs 2, has 3; litter needs 5, has 2."}}),
        q("s2-ev-purpose-de4", "s2-school-events", 0,
          {"vi":"Lễ khai giảng có ba chặng. Việc nào hợp với ô dấu hỏi?","en":"The opening ceremony has three stages. Which job fits the question mark?"},
          {"vi":"Cất ghế, nhặt rác","en":"Put chairs away, pick up litter"},
          [{"vi":"Treo cờ, trang trí","en":"Hang flags and decorate","loi":{"vi":"Khách tới thì sân đã đẹp rồi. Việc này làm lúc nào?","en":"The yard is ready when guests arrive. When is this done?"}},
            {"vi":"Xếp hàng chào cờ","en":"Line up to salute the flag","loi":{"vi":"Lúc chào cờ thì lễ đang diễn ra hay đã tan?","en":"During the salute, is the ceremony on or over?"}}],
          {"vi":"Lễ tan rồi thì dọn sân cho gọn. Chuẩn bị, tham gia và dọn dẹp đều là góp sức.","en":"When the ceremony is over, tidy the yard. Getting ready, joining in and tidying up all help."},
          {"loai":"day","o":[{"vi":"Trước: kê ghế","en":"Before: set chairs"},{"vi":"Trong: dự lễ","en":"During: join in"},{"vi":"Sau: ?","en":"After: ?"}],"alt":{"vi":"Ba ô: trước lễ kê ghế, trong lễ dự lễ, sau lễ chưa biết.","en":"Three boxes: before, set chairs; during, join in; after, unknown."}}),
        q("s2-ev-purpose-tt3", "s2-school-events", 2,
          {"vi":"Ngày hội trồng cây gặp mưa to, cả lớp ở trong phòng. Làm gì vẫn đúng ý ngày hội?","en":"It rains hard on tree-planting day, so the class stays indoors. What still fits the day?"},
          {"vi":"Gieo hạt vào chậu","en":"Sow seeds in pots"},
          [{"vi":"Xem phim hoạt hình","en":"Watch a cartoon","loi":{"vi":"Ngày hội này để làm gì cho trường? Xem phim có giúp việc đó không?","en":"What is this day for? Does a cartoon help with that?"}},
            {"vi":"Thi hát giữa các tổ","en":"Have a singing contest","loi":{"vi":"Thi hát rất vui. Nhưng trường có thêm cây nào không?","en":"Singing is fun. But does the school get any more plants?"}}],
          {"vi":"Ngày hội để trường có thêm cây. Gieo hạt trong chậu, tạnh mưa đem ra sân trồng.","en":"The day is to give the school more plants. Sow seeds in pots, then plant them out after the rain."},
          {"loai":"day","o":[{"vi":"Ngày hội trồng cây","en":"Tree-planting day"},{"vi":"Trời mưa to","en":"Heavy rain"},{"vi":"Làm trong lớp: ?","en":"Do indoors: ?"}],"alt":{"vi":"Ba ô: ngày hội trồng cây, trời mưa to, làm gì trong lớp chưa biết.","en":"Three boxes: tree-planting day, heavy rain, what to do indoors unknown."}}),
        q("s2-ev-purpose-tt4", "s2-school-events", 2,
          {"vi":"An đi xe lăn. Khi chia việc hội sách, Khoa nói: “Hỏi An thích làm gì nhé.” Khoa đúng không?","en":"An uses a wheelchair. Sharing out jobs, Khoa says: “Let’s ask An what An would like.” Is Khoa right?"},
          {"vi":"Đúng, An tự chọn việc","en":"Yes, An can choose"},
          [{"vi":"Sai, lớp chọn hộ An","en":"No, the class chooses for An","loi":{"vi":"Nếu người khác luôn chọn hộ con, con thấy thế nào?","en":"How would you feel if others always chose for you?"}},
            {"vi":"Sai, An nên ngồi xem","en":"No, An should just watch","loi":{"vi":"Ở hội sách có việc nào An làm được không? Con kể thử xem.","en":"Are there jobs at the fair An can do? Try to name some."}}],
          {"vi":"Mỗi bạn biết rõ mình thích và làm được việc gì. Cứ hỏi bạn, đừng đoán thay.","en":"Each child knows what they like and can do. Ask, do not guess for them."}),
        q("s2-ev-safety-de3", "s2-school-events", 0,
          {"vi":"Cô đếm các tổ trước khi lên xe về trường. Cô cần tìm thêm bạn ở tổ nào?","en":"The teacher counts the teams before the bus goes back. Which team has someone missing?"},
          {"vi":"Tổ 2","en":"Team 2"},
          [{"vi":"Tổ 1","en":"Team 1","loi":{"vi":"Con so hai số của tổ này. Có khác nhau không?","en":"Compare the two numbers for this team. Are they different?"}},
            {"vi":"Tổ 3","en":"Team 3","loi":{"vi":"Tổ này ít bạn nhất. Nhưng so với lúc đi thì có thiếu ai không?","en":"This is the smallest team. But is anyone missing since the start?"}}],
          {"vi":"Tổ 2 lúc đi có 9 bạn, giờ chỉ có 8. Đi đông thì đếm lại để không ai bị lạc.","en":"Team 2 had 9 children and now has 8. On trips, count again so nobody gets lost."},
          {"loai":"bang","cot":[{"vi":"Tổ","en":"Team"},{"vi":"Lúc đi","en":"Start"},{"vi":"Lúc về","en":"Now"}],"hang":[["1","8","8"],["2","9","8"],["3","7","7"]],"alt":{"vi":"Bảng số bạn: tổ 1 lúc đi 8, lúc về 8; tổ 2 lúc đi 9, lúc về 8; tổ 3 lúc đi 7, lúc về 7.","en":"Table: team 1 start 8, now 8; team 2 start 9, now 8; team 3 start 7, now 7."}}),
        q("s2-ev-safety-de4", "s2-school-events", 1,
          {"vi":"Trước ngày hội, lớp hẹn một chỗ gặp nếu lạc nhau. Hẹn ở đâu tốt nhất?","en":"Before the fair, your class picks a place to meet if anyone gets lost. Which is best?"},
          {"vi":"Bàn thầy cô","en":"The staff table"},
          [{"vi":"Cổng trường","en":"The school gate","loi":{"vi":"Ngoài đó có nhiều xe qua lại. Đứng chờ một mình có yên tâm không?","en":"There is a lot of traffic there. Is it safe to wait alone?"}},
            {"vi":"Sau nhà kho","en":"Behind the shed","loi":{"vi":"Chỗ ấy vắng. Có ai nhìn thấy để giúp con không?","en":"Nobody goes there. Would anyone see you and help?"}}],
          {"vi":"Chỗ hẹn cần dễ thấy và có người lớn mình tin. Hẹn trước thì lạc cũng đỡ lo.","en":"A meeting place should be easy to see, with adults you trust. Agree on it before the fair."},
          {"loai":"bang","cot":[{"vi":"Chỗ","en":"Place"},{"vi":"Ở đó","en":"There"}],"hang":[[{"vi":"Cổng trường","en":"School gate"},{"vi":"Nhiều xe","en":"Many cars"}],[{"vi":"Bàn thầy cô","en":"Staff table"},{"vi":"Giữa sân","en":"Mid yard"}],[{"vi":"Sau nhà kho","en":"Behind shed"},{"vi":"Vắng người","en":"Nobody"}]],"alt":{"vi":"Bảng: cổng trường nhiều xe, bàn thầy cô giữa sân, sau nhà kho vắng người.","en":"Table: school gate many cars, staff table mid yard, behind the shed nobody."}}),
        q("s2-ev-safety-tt3", "s2-school-events", 1,
          {"vi":"Trước giờ diễn, nhiều cặp sách nằm ngay cửa hội trường. Con nên làm gì?","en":"Before the show, many school bags are lying in the hall doorway. What should you do?"},
          {"vi":"Rủ bạn xếp vào góc","en":"Move them aside with friends"},
          [{"vi":"Bước qua cho nhanh","en":"Step over them quickly","loi":{"vi":"Con qua được rồi. Những bạn đi sau, tay bê đồ thì sao?","en":"You got past. What about others carrying things?"}},
            {"vi":"Đẩy sang cửa bên cạnh","en":"Push them to the next door","loi":{"vi":"Cửa bên cạnh có ai cần đi qua không?","en":"Does anyone need to use the next door?"}}],
          {"vi":"Cửa ra vào cần trống để không ai vấp, và để mọi người ra nhanh khi cần.","en":"Doorways must be clear so nobody trips, and so everyone can get out fast if they need to."}),
        q("s2-ev-safety-tt4", "s2-school-events", 0,
          {"vi":"Hội thể thao dời từ nhà thi đấu ra sân nắng. Ô dấu hỏi nên là gì?","en":"Sports day moves from the hall to a sunny field. What goes in the box with the question mark?"},
          {"vi":"Mũ và nước uống","en":"A hat and water"},
          [{"vi":"Áo khoác dày","en":"A thick coat","loi":{"vi":"Chạy ngoài nắng thì con thấy nóng hay lạnh?","en":"Do you feel hot or cold when you run in the sun?"}},
            {"vi":"Dép thay cho giày","en":"Flip-flops, not shoes","loi":{"vi":"Chạy bằng dép thì có dễ tuột, dễ ngã không?","en":"Could flip-flops slip off when you run?"}}],
          {"vi":"Đổi chỗ thì đồ mang theo cũng đổi. Ngoài nắng cần che đầu và uống nước nhiều lần.","en":"A new place needs different things. In the sun, cover your head and drink often."},
          {"loai":"bang","cot":[{"vi":"Nơi thi","en":"Place"},{"vi":"Cần mang","en":"Bring"}],"hang":[[{"vi":"Trong nhà","en":"Hall"},{"vi":"Giày","en":"Shoes"}],[{"vi":"Sân nắng","en":"Sunny field"},{"vi":"Giày, thêm ?","en":"Shoes and ?"}]],"alt":{"vi":"Bảng: trong nhà cần giày; sân nắng cần giày và thêm một thứ chưa biết.","en":"Table: hall, shoes; sunny field, shoes and something unknown."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh2: KL.tnxh2BaiMoi9Drills };
})(typeof window === 'undefined' ? globalThis : window);

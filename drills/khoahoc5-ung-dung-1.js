/* Bộ luyện Khoa học 5 trong đời thực, phần 1: 12 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khoahoc5-ung-dung.test.js.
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

  KL.khoahoc5UngDung1Drills = [
    {
      id: "khoahoc5-ud-dat-chat-hoa", title: {"vi":"Khoa học 5 · Đất, hỗn hợp và hoa trong đời thực","en":"Science 5 · Soil, mixtures and flowers in real life"}, goal: GOAL,
      levels: [
        lv("s5-sl-comp", "Trong đất có gì", "What soil is made of"),
        lv("s5-sl-role", "Đất giúp cây thế nào", "How soil helps plants"),
        lv("s5-sl-apply", "Giữ đất và làm đất tốt lên", "Protecting and improving soil"),
        lv("s5-mx-kind", "Hỗn hợp và dung dịch", "Mixtures and solutions"),
        lv("s5-mx-sep", "Chọn cách tách các chất", "Choosing a way to separate"),
        lv("s5-mx-apply", "Tách chất trong đời sống", "Separating in daily life"),
        lv("s5-fl-parts", "Các bộ phận của hoa", "The parts of a flower"),
        lv("s5-fl-poll", "Từ thụ phấn đến quả và hạt", "From pollination to fruit and seeds")
      ],
      questions: [
        q("s5-sl-comp-tt1", "s5-soil", 1,
          {"vi":"Bảng ghi kết quả quan sát bốn mẫu đất vườn (giả sử). Mẫu nào nhiều mùn và phù hợp để trồng rau nhất?","en":"The table shows observations of four garden soil samples (assumed). Which sample has the most humus and suits growing vegetables best?"},
          {"vi":"Mẫu C","en":"Sample C"},
          [{"vi":"Mẫu A","en":"Sample A","loi":{"vi":"Màu vàng nhạt và rời rạc là dấu hiệu của đất nhiều cát. Con nhớ lại mùn sinh ra từ lá mục thì trông thế nào.","en":"Pale and loose are signs of sandy soil. Recall what humus, made from rotted leaves, looks like."}},
            {"vi":"Mẫu B","en":"Sample B","loi":{"vi":"Đất nén chặt có ít khe chứa nước và không khí cho rễ. Con xem cả hai cột trong bảng nhé.","en":"Packed soil has few gaps for water and air. Use both columns of the table."}},
            {"vi":"Mẫu D","en":"Sample D","loi":{"vi":"Nhiều sỏi thì nước chảy tuột đi và ít chất nuôi cây. Con nhớ lại đất giàu mùn trông và sờ thế nào.","en":"With lots of gravel, water runs through and there is little to feed plants. Recall how humus-rich soil looks and feels."}}],
          {"vi":"Đất nhiều mùn thường có màu nâu sẫm và tơi xốp, có nhiều khe chứa nước và không khí giúp rau phát triển tốt, nên chọn Mẫu C.","en":"Humus-rich soil is dark brown and crumbly, holding water and air for roots, so Sample C is best."},
          {"loai":"bang","cot":[{"vi":"Mẫu","en":"Sample"},{"vi":"Màu sắc","en":"Colour"},{"vi":"Độ tơi","en":"Texture"}],"hang":[["A",{"vi":"Vàng nhạt","en":"Pale tan"},{"vi":"Nhiều cát","en":"Sandy"}],["B",{"vi":"Nâu nhạt","en":"Light tan"},{"vi":"Nén chặt","en":"Packed"}],["C",{"vi":"Nâu sẫm","en":"Dark"},{"vi":"Tơi xốp","en":"Crumbly"}],["D",{"vi":"Xám nhạt","en":"Pale grey"},{"vi":"Nhiều sỏi","en":"Gravelly"}]],"alt":{"vi":"Bảng bốn mẫu đất: A vàng nhạt nhiều cát, B nâu nhạt nén chặt, C nâu sẫm tơi xốp, D xám nhạt nhiều sỏi.","en":"Table of four soil samples: A pale tan sandy, B light tan packed, C dark crumbly, D light grey gravelly."}}),
        q("s5-sl-comp-tt2", "s5-soil", 3,
          {"vi":"Quan sát nắm đất khô trên bàn, Nam nói: \"Trong đất chỉ có hạt rắn, không có không khí.\" Nam hiểu sai ở đâu?","en":"Looking at dry soil on a desk, Nam says: \"Soil only has solid grains and no air.\" Where is Nam mistaken?"},
          {"vi":"Giữa các hạt đất có nhiều khe nhỏ chứa không khí","en":"Tiny spaces between soil grains hold air"},
          [{"vi":"Không khí chỉ có trong đất sau khi tưới thật đẫm nước","en":"Air only enters soil after heavy watering","loi":{"vi":"Ngược lại, khi tưới ngập nước thì nước đẩy không khí ra khỏi khe đất. Con nhớ lại thí nghiệm thả hòn đất khô vào nước.","en":"Actually, flooding pushes air out of soil spaces. Recall what happens when dry soil drops into water."}},
            {"vi":"Đất khô không có không khí nhưng có rất nhiều hạt sỏi","en":"Dry soil has no air but has many pebbles","loi":{"vi":"Thả cục đất khô vào nước vẫn thấy bọt khí nổi lên. Bọt khí đó thoát ra từ đâu trong cục đất?","en":"Dropping dry soil into water still makes bubbles rise. Where do those bubbles come from?"}},
            {"vi":"Chỉ có giun đất mới tạo ra không khí trong đất vườn","en":"Only earthworms create air inside garden soil","loi":{"vi":"Giun giúp đất tơi thêm, nhưng ngay cả đất khô không có giun vẫn có khe hở giữa các hạt đất chứa không khí.","en":"Earthworms loosen soil, yet dry soil without worms still has air-filled gaps between its grains."}}],
          {"vi":"Giữa các hạt đất luôn có các khe nhỏ chứa không khí; khi thả cục đất khô vào nước, nước chui vào khe và đẩy không khí nổi lên thành bọt.","en":"Gaps between soil grains hold air; dropping dry soil in water pushes that air out as bubbles."}),
        q("s5-sl-role-tt1", "s5-soil", 0,
          {"vi":"Biểu đồ ghi lượng đất bị mưa cuốn trôi ở ba sườn đồi dốc như nhau (giả sử). Sườn đồi nào có nhiều cây che phủ nhất?","en":"The chart shows soil washed away by rain on three equal slopes (assumed). Which slope has the most plant cover?"},
          {"vi":"Đồi C","en":"Hill C"},
          [{"vi":"Đồi A","en":"Hill A","loi":{"vi":"Cột này cao nhất. Con nhớ lại xem rễ cây làm đất dễ trôi hơn hay khó trôi hơn khi mưa.","en":"This bar is the tallest. Recall whether roots make soil easier or harder to wash away."}},
            {"vi":"Đồi B","en":"Hill B","loi":{"vi":"Đồi này ở mức giữa. Con nghĩ xem cây che phủ làm lượng đất trôi tăng hay giảm rồi nhìn lại ba cột.","en":"This hill is in the middle. Decide whether plant cover raises or lowers soil loss, then look at the three bars again."}},
            {"vi":"Ba đồi có cây như nhau","en":"All three have equal cover","loi":{"vi":"Ba sườn đồi dốc như nhau nhưng lượng đất trôi chênh lệch rất rõ. Sự khác nhau đó gắn với độ che phủ của cây.","en":"The slopes are equally steep, yet soil loss differs sharply. That difference reflects how much plant cover each has."}}],
          {"vi":"Rễ cây giữ lớp đất mặt chống xói mòn. Đồi C chỉ trôi 5 kg đất, ít nhất trong ba đồi, nên có nhiều cây che phủ nhất.","en":"Plant roots hold topsoil against erosion. Hill C lost only 5 kg of soil, the least of all, so it has the most cover."},
          {"loai":"cot","donVi":{"vi":"kg đất","en":"kg soil"},"vach":5,"cot":[{"so":40,"nhan":{"vi":"Đồi A","en":"Hill A"}},{"so":20,"nhan":{"vi":"Đồi B","en":"Hill B"}},{"so":5,"nhan":{"vi":"Đồi C","en":"Hill C"}}],"alt":{"vi":"Biểu đồ cột lượng đất trôi theo kg, mỗi vạch 5 kg: Đồi A 40 kg, Đồi B 20 kg, Đồi C 5 kg.","en":"Bar chart of washed-away soil in kg, 5 kg per tick: Hill A 40 kg, Hill B 20 kg, Hill C 5 kg."}}),
        q("s5-sl-role-tt2", "s5-soil", 2,
          {"vi":"Một chậu hoa sơn màu xanh đặt ngoài ban công bị tắc lỗ thoát nước nên ngập úng nhiều ngày, lá rũ xuống. Rễ cây đang thiếu thứ gì?","en":"A green-painted balcony pot has a blocked drain hole and stayed flooded for days, so the plant wilted. What are the roots lacking?"},
          {"vi":"Không khí trong khe đất","en":"Air in the soil spaces"},
          [{"vi":"Nước tưới cho rễ hút","en":"Water for roots to absorb","loi":{"vi":"Chậu đang ngập úng nhiều ngày nên không thiếu nước. Khi nước lấp kín khe đất thì rễ bị thiếu thứ gì để thở?","en":"The pot has been flooded for days, so water is not lacking. What gets pushed out when water fills soil gaps?"}},
            {"vi":"Ánh sáng chiếu vào rễ","en":"Sunlight shining on roots","loi":{"vi":"Rễ cây sống trong đất tối, còn lá mới cần ánh sáng. Con nhớ lại ba thứ rễ lấy từ đất nhé.","en":"Roots grow in dark soil while leaves need sunlight. Recall the three things roots take from soil."}},
            {"vi":"Màu sơn sáng hơn cho chậu","en":"Brighter paint on the pot","loi":{"vi":"Màu sơn chậu là thông tin thêm, không ảnh hưởng tới việc ngập úng. Con xem nước ngập đã chiếm hết chỗ của gì trong đất.","en":"Pot paint colour is extra information and does not cause wilting. Think about what flooding displaces in soil."}}],
          {"vi":"Màu sơn chậu là dữ kiện thừa. Khi đất ngập nước lâu, nước chiếm hết khe đất nên rễ thiếu không khí và cây bị héo rũ.","en":"The pot colour is extra information. Standing water fills all soil gaps, depriving roots of air and causing wilting."}),
        q("s5-sl-apply-tt1", "s5-soil", 2,
          {"vi":"Biểu đồ tranh ghi lượng lá ủ mục trộn vào bốn luống rau cùng cỡ ở vườn trường (giả sử). Luống nào được thêm nhiều chất tạo mùn nhất?","en":"The pictograph shows composted leaves mixed into four equal school garden beds (assumed). Which bed got the most humus-making material?"},
          {"vi":"Luống 3","en":"Bed 3"},
          [{"vi":"Luống 1","en":"Bed 1","loi":{"vi":"Luống này có 2 hình, tức 20 kg. Con đếm số hình của cả bốn luống rồi so nhé.","en":"This bed has 2 symbols, or 20 kg. Count the symbols for all four beds and compare."}},
            {"vi":"Luống 2","en":"Bed 2","loi":{"vi":"Luống này có 3,5 hình, tức 35 kg. Con đếm lại các luống còn lại xem có luống nào hơn không.","en":"This bed has 3.5 symbols, or 35 kg. Count the other beds to see if any has more."}},
            {"vi":"Luống 4","en":"Bed 4","loi":{"vi":"Luống này có 1,5 hình, tức 15 kg. Lá ủ mục tạo ra mùn, con nghĩ xem ít lá thì mùn nhiều hay ít.","en":"This bed has 1.5 symbols, or 15 kg. Composted leaves make humus, so does less compost give more or less humus?"}}],
          {"vi":"Lá ủ mục bổ sung mùn làm đất tơi xốp. Luống 3 có 5 hình (5 × 10 = 50 kg), nhiều nhất trong bốn luống.","en":"Composted leaves add humus to enrich soil. Bed 3 has 5 symbols (5 × 10 = 50 kg), the most of all."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"kg lá ủ","en":"kg compost"},"hang":[{"soHinh":2,"nhan":{"vi":"Luống 1","en":"Bed 1"}},{"soHinh":3.5,"nhan":{"vi":"Luống 2","en":"Bed 2"}},{"soHinh":5,"nhan":{"vi":"Luống 3","en":"Bed 3"}},{"soHinh":1.5,"nhan":{"vi":"Luống 4","en":"Bed 4"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình ứng với 10 kg lá ủ: Luống 1 có 2 hình, Luống 2 có 3,5 hình, Luống 3 có 5 hình, Luống 4 có 1,5 hình.","en":"Pictograph with 10 kg compost per symbol: Bed 1 has 2, Bed 2 has 3.5, Bed 3 has 5, Bed 4 has 1.5."}}),
        q("s5-sl-apply-tt2", "s5-soil", 0,
          {"vi":"Bác Hoa xới tơi và trộn lá ủ mục cho luống cải A, còn luống B giữ nguyên. Sau 3 tuần, luống A xanh tốt hơn. Để chắc là do cải tạo đất, còn thiếu thông tin nào?","en":"Aunt Hoa loosened and composted bed A, leaving bed B unchanged. After 3 weeks, bed A grew better. What extra fact confirms soil care caused it?"},
          {"vi":"Hai luống có nhận lượng nước và nắng như nhau không","en":"Whether both beds got the same water and sunlight"},
          [{"vi":"Tên loại cuốc dùng để xới đất ở luống cải A","en":"The brand of hoe used to loosen bed A","loi":{"vi":"Loại cuốc không làm thay đổi sự phát triển của rau. Muốn so sánh công bằng, các điều kiện sống khác của cây phải giống nhau.","en":"The tool brand does not change plant growth. For a fair comparison, other growing conditions must match."}},
            {"vi":"Giá bán mỗi bó rau cải ở chợ gần nhà bác Hoa","en":"The market price of each bunch of greens","loi":{"vi":"Giá rau không liên quan tới việc cây lớn nhanh hay chậm. Con nghĩ tới những thứ cây cần để sống.","en":"Price has nothing to do with how fast plants grow. Think of what plants need to live."}},
            {"vi":"Bác Hoa xới đất luống A hết bao nhiêu phút","en":"How many minutes Aunt Hoa spent digging bed A","loi":{"vi":"Thời gian xới không cho biết vì sao rau tốt hơn. Con nghĩ xem ngoài đất, rau còn cần gì để lớn.","en":"Digging time does not explain why the greens grew better. What else besides soil do vegetables need?"}}],
          {"vi":"Muốn kết luận luống A tốt hơn là nhờ xới tơi và bón mùn, cần biết hai luống có được tưới nước và đón nắng như nhau hay không.","en":"To confirm soil care caused the difference, we must know whether both beds received equal water and sunlight."}),
        q("s5-mx-kind-tt1", "s5-mixtures", 3,
          {"vi":"Không nếm thử, con xem bảng quan sát bốn cốc nước sau khi khuấy và để yên 10 phút (giả sử). Cốc nào chứa dung dịch?","en":"Without tasting, check the table of four cups stirred and left for 10 minutes (assumed). Which cup holds a solution?"},
          {"vi":"Cốc 2","en":"Cup 2"},
          [{"vi":"Cốc 1","en":"Cup 1","loi":{"vi":"Cốc này có hạt lắng dưới đáy nên chất rắn không tan hết. Dung dịch phải trong suốt và đồng đều cả cốc.","en":"This cup has settled grains at the bottom, so the solid did not dissolve. A solution stays clear and even."}},
            {"vi":"Cốc 3","en":"Cup 3","loi":{"vi":"Có lớp váng nổi lên nghĩa là hai chất chưa hoà tan vào nhau. Con nhớ lại dấu hiệu của dung dịch.","en":"A floating layer means the two substances have not dissolved. Recall the signs of a solution."}},
            {"vi":"Cốc 4","en":"Cup 4","loi":{"vi":"Nước vẫn đục vì có hạt nhỏ lơ lửng, chưa tan đều. Trong dung dịch, chất tan hoà đều làm chất lỏng trong suốt.","en":"Cloudy water has tiny undissolved particles. In a solution, the dissolved substance spreads evenly leaving it clear."}}],
          {"vi":"Dung dịch là hỗn hợp trong đó chất tan hoà đều vào chất lỏng, nhìn trong và không có gì lắng hay nổi. Chỉ Cốc 2 đạt dấu hiệu này.","en":"A solution is clear and uniform with nothing floating or settling. Only Cup 2 matches this sign."},
          {"loai":"bang","cot":[{"vi":"Cốc","en":"Cup"},{"vi":"Quan sát","en":"Appearance"}],"hang":[[{"vi":"Cốc 1","en":"Cup 1"},{"vi":"Có hạt lắng","en":"Settled grains"}],[{"vi":"Cốc 2","en":"Cup 2"},{"vi":"Trong, đều","en":"Clear, even"}],[{"vi":"Cốc 3","en":"Cup 3"},{"vi":"Có váng nổi","en":"Floating layer"}],[{"vi":"Cốc 4","en":"Cup 4"},{"vi":"Đục đều","en":"Cloudy"}]],"alt":{"vi":"Bảng quan sát bốn cốc: Cốc 1 có hạt lắng, Cốc 2 trong và đều, Cốc 3 có váng nổi, Cốc 4 đục đều.","en":"Table of four cups: Cup 1 settled grains, Cup 2 clear and even, Cup 3 floating layer, Cup 4 cloudy."}}),
        q("s5-mx-kind-tt2", "s5-mixtures", 1,
          {"vi":"Mẹ pha 250 ml nước đường ở 28 °C, khuấy tới khi đường tan hết, nước trong và đều (giả sử). Cốc nước đường đó thuộc loại nào?","en":"Mum makes 250 ml of sugar water at 28 °C and stirs until all the sugar dissolves and it is clear and even (assumed). What is it?"},
          {"vi":"Một dung dịch và cũng là hỗn hợp","en":"A solution and also a mixture"},
          [{"vi":"Chỉ là một chất tinh khiết vì đường đã biến mất","en":"A pure substance since sugar disappeared","loi":{"vi":"Đường tan vào nước nhưng không biến mất. Để nước bay hơi hết, con sẽ thấy lại thứ gì?","en":"Dissolved sugar has not vanished. If all the water evaporated, what would you see again?"}},
            {"vi":"Là dung dịch nên không còn gọi là hỗn hợp nữa","en":"A solution so it is no longer a mixture","loi":{"vi":"Con nhớ lại hỗn hợp là gì: hai hay nhiều chất trộn lẫn. Cốc nước đường này có mấy chất?","en":"Recall what a mixture is: two or more substances together. How many substances are in this sugar water?"}},
            {"vi":"Chỉ là hỗn hợp rắn vì ban đầu đường ở thể rắn","en":"A solid mixture since sugar started solid","loi":{"vi":"Đường đã tan đều vào nước nên cả cốc là chất lỏng. Con xem trong cốc lúc này còn thấy hạt rắn nào không.","en":"The sugar has dissolved evenly, so the whole cup is liquid. Can you still see any solid grains?"}}],
          {"vi":"Đường hoà tan đều vào nước nên đây là dung dịch, và mọi dung dịch đều là hỗn hợp. Số 250 ml và 28 °C là dữ kiện thừa.","en":"The sugar is spread evenly through the water, so this is a solution, and every solution is a mixture. The 250 ml and 28 °C are extra facts."}),
        q("s5-mx-sep-tt1", "s5-mixtures", 1,
          {"vi":"Bát muối ăn bị lẫn cát mịn. Hùng làm các bước trong hình để lấy lại muối sạch nhưng không được. Hùng sai ở đâu?","en":"Table salt got mixed with fine sand. Hung followed the steps shown to recover clean salt, but it failed. Where did Hung go wrong?"},
          {"vi":"Chưa hoà hỗn hợp vào nước trước khi đổ qua giấy lọc","en":"Did not dissolve the mixture in water before filtering"},
          [{"vi":"Chưa dùng nam châm rà lên bát để hút hết cát ra","en":"Did not use a magnet to pull out the sand","loi":{"vi":"Nam châm chỉ hút sắt thép, không hút cát hay muối. Con nghĩ xem muối và cát khác nhau ở điểm nào.","en":"Magnets only attract iron and steel, not sand or salt. Think about how salt and sand differ."}},
            {"vi":"Đổ qua giấy lọc quá nhanh làm muối không kịp rơi xuống","en":"Poured too fast for salt to fall through","loi":{"vi":"Đổ chậm thì hạt muối khô vẫn to hơn lỗ giấy lọc. Con nghĩ xem lúc nào muối mới lọt qua giấy được.","en":"Even when poured slowly, dry salt grains are bigger than the paper’s holes. When can salt pass through?"}},
            {"vi":"Quên phơi bát hỗn hợp khô dưới nắng để cát bay hơi","en":"Forgot to sun-dry the mix so sand evaporates","loi":{"vi":"Cát là chất rắn không bay hơi dưới nắng. Chỉ có nước mới bay hơi khi phơi nắng để lại muối.","en":"Sand is a solid and does not evaporate in the sun. Only water evaporates to leave salt behind."}}],
          {"vi":"Cả muối khô và cát đều bị giữ lại trên giấy lọc. Phải hoà hỗn hợp vào nước cho muối tan, lọc giữ cát lại rồi phơi nước muối lấy muối.","en":"Both dry salt and sand stay on filter paper. Dissolve in water first, filter out sand, then evaporate water for salt."},
          {"loai":"day","o":[{"vi":"Đổ muối lẫn cát khô","en":"Pour dry salt and sand"},{"vi":"Rót thẳng qua giấy lọc","en":"Pour onto filter paper"},{"vi":"Cả hai nằm trên giấy","en":"Both stay on paper"}],"alt":{"vi":"Ba bước làm của Hùng: Đổ muối lẫn cát khô → Rót thẳng qua giấy lọc → Cả hai nằm trên giấy.","en":"Hung's three steps: Pour dry salt and sand → Pour onto filter paper → Both stay on paper."}}),
        q("s5-mx-sep-tt2", "s5-mixtures", 3,
          {"vi":"Khi vo gạo nấu cơm, lẫn vài hạt sạn nhỏ và vỏ trấu nhẹ trong rổ gạo. Cách nào giúp nhặt tách vỏ trấu nhanh và hợp lí nhất?","en":"While rinsing rice, light husks and tiny pebbles are mixed in. Which method separates the light husks fastest?"},
          {"vi":"Đổ nước vào để vỏ trấu nổi lên rồi gạn nhẹ đi","en":"Add water so husks float up and pour them off"},
          [{"vi":"Dùng nam châm rà quanh rổ để hút vỏ trấu lên","en":"Sweep a magnet around to attract the husks","loi":{"vi":"Nam châm chỉ hút sắt thép, không hút vỏ trấu. Con nghĩ xem gạo và vỏ trấu khác nhau ở điểm nào.","en":"Magnets only attract iron or steel, not husks. Think about how rice and husks differ."}},
            {"vi":"Phơi nắng cả rổ gạo cho vỏ trấu bay hơi hết","en":"Sun-dry the rice so the husks evaporate","loi":{"vi":"Vỏ trấu là chất rắn không bay hơi như nước. Con nghĩ xem khi cho nước vào, hạt gạo và vỏ trấu thứ nào nổi lên.","en":"Husks are solid and do not evaporate like water. Think which floats when you add water to the bowl."}},
            {"vi":"Khuấy thật mạnh để vỏ trấu tan đều vào nước","en":"Stir hard so the husks dissolve in water","loi":{"vi":"Vỏ trấu không tan trong nước. Khuấy xong để yên, con đoán xem gạo và vỏ trấu nằm ở đâu.","en":"Husks do not dissolve in water. After stirring and waiting, where would the rice and the husks be?"}}],
          {"vi":"Gạo nặng chìm xuống đáy còn vỏ trấu nhẹ nổi lên mặt nước, nên đổ nước vào rồi gạn nhẹ là tách được vỏ trấu.","en":"Rice grains sink while light husks float on water, so adding water and gently pouring off separates the husks."}),
        q("s5-mx-apply-tt1", "s5-mixtures", 0,
          {"vi":"Sau trận mưa lũ, nước giếng bị đục. Gia đình bạn Chi xử lí nước để uống như các bước trong hình. Cách làm này còn sai và thiếu an toàn ở đâu?","en":"After a flood, well water is muddy. Chi's family treated it for drinking as shown. Why is this process unsafe?"},
          {"vi":"Nước trong vẫn có thể có mầm bệnh, chưa được uống ngay","en":"Clear water can still hold germs, so it is not safe to drink yet"},
          [{"vi":"Nên dùng nam châm hút bùn đất trước khi lọc qua vải sạch","en":"Should use a magnet to pull mud before filtering","loi":{"vi":"Nam châm không hút được bùn đất. Con nghĩ xem mắt thường có nhìn thấy mầm bệnh trong nước không.","en":"Magnets do not attract mud. Can your eyes see germs in water?"}},
            {"vi":"Phải phơi nước ngoài nắng cho bay hơi hết rồi mới đem uống","en":"Must sun-dry until all water evaporates first","loi":{"vi":"Nếu nước bay hơi hết thì không còn nước để uống. Con nhớ lại lời khuyên an toàn với nước giếng sau mưa lũ.","en":"If all water evaporates, none is left to drink. Recall the safety rule for well water after floods."}},
            {"vi":"Không được để bùn đất lắng mà phải khuấy đều trước khi lọc","en":"Should stir mud evenly instead of letting it settle","loi":{"vi":"Để lắng rồi lọc giúp nước bớt đục là hợp lí. Con nghĩ xem nước trong đã chắc là nước sạch chưa.","en":"Settling and filtering do help clear the water. Is clear water always clean water?"}}],
          {"vi":"Nước trong chưa chắc sạch. Nước giếng sau lũ phải được người lớn khử khuẩn theo hướng dẫn y tế và đun sôi rồi mới uống.","en":"Clear water is not necessarily safe. Flooded well water must be disinfected by adults as advised and boiled before drinking."},
          {"loai":"day","o":[{"vi":"Để bùn đất lắng xuống","en":"Let mud settle down"},{"vi":"Lọc nước qua vải sạch","en":"Filter through clean cloth"},{"vi":"Thấy trong liền rót uống","en":"Drink once it looks clear"}],"alt":{"vi":"Ba bước xử lí nước sau lũ: Để bùn đất lắng xuống → Lọc nước qua vải sạch → Thấy trong liền rót uống.","en":"Three flood-water steps: Let mud settle down → Filter through clean cloth → Drink once it looks clear."}}),
        q("s5-mx-apply-tt2", "s5-mixtures", 2,
          {"vi":"Ở xưởng tái chế có đống phế liệu lẫn đinh sắt, lon nhôm và nắp chai nhựa. Khi cần cẩu gắn nam châm lớn quét qua, thứ nào được hút lên?","en":"A recycling pile mixes iron nails, aluminium cans, and plastic caps. When a large magnet crane sweeps over, what gets lifted?"},
          {"vi":"Chỉ có đinh sắt","en":"Only the iron nails"},
          [{"vi":"Cả đinh sắt và lon nhôm","en":"Both iron nails and aluminium cans","loi":{"vi":"Nhôm là kim loại nhưng không bị nam châm hút. Nam châm chỉ tách được các vật làm từ sắt, thép.","en":"Aluminium is a metal, yet magnets do not attract it. Magnets only pull iron and steel items."}},
            {"vi":"Chỉ có lon nhôm nhẹ","en":"Only the light aluminium cans","loi":{"vi":"Nhẹ hay nặng không quyết định việc bị nam châm hút. Con nhớ lại thí nghiệm vụn giấy bạc nhôm và mạt sắt.","en":"Being light does not make something magnetic. Recall the test with aluminium foil scraps and iron filings."}},
            {"vi":"Cả ba loại phế liệu","en":"All three scrap items","loi":{"vi":"Nam châm không hút nhựa và cũng không hút nhôm. Chỉ những vật bằng sắt hoặc thép mới dính lên nam châm.","en":"Magnets do not attract plastic or aluminium. Only objects made of iron or steel stick to a magnet."}}],
          {"vi":"Nam châm chỉ hút vật bằng sắt, thép và không hút nhôm hay nhựa, nên chỉ đinh sắt bị hút lên.","en":"Magnets attract iron and steel, not aluminium or plastic, so only the iron nails are lifted."}),
        q("s5-fl-parts-tt1", "s5-flowers", 2,
          {"vi":"Bảng ghi các bộ phận sinh sản có trong ba bông hoa ở vườn (giả sử). Bông hoa nào là hoa lưỡng tính?","en":"The table lists reproductive parts found in three garden flowers (assumed). Which flower is a bisexual flower?"},
          {"vi":"Hoa 2","en":"Flower 2"},
          [{"vi":"Hoa 1","en":"Flower 1","loi":{"vi":"Bông hoa này chỉ có nhị mà không có nhuỵ, nên là hoa đơn tính (hoa đực). Hoa lưỡng tính phải có đủ cả hai.","en":"This flower only has stamens without a pistil, so it is unisexual (male). Bisexual flowers have both."}},
            {"vi":"Hoa 3","en":"Flower 3","loi":{"vi":"Bông hoa này chỉ có nhuỵ mà không có nhị, nên là hoa đơn tính (hoa cái). Con tìm hàng có cả nhị và nhuỵ.","en":"This flower only has a pistil without stamens, so it is unisexual (female). Look for the row with both."}},
            {"vi":"Cả Hoa 1 và Hoa 3","en":"Both Flower 1 and 3","loi":{"vi":"Mỗi bông hoa đó chỉ có một trong hai bộ phận sinh sản nên đều là hoa đơn tính. Con xem lại bảng tìm hoa có đủ cả hai.","en":"Each of those has only one reproductive part, making them unisexual. Check the table for the flower with both."}}],
          {"vi":"Hoa lưỡng tính có cả nhị và nhuỵ trên cùng một bông hoa. Trong bảng, chỉ Hoa 2 có cả nhị và nhuỵ.","en":"A bisexual flower has both stamens and a pistil in one flower. In the table, only Flower 2 has both."},
          {"loai":"bang","cot":[{"vi":"Hoa","en":"Flower"},{"vi":"Nhị","en":"Stamen"},{"vi":"Nhuỵ","en":"Pistil"}],"hang":[[{"vi":"Hoa 1","en":"Flower 1"},{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}],[{"vi":"Hoa 2","en":"Flower 2"},{"vi":"Có","en":"Yes"},{"vi":"Có","en":"Yes"}],[{"vi":"Hoa 3","en":"Flower 3"},{"vi":"Không","en":"No"},{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng bộ phận ba bông hoa: Hoa 1 có nhị không nhuỵ, Hoa 2 có cả nhị và nhuỵ, Hoa 3 không nhị có nhuỵ.","en":"Table of three flowers: Flower 1 stamen only, Flower 2 both stamen and pistil, Flower 3 pistil only."}}),
        q("s5-fl-parts-tt2", "s5-flowers", 0,
          {"vi":"Một bông hoa bí trong vườn có cánh màu vàng tươi và mùi thơm nhẹ. Muốn biết bông hoa đó có thể tự tạo hạt phấn hay không, con còn thiếu điều gì?","en":"A pumpkin flower in the garden has bright yellow petals and a light scent. What else must you check to know if it makes pollen?"},
          {"vi":"Bông hoa đó có nhị hoa (bao phấn) hay không","en":"Whether the flower has stamens with anthers"},
          [{"vi":"Bông hoa đó có tất cả bao nhiêu cánh màu vàng","en":"How many yellow petals the flower has","loi":{"vi":"Cánh hoa giúp thu hút côn trùng, không phải nơi tạo hạt phấn. Con nhớ lại bộ phận nào của hoa chứa hạt phấn.","en":"Petals attract insects and do not produce pollen. Recall which flower part makes pollen grains."}},
            {"vi":"Cây bí trồng trên giàn gỗ hay bò dưới mặt đất","en":"Whether the vine grows on a trellis or ground","loi":{"vi":"Cách trồng giàn không cho biết bông hoa đó là hoa đực hay hoa cái. Con cần nhìn vào bộ phận sinh sản bên trong hoa.","en":"Growing on a trellis does not tell if a flower is male or female. Check the reproductive parts inside."}},
            {"vi":"Bông hoa đó nở vào buổi sáng hay buổi chiều","en":"Whether it opened in the morning or afternoon","loi":{"vi":"Giờ hoa nở không quyết định hoa có bao phấn hay không. Cây bí có hoa đực chỉ có nhị và hoa cái chỉ có nhuỵ.","en":"Opening time does not decide if it has anthers. Pumpkins have male flowers with stamens and female ones with pistils."}}],
          {"vi":"Bao phấn ở đầu nhị là nơi tạo hạt phấn; hoa bí cái không có nhị nên không tạo phấn. Vì vậy cần biết hoa có nhị hay không.","en":"Anthers on stamens make pollen, and female pumpkin flowers lack stamens. So we must check whether the flower has stamens."}),
        q("s5-fl-poll-tt1", "s5-flowers", 3,
          {"vi":"Lan vẽ sơ đồ quá trình từ thụ phấn tới tạo quả như trong hình. Sơ đồ của Lan sai ở đâu?","en":"Lan drew a flow chart from pollination to fruit formation as shown. Where is Lan's diagram wrong?"},
          {"vi":"Bầu nhuỵ lớn lên thành quả chứ không phải cánh hoa","en":"The ovary grows into the fruit, not the petals"},
          [{"vi":"Hạt phấn phải rơi vào bao phấn thay vì đầu nhuỵ","en":"Pollen must land on anthers instead of stigma","loi":{"vi":"Thụ phấn là hạt phấn bám lên đầu nhuỵ. Con đọc lại từng ô rồi so với bài học nhé.","en":"Pollination is pollen landing on the stigma. Read each box again and compare it with the lesson."}},
            {"vi":"Thụ tinh diễn ra ở ngoài cánh hoa chứ không trong noãn","en":"Fertilization happens on petals instead of ovules","loi":{"vi":"Thụ tinh xảy ra bên trong noãn. Con nhớ lại sau đó từng phần của hoa thay đổi thế nào.","en":"Fertilization happens inside the ovule. Recall how each part of the flower changes afterwards."}},
            {"vi":"Quả tạo ra trước rồi mới có thụ phấn và thụ tinh","en":"Fruit forms first before pollination and fertilization","loi":{"vi":"Thụ phấn, thụ tinh rồi mới có quả là thứ tự hợp lí. Con nhớ lại quả đậu non nằm ở đâu trên hoa đã tàn.","en":"Pollination, then fertilization, then fruit is a sensible order. Recall where the young pod sits on a faded flower."}}],
          {"vi":"Sau khi thụ tinh trong noãn, bầu nhuỵ phát triển thành quả và noãn thành hạt, còn cánh hoa sẽ héo rụng chứ không thành quả.","en":"After fertilization in the ovule, the ovary grows into the fruit and ovules become seeds; petals wilt and fall off."},
          {"loai":"day","o":[{"vi":"Phấn bám đầu nhuỵ","en":"Pollen lands on stigma"},{"vi":"Thụ tinh trong noãn","en":"Fertilization in ovule"},{"vi":"Cánh hoa lớn thành quả","en":"Petals grow into fruit"}],"alt":{"vi":"Ba bước trong sơ đồ của Lan: Phấn bám đầu nhuỵ → Thụ tinh trong noãn → Cánh hoa lớn thành quả.","en":"Three steps in Lan's diagram: Pollen lands on stigma → Fertilization in ovule → Petals grow into fruit."}}),
        q("s5-fl-poll-tt2", "s5-flowers", 1,
          {"vi":"Biểu đồ ghi số quả đậu trên hai vườn bưởi trồng cùng giống, chăm sóc như nhau (giả sử): vườn A có ong bay vào, vườn B che lưới kín. Vì sao vườn A nhiều quả hơn hẳn?","en":"The chart shows fruits on two identical pomelo orchards (assumed): A is open to bees, B is sealed with netting. Why did A yield far more fruit?"},
          {"vi":"Ong giúp mang hạt phấn từ hoa này sang đầu nhuỵ hoa khác","en":"Bees carry pollen from flowers to other stigmas"},
          [{"vi":"Ong mang noãn từ vườn khác thả vào cánh hoa bưởi","en":"Bees carry ovules from other gardens onto petals","loi":{"vi":"Noãn nằm cố định trong bầu nhuỵ, ong không mang noãn. Ong tìm mật và vô tình mang hạt phấn giúp hoa thụ phấn.","en":"Ovules stay inside the ovary; bees do not move them. Bees carry pollen grains while visiting flowers."}},
            {"vi":"Vườn B bị che lưới nên hoa bưởi không có bầu nhuỵ","en":"Netting prevented flowers in B from growing ovaries","loi":{"vi":"Hoa vẫn có đầy đủ bộ phận, nhưng thiếu côn trùng chuyển phấn nên ít hoa được thụ phấn để đậu quả.","en":"The flowers still have ovaries, yet without insects moving pollen, far fewer flowers get pollinated."}},
            {"vi":"Ong cắn rụng cánh hoa giúp cây bưởi mọc thêm hạt","en":"Bees chew off petals so the tree grows more seeds","loi":{"vi":"Cắn rụng cánh hoa không tạo ra hạt. Hoa cần hạt phấn bám lên đầu nhuỵ để thụ phấn rồi thụ tinh trong noãn.","en":"Removing petals does not create seeds. Pollen must reach the stigma for pollination and fertilization."}}],
          {"vi":"Vườn A đậu 45 quả so với 10 quả ở vườn B vì ong giúp chuyển hạt phấn giữa các hoa, làm tăng tỉ lệ thụ phấn và đậu quả.","en":"Orchard A yielded 45 fruits versus 10 in B because bees transfer pollen between flowers, boosting pollination and fruiting."},
          {"loai":"cot","donVi":{"vi":"quả","en":"fruits"},"vach":5,"cot":[{"so":45,"nhan":{"vi":"Vườn A","en":"Orchard A"}},{"so":10,"nhan":{"vi":"Vườn B","en":"Orchard B"}}],"alt":{"vi":"Biểu đồ cột số quả bưởi, mỗi vạch 5 quả: Vườn A (có ong) 45 quả, Vườn B (che lưới) 10 quả.","en":"Bar chart of pomelo fruits, 5 per tick: Orchard A 45 fruits, Orchard B 10 fruits."}})
      ]
    },
    {
      id: "khoahoc5-ud-an-toan-lon-len", title: {"vi":"Khoa học 5 · Lớn lên và giữ an toàn trong đời thực","en":"Science 5 · Growing up and staying safe in real life"}, goal: GOAL,
      levels: [
        lv("s5-bs-rule", "Cơ thể con là của con", "Your body belongs to you"),
        lv("s5-bs-tell", "Nói không và kể với người lớn tin cậy", "Saying no and telling a trusted adult"),
        lv("s5-ls-stages", "Các giai đoạn của đời người", "Stages of human life"),
        lv("s5-ls-care", "Chăm em bé và ông bà an toàn", "Caring safely for babies and grandparents")
      ],
      questions: [
        q("s5-bs-rule-tt1", "s5-body-safety", 1,
          {"vi":"Vy và em họ chơi trò cù nhau. Lúc đầu Vy đồng ý, một lát sau Vy thấy khó chịu. Vy có được bảo em dừng không?","en":"Vy and a cousin are playing a tickling game. Vy agreed at first, but now it feels uncomfortable. May Vy ask to stop?"},
          {"vi":"Được, Vy đổi ý lúc nào cũng được","en":"Yes, Vy can change her mind any time"},
          [{"vi":"Không, vì Vy đã đồng ý từ đầu","en":"No, because Vy agreed at the start","loi":{"vi":"Đồng ý lúc đầu không có nghĩa là đồng ý mãi. Cơ thể là của Vy, thấy khó chịu thì Vy được nói “dừng lại”.","en":"Saying yes at first does not mean yes forever. It is Vy’s body, so she can say “stop” when it feels bad."}},
            {"vi":"Không, vì em họ đang chơi rất vui","en":"No, because the cousin is having fun","loi":{"vi":"Trò chơi chỉ vui khi cả hai cùng thấy thoải mái. Con thử nghĩ xem lúc này Vy đang cảm thấy thế nào.","en":"A game is only fun when both feel fine. Think about how Vy feels right now."}},
            {"vi":"Được, nhưng phải chơi hết lượt đã","en":"Yes, but only after the turn ends","loi":{"vi":"Không cần chờ hết lượt. Thấy khó chịu là được nói “dừng lại” ngay, và người kia cần dừng.","en":"There is no need to wait. Say “stop” as soon as it feels bad, and the other person should stop."}}],
          {"vi":"Cơ thể con thuộc về con. Con được đổi ý và nói “dừng lại” bất cứ lúc nào. Nếu người kia không dừng, con rời đi và kể với người lớn tin cậy.","en":"Your body belongs to you. You can change your mind and say “stop” at any time. If the other person does not stop, walk away and tell a trusted adult."}),
        q("s5-bs-rule-tt2", "s5-body-safety", 3,
          {"vi":"Một người quen qua trò chơi trên mạng rủ Minh gặp riêng và dặn giấu bố mẹ. Minh nghĩ vì đã trò chuyện nhiều nên chắc an toàn. Minh hiểu sai ở đâu?","en":"An online game acquaintance invites Minh to meet alone and keep it secret from parents. Minh thinks chatting often makes it safe. Where is Minh mistaken?"},
          {"vi":"Người quen hay quen trên mạng vẫn có thể không an toàn","en":"Acquaintances or online contacts can still be unsafe"},
          [{"vi":"Chỉ cần hẹn gặp vào ban ngày là có thể đi một mình","en":"Meeting alone is safe as long as it is daytime","loi":{"vi":"Đi gặp riêng người quen trên mạng mà giấu bố mẹ rất nguy hiểm kể cả ban ngày. Con cần từ chối, giữ tin nhắn và báo bố mẹ.","en":"Meeting an online contact secretly is unsafe even in daytime. Refuse, save the messages, and tell your parents."}},
            {"vi":"Đã lỡ hứa giữ bí mật trên mạng thì không nên kể bố mẹ","en":"Once promised online, you should not tell parents","loi":{"vi":"Lời dặn giấu bố mẹ chuyện làm con lo là bí mật xấu, không bao giờ phải giữ. Con cần báo ngay cho người lớn tin cậy.","en":"Being told to hide something from parents is a bad secret you never have to keep. Tell a trusted adult right away."}},
            {"vi":"Chỉ người lạ chưa từng nói chuyện mới cần từ chối","en":"Only complete strangers need to be refused","loi":{"vi":"Chưa an toàn nếu chỉ đề phòng người lạ. Cả người quen ngoài đời lẫn người quen trên mạng đều có thể làm điều không an toàn.","en":"Guarding only against strangers is unsafe. Both people you know and online contacts can act unsafely."}}],
          {"vi":"Người gây nguy hiểm không chỉ là người lạ mà có thể là người quen hoặc quen trên mạng. Mọi lời rủ gặp riêng và dặn giấu bố mẹ đều cần từ chối và báo ngay.","en":"Unsafe behaviour can come from acquaintances or online contacts too. Refuse secret meetings and tell a trusted adult immediately."}),
        q("s5-bs-tell-tt1", "s5-body-safety", 0,
          {"vi":"Buổi tối, Hà lo lắng về một chuyện làm mình sợ mà chưa gặp được người lớn tin cậy. Hà nhớ tới tổng đài 111. Điều nào đúng?","en":"One evening Ha is worried about something scary and cannot reach a trusted adult. Ha remembers the 111 helpline. Which is true?"},
          {"vi":"Gọi được cả buổi tối và không mất tiền","en":"It is free and open in the evening too"},
          [{"vi":"Chỉ gọi được trong giờ đi học","en":"It is only open during school hours","loi":{"vi":"Tổng đài 111 có người nghe máy suốt ngày đêm. Con không cần chờ tới sáng hôm sau.","en":"The 111 helpline is answered day and night. There is no need to wait until morning."}},
            {"vi":"Chỉ người lớn mới được gọi","en":"Only grown-ups may call","loi":{"vi":"111 là tổng đài bảo vệ trẻ em nên trẻ em tự gọi được. Người nghe máy sẽ lắng nghe con.","en":"111 is the child protection helpline, so children can call it themselves. Someone will listen."}},
            {"vi":"Phải có bằng chứng rồi mới gọi","en":"You need proof before you call","loi":{"vi":"Con không cần chứng minh điều gì. Chỉ cần thấy sợ hay lo là đã có thể gọi để được giúp.","en":"You do not have to prove anything. Feeling scared or worried is enough reason to call for help."}}],
          {"vi":"Tổng đài 111 miễn phí, có người nghe suốt ngày đêm và trẻ em tự gọi được. Hà vẫn nên kể với người lớn tin cậy khi gặp. Nguy hiểm khẩn cấp thì gọi 113.","en":"The 111 helpline is free, open day and night, and children can call it. Ha should still tell a trusted adult when possible. In urgent danger, call 113."}),
        q("s5-bs-tell-tt2", "s5-body-safety", 2,
          {"vi":"Vẽ bàn tay tin cậy, Mai chỉ ghi tên một người lớn rồi bảo: “Một người là đủ rồi.” Mai nghĩ sai ở đâu?","en":"On her hand of trusted adults, Mai writes only one name and says, “One person is enough.” What did Mai miss?"},
          {"vi":"Có lúc người ấy bận, vẫn cần người lớn khác để kể","en":"That person may be busy, so other adults are needed"},
          [{"vi":"Cần ghi thêm bạn cùng lớp cho đủ năm ngón tay","en":"She should add classmates to fill all five fingers","loi":{"vi":"Bạn bè có thể an ủi con, nhưng bàn tay tin cậy cần những người đủ sức bảo vệ con.","en":"Friends can comfort you, but this hand needs people who are able to protect you."}},
            {"vi":"Chỉ được ghi những người sống cùng nhà với mình","en":"Only people living in the same home may be listed","loi":{"vi":"Người tin cậy có thể ở trường hay ở nơi khác, như thầy cô. Con nghĩ xem ai từng lắng nghe và giúp con.","en":"A trusted adult can be at school or elsewhere, such as a teacher. Think of who has listened to you and helped."}},
            {"vi":"Ghi số 113 vào thì không cần ghi tên người lớn nào","en":"With 113 written down, no adult’s name is needed","loi":{"vi":"Số 113 dành cho lúc nguy hiểm khẩn cấp. Hằng ngày con vẫn cần người ở gần để kể chuyện.","en":"113 is for urgent danger. Day to day you still need people nearby to talk to."}}],
          {"vi":"Bàn tay tin cậy có nhiều người lớn để người này bận thì con kể tiếp với người khác, cho tới khi được giúp. Con cũng gọi được 111 (miễn phí, 24/7).","en":"A hand of trusted adults has several people, so if one is busy you can tell another until you get help. You can also call 111 (free, 24/7)."}),
        q("s5-ls-stages-tt1", "s5-life-stages", 2,
          {"vi":"Bảng ghi độ tuổi của bốn thành viên trong buổi sinh hoạt câu lạc bộ (giả sử). Ai đang ở giai đoạn tuổi vị thành niên?","en":"The table lists the ages of four club members (assumed). Who is in the adolescence stage?"},
          {"vi":"Bạn Huy","en":"Huy"},
          [{"vi":"Bé An","en":"An","loi":{"vi":"4 tuổi thuộc giai đoạn tuổi ấu thơ (từ 0 đến 9 tuổi). Con xem lại mốc tuổi của giai đoạn tuổi vị thành niên nhé.","en":"Age 4 is in childhood (0 to 9 years). Recall the age range for adolescence."}},
            {"vi":"Cô Mai","en":"Ms Mai","loi":{"vi":"32 tuổi thuộc giai đoạn tuổi trưởng thành (20 đến 59 tuổi). Tuổi vị thành niên nằm ngay trước tuổi trưởng thành.","en":"Age 32 is in adulthood (20 to 59 years). Adolescence comes right before adulthood."}},
            {"vi":"Ông Bình","en":"Mr Binh","loi":{"vi":"68 tuổi thuộc giai đoạn tuổi già (từ đủ 60 tuổi trở lên). Con tìm thành viên có độ tuổi từ 10 đến 19 trong bảng.","en":"Age 68 is in old age (60 and older). Look in the table for the member aged 10 to 19."}}],
          {"vi":"Tuổi vị thành niên từ 10 đến 19 tuổi. Trong bảng, bạn Huy 13 tuổi nên đang ở giai đoạn tuổi vị thành niên.","en":"Adolescence spans ages 10 to 19. In the table, Huy is 13 years old, so Huy is in adolescence."},
          {"loai":"bang","cot":[{"vi":"Thành viên","en":"Member"},{"vi":"Độ tuổi","en":"Age"}],"hang":[[{"vi":"Bé An","en":"An"},{"vi":"4 tuổi","en":"4 years"}],[{"vi":"Bạn Huy","en":"Huy"},{"vi":"13 tuổi","en":"13 years"}],[{"vi":"Cô Mai","en":"Ms Mai"},{"vi":"32 tuổi","en":"32 years"}],[{"vi":"Ông Bình","en":"Mr Binh"},{"vi":"68 tuổi","en":"68 years"}]],"alt":{"vi":"Bảng độ tuổi: Bé An 4 tuổi, Bạn Huy 13 tuổi, Cô Mai 32 tuổi, Ông Bình 68 tuổi.","en":"Table of ages: An 4 years, Huy 13 years, Ms Mai 32 years, Mr Binh 68 years."}}),
        q("s5-ls-stages-tt2", "s5-life-stages", 0,
          {"vi":"Lan 11 tuổi nhận thấy dạo này mình cao lên nhanh và cảm xúc đôi lúc dễ thay đổi. Lan nên làm gì để chăm sóc bản thân phù hợp?","en":"Lan, age 11, notices fast height growth and changing moods lately. What is the healthiest way for Lan to care for herself?"},
          {"vi":"Ăn đủ chất, ngủ đủ giấc và trò chuyện với người lớn tin cậy","en":"Eat well, sleep enough, ask trusted adults"},
          [{"vi":"Thức khuya hơn và ăn bớt bữa để giữ cơ thể nhẹ nhàng","en":"Stay up late and skip meals to stay light","loi":{"vi":"Thiếu ngủ và ăn thiếu chất cản trở sự phát triển ở tuổi vị thành niên. Cơ thể đang lớn cần ngủ đủ và ăn đủ.","en":"Lack of sleep and skipping meals harm growth during adolescence. A growing body needs enough food and rest."}},
            {"vi":"Giữ kín mọi băn khoăn một mình vì sợ mọi người thấy lạ","en":"Keep all worries secret so others do not notice","loi":{"vi":"Cảm xúc hay thay đổi ở tuổi 10–19 là chuyện bình thường. Chia sẻ với bố mẹ hay người lớn tin cậy giúp con thấy yên tâm hơn.","en":"Mood shifts at ages 10–19 are normal. Talking with parents or trusted adults helps you feel supported."}},
            {"vi":"Tự tìm mua thực phẩm chức năng uống mà không hỏi bố mẹ","en":"Buy supplements on your own without asking parents","loi":{"vi":"Tự ý uống sản phẩm không có hướng dẫn của người lớn hoặc bác sĩ là không an toàn. Hãy ăn uống đủ chất và hỏi bố mẹ.","en":"Taking supplements without parents or a doctor is unsafe. Eat balanced meals and ask your parents."}}],
          {"vi":"Ở tuổi vị thành niên (10–19 tuổi), cơ thể lớn nhanh và cảm xúc hay đổi là bình thường; con cần ăn đủ, ngủ đủ và hỏi người lớn tin cậy khi băn khoăn.","en":"Fast growth and mood changes are normal in adolescence (10–19); eat well, sleep enough, and talk to trusted adults."}),
        q("s5-ls-care-tt1", "s5-life-stages", 3,
          {"vi":"Ống thử đồ nhỏ cho trẻ dưới 3 tuổi có đường kính 31,7 mm. Nhà có em 2 tuổi, nhìn bảng cỡ đồ chơi (giả sử), món nào lọt ống và phải cất xa em ngay?","en":"A small-parts tester for children under 3 is 31.7 mm wide. With a 2-year-old at home, which toy in the table (assumed) fits inside and must be put away?"},
          {"vi":"Viên bi nhựa","en":"Plastic marble"},
          [{"vi":"Khối gỗ vuông","en":"Wooden block","loi":{"vi":"Cỡ 45,0 mm lớn hơn đường kính ống 31,7 mm nên không lọt ống. Con tìm món có số đo nhỏ hơn 31,7 mm trong bảng.","en":"45.0 mm is larger than the 31.7 mm tester so it does not fit inside. Find the item smaller than 31.7 mm."}},
            {"vi":"Quả bóng nhỏ","en":"Small ball","loi":{"vi":"Cỡ 35,5 mm lớn hơn 31,7 mm nên không lọt ống thử. Con so phần nguyên của từng số đo với 31,7 mm nhé.","en":"35.5 mm is wider than 31.7 mm so it does not fit. Compare each measurement against 31.7 mm."}},
            {"vi":"Xe ô tô nhựa","en":"Toy car","loi":{"vi":"Cỡ 52,0 mm là lớn nhất trong bảng, không lọt ống 31,7 mm. Đồ càng nhỏ hơn 31,7 mm càng dễ gây hóc cho em 2 tuổi.","en":"52.0 mm is the largest item and does not fit the 31.7 mm tube. Items smaller than 31.7 mm pose a choking risk."}}],
          {"vi":"Đồ nhỏ hơn 31,7 mm dễ lọt vào đường thở gây hóc. Viên bi nhựa cỡ 28,4 mm nhỏ hơn 31,7 mm nên phải cất xa tầm tay em ngay.","en":"Items under 31.7 mm pose a choking hazard. At 28.4 mm, the plastic marble fits inside the tube and must be kept away."},
          {"loai":"bang","cot":[{"vi":"Đồ chơi","en":"Toy"},{"vi":"Cỡ đo","en":"Size"}],"hang":[[{"vi":"Khối gỗ vuông","en":"Wooden block"},{"vi":"45,0 mm","en":"45.0 mm"}],[{"vi":"Quả bóng nhỏ","en":"Small ball"},{"vi":"35,5 mm","en":"35.5 mm"}],[{"vi":"Viên bi nhựa","en":"Plastic marble"},{"vi":"28,4 mm","en":"28.4 mm"}],[{"vi":"Xe ô tô nhựa","en":"Toy car"},{"vi":"52,0 mm","en":"52.0 mm"}]],"alt":{"vi":"Bảng cỡ bốn món đồ chơi: Khối gỗ vuông 45,0 mm, Quả bóng nhỏ 35,5 mm, Viên bi nhựa 28,4 mm, Xe ô tô nhựa 52,0 mm.","en":"Table of toy sizes: Wooden block 45.0 mm, Small ball 35.5 mm, Plastic marble 28.4 mm, Toy car 52.0 mm."}}),
        q("s5-ls-care-tt2", "s5-life-stages", 1,
          {"vi":"Em 2 tuổi có thể vừa nuốt một viên pin cúc áo cũ nhưng vẫn chơi vui. Bạn Tuấn định làm như trong hình. Cách làm này nguy hiểm ở đâu?","en":"A 2-year-old may have swallowed an old button battery yet still plays happily. Tuan plans the steps shown. Why is this dangerous?"},
          {"vi":"Pin cũ hay mới đều nguy hiểm, gọi người lớn và 115 ngay","en":"Any battery is an emergency; call 115 now"},
          [{"vi":"Cần móc họng gây nôn ngay cho em trước khi gọi người lớn","en":"Must force vomiting first before telling an adult","loi":{"vi":"Móc họng hay gây nôn rất nguy hiểm và có thể làm tổn thương thêm. Khi nghi em nuốt pin, không gây nôn và gọi cấp cứu ngay.","en":"Forcing vomiting is dangerous and can cause extra injury. Never induce vomiting; get emergency medical help immediately."}},
            {"vi":"Chỉ cần theo dõi thêm một tiếng rồi mới gọi cấp cứu y tế","en":"Just watch for one more hour before calling for help","loi":{"vi":"Chờ đợi dù em chưa kêu đau làm chậm cấp cứu rất nguy hiểm. Nghi nuốt pin cúc áo phải báo người lớn và đi bệnh viện ngay.","en":"Waiting even when the child feels no pain is dangerous. Suspected button-battery swallowing needs urgent hospital care."}},
            {"vi":"Nên cho em ăn thêm cơm để đẩy viên pin cũ trôi xuống nhanh","en":"Feed extra rice to push the old battery down","loi":{"vi":"Không tự cho em ăn hay uống khi nghi nuốt pin cúc áo. Hãy báo người lớn ngay và gọi 115 làm theo hướng dẫn y tế.","en":"Never give food or drink when battery swallowing is suspected. Tell an adult right away and follow 115 medical advice."}}],
          {"vi":"Pin cúc áo mới hay cũ đều rất nguy hiểm dù em chưa đau. Phải báo người lớn ngay, gọi 115 hoặc tới bệnh viện; không gây nôn, không tự cho ăn uống.","en":"Both old and new button batteries are emergencies even without pain. Tell an adult, call 115 or go to hospital; do not induce vomiting or feed."},
          {"loai":"day","o":[{"vi":"Thấy là pin cũ hết điện","en":"See it is an old battery"},{"vi":"Chờ xem em có kêu đau","en":"Wait to see if baby hurts"},{"vi":"Cho uống nước rồi theo dõi","en":"Give water and watch"}],"alt":{"vi":"Ba bước Kiên định làm: Thấy là pin cũ hết điện → Chờ xem em có kêu đau → Cho uống nước rồi theo dõi.","en":"Three steps Kien planned: See it is an old battery → Wait to see if baby hurts → Give water and watch."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5UngDung1Drills };
})(typeof window === 'undefined' ? globalThis : window);

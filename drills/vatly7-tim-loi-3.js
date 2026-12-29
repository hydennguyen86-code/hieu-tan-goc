/* Bộ luyện Vật lý 7 tìm chỗ nhầm và đổi một dữ kiện, phần 3: 6 kĩ năng, mỗi kĩ năng 4 câu (tt9, tt11: bài làm của bạn đúng chưa, nhầm ở đâu; tt10, tt12: đổi một điều thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài p7-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-vatly7-tim-loi-3.test.js.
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
    'gap': function (h) {
      var n = h.diem.length, top = Math.ceil(Math.max.apply(null, h.diem.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, pt = h.diem.map(function (c, i) { return [x0 + (i + 0.5) * w, y0 - c.so / h.vach * g]; });
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      s += '<polyline points="' + pt.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' ') + '" fill="none" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>';
      h.diem.forEach(function (c, i) { s += dot(pt[i][0], pt[i][1], 6, '#7dd3fc', ' data-part="point"') + sw(pt[i][0], y0 + 26, c.nhan); });
      return [y0 + 39, s];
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
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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
    var x = { id: id, type: 'mcq', kind: /-tt(9|11)$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.vatly7TimLoi3Drills = [
    {
      id: "vatly7-tl-phuong-phap-do", title: {"vi":"Vật lý 7 · Tìm chỗ nhầm, thử đổi: phương pháp và phép đo","en":"Physics 7 · Spot the slip, try a change: methods and measuring"}, goal: GOAL,
      levels: [
        lv("p7-method-plan", "Kế hoạch thí nghiệm công bằng", "A fair test plan"),
        lv("p7-method-data", "Đo và xử lí số liệu", "Measuring and using data")
      ],
      questions: [
        q("p7-method-plan-tt9", "p7-methods", 1,
          {"vi":"Khánh muốn biết mặt thoáng rộng hơn có làm nước bay hơi nhanh hơn không, nên làm như sơ đồ (giả sử). Bài làm này đúng hay sai ở đâu?","en":"Khanh wants to know if a wider water surface makes water evaporate faster, and works as the chart shows (made-up data). Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 2, vì đĩa và cốc khác nhau cả về nắng và nhiệt độ","en":"Wrong at step 2, because the dish and cup also differ in sunlight and temperature"},
          [{"vi":"Sai bước 1, vì đĩa rộng hơn thì phải đựng nhiều nước hơn cốc","en":"Wrong at step 1, because a wider dish must hold more water than the cup","loi":{"vi":"Nếu lượng nước ban đầu khác nhau, con còn biết phần nước mất đi là do mặt thoáng không?","en":"If the starting amounts differ, could you still tell that the water loss is due to the surface?"}},
            {"vi":"Sai bước 3, vì phải so độ sâu của nước, không so thể tích","en":"Wrong at step 3, because you must compare the depth of the water, not its volume","loi":{"vi":"Cùng 50 ml, nước trong đĩa rộng và trong cốc hẹp có sâu bằng nhau không?","en":"With the same 50 ml, is the water equally deep in a wide dish and a narrow cup?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con thử liệt kê mọi thứ khác nhau giữa đĩa và cốc. Có mấy thứ khác nhau?","en":"List everything that differs between the dish and the cup. How many things differ?"}}],
          {"vi":"Muốn biết riêng tác dụng của mặt thoáng thì đĩa và cốc phải đặt cùng một chỗ. Ở đây chỗ nắng và chỗ mát làm đổi thêm yếu tố khác.","en":"To test the surface alone, the dish and the cup must stand in the same place. Here sun and shade change other factors too."},
          {"loai":"day","o":[{"vi":"Rót 50 ml vào đĩa rộng và cốc hẹp","en":"Pour 50 ml into a wide dish and a narrow cup"},{"vi":"Đĩa để ngoài nắng, cốc để phòng mát","en":"Dish in the sun, cup in a cool room"},{"vi":"Sau 2 giờ, đo thể tích nước còn lại","en":"After 2 h, measure the volume left"}],"alt":{"vi":"Dãy 3 bước: Rót 50 ml vào đĩa rộng và cốc hẹp; Đĩa để ngoài nắng, cốc để phòng mát; Sau 2 giờ, đo thể tích nước còn lại.","en":"Three steps: Pour 50 ml into a wide dish and a narrow cup; Dish in the sun, cup in a cool room; After 2 h, measure the volume left."}}),
        q("p7-method-plan-tt10", "p7-methods", 3,
          {"vi":"Nhóm thả một chong chóng giấy từ độ cao 2 m trong phòng kín gió và ghi bảng (giả sử). Nếu mở cửa cho gió lúc mạnh lúc yếu thổi vào rồi thả lại ba lần, số đo đổi thế nào?","en":"A group drops a paper spinner from 2 m in a still room and fills in the table (made-up data). If they open the door to a wind that comes and goes and drop it three more times, how do the readings change?"},
          {"vi":"Ba lần lệch nhau nhiều hơn, khó tin hơn","en":"The three readings differ more and are less reliable"},
          [{"vi":"Vẫn sát nhau, vì độ cao vẫn là 2 m","en":"They stay close, because the height is still 2 m","loi":{"vi":"Độ cao giữ nguyên, nhưng còn điều gì tác động lên chong chóng nhẹ đang rơi?","en":"The height is the same, but what else acts on a light spinner as it falls?"}},
            {"vi":"Cả ba lần cùng tăng thêm một lượng như nhau","en":"All three rise by exactly the same amount","loi":{"vi":"Gió lúc mạnh lúc yếu thì mỗi lần thả có bị đẩy như nhau không?","en":"If the wind comes and goes, is the spinner pushed the same way in every drop?"}},
            {"vi":"Không sao, vì lấy trung bình là hết ảnh hưởng của gió","en":"It is fine, because the mean removes the effect of wind","loi":{"vi":"Số trung bình của ba lần có gió có chắc bằng thời gian rơi lúc lặng gió không?","en":"Is the mean of three windy drops sure to equal the fall time in still air?"}}],
          {"vi":"Gió là yếu tố không được giữ nguyên. Mỗi lần thả bị đẩy một kiểu nên ba số đo tản ra, và số trung bình cũng khó tin hơn.","en":"Wind is a factor that is not kept the same. Each drop is pushed differently, so the readings spread out and the mean is harder to trust."},
          {"loai":"bang","cot":[{"vi":"Lần thả","en":"Drop"},{"vi":"Thời gian rơi","en":"Fall time"}],"hang":[[{"vi":"Lần 1","en":"Drop 1"},{"vi":"2,4 s","en":"2.4 s"}],[{"vi":"Lần 2","en":"Drop 2"},{"vi":"2,5 s","en":"2.5 s"}],[{"vi":"Lần 3","en":"Drop 3"},{"vi":"2,3 s","en":"2.3 s"}]],"alt":{"vi":"Bảng. Lần thả: Lần 1, Thời gian rơi: 2,4 s; Lần thả: Lần 2, Thời gian rơi: 2,5 s; Lần thả: Lần 3, Thời gian rơi: 2,3 s.","en":"Table. Drop: Drop 1, Fall time: 2.4 s; Drop: Drop 2, Fall time: 2.5 s; Drop: Drop 3, Fall time: 2.3 s."}}),
        q("p7-method-plan-tt11", "p7-methods", 2,
          {"vi":"Linh muốn biết giấy đen có làm nước ấm lên nhanh hơn giấy trắng không. Hai cốc giống nhau đều đựng 100 ml nước ở 25 °C (giả sử). Nhận xét nào đúng?","en":"Linh wants to know if black paper makes water warm up faster than white paper. Two identical cups each hold 100 ml of water at 25 °C (made-up data). Which comment is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì phải bọc hai cốc cùng một màu cho công bằng","en":"Wrong at step 1, because both cups must have the same colour to be fair","loi":{"vi":"Nếu hai cốc cùng một màu thì Linh còn so được giấy đen với giấy trắng không?","en":"If both cups had the same colour, could Linh still compare black with white?"}},
            {"vi":"Sai bước 2, vì cốc giấy trắng phải đặt gần đèn hơn để bù lại","en":"Wrong at step 2, because the white cup must sit closer to the lamp to make up for it","loi":{"vi":"Nếu một cốc gần đèn hơn thì nước ấm lên là do màu giấy hay do khoảng cách?","en":"If one cup sits closer, is the warming due to the colour or to the distance?"}},
            {"vi":"Sai bước 3, vì mỗi lần lặp lại phải đổi sang màu giấy khác","en":"Wrong at step 3, because each repeat must use a different paper colour","loi":{"vi":"Làm lại để xem kết quả có giống lần trước không. Đổi màu giấy thì còn so được không?","en":"We repeat to see if the result comes out the same. Could you compare if the colour changed?"}}],
          {"vi":"Linh chỉ đổi màu giấy; lượng nước, nhiệt độ đầu, khoảng cách tới đèn và thời gian đều giữ nguyên, lại làm 3 lần. Kế hoạch này ổn.","en":"Linh changes only the paper colour. The water, starting temperature, lamp distance and time stay the same, and there are 3 trials. The plan works."},
          {"loai":"day","o":[{"vi":"Một cốc bọc giấy đen, một cốc giấy trắng","en":"Wrap one cup in black, one in white"},{"vi":"Cùng cách đèn 20 cm trong 15 phút","en":"Both 20 cm from the lamp for 15 min"},{"vi":"Đo nhiệt độ, làm lại đủ 3 lần","en":"Measure temperature, do 3 trials"}],"alt":{"vi":"Dãy 3 bước: Một cốc bọc giấy đen, một cốc giấy trắng; Cùng cách đèn 20 cm trong 15 phút; Đo nhiệt độ, làm lại đủ 3 lần.","en":"Three steps: Wrap one cup in black, one in white; Both 20 cm from the lamp for 15 min; Measure temperature, do 3 trials."}}),
        q("p7-method-plan-tt12", "p7-methods", 0,
          {"vi":"Để so đất mới với đất vườn, nhóm gieo 1 hạt cải vào mỗi khay, tưới và để sáng như nhau (giả sử). Nếu gieo 5 hạt vào mỗi khay thì thí nghiệm đổi thế nào?","en":"To compare new soil with garden soil, a group sows 1 mustard seed in each tray with the same water and light (made-up data). If they sow 5 seeds in each tray, how does the test change?"},
          {"vi":"Đáng tin hơn, vì bớt phụ thuộc vào một hạt hỏng","en":"More reliable, because one bad seed matters less"},
          [{"vi":"Hết công bằng, vì số hạt đã khác lúc đầu","en":"No longer fair, because the number of seeds has changed","loi":{"vi":"Công bằng là so hai khay với nhau. Số hạt ở hai khay lúc này có bằng nhau không?","en":"Being fair is about comparing the two trays. Do both trays have the same number of seeds now?"}},
            {"vi":"Khó kết luận hơn, vì không biết lấy hạt nào ra so","en":"Harder to judge, because you cannot tell which seed to compare","loi":{"vi":"Có thể so số hạt nảy mầm của cả khay, hoặc chiều cao trung bình không?","en":"Could you compare how many seeds sprout in each tray, or the mean height?"}},
            {"vi":"Không đổi gì, vì hai loại đất vẫn như cũ","en":"Nothing changes, because the two soils are the same","loi":{"vi":"Nếu khay nào cũng có đúng một hạt bị lép thì khay 1 hạt và khay 5 hạt khác nhau ra sao?","en":"If each tray happened to have one dud seed, how would a 1-seed tray and a 5-seed tray differ?"}}],
          {"vi":"Hai khay vẫn như nhau về số hạt nên vẫn công bằng. Có 5 hạt thì một hạt lép không làm hỏng cả kết luận.","en":"Both trays still have equal numbers of seeds, so the test stays fair. With 5 seeds, one dud does not spoil the conclusion."}),
        q("p7-method-data-tt9", "p7-methods", 3,
          {"vi":"Quả bóng lăn hết máng mất khoảng 14 s (giả sử). Nhóm Duy đo bằng đồng hồ đo thời gian hiện số có hai thang: 9,999 s và 99,99 s. Con kiểm tra lại, thấy thế nào?","en":"A ball takes about 14 s to roll down a track (made-up data). Duy’s group uses a digital timer with two ranges: 9.999 s and 99.99 s. Check it again. What do you find?"},
          {"vi":"Sai bước 1, vì thang 9,999 s không đo tới được 14 s","en":"Wrong at step 1, because the 9.999 s range cannot reach 14 s"},
          [{"vi":"Sai bước 2, vì mỗi lần phải thả bóng từ một độ cao khác nhau","en":"Wrong at step 2, because the ball must start from a different height each time","loi":{"vi":"Nếu mỗi lần thả từ một độ cao khác, ba số đo có còn là cùng một phép đo không?","en":"If each roll starts from a different height, are the three readings still the same measurement?"}},
            {"vi":"Sai bước 3, vì phải lấy số đo nhỏ nhất làm kết quả","en":"Wrong at step 3, because the smallest reading must be the result","loi":{"vi":"Ba lần đo thường lệch nhau một chút. Vì sao con không chọn riêng một lần?","en":"Three readings usually differ a little. Why not pick just one of them?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con thử hình dung đồng hồ chạy tới giây thứ 14. Màn hình sẽ hiện gì?","en":"Picture the timer running up to 14 seconds. What would the display show?"}}],
          {"vi":"Thời gian cần đo khoảng 14 s, lớn hơn 9,999 s, nên phải chọn thang 99,99 s trước khi đo. Thang ấy vẫn đọc được tới 0,01 s.","en":"The time is about 14 s, more than 9.999 s, so the 99.99 s range must be chosen first. It still reads to 0.01 s."},
          {"loai":"day","o":[{"vi":"Chọn thang 9,999 s","en":"Choose the 9.999 s range"},{"vi":"Thả bóng 3 lần qua hai cổng quang","en":"Roll the ball 3 times past two photogates"},{"vi":"Lấy trung bình của ba lần đo","en":"Take the mean of the three readings"}],"alt":{"vi":"Dãy 3 bước: Chọn thang 9,999 s; Thả bóng 3 lần qua hai cổng quang; Lấy trung bình của ba lần đo.","en":"Three steps: Choose the 9.999 s range; Roll the ball 3 times past two photogates; Take the mean of the three readings."}}),
        q("p7-method-data-tt10", "p7-methods", 1,
          {"vi":"Biểu đồ ghi 3 lần đo thời gian xe đồ chơi chạy (giả sử). Lần thứ tư, bạn bấm dừng chậm tay nên được 14 s. Nếu vẫn tính cả lần này, số trung bình đổi thế nào?","en":"The chart shows 3 timed runs of a toy car (made-up data). In the fourth run the timer was stopped late and showed 14 s. If this run is still counted, how does the mean change?"},
          {"vi":"Tăng từ 6 s lên 8 s","en":"It rises from 6 s to 8 s"},
          [{"vi":"Vẫn là 6 s, vì ba lần đầu không đổi","en":"It stays at 6 s, because the first three did not change","loi":{"vi":"Khi thêm một số vào nhóm, tổng và số lần đo có còn như cũ không?","en":"When a number joins the group, do the total and the number of runs stay the same?"}},
            {"vi":"Tăng từ 6 s lên 10 s","en":"It rises from 6 s to 10 s","loi":{"vi":"10 là số ở giữa 6 và 14. Nhưng 6 s là trung bình của mấy lần đo, còn 14 s là của mấy lần?","en":"10 is halfway between 6 and 14. But how many runs does 6 s stand for, and how many does 14 s?"}},
            {"vi":"Tăng từ 18 s lên 32 s","en":"It rises from 18 s to 32 s","loi":{"vi":"18 và 32 là tổng. Từ tổng sang số trung bình còn thiếu phép tính nào?","en":"18 and 32 are totals. What step is missing to get from a total to a mean?"}}],
          {"vi":"Ba lần đầu: (6 + 8 + 4) : 3 = 6 s. Thêm 14 s: (18 + 14) : 4 = 8 s. Một lần đo hỏng đã kéo số trung bình lên 2 s.","en":"First three: (6 + 8 + 4) ÷ 3 = 6 s. With 14 s: (18 + 14) ÷ 4 = 8 s. One faulty run pulled the mean up by 2 s."},
          {"loai":"cot","donVi":{"vi":"Giây","en":"Seconds"},"vach":2,"cot":[{"so":6,"nhan":{"vi":"Lần 1","en":"Run 1"}},{"so":8,"nhan":{"vi":"Lần 2","en":"Run 2"}},{"so":4,"nhan":{"vi":"Lần 3","en":"Run 3"}}],"alt":{"vi":"Biểu đồ cột thời gian chạy: lần 1 là 6 s, lần 2 là 8 s, lần 3 là 4 s.","en":"Bar chart of run times: run 1 is 6 s, run 2 is 8 s, run 3 is 4 s."}}),
        q("p7-method-data-tt11", "p7-methods", 0,
          {"vi":"Tùng cân một hòn sỏi 3 lần rồi tính khối lượng trung bình như sơ đồ (giả sử). Con đồng ý với nhận xét nào?","en":"Tung weighs a pebble 3 times, then finds the mean mass as the chart shows (made-up data). Which comment do you agree with?"},
          {"vi":"Sai bước 3, vì cân 3 lần thì tổng phải chia cho 3","en":"Wrong at step 3, because with 3 weighings the total must be divided by 3"},
          [{"vi":"Sai bước 1, vì cân cùng một hòn sỏi thì ba số phải bằng nhau","en":"Wrong at step 1, because the same pebble must give three equal readings","loi":{"vi":"Mỗi lần đặt lên cân, số chỉ có thể lệch một chút. Vậy người ta cân nhiều lần để làm gì?","en":"Each time it is placed on the scales the reading may differ a little. So why weigh it several times?"}},
            {"vi":"Sai bước 2, vì cộng ba số đo lại chỉ được 72,5 g","en":"Wrong at step 2, because the three readings add up to only 72.5 g","loi":{"vi":"Con cộng phần chữ số sau dấu phẩy trước: 0 + 6 + 9 được bao nhiêu, nhớ mấy?","en":"Add the digits after the decimal point first: what is 0 + 6 + 9, and what do you carry?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"So kết quả cuối với ba số cân được. Số trung bình có thể lớn hơn cả ba số không?","en":"Compare the final answer with the three readings. Can a mean be larger than all of them?"}}],
          {"vi":"73,5 : 3 = 24,5 g, nằm giữa 24,0 g và 24,9 g. Kết quả 36,75 g lớn hơn cả ba lần cân nên biết ngay là chưa ổn.","en":"73.5 ÷ 3 = 24.5 g, which lies between 24.0 g and 24.9 g. An answer of 36.75 g is above all three readings, so something must be off."},
          {"loai":"day","o":[{"vi":"Ghi 24,0 g; 24,6 g; 24,9 g","en":"Write 24.0 g, 24.6 g, 24.9 g"},{"vi":"Cộng lại: 73,5 g","en":"Add them: 73.5 g"},{"vi":"73,5 : 2 = 36,75 g","en":"73.5 ÷ 2 = 36.75 g"}],"alt":{"vi":"Dãy 3 bước: Ghi 24,0 g; 24,6 g; 24,9 g; Cộng lại: 73,5 g; 73,5 : 2 = 36,75 g.","en":"Three steps: Write 24.0 g, 24.6 g, 24.9 g; Add them: 73.5 g; 73.5 ÷ 2 = 36.75 g."}}),
        q("p7-method-data-tt12", "p7-methods", 2,
          {"vi":"Thanh gỗ đặt trên thước như hình (giả sử). Nếu dịch thanh gỗ để đầu trái chạm vạch 0, số chỉ ở đầu phải và chiều dài thanh gỗ thế nào?","en":"A wooden bar lies on a ruler as shown (made-up data). If you slide it so its left end touches 0, what happens to the reading at the right end and the length of the bar?"},
          {"vi":"Đầu phải chỉ 5,5 cm, thanh gỗ vẫn dài 5,5 cm","en":"Right end reads 5.5 cm, the bar is still 5.5 cm long"},
          [{"vi":"Đầu phải chỉ 7,5 cm, thanh gỗ dài 7,5 cm","en":"Right end reads 7.5 cm, the bar is 7.5 cm long","loi":{"vi":"Khi đầu trái dịch đi 2 cm thì đầu phải có đứng yên được không?","en":"When the left end slides 2 cm, can the right end stay where it is?"}},
            {"vi":"Đầu phải chỉ 5,5 cm, thanh gỗ ngắn đi 2 cm","en":"Right end reads 5.5 cm, the bar is 2 cm shorter","loi":{"vi":"Lúc đầu thanh gỗ nằm từ vạch nào tới vạch nào? Vậy nó dài bao nhiêu trước khi dịch?","en":"Which marks did the bar lie between at first? So how long was it before the slide?"}},
            {"vi":"Đầu phải chỉ 9,5 cm, thanh gỗ vẫn dài 5,5 cm","en":"Right end reads 9.5 cm, the bar is still 5.5 cm long","loi":{"vi":"Để đầu trái về vạch 0, thanh gỗ phải dịch sang bên nào?","en":"To bring the left end to 0, which way must the bar slide?"}}],
          {"vi":"Thanh gỗ dài 7,5 − 2 = 5,5 cm. Dịch đi đâu thì nó vẫn dài như thế; khi đầu trái ở vạch 0, đầu phải chỉ đúng chiều dài.","en":"The bar is 7.5 − 2 = 5.5 cm long. It keeps that length wherever it slides; with the left end at 0, the right end shows the length directly."},
          {"loai":"thuoc","dai":10,"tu":2,"den":7.5,"nhan":{"vi":"Thanh gỗ","en":"Wooden bar"},"alt":{"vi":"Thước dài 10 cm, thanh gỗ nằm từ vạch 2 cm đến vạch 7,5 cm.","en":"A 10 cm ruler with a wooden bar lying from the 2 cm mark to the 7.5 cm mark."}})
      ]
    },
    {
      id: "vatly7-tl-chu-vi-trai-dat", title: {"vi":"Vật lý 7 · Tìm chỗ nhầm, thử đổi: góc bóng và chu vi Trái Đất","en":"Physics 7 · Spot the slip, try a change: shadow angles and Earth’s circumference"}, goal: GOAL,
      levels: [
        lv("p7-er-angle", "Góc bóng và góc ở tâm", "Shadow angle and central angle"),
        lv("p7-er-compute", "Tính chu vi Trái Đất", "Working out Earth’s circumference")
      ],
      questions: [
        q("p7-er-angle-tt9", "p7-eratosthenes", 1,
          {"vi":"Nhóm Hoa tìm góc ở tâm giữa hai trường trên cùng kinh tuyến như sơ đồ (giả sử, không nhìn Mặt Trời). Con đồng ý với nhận xét nào?","en":"Hoa’s group finds the central angle between two schools on one meridian as the chart shows (made-up data; never look at the Sun). Which comment do you agree with?"},
          {"vi":"Sai bước 1, vì cọc phải thẳng đứng theo dây dọi","en":"Wrong at step 1, because the stick must stand upright along a plumb line"},
          [{"vi":"Sai bước 2, vì đo lúc sáng sớm thì bóng dài và rõ hơn","en":"Wrong at step 2, because early morning shadows are longer and clearer","loi":{"vi":"Hai trường phải đo vào lúc Mặt Trời ở vị trí nào thì hai góc bóng mới so được với nhau?","en":"At what position of the Sun must both schools measure so that the two angles can be compared?"}},
            {"vi":"Sai bước 3, vì hai bóng cùng phía thì phải cộng hai góc","en":"Wrong at step 3, because shadows on the same side must be added","loi":{"vi":"Con vẽ hai cọc trên cùng một cung tròn, bóng ngả cùng phía. Góc ở tâm là phần chung hay phần chênh?","en":"Draw two sticks on one arc with shadows on the same side. Is the central angle the overlap or the difference?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Góc bóng chỉ dùng được khi đường của cây cọc đi qua tâm Trái Đất. Cọc thế nào thì được như vậy?","en":"The shadow angle works only if the line of the stick passes through Earth’s centre. What kind of stick does that?"}}],
          {"vi":"Cọc thẳng đứng theo dây dọi thì kéo dài xuống sẽ qua tâm Trái Đất. Cọc nghiêng thì góc đo được không còn liên quan đúng với góc ở tâm.","en":"A stick upright along a plumb line points down to Earth’s centre. With a tilted stick, the measured angle no longer matches the central angle."},
          {"loai":"day","o":[{"vi":"Cắm cọc nghiêng về phía nắng","en":"Tilt the stick towards the sunlight"},{"vi":"Đo góc bóng lúc chính ngọ","en":"Measure the shadow angle at solar noon"},{"vi":"Hai bóng cùng ngả về Bắc: lấy hiệu hai góc","en":"Both shadows point north: subtract the angles"}],"alt":{"vi":"Dãy 3 bước: Cắm cọc nghiêng về phía nắng; Đo góc bóng lúc chính ngọ; Hai bóng cùng ngả về Bắc: lấy hiệu hai góc.","en":"Three steps: Tilt the stick towards the sunlight; Measure the shadow angle at solar noon; Both shadows point north: subtract the angles."}}),
        q("p7-er-angle-tt10", "p7-eratosthenes", 2,
          {"vi":"Bảng ghi góc bóng lúc chính ngọ ở hai trường trên cùng kinh tuyến (giả sử, không nhìn Mặt Trời). Nếu bóng 5° ở trường Y ngả về Nam chứ không phải về Bắc, góc ở tâm giữa hai trường đổi thế nào?","en":"The table shows noon shadow angles at two schools on one meridian (made-up data; never look at the Sun). If the 5° shadow at School Y pointed south instead of north, how would the central angle between the schools change?"},
          {"vi":"Từ 12° tăng lên 22°","en":"From 12° up to 22°"},
          [{"vi":"Vẫn là 12°, vì hai số đo không đổi","en":"Still 12°, because the two readings are the same","loi":{"vi":"Bóng ngả về hai phía thì nơi Mặt Trời ở đỉnh đầu nằm ở đâu so với hai trường?","en":"If the shadows point opposite ways, where is the place with the Sun overhead, compared with the two schools?"}},
            {"vi":"Từ 22° giảm xuống 12°","en":"From 22° down to 12°","loi":{"vi":"Lúc đầu hai bóng cùng ngả về Bắc. Khi đó con cộng hay trừ hai góc?","en":"At first both shadows point north. Do you add or subtract the angles then?"}},
            {"vi":"Từ 17° tăng lên 22°","en":"From 17° up to 22°","loi":{"vi":"17° là góc bóng của riêng trường X. Lúc đầu trường Y có bóng không?","en":"17° is the angle at School X alone. Did School Y have a shadow at first?"}}],
          {"vi":"Hai bóng cùng phía: 17° − 5° = 12°. Hai bóng khác phía thì nơi không có bóng nằm giữa hai trường, nên cộng lại: 17° + 5° = 22°.","en":"Same side: 17° − 5° = 12°. With shadows on opposite sides, the place with no shadow lies between the schools, so add: 17° + 5° = 22°."},
          {"loai":"bang","cot":[{"vi":"Trường","en":"School"},{"vi":"Góc bóng","en":"Angle"},{"vi":"Bóng ngả về","en":"Points"}],"hang":[[{"vi":"Trường X","en":"School X"},"17°",{"vi":"Bắc","en":"North"}],[{"vi":"Trường Y","en":"School Y"},"5°",{"vi":"Bắc","en":"North"}]],"alt":{"vi":"Bảng. Trường: Trường X, Góc bóng: 17°, Bóng ngả về: Bắc; Trường: Trường Y, Góc bóng: 5°, Bóng ngả về: Bắc.","en":"Table. School: School X, Angle: 17°, Points: North; School: School Y, Angle: 5°, Points: North."}}),
        q("p7-er-angle-tt11", "p7-eratosthenes", 3,
          {"vi":"Lúc chính ngọ, cọc ở M không có bóng, cọc ở N trên cùng kinh tuyến có góc bóng 14° (giả sử, không nhìn Mặt Trời). Minh suy ra góc ở tâm như sơ đồ. Nhận xét nào đúng?","en":"At solar noon a stick at M has no shadow and a stick at N on the same meridian has a shadow angle of 14° (made-up data; never look at the Sun). Minh works out the central angle as the chart shows. Which comment is right?"},
          {"vi":"Sai bước 3, vì hai góc so le trong bằng nhau, đều là 14°","en":"Wrong at step 3, because alternate angles are equal, so both are 14°"},
          [{"vi":"Sai bước 1, vì tia nắng từ Mặt Trời toả ra nên không song song","en":"Wrong at step 1, because sunlight spreads out from the Sun, so it is not parallel","loi":{"vi":"Mặt Trời rất xa. Hai tia tới hai thành phố lệch nhau nhiều hay gần như không lệch?","en":"The Sun is very far away. Do rays reaching two cities differ much in direction, or hardly at all?"}},
            {"vi":"Sai bước 2, vì đường kéo dài của cọc N không đi qua tâm","en":"Wrong at step 2, because the line of stick N does not pass through the centre","loi":{"vi":"Dây dọi ở bất kì nơi nào trên Trái Đất chỉ về đâu?","en":"Where does a plumb line point, anywhere on Earth?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con vẽ hai đường song song và một đường cắt ngang như chữ Z, rồi so hai góc ở hai khúc gấp.","en":"Draw two parallel lines and a line crossing them like a Z, then compare the angles at the two corners."}}],
          {"vi":"Đường qua tâm và cọc N cắt hai tia song song, tạo hai góc so le trong bằng nhau. Góc ở tâm bằng góc bóng: 14°, không phải 76°.","en":"The line through the centre and stick N crosses two parallel rays and makes equal alternate angles. The central angle equals the shadow angle: 14°, not 76°."},
          {"loai":"day","o":[{"vi":"Hai tia nắng tới M và N song song","en":"The rays reaching M and N are parallel"},{"vi":"Kéo dài cọc N xuống tới tâm","en":"Extend stick N down to the centre"},{"vi":"Góc ở tâm: 90° − 14° = 76°","en":"Central angle: 90° − 14° = 76°"}],"alt":{"vi":"Dãy 3 bước: Hai tia nắng tới M và N song song; Kéo dài cọc N xuống tới tâm; Góc ở tâm: 90° − 14° = 76°.","en":"Three steps: The rays reaching M and N are parallel; Extend stick N down to the centre; Central angle: 90° − 14° = 76°."}}),
        q("p7-er-angle-tt12", "p7-eratosthenes", 0,
          {"vi":"Lúc chính ngọ, thành phố A không có bóng, thành phố B ở phía bắc A trên cùng kinh tuyến có góc bóng 11° (giả sử, không nhìn Mặt Trời). Nếu đo ở thành phố C cũng ở phía bắc nhưng xa A gấp đôi B, góc ở tâm và góc bóng thế nào?","en":"At solar noon city A has no shadow, and city B, north of A on the same meridian, has a shadow angle of 11° (made-up data; never look at the Sun). If you measure at city C, also to the north but twice as far from A, what are the central angle and the shadow angle?"},
          {"vi":"Cả hai góc đều là 22°","en":"Both angles are 22°"},
          [{"vi":"Góc ở tâm 22°, góc bóng vẫn 11°","en":"Central angle 22°, shadow angle still 11°","loi":{"vi":"Hai góc này là hai góc so le trong. Một góc đổi thì góc kia có đứng yên được không?","en":"These two are alternate angles. If one changes, can the other stay the same?"}},
            {"vi":"Góc ở tâm vẫn 11°, góc bóng 22°","en":"Central angle still 11°, shadow angle 22°","loi":{"vi":"Cung AC dài gấp đôi cung AB thì hai bán kính tới A và C mở rộng ra thế nào?","en":"Arc AC is twice as long as arc AB. What happens to the opening between the radii to A and C?"}},
            {"vi":"Cả hai góc đều còn 5,5°","en":"Both angles drop to 5.5°","loi":{"vi":"Đi càng xa nơi không có bóng thì bóng cọc lúc chính ngọ dài ra hay ngắn lại?","en":"As you go further from the place with no shadow, does the noon shadow get longer or shorter?"}}],
          {"vi":"Trên cùng một đường tròn, cung dài gấp đôi thì góc ở tâm gấp đôi: 22°. Góc bóng luôn bằng góc ở tâm nên cũng là 22°.","en":"On one circle, an arc twice as long has twice the central angle: 22°. The shadow angle always equals the central angle, so it is 22° too."}),
        q("p7-er-compute-tt9", "p7-eratosthenes", 0,
          {"vi":"Hai nơi trên cùng kinh tuyến cách nhau 1 350 km, góc bóng lúc chính ngọ chênh nhau 12° (giả sử, không nhìn Mặt Trời). Một bạn tính chu vi Trái Đất như sơ đồ. Con kiểm tra lại, thấy thế nào?","en":"Two places on one meridian are 1 350 km apart and their noon shadow angles differ by 12° (made-up data; never look at the Sun). A student works out Earth’s circumference as the chart shows. Check it again. What do you find?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì phải lấy 180° : 12° = 15 phần","en":"Wrong at step 1, because it should be 180° ÷ 12° = 15 parts","loi":{"vi":"Đi một vòng quanh Trái Đất ứng với góc ở tâm bao nhiêu độ?","en":"How many degrees at the centre make one full trip around Earth?"}},
            {"vi":"Sai bước 2, vì phải lấy 1 350 km chia cho 30 phần","en":"Wrong at step 2, because 1 350 km must be divided by 30 parts","loi":{"vi":"1 350 km là một phần hay là cả vòng? Cả vòng phải dài hơn hay ngắn hơn?","en":"Is 1 350 km one part or the whole circle? Should the whole be longer or shorter?"}},
            {"vi":"Sai bước 3, vì 1 350 · 30 chỉ bằng 4 050 km","en":"Wrong at step 3, because 1 350 · 30 is only 4 050 km","loi":{"vi":"Con nhẩm nhanh 1 000 · 30 rồi so với 4 050.","en":"Quickly work out 1 000 · 30 and compare it with 4 050."}}],
          {"vi":"Cả vòng có 360° : 12° = 30 phần, mỗi phần 1 350 km, nên chu vi là 40 500 km. Thử lại: 40 500 : 30 = 1 350.","en":"The full circle has 360° ÷ 12° = 30 parts of 1 350 km each, so the circumference is 40 500 km. Check: 40 500 ÷ 30 = 1 350."},
          {"loai":"day","o":[{"vi":"Số phần: 360° : 12° = 30","en":"Parts: 360° ÷ 12° = 30"},{"vi":"Chu vi bằng 1 350 · 30","en":"Circumference is 1 350 · 30"},{"vi":"Kết quả: 40 500 km","en":"Result: 40 500 km"}],"alt":{"vi":"Dãy 3 bước: Số phần: 360° : 12° = 30; Chu vi bằng 1 350 · 30; Kết quả: 40 500 km.","en":"Three steps: Parts: 360° ÷ 12° = 30; Circumference is 1 350 · 30; Result: 40 500 km."}}),
        q("p7-er-compute-tt10", "p7-eratosthenes", 3,
          {"vi":"Bảng ghi số liệu đo theo cách của Eratosthenes (giả sử, không nhìn Mặt Trời). Đo lại thì thấy khoảng cách đúng là 2 200 km, còn góc chênh vẫn 20°. Chu vi tính ra đổi thế nào?","en":"The table shows data measured the way Eratosthenes did (made-up data; never look at the Sun). A new survey finds the distance is really 2 200 km, while the angle difference is still 20°. How does the calculated circumference change?"},
          {"vi":"Tăng 3 600 km","en":"It goes up by 3 600 km"},
          [{"vi":"Tăng 200 km","en":"It goes up by 200 km","loi":{"vi":"Một phần dài thêm 200 km. Cả vòng có mấy phần như thế?","en":"One part is 200 km longer. How many such parts make the whole circle?"}},
            {"vi":"Tăng 4 000 km","en":"It goes up by 4 000 km","loi":{"vi":"4 000 là 200 nhân với 20. Con số 20 là số độ hay số phần của vòng tròn?","en":"4 000 is 200 times 20. Is 20 a number of degrees or a number of parts?"}},
            {"vi":"Không đổi, vì góc vẫn 20°","en":"No change, because the angle is still 20°","loi":{"vi":"Góc cho biết số phần. Còn độ dài của mỗi phần thì lấy từ đâu?","en":"The angle tells you the number of parts. Where does the length of each part come from?"}}],
          {"vi":"Vòng tròn có 360° : 20° = 18 phần. Mỗi phần dài thêm 200 km nên cả vòng dài thêm 200 · 18 = 3 600 km, từ 36 000 lên 39 600 km.","en":"The circle has 360° ÷ 20° = 18 parts. Each is 200 km longer, so the whole is 200 · 18 = 3 600 km longer, from 36 000 to 39 600 km."},
          {"loai":"bang","cot":[{"vi":"Đại lượng","en":"Quantity"},{"vi":"Số đo","en":"Value"}],"hang":[[{"vi":"Khoảng cách","en":"Distance"},"2 000 km"],[{"vi":"Góc chênh","en":"Angle gap"},"20°"]],"alt":{"vi":"Bảng. Đại lượng: Khoảng cách, Số đo: 2 000 km; Đại lượng: Góc chênh, Số đo: 20°.","en":"Table. Quantity: Distance, Value: 2 000 km; Quantity: Angle gap, Value: 20°."}}),
        q("p7-er-compute-tt11", "p7-eratosthenes", 1,
          {"vi":"Quân đo ở hai trường trên cùng kinh tuyến lúc chính ngọ (giả sử, không nhìn Mặt Trời) rồi tính chu vi Trái Đất như sơ đồ. Bài làm này đúng hay sai ở đâu?","en":"Quan measures at two schools on one meridian at solar noon (made-up data; never look at the Sun), then works out Earth’s circumference as the chart shows. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 2, vì phải nhân 880 với số phần 360° : 8°","en":"Wrong at step 2, because 880 must be multiplied by 360° ÷ 8° parts"},
          [{"vi":"Sai bước 1, vì phải dùng góc 90° − 8° = 82°","en":"Wrong at step 1, because the angle to use is 90° − 8° = 82°","loi":{"vi":"Góc ở tâm bằng góc giữa cây cọc và tia nắng, hay bằng góc giữa tia nắng và mặt đất?","en":"Is the central angle equal to the angle between stick and ray, or between ray and ground?"}},
            {"vi":"Sai bước 3, vì 880 · 8 phải bằng 7 400","en":"Wrong at step 3, because 880 · 8 should be 7 400","loi":{"vi":"Con tính riêng 800 · 8 và 80 · 8 rồi cộng lại.","en":"Work out 800 · 8 and 80 · 8, then add them."}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Kết quả này so với khoảng 40 000 km trong bài học thì thế nào?","en":"How does this result compare with the roughly 40 000 km from the lesson?"}}],
          {"vi":"8° là một phần trong 360° : 8° = 45 phần, nên chu vi là 880 · 45 = 39 600 km. Nhân với 8 là nhân với số độ, không phải số phần.","en":"8° is one of 360° ÷ 8° = 45 parts, so the circumference is 880 · 45 = 39 600 km. Multiplying by 8 uses degrees, not parts."},
          {"loai":"day","o":[{"vi":"Cách nhau 880 km, góc ở tâm 8°","en":"880 km apart, central angle 8°"},{"vi":"Chu vi bằng 880 · 8","en":"Circumference is 880 · 8"},{"vi":"Kết quả: 7 040 km","en":"Result: 7 040 km"}],"alt":{"vi":"Dãy 3 bước: Cách nhau 880 km, góc ở tâm 8°; Chu vi bằng 880 · 8; Kết quả: 7 040 km.","en":"Three steps: 880 km apart, central angle 8°; Circumference is 880 · 8; Result: 7 040 km."}}),
        q("p7-er-compute-tt12", "p7-eratosthenes", 2,
          {"vi":"Ở Trái Đất, hai nơi cách nhau 660 km dọc kinh tuyến có góc ở tâm 6° (giả sử). Trên một hành tinh tưởng tượng, hai nơi cũng cách nhau 660 km nhưng góc ở tâm là 12°. Chu vi hành tinh ấy thế nào?","en":"On Earth, two places 660 km apart along a meridian have a central angle of 6° (made-up data). On an imaginary planet, two places are also 660 km apart but the central angle is 12°. What is that planet’s circumference like?"},
          {"vi":"Bằng một nửa Trái Đất, 19 800 km","en":"Half of Earth’s, 19 800 km"},
          [{"vi":"Gấp đôi Trái Đất, 79 200 km","en":"Twice Earth’s, 79 200 km","loi":{"vi":"Góc mỗi phần lớn hơn thì cả vòng 360° chia được nhiều phần hơn hay ít phần hơn?","en":"If each part has a larger angle, does 360° split into more parts or fewer?"}},
            {"vi":"Bằng Trái Đất, vì cùng cách 660 km","en":"Same as Earth’s, because both are 660 km","loi":{"vi":"Cùng một đoạn đường 660 km, trên quả bóng to và quả bóng nhỏ thì chỗ nào cong nhiều hơn?","en":"For the same 660 km path, does a big ball or a small ball curve more?"}},
            {"vi":"Ngắn hơn Trái Đất 660 km, còn 38 940 km","en":"660 km shorter than Earth’s, 38 940 km","loi":{"vi":"Con đếm số phần 660 km của mỗi hành tinh. Chúng hơn kém nhau đúng một phần sao?","en":"Count the 660 km parts on each planet. Do they differ by just one part?"}}],
          {"vi":"Trái Đất: 660 · (360 : 6) = 660 · 60 = 39 600 km. Hành tinh kia: 660 · (360 : 12) = 660 · 30 = 19 800 km. Hành tinh nhỏ hơn thì mặt cong hơn.","en":"Earth: 660 · (360 ÷ 6) = 660 · 60 = 39 600 km. The other planet: 660 · (360 ÷ 12) = 660 · 30 = 19 800 km. A smaller planet curves more."})
      ]
    },
    {
      id: "vatly7-tl-vung-mu", title: {"vi":"Vật lý 7 · Tìm chỗ nhầm, thử đổi: vùng mù quanh xe tải","en":"Physics 7 · Spot the slip, try a change: blind zones around trucks"}, goal: GOAL,
      levels: [
        lv("p7-tb-cone", "Vùng nhìn qua gương phẳng", "The view in a plane mirror"),
        lv("p7-tb-safe", "Đứng và đi ở đâu cho an toàn", "Where to stand and move safely")
      ],
      questions: [
        q("p7-tb-cone-tt9", "p7-truck-blindspot", 3,
          {"vi":"Trên mô hình bàn, gương phẳng rộng 22 cm, ảnh E' của mắt cách gương 35 cm (giả sử). Hà tìm bề rộng vùng nhìn ở chỗ cách E' 210 cm như sơ đồ. Nhận xét nào đúng?","en":"On a table model, a plane mirror is 22 cm wide and the image E' of the eye is 35 cm from it (made-up data). Ha finds how wide the view is 210 cm from E' as the chart shows. Which comment is right?"},
          {"vi":"Sai bước 3, vì xa gấp 6 thì rộng gấp 6, là 22 · 6 = 132 cm","en":"Wrong at step 3, because 6 times as far means 6 times as wide: 22 · 6 = 132 cm"},
          [{"vi":"Sai bước 1, vì ảnh của mắt nằm ngay trên mặt gương","en":"Wrong at step 1, because the image of the eye lies on the mirror itself","loi":{"vi":"Khi con soi gương phẳng rồi lùi ra xa, ảnh của con ở nguyên trên mặt gương hay cũng lùi ra?","en":"When you step back from a plane mirror, does your image stay on the glass or move back too?"}},
            {"vi":"Sai bước 2, vì phải lấy 210 − 35 = 175 cm","en":"Wrong at step 2, because it should be 210 − 35 = 175 cm","loi":{"vi":"Hai tia loe đều từ E'. Muốn biết rộng gấp mấy lần thì so hai khoảng cách bằng phép tính nào?","en":"The two rays spread evenly from E'. To find how many times wider, which operation compares the distances?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con thử một trường hợp dễ: ở chỗ xa E' gấp đôi gương thì vùng nhìn rộng bao nhiêu?","en":"Try an easy case: twice as far from E' as the mirror, how wide is the view?"}}],
          {"vi":"Hai tia biên loe đều từ E'. Ở xa gấp 6 lần thì vùng nhìn rộng gấp 6 lần bề rộng gương: 22 · 6 = 132 cm.","en":"The two edge rays spread evenly from E'. At 6 times the distance, the view is 6 times the mirror width: 22 · 6 = 132 cm."},
          {"loai":"day","o":[{"vi":"Lấy ảnh E' đối xứng với mắt qua gương","en":"Take E', the mirror image of the eye"},{"vi":"So khoảng cách: 210 : 35 = 6","en":"Compare distances: 210 ÷ 35 = 6"},{"vi":"Bề rộng: 22 + 6 = 28 cm","en":"Width: 22 + 6 = 28 cm"}],"alt":{"vi":"Dãy 3 bước: Lấy ảnh E' đối xứng với mắt qua gương; So khoảng cách: 210 : 35 = 6; Bề rộng: 22 + 6 = 28 cm.","en":"Three steps: Take E', the mirror image of the eye; Compare distances: 210 ÷ 35 = 6; Width: 22 + 6 = 28 cm."}}),
        q("p7-tb-cone-tt10", "p7-truck-blindspot", 1,
          {"vi":"Trên mô hình bàn, gương phẳng đứng yên (giả sử). Nếu đưa mắt E lại gần gương hơn, ảnh E' và góc mở của vùng nhìn qua gương đổi thế nào?","en":"On a table model, a plane mirror stays still (made-up data). If the eye E moves closer to the mirror, how do the image E' and the opening angle of the view change?"},
          {"vi":"E' lại gần gương, góc mở rộng ra","en":"E' moves closer, the angle opens wider"},
          [{"vi":"E' lại gần gương, góc mở hẹp lại","en":"E' moves closer, the angle gets narrower","loi":{"vi":"Con vẽ hai tia từ một điểm qua hai đầu đoạn thẳng, rồi dời điểm ấy lại gần. Hai tia khép lại hay xoè ra?","en":"Draw two rays from a point through the ends of a line, then move the point closer. Do the rays close up or spread?"}},
            {"vi":"E' lại gần gương, góc mở không đổi","en":"E' moves closer, the angle stays the same","loi":{"vi":"Gương đứng yên, nhưng đỉnh của góc là E'. Đỉnh dời chỗ thì góc có giữ nguyên không?","en":"The mirror stays still, but the vertex of the angle is E'. Does the angle stay the same when its vertex moves?"}},
            {"vi":"E' ra xa gương, góc mở hẹp lại","en":"E' moves away, the angle gets narrower","loi":{"vi":"Mắt và ảnh đối xứng nhau qua gương. Mắt cách gương 10 cm thì ảnh cách gương bao nhiêu?","en":"The eye and its image are symmetrical about the mirror. If the eye is 10 cm away, how far is the image?"}}],
          {"vi":"Ảnh luôn cách gương đúng bằng mắt, nên mắt lại gần thì E' cũng lại gần. Hai tia từ E' qua hai mép gương khi đó xoè rộng hơn.","en":"The image is always as far from the mirror as the eye, so E' comes closer too. The two rays from E' past the mirror edges then spread wider."}),
        q("p7-tb-cone-tt11", "p7-truck-blindspot", 0,
          {"vi":"Phong viết ba bước dựng vùng nhìn thấy qua một gương phẳng, nhìn từ trên xuống. Bài làm này đúng hay sai ở đâu?","en":"Phong writes three steps for drawing the region seen in a plane mirror, viewed from above. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 1, vì ảnh E' phải ở phía sau gương","en":"Wrong at step 1, because the image E' must be behind the mirror"},
          [{"vi":"Sai bước 2, vì chỉ cần một tia đi qua giữa gương","en":"Wrong at step 2, because one ray through the middle is enough","loi":{"vi":"Một tia ở giữa có cho biết vùng nhìn dừng lại ở đâu về bên trái và bên phải không?","en":"Does one ray in the middle tell you where the view ends on the left and right?"}},
            {"vi":"Sai bước 3, vì vùng nhìn thấy nằm ngoài hai tia","en":"Wrong at step 3, because the region seen lies outside the two rays","loi":{"vi":"Đứng ở ngoài hai tia ấy, đường thẳng nối con với E' có còn đi qua mặt gương không?","en":"If you stand outside those rays, does the straight line from you to E' still pass through the mirror?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con nhớ lại lúc soi gương: ảnh của mình có vẻ nằm ở phía nào của tấm gương?","en":"Think of looking in a mirror: on which side of the glass does your image seem to be?"}}],
          {"vi":"Ảnh qua gương phẳng đối xứng với vật, nên ở phía sau gương. Có E' đúng chỗ rồi mới kẻ hai tia qua hai mép gương.","en":"An image in a plane mirror is symmetrical to the object, so it is behind the mirror. Only with E' in the right place can you draw the two edge rays."},
          {"loai":"day","o":[{"vi":"Vẽ ảnh E' ở cùng phía với mắt E","en":"Draw E' on the same side as eye E"},{"vi":"Kẻ hai tia từ E' qua hai mép gương","en":"Draw two rays from E' past the mirror edges"},{"vi":"Vùng nhìn thấy nằm giữa hai tia","en":"The region seen lies between the rays"}],"alt":{"vi":"Dãy 3 bước: Vẽ ảnh E' ở cùng phía với mắt E; Kẻ hai tia từ E' qua hai mép gương; Vùng nhìn thấy nằm giữa hai tia.","en":"Three steps: Draw E' on the same side as eye E; Draw two rays from E' past the mirror edges; The region seen lies between the rays."}}),
        q("p7-tb-cone-tt12", "p7-truck-blindspot", 2,
          {"vi":"Bảng ghi góc giữa thành xe tải và hai tia biên của vùng nhìn qua gương phải (cùng một phía, giả sử). Sau khi xoay nhẹ gương vào trong, góc mở và dải mù sát hông xe thế nào?","en":"The table shows the angles between the truck’s side and the two edge rays of the view in the right mirror (same side, made-up data). After the mirror is turned slightly inwards, what happens to the opening angle and the blind strip beside the truck?"},
          {"vi":"Góc mở vẫn 32°, dải mù còn 10°","en":"The opening stays 32°, the blind strip is now 10°"},
          [{"vi":"Góc mở vẫn 32°, dải mù không còn","en":"The opening stays 32°, the blind strip is gone","loi":{"vi":"Tia gần thành xe nhất lúc này hợp với thành xe mấy độ? Phần nằm giữa có ai nhìn thấy không?","en":"What angle does the nearest ray make with the side now? Can the driver see into the gap?"}},
            {"vi":"Góc mở còn 26°, dải mù còn 10°","en":"The opening is now 26°, the blind strip is 10°","loi":{"vi":"26 là 42 trừ 16. Hai góc ấy có ở cùng một dòng của bảng không?","en":"26 is 42 minus 16. Are those two angles in the same row of the table?"}},
            {"vi":"Góc mở là 42°, dải mù vẫn 16°","en":"The opening is 42°, the blind strip stays 16°","loi":{"vi":"42° tính từ thành xe tới tia xa. Góc mở thì tính từ tia nào tới tia nào?","en":"42° runs from the truck’s side to the far ray. Which two rays does the opening lie between?"}}],
          {"vi":"Góc mở: 48° − 16° = 32° và 42° − 10° = 32°, không đổi. Vùng nhìn chỉ quay lại gần thành xe, nên dải mù hẹp từ 16° còn 10° mà không mất hẳn.","en":"Opening: 48° − 16° = 32° and 42° − 10° = 32°, unchanged. The view only turns towards the truck, so the blind strip shrinks from 16° to 10° but does not vanish."},
          {"loai":"bang","cot":[{"vi":"Gương","en":"Mirror"},{"vi":"Tia gần","en":"Near ray"},{"vi":"Tia xa","en":"Far ray"}],"hang":[[{"vi":"Ban đầu","en":"Before"},"16°","48°"],[{"vi":"Sau khi xoay","en":"After"},"10°","42°"]],"alt":{"vi":"Bảng. Gương: Ban đầu, Tia gần: 16°, Tia xa: 48°; Gương: Sau khi xoay, Tia gần: 10°, Tia xa: 42°.","en":"Table. Mirror: Before, Near ray: 16°, Far ray: 48°; Mirror: After, Near ray: 10°, Far ray: 42°."}}),
        q("p7-tb-safe-tt9", "p7-truck-blindspot", 0,
          {"vi":"Huy đi bộ tới ngã tư, thấy một xe tải đang dừng sắp rẽ phải. Huy định làm như sơ đồ. Con đồng ý với nhận xét nào?","en":"Huy walks up to a junction where a stopped truck is about to turn right. Huy plans to do what the chart shows. Which comment do you agree with?"},
          {"vi":"Sai bước 2, vì chỗ đó tài xế khó thấy và xe rẽ sẽ quét qua","en":"Wrong at step 2, because the driver can hardly see there and the turning truck sweeps over it"},
          [{"vi":"Sai bước 1, vì xe đang dừng thì đèn xi-nhan chưa có ý nghĩa","en":"Wrong at step 1, because indicators mean nothing while the truck is stopped","loi":{"vi":"Đèn báo điều xe sắp làm. Biết trước xe sắp rẽ thì con chọn chỗ đứng thế nào?","en":"The light tells what the truck is about to do. Knowing it will turn, how would you choose where to stand?"}},
            {"vi":"Sai bước 3, vì nên đi qua trước đầu xe trong lúc xe còn dừng","en":"Wrong at step 3, because it is better to cross in front while the truck is still stopped","loi":{"vi":"Xe có thể lăn bánh lúc nào? Người ngồi trên cabin cao có thấy người ở sát đầu xe không?","en":"When might the truck start moving? Can someone in a high cab see a person close to the front?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con hình dung thân xe dài đang rẽ phải: bánh sau đi sát lề hơn hay xa lề hơn bánh trước?","en":"Picture a long truck turning right: do the back wheels pass nearer to the kerb than the front ones, or further from it?"}}],
          {"vi":"Sát cửa phải là vùng mù, lại nằm trong phần đường xe quét qua khi rẽ. Huy nên lùi sâu vào vỉa hè, xa góc cua, rồi chờ xe đi hẳn.","en":"Close to the right door is a blind zone, and the turning truck sweeps over it. Huy should step well back on the pavement, away from the corner, and wait until the truck has gone."},
          {"loai":"day","o":[{"vi":"Thấy xe bật xi-nhan phải","en":"Notice the right indicator is on"},{"vi":"Đứng sát cửa phải của xe để chờ","en":"Wait close to the truck’s right door"},{"vi":"Chờ xe rẽ xong hẳn mới đi","en":"Go only after the truck has turned"}],"alt":{"vi":"Dãy 3 bước: Thấy xe bật xi-nhan phải; Đứng sát cửa phải của xe để chờ; Chờ xe rẽ xong hẳn mới đi.","en":"Three steps: Notice the right indicator is on; Wait close to the truck’s right door; Go only after the truck has turned."}}),
        q("p7-tb-safe-tt10", "p7-truck-blindspot", 2,
          {"vi":"Trong sân kín, xe tải tắt máy, thầy cô đo chiều dài vùng mù trước đầu xe với ba chiếc cọc (giả sử). Cọc thấp đi 0,3 m thì vùng mù dài thêm đều như biểu đồ. Nếu dùng cọc 0,7 m thì vùng mù dài khoảng bao nhiêu?","en":"In a closed yard with the truck switched off, teachers measure the blind zone in front of it using three poles (made-up data). Each 0.3 m drop in height adds the same length, as the chart shows. About how long is the blind zone for a 0.7 m pole?"},
          {"vi":"8 m, dài hơn cọc 1,0 m là 2 m","en":"8 m, which is 2 m longer than for 1.0 m"},
          [{"vi":"4 m, ngắn hơn cọc 1,0 m là 2 m","en":"4 m, which is 2 m shorter than for 1.0 m","loi":{"vi":"Từ trái sang phải trên biểu đồ, cọc thấp dần. Khi đó vùng mù dài ra hay ngắn lại?","en":"From left to right on the chart the poles get shorter. Does the blind zone grow or shrink?"}},
            {"vi":"6 m, vẫn bằng cọc 1,0 m","en":"6 m, the same as for 1.0 m","loi":{"vi":"Cọc thấp hơn nữa thì phải đứng xa hơn hay gần hơn mới lọt vào tầm mắt tài xế?","en":"Must an even shorter pole stand further away or closer to come into the driver’s view?"}},
            {"vi":"6,3 m, dài hơn cọc 1,0 m là 0,3 m","en":"6.3 m, which is 0.3 m longer than for 1.0 m","loi":{"vi":"Mỗi lần cọc thấp đi 0,3 m, vùng mù trên biểu đồ tăng thêm mấy mét?","en":"Each time the pole drops by 0.3 m, how many metres does the blind zone gain on the chart?"}}],
          {"vi":"Biểu đồ tăng 2 m mỗi lần: 2, 4, 6 m, nên cọc 0,7 m ứng với khoảng 8 m. Trẻ nhỏ đứng trước đầu xe vì thế càng khó được nhìn thấy.","en":"The chart goes up 2 m each time: 2, 4, 6 m, so a 0.7 m pole gives about 8 m. That is why small children in front of a truck are even harder to see."},
          {"loai":"gap","donVi":{"vi":"Vùng mù (m)","en":"Blind zone (m)"},"vach":1,"diem":[{"so":2,"nhan":{"vi":"1,6 m","en":"1.6 m"}},{"so":4,"nhan":{"vi":"1,3 m","en":"1.3 m"}},{"so":6,"nhan":{"vi":"1,0 m","en":"1.0 m"}}],"alt":{"vi":"Biểu đồ đoạn thẳng: cọc cao 1,6 m có vùng mù 2 m; cọc 1,3 m có vùng mù 4 m; cọc 1,0 m có vùng mù 6 m.","en":"Line chart: a 1.6 m pole has a 2 m blind zone, a 1.3 m pole 4 m, a 1.0 m pole 6 m."}}),
        q("p7-tb-safe-tt11", "p7-truck-blindspot", 1,
          {"vi":"Trang đạp xe trên đường, phía trước có xe tải lớn bật xi-nhan phải. Trang định làm như sơ đồ. Con kiểm tra lại, thấy thế nào?","en":"Trang is cycling and a large truck ahead switches on its right indicator. Trang plans to do what the chart shows. Check it again. What do you find?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì nên đạp nhanh vượt lên bên phải xe","en":"Wrong at step 1, because it is better to speed up and pass on the right","loi":{"vi":"Khi xe tải rẽ phải, khoảng trống giữa xe và lề đường rộng ra hay hẹp lại?","en":"As the truck turns right, does the gap between it and the kerb widen or narrow?"}},
            {"vi":"Sai bước 2, vì chỉ cần dừng ngay sát đuôi xe tải","en":"Wrong at step 2, because stopping right behind the truck is enough","loi":{"vi":"Đứng sát đuôi xe, con có thấy gương của xe không? Vậy tài xế có thấy con không?","en":"Right behind the truck, can you see its mirrors? So can the driver see you?"}},
            {"vi":"Sai bước 3, vì đầu xe rẽ rồi là đi được ngay","en":"Wrong at step 3, because you can go as soon as the cab has turned","loi":{"vi":"Đầu xe đã rẽ thì thùng xe dài phía sau đã qua hết chưa?","en":"When the cab has turned, has the long body behind it cleared the way yet?"}}],
          {"vi":"Giảm tốc sớm, dắt xe lên vỉa hè xa góc cua rồi chờ xe rẽ hẳn: Trang tránh được cả vùng mù lẫn phần đường thùng xe quét qua.","en":"Slowing early, walking the bike onto the pavement away from the corner and waiting keeps Trang out of the blind zones and out of the path of the truck’s body."},
          {"loai":"day","o":[{"vi":"Giảm tốc, giữ khoảng cách với xe tải","en":"Slow down, keep a distance from the truck"},{"vi":"Dắt xe lên vỉa hè, xa góc cua","en":"Walk the bike onto the pavement, away from the corner"},{"vi":"Chờ xe tải rẽ xong hẳn","en":"Wait until the truck has fully turned"}],"alt":{"vi":"Dãy 3 bước: Giảm tốc, giữ khoảng cách với xe tải; Dắt xe lên vỉa hè, xa góc cua; Chờ xe tải rẽ xong hẳn.","en":"Three steps: Slow down, keep a distance from the truck; Walk the bike onto the pavement, away from the corner; Wait until the truck has fully turned."}}),
        q("p7-tb-safe-tt12", "p7-truck-blindspot", 3,
          {"vi":"Đứng trên vỉa hè, con thấy mặt bác tài trong gương phải của xe tải đang dừng. Nếu bác tài quay sang nhìn gương trái thì điều gì đổi?","en":"Standing on the pavement, you see the driver’s face in the right mirror of a stopped truck. If the driver turns to look at the left mirror, what changes?"},
          {"vi":"Gương vẫn thế, nhưng bác tài không nhìn về phía con nữa","en":"The mirror is the same, but the driver is no longer looking your way"},
          [{"vi":"Không đổi gì, vì gương phải vẫn ở nguyên chỗ cũ","en":"Nothing, because the right mirror has not moved at all","loi":{"vi":"Gương vẫn đưa ánh sáng tới. Nhưng mắt bác tài lúc này đang hướng về đâu?","en":"The mirror still sends light. But where are the driver’s eyes pointing now?"}},
            {"vi":"Gương phải không còn phản xạ ánh sáng về phía bác tài","en":"The right mirror no longer reflects light towards the driver","loi":{"vi":"Gương có cần người nhìn vào thì mới phản xạ ánh sáng không?","en":"Does a mirror need someone looking at it in order to reflect light?"}},
            {"vi":"Không sao, bác tài đã thấy con rồi thì sẽ nhớ mà tránh","en":"It is fine, the driver has seen you and will remember to avoid you","loi":{"vi":"Nếu con bước đi chỗ khác, điều bác tài thấy lúc nãy có còn đúng không?","en":"If you move somewhere else, is what the driver saw a moment ago still true?"}}],
          {"vi":"Thấy mặt nhau trong gương nghĩa là ánh sáng đi được giữa hai người. Bác tài có nhìn hay không lại là chuyện khác, nên con vẫn đứng chờ trên vỉa hè.","en":"Seeing each other in the mirror means light can travel between you. Whether the driver is looking is another matter, so keep waiting on the pavement."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { vatly7: KL.vatly7TimLoi3Drills };
})(typeof window === 'undefined' ? globalThis : window);

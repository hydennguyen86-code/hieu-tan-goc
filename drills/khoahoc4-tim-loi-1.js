/* Bộ luyện Khoa học 4 tìm chỗ nhầm và đổi một dữ kiện, phần 1: 22 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khoahoc4-tim-loi.test.js.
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
    var x = { id: id, type: 'mcq', kind: /-tt9$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.khoahoc4TimLoi1Drills = [
    {
      id: "khoahoc4-tl-nuoc", title: {"vi":"Khoa học 4 · Tìm chỗ nhầm, thử đổi: nước và vòng tuần hoàn của nước","en":"Science 4 · Spot the slip, try a change: water and the water cycle"}, goal: GOAL,
      levels: [
        lv("s4-wt-props", "Tính chất của nước, chất tan và không tan", "Properties of water, what dissolves"),
        lv("s4-wt-state", "Ba thể của nước và sự chuyển thể", "Three states of water and how they change"),
        lv("s4-wt-apply", "Dùng tính chất của nước trong đời sống", "Using the properties of water"),
        lv("s4-wc-cycle", "Vòng tuần hoàn của nước", "The water cycle"),
        lv("s4-wc-clean", "Giữ nước sạch, tiết kiệm nước", "Keeping water clean and saving it"),
        lv("s4-wc-apply", "Giải thích chuyện về nước quanh con", "Explaining water around you")
      ],
      questions: [
        q("s4-wt-props-tt9", "s4-water", 1,
          {"vi":"Hùng ghi bảng kết quả khuấy ba chất vào cốc nước lọc. Nhận xét nào đúng?","en":"Hung recorded the results of stirring three substances in water. Which comment is right?"},
          {"vi":"Sai dòng 3, vì dầu ăn không tan, nổi thành lớp","en":"Wrong in row 3, because oil does not dissolve, it floats"},
          [{"vi":"Sai dòng 1, vì đường chỉ chìm chứ không tan","en":"Wrong in row 1, because sugar only sinks, it does not dissolve","loi":{"vi":"Con thử khuấy một ít đường trong nước ấm xem đường còn thấy hạt không.","en":"Try stirring sugar in warm water: can you still see grains?"}},
            {"vi":"Sai dòng 2, vì cát khuấy lâu sẽ tan trong nước","en":"Wrong in row 2, because sand dissolves if stirred for long","loi":{"vi":"Khuấy cát sạch trong nước rồi để yên một lát, hạt cát nằm ở đâu?","en":"If you stir clean sand in water and let it sit, where does the sand go?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Rà lại từng dòng trong bảng rồi đối chiếu với thí nghiệm khuấy chất vào nước.","en":"Check each row in the table against what happens when you stir each substance in water."}}],
          {"vi":"Đường tan trong nước, cát không tan, còn dầu ăn không tan trong nước mà nổi thành lớp trên mặt nên dòng 3 sai.","en":"Sugar dissolves in water, sand does not dissolve, and cooking oil does not dissolve either; it floats on top, so row 3 is wrong."},
          {"loai":"bang","cot":[{"vi":"Chất","en":"Item"},{"vi":"Khuấy nước","en":"In water"}],"hang":[[{"vi":"Đường","en":"Sugar"},{"vi":"Tan hết","en":"Dissolves"}],[{"vi":"Cát","en":"Sand"},{"vi":"Không tan","en":"Stays solid"}],[{"vi":"Dầu ăn","en":"Oil"},{"vi":"Tan hết","en":"Dissolves"}]],"alt":{"vi":"Bảng ghi kết quả khuấy ba chất vào nước: đường tan hết, cát không tan, dầu ăn ghi tan hết.","en":"Table of stirring three items in water: sugar dissolves, sand stays solid, oil listed as dissolves."}}),
        q("s4-wt-props-tt10", "s4-water", 3,
          {"vi":"Nước rót từ bình trụ sang ca vuông thì mang hình dạng của ca. Nếu thả một viên nước đá tròn vào ca vuông khô thì ngay lúc ấy viên đá thế nào?","en":"Water poured from a round jug into a square mug takes the shape of the mug. If a round ice ball is put into a dry square mug instead, what is it like at that moment?"},
          {"vi":"Viên đá vẫn tròn như cũ","en":"The ice is still round"},
          [{"vi":"Viên đá lan ra khắp đáy ca","en":"The ice spreads all over the bottom","loi":{"vi":"Viên nước đá ở thể rắn hay thể lỏng? Thể rắn có tự chảy lan ngay không?","en":"Is an ice cube solid or liquid? Does a solid flow flat straight away?"}},
            {"vi":"Viên đá vuông lại cho vừa ca","en":"The ice turns square to fit the mug","loi":{"vi":"Thể nào đổi hình theo vật chứa, thể rắn hay thể lỏng?","en":"Which takes the shape of its container, a solid or a liquid?"}},
            {"vi":"Viên đá tan hết ngay thành nước","en":"The ice melts completely at once","loi":{"vi":"Đá cần thời gian để nhận nhiệt. Lúc vừa thả vào, nó còn ở thể nào?","en":"Ice needs time to take in heat. When it has just gone in, what state is it in?"}}],
          {"vi":"Nước lỏng không có hình dạng nhất định nên mang hình vật chứa, còn nước đá ở thể rắn nên giữ nguyên hình dạng của nó.","en":"Liquid water has no fixed shape and takes its container's shape, whereas solid ice keeps its own shape."}),
        q("s4-wt-state-tt9", "s4-water", 0,
          {"vi":"Lan viết sơ đồ ba bước giải thích vì sao gương phòng tắm bị mờ khi tắm nước ấm. Bài làm này đúng hay sai ở đâu?","en":"Lan drew three steps to explain why a bathroom mirror fogs during a warm shower. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 2, vì hơi nước ngưng tụ, không đông đặc","en":"Wrong at step 2, because vapour condenses, it does not freeze"},
          [{"vi":"Sai bước 1, vì nước ấm chưa sôi thì không bay hơi","en":"Wrong at step 1, because warm water cannot evaporate until it boils","loi":{"vi":"Nước ấm đang chảy có tạo ra hơi nước bay vào không khí không?","en":"Does warm running water release water vapour into the air?"}},
            {"vi":"Sai bước 3, vì giọt nước nhỏ làm gương soi rõ hơn","en":"Wrong at step 3, because tiny drops make a mirror clearer","loi":{"vi":"Khi các giọt nước nhỏ đọng đầy trên mặt kính, ta nhìn gương thấy rõ hay mờ?","en":"When tiny water drops coat a mirror, does the glass look clear or foggy?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Kiểm tra từng mũi tên xem quá trình chuyển thể ở mỗi bước đã khớp chưa.","en":"Check each arrow to see if the change of state at every step matches reality."}}],
          {"vi":"Hơi nước ấm gặp mặt gương lạnh hơn thì ngưng tụ thành giọt nước nhỏ, không phải đông đặc thành băng nên sai ở bước 2.","en":"Warm water vapour cools on the mirror and condenses into tiny liquid drops, not freezing into ice, so step 2 is wrong."},
          {"loai":"day","o":[{"vi":"Nước ấm bay hơi vào không khí","en":"Warm water evaporates into air"},{"vi":"Hơi nước gặp gương đông đặc","en":"Vapour freezes on mirror"},{"vi":"Giọt nhỏ làm mờ mặt gương","en":"Tiny drops fog the mirror"}],"alt":{"vi":"Sơ đồ 3 bước: nước ấm bay hơi vào không khí, hơi nước gặp gương đông đặc, giọt nhỏ làm mờ mặt gương.","en":"Three-step diagram: warm water evaporates into air, vapour freezes on mirror, tiny drops fog the mirror."}}),
        q("s4-wt-state-tt10", "s4-water", 2,
          {"vi":"Cốc nước 4 °C đặt trong phòng 30 °C nên mặt ngoài cốc đọng nhiều giọt nước. Nếu đổi thành cốc nước 30 °C bằng nhiệt độ phòng, mặt ngoài cốc thay đổi thế nào?","en":"A 4 °C glass of water in a 30 °C room forms drops outside. If replaced with 30 °C water matching the room, what changes outside?"},
          {"vi":"Mặt ngoài cốc khô, không đọng giọt nước","en":"The outside stays dry with no water drops"},
          [{"vi":"Giọt nước đọng ngoài cốc còn nhiều hơn","en":"Even more drops form on the outside","loi":{"vi":"Hơi nước trong phòng chỉ ngưng tụ khi gặp bề mặt nóng hơn hay lạnh hơn?","en":"Does air vapour condense on a warmer surface or a cooler surface?"}},
            {"vi":"Mặt ngoài cốc vẫn đọng nhiều giọt như cũ","en":"Just as many drops stay on the outside","loi":{"vi":"Giọt nước ngoài cốc từ đâu tới? Cốc không còn lạnh thì hơi nước có ngưng tụ ở đó nữa không?","en":"Where do the drops outside come from? If the glass is no longer cold, does vapour still condense there?"}},
            {"vi":"Nước trong cốc thấm dần ra mặt ngoài","en":"Water slowly soaks out through the glass","loi":{"vi":"Thành cốc có cho nước thấm qua không? Con nhớ lại giọt nước ngoài cốc vốn từ đâu tới.","en":"Can water soak through a glass wall? Think where the drops outside really come from."}}],
          {"vi":"Khi nước trong cốc bằng 30 °C như không khí phòng, thành cốc không lạnh hơn không khí nên hơi nước không ngưng tụ thành giọt.","en":"When the water is 30 °C like the room air, the glass is not cooler than the air, so vapour does not condense outside."},
          {"loai":"nhiet-ke","cot":[{"nhan":{"vi":"Nước","en":"Water"},"do":4},{"nhan":{"vi":"Phòng","en":"Room"},"do":30}],"alt":{"vi":"Hai nhiệt kế ghi nhiệt độ giả sử: nước trong cốc 4 độ C, không khí phòng 30 độ C.","en":"Two thermometers showing sample temperatures: water in glass 4 degrees C, room air 30 degrees C."}}),
        q("s4-wt-apply-tt9", "s4-water", 2,
          {"vi":"Mai làm ba bước để phơi chiếc áo vừa giặt cho mau khô. Con đồng ý với nhận xét nào?","en":"Mai followed three steps to dry a washed shirt faster. Which comment do you agree with?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì vắt nước làm áo lâu khô hơn","en":"Wrong at step 1, because wringing makes a shirt dry more slowly","loi":{"vi":"Vắt bớt nước trước khi phơi giúp lượng nước cần bay hơi nhiều lên hay ít đi?","en":"Does wringing water out leave more or less water to evaporate?"}},
            {"vi":"Sai bước 2, vì áo để cuộn tròn thì mau khô hơn","en":"Wrong at step 2, because a rolled-up shirt dries faster","loi":{"vi":"Giũ phẳng áo so với cuộn tròn thì mặt thoáng tiếp xúc không khí rộng hơn hay hẹp hơn?","en":"Does spreading a shirt flat give a wider or smaller surface to the air?"}},
            {"vi":"Sai bước 3, vì phơi chỗ kín gió mới mau khô","en":"Wrong at step 3, because a shirt dries faster out of the wind","loi":{"vi":"Chỗ có nắng và gió giúp nước trên áo bay hơi nhanh hơn hay chậm hơn?","en":"Do sunshine and breeze make water evaporate faster or slower?"}}],
          {"vi":"Cả ba bước vắt bớt nước, giũ phẳng cho rộng mặt thoáng và phơi chỗ thoáng nắng gió đều giúp nước bay hơi nhanh hơn.","en":"All three steps; wringing out water, spreading the shirt flat, and hanging it in sun and breeze; speed up evaporation."},
          {"loai":"day","o":[{"vi":"Vắt bớt nước khỏi áo","en":"Wring extra water out"},{"vi":"Giũ phẳng áo lên móc","en":"Spread shirt flat on hanger"},{"vi":"Phơi chỗ có nắng và gió","en":"Hang in sun and breeze"}],"alt":{"vi":"Sơ đồ 3 bước phơi áo: vắt bớt nước khỏi áo, giũ phẳng áo lên móc, phơi chỗ có nắng và gió.","en":"Three-step diagram: wring extra water out, spread shirt flat on hanger, hang in sun and breeze."}}),
        q("s4-wt-apply-tt10", "s4-water", 0,
          {"vi":"Mái hiên nhà bằng tôn đặt hơi nghiêng giúp nước mưa chảy xuống máng. Nếu thợ lắp mái tôn nằm phẳng ngang hoàn toàn, điều gì dễ xảy ra khi mưa to?","en":"A sloped metal roof drains rainwater into the gutter. If fitted completely flat instead, what is likely to happen in heavy rain?"},
          {"vi":"Nước mưa đọng lại trên mái, khó chảy thoát","en":"Rainwater pools on the roof and drains poorly"},
          [{"vi":"Nước mưa vẫn chảy nhanh xuống máng như cũ","en":"Rainwater runs to the gutter as fast as before","loi":{"vi":"Nước chảy được là nhờ một đầu mái cao, một đầu thấp. Mái phẳng ngang thì sao?","en":"Water runs because one end of the roof is higher. What about a level roof?"}},
            {"vi":"Nước mưa thấm xuyên qua tấm tôn phẳng","en":"Rainwater soaks straight through flat metal","loi":{"vi":"Tấm tôn có phải vật liệu thấm nước không?","en":"Does solid metal let water soak through it?"}},
            {"vi":"Nước mưa lập tức bay hơi hết giữa trời mưa","en":"Rainwater evaporates completely during heavy rain","loi":{"vi":"Khi trời đang mưa to, nước có kịp bay hơi hết ngay trên mái không?","en":"During heavy rain, can rainwater all evaporate straight away?"}}],
          {"vi":"Nước chảy từ chỗ cao xuống chỗ thấp nên khi mái phẳng ngang không có độ dốc, nước mưa dễ đọng lại trên mái.","en":"Water flows from higher to lower places, so a completely flat roof lets rainwater pool instead of draining away."}),
        q("s4-wc-cycle-tt9", "s4-water-cycle", 3,
          {"vi":"Đức vẽ sơ đồ ba bước giải thích nước từ mặt sông tạo thành mưa. Bài làm này đúng hay sai ở đâu?","en":"Duc drew three steps showing how river water turns into rain. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 2, vì hơi nước gặp lạnh mới thành mây","en":"Wrong at step 2, because vapour must cool to form clouds"},
          [{"vi":"Sai bước 1, vì nước sông phải sôi mới bay hơi","en":"Wrong at step 1, because river water must boil to evaporate","loi":{"vi":"Khi có nắng ấm, nước ở mặt sông có bay hơi lên không khí không?","en":"In warm sunshine, does river water evaporate into the air?"}},
            {"vi":"Sai bước 3, vì giọt nước nặng thì bay lên cao hơn","en":"Wrong at step 3, because heavy drops rise higher","loi":{"vi":"Khi các giọt nước trong mây kết hợp nặng dần thì chuyện gì xảy ra?","en":"What happens when water drops in a cloud join and grow heavy?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Kiểm tra từng bước trong sơ đồ xem điều kiện tạo mây và mưa đã chính xác chưa.","en":"Check each step in the diagram to see if every condition for clouds and rain is accurate."}}],
          {"vi":"Hơi nước bay lên cao gặp lạnh mới ngưng tụ thành mây, không phải gặp nóng nên bước 2 sai.","en":"Rising water vapour cools high in the sky to condense into clouds, not heating up, so step 2 is wrong."},
          {"loai":"day","o":[{"vi":"Nước sông bay hơi lên cao","en":"River water evaporates upwards"},{"vi":"Gặp nóng tạo thành đám mây","en":"Heats up to form clouds"},{"vi":"Giọt nặng rơi xuống thành mưa","en":"Heavy drops fall as rain"}],"alt":{"vi":"Sơ đồ 3 bước: nước sông bay hơi lên cao, gặp nóng tạo thành đám mây, giọt nặng rơi xuống thành mưa.","en":"Three-step diagram: river water evaporates upwards, heats up to form clouds, heavy drops fall as rain."}}),
        q("s4-wc-cycle-tt10", "s4-water-cycle", 1,
          {"vi":"Một vùng ven biển đang có nhiều đám mây dày trôi vào đất liền. Nếu gió đổi chiều thổi mạnh từ đất liền ra biển suốt cả ngày, vùng đất liền đó dễ thay đổi thế nào?","en":"Thick clouds near the coast are drifting inland. If the wind reverses and blows strongly out to sea all day, what likely changes inland?"},
          {"vi":"Mây bị đẩy ra biển, đất liền ít mưa hơn","en":"Clouds blow out to sea, bringing less rain inland"},
          [{"vi":"Mây đứng yên tại chỗ vì ở rất cao","en":"Clouds stay still because they are so high","loi":{"vi":"Đám mây di chuyển trên bầu trời nhờ lực nào đẩy đi?","en":"What pushes clouds across the sky?"}},
            {"vi":"Mây vẫn trôi vào đất liền như cũ","en":"Clouds keep drifting inland as before","loi":{"vi":"Khi gió đổi chiều thì thứ nó đẩy đi theo chiều nào?","en":"When the wind reverses, which way does it push things?"}},
            {"vi":"Đất liền vẫn có mưa to hơn hẳn mọi khi","en":"Inland gets even heavier rain than before","loi":{"vi":"Khi gió thổi mây ra xa khỏi đất liền, lượng mây phía trên đất liền tăng hay giảm?","en":"When wind blows clouds away from land, are there more or fewer clouds overhead?"}}],
          {"vi":"Gió đẩy mây đi theo chiều gió nên khi gió thổi từ đất liền ra biển, mây bị đẩy ra khơi khiến đất liền ít khả năng mưa hơn.","en":"Wind pushes clouds along its path, so wind blowing out to sea moves clouds away and makes rain inland less likely."}),
        q("s4-wc-clean-tt9", "s4-water-cycle", 1,
          {"vi":"Ngọc thực hiện ba bước tiết kiệm nước khi phụ mẹ rửa rau. Con đồng ý với nhận xét nào?","en":"Ngoc followed three water-saving steps while helping Mum wash vegetables. Which comment do you agree with?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì rửa dưới vòi chảy mới tốn ít nước","en":"Wrong at step 1, because washing under a running tap uses less","loi":{"vi":"Rửa rau trong chậu so với mở vòi xả liên tục thì cách nào tốn ít nước hơn?","en":"Which uses less water: washing in a basin or running the tap non-stop?"}},
            {"vi":"Sai bước 2, vì nên để vòi chảy nhỏ suốt lúc rửa","en":"Wrong at step 2, because the tap should trickle the whole time","loi":{"vi":"Khoá chặt vòi ngay sau khi lấy đủ nước có giúp tránh chảy tràn không?","en":"Does turning the tap off right after filling prevent waste?"}},
            {"vi":"Sai bước 3, vì nước rửa rau không tưới cây được","en":"Wrong at step 3, because plants cannot have vegetable rinse water","loi":{"vi":"Nước rửa rau không có xà phòng có dùng để tưới cây ngoài sân được không?","en":"Can soap-free vegetable rinse water be reused to water garden plants?"}}],
          {"vi":"Cả ba bước đều hợp lí: rửa trong chậu, khoá vòi ngay và tận dụng nước rửa rau sạch xà phòng để tưới cây.","en":"All three steps are sound: wash in a basin, shut the tap promptly, and reuse soap-free rinse water for plants."},
          {"loai":"day","o":[{"vi":"Rửa rau trong chậu nước","en":"Wash vegetables in a basin"},{"vi":"Khoá vòi ngay khi đủ nước","en":"Turn tap off when full"},{"vi":"Dùng nước đó tưới cây","en":"Reuse water for plants"}],"alt":{"vi":"Sơ đồ 3 bước: rửa rau trong chậu nước, khoá vòi ngay khi đủ nước, dùng nước đó tưới cây.","en":"Three-step diagram: wash vegetables in a basin, turn tap off when full, reuse water for plants."}}),
        q("s4-wc-clean-tt10", "s4-water-cycle", 3,
          {"vi":"Biểu đồ ghi lượng nước máy giả sử nhà Hà dùng mỗi ngày cho ba việc. Nếu nhà Hà dùng nước vo gạo thay toàn bộ nước máy tưới cây, tổng nước máy mỗi ngày giảm còn bao nhiêu lít?","en":"The pictogram shows sample tap water Ha's family uses daily. If they use rice-rinse water instead of tap water for plants, how many litres of tap water remain?"},
          {"vi":"Còn 28 lít mỗi ngày","en":"28 litres per day remain"},
          [{"vi":"Còn 36 lít mỗi ngày","en":"36 litres per day remain","loi":{"vi":"Nếu không dùng nước máy để tưới cây nữa, ta cộng thêm hay trừ bớt phần tưới cây?","en":"If tap water is no longer used for plants, do you add or subtract that row?"}},
            {"vi":"Còn 20 lít mỗi ngày","en":"20 litres per day remain","loi":{"vi":"Số này bỏ đi hàng nào trong hình? Con đọc lại việc nào thôi dùng nước máy.","en":"Which row does this leave out? Re-read which job stops using tap water."}},
            {"vi":"Còn 8 lít mỗi ngày","en":"8 litres per day remain","loi":{"vi":"8 lít là lượng nước bớt được hay lượng nước máy vẫn còn dùng?","en":"Is 8 litres the water saved or the tap water still used?"}}],
          {"vi":"Rửa bát dùng 3 × 4 = 12 lít, lau nhà dùng 4 × 4 = 16 lít. Tưới cây không dùng nước máy nữa nên còn 12 + 16 = 28 lít.","en":"Washing up uses 3 × 4 = 12 litres and mopping 4 × 4 = 16 litres. Plants no longer need tap water, so 12 + 16 = 28 litres remain."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"lít nước","en":"litres"},"hang":[{"nhan":{"vi":"Rửa bát","en":"Wash up"},"soHinh":3},{"nhan":{"vi":"Lau nhà","en":"Mopping"},"soHinh":4},{"nhan":{"vi":"Tưới cây","en":"Plants"},"soHinh":2}],"alt":{"vi":"Biểu đồ tranh (mỗi hình 4 lít): Rửa bát 3 hình, Lau nhà 4 hình, Tưới cây 2 hình.","en":"Pictogram (each icon 4 litres): Wash up 3 icons, Mopping 4 icons, Plants 2 icons."}}),
        q("s4-wc-apply-tt9", "s4-water-cycle", 0,
          {"vi":"Bình ghi bảng tác dụng của ba cách xử lí nước giếng đục (không có hoá chất). Con kiểm tra lại, thấy thế nào?","en":"Binh made a table on treating muddy well water (chemical-free). Check it again. What do you find?"},
          {"vi":"Sai dòng 1, vì để lắng chỉ làm cặn chìm xuống","en":"Wrong in row 1, because settling only lets dirt sink"},
          [{"vi":"Sai dòng 2, vì lọc cát làm nước bẩn thêm","en":"Wrong in row 2, because sand makes the water dirtier","loi":{"vi":"Lọc qua lớp cát, sỏi, than hoạt tính giúp giữ lại cặn bẩn trong nước không?","en":"Does filtering through sand, gravel, and charcoal trap dirt particles?"}},
            {"vi":"Sai dòng 3, vì đun sôi không diệt được vi khuẩn","en":"Wrong in row 3, because boiling does not kill germs","loi":{"vi":"Đun sôi nước kĩ sau khi lọc có giúp tiêu diệt vi khuẩn gây bệnh không?","en":"Does boiling filtered water thoroughly kill disease-causing germs?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Rà từng dòng trong bảng xem tác dụng ghi bên cạnh có đúng với từng cách làm không.","en":"Check each row in the table to see if the listed effect matches each method."}}],
          {"vi":"Để lắng chỉ giúp hạt cặn nặng chìm xuống đáy, không diệt được vi khuẩn trong nước nên dòng 1 sai.","en":"Letting water settle only drops heavy sediment to the bottom and does not kill germs, so row 1 is wrong."},
          {"loai":"bang","cot":[{"vi":"Cách làm","en":"Method"},{"vi":"Tác dụng","en":"Effect"}],"hang":[[{"vi":"Để lắng","en":"Settling"},{"vi":"Diệt vi khuẩn","en":"Kills germs"}],[{"vi":"Lọc cát","en":"Sand filter"},{"vi":"Giữ cặn bẩn","en":"Traps dirt"}],[{"vi":"Đun sôi","en":"Boiling"},{"vi":"Diệt vi khuẩn","en":"Kills germs"}]],"alt":{"vi":"Bảng tác dụng xử lí nước: Để lắng ghi diệt vi khuẩn, Lọc cát giữ cặn bẩn, Đun sôi diệt vi khuẩn.","en":"Water treatment table: Settling listed as kills germs, Sand filter traps dirt, Boiling kills germs."}}),
        q("s4-wc-apply-tt10", "s4-water-cycle", 2,
          {"vi":"Chậu rau ở ban công được tưới nước vào buổi sáng mát nên đất giữ ẩm cả buổi. Nếu đổi sang tưới cùng lượng nước ấy vào đúng trưa nắng gắt, điều gì đổi theo?","en":"A balcony planter watered on a cool morning stays moist for hours. If watered with the same amount at hot midday instead, what changes?"},
          {"vi":"Nước bay hơi nhanh hơn, đất mau khô hơn","en":"Water evaporates faster and soil dries sooner"},
          [{"vi":"Nước ngấm sâu hơn và không bay hơi nữa","en":"Water soaks deeper and stops evaporating","loi":{"vi":"Nắng làm mặt đất nóng lên. Nước ở đó sẽ chuyển thành gì?","en":"The sun heats the soil surface. What does the water there turn into?"}},
            {"vi":"Đất giữ ẩm lâu gấp đôi buổi sáng","en":"Soil stays moist twice as long as in the morning","loi":{"vi":"Nắng gắt làm nhiệt độ mặt đất cao hơn hay thấp hơn buổi sáng?","en":"Does midday sun make the soil warmer or cooler than morning?"}},
            {"vi":"Nước bay hơi chậm lại vì đất đã nóng","en":"Water evaporates more slowly as the soil is hot","loi":{"vi":"Quần áo phơi trưa nắng và phơi sáng mát, bên nào khô trước?","en":"Which dries first, washing out in midday sun or on a cool morning?"}}],
          {"vi":"Trưa nắng gắt làm nhiệt độ cao nên nước bay hơi nhanh hơn, khiến đất mau khô và cây hấp thụ được ít nước hơn.","en":"Hot midday sun raises temperatures so water evaporates faster, drying the soil sooner."})
      ]
    },
    {
      id: "khoahoc4-tl-khong-khi-gio", title: {"vi":"Khoa học 4 · Tìm chỗ nhầm, thử đổi: không khí và gió","en":"Science 4 · Spot the slip, try a change: air and wind"}, goal: GOAL,
      levels: [
        lv("s4-ar-props", "Không khí chiếm chỗ", "Air takes up space"),
        lv("s4-ar-burn", "Không khí gồm gì, lửa cần gì", "What air is made of, what fire needs"),
        lv("s4-ar-apply", "Dùng tính chất của không khí", "Using the properties of air"),
        lv("s4-wn-cause", "Vì sao có gió", "Why the wind blows"),
        lv("s4-wn-role", "Gió giúp ta điều gì", "What wind does for us"),
        lv("s4-wn-apply", "Giữ an toàn khi gió mạnh, có bão", "Staying safe in strong wind and storms")
      ],
      questions: [
        q("s4-ar-props-tt9", "s4-air", 2,
          {"vi":"Minh lập bảng ghi lại tính chất của không khí sạch sau giờ học. Nhận xét nào đúng?","en":"Minh made a table of clean air's properties after class. Which comment is right?"},
          {"vi":"Sai dòng 2, vì không khí luôn đổi hình theo vật chứa","en":"Wrong in row 2, because air always takes its container’s shape"},
          [{"vi":"Sai dòng 1, vì không khí sạch có màu trắng","en":"Wrong in row 1, because clean air is white","loi":{"vi":"Con nhìn xung quanh lớp học xem không khí sạch có màu gì không.","en":"Look around the classroom: does clean air have any colour?"}},
            {"vi":"Sai dòng 3, vì không khí không thể bị nén lại","en":"Wrong in row 3, because air cannot be squeezed","loi":{"vi":"Khi bơm bóng bay hay ấn xi lanh bịt kín, không khí có thể nén lại không?","en":"When pumping a ball or pushing a sealed syringe, can air be compressed?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Đọc kĩ từng dòng trong bảng và đối chiếu với các tính chất đã học của không khí.","en":"Read each row carefully and compare it with the properties of air from class."}}],
          {"vi":"Không khí sạch không màu, có thể bị nén lại và không có hình dạng nhất định mà chiếm đầy vật chứa, nên dòng 2 sai.","en":"Clean air is colourless, compressible, and has no fixed shape because it fills its container, so row 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Đặc điểm","en":"Feature"},{"vi":"Không khí","en":"Clean air"}],"hang":[[{"vi":"Màu sắc","en":"Colour"},{"vi":"Không màu","en":"Colourless"}],[{"vi":"Hình dạng","en":"Shape"},{"vi":"Cố định","en":"Fixed"}],[{"vi":"Bị nén","en":"Compress"},{"vi":"Nén được","en":"Yes"}]],"alt":{"vi":"Bảng tính chất không khí sạch: màu sắc không màu, hình dạng ghi cố định, bị nén ghi nén được.","en":"Table of clean air properties: colour colourless, shape listed as fixed, compress listed as yes."}}),
        q("s4-ar-props-tt10", "s4-air", 0,
          {"vi":"Nhấn thẳng một cốc rỗng úp ngược xuống chậu nước thì nước chỉ vào rất ít ở miệng cốc. Nếu nghiêng nhẹ cốc cho bọt khí thoát ra ngoài, mực nước trong cốc đổi thế nào?","en":"Pushing an upturned empty cup straight into water lets little water in. If you tilt the cup so air bubbles escape, how does the water level inside change?"},
          {"vi":"Nước dâng cao dần lên thay chỗ khí thoát ra","en":"Water rises inside to replace the escaping air"},
          [{"vi":"Mực nước trong cốc hạ thấp hơn lúc đầu","en":"The water level inside drops even lower","loi":{"vi":"Khi không khí thoát bớt ra ngoài, bên trong cốc còn chỗ trống cho thứ gì vào?","en":"When air leaves the cup, what moves into the space left behind?"}},
            {"vi":"Nước vẫn đứng yên, không dâng thêm chút nào","en":"The water stays at the exact same level","loi":{"vi":"Trước đó thứ gì đã ngăn nước tràn đầy vào cốc?","en":"What was blocking the water from filling the cup before?"}},
            {"vi":"Không khí từ ngoài chậu chui ngược vào cốc","en":"Air from outside flows back down into the cup","loi":{"vi":"Con quan sát hướng bọt khí nổi lên hay chìm xuống trong nước?","en":"Do air bubbles rise up or sink down in water?"}}],
          {"vi":"Khi nghiêng cốc, không khí bên trong thoát ra thành bọt nên nhường chỗ cho nước dâng cao dần vào trong cốc.","en":"Tilting the cup lets trapped air escape as bubbles, freeing space for water to rise into the cup."}),
        q("s4-ar-burn-tt9", "s4-air", 3,
          {"vi":"Chi tóm tắt các khí chính trong không khí vào bảng sau. Bài làm này đúng hay sai ở đâu?","en":"Chi summarised the main gases in air in this table. Is this right, or where does it go wrong?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai dòng 1, vì oxygen mới là khí chiếm nhiều nhất","en":"Wrong in row 1, because oxygen is the largest part","loi":{"vi":"Trong không khí, khí nitrogen chiếm khoảng mấy phần năm?","en":"Roughly how many fifths of the air is nitrogen?"}},
            {"vi":"Sai dòng 2, vì nitrogen mới duy trì sự cháy","en":"Wrong in row 2, because nitrogen is what keeps things burning","loi":{"vi":"Khí nào trong không khí giúp ngọn lửa duy trì sự cháy?","en":"Which gas in air keeps a flame burning?"}},
            {"vi":"Sai dòng 3, vì không khí chỉ có đúng hai khí","en":"Wrong in row 3, because air has only two gases","loi":{"vi":"Ngoài nitrogen và oxygen, không khí còn chứa hơi nước và khí khác không?","en":"Besides nitrogen and oxygen, does air also hold water vapour and other gases?"}}],
          {"vi":"Cả ba dòng đều đúng: nitrogen chiếm phần lớn nhất, oxygen duy trì sự cháy và không khí còn lượng nhỏ khí khác cùng hơi nước.","en":"All three rows are right: nitrogen is the largest share, oxygen supports burning, and air has small amounts of other gases."},
          {"loai":"bang","cot":[{"vi":"Thành phần","en":"Gas"},{"vi":"Vai trò","en":"Key note"}],"hang":[[{"vi":"Nitrogen","en":"Nitrogen"},{"vi":"Chiếm nhiều","en":"Largest part"}],[{"vi":"Oxygen","en":"Oxygen"},{"vi":"Duy trì cháy","en":"Aids burning"}],[{"vi":"Khí khác","en":"Other gas"},{"vi":"Chiếm rất ít","en":"Tiny share"}]],"alt":{"vi":"Bảng thành phần không khí: Nitrogen chiếm nhiều, Oxygen duy trì cháy, Khí khác chiếm rất ít.","en":"Table of air gases: Nitrogen largest part, Oxygen aids burning, Other gas tiny share."}}),
        q("s4-ar-burn-tt10", "s4-air", 1,
          {"vi":"Biểu đồ ghi lượng không khí giả sử trong ba bình kín. Nếu thay bình A bằng bình B để chứa khí, lượng khí oxygen trong bình tăng thêm khoảng bao nhiêu lít?","en":"The chart shows sample air volumes in three sealed jars. If jar A is swapped for jar B, by about how many litres does oxygen increase?"},
          {"vi":"Tăng thêm khoảng 3 lít","en":"Increases by about 3 litres"},
          [{"vi":"Tăng thêm khoảng 15 lít","en":"Increases by about 15 litres","loi":{"vi":"15 lít là phần tăng của cả không khí hay chỉ riêng khí oxygen?","en":"Is 15 litres the increase in total air or only in oxygen?"}},
            {"vi":"Tăng thêm khoảng 12 lít","en":"Increases by about 12 litres","loi":{"vi":"Khí oxygen chiếm khoảng một phần năm hay bốn phần năm không khí?","en":"Is oxygen about one fifth or four fifths of the air?"}},
            {"vi":"Giữ nguyên 4 lít như bình A","en":"Stays at 4 litres like jar A","loi":{"vi":"Bình chứa nhiều không khí hơn thì lượng khí oxygen bên trong có đổi không?","en":"Does a jar with more air hold more oxygen too?"}}],
          {"vi":"Bình B hơn bình A 35 − 20 = 15 lít không khí. Oxygen chiếm khoảng một phần năm không khí nên tăng khoảng 15 : 5 = 3 lít.","en":"Jar B holds 35 − 20 = 15 litres more air than jar A. Oxygen is about one fifth of air, so it rises by about 15 : 5 = 3 litres."},
          {"loai":"cot","donVi":{"vi":"lít","en":"litres"},"vach":5,"cot":[{"nhan":{"vi":"Bình A","en":"Jar A"},"so":20},{"nhan":{"vi":"Bình B","en":"Jar B"},"so":35},{"nhan":{"vi":"Bình C","en":"Jar C"},"so":25}],"alt":{"vi":"Biểu đồ cột lượng không khí giả sử: Bình A 20 lít, Bình B 35 lít, Bình C 25 lít.","en":"Bar chart of sample air volumes: Jar A 20 litres, Jar B 35 litres, Jar C 25 litres."}}),
        q("s4-ar-apply-tt9", "s4-air", 1,
          {"vi":"Trong giờ học an toàn, thầy giáo cho xem sơ đồ ba bước xử lí khi nồi nhỏ trên bếp bén lửa. Con đồng ý với nhận xét nào?","en":"In a safety lesson, the teacher showed three steps for a small flaming pan on a stove. Which comment do you agree with?"},
          {"vi":"Sai bước 3, vì quạt đưa thêm oxygen, lửa bùng to","en":"Wrong at step 3, because fanning brings more oxygen, so flames grow"},
          [{"vi":"Sai bước 1, vì gọi người lớn chỉ làm mất thời gian","en":"Wrong at step 1, because calling an adult only wastes time","loi":{"vi":"Khi thấy lửa bén trên bếp, trẻ em lùi xa và gọi người lớn có an toàn không?","en":"Is stepping back and calling an adult safe when a pan catches fire?"}},
            {"vi":"Sai bước 2, vì tắt bếp không giúp gì cho việc dập lửa","en":"Wrong at step 2, because turning the stove off does not help","loi":{"vi":"Người lớn tắt bếp có giúp ngăn lửa cháy lớn thêm không?","en":"Does an adult turning off the stove help stop the fire growing?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Đối chiếu từng bước trong sơ đồ với nguyên tắc an toàn khi dập lửa trên bếp.","en":"Compare each step in the diagram with safe rules for putting out a stove fire."}}],
          {"vi":"Dùng quạt thổi mạnh sẽ đưa thêm nhiều khí oxygen vào làm ngọn lửa bùng to hơn; người lớn cần đậy kín vung để chặn không khí.","en":"Fanning pushes more oxygen into the flame and makes it flare up; an adult should cover the pan tightly to block air."},
          {"loai":"day","o":[{"vi":"Trẻ lùi xa, gọi người lớn","en":"Child steps back, calls adult"},{"vi":"Người lớn tắt bếp ngay","en":"Adult turns stove off"},{"vi":"Dùng quạt thổi mạnh vào lửa","en":"Fan the flame strongly"}],"alt":{"vi":"Sơ đồ 3 bước: trẻ lùi xa gọi người lớn, người lớn tắt bếp ngay, dùng quạt thổi mạnh vào lửa.","en":"Three-step diagram: child steps back and calls adult, adult turns stove off, fan the flame strongly."}}),
        q("s4-ar-apply-tt10", "s4-air", 3,
          {"vi":"Chiếc phao bơi bằng nhựa bơm căng đang nổi tốt trên bể. Nếu nút van của phao bị hở một khe nhỏ, điều gì xảy ra sau ít phút?","en":"An inflated plastic swim ring floats well in a pool. If its valve plug comes slightly loose, what happens after a few minutes?"},
          {"vi":"Khí nén thoát ra ngoài, phao xẹp dần","en":"Compressed air escapes and the ring deflates"},
          [{"vi":"Nước ép khí lại nên phao căng thêm","en":"Water squeezes the air, so the ring gets firmer","loi":{"vi":"Khi van bị hở, khí nén bên trong phao có giữ yên được không?","en":"When a valve is open, can compressed air stay trapped inside?"}},
            {"vi":"Phao vẫn căng nguyên vì nút chỉ hở rất nhỏ","en":"The ring stays firm because the gap is tiny","loi":{"vi":"Không khí có len qua được khe hở rất nhỏ không?","en":"Can air leak out through even a tiny gap?"}},
            {"vi":"Không khí bên ngoài tự tràn vào làm phao phồng","en":"Outside air rushes in to inflate the ring","loi":{"vi":"Khí trong phao đang bị nén chặt hơn hay lỏng hơn không khí bên ngoài?","en":"Is the air inside the ring more compressed than the outside air?"}}],
          {"vi":"Không khí trong phao đang bị nén nên khi van hở, khí thoát dần ra ngoài khiến phao mềm xẹp và mất sức nổi.","en":"Air inside the ring is compressed, so an open valve lets air leak out until the ring softens and loses buoyancy."}),
        q("s4-wn-cause-tt9", "s4-wind", 0,
          {"vi":"Phong giải thích vì sao có gió: (1) Hai nơi nóng lạnh khác nhau; (2) Khí nóng chìm xuống thấp; (3) Khí lạnh tràn tới chỗ trống. Con kiểm tra lại, thấy thế nào?","en":"Phong explained wind: (1) Two places differ in temperature; (2) Warm air sinks down; (3) Cool air flows in. Check it again. What do you find?"},
          {"vi":"Sai ý 2, vì khí nóng nhẹ hơn nên bay lên cao","en":"Wrong at point 2, because warm air is lighter, so it rises"},
          [{"vi":"Sai ý 1, vì hai nơi phải nóng như nhau","en":"Wrong at point 1, because both places must be equally warm","loi":{"vi":"Muốn sinh ra gió tự nhiên thì nhiệt độ hai khu vực cần giống hay khác nhau?","en":"To create natural wind, do two areas need the same or different temperatures?"}},
            {"vi":"Sai ý 3, vì khí lạnh đứng yên tại chỗ","en":"Wrong at point 3, because cool air stays where it is","loi":{"vi":"Khi không khí ở nơi nóng rời đi, không khí từ nơi lạnh hơn chuyển động về đâu?","en":"When air leaves a warm spot, where does cooler air move?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Đối chiếu từng ý với cơ chế hình thành gió từ sự chênh lệch nhiệt độ giữa hai nơi.","en":"Compare each point with how temperature differences between two places create wind."}}],
          {"vi":"Không khí nóng nhẹ hơn nên bay lên cao, không phải chìm xuống thấp; khí mát từ nơi lạnh tràn tới thay chỗ tạo thành gió.","en":"Warm air rises rather than sinking, and cooler air moves in to take its place, creating wind."}),
        q("s4-wn-cause-tt10", "s4-wind", 2,
          {"vi":"Buổi trưa, nhiệt độ mặt hồ và bãi cỏ cạnh nhau như hình nên gió thổi từ hồ sang bãi cỏ. Đến tối, bãi cỏ nguội xuống còn 22 °C còn mặt hồ vẫn 26 °C, chiều gió đổi thế nào?","en":"At noon, wind blows from the cooler lake to the warmer lawn shown. At night, the lawn cools to 22 °C while the lake stays 26 °C; how does the wind change?"},
          {"vi":"Gió đổi chiều, thổi từ bãi cỏ ra mặt hồ","en":"Wind reverses, blowing from lawn to lake"},
          [{"vi":"Gió vẫn thổi từ mặt hồ vào bãi cỏ","en":"Wind still blows from the lake to the lawn","loi":{"vi":"Đến tối, giữa 22 °C và 26 °C thì nơi nào mát hơn và nơi nào ấm hơn?","en":"At night, between 22 °C and 26 °C, which place is cooler and which is warmer?"}},
            {"vi":"Gió ngừng hẳn vì ban đêm không có nắng","en":"Wind stops completely because there is no sun","loi":{"vi":"Chỉ cần có sự chênh lệch nhiệt độ giữa hai nơi là gió có thể hình thành không?","en":"Can wind still form at night whenever two nearby places have different temperatures?"}},
            {"vi":"Gió thổi từ cả hai nơi vào giữa","en":"Wind blows from both places to the middle","loi":{"vi":"Con tìm nơi mát hơn trước. Gió nhẹ sát mặt đất thổi từ nơi nào tới nơi nào?","en":"Find the cooler place first. From where to where does a light breeze blow?"}}],
          {"vi":"Buổi tối bãi cỏ (22 °C) mát hơn mặt hồ (26 °C), không khí ấm trên mặt hồ bay lên nên gió thổi từ bãi cỏ mát ra mặt hồ.","en":"At night the lawn (22 °C) is cooler than the lake (26 °C), so warm lake air rises and wind blows from the lawn to the lake."},
          {"loai":"nhiet-ke","cot":[{"nhan":{"vi":"Mặt hồ","en":"Lake"},"do":26},{"nhan":{"vi":"Bãi cỏ","en":"Lawn"},"do":36}],"alt":{"vi":"Hai nhiệt kế lúc trưa (số giả sử): Mặt hồ 26 độ C, Bãi cỏ 36 độ C.","en":"Two noon thermometers (sample values): Lake 26 degrees C, Lawn 36 degrees C."}}),
        q("s4-wn-role-tt9", "s4-wind", 2,
          {"vi":"Hương ghi bảng phân loại lợi ích và tác hại của gió. Nhận xét nào đúng?","en":"Huong sorted helpful and harmful effects of wind in this table. Which comment is right?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai dòng 1, vì gió không giúp hoa thụ phấn được","en":"Wrong in row 1, because wind cannot help pollinate flowers","loi":{"vi":"Gió nhẹ thổi qua giúp mang hạt phấn hoa phát tán có ích cho cây không?","en":"Does a gentle breeze carrying pollen help plants reproduce?"}},
            {"vi":"Sai dòng 2, vì tua-bin gió quay nhờ nắng","en":"Wrong in row 2, because wind turbines turn because of sunshine","loi":{"vi":"Khi trời gió nhẹ, thả diều hay quay tua-bin điện gió có dùng sức đẩy của gió không?","en":"Does wind power use moving air to turn turbine blades?"}},
            {"vi":"Sai dòng 3, vì gió mạnh không làm đổ được cây","en":"Wrong in row 3, because strong wind cannot topple trees","loi":{"vi":"Gió bão thổi rất mạnh có thể làm gãy cành, đổ cây gây nguy hiểm không?","en":"Can strong storm winds snap branches and topple trees?"}}],
          {"vi":"Cả ba dòng đều chính xác: gió giúp thụ phấn và tạo điện gió, còn gió bão mạnh gây gãy đổ cây cối.","en":"All three rows are accurate: wind helps pollination and wind power, while storm winds can topple trees."},
          {"loai":"bang","cot":[{"vi":"Tác động","en":"Effect"},{"vi":"Phân loại","en":"Type"}],"hang":[[{"vi":"Thụ phấn hoa","en":"Pollination"},{"vi":"Có ích","en":"Helpful"}],[{"vi":"Quay tua-bin","en":"Wind power"},{"vi":"Có ích","en":"Helpful"}],[{"vi":"Làm đổ cây","en":"Topples trees"},{"vi":"Gây hại","en":"Harmful"}]],"alt":{"vi":"Bảng phân loại tác động của gió: thụ phấn hoa có ích, quay tua-bin có ích, làm đổ cây gây hại.","en":"Table of wind effects: pollination helpful, wind power helpful, topples trees harmful."}}),
        q("s4-wn-role-tt10", "s4-wind", 0,
          {"vi":"Một chiếc thuyền buồm nhỏ đang chạy đều trên vịnh nhờ gió nhẹ thổi từ phía sau. Nếu gió đột ngột lặng hẳn trong khi mặt nước vẫn yên, chiếc thuyền sẽ thay đổi thế nào?","en":"A small sailboat moves steadily on a bay with a gentle breeze behind it. If the wind suddenly stops on calm water, how does the boat change?"},
          {"vi":"Thuyền chạy chậm dần rồi dừng lại","en":"The boat slows down and comes to a stop"},
          [{"vi":"Thuyền chạy nhanh hơn vì nước yên","en":"The boat goes faster because the water is calm","loi":{"vi":"Cái gì đang đẩy cánh buồm giúp thuyền tiến về phía trước?","en":"What was pushing the sail to move the boat forward?"}},
            {"vi":"Thuyền đứng khựng lại ngay lập tức","en":"The boat stops dead at once","loi":{"vi":"Khi con thôi đạp xe, xe có đứng lại ngay không?","en":"When you stop pedalling a bike, does it stop at once?"}},
            {"vi":"Thuyền tiếp tục giữ nguyên tốc độ mãi","en":"The boat keeps the exact same speed forever","loi":{"vi":"Khi hết lực gió đẩy, nước cản lại thì thuyền nhanh lên hay chậm dần?","en":"Without wind pushing, does water drag make the boat speed up or slow down?"}}],
          {"vi":"Thuyền buồm tiến lên nhờ sức đẩy của không khí chuyển động; khi gió lặng hẳn, không còn lực đẩy nên thuyền chậm dần rồi dừng.","en":"A sailboat moves because moving air pushes its sail; when the wind stops, the boat slows down and stops."}),
        q("s4-wn-apply-tt9", "s4-wind", 3,
          {"vi":"Sơ đồ ghi ba việc một bạn định làm khi trời bắt đầu có bão lớn kèm gió giật. Bài làm này đúng hay sai ở đâu?","en":"The diagram shows three steps a student plans as a strong storm with gusts starts. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 2, vì kính có thể vỡ, phải ở xa cửa","en":"Wrong at step 2, because glass may break, so keep away"},
          [{"vi":"Sai bước 1, vì chưa mưa thì chưa cần vào nhà","en":"Wrong at step 1, because there is no need to go in before it rains","loi":{"vi":"Vào trong nhà kiên cố trước khi gió mạnh lên có phải việc an toàn không?","en":"Is going inside a sturdy building before winds peak safe?"}},
            {"vi":"Sai bước 3, vì ở trong nhà rồi thì không cần nghe ai","en":"Wrong at step 3, because once indoors, no advice is needed","loi":{"vi":"Nghe thông báo và làm theo hướng dẫn của người lớn có cần thiết khi bão không?","en":"Is following adults' instructions and weather updates important during a storm?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Đọc kĩ từng bước và đối chiếu với quy tắc trú ẩn an toàn trong nhà khi có bão.","en":"Read each step carefully and check it against safe indoor storm shelter rules."}}],
          {"vi":"Khi bão có gió giật mạnh, đứng sát cửa kính rất nguy hiểm vì kính có thể vỡ văng mảnh; cần ngồi xa cửa kính.","en":"Standing right by glass windows during strong gusts is dangerous because glass may shatter; stay away from windows."},
          {"loai":"day","o":[{"vi":"Vào trong nhà kiên cố","en":"Go inside a sturdy home"},{"vi":"Đứng sát cửa kính xem bão","en":"Stand by window to watch"},{"vi":"Nghe theo lời người lớn","en":"Follow adults' instructions"}],"alt":{"vi":"Sơ đồ 3 bước khi có bão: vào trong nhà kiên cố, đứng sát cửa kính xem bão, nghe theo lời người lớn.","en":"Three-step storm diagram: go inside a sturdy home, stand by window to watch, follow adults' instructions."}}),
        q("s4-wn-apply-tt10", "s4-wind", 1,
          {"vi":"Nhà Nam dự định đi chơi công viên nhiều cây cổ thụ vào sáng Chủ nhật. Tối Thứ Bảy, đài báo sáng mai có gió giật mạnh và mưa giông. Kế hoạch của gia đình cần đổi thế nào?","en":"Nam's family planned a Sunday trip to a park with tall old trees. On Saturday night, forecasts warn of strong gusts and storms tomorrow. How should plans change?"},
          {"vi":"Hoãn chuyến đi, ở trong nhà an toàn","en":"Postpone the trip and stay safely indoors"},
          [{"vi":"Vẫn đi nhưng mang thêm ô che mưa","en":"Still go and bring umbrellas for rain","loi":{"vi":"Khi gió giật mạnh dưới tán cây lớn, cầm ô có tránh được cành cây gãy không?","en":"Can an umbrella protect you from falling branches in strong gusts?"}},
            {"vi":"Đi sớm hơn rồi trú dưới gốc cây cổ thụ","en":"Go earlier and shelter under tall old trees","loi":{"vi":"Trú dưới gốc cây cao khi có gió giật và mưa giông có an toàn không?","en":"Is sheltering under tall trees safe during strong gusts and thunderstorms?"}},
            {"vi":"Chỉ cần đi gần cổng công viên là đủ","en":"Just stay near the park gate instead","loi":{"vi":"Gần cổng công viên ngoài trời có chắn được gió mạnh và vật bay không?","en":"Does standing outdoors near a gate shield you from gusts and flying objects?"}}],
          {"vi":"Khi có cảnh báo gió giật và mưa giông, cây lớn dễ gãy cành, bật gốc nên gia đình cần hoãn đi chơi và ở trong nhà kiên cố.","en":"With warnings of gusts and storms, big trees can drop branches or fall, so the family should postpone and stay safely indoors."})
      ]
    },
    {
      id: "khoahoc4-tl-an-uong", title: {"vi":"Khoa học 4 · Tìm chỗ nhầm, thử đổi: dinh dưỡng và nhãn thực phẩm","en":"Science 4 · Spot the slip, try a change: nutrition and food labels"}, goal: GOAL,
      levels: [
        lv("s4-nd-sign", "Dấu hiệu thiếu chất hoặc thừa chất", "Signs of too little or too much"),
        lv("s4-nd-act", "Sửa bữa ăn, đi khám đúng lúc", "Changing meals and seeing a doctor"),
        lv("s4-fl-label", "Đọc nhãn và hạn dùng", "Reading labels and dates"),
        lv("s4-fl-choose", "Chọn thực phẩm an toàn", "Choosing safe food")
      ],
      questions: [
        q("s4-nd-sign-tt9", "s4-nutrition-diseases", 1,
          {"vi":"Hà lập bảng ghép dấu hiệu sức khoẻ với tình trạng dinh dưỡng có thể gặp. Con kiểm tra lại, thấy thế nào?","en":"Ha matched health signs with possible nutrition issues in this table. Check it again. What do you find?"},
          {"vi":"Sai dòng 1, vì xương yếu gợi ý thiếu vitamin D, canxi","en":"Wrong in row 1, because weak bones suggest low vitamin D, calcium"},
          [{"vi":"Sai dòng 2, vì tối khó nhìn là do thừa vitamin A","en":"Wrong in row 2, because poor dusk sight comes from too much vitamin A","loi":{"vi":"Khô mắt và nhìn kém lúc chập tối thường gợi ý thiếu loại vitamin nào?","en":"Dry eyes and poor dim-light vision usually point to lacking which vitamin?"}},
            {"vi":"Sai dòng 3, vì tích mỡ nhiều là do ăn thiếu chất","en":"Wrong in row 3, because excess fat comes from eating too little","loi":{"vi":"Ăn nhiều đồ ngọt, chiên rán và ít vận động lâu ngày dễ dẫn tới tình trạng gì?","en":"Eating lots of sweets and fried food with little exercise can lead to what?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Kiểm tra từng dòng xem mỗi dấu hiệu sức khoẻ có khớp với tình trạng ghi bên cạnh không.","en":"Check each row to see if every health sign matches the condition listed beside it."}}],
          {"vi":"Xương yếu, chậm lớn gợi ý thiếu vitamin D và canxi, không phải thừa cân; dòng 1 sai. Hai dòng còn lại ghép đúng.","en":"Weak bones and slow growth suggest too little vitamin D and calcium, not being overweight; row 1 is wrong. The other two rows match."},
          {"loai":"bang","cot":[{"vi":"Dấu hiệu","en":"Sign"},{"vi":"Gợi ý","en":"Linked to"}],"hang":[[{"vi":"Xương yếu","en":"Weak bones"},{"vi":"Thừa cân","en":"Overweight"}],[{"vi":"Tối khó nhìn","en":"Poor dusk sight"},{"vi":"Thiếu vit A","en":"Low vitamin A"}],[{"vi":"Tích mỡ nhiều","en":"Excess fat"},{"vi":"Ăn thừa chất","en":"Extra energy"}]],"alt":{"vi":"Bảng: Xương yếu – Thừa cân; Tối khó nhìn – Thiếu vit A; Tích mỡ nhiều – Ăn thừa chất.","en":"Table: Weak bones – Overweight; Poor dusk sight – Low vitamin A; Excess fat – Extra energy."}}),
        q("s4-nd-sign-tt10", "s4-nutrition-diseases", 3,
          {"vi":"Một bạn ăn cơm, thịt, cá, rau củ đa dạng và chạy nhảy đều mỗi ngày. Nếu nhiều tháng liền bạn đổi sang ăn rất ít rau quả màu cam đỏ và gan trứng, bạn dễ tăng nguy cơ dấu hiệu nào?","en":"A child eats varied meals and plays daily. If for months they eat almost no orange-red vegetables, fruit, liver, or eggs, which sign becomes more likely?"},
          {"vi":"Khô mắt, nhìn kém khi trời chập tối","en":"Dry eyes and poor vision at dusk"},
          [{"vi":"Thừa cân vì dư nhiều năng lượng","en":"Being overweight from extra energy","loi":{"vi":"Rau quả cam đỏ, gan, trứng cho cơ thể thứ gì là chính? Ăn ít đi thì dư hay thiếu thứ đó?","en":"What do orange-red vegetables, liver and eggs mainly provide? Eating less, is there too much or too little of it?"}},
            {"vi":"Dư thừa quá nhiều vitamin A trong mắt","en":"Too much vitamin A building up in the eyes","loi":{"vi":"Ăn rất ít rau củ màu cam đỏ làm lượng vitamin A tăng lên hay giảm đi?","en":"Does eating very few orange-red vegetables raise or lower vitamin A?"}},
            {"vi":"Đau bụng vì ăn quá nhiều chất xơ","en":"Stomach ache from too much fibre","loi":{"vi":"Chất xơ có trong rau quả. Bạn ấy ăn rau quả nhiều lên hay ít đi?","en":"Fibre is in fruit and vegetables. Is this child eating more of them or less?"}}],
          {"vi":"Rau quả màu cam đỏ, gan và trứng giàu vitamin A; thiếu lâu ngày dễ gây khô mắt và nhìn kém lúc chập tối, cần đi khám khi có dấu hiệu.","en":"Orange-red produce, liver, and eggs supply vitamin A; a long-term lack raises the risk of dry eyes and poor dusk vision."}),
        q("s4-nd-act-tt9", "s4-nutrition-diseases", 0,
          {"vi":"Thấy dạo này hay mệt và chóng mặt, Lâm làm ba bước như sơ đồ. Nhận xét nào đúng?","en":"Feeling tired and dizzy lately, Lam followed three steps. Which comment is right?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì mệt lâu ngày vẫn chưa cần nói ai","en":"Wrong at step 1, because there is no need to tell anyone yet","loi":{"vi":"Khi thấy cơ thể hay mệt mỏi, việc đầu tiên có nên báo ngay cho bố mẹ không?","en":"When feeling unusually tired, should telling parents come first?"}},
            {"vi":"Sai bước 2, vì tự đoán bệnh cũng được, không cần khám","en":"Wrong at step 2, because guessing is enough, no doctor is needed","loi":{"vi":"Đi khám bác sĩ giúp tìm đúng nguyên nhân thay vì tự đoán có hợp lí không?","en":"Does seeing a doctor help find the real cause instead of guessing?"}},
            {"vi":"Sai bước 3, vì mệt thì chỉ cần ăn nhiều đồ ngọt","en":"Wrong at step 3, because tired people just need more sweets","loi":{"vi":"Ăn uống đa dạng và nghỉ ngơi theo hướng dẫn bác sĩ có an toàn không?","en":"Is following the doctor's advice on varied meals and rest safe?"}}],
          {"vi":"Cả ba bước đều đúng: báo người lớn, đi khám để bác sĩ tìm đúng nguyên nhân và điều chỉnh ăn ngủ theo hướng dẫn, không tự uống thuốc bổ.","en":"All three steps are right: tell parents, see a doctor for a proper check, and adjust meals and rest as advised without self-medicating."},
          {"loai":"day","o":[{"vi":"Báo ngay cho bố mẹ biết","en":"Tell parents straight away"},{"vi":"Cùng bố mẹ đi khám bác sĩ","en":"Visit a doctor with parents"},{"vi":"Ăn đủ chất theo lời bác sĩ","en":"Eat well as doctor advises"}],"alt":{"vi":"Sơ đồ 3 bước khi hay mệt: báo ngay cho bố mẹ biết, cùng bố mẹ đi khám bác sĩ, ăn đủ chất theo lời bác sĩ.","en":"Three-step diagram: tell parents straight away, visit a doctor with parents, eat well as doctor advises."}}),
        q("s4-nd-act-tt10", "s4-nutrition-diseases", 2,
          {"vi":"Một bạn đang ăn cân đối và đạp xe 30 phút mỗi chiều. Nếu bạn đổi thói quen thành ngồi xem màn hình suốt buổi chiều và uống thêm nước ngọt có ga hằng ngày, điều gì dễ xảy ra sau vài tháng?","en":"A child eats balanced meals and cycles 30 minutes each afternoon. If they switch to sitting at screens all afternoon with daily fizzy drinks, what is likely after a few months?"},
          {"vi":"Dễ dư năng lượng, có nguy cơ thừa cân","en":"Extra energy builds up, with a risk of overweight"},
          [{"vi":"Cơ thể tiêu hao năng lượng nhiều hơn hẳn","en":"The body burns far more energy than before","loi":{"vi":"Ngồi yên xem màn hình tốn nhiều hay ít năng lượng hơn đạp xe?","en":"Does sitting at a screen burn more or less energy than cycling?"}},
            {"vi":"Nước ngọt giúp bổ sung đủ canxi cho xương","en":"Fizzy drinks supply plenty of calcium for bones","loi":{"vi":"Nước ngọt có ga chứa nhiều đường hay nhiều canxi?","en":"Are fizzy drinks high in sugar or high in calcium?"}},
            {"vi":"Cơ thể giữ nguyên hoàn toàn không đổi gì","en":"Nothing at all changes in the body","loi":{"vi":"Khi nạp thêm nhiều đường mà vận động ít đi, năng lượng dư sẽ đi đâu?","en":"When sugar intake rises and movement drops, what happens to leftover energy?"}}],
          {"vi":"Ít vận động làm giảm tiêu hao năng lượng trong khi nước ngọt thêm nhiều đường, dễ dẫn tới dư năng lượng và nguy cơ thừa cân.","en":"Less activity burns less energy while fizzy drinks add extra sugar, raising the risk of excess energy and weight gain."}),
        q("s4-fl-label-tt9", "s4-food-label", 2,
          {"vi":"Hôm nay là 15/04/2026. Thảo đọc nhãn kiểu Việt Nam của ba hộp sữa chưa mở và ghi kết luận vào bảng. Con kiểm tra lại, thấy thế nào?","en":"Today is 15/04/2026. Thao read Vietnamese-format labels on three unopened cartons and filled this table. Check it again. What do you find?"},
          {"vi":"Sai dòng 1, vì hôm nay đã qua ngày 10/04","en":"Wrong in row 1, because today is already past 10/04"},
          [{"vi":"Sai dòng 2, vì ngày 20/04 đã qua nên phải bỏ","en":"Wrong in row 2, because 20/04 has passed, so throw it away","loi":{"vi":"Ngày 20/04/2026 là trước hay sau ngày 15/04/2026?","en":"Is 20/04/2026 before or after 15/04/2026?"}},
            {"vi":"Sai dòng 3, vì 02/05 nghĩa là ngày 5 tháng 2","en":"Wrong in row 3, because 02/05 means 5 February","loi":{"vi":"Nhãn Việt Nam ghi ngày trước hay tháng trước?","en":"Does a Vietnamese label put the day or the month first?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"So lại từng mốc HSD theo thứ tự ngày trước tháng sau với hôm nay là 15/04/2026.","en":"Compare each expiry date (day before month) with today, 15/04/2026."}}],
          {"vi":"Ngày 10/04/2026 đã qua 5 ngày so với 15/04/2026 nên hộp 1 đã quá hạn, không được dùng; dòng 1 sai.","en":"10/04/2026 is 5 days past 15/04/2026, so carton 1 is expired and unsafe; row 1 is wrong."},
          {"loai":"bang","cot":[{"vi":"Hộp","en":"Box"},{"vi":"HSD","en":"Use by"},{"vi":"Kết luận","en":"Result"}],"hang":[[{"vi":"Hộp 1","en":"Box 1"},"10/04/26",{"vi":"Còn hạn","en":"Valid"}],[{"vi":"Hộp 2","en":"Box 2"},"20/04/26",{"vi":"Còn hạn","en":"Valid"}],[{"vi":"Hộp 3","en":"Box 3"},"02/05/26",{"vi":"Còn hạn","en":"Valid"}]],"alt":{"vi":"Bảng HSD ba hộp sữa (hôm nay 15/04/26): Hộp 1 là 10/04/26 ghi còn hạn, Hộp 2 là 20/04/26 còn hạn, Hộp 3 là 02/05/26 còn hạn.","en":"Expiry table (today 15/04/26): Box 1 10/04/26 marked valid, Box 2 20/04/26 valid, Box 3 02/05/26 valid."}}),
        q("s4-fl-label-tt10", "s4-food-label", 0,
          {"vi":"Biểu đồ ghi số hộp sữa tươi còn HSD nguyên vẹn ở ba ngăn tủ lạnh. Nếu toàn bộ sữa ở Ngăn B đã mở nắp 4 ngày (nhãn ghi dùng trong 2 ngày sau mở), số hộp còn dùng được đổi thành bao nhiêu?","en":"The pictogram shows unopened in-date milk cartons on three shelves. If all cartons on Shelf B were opened 4 days ago (label says use within 2 days), how many remain usable?"},
          {"vi":"Còn 14 hộp dùng được","en":"14 cartons remain usable"},
          [{"vi":"Vẫn còn đủ 20 hộp dùng được","en":"All 20 cartons remain usable","loi":{"vi":"Sữa đã mở nắp quá mốc sau khi mở trên nhãn có còn dùng theo HSD cũ không?","en":"Once opened past the after-opening limit, can you still rely on the unopened expiry date?"}},
            {"vi":"Còn 6 hộp dùng được","en":"6 cartons remain usable","loi":{"vi":"6 hộp là số hộp ở Ngăn B phải bỏ hay số hộp còn lại ở Ngăn A và Ngăn C?","en":"Is 6 the cartons discarded on Shelf B or the cartons left on Shelves A and C?"}},
            {"vi":"Còn 16 hộp dùng được","en":"16 cartons remain usable","loi":{"vi":"Cách này lấy 20 trừ 4. Số 4 trong đề chỉ số ngày hay số hộp?","en":"This takes 4 from 20. Does the 4 in the question count days or cartons?"}}],
          {"vi":"Ngăn B có 3 × 2 = 6 hộp đã mở quá 2 ngày nên phải bỏ. Còn Ngăn A 8 hộp và Ngăn C 6 hộp: 8 + 6 = 14 hộp.","en":"The 3 × 2 = 6 cartons on Shelf B were opened over 2 days ago, so discard them. Shelf A has 8 and Shelf C 6: 8 + 6 = 14 cartons."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"hộp sữa","en":"milk boxes"},"hang":[{"nhan":{"vi":"Ngăn A","en":"Shelf A"},"soHinh":4},{"nhan":{"vi":"Ngăn B","en":"Shelf B"},"soHinh":3},{"nhan":{"vi":"Ngăn C","en":"Shelf C"},"soHinh":3}],"alt":{"vi":"Biểu đồ tranh (mỗi hình 2 hộp): Ngăn A 4 hình, Ngăn B 3 hình, Ngăn C 3 hình.","en":"Pictogram (each icon 2 boxes): Shelf A 4 icons, Shelf B 3 icons, Shelf C 3 icons."}}),
        q("s4-fl-choose-tt9", "s4-food-label", 3,
          {"vi":"Đi chợ cùng mẹ, Quang ghi bảng chọn ba loại thực phẩm. Nhận xét nào đúng?","en":"At the market with Mum, Quang noted three food choices in this table. Which comment is right?"},
          {"vi":"Sai dòng 3, vì mắt cá đục là cá đã ươn","en":"Wrong in row 3, because cloudy eyes mean the fish is stale"},
          [{"vi":"Sai dòng 1, vì lá tươi là dấu hiệu rau để lâu","en":"Wrong in row 1, because crisp leaves mean old vegetables","loi":{"vi":"Rau lá xanh tươi, không dập nát có phải dấu hiệu rau ngon không?","en":"Are crisp, unbruised green leaves a sign of fresh vegetables?"}},
            {"vi":"Sai dòng 2, vì bánh vỏ kín thì không nên mua","en":"Wrong in row 2, because sealed biscuits should not be bought","loi":{"vi":"Hộp bánh còn hạn và bao bì nguyên vẹn có nên chọn mua không?","en":"Is an in-date, sealed biscuit box a safe choice?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Đọc kĩ từng dòng trong bảng và đối chiếu với dấu hiệu nhận biết thực phẩm tươi an toàn.","en":"Read each row closely and compare it with signs of fresh, safe food."}}],
          {"vi":"Cá mắt đục và mang thâm là dấu hiệu cá đã ươn, không nên mua dù rẻ; dòng 3 sai.","en":"Cloudy eyes and dark gills are signs that fish is no longer fresh and should not be bought; row 3 is wrong."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Food"},{"vi":"Dấu hiệu","en":"Look"},{"vi":"Chọn","en":"Buy"}],"hang":[[{"vi":"Rau cải","en":"Greens"},{"vi":"Lá tươi","en":"Crisp"},{"vi":"Nên mua","en":"Yes"}],[{"vi":"Bánh hộp","en":"Biscuits"},{"vi":"Vỏ kín","en":"Sealed"},{"vi":"Nên mua","en":"Yes"}],[{"vi":"Cá tươi","en":"Fish"},{"vi":"Mắt đục","en":"Cloudy"},{"vi":"Nên mua","en":"Yes"}]],"alt":{"vi":"Bảng chọn thực phẩm: Rau cải lá tươi nên mua, Bánh hộp vỏ kín nên mua, Cá mắt đục ghi nên mua.","en":"Food choice table: Greens crisp yes, Biscuits sealed yes, Fish cloudy eyes marked yes."}}),
        q("s4-fl-choose-tt10", "s4-food-label", 1,
          {"vi":"Một hộp đậu đóng lon còn hạn dùng 8 tháng, vỏ lon phẳng nguyên nên mẹ định mua. Lúc cầm lên, mẹ phát hiện nắp lon bị phồng và mép rỉ sét. Mẹ nên thay đổi quyết định thế nào?","en":"A canned bean tin has 8 months left and looked intact, so Mum planned to buy it. On picking it up, Mum spots a bulging lid and rusty rim. How should Mum change the choice?"},
          {"vi":"Không mua lon đó, đổi lon nguyên vẹn khác","en":"Do not buy it; pick an undamaged tin instead"},
          [{"vi":"Vẫn mua vì hạn sử dụng còn rất dài","en":"Still buy it because 8 months remain","loi":{"vi":"Bao bì đã phồng và rỉ sét thì đồ bên trong có còn đảm bảo theo hạn cũ không?","en":"If a tin is bulging and rusty, is the food inside still guaranteed by the date?"}},
            {"vi":"Mua về đun thật sôi rồi ăn ngay","en":"Buy it, boil it hard, and eat right away","loi":{"vi":"Đun sôi có loại bỏ hết nguy cơ từ thực phẩm đóng hộp đã hỏng không?","en":"Does boiling remove all danger from spoiled canned food?"}},
            {"vi":"Nhờ cửa hàng mở nắp ra ngửi thử trước","en":"Ask the shop to open and sniff it first","loi":{"vi":"Thực phẩm hỏng có phải lúc nào cũng có mùi lạ rõ rệt không?","en":"Does spoiled food always have a clear bad smell?"}}],
          {"vi":"Lon bị phồng nắp và rỉ sét là dấu hiệu đồ hộp có thể đã hỏng hoặc nhiễm khuẩn dù còn hạn dài, cần bỏ qua và chọn lon nguyên vẹn.","en":"A bulging lid and rusty rim warn that canned food may be spoiled despite a long date, so skip it and pick an intact tin."})
      ]
    },
    {
      id: "khoahoc4-tl-an-toan", title: {"vi":"Khoa học 4 · Tìm chỗ nhầm, thử đổi: an toàn dưới nước, trên đường và trong ô tô","en":"Science 4 · Spot the slip, try a change: safety in water, on roads and in cars"}, goal: GOAL,
      levels: [
        lv("s4-dr-risk", "Nhận ra chỗ nước nguy hiểm", "Spotting dangerous water"),
        lv("s4-dr-act", "Việc nên làm khi ở gần nước", "What to do near water"),
        lv("s4-sn-light", "Vật phát sáng và vật được chiếu sáng", "Light sources and lit objects"),
        lv("s4-sn-safe", "Để tài xế thấy mình khi trời tối", "Being seen after dark"),
        lv("s4-hc-heat", "Vì sao ô tô đỗ nắng nóng lên nhanh", "Why a parked car heats up fast"),
        lv("s4-hc-act", "Giữ an toàn quanh ô tô", "Staying safe around cars")
      ],
      questions: [
        q("s4-dr-risk-tt9", "s4-drowning-safety", 1,
          {"vi":"Khánh lập bảng đánh giá ba nơi có nước gần nhà. Bài làm này đúng hay sai ở đâu?","en":"Khanh rated three water spots in this table. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 1, vì kênh vắng không có ai trông coi","en":"Wrong in row 1, because nobody watches over an empty canal"},
          [{"vi":"Sai dòng 2, vì hố công trình thường rất nông","en":"Wrong in row 2, because work pits are always shallow","loi":{"vi":"Hố công trình đọng nước mưa có độ sâu rõ ràng và có người trông coi không?","en":"Is a rainwater-filled building pit safe or supervised?"}},
            {"vi":"Sai dòng 3, vì bể có cứu hộ vẫn nguy hiểm như kênh","en":"Wrong in row 3, because a guarded pool is as risky as a canal","loi":{"vi":"Bể bơi có nhân viên cứu hộ và đi cùng người lớn có phải nơi an toàn để tập bơi không?","en":"Is a supervised pool with a lifeguard and an adult a safe place to swim?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Rà lại từng địa điểm trong bảng xem nơi nào đủ điều kiện an toàn để bơi.","en":"Review each location in the table to see which places are truly safe for swimming."}}],
          {"vi":"Kênh nước không có người trông và dễ có bùn trơn, dòng chảy, độ sâu thất thường nên rất nguy hiểm, không an toàn; dòng 1 sai.","en":"An unsupervised canal has slippery banks, currents, and uneven depth, so it is unsafe; row 1 is wrong."},
          {"loai":"bang","cot":[{"vi":"Địa điểm","en":"Place"},{"vi":"Đánh giá","en":"Rating"}],"hang":[[{"vi":"Kênh vắng","en":"Empty canal"},{"vi":"An toàn","en":"Safe"}],[{"vi":"Hố công trình","en":"Work pit"},{"vi":"Nguy hiểm","en":"Unsafe"}],[{"vi":"Bể có cứu hộ","en":"Lifeguard pool"},{"vi":"An toàn","en":"Safe"}]],"alt":{"vi":"Bảng đánh giá nơi có nước: Kênh vắng ghi an toàn, Hố công trình nguy hiểm, Bể có cứu hộ an toàn.","en":"Table rating water places: Empty canal listed as safe, Work pit unsafe, Lifeguard pool safe."}}),
        q("s4-dr-risk-tt10", "s4-drowning-safety", 3,
          {"vi":"Ở bãi biển có cứu hộ, buổi sáng cắm cờ đỏ-vàng nên gia đình được tắm trong khu giữa hai cờ. Đến chiều, cứu hộ đổi sang cờ đỏ do sóng lớn, gia đình phải thay đổi thế nào?","en":"At a lifeguarded beach, red-and-yellow flags allowed swimming in the morning. By afternoon, lifeguards raise a red flag for big waves; what must the family change?"},
          {"vi":"Lên bờ ngay, không xuống nước nữa","en":"Leave the water immediately and stay ashore"},
          [{"vi":"Vẫn tắm nhưng chỉ lội ngang đầu gối","en":"Keep swimming but stay knee-deep","loi":{"vi":"Khi cờ đỏ báo sóng mạnh, sóng lớn có thể cuốn ngã người đứng sát mép nước không?","en":"Under a red flag, can strong waves knock over someone standing in shallow water?"}},
            {"vi":"Chuyển sang đoạn bãi biển không cắm cờ","en":"Move to a stretch of beach without flags","loi":{"vi":"Bãi biển không cắm cờ có nhân viên cứu hộ trông coi không?","en":"Is an unflagged part of the beach watched by lifeguards?"}},
            {"vi":"Đeo thêm phao tay đồ chơi rồi bơi tiếp","en":"Put on toy arm floats and keep swimming","loi":{"vi":"Phao tay đồ chơi có chống được sóng lớn khi cờ đỏ đã cắm không?","en":"Can toy arm floats keep someone safe in heavy waves under a red flag?"}}],
          {"vi":"Cờ đỏ báo biển động, sóng lớn rất nguy hiểm nên mọi người phải lên bờ ngay và tuyệt đối không xuống nước.","en":"A red flag warns of dangerous surf, so everyone must get out immediately and stay out of the water."}),
        q("s4-dr-act-tt9", "s4-drowning-safety", 0,
          {"vi":"Tùng vẽ sơ đồ ba bước làm khi thấy một bạn trượt chân xuống ao gần sân bóng. Con đồng ý với nhận xét nào?","en":"Tung drew three steps for seeing a friend slip into a pond near a pitch. Which comment do you agree with?"},
          {"vi":"Sai bước 2, vì nhảy xuống thì cả hai có thể chìm","en":"Wrong at step 2, because jumping in could make both sink"},
          [{"vi":"Sai bước 1, vì gọi người lớn làm chậm việc cứu bạn","en":"Wrong at step 1, because calling adults slows the rescue","loi":{"vi":"Hô to gọi người lớn và nhờ gọi cấp cứu ngay từ đầu có đúng không?","en":"Is shouting for adults and calling emergency services right away the right first step?"}},
            {"vi":"Sai bước 3, vì vật nổi không giúp được bạn dưới nước","en":"Wrong at step 3, because a float is no help to someone in water","loi":{"vi":"Đứng vững xa mép nước rồi đưa sào dài hay ném vật nổi có giữ an toàn cho mình không?","en":"Does staying back from the edge and throwing a floating object keep you safe?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Đọc chậm từng bước và đối chiếu với nguyên tắc an toàn khi gặp người đuối nước.","en":"Read each step slowly and compare it with safe rescue rules near water."}}],
          {"vi":"Trẻ em tuyệt đối không nhảy xuống nước cứu bạn vì người đang hoảng loạn có thể kéo cả hai cùng chìm; sai ở bước 2.","en":"Children must never jump into the water to rescue someone because a panicked person can pull them under; step 2 is wrong."},
          {"loai":"day","o":[{"vi":"Hô to gọi người lớn ngay","en":"Shout for adults right away"},{"vi":"Nhảy xuống ao kéo bạn lên","en":"Jump in to pull friend out"},{"vi":"Đứng trên bờ ném vật nổi","en":"Throw a float from shore"}],"alt":{"vi":"Sơ đồ 3 bước: hô to gọi người lớn ngay, nhảy xuống ao kéo bạn lên, đứng trên bờ ném vật nổi.","en":"Three-step diagram: shout for adults right away, jump in to pull friend out, throw a float from shore."}}),
        q("s4-dr-act-tt10", "s4-drowning-safety", 2,
          {"vi":"An nặng 30 kg đang mặc áo phao cỡ M vừa người và cài đủ khoá. Nếu An đổi sang áo cỡ người lớn rộng hơn nhiều dù vẫn cài đủ khoá, điều gì dễ xảy ra khi rơi xuống nước?","en":"An weighs 30 kg and wears a fitted size M life jacket buckled up. If An switches to a much bigger adult life jacket, even fully buckled, what could happen in the water?"},
          {"vi":"Áo rộng dễ trượt lên mặt hoặc tuột ra","en":"The loose jacket can slip up or slide off"},
          [{"vi":"Áo càng to thì giữ An nổi càng chắc hơn","en":"A bigger jacket always holds An safer","loi":{"vi":"Nếu vòng áo quá rộng so với vai và ngực, nước đẩy áo lên thì điều gì xảy ra?","en":"If the straps are way too big for the chest, what happens when water pushes the jacket up?"}},
            {"vi":"Chỉ cần cài đủ khoá là cỡ nào cũng như nhau","en":"Any size works the same once buckled","loi":{"vi":"Cài khoá một chiếc áo quá rộng có làm áo ôm sát người được không?","en":"Does buckling an oversized jacket make it fit snugly on a child?"}},
            {"vi":"Áo cỡ người lớn nặng nên sẽ chìm xuống đáy","en":"An adult jacket is heavy and sinks straight down","loi":{"vi":"Áo phao xốp có bị chìm hay vấn đề chính là không ôm vừa người?","en":"Does a foam life jacket sink, or is the real problem that it does not fit snugly?"}}],
          {"vi":"Áo phao quá rộng không ôm sát người nên khi rơi xuống nước dễ trượt cao lên che mặt hoặc tuột khỏi người.","en":"An oversized life jacket does not fit snugly, so in water it can ride up over the face or slip right off."}),
        q("s4-sn-light-tt9", "s4-be-seen", 2,
          {"vi":"Khôi lập bảng phân loại ba vật gặp trên đường buổi tối. Con kiểm tra lại, thấy thế nào?","en":"Khoi sorted three objects seen on a road at night. Check it again. What do you find?"},
          {"vi":"Sai dòng 1, vì dải ấy chỉ hắt lại ánh sáng chiếu tới","en":"Wrong in row 1, because it only sends back light shining on it"},
          [{"vi":"Sai dòng 2, vì đèn xe chỉ hắt lại ánh sáng đèn đường","en":"Wrong in row 2, because headlights only send back street light","loi":{"vi":"Đèn pha ô tô đang bật có tự phát ra ánh sáng không?","en":"Does a switched-on car headlight give off its own light?"}},
            {"vi":"Sai dòng 3, vì áo trắng tự sáng trong phòng tối","en":"Wrong in row 3, because a white shirt glows in a dark room","loi":{"vi":"Áo trắng trong phòng tối đen có tự sáng lên khi không có đèn chiếu không?","en":"Does a white shirt glow in a pitch-dark room with no light shining on it?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Thử hình dung từng vật trong phòng tối đen hoàn toàn để phân loại lại cho chính xác.","en":"Picture each object in a pitch-dark room to check its category again."}}],
          {"vi":"Dải phản quang chỉ hắt lại ánh sáng khi có đèn chiếu vào, không tự phát sáng; dòng 1 sai. Đèn xe đang bật mới tự phát sáng.","en":"A reflector only sends back light that shines on it; it makes none itself, so row 1 is wrong. A lit headlight does make its own light."},
          {"loai":"bang","cot":[{"vi":"Vật","en":"Object"},{"vi":"Loại","en":"Type"}],"hang":[[{"vi":"Dải phản quang","en":"Reflector"},{"vi":"Tự phát sáng","en":"Light source"}],[{"vi":"Đèn xe bật","en":"Lit headlight"},{"vi":"Tự phát sáng","en":"Light source"}],[{"vi":"Áo trắng","en":"White shirt"},{"vi":"Được chiếu","en":"Lit by others"}]],"alt":{"vi":"Bảng: Dải phản quang – Tự phát sáng; Đèn xe bật – Tự phát sáng; Áo trắng – Được chiếu.","en":"Table: Reflector – Light source; Lit headlight – Light source; White shirt – Lit by others."}}),
        q("s4-sn-light-tt10", "s4-be-seen", 0,
          {"vi":"Trời tối, khi đèn pha ô tô chiếu thẳng vào dải phản quang trên ba lô của Tú, bác tài nhìn thấy dải sáng rực. Nếu ô tô tắt hẳn đèn pha và đoạn đường không có đèn khác, dải phản quang sẽ thế nào?","en":"At night, a car's headlights make the reflective strip on Tu's bag shine brightly. If the headlights switch off on an unlit road, what happens to the strip?"},
          {"vi":"Tối hẳn, không còn sáng rõ nữa","en":"It goes dark and stops shining brightly"},
          [{"vi":"Vẫn sáng rực suốt vài phút nhờ tích sáng","en":"It stays bright for minutes from stored light","loi":{"vi":"Dải phản quang có tự phát sáng khi không có ánh sáng chiếu vào không?","en":"Can a reflective strip shine when no light is shining on it?"}},
            {"vi":"Chỉ mờ đi một chút nhưng vẫn thấy từ rất xa","en":"It dims slightly but is still seen from far away","loi":{"vi":"Khi không còn nguồn sáng nào chiếu tới, vật được chiếu sáng có hắt sáng được không?","en":"With no light shining on it, can a reflective surface bounce any light back?"}},
            {"vi":"Sáng rõ hơn vì xung quanh tối hơn","en":"Shines brighter because it is darker around","loi":{"vi":"Không có đèn nào chiếu tới thì ánh sáng ấy lấy từ đâu?","en":"With no lamp shining on it, where would that light come from?"}}],
          {"vi":"Dải phản quang không tự phát sáng mà chỉ hắt lại ánh sáng chiếu tới; khi không còn ánh đèn, dải tối hẳn.","en":"A reflective strip does not emit light; it only reflects incoming light, so without headlights it goes dark."}),
        q("s4-sn-safe-tt9", "s4-be-seen", 3,
          {"vi":"Chiều muộn trời đã tối, Linh chuẩn bị đi bộ sang nhà bà cùng mẹ theo ba bước sau. Nhận xét nào đúng?","en":"At dusk when it is already dark, Linh prepares to walk to Grandma's with Mum in three steps. Which comment is right?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì chỉ cần phản quang ở phía trước","en":"Wrong at step 1, because reflectors are needed only in front","loi":{"vi":"Gắn phản quang cả mặt trước và mặt sau giúp xe hướng nào tới cũng thấy không?","en":"Does wearing reflectors front and back help drivers from both directions see you?"}},
            {"vi":"Sai bước 2, vì đi vỉa hè thì không cần người lớn","en":"Wrong at step 2, because no adult is needed on a pavement","loi":{"vi":"Đi bộ lúc trời tối cùng người lớn và sát vỉa hè có an toàn không?","en":"Is walking on the pavement with an adult safe after dark?"}},
            {"vi":"Sai bước 3, vì sang đường chỗ nào cũng như nhau","en":"Wrong at step 3, because any crossing place is just as good","loi":{"vi":"Qua đường ở chỗ sáng, có vạch kẻ và quan sát kĩ hai chiều có cần thiết không?","en":"Is crossing at a lit crossing while checking both ways necessary?"}}],
          {"vi":"Cả ba bước đều an toàn: đeo phản quang hai phía, đi trên vỉa hè cùng người lớn và sang đường ở nơi sáng có quan sát kĩ.","en":"All three steps are safe: reflectors front and back, walking on the pavement with an adult, and crossing at a well-lit spot."},
          {"loai":"day","o":[{"vi":"Đeo phản quang trước và sau","en":"Wear reflectors front and back"},{"vi":"Đi trên vỉa hè cùng mẹ","en":"Walk on pavement with Mum"},{"vi":"Sang đường ở nơi sáng rõ","en":"Cross at a well-lit spot"}],"alt":{"vi":"Sơ đồ 3 bước đi bộ buổi tối: đeo phản quang trước và sau, đi trên vỉa hè cùng mẹ, sang đường ở nơi sáng rõ.","en":"Three-step night walk diagram: wear reflectors front and back, walk on pavement with Mum, cross at a well-lit spot."}}),
        q("s4-sn-safe-tt10", "s4-be-seen", 1,
          {"vi":"Biểu đồ ghi khoảng cách gần đúng tài xế bật đèn gần thấy người đi bộ lúc tối. Nếu một bạn đổi từ mặc áo tối màu sang đeo thêm dải phản quang, tài xế nhận ra bạn sớm hơn khoảng bao nhiêu mét?","en":"The chart shows roughly how far ahead a driver on dipped beams spots a walker at night. Switching from dark clothes to reflectors, how many metres sooner is the walker spotted?"},
          {"vi":"Sớm hơn khoảng 100 m","en":"About 100 m sooner"},
          [{"vi":"Sớm hơn khoảng 40 m","en":"About 40 m sooner","loi":{"vi":"40 m là hiệu giữa áo tối với áo sáng hay với dải phản quang?","en":"Is 40 m the gap between dark clothes and light clothes, or reflectors?"}},
            {"vi":"Sớm hơn khoảng 60 m","en":"About 60 m sooner","loi":{"vi":"Số này so dải phản quang với cột nào? Con đọc lại lúc đầu bạn ấy mặc áo gì.","en":"Which bar does this compare the reflector with? Re-read what the walker wore at first."}},
            {"vi":"Sớm hơn khoảng 140 m","en":"About 140 m sooner","loi":{"vi":"Muốn biết sớm hơn bao nhiêu mét, ta lấy hai khoảng cách cộng lại hay trừ cho nhau?","en":"To find how many metres sooner, should you add or subtract the two distances?"}}],
          {"vi":"Người đeo phản quang được thấy từ khoảng 120 m, người mặc áo tối chỉ từ khoảng 20 m. Tài xế thấy sớm hơn khoảng 120 − 20 = 100 m.","en":"A walker with a reflector is seen from about 120 m, one in dark clothes from about 20 m. The driver sees them about 120 − 20 = 100 m sooner."},
          {"loai":"cot","donVi":{"vi":"m","en":"m"},"vach":20,"cot":[{"nhan":{"vi":"Áo tối","en":"Dark"},"so":20},{"nhan":{"vi":"Áo sáng","en":"Light"},"so":60},{"nhan":{"vi":"Phản quang","en":"Reflector"},"so":120}],"alt":{"vi":"Biểu đồ cột khoảng cách thấy lúc tối: Áo tối 20 m, Áo sáng 60 m, Phản quang 120 m.","en":"Bar chart of night visibility distance: Dark 20 m, Light 60 m, Reflector 120 m."}}),
        q("s4-hc-heat-tt9", "s4-hot-car", 1,
          {"vi":"Sơn giải thích ô tô đỗ nắng nguy hiểm: (1) Xe đỗ nắng nóng lên nhanh; (2) Khí trong xe vượt 37 °C; (3) Nhiệt từ người truyền ra không khí nóng. Bài làm này đúng hay sai ở đâu?","en":"Son explained why a sun-parked car is dangerous: (1) It heats up fast; (2) Air inside passes 37 °C; (3) Heat flows from the body into the hotter air. Is this right, or where does it go wrong?"},
          {"vi":"Sai ý 3, vì nhiệt truyền từ khí nóng vào người","en":"Wrong at point 3, because heat flows from hot air into the body"},
          [{"vi":"Sai ý 1, vì xe đóng kín thì nắng không làm nóng được","en":"Wrong at point 1, because the sun cannot heat a closed car","loi":{"vi":"Ô tô đóng kín đỗ dưới trời nắng có nóng lên rất nhanh sau 10 đến 20 phút không?","en":"Does a closed car parked in the sun heat up rapidly within 10 to 20 minutes?"}},
            {"vi":"Sai ý 2, vì khí trong xe không thể quá 37 °C","en":"Wrong at point 2, because car air can never pass 37 °C","loi":{"vi":"Nhiệt độ không khí trong xe đỗ nắng có thể vượt quá thân nhiệt 37 °C không?","en":"Can air inside a sun-parked car rise above body temperature of 37 °C?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Kiểm tra từng ý và đối chiếu với quy luật truyền nhiệt giữa hai vật có nhiệt độ khác nhau.","en":"Check each point against how heat flows between two objects at different temperatures."}}],
          {"vi":"Nhiệt luôn truyền từ vật nóng hơn sang vật lạnh hơn; khi khí trong xe nóng hơn 37 °C, nhiệt truyền từ khí vào cơ thể nên ý 3 sai.","en":"Heat always flows from warmer to cooler objects; when car air exceeds 37 °C, heat flows into the body, so point 3 is wrong."}),
        q("s4-hc-heat-tt10", "s4-hot-car", 3,
          {"vi":"Nhiệt kế ghi nhiệt độ giả sử ngoài trời và trong ô tô đóng kín đỗ nắng. Nếu mở hé cửa kính làm khí trong xe chỉ giảm xuống 44 °C, chiều truyền nhiệt với cơ thể người 37 °C có đổi không?","en":"Thermometers show sample temperatures outside and inside a closed sun-parked car. If cracking a window only drops car air to 44 °C, does heat flow with a 37 °C body reverse?"},
          {"vi":"Không đổi, nhiệt vẫn truyền vào cơ thể","en":"No change; heat still flows into the body"},
          [{"vi":"Đổi chiều, nhiệt từ cơ thể thoát ra ngoài xe","en":"Reverses; heat leaves the body into the car","loi":{"vi":"So sánh 44 °C với thân nhiệt 37 °C xem bên nào vẫn nóng hơn?","en":"Compare 44 °C with body temperature 37 °C: which is still hotter?"}},
            {"vi":"Ngừng truyền nhiệt vì cửa kính đã mở hé","en":"Heat transfer stops once a window is cracked","loi":{"vi":"Khi hai vật vẫn chênh nhau 7 °C, nhiệt có ngừng truyền không?","en":"When two temperatures still differ by 7 °C, does heat stop flowing?"}},
            {"vi":"Xe lập tức mát bằng ngoài trời 30 °C","en":"The car instantly cools to 30 °C like outside","loi":{"vi":"Đề bài đã cho biết sau khi hé kính, nhiệt độ trong xe vẫn ở mức nào?","en":"What temperature did the question say the car air stays at after cracking the window?"}}],
          {"vi":"Ở 44 °C, không khí trong xe vẫn cao hơn thân nhiệt 37 °C tới 7 °C nên nhiệt vẫn truyền từ không khí vào cơ thể, rất nguy hiểm.","en":"At 44 °C, car air is still 7 °C hotter than a 37 °C body, so heat still flows into the body and remains dangerous."},
          {"loai":"nhiet-ke","cot":[{"nhan":{"vi":"Ngoài","en":"Outside"},"do":30},{"nhan":{"vi":"Trong xe","en":"In car"},"do":46}],"alt":{"vi":"Hai nhiệt kế ghi nhiệt độ giả sử: ngoài trời 30 độ C, trong ô tô đóng kín 46 độ C.","en":"Two thermometers showing sample values: outside 30 degrees C, inside closed car 46 degrees C."}}),
        q("s4-hc-act-tt9", "s4-hot-car", 0,
          {"vi":"Đi ngang bãi đỗ xe nắng cùng bố, Vy nghĩ ra ba bước xử lí nếu thấy một em nhỏ ngồi một mình trong ô tô kín. Con đồng ý với nhận xét nào?","en":"Walking past a sunny car park with Dad, Vy planned three steps if spotting a young child alone in a closed car. Which comment do you agree with?"},
          {"vi":"Sai bước 3, vì phải ở lại cùng người lớn giúp em","en":"Wrong at step 3, because they must stay and help with adults"},
          [{"vi":"Sai bước 1, vì việc của xe khác thì không cần báo","en":"Wrong at step 1, because another family’s car is none of our business","loi":{"vi":"Báo ngay cho bố và những người lớn gần nhất có phải việc cần làm đầu tiên không?","en":"Is alerting Dad and nearby adults right away the right first step?"}},
            {"vi":"Sai bước 2, vì nên chờ thật lâu rồi mới gọi cấp cứu","en":"Wrong at step 2, because they should wait long before calling for help","loi":{"vi":"Nhờ người lớn gọi cấp cứu ngay có giúp em nhỏ được hỗ trợ kịp thời không?","en":"Does having an adult call emergency services help get fast rescue?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Rà từng bước theo quy tắc hỗ trợ an toàn khi phát hiện em nhỏ trong ô tô đóng kín.","en":"Check each step against safe response rules when spotting a child in a closed car."}}],
          {"vi":"Không được bỏ đi chờ chủ xe quay lại vì xe nóng lên rất nhanh; cần ở lại cùng người lớn theo dõi và hỗ trợ cho tới khi em được đưa ra an toàn.","en":"Never walk away to wait for the driver because the car heats up rapidly; stay with adults until the child is safely out."},
          {"loai":"day","o":[{"vi":"Báo ngay cho bố gần đó","en":"Tell Dad right away"},{"vi":"Nhờ người lớn gọi cấp cứu","en":"Have adult call for help"},{"vi":"Bỏ đi chờ chủ xe tự về","en":"Leave and wait for driver"}],"alt":{"vi":"Sơ đồ 3 bước: báo ngay cho bố gần đó, nhờ người lớn gọi cấp cứu, bỏ đi chờ chủ xe tự về.","en":"Three-step diagram: tell Dad right away, have adult call for help, leave and wait for driver."}}),
        q("s4-hc-act-tt10", "s4-hot-car", 2,
          {"vi":"Mẹ đỗ ô tô ngoài nắng để vào siêu thị nên đưa con cùng xuống xe. Nếu mẹ đỗ dưới bóng râm rồi bảo con ngồi chờ 10 phút trong xe tắt máy, con nên trả lời thế nào?","en":"Mum parks in the sun and takes you inside the shop. If instead Mum parks in shade and suggests waiting 10 minutes in the switched-off car, how should you reply?"},
          {"vi":"Con xin xuống xe đi cùng mẹ","en":"Ask to get out and go with Mum"},
          [{"vi":"Con ngồi chờ nếu mẹ mở hé hai cửa kính","en":"Wait inside if Mum cracks two windows","loi":{"vi":"Đỗ dưới bóng râm hay mở hé cửa kính có giữ ô tô tắt máy mát an toàn không?","en":"Does parking in shade or cracking windows keep a switched-off car safely cool?"}},
            {"vi":"Con đồng ý vì 10 phút dưới bóng râm rất ngắn","en":"Agree because 10 minutes in shade is short","loi":{"vi":"Chỉ trong 10 phút, nhiệt độ trong xe tắt máy có thể tăng lên nguy hiểm không?","en":"Can a switched-off car still heat up dangerously in just 10 minutes?"}},
            {"vi":"Con ngồi lại và bấm khoá hết cửa cho kín","en":"Stay inside and lock all the doors","loi":{"vi":"Ngồi một mình trong xe tắt máy đóng kín cửa có an toàn cho trẻ em không?","en":"Is waiting alone inside a closed, switched-off car ever safe for a child?"}}],
          {"vi":"Dù đỗ dưới bóng râm hay chỉ chờ 10 phút, xe tắt máy vẫn nóng lên rất nhanh nên trẻ em không bao giờ ngồi chờ trong xe một mình.","en":"Even in shade or for 10 minutes, a switched-off car heats up rapidly, so children must never wait inside alone."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc4: KL.khoahoc4TimLoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);

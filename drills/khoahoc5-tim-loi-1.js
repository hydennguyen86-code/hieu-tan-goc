/* Bộ luyện Khoa học 5 tìm chỗ nhầm và đổi một dữ kiện, phần 1: 12 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khoahoc5-tim-loi.test.js.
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
    var x = { id: id, type: 'mcq', kind: /-tt9$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.khoahoc5TimLoi1Drills = [
    {
      id: "khoahoc5-tl-dat-hon-hop", title: {"vi":"Khoa học 5 · Tìm chỗ nhầm, thử đổi: đất và hỗn hợp","en":"Science 5 · Spot the slip, try a change: soil and mixtures"}, goal: GOAL,
      levels: [
        lv("s5-sl-comp", "Trong đất có gì", "What soil is made of"),
        lv("s5-sl-role", "Đất giúp cây thế nào", "How soil helps plants"),
        lv("s5-sl-apply", "Giữ đất và làm đất tốt lên", "Protecting and improving soil"),
        lv("s5-mx-kind", "Hỗn hợp và dung dịch", "Mixtures and solutions"),
        lv("s5-mx-sep", "Chọn cách tách các chất", "Choosing a way to separate"),
        lv("s5-mx-apply", "Tách chất trong đời sống", "Separating in daily life")
      ],
      questions: [
        q("s5-sl-comp-tt9", "s5-soil", 1,
          {"vi":"Khôi ghi kết quả ba lần thử với mẫu đất vườn vào bảng (lần 1 thả cục đất khô thấy sủi bọt). Bài làm này đúng hay sai ở đâu?","en":"Khoi wrote three garden-soil tests in the table (in test 1, dry soil made bubbles). Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 1, vì bọt khí cho biết trong đất có không khí","en":"Wrong in row 1, because bubbles show there is air in the soil"},
          [{"vi":"Sai dòng 2, vì giấy ướt là do mùn thấm ra","en":"Wrong in row 2, because humus is what makes the paper wet","loi":{"vi":"Nhận xét này gán sai chất làm ướt giấy. Con đối chiếu từng dòng với điều đất tạo ra khi thử.","en":"This blames the wrong part for wet paper. Match each row against what the soil test shows."}},
            {"vi":"Sai dòng 3, vì sỏi nhẹ nên phải nổi lên trên","en":"Wrong in row 3, because gravel is light, so it should float","loi":{"vi":"Nhận xét này đảo ngược tính chất của sỏi. Con hình dung độ nặng của từng loại hạt rồi tự kiểm tra cả ba dòng.","en":"This reverses how gravel behaves. Picture how heavy each particle is and check all three rows."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con tự làm lại từng phép thử trong đầu và hỏi xem mỗi dấu hiệu chứng tỏ thành phần nào của đất.","en":"Picture each test in your head and ask which soil component each sign really proves."}}],
          {"vi":"Cục đất khô thả vào nước sủi bọt là do nước đẩy không khí trong khe đất ra, không phải do mùn. Giấy bị ướt chứng tỏ có nước, còn sỏi nặng lắng xuống đáy là đúng.","en":"Dry soil bubbles in water because water pushes air out of soil pores, not humus. Wet paper shows water, and heavy gravel sinking to the bottom is right."},
          {"loai":"bang","cot":[{"vi":"Phép thử","en":"Test"},{"vi":"Khôi ghi","en":"Khoi wrote"}],"hang":[[{"vi":"Thả vào nước","en":"Drop in water"},{"vi":"Có chất mùn","en":"Has humus"}],[{"vi":"Ép lên giấy","en":"Press on paper"},{"vi":"Giấy ướt: nước","en":"Wet: water"}],[{"vi":"Lắc, để lắng","en":"Shake, settle"},{"vi":"Sỏi dưới đáy","en":"Gravel sinks"}]],"alt":{"vi":"Bảng 2 cột, 3 dòng ghi kết quả thử đất vườn của Khôi: dòng 1 thả vào nước ghi có chất mùn; dòng 2 ép lên giấy ghi giấy ướt là nước; dòng 3 lắc để lắng ghi sỏi dưới đáy.","en":"Two-column, three-row table of Khoi's garden soil tests: row 1 drop in water, has humus; row 2 press on paper, wet means water; row 3 shake and settle, gravel sinks."}}),
        q("s5-sl-comp-tt10", "s5-soil", 3,
          {"vi":"Lọ đất vườn đã lắng qua đêm thành các lớp rõ và nước trong. Nếu lắc mạnh lọ đó thêm một lần nữa, điều gì đổi ngay và điều gì vẫn như cũ?","en":"A jar of garden soil settled overnight into clear layers and clear water. If you shake it hard again, what changes right away and what stays the same?"},
          {"vi":"Nước đục lại, thành phần đất vẫn như cũ","en":"Water turns cloudy while soil parts stay the same"},
          [{"vi":"Nước đục lại và hạt sỏi tan hết vào nước","en":"The water turns cloudy and the gravel dissolves in water","loi":{"vi":"Cách nghĩ này tưởng lắc mạnh sẽ làm đá sỏi tan ra. Con nhớ lại sỏi và cát có tan trong nước hay không.","en":"This assumes hard shaking dissolves gravel. Recall whether gravel and sand can dissolve in water."}},
            {"vi":"Cả nước lẫn các lớp đất đều giữ nguyên như cũ","en":"Both the water and all soil layers stay exactly the same","loi":{"vi":"Cách nghĩ này quên tác dụng của việc lắc mạnh. Con tưởng tượng các hạt đất mịn và mùn khi bị khuấy động.","en":"This overlooks what hard shaking does. Picture the fine soil grains and humus being stirred up."}},
            {"vi":"Nước vẫn trong, chỉ có lớp mùn chìm xuống đáy","en":"The water stays clear and only the humus sinks to the bottom","loi":{"vi":"Cách nghĩ này đảo ngược tính chất nhẹ của mùn và bỏ qua hạt sét mịn. Thử hình dung lọ đất lúc mới lắc.","en":"This reverses how light humus is and forgets fine clay. Picture the jar right after shaking."}}],
          {"vi":"Lắc mạnh làm các hạt cát, sét và mùn trộn lẫn trở lại nên nước đục ngay. Không có chất nào mất đi hay sinh mới, nên các thành phần của đất vẫn như cũ.","en":"Shaking mixes sand, clay, and humus back up so the water turns cloudy right away. Nothing disappears or forms anew, so the soil components stay the same."}),
        q("s5-sl-role-tt9", "s5-soil", 0,
          {"vi":"Thảo giải thích vì sao cây cà chua cần đất tơi: (1) Rễ bám vào đất giữ cây đứng vững; (2) Rễ hút nước và chất khoáng trong đất; (3) Khe đất tơi có không khí cho rễ. Con đồng ý với nhận xét nào?","en":"Thao explained why a tomato plant needs loose soil: (1) Roots grip soil and hold the plant up; (2) Roots take water and minerals from soil; (3) Gaps in loose soil hold air for roots. Which comment do you agree with?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai ý 1, vì thân cây tự giữ cây đứng vững","en":"Wrong at point 1, because the stem holds the plant up by itself","loi":{"vi":"Nhận xét này bỏ quên vai trò bám đất của rễ. Con thử nhẩm xem bộ phận nào nằm dưới đất giúp cây khỏi đổ khi gió thổi.","en":"This overlooks how roots anchor a plant. Think about which underground part stops a plant toppling in the wind."}},
            {"vi":"Sai ý 2, vì rễ ăn các hạt đất rắn","en":"Wrong at point 2, because roots eat solid grains of soil","loi":{"vi":"Nhận xét này nhầm giữa việc lấy nước, chất khoáng với việc ăn đất. Thử nhớ xem cây lớn lên mà đất trong chậu có vơi đi không.","en":"This confuses taking water and minerals with eating soil. Think about whether pot soil shrinks as a plant grows."}},
            {"vi":"Sai ý 3, vì chỉ lá mới cần không khí","en":"Wrong at point 3, because only leaves need air","loi":{"vi":"Nhận xét này quên chuyện gì xảy ra khi chậu cây bị ngập nước lâu ngày. Lúc ấy rễ thiếu thứ gì?","en":"This forgets what happens when a pot stays waterlogged for days. What do the roots lack then?"}}],
          {"vi":"Cả ba ý của Thảo đều đúng: đất giúp rễ bám vững, cung cấp nước cùng chất khoáng hoà tan, và các khe đất tơi xốp chứa không khí cho rễ.","en":"All three of Thao's points are right: soil anchors roots, supplies water and dissolved minerals, and loose pores hold air for the roots."}),
        q("s5-sl-role-tt10", "s5-soil", 2,
          {"vi":"Biểu đồ ghi lượng đất trôi của ba khay dốc như nhau sau một lần tưới (giả sử). Nếu nhổ sạch cỏ ở khay trồng cỏ rồi tưới lại như cũ, lượng đất trôi đổi thế nào?","en":"The chart shows soil washed off three trays with the same slope after watering (made-up data). If all grass is pulled from the grass tray and watered the same way, how does soil loss change?"},
          {"vi":"Tăng hơn 15 g vì mất rễ giữ đất","en":"Rises over 15 g without roots holding soil"},
          [{"vi":"Vẫn giữ nguyên 15 g vì độ dốc khay không đổi","en":"Stays at 15 g because the tray slope is unchanged","loi":{"vi":"Cách nghĩ này bỏ qua vai trò giữ đất của rễ cỏ. Con so sánh cột khay đất trống với khay trồng cỏ trên biểu đồ.","en":"This ignores how grass roots hold soil. Compare the bare-soil bar with the grass-tray bar on the chart."}},
            {"vi":"Giảm xuống dưới 15 g vì nước chảy nhanh hơn","en":"Drops below 15 g because water flows faster","loi":{"vi":"Cách nghĩ này hiểu ngược tác động của nước chảy mạnh. Thử nghĩ xem dòng nước chảy nhanh cuốn theo nhiều hay ít đất hơn.","en":"This reverses the effect of fast-flowing water. Think whether faster water carries away more or less soil."}},
            {"vi":"Bằng đúng 60 g như khay cát trống","en":"Becomes exactly 60 g, like the bare sand tray","loi":{"vi":"Khay này chứa đất hay chứa cát? Nhổ cỏ rồi thì nó giống khay nào nhất?","en":"Does this tray hold soil or sand? With the grass gone, which tray is it most like?"}}],
          {"vi":"Lúc có cỏ, rễ cỏ giữ đất nên chỉ trôi 15 g. Khi nhổ sạch cỏ, khay trở thành đất trống nên nước dễ cuốn trôi đất hơn, lượng đất trôi tăng vượt 15 g.","en":"With grass, roots hold the soil so only 15 g washes away. Without grass, the tray is bare soil, so water washes away more than 15 g."},
          {"loai":"cot","donVi":{"vi":"g","en":"g"},"vach":15,"cot":[{"nhan":{"vi":"Cát trống","en":"Bare sand"},"so":60},{"nhan":{"vi":"Đất trống","en":"Bare soil"},"so":45},{"nhan":{"vi":"Trồng cỏ","en":"Grass tray"},"so":15}],"alt":{"vi":"Biểu đồ cột đơn vị g, mỗi vạch 15 g: Cát trống 60 g, Đất trống 45 g, Trồng cỏ 15 g.","en":"Bar chart in grams, scale 15 g: Bare sand 60 g, Bare soil 45 g, Grass tray 15 g."}}),
        q("s5-sl-apply-tt9", "s5-soil", 2,
          {"vi":"Bác Toàn cải tạo luống đất sét vàng nhạt bị nén chặt theo ba bước trong hình. Con kiểm tra lại, thấy thế nào?","en":"Uncle Toan improves a packed, pale-yellow clay garden bed in three steps shown in the diagram. Check it again. What do you find?"},
          {"vi":"Sai bước 3, vì giẫm chặt làm mất khe chứa khí","en":"Wrong at step 3, because packing it down removes the air gaps"},
          [{"vi":"Sai bước 1, vì đất vàng nhạt không cần xới","en":"Wrong at step 1, because pale soil needs no loosening","loi":{"vi":"Nhận xét này quên rằng đất đang bị nén chặt. Con kiểm tra từng bước xem việc nào giúp rễ có thêm không khí và mùn.","en":"This forgets the soil is packed tight. Check each step to see which actions add air and humus for roots."}},
            {"vi":"Sai bước 2, vì lá ủ mục không tạo ra mùn","en":"Wrong at step 2, because composted leaves make no humus","loi":{"vi":"Nhận xét này nhầm nguồn tạo ra mùn trong đất. Con nhớ lại mùn hình thành từ đâu rồi rà cả ba bước.","en":"This mistakes where humus comes from. Recall what forms humus and check all three steps."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con tưởng tượng đất sau mỗi bước trong hình rồi hỏi xem đất lúc đó có tơi xốp và thoáng khí cho rễ không.","en":"Picture the soil after each step and ask whether it stays loose and airy for plant roots."}}],
          {"vi":"Xới tơi đất và trộn thêm lá ủ mục giúp đất giàu mùn, thoáng khí là đúng. Giẫm thật chặt mặt luống ở bước 3 sẽ làm mất các khe chứa không khí và làm đất bí nước trở lại.","en":"Loosening the soil and mixing in composted leaves adds humus and air. Packing the bed tightly in step 3 crushes the air pores and undoes the improvement."},
          {"loai":"day","o":[{"vi":"Xới tơi lớp đất bị nén","en":"Loosen the packed soil"},{"vi":"Trộn thêm lá ủ mục","en":"Mix in composted leaves"},{"vi":"Giẫm thật chặt mặt luống","en":"Pack the bed down tightly"}],"alt":{"vi":"Chuỗi 3 ô ghi cách bác Toàn cải tạo đất: ô 1 xới tơi lớp đất bị nén; ô 2 trộn thêm lá ủ mục; ô 3 giẫm thật chặt mặt luống.","en":"Three-box sequence of Uncle Toan's soil work: box 1 loosen packed soil; box 2 mix in composted leaves; box 3 pack the bed down tightly."}}),
        q("s5-sl-apply-tt10", "s5-soil", 0,
          {"vi":"Một sườn đồi trồng nhiều cây cỏ, nước suối dưới chân đồi khá trong. Nếu chặt sạch cây cỏ để đất trống trước mùa mưa, điều gì đổi theo?","en":"A hillside has dense trees and grass, and the stream below is fairly clear. If all plants are cleared to bare soil before the rains, what changes?"},
          {"vi":"Đất mặt dễ bị trôi hơn và nước suối đục hơn","en":"Topsoil washes away faster and stream gets muddier"},
          [{"vi":"Đất mặt giữ chặt hơn nên nước suối trong hơn","en":"Topsoil holds tighter so the stream gets clearer","loi":{"vi":"Cách nghĩ này hiểu ngược vai trò của rễ cây trên đồi dốc. Con nghĩ xem không có rễ bám thì mưa làm gì lớp đất mặt.","en":"This reverses what roots do on a slope. Think what rain does to topsoil when no roots hold it."}},
            {"vi":"Đất mặt trôi nhiều hơn nhưng nước suối vẫn như cũ","en":"More topsoil washes away but the stream stays just as clear","loi":{"vi":"Cách nghĩ này tách rời hai hiện tượng nối liền nhau. Con theo dấu xem lớp đất trôi từ sườn đồi chảy đi đâu.","en":"This separates two linked events. Trace where the washed-away hillside soil goes."}},
            {"vi":"Không gì đổi vì lượng mưa và độ dốc vẫn như cũ","en":"Nothing changes as rainfall and slope stay the same","loi":{"vi":"Cách nghĩ này quên mất yếu tố che phủ mặt đất vừa đổi. Thử so sánh mặt đất có rễ cây với mặt đất trống khi mưa to.","en":"This forgets the ground cover just changed. Compare soil with roots against bare soil in heavy rain."}}],
          {"vi":"Khi mất cây cỏ, không còn rễ giữ đất nên mưa cuốn trôi lớp đất mặt xuống chân đồi, làm nước suối đục hơn.","en":"Without trees and grass, no roots hold the soil, so rain washes topsoil downhill into the stream, making it muddier."}),
        q("s5-mx-kind-tt9", "s5-mixtures", 3,
          {"vi":"Bảo khuấy các chất rồi để yên 15 phút và xếp nhóm như bảng. Con đồng ý với nhận xét nào?","en":"Bao stirred the mixtures, let them sit for 15 minutes, and grouped them in the table. Which comment do you agree with?"},
          {"vi":"Sai dòng 2, vì bột phấn không tan mà lắng xuống","en":"Wrong in row 2, because chalk does not dissolve, it settles"},
          [{"vi":"Sai dòng 1, vì đường tan rồi thì không còn là hỗn hợp","en":"Wrong in row 1, because dissolved sugar is no longer in a mixture","loi":{"vi":"Nhận xét này tưởng đường tan là biến mất. Con nếm thử nước đường ở nhà thì thấy vị gì?","en":"This thinks dissolved sugar is gone. What does sugar water at home taste like?"}},
            {"vi":"Sai dòng 3, vì vừng và muối trộn đều là dung dịch","en":"Wrong in row 3, because evenly mixed sesame and salt is a solution","loi":{"vi":"Nhận xét này quên rằng dung dịch cần có chất tan vào chất lỏng. Con kiểm tra thể của từng chất ở cả ba dòng.","en":"This forgets a solution needs a liquid dissolving another substance. Check the state of the substances in all rows."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con tưởng tượng từng cốc hoặc bát sau 15 phút để yên xem chất nào tan đều, chất nào lắng xuống hoặc vẫn rời nhau.","en":"Picture each mixture after 15 minutes at rest to see which dissolves evenly and which settles or stays separate."}}],
          {"vi":"Nước đường đã tan đều là dung dịch, còn vừng trộn muối khô không phải dung dịch. Bột phấn không tan trong nước mà lắng xuống đáy nên nước lẫn phấn không phải dung dịch.","en":"Dissolved sugar water is a solution, and dry sesame with salt is not. Chalk powder does not dissolve and settles out, so chalk in water is not a solution."},
          {"loai":"bang","cot":[{"vi":"Hỗn hợp","en":"Mixture"},{"vi":"Bảo xếp","en":"Bao wrote"}],"hang":[[{"vi":"Nước đường","en":"Sugar water"},{"vi":"Dung dịch","en":"Solution"}],[{"vi":"Nước lẫn phấn","en":"Chalk in water"},{"vi":"Dung dịch","en":"Solution"}],[{"vi":"Vừng trộn muối","en":"Sesame & salt"},{"vi":"Không phải","en":"Not solution"}]],"alt":{"vi":"Bảng 2 cột, 3 dòng xếp nhóm của Bảo: dòng 1 nước đường ghi dung dịch; dòng 2 nước lẫn phấn ghi dung dịch; dòng 3 vừng trộn muối ghi không phải.","en":"Two-column, three-row table of Bao's grouping: row 1 sugar water, solution; row 2 chalk in water, solution; row 3 sesame and salt, not solution."}}),
        q("s5-mx-kind-tt10", "s5-mixtures", 1,
          {"vi":"Một cốc nước muối trong suốt đã khuấy tan hết muối. Nếu rót thêm nước lọc sạch vào cốc đó rồi khuấy đều, điều gì đổi và điều gì vẫn như cũ?","en":"A clear cup of salt water has all its salt dissolved. If you pour in more clean water and stir evenly, what changes and what stays the same?"},
          {"vi":"Nước bớt mặn hơn, lượng muối vẫn như cũ","en":"Water gets less salty; salt stays the same"},
          [{"vi":"Lượng muối trong cốc tăng thêm nên nước mặn hơn","en":"The amount of salt increases so the water gets saltier","loi":{"vi":"Cách nghĩ này tưởng rót thêm nước sẽ sinh thêm muối. Con kiểm tra xem ta vừa cho thêm chất nào vào cốc.","en":"This assumes adding water creates more salt. Check which substance was actually added to the cup."}},
            {"vi":"Muối bị loãng quá nên biến mất, không còn trong cốc","en":"The salt gets too weak and disappears from the cup","loi":{"vi":"Cách nghĩ này tưởng chất tan loãng ra là mất hẳn. Thử nghĩ nếu phơi khô cốc nước ấy thì còn lại gì trên đĩa.","en":"This assumes diluted salt vanishes. Think what would remain on a dish if all the water evaporated."}},
            {"vi":"Nước đục lại và muối lắng xuống đáy cốc","en":"The water turns cloudy and the salt settles at the bottom","loi":{"vi":"Cách nghĩ này nhầm muối với cát không tan. Con nhớ xem thêm nước vào dung dịch muối thì muối dễ tan hơn hay lắng lại.","en":"This confuses salt with insoluble sand. Think whether adding more water makes dissolved salt settle."}}],
          {"vi":"Chỉ rót thêm nước lọc nên lượng muối trong cốc không đổi, không mất đi. Vì cùng lượng muối đó trải đều trong nhiều nước hơn nên nước bớt mặn hơn.","en":"Only clean water was added, so the amount of salt stays unchanged. Spreading the same salt through more water makes the water less salty."}),
        q("s5-mx-sep-tt9", "s5-mixtures", 1,
          {"vi":"Muốn tách riêng mạt sắt, cát và muối từ một bát hỗn hợp khô, Tú viết bốn bước như hình. Con kiểm tra lại, thấy thế nào?","en":"To separate iron filings, sand, and salt from a dry bowl, Tu wrote four steps shown in the diagram. Check it again. What do you find?"},
          {"vi":"Sai bước 4, vì muối đã tan thì lọt qua giấy lọc","en":"Wrong at step 4, because salt that has dissolved goes through the paper"},
          [{"vi":"Sai bước 1, vì nam châm hút cả hạt cát","en":"Wrong at step 1, because a magnet pulls sand too","loi":{"vi":"Nhận xét này nhầm vật bị nam châm hút. Con kiểm tra lại từng bước xem mỗi dụng cụ giữ lại hay tách được chất nào.","en":"This mistakes what a magnet attracts. Check each step to see which substance each tool can separate."}},
            {"vi":"Sai bước 2, vì cát cũng tan vào nước như muối","en":"Wrong at step 2, because sand dissolves in water like salt","loi":{"vi":"Nhận xét này nhầm tính tan của cát và muối. Con thử hình dung bát cát trộn muối khi đổ nước vào khuấy.","en":"This confuses how sand and salt behave in water. Picture stirring sand and salt in water."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con lần theo từng chất (mạt sắt, cát, muối) qua từng bước trong hình xem bước nào thật sự lấy riêng được chất đó.","en":"Follow each substance (iron, sand, salt) through every box to check whether each step really separates it."}}],
          {"vi":"Ba bước đầu hút sắt, hoà tan muối và lọc giữ cát đều đúng. Bước 4 sai vì muối đã tan lọt qua giấy lọc; phải phơi cho nước bay hơi mới lấy được muối.","en":"Steps 1 to 3 correctly pull iron, dissolve salt, and filter out sand. Step 4 is wrong because dissolved salt passes through filter paper; the water must evaporate in the sun."},
          {"loai":"day","o":[{"vi":"Dùng nam châm hút mạt sắt","en":"Use magnet to pull iron"},{"vi":"Hoà phần còn lại vào nước","en":"Mix the rest into water"},{"vi":"Lọc qua giấy giữ lại cát","en":"Filter to keep the sand"},{"vi":"Lọc lại nước muối lấy muối","en":"Filter salt water for salt"}],"alt":{"vi":"Chuỗi 4 ô ghi cách tách chất của Tú: ô 1 dùng nam châm hút mạt sắt; ô 2 hoà phần còn lại vào nước; ô 3 lọc qua giấy giữ lại cát; ô 4 lọc lại nước muối lấy muối.","en":"Four-box sequence of Tu's separation plan: box 1 use magnet to pull iron; box 2 mix the rest into water; box 3 filter to keep sand; box 4 filter salt water for salt."}}),
        q("s5-mx-sep-tt10", "s5-mixtures", 3,
          {"vi":"Rây lưới tách được sỏi to ra khỏi cát mịn. Nếu thay sỏi to bằng hạt muối nhỏ cỡ hạt cát rồi rây qua cùng chiếc rây đó, chuyện gì đổi theo?","en":"A sieve separates big pebbles from fine sand. If pebbles are replaced by salt grains the same size as sand and sifted through the same sieve, what changes?"},
          {"vi":"Cả cát lẫn muối đều lọt qua nên không tách được","en":"Both sand and salt fall through, staying mixed"},
          [{"vi":"Muối ở lại trên rây vì muối tan được trong nước","en":"Salt stays on the sieve because salt dissolves in water","loi":{"vi":"Cách nghĩ này trộn lẫn tính tan với cỡ hạt. Con so sánh cỡ lỗ rây với cỡ hạt cát và hạt muối khô.","en":"This mixes up dissolving with grain size. Compare the sieve hole size with dry sand and salt grains."}},
            {"vi":"Cát ở lại trên rây còn muối lọt xuống dưới","en":"Sand stays on the sieve while salt falls through","loi":{"vi":"Cách nghĩ này quên rằng chiếc rây vốn đã cho hạt cát lọt qua. Con đọc kĩ cỡ hạt muối so với hạt cát.","en":"This forgets sand already fell through this sieve. Check the size of the salt grains compared to sand."}},
            {"vi":"Vẫn tách được nếu rây thật nhiều lần","en":"They still separate if you sieve many times","loi":{"vi":"Rây thêm nhiều lần thì lỗ rây có nhỏ lại không?","en":"Do the sieve holes get smaller if you sieve again and again?"}}],
          {"vi":"Rây chỉ tách được hạt to hơn lỗ rây khỏi hạt nhỏ hơn lỗ rây. Vì hạt muối nhỏ bằng hạt cát nên cả hai cùng lọt qua lỗ rây, không tách riêng được.","en":"A sieve only separates grains larger than its holes from smaller ones. Since salt grains match sand in size, both fall through together."}),
        q("s5-mx-apply-tt9", "s5-mixtures", 0,
          {"vi":"Minh ghi lại ba bước làm muối từ nước biển trên ruộng muối như hình. Nhận xét nào đúng?","en":"Minh wrote three steps for making salt from seawater in a salt field, shown in the diagram. Which comment is right?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì ô càng sâu thì nước càng mau bay hơi","en":"Wrong at step 1, because deeper pans dry faster","loi":{"vi":"Nhận xét này hiểu ngược cách phơi nhanh khô. Con so sánh một vũng nước nông rộng với một xô nước sâu dưới nắng.","en":"This reverses what dries faster. Compare a wide shallow puddle with a deep bucket in the sun."}},
            {"vi":"Sai bước 2, vì phải lọc qua giấy mới lấy được muối","en":"Wrong at step 2, because only filter paper can collect the salt","loi":{"vi":"Nhận xét này tưởng giấy lọc giữ lại được chất đã tan. Con nhớ lại chuyện gì xảy ra khi đổ nước muối qua giấy lọc.","en":"This assumes filter paper traps dissolved salt. Recall what happens when salt water goes through filter paper."}},
            {"vi":"Sai bước 3, vì muối bay hơi hết cùng với nước","en":"Wrong at step 3, because salt evaporates along with the water","loi":{"vi":"Nhận xét này nghĩ muối bay đi theo hơi nước. Con nhớ lại đĩa nước muối sau vài ngày phơi nắng còn lại gì.","en":"This assumes salt rises into the air with water vapour. Recall what stays on a dish after sun-drying salt water."}}],
          {"vi":"Cả ba bước của Minh đều đúng: dẫn nước biển vào ô nông rộng rồi phơi dưới nắng gió giúp nước bay hơi nhanh, để lại hạt muối trên ruộng.","en":"All three of Minh's steps are right: spreading seawater in shallow pans under sun and wind speeds up evaporation, leaving salt behind."},
          {"loai":"day","o":[{"vi":"Dẫn nước biển vào ô nông","en":"Lead seawater to shallow pans"},{"vi":"Phơi dưới trời nắng có gió","en":"Dry under sun and wind"},{"vi":"Nước bay hơi, thu hạt muối","en":"Water evaporates, collect salt"}],"alt":{"vi":"Chuỗi 3 ô ghi cách làm muối của Minh: ô 1 dẫn nước biển vào ô nông; ô 2 phơi dưới trời nắng có gió; ô 3 nước bay hơi, thu hạt muối.","en":"Three-box sequence of Minh's salt making: box 1 lead seawater to shallow pans; box 2 dry under sun and wind; box 3 water evaporates, collect salt."}}),
        q("s5-mx-apply-tt10", "s5-mixtures", 2,
          {"vi":"Biểu đồ tranh ghi khối lượng đống phế liệu (giả sử). Nếu trộn thêm 8 kg bu-lông sắt rồi dùng nam châm lớn hút sạch, phần hút lên và phần còn lại đổi thế nào?","en":"The pictograph shows scrap metal masses (made-up data). If 8 kg of iron bolts are added and a large magnet pulls all it can, how do the pulled and remaining masses change?"},
          {"vi":"Phần hút lên tăng thành 20 kg, phần còn lại vẫn 24 kg","en":"Pulled mass rises to 20 kg; remaining stays 24 kg"},
          [{"vi":"Phần hút lên vẫn 12 kg, phần còn lại tăng thành 32 kg","en":"Pulled mass stays 12 kg; remaining rises to 32 kg","loi":{"vi":"Cách tính này để bu-lông sắt ở lại đống phế liệu. Con kiểm tra xem nam châm có hút vật bằng sắt hay không.","en":"This leaves the iron bolts behind. Check whether a magnet attracts iron objects."}},
            {"vi":"Cả phần hút lên lẫn phần còn lại đều tăng thêm 8 kg","en":"Both the pulled mass and remaining mass rise by 8 kg","loi":{"vi":"Cách tính này cộng 8 kg vào cả hai phần cùng lúc. Thử kiểm tra xem 8 kg bu-lông sắt đi về phía nào.","en":"This adds 8 kg to both groups at once. Check which group the 8 kg of iron bolts belongs to."}},
            {"vi":"Phần hút lên tăng thành 36 kg, phần còn lại còn 8 kg","en":"Pulled mass rises to 36 kg; remaining drops to 8 kg","loi":{"vi":"Cách tính này gộp cả lon nhôm vào phần nam châm hút. Con kiểm tra xem nam châm có hút nhôm và đồng không.","en":"This counts aluminium cans as magnetic. Check whether a magnet attracts aluminium or copper."}}],
          {"vi":"Ban đầu hút 12 kg thép; còn 16 + 8 = 24 kg nhôm, đồng. Thêm 8 kg bu-lông sắt bị hút nên phần hút là 12 + 8 = 20 kg, phần còn lại vẫn 24 kg.","en":"At first the magnet pulls 3 × 4 = 12 kg of steel nails, leaving 16 + 8 = 24 kg of aluminium and copper. Adding 8 kg of iron bolts raises the pulled mass to 12 + 8 = 20 kg, while 24 kg remains."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"kg phế liệu","en":"kg scrap"},"hang":[{"nhan":{"vi":"Đinh thép","en":"Steel nails"},"soHinh":3},{"nhan":{"vi":"Lon nhôm","en":"Aluminium"},"soHinh":4},{"nhan":{"vi":"Dây đồng","en":"Copper wire"},"soHinh":2}],"alt":{"vi":"Biểu đồ tranh, mỗi hình ứng với 4 kg phế liệu: Đinh thép 3 hình (12 kg), Lon nhôm 4 hình (16 kg), Dây đồng 2 hình (8 kg).","en":"Pictograph, each symbol is 4 kg of scrap: Steel nails 3 symbols (12 kg), Aluminium 4 symbols (16 kg), Copper wire 2 symbols (8 kg)."}})
      ]
    },
    {
      id: "khoahoc5-tl-hoa-con-nguoi", title: {"vi":"Khoa học 5 · Tìm chỗ nhầm, thử đổi: hoa, các tuổi của con người và an toàn","en":"Science 5 · Spot the slip, try a change: flowers, stages of life and staying safe"}, goal: GOAL,
      levels: [
        lv("s5-fl-parts", "Các bộ phận của hoa", "The parts of a flower"),
        lv("s5-fl-poll", "Từ thụ phấn đến quả và hạt", "From pollination to fruit and seeds"),
        lv("s5-ls-stages", "Các giai đoạn của đời người", "Stages of human life"),
        lv("s5-ls-care", "Chăm em bé và ông bà an toàn", "Caring safely for babies and grandparents"),
        lv("s5-bs-rule", "Cơ thể con là của con", "Your body belongs to you"),
        lv("s5-bs-tell", "Nói không và kể với người lớn tin cậy", "Saying no and telling a trusted adult")
      ],
      questions: [
        q("s5-fl-parts-tt9", "s5-flowers", 2,
          {"vi":"Yến lập bảng ghép ba bộ phận của bông hoa với nhiệm vụ của nó. Con đồng ý với nhận xét nào?","en":"Yen made a table matching three flower parts to their jobs. Which comment do you agree with?"},
          {"vi":"Sai dòng 2, vì noãn nằm trong bầu nhuỵ, không ở đầu nhuỵ","en":"Wrong in row 2, because ovules are inside the ovary, not the stigma"},
          [{"vi":"Sai dòng 1, vì bao phấn là nơi nhận phấn","en":"Wrong in row 1, because the anther is where pollen lands","loi":{"vi":"Nhận xét này đảo vai trò của nhị và nhuỵ. Con tự vẽ nhanh một bông hoa rồi ghi lại chức năng từng bộ phận.","en":"This swaps the jobs of stamen and pistil. Sketch a flower quickly and check each part's job."}},
            {"vi":"Sai dòng 3, vì cánh hoa mới lớn thành quả","en":"Wrong in row 3, because petals are what become the fruit","loi":{"vi":"Nhận xét này nhầm bộ phận lớn thành quả. Con nhớ xem khi quả non xuất hiện thì cánh hoa thường ra sao.","en":"This mistakes which part becomes fruit. Recall what usually happens to petals when young fruit grows."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con kiểm tra lại từng cặp bộ phận và nhiệm vụ trong bảng xem phần nào của nhuỵ nhận phấn, phần nào nằm dưới chứa noãn.","en":"Check each part-and-job pair in the table: which part of the pistil catches pollen and which holds ovules?"}}],
          {"vi":"Bao phấn tạo hạt phấn và bầu nhuỵ lớn thành quả đều đúng. Đầu nhuỵ làm nhiệm vụ nhận hạt phấn, còn noãn nằm bên trong bầu nhuỵ.","en":"The anther makes pollen and the ovary grows into fruit. The stigma receives pollen, whereas ovules are inside the ovary."},
          {"loai":"bang","cot":[{"vi":"Bộ phận","en":"Part"},{"vi":"Nhiệm vụ","en":"Job"}],"hang":[[{"vi":"Bao phấn","en":"Anther"},{"vi":"Tạo hạt phấn","en":"Makes pollen"}],[{"vi":"Đầu nhuỵ","en":"Stigma"},{"vi":"Chứa noãn","en":"Holds ovules"}],[{"vi":"Bầu nhuỵ","en":"Ovary"},{"vi":"Lớn thành quả","en":"Becomes fruit"}]],"alt":{"vi":"Bảng 2 cột, 3 dòng của Yến: dòng 1 bao phấn tạo hạt phấn; dòng 2 đầu nhuỵ chứa noãn; dòng 3 bầu nhuỵ lớn thành quả.","en":"Two-column, three-row table by Yen: row 1 anther makes pollen; row 2 stigma holds ovules; row 3 ovary becomes fruit."}}),
        q("s5-fl-parts-tt10", "s5-flowers", 0,
          {"vi":"Một bông hoa lưỡng tính trong vườn bị sâu cắn mất phần nhuỵ, còn các nhị hoa vẫn nguyên vẹn. Khả năng nào của bông hoa đó đổi theo, khả năng nào vẫn còn?","en":"A garden flower with both stamens and pistil has its pistil eaten by a caterpillar, while its stamens stay intact. What changes and what stays?"},
          {"vi":"Không tạo được quả hạt, nhưng vẫn tạo hạt phấn","en":"Cannot form fruit or seeds, yet still makes pollen"},
          [{"vi":"Mất khả năng tạo hạt phấn, nhưng vẫn lớn thành quả","en":"It loses pollen making, yet still grows into fruit","loi":{"vi":"Cách nghĩ này đảo ngược việc của nhị và nhuỵ. Con đối chiếu lại xem bộ phận nào còn nguyên, bộ phận nào đã mất.","en":"This swaps the jobs of stamens and pistil. Check which part is still intact and which part is gone."}},
            {"vi":"Vẫn tạo được quả bình thường nếu có ong mang phấn tới","en":"It still forms fruit normally if bees bring pollen","loi":{"vi":"Cách nghĩ này quên rằng quả và hạt lớn lên từ bầu nhuỵ và noãn. Không còn nhuỵ thì phấn ong mang tới đậu vào đâu?","en":"This forgets fruit and seeds grow from the ovary and ovules. Without a pistil, where could pollen land?"}},
            {"vi":"Mất cả khả năng tạo hạt phấn lẫn khả năng tạo quả","en":"It loses both pollen making and fruit making","loi":{"vi":"Cách nghĩ này bỏ qua các nhị hoa vẫn còn nguyên vẹn. Con nhớ lại nhị hoa đảm nhận việc gì.","en":"This overlooks the intact stamens. Recall what job the stamens do."}}],
          {"vi":"Bông hoa mất nhuỵ nên không còn đầu nhuỵ, bầu nhuỵ và noãn để tạo quả, hạt. Các nhị hoa vẫn còn nguyên nên bao phấn vẫn tạo ra hạt phấn.","en":"Without its pistil, the flower has no stigma, ovary, or ovules to form fruit or seeds. Its intact stamens still make pollen."}),
        q("s5-fl-poll-tt9", "s5-flowers", 3,
          {"vi":"Quân viết bốn bước từ lúc hoa thụ phấn tới khi thành quả và hạt như hình. Con kiểm tra lại, thấy thế nào?","en":"Quan wrote four steps from pollination to fruit and seed formation, shown in the diagram. Check it again. What do you find?"},
          {"vi":"Sai bước 1, vì hạt phấn phải rơi lên đầu nhuỵ","en":"Wrong at step 1, because pollen must land on the stigma"},
          [{"vi":"Sai bước 2, vì ống phấn mọc ngược lên bao phấn","en":"Wrong at step 2, because the pollen tube grows up to the anther","loi":{"vi":"Nhận xét này đảo chiều đường đi của ống phấn. Con theo dấu hạt phấn đi từ đâu tới đâu để gặp noãn.","en":"This reverses the pollen tube's path. Trace where pollen starts and where it must reach."}},
            {"vi":"Sai bước 3, vì thụ tinh diễn ra ở đầu nhuỵ","en":"Wrong at step 3, because fertilisation happens on the stigma","loi":{"vi":"Nhận xét này nhầm nơi thụ phấn với nơi thụ tinh. Con kiểm tra lại tế bào đực gặp tế bào trứng ở đâu.","en":"This confuses where pollination and fertilisation occur. Check where the male cell meets the egg cell."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con đọc chậm từng ô từ đầu đến cuối và kiểm tra xem mỗi bước xảy ra đúng ở bộ phận nào của hoa.","en":"Read each box slowly from start to finish and check which flower part each step happens on."}}],
          {"vi":"Hạt phấn rơi lên cánh hoa không tạo được ống phấn; hạt phấn phải bám lên đầu nhuỵ mới là thụ phấn. Các bước mọc ống phấn, thụ tinh trong noãn và tạo quả, hạt đều đúng.","en":"Pollen on petals cannot grow a pollen tube; pollination happens when pollen lands on the stigma. The pollen tube, fertilisation in the ovule, and fruit/seed steps are right."},
          {"loai":"day","o":[{"vi":"Hạt phấn rơi vào cánh hoa","en":"Pollen lands on petals"},{"vi":"Ống phấn mọc xuống tới noãn","en":"Pollen tube grows to ovule"},{"vi":"Thụ tinh diễn ra trong noãn","en":"Fertilisation happens in ovule"},{"vi":"Bầu thành quả, noãn thành hạt","en":"Ovary makes fruit, ovule seed"}],"alt":{"vi":"Chuỗi 4 ô của Quân: ô 1 hạt phấn rơi vào cánh hoa; ô 2 ống phấn mọc xuống tới noãn; ô 3 thụ tinh diễn ra trong noãn; ô 4 bầu thành quả, noãn thành hạt.","en":"Four-box sequence by Quan: box 1 pollen lands on petals; box 2 pollen tube grows to ovule; box 3 fertilisation happens in ovule; box 4 ovary makes fruit, ovule makes seed."}}),
        q("s5-fl-poll-tt10", "s5-flowers", 1,
          {"vi":"Biểu đồ ghi số hạt trong ba quả đậu cùng một cây (giả sử). Nếu ở bông hoa tạo ra Quả 2, số noãn được thụ tinh giảm đi 4, số hạt ở Quả 2 đổi thế nào?","en":"The chart shows seeds in three bean pods from one plant (made-up data). If 4 fewer ovules had been fertilised in the flower that made Pod 2, how would its number of seeds change?"},
          {"vi":"Giảm từ 10 hạt xuống còn 6 hạt","en":"Drops from 10 seeds down to 6 seeds"},
          [{"vi":"Vẫn giữ nguyên 10 hạt vì bầu nhuỵ không đổi","en":"Stays at 10 seeds as the ovary is unchanged","loi":{"vi":"Cách nghĩ này nhầm nơi tạo ra hạt. Con nhớ lại hạt phát triển từ bộ phận nào đã được thụ tinh.","en":"This mistakes which part turns into seeds. Recall which fertilised part develops into each seed."}},
            {"vi":"Giảm xuống còn 0 hạt vì hoa không thành quả","en":"Drops to 0 seeds as no pod can form","loi":{"vi":"Đề có nói cả bông hoa không thụ tinh được không? Những noãn còn lại sẽ thành gì?","en":"Does the question say nothing is fertilised? What do the other ovules become?"}},
            {"vi":"Giảm còn 4 hạt vì chỉ 4 noãn thụ tinh","en":"Drops to 4 seeds as only 4 ovules are fertilised","loi":{"vi":"Con đọc lại đề: số noãn giảm đi 4 hay giảm còn 4?","en":"Read again: does the number go down by 4 or down to 4?"}}],
          {"vi":"Mỗi noãn được thụ tinh lớn thành một hạt. Quả 2 đang có 10 hạt, bớt 4 noãn được thụ tinh thì còn 10 − 4 = 6 hạt.","en":"Each fertilised ovule becomes one seed. Pod 2 has 10 seeds, so with 4 fewer fertilised ovules it has 10 − 4 = 6 seeds."},
          {"loai":"cot","donVi":{"vi":"hạt","en":"seeds"},"vach":2,"cot":[{"nhan":{"vi":"Quả 1","en":"Pod 1"},"so":4},{"nhan":{"vi":"Quả 2","en":"Pod 2"},"so":10},{"nhan":{"vi":"Quả 3","en":"Pod 3"},"so":8}],"alt":{"vi":"Biểu đồ cột đơn vị hạt, mỗi vạch 2 hạt: Quả 1 có 4 hạt, Quả 2 có 10 hạt, Quả 3 có 8 hạt.","en":"Bar chart in seeds, scale 2 seeds: Pod 1 has 4 seeds, Pod 2 has 10 seeds, Pod 3 has 8 seeds."}}),
        q("s5-ls-stages-tt9", "s5-life-stages", 1,
          {"vi":"Hùng xếp bốn người trong xóm vào các giai đoạn phát triển của con người như bảng. Nhận xét nào đúng?","en":"Hung grouped four neighbours into human life stages in the table. Which comment is right?"},
          {"vi":"Sai dòng 1, vì 8 tuổi vẫn là tuổi ấu thơ","en":"Wrong in row 1, because age 8 is still childhood"},
          [{"vi":"Sai dòng 2, vì 15 tuổi đã là tuổi trưởng thành","en":"Wrong in row 2, because age 15 is already adulthood","loi":{"vi":"Nhận xét này đặt sai mốc bắt đầu tuổi trưởng thành. Con viết lại bốn khoảng tuổi theo thứ tự rồi đối chiếu từng dòng.","en":"This misplaces when adulthood starts. Write out the four age ranges in order and check every row."}},
            {"vi":"Sai dòng 3, vì 34 tuổi vẫn là vị thành niên","en":"Wrong in row 3, because age 34 is still adolescence","loi":{"vi":"Nhận xét này kéo dài quá mức khoảng tuổi vị thành niên. Con đối chiếu số tuổi ở từng dòng với mốc bốn giai đoạn.","en":"This stretches adolescence too far. Match each row's age against the four life-stage brackets."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con viết ra bốn khoảng tuổi (0–9, 10–19, 20–59, từ 60) rồi tự kiểm tra từng người trong bảng.","en":"Write out the four brackets (0–9, 10–19, 20–59, 60 and up) and check each person in the table."}}],
          {"vi":"Tuổi ấu thơ là 0–9 tuổi, nên bé Cúc 8 tuổi ở tuổi ấu thơ chứ chưa sang tuổi vị thành niên (10–19 tuổi). Hải 15 tuổi, cô Nga 34 tuổi và ông Tám 68 tuổi đều xếp đúng.","en":"Childhood is ages 0–9, so Cuc at 8 is in childhood, not adolescence (10–19). Hai (15), Ms Nga (34), and Mr Tam (68) are all grouped rightly."},
          {"loai":"bang","cot":[{"vi":"Người (tuổi)","en":"Person (age)"},{"vi":"Giai đoạn","en":"Life stage"}],"hang":[[{"vi":"Cúc (8)","en":"Cuc (8)"},{"vi":"Vị thành niên","en":"Adolescence"}],[{"vi":"Hải (15)","en":"Hai (15)"},{"vi":"Vị thành niên","en":"Adolescence"}],[{"vi":"Cô Nga (34)","en":"Ms Nga (34)"},{"vi":"Trưởng thành","en":"Adulthood"}],[{"vi":"Ông Tám (68)","en":"Mr Tam (68)"},{"vi":"Tuổi già","en":"Old age"}]],"alt":{"vi":"Bảng 2 cột, 4 dòng xếp giai đoạn đời người của Hùng: Cúc 8 tuổi ghi vị thành niên; Hải 15 tuổi ghi vị thành niên; Cô Nga 34 tuổi ghi trưởng thành; Ông Tám 68 tuổi ghi tuổi già.","en":"Two-column, four-row table by Hung: Cuc (8) adolescence; Hai (15) adolescence; Ms Nga (34) adulthood; Mr Tam (68) old age."}}),
        q("s5-ls-stages-tt10", "s5-life-stages", 3,
          {"vi":"Hiện nay, Phong 9 tuổi (tuổi ấu thơ) còn anh Long 14 tuổi (tuổi vị thành niên). Sau 2 năm nữa, giai đoạn phát triển của hai anh em đổi thế nào?","en":"Right now, Phong is 9 (childhood) and older brother Long is 14 (adolescence). In 2 years, how do their life stages change?"},
          {"vi":"Phong sang vị thành niên, anh Long vẫn vị thành niên","en":"Phong enters adolescence; Long stays there"},
          [{"vi":"Cả hai anh em đều sang giai đoạn mới sau 2 năm","en":"Both brothers enter a new stage in 2 years","loi":{"vi":"Cách nghĩ này không tính tuổi mới của từng người. Con cộng thêm 2 vào tuổi của Phong và anh Long rồi đối chiếu mốc 10–19 tuổi.","en":"This skips adding 2 to each age. Add 2 to both Phong's and Long's ages and check the 10–19 bracket."}},
            {"vi":"Cả hai anh em đều giữ nguyên giai đoạn như hiện nay","en":"Both brothers stay in their current stages","loi":{"vi":"Cách nghĩ này quên kiểm tra xem ai vừa vượt qua mốc 9 tuổi. Thử tính 9 + 2 và xem thuộc giai đoạn nào.","en":"This forgets to check who just passed age 9. Calculate 9 + 2 and check which stage it falls in."}},
            {"vi":"Phong vẫn tuổi ấu thơ, anh Long sang tuổi trưởng thành","en":"Phong stays in childhood; Long enters adulthood","loi":{"vi":"Cách tính này nhầm cả hai mốc tuổi. Con cộng 2 cho từng bạn rồi so với hai mốc 10 tuổi và 20 tuổi.","en":"This misplaces both age boundaries. Add 2 to each age and compare with ages 10 and 20."}}],
          {"vi":"Sau 2 năm, Phong 9 + 2 = 11 tuổi nên sang tuổi vị thành niên (10–19 tuổi). Anh Long 14 + 2 = 16 tuổi nên vẫn ở trong giai đoạn tuổi vị thành niên.","en":"In 2 years, Phong is 9 + 2 = 11 and enters adolescence (10–19). Long is 14 + 2 = 16 and stays in adolescence."}),
        q("s5-ls-care-tt9", "s5-life-stages", 0,
          {"vi":"Bà nội 74 tuổi nghe hơi kém. Bảng ghi việc Đức làm buổi tối để chăm bà. Bài làm này đúng hay sai ở đâu?","en":"Grandma is 74 and does not hear well. The table shows what Duc does in the evening to care for Grandma. Is this right, or where does it go wrong?"},
          {"vi":"Sai dòng 3, vì nên lại gần, nói chậm và rõ","en":"Wrong in row 3, because it is better to come close and speak clearly"},
          [{"vi":"Sai dòng 1, vì bật đèn chỉ làm bà khó ngủ","en":"Wrong in row 1, because lights only make it hard to sleep","loi":{"vi":"Nhận xét này quên nguy cơ vấp ngã khi lối đi tối. Mắt người cao tuổi nhìn trong tối thế nào?","en":"This forgets the risk of tripping in the dark. How well do older eyes see in the dark?"}},
            {"vi":"Sai dòng 2, vì sàn ướt cứ để tự khô là được","en":"Wrong in row 2, because a wet floor can just dry by itself","loi":{"vi":"Trong lúc chờ sàn tự khô, bà đi qua thì có thể gặp chuyện gì?","en":"While the floor dries by itself, what could happen if Grandma walks past?"}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con tưởng tượng cảm giác và sự an toàn của bà ở từng bước để tự kiểm tra xem có việc nào chưa phù hợp không.","en":"Picture Grandma's safety and comfort at each step to check if any step is unsuitable."}}],
          {"vi":"Bật đèn sáng dọc hành lang và lau khô sàn ướt giúp bà tránh trượt ngã là đúng. Khi bà nghe kém, không nên đứng xa gọi to mà cần lại gần nói chậm, rõ và lễ phép.","en":"Lighting the hallway and drying wet floors prevent falls. When someone has reduced hearing, walk closer and speak slowly and clearly instead of shouting from afar."},
          {"loai":"bang","cot":[{"vi":"Tình huống","en":"Situation"},{"vi":"Đức làm","en":"Duc does"}],"hang":[[{"vi":"Lối đi tối","en":"Dark hallway"},{"vi":"Bật đèn","en":"Lights on"}],[{"vi":"Sàn bị ướt","en":"Wet floor"},{"vi":"Lau khô","en":"Wipes it dry"}],[{"vi":"Bà nghe kém","en":"Poor hearing"},{"vi":"Đứng xa hét to","en":"Shouts afar"}]],"alt":{"vi":"Bảng: Lối đi tối – Bật đèn; Sàn bị ướt – Lau khô; Bà nghe kém – Đứng xa hét to.","en":"Table: Dark hallway – Lights on; Wet floor – Wipes it dry; Poor hearing – Shouts afar."}}),
        q("s5-ls-care-tt10", "s5-life-stages", 2,
          {"vi":"Bình 10 tuổi đang chơi bộ lắp ráp có nhiều mảnh nhỏ trên thảm. Nếu em họ 2 tuổi sang chơi cùng phòng, việc nào cần đổi ngay?","en":"Binh (age 10) is playing with a building set of tiny pieces on a rug. If a 2-year-old cousin comes into the room, what must change right away?"},
          {"vi":"Cất hết mảnh nhỏ lên cao, ngoài tầm tay của em 2 tuổi","en":"Put all small pieces up high, out of the toddler’s reach"},
          [{"vi":"Để nguyên trên thảm vì em 2 tuổi đã mọc răng sữa","en":"Leave them on the rug as a 2-year-old has milk teeth","loi":{"vi":"Cách nghĩ này tưởng có răng là không bị hóc. Con nhớ lại thói quen khám phá đồ vật của em bé dưới 3 tuổi.","en":"This assumes having teeth prevents choking. Recall how toddlers under 3 explore small objects."}},
            {"vi":"Chỉ cần dặn em 2 tuổi không ngậm đồ là chơi chung được","en":"Just tell the toddler not to mouth pieces and play together","loi":{"vi":"Cách nghĩ này tin rằng lời dặn đủ giữ an toàn cho em 2 tuổi. Con nhớ cách giữ an toàn thật sự với đồ chơi mảnh nhỏ.","en":"This relies only on a warning for a 2-year-old. Recall the real safety rule for tiny toy parts."}},
            {"vi":"Chỉ cất những mảnh cứng, còn mảnh nhựa nhỏ thì để lại","en":"Put hard pieces away but leave small plastic ones out","loi":{"vi":"Cách nghĩ này quên rằng vật nhỏ bằng chất liệu gì cũng có thể mắc vào đường thở. Con kiểm tra quy tắc với đồ nhỏ.","en":"This forgets any small piece can block an airway. Check the safety rule for small objects."}}],
          {"vi":"Em 2 tuổi hay cho đồ vật vào miệng nên mảnh lắp ráp nhỏ rất dễ gây hóc. Khi em sang phòng, cần cất bộ mảnh nhỏ lên cao, ngoài tầm tay em.","en":"Two-year-olds put objects in their mouths, so tiny pieces are a choking hazard. Put the small-piece set high out of reach right away."}),
        q("s5-bs-rule-tt9", "s5-body-safety", 2,
          {"vi":"Một người quen xin chụp ảnh làm An thấy ngại và dặn giấu bố mẹ. An ghi ba việc cần làm như hình. Nhận xét nào đúng?","en":"Someone An knows asks to take a photo that makes An uncomfortable and says not to tell parents. An wrote three steps in the diagram. Which comment is right?"},
          {"vi":"Sai bước 2, vì cần rời đi và kể người lớn tin cậy","en":"Wrong at step 2, because An should leave and tell a trusted adult"},
          [{"vi":"Sai bước 1, vì không nên nói Không với người quen","en":"Wrong at step 1, because you should not say No to people you know","loi":{"vi":"Nhận xét này quên rằng cơ thể và cảm giác an toàn thuộc về con. Con tự hỏi con có quyền từ chối với bất kì ai không.","en":"This forgets your body and safety belong to you. Ask whether you have the right to refuse anyone."}},
            {"vi":"Sai bước 3, vì người quen thì gặp riêng vẫn an toàn","en":"Wrong at step 3, because meeting someone you know alone is safe","loi":{"vi":"Nhận xét này tưởng người quen lúc nào cũng an toàn. Con rà lại cả ba bước theo quy tắc tự bảo vệ.","en":"This assumes people you know are always safe. Check all three steps against the safety rules."}},
            {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong","loi":{"vi":"Con đối chiếu từng bước với ba việc quan trọng khi thấy bất an: nói Không, rời đi và kể với ai.","en":"Compare each step with the three key actions when uneasy: say No, leave, and tell a trusted adult."}}],
          {"vi":"Nói Không rõ ràng và tránh gặp riêng là đúng. Bước 2 sai vì lời dặn giấu bố mẹ khiến con thấy ngại là bí mật xấu; cần rời đi và kể ngay cho người lớn tin cậy.","en":"Saying No clearly and avoiding being alone are right. Step 2 is wrong because a secret that makes you uneasy is a bad secret; leave and tell a trusted adult."},
          {"loai":"day","o":[{"vi":"Nói Không thật rõ ràng","en":"Say No clearly"},{"vi":"Giữ kín vì đã quen biết","en":"Keep quiet as they are known"},{"vi":"Lần sau tránh gặp riêng","en":"Avoid meeting alone next time"}],"alt":{"vi":"Chuỗi 3 ô ghi cách xử lí của An: ô 1 nói Không thật rõ ràng; ô 2 giữ kín vì đã quen biết; ô 3 lần sau tránh gặp riêng.","en":"Three-box sequence of An's plan: box 1 say No clearly; box 2 keep quiet as they are known; box 3 avoid meeting alone next time."}}),
        q("s5-bs-rule-tt10", "s5-body-safety", 0,
          {"vi":"Nếu người lạ tặng quà rồi dặn giấu bố mẹ khiến con thấy lo, con phải từ chối và kể ngay. Nếu đổi thành người quen lâu năm làm y như vậy, việc nào vẫn không đổi?","en":"If a stranger gives a gift and says to hide it from parents, making you worried, you refuse and tell right away. If a long-known person does the same, what stays unchanged?"},
          {"vi":"Vẫn từ chối, rời đi và kể người lớn tin cậy","en":"Still refuse, leave right away, and tell an adult"},
          [{"vi":"Giữ bí mật giúp vì đó là người quen lâu năm","en":"Keep the secret because you have known them for years","loi":{"vi":"Cách nghĩ này đánh đồng người quen với an toàn. Con tự hỏi bí mật làm con thấy lo thuộc loại bí mật nào.","en":"This assumes anyone you know is safe. Ask what kind of secret makes you feel worried."}},
            {"vi":"Nhận quà rồi chờ vài ngày mới kể cho bố mẹ","en":"Take the gift and wait a few days before telling parents","loi":{"vi":"Cách nghĩ này trì hoãn việc nhờ giúp khi đã có dấu hiệu bất an. Con nhớ lại cách ứng phó ngay khi thấy lo.","en":"This delays getting help when you already feel worried. Recall how to respond right away."}},
            {"vi":"Chỉ cần từ chối nhận quà, không cần kể với ai","en":"Only refuse the gift, with no need to tell anyone","loi":{"vi":"Cách nghĩ này mới làm một nửa việc tự bảo vệ. Con nhớ xem bước sau khi từ chối và rời đi là gì.","en":"This does only half of staying safe. Recall the step that comes after refusing and leaving."}}],
          {"vi":"Dù là người lạ hay người quen lâu năm, lời dặn giấu bố mẹ khiến con lo đều là bí mật xấu. Con vẫn luôn từ chối, rời đi và kể ngay cho người lớn tin cậy.","en":"Whether a stranger or someone known for years, a request to hide something that makes you worried is a bad secret. Always refuse, leave, and tell a trusted adult."}),
        q("s5-bs-tell-tt9", "s5-body-safety", 3,
          {"vi":"Nhận được tin nhắn lạ trên mạng làm mình lo lắng, Linh xử lí theo ba bước trong hình. Bài làm này đúng hay sai ở đâu?","en":"After getting a strange online message that caused worry, Linh followed the three steps in the diagram. Is this right, or where does it go wrong?"},
          {"vi":"Đúng, không có chỗ nào sai","en":"Right, nothing is wrong"},
          [{"vi":"Sai bước 1, vì phải nhắn lại hỏi cho rõ đã","en":"Wrong at step 1, because Linh should reply and ask first","loi":{"vi":"Nhận xét này khuyên tiếp tục trò chuyện với người gửi tin làm mình lo. Con tự hỏi trả lời lại có giúp con an toàn hơn không.","en":"This suggests replying to someone causing worry. Ask whether replying makes you any safer."}},
            {"vi":"Sai bước 2, vì nên xoá ngay tin nhắn cho đỡ lo","en":"Wrong at step 2, because the message should be deleted at once","loi":{"vi":"Nhận xét này làm mất thông tin cần đưa người lớn xem. Con thử nghĩ bố mẹ cần gì để hiểu rõ chuyện và bảo vệ con.","en":"This removes information adults need to see. Think what parents need to understand and protect you."}},
            {"vi":"Sai bước 3, vì trẻ em không được tự gọi 111","en":"Wrong at step 3, because children may not call 111 themselves","loi":{"vi":"Nhận xét này nhầm quy định của tổng đài bảo vệ trẻ em 111. Con nhớ lại trẻ em có tự gọi 111 miễn phí được không.","en":"This mistakes how helpline 111 works. Recall whether children can call 111 free at any time."}}],
          {"vi":"Cả ba bước của Linh đều đúng: không trả lời, giữ nguyên tin nhắn lạ để đưa bố mẹ xem, và có thể gọi tổng đài 111 miễn phí 24/7 khi cần giúp.","en":"All three steps are right: do not reply, keep the message to show parents or a trusted adult, and call the free 24/7 helpline 111 whenever support is needed."},
          {"loai":"day","o":[{"vi":"Không trả lời tin nhắn lạ","en":"Do not reply to strange message"},{"vi":"Giữ nguyên tin nhắn lạ đó","en":"Keep that strange message"},{"vi":"Đưa bố mẹ xem hoặc gọi 111","en":"Show parents or call 111"}],"alt":{"vi":"Chuỗi 3 ô ghi cách xử lí của Linh: ô 1 không trả lời tin nhắn lạ; ô 2 giữ nguyên tin nhắn lạ đó; ô 3 đưa bố mẹ xem hoặc gọi 111.","en":"Three-box sequence of Linh's steps: box 1 do not reply to strange message; box 2 keep that strange message; box 3 show parents or call 111."}}),
        q("s5-bs-tell-tt10", "s5-body-safety", 1,
          {"vi":"Khi thấy không an toàn, con nên nói Không và rời đi. Nếu lúc đó con sợ quá nên đứng im chưa kịp nói Không, điều nào vẫn đúng?","en":"When feeling unsafe, you should say No and leave. If you feel too scared and freeze without saying No, what is still true?"},
          {"vi":"Vẫn không phải lỗi con; kể người lớn hoặc gọi 111","en":"Still not your fault; tell a trusted adult or 111"},
          [{"vi":"Không cần kể nữa vì chuyện đã qua rồi","en":"No need to tell, because it is over now","loi":{"vi":"Chuyện qua rồi mà con vẫn thấy lo thì ai có thể giúp con?","en":"If it is over but you still feel worried, who could help you?"}},
            {"vi":"Chỉ được kể lại nếu con đã kịp nói Không thật to","en":"You can only tell if you managed to shout No","loi":{"vi":"Cách nghĩ này đặt ra điều kiện sai để được giúp đỡ. Con tự hỏi người lớn tin cậy có luôn sẵn sàng lắng nghe con không.","en":"This adds a false condition for getting help. Ask whether trusted adults are always ready to listen."}},
            {"vi":"Đợi qua chuyện vài tuần rồi mới gọi tổng đài 111","en":"Wait a few weeks before calling helpline 111","loi":{"vi":"Cách nghĩ này trì hoãn việc tìm sự bảo vệ. Con nhớ lại khi cần giúp đỡ thì nên kể và gọi hỗ trợ lúc nào.","en":"This delays getting protection. Recall when you should tell a trusted adult or call for help."}}],
          {"vi":"Sợ quá nên đứng im không bao giờ là lỗi của con. Con vẫn luôn có quyền được bảo vệ, cần kể ngay cho người lớn tin cậy hoặc gọi tổng đài 111 (miễn phí 24/7).","en":"Freezing from fear is never your fault. You always have the right to be protected; tell a trusted adult right away or call the free 24/7 helpline 111."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5TimLoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);

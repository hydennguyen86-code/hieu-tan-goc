/* Bộ luyện Khoa học 5 tìm chỗ nhầm và đổi một dữ kiện, phần 3: 8 kĩ năng, mỗi kĩ năng 4 câu (tt5, tt7: bài làm của bạn đúng chưa, nhầm ở đâu; tt6, tt8: đổi một điều thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude đọc và làm lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khoahoc5-tim-loi-3.test.js.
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
    var x = { id: id, type: 'mcq', kind: /-tt[57]$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.khoahoc5TimLoi3Drills = [
    {
      id: "khoahoc5-tl-cay-con", title: {"vi":"Khoa học 5 · Tìm chỗ nhầm, thử đổi: hạt và cây con","en":"Science 5 · Spot the slip, try a change: seeds and new plants"}, goal: GOAL,
      levels: [
        lv("s5-np-seed", "Hạt nảy mầm và hạt sinh ra từ hoa", "Seeds that sprout and where they come from"),
        lv("s5-np-parts", "Cây con từ thân, củ, lá", "New plants from stems, bulbs and leaves")
      ],
      questions: [
        q("s5-np-seed-tt5", "s5-new-plants", 0,
          {"vi":"An có một hũ hạt lạc khô, đậy kín, để trên kệ bếp ấm. An nghĩ như sơ đồ. An làm đúng hết chưa, hay sai ở đâu?","en":"An has a closed jar of dry peanuts on a warm kitchen shelf. An thinks as the chart shows. Is it all correct, or where does An go wrong?"},
          {"vi":"Sai bước 1, vì hạt khô còn thiếu nước","en":"Wrong at step 1, because dry seeds still lack water"},
          [{"vi":"Sai bước 2, vì lá phải mọc ra trước rễ","en":"Wrong at step 2, because leaves must come out before roots","loi":{"vi":"Con nhớ lại hạt đậu trên bông ẩm: thứ gì nhú ra đầu tiên?","en":"Think of a bean on damp cotton wool. What pokes out first?"}},
            {"vi":"Sai bước 3, vì gieo chậm một ngày là hạt hỏng","en":"Wrong at step 3, because one day late and the seeds are spoiled","loi":{"vi":"Vì sao người ta cất được hạt giống từ vụ này sang vụ sau?","en":"How can people keep seeds from one season to the next?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con kể đủ những thứ hạt cần để nảy mầm rồi tìm trong hũ.","en":"List all that a seed needs to sprout, then look for each in the jar."}}],
          {"vi":"Hạt cần đủ nước, không khí và độ ấm. Trong hũ ấm nhưng khô nên hạt chưa nảy mầm, nhờ vậy mới cất được lâu.","en":"A seed needs water, air and warmth. The jar is warm but dry, so the seeds do not sprout, and that is why they keep well."},
          {"loai":"day","o":[{"vi":"Chỗ ấm là đủ để nảy mầm","en":"Warmth is enough to sprout"},{"vi":"Vài ngày nữa rễ sẽ nhú ra","en":"Roots will show in days"},{"vi":"Phải đem gieo ngay","en":"They must be sown at once"}],"alt":{"vi":"Dãy 3 bước: Chỗ ấm là đủ để nảy mầm; Vài ngày nữa rễ sẽ nhú ra; Phải đem gieo ngay.","en":"Three steps: Warmth is enough to sprout; Roots will show in days; They must be sown at once."}}),
        q("s5-np-seed-tt6", "s5-new-plants", 1,
          {"vi":"Cờ ngô trên ngọn có hạt phấn, gió đưa phấn xuống râu của bắp. Quanh ruộng không có ngô nào khác. Nếu cắt hết cờ trước khi có phấn thì ruộng ngô thế nào?","en":"The tassel at the top of a maize plant holds pollen, and wind carries it down to the silks of the cobs. There is no other maize nearby. If all tassels are cut before they make pollen, what happens?"},
          {"vi":"Có bắp, nhưng gần như không có hạt","en":"Cobs grow, but with almost no kernels"},
          [{"vi":"Có bắp, vẫn đầy hạt như mọi năm","en":"Cobs grow, as full as every year","loi":{"vi":"Râu ngô nhận được phấn từ đâu khi không còn cờ?","en":"Without tassels, where would the silks get pollen?"}},
            {"vi":"Có bắp đầy hạt, nhưng hạt nhỏ hơn","en":"Cobs are full, but kernels are smaller","loi":{"vi":"Thiếu phấn thì hạt nhỏ đi hay không tạo thành hạt?","en":"Without pollen, are kernels smaller or not made at all?"}},
            {"vi":"Cây không mọc ra bắp non nào","en":"The plants grow no young cobs at all","loi":{"vi":"Bắp non mọc ra trước hay sau khi được nhận phấn?","en":"Does a young cob grow before or after it receives pollen?"}}],
          {"vi":"Bắp non vẫn mọc, nhưng râu không nhận được phấn nên không thụ tinh, vì thế gần như không có hạt.","en":"Young cobs still grow, but the silks receive no pollen. Nothing is fertilised, so almost no kernels form."}),
        q("s5-np-seed-tt7", "s5-new-plants", 2,
          {"vi":"Lan muốn biết hạt đậu có cần ánh sáng để nảy mầm không. Lan làm như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Lan wants to know if beans need light to sprout. Lan does what the chart shows. Check each step: is this work right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì cả hai cốc phải để chỗ sáng","en":"Wrong at step 1, because both cups should be in the light","loi":{"vi":"Nếu hai cốc đều sáng thì so được điều gì?","en":"If both cups were in the light, what could be compared?"}},
            {"vi":"Sai bước 2, vì cốc trong hộp phải tưới nhiều hơn","en":"Wrong at step 2, because the cup in the box needs more water","loi":{"vi":"Tưới khác nhau thì biết kết quả do ánh sáng hay do nước?","en":"With different water, would the result come from light or water?"}},
            {"vi":"Sai bước 3, vì nảy mầm được là cây lớn không cần sáng","en":"Wrong at step 3, because then the big plant needs no light either","loi":{"vi":"Câu hỏi của Lan là về hạt lúc nảy mầm hay cây lúc đã có lá?","en":"Is Lan asking about a sprouting seed or a plant with leaves?"}}],
          {"vi":"Hai cốc chỉ khác nhau về ánh sáng nên so được. Cả hai cùng nảy mầm, vậy hạt đậu nảy mầm không cần sáng. Có lá rồi thì cây mới cần sáng để lớn.","en":"The cups differ only in light, so the test is fair. Both sprout, so beans do not need light to sprout. Once they have leaves, plants need light to grow."},
          {"loai":"day","o":[{"vi":"Cốc A chỗ sáng, B hộp tối","en":"Cup A in light, B in a dark box"},{"vi":"Ẩm, ấm và số hạt như nhau","en":"Same water, warmth and beans"},{"vi":"Đều nảy mầm: không cần sáng","en":"Both sprout: no light needed"}],"alt":{"vi":"Dãy 3 bước: Cốc A chỗ sáng, B hộp tối; Ẩm, ấm và số hạt như nhau; Đều nảy mầm: không cần sáng.","en":"Three steps: Cup A in light, B in a dark box; Same water, warmth and beans; Both sprout: no light needed."}}),
        q("s5-np-seed-tt8", "s5-new-plants", 3,
          {"vi":"Hạt đậu khô cất nửa năm, gặp nước vẫn nảy mầm. Nếu hạt đã nhú rễ mà để khô héo hẳn mấy ngày rồi mới tưới lại thì sao?","en":"A dry bean kept for half a year still sprouts when it gets water. If a bean has already grown a root and is then left to dry up for days before being watered again, what happens?"},
          {"vi":"Khó mọc tiếp thành cây","en":"It can hardly grow into a plant"},
          [{"vi":"Mọc tiếp như chưa có chuyện gì","en":"It grows on as if nothing happened","loi":{"vi":"Rễ non mỏng và mềm. Khô héo hẳn thì rễ còn hút nước được không?","en":"A young root is thin and soft. Once dried up, can it still take in water?"}},
            {"vi":"Trở lại thành hạt khô, chờ được nửa năm","en":"It is a dry seed again and can wait","loi":{"vi":"Cái rễ đã mọc ra có rút vào trong vỏ được không?","en":"Can the root go back inside the seed coat?"}},
            {"vi":"Mọc nhanh hơn nhờ có sẵn rễ","en":"It grows faster, as it has a root","loi":{"vi":"Rễ còn sống mới giúp cây. Lúc này rễ thế nào?","en":"Only a living root helps. How is the root now?"}}],
          {"vi":"Hạt khô chưa nảy mầm thì chờ được lâu. Đã nảy mầm thì rễ non cần nước liên tục, khô héo là chết. Vì thế gieo xong phải giữ đất ẩm.","en":"A dry seed that has not sprouted can wait. Once it sprouts, the young root needs water all the time and dies if it dries up. So keep the soil damp after sowing."}),
        q("s5-np-parts-tt5", "s5-new-plants", 1,
          {"vi":"Chi muốn trồng thêm rau húng từ bụi húng sẵn có. Chi nghĩ như sơ đồ. Theo con, bài của Chi thế nào?","en":"Chi wants to grow more mint from a mint plant. Chi thinks as the chart shows. What do you think of Chi’s work?"},
          {"vi":"Sai bước 2, vì rễ mới mọc được từ thân","en":"Wrong at step 2, because new roots can grow from the stem"},
          [{"vi":"Sai bước 1, vì chỉ cần cắt một chiếc lá","en":"Wrong at step 1, because one single leaf is enough","loi":{"vi":"Chồi mới của cây húng mọc ra ở chỗ nào trên thân?","en":"Where on the stem do new mint shoots come out?"}},
            {"vi":"Sai bước 3, vì cây húng không bao giờ có hoa","en":"Wrong at step 3, because mint never has flowers","loi":{"vi":"Con thử tìm một bụi húng để lâu không cắt. Trên ngọn có gì?","en":"Look at mint that has not been cut for a long time. What is at the top?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Mía và sắn được trồng bằng gì? Con so với cách Chi nghĩ.","en":"What do people plant to grow sugar cane? Compare that with what Chi thinks."}}],
          {"vi":"Nhiều cây mọc cây con từ thân mà không cần hoa hay hạt. Cắm đoạn thân húng có mắt lá vào đất ẩm, rễ sẽ mọc ra.","en":"Many plants make new plants from a stem, with no flower or seed. Put a piece of mint stem with leaf nodes in damp soil and roots will grow."},
          {"loai":"day","o":[{"vi":"Cắt đoạn thân có mắt lá","en":"Cut a stem with leaf nodes"},{"vi":"Thân không có hạt, không mọc","en":"No seeds, so it cannot grow"},{"vi":"Phải chờ húng ra hoa","en":"Wait for the mint to flower"}],"alt":{"vi":"Dãy 3 bước: Cắt đoạn thân có mắt lá; Thân không có hạt, không mọc; Phải chờ húng ra hoa.","en":"Three steps: Cut a stem with leaf nodes; No seeds, so it cannot grow; Wait for the mint to flower."}}),
        q("s5-np-parts-tt6", "s5-new-plants", 2,
          {"vi":"Tép tỏi mọc rễ từ phần đế cứng ở dưới, mọc lá từ đầu nhọn ở trên. Nếu cắt bỏ hết phần đế rồi mới trồng thì sao?","en":"A garlic clove grows roots from the hard base at the bottom and leaves from the pointed top. If the whole base is cut off before planting, what happens?"},
          {"vi":"Rất khó mọc rễ, cây không lớn được","en":"Roots hardly grow, so it cannot get big"},
          [{"vi":"Rễ mọc từ đầu nhọn, cây vẫn lớn","en":"Roots grow from the top, and it gets big","loi":{"vi":"Đề nói đầu nhọn mọc ra phần nào của cây?","en":"Which part does the question say grows from the pointed top?"}},
            {"vi":"Rễ mọc như cũ, vì còn cả tép tỏi","en":"Roots grow as before from the rest","loi":{"vi":"Phần còn lại có chứa chỗ mọc rễ không?","en":"Does the rest have the place where roots grow?"}},
            {"vi":"Rễ mọc nhanh hơn, vì đất chạm vết cắt","en":"Roots grow faster from the cut","loi":{"vi":"Vết cắt có phải là chỗ mọc rễ của tép tỏi không?","en":"Is the cut the place where garlic grows roots?"}}],
          {"vi":"Không phải chỗ nào trên củ cũng mọc được rễ. Mất phần đế thì tép tỏi mất chỗ mọc rễ, chỉ sống nhờ chất dự trữ một thời gian.","en":"Roots do not grow from just any part. Without its base, the clove has lost the place for roots and lives only for a while on its stored food."}),
        q("s5-np-parts-tt7", "s5-new-plants", 3,
          {"vi":"Cây dâu tây mẹ có một nhánh thân bò. Cây con ở đầu nhánh đã có nhiều rễ trong đất và nhiều lá. Dũng nghĩ như sơ đồ. Nhận xét nào về bài của Dũng là đúng?","en":"A strawberry plant has a creeping stem. The young plant at its end has many roots in the soil and many leaves. Dung thinks as the chart shows. Which comment on Dung’s work is right?"},
          {"vi":"Sai bước 3, vì cây con đã có rễ và lá riêng","en":"Wrong at step 3, because the young plant has its own roots and leaves"},
          [{"vi":"Sai bước 1, vì nhánh bò trên đất là rễ cây","en":"Wrong at step 1, because the part creeping on the ground is a root","loi":{"vi":"Trên nhánh ấy có mắt và lá nhỏ. Rễ cây có lá không?","en":"It has nodes and tiny leaves. Do roots have leaves?"}},
            {"vi":"Sai bước 2, vì cây con phải mọc từ quả dâu","en":"Wrong at step 2, because the young plant must come from a berry","loi":{"vi":"Đề nói cây con nằm ở đâu?","en":"Where does the question say the young plant is?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Rễ và lá giúp cây làm gì? Con xem cây con có những bộ phận nào rồi.","en":"What do roots and leaves do for a plant? Check which parts the young plant has."}}],
          {"vi":"Lúc đầu cây con nhờ cây mẹ. Khi đã có đủ rễ hút nước và lá, cây con tự sống được, nên người ta cắt ra đem trồng chỗ khác.","en":"At first the young plant depends on its parent. Once it has roots to take in water and enough leaves, it can live alone, so people cut it off and plant it elsewhere."},
          {"loai":"day","o":[{"vi":"Dâu tây có thân bò trên đất","en":"It has a creeping stem"},{"vi":"Mắt thân mọc ra cây con","en":"A node grew a new plant"},{"vi":"Cắt nhánh thì cây con chết","en":"Cut the stem and it dies"}],"alt":{"vi":"Dãy 3 bước: Dâu tây có thân bò trên đất; Mắt thân mọc ra cây con; Cắt nhánh thì cây con chết.","en":"Three steps: It has a creeping stem; A node grew a new plant; Cut the stem and it dies."}}),
        q("s5-np-parts-tt8", "s5-new-plants", 0,
          {"vi":"Lá sen đá mọng nước đặt trên đất hơi ẩm, thoáng thì mọc ra cây con. Nếu ngày nào cũng tưới cho đất sũng nước thì sao?","en":"A thick, juicy succulent leaf on slightly damp, airy soil grows a baby plant. If the soil is kept soaking wet every day, what happens?"},
          {"vi":"Lá dễ thối, khó ra cây con","en":"The leaf may rot and grow nothing"},
          [{"vi":"Cây con mọc nhanh hơn","en":"The baby plant grows faster","loi":{"vi":"Trong lá đã có sẵn nhiều nước. Đất sũng thì còn chỗ cho không khí không?","en":"The leaf already holds plenty of water. Is there room for air in soaked soil?"}},
            {"vi":"Cây con vẫn mọc như cũ","en":"The baby plant grows just the same","loi":{"vi":"Đề nói đất lúc đầu thế nào? Bây giờ điều gì đã khác?","en":"How was the soil at first? What is different now?"}},
            {"vi":"Lá mọc thêm nhiều lá khác","en":"The leaf grows many more leaves","loi":{"vi":"Cây con mới mọc ra lá. Muốn có cây con thì cần gì trước?","en":"New leaves come from the baby plant. What does that need first?"}}],
          {"vi":"Đất sũng nước thì thiếu không khí, lá mọng nước dễ thối. Trồng cây cần đủ nước, không phải càng nhiều càng tốt.","en":"Soaked soil has little air, and a juicy leaf rots easily. Plants need enough water, not as much as possible."})
      ]
    },
    {
      id: "khoahoc5-tl-con-non", title: {"vi":"Khoa học 5 · Tìm chỗ nhầm, thử đổi: động vật đẻ trứng, đẻ con","en":"Science 5 · Spot the slip, try a change: animals and their young"}, goal: GOAL,
      levels: [
        lv("s5-ay-classify", "Đẻ trứng hay đẻ con", "Laying eggs or giving birth"),
        lv("s5-ay-care", "Con non lớn lên và cách ứng xử", "Young animals and how to act")
      ],
      questions: [
        q("s5-ay-classify-tt5", "s5-animal-young", 2,
          {"vi":"Hà muốn biết cá chép đẻ trứng hay đẻ con. Hà nghĩ như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Ha wants to know if carp lay eggs or give birth. Ha thinks as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 1, vì nhiều con không cánh vẫn đẻ trứng","en":"Wrong at step 1, because many wingless animals lay eggs"},
          [{"vi":"Sai bước 2, vì vây cá chính là cánh","en":"Wrong at step 2, because a fin is really a wing","loi":{"vi":"Vây giúp cá bay hay giúp cá bơi?","en":"Do fins help a fish fly or swim?"}},
            {"vi":"Sai bước 3, vì không có cánh thì không sinh con được","en":"Wrong at step 3, because with no wings it cannot have young","loi":{"vi":"Con bò không có cánh. Bò có sinh con được không?","en":"A cow has no wings. Can it have a calf?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con nghĩ tới con ếch. Nó có cánh không, và sinh sản thế nào?","en":"Think of a frog. Does it have wings, and how does it have young?"}}],
          {"vi":"Cánh không cho biết con vật đẻ trứng hay đẻ con. Ếch và cá chép không có cánh mà vẫn đẻ trứng.","en":"Wings do not tell us if an animal lays eggs. Frogs and carp have no wings, but they lay eggs."},
          {"loai":"day","o":[{"vi":"Có cánh mới đẻ trứng","en":"Only winged animals lay eggs"},{"vi":"Cá chép không có cánh","en":"A carp has no wings"},{"vi":"Vậy cá chép đẻ con","en":"So a carp gives birth"}],"alt":{"vi":"Dãy 3 bước: Có cánh mới đẻ trứng; Cá chép không có cánh; Vậy cá chép đẻ con.","en":"Three steps: Only winged animals lay eggs; A carp has no wings; So a carp gives birth."}}),
        q("s5-ay-classify-tt6", "s5-animal-young", 3,
          {"vi":"Bảng xếp bốn con vật theo nơi sống. Nếu xếp lại theo cách sinh sản, đẻ trứng hay đẻ con, thì cá heo vào cùng nhóm với con nào?","en":"The table groups four animals by where they live. If they are grouped again by whether they lay eggs or give birth, which animal is with the dolphin?"},
          {"vi":"Khỉ","en":"The monkey"},
          [{"vi":"Cá vàng","en":"The goldfish","loi":{"vi":"Đây là bạn cùng nhóm khi xếp theo nơi sống. Còn cách sinh sản thì sao?","en":"That is its partner by home. What about how they have young?"}},
            {"vi":"Gà","en":"The hen","loi":{"vi":"Gà sinh sản bằng cách nào? Cá heo con có bú sữa mẹ không?","en":"How does a hen have young? Does a baby dolphin drink milk?"}},
            {"vi":"Không con nào","en":"None of them","loi":{"vi":"Con đi qua từng con và hỏi: nó đẻ trứng hay đẻ con?","en":"Go through them one by one: does it lay eggs or give birth?"}}],
          {"vi":"Cá heo sống dưới nước nhưng đẻ con và nuôi con bằng sữa, giống khỉ. Gà và cá vàng đẻ trứng. Đổi cách xếp thì nhóm cũng đổi.","en":"A dolphin lives in water but gives birth and feeds its young with milk, like a monkey. Hens and goldfish lay eggs. A new rule makes new groups."},
          {"loai":"bang","cot":[{"vi":"Dưới nước","en":"In water"},{"vi":"Trên cạn","en":"On land"}],"hang":[[{"vi":"Cá heo","en":"Dolphin"},{"vi":"Khỉ","en":"Monkey"}],[{"vi":"Cá vàng","en":"Goldfish"},{"vi":"Gà","en":"Hen"}]],"alt":{"vi":"Bảng. Dưới nước: Cá heo, Trên cạn: Khỉ; Dưới nước: Cá vàng, Trên cạn: Gà.","en":"Table. In water: Dolphin, On land: Monkey; In water: Goldfish, On land: Hen."}}),
        q("s5-ay-classify-tt7", "s5-animal-young", 1,
          {"vi":"Khoa ghi lại con non của loài vật được tạo thành thế nào, như sơ đồ. Theo con, bài của Khoa thế nào?","en":"Khoa writes how a young animal comes to be, as the chart shows. What do you think of Khoa’s work?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì chỉ loài đẻ trứng mới cần thụ tinh","en":"Wrong at step 1, because only egg layers need fertilisation","loi":{"vi":"Mèo đẻ con. Mèo con có cần cả mèo bố và mèo mẹ không?","en":"A cat gives birth. Do kittens need both a father and a mother?"}},
            {"vi":"Sai bước 2, vì thụ tinh xong là có con non ngay","en":"Wrong at step 2, because the young animal is ready at once","loi":{"vi":"Trứng gà ấp bao nhiêu ngày mới nở?","en":"How many days does a hen’s egg take to hatch?"}},
            {"vi":"Sai bước 3, vì phôi chỉ lớn sau khi ra đời","en":"Wrong at step 3, because the embryo grows only after birth","loi":{"vi":"Lúc gà con chui ra, nó đã có chân và mỏ chưa?","en":"When a chick comes out, does it already have legs and a beak?"}}],
          {"vi":"Dù đẻ trứng hay đẻ con, trứng đều phải thụ tinh rồi lớn dần thành phôi, thành con non. Khác nhau là lớn trong quả trứng hay trong bụng mẹ.","en":"Whether animals lay eggs or give birth, an egg must be fertilised, then grows into an embryo and a young animal. The difference is where: in an egg or inside the mother."},
          {"loai":"day","o":[{"vi":"Tinh trùng gặp trứng: thụ tinh","en":"Sperm meets egg: fertilised"},{"vi":"Trứng thụ tinh thành phôi","en":"The egg becomes an embryo"},{"vi":"Phôi lớn dần thành con non","en":"It grows into a young animal"}],"alt":{"vi":"Dãy 3 bước: Tinh trùng gặp trứng: thụ tinh; Trứng thụ tinh thành phôi; Phôi lớn dần thành con non.","en":"Three steps: Sperm meets egg: fertilised; The egg becomes an embryo; It grows into a young animal."}}),
        q("s5-ay-classify-tt8", "s5-animal-young", 0,
          {"vi":"Vịt mẹ rời ổ đi ăn quá lâu trong ngày rét thì trứng dễ bị lạnh. Nếu là thỏ mẹ đang mang thai, đi ăn cũng lâu như vậy, thì các con chưa sinh thế nào?","en":"If a duck leaves its nest too long on a cold day, the eggs may get cold. If a pregnant rabbit goes to eat for just as long, what about its unborn young?"},
          {"vi":"Vẫn được giữ ấm","en":"They are still kept warm"},
          [{"vi":"Dễ bị lạnh như trứng vịt","en":"They get cold like the duck eggs","loi":{"vi":"Lúc thỏ mẹ đi ăn, các con đang ở đâu?","en":"While the rabbit is eating, where are its young?"}},
            {"vi":"Cần con khác ủ thay","en":"Another animal must warm them","loi":{"vi":"Trứng nằm lại ổ nên cần ủ. Còn con thỏ chưa sinh có nằm lại ổ không?","en":"Eggs stay in the nest and need warming. Do unborn rabbits stay there?"}},
            {"vi":"Tạm ngừng lớn tới khi mẹ về","en":"They stop growing until it returns","loi":{"vi":"Thỏ mẹ có đi xa khỏi các con lúc nào không?","en":"Is the mother ever away from them?"}}],
          {"vi":"Con của loài đẻ con lớn lên trong bụng mẹ, mẹ đi đâu thì theo đó nên luôn ấm. Trứng ở lại ổ nên cần được ấp.","en":"Animals that give birth carry their young inside, so they go along and stay warm. Eggs stay in the nest, so they need sitting on."}),
        q("s5-ay-care-tt5", "s5-animal-young", 3,
          {"vi":"Lan nghĩ về thỏ con mới sinh như sơ đồ. Nhận xét nào về bài của Lan là đúng?","en":"Lan thinks about newborn rabbits as the chart shows. Which comment on Lan’s work is right?"},
          {"vi":"Sai bước 2, vì lúc này thỏ con sống nhờ sữa mẹ","en":"Wrong at step 2, because at this age they live on milk"},
          [{"vi":"Sai bước 1, vì thỏ con sinh ra đã mở mắt","en":"Wrong at step 1, because rabbits are born with open eyes","loi":{"vi":"Mèo con mới sinh nhìn thấy ngay hay phải chờ? Thỏ con cũng gần giống thế.","en":"Can newborn kittens see at once? Newborn rabbits are much the same."}},
            {"vi":"Sai bước 3, vì thỏ con nhịn ăn nhiều ngày cũng không sao","en":"Wrong at step 3, because they can go many days without food","loi":{"vi":"Con non mới sinh nhỏ xíu, có nhịn được lâu không?","en":"A newborn is tiny. Can it go without food for long?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Thỏ đẻ con. Những loài đẻ con thường nuôi con bằng gì?","en":"Rabbits give birth. What do such animals usually feed their young?"}}],
          {"vi":"Thỏ đẻ con và nuôi con bằng sữa. Vài tuần sau, thỏ con cứng cáp mới tập ăn lá, ăn cỏ.","en":"Rabbits give birth and feed their young with milk. Some weeks later the young are stronger and start to eat leaves and grass."},
          {"loai":"day","o":[{"vi":"Mới sinh, mắt còn nhắm","en":"Newborns have closed eyes"},{"vi":"Ngày đầu đã ăn cà rốt","en":"They eat carrots on day one"},{"vi":"Thiếu cà rốt là chết đói","en":"No carrots, so they starve"}],"alt":{"vi":"Dãy 3 bước: Mới sinh, mắt còn nhắm; Ngày đầu đã ăn cà rốt; Thiếu cà rốt là chết đói.","en":"Three steps: Newborns have closed eyes; They eat carrots on day one; No carrots, so they starve."}}),
        q("s5-ay-care-tt6", "s5-animal-young", 1,
          {"vi":"Biểu đồ ghi cân nặng của một chú mèo con bú mẹ (số minh hoạ). Nếu tuần sau nữa nó vẫn nặng 400 g thì nên làm gì trước?","en":"The chart shows the weight of a kitten that drinks its mother’s milk (example numbers). If it still weighs 400 g one week later, what should be done first?"},
          {"vi":"Báo người lớn xem nó bú đủ không","en":"Ask a grown-up to check its feeding"},
          [{"vi":"Chờ thêm vài tuần rồi mới xem","en":"Wait a few weeks and then look","loi":{"vi":"Ba tuần trước mỗi tuần nó đều nặng thêm. Tuần này có gì lạ không?","en":"It gained weight every week before. Is anything unusual this week?"}},
            {"vi":"Cho nó ăn cá khô để mau lớn","en":"Give it dried fish to grow faster","loi":{"vi":"Mèo con ba, bốn tuần tuổi răng đã cứng chưa?","en":"Does a kitten of three or four weeks have strong teeth?"}},
            {"vi":"Để yên, vì mèo đã lớn xong","en":"Leave it, as it has finished growing","loi":{"vi":"Một con mèo lớn nặng khoảng mấy ki-lô-gam?","en":"About how many kilograms does a grown cat weigh?"}}],
          {"vi":"Con non khoẻ thì nặng thêm đều. Đang tăng mà đứng lại thì có thể nó bú thiếu hoặc bị ốm, cần người lớn xem sớm.","en":"A healthy young animal keeps gaining weight. If that stops, it may be hungry or ill, so a grown-up should check soon."},
          {"loai":"cot","donVi":{"vi":"gam","en":"grams"},"vach":100,"cot":[{"so":100,"nhan":{"vi":"Mới sinh","en":"Birth"}},{"so":200,"nhan":{"vi":"Tuần 1","en":"Week 1"}},{"so":300,"nhan":{"vi":"Tuần 2","en":"Week 2"}},{"so":400,"nhan":{"vi":"Tuần 3","en":"Week 3"}}],"alt":{"vi":"Biểu đồ cột, đơn vị gam, mỗi vạch 100: Mới sinh 100, Tuần 1 200, Tuần 2 300, Tuần 3 400.","en":"Bar chart in grams, 100 per mark: Birth 100, Week 1 200, Week 2 300, Week 3 400."}}),
        q("s5-ay-care-tt7", "s5-animal-young", 0,
          {"vi":"Dưới gốc cây có một chú chim non đang nhảy. Minh đứng xa nhìn rồi nghĩ như sơ đồ. Minh làm đúng hết chưa, hay sai ở đâu?","en":"A young bird is hopping under a tree. Minh watches from far away and thinks as the chart shows. Is it all correct, or where does Minh go wrong?"},
          {"vi":"Sai bước 3, vì bố mẹ nó vẫn đang nuôi","en":"Wrong at step 3, because its parents are still feeding it"},
          [{"vi":"Sai bước 1, vì chim non đủ lông là chim đã lớn hẳn","en":"Wrong at step 1, because a young bird with feathers is fully grown","loi":{"vi":"Nó đã bay giỏi như chim bố mẹ chưa?","en":"Can it fly as well as its parents?"}},
            {"vi":"Sai bước 2, vì chim lớn mang mồi tới là để tự ăn","en":"Wrong at step 2, because the big birds bring food for themselves","loi":{"vi":"Muốn tự ăn thì chim có cần mang mồi tới chỗ con không?","en":"To eat, would they need to carry food to the young one?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con xem ai đang chăm chú chim này.","en":"Look for who is taking care of this bird."}}],
          {"vi":"Chim non đủ lông thường rời tổ để tập bay, bố mẹ vẫn mớm mồi. Con đứng xa, đừng bắt. Thấy nó bị thương thì báo người lớn.","en":"Young birds with feathers often leave the nest to learn to fly while their parents still feed them. Stay away and do not catch it. If it is hurt, tell a grown-up."},
          {"loai":"day","o":[{"vi":"Chim non đã đủ lông","en":"It has all its feathers"},{"vi":"Chim lớn mang mồi tới","en":"Big birds bring it food"},{"vi":"Phải đem về nhà nuôi","en":"It must be taken home"}],"alt":{"vi":"Dãy 3 bước: Chim non đã đủ lông; Chim lớn mang mồi tới; Phải đem về nhà nuôi.","en":"Three steps: It has all its feathers; Big birds bring it food; It must be taken home."}}),
        q("s5-ay-care-tt8", "s5-animal-young", 2,
          {"vi":"Nam đi cùng bố, gặp một con chó lạ đang đứng nhìn. Hai bố con đi chậm, giữ khoảng cách nên nó đứng yên. Nếu Nam quay lưng bỏ chạy thì con chó dễ làm gì?","en":"Nam and Dad meet a strange dog that stands and watches. They walk slowly and keep away, so it stays still. If Nam turns and runs, what may the dog do?"},
          {"vi":"Đuổi theo","en":"Run after Nam"},
          [{"vi":"Sợ và bỏ đi","en":"Get scared and leave","loi":{"vi":"Lúc Nam chạy, con chó thấy mình bị đuổi hay thấy có thứ để đuổi?","en":"When Nam runs, does the dog feel chased, or see something to chase?"}},
            {"vi":"Vẫn đứng yên","en":"Stay still","loi":{"vi":"Nó đứng yên lúc hai bố con đi thế nào? Bây giờ có gì khác?","en":"How were they walking when it stood still? What is different now?"}},
            {"vi":"Nằm xuống nghỉ","en":"Lie down and rest","loi":{"vi":"Có người chạy vụt qua thì con chó đang canh chừng có nghỉ được không?","en":"Would a watching dog rest when someone rushes past?"}}],
          {"vi":"Chó thường đuổi theo thứ chạy nhanh. Gặp chó lạ thì đứng yên hoặc đi chậm cùng người lớn, không chạy, không la, không nhìn thẳng vào mắt nó.","en":"Dogs often chase what runs. With a strange dog, stand still or walk slowly with a grown-up. Do not run, shout or stare into its eyes."})
      ]
    },
    {
      id: "khoahoc5-tl-vong-doi", title: {"vi":"Khoa học 5 · Tìm chỗ nhầm, thử đổi: vòng đời","en":"Science 5 · Spot the slip, try a change: life cycles"}, goal: GOAL,
      levels: [
        lv("s5-lc-order", "Thứ tự các giai đoạn", "The order of the stages"),
        lv("s5-lc-use", "Dùng vòng đời để giải thích", "Using life cycles to explain")
      ],
      questions: [
        q("s5-lc-order-tt5", "s5-life-cycles", 3,
          {"vi":"Phong vẽ vòng đời của ong mật như sơ đồ. Nhận xét nào về bài của Phong là đúng?","en":"Phong draws the life cycle of a honey bee as the chart shows. Which comment on Phong’s work is right?"},
          {"vi":"Sai bước 2, vì còn thiếu ấu trùng","en":"Wrong at step 2, because the larva is missing"},
          [{"vi":"Sai bước 1, vì ong là loài đẻ con","en":"Wrong at step 1, because bees give birth","loi":{"vi":"Trong tổ ong, mỗi ô sáp nhỏ dùng để làm gì?","en":"In a bees’ nest, what are the small wax cells for?"}},
            {"vi":"Sai bước 3, vì nhộng còn phải thành ấu trùng","en":"Wrong at step 3, because the pupa must become a larva first","loi":{"vi":"Ở con bướm, sau nhộng là con gì?","en":"For a butterfly, what comes after the pupa?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Bướm có bốn giai đoạn. Con đếm thử ong trong sơ đồ có mấy.","en":"A butterfly has four stages. Count the stages of the bee in the chart."}}],
          {"vi":"Trứng ong nở ra ấu trùng trắng, không cánh, được ong thợ cho ăn. Ấu trùng lớn rồi mới thành nhộng, nhộng thành ong có cánh.","en":"A bee egg hatches into a white larva with no wings, fed by worker bees. The larva grows, becomes a pupa, and the pupa becomes a winged bee."},
          {"loai":"day","o":[{"vi":"Ong chúa đẻ trứng","en":"The queen lays an egg"},{"vi":"Trứng nở ra nhộng","en":"It hatches into a pupa"},{"vi":"Nhộng thành ong có cánh","en":"The pupa becomes a bee"}],"alt":{"vi":"Dãy 3 bước: Ong chúa đẻ trứng; Trứng nở ra nhộng; Nhộng thành ong có cánh.","en":"Three steps: The queen lays an egg; It hatches into a pupa; The pupa becomes a bee."}}),
        q("s5-lc-order-tt6", "s5-life-cycles", 0,
          {"vi":"Hai bể có trứng ếch giống nhau, nước sạch, ấm như trên nhiệt kế. Trứng ếch ở nước mát thì lớn chậm hơn. So với bể A, trứng ở bể B thế nào?","en":"Two tanks hold the same kind of frog eggs in clean water, as warm as the thermometers show. Frog eggs grow more slowly in cool water. Compared with tank A, what about the eggs in tank B?"},
          {"vi":"Nở chậm hơn, vẫn ra nòng nọc","en":"Hatch later, still as tadpoles"},
          [{"vi":"Nở chậm hơn, ra thẳng ếch con","en":"Hatch later, as little frogs","loi":{"vi":"Lớn chậm lại thì có bỏ bớt giai đoạn nào không?","en":"Does growing more slowly skip a stage?"}},
            {"vi":"Nở sớm hơn, vẫn ra nòng nọc","en":"Hatch sooner, still as tadpoles","loi":{"vi":"Bể nào mát hơn? Con đọc lại đề về nước mát.","en":"Which tank is cooler? Read again about cool water."}},
            {"vi":"Nở cùng lúc, vẫn ra nòng nọc","en":"Hatch together, still as tadpoles","loi":{"vi":"Hai bể có ấm như nhau không?","en":"Are the two tanks equally warm?"}}],
          {"vi":"Bể B mát hơn nên trứng nở chậm hơn. Nhưng thứ tự vòng đời không đổi: trứng, nòng nọc, ếch con, ếch lớn.","en":"Tank B is cooler, so its eggs hatch later. The order of the life cycle stays the same: egg, tadpole, froglet, adult frog."},
          {"loai":"nhiet-ke","cot":[{"do":24,"nhan":{"vi":"Bể A","en":"Tank A"}},{"do":16,"nhan":{"vi":"Bể B","en":"Tank B"}}],"alt":{"vi":"Hai nhiệt kế: bể A 24 °C, bể B 16 °C.","en":"Two thermometers: tank A 24 °C, tank B 16 °C."}}),
        q("s5-lc-order-tt7", "s5-life-cycles", 1,
          {"vi":"Ngọc kể vòng đời cây lúa như sơ đồ. Theo con, bài của Ngọc thế nào?","en":"Ngoc tells the life cycle of a rice plant as the chart shows. What do you think of Ngoc’s work?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì hạt thóc là quả nên không mọc được","en":"Wrong at step 1, because a rice grain is a fruit, so it cannot grow","loi":{"vi":"Đầu vụ, người trồng lúa ngâm và gieo thứ gì?","en":"What do rice farmers soak and sow at the start of a season?"}},
            {"vi":"Sai bước 2, vì lúa không có hoa","en":"Wrong at step 2, because rice has no flowers","loi":{"vi":"Hoa lúa nhỏ, màu nhạt. Không có hoa thì hạt từ đâu ra?","en":"Rice flowers are small and pale. Without flowers, where would grains come from?"}},
            {"vi":"Sai bước 3, vì có hạt là vòng đời dừng lại","en":"Wrong at step 3, because the life cycle stops at the grains","loi":{"vi":"Đem hạt thóc mới gieo xuống ruộng ẩm thì sao?","en":"What if the new grains are sown in a wet field?"}}],
          {"vi":"Hạt thóc thành cây mạ, cây lúa lớn và trổ bông, hoa thụ phấn rồi kết hạt. Hạt mới lại nảy mầm, nên vòng đời nối tiếp.","en":"A grain becomes a seedling, the plant grows and flowers, and the flowers are pollinated and form grains. New grains sprout again, so the cycle goes on."},
          {"loai":"day","o":[{"vi":"Hạt thóc nảy mầm thành mạ","en":"A grain sprouts"},{"vi":"Lúa lớn, trổ bông, có hoa","en":"The plant grows and flowers"},{"vi":"Hoa kết hạt, hạt lại mọc","en":"New grains sprout again"}],"alt":{"vi":"Dãy 3 bước: Hạt thóc nảy mầm thành mạ; Lúa lớn, trổ bông, có hoa; Hoa kết hạt, hạt lại mọc.","en":"Three steps: A grain sprouts; The plant grows and flowers; New grains sprout again."}}),
        q("s5-lc-order-tt8", "s5-life-cycles", 2,
          {"vi":"Sơ đồ là vòng đời của kiến. Nếu vẽ lại cho vịt thì các ô phải ghi gì?","en":"The chart is the life cycle of an ant. If it is drawn again for a duck, what should the boxes say?"},
          {"vi":"Trứng, vịt con, vịt lớn","en":"Egg, duckling, adult duck"},
          [{"vi":"Vịt con, vịt lớn","en":"Duckling, adult duck","loi":{"vi":"Vịt con chui ra từ đâu?","en":"What does a duckling come out of?"}},
            {"vi":"Trứng, nhộng, vịt lớn","en":"Egg, pupa, adult duck","loi":{"vi":"Vịt có lúc nào nằm yên trong vỏ kén để đổi hình không?","en":"Does a duck ever lie still in a case and change shape?"}},
            {"vi":"Trứng, ấu trùng, vịt con, vịt lớn","en":"Egg, larva, duckling, adult duck","loi":{"vi":"Con vừa chui ra khỏi vỏ trứng vịt trông thế nào?","en":"What does the animal that hatches from a duck egg look like?"}}],
          {"vi":"Vịt con nở ra đã giống vịt lớn, chỉ nhỏ hơn và có lông tơ. Vì thế vòng đời vịt không có ấu trùng và nhộng như kiến.","en":"A duckling already looks like a duck, only smaller and fluffy. So a duck has no larva or pupa as an ant does."},
          {"loai":"day","o":[{"vi":"Trứng","en":"Egg"},{"vi":"Ấu trùng","en":"Larva"},{"vi":"Nhộng","en":"Pupa"},{"vi":"Kiến lớn","en":"Adult ant"}],"alt":{"vi":"Dãy 3 bước: Trứng; Ấu trùng; Nhộng; Kiến lớn.","en":"Three steps: Egg; Larva; Pupa; Adult ant."}}),
        q("s5-lc-use-tt5", "s5-life-cycles", 0,
          {"vi":"Quỳnh thấy một con bướm rất nhỏ rồi nghĩ như sơ đồ. Quỳnh làm đúng hết chưa, hay sai ở đâu?","en":"Quynh sees a very small butterfly and thinks as the chart shows. Is it all correct, or where does Quynh go wrong?"},
          {"vi":"Sai bước 1, vì bướm có cánh là đã trưởng thành","en":"Wrong at step 1, because a winged butterfly is already an adult"},
          [{"vi":"Sai bước 2, vì bướm không ăn uống gì","en":"Wrong at step 2, because butterflies never eat or drink","loi":{"vi":"Bướm đậu lên hoa để làm gì?","en":"Why do butterflies land on flowers?"}},
            {"vi":"Sai bước 3, vì bướm chỉ cần một ngày để to lên","en":"Wrong at step 3, because it needs only one day to get bigger","loi":{"vi":"Có ai từng thấy một con bướm to dần ra chưa?","en":"Has anyone seen a butterfly slowly get bigger?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Trong vòng đời của bướm, giai đoạn nào ăn nhiều và lớn lên?","en":"Which stage of a butterfly’s life eats a lot and grows?"}}],
          {"vi":"Bướm lớn lên lúc còn là sâu. Đã có cánh thì không to thêm nữa. Có loài bướm nhỏ, có loài bướm to.","en":"A butterfly grows while it is a caterpillar. Once it has wings it does not get bigger. Some kinds are small and some are large."},
          {"loai":"day","o":[{"vi":"Bướm nhỏ là bướm còn non","en":"A small one is a baby"},{"vi":"Nó sẽ ăn để lớn thêm","en":"It will eat and grow"},{"vi":"Rồi to bằng con bướm khác","en":"Then be as big as others"}],"alt":{"vi":"Dãy 3 bước: Bướm nhỏ là bướm còn non; Nó sẽ ăn để lớn thêm; Rồi to bằng con bướm khác.","en":"Three steps: A small one is a baby; It will eat and grow; Then be as big as others."}}),
        q("s5-lc-use-tt6", "s5-life-cycles", 3,
          {"vi":"Mọi năm bác Tâm nhổ cỏ trong vườn sau khi hạt cỏ đã rụng. Nếu năm nay bác nhổ lúc cỏ vừa ra hoa, chưa có hạt, thì vụ sau cỏ thế nào?","en":"Every year Tam weeds the garden after the weeds drop their seeds. If this year Tam pulls them up when they have just flowered, with no seeds yet, what about weeds next season?"},
          {"vi":"Mọc ít hơn mọi năm","en":"Fewer grow than before"},
          [{"vi":"Mọc nhiều như mọi năm","en":"As many grow as before","loi":{"vi":"Cỏ vụ sau mọc lên từ đâu? Năm nay thứ đó có rơi xuống đất không?","en":"What do next season’s weeds grow from? Did it fall on the soil this year?"}},
            {"vi":"Mọc nhiều hơn mọi năm","en":"More grow than before","loi":{"vi":"Nhổ sớm thì số hạt rơi xuống đất tăng hay giảm?","en":"If weeds are pulled early, do more or fewer seeds fall?"}},
            {"vi":"Không mọc cây nào","en":"None grow at all","loi":{"vi":"Hạt cũ từ năm trước và hạt gió đưa tới thì sao?","en":"What about old seeds in the soil and seeds blown in by wind?"}}],
          {"vi":"Nhổ trước khi có hạt là cắt vòng đời của cỏ, nên vụ sau ít cỏ hơn. Vẫn còn hạt cũ trong đất và hạt từ nơi khác bay tới.","en":"Pulling weeds before they make seeds breaks their life cycle, so fewer grow next season. Some old seeds and seeds from elsewhere still remain."}),
        q("s5-lc-use-tt7", "s5-life-cycles", 2,
          {"vi":"Xem ảnh bên trong tổ ong nuôi, Yến nghĩ như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Looking at a photo of the inside of a beehive, Yen thinks as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 2, vì đó là ong lúc còn non","en":"Wrong at step 2, because they are bees when young"},
          [{"vi":"Sai bước 1, vì ong non nở ra đã có cánh","en":"Wrong at step 1, because young bees hatch with wings","loi":{"vi":"Sâu bướm có cánh không? Ong cũng có bốn giai đoạn như bướm.","en":"Does a caterpillar have wings? Bees have four stages like butterflies."}},
            {"vi":"Sai bước 3, vì chỉ nên bỏ đi một nửa","en":"Wrong at step 3, because only half should be thrown away","loi":{"vi":"Mỗi con trắng ấy sau này sẽ thành gì?","en":"What will each white grub become later?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con sâu và con bướm trông khác nhau. Chúng có phải hai loài không?","en":"A caterpillar and a butterfly look different. Are they two kinds of animal?"}}],
          {"vi":"Ấu trùng ong trắng, không cánh, khác hẳn ong lớn, nhưng vài tuần sau sẽ thành ong. Bỏ đi thì đàn ong mất lứa sau.","en":"Bee larvae are white and wingless, unlike adult bees, but in a few weeks they become bees. Without them the hive loses its next bees."},
          {"loai":"day","o":[{"vi":"Ô sáp có con trắng, không cánh","en":"White wingless grubs in cells"},{"vi":"Khác ong nên là loài khác","en":"Not like bees: another kind"},{"vi":"Người nuôi ong nên bỏ đi","en":"Beekeepers should bin them"}],"alt":{"vi":"Dãy 3 bước: Ô sáp có con trắng, không cánh; Khác ong nên là loài khác; Người nuôi ong nên bỏ đi.","en":"Three steps: White wingless grubs in cells; Not like bees: another kind; Beekeepers should bin them."}}),
        q("s5-lc-use-tt8", "s5-life-cycles", 1,
          {"vi":"Biểu đồ ghi số ngày tính từ lúc gieo của một luống rau cải (số minh hoạ). Bác Sơn định hái lá rồi dọn luống ngay. Nếu bác đổi ý, để lấy hạt già làm giống, thì luống rau phải để thêm bao nhiêu ngày?","en":"The chart shows days counted from sowing for a bed of greens (example numbers). Son planned to pick the leaves and clear the bed at once. If Son decides to keep it until the seeds are ripe, how many more days must it stay?"},
          {"vi":"50 ngày","en":"50 days"},
          [{"vi":"20 ngày","en":"20 days","loi":{"vi":"Lúc này cây mới ở giai đoạn nào? Đã có hạt già chưa?","en":"What stage is the plant at then? Are the seeds ripe yet?"}},
            {"vi":"30 ngày","en":"30 days","loi":{"vi":"Số này tính từ lúc ra hoa. Bác Sơn định dọn luống từ lúc nào?","en":"This is counted from flowering. When did Son plan to clear the bed?"}},
            {"vi":"90 ngày","en":"90 days","loi":{"vi":"Số này tính từ lúc gieo. Đề hỏi phải để thêm bao lâu.","en":"This is counted from sowing. The question asks how much longer."}}],
          {"vi":"Hái lá lúc 40 ngày, hạt già lúc 90 ngày. Phải để thêm 90 − 40 = 50 ngày, vì cây còn ra hoa, thụ phấn rồi mới có hạt.","en":"Leaves are picked at 40 days and seeds are ripe at 90. It must stay 90 − 40 = 50 more days, because the plant must flower and be pollinated first."},
          {"loai":"cot","donVi":{"vi":"ngày","en":"days"},"vach":10,"cot":[{"so":40,"nhan":{"vi":"Hái lá","en":"Leaves"}},{"so":60,"nhan":{"vi":"Ra hoa","en":"Flowers"}},{"so":90,"nhan":{"vi":"Hạt già","en":"Ripe seeds"}}],"alt":{"vi":"Biểu đồ cột, đơn vị ngày, mỗi vạch 10: Hái lá 40, Ra hoa 60, Hạt già 90.","en":"Bar chart in days, 10 per mark: Leaves 40, Flowers 60, Ripe seeds 90."}})
      ]
    },
    {
      id: "khoahoc5-tl-moi-truong", title: {"vi":"Khoa học 5 · Tìm chỗ nhầm, thử đổi: con người và môi trường","en":"Science 5 · Spot the slip, try a change: people and the environment"}, goal: GOAL,
      levels: [
        lv("s5-en-impact", "Việc làm và hậu quả", "Actions and what follows"),
        lv("s5-en-action", "Chọn cách làm ít rác, ít ô nhiễm", "Choosing less waste and pollution")
      ],
      questions: [
        q("s5-en-impact-tt5", "s5-environment", 1,
          {"vi":"Người ta chặt hết cây trên một ngọn đồi dốc, dưới chân đồi có con suối. Thảo nghĩ như sơ đồ. Theo con, bài của Thảo thế nào?","en":"All the trees on a steep hill are cut down. A stream runs at the foot of the hill. Thao thinks as the chart shows. What do you think of Thao’s work?"},
          {"vi":"Sai bước 3, vì bùn đất trôi xuống làm hại cả suối","en":"Wrong at step 3, because the mud harms the stream too"},
          [{"vi":"Sai bước 1, vì đất dính vào nhau, không cần rễ","en":"Wrong at step 1, because soil holds together without roots","loi":{"vi":"Nhổ một bụi cỏ lên, đất bám vào đâu?","en":"Pull up a clump of grass. What does the soil cling to?"}},
            {"vi":"Sai bước 2, vì mưa chỉ cuốn được lá khô","en":"Wrong at step 2, because rain can only carry dry leaves","loi":{"vi":"Sau mưa to, nước chảy trên sân đất có màu gì?","en":"After heavy rain, what colour is the water on bare ground?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con đi theo dòng nước mưa từ đỉnh đồi xem nó tới đâu.","en":"Follow the rainwater from the top of the hill. Where does it end up?"}}],
          {"vi":"Đất trôi khỏi đồi thì chảy xuống suối, làm nước đục, cá khó sống và lòng suối cạn dần. Một việc làm ở trên đồi ảnh hưởng tới cả nơi khác.","en":"Soil washed off the hill runs into the stream. It makes the water muddy, harms fish and slowly fills the stream. What is done on a hill affects other places too."},
          {"loai":"day","o":[{"vi":"Mất cây là mất rễ giữ đất","en":"No trees, no roots in the soil"},{"vi":"Mưa to cuốn đất trôi đi","en":"Heavy rain washes soil away"},{"vi":"Chỉ ngọn đồi bị hại","en":"Only the hill is harmed"}],"alt":{"vi":"Dãy 3 bước: Mất cây là mất rễ giữ đất; Mưa to cuốn đất trôi đi; Chỉ ngọn đồi bị hại.","en":"Three steps: No trees, no roots in the soil; Heavy rain washes soil away; Only the hill is harmed."}}),
        q("s5-en-impact-tt6", "s5-environment", 2,
          {"vi":"Biểu đồ ghi lượng đất bị mưa cuốn đi trong một năm ở ba ngọn đồi rộng như nhau (số minh hoạ). Nếu năm nay người ta trồng cây non lên đồi trọc thì lượng đất trôi ở đó thế nào?","en":"The chart shows how much soil rain washes off three hills of the same size in a year (example numbers). If young trees are planted on the bare hill this year, what about its soil loss?"},
          {"vi":"Giảm dần qua nhiều năm","en":"It falls little by little over years"},
          [{"vi":"Còn 5 tấn ngay năm nay","en":"It is 5 tonnes this very year","loi":{"vi":"Cây mới trồng đã có rễ dài và tán rộng như rừng chưa?","en":"Do new trees have roots and leaves as big as a forest?"}},
            {"vi":"Vẫn 40 tấn mãi về sau","en":"It stays 40 tonnes for ever","loi":{"vi":"Vài năm nữa rễ cây sẽ thế nào?","en":"What will the roots be like in a few years?"}},
            {"vi":"Tăng dần qua nhiều năm","en":"It rises little by little over years","loi":{"vi":"Cây càng lớn thì đất được giữ chặt hơn hay kém hơn?","en":"As trees grow, is the soil held better or worse?"}}],
          {"vi":"Chặt cây thì nhanh, nhưng cây non cần nhiều năm mới đủ rễ giữ đất. Lượng đất trôi sẽ giảm dần, không giảm ngay.","en":"Trees are cut quickly, but young ones need years to grow enough roots to hold the soil. Soil loss falls little by little, not at once."},
          {"loai":"cot","donVi":{"vi":"tấn","en":"tonnes"},"vach":5,"cot":[{"so":40,"nhan":{"vi":"Đồi trọc","en":"Bare"}},{"so":10,"nhan":{"vi":"Đồi cỏ","en":"Grass"}},{"so":5,"nhan":{"vi":"Đồi rừng","en":"Forest"}}],"alt":{"vi":"Biểu đồ cột, đơn vị tấn, mỗi vạch 5: Đồi trọc 40, Đồi cỏ 10, Đồi rừng 5.","en":"Bar chart in tonnes, 5 per mark: Bare 40, Grass 10, Forest 5."}}),
        q("s5-en-impact-tt7", "s5-environment", 3,
          {"vi":"Xã của Uyên lấy nước dùng từ dưới đất. Uyên nghĩ như sơ đồ. Nhận xét nào về bài của Uyên là đúng?","en":"Uyen’s village takes its water from under the ground. Uyen thinks as the chart shows. Which comment on Uyen’s work is right?"},
          {"vi":"Sai bước 1, vì nước dưới đất đầy lại rất chậm","en":"Wrong at step 1, because water underground refills very slowly"},
          [{"vi":"Sai bước 2, vì bơm càng nhiều thì nước càng trong","en":"Wrong at step 2, because more pumping makes the water clearer","loi":{"vi":"Bơm nhiều thì lượng nước còn lại dưới đất tăng hay giảm?","en":"With more pumping, is there more or less water left underground?"}},
            {"vi":"Sai bước 3, vì chỉ nước máy mới cần tiết kiệm","en":"Wrong at step 3, because only tap water needs saving","loi":{"vi":"Nước giếng dùng hết thì xã lấy nước ở đâu?","en":"If the well water runs out, where will the village get water?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Nước mưa phải ngấm qua nhiều lớp đất. Con nghĩ mất bao lâu?","en":"Rain must soak through many layers of soil. How long might that take?"}}],
          {"vi":"Nước mưa ngấm xuống sâu rất chậm. Bơm nhanh hơn lượng ngấm vào thì mực nước hạ dần, giếng có thể cạn. Vì thế nước giếng cũng cần tiết kiệm.","en":"Rain soaks deep down very slowly. If water is pumped out faster than it soaks in, the level drops and wells may dry up. So well water needs saving too."},
          {"loai":"day","o":[{"vi":"Bơm lên là đầy lại ngay","en":"It refills at once"},{"vi":"Bơm nhiều cũng không cạn","en":"It never runs low"},{"vi":"Không cần tiết kiệm","en":"No need to save it"}],"alt":{"vi":"Dãy 3 bước: Bơm lên là đầy lại ngay; Bơm nhiều cũng không cạn; Không cần tiết kiệm.","en":"Three steps: It refills at once; It never runs low; No need to save it."}}),
        q("s5-en-impact-tt8", "s5-environment", 0,
          {"vi":"Con sông chảy qua ba làng theo sơ đồ. Lâu nay rác đổ xuống sông ở đầu làng B, chỗ nước vừa chảy tới. Nếu việc đổ rác dừng lại thì nước ở đâu sạch hơn trước?","en":"A river flows past three villages as the chart shows. For a long time, rubbish was dumped where the river enters village B. If the dumping stops, where does the water become cleaner?"},
          {"vi":"Làng B và làng C","en":"Villages B and C"},
          [{"vi":"Chỉ làng B","en":"Village B only","loi":{"vi":"Nước chảy qua làng B xong thì đi tiếp tới đâu?","en":"Where does the water go after village B?"}},
            {"vi":"Làng A và làng B","en":"Villages A and B","loi":{"vi":"Nước có chảy ngược từ làng B về làng A không?","en":"Does water flow back from village B to village A?"}},
            {"vi":"Cả ba làng","en":"All three villages","loi":{"vi":"Rác đổ ở làng B có từng trôi tới làng A không?","en":"Did rubbish from village B ever reach village A?"}}],
          {"vi":"Nước mang rác theo chiều chảy, từ làng B xuống làng C. Dừng đổ rác thì cả hai nơi sạch hơn. Làng A ở phía trên nên không đổi.","en":"The river carries rubbish downstream, from B to C. When dumping stops, both become cleaner. Village A is upstream, so nothing changes there."},
          {"loai":"day","o":[{"vi":"Làng A","en":"Village A"},{"vi":"Làng B","en":"Village B"},{"vi":"Làng C","en":"Village C"}],"alt":{"vi":"Dãy 3 bước: Làng A; Làng B; Làng C.","en":"Three steps: Village A; Village B; Village C."}}),
        q("s5-en-action-tt5", "s5-environment", 2,
          {"vi":"Vy nghĩ về vỏ chuối như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Vy thinks about banana skins as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 3, vì vỏ vứt ngoài đường vẫn gây bẩn","en":"Wrong at step 3, because skins on the street still make a mess"},
          [{"vi":"Sai bước 1, vì vỏ chuối để mãi vẫn còn nguyên","en":"Wrong at step 1, because a banana skin never changes","loi":{"vi":"Con nhớ lại vỏ chuối để vài ngày. Nó có đổi không?","en":"Think of a banana skin after a few days. Has it changed?"}},
            {"vi":"Sai bước 2, vì chỉ có lá cây mới ủ được thành phân","en":"Wrong at step 2, because only leaves can be made into compost","loi":{"vi":"Vỏ chuối và lá cây đều từ đâu mà ra?","en":"Where do banana skins and leaves both come from?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Trong mấy tuần chờ nó phân huỷ thì chỗ đó thế nào?","en":"What is that place like during the weeks it takes to rot?"}}],
          {"vi":"Vỏ chuối phân huỷ được nhưng phải mất nhiều tuần. Vứt ngoài đường thì hôi, có ruồi và làm người khác trượt ngã. Bỏ vào thùng ủ mới có ích.","en":"A banana skin rots, but it takes weeks. On the street it smells, brings flies and may make someone slip. It is useful only in a compost bin."},
          {"loai":"day","o":[{"vi":"Vỏ chuối tự phân huỷ được","en":"Banana skins rot away"},{"vi":"Ủ kín thì thành phân bón","en":"Composted, they feed plants"},{"vi":"Vứt ra đường cũng được","en":"So dropping them is fine"}],"alt":{"vi":"Dãy 3 bước: Vỏ chuối tự phân huỷ được; Ủ kín thì thành phân bón; Vứt ra đường cũng được.","en":"Three steps: Banana skins rot away; Composted, they feed plants; So dropping them is fine."}}),
        q("s5-en-action-tt6", "s5-environment", 1,
          {"vi":"Biểu đồ tranh ghi số tờ giấy ba lớp in một mặt mỗi tuần (số minh hoạ). Nếu chỉ lớp 5A chuyển sang in hai mặt, nội dung in vẫn như cũ, thì cả ba lớp dùng bao nhiêu tờ mỗi tuần?","en":"The picture chart shows sheets of paper that three classes print on one side each week (example numbers). If only class 5A starts printing on both sides, with the same pages, how many sheets do the three classes use each week?"},
          {"vi":"120 tờ","en":"120 sheets"},
          [{"vi":"75 tờ","en":"75 sheets","loi":{"vi":"Số này là khi cả ba lớp cùng đổi. Đề nói mấy lớp đổi?","en":"This is if all three classes change. How many change here?"}},
            {"vi":"90 tờ","en":"90 sheets","loi":{"vi":"Số này bỏ sót một lớp. In hai mặt thì lớp ấy có hết dùng giấy không?","en":"This leaves one class out. Does it stop using paper?"}},
            {"vi":"150 tờ","en":"150 sheets","loi":{"vi":"Đây là số tờ lúc chưa đổi gì.","en":"This is the number before anything changes."}}],
          {"vi":"Lớp 5A dùng 60 tờ, in hai mặt thì còn 60 : 2 = 30 tờ. Cả ba lớp dùng 30 + 40 + 50 = 120 tờ, bớt được 30 tờ mỗi tuần.","en":"Class 5A uses 60 sheets, and with both sides 60 : 2 = 30. Together they use 30 + 40 + 50 = 120 sheets, which saves 30 each week."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"tờ","en":"sheets"},"hang":[{"soHinh":6,"nhan":{"vi":"Lớp 5A","en":"Class 5A"}},{"soHinh":4,"nhan":{"vi":"Lớp 5B","en":"Class 5B"}},{"soHinh":5,"nhan":{"vi":"Lớp 5C","en":"Class 5C"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 10 tờ: Lớp 5A 6 hình, Lớp 5B 4 hình, Lớp 5C 5 hình.","en":"Picture chart, each picture is 10 sheets: Class 5A 6 pictures, Class 5B 4 pictures, Class 5C 5 pictures."}}),
        q("s5-en-action-tt7", "s5-environment", 0,
          {"vi":"Xuân nghĩ về việc mặc áo lâu hơn như sơ đồ. Xuân làm đúng hết chưa, hay sai ở đâu?","en":"Xuan thinks about wearing clothes for longer as the chart shows. Is it all correct, or where does Xuan go wrong?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì áo cũ thì phải bỏ, không dùng lâu được","en":"Wrong at step 1, because old clothes must go, they cannot last","loi":{"vi":"Áo đứt cúc hay sứt chỉ thì có cách nào mặc tiếp không?","en":"If a button or a thread is loose, can the shirt still be worn?"}},
            {"vi":"Sai bước 2, vì vải lúc nào cũng làm ra nhiều như nhau","en":"Wrong at step 2, because the same cloth is always made","loi":{"vi":"Ít người mua áo mới thì xưởng cần may thêm nhiều không?","en":"If fewer people buy new clothes, must workshops make as many?"}},
            {"vi":"Sai bước 3, vì làm vải không cần tới nước","en":"Wrong at step 3, because making cloth needs no water","loi":{"vi":"Cây bông lớn lên cần gì? Nhuộm vải cần gì?","en":"What does a cotton plant need to grow? What does dyeing need?"}}],
          {"vi":"Trồng bông, dệt và nhuộm vải đều tốn nước và điện. Giữ áo cẩn thận, vá lại hay tặng bạn nhỏ hơn đều giúp bớt phải làm áo mới.","en":"Growing cotton, weaving and dyeing all use water and electricity. Taking care of clothes, mending them or passing them on means fewer new ones are made."},
          {"loai":"day","o":[{"vi":"Mặc lâu thì ít mua áo mới","en":"Wear longer, buy fewer"},{"vi":"Ít mua thì bớt vải làm ra","en":"Buy fewer, make less cloth"},{"vi":"Bớt vải thì đỡ nước, điện","en":"Less cloth saves water, power"}],"alt":{"vi":"Dãy 3 bước: Mặc lâu thì ít mua áo mới; Ít mua thì bớt vải làm ra; Bớt vải thì đỡ nước, điện.","en":"Three steps: Wear longer, buy fewer; Buy fewer, make less cloth; Less cloth saves water, power."}}),
        q("s5-en-action-tt8", "s5-environment", 3,
          {"vi":"Lớp gom giấy báo khô vào thùng giấy, chai nhựa rỗng vào thùng nhựa. Nếu có bạn bỏ chai còn nửa nước ngọt vào thùng giấy và chai bị đổ ra thì sao?","en":"A class puts dry newspaper in the paper bin and empty bottles in the plastic bin. If someone puts a half-full bottle of soft drink in the paper bin and it spills, what happens?"},
          {"vi":"Nhiều giấy bẩn, khó tái chế","en":"Much paper gets dirty, hard to recycle"},
          [{"vi":"Giấy vẫn tái chế được như cũ","en":"The paper is recycled just as before","loi":{"vi":"Giấy ướt và dính đường có còn khô sạch không?","en":"Is paper that is wet and sticky still clean and dry?"}},
            {"vi":"Giấy và chai cùng dễ tái chế hơn","en":"Paper and bottle are easier to recycle","loi":{"vi":"Để lẫn thì người thu gom phải làm thêm việc gì?","en":"When things are mixed, what extra work must collectors do?"}},
            {"vi":"Chỉ chai khó tái chế, giấy thì không","en":"Only the bottle is harder, not the paper","loi":{"vi":"Nước ngọt chảy vào đâu trong thùng?","en":"Where in the bin does the drink run?"}}],
          {"vi":"Nước ngọt thấm vào làm giấy ướt và dính, khó làm giấy mới. Vì thế nên uống hết hoặc đổ bỏ, tráng chai rồi bỏ đúng thùng.","en":"The drink soaks in and makes the paper wet and sticky, so it is hard to make new paper from it. Empty and rinse the bottle, then use the right bin."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5TimLoi3Drills };
})(typeof window === 'undefined' ? globalThis : window);

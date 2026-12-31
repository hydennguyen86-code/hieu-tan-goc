/* Bộ luyện Khoa học 5 tìm chỗ nhầm và đổi một dữ kiện, phần 2: 8 kĩ năng, mỗi kĩ năng 4 câu (tt5, tt7: bài làm của bạn đúng chưa, nhầm ở đâu; tt6, tt8: đổi một điều thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude đọc và làm lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khoahoc5-tim-loi-2.test.js.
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

  KL.khoahoc5TimLoi2Drills = [
    {
      id: "khoahoc5-tl-chat-moi", title: {"vi":"Khoa học 5 · Tìm chỗ nhầm, thử đổi: chất cũ và chất mới","en":"Science 5 · Spot the slip, try a change: old and new substances"}, goal: GOAL,
      levels: [
        lv("s5-ns-distinguish", "Chất cũ hay chất mới", "Old or new substance"),
        lv("s5-ns-protect", "Giữ đồ vật và thức ăn khỏi biến đổi", "Keeping things from changing")
      ],
      questions: [
        q("s5-ns-distinguish-tt5", "s5-new-substance", 0,
          {"vi":"Người lớn để đĩa nước muối ngoài nắng tới khi cạn. Minh nhận xét như sơ đồ. Minh làm đúng hết chưa, hay sai ở đâu?","en":"A grown-up leaves a dish of salt water in the sun until it dries. Minh thinks as the chart shows. Is it all correct, or where does Minh go wrong?"},
          {"vi":"Sai bước 2, vì muối đã có sẵn trong nước","en":"Wrong at step 2, because the salt was in the water already"},
          [{"vi":"Sai bước 1, vì nước phải sôi mới bay hơi được","en":"Wrong at step 1, because water must boil before it can evaporate","loi":{"vi":"Quần áo ướt phơi trên dây có sôi không? Nước trong đó đi đâu?","en":"Do wet clothes on a line boil? Where does their water go?"}},
            {"vi":"Sai bước 3, vì phải đun lửa thì mới có chất mới","en":"Wrong at step 3, because only a fire can make something new","loi":{"vi":"Nếu đun cho cạn thì hạt trắng còn lại có khác không?","en":"If it were boiled dry, would the white grains be any different?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Trước khi pha, trong đĩa có những chất gì? Con so với lúc nước cạn.","en":"What was in the dish at the start? Compare that with what is left."}}],
          {"vi":"Muối tan ra nên mắt không thấy, nhưng vẫn ở trong nước. Nước bay hơi thì muối hiện lại. Đó vẫn là chất cũ.","en":"The salt dissolved, so we could not see it, but it was still in the water. When the water evaporated, the salt showed again. It is the same substance."},
          {"loai":"day","o":[{"vi":"Nước cạn, còn lại hạt trắng","en":"Water gone, white grains left"},{"vi":"Hạt trắng là chất mới","en":"The grains are a new substance"},{"vi":"Nắng đã tạo ra chất mới","en":"The sun made a new substance"}],"alt":{"vi":"Dãy 3 bước: Nước cạn, còn lại hạt trắng; Hạt trắng là chất mới; Nắng đã tạo ra chất mới.","en":"Three steps: Water gone, white grains left; The grains are a new substance; The sun made a new substance."}}),
        q("s5-ns-distinguish-tt6", "s5-new-substance", 1,
          {"vi":"Bỏ viên C sủi vào nước thì có chất khí mới sinh ra, sủi bọt. Mở chai nước có ga cũng thấy sủi bọt, nhưng khí ấy nhà máy đã nén sẵn vào nước. Mở chai nước có ga thì có tạo ra chất mới không?","en":"A fizzy vitamin tablet in water makes a new gas, so it bubbles. A bottle of fizzy drink also bubbles when opened, but the factory had already pressed that gas into the drink. Does opening the bottle make a new substance?"},
          {"vi":"Không, khí có sẵn chỉ thoát ra","en":"No, the gas was there and just gets out"},
          [{"vi":"Có, cứ sủi bọt là có chất mới","en":"Yes, bubbles always mean something new","loi":{"vi":"Bọt trong hai trường hợp từ đâu ra? Con đọc lại đề.","en":"Where does the gas come from in each case? Read the question again."}},
            {"vi":"Có, nước đã biến thành chất khí","en":"Yes, the water has turned into a gas","loi":{"vi":"Đề nói khí ấy là do nhà máy đưa vào. Có phải nước biến ra không?","en":"The question says the factory put the gas in. Did the water turn into it?"}},
            {"vi":"Không, vì khí không phải là chất","en":"No, because a gas is not a substance","loi":{"vi":"Con thổi quả bóng bay. Bên trong có gì làm nó căng lên?","en":"Blow up a balloon. What is inside that makes it swell?"}}],
          {"vi":"Khí trong chai đã có từ trước, mở nắp thì nó thoát ra. Còn viên sủi gặp nước mới sinh ra khí. Cùng sủi bọt nhưng một bên là chất cũ, một bên là chất mới.","en":"The gas in the bottle was there before and gets out when it is opened. The tablet makes its gas only when it meets water. Both bubble, but one gas is old and the other is new."}),
        q("s5-ns-distinguish-tt7", "s5-new-substance", 2,
          {"vi":"Người lớn nướng cục bột thành ổ bánh mì. Lan nhận xét như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"A grown-up bakes dough into a loaf of bread. Lan thinks as the chart shows. Check each step: is this work right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì vỏ bánh vàng chỉ vì bột khô đi","en":"Wrong at step 1, because the crust is brown only because it dried","loi":{"vi":"Cục bột phơi khô có vàng và thơm như vỏ bánh không?","en":"Would dough dried in the air be as brown and tasty as a crust?"}},
            {"vi":"Sai bước 2, vì mùi vị ấy có sẵn trong bột sống","en":"Wrong at step 2, because raw dough already has that taste","loi":{"vi":"Con so mùi của bột sống với mùi bánh vừa nướng.","en":"Compare the smell of raw dough with fresh bread."}},
            {"vi":"Sai bước 3, vì bánh làm từ bột nên vẫn là chất cũ","en":"Wrong at step 3, because bread comes from dough, so it is the same","loi":{"vi":"Tro cũng từ củi mà ra. Tro có còn là gỗ không?","en":"Ash comes from wood. Is ash still wood?"}}],
          {"vi":"Màu, mùi và vị đều đổi hẳn, để nguội cũng không trở lại thành bột sống. Đó là biến đổi tạo ra chất mới.","en":"The colour, smell and taste all changed, and it does not turn back into dough when it cools. New substances were made."},
          {"loai":"day","o":[{"vi":"Vỏ vàng, ruột xốp","en":"Brown crust, soft inside"},{"vi":"Mùi vị khác hẳn bột sống","en":"Tastes unlike raw dough"},{"vi":"Vậy đã có chất mới","en":"So something new was made"}],"alt":{"vi":"Dãy 3 bước: Vỏ vàng, ruột xốp; Mùi vị khác hẳn bột sống; Vậy đã có chất mới.","en":"Three steps: Brown crust, soft inside; Tastes unlike raw dough; So something new was made."}}),
        q("s5-ns-distinguish-tt8", "s5-new-substance", 3,
          {"vi":"Bảng ghi một cách làm với sữa tươi. Nếu không ủ mà đem sữa làm đông thành đá rồi để tan ra ngay thì thế nào?","en":"The table shows one thing done with fresh milk. If the milk is not kept warm but is frozen solid and then thawed at once, what happens?"},
          {"vi":"Vẫn là sữa tươi, không có chất mới","en":"It is still fresh milk, with nothing new"},
          [{"vi":"Cũng thành sữa chua như khi ủ","en":"It turns into yoghurt, as if kept warm","loi":{"vi":"Để đông thì có cho thêm sữa chua mồi vào và giữ ấm không?","en":"Does freezing add starter yoghurt and keep the milk warm?"}},
            {"vi":"Thành chất mới, vì sữa đã cứng lại","en":"It is a new substance, as it went hard","loi":{"vi":"Nước đông thành đá rồi tan ra thì là chất gì?","en":"When water freezes and melts again, what is it?"}},
            {"vi":"Thành chất mới, vì sữa đã tan ra","en":"It is a new substance, as it melted","loi":{"vi":"Tan ra là đổi chất hay chỉ đổi từ rắn sang lỏng?","en":"Does melting change the substance, or only solid to liquid?"}}],
          {"vi":"Đông lại rồi tan ra chỉ là đổi thể. Còn khi ủ với sữa chua mồi, sữa đổi vị và đặc lại, không trở về sữa tươi được, vì đã có chất mới.","en":"Freezing and thawing only change solid and liquid. With starter yoghurt kept warm, milk turns sour and thick and cannot go back, because new substances were made."},
          {"loai":"bang","cot":[{"vi":"Cách làm","en":"What is done"},{"vi":"Kết quả","en":"Result"}],"hang":[[{"vi":"Ủ ấm sữa mồi","en":"Kept warm"},{"vi":"Chua, đặc lại","en":"Sour, thick"}]],"alt":{"vi":"Bảng. Cách làm: Ủ ấm sữa mồi, Kết quả: Chua, đặc lại.","en":"Table. What is done: Kept warm, Result: Sour, thick."}}),
        q("s5-ns-protect-tt5", "s5-new-substance", 1,
          {"vi":"Khoa muốn biết nước muối có làm sắt gỉ nhanh hơn nước thường không. Khoa làm như sơ đồ. Theo con, bài của Khoa thế nào?","en":"Khoa wants to know if salt water rusts iron faster than plain water. Khoa does what the chart shows. What do you think of Khoa’s work?"},
          {"vi":"Sai bước 2, vì hai cốc khác nhau tới hai điều","en":"Wrong at step 2, because the cups differ in two ways"},
          [{"vi":"Sai bước 1, vì hai kẹp phải khác nhau mới so được","en":"Wrong at step 1, because the clips should be different to compare","loi":{"vi":"Nếu một kẹp to, một kẹp nhỏ thì biết gỉ nhanh là do nước hay do kẹp?","en":"If one clip were big and one small, would you know what caused the rust?"}},
            {"vi":"Sai bước 3, vì phải kết luận là do nước ấm","en":"Wrong at step 3, because it must be because of the warm water","loi":{"vi":"Khoa có cốc nào ấm mà không có muối để so không?","en":"Did Khoa have a warm cup without salt to compare?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con kể xem cốc B khác cốc A ở những điều gì.","en":"List every way in which cup B is different from cup A."}}],
          {"vi":"Cốc B vừa có muối vừa ấm hơn, nên không biết điều nào làm sắt gỉ nhanh. Muốn thử riêng muối thì hai cốc phải ấm như nhau.","en":"Cup B has salt and is also warmer, so we cannot tell which one sped up the rust. To test only salt, both cups must be equally warm."},
          {"loai":"day","o":[{"vi":"Hai kẹp sắt giống hệt nhau","en":"Two iron clips just the same"},{"vi":"A: nước mát, B: nước muối ấm","en":"A: cool water, B: warm and salty"},{"vi":"B gỉ trước nên do muối","en":"B rusts first: salt did it"}],"alt":{"vi":"Dãy 3 bước: Hai kẹp sắt giống hệt nhau; A: nước mát, B: nước muối ấm; B gỉ trước nên do muối.","en":"Three steps: Two iron clips just the same; A: cool water, B: warm and salty; B rusts first: salt did it."}}),
        q("s5-ns-protect-tt6", "s5-new-substance", 2,
          {"vi":"Nhiệt kế ghi độ lạnh trong ngăn mát lúc có điện và sau khi mất điện cả ngày. Hộp thịt kho đậy kín trong ngăn mát lúc mất điện thì thế nào?","en":"The thermometers show the fridge with power and after a day without it. What happens to a closed box of stewed meat in the fridge while the power is off?"},
          {"vi":"Hỏng nhanh hơn lúc có điện","en":"It spoils faster than with power"},
          [{"vi":"Vẫn lâu hỏng, nhờ tủ đóng kín","en":"It keeps just as well, as the door is shut","loi":{"vi":"Tủ vẫn đóng, nhưng bên trong có còn lạnh không?","en":"The door is shut, but is it still cold inside?"}},
            {"vi":"Vẫn lâu hỏng, nhờ hộp đậy kín","en":"It keeps just as well, as the box is closed","loi":{"vi":"Hộp kín để ngoài bàn ngày nóng có giữ thức ăn lâu được không?","en":"Would a closed box keep food for long on a table on a hot day?"}},
            {"vi":"Hỏng chậm hơn lúc có điện","en":"It spoils more slowly than with power","loi":{"vi":"Thức ăn dễ hỏng khi ấm hay khi lạnh?","en":"Does food spoil more easily when warm or when cold?"}}],
          {"vi":"Tủ lạnh giữ thức ăn lâu là nhờ lạnh. Khi ấm lên tới 28 °C, thức ăn biến đổi nhanh hơn. Thức ăn để như thế cả ngày thì hỏi người lớn, đừng nếm thử.","en":"A fridge keeps food longer because it is cold. At 28 °C, food changes faster. If food has been like that all day, ask a grown-up and do not taste it."},
          {"loai":"nhiet-ke","cot":[{"do":4,"nhan":{"vi":"Có điện","en":"Power on"}},{"do":28,"nhan":{"vi":"Mất điện","en":"Power off"}}],"alt":{"vi":"Hai nhiệt kế: lúc có điện chỉ 4 °C, sau khi mất điện chỉ 28 °C.","en":"Two thermometers: 4 °C with power and 28 °C after the power went off."}}),
        q("s5-ns-protect-tt7", "s5-new-substance", 3,
          {"vi":"Sau mùa mưa, Ngọc xem các đồ dùng ngoài sân rồi nhận xét như sơ đồ. Nhận xét nào về bài của Ngọc là đúng?","en":"After the rainy season, Ngoc looks at things in the yard and thinks as the chart shows. Which comment on Ngoc’s work is right?"},
          {"vi":"Sai bước 3, vì nhựa không có sắt nên không gỉ","en":"Wrong at step 3, because plastic has no iron, so it cannot rust"},
          [{"vi":"Sai bước 1, vì sắt gỉ vì cũ, không phải vì nước mưa","en":"Wrong at step 1, because iron rusts from age, not from rain","loi":{"vi":"Chiếc kéo cũ cất trong ngăn khô và chiếc kéo mới bỏ ngoài mưa, chiếc nào dễ gỉ?","en":"An old pair of scissors kept dry or a new pair left in the rain: which rusts more easily?"}},
            {"vi":"Sai bước 2, vì sơn chỉ để cho đẹp","en":"Wrong at step 2, because paint is only for looks","loi":{"vi":"Lớp sơn nằm giữa sắt và cái gì?","en":"What does the paint lie between: the iron and what else?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con tìm trong nhà một món đồ nhựa cũ. Nó có lớp bột nâu đỏ không?","en":"Find an old plastic thing at home. Does it have a reddish-brown powder on it?"}}],
          {"vi":"Gỉ nâu đỏ là do sắt gặp nước và không khí. Xô nhựa không có sắt nên không cần sơn chống gỉ.","en":"Reddish-brown rust forms when iron meets water and air. A plastic bucket has no iron, so it needs no paint against rust."},
          {"loai":"day","o":[{"vi":"Sắt gặp mưa nhiều nên gỉ","en":"Iron in the rain rusts"},{"vi":"Sơn kín thì nước không tới sắt","en":"Paint keeps water off iron"},{"vi":"Xô nhựa cũng cần sơn kẻo gỉ","en":"Plastic needs paint too"}],"alt":{"vi":"Dãy 3 bước: Sắt gặp mưa nhiều nên gỉ; Sơn kín thì nước không tới sắt; Xô nhựa cũng cần sơn kẻo gỉ.","en":"Three steps: Iron in the rain rusts; Paint keeps water off iron; Plastic needs paint too."}}),
        q("s5-ns-protect-tt8", "s5-new-substance", 0,
          {"vi":"Đun sôi thì đuổi bớt không khí trong nước. Bảng ghi hai cốc có đinh sắt giống nhau, do cô giáo chuẩn bị. Đinh trong cốc 2 thế nào so với cốc 1?","en":"Boiling drives air out of water. The table shows two cups with the same iron nails, set up by a teacher. How does the nail in cup 2 compare with cup 1?"},
          {"vi":"Lâu gỉ hơn nhiều","en":"It takes much longer to rust"},
          [{"vi":"Gỉ nhanh như cốc 1","en":"It rusts just as fast","loi":{"vi":"Cả hai đinh đều ở trong nước. Còn thứ gì nữa mà sắt cần để gỉ?","en":"Both nails are in water. What else does iron need to rust?"}},
            {"vi":"Gỉ nhanh hơn cốc 1","en":"It rusts faster","loi":{"vi":"Lớp dầu nổi trên mặt nước ngăn thứ gì đi vào?","en":"What does the oil on top keep out?"}},
            {"vi":"Tan dần vào nước","en":"It slowly dissolves in the water","loi":{"vi":"Con có thấy cái thìa, cái đinh nào tan trong nước như đường không?","en":"Have you ever seen a spoon or a nail dissolve in water like sugar?"}}],
          {"vi":"Sắt gỉ khi gặp cả nước và không khí. Nước đun sôi còn ít không khí, lớp dầu lại ngăn không khí vào thêm, nên đinh lâu gỉ.","en":"Iron rusts when it meets both water and air. Boiled water has little air, and the oil stops more getting in, so the nail takes long to rust."},
          {"loai":"bang","cot":[{"vi":"Cốc","en":"Cup"},{"vi":"Nước","en":"Water"}],"hang":[[{"vi":"Cốc 1","en":"Cup 1"},{"vi":"Nước máy, để hở","en":"Tap, open"}],[{"vi":"Cốc 2","en":"Cup 2"},{"vi":"Đun sôi, phủ dầu","en":"Boiled, oiled"}]],"alt":{"vi":"Bảng. Cốc: Cốc 1, Nước: Nước máy, để hở; Cốc: Cốc 2, Nước: Đun sôi, phủ dầu.","en":"Table. Cup: Cup 1, Water: Tap, open; Cup: Cup 2, Water: Boiled, oiled."}})
      ]
    },
    {
      id: "khoahoc5-tl-mach-dien", title: {"vi":"Khoa học 5 · Tìm chỗ nhầm, thử đổi: mạch điện","en":"Science 5 · Spot the slip, try a change: electric circuits"}, goal: GOAL,
      levels: [
        lv("s5-ec-loop", "Mạch kín và mạch hở", "Closed and open circuits"),
        lv("s5-ec-materials-safety", "Vật dẫn điện, cách điện và an toàn", "Conductors, insulators and safety")
      ],
      questions: [
        q("s5-ec-loop-tt5", "s5-circuit", 2,
          {"vi":"Bóng đèn trong mạch pin nhỏ 1,5 V đang sáng. Quân tả đường đi của dòng điện như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"A bulb in a small 1.5 V battery circuit is lit. Quan describes the path of the current as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 3, vì điện chạy hết vòng về cực kia","en":"Wrong at step 3, because the current goes all the way round"},
          [{"vi":"Sai bước 1, vì điện sinh ra từ công tắc","en":"Wrong at step 1, because the switch makes the electricity","loi":{"vi":"Tháo pin ra, chỉ để lại công tắc thì đèn có sáng không?","en":"Take the battery out and leave the switch. Does the bulb light?"}},
            {"vi":"Sai bước 2, vì đèn sáng nhờ điện có sẵn trong bóng","en":"Wrong at step 2, because the bulb has its own electricity inside","loi":{"vi":"Cầm riêng một bóng đèn trên tay, nó có tự sáng không?","en":"Hold a bulb on its own. Does it light by itself?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Tháo sợi dây nối từ đèn về pin. Đèn còn sáng không?","en":"Take off the wire from the bulb back to the battery. Does the bulb stay lit?"}}],
          {"vi":"Dòng điện phải đi trọn một vòng, qua đèn rồi về cực kia của pin. Vì thế tháo sợi dây về thì đèn tắt.","en":"The current must go all round the loop, through the bulb and back to the other end of the battery. That is why the bulb goes out without the return wire."},
          {"loai":"day","o":[{"vi":"Điện đi từ một đầu của pin","en":"Current leaves the battery"},{"vi":"Qua dây tới đèn, đèn sáng","en":"It lights the bulb"},{"vi":"Tới đèn thì hết điện","en":"It is used up at the bulb"}],"alt":{"vi":"Dãy 3 bước: Điện đi từ một đầu của pin; Qua dây tới đèn, đèn sáng; Tới đèn thì hết điện.","en":"Three steps: Current leaves the battery; It lights the bulb; It is used up at the bulb."}}),
        q("s5-ec-loop-tt6", "s5-circuit", 3,
          {"vi":"Mạch pin nhỏ 1,5 V nối thành một vòng theo thứ tự trong sơ đồ, hết vòng thì về lại đầu này của pin. Nếu dời công tắc sang nằm giữa bóng đèn và đầu kia của pin thì sao?","en":"A small 1.5 V circuit is joined in one loop in the order shown. If the switch is moved to between the bulb and the other end of the battery, what happens?"},
          {"vi":"Vẫn bật, tắt đèn như cũ","en":"It still turns the bulb on and off"},
          [{"vi":"Ngắt công tắc mà đèn vẫn sáng","en":"The bulb stays lit when it is open","loi":{"vi":"Lúc ngắt, vòng dây có còn kín không?","en":"When the switch is open, is the loop still closed?"}},
            {"vi":"Đóng công tắc mà đèn vẫn tắt","en":"The bulb stays off when it is closed","loi":{"vi":"Lúc đóng, vòng dây có chỗ nào hở không?","en":"When the switch is closed, is there a gap anywhere?"}},
            {"vi":"Đèn sáng yếu hơn trước","en":"The bulb is dimmer than before","loi":{"vi":"Dời chỗ công tắc thì viên pin và bóng đèn có đổi không?","en":"Do the battery and the bulb change when the switch moves?"}}],
          {"vi":"Trong một vòng dây, hở ở chỗ nào thì cả vòng cũng ngừng. Vì thế công tắc nằm trước hay sau bóng đèn đều được.","en":"In a single loop, a gap anywhere stops the whole loop. So the switch works before or after the bulb."},
          {"loai":"day","o":[{"vi":"Đầu này của pin","en":"One end of the battery"},{"vi":"Công tắc","en":"Switch"},{"vi":"Bóng đèn","en":"Bulb"},{"vi":"Đầu kia của pin","en":"The other end"}],"alt":{"vi":"Dãy 3 bước: Đầu này của pin; Công tắc; Bóng đèn; Đầu kia của pin.","en":"Three steps: One end of the battery; Switch; Bulb; The other end."}}),
        q("s5-ec-loop-tt7", "s5-circuit", 1,
          {"vi":"Đèn trong mạch pin nhỏ 1,5 V không sáng dù đã đóng công tắc. Bình tìm chỗ hỏng như sơ đồ. Nhận xét nào về bài của Bình là đúng?","en":"A bulb in a small 1.5 V circuit does not light even with the switch closed. Binh looks for the fault as the chart shows. Which comment on Binh’s work is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì đèn tắt thì chỉ có thể do pin","en":"Wrong at step 1, because only the battery could be the cause","loi":{"vi":"Con kể tên mọi thứ trên vòng dây. Thứ nào cũng có thể hỏng không?","en":"Name everything on the loop. Could any of them fail?"}},
            {"vi":"Sai bước 2, vì thay pin mới thì đèn phải sáng","en":"Wrong at step 2, because a new battery must light the bulb","loi":{"vi":"Pin mới, nhưng nếu dây bị đứt thì sao?","en":"The battery is new, but what if a wire is broken?"}},
            {"vi":"Sai bước 3, vì phải thay thêm một pin nữa","en":"Wrong at step 3, because another new battery is needed","loi":{"vi":"Pin mới rồi mà đèn vẫn tắt. Thứ chưa kiểm tra là những gì?","en":"The new battery did not help. What has not been checked yet?"}}],
          {"vi":"Đèn tắt có thể do pin, dây, công tắc hay bóng đèn. Mỗi lần chỉ thay một thứ thì biết chắc thứ đó có hỏng hay không.","en":"The cause may be the battery, a wire, the switch or the bulb. Changing one thing at a time shows whether that thing was at fault."},
          {"loai":"day","o":[{"vi":"Đèn tắt có thể do nhiều chỗ","en":"There may be many causes"},{"vi":"Thay pin mới, đèn vẫn tắt","en":"New battery, still no light"},{"vi":"Xem tiếp dây và bóng đèn","en":"Check the wires and the bulb"}],"alt":{"vi":"Dãy 3 bước: Đèn tắt có thể do nhiều chỗ; Thay pin mới, đèn vẫn tắt; Xem tiếp dây và bóng đèn.","en":"Three steps: There may be many causes; New battery, still no light; Check the wires and the bulb."}}),
        q("s5-ec-loop-tt8", "s5-circuit", 0,
          {"vi":"Trên một vòng dây dùng pin nhỏ có hai bóng đèn nối tiếp nhau, cả hai đang sáng. Nếu tháo một bóng ra khỏi đế thì bóng còn lại thế nào?","en":"One loop with small batteries has two bulbs, one after the other, and both are lit. If one bulb is taken out of its holder, what happens to the other?"},
          {"vi":"Tắt theo","en":"It goes out too"},
          [{"vi":"Vẫn sáng như cũ","en":"It stays just as bright","loi":{"vi":"Con lấy tay đi theo vòng dây. Tới chỗ đế trống thì còn đi tiếp được không?","en":"Follow the loop with a finger. Can you get past the empty holder?"}},
            {"vi":"Sáng hơn trước","en":"It gets brighter","loi":{"vi":"Điều này đúng khi vòng dây vẫn kín. Lúc này vòng có kín không?","en":"That would need a closed loop. Is it closed now?"}},
            {"vi":"Sáng yếu hơn trước","en":"It gets dimmer","loi":{"vi":"Khi có chỗ hở, dòng điện yếu đi hay không chạy nữa?","en":"With a gap, does the current get weaker or stop?"}}],
          {"vi":"Tháo một bóng thì vòng dây hở ở đế. Chỉ có một vòng nên dòng điện ngừng chạy, bóng kia cũng tắt.","en":"Taking out a bulb leaves a gap at its holder. There is only one loop, so the current stops and the other bulb goes out too."}),
        q("s5-ec-materials-safety-tt5", "s5-circuit", 3,
          {"vi":"Tú đoán xem một chiếc đĩa sứ khô nối vào khoảng thử của mạch pin nhỏ 1,5 V thì đèn có sáng không, như sơ đồ. Tú làm đúng hết chưa, hay sai ở đâu?","en":"Tu predicts whether a dry china plate placed in the gap of a small 1.5 V circuit lights the bulb, as the chart shows. Is it all correct, or where does Tu go wrong?"},
          {"vi":"Sai bước 1, vì nhiều vật cứng vẫn cách điện","en":"Wrong at step 1, because many hard things do not conduct"},
          [{"vi":"Sai bước 2, vì sứ dễ vỡ nên không phải vật cứng","en":"Wrong at step 2, because china breaks, so it is not hard","loi":{"vi":"Gõ nhẹ vào đĩa sứ, nó có lún xuống như cục tẩy không?","en":"Tap a china plate. Does it give way like a rubber?"}},
            {"vi":"Sai bước 3, vì vật dẫn điện thì làm đèn tắt","en":"Wrong at step 3, because a conductor turns the bulb off","loi":{"vi":"Vật dẫn điện lấp vào khoảng thử thì vòng dây kín hay hở?","en":"With a conductor in the gap, is the loop closed or open?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con kể vài vật cứng như viên gạch, cốc thuỷ tinh, cái thìa. Vật nào làm đèn sáng?","en":"Think of hard things: a brick, a glass, a metal spoon. Which would light the bulb?"}}],
          {"vi":"Dẫn điện hay không là do vật làm bằng gì, không phải do cứng hay mềm. Sứ khô cứng nhưng cách điện, nên đèn không sáng.","en":"What a thing is made of decides if it conducts, not how hard it is. Dry china is hard but does not conduct, so the bulb stays off."},
          {"loai":"day","o":[{"vi":"Vật cứng thì dẫn điện","en":"Hard things conduct"},{"vi":"Đĩa sứ cứng nên dẫn điện","en":"China is hard, so it conducts"},{"vi":"Vậy đèn sẽ sáng","en":"So the bulb will light"}],"alt":{"vi":"Dãy 3 bước: Vật cứng thì dẫn điện; Đĩa sứ cứng nên dẫn điện; Vậy đèn sẽ sáng.","en":"Three steps: Hard things conduct; China is hard, so it conducts; So the bulb will light."}}),
        q("s5-ec-materials-safety-tt6", "s5-circuit", 1,
          {"vi":"Một chiếc đinh sắt phủ kín sơn khô, loại sơn cách điện. Kẹp hai đầu dây của mạch pin nhỏ 1,5 V vào hai đầu đinh thì đèn tắt. Nếu chỉ cạo sạch sơn ở một đầu đinh thì đèn thế nào?","en":"An iron nail is covered in dry paint that does not conduct. With the wires of a small 1.5 V circuit clipped to its two ends, the bulb is off. If the paint is scraped off at only one end, what does the bulb do?"},
          {"vi":"Vẫn tắt","en":"It stays off"},
          [{"vi":"Sáng bình thường","en":"It lights normally","loi":{"vi":"Dòng điện vào được đinh ở một đầu. Còn đầu kia thì sao?","en":"Current can get in at one end. What about the other end?"}},
            {"vi":"Sáng, nhưng yếu","en":"It lights, but dimly","loi":{"vi":"Đầu còn sơn cho dòng điện qua một nửa hay chặn hẳn?","en":"Does the painted end let half the current through, or stop it?"}},
            {"vi":"Sáng rồi tắt dần","en":"It lights, then fades","loi":{"vi":"Lúc vừa kẹp vào, vòng dây đã kín chưa?","en":"When it is first clipped on, is the loop closed yet?"}}],
          {"vi":"Dòng điện phải vào ở đầu này và ra ở đầu kia. Một đầu còn sơn thì vòng dây vẫn hở, nên phải cạo sơn ở cả hai chỗ kẹp đèn mới sáng.","en":"Current must go in at one end and out at the other. With paint on one end the loop is still open. Both ends must be scraped for the bulb to light."}),
        q("s5-ec-materials-safety-tt7", "s5-circuit", 0,
          {"vi":"Mai nhìn ổ cắm điện trên tường rồi nghĩ như sơ đồ. Theo con, bài của Mai thế nào?","en":"Mai looks at a socket on the wall and thinks as the chart shows. What do you think of Mai’s work?"},
          {"vi":"Sai bước 2, vì bên trong lỗ cắm có kim loại mang điện","en":"Wrong at step 2, because the holes have live metal inside"},
          [{"vi":"Sai bước 1, vì nhựa khô vẫn cho điện chạy qua","en":"Wrong at step 1, because dry plastic lets current through","loi":{"vi":"Vỏ dây điện làm bằng gì, và để làm gì?","en":"What is the cover of a wire made of, and what is it for?"}},
            {"vi":"Sai bước 3, vì chỉ cần giữ khoảng cách khi trời mưa","en":"Wrong at step 3, because distance matters only when it rains","loi":{"vi":"Trời nắng thì trong ổ cắm có còn điện không?","en":"Is there still electricity in a socket on a sunny day?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Ổ cắm làm bằng mấy loại vật liệu? Phích cắm chạm vào phần nào để có điện?","en":"How many materials is a socket made of? Which part must a plug touch?"}}],
          {"vi":"Chỉ vỏ ngoài là nhựa. Trong lỗ cắm có kim loại nối với điện nhà, rất nguy hiểm. Không đưa tay hay đồ vật vào ổ cắm; thấy ổ cắm hỏng thì báo người lớn.","en":"Only the outside is plastic. Inside the holes is metal joined to mains electricity, which is very dangerous. Never put fingers or things into a socket, and tell a grown-up if one is broken."},
          {"loai":"day","o":[{"vi":"Nhựa khô là vật cách điện","en":"Dry plastic does not conduct"},{"vi":"Ổ cắm chỉ toàn là nhựa","en":"A socket is all plastic"},{"vi":"Không cần giữ khoảng cách","en":"No need to keep away"}],"alt":{"vi":"Dãy 3 bước: Nhựa khô là vật cách điện; Ổ cắm chỉ toàn là nhựa; Không cần giữ khoảng cách.","en":"Three steps: Dry plastic does not conduct; A socket is all plastic; No need to keep away."}}),
        q("s5-ec-materials-safety-tt8", "s5-circuit", 2,
          {"vi":"Đặt thước nhựa khô vào khoảng thử của mạch pin nhỏ 1,5 V thì đèn tắt. Nếu bọc kín thước bằng giấy nhôm rồi đặt vào như cũ thì đèn thế nào?","en":"With a dry plastic ruler in the gap of a small 1.5 V circuit, the bulb is off. If the ruler is wrapped all over in aluminium foil and put back, what does the bulb do?"},
          {"vi":"Sáng lên","en":"It lights up"},
          [{"vi":"Vẫn tắt","en":"It stays off","loi":{"vi":"Bên trong vẫn là nhựa. Nhưng dòng điện có cần đi qua bên trong không?","en":"There is still plastic inside. But does the current need to go through the inside?"}},
            {"vi":"Sáng rồi tắt dần","en":"It lights, then fades","loi":{"vi":"Lớp giấy nhôm có mất đi sau vài giây không?","en":"Does the foil go away after a few seconds?"}},
            {"vi":"Chớp tắt liên tục","en":"It keeps flashing","loi":{"vi":"Đèn chớp khi vòng dây lúc kín lúc hở. Ở đây có thế không?","en":"A bulb flashes if the loop opens and closes. Does that happen here?"}}],
          {"vi":"Giấy nhôm là kim loại nên dẫn điện. Dòng điện đi theo lớp giấy nhôm từ đầu này sang đầu kia, không cần qua phần nhựa.","en":"Foil is metal, so it conducts. The current goes along the foil from one end to the other and does not need the plastic."})
      ]
    },
    {
      id: "khoahoc5-tl-chat-dot", title: {"vi":"Khoa học 5 · Tìm chỗ nhầm, thử đổi: chất đốt","en":"Science 5 · Spot the slip, try a change: fuels"}, goal: GOAL,
      levels: [
        lv("s5-fu-types", "Các loại chất đốt và sự cháy", "Kinds of fuel and burning"),
        lv("s5-fu-save", "Dùng chất đốt tiết kiệm, an toàn", "Using fuel wisely and safely")
      ],
      questions: [
        q("s5-fu-types-tt5", "s5-fuels", 3,
          {"vi":"Nam tìm hiểu về rơm khô dùng để đun bếp rồi ghi như sơ đồ. Nam làm đúng hết chưa, hay sai ở đâu?","en":"Nam learns about dry straw used for cooking fires and writes what the chart shows. Is it all correct, or where does Nam go wrong?"},
          {"vi":"Sai bước 1, vì có chất đốt lấy từ cây cối","en":"Wrong at step 1, because some fuels come from plants"},
          [{"vi":"Sai bước 2, vì rơm không phải là chất đốt","en":"Wrong at step 2, because straw is not a fuel","loi":{"vi":"Người ta cho rơm vào bếp để làm gì?","en":"Why do people put straw in a cooking fire?"}},
            {"vi":"Sai bước 3, vì thứ lấy dưới đất có lại rất nhanh","en":"Wrong at step 3, because things from underground come back fast","loi":{"vi":"Than đá cần bao lâu mới hình thành: vài năm hay lâu hơn rất nhiều?","en":"How long does coal take to form: a few years or far longer?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con kể vài chất đốt rồi nói mỗi thứ lấy từ đâu.","en":"Name a few fuels and say where each one comes from."}}],
          {"vi":"Than đá, dầu mỏ và khí đốt lấy từ dưới đất. Rơm, củi lấy từ cây trồng, nên mùa lúa sau lại có rơm.","en":"Coal, oil and natural gas come from underground. Straw and firewood come from plants, so the next rice harvest brings more straw."},
          {"loai":"day","o":[{"vi":"Chất đốt nào cũng từ dưới đất","en":"All fuels are underground"},{"vi":"Rơm cũng từ dưới đất","en":"So straw is too"},{"vi":"Dùng hết rơm là không có lại","en":"Used straw never comes back"}],"alt":{"vi":"Dãy 3 bước: Chất đốt nào cũng từ dưới đất; Rơm cũng từ dưới đất; Dùng hết rơm là không có lại.","en":"Three steps: All fuels are underground; So straw is too; Used straw never comes back."}}),
        q("s5-fu-types-tt6", "s5-fuels", 0,
          {"vi":"Đống củi nhỏ ngoài sân đang cháy, củi còn nhiều. Nếu người lớn phủ cát khô thật dày, kín hết đống củi thì sao?","en":"A small pile of firewood is burning in a yard, with plenty of wood left. If a grown-up covers it completely with thick dry sand, what happens?"},
          {"vi":"Lửa tắt dù còn củi","en":"The fire goes out with wood left"},
          [{"vi":"Lửa chỉ tắt khi củi cháy hết","en":"It goes out only when the wood is gone","loi":{"vi":"Lửa cần củi. Ngoài củi, lửa còn cần gì ở xung quanh?","en":"A fire needs wood. What else does it need from around it?"}},
            {"vi":"Lửa vẫn cháy như cũ","en":"It burns just as before","loi":{"vi":"Cát lấp kín các khe. Thứ gì không vào được nữa?","en":"Sand fills all the gaps. What can no longer get in?"}},
            {"vi":"Cát cháy thay cho củi","en":"The sand burns instead of the wood","loi":{"vi":"Cát có phải là chất đốt không?","en":"Is sand a fuel?"}}],
          {"vi":"Lửa cần chất đốt và khí ô-xi trong không khí. Cát dày ngăn không khí tới củi nên lửa tắt. Dưới cát củi còn rất nóng, không lại gần.","en":"A fire needs fuel and oxygen from the air. Thick sand keeps air away, so the fire goes out. The wood below stays very hot, so keep away."}),
        q("s5-fu-types-tt7", "s5-fuels", 1,
          {"vi":"Hoa xếp loại ba chất đốt như sơ đồ. Theo con, bài của Hoa thế nào?","en":"Hoa sorts three fuels as the chart shows. What do you think of Hoa’s work?"},
          {"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong"},
          [{"vi":"Sai ý 1, vì xăng có mùi nên là chất khí","en":"Wrong at point 1, because petrol has a smell, so it is a gas","loi":{"vi":"Dầu ăn, nước mắm cũng có mùi. Chúng ở thể nào?","en":"Cooking oil and fish sauce smell too. Are they gases?"}},
            {"vi":"Sai ý 2, vì ga trong bình lỏng nên cháy ở thể lỏng","en":"Wrong at point 2, because gas is liquid in the bottle, so it burns as one","loi":{"vi":"Vặn bếp lên, thứ thoát ra ở vòi có chảy như nước không?","en":"When the cooker is on, does what comes out pour like water?"}},
            {"vi":"Sai ý 3, vì vỏ trấu nhỏ nên không phải thể rắn","en":"Wrong at point 3, because husks are too small to be solid","loi":{"vi":"Hạt cát cũng nhỏ. Mỗi hạt cát ở thể nào?","en":"Grains of sand are small too. Is each one a solid?"}}],
          {"vi":"Xăng lỏng, làm từ dầu mỏ. Ga bị nén trong bình thì lỏng, nhưng ra tới bếp thì cháy ở thể khí. Mỗi mảnh vỏ trấu là một vật rắn nhỏ, lấy từ hạt lúa.","en":"Petrol is a liquid made from oil. Gas is squeezed into a liquid in its bottle but burns as a gas at the cooker. Each husk is a small solid from a grain of rice."},
          {"loai":"day","o":[{"vi":"Xăng: thể lỏng, từ dầu mỏ","en":"Petrol: a liquid, from oil"},{"vi":"Ga bếp: cháy ở thể khí","en":"Cooker gas: burns as a gas"},{"vi":"Vỏ trấu: thể rắn, từ cây lúa","en":"Rice husks: solid, from plants"}],"alt":{"vi":"Dãy 3 bước: Xăng: thể lỏng, từ dầu mỏ; Ga bếp: cháy ở thể khí; Vỏ trấu: thể rắn, từ cây lúa.","en":"Three steps: Petrol: a liquid, from oil; Cooker gas: burns as a gas; Rice husks: solid, from plants."}}),
        q("s5-fu-types-tt8", "s5-fuels", 2,
          {"vi":"Người lớn định đun một khúc củi to, khô. Nếu chẻ chính khúc củi ấy thành nhiều thanh nhỏ rồi xếp thưa thì củi cháy thế nào?","en":"A grown-up plans to burn one big dry log. If the same log is split into many thin sticks and stacked loosely, how does it burn?"},
          {"vi":"Dễ bén lửa hơn, mau hết hơn","en":"Catches more easily, burns out sooner"},
          [{"vi":"Dễ bén lửa hơn, lâu hết hơn","en":"Catches more easily, lasts longer","loi":{"vi":"Nhiều chỗ cùng cháy một lúc thì củi hết nhanh hay chậm?","en":"If many parts burn at once, is the wood used up faster or slower?"}},
            {"vi":"Khó bén lửa hơn, lâu hết hơn","en":"Harder to light, lasts longer","loi":{"vi":"Que tăm và khúc gỗ to, thứ nào dễ bén lửa hơn?","en":"Which catches fire more easily: a toothpick or a big log?"}},
            {"vi":"Cháy y như khúc củi to","en":"Burns just like the big log","loi":{"vi":"Lượng gỗ như nhau. Còn phần gỗ chạm vào không khí thì sao?","en":"The amount of wood is the same. What about how much of it touches air?"}}],
          {"vi":"Chẻ nhỏ thì nhiều mặt gỗ chạm vào không khí hơn, nên dễ bén và cháy nhanh. Lượng gỗ không tăng nên mau hết.","en":"Splitting lets air touch more of the wood, so it catches and burns quickly. There is no more wood than before, so it is used up sooner."}),
        q("s5-fu-save-tt5", "s5-fuels", 0,
          {"vi":"Nồi canh của người lớn đã sôi. Vy nghĩ xem nên để lửa thế nào, như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"A grown-up’s pot of soup is boiling. Vy thinks about the flame as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 3, vì nước nóng như nhau thì chín nhanh như nhau","en":"Wrong at step 3, because water just as hot cooks just as fast"},
          [{"vi":"Sai bước 1, vì sôi rồi vẫn phải để lửa to","en":"Wrong at step 1, because a boiling pot still needs a big flame","loi":{"vi":"Vặn nhỏ mà mặt nước vẫn sủi thì nồi canh đã đủ nóng chưa?","en":"If the water still bubbles on a low flame, is the pot hot enough?"}},
            {"vi":"Sai bước 2, vì lửa nhỏ thì nước sôi nguội hơn","en":"Wrong at step 2, because boiling water is cooler on a low flame","loi":{"vi":"Đặt nhiệt kế vào nước sôi mạnh và nước sôi nhẹ, hai số có khác nhiều không?","en":"Would a thermometer read very differently in fast and gently boiling water?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Canh chín nhờ ngọn lửa to hay nhờ nước nóng? Nước ở hai cách nóng thế nào?","en":"Does the soup cook because the flame is big or because the water is hot? How hot is the water each way?"}}],
          {"vi":"Nước sôi mạnh hay sôi nhẹ đều nóng khoảng 100 °C, nên canh chín gần như nhau. Để lửa to chỉ làm nước bay hơi nhanh và tốn ga.","en":"Water is about 100 °C whether it boils fast or gently, so the soup cooks in about the same time. A big flame only boils water away and wastes gas."},
          {"loai":"day","o":[{"vi":"Vặn nhỏ, nước vẫn sôi nhẹ","en":"Low flame, still boiling"},{"vi":"Nước vẫn nóng khoảng 100 °C","en":"Water is still about 100 °C"},{"vi":"Canh sẽ lâu chín gấp đôi","en":"Soup takes twice as long"}],"alt":{"vi":"Dãy 3 bước: Vặn nhỏ, nước vẫn sôi nhẹ; Nước vẫn nóng khoảng 100 °C; Canh sẽ lâu chín gấp đôi.","en":"Three steps: Low flame, still boiling; Water is still about 100 °C; Soup takes twice as long."}}),
        q("s5-fu-save-tt6", "s5-fuels", 3,
          {"vi":"Người lớn pha nước tắm ấm 40 °C bằng cách đun cả chậu. Nước máy và nước đã phơi nắng nóng như trên nhiệt kế. Coi như nóng thêm mỗi độ tốn ga như nhau. Đun nước phơi nắng thì tốn ga bằng mấy phần so với nước máy?","en":"A grown-up heats a tub of bath water to 40 °C. The thermometers show tap water and water left in the sun. Say that each extra degree uses the same gas. How much gas does the sun-warmed water need, compared with tap water?"},
          {"vi":"Một phần tư","en":"One quarter"},
          [{"vi":"Một nửa","en":"One half","loi":{"vi":"Con tính xem mỗi loại nước phải nóng thêm bao nhiêu độ rồi so hai số đó.","en":"Work out how many degrees each kind of water must gain, then compare."}},
            {"vi":"Ba phần tư","en":"Three quarters","loi":{"vi":"Số này là phần ga bớt được hay phần ga phải dùng?","en":"Is this the gas saved or the gas used?"}},
            {"vi":"Bằng nhau","en":"Just the same","loi":{"vi":"Cuối cùng nước đều 40 °C. Còn lúc bắt đầu thì sao?","en":"Both end at 40 °C. What about where they start?"}}],
          {"vi":"Nước máy phải nóng thêm 40 − 20 = 20 độ, nước phơi nắng chỉ thêm 40 − 35 = 5 độ. 5 bằng một phần tư của 20. Nắng đã đun giúp phần còn lại.","en":"Tap water must gain 40 − 20 = 20 degrees, but sun-warmed water only 40 − 35 = 5. That is one quarter of 20. The sun did the rest."},
          {"loai":"nhiet-ke","cot":[{"do":20,"nhan":{"vi":"Nước máy","en":"Tap water"}},{"do":35,"nhan":{"vi":"Phơi nắng","en":"In the sun"}}],"alt":{"vi":"Hai nhiệt kế: nước máy 20 °C, nước phơi nắng 35 °C.","en":"Two thermometers: tap water at 20 °C, sun-warmed water at 35 °C."}}),
        q("s5-fu-save-tt7", "s5-fuels", 2,
          {"vi":"Đức nghe nói khí đốt lấy từ dưới đất rồi nghĩ như sơ đồ. Nhận xét nào về bài của Đức là đúng?","en":"Duc hears that natural gas comes from underground and thinks as the chart shows. Which comment on Duc’s work is right?"},
          {"vi":"Sai bước 1, vì khí đốt cần hàng triệu năm mới có","en":"Wrong at step 1, because gas takes millions of years to form"},
          [{"vi":"Sai bước 2, vì lấy lên rồi thì vài chục năm mới đầy lại","en":"Wrong at step 2, because it fills up again in a few decades","loi":{"vi":"Vài chục năm có đủ để khí đốt hình thành không?","en":"Are a few decades enough for natural gas to form?"}},
            {"vi":"Sai bước 3, vì tiết kiệm chỉ để đỡ tốn tiền","en":"Wrong at step 3, because saving is only about money","loi":{"vi":"Ngoài tiền, đốt ít đi thì không khí được gì?","en":"Apart from money, what does burning less do for the air?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con so thời gian khí đốt hình thành với thời gian một cái cây lớn lên.","en":"Compare how long gas takes to form with how long a tree takes to grow."}}],
          {"vi":"Than, dầu mỏ và khí đốt hình thành trong hàng triệu năm, nên dùng rồi coi như không có lại. Vì thế phải tiết kiệm và dùng thêm nguồn khác.","en":"Coal, oil and natural gas form over millions of years, so what we use does not come back in our time. That is why we save them and use other sources too."},
          {"loai":"day","o":[{"vi":"Khí đốt sinh ra nhanh như cỏ","en":"Gas forms as fast as grass"},{"vi":"Dùng tới đâu có lại tới đó","en":"Used gas is soon replaced"},{"vi":"Không cần tiết kiệm","en":"No need to save it"}],"alt":{"vi":"Dãy 3 bước: Khí đốt sinh ra nhanh như cỏ; Dùng tới đâu có lại tới đó; Không cần tiết kiệm.","en":"Three steps: Gas forms as fast as grass; Used gas is soon replaced; No need to save it."}}),
        q("s5-fu-save-tt8", "s5-fuels", 1,
          {"vi":"Người lớn định luộc khoai để cả củ to. Nếu cắt chính số khoai ấy thành miếng nhỏ rồi luộc cùng lượng nước, cùng cỡ lửa thì sao?","en":"A grown-up plans to boil big whole potatoes. If the same potatoes are cut into small pieces and boiled with the same water and flame, what changes?"},
          {"vi":"Mau chín hơn, đỡ tốn chất đốt","en":"Cooks sooner, uses less fuel"},
          [{"vi":"Mau chín hơn, tốn chất đốt như cũ","en":"Cooks sooner, uses the same fuel","loi":{"vi":"Bếp cháy ít phút hơn thì lượng chất đốt thế nào?","en":"If the cooker burns for fewer minutes, what about the fuel?"}},
            {"vi":"Lâu chín hơn, tốn thêm chất đốt","en":"Cooks later, uses more fuel","loi":{"vi":"Hơi nóng đi từ ngoài vào giữa miếng khoai. Miếng nào đi mau tới giữa hơn?","en":"Heat goes from the outside to the middle. In which piece does it get there sooner?"}},
            {"vi":"Lâu chín hơn, đỡ tốn chất đốt","en":"Cooks later, uses less fuel","loi":{"vi":"Cùng cỡ lửa mà đun lâu hơn thì có đỡ tốn được không?","en":"With the same flame for longer, could it use less fuel?"}}],
          {"vi":"Miếng nhỏ thì hơi nóng mau tới giữa nên mau chín. Cùng cỡ lửa, bớt phút đun là bớt chất đốt.","en":"In small pieces heat soon reaches the middle, so they cook sooner. With the same flame, fewer minutes mean less fuel."})
      ]
    },
    {
      id: "khoahoc5-tl-nang-luong-sach", title: {"vi":"Khoa học 5 · Tìm chỗ nhầm, thử đổi: nắng, gió và nước chảy","en":"Science 5 · Spot the slip, try a change: sun, wind and flowing water"}, goal: GOAL,
      levels: [
        lv("s5-ce-uses", "Dùng trực tiếp hay làm ra điện", "Direct use or making electricity"),
        lv("s5-ce-limits", "Lúc mạnh, lúc yếu và cách chọn", "Strong times, weak times and choices")
      ],
      questions: [
        q("s5-ce-uses-tt5", "s5-clean-energy", 1,
          {"vi":"Guồng tre bên suối có gắn các ống múc nước, không có máy phát điện. Chi tả cách nó làm việc như sơ đồ. Chi làm đúng hết chưa, hay sai ở đâu?","en":"A bamboo wheel by a stream has tubes that scoop water, but no generator. Chi describes how it works as the chart shows. Is it all correct, or where does Chi go wrong?"},
          {"vi":"Sai bước 1, vì guồng dùng thẳng sức nước, không ra điện","en":"Wrong at step 1, because the wheel uses the water directly"},
          [{"vi":"Sai bước 2, vì nước chảy không đưa được nước lên cao","en":"Wrong at step 2, because flowing water cannot lift water","loi":{"vi":"Guồng quay thì các ống đầy nước đi lên hay đứng yên?","en":"When the wheel turns, do the full tubes go up or stay still?"}},
            {"vi":"Sai bước 3, vì muốn làm ra điện thì phải có gió","en":"Wrong at step 3, because making electricity needs wind","loi":{"vi":"Nhà máy thuỷ điện dùng thứ gì để quay tua-bin?","en":"What turns the turbines in a hydroelectric station?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con tìm trong đề xem guồng có bộ phận nào làm ra điện không.","en":"Look in the question for a part that makes electricity."}}],
          {"vi":"Nước đẩy guồng quay, ống tre múc nước đưa lên cao rồi đổ vào máng. Không có máy phát nên không có điện, đó là dùng trực tiếp.","en":"The water turns the wheel, and the tubes lift water up and pour it into a channel. With no generator there is no electricity, so this is direct use."},
          {"loai":"day","o":[{"vi":"Guồng biến nước chảy thành điện","en":"It turns flow into electricity"},{"vi":"Điện đưa nước lên ruộng","en":"That lifts water to the fields"},{"vi":"Đây là một trạm thuỷ điện","en":"It is a hydro station"}],"alt":{"vi":"Dãy 3 bước: Guồng biến nước chảy thành điện; Điện đưa nước lên ruộng; Đây là một trạm thuỷ điện.","en":"Three steps: It turns flow into electricity; That lifts water to the fields; It is a hydro station."}}),
        q("s5-ce-uses-tt6", "s5-clean-energy", 2,
          {"vi":"Sơ đồ ghi cách đưa nước giếng lên bồn ở một trang trại. Nếu thay bằng một cối xay gió có trục nối thẳng vào máy bơm thì trang trại bơm nước bằng cách nào?","en":"The chart shows how a farm lifts well water into a tank. If a windmill with its shaft joined straight to the pump is used instead, how does the farm pump water?"},
          {"vi":"Dùng gió, không cần điện","en":"With wind, without electricity"},
          [{"vi":"Dùng gió, phải qua điện","en":"With wind, through electricity","loi":{"vi":"Trục cối xay nối vào đâu? Có máy phát điện ở giữa không?","en":"What is the shaft joined to? Is there a generator in between?"}},
            {"vi":"Dùng nắng, không cần điện","en":"With sunlight, without electricity","loi":{"vi":"Thứ gì đẩy cánh cối xay quay?","en":"What pushes the windmill’s sails round?"}},
            {"vi":"Dùng nắng, phải qua điện","en":"With sunlight, through electricity","loi":{"vi":"Đây là cách cũ trong sơ đồ. Cách mới có tấm pin không?","en":"This is the old way in the chart. Does the new way have a solar panel?"}}],
          {"vi":"Gió quay cánh, trục quay kéo máy bơm chạy ngay. Không có khúc nào làm ra điện, nên đây là dùng trực tiếp sức gió.","en":"Wind turns the sails, and the turning shaft drives the pump at once. No part makes electricity, so this is direct use of wind."},
          {"loai":"day","o":[{"vi":"Nắng","en":"Sunlight"},{"vi":"Tấm pin mặt trời","en":"Solar panel"},{"vi":"Điện","en":"Electricity"},{"vi":"Máy bơm","en":"Pump"}],"alt":{"vi":"Dãy 3 bước: Nắng; Tấm pin mặt trời; Điện; Máy bơm.","en":"Three steps: Sunlight; Solar panel; Electricity; Pump."}}),
        q("s5-ce-uses-tt7", "s5-clean-energy", 3,
          {"vi":"Bảo tả cách nhà máy thuỷ điện làm ra điện như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Bao describes how a hydroelectric station makes electricity as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 3, vì tua-bin làm quay máy phát điện","en":"Wrong at step 3, because the turbine turns a generator"},
          [{"vi":"Sai bước 1, vì nước hồ phải đứng yên mới có điện","en":"Wrong at step 1, because the lake water must stay still","loi":{"vi":"Nước đứng yên có đẩy được cánh quạt giấy không?","en":"Can still water push a paper wheel round?"}},
            {"vi":"Sai bước 2, vì chỉ có gió mới quay được tua-bin","en":"Wrong at step 2, because only wind can turn a turbine","loi":{"vi":"Con đưa một chong chóng vào dưới vòi nước. Nó có quay không?","en":"Hold a small pinwheel under a tap. Does it turn?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Ở nhà máy này có khúc nào cần nước nóng lên không?","en":"Does any part of this station need the water to get hot?"}}],
          {"vi":"Nước đẩy tua-bin, tua-bin làm quay máy phát, máy phát làm ra điện. Nước không cần nóng lên và chảy tiếp xuống sông.","en":"The water turns the turbine, the turbine turns a generator, and the generator makes electricity. The water need not get hot and flows on down the river."},
          {"loai":"day","o":[{"vi":"Nước từ hồ cao chảy xuống","en":"Water runs down from the lake"},{"vi":"Nước đẩy tua-bin quay","en":"It turns the turbine"},{"vi":"Nước nóng lên thành điện","en":"Water heats up into electricity"}],"alt":{"vi":"Dãy 3 bước: Nước từ hồ cao chảy xuống; Nước đẩy tua-bin quay; Nước nóng lên thành điện.","en":"Three steps: Water runs down from the lake; It turns the turbine; Water heats up into electricity."}}),
        q("s5-ce-uses-tt8", "s5-clean-energy", 0,
          {"vi":"Mái nhà ngoài đảo có một bình nước nóng mặt trời và một tấm pin mặt trời, nhà không có nguồn điện nào khác. Nếu tấm pin bị hỏng thì vào trưa nắng, nhà ấy có gì?","en":"A house on an island has a solar water heater and a solar panel on its roof, and no other electricity. If the panel breaks, what does the house have at a sunny noon?"},
          {"vi":"Có nước nóng, không có điện","en":"Hot water, but no electricity"},
          [{"vi":"Có điện, không có nước nóng","en":"Electricity, but no hot water","loi":{"vi":"Thứ nào trên mái làm ra điện? Nó còn chạy không?","en":"Which thing on the roof makes electricity? Is it still working?"}},
            {"vi":"Không có cả hai","en":"Neither of them","loi":{"vi":"Bình nước nóng cần điện hay cần nắng?","en":"Does the water heater need electricity or sunlight?"}},
            {"vi":"Vẫn có cả hai","en":"Both of them","loi":{"vi":"Bình nước nóng có làm ra điện thay tấm pin được không?","en":"Can the water heater make electricity in place of the panel?"}}],
          {"vi":"Bình nước nóng dùng thẳng hơi nóng của nắng nên vẫn làm việc. Điện chỉ do tấm pin làm ra, nên tấm pin hỏng thì mất điện.","en":"The heater uses the sun’s heat directly, so it still works. Only the panel made electricity, so there is none when it breaks."}),
        q("s5-ce-limits-tt5", "s5-clean-energy", 2,
          {"vi":"Biểu đồ ghi số phần điện một trạm gió làm ra (số minh hoạ). Tuấn nhận xét. Bước 1: tháng 1 được 12 phần. Bước 2: tháng nào cũng được chừng ấy. Bước 3: vậy không cần nguồn điện nào khác. Theo con, bài của Tuấn thế nào?","en":"The chart shows the parts of electricity a wind station makes (example numbers). Tuan says: Step 1: January gives 12 parts. Step 2: every month gives about that much. Step 3: so no other source is needed. What do you think of Tuan’s work?"},
          {"vi":"Sai bước 2, vì có tháng chỉ được 4 phần","en":"Wrong at step 2, because one month gives only 4 parts"},
          [{"vi":"Sai bước 1, vì tháng 1 chỉ được 10 phần","en":"Wrong at step 1, because January gives only 10 parts","loi":{"vi":"Con dóng từ đỉnh cột sang trái xem chạm vạch nào.","en":"Look straight across from the top of the bar. Which line does it meet?"}},
            {"vi":"Sai bước 3, vì gió có lúc yếu nên phải bỏ trạm gió","en":"Wrong at step 3, because wind is weak at times, so close the station","loi":{"vi":"Những tháng gió mạnh, trạm có ích không?","en":"Is the station useful in windy months?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con xem hết bốn cột rồi mới kết luận cho cả năm.","en":"Look at all four bars before you decide about the whole year."}}],
          {"vi":"Các tháng được 12, 4, 10 và 6 phần, khác nhau nhiều. Không lấy một tháng nhiều gió để nói cho cả năm, nên vẫn cần thêm nguồn khác.","en":"The months give 12, 4, 10 and 6 parts, which are very different. One windy month does not speak for the year, so other sources are still needed."},
          {"loai":"cot","donVi":{"vi":"phần","en":"parts"},"vach":2,"cot":[{"so":12,"nhan":{"vi":"Tháng 1","en":"January"}},{"so":4,"nhan":{"vi":"Tháng 4","en":"April"}},{"so":10,"nhan":{"vi":"Tháng 7","en":"July"}},{"so":6,"nhan":{"vi":"Tháng 10","en":"October"}}],"alt":{"vi":"Biểu đồ cột, đơn vị phần, mỗi vạch 2: Tháng 1 12, Tháng 4 4, Tháng 7 10, Tháng 10 6.","en":"Bar chart in parts, 2 per mark: January 12, April 4, July 10, October 6."}}),
        q("s5-ce-limits-tt6", "s5-clean-energy", 1,
          {"vi":"Biểu đồ tranh ghi số phần điện (số minh hoạ) một tấm pin mặt trời làm ra trong ngày nắng. Nếu nhà cao mới xây che hết nắng của tấm pin vào buổi chiều, coi như lúc ấy không có điện, thì cả ngày được mấy phần?","en":"The picture chart shows the parts of electricity (example numbers) a solar panel makes on a sunny day. If a tall new building blocks all its afternoon sun, so that it makes none then, how many parts does it make in a day?"},
          {"vi":"16 phần","en":"16 parts"},
          [{"vi":"18 phần","en":"18 parts","loi":{"vi":"Cả ngày lúc đầu là 20 phần. Mỗi hình trên biểu đồ là mấy phần?","en":"The whole day was 20 parts. How many parts does each picture stand for?"}},
            {"vi":"8 phần","en":"8 parts","loi":{"vi":"Đây là số hình còn lại. Con đổi ra số phần điện.","en":"This is the number of pictures left. Change it into parts."}},
            {"vi":"4 phần","en":"4 parts","loi":{"vi":"Đây là phần điện mất đi. Đề hỏi phần còn lại.","en":"This is what is lost. The question asks what is still made."}}],
          {"vi":"Sáng 3 × 2 = 6 phần, trưa 5 × 2 = 10 phần. Buổi chiều không có, nên cả ngày được 6 + 10 = 16 phần. Vì thế nên chọn chỗ lắp thoáng nắng.","en":"Morning gives 3 × 2 = 6 parts and noon 5 × 2 = 10. With none in the afternoon, the day gives 6 + 10 = 16. That is why panels need an open, sunny place."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"phần","en":"parts"},"hang":[{"soHinh":3,"nhan":{"vi":"Sáng","en":"Morning"}},{"soHinh":5,"nhan":{"vi":"Trưa","en":"Noon"}},{"soHinh":2,"nhan":{"vi":"Chiều","en":"Afternoon"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 2 phần: Sáng 3 hình, Trưa 5 hình, Chiều 2 hình.","en":"Picture chart, each picture is 2 parts: Morning 3 pictures, Noon 5 pictures, Afternoon 2 pictures."}}),
        q("s5-ce-limits-tt7", "s5-clean-energy", 0,
          {"vi":"Một xã muốn dựng tua-bin gió. An nghĩ cách chọn chỗ như sơ đồ. Nhận xét nào về bài của An là đúng?","en":"A village wants to put up a wind turbine. An thinks about choosing the place as the chart shows. Which comment on An’s work is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì chỗ thấp khuất gió thì hợp hơn","en":"Wrong at step 1, because a low, sheltered place is better","loi":{"vi":"Thả diều ở đồi trống và ở chỗ khuất, chỗ nào diều bay lên được?","en":"Where would a kite fly: on an open hill or in a sheltered place?"}},
            {"vi":"Sai bước 2, vì tua-bin to thì gió yếu cũng đủ","en":"Wrong at step 2, because a big turbine works without much wind","loi":{"vi":"Cánh càng to thì càng nặng. Thứ gì đẩy nó quay?","en":"Bigger blades are heavier. What pushes them round?"}},
            {"vi":"Sai bước 3, vì đo một ngày nhiều gió là đủ","en":"Wrong at step 3, because measuring on one windy day is enough","loi":{"vi":"Ngày mai và mùa sau gió có chắc như hôm nay không?","en":"Will tomorrow and next season surely be as windy as today?"}}],
          {"vi":"Tua-bin quay nhờ gió nên cần chỗ thoáng. Gió đổi theo ngày, theo mùa, nên phải đo nhiều tháng mới biết chỗ ấy có hợp không.","en":"A turbine turns by wind, so it needs an open place. Wind changes by day and season, so it takes many months of measuring to know if a place is right."},
          {"loai":"day","o":[{"vi":"Tìm nơi thoáng, nhiều gió","en":"Find an open, windy place"},{"vi":"Gió yếu quá thì cánh không quay","en":"Too little wind turns nothing"},{"vi":"Đo gió nhiều tháng rồi chọn","en":"Measure for months, then choose"}],"alt":{"vi":"Dãy 3 bước: Tìm nơi thoáng, nhiều gió; Gió yếu quá thì cánh không quay; Đo gió nhiều tháng rồi chọn.","en":"Three steps: Find an open, windy place; Too little wind turns nothing; Measure for months, then choose."}}),
        q("s5-ce-limits-tt8", "s5-clean-energy", 3,
          {"vi":"Một nơi định đặt 100 tấm pin mặt trời trên ruộng lúa. Nếu đặt 100 tấm ấy trên mái nhà xưởng gần đó, nắng cũng tốt như vậy, thì thế nào?","en":"A place plans to put 100 solar panels on a rice field. If the same 100 panels go on the roof of a workshop nearby, with sun just as good, what changes?"},
          {"vi":"Điện như cũ, vẫn còn ruộng","en":"Same electricity, the field is kept"},
          [{"vi":"Điện như cũ, vẫn mất ruộng","en":"Same electricity, the field is lost","loi":{"vi":"Tấm pin nằm trên mái thì có chiếm chỗ trồng lúa không?","en":"If the panels are on a roof, do they take up the rice field?"}},
            {"vi":"Ít điện hẳn, vẫn còn ruộng","en":"Far less electricity, the field is kept","loi":{"vi":"Số tấm pin và nắng có đổi không?","en":"Do the number of panels and the sunlight change?"}},
            {"vi":"Nhiều điện hẳn, vẫn mất ruộng","en":"Far more electricity, the field is lost","loi":{"vi":"Mái nhà cao hơn ruộng một chút. Nắng có mạnh hơn hẳn không?","en":"A roof is a little higher than a field. Is the sun much stronger there?"}}],
          {"vi":"Cùng số tấm và nắng tốt như nhau thì lượng điện như nhau. Đặt trên mái không chiếm đất, nên ruộng vẫn trồng lúa được.","en":"The same panels in equally good sun give the same electricity. On a roof they take no land, so rice can still grow in the field."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5TimLoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);

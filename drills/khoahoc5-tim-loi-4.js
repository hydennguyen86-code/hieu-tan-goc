/* Bộ luyện Khoa học 5 tìm chỗ nhầm và đổi một dữ kiện, phần 4: 2 kĩ năng, mỗi kĩ năng 4 câu (tt5, tt7: bài làm của bạn đúng chưa, nhầm ở đâu; tt6, tt8: đổi một điều thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude đọc và làm lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-khoahoc5-tim-loi-4.test.js.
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

  KL.khoahoc5TimLoi4Drills = [
    {
      id: "khoahoc5-tl-vi-khuan", title: {"vi":"Khoa học 5 · Tìm chỗ nhầm, thử đổi: vi khuẩn quanh ta","en":"Science 5 · Spot the slip, try a change: bacteria around us"}, goal: GOAL,
      levels: [
        lv("s5-ba-roles", "Vi khuẩn sinh sôi, có ích và có hại", "How bacteria grow, help and harm"),
        lv("s5-ba-hygiene", "Giữ tay sạch, thức ăn an toàn", "Clean hands, safe food")
      ],
      questions: [
        q("s5-ba-roles-tt5", "s5-bacteria", 2,
          {"vi":"Kiên ghi ba ý về vi khuẩn trong đất vườn như sơ đồ. Kiên làm đúng hết chưa, hay sai ở đâu?","en":"Kien writes three ideas about bacteria in garden soil, as the chart shows. Is it all correct, or where does Kien go wrong?"},
          {"vi":"Sai bước 2, vì có nhiều vi khuẩn có ích","en":"Wrong at step 2, because many bacteria are helpful"},
          [{"vi":"Sai bước 1, vì nhìn kĩ thì mắt vẫn thấy vi khuẩn","en":"Wrong at step 1, because you can see them if you look closely","loi":{"vi":"Bàn tay trông sạch thì có chắc là không còn vi khuẩn không?","en":"If a hand looks clean, is it surely free of bacteria?"}},
            {"vi":"Sai bước 3, vì đất không có vi khuẩn để diệt","en":"Wrong at step 3, because there are no bacteria in soil to kill","loi":{"vi":"Vi khuẩn sống ở những đâu quanh ta?","en":"Where around us do bacteria live?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Lá rụng ngoài vườn mục dần thành phân bón nhờ gì?","en":"What turns fallen leaves into plant food in the garden?"}}],
          {"vi":"Trong đất có nhiều vi khuẩn có ích, giúp lá rụng mục thành phân bón cho cây. Diệt sạch thì cây mất nguồn giúp đỡ ấy. Chơi đất xong, con vẫn rửa tay bằng xà phòng.","en":"Soil has many helpful bacteria. They turn fallen leaves into plant food. If they were all killed, plants would lose that help. You still wash your hands with soap after playing in soil."},
          {"loai":"day","o":[{"vi":"Vi khuẩn nhỏ, mắt không thấy","en":"Bacteria are too small to see"},{"vi":"Vi khuẩn nào cũng gây hại","en":"All bacteria are harmful"},{"vi":"Vậy phải diệt sạch trong đất","en":"So kill them all in the soil"}],"alt":{"vi":"Dãy 3 bước: Vi khuẩn nhỏ, mắt không thấy; Vi khuẩn nào cũng gây hại; Vậy phải diệt sạch trong đất.","en":"Three steps: Bacteria are too small to see; All bacteria are harmful; So kill them all in the soil."}}),
        q("s5-ba-roles-tt6", "s5-bacteria", 3,
          {"vi":"Người lớn trộn sữa chua mồi vào sữa rồi ủ ấm thì được sữa chua. Hộp sữa mở nắp bỏ quên trên bàn ấm cả ngày cũng có vị chua. Uống hộp sữa ấy được không?","en":"A grown-up mixes starter yoghurt into milk and keeps it warm to make yoghurt. An open box of milk forgotten on a warm table all day turns sour too. Is that milk safe to drink?"},
          {"vi":"Không, vì không biết loại vi khuẩn nào đã tăng","en":"No, as we do not know which bacteria grew"},
          [{"vi":"Có, vì có vị chua là có vi khuẩn có ích","en":"Yes, as a sour taste means helpful bacteria","loi":{"vi":"Cơm thiu cũng chua. Cơm ấy có ăn được không?","en":"Spoiled rice is sour too. Can you eat that rice?"}},
            {"vi":"Có, vì sữa cũng được giữ ấm như khi ủ","en":"Yes, as it was kept warm in the same way","loi":{"vi":"Chỗ ấm chỉ giúp vi khuẩn có ích thôi à?","en":"Does a warm place help only the helpful bacteria?"}},
            {"vi":"Không, vì vi khuẩn nào trong sữa cũng có hại","en":"No, as all bacteria in milk are harmful","loi":{"vi":"Sữa chua mồi có gì mà làm được sữa chua?","en":"What is in the starter that makes yoghurt?"}}],
          {"vi":"Khi làm sữa chua, người lớn cho sẵn vi khuẩn có ích vào. Hộp sữa bỏ quên thì vi khuẩn nào cũng có thể tăng, kể cả loại có hại. Con đừng nếm, hãy báo người lớn.","en":"To make yoghurt, a grown-up puts helpful bacteria in. In forgotten milk, any bacteria may grow, even harmful ones. Do not taste it. Tell a grown-up."}),
        q("s5-ba-roles-tt7", "s5-bacteria", 0,
          {"vi":"Mai lập bảng xem vi khuẩn tăng nhanh hay chậm. Ý 1, 2, 3 là ba dòng của bảng, từ trên xuống. Theo con, bài của Mai thế nào?","en":"Mai makes a table of how fast bacteria grow. Points 1, 2 and 3 are the three rows, from top to bottom. What do you think of Mai’s work?"},
          {"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong"},
          [{"vi":"Sai ý 1, vì cứ chỗ ấm là vi khuẩn tăng nhanh","en":"Wrong at point 1, because bacteria always grow fast in the warm","loi":{"vi":"Ngoài ấm, vi khuẩn còn cần những gì?","en":"Besides warmth, what else do bacteria need?"}},
            {"vi":"Sai ý 2, vì cháo đã nấu chín thì không còn vi khuẩn","en":"Wrong at point 2, because cooked porridge can have no bacteria","loi":{"vi":"Cháo để ngoài một lúc thì vi khuẩn từ xung quanh có rơi vào không?","en":"If porridge is left out, can bacteria get in from around it?"}},
            {"vi":"Sai ý 3, vì cứ có nước là vi khuẩn tăng nhanh","en":"Wrong at point 3, because bacteria always grow fast when it is wet","loi":{"vi":"Vì sao người ta cất canh vào tủ lạnh?","en":"Why do people keep soup in the fridge?"}}],
          {"vi":"Vi khuẩn tăng nhanh khi có đủ ấm, ẩm và thức ăn. Đậu khô thiếu ẩm, canh lạnh thiếu ấm nên đều chậm. Cả ba dòng đều đúng.","en":"Bacteria grow fast when they have warmth, wetness and food. Dry beans lack water and cold soup lacks warmth, so both are slow. All three rows are right."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Food"},{"vi":"Chỗ để","en":"Place"},{"vi":"Tăng","en":"Growth"}],"hang":[[{"vi":"Đậu khô","en":"Dry beans"},{"vi":"Ấm, khô","en":"Warm, dry"},{"vi":"Chậm","en":"Slow"}],[{"vi":"Cháo","en":"Porridge"},{"vi":"Ấm, ẩm","en":"Warm, wet"},{"vi":"Nhanh","en":"Fast"}],[{"vi":"Canh","en":"Soup"},{"vi":"Lạnh, ẩm","en":"Cold, wet"},{"vi":"Chậm","en":"Slow"}]],"alt":{"vi":"Bảng. Món: Đậu khô, Chỗ để: Ấm, khô, Tăng: Chậm; Món: Cháo, Chỗ để: Ấm, ẩm, Tăng: Nhanh; Món: Canh, Chỗ để: Lạnh, ẩm, Tăng: Chậm.","en":"Table. Food: Dry beans, Place: Warm, dry, Growth: Slow; Food: Porridge, Place: Warm, wet, Growth: Fast; Food: Soup, Place: Cold, wet, Growth: Slow."}}),
        q("s5-ba-roles-tt8", "s5-bacteria", 1,
          {"vi":"Lọ hạt điều rang khô, đậy kín, để ở bếp ấm giữ được lâu. Nếu lỡ làm đổ nước vào lọ rồi đậy kín như cũ thì vi khuẩn trong lọ thế nào?","en":"A closed jar of dry roasted cashews keeps well in a warm kitchen. If water is spilled into the jar and it is closed again, what happens to the bacteria inside?"},
          {"vi":"Tăng nhanh hơn trước","en":"They grow faster than before"},
          [{"vi":"Vẫn tăng chậm nhờ nắp kín","en":"They still grow slowly, thanks to the lid","loi":{"vi":"Nắp ngăn thứ bên ngoài. Còn vi khuẩn có sẵn trong lọ thì sao?","en":"The lid keeps things out. What about bacteria already inside?"}},
            {"vi":"Ít đi vì bị nước rửa trôi","en":"There are fewer, as water washes them off","loi":{"vi":"Nước ấy có chảy ra khỏi lọ không?","en":"Does that water leave the jar?"}},
            {"vi":"Vẫn tăng chậm vì bếp vẫn ấm như cũ","en":"They still grow slowly, as it is just as warm","loi":{"vi":"Lúc trước, ở chỗ ấm mà hạt vẫn lâu hỏng là nhờ đâu?","en":"It was warm before too. What kept the nuts from spoiling?"}}],
          {"vi":"Trước đây lọ có ấm và có thức ăn, chỉ thiếu ẩm. Thêm nước là đủ cả ba điều, nên vi khuẩn sinh sôi nhanh.","en":"Before, the jar had warmth and food but no water. With water added, all three are there, so bacteria multiply fast."}),
        q("s5-ba-hygiene-tt5", "s5-bacteria", 3,
          {"vi":"Bát cơm để trên bàn từ sáng tới chiều, trời nóng. Nam nghĩ như sơ đồ. Nhận xét nào về bài của Nam là đúng?","en":"A bowl of rice was left on the table from morning to afternoon on a hot day. Nam thinks as the chart shows. Which comment on Nam’s work is right?"},
          {"vi":"Sai bước 1, vì không mùi lạ chưa chắc an toàn","en":"Wrong at step 1, because no odd smell does not mean safe"},
          [{"vi":"Sai bước 2, vì phải để ngoài thêm cho cơm nguội hẳn","en":"Wrong at step 2, because it should stay out longer to cool fully","loi":{"vi":"Cơm để ngoài từ sáng. Bây giờ còn nóng không?","en":"The rice has been out since morning. Is it still hot?"}},
            {"vi":"Sai bước 3, vì hâm nóng làm vi khuẩn tăng thêm","en":"Wrong at step 3, because heating it makes bacteria grow","loi":{"vi":"Đun thật nóng và để âm ấm có giống nhau không?","en":"Is heating until very hot the same as leaving it just warm?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cơm đã ở chỗ nóng bao lâu? Vi khuẩn cần những gì để tăng nhanh?","en":"How long was the rice in the heat? What do bacteria need to grow fast?"}}],
          {"vi":"Thức ăn nấu chín không nên để chỗ ấm quá 2 giờ. Cơm để từ sáng tới chiều có thể đã nhiều vi khuẩn mà chưa có mùi. Con không nếm, hãy báo người lớn bỏ đi.","en":"Cooked food should not stay in a warm place for more than 2 hours. Rice left from morning to afternoon may be full of bacteria with no smell yet. Do not taste it. Ask a grown-up to throw it away."},
          {"loai":"day","o":[{"vi":"Không có mùi lạ, vậy còn tốt","en":"No odd smell, so it is fine"},{"vi":"Cất vào ngăn mát","en":"Put it in the fridge"},{"vi":"Bữa tối hâm nóng rồi ăn","en":"Heat it up for dinner"}],"alt":{"vi":"Dãy 3 bước: Không có mùi lạ, vậy còn tốt; Cất vào ngăn mát; Bữa tối hâm nóng rồi ăn.","en":"Three steps: No odd smell, so it is fine; Put it in the fridge; Heat it up for dinner."}}),
        q("s5-ba-hygiene-tt6", "s5-bacteria", 0,
          {"vi":"Người lớn nấu súp rồi để một nửa trong nồi lớn, một nửa chia ra hộp nhỏ, đem cất ngăn mát cùng lúc. Nhiệt kế ghi độ nóng của súp sau 2 giờ (giả sử). Vi khuẩn ở đâu tăng ít hơn?","en":"A grown-up makes soup, leaves half in a big pot, puts half in small boxes and puts them all in the fridge together. The thermometers show the soup 2 hours later (made-up numbers). Where do bacteria grow less?"},
          {"vi":"Hộp nhỏ, vì súp mau lạnh hơn","en":"The small boxes, as the soup cools sooner"},
          [{"vi":"Nồi lớn, vì súp còn ấm","en":"The big pot, as the soup is still warm","loi":{"vi":"Âm ấm như thế thì vi khuẩn thích hay không thích?","en":"Do bacteria like it when it is just warm?"}},
            {"vi":"Như nhau, vì cùng một loại súp","en":"The same, as it is the same soup","loi":{"vi":"Cùng loại súp, nhưng hai nhiệt kế có chỉ giống nhau không?","en":"It is the same soup, but do the two thermometers agree?"}},
            {"vi":"Như nhau, vì đều ở trong tủ lạnh","en":"The same, as both are in the fridge","loi":{"vi":"Vào tủ rồi thì mọi thứ lạnh ngay lập tức à?","en":"Does everything turn cold the moment it goes in?"}}],
          {"vi":"Sau 2 giờ, hộp nhỏ đã xuống 16 °C còn nồi lớn vẫn ấm 44 °C. Súp càng ở lâu trong khoảng ấm thì vi khuẩn càng tăng nhiều, nên người ta chia nhỏ cho mau lạnh.","en":"After 2 hours the small boxes are down to 16 °C, but the big pot is still warm at 44 °C. The longer soup stays warm, the more bacteria grow. That is why people split it up to cool it sooner."},
          {"loai":"nhiet-ke","cot":[{"do":44,"nhan":{"vi":"Nồi lớn","en":"Big pot"}},{"do":16,"nhan":{"vi":"Hộp nhỏ","en":"Small box"}}],"alt":{"vi":"Hai nhiệt kế sau 2 giờ: nồi lớn 44 °C, hộp nhỏ 16 °C.","en":"Two thermometers after 2 hours: big pot 44 °C, small box 16 °C."}}),
        q("s5-ba-hygiene-tt7", "s5-bacteria", 2,
          {"vi":"Buổi sáng, Thảo làm với hộp sữa tươi phải giữ lạnh như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"In the morning, Thao does this with a box of fresh milk that must be kept cold. Check each step: is this work right?"},
          {"vi":"Sai bước 3, vì mở nắp rồi vẫn phải giữ lạnh","en":"Wrong at step 3, because opened milk must still be kept cold"},
          [{"vi":"Sai bước 1, vì hộp chưa mở thì để đâu cũng được","en":"Wrong at step 1, because an unopened box can go anywhere","loi":{"vi":"Đề nói hộp sữa này phải giữ thế nào?","en":"How does the question say this milk must be kept?"}},
            {"vi":"Sai bước 2, vì đã mở là phải uống hết cả hộp","en":"Wrong at step 2, because once opened, it must all be drunk","loi":{"vi":"Phần sữa còn lại có cách nào giữ thêm được không?","en":"Is there a way to keep the rest a little longer?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Từng bước, hộp sữa đang ở chỗ lạnh hay chỗ ấm?","en":"At each step, is the milk in a cold place or a warm one?"}}],
          {"vi":"Sữa có nước và thức ăn cho vi khuẩn. Để trên bàn ấm tới tối là đủ cả ba điều nên vi khuẩn tăng nhanh. Rót xong phải cất ngay vào ngăn mát.","en":"Milk has water and food for bacteria. On a warm table until evening, they have all three things and grow fast. Put the box back in the fridge right after pouring."},
          {"loai":"day","o":[{"vi":"Mua về, cất ngay vào ngăn mát","en":"Put it straight in the fridge"},{"vi":"Mở nắp, rót một cốc để uống","en":"Open it and pour one glass"},{"vi":"Để hộp trên bàn tới tối","en":"Leave it out until evening"}],"alt":{"vi":"Dãy 3 bước: Mua về, cất ngay vào ngăn mát; Mở nắp, rót một cốc để uống; Để hộp trên bàn tới tối.","en":"Three steps: Put it straight in the fridge; Open it and pour one glass; Leave it out until evening."}}),
        q("s5-ba-hygiene-tt8", "s5-bacteria", 1,
          {"vi":"Lớp An rửa tay bằng xà phòng rất kĩ, rồi cả lớp lau chung một chiếc khăn lúc nào cũng ẩm. Nếu đổi sang mỗi bạn một khăn sạch và khô thì được lợi gì?","en":"An’s class washes hands well with soap. Then everyone dries them on one shared towel that is always damp. If each child has a clean, dry towel instead, what is better?"},
          {"vi":"Tay đỡ dính lại vi khuẩn từ khăn","en":"Hands pick up fewer bacteria from the towel"},
          [{"vi":"Không lợi gì, vì tay đã rửa sạch rồi","en":"Nothing, as the hands are already clean","loi":{"vi":"Tay sạch chạm vào chiếc khăn ẩm nhiều người dùng thì sao?","en":"What if clean hands touch a damp towel that many people use?"}},
            {"vi":"Không lợi gì, vì khăn không phải thức ăn","en":"Nothing, as a towel is not food","loi":{"vi":"Khăn lau nhiều bàn tay thì có dính gì từ tay không?","en":"Does a towel used by many hands pick up anything from them?"}},
            {"vi":"Khỏi cần xà phòng, chỉ lau khô là đủ","en":"No soap is needed, just dry them well","loi":{"vi":"Lau khô có cuốn trôi được bụi và vi khuẩn như xà phòng không?","en":"Does drying carry away dirt and bacteria as soap does?"}}],
          {"vi":"Khăn ẩm dùng chung dính chất bẩn từ nhiều bàn tay, vi khuẩn dễ sinh sôi rồi bám sang tay vừa rửa. Khăn riêng, khô và sạch giúp tay sạch lâu hơn.","en":"A damp shared towel picks up dirt from many hands. Bacteria grow there easily and get onto washed hands. A clean, dry towel of your own keeps hands clean longer."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { khoahoc5: KL.khoahoc5TimLoi4Drills };
})(typeof window === 'undefined' ? globalThis : window);

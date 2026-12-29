/* Bộ luyện Tự nhiên và Xã hội 3 tìm chỗ nhầm và đổi một dữ kiện, phần 4: 16 kĩ năng, mỗi kĩ năng 2 câu (tt9: bài làm của bạn đúng chưa, nhầm ở đâu; tt10: đổi một dữ kiện thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài s3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-tnxh3-tim-loi.test.js.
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
    'dong-ho': function (h) {
      var n = h.mat.length, R = 80, s = '', most = 1;
      h.mat.forEach(function (m, i) {
        var cx = n === 1 ? 200 : 103 + i * 194, cy = 96, k, at = function (r, t) { t *= Math.PI / 30; return [cx + r * Math.sin(t), cy - r * Math.cos(t)]; }, p, e;
        s += dot(cx, cy, R, '#ffffff', ' data-face="' + i + '"');
        for (k = 0; k < 60; k += 1) { p = at(R - 2, k); e = at(R - (k % 5 ? 6 : 11), k); s += ln(p[0], p[1], e[0], e[1], k % 5 ? LINE : INK, k % 5 ? 1 : 3); }
        for (k = 1; k <= 12; k++) { p = at(R - 24, k * 5); s += tx(p[0], p[1] + 7, String(k)); }
        p = at(28, (m.gio % 12) * 5 + m.phut / 12); s += ln(cx, cy, p[0], p[1], INK, 7, ' data-hand="hour"');
        p = at(44, m.phut); s += ln(cx, cy, p[0], p[1], BLUE, 4, ' data-hand="minute"') + '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>';
        s += label(cx, 204, m.nhan, n === 1 ? 34 : 17); most = Math.max(most, rows(m.nhan, n === 1 ? 34 : 17));
      });
      return [198 + most * 23, s];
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

  KL.tnxh3TimLoi4Drills = [
    {
      id: "tnxh3-tl-truong-hoc", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: an toàn và truyền thống trường em","en":"Science 3 · Spot the slip, try a change: school safety and traditions"}, goal: GOAL,
      levels: [
        lv("s3-ss-safe", "An toàn ở trường", "Staying safe at school"),
        lv("s3-ss-clean", "Giữ vệ sinh ở trường", "Keeping school clean"),
        lv("s3-st-know", "Tìm hiểu truyền thống trường", "Learning about school traditions"),
        lv("s3-st-keep", "Giữ gìn truyền thống trường", "Keeping school traditions")
      ],
      questions: [
        q("s3-ss-safe-tt9", "s3-school-safety", 1,
          {"vi":"Minh ghi 3 việc khi xuống cầu thang trường giờ ra chơi như hình. Con đồng ý với nhận xét nào?","en":"Minh wrote 3 things to do when going down the school stairs at break, as shown. Which comment do you agree with?"},
          {"vi":"Sai bước 2, vì nhảy hai bậc rất dễ hụt chân","en":"Wrong at step 2, because it is easy to miss a stair when you jump two"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Con tưởng tượng cầu thang đông người: từng việc có làm ai ngã không?","en":"This reads too fast. Picture crowded stairs. Could each one make someone fall?"}},
            {"vi":"Sai bước 1, vì phải đi ở giữa cầu thang","en":"Wrong at step 1, because you should walk in the middle","loi":{"vi":"Nếu ai cũng đi giữa thì người lên gặp người xuống sẽ thế nào?","en":"If everyone walks in the middle, what happens when people going up meet people coming down?"}},
            {"vi":"Sai bước 3, vì xô nhẹ bạn thì không sao","en":"Wrong at step 3, because a gentle push is fine","loi":{"vi":"Đang bước xuống mà bị chạm vào lưng, con có đứng vững không?","en":"If someone bumps your back on the stairs, can you stay steady?"}}],
          {"vi":"Đi bên phải và không xô đẩy đều đúng. Nhưng dù đã bám tay vịn, nhảy cách 2 bậc một lúc ở bước 2 vẫn rất dễ hụt chân ngã; phải bước chậm từng bậc một.","en":"Keeping right and not pushing are right. Even while holding the rail, skipping two steps risks a bad fall; take one step at a time."},
          {"loai":"day","o":[{"vi":"Đi gọn sang bên phải","en":"Keep to the right"},{"vi":"Bám tay vịn, nhảy hai bậc một","en":"Hold the rail and jump two stairs"},{"vi":"Không xô đẩy bạn phía trước","en":"Do not push people in front"}],"alt":{"vi":"Dãy 3 ô: Đi gọn sang bên phải, Bám tay vịn, nhảy hai bậc một, Không xô đẩy bạn phía trước.","en":"3-step strip: Keep to the right, Hold the rail and jump two stairs, Do not push people in front."}}),
        q("s3-ss-safe-tt10", "s3-school-safety", 3,
          {"vi":"Con xuống cầu thang, một tay bám tay vịn. Nếu con phải ôm chồng sách cao che mất chân thì nên làm gì?","en":"You go down the stairs with one hand on the rail. What if you have to carry a tall pile of books that hides your feet?"},
          {"vi":"Nhờ bạn cầm bớt để còn bám tay vịn","en":"Ask a friend to take some, so you can hold the rail"},
          [{"vi":"Đi như thường, vì con nhớ số bậc","en":"Walk as usual, because you know the stairs","loi":{"vi":"Không nhìn thấy chân, nhớ nhầm một bậc thì sao?","en":"You cannot see your feet. What if you miscount by one stair?"}},
            {"vi":"Đi nhanh hơn cho đỡ mỏi tay","en":"Go faster, so your arms get less tired","loi":{"vi":"Đi nhanh mà không nhìn thấy bậc thì dễ hơn hay khó hơn?","en":"Is it easier or harder to go fast when you cannot see the stairs?"}},
            {"vi":"Đi sát bên phải, vẫn ôm cả chồng","en":"Keep right and carry the whole pile","loi":{"vi":"Đi bên phải là tốt. Nhưng lỡ trượt chân thì tay nào giữ con lại?","en":"Keeping right is good. But if you slip, which hand will hold you?"}}],
          {"vi":"Ôm chồng sách cao thì không thấy bậc và không bám được tay vịn. Chia bớt sách để thấy đường và còn một tay bám.","en":"With a tall pile, you cannot see the stairs or hold the rail. Share the books, so you can see and keep one hand free."}),
        q("s3-ss-clean-tt9", "s3-school-safety", 0,
          {"vi":"Hà ghi 3 việc sau khi đi vệ sinh ở trường như hình. Con kiểm tra lại, thấy thế nào?","en":"Ha wrote 3 things to do after using the school toilet, as shown. Check it again. What do you find?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì phải rửa tay xong mới nhấn nút xả","en":"Wrong at step 1, because you should wash your hands before flushing","loi":{"vi":"Nhiều người chạm vào nút xả. Rửa tay xong lại chạm vào thì tay thế nào?","en":"Many people touch the flush button. What if you touch it after washing?"}},
            {"vi":"Sai bước 2, vì nên bỏ cả vỏ kẹo vào bồn cầu","en":"Wrong at step 2, because sweet wrappers should go in the toilet too","loi":{"vi":"Vỏ kẹo có tan trong nước không? Xuống ống thì sao?","en":"Does a wrapper dissolve in water? What happens in the pipe?"}},
            {"vi":"Sai bước 3, vì tráng nước lạnh là đủ sạch","en":"Wrong at step 3, because a rinse in cold water is enough","loi":{"vi":"Tay dính dầu mà chỉ tráng nước thì có sạch không?","en":"If your hands are oily, does water alone get them clean?"}}],
          {"vi":"Cả 3 bước của Hà đều chuẩn thứ tự vệ sinh: xả nước sạch, bỏ giấy rác đúng thùng rồi mới rửa tay kĩ với xà phòng trước khi ra khỏi nhà vệ sinh.","en":"All 3 steps follow the right hygiene order: flush, bin waste properly, and wash hands thoroughly with soap."},
          {"loai":"day","o":[{"vi":"Nhấn nút xả sạch nước bồn cầu","en":"Flush the toilet cleanly"},{"vi":"Bỏ giấy vệ sinh vào đúng thùng","en":"Put tissue in the waste bin"},{"vi":"Rửa tay kĩ với xà phòng sạch","en":"Wash hands well with soap"}],"alt":{"vi":"Dãy 3 ô: Nhấn nút xả sạch nước bồn cầu, Bỏ giấy vệ sinh vào đúng thùng, Rửa tay kĩ với xà phòng sạch.","en":"3-step strip: Flush the toilet cleanly, Put tissue in the waste bin, Wash hands well with soap."}}),
        q("s3-ss-clean-tt10", "s3-school-safety", 2,
          {"vi":"Đi vệ sinh xong, Hà rửa tay bằng xà phòng rồi mới ăn bánh. Nếu Hà chỉ lau tay vào áo rồi ăn thì sao?","en":"After using the toilet, Ha washes with soap and then eats a cake. What if Ha just wipes both hands on a shirt and eats?"},
          {"vi":"Mầm bệnh ở tay dính sang bánh","en":"Germs on the hands get onto the cake"},
          [{"vi":"Không sao, vì tay đã khô","en":"Nothing, because the hands are dry","loi":{"vi":"Khô và sạch có phải là một không?","en":"Are dry and clean the same thing?"}},
            {"vi":"Không sao, vì áo lau hết mầm bệnh","en":"Nothing, because the shirt wipes off all the germs","loi":{"vi":"Con lau tay dính màu vẽ vào áo. Tay có hết màu không?","en":"Wipe painty hands on a cloth. Is all the paint gone?"}},
            {"vi":"Chỉ áo bị bẩn, bánh vẫn sạch","en":"Only the shirt gets dirty, the cake stays clean","loi":{"vi":"Hà cầm bánh bằng gì?","en":"What does Ha hold the cake with?"}}],
          {"vi":"Lau vào áo không hết mầm bệnh. Cầm bánh thì mầm bệnh dính sang bánh rồi vào miệng, nên phải rửa bằng xà phòng trước.","en":"Wiping does not remove all the germs. They get onto the cake and into the mouth, so wash with soap first."}),
        q("s3-st-know-tt9", "s3-school-tradition", 2,
          {"vi":"Khang tính xem đến năm 2026 mỗi trường được bao nhiêu năm (giả sử) như bảng. Nhận xét nào đúng?","en":"Khang works out how old each school is in 2026 (made-up data), as shown. Which comment is right?"},
          {"vi":"Sai dòng 3, vì 2026 − 2005 không phải là 23","en":"Wrong in row 3, because 2026 − 2005 is not 23"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này tin luôn. Con lấy năm thành lập cộng số năm, làm với cả ba trường.","en":"This trusts it. For all three schools, add the age to the opening year."}},
            {"vi":"Sai dòng 1, vì 2026 − 2000 chỉ bằng 16","en":"Wrong in row 1, because 2026 − 2000 is only 16","loi":{"vi":"Năm 2000 thêm 16 năm là năm nào?","en":"What year is 16 years after 2000?"}},
            {"vi":"Sai dòng 2, vì 2026 − 1998 phải bằng 38","en":"Wrong in row 2, because 2026 − 1998 should be 38","loi":{"vi":"Năm 1998 thêm 38 năm là năm nào? Đã qua 2026 chưa?","en":"What year is 38 years after 1998? Is it past 2026?"}}],
          {"vi":"Hoa Mai (2026 − 2000 = 26 năm) và Bình An (2026 − 1998 = 28 năm) đều đúng. Riêng Sao Mai là 2026 − 2005 = 21 năm, nên dòng 3 ghi 23 năm là sai.","en":"Hoa Mai (26 years) and Binh An (28 years) are right. Sao Mai is 2026 − 2005 = 21 years, so row 3 is wrong."},
          {"loai":"bang","cot":[{"vi":"Trường (lập)","en":"School (est.)"},{"vi":"Đến 2026","en":"By 2026"}],"hang":[[{"vi":"Hoa Mai (2000)","en":"Hoa Mai (2000)"},{"vi":"26 năm","en":"26 years"}],[{"vi":"Bình An (1998)","en":"Binh An (1998)"},{"vi":"28 năm","en":"28 years"}],[{"vi":"Sao Mai (2005)","en":"Sao Mai (2005)"},{"vi":"23 năm","en":"23 years"}]],"alt":{"vi":"Bảng 3 dòng đến 2026: Hoa Mai (2000) — 26 năm; Bình An (1998) — 28 năm; Sao Mai (2005) — 23 năm.","en":"3-row table by 2026: Hoa Mai (2000) ;  26 years; Binh An (1998) ;  28 years; Sao Mai (2005) ;  23 years."}}),
        q("s3-st-know-tt10", "s3-school-tradition", 0,
          {"vi":"Biểu đồ ghi số năm thành lập của ba trường tính đến 2026 (giả sử). Đến năm 2030, Trường Tre hơn Trường Dừa bao nhiêu năm, có đổi không?","en":"The chart shows how old three schools are in 2026 (made-up data). In 2030, how much older is Tre School than Dua School? Does the gap change?"},
          {"vi":"Vẫn hơn 15 năm","en":"Still 15 years"},
          [{"vi":"Từ 15 năm lên 19 năm","en":"From 15 years to 19","loi":{"vi":"Cách này chỉ cộng cho một trường. Trường kia có thêm năm nào không?","en":"This adds years to one school. Does the other one get older too?"}},
            {"vi":"Từ 15 năm lên 23 năm","en":"From 15 years to 23","loi":{"vi":"Con tính mỗi trường được bao nhiêu năm vào 2030, rồi mới trừ.","en":"Find the age of each school in 2030 first. Then subtract."}},
            {"vi":"Từ 15 năm còn 11 năm","en":"From 15 years to 11","loi":{"vi":"Hai trường cùng thêm 4 năm. Trường mới có đuổi kịp trường cũ không?","en":"Both schools get 4 years older. Does the newer one catch up?"}}],
          {"vi":"Năm 2026, hiệu số là 35 − 20 = 15 năm. Đến năm 2030, Trường Tre 39 năm và Trường Dừa 24 năm; hiệu vẫn là 39 − 24 = 15 năm vì cả hai cùng tăng 4 năm.","en":"In 2026 the gap is 35 − 20 = 15 years. In 2030 they are 39 and 24 years old; 39 − 24 = 15 years, unchanged."},
          {"loai":"cot","donVi":{"vi":"năm","en":"years"},"vach":5,"cot":[{"nhan":{"vi":"Trường Tre","en":"Tre School"},"so":35},{"nhan":{"vi":"Trường Cọ","en":"Co School"},"so":25},{"nhan":{"vi":"Trường Dừa","en":"Dua School"},"so":20}],"alt":{"vi":"Biểu đồ cột số năm thành lập đến 2026: Trường Tre 35 năm, Trường Cọ 25 năm, Trường Dừa 20 năm.","en":"Bar chart of school ages in 2026: Tre School 35, Co School 25, Dua School 20."}}),
        q("s3-st-keep-tt9", "s3-school-tradition", 3,
          {"vi":"An ghi 3 việc hằng tuần để giữ truyền thống đoàn kết, sạch đẹp của trường như hình. Bài làm này đúng hay sai ở đâu?","en":"An wrote 3 weekly habits that keep the school friendly and clean, as shown. Is this right, or where does it go wrong?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì nên đợi bạn mới chào trước","en":"Wrong at step 1, because you should wait for the new pupil to say hello","loi":{"vi":"Con nhớ ngày đầu tới một lớp lạ. Lúc ấy con mong điều gì?","en":"Remember your first day in a new class. What did you hope for?"}},
            {"vi":"Sai bước 2, vì chỉ nên chơi với bạn thân","en":"Wrong at step 2, because you should only play with close friends","loi":{"vi":"Cả lớp chơi, một bạn đứng một mình. Bạn ấy thấy thế nào?","en":"Everyone is playing and one child stands alone. How do they feel?"}},
            {"vi":"Sai bước 3, vì giữ sạch lớp là việc của cô lao công","en":"Wrong at step 3, because keeping the class clean is the cleaner’s job","loi":{"vi":"Lớp mình bày ra giấy vụn. Ai nên nhặt?","en":"Your class drops bits of paper. Who should pick them up?"}}],
          {"vi":"Cả 3 việc của An đều đúng: chủ động chào hỏi, rủ bạn mới chơi chung và giữ lớp sạch đẹp hằng ngày đều góp phần nuôi dưỡng truyền thống tốt đẹp của trường.","en":"All 3 habits are right: greeting new classmates, inviting them to play, and keeping class clean all uphold school tradition."},
          {"loai":"day","o":[{"vi":"Chào hỏi bạn mới chuyển lớp","en":"Greet a new classmate warmly"},{"vi":"Rủ bạn chơi chung giờ ra chơi","en":"Invite them to play at break"},{"vi":"Giữ lớp học sạch đẹp mỗi ngày","en":"Keep the classroom clean daily"}],"alt":{"vi":"Dãy 3 ô: Chào hỏi bạn mới chuyển lớp, Rủ bạn chơi chung giờ ra chơi, Giữ lớp học sạch đẹp mỗi ngày.","en":"3-step strip: Greet a new classmate warmly, Invite them to play at break, Keep the classroom clean daily."}}),
        q("s3-st-keep-tt10", "s3-school-tradition", 1,
          {"vi":"Lớp 3A tặng phòng truyền thống một tấm ảnh không ghi gì. Nếu ghi thêm tên lớp, năm học và dịp chụp thì điều gì đổi?","en":"Class 3A gives the school history room a photo with nothing written on it. What if they add the class, the school year and the event?"},
          {"vi":"Khoá sau biết ảnh của lớp nào, dịp nào","en":"Later pupils know whose photo it is and why"},
          [{"vi":"Tấm ảnh bền màu hơn, không bị cũ","en":"The colours last longer and never fade","loi":{"vi":"Dòng chữ có làm giấy ảnh khác đi không?","en":"Do the words change the photo paper?"}},
            {"vi":"Không đổi, vì nhìn ảnh là đoán được","en":"Nothing changes, because you can tell by looking","loi":{"vi":"Con xem ảnh cũ của ông bà. Con có đoán được chụp năm nào không?","en":"Look at an old photo of your grandparents. Can you tell which year it was?"}},
            {"vi":"Chỉ lớp 3A mới hiểu tấm ảnh","en":"Only Class 3A understands the photo","loi":{"vi":"Lớp 3A đã biết chuyện rồi. Dòng chữ giúp những ai?","en":"Class 3A already knows the story. Who do the words help?"}}],
          {"vi":"Ghi rõ tên lớp, năm học và dịp chụp giúp thầy cô và các khoá học sinh sau này hiểu đúng câu chuyện, thời điểm của kỉ niệm được lưu giữ trong phòng truyền thống.","en":"Adding the class name, year, and event helps future pupils and teachers understand the memory kept in the heritage room."})
      ]
    },
    {
      id: "tnxh3-tl-cong-dong-tai-che", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: việc cộng đồng, gom vỏ chai","en":"Science 3 · Spot the slip, try a change: community work and bottle drives"}, goal: GOAL,
      levels: [
        lv("s3-ca-join", "Chọn việc cộng đồng vừa sức", "Choosing community tasks that fit"),
        lv("s3-ca-safe", "An toàn khi đi hoạt động", "Staying safe at activities"),
        lv("s3-bd-picto", "Đọc biểu đồ tranh", "Reading a pictograph"),
        lv("s3-bd-recycle", "Làm sạch và gom vỏ chai", "Cleaning and collecting bottles")
      ],
      questions: [
        q("s3-ca-join-tt9", "s3-community-action", 1,
          {"vi":"Linh chọn 3 việc cho học sinh lớp 3 cùng làm ở xóm vào cuối tuần như bảng. Nhận xét nào đúng?","en":"Linh chose 3 weekend jobs in the neighbourhood for Grade 3 pupils, as shown. Which comment is right?"},
          {"vi":"Sai dòng 2, vì chậu đá to quá nặng với trẻ em","en":"Wrong in row 2, because a big stone pot is too heavy for children"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con thử nghĩ mình làm từng việc: có nặng không, có dễ đau không?","en":"This reads too fast. Imagine doing each job. Is it heavy? Could you get hurt?"}},
            {"vi":"Sai dòng 1, vì dán bìa sách là việc quá khó","en":"Wrong in row 1, because mending book covers is too hard","loi":{"vi":"Dán bìa sách cần giấy và keo. Ở lớp, con có hay cắt dán không?","en":"You need paper and glue. Have you ever made paper crafts?"}},
            {"vi":"Sai dòng 3, vì tưới hoa là việc của bác lao công","en":"Wrong in row 3, because watering flowers is the cleaner’s job","loi":{"vi":"Bồn hoa của cả xóm thì ai được góp sức chăm?","en":"If the flowers belong to everyone, who can help?"}}],
          {"vi":"Dán bìa sách và tưới bồn hoa đều nhẹ nhàng, vừa sức học sinh lớp 3. Riêng bê chậu đá to ở dòng 2 quá nặng, dễ gây chấn thương, cần để người lớn làm.","en":"Mending covers and watering flowers suit Grade 3 pupils. Lifting heavy stone pots in row 2 risks injury and is a job for adults."},
          {"loai":"bang","cot":[{"vi":"Việc làm","en":"Task"},{"vi":"Nhận xét","en":"Note"}],"hang":[[{"vi":"Dán bìa sách","en":"Mend books"},{"vi":"Vừa sức","en":"Suitable"}],[{"vi":"Bê chậu đá to","en":"Lift stone pot"},{"vi":"Vừa sức","en":"Suitable"}],[{"vi":"Tưới bồn hoa","en":"Water flowers"},{"vi":"Vừa sức","en":"Suitable"}]],"alt":{"vi":"Bảng 3 dòng: Dán bìa sách — Vừa sức; Bê chậu đá to — Vừa sức; Tưới bồn hoa — Vừa sức.","en":"3-row table: Mend books ;  Suitable; Lift stone pot ;  Suitable; Water flowers ;  Suitable."}}),
        q("s3-ca-join-tt10", "s3-community-action", 3,
          {"vi":"Biểu đồ ghi số truyện ba lớp góp cho thư viện xóm (giả sử). Nếu Lớp 3B góp thêm 20 quyển thì tổng số truyện đổi thế nào?","en":"The chart shows storybooks from three classes for the local library (made-up data). If Class 3B gives 20 more, how does the total change?"},
          {"vi":"Từ 120 quyển lên 140 quyển","en":"From 120 books to 140"},
          [{"vi":"Từ 120 quyển lên 180 quyển","en":"From 120 books to 180","loi":{"vi":"Cách này tăng cả ba lớp. Đề nói lớp nào góp thêm?","en":"This adds to all three classes. Which class gives more?"}},
            {"vi":"Từ 110 quyển lên 130 quyển","en":"From 110 books to 130","loi":{"vi":"Con đọc lại từng cột rồi cộng lại lúc chưa đổi.","en":"Read each bar again and add them up before the change."}},
            {"vi":"Vẫn là 120 quyển","en":"Still 120 books","loi":{"vi":"Một lớp góp thêm thì tổng ba lớp có như cũ không?","en":"If one class gives more, can the total stay the same?"}}],
          {"vi":"Tổng ban đầu là 40 + 30 + 50 = 120 quyển. Khi Lớp 3B góp thêm 20 quyển (thành 50 quyển), tổng ba lớp tăng lên 120 + 20 = 140 quyển.","en":"The starting total is 40 + 30 + 50 = 120 books. Adding 20 books for Class 3B raises the total to 120 + 20 = 140 books."},
          {"loai":"cot","donVi":{"vi":"quyển","en":"books"},"vach":10,"cot":[{"nhan":{"vi":"Lớp 3A","en":"Class 3A"},"so":40},{"nhan":{"vi":"Lớp 3B","en":"Class 3B"},"so":30},{"nhan":{"vi":"Lớp 3C","en":"Class 3C"},"so":50}],"alt":{"vi":"Biểu đồ cột số truyện sạch: Lớp 3A 40 quyển, Lớp 3B 30 quyển, Lớp 3C 50 quyển.","en":"Bar chart of clean books: Class 3A 40, Class 3B 30, Class 3C 50."}}),
        q("s3-ca-safe-tt9", "s3-community-action", 0,
          {"vi":"Lớp nhặt lá khô ở công viên. Tuấn ghi 3 việc giữ an toàn như hình. Bài làm này đúng hay sai ở đâu?","en":"The class picks up dry leaves in the park. Tuan wrote 3 safety rules, as shown. Is this right, or where does it go wrong?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì nên đi xa để nhặt được nhiều lá","en":"Wrong at step 1, because you should go far away to find more leaves","loi":{"vi":"Nếu con ngã ở chỗ khuất, cô giáo có thấy không?","en":"If you fall where the teacher cannot see you, who will help?"}},
            {"vi":"Sai bước 2, vì nên nhặt mảnh sành bỏ vào bao","en":"Wrong at step 2, because you should put the broken pieces in the bag","loi":{"vi":"Mép mảnh sành thế nào? Tay không cầm vào sẽ ra sao?","en":"What is the edge of a broken piece like? What about bare hands?"}},
            {"vi":"Sai bước 3, vì gạt mảnh sành vào bụi cỏ là xong","en":"Wrong at step 3, because you can just push the pieces into the grass","loi":{"vi":"Người đến sau có nhìn thấy mảnh sành trong cỏ không?","en":"Will the next person see the pieces in the grass?"}}],
          {"vi":"Cả 3 bước của Tuấn đều an toàn: luôn ở gần cô giáo để không bị lạc, thấy vật sắc nhọn thì lùi xa và báo người lớn xử lí.","en":"All 3 steps are safe: stay within the teacher's sight, step back from sharp objects, and alert an adult immediately."},
          {"loai":"day","o":[{"vi":"Luôn ở trong tầm mắt cô giáo","en":"Stay within teacher's sight"},{"vi":"Lùi xa khi thấy mảnh sành vỡ","en":"Step back from broken glass"},{"vi":"Báo ngay cô giáo tới xử lí","en":"Tell teacher straight away"}],"alt":{"vi":"Dãy 3 ô: Luôn ở trong tầm mắt cô giáo, Lùi xa khi thấy mảnh sành vỡ, Báo ngay cô giáo tới xử lí.","en":"3-step strip: Stay within teacher's sight, Step back from broken glass, Tell teacher straight away."}}),
        q("s3-ca-safe-tt10", "s3-community-action", 2,
          {"vi":"Lớp định ra công viên trồng cây, bạn nào cũng đi sát thầy cô. Nếu trời có dông và sấm chớp thì nên làm thế nào?","en":"The class plans to plant trees in the park, staying close to the teachers. What if there is thunder and lightning?"},
          {"vi":"Hoãn trồng cây, vẫn đi sát thầy cô","en":"Put it off, and still stay with the teachers"},
          [{"vi":"Vẫn đi trồng, vì mưa tưới sẵn cho cây","en":"Go anyway, because the rain waters the trees","loi":{"vi":"Mưa thì tốt cho cây. Còn sấm chớp thì sao với người đứng ngoài trời?","en":"Rain is good for trees. What about lightning and people outside?"}},
            {"vi":"Hoãn trồng cây, tự chạy về nhà","en":"Put it off, and run home alone","loi":{"vi":"Thời tiết đổi. Quy tắc nào vẫn phải giữ?","en":"The weather changed. Which rule still stands?"}},
            {"vi":"Ra công viên, đứng dưới cây to","en":"Go to the park and stand under a big tree","loi":{"vi":"Khi có sét, cây cao giữa chỗ trống có an toàn không?","en":"In a storm with lightning, is a tall tree in the open safe?"}}],
          {"vi":"Khi có mưa dông sấm chớp, cần hoãn buổi trồng cây ngoài trời để giữ an toàn, đồng thời vẫn giữ nguyên quy tắc luôn nghe theo và đi sát thầy cô.","en":"During a thunderstorm, postpone outdoor planting for safety while keeping the rule of staying close to teachers."}),
        q("s3-bd-picto-tt9", "s3-bottle-drive", 2,
          {"vi":"Biểu đồ ghi số vỏ chai hai tổ gom được (giả sử). Hải tính: 1) Tổ 1: 40 chai; 2) Tổ 2: 25 chai; 3) Cả hai tổ: 60 chai. Con đồng ý với nhận xét nào?","en":"The chart shows the bottles two groups collected (made-up data). Hai wrote: 1) Group 1: 40; 2) Group 2: 25; 3) Both groups: 60. Which comment do you agree with?"},
          {"vi":"Sai ý 3, vì 40 + 25 không phải là 60","en":"Wrong at point 3, because 40 + 25 is not 60"},
          [{"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Cách này tin luôn. Con tự đọc biểu đồ, ghi ra nháp rồi mới so với Hải.","en":"This trusts it. Read the chart yourself, write it down, then compare with Hai."}},
            {"vi":"Sai ý 1, vì 4 hình thì chỉ là 4 chai","en":"Wrong at point 1, because 4 pictures are only 4 bottles","loi":{"vi":"Con đọc lại chú thích: mỗi hình là mấy chai?","en":"Read the key again. How many bottles is each picture?"}},
            {"vi":"Sai ý 2, vì nửa hình thì không tính","en":"Wrong at point 2, because half a picture does not count","loi":{"vi":"Một hình là 10 chai. Nửa hình là mấy chai?","en":"One picture is 10 bottles. What is half a picture?"}}],
          {"vi":"Tổ 1 có 4 × 10 = 40 chai và Tổ 2 có 25 chai đều đúng. Khi cộng tổng, 40 + 25 = 65 chai chứ không phải 60 chai; ý 3 sai.","en":"Group 1 has 40 and Group 2 has 25 bottles, both right. Adding gives 40 + 25 = 65 bottles, not 60, so point 3 is wrong."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"chai","en":"bottle"},"hang":[{"nhan":{"vi":"Tổ 1","en":"Group 1"},"soHinh":4},{"nhan":{"vi":"Tổ 2","en":"Group 2"},"soHinh":2.5}],"alt":{"vi":"Biểu đồ tranh (1 hình = 10 chai): Tổ 1 có 4 hình, Tổ 2 có 2 hình rưỡi.","en":"Pictogram (1 icon = 10 bottles): Group 1 has 4 icons, Group 2 has 2.5 icons."}}),
        q("s3-bd-picto-tt10", "s3-bottle-drive", 0,
          {"vi":"Biểu đồ ghi số vỏ chai hai lớp góp (giả sử). Nếu Lớp 3D góp thêm 2 hình nữa thì hai lớp còn chênh nhau thế nào?","en":"The chart shows bottles from two classes (made-up data). If Class 3D adds 2 more pictures, how does the gap between them change?"},
          {"vi":"Từ 30 chai còn 10 chai","en":"From 30 bottles to 10"},
          [{"vi":"Từ 30 chai lên 50 chai","en":"From 30 bottles to 50","loi":{"vi":"Lớp ít hơn góp thêm thì hai lớp gần nhau hơn hay xa nhau hơn?","en":"The class with fewer adds more. Are they closer or further apart?"}},
            {"vi":"Từ 3 chai còn 1 chai","en":"From 3 bottles to 1","loi":{"vi":"Đó là số hình. Mỗi hình là mấy chai?","en":"Those are pictures. How many bottles is each one?"}},
            {"vi":"Từ 30 chai còn 0 chai","en":"From 30 bottles to 0","loi":{"vi":"Con đếm số hình của Lớp 3D sau khi thêm rồi so với Lớp 3C.","en":"Count 3D’s pictures after adding, then compare with 3C."}}],
          {"vi":"Ban đầu 3C hơn 3D là 60 − 30 = 30 chai. Khi 3D thêm 2 hình (20 chai) thành 50 chai, hiệu số giảm xuống còn 60 − 50 = 10 chai.","en":"At first, 3C leads by 60 − 30 = 30 bottles. Adding 2 icons (20 bottles) brings 3D to 50, shrinking the gap to 60 − 50 = 10 bottles."},
          {"loai":"tranh","moiHinh":10,"vat":{"vi":"chai","en":"bottle"},"hang":[{"nhan":{"vi":"Lớp 3C","en":"Class 3C"},"soHinh":6},{"nhan":{"vi":"Lớp 3D","en":"Class 3D"},"soHinh":3}],"alt":{"vi":"Biểu đồ tranh (1 hình = 10 chai): Lớp 3C có 6 hình, Lớp 3D có 3 hình.","en":"Pictogram (1 icon = 10 bottles): Class 3C has 6 icons, Class 3D has 3 icons."}}),
        q("s3-bd-recycle-tt9", "s3-bottle-drive", 3,
          {"vi":"Vy làm vỏ chai theo hướng dẫn của điểm thu gom, ghi 3 bước như hình. Con kiểm tra lại, thấy thế nào?","en":"Vy prepares bottles for the collection point and wrote 3 steps, as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 3, vì cần tháo nắp và bóp dẹp chai","en":"Wrong at step 3, because you should take the cap off and flatten it"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Con nhớ lại hướng dẫn trong bài rồi so từng bước.","en":"This reads too fast. Remember the guide in the lesson and check each step."}},
            {"vi":"Sai bước 1, vì để lại nước ngọt cũng không sao","en":"Wrong at step 1, because leaving some drink inside is fine","loi":{"vi":"Nước ngọt để vài ngày ở góc lớp sẽ gọi con gì tới?","en":"What comes to a sweet drink left in the corner for days?"}},
            {"vi":"Sai bước 2, vì nhà máy sẽ rửa nên khỏi tráng","en":"Wrong at step 2, because the factory will wash it, so no need to rinse","loi":{"vi":"Chai chưa tráng để ở lớp mấy ngày thì có mùi gì?","en":"What does an unrinsed bottle smell like after days in class?"}}],
          {"vi":"Đổ hết nước thừa và tráng sạch để ráo đều đúng. Ở bước 3, nắp chai thường khác loại nhựa với thân nên cần tháo riêng và bóp dẹp thân chai cho gọn thùng.","en":"Emptying and rinsing are right. In step 3, caps use a different plastic from bottles, so separate the cap and flatten the bottle to save space."},
          {"loai":"day","o":[{"vi":"Đổ hết nước ngọt còn thừa","en":"Pour out any drink left"},{"vi":"Tráng sạch chai, để ráo","en":"Rinse the bottle and let it dry"},{"vi":"Vặn chặt nắp, để chai phồng","en":"Screw the cap on, leave it round"}],"alt":{"vi":"Dãy 3 ô: Đổ hết nước ngọt còn thừa, Tráng sạch chai, để ráo, Vặn chặt nắp, để chai phồng.","en":"3-step strip: Pour out any drink left, Rinse the bottle and let it dry, Screw the cap on, leave it round."}}),
        q("s3-bd-recycle-tt10", "s3-bottle-drive", 1,
          {"vi":"Vỏ chai của lớp đã bóp dẹp, xếp vừa một thùng. Nếu các bạn không bóp dẹp nữa thì điều gì đổi?","en":"The class’s flattened bottles just fit in one bin. What if nobody flattens them?"},
          {"vi":"Thùng mau đầy, số chai vẫn như cũ","en":"The bin fills sooner, with the same number of bottles"},
          [{"vi":"Lớp gom được nhiều chai hơn","en":"The class collects more bottles","loi":{"vi":"Con bóp một cái chai. Số chai có đổi không?","en":"Squash one bottle. Does the number of bottles change?"}},
            {"vi":"Không đổi, vì vẫn từng ấy nhựa","en":"Nothing changes, because it is the same plastic","loi":{"vi":"Nhựa vẫn thế. Nhưng bên trong chai phồng còn có gì?","en":"The plastic is the same. But what is inside a round bottle?"}},
            {"vi":"Thùng nhẹ hơn, để được nhiều chai hơn","en":"The bin is lighter and holds more bottles","loi":{"vi":"Con đặt chai phồng cạnh chai dẹp. Chai nào chiếm chỗ hơn?","en":"Put a round bottle next to a flat one. Which takes up more room?"}}],
          {"vi":"Số lượng vỏ chai vẫn giữ nguyên, nhưng chai không bóp dẹp chứa nhiều không khí bên trong nên chiếm chỗ lớn hơn, làm thùng gom nhanh đầy hơn.","en":"The bottle count stays the same, but uncrushed bottles trap air and take much more space, filling the bin faster."})
      ]
    },
    {
      id: "tnxh3-tl-san-xuat-ho-hang", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: sản xuất ở địa phương, họ hàng","en":"Science 3 · Spot the slip, try a change: local production and relatives"}, goal: GOAL,
      levels: [
        lv("s3-lp-groups", "Nông nghiệp, thủ công, công nghiệp", "Farming, handicraft, industry"),
        lv("s3-lp-respect", "Dùng tiết kiệm, quý công người làm", "Using less, valuing work"),
        lv("s3-fr-kin", "Họ nội, họ ngoại", "Both sides of the family"),
        lv("s3-fr-days", "Ngày kỉ niệm của gia đình", "Family special days")
      ],
      questions: [
        q("s3-lp-groups-tt9", "s3-local-production", 1,
          {"vi":"Quân xếp 3 sản phẩm vào nhóm sản xuất như bảng. Con đồng ý với nhận xét nào?","en":"Quan sorted 3 products into production groups, as shown. Which comment do you agree with?"},
          {"vi":"Sai dòng 2, vì rau do nông dân trồng ra","en":"Wrong in row 2, because farmers grow the vegetables"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Với từng món, con hỏi: ai làm ra, làm bằng cách nào?","en":"This reads too fast. For each one, ask: who makes it, and how?"}},
            {"vi":"Sai dòng 1, vì gạo đóng túi là hàng công nghiệp","en":"Wrong in row 1, because rice in a bag is an industrial product","loi":{"vi":"Cái túi chỉ bọc ngoài. Hạt gạo bên trong từ đâu mà có?","en":"The bag is only the outside. Where does the rice inside come from?"}},
            {"vi":"Sai dòng 3, vì nón lá là sản phẩm nông nghiệp","en":"Wrong in row 3, because leaf hats are a farm product","loi":{"vi":"Lá hái về đã thành nón chưa? Ai làm tiếp, bằng gì?","en":"Is a picked leaf already a hat? Who does the rest, and how?"}}],
          {"vi":"Hạt gạo (nông nghiệp) và nón lá khâu tay (thủ công) đều đúng. Riêng rau tươi bày bán ở siêu thị vẫn do bác nông dân trồng trọt nên thuộc nhóm nông nghiệp; dòng 2 sai.","en":"Rice (farming) and hand-sewn hats (craft) are right. Fresh vegetables sold in supermarkets are still grown by farmers, so row 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Sản phẩm","en":"Product"},{"vi":"Nhóm","en":"Group"}],"hang":[[{"vi":"Hạt gạo","en":"Rice grains"},{"vi":"Nông nghiệp","en":"Farming"}],[{"vi":"Rau siêu thị","en":"Shop veg"},{"vi":"Công nghiệp","en":"Industry"}],[{"vi":"Nón lá khâu","en":"Hand-sewn hat"},{"vi":"Thủ công","en":"Craft"}]],"alt":{"vi":"Bảng 3 dòng: Hạt gạo — Nông nghiệp; Rau siêu thị — Công nghiệp; Nón lá khâu — Thủ công.","en":"3-row table: Rice grains ;  Farming; Shop veg ;  Industry; Hand-sewn hat ;  Craft."}}),
        q("s3-lp-groups-tt10", "s3-local-production", 3,
          {"vi":"Bà khâu từng chiếc nón lá bằng tay để bán. Nếu một nhà máy dùng máy làm hàng nghìn chiếc giống nhau thì nhóm sản xuất đổi thế nào?","en":"Grandma sews each leaf hat by hand to sell. If a factory uses machines to make thousands of them, how does the production group change?"},
          {"vi":"Từ thủ công sang công nghiệp","en":"From craft to industry"},
          [{"vi":"Vẫn là thủ công, vì vẫn là nón","en":"Still craft, because it is still a hat","loi":{"vi":"Vẫn là nón, nhưng cách làm ra nón có như cũ không?","en":"It is still a hat, but is it made in the same way?"}},
            {"vi":"Từ thủ công sang nông nghiệp","en":"From craft to farming","loi":{"vi":"Trong nhà máy, người ta trồng cây hay cho máy chạy?","en":"In a factory, do people grow plants or run machines?"}},
            {"vi":"Từ công nghiệp sang thủ công","en":"From industry to craft","loi":{"vi":"Lúc đầu ai làm nón, làm bằng gì?","en":"Who made the hats at first, and with what?"}}],
          {"vi":"Bà khâu bằng tay là thủ công. Nhà máy làm hàng loạt bằng máy là công nghiệp. Cùng là nón, cách làm khác thì nhóm khác.","en":"Sewing by hand is craft. Making thousands by machine is industry. It is the same hat, but made in a different way."}),
        q("s3-lp-respect-tt9", "s3-local-production", 0,
          {"vi":"Lớp đi thăm xưởng gốm làm bằng tay. Ngân ghi 3 việc nên làm như hình. Con kiểm tra lại, thấy thế nào?","en":"The class visits a pottery workshop. Ngan wrote 3 things to do, as shown. Check it again. What do you find?"},
          {"vi":"Sai bước 3, vì ấn tay vào sẽ làm méo bình","en":"Wrong at step 3, because pressing them will spoil the pots"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này đọc lướt. Con đặt mình vào bác thợ: với từng việc, bác vui hay buồn?","en":"This reads too fast. Imagine you are the potter. How would you feel about each one?"}},
            {"vi":"Sai bước 1, vì nên tự đi riêng cho nhanh","en":"Wrong at step 1, because you should go off alone to be quicker","loi":{"vi":"Xưởng có đồ dễ vỡ và lò nóng. Đi một mình có an toàn không?","en":"There are things that break and a hot kiln. Is it safe to go alone?"}},
            {"vi":"Sai bước 2, vì chỉ cần ngắm gốm, không cần nghe","en":"Wrong at step 2, because you only need to look, not listen","loi":{"vi":"Chỉ nhìn chiếc bình, con có biết bác làm mất bao lâu không?","en":"Can you tell how long a pot took just by looking?"}}],
          {"vi":"Đi nhẹ theo hàng và lắng nghe bác thợ đều lịch sự, an toàn. Riêng tự ấn bình đất ướt ở bước 3 sẽ làm méo hỏng đồ của bác thợ; cần hỏi phép trước.","en":"Walking calmly and listening are polite and safe. Pressing wet clay pots in step 3 ruins the potter's work; always ask before touching."},
          {"loai":"day","o":[{"vi":"Đi nhẹ, theo hàng cùng cô","en":"Walk quietly in line"},{"vi":"Nghe bác thợ kể về nghề","en":"Listen to the potter"},{"vi":"Ấn thử vào bình đất ướt","en":"Press the wet clay pots"}],"alt":{"vi":"Dãy 3 ô: Đi nhẹ, theo hàng cùng cô, Nghe bác thợ kể về nghề, Ấn thử vào bình đất ướt.","en":"3-step strip: Walk quietly in line, Listen to the potter, Press the wet clay pots."}}),
        q("s3-lp-respect-tt10", "s3-local-production", 2,
          {"vi":"Một xưởng dệt xả nước bẩn làm cá dưới sông chết. Nếu xưởng làm sạch nước rồi mới xả thì sông thế nào?","en":"A cloth factory lets out dirty water and the river fish die. What if it cleans the water first?"},
          {"vi":"Sông bẩn ít dần, cá đỡ bị chết","en":"The river slowly gets cleaner and fewer fish die"},
          [{"vi":"Không đổi, vì sông tự chảy đi","en":"Nothing changes, because the river flows away","loi":{"vi":"Nước bẩn chảy đi thì tới chỗ nào? Ở đó có cá, có người không?","en":"Where does the dirty water go? Are there fish and people there?"}},
            {"vi":"Cá ít đi, vì mất thức ăn","en":"There are fewer fish, because they lose their food","loi":{"vi":"Đề nói cá thế nào khi có nước bẩn?","en":"What does the question say happens to fish in dirty water?"}},
            {"vi":"Sông sạch như mới ngay hôm sau","en":"The river is perfectly clean the next day","loi":{"vi":"Chất bẩn cũ vẫn còn dưới lòng sông. Một ngày có hết không?","en":"Old dirt is still on the river bed. Is one day enough?"}}],
          {"vi":"Không còn thêm nước bẩn thì sông sạch dần, cá và cây ven sông đỡ bị hại. Chất bẩn cũ cần thời gian mới hết.","en":"With no more dirty water coming in, the river slowly recovers, which helps fish and plants. Old dirt takes time to clear."}),
        q("s3-fr-kin-tt9", "s3-family-relatives", 2,
          {"vi":"Mai ghi cách gọi 3 người thân theo bài học như bảng. Con đồng ý với nhận xét nào?","en":"Mai wrote what to call 3 relatives, as taught in the lesson. Which comment do you agree with?"},
          {"vi":"Sai dòng 2, vì em trai mẹ là cậu, bên họ ngoại","en":"Wrong in row 2, because Mum’s brother is “cau”, on Mum’s side"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Con vẽ hai nhánh, bên bố và bên mẹ, rồi đặt từng người vào.","en":"This reads too fast. Draw two branches, Dad’s and Mum’s, and place each person."}},
            {"vi":"Sai dòng 1, vì em gái của bố thuộc họ ngoại","en":"Wrong in row 1, because Dad’s sister is on Mum’s side","loi":{"vi":"Họ nội là bên ai? Người ấy là nữ thì có đổi sang bên kia không?","en":"Whose side is “noi”? Does being a woman move her to the other side?"}},
            {"vi":"Sai dòng 3, vì em gái của mẹ phải gọi là cô","en":"Wrong in row 3, because Mum’s sister should be called “co”","loi":{"vi":"Trong bài, cô là em gái của ai?","en":"In the lesson, whose sister is “co”?"}}],
          {"vi":"Em gái bố là cô (họ nội) và em gái mẹ là dì (họ ngoại) đều đúng. Riêng em trai của mẹ thuộc họ ngoại và gọi là cậu, không phải chú (họ nội); dòng 2 sai.","en":"Dad's sister (paternal) and Mum's sister (maternal) are right. Mum's brother is on Mum's side (cau), not Dad's side (chu); row 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Quan hệ","en":"Relation"},{"vi":"Cách gọi","en":"Term"}],"hang":[[{"vi":"Em gái của bố","en":"Dad's sister"},{"vi":"Cô (họ nội)","en":"Co (Dad)"}],[{"vi":"Em trai mẹ","en":"Mum's brother"},{"vi":"Chú (họ nội)","en":"Chu (Dad)"}],[{"vi":"Em gái của mẹ","en":"Mum's sister"},{"vi":"Dì (họ ngoại)","en":"Di (Mum)"}]],"alt":{"vi":"Bảng 3 dòng: Em gái của bố — Cô (họ nội); Em trai mẹ — Chú (họ nội); Em gái của mẹ — Dì (họ ngoại).","en":"3-row table: Dad's sister ;  Co (Dad); Mum's brother ;  Chu (Dad); Mum's sister ;  Di (Mum)."}}),
        q("s3-fr-kin-tt10", "s3-family-relatives", 0,
          {"vi":"Theo bài học, anh trai của bố gọi là bác. Nếu người ấy là em trai của bố thì cách gọi và họ hàng đổi thế nào?","en":"In the lesson, Dad’s older brother is called “bac”. What if he is Dad’s younger brother instead?"},
          {"vi":"Từ bác thành chú, vẫn là họ nội","en":"From “bac” to “chu”, still on Dad’s side"},
          [{"vi":"Từ bác thành cậu, chuyển sang họ ngoại","en":"From “bac” to “cau”, now on Mum’s side","loi":{"vi":"Người ấy vẫn là anh em của ai?","en":"Whose brother is he still?"}},
            {"vi":"Từ bác thành chú, chuyển sang họ ngoại","en":"From “bac” to “chu”, now on Mum’s side","loi":{"vi":"Đổi anh thành em có đổi được bên bố thành bên mẹ không?","en":"Does being younger move him from Dad’s side to Mum’s side?"}},
            {"vi":"Vẫn gọi là bác, vẫn là họ nội","en":"Still “bac”, still on Dad’s side","loi":{"vi":"Bài học có hai cách gọi cho anh và em của bố. Đó là những cách nào?","en":"The lesson has two names, one for older and one for younger. What are they?"}}],
          {"vi":"Anh trai của bố gọi là bác, em trai của bố gọi là chú. Cả hai đều bên bố nên đều là họ nội.","en":"Dad’s older brother is “bac” and his younger brother is “chu”. Both are on Dad’s side of the family."}),
        q("s3-fr-days-tt9", "s3-family-relatives", 3,
          {"vi":"Đức ghi 3 việc học sinh lớp 3 tự làm trong ngày kỉ niệm của gia đình như bảng. Con kiểm tra lại, thấy thế nào?","en":"Duc wrote 3 things a Grade 3 child can do alone on family days, as shown. Check it again. What do you find?"},
          {"vi":"Sai dòng 3, vì châm nến phải để người lớn làm","en":"Wrong in row 3, because an adult should light candles"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Với từng việc, con hỏi: tự làm một mình có an toàn không?","en":"This reads too fast. For each one, ask: is it safe to do alone?"}},
            {"vi":"Sai dòng 1, vì phải mua quà đắt chứ không vẽ thiệp","en":"Wrong in row 1, because you should buy a costly gift, not draw a card","loi":{"vi":"Bà nhận tấm thiệp cháu tự vẽ thì thấy thế nào?","en":"How does Gran feel about a card her grandchild drew?"}},
            {"vi":"Sai dòng 2, vì chưa gặp cụ thì không cần nghe","en":"Wrong in row 2, because no need to listen if you never met them","loi":{"vi":"Con chưa gặp cụ. Nhờ đâu con biết cụ là người thế nào?","en":"You never met them. How can you find out what they were like?"}}],
          {"vi":"Vẽ thiệp sinh nhật và lắng nghe chuyện xưa ngày giỗ đều phù hợp, lễ phép. Riêng tự dùng lửa châm nến ở dòng 3 dễ gây bỏng cháy, cần nhờ người lớn làm giúp.","en":"Drawing cards and listening to stories are great. Lighting candles alone in row 3 risks burns and fire; leave fire to adults."},
          {"loai":"bang","cot":[{"vi":"Dịp","en":"Occasion"},{"vi":"Việc tự làm","en":"Task alone"}],"hang":[[{"vi":"Sinh nhật bà","en":"Gran's b-day"},{"vi":"Vẽ thiệp tặng","en":"Draw a card"}],[{"vi":"Ngày giỗ cụ","en":"Memorial day"},{"vi":"Nghe kể chuyện","en":"Hear stories"}],[{"vi":"Tiệc mừng thọ","en":"Family party"},{"vi":"Tự châm nến","en":"Light candles"}]],"alt":{"vi":"Bảng 3 dòng: Sinh nhật bà — Vẽ thiệp tặng; Ngày giỗ cụ — Nghe kể chuyện; Tiệc mừng thọ — Tự châm nến.","en":"3-row table: Gran's b-day ;  Draw a card; Memorial day ;  Hear stories; Family party ;  Light candles."}}),
        q("s3-fr-days-tt10", "s3-family-relatives", 1,
          {"vi":"Nhà định mừng sinh nhật ông vào thứ Bảy, ngày 11 (giả sử). Nếu dời sang Chủ nhật ngay sau đó thì trên thiệp mời phải ghi ngày nào?","en":"The family plans Grandpa’s party for Saturday the 11th (made-up date). If it moves to the very next Sunday, which date goes on the invitation?"},
          {"vi":"Ngày 12","en":"The 12th"},
          [{"vi":"Ngày 18","en":"The 18th","loi":{"vi":"Cách này cộng cả một tuần. Từ thứ Bảy tới Chủ nhật ngay sau là mấy ngày?","en":"This adds a whole week. How many days are there from Saturday to the next Sunday?"}},
            {"vi":"Ngày 10","en":"The 10th","loi":{"vi":"Dời sang hôm sau thì số ngày tăng hay giảm?","en":"If it moves to a later day, does the date go up or down?"}},
            {"vi":"Vẫn là ngày 11","en":"Still the 11th","loi":{"vi":"Thứ Bảy và Chủ nhật có chung một ngày trên lịch không?","en":"Do Saturday and Sunday share one date on the calendar?"}}],
          {"vi":"Chủ nhật ngay sau thứ Bảy, cách một ngày: 11 + 1 = 12. Thiệp phải ghi ngày 12.","en":"Sunday comes one day after Saturday: 11 + 1 = 12. The invitation should say the 12th."})
      ]
    },
    {
      id: "tnxh3-tl-di-tich-bao-tang", title: {"vi":"TNXH 3 · Tìm chỗ nhầm, thử đổi: di tích, cảnh đẹp, bảo tàng","en":"Science 3 · Spot the slip, try a change: landmarks and museums"}, goal: GOAL,
      levels: [
        lv("s3-lm-tell", "Di tích và cảnh quan thiên nhiên", "Historic sites and natural places"),
        lv("s3-lm-care", "Cư xử khi tham quan", "Good manners when visiting"),
        lv("s3-mv-time", "Giờ tham quan", "Visiting times"),
        lv("s3-mv-ticket", "Tiền vé và khoản chi", "Tickets and costs")
      ],
      questions: [
        q("s3-lm-tell-tt9", "s3-landmarks", 1,
          {"vi":"Chi xếp 3 nơi nổi tiếng của Việt Nam vào hai nhóm như bảng. Nhận xét nào đúng?","en":"Chi sorted 3 famous places in Vietnam into two groups, as shown. Which comment is right?"},
          {"vi":"Sai dòng 2, vì Vịnh Hạ Long do thiên nhiên tạo ra","en":"Wrong in row 2, because nature made Ha Long Bay"},
          [{"vi":"Đúng hết, không dòng nào sai","en":"All correct, no row is wrong","loi":{"vi":"Cách này đọc lướt. Với từng nơi, con hỏi: do người xây hay có sẵn từ thiên nhiên?","en":"This reads too fast. For each place, ask: did people build it, or did nature make it?"}},
            {"vi":"Sai dòng 1, vì Cố đô Huế do thiên nhiên tạo ra","en":"Wrong in row 1, because nature made the old capital in Hue","loi":{"vi":"Cung điện và tường thành có tự mọc lên không?","en":"Do palaces and walls grow by themselves?"}},
            {"vi":"Sai dòng 3, vì Động Phong Nha do người xưa xây","en":"Wrong in row 3, because people long ago built Phong Nha Cave","loi":{"vi":"Trong động có những cột đá do nước nhỏ giọt rất lâu tạo thành. Ai làm ra chúng?","en":"Dripping water made stone columns in the cave over a very long time. Did people build them?"}}],
          {"vi":"Cố đô Huế là di tích lịch sử – văn hoá và Động Phong Nha là cảnh quan thiên nhiên đều đúng. Riêng Vịnh Hạ Long do tự nhiên tạo nên là cảnh quan thiên nhiên; dòng 2 sai.","en":"Hue Citadel (heritage) and Phong Nha Cave (natural) are right. Ha Long Bay was formed by nature, making it a natural landscape; row 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Địa danh","en":"Place"},{"vi":"Loại","en":"Type"}],"hang":[[{"vi":"Cố đô Huế","en":"Hue Citadel"},{"vi":"Di tích","en":"Heritage"}],[{"vi":"Vịnh Hạ Long","en":"Ha Long Bay"},{"vi":"Di tích","en":"Heritage"}],[{"vi":"Động Phong Nha","en":"Phong Nha Cave"},{"vi":"Thiên nhiên","en":"Natural"}]],"alt":{"vi":"Bảng 3 dòng: Cố đô Huế — Di tích; Vịnh Hạ Long — Di tích; Động Phong Nha — Thiên nhiên.","en":"3-row table: Hue Citadel ;  Heritage; Ha Long Bay ;  Heritage; Phong Nha Cave ;  Natural."}}),
        q("s3-lm-tell-tt10", "s3-landmarks", 3,
          {"vi":"Trên đỉnh núi có một ngôi chùa cổ. An đang giới thiệu ngọn núi. Nếu An chuyển sang giới thiệu ngôi chùa thì nhóm đổi thế nào?","en":"There is an old temple on top of a mountain. An is talking about the mountain. If An talks about the temple instead, how does the group change?"},
          {"vi":"Từ cảnh thiên nhiên sang di tích","en":"From natural site to historic site"},
          [{"vi":"Từ di tích sang cảnh thiên nhiên","en":"From historic site to natural site","loi":{"vi":"Ngọn núi do ai làm ra? Ngôi chùa do ai làm ra?","en":"What made the mountain? Who made the temple?"}},
            {"vi":"Vẫn là cảnh thiên nhiên","en":"Still a natural site","loi":{"vi":"Chùa ở trên núi. Vậy chùa có tự mọc lên như núi không?","en":"The temple is on the mountain. But did it form by itself like the mountain?"}},
            {"vi":"Vẫn là di tích","en":"Still a historic site","loi":{"vi":"Lúc đầu An nói về ngọn núi. Núi có phải do người xây không?","en":"At first An talks about the mountain. Did people build it?"}}],
          {"vi":"Ngọn núi do tự nhiên tạo nên là cảnh quan thiên nhiên, còn ngôi chùa cổ do ông cha xây dựng là di tích lịch sử – văn hoá.","en":"The mountain is a natural landscape formed by nature, whereas the ancient pagoda built by ancestors is a historic heritage site."}),
        q("s3-lm-care-tt9", "s3-landmarks", 0,
          {"vi":"Nhà Bảo đi thăm một ngôi đền cổ. Bảo ghi 3 việc nên làm như hình. Bài làm này đúng hay sai ở đâu?","en":"Bao’s family visits an old temple. Bao wrote 3 things to do, as shown. Is this right, or where does it go wrong?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì có thể bước qua rào để chụp ảnh","en":"Wrong at step 1, because you may step over the fence for a photo","loi":{"vi":"Rào đặt ở đó để giữ gì? Nếu ai cũng bước qua thì sao?","en":"What is the fence there to protect? What if everyone stepped over it?"}},
            {"vi":"Sai bước 2, vì đi chơi thì nói to cũng được","en":"Wrong at step 2, because it is fine to be loud on a trip","loi":{"vi":"Trong đền có người đang thắp hương. Nghe ồn, họ thấy thế nào?","en":"Someone is praying in the temple. How would the noise make them feel?"}},
            {"vi":"Sai bước 3, vì có thể để tạm vỏ bánh ở bồn cây","en":"Wrong at step 3, because you may leave the wrapper by a plant","loi":{"vi":"Mỗi khách để tạm một cái vỏ thì bồn cây sẽ ra sao?","en":"What if every visitor left one wrapper there?"}}],
          {"vi":"Cả 3 bước của Bảo đều văn minh: đi đúng lối, ăn mặc gọn gàng nói khẽ ở nơi trang nghiêm và bỏ rác đúng thùng để giữ gìn di tích.","en":"All 3 steps are respectful: follow marked paths, dress neatly and speak softly, and put rubbish in bins."},
          {"loai":"day","o":[{"vi":"Đi đúng lối tham quan quy định","en":"Follow marked visitor paths"},{"vi":"Ăn mặc gọn gàng và nói khẽ","en":"Dress neatly and speak softly"},{"vi":"Giữ vỏ bánh bỏ vào đúng thùng","en":"Keep wrappers for the waste bin"}],"alt":{"vi":"Dãy 3 ô: Đi đúng lối tham quan quy định, Ăn mặc gọn gàng và nói khẽ, Giữ vỏ bánh bỏ vào đúng thùng.","en":"3-step strip: Follow marked visitor paths, Dress neatly and speak softly, Keep wrappers for the waste bin."}}),
        q("s3-lm-care-tt10", "s3-landmarks", 2,
          {"vi":"Nhũ đá trong động lớn lên rất chậm. Nếu mỗi khách bẻ một mẩu nhỏ mang về thì sao?","en":"Stone shapes in a cave grow very slowly. What if each visitor breaks off a small piece to take home?"},
          {"vi":"Nhũ đá mất dần, rất lâu mới có lại","en":"They slowly disappear and take ages to come back"},
          [{"vi":"Không sao, vì mỗi người chỉ lấy ít","en":"Nothing, because each person takes only a little","loi":{"vi":"Một ngày có hàng trăm khách. Con cộng những mẩu nhỏ ấy lại xem.","en":"Hundreds of people come each day. Add up all those small pieces."}},
            {"vi":"Không sao, vì nhũ đá mọc lại ngay","en":"Nothing, because they grow back at once","loi":{"vi":"Con đọc lại đề: nhũ đá lớn lên nhanh hay chậm?","en":"Read the question again. Do they grow fast or slowly?"}},
            {"vi":"Động rộng ra nên đẹp hơn","en":"The cave gets roomier and prettier","loi":{"vi":"Khách tới động để ngắm gì? Thứ ấy bị bẻ hết thì còn gì để xem?","en":"What do people come to see? What if it is all broken off?"}}],
          {"vi":"Mỗi người một mẩu, nhiều người là hết. Nhũ đá cần rất nhiều năm mới lớn lại, nên chỉ ngắm, không bẻ.","en":"One piece each, and with many visitors it is all gone. It takes a great many years to grow again, so look but do not break it."}),
        q("s3-mv-time-tt9", "s3-museum-visit", 2,
          {"vi":"Nhà Lan đi lúc 9 giờ 40 sáng, đi hết 35 phút (giả sử). Lan tính: 1) 40 + 35 = 75 phút; 2) 75 phút = 1 giờ 5 phút; 3) Đến lúc 10 giờ 5. Nhận xét nào đúng?","en":"Lan’s family leaves at 9:40 am and travels for 35 minutes (made-up data). Lan wrote: 1) 40 + 35 = 75 minutes; 2) 75 minutes = 1 hour 5 minutes; 3) They arrive at 10:05. Which comment is right?"},
          {"vi":"Sai bước 2, vì 75 phút không phải 1 giờ 5 phút","en":"Wrong at step 2, because 75 minutes is not 1 hour 5 minutes"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn. Con quay kim đồng hồ từ 9 giờ 40 đi 35 phút rồi so lại.","en":"This trusts it. Turn the clock hands 35 minutes on from 9:40, then compare."}},
            {"vi":"Sai bước 1, vì 40 + 35 phải bằng 85","en":"Wrong at step 1, because 40 + 35 should be 85","loi":{"vi":"4 chục thêm 3 chục là mấy chục?","en":"What is 4 tens and 3 more tens?"}},
            {"vi":"Sai bước 3, vì 9 giờ thêm 1 giờ là 11 giờ","en":"Wrong at step 3, because 9 o’clock and 1 hour more is 11 o’clock","loi":{"vi":"Từ 9 giờ, kim giờ đi thêm một số thì tới số nào?","en":"From 9, the hour hand moves on one number. Where is it?"}}],
          {"vi":"40 + 35 = 75 phút là đúng. Vì 1 giờ = 60 phút nên 75 − 60 = 15 phút, tức 75 phút = 1 giờ 15 phút và đến lúc 10 giờ 15 sáng; bước 2 sai.","en":"40 + 35 = 75 minutes is right. Since 1 hour = 60 minutes, 75 − 60 = 15, giving 1 hour 15 minutes and arrival at 10:15 am; step 2 is wrong."}),
        q("s3-mv-time-tt10", "s3-museum-visit", 0,
          {"vi":"Đồng hồ chỉ giờ đoàn xuất phát buổi sáng (giả sử). Nếu đường đông, thời gian đi tăng từ 30 phút lên 45 phút thì giờ đến đổi thế nào?","en":"The clock shows when the group sets off in the morning (made-up data). If the trip takes 45 minutes instead of 30, how does the arrival time change?"},
          {"vi":"Từ 9 giờ 55 thành 10 giờ 10","en":"From 9:55 to 10:10"},
          [{"vi":"Từ 9 giờ 55 thành 10 giờ","en":"From 9:55 to 10:00","loi":{"vi":"Con tính xem 45 phút hơn 30 phút bao nhiêu rồi đếm tiếp.","en":"How much more than 30 minutes is 45? Count on by that much."}},
            {"vi":"Từ 9 giờ 55 thành 9 giờ 40","en":"From 9:55 to 9:40","loi":{"vi":"Đi lâu hơn thì đến sớm hơn hay muộn hơn?","en":"If the trip is longer, do they arrive earlier or later?"}},
            {"vi":"Từ 9 giờ 55 thành 10 giờ 40","en":"From 9:55 to 10:40","loi":{"vi":"Cách này cộng cả 45 phút vào giờ đến cũ. 45 phút phải tính từ lúc nào?","en":"This adds all 45 minutes to the old arrival time. When should the 45 minutes start?"}}],
          {"vi":"Đi 30 phút từ 9 giờ 25 đến lúc 9 giờ 55 sáng. Tăng lên 45 phút (thêm 15 phút): 9 giờ 55 + 5 phút = 10 giờ, thêm 10 phút thành 10 giờ 10 phút sáng.","en":"30 minutes from 9:25 reaches 9:55 am. Adding 15 more minutes for 45 minutes total brings arrival to 10:10 am."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":25,"nhan":{"vi":"Giờ đi (sáng)","en":"Leave (am)"}}],"alt":{"vi":"Đồng hồ kim chỉ 9 giờ 25 phút sáng, nhãn Giờ đi (sáng).","en":"Analogue clock showing 9:25 am, labelled Leave (am)."}}),
        q("s3-mv-ticket-tt9", "s3-museum-visit", 3,
          {"vi":"Nhà Nam mua 1 vé người lớn, 2 vé trẻ em và gửi 1 xe: 1) Vé trẻ em: 24 000 đồng; 2) Tất cả: 48 000 đồng; 3) Đưa 50 000 đồng, thừa 2 000 đồng. Bài làm này đúng hay sai ở đâu?","en":"Nam’s family needs 1 adult ticket, 2 child tickets and parking for 1 bike: 1) Child tickets: 24 000 dong; 2) Total: 48 000; 3) They pay 50 000 and get 2 000 back. Is this right, or where does it go wrong?"},
          {"vi":"Sai bước 2, vì còn thiếu tiền gửi xe","en":"Wrong at step 2, because the bike parking is missing"},
          [{"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Cách này tin luôn. Con đọc lại đề, tự tính từ đầu theo bảng rồi so với Nam.","en":"This trusts it. Read the question, work it out from the table, then compare with Nam."}},
            {"vi":"Sai bước 1, vì 2 vé trẻ em hết 14 000 đồng","en":"Wrong at step 1, because 2 child tickets cost 14 000","loi":{"vi":"Con lấy giá một vé trẻ em trong bảng, cộng hai lần.","en":"Find the price of one child ticket and add it twice."}},
            {"vi":"Sai bước 3, vì phải thừa 12 000 đồng","en":"Wrong at step 3, because they should get 12 000 back","loi":{"vi":"Con đếm từ 48 nghìn lên 50 nghìn.","en":"Count up from 48 thousand to 50 thousand."}}],
          {"vi":"2 vé trẻ em là 24 000 đ đúng. Nhưng tổng phải cộng đủ cả 1 vé lớn (24 000 đ), 2 vé trẻ (24 000 đ) và gửi xe (4 000 đ) = 52 000 đ; bước 2 sai.","en":"Two child tickets are 24 000 d. Adding 1 adult (24 000 d), 2 child (24 000 d), and parking (4 000 d) totals 52 000 d; step 2 is wrong."},
          {"loai":"bang","cot":[{"vi":"Khoản chi","en":"Item"},{"vi":"Giá (giả sử)","en":"Price (est.)"}],"hang":[[{"vi":"Vé người lớn","en":"Adult ticket"},{"vi":"24 000 đ","en":"24 000 d"}],[{"vi":"Vé trẻ em","en":"Child ticket"},{"vi":"12 000 đ","en":"12 000 d"}],[{"vi":"Gửi xe đạp","en":"Bike parking"},{"vi":"4 000 đ","en":"4 000 d"}]],"alt":{"vi":"Bảng giá giả sử: Vé người lớn 24 000 đ, Vé trẻ em 12 000 đ, Gửi xe đạp 4 000 đ.","en":"Hypothetical prices: Adult ticket 24 000 d, Child ticket 12 000 d, Bike parking 4 000 d."}}),
        q("s3-mv-ticket-tt10", "s3-museum-visit", 1,
          {"vi":"Vé bảo tàng (giả sử): người lớn 22 000 đồng, trẻ em 11 000 đồng. Hai người lớn và một trẻ em hết 55 000 đồng. Nếu thêm một trẻ em thì tổng đổi thế nào?","en":"Museum tickets (made-up prices): adults 22 000 dong, children 11 000. Two adults and one child pay 55 000. How does the total change with one more child?"},
          {"vi":"Từ 55 000 đồng lên 66 000 đồng","en":"From 55 000 to 66 000 dong"},
          [{"vi":"Từ 55 000 đồng lên 77 000 đồng","en":"From 55 000 to 77 000 dong","loi":{"vi":"Người đi thêm mua loại vé nào?","en":"Which kind of ticket does the extra person need?"}},
            {"vi":"Từ 55 000 đồng còn 44 000 đồng","en":"From 55 000 to 44 000 dong","loi":{"vi":"Thêm người thì thêm vé hay bớt vé?","en":"With one more person, are there more tickets or fewer?"}},
            {"vi":"Vẫn là 55 000 đồng","en":"Still 55 000 dong","loi":{"vi":"Đề có nói trẻ em được vào miễn phí không?","en":"Does the question say children get in free?"}}],
          {"vi":"Ban đầu 2 vé lớn và 1 vé trẻ hết 55 000 đồng. Thêm 1 em nhỏ cần mua thêm 1 vé trẻ em 11 000 đồng, nên tổng tăng lên 55 000 + 11 000 = 66 000 đồng.","en":"Starting from 55 000 d, adding 1 child ticket (11 000 d) raises the total to 55 000 + 11 000 = 66 000 d."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { tnxh3: KL.tnxh3TimLoi4Drills };
})(typeof window === 'undefined' ? globalThis : window);

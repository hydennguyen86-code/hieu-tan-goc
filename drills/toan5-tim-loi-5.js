/* Bộ luyện Toán 5 tìm chỗ nhầm và đổi một dữ kiện, phần 5: 2 kĩ năng, mỗi kĩ năng 4 câu (tt5, tt7: bài làm của bạn đúng chưa, nhầm ở đâu; tt6, tt8: đổi một điều thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan5-tim-loi-5.test.js.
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
    'luoi': function (h) {
      var c = Math.min(36, Math.floor(360 / h.dong[0].length)), x0 = 200 - h.dong[0].length * c / 2, s = '';
      h.dong.forEach(function (d, r) { d.split('').forEach(function (ch, k) {
        var x = x0 + k * c, y = 14 + r * c;
        s += box(x, y, c, c, ch === '#' ? '#86efac' : '#ffffff', LINE, 0, ' data-cell="' + ch + '"');
        if (ch === 'n') s += poly([[x, y + c], [x + c, y + c], [x + c, y]], '#86efac');
      }); });
      return [28 + h.dong.length * c, s];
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
    var x = { id: id, type: 'mcq', kind: /-tt[57]$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.toan5TimLoi5Drills = [
    {
      id: "toan5-tl-lap-phep-thu", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: lặp lại phép thử","en":"Maths 5 · Spot the slip, try a change: repeating a test"}, goal: GOAL,
      levels: [
        lv("m5-rc-ratio", "Tỉ số số lần lặp lại", "Ratio of times"),
        lv("m5-rc-variation", "Mỗi lượt một khác", "Every round differs")
      ],
      questions: [
        q("m5-rc-ratio-tt5", "m5-repeat-count", 1,
          {"vi":"Hải tung đồng xu 30 lần. Mặt sấp được 4 bó và 3 vạch lẻ, mỗi bó có 4 vạch đứng và 1 vạch gạch chéo. Hải làm đúng hết chưa, hay sai ở đâu?","en":"Hai tosses a coin 30 times. Tails gets 4 bundles and 3 extra marks. Each bundle is 4 upright marks and 1 mark across them. Is it all correct, or where does Hai go wrong?"},
          {"vi":"Sai bước 1, vì mỗi bó là 5 lần, không phải 4","en":"Wrong at step 1, because a bundle is 5 tosses, not 4"},
          [{"vi":"Sai bước 2, vì tổng phải trừ số lần mặt sấp","en":"Wrong at step 2, because tails must be taken off the total","loi":{"vi":"Tổng số lần tung có tính cả những lần ra sấp không?","en":"Does the total number of tosses include the tails?"}},
            {"vi":"Sai bước 3, vì phải so mặt sấp với mặt ngửa","en":"Wrong at step 3, because tails must be compared with heads","loi":{"vi":"Tỉ số cần tìm so mặt sấp với cả lượt tung hay với mặt kia?","en":"Is this ratio out of all the tosses, or against the other side?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con vẽ lại các vạch ra giấy rồi đếm từng vạch một.","en":"Draw the marks on paper and count them one by one."}}],
          {"vi":"Vạch gạch chéo cũng là một lần tung. Mặt sấp ra 4 × 5 + 3 = 23 lần, nên tỉ số là 23/30.","en":"The mark across is one toss too. Tails came up 4 × 5 + 3 = 23 times, so the ratio is 23/30."},
          {"loai":"day","o":[{"vi":"Mặt sấp: 4 × 4 + 3 = 19","en":"Tails: 4 × 4 + 3 = 19"},{"vi":"Tổng số lần tung: 30","en":"Tosses in all: 30"},{"vi":"Tỉ số mặt sấp: 19/30","en":"Ratio of tails: 19/30"}],"alt":{"vi":"Dãy 3 bước: Mặt sấp: 4 × 4 + 3 = 19; Tổng số lần tung: 30; Tỉ số mặt sấp: 19/30.","en":"Three steps: Tails: 4 × 4 + 3 = 19; Tosses in all: 30; Ratio of tails: 19/30."}}),
        q("m5-rc-ratio-tt6", "m5-repeat-count", 0,
          {"vi":"Vy rút một viên sỏi, ghi màu rồi trả lại túi. Bảng ghi 16 lần đầu. Nếu Vy rút thêm 4 lần và cả 4 lần đều ra sỏi xám thì tỉ số số lần ra sỏi trắng đổi thế nào?","en":"Vy takes out a pebble, notes its colour and puts it back. The table shows the first 16 turns. If Vy takes 4 more turns and all 4 are grey, how does the ratio for white change?"},
          {"vi":"Nhỏ đi, còn 6/20","en":"It gets smaller: 6/20"},
          [{"vi":"Như cũ, vẫn là 6/16","en":"It stays the same: 6/16","loi":{"vi":"Sỏi trắng không ra thêm lần nào. Còn tổng số lần rút thì sao?","en":"White did not come up again. What about the total number of turns?"}},
            {"vi":"Lớn lên, thành 10/20","en":"It gets bigger: 10/20","loi":{"vi":"Cả 4 lần rút thêm ra màu nào?","en":"What colour came up in the 4 extra turns?"}},
            {"vi":"Nhỏ đi, còn 6/14","en":"It gets smaller: 6/14","loi":{"vi":"Số ở dưới này mới là số lần của một màu. Tỉ số cần so với gì?","en":"This bottom number counts only one colour. What should the ratio be out of?"}}],
          {"vi":"Sỏi trắng vẫn ra 6 lần, tổng tăng từ 16 lên 20. Cùng tử số mà mẫu số lớn hơn thì phân số nhỏ hơn, nên 6/20 nhỏ hơn 6/16.","en":"White still came up 6 times, and the total went from 16 to 20. With the same top number, a bigger bottom number makes a smaller fraction, so 6/20 is less than 6/16."},
          {"loai":"bang","cot":[{"vi":"Màu sỏi","en":"Pebble"},{"vi":"Số lần","en":"Times"}],"hang":[[{"vi":"Trắng","en":"White"},"6"],[{"vi":"Xám","en":"Grey"},"10"]],"alt":{"vi":"Bảng. Màu sỏi: Trắng, Số lần: 6; Màu sỏi: Xám, Số lần: 10.","en":"Table. Pebble: White, Times: 6; Pebble: Grey, Times: 10."}}),
        q("m5-rc-ratio-tt7", "m5-repeat-count", 3,
          {"vi":"Vòng quay có ba màu. Tổ Hai quay 40 lần: tỉ số ra đỏ là 3/8, ra xanh là 1/4, còn lại ra vàng. Ngọc tìm tỉ số ra vàng. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"A spinner has three colours. A group spins it 40 times: the ratio for red is 3/8, for green 1/4, and the rest are yellow. Ngoc finds the ratio for yellow. Check each step: is this work right?"},
          {"vi":"Sai bước 3, vì tổng vẫn là 40 lần","en":"Wrong at step 3, because the total is still 40 spins"},
          [{"vi":"Sai bước 1, vì 3/8 nghĩa là chỉ ra đỏ 3 lần","en":"Wrong at step 1, because 3/8 means red came up only 3 times","loi":{"vi":"Nếu quay 8 lần thì 3 lần đỏ. Tổ Hai quay bao nhiêu lần?","en":"With 8 spins it would be 3 reds. How many spins were there?"}},
            {"vi":"Sai bước 2, vì phải lấy 1/4 của số lần còn lại","en":"Wrong at step 2, because it should be 1/4 of the spins left","loi":{"vi":"Tỉ số ra xanh được so với cả lượt quay hay với phần còn lại?","en":"Is the ratio for green out of all the spins, or out of what is left?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con cộng ba tỉ số lại. Cả ba màu gộp lại phải được bao nhiêu phần?","en":"Add the three ratios. What should all three colours make together?"}}],
          {"vi":"Đỏ 15 lần, xanh 10 lần, nên vàng 40 − 15 − 10 = 15 lần. Tỉ số ra vàng so với cả 40 lần là 15/40. Số 25 chỉ là số lần ra hai màu kia.","en":"Red came up 15 times and green 10 times, so yellow came up 40 − 15 − 10 = 15 times. Out of all 40 spins, that is 15/40. The 25 counts only the other two colours."},
          {"loai":"day","o":[{"vi":"Đỏ: 40 × 3/8 = 15 lần","en":"Red: 40 × 3/8 = 15 times"},{"vi":"Xanh: 40 × 1/4 = 10 lần","en":"Green: 40 × 1/4 = 10 times"},{"vi":"Vàng: 15 lần, tỉ số 15/25","en":"Yellow: 15 times, ratio 15/25"}],"alt":{"vi":"Dãy 3 bước: Đỏ: 40 × 3/8 = 15 lần; Xanh: 40 × 1/4 = 10 lần; Vàng: 15 lần, tỉ số 15/25.","en":"Three steps: Red: 40 × 3/8 = 15 times; Green: 40 × 1/4 = 10 times; Yellow: 15 times, ratio 15/25."}}),
        q("m5-rc-ratio-tt8", "m5-repeat-count", 2,
          {"vi":"Biểu đồ ghi số lần con quay dừng ở mỗi màu. Xem lại thì có 4 lần ra xanh bị ghi nhầm vào cột tím. Sửa cho đúng thì tỉ số số lần ra đỏ so với tổng là bao nhiêu?","en":"The chart shows how many times a spinner stopped on each colour. In fact, 4 greens were put in the purple bar by mistake. Once that is fixed, what is the ratio of reds to the total?"},
          {"vi":"Vẫn là 8/40","en":"Still 8/40"},
          [{"vi":"Đổi thành 8/36","en":"It becomes 8/36","loi":{"vi":"Cột tím bớt 4. Cột nào phải thêm vào?","en":"Purple loses 4. Which bar must gain them?"}},
            {"vi":"Đổi thành 8/44","en":"It becomes 8/44","loi":{"vi":"Cột xanh thêm 4. Số lần ấy lấy từ đâu ra?","en":"Green gains 4. Where did those come from?"}},
            {"vi":"Đổi thành 4/40","en":"It becomes 4/40","loi":{"vi":"Có lần nào ra đỏ bị ghi nhầm không?","en":"Was any red put in the wrong place?"}}],
          {"vi":"Tím còn 8, xanh thành 24, tổng vẫn là 8 + 8 + 24 = 40. Số lần ra đỏ cũng không đổi, nên tỉ số vẫn là 8/40.","en":"Purple drops to 8 and green rises to 24, so the total is still 8 + 8 + 24 = 40. The reds do not change either, so the ratio stays 8/40."},
          {"loai":"cot","donVi":{"vi":"Lần","en":"Times"},"vach":4,"cot":[{"so":8,"nhan":{"vi":"Đỏ","en":"Red"}},{"so":12,"nhan":{"vi":"Tím","en":"Purple"}},{"so":20,"nhan":{"vi":"Xanh","en":"Green"}}],"alt":{"vi":"Biểu đồ cột, đơn vị lần, mỗi vạch 4: Đỏ 8, Tím 12, Xanh 20.","en":"Bar chart in times, 4 per mark: Red 8, Purple 12, Green 20."}}),
        q("m5-rc-variation-tt5", "m5-repeat-count", 0,
          {"vi":"Bảng ghi hai đợt Phúc gieo xúc xắc. Phúc viết: ý 1, hai đợt khác nhau là chuyện thường; ý 2, đợt sau sẽ ra ít để bù cho đợt 2; ý 3, gộp cả 60 lần thì đáng tin hơn. Theo con, bài của Phúc thế nào?","en":"The table shows two rounds of Phuc rolling a dice. Phuc writes: point 1, it is normal for rounds to differ; point 2, the next round will be low to make up for round 2; point 3, all 60 rolls together are more reliable. What do you think of Phuc’s work?"},
          {"vi":"Sai ý 2, vì xúc xắc không nhớ đợt trước","en":"Wrong at point 2, because a dice does not remember past rolls"},
          [{"vi":"Sai ý 1, vì cùng xúc xắc thì phải ra như nhau","en":"Wrong at point 1, because the same dice must give the same result","loi":{"vi":"Con gieo thử hai đợt, mỗi đợt 10 lần. Hai đợt có giống hệt nhau không?","en":"Try two rounds of 10 rolls. Do they come out just the same?"}},
            {"vi":"Sai ý 3, vì chỉ nên tính đợt ra nhiều hơn","en":"Wrong at point 3, because only the higher round should count","loi":{"vi":"Bỏ một đợt đi thì số lần thử nhiều lên hay ít đi?","en":"If you drop a round, do you have more rolls or fewer?"}},
            {"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong","loi":{"vi":"Con hỏi lại từng ý: điều gì làm cho nó xảy ra?","en":"Ask of each point: what would make it happen?"}}],
          {"vi":"Mỗi lần gieo đều ngẫu nhiên. Đợt trước ra nhiều hay ít không làm đợt sau phải bù lại.","en":"Every roll is random. A high or low round does not make the next round even things out."},
          {"loai":"bang","cot":[{"vi":"Đợt gieo","en":"Round"},{"vi":"Ra mặt 5 chấm","en":"Rolled a 5"}],"hang":[[{"vi":"Đợt 1","en":"Round 1"},"4/30"],[{"vi":"Đợt 2","en":"Round 2"},"7/30"]],"alt":{"vi":"Bảng. Đợt gieo: Đợt 1, Ra mặt 5 chấm: 4/30; Đợt gieo: Đợt 2, Ra mặt 5 chấm: 7/30.","en":"Table. Round: Round 1, Rolled a 5: 4/30; Round: Round 2, Rolled a 5: 7/30."}}),
        q("m5-rc-variation-tt6", "m5-repeat-count", 3,
          {"vi":"Bánh xe quay thưởng chia hai phần bằng nhau, xanh và vàng. Nếu sơn lại cho phần xanh rộng gấp 3 phần vàng rồi quay 100 lần thì số lần ra xanh thế nào?","en":"A prize wheel has two equal parts, green and yellow. If it is repainted so that green is 3 times as wide as yellow and spun 100 times, how often will it stop on green?"},
          {"vi":"Thường nhiều hơn 50, nhưng không biết chắc mấy lần","en":"Usually over 50, but we cannot be sure how many"},
          [{"vi":"Vẫn quanh 50 lần, vì trên bánh xe vẫn chỉ có hai màu","en":"Still about 50, because the wheel still has two colours","loi":{"vi":"Hai phần có còn rộng bằng nhau không?","en":"Are the two parts still equally wide?"}},
            {"vi":"Đúng 75 lần, vì phần xanh chiếm 3/4 bánh xe","en":"Exactly 75, because green is 3/4 of the wheel","loi":{"vi":"Quay hai lượt, mỗi lượt 100 lần, có chắc ra cùng một số không?","en":"If you spin 100 times twice, must you get the same number?"}},
            {"vi":"Cả 100 lần, vì phần xanh rộng hơn hẳn phần vàng","en":"All 100, because green is much wider than yellow","loi":{"vi":"Phần vàng còn trên bánh xe không?","en":"Is there still some yellow on the wheel?"}}],
          {"vi":"Phần xanh rộng hơn nên dễ dừng ở xanh hơn, thường quanh 75 lần. Nhưng mỗi lượt quay ngẫu nhiên nên có thể hơn hay kém một ít.","en":"Green is wider, so the wheel stops there more easily, usually about 75 times. But spins are random, so it may be a little more or less."}),
        q("m5-rc-variation-tt7", "m5-repeat-count", 1,
          {"vi":"Bảng ghi hai lượt Linh rút bi rồi bỏ lại. Linh viết: ý 1, hai lượt có thể ra tỉ số khác nhau; ý 2, thêm một lần ra vàng thì tỉ số của lượt 1 đổi nhiều hơn; ý 3, nên tin lượt 2 hơn. Nhận xét nào về bài của Linh là đúng?","en":"The table shows two rounds of Linh taking out a marble and putting it back. Linh writes: point 1, the rounds may have different ratios; point 2, one more yellow would change round 1 more; point 3, round 2 is more reliable. Which comment on Linh’s work is right?"},
          {"vi":"Đúng hết, không ý nào sai","en":"All correct, no point is wrong"},
          [{"vi":"Sai ý 1, vì cùng một túi bi thì tỉ số phải như nhau","en":"Wrong at point 1, because the same bag must give the same ratio","loi":{"vi":"Bạn rút có nhìn vào túi không? Có biết trước sẽ ra màu nào không?","en":"Can Linh see into the bag? Is the next colour known?"}},
            {"vi":"Sai ý 2, vì thêm một lần thì lượt nào cũng đổi như nhau","en":"Wrong at point 2, because one more changes both rounds equally","loi":{"vi":"Thêm một lần vào 10 lần và thêm một lần vào 80 lần, bên nào thấy khác nhiều?","en":"Add one to 10 turns, and add one to 80 turns. Which changes more?"}},
            {"vi":"Sai ý 3, vì lượt 1 rút ít nên dễ ra đúng hơn","en":"Wrong at point 3, because round 1 is short, so it is more exact","loi":{"vi":"Rút ít lần thì tỉ số dao động nhiều hay ít?","en":"With only a few turns, does the ratio jump about more or less?"}}],
          {"vi":"Cả ba ý đều đúng. Lượt 1 mới có 10 lần nên một lần ra vàng đã làm tỉ số đổi nhiều. Lượt 2 có 80 lần nên tỉ số ít dao động hơn.","en":"All three points are right. Round 1 has only 10 turns, so a single yellow changes its ratio a lot. Round 2 has 80 turns, so its ratio jumps about less."},
          {"loai":"bang","cot":[{"vi":"Lượt","en":"Round"},{"vi":"Số lần","en":"Turns"},{"vi":"Ra vàng","en":"Yellow"}],"hang":[[{"vi":"Lượt 1","en":"Round 1"},"10","3"],[{"vi":"Lượt 2","en":"Round 2"},"80","38"]],"alt":{"vi":"Bảng. Lượt: Lượt 1, Số lần: 10, Ra vàng: 3; Lượt: Lượt 2, Số lần: 80, Ra vàng: 38.","en":"Table. Round: Round 1, Turns: 10, Yellow: 3; Round: Round 2, Turns: 80, Yellow: 38."}}),
        q("m5-rc-variation-tt8", "m5-repeat-count", 2,
          {"vi":"Tung một đồng xu bình thường 5 lần, cả 5 lần đều ngửa. Nếu tung thêm 95 lần nữa rồi tính trên cả 100 lần thì tỉ số mặt ngửa thường thế nào?","en":"A normal coin is tossed 5 times and gets heads each time. If it is tossed 95 more times and all 100 are counted, what is the ratio of heads usually like?"},
          {"vi":"Về gần một nửa, vì 5 lần đầu chỉ là phần nhỏ","en":"Close to a half, as the first 5 are only a small part"},
          [{"vi":"Vẫn là tất cả, vì đồng xu đang theo đà ra ngửa","en":"Still all of them, as the coin is on a run of heads","loi":{"vi":"Đồng xu có biết lần trước nó ra mặt nào không?","en":"Does the coin know which side came up last time?"}},
            {"vi":"Kém hẳn một nửa, vì mặt sấp phải ra bù lại","en":"Well under a half, as tails must catch up","loi":{"vi":"Có điều gì bắt đồng xu phải trả lại cho đủ không?","en":"Does anything make the coin pay the tails back?"}},
            {"vi":"Không đoán được gì, vì tung là ngẫu nhiên","en":"We cannot say anything, as tossing is random","loi":{"vi":"Từng lần thì khó đoán. Còn khi tung rất nhiều lần thì sao?","en":"One toss is hard to guess. What about very many tosses?"}}],
          {"vi":"95 lần sau thường ra ngửa chừng một nửa. Gộp lại, 5 lần đầu chỉ chiếm 5/100 nên không kéo tỉ số đi xa. Đồng xu không hề “bù lại”.","en":"About half of the next 95 are usually heads. In all, the first 5 are only 5/100, so they do not pull the ratio far. The coin does not “pay back” anything."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5TimLoi5Drills };
})(typeof window === 'undefined' ? globalThis : window);

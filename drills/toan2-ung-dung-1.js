/* Bộ luyện Toán 2 trong đời thực, phần 1: 8 kĩ năng, mỗi kĩ năng 2 câu ứng dụng.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-ung-dung.test.js.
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

  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu: dùng toán vào việc thật hằng ngày.', en: 'Two questions per skill: using maths in everyday life.' };

  KL.toan2UngDung1Drills = [
    {
      id: "toan2-ud-qua-10", title: {"vi":"Toán 2 · Cộng, trừ qua 10 trong đời thực","en":"Maths 2 · Past 10 in real life"}, goal: GOAL,
      levels: [
        lv("m2-a20-add", "Cộng qua 10", "Adding across 10"),
        lv("m2-a20-sub", "Trừ qua 10", "Subtracting across 10"),
        lv("m2-ml-find", "Nhiều hơn thì cộng, ít hơn thì trừ", "More: add. Fewer: subtract"),
        lv("m2-ml-who", "Xem ai nhiều hơn, hơn mấy", "Who has more, and how many more")
      ],
      questions: [
        q("m2-a20-add-tt1", "m2-add-sub-20", 1,
          {"vi":"Khay 10 ô đã có trứng như hình. Mẹ mua thêm 6 quả. Xếp đầy khay thì còn mấy quả ở ngoài?","en":"The 10-egg tray has eggs as shown. Mum buys 6 more. She fills the tray. How many eggs are left outside?"},
          {"vi":"4 quả","en":"4 eggs"},
          [{"vi":"2 quả","en":"2 eggs","loi":{"vi":"Con đếm số ô trống rồi xếp từng quả vào. Sau đó đếm số quả còn lại.","en":"Count the empty spaces and put the eggs in one by one. Then count what is left."}},
            {"vi":"6 quả","en":"6 eggs","loi":{"vi":"Con xem khay còn ô trống không. Có quả nào được xếp thêm vào khay không?","en":"Look for empty spaces in the tray. Do any eggs go in?"}}],
          {"vi":"Khay có 8 quả, thêm 2 quả là đủ 10. 6 gồm 2 và 4 nên còn 4 quả ở ngoài.","en":"The tray has 8 eggs, and 2 more make 10. 6 is 2 and 4, so 4 are left outside."},
          {"loai":"luoi","dong":["#####","###.."],"alt":{"vi":"Khay 10 ô gồm 2 hàng 5 ô, có 8 ô tô đậm và 2 ô trống","en":"10-slot tray of 2 rows of 5, with 8 filled slots and 2 empty"}}),
        q("m2-a20-add-tt2", "m2-add-sub-20", 2,
          {"vi":"Xe có 7 bạn nữ và 6 bạn nam. Bin tính tổng bạn như hình. Bin sai ở đâu?","en":"A bus has 7 girls and 6 boys. Bin found the total as shown. Where is Bin wrong?"},
          {"vi":"Tách 6 thành 3 và 2","en":"Split 6 into 3 and 2"},
          [{"vi":"Cộng 7 với 3 bằng 10","en":"Added 7 and 3 to 10","loi":{"vi":"7 cộng 3 đúng là 10. Con xếp 7 que và 6 que, đếm tất cả xem có ra 12 không.","en":"7 and 3 do make 10. Put out 7 sticks and 6 sticks. Count them all. Do you get 12?"}},
            {"vi":"Cộng 10 với 2 bằng 12","en":"Added 10 and 2 to 12","loi":{"vi":"10 cộng 2 đúng là 12. Con xếp 7 que và 6 que, đếm tất cả xem có ra 12 không.","en":"10 and 2 do make 12. Put out 7 sticks and 6 sticks. Count them all. Do you get 12?"}}],
          {"vi":"6 gồm 3 và 3, không phải 3 và 2. Do đó 7 + 6 = 7 + 3 + 3 = 13 bạn.","en":"6 splits into 3 and 3, not 3 and 2. So 7 + 6 = 7 + 3 + 3 = 13 kids."},
          {"loai":"day","o":[{"vi":"Tách 6 thành 3 và 2","en":"Split 6 into 3 and 2"},{"vi":"Lấp 10: 7 + 3 = 10","en":"Make 10: 7 + 3 = 10"},{"vi":"Thêm 2 được 12 bạn","en":"Add 2 to get 12"}],"alt":{"vi":"Sơ đồ của Bin: Tách 6 thành 3 và 2 → Lấp 10: 7 + 3 = 10 → Thêm 2 được 12 bạn","en":"Bin's steps: Split 6 into 3 and 2 → Make 10: 7 + 3 = 10 → Add 2 to get 12"}}),
        q("m2-a20-sub-tt1", "m2-add-sub-20", 0,
          {"vi":"Khay 10 bánh như hình và ngoài đĩa có thêm 3 bánh. Ăn 5 cái, còn mấy cái bánh?","en":"The 10-cake tray is full as shown, with 3 more on a plate. Eat 5 cakes. How many are left?"},
          {"vi":"8 cái","en":"8 cakes"},
          [{"vi":"9 cái","en":"9 cakes","loi":{"vi":"Số này bớt thiếu một cái bánh. Hãy ăn hết 3 cái ngoài đĩa trước rồi bớt tiếp trong khay.","en":"This took away one cake too few. Take the 3 on the plate first, then take the rest from the tray."}},
            {"vi":"12 cái","en":"12 cakes","loi":{"vi":"Ăn 5 cái thì phải ít hơn 10 cái trong khay. Hãy xếp 13 que rồi bớt dần từng que.","en":"Eating 5 leaves fewer than 10 cakes. Place 13 sticks and take away 5 one by one."}}],
          {"vi":"Có 13 cái bánh. Bớt 3 cái ngoài đĩa còn 10, bớt tiếp 2 cái còn 8 cái.","en":"There are 13 cakes. Take 3 off the plate to leave 10, then take 2 more to leave 8."},
          {"loai":"luoi","dong":["#####","#####"],"alt":{"vi":"Khay 10 ô gồm 2 hàng 5 ô, cả 10 ô đều tô đậm","en":"10-slot tray of 2 rows of 5, all 10 slots filled"}}),
        q("m2-a20-sub-tt2", "m2-add-sub-20", 2,
          {"vi":"An gấp hạc giấy như hình rồi tặng bạn 6 con. An còn lại mấy con hạc?","en":"An folded paper cranes as shown and gave 6 away. How many cranes are left?"},
          {"vi":"9 con","en":"9 cranes"},
          [{"vi":"8 con","en":"8 cranes","loi":{"vi":"Cách này bớt dư một con. Hãy đếm tất cả số hạc trước rồi gạch bớt đúng 6 con.","en":"This took away one too many. Count all the cranes first, then cross out 6."}},
            {"vi":"10 con","en":"10 cranes","loi":{"vi":"Số này mới bớt về 10 mà chưa bớt nốt phần còn lại. Hãy đếm lại số hạc đã tặng.","en":"This stopped at 10 without taking the last one away. Recount how many cranes were given."}}],
          {"vi":"An có 8 + 7 = 15 con hạc. Bớt 5 còn 10, bớt tiếp 1 còn 9 con.","en":"An has 8 + 7 = 15 cranes. Take 5 to make 10, then take 1 more to leave 9."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"con hạc","en":"cranes"},"hang":[{"nhan":{"vi":"Hạc xanh","en":"Blue"},"soHinh":8},{"nhan":{"vi":"Hạc đỏ","en":"Red"},"soHinh":7}],"alt":{"vi":"Biểu đồ tranh (mỗi hình 1 con hạc): Hạc xanh 8 con, Hạc đỏ 7 con","en":"Pictograph (each icon = 1 crane): Blue 8, Red 7"}}),
        q("m2-ml-find-tt1", "m2-more-less", 0,
          {"vi":"Hà có số bút màu như hình. Nam nhiều hơn Hà 5 bút. Nam có mấy bút màu?","en":"Ha has crayons as shown. Nam has 5 more crayons than Ha. How many crayons does Nam have?"},
          {"vi":"14 bút","en":"14 crayons"},
          [{"vi":"4 bút","en":"4 crayons","loi":{"vi":"Nam nhiều hơn Hà nên thanh của Nam phải dài hơn. Hãy vẽ hai thanh để xem ai nhiều hơn.","en":"Nam has more than Ha, so Nam's bar must be longer. Draw two bars to compare."}},
            {"vi":"13 bút","en":"13 crayons","loi":{"vi":"Số này thiếu một bút. Hãy đếm đủ số bút của Hà rồi lấp đủ 10 và đếm tiếp.","en":"This is short by one crayon. Count all of Ha's crayons, make 10, and count on."}}],
          {"vi":"Hà có 5 + 4 = 9 bút. Nam nhiều hơn 5 bút nên có 9 + 5 = 14 bút.","en":"Ha has 5 + 4 = 9 crayons. Nam has 5 more, so 9 + 5 = 14 crayons."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"bút màu","en":"crayons"},"hang":[{"nhan":{"vi":"Bút đỏ","en":"Red"},"soHinh":5},{"nhan":{"vi":"Bút xanh","en":"Blue"},"soHinh":4}],"alt":{"vi":"Biểu đồ tranh (mỗi hình 1 bút màu): Bút đỏ 5 cái, Bút xanh 4 cái","en":"Pictograph (each icon = 1 crayon): Red 5, Blue 4"}}),
        q("m2-ml-find-tt2", "m2-more-less", 1,
          {"vi":"Có 9 cờ xanh. Cờ đỏ phải nhiều hơn 4 lá. Đã có 10 cờ đỏ, cần thêm mấy lá?","en":"There are 9 blue flags. We need 4 more red flags than blue. We have 10 red. How many more?"},
          {"vi":"3 lá","en":"3 flags"},
          [{"vi":"4 lá","en":"4 flags","loi":{"vi":"Con vẽ hàng cờ xanh và hàng cờ đỏ cần có, rồi tô 10 lá đỏ đã có.","en":"Draw the blue row and the red row we need. Then colour the 10 red flags we have."}},
            {"vi":"13 lá","en":"13 flags","loi":{"vi":"Trong số cờ đỏ cần có, mình đã có sẵn bao nhiêu lá rồi?","en":"Of the red flags we need, how many do we have already?"}}],
          {"vi":"Cần 9 + 4 = 13 lá cờ đỏ. Đã có 10 lá nên cần thêm 3 lá.","en":"We need 9 + 4 = 13 red flags. We have 10, so we need 3 more."}),
        q("m2-ml-who-tt1", "m2-more-less", 0,
          {"vi":"Xem số ghế ở hai dãy. Muốn hai dãy bằng nhau, phải kê thêm mấy ghế vào dãy B?","en":"Look at the chairs in two rows. How many chairs must we add to Row B to match Row A?"},
          {"vi":"6 ghế","en":"6 chairs"},
          [{"vi":"14 ghế","en":"14 chairs","loi":{"vi":"Dãy B đã có sẵn ghế rồi. Con đọc lại số ghế của dãy B nhé.","en":"Row B already has some chairs. Read its number again."}},
            {"vi":"22 ghế","en":"22 chairs","loi":{"vi":"Kê thêm 22 ghế thì dãy B dài hơn dãy A nhiều. Con so hai cột nhé.","en":"With 22 more, Row B would be much longer than Row A. Compare the two bars."}}],
          {"vi":"Dãy A có 14 ghế, dãy B có 8 ghế. 14 − 8 = 6 nên kê thêm 6 ghế.","en":"Row A has 14 chairs and Row B has 8. 14 − 8 = 6, so add 6 chairs."},
          {"loai":"cot","donVi":{"vi":"ghế","en":"chairs"},"vach":2,"cot":[{"nhan":{"vi":"Dãy A","en":"Row A"},"so":14},{"nhan":{"vi":"Dãy B","en":"Row B"},"so":8}],"alt":{"vi":"Biểu đồ cột số ghế: Dãy A có 14 ghế, Dãy B có 8 ghế","en":"Bar chart of chairs: Row A has 14 chairs, Row B has 8 chairs"}}),
        q("m2-ml-who-tt2", "m2-more-less", 1,
          {"vi":"Xem số sao thi đua của ba tổ. Tổ nào nhiều nhất và hơn tổ ít nhất mấy sao?","en":"Look at the stars of three teams. Which team has the most, and how many more than the least?"},
          {"vi":"Tổ Một, hơn 6 sao","en":"Team 1, 6 more"},
          [{"vi":"Tổ Một, hơn 3 sao","en":"Team 1, 3 more","loi":{"vi":"3 là số hình nhiều hơn, nhưng mỗi hình ứng với 2 sao. Hãy đếm theo từng cặp 2 sao.","en":"3 is the extra icon count, but each icon stands for 2 stars. Count by twos."}},
            {"vi":"Tổ Ba, hơn 2 sao","en":"Team 3, 2 more","loi":{"vi":"Tổ Ba chưa phải tổ nhiều sao nhất. Hãy nhìn lại hàng dài nhất và hàng ngắn nhất.","en":"Team 3 does not have the most stars. Check the longest row and the shortest row again."}}],
          {"vi":"Tổ Một nhiều nhất có 16 sao, Tổ Hai ít nhất có 10 sao. Tổ Một hơn 16 − 10 = 6 sao.","en":"Team 1 has the most with 16 stars, and Team 2 has the least with 10. Difference: 16 − 10 = 6."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"sao","en":"stars"},"hang":[{"nhan":{"vi":"Tổ Một","en":"Team 1"},"soHinh":8},{"nhan":{"vi":"Tổ Hai","en":"Team 2"},"soHinh":5},{"nhan":{"vi":"Tổ Ba","en":"Team 3"},"soHinh":6}],"alt":{"vi":"Biểu đồ tranh (mỗi hình 2 sao): Tổ Một 8 hình, Tổ Hai 5 hình, Tổ Ba 6 hình","en":"Pictograph (each icon = 2 stars): Team 1 has 8 icons, Team 2 has 5, Team 3 has 6"}})
      ]
    },
    {
      id: "toan2-ud-co-nho", title: {"vi":"Toán 2 · Có nhớ, cân và rót trong đời thực","en":"Maths 2 · Carrying, kg and litres in real life"}, goal: GOAL,
      levels: [
        lv("m2-a100-add", "Cộng có nhớ", "Adding with a carry"),
        lv("m2-a100-sub", "Trừ có nhớ", "Subtracting by swapping a ten"),
        lv("m2-kl-mass", "Cân và ki-lô-gam", "Balance and kilograms"),
        lv("m2-kl-litre", "Đo nước bằng lít", "Measuring water in litres")
      ],
      questions: [
        q("m2-a100-add-tt1", "m2-add-sub-100", 1,
          {"vi":"Hai lớp có số ghế như bảng. Có 64 bạn đến ngồi, mỗi bạn một ghế. Có đủ ghế không?","en":"Two classes have chairs as shown. 64 children come, one chair each. Are there enough chairs?"},
          {"vi":"Đủ, thừa 1 ghế","en":"Yes, 1 left over"},
          [{"vi":"Thiếu 9 ghế","en":"No, 9 too few","loi":{"vi":"Con gộp ghế của hai lớp bằng que tính: bó chục riêng, que lẻ riêng.","en":"Add the chairs with sticks: bundles of ten first, then single sticks."}},
            {"vi":"Vừa đủ, không thừa","en":"Yes, none left over","loi":{"vi":"Con cộng lại số ghế của hai lớp rồi so với 64.","en":"Add the chairs of both classes again and compare with 64."}}],
          {"vi":"39 + 26 = 65 ghế. Có 64 bạn nên đủ ghế và thừa 1 ghế.","en":"39 + 26 = 65 chairs. There are 64 children, so 1 chair is left over."},
          {"loai":"bang","cot":[{"vi":"Lớp","en":"Class"},{"vi":"Số ghế","en":"Chairs"}],"hang":[[{"vi":"Lớp 2C","en":"Class 2C"},"39"],[{"vi":"Lớp 2D","en":"Class 2D"},"26"]],"alt":{"vi":"Bảng số ghế: Lớp 2C có 39 ghế, Lớp 2D có 26 ghế","en":"Chair table: Class 2C has 39 chairs, Class 2D has 26 chairs"}}),
        q("m2-a100-add-tt2", "m2-add-sub-100", 2,
          {"vi":"Cô cần đúng 50 cái bánh. Xem bảng, cô lấy hai khay nào?","en":"The teacher needs exactly 50 cakes. Look at the table. Which two trays should she take?"},
          {"vi":"Khay A và khay B","en":"Tray A and tray B"},
          [{"vi":"Khay A và khay C","en":"Tray A and tray C","loi":{"vi":"Con cộng số bánh của hai khay này xem có đúng 50 không.","en":"Add the cakes in these two trays. Do you get exactly 50?"}},
            {"vi":"Khay B và khay C","en":"Tray B and tray C","loi":{"vi":"Con cộng số bánh của hai khay này xem có đúng 50 không.","en":"Add the cakes in these two trays. Do you get exactly 50?"}}],
          {"vi":"4 + 6 = 10, viết 0 nhớ 1. 2 + 2 + 1 = 5. Vậy 24 + 26 = 50.","en":"4 + 6 = 10, write 0 and carry 1. 2 + 2 + 1 = 5. So 24 + 26 = 50."},
          {"loai":"bang","cot":[{"vi":"Khay","en":"Tray"},{"vi":"Số bánh","en":"Cakes"}],"hang":[[{"vi":"Khay A","en":"Tray A"},{"vi":"24","en":"24"}],[{"vi":"Khay B","en":"Tray B"},{"vi":"26","en":"26"}],[{"vi":"Khay C","en":"Tray C"},{"vi":"36","en":"36"}]],"alt":{"vi":"Bảng số bánh: khay A 24 cái, khay B 26 cái, khay C 36 cái.","en":"Table of cakes: tray A 24, tray B 26, tray C 36."}}),
        q("m2-a100-sub-tt1", "m2-add-sub-100", 0,
          {"vi":"Tiệm bánh làm và tặng bánh như bảng. Tiệm còn lại bao nhiêu cái bánh?","en":"A bakery made and gave away cakes as in the table. How many cakes are left?"},
          {"vi":"46 cái","en":"46 cakes"},
          [{"vi":"56 cái","en":"56 cakes","loi":{"vi":"Con thử cộng 56 với 27 xem có ra 73 không.","en":"Add 56 and 27. Do you get 73?"}},
            {"vi":"54 cái","en":"54 cakes","loi":{"vi":"Con thử cộng 54 với 27 xem có ra 73 không.","en":"Add 54 and 27. Do you get 73?"}}],
          {"vi":"Đặt tính 73 − 27: đổi 1 chục được 13 − 7 = 6, còn 6 − 2 = 4. Còn 46 cái.","en":"73 − 27: trade 1 ten for 13 − 7 = 6, then 6 − 2 = 4. 46 cakes are left."},
          {"loai":"bang","cot":[{"vi":"Việc","en":"Action"},{"vi":"Số bánh","en":"Cakes"}],"hang":[[{"vi":"Làm xong","en":"Baked"},"73"],[{"vi":"Đã tặng","en":"Given"},"27"]],"alt":{"vi":"Bảng số bánh: Làm xong 73 cái, Đã tặng 27 cái","en":"Cake table: Baked 73 cakes, Given 27 cakes"}}),
        q("m2-a100-sub-tt2", "m2-add-sub-100", 2,
          {"vi":"Có 62 túi hạt giống, đã phát 35 túi. Lan tính túi còn lại như hình. Lan sai ở đâu?","en":"There are 62 seed bags and 35 are given out. Lan found the rest below. Where is Lan wrong?"},
          {"vi":"Lấy số dưới trừ số trên","en":"Subtracted top from bottom"},
          [{"vi":"Trừ 6 cho 3 sai","en":"Subtracted 6 and 3 wrong","loi":{"vi":"6 bớt 3 đúng là 3. Con thử cộng 33 với 35 xem có ra 62 không.","en":"6 take away 3 is 3. Add 33 and 35. Do you get 62?"}},
            {"vi":"Cần làm phép tính cộng","en":"Should use addition here","loi":{"vi":"Phát đi thì số túi phải ít lại. Con thử cộng 33 với 35 xem có ra 62 không.","en":"Giving bags away leaves fewer. Add 33 and 35. Do you get 62?"}}],
          {"vi":"2 không đủ bớt 5, phải đổi 1 chục thành 12 − 5 = 7, rồi 5 − 3 = 2. Còn 27 túi.","en":"2 cannot take away 5; trade 1 ten for 12 − 5 = 7, then 5 − 3 = 2. 27 bags remain."},
          {"loai":"day","o":[{"vi":"Đơn vị: 5 − 2 = 3","en":"Ones: 5 − 2 = 3"},{"vi":"Chục: lấy 6 − 3 = 3","en":"Tens: take 6 − 3 = 3"},{"vi":"Còn lại 33 túi hạt","en":"33 bags are left"}],"alt":{"vi":"Sơ đồ của Lan: Đơn vị 5 − 2 = 3 → Chục lấy 6 − 3 = 3 → Còn lại 33 túi hạt","en":"Lan's steps: Ones 5 − 2 = 3 → Tens take 6 − 3 = 3 → 33 bags are left"}}),
        q("m2-kl-mass-tt1", "m2-kg-litre", 0,
          {"vi":"Đĩa trái đặt túi táo, đĩa phải đặt 5 kg và 2 kg. Đĩa trái thấp hơn. Túi táo nặng thế nào?","en":"A bag of apples is on the left pan. 5 kg and 2 kg are on the right. The left pan is lower. How heavy are the apples?"},
          {"vi":"Nặng hơn 7 kg","en":"More than 7 kg"},
          [{"vi":"Đúng bằng 7 kg","en":"Exactly 7 kg","loi":{"vi":"Hai bên nặng bằng nhau thì hai đĩa thế nào? Con lấy hai bàn tay làm đĩa cân nhé.","en":"If both sides weigh the same, how do the pans look? Use your hands as the pans."}},
            {"vi":"Nhẹ hơn 7 kg","en":"Less than 7 kg","loi":{"vi":"Con lấy hai bàn tay làm đĩa cân. Tay cầm vật nặng sẽ hạ xuống hay nâng lên?","en":"Use your hands as the pans. Does the hand with the heavy thing go down or up?"}}],
          {"vi":"Đĩa phải có 5 + 2 = 7 kg. Đĩa trái thấp hơn nên túi táo nặng hơn 7 kg.","en":"The right pan has 5 + 2 = 7 kg. The left pan is lower, so the apples weigh more than 7 kg."}),
        q("m2-kl-mass-tt2", "m2-kg-litre", 1,
          {"vi":"Giỏ đựng được nhiều nhất 10 kg, đã có 7 kg khoai. Cho thêm túi nào thì giỏ không quá nặng?","en":"A basket holds 10 kg at most. It has 7 kg of potatoes. Which bag can go in too?"},
          {"vi":"Túi cam","en":"The oranges"},
          [{"vi":"Túi bưởi","en":"The pomelos","loi":{"vi":"Con cộng túi này với 7 kg khoai rồi so với 10 kg.","en":"Add this bag to the 7 kg of potatoes and compare with 10 kg."}},
            {"vi":"Túi dưa","en":"The melons","loi":{"vi":"Con cộng túi này với 7 kg khoai rồi so với 10 kg.","en":"Add this bag to the 7 kg of potatoes and compare with 10 kg."}}],
          {"vi":"7 + 3 = 10 kg, vừa đủ. Thêm bưởi là 12 kg, thêm dưa là 13 kg, đều quá nặng.","en":"7 + 3 = 10 kg, just right. Pomelos make 12 kg and melons 13 kg, both too heavy."},
          {"loai":"bang","cot":[{"vi":"Túi","en":"Bag"},{"vi":"Cân nặng","en":"Weight"}],"hang":[[{"vi":"Cam","en":"Oranges"},{"vi":"3 kg","en":"3 kg"}],[{"vi":"Bưởi","en":"Pomelos"},{"vi":"5 kg","en":"5 kg"}],[{"vi":"Dưa","en":"Melons"},{"vi":"6 kg","en":"6 kg"}]],"alt":{"vi":"Bảng cân nặng: túi cam 3 kg, túi bưởi 5 kg, túi dưa 6 kg.","en":"Table of weights: oranges 3 kg, pomelos 5 kg, melons 6 kg."}}),
        q("m2-kl-litre-tt1", "m2-kg-litre", 0,
          {"vi":"Rót đầy hai xô tưới cây bằng ca 1 lít như hình. Xô xanh nhiều hơn xô đỏ mấy lít?","en":"Two buckets are filled with 1-litre mugs as shown. How many more litres does the blue bucket hold?"},
          {"vi":"3 l","en":"3 l"},
          [{"vi":"13 l","en":"13 l","loi":{"vi":"Cách này gộp cả hai xô lại. Hãy đếm riêng phần ca thừa ra ở hàng xô xanh.","en":"This combined both buckets. Count only the extra mugs in the blue bucket row."}},
            {"vi":"4 l","en":"4 l","loi":{"vi":"Số này dư một lít. Hãy ghép đôi từng ca của hai hàng rồi đếm phần thừa.","en":"This is one litre too high. Match mugs in both rows and count the extras."}}],
          {"vi":"Xô xanh chứa 8 l, xô đỏ chứa 5 l. Xô xanh nhiều hơn 8 − 5 = 3 l.","en":"Blue holds 8 l and red holds 5 l. Blue holds 8 − 5 = 3 l more."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"ca 1 lít","en":"1-L mugs"},"hang":[{"nhan":{"vi":"Xô xanh","en":"Blue"},"soHinh":8},{"nhan":{"vi":"Xô đỏ","en":"Red"},"soHinh":5}],"alt":{"vi":"Biểu đồ tranh (mỗi hình 1 ca 1 lít): Xô xanh 8 ca, Xô đỏ 5 ca","en":"Pictograph (each icon = 1 L mug): Blue 8 mugs, Red 5 mugs"}}),
        q("m2-kl-litre-tt2", "m2-kg-litre", 1,
          {"vi":"Vườn cần 20 l nước. Hai can có nước như hình. Còn thiếu mấy lít?","en":"The garden needs 20 l of water. Two cans have water as shown. How many litres are still missing?"},
          {"vi":"2 l","en":"2 l"},
          [{"vi":"18 l","en":"18 l","loi":{"vi":"Con đọc lại câu hỏi: hỏi nước đã có hay nước còn thiếu?","en":"Read again: is it asking for the water we have or the water still missing?"}},
            {"vi":"8 l","en":"8 l","loi":{"vi":"Con xem hình có mấy can nước. Con dùng hết các can chưa?","en":"How many cans are in the picture? Did you use them all?"}}],
          {"vi":"Hai can có 12 + 6 = 18 l. Vườn cần 20 l nên còn thiếu 2 l.","en":"The two cans have 12 + 6 = 18 l. The garden needs 20 l, so 2 l are missing."},
          {"loai":"cot","donVi":{"vi":"lít","en":"litres"},"vach":2,"cot":[{"nhan":{"vi":"Can A","en":"Can A"},"so":12},{"nhan":{"vi":"Can B","en":"Can B"},"so":6}],"alt":{"vi":"Biểu đồ cột lượng nước: Can A có 12 lít, Can B có 6 lít","en":"Water bar chart: Can A has 12 litres, Can B has 6 litres"}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2UngDung1Drills };
})(typeof window === 'undefined' ? globalThis : window);

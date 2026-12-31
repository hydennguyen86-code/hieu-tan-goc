/* Bộ luyện Toán 5 cho các bài mới, phần 4: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-3.test.js.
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
    var kind = /Nhận xét nào đúng/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.toan5BaiMoi4Drills = [
    {
      id: "toan5-bm-hon-so", title: {"vi":"Toán 5 · Hỗn số","en":"Maths 5 · Mixed numbers"}, goal: GOAL,
      levels: [
        lv("m5-mn-convert", "Đổi hỗn số và phân số", "Changing mixed numbers and fractions"),
        lv("m5-mn-compare", "So sánh hỗn số", "Comparing mixed numbers")
      ],
      questions: [
        q("m5-mn-convert-de1", "m5-mixed-numbers", 1,
          {"vi":"Mỗi hộp sữa gồm 6 chai nhỏ. Theo bảng, lượng sữa của Tổ 2 viết thành hỗn số nào?","en":"Each box holds 6 small milk bottles. From the table, what mixed number shows Group 2's milk?"},
          {"vi":"3 và 5/6 hộp","en":"3 and 5/6 boxes"},
          [{"vi":"3 và 1/6 hộp","en":"3 and 1/6 boxes","loi":{"vi":"Kết quả này thuộc về một tổ khác trong bảng. Hãy dò lại đúng tên tổ đề hỏi rồi chia lại cho 6.","en":"This belongs to another group in the table. Match the group name asked and divide by 6 again."}},
            {"vi":"2 và 11/6 hộp","en":"2 and 11/6 boxes","loi":{"vi":"Phần phân số này vẫn lớn hơn 1 hộp nên còn gom tiếp được. Hãy gom đủ hết các hộp nguyên có thể.","en":"This fraction part is still greater than 1 box. Keep grouping every full box of 6 bottles."}},
            {"vi":"3 và 2/6 hộp","en":"3 and 2/6 boxes","loi":{"vi":"Số chai dư ra chưa khớp với phép chia. Hãy nhân phần nguyên với 6 rồi kiểm tra xem còn thiếu mấy chai.","en":"The leftover bottles do not match. Multiply the whole boxes by 6 and count how many bottles remain."}}],
          {"vi":"Tổ 2 nhận 23/6 hộp. Ta chia 23 : 6 = 3 (dư 5), nên viết thành hỗn số 3 và 5/6 hộp.","en":"Group 2 gets 23/6 boxes. Dividing 23 ÷ 6 gives 3 remainder 5, which is 3 and 5/6 boxes."},
          {"loai":"bang","cot":[{"vi":"Tổ","en":"Group"},{"vi":"Số hộp","en":"Boxes"}],"hang":[[{"vi":"Tổ 1","en":"Group 1"},"17/6"],[{"vi":"Tổ 2","en":"Group 2"},"23/6"],[{"vi":"Tổ 3","en":"Group 3"},"19/6"]],"alt":{"vi":"Bảng số hộp sữa của ba tổ: Tổ 1 là 17/6 hộp, Tổ 2 là 23/6 hộp, Tổ 3 là 19/6 hộp.","en":"Table of milk boxes for three groups: Group 1 has 17/6, Group 2 has 23/6, Group 3 has 19/6."}}),
        q("m5-mn-convert-de2", "m5-mixed-numbers", 3,
          {"vi":"Hà đổi hỗn số 4 và 2/9 thành phân số theo các bước dưới đây. Nhận xét nào đúng về bài làm của Hà?","en":"Ha converts the mixed number 4 and 2/9 into a fraction using the steps below. Which statement about Ha's work is right?"},
          {"vi":"Sai ở bước hai vì phải cộng thêm 2","en":"Wrong in step two: should add 2 instead"},
          [{"vi":"Đúng hết vì đã tính đủ cả ba bước","en":"All right since all three steps are done","loi":{"vi":"Hãy thử chia ngược kết quả 72 : 9 xem có quay lại đúng 4 và 2/9 hay thành một số nguyên khác.","en":"Try dividing 72 ÷ 9 backwards to see if it returns 4 and 2/9 or a different whole number."}},
            {"vi":"Sai từ bước đầu vì phải lấy 4 × 2","en":"Wrong in step one: should multiply 4 × 2","loi":{"vi":"Mỗi đơn vị nguyên chia thành 9 phần bằng nhau, nên đổi 4 nguyên cần nhân với mẫu số 9.","en":"Each whole is split into 9 equal parts, so turning 4 wholes into ninths uses times 9."}},
            {"vi":"Sai ở bước cuối vì chưa đổi mẫu số","en":"Wrong at the end: did not change the bottom","loi":{"vi":"Khi đổi hỗn số sang phân số, kích cỡ mỗi phần bằng nhau không đổi nên mẫu số vẫn giữ nguyên là 9.","en":"When converting to a fraction, the size of each equal part stays the same, so the denominator remains 9."}}],
          {"vi":"Bước đầu đúng (4 × 9 = 36 phần chín). Sang bước hai phải cộng thêm 2 phần lẻ thành 36 + 2 = 38, nên phân số đúng là 38/9.","en":"Step one is right (4 × 9 = 36 ninths). Step two must add 2 extra ninths to get 36 + 2 = 38, giving 38/9."},
          {"loai":"day","o":[{"vi":"Đổi phần nguyên: 4 × 9 = 36","en":"Convert wholes: 4 × 9 = 36"},{"vi":"Nhân với tử: 36 × 2 = 72","en":"Multiply by top: 36 × 2 = 72"},{"vi":"Viết phân số: 72/9","en":"Write fraction: 72/9"}],"alt":{"vi":"Ba ô nối tiếp nhau: Đổi 4 nguyên 4 × 9 = 36; Nhân thêm tử 36 × 2 = 72; Viết phân số 72/9.","en":"Three linked boxes: Convert 4 wholes 4 × 9 = 36; Multiply by top 36 × 2 = 72; Write fraction 72/9."}}),
        q("m5-mn-convert-tt1", "m5-mixed-numbers", 0,
          {"vi":"Xưởng mộc chia mỗi thanh gỗ thành 8 đoạn bằng nhau để đóng khung ảnh. Bác thợ cần 3 và 5/8 thanh gỗ. Bác cần tất cả bao nhiêu đoạn gỗ?","en":"A carpenter cuts each wood strip into 8 equal pieces for photo frames. The job needs 3 and 5/8 strips. How many pieces is that?"},
          {"vi":"29 đoạn gỗ","en":"29 wood pieces"},
          [{"vi":"35 đoạn gỗ","en":"35 wood pieces","loi":{"vi":"Cách này ghép liền chữ số 3 và 5 như thể mỗi thanh có 10 đoạn. Hãy tính xem 3 thanh nguyên gồm mấy đoạn.","en":"This joins 3 and 5 as if each strip had 10 pieces. Find how many pieces are in 3 whole strips first."}},
            {"vi":"15 đoạn gỗ","en":"15 wood pieces","loi":{"vi":"Cách này nhân phần nguyên với số đoạn lẻ. Hãy vẽ 3 thanh, chia mỗi thanh thành 8 đoạn rồi đếm thêm phần lẻ.","en":"This multiplies the whole strips by the extra pieces. Sketch 3 strips of 8 pieces each, then add the extra."}},
            {"vi":"24 đoạn gỗ","en":"24 wood pieces","loi":{"vi":"Số này mới tính đủ 3 thanh gỗ nguyên, chưa gộp thêm phần đoạn lẻ đi kèm phía sau.","en":"This counts only the 3 full strips and leaves out the extra pieces in the fraction."}}],
          {"vi":"Mỗi thanh có 8 đoạn nên 3 thanh nguyên có 3 × 8 = 24 đoạn. Cộng thêm 5 đoạn lẻ được 24 + 5 = 29 đoạn.","en":"Each strip has 8 pieces, so 3 strips make 3 × 8 = 24 pieces. Adding 5 more gives 24 + 5 = 29 pieces."}),
        q("m5-mn-convert-tt2", "m5-mixed-numbers", 2,
          {"vi":"Một bình chứa 2 và 1/5 lít mật ong. Nếu rót ra đúng 2 cốc nhỏ, mỗi cốc 1/5 lít, thì trong bình còn lại bao nhiêu lít mật ong?","en":"A jar holds 2 and 1/5 litres of honey. If 2 small cups of 1/5 litre each are poured out, how much honey remains?"},
          {"vi":"1 và 4/5 lít","en":"1 and 4/5 litres"},
          [{"vi":"1 và 1/5 lít","en":"1 and 1/5 litres","loi":{"vi":"Số này giảm đi đúng 1 lít nguyên chứ không phải 2 cốc 1/5 lít. Hãy đổi lượng ban đầu ra tất cả các phần năm rồi trừ.","en":"This takes away 1 whole litre instead of 2 fifths. Turn the starting amount into fifths first, then subtract."}},
            {"vi":"2 và 3/5 lít","en":"2 and 3/5 litres","loi":{"vi":"Lượng mật ong này lại nhiều hơn lúc đầu. Khi rót mật ong ra khỏi bình thì phần còn lại phải ít đi.","en":"This is more honey than at the start. Pouring honey out must leave less inside the jar."}},
            {"vi":"2 và 1/3 lít","en":"2 and 1/3 litres","loi":{"vi":"Cách này trừ 2 vào mẫu số 5, làm đổi cỡ mỗi cốc. Hãy giữ nguyên mẫu số 5 rồi bớt đi 2 phần.","en":"This subtracts 2 from the denominator 5, changing the cup size. Keep fifths and take away 2 fifths."}}],
          {"vi":"Lúc đầu có 2 và 1/5 = 11/5 lít. Rót ra 2/5 lít thì còn 11/5 − 2/5 = 9/5 lít, viết thành 1 và 4/5 lít.","en":"At first there are 2 and 1/5 = 11/5 litres. Pouring out 2/5 leaves 9/5 litres, which is 1 and 4/5 litres."}),
        q("m5-mn-compare-de1", "m5-mixed-numbers", 2,
          {"vi":"Bảng ghi thành tích nhảy xa (mét) của bốn bạn. Bạn nào nhảy xa nhất và bạn nào nhảy gần nhất?","en":"The table shows long-jump distances (metres) of four pupils. Who jumped the farthest and who jumped the shortest?"},
          {"vi":"Tú xa nhất, An gần nhất","en":"Tu farthest, An shortest"},
          [{"vi":"Chi xa nhất, Bình gần nhất","en":"Chi farthest, Binh shortest","loi":{"vi":"Cách này nhìn phần phân số trước mà bỏ qua phần nguyên mét. Hãy so số mét nguyên trước khi so phần lẻ.","en":"This looks at the fraction part first and skips whole metres. Compare the whole metres before the fractions."}},
            {"vi":"Tú xa nhất, Chi gần nhất","en":"Tu farthest, Chi shortest","loi":{"vi":"Hai bạn có cùng 2 m nguyên cần đưa phần phân số về cùng mẫu 8 để so xem ai nhỏ hơn.","en":"For the two jumps starting with 2 m, rewrite both fractions in eighths to see which is smaller."}},
            {"vi":"Bình xa nhất, An gần nhất","en":"Binh farthest, An shortest","loi":{"vi":"Khi hai thành tích cùng có 3 m nguyên, hãy so tiếp hai phân số cùng mẫu đứng phía sau.","en":"When two jumps both have 3 whole metres, compare the two like fractions that follow."}}],
          {"vi":"Nhóm 3 m: 3 và 3/8 lớn hơn 3 và 1/8 nên Tú xa nhất. Nhóm 2 m: 2 và 3/4 = 2 và 6/8 bé hơn 2 và 7/8 nên An gần nhất.","en":"Among 3 m jumps, 3 and 3/8 beats 3 and 1/8, so Tu is farthest. Among 2 m jumps, 2 and 3/4 = 2 and 6/8 is less than 2 and 7/8, so An is shortest."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Pupil"},{"vi":"Xa (m)","en":"Dist (m)"}],"hang":[["An",{"vi":"2 và 3/4","en":"2 and 3/4"}],["Bình",{"vi":"3 và 1/8","en":"3 and 1/8"}],["Chi",{"vi":"2 và 7/8","en":"2 and 7/8"}],["Tú",{"vi":"3 và 3/8","en":"3 and 3/8"}]],"alt":{"vi":"Bảng nhảy xa tính theo mét: An 2 và 3/4, Bình 3 và 1/8, Chi 2 và 7/8, Tú 3 và 3/8.","en":"Long-jump table in metres: An 2 and 3/4, Binh 3 and 1/8, Chi 2 and 7/8, Tu 3 and 3/8."}}),
        q("m5-mn-compare-de2", "m5-mixed-numbers", 0,
          {"vi":"Một công thức cần túi bột nặng hơn 2 và 1/2 kg nhưng nhẹ hơn 2 và 5/6 kg. Túi bột nào dưới đây có khối lượng phù hợp?","en":"A recipe needs a flour bag heavier than 2 and 1/2 kg but lighter than 2 and 5/6 kg. Which bag fits?"},
          {"vi":"2 và 4/6 kg","en":"2 and 4/6 kg"},
          [{"vi":"2 và 2/6 kg","en":"2 and 2/6 kg","loi":{"vi":"Hãy đổi 1/2 sang phần sáu rồi so với 2/6 xem túi này đã đủ nặng hơn mốc dưới chưa.","en":"Rewrite 1/2 as sixths and compare with 2/6 to see whether this bag is above the lower limit."}},
            {"vi":"3 và 1/6 kg","en":"3 and 1/6 kg","loi":{"vi":"Phần phân số 1/6 tuy bé nhưng phần nguyên đã lên tới 3 kg, vượt quá cả mốc nặng nhất cho phép.","en":"Even though 1/6 is small, the whole part is 3 kg, which already passes the upper limit."}},
            {"vi":"1 và 5/6 kg","en":"1 and 5/6 kg","loi":{"vi":"Phần phân số 5/6 trông lớn nhưng phần nguyên mới có 1 kg, nhẹ hơn cả hai mốc đề bài.","en":"Although 5/6 looks large, the whole part is only 1 kg, lighter than both limits."}}],
          {"vi":"Đổi 2 và 1/2 = 2 và 3/6. Ở giữa 2 và 3/6 với 2 và 5/6 là 2 và 4/6 kg.","en":"Rewrite 2 and 1/2 as 2 and 3/6. Between 2 and 3/6 and 2 and 5/6 lies 2 and 4/6 kg."}),
        q("m5-mn-compare-tt1", "m5-mixed-numbers", 3,
          {"vi":"Trên một thước dây, đoạn từ mốc 3 đến mốc 4 được chia thành 5 phần bằng nhau. Mũi tên chỉ đúng vạch thứ 2 kể từ mốc 3 sang phải. Đó là hỗn số nào?","en":"On a tape measure, the space from 3 to 4 is split into 5 equal parts. An arrow points to the 2nd mark past 3. What mixed number is it?"},
          {"vi":"3 và 2/5","en":"3 and 2/5"},
          [{"vi":"4 và 2/5","en":"4 and 2/5","loi":{"vi":"Số này đã vượt qua mốc 4. Mũi tên nằm giữa mốc 3 và mốc 4 nên phần nguyên chỉ là 3.","en":"This number is past 4. Because the arrow lies between 3 and 4, its whole part is 3."}},
            {"vi":"3 và 3/5","en":"3 and 3/5","loi":{"vi":"Số phần này đếm quãng còn lại tới mốc 4 thay vì đếm từ mốc 3 đi sang phải. Hãy vẽ đoạn thẳng rồi đếm lại từ 3.","en":"This counts the parts left to reach 4 instead of stepping right from 3. Draw the segment and count from 3."}},
            {"vi":"3 và 1/5","en":"3 and 1/5","loi":{"vi":"Cách này đếm luôn vạch mốc 3 là vạch thứ nhất nên bị hụt mất một khoảng. Hãy đếm từng khoảng chia từ 3 sang phải.","en":"This counts the 3 mark itself as the first step, falling one part short. Count each interval right from 3."}}],
          {"vi":"Đoạn từ 3 đến 4 chia 5 phần bằng nhau nên mỗi khoảng là 1/5. Đi thêm 2 khoảng từ mốc 3 được 3 và 2/5.","en":"Each of the 5 equal intervals from 3 to 4 is 1/5. Moving 2 intervals right from 3 gives 3 and 2/5."}),
        q("m5-mn-compare-tt2", "m5-mixed-numbers", 1,
          {"vi":"Bảng ghi khối lượng ba giỏ quả (kg). Nếu cho thêm đúng 1 kg vào Giỏ B thì thứ tự từ nhẹ đến nặng lúc này là gì?","en":"The table shows the masses of three fruit baskets (kg). If 1 kg is added to Basket B, what is the order from lightest to heaviest?"},
          {"vi":"Giỏ A, Giỏ B, Giỏ C","en":"Basket A, Basket B, Basket C"},
          [{"vi":"Giỏ B, Giỏ A, Giỏ C","en":"Basket B, Basket A, Basket C","loi":{"vi":"Đây là thứ tự ban đầu khi Giỏ B chưa thêm 1 kg. Hãy tính khối lượng mới của Giỏ B rồi so lại.","en":"This is the starting order before adding 1 kg to Basket B. Find Basket B's new mass and compare again."}},
            {"vi":"Giỏ A, Giỏ C, Giỏ B","en":"Basket A, Basket C, Basket B","loi":{"vi":"Sau khi thêm 1 kg, phần nguyên của Giỏ B tăng lên 3 kg, vẫn chưa vượt qua phần nguyên của Giỏ C.","en":"After adding 1 kg, Basket B's whole part rises to 3 kg, still less than Basket C's whole part."}},
            {"vi":"Giỏ C, Giỏ B, Giỏ A","en":"Basket C, Basket B, Basket A","loi":{"vi":"Thứ tự này đang xếp từ nặng nhất đến nhẹ nhất, ngược với chiều đề bài yêu cầu.","en":"This lists the baskets from heaviest to lightest, the opposite of the order asked."}}],
          {"vi":"Thêm 1 kg, Giỏ B thành 3 và 3/4 kg. Khi đó 3 và 1/4 bé hơn 3 và 3/4, và cả hai bé hơn 4 và 1/4, nên thứ tự là A, B, C.","en":"Adding 1 kg makes Basket B 3 and 3/4 kg. Then 3 and 1/4 is less than 3 and 3/4, both under 4 and 1/4, giving A, B, C."},
          {"loai":"bang","cot":[{"vi":"Giỏ","en":"Basket"},{"vi":"Nặng (kg)","en":"Mass (kg)"}],"hang":[[{"vi":"Giỏ A","en":"Basket A"},{"vi":"3 và 1/4","en":"3 and 1/4"}],[{"vi":"Giỏ B","en":"Basket B"},{"vi":"2 và 3/4","en":"2 and 3/4"}],[{"vi":"Giỏ C","en":"Basket C"},{"vi":"4 và 1/4","en":"4 and 1/4"}]],"alt":{"vi":"Bảng khối lượng ba giỏ quả: Giỏ A là 3 và 1/4 kg, Giỏ B là 2 và 3/4 kg, Giỏ C là 4 và 1/4 kg.","en":"Table of three fruit baskets: Basket A is 3 and 1/4 kg, Basket B is 2 and 3/4 kg, Basket C is 4 and 1/4 kg."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi4Drills };
})(typeof window === 'undefined' ? globalThis : window);

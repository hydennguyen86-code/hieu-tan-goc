/* Bộ luyện Toán 4 cho các bài mới, phần 12: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-10.test.js.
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
    'cot': function (h) {
      var n = h.cot.length, top = Math.ceil(Math.max.apply(null, h.cot.map(function (c) { return c.so; })) / h.vach), g = 26, y0 = 44 + top * g, x0 = top * h.vach > 999 ? 78 : 62, w = (388 - x0) / n, s = label(12, 28, h.donVi, 30, 'start'), k, most = 1, fit = Math.floor((w - 6) / 11);
      for (k = 0; k <= top; k++) s += ln(x0, y0 - k * g, 388, y0 - k * g, k ? '#cbd5e1' : INK, k ? 1.5 : 2.5) + tx(x0 - 8, y0 - k * g + 7, String(k * h.vach).replace(/\B(?=(\d{3})+$)/g, ' '), 'end');
      h.cot.forEach(function (c, i) {
        s += box(x0 + (i + 0.5) * w - 20, y0 - c.so / h.vach * g, 40, c.so / h.vach * g, '#7dd3fc', '#0369a1', 0, ' data-part="bar"') + label(x0 + (i + 0.5) * w, y0 + 26, c.nhan, fit);
        most = Math.max(most, rows(c.nhan, fit));
      });
      return [y0 + 16 + most * 23, s];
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
    var kind = /đúng chưa/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.toan4BaiMoi12Drills = [
    {
      id: "toan4-bm-bieu-do-cot-2", title: {"vi":"Toán 4 · Biểu đồ cột (thêm)","en":"Maths 4 · Bar charts (more)"}, goal: GOAL,
      levels: [
        lv("m4-bc-read", "Đọc biểu đồ cột", "Reading a bar chart"),
        lv("m4-bc-compare", "So sánh và tính", "Comparing and calculating")
      ],
      questions: [
        q("m4-bc-read-de3", "m4-bar-charts", 1,
          {"vi":"Bốn sạp bán được số quả cam lần lượt là 20, 35, 15 và 30. An vẽ biểu đồ như dưới đây. An vẽ sai cột nào?","en":"Four stalls sold 20, 35, 15 and 30 oranges, in that order. An drew the bar chart below. Which bar is wrong?"},
          {"vi":"Sạp 4","en":"Stall 4"},
          [{"vi":"Sạp 1","en":"Stall 1","loi":{"vi":"Con gióng ngang từ đỉnh cột này sang trục số. Số đọc được có đúng như đề không?","en":"Go straight across from the top of this bar to the number line. Does it match the number given?"}},
            {"vi":"Sạp 2","en":"Stall 2","loi":{"vi":"Cột này cao nhất, và số của sạp này cũng lớn nhất. Con đếm vạch xem có khớp không.","en":"This bar is the tallest, and this stall sold the most. Count the ticks: do they match?"}},
            {"vi":"Sạp 3","en":"Stall 3","loi":{"vi":"Cột thấp chưa chắc là vẽ sai. Sạp này bán được bao nhiêu quả?","en":"A short bar is not always wrong. How many did this stall sell?"}}],
          {"vi":"Mỗi vạch là 5 quả. Cột Sạp 4 chỉ cao 5 vạch, tức là 25 quả, trong khi sạp bán 30 quả. Cột này phải cao 6 vạch.","en":"Each tick is 5 oranges. The Stall 4 bar is only 5 ticks tall, which is 25, but the stall sold 30. It should be 6 ticks tall."},
          {"loai":"cot","donVi":{"vi":"quả cam","en":"oranges"},"vach":5,"cot":[{"so":20,"nhan":{"vi":"Sạp 1","en":"Stall 1"}},{"so":35,"nhan":{"vi":"Sạp 2","en":"Stall 2"}},{"so":15,"nhan":{"vi":"Sạp 3","en":"Stall 3"}},{"so":25,"nhan":{"vi":"Sạp 4","en":"Stall 4"}}],"alt":{"vi":"Biểu đồ cột số quả cam chia mỗi vạch 5: Sạp 1 là 20, Sạp 2 là 35, Sạp 3 là 15, Sạp 4 là 25.","en":"Bar chart of oranges with scale 5 per tick: Stall 1 is 20, Stall 2 is 35, Stall 3 is 15, Stall 4 is 25."}}),
        q("m4-bc-read-de4", "m4-bar-charts", 3,
          {"vi":"Bảng ghi số ly nước mía bốn quầy bán được. Vẽ thành các cột, muốn đỉnh cột nào cũng nằm đúng trên một vạch thì mỗi vạch nên là mấy ly?","en":"The table shows how many cups of sugarcane juice four stands sold. To draw bars whose tops all sit exactly on a tick, how many cups should each tick be?"},
          {"vi":"6 ly","en":"6 cups"},
          [{"vi":"5 ly","en":"5 cups","loi":{"vi":"Con đếm thêm 5 từ 0. Có gặp đúng số 18 không?","en":"Count up in 5s from 0. Do you land on 18?"}},
            {"vi":"8 ly","en":"8 cups","loi":{"vi":"Với 24 thì được. Con thử tiếp với 18 xem.","en":"It works for 24. Now try 18."}},
            {"vi":"10 ly","en":"10 cups","loi":{"vi":"Với 30 thì được. Con thử tiếp với 24 xem.","en":"It works for 30. Now try 24."}}],
          {"vi":"18, 24, 12 và 30 đều chia hết cho 6, nên các cột cao đúng 3, 4, 2 và 5 vạch.","en":"18, 24, 12 and 30 can all be divided by 6, so the bars are exactly 3, 4, 2 and 5 ticks tall."},
          {"loai":"bang","cot":[{"vi":"Quầy","en":"Stand"},{"vi":"Số ly nước","en":"Cups sold"}],"hang":[[{"vi":"Quầy A","en":"Stand A"},"18"],[{"vi":"Quầy B","en":"Stand B"},"24"],[{"vi":"Quầy C","en":"Stand C"},"12"],[{"vi":"Quầy D","en":"Stand D"},"30"]],"alt":{"vi":"Bảng số ly nước mía: Quầy A 18, Quầy B 24, Quầy C 12, Quầy D 30.","en":"Table of cups sold: Stand A 18, Stand B 24, Stand C 12, Stand D 30."}}),
        q("m4-bc-read-tt3", "m4-bar-charts", 0,
          {"vi":"Cô vẽ các cột số phần xôi bán ở hội chợ nhưng quên ghi số trên trục. Cột xôi gấc cao 4 vạch, và xôi gấc bán được 60 phần. Cột xôi đậu cao 7 vạch. Bán được bao nhiêu phần xôi đậu?","en":"A teacher drew bars for the sticky rice sold at a fair but forgot the numbers on the axis. The red rice bar is 4 ticks tall, and 60 servings of it were sold. The bean rice bar is 7 ticks tall. How many servings of bean rice were sold?"},
          {"vi":"105 phần","en":"105 servings"},
          [{"vi":"63 phần","en":"63 servings","loi":{"vi":"Cách này coi mỗi vạch là 1 phần. Nếu vậy thì xôi gấc 4 vạch là mấy phần?","en":"This takes each tick as 1 serving. Then how many would 4 ticks of red rice be?"}},
            {"vi":"70 phần","en":"70 servings","loi":{"vi":"Cách này coi mỗi vạch là 10 phần. Con thử lại với cột xôi gấc xem.","en":"This takes each tick as 10 servings. Check it with the red rice bar."}},
            {"vi":"240 phần","en":"240 servings","loi":{"vi":"60 phần là của một vạch hay của cả 4 vạch?","en":"Is 60 servings for one tick or for all 4 ticks?"}}],
          {"vi":"Mỗi vạch là 60 : 4 = 15 phần. Cột xôi đậu cao 7 vạch nên bán được 15 × 7 = 105 phần.","en":"Each tick is 60 ÷ 4 = 15 servings. The bean rice bar is 7 ticks tall, so 15 × 7 = 105 servings were sold."}),
        q("m4-bc-read-tt4", "m4-bar-charts", 2,
          {"vi":"Hà vẽ các cột số khách thăm vườn, mỗi vạch là 10 người. Giấy chỉ kẻ được 8 vạch. Nếu có thêm một ngày 150 khách thì nên đổi mỗi vạch thành bao nhiêu để cột vừa giấy mà vẫn cao nhất?","en":"Ha is drawing bars for garden visitors, with 10 people per tick. The paper only fits 8 ticks. If one more day has 150 visitors, what should each tick be so the bar fits but is as tall as possible?"},
          {"vi":"20 người","en":"20 people"},
          [{"vi":"15 người","en":"15 people","loi":{"vi":"Con tính xem cột 150 khách cao mấy vạch. Giấy có đủ chỗ không?","en":"Work out how many ticks tall the 150 bar would be. Does it fit on the paper?"}},
            {"vi":"25 người","en":"25 people","loi":{"vi":"Cột này vừa giấy. Nhưng còn cách chia nào cho cột cao hơn mà vẫn vừa không?","en":"This bar fits. But is there a scale that makes it taller and still fits?"}},
            {"vi":"50 người","en":"50 people","loi":{"vi":"Cột chỉ cao 3 vạch, các cột nhỏ sẽ thấp lè tè. Con thử số bé hơn xem.","en":"The bar is only 3 ticks tall, and small bars would be tiny. Try a smaller number."}}],
          {"vi":"Mỗi vạch 15 người thì cần 10 vạch, không vừa. Mỗi vạch 20 người thì cột cao 7 vạch rưỡi, vừa giấy và cao hơn khi chia 25 hay 50.","en":"With 15 people per tick it needs 10 ticks, which does not fit. With 20 per tick the bar is 7 and a half ticks: it fits, and it is taller than with 25 or 50."}),
        q("m4-bc-compare-de3", "m4-bar-charts", 2,
          {"vi":"Biểu đồ ghi số ki-lô-gam giấy vụn ba tổ gom được. Tổ 1 phải chuyển cho Tổ 2 bao nhiêu ki-lô-gam để hai tổ có số giấy bằng nhau?","en":"The chart shows the kilograms of waste paper three groups collected. How many kilograms must Group 1 give Group 2 so that both have the same amount?"},
          {"vi":"10 kg","en":"10 kg"},
          [{"vi":"20 kg","en":"20 kg","loi":{"vi":"Đây là phần Tổ 1 hơn Tổ 2. Chuyển hết sang thì Tổ 2 có bao nhiêu, Tổ 1 còn bao nhiêu?","en":"This is how much more Group 1 has. If it all moves, how much does each group have?"}},
            {"vi":"2 kg","en":"2 kg","loi":{"vi":"Số này là số vạch. Mỗi vạch ứng với mấy ki-lô-gam?","en":"This is a number of ticks. How many kilograms is each tick?"}},
            {"vi":"35 kg","en":"35 kg","loi":{"vi":"Đây là số giấy mỗi tổ có sau khi chia đều. Đề hỏi số giấy phải chuyển.","en":"This is what each group has afterwards. The question asks how much must move."}}],
          {"vi":"Tổ 1 hơn Tổ 2 là 45 − 25 = 20 kg. Chuyển một nửa phần hơn, tức là 20 : 2 = 10 kg, thì mỗi tổ có 35 kg.","en":"Group 1 has 45 − 25 = 20 kg more. Moving half of that, 20 ÷ 2 = 10 kg, leaves each group with 35 kg."},
          {"loai":"cot","donVi":{"vi":"kg giấy","en":"kg paper"},"vach":5,"cot":[{"so":45,"nhan":{"vi":"Tổ 1","en":"Group 1"}},{"so":25,"nhan":{"vi":"Tổ 2","en":"Group 2"}},{"so":35,"nhan":{"vi":"Tổ 3","en":"Group 3"}}],"alt":{"vi":"Biểu đồ cột kg giấy vụn chia mỗi vạch 5: Tổ 1 là 45, Tổ 2 là 25, Tổ 3 là 35.","en":"Bar chart of kg paper with 5 per tick: Group 1 is 45, Group 2 is 25, Group 3 is 35."}}),
        q("m4-bc-compare-de4", "m4-bar-charts", 0,
          {"vi":"Mỗi vạch trên trục là 15 quả bóng. Cột đội X cao 6 vạch, cột đội Y cao 4 vạch. Hùng tìm xem đội X hơn đội Y bao nhiêu quả như trong sơ đồ. Bài làm của Hùng đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Each tick on the axis is 15 balls. Team X’s bar is 6 ticks tall and Team Y’s is 4. Hung finds how many more balls Team X has, as shown. Is Hung’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 1","en":"It goes wrong at step 1"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con xem lại đề hỏi gì: hai đội có tất cả bao nhiêu, hay đội X hơn bao nhiêu?","en":"Read the question again: is it the total, or how many more Team X has?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Một vạch là 15 quả. Vậy đổi từ số vạch ra số quả thì làm phép tính gì?","en":"One tick is 15 balls. So how do you turn ticks into balls?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Bước này chỉ chép lại số vừa tính. Số ấy sai từ đâu?","en":"This step only copies the number above. Where did it first go wrong?"}}],
          {"vi":"Tìm phần hơn thì phải trừ: 6 − 4 = 2 vạch. Đội X hơn đội Y là 2 × 15 = 30 quả.","en":"To find how many more, subtract: 6 − 4 = 2 ticks. Team X has 2 × 15 = 30 more balls."},
          {"loai":"day","o":[{"vi":"6 + 4 = 10 vạch","en":"6 + 4 = 10 ticks"},{"vi":"10 × 15 = 150 quả","en":"10 × 15 = 150 balls"},{"vi":"Đội X hơn 150 quả","en":"Team X has 150 more"}],"alt":{"vi":"Sơ đồ ba bước làm của Hùng: 6 + 4 = 10 vạch; tiếp theo 10 × 15 = 150 quả; tiếp theo Đội X hơn 150 quả.","en":"Three-step chain of Hung’s work: 6 + 4 = 10 ticks; then 10 × 15 = 150 balls; then Team X has 150 more."}}),
        q("m4-bc-compare-tt3", "m4-bar-charts", 3,
          {"vi":"Biểu đồ ghi số suất cơm trưa bếp trường nấu trong bốn ngày. Chỉ nhìn biểu đồ thì câu nào chắc chắn đúng?","en":"The chart shows how many lunches a school kitchen cooked on four days. Looking only at the chart, which sentence is certainly true?"},
          {"vi":"Thứ 2 và Thứ 5 cộng lại hơn Thứ 4 là 20 suất","en":"Monday plus Thursday is 20 more than Wednesday"},
          [{"vi":"Thứ 4 có món ngon nhất nên nấu nhiều nhất","en":"Wednesday had the best food, so most was cooked","loi":{"vi":"Cột Thứ 4 cao nhất thật. Nhưng có chỗ nào ghi vì sao không?","en":"Wednesday’s bar is the tallest. But does anything say why?"}},
            {"vi":"Thứ 3 và Thứ 5 cộng lại bằng đúng Thứ 4","en":"Tuesday plus Thursday is the same as Wednesday","loi":{"vi":"Con đọc số của hai cột này rồi cộng lại xem.","en":"Read the numbers for these two bars and add them."}},
            {"vi":"Thứ 6 tuần này bếp sẽ nấu ít hơn 80 suất","en":"This Friday the kitchen will cook fewer than 80","loi":{"vi":"Có cột nào ghi Thứ 6 không?","en":"Is there a bar for Friday?"}}],
          {"vi":"Thứ 2 và Thứ 5 có 60 + 40 = 100 suất, hơn Thứ 4 là 100 − 80 = 20 suất. Biểu đồ không ghi lí do, cũng không ghi Thứ 6.","en":"Monday and Thursday have 60 + 40 = 100, which is 100 − 80 = 20 more than Wednesday. The chart gives no reasons and does not show Friday."},
          {"loai":"cot","donVi":{"vi":"suất cơm","en":"lunches"},"vach":10,"cot":[{"so":60,"nhan":{"vi":"Thứ 2","en":"Mon"}},{"so":50,"nhan":{"vi":"Thứ 3","en":"Tue"}},{"so":80,"nhan":{"vi":"Thứ 4","en":"Wed"}},{"so":40,"nhan":{"vi":"Thứ 5","en":"Thu"}}],"alt":{"vi":"Biểu đồ cột suất cơm chia mỗi vạch 10: Thứ 2 là 60, Thứ 3 là 50, Thứ 4 là 80, Thứ 5 là 40.","en":"Bar chart of lunches with 10 per tick: Mon 60, Tue 50, Wed 80, Thu 40."}}),
        q("m4-bc-compare-tt4", "m4-bar-charts", 1,
          {"vi":"Biểu đồ ghi số cây giống ba vườn phải giao. Vườn C bận nên nhờ vườn A và vườn B giao giúp, mỗi vườn một nửa. Khi đó vườn B giao nhiều hơn vườn A bao nhiêu cây?","en":"The chart shows how many young trees three gardens must deliver. Garden C is busy, so A and B each deliver half of its trees. How many more trees does B then deliver than A?"},
          {"vi":"20 cây","en":"20 trees"},
          [{"vi":"40 cây","en":"40 trees","loi":{"vi":"Cách này chỉ thêm cây cho vườn B. Vườn A có giao giúp không?","en":"This adds trees only to B. Does A help too?"}},
            {"vi":"0 cây","en":"0 trees","loi":{"vi":"Hai vườn được thêm bằng nhau. Nhưng lúc đầu hai vườn có bằng nhau không?","en":"Both get the same extra. But were they equal at the start?"}},
            {"vi":"2 cây","en":"2 trees","loi":{"vi":"Hai cột hơn nhau 2 vạch. Mỗi vạch là mấy cây?","en":"The bars differ by 2 ticks. How many trees is each tick?"}}],
          {"vi":"Mỗi vườn giao thêm 40 : 2 = 20 cây. Vườn A giao 70 cây, vườn B giao 90 cây, hơn nhau 20 cây. Cùng thêm một số như nhau thì phần hơn không đổi.","en":"Each delivers 40 ÷ 2 = 20 more trees. A delivers 70 and B delivers 90, a difference of 20. Adding the same number to both does not change the difference."},
          {"loai":"cot","donVi":{"vi":"cây","en":"trees"},"vach":10,"cot":[{"so":50,"nhan":{"vi":"Vườn A","en":"Garden A"}},{"so":70,"nhan":{"vi":"Vườn B","en":"Garden B"}},{"so":40,"nhan":{"vi":"Vườn C","en":"Garden C"}}],"alt":{"vi":"Biểu đồ cột số cây giống, mỗi vạch 10 cây: vườn A 50, vườn B 70, vườn C 40.","en":"Bar chart of young trees, 10 per tick: Garden A 50, Garden B 70, Garden C 40."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi12Drills };
})(typeof window === 'undefined' ? globalThis : window);

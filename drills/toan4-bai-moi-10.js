/* Bộ luyện Toán 4 cho các bài mới, phần 10: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-8.test.js.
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
    var kind = /đúng chưa/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.toan4BaiMoi10Drills = [
    {
      id: "toan4-bm-nhan-phan-so-2", title: {"vi":"Toán 4 · Nhân, chia phân số (thêm)","en":"Maths 4 · Multiplying and dividing fractions (more)"}, goal: GOAL,
      levels: [
        lv("m4-mf-mul", "Nhân phân số", "Multiplying fractions"),
        lv("m4-mf-div", "Chia phân số", "Dividing fractions")
      ],
      questions: [
        q("m4-mf-mul-de3", "m4-multiply-fractions", 1,
          {"vi":"Bốn bạn sơn bốn hàng rào dài bằng nhau. Bảng ghi phần hàng rào mỗi bạn được giao, và đã sơn mấy phần của chỗ được giao. Bạn nào đã sơn đúng một nửa hàng rào?","en":"Four pupils paint four fences of the same length. The table shows the part of the fence each was given, and how much of that part is painted. Who has painted exactly half of a fence?"},
          {"vi":"Bạn Bảo","en":"Bao"},
          [{"vi":"Bạn An","en":"An","loi":{"vi":"An được giao một nửa hàng rào. An đã sơn hết chỗ ấy chưa?","en":"An was given half of the fence. Has An painted all of that part?"}},
            {"vi":"Bạn Chi","en":"Chi","loi":{"vi":"Chi sơn một nửa chỗ được giao. Chỗ được giao có phải là cả hàng rào không?","en":"Chi painted half of the given part. Is the given part the whole fence?"}},
            {"vi":"Bạn Dũng","en":"Dung","loi":{"vi":"Con vẽ hàng rào, tô 2/3, rồi lấy 1/4 của chỗ đã tô. Có được một nửa không?","en":"Draw a fence, shade 2/3, then take 1/4 of the shaded part. Is that half?"}}],
          {"vi":"Bảo sơn 2/3 của 3/4 hàng rào: 3/4 × 2/3 = 6/12 = 1/2. An được 1/3, Chi được 3/10, Dũng được 1/6.","en":"Bao painted 2/3 of 3/4 of a fence: 3/4 × 2/3 = 6/12 = 1/2. An has 1/3, Chi 3/10 and Dung 1/6."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Pupil"},{"vi":"Phần giao","en":"Assigned"},{"vi":"Đã sơn","en":"Painted"}],"hang":[[{"vi":"An","en":"An"},"1/2","2/3"],[{"vi":"Bảo","en":"Bao"},"3/4","2/3"],[{"vi":"Chi","en":"Chi"},"3/5","1/2"],[{"vi":"Dũng","en":"Dung"},"2/3","1/4"]],"alt":{"vi":"Bảng phần hàng rào được giao và đã sơn: An giao 1/2 sơn 2/3; Bảo giao 3/4 sơn 2/3; Chi giao 3/5 sơn 1/2; Dũng giao 2/3 sơn 1/4.","en":"Table of fence share assigned and painted: An 1/2 and 2/3; Bao 3/4 and 2/3; Chi 3/5 and 1/2; Dung 2/3 and 1/4."}}),
        q("m4-mf-mul-de4", "m4-multiply-fractions", 3,
          {"vi":"Khang tính 3 × 5/12 rồi rút gọn như trong sơ đồ. Bài làm của Khang đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Khang works out 3 × 5/12 and simplifies it as shown. Is Khang’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 2","en":"It goes wrong at step 2"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Lấy 5/12 ba lần mà vẫn ra 5/12. Con thấy có lạ không?","en":"Taking 5/12 three times still gives 5/12. Does that seem strange?"}},
            {"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"3 lần của 5 phần thì được mấy phần? Con so với ô này.","en":"3 lots of 5 parts make how many parts? Compare with this box."}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Con chia cả 15 và 36 cho 3 xem có đúng như ô này không.","en":"Divide both 15 and 36 by 3. Do you get what is in this box?"}}],
          {"vi":"3 lần của 5 phần mười hai là 15 phần mười hai. Cỡ mỗi phần không đổi nên mẫu số vẫn là 12: 15/12 = 5/4.","en":"3 lots of 5 twelfths make 15 twelfths. The parts stay the same size, so the bottom stays 12: 15/12 = 5/4."},
          {"loai":"day","o":[{"vi":"Tử số: 3 × 5 = 15","en":"Top: 3 × 5 = 15"},{"vi":"Mẫu số: 3 × 12 = 36","en":"Bottom: 3 × 12 = 36"},{"vi":"Rút gọn: 15/36 = 5/12","en":"Simplify: 15/36 = 5/12"}],"alt":{"vi":"Sơ đồ ba bước làm của Khang: Tử số: 3 × 5 = 15; tiếp theo Mẫu số: 3 × 12 = 36; tiếp theo Rút gọn: 15/36 = 5/12.","en":"Three-step chain of Khang’s work: Top: 3 × 5 = 15; then Bottom: 3 × 12 = 36; then Simplify: 15/36 = 5/12."}}),
        q("m4-mf-mul-tt3", "m4-multiply-fractions", 0,
          {"vi":"Hôm qua Minh đọc 1/4 quyển truyện. Hôm nay Minh đọc 1/2 phần còn lại. Còn mấy phần quyển truyện chưa đọc?","en":"Yesterday Minh read 1/4 of a storybook. Today Minh read 1/2 of what was left. How much of the book is still unread?"},
          {"vi":"3/8 quyển","en":"3/8 of it"},
          [{"vi":"1/4 quyển","en":"1/4 of it","loi":{"vi":"Hôm nay Minh đọc một nửa của cả quyển, hay một nửa của phần còn lại?","en":"Did Minh read half of the whole book today, or half of what was left?"}},
            {"vi":"3/4 quyển","en":"3/4 of it","loi":{"vi":"Đây là phần còn lại sau hôm qua. Hôm nay Minh đọc thêm nữa mà.","en":"This is what was left after yesterday. Minh read more today."}},
            {"vi":"5/8 quyển","en":"5/8 of it","loi":{"vi":"Con cộng phần đã đọc của hai ngày. Đề hỏi đã đọc hay chưa đọc?","en":"This adds the parts read on both days. Does the question ask about read or unread?"}}],
          {"vi":"Sau hôm qua còn 1 − 1/4 = 3/4 quyển. Hôm nay đọc một nửa chỗ ấy nên cũng còn một nửa: 3/4 × 1/2 = 3/8 quyển.","en":"After yesterday, 1 − 1/4 = 3/4 was left. Minh read half of that, so half of it is still left: 3/4 × 1/2 = 3/8 of the book."}),
        q("m4-mf-mul-tt4", "m4-multiply-fractions", 2,
          {"vi":"Lan có 3/5 cuộn len và dùng 1/2 chỗ ấy để đan khăn, hết 3/10 cuộn. Nếu Lan dùng 2/3 chỗ len ấy thì hết nhiều hơn lúc trước bao nhiêu?","en":"Lan has 3/5 of a ball of wool and uses 1/2 of it for a scarf, which is 3/10 of a ball. If Lan uses 2/3 of the wool instead, how much more is used than before?"},
          {"vi":"1/10 cuộn","en":"1/10 of a ball"},
          [{"vi":"4/10 cuộn","en":"4/10 of a ball","loi":{"vi":"Đây là cả chỗ len dùng lần sau. Đề hỏi nhiều hơn bao nhiêu?","en":"This is all the wool used the second way. How much more is it?"}},
            {"vi":"1/6 cuộn","en":"1/6 of a ball","loi":{"vi":"Con lấy 2/3 trừ 1/2. Hai phân số ấy là phần của cả cuộn, hay của chỗ len Lan có?","en":"You took 1/2 from 2/3. Are those parts of a whole ball, or of the wool Lan has?"}},
            {"vi":"7/10 cuộn","en":"7/10 of a ball","loi":{"vi":"Con cộng hai lần dùng. Lan có đan cả hai cách không?","en":"You added the two amounts. Does Lan knit both ways?"}}],
          {"vi":"Dùng 2/3 chỗ len thì hết 3/5 × 2/3 = 6/15 = 4/10 cuộn. Nhiều hơn 4/10 − 3/10 = 1/10 cuộn.","en":"Using 2/3 of the wool takes 3/5 × 2/3 = 6/15 = 4/10 of a ball. That is 4/10 − 3/10 = 1/10 of a ball more."}),
        q("m4-mf-div-de3", "m4-multiply-fractions", 2,
          {"vi":"Bác Tư múc nước đổ đầy một thùng 3 lít. Bảng ghi sức chứa của bốn cái gáo. Dùng gáo nào thì ít lượt múc nhất, và mấy lượt?","en":"Mr Tu scoops water to fill a 3-litre bucket. The table shows what four scoops hold. Which scoop needs the fewest turns, and how many?"},
          {"vi":"Gáo C, 4 lượt","en":"Scoop C, 4 turns"},
          [{"vi":"Gáo A, 12 lượt","en":"Scoop A, 12 turns","loi":{"vi":"Gáo bé thì phải múc nhiều lượt hay ít lượt?","en":"Does a small scoop need more turns or fewer?"}},
            {"vi":"Gáo B, 6 lượt","en":"Scoop B, 6 turns","loi":{"vi":"Trong bảng có gáo nào to hơn nửa lít không?","en":"Is there a scoop in the table bigger than half a litre?"}},
            {"vi":"Gáo D, 8 lượt","en":"Scoop D, 8 turns","loi":{"vi":"Mẫu số to có làm cái gáo to hơn không? Con so 3/8 với 1/2.","en":"Does a bigger bottom number make a bigger scoop? Compare 3/8 with 1/2."}}],
          {"vi":"Gáo to nhất thì ít lượt nhất. 3/4 lít là to nhất: 3 : 3/4 = 3 × 4/3 = 4 lượt.","en":"The biggest scoop needs the fewest turns. 3/4 litre is the biggest: 3 ÷ 3/4 = 3 × 4/3 = 4 turns."},
          {"loai":"bang","cot":[{"vi":"Chiếc gáo","en":"Scoop"},{"vi":"Sức chứa","en":"Capacity"}],"hang":[[{"vi":"Gáo A","en":"Scoop A"},{"vi":"1/4 lít","en":"1/4 litre"}],[{"vi":"Gáo B","en":"Scoop B"},{"vi":"1/2 lít","en":"1/2 litre"}],[{"vi":"Gáo C","en":"Scoop C"},{"vi":"3/4 lít","en":"3/4 litre"}],[{"vi":"Gáo D","en":"Scoop D"},{"vi":"3/8 lít","en":"3/8 litre"}]],"alt":{"vi":"Bảng sức chứa bốn chiếc gáo: Gáo A 1/4 lít, Gáo B 1/2 lít, Gáo C 3/4 lít, Gáo D 3/8 lít.","en":"Table of four scoop sizes: Scoop A 1/4 litre, Scoop B 1/2 litre, Scoop C 3/4 litre, Scoop D 3/8 litre."}}),
        q("m4-mf-div-de4", "m4-multiply-fractions", 0,
          {"vi":"Bốn bạn múc hết túi đất của mình bằng những cái ca khác cỡ. Bảng ghi mỗi ca được bao nhiêu và múc mấy ca. Lúc đầu túi của ai có đúng 3 kg đất?","en":"Four pupils empty their bags of soil with different cups. The table shows how much one cup holds and how many cups each took. Whose bag had exactly 3 kg of soil at first?"},
          {"vi":"Bạn Linh","en":"Linh"},
          [{"vi":"Bạn Hà","en":"Ha","loi":{"vi":"2 ca của Hà được 1 kg. Vậy 5 ca được mấy ki-lô-gam?","en":"2 of Ha’s cups make 1 kg. So how much do 5 cups make?"}},
            {"vi":"Bạn Kiên","en":"Kien","loi":{"vi":"3 ca của Kiên được 2 kg. Thêm một ca nữa thì đủ 3 kg chưa?","en":"3 of Kien’s cups make 2 kg. Does one more cup reach 3 kg?"}},
            {"vi":"Bạn Quân","en":"Quan","loi":{"vi":"Quân múc nhiều ca nhất, nhưng mỗi ca của Quân to hay bé?","en":"Quan took the most cups, but are Quan’s cups big or small?"}}],
          {"vi":"Linh múc 4 ca, mỗi ca 3/4 kg: 3/4 × 4 = 12/4 = 3 kg. Hà có 5/2 kg, Kiên có 8/3 kg, Quân có 12/5 kg, đều chưa tới 3 kg.","en":"Linh took 4 cups of 3/4 kg: 3/4 × 4 = 12/4 = 3 kg. Ha had 5/2 kg, Kien 8/3 kg and Quan 12/5 kg, all less than 3 kg."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Pupil"},{"vi":"Mỗi ca","en":"One cup"},{"vi":"Số ca","en":"Cups"}],"hang":[[{"vi":"Hà","en":"Ha"},"1/2 kg","5"],[{"vi":"Kiên","en":"Kien"},"2/3 kg","4"],[{"vi":"Linh","en":"Linh"},"3/4 kg","4"],[{"vi":"Quân","en":"Quan"},"2/5 kg","6"]],"alt":{"vi":"Bảng múc đất: Hà 5 ca 1/2 kg; Kiên 4 ca 2/3 kg; Linh 4 ca 3/4 kg; Quân 6 ca 2/5 kg.","en":"Table of soil cups: Ha 5 cups of 1/2 kg; Kien 4 cups of 2/3 kg; Linh 4 cups of 3/4 kg; Quan 6 cups of 2/5 kg."}}),
        q("m4-mf-div-tt3", "m4-multiply-fractions", 3,
          {"vi":"Cuộn giấy gói quà còn 5/2 m. Mỗi hộp quà cần 3/4 m giấy. Gói được mấy hộp, và chỗ giấy thừa đủ cho mấy phần của một hộp nữa?","en":"A roll has 5/2 m of wrapping paper left. Each gift box needs 3/4 m. How many boxes can be wrapped, and what part of one more box would the leftover paper cover?"},
          {"vi":"3 hộp, thừa 1/3 hộp","en":"3 boxes, 1/3 of a box over"},
          [{"vi":"3 hộp, thừa 1/4 hộp","en":"3 boxes, 1/4 of a box over","loi":{"vi":"Giấy thừa dài 1/4 m. Nhưng một hộp cần 3/4 m, chứ không phải 1 m.","en":"The leftover is 1/4 m long. But one box needs 3/4 m, not 1 m."}},
            {"vi":"2 hộp, thừa 1/2 hộp","en":"2 boxes, 1/2 of a box over","loi":{"vi":"5/2 m là 2 m rưỡi. Mỗi hộp có cần tới 1 m giấy không?","en":"5/2 m is two and a half metres. Does each box need a whole metre?"}},
            {"vi":"1 hộp, thừa 7/8 hộp","en":"1 box, 7/8 of a box over","loi":{"vi":"Con thử đo: 2 hộp cần mấy mét giấy? Cuộn giấy có đủ không?","en":"Try it: how many metres do 2 boxes need? Is there enough on the roll?"}}],
          {"vi":"5/2 m = 10/4 m. Mỗi hộp 3/4 m nên gói được 3 hộp, hết 9/4 m, thừa 1/4 m. 1/4 m là một trong ba phần của 3/4 m, tức 1/3 hộp.","en":"5/2 m = 10/4 m. At 3/4 m a box, 3 boxes use 9/4 m and 1/4 m is left. 1/4 m is one of the three parts in 3/4 m, so 1/3 of a box."}),
        q("m4-mf-div-tt4", "m4-multiply-fractions", 1,
          {"vi":"Thanh gỗ dài 4 m cắt thành các đoạn 2/5 m thì được 10 đoạn. Nếu thanh gỗ dài gấp đôi, và mỗi đoạn cũng dài gấp đôi, thì được mấy đoạn?","en":"A 4 m strip of wood is cut into 2/5 m pieces, making 10 pieces. If the strip is twice as long, and each piece is also twice as long, how many pieces are there?"},
          {"vi":"10 đoạn","en":"10 pieces"},
          [{"vi":"20 đoạn","en":"20 pieces","loi":{"vi":"Con mới cho thanh gỗ dài ra. Mỗi đoạn có dài ra không?","en":"That makes only the strip longer. Do the pieces get longer too?"}},
            {"vi":"5 đoạn","en":"5 pieces","loi":{"vi":"Con mới cho mỗi đoạn dài ra. Thanh gỗ có dài ra không?","en":"That makes only the pieces longer. Does the strip get longer too?"}},
            {"vi":"40 đoạn","en":"40 pieces","loi":{"vi":"Con nhân đôi hai lần. Đoạn dài hơn thì số đoạn tăng hay giảm?","en":"You doubled twice. If the pieces are longer, are there more of them or fewer?"}}],
          {"vi":"Thanh mới dài 8 m, mỗi đoạn 4/5 m: 8 : 4/5 = 8 × 5/4 = 10 đoạn. Cả hai cùng gấp đôi thì số đoạn không đổi.","en":"The new strip is 8 m and each piece is 4/5 m: 8 ÷ 4/5 = 8 × 5/4 = 10 pieces. When both double, the number of pieces stays the same."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi10Drills };
})(typeof window === 'undefined' ? globalThis : window);

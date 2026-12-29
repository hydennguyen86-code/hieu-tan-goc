/* Bộ luyện Toán 4 cho các bài mới, phần 8: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo phần 1.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-6.test.js.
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

  KL.toan4BaiMoi8Drills = [
    {
      id: "toan4-bm-cong-phan-so-2", title: {"vi":"Toán 4 · Cộng, trừ phân số (thêm)","en":"Maths 4 · Adding and subtracting fractions (more)"}, goal: GOAL,
      levels: [
        lv("m4-af-same", "Cùng mẫu số", "Same denominator"),
        lv("m4-af-diff", "Khác mẫu số", "Different denominators")
      ],
      questions: [
        q("m4-af-same-de3", "m4-add-fractions", 1,
          {"vi":"Bảng ghi chiều dài bốn mảnh vải cùng khổ. Nối hai mảnh nào thì được một dải dài vừa đúng 1 m?","en":"The table shows the lengths of four cloth strips of the same width. Which two join to make exactly 1 m?"},
          {"vi":"Mảnh đỏ và mảnh xanh","en":"Red and blue strips"},
          [{"vi":"Mảnh vàng và mảnh xanh","en":"Yellow and blue strips","loi":{"vi":"Con cộng hai tử số xem. Tổng ấy đã bằng mẫu số chưa?","en":"Add the two tops. Does the sum match the bottom number yet?"}},
            {"vi":"Mảnh đỏ và mảnh tím","en":"Red and purple strips","loi":{"vi":"1 m gồm bao nhiêu phần mười ba? Hai mảnh này có đủ chừng ấy phần không?","en":"How many thirteenths make 1 m? Do these two strips have that many?"}},
            {"vi":"Mảnh xanh và mảnh tím","en":"Blue and purple strips","loi":{"vi":"Con cộng hai tử số rồi so với mẫu số: vừa đủ hay quá?","en":"Add the two tops and compare with the bottom: just enough, or too many?"}}],
          {"vi":"Để vừa đúng 1 m = 13/13 m, ta chọn hai mảnh có tổng tử số bằng 13: 5/13 + 8/13 = 13/13 = 1 m (đỏ và xanh).","en":"To make 1 m = 13/13 m, pick two strips whose numerators add to 13: 5/13 + 8/13 = 13/13 = 1 m (red and blue)."},
          {"loai":"bang","cot":[{"vi":"Mảnh vải","en":"Strip"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Mảnh đỏ","en":"Red"},"5/13 m"],[{"vi":"Mảnh vàng","en":"Yellow"},"4/13 m"],[{"vi":"Mảnh xanh","en":"Blue"},"8/13 m"],[{"vi":"Mảnh tím","en":"Purple"},"6/13 m"]],"alt":{"vi":"Bảng bốn mảnh vải: mảnh đỏ 5/13 m, mảnh vàng 4/13 m, mảnh xanh 8/13 m, mảnh tím 6/13 m.","en":"Table of four cloth strips: red 5/13 m, yellow 4/13 m, blue 8/13 m, purple 6/13 m."}}),
        q("m4-af-same-de4", "m4-add-fractions", 3,
          {"vi":"Bình tưới đang có sẵn một ít nước. Sơ đồ ghi hai việc xảy ra sau đó và phần nước cuối cùng. Lúc đầu nước chiếm mấy phần bình?","en":"A watering can already has some water. The chain shows two things that happen next and how much water is there at the end. How full was the can at first?"},
          {"vi":"5/12 bình","en":"5/12 full"},
          [{"vi":"9/12 bình","en":"9/12 full","loi":{"vi":"Số này là làm tiếp hai việc ấy thêm lần nữa. Muốn quay về lúc đầu thì đi theo chiều nào?","en":"This does the same two things once more. Which way do you go to get back to the start?"}},
            {"vi":"11/12 bình","en":"11/12 full","loi":{"vi":"Số này mới lùi lại một việc. Còn việc nào nữa?","en":"This undoes only one thing. What else happened?"}},
            {"vi":"1/12 bình","en":"1/12 full","loi":{"vi":"Số này mới bỏ đi phần rót thêm. Nước đã tưới thì sao?","en":"This only removes the water added. What about the water used on the plants?"}}],
          {"vi":"Lùi lại từng việc: trả lại phần đã tưới, 7/12 + 4/12 = 11/12; bỏ phần rót thêm, 11/12 − 6/12 = 5/12 bình.","en":"Undo each step: put back the water used, 7/12 + 4/12 = 11/12; take out the water added, 11/12 − 6/12 = 5/12 full."},
          {"loai":"day","o":[{"vi":"Lúc đầu: ?","en":"At first: ?"},{"vi":"Rót thêm 6/12 bình","en":"Add 6/12 of a can"},{"vi":"Tưới hết 4/12 bình","en":"Use 4/12 of a can"},{"vi":"Còn lại 7/12 bình","en":"7/12 is left"}],"alt":{"vi":"Sơ đồ bốn ô: lúc đầu chưa biết; rót thêm 6/12 bình; tưới hết 4/12 bình; còn lại 7/12 bình.","en":"Four-box chain: start unknown; add 6/12 of a can; use 4/12 of a can; 7/12 is left."}}),
        q("m4-af-same-tt3", "m4-add-fractions", 0,
          {"vi":"Can có 9/10 lít sữa đậu nành. Bà rót ra hai cốc, mỗi cốc 4/10 lít. Trong can còn lại bao nhiêu sữa?","en":"A can holds 9/10 litre of soy milk. Grandma fills two cups with 4/10 litre each. How much is left in the can?"},
          {"vi":"1/10 lít","en":"1/10 litre"},
          [{"vi":"5/10 lít","en":"5/10 litre","loi":{"vi":"Số này mới bớt đi một cốc. Bà rót mấy cốc?","en":"This takes away only one cup. How many cups were filled?"}},
            {"vi":"8/10 lít","en":"8/10 litre","loi":{"vi":"Đây là phần sữa ở trong hai cốc. Đề hỏi sữa ở đâu?","en":"This is the milk in the two cups. Where is the milk the question asks about?"}},
            {"vi":"1/20 lít","en":"1/20 litre","loi":{"vi":"Hai cốc thì có hai lần 4 phần mười. Cỡ mỗi phần có nhỏ đi không?","en":"Two cups make two lots of 4 tenths. Does each part get smaller?"}}],
          {"vi":"Hai cốc hết 4/10 + 4/10 = 8/10 lít. Trong can còn 9/10 − 8/10 = 1/10 lít.","en":"Two cups use 4/10 + 4/10 = 8/10 litre. That leaves 9/10 − 8/10 = 1/10 litre in the can."}),
        q("m4-af-same-tt4", "m4-add-fractions", 2,
          {"vi":"Bình có 7/15 lít nước chanh. Rót thêm 5/15 lít thì được 12/15 lít. Nếu muốn trong bình có vừa đúng 1 lít thì phải rót thêm bao nhiêu, thay cho 5/15 lít?","en":"A jug holds 7/15 litre of lemonade. Adding 5/15 litre makes 12/15 litre. If you want exactly 1 litre in the jug, how much should you add instead of 5/15 litre?"},
          {"vi":"8/15 lít","en":"8/15 litre"},
          [{"vi":"3/15 lít","en":"3/15 litre","loi":{"vi":"Số này là phần thiếu sau khi đã rót 5/15 lít. Lần này có rót 5/15 lít trước không?","en":"This is what is missing after 5/15 litre went in. Does that happen this time?"}},
            {"vi":"13/15 lít","en":"13/15 litre","loi":{"vi":"Con thử cộng số này với lượng có sẵn. Có vượt quá 1 lít không?","en":"Add this to what is already there. Does it go past 1 litre?"}},
            {"vi":"12/15 lít","en":"12/15 litre","loi":{"vi":"Số này là cả bình sau lần rót trước. Đề hỏi phần rót thêm.","en":"This is the whole jug after the first way. The question asks how much to add."}}],
          {"vi":"1 lít = 15/15 lít. Cần rót thêm 15/15 − 7/15 = 8/15 lít.","en":"1 litre = 15/15 litre. Add 15/15 − 7/15 = 8/15 litre."}),
        q("m4-af-diff-de3", "m4-add-fractions", 2,
          {"vi":"Bảng ghi phần bao gạo bếp trường dùng trong mỗi buổi. Buổi sáng và buổi chiều gộp lại, bếp dùng mấy phần bao gạo?","en":"The table shows how much of a rice sack the school kitchen used at each time. How much was used in the morning and afternoon together?"},
          {"vi":"9/12 bao","en":"9/12 of it"},
          [{"vi":"6/12 bao","en":"6/12 of it","loi":{"vi":"Con vẽ 1/3 băng giấy rồi chia thành phần mười hai. Được mấy phần nhỏ?","en":"Draw 1/3 of a strip and split it into twelfths. How many small parts do you get?"}},
            {"vi":"6/15 bao","en":"6/15 of it","loi":{"vi":"Số này còn bé hơn một nửa. Con ước lượng 1/3 và 5/12 gộp lại xem.","en":"This is less than half. Estimate 1/3 and 5/12 together."}},
            {"vi":"10/12 bao","en":"10/12 of it","loi":{"vi":"Con đọc lại đề: cần gộp những buổi nào?","en":"Read the question again: which times should be put together?"}}],
          {"vi":"Đổi 1/3 = 4/12. Sáng và chiều: 4/12 + 5/12 = 9/12 bao gạo.","en":"Change 1/3 to 4/12. Morning and afternoon: 4/12 + 5/12 = 9/12 of the sack."},
          {"loai":"bang","cot":[{"vi":"Buổi","en":"Time"},{"vi":"Phần bao gạo","en":"Part of sack"}],"hang":[[{"vi":"Sáng","en":"Morning"},"1/3"],[{"vi":"Trưa","en":"Noon"},"1/12"],[{"vi":"Chiều","en":"Afternoon"},"5/12"]],"alt":{"vi":"Bảng phần bao gạo đã dùng: sáng 1/3, trưa 1/12, chiều 5/12.","en":"Table of the sack used: morning 1/3, noon 1/12, afternoon 5/12."}}),
        q("m4-af-diff-de4", "m4-add-fractions", 0,
          {"vi":"Hai bình cùng cỡ đựng 2/3 bình và 1/9 bình nước cam. Khánh gộp lại theo sơ đồ. Bài làm của Khánh đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Two equal jugs hold 2/3 and 1/9 of a jug of orange juice. Khanh adds them as shown. Is Khanh’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 1","en":"It goes wrong at step 1"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con so đáp số của bạn với riêng bình đầu, 2/3 bình. Có hợp lí không?","en":"Compare the answer with the first jug alone, 2/3 of a jug. Does it make sense?"}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Con thử cộng hai phân số trong ô này. Tử và mẫu có đúng cách không?","en":"Add the two fractions in this box yourself. Are the top and bottom done properly?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Con so ô này với ô ngay trước nó. Có gì khác không?","en":"Compare this box with the one just before it. Is anything different?"}}],
          {"vi":"Mỗi phần ba chia thành 3 phần chín, nên 2/3 = 6/9 chứ không phải 2/9. Tổng đúng là 6/9 + 1/9 = 7/9 bình.","en":"Each third splits into 3 ninths, so 2/3 = 6/9, not 2/9. The right total is 6/9 + 1/9 = 7/9 of a jug."},
          {"loai":"day","o":[{"vi":"Đổi 2/3 thành 2/9","en":"Change 2/3 to 2/9"},{"vi":"Cộng: 2/9 + 1/9 = 3/9","en":"Add: 2/9 + 1/9 = 3/9"},{"vi":"Có tất cả 3/9 bình","en":"There is 3/9 of a jug"}],"alt":{"vi":"Sơ đồ ba bước làm của Khánh: Đổi 2/3 thành 2/9; tiếp theo Cộng: 2/9 + 1/9 = 3/9; tiếp theo Có tất cả 3/9 bình.","en":"Three-step chain of Khanh’s work: Change 2/3 to 2/9; then Add: 2/9 + 1/9 = 3/9; then There is 3/9 of a jug."}}),
        q("m4-af-diff-tt3", "m4-add-fractions", 3,
          {"vi":"Trên một con đường thẳng, nhà Vy cách trường 2/3 km, nhà Huy cách trường 5/9 km. Hai nhà ở cùng một phía của trường. Hai nhà cách nhau bao xa?","en":"On a straight road, Vy’s home is 2/3 km from school and Huy’s is 5/9 km from school. Both homes are on the same side of the school. How far apart are they?"},
          {"vi":"1/9 km","en":"1/9 km"},
          [{"vi":"11/9 km","en":"11/9 km","loi":{"vi":"Con vẽ thử con đường, đặt hai nhà cùng một phía. Quãng nào nằm giữa hai nhà?","en":"Sketch the road with both homes on the same side. Which stretch lies between them?"}},
            {"vi":"3/9 km","en":"3/9 km","loi":{"vi":"Con vẽ 2/3 băng giấy rồi chia thành phần chín xem được mấy phần.","en":"Draw 2/3 of a strip and split it into ninths. How many parts is that?"}},
            {"vi":"3/6 km","en":"3/6 km","loi":{"vi":"Phần ba và phần chín to nhỏ khác nhau. Con đưa về cùng cỡ phần trước.","en":"Thirds and ninths are different sizes. Make the parts the same size first."}}],
          {"vi":"Hai nhà cùng một phía nên lấy hai quãng trừ nhau: 2/3 = 6/9, rồi 6/9 − 5/9 = 1/9 km.","en":"Both homes are on the same side, so subtract: 2/3 = 6/9, then 6/9 − 5/9 = 1/9 km."}),
        q("m4-af-diff-tt4", "m4-add-fractions", 1,
          {"vi":"Bác thợ nối thẳng thanh gỗ 1/4 m với thanh 5/16 m thì được 9/16 m. Nếu bác cho hai đầu chồng lên nhau 1/8 m để bắt vít thì cả thanh dài bao nhiêu?","en":"A carpenter joins a 1/4 m strip and a 5/16 m strip end to end to make 9/16 m. If the ends overlap by 1/8 m for the screws, how long is the whole piece?"},
          {"vi":"7/16 m","en":"7/16 m"},
          [{"vi":"11/16 m","en":"11/16 m","loi":{"vi":"Con lấy hai dải giấy đặt chồng mép lên nhau. Cả dải dài ra hay ngắn đi?","en":"Lay two paper strips so the ends overlap. Does the whole get longer or shorter?"}},
            {"vi":"8/16 m","en":"8/16 m","loi":{"vi":"1/8 m bằng mấy phần mười sáu? Con chia đôi mỗi phần tám ra xem.","en":"How many sixteenths are in 1/8 m? Split each eighth in two."}},
            {"vi":"9/16 m","en":"9/16 m","loi":{"vi":"Đoạn chồng lên nhau được tính mấy lần trong 9/16 m?","en":"How many times is the overlap counted in 9/16 m?"}}],
          {"vi":"Đoạn chồng lên nhau chỉ tính một lần, nên bớt 1/8 = 2/16 m: 9/16 − 2/16 = 7/16 m.","en":"The overlap should count only once, so take away 1/8 = 2/16 m: 9/16 − 2/16 = 7/16 m."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi8Drills };
})(typeof window === 'undefined' ? globalThis : window);

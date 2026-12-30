/* Bộ luyện Toán 4 cho các bài mới, phần 2: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-2.test.js.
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
    var kind = /nhận xét đúng/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.toan4BaiMoi2Drills = [
    {
      id: "toan4-bm-song-song", title: {"vi":"Toán 4 · Vuông góc, song song, hình thoi","en":"Maths 4 · Perpendicular, parallel, rhombus"}, goal: GOAL,
      levels: [
        lv("m4-pl-lines", "Hai đường thẳng", "Two lines"),
        lv("m4-pl-quads", "Hình bình hành, hình thoi", "Parallelograms and rhombuses")
      ],
      questions: [
        q("m4-pl-lines-de1", "m4-parallel-lines", 1,
          {"vi":"Xưởng mộc đo khoảng cách hai đầu của bốn cặp thanh gỗ thẳng như bảng dưới đây. Cặp thanh nào song song với nhau?","en":"A woodshop measured the gap at both ends of four straight wooden rail pairs as shown. Which pair is parallel?"},
          {"vi":"Cặp C","en":"Pair C"},
          [{"vi":"Cặp A","en":"Pair A","loi":{"vi":"Cách này chỉ nhìn khoảng cách đầu trái mà bỏ qua đầu phải. Hãy so sánh cả hai đầu xem khoảng cách có bằng nhau không.","en":"This checks only one end and skips the other. Compare the gaps at both ends to see if they stay equal."}},
            {"vi":"Cặp B","en":"Pair B","loi":{"vi":"Hai thanh có khoảng cách hẹp dần sẽ tiến lại gần rồi cắt nhau khi kéo dài. Hai đường song song phải luôn cách đều.","en":"Rails whose gap shrinks will meet if extended. Parallel lines must stay the same distance apart."}},
            {"vi":"Cặp D","en":"Pair D","loi":{"vi":"Hai thanh loe rộng dần sang phải thì kéo dài về phía trái sẽ gặp nhau. Thử kiểm tra xem hai đầu có bằng nhau không.","en":"Rails that widen to the right will meet if extended left. Check whether both ends have the same gap."}}],
          {"vi":"Hai đường thẳng song song luôn cách đều nhau. Chỉ có Cặp C có khoảng cách đầu trái và đầu phải đều bằng 24 cm.","en":"Parallel lines stay the same distance apart everywhere. Only Pair C is 24 cm apart at both ends."},
          {"loai":"bang","cot":[{"vi":"Cặp","en":"Pair"},{"vi":"Trái","en":"Left"},{"vi":"Phải","en":"Right"}],"hang":[[{"vi":"Cặp A","en":"Pair A"},"24 cm","26 cm"],[{"vi":"Cặp B","en":"Pair B"},"24 cm","22 cm"],[{"vi":"Cặp C","en":"Pair C"},"24 cm","24 cm"],[{"vi":"Cặp D","en":"Pair D"},"22 cm","25 cm"]],"alt":{"vi":"Bảng đo khoảng cách đầu trái và đầu phải của 4 cặp thanh gỗ: Cặp A 24 cm và 26 cm; Cặp B 24 cm và 22 cm; Cặp C 24 cm và 24 cm; Cặp D 22 cm và 25 cm","en":"Table of left and right end gaps for 4 rail pairs: Pair A 24 cm and 26 cm; Pair B 24 cm and 22 cm; Pair C 24 cm and 24 cm; Pair D 22 cm and 25 cm"}}),
        q("m4-pl-lines-de2", "m4-parallel-lines", 3,
          {"vi":"Bình kiểm tra xem hai vạch phấn thẳng trên sân có song song không theo sơ đồ dưới đây. Chọn nhận xét đúng về cách làm của Bình.","en":"Binh checked whether two straight chalk lines on the yard were parallel using the steps below. Choose the right comment on Binh's work."},
          {"vi":"Sai từ bước hai vì chưa đo khoảng cách ở đầu kia","en":"Wrong from step two because the other end was not measured"},
          [{"vi":"Cách làm của Bình hoàn toàn đúng và đủ dữ kiện","en":"Binh's method is completely right with enough data","loi":{"vi":"Hai đoạn thẳng chưa chạm nhau trong một đoạn ngắn vẫn có thể nghiêng về phía nhau. Thử kiểm tra xem Bình đã chứng minh hai vạch cách đều chưa.","en":"Two segments that do not touch in a short stretch can still tilt towards each other. Check if Binh proved they stay equally spaced."}},
            {"vi":"Sai từ bước một vì không được dùng thước đo bằng mét","en":"Wrong from step one because metres cannot be used","loi":{"vi":"Trên sân rộng, đo bằng mét có được không? Con xem các bước khác.","en":"Is it fine to measure in metres on a big yard? Look at the other steps."}},
            {"vi":"Sai từ bước ba vì phải đo thêm chiều dài hai vạch phấn","en":"Wrong from step three because line lengths must also match","loi":{"vi":"Hai đường song song có cần dài bằng nhau không? Con nghĩ tới hai thanh dài ngắn khác nhau của cái thang.","en":"Must parallel lines be the same length? Think of two ladder rungs of different lengths."}}],
          {"vi":"Chỉ đo một đầu và thấy chưa chạm nhau chưa đủ để kết luận song song. Bình cần đo thêm khoảng cách ở đầu phải xem có đúng 2 m không.","en":"Measuring one end and seeing no crossing is not enough. Binh must also measure the right end to check if the gap is still 2 m."},
          {"loai":"day","o":[{"vi":"Đo đầu trái: cách nhau 2 m","en":"Left end gap: 2 m"},{"vi":"Thấy không chạm nhau nên song song","en":"No crossing seen, so parallel"},{"vi":"Ghi kết quả hai vạch song song","en":"Record lines as parallel"}],"alt":{"vi":"Sơ đồ ba bước của Bình: Đo đầu trái cách nhau 2 m; sau đó Thấy không chạm nhau nên song song; cuối cùng Ghi kết quả hai vạch song song","en":"Three steps by Binh: Left end gap 2 m; then No crossing seen, so parallel; finally Record lines as parallel"}}),
        q("m4-pl-lines-tt1", "m4-parallel-lines", 0,
          {"vi":"An muốn dán mép dưới bức tranh vuông góc với mép cột tường đứng sát bên, nhưng chỉ có một tờ giấy vở hình chữ nhật. An nên kiểm tra bằng cách nào?","en":"An wants the bottom edge of a picture to be perpendicular to a vertical wall pillar, using only a rectangular notebook sheet. How should An check?"},
          {"vi":"Áp góc tờ giấy khớp vào góc giữa mép tranh và mép cột","en":"Fit a corner of the sheet into the corner between picture and pillar"},
          [{"vi":"Đặt mép tranh chạm vào mép cột tại đúng một điểm bất kì","en":"Let the picture edge touch the pillar at any single point","loi":{"vi":"Hai đường cắt nhau tại một điểm vẫn có thể tạo góc nhọn hoặc góc tù. Cần kiểm tra xem góc tạo thành có vuông hay không.","en":"Two lines meeting at a point can still form a tilted angle. You need to check whether the angle is a right angle."}},
            {"vi":"Đo xem chiều ngang bức tranh có bằng chiều ngang tờ giấy không","en":"Check if the picture width equals the notebook sheet width","loi":{"vi":"Độ dài bằng nhau không cho biết hai đường có vuông góc hay không. Thử nghĩ xem tờ giấy hình chữ nhật có đặc điểm gì giống ê ke.","en":"Equal lengths do not show whether two lines are perpendicular. Think about what part of a rectangular sheet matches a set square."}},
            {"vi":"Giữ mép dưới bức tranh cách đều mép cột tường từ trên xuống dưới","en":"Keep the picture bottom the same distance from the pillar all along","loi":{"vi":"Cách này kiểm tra hai đường song song, không phải hai đường vuông góc. Thử dùng một góc của tờ giấy để kiểm tra góc tạo thành.","en":"That checks for parallel lines rather than perpendicular ones. Try using a corner of the sheet to test the angle."}}],
          {"vi":"Mỗi góc của tờ giấy hình chữ nhật là góc vuông, giống góc vuông của ê ke. Đặt khớp góc giấy vào giao điểm để kiểm tra hai mép vuông góc.","en":"Each corner of a rectangular sheet is a right angle, just like a set square. Fitting it into the corner checks if the edges are perpendicular."}),
        q("m4-pl-lines-tt2", "m4-parallel-lines", 2,
          {"vi":"Hai thanh ray đồ chơi thẳng cách đều nhau 6 cm ở cả hai đầu. Giữ nguyên thanh dưới và nâng đầu phải thanh trên cao thêm 2 cm (đầu trái giữ nguyên), hai thanh ray trở thành thế nào?","en":"Two straight toy rails are 6 cm apart at both ends. Keep the lower rail fixed and raise the right end of the upper rail by 2 cm (left end unchanged). How do the rails relate now?"},
          {"vi":"Không còn song song và sẽ cắt nhau khi kéo dài","en":"No longer parallel and will meet if extended"},
          [{"vi":"Vẫn song song vì hai thanh ray không chạm vào nhau","en":"Still parallel because the rails do not touch","loi":{"vi":"Hai đoạn chưa chạm nhau nhưng khoảng cách hai đầu đã khác nhau. Thử tưởng tượng kéo dài hai thanh về phía khoảng cách hẹp hơn.","en":"They do not touch yet, but the end gaps are no longer equal. Imagine extending both rails towards the narrower end."}},
            {"vi":"Trở nên vuông góc vì đầu phải đã lệch lên cao hơn","en":"Become perpendicular because the right end shifted up","loi":{"vi":"Chỉ lệch đi một chút không tạo thành góc vuông. Hãy kiểm tra xem hai thanh có còn cách đều nhau không.","en":"A small tilt does not make a right angle. Check whether the two rails stay the same distance apart."}},
            {"vi":"Vẫn song song với khoảng cách mới đều nhau là 8 cm","en":"Still parallel with a new equal gap of 8 cm","loi":{"vi":"Cách này coi như cả hai đầu đều tăng thêm 2 cm. Đề chỉ nâng đầu phải, còn đầu trái giữ nguyên 6 cm.","en":"This assumes both ends moved up by 2 cm. Only the right end moved, while the left stayed at 6 cm."}}],
          {"vi":"Trước đó hai đầu đều 6 cm nên song song. Sau khi đổi, đầu trái 6 cm, đầu phải 6 + 2 = 8 cm, nên hết song song và kéo dài sẽ cắt nhau.","en":"Before, both ends were 6 cm, so they were parallel. After, the left end is 6 cm and the right is 6 + 2 = 8 cm, so they are no longer parallel and will meet."}),
        q("m4-pl-quads-de1", "m4-parallel-lines", 2,
          {"vi":"Bốn hình tứ giác dưới đây đều không có góc vuông, có độ dài bốn cạnh (cm) và số cặp cạnh song song như bảng. Hình nào là hình thoi?","en":"The four quadrilaterals below have no right angles, with side lengths (cm) and parallel pairs shown. Which shape is a rhombus?"},
          {"vi":"Hình 2","en":"Shape 2"},
          [{"vi":"Hình 1","en":"Shape 1","loi":{"vi":"Hình này chỉ có hai cặp cạnh đối bằng nhau từng đôi, chưa có cả bốn cạnh bằng nhau. Hãy nhớ điều kiện riêng về cạnh của hình thoi.","en":"This shape only has opposite sides equal in pairs, not all four sides equal. Recall the side rule for a rhombus."}},
            {"vi":"Hình 3","en":"Shape 3","loi":{"vi":"Con đếm số cặp cạnh song song của hình này, rồi so độ dài bốn cạnh.","en":"Count the pairs of parallel sides here, then compare the four side lengths."}},
            {"vi":"Hình 4","en":"Shape 4","loi":{"vi":"Hình này không có cặp cạnh nào song song dù có hai đôi cạnh kề bằng nhau. Hãy kiểm tra đủ cả hai điều kiện của hình thoi.","en":"This shape has no parallel pairs even though adjacent sides match. Check both conditions for a rhombus."}}],
          {"vi":"Hình thoi có hai cặp cạnh đối song song và cả bốn cạnh bằng nhau. Trong bảng, chỉ Hình 2 có bốn cạnh đều 5 cm và 2 cặp cạnh song song.","en":"A rhombus has two pairs of parallel sides and all four sides equal. Only Shape 2 has all sides 5 cm and 2 parallel pairs."},
          {"loai":"bang","cot":[{"vi":"Hình","en":"Shape"},{"vi":"Cạnh (cm)","en":"Sides (cm)"},{"vi":"Song song","en":"Parallel"}],"hang":[[{"vi":"Hình 1","en":"Shape 1"},"6; 4; 6; 4",{"vi":"2 cặp","en":"2 pairs"}],[{"vi":"Hình 2","en":"Shape 2"},"5; 5; 5; 5",{"vi":"2 cặp","en":"2 pairs"}],[{"vi":"Hình 3","en":"Shape 3"},"4; 5; 8; 5",{"vi":"1 cặp","en":"1 pair"}],[{"vi":"Hình 4","en":"Shape 4"},"7; 7; 4; 4",{"vi":"0 cặp","en":"0 pairs"}]],"alt":{"vi":"Bốn tứ giác (cm, cặp song song): Hình 1: 6; 4; 6; 4 (2 cặp), Hình 2: 5; 5; 5; 5 (2 cặp), Hình 3: 4; 5; 8; 5 (1 cặp), Hình 4: 7; 7; 4; 4 (0 cặp)","en":"Four quadrilaterals (cm, parallel pairs): Shape 1: 6-4-6-4 (2 pairs); Shape 2: 5-5-5-5 (2 pairs); Shape 3: 4-5-8-5 (1 pair); Shape 4: 7-7-4-4 (0 pairs)"}}),
        q("m4-pl-quads-de2", "m4-parallel-lines", 0,
          {"vi":"Một khung cửa sắt hình bình hành dùng hết 30 dm thanh sắt cho cả bốn cạnh. Biết một cạnh dài 9 dm, cạnh kề với nó dài bao nhiêu?","en":"An iron parallelogram frame uses 30 dm of bar for all four sides. One side is 9 dm long. How long is an adjacent side?"},
          {"vi":"6 dm","en":"6 dm"},
          [{"vi":"21 dm","en":"21 dm","loi":{"vi":"Cách này lấy tổng bốn cạnh trừ đi một cạnh duy nhất. Hãy nhớ hình bình hành có hai cạnh dài 9 dm và hai cạnh kề bằng nhau.","en":"This subtracts only one side from the total of all four. Remember there are two 9 dm sides and two equal adjacent sides."}},
            {"vi":"12 dm","en":"12 dm","loi":{"vi":"Số này là tổng của cả hai cạnh còn lại cộng vào nhau. Đề hỏi độ dài của một cạnh kề thôi.","en":"This is the combined length of both remaining sides. The question asks for just one adjacent side."}},
            {"vi":"9 dm","en":"9 dm","loi":{"vi":"Nếu cả bốn cạnh đều 9 dm thì tổng bốn cạnh vượt quá 30 dm. Thử cộng lại cả bốn cạnh để kiểm tra.","en":"If all four sides were 9 dm, their total would exceed 30 dm. Add all four sides back to check."}}],
          {"vi":"Hai cạnh đối dài 9 dm tốn 9 × 2 = 18 dm. Còn lại 30 − 18 = 12 dm chia đều cho hai cạnh kề bằng nhau: 12 : 2 = 6 dm.","en":"The two opposite 9 dm sides use 9 × 2 = 18 dm. The remaining 30 − 18 = 12 dm is shared equally by the other two sides: 12 ÷ 2 = 6 dm."}),
        q("m4-pl-quads-tt1", "m4-parallel-lines", 3,
          {"vi":"Một mảnh vải hình bình hành có hai cạnh kề dài 15 cm và 9 cm. Hoa muốn viền ruy-băng kín cả bốn cạnh mảnh vải đó thì cần đoạn ruy-băng dài bao nhiêu?","en":"A parallelogram cloth patch has two adjacent sides of 15 cm and 9 cm. How long a ribbon does Hoa need to trim all four edges?"},
          {"vi":"48 cm","en":"48 cm"},
          [{"vi":"24 cm","en":"24 cm","loi":{"vi":"Số này mới tính tổng hai cạnh kề nhau. Mảnh vải hình bình hành còn hai cạnh đối diện nữa.","en":"This adds only two adjacent sides. A parallelogram patch has two more opposite sides."}},
            {"vi":"60 cm","en":"60 cm","loi":{"vi":"Cách này tính như cả bốn cạnh đều dài 15 cm. Hình bình hành chỉ có từng cặp cạnh đối bằng nhau.","en":"This treats all four sides as 15 cm. In a parallelogram, only opposite sides are equal."}},
            {"vi":"36 cm","en":"36 cm","loi":{"vi":"Cách này coi cả bốn cạnh đều dài 9 cm. Hãy liệt kê đủ độ dài từng cạnh của mảnh vải hình bình hành.","en":"This treats all four sides as 9 cm. List all four side lengths of the parallelogram."}}],
          {"vi":"Hình bình hành có hai cặp cạnh đối bằng nhau, nên bốn cạnh dài 15 cm, 9 cm, 15 cm và 9 cm. Tổng độ dài là (15 + 9) × 2 = 48 cm.","en":"Opposite sides of a parallelogram are equal, so the four sides are 15 cm, 9 cm, 15 cm, and 9 cm. Total length is (15 + 9) × 2 = 48 cm."}),
        q("m4-pl-quads-tt2", "m4-parallel-lines", 1,
          {"vi":"Tấm bìa hình thoi không có góc vuông, cạnh 8 cm, tổng bốn cạnh là 32 cm. Giữ hai cạnh đối, kéo dài mỗi cạnh trong hai cạnh kia thêm 3 cm (các cạnh đối vẫn song song). Tấm bìa mới thế nào?","en":"A rhombus card with no right angles has 8 cm sides, 32 cm in total. Two opposite sides stay the same and each of the other two grows by 3 cm (opposite sides stay parallel). What is the new card like?"},
          {"vi":"Thành hình bình hành, tổng bốn cạnh là 38 cm","en":"A parallelogram with a 38 cm total edge length"},
          [{"vi":"Vẫn là hình thoi, tổng bốn cạnh là 38 cm","en":"Still a rhombus with a 38 cm total edge length","loi":{"vi":"Khi chỉ kéo dài hai cạnh, bốn cạnh không còn bằng nhau nữa nên không giữ được tên hình thoi. Hãy kiểm tra lại độ dài bốn cạnh mới.","en":"Extending only two sides means the four sides are no longer equal, so it is no longer a rhombus. Check all four new sides."}},
            {"vi":"Thành hình bình hành, tổng bốn cạnh là 35 cm","en":"A parallelogram with a 35 cm total edge length","loi":{"vi":"Số này mới cộng thêm 3 cm cho một cạnh. Có tới hai cạnh đối diện cùng được kéo dài thêm 3 cm.","en":"This adds 3 cm for only one side. Two opposite sides were each extended by 3 cm."}},
            {"vi":"Vẫn là hình thoi, tổng bốn cạnh là 44 cm","en":"Still a rhombus with a 44 cm total edge length","loi":{"vi":"Cách này tính như cả bốn cạnh đều tăng thêm 3 cm. Đề giữ nguyên hai cạnh đối dài 8 cm.","en":"This assumes all four sides grew by 3 cm. Two opposite sides stayed at 8 cm."}}],
          {"vi":"Trước: bốn cạnh 8 cm (hình thoi, 32 cm). Sau: bốn cạnh 8, 11, 8, 11 cm với hai cặp song song nên thành hình bình hành, tổng 32 + 3 × 2 = 38 cm.","en":"Before: four 8 cm sides (rhombus, 32 cm). After: sides 8, 11, 8, 11 cm with two parallel pairs, forming a parallelogram totalling 32 + 3 × 2 = 38 cm."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4BaiMoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);

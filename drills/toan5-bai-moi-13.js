/* Bộ luyện Toán 5 cho các bài mới, phần 13: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-11.test.js.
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

  KL.toan5BaiMoi13Drills = [
    {
      id: "toan5-bm-dien-tich-2", title: {"vi":"Toán 5 · Diện tích tam giác, hình thang (thêm)","en":"Maths 5 · Area of triangles and trapeziums (more)"}, goal: GOAL,
      levels: [
        lv("m5-ta-triangle", "Hình tam giác", "Triangles"),
        lv("m5-ta-trapezium", "Hình thang", "Trapeziums")
      ],
      questions: [
        q("m5-ta-triangle-de3", "m5-triangle-area", 1,
          {"vi":"Bảng ghi số đo của một hình tam giác. Tính diện tích theo đáy nào cũng ra một kết quả. Chiều cao ứng với đáy 10 cm dài bao nhiêu?","en":"The table gives measurements of one triangle. Its area is the same whichever base you use. How long is the height for the 10 cm base?"},
          {"vi":"6 cm","en":"6 cm"},
          [{"vi":"3 cm","en":"3 cm","loi":{"vi":"Con tính thử 10 × 3 : 2. Có ra bằng diện tích tính theo đáy 12 cm không?","en":"Try 10 × 3 ÷ 2. Does it equal the area you get from the 12 cm base?"}},
            {"vi":"7 cm","en":"7 cm","loi":{"vi":"Đáy ngắn đi 2 cm thì chiều cao có dài thêm đúng 2 cm không? Con tính diện tích để kiểm tra.","en":"If the base is 2 cm shorter, is the height exactly 2 cm longer? Check with the area."}},
            {"vi":"12 cm","en":"12 cm","loi":{"vi":"Con tính thử 10 × 12 : 2. Kết quả gấp mấy lần diện tích lúc đầu?","en":"Try 10 × 12 ÷ 2. How many times the first area is it?"}}],
          {"vi":"Diện tích là 12 × 5 : 2 = 30 cm². Với đáy 10 cm, chiều cao là 30 × 2 : 10 = 6 cm.","en":"The area is 12 × 5 ÷ 2 = 30 cm². For the 10 cm base, the height is 30 × 2 ÷ 10 = 6 cm."},
          {"loai":"bang","cot":[{"vi":"Đáy","en":"Base"},{"vi":"Chiều cao","en":"Height"}],"hang":[["12 cm","5 cm"],["10 cm","?"]],"alt":{"vi":"Bảng: đáy 12 cm có chiều cao 5 cm; đáy 10 cm có chiều cao chưa biết.","en":"Table: the 12 cm base has a height of 5 cm; the height for the 10 cm base is unknown."}}),
        q("m5-ta-triangle-de4", "m5-triangle-area", 3,
          {"vi":"Tam giác có diện tích 42 cm², đáy 14 cm. Thảo tìm chiều cao như trong sơ đồ. Bài làm của Thảo đúng chưa? Nếu chưa thì sai từ bước nào?","en":"A triangle has an area of 42 cm² and a base of 14 cm. Thao finds the height as shown. Is Thao’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 2","en":"It goes wrong at step 2"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con thử lại: đáy 14 cm, cao 3 cm thì diện tích là bao nhiêu?","en":"Check it: with a 14 cm base and a 3 cm height, what is the area?"}},
            {"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Con nhớ lại: tam giác bằng mấy phần hình chữ nhật cùng đáy, cùng chiều cao?","en":"Remember: what part of a rectangle with the same base and height is a triangle?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Bước này chỉ chép lại kết quả ở trên. Kết quả ấy có đúng không?","en":"This step only copies the result above. Is that result right?"}}],
          {"vi":"Đáy × cao gấp đôi diện tích, nên phải lấy 42 × 2 = 84 rồi chia cho 14 được 6 cm. Thử lại: 14 × 6 : 2 = 42.","en":"Base × height is twice the area, so take 42 × 2 = 84 and divide by 14 to get 6 cm. Check: 14 × 6 ÷ 2 = 42."},
          {"loai":"day","o":[{"vi":"Diện tích = đáy × cao : 2","en":"Area = base × height ÷ 2"},{"vi":"Cao: 42 : 14 = 3","en":"Height: 42 ÷ 14 = 3"},{"vi":"Chiều cao là 3 cm","en":"The height is 3 cm"}],"alt":{"vi":"Sơ đồ ba bước làm của Thảo: Diện tích = đáy × cao : 2; tiếp theo Cao: 42 : 14 = 3; tiếp theo Chiều cao là 3 cm.","en":"Three-step chain of Thao’s work: Area = base × height ÷ 2; then Height: 42 ÷ 14 = 3; then The height is 3 cm."}}),
        q("m5-ta-triangle-tt3", "m5-triangle-area", 0,
          {"vi":"Từ tờ giấy hình chữ nhật, An cắt bỏ một góc hình tam giác vuông. Bảng ghi số đo. Phần giấy còn lại rộng bao nhiêu xăng-ti-mét vuông?","en":"An cuts a right-angled triangle off one corner of a rectangular sheet. The table gives the sizes. What is the area of the paper that is left?"},
          {"vi":"216 cm²","en":"216 cm²"},
          [{"vi":"192 cm²","en":"192 cm²","loi":{"vi":"Cách này cắt đi cả một hình chữ nhật 8 cm × 6 cm. Góc bị cắt có hình gì?","en":"This cuts off a whole 8 cm × 6 cm rectangle. What shape is the corner?"}},
            {"vi":"264 cm²","en":"264 cm²","loi":{"vi":"Cắt bớt đi thì tờ giấy rộng ra hay hẹp lại?","en":"When a piece is cut off, does the paper get bigger or smaller?"}},
            {"vi":"24 cm²","en":"24 cm²","loi":{"vi":"Đây là miếng bị cắt đi. Đề hỏi phần nào?","en":"This is the piece cut off. Which part does the question ask about?"}}],
          {"vi":"Cả tờ rộng 20 × 12 = 240 cm². Góc cắt đi rộng 8 × 6 : 2 = 24 cm². Còn lại 240 − 24 = 216 cm².","en":"The whole sheet is 20 × 12 = 240 cm². The corner is 8 × 6 ÷ 2 = 24 cm². What is left is 240 − 24 = 216 cm²."},
          {"loai":"bang","cot":[{"vi":"Hình","en":"Shape"},{"vi":"Hai cạnh góc vuông","en":"Two sides"}],"hang":[[{"vi":"Tờ giấy","en":"Sheet"},{"vi":"20 cm và 12 cm","en":"20 cm and 12 cm"}],[{"vi":"Góc cắt đi","en":"Corner"},{"vi":"8 cm và 6 cm","en":"8 cm and 6 cm"}]],"alt":{"vi":"Bảng: tờ giấy có hai cạnh 20 cm và 12 cm; góc cắt đi là tam giác vuông có hai cạnh góc vuông 8 cm và 6 cm.","en":"Table: the sheet has sides of 20 cm and 12 cm; the corner cut off is a right-angled triangle with sides of 8 cm and 6 cm at the right angle."}}),
        q("m5-ta-triangle-tt4", "m5-triangle-area", 2,
          {"vi":"Cánh buồm hình tam giác đáy 3 m, cao 4 m cần 6 m² vải. Nếu may cánh buồm lớn hơn, cả đáy và chiều cao đều gấp đôi, thì cần bao nhiêu vải?","en":"A triangular sail with a 3 m base and a 4 m height needs 6 m² of cloth. How much cloth is needed for a bigger sail with both the base and the height doubled?"},
          {"vi":"24 m²","en":"24 m²"},
          [{"vi":"12 m²","en":"12 m²","loi":{"vi":"Đây là khi chỉ một số đo gấp đôi. Đề cho mấy số đo gấp đôi?","en":"This is when only one measurement is doubled. How many are doubled here?"}},
            {"vi":"48 m²","en":"48 m²","loi":{"vi":"6 × 8 là diện tích hình chữ nhật. Cánh buồm hình gì?","en":"6 × 8 is the area of a rectangle. What shape is the sail?"}},
            {"vi":"18 m²","en":"18 m²","loi":{"vi":"Con tính đáy mới và chiều cao mới trước, rồi tính lại diện tích.","en":"First find the new base and the new height, then work out the area again."}}],
          {"vi":"Đáy mới 6 m, chiều cao mới 8 m, nên cần 6 × 8 : 2 = 24 m² vải, gấp 4 lần lúc đầu.","en":"The new base is 6 m and the new height is 8 m, so it needs 6 × 8 ÷ 2 = 24 m², 4 times as much."}),
        q("m5-ta-trapezium-de3", "m5-triangle-area", 2,
          {"vi":"Bảng ghi số đo của một hình thang. Đáy lớn dài bao nhiêu đề-xi-mét?","en":"The table gives measurements of a trapezium. How many decimetres long is the longer base?"},
          {"vi":"13 dm","en":"13 dm"},
          [{"vi":"3 dm","en":"3 dm","loi":{"vi":"Cách này lấy 60 : 6 rồi bớt 7. Muốn tính ngược thì phải làm gì với số 2 trong công thức?","en":"This takes 60 ÷ 6 and then subtracts 7. Going backwards, what must be done about the 2 in the rule?"}},
            {"vi":"20 dm","en":"20 dm","loi":{"vi":"Đây là độ dài của cả hai đáy cộng lại.","en":"This is the length of both bases together."}},
            {"vi":"10 dm","en":"10 dm","loi":{"vi":"Con tính thử (7 + 10) × 6 : 2 xem có ra 60 không.","en":"Try (7 + 10) × 6 ÷ 2. Does it make 60?"}}],
          {"vi":"Hai đáy cộng lại dài 60 × 2 : 6 = 20 dm. Đáy lớn dài 20 − 7 = 13 dm.","en":"The two bases together are 60 × 2 ÷ 6 = 20 dm. The longer one is 20 − 7 = 13 dm."},
          {"loai":"bang","cot":[{"vi":"Thông số","en":"Measure"},{"vi":"Giá trị","en":"Value"}],"hang":[[{"vi":"Diện tích","en":"Area"},"60 dm²"],[{"vi":"Chiều cao","en":"Height"},"6 dm"],[{"vi":"Đáy bé","en":"Short base"},"7 dm"]],"alt":{"vi":"Bảng hình thang: Diện tích 60 dm², Chiều cao 6 dm, Đáy bé 7 dm.","en":"Trapezium table: Area 60 dm², Height 6 dm, Short base 7 dm."}}),
        q("m5-ta-trapezium-de4", "m5-triangle-area", 0,
          {"vi":"Bảng ghi số đo của một hình thang. Kẻ một đường chéo thì được hai tam giác: một cái có đáy là đáy bé, một cái có đáy là đáy lớn. Tam giác lớn gấp mấy lần tam giác bé?","en":"The table gives measurements of a trapezium. A diagonal cuts it into two triangles: one stands on the shorter base, the other on the longer base. How many times the smaller triangle is the larger one?"},
          {"vi":"3 lần","en":"3 times"},
          [{"vi":"12 lần","en":"12 times","loi":{"vi":"18 hơn 6 là 12. Nhưng đề hỏi hơn bao nhiêu hay gấp mấy lần?","en":"18 is 12 more than 6. But does the question ask how much more, or how many times?"}},
            {"vi":"4 lần","en":"4 times","loi":{"vi":"Đây là cả hình thang so với tam giác bé. Đề hỏi tam giác lớn.","en":"This is the whole trapezium compared with the smaller triangle. The question asks about the larger triangle."}},
            {"vi":"1 lần, vì cao bằng nhau","en":"1 time, as the heights match","loi":{"vi":"Hai tam giác cao bằng nhau thật. Còn đáy của chúng thì sao?","en":"The heights are the same. What about the bases?"}}],
          {"vi":"Tam giác bé rộng 6 × 5 : 2 = 15 cm², tam giác lớn rộng 18 × 5 : 2 = 45 cm². 45 : 15 = 3 lần, đúng bằng đáy lớn chia đáy bé.","en":"The smaller triangle is 6 × 5 ÷ 2 = 15 cm² and the larger is 18 × 5 ÷ 2 = 45 cm². 45 ÷ 15 = 3, the same as the longer base divided by the shorter."},
          {"loai":"bang","cot":[{"vi":"Số đo","en":"Measure"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Đáy bé","en":"Short base"},"6 cm"],[{"vi":"Đáy lớn","en":"Long base"},"18 cm"],[{"vi":"Chiều cao","en":"Height"},"5 cm"]],"alt":{"vi":"Bảng hình thang: Đáy bé 6 cm, Đáy lớn 18 cm, Chiều cao 5 cm.","en":"Trapezium table: Short base 6 cm, Long base 18 cm, Height 5 cm."}}),
        q("m5-ta-trapezium-tt3", "m5-triangle-area", 3,
          {"vi":"Bác thợ cắt tấm tôn hình thang làm mái chuồng chim, số đo như trong bảng. Tấm tôn rộng bao nhiêu đề-xi-mét vuông?","en":"A worker cuts a trapezium of sheet metal for the roof of a bird house. The table gives its measurements. What is its area in dm²?"},
          {"vi":"50 dm²","en":"50 dm²"},
          [{"vi":"100 dm²","en":"100 dm²","loi":{"vi":"Còn một bước nữa sau khi nhân tổng hai đáy với chiều cao. Bước nào?","en":"One step is left after multiplying the sum of the bases by the height. Which one?"}},
            {"vi":"500 dm²","en":"500 dm²","loi":{"vi":"Con đổi cả ba số đo ra đề-xi-mét rồi tính lại xem.","en":"Change all three measurements to dm and work it out again."}},
            {"vi":"30 dm²","en":"30 dm²","loi":{"vi":"Cách này mới dùng một đáy. Hình thang có mấy đáy?","en":"This uses only one base. How many bases does a trapezium have?"}}],
          {"vi":"1,2 m = 12 dm, 80 cm = 8 dm, 50 cm = 5 dm. Diện tích là (12 + 8) × 5 : 2 = 50 dm².","en":"1.2 m = 12 dm, 80 cm = 8 dm, 50 cm = 5 dm. The area is (12 + 8) × 5 ÷ 2 = 50 dm²."},
          {"loai":"bang","cot":[{"vi":"Số đo tôn","en":"Sheet size"},{"vi":"Giá trị","en":"Value"}],"hang":[[{"vi":"Đáy lớn","en":"Long base"},"1,2 m"],[{"vi":"Đáy bé","en":"Short base"},"80 cm"],[{"vi":"Chiều cao","en":"Height"},"50 cm"]],"alt":{"vi":"Bảng số đo tấm tôn hình thang: Đáy lớn 1,2 m, Đáy bé 80 cm, Chiều cao 50 cm.","en":"Trapezium sheet table: Long base 1.2 m, Short base 80 cm, Height 50 cm."}}),
        q("m5-ta-trapezium-tt4", "m5-triangle-area", 1,
          {"vi":"Mảnh sân hình thang có đáy bé 6 m, đáy lớn 10 m, chiều cao 5 m, rộng 40 m². Nếu làm đáy bé dài thêm 2 m, đáy lớn ngắn đi 2 m, chiều cao giữ nguyên thì sân rộng bao nhiêu?","en":"A trapezium yard has bases of 6 m and 10 m and a height of 5 m. Its area is 40 m². If the shorter base becomes 2 m longer and the longer base 2 m shorter, with the same height, what is the area?"},
          {"vi":"Vẫn 40 m²","en":"Still 40 m²"},
          [{"vi":"Tăng thành 45 m²","en":"It grows to 45 m²","loi":{"vi":"Đây là khi chỉ đáy bé dài ra. Đáy lớn thay đổi thế nào?","en":"This is when only the shorter base grows. What happens to the longer base?"}},
            {"vi":"Giảm còn 35 m²","en":"It drops to 35 m²","loi":{"vi":"Đây là khi chỉ đáy lớn ngắn đi. Đáy bé thay đổi thế nào?","en":"This is when only the longer base shrinks. What happens to the shorter base?"}},
            {"vi":"Tăng thành 80 m²","en":"It grows to 80 m²","loi":{"vi":"8 m và 8 m cộng lại là bao nhiêu? Con nhớ làm nốt bước cuối của công thức.","en":"What do 8 m and 8 m add up to? Remember the last step of the rule."}}],
          {"vi":"Hai đáy mới đều dài 8 m, cộng lại vẫn 16 m như lúc đầu. Diện tích là 16 × 5 : 2 = 40 m².","en":"Both new bases are 8 m, and together they are still 16 m. The area is 16 × 5 ÷ 2 = 40 m²."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi13Drills };
})(typeof window === 'undefined' ? globalThis : window);

/* Bộ luyện Toán 5 cho các bài mới, phần 1: 4 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-1.test.js.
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
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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
    var kind = /Nhận xét nào đúng|ghi chưa đúng/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.toan5BaiMoi1Drills = [
    {
      id: "toan5-bm-hinh-tron", title: {"vi":"Toán 5 · Hình tròn: chu vi và diện tích","en":"Maths 5 · Circles: circumference and area"}, goal: GOAL,
      levels: [
        lv("m5-ci-round", "Chu vi hình tròn", "Circumference"),
        lv("m5-ci-area", "Diện tích hình tròn", "Area of a circle")
      ],
      questions: [
        q("m5-ci-round-de1", "m5-circle", 1,
          {"vi":"Con đặt nắp hộp bánh hình tròn dọc theo thước cm như hình để đo đường kính. Chu vi nắp hộp bánh gần đúng là bao nhiêu?","en":"A round biscuit lid lies along a cm ruler as shown to measure its diameter. About how long is its circumference?"},
          {"vi":"21,98 cm","en":"21.98 cm"},
          [{"vi":"28,26 cm","en":"28.26 cm","loi":{"vi":"Số này xuất phát từ việc đọc thẳng vạch cuối trên thước làm đường kính. Hãy xem nắp hộp bắt đầu đặt từ vạch nào.","en":"This comes from reading the end mark straight as the diameter. Check which mark the lid starts at."}},
            {"vi":"43,96 cm","en":"43.96 cm","loi":{"vi":"Cách này coi đoạn vừa đo là bán kính rồi nhân đôi thêm lần nữa. Xem đoạn đo đi qua cả hình hay chỉ từ tâm.","en":"This treats the measured length as a radius and doubles it again. Check whether it spans the whole circle or half."}},
            {"vi":"10,99 cm","en":"10.99 cm","loi":{"vi":"Số này mới tính được một nửa vòng viền của nắp hộp. Thử ước lượng chu vi phải dài hơn ba lần đường kính một chút.","en":"This gives only half the rim of the lid. Remember that circumference is a little over three times the diameter."}}],
          {"vi":"Đường kính nắp hộp là 9 − 2 = 7 cm. Chu vi nắp hộp gần đúng là 7 × 3,14 = 21,98 cm.","en":"The lid’s diameter is 9 − 2 = 7 cm. Its circumference is about 7 × 3.14 = 21.98 cm."},
          {"loai":"thuoc","dai":12,"tu":2,"den":9,"nhan":{"vi":"Đường kính nắp hộp","en":"Lid diameter"},"alt":{"vi":"Thước dài 12 cm, đường kính nắp hộp nằm từ vạch 2 cm đến vạch 9 cm.","en":"A 12 cm ruler showing the lid diameter from the 2 cm mark to the 9 cm mark."}}),
        q("m5-ci-round-de2", "m5-circle", 3,
          {"vi":"Bác thợ gốm quấn thước dây đúng một vòng quanh miệng bình tròn và đo được 37,68 cm. Bán kính miệng bình là bao nhiêu?","en":"A potter wraps a tape measure once around a round vase rim and reads 37.68 cm. What is the radius of the rim?"},
          {"vi":"6 cm","en":"6 cm"},
          [{"vi":"12 cm","en":"12 cm","loi":{"vi":"Số này là khoảng cách đi ngang qua cả miệng bình chứ chưa phải từ tâm ra mép. Đọc kĩ câu hỏi đang hỏi đại lượng nào.","en":"This is the full width across the rim, not from the centre to the edge. Check which measure is asked."}},
            {"vi":"24 cm","en":"24 cm","loi":{"vi":"Cách này đã nhân đôi thêm sau khi tìm đường kính. Thử so sánh xem bán kính ngắn hơn hay dài hơn đường kính.","en":"This doubled the diameter instead of halving it. Compare whether a radius is shorter or longer than a diameter."}},
            {"vi":"18,84 cm","en":"18.84 cm","loi":{"vi":"Số này là độ dài nửa vòng tròn chứ chưa tìm ra khoảng cách từ tâm ra mép. Hãy thử nhân ngược số này với 3,14 xem có khớp không.","en":"This is half the rim length, not the distance from centre to edge. Try checking backwards with 3.14."}}],
          {"vi":"Đường kính miệng bình là 37,68 : 3,14 = 12 cm. Bán kính miệng bình là 12 : 2 = 6 cm.","en":"The rim’s diameter is 37.68 ÷ 3.14 = 12 cm. Its radius is 12 ÷ 2 = 6 cm."}),
        q("m5-ci-round-tt1", "m5-circle", 0,
          {"vi":"Nhóm thủ công uốn một sợi kẽm thành khung đèn lồng tròn bán kính 15 cm và chừa thêm 4 cm để xoắn nối hai đầu. Cần sợi kẽm dài khoảng bao nhiêu?","en":"A craft group bends wire into a round lantern hoop of radius 15 cm, leaving 4 cm extra to twist the ends. About how much wire is needed?"},
          {"vi":"98,2 cm","en":"98.2 cm"},
          [{"vi":"94,2 cm","en":"94.2 cm","loi":{"vi":"Số này mới đủ khép kín vòng tròn mà chưa tính phần kẽm dư để xoắn nối. Con đọc kĩ tất cả các đoạn kẽm cần dùng.","en":"This only closes the circle without the extra piece to twist the ends. Read every part of the wire needed."}},
            {"vi":"51,1 cm","en":"51.1 cm","loi":{"vi":"Cách này dùng thẳng bán kính thay cho đường kính khi tính vòng tròn. Hãy vẽ thử đường kính nối hai mép qua tâm.","en":"This used the radius straight as the diameter for the hoop. Picture a diameter going right across the centre."}},
            {"vi":"47,1 cm","en":"47.1 cm","loi":{"vi":"Số này nhỏ hơn một vòng khung tròn vì mới tính với bán kính và bỏ quên đoạn xoắn nối. Thử ước lượng đường kính trước.","en":"This is too short because it used the radius alone and left out the twist overlap. Estimate the diameter first."}}],
          {"vi":"Đường kính khung là 15 × 2 = 30 cm. Chu vi khung là 30 × 3,14 = 94,2 cm. Cộng thêm đoạn nối được 94,2 + 4 = 98,2 cm.","en":"Diameter is 15 × 2 = 30 cm. Circumference is 30 × 3.14 = 94.2 cm. Adding the overlap gives 94.2 + 4 = 98.2 cm."}),
        q("m5-ci-round-tt2", "m5-circle", 2,
          {"vi":"Vành một chiếc nón lá có đường kính 40 cm nên chu vi khoảng 125,6 cm. Nếu làm vành nón có đường kính 45 cm thì chu vi tăng thêm bao nhiêu?","en":"A conical hat rim has diameter 40 cm and circumference about 125.6 cm. If the diameter becomes 45 cm, how much longer is the rim?"},
          {"vi":"15,7 cm","en":"15.7 cm"},
          [{"vi":"5 cm","en":"5 cm","loi":{"vi":"Số này là phần tăng thêm của đường kính, chưa phải phần tăng thêm của đường viền quanh nón. Hãy tính chu vi sau khi đổi rồi so sánh.","en":"This is how much the diameter grew, not how much the rim grew. Work out the new rim length and compare."}},
            {"vi":"31,4 cm","en":"31.4 cm","loi":{"vi":"Cách này coi phần tăng 5 cm là bán kính tăng thêm rồi nhân đôi. Con kiểm tra lại 40 cm và 45 cm là bán kính hay đường kính.","en":"This treated the 5 cm increase as a radius increase and doubled it. Check whether 40 cm and 45 cm are radii or diameters."}},
            {"vi":"141,3 cm","en":"141.3 cm","loi":{"vi":"Số này là toàn bộ độ dài vành nón mới, còn đề hỏi phần tăng thêm so với vành cũ. Thử đối chiếu hai chu vi với nhau.","en":"This is the entire new rim length, while the question asks how much longer it became. Compare the old and new rims."}}],
          {"vi":"Chu vi mới là 45 × 3,14 = 141,3 cm. Phần tăng thêm là 141,3 − 125,6 = 15,7 cm (đúng bằng 5 × 3,14).","en":"The new rim is 45 × 3.14 = 141.3 cm. The increase is 141.3 − 125.6 = 15.7 cm (equal to 5 × 3.14)."}),
        q("m5-ci-area-de1", "m5-circle", 2,
          {"vi":"Bảng ghi số đo ba chiếc đĩa gỗ hình tròn. Bác thợ cần quét sơn kín mặt trên của Đĩa B. Diện tích mặt cần sơn gần đúng là bao nhiêu?","en":"The table lists three round wooden plates. A carpenter paints the top face of Plate B. About what area needs paint?"},
          {"vi":"153,86 cm²","en":"153.86 cm²"},
          [{"vi":"43,96 cm²","en":"43.96 cm²","loi":{"vi":"Số này là độ dài đường viền quanh mép đĩa, không phải phần mặt phẳng bên trong cần quét sơn. Phân biệt viền và mặt phủ.","en":"This is the length around the rim, not the flat surface being painted. Tell rim length apart from surface area."}},
            {"vi":"28,26 cm²","en":"28.26 cm²","loi":{"vi":"Cách này đã lấy nhầm độ dày của gỗ để tính phần mặt tròn. Kiểm tra lại số đo nào thuộc về hình tròn mặt trên.","en":"This used the thickness of the wood for the round face. Check which measurement belongs to the circular top."}},
            {"vi":"78,5 cm²","en":"78.5 cm²","loi":{"vi":"Số này là diện tích mặt của một chiếc đĩa khác trong bảng. Đối chiếu lại tên chiếc đĩa đề bài đang hỏi.","en":"This is the top area of a different plate in the table. Match the exact plate name asked in the question."}}],
          {"vi":"Đĩa B có bán kính 7 cm (không dùng độ dày 3 cm). Diện tích mặt trên là 7 × 7 × 3,14 = 153,86 cm².","en":"Plate B has radius 7 cm (thickness 3 cm is not needed). Its top area is 7 × 7 × 3.14 = 153.86 cm²."},
          {"loai":"bang","cot":[{"vi":"Đĩa gỗ","en":"Plate"},{"vi":"Bán kính","en":"Radius"},{"vi":"Độ dày","en":"Thickness"}],"hang":[[{"vi":"Đĩa A","en":"Plate A"},"5 cm","2 cm"],[{"vi":"Đĩa B","en":"Plate B"},"7 cm","3 cm"],[{"vi":"Đĩa C","en":"Plate C"},"9 cm","2 cm"]],"alt":{"vi":"Bảng ba đĩa gỗ tròn: Đĩa A bán kính 5 cm dày 2 cm; Đĩa B bán kính 7 cm dày 3 cm; Đĩa C bán kính 9 cm dày 2 cm.","en":"Table of three round plates: Plate A radius 5 cm, thickness 2 cm; Plate B radius 7 cm, thickness 3 cm; Plate C radius 9 cm, thickness 2 cm."}}),
        q("m5-ci-area-de2", "m5-circle", 0,
          {"vi":"Minh tính diện tích một nắp hộp thiếc hình tròn đường kính 10 cm theo ba bước trong hình. Nhận xét nào đúng?","en":"Minh finds the area of a round tin lid with diameter 10 cm in the three steps shown. Which statement is true?"},
          {"vi":"Minh làm đúng hết cả ba bước tính","en":"Minh did all three steps correctly"},
          [{"vi":"Bước đầu sai vì cần nhân đôi số đo","en":"Step 1 is wrong: the 10 must be doubled","loi":{"vi":"Cách nghĩ này đảo ngược mối quan hệ giữa bán kính và đường kính. Hãy so xem đoạn nào dài hơn trong hình tròn.","en":"This reverses how radius and diameter relate. Compare which segment is longer in a circle."}},
            {"vi":"Bước giữa sai vì phải lấy 5 nhân 2","en":"Step 2 is wrong: it must be 5 times 2","loi":{"vi":"Lấy bán kính nhân 2 chỉ cho ra đường kính để tính viền, không phải phần mặt bên trong. Thử tự tính lại diện tích hình tròn.","en":"Multiplying radius by 2 gives the diameter for rim length, not the inside area. Re-check how area is found."}},
            {"vi":"Bước cuối sai vì phải chia cho 2","en":"Step 3 is wrong: halve it at the end","loi":{"vi":"Diện tích cả hình tròn không chia 2 như hình tam giác. Thử nhớ lại cách ghép 12 hình quạt thành hình gần chữ nhật.","en":"A full circle’s area is not halved like a triangle. Recall how the 12 wedges form a near-rectangle."}}],
          {"vi":"Cả ba bước đều đúng: bán kính 10 : 2 = 5 cm, tích 5 × 5 = 25, diện tích 25 × 3,14 = 78,5 cm².","en":"All three steps are right: radius 10 ÷ 2 = 5 cm, product 5 × 5 = 25, area 25 × 3.14 = 78.5 cm²."},
          {"loai":"day","o":[{"vi":"Bán kính: 10 : 2 = 5 cm","en":"Radius: 10 ÷ 2 = 5 cm"},{"vi":"Tính: 5 × 5 = 25","en":"Work out: 5 × 5 = 25"},{"vi":"Diện tích: 25 × 3,14 = 78,5 cm²","en":"Area: 25 × 3.14 = 78.5 cm²"}],"alt":{"vi":"Ba bước làm của Minh: Bán kính 10 : 2 = 5 cm; Tính 5 × 5 = 25; Diện tích 25 × 3,14 = 78,5 cm².","en":"Minh’s three steps: Radius 10 ÷ 2 = 5 cm; Work out 5 × 5 = 25; Area 25 × 3.14 = 78.5 cm²."}}),
        q("m5-ci-area-tt1", "m5-circle", 3,
          {"vi":"Bác thợ cắt một miếng da phủ vừa kín mặt trên của chiếc ghế đôn tròn, đường kính 40 cm. Miếng da rộng khoảng bao nhiêu cm²?","en":"A maker cuts leather to cover exactly the round top of a stool, 40 cm across. About how many cm² is the leather?"},
          {"vi":"1 256 cm²","en":"1 256 cm²"},
          [{"vi":"125,6 cm²","en":"125.6 cm²","loi":{"vi":"Số này là độ dài vòng mép quanh ghế. Con nghĩ xem phủ kín mặt ghế thì cần đại lượng nào.","en":"This is the length around the edge. Think which measure tells you how much covers the top."}},
            {"vi":"5 024 cm²","en":"5 024 cm²","loi":{"vi":"Cách này dùng thẳng số 40 trong công thức tính diện tích. Con xem 40 cm là bán kính hay đường kính.","en":"This put 40 straight into the area rule. Check whether 40 cm is the radius or the diameter."}},
            {"vi":"62,8 cm²","en":"62.8 cm²","loi":{"vi":"Cách này chỉ nhân bán kính với 3,14 một lần. Con nhớ lại công thức diện tích có mấy lần bán kính.","en":"This multiplied the radius by 3.14 only once. Recall how many times the radius appears in the area rule."}}],
          {"vi":"Phủ kín mặt ghế là tìm diện tích. Bán kính là 40 : 2 = 20 cm, diện tích là 20 × 20 × 3,14 = 1 256 cm².","en":"Covering the top means finding the area. The radius is 40 ÷ 2 = 20 cm, so the area is 20 × 20 × 3.14 = 1 256 cm²."}),
        q("m5-ci-area-tt2", "m5-circle", 1,
          {"vi":"Một huy hiệu tròn bán kính 5 cm có diện tích 78,5 cm². Nếu làm huy hiệu khác có bán kính gấp 3 lần, là 15 cm, thì diện tích huy hiệu mới là bao nhiêu?","en":"A round badge of radius 5 cm has area 78.5 cm². Another badge has a radius 3 times as long, 15 cm. What is its area?"},
          {"vi":"706,5 cm²","en":"706.5 cm²"},
          [{"vi":"235,5 cm²","en":"235.5 cm²","loi":{"vi":"Cách này nghĩ bán kính gấp 3 thì diện tích cũng chỉ gấp 3. Trong công thức diện tích, bán kính xuất hiện mấy lần trong phép nhân?","en":"This assumes tripling the radius only triples the area. How many times does the radius appear in the area product?"}},
            {"vi":"471 cm²","en":"471 cm²","loi":{"vi":"Số này gấp 6 lần diện tích cũ, vì lấy 3 × 2. Con thử tính thẳng bằng bán kính mới.","en":"This is 6 times the old area, from 3 × 2. Try working straight from the new radius."}},
            {"vi":"94,2 cm²","en":"94.2 cm²","loi":{"vi":"Số này là độ dài đường viền của huy hiệu lớn chứ không phải phần mặt. Kiểm tra lại đơn vị và cách tính diện tích.","en":"This is the rim length of the larger badge, not its surface area. Re-check the area rule and unit."}}],
          {"vi":"Bán kính mới là 15 cm nên diện tích mới là 15 × 15 × 3,14 = 706,5 cm² (gấp 3 × 3 = 9 lần diện tích cũ).","en":"With radius 15 cm, the new area is 15 × 15 × 3.14 = 706.5 cm² (3 × 3 = 9 times the old area)."})
      ]
    },
    {
      id: "toan5-bm-the-tich", title: {"vi":"Toán 5 · Thể tích hình hộp","en":"Maths 5 · Volume of boxes"}, goal: GOAL,
      levels: [
        lv("m5-vo-count", "Tính thể tích", "Finding the volume"),
        lv("m5-vo-real", "Lít, dm³ và xếp thùng", "Litres, dm³ and packing")
      ],
      questions: [
        q("m5-vo-count-de1", "m5-volume", 1,
          {"vi":"Bảng ghi kích thước bên trong ba khay đá hình hộp chữ nhật. Thể tích khay lớn nhất hơn thể tích khay bé nhất bao nhiêu cm³?","en":"The table lists inner sizes of three cuboid ice trays. How many cm³ larger is the biggest tray than the smallest tray?"},
          {"vi":"33 cm³","en":"33 cm³"},
          [{"vi":"30 cm³","en":"30 cm³","loi":{"vi":"Số này là hiệu của hai khay khác chứ chưa phải giữa khay lớn nhất và bé nhất. Hãy tính đủ thể tích cả ba khay rồi so sánh.","en":"This compares two other trays rather than the largest and smallest. Find all three volumes before comparing."}},
            {"vi":"11 cm³","en":"11 cm³","loi":{"vi":"Cách này mới so sánh số khối ở một lớp đáy mà quên nhân thêm số lớp theo chiều cao. Thử tính đủ mọi lớp trong mỗi khay.","en":"This compared only one bottom layer and skipped the height layers. Include all layers in each tray."}},
            {"vi":"3 cm³","en":"3 cm³","loi":{"vi":"Số này chỉ là độ chênh lệch giữa hai khay có thể tích gần nhau nhất. Kiểm tra lại khay nào bé nhất trong bảng.","en":"This is only the gap between the two closest trays. Check which tray has the smallest volume in the table."}}],
          {"vi":"Khay A: 6 × 4 × 3 = 72 cm³; Khay B: 5 × 5 × 3 = 75 cm³; Khay C: 7 × 2 × 3 = 42 cm³. Hiệu: 75 − 42 = 33 cm³.","en":"Tray A: 6 × 4 × 3 = 72 cm³; Tray B: 5 × 5 × 3 = 75 cm³; Tray C: 7 × 2 × 3 = 42 cm³. Difference: 75 − 42 = 33 cm³."},
          {"loai":"bang","cot":[{"vi":"Khay","en":"Tray"},{"vi":"Dài","en":"Length"},{"vi":"Rộng","en":"Width"},{"vi":"Cao","en":"Height"}],"hang":[[{"vi":"Khay A","en":"Tray A"},"6 cm","4 cm","3 cm"],[{"vi":"Khay B","en":"Tray B"},"5 cm","5 cm","3 cm"],[{"vi":"Khay C","en":"Tray C"},"7 cm","2 cm","3 cm"]],"alt":{"vi":"Bảng ba khay đá: Khay A dài 6 cm rộng 4 cm cao 3 cm; Khay B dài 5 cm rộng 5 cm cao 3 cm; Khay C dài 7 cm rộng 2 cm cao 3 cm.","en":"Table of three ice trays: Tray A 6 cm by 4 cm by 3 cm; Tray B 5 cm by 5 cm by 3 cm; Tray C 7 cm by 2 cm by 3 cm."}}),
        q("m5-vo-count-de2", "m5-volume", 3,
          {"vi":"Một khối gỗ lập phương cạnh 6 cm có thể tích bằng một hộp hình hộp chữ nhật dài 9 cm, rộng 6 cm. Chiều cao chiếc hộp đó là bao nhiêu?","en":"A wooden cube of edge 6 cm has the same volume as a cuboid box 9 cm long and 6 cm wide. How tall is the box?"},
          {"vi":"4 cm","en":"4 cm"},
          [{"vi":"6 cm","en":"6 cm","loi":{"vi":"Cách này cho rằng hai hình có cùng chiều cao. Nhưng đáy hộp dài hơn đáy khối lập phương, thử nhân ba cạnh xem thể tích có bằng nhau không.","en":"This assumes both shapes have the same height. Since the box has a longer base, multiply its three edges to test."}},
            {"vi":"24 cm","en":"24 cm","loi":{"vi":"Số này quá cao vì mới chia thể tích cho một cạnh của đáy hộp mà quên cạnh còn lại. Hãy tính số khối trong một lớp đáy trước.","en":"This is too tall because volume was divided by only one base edge. Find the number of cubes in one base layer first."}},
            {"vi":"3 cm","en":"3 cm","loi":{"vi":"Cách này cộng ba cạnh thay vì nhân để tìm thể tích. Thử kiểm tra ngược bằng cách nhân dài, rộng, cao của cả hai hình.","en":"This added edges instead of multiplying for volume. Check backwards by multiplying length, width, and height of both shapes."}}],
          {"vi":"Thể tích khối lập phương là 6 × 6 × 6 = 216 cm³. Một lớp đáy hộp có 9 × 6 = 54 khối, nên hộp cao 216 : 54 = 4 cm.","en":"Cube volume is 6 × 6 × 6 = 216 cm³. One box layer holds 9 × 6 = 54 cubes, so the height is 216 ÷ 54 = 4 cm."}),
        q("m5-vo-count-tt1", "m5-volume", 0,
          {"vi":"Hải xếp các khối gỗ lập phương 1 cm³ thành một khối đặc dài 4 khối, rộng 4 khối, cao 3 lớp, rồi nhấc bớt 5 khối ở góc trên. Còn lại bao nhiêu khối gỗ?","en":"Hai stacks 1 cm³ wooden cubes into a solid block 4 long, 4 wide, and 3 layers high, then removes 5 cubes from a top corner. How many cubes remain?"},
          {"vi":"43 khối","en":"43 cubes"},
          [{"vi":"48 khối","en":"48 cubes","loi":{"vi":"Số này là tổng số khối trước khi nhấc bớt. Hãy đọc lại phần việc xảy ra ở góc trên của khối gỗ.","en":"This is the total before removing any cubes. Re-read what happened at the top corner of the block."}},
            {"vi":"53 khối","en":"53 cubes","loi":{"vi":"Cách này lại xếp thêm khối mới thay vì bớt đi. Kiểm tra xem khối gỗ đang nhiều lên hay ít đi.","en":"This added extra cubes instead of taking them away. Check whether the block gained or lost cubes."}},
            {"vi":"11 khối","en":"11 cubes","loi":{"vi":"Số này mới tính cho một lớp phẳng rồi trừ bớt, bỏ quên các lớp ở bên dưới. Thử đếm số khối trong một lớp rồi nhân số lớp.","en":"This counted only one flat layer before subtracting, missing the lower layers. Count one layer then multiply by the layers."}}],
          {"vi":"Ban đầu có 4 × 4 × 3 = 48 khối gỗ. Nhấc bớt 5 khối nên còn lại 48 − 5 = 43 khối.","en":"At first there are 4 × 4 × 3 = 48 cubes. Removing 5 leaves 48 − 5 = 43 cubes."}),
        q("m5-vo-count-tt2", "m5-volume", 2,
          {"vi":"Một hộp gỗ dài 6 cm, rộng 4 cm, cao 2 cm có thể tích 48 cm³. Nếu tăng gấp đôi cả chiều dài lẫn chiều rộng mà giữ nguyên chiều cao, thể tích mới là bao nhiêu?","en":"A wooden box 6 cm long, 4 cm wide, and 2 cm high has volume 48 cm³. If both length and width double while height stays 2 cm, what is the new volume?"},
          {"vi":"192 cm³","en":"192 cm³"},
          [{"vi":"96 cm³","en":"96 cm³","loi":{"vi":"Số này mới ứng với việc tăng gấp đôi đúng một cạnh. Có tới hai kích thước cùng tăng gấp đôi, hãy tính lại diện tích một lớp đáy mới.","en":"This matches doubling only one edge. Two dimensions doubled together, so work out the new bottom layer again."}},
            {"vi":"384 cm³","en":"384 cm³","loi":{"vi":"Cách này đã nhân đôi luôn cả chiều cao. Đọc kĩ xem kích thước nào được giữ nguyên sau khi thay đổi.","en":"This doubled the height as well. Check carefully which dimension stayed unchanged."}},
            {"vi":"22 cm³","en":"22 cm³","loi":{"vi":"Cách này cộng ba số đo mới lại với nhau thay vì xếp từng lớp khối 1 cm³. Thử tính số khối trên một lớp đáy trước.","en":"This added the three new edges instead of stacking layers of 1 cm³ cubes. Count the cubes in one layer first."}}],
          {"vi":"Kích thước mới là 12 cm, 8 cm và 2 cm. Thể tích mới là 12 × 8 × 2 = 192 cm³ (gấp 4 lần thể tích cũ).","en":"New dimensions are 12 cm, 8 cm, and 2 cm. New volume is 12 × 8 × 2 = 192 cm³ (4 times the old volume)."}),
        q("m5-vo-real-de1", "m5-volume", 2,
          {"vi":"Biểu đồ cho biết lượng nước mưa trong ba thùng tưới vườn (tính theo dm³). Cả ba thùng đang chứa tất cả bao nhiêu lít nước?","en":"The chart shows rainwater in three garden barrels (in dm³). How many litres of water are in all three barrels together?"},
          {"vi":"60 lít","en":"60 litres"},
          [{"vi":"600 lít","en":"600 litres","loi":{"vi":"Cách này nhân thêm 10 khi đổi từ dm³ sang lít. Hãy nhớ lại một khối lập phương cạnh 1 dm chứa vừa đúng mấy lít nước.","en":"This multiplied by 10 when converting dm³ to litres. Recall how many litres fit inside a 1 dm cube."}},
            {"vi":"60 000 lít","en":"60 000 litres","loi":{"vi":"Số này đang nhầm cách đổi từ dm³ sang cm³ với cách đổi sang lít. So sánh kích thước 1 lít nước với 1 dm³.","en":"This mixed up converting dm³ to cm³ with converting to litres. Compare 1 litre of water with 1 dm³."}},
            {"vi":"40 lít","en":"40 litres","loi":{"vi":"Số này mới gộp lượng nước của hai thùng đầu, bỏ sót một thùng trên biểu đồ. Kiểm tra lại số lượng thùng cần cộng.","en":"This combines only two barrels and leaves one out. Count every barrel shown on the chart."}}],
          {"vi":"Tổng lượng nước là 15 + 25 + 20 = 60 dm³. Vì 1 dm³ = 1 lít nên cả ba thùng có 60 lít nước.","en":"Total water is 15 + 25 + 20 = 60 dm³. Since 1 dm³ = 1 litre, all three barrels hold 60 litres."},
          {"loai":"cot","donVi":{"vi":"dm³","en":"dm³"},"vach":5,"cot":[{"so":15,"nhan":{"vi":"Thùng A","en":"Barrel A"}},{"so":25,"nhan":{"vi":"Thùng B","en":"Barrel B"}},{"so":20,"nhan":{"vi":"Thùng C","en":"Barrel C"}}],"alt":{"vi":"Biểu đồ cột đơn vị dm³, mỗi vạch 5 dm³: Thùng A 15 dm³, Thùng B 25 dm³, Thùng C 20 dm³.","en":"Bar chart in dm³, 5 dm³ per tick: Barrel A 15 dm³, Barrel B 25 dm³, Barrel C 20 dm³."}}),
        q("m5-vo-real-de2", "m5-volume", 0,
          {"vi":"Hà đổ 250 cm³ nước vào ca rỗng rồi rót thêm 1,2 dm³ nước nữa. Hà tính tổng lượng nước theo hai bước trong hình. Nhận xét nào đúng?","en":"Ha pours 250 cm³ of water into an empty jug, then adds 1.2 dm³ more. Ha finds the total in the two steps shown. Which statement is true?"},
          {"vi":"Bước đầu sai khi đổi đơn vị thể tích","en":"Step 1 is wrong: a mistake in changing units"},
          [{"vi":"Hà làm đúng hoàn toàn cả hai bước tính","en":"Ha did both of the steps correctly","loi":{"vi":"Hãy kiểm tra lại một khối lập phương cạnh 1 dm gồm bao nhiêu khối cạnh 1 cm xếp thành 3 chiều.","en":"Re-check how many 1 cm cubes fill a 1 dm cube across all three dimensions."}},
            {"vi":"Bước sau sai vì phải trừ hai lượng nước","en":"Step 2 is wrong: it should subtract","loi":{"vi":"Rót thêm nước vào ca thì lượng nước phải tăng lên chứ không giảm đi. Kiểm tra phần đổi đơn vị trước khi cộng.","en":"Pouring more water into the jug increases the total. Check the unit conversion before the addition."}},
            {"vi":"Bước sau sai vì kết quả phải ghi lít","en":"Step 2 is wrong: the answer needs litres","loi":{"vi":"Hai số đang cộng đều cùng đơn vị cm³ nên tổng vẫn có đơn vị cm³. Xem lại cách đổi từ dm³ sang cm³.","en":"Both numbers added are in cm³, so the sum stays in cm³. Look again at how dm³ turns into cm³."}}],
          {"vi":"Vì 1 dm³ = 1 000 cm³ nên 1,2 dm³ = 1 200 cm³, không phải 120 cm³. Hà nhầm ở bước đầu khi chỉ nhân 100.","en":"Since 1 dm³ = 1 000 cm³, 1.2 dm³ = 1 200 cm³, not 120 cm³. Ha’s mistake is in step 1: multiplying by 100 only."},
          {"loai":"day","o":[{"vi":"Đổi 1,2 dm³ = 120 cm³","en":"Convert 1.2 dm³ = 120 cm³"},{"vi":"Tổng: 120 + 250 = 370 cm³","en":"Total: 120 + 250 = 370 cm³"}],"alt":{"vi":"Hai bước làm của Hà: Đổi 1,2 dm³ = 120 cm³; Tổng nước: 120 + 250 = 370 cm³.","en":"Ha’s two steps: Convert 1.2 dm³ = 120 cm³; Total water: 120 + 250 = 370 cm³."}}),
        q("m5-vo-real-tt1", "m5-volume", 3,
          {"vi":"Xưởng bánh xếp các hộp bánh dài 2 dm, rộng 2 dm, cao 1 dm vào thùng gỗ, bên trong dài 8 dm, rộng 6 dm, cao 4 dm. Hộp luôn đặt đứng, không xoay. Xếp được nhiều nhất bao nhiêu hộp?","en":"A bakery packs cake boxes 2 dm long, 2 dm wide and 1 dm high into a crate 8 dm by 6 dm by 4 dm inside. The boxes stay upright. What is the greatest number that fits?"},
          {"vi":"48 hộp","en":"48 boxes"},
          [{"vi":"192 hộp","en":"192 boxes","loi":{"vi":"Số này là thể tích của cả thùng gỗ tính theo dm³, chứ chưa chia cho kích thước mỗi hộp bánh. Hãy đếm xem mỗi chiều xếp được mấy hộp.","en":"This is the crate’s volume in dm³, not the count of cake boxes. Find how many boxes fit along each edge."}},
            {"vi":"12 hộp","en":"12 boxes","loi":{"vi":"Số này mới là số hộp xếp kín một lớp đáy thùng. Đừng quên thùng còn xếp chồng lên được nhiều lớp nữa.","en":"This fills only one bottom layer of the crate. Remember boxes can also stack into several layers."}},
            {"vi":"24 hộp","en":"24 boxes","loi":{"vi":"Cách này tính thiếu số lớp theo chiều cao vì chia nhầm chiều cao hộp bánh. Kiểm tra lại hộp bánh cao mấy dm.","en":"This undercounted the height layers by using the wrong box height. Check how tall each cake box is."}}],
          {"vi":"Theo chiều dài xếp 8 : 2 = 4 hộp, chiều rộng 6 : 2 = 3 hộp, chiều cao 4 : 1 = 4 lớp. Tổng cộng xếp được 4 × 3 × 4 = 48 hộp.","en":"Length fits 8 ÷ 2 = 4 boxes, width 6 ÷ 2 = 3 boxes, height 4 ÷ 1 = 4 layers. In all, 4 × 3 × 4 = 48 boxes fit."}),
        q("m5-vo-real-tt2", "m5-volume", 1,
          {"vi":"Máng nước hình hộp chữ nhật bên trong dài 10 dm, rộng 4 dm, cao 5 dm đang có nước cao 3 dm (120 lít). Nếu bơm thêm cho mực nước lên 4 dm thì đã bơm thêm bao nhiêu lít?","en":"A cuboid trough 10 dm long, 4 dm wide, and 5 dm high holds water 3 dm deep (120 litres). If filled to 4 dm deep, how many litres were added?"},
          {"vi":"40 lít","en":"40 litres"},
          [{"vi":"160 lít","en":"160 litres","loi":{"vi":"Số này là toàn bộ lượng nước trong máng sau khi bơm, còn đề hỏi phần nước vừa bơm thêm. Thử lấy lượng sau trừ lượng đầu.","en":"This is all the water in the trough afterwards, while the question asks only for what was added. Compare before and after."}},
            {"vi":"200 lít","en":"200 litres","loi":{"vi":"Số này là sức chứa khi máng đầy tận miệng, nhưng nước mới dâng lên chưa tới đỉnh máng. Chú ý độ cao phần nước tăng thêm.","en":"This is the full trough capacity, yet the water did not reach the rim. Focus on how much deeper the water got."}},
            {"vi":"14 lít","en":"14 litres","loi":{"vi":"Cách này cộng chiều dài và chiều rộng của đáy máng thay vì nhân. Thử tính xem một lớp nước cao 1 dm chứa bao nhiêu dm³.","en":"This added the trough’s length and width instead of multiplying. Find how many dm³ make one 1 dm layer of water."}}],
          {"vi":"Mực nước tăng thêm 4 − 3 = 1 dm. Lượng nước bơm thêm là 10 × 4 × 1 = 40 dm³ = 40 lít (cũng bằng 160 − 120 = 40 lít).","en":"Water depth rises by 4 − 3 = 1 dm. Added water is 10 × 4 × 1 = 40 dm³ = 40 litres (also 160 − 120 = 40 litres)."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi1Drills };
})(typeof window === 'undefined' ? globalThis : window);

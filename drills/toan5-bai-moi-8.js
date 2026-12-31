/* Bộ luyện Toán 5 cho các bài mới, phần 8: 4 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo phần 1.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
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
    var kind = /đúng chưa/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.toan5BaiMoi8Drills = [
    {
      id: "toan5-bm-hinh-tron-2", title: {"vi":"Toán 5 · Hình tròn (thêm)","en":"Maths 5 · Circles (more)"}, goal: GOAL,
      levels: [
        lv("m5-ci-round", "Chu vi hình tròn", "Circumference"),
        lv("m5-ci-area", "Diện tích hình tròn", "Area of a circle")
      ],
      questions: [
        q("m5-ci-round-de3", "m5-circle", 1,
          {"vi":"Ba đồng xu giống hệt nhau đặt sát nhau thành một hàng dọc theo thước như trong hình. Chu vi một đồng xu gần đúng là bao nhiêu?","en":"Three identical coins lie side by side along the ruler, touching each other. About how long is the circumference of one coin?"},
          {"vi":"9,42 cm","en":"9.42 cm"},
          [{"vi":"28,26 cm","en":"28.26 cm","loi":{"vi":"Đoạn đo trên thước gồm mấy đồng xu?","en":"How many coins are in the length on the ruler?"}},
            {"vi":"18,84 cm","en":"18.84 cm","loi":{"vi":"Bề ngang một đồng xu là bán kính hay đường kính?","en":"Is the width of a coin its radius or its diameter?"}},
            {"vi":"4,71 cm","en":"4.71 cm","loi":{"vi":"Số này mới đi được nửa vòng đồng xu. Con kiểm tra lại xem đã nhân với đường kính chưa.","en":"This goes only halfway round the coin. Check whether you used the diameter."}}],
          {"vi":"Ba đồng xu dài 10 − 1 = 9 cm, nên một đồng có đường kính 9 : 3 = 3 cm. Chu vi: 3 × 3,14 = 9,42 cm.","en":"Three coins measure 10 − 1 = 9 cm, so one coin has diameter 9 ÷ 3 = 3 cm. Circumference: 3 × 3.14 = 9.42 cm."},
          {"loai":"thuoc","dai":12,"tu":1,"den":10,"nhan":{"vi":"Ba đồng xu","en":"Three coins"},"alt":{"vi":"Thước 12 cm; hàng ba đồng xu kéo dài từ vạch 1 cm tới vạch 10 cm.","en":"A 12 cm ruler; the row of three coins goes from the 1 cm mark to the 10 cm mark."}}),
        q("m5-ci-round-de4", "m5-circle", 3,
          {"vi":"Sợi dây đồng dài 62,8 cm. Chị cắt đôi thành hai đoạn bằng nhau rồi uốn mỗi đoạn thành một vòng tròn khép kín, không chồng mép. Đường kính mỗi vòng khoảng bao nhiêu?","en":"A copper wire is 62.8 cm long. It is cut into two equal pieces, and each is bent into a closed circle with no overlap. About what is the diameter of each circle?"},
          {"vi":"10 cm","en":"10 cm"},
          [{"vi":"20 cm","en":"20 cm","loi":{"vi":"Con đo thử: một vòng cỡ này cần bao nhiêu dây? Có đủ cho hai vòng không?","en":"How much wire does one circle this size need? Is there enough for two?"}},
            {"vi":"5 cm","en":"5 cm","loi":{"vi":"Số này là từ tâm ra mép vòng. Đề hỏi đoạn nào?","en":"This is from the centre to the edge. Which length does the question ask for?"}},
            {"vi":"31,4 cm","en":"31.4 cm","loi":{"vi":"Đây là độ dài dây của một vòng. Đường kính dài hơn hay ngắn hơn một vòng?","en":"This is the wire for one circle. Is the diameter longer or shorter than the way round?"}}],
          {"vi":"Mỗi đoạn dài 62,8 : 2 = 31,4 cm, chính là chu vi một vòng. Đường kính: 31,4 : 3,14 = 10 cm.","en":"Each piece is 62.8 ÷ 2 = 31.4 cm, which is the circumference of one circle. Diameter: 31.4 ÷ 3.14 = 10 cm."}),
        q("m5-ci-round-tt3", "m5-circle", 0,
          {"vi":"Ô kính cửa sổ có dạng nửa hình tròn, số đo như trong bảng. Cần thanh nẹp dài khoảng bao nhiêu để viền kín quanh ô kính?","en":"A window pane is a half circle. Its sizes are in the table. About how much trim is needed to go all the way round it?"},
          {"vi":"77,1 cm","en":"77.1 cm"},
          [{"vi":"47,1 cm","en":"47.1 cm","loi":{"vi":"Con vẽ ô kính rồi tô đường viền. Tô hết một vòng kín chưa?","en":"Draw the pane and trace its edge. Have you gone all the way round?"}},
            {"vi":"94,2 cm","en":"94.2 cm","loi":{"vi":"Số này là viền của cả một hình tròn. Ô kính có mấy phần hình tròn?","en":"This is the edge of a full circle. How much of a circle is the pane?"}},
            {"vi":"124,2 cm","en":"124.2 cm","loi":{"vi":"Con xem lại phần cong: ô kính có trọn vòng tròn không?","en":"Look at the curved part again: is the pane a full circle?"}}],
          {"vi":"Phần cong là nửa vòng tròn: 30 × 3,14 : 2 = 47,1 cm. Thêm cạnh thẳng 30 cm: 47,1 + 30 = 77,1 cm.","en":"The curved part is half a circle: 30 × 3.14 ÷ 2 = 47.1 cm. Add the 30 cm straight edge: 47.1 + 30 = 77.1 cm."},
          {"loai":"bang","cot":[{"vi":"Phần viền","en":"Border part"},{"vi":"Số đo","en":"Measure"}],"hang":[[{"vi":"Cạnh thẳng","en":"Straight edge"},"30 cm"],[{"vi":"Vòng cung","en":"Curved edge"},{"vi":"Nửa vòng tròn","en":"Half-circle"}]],"alt":{"vi":"Bảng ghi hai phần viền của ô kính nửa vòng tròn: cạnh thẳng 30 cm và vòng cung là nửa vòng tròn.","en":"Table listing the semicircular pane border: a 30 cm straight edge and a half-circle curved edge."}}),
        q("m5-ci-round-tt4", "m5-circle", 2,
          {"vi":"Một sợi dây dài 94,2 cm quấn vừa khít một vòng quanh thùng tròn đường kính 30 cm. Nếu dây dài thêm 31,4 cm thì quấn vừa khít một vòng quanh thùng có đường kính bao nhiêu?","en":"A 94.2 cm string goes exactly once round a tub 30 cm across. If the string were 31.4 cm longer, how wide a tub would it fit exactly once round?"},
          {"vi":"40 cm","en":"40 cm"},
          [{"vi":"61,4 cm","en":"61.4 cm","loi":{"vi":"Con thử tính chu vi thùng này. Có bằng sợi dây mới không?","en":"Work out the way round this tub. Does it match the new string?"}},
            {"vi":"35 cm","en":"35 cm","loi":{"vi":"Dây dài thêm 31,4 cm thì đường kính thêm bao nhiêu? Con đừng lẫn với bán kính.","en":"With 31.4 cm more string, how much does the diameter grow? Do not mix it up with the radius."}},
            {"vi":"10 cm","en":"10 cm","loi":{"vi":"Đây mới là phần rộng thêm. Thùng cũ rộng bao nhiêu?","en":"This is only the extra width. How wide was the old tub?"}}],
          {"vi":"Dây mới dài 94,2 + 31,4 = 125,6 cm. Đường kính thùng: 125,6 : 3,14 = 40 cm.","en":"The new string is 94.2 + 31.4 = 125.6 cm. Width of the tub: 125.6 ÷ 3.14 = 40 cm."}),
        q("m5-ci-area-de3", "m5-circle", 2,
          {"vi":"Hai tấm thảm tròn có bán kính như trong bảng. Thảm lớn rộng hơn thảm nhỏ khoảng bao nhiêu đề-xi-mét vuông?","en":"Two round rugs have the radii in the table. About how many square decimetres bigger is the large rug?"},
          {"vi":"62,8 dm²","en":"62.8 dm²"},
          [{"vi":"12,56 dm²","en":"12.56 dm²","loi":{"vi":"Con vẽ hai thảm chồng lên nhau, cùng tâm. Phần thừa có phải một hình tròn nhỏ không?","en":"Draw one rug on top of the other with the same centre. Is the extra part a small circle?"}},
            {"vi":"113,04 dm²","en":"113.04 dm²","loi":{"vi":"Đây là diện tích của một tấm. Đề hỏi hai tấm hơn nhau bao nhiêu.","en":"This is the area of one rug. The question asks for the difference."}},
            {"vi":"6,28 dm²","en":"6.28 dm²","loi":{"vi":"Số này nhỏ hơn cả một ô vuông cạnh 3 dm. Con tính diện tích từng tấm xem.","en":"This is less than a square with 3 dm sides. Find the area of each rug first."}}],
          {"vi":"Thảm lớn rộng 6 × 6 × 3,14 = 113,04 dm²; thảm nhỏ rộng 4 × 4 × 3,14 = 50,24 dm². Hiệu là 113,04 − 50,24 = 62,8 dm².","en":"Big rug: 6 × 6 × 3.14 = 113.04 dm²; small rug: 4 × 4 × 3.14 = 50.24 dm². Difference: 113.04 − 50.24 = 62.8 dm²."},
          {"loai":"bang","cot":[{"vi":"Tấm thảm","en":"Rug"},{"vi":"Bán kính","en":"Radius"}],"hang":[[{"vi":"Thảm nhỏ","en":"Small rug"},"4 dm"],[{"vi":"Thảm lớn","en":"Big rug"},"6 dm"]],"alt":{"vi":"Bảng ghi bán kính hai tấm thảm tròn: thảm nhỏ 4 dm, thảm lớn 6 dm.","en":"Table showing radii of two round rugs: small rug 4 dm, big rug 6 dm."}}),
        q("m5-ci-area-de4", "m5-circle", 0,
          {"vi":"Tấm biển có dạng nửa hình tròn, đường kính 12 cm. Minh tính diện tích theo sơ đồ. Bài làm của Minh đúng chưa? Nếu chưa thì sai từ bước nào?","en":"A sign is a half circle with diameter 12 cm. Minh finds its area as shown. Is Minh’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 2","en":"It goes wrong at step 2"},
          [{"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Đường kính 12 cm thì từ tâm ra mép dài bao nhiêu?","en":"If the diameter is 12 cm, how far is it from the centre to the edge?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Tấm biển bằng mấy phần cả hình tròn? Con thử làm lại ô này.","en":"What part of a full circle is the sign? Try this box yourself."}},
            {"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con đặt hình vuông cạnh 6 cm vào trong một phần tư hình tròn lớn. Con ước lượng diện tích xem có hợp không.","en":"A square with 6 cm sides nearly covers a quarter of the full circle. Estimate the area. Does the answer fit?"}}],
          {"vi":"6 × 2 × 3,14 là chu vi. Diện tích cả hình tròn là 6 × 6 × 3,14 = 113,04 cm², nửa hình là 56,52 cm².","en":"6 × 2 × 3.14 gives the circumference. The full area is 6 × 6 × 3.14 = 113.04 cm², so half is 56.52 cm²."},
          {"loai":"day","o":[{"vi":"Bán kính: 12 : 2 = 6 cm","en":"Radius: 12 ÷ 2 = 6 cm"},{"vi":"Cả hình tròn: 6 × 2 × 3,14 = 37,68","en":"Full circle: 6 × 2 × 3.14 = 37.68"},{"vi":"Nửa hình: 37,68 : 2 = 18,84 cm²","en":"Half: 37.68 ÷ 2 = 18.84 cm²"}],"alt":{"vi":"Sơ đồ ba bước làm của Minh: Bán kính: 12 : 2 = 6 cm; tiếp theo Cả hình tròn: 6 × 2 × 3,14 = 37,68; tiếp theo Nửa hình: 37,68 : 2 = 18,84 cm².","en":"Three-step chain of Minh’s work: Radius: 12 ÷ 2 = 6 cm; then Full circle: 6 × 2 × 3.14 = 37.68; then Half: 37.68 ÷ 2 = 18.84 cm²."}}),
        q("m5-ci-area-tt3", "m5-circle", 3,
          {"vi":"Từ tờ giấy màu hình vuông, Hoa cắt ra hình tròn lớn nhất có thể. Số đo ghi trong bảng. Phần giấy bỏ đi rộng khoảng bao nhiêu?","en":"Hoa cuts the largest possible circle from a square sheet. The sizes are in the table. About how much paper is wasted?"},
          {"vi":"13,76 cm²","en":"13.76 cm²"},
          [{"vi":"50,24 cm²","en":"50.24 cm²","loi":{"vi":"Đây là phần Hoa cắt lấy. Đề hỏi phần nào của tờ giấy?","en":"This is the part Hoa keeps. Which part does the question ask about?"}},
            {"vi":"38,88 cm²","en":"38.88 cm²","loi":{"vi":"Con xem lại diện tích hình tròn: đã nhân bán kính với chính nó chưa?","en":"Check the circle’s area: did you multiply the radius by itself?"}},
            {"vi":"25,12 cm²","en":"25.12 cm²","loi":{"vi":"Số này là độ dài đường cắt quanh hình tròn. Đề hỏi độ dài hay diện tích?","en":"This is the length of the cut round the circle. Is the question about length or area?"}}],
          {"vi":"Hình tròn có đường kính 8 cm nên bán kính là 4 cm. Diện tích thừa là 8 × 8 − 4 × 4 × 3,14 = 64 − 50,24 = 13,76 cm².","en":"The circle has diameter 8 cm, so radius 4 cm. Leftover area: 8 × 8 − 4 × 4 × 3.14 = 64 − 50.24 = 13.76 cm²."},
          {"loai":"bang","cot":[{"vi":"Hình","en":"Shape"},{"vi":"Số đo","en":"Size"}],"hang":[[{"vi":"Giấy vuông","en":"Square sheet"},{"vi":"Cạnh 8 cm","en":"Side 8 cm"}],[{"vi":"Hình tròn cắt","en":"Cut circle"},{"vi":"Khít 4 cạnh","en":"Fits 4 sides"}]],"alt":{"vi":"Bảng ghi tờ giấy vuông cạnh 8 cm và hình tròn cắt ra chạm khít cả 4 cạnh tờ giấy.","en":"Table noting an 8 cm square sheet and a cut circle touching all 4 sides."}}),
        q("m5-ci-area-tt4", "m5-circle", 1,
          {"vi":"Tấm nhôm được khoét một lỗ tròn bán kính 4 cm, tức là bỏ đi 50,24 cm². Nếu thay lỗ ấy bằng bốn lỗ tròn bán kính 2 cm thì phần nhôm bỏ đi thế nào?","en":"A round hole with radius 4 cm is cut from a metal sheet, removing 50.24 cm². If four round holes with radius 2 cm are cut instead, how much metal is removed?"},
          {"vi":"Vẫn là 50,24 cm²","en":"Still 50.24 cm²"},
          [{"vi":"Giảm còn 12,56 cm²","en":"Less: 12.56 cm²","loi":{"vi":"Đây là một lỗ nhỏ. Có tất cả mấy lỗ?","en":"This is one small hole. How many are there?"}},
            {"vi":"Tăng thành 200,96 cm²","en":"More: 200.96 cm²","loi":{"vi":"Mỗi lỗ mới có to bằng lỗ cũ không?","en":"Is each new hole as big as the old one?"}},
            {"vi":"Tăng thành 100,48 cm²","en":"More: 100.48 cm²","loi":{"vi":"Bán kính còn một nửa thì diện tích mỗi lỗ còn mấy phần? Con tính 2 × 2 và 4 × 4 xem.","en":"If the radius is halved, what part of the area is left? Compare 2 × 2 with 4 × 4."}}],
          {"vi":"Một lỗ nhỏ: 2 × 2 × 3,14 = 12,56 cm². Bốn lỗ: 12,56 × 4 = 50,24 cm², bằng lỗ cũ.","en":"One small hole: 2 × 2 × 3.14 = 12.56 cm². Four holes: 12.56 × 4 = 50.24 cm², the same as the old hole."})
      ]
    },
    {
      id: "toan5-bm-the-tich-2", title: {"vi":"Toán 5 · Thể tích hình hộp (thêm)","en":"Maths 5 · Volume of boxes (more)"}, goal: GOAL,
      levels: [
        lv("m5-vo-count", "Tính thể tích", "Finding the volume"),
        lv("m5-vo-real", "Lít, dm³ và xếp thùng", "Litres, dm³ and packing")
      ],
      questions: [
        q("m5-vo-count-de3", "m5-volume", 1,
          {"vi":"Nam xếp các khối 1 cm³ thành sáu chồng sát nhau. Bảng ghi số khối của mỗi chồng, đúng theo chỗ đặt. Cần thêm bao nhiêu khối nữa để cả sáu chồng cao bằng chồng cao nhất?","en":"Nam puts 1 cm³ cubes in six stacks side by side. The table shows the cubes in each stack, in place. How many more cubes make all six as tall as the tallest?"},
          {"vi":"9 khối","en":"9 cubes"},
          [{"vi":"15 khối","en":"15 cubes","loi":{"vi":"Đây là số khối đã có sẵn. Đề hỏi số khối nào?","en":"These are the cubes already there. Which cubes does the question ask about?"}},
            {"vi":"24 khối","en":"24 cubes","loi":{"vi":"Đây là khi đã xếp xong cả sáu chồng. Bây giờ đã có khối nào chưa?","en":"This is the finished block. Are some cubes already there?"}},
            {"vi":"3 khối","en":"3 cubes","loi":{"vi":"Số này chỉ đủ cho một chồng. Còn những chồng nào thấp nữa?","en":"This is enough for one stack only. Which other stacks are short?"}}],
          {"vi":"Sáu chồng cao 4 khối thì cần 6 × 4 = 24 khối. Đã có 4 + 3 + 2 + 3 + 2 + 1 = 15 khối, thêm 24 − 15 = 9 khối.","en":"Six stacks of 4 need 6 × 4 = 24 cubes. There are 4 + 3 + 2 + 3 + 2 + 1 = 15, so add 24 − 15 = 9 cubes."},
          {"loai":"bang","cot":[{"vi":"Cột 1","en":"Col 1"},{"vi":"Cột 2","en":"Col 2"},{"vi":"Cột 3","en":"Col 3"}],"hang":[["4","3","2"],["3","2","1"]],"alt":{"vi":"Bảng 2 hàng 3 cột ghi số khối lập phương ở từng ô đáy: hàng trên 4, 3, 2; hàng dưới 3, 2, 1.","en":"A 2-by-3 table of cube stack heights: top row 4, 3, 2; bottom row 3, 2, 1."}}),
        q("m5-vo-count-de4", "m5-volume", 3,
          {"vi":"Bốn khối gỗ hình hộp chữ nhật có số đo như trong bảng. Hai khối nào có thể tích bằng nhau?","en":"Four wooden cuboids have the sizes in the table. Which two have the same volume?"},
          {"vi":"A và B","en":"A and B"},
          [{"vi":"A và C","en":"A and C","loi":{"vi":"Cộng ba số đo thì hai khối này bằng nhau. Nhưng thể tích có phải là cộng không?","en":"Adding the three sizes gives equal totals here. But is volume found by adding?"}},
            {"vi":"C và D","en":"C and D","loi":{"vi":"Hai khối này cao bằng nhau. Còn mặt đáy có rộng bằng nhau không?","en":"These two are equally tall. Are their bases the same size?"}},
            {"vi":"B và D","en":"B and D","loi":{"vi":"Con đếm khối 1 cm³ ở một lớp của mỗi khối, rồi xem có mấy lớp.","en":"Count the 1 cm³ cubes in one layer of each block, then see how many layers there are."}}],
          {"vi":"A: 7 × 4 × 2 = 56 cm³; B: 8 × 7 × 1 = 56 cm³; C: 6 × 5 × 2 = 60 cm³; D: 9 × 3 × 2 = 54 cm³. A và B bằng nhau.","en":"A: 7 × 4 × 2 = 56 cm³; B: 8 × 7 × 1 = 56 cm³; C: 6 × 5 × 2 = 60 cm³; D: 9 × 3 × 2 = 54 cm³. A and B are equal."},
          {"loai":"bang","cot":[{"vi":"Khối","en":"Block"},{"vi":"Dài","en":"Length"},{"vi":"Rộng","en":"Width"},{"vi":"Cao","en":"Height"}],"hang":[["A","7 cm","4 cm","2 cm"],["B","8 cm","7 cm","1 cm"],["C","6 cm","5 cm","2 cm"],["D","9 cm","3 cm","2 cm"]],"alt":{"vi":"Bảng kích thước 4 khối gỗ: A (7×4×2 cm), B (8×7×1 cm), C (6×5×2 cm), D (9×3×2 cm).","en":"Table of 4 blocks: A (7×4×2 cm), B (8×7×1 cm), C (6×5×2 cm), D (9×3×2 cm)."}}),
        q("m5-vo-count-tt3", "m5-volume", 0,
          {"vi":"Một bậc gỗ đồ chơi được ghép từ hai khối hình hộp chữ nhật, số đo ghi trong bảng. Cả bậc gỗ có thể tích bao nhiêu?","en":"A toy wooden step is made of two cuboids glued together. Their sizes are in the table. What is the volume of the whole step?"},
          {"vi":"66 cm³","en":"66 cm³"},
          [{"vi":"42 cm³","en":"42 cm³","loi":{"vi":"Con vẽ bậc gỗ ra. Còn phần gỗ nào chưa tính?","en":"Sketch the step. Is any wood not counted yet?"}},
            {"vi":"84 cm³","en":"84 cm³","loi":{"vi":"Con so chiều dài của hai khối. Hai tầng có dài bằng nhau không?","en":"Compare the lengths of the two blocks. Are both layers equally long?"}},
            {"vi":"24 cm³","en":"24 cm³","loi":{"vi":"Đây là một khối thôi. Bậc gỗ ghép từ mấy khối?","en":"This is just one block. How many blocks make the step?"}}],
          {"vi":"Khối dưới: 7 × 3 × 2 = 42 cm³. Khối trên: 4 × 3 × 2 = 24 cm³. Cả bậc gỗ: 42 + 24 = 66 cm³.","en":"Lower block: 7 × 3 × 2 = 42 cm³. Upper block: 4 × 3 × 2 = 24 cm³. Total: 42 + 24 = 66 cm³."},
          {"loai":"bang","cot":[{"vi":"Khối","en":"Block"},{"vi":"Dài","en":"Length"},{"vi":"Rộng","en":"Width"},{"vi":"Cao","en":"Height"}],"hang":[[{"vi":"Dưới","en":"Lower"},"7 cm","3 cm","2 cm"],[{"vi":"Trên","en":"Upper"},"4 cm","3 cm","2 cm"]],"alt":{"vi":"Bảng kích thước hai khối gỗ ghép: khối dưới 7 cm × 3 cm × 2 cm, khối trên 4 cm × 3 cm × 2 cm.","en":"Table of two joined wooden blocks: lower 7 cm × 3 cm × 2 cm, upper 4 cm × 3 cm × 2 cm."}}),
        q("m5-vo-count-tt4", "m5-volume", 2,
          {"vi":"Hộp quà dài 10 cm, rộng 4 cm, cao 3 cm có thể tích 120 cm³. Nếu làm hộp mới dài bằng một nửa, cao gấp đôi, rộng như cũ thì thể tích thế nào?","en":"A gift box is 10 cm long, 4 cm wide and 3 cm high, so its volume is 120 cm³. If a new box is half as long, twice as high and just as wide, what is its volume?"},
          {"vi":"Vẫn là 120 cm³","en":"Still 120 cm³"},
          [{"vi":"Tăng thành 240 cm³","en":"More: 240 cm³","loi":{"vi":"Chiều cao gấp đôi rồi, còn chiều dài thì sao?","en":"The height is doubled. What about the length?"}},
            {"vi":"Giảm còn 60 cm³","en":"Less: 60 cm³","loi":{"vi":"Chiều dài còn một nửa rồi, còn chiều cao thì sao?","en":"The length is halved. What about the height?"}},
            {"vi":"Giảm còn 118 cm³","en":"Less: 118 cm³","loi":{"vi":"Dài bớt 5 cm, cao thêm 3 cm. Có cộng trừ thẳng vào thể tích được không?","en":"5 cm less in length, 3 cm more in height. Can you add and subtract those from the volume?"}}],
          {"vi":"Hộp mới dài 5 cm, cao 6 cm: 5 × 4 × 6 = 120 cm³. Một nửa rồi gấp đôi thì trở về như cũ.","en":"The new box is 5 cm long and 6 cm high: 5 × 4 × 6 = 120 cm³. Halving and doubling cancel out."}),
        q("m5-vo-real-de3", "m5-volume", 2,
          {"vi":"Biểu đồ ghi lượng nước bốn bình chứa được khi đầy. Có 1 lít sữa, đổ hết vào một bình mà bình vẫn chưa đầy. Đó là bình nào?","en":"The bar chart shows how much four jugs hold when full. All of 1 litre of milk goes into one jug, and the jug is still not full. Which jug is it?"},
          {"vi":"Bình C","en":"Jug C"},
          [{"vi":"Bình D","en":"Jug D","loi":{"vi":"Đổ 1 lít vào bình này thì có còn chỗ trống không?","en":"With 1 litre in this jug, is there any space left?"}},
            {"vi":"Bình B","en":"Jug B","loi":{"vi":"1 lít bằng bao nhiêu xăng-ti-mét khối? Bình này chứa được chừng ấy không?","en":"How many cubic centimetres are in 1 litre? Can this jug hold that much?"}},
            {"vi":"Bình A","en":"Jug A","loi":{"vi":"Bình này nhỏ nhất. Con đổi 1 lít ra xăng-ti-mét khối rồi so xem.","en":"This is the smallest jug. Change 1 litre to cubic centimetres and compare."}}],
          {"vi":"1 lít = 1 dm³ = 1 000 cm³. Bình D vừa đầy, bình A và B không đủ chỗ. Chỉ bình C (1 200 cm³) còn chỗ trống.","en":"1 litre = 1 dm³ = 1 000 cm³. Jug D is just full; A and B are too small. Only jug C (1 200 cm³) has space left."},
          {"loai":"cot","donVi":{"vi":"cm³","en":"cm³"},"vach":200,"cot":[{"nhan":{"vi":"Bình A","en":"Jug A"},"so":600},{"nhan":{"vi":"Bình B","en":"Jug B"},"so":800},{"nhan":{"vi":"Bình C","en":"Jug C"},"so":1200},{"nhan":{"vi":"Bình D","en":"Jug D"},"so":1000}],"alt":{"vi":"Biểu đồ cột sức chứa của bốn bình: A 600 cm³, B 800 cm³, C 1 200 cm³, D 1 000 cm³.","en":"Bar chart of what four jugs hold: A 600 cm³, B 800 cm³, C 1 200 cm³, D 1 000 cm³."}}),
        q("m5-vo-real-de4", "m5-volume", 0,
          {"vi":"Bể nước bên trong dài 5 dm, rộng 4 dm, cao 6 dm, đang có nước sâu 3,5 dm. Lan tính số lít nước theo sơ đồ. Bài làm của Lan đúng chưa? Nếu chưa thì sai từ bước nào?","en":"A tank is 5 dm long, 4 dm wide and 6 dm high inside. The water is 3.5 dm deep. Lan finds the litres of water as shown. Is Lan’s work right? If not, which step goes wrong first?"},
          {"vi":"Đúng cả ba bước","en":"All three steps are right"},
          [{"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Đáy bể là hình chữ nhật có hai cạnh nào? Con nhân lại xem.","en":"Which two sides make the base? Multiply them again."}},
            {"vi":"Sai từ bước 2","en":"It goes wrong at step 2","loi":{"vi":"Cần tính cả cái bể hay chỉ phần nước? Con vẽ mực nước ra.","en":"Is it the whole tank or just the water? Draw the water level."}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"1 dm³ bằng mấy lít? Con đổi lại xem.","en":"How many litres is 1 dm³? Change it again."}}],
          {"vi":"Đáy 20 dm², nước sâu 3,5 dm nên có 20 × 3,5 = 70 dm³. Mỗi dm³ là 1 lít, vậy 70 lít. Chiều cao 6 dm của bể không cần dùng.","en":"The base is 20 dm² and the water is 3.5 dm deep, so 20 × 3.5 = 70 dm³. Each dm³ is 1 litre: 70 litres. The 6 dm height is not needed."},
          {"loai":"day","o":[{"vi":"Đáy bể: 5 × 4 = 20 dm²","en":"Base: 5 × 4 = 20 dm²"},{"vi":"Nước: 20 × 3,5 = 70 dm³","en":"Water: 20 × 3.5 = 70 dm³"},{"vi":"Vậy có 70 lít nước","en":"So 70 litres of water"}],"alt":{"vi":"Sơ đồ ba bước làm của Lan: Đáy bể: 5 × 4 = 20 dm²; tiếp theo Nước: 20 × 3,5 = 70 dm³; tiếp theo Vậy có 70 lít nước.","en":"Three-step chain of Lan’s work: Base: 5 × 4 = 20 dm²; then Water: 20 × 3.5 = 70 dm³; then So 70 litres of water."}}),
        q("m5-vo-real-tt3", "m5-volume", 3,
          {"vi":"Lòng thùng gỗ có số đo như trong bảng. Xếp các khối xốp hình lập phương cạnh 3 dm vào thùng, không cắt, không ép. Xếp được nhiều nhất bao nhiêu khối?","en":"The inside of a wooden crate has the sizes in the table. Foam cubes with 3 dm sides go in without cutting or squashing. What is the most that fit?"},
          {"vi":"12 khối","en":"12 cubes"},
          [{"vi":"15 khối","en":"15 cubes","loi":{"vi":"Chỗ còn thừa rộng 1 dm có đặt được khối nào không? Con đếm số khối theo từng chiều.","en":"Can a cube fit in a gap 1 dm wide? Count the cubes along each side."}},
            {"vi":"7 khối","en":"7 cubes","loi":{"vi":"Con vẽ một lớp ra đếm: 3 khối theo chiều dài, 2 khối theo chiều rộng. Lớp ấy có mấy khối?","en":"Draw one layer: 3 cubes along, 2 across. How many cubes are in that layer?"}},
            {"vi":"140 khối","en":"140 cubes","loi":{"vi":"Mỗi khối chiếm chỗ theo mấy chiều?","en":"In how many directions does each cube take up space?"}}],
          {"vi":"Theo chiều dài xếp được 3 khối (dư 1 dm), chiều rộng 2 khối (dư 1 dm), chiều cao 2 khối. Tổng cộng 3 × 2 × 2 = 12 khối.","en":"Along length: 3 cubes (1 dm left); width: 2 cubes (1 dm left); height: 2 cubes. Total: 3 × 2 × 2 = 12 cubes."},
          {"loai":"bang","cot":[{"vi":"Lòng thùng","en":"Inside crate"},{"vi":"Số đo","en":"Size"}],"hang":[[{"vi":"Chiều dài","en":"Length"},"10 dm"],[{"vi":"Chiều rộng","en":"Width"},"7 dm"],[{"vi":"Chiều cao","en":"Height"},"6 dm"]],"alt":{"vi":"Bảng kích thước lòng trong thùng gỗ: dài 10 dm, rộng 7 dm, cao 6 dm.","en":"Table of inside crate dimensions: length 10 dm, width 7 dm, height 6 dm."}}),
        q("m5-vo-real-tt4", "m5-volume", 1,
          {"vi":"Thùng nước hình hộp chữ nhật đang có nước, số đo ghi trong bảng. Nếu đổ thêm 15 lít mà nước không tràn thì nước sâu bao nhiêu?","en":"A box-shaped tank has some water in it. The sizes are in the table. If 15 litres more go in and nothing spills, how deep is the water?"},
          {"vi":"3,5 dm","en":"3.5 dm"},
          [{"vi":"1,5 dm","en":"1.5 dm","loi":{"vi":"Đây là phần nước dâng lên. Trong thùng đã có nước chưa?","en":"This is how much the water rises. Was the tank empty?"}},
            {"vi":"17 dm","en":"17 dm","loi":{"vi":"15 lít đổ vào thì trải ra khắp đáy thùng. Con xem mỗi lớp cao 1 dm chứa mấy lít.","en":"The 15 litres spread over the whole base. How many litres are in a layer 1 dm high?"}},
            {"vi":"5,75 dm","en":"5.75 dm","loi":{"vi":"Con xem lại diện tích đáy: đã dùng cả chiều dài và chiều rộng chưa?","en":"Check the area of the base: did you use both the length and the width?"}}],
          {"vi":"Đáy rộng 4 × 2,5 = 10 dm², nên mỗi lớp nước cao 1 dm là 10 lít. Thêm 15 lít thì dâng 15 : 10 = 1,5 dm. Nước sâu 2 + 1,5 = 3,5 dm.","en":"The base is 4 × 2.5 = 10 dm², so each 1 dm of depth is 10 litres. 15 litres raise the water by 15 ÷ 10 = 1.5 dm. It is now 2 + 1.5 = 3.5 dm deep."},
          {"loai":"bang","cot":[{"vi":"Số đo","en":"Size"},{"vi":"Bằng","en":"Value"}],"hang":[[{"vi":"Đáy dài","en":"Base length"},"4 dm"],[{"vi":"Đáy rộng","en":"Base width"},{"vi":"2,5 dm","en":"2.5 dm"}],[{"vi":"Nước đang sâu","en":"Water depth"},"2 dm"]],"alt":{"vi":"Bảng số đo thùng nước: đáy dài 4 dm, rộng 2,5 dm; nước đang sâu 2 dm.","en":"Table of tank sizes: base 4 dm long and 2.5 dm wide; the water is 2 dm deep."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi8Drills };
})(typeof window === 'undefined' ? globalThis : window);

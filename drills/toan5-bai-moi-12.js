/* Bộ luyện Toán 5 cho các bài mới, phần 12: 2 kĩ năng, mỗi kĩ năng 4 câu thêm (de3, de4 hiểu và dùng; tt3, tt4 đời thực, đổi một điều), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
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

  KL.toan5BaiMoi12Drills = [
    {
      id: "toan5-bm-goi-hop-2", title: {"vi":"Toán 5 · Gói hộp quà (thêm)","en":"Maths 5 · Wrapping a box (more)"}, goal: GOAL,
      levels: [
        lv("m5-bs-net", "Đếm mặt, hình trải phẳng", "Faces and nets"),
        lv("m5-bs-area", "Tính diện tích các mặt", "Surface area")
      ],
      questions: [
        q("m5-bs-net-de3", "m5-box-surface", 1,
          {"vi":"Ba mặt gặp nhau ở một góc của hộp kín hình hộp chữ nhật có diện tích như trong bảng. Ba mặt còn lại của hộp có tổng diện tích bao nhiêu?","en":"Three faces meet at one corner of a closed cuboid box. The table shows their areas. What is the total area of the other three faces?"},
          {"vi":"54 cm²","en":"54 cm²"},
          [{"vi":"108 cm²","en":"108 cm²","loi":{"vi":"Đây là cả 6 mặt. Đề hỏi mấy mặt?","en":"This is all 6 faces. How many does the question ask about?"}},
            {"vi":"72 cm²","en":"72 cm²","loi":{"vi":"Cách này coi ba mặt còn lại đều bằng mặt đáy. Mặt đối diện với mặt trước rộng bao nhiêu?","en":"This takes all three as equal to the bottom. How big is the face opposite the front?"}},
            {"vi":"42 cm²","en":"42 cm²","loi":{"vi":"Mới có hai mặt được cộng. Còn mặt nào nữa?","en":"Only two faces are added. Which one is missing?"}}],
          {"vi":"Mỗi mặt còn lại nằm đối diện và bằng một mặt trong bảng. Tổng là 24 + 18 + 12 = 54 cm².","en":"Each of the other faces is opposite one in the table and equal to it. The total is 24 + 18 + 12 = 54 cm²."},
          {"loai":"bang","cot":[{"vi":"Mặt hộp","en":"Box face"},{"vi":"Diện tích","en":"Area"}],"hang":[[{"vi":"Mặt đáy","en":"Bottom"},"24 cm²"],[{"vi":"Mặt trước","en":"Front"},"18 cm²"],[{"vi":"Mặt bên","en":"Side"},"12 cm²"]],"alt":{"vi":"Bảng diện tích ba mặt của hộp: Mặt đáy 24 cm², Mặt trước 18 cm², Mặt bên 12 cm².","en":"Table of three box face areas: Bottom 24 cm², Front 18 cm², Side 12 cm²."}}),
        q("m5-bs-net-de4", "m5-box-surface", 3,
          {"vi":"Các đồ vật trong bảng đều có dạng hình hộp chữ nhật. Dán giấy màu kín mặt ngoài thì hai vật nào cùng phải dán đúng 5 mặt?","en":"All the objects in the table are cuboids. To cover the outside with coloured paper, which two objects both need exactly 5 faces covered?"},
          {"vi":"Vật A và vật D","en":"Objects A and D"},
          [{"vi":"Vật A và vật B","en":"Objects A and B","loi":{"vi":"Vật B hở cả hai đầu. Nó còn lại mấy mặt?","en":"Object B is open at both ends. How many faces are left?"}},
            {"vi":"Vật B và vật C","en":"Objects B and C","loi":{"vi":"Con đếm riêng từng vật. Hai vật này có cùng số mặt không?","en":"Count each object by itself. Do these two have the same number of faces?"}},
            {"vi":"Vật C và vật D","en":"Objects C and D","loi":{"vi":"Vật C đóng kín thì có mấy mặt?","en":"Object C is fully closed. How many faces does it have?"}}],
          {"vi":"Khay không nắp và thùng rác không nắp đều có 4 mặt bên và 1 đáy, tức là 5 mặt. Ống hở hai đầu có 4 mặt, hộp kín có 6 mặt.","en":"The open tray and the open bin each have 4 side faces and 1 base, which makes 5. The tube has 4 faces and the closed box has 6."},
          {"loai":"bang","cot":[{"vi":"Đồ vật","en":"Object"},{"vi":"Đặc điểm","en":"What it is like"}],"hang":[[{"vi":"Vật A","en":"Object A"},{"vi":"Khay không nắp","en":"Tray with no lid"}],[{"vi":"Vật B","en":"Object B"},{"vi":"Ống hở hai đầu","en":"Tube, open ends"}],[{"vi":"Vật C","en":"Object C"},{"vi":"Hộp đóng kín","en":"Closed box"}],[{"vi":"Vật D","en":"Object D"},{"vi":"Thùng rác không nắp","en":"Bin with no lid"}]],"alt":{"vi":"Bảng bốn vật: A là khay không nắp; B là ống hở hai đầu; C là hộp đóng kín; D là thùng rác không nắp.","en":"Table of four objects: A, tray with no lid; B, tube with open ends; C, closed box; D, bin with no lid."}}),
        q("m5-bs-net-tt3", "m5-box-surface", 0,
          {"vi":"Bác thợ mộc dán hai khối gỗ lập phương bằng nhau, một mặt áp khít một mặt, rồi mới sơn bên ngoài. So với sơn hai khối để rời, bác sơn ít đi mấy mặt vuông?","en":"A carpenter glues two equal wooden cubes together, face to face, and then paints the outside. Compared with painting two separate cubes, how many fewer square faces are painted?"},
          {"vi":"2 mặt","en":"2 faces"},
          [{"vi":"1 mặt","en":"1 face","loi":{"vi":"Chỗ dán có mặt của khối bên trái. Còn mặt của khối bên phải thì sao?","en":"At the join there is a face of the left cube. What about the right cube?"}},
            {"vi":"4 mặt","en":"4 faces","loi":{"vi":"Con áp hai viên xúc xắc vào nhau. Các mặt xung quanh có bị che không?","en":"Push two dice together. Are the faces around the sides hidden?"}},
            {"vi":"0 mặt","en":"0 faces","loi":{"vi":"Con áp hai viên xúc xắc vào nhau rồi tìm xem có mặt nào không sơn tới được.","en":"Push two dice together. Are there any faces the brush cannot reach?"}}],
          {"vi":"Hai khối rời có 6 × 2 = 12 mặt. Dán lại thì mỗi khối bị che 1 mặt, còn 10 mặt phải sơn, ít đi 2 mặt.","en":"Two separate cubes have 6 × 2 = 12 faces. When glued, 1 face of each is hidden, so 10 are painted: 2 fewer."}),
        q("m5-bs-net-tt4", "m5-box-surface", 2,
          {"vi":"Một hộp kín dài 8 cm, rộng 5 cm, cao 3 cm không có mặt nào hình vuông. Nếu làm lại hộp cho cao 5 cm, còn dài và rộng như cũ, thì hộp có mấy mặt hình vuông?","en":"A closed box is 8 cm long, 5 cm wide and 3 cm high. None of its faces is a square. If it is made 5 cm high instead, with the same length and width, how many faces are squares?"},
          {"vi":"2 mặt","en":"2 faces"},
          [{"vi":"1 mặt","en":"1 face","loi":{"vi":"Mặt vuông này có mặt đối diện. Mặt ấy to thế nào?","en":"This square face has an opposite face. How big is that one?"}},
            {"vi":"4 mặt","en":"4 faces","loi":{"vi":"Hộp có 4 mặt bằng nhau thật. Con ghi cỡ của chúng xem có vuông không.","en":"Four faces are indeed equal. Write down their size: are they squares?"}},
            {"vi":"6 mặt","en":"6 faces","loi":{"vi":"Muốn cả 6 mặt vuông thì dài, rộng, cao phải thế nào?","en":"For all 6 to be squares, what must be true of the length, width and height?"}}],
          {"vi":"Hai mặt ở hai đầu cỡ 5 cm × 5 cm là hình vuông. Bốn mặt kia cỡ 8 cm × 5 cm nên không vuông.","en":"The two end faces are 5 cm × 5 cm, so they are squares. The other four are 8 cm × 5 cm, so they are not."}),
        q("m5-bs-area-de3", "m5-box-surface", 2,
          {"vi":"Bảng ghi số đo của một thùng giấy hình hộp chữ nhật. Thùng cao bao nhiêu đề-xi-mét?","en":"The table gives measurements of a cuboid cardboard box. How many decimetres high is it?"},
          {"vi":"4 dm","en":"4 dm"},
          [{"vi":"8 dm","en":"8 dm","loi":{"vi":"Cách này lấy 104 chia cho tổng của chiều dài và chiều rộng. Bốn mặt bên trải ra thì dài bao nhiêu?","en":"This divides 104 by the length plus the width. When the four sides are laid flat, how long is the strip?"}},
            {"vi":"2,6 dm","en":"2.6 dm","loi":{"vi":"Cách này lấy 104 chia cho diện tích đáy. Diện tích xung quanh tính từ diện tích đáy hay chu vi đáy?","en":"This divides 104 by the area of the base. Does the side area come from the base’s area or its perimeter?"}},
            {"vi":"78 dm","en":"78 dm","loi":{"vi":"Cách này lấy 104 trừ chu vi đáy. Diện tích xung quanh là chu vi đáy cộng hay nhân với chiều cao?","en":"This takes the perimeter away from 104. Is the side area the perimeter plus the height, or times the height?"}}],
          {"vi":"Chu vi đáy là (8 + 5) × 2 = 26 dm. Diện tích xung quanh bằng chu vi đáy nhân chiều cao, nên chiều cao là 104 : 26 = 4 dm.","en":"The base perimeter is (8 + 5) × 2 = 26 dm. The side area is the perimeter times the height, so the height is 104 ÷ 26 = 4 dm."},
          {"loai":"bang","cot":[{"vi":"Số đo","en":"Measurement"},{"vi":"Giá trị","en":"Value"}],"hang":[[{"vi":"Chiều dài","en":"Length"},"8 dm"],[{"vi":"Chiều rộng","en":"Width"},"5 dm"],[{"vi":"Diện tích xung quanh","en":"Side area"},"104 dm²"]],"alt":{"vi":"Bảng số đo thùng giấy: chiều dài 8 dm, chiều rộng 5 dm, diện tích xung quanh 104 dm².","en":"Table for the box: length 8 dm, width 5 dm, side area 104 dm²."}}),
        q("m5-bs-area-de4", "m5-box-surface", 0,
          {"vi":"Hộp bìa có nắp dài 5 dm, rộng 3 dm, cao 2 dm. Nam tính diện tích toàn phần của hộp như trong sơ đồ. Bài làm của Nam đúng chưa? Nếu chưa thì sai từ bước nào?","en":"A cardboard box with a lid is 5 dm long, 3 dm wide and 2 dm high. Nam works out its total surface area as shown. Is Nam’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 2","en":"It goes wrong at step 2"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con đếm xem bài của Nam đã tính tới đủ 6 mặt chưa.","en":"Count the faces in Nam’s work. Are all 6 there?"}},
            {"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Chu vi đáy là 16 dm. Con nhân với chiều cao xem có khớp không.","en":"The base perimeter is 16 dm. Multiply by the height: does it match?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Cộng xung quanh với hai đáy là đúng cách. Vậy một trong hai số đem cộng sai từ đâu?","en":"Adding the sides and the two bases is the right way. So where did one of the numbers go wrong?"}}],
          {"vi":"5 × 3 = 15 dm² mới là một đáy. Hai đáy là 15 × 2 = 30 dm², nên toàn phần là 32 + 30 = 62 dm².","en":"5 × 3 = 15 dm² is only one base. Two bases are 15 × 2 = 30 dm², so the total is 32 + 30 = 62 dm²."},
          {"loai":"day","o":[{"vi":"Xung quanh: 16 × 2 = 32","en":"Sides: 16 × 2 = 32"},{"vi":"Hai đáy: 5 × 3 = 15","en":"Two bases: 5 × 3 = 15"},{"vi":"Toàn phần: 32 + 15 = 47","en":"Total: 32 + 15 = 47"}],"alt":{"vi":"Sơ đồ ba bước làm của Nam: Xung quanh: 16 × 2 = 32; tiếp theo Hai đáy: 5 × 3 = 15; tiếp theo Toàn phần: 32 + 15 = 47.","en":"Three-step chain of Nam’s work: Sides: 16 × 2 = 32; then Two bases: 5 × 3 = 15; then Total: 32 + 15 = 47."}}),
        q("m5-bs-area-tt3", "m5-box-surface", 3,
          {"vi":"Cô bán hàng dán một băng giấy vòng quanh 4 mặt bên của hộp quà trong bảng. Băng giấy cao bằng nửa hộp, hai đầu vừa khít nhau. Băng giấy rộng bao nhiêu xăng-ti-mét vuông?","en":"A shopkeeper sticks a paper band around the 4 side faces of the gift box in the table. The band is half as high as the box, and its ends just meet. What is the area of the band?"},
          {"vi":"350 cm²","en":"350 cm²"},
          [{"vi":"700 cm²","en":"700 cm²","loi":{"vi":"Băng này che kín cả 4 mặt bên. Băng của cô cao bao nhiêu?","en":"This band covers the side faces completely. How high is the real band?"}},
            {"vi":"175 cm²","en":"175 cm²","loi":{"vi":"Cách này mới đi qua hai mặt bên. Băng giấy vòng qua mấy mặt?","en":"This goes across only two side faces. How many does the band go around?"}},
            {"vi":"170 cm²","en":"170 cm²","loi":{"vi":"Con xem đơn vị của chiều dài và chiều rộng có giống nhau không.","en":"Check: are the length and the width in the same unit?"}}],
          {"vi":"2 dm = 20 cm. Băng giấy dài bằng chu vi đáy: (20 + 15) × 2 = 70 cm, và cao 10 : 2 = 5 cm. Diện tích là 70 × 5 = 350 cm².","en":"2 dm = 20 cm. The band is as long as the base perimeter, (20 + 15) × 2 = 70 cm, and 10 ÷ 2 = 5 cm high. Its area is 70 × 5 = 350 cm²."},
          {"loai":"bang","cot":[{"vi":"Số đo hộp","en":"Box"},{"vi":"Giá trị","en":"Value"}],"hang":[[{"vi":"Chiều dài","en":"Length"},"2 dm"],[{"vi":"Chiều rộng","en":"Width"},"15 cm"],[{"vi":"Chiều cao","en":"Height"},"10 cm"]],"alt":{"vi":"Bảng số đo hộp quà: dài 2 dm, rộng 15 cm, cao 10 cm.","en":"Table for the gift box: length 2 dm, width 15 cm, height 10 cm."}}),
        q("m5-bs-area-tt4", "m5-box-surface", 1,
          {"vi":"Hộp kín dài 6 cm, rộng 4 cm, cao 3 cm có diện tích xung quanh 60 cm² và toàn phần 108 cm². Nếu dựng hộp đứng lên mặt 4 cm × 3 cm thì hai diện tích ấy thế nào?","en":"A closed box 6 cm long, 4 cm wide and 3 cm high has a side area of 60 cm² and a total surface area of 108 cm². If it stands on its 4 cm × 3 cm face, what happens to these two areas?"},
          {"vi":"Xung quanh tăng, toàn phần giữ nguyên","en":"Side area grows, total stays the same"},
          [{"vi":"Cả hai diện tích đều giữ nguyên như cũ","en":"Both areas stay just the same","loi":{"vi":"Mặt đáy bây giờ là mặt nào? Con tính lại chu vi đáy và chiều cao xem.","en":"Which face is the base now? Work out the new perimeter and height."}},
            {"vi":"Cả hai diện tích đều tăng thêm","en":"Both areas grow","loi":{"vi":"Dựng hộp lên thì hộp có thêm mặt nào không?","en":"Does the box get any new faces when you stand it up?"}},
            {"vi":"Xung quanh giữ nguyên, toàn phần tăng","en":"Side area stays the same, total grows","loi":{"vi":"Toàn phần là cả 6 mặt. Xoay hộp có làm mặt nào to ra không?","en":"The total is all 6 faces. Does turning the box make any face bigger?"}}],
          {"vi":"Đáy mới có chu vi (4 + 3) × 2 = 14 cm, hộp cao 6 cm nên xung quanh là 14 × 6 = 84 cm². Sáu mặt vẫn như cũ nên toàn phần vẫn 108 cm².","en":"The new base has a perimeter of (4 + 3) × 2 = 14 cm and the box is 6 cm high, so the side area is 14 × 6 = 84 cm². The six faces are the same, so the total is still 108 cm²."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi12Drills };
})(typeof window === 'undefined' ? globalThis : window);

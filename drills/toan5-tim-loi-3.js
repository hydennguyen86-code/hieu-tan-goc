/* Bộ luyện Toán 5 tìm chỗ nhầm và đổi một dữ kiện, phần 3: 8 kĩ năng, mỗi kĩ năng 4 câu (tt5, tt7: bài làm của bạn đúng chưa, nhầm ở đâu; tt6, tt8: đổi một điều thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan5-tim-loi-3.test.js.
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
    'day': function (h) {
      var s = '', y = 14;
      h.o.forEach(function (c, i) {
        var m = rows(c, 32), H = 20 + m * 23;
        if (i) { s += ln(200, y, 200, y + 14, INK, 3) + poly([[193, y + 12], [207, y + 12], [200, y + 22]], INK); y += 24; }
        s += box(20, y, 360, H, '#f0f9ff', '#0369a1', 10, ' data-part="step"') + label(200, y + 28, c, 32); y += H;
      });
      return [y + 14, s];
    },
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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
    var x = { id: id, type: 'mcq', kind: /-tt[57]$/.test(id) ? 'find-error' : 'what-if', level: id.replace(/-tt\d+$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Con xem bạn làm đúng chưa, rồi nghĩ xem đổi một điều thì kết quả đổi thế nào.', en: 'Check if a friend’s work is right, then think about what happens when one thing changes.' };

  KL.toan5TimLoi3Drills = [
    {
      id: "toan5-tl-mat-hop", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: các mặt của hình hộp","en":"Maths 5 · Spot the slip, try a change: the faces of a box"}, goal: GOAL,
      levels: [
        lv("m5-bs-net", "Đếm mặt và hình trải phẳng", "Faces and nets"),
        lv("m5-bs-area", "Diện tích xung quanh, toàn phần", "Surface area")
      ],
      questions: [
        q("m5-bs-net-tt5", "m5-box-surface", 0,
          {"vi":"Hộp đèn hình lập phương cạnh 6 cm chỉ dán giấy màu quanh bốn mặt bên. Minh tính giấy cần dán như sơ đồ. Minh làm đúng hết chưa, hay sai ở đâu?","en":"A cube lamp box with 6 cm edges has coloured paper only on its four side faces. Minh works out the paper needed as the chart shows. Is it all correct, or where does Minh go wrong?"},
          {"vi":"Sai bước 1, vì chỉ dán bốn mặt bên","en":"Wrong at step 1, because only four side faces are covered"},
          [{"vi":"Sai bước 2, vì mỗi mặt phải là 6 × 4 = 24 cm²","en":"Wrong at step 2, because each face should be 6 × 4 = 24 cm²","loi":{"vi":"6 × 4 cho biết độ dài đi quanh một mặt hay phần giấy phủ kín mặt ấy?","en":"Does 6 × 4 give the distance around a face, or the paper that covers it?"}},
            {"vi":"Sai bước 3, vì phải nhân với 12 vì có 12 cạnh","en":"Wrong at step 3, because it should be times 12, as there are 12 edges","loi":{"vi":"Giấy dán lên mặt hay dán lên cạnh?","en":"Does the paper go on faces or on edges?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con cầm một cái hộp, đặt tay lên từng mặt được dán. Có mấy mặt?","en":"Hold a box and touch each face that gets paper. How many are there?"}}],
          {"vi":"Chỉ dán bốn mặt bên nên cần 36 × 4 = 144 cm². Hai đáy để hở, không tính.","en":"Only four side faces are covered, so 36 × 4 = 144 cm² is needed. The two bases stay bare and do not count."},
          {"loai":"day","o":[{"vi":"Có 6 mặt cần dán","en":"There are 6 faces to cover"},{"vi":"Mỗi mặt: 6 × 6 = 36 cm²","en":"Each face: 6 × 6 = 36 cm²"},{"vi":"36 × 6 = 216 cm²","en":"36 × 6 = 216 cm²"}],"alt":{"vi":"Dãy 3 bước: Có 6 mặt cần dán; Mỗi mặt: 6 × 6 = 36 cm²; 36 × 6 = 216 cm².","en":"Three steps: There are 6 faces to cover; Each face: 6 × 6 = 36 cm²; 36 × 6 = 216 cm²."}}),
        q("m5-bs-net-tt6", "m5-box-surface", 1,
          {"vi":"Hai hộp bánh kín y hệt nhau có đáy như hình, mỗi ô rộng 1 dm². Nếu xếp chồng khít hai hộp rồi gói chung thì bớt được bao nhiêu giấy so với gói riêng?","en":"Two identical closed cake boxes have the base shown, where each square is 1 dm². If they are stacked exactly and wrapped together, how much less paper is needed than wrapping them one by one?"},
          {"vi":"24 dm²","en":"24 dm²"},
          [{"vi":"12 dm²","en":"12 dm²","loi":{"vi":"Chỗ hai hộp chạm nhau có mặt của hộp trên, còn mặt của hộp dưới thì sao?","en":"Where the boxes touch there is a face of the top box. What about the bottom box?"}},
            {"vi":"14 dm²","en":"14 dm²","loi":{"vi":"14 dm là độ dài quanh đáy. Phần giấy bớt đi đo bằng gì?","en":"14 dm is the distance around the base. How do you measure the paper saved?"}},
            {"vi":"48 dm²","en":"48 dm²","loi":{"vi":"Số này tính cả nắp trên cùng và đáy dưới cùng. Hai mặt ấy có bị che không?","en":"This also counts the very top and the very bottom. Are those faces hidden?"}}],
          {"vi":"Mỗi đáy rộng 4 × 3 = 12 dm². Khi chồng khít, nắp hộp dưới và đáy hộp trên đều bị che, nên bớt 12 × 2 = 24 dm².","en":"Each base is 4 × 3 = 12 dm². When stacked, the top of the lower box and the bottom of the upper one are both hidden, so 12 × 2 = 24 dm² is saved."},
          {"loai":"luoi","dong":["####","####","####"],"alt":{"vi":"Lưới ô vuông: đáy hộp gồm 3 hàng, mỗi hàng 4 ô.","en":"Square grid: the base is 3 rows of 4 squares."}}),
        q("m5-bs-net-tt7", "m5-box-surface", 2,
          {"vi":"Hoa xem hình bên có gấp thành hộp lập phương kín được không. Bước 1: có đủ 6 ô xanh. Bước 2: cột 4 ô gấp thành bốn mặt vòng quanh. Bước 3: hai ô hai bên đậy hai đầu. Theo con, bài của Hoa thế nào?","en":"Hoa checks if the shape folds into a closed cube. Step 1: there are 6 green squares. Step 2: the column of 4 folds into four faces around. Step 3: the two side squares cover the two ends. What do you think of Hoa’s work?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì hình lập phương cần 8 ô","en":"Wrong at step 1, because a cube needs 8 squares","loi":{"vi":"8 là số đỉnh hay số mặt của hình lập phương?","en":"Is 8 the number of corners or of faces of a cube?"}},
            {"vi":"Sai bước 2, vì cột 4 ô gấp lại sẽ thừa một ô","en":"Wrong at step 2, because one square is left over when the column folds","loi":{"vi":"Con đi một vòng quanh hộp, không tính hai đầu. Gặp mấy mặt?","en":"Go once around a box, not counting the ends. How many faces do you meet?"}},
            {"vi":"Sai bước 3, vì hai ô hai bên sẽ chồng lên nhau","en":"Wrong at step 3, because the two side squares will overlap","loi":{"vi":"Một ô nằm bên trái cột, một ô nằm bên phải. Gấp lên thì chúng tới cùng một đầu không?","en":"One square is left of the column and one is right. Do they fold to the same end?"}}],
          {"vi":"Cột 4 ô quấn thành bốn mặt vòng quanh. Hai ô ở hai bên cột gấp về hai đầu khác nhau nên đậy vừa kín hộp.","en":"The column of 4 wraps around as four faces. The squares on either side fold to opposite ends, so they close the box exactly."},
          {"loai":"luoi","dong":["###",".#.",".#.",".#."],"alt":{"vi":"Hình gồm 6 ô vuông: hàng đầu 3 ô, rồi 3 ô nối xuống dưới ô giữa.","en":"A shape of 6 squares: 3 in the top row, then 3 more going down from the middle one."}}),
        q("m5-bs-net-tt8", "m5-box-surface", 3,
          {"vi":"Ba khối gỗ lập phương bằng nhau dán thành một hàng, mặt áp khít mặt, rồi mới sơn bên ngoài. Nếu dán thêm một khối nữa vào cuối hàng thì phải sơn thêm mấy mặt vuông?","en":"Three equal wooden cubes are glued in a row, face to face, and then painted outside. If one more cube is glued to the end of the row, how many more square faces must be painted?"},
          {"vi":"4 mặt","en":"4 faces"},
          [{"vi":"6 mặt","en":"6 faces","loi":{"vi":"Khối mới có 6 mặt, nhưng mặt nào cũng sơn được không?","en":"The new cube has 6 faces, but can every one of them be painted?"}},
            {"vi":"5 mặt","en":"5 faces","loi":{"vi":"Khối mới lộ ra 5 mặt. Còn mặt cuối hàng lúc trước thì sao?","en":"The new cube shows 5 faces. What about the old end face of the row?"}},
            {"vi":"3 mặt","en":"3 faces","loi":{"vi":"Con xếp thử bốn hộp nhỏ thành hàng rồi đếm mặt ngoài, trước và sau.","en":"Line up four small boxes and count the outside faces, before and after."}}],
          {"vi":"Ba khối có 14 mặt ngoài, bốn khối có 18 mặt ngoài. Khối mới thêm 5 mặt nhưng che mất 1 mặt cũ, nên thêm 4 mặt.","en":"Three cubes show 14 faces and four show 18. The new cube adds 5 faces but hides 1 old one, so there are 4 more."}),
        q("m5-bs-area-tt5", "m5-box-surface", 1,
          {"vi":"Hộp quà kín dài 7 cm, rộng 4 cm, cao 3 cm. Nam tính diện tích toàn phần như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"A closed gift box is 7 cm long, 4 cm wide and 3 cm high. Nam works out its total surface area as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 2, vì phải lấy chu vi đáy nhân chiều cao","en":"Wrong at step 2, because it should be the base perimeter times the height"},
          [{"vi":"Sai bước 1, vì đáy phải là (7 + 4) × 2 = 22","en":"Wrong at step 1, because the base should be (7 + 4) × 2 = 22","loi":{"vi":"Muốn biết giấy phủ kín đáy, ta cần diện tích hay chu vi của đáy?","en":"To cover the base with paper, do we need its area or its perimeter?"}},
            {"vi":"Sai bước 3, vì hộp kín chỉ cộng thêm một đáy","en":"Wrong at step 3, because a closed box adds only one base","loi":{"vi":"Hộp kín có nắp và có đáy. Hai mặt ấy có bằng nhau không?","en":"A closed box has a top and a bottom. Are they equal?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con trải bốn mặt bên thành một dải dài. Dải ấy dài bao nhiêu, cao bao nhiêu?","en":"Unroll the four side faces into one long strip. How long and how high is it?"}}],
          {"vi":"Bốn mặt bên trải ra thành dải dài (7 + 4) × 2 = 22 cm, cao 3 cm: 66 cm². Toàn phần: 66 + 28 × 2 = 122 cm². Còn 28 × 3 = 84 là thể tích.","en":"The four side faces unroll into a strip (7 + 4) × 2 = 22 cm long and 3 cm high: 66 cm². Total: 66 + 28 × 2 = 122 cm². But 28 × 3 = 84 is the volume."},
          {"loai":"day","o":[{"vi":"Một đáy: 7 × 4 = 28 cm²","en":"One base: 7 × 4 = 28 cm²"},{"vi":"Bốn mặt bên: 28 × 3 = 84 cm²","en":"Four sides: 28 × 3 = 84 cm²"},{"vi":"84 + 28 × 2 = 140 cm²","en":"84 + 28 × 2 = 140 cm²"}],"alt":{"vi":"Dãy 3 bước: Một đáy: 7 × 4 = 28 cm²; Bốn mặt bên: 28 × 3 = 84 cm²; 84 + 28 × 2 = 140 cm².","en":"Three steps: One base: 7 × 4 = 28 cm²; Four sides: 28 × 3 = 84 cm²; 84 + 28 × 2 = 140 cm²."}}),
        q("m5-bs-area-tt6", "m5-box-surface", 2,
          {"vi":"Hai hộp lập phương kín có cạnh ghi trong bảng. Diện tích toàn phần của hộp mới gấp mấy lần hộp cũ?","en":"The table shows the edges of two closed cube boxes. How many times as big is the total surface area of the new box?"},
          {"vi":"9 lần","en":"9 times"},
          [{"vi":"3 lần","en":"3 times","loi":{"vi":"Mỗi mặt có cả chiều dài và chiều rộng. Con vẽ một mặt cũ và một mặt mới rồi so.","en":"Each face has a length and a width. Draw an old face and a new one, then compare."}},
            {"vi":"6 lần","en":"6 times","loi":{"vi":"6 là số mặt. Hai hộp có số mặt khác nhau không?","en":"6 is the number of faces. Do the two boxes have different numbers of faces?"}},
            {"vi":"27 lần","en":"27 times","loi":{"vi":"Số này nhân cả ba chiều. Diện tích một mặt nhân mấy chiều?","en":"This multiplies three directions. How many do you multiply for the area of a face?"}}],
          {"vi":"Mỗi mặt cũ 3 × 3 = 9 cm², mỗi mặt mới 9 × 9 = 81 cm², gấp 9 lần. Hộp nào cũng có 6 mặt nên cả hộp gấp 9 lần: 54 cm² thành 486 cm².","en":"Each old face is 3 × 3 = 9 cm² and each new one is 9 × 9 = 81 cm², 9 times as big. Both have 6 faces, so the whole box is 9 times too: 54 cm² becomes 486 cm²."},
          {"loai":"bang","cot":[{"vi":"Hộp","en":"Box"},{"vi":"Cạnh","en":"Edge"}],"hang":[[{"vi":"Hộp cũ","en":"Old box"},"3 cm"],[{"vi":"Hộp mới","en":"New box"},"9 cm"]],"alt":{"vi":"Bảng. Hộp: Hộp cũ, Cạnh: 3 cm; Hộp: Hộp mới, Cạnh: 9 cm.","en":"Table. Box: Old box, Edge: 3 cm; Box: New box, Edge: 9 cm."}}),
        q("m5-bs-area-tt7", "m5-box-surface", 3,
          {"vi":"Hộp A có đáy vuông cạnh 4 cm. Hộp B có đáy dài 8 cm, rộng 2 cm. Cả hai đều kín và cao 4 cm. Lan so sánh như sơ đồ. Nhận xét nào về bài của Lan là đúng?","en":"Box A has a square base with 4 cm sides. Box B has a base 8 cm by 2 cm. Both are closed and 4 cm high. Lan compares them as the chart shows. Which comment on Lan’s work is right?"},
          {"vi":"Sai bước 3, vì chu vi đáy khác nhau nên mặt bên khác nhau","en":"Wrong at step 3, because different base perimeters give different sides"},
          [{"vi":"Sai bước 1, vì đáy A phải là 4 × 4 × 4 = 64","en":"Wrong at step 1, because base A should be 4 × 4 × 4 = 64","loi":{"vi":"Đáy là một hình vuông phẳng. Nhân mấy cạnh thì được diện tích?","en":"The base is a flat square. How many sides do you multiply for its area?"}},
            {"vi":"Sai bước 2, vì hộp B dài hơn nên phải cao hơn","en":"Wrong at step 2, because box B is longer, so it must be higher","loi":{"vi":"Đề bài cho hai hộp cao bao nhiêu?","en":"What height does the question give for both boxes?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con tính riêng bốn mặt bên của từng hộp rồi so.","en":"Work out the four side faces of each box on their own, then compare."}}],
          {"vi":"Bốn mặt bên của A: 16 × 4 = 64 cm²; của B: 20 × 4 = 80 cm². Toàn phần của A là 96 cm², của B là 112 cm². Đáy rộng bằng nhau chưa chắc mặt bên bằng nhau.","en":"Sides of A: 16 × 4 = 64 cm²; sides of B: 20 × 4 = 80 cm². The totals are 96 cm² and 112 cm². Equal base areas do not mean equal sides."},
          {"loai":"day","o":[{"vi":"Hai đáy đều rộng 16 cm²","en":"Both bases are 16 cm²"},{"vi":"Hai hộp cao bằng nhau","en":"Both boxes have the same height"},{"vi":"Vậy toàn phần cũng bằng nhau","en":"So the total areas are equal too"}],"alt":{"vi":"Dãy 3 bước: Hai đáy đều rộng 16 cm²; Hai hộp cao bằng nhau; Vậy toàn phần cũng bằng nhau.","en":"Three steps: Both bases are 16 cm²; Both boxes have the same height; So the total areas are equal too."}}),
        q("m5-bs-area-tt8", "m5-box-surface", 0,
          {"vi":"Hộp dài 8 cm, rộng 4 cm, cao 5 cm có diện tích xung quanh 120 cm². Nếu chiều dài bớt 2 cm, chiều rộng thêm 2 cm, chiều cao như cũ thì diện tích xung quanh thế nào?","en":"A box 8 cm long, 4 cm wide and 5 cm high has side faces of 120 cm² in all. If the length drops by 2 cm, the width grows by 2 cm and the height stays, what happens to the area of the side faces?"},
          {"vi":"Vẫn là 120 cm²","en":"Still 120 cm²"},
          [{"vi":"Tăng thêm 20 cm²","en":"It grows by 20 cm²","loi":{"vi":"Số này chỉ tính chiều rộng tăng. Chiều dài thì sao?","en":"This counts only the wider width. What about the length?"}},
            {"vi":"Giảm đi 20 cm²","en":"It drops by 20 cm²","loi":{"vi":"Số này chỉ tính chiều dài giảm. Chiều rộng thì sao?","en":"This counts only the shorter length. What about the width?"}},
            {"vi":"Tăng thêm 4 cm²","en":"It grows by 4 cm²","loi":{"vi":"4 cm² là phần thay đổi của một mặt khác. Con tính lại dải giấy quấn quanh hộp.","en":"4 cm² is how much another face changes. Work out the strip around the box again."}}],
          {"vi":"Dải giấy quấn quanh hộp dài bằng chu vi đáy: (8 + 4) × 2 = 24 cm, rồi (6 + 6) × 2 = 24 cm. Chu vi và chiều cao như cũ nên vẫn là 24 × 5 = 120 cm².","en":"A strip around the box is as long as the base perimeter: (8 + 4) × 2 = 24 cm, then (6 + 6) × 2 = 24 cm. Perimeter and height are the same, so it is still 24 × 5 = 120 cm²."})
      ]
    },
    {
      id: "toan5-tl-the-tich", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: thể tích","en":"Maths 5 · Spot the slip, try a change: volume"}, goal: GOAL,
      levels: [
        lv("m5-vo-count", "Đếm khối và tính thể tích", "Counting blocks and finding volume"),
        lv("m5-vo-real", "Thể tích trong việc thật", "Volume in real tasks")
      ],
      questions: [
        q("m5-vo-count-tt5", "m5-volume", 2,
          {"vi":"Khối lập phương cạnh 4 cm xếp đặc bằng các khối 1 cm³. Hải đếm số khối như sơ đồ. Hải làm đúng hết chưa, hay sai ở đâu?","en":"A solid cube with 4 cm edges is built from 1 cm³ blocks. Hai counts the blocks as the chart shows. Is it all correct, or where does Hai go wrong?"},
          {"vi":"Sai bước 3, vì 4 lớp thì phải lấy 16 nhân với 4","en":"Wrong at step 3, because 4 layers means 16 times 4"},
          [{"vi":"Sai bước 1, vì một lớp phải có 4 + 4 = 8 khối","en":"Wrong at step 1, because one layer should have 4 + 4 = 8 blocks","loi":{"vi":"Một lớp có mấy hàng, mỗi hàng mấy khối? Con vẽ ra ô vuông rồi đếm.","en":"How many rows are in a layer, and how many blocks in each? Draw squares and count."}},
            {"vi":"Sai bước 2, vì phải có 6 lớp vì khối có 6 mặt","en":"Wrong at step 2, because there should be 6 layers, as a cube has 6 faces","loi":{"vi":"Khối cao 4 cm, mỗi lớp cao 1 cm. Xếp được mấy lớp?","en":"The cube is 4 cm high and each layer is 1 cm. How many layers fit?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con tưởng tượng xếp xong hai lớp. Lúc này đã có bao nhiêu khối?","en":"Imagine two layers are done. How many blocks are there already?"}}],
          {"vi":"Mỗi lớp 16 khối, 4 lớp là 16 × 4 = 64 khối, tức 64 cm³.","en":"Each layer has 16 blocks, so 4 layers make 16 × 4 = 64 blocks, or 64 cm³."},
          {"loai":"day","o":[{"vi":"Một lớp: 4 × 4 = 16 khối","en":"One layer: 4 × 4 = 16 blocks"},{"vi":"Xếp chồng 4 lớp","en":"Stack 4 layers"},{"vi":"16 + 4 = 20 khối","en":"16 + 4 = 20 blocks"}],"alt":{"vi":"Dãy 3 bước: Một lớp: 4 × 4 = 16 khối; Xếp chồng 4 lớp; 16 + 4 = 20 khối.","en":"Three steps: One layer: 4 × 4 = 16 blocks; Stack 4 layers; 16 + 4 = 20 blocks."}}),
        q("m5-vo-count-tt6", "m5-volume", 3,
          {"vi":"Biểu đồ ghi thể tích ba khối hộp đặc xếp từ các khối 1 cm³. Nhấc bỏ một khối nhỏ ở góc trên của khối B thì thể tích và diện tích mặt ngoài của nó thế nào?","en":"The chart shows the volumes of three solid boxes built from 1 cm³ blocks. If one small block is lifted off a top corner of box B, what happens to its volume and outside area?"},
          {"vi":"Còn 59 cm³, mặt ngoài như cũ","en":"59 cm³, same outside area"},
          [{"vi":"Còn 59 cm³, mặt ngoài bớt 3 cm²","en":"59 cm³, outside area 3 cm² less","loi":{"vi":"Mất 3 mặt nhỏ ở góc. Nhìn vào chỗ khuyết, có mặt nào mới lộ ra không?","en":"3 small faces are gone. Look into the gap: do any new faces show?"}},
            {"vi":"Còn 59 cm³, mặt ngoài thêm 3 cm²","en":"59 cm³, outside area 3 cm² more","loi":{"vi":"Chỗ khuyết lộ ra mặt mới. Nhưng khối vừa nhấc đi có mang mặt nào theo không?","en":"The gap shows new faces. But did the block take any faces away with it?"}},
            {"vi":"Còn 54 cm³, mặt ngoài như cũ","en":"54 cm³, same outside area","loi":{"vi":"Mỗi khối nhỏ có 6 mặt, nhưng chiếm bao nhiêu xăng-ti-mét khối?","en":"Each small block has 6 faces, but how many cubic centimetres does it fill?"}}],
          {"vi":"Bớt một khối thì thể tích còn 60 − 1 = 59 cm³. Khối ở góc mang đi 3 mặt nhưng chỗ khuyết lộ ra đúng 3 mặt mới, nên mặt ngoài như cũ.","en":"One block fewer leaves 60 − 1 = 59 cm³. The corner block takes 3 faces away, but the gap shows exactly 3 new ones, so the outside area is the same."},
          {"loai":"cot","donVi":{"vi":"cm³","en":"cm³"},"vach":10,"cot":[{"so":40,"nhan":{"vi":"Khối A","en":"Box A"}},{"so":60,"nhan":{"vi":"Khối B","en":"Box B"}},{"so":50,"nhan":{"vi":"Khối C","en":"Box C"}}],"alt":{"vi":"Biểu đồ cột, đơn vị cm³, mỗi vạch 10: Khối A 40, Khối B 60, Khối C 50.","en":"Bar chart in cm³, 10 per mark: Box A 40, Box B 60, Box C 50."}}),
        q("m5-vo-count-tt7", "m5-volume", 1,
          {"vi":"Khối gỗ dài 6 cm, rộng 4 cm, cao 3 cm. Bác thợ đục một lỗ vuông cạnh 1 cm thẳng từ mặt trên xuyên xuống mặt đáy. Đức tính phần gỗ còn lại như sơ đồ. Theo con, bài của Đức thế nào?","en":"A wooden block is 6 cm long, 4 cm wide and 3 cm high. A square hole with 1 cm sides is cut straight from the top right through to the bottom. Duc works out the wood left as the chart shows. What do you think of Duc’s work?"},
          {"vi":"Sai bước 2, vì lỗ sâu 3 cm nên bỏ đi 3 cm³","en":"Wrong at step 2, because the hole is 3 cm deep, so 3 cm³ is gone"},
          [{"vi":"Sai bước 1, vì phải là (6 + 4) × 2 × 3 = 60","en":"Wrong at step 1, because it should be (6 + 4) × 2 × 3 = 60","loi":{"vi":"Phép tính này cho biết các mặt bên hay phần gỗ bên trong?","en":"Does this give the side faces or the wood inside?"}},
            {"vi":"Sai bước 3, vì phải cộng 1 vì có thêm lỗ","en":"Wrong at step 3, because 1 should be added for the hole","loi":{"vi":"Đục lỗ thì gỗ nhiều lên hay ít đi?","en":"Does cutting a hole give more wood or less?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con chia khối gỗ thành từng lớp dày 1 cm. Cái lỗ đi qua những lớp nào?","en":"Split the block into layers 1 cm thick. Which layers does the hole go through?"}}],
          {"vi":"Lỗ xuyên qua cả 3 lớp, mỗi lớp mất 1 cm³, nên bỏ đi 1 × 1 × 3 = 3 cm³. Còn lại 72 − 3 = 69 cm³.","en":"The hole goes through all 3 layers and takes 1 cm³ from each, so 1 × 1 × 3 = 3 cm³ is gone. 72 − 3 = 69 cm³ is left."},
          {"loai":"day","o":[{"vi":"Cả khối: 6 × 4 × 3 = 72 cm³","en":"Whole block: 6 × 4 × 3 = 72 cm³"},{"vi":"Lỗ đục bỏ đi 1 cm³","en":"The hole takes away 1 cm³"},{"vi":"Còn 72 − 1 = 71 cm³","en":"Left: 72 − 1 = 71 cm³"}],"alt":{"vi":"Dãy 3 bước: Cả khối: 6 × 4 × 3 = 72 cm³; Lỗ đục bỏ đi 1 cm³; Còn 72 − 1 = 71 cm³.","en":"Three steps: Whole block: 6 × 4 × 3 = 72 cm³; The hole takes away 1 cm³; Left: 72 − 1 = 71 cm³."}}),
        q("m5-vo-count-tt8", "m5-volume", 0,
          {"vi":"Khối lập phương nhỏ có cạnh 3 cm. Nếu làm khối lập phương mới có cạnh gấp đôi thì cần bao nhiêu khối nhỏ xếp vừa kín khối mới?","en":"A small cube has 3 cm edges. If a new cube has edges twice as long, how many small cubes fill it exactly?"},
          {"vi":"8 khối","en":"8 cubes"},
          [{"vi":"2 khối","en":"2 cubes","loi":{"vi":"2 khối chỉ đủ một hàng. Khối mới còn rộng và cao gấp đôi nữa.","en":"2 cubes make just one row. The new cube is also twice as wide and as high."}},
            {"vi":"4 khối","en":"4 cubes","loi":{"vi":"4 khối phủ kín đáy. Khối mới cao mấy lớp như thế?","en":"4 cubes cover the base. How many such layers high is the new cube?"}},
            {"vi":"6 khối","en":"6 cubes","loi":{"vi":"Số này cộng 2 + 2 + 2. Con xếp thử từng lớp rồi đếm.","en":"This adds 2 + 2 + 2. Build it layer by layer and count."}}],
          {"vi":"Mỗi chiều xếp được 2 khối nhỏ: 2 × 2 × 2 = 8 khối. Tính bằng thể tích cũng vậy: 216 : 27 = 8.","en":"2 small cubes fit along each direction: 2 × 2 × 2 = 8. Volumes agree: 216 ÷ 27 = 8."}),
        q("m5-vo-real-tt5", "m5-volume", 3,
          {"vi":"Bể có 1,2 m³ nước, rót hết vào các can 20 lít. Hùng tính số can như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"A tank holds 1.2 m³ of water, which is poured into 20-litre cans. Hung works out the number of cans as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 1, vì 1 m³ bằng 1 000 dm³","en":"Wrong at step 1, because 1 m³ is 1 000 dm³"},
          [{"vi":"Sai bước 2, vì 1 dm³ phải bằng 10 lít","en":"Wrong at step 2, because 1 dm³ should be 10 litres","loi":{"vi":"Hộp vuông cạnh 1 dm đựng được khoảng mấy chai nước 1 lít?","en":"About how many 1-litre bottles fill a cube box with 1 dm edges?"}},
            {"vi":"Sai bước 3, vì phải lấy 120 nhân với 20","en":"Wrong at step 3, because 120 should be multiplied by 20","loi":{"vi":"Mỗi can đựng bớt đi 20 lít. Muốn biết bao nhiêu can thì làm phép gì?","en":"Each can takes 20 litres away. Which operation tells you how many cans?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con hình dung thùng vuông cạnh 1 m, xếp các hộp cạnh 1 dm. Một lớp có mấy hộp, có mấy lớp?","en":"Picture a cube with 1 m edges filled with 1 dm cubes. How many in a layer, and how many layers?"}}],
          {"vi":"1 m³ gồm 10 lớp, mỗi lớp 100 khối 1 dm³, nên 1,2 m³ = 1 200 dm³ = 1 200 lít. Cần 1 200 : 20 = 60 can.","en":"1 m³ has 10 layers of 100 blocks of 1 dm³, so 1.2 m³ = 1 200 dm³ = 1 200 litres. That needs 1 200 ÷ 20 = 60 cans."},
          {"loai":"day","o":[{"vi":"1,2 m³ = 120 dm³","en":"1.2 m³ = 120 dm³"},{"vi":"120 dm³ = 120 lít","en":"120 dm³ = 120 litres"},{"vi":"120 : 20 = 6 can","en":"120 ÷ 20 = 6 cans"}],"alt":{"vi":"Dãy 3 bước: 1,2 m³ = 120 dm³; 120 dm³ = 120 lít; 120 : 20 = 6 can.","en":"Three steps: 1.2 m³ = 120 dm³; 120 dm³ = 120 litres; 120 ÷ 20 = 6 cans."}}),
        q("m5-vo-real-tt6", "m5-volume", 1,
          {"vi":"Bể A có đáy rộng 12 dm², nước cao 4 dm. Nếu đổ hết nước sang bể B có đáy rộng 24 dm² thì nước trong bể B cao bao nhiêu?","en":"Tank A has a base of 12 dm² and water 4 dm deep. If all the water is poured into tank B, whose base is 24 dm², how deep is it there?"},
          {"vi":"2 dm","en":"2 dm"},
          [{"vi":"8 dm","en":"8 dm","loi":{"vi":"Đáy rộng hơn thì cùng số nước ấy dàn ra. Mực nước cao lên hay thấp xuống?","en":"On a wider base the same water spreads out. Does the level go up or down?"}},
            {"vi":"4 dm","en":"4 dm","loi":{"vi":"Nước cao như cũ trên đáy rộng gấp đôi thì cần bao nhiêu nước?","en":"How much water would you need to be just as deep on a base twice as big?"}},
            {"vi":"1 dm","en":"1 dm","loi":{"vi":"Con tính số nước ở bể A, rồi thử đổ mực nước này vào bể B xem đủ không.","en":"Work out the water in tank A, then test this depth in tank B."}}],
          {"vi":"Số nước không đổi: 12 × 4 = 48 dm³. Ở bể B: 48 : 24 = 2 dm. Đáy rộng gấp đôi thì mực nước còn một nửa.","en":"The amount of water stays: 12 × 4 = 48 dm³. In tank B: 48 ÷ 24 = 2 dm. A base twice as big halves the depth."}),
        q("m5-vo-real-tt7", "m5-volume", 0,
          {"vi":"Bể có đáy dài 5 dm, rộng 4 dm, nước cao 2 dm. Thả hòn đá chìm hẳn, nước cao 2,6 dm. Chi tìm thể tích hòn đá như sơ đồ. Nhận xét nào về bài của Chi là đúng?","en":"A tank has a base 5 dm by 4 dm with water 2 dm deep. A stone sinks right under and the water rises to 2.6 dm. Chi finds the volume of the stone as the chart shows. Which comment on Chi’s work is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì phải dùng cả mực nước 2,6 dm","en":"Wrong at step 1, because the whole 2.6 dm must be used","loi":{"vi":"Trước khi thả đá, nước đã cao bao nhiêu? Phần nào là do hòn đá?","en":"How deep was the water before the stone went in? Which part is due to the stone?"}},
            {"vi":"Sai bước 2, vì phải nhân với 2 dm nước lúc đầu","en":"Wrong at step 2, because it should be times the first 2 dm","loi":{"vi":"5 × 4 × 2 là thể tích của cái gì?","en":"5 × 4 × 2 is the volume of what?"}},
            {"vi":"Sai bước 3, vì hòn đá không vuông nên không tính được","en":"Wrong at step 3, because the stone is not a box, so it cannot be found","loi":{"vi":"Đá chìm thì chiếm chỗ của nước. Phần nước bị đẩy lên có hình gì?","en":"A sunken stone takes the place of water. What shape is the water pushed up?"}}],
          {"vi":"Nước dâng lên đúng bằng chỗ hòn đá chiếm. Phần dâng lên là một hình hộp dài 5 dm, rộng 4 dm, cao 0,6 dm, nên thể tích là 12 dm³.","en":"The water rises by exactly the space the stone takes. The rise is a box 5 dm by 4 dm by 0.6 dm, so the volume is 12 dm³."},
          {"loai":"day","o":[{"vi":"Nước dâng: 2,6 − 2 = 0,6 dm","en":"Rise: 2.6 − 2 = 0.6 dm"},{"vi":"5 × 4 × 0,6 = 12 dm³","en":"5 × 4 × 0.6 = 12 dm³"},{"vi":"Hòn đá: 12 dm³","en":"Stone: 12 dm³"}],"alt":{"vi":"Dãy 3 bước: Nước dâng: 2,6 − 2 = 0,6 dm; 5 × 4 × 0,6 = 12 dm³; Hòn đá: 12 dm³.","en":"Three steps: Rise: 2.6 − 2 = 0.6 dm; 5 × 4 × 0.6 = 12 dm³; Stone: 12 dm³."}}),
        q("m5-vo-real-tt8", "m5-volume", 2,
          {"vi":"Biểu đồ tranh ghi số can 5 lít đổ vừa đầy mỗi bồn. Nếu dùng can 8 lít thì cần mấy can để đổ vừa đầy bồn B?","en":"The picture chart shows how many 5-litre cans fill each tank. With 8-litre cans, how many are needed to fill tank B?"},
          {"vi":"5 can","en":"5 cans"},
          [{"vi":"8 can","en":"8 cans","loi":{"vi":"Can mới to hơn. Số lần đổ có còn như cũ không?","en":"The new can is bigger. Is the number of pours still the same?"}},
            {"vi":"3 can","en":"3 cans","loi":{"vi":"Mỗi hình trên biểu đồ là mấy can? Con đếm lại hàng của bồn B.","en":"How many cans does each picture stand for? Count the row for tank B again."}},
            {"vi":"11 can","en":"11 cans","loi":{"vi":"Số này cộng thêm phần lớn hơn của can mới. Can to hơn thì đổ nhiều lần hơn hay ít hơn?","en":"This adds how much bigger the new can is. Does a bigger can need more pours or fewer?"}}],
          {"vi":"Bồn B cần 4 × 2 = 8 can 5 lít, tức 40 lít. Với can 8 lít: 40 : 8 = 5 can.","en":"Tank B takes 4 × 2 = 8 cans of 5 litres, which is 40 litres. With 8-litre cans: 40 ÷ 8 = 5 cans."},
          {"loai":"tranh","moiHinh":2,"vat":{"vi":"can","en":"cans"},"hang":[{"soHinh":3,"nhan":{"vi":"Bồn A","en":"Tank A"}},{"soHinh":4,"nhan":{"vi":"Bồn B","en":"Tank B"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 2 can: Bồn A 3 hình, Bồn B 4 hình.","en":"Picture chart, each picture is 2 cans: Tank A 3 pictures, Tank B 4 pictures."}})
      ]
    },
    {
      id: "toan5-tl-hinh-tron", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: hình tròn","en":"Maths 5 · Spot the slip, try a change: circles"}, goal: GOAL,
      levels: [
        lv("m5-ci-round", "Bán kính, đường kính, chu vi", "Radius, diameter and distance around"),
        lv("m5-ci-area", "Diện tích hình tròn", "Area of a circle")
      ],
      questions: [
        q("m5-ci-round-tt5", "m5-circle", 3,
          {"vi":"Nam uốn 2 vòng kẽm tròn, mỗi vòng có bán kính 5 cm. Nam tính số kẽm cần dùng như sơ đồ. Nam làm đúng hết chưa, hay sai ở đâu?","en":"Nam bends 2 wire circles, each with a radius of 5 cm. Nam works out the wire needed as the chart shows. Is it all correct, or where does Nam go wrong?"},
          {"vi":"Sai bước 1, vì phải nhân đường kính với 3,14","en":"Wrong at step 1, because the diameter must be multiplied by 3.14"},
          [{"vi":"Sai bước 2, vì 2 vòng thì phải chia cho 2","en":"Wrong at step 2, because 2 circles means dividing by 2","loi":{"vi":"Uốn thêm một vòng nữa thì cần nhiều kẽm hơn hay ít hơn?","en":"Does a second circle need more wire or less?"}},
            {"vi":"Sai bước 3, vì phải ghi là cm² vì là hình tròn","en":"Wrong at step 3, because it should be cm², as it is a circle","loi":{"vi":"Sợi kẽm đo bằng độ dài hay bằng phần mặt phủ kín?","en":"Is a wire measured by length or by how much it covers?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Sợi kẽm đi hết một vòng phải dài hơn hai lần đi ngang qua hình tròn. Con so với kết quả của Nam.","en":"Wire going all the way round must be longer than going across and back. Compare that with Nam’s result."}}],
          {"vi":"Bán kính 5 cm thì đường kính 10 cm. Một vòng khoảng 10 × 3,14 = 31,4 cm, hai vòng khoảng 62,8 cm.","en":"A radius of 5 cm means a diameter of 10 cm. One circle is about 10 × 3.14 = 31.4 cm, and two are about 62.8 cm."},
          {"loai":"day","o":[{"vi":"Một vòng: 5 × 3,14 = 15,7 cm","en":"One circle: 5 × 3.14 = 15.7 cm"},{"vi":"Hai vòng: 15,7 × 2 = 31,4 cm","en":"Two: 15.7 × 2 = 31.4 cm"},{"vi":"Cần khoảng 31,4 cm kẽm","en":"About 31.4 cm of wire"}],"alt":{"vi":"Dãy 3 bước: Một vòng: 5 × 3,14 = 15,7 cm; Hai vòng: 15,7 × 2 = 31,4 cm; Cần khoảng 31,4 cm kẽm.","en":"Three steps: One circle: 5 × 3.14 = 15.7 cm; Two: 15.7 × 2 = 31.4 cm; About 31.4 cm of wire."}}),
        q("m5-ci-round-tt6", "m5-circle", 0,
          {"vi":"Bánh xe nhỏ có đường kính 40 cm lăn 20 vòng thì hết chiều dài sân. Nếu dùng bánh xe đường kính 80 cm lăn hết sân ấy thì bánh xe quay mấy vòng?","en":"A small wheel with a 40 cm diameter turns 20 times to cross a yard. How many times does a wheel with an 80 cm diameter turn to cross the same yard?"},
          {"vi":"10 vòng","en":"10 turns"},
          [{"vi":"40 vòng","en":"40 turns","loi":{"vi":"Mỗi vòng của bánh to đi xa hơn hay gần hơn? Vậy cần nhiều vòng hơn hay ít hơn?","en":"Does each turn of the big wheel go further or less far? So does it need more turns or fewer?"}},
            {"vi":"5 vòng","en":"5 turns","loi":{"vi":"Đường kính gấp đôi thì chu vi gấp mấy? Con tính thử cả hai chu vi.","en":"If the diameter doubles, how many times as long is the edge? Work out both."}},
            {"vi":"20 vòng","en":"20 turns","loi":{"vi":"Số này đúng khi hai bánh lăn một vòng được như nhau. Có đúng thế không?","en":"This works if both wheels go equally far in a turn. Do they?"}}],
          {"vi":"Đường kính gấp đôi thì mỗi vòng lăn đi xa gấp đôi. Sân vẫn dài như cũ nên số vòng còn một nửa: 20 : 2 = 10.","en":"Twice the diameter means each turn goes twice as far. The yard is the same length, so half as many turns are needed: 20 ÷ 2 = 10."}),
        q("m5-ci-round-tt7", "m5-circle", 1,
          {"vi":"Vy có 50 cm dây, muốn viền quanh mép chiếc đĩa tròn bán kính 7 cm. Vy kiểm tra như sơ đồ. Theo con, bài của Vy thế nào?","en":"Vy has 50 cm of cord to go round the edge of a plate with a radius of 7 cm. Vy checks as the chart shows. What do you think of Vy’s work?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì đường kính phải là 7 : 2 = 3,5 cm","en":"Wrong at step 1, because the diameter should be 7 ÷ 2 = 3.5 cm","loi":{"vi":"Đoạn đi từ tâm ra mép và đoạn đi suốt qua tâm, đoạn nào dài hơn?","en":"Which is longer: from the centre to the edge, or right across through the centre?"}},
            {"vi":"Sai bước 2, vì phải tính 7 × 7 × 3,14","en":"Wrong at step 2, because it should be 7 × 7 × 3.14","loi":{"vi":"Dây chạy quanh mép hay phủ kín mặt đĩa?","en":"Does the cord go round the edge or cover the plate?"}},
            {"vi":"Sai bước 3, vì dây phải dài đúng bằng mép đĩa","en":"Wrong at step 3, because the cord must equal the edge exactly","loi":{"vi":"Nếu dây còn thừa một ít thì có viền được không?","en":"Can you still edge the plate if a little cord is left over?"}}],
          {"vi":"Đường kính 14 cm, mép đĩa dài khoảng 14 × 3,14 = 43,96 cm. Dây 50 cm dài hơn nên đủ, còn thừa khoảng 6 cm.","en":"The diameter is 14 cm, so the edge is about 14 × 3.14 = 43.96 cm. The 50 cm cord is longer, so it is enough, with about 6 cm left."},
          {"loai":"day","o":[{"vi":"Đường kính: 7 × 2 = 14 cm","en":"Diameter: 7 × 2 = 14 cm"},{"vi":"14 × 3,14 = 43,96 cm","en":"14 × 3.14 = 43.96 cm"},{"vi":"50 cm dây là đủ","en":"50 cm of cord is enough"}],"alt":{"vi":"Dãy 3 bước: Đường kính: 7 × 2 = 14 cm; 14 × 3,14 = 43,96 cm; 50 cm dây là đủ.","en":"Three steps: Diameter: 7 × 2 = 14 cm; 14 × 3.14 = 43.96 cm; 50 cm of cord is enough."}}),
        q("m5-ci-round-tt8", "m5-circle", 2,
          {"vi":"Đặt nắp hộp tròn lên thước để đo đường kính như hình. Nếu dùng nắp có bán kính dài hơn 1 cm thì chu vi tăng thêm khoảng bao nhiêu?","en":"A round lid lies on a ruler to show its diameter. If you use a lid with a radius 1 cm longer, about how much longer is the distance around it?"},
          {"vi":"6,28 cm","en":"6.28 cm"},
          [{"vi":"3,14 cm","en":"3.14 cm","loi":{"vi":"Bán kính dài thêm ở cả hai phía của tâm. Đường kính thêm mấy xăng-ti-mét?","en":"The radius grows on both sides of the centre. How much does the diameter grow?"}},
            {"vi":"2 cm","en":"2 cm","loi":{"vi":"Đây là phần thêm khi đi ngang qua nắp. Còn đi vòng quanh thì sao?","en":"This is the extra going across the lid. What about going round it?"}},
            {"vi":"1 cm","en":"1 cm","loi":{"vi":"Con tính hai chu vi, của nắp cũ và nắp mới, rồi lấy hiệu.","en":"Work out the distance around both lids, then find the difference."}}],
          {"vi":"Nắp cũ đường kính 6 cm, chu vi khoảng 18,84 cm. Nắp mới đường kính 8 cm, chu vi khoảng 25,12 cm. Tăng thêm khoảng 2 × 3,14 = 6,28 cm.","en":"The old lid has a 6 cm diameter and is about 18.84 cm round. The new one has 8 cm and is about 25.12 cm. That is about 2 × 3.14 = 6.28 cm more."},
          {"loai":"thuoc","dai":10,"tu":1,"den":7,"nhan":{"vi":"Nắp hộp","en":"Lid"},"alt":{"vi":"Thước dài 10 cm, nắp hộp nằm từ vạch 1 cm đến vạch 7 cm.","en":"A 10 cm ruler with a lid lying from the 1 cm mark to the 7 cm mark."}}),
        q("m5-ci-area-tt5", "m5-circle", 0,
          {"vi":"Tấm thảm tròn có đường kính 12 dm. Khoa tính diện tích như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"A round rug has a diameter of 12 dm. Khoa works out its area as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 2, vì phải lấy bán kính nhân bán kính","en":"Wrong at step 2, because the radius must be times the radius"},
          [{"vi":"Sai bước 1, vì bán kính phải là 12 × 2 = 24 dm","en":"Wrong at step 1, because the radius should be 12 × 2 = 24 dm","loi":{"vi":"Bán kính đi từ tâm ra mép. Nó dài hơn hay ngắn hơn đường kính?","en":"The radius goes from the centre to the edge. Is it longer or shorter than the diameter?"}},
            {"vi":"Sai bước 3, vì chỉ chu vi mới nhân với 3,14","en":"Wrong at step 3, because only the distance around uses 3.14","loi":{"vi":"Con xem lại hai công thức của hình tròn. Số 3,14 có ở công thức nào?","en":"Look at both circle formulas. Which ones have 3.14 in them?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con vẽ hình vuông có cạnh bằng bán kính. Tấm thảm phủ được hơn hay kém ba hình vuông ấy?","en":"Draw a square whose side is the radius. Does the rug cover more or less than three of those squares?"}}],
          {"vi":"Diện tích khoảng 6 × 6 × 3,14 = 113,04 dm². Còn 6 × 2 × 3,14 là chu vi của tấm thảm.","en":"The area is about 6 × 6 × 3.14 = 113.04 dm². But 6 × 2 × 3.14 is the distance around the rug."},
          {"loai":"day","o":[{"vi":"Bán kính: 12 : 2 = 6 dm","en":"Radius: 12 ÷ 2 = 6 dm"},{"vi":"6 × 2 = 12","en":"6 × 2 = 12"},{"vi":"12 × 3,14 = 37,68 dm²","en":"12 × 3.14 = 37.68 dm²"}],"alt":{"vi":"Dãy 3 bước: Bán kính: 12 : 2 = 6 dm; 6 × 2 = 12; 12 × 3,14 = 37,68 dm².","en":"Three steps: Radius: 12 ÷ 2 = 6 dm; 6 × 2 = 12; 12 × 3.14 = 37.68 dm²."}}),
        q("m5-ci-area-tt6", "m5-circle", 3,
          {"vi":"Miếng bìa tròn có đường kính 10 cm. Cắt đôi miếng bìa theo một đường kính rồi để rời hai nửa. So với lúc đầu, tổng diện tích và tổng chu vi của hai nửa thế nào?","en":"A round card has a diameter of 10 cm. It is cut in half along a diameter and the halves are moved apart. Compared with before, what about the total area and the total distance around the two halves?"},
          {"vi":"Diện tích như cũ, chu vi thêm 20 cm","en":"Same area, 20 cm more around"},
          [{"vi":"Diện tích như cũ, chu vi như cũ","en":"Same area, same distance around","loi":{"vi":"Dùng ngón tay đi hết mép của từng nửa. Có đoạn nào lúc đầu không phải là mép không?","en":"Run a finger round each half. Is there any edge that was not an edge before?"}},
            {"vi":"Diện tích như cũ, chu vi thêm 10 cm","en":"Same area, 10 cm more around","loi":{"vi":"Đường cắt là mép của một nửa. Còn nửa kia thì sao?","en":"The cut is an edge of one half. What about the other half?"}},
            {"vi":"Diện tích còn một nửa, chu vi như cũ","en":"Half the area, same distance around","loi":{"vi":"Con ghép hai nửa lại. Có mất miếng bìa nào không?","en":"Put the halves back together. Is any card missing?"}}],
          {"vi":"Không bỏ đi miếng nào nên diện tích như cũ. Đường cắt dài 10 cm trở thành mép của cả hai nửa, nên chu vi thêm 10 × 2 = 20 cm.","en":"Nothing is thrown away, so the area is the same. The 10 cm cut becomes an edge of both halves, so the distance around grows by 10 × 2 = 20 cm."}),
        q("m5-ci-area-tt7", "m5-circle", 2,
          {"vi":"Khăn trải bàn tròn có đường kính 10 dm. Lan tính số ren viền quanh mép khăn như sơ đồ. Nhận xét nào về bài của Lan là đúng?","en":"A round tablecloth has a diameter of 10 dm. Lan works out the lace for its edge as the chart shows. Which comment on Lan’s work is right?"},
          {"vi":"Sai bước 3, vì viền mép thì cần chu vi, không phải diện tích","en":"Wrong at step 3, because an edge needs the distance around, not the area"},
          [{"vi":"Sai bước 1, vì bán kính phải là 10 × 2 = 20 dm","en":"Wrong at step 1, because the radius should be 10 × 2 = 20 dm","loi":{"vi":"Đường kính gồm mấy bán kính nối nhau?","en":"How many radii make up a diameter?"}},
            {"vi":"Sai bước 2, vì phải tính 5 × 2 × 3,14 mới ra mặt khăn","en":"Wrong at step 2, because the cloth should be 5 × 2 × 3.14","loi":{"vi":"Muốn biết khăn phủ kín bao nhiêu thì dùng công thức nào?","en":"Which formula tells you how much the cloth covers?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"78,5 đo phần nào của chiếc khăn? Con chỉ tay vào phần ấy.","en":"Which part of the cloth does 78.5 measure? Point to it."}}],
          {"vi":"78,5 dm² là phần vải của mặt khăn. Ren chạy quanh mép nên cần chu vi: 10 × 3,14 = 31,4 dm.","en":"78.5 dm² is the cloth itself. Lace runs round the edge, so it needs 10 × 3.14 = 31.4 dm."},
          {"loai":"day","o":[{"vi":"Bán kính: 10 : 2 = 5 dm","en":"Radius: 10 ÷ 2 = 5 dm"},{"vi":"Mặt khăn: 5 × 5 × 3,14 = 78,5","en":"Cloth: 5 × 5 × 3.14 = 78.5"},{"vi":"Cần khoảng 78,5 dm ren","en":"About 78.5 dm of lace"}],"alt":{"vi":"Dãy 3 bước: Bán kính: 10 : 2 = 5 dm; Mặt khăn: 5 × 5 × 3,14 = 78,5; Cần khoảng 78,5 dm ren.","en":"Three steps: Radius: 10 ÷ 2 = 5 dm; Cloth: 5 × 5 × 3.14 = 78.5; About 78.5 dm of lace."}}),
        q("m5-ci-area-tt8", "m5-circle", 1,
          {"vi":"Miếng bìa tròn bán kính 5 cm có một lỗ tròn bán kính 2 cm ở giữa. Nếu khoét lỗ rộng ra thành bán kính 3 cm thì phần bìa còn lại bớt đi khoảng bao nhiêu?","en":"A round card with a 5 cm radius has a round hole with a 2 cm radius in the middle. If the hole is made bigger, to a 3 cm radius, about how much less card is left?"},
          {"vi":"15,7 cm²","en":"15.7 cm²"},
          [{"vi":"3,14 cm²","en":"3.14 cm²","loi":{"vi":"Số này là một hình tròn bán kính 1 cm. Phần khoét thêm có hình như vậy không?","en":"This is a circle with a 1 cm radius. Is the extra part that shape?"}},
            {"vi":"28,26 cm²","en":"28.26 cm²","loi":{"vi":"Số này là cả lỗ mới. Trước đó đã có lỗ chưa?","en":"This is the whole new hole. Was there already a hole before?"}},
            {"vi":"6,28 cm²","en":"6.28 cm²","loi":{"vi":"Số này là phần chu vi lỗ dài thêm. Đề bài hỏi về phần bìa mất đi.","en":"This is how much longer the edge of the hole gets. The question is about the card lost."}}],
          {"vi":"Lỗ cũ khoảng 2 × 2 × 3,14 = 12,56 cm², lỗ mới khoảng 3 × 3 × 3,14 = 28,26 cm². Bìa bớt đi khoảng 28,26 − 12,56 = 15,7 cm².","en":"The old hole is about 2 × 2 × 3.14 = 12.56 cm² and the new one about 3 × 3 × 3.14 = 28.26 cm². About 28.26 − 12.56 = 15.7 cm² of card is lost."})
      ]
    },
    {
      id: "toan5-tl-tam-giac-hinh-thang", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: hình tam giác và hình thang","en":"Maths 5 · Spot the slip, try a change: triangles and trapeziums"}, goal: GOAL,
      levels: [
        lv("m5-ta-triangle", "Diện tích hình tam giác", "Area of a triangle"),
        lv("m5-ta-trapezium", "Diện tích hình thang", "Area of a trapezium")
      ],
      questions: [
        q("m5-ta-triangle-tt5", "m5-triangle-area", 1,
          {"vi":"Tam giác có đáy 1,4 dm và chiều cao 5 cm. Bình tính diện tích như sơ đồ. Bình làm đúng hết chưa, hay sai ở đâu?","en":"A triangle has a base of 1.4 dm and a height of 5 cm. Binh works out its area as the chart shows. Is it all correct, or where does Binh go wrong?"},
          {"vi":"Sai bước 3, vì 70 cm² là cả hình chữ nhật","en":"Wrong at step 3, because 70 cm² is the whole rectangle"},
          [{"vi":"Sai bước 1, vì 1,4 dm phải bằng 140 cm","en":"Wrong at step 1, because 1.4 dm should be 140 cm","loi":{"vi":"1 dm dài mấy xăng-ti-mét? 1,4 dm hơn 1 dm một ít hay nhiều?","en":"How many centimetres are in 1 dm? Is 1.4 dm a little more than 1 dm or a lot more?"}},
            {"vi":"Sai bước 2, vì phải lấy 14 cộng với 5","en":"Wrong at step 2, because 14 should be added to 5","loi":{"vi":"Muốn biết phần giấy phủ kín hình thì nhân hay cộng hai số đo?","en":"To find what covers a shape, do you multiply or add its measurements?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con vẽ hình chữ nhật có cùng đáy, cùng chiều cao. Tam giác chiếm bao nhiêu phần?","en":"Draw a rectangle with the same base and height. How much of it does the triangle fill?"}}],
          {"vi":"Tam giác bằng một nửa hình chữ nhật cùng đáy, cùng chiều cao: 14 × 5 : 2 = 35 cm².","en":"A triangle is half of a rectangle with the same base and height: 14 × 5 ÷ 2 = 35 cm²."},
          {"loai":"day","o":[{"vi":"1,4 dm = 14 cm","en":"1.4 dm = 14 cm"},{"vi":"14 × 5 = 70","en":"14 × 5 = 70"},{"vi":"Tam giác rộng 70 cm²","en":"The triangle is 70 cm²"}],"alt":{"vi":"Dãy 3 bước: 1,4 dm = 14 cm; 14 × 5 = 70; Tam giác rộng 70 cm².","en":"Three steps: 1.4 dm = 14 cm; 14 × 5 = 70; The triangle is 70 cm²."}}),
        q("m5-ta-triangle-tt6", "m5-triangle-area", 2,
          {"vi":"Tam giác có đáy 12 cm, chiều cao 7 cm. Nếu kéo đỉnh sang phải 5 cm, luôn cách đáy 7 cm, thì diện tích thế nào?","en":"A triangle has a base of 12 cm and a height of 7 cm. If the top corner slides 5 cm to the right, always 7 cm from the base, what happens to the area?"},
          {"vi":"Vẫn là 42 cm²","en":"Still 42 cm²"},
          [{"vi":"Tăng, vì có cạnh bên dài ra","en":"It grows, as one side gets longer","loi":{"vi":"Muốn tính diện tích tam giác cần những số đo nào? Cạnh bên có trong đó không?","en":"Which measurements give the area of a triangle? Is the slanted side one of them?"}},
            {"vi":"Giảm, vì tam giác bị nghiêng đi","en":"It shrinks, as the triangle leans over","loi":{"vi":"Tam giác nghiêng đi, nhưng đáy và chiều cao có đổi không?","en":"The triangle leans, but do its base and height change?"}},
            {"vi":"Tăng thêm 35 cm²","en":"It grows by 35 cm²","loi":{"vi":"5 cm là đoạn đỉnh trượt đi. Đáy có dài thêm không?","en":"5 cm is how far the corner slides. Does the base get longer?"}}],
          {"vi":"Đáy vẫn 12 cm, chiều cao vẫn 7 cm, nên diện tích vẫn là 12 × 7 : 2 = 42 cm². Hình dáng đổi mà diện tích không đổi.","en":"The base is still 12 cm and the height 7 cm, so the area is still 12 × 7 ÷ 2 = 42 cm². The shape changes, but the area does not."}),
        q("m5-ta-triangle-tt7", "m5-triangle-area", 3,
          {"vi":"Tam giác vuông có hai cạnh góc vuông 6 cm và 8 cm, cạnh còn lại 10 cm. Tú tính diện tích như sơ đồ. Theo con, bài của Tú thế nào?","en":"A right-angled triangle has 6 cm and 8 cm sides at the right angle, and a third side of 10 cm. Tu works out its area as the chart shows. What do you think of Tu’s work?"},
          {"vi":"Sai bước 2, vì chiều cao phải vuông góc với đáy, là 6 cm","en":"Wrong at step 2, because the height must be perpendicular to the base: 6 cm"},
          [{"vi":"Sai bước 1, vì đáy phải là cạnh dài nhất","en":"Wrong at step 1, because the base must be the longest side","loi":{"vi":"Con xoay tờ giấy hình tam giác. Cạnh nào cũng có thể nằm dưới được không?","en":"Turn a paper triangle round. Can any side be at the bottom?"}},
            {"vi":"Sai bước 3, vì phải cộng 8 với 10 rồi mới chia 2","en":"Wrong at step 3, because 8 and 10 must be added, then halved","loi":{"vi":"Phép cộng hai cạnh là của diện tích hình nào?","en":"Which shape’s area adds two sides together?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con vẽ tam giác này lên giấy kẻ ô, đáy nằm ngang. Đỉnh cao hơn đáy mấy ô?","en":"Draw this triangle on squared paper with the base level. How many squares above the base is the top?"}}],
          {"vi":"Lấy đáy 8 cm thì chiều cao là cạnh 6 cm vuông góc với nó. Diện tích: 8 × 6 : 2 = 24 cm². Cạnh 10 cm nằm xiên, không phải chiều cao.","en":"With the 8 cm base, the height is the 6 cm side perpendicular to it. Area: 8 × 6 ÷ 2 = 24 cm². The 10 cm side is slanted, so it is not the height."},
          {"loai":"day","o":[{"vi":"Chọn đáy là cạnh 8 cm","en":"Take the 8 cm side as the base"},{"vi":"Chiều cao là cạnh 10 cm","en":"The height is the 10 cm side"},{"vi":"8 × 10 : 2 = 40 cm²","en":"8 × 10 ÷ 2 = 40 cm²"}],"alt":{"vi":"Dãy 3 bước: Chọn đáy là cạnh 8 cm; Chiều cao là cạnh 10 cm; 8 × 10 : 2 = 40 cm².","en":"Three steps: Take the 8 cm side as the base; The height is the 10 cm side; 8 × 10 ÷ 2 = 40 cm²."}}),
        q("m5-ta-triangle-tt8", "m5-triangle-area", 0,
          {"vi":"Tờ giấy tam giác có đáy 10 cm, chiều cao 8 cm. Cắt thẳng từ đỉnh xuống điểm chính giữa đáy thì được hai mảnh. Mỗi mảnh rộng bao nhiêu?","en":"A paper triangle has a base of 10 cm and a height of 8 cm. It is cut straight from the top corner to the middle of the base. What is the area of each piece?"},
          {"vi":"20 cm² mỗi mảnh","en":"20 cm² each"},
          [{"vi":"10 cm² mỗi mảnh","en":"10 cm² each","loi":{"vi":"Đáy mỗi mảnh còn một nửa. Chiều cao có còn một nửa không?","en":"The base of each piece is halved. Is the height halved too?"}},
            {"vi":"40 cm² mỗi mảnh","en":"40 cm² each","loi":{"vi":"Con cộng hai mảnh lại. Có bằng tờ giấy lúc đầu không?","en":"Add the two pieces. Do they make the paper you started with?"}},
            {"vi":"Hai mảnh không bằng nhau","en":"The pieces are not equal","loi":{"vi":"Hai mảnh có thể khác dáng. Con so đáy và chiều cao của chúng.","en":"The pieces may look different. Compare their bases and heights."}}],
          {"vi":"Mỗi mảnh có đáy 5 cm và cùng chiều cao 8 cm: 5 × 8 : 2 = 20 cm². Hai mảnh có thể khác dáng nhưng rộng bằng nhau.","en":"Each piece has a 5 cm base and the same 8 cm height: 5 × 8 ÷ 2 = 20 cm². They may look different, but their areas are equal."}),
        q("m5-ta-trapezium-tt5", "m5-triangle-area", 2,
          {"vi":"Tấm bìa hình thang có hai đáy 6 cm và 10 cm, chiều cao 5 cm, một cạnh xiên 7 cm. Mai tính diện tích như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"A trapezium card has parallel sides of 6 cm and 10 cm, a height of 5 cm and a slanted side of 7 cm. Mai works out its area as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 1, vì cạnh xiên không phải là chiều cao","en":"Wrong at step 1, because the slanted side is not the height"},
          [{"vi":"Sai bước 2, vì phải lấy 6 nhân với 10","en":"Wrong at step 2, because 6 should be multiplied by 10","loi":{"vi":"Ghép hai tấm bìa như thế thành hình bình hành. Đáy của nó dài bao nhiêu?","en":"Put two such cards together to make a parallelogram. How long is its base?"}},
            {"vi":"Sai bước 3, vì hình thang thì không chia cho 2","en":"Wrong at step 3, because a trapezium is not halved","loi":{"vi":"16 × 7 là diện tích của mấy tấm bìa ghép lại?","en":"How many cards put together does 16 × 7 stand for?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con đo khoảng cách giữa hai đáy bằng ê ke. Đường đo ấy có xiên không?","en":"Measure between the parallel sides with a set square. Is that line slanted?"}}],
          {"vi":"Chiều cao là đoạn vuông góc giữa hai đáy, dài 5 cm. Diện tích: (6 + 10) × 5 : 2 = 40 cm².","en":"The height is perpendicular to the parallel sides, 5 cm. Area: (6 + 10) × 5 ÷ 2 = 40 cm²."},
          {"loai":"day","o":[{"vi":"Lấy chiều cao là 7 cm","en":"Take 7 cm as the height"},{"vi":"Tổng hai đáy: 6 + 10 = 16 cm","en":"Parallel sides: 6 + 10 = 16 cm"},{"vi":"16 × 7 : 2 = 56 cm²","en":"16 × 7 ÷ 2 = 56 cm²"}],"alt":{"vi":"Dãy 3 bước: Lấy chiều cao là 7 cm; Tổng hai đáy: 6 + 10 = 16 cm; 16 × 7 : 2 = 56 cm².","en":"Three steps: Take 7 cm as the height; Parallel sides: 6 + 10 = 16 cm; 16 × 7 ÷ 2 = 56 cm²."}}),
        q("m5-ta-trapezium-tt6", "m5-triangle-area", 1,
          {"vi":"Hình thang có đáy bé 4 cm, đáy lớn 12 cm, chiều cao 5 cm. Nếu đáy bé thu ngắn dần tới khi chỉ còn một điểm, đáy lớn và chiều cao như cũ, thì được hình gì, rộng bao nhiêu?","en":"A trapezium has parallel sides of 4 cm and 12 cm and a height of 5 cm. If the short side shrinks to a single point while the long side and height stay, what shape is it and what is its area?"},
          {"vi":"Hình tam giác, 30 cm²","en":"A triangle, 30 cm²"},
          [{"vi":"Hình tam giác, 40 cm²","en":"A triangle, 40 cm²","loi":{"vi":"Đây là diện tích lúc đầu. Thu ngắn một cạnh thì hình có hẹp đi không?","en":"This is the area at the start. Does the shape get smaller when one side shrinks?"}},
            {"vi":"Hình tam giác, 60 cm²","en":"A triangle, 60 cm²","loi":{"vi":"Số này là hình chữ nhật 12 cm × 5 cm. Tam giác chiếm bao nhiêu phần?","en":"This is a 12 cm by 5 cm rectangle. How much of it is the triangle?"}},
            {"vi":"Hình chữ nhật, 60 cm²","en":"A rectangle, 60 cm²","loi":{"vi":"Khi đáy bé chỉ còn một điểm thì hình còn mấy cạnh?","en":"When the short side is just a point, how many sides are left?"}}],
          {"vi":"Đáy bé thành một điểm thì hai cạnh bên gặp nhau, được tam giác đáy 12 cm, cao 5 cm. Diện tích từ 40 cm² còn 12 × 5 : 2 = 30 cm².","en":"When the short side becomes a point, the slanted sides meet and make a triangle with a 12 cm base and 5 cm height. The area goes from 40 cm² to 12 × 5 ÷ 2 = 30 cm²."}),
        q("m5-ta-trapezium-tt7", "m5-triangle-area", 0,
          {"vi":"Thửa ruộng hình thang có hai đáy 12 m và 18 m, chiều cao 10 m, trong đó 50 m² là lối đi. Long tính phần trồng rau như sơ đồ. Nhận xét nào về bài của Long là đúng?","en":"A trapezium field has parallel sides of 12 m and 18 m and a height of 10 m, and 50 m² of it is paths. Long works out the area for vegetables as the chart shows. Which comment on Long’s work is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì phải lấy 12 nhân với 18","en":"Wrong at step 1, because 12 should be multiplied by 18","loi":{"vi":"Con thử lấy chiều dài trung bình của hai đáy. Cần cộng hay nhân hai đáy?","en":"Try the average of the two parallel sides. Do you add them or multiply them?"}},
            {"vi":"Sai bước 2, vì phải lấy 30 × 10 mà không chia 2","en":"Wrong at step 2, because it should be 30 × 10 without halving","loi":{"vi":"Con vẽ hình chữ nhật dài 18 m, rộng 10 m bao quanh ruộng. Ruộng có rộng hơn nó được không?","en":"Draw an 18 m by 10 m rectangle around the field. Can the field be bigger than that?"}},
            {"vi":"Sai bước 3, vì phải cộng thêm 50 m² lối đi","en":"Wrong at step 3, because the 50 m² of paths should be added","loi":{"vi":"Lối đi nằm trong thửa ruộng hay ở ngoài?","en":"Are the paths inside the field or outside it?"}}],
          {"vi":"Cả thửa ruộng rộng (12 + 18) × 10 : 2 = 150 m². Bớt 50 m² lối đi còn 100 m² trồng rau.","en":"The whole field is (12 + 18) × 10 ÷ 2 = 150 m². Taking off 50 m² of paths leaves 100 m² for vegetables."},
          {"loai":"day","o":[{"vi":"12 + 18 = 30 m","en":"12 + 18 = 30 m"},{"vi":"Cả ruộng: 30 × 10 : 2 = 150 m²","en":"Field: 30 × 10 ÷ 2 = 150 m²"},{"vi":"150 − 50 = 100 m²","en":"150 − 50 = 100 m²"}],"alt":{"vi":"Dãy 3 bước: 12 + 18 = 30 m; Cả ruộng: 30 × 10 : 2 = 150 m²; 150 − 50 = 100 m².","en":"Three steps: 12 + 18 = 30 m; Field: 30 × 10 ÷ 2 = 150 m²; 150 − 50 = 100 m²."}}),
        q("m5-ta-trapezium-tt8", "m5-triangle-area", 3,
          {"vi":"Bảng ghi số đo một mảnh gỗ hình thang. Nếu ghép thêm một mảnh y hệt, lộn ngược lại, thì được hình bình hành. Hình bình hành ấy có đáy và diện tích bao nhiêu?","en":"The table shows the measurements of a trapezium piece of wood. If an identical piece is turned upside down and joined to it, they make a parallelogram. What are its base and area?"},
          {"vi":"Đáy 14 cm, rộng 56 cm²","en":"Base 14 cm, area 56 cm²"},
          [{"vi":"Đáy 14 cm, rộng 28 cm²","en":"Base 14 cm, area 28 cm²","loi":{"vi":"Số này là diện tích của một mảnh. Hình mới gồm mấy mảnh?","en":"This is the area of one piece. How many pieces make the new shape?"}},
            {"vi":"Đáy 18 cm, rộng 72 cm²","en":"Base 18 cm, area 72 cm²","loi":{"vi":"Số này nối hai đáy lớn với nhau. Lộn ngược mảnh thứ hai thì đáy nào nằm cạnh đáy lớn?","en":"This joins the two long sides. With one piece upside down, which side lies next to the long one?"}},
            {"vi":"Đáy 10 cm, rộng 40 cm²","en":"Base 10 cm, area 40 cm²","loi":{"vi":"Số này nối hai đáy bé với nhau. Con vẽ hai mảnh, một mảnh lộn ngược, rồi xem lại.","en":"This joins the two short sides. Draw both pieces, one upside down, and look again."}}],
          {"vi":"Đáy bé của mảnh này nối với đáy lớn của mảnh kia: 5 + 9 = 14 cm. Diện tích 14 × 4 = 56 cm², gấp đôi một mảnh. Vì vậy tính hình thang phải chia 2.","en":"The short side of one meets the long side of the other: 5 + 9 = 14 cm. The area is 14 × 4 = 56 cm², twice one piece. That is why a trapezium is halved."},
          {"loai":"bang","cot":[{"vi":"Số đo","en":"Measure"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Đáy bé","en":"Short side"},"5 cm"],[{"vi":"Đáy lớn","en":"Long side"},"9 cm"],[{"vi":"Chiều cao","en":"Height"},"4 cm"]],"alt":{"vi":"Bảng. Số đo: Đáy bé, Độ dài: 5 cm; Số đo: Đáy lớn, Độ dài: 9 cm; Số đo: Chiều cao, Độ dài: 4 cm.","en":"Table. Measure: Short side, Length: 5 cm; Measure: Long side, Length: 9 cm; Measure: Height, Length: 4 cm."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5TimLoi3Drills };
})(typeof window === 'undefined' ? globalThis : window);

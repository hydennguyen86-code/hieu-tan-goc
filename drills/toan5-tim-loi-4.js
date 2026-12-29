/* Bộ luyện Toán 5 tìm chỗ nhầm và đổi một dữ kiện, phần 4: 8 kĩ năng, mỗi kĩ năng 4 câu (tt5, tt7: bài làm của bạn đúng chưa, nhầm ở đâu; tt6, tt8: đổi một điều thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan5-tim-loi-4.test.js.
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

  KL.toan5TimLoi4Drills = [
    {
      id: "toan5-tl-khai-trien", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: hình khai triển","en":"Maths 5 · Spot the slip, try a change: nets"}, goal: GOAL,
      levels: [
        lv("m5-ne-cube", "Hình khai triển của hình lập phương", "Nets of a cube"),
        lv("m5-ne-box", "Hộp chữ nhật và hình trụ", "Boxes and cylinders")
      ],
      questions: [
        q("m5-ne-cube-tt5", "m5-nets", 0,
          {"vi":"Minh xem các ô xanh trong hình có gấp thành hộp lập phương kín không. Bước 1: có đủ 6 ô. Bước 2: mỗi ô thành một mặt riêng. Bước 3: đủ 6 mặt nên hộp kín. Minh làm đúng hết chưa, hay sai ở đâu?","en":"Minh checks if the green squares fold into a closed cube. Step 1: there are 6 squares. Step 2: each square makes its own face. Step 3: with 6 faces the cube is closed. Is it all correct, or where does Minh go wrong?"},
          {"vi":"Sai bước 2, vì có hai ô sẽ đè lên nhau","en":"Wrong at step 2, because two squares will overlap"},
          [{"vi":"Sai bước 1, vì hộp lập phương kín cần 8 ô","en":"Wrong at step 1, because a closed cube needs 8 squares","loi":{"vi":"Con cầm một viên xúc xắc và đếm. Nó có mấy mặt?","en":"Pick up a dice and count. How many faces has it?"}},
            {"vi":"Sai bước 3, vì hộp kín chỉ cần 5 mặt","en":"Wrong at step 3, because a closed cube needs only 5 faces","loi":{"vi":"Hộp chỉ có 5 mặt thì còn chỗ nào hở không?","en":"If a box has only 5 faces, is anywhere left open?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con cắt thử hình này bằng giấy rồi gấp. Nhìn kĩ chỗ bốn ô chụm vào một điểm.","en":"Cut this shape out of paper and fold it. Look closely where four squares meet at a point."}}],
          {"vi":"Ở mỗi góc của hình lập phương chỉ có 3 mặt gặp nhau. Hình này có chỗ 4 ô chụm một điểm, nên khi gấp có ô đè lên nhau và hộp bị hở.","en":"Only 3 faces meet at each corner of a cube. Here 4 squares meet at a point, so squares overlap when folded and the box has a gap."},
          {"loai":"luoi","dong":["###","###"],"alt":{"vi":"Hình gồm 6 ô xanh xếp thành 2 hàng, mỗi hàng 3 ô.","en":"A shape of 6 green squares in 2 rows of 3."}}),
        q("m5-ne-cube-tt6", "m5-nets", 1,
          {"vi":"Mảnh bìa xanh gấp được hộp lập phương kín, đáy là ô đầu của hàng 2. Nếu cắt ô ở hàng 3 rồi dán vào ngay dưới ô cuối của hàng 2 thì gấp lại thế nào?","en":"The green card folds into a closed cube, with the first square of row 2 as the base. If the square in row 3 is cut off and taped just below the last square of row 2, what happens when it is folded?"},
          {"vi":"Hộp vẫn kín","en":"The cube is still closed"},
          [{"vi":"Hở một mặt bên","en":"One side face is open","loi":{"vi":"Ô vừa dán nối vào mặt trên. Gấp nó xuống thì nó che mặt nào?","en":"The moved square is joined to the top. When it folds down, which face does it cover?"}},
            {"vi":"Hở mặt trên","en":"The top is open","loi":{"vi":"Đi từ đáy sang phải hai ô. Ô ấy thành mặt nào?","en":"Go two squares right from the base. Which face does that square become?"}},
            {"vi":"Hở mặt đáy","en":"The base is open","loi":{"vi":"Ô làm đáy có bị cắt đi không?","en":"Was the base square cut off?"}}],
          {"vi":"Lúc đầu ô ấy gấp từ đáy lên, che mặt trước. Khi dán vào dưới mặt trên, nó gấp xuống và cũng che đúng mặt trước. Hộp vẫn kín.","en":"At first that square folds up from the base to cover the front. Taped below the top face, it folds down and covers the same front face. The cube is still closed."},
          {"loai":"luoi","dong":[".##..","..###","..#.."],"alt":{"vi":"Lưới có 6 ô xanh: hàng 1 có hai ô, hàng 2 có ba ô bắt đầu dưới ô thứ hai của hàng 1, hàng 3 có một ô dưới ô đầu của hàng 2.","en":"A grid with 6 green squares: two in row 1, three in row 2 starting below the second one, and one in row 3 below the first square of row 2."}}),
        q("m5-ne-cube-tt7", "m5-nets", 2,
          {"vi":"Chi xem các ô xanh trong hình. Bước 1: có đủ 6 ô. Bước 2: không có chỗ nào bốn ô chụm một điểm. Bước 3: tuy không có bốn ô thẳng hàng nhưng vẫn gấp được hộp lập phương kín. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Chi looks at the green squares. Step 1: there are 6 squares. Step 2: nowhere do four squares meet at a point. Step 3: there are no four in a line, but it still folds into a closed cube. Check each step: is this work right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì hai hàng gấp lại trùng nhau, chỉ còn 3 mặt","en":"Wrong at step 1, because the two rows fold onto each other, making 3 faces","loi":{"vi":"Con gấp hàng trên thành ba mặt của hộp. Hàng dưới che ba mặt nào?","en":"Fold the top row into three faces. Which three does the bottom row cover?"}},
            {"vi":"Sai bước 2, vì chỗ nối hai hàng có bốn ô chụm lại","en":"Wrong at step 2, because four squares meet where the rows join","loi":{"vi":"Con đặt đầu bút vào từng góc ở chỗ nối. Mỗi góc có mấy ô xanh?","en":"Put a pencil tip on each corner at the join. How many green squares touch it?"}},
            {"vi":"Sai bước 3, vì phải có bốn ô thẳng hàng mới gấp được","en":"Wrong at step 3, because it needs four in a line to fold","loi":{"vi":"Con thử cắt giấy rồi gấp. Có mặt nào bị hở không?","en":"Cut it out of paper and fold it. Is any face open?"}}],
          {"vi":"Gấp thử thì mỗi ô thành một mặt riêng, hộp kín. Nhiều hình khai triển của hình lập phương không có bốn ô thẳng hàng.","en":"When folded, each square makes its own face and the cube is closed. Many nets of a cube do not have four squares in a line."},
          {"loai":"luoi","dong":["###..","..###"],"alt":{"vi":"Lưới có 6 ô xanh: hàng 1 có ba ô, hàng 2 có ba ô, ô đầu của hàng 2 nằm ngay dưới ô cuối của hàng 1.","en":"A grid with 6 green squares: three in row 1 and three in row 2, whose first square is just below the last square of row 1."}}),
        q("m5-ne-cube-tt8", "m5-nets", 3,
          {"vi":"Hình lập phương có 12 cạnh. Gấp mảnh bìa xanh thành hộp lập phương thì có cạnh là nếp gấp, có cạnh phải dán. Phải dán mấy cạnh để hộp kín?","en":"A cube has 12 edges. When the green card is folded into a cube, some edges are folds and the others must be taped. How many edges must be taped to close it?"},
          {"vi":"7 cạnh","en":"7 edges"},
          [{"vi":"5 cạnh","en":"5 edges","loi":{"vi":"Con vừa đếm chỗ hai ô dính nhau. Những chỗ ấy đã liền sẵn hay phải dán?","en":"You counted where squares are joined. Are those already joined, or do they need tape?"}},
            {"vi":"6 cạnh","en":"6 edges","loi":{"vi":"6 là số mặt. Con đếm các nếp gấp trên hình trước.","en":"6 is the number of faces. Count the folds on the picture first."}},
            {"vi":"12 cạnh","en":"12 edges","loi":{"vi":"Có cạnh nào của hộp đã liền sẵn từ mảnh bìa không?","en":"Are any edges of the box already joined on the card?"}}],
          {"vi":"Trên mảnh bìa có 5 chỗ hai ô dính nhau, đó là 5 nếp gấp. Còn lại 12 − 5 = 7 cạnh phải dán.","en":"On the card there are 5 places where two squares are joined, so there are 5 folds. The other 12 − 5 = 7 edges must be taped."},
          {"loai":"luoi","dong":[".#.","###",".#.",".#."],"alt":{"vi":"Lưới có 6 ô xanh hình chữ thập: cột giữa bốn ô, hàng 2 có thêm một ô mỗi bên.","en":"A grid with 6 green squares in a cross: four in the middle column, and one more on each side in row 2."}}),
        q("m5-ne-box-tt5", "m5-nets", 1,
          {"vi":"Nam chuẩn bị bìa làm hộp hình trụ kín, đường kính đáy 6 cm, cao 15 cm như sơ đồ. Theo con, bài của Nam thế nào?","en":"Nam plans the card for a closed cylinder box with a base diameter of 6 cm and a height of 15 cm, as the chart shows. What do you think of Nam’s work?"},
          {"vi":"Sai bước 2, vì thân phải dài bằng chu vi đáy","en":"Wrong at step 2, because it must be as long as the distance round the base"},
          [{"vi":"Sai bước 1, vì hộp hình trụ kín chỉ có một đáy","en":"Wrong at step 1, because a closed cylinder has only one base","loi":{"vi":"Con cầm một lon nước còn kín. Trên và dưới có gì?","en":"Hold an unopened drinks can. What is at the top and at the bottom?"}},
            {"vi":"Sai bước 3, vì phải lấy 6 cộng với 15","en":"Wrong at step 3, because 6 and 15 should be added","loi":{"vi":"Diện tích hình chữ nhật tính bằng phép gì?","en":"Which operation gives the area of a rectangle?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con cắt dải giấy dài 6 cm rồi quấn quanh hình tròn đường kính 6 cm. Hai đầu có gặp nhau không?","en":"Cut a strip 6 cm long and wrap it round a circle 6 cm across. Do the ends meet?"}}],
          {"vi":"Thân phải quấn hết một vòng đáy, dài khoảng 6 × 3,14 = 18,84 cm. Tấm bìa dài 6 cm chỉ bằng đoạn đi ngang qua đáy.","en":"The side must go all round the base, about 6 × 3.14 = 18.84 cm. A card 6 cm long is only as long as the way across."},
          {"loai":"day","o":[{"vi":"Hai đáy tròn, đường kính 6 cm","en":"Two circles, 6 cm across"},{"vi":"Thân: dài 6 cm, rộng 15 cm","en":"Side: 6 cm by 15 cm"},{"vi":"Thân rộng 6 × 15 = 90 cm²","en":"Side area: 6 × 15 = 90 cm²"}],"alt":{"vi":"Dãy 3 bước: Hai đáy tròn, đường kính 6 cm; Thân: dài 6 cm, rộng 15 cm; Thân rộng 6 × 15 = 90 cm².","en":"Three steps: Two circles, 6 cm across; Side: 6 cm by 15 cm; Side area: 6 × 15 = 90 cm²."}}),
        q("m5-ne-box-tt6", "m5-nets", 2,
          {"vi":"Từ tờ bìa trong bảng, An cắt bỏ ở mỗi góc một hình vuông cạnh 3 cm rồi gấp lên thành khay cao 3 cm. Nếu cắt hình vuông cạnh 4 cm thì đáy khay có số đo nào?","en":"From the card in the table, An cuts a square with 3 cm sides off each corner and folds up a tray 3 cm high. If the squares have 4 cm sides instead, what are the measurements of the base?"},
          {"vi":"12 cm và 6 cm","en":"12 cm and 6 cm"},
          [{"vi":"16 cm và 10 cm","en":"16 cm and 10 cm","loi":{"vi":"Mỗi cạnh của tờ bìa bị cắt ở mấy đầu?","en":"At how many ends is each side of the card cut?"}},
            {"vi":"14 cm và 8 cm","en":"14 cm and 8 cm","loi":{"vi":"Đây là đáy khay khi cắt góc 3 cm. Cắt sâu hơn thì đáy rộng ra hay hẹp lại?","en":"This is the base when 3 cm is cut. If you cut more, does the base grow or shrink?"}},
            {"vi":"13 cm và 7 cm","en":"13 cm and 7 cm","loi":{"vi":"Mỗi góc cắt thêm 1 cm. Một cạnh của đáy nằm giữa mấy góc?","en":"Each corner loses 1 cm more. How many corners does one side of the base lie between?"}}],
          {"vi":"Cạnh nào cũng bị cắt ở hai đầu. Dài: 20 − 4 − 4 = 12 cm; rộng: 14 − 4 − 4 = 6 cm. Khay cao hơn nhưng đáy hẹp lại.","en":"Each side is cut at both ends. Length: 20 − 4 − 4 = 12 cm; width: 14 − 4 − 4 = 6 cm. The tray is higher, but its base is smaller."},
          {"loai":"bang","cot":[{"vi":"Tờ bìa","en":"Card"},{"vi":"Số đo","en":"Measure"}],"hang":[[{"vi":"Chiều dài","en":"Length"},"20 cm"],[{"vi":"Chiều rộng","en":"Width"},"14 cm"]],"alt":{"vi":"Bảng. Tờ bìa: Chiều dài, Số đo: 20 cm; Tờ bìa: Chiều rộng, Số đo: 14 cm.","en":"Table. Card: Length, Measure: 20 cm; Card: Width, Measure: 14 cm."}}),
        q("m5-ne-box-tt7", "m5-nets", 3,
          {"vi":"Vy làm ống đựng bút hình trụ hở miệng, đường kính đáy 10 cm, cao 12 cm như sơ đồ. Nhận xét nào về bài của Vy là đúng?","en":"Vy makes an open cylinder pen pot with a base diameter of 10 cm and a height of 12 cm, as the chart shows. Which comment on Vy’s work is right?"},
          {"vi":"Sai bước 3, vì phải dán đáy vào cạnh 31,4 cm","en":"Wrong at step 3, because the base joins the 31.4 cm side"},
          [{"vi":"Sai bước 1, vì hình trụ nào cũng phải có hai đáy","en":"Wrong at step 1, because every cylinder pot needs two circles","loi":{"vi":"Ống đựng bút hở miệng. Đậy cả hai đầu thì cắm bút vào đâu?","en":"A pen pot is open at the top. If both ends are covered, where do the pens go in?"}},
            {"vi":"Sai bước 2, vì thân phải dài 10 cm, rộng 12 cm","en":"Wrong at step 2, because the side should be 10 cm by 12 cm","loi":{"vi":"10 cm là đi ngang qua đáy. Tấm bìa phải đi ngang hay đi vòng?","en":"10 cm is the way across. Must the card go across or around?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con cuộn một tờ giấy thành ống. Cạnh nào uốn thành vòng tròn, cạnh nào đứng thẳng?","en":"Roll a sheet of paper into a tube. Which side bends into a circle and which stands up?"}}],
          {"vi":"Cạnh 31,4 cm uốn thành vòng tròn nên nó mới khớp với mép đáy. Cạnh 12 cm đứng thẳng, là chiều cao của ống.","en":"The 31.4 cm side bends into the circle, so it is the one that fits the edge of the base. The 12 cm side stands up as the height."},
          {"loai":"day","o":[{"vi":"Một đáy tròn, đường kính 10 cm","en":"One circle, 10 cm across"},{"vi":"Thân: dài 31,4 cm, rộng 12 cm","en":"Side: 31.4 cm by 12 cm"},{"vi":"Dán đáy vào cạnh 12 cm","en":"Join the base to the 12 cm side"}],"alt":{"vi":"Dãy 3 bước: Một đáy tròn, đường kính 10 cm; Thân: dài 31,4 cm, rộng 12 cm; Dán đáy vào cạnh 12 cm.","en":"Three steps: One circle, 10 cm across; Side: 31.4 cm by 12 cm; Join the base to the 12 cm side."}}),
        q("m5-ne-box-tt8", "m5-nets", 0,
          {"vi":"Nhãn quấn vừa kín một vòng quanh lon là hình chữ nhật dài 31,4 cm, rộng 12 cm (bằng chiều cao lon). Nếu chồng hai lon như thế rồi quấn một nhãn chung vừa kín cả hai thì nhãn có số đo nào?","en":"A label that goes exactly once round a can is a rectangle 31.4 cm long and 12 cm wide, the height of the can. If two such cans are stacked and one label covers both exactly, what are its measurements?"},
          {"vi":"Dài 31,4 cm, rộng 24 cm","en":"31.4 cm long, 24 cm wide"},
          [{"vi":"Dài 62,8 cm, rộng 12 cm","en":"62.8 cm long, 12 cm wide","loi":{"vi":"Chồng lon lên thì vòng quanh dài thêm hay chiều cao tăng thêm?","en":"When cans are stacked, does the way round get longer, or the height?"}},
            {"vi":"Dài 62,8 cm, rộng 24 cm","en":"62.8 cm long, 24 cm wide","loi":{"vi":"Con lấy tay đi một vòng quanh hai lon chồng nhau. Vòng ấy có dài gấp đôi không?","en":"Run a finger once round the stacked cans. Is it twice as far?"}},
            {"vi":"Dài 31,4 cm, rộng 12 cm","en":"31.4 cm long, 12 cm wide","loi":{"vi":"Nhãn này che được mấy lon?","en":"How many cans does this label cover?"}}],
          {"vi":"Chồng lên thì chỉ chiều cao gấp đôi: 12 × 2 = 24 cm. Vòng quanh lon vẫn 31,4 cm.","en":"Stacking only doubles the height: 12 × 2 = 24 cm. The distance round is still 31.4 cm."})
      ]
    },
    {
      id: "toan5-tl-phan-tram", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: tỉ số phần trăm","en":"Maths 5 · Spot the slip, try a change: percentages"}, goal: GOAL,
      levels: [
        lv("m5-pc-meaning", "Phần trăm nghĩa là gì", "What a percentage means"),
        lv("m5-pc-apply", "Dùng phần trăm trong việc thật", "Percentages in real tasks")
      ],
      questions: [
        q("m5-pc-meaning-tt5", "m5-percent", 2,
          {"vi":"Khoa viết 3/50 thành phần trăm rồi thành số thập phân như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Khoa writes 3/50 as a percentage and then as a decimal, as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 3, vì 6% là 6 phần trăm, tức 0,06","en":"Wrong at step 3, because 6% is 6 hundredths, or 0.06"},
          [{"vi":"Sai bước 1, vì phải viết là 3/100","en":"Wrong at step 1, because it should be 3/100","loi":{"vi":"Mẫu số từ 50 thành 100 là nhân 2. Tử số thì sao?","en":"The bottom goes from 50 to 100, which is times 2. What about the top?"}},
            {"vi":"Sai bước 2, vì phải viết là 0,06%","en":"Wrong at step 2, because it should be 0.06%","loi":{"vi":"Phần trăm nghĩa là mấy phần của 100. Ở đây có mấy phần?","en":"A percentage says how many parts out of 100. How many are there here?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"0,6 là mấy phần mười? Con so nó với một nửa, rồi so 3/50 với một nửa.","en":"How many tenths is 0.6? Compare it with a half, then compare 3/50 with a half."}}],
          {"vi":"3/50 = 6/100 = 6% = 0,06. Còn 0,6 = 60%, hơn cả một nửa.","en":"3/50 = 6/100 = 6% = 0.06. But 0.6 = 60%, which is more than half."},
          {"loai":"day","o":[{"vi":"3/50 = 6/100","en":"3/50 = 6/100"},{"vi":"6/100 = 6%","en":"6/100 = 6%"},{"vi":"6% = 0,6","en":"6% = 0.6"}],"alt":{"vi":"Dãy 3 bước: 3/50 = 6/100; 6/100 = 6%; 6% = 0,6.","en":"Three steps: 3/50 = 6/100; 6/100 = 6%; 6% = 0.6."}}),
        q("m5-pc-meaning-tt6", "m5-percent", 3,
          {"vi":"Lưới có 50 ô bằng nhau, phần đã tô chiếm 30%. Nếu tô thêm 5 ô nữa thì phần đã tô chiếm bao nhiêu phần trăm?","en":"The grid has 50 equal squares and 30% is coloured. If 5 more squares are coloured, what percentage is coloured?"},
          {"vi":"40%","en":"40%"},
          [{"vi":"35%","en":"35%","loi":{"vi":"Cách này coi mỗi ô là 1%. Lưới này có 100 ô không?","en":"This counts each square as 1%. Does this grid have 100 squares?"}},
            {"vi":"20%","en":"20%","loi":{"vi":"20 là số ô đã tô. 20 ô trong 50 ô là bao nhiêu phần của 100?","en":"20 is the number of coloured squares. What is 20 out of 50 as parts of 100?"}},
            {"vi":"45%","en":"45%","loi":{"vi":"Con đếm xem 5 ô ấy chiếm mấy hàng của lưới, rồi mỗi hàng là bao nhiêu phần trăm.","en":"See how many rows those 5 squares fill, then what percentage each row is."}}],
          {"vi":"Lưới có 50 ô nên mỗi ô là 2%. Tô thêm 5 ô là thêm 10%: 30% + 10% = 40%. Kiểm lại: 20/50 = 40/100.","en":"With 50 squares, each one is 2%. Colouring 5 more adds 10%: 30% + 10% = 40%. Check: 20/50 = 40/100."},
          {"loai":"luoi","dong":["#####.....","#####.....","#####.....","..........",".........."],"alt":{"vi":"Lưới 5 hàng, mỗi hàng 10 ô. Ba hàng đầu, mỗi hàng tô 5 ô.","en":"A grid of 5 rows of 10 squares. In each of the first three rows, 5 squares are coloured."}}),
        q("m5-pc-meaning-tt7", "m5-percent", 1,
          {"vi":"Lan so sánh 8% với 0,1 như sơ đồ. Nhận xét nào về bài của Lan là đúng?","en":"Lan compares 8% with 0.1 as the chart shows. Which comment on Lan’s work is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì 8% phải là 0,8","en":"Wrong at step 1, because 8% should be 0.8","loi":{"vi":"0,8 là 80 phần trăm hay 8 phần trăm?","en":"Is 0.8 eighty hundredths or eight hundredths?"}},
            {"vi":"Sai bước 2, vì 0,1 phải là 1%","en":"Wrong at step 2, because 0.1 should be 1%","loi":{"vi":"Lấy một băng giấy chia 10 phần, tô 1 phần. Nếu chia 100 phần thì là mấy phần?","en":"Split a strip into 10 and colour 1. If it were split into 100, how many parts would that be?"}},
            {"vi":"Sai bước 3, vì 8 lớn hơn 1 nên 8% lớn hơn","en":"Wrong at step 3, because 8 beats 1, so 8% is greater","loi":{"vi":"Chữ số 8 và chữ số 1 ở đây có cùng một hàng không?","en":"Are the digits 8 and 1 in the same place here?"}}],
          {"vi":"Đưa về cùng một dạng rồi mới so: 8% với 10%, hoặc 0,08 với 0,10. Cách nào cũng thấy 8% nhỏ hơn.","en":"Change both to the same form first: 8% and 10%, or 0.08 and 0.10. Either way, 8% is smaller."},
          {"loai":"day","o":[{"vi":"8% = 0,08","en":"8% = 0.08"},{"vi":"0,1 = 10%","en":"0.1 = 10%"},{"vi":"8% nhỏ hơn 0,1","en":"8% is less than 0.1"}],"alt":{"vi":"Dãy 3 bước: 8% = 0,08; 0,1 = 10%; 8% nhỏ hơn 0,1.","en":"Three steps: 8% = 0.08; 0.1 = 10%; 8% is less than 0.1."}}),
        q("m5-pc-meaning-tt8", "m5-percent", 0,
          {"vi":"Một băng giấy chia thành 20 phần bằng nhau, đã tô xanh 8 phần. Nếu gập để mỗi phần chia đôi thành hai phần bằng nhau thì phần xanh chiếm bao nhiêu phần trăm băng giấy?","en":"A paper strip is split into 20 equal parts and 8 are blue. If it is folded so that every part is split into two equal parts, what percentage of the strip is blue?"},
          {"vi":"40%","en":"40%"},
          [{"vi":"20%","en":"20%","loi":{"vi":"Băng giấy có 40 phần nhỏ. Lúc này có mấy phần nhỏ màu xanh?","en":"The strip now has 40 small parts. How many of them are blue?"}},
            {"vi":"80%","en":"80%","loi":{"vi":"Số phần xanh gấp đôi. Băng giấy có xanh nhiều hơn trước không?","en":"There are twice as many blue parts. Is more of the strip blue than before?"}},
            {"vi":"16%","en":"16%","loi":{"vi":"16 là số phần nhỏ màu xanh. Cả băng giấy có 100 phần không?","en":"16 is the number of small blue parts. Does the strip have 100 parts?"}}],
          {"vi":"Lúc đầu 8/20 = 40/100 = 40%. Chia nhỏ hơn thì được 16/40, vẫn là 40%. Không tô thêm nên phần trăm không đổi.","en":"At first 8/20 = 40/100 = 40%. With smaller parts it is 16/40, still 40%. Nothing more is coloured, so the percentage stays."}),
        q("m5-pc-apply-tt5", "m5-percent", 3,
          {"vi":"Đèn bàn giá 400 000 đồng, giảm 20%, rồi giảm tiếp 10% trên giá đã giảm. Hùng tính giá cuối như sơ đồ. Hùng làm đúng hết chưa, hay sai ở đâu?","en":"A lamp costs 400 000 dong. It is cut by 20%, then by 10% of the new price. Hung works out the final price as the chart shows. Is it all correct, or where does Hung go wrong?"},
          {"vi":"Sai bước 1, vì lần sau giảm trên giá đã thấp hơn","en":"Wrong at step 1, because the second cut is on a lower price"},
          [{"vi":"Sai bước 2, vì 30% phải là 30 000 đồng","en":"Wrong at step 2, because 30% should be 30 000 dong","loi":{"vi":"10% của 400 000 đồng là bao nhiêu? 30% gấp mấy lần số ấy?","en":"What is 10% of 400 000 dong? How many times that is 30%?"}},
            {"vi":"Sai bước 3, vì phải trả 120 000 đồng","en":"Wrong at step 3, because the price should be 120 000 dong","loi":{"vi":"120 000 đồng là tiền được bớt hay tiền phải trả?","en":"Is 120 000 dong the money taken off or the money to pay?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con tính giá sau lần giảm thứ nhất trước. 10% của giá ấy là bao nhiêu?","en":"Find the price after the first cut. What is 10% of that price?"}}],
          {"vi":"Lần một bớt 80 000 đồng, còn 320 000 đồng. Lần hai bớt 10% của 320 000 đồng là 32 000 đồng, còn 288 000 đồng.","en":"The first cut takes off 80 000 dong, leaving 320 000. The second takes 10% of 320 000, which is 32 000, leaving 288 000 dong."},
          {"loai":"day","o":[{"vi":"20% + 10% = 30%","en":"20% + 10% = 30%"},{"vi":"30% là 120 000 đồng","en":"30% is 120 000 dong"},{"vi":"Còn 280 000 đồng","en":"280 000 dong left"}],"alt":{"vi":"Dãy 3 bước: 20% + 10% = 30%; 30% là 120 000 đồng; Còn 280 000 đồng.","en":"Three steps: 20% + 10% = 30%; 30% is 120 000 dong; 280 000 dong left."}}),
        q("m5-pc-apply-tt6", "m5-percent", 1,
          {"vi":"Biểu đồ ghi số truyện ba lớp góp, trong đó lớp 5B góp 45%. Nếu lớp 5A góp thêm 50 quyển, hai lớp kia như cũ, thì lớp 5B chiếm bao nhiêu phần trăm?","en":"The chart shows the books three classes gave, and 5B gave 45% of them. If 5A gives 50 more books and the others give no more, what percentage did 5B give?"},
          {"vi":"30%","en":"30%"},
          [{"vi":"45%","en":"45%","loi":{"vi":"Lớp 5B vẫn góp 45 quyển. Tổng số truyện có còn như cũ không?","en":"5B still gave 45 books. Is the total the same as before?"}},
            {"vi":"22,5%","en":"22.5%","loi":{"vi":"Số này đúng khi tổng gấp đôi. Tổng mới là bao nhiêu quyển?","en":"This is right if the total doubles. What is the new total?"}},
            {"vi":"50%","en":"50%","loi":{"vi":"50 là số quyển góp thêm. Đề bài hỏi về lớp nào?","en":"50 is the number of extra books. Which class is the question about?"}}],
          {"vi":"Tổng từ 100 quyển thành 150 quyển. Lớp 5B vẫn có 45 quyển: 45 : 150 = 0,3 = 30%. Số quyển không đổi mà phần trăm giảm.","en":"The total goes from 100 to 150 books. 5B still has 45: 45 ÷ 150 = 0.3 = 30%. The number stays, but the percentage drops."},
          {"loai":"cot","donVi":{"vi":"quyển","en":"books"},"vach":10,"cot":[{"so":30,"nhan":{"vi":"5A","en":"5A"}},{"so":45,"nhan":{"vi":"5B","en":"5B"}},{"so":25,"nhan":{"vi":"5C","en":"5C"}}],"alt":{"vi":"Biểu đồ cột, đơn vị quyển, mỗi vạch 10: 5A 30, 5B 45, 5C 25.","en":"Bar chart in books, 10 per mark: 5A 30, 5B 45, 5C 25."}}),
        q("m5-pc-apply-tt7", "m5-percent", 0,
          {"vi":"Hôm qua tiệm bán 40 chiếc bánh, hôm nay bán 50 chiếc. Tú tính xem số bánh tăng bao nhiêu phần trăm so với hôm qua. Theo con, bài của Tú thế nào?","en":"A shop sold 40 cakes yesterday and 50 today. Tu works out the percentage increase compared with yesterday. What do you think of Tu’s work?"},
          {"vi":"Sai bước 2, vì phải so với hôm qua: 10 : 40","en":"Wrong at step 2, because compare with yesterday: 10 ÷ 40"},
          [{"vi":"Sai bước 1, vì phải lấy 40 + 50 = 90","en":"Wrong at step 1, because it should be 40 + 50 = 90","loi":{"vi":"Muốn biết bán thêm bao nhiêu thì cộng hay trừ?","en":"To find how many more were sold, do you add or subtract?"}},
            {"vi":"Sai bước 3, vì thêm 10 chiếc tức là tăng 10%","en":"Wrong at step 3, because 10 more cakes means 10% more","loi":{"vi":"Điều này đúng khi hôm qua bán bao nhiêu chiếc?","en":"How many cakes yesterday would make this true?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con thử lại: lấy 20% của 40 chiếc rồi cộng vào 40. Có ra 50 không?","en":"Check it: find 20% of 40 and add it to 40. Do you get 50?"}}],
          {"vi":"So với hôm qua thì lấy 40 làm 100%: 10 : 40 = 0,25 = 25%. Thử lại: 25% của 40 là 10, và 40 + 10 = 50.","en":"Compared with yesterday, 40 is the 100%: 10 ÷ 40 = 0.25 = 25%. Check: 25% of 40 is 10, and 40 + 10 = 50."},
          {"loai":"day","o":[{"vi":"Bán thêm: 50 − 40 = 10 chiếc","en":"More sold: 50 − 40 = 10"},{"vi":"10 : 50 = 0,2","en":"10 ÷ 50 = 0.2"},{"vi":"Tăng 20%","en":"20% more"}],"alt":{"vi":"Dãy 3 bước: Bán thêm: 50 − 40 = 10 chiếc; 10 : 50 = 0,2; Tăng 20%.","en":"Three steps: More sold: 50 − 40 = 10; 10 ÷ 50 = 0.2; 20% more."}}),
        q("m5-pc-apply-tt8", "m5-percent", 2,
          {"vi":"Biểu đồ tranh ghi số hộp sữa trên ba kệ. Nếu bán hết sữa ở kệ 1 thì kệ 2 chiếm bao nhiêu phần trăm số sữa còn lại?","en":"The picture chart shows the milk cartons on three shelves. If all the milk on shelf 1 is sold, what percentage of the milk left is on shelf 2?"},
          {"vi":"50%","en":"50%"},
          [{"vi":"40%","en":"40%","loi":{"vi":"Đây là phần của kệ 2 lúc chưa bán. Bán rồi thì tổng còn bao nhiêu?","en":"This was shelf 2’s share before. What is the total after the sale?"}},
            {"vi":"60%","en":"60%","loi":{"vi":"Cách này dồn cả phần của kệ 1 cho kệ 2. Kệ 3 thì sao?","en":"This gives all of shelf 1’s share to shelf 2. What about shelf 3?"}},
            {"vi":"20%","en":"20%","loi":{"vi":"20 là số hộp ở kệ 2. Con so nó với số hộp còn lại.","en":"20 is the number of cartons on shelf 2. Compare it with the cartons left."}}],
          {"vi":"Kệ 2 và kệ 3 đều có 20 hộp, còn lại 40 hộp. Kệ 2 chiếm 20 : 40 = 50%. Lúc đầu nó chỉ chiếm 20 : 50 = 40%.","en":"Shelves 2 and 3 each have 20 cartons, so 40 are left. Shelf 2 has 20 ÷ 40 = 50%. Before, it had only 20 ÷ 50 = 40%."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"hộp","en":"cartons"},"hang":[{"soHinh":2,"nhan":{"vi":"Kệ 1","en":"Shelf 1"}},{"soHinh":4,"nhan":{"vi":"Kệ 2","en":"Shelf 2"}},{"soHinh":4,"nhan":{"vi":"Kệ 3","en":"Shelf 3"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 5 hộp: Kệ 1 2 hình, Kệ 2 4 hình, Kệ 3 4 hình.","en":"Picture chart, each picture is 5 cartons: Shelf 1 2 pictures, Shelf 2 4 pictures, Shelf 3 4 pictures."}})
      ]
    },
    {
      id: "toan5-tl-quat-tron", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: biểu đồ hình quạt tròn","en":"Maths 5 · Spot the slip, try a change: pie charts"}, goal: GOAL,
      levels: [
        lv("m5-pi-read", "Đọc biểu đồ hình quạt tròn", "Reading pie charts"),
        lv("m5-pi-calc", "Tính số lượng từ biểu đồ", "Finding amounts from a chart")
      ],
      questions: [
        q("m5-pi-read-tt5", "m5-pie-charts", 3,
          {"vi":"Bảng ghi các phần của một biểu đồ hình quạt tròn. Minh nhận xét. Bước 1: bóng đá chiếm hơn nửa hình tròn. Bước 2: bơi và cầu lông gộp lại lớn hơn bóng đá. Bước 3: cầu lông chiếm một phần năm hình tròn. Minh làm đúng hết chưa, hay sai ở đâu?","en":"The table lists the parts of a pie chart. Minh says: Step 1: football takes more than half the circle. Step 2: swimming and badminton together are bigger than football. Step 3: badminton is one fifth of the circle. Is it all correct, or where does Minh go wrong?"},
          {"vi":"Sai bước 1, vì nửa hình tròn là 50%","en":"Wrong at step 1, because half the circle is 50%"},
          [{"vi":"Sai bước 2, vì bóng đá vẫn là phần lớn nhất","en":"Wrong at step 2, because football is still the biggest part","loi":{"vi":"Bóng đá lớn hơn từng phần. Còn khi gộp hai phần kia lại thì sao?","en":"Football beats each part alone. What about the other two together?"}},
            {"vi":"Sai bước 3, vì cầu lông phải là một phần tư","en":"Wrong at step 3, because badminton should be one quarter","loi":{"vi":"Một phần tư hình tròn là bao nhiêu phần trăm?","en":"What percentage is a quarter of the circle?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con vẽ một đường qua tâm chia đôi hình tròn. Mỗi nửa là bao nhiêu phần trăm?","en":"Draw a line through the centre to halve the circle. What percentage is each half?"}}],
          {"vi":"45% chưa tới 50% nên bóng đá chưa được nửa hình tròn, dù là phần lớn nhất. Bơi và cầu lông gộp lại là 55%.","en":"45% is below 50%, so football is not half the circle, even though it is the biggest part. Swimming and badminton together are 55%."},
          {"loai":"bang","cot":[{"vi":"Môn","en":"Sport"},{"vi":"Phần","en":"Share"}],"hang":[[{"vi":"Bóng đá","en":"Football"},"45%"],[{"vi":"Bơi","en":"Swimming"},"35%"],[{"vi":"Cầu lông","en":"Badminton"},"20%"]],"alt":{"vi":"Bảng. Môn: Bóng đá, Phần: 45%; Môn: Bơi, Phần: 35%; Môn: Cầu lông, Phần: 20%.","en":"Table. Sport: Football, Share: 45%; Sport: Swimming, Share: 35%; Sport: Badminton, Share: 20%."}}),
        q("m5-pi-read-tt6", "m5-pie-charts", 0,
          {"vi":"Lớp vẽ biểu đồ hình quạt tròn cho bảng này. Nếu hình tròn đã chia sẵn thành 20 phần bằng nhau thì phải tô mấy phần cho phở?","en":"A class draws a pie chart for this table. If the circle is already split into 20 equal parts, how many parts must be coloured for pho?"},
          {"vi":"7 phần","en":"7 parts"},
          [{"vi":"35 phần","en":"35 parts","loi":{"vi":"Hình tròn này có đủ 35 phần để tô không?","en":"Does this circle have 35 parts to colour?"}},
            {"vi":"5 phần","en":"5 parts","loi":{"vi":"Mỗi phần là 5%. Cần mấy phần như thế cho phở?","en":"Each part is 5%. How many such parts does pho need?"}},
            {"vi":"3 phần rưỡi","en":"3 and a half parts","loi":{"vi":"Số này đúng khi hình tròn chia thành 10 phần. Ở đây chia thành mấy phần?","en":"This works if the circle has 10 parts. How many has this one?"}}],
          {"vi":"Cả hình tròn là 100%, chia 20 phần thì mỗi phần 5%. Phở chiếm 35% nên tô 35 : 5 = 7 phần.","en":"The whole circle is 100%, so each of the 20 parts is 5%. Pho has 35%, so colour 35 ÷ 5 = 7 parts."},
          {"loai":"bang","cot":[{"vi":"Món sáng","en":"Breakfast"},{"vi":"Phần","en":"Share"}],"hang":[[{"vi":"Phở","en":"Pho"},"35%"],[{"vi":"Cơm","en":"Rice"},"40%"],[{"vi":"Bánh mì","en":"Bread"},"25%"]],"alt":{"vi":"Bảng. Món sáng: Phở, Phần: 35%; Món sáng: Cơm, Phần: 40%; Món sáng: Bánh mì, Phần: 25%.","en":"Table. Breakfast: Pho, Share: 35%; Breakfast: Rice, Share: 40%; Breakfast: Bread, Share: 25%."}}),
        q("m5-pi-read-tt7", "m5-pie-charts", 1,
          {"vi":"Biểu đồ hình quạt tròn về mùa yêu thích có: xuân 35%, hạ 25%, thu 20%, còn lại là đông. Hà tìm phần mùa đông như sơ đồ. Theo con, bài của Hà thế nào?","en":"A pie chart of favourite seasons has spring 35%, summer 25%, autumn 20% and the rest winter. Ha finds the winter part as the chart shows. What do you think of Ha’s work?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì chỉ cộng hai phần lớn nhất","en":"Wrong at step 1, because only the two biggest parts are added","loi":{"vi":"Phần còn lại là phần nằm ngoài mấy mùa đã biết?","en":"The rest lies outside how many known seasons?"}},
            {"vi":"Sai bước 2, vì phải chia đều 100% cho bốn mùa","en":"Wrong at step 2, because 100% should be shared equally by four","loi":{"vi":"Ba mùa kia có bằng nhau không? Vậy mùa đông có chắc bằng 25% không?","en":"Are the other three equal? So must winter be 25%?"}},
            {"vi":"Sai bước 3, vì phần còn lại bao giờ cũng nhỏ nhất","en":"Wrong at step 3, because the rest is always the smallest","loi":{"vi":"Con so 20% của mùa đông với từng mùa kia.","en":"Compare winter’s 20% with each of the others."}}],
          {"vi":"Cả hình tròn là 100%. Ba mùa đã biết chiếm 80% nên mùa đông chiếm 20%, bằng mùa thu.","en":"The whole circle is 100%. The three known seasons take 80%, so winter takes 20%, the same as autumn."},
          {"loai":"day","o":[{"vi":"35% + 25% + 20% = 80%","en":"35% + 25% + 20% = 80%"},{"vi":"Đông: 100% − 80% = 20%","en":"Winter: 100% − 80% = 20%"},{"vi":"Đông rộng bằng thu","en":"Winter is as big as autumn"}],"alt":{"vi":"Dãy 3 bước: 35% + 25% + 20% = 80%; Đông: 100% − 80% = 20%; Đông rộng bằng thu.","en":"Three steps: 35% + 25% + 20% = 80%; Winter: 100% − 80% = 20%; Winter is as big as autumn."}}),
        q("m5-pi-read-tt8", "m5-pie-charts", 2,
          {"vi":"Bảng ghi các phần của biểu đồ hình quạt tròn về việc cả khối làm cuối tuần. Một phần ba số bạn đọc sách là đọc truyện tranh. Nhóm đọc truyện tranh chiếm bao nhiêu phần trăm cả khối?","en":"The table lists the parts of a pie chart about what a whole year group does at weekends. One third of the readers read comics. What percentage of the year group reads comics?"},
          {"vi":"15%","en":"15%"},
          [{"vi":"33%","en":"33%","loi":{"vi":"Một phần ba của cả khối hay của nhóm đọc sách?","en":"One third of the whole year group, or of the readers?"}},
            {"vi":"42%","en":"42%","loi":{"vi":"Cách này bớt đi 3. Tìm một phần ba thì làm phép gì?","en":"This takes away 3. Which operation finds one third?"}},
            {"vi":"30%","en":"30%","loi":{"vi":"Đây là phần các bạn đọc sách nhưng không đọc truyện tranh.","en":"This is the readers who do not read comics."}}],
          {"vi":"Lấy phần đọc sách chia ba: 45% : 3 = 15% cả khối. Hai phần kia không đổi, tổng vẫn là 100%.","en":"Split the reading part into three: 45% ÷ 3 = 15% of the year group. The other parts stay, and the total is still 100%."},
          {"loai":"bang","cot":[{"vi":"Việc làm","en":"Activity"},{"vi":"Phần","en":"Share"}],"hang":[[{"vi":"Đọc sách","en":"Reading"},"45%"],[{"vi":"Thể thao","en":"Sport"},"35%"],[{"vi":"Âm nhạc","en":"Music"},"20%"]],"alt":{"vi":"Bảng. Việc làm: Đọc sách, Phần: 45%; Việc làm: Thể thao, Phần: 35%; Việc làm: Âm nhạc, Phần: 20%.","en":"Table. Activity: Reading, Share: 45%; Activity: Sport, Share: 35%; Activity: Music, Share: 20%."}}),
        q("m5-pi-calc-tt5", "m5-pie-charts", 0,
          {"vi":"Trên biểu đồ hình quạt tròn của thư viện, sách khoa học chiếm 40%, sách văn học chiếm 30%. Sách khoa học nhiều hơn 12 cuốn. Quân tìm tổng số sách như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"In a library’s pie chart, science books take 40% and story books 30%. There are 12 more science books. Quan finds the total as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 3, vì 100% chỉ gấp 10 lần 10%","en":"Wrong at step 3, because 100% is only 10 times 10%"},
          [{"vi":"Sai bước 1, vì phải lấy 40% + 30% = 70%","en":"Wrong at step 1, because it should be 40% + 30% = 70%","loi":{"vi":"12 cuốn là tổng hay là phần hơn của hai loại sách?","en":"Is 12 the total of the two kinds, or how many more?"}},
            {"vi":"Sai bước 2, vì 10% phải là 10 cuốn","en":"Wrong at step 2, because 10% should be 10 books","loi":{"vi":"Điều này chỉ đúng khi thư viện có bao nhiêu cuốn?","en":"How many books must the library have for this to be true?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con thử lại: lấy 10% của 1 200 cuốn. Có ra 12 cuốn không?","en":"Check it: find 10% of 1 200 books. Do you get 12?"}}],
          {"vi":"10% là 12 cuốn thì 100% là 12 × 10 = 120 cuốn. Thử lại: 48 cuốn khoa học, 36 cuốn văn học, hơn nhau 12 cuốn.","en":"If 10% is 12 books, then 100% is 12 × 10 = 120. Check: 48 science and 36 story books, a difference of 12."},
          {"loai":"day","o":[{"vi":"Hơn nhau: 40% − 30% = 10%","en":"Difference: 40% − 30% = 10%"},{"vi":"10% là 12 cuốn","en":"10% is 12 books"},{"vi":"100% là 12 × 100 = 1 200 cuốn","en":"100% is 12 × 100 = 1 200"}],"alt":{"vi":"Dãy 3 bước: Hơn nhau: 40% − 30% = 10%; 10% là 12 cuốn; 100% là 12 × 100 = 1 200 cuốn.","en":"Three steps: Difference: 40% − 30% = 10%; 10% is 12 books; 100% is 12 × 100 = 1 200."}}),
        q("m5-pi-calc-tt6", "m5-pie-charts", 3,
          {"vi":"Mỗi năm vườn vẽ một biểu đồ hình quạt tròn, số liệu ghi trong bảng. Từ năm ngoái sang năm nay, số cây cam thay đổi thế nào?","en":"A garden draws a pie chart each year, with the data in the table. How did the number of orange trees change from last year to this year?"},
          {"vi":"Tăng 8 cây","en":"8 more trees"},
          [{"vi":"Giảm 10 cây","en":"10 fewer trees","loi":{"vi":"Phần trăm giảm 10. Số cây thì con tính riêng từng năm xem.","en":"The percentage drops by 10. Work out the trees for each year."}},
            {"vi":"Tăng 40 cây","en":"40 more trees","loi":{"vi":"40 là số cây cả vườn tăng thêm. Có phải toàn cây cam không?","en":"40 is how many trees the whole garden gained. Are they all orange trees?"}},
            {"vi":"Giảm 8 cây","en":"8 fewer trees","loi":{"vi":"Con tính lại số cây cam mỗi năm. Năm nào nhiều hơn?","en":"Work out the orange trees for each year again. Which year has more?"}}],
          {"vi":"Năm ngoái: 50% của 80 là 40 cây. Năm nay: 40% của 120 là 48 cây. Phần quạt hẹp lại mà số cây vẫn tăng 8, vì cả vườn đông hơn.","en":"Last year: 50% of 80 is 40 trees. This year: 40% of 120 is 48. The slice got narrower, yet there are 8 more trees, because the garden grew."},
          {"loai":"bang","cot":[{"vi":"Năm","en":"Year"},{"vi":"Cả vườn","en":"All trees"},{"vi":"Phần cam","en":"Orange share"}],"hang":[[{"vi":"Năm ngoái","en":"Last year"},{"vi":"80 cây","en":"80 trees"},"50%"],[{"vi":"Năm nay","en":"This year"},{"vi":"120 cây","en":"120 trees"},"40%"]],"alt":{"vi":"Bảng. Năm: Năm ngoái, Cả vườn: 80 cây, Phần cam: 50%; Năm: Năm nay, Cả vườn: 120 cây, Phần cam: 40%.","en":"Table. Year: Last year, All trees: 80 trees, Orange share: 50%; Year: This year, All trees: 120 trees, Orange share: 40%."}}),
        q("m5-pi-calc-tt7", "m5-pie-charts", 2,
          {"vi":"Tiệm làm 300 chiếc bánh. Trên biểu đồ hình quạt tròn, bánh đậu xanh chiếm 45%, bánh thập cẩm chiếm 30%, còn lại là bánh hạt sen. Ngọc tính số bánh hạt sen như sơ đồ. Nhận xét nào về bài của Ngọc là đúng?","en":"A shop makes 300 cakes. In its pie chart, mung bean cakes take 45%, mixed-nut cakes 30%, and the rest are lotus seed cakes. Ngoc works out the lotus seed cakes as the chart shows. Which comment on Ngoc’s work is right?"},
          {"vi":"Sai bước 1, vì phải lấy 100% trừ cả hai phần kia","en":"Wrong at step 1, because take both other parts from 100%"},
          [{"vi":"Sai bước 2, vì 10% phải là 3 chiếc","en":"Wrong at step 2, because 10% should be 3 cakes","loi":{"vi":"10% là một phần mười hay một phần trăm của 300?","en":"Is 10% one tenth or one hundredth of 300?"}},
            {"vi":"Sai bước 3, vì 15% phải là 60 chiếc","en":"Wrong at step 3, because 15% should be 60 cakes","loi":{"vi":"10% là 30 chiếc. Vậy 5% là bao nhiêu chiếc?","en":"10% is 30 cakes. So how many is 5%?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con cộng ba phần của biểu đồ lại. Có đủ cả hình tròn không?","en":"Add the three parts of the chart. Do they fill the whole circle?"}}],
          {"vi":"Hạt sen: 100% − 45% − 30% = 25%. Vậy có 300 : 4 = 75 chiếc. Lấy 45% − 30% chỉ cho biết hai phần ấy hơn kém nhau.","en":"Lotus seed: 100% − 45% − 30% = 25%, so 300 ÷ 4 = 75 cakes. 45% − 30% only tells how those two parts differ."},
          {"loai":"day","o":[{"vi":"Hạt sen: 45% − 30% = 15%","en":"Lotus: 45% − 30% = 15%"},{"vi":"10% của 300 là 30 chiếc","en":"10% of 300 is 30 cakes"},{"vi":"15% là 30 + 15 = 45 chiếc","en":"15% is 30 + 15 = 45 cakes"}],"alt":{"vi":"Dãy 3 bước: Hạt sen: 45% − 30% = 15%; 10% của 300 là 30 chiếc; 15% là 30 + 15 = 45 chiếc.","en":"Three steps: Lotus: 45% − 30% = 15%; 10% of 300 is 30 cakes; 15% is 30 + 15 = 45 cakes."}}),
        q("m5-pi-calc-tt8", "m5-pie-charts", 1,
          {"vi":"Lớp có 400 000 đồng đi dã ngoại, biểu đồ hình quạt tròn được vẽ từ bảng. Nếu đổi phần của nước uống và trò chơi cho nhau thì tiền nước uống thay đổi thế nào?","en":"A class has 400 000 dong for a trip, and its pie chart is drawn from the table. If the shares for drinks and games are swapped, how does the money for drinks change?"},
          {"vi":"Tăng 40 000 đồng","en":"40 000 dong more"},
          [{"vi":"Tăng 10 000 đồng","en":"10 000 dong more","loi":{"vi":"Phần nước uống tăng 10%. 10% của 400 000 đồng là bao nhiêu?","en":"The drinks share grows by 10%. What is 10% of 400 000 dong?"}},
            {"vi":"Tăng 120 000 đồng","en":"120 000 dong more","loi":{"vi":"Đây là tiền nước uống sau khi đổi. Trước đó đã có bao nhiêu?","en":"This is the money for drinks after the swap. How much was there before?"}},
            {"vi":"Giảm 40 000 đồng","en":"40 000 dong less","loi":{"vi":"Con đọc lại bảng: phần nào lớn hơn, nước uống hay trò chơi?","en":"Read the table again: which share is bigger, drinks or games?"}}],
          {"vi":"Nước uống từ 20% lên 30%, tức từ 80 000 đồng lên 120 000 đồng, tăng 40 000 đồng. Trò chơi giảm đúng bấy nhiêu, ăn trưa không đổi.","en":"Drinks go from 20% to 30%, or from 80 000 to 120 000 dong, which is 40 000 more. Games lose the same amount and lunch stays."},
          {"loai":"bang","cot":[{"vi":"Khoản","en":"Item"},{"vi":"Phần","en":"Share"}],"hang":[[{"vi":"Ăn trưa","en":"Lunch"},"50%"],[{"vi":"Nước uống","en":"Drinks"},"20%"],[{"vi":"Trò chơi","en":"Games"},"30%"]],"alt":{"vi":"Bảng. Khoản: Ăn trưa, Phần: 50%; Khoản: Nước uống, Phần: 20%; Khoản: Trò chơi, Phần: 30%.","en":"Table. Item: Lunch, Share: 50%; Item: Drinks, Share: 20%; Item: Games, Share: 30%."}})
      ]
    },
    {
      id: "toan5-tl-tong-ti", title: {"vi":"Toán 5 · Tìm chỗ nhầm, thử đổi: tổng và tỉ số","en":"Maths 5 · Spot the slip, try a change: totals and ratios"}, goal: GOAL,
      levels: [
        lv("m5-sr-solve", "Tìm hai số khi biết tổng và tỉ số", "Two numbers from a total and a ratio"),
        lv("m5-sr-reason", "Khi nào cộng số phần, thử lại đáp số", "When to add parts, and checking")
      ],
      questions: [
        q("m5-sr-solve-tt5", "m5-sum-ratio", 1,
          {"vi":"Sân hình chữ nhật có chu vi 80 m, chiều rộng và chiều dài có tỉ số 3 : 5. Bảo tìm chiều rộng như sơ đồ. Bảo làm đúng hết chưa, hay sai ở đâu?","en":"A rectangular yard has a perimeter of 80 m. Its width and length are in the ratio 3 : 5. Bao finds the width as the chart shows. Is it all correct, or where does Bao go wrong?"},
          {"vi":"Sai bước 1, vì 80 m là hai lần dài và rộng","en":"Wrong at step 1, because 80 m is twice length plus width"},
          [{"vi":"Sai bước 2, vì phải chia cho 5 − 3 = 2 phần","en":"Wrong at step 2, because it should be divided by 5 − 3 = 2","loi":{"vi":"Đề cho biết hai cạnh cộng lại hay hơn kém nhau?","en":"Does the question give the sides added, or their difference?"}},
            {"vi":"Sai bước 3, vì chiều rộng phải là 5 phần","en":"Wrong at step 3, because the width should be 5 parts","loi":{"vi":"Chiều rộng là cạnh ngắn hay cạnh dài?","en":"Is the width the shorter side or the longer one?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con tìm luôn chiều dài rồi đi một vòng quanh sân. Có đúng 80 m không?","en":"Find the length too, then go once round the yard. Is it 80 m?"}}],
          {"vi":"Dài và rộng cộng lại là 80 : 2 = 40 m. Một phần: 40 : 8 = 5 m. Rộng 15 m, dài 25 m, đi một vòng đúng 80 m.","en":"Length plus width is 80 ÷ 2 = 40 m. One part is 40 ÷ 8 = 5 m. The width is 15 m and the length 25 m, which makes 80 m all round."},
          {"loai":"day","o":[{"vi":"Dài và rộng cộng lại: 80 m","en":"Length plus width: 80 m"},{"vi":"80 : (3 + 5) = 10 m","en":"80 ÷ (3 + 5) = 10 m"},{"vi":"Rộng: 10 × 3 = 30 m","en":"Width: 10 × 3 = 30 m"}],"alt":{"vi":"Dãy 3 bước: Dài và rộng cộng lại: 80 m; 80 : (3 + 5) = 10 m; Rộng: 10 × 3 = 30 m.","en":"Three steps: Length plus width: 80 m; 80 ÷ (3 + 5) = 10 m; Width: 10 × 3 = 30 m."}}),
        q("m5-sr-solve-tt6", "m5-sum-ratio", 2,
          {"vi":"Biểu đồ tranh ghi số cam ở hai sọt, tỉ số sọt A và sọt B là 3 : 5. Nếu lấy 6 quả ở sọt B ra ăn thì tỉ số sọt A và sọt B là bao nhiêu?","en":"The picture chart shows the oranges in two baskets. The ratio of A to B is 3 : 5. If 6 oranges are eaten from basket B, what is the ratio of A to B?"},
          {"vi":"3 : 4","en":"3 : 4"},
          [{"vi":"3 : 5","en":"3 : 5","loi":{"vi":"Chỉ một sọt bớt cam. Số phần của sọt ấy có còn như cũ không?","en":"Only one basket loses oranges. Does it still have as many parts?"}},
            {"vi":"2 : 5","en":"2 : 5","loi":{"vi":"Con xem lại đề: cam được lấy ra từ sọt nào?","en":"Read again: which basket are the oranges taken from?"}},
            {"vi":"4 : 3","en":"4 : 3","loi":{"vi":"Đề hỏi sọt A trước rồi mới tới sọt B. Con xem lại thứ tự.","en":"The question asks for A first, then B. Check the order."}}],
          {"vi":"Mỗi hình là 6 quả, cũng là một phần. Sọt B bớt 6 quả nên còn 4 phần: 18 quả và 24 quả, tỉ số 3 : 4.","en":"Each picture is 6 oranges, which is one part. Basket B loses one part and has 4 left: 18 and 24 oranges, a ratio of 3 : 4."},
          {"loai":"tranh","moiHinh":6,"vat":{"vi":"quả","en":"oranges"},"hang":[{"soHinh":3,"nhan":{"vi":"Sọt A","en":"Basket A"}},{"soHinh":5,"nhan":{"vi":"Sọt B","en":"Basket B"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 6 quả: Sọt A 3 hình, Sọt B 5 hình.","en":"Picture chart, each picture is 6 oranges: Basket A 3 pictures, Basket B 5 pictures."}}),
        q("m5-sr-solve-tt7", "m5-sum-ratio", 3,
          {"vi":"Hai ngăn tủ có 96 quyển sách, số sách ngăn trên bằng 3/5 số sách ngăn dưới. Tuấn tìm số sách ngăn dưới như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Two shelves hold 96 books. The top shelf has 3/5 as many as the bottom one. Tuan finds the books on the bottom shelf as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 3, vì ngăn dưới chiếm 5 phần","en":"Wrong at step 3, because the bottom shelf has 5 parts"},
          [{"vi":"Sai bước 1, vì phải lấy 5 − 3 = 2 phần","en":"Wrong at step 1, because it should be 5 − 3 = 2 parts","loi":{"vi":"96 quyển là của một ngăn hay của cả hai ngăn?","en":"Are the 96 books on one shelf or on both?"}},
            {"vi":"Sai bước 2, vì phải lấy 96 : 5 vì có 5 phần","en":"Wrong at step 2, because it should be 96 ÷ 5, as there are 5 parts","loi":{"vi":"5 phần là của một ngăn. Còn 96 quyển là của mấy ngăn?","en":"5 parts belong to one shelf. How many shelves hold the 96 books?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Ngăn nào nhiều sách hơn? Con tính ngăn còn lại rồi so.","en":"Which shelf has more books? Work out the other one and compare."}}],
          {"vi":"Ngăn trên 3 phần, ngăn dưới 5 phần. Ngăn dưới có 12 × 5 = 60 quyển. Còn 36 quyển là của ngăn trên: 36 bằng 3/5 của 60.","en":"The top shelf is 3 parts and the bottom one is 5. The bottom shelf has 12 × 5 = 60 books. The 36 books are on the top shelf: 36 is 3/5 of 60."},
          {"loai":"day","o":[{"vi":"Tổng số phần: 3 + 5 = 8","en":"Total parts: 3 + 5 = 8"},{"vi":"Một phần: 96 : 8 = 12 quyển","en":"One part: 96 ÷ 8 = 12 books"},{"vi":"Ngăn dưới: 12 × 3 = 36 quyển","en":"Bottom: 12 × 3 = 36 books"}],"alt":{"vi":"Dãy 3 bước: Tổng số phần: 3 + 5 = 8; Một phần: 96 : 8 = 12 quyển; Ngăn dưới: 12 × 3 = 36 quyển.","en":"Three steps: Total parts: 3 + 5 = 8; One part: 96 ÷ 8 = 12 books; Bottom: 12 × 3 = 36 books."}}),
        q("m5-sr-solve-tt8", "m5-sum-ratio", 0,
          {"vi":"Tổng số tuổi của cô và cháu là 48, tuổi cháu bằng 1/5 tuổi cô, nên cháu 8 tuổi, cô 40 tuổi. Sau 8 năm nữa, tuổi cháu bằng mấy phần tuổi cô?","en":"An aunt and a child are 48 years old together. The child’s age is 1/5 of the aunt’s, so they are 8 and 40. In 8 years, what fraction of the aunt’s age will the child’s age be?"},
          {"vi":"1/3","en":"1/3"},
          [{"vi":"1/5","en":"1/5","loi":{"vi":"Con tính tuổi mỗi người sau 8 năm rồi mới so.","en":"Work out both ages in 8 years, then compare."}},
            {"vi":"2/5","en":"2/5","loi":{"vi":"Cách này chỉ thêm tuổi cho cháu. Còn cô thì sao?","en":"This adds years only for the child. What about the aunt?"}},
            {"vi":"1/6","en":"1/6","loi":{"vi":"Cách này chỉ thêm tuổi cho cô. Còn cháu thì sao?","en":"This adds years only for the aunt. What about the child?"}}],
          {"vi":"Sau 8 năm, cháu 16 tuổi, cô 48 tuổi: 16/48 = 1/3. Hai người cùng thêm 8 tuổi nên hiệu giữ nguyên, còn tỉ số thì đổi.","en":"In 8 years they are 16 and 48: 16/48 = 1/3. Both gain 8 years, so the difference stays the same but the ratio changes."}),
        q("m5-sr-reason-tt5", "m5-sum-ratio", 2,
          {"vi":"Hai sợi dây dài tất cả 54 m, dây ngắn bằng 2/7 dây dài. Phúc tìm một phần như sơ đồ. Theo con, bài của Phúc thế nào?","en":"Two ropes are 54 m long in all. The short one is 2/7 of the long one. Phuc finds one part as the chart shows. What do you think of Phuc’s work?"},
          {"vi":"Sai bước 2, vì 54 m là cả hai dây, phải cộng số phần","en":"Wrong at step 2, because 54 m is both ropes, so parts are added"},
          [{"vi":"Sai bước 1, vì dây dài phải là 9 phần","en":"Wrong at step 1, because the long rope should be 9 parts","loi":{"vi":"9 phần là một dây hay cả hai dây?","en":"Is 9 parts one rope or both?"}},
            {"vi":"Sai bước 3, vì một phần không thể là số thập phân","en":"Wrong at step 3, because one part cannot be a decimal","loi":{"vi":"Sợi dây có thể dài 10,8 m không?","en":"Can a rope be 10.8 m long?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con lấy một phần nhân 2 và nhân 7 rồi cộng lại. Có đủ 54 m không?","en":"Multiply one part by 2 and by 7, then add. Do you get 54 m?"}}],
          {"vi":"Biết hai dây cộng lại thì cộng số phần: 54 : (2 + 7) = 6 m. Dây ngắn 12 m, dây dài 42 m, cộng lại đúng 54 m.","en":"When you know both ropes together, add the parts: 54 ÷ (2 + 7) = 6 m. The ropes are 12 m and 42 m, which make 54 m."},
          {"loai":"day","o":[{"vi":"Dây ngắn 2 phần, dây dài 7 phần","en":"Short: 2 parts, long: 7 parts"},{"vi":"Số phần: 7 − 2 = 5","en":"Parts: 7 − 2 = 5"},{"vi":"Một phần: 54 : 5 = 10,8 m","en":"One part: 54 ÷ 5 = 10.8 m"}],"alt":{"vi":"Dãy 3 bước: Dây ngắn 2 phần, dây dài 7 phần; Số phần: 7 − 2 = 5; Một phần: 54 : 5 = 10,8 m.","en":"Three steps: Short: 2 parts, long: 7 parts; Parts: 7 − 2 = 5; One part: 54 ÷ 5 = 10.8 m."}}),
        q("m5-sr-reason-tt6", "m5-sum-ratio", 1,
          {"vi":"Hai số có tổng là 50 và tỉ số là 1 : 4. Nếu đề viết tỉ số thành 2 : 8, tổng vẫn là 50, thì hai số là bao nhiêu?","en":"Two numbers add up to 50 and are in the ratio 1 : 4. If the question writes the ratio as 2 : 8 and the total is still 50, what are the numbers?"},
          {"vi":"10 và 40","en":"10 and 40"},
          [{"vi":"20 và 80","en":"20 and 80","loi":{"vi":"Con cộng hai số này lại. Có đúng tổng đề cho không?","en":"Add these two numbers. Do they make the total given?"}},
            {"vi":"5 và 20","en":"5 and 20","loi":{"vi":"Một phần bây giờ là 5. Mỗi số có mấy phần?","en":"One part is now 5. How many parts has each number?"}},
            {"vi":"5 và 45","en":"5 and 45","loi":{"vi":"Hai số này có tổng 50. Còn tỉ số thì sao?","en":"These add up to 50. What about the ratio?"}}],
          {"vi":"2 : 8 rút gọn thành 1 : 4 nên vẫn là đề cũ. Tính lại: 50 : (2 + 8) = 5, rồi 5 × 2 = 10 và 5 × 8 = 40. Số phần gấp đôi thì mỗi phần còn một nửa.","en":"2 : 8 simplifies to 1 : 4, so it is the same question. Check: 50 ÷ (2 + 8) = 5, then 5 × 2 = 10 and 5 × 8 = 40. Twice as many parts, each half as big."}),
        q("m5-sr-reason-tt7", "m5-sum-ratio", 0,
          {"vi":"Hai hộp có 75 viên bi, tỉ số bi hộp nhỏ và hộp lớn là 2 : 3. Uyên tìm được 30 viên và 45 viên rồi thử lại như sơ đồ. Nhận xét nào về bài của Uyên là đúng?","en":"Two boxes hold 75 marbles in the ratio 2 : 3, small box to large box. Uyen gets 30 and 45 and then checks as the chart shows. Which comment on Uyen’s work is right?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì phải lấy 45 − 30 = 15","en":"Wrong at step 1, because it should be 45 − 30 = 15","loi":{"vi":"Số 75 trong đề là tổng hay là hiệu?","en":"Is the 75 in the question a total or a difference?"}},
            {"vi":"Sai bước 2, vì phải so 30 với 75","en":"Wrong at step 2, because 30 should be compared with 75","loi":{"vi":"Tỉ số 2 : 3 so hộp nhỏ với cái gì?","en":"What does the ratio 2 : 3 compare the small box with?"}},
            {"vi":"Sai bước 3, vì chỉ cần thử tổng là đủ","en":"Wrong at step 3, because checking the total is enough","loi":{"vi":"35 và 40 cũng có tổng 75. Cặp ấy có đúng đề không?","en":"35 and 40 also make 75. Do they fit the question?"}}],
          {"vi":"Đề có hai điều kiện là tổng và tỉ số, nên phải thử cả hai. Cặp 30 và 45 khớp cả hai điều kiện.","en":"The question gives two conditions, a total and a ratio, so both must be checked. The pair 30 and 45 fits both."},
          {"loai":"day","o":[{"vi":"30 + 45 = 75, khớp","en":"30 + 45 = 75, it fits"},{"vi":"30/45 = 2/3, khớp","en":"30/45 = 2/3, it fits"},{"vi":"Khớp cả hai nên đáp số đúng","en":"Both fit, so the answer is right"}],"alt":{"vi":"Dãy 3 bước: 30 + 45 = 75, khớp; 30/45 = 2/3, khớp; Khớp cả hai nên đáp số đúng.","en":"Three steps: 30 + 45 = 75, it fits; 30/45 = 2/3, it fits; Both fit, so the answer is right."}}),
        q("m5-sr-reason-tt8", "m5-sum-ratio", 3,
          {"vi":"Số bi ở hai hộp có tỉ số 3 : 5, hộp nào cũng có bi và ít hơn 20 viên. Nếu đề không cho biết tổng thì có mấy cặp số bi hợp với đề?","en":"The marbles in two boxes are in the ratio 3 : 5. Each box has some marbles, but fewer than 20. If the total is not given, how many pairs of numbers fit?"},
          {"vi":"3 cặp","en":"3 pairs"},
          [{"vi":"1 cặp","en":"1 pair","loi":{"vi":"3 và 5 hợp với đề. Con gấp đôi cả hai số lên rồi thử lại.","en":"3 and 5 fit. Now double both numbers and check again."}},
            {"vi":"4 cặp","en":"4 pairs","loi":{"vi":"Con xem lại cặp cuối cùng. Hộp lớn có ít hơn 20 viên không?","en":"Look at the last pair again. Does the large box have fewer than 20?"}},
            {"vi":"6 cặp","en":"6 pairs","loi":{"vi":"Cách này chỉ xem hộp nhỏ. Hộp lớn đi kèm có bao nhiêu viên?","en":"This looks only at the small box. How many marbles go in the large box each time?"}}],
          {"vi":"Có 3 cặp: 3 và 5, 6 và 10, 9 và 15. Cặp tiếp theo là 12 và 20, không hợp. Vì thế đề phải cho thêm tổng hoặc hiệu mới tìm được một cặp.","en":"There are 3 pairs: 3 and 5, 6 and 10, 9 and 15. The next is 12 and 20, which does not fit. So a question must also give the total or the difference to have one answer."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5TimLoi4Drills };
})(typeof window === 'undefined' ? globalThis : window);

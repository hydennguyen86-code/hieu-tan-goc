/* Bộ luyện Toán 5 cho các bài mới, phần 5: 4 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop5-bai-moi-5.test.js.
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
    var kind = /Nhận xét nào đúng/.test(prompt.vi) ? 'find-error' : /Nếu /.test(prompt.vi) ? 'what-if' : /-tt\d$/.test(id) ? 'real-world' : /\d/.test(right.vi) ? 'compute' : 'explain';
    var x = { id: id, type: 'mcq', kind: kind, level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và đổi một điều.', en: 'Four questions per skill: understand, use, real life, and change one thing.' };

  KL.toan5BaiMoi5Drills = [
    {
      id: "toan5-bm-goi-hop", title: {"vi":"Toán 5 · Gói hộp quà","en":"Maths 5 · Wrapping a box"}, goal: GOAL,
      levels: [
        lv("m5-bs-net", "Đếm mặt, hình trải phẳng", "Faces and nets"),
        lv("m5-bs-area", "Tính diện tích các mặt", "Surface area")
      ],
      questions: [
        q("m5-bs-net-de1", "m5-box-surface", 1,
          {"vi":"Hình trải phẳng bên gồm các ô vuông cạnh 1 cm. Khi gấp theo các nét nối giữa các ô, hình này tạo thành chiếc hộp nào?","en":"This flat net is made of 1 cm squares. When folded along the joins, what box does it make?"},
          {"vi":"Hình lập phương không có nắp","en":"An open-top cube box"},
          [{"vi":"Hình lập phương kín cả 6 mặt","en":"A closed 6-face cube box","loi":{"vi":"Cách này chưa đếm đủ số ô vuông trong hình. Thử đếm lại tổng số ô trước khi gấp.","en":"This misses the actual square count. Recount all squares in the net before folding."}},
            {"vi":"Hình hộp chữ nhật dài 4 cm","en":"A cuboid 4 cm long","loi":{"vi":"Cách này tưởng hàng 4 ô là một mặt dài. Khi gấp theo từng nét nối, bốn ô đó tạo bốn mặt bên.","en":"This treats the 4-square row as one face. Folding along the joins turns them into four side faces."}},
            {"vi":"Không gấp được vì có hai ô đè nhau","en":"Cannot fold because two squares overlap","loi":{"vi":"Thử đặt ô nằm riêng làm đáy rồi gấp bốn ô hàng ngang dựng đứng lên quanh bốn cạnh đáy.","en":"Try using the lone square as the base and folding the four in a row up around its four edges."}}],
          {"vi":"Hình có đúng 5 ô vuông cạnh 1 cm: 1 ô làm đáy và 4 ô xung quanh gấp dựng lên vừa khít 4 mặt bên, không có mặt nắp.","en":"There are 5 squares of side 1 cm: 1 forms the base and the 4 in a row fold up into the 4 sides, leaving the top open."},
          {"loai":"luoi","dong":[".#..","####"],"alt":{"vi":"Lưới ô vuông gồm 2 hàng, 4 cột: hàng trên có 1 ô ở cột thứ hai, hàng dưới có 4 ô liền nhau.","en":"A 2-by-4 square grid: 1 shaded square in column 2 of the top row, and 4 shaded squares across the bottom row."}}),
        q("m5-bs-net-de2", "m5-box-surface", 3,
          {"vi":"Hà cắt các tấm bìa như bảng để ghép một hộp đồ chơi không nắp dài 7 cm, rộng 5 cm, cao 2 cm. Hà còn thiếu tấm bìa nào?","en":"Ha cut the card pieces in the table to build an open-top toy box 7 cm long, 5 cm wide, and 2 cm high. Which piece is missing?"},
          {"vi":"Một tấm cỡ 5 cm × 2 cm","en":"One 5 cm × 2 cm piece"},
          [{"vi":"Một tấm cỡ 7 cm × 5 cm","en":"One 7 cm × 5 cm piece","loi":{"vi":"Cách này tính thêm cả mặt nắp. Đọc lại đề xem hộp đồ chơi có nắp hay không.","en":"This adds a lid. Check whether the toy box has a lid or stays open on top."}},
            {"vi":"Một tấm cỡ 7 cm × 2 cm","en":"One 7 cm × 2 cm piece","loi":{"vi":"Cách này đếm thêm cho cặp mặt đã đủ hai tấm đối diện. Thử vẽ bốn mặt xung quanh hộp.","en":"This adds to a pair that already has two opposite faces. Sketch the four side faces of the box."}},
            {"vi":"Không thiếu tấm nào, đã đủ hộp","en":"No piece is missing at all","loi":{"vi":"Thử cộng tổng số tấm bìa đang có rồi so với số mặt của một hộp không nắp.","en":"Add up the pieces Ha currently has and compare with the face count of an open-top box."}}],
          {"vi":"Hộp không nắp cần 1 đáy 7 × 5, 2 mặt 7 × 2 và 2 mặt 5 × 2 (cm). Hà mới có 1 tấm 5 × 2 nên còn thiếu 1 tấm nữa.","en":"An open-top box needs one 7 × 5 base, two 7 × 2 sides, and two 5 × 2 sides. Ha only has one 5 × 2 piece, so one more is needed."},
          {"loai":"bang","cot":[{"vi":"Tấm bìa","en":"Piece"},{"vi":"Cỡ (cm)","en":"Size"},{"vi":"Đang có","en":"Have"}],"hang":[[{"vi":"Đáy","en":"Base"},"7 × 5","1"],[{"vi":"Mặt dài","en":"Long"},"7 × 2","2"],[{"vi":"Mặt ngắn","en":"Short"},"5 × 2","1"]],"alt":{"vi":"Bảng 3 cột: Đáy 7 × 5 có 1 tấm; Mặt dài 7 × 2 có 2 tấm; Mặt ngắn 5 × 2 có 1 tấm.","en":"3-column table: Base 7 × 5 has 1 piece; Long 7 × 2 has 2 pieces; Short 5 × 2 has 1 piece."}}),
        q("m5-bs-net-tt1", "m5-box-surface", 0,
          {"vi":"Cửa hàng làm đai giấy hình hộp chữ nhật ôm quanh hộp bánh trung thu, hở cả hai đầu để trượt hộp vào. Đai giấy đó gồm mấy mặt?","en":"A shop makes a rectangular paper sleeve around a mooncake box, open at both ends so the box slides in. How many faces does it have?"},
          {"vi":"4 mặt xung quanh, không có hai đáy","en":"4 side faces and no ends"},
          [{"vi":"6 mặt như một chiếc hộp đóng kín","en":"6 faces like a closed box","loi":{"vi":"Cách này tính cả hai đầu đã để hở. Thử tưởng tượng trượt hộp bánh xuyên qua chiếc đai giấy.","en":"This counts both open ends. Picture sliding the mooncake box right through the paper sleeve."}},
            {"vi":"5 mặt gồm 4 mặt bên và 1 đáy","en":"5 faces: 4 sides and 1 base","loi":{"vi":"Cách này chỉ bỏ đi một đầu. Đề nói rõ đai giấy hở cả hai đầu để trượt hộp vào.","en":"This leaves out only one end. The sleeve is open at both ends so the box slides through."}},
            {"vi":"2 mặt lớn ở phía trên và dưới","en":"2 large faces on top and bottom","loi":{"vi":"Con thử quấn một dải giấy quanh hộp bút. Dải giấy có che cả hai bên hông hộp không?","en":"Wrap a strip of paper around a pencil box. Does it cover the sides too?"}}],
          {"vi":"Hộp chữ nhật kín có 6 mặt. Vì đai giấy hở cả hai đầu nên bỏ đi 2 mặt đáy, chỉ còn 4 mặt xung quanh.","en":"A closed cuboid has 6 faces. Leaving both ends open removes 2 faces, leaving only the 4 side faces."}),
        q("m5-bs-net-tt2", "m5-box-surface", 2,
          {"vi":"Một hộp đựng giày đóng kín có 6 mặt. Nếu tháo bỏ hẳn nắp hộp ra ngoài thì số mặt và số cặp mặt bằng nhau của hộp còn lại thay đổi thế nào?","en":"A closed shoe box has 6 faces. If the lid is removed completely, how do the face count and equal opposite pairs change?"},
          {"vi":"Còn 5 mặt và còn 2 cặp mặt bằng nhau","en":"5 faces and 2 equal pairs left"},
          [{"vi":"Còn 5 mặt và vẫn đủ 3 cặp bằng nhau","en":"5 faces and still 3 equal pairs","loi":{"vi":"Mặt nắp vừa tháo đi vốn ghép cặp với mặt đáy dưới. Không có nắp thì mặt đáy còn cặp nào không?","en":"The removed lid was paired with the bottom face. Without the lid, does the bottom still have a match?"}},
            {"vi":"Còn 4 mặt và còn 2 cặp mặt bằng nhau","en":"4 faces and 2 equal pairs left","loi":{"vi":"Cách này bỏ nhầm cả mặt đáy dưới. Đề chỉ tháo bỏ nắp ở phía trên hộp.","en":"This also removes the bottom face. Only the top lid was taken off."}},
            {"vi":"Còn 5 mặt và chỉ còn 1 cặp bằng nhau","en":"5 faces and only 1 equal pair left","loi":{"vi":"Bốn mặt đứng xung quanh vẫn còn nguyên vẹn. Thử ghép từng cặp mặt đứng đối diện nhau xem được mấy cặp.","en":"All four upright sides remain intact. Pair up the opposite side faces to count how many pairs stay."}}],
          {"vi":"Ban đầu hộp có 6 mặt (3 cặp). Bỏ 1 mặt nắp còn 5 mặt; mặt đáy mất mặt đối diện nên chỉ còn 2 cặp mặt bên bằng nhau.","en":"Originally the box has 6 faces (3 pairs). Removing the lid leaves 5 faces and only the 2 pairs of opposite side faces."}),
        q("m5-bs-area-de1", "m5-box-surface", 2,
          {"vi":"Bảng ghi kích thước hai hộp quà đóng kín nắp. Diện tích toàn phần của hộp B lớn hơn hộp A bao nhiêu cm²?","en":"The table gives the sizes of two closed gift boxes. How many cm² larger is Box B’s total surface area than Box A’s?"},
          {"vi":"66 cm²","en":"66 cm²"},
          [{"vi":"102 cm²","en":"102 cm²","loi":{"vi":"Hộp A đóng kín. Con đếm xem đã cộng đủ các mặt của hộp A chưa.","en":"Box A is closed. Check that you have added all of its faces."}},
            {"vi":"108 cm²","en":"108 cm²","loi":{"vi":"Cách này tính phần chứa bên trong thay cho diện tích các mặt ngoài. Hãy tính diện tích từng mặt rồi cộng lại.","en":"This calculates volume inside instead of outer surface area. Find the area of each outer face and add them."}},
            {"vi":"105 cm²","en":"105 cm²","loi":{"vi":"Cách này mới tính nửa chu vi đáy khi tìm diện tích xung quanh. Thử vẽ 4 mặt bên trải phẳng ra giấy.","en":"This uses only half the base perimeter for the side area. Sketch all 4 side faces laid out flat."}}],
          {"vi":"Hộp A có diện tích 78 + 72 = 150 cm². Hộp B lập phương là 6 × 6 × 6 = 216 cm². Hộp B lớn hơn 216 − 150 = 66 cm².","en":"Box A has area 78 + 72 = 150 cm². Cube B is 6 × 6 × 6 = 216 cm². Box B is larger by 216 − 150 = 66 cm²."},
          {"loai":"bang","cot":[{"vi":"Số đo","en":"Size"},{"vi":"Hộp A","en":"Box A"},{"vi":"Hộp B","en":"Box B"}],"hang":[[{"vi":"Dài","en":"Length"},"9 cm","6 cm"],[{"vi":"Rộng","en":"Width"},"4 cm","6 cm"],[{"vi":"Cao","en":"Height"},"3 cm","6 cm"]],"alt":{"vi":"Bảng 3 cột: Hộp A dài 9 cm, rộng 4 cm, cao 3 cm; Hộp B dài 6 cm, rộng 6 cm, cao 6 cm.","en":"3-column table: Box A is 9 cm long, 4 cm wide, 3 cm high; Box B is 6 cm by 6 cm by 6 cm."}}),
        q("m5-bs-area-de2", "m5-box-surface", 0,
          {"vi":"Tùng tính diện tích toàn phần hộp quà kín nắp dài 10 cm, rộng 5 cm, cao 4 cm theo sơ đồ dưới đây. Nhận xét nào đúng về bài làm của Tùng?","en":"Tung found the total surface area of a closed 10 cm × 5 cm × 4 cm gift box as shown below. Which comment about Tung’s work is right?"},
          {"vi":"Sai từ bước đầu vì thiếu nhân 2","en":"Wrong at step 1: “× 2” is missing"},
          [{"vi":"Bài làm của Tùng đúng hoàn toàn","en":"Tung’s work is all correct","loi":{"vi":"Con vẽ mặt đáy rồi đi một vòng quanh nó. Độ dài ấy có khớp với ô đầu không?","en":"Draw the base and trace once around it. Does that length match the first box?"}},
            {"vi":"Sai ở bước hai vì phải nhân với 5","en":"Wrong at step 2: it should be × 5","loi":{"vi":"Muốn tính diện tích xung quanh, ta nhân chu vi đáy với chiều cao hộp. Thử kiểm tra lại chiều cao trong đề.","en":"Side area equals base perimeter times height. Check which measurement in the problem is the height."}},
            {"vi":"Sai ở bước cuối vì chỉ cộng 1 đáy","en":"Wrong at step 3: add only one base","loi":{"vi":"Hộp đóng kín có mấy mặt 10 × 5? Con so với số 100 trong sơ đồ.","en":"How many 10 × 5 faces does a closed box have? Compare with the 100 in the steps."}}],
          {"vi":"Chu vi đáy phải là (10 + 5) × 2 = 30 cm, không phải 10 + 5 = 15 cm. Vì sai ngay từ bước đầu nên các bước sau bị nhỏ đi theo.","en":"The base perimeter must be (10 + 5) × 2 = 30 cm, not 10 + 5 = 15 cm. That first-step error makes the later totals too small."},
          {"loai":"day","o":[{"vi":"Đáy: 10 + 5 = 15 cm","en":"Base: 10 + 5 = 15 cm"},{"vi":"Xung quanh: 15 × 4 = 60","en":"Sides: 15 × 4 = 60"},{"vi":"Toàn phần: 60 + 100 = 160","en":"Total: 60 + 100 = 160"}],"alt":{"vi":"Sơ đồ 3 ô nối tiếp: Đáy 10 + 5 = 15 cm; Xung quanh 15 × 4 = 60; Toàn phần 60 + 100 = 160.","en":"3-step chain: Base 10 + 5 = 15 cm; Sides 15 × 4 = 60; Total 60 + 100 = 160."}}),
        q("m5-bs-area-tt1", "m5-box-surface", 3,
          {"vi":"Người ta quét vôi 4 bức tường quanh phòng học dài 8 m, rộng 6 m, cao 3,5 m (không quét trần, sàn). Biết diện tích các cửa là 11 m², cần quét bao nhiêu m²?","en":"Workers whitewash the 4 walls of a classroom 8 m long, 6 m wide, and 3.5 m high (no ceiling or floor). The doors and windows take up 11 m². What area is whitewashed?"},
          {"vi":"87 m²","en":"87 m²"},
          [{"vi":"98 m²","en":"98 m²","loi":{"vi":"Số này mới là tổng diện tích 4 bức tường kín. Đề còn cho thêm phần cửa không quét vôi.","en":"This is the full area of all 4 walls. Remember the doors and windows are not whitewashed."}},
            {"vi":"135 m²","en":"135 m²","loi":{"vi":"Cách này tính thêm cả trần nhà. Đọc lại đề xem người thợ quét những phần nào.","en":"This adds the ceiling area too. Re-read which surfaces the workers are whitewashing."}},
            {"vi":"38 m²","en":"38 m²","loi":{"vi":"Cách này chỉ tính hai bức tường liền kề thay vì đủ bốn bức tường quanh phòng.","en":"This counts only two adjacent walls instead of all four walls around the room."}}],
          {"vi":"Diện tích 4 bức tường là (8 + 6) × 2 × 3,5 = 98 m². Trừ phần cửa, diện tích cần quét vôi là 98 − 11 = 87 m².","en":"The 4 walls have area (8 + 6) × 2 × 3.5 = 98 m². Subtracting the doors leaves 98 − 11 = 87 m²."}),
        q("m5-bs-area-tt2", "m5-box-surface", 1,
          {"vi":"Một thùng gỗ không nắp hình lập phương cạnh 5 dm có diện tích mặt ngoài là 125 dm². Nếu làm thêm nắp đậy kín cùng cỡ thì diện tích mặt ngoài mới là bao nhiêu?","en":"An open-top wooden cube box of edge 5 dm has 125 dm² outer area. If a matching lid is added to close it, what is the new outer area?"},
          {"vi":"150 dm²","en":"150 dm²"},
          [{"vi":"130 dm²","en":"130 dm²","loi":{"vi":"Cách này cộng độ dài một cạnh thay cho diện tích mặt nắp. Hãy tính diện tích hình vuông cạnh 5 dm trước.","en":"This adds the edge length instead of the lid’s area. Find the area of a 5 dm square first."}},
            {"vi":"175 dm²","en":"175 dm²","loi":{"vi":"Cách này cộng thêm tới hai mặt vuông. Thùng gỗ đã có sẵn mặt đáy, chỉ thêm đúng mặt nắp ở trên.","en":"This adds two square faces. The box already has a base and only gains one top lid."}},
            {"vi":"250 dm²","en":"250 dm²","loi":{"vi":"Đậy thêm một mặt nắp không làm diện tích cả thùng tăng gấp đôi. Hãy tính diện tích riêng mặt nắp rồi cộng vào.","en":"Adding one lid does not double the whole box’s area. Find just the lid’s area and add it on."}}],
          {"vi":"Mặt nắp là hình vuông cạnh 5 dm nên có diện tích 5 × 5 = 25 dm². Diện tích mặt ngoài mới là 125 + 25 = 150 dm².","en":"The square lid has area 5 × 5 = 25 dm². The new outer surface area is 125 + 25 = 150 dm²."})
      ]
    },
    {
      id: "toan5-bm-tung-nhieu-lan", title: {"vi":"Toán 5 · Tung nhiều lần","en":"Maths 5 · Many trials"}, goal: GOAL,
      levels: [
        lv("m5-rc-ratio", "Tỉ số số lần ra", "The ratio of results"),
        lv("m5-rc-variation", "Vì sao mỗi lượt một khác", "Why rounds differ")
      ],
      questions: [
        q("m5-rc-ratio-de1", "m5-repeat-count", 1,
          {"vi":"Biểu đồ ghi số lần quay mũi tên dừng ở mỗi màu. Tỉ số số lần dừng ở màu vàng so với tổng số lần quay là bao nhiêu?","en":"The chart shows how many times a spinner landed on each colour. What is the ratio of yellow spins to the total spins?"},
          {"vi":"6/20","en":"6/20"},
          [{"vi":"6/14","en":"6/14","loi":{"vi":"Cách này so số lần màu vàng với các màu còn lại. Mẫu số của tỉ số phải là tổng mọi lần quay.","en":"This compares yellow with the other colours. The bottom number must be the total of all spins."}},
            {"vi":"6/10","en":"6/10","loi":{"vi":"Cách này chỉ so hai màu với nhau. Hãy cộng số lần của cả ba màu để tìm tổng số lần quay.","en":"This compares only two colours. Add all three bars to find the total number of spins."}},
            {"vi":"10/20","en":"10/20","loi":{"vi":"Số này lấy nhầm số lần của màu khác. Đọc kĩ lại nhãn màu mà đề bài đang hỏi.","en":"This uses the count from a different colour. Re-read which colour the question asks about."}}],
          {"vi":"Tổng số lần quay là 10 + 6 + 4 = 20 lần. Màu vàng xuất hiện 6 lần nên tỉ số là 6/20.","en":"Total spins are 10 + 6 + 4 = 20. Yellow appeared 6 times, so the ratio is 6/20."},
          {"loai":"cot","donVi":{"vi":"lần","en":"times"},"vach":2,"cot":[{"so":10,"nhan":{"vi":"Đỏ","en":"Red"}},{"so":6,"nhan":{"vi":"Vàng","en":"Yellow"}},{"so":4,"nhan":{"vi":"Xanh","en":"Blue"}}],"alt":{"vi":"Biểu đồ cột đơn vị lần, mỗi vạch 2 lần: Đỏ 10, Vàng 6, Xanh 4.","en":"Bar chart in times, 2 per tick: Red 10, Yellow 6, Blue 4."}}),
        q("m5-rc-ratio-de2", "m5-repeat-count", 3,
          {"vi":"Lan rút thẻ rồi trả lại hộp: được 7 lần thẻ sao và 13 lần thẻ tròn. Lan tính theo sơ đồ dưới đây. Nhận xét nào đúng về bài làm của Lan?","en":"Lan drew and returned cards: 7 star cards and 13 circle cards. Check Lan’s steps below. Which comment is right?"},
          {"vi":"Bài làm của Lan đúng hoàn toàn","en":"Lan’s work is completely right"},
          [{"vi":"Sai ở bước đầu vì phải lấy 13 − 7","en":"Wrong at step 1: must subtract","loi":{"vi":"Muốn tìm tổng số lần rút thẻ, ta phải gộp cả hai loại kết quả lại chứ không trừ đi.","en":"To find the total draws, combine both outcomes rather than subtracting one from the other."}},
            {"vi":"Sai ở bước hai vì tỉ số là 7/13","en":"Wrong at step 2: ratio is 7/13","loi":{"vi":"Cách này so thẻ sao với thẻ tròn thay vì so với tổng số lần rút. Hãy kiểm tra lại mẫu số tỉ số.","en":"This compares star cards to circle cards instead of total draws. Check what the bottom number represents."}},
            {"vi":"Sai ở bước cuối vì phải là 7%","en":"Wrong at step 3: must be 7%","loi":{"vi":"Phần trăm tính trên mẫu số 100, không phải trên mẫu số 20. Thử nhân cả tử và mẫu với 5 để kiểm tra.","en":"Percentages are out of 100, not out of 20. Try multiplying top and bottom by 5 to check."}}],
          {"vi":"Tổng số lần là 7 + 13 = 20, tỉ số thẻ sao là 7/20, nhân cả tử và mẫu với 5 được 35/100 hay 35%. Lan làm đúng hết.","en":"Total draws are 7 + 13 = 20, the star ratio is 7/20, and multiplying top and bottom by 5 gives 35/100 or 35%. All steps are right."},
          {"loai":"day","o":[{"vi":"Tổng: 7 + 13 = 20 lần","en":"Total: 7 + 13 = 20"},{"vi":"Tỉ số thẻ sao: 7/20","en":"Star card ratio: 7/20"},{"vi":"Đổi phần trăm: 35/100 = 35%","en":"As percent: 35/100 = 35%"}],"alt":{"vi":"Sơ đồ 3 ô nối tiếp: Tổng số lần 7 + 13 = 20; Tỉ số thẻ sao 7/20; Đổi phần trăm 35/100 = 35%.","en":"3-step chain: Total draws 7 + 13 = 20; Star card ratio 7/20; As percent 35/100 = 35%."}}),
        q("m5-rc-ratio-tt1", "m5-repeat-count", 0,
          {"vi":"Ở hội khoẻ, Tú sút 15 quả vào 9 quả; My sút 30 quả vào 17 quả. Bạn nào có tỉ số sút vào lớn hơn?","en":"At sports day, Tu scored 9 out of 15 shots; My scored 17 out of 30 shots. Who has the higher scoring ratio?"},
          {"vi":"Tú, vì 18/30 lớn hơn 17/30","en":"Tu, as 18/30 beats 17/30"},
          [{"vi":"My, vì 17 quả vào nhiều hơn 9","en":"My, as 17 goals beat 9 goals","loi":{"vi":"Cách này chỉ so số quả vào mà quên tổng số quả mỗi bạn sút. Hãy đưa hai tỉ số về cùng mẫu số.","en":"This compares goals scored while ignoring total shots. Rewrite both ratios with the same bottom number."}},
            {"vi":"Hai bạn có tỉ số sút vào bằng nhau","en":"Both have the exact same ratio","loi":{"vi":"Hai bạn có tổng số quả khác nhau nên chưa thể đoán ngay là bằng nhau. Hãy quy đồng mẫu số để so.","en":"Their total shots differ, so do not assume they match. Convert both ratios to a common denominator."}},
            {"vi":"My, vì số quả sút nhiều gấp đôi","en":"My, because My took twice as many","loi":{"vi":"Sút nhiều lượt hơn không tự làm tỉ số lớn hơn. Hãy viết từng tỉ số rồi so sánh trên cùng mẫu 30.","en":"Taking more shots does not automatically raise the ratio. Compare both ratios over the same total."}}],
          {"vi":"Tỉ số của Tú là 9/15 = 18/30. Vì 18/30 lớn hơn 17/30 nên Tú có tỉ số sút vào lớn hơn.","en":"Tu’s ratio is 9/15 = 18/30. Since 18/30 is greater than 17/30, Tu has the higher ratio."}),
        q("m5-rc-ratio-tt2", "m5-repeat-count", 2,
          {"vi":"Bảng ghi kết quả tung xúc xắc của Quân. Nếu Quân tung thêm 5 lần nữa và cả 5 lần đều ra mặt 6 chấm, tỉ số mặt 6 chấm mới là bao nhiêu?","en":"The table shows Quan’s dice rolls. If Quan rolls 5 more times and all 5 land on 6, what is the new ratio of 6s?"},
          {"vi":"9/25","en":"9/25"},
          [{"vi":"9/20","en":"9/20","loi":{"vi":"Cách này cộng thêm 5 vào số lần ra 6 chấm nhưng quên cộng 5 vào tổng số lần tung.","en":"This adds 5 to the count of 6s but forgets to add 5 to the total number of rolls."}},
            {"vi":"4/25","en":"4/25","loi":{"vi":"Cách này chỉ tăng tổng số lần tung mà quên tăng số lần ra mặt 6 chấm vừa thêm vào.","en":"This increases the total rolls but forgets to add the 5 new 6s to the top number."}},
            {"vi":"9/16","en":"9/16","loi":{"vi":"Cách này đặt số lần ra các mặt khác làm mẫu số. Mẫu số phải là tổng toàn bộ số lần tung.","en":"This puts the other outcomes on the bottom. The bottom number must be all rolls combined."}}],
          {"vi":"Ban đầu tổng là 4 + 16 = 20 lần (tỉ số 4/20). Thêm 5 lần đều ra 6 chấm thì có 4 + 5 = 9 lần trên tổng 20 + 5 = 25 lần, tức là 9/25.","en":"At first the total is 4 + 16 = 20 rolls (4/20). Adding 5 more 6s gives 4 + 5 = 9 out of 20 + 5 = 25, or 9/25."},
          {"loai":"bang","cot":[{"vi":"Kết quả","en":"Result"},{"vi":"Số lần","en":"Count"}],"hang":[[{"vi":"Mặt 6 chấm","en":"Rolled 6"},"4"],[{"vi":"Mặt khác","en":"Other"},"16"]],"alt":{"vi":"Bảng 2 cột: Mặt 6 chấm có 4 lần; Mặt khác có 16 lần.","en":"2-column table: Rolled 6 has 4 times; Other has 16 times."}}),
        q("m5-rc-variation-de1", "m5-repeat-count", 2,
          {"vi":"Bảng ghi 3 lượt Vy rút bi rồi trả lại túi, mỗi lượt 10 lần. Nếu Vy rút thêm lượt thứ 4 gồm 10 lần, nhận xét nào đúng nhất?","en":"The table shows 3 rounds of Vy drawing and returning a marble 10 times each. For round 4 of 10 draws, which statement is best?"},
          {"vi":"Số lần bi đỏ có thể khác cả 3 lượt","en":"Red count may differ from all 3 rounds"},
          [{"vi":"Chắc chắn ra đúng 5 lần để chia đều","en":"Must be exactly 5 to even out","loi":{"vi":"Cách này tưởng mỗi lượt 10 lần phải chia đúng một nửa. Hãy nhìn sự thay đổi giữa ba lượt trong bảng.","en":"This assumes every 10-draw round splits evenly. Look at how the counts varied across the three rounds."}},
            {"vi":"Không thể ra 6 lần như lượt hai nữa","en":"Cannot get 6 again like round 2","loi":{"vi":"Mỗi lượt mới bắt đầu lại như cũ vì bi luôn được trả lại túi. Kết quả cũ vẫn có thể lặp lại.","en":"Each round starts fresh since marbles go back in. A previous count can still happen again."}},
            {"vi":"Phải ra hơn 6 lần để bù cho lượt một","en":"Must exceed 6 to make up for round 1","loi":{"vi":"Chiếc túi không ghi nhớ lượt trước để bù lại. Thử nghĩ xem mỗi lần rút mới có phụ thuộc lượt cũ không.","en":"The bag does not remember earlier rounds to balance them. Each draw happens independently."}}],
          {"vi":"Vì mỗi lần rút đều trả bi lại túi nên lượt 4 vẫn ngẫu nhiên: số lần ra bi đỏ có thể trùng một lượt cũ hoặc ra một số khác.","en":"Because each marble is returned, round 4 is still random: the red count might repeat an earlier round or be different."},
          {"loai":"bang","cot":[{"vi":"Lượt","en":"Round"},{"vi":"Bi đỏ","en":"Red"},{"vi":"Tổng","en":"Total"}],"hang":[[{"vi":"Lượt 1","en":"Round 1"},"3","10"],[{"vi":"Lượt 2","en":"Round 2"},"6","10"],[{"vi":"Lượt 3","en":"Round 3"},"4","10"]],"alt":{"vi":"Bảng 3 cột: Lượt 1 có 3 bi đỏ trên 10; Lượt 2 có 6 trên 10; Lượt 3 có 4 trên 10.","en":"3-column table: Round 1 has 3 red out of 10; Round 2 has 6 of 10; Round 3 has 4 of 10."}}),
        q("m5-rc-variation-de2", "m5-repeat-count", 0,
          {"vi":"Hùng và Linh cùng quay một vòng quay chia hai phần bằng nhau trắng và đen, mỗi bạn quay 20 lần. Hùng được 8 lần trắng, Linh được 12 lần trắng. Vì sao kết quả khác nhau?","en":"Hung and Linh each spin a fair half-white, half-black spinner 20 times. Hung gets 8 white and Linh gets 12 white. Why do their results differ?"},
          {"vi":"Mỗi lượt quay ngẫu nhiên nên số lần có thể khác","en":"Each spin is random, so totals can differ"},
          [{"vi":"Chắc chắn có một bạn đã đếm nhầm vạch","en":"One of them must have miscounted","loi":{"vi":"Con thử tung đồng xu hai lượt, mỗi lượt 20 lần, đếm thật kĩ. Hai lượt có ra cùng một số không?","en":"Toss a coin 20 times, twice, and count with care. Do both rounds give the same number?"}},
            {"vi":"Vòng quay bị lệch nên không chia đúng nửa","en":"The spinner must be badly unbalanced","loi":{"vi":"Đề cho biết hai phần trắng, đen có bằng nhau không? Con đọc lại.","en":"Does the question say the white and black parts are equal? Read it again."}},
            {"vi":"Linh quay sau nên được bù cho lượt của Hùng","en":"Linh went second and balanced Hung’s round","loi":{"vi":"Vòng quay có biết lượt trước đã ra bao nhiêu lần trắng không?","en":"Does the spinner know how many whites came up before?"}}],
          {"vi":"Mỗi lần quay là một phép thử ngẫu nhiên. Khi lặp lại 20 lần ở hai lượt khác nhau, số lần ra màu trắng có thể khác nhau.","en":"Every spin is random. Repeating 20 spins in two rounds naturally produces different counts of white."}),
        q("m5-rc-variation-tt1", "m5-repeat-count", 3,
          {"vi":"Để xem một con xúc xắc gỗ có dễ ra mặt 1 chấm không, nhóm A tung 12 lần, nhóm B tung 120 lần. Nên tin tỉ số của nhóm nào hơn?","en":"To test how often a wooden die lands on 1, Group A rolls 12 times and Group B rolls 120 times. Whose ratio is more reliable?"},
          {"vi":"Nhóm B, vì tung nhiều thường ít dao động","en":"Group B, as more rolls vary less"},
          [{"vi":"Nhóm A, vì tung ít lần nên dễ đếm hơn","en":"Group A, as fewer rolls are simpler","loi":{"vi":"Con thử thêm một lần ra mặt 1 chấm vào mỗi nhóm. Tỉ số của nhóm nào đổi nhiều hơn?","en":"Add one more roll of 1 to each group. Which ratio changes more?"}},
            {"vi":"Hai nhóm đáng tin như nhau vì chung xúc xắc","en":"Both are equally reliable for one die","loi":{"vi":"Cùng một con xúc xắc, nhưng số lần tung thì sao? Con so 12 với 120.","en":"The die is the same, but what about the number of rolls? Compare 12 with 120."}},
            {"vi":"Nhóm B, vì tung 120 lần luôn ra một số","en":"Group B, as 120 rolls always match","loi":{"vi":"Nếu tung thêm 120 lần nữa, con có chắc sẽ ra đúng số cũ không?","en":"If they rolled 120 more times, would the count surely be the same?"}}],
          {"vi":"Tung 120 lần nhiều hơn hẳn 12 lần nên tỉ số thường ít dao động hơn và đáng tin hơn khi nhận xét về con xúc xắc.","en":"120 rolls is far larger than 12, so Group B’s ratio usually varies less and gives a more reliable picture."}),
        q("m5-rc-variation-tt2", "m5-repeat-count", 1,
          {"vi":"Nhóm A quay 20 lần, 7 lần ra màu đỏ. Nhóm B quay vòng quay ấy 30 lần, 11 lần ra màu đỏ. Muốn một tỉ số dựa trên nhiều lần thử nhất thì ghi thế nào?","en":"Group A spins 20 times and gets red 7 times. Group B spins the same spinner 30 times and gets red 11 times. Which ratio uses the most trials?"},
          {"vi":"18/50","en":"18/50"},
          [{"vi":"11/30","en":"11/30","loi":{"vi":"Nhóm B quay nhiều hơn nhóm A. Nhưng kết quả của nhóm A có dùng thêm được không?","en":"Group B did more spins than Group A. But could Group A’s results be used too?"}},
            {"vi":"18/30","en":"18/30","loi":{"vi":"Con cộng số lần ra đỏ của cả hai nhóm rồi. Còn tổng số lần quay là của mấy nhóm?","en":"You added the reds of both groups. How many groups does your total cover?"}},
            {"vi":"43/60","en":"43/60","loi":{"vi":"Đây là tổng của hai tỉ số. Có tất cả 60 lần quay không? Con đếm lại.","en":"This adds the two ratios. Were there really 60 spins? Count again."}}],
          {"vi":"Gộp cả hai nhóm: 7 + 11 = 18 lần đỏ trong 20 + 30 = 50 lần quay. Nhiều lần thử hơn thì tỉ số thường ít dao động hơn.","en":"Put both groups together: 7 + 11 = 18 reds in 20 + 30 = 50 spins. With more trials, the ratio usually varies less."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi5Drills };
})(typeof window === 'undefined' ? globalThis : window);

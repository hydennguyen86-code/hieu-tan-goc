/* Bộ luyện Toán 4 tìm chỗ nhầm và đổi một dữ kiện, phần 4: 6 kĩ năng, mỗi kĩ năng 4 câu (tt5, tt7: bài làm của bạn đúng chưa, nhầm ở đâu; tt6, tt8: đổi một điều thì điều gì đổi theo).
 * Gemini soạn dữ liệu, Claude giải lại từng câu, viết lại lời và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m4-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan4-tim-loi-4.test.js.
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

  KL.toan4TimLoi4Drills = [
    {
      id: "toan4-tl-duong-thang", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: đường thẳng vuông góc, song song và hình thoi","en":"Maths 4 · Spot the slip, try a change: perpendicular and parallel lines, rhombuses"}, goal: GOAL,
      levels: [
        lv("m4-pl-lines", "Vuông góc và song song", "Perpendicular and parallel"),
        lv("m4-pl-quads", "Hình bình hành, hình thoi", "Parallelograms and rhombuses")
      ],
      questions: [
        q("m4-pl-lines-tt5", "m4-parallel-lines", 0,
          {"vi":"Minh muốn biết hai vạch phấn thẳng trên sân có song song không và làm như sơ đồ. Minh làm đúng hết chưa, hay sai ở đâu?","en":"Minh wants to know if two straight chalk lines in the yard are parallel, and works as the chart shows. Is it all correct, or where does Minh go wrong?"},
          {"vi":"Sai bước 1, vì thước phải đặt vuông góc với vạch","en":"Wrong at step 1, because the ruler must be perpendicular to a line"},
          [{"vi":"Sai bước 2, vì phải đo đủ ba chỗ mới biết được","en":"Wrong at step 2, because you must measure in three places","loi":{"vi":"Với hai vạch thẳng, đo hai chỗ xa nhau là đủ. Vậy điều gì làm hai số đo này chưa tin được?","en":"For two straight lines, two places far apart are enough. So what makes these two readings hard to trust?"}},
            {"vi":"Sai bước 3, vì hai vạch cách đều nhau vẫn có thể cắt nhau","en":"Wrong at step 3, because lines that stay the same distance apart can still meet","loi":{"vi":"Con thử vẽ hai vạch chỗ nào cũng cách nhau 3 ô. Kéo dài ra chúng có gặp nhau không?","en":"Draw two lines that are 3 squares apart everywhere. Do they meet if you extend them?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Giữ một đầu thước đứng yên rồi xoay đầu kia dọc theo vạch. Số đo có đứng yên không?","en":"Keep one end of the ruler still and swing the other along the line. Does the reading stay the same?"}}],
          {"vi":"Khoảng cách phải đo theo đường vuông góc. Thước xiên nhiều thì số đo dài ra, nên hai số 80 cm chưa nói được hai vạch cách đều nhau.","en":"Distance is measured along a perpendicular. The more the ruler slants, the longer it reads, so two readings of 80 cm do not show the lines are evenly spaced."},
          {"loai":"day","o":[{"vi":"Đặt thước xiên, mỗi chỗ một kiểu","en":"Slant the ruler differently each time"},{"vi":"Đo hai chỗ, đều được 80 cm","en":"Measure two places: 80 cm each"},{"vi":"Vậy hai vạch song song","en":"So the lines are parallel"}],"alt":{"vi":"Dãy 3 bước: Đặt thước xiên, mỗi chỗ một kiểu; Đo hai chỗ, đều được 80 cm; Vậy hai vạch song song.","en":"Three steps: Slant the ruler differently each time; Measure two places: 80 cm each; So the lines are parallel."}}),
        q("m4-pl-lines-tt6", "m4-parallel-lines", 1,
          {"vi":"Hai nẹp gỗ song song nằm trên lưới ô vuông như hình. Dịch nẹp dưới sang phải 2 ô rồi xuống 1 ô, không xoay nẹp. Lúc này hai nẹp thế nào?","en":"Two parallel strips of wood lie on a square grid as shown. The lower strip slides 2 squares right and 1 square down, without turning. How are the strips now?"},
          {"vi":"Vẫn song song, cách nhau 4 ô","en":"Still parallel, 4 squares apart"},
          [{"vi":"Vẫn song song, cách nhau 3 ô","en":"Still parallel, 3 squares apart","loi":{"vi":"Dịch sang phải thì khoảng cách chưa đổi. Còn dịch xuống thì sao?","en":"Sliding right does not change the distance. What about sliding down?"}},
            {"vi":"Vẫn song song, cách nhau 6 ô","en":"Still parallel, 6 squares apart","loi":{"vi":"Khoảng cách đếm thẳng từ trên xuống. Phần dịch sang phải có làm hai nẹp xa nhau thêm không?","en":"Count the distance straight down. Does sliding right push the strips further apart?"}},
            {"vi":"Hết song song, vì hai đầu lệch nhau","en":"Not parallel, as the ends do not line up","loi":{"vi":"Hai nẹp có cần bắt đầu ở cùng một cột không? Con xem khoảng cách giữa chúng.","en":"Must the strips start in the same column? Look at the distance between them."}}],
          {"vi":"Nẹp không xoay nên vẫn cùng hướng cũ, hai nẹp vẫn song song. Dịch xuống 1 ô thì khoảng cách từ 3 ô thành 4 ô, còn dịch ngang không làm đổi khoảng cách.","en":"The strip did not turn, so it keeps its direction and the strips stay parallel. Moving 1 square down changes the gap from 3 to 4 squares; moving sideways does not change it."},
          {"loai":"luoi","dong":["######..","........","........","........","######.."],"alt":{"vi":"Lưới ô vuông: một nẹp dài 6 ô ở hàng 1, một nẹp dài 6 ô ở hàng 5, giữa hai nẹp là 3 hàng trống.","en":"Square grid: a 6-square strip in row 1 and a 6-square strip in row 5, with 3 empty rows between."}}),
        q("m4-pl-lines-tt7", "m4-parallel-lines", 3,
          {"vi":"Hai con đường thẳng cắt nhau trên bản đồ. Vi kiểm tra xem chúng có vuông góc không như sơ đồ. Theo con, bài của Vi thế nào?","en":"Two straight roads cross on a map. Vi checks if they are perpendicular as the chart shows. What do you think of Vi’s work?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì phải đặt ê ke cho một cạnh nằm ngang","en":"Wrong at step 1, because one side of the set square must be level","loi":{"vi":"Hai đường vuông góc có bắt buộc một đường phải nằm ngang không?","en":"Must one of two perpendicular lines be level?"}},
            {"vi":"Sai bước 2, vì đo một góc thì chưa biết ba góc kia","en":"Wrong at step 2, because measuring one angle tells nothing about the other three","loi":{"vi":"Gấp tờ giấy làm tư rồi mở ra. Biết một góc ở giữa vuông thì ba góc kia thế nào?","en":"Fold paper in four and open it. If one angle in the middle is square, what about the other three?"}},
            {"vi":"Sai bước 3, vì còn phải đo xem hai đường dài bằng nhau không","en":"Wrong at step 3, because you must also check the roads are equally long","loi":{"vi":"Kéo dài một con đường thì góc ở chỗ cắt có đổi không?","en":"If one road gets longer, does the angle at the crossing change?"}}],
          {"vi":"Khi hai đường thẳng cắt nhau tạo một góc vuông thì ba góc còn lại cũng vuông. Vì vậy chỉ cần kiểm tra một góc bằng ê ke.","en":"When two straight lines cross and make one right angle, the other three are right angles too. So checking one angle with a set square is enough."},
          {"loai":"day","o":[{"vi":"Đặt ê ke vào một góc: vừa khít","en":"Set square fits one angle exactly"},{"vi":"Bốn góc ở chỗ cắt đều vuông","en":"All four angles there are right angles"},{"vi":"Vậy hai đường vuông góc","en":"So the roads are perpendicular"}],"alt":{"vi":"Dãy 3 bước: Đặt ê ke vào một góc: vừa khít; Bốn góc ở chỗ cắt đều vuông; Vậy hai đường vuông góc.","en":"Three steps: Set square fits one angle exactly; All four angles there are right angles; So the roads are perpendicular."}}),
        q("m4-pl-lines-tt8", "m4-parallel-lines", 2,
          {"vi":"Trên lưới, vạch dọc và vạch ngang vuông góc với nhau như hình. Nếu dịch vạch dọc sang phải 4 ô mà không xoay, vạch dọc mới thế nào?","en":"On the grid, the upright line and the level line are perpendicular as shown. If the upright line slides 4 squares right without turning, how is the new upright line?"},
          {"vi":"Vuông góc với vạch ngang, song song với chỗ cũ","en":"Perpendicular to the level line, parallel to its old place"},
          [{"vi":"Song song với vạch ngang, vuông góc với chỗ cũ","en":"Parallel to the level line, perpendicular to its old place","loi":{"vi":"Con vẽ thử vạch dọc ở chỗ mới. Nó có cắt vạch ngang không?","en":"Draw the upright line in its new place. Does it cross the level line?"}},
            {"vi":"Vuông góc với vạch ngang và với chỗ cũ","en":"Perpendicular to both the level line and its old place","loi":{"vi":"Vạch dọc ở chỗ mới và chỗ cũ có cắt nhau ở đâu không?","en":"Do the new and old upright lines cross anywhere?"}},
            {"vi":"Không còn vuông góc với vạch ngang nữa","en":"No longer perpendicular to the level line","loi":{"vi":"Muốn góc ở chỗ cắt đổi thì vạch phải xoay. Ở đây vạch có xoay không?","en":"To change the angle at the crossing, a line must turn. Did it turn here?"}}],
          {"vi":"Dịch mà không xoay thì vạch vẫn cùng hướng cũ. Vì vậy nó vẫn vuông góc với vạch ngang, và cách chỗ cũ 4 ô ở mọi điểm nên song song với chỗ cũ.","en":"Sliding without turning keeps the direction. So it is still perpendicular to the level line, and it is 4 squares from its old place all along, so the two are parallel."},
          {"loai":"luoi","dong":["..#.......","..#.......","##########","..#.......","..#......."],"alt":{"vi":"Lưới ô vuông: vạch dọc ở cột 3, vạch ngang ở hàng 3, hai vạch cắt nhau tạo góc vuông.","en":"Square grid: an upright line in column 3 and a level line in row 3, crossing at a right angle."}}),
        q("m4-pl-quads-tt5", "m4-parallel-lines", 0,
          {"vi":"Hà xem một miếng bìa bốn cạnh có phải hình bình hành không như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"Ha checks if a card with four sides is a parallelogram as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 3, vì hai cạnh đối của hình bình hành phải bằng nhau","en":"Wrong at step 3, because opposite sides of a parallelogram are equal"},
          [{"vi":"Sai bước 1, vì phải tìm hai cạnh vuông góc trước đã","en":"Wrong at step 1, because you must first find two perpendicular sides","loi":{"vi":"Hình bình hành nghiêng có góc vuông nào không?","en":"Does a slanted parallelogram have any right angles?"}},
            {"vi":"Sai bước 2, vì hai cạnh song song thì luôn dài bằng nhau","en":"Wrong at step 2, because parallel sides are always equal in length","loi":{"vi":"Con vẽ hai đoạn song song, một đoạn dài, một đoạn ngắn. Có vẽ được không?","en":"Draw two parallel line segments, one long and one short. Can it be done?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Hà mới biết một cặp cạnh song song. Con xem lại độ dài của cặp ấy.","en":"Ha knows only one pair of parallel sides. Look at the lengths of that pair again."}}],
          {"vi":"Hình bình hành có hai cặp cạnh đối song song và bằng nhau. Ở đây hai cạnh đối dài 9 cm và 6 cm, không bằng nhau, nên miếng bìa không phải hình bình hành.","en":"In a parallelogram, both pairs of opposite sides are parallel and equal. Here two opposite sides are 9 cm and 6 cm, not equal, so the card is not a parallelogram."},
          {"loai":"day","o":[{"vi":"Hai cạnh trên, dưới song song","en":"Top and bottom sides are parallel"},{"vi":"Hai cạnh ấy dài 6 cm và 9 cm","en":"They are 6 cm and 9 cm long"},{"vi":"Vậy đây là hình bình hành","en":"So it is a parallelogram"}],"alt":{"vi":"Dãy 3 bước: Hai cạnh trên, dưới song song; Hai cạnh ấy dài 6 cm và 9 cm; Vậy đây là hình bình hành.","en":"Three steps: Top and bottom sides are parallel; They are 6 cm and 9 cm long; So it is a parallelogram."}}),
        q("m4-pl-quads-tt6", "m4-parallel-lines", 3,
          {"vi":"Hình bình hành có hai cạnh kề ghi trong bảng. Nếu cả bốn cạnh đều dài gấp đôi mà các góc giữ nguyên thì hình mới thế nào?","en":"The table shows two sides of a parallelogram that meet at a corner. If all four sides become twice as long and the angles stay the same, what is the new shape like?"},
          {"vi":"Vẫn là hình bình hành, chu vi gấp 2 lần","en":"Still a parallelogram, perimeter 2 times as long"},
          [{"vi":"Vẫn là hình bình hành, chu vi gấp 4 lần","en":"Still a parallelogram, perimeter 4 times as long","loi":{"vi":"Con tính tổng bốn cạnh lúc đầu và lúc sau rồi so hai số.","en":"Add up the four sides before and after, then compare the two numbers."}},
            {"vi":"Vẫn là hình bình hành, chu vi thêm 8 cm","en":"Still a parallelogram, perimeter 8 cm longer","loi":{"vi":"5 cm và 3 cm là phần dài thêm của mấy cạnh? Hình có mấy cạnh?","en":"5 cm and 3 cm are the extra lengths of how many sides? How many sides are there?"}},
            {"vi":"Thành hình thoi, chu vi gấp 2 lần","en":"It becomes a rhombus, perimeter 2 times as long","loi":{"vi":"Hình thoi cần bốn cạnh bằng nhau. Con tính hai cạnh kề của hình mới.","en":"A rhombus needs four equal sides. Work out two sides that meet in the new shape."}}],
          {"vi":"Hai cạnh kề mới dài 10 cm và 6 cm, các cạnh đối vẫn bằng nhau. Chu vi từ 16 cm thành 32 cm, gấp 2 lần.","en":"The new sides are 10 cm and 6 cm, and opposite sides are still equal. The perimeter goes from 16 cm to 32 cm, which is 2 times as long."},
          {"loai":"bang","cot":[{"vi":"Cạnh","en":"Side"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Cạnh dài","en":"Long side"},"5 cm"],[{"vi":"Cạnh ngắn","en":"Short side"},"3 cm"]],"alt":{"vi":"Bảng. Cạnh: Cạnh dài, Độ dài: 5 cm; Cạnh: Cạnh ngắn, Độ dài: 3 cm.","en":"Table. Side: Long side, Length: 5 cm; Side: Short side, Length: 3 cm."}}),
        q("m4-pl-quads-tt7", "m4-parallel-lines", 1,
          {"vi":"Khoa nối bốn que dài 8 cm thành một hình khép kín, chưa đo góc nào, rồi ghi như sơ đồ. Nhận xét nào về bài của Khoa là đúng?","en":"Khoa joins four 8 cm sticks into a closed shape, measures no angles, and writes what the chart shows. Which comment on Khoa’s work is right?"},
          {"vi":"Sai bước 2, vì hình thoi cũng có bốn cạnh bằng nhau","en":"Wrong at step 2, because a rhombus also has four equal sides"},
          [{"vi":"Sai bước 1, vì chỉ các cạnh đối mới bằng nhau","en":"Wrong at step 1, because only opposite sides are equal","loi":{"vi":"Khoa dùng bốn que dài như nhau. Mỗi que là một cạnh thì các cạnh thế nào?","en":"Khoa used four sticks of the same length. If each stick is a side, how are the sides?"}},
            {"vi":"Sai bước 3, vì có bốn góc vuông thì chỉ là hình chữ nhật","en":"Wrong at step 3, because four right angles only make a rectangle","loi":{"vi":"Hình chữ nhật có thêm bốn cạnh bằng nhau thì gọi là hình gì?","en":"What do we call a rectangle whose four sides are equal?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con nối bốn que bằng khớp xoay rồi đẩy nghiêng. Các góc có còn vuông không?","en":"Join four sticks with hinges and push the frame over. Are the angles still square?"}}],
          {"vi":"Biết bốn cạnh bằng nhau thì mới chắc là hình thoi. Muốn nói là hình vuông, Khoa phải đo thêm góc bằng ê ke.","en":"Four equal sides only tell us it is a rhombus. To call it a square, Khoa must also check the angles with a set square."},
          {"loai":"day","o":[{"vi":"Bốn cạnh dài bằng nhau","en":"All four sides are equal"},{"vi":"Cạnh bằng nhau nên góc đều vuông","en":"Equal sides, so all angles are right"},{"vi":"Vậy đây là hình vuông","en":"So it is a square"}],"alt":{"vi":"Dãy 3 bước: Bốn cạnh dài bằng nhau; Cạnh bằng nhau nên góc đều vuông; Vậy đây là hình vuông.","en":"Three steps: All four sides are equal; Equal sides, so all angles are right; So it is a square."}}),
        q("m4-pl-quads-tt8", "m4-parallel-lines", 2,
          {"vi":"Một khung hình thoi có cạnh 7 cm. Nếu mỗi cạnh dài thêm 3 cm mà các góc giữ nguyên thì khung mới thế nào?","en":"A rhombus frame has sides of 7 cm. If every side gets 3 cm longer and the angles stay the same, what is the new frame like?"},
          {"vi":"Vẫn là hình thoi, chu vi thêm 12 cm","en":"Still a rhombus, perimeter 12 cm longer"},
          [{"vi":"Vẫn là hình thoi, chu vi thêm 3 cm","en":"Still a rhombus, perimeter 3 cm longer","loi":{"vi":"3 cm là phần dài thêm của một cạnh. Khung có mấy cạnh dài thêm?","en":"3 cm is the extra length of one side. How many sides got longer?"}},
            {"vi":"Vẫn là hình thoi, chu vi thêm 6 cm","en":"Still a rhombus, perimeter 6 cm longer","loi":{"vi":"6 cm là phần thêm của hai cạnh. Con đếm lại số cạnh dài thêm.","en":"6 cm is the extra for two sides. Count again how many sides got longer."}},
            {"vi":"Hết là hình thoi, chu vi thêm 12 cm","en":"No longer a rhombus, perimeter 12 cm longer","loi":{"vi":"Con tính từng cạnh của khung mới. Bốn cạnh có còn bằng nhau không?","en":"Work out each side of the new frame. Are the four sides still equal?"}}],
          {"vi":"Cả bốn cạnh đều thành 10 cm nên vẫn là hình thoi. Chu vi từ 28 cm thành 40 cm, dài thêm 3 × 4 = 12 cm.","en":"All four sides become 10 cm, so it is still a rhombus. The perimeter goes from 28 cm to 40 cm, 3 × 4 = 12 cm longer."})
      ]
    },
    {
      id: "toan4-tl-don-vi-dien-tich", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: đơn vị đo diện tích","en":"Maths 4 · Spot the slip, try a change: units of area"}, goal: GOAL,
      levels: [
        lv("m4-au-convert", "Đổi và so sánh diện tích", "Changing and comparing areas"),
        lv("m4-au-tile", "Phủ kín một mặt", "Covering a surface")
      ],
      questions: [
        q("m4-au-convert-tt5", "m4-area-units", 2,
          {"vi":"Tấm bìa chữ nhật dài 2 dm, rộng 15 cm. An so tấm bìa với tờ giấy rộng 100 cm² như sơ đồ. Theo con, bài của An thế nào?","en":"A rectangular card is 2 dm long and 15 cm wide. An compares it with a sheet of paper of 100 cm² as the chart shows. What do you think of An’s work?"},
          {"vi":"Sai bước 1, vì phải đổi 2 dm thành 20 cm rồi mới nhân","en":"Wrong at step 1, because 2 dm must become 20 cm before multiplying"},
          [{"vi":"Sai bước 2, vì 100 cm² phải đổi ra dm² rồi mới so","en":"Wrong at step 2, because 100 cm² must be changed to dm² first","loi":{"vi":"Hai số đo ở bước 2 đang dùng đơn vị nào? Đã so được chưa?","en":"Which unit do both areas in step 2 use? Can they be compared already?"}},
            {"vi":"Sai bước 3, vì tấm nào dài hơn thì tấm ấy rộng hơn","en":"Wrong at step 3, because the longer card always has the bigger area","loi":{"vi":"Một dải giấy rất dài nhưng hẹp có chắc rộng hơn tờ giấy vuông không?","en":"Does a very long but narrow strip always cover more than a square sheet?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con vẽ tấm bìa rồi ghi cả hai cạnh theo cm. Diện tích lúc này là bao nhiêu?","en":"Draw the card and write both sides in cm. What is the area now?"}}],
          {"vi":"2 dm = 20 cm, nên tấm bìa rộng 20 × 15 = 300 cm², lớn hơn 100 cm². Hai cạnh phải cùng đơn vị thì mới nhân được.","en":"2 dm = 20 cm, so the card is 20 × 15 = 300 cm², more than 100 cm². Both sides must be in the same unit before you multiply."},
          {"loai":"day","o":[{"vi":"Tấm bìa: 2 × 15 = 30 cm²","en":"Card: 2 × 15 = 30 cm²"},{"vi":"30 cm² bé hơn 100 cm²","en":"30 cm² is less than 100 cm²"},{"vi":"Vậy tấm bìa bé hơn tờ giấy","en":"So the card is smaller"}],"alt":{"vi":"Dãy 3 bước: Tấm bìa: 2 × 15 = 30 cm²; 30 cm² bé hơn 100 cm²; Vậy tấm bìa bé hơn tờ giấy.","en":"Three steps: Card: 2 × 15 = 30 cm²; 30 cm² is less than 100 cm²; So the card is smaller."}}),
        q("m4-au-convert-tt6", "m4-area-units", 0,
          {"vi":"Tấm thảm vuông có cạnh 10 dm. Đổi sang tấm thảm mới có kích thước như bảng thì diện tích và chu vi thế nào?","en":"A square rug has sides of 10 dm. If it is swapped for the new rug in the table, what happens to the area and the perimeter?"},
          {"vi":"Diện tích như cũ, chu vi dài hơn","en":"Same area, longer perimeter"},
          [{"vi":"Diện tích như cũ, chu vi như cũ","en":"Same area, same perimeter","loi":{"vi":"Con cộng bốn cạnh của từng tấm rồi so hai tổng.","en":"Add the four sides of each rug, then compare the totals."}},
            {"vi":"Diện tích lớn hơn, chu vi dài hơn","en":"Bigger area, longer perimeter","loi":{"vi":"Chiều dài tăng, nhưng chiều rộng thì sao? Con nhân lại hai cạnh.","en":"The length grows, but what about the width? Multiply the two sides again."}},
            {"vi":"Diện tích bé đi, chu vi như cũ","en":"Smaller area, same perimeter","loi":{"vi":"Con tính số đề-xi-mét vuông của mỗi tấm. Hai số có khác nhau không?","en":"Work out each rug in square decimetres. Are the two numbers different?"}}],
          {"vi":"Tấm cũ: 10 × 10 = 100 dm². Tấm mới: 20 × 5 = 100 dm², cùng là 1 m². Chu vi thì từ 40 dm thành 50 dm. Cùng diện tích mà chu vi vẫn có thể khác nhau.","en":"Old rug: 10 × 10 = 100 dm². New rug: 20 × 5 = 100 dm², both 1 m². But the perimeter goes from 40 dm to 50 dm. Shapes with the same area can have different perimeters."},
          {"loai":"bang","cot":[{"vi":"Tấm thảm","en":"Rug"},{"vi":"Dài","en":"Length"},{"vi":"Rộng","en":"Width"}],"hang":[[{"vi":"Tấm cũ","en":"Old rug"},"10 dm","10 dm"],[{"vi":"Tấm mới","en":"New rug"},"20 dm","5 dm"]],"alt":{"vi":"Bảng. Tấm thảm: Tấm cũ, Dài: 10 dm, Rộng: 10 dm; Tấm thảm: Tấm mới, Dài: 20 dm, Rộng: 5 dm.","en":"Table. Rug: Old rug, Length: 10 dm, Width: 10 dm; Rug: New rug, Length: 20 dm, Width: 5 dm."}}),
        q("m4-au-convert-tt7", "m4-area-units", 3,
          {"vi":"Tấm vải rộng 2 m², cắt đi 40 dm², phần còn lại chia đều cho 8 bạn. Vy tính như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"A cloth is 2 m². 40 dm² is cut off and the rest is shared equally by 8 children. Vy works as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 2, vì trừ theo dm² thì còn 160 dm²","en":"Wrong at step 2, because taking away in dm² leaves 160 dm²"},
          [{"vi":"Sai bước 1, vì 2 m² chỉ bằng 20 dm²","en":"Wrong at step 1, because 2 m² is only 20 dm²","loi":{"vi":"Mỗi hàng của 1 m² xếp được 10 ô 1 dm². Có tất cả mấy hàng?","en":"Each row of 1 m² holds 10 squares of 1 dm². How many rows are there?"}},
            {"vi":"Sai bước 3, vì phải lấy 160 nhân với 8","en":"Wrong at step 3, because 160 must be multiplied by 8","loi":{"vi":"Chia đều cho 8 bạn thì mỗi bạn được nhiều hơn hay ít hơn cả phần vải?","en":"When 8 children share equally, does each get more or less than the whole piece?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Lúc đầu chỉ có 2 m² vải. Mỗi bạn được 20 m² thì có thể không?","en":"There were only 2 m² of cloth at first. Could each child get 20 m²?"}}],
          {"vi":"200 dm² bớt 40 dm² còn 160 dm². Chia cho 8 bạn thì mỗi bạn được 20 dm². Vy tính số đúng nhưng ghi nhầm đơn vị ở bước 2.","en":"200 dm² take away 40 dm² leaves 160 dm². Shared by 8, each child gets 20 dm². Vy’s numbers are right, but the unit went wrong at step 2."},
          {"loai":"day","o":[{"vi":"2 m² = 200 dm²","en":"2 m² = 200 dm²"},{"vi":"Còn 200 − 40 = 160 m²","en":"Left: 200 − 40 = 160 m²"},{"vi":"Mỗi bạn 160 : 8 = 20 m²","en":"Each child: 160 ÷ 8 = 20 m²"}],"alt":{"vi":"Dãy 3 bước: 2 m² = 200 dm²; Còn 200 − 40 = 160 m²; Mỗi bạn 160 : 8 = 20 m².","en":"Three steps: 2 m² = 200 dm²; Left: 200 − 40 = 160 m²; Each child: 160 ÷ 8 = 20 m²."}}),
        q("m4-au-convert-tt8", "m4-area-units", 1,
          {"vi":"Tấm thảm rộng 4 m² nhưng nhãn in nhầm thành 4 dm². Nếu thảm chỉ to đúng như nhãn thì phải ghép mấy tấm mới bằng tấm thảm thật?","en":"A rug is 4 m², but its label says 4 dm² by mistake. If rugs were only as big as the label says, how many would you need to match the real rug?"},
          {"vi":"100 tấm","en":"100 rugs"},
          [{"vi":"10 tấm","en":"10 rugs","loi":{"vi":"10 là số đề-xi-mét trong 1 mét dài. Đây là đơn vị đo diện tích.","en":"10 is the number of decimetres in 1 metre of length. These are units of area."}},
            {"vi":"400 tấm","en":"400 rugs","loi":{"vi":"400 là số đề-xi-mét vuông của tấm thật. Mỗi tấm theo nhãn đã phủ được mấy đề-xi-mét vuông?","en":"400 is the real rug in square decimetres. How many of them does each rug from the label cover?"}},
            {"vi":"1 000 tấm","en":"1 000 rugs","loi":{"vi":"Con nghĩ tới ô vuông cạnh 1 m, xếp 10 hàng, mỗi hàng 10 ô nhỏ. Có bao nhiêu ô?","en":"Think of a 1 m square filled with 10 rows of 10 small squares. How many are there?"}}],
          {"vi":"Tấm thật rộng 4 m² = 400 dm². Mỗi tấm theo nhãn rộng 4 dm² nên cần 400 : 4 = 100 tấm. Chỉ viết thiếu một chữ d hay m mà khác nhau tới 100 lần.","en":"The real rug is 4 m² = 400 dm². Each rug from the label covers 4 dm², so you need 400 ÷ 4 = 100. One small letter in the unit makes it 100 times different."}),
        q("m4-au-tile-tt5", "m4-area-units", 1,
          {"vi":"Nền nhà dài 15 dm, rộng 4 dm, lát kín bằng gạch chữ nhật dài 3 dm, rộng 2 dm. Nam tính số viên như sơ đồ. Nhận xét nào về bài của Nam là đúng?","en":"A floor 15 dm long and 4 dm wide is covered with rectangular tiles 3 dm long and 2 dm wide. Nam works out the number of tiles as the chart shows. Which comment on Nam’s work is right?"},
          {"vi":"Sai bước 1, vì mỗi viên rộng 3 × 2 = 6 dm²","en":"Wrong at step 1, because each tile covers 3 × 2 = 6 dm²"},
          [{"vi":"Sai bước 2, vì nền phải tính (15 + 4) × 2","en":"Wrong at step 2, because the floor should be (15 + 4) × 2","loi":{"vi":"(15 + 4) × 2 là độ dài đi một vòng quanh nền. Lát gạch thì cần biết gì về nền?","en":"(15 + 4) × 2 is the distance around the floor. What do you need to know to cover it?"}},
            {"vi":"Sai bước 3, vì phải lấy 60 nhân với 5","en":"Wrong at step 3, because 60 must be multiplied by 5","loi":{"vi":"Gạch càng to thì cần càng ít viên. Con chọn phép tính nào?","en":"The bigger the tile, the fewer you need. Which operation fits?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con vẽ một viên gạch trên lưới ô 1 dm². Viên ấy che mấy ô?","en":"Draw one tile on a grid of 1 dm² squares. How many squares does it cover?"}}],
          {"vi":"Viên gạch 3 dm × 2 dm che 6 ô 1 dm². Nền rộng 60 dm² nên cần 60 : 6 = 10 viên. 3 + 2 chỉ là tổng hai cạnh.","en":"A 3 dm × 2 dm tile covers 6 squares of 1 dm². The floor is 60 dm², so 60 ÷ 6 = 10 tiles are needed. 3 + 2 only adds two sides."},
          {"loai":"day","o":[{"vi":"Mỗi viên: 3 + 2 = 5 dm²","en":"Each tile: 3 + 2 = 5 dm²"},{"vi":"Nền nhà: 15 × 4 = 60 dm²","en":"Floor: 15 × 4 = 60 dm²"},{"vi":"Cần 60 : 5 = 12 viên","en":"Tiles: 60 ÷ 5 = 12"}],"alt":{"vi":"Dãy 3 bước: Mỗi viên: 3 + 2 = 5 dm²; Nền nhà: 15 × 4 = 60 dm²; Cần 60 : 5 = 12 viên.","en":"Three steps: Each tile: 3 + 2 = 5 dm²; Floor: 15 × 4 = 60 dm²; Tiles: 60 ÷ 5 = 12."}}),
        q("m4-au-tile-tt6", "m4-area-units", 0,
          {"vi":"Khay trong hình có mỗi ô rộng 1 dm², được lót vừa kín bằng các tấm vuông cạnh 2 dm. Nếu khay rộng thêm 2 dm, chiều dài như cũ, thì cần thêm mấy tấm?","en":"Each square of the tray in the picture is 1 dm². The tray is exactly covered by square pads with 2 dm sides. If it becomes 2 dm wider but stays the same length, how many more pads are needed?"},
          {"vi":"4 tấm","en":"4 pads"},
          [{"vi":"2 tấm","en":"2 pads","loi":{"vi":"2 dm là phần rộng thêm. Phần thêm ấy chạy dọc suốt chiều dài khay, xếp được mấy tấm?","en":"2 dm is the extra width. It runs along the whole length of the tray. How many pads fit there?"}},
            {"vi":"16 tấm","en":"16 pads","loi":{"vi":"16 là số ô 1 dm² thêm vào. Mỗi tấm che mấy ô?","en":"16 is the number of extra 1 dm² squares. How many squares does one pad cover?"}},
            {"vi":"8 tấm","en":"8 pads","loi":{"vi":"Phần thêm vào dài 8 dm. Mỗi tấm chiếm mấy đề-xi-mét theo chiều dài?","en":"The extra part is 8 dm long. How many decimetres of length does each pad take?"}}],
          {"vi":"Phần thêm vào dài 8 dm, rộng 2 dm, đúng một hàng tấm vuông cạnh 2 dm: 8 : 2 = 4 tấm. Khay lúc đầu cần 8 tấm, giờ cần 12 tấm.","en":"The extra part is 8 dm by 2 dm, exactly one row of 2 dm pads: 8 ÷ 2 = 4. The tray needed 8 pads at first and now needs 12."},
          {"loai":"luoi","dong":["########","########","########","########"],"alt":{"vi":"Khay chữ nhật trên lưới: 4 hàng, mỗi hàng 8 ô.","en":"A rectangular tray on a grid: 4 rows of 8 squares."}}),
        q("m4-au-tile-tt7", "m4-area-units", 2,
          {"vi":"Mỗi ô trong hình rộng 1 dm². Mai lát khoảng sân ấy bằng gạch vuông cạnh 2 dm. Bước 1: sân rộng 20 dm². Bước 2: mỗi viên rộng 4 dm². Bước 3: cần 20 : 4 = 5 viên. Mai làm đúng hết chưa, hay sai ở đâu?","en":"Each square in the picture is 1 dm². Mai covers this patch with square tiles of side 2 dm. Step 1: the patch is 20 dm². Step 2: each tile is 4 dm². Step 3: 20 ÷ 4 = 5 tiles. Is it all correct, or where does Mai go wrong?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì sân phải là 6 × 4 = 24 dm²","en":"Wrong at step 1, because the patch should be 6 × 4 = 24 dm²","loi":{"vi":"Con đếm số ô tô màu ở từng hàng. Hàng nào cũng đủ 6 ô không?","en":"Count the coloured squares in each row. Does every row have 6?"}},
            {"vi":"Sai bước 2, vì mỗi viên chỉ rộng 2 dm²","en":"Wrong at step 2, because each tile is only 2 dm²","loi":{"vi":"Viên gạch vuông cạnh 2 dm che mấy ô trên hình?","en":"How many squares does a tile with 2 dm sides cover?"}},
            {"vi":"Sai bước 3, vì góc khuyết làm phải cắt gạch","en":"Wrong at step 3, because the missing corner means cutting tiles","loi":{"vi":"Con xếp thử viên 2 ô × 2 ô vào hai hàng trên, rồi hai hàng dưới. Có thừa ô lẻ nào không?","en":"Place 2 by 2 tiles in the top two rows, then in the bottom two. Are any odd squares left?"}}],
          {"vi":"Sân có 6 + 6 + 4 + 4 = 20 ô. Hai hàng trên xếp vừa 3 viên, hai hàng dưới xếp vừa 2 viên, tất cả 5 viên, không phải cắt.","en":"The patch has 6 + 6 + 4 + 4 = 20 squares. The top two rows fit 3 tiles and the bottom two fit 2, so 5 tiles with no cutting."},
          {"loai":"luoi","dong":["######","######","####..","####.."],"alt":{"vi":"Khoảng sân trên lưới: hai hàng trên mỗi hàng 6 ô, hai hàng dưới mỗi hàng 4 ô.","en":"A patch on a grid: two top rows of 6 squares and two bottom rows of 4 squares."}}),
        q("m4-au-tile-tt8", "m4-area-units", 3,
          {"vi":"Mảng tường dài 12 dm, cao 6 dm được dán kín bằng các tấm xốp vuông cạnh 3 dm. Nếu dùng tấm xốp dài gấp đôi mà chiều rộng vẫn 3 dm thì số tấm thế nào?","en":"A piece of wall 12 dm long and 6 dm high is covered with square foam sheets of side 3 dm. If the sheets are twice as long but still 3 dm wide, what happens to the number of sheets?"},
          {"vi":"Còn một nửa","en":"Half as many"},
          [{"vi":"Còn một phần tư","en":"A quarter as many","loi":{"vi":"Tấm mới chỉ dài gấp đôi, còn chiều rộng thì sao? Nó to gấp mấy lần tấm cũ?","en":"The new sheet is only twice as long. What about its width? How many times as big is it?"}},
            {"vi":"Gấp đôi","en":"Twice as many","loi":{"vi":"Mỗi tấm to hơn thì dán kín tường cần nhiều tấm hơn hay ít hơn?","en":"If each sheet is bigger, do you need more or fewer to cover the wall?"}},
            {"vi":"Vẫn như cũ","en":"The same number","loi":{"vi":"Tường không đổi. Mỗi tấm mới che được chỗ của mấy tấm cũ?","en":"The wall is the same. How many old sheets does one new sheet replace?"}}],
          {"vi":"Tấm cũ rộng 9 dm², cần 72 : 9 = 8 tấm. Tấm mới rộng 6 × 3 = 18 dm², cần 72 : 18 = 4 tấm. Mỗi tấm mới thay cho hai tấm cũ.","en":"An old sheet is 9 dm², so 72 ÷ 9 = 8 are needed. A new sheet is 6 × 3 = 18 dm², so 72 ÷ 18 = 4 are needed. Each new sheet replaces two old ones."})
      ]
    },
    {
      id: "toan4-tl-giay", title: {"vi":"Toán 4 · Tìm chỗ nhầm, thử đổi: giây","en":"Maths 4 · Spot the slip, try a change: seconds"}, goal: GOAL,
      levels: [
        lv("m4-se-convert", "Phút và giây", "Minutes and seconds"),
        lv("m4-se-compare", "So sánh thời gian ngắn", "Comparing short times")
      ],
      questions: [
        q("m4-se-convert-tt5", "m4-seconds", 0,
          {"vi":"Hùng nhảy dây 45 giây rồi nghỉ 35 giây, và xem cả hai việc đã đủ 1 phút chưa như sơ đồ. Theo con, bài của Hùng thế nào?","en":"Hung skips for 45 seconds, rests for 35 seconds, and checks if both together make 1 minute as the chart shows. What do you think of Hung’s work?"},
          {"vi":"Sai bước 2, vì 1 phút chỉ có 60 giây","en":"Wrong at step 2, because 1 minute is only 60 seconds"},
          [{"vi":"Sai bước 1, vì lúc nghỉ thì không được tính giờ","en":"Wrong at step 1, because resting time does not count","loi":{"vi":"Hùng muốn biết thời gian của mấy việc? Đồng hồ có dừng lúc nghỉ không?","en":"How many activities does Hung want to time? Does the clock stop during the rest?"}},
            {"vi":"Sai bước 3, vì phải thêm 80 giây nữa mới đủ","en":"Wrong at step 3, because 80 more seconds are needed","loi":{"vi":"80 giây là phần đã qua. Phần còn thiếu, nếu có, tính bằng cách nào?","en":"80 seconds have already passed. How would you find what is missing, if anything?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con đếm một vòng kim giây: 5, 10, 15… Hết một vòng là bao nhiêu?","en":"Count once round with the second hand: 5, 10, 15… How many at the end of the turn?"}}],
          {"vi":"1 phút = 60 giây. 80 giây = 1 phút 20 giây, nên Hùng đã quá 1 phút 20 giây rồi, không thiếu gì cả.","en":"1 minute = 60 seconds. 80 seconds = 1 minute 20 seconds, so Hung is already 20 seconds past 1 minute and nothing is missing."},
          {"loai":"day","o":[{"vi":"45 + 35 = 80 giây","en":"45 + 35 = 80 seconds"},{"vi":"80 bé hơn 100 nên chưa đủ 1 phút","en":"80 is under 100, so not yet 1 minute"},{"vi":"Còn thiếu 20 giây","en":"20 seconds are missing"}],"alt":{"vi":"Dãy 3 bước: 45 + 35 = 80 giây; 80 bé hơn 100 nên chưa đủ 1 phút; Còn thiếu 20 giây.","en":"Three steps: 45 + 35 = 80 seconds; 80 is under 100, so not yet 1 minute; 20 seconds are missing."}}),
        q("m4-se-convert-tt6", "m4-seconds", 2,
          {"vi":"Kim giây chạy từ số 12 và vừa tới số 4. Nếu nó chạy tiếp đúng một vòng nữa thì kim chỉ số mấy, và từ đầu đã chạy bao lâu?","en":"The second hand starts at 12 and has just reached 4. If it goes exactly one more full turn, where does it point, and how long has it run from the start?"},
          {"vi":"Số 4, đã chạy 1 phút 20 giây","en":"At 4, after 1 minute 20 seconds"},
          [{"vi":"Số 4, đã chạy 20 giây","en":"At 4, after 20 seconds","loi":{"vi":"Kim về đúng chỗ cũ, nhưng còn một vòng vừa chạy thêm thì sao?","en":"The hand is back in the same place, but have you counted the extra turn?"}},
            {"vi":"Số 12, đã chạy 1 phút","en":"At 12, after 1 minute","loi":{"vi":"Kim bắt đầu vòng này từ số 4. Chạy hết một vòng thì về số nào?","en":"This turn starts from 4. Where is the hand after one full turn?"}},
            {"vi":"Số 4, đã chạy 1 phút 4 giây","en":"At 4, after 1 minute 4 seconds","loi":{"vi":"Từ số 12 tới số 1 là mấy giây? Vậy tới số 4 là mấy giây?","en":"How many seconds from 12 to 1? So how many to 4?"}}],
          {"vi":"Từ số 12 tới số 4 là 4 × 5 = 20 giây. Thêm một vòng là 60 giây nữa, kim lại về số 4. Cả thảy 80 giây, tức là 1 phút 20 giây.","en":"From 12 to 4 is 4 × 5 = 20 seconds. One more turn is 60 seconds and brings the hand back to 4. That is 80 seconds, or 1 minute 20 seconds."}),
        q("m4-se-convert-tt7", "m4-seconds", 2,
          {"vi":"Trò chơi bắt đầu lúc 7 giờ 5 phút 50 giây và kéo dài 40 giây. Bình tìm lúc kết thúc như sơ đồ. Con xem từng bước rồi cho biết: bài này đúng chưa?","en":"A game starts at 5 minutes 50 seconds past 7 and lasts 40 seconds. Binh finds when it ends as the chart shows. Check each step: is this work right?"},
          {"vi":"Sai bước 3, vì còn 1 phút phải cộng thêm vào 5 phút","en":"Wrong at step 3, because 1 minute must still be added to the 5 minutes"},
          [{"vi":"Sai bước 1, vì phải lấy 50 giây trừ đi 40 giây","en":"Wrong at step 1, because it should be 50 take away 40","loi":{"vi":"Lúc kết thúc ở trước hay sau lúc bắt đầu?","en":"Is the end before or after the start?"}},
            {"vi":"Sai bước 2, vì 90 giây bằng 1 phút 40 giây","en":"Wrong at step 2, because 90 seconds is 1 minute 40 seconds","loi":{"vi":"Lấy 90 giây bớt đi trọn 1 phút thì còn mấy giây?","en":"Take one whole minute from 90 seconds. How many seconds are left?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Con so lúc kết thúc với lúc bắt đầu. Có thể xong trước khi bắt đầu không?","en":"Compare the end time with the start time. Can the game end before it starts?"}}],
          {"vi":"90 giây = 1 phút 30 giây. Cộng 1 phút vào 5 phút thành 6 phút, nên trò chơi kết thúc lúc 7 giờ 6 phút 30 giây.","en":"90 seconds = 1 minute 30 seconds. Adding that minute to 5 makes 6, so the game ends at 6 minutes 30 seconds past 7."},
          {"loai":"day","o":[{"vi":"50 + 40 = 90 giây","en":"50 + 40 = 90 seconds"},{"vi":"90 giây = 1 phút 30 giây","en":"90 seconds = 1 minute 30 seconds"},{"vi":"Kết thúc: 7 giờ 5 phút 30 giây","en":"Ends 5 min 30 s past 7"}],"alt":{"vi":"Dãy 3 bước: 50 + 40 = 90 giây; 90 giây = 1 phút 30 giây; Kết thúc: 7 giờ 5 phút 30 giây.","en":"Three steps: 50 + 40 = 90 seconds; 90 seconds = 1 minute 30 seconds; Ends 5 min 30 s past 7."}}),
        q("m4-se-convert-tt8", "m4-seconds", 1,
          {"vi":"Biểu đồ tranh ghi thời gian một lượt tập. Nếu tập hai lượt liền nhau, không nghỉ, thì hết bao lâu?","en":"The picture chart shows the time for one round of exercise. How long do two rounds take, one after the other with no rest?"},
          {"vi":"3 phút","en":"3 minutes"},
          [{"vi":"1 phút 30 giây","en":"1 minute 30 seconds","loi":{"vi":"Con đếm hết các hình trên biểu đồ. Đó là thời gian của mấy lượt?","en":"Count all the pictures in the chart. How many rounds is that?"}},
            {"vi":"2 phút 30 giây","en":"2 minutes 30 seconds","loi":{"vi":"Một lượt dài hơn 1 phút. Khi gấp đôi, phần giây lẻ có gấp đôi theo không?","en":"One round is longer than 1 minute. When you double it, do the extra seconds double too?"}},
            {"vi":"2 phút","en":"2 minutes","loi":{"vi":"Riêng nhảy dây hai lượt đã hết chừng ấy. Còn khởi động thì sao?","en":"The skipping alone takes this long over two rounds. What about the warm-up?"}}],
          {"vi":"Một lượt có 6 hình: 6 × 15 = 90 giây. Hai lượt là 180 giây = 3 phút.","en":"One round has 6 pictures: 6 × 15 = 90 seconds. Two rounds take 180 seconds = 3 minutes."},
          {"loai":"tranh","moiHinh":15,"vat":{"vi":"giây","en":"seconds"},"hang":[{"soHinh":2,"nhan":{"vi":"Khởi động","en":"Warm-up"}},{"soHinh":4,"nhan":{"vi":"Nhảy dây","en":"Skipping"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình là 15 giây: Khởi động 2 hình, Nhảy dây 4 hình.","en":"Picture chart, each picture is 15 seconds: Warm-up 2 pictures, Skipping 4 pictures."}}),
        q("m4-se-compare-tt5", "m4-seconds", 3,
          {"vi":"Trên cùng một đường chạy, Khánh hết 1 phút 15 giây, Linh hết 82 giây. Tú so như sơ đồ. Nhận xét nào về bài của Tú là đúng?","en":"On the same running track, Khanh takes 1 minute 15 seconds and Linh takes 82 seconds. Tu compares them as the chart shows. Which comment on Tu’s work is right?"},
          {"vi":"Sai bước 3, vì hết nhiều giây hơn là chạy chậm hơn","en":"Wrong at step 3, because taking more seconds means running slower"},
          [{"vi":"Sai bước 1, vì 1 phút 15 giây bằng 115 giây","en":"Wrong at step 1, because 1 minute 15 seconds is 115 seconds","loi":{"vi":"Kim giây chạy một vòng là 1 phút. Vòng ấy có mấy giây?","en":"The second hand takes 1 minute to go round once. How many seconds is that?"}},
            {"vi":"Sai bước 2, vì phải đổi 82 giây ra phút rồi mới so","en":"Wrong at step 2, because 82 seconds must be changed to minutes first","loi":{"vi":"Ở bước 2, hai số đã cùng đơn vị chưa?","en":"At step 2, are both numbers already in the same unit?"}},
            {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong","loi":{"vi":"Hai bạn xuất phát cùng lúc. Khi đồng hồ chỉ 75 giây thì ai đã tới đích?","en":"Both start together. When the clock shows 75 seconds, who has finished?"}}],
          {"vi":"Khánh tới đích sau 75 giây, còn Linh phải tới giây thứ 82. Cùng quãng đường, ai hết ít giây hơn thì nhanh hơn, nên Khánh nhanh hơn 7 giây.","en":"Khanh finishes after 75 seconds, while Linh needs 82. Over the same distance, fewer seconds means faster, so Khanh is 7 seconds faster."},
          {"loai":"day","o":[{"vi":"1 phút 15 giây = 75 giây","en":"1 minute 15 seconds = 75 seconds"},{"vi":"82 giây nhiều hơn 75 giây","en":"82 seconds is more than 75"},{"vi":"Vậy Linh chạy nhanh hơn","en":"So Linh runs faster"}],"alt":{"vi":"Dãy 3 bước: 1 phút 15 giây = 75 giây; 82 giây nhiều hơn 75 giây; Vậy Linh chạy nhanh hơn.","en":"Three steps: 1 minute 15 seconds = 75 seconds; 82 seconds is more than 75; So Linh runs faster."}}),
        q("m4-se-compare-tt6", "m4-seconds", 1,
          {"vi":"Đức xếp hình hết 95 giây, Sơn hết 80 giây. Nếu lần sau mỗi bạn đều nhanh hơn 10 giây thì hai bạn chênh nhau bao nhiêu giây?","en":"Duc finishes a puzzle in 95 seconds and Son in 80 seconds. If next time each of them is 10 seconds faster, how many seconds apart will they be?"},
          {"vi":"15 giây","en":"15 seconds"},
          [{"vi":"5 giây","en":"5 seconds","loi":{"vi":"Số này chỉ bớt 10 giây cho Đức. Sơn có nhanh hơn không?","en":"This takes 10 seconds off Duc only. Is Son faster too?"}},
            {"vi":"25 giây","en":"25 seconds","loi":{"vi":"Số này chỉ bớt 10 giây cho Sơn. Còn Đức thì sao?","en":"This takes 10 seconds off Son only. What about Duc?"}},
            {"vi":"35 giây","en":"35 seconds","loi":{"vi":"Con tính thời gian mới của từng bạn rồi mới tìm phần chênh.","en":"Work out each new time first, then find the difference."}}],
          {"vi":"Lúc đầu chênh 95 − 80 = 15 giây. Lần sau là 85 giây và 70 giây, vẫn chênh 15 giây. Cả hai cùng bớt như nhau thì phần chênh không đổi.","en":"At first the gap is 95 − 80 = 15 seconds. Next time it is 85 and 70 seconds, still 15 apart. When both drop by the same amount, the gap stays the same."}),
        q("m4-se-compare-tt7", "m4-seconds", 0,
          {"vi":"Biểu đồ ghi thời gian mỗi bạn đọc một trang. Quân chọn hai bạn nhanh nhất đọc nối nhau. Bước 1: chọn Chi và Nga. Bước 2: 40 + 50 = 90 giây. Bước 3: chưa tới 2 phút. Quân làm đúng hết chưa, hay sai ở đâu?","en":"The chart shows how long each child takes to read a page. Quan picks the two fastest to read one after the other. Step 1: pick Chi and Nga. Step 2: 40 + 50 = 90 seconds. Step 3: that is under 2 minutes. Is it all correct, or where does Quan go wrong?"},
          {"vi":"Đúng hết, không bước nào sai","en":"All correct, no step is wrong"},
          [{"vi":"Sai bước 1, vì cột cao nhất mới là bạn đọc nhanh nhất","en":"Wrong at step 1, because the tallest bar is the fastest reader","loi":{"vi":"Cột cao hơn nghĩa là hết nhiều giây hơn. Như thế là đọc nhanh hay chậm?","en":"A taller bar means more seconds. Is that faster or slower?"}},
            {"vi":"Sai bước 2, vì chỉ cần tính bạn đọc lâu hơn","en":"Wrong at step 2, because only the slower reader counts","loi":{"vi":"Hai bạn đọc cùng một lúc hay bạn này xong mới tới bạn kia?","en":"Do they read at the same time, or does one start when the other has finished?"}},
            {"vi":"Sai bước 3, vì 90 giây đã dài hơn 2 phút","en":"Wrong at step 3, because 90 seconds is longer than 2 minutes","loi":{"vi":"1 phút là 60 giây. 2 phút là bao nhiêu giây?","en":"1 minute is 60 seconds. How many seconds is 2 minutes?"}}],
          {"vi":"Chi 40 giây và Nga 50 giây là hai cột thấp nhất nên đọc nhanh nhất. Đọc nối nhau hết 90 giây, chưa tới 120 giây tức là 2 phút.","en":"Chi at 40 seconds and Nga at 50 have the shortest bars, so they are the fastest. One after the other takes 90 seconds, under 120 seconds, which is 2 minutes."},
          {"loai":"cot","donVi":{"vi":"Giây","en":"Seconds"},"vach":10,"cot":[{"so":40,"nhan":{"vi":"Chi","en":"Chi"}},{"so":60,"nhan":{"vi":"Đạt","en":"Dat"}},{"so":50,"nhan":{"vi":"Nga","en":"Nga"}}],"alt":{"vi":"Biểu đồ cột, đơn vị giây, mỗi vạch 10: Chi 40, Đạt 60, Nga 50.","en":"Bar chart in seconds, 10 per mark: Chi 40, Dat 60, Nga 50."}}),
        q("m4-se-compare-tt8", "m4-seconds", 3,
          {"vi":"Máy in cần 70 giây để in xong một xấp phiếu. Nếu bấm in muộn 20 giây mà máy vẫn chạy nhanh như cũ thì sao?","en":"A printer needs 70 seconds to print a stack of sheets. What if the button is pressed 20 seconds late and the printer runs just as fast?"},
          {"vi":"Máy vẫn chạy 70 giây, xong muộn 20 giây","en":"It still runs 70 seconds and ends 20 seconds late"},
          [{"vi":"Máy chạy 90 giây, xong muộn 20 giây","en":"It runs 90 seconds and ends 20 seconds late","loi":{"vi":"90 giây gồm cả lúc máy chưa chạy. Máy bắt đầu chạy từ lúc nào?","en":"90 seconds includes time before the printer runs. When does it start running?"}},
            {"vi":"Máy vẫn chạy 70 giây, xong đúng lúc cũ","en":"It still runs 70 seconds and ends at the same time","loi":{"vi":"Vẽ hai đoạn dài bằng nhau, đoạn sau bắt đầu trễ hơn. Đầu cuối có thẳng nhau không?","en":"Draw two equal bars, the second starting later. Do their ends line up?"}},
            {"vi":"Máy chỉ chạy 50 giây, xong đúng lúc cũ","en":"It runs only 50 seconds and ends at the same time","loi":{"vi":"Muốn xong trong 50 giây thì máy phải chạy thế nào? Đề bài có cho như vậy không?","en":"How would it have to run to finish in 50 seconds? Does the question say so?"}}],
          {"vi":"Số phiếu và tốc độ như cũ nên máy vẫn chạy 70 giây. Bắt đầu muộn 20 giây thì lúc xong cũng muộn 20 giây.","en":"The sheets and the speed are the same, so it still runs 70 seconds. Starting 20 seconds late means ending 20 seconds late."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan4: KL.toan4TimLoi4Drills };
})(typeof window === 'undefined' ? globalThis : window);

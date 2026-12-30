/* Bộ luyện Toán 2 cho các bài mới, phần 6: 4 kĩ năng, mỗi kĩ năng 4 câu (de1 hiểu, de2 dùng, tt1 đời thực, tt2 xem lại lời bạn hoặc đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-bai-moi.test.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  /* ---------- Hình vẽ từ dữ liệu: chữ ≥ 20, nhãn một dòng nằm giữa ô ở cả ba chế độ (js không tự đo chữ, nên bề rộng ước theo số kí tự) ---------- */
  var INK = '#0f172a', LINE = '#94a3b8', RED = '#dc2626', BLUE = '#2563eb', MID = 'middle';
  function r1(v) { return Math.round(v * 10) / 10; }
  function two(v) { return v && typeof v === 'object' ? v : { vi: String(v), en: String(v) }; }
  function long(v) { v = two(v); return Math.max(v.vi.length, v.en.length); }
  function tx(x, y, s, a, cls) { return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + (a || MID) + '" font-size="24" font-weight="700" fill="' + INK + '">' + s + '</text>'; }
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
    'diem': function (h) {
      var P = {}, X = function (p) { return 20 + p[1] * 30; }, Y = function (p) { return 212 - p[2] * 32; }, s = box(14, 8, 372, 200, '#f8fafc', LINE, 8, ' data-part="frame"');
      h.diem.forEach(function (p) { P[p[0]] = { x: X(p), y: Y(p), nx: 0, ny: -1 }; });
      h.net.forEach(function (n) {
        var a = P[n[1]], b = P[n[2]], dx = b.x - a.x, dy = b.y - a.y, L = Math.sqrt(dx * dx + dy * dy), far = [];
        if (n[0] === 'cong') { s += '<path d="M' + r1(a.x) + ' ' + r1(a.y) + ' Q' + r1((a.x + b.x) / 2) + ' ' + r1((a.y + b.y) / 2 + 62) + ' ' + r1(b.x) + ' ' + r1(b.y) + '" fill="none" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round" data-part="cong"/>'; return; }
        [a, b].forEach(function (p) { p.nx = Math.abs(dx) < 1 ? 1 : (dy < 0 ? -1 : 1) * Math.abs(dy) / L; p.ny = Math.abs(dx) < 1 ? 0 : -Math.abs(dx) / L; });
        if (n[0] === 'doan') { s += ln(a.x, a.y, b.x, b.y, BLUE, 4, ' data-part="doan"'); return; }
        [-1, 1].forEach(function (k) { var t = 1e9; if (dx) t = Math.min(t, ((k * dx > 0 ? 384 : 16) - a.x) / (k * dx)); if (dy) t = Math.min(t, ((k * dy > 0 ? 206 : 10) - a.y) / (k * dy)); far.push(a.x + k * dx * t, a.y + k * dy * t); });
        s += ln(far[0], far[1], far[2], far[3], BLUE, 4, ' data-part="duong"');
      });
      h.diem.forEach(function (p) { var q = P[p[0]]; s += dot(q.x, q.y, 6, RED, ' data-part="dot"') + tx(q.x + q.nx * 22, q.y + q.ny * 20 + (q.ny ? 5 : 8), p[0]); });
      return [216, s];
    },
    'bang': function (h) {
      var need = h.cot.map(function (c, i) { return Math.max.apply(null, [long(c)].concat(h.hang.map(function (r) { return long(r[i]); }))) * 13 + 16; });
      var sum = need.reduce(function (a, b) { return a + b; }, 0), W = Math.min(376, Math.max(280, sum)), x0 = 200 - W / 2, edge = [x0], s, H = 42;
      need.forEach(function (w, i) { edge.push(edge[i] + w * W / sum); });
      s = box(x0, 14, W, H, '#e0f2fe', LINE, 0, ' data-part="head"');
      h.hang.forEach(function (r, k) { s += box(x0, 14 + (k + 1) * H, W, H, '#ffffff', LINE, 0, ' data-part="row"'); });
      [h.cot].concat(h.hang).forEach(function (r, k) { r.forEach(function (c, i) { s += sw((edge[i] + edge[i + 1]) / 2, 14 + k * H + 28, c); }); });
      edge.slice(1, -1).forEach(function (x) { s += ln(x, 14, x, 14 + (h.hang.length + 1) * H, LINE); });
      return [28 + (h.hang.length + 1) * H, s];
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
    'goc-giao': function (h) { return [190, cross(h, 200, 95, h.goc, 0, 80)]; }
  };
  function fig(h) {
    var d = DRAW[h.loai](h);
    return { svg: '<svg viewBox="0 0 400 ' + r1(d[0]) + '" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="2" y="2" width="396" height="' + r1(d[0] - 4) + '" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>' + d[1] + '</svg>', alt: h.alt };
  }

  var KIND = { de1: 'explain', de2: 'compute', tt1: 'real-world', tt2: 'what-if' };
  /** at: chỗ của đáp án đúng (0–2); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: KIND[id.slice(-3)], level: id.replace(/-(de|tt)\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 4 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 4 câu: hiểu, dùng, gặp ngoài đời và xem lại lời một bạn.', en: 'Four questions per skill: understand, use, real life, and check a friend’s idea.' };

  KL.toan2BaiMoi6Drills = [
    {
      id: "toan2-bm-diem-duong", title: {"vi":"Toán 2 · Luyện điểm, đoạn thẳng, đường thẳng","en":"Maths 2 · Practise points, segments and lines"}, goal: GOAL,
      levels: [
        lv("m2-pt-identify", "Phân biệt đoạn thẳng, đường thẳng, đường cong", "Telling segments, straight lines and curves apart"),
        lv("m2-pt-collinear", "Nhận ra ba điểm thẳng hàng", "Spotting three points in one line")
      ],
      questions: [
        q("m2-pt-identify-de1", "m2-points-lines", 1,
          {"vi":"Nhìn hình vẽ, nét đi qua hai điểm C và D là hình gì?","en":"Look at the picture. What is drawn through points C and D?"},
          {"vi":"Đường thẳng CD","en":"Line CD"},
          [{"vi":"Đoạn thẳng CD","en":"Segment CD","loi":{"vi":"Con nhìn hai đầu nét vẽ xem nó dừng ở hai chấm hay kéo dài tới mép khung nhé?","en":"Check both ends of the mark: does it stop at the two dots or run to the edges?"}},
            {"vi":"Đường cong CD","en":"Curved line CD","loi":{"vi":"Con đặt mép thước dọc theo nét qua C và D xem nó thẳng tắp hay uốn lượn nhé?","en":"Place a ruler edge along the mark through C and D: is it straight or bent?"}}],
          {"vi":"Nét thẳng đi qua C và D rồi kéo dài tới sát hai mép khung nên đó là đường thẳng CD.","en":"The straight mark goes past C and D to both edges, so it is line CD."},
          {"loai":"diem","diem":[["A",2,4],["B",6,4],["C",2,2],["D",8,2]],"net":[["doan","A","B"],["duong","C","D"]],"alt":{"vi":"Hình có bốn điểm A, B, C, D. Nét nối A và B dừng ở hai chấm. Nét thẳng đi qua C và D kéo dài tới hai mép khung.","en":"Four points A, B, C and D. One straight mark stops at A and B; another straight mark goes past C and D to both edges."}}),
        q("m2-pt-identify-de2", "m2-points-lines", 0,
          {"vi":"Nét nối hai điểm P và Q nằm xiên. Đó là hình gì?","en":"The slanted mark joins points P and Q. What shape is it?"},
          {"vi":"Đoạn thẳng PQ","en":"Segment PQ"},
          [{"vi":"Đường cong PQ","en":"Curved line PQ","loi":{"vi":"Sợi chỉ chùng thì cong. Nét này có cong như vậy không?","en":"A loose thread bends. Does this mark bend like that?"}},
            {"vi":"Đường thẳng PQ","en":"Line PQ","loi":{"vi":"Con nhìn hai đầu nét: có vượt qua hai chấm P và Q không?","en":"Look at both ends of the mark: does it go past dots P and Q?"}}],
          {"vi":"Nét nối P và Q thẳng tắp và dừng đúng ở hai chấm P, Q dù nằm xiên nên là đoạn thẳng PQ.","en":"The mark is straight and stops right at dots P and Q even though it is slanted, so it is segment PQ."},
          {"loai":"diem","diem":[["M",2,2],["N",5,4],["P",6,1],["Q",10,3]],"net":[["cong","M","N"],["doan","P","Q"]],"alt":{"vi":"Hình có bốn điểm M, N, P, Q. Nét uốn cong nối M với N; nét thẳng nằm xiên nối P với Q và dừng ở hai chấm.","en":"Four points M, N, P and Q. A curved mark joins M and N; a slanted straight mark stops at P and Q."}}),
        q("m2-pt-identify-tt1", "m2-points-lines", 2,
          {"vi":"Dây phơi chùng xuống giữa hai cột K, L. Sợi dây giống hình nào?","en":"A washing line sags between posts K and L. Which shape is it?"},
          {"vi":"Đường cong KL","en":"Curved line KL"},
          [{"vi":"Đoạn thẳng KL","en":"Segment KL","loi":{"vi":"Con so với nét nối E và H ở trên. Dây phơi có thẳng như vậy không?","en":"Compare it with the mark from E to H above. Is the washing line as straight?"}},
            {"vi":"Đường thẳng KL","en":"Line KL","loi":{"vi":"Sợi dây phơi đang võng xuống ở giữa, liệu đặt thước thẳng lên có khớp hết sợi dây không?","en":"The line dips down in the middle: would a straight ruler match the whole line?"}}],
          {"vi":"Dây phơi võng xuống giữa hai cột K và L nên giống đường cong.","en":"The washing line sags between posts K and L, so it is like a curved line."},
          {"loai":"diem","diem":[["E",2,4],["H",10,4],["K",2,2],["L",10,2]],"net":[["doan","E","H"],["cong","K","L"]],"alt":{"vi":"Thanh thẳng nối hai điểm E và H ở trên. Phía dưới là nét uốn cong nối hai điểm K và L.","en":"A straight bar joins E and H at the top. Below, a curved line joins K and L."}}),
        q("m2-pt-identify-tt2", "m2-points-lines", 2,
          {"vi":"Hà nói đường thẳng DT chỉ dài tới mép khung là hết. Hà đúng không?","en":"Ha says line DT ends at the edge of the frame. Is Ha right?"},
          {"vi":"Sai, nó kéo dài mãi","en":"No, it goes on forever"},
          [{"vi":"Đúng, hết khung là hết","en":"Yes, it ends at the frame","loi":{"vi":"Nếu vẽ trên tờ giấy to hơn thì nét này kéo thêm được không?","en":"On a bigger sheet of paper, could this mark go further?"}},
            {"vi":"Sai, nó dừng ở D, T","en":"No, it stops at D and T","loi":{"vi":"Con nhìn hai chấm D và T: nét vẽ có đi qua chúng không?","en":"Look at dots D and T: does the mark go past them?"}}],
          {"vi":"Đường thẳng kéo dài mãi về hai phía. Khung giấy chỉ vẽ được một phần.","en":"A straight line goes on forever both ways. The frame shows only part of it."},
          {"loai":"diem","diem":[["D",6,2],["T",6,4]],"net":[["duong","D","T"]],"alt":{"vi":"Hai điểm D và T xếp thẳng đứng. Một đường thẳng đi qua D và T, kéo tới sát mép trên và mép dưới khung.","en":"Two points D and T stacked vertically with a straight line passing through them to the top and bottom edges."}}),
        q("m2-pt-collinear-de1", "m2-points-lines", 0,
          {"vi":"Nhìn các chấm trên hình, ba điểm nào thẳng hàng?","en":"Look at the dots in the picture. Which three points lie in one line?"},
          {"vi":"A, B và C","en":"A, B and C"},
          [{"vi":"A, B và D","en":"A, B and D","loi":{"vi":"Con đặt mép thước đi qua hai chấm đầu rồi nhìn xem chấm thứ ba có chạm thước không nhé?","en":"Place a ruler edge through the first two dots and check if the third dot touches it."}},
            {"vi":"B, C và D","en":"B, C and D","loi":{"vi":"Con thử đặt cạnh thước chạm hai chấm cao hơn xem chấm còn lại nằm ở đâu nhé?","en":"Try lining a ruler up with two of the dots and see where the third dot sits."}}],
          {"vi":"Ba điểm A, B và C cùng nằm trên một đường thẳng xiên nên chúng thẳng hàng.","en":"Points A, B and C all lie on one slanted straight line, so they are in a line."},
          {"loai":"diem","diem":[["A",2,2],["B",5,3],["C",8,4],["D",5,1]],"net":[],"alt":{"vi":"Bốn chấm A, B, C, D không nối nét. Ba chấm A, B, C xếp đều đi lên từ trái sang phải; chấm D nằm hẳn xuống dưới chấm B.","en":"Four dots A, B, C and D with no lines. Dots A, B and C step evenly upwards left to right; dot D sits well below B."}}),
        q("m2-pt-collinear-de2", "m2-points-lines", 1,
          {"vi":"Trong các bộ ba điểm sau, bộ nào không thẳng hàng?","en":"Which group of three points is not in one straight line?"},
          {"vi":"H, U và K","en":"H, U and K"},
          [{"vi":"H, I và K","en":"H, I and K","loi":{"vi":"Con đặt mép thước nằm ngang qua hai chấm ngoài cùng xem chấm ở giữa có chạm thước không?","en":"Place a ruler flat across the outer two dots and see if the middle dot touches it."}},
            {"vi":"U, I và V","en":"U, I and V","loi":{"vi":"Ba điểm xếp thẳng đứng có thẳng hàng không? Con thử đặt thước dựng đứng kiểm tra nhé.","en":"Can three dots stacked upright be in a line? Try checking with a vertical ruler."}}],
          {"vi":"H, I, K nằm ngang thẳng hàng; U, I, V thẳng đứng thẳng hàng. Riêng U lệch cao hơn đường nối H và K.","en":"H, I, K form a flat line and U, I, V form an upright line. Point U sits above the line joining H and K."},
          {"loai":"diem","diem":[["H",2,3],["I",6,3],["K",10,3],["U",6,5],["V",6,1]],"net":[],"alt":{"vi":"Năm chấm xếp hình dấu cộng: H, I, K nằm ngang cùng hàng giữa; U ở trên I và V ở dưới I theo cột dọc.","en":"Five dots in a plus shape: H, I and K sit along the middle row; U sits above I and V sits below I."}}),
        q("m2-pt-collinear-tt1", "m2-points-lines", 1,
          {"vi":"Bố đã đóng hai đinh P, Q. Đóng đinh thứ ba ở chấm nào để thẳng hàng?","en":"Dad put nails at P and Q. Which dot makes three nails in a line?"},
          {"vi":"Chấm R","en":"Dot R"},
          [{"vi":"Chấm S","en":"Dot S","loi":{"vi":"Con đặt thước qua P và Q. Mép thước đi lên hay đi xuống?","en":"Put a ruler through P and Q. Does its edge go up or down?"}},
            {"vi":"Chấm T","en":"Dot T","loi":{"vi":"T cao bằng P. Nhưng đi từ P sang Q là đi lên hay đi ngang?","en":"T is as high as P. But from P to Q, do you go up or straight across?"}}],
          {"vi":"Đặt thước thẳng qua P và Q thì mép thước chạm đúng chấm R nên P, Q, R thẳng hàng.","en":"A straight ruler through P and Q meets dot R, so P, Q and R lie in one line."},
          {"loai":"diem","diem":[["P",2,2],["Q",5,3],["R",8,4],["S",8,1],["T",10,2]],"net":[],"alt":{"vi":"Năm chấm P, Q, R, S, T trên bảng. P ở thấp bên trái, Q cao hơn ở giữa, R cao hơn bên phải; S ở góc dưới và T ở thấp ngoài cùng bên phải.","en":"Five dots P, Q, R, S and T. P is low left, Q is higher in the middle, R is higher right; S sits low under R and T sits low far right."}}),
        q("m2-pt-collinear-tt2", "m2-points-lines", 0,
          {"vi":"E, G, H thẳng hàng. Bỏ H, lấy chấm K. Ba điểm E, G, K thì sao?","en":"E, G and H are in one line. Swap H for K. What about E, G and K?"},
          {"vi":"Vẫn thẳng hàng","en":"Still in one line"},
          [{"vi":"Không thẳng hàng nữa","en":"Not in one line now","loi":{"vi":"Con đặt thước qua E và G. Mép thước có chạm chấm K không?","en":"Put a ruler through E and G. Does its edge touch dot K?"}},
            {"vi":"Chưa nối nét, chưa biết","en":"No line drawn, cannot tell","loi":{"vi":"Không có nét nối, con dùng thước kiểm tra được không?","en":"With no line drawn, could you still check with a ruler?"}}],
          {"vi":"Thước đặt qua E và G chạm cả chấm K, nên E, G, K thẳng hàng.","en":"A ruler through E and G also touches K, so E, G and K are in one line."},
          {"loai":"diem","diem":[["E",2,2],["G",5,2],["H",8,2],["K",11,2]],"net":[],"alt":{"vi":"Bốn chấm E, G, H, K xếp ngang cách đều nhau từ trái sang phải trên cùng một hàng.","en":"Four dots E, G, H and K spaced evenly in one horizontal row from left to right."}})
      ]
    },
    {
      id: "toan2-bm-ten-nhan-chia", title: {"vi":"Toán 2 · Luyện tên gọi trong phép nhân, phép chia","en":"Maths 2 · Practise the names in times and divide"}, goal: GOAL,
      levels: [
        lv("m2-tp-mul", "Dùng đúng tên thừa số và tích", "Using the names factor and product"),
        lv("m2-tp-div", "Dùng đúng tên số bị chia, số chia và thương", "Using the names dividend, divisor and quotient")
      ],
      questions: [
        q("m2-tp-mul-de1", "m2-times-parts", 2,
          {"vi":"Nhìn bảng, số 15 trong phép tính ở thẻ B gọi là gì?","en":"Look at the table. What is 15 called in Card B?"},
          {"vi":"Tích","en":"Product"},
          [{"vi":"Thừa số","en":"Factor","loi":{"vi":"Số nằm sau dấu bằng là kết quả phép nhân hay là một số đem nhân nhỉ?","en":"Is the number after the equals sign the result of multiplying, or a number being multiplied?"}},
            {"vi":"Tổng","en":"Sum","loi":{"vi":"Tổng là kết quả của phép cộng. Thẻ B có dấu gì?","en":"A sum is what adding gives. Which sign is on Card B?"}}],
          {"vi":"Trong phép nhân 5 × 3 = 15, số 5 và 3 là thừa số, còn kết quả 15 gọi là tích.","en":"In 5 × 3 = 15, 5 and 3 are factors, and the result 15 is the product."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Phép tính","en":"Equation"}],"hang":[[{"vi":"Thẻ A","en":"Card A"},{"vi":"2 × 4 = 8","en":"2 × 4 = 8"}],[{"vi":"Thẻ B","en":"Card B"},{"vi":"5 × 3 = 15","en":"5 × 3 = 15"}],[{"vi":"Thẻ C","en":"Card C"},{"vi":"2 × 8 = 16","en":"2 × 8 = 16"}]],"alt":{"vi":"Bảng hai cột ghi ba thẻ phép nhân: Thẻ A là 2 × 4 = 8, Thẻ B là 5 × 3 = 15, Thẻ C là 2 × 8 = 16.","en":"A two-column table with three cards: Card A is 2 × 4 = 8, Card B is 5 × 3 = 15, Card C is 2 × 8 = 16."}}),
        q("m2-tp-mul-de2", "m2-times-parts", 2,
          {"vi":"Theo bảng, tích còn thiếu ở hàng giữa là số nào?","en":"From the table, what is the missing product in the middle row?"},
          {"vi":"45","en":"45"},
          [{"vi":"14","en":"14","loi":{"vi":"Tìm tích là làm phép nhân chứ không phải phép cộng. Con thử nhân hai thừa số ở hàng giữa xem nhé?","en":"Finding a product means multiplying, not adding. Try multiplying the two factors in the middle row."}},
            {"vi":"40","en":"40","loi":{"vi":"Con đọc lại bảng nhân 5, chậm từng dòng tới dòng cần tìm nhé.","en":"Say the 5 times table again, slowly, up to the line you need."}}],
          {"vi":"Hai thừa số ở hàng giữa là 5 và 9, nên tích là 5 × 9 = 45.","en":"The two factors in the middle row are 5 and 9, so the product is 5 × 9 = 45."},
          {"loai":"bang","cot":[{"vi":"Thừa số","en":"Factor"},{"vi":"Thừa số","en":"Factor"},{"vi":"Tích","en":"Product"}],"hang":[[{"vi":"2","en":"2"},{"vi":"7","en":"7"},{"vi":"14","en":"14"}],[{"vi":"5","en":"5"},{"vi":"9","en":"9"},{"vi":"?","en":"?"}],[{"vi":"2","en":"2"},{"vi":"9","en":"9"},{"vi":"18","en":"18"}]],"alt":{"vi":"Bảng ba cột Thừa số, Thừa số, Tích gồm ba hàng: 2, 7, 14; 5, 9, dấu hỏi chấm; 2, 9, 18.","en":"A three-column table of Factor, Factor, Product with three rows: 2, 7, 14; 5, 9, ?; and 2, 9, 18."}}),
        q("m2-tp-mul-tt1", "m2-times-parts", 0,
          {"vi":"Mỗi đĩa có 2 cái bánh. Tích của 2 và số đĩa là bao nhiêu?","en":"Each plate has 2 cakes. What is the product of 2 and the number of plates?"},
          {"vi":"10","en":"10"},
          [{"vi":"7","en":"7","loi":{"vi":"Con vừa cộng. Tìm tích thì dùng phép tính nào?","en":"You added. Which operation gives a product?"}},
            {"vi":"8","en":"8","loi":{"vi":"Con đếm lại xem trong hình có mấy đĩa nhé.","en":"Count again how many plates are in the picture."}}],
          {"vi":"Có 5 đĩa, mỗi đĩa 2 cái bánh. Tích là 2 × 5 = 10.","en":"There are 5 plates with 2 cakes each. The product is 2 × 5 = 10."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"bánh","en":"cake"},"hang":[{"nhan":{"vi":"Đĩa 1","en":"Plate 1"},"soHinh":2},{"nhan":{"vi":"Đĩa 2","en":"Plate 2"},"soHinh":2},{"nhan":{"vi":"Đĩa 3","en":"Plate 3"},"soHinh":2},{"nhan":{"vi":"Đĩa 4","en":"Plate 4"},"soHinh":2},{"nhan":{"vi":"Đĩa 5","en":"Plate 5"},"soHinh":2}],"alt":{"vi":"Năm đĩa, mỗi đĩa vẽ 2 cái bánh.","en":"Five plates with 2 cakes on each."}}),
        q("m2-tp-mul-tt2", "m2-times-parts", 1,
          {"vi":"Tú nói tích của 5 và 4 là 9. Tú đúng không?","en":"Tu says the product of 5 and 4 is 9. Is Tu right?"},
          {"vi":"Sai, tích là 20","en":"No, it is 20"},
          [{"vi":"Đúng, tích là 9","en":"Yes, it is 9","loi":{"vi":"Tú đã lấy 5 + 4. Tích là kết quả của phép tính nào?","en":"Tu worked out 5 + 4. Which operation gives a product?"}},
            {"vi":"Sai, tích là 15","en":"No, it is 15","loi":{"vi":"Con đếm lại số hộp trong hình rồi đếm thêm 5 nhé.","en":"Count the boxes in the picture again, then count in fives."}}],
          {"vi":"Tích là kết quả phép nhân: 5 × 4 = 20. Còn 9 là tổng của 5 và 4.","en":"A product is the result of multiplying: 5 × 4 = 20. 9 is the sum of 5 and 4."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"viên bi","en":"marble"},"hang":[{"nhan":{"vi":"Hộp 1","en":"Box 1"},"soHinh":5},{"nhan":{"vi":"Hộp 2","en":"Box 2"},"soHinh":5},{"nhan":{"vi":"Hộp 3","en":"Box 3"},"soHinh":5},{"nhan":{"vi":"Hộp 4","en":"Box 4"},"soHinh":5}],"alt":{"vi":"Bốn hộp, mỗi hộp vẽ 5 viên bi.","en":"Four boxes with 5 marbles in each."}}),
        q("m2-tp-div-de1", "m2-times-parts", 1,
          {"vi":"Nhìn bảng, số 35 trong phép chia ở thẻ B gọi là gì?","en":"Look at the table. What is 35 called in Card B?"},
          {"vi":"Số bị chia","en":"Dividend"},
          [{"vi":"Số chia","en":"Divisor","loi":{"vi":"Số đứng trước dấu chia là số đem ra chia hay số phần chia nhỉ?","en":"Is the number before the divide sign the total being shared, or the number we divide by?"}},
            {"vi":"Thương","en":"Quotient","loi":{"vi":"Thương nằm ở phía sau dấu bằng. Con nhìn xem số 35 đứng ở vị trí nào trong thẻ B nhé?","en":"The quotient sits after the equals sign. Where does 35 sit in Card B?"}}],
          {"vi":"Trong phép chia 35 : 5 = 7, số 35 đứng trước dấu chia nên gọi là số bị chia.","en":"In 35 ÷ 5 = 7, 35 stands before the divide sign, so it is the dividend."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Phép chia","en":"Division"}],"hang":[[{"vi":"Thẻ A","en":"Card A"},{"vi":"12 : 2 = 6","en":"12 : 2 = 6"}],[{"vi":"Thẻ B","en":"Card B"},{"vi":"35 : 5 = 7","en":"35 : 5 = 7"}],[{"vi":"Thẻ C","en":"Card C"},{"vi":"10 : 2 = 5","en":"10 : 2 = 5"}]],"alt":{"vi":"Bảng hai cột ghi ba thẻ phép chia: Thẻ A là 12 : 2 = 6, Thẻ B là 35 : 5 = 7, Thẻ C là 10 : 2 = 5.","en":"A two-column table with three division cards: Card A is 12 ÷ 2 = 6, Card B is 35 ÷ 5 = 7, Card C is 10 ÷ 2 = 5."}}),
        q("m2-tp-div-de2", "m2-times-parts", 0,
          {"vi":"Nhìn bảng thành phần phép chia, thương cần tìm là số nào?","en":"Look at the division table. What is the missing quotient?"},
          {"vi":"9","en":"9"},
          [{"vi":"40","en":"40","loi":{"vi":"Tìm thương là làm phép chia chứ không phải phép trừ. Con thử chia số bị chia cho số chia nhé?","en":"Finding the quotient means dividing, not subtracting. Try dividing the dividend by the divisor."}},
            {"vi":"8","en":"8","loi":{"vi":"Con thử nhẩm ngược lại bằng bảng nhân 5 xem 5 nhân mấy thì bằng 45 nhé?","en":"Check backwards with the 5 times table: 5 times what number makes 45?"}}],
          {"vi":"Số bị chia là 45, số chia là 5, nên thương là 45 : 5 = 9.","en":"The dividend is 45 and the divisor is 5, so the quotient is 45 ÷ 5 = 9."},
          {"loai":"bang","cot":[{"vi":"Tên gọi","en":"Part name"},{"vi":"Số","en":"Number"}],"hang":[[{"vi":"Số bị chia","en":"Dividend"},{"vi":"45","en":"45"}],[{"vi":"Số chia","en":"Divisor"},{"vi":"5","en":"5"}],[{"vi":"Thương","en":"Quotient"},{"vi":"?","en":"?"}]],"alt":{"vi":"Bảng hai cột ghi thành phần phép chia: Số bị chia là 45, Số chia là 5, Thương là dấu hỏi chấm.","en":"A two-column division table: Dividend is 45, Divisor is 5, Quotient is a question mark."}}),
        q("m2-tp-div-tt1", "m2-times-parts", 2,
          {"vi":"Lớp xếp vở thành chồng như bảng. Trong phép chia này, thương là số nào?","en":"A class stacks notebooks as in the table. Which number is the quotient?"},
          {"vi":"6","en":"6"},
          [{"vi":"30","en":"30","loi":{"vi":"Tất cả số vở là số đem chia. Số đó gọi là gì?","en":"All the notebooks are the number being divided. What is that number called?"}},
            {"vi":"5","en":"5","loi":{"vi":"Mỗi chồng 5 quyển: đó là số chia hay là kết quả?","en":"5 in each pile: is that the divisor or the result?"}}],
          {"vi":"Phép chia xếp vở là 30 : 5 = 6, nên thương là 6.","en":"The division for stacking notebooks is 30 ÷ 5 = 6, so the quotient is 6."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Item"},{"vi":"Số lượng","en":"Amount"}],"hang":[[{"vi":"Tổng số vở","en":"Total books"},{"vi":"30 quyển","en":"30 books"}],[{"vi":"Mỗi chồng","en":"Each pile"},{"vi":"5 quyển","en":"5 books"}],[{"vi":"Số chồng vở","en":"Piles made"},{"vi":"6 chồng","en":"6 piles"}]],"alt":{"vi":"Bảng xếp vở của lớp: Tổng số vở 30 quyển, Mỗi chồng 5 quyển, Số chồng vở 6 chồng.","en":"A class notebook table: Total books 30 books, Each pile 5 books, Piles made 6 piles."}}),
        q("m2-tp-div-tt2", "m2-times-parts", 2,
          {"vi":"Trong phép chia 16 : 2 = 8, Minh nói 8 là số chia. Minh nói đúng không?","en":"In 16 ÷ 2 = 8, Minh says 8 is the divisor. Is Minh right?"},
          {"vi":"Sai, 8 là thương","en":"Wrong, 8 is the quotient"},
          [{"vi":"Minh nói đúng","en":"Minh is right","loi":{"vi":"Số chia đứng ngay sau dấu chia, còn số 8 đứng sau dấu bằng thì gọi là gì nhỉ?","en":"The divisor sits right after the divide sign. What is the number after the equals sign called?"}},
            {"vi":"Sai, 8 là số bị chia","en":"Wrong, 8 is the dividend","loi":{"vi":"Số bị chia là số đứng đầu tiên trước dấu chia. Con nhìn lại vị trí của số 8 nhé?","en":"The dividend sits first before the divide sign. Look again at where 8 sits."}}],
          {"vi":"Minh nói sai. Trong 16 : 2 = 8, số 2 mới là số chia, còn 8 là thương.","en":"Minh is wrong. In 16 ÷ 2 = 8, 2 is the divisor and 8 is the quotient."})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2BaiMoi6Drills };
})(typeof window === 'undefined' ? globalThis : window);

/* Bộ luyện Toán 2 cho các bài mới, phần 10: 8 kĩ năng, mỗi kĩ năng thêm 4 câu (de3 đọc hình rồi nghĩ, de4 nghĩ ngược hoặc chọn, tt3 đời thực, tt4 đổi một điều hoặc xét lời bạn), tiếp theo các phần trước.
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-bai-moi-10.test.js.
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
    'duong': function (h) {
      var len = function (c) { var t = two(c).vi, ps = t.match(/(\d+)\/(\d+)/), v = ps ? ps[1] / ps[2] : Number(t.replace(/[^\d,]/g, '').replace(',', '.')); return /km/.test(t) ? v * 1000 : v; }, s = '', y = 32;
      var sum = h.duong.map(function (d) { return d.chang.reduce(function (a, c) { return a + len(c); }, 0); }), full = Math.max.apply(null, sum), best = h.duong.length > 1 ? 330 : 350;
      h.duong.forEach(function (d, i) {
        var x = 24, w = best * sum[i] / full, low = 78, free = d.chang.reduce(function (a, c) { return a + Math.max(0, len(c) - 0); }, 0);
        var px = d.chang.map(function (c) { return Math.max(low, len(c) / free * w); }), over = px.reduce(function (a, b) { return a + b; }, 0) - w;
        if (over > 0) px = px.map(function (p) { return p === Math.max.apply(null, px) ? p - over : p; });
        s += sw(16, y, d.ten, 'start');
        if (h.gap) { // đường gấp khúc: các đoạn lên xuống xen kẽ, độ dài vẽ theo số đo
          px.forEach(function (p, k) { var a = y + (k % 2 ? 48 : 92), b = y + (k % 2 ? 92 : 48), q = x + Math.sqrt(p * p - 44 * 44); s += ln(x, a, q, b, i ? '#d97706' : '#16a34a', 6, ' data-part="leg"') + sw((x + q) / 2, y + 42, d.chang[k]); x = q; });
          x = 24; s += dot(x, y + 92, 6, '#ffffff'); px.forEach(function (p, k) { x += Math.sqrt(p * p - 44 * 44); s += dot(x, y + (k % 2 ? 92 : 48), 6, '#ffffff'); });
          y += 128; return;
        }
        d.chang.forEach(function (c, k) { s += ln(x, y + 48, x + px[k], y + 48, i ? '#d97706' : '#16a34a', 6, ' data-part="leg"') + sw(x + px[k] / 2, y + 36, c); x += px[k]; });
        x = 24; s += dot(x, y + 48, 8, '#ffffff'); px.forEach(function (p, k) { x += p; s += dot(x, y + 48, k === px.length - 1 ? 9 : 6, k === px.length - 1 ? RED : '#ffffff'); });
        y += 92;
      });
      return [y - 12, s];
    },
    'goc-giao': function (h) { return [190, cross(h, 200, 95, h.goc, 0, 80)]; },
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

  var KIND = { de3: 'explain', de4: 'compute', tt3: 'real-world', tt4: 'what-if' };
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

  KL.toan2BaiMoi10Drills = [
    {
      id: "toan2-bm-tien-2", title: {"vi":"Toán 2 · Luyện tiền Việt Nam (thêm)","en":"Maths 2 · Practise Vietnamese money (more)"}, goal: GOAL,
      levels: [
        lv("m2-mo-read", "Đọc giá trị tờ tiền và so sánh hai nhóm tiền", "Reading note values and comparing two groups of money"),
        lv("m2-mo-count", "Cộng và đổi tiền ngang giá trong phạm vi 1 000 đồng", "Adding and swapping equal money within 1,000 dong")
      ],
      questions: [
        q("m2-mo-read-de3", "m2-money", 1,
          {"vi":"Mỗi hình là 100 đồng tập đếm. Thêm tờ nào vào giỏ B thì hai giỏ bằng nhau?","en":"Each picture is 100 dong of play money. Which note makes basket B equal to basket A?"},
          {"vi":"Tờ 200 đồng","en":"A 200 dong note"},
          [{"vi":"Tờ 100 đồng","en":"A 100 dong note","loi":{"vi":"Con vẽ thêm một hình vào giỏ B rồi so lại hai hàng.","en":"Draw one more picture in basket B. Compare the rows again."}},
            {"vi":"Tờ 500 đồng","en":"A 500 dong note","loi":{"vi":"Đó là tiền giỏ B đang có. Con tìm phần còn thiếu nhé.","en":"That is what basket B has now. Find what is missing."}}],
          {"vi":"Giỏ A có 700 đồng, giỏ B có 500 đồng. Còn thiếu 700 − 500 = 200 đồng.","en":"Basket A has 700 dong and basket B has 500. It needs 700 − 500 = 200 dong."},
          {"loai":"tranh","moiHinh":100,"vat":{"vi":"đồng","en":"dong"},"hang":[{"soHinh":7,"nhan":{"vi":"Giỏ A","en":"Basket A"}},{"soHinh":5,"nhan":{"vi":"Giỏ B","en":"Basket B"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 100 đồng: giỏ A có 7 hình, giỏ B có 5 hình.","en":"Picture graph, each picture is 100 dong: basket A has 7, basket B has 5."}}),
        q("m2-mo-read-de4", "m2-money", 0,
          {"vi":"Nhóm nào cũng có hai tờ tiền tập đếm. Nhóm nào ít tiền nhất?","en":"Each group has two play notes. Which group has the least money?"},
          {"vi":"Nhóm B","en":"Group B"},
          [{"vi":"Nhóm A","en":"Group A","loi":{"vi":"Có tờ bé nhất thì cả nhóm đã ít nhất chưa? Con cộng cả hai tờ.","en":"It has the smallest note. Is the whole group the least? Add both notes."}},
            {"vi":"Nhóm C","en":"Group C","loi":{"vi":"Con cộng hai tờ của từng nhóm, rồi xếp từ ít đến nhiều.","en":"Add the two notes in each group. Then put them in order."}}],
          {"vi":"Nhóm A 600 đồng, nhóm B 400 đồng, nhóm C 700 đồng. 400 bé nhất.","en":"Group A has 600 dong, group B 400 and group C 700. 400 is the least."},
          {"loai":"bang","cot":[{"vi":"Nhóm","en":"Group"},{"vi":"Hai tờ","en":"Two notes"}],"hang":[["A",{"vi":"500 và 100","en":"500 and 100"}],["B",{"vi":"200 và 200","en":"200 and 200"}],["C",{"vi":"500 và 200","en":"500 and 200"}]],"alt":{"vi":"Bảng: nhóm A có tờ 500 và tờ 100; nhóm B có hai tờ 200; nhóm C có tờ 500 và tờ 200.","en":"Table: group A has a 500 and a 100; group B has two 200s; group C has a 500 and a 200."}}),
        q("m2-mo-read-tt3", "m2-money", 2,
          {"vi":"Chơi bán hàng ở lớp. Tổ nào có nhiều tiền tập đếm nhất?","en":"You play shop in class. Which team has the most play money?"},
          {"vi":"Tổ 3","en":"Team 3"},
          [{"vi":"Tổ 2","en":"Team 2","loi":{"vi":"Nhiều tờ thì có chắc nhiều tiền không? Con cộng giá trị các tờ.","en":"Do more notes always mean more money? Add up what they are worth."}},
            {"vi":"Tổ 1","en":"Team 1","loi":{"vi":"Có tờ to nhất thì đã nhiều tiền nhất chưa? Con cộng từng tổ xem.","en":"It has the biggest note. Is that the most money? Add up each team."}}],
          {"vi":"Tổ 1: 500 đồng. Tổ 2: 400 đồng. Tổ 3: 200 + 200 + 200 = 600 đồng.","en":"Team 1: 500 dong. Team 2: 400 dong. Team 3: 200 + 200 + 200 = 600 dong."},
          {"loai":"bang","cot":[{"vi":"Tổ","en":"Team"},{"vi":"Tiền có","en":"Money"}],"hang":[["1",{"vi":"1 tờ 500","en":"One 500"}],["2",{"vi":"4 tờ 100","en":"Four 100s"}],["3",{"vi":"3 tờ 200","en":"Three 200s"}]],"alt":{"vi":"Bảng tiền tập đếm: tổ 1 có 1 tờ 500, tổ 2 có 4 tờ 100, tổ 3 có 3 tờ 200.","en":"Play money table: team 1 has one 500, team 2 has four 100s, team 3 has three 200s."}}),
        q("m2-mo-read-tt4", "m2-money", 2,
          {"vi":"An đưa Bình và nhận lại như bảng. Tiền tập đếm của An bây giờ thế nào?","en":"An gives and gets play money, as in the table. How is An’s money now?"},
          {"vi":"Vẫn như lúc đầu","en":"The same as before"},
          [{"vi":"Nhiều hơn lúc đầu","en":"More than before","loi":{"vi":"Con cộng các tờ An nhận. Có hơn tờ An đưa không?","en":"Add the notes An gets. Is it more than the note An gives?"}},
            {"vi":"Ít hơn lúc đầu","en":"Less than before","loi":{"vi":"Đưa một tờ to rồi nhận ba tờ bé. Con cộng ba tờ bé xem.","en":"An gives one big note and gets three small ones. Add the small ones."}}],
          {"vi":"Nhận 200 + 200 + 100 = 500 đồng, đúng bằng tờ An đưa. Số tờ đổi, số tiền không đổi.","en":"An gets 200 + 200 + 100 = 500 dong, the same as An gives. There are more notes but the same money."},
          {"loai":"bang","cot":[{"vi":"An","en":"An"},{"vi":"Các tờ","en":"Notes"}],"hang":[[{"vi":"Đưa","en":"Gives"},"500"],[{"vi":"Nhận","en":"Gets"},"200, 200, 100"]],"alt":{"vi":"Bảng: An đưa tờ 500 đồng, nhận hai tờ 200 đồng và một tờ 100 đồng.","en":"Table: An gives a 500 dong note and gets two 200 dong notes and one 100 dong note."}}),
        q("m2-mo-count-de3", "m2-money", 0,
          {"vi":"Mỗi hình là 100 đồng tập đếm. Cần thêm mấy đồng để mua bút chì?","en":"Each picture is 100 dong of play money. How much more do you need for the pencil?"},
          {"vi":"300 đồng","en":"300 dong"},
          [{"vi":"800 đồng","en":"800 dong","loi":{"vi":"Đó là cả giá bút. Con có sẵn một ít tiền rồi mà.","en":"That is the whole price. You already have some money."}},
            {"vi":"200 đồng","en":"200 dong","loi":{"vi":"Con vẽ thêm hình vào hàng Tiền có, tới khi dài bằng hàng kia.","en":"Draw more pictures in the Money row until the rows match."}}],
          {"vi":"Bút giá 800 đồng, đang có 500 đồng. Thiếu 800 − 500 = 300 đồng.","en":"The pencil costs 800 dong and you have 500. You need 800 − 500 = 300 dong more."},
          {"loai":"tranh","moiHinh":100,"vat":{"vi":"đồng","en":"dong"},"hang":[{"soHinh":5,"nhan":{"vi":"Tiền có","en":"Money"}},{"soHinh":8,"nhan":{"vi":"Giá bút","en":"Price"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 100 đồng: tiền có 5 hình, giá bút 8 hình.","en":"Picture graph, each picture is 100 dong: money 5 pictures, price 8 pictures."}}),
        q("m2-mo-count-de4", "m2-money", 1,
          {"vi":"Chơi bán hàng ở lớp. Hai món nào mua hết đúng 700 đồng?","en":"You play shop in class. Which two things cost exactly 700 dong together?"},
          {"vi":"Bút sáp và vở vẽ","en":"Crayon and pad"},
          [{"vi":"Bút sáp và cục tẩy","en":"Crayon and rubber","loi":{"vi":"Con cộng giá hai món này. Còn thiếu hay thừa?","en":"Add these two prices. Is it too little or too much?"}},
            {"vi":"Vở vẽ và cục tẩy","en":"Pad and rubber","loi":{"vi":"Con thử đổi một món rẻ thành món đắt hơn một chút xem.","en":"Try changing the cheap one for one that costs a little more."}}],
          {"vi":"Bút sáp 300 đồng, vở vẽ 400 đồng: 300 + 400 = 700 đồng.","en":"Crayon 300 dong and pad 400 dong: 300 + 400 = 700 dong."},
          {"loai":"bang","cot":[{"vi":"Món","en":"Thing"},{"vi":"Giá","en":"Price"}],"hang":[[{"vi":"Bút sáp","en":"Crayon"},{"vi":"300 đồng","en":"300 dong"}],[{"vi":"Cục tẩy","en":"Rubber"},{"vi":"200 đồng","en":"200 dong"}],[{"vi":"Vở vẽ","en":"Pad"},{"vi":"400 đồng","en":"400 dong"}]],"alt":{"vi":"Bảng giá trò bán hàng: bút sáp 300 đồng, cục tẩy 200 đồng, vở vẽ 400 đồng.","en":"Play shop prices: crayon 300 dong, rubber 200 dong, pad 400 dong."}}),
        q("m2-mo-count-tt3", "m2-money", 1,
          {"vi":"Chơi bán hàng: hộp phấn giá 600 đồng. Con đưa tờ 1 000 đồng. Được trả lại mấy đồng?","en":"You play shop: chalk costs 600 dong. You pay with a 1,000 dong note. How much do you get back?"},
          {"vi":"400 đồng","en":"400 dong"},
          [{"vi":"500 đồng","en":"500 dong","loi":{"vi":"Con lấy giá hộp phấn cộng số này. Có ra đúng 1 000 không?","en":"Add this to the price of the chalk. Do you get exactly 1,000?"}},
            {"vi":"600 đồng","en":"600 dong","loi":{"vi":"Đó là tiền người bán giữ lại. Phần của con là phần nào?","en":"That is what the seller keeps. Which part is yours?"}}],
          {"vi":"Người bán giữ 600 đồng và trả lại 1 000 − 600 = 400 đồng.","en":"The seller keeps 600 dong and gives back 1,000 − 600 = 400 dong."}),
        q("m2-mo-count-tt4", "m2-money", 0,
          {"vi":"Con đổi hết tiền trong hai ô đầu ra tờ 100 đồng. Được mấy tờ?","en":"You swap all the money in the first two boxes for 100 dong notes. How many do you get?"},
          {"vi":"9 tờ","en":"9 notes"},
          [{"vi":"5 tờ","en":"5 notes","loi":{"vi":"Con mới đổi tờ 500. Lúc đầu con còn tiền nữa mà.","en":"You swapped only the 500 note. You had more money at the start."}},
            {"vi":"2 tờ","en":"2 notes","loi":{"vi":"Đổi ngang giá thì số tiền phải giữ nguyên. Hai tờ 100 được bao nhiêu?","en":"A fair swap keeps the same money. How much are two 100s?"}}],
          {"vi":"Có 400 + 500 = 900 đồng. 900 đồng là 9 tờ 100 đồng.","en":"You have 400 + 500 = 900 dong. That is 9 notes of 100 dong."},
          {"loai":"day","o":[{"vi":"Có 400 đồng","en":"Have 400 dong"},{"vi":"Thêm tờ 500 đồng","en":"Add a 500 dong note"},{"vi":"Đổi ra tờ 100: ?","en":"Swap for 100s: ?"}],"alt":{"vi":"Ba ô: có 400 đồng, thêm tờ 500 đồng, đổi ra tờ 100 đồng được mấy tờ chưa biết.","en":"Three boxes: have 400 dong, add a 500 dong note, swap for 100 dong notes, number unknown."}})
      ]
    },
    {
      id: "toan2-bm-hinh-khoi-2", title: {"vi":"Toán 2 · Luyện đường gấp khúc, tứ giác và khối (thêm)","en":"Maths 2 · Practise bent lines, quadrilaterals and solids (more)"}, goal: GOAL,
      levels: [
        lv("m2-ls-lines", "Đường gấp khúc và hình tứ giác", "Bent lines and quadrilaterals"),
        lv("m2-ls-solids", "Nhận biết khối trụ và khối cầu", "Telling cylinders and spheres")
      ],
      questions: [
        q("m2-ls-lines-de3", "m2-lines-solids", 2,
          {"vi":"Đường gấp khúc M dài hơn đường gấp khúc N mấy xăng-ti-mét?","en":"How many centimetres longer is bent line M than bent line N?"},
          {"vi":"3 cm","en":"3 cm"},
          [{"vi":"11 cm","en":"11 cm","loi":{"vi":"M có thêm một đoạn, nhưng các đoạn khác có dài bằng nhau không?","en":"M has one more part. But are the other parts the same length?"}},
            {"vi":"40 cm","en":"40 cm","loi":{"vi":"Đó là cả đường M. Con so với đường N xem hơn mấy.","en":"That is all of line M. How much more is it than line N?"}}],
          {"vi":"M: 13 + 16 + 11 = 40 cm. N: 22 + 15 = 37 cm. Hơn 40 − 37 = 3 cm.","en":"M: 13 + 16 + 11 = 40 cm. N: 22 + 15 = 37 cm. M is 40 − 37 = 3 cm longer."},
          {"loai":"duong","gap":true,"duong":[{"ten":{"vi":"Đường M","en":"Line M"},"chang":[{"vi":"13 cm","en":"13 cm"},{"vi":"16 cm","en":"16 cm"},{"vi":"11 cm","en":"11 cm"}]},{"ten":{"vi":"Đường N","en":"Line N"},"chang":[{"vi":"22 cm","en":"22 cm"},{"vi":"15 cm","en":"15 cm"}]}],"alt":{"vi":"Hai đường gấp khúc: M có ba đoạn 13 cm, 16 cm, 11 cm; N có hai đoạn 22 cm, 15 cm.","en":"Two bent lines: M has parts of 13 cm, 16 cm and 11 cm; N has parts of 22 cm and 15 cm."}}),
        q("m2-ls-lines-de4", "m2-lines-solids", 2,
          {"vi":"Cả đường gấp khúc dài 45 cm. Đoạn ở giữa dài mấy xăng-ti-mét?","en":"The whole bent line is 45 cm long. How long is the middle part?"},
          {"vi":"13 cm","en":"13 cm"},
          [{"vi":"32 cm","en":"32 cm","loi":{"vi":"Đó là hai đoạn đã biết. Đoạn còn lại là phần nào của 45 cm?","en":"Those are the two parts you know. Which part of the 45 cm is left?"}},
            {"vi":"31 cm","en":"31 cm","loi":{"vi":"Con mới bớt một đoạn. Hai bên có mấy đoạn đã biết?","en":"You took away only one part. How many known parts are there?"}}],
          {"vi":"Hai đoạn đã biết: 14 + 18 = 32 cm. Đoạn giữa: 45 − 32 = 13 cm.","en":"The parts you know: 14 + 18 = 32 cm. The middle part: 45 − 32 = 13 cm."},
          {"loai":"duong","gap":true,"duong":[{"ten":{"vi":"Cả đường: 45 cm","en":"Whole line: 45 cm"},"chang":[{"vi":"14 cm","en":"14 cm"},{"vi":"?","en":"?"},{"vi":"18 cm","en":"18 cm"}]}],"alt":{"vi":"Đường gấp khúc 45 cm có ba đoạn: 14 cm, chưa biết, 18 cm.","en":"A 45 cm bent line with three parts: 14 cm, unknown, 18 cm."}}),
        q("m2-ls-lines-tt3", "m2-lines-solids", 0,
          {"vi":"Con xếp ba que như hình. Đặt thêm que nối hai điểm nào thì được hình tứ giác?","en":"You lay three sticks as shown. Which two points should the last stick join to make a four-sided shape?"},
          {"vi":"Nối A với D","en":"Join A and D"},
          [{"vi":"Nối A với C","en":"Join A and C","loi":{"vi":"Con tô theo các que từ A. Hình khép kín có mấy cạnh?","en":"Trace the sticks from A. How many sides does the closed shape have?"}},
            {"vi":"Nối B với D","en":"Join B and D","loi":{"vi":"Que ở bên ngoài còn thừa ra không? Con đếm cạnh của hình khép kín.","en":"Is one stick left hanging out? Count the sides of the closed shape."}}],
          {"vi":"Nối A với D thì hình khép kín, có 4 cạnh AB, BC, CD, DA.","en":"Joining A and D closes the shape. It has 4 sides: AB, BC, CD, DA."},
          {"loai":"diem","diem":[["A",2,1],["B",3,4],["C",8,5],["D",10,2]],"net":[["doan","A","B"],["doan","B","C"],["doan","C","D"]],"alt":{"vi":"Bốn điểm A, B, C, D. Có ba đoạn thẳng nối A với B, B với C, C với D. Chỗ từ D về A còn hở.","en":"Four points A, B, C and D. Three segments join A to B, B to C and C to D. The gap from D back to A is open."}}),
        q("m2-ls-lines-tt4", "m2-lines-solids", 1,
          {"vi":"Sợi dây gấp khúc dài 26 cm. Con kéo cho nó thẳng ra. Bây giờ dây dài thế nào?","en":"A bent string is 26 cm long. You pull it straight. How long is it now?"},
          {"vi":"Vẫn là 26 cm","en":"Still 26 cm"},
          [{"vi":"Dài hơn 26 cm","en":"More than 26 cm","loi":{"vi":"Hai đầu dây xa nhau ra. Nhưng con có nối thêm dây không?","en":"The ends are farther apart. But did you add any string?"}},
            {"vi":"Ngắn hơn 26 cm","en":"Less than 26 cm","loi":{"vi":"Con lấy một sợi len, gấp khúc rồi duỗi ra. Có mất đoạn nào không?","en":"Take some wool, bend it, then straighten it. Did any of it go away?"}}],
          {"vi":"Kéo thẳng chỉ đổi hình dáng. Không thêm, không bớt dây nên vẫn là 26 cm.","en":"Pulling it straight only changes the shape. Nothing is added or cut, so it is still 26 cm."}),
        q("m2-ls-solids-de3", "m2-lines-solids", 1,
          {"vi":"Trong bốn đồ vật này, có mấy đồ vật dạng khối trụ?","en":"How many of these four things are shaped like a cylinder?"},
          {"vi":"2 đồ vật","en":"2 things"},
          [{"vi":"3 đồ vật","en":"3 things","loi":{"vi":"Vật nào tròn mọi phía, đặt đâu lăn đó? Vật ấy là khối gì?","en":"Which one is round all over and rolls anywhere? What solid is that?"}},
            {"vi":"1 đồ vật","en":"1 thing","loi":{"vi":"Khối trụ có thể to, có thể bé xíu. Con xem lại từng vật.","en":"A cylinder can be big or very small. Look at each thing again."}}],
          {"vi":"Lon sữa và cục pin tròn có hai đáy tròn, phẳng. Quả bóng là khối cầu, hộp giày là khối hộp.","en":"The milk tin and the round battery have two flat round ends. The ball is a sphere and the shoebox is a cuboid."},
          {"loai":"bang","cot":[{"vi":"Số","en":"No."},{"vi":"Đồ vật","en":"Thing"}],"hang":[["1",{"vi":"Lon sữa","en":"Milk tin"}],["2",{"vi":"Quả bóng","en":"Ball"}],["3",{"vi":"Hộp giày","en":"Shoebox"}],["4",{"vi":"Pin tròn","en":"Round battery"}]],"alt":{"vi":"Bảng bốn đồ vật: lon sữa, quả bóng, hộp giày, pin tròn.","en":"Table of four things: milk tin, ball, shoebox, round battery."}}),
        q("m2-ls-solids-de4", "m2-lines-solids", 0,
          {"vi":"Bảng ghi điều xảy ra khi đặt vật lên bàn. Vật nào là khối trụ?","en":"The table shows what each thing does on a table. Which one is a cylinder?"},
          {"vi":"Vật B","en":"Thing B"},
          [{"vi":"Vật A","en":"Thing A","loi":{"vi":"Khối trụ có hai đáy phẳng. Dựng đứng lên thì nó có đứng được không?","en":"A cylinder has two flat ends. Can it stand on one of them?"}},
            {"vi":"Vật C","en":"Thing C","loi":{"vi":"Khối trụ có thân cong. Đặt nằm rồi đẩy nhẹ thì sao?","en":"A cylinder has a curved side. What if you lay it down and push it?"}}],
          {"vi":"Khối trụ đứng được trên đáy phẳng và lăn được khi đặt nằm. Đó là vật B.","en":"A cylinder can stand on its flat end and roll on its side. That is thing B."},
          {"loai":"bang","cot":[{"vi":"Vật","en":"Thing"},{"vi":"Đứng","en":"Stands"},{"vi":"Lăn","en":"Rolls"}],"hang":[["A",{"vi":"Không","en":"No"},{"vi":"Có","en":"Yes"}],["B",{"vi":"Có","en":"Yes"},{"vi":"Có","en":"Yes"}],["C",{"vi":"Có","en":"Yes"},{"vi":"Không","en":"No"}]],"alt":{"vi":"Bảng: vật A không đứng được, lăn được; vật B đứng được và lăn được; vật C đứng được, không lăn được.","en":"Table: thing A cannot stand but rolls; thing B stands and rolls; thing C stands but does not roll."}}),
        q("m2-ls-solids-tt3", "m2-lines-solids", 2,
          {"vi":"Hộp quà dạng khối trụ. Con cắt giấy dán kín hai đáy. Cần hai miếng hình gì?","en":"A gift box is a cylinder. You cut paper to cover its two ends. What shape are the two pieces?"},
          {"vi":"Hình tròn","en":"Circles"},
          [{"vi":"Hình vuông","en":"Squares","loi":{"vi":"Con đặt lon đứng lên giấy, vẽ một vòng quanh đáy xem.","en":"Stand a tin on paper and draw around its end."}},
            {"vi":"Khối cầu","en":"Spheres","loi":{"vi":"Miếng giấy phẳng hay tròn như quả bóng?","en":"Is a piece of paper flat, or round like a ball?"}}],
          {"vi":"Hai đáy của khối trụ là hai hình tròn bằng nhau.","en":"The two ends of a cylinder are two equal circles."}),
        q("m2-ls-solids-tt4", "m2-lines-solids", 2,
          {"vi":"Linh dựng lon trên bàn rồi nói: “Nó không lăn nên không phải khối trụ.” Linh đúng không?","en":"Linh stands a tin on a table and says: “It does not roll, so it is not a cylinder.” Is Linh right?"},
          {"vi":"Sai, đặt nằm nó lăn","en":"No, it rolls on its side"},
          [{"vi":"Đúng, nó đứng yên mà","en":"Yes, it stays still","loi":{"vi":"Con lấy một cái lon, dựng đứng rồi đặt nằm. Hai lần có giống nhau không?","en":"Take a tin. Stand it up, then lay it down. Is it the same both times?"}},
            {"vi":"Sai, nó là khối cầu","en":"No, it is a sphere","loi":{"vi":"Khối cầu có đứng yên trên một đáy phẳng được không?","en":"Can a sphere stand still on a flat end?"}}],
          {"vi":"Lon có hai đáy tròn, phẳng nên đứng được. Đặt nằm thì lăn. Nó vẫn là khối trụ.","en":"The tin has two flat round ends, so it can stand. On its side it rolls. It is still a cylinder."})
      ]
    },
    {
      id: "toan2-bm-kha-nang-2", title: {"vi":"Toán 2 · Luyện chắc chắn, có thể, không thể (thêm)","en":"Maths 2 · Practise certain, possible, impossible (more)"}, goal: GOAL,
      levels: [
        lv("m2-ch-judge", "Chọn đúng chắc chắn, có thể hay không thể", "Choosing certain, possible or impossible"),
        lv("m2-ch-reason", "Nói về khả năng khi đồ trong hộp thay đổi hoặc có rất ít", "Judging chance when the box changes or has very few")
      ],
      questions: [
        q("m2-ch-judge-de3", "m2-chance", 0,
          {"vi":"Nhắm mắt lấy hai viên sỏi cùng một lúc. Câu nào đúng?","en":"Close your eyes and take two pebbles at once. Which is true?"},
          {"vi":"Chắc chắn có viên đen","en":"You surely get a black one"},
          [{"vi":"Chắc chắn có viên trắng","en":"You surely get a white one","loi":{"vi":"Con có thể lấy trúng hai viên cùng màu không? Màu nào?","en":"Can you get two of the same colour? Which colour?"}},
            {"vi":"Không thể có viên trắng","en":"You cannot get a white one","loi":{"vi":"Trong lọ có viên trắng nào không? Tay con có chạm vào nó được không?","en":"Is there a white pebble in the jar? Could your hand touch it?"}}],
          {"vi":"Chỉ có 1 viên trắng. Lấy hai viên thì ít nhất một viên là đen.","en":"There is only 1 white pebble. If you take two, at least one is black."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"viên sỏi","en":"pebble"},"hang":[{"soHinh":6,"nhan":{"vi":"Sỏi đen","en":"Black"}},{"soHinh":1,"nhan":{"vi":"Sỏi trắng","en":"White"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 1 viên sỏi: sỏi đen 6, sỏi trắng 1.","en":"Picture graph, each picture is 1 pebble: black 6, white 1."}}),
        q("m2-ch-judge-de4", "m2-chance", 1,
          {"vi":"Nhắm mắt lấy 1 quả bóng. Lấy ở túi nào thì chắc chắn được bóng đỏ?","en":"Close your eyes and take 1 ball. Which bag surely gives you a red one?"},
          {"vi":"Túi 2","en":"Bag 2"},
          [{"vi":"Túi 1","en":"Bag 1","loi":{"vi":"Có khi nào con lấy ra quả không đỏ ở túi này không?","en":"Could you ever take a ball that is not red from this bag?"}},
            {"vi":"Túi 3","en":"Bag 3","loi":{"vi":"Con tìm thử một quả đỏ trong túi này xem.","en":"Try to find a red ball in this bag."}}],
          {"vi":"Túi 2 toàn bóng đỏ nên lấy quả nào cũng đỏ. Túi 1 còn lẫn bóng vàng.","en":"Bag 2 has only red balls, so any ball is red. Bag 1 also has a yellow ball."},
          {"loai":"bang","cot":[{"vi":"Túi","en":"Bag"},{"vi":"Đỏ","en":"Red"},{"vi":"Vàng","en":"Yellow"}],"hang":[["1","7","1"],["2","2","0"],["3","0","5"]],"alt":{"vi":"Bảng bóng: túi 1 có 7 đỏ, 1 vàng; túi 2 có 2 đỏ, 0 vàng; túi 3 có 0 đỏ, 5 vàng.","en":"Ball table: bag 1 has 7 red, 1 yellow; bag 2 has 2 red, 0 yellow; bag 3 has 0 red, 5 yellow."}}),
        q("m2-ch-judge-tt3", "m2-chance", 1,
          {"vi":"Việc nào chỉ là có thể thôi, không chắc chắn?","en":"Which of these is possible, but not certain?"},
          {"vi":"Chiều mai trời mưa","en":"It rains tomorrow afternoon"},
          [{"vi":"Sau Thứ Hai là Thứ Ba","en":"Tuesday comes after Monday","loi":{"vi":"Có khi nào thứ tự các ngày trong tuần bị đổi không?","en":"Does the order of the days ever change?"}},
            {"vi":"Hòn đá tự bay lên trời","en":"A stone flies up by itself","loi":{"vi":"Con thả một cục tẩy xuống nệm. Nó đi về phía nào?","en":"Drop a rubber on a cushion. Which way does it go?"}}],
          {"vi":"Chiều mai có khi mưa, có khi không. Đó là điều có thể.","en":"Tomorrow afternoon it may rain or it may not. That is possible."}),
        q("m2-ch-judge-tt4", "m2-chance", 0,
          {"vi":"Úp ba thẻ rồi rút một. Tí nói: “Chắc chắn được số bé hơn 10.” Tí đúng không?","en":"Turn the three cards over and take one. Ti says: “It is surely less than 10.” Is Ti right?"},
          {"vi":"Đúng, thẻ nào cũng vậy","en":"Yes, all of them are"},
          [{"vi":"Sai, chỉ có thể thôi","en":"No, it is only possible","loi":{"vi":"Con tìm thử một thẻ không bé hơn 10 xem.","en":"Try to find a card that is not less than 10."}},
            {"vi":"Sai, không thể được","en":"No, it is impossible","loi":{"vi":"Con lật thử một thẻ. Số ấy so với 10 thế nào?","en":"Turn one card over. How does it compare with 10?"}}],
          {"vi":"2, 4, 6 đều bé hơn 10. Rút thẻ nào cũng được số bé hơn 10.","en":"2, 4 and 6 are all less than 10. Any card you take is less than 10."},
          {"loai":"bang","cot":[{"vi":"Thẻ","en":"Card"},{"vi":"Số","en":"Number"}],"hang":[["A","2"],["B","4"],["C","6"]],"alt":{"vi":"Bảng ba thẻ: A là 2, B là 4, C là 6.","en":"Table of three cards: A is 2, B is 4, C is 6."}}),
        q("m2-ch-reason-de3", "m2-chance", 2,
          {"vi":"Phải bỏ ra ít nhất mấy viên để lấy viên nào cũng chắc chắn là bi vàng?","en":"At least how many marbles must you take out so that every pick is surely yellow?"},
          {"vi":"2 viên","en":"2 marbles"},
          [{"vi":"1 viên","en":"1 marble","loi":{"vi":"Bỏ ra chừng ấy rồi, trong hộp còn viên nào không vàng không?","en":"After that, is there still a marble that is not yellow?"}},
            {"vi":"5 viên","en":"5 marbles","loi":{"vi":"Con định bỏ màu nào ra? Đếm màu ấy xem.","en":"Which colour do you want to take out? Count that colour."}}],
          {"vi":"Có 2 viên xanh. Bỏ cả 2 viên thì trong hộp toàn bi vàng.","en":"There are 2 blue marbles. Take both out and only yellow ones are left."},
          {"loai":"tranh","moiHinh":1,"vat":{"vi":"viên bi","en":"marble"},"hang":[{"soHinh":5,"nhan":{"vi":"Bi vàng","en":"Yellow"}},{"soHinh":2,"nhan":{"vi":"Bi xanh","en":"Blue"}}],"alt":{"vi":"Biểu đồ tranh, mỗi hình 1 viên bi: bi vàng 5, bi xanh 2.","en":"Picture graph, each picture is 1 marble: yellow 5, blue 2."}}),
        q("m2-ch-reason-de4", "m2-chance", 2,
          {"vi":"Lúc đầu chắc chắn rút được thẻ đỏ. Sau khi thêm thẻ vàng thì sao?","en":"At first you surely get a red card. What about after you add the yellow card?"},
          {"vi":"Có thể ra thẻ đỏ","en":"You may get red"},
          [{"vi":"Vẫn chắc chắn ra đỏ","en":"You surely get red","loi":{"vi":"Bây giờ con có thể rút trúng thẻ nào không đỏ không?","en":"Now could you get a card that is not red?"}},
            {"vi":"Không thể ra thẻ đỏ","en":"You cannot get red","loi":{"vi":"Mấy thẻ đỏ còn ở trong hộp không?","en":"Are the red cards still in the box?"}}],
          {"vi":"Hộp có cả đỏ và vàng. Có khi ra đỏ, có khi ra vàng nên chỉ là có thể.","en":"The box has red and yellow now. You may get either, so red is possible but not certain."},
          {"loai":"day","o":[{"vi":"Hộp có 4 thẻ đỏ","en":"A box has 4 red cards"},{"vi":"Thêm 1 thẻ vàng","en":"Add 1 yellow card"},{"vi":"Rút 1 thẻ: ?","en":"Take 1 card: ?"}],"alt":{"vi":"Ba ô: hộp có 4 thẻ đỏ, thêm 1 thẻ vàng, rút 1 thẻ chưa biết màu.","en":"Three boxes: a box has 4 red cards, add 1 yellow card, take 1 card of unknown colour."}}),
        q("m2-ch-reason-tt3", "m2-chance", 0,
          {"vi":"Nam lấy được viên kẹo cam rồi ăn mất. Lần sau có lấy được kẹo cam nữa không?","en":"Nam gets the orange sweet and eats it. Can Nam get an orange one next time?"},
          {"vi":"Không thể","en":"Impossible"},
          [{"vi":"Có thể","en":"Possible","loi":{"vi":"Con che một viên cam đi. Trong lọ còn viên cam nào không?","en":"Cover one orange sweet. Is there another one in the jar?"}},
            {"vi":"Chắc chắn","en":"Certain","loi":{"vi":"Bây giờ trong lọ còn những viên vị gì?","en":"Which flavours are left in the jar now?"}}],
          {"vi":"Lọ chỉ có 1 viên cam và Nam ăn rồi. Còn lại toàn kẹo nho.","en":"There was only 1 orange sweet and Nam ate it. Only grape sweets are left."},
          {"loai":"bang","cot":[{"vi":"Vị kẹo","en":"Sweet"},{"vi":"Lúc đầu","en":"At first"}],"hang":[[{"vi":"Cam","en":"Orange"},"1"],[{"vi":"Nho","en":"Grape"},"3"]],"alt":{"vi":"Bảng kẹo trong lọ lúc đầu: cam 1 viên, nho 3 viên.","en":"Table of sweets in the jar at first: orange 1, grape 3."}}),
        q("m2-ch-reason-tt4", "m2-chance", 1,
          {"vi":"Con thêm 6 bi đỏ vào hộp. Sơn nói: “Bây giờ chắc chắn lấy được bi đỏ.” Sơn đúng không?","en":"You add 6 red marbles to the box. Son says: “Now you surely get a red one.” Is Son right?"},
          {"vi":"Sai, còn bi xanh","en":"No, blue ones are there"},
          [{"vi":"Đúng, đỏ nhiều quá","en":"Yes, there is so much red","loi":{"vi":"Mấy viên bi xanh có biến mất không? Tay con chạm vào chúng được không?","en":"Did the blue marbles go away? Could your hand touch one?"}},
            {"vi":"Sai, hết bi đỏ rồi","en":"No, there is no red now","loi":{"vi":"Con thêm vào hay lấy ra? Trong hộp có mấy màu?","en":"Did you add or take away? How many colours are in the box?"}}],
          {"vi":"Đỏ nhiều hơn nhưng vẫn còn 2 bi xanh. Có khi lấy trúng bi xanh nên chưa chắc chắn.","en":"There is more red, but the 2 blue marbles are still there. You may get blue, so red is not certain."},
          {"loai":"bang","cot":[{"vi":"Bi","en":"Marbles"},{"vi":"Lúc đầu","en":"At first"}],"hang":[[{"vi":"Đỏ","en":"Red"},"2"],[{"vi":"Xanh","en":"Blue"},"2"]],"alt":{"vi":"Bảng bi trong hộp lúc đầu: đỏ 2 viên, xanh 2 viên.","en":"Table of marbles in the box at first: red 2, blue 2."}})
      ]
    },
    {
      id: "toan2-bm-diem-duong-2", title: {"vi":"Toán 2 · Luyện điểm, đoạn thẳng, đường thẳng (thêm)","en":"Maths 2 · Practise points, segments and lines (more)"}, goal: GOAL,
      levels: [
        lv("m2-pt-identify", "Phân biệt đoạn thẳng, đường thẳng, đường cong", "Telling segments, straight lines and curves apart"),
        lv("m2-pt-collinear", "Nhận ra ba điểm thẳng hàng", "Spotting three points in one line")
      ],
      questions: [
        q("m2-pt-identify-de3", "m2-points-lines", 1,
          {"vi":"Trong hình có tất cả mấy đoạn thẳng?","en":"How many straight segments are in the picture?"},
          {"vi":"2 đoạn thẳng","en":"2 segments"},
          [{"vi":"3 đoạn thẳng","en":"3 segments","loi":{"vi":"Con đặt cạnh thước dọc theo từng nét. Nét nào không sát thước?","en":"Put a ruler along each line. Which one does not fit the ruler?"}},
            {"vi":"1 đoạn thẳng","en":"1 segment","loi":{"vi":"Đoạn thẳng có thể nằm ngang, có thể đứng. Con đếm lại xem.","en":"A segment can lie flat or stand up. Count again."}}],
          {"vi":"Hai đoạn thẳng là AB và BD. Nét từ B tới C bị cong.","en":"The two segments are AB and BD. The line from B to C is curved."},
          {"loai":"diem","diem":[["A",2,4],["B",6,4],["C",10,4],["D",6,1]],"net":[["doan","A","B"],["cong","B","C"],["doan","B","D"]],"alt":{"vi":"Bốn điểm: A, B, C ở hàng trên, D ở dưới B. Nét A tới B thẳng, nét B tới C uốn xuống, nét B tới D thẳng.","en":"Four points: A, B and C along the top, D below B. The line from A to B is straight, B to C bends down, B to D is straight."}}),
        q("m2-pt-identify-de4", "m2-points-lines", 0,
          {"vi":"Nối từng cặp điểm trong hình. Vẽ được tất cả mấy đoạn thẳng?","en":"Join every pair of points in the picture. How many segments can you draw?"},
          {"vi":"3 đoạn thẳng","en":"3 segments"},
          [{"vi":"2 đoạn thẳng","en":"2 segments","loi":{"vi":"Con vẽ thử ra giấy. Còn hai điểm nào chưa nối với nhau không?","en":"Draw it on paper. Are there two points you have not joined?"}},
            {"vi":"6 đoạn thẳng","en":"6 segments","loi":{"vi":"Con đi từ A tới B rồi từ B về A. Đó là một đoạn hay hai đoạn?","en":"Go from A to B, then back from B to A. Is that one segment or two?"}}],
          {"vi":"Đó là AB, BC và AC. AB với BA là cùng một đoạn.","en":"They are AB, BC and AC. AB and BA are the same segment."},
          {"loai":"diem","diem":[["A",2,2],["B",6,5],["C",10,1]],"net":[],"alt":{"vi":"Ba điểm chưa nối: A ở bên trái, B ở trên cao, C ở dưới bên phải.","en":"Three points not joined: A on the left, B high up, C low on the right."}}),
        q("m2-pt-identify-tt3", "m2-points-lines", 2,
          {"vi":"Con kéo dài mãi đoạn thẳng AB về cả hai phía. Được hình gì?","en":"You make segment AB go on forever both ways. What do you get?"},
          {"vi":"Đường thẳng AB","en":"Straight line AB"},
          [{"vi":"Đường cong AB","en":"Curved line AB","loi":{"vi":"Con đặt thước rồi vẽ tiếp theo cạnh thước. Nét có cong không?","en":"Put down a ruler and keep drawing along it. Does the line bend?"}},
            {"vi":"Đoạn thẳng dài hơn","en":"A longer segment","loi":{"vi":"Đoạn thẳng có hai đầu mút. Kéo mãi thì có chỗ dừng không?","en":"A segment has two ends. If it goes on forever, does it stop?"}}],
          {"vi":"Đoạn thẳng dừng ở hai đầu. Kéo dài mãi về hai phía thì thành đường thẳng.","en":"A segment stops at both ends. If it goes on forever both ways, it is a straight line."}),
        q("m2-pt-identify-tt4", "m2-points-lines", 2,
          {"vi":"Bình kéo căng sợi dây giữa hai tay, nói: “Nó giống đoạn thẳng.” Bình đúng không?","en":"Binh pulls a string tight between two hands and says: “It is like a segment.” Is Binh right?"},
          {"vi":"Đúng, thẳng và có hai đầu","en":"Yes, straight with two ends"},
          [{"vi":"Sai, nó giống đường cong","en":"No, it is like a curve","loi":{"vi":"Con kéo căng một sợi len rồi áp vào cạnh thước xem.","en":"Pull some wool tight and hold it against a ruler."}},
            {"vi":"Sai, nó giống đường thẳng","en":"No, it is like a straight line","loi":{"vi":"Sợi dây có dài mãi không, hay dừng ở hai bàn tay?","en":"Does the string go on forever, or stop at the hands?"}}],
          {"vi":"Dây căng thì thẳng và dừng ở hai bàn tay, giống đoạn thẳng có hai đầu.","en":"A tight string is straight and stops at the two hands, like a segment with two ends."}),
        q("m2-pt-collinear-de3", "m2-points-lines", 0,
          {"vi":"Xoá chấm nào thì ba chấm còn lại thẳng hàng?","en":"Which dot can you rub out so that the other three are in line?"},
          {"vi":"Chấm B","en":"Dot B"},
          [{"vi":"Chấm A","en":"Dot A","loi":{"vi":"Con che chấm này rồi đặt thước qua các chấm còn lại.","en":"Cover this dot. Put a ruler along the dots that are left."}},
            {"vi":"Chấm C","en":"Dot C","loi":{"vi":"Ba chấm còn lại nối vào nhau thì thẳng hay gãy?","en":"If you join the three dots left, is it straight or bent?"}}],
          {"vi":"Bỏ B thì A, C, D cùng nằm trên cạnh thước. Hàng nghiêng cũng là thẳng hàng.","en":"Without B, the dots A, C and D all touch the ruler. A slanted row is in line too."},
          {"loai":"diem","diem":[["A",2,2],["B",6,5],["C",6,3],["D",10,4]],"net":[],"alt":{"vi":"Bốn chấm: A ở thấp bên trái, C cao hơn một chút ở giữa, D cao hơn nữa ở bên phải, B ở phía trên C.","en":"Four dots: A low on the left, C a little higher in the middle, D higher still on the right, B above C."}}),
        q("m2-pt-collinear-de4", "m2-points-lines", 1,
          {"vi":"Trong hình có mấy nhóm ba điểm thẳng hàng?","en":"How many groups of three points are in line?"},
          {"vi":"2 nhóm","en":"2 groups"},
          [{"vi":"1 nhóm","en":"1 group","loi":{"vi":"Con xoay thước quanh điểm ở giữa. Thước chạm ba điểm mấy lần?","en":"Turn a ruler around the middle point. How many times does it touch three points?"}},
            {"vi":"4 nhóm","en":"4 groups","loi":{"vi":"Con đặt thước dọc theo từng mép hình. Mỗi mép có đủ ba điểm không?","en":"Put a ruler along each edge. Are there three points on it?"}}],
          {"vi":"Hai nhóm là A, B, C và D, B, E. Cả hai đều đi qua điểm B ở giữa.","en":"The groups are A, B, C and D, B, E. Both go through B in the middle."},
          {"loai":"diem","diem":[["A",2,5],["B",6,3],["C",10,1],["D",2,1],["E",10,5]],"net":[],"alt":{"vi":"Năm điểm: A góc trên bên trái, E góc trên bên phải, B ở giữa, D góc dưới bên trái, C góc dưới bên phải.","en":"Five points: A top left, E top right, B in the middle, D bottom left, C bottom right."}}),
        q("m2-pt-collinear-tt3", "m2-points-lines", 1,
          {"vi":"Nhìn từ cọc đầu, cọc giữa che kín cọc cuối. Ba cọc to bằng nhau. Chúng đứng thế nào?","en":"You look from the first post. The middle post hides the last one. The posts are the same size. How do they stand?"},
          {"vi":"Đứng thẳng hàng","en":"In a line"},
          [{"vi":"Đứng thành góc","en":"In a corner shape","loi":{"vi":"Con dựng ba cây bút rồi nhắm một mắt nhìn thử.","en":"Stand up three pens. Close one eye and look along them."}},
            {"vi":"Đứng sát vào nhau","en":"Close together","loi":{"vi":"Hai cây bút đặt xa nhau có che nhau được không? Con thử xem.","en":"Can two pens far apart still hide each other? Try it."}}],
          {"vi":"Mắt nhìn theo đường thẳng. Cọc giữa che cọc cuối vì cả ba nằm trên một đường thẳng.","en":"You see along a straight line. The middle post hides the last one because all three are on one line."}),
        q("m2-pt-collinear-tt4", "m2-points-lines", 0,
          {"vi":"Dời chấm Y xuống ngang với X và Z. Lúc ấy ba chấm thế nào?","en":"Move dot Y down level with X and Z. How are the three dots then?"},
          {"vi":"Thẳng hàng","en":"In line"},
          [{"vi":"Vẫn gãy ở Y","en":"Still bent at Y","loi":{"vi":"Con vẽ chấm Y mới rồi đặt thước từ X tới Z.","en":"Draw the new dot Y. Put a ruler from X to Z."}},
            {"vi":"Thành đường cong","en":"On a curve","loi":{"vi":"Con nối ba chấm mới xem nét có uốn không.","en":"Join the three new dots. Does the line bend?"}}],
          {"vi":"Y mới nằm cùng hàng ngang với X và Z nên thước chạm cả ba chấm.","en":"The new Y is in the same row as X and Z, so a ruler touches all three dots."},
          {"loai":"diem","diem":[["X",2,2],["Y",6,5],["Z",10,2]],"net":[["doan","X","Y"],["doan","Y","Z"]],"alt":{"vi":"X ở dưới bên trái, Z ở dưới bên phải, Y ở trên cao ở giữa. Có đoạn thẳng nối X với Y và Y với Z.","en":"X is low on the left, Z low on the right, Y high in the middle. Segments join X to Y and Y to Z."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2BaiMoi10Drills };
})(typeof window === 'undefined' ? globalThis : window);

/* Bộ luyện Toán 2 cho các bài mới, phần 2: 4 kĩ năng, mỗi kĩ năng 4 câu (de1 hiểu, de2 dùng, tt1 đời thực, tt2 xem lại lời bạn hoặc đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m2-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop2-bai-moi-2.test.js.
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

  KL.toan2BaiMoi2Drills = [
    {
      id: "toan2-bm-do-dai", title: {"vi":"Toán 2 · Luyện đề-xi-mét, mét, ki-lô-mét","en":"Maths 2 · Practise decimetres, metres and kilometres"}, goal: GOAL,
      levels: [
        lv("m2-le-units", "Đổi và chọn đơn vị dm, m, km", "Converting and choosing dm, m and km"),
        lv("m2-le-measure", "Đọc số đo trên thước và tính độ dài", "Reading a ruler and working out lengths")
      ],
      questions: [
        q("m2-le-units-de1", "m2-lengths", 1,
          {"vi":"Băng vải đỏ trong bảng dài bao nhiêu xăng-ti-mét?","en":"How many centimetres long is the red ribbon in the table?"},
          {"vi":"70 cm","en":"70 cm"},
          [{"vi":"17 cm","en":"17 cm","loi":{"vi":"1 dm dài mấy xăng-ti-mét? Con đếm thêm lần lượt cho từng đề-xi-mét nhé.","en":"How many centimetres are in 1 dm? Count on, one decimetre at a time."}},
            {"vi":"700 cm","en":"700 cm","loi":{"vi":"Con xoè gang tay xem 1 dm dài chừng nào, rồi nhớ lại 1 dm bằng mấy cm.","en":"Stretch your hand to picture 1 dm. How many cm is that?"}}],
          {"vi":"Băng vải đỏ dài 7 dm. Vì 1 dm = 10 cm nên 7 dm = 70 cm.","en":"The red ribbon is 7 dm long. Since 1 dm = 10 cm, 7 dm = 70 cm."},
          {"loai":"bang","cot":[{"vi":"Băng vải","en":"Ribbon"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Vải xanh","en":"Blue"},"5 dm"],[{"vi":"Vải đỏ","en":"Red"},"7 dm"],[{"vi":"Vải vàng","en":"Yellow"},"4 dm"]],"alt":{"vi":"Bảng độ dài ba băng vải: vải xanh 5 dm, vải đỏ 7 dm, vải vàng 4 dm.","en":"Table of three ribbons: blue 5 dm, red 7 dm, yellow 4 dm."}}),
        q("m2-le-units-de2", "m2-lengths", 0,
          {"vi":"Chiều dài chiếc bảng lớp trong bảng nên điền đơn vị nào?","en":"Which unit fits the length of the classroom board in the table?"},
          {"vi":"Mét","en":"Metre"},
          [{"vi":"Xăng-ti-mét","en":"Centimetre","loi":{"vi":"3 cm chỉ bằng chiều rộng hai ngón tay. Chiếc bảng lớp dài cỡ nào nhỉ?","en":"3 cm is only about two fingers wide. How long is a classroom board?"}},
            {"vi":"Ki-lô-mét","en":"Kilometre","loi":{"vi":"Đơn vị này dùng đo quãng đường rất xa. Bảng lớp có dài như con đường không?","en":"This unit is for very long roads. Is a classroom board as long as a road?"}}],
          {"vi":"Bảng lớp dài khoảng 3 m, nên chọn đơn vị mét là hợp lí nhất.","en":"A classroom board is about 3 m long, so metres fit best."},
          {"loai":"bang","cot":[{"vi":"Đồ vật","en":"Object"},{"vi":"Số đo","en":"Measure"}],"hang":[[{"vi":"Bút sáp","en":"Crayon"},"9 ?"],[{"vi":"Bảng lớp","en":"Board"},"3 ?"],[{"vi":"Đường làng","en":"Road"},"2 ?"]],"alt":{"vi":"Bảng số đo còn thiếu đơn vị: bút sáp 9, bảng lớp 3, đường làng 2.","en":"Table with missing units: crayon 9, classroom board 3, village road 2."}}),
        q("m2-le-units-tt1", "m2-lengths", 2,
          {"vi":"Nhìn bảng, đồ vật nào dài bằng chiếc thước kẻ của Lan?","en":"Looking at the table, which object is as long as Lan’s ruler?"},
          {"vi":"Hộp bút","en":"Pencil case"},
          [{"vi":"Quyển vở","en":"Exercise book","loi":{"vi":"Con đổi tất cả các số đo về cùng đơn vị cm rồi so với thước kẻ nhé.","en":"Convert all measurements to cm first, then compare with the ruler."}},
            {"vi":"Cả hai vật","en":"Both objects","loi":{"vi":"Con so từng số đo sau khi đổi cùng đơn vị xem có mấy vật bằng thước kẻ.","en":"Compare each measurement in the same unit to see how many match the ruler."}}],
          {"vi":"Hộp bút dài 2 dm = 20 cm, bằng đúng chiều dài chiếc thước kẻ 20 cm.","en":"The pencil case is 2 dm = 20 cm, matching the 20 cm ruler."},
          {"loai":"bang","cot":[{"vi":"Đồ dùng","en":"Item"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Thước kẻ","en":"Ruler"},"20 cm"],[{"vi":"Hộp bút","en":"Case"},"2 dm"],[{"vi":"Quyển vở","en":"Notebook"},"25 cm"]],"alt":{"vi":"Bảng độ dài ba đồ dùng: thước kẻ 20 cm, hộp bút 2 dm, quyển vở 25 cm.","en":"Table of three school items: ruler 20 cm, pencil case 2 dm, notebook 25 cm."}}),
        q("m2-le-units-tt2", "m2-lengths", 2,
          {"vi":"Hà đổi độ dài sợi dây như trong bảng. Hà đổi đúng không?","en":"Ha converted the rope length as shown in the table. Is Ha right?"},
          {"vi":"Đúng, bằng 6 m","en":"Yes, it is 6 m"},
          [{"vi":"Sai, bằng 60 m","en":"No, it is 60 m","loi":{"vi":"Mỗi 10 dm mới ghép thành 1 m. Con đếm xem 60 dm gồm mấy chục dm nhé.","en":"Every 10 dm make 1 m. Count how many tens of dm are in 60 dm."}},
            {"vi":"Sai, bằng 600 m","en":"No, it is 600 m","loi":{"vi":"Đơn vị mét lớn hơn đề-xi-mét. Khi đổi sang mét thì số đo tăng hay giảm?","en":"A metre is bigger than a decimetre. Does the number get smaller or bigger?"}}],
          {"vi":"Vì 10 dm = 1 m nên 60 dm = 6 m. Hà đã đổi đúng.","en":"Since 10 dm = 1 m, 60 dm = 6 m. Ha converted it rightly."},
          {"loai":"bang","cot":[{"vi":"Sợi dây","en":"Rope"},{"vi":"Số đo","en":"Measure"}],"hang":[[{"vi":"Ban đầu","en":"Start"},"60 dm"],[{"vi":"Hà đổi","en":"Ha wrote"},"6 m"]],"alt":{"vi":"Bảng ghi độ dài sợi dây ban đầu 60 dm, Hà đổi thành 6 m.","en":"Table showing initial rope length 60 dm and Ha’s conversion 6 m."}}),
        q("m2-le-measure-de1", "m2-lengths", 0,
          {"vi":"Cây bút màu trên thước dài bao nhiêu xăng-ti-mét?","en":"How many centimetres long is the coloured pencil on the ruler?"},
          {"vi":"7 cm","en":"7 cm"},
          [{"vi":"6 cm","en":"6 cm","loi":{"vi":"Con nhìn xem đầu bên phải của bút chạm vạch nào nhé.","en":"Look at which mark the right end of the pencil touches."}},
            {"vi":"8 cm","en":"8 cm","loi":{"vi":"Con đếm từng khoảng 1 cm từ đầu bên trái tới đầu bên phải cây bút nhé.","en":"Count each 1 cm space from the left end to the right end of the pencil."}}],
          {"vi":"Bút màu nằm từ vạch 0 tới vạch 7 trên thước nên dài 7 cm.","en":"The pencil goes from mark 0 to mark 7, so it is 7 cm long."},
          {"loai":"thuoc","dai":10,"tu":0,"den":7,"nhan":{"vi":"Bút màu","en":"Pencil"},"alt":{"vi":"Thước cm từ 0 đến 10, cây bút màu đặt từ vạch 0 tới vạch 7.","en":"Centimetre ruler from 0 to 10 with a coloured pencil from mark 0 to mark 7."}}),
        q("m2-le-measure-de2", "m2-lengths", 1,
          {"vi":"Chiếc ghim kẹp đặt trên thước như hình dài mấy xăng-ti-mét?","en":"How many centimetres long is the clip on the ruler?"},
          {"vi":"6 cm","en":"6 cm"},
          [{"vi":"10 cm","en":"10 cm","loi":{"vi":"Đầu bên trái chiếc ghim có nằm ở vạch 0 không? Con đếm từng khoảng 1 cm nhé.","en":"Does the left end sit at 0? Count each 1 cm step from left end to right end."}},
            {"vi":"14 cm","en":"14 cm","loi":{"vi":"Chiếc ghim có dài hơn cả cây thước không? Con đếm số khoảng giữa hai đầu nhé.","en":"Is the clip longer than the whole ruler? Count the spaces between its ends."}}],
          {"vi":"Ghim nằm từ vạch 4 đến vạch 10 nên dài 10 − 4 = 6 cm.","en":"The clip lies from mark 4 to mark 10, so it is 10 − 4 = 6 cm long."},
          {"loai":"thuoc","dai":10,"tu":4,"den":10,"nhan":{"vi":"Chiếc ghim","en":"Clip"},"alt":{"vi":"Thước cm từ 0 đến 10, chiếc ghim đặt từ vạch 4 tới vạch 10.","en":"Centimetre ruler from 0 to 10 with a clip from mark 4 to mark 10."}}),
        q("m2-le-measure-tt1", "m2-lengths", 1,
          {"vi":"Cô Hoa đi tới chợ theo con đường trong hình. Cô đi hết mấy mét?","en":"Ms Hoa walks to the market along the path shown. How many metres is that?"},
          {"vi":"65 m","en":"65 m"},
          [{"vi":"55 m","en":"55 m","loi":{"vi":"Con cộng hai số đơn vị trước. Được hơn 10 thì con làm gì tiếp?","en":"Add the ones first. What do you do when they make more than 10?"}},
            {"vi":"7 m","en":"7 m","loi":{"vi":"Cô Hoa đi cả hai chặng. Cả quãng đường có ngắn hơn một chặng được không?","en":"Ms Hoa walks both parts. Can the whole way be shorter than one part?"}}],
          {"vi":"Hai chặng cùng đơn vị mét nên tổng quãng đường là 36 + 29 = 65 m.","en":"Both parts are in metres, so the total distance is 36 + 29 = 65 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường tới chợ","en":"Market path"},"chang":[{"vi":"36 m","en":"36 m"},{"vi":"29 m","en":"29 m"}]}],"alt":{"vi":"Đường tới chợ gồm hai chặng nối tiếp dài 36 m và 29 m.","en":"Path to the market with two joined stretches of 36 m and 29 m."}}),
        q("m2-le-measure-tt2", "m2-lengths", 0,
          {"vi":"Con đẩy cái kẹp trong hình sang trái 2 cm. Bây giờ cái kẹp dài mấy xăng-ti-mét?","en":"Slide the peg in the picture 2 cm to the left. How long is it now?"},
          {"vi":"5 cm","en":"5 cm"},
          [{"vi":"3 cm","en":"3 cm","loi":{"vi":"Khi con đẩy cái kẹp trượt trên thước, bản thân cái kẹp có bị ngắn đi không?","en":"When you slide a peg along a ruler, does the peg itself shrink?"}},
            {"vi":"6 cm","en":"6 cm","loi":{"vi":"Đẩy xong thì đầu bên trái của cái kẹp có nằm ở vạch 0 không?","en":"After the slide, is the left end of the peg at mark 0?"}}],
          {"vi":"Cái kẹp chuyển tới vạch 1 đến vạch 6. Nó vẫn dài 6 − 1 = 5 cm.","en":"The peg moves to marks 1 to 6. It is still 6 − 1 = 5 cm long."},
          {"loai":"thuoc","dai":10,"tu":3,"den":8,"nhan":{"vi":"Cái kẹp","en":"Peg"},"alt":{"vi":"Thước cm từ 0 đến 10, cái kẹp đặt từ vạch 3 tới vạch 8.","en":"Centimetre ruler from 0 to 10 with a peg from mark 3 to mark 8."}})
      ]
    },
    {
      id: "toan2-bm-hinh-khoi", title: {"vi":"Toán 2 · Luyện đường gấp khúc, tứ giác và khối","en":"Maths 2 · Practise bent lines, quadrilaterals and solids"}, goal: GOAL,
      levels: [
        lv("m2-ls-lines", "Đường gấp khúc và hình tứ giác", "Bent lines and quadrilaterals"),
        lv("m2-ls-solids", "Nhận biết khối trụ và khối cầu", "Telling cylinders and spheres")
      ],
      questions: [
        q("m2-ls-lines-de1", "m2-lines-solids", 2,
          {"vi":"Độ dài đường gấp khúc trong hình là bao nhiêu xăng-ti-mét?","en":"How many centimetres long is the bent line in the picture?"},
          {"vi":"28 cm","en":"28 cm"},
          [{"vi":"20 cm","en":"20 cm","loi":{"vi":"Con nhìn lại hình xem đã cộng đủ cả ba đoạn thẳng hay còn sót đoạn nào.","en":"Check the picture to see whether you added all three segments or missed one."}},
            {"vi":"19 cm","en":"19 cm","loi":{"vi":"Đường gấp khúc trong hình có mấy đoạn nối tiếp? Con cộng từng đoạn một nhé.","en":"How many joined segments are in the picture? Add them one by one."}}],
          {"vi":"Cộng cả ba đoạn thẳng: 9 + 11 + 8 = 28 cm.","en":"Adding all three segments: 9 + 11 + 8 = 28 cm."},
          {"loai":"duong","gap":true,"duong":[{"ten":{"vi":"Đường gấp khúc","en":"Bent line"},"chang":[{"vi":"9 cm","en":"9 cm"},{"vi":"11 cm","en":"11 cm"},{"vi":"8 cm","en":"8 cm"}]}],"alt":{"vi":"Đường gấp khúc gồm ba đoạn thẳng nối tiếp dài 9 cm, 11 cm và 8 cm.","en":"Bent line of three joined segments: 9 cm, 11 cm and 8 cm."}}),
        q("m2-ls-lines-de2", "m2-lines-solids", 2,
          {"vi":"Nhìn bảng mô tả các hình, hình nào là hình tứ giác?","en":"Looking at the table of shapes, which one is a quadrilateral?"},
          {"vi":"Hình 3","en":"Shape 3"},
          [{"vi":"Hình 2","en":"Shape 2","loi":{"vi":"Hình tứ giác cần đủ 4 cạnh và phải thế nào nữa? Con xem lại bảng nhé.","en":"A quadrilateral needs 4 sides and what else? Check the table again."}},
            {"vi":"Hình 1","en":"Shape 1","loi":{"vi":"Con nhớ xem một hình tứ giác cần có mấy cạnh thẳng khép kín nhé.","en":"Think about how many closed straight sides a quadrilateral needs."}}],
          {"vi":"Hình tứ giác phải khép kín và có đúng 4 cạnh, nên Hình 3 là hình tứ giác.","en":"A quadrilateral must be closed with 4 sides, so Shape 3 is a quadrilateral."},
          {"loai":"bang","cot":[{"vi":"Hình","en":"Shape"},{"vi":"Cạnh","en":"Sides"},{"vi":"Khép kín","en":"Closed"}],"hang":[[{"vi":"Hình 1","en":"Shape 1"},"3",{"vi":"Có","en":"Yes"}],[{"vi":"Hình 2","en":"Shape 2"},"4",{"vi":"Chưa","en":"No"}],[{"vi":"Hình 3","en":"Shape 3"},"4",{"vi":"Có","en":"Yes"}],[{"vi":"Hình 4","en":"Shape 4"},"5",{"vi":"Có","en":"Yes"}]],"alt":{"vi":"Bảng bốn hình: Hình 1 có 3 cạnh khép kín; Hình 2 có 4 cạnh chưa khép kín; Hình 3 có 4 cạnh khép kín; Hình 4 có 5 cạnh khép kín.","en":"Table of four shapes: Shape 1 has 3 closed sides; Shape 2 has 4 open sides; Shape 3 has 4 closed sides; Shape 4 has 5 closed sides."}}),
        q("m2-ls-lines-tt1", "m2-lines-solids", 0,
          {"vi":"Có hai lối từ cổng tới sân chơi như hình. Lối nào ngắn hơn?","en":"Two paths go from the gate to the playground. Which path is shorter?"},
          {"vi":"Lối qua vườn","en":"The garden path"},
          [{"vi":"Lối ven hồ","en":"The lake path","loi":{"vi":"Ít đoạn hơn có chắc là ngắn hơn không? Con cộng độ dài từng lối nhé.","en":"Do fewer parts always mean shorter? Add up each path."}},
            {"vi":"Hai lối bằng nhau","en":"Both are the same","loi":{"vi":"Con tính tổng độ dài của từng lối rồi so sánh hai tổng nhé.","en":"Find the total for each path, then compare the two totals."}}],
          {"vi":"Lối ven hồ dài 26 + 19 = 45 m. Lối qua vườn dài 12 + 14 + 15 = 41 m.","en":"The lake path is 26 + 19 = 45 m. The garden path is 12 + 14 + 15 = 41 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Lối ven hồ","en":"Lake path"},"chang":[{"vi":"26 m","en":"26 m"},{"vi":"19 m","en":"19 m"}]},{"ten":{"vi":"Lối qua vườn","en":"Garden path"},"chang":[{"vi":"12 m","en":"12 m"},{"vi":"14 m","en":"14 m"},{"vi":"15 m","en":"15 m"}]}],"alt":{"vi":"Lối ven hồ có hai đoạn 26 m và 19 m; lối qua vườn có ba đoạn 12 m, 14 m và 15 m.","en":"The lake path has two parts, 26 m and 19 m; the garden path has three, 12 m, 14 m and 15 m."}}),
        q("m2-ls-lines-tt2", "m2-lines-solids", 1,
          {"vi":"Bỏ đoạn 9 cm ở cuối thì đường gấp khúc còn dài bao nhiêu?","en":"Take away the last part, 9 cm. How long is the bent line now?"},
          {"vi":"28 cm","en":"28 cm"},
          [{"vi":"37 cm","en":"37 cm","loi":{"vi":"Bỏ bớt đoạn cuối thì đường gấp khúc chỉ còn lại mấy đoạn thẳng thôi nhỉ?","en":"After removing the last segment, how many segments are left to add?"}},
            {"vi":"21 cm","en":"21 cm","loi":{"vi":"Con nhìn kỹ xem đoạn nào bị bỏ đi và còn lại hai đoạn dài bao nhiêu.","en":"Check carefully which segment is removed and the lengths of the two left."}}],
          {"vi":"Bỏ đoạn cuối 9 cm, còn hai đoạn 16 cm và 12 cm nên dài 16 + 12 = 28 cm.","en":"Removing the 9 cm part leaves 16 cm and 12 cm, so 16 + 12 = 28 cm."},
          {"loai":"duong","gap":true,"duong":[{"ten":{"vi":"Đoạn dây gấp","en":"Bent wire"},"chang":[{"vi":"16 cm","en":"16 cm"},{"vi":"12 cm","en":"12 cm"},{"vi":"9 cm","en":"9 cm"}]}],"alt":{"vi":"Đường gấp khúc bằng dây gồm ba đoạn dài 16 cm, 12 cm và 9 cm.","en":"Bent wire of three segments: 16 cm, 12 cm and 9 cm."}}),
        q("m2-ls-solids-de1", "m2-lines-solids", 1,
          {"vi":"Nhìn bảng mô tả mặt đáy, đồ vật nào có dạng khối trụ?","en":"Looking at the table of bases, which object is shaped like a cylinder?"},
          {"vi":"Hộp chè","en":"The tea tin"},
          [{"vi":"Quả bóng bàn","en":"The ping-pong ball","loi":{"vi":"Khối trụ có hai mặt đáy tròn phẳng. Quả bóng bàn có mặt phẳng nào không?","en":"A cylinder has two flat circular ends. Does a ping-pong ball have flat faces?"}},
            {"vi":"Quyển vở","en":"The notebook","loi":{"vi":"Con sờ quanh quyển vở xem có chỗ nào tròn không nhé.","en":"Feel around the notebook. Is any part of it round?"}}],
          {"vi":"Hộp chè có hai đầu tròn, phẳng, bằng nhau nên có dạng khối trụ.","en":"The tea tin has two equal, flat, round ends, so it is a cylinder."},
          {"loai":"bang","cot":[{"vi":"Đồ vật","en":"Object"},{"vi":"Mặt đáy","en":"Ends"}],"hang":[[{"vi":"Bóng bàn","en":"Ball"},{"vi":"Không có","en":"None"}],[{"vi":"Hộp chè","en":"Tea tin"},{"vi":"2 đáy tròn","en":"2 round"}],[{"vi":"Quyển vở","en":"Notebook"},{"vi":"Chữ nhật","en":"Rectangles"}]],"alt":{"vi":"Bảng mặt đáy ba đồ vật: bóng bàn không có, hộp chè có 2 đáy tròn, quyển vở mặt chữ nhật.","en":"Table of ends: ping-pong ball none, tea tin 2 round ends, notebook rectangles."}}),
        q("m2-ls-solids-de2", "m2-lines-solids", 0,
          {"vi":"Viên bi ve tròn đều và lăn theo mọi hướng. Nó có dạng hình gì?","en":"A marble is round all over and rolls every way. What shape is it?"},
          {"vi":"Khối cầu","en":"A sphere"},
          [{"vi":"Khối trụ","en":"A cylinder","loi":{"vi":"Khối trụ có hai đáy phẳng nên đặt đứng được. Viên bi có đứng yên trên mặt phẳng không?","en":"A cylinder has two flat ends to stand on. Does a marble have flat ends?"}},
            {"vi":"Hình tròn","en":"A circle","loi":{"vi":"Hình tròn phẳng dẹt như tờ giấy cắt. Viên bi cầm gọn trong tay là hình khối gì?","en":"A circle is flat like paper. Which 3D solid can you hold like a marble?"}}],
          {"vi":"Viên bi ve tròn đều, không có mặt phẳng và lăn mọi hướng nên là khối cầu.","en":"A marble is round all over with no flat faces and rolls every way, so it is a sphere."}),
        q("m2-ls-solids-tt1", "m2-lines-solids", 2,
          {"vi":"Con xếp ba đồ vật trong bảng thành một cái tháp. Vật nào phải để trên cùng?","en":"You stack the three objects in the table into a tower. Which one must go on top?"},
          {"vi":"Quả bóng","en":"The ball"},
          [{"vi":"Lon ngô","en":"The corn tin","loi":{"vi":"Lon ngô có mặt phẳng để đặt vật khác lên không? Con sờ thử một cái lon nhé.","en":"Does a tin have a flat end to put things on? Feel one and see."}},
            {"vi":"Hộp bánh","en":"The cake box","loi":{"vi":"Mặt trên của hộp bánh phẳng hay cong? Vật khác đặt lên có đứng yên không?","en":"Is the top of the box flat or curved? Would something sit still on it?"}}],
          {"vi":"Quả bóng là khối cầu, không có mặt phẳng, nên không đặt được vật nào lên trên.","en":"The ball is a sphere with no flat face, so nothing can sit on top of it."},
          {"loai":"bang","cot":[{"vi":"Đồ vật","en":"Object"},{"vi":"Khối","en":"Solid"}],"hang":[[{"vi":"Lon ngô","en":"Corn tin"},{"vi":"Khối trụ","en":"Cylinder"}],[{"vi":"Hộp bánh","en":"Cake box"},{"vi":"Khối hộp","en":"Cuboid"}],[{"vi":"Quả bóng","en":"Ball"},{"vi":"Khối cầu","en":"Sphere"}]],"alt":{"vi":"Bảng ba đồ vật: lon ngô là khối trụ, hộp bánh là khối hộp, quả bóng là khối cầu.","en":"Table of three objects: corn tin, a cylinder; cake box, a cuboid; ball, a sphere."}}),
        q("m2-ls-solids-tt2", "m2-lines-solids", 2,
          {"vi":"Mai gọi ống bút tròn như trong bảng là khối trụ. Mai đúng không?","en":"Mai calls the round pencil pot in the table a cylinder. Is Mai right?"},
          {"vi":"Đúng, là khối trụ","en":"Yes, a cylinder"},
          [{"vi":"Sai, là khối cầu","en":"No, a sphere","loi":{"vi":"Ống bút đặt đứng vững trên bàn nhờ có mặt đáy phẳng. Khối cầu có đáy phẳng không?","en":"A pencil pot stands flat on a desk. Does a sphere have a flat base?"}},
            {"vi":"Sai, là hình tròn","en":"No, a flat circle","loi":{"vi":"Hình tròn chỉ phẳng dẹt, còn ống bút có chiều cao và chứa được bút ở trong.","en":"A circle is flat, while a pencil pot has height and holds pencils inside."}}],
          {"vi":"Ống bút tròn có thân cong và hai đầu tròn bằng nhau nên là khối trụ. Mai nói đúng.","en":"A round pencil pot has a curved side and equal circular ends, so Mai is right."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Item"},{"vi":"Chi tiết","en":"Detail"}],"hang":[[{"vi":"Đồ vật","en":"Object"},{"vi":"Ống bút tròn","en":"Pencil pot"}],[{"vi":"Hai đầu","en":"Two ends"},{"vi":"Tròn, phẳng","en":"Round, flat"}],[{"vi":"Mai nói","en":"Mai says"},{"vi":"Khối trụ","en":"Cylinder"}]],"alt":{"vi":"Bảng ghi đồ vật là ống bút tròn, hai đầu tròn và phẳng, Mai nói là khối trụ.","en":"Table: the object is a round pencil pot, its two ends are round and flat, Mai says cylinder."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan2: KL.toan2BaiMoi2Drills };
})(typeof window === 'undefined' ? globalThis : window);

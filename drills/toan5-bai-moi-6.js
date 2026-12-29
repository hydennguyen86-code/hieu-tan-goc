/* Bộ luyện Toán 5 cho các bài mới, phần 6: 2 kĩ năng, mỗi kĩ năng 4 câu (de1, de2 hiểu và dùng; tt1, tt2 đời thực, đổi một điều).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m5-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-lop45-bai-moi-4.test.js.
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
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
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
    'duong': function (h) {
      var len = function (c) { var t = two(c).vi, v = Number(t.replace(/[^\d,]/g, '').replace(',', '.')); return /km/.test(t) ? v * 1000 : v; }, s = '', y = 32;
      var sum = h.duong.map(function (d) { return d.chang.reduce(function (a, c) { return a + len(c); }, 0); }), full = Math.max.apply(null, sum), best = h.duong.length > 1 ? 330 : 350;
      h.duong.forEach(function (d, i) {
        var x = 24, w = best * sum[i] / full, low = 78, free = d.chang.reduce(function (a, c) { return a + Math.max(0, len(c) - 0); }, 0);
        var px = d.chang.map(function (c) { return Math.max(low, len(c) / free * w); }), over = px.reduce(function (a, b) { return a + b; }, 0) - w;
        if (over > 0) px = px.map(function (p) { return p === Math.max.apply(null, px) ? p - over : p; });
        s += sw(16, y, d.ten, 'start');
        d.chang.forEach(function (c, k) { s += ln(x, y + 48, x + px[k], y + 48, i ? '#d97706' : '#16a34a', 6, ' data-part="leg"') + sw(x + px[k] / 2, y + 36, c); x += px[k]; });
        x = 24; s += dot(x, y + 48, 8, '#ffffff'); px.forEach(function (p, k) { x += p; s += dot(x, y + 48, k === px.length - 1 ? 9 : 6, k === px.length - 1 ? RED : '#ffffff'); });
        y += 92;
      });
      return [y - 12, s];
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

  KL.toan5BaiMoi6Drills = [
    {
      id: "toan5-bm-so-do-thap-phan", title: {"vi":"Toán 5 · Số đo viết bằng số thập phân","en":"Maths 5 · Measures as decimals"}, goal: GOAL,
      levels: [
        lv("m5-md-convert", "Đổi số đo sang số thập phân", "Write measures as decimals"),
        lv("m5-md-apply", "Đổi đơn vị rồi giải", "Change units, then solve")
      ],
      questions: [
        q("m5-md-convert-de1", "m5-measure-decimals", 1,
          {"vi":"Đặt cây bút sáp dọc theo thước xăng-ti-mét trong hình. Bút dài bao nhiêu đề-xi-mét?","en":"A crayon lies along the centimetre ruler in the picture. How long is it in decimetres?"},
          {"vi":"0,75 dm","en":"0.75 dm"},
          [{"vi":"7,5 dm","en":"7.5 dm","loi":{"vi":"7,5 là số xăng-ti-mét. 1 dm bằng mấy xăng-ti-mét?","en":"7.5 is the number of centimetres. How many centimetres make 1 dm?"}},
            {"vi":"0,95 dm","en":"0.95 dm","loi":{"vi":"Đầu kia của bút có nằm ở vạch 0 không?","en":"Is the other end of the crayon at the 0 mark?"}},
            {"vi":"0,075 dm","en":"0.075 dm","loi":{"vi":"Con đổi thử 0,075 dm ra xăng-ti-mét xem được mấy.","en":"Change 0.075 dm back to centimetres. What do you get?"}}],
          {"vi":"Bút dài 9,5 − 2 = 7,5 cm. Vì 10 cm = 1 dm nên 7,5 cm = 0,75 dm.","en":"The crayon is 9.5 − 2 = 7.5 cm long. As 10 cm = 1 dm, 7.5 cm = 0.75 dm."},
          {"loai":"thuoc","dai":10,"tu":2,"den":9.5,"nhan":{"vi":"Bút sáp","en":"Crayon"},"alt":{"vi":"Thước dài 10 cm, cây bút sáp nằm từ vạch 2 cm đến vạch 9,5 cm.","en":"A 10 cm ruler with a crayon lying from the 2 cm mark to the 9.5 cm mark."}}),
        q("m5-md-convert-de2", "m5-measure-decimals", 3,
          {"vi":"Khoa đổi 6 km 85 m ra ki-lô-mét như trong sơ đồ. Bài làm của Khoa đúng chưa? Nếu chưa thì sai từ bước nào?","en":"Khoa changes 6 km 85 m to kilometres, as shown. Is Khoa’s work right? If not, which step goes wrong first?"},
          {"vi":"Sai từ bước 2","en":"It goes wrong at step 2"},
          [{"vi":"Đúng cả ba bước","en":"All three steps are right","loi":{"vi":"Con đổi 6,85 km ra mét xem có đúng 6 085 m không.","en":"Change 6.85 km to metres. Do you get 6 085 m?"}},
            {"vi":"Sai từ bước 1","en":"It goes wrong at step 1","loi":{"vi":"Con nhớ lại: đi 1 km là đi bao nhiêu mét?","en":"Think back: how many metres are in 1 km?"}},
            {"vi":"Sai từ bước 3","en":"It goes wrong at step 3","loi":{"vi":"Bước này chỉ gộp kết quả của bước trước. Con xem lại chỗ lấy ra số ấy.","en":"This step only joins the results so far. Check where its numbers came from."}}],
          {"vi":"85 m = 85/1 000 km = 0,085 km, vì 0,85 km là tới 850 m. Khoa sai từ bước 2. Kết quả đúng là 6,085 km.","en":"85 m = 85/1 000 km = 0.085 km, since 0.85 km is 850 m. Khoa goes wrong at step 2. The right answer is 6.085 km."},
          {"loai":"day","o":[{"vi":"1 km = 1 000 m","en":"1 km = 1 000 m"},{"vi":"85 m = 0,85 km","en":"85 m = 0.85 km"},{"vi":"6 km 85 m = 6,85 km","en":"6 km 85 m = 6.85 km"}],"alt":{"vi":"Sơ đồ ba bước làm của Khoa: 1 km = 1 000 m; tiếp theo 85 m = 0,85 km; tiếp theo 6 km 85 m = 6,85 km.","en":"Three-step chain of Khoa’s work: 1 km = 1 000 m; then 85 m = 0.85 km; then 6 km 85 m = 6.85 km."}}),
        q("m5-md-convert-tt1", "m5-measure-decimals", 0,
          {"vi":"Một xe tải chở 5 tấn 60 kg khoai lang. Viết khối lượng ấy theo đơn vị tấn.","en":"A lorry carries 5 tonnes 60 kg of sweet potatoes. Write this mass in tonnes."},
          {"vi":"5,06 tấn","en":"5.06 tonnes"},
          [{"vi":"5,6 tấn","en":"5.6 tonnes","loi":{"vi":"0,6 tấn là bao nhiêu ki-lô-gam? Có phải 60 kg không?","en":"How many kilograms is 0.6 tonnes? Is it 60 kg?"}},
            {"vi":"5,006 tấn","en":"5.006 tonnes","loi":{"vi":"0,006 tấn là bao nhiêu ki-lô-gam? Có phải 60 kg không?","en":"How many kilograms is 0.006 tonnes? Is it 60 kg?"}},
            {"vi":"50,6 tấn","en":"50.6 tonnes","loi":{"vi":"Xe chở hơn 5 tấn một chút. Con xem phần nguyên của số này.","en":"The lorry carries a little over 5 tonnes. Look at the whole-number part here."}}],
          {"vi":"1 tấn = 1 000 kg nên 60 kg = 60/1 000 tấn = 0,06 tấn. Vậy 5 tấn 60 kg = 5,06 tấn.","en":"1 tonne = 1 000 kg, so 60 kg = 60/1 000 tonnes = 0.06 tonnes. So 5 tonnes 60 kg = 5.06 tonnes."}),
        q("m5-md-convert-tt2", "m5-measure-decimals", 2,
          {"vi":"Bình tưới đang có 2,4 l nước. Nếu rót thêm 600 ml thì trong bình có bao nhiêu lít?","en":"A watering can holds 2.4 l of water. If 600 ml more is poured in, how many litres are in the can?"},
          {"vi":"3 l","en":"3 l"},
          [{"vi":"2,46 l","en":"2.46 l","loi":{"vi":"0,06 l là bao nhiêu mi-li-lít? Có đủ 600 ml không?","en":"How many millilitres is 0.06 l? Is it 600 ml?"}},
            {"vi":"602,4 l","en":"602.4 l","loi":{"vi":"Một bình tưới có đựng được hơn 600 lít không? Con xem lại đơn vị.","en":"Can a watering can hold over 600 litres? Check the units."}},
            {"vi":"8,4 l","en":"8.4 l","loi":{"vi":"600 ml có phải là 6 lít không? 1 lít bằng mấy mi-li-lít?","en":"Is 600 ml the same as 6 litres? How many millilitres make 1 litre?"}}],
          {"vi":"600 ml = 0,6 l. Trong bình có 2,4 + 0,6 = 3 l.","en":"600 ml = 0.6 l. The can holds 2.4 + 0.6 = 3 l."}),
        q("m5-md-apply-de1", "m5-measure-decimals", 2,
          {"vi":"Sơ đồ vẽ hai đường đạp xe từ trường tới thư viện. Đường nào ngắn hơn và ngắn hơn bao nhiêu?","en":"The map shows two bike routes from school to the library. Which is shorter, and by how much?"},
          {"vi":"Đường A, ngắn hơn 100 m","en":"Route A, 100 m shorter"},
          [{"vi":"Đường B, ngắn hơn 100 m","en":"Route B, 100 m shorter","loi":{"vi":"Con cộng từng đường theo mét rồi so lại xem đường nào ngắn hơn.","en":"Add each route in metres, then check which one is shorter."}},
            {"vi":"Đường A, ngắn hơn 499,6 m","en":"Route A, 499.6 m shorter","loi":{"vi":"1,2 km có phải là 1,2 m không? Con đổi mọi chặng về cùng đơn vị.","en":"Is 1.2 km the same as 1.2 m? Put every part in the same unit."}},
            {"vi":"Hai đường dài bằng nhau","en":"Both routes are equal","loi":{"vi":"Con đổi 1,2 km và 0,8 km ra mét rồi cộng từng đường.","en":"Change 1.2 km and 0.8 km to metres, then add each route."}}],
          {"vi":"Đường A: 1 200 + 350 = 1 550 m. Đường B: 850 + 800 = 1 650 m. Đường A ngắn hơn 1 650 − 1 550 = 100 m.","en":"Route A: 1 200 + 350 = 1 550 m. Route B: 850 + 800 = 1 650 m. Route A is 1 650 − 1 550 = 100 m shorter."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường A","en":"Route A"},"chang":[{"vi":"1,2 km","en":"1.2 km"},{"vi":"350 m","en":"350 m"}]},{"ten":{"vi":"Đường B","en":"Route B"},"chang":[{"vi":"850 m","en":"850 m"},{"vi":"0,8 km","en":"0.8 km"}]}],"alt":{"vi":"Hai đường đi: Đường A gồm hai chặng 1,2 km và 350 m; Đường B gồm hai chặng 850 m và 0,8 km.","en":"Two routes: Route A has legs 1.2 km and 350 m; Route B has legs 850 m and 0.8 km."}}),
        q("m5-md-apply-de2", "m5-measure-decimals", 0,
          {"vi":"Bác thợ mộc cưa thanh gỗ lấy các đoạn bằng nhau, còn thừa một mẩu, như trong bảng. Mỗi đoạn dài bao nhiêu xăng-ti-mét?","en":"A carpenter saws equal pieces from a plank and has a bit left over, as in the table. How long is each piece in centimetres?"},
          {"vi":"90 cm","en":"90 cm"},
          [{"vi":"180 cm","en":"180 cm","loi":{"vi":"Đây là độ dài của cả hai đoạn. Đề hỏi mỗi đoạn.","en":"This is both pieces together. The question asks about each one."}},
            {"vi":"160 cm","en":"160 cm","loi":{"vi":"Mẩu thừa có nằm trong hai đoạn được lấy không? Con vẽ thử thanh gỗ.","en":"Is the leftover bit part of the two pieces? Draw the plank."}},
            {"vi":"125 cm","en":"125 cm","loi":{"vi":"Nếu chia đôi cả thanh gỗ thì có còn mẩu thừa không?","en":"If you halve the whole plank, is there any left over?"}}],
          {"vi":"2,5 m = 250 cm. Hai đoạn dài 250 − 70 = 180 cm. Mỗi đoạn dài 180 : 2 = 90 cm.","en":"2.5 m = 250 cm. The two pieces are 250 − 70 = 180 cm. Each one is 180 ÷ 2 = 90 cm."},
          {"loai":"bang","cot":[{"vi":"Mục","en":"Item"},{"vi":"Số đo","en":"Measure"}],"hang":[[{"vi":"Thanh gỗ","en":"Plank"},"2,5 m"],[{"vi":"Còn thừa","en":"Left over"},"70 cm"],[{"vi":"Số đoạn","en":"Pieces"},"2"]],"alt":{"vi":"Bảng số đo thanh gỗ: Thanh gỗ 2,5 m, Còn thừa 70 cm, Số đoạn cắt là 2.","en":"Table of plank measurements: Plank 2.5 m, Left over 70 cm, Pieces cut 2."}}),
        q("m5-md-apply-tt1", "m5-measure-decimals", 3,
          {"vi":"Thang máy chở hàng chỉ chịu được 0,5 tấn. Trong thang đã có 380 kg hàng. Có thể xếp thêm thùng nào?","en":"A goods lift can carry at most 0.5 tonnes. It already holds 380 kg. Which crate can still go in?"},
          {"vi":"Thùng 0,1 tấn","en":"The 0.1 tonne crate"},
          [{"vi":"Thùng 125 kg","en":"The 125 kg crate","loi":{"vi":"Con cộng 380 với 125 rồi so với sức chở của thang.","en":"Add 380 and 125, then compare with what the lift can carry."}},
            {"vi":"Thùng 0,15 tấn","en":"The 0.15 tonne crate","loi":{"vi":"0,15 tấn là bao nhiêu ki-lô-gam? Thang còn chở thêm được mấy?","en":"How many kilograms is 0.15 tonnes? How much more can the lift take?"}},
            {"vi":"Thùng 0,2 tấn","en":"The 0.2 tonne crate","loi":{"vi":"Con đổi 0,2 tấn ra ki-lô-gam rồi cộng với số hàng đang có.","en":"Change 0.2 tonnes to kilograms, then add what is already there."}}],
          {"vi":"0,5 tấn = 500 kg nên còn chở thêm được 500 − 380 = 120 kg. Chỉ thùng 0,1 tấn = 100 kg là không quá.","en":"0.5 tonnes = 500 kg, so there is room for 500 − 380 = 120 kg. Only the 0.1 tonne = 100 kg crate is within that."}),
        q("m5-md-apply-tt2", "m5-measure-decimals", 1,
          {"vi":"Bảng ghi khối lượng một gói hàng. Nếu thay vỏ hộp bằng túi giấy nặng 50 g thì cả gói nặng bao nhiêu ki-lô-gam?","en":"The table shows the mass of a parcel. If the box is swapped for a 50 g paper bag, what is the mass of the whole parcel in kilograms?"},
          {"vi":"1,85 kg","en":"1.85 kg"},
          [{"vi":"2,3 kg","en":"2.3 kg","loi":{"vi":"0,5 kg là bao nhiêu gam? Túi giấy có nặng thế không?","en":"How many grams is 0.5 kg? Is the paper bag that heavy?"}},
            {"vi":"2,05 kg","en":"2.05 kg","loi":{"vi":"Đây là gói hàng khi còn vỏ hộp. Bây giờ bọc bằng gì?","en":"This is the parcel with the box. What is it wrapped in now?"}},
            {"vi":"1,805 kg","en":"1.805 kg","loi":{"vi":"0,005 kg là bao nhiêu gam? Có phải 50 g không?","en":"How many grams is 0.005 kg? Is it 50 g?"}}],
          {"vi":"50 g = 0,05 kg. Gói hàng mới nặng 1,8 + 0,05 = 1,85 kg.","en":"50 g = 0.05 kg. The new parcel is 1.8 + 0.05 = 1.85 kg."},
          {"loai":"bang","cot":[{"vi":"Thành phần","en":"Part"},{"vi":"Khối lượng","en":"Mass"}],"hang":[[{"vi":"Phần hàng","en":"Goods"},"1,8 kg"],[{"vi":"Vỏ hộp","en":"Box"},"250 g"]],"alt":{"vi":"Bảng khối lượng gói hàng: Phần hàng 1,8 kg, Vỏ hộp 250 g.","en":"Table of the parcel: Goods 1.8 kg, Box 250 g."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan5: KL.toan5BaiMoi6Drills };
})(typeof window === 'undefined' ? globalThis : window);

/* Bộ luyện Toán 3 hai bước, phần 1: 20 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
 * Gemini soạn dữ liệu, Claude giải lại từng câu và dựng hình. Câu hỏi và số liệu tự đặt; kiến thức theo các bài m3-* của app.
 * Hình vẽ từ dữ liệu bằng DRAW ở đầu tệp. Gắn kĩ năng: js/skill-map.js, tags 'luyen-<id bộ>'. Kiểm: tests/drills-toan3-hai-buoc.test.js.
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
    'dong-ho': function (h) {
      var n = h.mat.length, R = 80, s = '', most = 1;
      h.mat.forEach(function (m, i) {
        var cx = n === 1 ? 200 : 103 + i * 194, cy = 96, k, at = function (r, t) { t *= Math.PI / 30; return [cx + r * Math.sin(t), cy - r * Math.cos(t)]; }, p, e;
        s += dot(cx, cy, R, '#ffffff', ' data-face="' + i + '"');
        for (k = 0; k < 60; k += 1) { p = at(R - 2, k); e = at(R - (k % 5 ? 6 : 11), k); s += ln(p[0], p[1], e[0], e[1], k % 5 ? LINE : INK, k % 5 ? 1 : 3); }
        for (k = 1; k <= 12; k++) { p = at(R - 24, k * 5); s += tx(p[0], p[1] + 7, String(k)); }
        p = at(28, (m.gio % 12) * 5 + m.phut / 12); s += ln(cx, cy, p[0], p[1], INK, 7, ' data-hand="hour"');
        p = at(44, m.phut); s += ln(cx, cy, p[0], p[1], BLUE, 4, ' data-hand="minute"') + '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>';
        s += label(cx, 204, m.nhan, n === 1 ? 34 : 17); most = Math.max(most, rows(m.nhan, n === 1 ? 34 : 17));
      });
      return [198 + most * 23, s];
    },
    'thuoc': function (h) {
      var u = 344 / h.dai, x0 = 28, s = label((x0 + h.tu * u + x0 + h.den * u) / 2 < 130 ? x0 : (x0 * 2 + (h.tu + h.den) * u) / 2, 32, h.nhan, 30, (x0 * 2 + (h.tu + h.den) * u) / 2 < 130 ? 'start' : MID), i;
      s += box(x0 + h.tu * u, 44, (h.den - h.tu) * u, 22, '#86efac', '#15803d', 3, ' data-part="object"') + box(x0 - 14, 72, h.dai * u + 28, 58, '#fef3c7', '#b45309', 4);
      for (i = 0; i <= h.dai * 10; i++) s += ln(x0 + i * u / 10, 73, x0 + i * u / 10, 73 + (i % 10 === 0 ? 20 : i % 5 === 0 ? 14 : 8), INK, i % 10 ? 1 : 2, i % 10 ? '' : ' data-cm="' + i / 10 + '"');
      for (i = 0; i <= h.dai; i++) s += tx(x0 + i * u, 116, String(i));
      s += ln(x0 + h.den * u, 42, x0 + h.den * u, 82, RED, 2, ' data-part="end"');
      return [146, s];
    },
    'nhiet-ke': function (h) {
      var n = h.cot.length, s = '', most = 1;
      h.cot.forEach(function (c, i) {
        var cx = 200 + (i - (n - 1) / 2) * 124 + 12, Y = function (d) { return 226 - d * 4; }, d;
        s += box(cx - 9, 16, 18, 222, '#ffffff', INK, 9) + box(cx - 5, Y(c.do), 10, 238 - Y(c.do), RED, RED, 0, ' data-part="level"') + dot(cx, 244, 14, RED);
        for (d = 0; d <= 50; d += 2) s += ln(cx - (d % 10 ? 18 : 24), Y(d), cx - 11, Y(d), INK, d % 10 ? 1.5 : 2.5, ' data-deg="' + d + '"');
        for (d = 0; d <= 50; d += 10) s += tx(cx - 29, Y(d) + 7, String(d), 'end');
        s += tx(cx + 14, 34, '°C', 'start') + label(cx - 8, 286, c.nhan, 11); most = Math.max(most, rows(c.nhan, 11));
      });
      return [278 + most * 23, s];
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

  /** at: chỗ của đáp án đúng (0–3); hình là dữ liệu cho DRAW. */
  function q(id, review, at, prompt, right, wrong, explain, hinh) {
    var list = wrong.map(function (w) { return { text: { vi: w.vi, en: w.en }, feedback: w.loi }; });
    list.splice(at, 0, { text: right, correct: true, feedback: { vi: 'Con chọn đúng rồi.', en: 'You chose correctly.' } });
    var x = { id: id, type: 'mcq', kind: /sai ở/.test(prompt.vi) ? 'find-error' : 'real-world', level: id.replace(/-tt\d$/, ''), review: review, prompt: prompt, options: list, explain: explain };
    if (hinh) { x.figure = fig(hinh); x.data = hinh; }
    return x;
  }
  function lv(key, vi, en) { return { key: key, title: { vi: vi, en: en }, count: 2 }; }
  var GOAL = { vi: 'Mỗi kĩ năng 2 câu cần nghĩ hai bước: nghĩ ngược từ kết quả, hoặc chọn cách hợp mọi điều kiện.', en: 'Two questions per skill that take two steps: think backwards, or pick what meets every condition.' };

  KL.toan3HaiBuoc1Drills = [
    {
      id: "toan3-hb-tien-tinh", title: {"vi":"Toán 3 · Hai bước: tiền và phép tính đến 10 000","en":"Maths 3 · Two steps: money and sums to 10 000"}, goal: GOAL,
      levels: [
        lv("mo-count", "Đếm và đổi tiền", "Counting and swapping money"),
        lv("mo-change", "Tính tiền thối", "Working out change"),
        lv("o4-addsub", "Cộng, trừ trong phạm vi 10 000", "Adding and subtracting within 10 000"),
        lv("o4-muldiv", "Nhân, chia số có bốn chữ số", "Multiplying and dividing four-digit numbers")
      ],
      questions: [
        q("mo-count-tt3", "m3-money", 1,
          {"vi":"Nhìn bảng giá ở tiệm tạp hoá. Bé Lan đưa đúng 4 tờ tiền giống nhau để mua 1 chai nước mắm và 1 gói muối thì vừa đủ. Mỗi tờ tiền đó có mệnh giá bao nhiêu?","en":"Look at the grocery price table. Lan pays with 4 identical bills to buy 1 fish sauce and 1 salt pack with exact change. What is each bill's value?"},
          {"vi":"10 000 đồng","en":"10 000 dong"},
          [{"vi":"20 000 đồng","en":"20 000 dong","loi":{"vi":"Bốn tờ loại này sẽ vượt xa tổng tiền hai món. Hãy thử nhân mệnh giá với 4 rồi so với giá hai món.","en":"Four of these bills far exceed the two items' total. Multiply the bill value by 4 and compare with the total."}},
            {"vi":"5 000 đồng","en":"5 000 dong","loi":{"vi":"Bốn tờ loại này không đủ trả cho cả hai món. Hãy cộng giá hai món Lan mua trước rồi kiểm tra lại.","en":"Four of these bills are not enough for both items. Find the combined cost of Lan's two items first."}},
            {"vi":"50 000 đồng","en":"50 000 dong","loi":{"vi":"Một tờ loại này đã lớn hơn tổng tiền hai món. Hãy tính tổng tiền hai món rồi chia đều cho 4 tờ.","en":"Even one of these bills exceeds the total. Find the total cost of the two items and share it across 4 bills."}}],
          {"vi":"Tổng tiền 1 chai nước mắm và 1 gói muối là 32 000 + 8 000 = 40 000 đồng. Chia đều cho 4 tờ: 40 000 : 4 = 10 000 đồng. Giá gói tiêu là dữ kiện thừa.","en":"Fish sauce and salt cost 32 000 + 8 000 = 40 000 dong. Across 4 equal bills: 40 000 ÷ 4 = 10 000 dong. Pepper price is extra."},
          {"loai":"bang","cot":[{"vi":"Món hàng","en":"Item"},{"vi":"Giá tiền","en":"Price"}],"hang":[[{"vi":"Nước mắm","en":"Fish sauce"},{"vi":"32 000 đ","en":"32 000 d"}],[{"vi":"Gói muối","en":"Salt pack"},{"vi":"8 000 đ","en":"8 000 d"}],[{"vi":"Gói tiêu","en":"Pepper pack"},{"vi":"15 000 đ","en":"15 000 d"}]],"alt":{"vi":"Bảng giá tiệm tạp hoá: Nước mắm 32 000 đồng, Gói muối 8 000 đồng, Gói tiêu 15 000 đồng.","en":"Grocery price table: Fish sauce 32 000 dong, Salt pack 8 000 dong, Pepper pack 15 000 dong."}}),
        q("mo-count-tt4", "m3-money", 3,
          {"vi":"Nhìn bảng số tiền trong ví bốn bạn. Bạn nào có đủ ít nhất 35 000 đồng để mua hộp màu mà dùng không quá 3 tờ tiền?","en":"Look at the table of money in four wallets. Who has at least 35 000 dong for a paint set while using at most 3 bills?"},
          {"vi":"Bạn Chi","en":"Chi"},
          [{"vi":"Bạn An","en":"An","loi":{"vi":"Bạn này đủ tiền nhưng số tờ tiền vượt quá 3 tờ. Hãy đối chiếu cả tổng tiền và số tờ.","en":"This person has enough money but uses more than 3 bills. Check both total value and bill count."}},
            {"vi":"Bạn Bình","en":"Binh","loi":{"vi":"Số tờ tiền đạt yêu cầu nhưng tổng số tiền vẫn thiếu để mua hộp màu. Hãy tính lại tổng tiền.","en":"The bill count fits, but the total money is still short. Recalculate the total value."}},
            {"vi":"Bạn Dũng","en":"Dung","loi":{"vi":"Bạn này vừa đủ tiền nhưng phải dùng nhiều hơn 3 tờ. Hãy xem lại điều kiện thứ hai.","en":"This person has just enough money but uses more than 3 bills. Recheck the second condition."}}],
          {"vi":"Bạn Chi có 2 tờ 20 000 đồng, tổng là 40 000 đồng, vừa đủ ít nhất 35 000 đồng vừa không quá 3 tờ. Ba bạn kia đều không đạt một điều kiện.","en":"Chi has 2 bills of 20 000 dong, totalling 40 000 dong, meeting both at least 35 000 dong and at most 3 bills."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Số tờ","en":"Bills"},{"vi":"Loại tờ","en":"Value"}],"hang":[[{"vi":"An","en":"An"},{"vi":"4 tờ","en":"4"},{"vi":"10 000 đ","en":"10 000 d"}],[{"vi":"Bình","en":"Binh"},{"vi":"3 tờ","en":"3"},{"vi":"10 000 đ","en":"10 000 d"}],[{"vi":"Chi","en":"Chi"},{"vi":"2 tờ","en":"2"},{"vi":"20 000 đ","en":"20 000 d"}],[{"vi":"Dũng","en":"Dung"},{"vi":"7 tờ","en":"7"},{"vi":"5 000 đ","en":"5 000 d"}]],"alt":{"vi":"Bảng tiền bốn bạn: An 4 tờ 10 000 đ; Bình 3 tờ 10 000 đ; Chi 2 tờ 20 000 đ; Dũng 7 tờ 5 000 đ.","en":"Table of four students' money: An 4 bills of 10 000 d; Binh 3 of 10 000 d; Chi 2 of 20 000 d; Dung 7 of 5 000 d."}}),
        q("mo-change-tt3", "m3-money", 0,
          {"vi":"Ở hiệu sách, cô Hoa mua 1 quyển vở giá 14 000 đồng và 1 hộp bút. Cô đưa 1 tờ 50 000 đồng và nhận lại 9 000 đồng tiền thối. Hộp bút giá bao nhiêu?","en":"At the bookstore, Ms. Hoa buys a 14 000 dong notebook and a pencil case. She pays 50 000 dong and gets 9 000 dong change. How much is the pencil case?"},
          {"vi":"27 000 đồng","en":"27 000 dong"},
          [{"vi":"36 000 đồng","en":"36 000 dong","loi":{"vi":"Số tiền này chưa tính phần tiền thối cô Hoa nhận lại. Hãy thử cộng giá hai món với tiền thối xem có ra 50 000 đồng không.","en":"This leaves out the change Ms. Hoa received. Add both item prices and the change to see if they equal 50 000 dong."}},
            {"vi":"41 000 đồng","en":"41 000 dong","loi":{"vi":"Đây là tổng tiền cả hai món cô Hoa đã mua. Hãy tách riêng phần tiền của hộp bút.","en":"This is the combined cost of both items. Separate out the cost of the pencil case alone."}},
            {"vi":"23 000 đồng","en":"23 000 dong","loi":{"vi":"Hãy kiểm tra lại bằng cách cộng giá quyển vở, giá hộp bút này và tiền thối xem có đủ 50 000 đồng không.","en":"Check by adding the notebook price, this pencil case price, and the change to see if they reach 50 000 dong."}}],
          {"vi":"Tổng tiền hàng cô Hoa mua là 50 000 − 9 000 = 41 000 đồng. Giá hộp bút là 41 000 − 14 000 = 27 000 đồng.","en":"Total spent on both items is 50 000 − 9 000 = 41 000 dong. The pencil case costs 41 000 − 14 000 = 27 000 dong."}),
        q("mo-change-tt4", "m3-money", 2,
          {"vi":"Nhìn bảng bốn món đồ chơi. Bé Minh đưa 1 tờ 50 000 đồng mua 1 món để tiền thối ít nhất 15 000 đồng nhưng không quá 25 000 đồng. Minh chọn món nào?","en":"Look at the table of four toys. Minh pays 50 000 dong for 1 toy and wants change of at least 15 000 dong and at most 25 000 dong. Which toy?"},
          {"vi":"Bộ cờ","en":"Chess set"},
          [{"vi":"Xe gỗ","en":"Wood car","loi":{"vi":"Mua món này thì tiền thối nhận lại ít hơn 15 000 đồng. Hãy tính tiền thối của từng món rồi so sánh.","en":"Buying this toy gives less than 15 000 dong in change. Find the change for each toy and compare."}},
            {"vi":"Gấu bông","en":"Plush bear","loi":{"vi":"Tiền thối của món này lớn hơn 25 000 đồng. Hãy kiểm tra lại cả hai mốc giới hạn tiền thối.","en":"The change for this toy is over 25 000 dong. Recheck both limits on the change."}},
            {"vi":"Diều giấy","en":"Paper kite","loi":{"vi":"Giá món này bằng 15 000 đồng chứ không phải tiền thối là 15 000 đồng. Hãy tính tiền nhận lại khi đưa 50 000 đồng.","en":"15 000 dong is the toy's price, not the change. Calculate the change back from 50 000 dong."}}],
          {"vi":"Mua Bộ cờ giá 30 000 đồng được thối 50 000 − 30 000 = 20 000 đồng, nằm giữa 15 000 và 25 000 đồng. Ba món kia đều ngoài khoảng này.","en":"The 30 000 dong chess set gives 50 000 − 30 000 = 20 000 dong change, between 15 000 and 25 000 dong. The others fall outside."},
          {"loai":"bang","cot":[{"vi":"Đồ chơi","en":"Toy"},{"vi":"Giá bán","en":"Price"}],"hang":[[{"vi":"Xe gỗ","en":"Wood car"},{"vi":"38 000 đ","en":"38 000 d"}],[{"vi":"Bộ cờ","en":"Chess set"},{"vi":"30 000 đ","en":"30 000 d"}],[{"vi":"Gấu bông","en":"Plush bear"},{"vi":"20 000 đ","en":"20 000 d"}],[{"vi":"Diều giấy","en":"Paper kite"},{"vi":"15 000 đ","en":"15 000 d"}]],"alt":{"vi":"Bảng giá bốn món đồ chơi: Xe gỗ 38 000 đồng, Bộ cờ 30 000 đồng, Gấu bông 20 000 đồng, Diều giấy 15 000 đồng.","en":"Table of four toy prices: Wood car 38 000 dong, Chess set 30 000 dong, Plush bear 20 000 dong, Paper kite 15 000 dong."}}),
        q("o4-addsub-tt3", "m3-ops-10000", 2,
          {"vi":"Nhìn sơ đồ tuyến đường giao hàng gồm ba chặng. Biết tổng cả ba chặng dài đúng 5 000 m. Chặng thứ ba dài bao nhiêu mét?","en":"Look at the three-leg delivery route diagram. The whole route is 5 000 m long. How long is the third leg in metres?"},
          {"vi":"2 270 m","en":"2 270 m"},
          [{"vi":"2 370 m","en":"2 370 m","loi":{"vi":"Kết quả này có thể bị quên nhớ khi trừ qua chữ số 0. Hãy thử cộng cả ba chặng lại xem có đúng 5 000 m không.","en":"This may come from forgetting to carry when subtracting from zero. Add all three legs to check if they total 5 000 m."}},
            {"vi":"3 550 m","en":"3 550 m","loi":{"vi":"Cách tính này mới bớt đi một chặng đầu, quên mất chặng giữa. Hãy gộp đủ hai chặng đã biết trước.","en":"This removes only one known leg and leaves out the middle leg. Combine both known legs first."}},
            {"vi":"2 730 m","en":"2 730 m","loi":{"vi":"Đây là tổng độ dài của hai chặng đầu tiên, chưa phải chặng thứ ba. Hãy so tổng đó với cả tuyến đường.","en":"This is the combined length of the first two legs, not the third leg. Compare it with the full route."}}],
          {"vi":"Hai chặng đầu dài 1 450 + 1 280 = 2 730 m. Chặng thứ ba dài 5 000 − 2 730 = 2 270 m.","en":"The first two legs total 1 450 + 1 280 = 2 730 m. The third leg is 5 000 − 2 730 = 2 270 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Tuyến giao hàng","en":"Delivery route"},"chang":[{"vi":"1 450 m","en":"1 450 m"},{"vi":"1 280 m","en":"1 280 m"},{"vi":"? m","en":"? m"}]}],"alt":{"vi":"Sơ đồ tuyến giao hàng gồm ba chặng nối tiếp: 1 450 m, 1 280 m và dấu hỏi mét.","en":"Diagram of a delivery route with three legs: 1 450 m, 1 280 m, and ? m."}}),
        q("o4-addsub-tt4", "m3-ops-10000", 0,
          {"vi":"Nhìn bảng số sách hai tủ ở bốn khu đọc sách. Khu nào có tổng trên 6 000 quyển và tủ truyện nhiều hơn tủ báo ít nhất 1 000 quyển?","en":"Look at the table of books in four reading rooms. Which room has over 6 000 books in total and at least 1 000 more storybooks than magazines?"},
          {"vi":"Khu A","en":"Room A"},
          [{"vi":"Khu B","en":"Room B","loi":{"vi":"Khu này có tổng trên 6 000 quyển nhưng hiệu giữa hai tủ chưa đạt 1 000 quyển. Hãy tính lại phần hơn.","en":"This room totals over 6 000 books, but the difference is under 1 000. Recalculate the difference."}},
            {"vi":"Khu C","en":"Room C","loi":{"vi":"Tủ truyện hơn tủ báo đủ 1 000 quyển nhưng tổng hai tủ chưa vượt 6 000 quyển. Hãy cộng lại cả hai tủ.","en":"Storybooks exceed magazines by over 1 000, but the total is under 6 000. Add both shelves again."}},
            {"vi":"Khu D","en":"Room D","loi":{"vi":"Ở khu này tủ báo mới nhiều hơn tủ truyện chứ không phải ngược lại. Hãy đọc kỹ tên từng cột.","en":"Here magazines outnumber storybooks rather than the reverse. Check each column label carefully."}}],
          {"vi":"Khu A có tổng 3 800 + 2 500 = 6 300 quyển và tủ truyện hơn tủ báo 3 800 − 2 500 = 1 300 quyển, thoả cả hai điều kiện.","en":"Room A has 3 800 + 2 500 = 6 300 books and 3 800 − 2 500 = 1 300 more storybooks than magazines, meeting both rules."},
          {"loai":"bang","cot":[{"vi":"Khu","en":"Room"},{"vi":"Truyện","en":"Stories"},{"vi":"Báo","en":"News"}],"hang":[[{"vi":"Khu A","en":"Room A"},{"vi":"3 800","en":"3 800"},{"vi":"2 500","en":"2 500"}],[{"vi":"Khu B","en":"Room B"},{"vi":"3 400","en":"3 400"},{"vi":"2 900","en":"2 900"}],[{"vi":"Khu C","en":"Room C"},{"vi":"3 600","en":"3 600"},{"vi":"2 200","en":"2 200"}],[{"vi":"Khu D","en":"Room D"},{"vi":"2 400","en":"2 400"},{"vi":"3 900","en":"3 900"}]],"alt":{"vi":"Bảng số sách bốn khu: A có 3 800 truyện và 2 500 báo; B có 3 400 và 2 900; C có 3 600 và 2 200; D có 2 400 và 3 900.","en":"Table of books in four rooms: A 3 800 stories and 2 500 news; B 3 400 and 2 900; C 3 600 and 2 200; D 2 400 and 3 900."}}),
        q("o4-muldiv-tt3", "m3-ops-10000", 3,
          {"vi":"Chú Hùng chạy 4 vòng quanh hồ, hết 6 480 m. Ngày mai chú chỉ chạy 3 vòng. Ngày mai chú chạy bao nhiêu mét?","en":"Uncle Hung runs 4 laps around a lake, 6 480 m in all. Tomorrow he will run only 3 laps. How many metres is that?"},
          {"vi":"4 860 m","en":"4 860 m"},
          [{"vi":"1 620 m","en":"1 620 m","loi":{"vi":"Số này là độ dài của mấy vòng hồ? Con đọc lại xem ngày mai chú chạy mấy vòng.","en":"How many laps is this? Read again how many laps he runs tomorrow."}},
            {"vi":"2 160 m","en":"2 160 m","loi":{"vi":"Hãy thử xem mỗi vòng dài bao nhiêu nếu 3 vòng là số này. Bốn vòng như thế có ra 6 480 m không?","en":"If 3 laps make this distance, how long is one lap? Do four such laps make 6 480 m?"}},
            {"vi":"19 440 m","en":"19 440 m","loi":{"vi":"Chạy 3 vòng thì phải ngắn hơn hay dài hơn chạy 4 vòng? Hãy so số này với 6 480 m.","en":"Are 3 laps shorter or longer than 4 laps? Compare this with 6 480 m."}}],
          {"vi":"Một vòng hồ dài 6 480 : 4 = 1 620 m. Ba vòng dài 1 620 × 3 = 4 860 m.","en":"One lap is 6 480 ÷ 4 = 1 620 m. Three laps are 1 620 × 3 = 4 860 m."}),
        q("o4-muldiv-tt4", "m3-ops-10000", 1,
          {"vi":"Có 3 hộp kẹo, mỗi hộp 1 205 viên và thêm 150 viên lẻ. Bạn Tùng tính tổng số kẹo theo sơ đồ như hình. Bạn Tùng sai ở đâu?","en":"There are 3 boxes of 1 205 candies each plus 150 loose candies. Tung finds the total as shown. Where is Tung wrong?"},
          {"vi":"Quên cộng 1 nhớ vào hàng chục khi nhân","en":"Forgot to add the carried 1 in the tens place"},
          [{"vi":"Phải trừ đi 150 viên lẻ thay vì cộng thêm","en":"Should subtract 150 loose candies instead of adding","loi":{"vi":"Tìm tổng số kẹo thì phần kẹo lẻ phải gộp thêm vào. Hãy kiểm tra lại kết quả phép nhân trước.","en":"Finding the total requires adding the loose candies. Recheck the multiplication result first."}},
            {"vi":"Quên nhân thêm 150 viên lẻ với 3 hộp kẹo","en":"Forgot to multiply the 150 loose candies by 3","loi":{"vi":"150 viên là kẹo lẻ ở ngoài, không nằm trong mỗi hộp. Hãy đặt tính lại phép nhân 1 205 với 3.","en":"The 150 candies are loose outside the boxes. Redo the multiplication of 1 205 by 3."}},
            {"vi":"Bạn Tùng làm đúng, tổng có đúng 3 755 viên","en":"Tung is right, the total is 3 755 candies","loi":{"vi":"Hãy đặt tính lại từng phép tính ra giấy, rồi so với số Tùng viết.","en":"Work out each calculation again on paper, then compare with what Tung wrote."}}],
          {"vi":"3 × 5 = 15 viết 5 nhớ 1; hàng chục 3 × 0 = 0 thêm 1 là 1, nên 1 205 × 3 = 3 615 và tổng đúng là 3 765 viên. Tùng quên cộng 1 nhớ.","en":"3 × 5 = 15 (carry 1); tens: 3 × 0 + 1 = 1, so 1 205 × 3 = 3 615 and the total is 3 765. Tung missed the carry."},
          {"loai":"day","o":[{"vi":"Mỗi hộp: 1 205 viên","en":"Each box: 1 205"},{"vi":"1 205 × 3 = 3 605","en":"1 205 × 3 = 3 605"},{"vi":"3 605 + 150 = 3 755","en":"3 605 + 150 = 3 755"},{"vi":"Đáp số: 3 755 viên","en":"Answer: 3 755"}],"alt":{"vi":"Chuỗi 4 ô bài làm của Tùng: Mỗi hộp 1 205 viên; 1 205 × 3 = 3 605; 3 605 + 150 = 3 755; Đáp số 3 755 viên.","en":"Four-box flow of Tung's work: Each box 1 205; 1 205 × 3 = 3 605; 3 605 + 150 = 3 755; Answer 3 755."}})
      ]
    },
    {
      id: "toan3-hb-gio-do", title: {"vi":"Toán 3 · Hai bước: giờ, lịch và đo lường","en":"Maths 3 · Two steps: time, dates and measuring"}, goal: GOAL,
      levels: [
        lv("ck-read", "Xem đồng hồ", "Reading the clock"),
        lv("ck-dur", "Tính khoảng thời gian", "Working out how long"),
        lv("ck-cal", "Ngày, tháng, năm trên tờ lịch", "Days, months and years on a calendar"),
        lv("ms-convert", "Đổi đơn vị đo", "Converting units"),
        lv("ms-unit", "Chọn đơn vị, đọc dụng cụ đo", "Choosing units, reading tools")
      ],
      questions: [
        q("ck-read-tt3", "m3-clock", 1,
          {"vi":"Đồng hồ buổi chiều chỉ giờ tan lớp như hình. Biết buổi học kéo dài đúng 1 giờ 15 phút. Buổi học bắt đầu lúc mấy giờ theo kiểu 24 giờ?","en":"The afternoon clock shows when class ends. Class lasted 1 hour 15 minutes. What time did class start in 24-hour format?"},
          {"vi":"15 giờ 20 phút","en":"15:20"},
          [{"vi":"17 giờ 50 phút","en":"17:50","loi":{"vi":"Giờ bắt đầu phải sớm hơn giờ tan lớp. Hãy kiểm tra xem giờ tìm được nằm trước hay sau giờ trên đồng hồ.","en":"The start time must be earlier than the end time. Check whether your time is before or after the clock."}},
            {"vi":"15 giờ 50 phút","en":"15:50","loi":{"vi":"Phần phút chưa lùi đúng theo thời gian học. Hãy thử cộng thêm 1 giờ 15 phút từ giờ này để kiểm tra.","en":"The minutes were not shifted back properly. Add 1 hour 15 minutes to this time to check."}},
            {"vi":"3 giờ 20 phút","en":"3:20","loi":{"vi":"Cách ghi này là giờ buổi sáng, chưa đổi buổi chiều sang kiểu 24 giờ. Hãy xem lại cách đổi giờ chiều.","en":"This is a morning time and not converted from afternoon to 24-hour format. Review how to convert afternoon hours."}}],
          {"vi":"Đồng hồ chỉ 4 giờ 35 phút chiều, tức 16 giờ 35 phút. Lùi lại 1 giờ 15 phút được giờ bắt đầu là 15 giờ 20 phút.","en":"The clock shows 4:35 PM, which is 16:35. Going back 1 hour 15 minutes gives a start time of 15:20."},
          {"loai":"dong-ho","mat":[{"gio":4,"phut":35,"nhan":{"vi":"Giờ tan lớp (chiều)","en":"Class ends (PM)"}}],"alt":{"vi":"Đồng hồ kim buổi chiều chỉ 4 giờ 35 phút với nhãn Giờ tan lớp (chiều).","en":"An afternoon analogue clock showing 4:35 labelled Class ends (PM)."}}),
        q("ck-read-tt4", "m3-clock", 3,
          {"vi":"Đồng hồ buổi chiều chỉ giờ vào rạp như hình. Muốn đổi sang kiểu 24 giờ rồi tìm giờ sau đó 20 phút, bạn Nam cộng 10 thành 13 giờ 25 phút rồi ra 13 giờ 45 phút. Bạn Nam sai ở đâu?","en":"The afternoon clock shows movie entry time. To convert to 24-hour time and add 20 minutes, Nam adds 10 to get 13:25, then 13:45. Where is Nam wrong?"},
          {"vi":"Cộng 10 thay vì cộng 12 khi đổi giờ chiều","en":"Added 10 instead of 12 for afternoon hours"},
          [{"vi":"Đọc sai kim phút vì số 5 là 5 phút","en":"Misread the minute hand since 5 means 5 minutes","loi":{"vi":"Mỗi số trên mặt đồng hồ ứng với 5 phút nên phần phút Nam đọc đã đúng. Hãy kiểm tra cách đổi giờ chiều.","en":"Each clock number represents 5 minutes, so Nam read the minutes right. Check how Nam converted the afternoon hour."}},
            {"vi":"Quên trừ 20 phút thay vì cộng thêm 20 phút","en":"Forgot to subtract 20 minutes instead of adding","loi":{"vi":"Tìm giờ sau đó thì thời gian phải tăng lên. Hãy kiểm tra lại bước đổi sang kiểu 24 giờ.","en":"Finding a later time moves forward. Recheck how Nam converted to 24-hour format."}},
            {"vi":"Bạn Nam tính đúng vì giờ sau đó là 13 giờ 45","en":"Nam is right because the later time is 13:45","loi":{"vi":"Hãy đếm tiếp từ 12 giờ trưa đến 3 giờ chiều xem đồng hồ kiểu 24 giờ ghi số mấy.","en":"Count forward from 12 noon to 3 PM to see what number 24-hour time uses."}}],
          {"vi":"3 giờ 25 phút chiều đổi sang kiểu 24 giờ phải cộng 12 thành 15 giờ 25 phút, sau 20 phút là 15 giờ 45 phút. Bạn Nam cộng nhầm 10.","en":"3:25 PM in 24-hour time adds 12 to get 15:25, and 20 minutes later is 15:45. Nam added 10 by mistake."},
          {"loai":"dong-ho","mat":[{"gio":3,"phut":25,"nhan":{"vi":"Giờ vào rạp (chiều)","en":"Entry time (PM)"}}],"alt":{"vi":"Đồng hồ kim buổi chiều chỉ 3 giờ 25 phút với nhãn Giờ vào rạp (chiều).","en":"An afternoon analogue clock showing 3:25 labelled Entry time (PM)."}}),
        q("ck-dur-tt3", "m3-clock", 0,
          {"vi":"Đồng hồ chỉ giờ tàu hoả đến ga buổi sáng như hình. Biết tàu chạy hết 35 phút và dừng giữa đường 10 phút. Tàu rời ga đầu lúc mấy giờ?","en":"The clock shows when a morning train arrives. It travelled 35 minutes and stopped for 10 minutes on the way. When did it depart?"},
          {"vi":"8 giờ 25 phút","en":"8:25"},
          [{"vi":"8 giờ 35 phút","en":"8:35","loi":{"vi":"Cách tính này bỏ sót thời gian tàu dừng giữa đường. Hãy gộp cả thời gian chạy và dừng rồi kiểm tra lại.","en":"This leaves out the stop along the way. Combine travel and stop times, then recheck."}},
            {"vi":"9 giờ 55 phút","en":"9:55","loi":{"vi":"Giờ rời ga đầu phải sớm hơn giờ đến ga cuối. Hãy kiểm tra lại chiều tính thời gian.","en":"Departure must be earlier than arrival. Check which direction you moved on the clock."}},
            {"vi":"8 giờ 45 phút","en":"8:45","loi":{"vi":"Từ giờ này cộng thêm tổng thời gian đi và dừng sẽ chưa tới đúng giờ trên đồng hồ. Hãy thử đếm nhảy qua mốc 9 giờ.","en":"Adding the full trip and stop time from here does not reach the clock time. Try jumping across 9:00."}}],
          {"vi":"Tổng thời gian cả đi và dừng là 35 + 10 = 45 phút. Từ 9 giờ 10 phút lùi 10 phút về 9 giờ, lùi tiếp 35 phút được 8 giờ 25 phút.","en":"Total time is 35 + 10 = 45 minutes. From 9:10, go back 10 minutes to 9:00, then 35 more minutes to 8:25."},
          {"loai":"dong-ho","mat":[{"gio":9,"phut":10,"nhan":{"vi":"Giờ đến ga (sáng)","en":"Arrival time (AM)"}}],"alt":{"vi":"Đồng hồ kim buổi sáng chỉ 9 giờ 10 phút với nhãn Giờ đến ga (sáng).","en":"A morning analogue clock showing 9:10 labelled Arrival time (AM)."}}),
        q("ck-dur-tt4", "m3-clock", 2,
          {"vi":"Nhìn bảng bốn chuyến xe buýt buổi sáng. Bác An cần chuyến đi không quá 40 phút và đến bến trước 8 giờ 15 phút. Bác An chọn chuyến nào?","en":"Look at the table of four morning buses. Mr. An needs a ride of at most 40 minutes arriving before 8:15. Which bus should he take?"},
          {"vi":"Chuyến 2","en":"Bus 2"},
          [{"vi":"Chuyến 1","en":"Bus 1","loi":{"vi":"Chuyến này đến sớm nhưng thời gian đi trên đường vượt quá 40 phút. Hãy đếm kỹ thời gian qua mốc 8 giờ.","en":"This bus arrives early, but the ride lasts over 40 minutes. Recount the minutes across 8:00."}},
            {"vi":"Chuyến 3","en":"Bus 3","loi":{"vi":"Thời gian đi đạt yêu cầu nhưng chuyến này đến bến muộn hơn 8 giờ 15 phút. Hãy kiểm tra lại giờ đến.","en":"The ride length fits, but it arrives after 8:15. Recheck the arrival time."}},
            {"vi":"Chuyến 4","en":"Bus 4","loi":{"vi":"Chuyến này đi nhanh nhưng giờ đến đã quá 8 giờ 15 phút. Hãy đối chiếu cả hai điều kiện.","en":"This ride is short, but it arrives past 8:15. Check both requirements."}}],
          {"vi":"Chuyến 2 đi từ 7:35 đến 8:10, mất 25 + 10 = 35 phút và đến trước 8:15. Chuyến 1 mất 50 phút, chuyến 3 và 4 đều đến sau 8:15.","en":"Bus 2 runs from 7:35 to 8:10, taking 35 minutes and arriving before 8:15. Bus 1 takes 50 minutes; Buses 3 and 4 arrive after 8:15."},
          {"loai":"bang","cot":[{"vi":"Chuyến","en":"Bus"},{"vi":"Đi lúc","en":"Departs"},{"vi":"Đến lúc","en":"Arrives"}],"hang":[[{"vi":"Chuyến 1","en":"Bus 1"},{"vi":"7:20","en":"7:20"},{"vi":"8:10","en":"8:10"}],[{"vi":"Chuyến 2","en":"Bus 2"},{"vi":"7:35","en":"7:35"},{"vi":"8:10","en":"8:10"}],[{"vi":"Chuyến 3","en":"Bus 3"},{"vi":"7:45","en":"7:45"},{"vi":"8:20","en":"8:20"}],[{"vi":"Chuyến 4","en":"Bus 4"},{"vi":"7:50","en":"7:50"},{"vi":"8:25","en":"8:25"}]],"alt":{"vi":"Bảng bốn chuyến xe buýt sáng: Chuyến 1 từ 7:20 đến 8:10; Chuyến 2 từ 7:35 đến 8:10; Chuyến 3 từ 7:45 đến 8:20; Chuyến 4 từ 7:50 đến 8:25.","en":"Table of four morning buses: Bus 1 7:20–8:10; Bus 2 7:35–8:10; Bus 3 7:45–8:20; Bus 4 7:50–8:25."}}),
        q("ck-cal-tt3", "m3-clock", 2,
          {"vi":"Câu lạc bộ cờ vua mở hội thi trong 5 ngày liên tiếp và kết thúc vào hết ngày 3 tháng 5. Hội thi bắt đầu vào ngày nào?","en":"A chess club holds a tournament for 5 consecutive days, ending at the end of May 3. On what date did it start?"},
          {"vi":"Ngày 29 tháng 4","en":"April 29"},
          [{"vi":"Ngày 30 tháng 4","en":"April 30","loi":{"vi":"Từ ngày này đến hết ngày 3 tháng 5 mới chỉ có 4 ngày vì tháng 4 có 30 ngày. Hãy liệt kê từng ngày để đếm lại.","en":"From this date through May 3 is only 4 days since April has 30 days. List each day to recount."}},
            {"vi":"Ngày 28 tháng 4","en":"April 28","loi":{"vi":"Nếu bắt đầu ngày này thì đến hết ngày 3 tháng 5 sẽ thành 6 ngày. Hãy đếm xuôi từng ngày có tính cả ngày đầu.","en":"Starting here through May 3 makes 6 days. Count forward day by day, including the first day."}},
            {"vi":"Ngày 27 tháng 4","en":"April 27","loi":{"vi":"Số ngày từ ngày này đến hết ngày 3 tháng 5 nhiều hơn 5 ngày. Hãy nhớ tháng 4 có 30 ngày và đếm từng ngày một.","en":"From this date through May 3 is more than 5 days. Remember April has 30 days and count one day at a time."}}],
          {"vi":"Tháng 4 có 30 ngày. Đếm ngược 5 ngày từ hết ngày 3 tháng 5: 3/5, 2/5, 1/5, 30/4, 29/4. Vậy hội thi bắt đầu ngày 29 tháng 4.","en":"April has 30 days. Counting 5 days back from May 3: May 3, May 2, May 1, Apr 30, Apr 29. It started on April 29."}),
        q("ck-cal-tt4", "m3-clock", 0,
          {"vi":"Nhìn bảng bốn đợt học bơi (tháng 4 có 30 ngày). Bé Hà chọn đợt kéo dài ít nhất 6 ngày và kết thúc trước ngày 5 tháng 5. Bé Hà chọn đợt nào?","en":"Look at the table of four swim sessions (April has 30 days). Ha wants a session of at least 6 days ending before May 5. Which session?"},
          {"vi":"Đợt B","en":"Session B"},
          [{"vi":"Đợt A","en":"Session A","loi":{"vi":"Đợt này kết thúc sớm nhưng chưa đủ 6 ngày học. Hãy đếm lại từng ngày có tính cả ngày đầu và ngày cuối.","en":"This session ends early but has fewer than 6 days. Recount each day, including start and end dates."}},
            {"vi":"Đợt C","en":"Session C","loi":{"vi":"Đợt này đủ số ngày nhưng kết thúc đúng ngày 5 tháng 5, chưa phải trước ngày đó. Hãy kiểm tra lại mốc kết thúc.","en":"This session has enough days, but it ends on May 5 rather than before it. Recheck the end date."}},
            {"vi":"Đợt D","en":"Session D","loi":{"vi":"Đợt này kéo dài hơn 6 ngày nhưng kết thúc sau ngày 5 tháng 5. Hãy đối chiếu cả hai điều kiện.","en":"This session lasts over 6 days, but it ends after May 5. Check both requirements."}}],
          {"vi":"Đợt B gồm các ngày 27/4, 28/4, 29/4, 30/4, 1/5, 2/5 là đúng 6 ngày và kết thúc trước 5/5. Đợt A chỉ 5 ngày, đợt C và D đều không kết thúc trước 5/5.","en":"Session B runs Apr 27–30 and May 1–2 (6 days) and ends before May 5. Session A is 5 days; C and D do not end before May 5."},
          {"loai":"bang","cot":[{"vi":"Đợt","en":"Session"},{"vi":"Bắt đầu","en":"Starts"},{"vi":"Hết ngày","en":"Ends"}],"hang":[[{"vi":"Đợt A","en":"Session A"},{"vi":"26/4","en":"Apr 26"},{"vi":"30/4","en":"Apr 30"}],[{"vi":"Đợt B","en":"Session B"},{"vi":"27/4","en":"Apr 27"},{"vi":"2/5","en":"May 2"}],[{"vi":"Đợt C","en":"Session C"},{"vi":"29/4","en":"Apr 29"},{"vi":"5/5","en":"May 5"}],[{"vi":"Đợt D","en":"Session D"},{"vi":"30/4","en":"Apr 30"},{"vi":"6/5","en":"May 6"}]],"alt":{"vi":"Bảng bốn đợt học bơi: Đợt A từ 26/4 đến 30/4; Đợt B từ 27/4 đến 2/5; Đợt C từ 29/4 đến 5/5; Đợt D từ 30/4 đến 6/5.","en":"Table of four swim sessions: A Apr 26–30; B Apr 27–May 2; C Apr 29–May 5; D Apr 30–May 6."}}),
        q("ms-convert-tt3", "m3-measure", 3,
          {"vi":"Chiếc bút sáp màu sau khi gọt ngắn đi 15 mm so với lúc mới mua. Hình vẽ đo chiếc bút sau khi gọt. Lúc mới mua chiếc bút dài bao nhiêu mi-li-mét?","en":"After sharpening, a crayon is 15 mm shorter than when new. The picture measures the sharpened crayon. How long was it when new in millimetres?"},
          {"vi":"95 mm","en":"95 mm"},
          [{"vi":"115 mm","en":"115 mm","loi":{"vi":"Đầu bút không đặt ở vạch 0 nên đọc thẳng vạch cuối sẽ bị thừa. Hãy lấy vạch cuối trừ vạch đầu trước.","en":"The crayon does not start at 0, so reading the right mark alone adds extra. Subtract the start mark from the end mark first."}},
            {"vi":"65 mm","en":"65 mm","loi":{"vi":"Bút lúc mới mua phải dài hơn bút sau khi gọt. Hãy kiểm tra lại chiều tăng giảm độ dài.","en":"The new crayon must be longer than the sharpened one. Check whether the length should increase or decrease."}},
            {"vi":"23 mm","en":"23 mm","loi":{"vi":"Hai số đo đang khác đơn vị cm và mm nên chưa thể cộng trực tiếp. Hãy đổi về cùng đơn vị mi-li-mét trước.","en":"The two measurements are in cm and mm, so they cannot be added directly. Convert to millimetres first."}}],
          {"vi":"Bút sau khi gọt dài 10 − 2 = 8 cm, đổi ra là 80 mm. Lúc mới mua chiếc bút dài 80 + 15 = 95 mm.","en":"The sharpened crayon is 10 − 2 = 8 cm, which is 80 mm. When new, it was 80 + 15 = 95 mm."},
          {"loai":"thuoc","dai":12,"tu":2,"den":10,"nhan":{"vi":"Bút sáp (cm)","en":"Crayon (cm)"},"alt":{"vi":"Thước đo 12 cm, chiếc bút sáp màu đặt từ vạch 2 cm đến vạch 10 cm.","en":"A 12 cm ruler with a crayon placed from the 2 cm mark to the 10 cm mark."}}),
        q("ms-convert-tt4", "m3-measure", 1,
          {"vi":"Nhìn bảng bốn chai nước ép và lượng đã rót ra. Chai nào còn lại ít nhất 600 ml và lúc đầu chứa không quá 1 lít?","en":"Look at the table of four juice bottles and amounts poured out. Which bottle has at least 600 ml left and started with at most 1 litre?"},
          {"vi":"Chai B","en":"Bottle B"},
          [{"vi":"Chai A","en":"Bottle A","loi":{"vi":"Chai này lúc đầu không quá 1 lít nhưng lượng còn lại chưa đủ 600 ml. Hãy đổi 1 lít sang ml rồi tính lại.","en":"This bottle started at most 1 litre, but less than 600 ml remains. Convert 1 litre to ml and recalculate."}},
            {"vi":"Chai C","en":"Bottle C","loi":{"vi":"Chai này còn rất nhiều nước nhưng dung tích ban đầu vượt quá 1 lít. Hãy kiểm tra lại cả hai điều kiện.","en":"This bottle has plenty left, but its starting volume exceeds 1 litre. Check both conditions."}},
            {"vi":"Chai D","en":"Bottle D","loi":{"vi":"Lúc đầu chai này ít hơn 1 lít nhưng sau khi rót thì lượng còn lại nhỏ hơn 600 ml. Hãy tính lại phần còn lại.","en":"This bottle started under 1 litre, but less than 600 ml is left after pouring. Recalculate the remainder."}}],
          {"vi":"Đổi 1 l = 1 000 ml. Chai B còn 1 000 − 350 = 650 ml, vừa ít nhất 600 ml vừa không quá 1 lít lúc đầu. Ba chai kia đều không đạt một điều kiện.","en":"1 l = 1 000 ml. Bottle B has 1 000 − 350 = 650 ml left and started at 1 l, meeting both rules."},
          {"loai":"bang","cot":[{"vi":"Chai","en":"Bottle"},{"vi":"Lúc đầu","en":"Start"},{"vi":"Đã rót","en":"Poured"}],"hang":[[{"vi":"Chai A","en":"Bottle A"},{"vi":"1 l","en":"1 l"},{"vi":"450 ml","en":"450 ml"}],[{"vi":"Chai B","en":"Bottle B"},{"vi":"1 l","en":"1 l"},{"vi":"350 ml","en":"350 ml"}],[{"vi":"Chai C","en":"Bottle C"},{"vi":"2 l","en":"2 l"},{"vi":"900 ml","en":"900 ml"}],[{"vi":"Chai D","en":"Bottle D"},{"vi":"800 ml","en":"800 ml"},{"vi":"300 ml","en":"300 ml"}]],"alt":{"vi":"Bảng bốn chai nước ép: A đầu 1 l rót 450 ml; B đầu 1 l rót 350 ml; C đầu 2 l rót 900 ml; D đầu 800 ml rót 300 ml.","en":"Table of four bottles: A 1 l poured 450 ml; B 1 l poured 350 ml; C 2 l poured 900 ml; D 800 ml poured 300 ml."}}),
        q("ms-unit-tt3", "m3-measure", 1,
          {"vi":"Nhiệt kế đo nhiệt độ phòng buổi trưa như hình. Buổi trưa nóng hơn buổi sáng 6 °C, trong phòng có 3 chiếc quạt. Buổi sáng phòng đó bao nhiêu độ C?","en":"The thermometer shows the noon room temperature. Noon is 6 °C warmer than morning, and there are 3 fans in the room. What was the morning temperature?"},
          {"vi":"26 °C","en":"26 °C"},
          [{"vi":"38 °C","en":"38 °C","loi":{"vi":"Buổi sáng mát hơn buổi trưa nên nhiệt độ phải thấp hơn số đo trên nhiệt kế. Hãy kiểm tra lại chiều so sánh.","en":"Morning is cooler than noon, so its temperature must be lower than the thermometer reading. Check the direction."}},
            {"vi":"25 °C","en":"25 °C","loi":{"vi":"Hãy xem từ 30 đến 40 có mấy vạch nhỏ, rồi đọc lại số đo trên hình.","en":"Count the small marks from 30 to 40, then read the picture again."}},
            {"vi":"23 °C","en":"23 °C","loi":{"vi":"Số chiếc quạt trong phòng không ảnh hưởng đến phép tính nhiệt độ. Hãy chỉ dùng số đo nhiệt kế và độ chênh lệch.","en":"The number of fans does not enter the temperature calculation. Use only the reading and the difference."}}],
          {"vi":"Nhiệt kế chỉ 32 °C vào buổi trưa. Buổi sáng mát hơn 6 °C nên nhiệt độ buổi sáng là 32 − 6 = 26 °C. Số chiếc quạt là dữ kiện thừa.","en":"The thermometer reads 32 °C at noon. Morning was 6 °C cooler, so 32 − 6 = 26 °C. The 3 fans are extra information."},
          {"loai":"nhiet-ke","cot":[{"do":32,"nhan":{"vi":"Buổi trưa","en":"Noon"}}],"alt":{"vi":"Nhiệt kế có nhãn Buổi trưa chỉ đúng mức 32 °C.","en":"A thermometer labelled Noon reading 32 °C."}}),
        q("ms-unit-tt4", "m3-measure", 3,
          {"vi":"Nhìn bảng khối lượng ba gói hàng. Muốn tìm gói đường nặng hơn gói bột bao nhiêu gam, bạn Sơn đổi 1 kg = 100 g rồi tính 450 − 100 = 350 g. Bạn Sơn sai ở đâu?","en":"Look at the table of three packages. To find how many grams heavier sugar is than flour, Son converts 1 kg = 100 g and computes 450 − 100 = 350 g. Where is Son wrong?"},
          {"vi":"Đổi sai 1 kg bằng 100 g thay vì 1 000 g","en":"Converted 1 kg as 100 g instead of 1 000 g"},
          [{"vi":"Quên cộng thêm 500 g của gói muối trong bảng","en":"Forgot to add the 500 g salt pack in the table","loi":{"vi":"Đề bài chỉ so sánh gói đường với gói bột, không hỏi gói muối. Hãy kiểm tra cách Sơn đổi đơn vị.","en":"The question only compares sugar and flour, not salt. Check how Son converted the units."}},
            {"vi":"Không cần đổi đơn vị, cứ lấy 450 trừ đi 1","en":"No conversion needed, just subtract 1 from 450","loi":{"vi":"Hai số đo khác đơn vị kg và g thì bắt buộc phải đổi về cùng đơn vị trước khi tính.","en":"Values in kg and g must be converted to the same unit before calculating."}},
            {"vi":"Không sai, gói đường nặng hơn gói bột 350 g","en":"Nowhere, the sugar is 350 g heavier than the flour","loi":{"vi":"Hãy nhớ lại 1 kg đường nặng bằng bao nhiêu gam, rồi thử tính lại.","en":"Recall how many grams 1 kg of sugar is, then work it out again."}}],
          {"vi":"Đúng là 1 kg = 1 000 g, nên gói đường nặng hơn gói bột là 1 000 − 450 = 550 g. Bạn Sơn đã đổi sai 1 kg thành 100 g.","en":"1 kg equals 1 000 g, so sugar is 1 000 − 450 = 550 g heavier than flour. Son wrongly converted 1 kg to 100 g."},
          {"loai":"bang","cot":[{"vi":"Gói hàng","en":"Package"},{"vi":"Nặng","en":"Weight"}],"hang":[[{"vi":"Gói đường","en":"Sugar"},{"vi":"1 kg","en":"1 kg"}],[{"vi":"Gói bột","en":"Flour"},{"vi":"450 g","en":"450 g"}],[{"vi":"Gói muối","en":"Salt"},{"vi":"500 g","en":"500 g"}]],"alt":{"vi":"Bảng khối lượng ba gói hàng: Gói đường 1 kg, Gói bột 450 g, Gói muối 500 g.","en":"Table of three package weights: Sugar 1 kg, Flour 450 g, Salt 500 g."}})
      ]
    },
    {
      id: "toan3-hb-hinh-bang", title: {"vi":"Toán 3 · Hai bước: chu vi, diện tích và bảng số liệu","en":"Maths 3 · Two steps: perimeter, area and tables"}, goal: GOAL,
      levels: [
        lv("pa-peri", "Chu vi hình chữ nhật, hình vuông", "Perimeter of rectangles and squares"),
        lv("pa-area", "Diện tích hình chữ nhật", "Area of a rectangle"),
        lv("pa-which", "Khi nào tính chu vi, khi nào tính diện tích", "When to find the perimeter and when the area"),
        lv("dt-read", "Tìm đúng ô trong bảng", "Finding the right cell"),
        lv("dt-calc", "Đếm vạch và tính với số liệu trong bảng", "Counting tallies and working with table data")
      ],
      questions: [
        q("pa-peri-tt3", "m3-perimeter-area", 0,
          {"vi":"Mẹ quây vừa khít 28 m lưới quanh luống rau hình chữ nhật dài 9 m, luống có 4 vòi tưới. Chiều rộng luống rau là bao nhiêu?","en":"Mum wraps 28 m of mesh tightly around a 9 m long rectangular vegetable bed with 4 sprinklers. What is the width of the bed?"},
          {"vi":"5 m","en":"5 m"},
          [{"vi":"19 m","en":"19 m","loi":{"vi":"Hãy vẽ luống rau, ghi 9 m vào hai cạnh dài, rồi cộng cả bốn cạnh xem có ra 28 m không.","en":"Draw the bed, write 9 m on both long sides, then add all four sides. Do you get 28 m?"}},
            {"vi":"14 m","en":"14 m","loi":{"vi":"Đây mới là tổng một cạnh dài và một cạnh rộng. Hãy kiểm tra lại xem đã bỏ phần chiều dài chưa.","en":"This is still the sum of one length and one width. Check whether you have accounted for the length."}},
            {"vi":"10 m","en":"10 m","loi":{"vi":"Con số này lấy nhầm số vòi tưới không liên quan đến kích thước. Hãy chỉ dùng chu vi và chiều dài.","en":"This uses the sprinkler count, which is unrelated to size. Use only the perimeter and length."}}],
          {"vi":"Nửa chu vi luống rau là 28 : 2 = 14 m. Chiều rộng luống rau là 14 − 9 = 5 m. Số vòi tưới là dữ kiện thừa.","en":"Half the perimeter is 28 ÷ 2 = 14 m. The width is 14 − 9 = 5 m. The 4 sprinklers are extra information."}),
        q("pa-peri-tt4", "m3-perimeter-area", 2,
          {"vi":"Nhìn bảng bốn khung tranh hình chữ nhật. Cô giáo cần khung có chu vi không quá 30 cm và chiều rộng ít nhất 5 cm. Cô chọn khung nào?","en":"Look at the table of four rectangular frames. The teacher needs a perimeter of at most 30 cm and a width of at least 5 cm. Which frame?"},
          {"vi":"Khung B","en":"Frame B"},
          [{"vi":"Khung A","en":"Frame A","loi":{"vi":"Khung này đủ điều kiện chu vi nhưng chưa đạt điều kiện chiều rộng. Hãy đối chiếu cả hai yêu cầu.","en":"This frame meets the perimeter limit but not the width requirement. Check both conditions."}},
            {"vi":"Khung C","en":"Frame C","loi":{"vi":"Khung này đủ rộng nhưng chu vi vượt mức cho phép. Hãy tính lại cả bốn cạnh rồi so với 30 cm.","en":"This frame is wide enough, but its perimeter exceeds the limit. Recalculate all four sides and compare with 30 cm."}},
            {"vi":"Khung D","en":"Frame D","loi":{"vi":"Chiều rộng vừa đủ nhưng chu vi khung này lớn hơn 30 cm. Hãy kiểm tra lại tổng bốn cạnh.","en":"The width fits, but the perimeter is over 30 cm. Recheck the total of all four sides."}}],
          {"vi":"Khung B có chu vi (9 + 6) × 2 = 30 cm và rộng 6 cm, thoả cả hai điều kiện. Ba khung kia đều trượt một điều kiện.","en":"Frame B has perimeter (9 + 6) × 2 = 30 cm and width 6 cm, meeting both conditions. The other three each fail one condition."},
          {"loai":"bang","cot":[{"vi":"Khung","en":"Frame"},{"vi":"Dài","en":"Length"},{"vi":"Rộng","en":"Width"}],"hang":[[{"vi":"Khung A","en":"Frame A"},{"vi":"11 cm","en":"11 cm"},{"vi":"4 cm","en":"4 cm"}],[{"vi":"Khung B","en":"Frame B"},{"vi":"9 cm","en":"9 cm"},{"vi":"6 cm","en":"6 cm"}],[{"vi":"Khung C","en":"Frame C"},{"vi":"10 cm","en":"10 cm"},{"vi":"6 cm","en":"6 cm"}],[{"vi":"Khung D","en":"Frame D"},{"vi":"12 cm","en":"12 cm"},{"vi":"5 cm","en":"5 cm"}]],"alt":{"vi":"Bảng kích thước bốn khung tranh: A dài 11 cm rộng 4 cm; B dài 9 cm rộng 6 cm; C dài 10 cm rộng 6 cm; D dài 12 cm rộng 5 cm.","en":"Table of four frames: A is 11 cm by 4 cm; B is 9 cm by 6 cm; C is 10 cm by 6 cm; D is 12 cm by 5 cm."}}),
        q("pa-area-tt3", "m3-perimeter-area", 2,
          {"vi":"Tấm bìa lớn có diện tích 42 cm². Cắt bỏ phần tô màu trên lưới ô vuông 1 cm² như hình, phần còn lại hình chữ nhật rộng 3 cm. Phần còn lại dài mấy xăng-ti-mét?","en":"A 42 cm² cardboard sheet has the shaded part on the 1 cm² grid cut off. The remaining rectangle is 3 cm wide. How long is it?"},
          {"vi":"6 cm","en":"6 cm"},
          [{"vi":"14 cm","en":"14 cm","loi":{"vi":"Cách tính này dùng cả tấm bìa ban đầu mà chưa bỏ phần cắt đi. Hãy tìm diện tích phần còn lại trước.","en":"This uses the whole original sheet without removing the cut part. Find the remaining area first."}},
            {"vi":"8 cm","en":"8 cm","loi":{"vi":"Số đo này tìm từ phần đã cắt bỏ thay vì phần còn lại. Hãy đọc kỹ đề hỏi phần bìa nào.","en":"This comes from the cut-off part instead of the remaining piece. Reread which part is asked."}},
            {"vi":"9 cm","en":"9 cm","loi":{"vi":"Số đo này không khớp khi thử nhân ngược với chiều rộng 3 cm. Hãy nhân chiều dài với chiều rộng để kiểm tra.","en":"This does not match when multiplied back by the 3 cm width. Multiply length by width to check."}}],
          {"vi":"Phần cắt bỏ có diện tích 6 × 4 = 24 cm². Phần còn lại có diện tích 42 − 24 = 18 cm², nên chiều dài là 18 : 3 = 6 cm.","en":"The cut part is 6 × 4 = 24 cm². The remaining area is 42 − 24 = 18 cm², so its length is 18 ÷ 3 = 6 cm."},
          {"loai":"luoi","dong":["######..","######..","######..","######.."],"alt":{"vi":"Lưới ô vuông 1 cm² có phần tô màu hình chữ nhật gồm 4 hàng, mỗi hàng 6 ô.","en":"A 1 cm² grid with a shaded rectangle of 4 rows and 6 squares per row."}}),
        q("pa-area-tt4", "m3-perimeter-area", 0,
          {"vi":"Nhìn bảng bốn mảnh vải hình chữ nhật. Mẹ cần mảnh có diện tích ít nhất 40 cm² nhưng chiều dài không quá 9 cm. Mẹ chọn mảnh nào?","en":"Look at the table of four rectangular fabric pieces. Mum needs an area of at least 40 cm² and length at most 9 cm. Which piece?"},
          {"vi":"Mảnh C","en":"Piece C"},
          [{"vi":"Mảnh A","en":"Piece A","loi":{"vi":"Mảnh này đủ rộng nhưng chiều dài vượt quá 9 cm. Hãy kiểm tra lại cả hai điều kiện trong bảng.","en":"This piece has enough area, but its length exceeds 9 cm. Check both conditions in the table."}},
            {"vi":"Mảnh B","en":"Piece B","loi":{"vi":"Chiều dài mảnh này đạt yêu cầu nhưng diện tích chưa đủ 40 cm². Hãy tính lại diện tích mảnh này.","en":"The length fits, but the area is under 40 cm². Recalculate this piece's area."}},
            {"vi":"Mảnh D","en":"Piece D","loi":{"vi":"Mảnh này ngắn hơn 9 cm nhưng diện tích vẫn thiếu so với 40 cm². Hãy thử tính diện tích từng mảnh.","en":"This piece is under 9 cm long, but its area is still below 40 cm². Calculate each piece's area."}}],
          {"vi":"Mảnh C dài 9 cm và có diện tích 9 × 5 = 45 cm², đạt cả hai điều kiện. Mảnh A dài quá 9 cm, mảnh B và D diện tích đều bé hơn 40 cm².","en":"Piece C is 9 cm long with area 9 × 5 = 45 cm², meeting both rules. Piece A is over 9 cm long; B and D are under 40 cm²."},
          {"loai":"bang","cot":[{"vi":"Mảnh","en":"Piece"},{"vi":"Dài","en":"Length"},{"vi":"Rộng","en":"Width"}],"hang":[[{"vi":"Mảnh A","en":"Piece A"},{"vi":"10 cm","en":"10 cm"},{"vi":"5 cm","en":"5 cm"}],[{"vi":"Mảnh B","en":"Piece B"},{"vi":"8 cm","en":"8 cm"},{"vi":"4 cm","en":"4 cm"}],[{"vi":"Mảnh C","en":"Piece C"},{"vi":"9 cm","en":"9 cm"},{"vi":"5 cm","en":"5 cm"}],[{"vi":"Mảnh D","en":"Piece D"},{"vi":"7 cm","en":"7 cm"},{"vi":"5 cm","en":"5 cm"}]],"alt":{"vi":"Bảng bốn mảnh vải: A dài 10 cm rộng 5 cm; B dài 8 cm rộng 4 cm; C dài 9 cm rộng 5 cm; D dài 7 cm rộng 5 cm.","en":"Table of four fabric pieces: A 10 cm by 5 cm; B 8 cm by 4 cm; C 9 cm by 5 cm; D 7 cm by 5 cm."}}),
        q("pa-which-tt3", "m3-perimeter-area", 3,
          {"vi":"Một tấm thẻ hình chữ nhật có diện tích 24 cm² và chiều rộng 4 cm. Muốn dán dây viền quanh mép tấm thẻ, cần ít nhất bao nhiêu dây?","en":"A rectangular card has an area of 24 cm² and a width of 4 cm. At least how much ribbon is needed to border its edges?"},
          {"vi":"20 cm","en":"20 cm"},
          [{"vi":"10 cm","en":"10 cm","loi":{"vi":"Số này mới chỉ là tổng hai cạnh kề nhau. Hãy nhớ viền quanh mép đi qua đủ bốn cạnh của hình chữ nhật.","en":"This is only the sum of two adjacent sides. Remember a full border goes around all four sides."}},
            {"vi":"24 cm","en":"24 cm","loi":{"vi":"Số này nhầm giữa số đo diện tích với độ dài đường viền. Hãy tìm chiều dài trước rồi mới tính đường viền.","en":"This mixes up area with border length. Find the missing side length first, then calculate the border."}},
            {"vi":"28 cm","en":"28 cm","loi":{"vi":"Hãy vẽ tấm thẻ, ghi số đo lên bốn cạnh rồi đi một vòng quanh mép.","en":"Draw the card, write a length on each side, then go once around the edge."}}],
          {"vi":"Chiều dài tấm thẻ là 24 : 4 = 6 cm. Viền quanh mép cần tính chu vi: (6 + 4) × 2 = 20 cm.","en":"The card's length is 24 ÷ 4 = 6 cm. Bordering the edges needs the perimeter: (6 + 4) × 2 = 20 cm."}),
        q("pa-which-tt4", "m3-perimeter-area", 1,
          {"vi":"Nhìn luống hoa trên lưới ô vuông cạnh 1 m. Để tìm số mét rào quanh mép luống, bạn Hải lấy 5 × 3 = 15 rồi nhân 2 ra 30 m. Bạn Hải sai ở đâu?","en":"Look at the flower bed on the 1 m grid. To find the fencing around its edges, Hai does 5 × 3 = 15 then times 2 to get 30 m. Where is Hai wrong?"},
          {"vi":"Tính diện tích rồi nhân 2 thay vì cộng hai cạnh","en":"Found area then doubled it instead of adding two sides"},
          [{"vi":"Đếm sai lưới nên chiều dài đúng phải là 6 m","en":"Miscounted the grid so the length should be 6 m","loi":{"vi":"Số ô chiều dài và chiều rộng Hải đếm đã đúng. Hãy xem lại cách Hải chọn phép tính cho đường viền.","en":"Hai counted the length and width correctly. Review which operation Hai used for the border."}},
            {"vi":"Quên nhân thêm 4 vì luống hoa có bốn góc vuông","en":"Forgot to multiply by 4 for the four corners","loi":{"vi":"Hình chữ nhật không có bốn cạnh bằng nhau nên không làm vậy. Hãy phân biệt cách tính chu vi và diện tích.","en":"A rectangle does not have four equal sides. Distinguish how perimeter and area are calculated."}},
            {"vi":"Bạn Hải tính đúng vì rào quanh cần đúng 30 m","en":"Hai is right because fencing needs exactly 30 m","loi":{"vi":"Hãy đếm trực tiếp số cạnh ô vuông chạy quanh mép hình trên lưới để tự kiểm tra lại.","en":"Count the grid edges directly around the outside of the shape to check the total."}}],
          {"vi":"Rào quanh mép cần tính chu vi: (5 + 3) × 2 = 16 m. Bạn Hải lấy 5 × 3 là tính diện tích rồi nhân 2 nên sai.","en":"Fencing the edges needs perimeter: (5 + 3) × 2 = 16 m. Hai computed area (5 × 3) and doubled it by mistake."},
          {"loai":"luoi","dong":["#####.","#####.","#####."],"alt":{"vi":"Lưới ô vuông cạnh 1 m có luống hoa tô màu hình chữ nhật dài 5 ô, rộng 3 ô.","en":"A 1 m grid showing a shaded rectangular flower bed 5 squares long and 3 squares wide."}}),
        q("dt-read-tt3", "m3-data-tables", 1,
          {"vi":"Nhìn bảng số sách hai lớp quyên góp. Biết cả hai lớp góp tất cả 37 quyển truyện cổ tích. Lớp 3B góp bao nhiêu quyển truyện cổ tích?","en":"Look at the book donation table. Both classes donated 37 fairy tale books in total. How many fairy tale books did Class 3B donate?"},
          {"vi":"18 quyển","en":"18 books"},
          [{"vi":"21 quyển","en":"21 books","loi":{"vi":"Số này lấy nhầm số liệu từ cột sách Khoa học của lớp 3B. Hãy gióng thẳng đúng cột Cổ tích.","en":"This uses Class 3B's Science column by mistake. Align with the Fairy tales column."}},
            {"vi":"23 quyển","en":"23 books","loi":{"vi":"Số này dùng nhầm số sách Khoa học của lớp 3A. Hãy đọc đúng tên cột trước khi tính.","en":"This uses Class 3A's Science books by mistake. Check the column header before calculating."}},
            {"vi":"56 quyển","en":"56 books","loi":{"vi":"Số truyện của riêng lớp 3B không thể lớn hơn tổng của cả hai lớp. Hãy kiểm tra lại mối quan hệ giữa tổng và phần.","en":"Class 3B alone cannot exceed both classes combined. Recheck how the total relates to each part."}}],
          {"vi":"Ở cột Cổ tích, lớp 3A góp 19 quyển. Lớp 3B góp 37 − 19 = 18 quyển. Cột sách Khoa học là dữ kiện thừa.","en":"In the Fairy tales column, Class 3A gave 19 books. Class 3B gave 37 − 19 = 18 books. The Science column is extra."},
          {"loai":"bang","cot":[{"vi":"Lớp","en":"Class"},{"vi":"Cổ tích","en":"Tales"},{"vi":"Khoa học","en":"Science"}],"hang":[[{"vi":"Lớp 3A","en":"3A"},{"vi":"19","en":"19"},{"vi":"14","en":"14"}],[{"vi":"Lớp 3B","en":"3B"},{"vi":"?","en":"?"},{"vi":"16","en":"16"}]],"alt":{"vi":"Bảng sách quyên góp: Lớp 3A có 19 cổ tích và 14 khoa học; Lớp 3B có dấu hỏi cổ tích và 16 khoa học.","en":"Book donation table: Class 3A has 19 tales and 14 science; Class 3B has a question mark for tales and 16 science."}}),
        q("dt-read-tt4", "m3-data-tables", 3,
          {"vi":"Nhìn bảng số chai nhựa bốn tổ gom trong hai ngày. Tổ nào gom được tổng ít nhất 50 chai và ngày Thứ Hai gom nhiều hơn Thứ Ba?","en":"Look at the table of plastic bottles collected over two days. Which team collected at least 50 bottles in total and more on Monday than Tuesday?"},
          {"vi":"Tổ 1","en":"Team 1"},
          [{"vi":"Tổ 2","en":"Team 2","loi":{"vi":"Tổ này đạt tổng trên 50 chai nhưng ngày Thứ Hai gom ít hơn Thứ Ba. Hãy so sánh kỹ hai cột ngày.","en":"This team totals over 50 bottles, but Monday is less than Tuesday. Compare both day columns carefully."}},
            {"vi":"Tổ 3","en":"Team 3","loi":{"vi":"Ngày Thứ Hai của tổ này nhiều hơn Thứ Ba nhưng tổng hai ngày chưa đủ 50 chai. Hãy cộng lại cả hàng.","en":"Monday beats Tuesday here, but the two-day total is under 50 bottles. Add the whole row again."}},
            {"vi":"Tổ 4","en":"Team 4","loi":{"vi":"Tổ này gom bằng nhau ở hai ngày và tổng vẫn dưới 50 chai. Hãy đối chiếu cả hai yêu cầu của đề.","en":"This team collected the same on both days and totals under 50. Check both conditions."}}],
          {"vi":"Tổ 1 gom tổng 28 + 25 = 53 chai và Thứ Hai (28) nhiều hơn Thứ Ba (25), đạt cả hai điều kiện. Ba tổ kia đều trượt ít nhất một điều kiện.","en":"Team 1 collected 28 + 25 = 53 bottles with Monday (28) more than Tuesday (25), meeting both rules."},
          {"loai":"bang","cot":[{"vi":"Tổ","en":"Team"},{"vi":"Thứ Hai","en":"Mon"},{"vi":"Thứ Ba","en":"Tue"}],"hang":[[{"vi":"Tổ 1","en":"Team 1"},{"vi":"28","en":"28"},{"vi":"25","en":"25"}],[{"vi":"Tổ 2","en":"Team 2"},{"vi":"24","en":"24"},{"vi":"30","en":"30"}],[{"vi":"Tổ 3","en":"Team 3"},{"vi":"26","en":"26"},{"vi":"20","en":"20"}],[{"vi":"Tổ 4","en":"Team 4"},{"vi":"22","en":"22"},{"vi":"22","en":"22"}]],"alt":{"vi":"Bảng chai nhựa: Tổ 1 là 28 và 25; Tổ 2 là 24 và 30; Tổ 3 là 26 và 20; Tổ 4 là 22 và 22.","en":"Bottle table: Team 1 has 28 and 25; Team 2 has 24 and 30; Team 3 has 26 and 20; Team 4 has 22 and 22."}}),
        q("dt-calc-tt3", "m3-data-tables", 0,
          {"vi":"Biểu đồ tranh ghi số hộp sữa ba tổ đã uống trong tuần, mỗi hình ứng với 5 hộp. Sau khi phát, thùng còn dư 16 hộp. Lúc đầu thùng có bao nhiêu hộp sữa?","en":"The pictograph shows milk cartons drunk by three teams, with each icon equal to 5 cartons. 16 cartons remain in the box. How many cartons were there at first?"},
          {"vi":"61 hộp","en":"61 cartons"},
          [{"vi":"29 hộp","en":"29 cartons","loi":{"vi":"Số hộp lúc đầu phải nhiều hơn số hộp đã uống. Hãy kiểm tra lại xem phần còn dư nên gộp vào hay bớt đi.","en":"The starting total must be greater than the cartons drunk. Check whether the leftover should be combined or removed."}},
            {"vi":"25 hộp","en":"25 cartons","loi":{"vi":"Cách đếm này coi mỗi hình chỉ là 1 hộp sữa. Hãy xem kỹ chú thích một hình bằng bao nhiêu hộp.","en":"This counts each icon as just 1 carton. Check the key showing how many cartons each icon stands for."}},
            {"vi":"45 hộp","en":"45 cartons","loi":{"vi":"Đây mới là tổng số hộp ba tổ đã uống, chưa tính số hộp còn lại trong thùng. Hãy cộng đủ cả hai phần.","en":"This is only the cartons drunk, leaving out those still in the box. Include both parts."}}],
          {"vi":"Ba tổ uống tất cả 4 + 3 + 2 = 9 hình, tức 9 × 5 = 45 hộp. Cộng thêm 16 hộp còn dư, lúc đầu thùng có 45 + 16 = 61 hộp.","en":"The three teams drank 4 + 3 + 2 = 9 icons, or 9 × 5 = 45 cartons. Adding 16 left gives 45 + 16 = 61 cartons."},
          {"loai":"tranh","moiHinh":5,"vat":{"vi":"hộp sữa","en":"cartons"},"hang":[{"nhan":{"vi":"Tổ 1","en":"Team 1"},"soHinh":4},{"nhan":{"vi":"Tổ 2","en":"Team 2"},"soHinh":3},{"nhan":{"vi":"Tổ 3","en":"Team 3"},"soHinh":2}],"alt":{"vi":"Biểu đồ tranh mỗi hình là 5 hộp sữa: Tổ 1 có 4 hình, Tổ 2 có 3 hình, Tổ 3 có 2 hình.","en":"Pictograph where each icon is 5 milk cartons: Team 1 has 4 icons, Team 2 has 3 icons, Team 3 has 2 icons."}}),
        q("dt-calc-tt4", "m3-data-tables", 2,
          {"vi":"Nhìn biểu đồ số cây hoa ba lớp trồng. Muốn tìm tổng số cây cả ba lớp, bạn Kiên đếm số vạch là 4 + 6 + 5 = 15 rồi ghi 15 cây. Bạn Kiên sai ở đâu?","en":"Look at the bar chart of flowers planted by three classes. To find the total, Kien counts marks 4 + 6 + 5 = 15 and writes 15 plants. Where is Kien wrong?"},
          {"vi":"Quên nhân số vạch với 5 vì mỗi vạch là 5 cây","en":"Forgot to multiply marks by 5 since each mark is 5 plants"},
          [{"vi":"Đếm sai chiều cao vì lớp 3B có tới 7 vạch","en":"Miscounted the height since Class 3B has 7 marks","loi":{"vi":"Số vạch của cả ba cột bạn Kiên đếm đã đúng. Hãy nhìn lại số ghi trên trục đứng của biểu đồ.","en":"Kien counted the number of marks on all three bars correctly. Check the numbers on the vertical axis."}},
            {"vi":"Phải lấy cột cao nhất trừ cột thấp nhất thay vì cộng","en":"Should subtract the shortest bar from the tallest bar","loi":{"vi":"Tìm tổng cả ba lớp thì phải gộp cả ba cột lại. Hãy xem lại giá trị của mỗi vạch chia.","en":"Finding the total requires combining all three bars. Check the value of each scale mark."}},
            {"vi":"Bạn Kiên tính đúng vì tổng cả ba cột là 15 cây","en":"Kien is right because all three bars total 15 plants","loi":{"vi":"Chỉ riêng lớp 3A đã trồng 20 cây rồi. Hãy đối chiếu số trên trục đứng với kết quả của Kiên.","en":"Class 3A alone planted 20 flowers. Compare the axis values with Kien's answer."}}],
          {"vi":"Mỗi vạch ứng với 5 cây nên tổng đúng là 20 + 30 + 25 = 75 cây (hoặc 15 × 5 = 75). Bạn Kiên quên nhân số vạch với 5.","en":"Each mark stands for 5 plants, so the total is 20 + 30 + 25 = 75 plants (15 × 5). Kien forgot to multiply by 5."},
          {"loai":"cot","donVi":{"vi":"cây","en":"plants"},"vach":5,"cot":[{"nhan":{"vi":"3A","en":"3A"},"so":20},{"nhan":{"vi":"3B","en":"3B"},"so":30},{"nhan":{"vi":"3C","en":"3C"},"so":25}],"alt":{"vi":"Biểu đồ cột đơn vị cây, mỗi vạch 5 cây: lớp 3A là 20, lớp 3B là 30, lớp 3C là 25.","en":"Bar chart in plants with 5-plant intervals: 3A is 20, 3B is 30, 3C is 25."}})
      ]
    },
    {
      id: "toan3-hb-so-lon", title: {"vi":"Toán 3 · Hai bước: phép tính đến 100 000","en":"Maths 3 · Two steps: sums to 100 000"}, goal: GOAL,
      levels: [
        lv("o5-add", "Cộng trong phạm vi 100 000", "Adding within 100 000"),
        lv("o5-sub", "Trừ trong phạm vi 100 000", "Subtracting within 100 000"),
        lv("o5-story", "Chọn phép cộng hay phép trừ", "Choosing to add or subtract"),
        lv("m5-mul", "Nhân số có năm chữ số", "Multiplying five-digit numbers"),
        lv("m5-div", "Chia số có năm chữ số", "Dividing five-digit numbers"),
        lv("m5-story", "Bài toán nhân, chia có hai bước", "Two-step word problems with multiplying and dividing")
      ],
      questions: [
        q("o5-add-tt3", "m3-ops-100000", 2,
          {"vi":"Kho lương thực nhập thêm 14 750 kg gạo buổi sáng và 18 650 kg gạo buổi chiều thì trong kho có tất cả 65 000 kg gạo. Lúc đầu kho có bao nhiêu ki-lô-gam gạo?","en":"A grain warehouse received 14 750 kg of rice in the morning and 18 650 kg in the afternoon, reaching 65 000 kg in total. How much rice was there at first?"},
          {"vi":"31 600 kg","en":"31 600 kg"},
          [{"vi":"32 600 kg","en":"32 600 kg","loi":{"vi":"Kết quả này có thể do quên nhớ khi trừ ở hàng nghìn. Hãy thử cộng ngược số này với lượng nhập hai buổi.","en":"This may come from missing a carry in the thousands place. Add this back to both deliveries to check."}},
            {"vi":"33 400 kg","en":"33 400 kg","loi":{"vi":"Đây mới là tổng số gạo nhập thêm cả hai buổi, chưa phải số gạo có lúc đầu. Hãy so với tổng sau cùng.","en":"This is only the total rice delivered today, not the starting amount. Compare it with the final total."}},
            {"vi":"98 400 kg","en":"98 400 kg","loi":{"vi":"Số gạo lúc đầu không thể nhiều hơn số gạo sau khi đã nhập thêm. Hãy kiểm tra lại chiều tăng giảm.","en":"The starting rice cannot exceed the total after receiving more. Check whether the amount grew or shrank."}}],
          {"vi":"Tổng số gạo nhập thêm cả hai buổi là 14 750 + 18 650 = 33 400 kg. Lúc đầu kho có 65 000 − 33 400 = 31 600 kg gạo.","en":"Total rice received is 14 750 + 18 650 = 33 400 kg. At first the warehouse had 65 000 − 33 400 = 31 600 kg."}),
        q("o5-add-tt4", "m3-ops-100000", 0,
          {"vi":"Nhìn bảng lượt khách hai tháng của bốn bảo tàng. Nơi nào đón tổng ít nhất 55 000 lượt khách và tháng Hai đông hơn tháng Một?","en":"Look at the table of two-month visitors at four museums. Which site had at least 55 000 total visitors and more in February than January?"},
          {"vi":"Khu 1","en":"Site 1"},
          [{"vi":"Khu 2","en":"Site 2","loi":{"vi":"Nơi này có tổng trên 55 000 lượt nhưng tháng Hai lại ít khách hơn tháng Một. Hãy so kỹ hai cột tháng.","en":"This site totals over 55 000 visitors, but February is lower than January. Compare both month columns closely."}},
            {"vi":"Khu 3","en":"Site 3","loi":{"vi":"Tháng Hai nơi này tăng so với tháng Một nhưng tổng hai tháng chưa đạt 55 000 lượt. Hãy cộng lại cả hai tháng.","en":"February grew over January here, but the two-month total is under 55 000. Add both months again."}},
            {"vi":"Khu 4","en":"Site 4","loi":{"vi":"Hai tháng ở nơi này có lượt khách bằng nhau và tổng cũng dưới 55 000 lượt. Hãy đối chiếu cả hai yêu cầu.","en":"Both months are equal here and the total is under 55 000. Check both conditions."}}],
          {"vi":"Khu 1 đón tổng 28 500 + 29 200 = 57 700 lượt và tháng Hai (29 200) đông hơn tháng Một (28 500), thoả cả hai điều kiện.","en":"Site 1 had 28 500 + 29 200 = 57 700 visitors with February (29 200) above January (28 500), meeting both rules."},
          {"loai":"bang","cot":[{"vi":"Nơi","en":"Site"},{"vi":"Tháng 1","en":"Jan"},{"vi":"Tháng 2","en":"Feb"}],"hang":[[{"vi":"Khu 1","en":"Site 1"},{"vi":"28 500","en":"28 500"},{"vi":"29 200","en":"29 200"}],[{"vi":"Khu 2","en":"Site 2"},{"vi":"31 400","en":"31 400"},{"vi":"26 800","en":"26 800"}],[{"vi":"Khu 3","en":"Site 3"},{"vi":"24 600","en":"24 600"},{"vi":"27 500","en":"27 500"}],[{"vi":"Khu 4","en":"Site 4"},{"vi":"26 000","en":"26 000"},{"vi":"26 000","en":"26 000"}]],"alt":{"vi":"Bảng lượt khách bốn bảo tàng: Khu 1 là 28 500 và 29 200; Khu 2 là 31 400 và 26 800; Khu 3 là 24 600 và 27 500; Khu 4 là 26 000 và 26 000.","en":"Visitor table for four museums: Site 1 28 500 and 29 200; Site 2 31 400 and 26 800; Site 3 24 600 and 27 500; Site 4 26 000 and 26 000."}}),
        q("o5-sub-tt3", "m3-ops-100000", 3,
          {"vi":"Xe máy của bác Tư cần thay dầu khi đồng hồ chỉ 30 000 km. Xem bảng. Hết tháng này, còn bao nhiêu ki-lô-mét nữa mới tới lúc thay dầu?","en":"Mr. Tu must change the oil when his motorbike shows 30 000 km. Look at the table. After this month, how many km are left before the oil change?"},
          {"vi":"870 km","en":"870 km"},
          [{"vi":"2 520 km","en":"2 520 km","loi":{"vi":"Số này tính từ lúc nào? Đề hỏi quãng đường còn lại sau khi đi hết tháng này.","en":"From what moment is this counted? The question asks about the end of this month."}},
            {"vi":"4 170 km","en":"4 170 km","loi":{"vi":"Xe đi thêm thì quãng đường còn lại tăng lên hay giảm đi? Hãy vẽ một đoạn thẳng để xem.","en":"When the motorbike goes further, does the distance left grow or shrink? Draw a line to see."}},
            {"vi":"1 870 km","en":"1 870 km","loi":{"vi":"Hãy cộng số này với cả hai số trong bảng, xem có đúng 30 000 km không.","en":"Add this to both numbers in the table. Do you get exactly 30 000 km?"}}],
          {"vi":"Hết tháng, đồng hồ chỉ 27 480 + 1 650 = 29 130 km. Còn 30 000 − 29 130 = 870 km.","en":"At the end of the month it shows 27 480 + 1 650 = 29 130 km. That leaves 30 000 − 29 130 = 870 km."},
          {"loai":"bang","cot":[{"vi":"Quãng đường","en":"Distance"},{"vi":"Số đo","en":"Amount"}],"hang":[[{"vi":"Đồng hồ chỉ","en":"Shows now"},{"vi":"27 480 km","en":"27 480 km"}],[{"vi":"Đi tháng này","en":"This month"},{"vi":"1 650 km","en":"1 650 km"}]],"alt":{"vi":"Bảng: đồng hồ đang chỉ 27 480 km, tháng này đi thêm 1 650 km.","en":"Table: it shows 27 480 km now, and it goes 1 650 km more this month."}}),
        q("o5-sub-tt4", "m3-ops-100000", 1,
          {"vi":"Xưởng có 70 000 quyển vở, đợt một xuất 23 400 quyển và đợt hai xuất 18 600 quyển. Bạn Vy tính số vở còn lại như hình. Bạn Vy sai ở đâu?","en":"A factory had 70 000 notebooks and shipped 23 400 then 18 600. Vy found the remaining notebooks as shown. Where is Vy wrong?"},
          {"vi":"Quên nhớ 1 sang hàng chục nghìn khi trừ","en":"Forgot to carry 1 to ten-thousands when subtracting"},
          [{"vi":"Cộng nhầm tổng số vở đã xuất ở hai đợt","en":"Miscalculated the total notebooks shipped in both batches","loi":{"vi":"Tổng số vở xuất hai đợt Vy cộng đã đúng 42 000 quyển. Hãy kiểm tra lại phép tính tìm phần còn lại.","en":"Vy added the two shipped batches correctly as 42 000. Recheck the calculation for the remainder."}},
            {"vi":"Phải cộng 70 000 với 42 000 thay vì trừ","en":"Should add 70 000 and 42 000 instead of subtracting","loi":{"vi":"Xuất vở đi thì số vở trong xưởng phải giảm xuống. Hãy thử kiểm tra lại phép trừ bằng phép cộng ngược.","en":"Shipping notebooks out reduces stock. Check the subtraction by adding back."}},
            {"vi":"Bạn Vy tính đúng, xưởng còn lại 38 000 quyển","en":"Vy is right, 38 000 notebooks remain in stock","loi":{"vi":"Hãy thử cộng 38 000 với 42 000 xem có đúng bằng 70 000 quyển lúc đầu không.","en":"Try adding 38 000 and 42 000 to see if they equal the original 70 000 notebooks."}}],
          {"vi":"Tổng hai đợt xuất là 42 000 quyển. Khi trừ 70 000 − 42 000, lấy 10 − 2 = 8 nhớ 1 sang 4 thành 5, 7 − 5 = 2, còn 28 000 quyển. Vy quên nhớ 1.","en":"Total shipped is 42 000. For 70 000 − 42 000, 10 − 2 = 8 with carry 1 to 4 making 5, and 7 − 5 = 2, giving 28 000. Vy missed the carry."},
          {"loai":"day","o":[{"vi":"23 400 + 18 600","en":"23 400 + 18 600"},{"vi":"Tổng xuất: 42 000","en":"Shipped: 42 000"},{"vi":"70 000 − 42 000","en":"70 000 − 42 000"},{"vi":"Còn lại: 38 000","en":"Left: 38 000"}],"alt":{"vi":"Chuỗi 4 ô bài làm của Vy: 23 400 + 18 600; Tổng xuất 42 000; 70 000 − 42 000; Còn lại 38 000.","en":"Four-box flow of Vy's work: 23 400 + 18 600; Shipped 42 000; 70 000 − 42 000; Left 38 000."}}),
        q("o5-story-tt3", "m3-ops-100000", 1,
          {"vi":"Thư viện Sông Xanh có 23 400 cuốn sách, ít hơn thư viện Đồi Gió 5 200 cuốn (giả sử). Cả hai thư viện có bao nhiêu cuốn?","en":"Green River Library has 23 400 books, 5 200 fewer than Windy Hill Library (made-up numbers). How many books do both have?"},
          {"vi":"52 000 cuốn","en":"52 000 books"},
          [{"vi":"28 600 cuốn","en":"28 600 books","loi":{"vi":"Số này là sách của mấy thư viện? Con đọc lại câu hỏi ở cuối đề.","en":"How many libraries does this count? Read the last question again."}},
            {"vi":"41 600 cuốn","en":"41 600 books","loi":{"vi":"Thư viện nào có nhiều sách hơn? Hãy vẽ hai thanh cho hai thư viện rồi thử lại.","en":"Which library has more books? Draw two bars for the libraries and try again."}},
            {"vi":"46 800 cuốn","en":"46 800 books","loi":{"vi":"Hai thư viện có số sách bằng nhau không? Hãy đọc lại chỗ so sánh trong đề.","en":"Do both libraries have the same number of books? Read the comparison again."}}],
          {"vi":"Đồi Gió nhiều sách hơn: 23 400 + 5 200 = 28 600 cuốn. Cả hai có 23 400 + 28 600 = 52 000 cuốn.","en":"Windy Hill has more: 23 400 + 5 200 = 28 600. Together they have 23 400 + 28 600 = 52 000 books."}),
        q("o5-story-tt4", "m3-ops-100000", 3,
          {"vi":"Nhìn bảng trồng cây xanh của bốn xã. Xã nào còn thiếu không quá 5 000 cây để đạt kế hoạch và đã trồng trên 30 000 cây?","en":"Look at the tree-planting table for four communes. Which commune needs at most 5 000 more trees to meet its target and has already planted over 30 000?"},
          {"vi":"Xã A","en":"Commune A"},
          [{"vi":"Xã B","en":"Commune B","loi":{"vi":"Xã này đã trồng trên 30 000 cây nhưng số cây còn thiếu vượt quá 5 000 cây. Hãy tính lại phần còn thiếu.","en":"This commune planted over 30 000 trees, but it still needs more than 5 000. Recalculate the gap."}},
            {"vi":"Xã C","en":"Commune C","loi":{"vi":"Phần còn thiếu của xã này dưới 5 000 cây nhưng số cây đã trồng chưa vượt 30 000 cây. Hãy xem lại cột Đã trồng.","en":"The gap here is under 5 000 trees, but trees planted have not passed 30 000. Recheck the Planted column."}},
            {"vi":"Xã D","en":"Commune D","loi":{"vi":"Xã này chưa đạt cả số cây đã trồng lẫn phần còn thiếu. Hãy đối chiếu kỹ từng điều kiện với bảng.","en":"This commune misses both the planted count and the remaining gap. Check both rules against the table."}}],
          {"vi":"Xã A đã trồng 31 500 cây (trên 30 000) và còn thiếu 35 000 − 31 500 = 3 500 cây (không quá 5 000), đạt cả hai điều kiện.","en":"Commune A planted 31 500 trees (over 30 000) and needs 35 000 − 31 500 = 3 500 more (at most 5 000), meeting both rules."},
          {"loai":"bang","cot":[{"vi":"Xã","en":"Site"},{"vi":"Mục tiêu","en":"Target"},{"vi":"Đã trồng","en":"Planted"}],"hang":[[{"vi":"Xã A","en":"Site A"},{"vi":"35 000","en":"35 000"},{"vi":"31 500","en":"31 500"}],[{"vi":"Xã B","en":"Site B"},{"vi":"40 000","en":"40 000"},{"vi":"33 000","en":"33 000"}],[{"vi":"Xã C","en":"Site C"},{"vi":"32 000","en":"32 000"},{"vi":"29 500","en":"29 500"}],[{"vi":"Xã D","en":"Site D"},{"vi":"36 000","en":"36 000"},{"vi":"28 000","en":"28 000"}]],"alt":{"vi":"Bảng trồng cây bốn xã: A mục tiêu 35 000 đã trồng 31 500; B là 40 000 và 33 000; C là 32 000 và 29 500; D là 36 000 và 28 000.","en":"Tree-planting table: A target 35 000 planted 31 500; B 40 000 and 33 000; C 32 000 and 29 500; D 36 000 and 28 000."}}),
        q("m5-mul-tt3", "m3-muldiv-100000", 0,
          {"vi":"Khu nhà cần 80 000 lít nước cho một tuần. Đã có 6 bồn đầy, mỗi bồn 12 500 lít. Còn thiếu bao nhiêu lít?","en":"A housing block needs 80 000 litres of water for a week. It has 6 full tanks of 12 500 litres each. How many litres are still missing?"},
          {"vi":"5 000 lít","en":"5 000 litres"},
          [{"vi":"75 000 lít","en":"75 000 litres","loi":{"vi":"Số này là nước đã có hay nước còn thiếu? Con đọc lại câu hỏi ở cuối đề.","en":"Is this the water they have or the water still missing? Read the last question again."}},
            {"vi":"67 500 lít","en":"67 500 litres","loi":{"vi":"Số này đã tính đủ các bồn chưa? Hãy đếm lại số bồn trong đề.","en":"Are all the tanks counted? Check the number of tanks again."}},
            {"vi":"8 000 lít","en":"8 000 litres","loi":{"vi":"Hãy cộng số này với nước trong 6 bồn, xem có đủ 80 000 lít không.","en":"Add this to the water in the 6 tanks. Do you get 80 000 litres?"}}],
          {"vi":"Sáu bồn chứa 12 500 × 6 = 75 000 lít. Còn thiếu 80 000 − 75 000 = 5 000 lít.","en":"Six tanks hold 12 500 × 6 = 75 000 litres. 80 000 − 75 000 = 5 000 litres are missing."}),
        q("m5-mul-tt4", "m3-muldiv-100000", 2,
          {"vi":"Nhìn bảng năng suất bốn dây chuyền đóng gói bánh. Dây chuyền nào làm được ít nhất 60 000 gói bánh và chạy không quá 4 ngày?","en":"Look at the output table for four biscuit packing lines. Which line produces at least 60 000 packs while running at most 4 days?"},
          {"vi":"Dây 1","en":"Line 1"},
          [{"vi":"Dây 2","en":"Line 2","loi":{"vi":"Dây này chạy không quá 4 ngày nhưng tổng số gói làm được chưa đủ 60 000 gói. Hãy tính lại tổng sản lượng.","en":"This line runs at most 4 days, but total output is under 60 000 packs. Recalculate its total output."}},
            {"vi":"Dây 3","en":"Line 3","loi":{"vi":"Dây này làm được hơn 60 000 gói nhưng số ngày chạy vượt quá 4 ngày. Hãy kiểm tra lại cả hai điều kiện.","en":"This line exceeds 60 000 packs, but it runs for more than 4 days. Check both requirements."}},
            {"vi":"Dây 4","en":"Line 4","loi":{"vi":"Năng suất mỗi ngày rất cao nhưng vì chạy ít ngày nên tổng vẫn dưới 60 000 gói. Hãy nhân năng suất với số ngày.","en":"Daily output is high, yet running fewer days leaves the total under 60 000 packs. Multiply daily output by days."}}],
          {"vi":"Dây 1 chạy 4 ngày và làm được 16 500 × 4 = 66 000 gói, thoả cả hai điều kiện. Dây 2 và 4 dưới 60 000 gói, dây 3 chạy quá 4 ngày.","en":"Line 1 runs 4 days and makes 16 500 × 4 = 66 000 packs, meeting both rules. Lines 2 and 4 are under 60 000; Line 3 runs 5 days."},
          {"loai":"bang","cot":[{"vi":"Dây","en":"Line"},{"vi":"1 ngày","en":"Per day"},{"vi":"Số ngày","en":"Days"}],"hang":[[{"vi":"Dây 1","en":"Line 1"},{"vi":"16 500","en":"16 500"},{"vi":"4","en":"4"}],[{"vi":"Dây 2","en":"Line 2"},{"vi":"14 000","en":"14 000"},{"vi":"4","en":"4"}],[{"vi":"Dây 3","en":"Line 3"},{"vi":"13 500","en":"13 500"},{"vi":"5","en":"5"}],[{"vi":"Dây 4","en":"Line 4"},{"vi":"18 000","en":"18 000"},{"vi":"3","en":"3"}]],"alt":{"vi":"Bảng bốn dây chuyền: Dây 1 làm 16 500 gói trong 4 ngày; Dây 2 làm 14 000 trong 4 ngày; Dây 3 làm 13 500 trong 5 ngày; Dây 4 làm 18 000 trong 3 ngày.","en":"Table of four lines: Line 1 16 500/day for 4 days; Line 2 14 000 for 4 days; Line 3 13 500 for 5 days; Line 4 18 000 for 3 days."}}),
        q("m5-div-tt3", "m3-muldiv-100000", 2,
          {"vi":"Nhà máy chia đều toàn bộ chai nước suối lên 6 xe tải, mỗi xe chở 12 045 chai và còn thừa 4 chai lẻ ở kho. Nhà máy có tất cả bao nhiêu chai nước suối?","en":"A plant loads bottled water evenly onto 6 trucks with 12 045 bottles each, leaving 4 loose bottles in storage. How many bottles are there in total?"},
          {"vi":"72 274 chai","en":"72 274 bottles"},
          [{"vi":"72 270 chai","en":"72 270 bottles","loi":{"vi":"Đây mới là số chai trên 6 xe tải, quên tính 4 chai lẻ còn thừa ở kho. Hãy thử chia lại cho 6 để kiểm tra số dư.","en":"This is only the bottles on 6 trucks, leaving out the 4 loose bottles. Divide back by 6 to check the remainder."}},
            {"vi":"72 266 chai","en":"72 266 bottles","loi":{"vi":"Phần chai lẻ còn thừa là một phần của tổng số chai ban đầu nên không thể bớt đi. Hãy thử chia ngược lại cho 6.","en":"The leftover bottles are part of the original total and cannot be removed. Divide back by 6 to check."}},
            {"vi":"72 244 chai","en":"72 244 bottles","loi":{"vi":"Phép nhân tìm số chai trên 6 xe bị quên cộng số nhớ ở hàng chục. Hãy nhân lại từng chữ số từ phải sang trái.","en":"The carry in the tens place was missed when multiplying for 6 trucks. Redo the multiplication from right to left."}}],
          {"vi":"Số chai trên 6 xe là 12 045 × 6 = 72 270 chai. Cộng thêm 4 chai lẻ, nhà máy có tất cả 72 270 + 4 = 72 274 chai.","en":"Bottles on 6 trucks: 12 045 × 6 = 72 270. Adding the 4 loose bottles gives 72 270 + 4 = 72 274 bottles."}),
        q("m5-div-tt4", "m3-muldiv-100000", 0,
          {"vi":"Kho có 48 240 hộp sữa chia đều vào 6 thùng lớn, rồi xuất đi 2 thùng. Bạn Đức tính số hộp đã xuất theo sơ đồ như hình. Bạn Đức sai ở đâu?","en":"A warehouse packs 48 240 milk boxes evenly into 6 crates and ships 2 crates. Duc finds the shipped boxes as shown. Where is Duc wrong?"},
          {"vi":"Quên viết chữ số 0 vào thương khi chia","en":"Forgot to write 0 in the quotient when dividing"},
          [{"vi":"Phải nhân với 6 rồi mới chia cho 2 thùng","en":"Should multiply by 6 first and then divide by 2","loi":{"vi":"Thứ tự tìm một thùng trước rồi tìm hai thùng là hợp lí. Hãy ước lượng xem 48 000 chia 6 khoảng bao nhiêu.","en":"Finding one crate first then two crates makes sense. Estimate what 48 000 divided by 6 should be."}},
            {"vi":"Nhân nhầm 840 với 2 ở lượt tính hai thùng","en":"Miscalculated 840 times 2 for the two crates","loi":{"vi":"Phép nhân 840 × 2 bằng 1 680 không sai. Hãy thử nhân ngược số hộp một thùng của Đức với 6.","en":"840 × 2 equals 1 680 correctly. Try multiplying Duc's one-crate count back by 6."}},
            {"vi":"Bạn Đức làm đúng, đã xuất đúng 1 680 hộp sữa","en":"Duc is right, exactly 1 680 milk boxes were shipped","loi":{"vi":"Hãy nhẩm nhanh 48 nghìn chia 6 được 8 nghìn, rồi so với số hộp mỗi thùng Đức tính ra.","en":"Estimate 48 thousand divided by 6 equals 8 thousand, then compare with Duc's one-crate figure."}}],
          {"vi":"Khi chia 48 240 : 6, hạ 2 bé hơn 6 phải viết 0 vào thương, nên mỗi thùng có 8 040 hộp và 2 thùng có 16 080 hộp. Đức quên số 0.","en":"In 48 240 ÷ 6, bringing down 2 (less than 6) requires writing 0, giving 8 040 per crate and 16 080 for 2 crates. Duc omitted the 0."},
          {"loai":"day","o":[{"vi":"48 240 : 6","en":"48 240 ÷ 6"},{"vi":"Mỗi thùng: 840 hộp","en":"Each crate: 840"},{"vi":"840 × 2","en":"840 × 2"},{"vi":"Đã xuất: 1 680 hộp","en":"Shipped: 1 680"}],"alt":{"vi":"Chuỗi 4 ô bài làm của Đức: 48 240 : 6; Mỗi thùng 840 hộp; 840 × 2; Đã xuất 1 680 hộp.","en":"Four-box flow of Duc's work: 48 240 ÷ 6; Each crate 840; 840 × 2; Shipped 1 680."}}),
        q("m5-story-tt3", "m3-muldiv-100000", 3,
          {"vi":"Mỗi ngày nhà máy in được 12 400 cuốn lịch. Sau 6 ngày in và giao bớt một phần cho các đại lí, trong kho còn lại 19 400 cuốn. Nhà máy đã giao bao nhiêu cuốn lịch?","en":"A print shop makes 12 400 calendars daily. After 6 days of printing and delivering some to dealers, 19 400 remain in stock. How many were delivered?"},
          {"vi":"55 000 cuốn","en":"55 000 calendars"},
          [{"vi":"93 800 cuốn","en":"93 800 calendars","loi":{"vi":"Số lịch đã giao không thể nhiều hơn tổng số lịch in trong 6 ngày. Hãy kiểm tra lại cách tìm phần đã giao.","en":"Delivered calendars cannot exceed the 6-day total printed. Recheck how to find the delivered portion."}},
            {"vi":"74 400 cuốn","en":"74 400 calendars","loi":{"vi":"Đây là tổng số lịch in được cả 6 ngày, chưa bỏ phần vẫn còn lại trong kho. Hãy tách riêng phần đã giao.","en":"This is the entire 6-day print run, not just the delivered portion. Separate out what remains in stock."}},
            {"vi":"54 000 cuốn","en":"54 000 calendars","loi":{"vi":"Hãy thử cộng số lịch đã giao này với 19 400 cuốn còn lại xem có khớp tổng số lịch 6 ngày không.","en":"Add this delivered count to the 19 400 remaining to see if it matches the 6-day total."}}],
          {"vi":"Tổng số lịch in trong 6 ngày là 12 400 × 6 = 74 400 cuốn. Số lịch đã giao là 74 400 − 19 400 = 55 000 cuốn.","en":"Calendars printed in 6 days: 12 400 × 6 = 74 400. Delivered: 74 400 − 19 400 = 55 000 calendars."}),
        q("m5-story-tt4", "m3-muldiv-100000", 1,
          {"vi":"Bếp trường mua muối, mỗi túi nặng 2 000 g. Cần ít nhất 10 000 g muối và chi không quá 85 000 đồng. Nhìn bảng, bếp chọn gói nào?","en":"A school kitchen buys salt in 2 000 g bags. It needs at least 10 000 g and can spend at most 85 000 dong. Look at the table. Which deal?"},
          {"vi":"Gói B","en":"Deal B"},
          [{"vi":"Gói A","en":"Deal A","loi":{"vi":"Gói này có giá dưới 85 000 đồng nhưng khối lượng muối chưa đủ 10 000 g. Hãy tính lại tổng khối lượng muối.","en":"This deal stays under 85 000 dong, but the salt weight is under 10 000 g. Recalculate the total weight."}},
            {"vi":"Gói C","en":"Deal C","loi":{"vi":"Gói này đủ khối lượng muối nhưng tổng số tiền vượt quá 85 000 đồng. Hãy nhân giá một túi với số túi.","en":"This deal has enough salt, but the total cost exceeds 85 000 dong. Multiply bag price by bag count."}},
            {"vi":"Gói D","en":"Deal D","loi":{"vi":"Gói này nhiều muối nhất nhưng tổng tiền đã vượt 85 000 đồng. Hãy kiểm tra lại cả hai điều kiện.","en":"This deal has the most salt, but the total cost exceeds 85 000 dong. Check both requirements."}}],
          {"vi":"Gói B có 5 × 2 000 = 10 000 g muối và giá 5 × 16 000 = 80 000 đồng, thoả cả hai điều kiện. Gói A thiếu muối, gói C và D đều quá 85 000 đồng.","en":"Deal B gives 5 × 2 000 = 10 000 g for 5 × 16 000 = 80 000 dong, meeting both rules. Deal A is short on weight; C and D exceed 85 000 dong."},
          {"loai":"bang","cot":[{"vi":"Gói","en":"Deal"},{"vi":"Số túi","en":"Bags"},{"vi":"Giá 1 túi","en":"Price/bag"}],"hang":[[{"vi":"Gói A","en":"Deal A"},{"vi":"4","en":"4"},{"vi":"18 000 đ","en":"18 000 d"}],[{"vi":"Gói B","en":"Deal B"},{"vi":"5","en":"5"},{"vi":"16 000 đ","en":"16 000 d"}],[{"vi":"Gói C","en":"Deal C"},{"vi":"5","en":"5"},{"vi":"19 000 đ","en":"19 000 d"}],[{"vi":"Gói D","en":"Deal D"},{"vi":"6","en":"6"},{"vi":"15 000 đ","en":"15 000 d"}]],"alt":{"vi":"Bảng bốn gói muối: Gói A 4 túi giá 18 000 đ; Gói B 5 túi giá 16 000 đ; Gói C 5 túi giá 19 000 đ; Gói D 6 túi giá 15 000 đ.","en":"Table of four salt deals: A 4 bags at 18 000 d; B 5 at 16 000 d; C 5 at 19 000 d; D 6 at 15 000 d."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan3: KL.toan3HaiBuoc1Drills };
})(typeof window === 'undefined' ? globalThis : window);

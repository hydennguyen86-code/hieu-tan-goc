/* Bộ luyện Toán 3 hai bước, phần 2: 27 kĩ năng, mỗi kĩ năng 2 câu (nghĩ ngược; chọn phương án hợp điều kiện hoặc tìm chỗ sai).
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

  KL.toan3HaiBuoc2Drills = [
    {
      id: "toan3-hb-doc-so-lam-tron", title: {"vi":"Toán 3 · Hai bước: đọc, so sánh và làm tròn số","en":"Maths 3 · Two steps: reading, comparing and rounding"}, goal: GOAL,
      levels: [
        lv("n4-read", "Đọc, viết số có bốn chữ số", "Reading and writing four-digit numbers"),
        lv("n4-compare", "So sánh số có bốn chữ số", "Comparing four-digit numbers"),
        lv("n4-round", "Làm tròn đến hàng chục, hàng trăm", "Rounding to tens and hundreds"),
        lv("n5-read", "Đọc, viết số có năm chữ số", "Reading and writing five-digit numbers"),
        lv("n5-compare", "So sánh số có năm chữ số", "Comparing five-digit numbers"),
        lv("n5-round", "Làm tròn đến hàng nghìn, chục nghìn", "Rounding to thousands and ten thousands")
      ],
      questions: [
        q("n4-read-tt3", "m3-numbers-10000", 1,
          {"vi":"Một mã số tủ đồ có bốn chữ số đọc là \"bảy nghìn không trăm linh tám\". Nếu đổi chỗ chữ số hàng nghìn và chữ số hàng đơn vị của mã số đó thì được số mới nào?","en":"A four-digit locker code reads \"seven thousand and eight\". If you swap its thousands digit and ones digit, what new number do you get?"},
          {"vi":"8 007","en":"8 007"},
          [{"vi":"8 070","en":"8 070","loi":{"vi":"Chữ số 7 ở hàng nghìn khi đổi xuống hàng đơn vị phải đứng cuối cùng, không đứng ở hàng chục. Hãy viết số ban đầu trước.","en":"The thousands digit 7 moves to the ones place on the right, not the tens place. Write the starting number first."}},
            {"vi":"7 080","en":"7 080","loi":{"vi":"Số này chưa đổi chữ số hàng nghìn, mà chỉ đưa chữ số 8 lên hàng chục. Hãy xác định đúng hai hàng cần đổi chỗ.","en":"This did not swap the thousands digit; it only moved 8 to the tens place. Check which two places swap."}},
            {"vi":"807","en":"807","loi":{"vi":"Số có bốn chữ số vẫn phải giữ đủ hai chữ số 0 ở hàng trăm và hàng chục khi đổi chỗ. Hãy đếm lại số chữ số.","en":"A four-digit number must keep both zeros in the hundreds and tens places. Recount the digits."}}],
          {"vi":"Số \"bảy nghìn không trăm linh tám\" viết là 7 008. Đổi chỗ chữ số 7 (hàng nghìn) và 8 (hàng đơn vị) được số mới là 8 007.","en":"\"Seven thousand and eight\" is 7 008. Swapping 7 (thousands) and 8 (ones) gives 8 007."}),
        q("n4-read-tt4", "m3-numbers-10000", 3,
          {"vi":"Cô giáo đọc số \"chín nghìn không trăm năm mươi tư\". Bạn Huy viết số theo sơ đồ như hình. Bạn Huy sai ở đâu?","en":"The teacher reads \"nine thousand and fifty-four\". Huy writes the number using the steps shown. Where is Huy wrong?"},
          {"vi":"Quên ghi chữ số 0 giữ chỗ ở hàng trăm","en":"Forgot to write 0 as a placeholder in the hundreds place"},
          [{"vi":"Tách sai 5 chục vì phải bằng 500","en":"Split 5 tens wrongly since it should be 500","loi":{"vi":"Năm mươi là 5 chục, bằng 50. Hãy đọc to số Huy viết xem có giống lời cô đọc không.","en":"Fifty is 5 tens, which is 50. Read Huy’s number aloud. Does it match what the teacher said?"}},
            {"vi":"Chữ số 4 phải đặt ở hàng chục thành 9 045","en":"The digit 4 belongs in the tens place to make 9 045","loi":{"vi":"\"Năm mươi tư\" có 5 chục và 4 đơn vị. Hãy đọc to số Huy viết xem có giống lời cô đọc không.","en":"\"Fifty-four\" has 5 tens and 4 ones. Read Huy’s number aloud. Does it match what the teacher said?"}},
            {"vi":"Bạn Huy viết đúng vì hàng trăm là 0 không cần ghi","en":"Huy is right because a zero in hundreds can be skipped","loi":{"vi":"Hãy đọc to số Huy viết xem có giống lời cô đọc không.","en":"Read Huy’s number aloud. Does it match what the teacher said?"}}],
          {"vi":"Số có hàng nghìn gồm 4 chữ số. Hàng trăm trống phải ghi chữ số 0 giữ chỗ, nên viết đúng là 9 054 chứ không phải 954.","en":"A thousands number needs 4 digits. The empty hundreds place needs 0, so it is 9 054, not 954."},
          {"loai":"day","o":[{"vi":"9 nghìn = 9 000","en":"9 thousands = 9 000"},{"vi":"5 chục = 50","en":"5 tens = 50"},{"vi":"4 đơn vị = 4","en":"4 ones = 4"},{"vi":"Viết là 954","en":"Write 954"}],"alt":{"vi":"Chuỗi 4 ô bài làm của Huy: 9 nghìn = 9 000; 5 chục = 50; 4 đơn vị = 4; Viết là 954.","en":"Four-box flow of Huy's work: 9 thousands = 9 000; 5 tens = 50; 4 ones = 4; Write 954."}}),
        q("n4-compare-tt3", "m3-numbers-10000", 0,
          {"vi":"Bảng ghi độ dài ba con đường đi bộ (giả sử), trong đó chữ số hàng trăm của Đường B bị che. Biết Đường B dài hơn Đường A nhưng ngắn hơn Đường C. Chữ số bị che là mấy?","en":"The table shows three walking paths, with the hundreds digit of Path B hidden. Path B is longer than Path A but shorter than Path C. What is the hidden digit?"},
          {"vi":"7","en":"7"},
          [{"vi":"6","en":"6","loi":{"vi":"Nếu điền chữ số 6 thì được 3 650 m, hãy so hàng chục của 3 650 với 3 680 xem có lớn hơn Đường A không.","en":"Putting 6 gives 3 650 m; compare the tens digit with 3 680 to see if it is longer than Path A."}},
            {"vi":"8","en":"8","loi":{"vi":"Nếu điền chữ số 8 thì được 3 850 m, hãy so với 3 810 m xem có ngắn hơn Đường C không.","en":"Putting 8 gives 3 850 m; compare it with 3 810 m to see if it is shorter than Path C."}},
            {"vi":"5","en":"5","loi":{"vi":"Nếu điền chữ số 5 thì hàng trăm 5 bé hơn 6, nên Đường B lại ngắn hơn cả Đường A. Hãy thử từng chữ số rồi so.","en":"Putting 5 makes the hundreds digit smaller than 6, so Path B is shorter than Path A. Test each digit."}}],
          {"vi":"Thử lần lượt: 3 650 bé hơn 3 680 (loại), 3 850 lớn hơn 3 810 (loại). Chỉ có 3 750 nằm giữa 3 680 và 3 810, nên chữ số bị che là 7.","en":"Testing digits: 3 650 is under 3 680 and 3 850 is over 3 810. Only 3 750 lies between 3 680 and 3 810, so the digit is 7."},
          {"loai":"bang","cot":[{"vi":"Đường","en":"Path"},{"vi":"Độ dài","en":"Length"}],"hang":[[{"vi":"Đường A","en":"Path A"},"3 680 m"],[{"vi":"Đường B","en":"Path B"},"3 ?50 m"],[{"vi":"Đường C","en":"Path C"},"3 810 m"]],"alt":{"vi":"Bảng độ dài ba con đường: Đường A 3 680 m; Đường B 3 ?50 m; Đường C 3 810 m.","en":"Table of three path lengths: Path A 3 680 m; Path B 3 ?50 m; Path C 3 810 m."}}),
        q("n4-compare-tt4", "m3-numbers-10000", 2,
          {"vi":"Ở bưu điện, cần tìm bưu kiện có mã số lớn hơn 4 560 nhưng bé hơn 4 650. Nhìn bảng bốn bưu kiện, cần chọn gói nào?","en":"At the post office, a parcel must have a code greater than 4 560 and less than 4 650. Looking at the four parcels, which one matches?"},
          {"vi":"Gói B","en":"Box B"},
          [{"vi":"Gói A","en":"Box A","loi":{"vi":"Cùng 4 nghìn và 5 trăm nhưng hàng chục của 4 509 là 0, bé hơn 6. Hãy so từng hàng từ trái sang phải.","en":"Both have 4 thousands and 5 hundreds, but 4 509 has 0 tens, less than 6. Compare place by place from the left."}},
            {"vi":"Gói C","en":"Box C","loi":{"vi":"Số 4 659 lớn hơn 4 560 nhưng lại vượt quá 4 650 ở hàng đơn vị. Hãy đối chiếu cả hai giới hạn.","en":"4 659 is over 4 560, but it exceeds 4 650 in the ones place. Check both bounds."}},
            {"vi":"Gói D","en":"Box D","loi":{"vi":"Số 4 559 có chữ số 9 ở cuối nhưng hàng chục chỉ là 5, bé hơn 6 của 4 560. Hãy so từ hàng lớn đến hàng nhỏ.","en":"4 559 ends in 9, yet its tens digit is 5, smaller than 6 in 4 560. Compare from the left."}}],
          {"vi":"So từ trái sang phải: 4 509 và 4 559 đều bé hơn 4 560; 4 659 lớn hơn 4 650. Chỉ Gói B (4 605) nằm giữa hai số đó.","en":"Comparing from left to right: 4 509 and 4 559 are under 4 560; 4 659 is over 4 650. Only Box B (4 605) fits."},
          {"loai":"bang","cot":[{"vi":"Bưu kiện","en":"Parcel"},{"vi":"Mã số","en":"Code"}],"hang":[[{"vi":"Gói A","en":"Box A"},"4 509"],[{"vi":"Gói B","en":"Box B"},"4 605"],[{"vi":"Gói C","en":"Box C"},"4 659"],[{"vi":"Gói D","en":"Box D"},"4 559"]],"alt":{"vi":"Bảng mã số bốn bưu kiện: Gói A 4 509; Gói B 4 605; Gói C 4 659; Gói D 4 559.","en":"Table of four parcel codes: Box A 4 509; Box B 4 605; Box C 4 659; Box D 4 559."}}),
        q("n4-round-tt3", "m3-numbers-10000", 2,
          {"vi":"Số quyển sách ở kho thư viện sau khi làm tròn đến hàng trăm là 3 600 quyển (giả sử). Số sách thật ban đầu có thể là số nào sau đây?","en":"The number of books in a library storage rounds to 3 600 to the nearest hundred. Which could be the exact number of books?"},
          {"vi":"3 564 quyển","en":"3 564 books"},
          [{"vi":"3 652 quyển","en":"3 652 books","loi":{"vi":"Số này có chữ số hàng chục là 5, nên khi làm tròn đến hàng trăm sẽ làm tròn lên 3 700. Hãy thử làm tròn từng số.","en":"This number has 5 in the tens place, so it rounds up to 3 700. Round each choice to check."}},
            {"vi":"3 548 quyển","en":"3 548 books","loi":{"vi":"Chữ số hàng chục là 4, bé hơn 5, nên số này làm tròn xuống thành 3 500. Hãy kiểm tra chữ số hàng chục.","en":"The tens digit is 4, which is under 5, so it rounds down to 3 500. Check the tens digit."}},
            {"vi":"3 691 quyển","en":"3 691 books","loi":{"vi":"Số này có hàng chục là 9 nên rất gần 3 700, không làm tròn về 3 600. Hãy nhìn chữ số hàng chục khi làm tròn hàng trăm.","en":"With 9 in the tens place, this is close to 3 700, not 3 600. Check the tens digit when rounding to hundreds."}}],
          {"vi":"Số 3 564 có chữ số hàng chục là 6 (từ 5 trở lên) nên làm tròn lên thành 3 600. Ba số kia lần lượt tròn thành 3 700, 3 500 và 3 700.","en":"3 564 has 6 in the tens place (5 or more), so it rounds up to 3 600. The others round to 3 700, 3 500, and 3 700."}),
        q("n4-round-tt4", "m3-numbers-10000", 0,
          {"vi":"Đồng hồ đo bước chân của bạn Nhi ghi 6 450 bước. Bạn Nhi nói: \"Làm tròn 6 450 đến hàng trăm được 6 400 vì nó nằm giữa.\" Bạn Nhi nói đúng hay sai?","en":"Nhi's pedometer shows 6 450 steps. Nhi says: \"Rounding 6 450 to the nearest hundred gives 6 400 because it is in the middle.\" Is Nhi right or wrong?"},
          {"vi":"Sai, hàng chục là 5 nên phải làm tròn lên 6 500","en":"Wrong, the tens digit is 5 so it rounds up to 6 500"},
          [{"vi":"Đúng, vì nằm chính giữa thì luôn làm tròn xuống","en":"Right, because a halfway number always rounds down","loi":{"vi":"Số nằm chính giữa có một quy ước riêng khi làm tròn. Hãy mở lại bài và đọc quy ước đó.","en":"A number exactly in the middle has its own rounding rule. Go back to the lesson and read it."}},
            {"vi":"Đúng, vì chữ số hàng đơn vị là 0 nên giữ nguyên hàng trăm","en":"Right, because the ones digit is 0 so the hundreds stay","loi":{"vi":"Cách này nhìn chữ số hàng đơn vị. Hãy vẽ tia số từ 6 400 đến 6 500 rồi đặt 6 450 vào.","en":"This looks at the ones digit. Draw a number line from 6 400 to 6 500 and place 6 450."}},
            {"vi":"Sai, làm tròn 6 450 đến hàng trăm phải được 6 000","en":"Wrong, rounding 6 450 to the nearest hundred gives 6 000","loi":{"vi":"6 000 là làm tròn đến hàng nghìn, còn đề hỏi làm tròn đến hàng trăm. Hãy xem 6 450 nằm giữa hai số tròn trăm nào.","en":"6 000 rounds to thousands, whereas the question asks for hundreds. Check which two hundreds 6 450 lies between."}}],
          {"vi":"Số 6 450 nằm chính giữa 6 400 và 6 500, có chữ số hàng chục là 5 nên theo quy tắc phải làm tròn lên thành 6 500.","en":"6 450 is halfway between 6 400 and 6 500 with 5 in the tens place, so it rounds up to 6 500."}),
        q("n5-read-tt3", "m3-numbers-100000", 3,
          {"vi":"Một số có năm chữ số gồm 4 chục nghìn, 7 trăm và 2 đơn vị (các hàng còn lại bằng 0). Nếu thêm 3 nghìn vào số đó thì được số mới nào?","en":"A five-digit number has 4 ten-thousands, 7 hundreds, and 2 ones (all other places are 0). Adding 3 thousands gives what new number?"},
          {"vi":"43 702","en":"43 702"},
          [{"vi":"40 732","en":"40 732","loi":{"vi":"Chữ số 3 ở đây đang đứng tại hàng chục chứ chưa phải hàng nghìn. Hãy đếm các hàng từ phải sang trái.","en":"Here 3 is in the tens place instead of the thousands place. Count the places from right to left."}},
            {"vi":"70 702","en":"70 702","loi":{"vi":"Cách này đã cộng 3 vào hàng chục nghìn thay vì hàng nghìn. Hãy kiểm tra lại vị trí của hàng nghìn.","en":"This added 3 to the ten-thousands place instead of the thousands place. Recheck the thousands position."}},
            {"vi":"43 720","en":"43 720","loi":{"vi":"Chữ số 2 là ở hàng đơn vị, không phải hàng chục. Hãy xếp lại từng chữ số vào đúng 5 hàng.","en":"The digit 2 belongs in the ones place, not the tens place. Place each digit in the right column."}}],
          {"vi":"Số ban đầu là 40 702. Thêm 3 nghìn vào hàng nghìn (0 + 3 = 3) được số mới là 43 702.","en":"The starting number is 40 702. Adding 3 thousands to the thousands place gives 43 702."}),
        q("n5-read-tt4", "m3-numbers-100000", 1,
          {"vi":"Nhìn bảng ghi giá trị của chữ số 5 trong bốn số có năm chữ số. Dòng nào trong bảng ghi sai giá trị của chữ số 5?","en":"Look at the table showing the value of the digit 5 in four five-digit numbers. Which row gives the wrong value for 5?"},
          {"vi":"Số 30 519","en":"Number 30 519"},
          [{"vi":"Số 52 104","en":"Number 52 104","loi":{"vi":"Trong 52 104, chữ số 5 đứng ở hàng chục nghìn nên có giá trị 50 000 là đúng. Hãy kiểm tra các số còn lại.","en":"In 52 104, 5 is in the ten-thousands place, so 50 000 is right. Check the other numbers."}},
            {"vi":"Số 15 480","en":"Number 15 480","loi":{"vi":"Trong 15 480, chữ số 5 đứng ở hàng nghìn nên có giá trị 5 000 là đúng. Hãy đếm hàng từ phải sang ở từng số.","en":"In 15 480, 5 is in the thousands place, so 5 000 is right. Count places from the right for each number."}},
            {"vi":"Số 84 056","en":"Number 84 056","loi":{"vi":"Trong 84 056, chữ số 5 đứng ở hàng chục nên có giá trị 50 là đúng. Hãy kiểm tra hàng của chữ số 5 ở số khác.","en":"In 84 056, 5 is in the tens place, so 50 is right. Check the place of 5 in the other numbers."}}],
          {"vi":"Trong số 30 519, chữ số 5 đứng ở hàng trăm nên có giá trị là 500, không phải 50. Ba dòng kia đều ghi đúng.","en":"In 30 519, the digit 5 is in the hundreds place, so its value is 500, not 50. The other three rows are right."},
          {"loai":"bang","cot":[{"vi":"Số","en":"Number"},{"vi":"Giá trị số 5","en":"Value of 5"}],"hang":[["52 104","50 000"],["15 480","5 000"],["30 519","50"],["84 056","50"]],"alt":{"vi":"Bảng giá trị chữ số 5: 52 104 ghi 50 000; 15 480 ghi 5 000; 30 519 ghi 50; 84 056 ghi 50.","en":"Table of value of digit 5: 52 104 is 50 000; 15 480 is 5 000; 30 519 is 50; 84 056 is 50."}}),
        q("n5-compare-tt3", "m3-numbers-100000", 1,
          {"vi":"Bạn Lan xếp số dân bốn xã từ ít đến nhiều theo sơ đồ (giả sử). Cần đổi chỗ hai số nào cho nhau thì xếp đúng?","en":"Lan puts the populations of four villages in order from smallest to largest (made-up data). Which two numbers must swap places to make it right?"},
          {"vi":"35 908 và 35 890","en":"35 908 and 35 890"},
          [{"vi":"35 098 và 35 908","en":"35 098 and 35 908","loi":{"vi":"Hãy đổi thử rồi đọc lại từ trái sang phải: số đứng đầu có còn bé nhất không?","en":"Try the swap, then read from left to right. Is the first number still the smallest?"}},
            {"vi":"35 890 và 36 005","en":"35 890 and 36 005","loi":{"vi":"Hãy so chữ số hàng nghìn của hai số này xem số nào phải đứng sau.","en":"Compare the thousands digits of these two. Which one must come later?"}},
            {"vi":"35 098 và 35 890","en":"35 098 and 35 890","loi":{"vi":"Hãy đổi thử rồi so từng cặp số đứng cạnh nhau.","en":"Try the swap, then compare each pair of neighbours."}}],
          {"vi":"35 908 và 35 890 giống nhau ở hàng nghìn. Hàng trăm: 9 lớn hơn 8, nên 35 908 phải đứng sau 35 890.","en":"35 908 and 35 890 have the same thousands. In the hundreds, 9 is more than 8, so 35 908 must come after 35 890."},
          {"loai":"day","o":[{"vi":"35 098","en":"35 098"},{"vi":"35 908","en":"35 908"},{"vi":"35 890","en":"35 890"},{"vi":"36 005","en":"36 005"}],"alt":{"vi":"Sơ đồ các bước: 35 098; 35 908; 35 890; 36 005.","en":"Steps: 35 098; 35 908; 35 890; 36 005."}}),
        q("n5-compare-tt4", "m3-numbers-100000", 3,
          {"vi":"Nhìn bảng số cây xanh trồng được của bốn huyện (giả sử). Huyện nào trồng được nhiều hơn 72 100 cây nhưng ít hơn 72 500 cây?","en":"Look at the table of trees planted in four districts. Which district planted more than 72 100 trees but fewer than 72 500 trees?"},
          {"vi":"Huyện D","en":"Area D"},
          [{"vi":"Huyện A","en":"Area A","loi":{"vi":"Số 72 095 có chữ số 9 ở hàng chục nhưng hàng trăm là 0, bé hơn 1 của 72 100. Hãy so từ trái sang phải.","en":"72 095 has 9 tens, yet its hundreds digit is 0, smaller than 1 in 72 100. Compare from the left."}},
            {"vi":"Huyện B","en":"Area B","loi":{"vi":"Số 71 980 chỉ có 1 nghìn, bé hơn 2 nghìn của 72 100. Hãy so hàng nghìn trước khi xem hàng trăm.","en":"71 980 has only 1 thousand, less than 2 thousands in 72 100. Compare thousands before hundreds."}},
            {"vi":"Huyện C","en":"Area C","loi":{"vi":"Số 72 509 lớn hơn 72 100 nhưng đã vượt quá 72 500 ở hàng đơn vị. Hãy đối chiếu cả hai mốc.","en":"72 509 is over 72 100, but it exceeds 72 500 in the ones place. Check both limits."}}],
          {"vi":"Huyện A (72 095) và Huyện B (71 980) đều bé hơn 72 100; Huyện C (72 509) lớn hơn 72 500. Chỉ Huyện D (72 190) nằm giữa hai mốc.","en":"Areas A (72 095) and B (71 980) are under 72 100; Area C (72 509) is over 72 500. Only Area D (72 190) fits."},
          {"loai":"bang","cot":[{"vi":"Huyện","en":"Area"},{"vi":"Số cây","en":"Trees"}],"hang":[[{"vi":"Huyện A","en":"Area A"},"72 095"],[{"vi":"Huyện B","en":"Area B"},"71 980"],[{"vi":"Huyện C","en":"Area C"},"72 509"],[{"vi":"Huyện D","en":"Area D"},"72 190"]],"alt":{"vi":"Bảng số cây bốn huyện: Huyện A 72 095; Huyện B 71 980; Huyện C 72 509; Huyện D 72 190.","en":"Table of trees in four areas: Area A 72 095; Area B 71 980; Area C 72 509; Area D 72 190."}}),
        q("n5-round-tt3", "m3-numbers-100000", 0,
          {"vi":"Số vé bán ra ở hội thao sau khi làm tròn đến hàng nghìn là 48 000 vé (giả sử). Số vé thật trước khi làm tròn không thể là số nào sau đây?","en":"Sports fair ticket sales round to 48 000 to the nearest thousand. Which number could NOT be the exact ticket count?"},
          {"vi":"48 510 vé","en":"48 510 tickets"},
          [{"vi":"47 520 vé","en":"47 520 tickets","loi":{"vi":"Số này có hàng trăm là 5 nên khi làm tròn đến hàng nghìn sẽ lên thành 48 000. Hãy thử làm tròn từng đáp án.","en":"This has 5 in the hundreds place, so it rounds up to 48 000. Round each option to check."}},
            {"vi":"48 490 vé","en":"48 490 tickets","loi":{"vi":"Hàng trăm là 4, bé hơn 5, nên số này làm tròn xuống thành 48 000. Hãy tìm số làm tròn ra khác 48 000.","en":"The hundreds digit is 4, under 5, so this rounds down to 48 000. Find the one that does not."}},
            {"vi":"47 810 vé","en":"47 810 tickets","loi":{"vi":"Hàng trăm là 8, từ 5 trở lên, nên 47 810 làm tròn lên đúng 48 000. Hãy kiểm tra số còn lại.","en":"The hundreds digit is 8, so 47 810 rounds up to 48 000. Check the remaining options."}}],
          {"vi":"Số 48 510 có chữ số hàng trăm là 5 nên làm tròn đến hàng nghìn được 49 000, không phải 48 000. Ba số kia đều làm tròn thành 48 000.","en":"48 510 has 5 in the hundreds place, so it rounds up to 49 000, not 48 000. The other three round to 48 000."}),
        q("n5-round-tt4", "m3-numbers-100000", 2,
          {"vi":"Hội sách đón 63 820 lượt khách (giả sử). Để làm tròn số này đến hàng chục nghìn, bạn Đức làm theo sơ đồ. Bạn Đức sai ở đâu?","en":"A book fair welcomed 63 820 visitors. To round this to the nearest ten thousand, Duc followed the flow shown. Where is Duc wrong?"},
          {"vi":"Nhìn hàng trăm thay vì nhìn chữ số hàng nghìn","en":"Looked at the hundreds digit instead of the thousands digit"},
          [{"vi":"Đọc sai chữ số hàng trăm vì hàng trăm phải là 3","en":"Misread the hundreds digit since it should be 3","loi":{"vi":"Trong 63 820, chữ số 8 ở hàng trăm. Hãy đặt 63 820 lên tia số từ 60 000 đến 70 000 xem gần số nào hơn.","en":"In 63 820, the 8 is in the hundreds place. Place 63 820 on a number line from 60 000 to 70 000. Which end is nearer?"}},
            {"vi":"Nhầm quy tắc vì chữ số 8 phải làm tròn xuống","en":"Mixed up the rule since 8 should round down","loi":{"vi":"Chữ số từ 5 trở lên thì làm tròn lên. Hãy đặt 63 820 lên tia số từ 60 000 đến 70 000 xem gần số nào hơn.","en":"A digit of 5 or more rounds up. Place 63 820 on a number line from 60 000 to 70 000. Which end is nearer?"}},
            {"vi":"Bạn Đức làm đúng, kết quả là 70 000","en":"Duc is right, the result is 70 000","loi":{"vi":"Hãy đặt 63 820 lên tia số từ 60 000 đến 70 000 xem gần số nào hơn.","en":"Place 63 820 on a number line from 60 000 to 70 000. Which end is nearer?"}}],
          {"vi":"Làm tròn đến hàng chục nghìn phải nhìn chữ số hàng nghìn. Trong 63 820, hàng nghìn là 3 (bé hơn 5) nên làm tròn xuống thành 60 000.","en":"Rounding to ten thousands checks the thousands digit. In 63 820, the thousands digit is 3 (under 5), so it rounds down to 60 000."},
          {"loai":"day","o":[{"vi":"Số: 63 820","en":"Number: 63 820"},{"vi":"Xem hàng trăm: 8","en":"Check hundreds: 8"},{"vi":"8 từ 5 trở lên","en":"8 is 5 or more"},{"vi":"Tròn thành 70 000","en":"Rounds to 70 000"}],"alt":{"vi":"Chuỗi 4 ô bài làm của Đức: Số 63 820; Xem hàng trăm: 8; 8 từ 5 trở lên; Tròn thành 70 000.","en":"Four-box flow of Duc's work: Number 63 820; Check hundreds: 8; 8 is 5 or more; Rounds to 70 000."}})
      ]
    },
    {
      id: "toan3-hb-nhan-chia-phan-so", title: {"vi":"Toán 3 · Hai bước: nhân chia và một phần mấy","en":"Maths 3 · Two steps: times, sharing and unit fractions"}, goal: GOAL,
      levels: [
        lv("md-meaning", "Ý nghĩa của phép nhân, phép chia", "What multiplying and dividing mean"),
        lv("md-rem", "Phép chia có dư", "Division with a remainder"),
        lv("fr-equal", "Một phần mấy: các phần phải bằng nhau", "Unit fractions: the parts must be equal"),
        lv("fr-compare", "So sánh một phần hai, một phần ba, một phần tư", "Comparing a half, a third and a quarter"),
        lv("fr-of", "Tìm một phần mấy của một số", "Finding a fraction of a number")
      ],
      questions: [
        q("md-meaning-tt3", "m3-mul-div", 2,
          {"vi":"Một mảng gạch lát sân xếp thành 3 hàng, mỗi hàng 8 viên như hình. Cô thợ xếp lại toàn bộ số gạch đó thành các hàng mới, mỗi hàng 6 viên. Xếp được mấy hàng mới?","en":"A patio tile array has 3 rows of 8 tiles as shown. A worker rearranges all the tiles into new rows of 6 tiles each. How many new rows are made?"},
          {"vi":"4 hàng","en":"4 rows"},
          [{"vi":"5 hàng","en":"5 rows","loi":{"vi":"Thử nhân ngược lại 5 hàng với 6 viên xem có bằng tổng số gạch trong hình không nhé.","en":"Try multiplying 5 rows by 6 tiles to see if it matches the total tiles shown."}},
            {"vi":"18 hàng","en":"18 rows","loi":{"vi":"Cách này đã trừ bớt 6 viên khỏi tổng số gạch thay vì chia đều mỗi hàng 6 viên. Hãy thử đếm theo từng nhóm 6 viên.","en":"This subtracts 6 tiles from the total instead of grouping into rows of 6. Try grouping the tiles by 6."}},
            {"vi":"3 hàng","en":"3 rows","loi":{"vi":"Khi mỗi hàng ít gạch hơn trước thì số hàng phải nhiều hơn 3. Hãy thử tính tổng số gạch rồi kiểm tra với 3 hàng 6 viên.","en":"With fewer tiles per row, there must be more than 3 rows. Check how many tiles 3 rows of 6 hold."}}],
          {"vi":"Tổng số gạch là 8 × 3 = 24 (viên). Xếp mỗi hàng 6 viên thì được 24 : 6 = 4 (hàng).","en":"Total tiles: 8 × 3 = 24. Grouping 6 tiles per row gives 24 ÷ 6 = 4 rows."},
          {"loai":"luoi","dong":["########","########","########"],"alt":{"vi":"Lưới ô vuông gồm 3 hàng, mỗi hàng 8 ô kín biểu diễn mảng gạch lát sân.","en":"Grid of 3 rows with 8 filled squares per row showing the patio tiles."}}),
        q("md-meaning-tt4", "m3-mul-div", 0,
          {"vi":"Hội trường cần xếp vừa đủ 36 ghế thành các hàng đều nhau, mỗi hàng nhiều hơn 5 ghế. Nhìn bảng bốn cách xếp, cách nào đạt cả hai yêu cầu?","en":"A hall needs to arrange exactly 36 chairs in equal rows, with more than 5 chairs per row. Looking at the four plans, which one meets both rules?"},
          {"vi":"Cách C","en":"Plan C"},
          [{"vi":"Cách A","en":"Plan A","loi":{"vi":"Cách này xếp chưa đủ 36 ghế và số ghế mỗi hàng cũng chưa lớn hơn 5. Hãy nhân số hàng với số ghế mỗi hàng.","en":"This plan does not reach 36 chairs and does not have more than 5 per row. Multiply rows by chairs per row."}},
            {"vi":"Cách B","en":"Plan B","loi":{"vi":"Cách này đủ 36 ghế nhưng số ghế mỗi hàng lại ít hơn 5. Hãy đối chiếu cả hai yêu cầu của đề.","en":"This plan gives 36 chairs, but each row has fewer than 5 chairs. Check both rules carefully."}},
            {"vi":"Cách D","en":"Plan D","loi":{"vi":"Mỗi hàng có hơn 5 ghế nhưng tổng số ghế không đúng 36. Hãy kiểm tra lại tích số hàng và số ghế.","en":"Each row has over 5 chairs, yet the total is not 36. Recheck the product of rows and chairs."}}],
          {"vi":"Cách C xếp 4 × 9 = 36 ghế và mỗi hàng có 9 ghế (nhiều hơn 5 ghế), đạt cả hai yêu cầu.","en":"Plan C gives 4 × 9 = 36 chairs with 9 chairs per row (more than 5), meeting both rules."},
          {"loai":"bang","cot":[{"vi":"Cách","en":"Plan"},{"vi":"Số hàng","en":"Rows"},{"vi":"Ghế/hàng","en":"Per row"}],"hang":[[{"vi":"Cách A","en":"Plan A"},"6","5"],[{"vi":"Cách B","en":"Plan B"},"9","4"],[{"vi":"Cách C","en":"Plan C"},"4","9"],[{"vi":"Cách D","en":"Plan D"},"5","7"]],"alt":{"vi":"Bảng bốn cách xếp ghế: Cách A 6 hàng 5 ghế; Cách B 9 hàng 4 ghế; Cách C 4 hàng 9 ghế; Cách D 5 hàng 7 ghế.","en":"Table of four seating plans: Plan A 6 rows of 5; Plan B 9 rows of 4; Plan C 4 rows of 9; Plan D 5 rows of 7."}}),
        q("md-rem-tt3", "m3-mul-div", 3,
          {"vi":"Cô giáo chia đều một khay bánh vào 5 đĩa, mỗi đĩa được 7 chiếc và còn dư 3 chiếc lẻ. Hỏi ban đầu khay có tất cả bao nhiêu chiếc bánh?","en":"A teacher puts biscuits evenly onto 5 plates, getting 7 per plate with 3 left over. How many biscuits were on the tray at first?"},
          {"vi":"38 chiếc","en":"38 biscuits"},
          [{"vi":"35 chiếc","en":"35 biscuits","loi":{"vi":"Số này mới tính phần bánh đã xếp lên 5 đĩa mà chưa gộp 3 chiếc bánh dư. Hãy thử chia lại cho 5 đĩa.","en":"This counts only the biscuits on the 5 plates without the 3 left over. Try dividing back by 5."}},
            {"vi":"32 chiếc","en":"32 biscuits","loi":{"vi":"Phần bánh lẻ còn dư vốn thuộc về khay bánh ban đầu, nên không bớt đi. Hãy thử chia 32 cho 5 xem được mấy chiếc mỗi đĩa.","en":"The leftover biscuits were part of the tray, so they are not removed. Try dividing 32 by 5 to check."}},
            {"vi":"50 chiếc","en":"50 biscuits","loi":{"vi":"3 chiếc bánh dư không nằm ở mỗi đĩa mà chỉ dư chung cả khay. Hãy thử chia 50 cho 5 để tự kiểm tra.","en":"The 3 leftover biscuits are not on every plate, just once in total. Divide 50 by 5 to check."}}],
          {"vi":"Số bánh trên 5 đĩa là 7 × 5 = 35 (chiếc). Cộng thêm 3 chiếc dư, ban đầu có 35 + 3 = 38 (chiếc).","en":"Biscuits on 5 plates: 7 × 5 = 35. Adding the 3 left over gives 35 + 3 = 38 biscuits."}),
        q("md-rem-tt4", "m3-mul-div", 1,
          {"vi":"Thư viện có 29 cuốn sách xếp vào các hộp, mỗi hộp đúng 6 cuốn. Muốn biết xếp được nhiều nhất mấy hộp đầy, bạn Hà làm theo sơ đồ. Bạn Hà sai ở đâu?","en":"A library packs 29 books into boxes of 6 books each. To find the most full boxes possible, Ha followed the flow shown. Where is Ha wrong?"},
          {"vi":"Cộng thêm 1 hộp dù 5 cuốn lẻ không đủ hộp đầy","en":"Added 1 box even though 5 extra books cannot fill a box"},
          [{"vi":"Chia sai thương vì 29 chia 6 phải được 5","en":"Got the wrong quotient since 29 ÷ 6 should be 5","loi":{"vi":"Hãy kiểm tra tích 6 × 5 xem có lớn hơn 29 không. Nếu vượt quá 29 thì thương không thể là 5.","en":"Check whether 6 × 5 exceeds 29. If it is greater than 29, the quotient cannot be 5."}},
            {"vi":"Số dư 5 là sai vì số dư phải nhỏ hơn 4","en":"Remainder 5 is wrong since remainders must be under 4","loi":{"vi":"Số dư chỉ cần bé hơn số chia là 6. Hãy vẽ các hộp rồi xếp thử 29 cuốn.","en":"A remainder only needs to be smaller than 6. Draw the boxes and pack the 29 books."}},
            {"vi":"Bạn Hà làm đúng, xếp được 5 hộp đầy","en":"Ha is right, making 5 full boxes","loi":{"vi":"Hãy tính xem 5 hộp đầy cần tất cả bao nhiêu cuốn sách rồi so với 29 cuốn.","en":"Calculate how many books 5 full boxes require and compare with 29 books."}}],
          {"vi":"Ta có 29 : 6 = 4 (dư 5). Đề hỏi số hộp đầy nên 5 cuốn lẻ chưa đủ đóng thêm hộp thứ 5; chỉ được 4 hộp đầy.","en":"29 ÷ 6 = 4 (remainder 5). Since only full boxes count, 5 leftover books do not make a fifth full box; only 4 full boxes."},
          {"loai":"day","o":[{"vi":"29 : 6 = 4 (dư 5)","en":"29 ÷ 6 = 4 (rem 5)"},{"vi":"Còn dư 5 cuốn","en":"5 books left"},{"vi":"Thêm 1 hộp nữa","en":"Add 1 more box"},{"vi":"Được 5 hộp đầy","en":"5 full boxes"}],"alt":{"vi":"Chuỗi 4 ô bài làm của Hà: 29 : 6 = 4 (dư 5); Còn dư 5 cuốn; Thêm 1 hộp nữa; Được 5 hộp đầy.","en":"Four-box flow of Ha's work: 29 ÷ 6 = 4 (rem 5); 5 books left; Add 1 more box; 5 full boxes."}}),
        q("fr-equal-tt3", "m3-fractions", 1,
          {"vi":"Mảnh vải kẻ ô đều nhau như hình đang có phần tô màu bằng 1/3 mảnh vải. Nếu cắt bỏ đi đúng 1 hàng ô trống ở dưới thì phần tô màu bằng một phần mấy mảnh vải mới?","en":"The shaded part of the gridded cloth shown is 1/3 of the cloth. If 1 empty bottom row is cut off, what fraction of the new cloth is shaded?"},
          {"vi":"1/2 mảnh vải mới","en":"1/2 of the new cloth"},
          [{"vi":"1/3 mảnh vải mới","en":"1/3 of the new cloth","loi":{"vi":"Cả mảnh vải đã ngắn bớt đi 1 hàng nên số hàng bằng nhau không còn là 3 nữa. Hãy đếm lại tổng số hàng còn lại.","en":"The cloth lost a row, so there are no longer 3 equal rows. Recount the rows left."}},
            {"vi":"1/4 mảnh vải mới","en":"1/4 of the new cloth","loi":{"vi":"4 là số ô tô màu chứ không phải số phần bằng nhau của mảnh vải mới. Hãy so số ô tô màu với số ô trống còn lại.","en":"4 is the number of shaded squares, not the number of equal parts. Compare shaded and unshaded squares left."}},
            {"vi":"1/8 mảnh vải mới","en":"1/8 of the new cloth","loi":{"vi":"Mảnh vải mới có 8 ô nhưng phần tô màu có tới 4 ô, không phải 1 ô. Hãy chia 8 ô thành các phần bằng phần tô màu.","en":"The new cloth has 8 squares, but 4 squares are shaded, not 1. Group the 8 squares by the shaded size."}}],
          {"vi":"Bỏ 1 hàng trống thì mảnh vải mới còn 2 hàng bằng nhau (8 ô), trong đó tô màu 1 hàng (4 ô). Vậy phần tô màu là 1/2 mảnh vải mới.","en":"Removing 1 empty row leaves 2 equal rows (8 squares), with 1 row (4 squares) shaded. So the shaded part is 1/2."},
          {"loai":"luoi","dong":["####","....","...."],"alt":{"vi":"Lưới 3 hàng 4 cột gồm 12 ô bằng nhau: hàng trên tô kín 4 ô, hai hàng dưới để trống 8 ô.","en":"3-by-4 grid of 12 equal squares: top row has 4 shaded squares, bottom two rows have 8 empty squares."}}),
        q("fr-equal-tt4", "m3-fractions", 3,
          {"vi":"Tấm thảm kẻ ô đều nhau như hình. Bạn Minh nói: \"Có 6 ô tô đậm nên phần tô đậm là 1/6 tấm thảm.\" Bạn Minh nói đúng hay sai?","en":"Look at the gridded mat. Minh says: \"There are 6 shaded squares, so the shaded part is 1/6 of the mat.\" Is Minh right or wrong?"},
          {"vi":"Sai, vì tấm thảm chia thành 2 phần bằng nhau nên là 1/2","en":"Wrong, because the mat splits into 2 equal parts, so it is 1/2"},
          [{"vi":"Đúng, vì đếm được đúng 6 ô vuông tô đậm","en":"Right, because there are exactly 6 shaded squares","loi":{"vi":"Số dưới gạch là số phần bằng nhau của cả hình, không phải số ô được tô. Hãy so số ô tô đậm với số ô trống.","en":"The bottom number counts equal parts of the whole, not shaded squares. Compare shaded and unshaded squares."}},
            {"vi":"Sai, phần tô đậm phải là 1/12 vì cả tấm thảm có 12 ô","en":"Wrong, the shaded part is 1/12 since the mat has 12 squares","loi":{"vi":"1/12 chỉ là một ô vuông duy nhất, còn ở đây tô tới 6 ô. Hãy xem 6 ô lặp lại mấy lần thì đủ 12 ô.","en":"1/12 is just one single square, while 6 squares are shaded here. Check how many 6-square parts make 12."}},
            {"vi":"Sai, các ô không bằng nhau nên không gọi tên được","en":"Wrong, the squares are unequal so it cannot be named","loi":{"vi":"Tất cả các ô trên lưới đều bằng nhau, phần tô đậm và phần trống đều có 6 ô bằng nhau.","en":"All squares on the grid are equal, and both the shaded and empty parts have 6 equal squares."}}],
          {"vi":"Tấm thảm có 12 ô, phần tô đậm gồm 6 ô và phần trống cũng gồm 6 ô, tạo thành 2 phần bằng nhau. Vậy phần tô đậm là 1/2 tấm thảm.","en":"The mat has 12 squares: 6 shaded and 6 empty, forming 2 equal parts. Thus the shaded part is 1/2 of the mat."},
          {"loai":"luoi","dong":["###...","###..."],"alt":{"vi":"Lưới 2 hàng 6 cột gồm 12 ô bằng nhau: nửa bên trái tô kín 6 ô, nửa bên phải để trống 6 ô.","en":"2-by-6 grid of 12 equal squares: left half has 6 shaded squares, right half has 6 empty squares."}}),
        q("fr-compare-tt3", "m3-fractions", 0,
          {"vi":"Luống rau hình chữ nhật chia thành 24 ô bằng nhau, phần tô đậm đang là 1/3 luống rau. Muốn phần tô đậm chỉ bằng 1/4 luống rau thì cần xoá bớt mấy ô tô đậm?","en":"A garden bed has 24 equal squares, with 1/3 shaded as shown. To make the shaded part equal 1/4 of the bed, how many shaded squares must be unshaded?"},
          {"vi":"2 ô","en":"2 squares"},
          [{"vi":"6 ô","en":"6 squares","loi":{"vi":"6 ô là số ô cần giữ lại cho 1/4 luống rau, chưa phải số ô xoá bớt. Hãy so với 8 ô đang tô.","en":"6 squares is how many should stay shaded for 1/4, not how many to remove. Compare with the 8 shaded squares."}},
            {"vi":"4 ô","en":"4 squares","loi":{"vi":"Nếu xoá bớt 4 ô thì chỉ còn 4 ô trong 24 ô, tức 1/6 chứ không phải 1/4. Hãy tìm 1/4 của 24 ô.","en":"Removing 4 squares leaves 4 of 24, which is 1/6, not 1/4. Find 1/4 of 24 squares."}},
            {"vi":"3 ô","en":"3 squares","loi":{"vi":"Nếu xoá 3 ô thì còn 5 ô, không chia đều 24 ô thành 4 phần bằng nhau. Hãy tìm 1/4 của 24 ô trước.","en":"Removing 3 squares leaves 5, which does not split 24 into 4 equal parts. Find 1/4 of 24 first."}}],
          {"vi":"Phần 1/3 của 24 ô là 24 : 3 = 8 ô. Phần 1/4 của 24 ô là 24 : 4 = 6 ô. Vậy cần xoá bớt 8 − 6 = 2 ô.","en":"1/3 of 24 is 24 ÷ 3 = 8 squares. 1/4 of 24 is 24 ÷ 4 = 6 squares. So 8 − 6 = 2 squares must be removed."},
          {"loai":"luoi","dong":["########","........","........"],"alt":{"vi":"Lưới 3 hàng 8 cột gồm 24 ô bằng nhau, có hàng trên gồm 8 ô được tô kín.","en":"3-by-8 grid of 24 equal squares with the top row of 8 squares shaded."}}),
        q("fr-compare-tt4", "m3-fractions", 2,
          {"vi":"Ba tổ cùng cắt dây từ ba cuộn dây dài bằng nhau, mỗi cuộn 24 m, theo bảng sau. Phần dây dài nhất hơn phần dây ngắn nhất bao nhiêu mét?","en":"Three teams each cut wire from identical 24 m rolls as shown. How many metres longer is the longest piece than the shortest piece?"},
          {"vi":"4 m","en":"4 m"},
          [{"vi":"2 m","en":"2 m","loi":{"vi":"Số này là chênh lệch giữa hai phần liền nhau, chưa phải giữa dài nhất và ngắn nhất. Hãy tính độ dài cả ba phần dây.","en":"This is the gap between two closer pieces, not the longest and shortest. Find all three lengths."}},
            {"vi":"8 m","en":"8 m","loi":{"vi":"8 m là độ dài của riêng phần dây dài nhất, chưa trừ đi phần ngắn nhất. Hãy đọc kỹ câu hỏi.","en":"8 m is just the longest piece itself, without subtracting the shortest piece. Reread the question."}},
            {"vi":"3 m","en":"3 m","loi":{"vi":"Cách này lấy hiệu hai số dưới gạch (6 − 3) thay vì đổi từng phần ra mét. Hãy tính độ dài thật của mỗi tổ.","en":"This subtracts the bottom numbers (6 − 3) instead of finding each piece in metres. Find each team's length."}}],
          {"vi":"Cùng cuộn 24 m nên 1/3 dài nhất (24 : 3 = 8 m) và 1/6 ngắn nhất (24 : 6 = 4 m). Dài nhất hơn ngắn nhất 8 − 4 = 4 m.","en":"From 24 m, 1/3 is longest (24 ÷ 3 = 8 m) and 1/6 is shortest (24 ÷ 6 = 4 m). Difference: 8 − 4 = 4 m."},
          {"loai":"bang","cot":[{"vi":"Tổ","en":"Team"},{"vi":"Phần cắt","en":"Fraction"}],"hang":[[{"vi":"Tổ 1","en":"Team 1"},"1/4"],[{"vi":"Tổ 2","en":"Team 2"},"1/3"],[{"vi":"Tổ 3","en":"Team 3"},"1/6"]],"alt":{"vi":"Bảng phần dây cắt từ cuộn 24 m: Tổ 1 cắt 1/4; Tổ 2 cắt 1/3; Tổ 3 cắt 1/6.","en":"Table of fractions cut from a 24 m roll: Team 1 cuts 1/4; Team 2 cuts 1/3; Team 3 cuts 1/6."}}),
        q("fr-of-tt3", "m3-fractions", 2,
          {"vi":"Một túi kẹo được chia đều làm 4 phần bằng nhau, biết 1/4 túi có 9 viên kẹo. Nếu chia đều cả túi kẹo đó cho 6 bạn thì mỗi bạn được mấy viên?","en":"A bag of candies is split into 4 equal parts, and 1/4 of the bag has 9 candies. If the whole bag is shared equally among 6 children, how many does each get?"},
          {"vi":"6 viên","en":"6 candies"},
          [{"vi":"36 viên","en":"36 candies","loi":{"vi":"Đây là tổng số kẹo của cả túi, chưa chia đều cho 6 bạn. Hãy làm nốt bước chia đều.","en":"This is the whole bag of candies, not yet shared among 6 children. Finish sharing equally among 6."}},
            {"vi":"9 viên","en":"9 candies","loi":{"vi":"9 viên là phần khi chia cho 4, còn chia cho 6 bạn thì mỗi bạn phải ít hơn. Hãy tìm cả túi trước rồi chia cho 6.","en":"9 candies is for 4 shares; sharing among 6 must give fewer per child. Find the whole bag first."}},
            {"vi":"4 viên","en":"4 candies","loi":{"vi":"Hãy thử nhân ngược 4 viên với 6 bạn xem có đủ bằng 4 phần 9 viên của cả túi không nhé.","en":"Try multiplying 4 candies by 6 children to see if it equals 4 parts of 9 candies."}}],
          {"vi":"Cả túi kẹo có 9 × 4 = 36 (viên). Chia đều cho 6 bạn thì mỗi bạn được 36 : 6 = 6 (viên).","en":"The whole bag has 9 × 4 = 36 candies. Sharing among 6 children gives 36 ÷ 6 = 6 candies each."}),
        q("fr-of-tt4", "m3-fractions", 0,
          {"vi":"Nhìn biểu đồ tranh số truyện trên hai ngăn kệ (giả sử). Bạn Chi mượn 1/4 số truyện ngăn trên, bạn Duy mượn 1/3 số truyện ngăn dưới. Nhận xét nào đúng?","en":"Look at the picture graph of books on two shelves. Chi borrows 1/4 of the top shelf, and Duy borrows 1/3 of the bottom shelf. Which statement is true?"},
          {"vi":"Hai bạn mượn số truyện bằng nhau, mỗi bạn 6 cuốn","en":"Both children borrow the same amount, 6 books each"},
          [{"vi":"Bạn Duy mượn nhiều hơn vì 1/3 luôn lớn hơn 1/4","en":"Duy borrows more because 1/3 is always larger than 1/4","loi":{"vi":"Hai ngăn kệ có số truyện khác nhau nên cần tính cụ thể số cuốn mỗi bạn mượn trước khi so sánh.","en":"The two shelves hold different totals, so find each child's exact book count before comparing."}},
            {"vi":"Bạn Chi mượn nhiều hơn vì ngăn trên nhiều truyện hơn","en":"Chi borrows more because the top shelf has more books","loi":{"vi":"Ngăn trên nhiều hơn nhưng Chi chỉ lấy 1/4, còn Duy lấy 1/3 ngăn dưới. Hãy tính số truyện của từng bạn.","en":"The top shelf has more books, but Chi takes 1/4 while Duy takes 1/3. Calculate each child's books."}},
            {"vi":"Bạn Chi mượn 1 cuốn, còn bạn Duy mượn 1 cuốn","en":"Chi borrows 1 book and Duy borrows 1 book","loi":{"vi":"Mỗi hình trong biểu đồ ứng với 6 cuốn truyện chứ không phải 1 cuốn. Hãy đổi số hình ra số cuốn trước.","en":"Each picture stands for 6 books, not 1 book. Convert the pictures to books first."}}],
          {"vi":"Ngăn trên có 6 × 4 = 24 cuốn, Chi mượn 24 : 4 = 6 cuốn. Ngăn dưới có 6 × 3 = 18 cuốn, Duy mượn 18 : 3 = 6 cuốn. Hai bạn mượn bằng nhau.","en":"Top shelf: 6 × 4 = 24 books, Chi gets 24 ÷ 4 = 6. Bottom shelf: 6 × 3 = 18, Duy gets 18 ÷ 3 = 6. Both borrow the same."},
          {"loai":"tranh","moiHinh":6,"vat":{"vi":"cuốn","en":"books"},"hang":[{"soHinh":4,"nhan":{"vi":"Ngăn trên","en":"Top shelf"}},{"soHinh":3,"nhan":{"vi":"Ngăn dưới","en":"Bottom shelf"}}],"alt":{"vi":"Biểu đồ tranh số truyện (mỗi hình 6 cuốn): Ngăn trên 4 hình, Ngăn dưới 3 hình.","en":"Picture graph of books (each icon is 6 books): Top shelf 4 icons, Bottom shelf 3 icons."}})
      ]
    },
    {
      id: "toan3-hb-bieu-thuc-nham", title: {"vi":"Toán 3 · Hai bước: biểu thức và tính nhẩm","en":"Maths 3 · Two steps: expressions and mental maths"}, goal: GOAL,
      levels: [
        lv("ex-order", "Thứ tự tính trong biểu thức", "Order of operations"),
        lv("ex-left", "Biểu thức có ngoặc, biểu thức chỉ có cộng trừ hoặc chỉ có nhân chia", "Expressions with brackets, or with only + − or only × :"),
        lv("mm-add-sub", "Cộng, trừ nhẩm số tròn", "Adding and subtracting round numbers"),
        lv("mm-mul-div", "Nhân, chia nhẩm số tròn", "Multiplying and dividing round numbers"),
        lv("mm-zeros", "Giữ đúng số chữ số 0", "Keeping the right number of zeros")
      ],
      questions: [
        q("ex-order-tt3", "m3-expressions", 3,
          {"vi":"Mẹ mua 1 hộp bánh giá 15 000 đồng và 3 hộp sữa cùng giá (giả sử). Tổng tiền mẹ phải trả là 39 000 đồng. Mỗi hộp sữa giá bao nhiêu tiền?","en":"Mum buys 1 box of biscuits for 15 000 dong and 3 equal cartons of milk. The total bill is 39 000 dong. How much does each carton of milk cost?"},
          {"vi":"8 000 đồng","en":"8 000 dong"},
          [{"vi":"24 000 đồng","en":"24 000 dong","loi":{"vi":"24 000 đồng là tiền của cả 3 hộp sữa cộng lại, chưa phải giá của 1 hộp. Hãy chia đều cho 3 hộp.","en":"24 000 dong is the cost of all 3 cartons together, not 1 carton. Share evenly among 3."}},
            {"vi":"13 000 đồng","en":"13 000 dong","loi":{"vi":"Cách này đã chia cả tổng tiền 39 000 đồng cho 3 mà quên trừ riêng tiền hộp bánh. Hãy thử tính ngược lại tổng hoá đơn.","en":"This divided the whole 39 000 dong by 3 without removing the biscuits first. Test this price in the bill."}},
            {"vi":"18 000 đồng","en":"18 000 dong","loi":{"vi":"Hãy thử tính ngược: 1 hộp bánh 15 000 đồng cộng 3 hộp sữa với giá này xem có vượt 39 000 đồng không.","en":"Check backward: 15 000 dong plus 3 milk cartons at this price—does it exceed 39 000 dong?"}}],
          {"vi":"Tiền mua 3 hộp sữa là 39 000 − 15 000 = 24 000 (đồng). Giá mỗi hộp sữa là 24 000 : 3 = 8 000 (đồng).","en":"Cost of 3 milk cartons: 39 000 − 15 000 = 24 000 dong. Each carton costs 24 000 ÷ 3 = 8 000 dong."}),
        q("ex-order-tt4", "m3-expressions", 1,
          {"vi":"Để tính giá trị biểu thức 40 − 6 × 4, bạn Thảo làm theo sơ đồ như hình. Bạn Thảo sai ở đâu?","en":"To evaluate 40 − 6 × 4, Thao followed the steps shown. Where is Thao wrong?"},
          {"vi":"Tính phép trừ trước phép nhân nên sai thứ tự","en":"Subtracted before multiplying, breaking the order of operations"},
          [{"vi":"Trừ sai 40 − 6 vì kết quả đúng phải là 36","en":"Subtracted 40 − 6 wrongly instead of getting 36","loi":{"vi":"40 − 6 = 34 không sai. Thử với chuyện thật: có 40 viên bi, cho 6 bạn, mỗi bạn 4 viên. Còn lại mấy viên?","en":"40 − 6 = 34 is right. Try a story: you have 40 marbles and give 4 to each of 6 friends. How many are left?"}},
            {"vi":"Nhân sai 34 × 4 vì kết quả đúng phải là 126","en":"Multiplied 34 × 4 wrongly instead of getting 126","loi":{"vi":"34 × 4 = 136 không sai. Thử với chuyện thật: có 40 viên bi, cho 6 bạn, mỗi bạn 4 viên. Còn lại mấy viên?","en":"34 × 4 = 136 is right. Try a story: you have 40 marbles and give 4 to each of 6 friends. How many are left?"}},
            {"vi":"Bạn Thảo tính đúng, giá trị biểu thức là 136","en":"Thao is right, the expression equals 136","loi":{"vi":"Thử với chuyện thật: có 40 viên bi, cho 6 bạn, mỗi bạn 4 viên. Còn lại mấy viên?","en":"Try a story: you have 40 marbles and give 4 to each of 6 friends. How many are left?"}}],
          {"vi":"Biểu thức có phép trừ và phép nhân thì phải nhân trước: 6 × 4 = 24, rồi mới trừ: 40 − 24 = 16. Thảo trừ trước nên sai.","en":"Multiply before subtracting: 6 × 4 = 24, then 40 − 24 = 16. Thao subtracted first, which is wrong."},
          {"loai":"day","o":[{"vi":"40 − 6 × 4","en":"40 − 6 × 4"},{"vi":"40 − 6 = 34","en":"40 − 6 = 34"},{"vi":"34 × 4 = 136","en":"34 × 4 = 136"},{"vi":"Kết quả: 136","en":"Result: 136"}],"alt":{"vi":"Chuỗi 4 ô bài làm của Thảo: 40 − 6 × 4; 40 − 6 = 34; 34 × 4 = 136; Kết quả: 136.","en":"Four-box flow of Thao's work: 40 − 6 × 4; 40 − 6 = 34; 34 × 4 = 136; Result: 136."}}),
        q("ex-left-tt3", "m3-expressions", 1,
          {"vi":"Biểu thức (24 + ?) : 5 có giá trị bằng 8. Số thích hợp điền vào dấu ? là số nào?","en":"The expression (24 + ?) ÷ 5 has a value of 8. What number belongs in place of the ??"},
          {"vi":"16","en":"16"},
          [{"vi":"40","en":"40","loi":{"vi":"40 là giá trị của cả ngoặc (24 + ?), chưa phải số ở dấu ?. Hãy thay thử 40 vào dấu ? để kiểm tra.","en":"40 is the value of the whole bracket (24 + ?), not the missing number. Plug 40 in to test."}},
            {"vi":"64","en":"64","loi":{"vi":"Thay 64 vào ngoặc được 24 + 64 = 88, chia 5 không ra 8. Hãy tìm tổng trong ngoặc trước rồi trừ bớt 24.","en":"Plugging 64 gives 24 + 64 = 88, which does not divide by 5 to give 8. Find the bracket total first."}},
            {"vi":"19","en":"19","loi":{"vi":"Thay 19 vào dấu ? thì 24 + 19 = 43, không chia hết cho 5. Hãy tìm xem số nào chia 5 được 8 trước nhé.","en":"Plugging 19 gives 24 + 19 = 43, which is not divisible by 5. Find what number divided by 5 equals 8."}}],
          {"vi":"Cả ngoặc chia 5 được 8 nên giá trị trong ngoặc là 8 × 5 = 40. Vậy số cần điền là 40 − 24 = 16.","en":"Since the bracket divided by 5 is 8, the bracket equals 8 × 5 = 40. Thus the missing number is 40 − 24 = 16."}),
        q("ex-left-tt4", "m3-expressions", 3,
          {"vi":"Ba bạn chung tiền mua 2 hộp bút màu, mỗi hộp giá 9 000 đồng (giả sử), rồi chia đều tiền trả. Nhìn bảng, biểu thức của bạn nào viết đúng?","en":"Three friends share the cost of 2 marker sets, each costing 9 000 dong, equally. Looking at the table, whose expression is right?"},
          {"vi":"Bạn An","en":"An"},
          [{"vi":"Bạn Bình","en":"Binh","loi":{"vi":"Biểu thức của Bình chia cho 2 rồi nhân 3, ngược với việc mua 2 hộp rồi chia 3 bạn. Hãy đọc lại đề bài.","en":"Binh divides by 2 then multiplies by 3, reversing buying 2 sets and splitting among 3 friends."}},
            {"vi":"Bạn Chi","en":"Chi","loi":{"vi":"Mua 2 hộp cùng giá 9 000 đồng không dùng phép cộng 2. Hãy nghĩ xem tìm tổng tiền 2 hộp bằng phép gì.","en":"Buying 2 sets at 9 000 dong each does not add 2. Think how to find the cost of 2 sets."}},
            {"vi":"Bạn Dũng","en":"Dung","loi":{"vi":"Biểu thức này tính tiền 3 hộp rồi chia cho 2 bạn, bị tráo ngược số hộp và số bạn. Hãy đối chiếu lại đề.","en":"This computes 3 sets split by 2 friends, swapping the sets and friends. Recheck the problem."}}],
          {"vi":"Tổng tiền 2 hộp là 9 000 × 2, rồi chia đều cho 3 bạn là 9 000 × 2 : 3 = 18 000 : 3 = 6 000 đồng. Bạn An viết đúng.","en":"Two sets cost 9 000 × 2, shared by 3 friends is 9 000 × 2 ÷ 3 = 18 000 ÷ 3 = 6 000 dong. An is right."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Student"},{"vi":"Biểu thức","en":"Expression"}],"hang":[["An","9 000 × 2 : 3"],["Bình","9 000 : 2 × 3"],["Chi","9 000 + 2 : 3"],["Dũng","9 000 × 3 : 2"]],"alt":{"vi":"Bảng biểu thức bốn bạn: An 9 000 × 2 : 3; Bình 9 000 : 2 × 3; Chi 9 000 + 2 : 3; Dũng 9 000 × 3 : 2.","en":"Table of expressions: An 9 000 × 2 ÷ 3; Binh 9 000 ÷ 2 × 3; Chi 9 000 + 2 ÷ 3; Dung 9 000 × 3 ÷ 2."}}),
        q("mm-add-sub-tt3", "m3-mental-math", 0,
          {"vi":"Quãng đường đạp xe từ nhà tới nhà sách dài tất cả 7 000 m gồm hai chặng như hình (giả sử). Hỏi chặng hai dài hơn chặng một bao nhiêu mét?","en":"The bike route from home to the bookstore is 7 000 m total in two legs as shown. How many metres longer is leg 2 than leg 1?"},
          {"vi":"3 000 m","en":"3 000 m"},
          [{"vi":"5 000 m","en":"5 000 m","loi":{"vi":"5 000 m mới là độ dài của chặng hai, chưa so xem dài hơn chặng một bao nhiêu mét. Hãy làm nốt bước so sánh.","en":"5 000 m is just the length of leg 2, not how much longer it is than leg 1. Finish comparing."}},
            {"vi":"300 m","en":"300 m","loi":{"vi":"Các số đo đều là số tròn nghìn nên hiệu cũng là số tròn nghìn. Hãy đọc theo hàng nghìn để không thiếu chữ số 0.","en":"Both lengths are whole thousands, so their difference is in thousands too. Count the zeros carefully."}},
            {"vi":"9 000 m","en":"9 000 m","loi":{"vi":"Chặng hai là một phần của 7 000 m nên không thể dài tới 9 000 m. Hãy tìm chặng hai trước rồi so với chặng một.","en":"Leg 2 is part of 7 000 m, so it cannot be 9 000 m. Find leg 2 first, then compare with leg 1."}}],
          {"vi":"Chặng hai dài 7 000 − 2 000 = 5 000 (m). Chặng hai dài hơn chặng một là 5 000 − 2 000 = 3 000 (m).","en":"Leg 2 is 7 000 − 2 000 = 5 000 m. It is longer than leg 1 by 5 000 − 2 000 = 3 000 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Nhà → Nhà sách","en":"Home → Shop"},"chang":[{"vi":"2 000 m","en":"2 000 m"},{"vi":"? m","en":"? m"}]}],"alt":{"vi":"Sơ đồ đường từ Nhà đến Nhà sách gồm hai chặng: chặng một 2 000 m, chặng hai ghi dấu chấm hỏi.","en":"Route diagram from Home to Shop in two legs: leg 1 is 2 000 m, leg 2 is ? m."}}),
        q("mm-add-sub-tt4", "m3-mental-math", 2,
          {"vi":"Nhìn bảng giá hai món trong bốn gói quà ở hội chợ (đơn vị đồng, giả sử). Gói nào có tổng tiền đúng 50 000 đồng và hai món chênh nhau đúng 10 000 đồng?","en":"Look at the prices (in dong) of two items in four gift packs. Which pack totals 50 000 dong with a 10 000 dong difference between the two items?"},
          {"vi":"Gói 2","en":"Pack 2"},
          [{"vi":"Gói 1","en":"Pack 1","loi":{"vi":"Gói này có tổng đúng 50 000 đồng nhưng hai món bằng giá nhau, không chênh 10 000 đồng. Hãy kiểm tra cả hai điều kiện.","en":"This pack totals 50 000 dong, but both items cost the same, with 0 difference. Check both rules."}},
            {"vi":"Gói 3","en":"Pack 3","loi":{"vi":"Tổng tiền đạt 50 000 đồng nhưng hai món chênh nhau tới 20 000 đồng. Hãy nhẩm lại hiệu hai số.","en":"The total is 50 000 dong, but the items differ by 20 000 dong. Recheck the difference."}},
            {"vi":"Gói 4","en":"Pack 4","loi":{"vi":"Hai món chênh nhau đúng 10 000 đồng nhưng tổng tiền lại vượt quá 50 000 đồng. Hãy nhẩm lại tổng.","en":"The items differ by 10 000 dong, yet the total exceeds 50 000 dong. Recheck the sum."}}],
          {"vi":"Gói 2 có tổng 30 000 + 20 000 = 50 000 đồng và hiệu 30 000 − 20 000 = 10 000 đồng, đạt cả hai yêu cầu.","en":"Pack 2 totals 30 000 + 20 000 = 50 000 dong and differs by 30 000 − 20 000 = 10 000 dong, meeting both rules."},
          {"loai":"bang","cot":[{"vi":"Gói","en":"Pack"},{"vi":"Món 1","en":"Item 1"},{"vi":"Món 2","en":"Item 2"}],"hang":[[{"vi":"Gói 1","en":"Pack 1"},"25 000","25 000"],[{"vi":"Gói 2","en":"Pack 2"},"30 000","20 000"],[{"vi":"Gói 3","en":"Pack 3"},"35 000","15 000"],[{"vi":"Gói 4","en":"Pack 4"},"40 000","30 000"]],"alt":{"vi":"Bảng giá hai món (đồng): Gói 1 (25 000; 25 000), Gói 2 (30 000; 20 000), Gói 3 (35 000; 15 000), Gói 4 (40 000; 30 000).","en":"Table of two item prices (dong): Pack 1 (25 000, 25 000), Pack 2 (30 000, 20 000), Pack 3 (35 000, 15 000), Pack 4 (40 000, 30 000)."}}),
        q("mm-mul-div-tt3", "m3-mental-math", 2,
          {"vi":"Cửa hàng chia đều một thùng gạo vào 4 túi, mỗi túi nặng 2 000 g. Nếu chia đều cả thùng gạo đó vào 2 túi lớn thì mỗi túi lớn nặng bao nhiêu gam?","en":"A shop packs a bin of rice evenly into 4 bags of 2 000 g each. If the same rice is packed evenly into 2 large bags, how heavy is each large bag?"},
          {"vi":"4 000 g","en":"4 000 g"},
          [{"vi":"8 000 g","en":"8 000 g","loi":{"vi":"8 000 g là khối lượng của cả thùng gạo, chưa chia đều vào 2 túi lớn. Hãy chia đôi cả thùng gạo.","en":"8 000 g is the whole bin of rice, not yet split into 2 bags. Divide the total into 2 equal bags."}},
            {"vi":"1 000 g","en":"1 000 g","loi":{"vi":"Chỉ có 2 túi lớn nên mỗi túi phải nặng hơn 2 000 g, không thể nhẹ đi. Hãy tìm tổng lượng gạo trước.","en":"With only 2 large bags, each must weigh more than 2 000 g, not less. Find the total rice first."}},
            {"vi":"400 g","en":"400 g","loi":{"vi":"Nhẩm theo hàng nghìn: 8 nghìn chia 2 vẫn ra hàng nghìn, không ra hàng trăm. Hãy kiểm tra lại số chữ số 0.","en":"8 thousands divided by 2 stays in the thousands, not hundreds. Check the number of zeros."}}],
          {"vi":"Cả thùng gạo nặng 2 000 × 4 = 8 000 (g). Chia đều vào 2 túi lớn thì mỗi túi nặng 8 000 : 2 = 4 000 (g).","en":"Total rice: 2 000 × 4 = 8 000 g. Split into 2 large bags, each weighs 8 000 ÷ 2 = 4 000 g."}),
        q("mm-mul-div-tt4", "m3-mental-math", 0,
          {"vi":"Biểu đồ tranh ghi số tiền mỗi tổ góp mua cây xanh (giả sử). Bạn Kiên nhẩm số tiền Tổ 1 là 5 000 × 4 = 2 000 đồng. Bạn Kiên nhẩm đúng hay sai?","en":"The picture graph shows money raised by two teams for trees. Kien mentally computes Team 1's amount as 5 000 × 4 = 2 000 dong. Is Kien right or wrong?"},
          {"vi":"Sai, thiếu một chữ số 0 vì phải là 20 000 đồng","en":"Wrong, missing a zero since it should be 20 000 dong"},
          [{"vi":"Đúng, vì giữ nguyên ba chữ số 0 của 5 000","en":"Right, because the three zeros of 5 000 stay unchanged","loi":{"vi":"Hãy so xem 4 tờ 5 000 đồng có thể ít hơn 1 tờ 5 000 đồng được không nhé. Đọc lại theo hàng nghìn.","en":"Could four 5 000 dong bills be worth less than one 5 000 dong bill? Read it in thousands."}},
            {"vi":"Sai, Tổ 1 chỉ có 3 hình nên phải tính 5 000 × 3","en":"Wrong, Team 1 has only 3 icons so it should be 5 000 × 3","loi":{"vi":"Hãy đếm lại số hình ở hàng Tổ 1 trên biểu đồ: Tổ 1 có 4 hình, còn Tổ 2 mới có 3 hình.","en":"Recount Team 1's icons on the chart: Team 1 has 4 icons, while Team 2 has 3."}},
            {"vi":"Sai, kết quả đúng phải là 200 000 đồng","en":"Wrong, the right result should be 200 000 dong","loi":{"vi":"200 000 đồng là 200 nghìn, quá lớn. Hãy nhẩm 5 nghìn × 4 được bao nhiêu nghìn rồi viết đủ số 0.","en":"200 000 is 200 thousands, too large. Multiply 5 thousands by 4 and count the zeros."}}],
          {"vi":"Tổ 1 có 4 hình, mỗi hình 5 000 đồng. Nhẩm 5 nghìn × 4 = 20 nghìn = 20 000 đồng. Kiên viết 2 000 là thiếu một chữ số 0.","en":"Team 1 has 4 icons of 5 000 dong. 5 thousands × 4 = 20 thousands = 20 000 dong. Kien missed one zero."},
          {"loai":"tranh","moiHinh":5000,"vat":{"vi":"đồng","en":"dong"},"hang":[{"soHinh":4,"nhan":{"vi":"Tổ 1","en":"Team 1"}},{"soHinh":3,"nhan":{"vi":"Tổ 2","en":"Team 2"}}],"alt":{"vi":"Biểu đồ tranh tiền góp (mỗi hình 5 000 đồng): Tổ 1 có 4 hình, Tổ 2 có 3 hình.","en":"Picture graph of money raised (5 000 dong per icon): Team 1 has 4 icons, Team 2 has 3 icons."}}),
        q("mm-zeros-tt3", "m3-mental-math", 3,
          {"vi":"Khi nhân nhẩm một số tròn trăm với 5, ta được tích là 3 000. Số tròn trăm ban đầu là số nào?","en":"When a whole hundred is multiplied mentally by 5, the product is 3 000. What was the starting whole hundred?"},
          {"vi":"600","en":"600"},
          [{"vi":"60","en":"60","loi":{"vi":"60 là số tròn chục, khi nhân với 5 chỉ ra 300 chứ chưa tới 3 000. Hãy nhân thử từng đáp án với 5.","en":"60 is a multiple of ten, and 60 × 5 is only 300, not 3 000. Multiply each choice by 5 to test."}},
            {"vi":"6 000","en":"6 000","loi":{"vi":"6 000 nhân với 5 sẽ ra tới 30 000, gấp 10 lần 3 000. Hãy đổi 3 000 thành 30 trăm rồi chia nhẩm cho 5.","en":"6 000 × 5 gives 30 000, ten times too big. Think of 3 000 as 30 hundreds."}},
            {"vi":"500","en":"500","loi":{"vi":"Hãy nhân thử 5 trăm × 5 xem được bao nhiêu trăm, có bằng 3 000 không nhé.","en":"Try multiplying 5 hundreds by 5 to see if it equals 3 000."}}],
          {"vi":"Đổi 3 000 = 30 trăm. Ta có 30 trăm : 5 = 6 trăm = 600. Thử lại: 600 × 5 = 3 000.","en":"3 000 is 30 hundreds, and 30 hundreds ÷ 5 = 6 hundreds = 600. Check: 600 × 5 = 3 000."}),
        q("mm-zeros-tt4", "m3-mental-math", 1,
          {"vi":"Để tính nhẩm 500 × 8, bạn Quân làm theo sơ đồ như hình. Bạn Quân sai ở đâu?","en":"To multiply 500 × 8 mentally, Quan followed the steps shown. Where is Quan wrong?"},
          {"vi":"Viết thiếu một chữ số 0 ở kết quả cuối","en":"Wrote one zero too few in the final result"},
          [{"vi":"Đổi sai vì 500 phải là 5 chục","en":"Converted wrongly since 500 should be 5 tens","loi":{"vi":"500 là 5 trăm. Hãy cộng thử 500 + 500 xem đã được bao nhiêu.","en":"500 is 5 hundreds. Add 500 + 500. How much is that already?"}},
            {"vi":"Nhân sai phép tính cơ bản vì 5 × 8 bằng 45","en":"Multiplied wrongly since 5 × 8 should be 45","loi":{"vi":"5 × 8 = 40 không sai. Hãy cộng thử 500 + 500 xem đã được bao nhiêu.","en":"5 × 8 = 40 is right. Add 500 + 500. How much is that already?"}},
            {"vi":"Bạn Quân nhẩm đúng, kết quả là 400","en":"Quan is right, the answer is 400","loi":{"vi":"Hãy cộng thử 500 + 500 xem đã được bao nhiêu.","en":"Add 500 + 500. How much is that already?"}}],
          {"vi":"5 trăm × 8 = 40 trăm. Viết 40 rồi thêm hai chữ số 0 của hàng trăm phải thành 4 000, nên Quân viết 400 là thiếu một chữ số 0.","en":"5 hundreds × 8 = 40 hundreds. Writing 40 with two more zeros gives 4 000, so 400 is missing one zero."},
          {"loai":"day","o":[{"vi":"500 là 5 trăm","en":"500 is 5 hundreds"},{"vi":"5 × 8 = 40","en":"5 × 8 = 40"},{"vi":"Thêm hai số 0","en":"Add two zeros"},{"vi":"Kết quả: 400","en":"Result: 400"}],"alt":{"vi":"Chuỗi 4 ô bài làm của Quân: 500 là 5 trăm; 5 × 8 = 40; Thêm hai số 0; Kết quả: 400.","en":"Four-box flow of Quan's work: 500 is 5 hundreds; 5 × 8 = 40; Add two zeros; Result: 400."}})
      ]
    },
    {
      id: "toan3-hb-tim-so-gap", title: {"vi":"Toán 3 · Hai bước: tìm số chưa biết, gấp và giảm","en":"Maths 3 · Two steps: missing numbers, times more and less"}, goal: GOAL,
      levels: [
        lv("fu-addsub", "Tìm số hạng, số bị trừ, số trừ chưa biết", "Finding a missing addend, minuend or subtrahend"),
        lv("fu-muldiv", "Tìm thừa số, số bị chia, số chia chưa biết", "Finding a missing factor, dividend or divisor"),
        lv("tm-scale", "Gấp lên, giảm đi một số lần", "Making a number several times bigger or smaller"),
        lv("tm-ratio", "Số lớn gấp mấy lần số bé", "How many times bigger one number is")
      ],
      questions: [
        q("fu-addsub-tt3", "m3-find-unknown", 1,
          {"vi":"Một thùng sách sau khi cho mượn 38 quyển thì còn lại 47 quyển. Nếu lúc ban đầu thùng được thêm 15 quyển mới nữa thì thùng có tất cả bao nhiêu quyển?","en":"After 38 books are lent from a crate, 47 books remain. If 15 new books were added to the original crate, how many books would it hold?"},
          {"vi":"100 quyển","en":"100 books"},
          [{"vi":"85 quyển","en":"85 books","loi":{"vi":"85 quyển là số sách ban đầu trong thùng, chưa cộng thêm 15 quyển mới. Hãy làm nốt yêu cầu thứ hai của đề.","en":"85 is the original number of books before adding the 15 new ones. Finish the second part."}},
            {"vi":"62 quyển","en":"62 books","loi":{"vi":"Cách này mới cộng 15 quyển vào số sách còn lại, chưa tìm số sách ban đầu trước khi cho mượn 38 quyển.","en":"This added 15 to the remaining books without finding the original count before lending 38."}},
            {"vi":"24 quyển","en":"24 books","loi":{"vi":"Số sách ban đầu phải lớn hơn 47 quyển vì chưa cho mượn 38 quyển. Hãy kiểm tra lại cách tìm số bị trừ.","en":"The original crate must hold more than 47 books before lending 38. Recheck how to find the starting total."}}],
          {"vi":"Số sách ban đầu là 47 + 38 = 85 (quyển). Thêm 15 quyển mới nữa thì thùng có 85 + 15 = 100 (quyển).","en":"Original books: 47 + 38 = 85. Adding 15 new books gives 85 + 15 = 100 books."}),
        q("fu-addsub-tt4", "m3-find-unknown", 3,
          {"vi":"Nhiệt kế đo ngoài sân và trong lớp như hình. Để tìm xem trong lớp mát hơn ngoài sân bao nhiêu độ (36 − ? = 28), bạn Phương tính 36 + 28 = 64 °C. Phương sai ở đâu?","en":"The thermometers show temperatures outdoors and indoors. To find how many degrees cooler it is indoors (36 − ? = 28), Phuong computes 36 + 28 = 64 °C. Where is Phuong wrong?"},
          {"vi":"Tìm số trừ chưa biết phải lấy số bị trừ trừ đi hiệu","en":"To find a missing subtrahend, subtract the difference from the minuend"},
          [{"vi":"Cộng sai vì 36 + 28 phải bằng 54 °C","en":"Added wrongly since 36 + 28 should be 54 °C","loi":{"vi":"36 + 28 = 64 không sai. Hãy thay 64 vào dấu ? xem 36 − 64 có làm được không.","en":"36 + 28 = 64 is right. Put 64 in place of the ?. Can you work out 36 − 64?"}},
            {"vi":"Đọc sai nhiệt kế vì ngoài sân chỉ có 34 °C","en":"Misread the thermometer since outdoors is only 34 °C","loi":{"vi":"Hai nhiệt kế chỉ 36 °C và 28 °C. Hãy thay 64 vào dấu ? xem 36 − 64 có làm được không.","en":"The thermometers show 36 °C and 28 °C. Put 64 in place of the ?. Can you work out 36 − 64?"}},
            {"vi":"Bạn Phương đúng vì tìm số trong phép trừ luôn cộng","en":"Phuong is right since missing numbers in subtraction always add","loi":{"vi":"Hãy thay 64 vào dấu ? xem 36 − 64 có làm được không.","en":"Put 64 in place of the ?. Can you work out 36 − 64?"}}],
          {"vi":"Trong phép trừ 36 − ? = 28, số bị che là số trừ nên lấy số bị trừ trừ đi hiệu: 36 − 28 = 8 °C. Phương cộng hai số nên sai.","en":"In 36 − ? = 28, the missing number is the subtrahend, so take 36 − 28 = 8 °C. Phuong added by mistake."},
          {"loai":"nhiet-ke","cot":[{"do":36,"nhan":{"vi":"Ngoài sân","en":"Outdoors"}},{"do":28,"nhan":{"vi":"Trong lớp","en":"Indoors"}}],"alt":{"vi":"Hai nhiệt kế: Ngoài sân chỉ 36 °C, Trong lớp chỉ 28 °C.","en":"Two thermometers: Outdoors shows 36 °C, Indoors shows 28 °C."}}),
        q("fu-muldiv-tt3", "m3-find-unknown", 0,
          {"vi":"Trò chơi đoán số: Vy nghĩ một số, chia số đó cho 4, rồi nhân kết quả với 3 thì được 27. Vy đã nghĩ số nào?","en":"A guessing game: Vy thinks of a number, divides it by 4, then multiplies the result by 3 and gets 27. What number did she think of?"},
          {"vi":"36","en":"36"},
          [{"vi":"9","en":"9","loi":{"vi":"Hãy làm lại trò chơi từ số này: chia cho 4, rồi nhân với 3 xem có ra 27 không.","en":"Play the game again from this number: divide by 4, then multiply by 3. Do you get 27?"}},
            {"vi":"108","en":"108","loi":{"vi":"Hãy chia số này cho 4 rồi nhân với 3 xem kết quả lớn hay bé hơn 27.","en":"Divide this by 4, then multiply by 3. Is the result more or less than 27?"}},
            {"vi":"28","en":"28","loi":{"vi":"Cách này dùng cộng, trừ để đi ngược. Hãy thử lại từng bước của trò chơi với số này.","en":"This uses adding and subtracting to go back. Try each step of the game with this number."}}],
          {"vi":"Đi ngược từ kết quả: trước khi nhân 3 là 27 : 3 = 9. Trước khi chia 4 là 9 × 4 = 36.","en":"Go back from the result: before multiplying by 3 it was 27 ÷ 3 = 9. Before dividing by 4 it was 9 × 4 = 36."}),
        q("fu-muldiv-tt4", "m3-find-unknown", 2,
          {"vi":"Nhìn bảng bốn phép tìm số bị che của bốn bạn. Bạn nào tìm sai số ở dấu ??","en":"Look at the table of four students' answers for the hidden number. Who found the wrong number for ??"},
          {"vi":"Bạn Chi","en":"Chi"},
          [{"vi":"Bạn An","en":"An","loi":{"vi":"Thay số 7 vào phép tính của An: 7 × 5 = 35 là đúng. Hãy thay từng đáp án của các bạn khác để kiểm tra.","en":"Plugging 7 into An's equation gives 7 × 5 = 35, which is right. Test the other students' answers."}},
            {"vi":"Bạn Bình","en":"Binh","loi":{"vi":"Thay số 7 vào phép tính của Bình: 42 : 7 = 6 là đúng. Hãy thử lại từng bạn bằng cách thay số vào dấu ?.","en":"Plugging 7 into Binh's equation gives 42 ÷ 7 = 6, which is right. Test each student by plugging in."}},
            {"vi":"Bạn Dũng","en":"Dung","loi":{"vi":"Thay số 6 vào phép tính của Dũng: 9 × 6 = 54 là đúng. Hãy kiểm tra phép chia tìm số bị chia ở bảng.","en":"Plugging 6 into Dung's equation gives 9 × 6 = 54, which is right. Check the other equations."}}],
          {"vi":"Thay thử đáp án của Chi: 2 : 4 không bằng 8. Muốn tìm số bị chia trong ? : 4 = 8 phải tính 8 × 4 = 32, nên Chi sai.","en":"Testing Chi's answer: 2 ÷ 4 does not equal 8. The dividend in ? ÷ 4 = 8 is 8 × 4 = 32, so Chi is wrong."},
          {"loai":"bang","cot":[{"vi":"Bạn","en":"Name"},{"vi":"Phép tính","en":"Equation"},{"vi":"Trả lời","en":"Answer"}],"hang":[["An","?×5=35","7"],["Bình","42:?=6","7"],["Chi","?:4=8","2"],["Dũng","9×?=54","6"]],"alt":{"vi":"Bảng tìm số: An (? × 5 = 35, 7); Bình (42 : ? = 6, 7); Chi (? : 4 = 8, 2); Dũng (9 × ? = 54, 6).","en":"Table of answers: An (? × 5 = 35, 7); Binh (42 ÷ ? = 6, 7); Chi (? ÷ 4 = 8, 2); Dung (9 × ? = 54, 6)."}}),
        q("tm-scale-tt3", "m3-times-more-less", 2,
          {"vi":"Bác Tư thu hẹp luống hoa nên số ô vuông giảm đi 3 lần, còn lại như hình. Lúc đầu luống hoa có bao nhiêu ô vuông?","en":"A flower bed was made smaller. It now has 3 times fewer squares, as shown. How many squares did it have at first?"},
          {"vi":"24 ô vuông","en":"24 squares"},
          [{"vi":"11 ô vuông","en":"11 squares","loi":{"vi":"Hãy chia thử số này thành 3 phần bằng nhau xem mỗi phần có bằng số ô trong hình không.","en":"Split this into 3 equal parts. Does each part match the squares shown?"}},
            {"vi":"5 ô vuông","en":"5 squares","loi":{"vi":"Luống hoa đã bị thu hẹp, vậy lúc đầu phải nhiều ô hơn hay ít ô hơn hình?","en":"The bed got smaller. So did it have more or fewer squares at first?"}},
            {"vi":"12 ô vuông","en":"12 squares","loi":{"vi":"Cách này mới tính một hàng của hình. Hãy đếm lại tất cả các ô.","en":"This uses only one row of the picture. Count all the squares again."}}],
          {"vi":"Luống hoa còn 4 × 2 = 8 (ô vuông). Số ô đã giảm đi 3 lần, nên lúc đầu có 8 × 3 = 24 (ô vuông).","en":"The bed now has 4 × 2 = 8 squares. It became 3 times smaller, so at first it had 8 × 3 = 24 squares."},
          {"loai":"luoi","dong":["####","####"],"alt":{"vi":"Lưới 2 hàng, mỗi hàng 4 ô vuông tô kín biểu diễn luống hoa sau khi thu hẹp.","en":"Grid of 2 rows with 4 shaded squares each showing the flower bed after being made smaller."}}),
        q("tm-scale-tt4", "m3-times-more-less", 0,
          {"vi":"Biểu đồ ghi thời gian chạy bộ sáng nay của ba bạn (giả sử). Bạn Bình nói: \"Thời gian chạy của mình giảm đi 3 lần so với bạn Chi.\" Bạn Bình nói đúng hay sai?","en":"The bar chart shows morning jogging times for three friends. Binh says: \"My jogging time is 3 times less than Chi's.\" Is Binh right or wrong?"},
          {"vi":"Sai, thời gian của An mới giảm đi 3 lần so với Chi","en":"Wrong, An's time is 3 times less than Chi's"},
          [{"vi":"Đúng, vì Bình chạy ít hơn Chi đúng 12 phút","en":"Right, because Binh ran 12 minutes less than Chi","loi":{"vi":"Ít hơn 12 phút không có nghĩa là giảm đi 3 lần. Hãy chia thử 36 phút của Chi cho 3 xem ra mấy phút.","en":"12 minutes less does not mean 3 times less. Divide Chi's 36 minutes by 3 to check."}},
            {"vi":"Sai, giảm 36 đi 3 lần phải ra 33 phút mới đúng","en":"Wrong, reducing 36 by 3 times should give 33 minutes","loi":{"vi":"36 − 3 = 33 là bớt đi 3 phút, còn giảm đi 3 lần phải dùng phép chia cho 3.","en":"36 − 3 = 33 is 3 minutes less, whereas reducing by 3 times divides by 3."}},
            {"vi":"Đúng, vì cột của Bình thấp hơn cột của Chi","en":"Right, because Binh’s bar is lower than Chi’s","loi":{"vi":"Cột thấp hơn chỉ cho biết ít hơn. Hãy tính 36 phút giảm đi 3 lần còn mấy phút.","en":"A lower bar only shows less time. Work out 36 minutes made 3 times smaller."}}],
          {"vi":"Giảm 36 phút của Chi đi 3 lần là 36 : 3 = 12 phút, trùng với thời gian của An, không phải 24 phút của Bình. Vậy Bình nói sai.","en":"Reducing Chi's 36 minutes by 3 times gives 36 ÷ 3 = 12 minutes, which is An's time, not Binh's 24 minutes."},
          {"loai":"cot","donVi":{"vi":"phút","en":"min"},"vach":6,"cot":[{"so":12,"nhan":{"vi":"An","en":"An"}},{"so":24,"nhan":{"vi":"Bình","en":"Binh"}},{"so":36,"nhan":{"vi":"Chi","en":"Chi"}}],"alt":{"vi":"Biểu đồ cột thời gian chạy bộ (mỗi vạch 6 phút): An 12, Bình 24, Chi 36.","en":"Bar chart of jogging times (6 min per tick): An 12, Binh 24, Chi 36."}}),
        q("tm-ratio-tt3", "m3-times-more-less", 3,
          {"vi":"Buổi sáng tiệm nướng được 48 chiếc bánh mì, buổi chiều nướng ít hơn buổi sáng 40 chiếc. Hỏi số bánh buổi sáng gấp mấy lần số bánh buổi chiều?","en":"A bakery bakes 48 loaves in the morning and 40 fewer loaves in the afternoon. How many times as many loaves were baked in the morning as in the afternoon?"},
          {"vi":"6 lần","en":"6 times"},
          [{"vi":"8 lần","en":"8 times","loi":{"vi":"8 là số chiếc bánh nướng buổi chiều, chưa phải số lần buổi sáng gấp buổi chiều. Hãy so sánh 48 với 8.","en":"8 is the number of afternoon loaves, not how many times more were baked in the morning. Compare 48 and 8."}},
            {"vi":"40 lần","en":"40 times","loi":{"vi":"40 chiếc là phần hơn kém bằng phép trừ, không phải số lần. Hãy tìm số bánh buổi chiều trước rồi so theo số lần.","en":"40 loaves is the difference by subtraction, not the number of times. Find afternoon loaves first."}},
            {"vi":"5 lần","en":"5 times","loi":{"vi":"Thử nhân ngược 8 chiếc bánh buổi chiều với 5 lần xem có ra đủ 48 chiếc buổi sáng không nhé.","en":"Check backward: does 5 times the 8 afternoon loaves equal 48 morning loaves?"}}],
          {"vi":"Buổi chiều nướng được 48 − 40 = 8 (chiếc). Số bánh buổi sáng gấp buổi chiều là 48 : 8 = 6 (lần).","en":"Afternoon loaves: 48 − 40 = 8. Morning is 48 ÷ 8 = 6 times as many as afternoon."}),
        q("tm-ratio-tt4", "m3-times-more-less", 1,
          {"vi":"Bảng ghi chiều cao lúc mới trồng và sau 2 tháng của ba cây hoa trong vườn (giả sử). Cây nào có chiều cao tăng gấp nhiều lần nhất so với lúc mới trồng?","en":"The table shows the height of three garden plants at planting and after 2 months. Which plant grew by the greatest number of times?"},
          {"vi":"Cây Mai","en":"Apricot"},
          [{"vi":"Cây Cúc","en":"Daisy","loi":{"vi":"Cây Cúc cao gấp 4 lần lúc mới trồng, nhưng vẫn còn một cây gấp nhiều lần hơn thế. Hãy tính số lần của cả ba cây.","en":"The daisy grew 4 times taller, but another plant grew by even more times. Find the ratio for all three."}},
            {"vi":"Cây Hồng","en":"Rose","loi":{"vi":"Cây Hồng chỉ cao gấp 3 lần lúc mới trồng. Hãy chia chiều cao sau 2 tháng cho chiều cao lúc đầu của từng cây.","en":"The rose grew only 3 times taller. Divide each plant's later height by its starting height."}},
            {"vi":"Cả ba cây tăng gấp số lần bằng nhau","en":"All three grew by the same factor","loi":{"vi":"Hãy tính riêng số lần của từng cây từ bảng rồi so sánh ba kết quả với nhau nhé.","en":"Compute each plant's growth factor from the table and compare the three numbers."}}],
          {"vi":"Cây Cúc gấp 24 : 6 = 4 lần; Cây Hồng gấp 27 : 9 = 3 lần; Cây Mai gấp 40 : 8 = 5 lần. Vậy Cây Mai tăng gấp nhiều lần nhất.","en":"Daisy: 24 ÷ 6 = 4 times; Rose: 27 ÷ 9 = 3 times; Apricot: 40 ÷ 8 = 5 times. Apricot grew the most times."},
          {"loai":"bang","cot":[{"vi":"Cây","en":"Plant"},{"vi":"Lúc đầu","en":"Start"},{"vi":"Sau 2 th","en":"After 2m"}],"hang":[[{"vi":"Cúc","en":"Daisy"},"6 cm","24 cm"],[{"vi":"Hồng","en":"Rose"},"9 cm","27 cm"],[{"vi":"Mai","en":"Apricot"},"8 cm","40 cm"]],"alt":{"vi":"Bảng chiều cao ba cây: Cúc 6 cm lên 24 cm; Hồng 9 cm lên 27 cm; Mai 8 cm lên 40 cm.","en":"Table of three plant heights: Daisy 6 cm to 24 cm; Rose 9 cm to 27 cm; Apricot 8 cm to 40 cm."}})
      ]
    },
    {
      id: "toan3-hb-bai-toan-du-lieu", title: {"vi":"Toán 3 · Hai bước: bài toán, dữ liệu, ki-lô-mét","en":"Maths 3 · Two steps: word problems, data and kilometres"}, goal: GOAL,
      levels: [
        lv("ts-plan", "Tìm bước trung gian của bài toán hai bước", "Finding the middle step of a two-step problem"),
        lv("ts-solve", "Giải và viết lời giải bài toán hai bước", "Solving and writing up a two-step problem"),
        lv("dc-conclude", "So sánh và rút ra nhận xét đúng từ bảng số liệu", "Comparing and drawing valid conclusions from a table"),
        lv("ch-kind", "Chắc chắn, có thể, không thể", "Certain, possible, impossible"),
        lv("ch-make", "Đổi đồ vật để được khả năng cần có", "Changing the box to get the chance you want"),
        lv("km-convert", "Đổi ki-lô-mét, mét, mi-li-mét", "Converting kilometres, metres and millimetres"),
        lv("km-unit", "Chọn đơn vị đo độ dài cho hợp lý", "Choosing a sensible unit of length")
      ],
      questions: [
        q("ts-plan-tt3", "m3-two-step", 1,
          {"vi":"Cửa hàng buổi sáng bán được 24 kg gạo, buổi chiều bán thêm một số gạo nữa thì cả ngày bán được 56 kg. Muốn biết buổi chiều bán hơn buổi sáng bao nhiêu ki-lô-gam, cần tìm gì trước?","en":"A shop sells 24 kg of rice in the morning and more in the afternoon, totalling 56 kg for the day. To find how much more was sold in the afternoon than morning, what must you find first?"},
          {"vi":"Số ki-lô-gam gạo bán được buổi chiều","en":"Kilograms of rice sold in the afternoon"},
          [{"vi":"Tổng số gạo bán được cả hai buổi","en":"Total rice sold in both sessions","loi":{"vi":"Đề đã cho sẵn cả ngày bán được 56 kg gạo rồi. Hãy xem còn số liệu của buổi nào chưa biết.","en":"The day's total of 56 kg is already given. Check which session's amount is still unknown."}},
            {"vi":"Số ki-lô-gam gạo còn lại trong cửa hàng","en":"Kilograms of rice left in the shop","loi":{"vi":"Đề chỉ so hai buổi bán, không nói tới gạo còn lại. Hãy đọc lại câu hỏi.","en":"The question compares the two sessions. It does not mention rice left over. Read it again."}},
            {"vi":"Lấy ngay 56 trừ 24 là ra phần buổi chiều hơn buổi sáng","en":"Just subtract 24 from 56 for the difference","loi":{"vi":"56 là tổng cả ngày nên lấy 56 trừ 24 mới ra riêng buổi chiều, chưa so với buổi sáng.","en":"56 is the whole day's total, so 56 − 24 gives only the afternoon amount, not the difference yet."}}],
          {"vi":"Muốn so buổi chiều với buổi sáng, bước 1 phải tìm số gạo buổi chiều (56 − 24 = 32 kg), rồi bước 2 mới lấy 32 − 24 = 8 kg.","en":"First find afternoon rice (56 − 24 = 32 kg), then compare with morning (32 − 24 = 8 kg)."}),
        q("ts-plan-tt4", "m3-two-step", 3,
          {"vi":"Mẹ có 45 quả trứng, mẹ dùng 9 quả làm bánh rồi xếp đều số còn lại vào 6 khay. Bạn Đạt tìm số trứng mỗi khay theo sơ đồ như hình. Bạn Đạt sai ở đâu?","en":"Mum has 45 eggs, uses 9 for baking, and packs the rest evenly into 6 trays. Dat finds the eggs per tray as shown. Where is Dat wrong?"},
          {"vi":"Cộng thêm 9 quả thay vì trừ đi số trứng đã dùng","en":"Added 9 eggs instead of subtracting the eggs used"},
          [{"vi":"Cộng sai vì 45 + 9 phải bằng 56 quả","en":"Added wrongly since 45 + 9 should be 56","loi":{"vi":"45 + 9 = 54 không sai. Hãy lấy số trứng mỗi khay của Đạt nhân với 6 khay rồi so với 45 quả.","en":"45 + 9 = 54 is right. Multiply Dat’s eggs per tray by 6 trays, then compare with 45 eggs."}},
            {"vi":"Chia sai vì 54 : 6 phải bằng 8 quả","en":"Divided wrongly since 54 ÷ 6 should be 8","loi":{"vi":"54 : 6 = 9 không sai. Hãy lấy số trứng mỗi khay của Đạt nhân với 6 khay rồi so với 45 quả.","en":"54 ÷ 6 = 9 is right. Multiply Dat’s eggs per tray by 6 trays, then compare with 45 eggs."}},
            {"vi":"Bạn Đạt giải đúng, mỗi khay có 9 quả trứng","en":"Dat is right, each tray gets 9 eggs","loi":{"vi":"Hãy lấy số trứng mỗi khay của Đạt nhân với 6 khay rồi so với 45 quả.","en":"Multiply Dat’s eggs per tray by 6 trays, then compare with 45 eggs."}}],
          {"vi":"Dùng 9 quả thì số trứng còn lại là 45 − 9 = 36 quả, chia vào 6 khay được 36 : 6 = 6 quả mỗi khay. Đạt cộng 9 nên sai.","en":"After using 9 eggs, 45 − 9 = 36 remain, giving 36 ÷ 6 = 6 eggs per tray. Dat added 9 by mistake."},
          {"loai":"day","o":[{"vi":"Có 45 quả, dùng 9","en":"Have 45, use 9"},{"vi":"45 + 9 = 54 (quả)","en":"45 + 9 = 54 (eggs)"},{"vi":"54 : 6 = 9 (quả)","en":"54 ÷ 6 = 9 (eggs)"},{"vi":"Mỗi khay 9 quả","en":"9 eggs per tray"}],"alt":{"vi":"Chuỗi 4 ô bài làm của Đạt: Có 45 quả, dùng 9; 45 + 9 = 54; 54 : 6 = 9; Mỗi khay 9 quả.","en":"Four-box flow of Dat's work: Have 45, use 9; 45 + 9 = 54; 54 ÷ 6 = 9; 9 eggs per tray."}}),
        q("ts-solve-tt3", "m3-two-step", 0,
          {"vi":"Buổi sáng, bạn Vy bắt đầu đọc truyện và đọc xong theo hai mặt đồng hồ như hình. Biết cứ 6 phút Vy đọc được 1 trang. Hỏi Vy đã đọc được bao nhiêu trang?","en":"In the morning, Vy starts and finishes reading at the times shown on the clocks. She reads 1 page every 6 minutes. How many pages did Vy read?"},
          {"vi":"5 trang","en":"5 pages"},
          [{"vi":"30 trang","en":"30 pages","loi":{"vi":"30 là tổng số phút Vy đọc truyện, chưa đổi ra số trang sách (mỗi trang mất 6 phút). Hãy chia cho 6 phút.","en":"30 is the total minutes Vy read, not the pages (each page takes 6 minutes). Group into 6-minute chunks."}},
            {"vi":"6 trang","en":"6 pages","loi":{"vi":"Nếu đọc 6 trang, mỗi trang 6 phút thì cần 36 phút. Hãy xem kỹ kim phút đi từ số 3 đến số 9 là bao nhiêu phút.","en":"6 pages at 6 minutes each takes 36 minutes. Check how many minutes pass from 8:15 to 8:45."}},
            {"vi":"24 trang","en":"24 pages","loi":{"vi":"Cách này lấy số phút trừ 6 thay vì chia đều theo từng khoảng 6 phút. Hãy thử kiểm tra 24 trang mất bao nhiêu phút.","en":"This subtracts 6 from the minutes instead of grouping by 6 minutes. Check how long 24 pages would take."}}],
          {"vi":"Vy đọc từ 8 giờ 15 phút đến 8 giờ 45 phút, tức 45 − 15 = 30 phút. Số trang Vy đọc là 30 : 6 = 5 (trang).","en":"Vy reads from 8:15 to 8:45, which is 45 − 15 = 30 minutes. Pages read: 30 ÷ 6 = 5 pages."},
          {"loai":"dong-ho","mat":[{"gio":8,"phut":15,"nhan":{"vi":"Bắt đầu (sáng)","en":"Start (AM)"}},{"gio":8,"phut":45,"nhan":{"vi":"Đọc xong (sáng)","en":"Finish (AM)"}}],"alt":{"vi":"Hai đồng hồ buổi sáng: Bắt đầu lúc 8 giờ 15 phút, Đọc xong lúc 8 giờ 45 phút.","en":"Two morning clocks: Start at 8:15, Finish at 8:45."}}),
        q("ts-solve-tt4", "m3-two-step", 2,
          {"vi":"Nhìn bảng số quyển sách bốn lớp góp trong hai buổi. Lớp nào góp cả ngày nhiều hơn 50 quyển và buổi chiều góp nhiều hơn buổi sáng?","en":"Look at the table of books donated by four classes in two sessions. Which class donated over 50 books in total and more in the afternoon than morning?"},
          {"vi":"Lớp 3C","en":"Class 3C"},
          [{"vi":"Lớp 3A","en":"Class 3A","loi":{"vi":"Lớp này có tổng đúng bằng 50 quyển, chưa nhiều hơn 50 quyển. Hãy đọc kỹ điều kiện \"nhiều hơn 50\".","en":"This class totals exactly 50 books, not more than 50. Reread the \"over 50\" condition."}},
            {"vi":"Lớp 3B","en":"Class 3B","loi":{"vi":"Tổng cả ngày của lớp này lớn hơn 50 nhưng buổi chiều lại ít hơn buổi sáng. Hãy kiểm tra cả hai điều kiện.","en":"The total exceeds 50, but afternoon is less than morning. Check both conditions."}},
            {"vi":"Lớp 3D","en":"Class 3D","loi":{"vi":"Buổi chiều nhiều hơn buổi sáng nhưng tổng cả ngày chưa vượt 50 quyển. Hãy cộng lại hai buổi của lớp này.","en":"Afternoon beats morning, yet the total is under 50 books. Recheck the sum for this class."}}],
          {"vi":"Lớp 3C góp 23 + 31 = 54 quyển (hơn 50) và buổi chiều 31 nhiều hơn buổi sáng 23, đạt cả hai yêu cầu.","en":"Class 3C donated 23 + 31 = 54 books (over 50) with afternoon 31 greater than morning 23, meeting both rules."},
          {"loai":"bang","cot":[{"vi":"Lớp","en":"Class"},{"vi":"Sáng","en":"AM"},{"vi":"Chiều","en":"PM"}],"hang":[["3A","24","26"],["3B","32","25"],["3C","23","31"],["3D","18","29"]],"alt":{"vi":"Bảng sách góp sáng và chiều: 3A (24, 26); 3B (32, 25); 3C (23, 31); 3D (18, 29).","en":"Table of AM and PM books: 3A (24, 26); 3B (32, 25); 3C (23, 31); 3D (18, 29)."}}),
        q("dc-conclude-tt3", "m3-data-compare", 2,
          {"vi":"Biểu đồ ghi số vé múa rối bán trong ba ngày (giả sử). Biết tổng bốn ngày (tính cả Chủ Nhật) là 100 vé. Chủ Nhật bán bao nhiêu vé và có phải nhiều nhất không?","en":"The bar chart shows puppet show tickets sold over three days. Including Sunday, the four-day total is 100 tickets. How many sold on Sunday, and was it the most?"},
          {"vi":"20 vé, không phải nhiều nhất","en":"20 tickets, not the most"},
          [{"vi":"20 vé, là ngày nhiều nhất","en":"20 tickets, the most of all","loi":{"vi":"Số vé Chủ Nhật đúng nhưng hãy so lại với ba cột trên biểu đồ xem ngày nào cao nhất.","en":"Sunday's count is right, but compare it with the three bars on the chart to find the highest."}},
            {"vi":"35 vé, không phải nhiều nhất","en":"35 tickets, not the most","loi":{"vi":"Cách này đã bỏ sót một ngày khi cộng số vé của ba ngày trên biểu đồ. Hãy cộng đủ cả ba cột trước.","en":"This missed one day when totalling the three bars shown. Add all three bars carefully."}},
            {"vi":"80 vé, là ngày nhiều nhất","en":"80 tickets, the most of all","loi":{"vi":"80 vé là tổng của ba ngày đã vẽ, chưa phải số vé còn lại của riêng Chủ Nhật. Hãy đối chiếu với tổng 100 vé.","en":"80 is the total of the three shown days, not Sunday alone. Compare it against the 100-ticket total."}}],
          {"vi":"Tổng ba ngày trên biểu đồ là 25 + 40 + 15 = 80 vé. Chủ Nhật bán 100 − 80 = 20 vé, ít hơn Thứ Bảy (40 vé) nên không phải nhiều nhất.","en":"Three days total 25 + 40 + 15 = 80 tickets. Sunday sold 100 − 80 = 20, less than Saturday (40), so not the most."},
          {"loai":"cot","donVi":{"vi":"vé","en":"tickets"},"vach":5,"cot":[{"so":25,"nhan":{"vi":"Thứ Sáu","en":"Fri"}},{"so":40,"nhan":{"vi":"Thứ Bảy","en":"Sat"}},{"so":15,"nhan":{"vi":"Thứ Hai","en":"Mon"}}],"alt":{"vi":"Biểu đồ cột số vé (mỗi vạch 5 vé): Thứ Sáu 25, Thứ Bảy 40, Thứ Hai 15.","en":"Bar chart of tickets (5 per tick): Fri 25, Sat 40, Mon 15."}}),
        q("dc-conclude-tt4", "m3-data-compare", 0,
          {"vi":"Nhìn biểu đồ tranh số chậu cây các tổ chăm sóc (giả sử). Bạn Phong nói: \"Tổ 2 nhiều hơn Tổ 1 đúng 1 chậu rưỡi vì hơn 1 hình rưỡi.\" Bạn Phong sai ở đâu?","en":"Look at the picture graph of plant pots cared for by teams. Phong says: \"Team 2 has 1 and a half more pots than Team 1 because it has 1.5 more icons.\" Where is Phong wrong?"},
          {"vi":"Quên mỗi hình ứng với 4 chậu nên thực ra hơn 6 chậu","en":"Forgot each icon equals 4 pots, so it is 6 more pots"},
          [{"vi":"Đếm sai số hình vì Tổ 2 chỉ hơn Tổ 1 đúng 1 hình","en":"Miscounted icons since Team 2 has only 1 more icon","loi":{"vi":"Tổ 1 có 3 hình rưỡi, Tổ 2 có 5 hình. Hãy ghi số chậu dưới từng tổ rồi so lại.","en":"Team 1 has 3 and a half pictures and Team 2 has 5. Write the number of pots under each team, then compare."}},
            {"vi":"Bạn Phong nói đúng vì hơn bao nhiêu hình thì hơn bấy nhiêu chậu","en":"Phong is right because icon difference equals pot difference","loi":{"vi":"Hãy ghi số chậu dưới từng tổ rồi so lại.","en":"Write the number of pots under each team, then compare."}},
            {"vi":"Tổ 1 mới nhiều hơn Tổ 2 vì Tổ 1 có nửa hình lẻ","en":"Team 1 has more than Team 2 because it has a half icon","loi":{"vi":"3 hình rưỡi ít hơn 5 hình. Hãy ghi số chậu dưới từng tổ rồi so lại.","en":"3 and a half pictures is fewer than 5. Write the number of pots under each team, then compare."}}],
          {"vi":"Mỗi hình là 4 chậu (nửa hình là 2 chậu). Tổ 1 có 14 chậu, Tổ 2 có 20 chậu, nên Tổ 2 nhiều hơn 20 − 14 = 6 chậu.","en":"Each icon is 4 pots (half icon is 2). Team 1 has 14 pots and Team 2 has 20, so Team 2 has 20 − 14 = 6 more."},
          {"loai":"tranh","moiHinh":4,"vat":{"vi":"chậu","en":"pots"},"hang":[{"soHinh":3.5,"nhan":{"vi":"Tổ 1","en":"Team 1"}},{"soHinh":5,"nhan":{"vi":"Tổ 2","en":"Team 2"}},{"soHinh":4,"nhan":{"vi":"Tổ 3","en":"Team 3"}}],"alt":{"vi":"Biểu đồ tranh số chậu cây (mỗi hình 4 chậu): Tổ 1 có 3,5 hình; Tổ 2 có 5 hình; Tổ 3 có 4 hình.","en":"Picture graph of plant pots (4 per icon): Team 1 has 3.5 icons; Team 2 has 5; Team 3 has 4."}}),
        q("ch-kind-tt3", "m3-chance", 3,
          {"vi":"Một hộp kín đựng đúng 15 viên bi. Bảng ghi số viên bi từng màu, ô bi vàng bị che. Nhắm mắt lấy 1 viên, khả năng lấy được bi vàng là thế nào?","en":"A closed box holds exactly 15 marbles. The table lists each colour, but the yellow count is hidden. You pick 1 marble with eyes closed. How likely is a yellow marble?"},
          {"vi":"Không thể","en":"Impossible"},
          [{"vi":"Có thể","en":"Possible","loi":{"vi":"Hãy tính xem bi đỏ và bi xanh đã chiếm bao nhiêu viên trong tổng số 15 viên của hộp trước khi kết luận.","en":"Find how many of the 15 marbles are already red or blue before deciding."}},
            {"vi":"Chắc chắn","en":"Certain","loi":{"vi":"Trong hộp đã có sẵn bi đỏ và bi xanh, nên không thể chắc chắn ra bi vàng. Hãy tính số bi vàng còn lại.","en":"The box already has red and blue marbles, so yellow cannot be certain. Find the yellow count."}},
            {"vi":"Chưa biết được vì ô bi vàng bị che","en":"Cannot tell because yellow is hidden","loi":{"vi":"Đề đã cho biết tổng số bi trong hộp là 15 viên, nên con hoàn toàn tìm được số bi vàng bị che.","en":"The total of 15 marbles is given, so you can find the hidden yellow count."}}],
          {"vi":"Số bi đỏ và xanh là 6 + 9 = 15 viên, bằng đúng tổng số bi trong hộp. Vậy hộp có 0 viên bi vàng, nên không thể lấy được bi vàng.","en":"Red and blue total 6 + 9 = 15 marbles, which is the whole box. So there are 0 yellow marbles, making yellow impossible."},
          {"loai":"bang","cot":[{"vi":"Màu bi","en":"Colour"},{"vi":"Số viên","en":"Count"}],"hang":[[{"vi":"Đỏ","en":"Red"},"6"],[{"vi":"Xanh","en":"Blue"},"9"],[{"vi":"Vàng","en":"Yellow"},"?"]],"alt":{"vi":"Bảng số bi trong hộp tổng 15 viên: Đỏ 6, Xanh 9, Vàng ghi dấu chấm hỏi.","en":"Table of marbles in a 15-marble box: Red 6, Blue 9, Yellow marked ?."}}),
        q("ch-kind-tt4", "m3-chance", 1,
          {"vi":"Nhìn bảng bốn túi đựng thẻ màu. Nhắm mắt rút 1 thẻ, ở túi nào việc rút được thẻ Đỏ là có thể còn thẻ Vàng là không thể?","en":"Look at the table of four bags of coloured cards. Drawing 1 card blindfolded, in which bag is Red possible while Yellow is impossible?"},
          {"vi":"Túi 2","en":"Bag 2"},
          [{"vi":"Túi 1","en":"Bag 1","loi":{"vi":"Túi này chỉ có toàn thẻ Đỏ nên rút thẻ Đỏ là chắc chắn, không phải chỉ là có thể. Hãy kiểm tra cả hai điều kiện.","en":"This bag has only Red cards, so Red is certain rather than just possible. Check both rules."}},
            {"vi":"Túi 3","en":"Bag 3","loi":{"vi":"Túi này vẫn còn 1 thẻ Vàng nên rút thẻ Vàng vẫn có thể xảy ra. Hãy tìm túi không có thẻ Vàng nào.","en":"This bag still has 1 Yellow card, so Yellow is still possible. Find a bag with 0 Yellow cards."}},
            {"vi":"Túi 4","en":"Bag 4","loi":{"vi":"Túi này không có thẻ Đỏ nào nên rút được thẻ Đỏ là không thể. Hãy đối chiếu số thẻ từng màu.","en":"This bag has no Red cards, so drawing Red is impossible. Check each colour's count."}}],
          {"vi":"Túi 2 có 4 thẻ Đỏ, 3 thẻ Xanh (nên Đỏ là có thể) và 0 thẻ Vàng (nên Vàng là không thể), đạt cả hai yêu cầu.","en":"Bag 2 has 4 Red and 3 Blue (so Red is possible) and 0 Yellow (so Yellow is impossible), meeting both rules."},
          {"loai":"bang","cot":[{"vi":"Túi","en":"Bag"},{"vi":"Đỏ","en":"Red"},{"vi":"Xanh","en":"Blue"},{"vi":"Vàng","en":"Yellow"}],"hang":[[{"vi":"Túi 1","en":"Bag 1"},"5","0","0"],[{"vi":"Túi 2","en":"Bag 2"},"4","3","0"],[{"vi":"Túi 3","en":"Bag 3"},"3","2","1"],[{"vi":"Túi 4","en":"Bag 4"},"0","4","2"]],"alt":{"vi":"Bảng thẻ màu trong 4 túi (Đỏ-Xanh-Vàng): Túi 1 (5-0-0); Túi 2 (4-3-0); Túi 3 (3-2-1); Túi 4 (0-4-2).","en":"Table of cards in 4 bags (Red-Blue-Yellow): Bag 1 (5-0-0); Bag 2 (4-3-0); Bag 3 (3-2-1); Bag 4 (0-4-2)."}}),
        q("ch-make-tt3", "m3-chance", 1,
          {"vi":"Biểu đồ ghi số thẻ quà trong hộp rút thăm ở hội chợ lớp (giả sử). Muốn nhắm mắt rút chắc chắn được thẻ Bút, cần lấy ra khỏi hộp ít nhất bao nhiêu thẻ?","en":"The bar chart shows prize cards in a class fair box. To be certain of drawing a Pen card blindfolded, at least how many cards must be removed?"},
          {"vi":"10 thẻ","en":"10 cards"},
          [{"vi":"6 thẻ","en":"6 cards","loi":{"vi":"6 thẻ mới bỏ hết một loại quà khác, trong hộp vẫn còn loại thẻ Thước. Hãy đếm đủ tất cả các thẻ không phải Bút.","en":"6 cards removes only one other prize type, leaving Ruler cards inside. Count all non-Pen cards."}},
            {"vi":"4 thẻ","en":"4 cards","loi":{"vi":"4 thẻ chỉ mới lấy hết thẻ Thước, vẫn còn các thẻ Tẩy trong hộp. Hãy kiểm tra xem còn những loại nào ngoài Bút.","en":"4 cards only removes Ruler cards, leaving Eraser cards inside. Check all types other than Pen."}},
            {"vi":"20 thẻ","en":"20 cards","loi":{"vi":"20 thẻ là lấy hết cả hộp gồm luôn thẻ Bút, khi đó không còn thẻ nào để rút. Chỉ bỏ các thẻ khác Bút thôi.","en":"20 cards empties the whole box including Pen cards. Remove only the cards that are not Pens."}}],
          {"vi":"Để chắc chắn rút trúng thẻ Bút, hộp chỉ được còn thẻ Bút. Vậy phải lấy hết 6 thẻ Tẩy và 4 thẻ Thước, tức 6 + 4 = 10 thẻ.","en":"To guarantee a Pen card, remove all other cards: 6 Eraser + 4 Ruler = 10 cards."},
          {"loai":"cot","donVi":{"vi":"thẻ","en":"cards"},"vach":2,"cot":[{"so":10,"nhan":{"vi":"Bút","en":"Pen"}},{"so":6,"nhan":{"vi":"Tẩy","en":"Eraser"}},{"so":4,"nhan":{"vi":"Thước","en":"Ruler"}}],"alt":{"vi":"Biểu đồ cột số thẻ quà (mỗi vạch 2 thẻ): Bút 10, Tẩy 6, Thước 4.","en":"Bar chart of prize cards (2 per tick): Pen 10, Eraser 6, Ruler 4."}}),
        q("ch-make-tt4", "m3-chance", 3,
          {"vi":"Một túi có 5 quả bóng bàn trắng và 3 quả bóng bàn cam. Bạn Tú nói: \"Cho thêm 10 quả bóng trắng nữa là nhắm mắt lấy chắc chắn ra bóng trắng.\" Bạn Tú nói đúng hay sai?","en":"A bag has 5 white and 3 orange ping-pong balls. Tu says: \"Adding 10 more white balls makes drawing a white ball certain.\" Is Tu right or wrong?"},
          {"vi":"Sai, vì vẫn còn 3 bóng cam nên chỉ là có thể","en":"Wrong, because 3 orange balls remain so it is only possible"},
          [{"vi":"Đúng, vì 15 bóng trắng nhiều hơn hẳn 3 bóng cam","en":"Right, because 15 white balls far outnumber 3 orange balls","loi":{"vi":"Nhiều hơn không đồng nghĩa với chắc chắn. Miễn trong túi còn màu khác thì vẫn có thể bốc trúng màu đó.","en":"Having more does not mean certain. As long as another colour remains, it can still be picked."}},
            {"vi":"Sai, phải cho thêm ít nhất 20 bóng trắng mới chắc chắn","en":"Wrong, at least 20 white balls must be added to be certain","loi":{"vi":"Dù thêm bao nhiêu bóng trắng, nếu chưa lấy hết bóng cam ra thì vẫn có thể bốc trúng bóng cam.","en":"No matter how many white balls are added, orange balls can still be picked unless removed."}},
            {"vi":"Sai, thêm bóng trắng sẽ làm bóng cam trở thành không thể","en":"Wrong, adding white balls makes orange impossible","loi":{"vi":"3 quả bóng cam vẫn nằm nguyên trong túi nên bốc trúng bóng cam vẫn có thể xảy ra.","en":"The 3 orange balls are still in the bag, so picking an orange ball is still possible."}}],
          {"vi":"Dù thêm 10 bóng trắng, trong túi vẫn còn 3 quả bóng cam nên vẫn có thể bốc trúng bóng cam. Vậy lấy bóng trắng chỉ là có thể, không chắc chắn.","en":"Even after adding 10 white balls, 3 orange balls remain, so drawing white is still only possible, not certain."}),
        q("km-convert-tt3", "m3-km", 0,
          {"vi":"Đường chạy thể dục dài tất cả 2 km gồm hai chặng như hình (giả sử). Hỏi chặng thứ hai dài bao nhiêu mét?","en":"A jogging track is 2 km long in total, made of two legs as shown. How many metres long is the second leg?"},
          {"vi":"650 m","en":"650 m"},
          [{"vi":"750 m","en":"750 m","loi":{"vi":"Hãy cộng thử 1 350 m với 750 m xem có vượt quá 2 000 m không nhé. Chú ý phép trừ có nhớ ở hàng trăm.","en":"Try adding 1 350 m and 750 m to see if it goes over 2 000 m. Watch the borrowing in the hundreds."}},
            {"vi":"1 650 m","en":"1 650 m","loi":{"vi":"Hãy cộng thử số này với chặng đầu 1 350 m xem có ra 2 000 m không.","en":"Add this to the first leg, 1 350 m. Do you get 2 000 m?"}},
            {"vi":"3 350 m","en":"3 350 m","loi":{"vi":"2 km là tổng độ dài của cả hai chặng, nên chặng hai phải ngắn hơn 2 000 m. Hãy thử kiểm tra tổng hai chặng.","en":"2 km is the total of both legs, so leg 2 must be shorter than 2 000 m. Check the sum of the two legs."}}],
          {"vi":"Đổi 2 km = 2 000 m. Chặng hai dài 2 000 − 1 350 = 650 (m).","en":"2 km = 2 000 m. The second leg is 2 000 − 1 350 = 650 (m)."},
          {"loai":"duong","duong":[{"ten":{"vi":"Đường chạy","en":"Track"},"chang":[{"vi":"1 350 m","en":"1 350 m"},{"vi":"? m","en":"? m"}]}],"alt":{"vi":"Sơ đồ đường chạy gồm hai chặng: chặng một 1 350 m, chặng hai ghi dấu chấm hỏi.","en":"Track diagram with two legs: leg 1 is 1 350 m, leg 2 is ? m."}}),
        q("km-convert-tt4", "m3-km", 2,
          {"vi":"Nhìn sơ đồ hai tuyến xe buýt từ Trường đến Bến xe (giả sử). Tuyến nào ngắn hơn và ngắn hơn bao nhiêu mét?","en":"Look at the diagram of two bus routes from School to the Station. Which route is shorter, and by how many metres?"},
          {"vi":"Tuyến A ngắn hơn 100 m","en":"Route A is shorter by 100 m"},
          [{"vi":"Tuyến B ngắn hơn 100 m","en":"Route B is shorter by 100 m","loi":{"vi":"Hãy đổi Tuyến A ra mét rồi tính tổng hai chặng của Tuyến B xem tuyến nào có tổng nhỏ hơn.","en":"Convert Route A to metres and total Route B's two legs to see which total is smaller."}},
            {"vi":"Tuyến A ngắn hơn 1 099 m","en":"Route A is shorter by 1 099 m","loi":{"vi":"1 km bằng 1 000 m chứ không phải 1 m. Hãy đổi km sang m trước khi cộng với 750 m.","en":"1 km equals 1 000 m, not 1 m. Convert km to metres before adding 750 m."}},
            {"vi":"Tuyến A ngắn hơn 200 m","en":"Route A is shorter by 200 m","loi":{"vi":"Hãy tính lại tổng 900 m + 950 m của Tuyến B rồi so với tổng mét của Tuyến A nhé.","en":"Recalculate 900 m + 950 m for Route B, then compare with Route A in metres."}}],
          {"vi":"Tuyến A dài 1 000 + 750 = 1 750 m. Tuyến B dài 900 + 950 = 1 850 m. Vậy Tuyến A ngắn hơn 1 850 − 1 750 = 100 m.","en":"Route A is 1 000 + 750 = 1 750 m. Route B is 900 + 950 = 1 850 m. Route A is shorter by 100 m."},
          {"loai":"duong","duong":[{"ten":{"vi":"Tuyến A","en":"Route A"},"chang":[{"vi":"1 km","en":"1 km"},{"vi":"750 m","en":"750 m"}]},{"ten":{"vi":"Tuyến B","en":"Route B"},"chang":[{"vi":"900 m","en":"900 m"},{"vi":"950 m","en":"950 m"}]}],"alt":{"vi":"Sơ đồ hai tuyến đường: Tuyến A gồm 1 km và 750 m; Tuyến B gồm 900 m và 950 m.","en":"Diagram of two routes: Route A has 1 km and 750 m; Route B has 900 m and 950 m."}}),
        q("km-unit-tt3", "m3-km", 2,
          {"vi":"Chiếc kẹp giấy đặt dọc theo thước xăng-ti-mét như hình. Nếu viết độ dài chiếc kẹp giấy đó bằng đơn vị mi-li-mét thì được bao nhiêu?","en":"A paperclip lies along a centimetre ruler as shown. What is the length of this paperclip in millimetres?"},
          {"vi":"30 mm","en":"30 mm"},
          [{"vi":"50 mm","en":"50 mm","loi":{"vi":"Chiếc kẹp giấy không bắt đầu từ vạch 0 mà từ vạch 2. Hãy đếm đúng số khoảng 1 cm của chiếc kẹp trước.","en":"The paperclip starts at 2 cm, not 0 cm. Count the actual centimetre intervals along the clip first."}},
            {"vi":"300 mm","en":"300 mm","loi":{"vi":"Mỗi xăng-ti-mét chỉ bằng 10 mi-li-mét chứ không phải 100 mi-li-mét. Hãy kiểm tra lại tỉ lệ đổi cm sang mm.","en":"Each centimetre equals 10 millimetres, not 100. Recheck how many millimetres make 1 cm."}},
            {"vi":"3 mm","en":"3 mm","loi":{"vi":"3 là số đo theo đơn vị xăng-ti-mét. Khi đổi sang đơn vị nhỏ hơn là mi-li-mét thì số đo phải lớn hơn.","en":"3 is the length in centimetres. Converting to the smaller unit of millimetres gives a larger number."}}],
          {"vi":"Chiếc kẹp nằm từ vạch 2 đến vạch 5 nên dài 5 − 2 = 3 cm. Vì 1 cm = 10 mm nên 3 cm = 30 mm.","en":"The clip spans from 2 cm to 5 cm, so it is 5 − 2 = 3 cm long. Since 1 cm = 10 mm, 3 cm = 30 mm."},
          {"loai":"thuoc","dai":8,"tu":2,"den":5,"nhan":{"vi":"Kẹp giấy","en":"Paperclip"},"alt":{"vi":"Thước 8 cm, chiếc kẹp giấy nằm từ vạch 2 cm đến vạch 5 cm.","en":"An 8 cm ruler with a paperclip stretching from the 2 cm mark to the 5 cm mark."}}),
        q("km-unit-tt4", "m3-km", 0,
          {"vi":"Nhìn bảng bốn số đo độ dài do bạn Ngọc ghi trong sổ tay. Dòng nào ghi đơn vị đo không hợp lí với đời thực?","en":"Look at the table of four length measurements in Ngoc's notebook. Which row uses an unrealistic unit?"},
          {"vi":"Chiều cao bàn học","en":"Desk height"},
          [{"vi":"Chiều dài sân bóng","en":"Football pitch","loi":{"vi":"Sân bóng đá ngoài đời dài khoảng 90 m là hoàn toàn hợp lí. Hãy kiểm tra xem có vật nào nhỏ mà ghi đơn vị quá lớn không.","en":"A 90 m football pitch is realistic. Check if a small object was given a huge unit."}},
            {"vi":"Đường hai tỉnh","en":"Intercity road","loi":{"vi":"Quãng đường giữa hai tỉnh dài 85 km là đơn vị phù hợp cho đường xa. Hãy đọc kĩ các dòng còn lại.","en":"85 km fits a long distance between two provinces. Check the other rows carefully."}},
            {"vi":"Bề dày cuốn sách","en":"Book thickness","loi":{"vi":"Cuốn sách dày 12 mm (hơn 1 cm một chút) là hợp lí. Hãy tìm số đo nghe vô lí nhất.","en":"A 12 mm thick book (just over 1 cm) is realistic. Find the measurement that sounds impossible."}}],
          {"vi":"Bàn học không thể cao tới 70 km (bằng quãng đường đi ô tô rất xa); bàn học chỉ cao khoảng 70 cm. Ba dòng kia đều hợp lí.","en":"A desk cannot be 70 km tall (a long car trip); desks are about 70 cm tall. The other three rows are realistic."},
          {"loai":"bang","cot":[{"vi":"Vật đo","en":"Item"},{"vi":"Số đo","en":"Measure"}],"hang":[[{"vi":"Sân bóng","en":"Field"},"90 m"],[{"vi":"Đường hai tỉnh","en":"Two cities"},"85 km"],[{"vi":"Bề dày sách","en":"Book"},"12 mm"],[{"vi":"Cao bàn học","en":"Desk"},"70 km"]],"alt":{"vi":"Bảng số đo của Ngọc: Sân bóng 90 m; Đường hai tỉnh 85 km; Bề dày sách 12 mm; Cao bàn học 70 km.","en":"Ngoc's table: Field 90 m; Two cities 85 km; Book 12 mm; Desk 70 km."}})
      ]
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = { toan3: KL.toan3HaiBuoc2Drills };
})(typeof window === 'undefined' ? globalThis : window);
